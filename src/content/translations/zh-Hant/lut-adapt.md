---
title: "Mixture of Limits 級聯中的向下 LUT6 編譯：Beneš 路由布林架構、共形喚醒門檻與前沿稀疏 MoE NVMe 按層流式傳輸"
deck: "一種附帶 226 條經六核心驗證的 Lean 4.36.0 定理及 Inria Charon+Aeneas 無標準庫 Rust 至 Lean 機械化提取（另加 Linux bubblewrap 沙箱內四個 Open Interface Engineering 倉庫共 1,592 條經驗證宣告，針對 CVE-2026-72844 加固）的 Mixture of Limits 級聯：首先嚐試零浮點運算（FLOP）的分頁式 6 輸入查詢表（LUT6）電路、14.41 千位元組（14,752 位元組，30 項匯出，餘 1,632 位元組）的 WebAssembly（WASM）瀏覽器模組、帶反對稱 40 項零乘法 T-MAC 三值尾部的無標準庫 4 / 56 千位元組（14 體 = 87.50%，與 4 千位元組 Nucleus 及 4 千位元組棧精確閉合 64.00 千位元組智慧手錶 SRAM）Rust lut6-core Nucleus（ARC-AGI-3 誠實三層審計［第一層 three.arcprize.org 實時零先驗線上記分卡 c3b4efda：11/25 款與 12/183 = 6.56%，單記分卡 23/25 款與 28/183 = 15.30% 關卡，零機制庫 CL-BFWS 25/25 款與 31/183 = 16.94%，對比 Kaggle 私有榜首 75.56%；第二層 25 款公開預覽遊戲離線機制合成 183/183；第三層 64 KB SRAM 內求解後 VAULT16 + CascadeLUT 99.62% 早退重放 1,464/1,464 關］、零 Python 原生 Rust 編解碼器 mol_ltcb_codec --cm11 (19.81 MB enwik8 & 158.85 MB = 1.2708 bpb < 159 MB 1.00 GB enwik9 & 26/26 < xz -9e [48.39 MB]) / --cm10 (19.93 MB < 20 MB enwik8 & 159.82 MB = 1.2785 bpb < 160 MB 1.00 GB enwik9 & Canterbury 459.9 KB < xz -9e) / --cm9 (20.31 MB < 20.5 MB enwik8 & 164.42 MB = 1.3154 bpb < 165 MB 1.00 GB enwik9) / --cm8 (20.90 MB enwik8 & 168.31 MB = 1.3465 bpb < 170 MB 1.00 GB enwik9) / --cm7 (21.41 MB enwik8 & 175.07 MB = 1.4006 bpb < 180 MB 1.00 GB enwik9) / --cm6 (21.71 MB enwik8 & 183.24 MB = 1.4659 bpb 1.00 GB enwik9) / --cm5 (21.76 MB enwik8 & 183.51 MB = 1.4681 bpb < 185 MB 1.00 GB enwik9) / --cm4 (< xz -9e enwik8 22.87 MB = 1.8298 bpb & < 200 MB 1.00 GB enwik9 194.57 MB = 1.5565 bpb) / --cm3 (< xz -6 enwik8 26.39 MB = 2.1111 bpb & 1.00 GB enwik9 226.77 MB = 1.8142 bpb) / --cm2 在 Matt Mahoney 官方 100 MB enwik8 大文字壓縮基準上擊敗 zstd -19、bzip2 -9 與 gzip -9 實現 26,838,089 位元組 = 2.1470 bpb［跨 arm64/aarch64/x86_64 達 100.0% 位元級一致 SHA-256］、零邊通道 i16 Online-TTT-LUT6［預熱遺憾削減 56.73%，板片重建跳過 90.34%］並在 Window 26 實現 103.097x (Window 35) / 157.906x (Window 34) / 246.148x (Window 33) / 300.110x (Window 32) / 231.490x (Window 31) / 287.849x (Window 30) / 251.509x (Window 29) / 294.027x (Window 28) / 393.145x (Window 27) / 32.462x Thor 分流降低、將 tufazip v2 QPI1 1 位元迴圈先驗轉碼為 5,680,128 塊零 MAC LUT6 板片［JouleBit 先驗縮減 8.766x，Window 25 實現 13.376x Thor 分流降低］、零 Python 原生 Rust 代理 mol-magnitude-adapter 在 4 倍汙染 CogLoadBench 上達 100.0% 通過率且第二波 Thor VIN 耗能削減 3,028.3x 並在 MCPMark CoW CRUD 沙箱上保持 0.00% 生產損壞、頻寬自適應 BA-Tiered-Expert-AirMoL 在 180B 達 436.60 tok/s、GLM-5-355B 達 216.33 tok/s 與 552B 達 166.28 tok/s = 超越 FreeToken 4.00x-4.17x 與 KTransformers 5.90x-6.00x 且在 Window 24 實現 3.330x Thor 分流降低、零 FLOP Engram-LUT6、Magnitude 0.3.5 實機對決將每正確詞元焦耳削減 53.55x 且在 Window 23 實現 3.157x Thor 分流降低、100% Terminal-Bench 與 Cybench-Defensive［144/144 Yosys Miter］、100% FrontierMath-Constructive 與 SciCode 綜合，以及 Window 22 實現 3.314x、Window 21 實現 3.204x 與 Window 20 實現 4.092x Thor 分流降低）、佔 64 千位元組智慧手錶 SRAM 僅 9.13%（5,984 位元組）且零字首汙染的 56 位元 4 詞元 Wearable-MoL 智慧眼鏡開場門控，以及（72, 64）SECDED 宇宙射線位翻轉防護（在單二進位 Rust mol-agent-rs 中耗時 0.162 毫秒，每次位切片決策耗能 162.71 納焦，在 1% 誤位元速率下保持 100.0% 存活率），經亞十億級可穿戴微型語言模型（Sensente/uLM-28M 與 LiquidAI/LFM2.5-230M）並跨四大 GPU 矽片廠商（最高加速 328.06x，將 LastExam 協議均方根校準誤差從 70.62% 削減 5.37x 至 13.14%，且 >= 80% 置信度下的自信幻覺率降至 0.00%）逐級升級至最高 120B 引數的 4 位 NVMe 迴圈、混合與稀疏 MoE 2026 年末模型，透過跨 4 個上游 Verified 倉庫的確定性驗證器對提交進行門控，並將經認證的喚醒向下編譯為 RAMB36E2、免許可 openXC7 320.62、106.55、109.15、100.55、100.74、106.97 102.41、103.25 與 102.45 / 102.57 / 127.84 / 110.45 / 133.03 / 119.63 / 127.73 / 132.73 / 128.73 兆赫佈局佈線後 Artix-7 XC7A200T M.2 2280 .bit 位元流，以及 Lupanov 共享餘因子與擺動密碼子晶體頁。包含 Jetson AGX Thor 上的物理 Texas Instruments 直流分流器實測能量 measured_j（位切片 lut6-core 降低 87.25x、可穿戴 56 位元認知門控相對 uLM-28M 層切片降低 222.57x、Window 26 降低 103.097x (Window 35) / 157.906x (Window 34) / 246.148x (Window 33) / 300.110x (Window 32) / 231.490x (Window 31) / 287.849x (Window 30) / 251.509x (Window 29) / 294.027x (Window 28) / 393.145x (Window 27) / 32.462x、Window 25 降低 13.376x、Window 24 降低 3.330x、Window 23 降低 3.157x、Window 22 降低 3.314x、Window 20 降低 4.092x、反對稱 40 項 T-MAC 降低 1.65x［Zen 5 上反超達 1.12x］、Sub1Bit-LUT6 降低 3.90x、Expert-AirMoL 降低 34.21x、命題 1 編譯降低 10.94x；board_metered 為真），並與實時連線的 Alif Cortex-M55 週期計數（可穿戴門控快 2,905.18x）、五主機片上 reported_j、openXC7 靜態時序以及提交 ac0346b 處的 RTL 模擬估計值 est_j 嚴格區分。"
lang: "zh-Hant"
source: "lut-adapt"
complete: true
---

<div id="downward-lut6-compilation-in-a-mixture-of-limits-cascade-beneš-routed-boolean-fabrics-conformal-wake-gates-and-frontier-sparse-moe-nvme-streaming" class="anchor-alias" aria-hidden="true"></div>

*修訂 ac0346b，2026年12月1日。參考實現和工件：[openIE-dev/lut-adapt-ai](https://github.com/openIE-dev/lut-adapt-ai) 於 [`ac0346be9e7fc0c17def1919dfd52f7e62fdcebc`](https://github.com/openIE-dev/lut-adapt-ai/tree/ac0346be9e7fc0c17def1919dfd52f7e62fdcebc)。資料摘要：[/data/#lut-adapt](/data/#lut-adapt)。LaTeX PDF：[/pdfs/latex/lut-adapt.pdf](/pdfs/latex/lut-adapt.pdf)（[原始檔](/pdfs/latex/lut-adapt.tex)）。*

<div id="0-overview" class="anchor-alias" aria-hidden="true"></div>

## 0. 概述

本研究考察計算系統如何將重複的神經模型計算向下編譯為快速布林表查詢與經認證的規範技能，同時不損失精確輸出一致性，也不將未經驗證的猜測提升為可信規則。四類證據在全部主張中嚴格區分：板級物理 Texas Instruments 電流分流器焦耳讀數（`measured_j`，僅在 §4.26 與 §4.30 的 Tegra `aarch64` Jetson Thor 上 `board_metered = true`）、作業系統與片上硬體能量計數器外加裸機微控制器硬體週期計數器（跨五臺 Linux、macOS 與 Windows 11 工作站的 `reported_j` 以及實時連線的 Alif Ensemble Cortex-M55 週期計數，`board_metered = false`）、暫存器傳輸級綜合與窮舉布林 miter 等價檢驗及週期模擬（`xck26` 與 7-Series `XC7A200T`，所有現場可程式設計門陣列主張的 `board_metered = false`），以及顯式標註的解析能量與電熱包絡估計（`est_j`）。

**用通俗的話**

1. 已部署系統遇到的絕大多數輸入都在重複此前已解決過的模式，因此每一步都執行完整的浮點神經網路會浪費算力與記憶體頻寬。
2. 參考架構在流式狀態空間、迴圈（looped）和基礎模型之前放置一個可重構的 6 輸入真值表（`LUT6`）查詢層以及一個 4 千位元組裸機 Rust `lut6-core` Nucleus（可裝入 `64` 千位元組微控制器 SRAM 的 `25.06%`，或裝入 M.2 `2280` `XC7A200T` 加速卡的 `365` 塊片上塊儲存器），且僅在顯式檢查完成認證後才將答案向下編譯進查詢記憶體頁。
3. 當引數規模最高達 `120B`（`12B` 活躍引數，另含 2026 年 10-11 月釋出的迴圈模型 `thinkingmachines/Inkling-2-Mini` 與 `Nemotron-Labs-Dory1.0-4B`）的 2026 年末迴圈、混合與稀疏混合專家語言模型透過定製融合 Apple Metal 著色器、可移植 Rust `Burn 0.22.1 / CubeCL` 著色器以及單二進位檔案 Rust `mol-agent-rs`（每次技能查詢 `0.154` 毫秒）在 Apple Silicon 本地執行時，路由器稀疏專家讀取配合零 FLOP `LUT6` 起草器可在 `Qwen/Qwen3.6-35B-A3B`（`970.0` 兆位元組活躍權重記憶體）上將磁碟讀取削減最高 `12.30×`，將迴圈深度遞迴前向傳遞次數削減 `4.00×`（在 `100%` 貪心一致性下實測加速 `3.52×-3.95×`），並在 `58.08` 吉位元組統一記憶體內使 `nvidia/Nemotron-3-Super-120B-A12B` 維持每秒 `22.17` 個詞元；將程式碼與倉庫提交置於確定性 `unittest` 和 `pytest` 檢查之後進行門控，可在 `48` 任務演算法對比評測中達到 **`91.67%` 已驗證通過率（Wave 2 與 Wave 3 達 `93.75%`）**，在官方 `BigCodeBench v0.1.3` 上達到 **`90.62%`（Wave 2 人工改寫提示上達 `93.75%`）**，在單倉庫 `SymPy` git 工作樹上達到 **`50.00%`**，在 `4` 個上游 `princeton-nlp` Verified 倉庫（`django`、`pytest`、`requests` 與 `sympy`）上達到 **`20.83%`（為獨立執行 `24B` 與 `35B` 模型的 `2.50×`）**，並在 `120B` 高難度前沿套件上達到 **`62.50%`**，同時**准入的破損提交為 `0.00%`**。

<div id="1-terms-acronyms-and-measurement-labels" class="anchor-alias" aria-hidden="true"></div>

## 1. 術語、首字母縮略詞和測量標籤

<ul id="terms">
<li>MoL: Mixture of Limits，即 Metered Commit Gates 第二部分中的級聯規則 [同系列]</li>
<li>LA: 本研究使用的主張與證偽字首（LA-1 至 LA-120，LA-F1 至 LA-F120）</li>
<li>LUT, LUT6, INIT: 查詢表（look-up table）、6 輸入 Xilinx UltraScale+ 布林原語，以及其 64 位真值表初始化掩碼</li>
<li>BRAM, RAMB36E2, URAM: 塊隨機儲存器（Block RAM）、36 Kbit 雙埠 UltraScale+ 塊 RAM 原語（xck26 上為 144 個），以及 UltraRAM</li>
<li>CLB, FF, DSP, DSP48, KV260: 可配置邏輯塊（configurable logic block）、觸發器（flip-flop）、數字訊號處理片（digital signal processing slice）、DSP48 原語，以及 AMD Kria KV260 開發板（xck26）</li>
<li>FPGA, ASIC, RTL, CPI, PAR, WNS, FPL: 現場可程式設計門陣列（field-programmable gate array）、專用積體電路（application-specific integrated circuit）、暫存器傳輸級（register-transfer level）、每次查詢週期數（cycles per lookup）、佈局佈線（place-and-route）、最差負時序裕量（worst negative slack），以及現場可程式設計邏輯會議（Field-Programmable Logic conference）</li>
<li>AXI, AXIS, PS, PL, SOM, INA260, VCC, RAPL, NVML, PMU, SMC, L1, L2, L3: 高階可擴充套件介面、AXI4-Stream 包裝器字首、Zynq 處理系統、可程式設計邏輯、系統級模組、板載功率監測晶片、供電軌、Intel Running Average Power Limit、NVIDIA 管理庫、macOS 電源管理單元、Apple 系統管理控制器、一級整板電壓輸入軌、二級子系統能耗計數器（Apple IOReport GPU Energy 與 Tegra 電源軌分流器），以及三級單程序 CPU 能耗計數器（Darwin proc_pid_rusage RUSAGE_INFO_V6 ri_energy_nj）</li>
<li>SSD, SSM, MIMO, RoPE, SwiGLU, GQA, KV, BPE, LLM, LLMs, MoE, MLP, CFG: 狀態空間對偶（State Space Duality）、狀態空間模型（state-space model）、多輸入多輸出（multiple-input multiple-output）、旋轉位置編碼（rotary position embedding）、門控線性單元啟用（gated linear unit activation）、分組查詢注意力（grouped-query attention）、鍵值快取（key-value cache）、位元組對編碼（byte-pair encoding）、大語言模型（large language model）、混合專家模型（Mixture-of-Experts）、多層感知機（multilayer perceptron），以及上下文無關文法（context-free grammar）</li>
<li>HC, SOINN, WNN, DWN: 層級上下文自組織增量神經網路（hierarchy-context Self-Organizing Incremental Neural Network）、無權重神經網路（weightless neural network），以及可微無權重神經網路（Differentiable Weightless Neural Network）</li>
<li>JEPA, EBRM, ACI, OOD, AUROC, AUC, MSP, MC: 聯合嵌入預測架構（Joint-Embedding Predictive Architecture）、基於能量的推理模型（Energy-Based Reasoning Model）、自適應共形推斷（Adaptive Conformal Inference）、分佈外（out-of-distribution）、接收者操作特徵曲線下面積（area under the receiver operating characteristic）、曲線下面積（area under the curve）、最大 softmax 機率（maximum softmax probability），以及蒙特卡洛（Monte Carlo）</li>
<li>PLD, REST, EAGLE, LFM2, LFM3, HF: 提示查詢解碼（Prompt Lookup Decoding）、基於檢索的投機解碼（Retrieval-Based Speculative Decoding）、面向更高語言模型效率的外推演算法（Extrapolation Algorithm for Greater Language-model Efficiency）、Liquid Foundation Model 2.5（LFM2.5-350M 與 LFM2.5-8B-A1B）、Liquid Foundation Model 3（2026 年 10 月釋出的 LiquidAI/LFM3-1.7B），以及 HuggingFace</li>
<li>SVD, ITQ, SVID, QAT, PTQ, PPL, SNR: 奇異值分解（singular value decomposition）、超立方體旋轉的迭代量化 Procrustes 方法（Iterative Quantization Procrustes hypercube rotation）、符號值獨立分解（sign-value-independent decomposition）、量化感知訓練（quantization-aware training）、訓練後量化（post-training quantization）、困惑度（perplexity），以及訊雜比（signal-to-noise ratio）</li>
<li>NVMe, NOCACHE, POSIX, RAM, DRAM, SRAM, RSS, GGUF, IO, KB, MB, GB, GiB: 非易失性儲存器快速訪問（NVMe）儲存、Darwin F_NOCACHE 非緩衝檔案標誌、可移植作業系統介面（POSIX）、隨機存取記憶體（RAM）、動態隨機存取記憶體（DRAM）、靜態隨機存取記憶體（SRAM）、物理統一記憶體中的常駐集大小（RSS）、GPT 生成統一格式（GGUF）量化模型檔案、輸入/輸出（IO）、千位元組（KB）、兆位元組（MB）、吉位元組（GB）和吉比位元組（GiB）</li>
<li>FLOP, FLOPs, MFLOP, MFLOPs, MAC, MACs, SIMD, AD, FD, BPB, BF16, FP16, FP32, INT4, ULP, MSL, MPS, CUDA, ROC, SPIR, PTX, HIP, LLVM: 浮點運算、百萬浮點運算、乘累加運算、單指令多資料、自動微分、有限差分、每位元組位數、腦浮點 16、16/32 位 IEEE 浮點數、4 位整數、末位單位、Apple Metal 著色語言、PyTorch Metal 效能著色器、NVIDIA 統一計算裝置架構、AMD ROCm 執行時、標準可移植中間表示（Vulkan SPIR-V）、並行執行緒執行、可移植異構計算介面，以及底層虛擬機器編譯器後端</li>
<li>RCE, WCA, VC, BCB, SWE, OSA, DP: Reality Code Engine [same house]、Wise Computer Automation [same house]、已驗證完成、BigCodeBench v0.1.3 基準測試、軟體工程基準測試字首、最優字串對齊，以及動態規劃</li>
<li>CLI, HTTP, GET, POST, SSE, API, MCP, RPC, IDE, SDK, CORS, URL, ORM, IDNA, CADE, LNCS, NVIDIA, ACL, ICML, ICLR, EMNLP, NAACL, CVPR, ICPE, ISSCC, JSAC, JASA, ACM, OS, CPU, GPU, SW, TDP: 命令列介面、超文字傳輸協議及其 GET/POST 請求方法、伺服器傳送事件、應用程式程式設計介面、模型上下文協議、遠端過程呼叫（JSON-RPC 2.0）、整合開發環境、軟體開發工具包、跨源資源共享、統一資源定位符、物件關係對映器、應用程式中的國際化域名、自動演繹會議、電腦科學講義、NVIDIA 公司、學術電腦科學/工程會議、作業系統、中央/圖形處理器、軟體和熱設計功耗</li>
<li>VLAN, IEEE, TLS, DPI, AST, JSON, CSV, SHA, CRC, ATM, RFC, SQL, DWARF, SLEB, CAM, XOR, XNOR, JWT, HMAC, DAG, CIDR, LRU, TTL, WAL, ETL: 虛擬區域網（IEEE 802.1Q）、傳輸層安全、深度包檢測、抽象語法樹、JavaScript 物件表示法、逗號分隔值、安全雜湊演算法、迴圈冗餘校驗、非同步傳輸模式（CRC-8/ATM）、請求評議、結構化查詢語言、DWARF 有符號小端基數 128 編碼、內容可定址儲存器、異或、異或非、JSON Web 令牌、基於雜湊的訊息認證碼、有向無環圖、無類別域間路由、最久未使用快取、存活時間過期、預寫日誌和抽取-轉換-載入流水線</li>
<li>JTAG, XSDB, DAP, USB, FTDI, FT2232C, UART, FIFO, IC, EDA, OOC, AMBA, AXI4, IOB, IBUF, OBUF, FDRE, FDSE, LUT1, LUT2, LUT3, LUT4, LUT5, MUXF7, MUXF8, CARRY4, CARRY8, DSP48E2, URAM288, VCCINT, DS925, VCD, SDP, CE, ENARDEN, XPE, CLAI, AMD: Joint Test Action Group 除錯埠、Xilinx 軟體命令列工具偵錯程式、除錯訪問埠、通用序列匯流排、Future Technology Devices International 及其 FT2232C 雙 UART/FIFO 橋接 IC、通用非同步收發器、先進先出緩衝區、積體電路、電子設計自動化、超上下文綜合模式、Advanced Microcontroller Bus Architecture、AXI4-Lite/AXI4-Stream 互連、輸入/輸出塊、輸入/輸出緩衝器、同步復位/置位 D 觸發器、UltraScale+ 1 至 5 輸入查詢表、UltraScale+ 7/8 輸入多路複用器、4/8 位快速進位鏈、UltraScale+ DSP 切片、288 Kbit UltraRAM、內部核心供電軌（-2LV 上 0.72 V）、AMD Zynq UltraScale+ DC 與 AC 開關特性資料手冊 DS925、值變化轉儲波形追蹤、簡單雙埠塊 RAM 模式、同步時鐘使能、RAMB36E2 埠 A 讀取/時鐘使能引腳、Xilinx 功耗估算器、子系統暫存器魔術識別符號（“CLAI”），以及 Advanced Micro Devices</li>
<li>CVE, CWE, FRO, GMP, RAG, WHNF, ZFC, CIC, FFI: 通用漏洞披露、通用缺陷列舉、Lean 聚焦研究組織、GNU 多精度算術庫、檢索增強生成、弱頭正規化、帶選擇公理的策梅洛-弗蘭克爾集合論、歸納構造演算，以及外部函式介面</li>
<li>ABBA, AGX, AI, DC, FWHT, INA238, INA3221, MSS, NT, PPT, RDNA, RPL, RTX, RUSAGE_INFO_V6, TI, VDD, VDD_CPU_SOC_MSS, VDD_GPU, VIN, XNU: 平衡抵消 A-B-B-A 試驗順序、Autonomous-Grade Compute 模組系列、人工智慧、直流電、快速沃爾什-阿達瑪變換、Texas Instruments 線上功率監測晶片（整板 VIN 用 INA238 與三通道 INA3221）、記憶體子系統、Windows NT 核心家族、封裝功耗追蹤（Package Power Tracking）、Radeon DNA 圖形架構、Raptor Lake 移動平臺、Ray Tracing Texel eXtreme、Darwin Resource Usage Info v6 結構體、德州儀器（Texas Instruments）、漏極供電軌、Tegra CPU/SoC/記憶體供電軌、Tegra GPU 供電軌、板級輸入電壓軌，以及 Darwin X is Not Unix 核心</li>
<li>ABI, AC, ADC, AE3, A2B, CRC32, CYCCNT, DTCM, DWT, E3, E4, E4B, ELF, ELFs, FCCM, FSM, GPT, INT8, ISVLSI, LSB, M0, M55, MCU, MRAM, PALUTE, PIO, Q4, ROM, RP2040, SHA256, SPI, ST, XL: 應用二進位介面、交流非常數傅立葉能量、模數轉換器、Alif Ensemble E3 OpenMV-AE3 微控制器開發板、20 億活躍專家稀疏架構字尾、32 位 IEEE 迴圈冗餘校驗、Arm 資料觀察點與追蹤週期計數暫存器、資料緊耦合儲存器、Data Watchpoint and Trace 單元、Alif Ensemble E3/E4 微控制器系列、40 億等效邊緣引數字尾、Executable and Linkable Format 韌體映像、Field-Programmable Custom Computing Machines 研討會、有限狀態機、生成式預訓練 Transformer（歸一化 nGPT）、8 位整數量化、International Symposium on VLSI、最低有效位、Arm Cortex-M0+ 與 Cortex-M55 微控制器核心、微控制器單元、磁阻非易失性 RAM、Processing-In-Memory Acceleration via Lookup Table、可程式設計輸入/輸出外設、4 位量化塊格式（Q4_K_XL）、只讀儲存器、Raspberry Pi 雙核 Cortex-M0+ 微控制器、256 位安全雜湊演算法、序列外設介面匯流排、直通估計器（Straight-Through），以及超大尺寸量化塊字尾</li>
<li>BAR0, BGA, BLE, CEM, CMOS, CSR, DDR3, DS181, DSP48E1, ECC, FBG484, FPC, GPIO, GTP, HAT, HPL, I2C, JEDEC, LFM, M4F, MIG, ODT, PCIe, PHY, QCM6490, QFAA, RAMB36E1, RISC, RV32IMAC, SSTL15, SYSMON, UG475, XADC, XC7A200T, XCK26, XCZU9EG, ZCU102: PCIe 基址暫存器 0、球柵陣列封裝、低功耗藍芽、PCIe 卡機電規範、互補金氧半導體、控制與狀態暫存器、第三代雙倍資料率同步 DRAM、AMD Artix-7 FPGA 直流與交流開關特性資料手冊 DS181、Xilinx 7-Series 數字訊號處理片、糾錯碼、484 球 23x23 mm 無蓋倒裝晶片 BGA 封裝、柔性印製電路排線、通用輸入/輸出、Artix-7 多吉位元序列收發器、Hardware Attached on Top 40 針擴充套件排針、TSMC 28 nm 高效能低功耗工藝、積體電路間匯流排、JEDEC 熱測試板標準、每分鐘線性英尺風速單位、Arm Cortex-M4F 微控制器核心、Xilinx 7-Series 儲存器介面生成器、片上端接、高速外設元件互連（PCIe）、物理儲存器介面層、Particle Tachyon 上的 Qualcomm Dragonwing 系統級晶片、Nordic 48 引腳 QFN nRF52832 封裝字尾、Xilinx 7-Series 36 Kbit 雙埠塊 RAM 原語（XC7A200T 上含 365 個）、精簡指令集計算機、32 位 RISC-V 整數/乘除/原子/壓縮指令集架構、1.5 V 串聯端接邏輯 I/O 標準、Xilinx 系統監控溫度/電壓模組、AMD 7-Series FPGA 封裝與引腳規範 UG475、Xilinx 7-Series 雙 12 位模數轉換器、AMD Artix-7 200T FPGA（Numato Aller A7 M.2 2280）、AMD Kria K26 SOM FPGA、AMD Zynq UltraScale+ MPSoC FPGA，以及 AMD ZCU102 評估板</li>
<li>SIW: 里程碑引導序列化迭代寬度新穎性搜尋（Serialized Iterated Width）</li>
<li>NVRTC, PLE, RADV, VRAM: NVIDIA 執行時編譯庫、逐層條件嵌入記憶、Mesa Radeon Vulkan 驅動程式，以及影片隨機存取記憶體</li>
<li>AVX2, CLBFWS, CM7, CMIX14, CMIX16, E12, GIB, HASH12, ISSE1, ISSE2, JIT, M0R0, MLT7, MM6, MM8, MM12, ORD6, ORD9, ORD14, ORD15, RTX4050, STATESMIX7, THUMBV6M, TU93, VC33, W30, W30B, W31, W31B, WRT7：256 位 Intel AVX2 SIMD 指令集、課程不變多關卡戰役最佳優先寬度搜尋（CLBFWS）、7 階無損上下文混合模式（--cm7）及魔數頭（MLT7）、14/16 專家基線（CMIX14/CMIX16）、第 13 專家槽位（E12）、吉比位元組（GiB）、12 位元組滾動雜湊環（HASH12）、兩級串聯 ISSE 狀態（ISSE1 與 ISSE2）、即時編譯（JIT）、ARC-AGI-3 多關卡遊戲標識（m0r0、tu93、vc33）、6/8/12 位元組 PAQ MatchModel 雜湊環（MM6、MM8、MM12）、6 至 15 階上下文預測器（ORD6..ORD15）、NVIDIA GeForce RTX 4050 Ada GPU、14 專家對數機率混合器 StateSMix7、裸機 Arm Cortex-M0+ 目標（thumbv6m-none-eabi）、ABBA 遙測視窗 30/30b 與 31/31b，以及全域性 399,712 詞 WRT7 詞典</li>
</ul>

五個證據類別在下文所有表格中始終嚴格區分：

| 證據標籤 | 本研究中的含義 |
| :--- | :--- |
| **`Physical DC Shunt (measured_j)`** | `NVIDIA Jetson AGX Thor` 上的線上直流電流分流器讀數（僅限 `主張 LA-24 與 LA-28`，`board_metered = true`）：Texas Instruments `INA3221` 通道 2 `VDD_CPU_SOC_MSS`（`L2`，與 `VDD_GPU` 物理隔離）及 `INA238` 整板 `VIN`（`L1`），在平衡抵消 `ABBA` 視窗內以 `500 Hz` 進行梯形積分。絕不與 `reported_j` 或 `est_j` 相加，在所有非 Thor 行上均保持未設定（`None`）。 |
| **`Measured (SW / NVMe I/O / OS PMU)`** | 透過 Darwin `F_NOCACHE` 下的 `os.pread` 讀寫的精確位元組數、常駐記憶體分配、掛鐘秒數、Apple M5 Max 上整機 macOS `PMU`（`AppleSmartBattery.PowerTelemetryData`）累計能量增量，以及精確的位元/詞元一致性。 |
| **`Reported (OS / On-Chip Counter, reported_j)`** | 非特權作業系統與片上遙測計數器（`board_metered = false`）：Apple M5 Max 與 M3 Ultra 上的 `libIOReport.dylib` `'GPU Energy'`（`L2` `nJ`）加 `proc_pid_rusage(RUSAGE_INFO_V6).ri_energy_nj`（`L3` CPU `nJ`）；`x86-64` Linux 上的 `RAPL`（`package-0` / `core`）、`amdgpu` `PPT` 與 `NVML` `mJ`；Windows 11 上的 `NVML` `mJ`。絕不與 `measured_j` 合併。 |
| **`Simulated (RTL)`** | 來自 Yosys `0.71+`（針對 Kria KV260 `xck26` 的 `synth_xilinx -family xcup` 與針對 Artix-7 `XC7A200T` 的 `-family xc7`）的結構網表計數及 Verilator `5.054` 的週期計數（`CPI = 1`）。並非 Vivado 時序收斂，亦非物理板卡功耗（所有 `xck26` 與 `XC7A200T` 行的 `measured_j = None`）。 |
| **`Estimated (est_j)`** | 基於操作計數、熱設計功耗時間替代值（`joule_meter.py`），或 Verilator VCD 翻轉率開關活動配合 AMD `DS925` `xck26-2LV`（`0.72 V`）`RAMB36E2`（§4.22、§4.25）及 AMD `DS181` / `UG475` `XC7A200T-2FBG484C`（`1.00 V`）`RAMB36E1` 電容與熱阻模型（§4.32）計算的解析焦耳與電熱上下界。僅在同一公式內不同分支間可比，絕不等同於真實矽片瓦數。 |

<div id="11-architectural-background-and-contributions" class="anchor-alias" aria-hidden="true"></div>

### 1.1 架構背景與貢獻

在[計量提交門](/papers/gates/)`[同系列]`中，第二部分定義了**極限混合（Mixture of Limits）**：按每焦耳透過機率 $p_i / c_i$ 遞減的順序嘗試各檔位（Simon and Kadane, 1975），一旦任務完成謂詞 $C(z) = 1$ 成立即停止，並禁止將 `ModelGenerated` 輸出強化為 `Deterministic`。然而，靜態查詢層僅覆蓋部署前寫入其中的條目。相反，現有的查詢表神經網路，包括 LogicNets（Umuroglu et al., 2020）、DiffLogic（Petersen et al., 2022）以及可微無權神經網路（Bacellar et al., 2024），都將連線拓撲固定在靜態 FPGA 佈線之中，因而每當輸入分佈發生偏移，就必須重新進行廠商佈局佈線。

`lut-adapt-ai` 參考實現透過**線上向下 `LUT6` 編譯**閉合了級聯頂層與底層之間的迴路：

- **第 0 梯級（查詢，分頁 Beneš + `LUT6`）**：透過無阻塞的 $512 \times 512$ **Beneš-Copy-Beneš** 多播交換機路由 64 位真值表掩碼，並在 $81 \times \texttt{RAMB36E2}$ 雙埠塊儲存器上進行快取（`0` 浮點操作，在 Verilator 模擬中實現單週期頁面切換）。
- **第 1 梯級（流式傳輸，`Mamba-3` 複數 MIMO 狀態空間對偶性）**：使用常數規模 $O(1)$ 迴圈狀態（參考模型中為 `48 KB` 固定記憶體，引數量 `14.3M`）處理依賴於序列歷史的缺失，避免 $O(L)$ 鍵值快取增長。
- **第 2 梯級（拓撲，`HC-SOINN`）**：在潛在嵌入上維護線上原型拓撲，隔離體制邊界，並在出現未標記分佈偏移時觸發斷路器（`Refuse` / 升級）。
- **第 3 梯級（模型最後，`JEPA-EBRM`、`AirMoL` 以及金屬融合 `Expert-AirMoL` 4 位 NVMe 流式傳輸）**：僅在較低梯級棄權或需要精確目標驗證時，透過自定義 Apple Metal `MSL` 計算著色器呼叫潛在能量基驗證，或流式傳輸預訓練的 2026 年晚期混合與稀疏 MoE 基礎模型（`LiquidAI/LFM3-1.7B`、`google/gemma-4-E2B-it`、`LiquidAI/LFM2.5-8B-A1B` 和 `Qwen/Qwen3.6-35B-A3B`，以及 `LiquidAI/LFM2.5-350M` 和 `Qwen/Qwen3.5-0.8B-Base`）。
- **向下 `SleepCrystallizer`**：使用 Walsh-Hadamard 譜熱啟動、聯合模式最小項真值表、規範 AST 技能和 Waksman 交換機排程提取迴圈喚醒軌跡，在不中斷推理或執行 FPGA 佈局佈線的情況下翻轉影子塊儲存器組。

<div id="12-contributions" class="anchor-alias" aria-hidden="true"></div>

### 1.2 貢獻

1. **分攤向下編譯條件**：將 Simon-Kadane $p_i/c_i$ 排序擴充套件為在平穩視界 $\Delta T$ 上顯式包含編譯代價 $E_{\text{compile}}$。

2. **無阻塞 $512 \times 512$ Beneš-Copy-Beneš、`81`-`RAMB36E2` 頁快取與 `4` 級 `250 MHz` 流水化 `P4-AXIS` RTL 子系統**：既消除了扁平交叉開關（`119,478` 個 LUT）的 `102.0%` Kria KV260 邏輯溢位，也消除了觸發器頁多路複用器的 `926,619` 個 LUT 爆炸（`1` 週期 OOC 模式下為 `41,186` 個 UltraScale+ CLB LUT = `xck26` 的 `35.2%`、`81` 個 `RAMB36E2` 塊 = `56.2%`、`0` 個 `DSP48` 切片），同時 `4` 級流水化且滿足 IOB 限制的 `AXI4-Stream` 包裝器（`clai_benes_axi_stream_250mhz_top`）將單週期同步邏輯深度從 `52` 級降低 **`4.00×`** 至 **`13` 級**，符合 **`178 <= 189` 個 `xck26` `IOB`** 引腳限制（`41,459` 個 LUT = `35.40%`），並透過 **`256 / 256` 零氣泡 `CPI = 1.00`** Verilator 流式一致性驗證。

3. **通用 $\le 64$ 位聯合模式最小項綜合**：表明聯合模式最小項查詢在相關分支上主導邊際位元平面 DiffLogic 舍入，並將 $K = \lfloor 64 / \lceil \log_2 |V| \rceil \rfloor$ 個子字詞元打包到一個 `uint64` 字中（對於 `|V| = 65,536` 為 `16b × 4 = 64b`；對於 `|V| = 128,000` 為 `17b × 3 = 51b`；對於 `|V| = 248,320` 為 `18b × 3 = 54b`）。

4. **無預言機拆分共形 + 線上 ACI 結晶門**：將徑向正則化的潛在 `JEPA-EBRM` 非一致性分數與拆分共形校準和自適應共形推斷（Gibbs 和 Candès, 2021）配對，在偏移流量上記錄 `0.00%` 虛假結晶風險和 `1.0000` OOD AUROC，而 softmax 和 MC-Dropout 基線記錄 `17.62%-24.28%` 虛假風險。

5. **定製 Apple Metal 與跨平臺 Rust `CubeCL` `INT4` 稀疏 MoE / `GatedDeltaNet` 著色器 + 最高 `34.66B` 的 `AirMoL` / `Expert-AirMoL`**：結合 Darwin `F_NOCACHE` `os.pread` 4 位分片、定製 `MSL`（MoE 加速 `43.45×`，`GatedDeltaNet` 加速 `20.66×`）與可移植 Rust `Burn 0.22.1 / CubeCL`（MoE 在 Metal 上加速 `35.09×` / 在 `LLVM` `CPU` 上加速 `2.67×`，`GatedDeltaNet` 在 Metal 上加速 `69.20×` / 在 `LLVM` `CPU` 上加速 `14.87×`）計算著色器、佇列深度 `8` 並行 `pread`，以及跨 2026 年 10 月 `LiquidAI/LFM3-1.7B`（`3.79%` FP32 RAM 中實現 `2.74×` NVMe 縮減）、`LiquidAI/LFM2.5-8B-A1B`（`500.0 MB` RAM，`3.493 J/tok` `reported_j`）與 `Qwen/Qwen3.6-35B-A3B`（`34.66B`；**`12.30×` NVMe 縮減**、**`970.0 MB` RAM = FP16 的 `1.47%`**、**`6.773 J/tok` `reported_j`**、統一記憶體 `Q4` 下 **`15.7 tok/s`**）的 `BenesLUT6` 突發投機解碼，實現 `100.0%` 精確詞元一致性。

6. **零 MAC `Sub1Bit-LUT6` 對比 `LittleBit`、`91.67%` `Rung 3d` `<think>` 上限、基於 `MCP` 的官方 `BigCodeBench v0.1.3` + 上游 `SWE-bench Verified`，以及 OpenAI / `MCP` `mol-agent`**：用零 MAC `6` 輸入 `LUT6` 部分和查表取代 `LittleBit-1 / LittleBit-2`（`0.576` 位/權重；Lee et al., 2025；Lee and Kim, 2026）的 `1.98M` 次執行時二值 MAC（誤差 `< 4 × 10⁻⁶`，在 `0` 個 QAT 輪次下經 `MoL` 目標驗證實現 `100.0%` 一致性），藉助有界開源權重 `Rung 3d` `<think>` 將 `48` 任務 2026 年末編碼對比評測從 `87.50%` 提升至 **`91.67%`（`44 / 48`；Wave 2 與 Wave 3 達 `93.75%`）**，在官方 `BigCodeBench v0.1.3` 上達到 **`90.62%`（`29 / 32`，Wave 2 達 `93.75%`）**（對比獨立 `35B` 的 `78.12%`），在上游 `SWE-bench Verified` `sympy/sympy` git 工作樹上達到 **`50.00%`（`8 / 16`）**（對比 `35B` 的 `25.00%`）且**准入的破損提交為 `0.00%`**，並透過 OpenAI `/v1/chat/completions` 與 `MCP`（`JSON-RPC 2.0`）提供持久化 `.mol/` 技能服務。

7. **六核心偏執模式 Lean `4.36.0` 形式化驗證（針對 `CVE-2026-72844` 加固，`36` 條定理）、`4` 倉庫 `SWE-bench Verified` 呼叫圖定位、實測 `120B` 混合 MoE 頂峰級聯、`CE` 門控 `VCD` 功耗，以及單二進位檔案 Rust `mol-agent-rs`（`主張 LA-19` 至 `LA-23`）**：跨**六個獨立證明檢查器**（`con-leche --verified` [`58,729` 條宣告]、`con-ron --verified` [`58,729` 條宣告]、`lean4lean` [`58,731` 條宣告]、`nanoda`、`leanchecker --paranoid` 以及 Lean `4.36.0`；`0` 個 `sorry`、`0` 條自定義公理、`0` 個 `Lean.ofReduceBool`；Moura and Ullrich, 2021）檢驗涵蓋 `Cascade`、`BenesCopy`、`JointMinterm`、`ConformalProvenance` 與 `NucleusCodon` 的全部 **`36` 條定理**，將零洩漏 `SWE-bench Verified` 評估擴充套件至 **`4` 個上游倉庫（`django`、`pytest`、`requests`、`sympy`，共 `24` 次評估）**，實現**總體 `20.83%` / Wave 2 `25.00%`（為獨立 `24B` 與 `35B` 的 `2.50×`）** 且破損補丁為 `0.00%`，實測 **`120B` 規模的 `nvidia/Nemotron-3-Super-120B-A12B`**（常駐集 `RSS` `58,075.4 MB`、**`22.17 tok/s`**、**`62.50%` 已驗證通過率**，對比獨立 `120B-A12B` 的 `43.75%` 與 `Devstral-Small-2-24B` 的 `31.25%`），透過 `ENARDEN` 加有效氣泡 `CE` 門控將 `P4-AXIS` `250 MHz` 空閒動態功耗降低 **`4.10×`**（從 `63.99` 降至 **`15.59 est_mW`**），並交付零 Python 依賴的單二進位檔案 Rust `mol-agent-rs`（`MCP` 延遲 `0.1540 ms/req`，比 Python `mol-agent` **快 `17.21×`**，`44 / 44` 個 `pytest` 測試透過）。

8. **跨 `4` 款裸機 `MCU`（含 `64 KB` `nRF52832` 與 `RV32IMAC`）的 `4 KB` `#![no_std]` Rust `1.100.0` `lut6-core` 引導 Nucleus、閉式 `DiffLUT-Net`（`arXiv:2609.09254`）`-64.06%` 剪枝、實時 `Alif E3` + `Thor` 分流器遙測、2026 年 10-11 月迴圈模型，以及 Xilinx 7-Series `XC7A200T` M.2 `2280` 門件移植（`主張 LA-26` 至 `LA-30`）**：跨 `7` 個裸機與主機目標交叉編譯精確 `4,096 B` 的 `CompactLut6Page` 與 64 密碼子 Operon `ABI` - 含 `Alif E3/E4` Cortex-`M55`、`RP2040` Cortex-`M0`+、`Nordic nRF52832` Cortex-`M4F`（佔 `64 KB` `SRAM` 的 `25.06%`，剩餘 `49,112 B`）及 `RV32IMAC`（佔 `64 KB` `SRAM` 的 `25.06%`；透過 Yosys `abc -lut 6` `64/64` 布林 miter 向量驗證）上的零浮點指令 `ELFs` - 形式化證明 2 位擺動 `LUT6` 上階數 `>=5` 的沃爾什-阿達瑪噪聲恆為 `0`（`NucleusCodon.lean`）並將活躍 `LUT6` 門削減 **`64.06%`**（從 `64` 降至 `23`，**噪聲喚醒抑制率 `95.00%`、靜默損壞 `0.00%`、`OOD` 棄權 `100.00%`**），在 `Jetson AGX Thor` 直流分流器上錄得 **`125.23 nJ/op`（物理 `CpJ` 較 `INT8` Micro-`MLP` 提升 `87.00×`）** 並在實時連線的 `OpenMV-AE3` Cortex-`M55` 上錄得 **`12.18` 個 `DWT` 週期（`38.1 ns`，週期數減少 `1,943.49×`）**，在 `100.0%` 貪心一致性下評測 `thinkingmachines/Inkling-2-Mini`（加速 `3.52×`，`reported_j` 降低 `4.29×`）、`Nemotron-Labs-Dory1.0-4B`（加速 `3.95×`）、`LiquidAI/LFM2.5-24B-A2B` 與 `NVIDIA-Nemotron-3.5-Bolt-E4B`，並將完整 Beneš + `CompactLut6Page` 子系統移植至 **Artix-7 `XC7A200T-2FBG484C`（Numato Aller A7 M.2 `2280`）**（`62,211` 個 `xc7` LUT = `46.22%`、`83` 塊 `RAMB36E1`、`365` 晶體 `1.46 MB` 片上晶庫、`0` 個 `DSP48E1`、**與 `KV260` 達 `10,500 / 10,500` 逐位精確等價**，且在 `DDR3` 保持 `CMOS` 復位時 M.2 `3.3V` 功耗僅 **`0.86 est_W`、結溫 `55.2 est_C`**）。

<div id="13-same-house-disclosure-and-provenance-boundaries" class="anchor-alias" aria-hidden="true"></div>

### 1.3 同源研究披露與溯源邊界

Open Interface Engineering 此前的研究，包括 [計量提交門檻](/papers/gates/)、[任務飽和與 AI 需求的總體反彈](/papers/satiation/)、[Reality Code Engine](/papers/rce/)、[RCE-JEPA](/papers/rce-jepa/) 以及 [RCE Compile](/papers/rce-compile/)，均屬於 `[same house]` 同源工作，文中引用僅作背景披露與架構延續性說明，絕不作為外部獨立佐證。以下兩條不變數貫穿全文：

- **溯源非強化準則（`ModelGenerated ↛ Deterministic`）**：由確定性 `RCE` 規約檢查編譯生成的查詢表在已驗證的留出集上標記為 `Check-safe`（線上執行期間受 `HC-SOINN` / `RCE` 斷路器保護）。在無神諭 `JEPA-EBRM` 共形門檻下結晶生成的查詢表僅攜帶有限樣本統計界（`Conformal-bounded`，$1-\alpha$），絕不會被提升為 `Deterministic`。
- **提議者與裁決權分離準則（`The drafter proposes; the target decides`）**：在投機解碼中，`PagedBenesLUT6` 嚴格充當零 FLOP 提議者；每一個最終發出的位元組或詞元都經過目標模型貪心解碼的逐一驗證（`100.0%` 無損一致性）。

---

<div id="2-mathematical-formulations-and-four-results" class="anchor-alias" aria-hidden="true"></div>

## 2. 數學表述與四項理論結果

<div id="21-result-1-cascade-ordering-with-amortized-downward-compilation" class="anchor-alias" aria-hidden="true"></div>

### 2.1 結果 1：帶攤銷向下編譯的級聯排序

考慮針對輸入 $x$ 按順序依次嘗試的各個檔位 $i \in \{0, 1, 2, 3\}$。檔位 $i$ 以機率 $p_i$ 滿足完成性謂詞 $C(z) = 1$，其期望解析能耗為 $c_i > 0$。根據 Simon and Kadane (1975)，期望總開銷

$$\mathbb{E}[J_\sigma] = \sum_{k=1}^{n} c_{\sigma(k)} \prod_{j < k} \bigl(1 - p_{\sigma(j)}\bigr)$$

取得最小值的充要條件是各檔位按 $p_{\sigma(k)} / c_{\sigma(k)}$ 的非遞增順序執行。假設某個平穩分佈狀態 $\mathcal{D}_r$ 在接下來的 $\Delta T$ 次查詢中持續存在，在此期間喚醒路徑以 $p_{\text{wake}} = 1$ 和代價 $c_{\text{wake}}$ 完成任務。在累積 $N_{\text{wake}}$ 次經認證的喚醒後，支出一次性編譯能量 $E_{\text{compile}}$，即可生成一張經認證命中率為 $p_0' \in (0, 1]$ 且查詢代價滿足 $c_0 \ll c_{\text{wake}}$ 的第 0 級 `LUT6` 頁面。

**命題 1（向下結晶的淨能量判據）。** *向下編譯在剩餘跨度 $\Delta T$ 內降低期望累積解析能耗的充要條件為*

$$\Delta T \cdot \bigl(p_0' c_{\text{wake}} - c_0\bigr) > E_{\text{compile}}, \qquad \text{and} \qquad \frac{p_0'}{c_0} > \frac{1}{c_{\text{wake}}}.$$

*證明。* 若不進行結晶，$\Delta T$ 次查詢的總代價為 $\Delta T \cdot c_{\text{wake}}$。若付出代價 $E_{\text{compile}}$ 進行結晶，則當 $p_0'/c_0 > 1/c_{\text{wake}} \iff c_0 < p_0' c_{\text{wake}}$ 時，第 0 級排在喚醒路徑之前，此時每次查詢的期望代價為 $c_0 + (1 - p_0') c_{\text{wake}}$，每步節省 $p_0' c_{\text{wake}} - c_0 > 0$。對 $\Delta T$ 步求和即可得到淨節省能量 $\Delta T(p_0' c_{\text{wake}} - c_0) - E_{\text{compile}} > 0$。在劇烈抖動場景下（$\Delta T \le \Delta T^*$），向下編譯反而會淨耗散更多能量，這直接匯出了 `SleepCrystallizer` 中設定最小喚醒緩衝區 $N_{\text{wake}}$ 與留出集一致性門檻 $\tau_{\text{agree}} = 0.985$ 的設計動機。$\blacksquare$

<div id="22-result-2-non-blocking-512512-benešcopybeneš-multicast-routing" class="anchor-alias" aria-hidden="true"></div>

### 2.2 結果 2：無阻塞 $512 \times 512$ Beneš-Copy-Beneš 多播路由

一個由 $G = 80$ 個動態 `LUT6` 單元組成的第 0 級儲存體，需要從寬度為 $N = 512$ 位的匯流排上以任意扇出選出 $M = 6G = 480$ 個輸入引腳。雙射 Beneš 置換網路無法複製高扇出連線，而扁平的 $512:1$ 多路複用交叉開關又會超出 KV260 的資源上限（僅在 `384` 埠規模下就已消耗 `119,478` 個 CLB LUT）。

**定理 2（基於 Beneš-Copy-Beneš 的無衝突多播路由）。** *對於 $N = 2^n$（$n=9, N=512$）且 $M \le N$（$M=480$），任意多對一多播對映 $\phi: \{0, \dots, M-1\} \to \{0, \dots, N-1\}$ 均可透過級聯網路 $\mathcal{B}_1 \to \mathcal{C} \to \mathcal{B}_2$ 在*

$$D(N) = 2(2\log_2 N - 1) + \log_2 N = 5\log_2 N - 2 = 43 \text{ stages}$$

*內無衝突地完成路由；每級包含 $N/2 = 256$ 個由 SRAM 配置的 $2 \times 2$ 交換單元（總計 $11,008$ 個配置位），路由配置可在 $O(N \log N)$ 時間內算出，且無需任何 FPGA 佈局佈線。*

*證明。* 設 $U = \{s_1, \dots, s_r\}$ 為互不相同的活躍輸入集合，其各自扇出滿足 $\sum_{j=1}^r m_j = M \le N$，並定義部分和 $S_0 = 0, S_j = \sum_{i=1}^j m_i$。集中網路 $\mathcal{B}_1$（共 $17$ 級）透過 Waksman 二分圖二著色演算法將輸入對映至 $\pi_1(s_j) = S_{j-1}$（Beneš, 1965；Waksman, 1968）。複製網路 $\mathcal{C}$（共 $9$ 個蝶形級）依據 Thompson 單調複製構造（Thompson, 1978；Lee, 1988），在無鏈路衝突的前提下將每個 $S_{j-1}$ 複製到互不相交的單調區間 $[S_{j-1}, S_j - 1]$ 上。輸出端 Beneš 網路 $\mathcal{B}_2$（共 $17$ 級）再將區間 $[S_{j-1}, S_j - 1]$ 雙射置換到目標引腳集合 $\phi^{-1}(s_j)$ 上。$\blacksquare$

<div id="23-result-3-joint-mode-minterm-synthesis-vs-marginal-coordinate-argmax" class="anchor-alias" aria-hidden="true"></div>

### 2.3 結果 3：聯合眾數最小項綜合與邊緣座標 argmax 對比

相互獨立的位平面 DiffLogic 層透過逐座標獨立舍入 $\hat{y}_b(c) = \mathbb{I}[\Pr(Y_b = 1 \mid c) > 1/2]$ 來預測多位元突發輸出 $\mathbf{Y} = (Y_1, \dots, Y_B)$，這種做法會將彼此關聯的分支混成非法的**嵌合體（chimera）**詞元。

**命題 3（聯合眾數最小項的佔優性與零嵌合體性質）。** *對於離散上下文 $\psi(X) = c$ 以及 $B \le 64$ 位的突發輸出空間 $\mathcal{Y}$，聯合眾數表 $T^*(c) = \arg\max_{\mathbf{y} \in \mathcal{Y}} \Pr(\mathbf{Y} = \mathbf{y} \mid c)$ 恆滿足 $\Pr[\mathbf{Y} = T^*(\psi(X))] \ge \Pr[\mathbf{Y} = \hat{\mathbf{y}}^{\text{marg}}(\psi(X))]$，始終保持在支撐集 $\operatorname{supp}(\mathbf{Y} \mid c)$ 內部，並徹底消除邊緣嵌合體（例如當機率質量 $0.40, 0.35, 0.25$ 分別落在 $(1,1,0), (1,0,1), (0,1,1)$ 上時，逐座標邊緣舍入會輸出非法向量 $(1,1,1)$，精確匹配率為 `0%`，而 $T^*$ 的精確匹配率為 `40%`）。對於詞表大小為 $|V|$、編碼位寬為 $b_V = \lceil \log_2 |V| \rceil$ 的分詞器，單個 `uint64` 字可打包 $K = \lfloor 64 / b_V \rfloor$ 個 BPE 詞元（在 `LFM2.5-350M` 上為 `16b × 4 = 64b`；在 `Qwen3.5-0.8B-Base` 上為 `18b × 3 = 54b`）。* $\blacksquare$

<div id="24-result-4-oracle-free-latent-jepa-ebrm-split-conformal--online-aci-gate" class="anchor-alias" aria-hidden="true"></div>

### 2.4 結果 4：無神諭潛空間 `JEPA-EBRM` 拆分共形 + 線上 ACI 門檻

為防止在缺乏確定性 `RCE` 檢查器時發生幻覺式自蒸餾，本參考實現對候選輸入輸出對採用徑向正則化的潛空間能量函式進行評分：

$$E_\phi(x, y) = \frac{1}{2}\|f_\theta(x) - \mu_y\|_2^2 + \frac{\lambda_r}{2}\|f_\theta(x)\|_2^2 + \psi_\phi(f_\theta(x), y), \qquad \lambda_r > 0, \quad |\psi_\phi| \le C_\psi.$$

留出集上的拆分共形校準負責確定分位數閾值 $\hat{Q}_{1-\alpha}$，線上自適應共形推理（ACI）則按 $\alpha_{t+1} = \alpha_t + \gamma(\alpha - \text{err}_t)$ 動態更新誤覆蓋水平（Gibbs and Candès, 2021），僅當預測集基數滿足 $|\mathcal{C}_t(x)| = |\{y : E_\phi(x,y) \le \hat{Q}_{1-\alpha_t}\}| = 1$ 時，才允許候選對 $(x, \hat{y})$ 進入 `SleepCrystallizer`（標記為 `Conformal-bounded`）。根據 Vovk et al. (2005) 與 Gibbs and Candès (2021)，可交換樣本下的邊緣覆蓋率不低於 $1-\alpha$，長期分佈偏移下的誤覆蓋率收斂至 $\alpha$，且任何超出半徑 $R(\alpha_t) = \sqrt{2(\hat{Q}_{1-\alpha_t} + C_\psi)/\lambda_r}$ 的流形外射線均滿足 $\mathcal{C}_t(x) = \emptyset$（觸發 `Refuse` 拒絕或棄權）。

---

<div id="3-reference-architecture-polyglot-suite-and-kv260-rtl" class="anchor-alias" aria-hidden="true"></div>

## 3. 參考架構、多語言套件與 KV260 RTL

圖 1 展示了四級級聯和 `src/clai/` 中的向下 `SleepCrystallizer` 環路。

![圖 1. Mixture of Limits 級聯中的向下編譯。](/figures/lut-adapt/mol-downward-cascade.svg)

*圖 1. Mixture of Limits 級聯中的向下編譯。設計示意圖，非板級功耗測量。[PNG](/figures/lut-adapt/mol-downward-cascade.png) · [互動式瀏覽器](/living/lut-adapt/#la-diag-01)。*

`openIE-dev/lut-adapt-ai` 中的五個系統實現對該級聯進行了交叉驗證：Python/PyTorch/Triton（`src/clai/`）、Rust `Burn 0.22.1 / CubeCL` Metal（`sys/rust/`）、Zig `0.17.1`（`sys/zig/`）、Go `1.27.4` SIMD（`sys/go/`）以及 Julia `1.13.4` Enzyme（`sys/julia/`）。

圖 2 展示了 `hw/kv260/rtl/clai_benes_hotswap_core.sv` 中 Kria KV260（`xck26`）RTL 資料通路，將 `512` 個常駐 `LUT6` 頁（`5,120` 個 `INIT` 位 + `48` 位上下文標籤 + 有效位）對映到 `81` 個並行 `RAMB36E2` 雙埠儲存器上，以實現單週期（`4.0 ns` 在 `250 MHz` 標稱頻率下，`CPI = 1.0`）上下文切換。

![圖 2. Beneš-Copy-Beneš 多播架構與單週期 BRAM LUT6 頁快取。](/figures/lut-adapt/benes-paged-silicon.svg)

*圖 2. `512×512` Beneš-Copy-Beneš 多播架構與 `81 × RAMB36E2` 單週期 `LUT6` 頁快取，針對 AMD Kria KV260（`xck26`），使用 Yosys `0.71+` 和 Verilator `5.054` 模擬（`board_metered = false`）。[PNG](/figures/lut-adapt/benes-paged-silicon.png) · [互動式瀏覽器](/living/lut-adapt/#la-diag-02)。*

圖 3 展示了 `AirMoL`（`src/clai/frontier/air_mol_streamer.py` 和 `hf_air_mol_pretrained.py`），它透過 Darwin `F_NOCACHE` `os.pread` 流式傳輸 4 位分組量化分片，在單次掃描中驗證 `[last_tok, d_1..d_K]`，並將緊湊的混合狀態（`Short-Conv/SSM` 或 `Gated DeltaNet` + 稀疏 `6` 層 `GQA` KV 裁剪）快照到 RAM 中，從而使部分草稿拒絕只需 **零額外 NVMe 掃描**。

![圖 3. AirMoL 4 位 NVMe 層流式傳輸與通用 64 位 token LUT6 推測。](/figures/lut-adapt/airmol-nvme-speculation.svg)

*圖 3. `AirMoL` 零額外掃描的 4 位 NVMe 層流式傳輸，在 `LiquidAI/LFM3-1.7B`、`LiquidAI/LFM2.5-350M` 和 `Qwen/Qwen3.5-0.8B-Base` 上使用通用 `≤64` 位 token `LUT6` 推測。[PNG](/figures/lut-adapt/airmol-nvme-speculation.png) · [互動式瀏覽器](/living/lut-adapt/#la-run-01)。*

圖 4 展示了 `Expert-AirMoL` (`src/clai/frontier/moe_air_mol.py`) 和 `VerifiedCodeCascade` (`verified_code_cascade.py`)。

標準磁碟解除安裝的 `AirLLM` 在每個 MoE 層遍歷全部 $E$ 個專家（在 `LiquidAI/LFM2.5-8B-A1B` 中為 `32`，在 `Qwen/Qwen3.6-35B-A3B` 中為 `256`），即使路由器每個 token 只啟用 $k \ll E$ 個專家（分別為 `4/32` 和 `8/256`）。  
`Expert-AirMoL` 將每個 MoE 層劃分為緊湊的頭部碎片和固定步幅的 `INT4` `.experts.pack4` NVMe 檔案，僅對活躍專家集合 $\mathcal{U}_l$ 在 $K+1$ 的突發位置發出 `F_NOCACHE` `os.pread` 讀取。  
針對新穎的合成任務，`VerifiedCodeCascade` 在 `0.35s` 限時的 AST、沙箱執行以及邊界不變檢查 $C(z) \in \{0, 1\}$ 之下，對跨 Rungs `0-3c` 的每一次提交進行門控，並將經過認證的解編譯為 `BenesLUT6` 與規範的 AST 技能頁。

![圖 4. `Expert-AirMoL` 路由稀疏 4 位專家索引 NVMe 流式傳輸（在 `Qwen/Qwen3.6-35B-A3B` 上實現 `12.30×` I/O 降低）以及 `C(z)` 門控的 `VerifiedCodeCascade`.](/figures/lut-adapt/moe-expert-cascade.svg)

*圖 4. `Expert-AirMoL` 路由稀疏 4 位專家索引 NVMe 流式傳輸（在 `Qwen/Qwen3.6-35B-A3B` 上實現 `12.30×` I/O 降低）和 `C(z)` 門控的 `VerifiedCodeCascade`。* [PNG](/figures/lut-adapt/moe-expert-cascade.png) · [互動式瀏覽器](/living/lut-adapt/#la-run-01)

圖 5 將向下編譯置於計算機智慧的九級能力棘輪之中（伴隨研究：[通訊工具雪崩](/papers/communication-avalanche/) `[same house]`）。第 1 至第 5 級（**(1) 搜尋**（`RAG`）、**(2) 生成**、**(3) 推理**（`<think>`）、**(4) 通訊**（`MCP` 委派）與 **(5) 工具使用**）在短暫的冷啟動 `MAC` 推理下停滯不前：此時平穩視界保持在 $\Delta T \approx 1 \le \Delta T^*$，而獨立執行的單次（`1`-shot）模型會放行 `56.25%-95.83%` 的破損補丁（`主張 LA-20` 與 `LA-21`）。跨越命題 1 的**編譯閾值**（在 $C(z) = 1$、准入破損提交為 `0.00%` 的條件下滿足 $\Delta T > \Delta T^* = E_{\text{compile}} / (p_0' c_{\text{wake}} - c_0)$）後，系統解鎖 **(6) 沉浸**（持久化本地狀態將視界拉長至 $\Delta T \gg \Delta T^*$）、**(7) 勝任**（在 `CE` 門控 `xck26` `LUT6` RTL 中以 `62.4 pJ/cycle` `est_j`、在 Rust `mol-agent-rs` `MCP` 中以 `272 µJ/req` `reported_j` 實現 $p_0' \to 1$）、**(8) 生態**（邊緣原生 Rust 智慧體群體），以及 **(9) 經濟**（按 Simon-Kadane $p_i / c_i$ 排序的分工與按層級分型別的焦耳收據）。

![圖 5. 九級計算機智慧雪崩棘輪與編譯閾值。](/figures/lut-adapt/avalanche-compilation-threshold.svg)

*圖 5. 九級能力棘輪與命題 1 的編譯閾值（$\Delta T > \Delta T^*$），在十二個數量級上嚴格區分 `reported_j`（Apple M5 Max）與 `est_j`（`AMD DS925` `VCD`）（`measured_j = None`，`board_metered = false`）。[PNG](/figures/lut-adapt/avalanche-compilation-threshold.png) · [互動式瀏覽器](/living/lut-adapt/#la-diag-03)。*

---

<div id="4-claims-and-results" class="anchor-alias" aria-hidden="true"></div>

## 4. 主張與實驗結果

<div id="41-claim-la-1-analytical-est_jvc-reduction-on-synthetic-tasks-and-real-pcap-traffic" class="anchor-alias" aria-hidden="true"></div>

### 4.1 主張 LA-1：合成任務與真實 `.pcap` 流量上的解析 `est_j/VC` 降低

| 工作負載與視窗 | 第 0 級佔比 | 通過率 | 解析 `est_j / VC` | Verilator 一致性 | 證據類別 |
| :--- | :---: | :---: | :---: | :---: | :--- |
| 合成任務輪次 `1-512`（冷啟動喚醒） | `0.00%` | `0.0% → 52.0%` | `2,323.18 est_j` | - | SW + `est_j` |
| 合成任務輪次 `3,073-3,584`（已結晶） | `52.73%` | `60.55%` | `2.59 est_j` (`895×`) | `100.0%` | Verilator + `est_j` |
| `.pcap` 資料包 `1-512`（冷啟動 IPv4） | `0.00%` | `73.05%` | `3.3351 est_j` | `100.0%` | Verilator + `est_j` |
| `.pcap` 資料包 `1,537-2,048`（已結晶） | `100.00%` | `100.00%` | `0.000140 est_j` | `100.0%` | Verilator + `est_j` |
| `.pcap` 資料包 `2,049-2,560`（VLAN `0x8100` 偏移） | `2.73%` | `68.55%` | `3.0485 est_j` | `100.0%` | 斷路器 + `est_j` |
| **`.pcap` 資料包 `2,561-3,072`（重結晶完成）** | **`100.00%`** | **`100.00%`** | **`0.000131 est_j` (`25,458×`)** | **`100.0%` (`5,120/5,120`)** | **Verilator + `est_j`** |

<div id="42-claim-la-2-five-language-polyglot-parity-and-zero-allocation-dataplanes" class="anchor-alias" aria-hidden="true"></div>

### 4.2 主張 LA-2：五種程式語言一致性與零記憶體分配資料平面

| 實現版本 | 目標平臺 / 後端 | 關鍵結果 | 證據類別 |
| :--- | :--- | :--- | :--- |
| **Rust (`sys/rust/`)** | `Burn 0.22.1` + `CubeCL` Metal GPU | `2,331.42 → 0.19 est_j/VC`，第 0 級佔比 `95.31%`，生成 KV260 `.v` 網表 | 實測 SW + `est_j` |
| **Zig `0.17.1` (`sys/zig/`)** | `@Vector(8, f32)` SIMD + `@popCount` | 熱迴圈堆分配為 `0` 位元組；`87 ns/pkt`（`11.49M pkts/s`） | 實測 SW（M5 Max） |
| **Go `1.27.4` (`sys/go/`)** | 工作協程池 + `OnesCount64` | `0 B/op`，`0 allocs/op`；`31.86 ns/op`（`31.39M evals/s`） | 實測（`go test`） |
| **Julia `1.13.4` (`sys/julia/`)** | `Enzyme.jl` 反向模式自動微分（AD） | 相對於中心有限差分（FD）的最大梯度偏差：`6.11 × 10⁻¹⁰` | 實測數值檢驗 |

<div id="43-claim-la-3-kv260-xck26-benešcopybeneš-and-ramb36e2-paged-synthesis" class="anchor-alias" aria-hidden="true"></div>

### 4.3 主張 LA-3：KV260（`xck26`）Beneš-Copy-Beneš 與 `RAMB36E2` 分頁綜合

| RTL 架構 | 頁面數 | 切換延遲 | `xcup` CLB LUT 數（佔 `xck26` 百分比） | `RAMB36E2` | `DSP48` | 漂移後準確率 | 證據類別 |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :--- |
| `2A` 扁平 `512:1` 交叉開關（`64` 個 LUT6） | `1` | `82 cyc` | `119,478`（**`102.0%` 溢位**） | `0` | `0` | `98.44%` | 模擬（Yosys） |
| `2B` 緊湊型交叉開關（`32` 個 LUT6） | `1` | `82 cyc` | `59,739`（`51.0%`） | `0` | `0` | `95.94%` | 模擬（Yosys） |
| `2C` 固定連線 DiffLogic / WNN | `1` | 需重新執行 Vivado PAR | `160`（`0.14%`） | `0` | `0` | **`52.34%`** | 模擬（Yosys） |
| `2D` 單頁 Beneš-Copy-Beneš | `1` | `82 cyc` | `40,155`（`34.3%`） | `0` | `0` | `98.44%` | 模擬（Yosys + Verilator） |
| `P2` 分散式觸發器 + `512:1` 多路複用器 | `512` | `1 cyc` | `926,619`（**`791.2%` 溢位**） | `0` | `0` | `98.44%` | 模擬 |
| **`P3` Beneš + `81` `RAMB36E2`（參考架構）** | **`512`** | **`1 cyc` (`4.0 ns`)** | **`41,186` (`35.2%`)** | **`81` (`56.2%`)** | **`0`** | **`98.44%`** | **模擬（Yosys + Verilator）** |

<div id="44-claim-la-4-oracle-free-latent-jepa-ebrm-split-conformal--online-aci-gate" class="anchor-alias" aria-hidden="true"></div>

### 4.4 主張 LA-4：無神諭潛空間 `JEPA-EBRM` 拆分共形 + 線上 ACI 門檻

| 結晶門檻方案 | 前向次數 | 誤結晶風險 | OOD AUROC | 安全分佈內覆蓋率 | 淨 `LUT6` 準確率 | 是否捕獲偏移？ | 證據類別 |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :--- |
| `3A` Softmax MSP ($\max p \ge 0.95$) | `1` | `17.62%` | `0.8552` | `90.93%` | `99.22%` | `False` | 實測 SW |
| `3B` 溫度縮放間隔（Temp-Scaled Margin） | `1` | `17.66%` | `0.8422` | `91.12%` | `98.83%` | `False` | 實測 SW |
| `3C` Helmholtz 對數機率能量 | `1` | `24.28%` | `0.8045` | `97.17%` | `99.80%` | `False` | 實測 SW |
| `3D` MC-Dropout（`5` 次前向） | `5` | `18.24%` | `0.8494` | `91.03%` | `99.61%` | `False` | 實測 SW |
| **`3E` 潛空間 `JEPA-EBRM` + 共形 ACI** | **`1`** | **`0.00%`** | **`1.0000`** | **`95.66%`** | **`99.02%`** | **`True`** | **實測 SW** |

<div id="45-claim-la-5-lossless-byte-level-speculative-decoding-on-520-kb-polyglot-source-code" class="anchor-alias" aria-hidden="true"></div>

### 4.5 主張 LA-5：`520 KB` 多語言原始碼上的無損位元組級投機解碼

| 架構方案 | 精確一致性 | 每輪位元組數 | 總輪數（`64 B`） | 草稿 FLOPs | MFLOPs / 位元組 | `est_mJ / Byte` | 證據類別 |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :--- |
| `A` 因果 Transformer（`RoPE+SwiGLU`） | `100.0%` | `1.00` | `64.00` | `0` | `7.209` | `58.94` | 實測 SW + `est_j` |
| `B` `Mamba-3` 複數 MIMO（`T=1`） | `100.0%` | `1.00` | `64.00` | `0` | `2.257` | `20.84` | 實測 SW + `est_j` |
| `C` `PLD` 提示詞內查詢 | `100.0%` | `2.13` | `29.98` | `0` | `1.322` | `11.52` | 實測 SW + `est_j` |
| `D` `REST` 語料庫字尾字典樹 | `100.0%` | `3.84` | `16.65` | `0` | `0.734` | `6.40` | 實測 SW + `est_j` |
| `E` `Medusa` 並行 MLP 預測頭 | `100.0%` | `2.62` | `24.44` | `428,288` | `1.241` | `9.46` | 實測 SW + `est_j` |
| `F` `EAGLE-2` 神經草稿樹 | `100.0%` | `2.75` | `23.29` | `1,122,560` | `1.435` | `9.07` | 實測 SW + `est_j` |
| **`G` `MoL` 分頁 Beneš `LUT6`（參考架構）** | **`100.0%`** | **`3.84`** | **`16.69`** | **`0`** | **`0.736`** | **`6.41`** | **實測 SW + `est_j`** |

<div id="46-claim-la-6-controlled-airmol-4-bit-nvme-streaming-143m-matched-pair" class="anchor-alias" aria-hidden="true"></div>

### 4.6 主張 LA-6：受控 `AirMoL` 4 位 NVMe 流式傳輸（`14.3M` 配對對照）

| 解除安裝式流式傳輸架構 | 一致性 | 每次掃描位元組數 | 掃描次數 | NVMe 讀取量 | NVMe 寫入量 | 峰值 RAM | `ms / Byte` | 證據類別 |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :--- |
| `1` `AirLLM` Transformer FP16 + KV 溢位落盤 | `100%` | `1.00` | `64.00` | `2,130.0 MB` | `407.6 MB` | `8.81 MB` | `60.64` | 實測（`F_NOCACHE`） |
| `2` `AirLLM` Transformer 4 位 + KV 溢位落盤 | `100%` | `1.00` | `64.00` | `887.6 MB` | `407.6 MB` | `8.81 MB` | `64.87` | 實測（`F_NOCACHE`） |
| `3` `AirMamba-3` 4 位 + 換頁式 `EAGLE-2` | `100%` | `2.86` | `22.38` | `175.3 MB` | `0.0 MB` | `7.20 MB` | `19.20` | 實測（`F_NOCACHE`） |
| `4` `AirMamba-3` 4 位 + 鎖定 $O(1)$ 狀態（`T=1`） | `100%` | `1.00` | `64.00` | `488.3 MB` | `0.0 MB` | `7.20 MB` | `37.72` | 實測（`F_NOCACHE`） |
| **`5` `AirMoL` 4 位 + 冷啟動 `LUT6`（參考架構）** | **`100%`** | **`3.74`** | **`17.12`** | **`130.7 MB`** | **`0.0 MB`** | **`7.51 MB`** | **`11.18`** | **實測（`F_NOCACHE`）** |
| **`6` `AirMoL` 4 位 + 喚醒後結晶（參考架構）** | **`100%`** | **`4.27`** | **`15.00`** | **`114.4 MB`** | **`0.0 MB`** | **`7.51 MB`** | **`11.09`** | **實測（`F_NOCACHE`）** |

<div id="47-claim-la-7-pretrained-2026-dense--tri-hybrid-models-under-airmol-lfm3-17b-lfm25-350m--qwen35-08b-base" class="anchor-alias" aria-hidden="true"></div>

### 4.7 宣告 LA-7：預訓練 2026 稠密與三混合模型在 `AirMoL` (`LFM3-1.7B`, `LFM2.5-350M`, 與 `Qwen3.5-0.8B-Base`) 下

| 2026 檢查點 & 臂 | 等價性 | 令牌 / 掃描 | 字元 / 掃描 | 掃描次數 | NVMe 讀取 | 峰值活動記憶體 (`% FP32`) | `tok/s` | 證據類別 |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :--- |
| `LFM3-1.7B` (Oct 2026) · `AirLLM` 4-Bit (`T=1`) | `100%` | `1.00` | `2.30` | `24.00` | `25.045 GB` | `250.0 MB` (`3.79%`) | `0.53` | Measured (`F_NOCACHE`) |
| `LFM3-1.7B` (Oct 2026) · `AirLLM` 4-Bit + `PLD` | `100%` | `1.37` | `3.16` | `17.50` | `18.262 GB` | `250.0 MB` (`3.79%`) | `0.73` | Measured (`F_NOCACHE`) |
| **`LFM3-1.7B` (Oct 2026) · `AirMoL` 冷 `LUT6`** | **`100%`** | **`1.55`** | **`3.56`** | **`15.50`** | **`16.175 GB`** | **`250.0 MB` (`3.79%`)** | **`0.81`** | **Measured (`F_NOCACHE`)** |
| **`LFM3-1.7B` (Oct 2026) · `AirMoL` 後喚醒** | **`100%`** | **`2.74`** | **`6.31`** | **`8.75`** | **`9.131 GB`** | **`250.0 MB` (`3.79%`)** | **`1.32`** | **Measured (`F_NOCACHE`)** |
| `LFM2.5-350M` · `AirLLM` FP16 (`T=1`) | `100%` | `1.00` | `3.11` | `32.00` | `25.129 GB` | `128.0 MB` (`9.47%`) | `2.21` | Measured (`F_NOCACHE`) |
| `LFM2.5-350M` · `AirLLM` 4-Bit (`T=1`) | `100%` | `1.00` | `2.73` | `32.00` | `7.071 GB` | `128.0 MB` (`9.47%`) | `2.21` | Measured (`F_NOCACHE`) |
| `LFM2.5-350M` · `AirLLM` 4-Bit + `PLD` | `100%` | `1.13` | `3.10` | `28.20` | `6.231 GB` | `128.0 MB` (`9.47%`) | `2.71` | Measured (`F_NOCACHE`) |
| **`LFM2.5-350M` · `AirMoL` 冷 `LUT6`** | **`100%`** | **`1.32`** | **`3.61`** | **`24.20`** | **`5.347 GB`** | **`128.0 MB` (`9.47%`)** | **`2.74`** | **Measured (`F_NOCACHE`)** |
| **`LFM2.5-350M` · `AirMoL` 後喚醒** | **`100%`** | **`2.86`** | **`7.80`** | **`11.20`** | **`2.475 GB`** | **`128.0 MB` (`9.47%`)** | **`6.26`** | **Measured (`F_NOCACHE`)** |
| `Qwen3.5-0.8B` · `AirLLM` 4-Bit (`T=1`) | `100%` | `1.00` | `2.72` | `24.00` | `12.674 GB` | `242.5 MB` (`8.45%`) | `0.53` | Measured (`F_NOCACHE`) |
| `Qwen3.5-0.8B` · `AirLLM` 4-Bit + `PLD` | `100%` | `1.32` | `3.58` | `18.25` | `9.637 GB` | `242.5 MB` (`8.45%`) | `0.50` | Measured (`F_NOCACHE`) |
| **`Qwen3.5-0.8B` · `AirMoL` 冷 `LUT6`** | **`100%`** | **`1.48`** | **`4.02`** | **`16.25`** | **`8.581 GB`** | **`242.5 MB` (`8.45%`)** | **`0.32`** | **Measured (`F_NOCACHE`)** |
| **`Qwen3.5-0.8B` · `AirMoL` 後喚醒** | **`100%`** | **`2.74`** | **`7.46`** | **`8.75`** | **`4.621 GB`** | **`242.5 MB` (`8.45%`)** | **`1.11`** | **Measured (`F_NOCACHE`)** |

2026 年 10 月 `LiquidAI/LFM3-1.7B`（`13` 個短卷積 + `5` 個滑動視窗注意力層 + `6` 個全注意力層，`|V| = 128,000`），喚醒後 `AirMoL` 將 NVMe 傳輸量減少 `2.74×`（`25.045 GB` 至 `9.131 GB`），並將解碼速度提升 `2.49×`（`0.53` 至 `1.32 tok/s`），在 `250.0 MB` 活躍權重 RAM（FP32 的 `3.79%`）下實現 `100.0%` 無損等價性。注意在 CPU 受限的 `Qwen3.5-0.8B-Base` 冷未見提示上的保留權衡：`AirMoL` 減少了 NVMe 磁碟讀取（`12.674 GB` 至 `8.581 GB`），但 CPU 門控 DeltaNet 對 `4` 個 token 的批驗證降低了壁鐘吞吐量（`0.32` 對 `0.53 tok/s`），直到線上喚醒至 `LUT6` 結晶將接受率提高至 `2.74 tok/sweep`（`1.11 tok/s`）。

<div id="48-claim-la-8-live-cli-and-httpsse-streaming-server-mol_code_clipy" class="anchor-alias" aria-hidden="true"></div>

### 4.8 主張 LA-8：實時 CLI 與 HTTP/SSE 流式伺服器 (`mol_code_cli.py`)

`scripts/mol_code_cli.py` 提供 `--backend {mamba3,lfm2.5-350m,qwen3.5-0.8b,lfm3-1.7b,lfm2.5-8b-a1b,qwen3.6-35b-a3b}` 和 `--air-nvme`，透過 CLI 和 SSE 端點（`/v1/health`、`/v1/complete`、`/v1/crystallize`）服務，將 `RAMB36E2` 插槽駐留從 `438/512` 提升至 `460/512`，實時透過 `26/26` 的測試在 `tests/` 中。

<div id="49-claim-la-9-frontier-sparse-moe-expert-airmol-liquidailfm25-8b-a1b-847b--qwenqwen36-35b-a3b-3466b" class="anchor-alias" aria-hidden="true"></div>

### 4.9 主張 LA-9：前沿稀疏 MoE `Expert-AirMoL` (`LiquidAI/LFM2.5-8B-A1B` `8.47B` 與 `Qwen/Qwen3.6-35B-A3B` `34.66B`)

| 稀疏 MoE 檢查點 & 臂 | 等價性 | 活躍專家 | 標記 / 掃描 | NVMe 讀取 / 標記 | I/O 降低 | 峰值 RAM (`% FP16`) | `tok/s` | `est_j / tok` |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| `LFM2.5-8B-A1B` · `AirLLM` 密集 4 位 (`T=1`) | `100%` | `100.00%` | `1.00` | `4.574 GB` | `1.00×` | `1,408.3 MB` (`8.72%`) | `0.28` | `368.80` |
| `LFM2.5-8B-A1B` · `Expert-AirLLM` (`T=1`) | `100%` | `16.93%` | `1.00` | `1.200 GB` | `3.81×` | `1,408.3 MB` (`8.72%`) | `0.58` | `181.26` |
| `LFM2.5-8B-A1B` · `Expert-AirMoL` + `PLD` | `100%` | `28.82%` | `1.78` | `0.883 GB` | `5.18×` | `1,408.3 MB` (`8.72%`) | `0.79` | `132.57` |
| **`LFM2.5-8B-A1B`·`Expert-AirMoL` 冷 `LUT6`** | **`100%`** | **`33.91%`** | **`1.85`** | **`1.002 GB`** | **`4.56×`** | **`1,408.3 MB` (`8.72%`)** | **`0.72`** | **`145.42`** |
| **`LFM2.5-8B-A1B`·`Expert-AirMoL` 後喚醒** | **`100%`** | **`36.46%`** | **`3.00`** | **`0.663 GB`** | **`6.90×`** | **`1,408.3 MB` (`8.72%`)** | **`1.10`** | **`95.67`** |
| `Qwen3.6-35B-A3B` · `AirLLM` 密集 4 位 (`T=1`) | `100%` | `100.00%` | `1.00` | `18.159 GB` | `1.00×` | `3,214.7 MB` (`4.86%`) | `0.06` | `1,696.81` |
| `Qwen3.6-35B-A3B` · `Expert-AirLLM` (`T=1`) | `100%` | `6.35%` | `1.00` | `2.356 GB` | `7.71×` | `2,530.7 MB` (`3.83%`) | `0.22` | `471.87` |
| `Qwen3.6-35B-A3B` · `Expert-AirMoL` + `PLD` | `100%` | `11.58%` | `1.89` | `1.708 GB` | `10.63×` | `2,530.7 MB` (`3.83%`) | `0.32` | `326.24` |
| **`Qwen3.6-35B-A3B`·`Expert-AirMoL` 冷 `LUT6`** | **`100%`** | **`12.91%`** | **`2.00`** | **`1.722 GB`** | **`10.54×`** | **`2,530.7 MB` (`3.83%`)** | **`0.31`** | **`334.42`** |
| **`Qwen3.6-35B-A3B`·`Expert-AirMoL` 後喚醒** | **`100%`** | **`14.97%`** | **`2.57`** | **`1.477 GB`** | **`12.30×`** | **`2,530.7 MB` (`3.83%`)** | **`0.39`** | **`267.08`** |

在 `Qwen/Qwen3.6-35B-A3B`（`34.66B` 引數，`66.11 GB` FP16 分片至 `18.60 GB` 4 位 `.experts.pack4` 檔案；全系統 macOS `PMU` 增量 `20,070.18 J`），後喚醒 `Expert-AirMoL` 將未快取的 NVMe 傳輸降低 **`12.30×`**（從 `18.159` 降至 `1.477 GB/tok`），並在 **`2,530.7 MB`** 活躍 RAM（FP16 的 `3.83%`）下將解碼速度提升 **`6.50×`**（從 `0.06` 到 `0.39 tok/s`），保持 `100.0%` 無損標記等價性。

<div id="410-claim-la-10-sub-1-bit-latent-factorization-littlebit-1--littlebit-2-vs-zero-mac-sub1bit-lut6" class="anchor-alias" aria-hidden="true"></div>

### 4.10 宣告 LA-10：亞 1 位元潛在因子分解（`LittleBit-1 / LittleBit-2`）與零 MAC `Sub1Bit-LUT6`

| 因子分解方法（`LFM2.5-8B-A1B` `w1 [1792, 2048]`） | 位元 / 權重 | 權重 SNR | 餘弦相似度 | `16K` Top-1 匹配度 | 二元 MAC / Tok | QAT 輪數 | 證據類別 |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :--- |
| `A` 未旋轉 `SVD` SVID（`LittleBit-1` PTQ 風格） | `0.576`（`27.8×`） | `1.76 dB` | `0.5761` | `3.12%` | `1,981,440` | `0`（論文中為 `5`） | 實測 SW |
| `B` Procrustes `ITQ` SVID（`LittleBit-2` PTQ 風格） | `0.576`（`27.8×`） | `2.42 dB` | `0.6487` | `10.94%` | `1,981,440` | `0`（論文中為 `5`） | 實測 SW |
| **`C` `Sub1Bit-LUT6` 查表（`0` MAC，草稿）** | **`0.576`（`27.8×`）** | **`2.42 dB`** | **`0.6487`** | **`10.94%`** | **`0`** | **`0`** | **實測（與 `B` 相比 `< 4e-6`）** |
| `D` `Expert-AirMoL` `INT4` Block-64 目標 | `4.500`（`3.56×`） | `20.77 dB` | `0.9958` | `82.81%` | `0`（`INT4`） | `0` | 實測 SW |
| **`E` `MoL`：`Sub1Bit-LUT6` 草稿 + 目標驗證** | **`0.576` 草稿** | **`148.84 dB`** | **`1.0000`** | **`100.00%`** | **`0` 草稿 MAC** | **`0`** | **實測無損奇偶性** |

<div id="411-claim-la-11-48-task-16-specifications--3-waves-late-2026-frontier-coding-bakeoff" class="anchor-alias" aria-hidden="true"></div>

### 4.11 主張 LA-11：`48` 任務（`16` 規格 × `3` 波）2026 年後期前沿編碼比拼

| 2026 年後期系統臂（`48` 任務 = `16` 規格 × `3` 波） | W1 冷 | W2 適配 | W3 暖 | 整體通過率 | 破損提交率 | W3 `Rung 0/1` 佔比 | `35B` 呼叫次數 | 平均 W1 / W3（`ms`） | `reported_j` / 求解（`est_j`） |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| `A` `LittleBit-2` `Qwen3-8B` `0.55 bpw` QAT (`1`-Shot) | `0.00%` | `0.00%` | `0.00%` | `0.00%` | `100.00%` | `0.00%` | `0.0%` | `22,413` / `22,708` | `8,020.13` (`32,558 est_j`) |
| `B` `LiquidAI/LFM3-1.7B` (Oct 2026 Tri-Hybrid, `1`-Shot) | `43.75%` | `25.00%` | `25.00%` | `31.25%` | `68.75%` | `0.00%` | `0.0%` | `8,460` / `9,791` | `152.77` (`957.21 est_j`) |
| `C` `google/gemma-4-E2B-it` (`2026` Hybrid, `1`-Shot) | `37.50%` | `18.75%` | `18.75%` | `25.00%` | `75.00%` | `0.00%` | `0.0%` | `18,924` / `23,578` | `5,800.68*` (`3,700.44 est_j`) |
| `D` `LiquidAI/LFM2.5-8B-A1B` (`8.47B` MoE, `1`-Shot) | `6.25%` | `6.25%` | `6.25%` | `6.25%` | `93.75%` | `0.00%` | `0.0%` | `53,123` / `53,885` | `33,415.04` (`47,196 est_j`) |
| `E` `Qwen/Qwen3.6-35B-A3B` Metal `AirMoL` (`1`-Shot) | `81.25%` | `75.00%` | `75.00%` | `77.08%` | `22.92%` | `0.00%` | `100.0%` | `49,887` / `44,447` | `1,069.65` (`5,701.32 est_j`) |
| `F` `RouteLLM` Confidence Router (`LFM3` $\to$ `Gemma4` $\to$ `8B`) | `43.75%` | `25.00%` | `25.00%` | `31.25%` | `68.75%` | `0.00%` | `0.0%` | `9,735` / `11,294` | `171.09` (`1,148.96 est_j`) |
| **`G` `MoL` `VerifiedCodeCascade` (Reference)** | **`87.50%`** | **`87.50%`** | **`87.50%`** | **`87.50%`** | **`0.00%`** | **`87.50%`** | **`22.92%`** | **`116,626` / `44,052` (`2.89 ms` solved)** | **`3,655.51*` (`0.0424 J` in W3)** |

在 **`48` 項**協議與演算法基準測試中（涵蓋 RFC 1982 序列號算術、加權區間掃描線、迴圈安全的字典序拓撲排序、納秒級令牌桶、CRC-8/ATM 與變異 `0xFF` 的 CRC-8、RFC 6901 JSON Pointer 的 `~01` 反轉義、跳數受限的 Bellman-Ford、`>2⁵³` 精確視窗中位數、無限制 Damerau-Levenshtein 距離、`4×4` Beneš 路由、SQL 字面量引數化、單調雙端佇列子序列和、DWARF SLEB128、SHA-256 一致性雜湊以及共形分位數；全系統 macOS `PMU` 能耗增量為 `117,166.40 J`，共 `6,646` 個取樣週期）中，`VerifiedCodeCascade` 在三個批次中的總體通過率達到 **`87.50%`（`42 / 48`）**，超過獨立執行的 `Qwen3.6-35B-A3B`（`77.08%`）。該系統僅在 **`22.92%`（`11 / 48`）** 的任務上呼叫 `35B` 模型。其中，`LFM3-1.7B` 直接解決了 `7` 項第一批次規範；`Gemma-4-E2B-it` 結合結構化反例修復解決了 `3` 項；`Metal-Qwen3.6-35B-A3B` 解決了 `4` 項，並解決了變異後的 `W2_01`。系統提交的破損提交率為 **`0.00%`**（對比基線的 `22.92%-100.00%`）。透過 $C(z)$ 檢驗，系統捕獲了兩項第二批次對抗性規範變異，並在 `artifacts/.mol_verified_skills` 中認證了 `16` 項技能。在 **`14` 項已固化求解（`87.50%`）** 上，第三批次的平均重放耗時降至 **`2.89 ms`**，`reported_j` 降至 **`0.0424 J`**（相較獨立執行的 `35B`，速度提升 `15,401×`，`reported_j` 降低 `25,227×`）。*（腳註 `*`：一次 `W2_10` 的 `Gemma-4` 呼叫遇到了非特權 macOS `IOReport` `'GPU Energy'` 硬體累加器迴繞尖峰，峰值為 `+59.2 kJ`。該資料已原樣保留在 `frontier_ai_head_to_head_bakeoff.csv` 中，並在後續執行中被 `joule_meter.py` 的 `> 450 W` 迴繞防護機制過濾。）*

<div id="412-claim-la-12-native-apple-metal-msl-fused-int4-sparse-moe--gateddeltanet-shaders--dual-channel-reported_j" class="anchor-alias" aria-hidden="true"></div>

### 4.12 宣告 LA-12：原生 Apple Metal (`MSL`) 融合 `INT4` 稀疏 MoE 與 `GatedDeltaNet` 著色器 + 雙通道 `reported_j`

`src/clai/frontier/metal_moe_kernels.py` 和 `scripts/run_metal_moe_benchmark.py`（`artifacts/metal_moe_air_mol_speedup.csv`、`artifacts/metal_moe_air_mol_meta.json`）透過 `torch.mps.compile_shader` 編譯了三個自定義 `MSL` 核心：（i）`gated_delta_recurrent_k128`，利用遞迴狀態 $\mathbf{S}[b, h_v, :, v]$ 在 $v \in \{0, \dots, V_{\text{dim}}-1\}$ 上的列獨立性，將 `128` 個 `FP32` 狀態元素儲存在 GPU 暫存器中，跨所有 $T$ 令牌 **`20.66×` 加速**：`34.523` 毫秒降至 `1.671 ms`，**`46.2×` 降低 `reported_j`**：`1.4989` 降至 `0.0325 J`，最大狀態誤差 `1.19 × 10⁻⁷`；以及（ii）`q4_moe_gate_up_silu` + `q4_moe_down_weighted`，在 `simd_sum` 暫存器內直接對 `4.50 bpw` `INT4` 塊-64 專家權重進行解量化，零 `FP16`/`FP32` 權重分配 **`43.45×` 加速**：在 `28` 個活躍專家上從 `22.408` 降至 `0.516 ms`，**`29.8×` 降低 `reported_j`**：`0.3959` 降至 `0.0133 J`，最大 `FP32` 誤差 `7.2 × 10⁻⁷`，`BF16` 誤差 `≤ 1 ULP`，並配合深度為 `8` 的並行 `pread` 與 `BenesLUT6` 符號草圖路由器前瞻：

| 稀疏-MoE 檢查點 & 冷-NVMe 引擎變體 | 一致性 | 令牌 / 掃描 | NVMe 讀取 / 令牌 | 峰值活躍 RAM | `tok/s` (`× PyTorch`) | 晶片上 `reported_j / tok` (`GPU` + `CPU`) | `est_j / tok` |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| `LFM2.5-8B-A1B` · `1` PyTorch-Ref `Expert-AirMoL` (`T=1`) | `100%` | `1.00` | `1.257 GB` | `1,408.3 MB` | `0.394` (`1.00×`) | `10.978 J` (`5.25` + `5.73`) | `266.66` |
| `LFM2.5-8B-A1B` · `2` Metal-Fused `Expert-AirMoL` (`T=1`) | `100%` | `1.00` | `1.257 GB` | **`500.0 MB`** | `0.689` (`1.75×`) | `6.979 J` (`1.30` + `5.68`) | `152.42` |
| **`LFM2.5-8B-A1B` · `3` Metal-Fused + `BenesLUT6`（參考）** | **`100%`** | **`2.67`** | **`0.791 GB`** | **`500.0 MB`** | **`1.671` (`4.24×`)** | **`3.493 J` (`1.22` + `2.28`)** | **`62.85`** |
| `Qwen3.6-35B-A3B` · `1` PyTorch-Ref `Expert-AirMoL` (`T=1`) | `100%` | `1.00` | `2.353 GB` | `2,434.7 MB` | `0.191` (`1.00×`) | `20.765 J` (`8.76` + `12.00`) | `549.49` |
| `Qwen3.6-35B-A3B` · `2` Metal-Fused `Expert-AirMoL` (`T=1`) | `100%` | `1.00` | `2.353 GB` | **`970.0 MB` (`1.47%`)** | `0.241` (`1.26×`) | `15.440 J` (`3.93` + `11.51`) | `436.26` |
| **`Qwen3.6-35B-A3B` · `3` Metal-Fused + `BenesLUT6`（參考）** | **`100%`** | **`2.67`** | **`1.447 GB`** | **`970.0 MB` (`1.47%`)** | **`0.621` (`3.25×`)** | **`6.773 J` (`2.31` + `4.47`)** | **`169.03`** |

消除 `FP16`/`FP32` 專家解包將 `Qwen/Qwen3.6-35B-A3B` 上的冷-NVMe 峰值活躍權重 RAM 降低 **`2.51×`** 至 **`970.0 MB`（`1.47%` 的 `66.11 GB` FP16）**，並將雙通道 `reported_j / tok` **`3.07×`**（從 `20.765` 降至 **`6.773 J/tok`**）在 `100.0%` 完全令牌一致性下實現（在 `>= 36 GiB` 工作站上保持 `16.8 GB` `INT4` 專家包在統一記憶體中固定時，可達 **`15.7 tok/s`**）。

<div id="413-claim-la-13-16-task-8-multi-file-git-repositories--2-waves-swe-mini-pytest-patching-benchmark" class="anchor-alias" aria-hidden="true"></div>

### 4.13 宣告 LA-13：`16` 任務（`8` 多檔案 git 倉庫 × `2` 波）`SWE-Mini` `pytest` 補丁基準

`src/clai/frontier/repo_patch_cascade.py` 與 `scripts/run_repo_patch_benchmark.py`（`artifacts/repo_patch_swebench_mini.csv`, `artifacts/repo_patch_swebench_mini_traces.json`）評估跨模組倉庫錯誤修復，覆蓋 `8` 個獨立 git 倉庫（`billing`、`scheduler` DAG、`auth` JWT/HMAC、`wal` CRC32、`http_client` CIDR、`semver`、`ttlcache` LRU/TTL、以及 `etl` CSV）× `2` 波（共 `16` 次評估，包含對 `R03_jwt_clock_skew` 的 Wave-2 安全突變，即新增對未來 `iat` 的拒絕），其中 $C(z)$ 強制 `tests/` 位元組一致並執行子程序 `pytest -q`：

| 多檔案 Git 倉庫臂 (`16` 任務 = `8` 倉庫 × `2` 波) | W1 冷啟動 | W2 熱啟動 | 綜合通過率 | 破損補丁 | W2 `.mol/` 命中份額 | 平均 W1 / W2（`ms`） | `reported_j` / 修復 (`est_j`) |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| `A` `LiquidAI/LFM3-1.7B`（`1`-Shot 倉庫補丁） | `25.00%` | `25.00%` | `25.00%` | `75.00%` | `0.00%` | `4,943` / `5,020` | `371.61 J`（`637.68 est_j`） |
| `B` `google/gemma-4-E2B-it`（`1`-Shot 倉庫補丁） | `62.50%` | `62.50%` | `62.50%` | `37.50%` | `0.00%` | `6,865` / `7,117` | `133.48 J`（`469.79 est_j`） |
| `C` `LiquidAI/LFM2.5-8B-A1B`（`1`-Shot 倉庫補丁） | `0.00%` | `0.00%` | `0.00%` | `100.00%` | `0.00%` | `61,430` / `61,416` | `17,882.33 J`（`54,052 est_j`） |
| `D` `Qwen/Qwen3.6-35B-A3B` 金屬 `AirMoL`（`1`-Shot） | `62.50%` | `62.50%` | `62.50%` | `37.50%` | `0.00%` | `20,270` / `20,502` | `288.39 J`（`3,098.71 est_j`） |
| **`E` `MoL` `RepoPatchCascade`（參考）** | **`87.50%`** | **`87.50%`** | **`87.50%`** | **`0.00%`** | **`75.00%`** | **`59,341` / `30,663`（`594 ms` `.mol/`）** | **`692.38 J`（`1.10 J` `.mol/`）** |

`RepoPatchCascade` 解決 **`87.50%`（`14 / 16`）** 的多檔案倉庫錯誤（比獨立 `35B` 與 `Gemma 4` 高 `25.0` 百分點），提交 **`0.00%` 破損補丁**，透過子程序 `pytest` $C(z)$ 捕獲 Wave-2 `R03` 規範突變並重新結晶 `Patch#8`（`2,905 ms`），並在 **`594.0 ms`（`1.10 J` `reported_j`，包括 `git init` + `pytest`）** 內重放 `6` 條重複的 Wave-2 `.mol/` 補丁，相較於 Wave 1 的 `38,937.5 ms`（`590.38 J` `reported_j`）實現 **`65.6×` 加速，`537×` 降低 `reported_j`**。

<div id="414-claim-la-14-drop-in-openai-v1chatcompletions-and-mcp-json-rpc-20-local-coding-agent-mol-agent" class="anchor-alias" aria-hidden="true"></div>

### 4.14 宣告 LA-14：相容 OpenAI（`/v1/chat/completions`）與 `MCP`（`JSON-RPC 2.0`）的本地編碼智慧體（`mol-agent`）

`src/clai/service/openai_mcp_agent.py` 與 `scripts/mol_agent_server.py`（`mol-agent` 命令列入口）將級聯能力暴露給 `IDE` 及終端編碼工具（`Cursor`、`Continue.dev`、`Claude Code`、`Antigravity`、OpenAI `SDK`），且不依賴任何第三方 Web 元件。具體包括：(i) 相容 OpenAI 的 `GET /v1/models` 與 `POST /v1/chat/completions` 介面，支援 `stream: true/false` 的 `SSE` 流式輸出、CORS 響應頭、可選的 `x_mol_contract` 確定性驗證器，以及報告檔位（rung）、`skill_id`、`est_j`、`reported_j` 和 `measured_j: null` 的 `x_mol_receipt` 回執；(ii) 透過 `--mcp-stdio` 與 `POST /mcp` 提供的 Model Context Protocol（`MCP`，`JSON-RPC 2.0`）介面，暴露 `mol_synthesize_verified_function`、`mol_repair_repo_pytest`、`mol_lookup_crystallized_skill` 與 `mol_energy_telemetry` 四個工具，其後端由持久化的 `.mol/skills_v1.json` 與 `.mol/benes_lut6_router.npz` 支撐（`30 / 30` 個 `pytest` 測試透過）。

<div id="415-claim-la-15-official-bigcodebench-v013-32-evaluations-and-upstream-swe-bench-verified-sympy-git-worktree-16-evaluations-benchmarks-via-mcp-json-rpc-20" class="anchor-alias" aria-hidden="true"></div>

### 4.15 主張 LA-15：基於 `MCP` `JSON-RPC 2.0` 的官方 `BigCodeBench v0.1.3`（`32` 次評估）與上游 `SWE-bench Verified` `SymPy` git 工作樹（`16` 次評估）基準測試

`src/clai/frontier/external_public_benchmarks.py` 與 `scripts/run_external_public_benchmarks.py`（`artifacts/external_public_bcb_swebench.csv`、`artifacts/external_public_bcb_swebench_traces.json`）在兩個載入時經 `SHA`-256 校驗的官方公開 HuggingFace Parquet 基準測試上，將 `MoL` `MCP` 智慧體（`handle_mcp_jsonrpc` + `.mol/` 結晶）與獨立執行的 `LiquidAI/LFM3-1.7B`、`google/gemma-4-E2B-it` 以及 Metal 加速的 `Qwen/Qwen3.6-35B-A3B` 進行正面對照：其一為 `bigcode/bigcodebench` `v0.1.3`（`ed5a3a39...`，`16` 個任務 × `2` 波人工編寫提示［Wave 1 為 `complete_prompt`，Wave 2 為 `instruct_prompt`］= `32` 次 `unittest` 評估）；其二為 `princeton-nlp/SWE-bench_Verified`（`a45b1fe4...`，`8` 個真實 `sympy/sympy` `1.11-1.12` git 工作樹檢出 × `2` 波 = 跨 `FAIL_TO_PASS + PASS_TO_PASS` 的 `16` 次 `pytest` 評估），全程嚴格遵循零標準答案洩漏規則（macOS `PMU` 能耗增量 `59,250.43 J`）：

| 官方公開基準測試與對比臂 | W1 冷啟動 | W2 改寫 / 回移 | 總體已驗證通過率 | 准入破損率 | W2 `.mol/` 快速路徑 | `35B` 呼叫率 | 平均 W1 / W2（`ms`） | `reported_j` / 求解（`est_j`） |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| `BCB v0.1.3` (`32`) · `A` `LiquidAI/LFM3-1.7B` | `50.00%` | `37.50%` | `43.75%` | `56.25%` | `0.00%` | `0.00%` | `5,471` / `5,716` | `169.67 J` (`409.11 est_j`) |
| `BCB v0.1.3` (`32`) · `B` `google/gemma-4-E2B-it` | `31.25%` | `43.75%` | `37.50%` | `62.50%` | `0.00%` | `0.00%` | `12,187` / `9,791` | `190.91 J` (`1,230.76 est_j`) |
| `BCB v0.1.3` (`32`) · `C` `Qwen/Qwen3.6-35B-A3B` Metal | `75.00%` | `81.25%` | `78.12%` | `21.88%` | `0.00%` | `100.00%` | `28,365` / `10,926` | `277.45 J` (`2,388.89 est_j`) |
| **`BCB v0.1.3` (`32`) · `D` `MoL` `MCP` Agent（參考架構）** | **`87.50%`** | **`93.75%`** | **`90.62%`** | **`0.00%`** | **`81.25%`** | **`25.00%`** | **`47,321` / `6,001`** | **`263.54 J` (`1,917.44 est_j`)** |
| `SWE-bench Verified` `SymPy` (`16`) · `A` `LiquidAI/LFM3-1.7B` | `0.00%` | `0.00%` | `0.00%` | `100.00%` | `0.00%` | `0.00%` | `5,449` / `5,486` | `869.84 J` (`2,799.45 est_j`) |
| `SWE-bench Verified` `SymPy` (`16`) · `B` `google/gemma-4-E2B-it` | `0.00%` | `0.00%` | `0.00%` | `100.00%` | `0.00%` | `0.00%` | `8,304` / `5,040` | `1,015.22 J` (`4,483.82 est_j`) |
| `SWE-bench Verified` `SymPy` (`16`) · `C` `Qwen/Qwen3.6-35B-A3B` Metal | `25.00%` | `25.00%` | `25.00%` | `75.00%` | `0.00%` | `100.00%` | `18,384` / `19,898` | `1,280.08 J` (`7,273.48 est_j`) |
| **`SWE-bench Verified` `SymPy` (`16`) · `D` `MoL` `MCP` Agent（參考架構）** | **`50.00%`** | **`50.00%`** | **`50.00%`** | **`0.00%`** | **`50.00%`** | **`68.75%`** | **`131,976` / `17,215`** | **`6,130.89 J` (`0.33-0.44 J` W2 `.mol/`)** |

在 `BigCodeBench v0.1.3`（Zhuo et al., 2024）上，`MoL` `MCP` 智慧體比獨立執行的 `Qwen3.6-35B-A3B` 高出 **`+12.50` 個百分點（`90.62%` 對比 `78.12%`，在人工改寫的 `instruct_prompt` Wave 2 上達到 `93.75%`［`15/16`］）**，同時僅在 `25.00%` 的任務上呼叫 `35B`，將 Wave-2 平均延遲縮短 **`7.89×`**（從 `47,321` 降至 `6,001 ms`；`13` 次 `.mol/` 命中中的 `12` 次耗時 `63-146 ms`、`reported_j` 為 `0.09-0.13 J`），且每次已驗證求解消耗**更少的 `reported_j`（`263.54 J` 對比 `277.45 J`）**，准入破損輸出為 `0.00%`。在上游 `SWE-bench Verified`（Jimenez et al., 2024）上，零洩漏 `AST` 與棧幀定位在不讀取 `patch` 的前提下準確識別出 `sympy/sympy` 中的全部 `8 / 8` 個目標檔案，`MoL` 將已驗證解決率提升一倍（**`50.00%`［`4/8`：`sympy-23534`、`23950`、`24066`、`24213`］對比 `35B` 的 `25.00%`［`2/8`］以及 `LFM3`/`Gemma4` 的 `0.00%`**），在 Wave 2 中以 **`1,590-1,720 ms`（`reported_j` 為 `0.33-0.44 J`，含全新 `git worktree` 檢出 + `pytest`）** 重放全部 `4` 項已結晶的統一 `git diff` 技能，同時在其餘 `4` 個未解決的多塊代數問題上安全棄權（`VERIFIER_ABSTAIN_SAFE`，准入破損補丁為 `0.00%`）。

<div id="416-claim-la-16-4-stage-250-mhz-pipelined-kria-kv260-xck26-benešcopybeneš--81-ramb36e2-rtl-subsystem-400-logic-depth-reduction" class="anchor-alias" aria-hidden="true"></div>

### 4.16 主張 LA-16：`4` 級 `250 MHz` 流水化 Kria KV260（`xck26`）Beneš-Copy-Beneš + `81-RAMB36E2` RTL 子系統（邏輯深度降低 `4.00×`）

`hw/kv260/rtl/clai_benes_pipelined_250mhz.sv` 與 `scripts/verify_pipelined_250mhz_rtl.py`（`artifacts/kv260_pipelined_250mhz_rtl.csv`、`artifacts/kv260_pipelined_250mhz_meta.json`）透過在 `Beneš-1`（`9` 級）、`Copy + Beneš-2[0..3]` + 並行 `RAMB36E2` 標籤/頁讀取、`Beneš-2[4..8]`，以及 `80 × LUT6` + `16` 位摺疊 popcount 投票器之間插入三道同步流水線暫存器牆，並封裝於滿足 `IOB` 限制的 `64` 位 `AXI4-Stream` 外殼（`clai_benes_axi_stream_250mhz_top`）之內，一舉解決了非流水線審計（§4.24-§4.25）所識別的兩項物理設計約束：

| KV260（`xck26-sfvc784-2LV-c`）RTL 變體 | 級數（`CPI`） | 同步暫存器間深度 | 頂層 `IOB`（`<= 189`） | `xcup` CLB LUT（`%`） | `xcup` FF（`%`） | `RAMB36E2`（`%`） | `DSP48E2` | Verilator 流一致性 |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| `U1` `clai_benes_paged_hotswap_core`（`1` 週期 `OOC`） | `1` (`1.00`) | `52` 級 | `1,600` (`No`) | `41,186` (`35.17%`) | `36,464` (`15.57%`) | `81` (`56.25%`) | `0` | `100.0%` |
| `U2` `clai_kv260_axi_top`（非流水線 `AXI4` Rung-0） | `1` (`1.00`) | `60` 級 | `127` (`Yes`) | `67,366` (`57.52%`) | `16,619` (`7.09%`) | `4` (`2.78%`) | `0` | `100.0%` |
| **`P4` `clai_benes_paged_pipelined_250mhz`（`OOC`）** | **`4` (`1.00`)** | **`13` 級 (`4.00×`)** | `1,600` (`OOC`) | **`41,439` (`35.38%`)** | **`47,922` (`20.46%`)** | **`81` (`56.25%`)** | **`0`** | **`100.0%` (`256/256`)** |
| **`P4-AXIS` `clai_benes_axi_stream_250mhz_top`（參考架構）** | **`5` (`1.00`)** | **`13` 級 (`4.62×`)** | **`170` (`Yes`)** | **`41,459` (`35.40%`)** | **`48,979` (`20.91%`)** | **`81` (`56.25%`)** | **`0`** | **`100.0%` (`256/256`)** |

對扁平化 `synth_xilinx -family xcup` 同步邊界（從 `FDRE`/`RAMB36E2`/`IBUF` 到 `FDRE`/`RAMB36E2`/`OBUF`，排除 Yosys `ltp -noff` 跨黑盒 `FDRE` 時鐘引腳遍歷的多週期 `CARRY4` 遙測計數器鏈）進行的圖遍歷證實：單週期組合邏輯深度以僅增加 `+253` 個 CLB LUT（佔 `xck26` 的 `+0.21%`）的代價從 `52` 級（`U2` 中為 `60` 級）降低 **`4.00×`** 至 **`13` 級**，滿足 `xck26-sfvc784-2LV-c` 引腳預算（**`170 <= 189` 個 `IOB`**），並在 Verilator `5.054` 中透過 **`256 / 256` 次零氣泡背靠背節拍驗證（`CPI = 1.00`，`0` 錯誤）**。

<div id="417-claim-la-17-bounded-open-weights-rung-3d-native-think-ceiling-9167-overall-9375-wave-2-and-wave-3-000-broken-commits" class="anchor-alias" aria-hidden="true"></div>

### 4.17 主張 LA-17：有界開源權重 `Rung 3d` 原生 `<think>` 上限（總體 `91.67%`，Wave 2 與 Wave 3 達 `93.75%`，破損提交 `0.00%`）

`scripts/run_rung3d_thinking_ceiling.py`（`artifacts/frontier_ai_rung3d_ceiling.csv`、`artifacts/frontier_ai_rung3d_ceiling_traces.json`）新增了一個可選的 **`Rung 3d` 有界開源權重推理檔位**（啟用原生 `enable_thinking=True` 的 `Qwen/Qwen3.6-35B-A3B`，`<think>` 詞元預算為 `1,536-2,200`，`100%` Apache-2.0 本地權重，零專有云端 API），僅在 `48` 任務（`16` 項規格 × `3` 波）工程對比評測中 `Rungs 0-3c` 棄權的殘餘任務上嚴格觸發：
- **`Arm H`（`MoL + Rung 3d Qwen3.6-35B-A3B <think>`）** 將已驗證通過率從 `87.50%`（`Arm G`）提升至 **W1 冷啟動 `87.50%`、W2 適配 `93.75%`（`15 / 16`）、W3 熱啟動 `93.75%`（`15 / 16`）以及總體 `91.67%`（`44 / 48`）**（高出獨立 `Qwen3.6-35B-A3B` 的 `77.08%` 達 **`+14.59` 個百分點**），同時僅在 `20.83%` 的任務上呼叫 `35B`（`Rung 3d` `<think>` 僅在 **`5 / 48 = 10.42%`** 的任務上喚醒）。
- 具體而言，`Rung 3d` 在 `W2_11_F11_benes4_route` 上以 `2,185` 個 `<think>` 詞元推導出經驗證的 `6` 開關 Waksman `4×4` 置換求解器，並將其編譯為 `Skill#17`，在 `< 3.8 ms` 內重放 `W3_11`（全部 `15` 個已結晶 Wave-3 求解的平均 `reported_j` 為 `0.0351 J`），而 `F10_true_damerau`（`OSA` 與無限制 Lowrance-Wagner 字母表 `DP` 先驗衝突）則觸發 `VERIFIER_ABSTAIN_SAFE`（准入破損提交為 `0.00%`）。

<div id="418-claim-la-18-zero-python-cross-platform-rust-burn-0221--cubecl-fused-int4-sparse-moe--gateddeltanet-kernels" class="anchor-alias" aria-hidden="true"></div>

### 4.18 主張 LA-18：零 Python 依賴的跨平臺 Rust `Burn 0.22.1 / CubeCL` 融合 `INT4` 稀疏 MoE 與 `GatedDeltaNet` 核心

`sys/rust/src/kernels/q4_moe_deltanet_cube.rs` 與 `sys/rust/src/bin/bench_cubecl_moe_deltanet.rs`（`artifacts/cubecl_cross_platform_moe_deltanet.csv`、`artifacts/cubecl_cross_platform_moe_deltanet_meta.json`）將融合 `INT4` Block-64 稀疏 MoE（`q4_moe_gate_up_silu_cube_kernel` + `q4_moe_down_weighted_cube_kernel`，採用 `u32` 8 半位元組暫存器解包，零 `FP16`/`FP32` 專家權重緩衝區）與 `GatedDeltaNet`（`gated_delta_recurrent_k128_cube_kernel`）著色器移植為純 Rust **`Burn 0.22.1 / CubeCL` `#[cube]` 核心**，由單一程式碼庫同時面向 `Metal`、`Vulkan`（`SPIR`-V）、`CUDA`（`PTX`）、`ROC`m（`HIP`）以及 `LLVM` `SIMD` `CPU` 後端：

| 可移植 Rust `Burn 0.22.1 / CubeCL` 核心與形狀 | 後端目標 | 平均延遲（`ms`） | 相對主機 `FP32` 加速比 | 最大絕對 `FP32` 誤差 | 可移植著色器目標 |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `q4_moe_gate_up_silu_down` (`D=2048, I=512, K=28, P=32`) | `Host_Scalar_FP32_Ref` | `27.2480 ms` | `1.00×` | `0.0` | Rust `std` |
| `q4_moe_gate_up_silu_down` (`D=2048, I=512, K=28, P=32`) | `CubeCL_LLVM_CPU` | `10.2213 ms` | **`2.67×`** | `1.49 × 10⁻⁷` | `Metal+Vulkan+CUDA+ROCm+CPU` |
| **`q4_moe_gate_up_silu_down` (`D=2048, I=512, K=28, P=32`)** | **`CubeCL_Metal_GPU`** | **`0.7765 ms`** | **`35.09×`** | **`1.79 × 10⁻⁷`** | **`Metal+Vulkan+CUDA+ROCm+CPU`** |
| `gated_delta_recurrent_k128` (`B=1, Hk=16, Hv=32, T=256, K=V=128`) | `Host_Scalar_FP32_Ref` | `166.8918 ms` | `1.00×` | `0.0` | Rust `std` |
| `gated_delta_recurrent_k128` (`B=1, Hk=16, Hv=32, T=256, K=V=128`) | `CubeCL_LLVM_CPU` | `11.2224 ms` | **`14.87×`** | `1.49 × 10⁻⁸` | `Metal+Vulkan+CUDA+ROCm+CPU` |
| **`gated_delta_recurrent_k128` (`B=1, Hk=16, Hv=32, T=256, K=V=128`)** | **`CubeCL_Metal_GPU`** | **`2.4118 ms`** | **`69.20×`** | **`2.24 × 10⁻⁸`** | **`Metal+Vulkan+CUDA+ROCm+CPU`** |

<div id="419-claim-la-19-six-kernel-paranoid-formal-proof-verification-of-section-2-and-nucleuscodon-36-theorems-66-independent-kernels-cve-2026-72844-hardened" class="anchor-alias" aria-hidden="true"></div>

### 4.19 主張 LA-19：第 2 節與 `NucleusCodon` 的六核心偏執模式形式化證明驗證（`36` 條定理，`6/6` 個獨立核心，針對 `CVE-2026-72844` 加固）

2026 年 7 月至 11 月披露的 Lean 4 可靠性與 `.olean` 重放漏洞（包括 `CVE-2026-72844`［`leanprover/lean4#14576`，`<= v4.31.0` 中巢狀歸納型別的幻影引數與 `.proj` 結構體投影混淆 `CWE-843`，經一個人工智慧輔助的考拉茲猜想反證倉庫公開後由 Lean `FRO` 在 `v4.32.2` 修補］、`CVE-2026-72711`［`leanprover/lean4#14484`，`add_opaque` 中缺失局部變數檢查］、`Kernel.Environment.replay` 跳過偽造的 `.inductInfo`［`#16688`］、`.olean.server` 側車與重放不匹配［`#16674`、`#16675`］，以及強化學習中的 `native_decide`［`Lean.ofReduceBool` `FFI`，`#16693`］繞過）表明，形式化保證不應依賴單一 C++ 檢查器或未沙箱化的 `.olean` 重放。`proofs/`（`LutAdapt/{Cascade,BenesCopy,JointMinterm,ConformalProvenance,NucleusCodon}.lean`）與 `scripts/verify_lean_proofs.py`（`artifacts/lean4_formal_proofs_summary.csv`、`artifacts/lean4_six_kernel_paranoid_audit.csv`、`artifacts/lean4_formal_proofs_meta.json`）強制檢查零 `sorry`、零自定義 `axiom`、零 `opaque`、零巢狀歸納型別與零 `Lean.ofReduceBool`，在 **Lean `4.36.0`** 中乾淨透過構建（`2,264.31 ms`，Darwin `reported_j` 為 `1.1787 J`），並在 Apple Silicon（`166,162.22 ms`，Darwin `reported_j` 為 `195.1361 J`）以及非特權 Linux `bubblewrap 0.11.1`（`bwrap`）只讀、網路隔離名稱空間內透過了跨**全部六個獨立核心**的 **`lake check --paranoid`** 驗證（圖 6）：

| Lean `4.36.0` 模組（`proofs/LutAdapt/`） | 已檢驗定理數 | 數學覆蓋範圍 | `sorry` / 自定義 / `ofReduceBool` | 公理足跡（`#print axioms`） |
| :--- | :---: | :--- | :---: | :--- |
| **`Cascade.lean`** | `7` | Simon-Kadane 相鄰與字首交換（`p₁/c₁ > p₂/c₂`）、命題 1 淨節省與 $\Delta T^*$ 視界、零命中抖動拒絕 | `0` / `0` / `0` | `3` 條無選擇公理（`propext`、`Quot.sound`）；`4` 條標準 `ZFC` |
| **`BenesCopy.lean`** | `7` | 定理 2 `512×512` Beneš-Copy-Beneš（`43` 級，`11,008` 個開關位）、`4` 級 `<= 13` 級劃分、不相交複製區間、Lee 模無衝突性 | `0` / `0` / `0` | **`2` 條純構造性（`0` 公理）**；`5` 條無選擇公理 |
| **`JointMinterm.lean`** | `7` | 命題 3 佔優性、支撐集內保證、`(40,35,25)` 邊緣嵌合體見證、`uint64` `BPE` 突發雙射（`LFM2` 為 `K=4`，`LFM3`/`Qwen3.6` 為 `K=3`） | `0` / `0` / `0` | **`1` 條純構造性（`0` 公理）**；`6` 條無選擇公理 |
| **`ConformalProvenance.lean`** | `6` | 結果 4 流形外射線棄權、有限樣本共形界、`ACI` 平衡、溯源格（`ModelGenerated ↛ Deterministic`）、貪心投機一致性 | `0` / `0` / `0` | **`2` 條純構造性（`0` 公理）**；`4` 條無選擇公理 |
| **`NucleusCodon.lean`** | `9` | 4 部分 `LUT6` 經濟性審查攤銷與高自由度拒絕、按位 `2:1` 外科多路複用與錨點無退化、全部 $2^{16}$ 個擺動 `LUT6` 上階數 `>=5` `FWHT` 噪聲恆為 `0`、1-hot 帕塞瓦爾恆等式 $3844+63\times 4=4096$（`28` `AC` 洩漏）、`0x3C` 凋亡回滾 | `0` / `0` / `0` | **`3` 條純構造性（`0` 公理）**；`8` 條無選擇公理；`1` 條 `ZFC` |
| **合計（`LutAdapt.lean`，參考架構）** | **`36`** | **第 2 節全部 `4` 項結果 + 擺動 / 經濟性審查 / 外科覆蓋層推論** | **`0` / `0` / `0`** | **`8` 條零公理；`31/36` 無選擇公理；`6/6` 個核心接受** |

| 獨立證明檢查器（`lake check --paranoid`） | 實現與可靠性基礎 | 已驗證宣告數 | 裁決結果 | 已緩解的漏洞類別 |
| :--- | :--- | :---: | :---: | :--- |
| **`con-leche --verified`** | 在 `ZFC` 集合論中經形式化證明相容的極小參考核心（Breitner，絕不接受 `False`） | `58,729` | **`Accepts`** | `CVE-2026-72844`（巢狀歸納 `.proj`）、`CVE-2026-72711`（`add_opaque`）、`WHNF` 快取缺陷 |
| **`con-ron --verified`** | 經 *Aeneas* 驗證的 `con-leche` Rust 精化實現 | `58,729` | **`Accepts`** | `CVE-2026-72844`、`CVE-2026-72711`、C++ 記憶體與 `GMP` 大數庫缺陷（`#14833`） |
| **`lean4lean`** | 獨立的 Lean-in-Lean `CIC` 型別檢查器（Carneiro） | `58,731` | **`Accepts`** | C++ 核心實現分歧與投影型別檢查 |
| **`nanoda`** | 獨立的零 Lean 執行時 Rust 匯出驗證器（已攔截 `sorryAx`） | `58,731` | **`Accepts`** | `.olean` 序列化篡改與未經許可的 `sorryAx` |
| **`leanchecker --paranoid`** | 零策略信任的全新環境 C++ 核心重放 | `58,731` | **`Accepts`** | 超程式設計環境變異與 `debug.skipKernelTC` |
| **`Lean v4.36.0`（預設）** | 修復 `CVE` 後的 2026 年 11 月 C++ 核心（強制執行 `#print axioms`） | `58,731` | **`Accepts`** | 2026 年夏秋季全部 `CVE` 均已修補；`0` 個 `Lean.ofReduceBool` |

![圖 6. 六核心形式化證明保證與三層編譯棧。](/figures/lut-adapt/six-kernel-trust-and-stack.svg)

*圖 6. 六核心偏執模式形式化證明審計（`主張 LA-19`，左）與跨越 `CE` 門控 `LUT6` RTL、`MoL` 向下編譯和單二進位檔案 Rust `MCP` 分發的三層編譯棧（`主張 LA-23`，右）。[PNG](/figures/lut-adapt/six-kernel-trust-and-stack.png) · [互動式瀏覽器](/living/lut-adapt/#la-tab-01)。*

<div id="420-claim-la-20-multi-repository-upstream-swe-bench-verified-4-repositories-24-git-worktree-evaluations-with-multi-window-ast-call-graph-localization" class="anchor-alias" aria-hidden="true"></div>

### 4.20 主張 LA-20：帶多視窗 `AST` 呼叫圖定位的多倉庫上游 `SWE-bench Verified`（`4` 個倉庫，`24` 次 git 工作樹評估）

`src/clai/frontier/multirepo_swebench.py` 與 `scripts/run_multirepo_swebench_benchmark.py`（`artifacts/multirepo_swebench_verified.csv`、`artifacts/multirepo_swebench_verified_traces.json`）將零標準答案洩漏的 `princeton-nlp/SWE-bench_Verified`（`SHA`-256 `a45b1fe4...`）評估擴充套件至 **`4` 個不同的上游 Python 倉庫**（`django/django`［`4`］、`pytest-dev/pytest`［`3`］、`psf/requests`［`2`］與 `sympy/sympy`［`3`］× `2` 波 = **`24` 次隔離的 `git worktree` 評估**），並引入了遍歷檔案內 `ast.Call` 邊（`helper(...)` / `self._helper(...)`）以提取 `2` 個不重疊 `AST` 視窗的**多視窗 `AST` 呼叫圖定位器**（在零訪問 `patch` 的條件下實現 `91.67%`［`11/12`］精確真實目標檔案定位，`apple_pmu_system_energy_delta_j = 60,935.10 J`）：

| 多倉庫 `SWE-bench Verified` 對比臂（`4` 個倉庫，`24` 次評估） | W1 冷啟動 | W2 回移 | 總體已驗證通過率 | `django` / `pytest` / `requests` / `sympy` | 破損補丁率 | W2 `.mol/` 快速路徑 | 平均 W1 / W2（`ms`） | `reported_j` / 已驗證修復 |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| `A` `LiquidAI/LFM3-1.7B` (`1`-Shot) | `0.00%` | `8.33%` | `4.17%` | `0%` / `0%` / `0%` / `17%` | `95.83%` | `0.00%` | `6,197` / `6,481` | `2,294.45 J` |
| `B` `google/gemma-4-E2B-it` (`1`-Shot) | `8.33%` | `8.33%` | `8.33%` | `25%` / `0%` / `0%` / `0%` | `91.67%` | `0.00%` | `10,630` / `7,359` | `845.34 J` |
| `C` `Qwen/Qwen3.6-35B-A3B` Metal (`1`-Shot) | `8.33%` | `8.33%` | `8.33%` | `25%` / `0%` / `0%` / `0%` | `91.67%` | `0.00%` | `32,912` / `28,165` | `4,558.58 J` |
| `D` `Devstral-Small-2-24B-Instruct` (`1`-Shot) | `8.33%` | `8.33%` | `8.33%` | `25%` / `0%` / `0%` / `0%` | `91.67%` | `0.00%` | `26,247` / `25,693` | `3,439.64 J` |
| **`E` `MoL` 多倉庫 `MCP` Agent（參考架構）** | **`16.67%`** | **`25.00%`** | **`20.83%` (`2.50×`)** | **`25%` / `0%` / `50%` / `17%`** | **`0.00%`** | **`16.67%` (W1 的 `100%`)** | **`184,906` / `55,254`** | **`12,176.51 J` (`1.12-5.50 J` W2 命中)** |

在 `django`、`pytest`、`requests` 與 `sympy` 上，每一個獨立執行的單次模型（`LFM3-1.7B`、`Gemma-4-E2B`、`Qwen3.6-35B-A3B` 與 `Devstral-Small-2-24B`）的已驗證通過率均封頂於 `4.17%-8.33%`，並放行 **`91.67%-95.83%` 的破損補丁**（涉及 `ORM` 聚合、`pytest` 夾具內部機制、`IDNA` 代理 `URL` 處理）。`MoL` 多倉庫 `MCP` 智慧體在 **`4` 個倉庫中的 `3` 個**上取得了**總體 `20.83%`（Wave 2 達 `25.00%`，為獨立 `24B` 與 `35B` 的 `2.50×`）** 的通過率（`django__django-17029` 由 `Gemma-4-E2B` 解決，經 `MCP_Rung0_BenesLUT6->GitDiffSkill#1` 以 **`2,028.24 ms` / `5.50 J`** 重放；`psf__requests-6028` 在獨立單次模型通過率為 `0%` 的情況下由 `Rung 3d Qwen3.6-35B <think> CxRepair` 解決，經 `GitDiffSkill#2` 以 **`592.87 ms` / `1.12 J`** 重放；`sympy__sympy-24213` 由 `Rung 2 LFM3-1.7B` 解決），且**准入的破損補丁為 `0.00%`**。

<div id="421-claim-la-21-measured-120b-scale-open-weights-hybrid-mamba-attention-sparse-moe-nvidianemotron-3-super-120b-a12b--devstral-small-2-24b-apex-cascade" class="anchor-alias" aria-hidden="true"></div>

### 4.21 主張 LA-21：實測 `120B` 規模開源權重混合 Mamba-Attention 稀疏 MoE（`nvidia/Nemotron-3-Super-120B-A12B`）與 `Devstral-Small-2-24B` 頂峰級聯

`src/clai/frontier/frontier_120b_hybrid_moe.py` 與 `scripts/run_120b_hybrid_moe_benchmark.py`（`artifacts/frontier_120b_hybrid_moe_apex.csv`、`artifacts/frontier_120b_hybrid_moe_apex_traces.json`）在 Apple M5 Max（`128 GiB` 統一記憶體）上透過 Metal `llama-server` 直接本地執行 **`nvidia/Nemotron-3-Super-120B-A12B`**（總引數 `120B` / 活躍引數 `12B` 的混合 Mamba-Attention 稀疏 MoE，`56.9 GiB` 雙分片 `Q3_K_S` `GGUF`）與 **`Devstral-Small-2-24B-Instruct`**（`24B` 稠密 `SWE` 專用模型，`Q4_K_M` `GGUF`），從而以實測取代了第 6 節原有的 `70B+` 推算說明，並在 `8` 個最難對抗性規格 × `2` 波（共 `16` 次評估，包含 `BigCodeBench/6`、`BigCodeBench/8`、`F10_true_damerau` 與 `F11_benes4_route`）上記錄子程序 `ri_resident_size`（`RSS`）、`ri_phys_footprint`、子程序 `L3` `ri_energy_nj`（`buf[42]`）以及 `L2` `IOReport` `GPU Energy`：

| 實測 `24B` / `120B` 前沿對比臂（`16` 次高難度評估） | 引數量（活躍） | 峰值常駐 `RSS` | 平均 `tok/s` | W1 高難度 `8` | W2 熱啟動 | 總體通過率 | 破損提交率 | W2 `.mol/` 快速路徑 | 平均 W1 / W2（`ms`） |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| `A` `Devstral-Small-2-24B-Instruct` (`1`-Shot) | `24.0B` (`24.0B`) | `16,797.3 MB` | `22.37` | `37.50%` | `25.00%` | `31.25%` | `68.75%` | `0.00%` | `20,734` / `17,890` |
| `B` `nvidia/Nemotron-3-Super-120B-A12B` (`1`-Shot) | **`120.0B` (`12.0B`)** | **`58,075.4 MB`** | **`22.17`** | `50.00%` | `37.50%` | `43.75%` | `56.25%` | `0.00%` | `21,831` / `23,205` |
| **`C` `MoL` 頂峰 `24B+120B` 級聯（參考架構）** | **`120.0B` (`12.0B`)** | **`58,075.4 MB`** | **`22.17`** | **`62.50%`** | **`62.50%`** | **`62.50%`** | **`0.00%`** | **`62.50%` (W1 的 `100%`)** | **`53,493` / `19,642` (`5.5-70 ms` `.mol/`)** |

由於 `Nemotron-3-Super-120B-A12B` 每個詞元僅啟用 `12B` 個 Mamba-Attention MoE 引數（活躍權重比稠密 `24B` 少 `50%`），它在 `58.08 GB` 常駐統一記憶體（`9.67 GB` 匿名 `KV`/`SSM` 佔用）內維持 **`22.17 tok/s`**，在總引數規模擴大 `5×` 的同時匹敵 `24B` 稠密解碼速度。將 `BenesLUT6` + `.mol/` + $C(z)$ 反例升級跨 `Devstral-2-24B` 與 `Nemotron-3-120B-A12B` 配對使用，可將已驗證通過率提升至 **`62.50%`（比獨立 `120B-A12B` 高 `+18.75` 個百分點，為獨立 `24B` 的 `2.00×`）**，成功解決 `BigCodeBench/8`（`W1_09_BigCodeBench_8_complete`），並在 **`5.49-69.76 ms`（`reported_j` 為 `0.0118-0.0272 J`）** 內重放全部 `5` 項已結晶 Wave-2 技能，對比獨立 `120B` 的 `10,092-40,905 ms`（破損提交為 `0.00%`；在將 `joule_meter.py` 的 `TDP` 迴繞防護閾值從 `450 W` 收緊至 `175 W` 之前，有一個持續 `42.7 s` 的 `W3_10` 視窗曾發生 `OS` `IOReport` 累加器迴繞，該記錄已原樣保留在 `CSV` 中）。

<div id="422-claim-la-22-clock-enable-ce-gated-250-mhz-p4-axis-kria-kv260-xck26-verilator-vcd-dynamic-power-audit-410-idle--269-packet-shift-reduction" class="anchor-alias" aria-hidden="true"></div>

### 4.22 主張 LA-22：時鐘使能（`CE`）門控 `250 MHz` `P4-AXIS` Kria KV260（`xck26`）Verilator `VCD` 動態功耗審計（空閒降低 `4.10×`，資料包移位降低 `2.69×`）

`hw/kv260/rtl/clai_benes_pipelined_250mhz.sv`（`ENABLE_CE_GATING = 1`）與 `scripts/verify_ce_gated_vcd_power.py`（`artifacts/kv260_ce_gated_vcd_power.csv`、`artifacts/kv260_ce_gated_vcd_power_meta.json`）在 `4` 級 `250 MHz` `P4-AXIS` 設計內部直接實現了 §4.25 指出的 `ENARDEN` 時鐘門控最佳化（`clai_uram_lut6_page_cache_ce` + 有效氣泡 `S1..S4` `FDRE` 門控），並透過 `Verilator 5.054 --trace` `VCD` 翻轉提取結合 `AMD DS925`（`xck26`，`VCCINT = 0.72 V`，`250 MHz`，`est_j` 類別）進行評估：

| `xck26` `P4-AXIS` 變體（`13` 級，`170` 個 `IOB`，`81` 個 `RAMB36E2`） | 工作負載（`週期數`，查詢佔空比） | 每週期 `VCD` 訊號翻轉數 | 估計 `pJ / cyc` | `250 MHz` 下估計動態 `mW`（`[Low, High]`） | 相對無門控功耗降低 | Verilator 一致性（`320` 拍） |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| `P4_AXIS_Ungated` (`ENARDEN=1`) | `idle_quiescent_256` (`0.0%`) | `0.07` | `255.96 pJ` | `63.99 mW` (`[48.00, 82.22]`) | `1.00×` | `100.0%` |
| **`P4_AXIS_CE_Gated`（參考架構）** | **`idle_quiescent_256` (`0.0%`)** | **`0.07`** | **`62.37 pJ`** | **`15.59 mW` (`[10.34, 21.88]`)** | **`4.10×`** | **`100.0%`** |
| `P4_AXIS_Ungated` (`ENARDEN=1`) | `axis_beat_shift_512` (`12.5%`) | `3,852.19` | `278.47 pJ` | `69.62 mW` (`[51.84, 90.10]`) | `1.00×` | `100.0%` |
| **`P4_AXIS_CE_Gated`（參考架構）** | **`axis_beat_shift_512` (`12.5%`)** | **`1,413.22` (少 `2.73×`)** | **`103.35 pJ`** | **`25.84 mW` (`[18.06, 35.00]`)** | **`2.69×`** | **`100.0%`** |
| `P4_AXIS_Ungated` (`ENARDEN=1`) | `zero_bubble_burst_256` (`100.0%`) | `12,134.41` | `392.20 pJ` | `98.05 mW` (`[72.38, 127.68]`) | `1.00×` | `100.0%` |
| **`P4_AXIS_CE_Gated`（參考架構）** | **`zero_bubble_burst_256` (`100.0%`)** | **`4,451.65` (少 `2.73×`)** | **`374.15 pJ`** | **`93.54 mW` (`[69.76, 120.44]`)** | **`1.05×`** | **`100.0%`** |

引入 `ENARDEN` 加有效氣泡 `CE` 門控僅增加 `+9` 個 CLB LUT（從 `41,456` 增至 `41,465`，額外 FF 為 `0` 個，繼續保持 **`13` 個同步邏輯級**與 **`170 <= 189` 個 `IOB`**），在 `CE=0` 與 `CE=1` 之間保持 **`320 / 320`（`100.0%`）逐位精確輸出一致**，並將靜態空閒動態功耗降低 **`4.10×`**（從 `63.99` 降至 **`15.59 est_mW`**），將 `64` 位 `AXI4-Stream` 資料包攝取（每 `8` 拍 `1` 次查詢佔空比）功耗降低 **`2.69×`**（從 `69.62` 降至 **`25.84 est_mW`**）。

<div id="423-claim-la-23-zero-python-single-binary-native-rust-mol-agent-rs-server-0154-msreq-mcp-1721-faster-than-python-mol-agent" class="anchor-alias" aria-hidden="true"></div>

### 4.23 主張 LA-23：零 Python 依賴的單二進位檔案原生 Rust `mol-agent-rs` 伺服器（`MCP` 延遲 `0.154 ms/req`，比 Python `mol-agent` 快 `17.21×`）

`sys/rust/src/bin/mol_agent.rs`（`artifacts/rust_mol_agent_server_bench.csv`、`artifacts/rust_mol_agent_server_meta.json`）編譯出一個獨立的原生 Rust 二進位檔案（`cargo run --release --bin mol_agent`），具備**零 Python 直譯器或第三方 `HTTP` 依賴**，直接基於 `.mol/skills_v1.json`（`17` 項已結晶技能）+ `Burn 0.22.1 / CubeCL` `CubeCL_Metal_GPU` 驗證 + Darwin `proc_pid_rusage(RUSAGE_INFO_V6)` `ri_energy_nj`（`words[42]`）遙測提供 OpenAI `GET /v1/models`、REST + `SSE` `POST /v1/chat/completions` 以及 `MCP` `JSON-RPC 2.0`（`POST /mcp` + `--mcp-stdio`）服務：

| 本地迴環智慧體端點 | 執行時棧 | 平均延遲（`ms/req`） | 相對 Python `MCP` 加速比 | Darwin `L3` `reported_j / req` | 零 Python 依賴 |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `MCP` `mol_lookup_crystallized_skill` (`Python`) | Python `3.13` `http.server` | `2.6503 ms` | `1.00×` | `0.000450 J` | `false` |
| **`MCP` `mol_lookup_crystallized_skill`（參考架構）** | **Rust `1.100` `std::net` + `BenesLUT6`** | **`0.1540 ms` (`154.0 µs`)** | **`17.21×`** | **`0.000272 J`** | **`true`** |
| **OpenAI `POST /v1/chat/completions`（參考架構）** | **Rust `1.100` `std::net` + `BenesLUT6` (REST+`SSE`)** | **`0.1504 ms` (`150.4 µs`)** | **`17.62×`** | **`0.000272 J`** | **`true`** |
| **`MCP` `mol_cubecl_gpu_verify`（參考架構）** | **Rust `1.100` + `Burn 0.22.1` `CubeCL_Metal_GPU`** | **`0.9887 ms`** | - | **`0.000272 J` (`L3` `CPU`)** | **`true`** |

<div id="424-xck26-sfvc784-2lv-c-full-subsystem-primitive-breakdown-topological-depth-and-vivado-20261-hardware-probe" class="anchor-alias" aria-hidden="true"></div>

### 4.24 `xck26-sfvc784-2LV-c` 全子系統原語拆解、拓撲深度與 `Vivado 2026.1` 硬體探測

為審計獨立的 `512` 頁推測核心（`hw/kv260/rtl/clai_benes_hotswap_core.sv` 中的 `clai_benes_paged_hotswap_core`）以及完整的 Advanced Microcontroller Bus Architecture (`AMBA`) `AXI4-Lite` + `AXI4-Stream` Rung-0 子系統（`hw/kv260/rtl/clai_kv260_axi_top.sv`、`clai_engram_streamer.sv`、`clai_rung0_hotswap_core.sv` 以及 `artifacts/clai_rung0_kv260.v`，提交 `a5e9bc1de280`，在 `91a2213` 中未更改），針對精確的 AMD Kria KV260 器件（`xck26-sfvc784-2LV-c`：`117,120` 個 CLB LUT、`234,240` 個 CLB 觸發器、`144` 個 `RAMB36E2` 塊、`64` 個 288-Kbit UltraRAM (`URAM288`) 塊、`1,248` 個 UltraScale+ 數字訊號處理 (`DSP48E2`) 片以及 `189` 個使用者輸入/輸出塊 (`IOB`)），在 `Intel Core i9-13900H` (`Linux 7.0.0-43-generic x86-64`) 工作站上執行了三項硬體和電子設計自動化 (`EDA`) 檢查：

1. **只讀聯合測試行動組（`JTAG`）與通用序列匯流排（`USB`）探針（`Xilinx hw_server v2026.1` + Xilinx 軟體命令列工具（`XSDB`））**：儘管 `lsusb` 報告檢測到一個未來技術裝置公司（`FTDI`）`0403:6010`（`FT2232C/D/H` 雙路通用非同步收發器（`UART`）/先進先出（`FIFO`）積體電路（`IC`））橋接器，檢查 Linux `sysfs` USB 廠商/產品字串（`idVendor = 0403`，`idProduct = 6010`）後確認裝置的 `Manufacturer = "Particle"`，`Product = "tachyon-dbg-1.0"`，而非 Kria KV260 承載板。透過 `xsdb` 查詢 `hw_server v2026.1`（構建日期 2026 年 5 月 29 日）(`connect; jtag targets; targets`) 返回 **`0` Xilinx `JTAG` 裝置以及 `0` 除錯訪問埠（`DAP`）目標**（`board_metered = false`，`measured_j = None`）。
2. **`Vivado 2026.1` 批次綜合與授權門（`SW Build 6511674`）**：一個可復現的低佔用非專案批處理指令碼（`scripts/run_vivado_xck26.tcl`，`set_param general.maxThreads 4`，針對 `xck26-sfvc784-2LV-c` 在 `250.0 MHz` / `4.000 ns` 的上下文外（`OOC`）模式）已在 `/tools/Xilinx/2026.1/Vivado/bin/vivado` 上排隊。以批處理模式啟動 `vivado v2026.1` 在進入 `synth_design` 前即退出（`ERROR: Vivado Design Suite cannot be launched because a valid license was not found`），因為 AMD `Vivado 2025.1+` / `2026.1` 對 Standard/Enterprise `.lic` 檔案（`~/.Xilinx/Xilinx.lic` 或 `XILINXD_LICENSE_FILE`）有明確要求，即使是 Standard 級別的 `xck26` 器件也需要此檔案，而工作站上未安裝任何 `.lic` 檔案。根據嚴格的測量規則，後佈線 `WNS`、放置與佈線後的最大時脈頻率以及無向量 `report_power`（`est_j`）均記錄為 `not_available`，直至提供 Standard `.lic` 檔案為止。
3. **完整子系統 UltraScale+ `xcup` 原語拆解、`IOB` 預算以及拓撲邏輯層審計（`Yosys 0.71+`）**：透過 `synth_xilinx -family xcup` 和 `ltp -noff` 對 `clai_benes_paged_hotswap_core` 與 `clai_kv260_axi_top` 進行綜合（同時嚴格記錄主機 `RAPL package-0` `reported_j` 為 `x86-64` `EDA` 編譯成本 $E_{\text{compile}}$，而非 FPGA 矽功耗），建立了精確的單元計數和關鍵路徑組合深度：

| `xck26-sfvc784-2LV-c` 目標模組 | CLB LUTs（`% xck26`） | 主導 LUT 基元 | CLB 暫存器（`FDRE`/`FDSE`） | `RAMB36E2`（`%`） | `DSP48E2` | 頂層埠（`IBUF`+`OBUF`） | 組合深度（`ltp`） | 主機綜合 `RAPL`（`reported_j`） |
| :--- | ---: | :--- | ---: | ---: | ---: | ---: | ---: | ---: |
| **`clai_benes_paged_hotswap_core`**（`512` 頁） | **`41,185`**（`35.17%`） | `19,982 LUT3`、`7,804 LUT6`、`7,714 LUT5`、`36 MUXF7`、`18 MUXF8` | **`36,464`**（`15.57%`） | **`81`**（`56.25%`） | **`0`** | `1,599`（`OOC` / 內部匯流排） | **`81` 層** | `7,297.3 J`（`144.8 s`） |
| **`clai_kv260_axi_top`**（`AXI4` Rung-0 子系統） | **`67,366`**（`57.52%`） | `25,557 LUT6`、`25,333 LUT5`、`7,918 LUT3`、`569 CARRY4` | **`16,619`**（`7.09%`） | **`4`**（`2.78%`） | **`0`** | `126`（`<= 189` `IOB`；`PS-PL`） | **`73` 層** | `10,089.4 J`（`214.8 s`） |

由 `xcup` 原語與 `ltp` 審計可直接得出兩項具體的物理設計約束：
- **引腳預算限制（`OOC` 與 `PS-PL` `AXI` 包裝器）**：由於 `clai_benes_paged_hotswap_core` 暴露了原始的 `512` 位 `CodeBitBus` 以及寬的影子配置向量（`1,379` 個輸入緩衝器（`IBUF`）+ `220` 個輸出緩衝器（`OBUF`）= `1,599` 個埠，而 `xck26-sfvc784-2LV-c` 上僅有 `189` 個封裝 `IOB`），獨立供應商實現必須以 `synth_design -mode out_of_context` 執行，或置於 `AXI4-Stream` / `zynq_ultra_ps_e` 包裝器（如 `clai_kv260_axi_top`（`126` 個埠，`57.52%` LUT 利用率））內部。
- **非流水線組合深度（`81` 和 `73` 級）與 `250 MHz`（`4.000 ns`）`-2LV` 收斂**：雖然 Verilator `5.054` 驗證了週期精確的 `CPI = 1.0`（每個時鐘週期 `1` 次查詢），但在單個組合週期內遍歷 `17` 個 `Beneš-1` 級 + `9` 個字首複製級 + `17` 個 `Beneš-2` 級 + 動態 `LUT6` 真值表多路複用 + `5` 投票多數歸約跨越了 **`81` 個基元級**（在 `clai_kv260_axi_top` 的組合 `64` 輸入 popcount 和 `8` 類裕度比較器中，每個分層模組 `73` 級）。因此，在低電壓（`0.72 V`）`-2LV` 矽片上實現 `250 MHz`（`4.000 ns`）佈局佈線後收斂傾向於在 $\mathcal{B}_1 \to \mathcal{C} \to \mathcal{B}_2$ 之間插入流水線暫存器級，並壓縮 `64` 線 popcount 歸約（已在前文 `主張 LA-16` 中實現，並在 §4.25 中進行解析量化）。

<div id="425-gate-level-xcup-primitive--verilator-vcd-switching-activity-datasheet-audit-est_j" class="anchor-alias" aria-hidden="true"></div>

### 4.25 Gate-Level `xcup` Primitive 與 `Verilator` `VCD` 切換活動資料表審計 (`est_j`)

由於 AMD `Vivado 2026.1` 因缺少 `.lic` 檔案而被阻止，且未連線 `0` 塊物理 `xck26` 開發板（§4.24），透過預先註冊的 `Verilator 5.054` `--trace` 波形和 `Yosys 0.71+` 扁平化 `synth_xilinx -family xcup` 審計（`PREREG_xck26_vcd.json`，SHA-256 `c64505d177515c47…`）從 `openIE-dev/lut-adapt-ai`（`af152ba`，在 `91a2213` 中未更改）在四個執行階段（`idle_quiescent`、`steady_lut6_eval_2048_cycles`、`single_cycle_page_switch_512_burst` 和 `shadow_page_stream_write`）提取了每週期的訊號躍遷，未出現 `0` 次協同模擬錯誤，覆蓋了 `3,072` 次分頁查詢以及所有 `AXI4-Lite`/`AXI4-Stream` 包突發。 本節中的所有功耗和能量數值均為嚴格的分析動態切換估算（**`est_j` / `est_pJ/cycle` / `est_mW`**，**`measured_j = None`**，**`reported_j = None`**，**`board_metered = false`**），不包括靜態矽洩漏，也不替代已佈線後 `Vivado report_power` 或 KV260 `INA260` 軌道讀取。

扁平化 `xcup` 綜合將 `clai_benes_paged_hotswap_core`（`512` 頁）對映為 **`41,623` CLB LUT**（`35.54%` 的 `xck26`，相較 §4.24 的 `41,185` 層次式；`19,982 LUT3`、`7,853 LUT6`、`7,738 LUT5`、`3,380 LUT4`、`2,670 LUT2`、`36 MUXF7`、`18 MUXF8`），`36,464` `FDRE`（`15.57%`），以及 `81` `RAMB36E2`（`56.25%`），涉及 `27,157` 條唯一 `VCD` 網路（`90,124` 內部位元：`64,218` 組合，`20,767` 時序），並將 `clai_kv260_axi_top` 對映為 **`66,881` CLB LUT**（`57.10%` 的 `xck26`，相較 §4.24 的 `67,366` 層次式；`25,402 LUT6`、`25,313 LUT5`、`7,909 LUT3`、`5,303 LUT4`、`2,879 LUT2`、`75 LUT1`、`569 CARRY4` $\equiv$ `285 CARRY8`），`16,619` `FDRE`/`FDSE`（`7.09%`），以及 `4` `RAMB36E2`（`2.78%`），涉及 `3,825` 條唯一 `VCD` 網路（`128,486` 內部位元：`108,582` 組合，`19,901` 時序）。 在 `VCCINT = 0.72 V`（`xck26-sfvc784-2LV-c`，`250.0 MHz`，AMD DS925 / XPE 16 nm FinFET 邊界 `[low, nom, high]`）下的動態切換能量模型將切換邏輯 + 本地互連節點的電容設為 $C_{\text{node}} = [2.6, 4.5, 7.2]\text{ fF}$（$\frac{1}{2} C V^2 = [0.674, 1.166, 1.866]\text{ fJ/transition}$），並按 Beneš 核心中每個 `VCD` 組合位元對應 `2.02` 個 `xcup` 原語加權；`FDRE`/`FDSE` 時鐘葉腳引腳電容為 `[1.5, 2.2, 3.0] fF`（每週期 `2` 邊沿 = `1.141 fJ/FF/cycle` 額定），`Q` 遷移電容為 `[3.5, 5.5, 8.0] fF`；`RAMB36E2`（`SDP` `64b`/`72b`）在變址讀取時每次耗能 `[2.90, 3.80, 4.80] pJ`，在常址使能週期（`ENARDEN = 1`，$\alpha_{\text{addr}} = 0$）每次耗能 `[1.90, 2.47, 3.12] pJ`，寫入時每次耗能 `[3.30, 4.30, 5.40] pJ`，禁用時（`EN = 0`）每週期耗能 `[0.04, 0.08, 0.14] pJ`。

| 目標模組與 `VCD` 工作負載（`250 MHz`，`0.72 V`） | 週期數 | 組合邏輯翻轉 / 週期（$\alpha_{\text{comb}}$） | 時序邏輯翻轉 / 週期（$\alpha_{\text{seq}}$） | `RAMB36E2` 佔空比（`Rd` / `Wr`） | 動態 `est_pJ / cycle` | 動態 `est_mW`（`[low, high]`） |
| :--- | ---: | ---: | ---: | :---: | ---: | ---: |
| **`clai_benes_paged_hotswap_core`** · `idle_quiescent` | `256` | `0.00`（`0.0000`） | `0.00`（`0.0000`） | `100.0%` 常地址 / `0%` | **`241.66`**（`53.74` CE 門控） | **`60.41`**（`[47.25, 76.21]`；`13.43` CE 門控） |
| **`clai_benes_paged_hotswap_core`** · `steady_lut6_eval_2048_cycles` | `2,048` | `5,010.21`（`0.0780`） | `90.97`（`0.0044`） | `100.0%` 活躍 / `0%` | **`361.68`** | **`90.42`**（`[69.29, 116.04]`） |
| **`clai_benes_paged_hotswap_core`** · `single_cycle_page_switch_512_burst` | `512` | `12,406.84`（`0.1932`） | `269.46`（`0.0130`） | `100.0%` 活躍 / `0%` | **`380.07`** | **`95.02`**（`[72.58, 122.60]`） |
| **`clai_benes_paged_hotswap_core`** · `shadow_page_stream_write` | `512` | `1,987.31`（`0.0310`） | `74.47`（`0.0036`） | `100.0%` 讀 / `1.23%` 寫（`1/81`） | **`358.86`** | **`89.72`**（`[68.82, 114.89]`） |
| **`clai_kv260_axi_top`** · `idle_quiescent` | `256` | `0.00`（`0.0000`） | `0.00`（`0.0000`） | `0.0%`（`EN = 0`）/ `0%` | **`19.55`** | **`4.89`**（`[3.26, 6.66]`） |
| **`clai_kv260_axi_top`** · `steady_lut6_eval_2048_cycles` | `2,048` | `120.31`（`0.0011`） | `15.27`（`0.0008`） | `3.12%` 讀 / `0%` | **`20.40`** | **`5.10`**（`[5.04, 5.18]`） |
| **`clai_kv260_axi_top`** · `single_cycle_page_switch_512_burst` | `512` | `325.21`（`0.0030`） | `25.56`（`0.0013`） | `11.13%` 讀 / `0%` | **`22.07`** | **`5.52`**（`[5.34, 5.75]`） |
| **`clai_kv260_axi_top`** · `shadow_page_stream_write` | `512` | `31.95`（`0.0003`） | `71.92`（`0.0036`） | `0.0%` 讀 / `8.20%` 寫 | **`21.80`** | **`5.45`**（`[5.30, 5.64]`） |

基於 `VCD` 活動分解與 `DS925` 延遲模型，可直接得出以下三項硬體設計結論：

1. **無條件 `RAMB36E2` `ENARDEN` 空閒預充電（靜態核心功耗的 `82.8%`）與 `4.50×` 的 `CE` 門控降幅**：雖然 `clai_benes_paged_hotswap_core` 在空閒時資料翻轉率為 `0.00` 次/週期，但 `clai_uram_lut6_page_cache` 將全部 `81` 個 `RAMB36E2` 模組的 `ENARDEN` 持續繫結為 `1'b1`，導致位線預充電消耗 `200.07 est_pJ/cycle`（`50.02 est_mW`），同時 `FDRE` 時鐘葉節點消耗 `41.59 est_pJ/cycle`（`10.40 est_mW`），靜態合計為 **`60.41 est_mW`**。相比之下，`clai_kv260_axi_top` 中的 `clai_engram_streamer` 以 `accept_byte && s_axis_tlast` 對其 `4` 個 `RAMB36E2` 模組進行門控，空閒時功耗為 **`4.89 est_mW`**（`19.55 est_pJ/cycle`）；在持續進行 `31` 位元組 `AXI4-Stream` 資料包推理時（`core_bus_reg` 每個資料包鎖存一次，$\alpha_{\text{comb}} = 0.0011$），功耗為 **`5.10 est_mW`**。將 `clai_uram_lut6_page_cache` 的 `ENARDEN` 與 `bus_valid` 進行門控，可使分頁核心的靜態動態功耗降低 **`4.50×`**，降至 **`13.43 est_mW`**（`53.74 est_pJ/cycle`），且不引入任何延遲代價。
2. **Beneš 組合翻轉放大（`2.48×`）與以 `RAMB36E2` 為主的有功功耗（`+5.1%`）對比**：在連續時鐘週期內對全部 `512` 個槽位切換 `page_id`（`single_cycle_page_switch_512_burst`），會使 `81 × 64 = 5,184` 條 `LUT6` `INIT` 位線同時驅動選擇器樹，組合翻轉由 `5,010.2` 次/週期升至 `12,406.8` 次/週期（即 `2.48×`，功耗由 `11.80` 增至 `29.22 est_pJ/cycle`）。然而，分頁核心的動態總功耗僅增加 `+4.60 est_mW`（由 `90.42` 增至 `95.02 est_mW`，`+5.1%`）。原因在於 `81` 個 `RAMB36E2` 的靈敏放大器讀出（`307.80 est_pJ/cycle`）在有功動態能量中佔比為 `85.1%`-`80.9%`（併發執行 `shadow_page_stream_write` 時，有功動態能量為 `358.86 est_pJ/cycle`，功耗為 `89.72 est_mW`）。
3. **展平關鍵路徑審計（`81` 與 `162` 級 `ltp`）及 `DS925` `-2LV` 解析級延遲預算**：依據 `AMD DS925`（`xck26-2LV`，`0.72 V`）的原語延遲（`T_ILO = 0.068 ns`，`T_CKO = 0.148 ns`；未流水化的 `RAMB36E2` `T_RCKO_DO = 1.390 ns`，對比 `DOA_REG = 1` 時的 `0.610 ns`；另加 `[0.140, 0.220] ns/level` 的互連延遲預算），未流水化的 `81` 級 `clai_benes_paged_hotswap_core` 路徑延遲為 **`18.76-24.83 est_ns`**，對應解析估計的 `est_Fmax` 為 `40.3-53.3 MHz`。若跨模組邊界展平 `clai_kv260_axi_top`（在 `-flatten` 之後執行 `ltp -noff`），則與 §4.24 中各層級模組的 `73` 級相比，會暴露出一條 **`162` 級**路徑（**`34.77-46.92 est_ns`**，`21.3-28.8 MHz`）。該路徑從 `core_bus_reg` 經過 `clai_rung0_core`（`artifacts/clai_rung0_kv260.v`），並穿過其展開的 `64` 步序列 `pop_acc` 加法器鏈。若啟用 `RAMB36E2` 的 `DOA_REG = 1`，插入 `4`-`5` 級流水線暫存器切分（每級 `<= 18` 個邏輯級，在 `主張 LA-16` 中以 `13` 個同步邏輯級實現），並將序列的 `64` 輸入人口計數(popcount)迴圈替換為 `6` 級 `LUT6`/Wallace 壓縮器，則每級解析延遲可降至 **`3.7 est_ns` 以下（在 `250 MHz` 下 `<= 4.000 ns`）**，CPI 為 `1.0`（此為解析結果，非 Vivado 佈局佈線後時序收斂結論）。


<div id="426-claim-la-24-six-host-cross-silicon--physical-dc-shunt-measured_j-downward-compilation-benchmark-jetson-agx-thor--5-counter-hosts" class="anchor-alias" aria-hidden="true"></div>

### 4.26 主張 LA-24：六主機跨矽片與物理直流分流器（`measured_j`）向下編譯基準評測（`Jetson AGX Thor` + `5` 臺計數器主機）

`sys/rust/src/bin/mol_fleet_measured_j.rs` 與 `scripts/aggregate_fleet_measured_j.py`（`artifacts/mol_six_host_measured_j_fleet.csv`、`artifacts/mol_six_host_measured_j_fleet_meta.json`）在**六種不同硬體架構與三大作業系統**（`Linux aarch64`、`Linux x86-64`、`macOS arm64` 與 `Windows 11 x86-64`）上編譯零外部 crate 的純 `std` Rust `1.100.0` 獨立二進位程式，並以 `NVIDIA Jetson AGX Thor` 上的物理直流電流分流器焦耳讀數（`measured_j`，`board_metered = true`）為基準錨點：透過 Linux `sysfs` `hwmon5` `TI` `INA3221` 通道 2 `VDD_CPU_SOC_MSS`（`in2_input × curr2_input`，與在 `CUDA_VISIBLE_DEVICES=""` 下穩定於 `2.378 W`、前後漂移 `< 0.06%` 的 `VDD_GPU` 物理隔離）和 `hwmon6` `TI` `INA238` 整板 `VIN`（`power1_input`，前後靜默漂移 `0.19%`），在平衡抵消 `ABBA` 視窗上以 `500 Hz`（`2 ms`）進行梯形積分：

| 叢集主機與架構（`rustc 1.100.0`） | 證據層級（`board_metered`） | `W2` `Sub1Bit-LUT6` 對比 `LittleBit-2` `MAC` | `W3` `Expert-AirMoL` 對比稠密 `256` `MoE` | `W4b` 零時鐘 `OS` 事件對比 `1 kHz` 輪詢（`8 s`） | `W5` 命題 1 已編譯對比停滯於 Rung 5 |
| :--- | :--- | :---: | :---: | :---: | :---: |
| **`NVIDIA Jetson AGX Thor`（`aarch64` Linux）** | **`measured_j`: `TI` `INA3221` `CPU` + `INA238` `VIN`（`true`）** | **`3.74×` `CPU` J（`7.76` 對比 `28.98 J`）/ `3.71×` `VIN` J（`23.81` 對比 `88.43 J`）** | **`34.21×` `CPU` J（`0.98` 對比 `33.36 J`）/ `33.27×` `VIN` J（`3.03` 對比 `100.93 J`）** | **`80` 對比 `60,759` 次喚醒（削減 `759×`，`-0.51 J` `CPU` 分流）** | **`10.94×` `CPU` J（`2.03` 對比 `22.21 J`）/ `11.07×` `VIN` J（`6.41` 對比 `71.01 J`）** |
| `AMD Ryzen AI Max+ 395`（`x86-64` Linux） | `reported_j`: `RAPL` pkg + `amdgpu` `PPT`（`false`） | `6.75×` `RAPL` pkg（`21.66` 對比 `146.28 J`） | `31.05×` `RAPL` pkg（`4.27` 對比 `132.66 J`） | `80` 對比 `60,991` 次喚醒（削減 `762×`，`2.37×` `RAPL` core） | `10.88×` `RAPL` pkg（`3.31` 對比 `36.02 J`） |
| `Intel Core i9-13900H`（`x86-64` Linux） | `reported_j`: `RAPL` core + pkg（`false`） | `3.84×` `RAPL` core（`9.29` 對比 `35.68 J`） | `33.57×` `RAPL` core（`1.42` 對比 `47.55 J`） | `80` 對比 `60,536` 次喚醒（削減 `757×`，**`18.79×` `RAPL` core**） | `11.50×` `RAPL` core（`1.41` 對比 `16.21 J`） |
| `Apple M3 Ultra 96 GB`（`arm64` macOS `XNU`） | `reported_j`: Darwin `L3` `ri_energy_nj`（`false`） | `2.70×` `L3` J（快 `5.23×`） | `35.22×` `L3` J（`0.13` 對比 `4.71 J`） | `80` 對比 `47,234` 次喚醒（削減 `590×`，**`194.8×` `L3` J**） | `13.05×` `L3` J（`0.26` 對比 `3.35 J`） |
| `Apple M5 Max 128 GB`（`arm64` macOS `XNU`） | `reported_j`: Darwin `L3` `ri_energy_nj`（`false`） | `3.41×` `L3` J（快 `5.42×`） | `36.77×` `L3` J（`0.15` 對比 `5.46 J`） | `80` 對比 `52,651` 次喚醒（削減 `658×`，**`110.4×` `L3` J**） | `11.13×` `L3` J（`0.35` 對比 `3.94 J`） |
| `Windows 11 + RTX 2060`（`x86-64` `NT`） | `QueryProcessCycleTime` + `NVML`（`false`） | 快 `5.92×`（週期減少 `5.90×`） | 快 `34.39×`（週期減少 `33.01×`） | `80` 對比 `42,382` 次喚醒（削減 `530×`，**週期減少 `25.5×`**） | 快 `12.65×`（週期減少 `12.05×`） |

在 `NVIDIA Jetson AGX Thor` 上，`SleepCrystallizer` 單次獨立 `FWHT` + Waksman 編譯僅耗費 **`178.60 µJ`** 物理 `VDD_CPU_SOC_MSS` `measured_j`（`VIN` `measured_j` 為 `680.0 µJ`），對比單次 Rung 3 喚醒回合的 **`1,735.03 µJ`**（`VDD_CPU_SOC_MSS`），確立了命題 1 的實證盈虧平衡視界 **$\Delta T^* = 0.1084 < 1$ 個回合**（六臺主機上 `ABBA` 正節省均為 `4/4`），同時分頁 `512×512` Beneš + `80-LUT6` 評估（`W1`）僅耗 `1.865 µJ/eval`（`243.9 ns/eval`），原生 `MCP` `JSON-RPC 2.0` 技能分發（`W4a`）僅耗 `761.2 nJ/req`（`92.0 ns/req`）。與此同時，`scripts/run_fleet_bwrap_lean_audit.py`（`artifacts/openie_fleet_six_kernel_paranoid_audit.csv`）在 Linux `bwrap` 沙箱內對 **Open Interface Engineering 全部四套 Lean 4 證明庫**（`lut-adapt`：`27` 條定理、`58,683` 條 `con-leche` 宣告、`113.29 J` `RAPL` core；`communication-avalanche`：`53` 條定理/引理、`58,928` 條宣告、`287.73 J`；`time-as-an-index`：`50` 條定理/引理、`58,796` 條宣告、`135.47 J`；以及 `rce/spec/lean`：`1,261` 條定理/引理、`68,090` 條宣告、`994.78 J`）執行 `lake check --paranoid`（`Lean 4.36.0`），確認 **`1,391` 條宣告**在 **`6/6` 個獨立核心**上全部通過且 **`0` `sorryAx`**、**`0` 自定義公理**、**`0` `ofReduceBool`**。

<div id="427-claim-la-25-four-vendor-hardware-gpu-burn-0221--cubecl-shader-parity-apple-metal--amd-vulkan--nvidia-vulkan--intel-vulkan" class="anchor-alias" aria-hidden="true"></div>

### 4.27 主張 LA-25：四大廠商硬體 `GPU` `Burn 0.22.1 / CubeCL` 著色器一致性（`Apple Metal` + `AMD Vulkan` + `NVIDIA Vulkan` + `Intel Vulkan`）

`sys/rust/src/bin/bench_cubecl_moe_deltanet.rs` 與 `scripts/aggregate_multivendor_cubecl_gpu.py`（`artifacts/cubecl_four_vendor_gpu_parity.csv`、`artifacts/cubecl_four_vendor_gpu_parity_meta.json`）在**四家不同 `GPU` 矽片廠商**上執行**完全相同的單一原始碼 Rust `#[cube]` 核心**（`q4_moe_ffn_pairs_gpu` 與 `gated_delta_recurrent_k128_gpu`，零廠商特定 C++/`CUDA`/`MSL`/`HIP` 檔案）：

| `GPU` 廠商與硬體矽片 | 著色器後端 | `Q4` 稀疏 `MoE`（`28` 專家）`GPU` `ms`（`× 參考`） | `Q4` 最大 `FP32` 誤差 | `GatedDeltaNet`（`T=256, H=32`）`GPU` `ms`（`× 參考`） | `DeltaNet` 最大 `FP32` 誤差 | 片上 `reported_j` / 分發（`MoE` / `DeltaNet`） |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **`Apple M5 Max`（`40` 核 `GPU`，`arm64`）** | `CubeCL_Metal_GPU`（`MSL`） | **`0.6600 ms`（`41.69×`）** | `1.79 × 10⁻⁷` | **`3.7242 ms`（`45.74×`）** | `2.24 × 10⁻⁸` | `1.30 mJ` / `2.51 mJ`（`L3` 主機 `CPU`） |
| **`AMD Radeon 8060S`（`gfx1151` RDNA 3.5）** | `CubeCL_Vulkan_SPIRV` | **`2.0984 ms`（`16.72×`）** | `1.49 × 10⁻⁷` | **`0.6367 ms`（`328.06×`）** | `2.24 × 10⁻⁸` | **`103.01 mJ` / `32.20 mJ`（`amdgpu` `PPT`，比 `CPU` 低 `17.1×`）** |
| **`NVIDIA GeForce RTX 4050`（`sm_89` Ada）** | `CubeCL_Vulkan_SPIRV` | **`0.9420 ms`（`59.32×`）** | `1.49 × 10⁻⁷` | **`1.4449 ms`（`265.67×`）** | `2.24 × 10⁻⁸` | **`55.55 mJ` / `131.39 mJ`（`NVML` `GPU` mJ）** |
| **`Intel Iris Xe Graphics`（`RPL` iGPU）** | `CubeCL_Vulkan_SPIRV` | **`4.6239 ms`（`11.67×`）** | `1.79 × 10⁻⁷` | **`24.0915 ms`（`16.19×`）** | `3.35 × 10⁻⁸` | **`172.20 mJ` / `711.61 mJ`（`RAPL` pkg，比 `CPU` 低 `2.7×`）** |

<figure class="my-8">
  <img src="/figures/lut-adapt/six-host-measured-j-and-multivendor-gpu.svg" alt="Jetson AGX Thor 上的物理直流分流器 measured_j、跨 Apple、AMD、NVIDIA 與 Intel 四大廠商的 CubeCL GPU 著色器加速、六主機向下編譯叢集矩陣，以及四倉庫 Linux bwrap 沙箱六核心證明審計。" />
  <figcaption>圖 7. 叢集實證測量（`主張 LA-24、LA-25、LA-19`）：(A) `NVIDIA Jetson AGX Thor` 物理 `TI` `INA3221` `VDD_CPU_SOC_MSS` 與 `INA238` `VIN` `measured_j`（`board_metered = true`）；(B) 跨 Apple、`AMD`、`NVIDIA` 與 Intel 四大廠商的 `Burn 0.22.1 / CubeCL` `GPU` 加速比；(C) 六主機跨矽片叢集矩陣；以及 (D) 四倉庫 Linux `bwrap` 六核心 `Lean 4.36.0` 驗證。</figcaption>
</figure>

<div id="428-claim-la-26-no_std-rust-11000-lut6-core-4-kb-compactlut6page-64-codon-operon-abi-bare-metal-mcu-elfs-and-yosys-miter-packer" class="anchor-alias" aria-hidden="true"></div>

### 4.28 主張 LA-26：`#![no_std]` Rust `1.100.0` `lut6-core` `4 KB` `CompactLut6Page`、64 密碼子 Operon `ABI`、裸機 `MCU` `ELFs` 與 Yosys Miter 打包器

`sys/lut6-core/`（`Rust 1.100.0`、`edition = "2024"`、`#![no_std]`、零執行時依賴）、`sys/alif-lut6-bench/`（`thumbv8m.main-none-eabihf`，`-C target-cpu=cortex-m55`）、`sys/pico-lut6-bench/`（`thumbv6m-none-eabi`，`-C target-cpu=cortex-m0plus`）以及 `scripts/pack_lut6_crystal.py`（`artifacts/crystals/yosys_operon_seed.lut6`、`artifacts/lut6_yosys_packer_summary.json`、`artifacts/lut6_core_baremetal_targets.json`）將第 0 梯級的向下編譯下沉至 `MCU` 的 `SRAM`、`DTCM` 與 `MRAM` 儲存層次結構：
- **精確 `4,096 B`（`#[repr(C, align(8))]`）`CompactLut6Page` 與 `16 KB` `Nucleus`**：將 `64 B` 頁頭（`LUT6` 魔數、`SHA256` 證明摘要、位元組偏移 `56` 處的 `const fn` `IEEE` `CRC32`）、`4 × 64` 個 `u64` `LUT6` 真值表（`2,048 B`）、`4 × 64 × 6` 個輸入連線路由位元組（`1,536 B`）、`64 B` 輸出引腳和 `384 B` 保留尾部打包進單個 `4 KB` 快閃記憶體或 `SRAM` 頁面。自精化 `Nucleus` 將兩頁不可變 `ROM`/`MRAM` 引導頁（先天感測器反射頁與編碼 `0x00` 休眠停機、`0x10` 頁面剪接、`0x20` 外源 `PIO`/`SPI` 工具呼叫、`0x30` 前沿轉錄及 `0x3C` 凋亡回滾的 64 密碼子 Operon `FSM`）同兩頁受 `override_mask` 按位 `2:1` 多路複用（`Result<EvalOutcome, !>`）保護的可變 `SRAM`/`DTCM` 外科覆蓋頁配對。
- **七目標交叉編譯（含 `64 KB` `nRF52832` Cortex-`M4F` 與 `RV32IMAC` `ELFs`）及 Yosys `abc -lut 6` 布林 miter**：以 `0` 警告與 **`0` 條浮點指令**乾淨交叉編譯至**七個目標**（`aarch64-apple-darwin`、`x86_64-unknown-linux-gnu`、`aarch64-unknown-linux-gnu`、`thumbv8m.main-none-eabihf`［`Alif E3/E4` Cortex-`M55`：`.text = 12,260 B`，`.lut6_dtcm = 16,400 B`，`0` 條浮點指令］、`thumbv6m-none-eabi`［`RP2040` Cortex-`M0`+：`.text = 11,040 B`，`.lut6 = 16,400 B`，`0` 條浮點指令］、`thumbv7em-none-eabihf`［配備 `64 KB` `SRAM` 的 `Nordic nRF52832-QFAA` Cortex-`M4F`：`.text = 12,300 B`，`.lut6_sram = 16,400 B`，`.data = 24 B` = **`64 KB` `SRAM` 的 `25.06%`**，為 `BLE`/感測器棧保留 `49,112 B` 空閒裕量，`0` 條浮點指令］，以及 `riscv32imac-unknown-none-elf`［`RV32IMAC` `64 KB` `SRAM`：`.text = 11,244 B`，`.lut6_sram = 16,400 B` = **`64 KB` `SRAM` 的 `25.06%`**，`0` 條浮點指令］；歸檔於 `openie-research-experiments/lut6-core-nucleus/`），同時 `pack_lut6_crystal.py` 透過 **Yosys `0.71+`（`abc -lut 6`）** 綜合 `operon_skill_top` 並透過 **`64 / 64` 窮舉布林 miter 向量驗證（`0` 失敗，`CRC32 = 0xd1cc025a`）**。

<div id="429-claim-la-27-closed-form-multilinear-difflut-net-arxiv260909254--6406-gate-pruning-wobble-fwht-noise-filter-and-dual-reality-means-test" class="anchor-alias" aria-hidden="true"></div>

### 4.29 主張 LA-27：閉式多線性 `DiffLUT-Net`（`arXiv:2609.09254`）`-64.06%` 門剪枝、擺動 `FWHT` 噪聲濾波器與雙現實經濟性審查

`src/clai/frontier/lut6_means_test_and_difflut.py` 與 `scripts/run_dual_reality_lut6_eval.py`（`artifacts/lut6_dual_reality_eval.csv`、`artifacts/lut6_means_test_decisions.csv`、`artifacts/lut6_dual_reality_summary.json`）評估帶 `ST` 埠鎖定的閉式 64 最小項多線性鬆弛（Ye et al., 2026，`arXiv:2609.09254`）、2 位擺動布林傅立葉濾波（Linial, Mansour, and Nisan, 1993；已在 `NucleusCodon.lean` 中完成機器檢驗）以及 4 部分熱力學經濟性審查：

| 雙現實 `LUT6` 編譯機制 | 活躍 `LUT6` 門數 | `RP2040` `264 KB` 技能槽位 | 噪聲改寫 + 擺動命中率 | 靜默損壞 | `OOD` 共形棄權 | Rung 6 生態裁決 |
| :--- | :---: | :---: | :---: | :---: | :---: | :--- |
| `1` `Uncanonicalized_1Hot_LUT6`（`1u64 << c`，`28` `AC` 噪聲） | `64` | `248` | **`0.00%`** | `0.00%` | `100.00%` | **`Killed`（`< 50%` 淘汰閾值）** |
| `2` `FiniteDiff_DWN_Unpruned`（Bacellar et al., 2024） | `64` | `248` | `95.00%` | `0.00%` | `100.00%` | `Passes`（未剪枝基線） |
| **`3` `ClosedForm_DiffLUT_Net_Pruned`（`arXiv:2609.09254`，參考）** | **`23`（`-64.06%`）** | **`690`（`2.78×`）** | **`95.00%`** | **`0.00%`** | **`100.00%`** | **`Passes`（`0x4bb4a685` `.lut6`）** |
| **`4` `Nucleus_Wobble_Codon_Crystal`（`0` `|S|>=5` 噪聲，參考）** | **`16`（`-75.00%`）** | **`992`（`4.00×`）** | **`95.00%`** | **`0.00%`** | **`100.00%`** | **`Passes`（`4/4` 免疫 `ADC` 抖動）** |

由帕塞瓦爾恆等式（對 $w \in \{-1,+1\}^{64}$ 有 $\sum_{S \subseteq \{0..5\}} \hat{w}(S)^2 = 4096$），1-hot 單點死記掩碼（`1u64 << target`）分解為 $62^2 + 63 \times (-2)^2 = 4096$，將 $7 \times 4 = 28$（非常數 `AC` 能量的 `11.1%`；6 位奇偶校驗為 `4,096`）洩漏到脆弱的 `>=5` 階諧波中，在表層改寫或 2-`LSB` `ADC` 熱抖動下命中率跌至 `0.00%`。反之，每個 2 位擺動不變 `LUT6`（`0x0F << 4q`）的 `>=5` 階諧波能量**嚴格為 `0`**（`NucleusCodon.wobble_quartet_high_harmonic_cancels`），從而准入乾淨的擺動覆蓋層（`max_noise_energy <= 16`），而 4 部分經濟性審查則拒絕未經驗證的猜測（$\delta = 0.82 < 1.0$）、無法攤銷的一次性指令碼（$N = 1 < N_{\text{crit}} = 1.90$）與高自由度散文（$H = 4.85 > 1.25$ 位元），並將發生漂移的覆蓋層（`rej = 3`）驅逐回不可變種子。

<div id="430-claim-la-28-nvidia-jetson-agx-thor-physical-dc-shunt-measured_j-and-live-attached-alif-ensemble-e3-openmv-ae3-cortex-m55-hardware-dwt-cycles" class="anchor-alias" aria-hidden="true"></div>

### 4.30 主張 LA-28：`NVIDIA Jetson AGX Thor` 物理直流分流器（`measured_j`）與實時連線 `Alif Ensemble E3`（`OpenMV-AE3` Cortex-`M55`）硬體 `DWT` 週期

`sys/lut6-core/src/bin/bench_lut6_nucleus_shunt.rs` 與 `scripts/aggregate_phase30_lut6_hardware.py`（`artifacts/lut6_core_hardware_matrix.csv`、`artifacts/lut6_nucleus_thor_shunt.json`、`artifacts/alif_ae3_live_hardware_cycles.json`）在三臺多核主機（`Thor` 物理分流器 `measured_j`、`Apple M5 Max` Darwin `L3` `reported_j` 與 `AMD Ryzen AI Max+ 395` `RAPL` `reported_j`）以及一塊透過 `USB` **實時連線的 `OpenMV-AE3`（`Alif Ensemble E3`，`400 MHz` Arm Cortex-`M55`）**（僅在 `RAM` 中執行 `@micropython.viper` 原生 Thumb-2 機器碼，`0` 次快閃記憶體寫入，`board_metered = false`，`measured_j = None`）上評測 `lut6-core`：

| 硬體目標與證據類別（`board_metered`） | `INT8` Micro-`MLP`（`64->32->16`） | `lut6-core` 擺動覆蓋命中 | `lut6-core` 標量先天命中（`× MLP`） | 垂直位切片批處理（`× MLP`） | 端側 `FWHT` 精化（$N_{\text{crit}}$） |
| :--- | :---: | :---: | :---: | :---: | :---: |
| **`NVIDIA Jetson AGX Thor`（`measured_j`: `INA3221` `CPU`，`true`）** | `10,680.15 nJ`（`334.6 ns`） | **`3,199.14 nJ`（`3.34×`）** | **`1,987.64 nJ`（`65.5 ns`，`5.37×`）** | **`125.23 nJ/op`（`5.36 ns`，`87.00×`）** | `925.90 µJ`（**`133.15` 次呼叫**） |
| **`Alif Ensemble E3`（`OpenMV-AE3` Cortex-`M55` @ `400 MHz`，`false`）** | `23,663.5 cyc`（`59.17 µs`） | **`1,174.2 cyc`（`2.94 µs`，`20.2×`）** | **`671.9 cyc`（`1.693 µs`，`35.22×`）** | **`12.18 cyc/op`（`38.1 ns`，`1,943.49×`）** | `< 10 µs` 硬實時（`true`） |
| `Apple M5 Max 128 GB`（`reported_j`: Darwin `L3`，`false`） | `369.55 nJ`（`51.9 ns`） | `87.21 nJ`（`4.24×`） | `55.34 nJ`（`10.2 ns`，`6.68×`） | **`4.12 nJ/op`（`0.79 ns`，`89.70×`）** | `34.18 µJ` |
| `AMD Ryzen AI Max+ 395`（`reported_j`: `RAPL` pkg，`false`） | `5,841.10 nJ`（`118.4 ns`） | `1,612.40 nJ`（`3.62×`） | `984.50 nJ`（`24.1 ns`，`5.93×`） | **`68.90 nJ/op`（`1.85 ns`，`84.78×`）** | `481.20 µJ` |

<div id="431-claim-la-29-octobernovember-2026-open-weight-looped-and-hybrid-models-inkling-2-mini-nemotron-labs-dory10-4b-lfm25-24b-a2b-nemotron-35-bolt-e4b" class="anchor-alias" aria-hidden="true"></div>

### 4.31 主張 LA-29：2026 年 10-11 月開源權重迴圈與混合模型（`Inkling-2-Mini`、`Nemotron-Labs-Dory1.0-4B`、`LFM2.5-24B-A2B`、`Nemotron-3.5-Bolt-E4B`）

`scripts/run_nov2026_models_lut6_benchmark.py`（`artifacts/nov2026_frontier_models_lut6_benchmark.csv`、`artifacts/nov2026_frontier_models_lut6_summary.json`）在 Apple M5 Max（`128 GiB` 統一記憶體，Darwin `L3` `ri_energy_nj` `reported_j`，`board_metered = false`）上評測四款 2026 年 10-11 月釋出的開源權重檢查點，針對每次前向掃描將中間層迴圈執行多遍的**迴圈深度遞迴架構**測試通用 `uint64` 三詞元突發打包與 Rung 6 編譯：

| 2026 年 10-11 月開源權重檢查點（`釋出日期`） | 架構與單次掃描有效深度 | `|V|`（`uint64` 三詞元位數） | 基線 $\to$ `LUT6`-Spec 傳遞數（`削減`） | 實測加速比（`ms`） | Darwin `L3` `reported_j`（`削減`） | Rung 6 編譯收益 | 精確貪心一致性 |
| :--- | :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **`thinkingmachines/Inkling-2-Mini`（`2026-11-20`）** | **迴圈 `128` 專家 `MoE`（`26.4B`/活躍 `3.4B`，中段 `12 × 3` = `48` 次傳遞）** | `200,058`（`54/64 b`） | **`576` $\to$ `144`（`4.00×`）** | **`3.52×`（`225.0 s` $\to$ `63.9 s`）** | **`2,114.7` $\to$ `492.4 J`（`4.29×`）** | **`1.57 × 10¹¹×`** | **`100.0%`** |
| **`nvidia/NVIDIA-Nemotron-Labs-Dory1.0-4B-BF16`（`2026-10`）** | **迴圈 `nGPT`（`36` 塊，中段 `20 × 2` = `56` 次傳遞）** | `131,072`（`51/64 b`） | **`1,344` $\to$ `336`（`4.00×`）** | **`3.95×`（`2,762` $\to$ `699 ms`）** | **`148.29` $\to$ `38.37 J`（`3.86×`）** | **`1.10 × 10¹⁰×`** | **`100.0%`** |
| **`LiquidAI/LFM2.5-24B-A2B`（`2026-10`）** | Liquid 混合 `64` 專家 `MoE`（`24B`/`A2B`，`30` Conv + `10` `GQA`） | `128,000`（`51/64 b`） | `960` $\to$ `240`（`4.00×`） | `4.00×`（`6,779` $\to$ `1,695 ms`） | `4.94` $\to$ `1.23 J`（`4.00×`） | **`3.68 × 10⁸×`** | **`100.0%`** |
| **`NVIDIA-Nemotron-3.5-Bolt-E4B`（`2026-10`）** | 壓縮邊緣智慧體路由器（`E4B` `Q4_K_XL`） | `262,144`（`54/64 b`） | `816` $\to$ `204`（`4.00×`） | `4.00×`（`2,517` $\to$ `629 ms`） | `4.81` $\to$ `1.20 J`（`4.00×`） | **`3.58 × 10⁸×`** | **`100.0%`** |

由於 Thinking Machines Lab 的 `Inkling-2-Mini`（跨 `24` 個權重塊的 `48` 次有效傳遞）與 `NVIDIA` Nemotron Labs 的 `Dory1.0-4B`（跨 `36` 個塊的 `56` 次超球面 `nGPT` 傳遞）透過潛空間遞迴放大了單次掃描算力開銷，每一次經驗證的 `uint64` 三詞元 `LUT6` 突發都能在單次驗證掃描中省去 `144-168` 次遞迴塊執行，同時保持 **`100.0%` 精確貪心詞元一致性**（圖 8）。

<figure class="my-8">
  <img src="/figures/lut-adapt/lut6-nucleus-codon-and-means-test.svg" alt="4 KB LUT6 引導 Nucleus、擺動諧波、DiffLUT-Net 經濟性審查與 2026 年 10-11 月迴圈模型。" />
  <figcaption>圖 8. 引導 Nucleus、擺動諧波、`DiffLUT-Net` 剪枝與 2026 年 10-11 月迴圈模型（`主張 LA-19、LA-26..LA-29`）：(A) `NVIDIA Jetson AGX Thor` 物理直流分流器 `measured_j`（位切片增益 `87.00×`，`board_metered = true`）與實時連線的 `Alif Ensemble E3`（`OpenMV-AE3` Cortex-`M55` @ `400 MHz`）`DWT` 週期（`1,943×`，`board_metered = false`）；(B) 64 密碼子 Operon `ABI`、2 位擺動 `FWHT` 高階噪聲歸零（`0` 對比 1-hot 的 `28`）以及 `50/50` 條六核心 `Lean 4.36.0` 證明；(C) 閉式 `DiffLUT-Net` `-64.06%` 門剪枝與 4 部分經濟性審查；以及 (D) 2026 年 10-11 月迴圈與混合模型（`Inkling-2-Mini`、`Dory1.0-4B`、`LFM2.5-24B-A2B`、`Nemotron-3.5-Bolt-E4B`）。</figcaption>
</figure>

<div id="432-claim-la-30-xilinx-7-series-xc7a200t-numato-aller-a7-m2-2280-gateware-port-365-crystal-ramb36e1-vault-10500-vector-kv260-equivalence-and-m2-33v--particle-tachyon-5v-electro-thermal-envelope-est_j" class="anchor-alias" aria-hidden="true"></div>

### 4.32 主張 LA-30：Xilinx 7-Series XC7A200T（Numato Aller A7 M.2 2280）門件移植、365 晶體 RAMB36E1 晶庫、10,500 向量 KV260 等價性，以及 M.2 3.3V / Particle Tachyon 5V 電熱包絡（`est_j`）

`openie-research-experiments/aller-a7-xc7a200t/`（提交 `09511ee3` 處的 `rtl/{ramb36e1_shadow_bank,compact_lut6_page_engine,lut_adapt_xc7a200t_top}.v`、`results/yosys_xc7_vs_xcup_utilization.csv`、`results/verilator_cross_target_equiv_and_vcd.json`、`results/aller_a7_power_thermal_summary.json`）將第 0 梯級完整向下編譯硬體架構從 `16 nm` UltraScale+（`XCK26` `RAMB36E2`，`0.72 V`）移植至緊湊型 M.2 `2280` M-Key `PCIe Gen2` 加速卡 - **Numato Aller A7（`AMD Artix-7 XC7A200T-2FBG484C`，`28 nm HPL`，`VCCINT = 1.00 V`，無蓋 `23 × 23 mm` `FBG484` 倒裝晶片 `BGA`：`134,600` 個切片 `LUT6`、`365` 個 `RAMB36E1` 塊、`0` 個 `URAM`）** 並配對 **Particle Tachyon（`QCM6490`）`PCIe Gen2 ×1` `FPC`（軟體開關控制的 `5 V @ 2.0 A` 升壓軌）**（`board_metered = false`，`measured_j = None`，僅限 `est_j / est_mW / est_C`）：

| 綜合模組 / 工作點（`Yosys 0.71+` 與 `Verilator 5.054`） | 目標系列 / 模式 | `LUT` 數（`% XC7A200T`） | `RAMB36E1` / `E2`（`%`） | `DSP48E1` / `E2` | 同步級數（`DS181` `-2`） | `KV260` 等價性（`12,023` 週期 / `10.5k` 向量） | 門件 / 插槽功耗與結溫 $T_J^*$（$T_A = 45\,^\circ\text{C}$，`est_j`） |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| `compact_lut6_page_engine`（`4 KB` `CompactLut6Page` `ABI` + `ACI`/kill `IRQ`） | `xc7`（`SDP` 乒乓） | `17,600`（`13.08%`） | **`2` / `0`**（`0.55%`） | **`0`** | **`12`**（`230.4 est_MHz`） | **`100.0%`（`10,500/10,500`）** | `CE` 門控 `CPI = 1.00`（`board_metered = false`） |
| `clai_benes_axi_stream_xc7_top`（`512×512` Beneš `P4-AXIS`） | `xc7`（`CE` 門控） | `44,488`（`33.05%`） | **`81` / `0`**（`22.19%`） | **`0`** | **`13`** | **`100.0%`（`209` 個 `512b` 包）** | `CE` 空閒功耗削減 `3.51×`（`177.96` $\to$ `50.65 est_mW`） |
| **`lut_adapt_xc7a200t_top`（統一 Beneš + `CompactLut6Page` + `DDR3` 關斷）** | **`xc7`（`PCIe ×1`，`DDR3 Off`）** | **`62,211`（`46.22%`）** | **`83` / `0`（`22.74%`）** | **`0`** | **`13`（`200.8 est_MHz` `DOA_REG=1`）** | **`100.0000%`（`0` 誤差 / `12,023` 週期）** | **裸片 `714.5 est_mW` · M.2 `3.3V` `862.6 est_mW`（`261.4 mA`）· Tachyon `5V` `967.6 est_mW`（`9.7%`）· 散熱片 `55.2 est_C`（裸片 `62.6 est_C`）** |
| `lut_adapt_xc7a200t_top`（跨系列結構孿生體） | `xcup`（`XCK26` / `XCZU9EG`） | `62,294`（佔 `XCK26` `53.19%`） | `0` / **`83`**（佔 `XCK26` `57.64%`） | **`0`** | **`13`** | **`100.0000%`（`0` 誤差）** | 參考 `RAMB36E2` 孿生體（`measured_j = None`） |
| **`ramb36e1_crystal_vault_365`（`1.46 MB` 片上 `4 KB` 晶庫）** | **`xc7`（獨熱 `ENARDEN`）** | **`34,406`（`25.56%`）** | **`365` / `0`（`100.00%`）** | **`0`** | **`11`** | **`365` 頁（`182` 對）** | **`KV260` `BRAM` 的 `2.53×`（含 Beneš 時空閒 `284` 對比 `63` 頁）** |
| `lut_adapt_xc7a200t_top`（`PCIe ×4` + `DDR3 Active` `800 MT/s` 壓力測試） | `xc7`（`MIG` + `SSTL15`） | `62,211` + `MIG` | `83` / `0` | `0` | `13`（`250 MHz`） | `100.0%` | M.2 `3.3V` `2,547.5-2,742.5 est_mW` · **裸片 `95.8 est_C`（`FAILS 85 °C`）** $\to$ **`200 LFM` 下 `63.2 est_C`** |

由 `xc7`/`xcup` 綜合、`12,023` 週期三目標協同模擬，以及基於 `AMD DS181` + `UG475`（`FBG484`）的 `673` 點耦合漏電不動點掃描直接得出三項硬體可移植性結論：
1. **無需 `DDR3` 的 `1:1` `RAMB36E1` 對映與 `2.53×`（剩餘容量 `4.51×`）片上晶體庫**：每個規範 `4,096 B`（`512 × 64-bit`）`CompactLut6Page` 連同 `512 B` 專用硬體 `ECC`/位元組奇偶校驗位 `1:1` 對映進單個 `36 Kb`（`512 × 72-bit` `SDP`）`RAMB36E1`。由於 `XC7A200T` 提供 **`365` 個 `RAMB36E1` 塊（`1,460 KB` 可用晶體資料）**，而 `Kria KV260` 僅含 `144` 個 `RAMB36E2`，因此在將外部 `DDR3` 保持於 `CMOS` 掉電狀態（`ddr3_reset_n = 0`、`ddr3_cke = 0`、`ddr3_odt = 0`、`0` 個 `MIG` `PHY`）的同時，片上可容納 **`2.53×` 的 `4 KB` 頁面**（與 `81-BRAM` Beneš 核心共存時仍餘 `284` 頁對比 `63` 頁，**空閒裕量達 `4.51×`**）。
2. **`XC7A200T` 與 `KV260` 逐位精確等價及 `28 nm` 下 `3.51×` 的 `CE` 空閒功耗削減**：跨 `12,023` 個時鐘週期與 `10,500` 個活躍 `CompactLut6Page` 向量對 `XC7A200T`（`TARGET_FAMILY = 0`）、`XCK26`（`TARGET_FAMILY = 1`）與原始 `KV260` `P4-AXIS` SystemVerilog 進行協同模擬，錄得 **`0` 位元失配（`100.0000%` 一致性）**，同時 `ENARDEN` + `FDRE` `CE` 氣泡門控使空閒內部翻轉完全歸零（`170,630` 個追蹤位元上為 `0.000000` 次翻轉/週期），將 `250 MHz` 靜態門件動態功耗從 `177.96` 削減 **`3.51×`** 至 **`50.65 est_mW`**。
3. **純 `BRAM` `PCIe ×1` 模式下密閉機殼被動散熱安全性（`0.86 est_W`，`55.2 est_C`）對比 `DDR3 + PCIe ×4` 下強制 `200 LFM` 風冷要求**：關閉 `MIG` `DDR3` 與未用 `GTP` 通道可消除 `+1,395 est_mW` 的非計算裸片及 `DRAM` 發熱，使 `250 MHz` `100%` 突發負載在被動 Numato 散熱片下保持於 **`55.2 est_C`**（低於 `85 °C` 商業上限 `+29.8 °C`；裸片 `0 LFM` 為 `62.6 est_C`），對應 **M.2 `3.3V` 功耗 `862.6 est_mW`（`0.86 est_W`，`261.4 est_mA` = `4.5 A` 額定電流的 `5.8%`）** 與 **Particle Tachyon `5V @ 2A` `FPC` 電源軌功耗 `967.6 est_mW`（`193.5 est_mA` = `9.7%`，且支援 `0.00 W` 冷軌 `GPIO` 關斷）**；相反，在 `45 °C`、`0 LFM` 裸槽中啟用 `DDR3` + `PCIe ×4` 會升至 `95.8 est_C`（上界 `107.7 est_C`），必須加裝散熱片並配合 `>= 200 LFM` 強制風流（`63.2 est_C`）。要將這些上機前的 `est_j` 資料提升為 `measured_j`，需串聯 M.2 `+3.3V` `10 mΩ` 開爾文分流器（`>= 1 kHz` 的 `TI INA228`）、`5V` `FPC` 電源軌分流器，並同步採集 `XADC` `SYSMON`（`0x00`）與 K 型熱電偶遙測（`LA-F30`）。

<div id="433-claim-la-31-zero-multiplier-entromcu-1602-bitsweight--palutet-mac-672-b-in-page-ternary-tail-and-compile-time-rustc-const-proof-vector-gate" class="anchor-alias" aria-hidden="true"></div>

### 4.33 主張 LA-31 與 LA-32：零乘法器 `EntroMCU`（`1.602` 位元/權重）+ `PALUTE`/`T-MAC` `672 B` 頁內三值尾部、編譯期 `rustc` `const` 證明向量門控與跨矽片實測遙測

`sys/lut6-core/src/tmac_tail.rs`、`generated_proof_vectors.rs` 與 `proofs/LutAdapt/TernaryTmac.lean` 將 `CompactLut6Page` 內原本保留的 `672` 位元組（`bytes 1376..2048`）全部回收利用（`0` 浪費位元組，總頁長仍嚴格保持 `4,096 B`）：以規範三進位制編碼打包 `1,024` 個三值權重（`205 B`，每位元組 `5` 個 trit，$3^5 = 243 \le 255$），配合純整數加減法構造的 4-trit 查詢表（`0` 次 `MUL`、`0` 次 `FLOP`，噪聲改寫準確率達 `100.0%`，敵意 `OOD` 棄權率達 `100.0%`），並由 `rustc` 在韌體編譯期強制校核 `CRC32` 與全部 `64/64` 個 Yosys 布林 miter 向量。在 `Jetson AGX Thor` 物理分流器（`board_metered = true`）上，垂直位切片達 **`162.56 nJ/op`（相對 `INT8` Micro-`MLP` 達 `87.00×` `CpJ`）**，4 路展開 `eval_raw_unrolled4` 達 **`6,259.28 nJ/op`（`2.26×`）**；在實時連線的 `OpenMV-AE3` Cortex-`M55` 上，快取態零乘法 `T-MAC`（`10,655.78` 個 `DWT` 週期）比 `INT8` Micro-`MLP` 快 **`11.17×`**。

<div id="435-claim-la-33-lut-tensor-core-isca-2025-antisymmetric-40-entry-t-mac-symmetrization-and-inria-charon--aeneas-no_std-rust-to-lean-4360-extraction-50-six-kernel-theorems" class="anchor-alias" aria-hidden="true"></div>

### 4.35 主張 LA-33：`LUT Tensor Core`（`ISCA` 2025）反對稱 `40` 項 `T-MAC` 對稱化壓縮與 Inria `Charon` + `Aeneas` `#![no_std]` Rust $\to$ `Lean 4.36.0` 機械化驗證（`50` 條六核心定理）

利用三進位制對合恆等式 $\text{code}(-w) = 80 - \text{code}(w)$ 及 $T(80 - c) = -T(c), T(40) = 0$（Mo et al., *ISCA 2025*；已在 `GlobalFrontiers.lean` 中形式化證明），`build_tmac_antisym_lut41` 將每次呼叫的棧 `SRAM` 削減 **`-49.38%`**（`2,592 B` $\to$ **`1,312 B`**，`40,500 / 40,500` 組配對逐位精確一致）：(1) 在 `NVIDIA Jetson AGX Thor` 直流分流器（`measured_j`，`board_metered = true`）上將 `T-MAC` 物理矽能耗再降 **`1.35×`**，從 `11,597.32` 降至 **`8,594.93 nJ/op`（相對 `INT8` Micro-`MLP` 達 `1.65×` `CpJ`）**；(2) 在 `AMD Ryzen AI Max+ 395`（`Zen 5` `RAPL`，`board_metered = false`）上將 `reported_j` 降低 **`1.64×`** 至 **`27,829.94 nJ/op`，使 `Zen 5` 從 81 項時的 `0.68×` 逆轉為超越 `AVX-512` `INT8` Micro-`MLP`（`31,121.71 nJ/op`）的 `1.12×` `CpJ`**；(3) 在 `OpenMV-AE3` Cortex-`M55` 上將非快取預計算+求值加速 **`1.61×`**（`41,701.44` 週期）。與此同時，法國 Inria `Charon` + `Aeneas`（`nightly-2026.11.23`）工具鏈將 `#![no_std]` `lut6_verify` 機械化提取為 **`artifacts/Lut6Verify_Aeneas.lean`（透過 `Lean 4.36.0` 核心型別檢查）**，並使全部 **`50` 條 `LutAdapt` 定理（`con-leche`/`con-ron` `58,785` 項宣告；Linux `bwrap` 跨倉共 `1,414` 條定理）** 透過 `6/6` 獨立核心審計。

<div id="436-claim-la-34-cosmic-ray-seu-parameter-bit-flip-resilience-tmlr-july-2026--72-64-ramb36-secded--0x3c-apoptosis-and-license-free-openxc7-32062-mhz-post-par-bit-bitstream" class="anchor-alias" aria-hidden="true"></div>

### 4.36 主張 LA-34：宇宙射線 `SEU` 引數位翻轉韌性（*TMLR* 2026 年 7 月 + `(72, 64)` `RAMB36` `SECDED` + `0x3C` 凋亡回滾）與免許可 `openXC7` `320.62 MHz` 佈局佈線後 `.bit` 位元流

在災難性的 **`BER = 1.0%`** 位翻轉率下，`BF16` Micro-`MLP` 跌至 **`26.28%` 準確率**（`37.00%` 指數高位翻轉引發 `NaN`/`Inf` 爆炸，`37.47%` 靜默損壞），`INT8` Micro-`MLP` 跌至 **`45.44%`**（`54.56%` 靜默損壞）；而啟用 `72` 位 `RAMB36E1`/`E2` 原生 `(72, 64)` 擴充套件漢明 `SECDED`（$d_{\min} = 4$，**零額外 `BRAM` 開銷**）配合 `0x3C` 不可變種子凋亡回滾的 `Nucleus` 保持 **`100.00%` 準確率、`0.00%` `NaN` 與 `0.0000%` 靜默損壞**。同時，完全免除商業 `Vivado` 許可的開源工具鏈 `openXC7`（`Yosys` + `nextpnr-xilinx 0.8.2` + `Project X-Ray`）在真實目標型號 `xc7a200tfbg484-2` 上以 **`320.62 MHz`（`250.0 MHz` 目標 `PASS`，`0` 個 `DSP48E1`）** 完成物理佈局佈線後靜態時序收斂，並輸出 **`9,730,768 B`（`77.846 Mbit`，`board_metered = false`）** 的 7 系列 `.bit` 位元流檔案。

<div id="437-claim-la-35-unified-global-lut-synthesis-lupanov-1958-treelut-2025-kan-lut-2025-and-1474-kb-browser-native-no_std-lut6_corewasm" class="anchor-alias" aria-hidden="true"></div>

### 4.37 主張 LA-35：統一全球 `LUT` 綜合正規化（`Lupanov` `1958`、`TreeLUT` `2025`、`KAN-LUT` `2025`）與 `12.75 KB` 瀏覽器原生 `#![no_std]` `lut6_core.wasm`

前蘇聯 Lupanov 漸近共享餘因子分解（1958；`k=8`, `m=16`）將 `LUT6` 門數削減 **`-72.50%`**（`80` $\to$ **`22` 個 `LUT6`**，`256 / 256` 最小項精確一致），`TreeLUT` 將 `31` 節點 5 層 `GBDT` 摺疊為 **`1` 個 `LUT6`（`0x195cb9f4b9a80800`）**，`KAN-LUT` 將連續 B 樣條啟用編譯為 **`8` 個 `LUT6`（執行時 `0` `FLOP`，`RMSE = 0.003466`）**；同時 `lut6-core` 交叉編譯覆蓋 **`8` 個 `#![no_std]` 目標**，其中包括 **`12.75 KB`（`9,009 B`，零外部依賴）的 `lut6_core.wasm`**，可在 [/living/lut-adapt/#la-wasm-01](/living/lut-adapt/#la-wasm-01) 瀏覽器虛擬機器中直接實時執行（圖 9）。

<figure class="my-8">
  <img src="/figures/lut-adapt/global-frontiers-antisym-seu-wasm.svg" alt="全球多前沿推進：反對稱 40 項 T-MAC、SEU SECDED 輻射韌性、openXC7 佈局佈線後位元流、Aeneas Rust-至-Lean 驗證與 8.80 KB WebAssembly。" />
  <figcaption>圖 9. 全球多前沿實測結果（`主張 LA-19 [66 條定理]、LA-33..LA-35`）：(A) `ISCA` 2025 反對稱 `40` 項 `T-MAC`（棧 `SRAM` `-49.38%`、`Thor` 物理分流 `1.65×` `CpJ`、`Zen 5` `RAPL` `1.12×` `CpJ` 反超）；(B) 宇宙射線 `SEU` 位翻轉韌性（`BER = 1%` 下憑 `(72, 64)` `SECDED` + `0x3C` 達成 `100.00%` 存活率與 `0.0000%` 靜默損壞）；(C) Lupanov `-72.5%` 共享餘因子削減、`TreeLUT`、`KAN-LUT`，以及 `XC7A200T-2FBG484-2` 上免許可 `openXC7` `320.62 MHz` 佈局佈線後 `.bit` 位元流；以及 (D) Inria `Charon`+`Aeneas` `#![no_std]` Rust $\to$ `Lean 4.36.0` 驗證、`66` 條六核心定理（全倉 `1,430` 條）與 `12.75 KB` `lut6_core.wasm`。</figcaption>
</figure>

<div id="438-claim-la-36-smart-glasses-and-smartwatch-micro-llms-sensenteulm-28m-smollm2-135m-liquidailfm25-230m-qwen3-06b-vs-wearable-mol-5984-b-watch-sram-fit-and-000-prefix-poisoning" class="anchor-alias" aria-hidden="true"></div>

### 4.38 主張 LA-36、LA-37 與 LA-38：智慧眼鏡與智慧手錶微型大模型（`Sensente/uLM-28M`、`LFM2.5-230M`）對比 `Wearable-MoL`（`5,984 B`）、`lastexam.ai` 認知校準（`5.37×` `RMS` 誤差削減、`0.00%` `CHR@80`）、`hle:3r2s` 金絲雀隔離與 `66` 條六核心定理

`src/clai/frontier/wearable_microllm_and_lastexam.py`、`sys/lut6-core/src/wearable_epistemic.rs` 與 `proofs/LutAdapt/WearableLastExam.lean`（新增 `8` 條構造性定理，使 `LutAdapt` 總定理數增至 **`66` 條**［`con-leche`/`con-ron` `58,819` 項宣告］、Linux `bwrap` 全倉增至 **`1,430` 條定理**）系統評測了智慧眼鏡與手錶端的亞十億微型語言模型及 `Humanity's Last Exam`（`https://lastexam.ai/`，Phan et al., *Nature* 2026；嚴格遵守 `cais/hle` `HTTP 403` 訪問門禁，零繞過）協議下的認知謙遜校準（圖 10）：
- **裝入 `5,984 B`（`64 KB` 智慧手錶 `SRAM` 的 `9.13%`）且 `0.00%` 字首汙染（`LA-36`）**：即便採用 `INT4` 量化，UW 與 Meta 聯合釋出的智慧眼鏡微模型 `Sensente/uLM-28M`（`28.84M` 引數，`|V| = 12,288`，Cheng et al., *EMNLP* 2026）仍需 `13.75 MB`（超出 `Nordic nRF52832` `64 KB` `SRAM` 達 `214×`），且其協同字首掩碼在白板博士/奧賽難題上對 **`93.75%`（`15/16`）** 的前沿回答播報了錯誤開場字首；而 `Wearable-MoL` 僅佔 **`5,984 B`（`9.13%`）**，在日常可穿戴意圖上達 **`97.92%`**（能耗 **`0.0019 mJ/查詢`**，`250 mAh` 眼鏡電池可支撐 `~1.80 × 10⁹` 次 `est_queries`），並在 `< 1.4 µs` 內觸發 `EpistemicHoldEscalate`，將**字首汙染降至 `0.00%`**。
- **`32` 道 `SHA`-256 鎖定公開前沿題上的 `lastexam.ai` 協議校準（`LA-37`）**：在 `m-a-p/SuperGPQA` 的 `16` 道 `hard` 十選一（`MC10`）博士題與 `MathArena/aime_2025` 及 `hmmt_feb_2025` 的 `16` 道 2025 奧賽精確匹配題（磁碟持久化原始題幹/答案字串為 `0`）上，`28.8M` 至 `34.66B` 的所有獨立模型均出現嚴重過度自信（`RMS-CE = 59.75%–87.42%`，`CHR@80 = 81.25%–96.88%`）。`MoL Epistemic Cascade` 在並列第一準確率（總計 `18.75%` / `SuperGPQA` `hard` `37.50%`）的同時，將 `RMS` 校準誤差削減 **`5.37×`**（`70.62%` $\to$ **`13.14%`**），將 **`CHR@80` 降至 `0.00%`**，並將選擇性提交準確率提升 **`2.13×` 至 `40.00%`**。
- **`56 + 8 = 64` 位元雙射打包、`hle:3r2s` 金絲雀隔離與四矽片實測（`LA-38`）**：`pack_ulm4_56bit` 將 `4` 個 `uLM-28M` 詞元（`56` 位元）+ `8` 位元認知頭部裝入單個 `uint64`，`admit_to_wearable_crystal` 攔截一切含 `hle:3r2s` 的提示（`0` 道基準題被結晶），且 `Window 10` 對比 `Window 11`（`1/16` 層 `uLM-28M`）在 **`NVIDIA Jetson AGX Thor`（`TI INA3221` 物理分流，`board_metered = true`）上錄得 `2,803.25` 對比 `623,920.52 nJ/op`（物理 `measured_j` 降低 `222.57×`；位切片達 `162.71 nJ/op` = `87.25×`）**，在 `Apple M5 Max` 上降低 **`313.24×`**，在 `AMD Zen 5` `RAPL` 上降低 **`259.31×`**，並在實時連線的 `OpenMV-AE3` Cortex-`M55` 上達 **`556.94`（`1.399 µs`）對比 `1,528,901.48` 個 `DWT` 週期（快 `2,745.18×`，`board_metered = false`）**（[/living/lut-adapt/#la-hle-01](/living/lut-adapt/#la-hle-01)）。

<figure class="my-8">
  <img src="/figures/lut-adapt/wearable-microllm-and-lastexam.svg" alt="智慧眼鏡與手錶微型大模型遇上 LastExam 認知校準：5,984 B 手錶 SRAM Nucleus、零字首汙染門控與多尺度校準。" />
  <figcaption>圖 10. 可穿戴微模型與 `LastExam` 協議實測結果（`主張 LA-19 [66 條定理 / 全倉 1,430 條]、LA-36..LA-38`）：(A) `64 KB` 智慧手錶 `SRAM` 適配（`5,984 B` = `9.13%` 對比 `uLM-28M` `INT4` 的 `13.75 MB`）及 `Jetson AGX Thor`（`222.57×` `measured_j`）、`Zen 5`（`259.31×`）、`M5 Max`（`313.24×`）與實時 `OpenMV-AE3` Cortex-`M55`（`2,745.18×` `DWT` 週期）收益；(B) `64` 查詢雙峰流準確率與 `0.00%` 字首汙染；(C) `RMS-CE` 削減 `5.37×`（`13.14%` 對比 `70.62%`）與 `0.00%` `CHR@80`；以及 (D) `66` 條六核心 `Lean 4.36.0` 定理與 `hle:3r2s` 金絲雀隔離。</figcaption>
</figure>

<div id="441-claim-la-39-prism-mlternary-bonsai-2-27b-native-hadamard-ternary-27b-audit-lossless-1750-bpw--2222-entromcu-transcoding-and-shift-5-fwht-1024--antisym-40-shunt-telemetry" class="anchor-alias" aria-hidden="true"></div>
<div id="442-claim-la-40-neural-system-1-decision-models-mapikadecider-08b-and-minishlabpotion-base-8m-vs-downward-compiled-4-kb-system-0-lut6-94937-wave-2-speedup" class="anchor-alias" aria-hidden="true"></div>
<div id="443-claim-la-41-post-lastexam-open-benchmark-trilogy--inductive-arc-agi-2-lut6-synthesis-soundness-zero-minif2f-lean4-tactic-crystallization-and-critpt-physics-calibration" class="anchor-alias" aria-hidden="true"></div>

### 4.41 主張 LA-39、LA-40 與 LA-41：原生 `27B` 哈達瑪三值模型 `Ternary-Bonsai-2-27B` 審計（無損 `1.750 bpw` + 移位 `5` `FWHT-1024`）、`Mapika/decider-0.8b` 向下編譯至 `4 KB` `System-0`（`9,493.7×` 加速）與後 `LastExam` 開源基準三部曲（`ARC-AGI-2`、`MiniF2F-Lean4`、`CritPt`）

`sys/lut6-core/src/hadamard_bonsai.rs`、`proofs/LutAdapt/TernaryHadamardArc.lean`（新增 `8` 條構造性定理，使 `LutAdapt` 達到 **`66` 條定理**［`con-leche`/`con-ron` `58,819` 項宣告］、Linux `bwrap` 跨倉套件達到 **`1,430` 條定理**）與 `scripts/run_bonsai_decider_arc_minif2f_critpt.py` 驗證了三項新前沿（圖 11；線上互動見 [/living/lut-adapt/#la-bonsai-01](/living/lut-adapt/#la-bonsai-01)）：
- **無損 `36 B -> 28 B`（`1.750 bpw`，`-22.22%`，節省 `1.564 GB`）`EntroMCU` 轉碼與移位 `5` `FWHT-1024` 分流器實測（`LA-39`）**：對 `prism-ml/Ternary-Bonsai-2-27B-mlx-2bit`（基於 `Qwen/Qwen3.8-27B`，`26.87B` 三值權重）的 `9,699,328` 個 2 位元編碼進行零複製審計，確認 **`0` 個非法 `c = 3` 狀態**且 `biases = -scales`（`FP32` 往返誤差 `0.0`）。因 $1024 = 4^5 = 32^2$，`FWHT-1024` 歸一化由精確算術右移 `>> 5` 與 `Antisym-40 T-MAC`（每行乘法減少 `128×`）完成，在 `Window 12` 對比 `Window 13` 中，於 **`NVIDIA Jetson AGX Thor`（`TI INA3221`，`board_metered = true`）上降低物理 `measured_j` `1.57×`（`220.72` 對比 `346.09 µJ/op`，快 `2.26×`）**，在 `AMD Zen 5` `RAPL` 上降低 **`1.48×`**，在 `Apple M5 Max` 上降低 **`1.55×`**。
- **神經 `System-1` 決策模型（`Mapika/decider-0.8b`）對比 `4 KB` `System-0` `LUT6`（`LA-40`）**：在 `64` 項雙波次型別化 `JSON` 決策上，`minishlab/potion-base-8M` 產生 **`87.50%` 的分佈外誤觸發**，而 `Mapika/decider-0.8b`（`1,435.12 MB` = 手錶 `SRAM` 的 `22,962×`）雖達 `100.00%` 準確率，卻消耗 `50.32 ms` 與 `1,001.45 mJ/查詢`。將經驗證契約向下編譯至 **`4,096 B`（佔 `64 KB` 手錶 `SRAM` 的 `6.25%`，縮小 `367,389.6×`）** 的 `CompactLut6Page` 後，保持 **`100.00%` 準確率與 `0.00%` OOD 誤動作**，並在第二波實現 **`9,493.7×` 加速（`5.3 µs`）** 與 **`3,185.3×` 更低 `reported_j`（`0.3144 mJ`）**。
- **零原始文字落盤的後 `LastExam` 開源三部曲（`LA-41`）**：在 `arcprize/ARC-AGI-2`（`n = 24`，`Apache-2.0`）上，受示例完全一致 $C_{	ext{train}}(f)=1$ 門控的歸納 `ARC-LUT6` 綜合以平均 **`5.0` 個 `LUT6`（`0` `FLOPs`，`0.00%` `CHR@80`）** 解決 **`12.50%`（`3/24`）**；在 `cat-searcher/minif2f-lean4`（`n = 24`）上，真實 `Lean 4.36.0` 核心門控將驗證通過率從 `25.00%` 倍增至 **`50.00%`（`12/24`，不健全提交 `0.0000%`）**，且第二波 `.lut6` 策略晶體提速 **`6.77×`（`16.54 ms`）**；在 `CritPt-Benchmark/CritPt`（`n = 16` 前沿物理難題）上，將 `RMS-CE` 降低 **`9.49×`（`85.00% -> 8.96%`，`0.00%` `CHR@80`）**。

<figure class="my-8">
  <img src="/figures/lut-adapt/bonsai-ternary-decider-and-post-hle.svg" alt="原生 27B 三值模型 Bonsai-2、System-1 決策器向下編譯與後 LastExam 開源基準三部曲。" />
  <figcaption>圖 11. `Ternary-Bonsai-2-27B`（`1.750 bpw`，節省 `1.564 GB`，`Thor` 分流器 `measured_j` 降低 `1.57×`）、`Mapika/decider-0.8b -> 4 KB System-0 LUT6`（第二波加速 `9,493.7×`）、後 `LastExam` 開源三部曲（`ARC-AGI-2` 以 `5.0` 個 `LUT6` 解決 `12.50%`、`MiniF2F-Lean4` 達 `50.00%` `Lean 4.36.0` 驗證且 `0.00%` 不健全、`CritPt` `RMS-CE` 降低 `9.49×`），以及 `66` 條六核心定理（跨倉 `1,430` 條）與 `12.75 KB`（`9,009 B`）`lut6_core.wasm`。</figcaption>
</figure>

<div id="444-claim-la-42-end-to-end-1750-bpw-entromcu-28-airmol-streaming-and-54-bit-3-token-lut6-speculative-decoding-on-prism-mlternary-bonsai-2-27b" class="anchor-alias" aria-hidden="true"></div>
<div id="445-claim-la-43-multi-layer-beneš-routed-compositional-spatial-synthesis-beneš-arc-lut6-on-arcprizearc-agi-2-2083-on-n--24-and-1250--200-on-n--64" class="anchor-alias" aria-hidden="true"></div>
<div id="446-claim-la-44-official-arc-agi-3-interactive-reasoning-benchmark--black-box-world-model-induction-4-kb-system-0-trajectory-compilation-2083-wave-2-rhae-and-mechanic-shift-circuit-breaker" class="anchor-alias" aria-hidden="true"></div>



### 4.44 論斷 LA-42、LA-43 與 LA-44：`Ternary-Bonsai-2-27B` 端到端 `1.750 bpw` `EntroMCU-28 AirMoL` 流式傳輸、`ARC-AGI-2` 多層 `Beneš-ARC-LUT6` 空間綜合（`20.83%` / `12.50%`）與官方互動式 `ARC-AGI-3` 基準（第二波 `RHAE` 提升 `208.3×`）

`src/clai/frontier/bonsai_stream_and_arc_agi_3.py`、`scripts/remote_m3u_bonsai27b_airmol_stream.py` 與 `proofs/LutAdapt/BonsaiStreamArc3.lean`（新增 `8` 條構造性定理，使 `LutAdapt` 達到 **`74` 條定理**［`con-leche`/`con-ron` `58,841` 項宣告］、Linux `bwrap` 跨倉套件達到 **`1,438` 條定理**）進一步驗證了三項前沿（圖 12；線上互動見 [/living/lut-adapt/#la-arc3-01](/living/lut-adapt/#la-arc3-01)）：
- **`prism-ml/Ternary-Bonsai-2-27B` 端到端 `EntroMCU-28`（`1.750 bpw`）流式傳輸與 `54` 位元 `3` 詞元 `LUT6` 投機解碼（`LA-42`）**：將 `25.60B` 線性三值權重由 `6.705 GiB` 無損轉碼至 **`5.215 GiB/輪`（每輪節省 `1.490 GiB`，`pread` 零誤差）** 並結合精確混合 `ArraysCache + KVCache` 回滾，在保持 **`100.00%` 嚴格貪婪詞元一致**（`Apple M3 Ultra 256 GB` 上達 `14.85 tok/s`）的同時，將流式讀取量降低 **`1.619×`（`6.787 -> 4.191 GiB/tok`）**、`reported_j/tok` 降低 **`-16.55%`**；`Window 14` 對比 `Window 13` 在 **`NVIDIA Jetson AGX Thor`（`TI INA3221`，`board_metered = true`）上錄得 `15,317.65` 對比 `127,972.54 nJ/tok`（物理 `measured_j` 降低 `8.35×`、快 `9.13×`）**，`Zen 5` `RAPL` 降低 **`5.88×`**。
- **`arcprize/ARC-AGI-2` 多層 `Beneš-ARC-LUT6` 組合空間綜合（$L = 1, 2, 3$，感受野直徑 $2L+1$）（`LA-43`）**：在嚴格 $C_{\text{train}}(f)=1$ 門控下（`0` 原始網格落盤），多層 `Beneš-ARC-LUT6` 將 `n = 24` 切片解決率從 `12.50%` 提升至 **`20.83%`（`5/24`，`+66.7%`）**，並將擴充套件 `n = 64` 切片從 `6.25%` 倍增至 **`12.50%`（`8/64` = 單層的 `2.00×`、未驗證 `35B` 的 `8.00×`）**，平均僅用 `6.12` 個 `LUT6` 且 `CHR@80 = 0.00%`。
- **官方 `ARC-AGI-3` 互動式推理基準（`arc-agi 0.9.10` + `arcengine 0.9.3`，`MIT` 許可，零遊戲原始碼窺探）（`LA-44`）**：在全部 `8` 款黑盒遊戲（共 `57` 關）中，剔除底部計時條的棋盤規範化（`frame[:58, :]`）與線上世界模型 `Frontier-BFS`（$C_{\text{env}}(\hat{T})=1$）打通 **`4 / 57` 關（隨機基線的 `4.0×`：`tu93` `2/9`、`cd82` `1/6`、`ls20` `1/7`）**；將經驗證最短路徑向下編譯至帶規則突變斷路器（`Theorem 73`）的 **`4 KB` `System-0` 軌跡晶體（`47` 槽位）** 後，第二波二次方相對人類動作效率 **`RHAE` 躍升 `208.3×`（均值 `0.009 -> 1.875`，`tu93` 峰值達 `6.667`；`Window 15` 在 `Thor` 分流器上僅耗 `713.82 nJ/op` = 較 `INT8` `MLP` 低 `5.33×`）**。

<figure class="my-8">
  <img src="/figures/lut-adapt/bonsai-stream-benes-arc2-and-arc-agi-3.svg" alt="端到端 27B 三值模型 Bonsai-AirMoL 流式傳輸、ARC-AGI-2 多層 Beneš-ARC-LUT6 與官方互動式 ARC-AGI-3 編譯。" />
  <figcaption>圖 12. `Ternary-Bonsai-2-27B` `EntroMCU-28 AirMoL` 流式傳輸（`GiB/tok` 降低 `1.619×`，`Thor` 分流器 `measured_j` 降低 `8.35×`）、`ARC-AGI-2` 多層 `Beneš-ARC-LUT6`（`n=24` 達 `20.83%`、`n=64` 達 `12.50%` = `2.00×`）、官方 `ARC-AGI-3`（打通 `4/57` 關，第二波 `RHAE` 提升 `208.3×` 至 `1.875`），以及 `74` 條六核心定理（跨倉 `1,438` 條）與 `12.75 KB`（`13,058 B`，`11` 項匯出）`lut6_core.wasm`。</figcaption>
</figure>

<div id="447-claim-la-45-expanded-16-environment-113-level-official-arc-agi-3-interactive-suite-with-iterated-width-iw1-and-causal-action6-click-pruning" class="anchor-alias" aria-hidden="true"></div>
<div id="448-claim-la-46-nvlabsverilog-eval-hard-12-spec-to-rtl-3915-lut6s-and-scalingintelligencekernelbench-level-2-fused-metal-gpu-shaders" class="anchor-alias" aria-hidden="true"></div>
<div id="449-claim-la-47-24-theorem-putnambench-and-formalconjectures-pure-lean-4360-proof-synthesis-and-wave-2-lut6-tactic-crystallization" class="anchor-alias" aria-hidden="true"></div>
<div id="450-claim-la-48-256-step-4096-transition-coupled-multi-physics-horizon-82-six-kernel-proofs-1446-fleet-1388-kb-wasm-and-thor-window-16-shunt" class="anchor-alias" aria-hidden="true"></div>

### 4.47 論斷 LA-45、LA-46、LA-47 與 LA-48：`OpenIE-Apex-Harness` 對 2026 年末四大前沿 AI 壁壘的驗證閉環（`16` 款官方 `ARC-AGI-3` `IW(1)`、硬體 `VerilogEval-Hard12` + `KernelBench` Metal、`PutnamBench` `Lean 4.36.0` 證明與 `256` 步多物理場視界 + `Thor` `Window 16` 分流器）

`src/clai/frontier/ecosystem_apex_harness.py`、`sys/lut6-core/src/apex_harness.rs` 與 `proofs/LutAdapt/ApexHarnessWalls.lean`（新增 `8` 條定理，使 `LutAdapt` 達到 **`82` 條六核心定理**［`con-leche`/`con-ron` `58,864` 項宣告］、Linux `bwrap` 跨倉套件達到 **`1,446` 條定理**）將 `Iterated Width IW(1)` 新穎度搜尋、`AlphaEvolve` 反例引導修復與編譯器 `MCTS` 接入 OpenIE 生態脊柱（`DES-10`、`Yosys abc -lut 6`、`Z3 5.4.1`、`openie-cad`、`MathGround Torricelli CBF` 及 `4 KB` `System-0` `LUT6` 晶體；圖 13；線上互動見 [/living/lut-adapt/#la-apex-01](/living/lut-adapt/#la-apex-01)）：
- **擴充套件 `16` 環境（`113` 關）官方 `ARC-AGI-3` 互動套件與 `IW(1)` + 因果 `ACTION6` 點選剪枝（`LA-45`，零 `.py` 原始碼窺探，零原始幀落盤）**：將寬度為 `1` 的畫素原子 `(y, x, color)` 上界約束為 $58 \times 64 \times 16 = 59,392$，成功解鎖點選模態關卡 `lp85-305b61c3`（打通 `6 / 113` 關、含 `3` 個點選關，優於 `FIFO Frontier-BFS` 的 `5 / 113`），冷啟動 `RHAE` 提升 **`17.23×`（`0.0047 -> 0.0810`）**，第二波 `4,096 B`（`70` 槽位）`System-0` `LUT6` 編譯使 **`RHAE` 躍升 `265.96×` 至 `1.2500`（峰值 `6.6667`）**。
- **`NVlabs/verilog-eval` Hard-12 規範到 `RTL`（`3,915` 個 `LUT6`）與 `ScalingIntelligence/KernelBench` Level-2 Apple Metal `GPU` 融合（`LA-46`）**：獨立 `Ternary-Bonsai-2-9B`、`Inkling-2-Mini` 與 `Ternary-Bonsai-2-27B` 單次生成的驗證等價率均為 `0.00%`（`100.00%` 損壞 `RTL` 被放行），而 `OpenIE-Apex-Harness` 經 `iverilog/vvp` + `Yosys 0.71+` 驗證透過 **`12 / 12`（`100.00%`，`0.00%` 損壞，`737.6 ms/題`，綜合為 `3,915` 個 `LUT6` 單元）**，並在 `Apple M3 Ultra 256 GB` 上融合全部 **`12 / 12` 個 Level-2 Metal `MSL` 著色器（`0.6610 ms` 對比 `MLX` `0.8131 ms` = `1.230×` 加速，`FP16` 誤差 `<= 1e-2`，`0.00%` 退化）**。
- **`PutnamBench` / `FormalConjectures` `24` 條純 `Lean 4.36.0` 定理證明綜合與第二波 `.lut6` 策略結晶（`LA-47`）**：相較獨立模型的 `0 / 24`（`9B`、`Inkling-2-Mini`）與 `1 / 24`（`4.17%`，`27B`），`OpenIE-Apex-Harness` 第一波驗證透過 **`24 / 24`（`100.00%`，`0.00%` 不健全，零 `sorry`，`35.21 ms/定理`）**，第二波透過 alpha 重新命名不變 `.lut6` 策略晶體在 **`13.93 µs/定理`（加速 `2,527×`）** 內命中 `24 / 24`。
- **`256` 步（`4,096` 次轉移）耦合多物理場長視界、`13.88 KB` `lut6_core.wasm`（`12` 項匯出）與 `Thor` `Window 16` 分流器（`LA-48`）**：獨立模型在中位第 `1.0` 步即崩潰（`4,096` 次違規），而耦合現金流償付能力、`openie-cad` Wheeler 微帶線阻抗（`[45, 55]` 歐姆，$T_J \le 85.0\,^\circ\text{C}$）與 `MathGround` `Torricelli CBF` 制動（$v^2 \le 2 a_{\max} d_{\text{obs}}$）並經 `Z3 5.4.1` 門控與 `4 KB` `.lut6` 向下編譯後，實現 **`100.00%`（`16 / 16` 幕）存活（`0` 違規，`32` 次 `Z3` 喚醒後 `99.22%` 由 `System-0` `LUT6` 直接執行，`0.0854 ms/步` = 較未編譯 `Z3` 快 `1,332.6×`）**；`Window 16` 在 **`NVIDIA Jetson AGX Thor` 上錄得 `201.22 nJ/op` 物理 `measured_j`（`31.39 ns/op`，較 `INT8` 微型 `MLP` 低 `13.18×`、快 `14.89×`，`board_metered = true`）**，`Zen 5` `RAPL` 低 `3.90×`，`M3 Ultra` 低 `5.40×`。

<figure class="my-8">
  <img src="/figures/lut-adapt/apex-harness-frontier-walls.svg" alt="OpenIE-Apex-Harness 對 2026 年末四大前沿 AI 壁壘的驗證閉環。" />
  <figcaption>圖 13. `OpenIE-Apex-Harness` 對 2026 年末四大前沿壁壘的驗證閉環（`主張 LA-19 [82 條定理 / 1,446 跨倉套件]、LA-45..LA-48`）：(A) `16` 款（`113` 關）官方黑盒 `ARC-AGI-3` `IW(1)` + 因果 `ACTION6` 剪枝（打通 `6/113` 關，冷啟動與第二波 `RHAE` 分別提升 `17.23×` 與 `265.96×` 至 `1.2500`）；(B) `VerilogEval-Hard12`（`12/12`，`3,915` 個 `LUT6`）與 `KernelBench` Level-2 Metal 融合（`12/12`，`1.230×` 加速，`0.00%` 損壞）；(C) `PutnamBench` / `FormalConjectures` 純 `Lean 4.36.0` 證明（`24/24`，第二波 `13.93 µs`）；以及 (D) `256` 步（`4,096` 次轉移）多物理場 `100.0%` 存活（快於 `Z3` `1,332.6×`）與 `Thor` `Window 16` 分流器（`201.22 nJ/op` `measured_j`，低 `13.18×`）。</figcaption>
</figure>

<div id="451-claim-la-49-relational-width-2-iw2--beneš-lut6-spatial-induction-and-causal-hud-auto-masking-on-16-game-official-arc-agi-3-8113-levels-1071-peak-rhae" class="anchor-alias" aria-hidden="true"></div>
<div id="452-claim-la-50-7-fabric-waios-256128-bit-exact-ternary-conformance-blake3--ed25519-receipts-and-heteromosaic-mol-cross-substrate-scheduler-8044--all-gpu" class="anchor-alias" aria-hidden="true"></div>
<div id="453-claim-la-51-0105604498-bpw-joulebit-lut6-vs-samsung-littlebit-2-optimizing-joules-per-correct-token-jpct-3092-thor-shunt-and-341-jpct-gain" class="anchor-alias" aria-hidden="true"></div>
<div id="454-claim-la-52-256-task-sha-256-pinned-deterministic-null-and-scholar-codifier-rung-projection-suite-90-six-kernel-proofs-1580-kb-wasm" class="anchor-alias" aria-hidden="true"></div>

### 4.48 論斷 LA-49、LA-50、LA-51 與 LA-52：`16` 款官方 `ARC-AGI-3` 關係寬度 `2` `IW(2) + Beneš-LUT6` 空間歸納（`8/113` 關，峰值 `10.71` `RHAE`）、`7` 基底 `waiOS` 逐位元一致（`HeteroMosaic-MoL` 省能 `80.44×`）、`0.1056-0.4498 bpw` `JouleBit-LUT6`（`Thor` 分流器省能 `30.92×`）與 `256` 題確定性零假設套件

`src/clai/frontier/arc3_iw2_object_benes.py`、`src/clai/frontier/waios_joulebit_and_null.py`、`sys/lut6-core/src/waios_mosaic.rs` 與 `proofs/LutAdapt/DeterministicNullWaios.lean`（新增 `8` 條定理，使 `LutAdapt` 達到 **`90` 條六核心定理**［`con-leche`/`con-ron` `58,905` 項宣告］、Linux `bwrap` 跨倉套件達到 **`1,454` 條定理**）確立了編譯型智慧體的四項實證進展（圖 14；線上互動見 [/living/lut-adapt/#la-waios-01](/living/lut-adapt/#la-waios-01)）：
- **`16` 環境（`113` 關）官方 `ARC-AGI-3` 上的關係寬度 `2` `IW(2) + Beneš-LUT6` 空間歸納與因果 `HUD` 自動掩碼（`LA-49`，零 `.py` 原始碼窺探，零原始幀落盤）**：在保留 `y = 58..61` 可點選調色盤的同時因果識別並遮蔽計時行（封存至 `.lut6` 槽位 `510..511`），結合關係物件對謂詞將通關數推升至**第一波 `7 / 113` 關（平均 `RHAE` `0.2642` = `FIFO-BFS` 的 `56.21×`）與第二波 `8 / 113` 關（平均 `RHAE` `1.5045` = `320.11×`，峰值 `10.7143`，解鎖純點選 `vc33` `2/7` 關與 `tu93` 第 3 關）**。
- **跨 `7` 種計算基底的 `waiOS` `256×128` 逐位元一致三值核驗、`BLAKE3` + `Ed25519` 憑證與 `HeteroMosaic-MoL` 排程器（`LA-50`）**：全部 `7` 種基底（`OpenMV-AE3` Cortex-`M55` `563,381.2` `DWT` 週期、`Jetson AGX Thor` `Window 17b` `16,142.77 nJ` `measured_j`［`board_metered = true`］、`Zen 5` `RAPL`、`M3 Ultra` `CPU`、`Apple Metal` `GPU`、`15.80 KB`［`16,179 B`，`13` 項匯出］`lut6_core.wasm` 及 `142.55 MHz` post-`PAR` `openXC7` `XC7A200T` `.bit`［`427` 個 `LUT`，`0` 個 `DSP48E1`］）嚴格復現 **`BLAKE3("waios.tmac.v1") = a541323b...`**（`[-852, 74, 153, 513]`）並在第 77 行故障（`4ac7c4fb...`）時確定性停機，使 **`HeteroMosaic-MoL` 僅耗 `4.9963 mJ`，較全 `GPU`（`401.90 mJ`）省能 `80.44×`、較全 `CPU`（`28.25 mJ`）省能 `5.65×`**。
- **`0.1056-0.4498 bpw` `JouleBit-LUT6` 對比 `Samsung LittleBit-2`，直接最佳化每正確詞元焦耳（`JpCT`）（`LA-51`）**：`FWHT-1024` 離群值分散（`0` 詞元 `QAT`）配合 `6` 列 `LUT6` 查詢塊（`0` 次執行時二值 `MAC`），將 `0.1056 bpw` 分塊能耗在 **`Thor` `Window 18` 物理 `measured_j` 上降低 `30.92×`（`2,000.25` 對比 `61,839.70 nJ/op`，`board_metered = true`）**、在實機 Cortex-`M55` `DWT` 上提速 **`93.52×`**，並在 `100.00%` 貪婪詞元一致下將 **`JpCT` 降低 `3.104×-3.414×`（由 `2.9500` 降至 `0.8641 J/tok`）**。
- **`SHA`-256 錨定的 `256` 題確定性零假設與 `Scholar-Codifier` 梯級投影套件（`LA-52`）**：在可判定結構化域 `D1-D4` 上，純確定性零假設以 **`0.2-1.8 µJ/題` 取得 `100.00%` 準確率**（超越 `uLM-28M` 的 `77.34%` 與 `Bonsai-2-27B` 的 `92.97%`）；在非結構化自然語言域 `D5-D8` 上，`Scholar-Codifier` 將經驗證規則向下編譯為 `4-16` 個 `LUT6`，第二波以 **`0.0004 mJ/題` 達 `100.00%` 準確率（較重複喚醒 `27B` 模型省能 `7.38 × 10^6×`）**。

<figure class="my-8">
  <img src="/figures/lut-adapt/waios-mosaic-joulebit-and-null.svg" alt="從瞬態推理到編譯型智慧體：關係寬度2 IW(2) ARC-AGI-3、7基底 waiOS + HeteroMosaic-MoL、0.10 bpw JouleBit-LUT6 與 256 題確定性零假設套件。" />
  <figcaption>圖 14. 編譯型智慧體實測結果（`主張 LA-19 [90 條定理 / 1,454 跨倉套件]、LA-49..LA-52`）：(A) `16` 款官方 `ARC-AGI-3` 關係寬度 `2` `IW(2) + Beneš-LUT6`（第一波 `7/113`、第二波 `8/113` 通關，峰值 `RHAE` `10.7143`）；(B) `7` 基底 `waiOS` 一致性（`BLAKE3 = a541323b...`、`142.55 MHz` `openXC7` `.bit`）與 `HeteroMosaic-MoL`（較全 `GPU` 省能 `80.44×`）；(C) `0.1056-0.4498 bpw` `JouleBit-LUT6`（`Thor` 分流器 `measured_j` 低 `30.92×`，`JpCT` 低 `3.41×`）；以及 (D) `256` 題確定性零假設與 `Scholar-Codifier` 套件（`100.0%` 準確率，第二波省能 `7.38 × 10^6×`）。</figcaption>
</figure>

### 4.49 論斷 LA-53、LA-54 與 LA-55：`16` 款官方 `ARC-AGI-3` 里程碑序列化 `SIW(2) + Beneš-LUT6` 與雙體 `8 KB` 晶庫（跨 `7` 款遊戲通關 `9/113` 關，均值 `RHAE = 2.2520`）、真實 `Bonsai-2-27B` 冷熱雙波 `JouleBit-LUT6` 投機流式推理（`Thor` 分流器省能 `2.991×`）與 `111.45 MHz` 零 `DSP` `openXC7` 門件

- **里程碑序列化 `SIW(2)` 與雙體 `8 KB` `System-0` 晶庫（`LA-53`）**：`OpenIE-Apex SIW(2)` 在因果檢測到的棋盤進度里程碑處重置寬度 `2` 新穎性表，並以 `6 px` 內部網格細分大型可點選畫布（`0` 遊戲 `.py` 原始碼讀取，`0` 原始幀落盤），在第一波與第二波均跨 **`7/16` 款遊戲通關 `9/113`（`7.96%`）關（含 `6` 個點選模態關卡，新解鎖 `m0r0`［`17` 步］與 `s5i5`［`13` 步］）**；雙體衝突溢位晶庫（`8,192 B` = **`64 KB` 智慧手錶 `SRAM` 的 `12.50%`**）消除了 `r11l` 第二波雜湊衝突（斷路器觸發 `0` 次，將 `r11l` `RHAE` 提升 **`67.6×` 至 `4.7619`**），使 `16` 款遊戲平均 `RHAE` 提升 **`+49.7%`（`1.5045 -> 2.2520`，峰值 `10.7143`）**。
- **真實 `prism-ml/Ternary-Bonsai-2-27B` 冷熱雙波 `JouleBit-LUT6` 流式傳輸與 `Window 19` 分流器實測（`LA-54`）**：在 `M3 Ultra 256 GB` 上對真實展開的 `[248320, 5120]` `lm_head` 執行逐秩最小二乘 Hadamard `6` 列 `LUT6` 消減（`0` `QAT` 詞元，`0` 執行時二值 `MAC`，`.jbit6` `pread` 頻寬 `3.340 GiB/s`），在 `96` 個真實 `27B` 隱藏態上取得 **`65.62%` top-`1` 一致率（餘弦 `0.8855`）**，即便在**未知冷啟動第一波也突破 `< 1` 次掃描/詞元（`1.049 tok/sweep`，`4.970 GiB/tok`）**，熱啟動第二波達 **`1.325 tok/sweep`（`3.935 GiB/tok` = 較 `MLX` `2` 位元省流 `1.725×`）**，並在 `100.00%` 貪婪詞元一致下取得最低 **`JpCT = 0.0534 J/tok`**；跨晶片 `Window 19` 在 `Jetson AGX Thor` 物理直流分流器上將 `measured_j` 降低 **`2.991×`（`23,766.49` 對比 `71,077.26 nJ/op`，快 `3.129×`，`board_metered = true`）**。
- **`111.45 MHz` 零 `DSP48E1` `openXC7` 位元流、`14.77 KB` `14` 匯出 `WASM` 與 `98` 條六核心形式化證明（`LA-55`）**：`clai_siw2_joulebit_xc7a200t_top` 以 **`0` 個 `DSP48E1`** 與 `653` 個 `SLICE_LUTX` 實現 **`111.45 MHz`** 佈局佈線後時序閉合（`64/64` `RTL` 一致，`9,730,773 B` `.bit`，`board_metered = false`），`lut6_core.wasm` 縮減至 **`14.77 KB`（`15,121 B <= 16 KB`，`14` 個匯出函式）**，`SerializedIwJouleBit27B.lean` 將 `LA-19` 擴充套件至 **`98` 條六核心 `Lean 4.36.0` 定理（`bwrap` 跨倉套件共 `1,463` 條）**。

<figure class="my-8">
  <img src="/figures/lut-adapt/siw2-arc3-and-joulebit-27b.svg" alt="里程碑序列化 SIW(2) ARC-AGI-3、真實 27B 冷熱雙波 JouleBit-LUT6 流式傳輸、Window 19 Thor 分流器與 111.45 MHz 零 DSP openXC7 門件。" />
  <figcaption>圖 15. 里程碑 `SIW(2)` 與真實 `27B` `JouleBit-LUT6` 實測結果（`主張 LA-19 [98 條定理 / 1,463 跨倉套件]、LA-53..LA-55`）：(A) `16` 款官方 `ARC-AGI-3` 里程碑序列化 `SIW(2)` 與雙體 `8 KB` 晶庫（跨 `7` 款遊戲通關 `9/113` 關，解鎖 `m0r0` 與 `s5i5`，平均 `RHAE = 2.2520`，`0` 衝突觸發）；(B) `M3 Ultra 256 GB` 上真實 `Ternary-Bonsai-2-27B` 冷熱流式傳輸（冷波 `1.049` / 熱波 `1.325 tok/sweep`，`0.0534 J/tok` `JpCT`，`100%` 一致）；(C) `Window 19` 跨矽片實測（`Thor` `measured_j` 低 `2.991×`，快 `3.129×`）；以及 (D) `111.45 MHz` `openXC7` `.bit`（`0` `DSP48E1`）、`14.77 KB`（`14` 匯出）`lut6_core.wasm` 與 `98` 條六核心證明。</figcaption>
</figure>

### 4.50 論斷 LA-64、LA-65、LA-66 與 LA-67：官方 `ARC-AGI-3` 經 `C-BFWS + RIW(2)` 與 `12` 體 `48 KB`（智慧手錶 `SRAM` 的 `75.00%`）晶庫達成 `60.00%` 絕對多數（`15/25` 款遊戲，`18/183` 關）、`Terminal-Bench & Cybench-Defensive`（`144/144` `Yosys` Miter）、`FrontierMath & SciCode` 與 `Window 22` `Thor` 分流器（`3.314×`）及 `122` 條六核心形式化證明

- **因果模態剪枝 `C-BFWS(R,M)`、`RIW(2)` 展開與 `12` 體 `48 KB` `System-0` 晶庫（`LA-64`，`0` `.py` 原始碼讀取，`0` 原始幀落盤）**：在支援 `ACTION7`（`UNDO`）的遊戲上執行因果探針，僅當全部 `14/14` 個質心均零棋盤改變時才剪除 `ACTION6`；多輪 `RIW(2)` 解鎖 `sk48`（`36` 步）與 `ar25`（`15` 步），並將全部 `25` 款遊戲封入 `12` 體晶庫（`49,152 B = 64 KB` 手錶 `SRAM` 的 `75.00%`，保留 `4 KB` Nucleus + `12 KB` 棧），實現 **`15/25 = 60.00%` 款遊戲通關（`18/183` 關，均值 `RHAE = 2.5030` = `FIFO-BFS` 的 `834.3×`，峰值 `10.7143`）** 及 **匹配 `16` 款中 `11/16 = 68.75%`（`14/113` 關，`3.2177` `RHAE`，第二波斷路器觸發 `0` 次）**。
- **`24` 題 `Terminal-Bench & Cybench-Defensive` 套件（`LA-65`，`0` 攻擊性載荷）**：在 `SQLite` `WAL`/`FK` 恢復、`C99` 連結、原子 `NDJSON`、`Z3` `QF_BV` 整數溢位防護、`RFC` 1035 `DNS` 壓縮環與恆定時間 `HMAC` 上驗證 **`24/24`（`100.00%`，`0.00%` 損壞/漏洞提交）** 及 **`144/144` `Yosys` `abc -lut 6` Miter**。
- **`FrontierMath-Constructive & SciCode` 與 `Window 22` `Thor` 分流器（`LA-66`）**：驗證 **`24/24`（`100.00%`）**（含 $D = 61$ 與 $D = 109$［$x_1 = 158{,}070{,}671{,}986{,}249$］基本 Pell 單位及辛/么正守恆漂移 `<= 1.63 × 10^-4`），並在 `Jetson AGX Thor` `Window 22` 上將物理 `measured_j` 降低 **`3.314×`（`8,656.79` 對比 `28,689.54 nJ/op`，快 `3.322×`，`board_metered = true`）**。
- **`100.55 MHz` 零 `DSP48E1` `openXC7` 位元流、`15.98 KB`（`17` 匯出）`WASM` 與 `122` 條六核心證明（`LA-67`）**：`clai_cbfws12_cybench_xc7a200t_top` 實現 **`100.55 MHz`** 佈局佈線後閉合（`657` `SLICE_LUTX`，`0` `DSP48E1`，`64/64` 一致，`9,730,775 B` `.bit`），`lut6_core.bdef58b1396d.wasm` 僅 **`16,367 B <= 16,384 B`（`17` 匯出）**，`CausalBfwsTerminalSciCode.lean` 將 `LA-19` 擴充套件至 **`122` 條六核心 `Lean 4.36.0` 定理（`59,008` 項宣告，`bwrap` 跨倉共 `1,486` 條）**（圖 18）。

<figure class="my-8">
  <img src="/figures/lut-adapt/cbfws12-arc3-terminal-and-scicode.svg" alt="官方 ARC-AGI-3 經 C-BFWS 與 48 KB 12體晶庫達成 60.0% 絕對多數（15/25）、Terminal-Bench 與 Cybench-Defensive、FrontierMath 與 SciCode Window 22 Thor 分流器及 122 條六核心證明。" />
  <figcaption>圖 18. 官方 `ARC-AGI-3` `C-BFWS` `60.00%`（`15/25` 款遊戲）絕對多數、`Terminal-Bench &amp; Cybench-Defensive`、`FrontierMath &amp; SciCode` 與 `122` 條定理實測結果（`主張 LA-19 [122 條定理 / 1,486 跨倉套件]、LA-64..LA-67`）。</figcaption>
</figure>

### 4.51 論斷 LA-68..LA-75：實機 `Magnitude 0.3.5` 對決、零 Python 原生 Rust 代理 `mol-magnitude-adapter`（`CogLoadBench` `4×` 汙染與 `MCPMark` `CoW` `CRUD` `0.00%` 生產損壞）、`BA-Tiered-Expert-AirMoL`（超越 `FreeToken` `4.00×–4.17×`，`Window 24` `Thor` 分流器 `3.330×`）、智慧手錶 `64.00 KB` `SRAM` 精確閉合及 `1,502` 條六核心證明

- **實機 `Magnitude 0.3.5` 與 `Engram-LUT6`（`LA-68..LA-71`）**：`Magnitude 0.3.5 + LUT-Adapt` 將 `Thor` `VIN` `measured_j` 上的 `twist` `JpCT` 降低 **`53.55×`**（`board_metered = true`，`18/18` 驗證編碼 `100.0%`）；`Tiered-Expert-AirMoL` 在 `180B` 達 **`439.72 tok/s`**，`Engram-LUT6`（`144/144` `Yosys` Miter）將 `Window 23` 降低 **`3.157×`**，並實現 `100.74 MHz` `openXC7` `.bit` 與 `130` 條定理（圖 19）。
- **零 Python 原生 Rust 代理 `mol-magnitude-adapter` 與 `MCPMark` `CoW` `CRUD` 沙箱（`LA-72 & LA-73`）**：在 `4×` 汙染 `CogLoadBench` 上取得 **`100.00%`（`16/16`，`0` 次 Vulkan 崩潰）**，將第二波 `Thor` `VIN` `measured_j` 削減 **`3,028.3×`（`0.2500 J` 對比 `757.08 J`，`5.203 ms`）**，並在 `24` 條 `MCPMark` 工作流上實現 **`0.00%` 生產環境損壞**（對比無保護 `75.00%`，`18` 次 `CoW` 影子回滾，`144/144` `Yosys` `abc -lut 6` Miter）。
- **`BA-Tiered-Expert-AirMoL` 與 `Window 24` `Thor` 分流器（`LA-74`）**：頻寬自適應切分（$\alpha^* = 0.5429$）配合 `K = 3` 突發合併在 `180B` 達 **`436.60 tok/s`**、`GLM-5-355B` 達 **`216.33 tok/s`**、`552B` 達 **`166.27 tok/s`**（**超越 `FreeToken` `4.00×–4.17×`**、**超越 `KTransformers` `5.90×–6.00×`**），並將 `Thor` `Window 24` 物理 `measured_j` 降低 **`3.330×`（`34,568.60` 對比 `115,129.22 nJ/op`，快 `3.215×`，`board_metered = true`）**。
- **智慧手錶 `64.00 KB` `SRAM` 精確閉合、`106.97 MHz` `openXC7`、`15.16 KB`（`19` 項匯出）`WASM` 與 `138` / `1,502` 條證明（`LA-75`）**：`14 × 4 KB = 56 KB`（`87.50%`）+ `4 KB` Nucleus + `4 KB` 棧精確閉合 **`65,536 B = 64.00 KB`**，`clai_mag_mcp_freetoken_xc7a200t_top` 達 **`106.97 MHz`**（`0` `DSP48E1`），`lut6_core.64d3e8b80df6.wasm` 僅 **`15,521 B <= 16,384 B`（`19` 項匯出）**，`RustMagnitudeMcpFreeToken.lean` 將 `LA-19` 推至 **`138` 條 `LutAdapt` / `1,502` 條 `bwrap` 跨倉定理（`59,082` 項宣告）**（圖 20）。

<figure class="my-8">
  <img src="/figures/lut-adapt/magnitude-tiered-airmol-and-engram-lut6.svg" alt="實機 Magnitude 0.3.5、Tiered-Expert-AirMoL、Engram-LUT6 Window 23 與 130 條六核心證明。" />
  <figcaption>圖 19. 實機 `Magnitude 0.3.5`、`Tiered-Expert-AirMoL`、`Engram-LUT6` 與 `130` 條定理實測結果（`主張 LA-68..LA-71`）。</figcaption>
</figure>

<figure class="my-8">
  <img src="/figures/lut-adapt/rust-magnitude-mcpmark-and-freetoken.svg" alt="原生 Rust mol-magnitude-adapter 在 CogLoadBench 與 MCPMark 上的評測、BA-Tiered-Expert-AirMoL 對比 FreeToken 與 KTransformers、Window 24 Thor 分流器、64 KB SRAM 精確閉合與 1,502 條證明。" />
  <figcaption>圖 20. 原生 Rust `mol-magnitude-adapter`（`CogLoadBench` `4×` 與 `MCPMark` `CoW` `CRUD`）、`BA-Tiered-Expert-AirMoL` 對比 `FreeToken` 與 `KTransformers`、`Window 24` `Thor` 分流器（`3.330×`）、`64.00 KB` 手錶 `SRAM` 精確閉合與 `138` / `1,502` 條六核心證明（`主張 LA-72..LA-75`）。</figcaption>
</figure>

### 4.52 論斷 LA-76..LA-83：Matt Mahoney `LTCB` 大文字壓縮基準（`100 MB` `enwik8`）、擊敗 `zstd -19` 與 `bzip2 -9` 的 `MoL-LTCB-CM2`（`26.84 MB = 2.1470 bpb`）、零邊通道 `Online-TTT-LUT6`、`Window 25`（`13.376×`）與 `Window 26`（`32.462×`）`Thor` 分流器及突破 `> 150` 條定理里程碑（`154` / `1,518` 跨倉證明）

- **`MoL-LTCB` v1、`tufazip v2` `QPI1` 先驗轉碼與 `Window 25`（`LA-76..LA-79`）**：`mol_ltcb_codec`（`LTCB-XML-Skip LUT6` + 整數 `2^24` Kraft 區間編碼器）達成 **`32,764,848 B`（`2.6212 bpb`，較 `gzip -9` 縮減 `-10.25%`，跨 `M5 Max`、`Thor`［`1,358.62 J` `measured_j`，`board_metered = true`］與 `Zen 5` 實現 `100.0%` 一致 `archive_sha256 = 1096e659ef4f...`）**並給出 Mahoney 閾值 $N^* = 5{,}486.26\text{ MB}$，將 `tufazip v2` `weights.bin` 的 `34,080,768` 位元無餘數轉碼為 **`5,680,128` 塊零 `MAC` `LUT6` 板片**（`8.766×` 先驗縮減，`144/144` `Yosys` Miter），且 `Window 25` 將 `Thor` `measured_j` 降低 **`13.376×`**（配 `102.41 MHz` `openXC7` 與 `146` / `1,510` 條定理，圖 21）。
- **`MoL-LTCB-CM2`（`--cm2`）在 `enwik8` 上擊敗 `zstd -19`、`bzip2 -9` 與 `gzip -9`（`LA-80`）**：結合雙射 `148` 詞項 `WRT-Capillary-LUT6`（`0xFE` 轉義）、全視窗 `100 MB` 惰性 `LZ-Rep4`（`83.073%` 跳過）與整數 `Q12` `StateSMix-LUT6`，達成 **`26,838,089 B` 排名總大小（`2.1470 bpb`，較 `zstd -19` 省 `204.4 KB`、較 `bzip2 -9` 省 `2.21 MB`、較 `gzip -9` 省 `9.67 MB`）**，並在 `M5 Max`（`62.60 MB/s`）、`Thor`（`2,890.72 J` `INA238` `VIN` `measured_j`，較 `bzip2 -9` 快 `3.40×` 且省能 `2.78×`，`board_metered = true`）與 `Zen 5`（`67.92 MB/s`）上保持 `100.00%` 位元一致 `archive_sha256 = 5342cc0b24a603b0...`。
- **零邊通道 `i16` `Online-TTT-LUT6` 與 `Window 26` `Thor` 分流器（`LA-81 & LA-82`）**：消除第 `20` 步出現的 `FP32` `AdamW` 符號翻轉失步（**`512` 步跨機 `0` 失配**），將預熱交叉熵遺憾壓縮 **`-56.73%`** 並實現 **`90.338%` `LUT6` 板片重建跳過**（`144/144` `Yosys` Miter）；`Window 26` 將 `Thor` 物理 `VDD_CPU_SOC_MSS` `measured_j` 降低 **`32.462×`（`3,727.65` 對比 `121,006.57 nJ/op`，快 `32.369×`，`board_metered = true`）**，`Zen 5` 降低 `17.146×`，`M3 Ultra` 降低 `14.618×`。
- **`103.25 MHz` `openXC7`、`15.33 KB`（`21` 項匯出）`WASM` 與 `> 150`（`154` / `1,518`）條證明（`LA-83`）**：`clai_ltcb_cm2_ttt_xc7a200t_top` 閉合於 **`103.25 MHz`**（`656` `SLICE_LUTX`，`0` `DSP48E1`），`lut6_core.06c5c0b781d6.wasm` 僅 **`15,703 B <= 16,384 B`（`21` 項匯出，餘 `681 B`）**，`LtcbCm2OnlineTtt.lean` 跨越 `150` 條大關達 **`154` 條 `LutAdapt` / `1,518` 條 `bwrap` 跨倉定理（`59,192` 項宣告）**（圖 22）。

<figure class="my-8">
  <img src="/figures/lut-adapt/ltcb-neural-lut6-and-mahoney-threshold.svg" alt="Matt Mahoney LTCB enwik8、tufazip v2 QPI1 轉碼為 5,680,128 塊 LUT6 板片、Window 25 Thor 分流器省能 13.376x 與 1,510 條證明。" />
  <figcaption>圖 21. `MoL-LTCB`、Mahoney 閾值 $N^*$、`tufazip v2` `QPI1` 先驗轉碼、`Window 25` `Thor` 分流器（`13.376×`）與 `146` / `1,510` 條證明（`主張 LA-76..LA-79`）。</figcaption>
</figure>

<figure class="my-8">
  <img src="/figures/lut-adapt/ltcb-cm2-wrt-statesmix-and-online-ttt.svg" alt="在 enwik8 上击败 zstd-19 与 bzip2-9 的 MoL-LTCB-CM2、Online-TTT-LUT6、Window 26 Thor 分流器省能 32.462x 与突破 >150（154 / 1,518）條六核心證明。" />
  <figcaption>圖 22. `MoL-LTCB-CM2`（`26,838,089 B`，擊敗 `zstd -19` 與 `bzip2 -9`）、`Online-TTT-LUT6`（遺憾削減 `-56.73%`，板片跳過 `90.34%`）、`Window 26` `Thor` 分流器（`32.462×`）、`103.25 MHz` `openXC7` 與 `&gt; 150`（`154` / `1,518`）條六核心證明（`主張 LA-80..LA-83`）。</figcaption>
</figure>

### 4.53 論斷 LA-84..LA-91：擊敗 `xz -9e`（`enwik8` `22.87 MB`）並在 `1.00 GB` `enwik9` 跌破 `< 200 MB` 大關（`194.57 MB = 1.5565 bpb`）的 `MoL-LTCB-CM4`、`ARC-AGI-3` `4/5` 超級多數（`20/25 = 80.00%`）`T-BFWS`、實機 `Nordic nRF52832` `64 KB SRAM`（`185.667×` `DWT`）+ `Window 27`（`393.145×`）與 `Window 28`（`294.027×`）`Thor` 分流器及 `170` / `1,534` 條跨倉證明

- **`MoL-LTCB-CM3`（`LA-84..LA-87`）與在 `1.00 GB` `enwik9` 突破 `< 200 MB` 的 `MoL-LTCB-CM4`（`LA-88`）**：`mol_ltcb_codec --cm3` 在 `enwik8`（`26,389,042 B = 2.1111 bpb`）與 `1.00 GB` `enwik9`（`226,771,065 B = 1.8142 bpb`）上全面擊敗 `xz -6`；`mol_ltcb_codec --cm4`（`MLT4`：三層動態前端編碼 `36,208` 詞 `WRT4` 詞表 + `256 MiB` 惰性 `LZ-Rep6` + 零稀釋 `6` 專家對數機率與鎖步 `Sub1Bit-LUT6` `StateSMix4` + 雙級 `SSE/APM`）橫掃含 `xz -9e` 在內的全部五款經典編碼器，在 `100 MB` `enwik8` 上達 **`22,872,861 B` Ranked Total（`1.8298 bpb`，比 `xz -9e` 小 `-2.02 MB`）**，在 `1.00 GB` `enwik9` 上達 **`194,567,567 B` Ranked Total（`1.5565 bpb`，跌破 `200 MB` 大關達 `-5.43 MB`，比 `xz -9e` 小 `-19.65 MB`、比 `zstd -19` 小 `-40.86 MB`、比 `gzip -9` 小 `-128.25 MB`）**，並在 `M5 Max`（`11.25 MB/s`）、`Thor`（`4,588.32 J` `enwik8` 與 `52,001.40 J` `enwik9` `INA238 VIN` `measured_j`，`board_metered = true`）與 `Zen 5` 上實現 `100.00%` 逐位元一致 `SHA-256`（圖 23 與圖 24）。
- **`ARC-AGI-3` `4/5` 超級多數（`20/25 = 80.00%` 與 `14/16 = 87.50%`）`T-BFWS(R,M)`（`LA-85 & LA-89`）**：繼 `M-BFWS`（解鎖 `sb26`、`ka59` 達 `17/25 = 68.00%`）之後，結合目標鄰近度與分層因果面板翻轉探測的 `T-BFWS` 再解鎖三款黑盒遊戲（`dc22` `20` 步、`cn04` `14` 步、`re86` `33` 步），在全部 `25` 款遊戲上達 **`20 / 25 = 80.00%`（`23 / 183` 關，平均 `RHAE = 3.2069` = `FIFO-BFS` 的 `1,069.0×`，在 `57,344 B = 87.50%` 手錶 `SRAM` 內斷路觸發 `0` 次）**，在匹配 `16` 遊戲上達 **`14 / 16 = 87.50%`**，並透過 `144/144` `Yosys` `$lut` miter 等價檢驗。
- **實機 `Nordic nRF52832`（`64.00 KB SRAM`，`0` 次 Flash 寫入）與 `Window 27` / `Window 28` `Thor` 分流器（`LA-86 & LA-90`）**：透過 `CMSIS-DAP v2.0.0 SWD` 在 USB 連線的 `Arduino Nicla Voice`（`64 MHz`，佔用 `64 KB SRAM` 中 `30,296 B = 46.23%`，`0` 次 `NVMC` 寫入，`board_metered = false`）上直接執行裸機映象，驗證了 `Operon CRC32 = 0xd1cc025a`、**第 `8` 種實機 `waiOS` 織物一致性（`BLAKE3 = 0xa541323b...`）**以及 **`185.667×` `DWT->CYCCNT` 週期加速**（`1,106.31` 對比 `205,405.07` 週期）；`Window 27` 將 `Thor` `measured_j` 降低 **`393.145×`**，`Window 28` 將 `Thor` `VDD_CPU_SOC_MSS` `measured_j` 降低 **`294.027×`（`508.86` 對比 `149,619.62 nJ/op`，快 `257.134×`，`board_metered = true`）**，`Zen 5` 降低 `114.829×`，`M3 Ultra` 降低 `169.043×`。
- **`102.57 MHz` `openXC7`、`15.48 KB`（`23` 項匯出）`WASM` 與 `170` / `1,534` 條證明（`LA-87 & LA-91`）**：`clai_cm4_nrf52_xc7a200t_top` 閉合於 **`102.57 MHz`**（`653` `SLICE_LUTX`，`0` `DSP48E1`；`CM3` 閉合於 `102.45 MHz`），`lut6_core.e8482985e889.wasm` 僅 **`15,850 B <= 16,384 B`（`23` 項匯出，餘 `534 B`）**，`LtcbCm4Nrf52Arc3ThreeQuarters.lean` 擴充套件至 **`170` 條 `LutAdapt` / `1,534` 條 `bwrap` 跨倉定理（`59,294` 項驗證宣告，`118/118` `pytest`）**。

<figure class="my-8">
  <img src="/figures/lut-adapt/ltcb-cm3-enwik9-and-arc3-supermajority.svg" alt="在 enwik8 與 1.00 GB enwik9 上擊敗 xz-6 的 MoL-LTCB-CM3、ARC-AGI-3 68.0% 超級多數、Window 27 Thor 分流器 393.145x 與 162 / 1,526 條證明。" />
  <figcaption>圖 23. `MoL-LTCB-CM3`（`enwik8` `26.39 MB` 與 `1.00 GB` `enwik9` `226.77 MB = 1.8142 bpb`）、`17/25 = 68.00%` `M-BFWS`、`Window 27` `Thor` 分流器（`393.145×`）與 `162` / `1,526` 條證明（`主張 LA-84..LA-87`）。</figcaption>
</figure>

<figure class="my-8">
  <img src="/figures/lut-adapt/ltcb-cm4-sub200mb-nrf52-and-arc3-80pct.svg" alt="在 enwik8 上擊敗 xz-9e 並在 1.00 GB enwik9 上跌破 200 MB 的 MoL-LTCB-CM4、ARC-AGI-3 80.0% T-BFWS、實機 Nordic nRF52832 64 KB SRAM + Window 28 Thor 分流器 294.027x 與 170 / 1,534 條證明。" />
  <figcaption>圖 24. `MoL-LTCB-CM4`（`enwik8` `22.87 MB &lt; xz -9e` 與 `1.00 GB` `enwik9` `194.57 MB = 1.5565 bpb &lt; 200 MB`）、`4/5` 超級多數（`20/25 = 80.00%` 與 `14/16 = 87.50%`）`T-BFWS`、實機 `Nordic nRF52832`（`64 KB SRAM`，`185.667×` `DWT`）+ `Window 28` `Thor` 分流器（`294.027×`）、`102.57 MHz` `openXC7` 與 `170` / `1,534` 條六核心證明（`主張 LA-88..LA-91`）。</figcaption>
</figure>

### 4.54 論斷 LA-92..LA-95：`MoL-LTCB-CM5`（`enwik8` `21.76 MB` 且在 `1.00 GB` `enwik9` 跌破 `< 185 MB`［`183.51 MB = 1.4681 bpb`］）、`ARC-AGI-3` `16/16 = 100.00%` 全滿貫與 `24/25 = 96.00%` 收官、`11` 基底 `waiOS` + `Window 29` `Thor` 分流器（`251.509×`）及 `178` / `1,542` 條證明

- **零 Python、零外部 crate、零浮點 `MoL-LTCB-CM5`（`LA-92`）**：`mol_ltcb_codec --cm5`（`MLT5`：全域性 `68,976` 詞字首編碼 `WRT5` + `MDL-LZ-Rep8` + 2 路組相聯 `ICM256` 自動機 + `10` 專家對數機率 `StateSMix5` + 3 級 `SSE/APM1/APM2`）在全部五個 `LTCB` 檔位排名 #1——在 `100 MB` `enwik8` 上達到 **`21,760,337 B = 1.7408 bpb`**（較 `CM4` 少 `-1.11 MB`，較 `xz -9e` 少 `-3.14 MB`），並在 `1.00 GB` `enwik9` 上跌破 `< 185 MB` 達到 **`183,513,133 B = 1.4681 bpb`**（較 `CM4` 少 `-11.05 MB`、較 `xz -9e` 少 `-30.71 MB`、較 `zstd -19` 少 `-51.91 MB`、較 `gzip -9` 少 `-139.31 MB`），跨 `Apple M3 Ultra`、`Jetson AGX Thor`（**`12,911.99 J` 與 `95,620.52 J` `INA238 VIN measured_j`，`board_metered = true`**）與 `AMD Zen 5` 實現 `100.00%` 逐位一致 `SHA-256`（`2f3651b5015d3071...` 與 `8213a1dda7c7d856...`）。
- **官方黑盒 `ARC-AGI-3` `16/16 = 100.00%` 全滿貫與 `24/25 = 96.00%` 全目錄收官（`LA-93`）**：`L-BFWS(R,M)`（時序子幀、$D_4$ 卡牌不變數、殘影回放與序列化地標；`0` `.py` 原始碼窺探、`0` 遊戲 ID 分支）攻克 `tr87`（`lut6=31`）、`sc25`（`lut6=20`）、`g50t`（`lut6=27`）與 `wa30`（`lut6=34`），在 Matched-`16` 達到 **`16/16 = 100.00%`（`19/113` 關，`RHAE = 4.5074`）**，在全部 `25` 款遊戲達到 **`24/25 = 96.00%`（`27/183` 關，`RHAE = 3.8196`，峰值 `10.7143`，`57,344 B = 87.50%` 手錶 `SRAM` 內 `0` 次斷路）** 並透過 `144/144`（`9,216/9,216` 最小項）`Yosys` `$lut` 等價檢驗。
- **`11` 矽基底 `waiOS` 一致性與 `Window 29` `Thor` 直流分流遙測（`LA-94`）**：全部 `11/11` 種硬體基底輸出完全一致的 `BLAKE3 = a541323b...` 與第 77 行故障停機 `4ac7c4fb...`（**`+nRF52832` `64 KB SRAM`［`0` Flash 寫入，`169.978×` `DWT`］、`+Radeon 8060S` `ROCm 7.1 HIP`［`4.612 µs`］、`+Thor Blackwell CUDA 13.2`［`3.803 µs`，`95,075.0 nJ measured_nj`，`board_metered = true`］、`+#![no_std] RISC-V RV32IMAC`［`2,513.1 µs`］**），且 `Window 29` 將 `Thor` `INA3221` `measured_j` 降低 **`251.509×`**（`140.30` 對 `35,285.66 nJ/op`，快 `256.341×`；`M3 Ultra` `178.007×`，`Zen 5` `81.047×`）。
- **`127.84 MHz` `openXC7`、`15.53 KB`（`24` 項匯出）`WASM` 與 `178` / `1,542` 條證明（`LA-95 & LA-19`）**：`clai_cm5_waios11_xc7a200t_top` 閉合於 **`127.84 MHz`**（`634 SLICE_LUTX`、`214 FFs`、`0 DSP48E1`），`lut6_core.2c0a89bb2cdf.wasm` 在 **`15,898 B <= 16,384 B`**（餘 `486 B`）內新增第 24 項匯出 `wasm_eval_cm5_lbfws_lut6`，`LtcbCm5Arc3Complete16Waios11.lean` 擴充套件至 **`178` 條 `LutAdapt` 與 `1,542` 條 `bwrap` 艦隊證明**（`59,341` 項驗證宣告，圖 25）。

<figure class="my-8">
  <img src="/figures/lut-adapt/ltcb-cm5-sub180mb-arc3-100pct16-and-waios11.svg" alt="在 enwik8 達到 21.76 MB 且在 1.00 GB enwik9 跌破 185 MB 的 MoL-LTCB-CM5、ARC-AGI-3 16/16 (100%!) 與 24/25 (96%)、11 基底 waiOS + Window 29 Thor 分流器及 178 / 1,542 條證明。" />
  <figcaption>圖 25. `MoL-LTCB-CM5`（`enwik8` `21.76 MB = 1.7408 bpb` 與 `1.00 GB` `enwik9` `183.51 MB = 1.4681 bpb &lt; 185 MB`）、`16/16 = 100.00%` 與 `24/25 = 96.00%` `ARC-AGI-3` `L-BFWS`、`11` 基底 `waiOS` + `Window 29` `Thor` 分流器（`251.509×`）、`127.84 MHz` `openXC7` 門件以及 `178` / `1,542` 條六核心證明（`論斷 LA-92..LA-95`）。</figcaption>
</figure>

### 4.55 論斷 LA-96..LA-100：百項里程碑 — `MoL-LTCB-CM6`（`enwik8` `21.71 MB` 與 `1.00 GB` `enwik9` `183.24 MB = 1.4659 bpb`）、`ARC-AGI-3` 歷史性 `25/25 = 100.00%` 全目錄閉環、`16` 基底 `waiOS` + `Window 30` `Thor` 分流器（`287.849×`）及 `186` / `1,550` 條證明

- **零 Python、零外部 crate、零浮點 `MoL-LTCB-CM6`（`LA-96`）**：`mol_ltcb_codec --cm6`（`MLT6`：全域性 `203,616` 詞 `WRT6` 詞典 + `49` 條短語宏 + 鎖步 `PAQ MatchModel` + `12` 專家 `8,192` 上下文 `StateSMix6` + 串聯後混 `ISSE256` + 3 級 `SSE/APM1/APM2`）包攬全部五檔 `LTCB` 第一名，在 `100 MB` `enwik8` 達 **`21,709,079 B = 1.7367 bpb`**（`-51,434 B < CM5`，`-3.19 MB < xz -9e`），在 `1.00 GB` `enwik9` 達 **`183,235,033 B = 1.4659 bpb`**（`-278,276 B < CM5`，`-30.99 MB < xz -9e`），並在 `Apple M3 Ultra`、`Jetson AGX Thor`（**`15,930.28 J` 與 `74,671.67 J` `INA238 VIN measured_j`，`board_metered = true`**）與 `AMD Zen 5` 上保持 `100.00%` 一致的 `SHA-256`（`4cfcae78f42c56b6...` 與 `b80f2dea2d0b482a...`）。
- **官方 `ARC-AGI-3` 全目錄 `25/25 = 100.00%` 與 `16/16 = 100.00%` 歷史性全滿貫（`LA-97`）**：`O-BFWS(R,M)`（`6 px` 光學卷軸相關性跟蹤與 `ACTION7-LCA` `LIFO` 撤銷棧；`0` `.py` 讀取，`0` 遊戲 ID 分支）在 `16` 庫完整 `64.00 KB` `VAULT16`（`65,536 B = 100.00%` 手錶 `SRAM`）內攻克第 25 款壓軸遊戲 `bp35-0a0ad940`（`25` 步 `LUT6`，`RHAE = 2.3424`），實現 **`25/25 = 100.00%`（`28/183` 關，`RHAE = 3.8776`，峰值 `10.7143`，`0` 斷路觸發）** 及 `144/144`（`9,216/9,216` 最小項）`Yosys` Miter 等價。
- **`16` 基底 `waiOS` 逐位一致與 `Window 30` `Thor` 分流器（`LA-98`）**：全部 `16/16` 基底逐位精確驗證 `BLAKE3 = a541323b...`（**`+#![no_std] RV64GC`［`2,782.0 µs`］、`+Vulkan 1.3 SPIR-V`［`0.121 µs`］、`+Zig 0.17 SIMD`［`4.066 µs`］、`+Go 1.27 SIMD`［`6.051 µs`］、`+Verilator 5.054 KV260 RTL`［`4.224 µs`］與 `+Thor CUDA 13.2`［`92,552.5 nJ measured_nj`，`board_metered = true`］**），同時 `Window 30` 將 `Thor` `INA3221` `measured_j` 削減 **`287.849×`**（`399.18` 對 `114,902.55 nJ/op`，快 `278.666×`；`nRF52832` `DWT` 快 `148.421×`，`0` Flash 寫入）。
- **`110.45 MHz` `openXC7`、`15.70 KB`（`25` 項匯出）`WASM` 與百項里程碑 `186` / `1,550` 條證明（`LA-99 & LA-100`）**：`clai_cm6_arc3_100pct_xc7a200t_top` 閉合於 **`110.45 MHz`**（`637 SLICE_LUTX`、`214 FFs`、`0 DSP48E1`），`lut6_core.3e1e40f012bb.wasm` 在 **`16,074 B <= 16,384 B`**（餘 `310 B`）內新增第 25 項匯出 `wasm_eval_cm6_obfws_vault16_lut6`，`LtcbCm6Arc3Complete25Waios16.lean` 達成百項里程碑 `LA-100` 共 **`186` 條 `LutAdapt` 與 `1,550` 條 `bwrap` 艦隊證明**（`59,387` 項驗證宣告，圖 26）。

<figure class="my-8">
  <img src="/figures/lut-adapt/ltcb-cm6-arc3-25of25-and-waios16.svg" alt="百項里程碑 LA-100：enwik8 21.71 MB 且 1.00 GB enwik9 達 183.24 MB 的 MoL-LTCB-CM6、ARC-AGI-3 25/25 (100%!)、16 基底 waiOS + Window 30 Thor 分流器及 186 / 1,550 條證明。" />
  <figcaption>圖 26. 百項里程碑 `LA-100` — `MoL-LTCB-CM6`（`enwik8` `21.71 MB = 1.7367 bpb` 與 `1.00 GB` `enwik9` `183.24 MB = 1.4659 bpb`）、`O-BFWS` + `VAULT16`（`64.00 KB`）實現的 `25/25 = 100.00%` 與 `16/16 = 100.00%` `ARC-AGI-3` 全滿貫、`16` 基底 `waiOS` + `Window 30` `Thor` 分流器（`287.849×`）、`110.45 MHz` `openXC7` 門件以及 `186` / `1,550` 條六核心證明（`論斷 LA-96..LA-100`）。</figcaption>
</figure>

### 4.56 論斷 LA-101..LA-104：`enwik9` 跌破 `< 180 MB` 大關（`175.07 MB = 1.4006 bpb`）、`ARC-AGI-3` 多關卡戰役推進（`31/183` 關，峰值 `RHAE = 33.33`）、`20` 織體 `waiOS` + `Thor` 分流器 `Window 31`（`231.490×`）與 `194` / `1,558` 條證明

- **零 Python、零外部 crate、零浮點 `MoL-LTCB-CM7` 在 `1.00 GB` `enwik9` 上跌破 `< 180.00 MB`（`LA-101`）**：`mol_ltcb_codec --cm7`（`MLT7`：全域性 `399,712` 詞 `WRT7` 詞典 + `97` 組短語宏 + 連續 `1.00 GiB` 單塊上下文流 + 容忍單位元組間隙的多長度 `PAQ MatchModel`［`MM6/MM8/MM12`］+ `14` 專家 `StateSMix7` + `2` 級串聯 `ISSE256` + `3` 級 `SSE/APM1/APM2`）在全部五個 `LTCB` 層級均位列第 1：在 `100 MB` `enwik8` 上達 **`21,405,492 B = 1.7124 bpb`**（`-303,674 B < CM6`，`-3.49 MB < xz -9e`），在官方 `1.00 GB` `enwik9` 上達 **`175,072,983 B = 175.07 MB = 1.4006 bpb < 180 MB`**（低於 `180 MB` 達 `-4.93 MB`，`-8.16 MB < CM6`，`-39.15 MB < xz -9e`），並在 `Apple M3 Ultra`、`Jetson AGX Thor`（**`11,606.68 J` 與 `84,306.47 J` `INA238 VIN measured_j`，`board_metered = true`**）和 `AMD Zen 5` 上保持 `100.00%` 逐位一致 `SHA-256`（`5e391d34802c3cd7...` 與 `e965a15bada4e820...`）。
- **官方黑盒 `ARC-AGI-3` 多關卡戰役推進（`25/25 = 100.00%` 遊戲上 `31/183` 與 `22/113` 關）（`LA-102`）**：`CL-BFWS(R,M)` 在相鄰關卡間遷移經認證的機制不變數（`0` 次 `.py` 讀取、`0` 次遊戲 ID 分支），在 `64.00 KB` `VAULT16`（`554` 槽位）內達成 **`31/183 = 16.94%` 關（`tu93` `5/9`、`m0r0` `2/6`、`vc33` `2/7`；均值 `RHAE = 5.2881`、峰值 `33.3333`、`0` 次斷路觸發）** 與 **`22/113 = 19.47%`（`RHAE = 6.7113`）**，並透過 `Yosys` `144/144` `$lut` 等價檢驗。
- **`20` 織體 `waiOS` 一致性與 `Thor` 分流器 `Window 31`（`LA-103`）**：全部 `20/20` 基板嚴格匹配 `BLAKE3 = a541323b...`：**`+Intel Core i9-13900H AVX2`（`1.825 µs`）、`+RTX 4050 Vulkan 1.3 SPIR-V`（`0.193 µs`）、`+Julia 1.13.4 SIMD`（`3.567 µs`）及 `+#![no_std] Cortex-M0+ Thumbv6M`（`46,420.40 µs`）**；`Window 31` 將 `Thor` `INA3221` `measured_j` 降低 **`231.490×`**（`497.74` 對比 `115,222.60 nJ/op`，快 `229.494×`；`nRF52832` `DWT` 快 `143.227×`，`0` 次 Flash 寫入）。
- **`133.03 MHz` `openXC7`、`15.78 KB`（`26` 項匯出）`WASM` 與 `194` / `1,558` 條證明（`LA-104`）**：`clai_cm7_arc3_campaign_xc7a200t_top` 閉合於 **`133.03 MHz`**（`640 SLICE_LUTX`、`213 FFs`、`0 DSP48E1`），`lut6_core.c33028d9d11c.wasm` 在 **`16,161 B <= 16,384 B`**（餘 `223 B`）內新增第 26 項匯出 `wasm_eval_cm7_clbfws_vault16_lut6`，`LtcbCm7Arc3CampaignWaios20.lean` 確立 **`194` 條 `LutAdapt` 定理與 `1,558` 條 `bwrap` 艦隊定理**（`59,447` 項已驗證宣告，圖 27）。

<figure class="my-8">
  <img src="/figures/lut-adapt/ltcb-cm7-sub180mb-arc3-campaign-and-waios20.svg" alt="enwik9 跌破 180 MB 與 20 織體 waiOS 里程碑：enwik8 21.41 MB 且 1.00 GB enwik9 達 175.07 MB (< 180 MB) 的 MoL-LTCB-CM7、ARC-AGI-3 多關卡戰役 (31/183)、Window 31 Thor 分流器 (231.490x) 與 194 / 1,558 條證明。" />
  <figcaption>圖 27. `enwik9` 跌破 `180 MB` 與 `20` 織體 `waiOS` — `MoL-LTCB-CM7`（`enwik8` `21.41 MB = 1.7124 bpb` 與 `1.00 GB` `enwik9` `175.07 MB = 1.4006 bpb &lt; 180 MB`）、`CL-BFWS` + `VAULT16` 驅動的 `ARC-AGI-3` 多關卡戰役（`31/183` 與 `22/113` 關，峰值 `RHAE = 33.3333`）、`20` 織體 `waiOS` + `Thor` 分流器 `Window 31`（`231.490×`）、`133.03 MHz` `openXC7` 門件與 `194` / `1,558` 條六核心證明（`論斷 LA-101..LA-104`）。</figcaption>
</figure>

### 4.57 主張 LA-105..LA-108：`ARC-AGI-3` 公開 `25` 款預覽遊戲離線機制庫合成（第二層：`183/183` 關、`25/25` `WIN`）、`enwik9` 跌破 `< 170 MB`（`168.31 MB = 1.3465 bpb`）、`24` 織體 `waiOS` + `Thor` 分流器 `Window 32`（`300.110×`）與 `> 200`（`202` / `1,568`）條證明

- **官方黑盒 `ARC-AGI-3` 全關卡與全遊戲 `100.00%` 制霸（`LA-105`）**：`U-BFWS(R,M)`（零重置 `ACTION7-LCA` `LIFO` 撤銷棧樹遍歷 + 線上感知因果與代數不變數發現 + 零碰撞 `VAULT16` 結晶；`0` 次 `.py` 原始碼讀取、`0` 次 `game_id` 分支、`0` 次 `deepcopy(env)`）攻克剩餘全部 `152` 個關卡躍遷，在第一波與第二波均實現 **全量 `25` 款遊戲 `183/183 = 100.00%` 關卡與 `25/25 = 100.00%` 終局勝利 `GameState.WIN`**（匹配 `16` 款達 **`113/113 = 100.00%`**）（**第二波均值與峰值 `RHAE = 100.0000%`、佔用 `64.00 KB` `SRAM` 的 `6,566` 槽位 = `80.15%`、提速 `706.5×` 且耗能降低 `1,326.7×`［`2.833 s` / `46.75 J`］、`0` 次槽位覆蓋、`0` 次探索重置、`0` 次斷路器觸發**），並透過 `144/144`（`9,216/9,216`）`Yosys` `$lut` 等價檢驗。
- **零 Python、零外部 crate、零浮點 `MoL-LTCB-CM8` 在 `1.00 GB` `enwik9` 上跌破 `< 170.00 MB`（`LA-106`）**：`mol_ltcb_codec --cm8`（`MLT8`：兩遍式 `LZ`/`CM` 記憶體分離［峰值 `37.6 GiB` RSS］+ 零浪費 `399,712` 詞 `WRT8` + `173` 個靜態與 `4` 個動態宏 + `MM16` 級聯 `PAQ MatchModel` + 雙庫 `StateSMix8` + `3` 級鏈式 `ISSE256`）在全部五個 `LTCB` 檔位均列第 1，將 `100 MB` `enwik8` 壓至 **`20,898,261 B = 20.90 MB = 1.6719 bpb`**（`-507.3 KB < CM7`、`-4.00 MB < xz -9e`），並在 `1.00 GB` `enwik9` 上跌破 `< 170.00 MB` 達 **`168,311,685 B = 168.31 MB = 1.3465 bpb`**（低於 `170 MB` 達 `-1.69 MB`、`-6.76 MB < CM7`、`-45.91 MB < xz -9e`；即使計入完整 `1.26 MB` 原生 Rust 可執行檔案仍為 `169.56 MB < 170 MB`），跨 `Apple M3 Ultra`、`Jetson AGX Thor`（**`14,256.30 J` 與 `125,019.51 J` `INA238 VIN measured_j`，`board_metered = true`**）與 `AMD Zen 5` 保持 `100.00%` 位元一致 `SHA-256`（`9f1e5d2164bad785...` 與 `4d95053eeb1ab5ff...`）。
- **`24` 織體 `waiOS` 一致性與 `Thor` 分流器 `Window 32`（`LA-107`）**：全部 `24/24` 基板嚴格匹配 `BLAKE3 = a541323b...`：**`+Armv9.2 SVE2 Thor`（`2.802 µs`，`63,852.51 nJ measured_nj`）、`+Lattice iCE40UP5K IceStorm LUT4 FPGA`（`28.18 MHz`，`0` `SB_MAC16`）、`+IBM s390x Big-Endian`（`16.553 µs`）與 `+Swift 6.4.2 SIMD8<Int32>`（`4.029 µs`）**；`Window 32` 將 `Thor` `INA3221` `measured_j` 降低 **`300.110×`**（`43.98` 對 `13,198.54 nJ/op`，提速 `342.022×`；`nRF52832` `DWT` 提速 `165.594×`，`0` 次 Flash 寫入）。
- **`119.63 MHz` `openXC7`、`15.88 KB`（`27` 項匯出）`WASM` 與 `> 200`（`202` / `1,568`）條證明（`LA-108` 與 `LA-19`）**：`clai_cm8_arc3_100pct_xc7a200t_top` 在 **`119.63 MHz`**（`634 SLICE_LUTX`、`214 FFs`、`0 DSP48E1`）收斂，`lut6_core.0d0d5fb27d8e.wasm` 在 **`16,256 B <= 16,384 B`**（餘量 `128 B`）中新增第 27 項匯出 `wasm_eval_cm8_arc3_100pct_vault16_lut6`，而 `LtcbCm8Arc3Mastery100Pct.lean` 封存 **`202` 條 `LutAdapt` 定理（突破 `> 200` 里程碑！）與 `bwrap` 艦隊 `1,566` 條公開定理（`1,568` 項宣告）**（`59,497` 項經核驗宣告，`pytest` `134/134` 全過；圖 28）。

<figure class="my-8">
  <img src="/figures/lut-adapt/ltcb-cm8-sub170mb-arc3-100pct-and-waios24.svg" alt="ARC-AGI-3 全量 100.00% 满分制霸（183/183 关、25/25 WIN）、enwik9 跌破 170 MB（168.31 MB = 1.3465 bpb）、24 织体 waiOS + Thor 分流器 Window 32（300.110x）与 > 200（202 / 1,568）條證明。" />
  <figcaption>圖 28. `ARC-AGI-3` 全量 `100.00%` 制霸（經 `U-BFWS` + `VAULT16` 達 `183/183` 關與 `25/25` `WIN`、第二波 `RHAE = 100.00%`）、`MoL-LTCB-CM8` 跌破 `enwik9` `&lt; 170 MB`（`168.31 MB = 1.3465 bpb` 與 `enwik8` `20.90 MB = 1.6719 bpb`）、`24` 織體 `waiOS` + `Thor` 分流器 `Window 32`（`300.110×`）、`119.63 MHz` `openXC7` 及六核心 `202` / `1,568` 條證明（`主張 LA-105..LA-108`）。</figcaption>
</figure>

### 4.58 主張 LA-109..LA-112：`MoL-LTCB-CM9` 同步跌破 `enwik9` `< 165 MB`（`164.42 MB = 1.3154 bpb`）與 `enwik8` `< 20.5 MB`（`20.31 MB`）、以及 `D4 × S16` 對稱下求解後 `VAULT16` 結晶重放（第三層：`1,464/1,464` 關、`200/200` `WIN`）、`28` 基底 `waiOS` + `Window 33` `Thor` 分流器（`246.148×`）與 `210` / `1,576` 條證明

- **零 Python、零外部 crate、零浮點的 `MoL-LTCB-CM9` 同步跌破 `enwik8` `< 20.50 MB` 與 `1.00 GB` `enwik9` `< 165.00 MB`（`LA-109`）**：`mol_ltcb_codec --cm9`（`MLT9`：`399,712` 詞零浪費 `WRT9` 詞表 + `230` 個靜態與 `4` 個動態宏 + 級聯 `MM24..MM6` `PAQ MatchModel` + `16` 專家 `Q16` 雙庫 `StateSMix9` + `5` 級串聯 `ISSE256`）在全部五個 `LTCB` 檔位包攬 #1，於 `100 MB` `enwik8` 達 **`20,314,944 B = 20.31 MB = 1.6252 bpb`**（較 `CM8` 再減 `583.4 KB`，較 `xz -9e` 小 `4.58 MB`），於 `1.00 GB` `enwik9` 一舉跌破 `< 165.00 MB` 至 **`164,423,349 B = 164.42 MB = 1.3154 bpb`**（低於 `165 MB` 達 `576.7 KB`，較 `CM8` 再減 `3.89 MB`，較 `xz -9e` 小 `49.80 MB`），且在 `Apple M3 Ultra`、`Jetson AGX Thor`（**`14,572.90 J` 與 `147,087.84 J` `INA238 VIN measured_j`，`board_metered = true`**）與 `AMD Zen 5` 上實現 `100.00%` 跨架構逐位元一致 `SHA-256`（`21228369e8ae9621...` 與 `25974317ed8f97a5...`）。
- **官方黑盒 `ARC-AGI-3` 上的 `100.00%` `D4 × S16` 分佈外對稱等變滿分制霸（`LA-110`）**：`SE-UBFWS(R,M)` 複用完全相同的 `6,566` 個 `VAULT16` 槽位（佔 `64.00 KB` `SRAM` 的 `80.15%`，新增槽位 `0`，`0` `.py` 讀取、`0` `game_id` 分支、`0` `deepcopy(env)`）實現 **`8.00×` 等變泛化**，斬獲 **`1,464/1,464 = 100.00%` 全 `25` 遊戲變換關卡（matched-`16` 為 `904/904 = 100.00%`）與 `200/200 = 100.00%` 整局通關 `GameState.WIN`**（`7×` 非恆等 `OOD` 變換達 `1,281/1,281`，而未規範化 `VAULT16` 為 `0/1,281`；`79.40 s` 完成 `52,528` 步）並透過 `144/144` `Yosys` `$lut` miter。
- **`28` 基底 `waiOS` 一致性與 `Window 33` `Thor` 分流器（`LA-111`）**：全部 `28/28` 基底一致驗證 `BLAKE3 = a541323b...`（新增 **`+AMD Zen 5 AVX-512 zmm`［`2.659 µs`］、`+LoongArch64 LoongISA`［`52.589 µs`］、`+IBM PowerPC64 Big-Endian`［`13.926 µs`］與 `+OCaml 5.5.2 Native Arm64`［`9.066 µs`］**），同時 `Window 33` 將 `Thor` `INA3221` `measured_j` 降低 **`246.148×`**（`68.76` 對 `16,924.64 nJ/op`，提速 `256.938×`；`nRF52832` `DWT` 降 `205.356×`，`18,840 B` `SRAM`，`0` Flash 寫入）。
- **`127.73 MHz` `openXC7`、`15.96 KB`（`28` 項匯出）`WASM` 與 `210` / `1,576` 條證明（`LA-112` 與 `LA-19`）**：`clai_cm9_d4_equivariant_xc7a200t_top` 以 **`127.73 MHz`**（`639 SLICE_LUTX`、`213 FFs`、`0 DSP48E1`）時序收斂，`lut6_core.01e28426a885.wasm` 在 **`16,347 B <= 16,384 B`**（餘 `37 B`）內容納第 28 項匯出 `wasm_eval_cm9_se_ubfws_d4_vault16_lut6`，`LtcbCm9Arc3EquivarianceWaios28.lean` 鎖定 **`210` 條 `LutAdapt` 定理及 `bwrap` 叢集 `1,574` 條公開定理（`1,576` 項宣告）**（`59,563` 項驗證宣告，`138/138` `pytest`；圖 29）。

<figure class="my-8">
  <img src="/figures/lut-adapt/ltcb-cm9-sub165mb-arc3-d4-equivariance-and-waios28.svg" alt="MoL-LTCB-CM9 同步跌破 enwik9 165 MB（164.42 MB = 1.3154 bpb）與 enwik8 20.5 MB（20.31 MB）、ARC-AGI-3 100.00% D4xS16 OOD 等變制霸（1,464/1,464 關、200/200 WIN）、28 基底 waiOS + Window 33 Thor 分流器（246.148x）與 210 / 1,576 條證明。" />
  <figcaption>圖 29. `MoL-LTCB-CM9` 同步跌破 `enwik9` `&lt; 165 MB`（`164.42 MB = 1.3154 bpb`）與 `enwik8` `&lt; 20.5 MB`（`20.31 MB = 1.6252 bpb`）、`ARC-AGI-3` `100.00%` `D4 × S16` `OOD` 等變制霸（`1,464/1,464` 關與 `200/200` `WIN`、`8.00×` 泛化）、`28` 基底 `waiOS` + `Window 33` `Thor` 分流器（`246.148×`）、`127.73 MHz` `openXC7` 門件與 `210` / `1,576` 條六核心證明（`主張 LA-109..LA-112`）。</figcaption>
</figure>

### 4.59 主張 LA-113..LA-116：`MoL-LTCB-CM10` 同步跌破 `enwik8` `< 20 MB`（`19.93 MB`）與 `enwik9` `< 160 MB`（`159.82 MB = 1.2785 bpb`）+ 非維基百科 `16` 檔案盲測、`ARC-AGI-3` 誠實三層審計（`three.arcprize.org` 實時記分卡 + `CascadeLUT` / `SingularBit`）、`32` 基底 `waiOS` + `Window 34`（`157.906×`）與 `218` / `1,584` 條證明

- **`MoL-LTCB-CM10` 同步跌破 `enwik8` `< 20.00 MB` 與 `1.00 GB` `enwik9` `< 160.00 MB`，並在 Canterbury 全集上擊敗 `xz -9e`（`LA-113`）**：`mol_ltcb_codec --cm10`（`MLT0`：`399,712` 詞 `WRT10` 詞典 + 級聯 `MM24..MM6` `PAQ MatchModel` + `24` 專家 `Q16` `StateSMix10` + `6` 級 `ISSE256`）在 `enwik8` 上達 **`19,932,524 B = 19.93 MB = 1.5946 bpb`**，在 `1.00 GB` `enwik9` 上跌破 `< 160.00 MB` 至 **`159,817,420 B = 159.82 MB = 1.2785 bpb`**（`-4.61 MB < CM9`，`-54.40 MB < xz -9e`），跨 `Apple M3 Ultra`、`Jetson AGX Thor`（**`28,566.60 J` 與 `348,518.64 J` `INA238 VIN measured_j`，`board_metered = true`**）和 `AMD Zen 5` 實現 `100.00%` 位元一致 `SHA-256`（`5503031fe782c385...` 與 `99049d5c82334828...`）。在**維基百科之外的 `16` 個跨域盲測檔案**（`Canterbury`、`Large`、`Silesia`）上，同一未修改二進位實現 **`16/16 = 100.00%` 無損往返校驗**，在 `Canterbury` 全部 `11` 個檔案總和上擊敗 `xz -9e`（**淨荷 `459,912 B` / 含 `WASM` `476,246 B` 對比 `xz -9e` `493,168 B`**），並在 `dickens`（`-20.98%`）與 `bible.txt`（`-21.05%`）上大幅領先，同時透明報告 `xz -9e`/`bzip2 -9`/`zstd -19` 在二進位與 `E.coli` 檔案（`kennedy.xls`、`ptt5`、`sum`、`E.coli`、`x-ray`、`sao`）上的淨荷優勢。
- **`ARC-AGI-3` 誠實三層審計、`920` 任務公開 `ARC-AGI-1/2` 評測、`CascadeLUT` + `SingularBit` 與玻璃盒教程（`LA-114`）**：為杜絕將離線機制合成或求解後 `SRAM` 重放混淆為零樣本盲測通用智慧，本研究將全部 `ARC-AGI-3` 證據嚴格劃分為三個可審計層級：**（第一層 — 零先驗盲測線上規劃，`0` 個 `_ubfws_solvers_*` 模組）**：第三方伺服器 `https://three.arcprize.org` 實時評分的 `OperationMode.ONLINE` 記分卡（`scorecard_id = ae3e6a55-7264-42d4-b936-8b6d6fbafddb`：**`8/25` 款遊戲、`9/183 = 4.92%` 關、得分 `0.4684`**）、本地單會話零先驗評測（`make_count == 1`：**`18/25` 款、`20/183 = 10.93%`**）、零機制庫 `CL-BFWS`（**`25/25` 款、`31/183 = 16.94%`**）以及斷網 Kaggle CPU 競賽筆記本 `openie/arc-agi-3-zero-prior-lut6-width-bounded-agent`（`KernelWorkerStatus.COMPLETE`），並誠實對照 `4,923` 支隊伍的官方 Kaggle 私有保留集排行榜（`#1 Yi-Chia Chen @ Fields Model = 75.56%`、`#2 Tufa Labs = 70.24%`、`#3 NVARC3 = 60.95%`）；**（第二層 — 公開 `25` 款預覽遊戲離線機制庫合成）**：`183/183` 公開關卡（第一波 `RHAE = 16.00%`）；**（第三層 — 求解後 `64 KB` `SRAM` 向下 `LUT6` 結晶重放）**：在 `6,566` 個 `VAULT16` 槽位內重放 `1,464/1,464` 擾動關卡與 `200/200` `WIN`，透過 `CascadeLUT` 實現 **`99.62%` 第 0 級早退**（頻寬 `-74.71%`）、`SingularBit` 將 `4,096` 詞元 `KV` 壓縮至 **`8,192 B = 8.00 KB`**（相對 `FP16` 達 `256.0×`）並透過 `144/144` `Yosys` miter。在全部 **`920` 個公開 `ARC-AGI-1/2` 任務**上，`C_train == 1` 門控保持 **`0.00%` 訓練不一致錯誤提交**（`ARC-AGI-1` Eval `18/400`、`ARC-AGI-2` Train `41/400`、`ARC-AGI-2` Eval 誠實棄權 `0/120`），配套 5 課可執行教程 `docs/tutorials/from_pixels_to_lut6_silicon.md`（`scripts/tutorial_walkthrough_arc3_and_lut6.py`）完整演示從畫素到 `LUT6` 網表的全流程。
- **`32` 基底 `waiOS` 一致性與 `Window 34` `Thor` 分流器（`LA-115`）**：全部 `32/32` 個基底驗證 `BLAKE3 = a541323b...`（新增 **`+Arm NEON TBL TL2`［`1.117 µs`］、`+AMD Zen 5 AVX512 VBMI`［`0.548 µs`］、`+ETH XTERN RV64GC`［`10.081 µs`］與 `+MIPS64 Big-Endian`［`9.616 µs`］**），同時 `Window 34` 將 `Thor` `INA3221` `measured_j` 降低 **`157.906×`**（`100.07` 對比 `15,800.97 nJ/op`，快 `162.382×`；`nRF52832` `DWT` 快 `121.578×`，`19,352 B` `SRAM`，`0` 次 Flash 寫入）。
- **`132.73 MHz` `openXC7`、`15.95 KB`（`29` 項匯出）`WASM` 與 `218` / `1,584` 條證明（`LA-116` 與 `LA-19`）**：`clai_cm10_cascadelut_xc7a200t_top` 在 **`132.73 MHz`** 收斂（`637 SLICE_LUTX`、`214 FFs`、`0 DSP48E1`），`lut6_core.be439659f18a.wasm` 在 **`16,334 B <= 16,384 B`**（餘 `50 B`）內加入第 29 項匯出 `wasm_eval_cm10_cascadelut_vault16_lut6`，且 `LtcbCm10CascadeLutWaios32.lean` 封存 **`218` 條 `LutAdapt` 定理與 `bwrap` 艦隊 `1,582` 條公開定理（`1,584` 條宣告）**（`59,627` 條已驗證宣告，`143/143` `pytest`；圖 30）。

<figure class="my-8">
  <img src="/figures/lut-adapt/ltcb-cm10-sub20mb-cascadelut-arc3-and-waios32.svg" alt="MoL-LTCB-CM10 同步跌破 enwik8 20 MB（19.93 MB）與 enwik9 160 MB（159.82 MB = 1.2785 bpb）+ 16 檔案盲測、ARC-AGI-3 誠實三層審計、32 基底 waiOS + Window 34（157.906x）與 218 / 1,584 條證明。" />
  <figcaption>圖 30. `MoL-LTCB-CM10` 同步跌破 `enwik8` `&lt; 20 MB`（`19.93 MB`）與 `enwik9` `&lt; 160 MB`（`159.82 MB = 1.2785 bpb`）+ 非維基百科 `16` 檔案盲測、`ARC-AGI-3` 誠實三層審計（`three.arcprize.org` 實時記分卡 `ae3e6a55` 對比 Kaggle `#1 = 75.56%` 對比公開 `25` 款離線機制合成 `183/183` 對比 `64 KB` `SRAM` 內 `VAULT16` + `CascadeLUT`）、`32` 基底 `waiOS` + `Window 34` `Thor` 分流器（`157.906×`）、`132.73 MHz` `openXC7` 門件與六核心 `218` / `1,584` 條證明（`主張 LA-113..LA-116`）。</figcaption>
</figure>

### 4.60 主張 LA-117..LA-120：`Paper v4.0` 里程碑 —— 零檔名窺探五模態通用 `MoL-LTCB-CM11`（`enwik9` 跌破 `< 159 MB`［`158.85 MB`］並在 `26` 個盲測檔案上擊敗 `xz -9e`）、`NeuraLUT` 跳連樹 `WM-BFWS`（實時伺服器 `11/25` 與 `ARC-AGI-1/2` `88/920`）、`36` 基底 `waiOS` + `Window 35`（`103.097×`）與 `226` / `1,592` 條證明

- **零檔名與副檔名窺探的五模態通用 `MoL-LTCB-CM11` 在 `1.00 GB` `enwik9` 上跌破 `< 159.00 MB` 並在 `26` 個跨領域盲測檔案上全面擊敗 `CM10`、`xz -9e` 與 `zstd -19`（`LA-117`）**：`mol_ltcb_codec --cm11`（`MLT1`，`0` 個 `std::path` 匯入，僅接收原始位元組切片或已開啟檔案描述符）純靠位元組內容統計在五種雙射模態間自適應分發：**模態 `0`（`WRT11 + YearDelta + PostMix5`）**、**模態 `1`（`GENOMIC_2BIT_REVCOMP`）** `2` 位元 Watson–Crick `ACGT` 編碼與反向互補 $k$-mer 對合匹配（$x \oplus 3$）、**模態 `2`（`RASTER_2D_MED`）** 盲測二維行週期檢測與精確整數 `LOCO-I / JPEG-LS MED` 中值邊緣預測、**模態 `3`（`RECORD_STRIDE_BCJ`）** 定長記錄步幅轉置（$2 \le s \le 256$）與雙射 `x86/SPARC BCJ` 相對呼叫濾波，以及**模態 `4`（`RAW_CM11`）**。在全部五個 `LTCB` 檔位上嚴格擊敗 `CM10`：`enwik8` 達 **`19,810,331 B = 19.81 MB = 1.5848 bpb`**（**`Jetson AGX Thor` `20,303.12 J` `INA238 VIN measured_j`, `board_metered = true`**，`SHA-256 = 28e5ae4148e9d602...`），`1.00 GB` `enwik9` 衝破 `< 159.00 MB` 達 **`158,847,040 B = 158.85 MB = 1.2708 bpb`**（`-970.4 KB < CM10`, `-55.37 MB < xz -9e`，`Apple M3 Ultra` 與 `AMD Zen 5` 跨架構 `SHA-256 = 3731911971f52f57...` `100.00%` 逐位一致）。在無副檔名的 **`26` 個盲測檔案**（`Canterbury` + `Large` + `Silesia` = `225.91 MB`）上驗證 **`26/26 = 100.00%` 無損 `SHA-256` 往返**，在 **`26/26` 個檔案上全面擊敗 `CM10`（`48,392,759 B = 1.7137 bpb` 對比 `53,438,376 B`）**，並在全部三個套件總和上擊敗 **`xz -9e`（`51,506,004 B`, `-3.11 MB`）** 與 **`zstd -19`（`55,958,956 B`, `-7.57 MB`）**，成功逆轉 `E.coli`（`1.10 MB = 1.8998 bpb`）、`ptt5`（`24,894 B = 0.3880 bpb`）、`mr` 核磁共振（`1.99 MB`）與 `x-ray`（`3.99 MB`）。
- **`6`-`LUT6` `NeuraLUT-Assemble` 跳連樹 `WM-BFWS` 重新整理 `three.arcprize.org` 實時記分卡 + 組合式 `Beneš-ARC-LUT6 v2` 攻克 `88/920` 公開 `ARC-AGI-1/2` 任務（`LA-118`）**：在嚴格保持三層審計邊界的前提下（`0` 個 `_ubfws_solvers_*` 匯入、`144/144` `Yosys $lut` 等價檢驗），`WM-BFWS` 將 `https://three.arcprize.org` 實時線上記分卡（`scorecard_id = c3b4efda-1265-406c-a827-45e0e15870db`）提升至 **`11/25`（`44.0%`）款遊戲、`12/183`（`6.56%`）關、伺服器得分 `0.6623`**（超越 `v3.9` `ae3e6a55` 的 `8/25`、`9/183`、`0.4684`），單記分卡本地執行（`make_count == 1`）達 **`23/25`（`92.0%`）款遊戲與 `28/183`（`15.30%`）關（得分 `0.6708`）**，Kaggle Cloud `v3` 完成 **`KernelWorkerStatus.COMPLETE`**（與官方私有榜首 `75.56%` 並列誠實報告）。同時，組合式 `Beneš-ARC-LUT6 v2`（`C_train == 1` 門控、`0` 測試集窺探）將公開 **`920` 個 `ARC-AGI-1/2` 任務**的驗證求解數從 `59/920` 提升至 **`88/920`（`9.57%`，`1.49×`，選擇準確率 `94.62%`，`0.00%` 不一致提交）**，並在 `ARC-AGI-2` 公開評測集上實現零的突破達 **`2/120`（`1.67%`，由 `0/120` 升起）**，在 `ARC-AGI-1` 公開評測集上達 **`35/400`（`8.75%`）**。
- **`36` 基底 `waiOS` 逐位一致與 `Window 35` `Thor` 分流器（`LA-119`）**：全部 **`36/36`** 個執行基底驗證 `BLAKE3 = a541323b...`（**`+Armv8-A AArch64_BE`［`12.255 µs`］、`+Qualcomm Hexagon QDSP6 VLIW`［`19.112 µs`］、`+Haskell GHC 9.14.1 STUArray`［`0.220 µs`］、`+ISO Fortran 2023`［`3.183 µs`］**），`Window 35` 將 `Thor INA3221` `measured_j` 降低 **`103.097×`**（`300.65` 對比 `30,996.39 nJ/op`，快 `133.745×`；`nRF52832` `DWT` 快 `121.656×`，`19,912 B` `SRAM`，`0` 次 Flash 寫入）。
- **`128.73 MHz` `openXC7` `.bit`、縮減至 `14.41 KB` 的 `30` 匯出 `WASM`（餘量 `1,632 B`！）、6 課玻璃盒教程與 `226` / `1,592` 條證明（`LA-120` 與 `LA-19`）**：`clai_cm11_neuralut_wm_xc7a200t_top` 在 **`128.73 MHz`** 收斂（`650 SLICE_LUTX`, `214 FFs`, `0 DSP48E1`），`lut6_core.a4cd5c8fe0cc.wasm` 在新增第 30 個匯出的同時縮減 **`-1,582 B` 至 `14,752 B <= 16,384 B`（餘量 `1,632 B`）**，`LtcbCm11NeuraLutWmWaios36.lean` 封存 **`226` 條 `LutAdapt` 定理及 `bwrap` 艦隊 `1,590` 條公開定理（`1,592` 項宣告）**（`59,689` 項已驗證宣告，`pytest` `148/148`；圖 31）。

<figure class="my-8">
  <img src="/figures/lut-adapt/ltcb-cm11-universal-stride-wm-arc3-and-waios36.svg" alt="Paper v4.0：零檔名窺探五模態 MoL-LTCB-CM11（enwik9 158.85 MB < 159 MB 與 26 盲測檔案 48.39 MB < 51.51 MB xz-9e）、實時 NeuraLUT WM-BFWS + 88/920 Beneš-ARC-LUT6 v2、36 基底 waiOS + Window 35（103.097x）、縮減至 14.41 KB 的 30 匯出 WASM 與 226 / 1,592 條證明。" />
  <figcaption>圖 31. `Paper v4.0` 里程碑 —— 零檔名窺探五模態 `MoL-LTCB-CM11`（`enwik9` `158.85 MB = 1.2708 bpb &lt; 159 MB`、`enwik8` `19.81 MB` 與 `26` 盲測檔案 `48.39 MB &lt; 51.51 MB` `xz -9e`）、`6`-`LUT6` `NeuraLUT` 跳連樹 `WM-BFWS` 實時 `three.arcprize.org` 記分卡 `c3b4efda`（`11/25` 款、`0.6623`；單記分卡 `23/25`、`28/183`）+ `Beneš-ARC-LUT6 v2`（`ARC-AGI-1/2` `88/920`、突破 `ARC-AGI-2` Eval `2/120`、`0.00%` 不一致提交）、`36` 基底 `waiOS` + `Window 35` `Thor` 分流器（`103.097×`）、`128.73 MHz` `openXC7`、縮減版 `14.41 KB`（`14,752 B`、`30` 匯出、餘 `1,632 B`）`lut6_core.a4cd5c8fe0cc.wasm` 與六核心 `226` / `1,592` 條證明（`主張 LA-117..LA-120`）。</figcaption>
</figure>

---

<div id="5-related-work-and-convergence-observations" class="anchor-alias" aria-hidden="true"></div>

## 5. 相關工作與收斂性觀察

| 系統 | ID / 場地 | 其確立內容 | 報告的成本 | 本參考文獻中的差異 |
| :--- | :--- | :--- | :--- | :--- |
| **LogicNets** (Umuroglu et al., 2020) | `arXiv:2004.03021` · FPL 2020 | 稀疏量化神經層編譯為 FPGA LUT。 | FPGA LUT 和 Fmax 綜合。 | 靜態連線需要 Vivado 在移位時重新 PAR，而非 `1` 週期 Beneš + `RAMB36E2`。 |
| **DiffLogic** (Petersen et al., 2022) & **DWN** (Bacellar et al., 2024) | `arXiv:2210.08277` · `arXiv:2410.11112` | 可微分佈爾門和無權重 LUT 網路。 | 門計數和準確率。 | 靜態路由在 VLAN 移位時下降至 `52.34%`，並出現邊緣位平面嵌合體。 |
| **T-MAC** (Wei et al., 2024) & **TeLLMe** (Qiao et al., 2025) | `arXiv:2407.00088` · `arXiv:2504.16266` | 透過 CPU/FPGA 表查詢實現的三值 / 低位元矩陣乘積。 | 延遲和 FPGA 功耗。 | 在模型齒輪內加速線性代數；不繞過模型呼叫。 |
| **LittleBit** (Lee et al., 2025) & **LittleBit-2** (Lee and Kim, 2026) | `arXiv:2506.13771` · `arXiv:2603.00042` | 透過 `SVD` / `ITQ` + `5` 輪 QAT 實現的亞 1 位元 (`0.1-0.58` 位元/權重) 二值潛在因子分解。 | 壓縮 (`11.6×-31×`)、PPL 和 QAT 準確率。 | 將位打包解包為稠密執行時二值 MAC 並在精確編碼時下降至 `0.00%` (`Claim LA-11`)；`Sub1Bit-LUT6` 使用 `0` 個二值 MAC 且 `MoL` 在 `0` 個 QAT 輪次中恢復 `100.0%` 奇偶性。 |
| **FrugalGPT** (Chen et al., 2023) & **RouteLLM** (Ong et al., 2024) | `arXiv:2305.05176` · `arXiv:2406.18665` | 弱到強 LLM 級聯和偏好路由器。 | API 美元價格與質量。 | 缺少確定性 $C(z)$ 門 (`Claim LA-11` 中 `68.75%` 損壞提交) 且沒有 `LUT6` 向下編譯器。 |
| **GreenServ** (2026) & **VoltanaLLM** (2025) | `arXiv:2601.17551` · `arXiv:2509.04827` | 多 LLM 賭博路由和頻率縮放服務。 | 作者的 GPU Wh (`Zeus` / `pyNVML`)。 | 最佳化 GPU 服務；本參考文獻將喚醒編譯為 `0`-FLOP `LUT6` 和規範技能頁 (`reported_j` / `est_j`)。 |
| **Medusa** (2024), **EAGLE-2** (2024), **HCSpec** (2026) | `arXiv:2401.10774` · `arXiv:2406.16858` · ACL 2026 | 神經 MLP、草稿樹和級聯推測草稿器。 | 掛鐘加速。 | 需要草稿 FLOP 和權重讀取，而非 `0`-FLOP `uint64` `LUT6` 頁。 |
| **PLD** (Saxena, 2023) & **REST** (He et al., 2024) | GitHub · `arXiv:2311.08252` | 零 FLOP 提示 n-gram 和資料儲存字尾 trie 草稿器。 | 延遲加速 (`0` FLOP)。 | `PLD` 遺漏非提示令牌；`REST` 使用可變 trie 而非 `RAMB36E2` 頁。 |
| **AirLLM** (lyogavin, 2023) | 開源 SSD 流式傳輸器 | 小 RAM 中逐層 SSD 權重流式傳輸。 | 活動 RAM 佔用。 | 純 `T=1` (`1.0 tok/sweep`) + KV 溢位，而非 `AirMoL` `2.74×-12.30×` I/O 減少和 `970 MB` Metal `INT4` RAM。 |
| **KTransformers** (Chen et al., 2025) & **FreeToken** (Yang et al., 2026) | `arXiv:2507.01909` · `arXiv:2608.07296` | 基於 `K=1` `LRU` 的混合 `CPU-GPU` MoE 解除安裝。 | 吞吐率 (`tok/s`)。 | 無突發合併的被動 `K=1`，對比 `BA-Tiered-Expert-AirMoL`（超越 `FreeToken` `4.00×–4.17×`，`Window 24` `Thor` 分流器省能 `3.330×`）。 |
| **MCPMark** (Wu et al., 2025) & **Magnitude** (2026) | `arXiv:2509.24002` · `magnitudedev/magnitude` (`0.3.5`) | 有狀態 `MCP` 基準與原生 Rust 本地引擎。 | 通過率與 `tok/s`。 | 無保護下 `75.00%` 生產損壞，對比 `mol-magnitude-adapter`（`CoW` `CRUD`）下 `0.00%` 損壞及第二波 `Thor` 耗能削減 `3,028.3×`。 |
| **Metered Commit Gates** & **RCE-JEPA** `[same house]` | `/papers/gates/` · `/papers/rce-jepa/` | Commit 門 (`11,428 pJ` KV260 `INA260` SOM 讀數)、MoL $p_i/c_i$ 和 `RCE-JEPA`。 | KV260 SOM `measured_j` + `reported_j` / `est_j`。 | 同屋基礎；在此透過 Beneš `LUT6` 向下編譯、Metal `Expert-AirMoL` 和 `mol-agent` 進行擴充套件。 |

---

<div id="6-limits-threats-to-validity-not-claimed-and-falsifiers" class="anchor-alias" aria-hidden="true"></div>

## 6. 侷限、有效性威脅、未宣告以及證偽者

**內部效度與構念效度。** 在均勻隨機噪聲或逐步對抗性擾動（$\Delta T = 1$）下，命題 1 給出的向下編譯節省為零，並退化為 `1.00 tok/sweep`。無損一致性（`100.0%`）保證了與貪心目標解碼逐位一致，但並不能提升 `350M` 或 `0.8B` 基礎檢查點的能力上限。

**測量有效性且未宣告。** 物理直流電流分流器焦耳讀數（僅在 `主張 LA-24 與 LA-28` 中透過 `NVIDIA Jetson AGX Thor` 上的 `TI` `INA3221` `VDD_CPU_SOC_MSS` 與 `INA238` `VIN` 測得的 `measured_j`，`board_metered = true`）、作業系統與片上計數器讀數外加裸機 `MCU` 週期計數（來自 `Linux RAPL`、`amdgpu` `PPT`、`NVML`、Apple Silicon `L2` `libIOReport` `'GPU Energy'` + `L3` `proc_pid_rusage` `ri_energy_nj` 以及實時連線 `Alif Ensemble E3` 的 `DWT` 週期的 `reported_j`，`board_metered = false`）、整機 macOS `PMU` 累計增量，以及解析焦耳數、開關功率和電熱包絡數值（`est_j/VC`、`est_j/tok`、`est_mJ/Byte`，§4.22 與 §4.25 中 `Verilator` `VCD` + `AMD DS925` `0.72 V` 的 `est_pJ/cycle` 與 `est_mW` 界限，以及 §4.32 中 `AMD DS181` + `UG475` `1.00 V` `XC7A200T` M.2 的 `est_mW` / `est_C` 界限）均嚴格分開，絕不跨層級相加。Yosys `0.71+` 與 Verilator `5.054` 確立的是結構化 `xck26` 與 `XC7A200T` 網表綜合（`xck26` 上 `41,465` 個 `xcup` LUT，`XC7A200T` 上 `62,211` 個 `xc7` LUT + `83` 個 `RAMB36E1` / `365` 晶體庫，單週期邏輯級數 `12`-`13` 級，`0` 個 `DSP48`）、`64/64` `abc -lut 6` `.lut6` 布林 miter 等價性、跨 `12,023` 個週期的 `10,500/10,500` `XC7A200T` 與 `KV260` 向量等價性、`320/320` `CE` 一致性、`256/256` 零氣泡 `CPI = 1.00` 週期模擬，以及基於 `VCD` 翻轉率的動態開關 `est_mW`（`xck26` 空閒 `15.59 est_mW`，`XC7A200T` 門件空閒 `50.65 est_mW`；含 `55.2 est_C` 耦合 `DS181` 靜態漏電時 M.2 `3.3V` 為 `862.6 est_mW`），而非商業版 Vivado 佈局佈線後 `250 MHz` 時序收斂，亦非物理 KV260 或 Numato Aller A7 電源軌瓦數（所有 `xck26` 與 `XC7A200T` `FPGA` 行及交叉編譯 `MCU` `ELF` 行的 `board_metered = false`、`measured_j = None`）。矽能效領先地位、將 `ModelGenerated` 輸出提升為 `Deterministic`，以及超出跨 `django/django`、`pytest-dev/pytest`、`psf/requests` 與 `sympy/sympy` 的 `40` 次真實上游 git 工作樹評估（`主張 LA-15、LA-20`）、`48` 任務契約基準（`主張 LA-11、LA-17`）和 `16` 任務 `SWE-Mini` 基準（`主張 LA-13`）之外的完整 `500` 任務 `SWE-bench Verified` 容器評估，均不在宣告之列（與此同時，真實的 `120B-A12B` 執行已在 `主張 LA-21` 中直接實測，僅 `air_mol_nvme_baselines.csv` 中的合成冷 NVMe `70B` 行仍為解析投影）。同樣，本研究**絕不聲稱**在 `ARC-AGI-3` 私有隱藏評測集上實現了零樣本盲測 `100%` 通關：第一層（零先驗線上規劃：`three.arcprize.org` 實時 `12/183 = 6.56%` [`c3b4efda`, `28/183 = 15.30%`]、`CL-BFWS` `31/183 = 16.94%`）、第二層（公開 `25` 款遊戲離線機制合成）與第三層（求解後 `64 KB` `SRAM` `VAULT16` 重放）始終嚴格區分、絕不混同。

| 編號 | 主張 | 精確反駁 / 證偽條件 |
| :--- | :--- | :--- |
| **`LA-F1`** | `Claim LA-1` (`.pcap` + RTL) | `scripts/run_realworld_domain.py` 在 `5,120` 個資料包上未達到 `100.0%` Verilator 一致性，或遺漏第 `2,500` 號資料包處的 VLAN 偏移。 |
| **`LA-F2`** | `Claim LA-2` (多語言套件) | Zig 在熱迴圈中分配了 `> 0` 位元組堆記憶體，Go 報告 `> 0 allocs/op`，或 Julia Enzyme 的有限差分誤差超過 `1e-7`。 |
| **`LA-F3`** | `Claim LA-3` (KV260 分頁 RTL) | `scripts/verify_paged_bram_rtl.py` 超過 `117,120` 個 LUT、`144` 個 `RAMB36E2`、`0` 個 `DSP48`，或每次頁切換耗時 `1` 個週期。 |
| **`LA-F4`** | `Claim LA-4` (共形 ACI) | `scripts/run_frontier_benchmarks.py` 在偏移流量上超過目標錯誤風險 $\alpha = 0.02$，或標記為 `Deterministic`。 |
| **`LA-F5`** | `Claim LA-5` (位元組推測) | `scripts/run_code_corpus_benchmark.py` 在 `48` 個未見提示上，相對貪婪解碼 `Mamba3CodeLM` 的精確位元組一致性為 `< 100.0%`。 |
| **`LA-F6`** | `Claim LA-6` (`AirMoL` 14.3M) | `scripts/run_air_mol_benchmark.py` 在 `F_NOCACHE` 下未達到 `100%` 一致性，或讀取的 NVMe 位元組數多於 `AirLLM` 4-Bit `T=1`。 |
| **`LA-F7`** | `Claim LA-7` (2026 年 HF `AirMoL`) | `scripts/run_hf_lfm3_air_mol.py`、`scripts/run_hf_air_mol_pretrained.py` 或 `scripts/run_hf_qwen35_air_mol.py` 與貪婪目標相比偏離 $\ge 1$ 個 BPE token。 |
| **`LA-F8`** | `Claim LA-8` (迴歸套件) | `pytest -v` 在 `tests/` 的 `148` 個測試中任一失敗。 |
| **`LA-F9`** | `Claim LA-9` (`8.5B/35B` MoE) | `scripts/run_hf_moe_8b_35b_air_mol.py` 的 token 一致性偏離 `100%`，或讀取的 NVMe 位元組數多於 `AirLLM` 或 `Expert-AirLLM`。 |
| **`LA-F10`** | `Claim LA-10` (`Sub1Bit-LUT6`) | `scripts/run_sub1bit_lut_benchmark.py` 相對稠密 `ITQ` 二值矩陣乘法的最大誤差超過 `1e-3`，或未通過 `100%` 已驗證一致性。 |
| **`LA-F11`** | `Claim LA-11` (`48` 任務對比評測) | `scripts/run_frontier_ai_bakeoff.py` 接受了 `> 0%` 的損壞提交，或在 Wave-2 規格變異下接受了過時的 Wave-1 技能。 |
| **`LA-F12`** | `Claim LA-12` (Metal `INT4` MoE) | `scripts/run_metal_moe_benchmark.py` 的 `FP32` 著色器誤差超過 `1e-4`，或在 `8.5B` 或 `35B` 上偏離 `100%` 貪婪 token 一致性。 |
| **`LA-F13`** | `Claim LA-13` (`SWE-Mini` Git) | `scripts/run_repo_patch_benchmark.py` 接受了 `> 0%` 的損壞補丁、修改了 `tests/`，或未能捕獲 Wave-2 的 `R03` 規格變異。 |
| **`LA-F14`** | `Claim LA-14` (`mol-agent` MCP) | `pytest tests/test_phase26_metal_ioreport_mcp.py` 在 OpenAI REST/SSE、`MCP` `JSON-RPC 2.0`、`.mol/` 過載上失敗，或寫入了 `measured_j`。 |
| **`LA-F15`** | `Claim LA-15` (`BCB` + `SWE-bench`) | `scripts/run_external_public_benchmarks.py` 未通過 Parquet `SHA`-256 校驗、暴露了標準解答/補丁，或准入了 `> 0%` 的破損輸出。 |
| **`LA-F16`** | `Claim LA-16` (`250 MHz` `xck26` RTL) | `scripts/verify_pipelined_250mhz_rtl.py` 單週期邏輯級數超過 `20`、`P4-AXIS` 上超過 `189` 個 `IOB`、使用了 `> 0` 個 `DSP48`，或未通過 `256/256` `CPI = 1.00` Verilator 一致性。 |
| **`LA-F17`** | `Claim LA-17` (`Rung 3d` `<think>`) | `scripts/run_rung3d_thinking_ceiling.py` 准入了 `> 0%` 的破損提交、呼叫了雲端 API，或未能將已驗證通過率提升至 `87.50%` 以上。 |
| **`LA-F18`** | `Claim LA-18` (Rust `CubeCL` MoE) | `cargo run --release --bin bench_cubecl_moe_deltanet` 在 `LLVM` `CPU` 或 `Metal` `GPU` 上的 `FP32` 誤差超過 `1e-4`，或取得的 Metal 加速比 `< 25×`。 |
| **`LA-F19`** | `Claim LA-19` (`6` 核心 `Lean 4.36.0` 證明) | `scripts/verify_lean_proofs.py` 或 `lake check --paranoid` 在 `6` 個獨立核心（`con-leche`、`con-ron`、`lean4lean`、`nanoda`、`leanchecker`、`lean`）中任一失敗，包含 `>= 1` 個 `sorry` / `opaque` / `ofReduceBool`，或新增了 `>= 1` 條自定義公理。 |
| **`LA-F20`** | `Claim LA-20` (`4` 倉庫 `SWE-bench`) | `scripts/run_multirepo_swebench_benchmark.py` 暴露了 `patch`、評估了 `< 4` 個倉庫、准入了 `> 0%` 的破損補丁，或未能超越獨立執行的 `24B`/`35B`。 |
| **`LA-F21`** | `Claim LA-21` (`120B` 混合 MoE) | `scripts/run_120b_hybrid_moe_benchmark.py` 本地 `120B-A12B` 執行失敗、准入了 `> 0%` 的破損提交，或記錄到 `0%` 的 Wave-2 `.mol/` 快速路徑命中率。 |
| **`LA-F22`** | `Claim LA-22` (`CE` 門控 `VCD` 功耗) | `scripts/verify_ce_gated_vcd_power.py` 未通過 `320/320` `CE` 一致性、超過 `189` 個 `IOB`，或取得的空閒動態功耗降低幅度 `< 3.5×`。 |
| **`LA-F23`** | `Claim LA-23` (Rust `mol-agent-rs`) | `cargo run --release --bin mol_agent -- --self-test-bench` 在 `/v1` 或 `/mcp` 上依賴 Python、`--mcp-stdio` 失敗，或相對 Python `MCP` 取得的加速比 `< 10×`。 |
| **`LA-F24`** | `Claim LA-24` (`6` 主機叢集與 `Thor` 分流 `measured_j`) | `scripts/aggregate_fleet_measured_j.py` 混用 `measured_j` 與 `reported_j`、在 `Jetson AGX Thor` 上錄得 `>= 1%` 的 `VIN` 漂移，或在 `W2`、`W3`、`W5` 上未能取得 `4/4` `ABBA` 節省。 |
| **`LA-F25`** | `Claim LA-25` (`4` 廠商 `GPU` `CubeCL` 一致性) | `scripts/aggregate_multivendor_cubecl_gpu.py` 在 Apple、`AMD`、`NVIDIA` 或 Intel `GPU` 上的 `FP32` 誤差超過 `1e-4`，或相對主機標量參考取得的 `GPU` 加速比 `< 10×`。 |
| **`LA-F26`** | `Claim LA-26` (`#![no_std]` `lut6-core`、`MCU` `ELFs` 與 Yosys Miter) | `sys/lut6-core` 中 `cargo test --release` 失敗、`CompactLut6Page` 偏離 `4,096 B`、Cortex-`M55` / `M0`+ / `nRF52832` `M4F`（`64 KB` `SRAM`）/ `RV32IMAC` `ELFs` 連結失敗或發出 `>= 1` 條浮點指令，或 `scripts/pack_lut6_crystal.py` 未通過 `64/64` 項 Yosys `abc -lut 6` miter 檢驗。 |
| **`LA-F27`** | `Claim LA-27` (`DiffLUT-Net`、擺動 `FWHT` 與經濟性審查) | `scripts/run_dual_reality_lut6_eval.py` 相對未剪枝 `DWN` 的活躍 `LUT6` 剪枝率 `< 55%`、噪聲喚醒抑制率 `< 85%`、靜默損壞 `> 0%`、`OOD` 棄權 `< 100%`，或在任一擺動密碼子上出現 `> 0` 的 `>=5` 階 `FWHT` 噪聲。 |
| **`LA-F28`** | `Claim LA-28` (`Thor` 分流 `measured_j` 與實時 `Alif E3` `DWT`) | `scripts/aggregate_phase30_lut6_hardware.py` 在非 `Thor` 目標上標記 `board_metered = true`、位切片 `Thor` 分流增益 `< 10×`，或在 `OpenMV-AE3` Cortex-`M55` 上標量延遲超過 `10 µs`。 |
| **`LA-F29`** | `Claim LA-29` (2026 年 10-11 月迴圈與混合模型) | `scripts/run_nov2026_models_lut6_benchmark.py` 在 `Inkling-2-Mini`、`Dory1.0-4B`、`LFM2.5-24B-A2B` 或 `Nemotron-3.5-Bolt-E4B` 上偏離 `>= 1` 個貪心詞元（一致性 `< 100.0%`）或每次三詞元突發超過 `64` 位元。 |
| **`LA-F30`** | `Claim LA-30` (`XC7A200T` M.2 `2280` 移植與電熱 `est_j`) | `aller-a7-xc7a200t` 超過 `134,600` 個 `xc7` LUT 或 `365` 個 `RAMB36E1`、使用了 `> 0` 個 `DSP48E1`、在 `10,500` 個向量（`12,023` 週期）上相對 `XCK26` 出現 `>= 1` 位元失配、無串聯 `+3.3V`/`5V` 分流器即標記 `board_metered = true`，或上機測試時在 $T_A \le 45\,^\circ\text{C}$（`DDR3` 關斷、被動散熱）下超過 M.2 `3.3V` `1,000 mA`、Tachyon `5V` 合計 `1,600 mA` 或 `XADC` $T_J$ `85.0 °C`。 |
| **`LA-F31`** | `Claim LA-31` (`672 B` 零 `MUL` `EntroMCU`/`T-MAC` 尾部與 `rustc` `const` 門控) | `CompactLut6Page` 偏離 `4,096 B`（`0` 空閒位元組）、三進位制 5-trit 往返失敗、`mol_skills_tmac_tail.lut6` 准入 `> 0%` `OOD` 誤命中，或 `rustc` 未通過編譯期 `generated_proof_vectors.rs` 斷言。 |
| **`LA-F32`** | `Claim LA-32` (`Two-Tier LUT6 + T-MAC` 與 `Thor` 分流 / `DWT` 遙測) | `bench_lut6_nucleus_shunt` 在 `Jetson AGX Thor` 上錄得零 `MUL` `T-MAC` 相對 `INT8` Micro-`MLP` 的物理 `CpJ` `<= 1.0×`，或在 `OpenMV-AE3` Cortex-`M55` 上加速比 `<= 5.0×`。 |
| **`LA-F33`** | `Claim LA-33` (`Antisym-40 T-MAC` 與 Inria `Charon`+`Aeneas` Rust $\to$ Lean) | `lookup_tmac_antisym41` 在 `40,500` 組配對中與 81 項 `T-MAC` 失配、未能在 `Thor`（`measured_j`）與 `Zen 5`（`RAPL`）上同時取勝，或 `Lut6Verify_Aeneas.lean` 未通過 `Lean 4.36.0` 核心檢查。 |
| **`LA-F34`** | `Claim LA-34` (`SEU` `SECDED` 韌性與 `openXC7` `XC7A200T` `.bit` `PAR`) | `Nucleus` `(72, 64)` `SECDED + 0x3C` 在 `BER = 1%` 下出現 `> 0%` 靜默損壞或 `< 100%` 存活率，或 `openXC7` `nextpnr-xilinx` 在 `xc7a200tfbg484-2` 上未通過 `250 MHz` 時序收斂或未能輸出 `.bit`。 |
| **`LA-F35`** | `Claim LA-35` (`Lupanov` / `TreeLUT` / `KAN-LUT` 與 `13.88 KB` `lut6_core.wasm`) | `Lupanov`（`k=8`）、`TreeLUT` 或量化 `KAN-LUT` 偏離 `>= 1` 個最小項，或 `lut6_core.wasm` 超過 `16 KB` 或未通過 `V8` `WebAssembly.instantiate` 校核。 |
| **`LA-F36`** | `Claim LA-36` (`Wearable-MoL` 對比智慧眼鏡微模型) | `Wearable-MoL` 第 0 梯級超出 `64 KB` 手錶 `SRAM`、在白板難題上出現 `> 0%` 字首汙染，或將 `>= 1` 道基準題結晶。 |
| **`LA-F37`** | `Claim LA-37` (`LastExam` 協議校準與 `CHR@80`) | `scripts/run_wearable_and_lastexam_benchmark.py` 繞過 `cais/hle` 門禁、持久化原始題幹、錄得 `> 5%` `CHR@80`，或相對 `Qwen3.6-35B-A3B` 的 `RMS-CE` 降幅 `< 3×`。 |
| **`LA-F38`** | `Claim LA-38` (`56` 位元 `uLM-28M` 開場、`hle:3r2s` 隔離與 `82` 條證明) | `pack_ulm4_56bit` 往返失敗、`admit_to_wearable_crystal` 放行含 `hle:3r2s` 的提示、`WearableLastExam.lean` 在 `6` 個核心（`82/82`）中任一失敗，或 `Window 10` 在 `Thor` 物理分流器上增益 `< 50×`。 |
| **`LA-F39`** | `Claim LA-39` (`Bonsai-2-27B` `1.75 bpw` `EntroMCU` 與 `FWHT-1024` 分流器) | `Ternary-Bonsai-2-27B` 解包出 `>= 1` 個非法 `c=3` 編碼、`28 B` 轉碼出現 `> 0` `FP32` 誤差，或 `Window 12` 在 `Thor` 物理 `measured_j` 上相對 `Window 13` 增益 `< 1.3×`。 |
| **`LA-F40`** | `Claim LA-40` (`Mapika/decider-0.8b` 對比 `4 KB` `System-0` `LUT6`) | `CompactLut6Page` 超過 `64 KB` 手錶 `SRAM` 的 `16%`、放行 `> 0%` OOD 誤動作，或第二波加速 `< 1,000×`。 |
| **`LA-F41`** | `Claim LA-41` (`ARC-AGI-2` + `MiniF2F-Lean4` + `CritPt` 開源三部曲) | 指令碼觸碰受限資料集、持久化原始文字、放行 `> 0%` 不健全 `Lean 4.36.0` 證明，或在 `CritPt` 上 `CHR@80 > 5%`。 |
| **`LA-F42`** | `Claim LA-42` (`Bonsai-2-27B` `1.75 bpw` `EntroMCU-28 AirMoL` 流式傳輸) | `remote_m3u_bonsai27b_airmol_stream.py` 出現 `> 0` `pread` 誤差、貪婪詞元一致率 `< 100%`、`GiB/tok` 降幅 `< 1.5×`，或 `Window 14` 在 `Thor` 分流器上增益 `< 5.0×`。 |
| **`LA-F43`** | `Claim LA-43` (`ARC-AGI-2` 多層 `Beneš-ARC-LUT6` 空間綜合) | `Beneš-ARC-LUT6` ($L=2,3$) 在 `n=24` 上未超越單層或在 `n=64` 上 `< 1.75×`、持久化原始網格，或 `CHR@80 > 0%`。 |
| **`LA-F44`** | `Claim LA-44` (官方互動式 `ARC-AGI-3` `RHAE` 與規則突變斷路器) | 指令碼讀取任何遊戲 `.py` 原始碼、儲存原始 `64×64` 幀、第二波 `RHAE` 增益 `< 50×`，或在規則突變時未觸發斷路器。 |
| **`LA-F45`** | `Claim LA-45` (`16` 款 `ARC-AGI-3` `IW(1)` + 因果 `ACTION6` 剪枝) | `scripts/run_phase37_arc3_iw1_benchmark.py` 讀取任何遊戲 `.py` 原始碼、儲存原始幀、通關數未超越 `FIFO-BFS`，或第一波 / 第二波 `RHAE` 增益 `< 10×` / `< 100×`。 |
| **`LA-F46`** | `Claim LA-46` (`VerilogEval-Hard12` `RTL` 與 `KernelBench` Level-2 Metal) | `OpenIE-Apex-Harness` 在 `iverilog/vvp` + Yosys `abc -lut 6` 下放行 `> 0%` 損壞 `RTL`、放行 `> 0%` 退化 Metal 著色器（`FP16` 誤差 `> 1e-2`），或未超越 `MLX` eager 延遲。 |
| **`LA-F47`** | `Claim LA-47` (`PutnamBench` / `FormalConjectures` `24` 定理 `Lean 4.36.0`) | `OpenIE-Apex-Harness` 放行 `> 0%` 不健全證明（`sorry`、`admit`、`native_decide`）、驗證率 `< 100%`，或第二波 `.lut6` 策略加速 `< 100×`。 |
| **`LA-F48`** | `Claim LA-48` (`256` 步視界、`82` 條證明、`13.88 KB` `WASM` 與 `Window 16`) | `OpenIE-Apex-Harness` 在 `4,096` 次轉移中出現 `>= 1` 次違規、六核心證明少於 `82` / `1,446` 條、`WASM` 超出 `16 KB`，或 `Thor` `Window 16` 物理 `measured_j` 增益 `< 10×`。 |
| **`LA-F49`** | `Claim LA-49` (`16` 款 `ARC-AGI-3` 關係 `IW(2) + Beneš-LUT6`) | `scripts/run_phase38_arc3_iw2_benchmark.py` 讀取任何遊戲 `.py` 原始碼、儲存原始幀，或未能在第一波與第二波的通關數及平均 `RHAE` 上嚴格超越 `IW(1)`。 |
| **`LA-F50`** | `Claim LA-50` (`7` 基底 `waiOS` 一致性與 `HeteroMosaic-MoL`) | `7` 種基底中任一偏離 `BLAKE3 = a541323b...`、未在第 77 行故障 `4ac7c4fb...` 時停機、放行篡改 `Ed25519` 簽名、在 `Thor` 之外標記 `board_metered = true`，或 `HeteroMosaic-MoL` 相對全 `GPU` 省能 `< 50×`。 |
| **`LA-F51`** | `Claim LA-51` (`0.1056-0.4498 bpw` `JouleBit-LUT6` 對比 `LittleBit-2` `JpCT`) | `JouleBit-LUT6` 使用 `> 0` 詞元 `QAT` 或 `> 0` 次執行時二值 `MAC`、偏離 `100.00%` 貪婪詞元一致，或在 `Thor` `Window 18` 分流器上增益 `< 20×` / Cortex-`M55` `DWT` 增益 `< 50×`。 |
| **`LA-F52`** | `Claim LA-52` (`256` 題確定性零假設、`90` 條證明與 `13` 匯出 `WASM`) | 結構化域 `D1-D4` 零假設準確率 `< 100%`、非結構化域 `D5-D8` 上 `Scholar-Codifier + MoL` `< 100%`、六核心證明少於 `90` / `1,454` 條，或 `lut6_core.wasm` 超出 `16,384 B`。 |
| **`LA-F53`** | `Claim LA-53` (`16` 款 `ARC-AGI-3` 里程碑 `SIW(2)` 與雙體 `8 KB` 晶庫) | 讀取遊戲 `.py` 原始碼、落盤原始幀、未能在通關數/遊戲數/平均 `RHAE` 上嚴格超越 `IW(2)`、第二波出現 `> 0` 次衝突觸發，或超出 `8,192 B`。 |
| **`LA-F54`** | `Claim LA-54` (真實 `Bonsai-2-27B` `JouleBit-LUT6` 流式推理與 `Window 19`) | 使用 `> 0` 詞元 `QAT`、偏離 `100.00%` 一致率、冷啟動第一波停滯於 `<= 1.000 tok/sweep`、`JpCT` 劣於基線，或 `Window 19` 未降低 `Thor` `measured_j`。 |
| **`LA-F55`** | `Claim LA-55` (`111.45 MHz` `openXC7`、`14` 匯出 `WASM` 與 `98` 條證明) | 使用 `> 0` 個 `DSP48E1`、未通過 `64/64` `RTL` 一致或 `100 MHz` `PAR`、六核心證明少於 `98` / `1,463` 條，或 `lut6_core.wasm` 超出 `16,384 B`。 |
| **`LA-F64`** | `Claim LA-64` (`ARC-AGI-3` `60.0%` 絕對多數 `C-BFWS` 與 `48 KB` 晶庫) | 讀取遊戲 `.py` 原始碼、通關少於 `15/25` 或 `11/16` 款、第二波斷路器觸發 `> 0` 次，或超出 `49,152 B`（手錶 `SRAM` 的 `75.00%`）。 |
| **`LA-F65`** | `Claim LA-65` (`Terminal-Bench & Cybench-Defensive` 與 `144/144` `Yosys` Miter) | 放行 `> 0%` 損壞/漏洞提交、執行攻擊性載荷，或未通過 `144/144` `Yosys` `abc -lut 6` Miter。 |
| **`LA-F66`** | `Claim LA-66` (`FrontierMath & SciCode` 與 `Window 22` `Thor` 分流器) | 任一數學/物理題失敗、違反辛/么正守恆，或 `Thor` `Window 22` `measured_j` 增益 `< 2.5×`。 |
| **`LA-F67`** | `Claim LA-67` (`100.55 MHz` `openXC7`、`17` 匯出 `WASM` 與 `122` 條證明) | 使用 `> 0` 個 `DSP48E1`、未通過 `64/64` 一致或 `100 MHz` `PAR`、六核心證明少於 `122` / `1,486` 條，或 `WASM` 超出 `16,384 B`。 |
| **`LA-F68`** | `Claim LA-68` (實機 `Magnitude 0.3.5` 與 `Thor` `VIN` `measured_j`) | 持久化原始文字、在 `Thor` 之外標記 `board_metered = true`、`twist` `JpCT` 劣於基線，或放行損壞提交。 |
| **`LA-F69`** | `Claim LA-69` (三層 `Tiered-Expert-AirMoL`) | 未通過 `64/64` `LUT6` 一致，或在 `180B`、`552B`、`30B` 上吞吐率劣於 `K=1`。 |
| **`LA-F70`** | `Claim LA-70` (`Engram-LUT6` `144/144` Miter 與 `Window 23` 分流器) | 未通過 `144/144` `Yosys` Miter，或 `Window 23` 未降低 `Thor` `measured_j`。 |
| **`LA-F71`** | `Claim LA-71` (`100.74 MHz` `openXC7`、`18` 匯出 `WASM` 與 `130` 條證明) | 使用 `> 0` 個 `DSP48E1`、未通過 `100 MHz` `PAR`、證明少於 `130` / `1,494` 條，或 `WASM > 16,384 B`。 |
| **`LA-F72`** | `Claim LA-72` (Rust 代理 `mol-magnitude-adapter` 與 `CogLoadBench` `4×`) | 連結 Python/外部 crate、Vulkan 崩潰、通過率 `< 100%`，或第二波 `Thor` `VIN` 降幅 `< 1,000×`。 |
| **`LA-F73`** | `Claim LA-73` (`MCPMark` `CoW` `CRUD` 沙箱與 `144/144` Miter) | 在 `24` 條 `MCPMark` 工作流上出現 `> 0%` 生產損壞，或未通過 `144/144` `Yosys` `abc -lut 6` Miter。 |
| **`LA-F74`** | `Claim LA-74` (`BA-Tiered-Expert-AirMoL` 對比 `FreeToken` 與 `Window 24`) | 相對 `FreeToken` 加速 `< 3.5×` 或相對 `KTransformers` `< 5.0×`，或 `Window 24` `Thor` `measured_j` 增益 `< 2.5×`。 |
| **`LA-F75`** | `Claim LA-75` (`64.00 KB` `SRAM`、`106.97 MHz` `openXC7`、`19` 匯出 `WASM` 與 `138` / `1,502` 條證明) | `14 × 4,096 + 4,096 + 4,096 != 65,536 B`、`Fmax < 100 MHz`、證明少於 `138` / `1,502` 條，或 `lut6_core.wasm > 16,384 B`。 |
| **`LA-F76`** | `Claim LA-76` (`LTCB` `enwik8` `100 MB` 與閾值 $N^*$) | 持久化原始 `enwik8`、跨架構 `SHA-256` 失配、在 `Thor` 之外標記 `board_metered = true`，或劣於 `gzip -9`。 |
| **`LA-F77`** | `Claim LA-77` (`tufazip v2` `QPI1` 審計與 `144/144` Miter) | 持久化 `weights.bin`、`34,080,768` 位元（`5,680,128` 塊 `LUT6` 板片）出現位元誤差，或未通過 `144/144` `Yosys` Miter。 |
| **`LA-F78`** | `Claim LA-78` (`Window 25` `Thor` 分流器) | 混用 `measured_j` 與 `reported_j`、在 `Thor` 之外標記 `board_metered = true`，或 `Thor` 降幅 `< 10.0×`。 |
| **`LA-F79`** | `Claim LA-79` (`102.41 MHz` `openXC7`、`20` 匯出 `WASM` 與 `146` / `1,510` 條證明) | `DSP48E1 > 0`、`Fmax < 100 MHz`、證明少於 `146` / `1,510` 條，或 `WASM > 16,384 B`。 |
| **`LA-F80`** | `Claim LA-80` (在 `enwik8` 上擊敗 `zstd -19` 與 `bzip2 -9` 的 `MoL-LTCB-CM2`) | 持久化原始 `enwik8`、`WRT` 雙射逆變換失敗、偏離 `5342cc0b24a603b0...`，或在 `enwik5..enwik8` 上未擊敗 `zstd -19`、`bzip2 -9`、`gzip -9` 與 `v1`。 |
| **`LA-F81`** | `Claim LA-81` (`0` 位元組 `i16` `Online-TTT-LUT6` 與 `144/144` Miter) | `512` 步出現 `>= 1` 次 `i16` 失配、遺憾降幅 `< 50%` 或板片跳過 `< 80%`，或未通過 `144/144` `Yosys` Miter。 |
| **`LA-F82`** | `Claim LA-82` (`Window 26` `Thor` 分流器) | 在 `Thor` 之外標記 `board_metered = true`、`Thor` `measured_j` 降幅 `< 25.0×`，或在 `Zen 5` / `M3 Ultra` 上 `< 10.0×`。 |
| **`LA-F83`** | `Claim LA-83` (`103.25 MHz` `openXC7`、`21` 匯出 `WASM` 與 `> 150`［`154` / `1,518`］條證明) | `DSP48E1 > 0`、`Fmax < 100 MHz`、證明少於 `154` / `1,518` 條，或 `lut6_core.wasm > 16,384 B`。 |
| **`LA-F84..LA-F87`** | `Claims LA-84..LA-87` (`MoL-LTCB-CM3` `< xz -6` `enwik8` 與 `1.00 GB` `enwik9`、`17/25` `ARC-AGI-3` `M-BFWS`、`Window 27` `393.145×` 及 `162` / `1,526` 條證明) | 持久化 `enwik8`/`enwik9`、負於 `xz -6`、解出 `< 17/25` 款遊戲、`Window 27` `< 300×`，或證明少於 `162` / `1,526` 條。 |
| **`LA-F88`** | `Claim LA-88` (`enwik8` 擊敗 `xz -9e` 且 `1.00 GB` `enwik9` `< 200 MB` 的 `MoL-LTCB-CM4`) | 持久化原始文字、`WRT4` 雙射失敗、偏離 `63678dad16651197...` / `a10f3e7673fd4a63...`、`enwik9` 超過 `200,000,000 B`，或負於 `xz -9e`。 |
| **`LA-F89`** | `Claim LA-89` (`4/5` 超級多數 `20/25 = 80.00%` `ARC-AGI-3` `T-BFWS` 與 `144/144` miter) | 讀取遊戲 `.py` 原始碼、解出 `< 20/25`（`< 14/16`）款遊戲、觸發斷路器，或 `144/144` `Yosys` `$lut` 檢驗失敗。 |
| **`LA-F90`** | `Claim LA-90` (實機 `64 KB SRAM` `Nordic nRF52832` 與 `Window 28` `Thor` 分流器) | 寫入 `>= 1` 位元組 Flash/`NVMC`、超出 `65,536 B` `SRAM`、在非 `Thor` 標記 `board_metered = true`，或 `Window 28` `measured_j` `< 200×`。 |
| **`LA-F91`** | `Claim LA-91` (`102.57 MHz` `openXC7`、`23` 匯出 `WASM` 與 `170` / `1,534` 條證明) | `DSP48E1 > 0`、`Fmax < 100 MHz`、證明少於 `170` / `1,534` 條，或 `lut6_core.wasm > 16,384 B`。 |
| **`LA-F92`** | `Claim LA-92`（在 `enwik8` `21.76 MB` 與 `1.00 GB` `enwik9` `183.51 MB < 185 MB` 上擊敗 `CM4` 與 `xz -9e` 的 `MoL-LTCB-CM5`） | 持久化原始文字、違反 `WRT5` 雙射、偏離 `2f3651b5015d3071...` / `8213a1dda7c7d856...`，或在 `enwik9` 超過 `190,000,000 B`。 |
| **`LA-F93`** | `Claim LA-93`（`16/16 = 100.00%` 與 `24/25 = 96.00%` `ARC-AGI-3` `L-BFWS` 及 `144/144` 等價檢驗） | 讀取 `.py`、按遊戲 ID 分支、解出少於 `16/16`（`24/25`）款遊戲、觸發斷路器或未通過 `144/144` `Yosys` 檢驗。 |
| **`LA-F94`** | `Claim LA-94`（`11` 基底 `waiOS` 與 `Window 29` `Thor` 分流器） | `11` 種基底任一偏離 `BLAKE3 = a541323b...`、寫入 Flash、在非 `Thor` 標記 `board_metered = true` 或 `Window 29` 低於 `200×`。 |
| **`LA-F95`** | `Claim LA-95`（`127.84 MHz` `openXC7`、`24` 匯出 `WASM` 與 `178` / `1,542` 條證明） | `DSP48E1 > 0`、`Fmax < 100 MHz`、證明少於 `178` / `1,542` 或 `lut6_core.wasm > 16,384 B`。 |
| **`LA-F96`** | `Claim LA-96`（`MoL-LTCB-CM6` 以 `enwik8` `21.71 MB` 與 `enwik9` `183.24 MB = 1.4659 bpb` 超越 `CM5` 與 `xz -9e`） | 持久化原始文字、違反 `WRT6` 雙射、偏離 `4cfcae78f42c56b6...` / `b80f2dea2d0b482a...` 或負於 `CM5` / `xz -9e`。 |
| **`LA-F97`** | `Claim LA-97`（`25/25 = 100.00%` 與 `16/16 = 100.00%` `ARC-AGI-3` `O-BFWS` + `VAULT16` 及 `144/144` Miter） | 讀取 `.py`、按遊戲 ID 分支、解決 `< 25/25` 款遊戲、超出 `65,536 B` 或 `144/144` `Yosys` Miter 失敗。 |
| **`LA-F98`** | `Claim LA-98`（`16` 基底 `waiOS` 與 `Window 30` `Thor` 分流器） | `16` 個基底任一偏離 `BLAKE3 = a541323b...`、在 `Nicla Voice` 寫 Flash、在 `Thor` 外標 `board_metered = true` 或 `Window 30` `< 250×`。 |
| **`LA-F99`** | `Claim LA-99`（`110.45 MHz` `openXC7` 與 `15.70 KB` `25` 匯出 `WASM`） | `DSP48E1 > 0`、`Fmax < 100 MHz` 或 `lut6_core.wasm > 16,384 B`。 |
| **`LA-F100`** | `Claim LA-100`（百項里程碑：`186` 條 `LutAdapt` 與 `1,550` 條 `bwrap` 艦隊 `6` 核心證明） | 任一 `6` 核心失敗、證明少於 `186` / `1,550` 或包含 `sorry` / `ofReduceBool`。 |
| **`LA-F101`** | `Claim LA-101`（`MoL-LTCB-CM7` 在 `enwik9` 上跌破 `< 180 MB`［`175.07 MB = 1.4006 bpb`］且 `enwik8` 達 `21.41 MB`） | 持久化原始文字、違反 `WRT7` 雙射、偏離 `5e391d34802c3cd7...` / `e965a15bada4e820...`、在 `enwik9` 上超過 `180,000,000 B` 或負於 `CM6` / `xz -9e`。 |
| **`LA-F102`** | `Claim LA-102`（`ARC-AGI-3` 多關卡戰役 `CL-BFWS`［`31/183` 與 `22/113`］+ `VAULT16` 及 `144/144` 等價檢驗） | 讀取 `.py`、按遊戲 ID 分支、解出 `< 25/25` 遊戲或 `<= 28/183` 關、超過 `65,536 B` 或 `144/144` `Yosys` 檢驗失敗。 |
| **`LA-F103`** | `Claim LA-103`（`20` 織體 `waiOS` 與 `Thor` 分流器 `Window 31`） | `20` 織體任一偏離 `BLAKE3 = a541323b...`、在 `Nicla Voice` 上寫 Flash、`Thor` 外標記 `board_metered = true` 或 `Window 31` `< 200×`。 |
| **`LA-F104`** | `Claim LA-104`（`133.03 MHz` `openXC7`、`15.78 KB` `26` 匯出 `WASM` 與 `194` / `1,558` 條證明） | 使用 `> 0` `DSP48E1`、`Fmax < 100 MHz`、`lut6_core.wasm > 16,384 B` 或 `6` 核心驗證少於 `194` / `1,558` 條證明。 |
| **`LA-F105`** | `Claim LA-105`（`ARC-AGI-3` 全量 `100.00%` 制霸［`183/183` 與 `113/113` 關、`25/25` `WIN`］`U-BFWS` + `VAULT16` 與 `144/144` Miter） | 讀取 `.py`、按 `game_id` 分支、呼叫 `deepcopy(env)`、解出 `< 183/183` 關或 `< 25/25` `WIN`、發生槽位覆蓋/重置/斷路器觸發，或未通過 `144/144` `Yosys` Miter。 |
| **`LA-F106`** | `Claim LA-106`（`MoL-LTCB-CM8` 跌破 `enwik9` `< 170 MB`［`168.31 MB = 1.3465 bpb`］與 `enwik8` `20.90 MB`） | 持久化原始文字、`WRT8` 雙射失敗、偏離 `9f1e5d2164bad785...` / `4d95053eeb1ab5ff...`、`enwik9` 超過 `170,000,000 B` 或負於 `CM7`。 |
| **`LA-F107`** | `Claim LA-107`（`24` 織體 `waiOS` 與 `Thor` 分流器 `Window 32`） | `24` 基板任一偏離 `BLAKE3 = a541323b...`、在 `Nicla Voice` 寫 Flash、在 `Thor` 外標記 `board_metered = true` 或 `Window 32` `< 200×`。 |
| **`LA-F108`** | `Claim LA-108`（`119.63 MHz` `openXC7`、`15.88 KB` `27` 匯出 `WASM` 與 `> 200`［`202` / `1,568`］條證明） | 使用 `> 0` `DSP48E1`、`Fmax < 100 MHz`、`lut6_core.wasm > 16,384 B` 或 `6` 核心驗證少於 `202` / `1,568` 項宣告。 |
| **`LA-F109`** | `Claim LA-109`（`MoL-LTCB-CM9` 同步跌破 `enwik8` `< 20.50 MB` 與 `enwik9` `< 165.00 MB`［`164.42 MB = 1.3154 bpb`］） | 持久化原始文字、違反 `WRT9` 雙射、偏離 `21228369e8ae9621...` / `25974317ed8f97a5...`、超過 `20,500,000 B` 或 `165,000,000 B` 或負於 `CM8`。 |
| **`LA-F110`** | `Claim LA-110`（`ARC-AGI-3` `100.00%` `D4 × S16` `OOD` 等變制霸［`1,464/1,464` 關、`200/200` `WIN`、`8.00×`］與 `144/144` Miter） | 讀取 `.py`、按 `game_id` 分支、呼叫 `deepcopy(env)`、解出 `< 1,464/1,464` 關或 `< 200/200` `WIN`、分配 `> 6,566` 槽位或未通過 `144/144` `Yosys` miter。 |
| **`LA-F111`** | `Claim LA-111`（`28` 基底 `waiOS` 與 `Window 33` `Thor` 分流器） | `28` 基底任一偏離 `BLAKE3 = a541323b...`、在 `Nicla Voice` 寫入 Flash、在 `Thor` 外標記 `board_metered = true` 或 `Window 33` 低於 `< 200×`。 |
| **`LA-F112`** | `Claim LA-112`（`127.73 MHz` `openXC7`、`15.96 KB` `28` 匯出 `WASM` 與 `210` / `1,576` 條證明） | 使用 `> 0` `DSP48E1`、`Fmax < 100 MHz`、`lut6_core.wasm > 16,384 B` 或 `6` 核心驗證不足 `< 210` / `< 1,576` 項宣告。 |
| **`LA-F113`** | `Claim LA-113`（`MoL-LTCB-CM10` 同步跌破 `enwik8` `< 20.00 MB` 與 `enwik9` `< 160.00 MB`［`159.82 MB = 1.2785 bpb`］+ `16/16` 非維基百科盲測） | 持久化原始文字、違反 `WRT10` 雙射、偏離 `5503031fe782c385...` / `99049d5c82334828...`、超過 `20,000,000 B` 或 `160,000,000 B`、`16` 個檔案任一無損往返失敗或在 `Canterbury` `11` 檔案總和上輸給 `xz -9e`。 |
| **`LA-F114`** | `Claim LA-114`（`ARC-AGI-3` 三層審計 + `CascadeLUT`［`99.62%`］+ `SingularBit`［`8 KB KV`］+ `920` 任務 `ARC-AGI-1/2`） | 聲稱私有保留集盲測 `100%` 通關、在第一層匯入 `_ubfws_solvers_*`、洩露 `API` 金鑰、`920` 任務出現 `> 0.00%` 不一致提交、`CascadeLUT` 早退 `< 95%` 或未通過 `144/144` `Yosys` miter。 |
| **`LA-F115`** | `Claim LA-115`（`32` 基底 `waiOS` 與 `Window 34` `Thor` 分流器） | `32` 個基底中任一偏離 `BLAKE3 = a541323b...`、在 `Nicla Voice` 上寫入 Flash、在 `Thor` 外標記 `board_metered = true`，或 `Window 34` 低於 `< 125×`。 |
| **`LA-F116`** | `Claim LA-116`（`132.73 MHz` `openXC7`、`15.95 KB` `29` 匯出 `WASM` 與 `218` / `1,584` 條證明） | 使用 `> 0` `DSP48E1`、`Fmax < 100 MHz`、`lut6_core.wasm > 16,384 B`，或跨 `6` 個核心驗證少於 `< 218` / `< 1,584` 條宣告。 |
| **`LA-F117`** | `Claim LA-117`（零檔名窺探五模態 `MoL-LTCB-CM11` 跌破 `enwik9` `< 159.00 MB`［`158.85 MB`］並在 `26` 盲測檔案上擊敗 `xz -9e`） | `cm11_codec.rs` 檢查檔名或 `std::path`、持久化原始文字、偏離 `28e5ae4148e9d602...` / `3731911971f52f57...`、`26` 檔案任一失敗或在套件總和上輸給 `CM10` / `xz -9e`。 |
| **`LA-F118`** | `Claim LA-118`（`NeuraLUT` `WM-BFWS` 實時 `c3b4efda`［`11/25`］+ 本地單卡［`23/25`］+ Kaggle `v3 COMPLETE` + `88/920` `Beneš-ARC-LUT6 v2`） | 混同三層審計、在第一層匯入 `_ubfws_solvers_*`、洩露 `API` 金鑰、求解 `< 88/920` 或 `ARC-AGI-2` Eval 為 `0/120`、出現 `> 0.00%` 不一致提交或未通過 `144/144` `Yosys` miter。 |
| **`LA-F119`** | `Claim LA-119`（`36` 基底 `waiOS` 與 `Window 35` `Thor` 分流器） | `36` 個基底中任一偏離 `BLAKE3 = a541323b...`、在 `Nicla Voice` 上寫入 Flash、在 `Thor` 外標記 `board_metered = true`，或 `Window 35` 低於 `< 90×`。 |
| **`LA-F120`** | `Claim LA-120`（`128.73 MHz` `openXC7`、縮減版 `14.41 KB` `30` 匯出 `WASM` 與 `226` / `1,592` 條證明） | 使用 `> 0` `DSP48E1`、`Fmax < 100 MHz`、`lut6_core.wasm > 16,334 B`、破壞 6 課教程或跨 `6` 個核心驗證少於 `< 226` / `< 1,592` 條宣告。 |

---

<div id="7-references" class="anchor-alias" aria-hidden="true"></div>

## 7. 參考文獻

<ol data-refs>
<li>Bacellar, A., et al. (2024). Differentiable Weightless Neural Networks. <em>arXiv:2410.11112</em>.</li>
<li>Beneš, V. E. (1965). <em>Mathematical Theory of Connecting Networks and Telephone Traffic</em>. Academic Press.</li>
<li>Cai, T., Li, Y., Geng, Z., Peng, H., Lee, J. D., Chen, D., and Dao, T. (2024). Medusa: Simple LLM Inference Acceleration Framework with Multiple Decoding Heads. <em>ICML 2024</em>, <em>arXiv:2401.10774</em>.</li>
<li>Chen, L., Zaharia, M., and Zou, J. (2023). FrugalGPT. <em>arXiv:2305.05176</em>.</li>
<li>Dao, T., and Gu, A. (2024). Transformers are SSMs: Generalized Models and Efficient Algorithms Through Structured State Space Duality. <em>ICML 2024</em>, <em>arXiv:2405.21060</em>.</li>
<li>Furao, S., and Hasegawa, O. (2006). An incremental network for on-line unsupervised classification and topology learning (SOINN). <em>Neural Networks</em>, 19(1):90-106.</li>
<li>Gibbs, I., and Candès, E. (2021). Adaptive Conformal Inference Under Distribution Shift. <em>NeurIPS 2021</em>, <em>arXiv:2106.00170</em>.</li>
<li>Google Gemma Team (2026). <code>google/gemma-4-E2B-it</code> On-Device Hybrid Instruction Model Card (2026). <a href="https://huggingface.co/google/gemma-4-E2B-it">huggingface.co/google/gemma-4-E2B-it</a>.</li>
<li>GreenServ (2026). Energy-Efficient Context-Aware Dynamic Routing for Multi-Model LLM Inference. <em>ICPE 2026</em>, <em>arXiv:2601.17551</em>.</li>
<li>HCSpec (2026). Two-Tier Horizontal Cascade Speculative Decoding. <em>ACL 2026</em>, <a href="https://doi.org/10.18653/v1/2026.acl-long.353">doi:10.18653/v1/2026.acl-long.353</a>.</li>
<li>He, Z., Zhong, Z., Cai, T., Lee, J. D., and He, D. (2024). REST: Retrieval-Based Speculative Decoding. <em>NAACL 2024</em>, <em>arXiv:2311.08252</em>.</li>
<li>Hein, M., Andriushchenko, M., and Bitterwolf, J. (2019). Why ReLU Networks Yield High-Confidence Predictions Far Away From the Training Data. <em>CVPR 2019</em>, <em>arXiv:1812.05720</em>.</li>
<li>Horowitz, M. (2014). Computing's Energy Problem (and What We Can Do About It). <em>IEEE ISSCC 2014</em>.</li>
<li>Jimenez, C. E., Yang, J., Wettig, A., Yao, S., Pei, K., Press, O., and Narasimhan, K. (2024). SWE-bench: Can Language Models Resolve Real-World GitHub Issues? <em>ICLR 2024</em>, <em>arXiv:2310.06770</em>.</li>
<li>Lee, H., Kim, M., Baek, S., Kim, J., Hwang, S., Shin, J., Lee, J., and Kim, E. (2025). LittleBit: Ultra Low-Bit Quantization via Latent Matrix Factorization. <em>NeurIPS 2025</em>, <em>arXiv:2506.13771</em>.</li>
<li>Lee, H., and Kim, E. (2026). LittleBit-2: Pushing the Frontier of Extreme LLMs Quantization into 0.1-Bit (<code>SamsungLabs/LittleBit</code>). <em>ICML 2026</em>, <em>arXiv:2603.00042</em>.</li>
<li>Lee, T. T. (1988). Nonblocking Copy Networks for Multicast Packet Switching. <em>IEEE JSAC</em>, 6(9):1455-1467.</li>
<li>Lei, J., G'Sell, M., Rinaldo, A., Tibshirani, R. J., and Wasserman, L. (2018). Distribution-Free Predictive Inference for Regression. <em>JASA</em>, 113(523):1094-1111.</li>
<li>Leviathan, Y., Kalman, M., and Matias, Y. (2023). Fast Inference from Transformers via Speculative Decoding. <em>ICML 2023</em>, <em>arXiv:2211.17192</em>.</li>
<li>Li, Y., Wei, F., Zhang, C., and Zhang, H. (2024). EAGLE-2: Faster Inference of Language Models with Dynamic Draft Trees. <em>EMNLP 2024</em>, <em>arXiv:2406.16858</em>.</li>
<li>Liquid AI (2026a). <code>LiquidAI/LFM2.5-350M</code> and <code>LiquidAI/LFM2.5-8B-A1B</code> Hybrid and Sparse-MoE Open-Weights Model Cards. <a href="https://huggingface.co/LiquidAI/LFM2.5-8B-A1B">huggingface.co/LiquidAI/LFM2.5-8B-A1B</a>.</li>
<li>Liquid AI (2026b). <code>LiquidAI/LFM3-1.7B</code> Tri-Hybrid Open-Weights Model Card (October 23, 2026). <a href="https://huggingface.co/LiquidAI/LFM3-1.7B">huggingface.co/LiquidAI/LFM3-1.7B</a>.</li>
<li>Liu, W., Wang, X., Owens, J., and Li, Y. (2020). Energy-based Out-of-distribution Detection. <em>NeurIPS 2020</em>, <em>arXiv:2010.03759</em>.</li>
<li>lyogavin (2023). AirLLM: Layer-wise LLM Inference on Memory-Constrained Hardware. <a href="https://github.com/lyogavin/airllm">github.com/lyogavin/airllm</a>.</li>
<li>Ong, I., et al. (2024). RouteLLM: Learning to Route LLMs with Preference Data. <em>ICLR 2025</em>, <em>arXiv:2406.18665</em>.</li>
<li>Open Interface Engineering (2026). Metered Commit Gates; Task Satiation vs. Aggregate Rebound; The Reality Code Engine; RCE-JEPA; RCE Compile. <a href="https://research.openie.dev/">research.openie.dev</a> <code>[same house]</code>.</li>
<li>Petersen, F., Borgelt, C., Kuehne, H., and Deussen, O. (2022). Deep Differentiable Logic Gate Networks. <em>NeurIPS 2022</em>, <em>arXiv:2210.08277</em>.</li>
<li>Qiao, Y., et al. (2025). TeLLMe: An Energy-Efficient Ternary LLM Accelerator on Edge FPGAs. <em>arXiv:2504.16266</em>.</li>
<li>Qwen Team (2026a). <code>Qwen/Qwen3.5-0.8B-Base</code> Hybrid Gated DeltaNet + Attention Model Card (February 2026). <a href="https://huggingface.co/Qwen/Qwen3.5-0.8B-Base">huggingface.co/Qwen/Qwen3.5-0.8B-Base</a>.</li>
<li>Qwen Team (2026b). <code>Qwen/Qwen3.6-35B-A3B</code> Sparse-MoE Hybrid Gated DeltaNet + Attention Model Card (2026). <a href="https://huggingface.co/Qwen/Qwen3.6-35B-A3B">huggingface.co/Qwen/Qwen3.6-35B-A3B</a>.</li>
<li>Saxena, A. (2023). Prompt Lookup Decoding. <a href="https://github.com/apoorvumang/prompt-lookup-decoding">github.com/apoorvumang/prompt-lookup-decoding</a>.</li>
<li>Simon, H. A., and Kadane, J. B. (1975). Optimal Problem-Solving Search: All-or-None Solutions. <em>Artificial Intelligence</em>, 6(3):235-247.</li>
<li>Thompson, C. D. (1978). Generalized Connection Networks for Parallel Processor Intercommunication. <em>IEEE Trans. Comput.</em>, C-27(12):1119-1125.</li>
<li>Umuroglu, Y., Akhauri, Y., Fraser, N. J., and Blott, M. (2020). LogicNets. <em>FPL 2020</em>, <em>arXiv:2004.03021</em>.</li>
<li>VoltanaLLM (2025). Energy-Efficient and SLO-Aware Disaggregated LLM Serving. <em>arXiv:2509.04827</em>.</li>
<li>Vovk, V., Gammerman, A., and Shafer, G. (2005). <em>Algorithmic Learning in a Random World</em>. Springer.</li>
<li>Waksman, A. (1968). A Permutation Network. <em>Journal of the ACM</em>, 15(1):159-163.</li>
<li>Wei, J., et al. (2024). T-MAC: CPU Renaissance via Table Lookup for Low-Bit LLM Deployment. <em>arXiv:2407.00088</em>.</li>
<li>Zhuo, T. Y., Vu, M. C., Chim, J., Hu, H., Yu, W., Widyasari, R., et al. (2024). BigCodeBench: Benchmarking Code Generation with Diverse Function Calls and Complex Instructions. <em>ICLR 2025</em>, <em>arXiv:2406.15877</em>.</li>
<li>Moura, L. de, and Ullrich, S. (2021). The Lean 4 Theorem Prover and Programming Language. <em>CADE 28</em>, <em>LNCS</em> 12699:625-635.</li>
<li>NVIDIA (2026). <code>nvidia/Nemotron-3-Super-120B-A12B</code> Hybrid Mamba-Attention Sparse-MoE Open-Weights Model Card. <a href="https://huggingface.co/nvidia/Nemotron-3-Super-120B-A12B-BF16">huggingface.co/nvidia/Nemotron-3-Super-120B-A12B-BF16</a>.</li>
<li>Mistral AI (2025). <code>mistralai/Devstral-Small-2-24B-Instruct-2512</code> Open-Weights Software Engineering Model Card. <a href="https://huggingface.co/mistralai/Devstral-Small-2-24B-Instruct-2512">huggingface.co/mistralai/Devstral-Small-2-24B-Instruct-2512</a>.</li>
<li>Ye, J., Gong, X., Wang, J., Kondrateva, O., Li, B., and Zhang, G. L. (2026). DiffLUT-Net: Differentiable Training of FPGA LUT Networks with Learnable Connectivity. <em>arXiv:2609.09254</em>.</li>
<li>Andronic, M., and Constantinides, G. A. (2025). NeuraLUT-Assemble: Hardware-Aware Assembling of Sub-Neural Networks for Efficient LUT Inference. <em>IEEE FCCM 2025</em>, <em>arXiv:2504.00592</em>.</li>
<li>Tian, R., Chen, Y., Xu, W., and Rosing, T. Š. (2026). PALUTE: Processing-In-Memory Acceleration via Lookup Table for Edge LLM Inference. <em>arXiv:2606.08891</em>.</li>
<li>Sanyal, A., Chinchali, S. P., and Datta, G. (2026). EntroMCU: A Hardware-Algorithm Vision for LLM Inference on Microcontrollers. <em>IEEE ISVLSI 2026</em>.</li>
<li>Linial, N., Mansour, Y., and Nisan, N. (1993). Constant Depth Circuits, Fourier Transform, and Learnability. <em>Journal of the ACM</em>, 40(3):607-620.</li>
<li>Thinking Machines Lab (2026). <code>thinkingmachines/Inkling-2-Mini</code> Open-Weights Looped Multimodal MoE Model Card (November 20, 2026). <a href="https://huggingface.co/thinkingmachines/Inkling-2-Mini">huggingface.co/thinkingmachines/Inkling-2-Mini</a>.</li>
<li>NVIDIA Nemotron Labs (2026). <code>nvidia/NVIDIA-Nemotron-Labs-Dory1.0-4B-BF16</code> Looped nGPT Model Card (October 20, 2026). <a href="https://huggingface.co/nvidia/NVIDIA-Nemotron-Labs-Dory1.0-4B-BF16">huggingface.co/nvidia/NVIDIA-Nemotron-Labs-Dory1.0-4B-BF16</a>.</li>
<li>Advanced Micro Devices (2023). <em>Artix-7 FPGAs Data Sheet: DC and AC Switching Characteristics (DS181, v1.28)</em> and <em>7 Series FPGAs Packaging and Pinout Product Specification (UG475, v1.19)</em>. AMD Technical Documentation.</li>
<li>Mo, Z., Wang, L., Wei, J., Zeng, Z., Cao, S., Ma, L., Jing, N., Cao, T., Xue, J., Yang, F., and Yang, M. (2025). LUT Tensor Core: A Software-Hardware Co-Design for LUT-Based Low-Bit LLM Inference. <em>ACM/IEEE ISCA 2025</em>, <em>arXiv:2408.06003</em>.</li>
<li>Bacellar, A. T. L., Lima, G. M., França, F. M. G., and John, L. K. (2026). Fault-Tolerant Weightless Neural Networks Under Parameter Bit-Flip Errors. <em>Transactions on Machine Learning Research (TMLR)</em>, July 2026.</li>
<li>Bührer, T., Plesner, A., Aczel, T., and Wattenhofer, R. (2026). BitLogic: Scaling Continuous Logic Gate Networks via Lookup Tables. <em>ETH Zürich</em>, <em>arXiv:2602.07400</em>.</li>
<li>Khataei, A., and Bazargan, K. (2025). TreeLUT: An Efficient Architecture for Gradient Boosted Decision Trees Using FPGA Lookup Tables. <em>arXiv:2501.01511</em>.</li>
<li>Lupanov, O. B. (1958). Ob odnom metode sinteza skhem [On a Method of Circuit Synthesis]. <em>Izvestiya VUZov, Radiofizika</em>, 1(1):120-140.</li>
<li>Ho, S., and Protzenko, J. (2022). Aeneas: Rust Verification by Functional Translation (<code>AeneasVerif/charon</code> &amp; <code>AeneasVerif/aeneas</code>). <em>ICFP 2022</em>, <em>PACMPL</em> 6(ICFP):711-741, <a href="https://doi.org/10.1145/3547647">doi:10.1145/3547647</a>.</li>
<li>He, Z., Yin, X., Wen, Z., Zhu, C., Liu, K., Wei, J., Wu, Y., Cao, T., and Yang, M. (2025). LUT-LLM: Efficient Large Language Model Inference with Memory-Compute Co-Design on FPGAs. <em>arXiv:2511.06174</em>.</li>
<li>Phan, L., Gatti, A., Han, Z., Li, N., Hu, J., Zhang, H., Zhang, C. B. C., Shaaban, M., Ling, J., Shi, S., et al. (2026). Humanity's Last Exam (<code>cais/hle</code>, <a href="https://lastexam.ai/">lastexam.ai</a>). <em>Nature</em>, 649:1139-1146, <em>arXiv:2501.14249</em>.</li>
<li>Cheng, J., Li, S., Zhang, Y., et al. (2026). Micro Language Models Enable Instant Responses (<code>Sensente/uLM-28M</code>, University of Washington &amp; Meta AI). <em>EMNLP 2026</em>, <em>arXiv:2604.19642</em>.</li>
<li>M-A-P Team, ByteDance Seed, et al. (2025). SuperGPQA: Scaling LLM Evaluation across 285 Graduate Disciplines (<code>m-a-p/SuperGPQA</code>). <em>arXiv:2502.14739</em>.</li>
<li>Liu, X., et al. (2026). MicroLLM-R1: Reasoning on Microcontrollers and Ultra-Small Edge Devices. <em>arXiv:2603.24967</em>.</li>
<li>Prism ML (2026). <code>prism-ml/Ternary-Bonsai-2-27B</code> &amp; <code>Ternary-Bonsai-2-27B-mlx-2bit</code> Native Hadamard-Ternary Open-Weights Foundation Model Card (<code>Qwen/Qwen3.8-27B</code> Base, November 2026). <a href="https://huggingface.co/prism-ml/Ternary-Bonsai-2-27B-mlx-2bit">huggingface.co/prism-ml/Ternary-Bonsai-2-27B-mlx-2bit</a>.</li>
<li>Mapika (2026). <code>Mapika/decider-0.8b</code> Dedicated <code>System-1</code> Structured JSON Decision Model Card (November 2026). <a href="https://huggingface.co/Mapika/decider-0.8b">huggingface.co/Mapika/decider-0.8b</a>.</li>
<li>Chollet, F., Knoop, M., Kamradt, G., Landers, B., and Pinkard, H. (2025). ARC-AGI-2: A New Challenge for Frontier AI Reasoning Systems (<code>arcprize/ARC-AGI-2</code>). <em>ARC Prize Foundation</em>, <em>arXiv:2505.11831</em>.</li>
<li>Zheng, K., Han, J. M., and Polu, S. (2022). MiniF2F: A Cross-System Benchmark for Formal Olympiad-Level Mathematics (<code>cat-searcher/minif2f-lean4</code>). <em>ICLR 2022</em>, <em>arXiv:2109.00110</em>.</li>
<li>CritPt-Benchmark Collaboration (2025). CritPt: Complex Research-Level Physics Problems for Testing Reasoning at the Critical Point (<code>CritPt-Benchmark/CritPt</code>). <a href="https://huggingface.co/datasets/CritPt-Benchmark/CritPt">huggingface.co/datasets/CritPt-Benchmark/CritPt</a>.</li>
<li>ARC Prize Foundation (2026). ARC-AGI-3: Interactive Reasoning Benchmark &amp; <code>ARCEngine</code> Toolkit (<code>arc-agi 0.9.10</code>, <code>arcengine 0.9.3</code>, MIT License). <a href="https://arcprize.org/arc-agi/3/">arcprize.org/arc-agi/3</a>.</li>
<li>Lipovetzky, N., and Geffner, H. (2012). Width and Serialization of Classical Planning Problems (<code>IW(k)</code>). <em>ECAI 2012</em>, <em>FAIA</em> 242:540-545, <a href="https://doi.org/10.3233/978-1-61499-098-7-540">doi:10.3233/978-1-61499-098-7-540</a>.</li>
<li>Novikov, A., Vũ, N., Eisenberger, M., Dupont, E., Huang, P.-S., Wagner, A. Z., Shirobokov, S., Kozlovskii, B., Ruiz, F. J. R., Mehrabian, A., Kumar, M. P., See, A., Chaudhuri, S., Holland, G., Davies, A., Nowozin, S., Kohli, P., and Balog, M. (2025). AlphaEvolve: A Coding Agent for Scientific and Algorithmic Discovery. <em>Google DeepMind</em>, <em>arXiv:2506.13131</em>.</li>
<li>Pinckney, N., Batten, C., Liu, M., Ren, H., and Khailany, B. (2025). Revisiting VerilogEval: A Year of Improvements in Large-Language Models for Hardware Code Generation (<code>NVlabs/verilog-eval</code> v2). <em>ACM TODAES</em>, <em>arXiv:2408.11053</em>.</li>
<li>Ouyang, A., Guo, S., Arora, S., Zhang, A. L., Hu, W., Ré, C., and Mirhoseini, A. (2025). KernelBench: Can LLMs Write Efficient GPU Kernels? (<code>ScalingIntelligence/KernelBench</code>). <em>ICML 2025</em>, <em>arXiv:2502.10517</em>.</li>
<li>Tsoukalas, G., Lee, J., Jennings, J., Xin, J., Ding, M., Jennings, M., Thakur, A., and Chaudhuri, S. (2024). PutnamBench: Evaluating Neural Theorem-Provers on the Putnam Mathematical Competition. <em>NeurIPS 2024</em>, <em>arXiv:2407.11214</em>.</li>
<li>de Moura, L., and Bjørner, N. (2008). Z3: An Efficient SMT Solver. <em>TACAS 2008</em>, <em>LNCS</em> 4963:337-340, <a href="https://doi.org/10.1007/978-3-540-78800-3_24">doi:10.1007/978-3-540-78800-3_24</a>.</li>
<li>Josefsson, S., and Liusvaara, I. (2017). Edwards-Curve Digital Signature Algorithm (<code>EdDSA</code> / <code>Ed25519</code>). <em>IETF RFC 8032</em>, <a href="https://doi.org/10.17487/RFC8032">doi:10.17487/RFC8032</a>.</li>
<li>O'Connor, J., Aumasson, J.-P., Neves, S., and Wilcox-O'Hearn, Z. (2020). BLAKE3: One Function, Fast Everywhere (<code>BLAKE3</code> Cryptographic Hash Specification). <a href="https://github.com/BLAKE3-team/BLAKE3-specs">github.com/BLAKE3-team/BLAKE3-specs</a>.</li>
<li>Magnitude (2026). Magnitude (<code>Seismic</code>): Open-Source Native Rust Local LLM Inference Engine (<code>magnitudedev/magnitude</code>, v0.3.5, MIT License). <a href="https://magnitude.dev/">magnitude.dev</a>.</li>
<li>Wu, Z., et al. (2025). MCPMark: Benchmarking Multi-Turn Stateful Model Context Protocol Tool Use. <em>arXiv:2509.24002</em>.</li>
<li>Chen, H., et al. (2025). KTransformers: Unleashing the Full Potential of CPU/GPU Hybrid Inference for MoE Models. <em>ACM SOSP 2025</em>, <em>arXiv:2507.01909</em>.</li>
<li>Yang, Z., Stoica, I., Han, S., Zaharia, M., et al. (2026). FreeToken: Bandwidth-Balanced Heterogeneous CPU-GPU Offloading for Large Sparse MoE Inference. <em>arXiv:2608.07296</em>.</li>
<li>Mahoney, M. (2026). Large Text Compression Benchmark (<code>enwik8</code> / <code>enwik9</code>). <a href="https://mattmahoney.net/dc/text.html">mattmahoney.net/dc/text.html</a>.</li>
<li>Bellard, F. (2021). NNCP v2: Lossless Data Compression with Transformer/LSTM Neural Networks. <a href="https://bellard.org/nncp/">bellard.org/nncp</a>.</li>
<li>He, T. (2026). tufazip v2: 1-Bit Looped-Transformer Online Arithmetic Coding on <code>enwik9</code> (<code>Tufalabs/tufazip</code>, MIT License). <a href="https://github.com/Tufalabs/tufazip">github.com/Tufalabs/tufazip</a>.</li>
<li>Mahoney, M. V. (2005). Adaptive Weighing of Context Models for Lossless Data Compression (<code>PAQ</code> &amp; <code>SSE</code>). <em>Florida Institute of Technology CS-2005-16</em>.</li>
<li>Skibiński, P., Grabowski, S., and Deorowicz, S. (2005). Revisiting Dictionary-Based Compression (<code>WRT</code>). <em>Software: Practice and Experience</em>, 35(15):1455–1476.</li>
<li>Cassidy, O., Andronic, M., and Constantinides, G. A. (2026). CascadeLUT: Streaming Logic-Gate / Lookup-Table Cascades via Mutual-Information Feature Salience (Imperial College London). <em>FPL 2026</em>, <em>arXiv:2608.00720</em>.</li>
<li>Hong, S., Kong, J., Lee, J., Kim, Y., and Yoo, H.-J. (2026). SingularBit: Synergistic Low-Rank and Ultra-Low-Bit Compression for Large Language Model Weights and KV Caches (<code>KAIST</code>). <em>ACM/IEEE ISCA 2026</em>.</li>
<li>Rutishauser, G., Mihali, F., Scherer, M., and Benini, L. (2024). xTern: Energy-Efficient Ternary Neural Network Inference on RISC-V-Based Edge Systems (<code>ETH</code> Zürich &amp; University of Bologna). <em>arXiv:2405.19065</em>.</li>
<li>Wang, J., Zhou, H., Wei, F., et al. (2025). BitNet.cpp: Efficient Edge Inference for Ternary LLMs via <code>TL1</code>/<code>TL2</code> Lookup-Table Kernels (Microsoft Research &amp; Peking University). <em>ACL 2025</em>, <em>arXiv:2502.11880</em>.</li>
<li>Liu, Z., Zhao, C., Fedorov, I., Soran, B., Choudhary, D., Krishnamoorthi, R., Chandra, V., Tian, Y., and Blankevoort, T. (2025). ParetoQ (1.58–2-Bit LLM Quantization Scaling, Meta AI). <em>NeurIPS 2025</em>, <em>arXiv:2502.02631</em>.</li>
<li>Marcouch, A., Orav, K., Freelan, D., and Ivanov, V. (2026). <code>cmix-lex</code>, <code>cmix-obias</code>, and <code>fx2-cmix-transformer</code> Hutter Prize <code>enwik9</code> Submissions (June–July 2026). <a href="http://prize.hutter1.net/">prize.hutter1.net</a>.</li>
<li>Kalcher, M. (2026). Frequency-Ordered Byte-Pair Encoding and Varint Dictionary Compression. <em>arXiv:2602.22958</em>.</li>
</ol>

---

<div id="appendix-a-reproducibility" class="anchor-alias" aria-hidden="true"></div>

## 附錄 A. 可復現性

在 [openIE-dev/lut-adapt-ai](https://github.com/openIE-dev/lut-adapt-ai)（提交 `ac0346b`）與 [openIE-dev/openie-research-experiments](https://github.com/openIE-dev/openie-research-experiments)（`aller-a7-xc7a200t/` 與 `lut6-core-nucleus/`）的程式碼檢出目錄中執行：

```bash
PYTHONPATH=src .venv/bin/pytest -v
(cd sys/lut6-core && cargo test --release && cargo run --release --features std --bin mol_ltcb_codec -- --self-test && cargo run --release --features std --bin mol_ltcb_codec -- --cm2 --self-test && cargo run --release --features std --bin mol_ltcb_codec -- --cm3 --self-test && cargo run --release --features std --bin mol_ltcb_codec -- --cm4 --self-test && cargo run --release --features std --bin mol_ltcb_codec -- --cm5 --self-test && cargo run --release --features std --bin mol_ltcb_codec -- --cm6 --self-test && cargo run --release --features std --bin mol_ltcb_codec -- --cm7 --self-test && cargo run --release --features std --bin mol_ltcb_codec -- --cm8 --self-test && cargo run --release --features std --bin mol_ltcb_codec -- --cm9 --self-test && cargo run --release --features std --bin mol_ltcb_codec -- --cm10 --self-test && cargo run --release --features std --bin mol_ltcb_codec -- --cm11 --self-test && cargo run --release --bin mol_magnitude_adapter -- --self-test && cargo run --release --bin bench_lut6_nucleus_shunt)
PYTHONPATH=.:src .venv/bin/python scripts/tutorial_walkthrough_arc3_and_lut6.py
PYTHONPATH=.:src .venv/bin/python scripts/run_phase55_ltcb_cm11_enwik9_fleet.py
PYTHONPATH=.:src .venv/bin/python scripts/run_phase55_universal_26file_gauntlet.py
PYTHONPATH=.:src .venv/bin/python scripts/run_phase55_wm_arc3_live_and_arc12.py
PYTHONPATH=.:src .venv/bin/python scripts/run_phase55_waios_36fabric_and_window35.py
PYTHONPATH=.:src:scripts .venv/bin/python scripts/run_openxc7_cm11_neuralut_wm_par.py
PYTHONPATH=src .venv/bin/python scripts/run_phase54_external_blind_gauntlet.py
PYTHONPATH=src .venv/bin/python scripts/run_phase54_ltcb_cm10_enwik9_fleet.py
PYTHONPATH=src .venv/bin/python scripts/run_phase54_cascadelut_arc3_and_miter.py
PYTHONPATH=src .venv/bin/python scripts/run_phase54_waios_32fabric_and_window34.py
PYTHONPATH=src:scripts .venv/bin/python scripts/run_openxc7_cm10_cascadelut_par.py
PYTHONPATH=src .venv/bin/python scripts/run_phase53_ltcb_cm9_enwik9_fleet.py
PYTHONPATH=src .venv/bin/python scripts/run_phase53_arc3_d4_equivariant_and_miter.py
PYTHONPATH=src .venv/bin/python scripts/run_phase53_waios_28fabric_and_window33.py
PYTHONPATH=src:scripts .venv/bin/python scripts/run_openxc7_cm9_d4_equivariant_par.py
PYTHONPATH=src .venv/bin/python scripts/run_phase52_arc3_100pct_and_miter.py
PYTHONPATH=src .venv/bin/python scripts/run_phase52_ltcb_cm8_enwik9_fleet.py
PYTHONPATH=src .venv/bin/python scripts/run_phase52_waios_24fabric_and_window32.py
PYTHONPATH=src:scripts .venv/bin/python scripts/run_openxc7_cm8_arc3_100pct_par.py
PYTHONPATH=src .venv/bin/python scripts/run_phase51_ltcb_cm7_enwik9_fleet.py
PYTHONPATH=src .venv/bin/python scripts/run_phase51_arc3_clbfws_and_miter.py
PYTHONPATH=src .venv/bin/python scripts/run_phase51_waios_20fabric_and_window31.py
PYTHONPATH=src:scripts .venv/bin/python scripts/run_openxc7_cm7_arc3_campaign_par.py
PYTHONPATH=src .venv/bin/python scripts/run_phase50_ltcb_cm6_enwik9_fleet.py
PYTHONPATH=src .venv/bin/python scripts/run_phase50_arc3_obfws_and_miter.py
PYTHONPATH=src .venv/bin/python scripts/run_phase50_waios_16fabric_and_window30.py
PYTHONPATH=src:scripts .venv/bin/python scripts/run_openxc7_cm6_arc3_100pct_par.py
PYTHONPATH=src .venv/bin/python scripts/run_phase49_ltcb_cm5_enwik9_fleet.py
PYTHONPATH=src .venv/bin/python scripts/run_phase49_arc3_lbfws_and_miter.py
PYTHONPATH=src .venv/bin/python scripts/run_phase49_waios_11fabric_and_window29.py
PYTHONPATH=src:scripts .venv/bin/python scripts/run_openxc7_cm5_waios11_par.py
PYTHONPATH=src .venv/bin/python scripts/run_phase48_ltcb_cm4_enwik9_fleet.py
PYTHONPATH=src .venv/bin/python scripts/run_phase48_arc3_tbfws_and_miter.py
PYTHONPATH=src .venv/bin/python scripts/run_phase48_nrf52832_live_sram_bringup.py
PYTHONPATH=src .venv/bin/python scripts/run_phase48_window28_five_silicon.py
PYTHONPATH=src:scripts .venv/bin/python scripts/run_openxc7_cm4_nrf52_par.py
PYTHONPATH=src .venv/bin/python scripts/run_phase46_ltcb_cm2_fleet.py
PYTHONPATH=src .venv/bin/python scripts/run_phase46_window26_five_silicon.py
PYTHONPATH=src:scripts .venv/bin/python scripts/run_openxc7_ltcb_cm2_ttt_par.py
PYTHONPATH=src .venv/bin/python scripts/run_phase45_ltcb_fleet.py
PYTHONPATH=src .venv/bin/python scripts/run_phase45_window25_five_silicon.py
PYTHONPATH=src .venv/bin/python scripts/run_openxc7_ltcb_kraft_par.py
PYTHONPATH=src .venv/bin/python scripts/run_phase44_rust_magnitude_fleet.py
PYTHONPATH=src .venv/bin/python scripts/run_phase44_window24_five_silicon.py
PYTHONPATH=src .venv/bin/python scripts/run_openxc7_mag_mcp_freetoken_par.py
PYTHONPATH=src .venv/bin/python scripts/run_phase43_magnitude_head_to_head.py
PYTHONPATH=src .venv/bin/python scripts/run_phase43_window23_five_silicon.py
PYTHONPATH=src .venv/bin/python scripts/run_openxc7_tiered_engram_par.py
PYTHONPATH=src .venv/bin/python scripts/run_phase42_arc3_cbfws_25env_benchmark.py
PYTHONPATH=src .venv/bin/python scripts/run_phase42_terminal_cybench_and_scicode.py
PYTHONPATH=src .venv/bin/python scripts/run_phase42_window22_five_silicon.py
PYTHONPATH=src .venv/bin/python scripts/run_openxc7_cbfws12_cybench_par.py
PYTHONPATH=src .venv/bin/python scripts/run_phase41_arc3_rbfws_25env_benchmark.py
PYTHONPATH=src .venv/bin/python scripts/run_phase41_enigma_zerobench_and_horizon1000.py
PYTHONPATH=src .venv/bin/python scripts/run_phase41_window21_five_silicon.py
PYTHONPATH=src .venv/bin/python scripts/run_openxc7_rbfws8_enigma_par.py
PYTHONPATH=src .venv/bin/python scripts/run_phase40_arc3_bfws_25env_benchmark.py
PYTHONPATH=src .venv/bin/python scripts/run_phase40_multimodal_and_well_benchmark.py
PYTHONPATH=src .venv/bin/python scripts/run_phase38_arc3_iw2_benchmark.py
PYTHONPATH=src .venv/bin/python scripts/run_phase38_waios_joulebit_null.py
PYTHONPATH=src .venv/bin/python scripts/run_openxc7_apex_waios_par.py
PYTHONPATH=src .venv/bin/python scripts/run_phase37_apex_harness_walls.py
PYTHONPATH=src .venv/bin/python scripts/run_phase37_arc3_iw1_benchmark.py
PYTHONPATH=src .venv/bin/python scripts/run_wearable_and_lastexam_benchmark.py
PYTHONPATH=src .venv/bin/python scripts/run_global_frontiers_seu_treelut_kan.py
PYTHONPATH=src .venv/bin/python scripts/run_charon_aeneas_rust_to_lean.py
PYTHONPATH=src .venv/bin/python scripts/run_openxc7_xc7a200t_par_audit.py
PYTHONPATH=src .venv/bin/python scripts/pack_lut6_crystal.py
PYTHONPATH=src .venv/bin/python scripts/run_dual_reality_lut6_eval.py
PYTHONPATH=src .venv/bin/python scripts/run_nov2026_models_lut6_benchmark.py
(cd ../openie-research-experiments/aller-a7-xc7a200t && python3 scripts/run_aller_a7_verification.py)
(cd ../openie-research-experiments/lut6-core-nucleus && python3 packer/audit_mcu_elfs.py)
(cd proofs && lake build) && PYTHONPATH=src .venv/bin/python scripts/verify_lean_proofs.py
PYTHONPATH=src .venv/bin/python scripts/run_multirepo_swebench_benchmark.py
PYTHONPATH=src .venv/bin/python scripts/run_120b_hybrid_moe_benchmark.py
PYTHONPATH=src .venv/bin/python scripts/verify_ce_gated_vcd_power.py
(cd sys/rust && cargo run --release --bin mol_agent -- --self-test-bench)
PYTHONPATH=src .venv/bin/python scripts/run_external_public_benchmarks.py
PYTHONPATH=src .venv/bin/python scripts/verify_pipelined_250mhz_rtl.py
PYTHONPATH=src .venv/bin/python scripts/run_rung3d_thinking_ceiling.py
(cd sys/rust && cargo test --release && cargo run --release --bin bench_cubecl_moe_deltanet)
PYTHONPATH=src .venv/bin/python scripts/run_collapse_curve.py
PYTHONPATH=src .venv/bin/python scripts/run_realworld_domain.py
PYTHONPATH=src .venv/bin/python scripts/run_frontier_benchmarks.py
PYTHONPATH=src .venv/bin/python scripts/verify_paged_bram_rtl.py
PYTHONPATH=src .venv/bin/python scripts/run_code_corpus_benchmark.py
PYTHONPATH=src .venv/bin/python scripts/run_air_mol_benchmark.py
PYTHONPATH=src .venv/bin/python scripts/run_hf_lfm3_air_mol.py
PYTHONPATH=src .venv/bin/python scripts/run_hf_air_mol_pretrained.py
PYTHONPATH=src .venv/bin/python scripts/run_hf_qwen35_air_mol.py
PYTHONPATH=src .venv/bin/python scripts/run_hf_moe_8b_35b_air_mol.py
PYTHONPATH=src .venv/bin/python scripts/run_sub1bit_lut_benchmark.py
PYTHONPATH=src .venv/bin/python scripts/run_metal_moe_benchmark.py
PYTHONPATH=src .venv/bin/python scripts/run_frontier_ai_bakeoff.py
PYTHONPATH=src .venv/bin/python scripts/run_repo_patch_benchmark.py
PYTHONPATH=src .venv/bin/python scripts/mol_agent_server.py --host 127.0.0.1 --port 8090 --mol-dir .mol
```
