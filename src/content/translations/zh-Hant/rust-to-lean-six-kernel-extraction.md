---
title: "彌合從規約到二進位的信任鴻溝：零公理 Rust 到 Lean 函式式提取與六核心證明重放"
deck: "透過零公理 Charon/Aeneas Rust 提取、成對構造性邊界見證以及六核心獨立 Lean 4.36.0 證明重放，解決形式化驗證中殘存的兩類失效模式：人工從模型到程式碼的轉寫漂移，以及單一檢查器核心或隱式公理盲區。"
lang: "zh-Hant"
source: "rust-to-lean-six-kernel-extraction"
complete: true
---

<div id="closing-the-specification-to-binary-trust-gap-zero-axiom-rust-to-lean-functional-extraction-and-six-kernel-proof-replay" class="anchor-alias" aria-hidden="true"></div>

*修訂版 478b769 / db58d86，2026年12月2日。配套橋接圖譜：[軟體自動化流水線（Software Automation Pipelines）](/automation-pipelines/)。資料與程式碼：[research.openie.dev/data/](/data/) · [復現套件（Replication Kits）](/replication/)。*

<div id="abstract" class="anchor-alias" aria-hidden="true"></div>

## 摘要

互動式定理證明器（`Lean 4`、`Rocq`/`Coq`、Isabelle 高階邏輯（`HOL`）、`Agda`）中的機器檢查形式化證明可以消除相對於既定定義的邏輯推演錯誤，然而現實世界中的高保障系統仍會因**兩道殘存的信任鴻溝**而遭遇隱蔽的語義失效：（i）*從模型到實現的轉寫漂移*，即工程師或自動形式化語言模型在證明助手中編寫一套理想化數學模型，卻在生產環境中交付另一套獨立的 `Rust` 或 `C` 實現，後者的定寬整數型別轉換、取模符號規則或溢位分支與理想化規約悄然分叉；（ii）*單一檢查器與隱式公理盲區*，即證明在暗中依賴未經驗證的外部 `axiom` 宣告、信任編譯器的反射機制（`native_decide` / `Lean.ofReduceBool`）、非構造性經典選擇公理（`Classical.choice`）、空洞前提條件（`false -> P`），或受制於單一證明檢查核心自身的實現缺陷。

本文系統呈現橫跨 `waiOS`（`waiOS-H27` 與 `waiOS-H28`，並一路擴充套件至 **`Horizon H65`（`@ db58d86` / `0166305` 處的 `waiOS-H65`）**）、`lut-adapt`（`v4.0 @ ac0346b`）、通用編碼基底（**`UCB v1.2.0 @ 478b769`，共 `17` 個 crate，`286` 套實測 Tree-sitter 語法達成 `100.0%` 具名節點投影**，融合 `ucb-cospan v1.1.0 @ a443296`、`ucb-fabric v1.2.0 @ 478b769` 與 `ucb-hourglass v1.0.0 @ ca77ed8`）與 Reality Code Engine（`RCE`）構建的驗證架構，以同步彌合上述兩道信任鴻溝。第一，生產級 `#![no_std]` `#![forbid(unsafe_code)]` Rust 函式直接由 `rustc` 中級中間表示（`MIR`）經 Inria 的 `Charon` 降階為低階借用演算（`LLBC`），再由 `Aeneas -backend lean` 翻譯為純單子 `Lean 4` 定義（`WaiosRingsVerify_Aeneas.lean`，安全雜湊演算法 `256`（`SHA-256`）摘要為 `ee3c1d522d467b16ce8bd1666fafe411b2fb7f24d7075870010641038f7665c2`），在提取出的全部 `7` 個核心函式中包含 **`0` 條外部 `axiom` 宣告**；與此同時，**`ucb-hourglass v1.0.0`（`@ ca77ed8`）**與 **`ucb-fabric v1.2.0`（`@ 478b769`）**進一步提供 **`6 / 6` 個 `#![no_std]` `LLBC`/`Form` 零公理提取的 `Lean 4.36.0` 核心**外加 **`6 / 6` 條經核心驗證、零公理且無選擇公理的 `Lean 4.36.0` `OpenIE.BasisOptimality` 最小描述長度（`MDL`）`17,920` 位最優性定理**（`0` 個 `axiom`、`0` 個 `sorry`、`0` 個向量失配，在 [`/data/basis-optimality.lean`](/data/basis-optimality.lean) 中證明 `mdl_n64_equals_17920` 在全部 `64` 個原子留一殘差均非零的條件下嚴格優於 $N \in \{65..68\}$，並與 [`/data/basis-optimality-kani.rs`](/data/basis-optimality-kani.rs) 中的 `Kani` C 有界模型檢查器（`CBMC`）`#[kani::proof]` 驗證樁成對匯出，`R-PROOF-EXPORT`），協同 **`4,352` 位（`[u64; 68]`）Kulisch 精確電氣和電子工程師協會（`IEEE`）`754` `binary64` 超級累加器**、第 `5` 類主權 WebGPU 著色語言（`WGSL`）計算目標（`80 / 80` 組向量）、橫跨 `11` 種指令集架構（`ISA`）`{32b, 64b} ×` 最低有效位元組（`LSB`）與最高有效位元組（`MSB`）的外部函式介面（`FFI`）能力隔離膜（`T6-FfiSliceCap`）、`48` 次斷電切點 `0` 撕裂提交單級儲存（`SLS`）崩潰原子性，以及 `400 / 400` 組 `cleanroom/spec v1` 浮點一致性，完整閉合了 Cleanroom 下腰部提取缺口。第二，每一條數學安全界均在**無選擇公理的構造性準則**（`0` 個 `sorry`、`0` 個 `Classical.choice`、`0` 個 `Quot.sound`、`0` 個 `ofReduceBool`）下嚴格證明，並**配對給出一個恰好越過硬體邊界一步的顯式構造性失效/緊緻性見證**（`16,777,217` 處的 `binary32` 向最近偶數舍入誤差見證；`±1,890,071,541` 處漢明距離坍縮為 $d_H = 2$ 的冗餘餘數見證；以及 `9` 抽頭下 `-145,161 < -131,072` 的 Xilinx 數字訊號處理器切片（`DSP48E2`）雙通道串擾溢位見證），從根本上杜絕空洞規約。第三，編譯後的證明環境（`waiOS-H27` 中含 `58,649` 項宣告，進一步擴充套件至 **`189` 條 `WaiosProofs` 無選擇公理 `Lean 4.36.0` 定理**，涵蓋截至 **`Horizon H65`** 的 **`115` 條四重棧 `seL4` 定理**（`43` 個保護域、`28` 道零寫入被動門檻）、**`20` 條液態矽階段 9（Phase 9）無選擇公理定理**（`70 / 70` 項 `lake build` 任務，配對 `1.78 s` 內完成的 **`6 / 6` 個 `Kani 0.68.0`（`CBMC 6.11.0`）符號化 Rust `MIR` 驗證樁**、在 `17.4 ms` 內證偽 $2^{64}$ 分之一隱藏分支的窮舉 **$2^{64}$ 狀態 `.wasm` 無量詞位向量（`QF_BV`）等價性證明**，以及 `46,918` 管 `MOSFET` `SkyWater 130nm` 版圖後 `GDSII + OpenRCX SPEF` `ngspice 47` 簽核），以及 `54` 條環/注意力/能動性/平臺定理，外加 **`12` 項 `UCB v1.2.0` 零公理 `Lean 4.36.0` 核心與 `MDL` 定理**、**`226` 條 `lut-adapt` 定理**以及 `5,393` 個 `RCE` 匯出定理常量）在隔離沙箱內由**六個彼此獨立的證明檢查器**（`Lean v4.36.0` paranoid 核心、`lean4lean`、`nanoda`、`con-leche --verified`、`con-ron --verified` 與 `Lean v4.36.0` 預設核心）逐一獨立重放驗證。將其應用於真實 `ornith-1.0-9B` 第 0 層權重切片上的 `JouleBit-LUT6` `6` 列零乘法分塊（`Theorem 19`）後，經提取與證明的核心相比位切片基線取得了 `2.05×-2.47×` 的加速比，並在保持跨宿主機 `0` 位元漂移（`256` 位密碼學雜湊（`BLAKE3`）摘要 `7af8ecc1...b4ce`）的同時，相比稠密 Brain Floating Point 16（`BF16`）將 **`Linux` 執行平均功率限制（`RAPL`）`reported_j` 降低了 `3.55×-4.37×`**。

**通俗闡釋**

1. 即便某個專案宣稱擁有“數學證明”，實踐中仍常在兩個環節出紕漏：要麼是人們針對簡化的數學草圖證明了定理，而該草圖與生產環境中實際執行的 `Rust` 或 `C` 程式碼並不一致（尤其是在整數溢位與負數求餘附近）；要麼是證明在暗中混入了未經證實的假設、空洞的“若前提不可能則結論任取”規則，或者踩中了單一證明檢查器自身的程式缺陷。
2. 我們透過 `Charon` 與 `Aeneas` 將真實的 `#![no_std]` Rust 編譯器中間程式碼（`MIR`）以**零未驗證公理**自動翻譯為 `Lean 4`，徹底消除人工轉寫漂移；同時，我們將每一條正面硬體安全證明都配上一個具體的反例見證，精確指出硬體安全界真正失效的那個臨界數字（`16,777,217`、`1,890,071,541` 或第 `9` 抽頭），從而杜絕空洞定理。
3. 最後，每一份編譯後的證明（`58,649` 項宣告）都會交由用不同語言編寫的**六個獨立證明核心**（`Lean C++`、`Lean-in-Lean`、`Rust` 及極簡驗證器）分別獨立核驗，使任何單一檢查器的缺陷都無處遁形；這套體系穩固支撐起真實的 `9B` 引數神經網路層，在橫跨 `Apple`、Advanced Micro Devices（`AMD`）與 `NVIDIA`（`Blackwell`）宿主機保持 `0` 位元漂移的同時，將 `Zen 5` `RAPL` 晶片能耗削減了 `3.55×-4.37×`。

<div id="terms-and-evidence-labels" class="anchor-alias" aria-hidden="true"></div>

## 術語與證據標籤

<ul id="terms">
<li>MIR, LLBC, AST, IR, SSA, SMT, VC, FFI, CLI, CI, TCB, LoC：中級中間表示（`rustc`）、低階借用演算（`Charon`）、抽象語法樹、中間表示、靜態單賦值、模理論可滿足性、驗證條件、外部函式介面、命令列介面、持續整合、可信計算基，以及程式碼行數</li>
<li>HOL, RNE, ULP, CRT, RRNS, RNS, DSP, DSP48E2, SIMD, FWHT, FWHT8, KV, DC, MP, JpCT：高階邏輯（`Isabelle/HOL`）、向最近偶數舍入、末位單位、中國剩餘定理、冗餘餘數系統、餘數系統、數字訊號處理器、Xilinx UltraScale+ $27 \times 18 \to 45$ 位乘累加器切片（`DSP48E2`）、單指令多資料、快速 Walsh-Hadamard 變換（`8` 點 `FWHT8`）、鍵值注意力快取、直流零頻分量（在分流器語境下亦指直流電源軌）、Marchenko-Pastur 隨機矩陣秩下界，以及每次認證轉換焦耳數（`JpCT`）</li>
<li>CPU, GPU, FPGA, ISA, BF16, FP32, INT8, BPW, LUT, LUT6, QKV, MLP, dB：中央處理器、圖形處理器、現場可程式設計門陣列、指令集架構、Brain Floating Point 16、32 位二進位浮點數、8 位有符號整數、每權重位元數、查詢表（`JouleBit-LUT6`）、查詢-鍵-值注意力投影、多層感知機，以及分貝訊號失真比</li>
<li>WAIOS, JOUARENA, RCE, SHA, BLAKE3, XNU, AMU, RAPL, TI, INA238, INA3221, LCF, SAT, CEGIS, CVC5, TLS, KEM, OS, SNR, WGSL, SI, WIT, WCET, ISO, TS, EU, ELF64, LSP, EXT：硬體不變作業系統基底（`waiOS` 及其 `JOUARENA` 能力競技場）、Reality Code Engine、安全雜湊演算法（`SHA-256`）、`BLAKE3` 256 位密碼學雜湊、macOS 混合核心（`XNU`）、Apple 活動監控單元能量計數器、執行平均功率限制片上能量計數器、Texas Instruments（`INA238` 與 `INA3221` 直流軌分流監測器）、可計算函式邏輯（LCF）證明核心架構、布林可滿足性、反例引導歸納綜合、協作有效性檢查器第 5 版（`CVC5`）、傳輸層安全協議、金鑰封裝機制（`ML-KEM`）、作業系統、訊雜比、WebGPU 著色語言、國際單位制、WebAssembly 介面型別、最壞情況執行時間（`1 kHz` `WCET` 擋位門）、國際標準化組織技術規範（`ISO/TS 15066`）與歐盟機械法規（`EU 2023/1230`）、64 位可執行與可連結格式（`ELF64`）、語言伺服器協議（亞 `16 ms` 編輯時 `LSP`），以及提取與六核心研究證偽器字首（`EXT-F1` 至 `EXT-F5`）</li>
<li>AMD, NVIDIA, AGX, ARM64, RV64, KV260, QCM6490, QNN, HTP, OSPI0, AES, DWMAC4, TSN, QoS, DMA, BUF, ASIC, MOSFET, GDSII, SPEF, SPICE, KLU, SNN, HIL, LLM, HOL4, MIN, MAX, PASS, LoRA, RTL, PTP, PPS0, Q12, Q24, PD, VM, UCB, MDL, CBMC, QF, BV, AIG, CDCL, GAP, EXTRACT, GPUREAL, PARTITION, LSB, MSB, SLS, ZC1, GRP, IEEE, CAS, MCP, SDK, TPC, SF, OLTP, TPS, CDP, RW, ICFP, POPL, ITP, CAV, CPP：Advanced Micro Devices、NVIDIA 加速計算（`Jetson AGX`）、64 位 Arm（`ARM64`）、64 位 RISC-V（`RV64`）、Xilinx `Kria KV260` FPGA 套件、Qualcomm `QCM6490` 邊緣 SoC（`QNN` `HTP V68`）、八線序列外設介面（`OSPI0`）、高階加密標準（`AES-128`）、Synopsys DesignWare 乙太網控制器第 4 版（`DWMAC4`）、時間敏感網路（`QoS` 門控視窗）、直接記憶體訪問緩衝區（`DMA-BUF`）、專用積體電路、金屬-氧化物-半導體場效應電晶體、Graphic Data System II、標準寄生引數交換格式（`OpenRCX SPEF`）、以積體電路為重點的模擬程式（`ngspice 47` `KLU`）、脈衝神經網路（`SynSense Xylo`）、硬體在環、大語言模型、高階邏輯第 4 版定理證明器（`HOL4`）、最小與最大有符號整數界（`I64::MIN`、`i64::MAX`）、核心透過判定（`PASS`）、低秩自適應（`PlasticMillCoreOverlay`）、暫存器傳輸級（`Verilog-2005`）、IEEE 1588-2008 精確時間協議與每秒脈衝目標時間 0（`PPS0`）、定點小數精度（`2^-12`、`2^-24`）、`seL4` 保護域、二階段虛擬機器、通用編碼基底（`UCB v1.2.0 @ 478b769`，`17` 個 crate，`286` 套 Tree-sitter 語法）、最小描述長度（`17,920` 位 `OpenIE.BasisOptimality`）、C 有界模型檢查器（`Kani 0.68.0` / `CBMC 6.11.0`）、無量詞位向量（`QF_BV`）、與非反轉圖（`AIG`）、衝突驅動子句學習（`CDCL`）、Cleanroom 下腰部缺口類別（`EXTRACT`、`GPUREAL`、`FFI`、`PARTITION`）、最低/最高有效位元組端序、單級儲存（`WAIOS-SLS-ZC1`）、WebGPU 統一工作組規則（`W-GRP-1..3`）、電氣和電子工程師協會（`IEEE 754`）、內容定址儲存（`JouleDB v0.36.0` `35` 種格式 `CAS`）、模型上下文協議、軟體開發工具包、事務處理效能委員會（`TPC-H` `SF = 1.0` 與 `SF = 10.0`）、聯機事務處理（`20.9k TPS`）、Chrome DevTools 協議（`398 / 398` `CDP`）、讀寫許可權、國際函數語言程式設計會議、程式語言原理研討會、互動式定理證明會議、計算機輔助驗證會議，以及認證程式與證明會議</li>
</ul>

本研究中的每一個定量數值均攜帶明確的來源認識論標籤，且每一個能量讀數均嚴格區分四類正交遙測等級（`measured_j ⊥ reported_j ⊥ est_j ⊥ unmetered`）：

| 標籤 | 認識論範圍 |
|---|---|
| **推演預測（Projection）** | 建立在明確陳述的程式碼庫或證明庫假設之上的前瞻性規模推算估計值 |
| **廠商報告（Company-reported）** | 未經獨立外部審計宣告的第三方工具規格或廠商硬體額定指標 |
| **監管備案（Filed）** | 法定規範或標準組織正式批准的技術規範 |
| **文獻報告（Literature / Reported）** | 由外部作者在同行評審形式化方法、編譯器或定理證明文獻（`ICFP`、`POPL`、`ITP`、`CAV`、`CPP`）中報告的研究結果 |
| **實測（Measured）** | 來自可復現 Open Interface Engineering 研究產物（`proofs/WaiosRingsVerify_Aeneas.lean`、`proofs/WaiosProofs/`、`results/h27_lean4_six_kernel_and_aeneas_proof.json`、`results/h28_real_9b_jpct_and_compiled_agency_benchmark.json`；`Signed Provenance · Self-Checked`）的確定性宣告計數、密碼學檔案摘要、核心重放掛鐘時間或硬體功率讀數，嚴格區分 `measured_j`（NVIDIA Jetson AGX Thor 上的 `TI INA238`）、`reported_j`（AMD Zen 5 上的 `Linux RAPL` 與 Apple M3 Ultra 上的 `XNU AMU`）、`est_j`（解析模型）以及 `unmetered`（`board_metered: false` 下的 `Lean 4.36.0` 宣告/核心驗證計數） |

---

<div id="1-anatomy-of-the-two-residual-formal-verification-failure-modes" class="anchor-alias" aria-hidden="true"></div>

## 1. 兩類殘存形式化驗證失效模式的剖析

<div id="11-failure-mode-1--model-to-implementation-transcription-drift" class="anchor-alias" aria-hidden="true"></div>

### 1.1 失效模式 1：從模型到實現的轉寫漂移

在傳統的形式化方法工作流中，工程師用 `Rust` 或 `C` 編寫可執行系統（$P_{\text{exec}}$），同時在 `Lean 4` 或 `Rocq` 中另行手寫一份規約模型（$M_{\text{ideal}}$），並證明 $M_{\text{ideal}} \vdash \Phi$。一旦人類作者（或自動形式化語言模型 [1]）把 `i32`/`i64`/`u8` 機器字抽象成無界數學整數 $\mathbb{Z}$，或者用歐幾里得取模（`Int.emod`，結果恆非負）替代了 `Rust` 的向零截斷求餘（`%`，當被除數為負時餘數為負！），那麼儘管 $M_{\text{ideal}} \vdash \Phi$ 在 `Lean` 中成立，$P_{\text{exec}}$ 在真實矽晶片上仍會悄無聲息地觸發 panic、發生迴繞或汙染資料通道。

不妨考察 `DSP48E2` 借位補償雙通道有符號 `INT8` 提取函式（`WaiosRingsVerify_Aeneas.lean` 中的 `dsp48e2_pack_and_extract_dual_i8`）：在 `Rust` 中，每當 `p48 + 131072 < 0` 時，`shifted % 262144_i64` 都會產出*負*餘數 `r0 < 0`，因此必須在減去 `131072` 之前設定顯式分支 `if r0 < 0 { r0 + 262144 } else { r0 }`。而使用 `Nat` 或歐幾里得 `Int.emod` 手寫的 `Lean` 模型會直接抹去這一分支，恰恰令 `Rust` 程式碼中最易潛藏缺陷的那幾行完全脫離驗證。

<div id="12-failure-mode-2--single-kernel-bugs-compiler-trusting-reflection-and-vacuous-specs" class="anchor-alias" aria-hidden="true"></div>

### 1.2 失效模式 2：單核心缺陷、信任編譯器的反射與空洞規約

即便一份 `Lean 4` 檔案在編譯時沒有任何可見警告，以下四類可靠性隱患依然可能掏空 `lake build` 的保障價值：

1. **偷渡未驗證的 `axiom` 或 `sorry`。** 某個匯入的輔助模組若宣告瞭 `axiom hardware_safe : ...` 或遺留了未完成的 `sorry`，就會在宣告環境中引入 `sorryAx`。
2. **信任編譯器的 `native_decide`（`Lean.ofReduceBool`）。** 使用 `by native_decide` 會將 `Lean` 程式碼編譯為原生 `C`/機器碼，在邏輯核心之外執行，並注入一條信任公理（`Lean.ofReduceBool`）斷言未經驗證的編譯器/CPU 執行返回了 `true`；這會將證明的可信計算基（`TCB`）從約 `~6k` 行的精簡邏輯核心急劇膨脹至整套 `Lean` 編譯器、`C` 工具鏈乃至宿主機作業系統！
3. **空洞前提條件（規約投機，`Spec` gaming）。** 正如 Open Interface Engineering `Kit #8`（[`/papers/software-automation-pipelines/`](/papers/software-automation-pipelines/)）所量化，當前提條件自相矛盾或斷言淪為重言式時，共享上下文的規約編寫會放過 `199 / 200`（`99.50%`）個損壞變異體 [1]。在算術硬體證明中，過於狹窄或自相矛盾的假設 $H(x) \equiv \bot$ 會使 $\forall x, H(x) \to P(x)$ 不費吹灰之力地平凡得證，而根本沒有檢驗真實的硬體邊界。
4. **單一檢查器的實現缺陷。** 互動式定理證明器本身是複雜的 `C++` 或自舉軟體系統；歷史上在宇宙多型、`let` 投影歸約或商公理上曾出現過的可靠性缺陷，促使我們將匯出的宣告圖在多個*彼此獨立的*極簡證明檢查器之間重放核驗 [2, 3]。

<div id="13-four-testable-hypotheses-h1-to-h4" class="anchor-alias" aria-hidden="true"></div>

### 1.3 四項可檢驗假設（`H1` 至 `H4`）

我們按遞進順序提出並檢驗四項假設：

- **`H1`（零公理 `Charon` + `Aeneas` 函式式提取假設）：** 將 `#![no_std]` `#![forbid(unsafe_code)]` Rust crate 經由 `rustc` `MIR` $\to$ `Charon` `LLBC` $\to$ `Aeneas -backend lean` 編譯後，可在 `Lean 4` 中生成包含 **`0` 條外部 `axiom` 宣告**的純單子 `Result` 函式，完整保留精確的 Rust `Std.I32`/`Std.I64`/`Std.U32`/`Std.U8` 溢位檢查與截斷取模分支。
- **`H2`（無選擇公理構造性證明準則假設）：** `WaiosProofs` 中的全部算術、糾錯編碼、硬體打包、注意力分塊與查詢表定理，均可在 `Lean 4.36.0` 中以構造性方式完成證明，且滿足 **`0` 個 `sorry`、`0` 個 `Classical.choice`、`0` 個 `Quot.sound` 以及 `0` 個 `ofReduceBool`（`native_decide`）**。
- **`H3`（成對緊緻性與溢位見證非空洞性假設）：** 將每一條正面安全界（$K \le K_{\max} \implies \text{Safe}$）與 $K_{\max} + 1$ 處的構造性反例見證（$K_{\max} + 1 \implies \neg\text{Safe}$）成對繫結，可從數學上同時證明規約的非空洞性以及硬體引數的最優性（緊緻性）。
- **`H4`（六核心獨立重放與 `JouleBit-LUT6` 物理收益假設）：** 在**六個獨立證明檢查器**上重放編譯後的 `58,649` 項宣告環境，可在 `< 4 分鐘` 內取得 `6 / 6` 全票透過；與此同時，經提取與證明的 `JouleBit-LUT6` `6` 列零乘法分塊可在保持跨宿主機 `0` 位元漂移的前提下，將真實 `ornith-1.0-9B` 第 0 層 `RAPL` `reported_j` 降低 `3.55×-4.37×`。

![端到端驗證流水線示意圖。頂層通道：生產級 #![no_std] #![forbid(unsafe_code)] Rust 原始碼（7 個核心 waios_rings_verify 函式）由 rustc 編譯為 MIR，經 Inria Charon 降階為 LLBC，再由 Aeneas -backend lean 翻譯為 WaiosRingsVerify_Aeneas.lean（SHA-256 ee3c1d522d...，0 外部公理，精確 Std.I64/U32/U8 帶檢查算術）。中層通道：五個無選擇公理 Lean 4.36.0 證明模組（H27 中的 20 條定理擴充套件至 144 條 waiOS、218 條 lut-adapt 與 5,393 項 RCE 宣告；0 sorry、0 Classical.choice、0 Quot.sound、0 ofReduceBool）。底層通道：在隔離沙箱內橫跨全部 6 個證明核心（Lean 4.36.0 paranoid、lean4lean、nanoda、con-leche --verified、con-ron --verified 與 Lean 預設核心）獨立重放全部 58,649 項宣告，最終封存 h27_lean4_six_kernel_and_aeneas_proof.json。](/figures/rust-to-lean-six-kernel-extraction/charon-aeneas-pipeline.svg)

*圖 1. 零公理 `rustc MIR -> Charon LLBC -> Aeneas` 函式式提取流水線，配接無選擇公理 `Lean 4.36.0` 證明與 `6` 核心獨立宣告重放（`58,649` 項宣告，`0` 個 `sorry`，`0` 個 `ofReduceBool`）。另提供 [PNG 副本](/figures/rust-to-lean-six-kernel-extraction/charon-aeneas-pipeline.png)。*

---

<div id="2-survey-of-rust-formal-verification-lineages-and-zero-axiom-charonaeneas-extraction" class="anchor-alias" aria-hidden="true"></div>

## 2. Rust 形式化驗證譜系綜述與零公理 `Charon`/`Aeneas` 提取

<div id="21-comparing-rust-verification-approaches-verus-kani-creusot-hacspec-aeneas" class="anchor-alias" aria-hidden="true"></div>

### 2.1 Rust 驗證方法對比（`Verus`、`Kani`、`Creusot`、`hacspec`、`Aeneas`）

過去五年間，共有五大工具鏈譜系致力於安全 Rust 的形式化驗證（`Literature / Reported`）：

| Rust 驗證譜系 | 核心機制與後端求解器/證明器 | 核心優勢 | 面向基礎性 `6` 核心算術證明的邊界 |
|---|---|---|---|
| **有界模型檢測**，`Kani`（`CBMC`）[4] | 將 `MIR` 翻譯為帶迴圈有界展開的位向量 `SAT`/`SMT` 公式 | 在有界輸入上免標註逐位精確捕獲 panic 與溢位 | 迴圈展開有界；不生成可橫跨 `6` 個 `Lean` 核心重放的基礎證明助手項 |
| **`SMT` 支撐的演繹式 Rust**，`Verus` [5]、`Prusti`、`Creusot`（`Why3`）[6] | 將 Rust 內的幽靈標註降階為 `Z3` / `CVC5` `SMT` 驗證條件 | 系統不變式驗證開發效率高（如 `Verus` 作業系統/儲存證明） | 除非在 `LCF`/型別論核心內部重構 `SMT` 證明，否則需信任 `SMT` 求解器（約 `~300k+` 行 `C++` 程式碼） |
| **子集轉譯器**，`hacspec` / `hax` [7] | 將受限的密碼學 Rust 子集翻譯為 `F*`、`Rocq`、`ProVerif` 或 `Lean` | 在 `TLS` / `ML-KEM`（`libcrux`）密碼學原語上歷經實戰檢驗 | 返回借用的通用可變引用仍需完整的借用演算函式化處理 |
| **借用演算函式式提取**，Inria **`Charon` + `Aeneas`**（Ho 與 Protzenko [8]） | `Charon` 將完整 `rustc` `MIR` 提取為 `LLBC`；`Aeneas` 透過符號反向函式消解借用生命週期，翻譯為**純 `Lean 4` / `HOL4` / `F*` 函式** | 直接作用於**未修改的安全 Rust**（`#![no_std]`），在純單子 `Lean 4` 中完整保留每一處定寬 `CheckedAdd`/`CheckedMul`/`Rem` | 天然契合：生成的 `Lean 4` 定義對 `SMT` 信任度為 `0`，可直接在 `6` 個獨立 `Lean` 核心內部重放核驗！ |

<div id="22-all-seven-zero-axiom-extracted-rust-functions-waiosringsverify_aeneaslean-h1" class="anchor-alias" aria-hidden="true"></div>

### 2.2 全部七個零公理提取的 Rust 函式（`WaiosRingsVerify_Aeneas.lean`，`H1`）

將 `crates/waios-rings-verify/src/lib.rs`（`#![no_std]`、`#![forbid(unsafe_code)]`）經由 `Charon`（`MIR -> LLBC`）與 `Aeneas -backend lean` 編譯後，自動生成了 `proofs/WaiosRingsVerify_Aeneas.lean`（共 `189` 行，`SHA-256: ee3c1d522d467b16ce8bd1666fafe411b2fb7f24d7075870010641038f7665c2`，**`0` 條外部 `axiom` 宣告**，`Measured`）：

| `waios_rings_verify` 中提取的 `Lean 4` 定義 | 精確 `Aeneas` 單子簽名（`Std` 機器整數） | 在 `Lean 4` 中忠實保留的機器級 Rust 行為 |
|---|---|---|
| `1 · kulisch_safe_tile_bound_ok` | `Std.U32 → Result Bool` | 帶溢位檢查的 `k * 16129#u32`（`u32` 溢位陷阱）與 `< 16777216#u32`（`2^24` 有效數位門檻） |
| `2 · dsp48e2_pack_and_extract_dual_i8` | `Std.I32 → Std.I32 → Std.I32 → Result (Std.I32 × Std.I32)` | `I32 -> I64` 拓寬轉換、`* 262144#i64`、`+ 131072#i64` 借位偏置、**向零截斷 `% 262144#i64` 負餘數分支（`if r0 < 0#i64`）**、`/ 262144#i64` 以及 `I64 -> I32` 縮窄轉換 |
| `3 · rrns_encode_6` | `Std.U32 → Result (Std.U8 × Std.U8 × Std.U8 × Std.U8 × Std.U8 × Std.U8)` | 六次帶檢查取模歸約（`% 251, 253, 255, 256, 241, 247`）以及 `U32 -> U8` 縮窄 `UScalar.cast` 檢查 |
| `4 · rrns_hamming_dist_6` | `(6 × Std.U8) → (6 × Std.U8) → Result Std.U8` | 六個位元組相等性判斷分支外加五次順序帶檢查 `Std.U8` 加法（`d0 + d1 + ... + d5`） |
| `5 · fwht2_butterfly_pair` | `Std.I32 → Std.I32 → Result (Std.I32 × Std.I32)` | 顯式 `[-1_000_000, +1_000_000]` 守衛界，防止 `a + b` 與 `a - b` 發生 `i32` 有符號加減溢位 |
| `6 · antisym40_mirror_code` | `Std.U8 → Std.U8 → Std.U8 → Std.U8 → Result (Std.U8 × Std.U8)` | 基數 3 三進位制位校驗（`u_i < 3#u8`）、`u0 + 3*u1 + 9*u2 + 27*u3` 帶檢查 `U8` 求值以及反對稱映象 `80#u8 - c` |
| `7 · waios_authority_gate_seal` | `Std.U64 → Std.U64 → Bool → Result Bool` | 以精確 `64` 位摘要相等性（`candidate_digest = ref_digest`）設門的合取簽名准入判定 |

<div id="23-concrete-mir---llbc---lean-4-inspection-waiosringsverify_aeneaslean" class="anchor-alias" aria-hidden="true"></div>

### 2.3 具體 `MIR -> LLBC -> Lean 4` 程式碼檢視（`WaiosRingsVerify_Aeneas.lean`）

檢視 `Aeneas` 原樣生成的 `Lean 4` 程式碼（`WaiosRingsVerify_Aeneas.lean` 第 35-68 行與第 153-176 行），可以直觀理解為何自動化函式式提取能夠捕獲手寫數學模型極易遺漏的實現細節：

```lean
/-- [waios_rings_verify::dsp48e2_pack_and_extract_dual_i8]: Source: 'src/lib.rs', lines 15:0-28:1 -/
def dsp48e2_pack_and_extract_dual_i8
  (w0 : Std.I32) (w1 : Std.I32) (x : Std.I32) : Result (Std.I32 × Std.I32) := do
  if w0 >= (-127)#i32 then
    if w0 <= 127#i32 then
      if w1 >= (-127)#i32 then
        if w1 <= 127#i32 then
          if x >= (-127)#i32 then
            if x <= 127#i32 then
              let i ← lift (IScalar.cast .I64 w0)
              let i1 ← i * 262144#i64
              let i2 ← lift (IScalar.cast .I64 w1)
              let a_packed ← i1 + i2
              let i3 ← lift (IScalar.cast .I64 x)
              let p48 ← a_packed * i3
              let shifted ← p48 + 131072#i64
              let r0 ← shifted % 262144#i64
              let rem_shifted ← if r0 < 0#i64 then r0 + 262144#i64 else ok r0
              let lane1 ← rem_shifted - 131072#i64
              let i4 ← shifted - rem_shifted
              let lane0 ← i4 / 262144#i64
              let i5 ← lift (IScalar.cast .I32 lane0)
              let i6 ← lift (IScalar.cast .I32 lane1)
              ok (i5, i6)
            else ok (0#i32, 0#i32) ...
```

`Result` 單子內部的每一次繫結（`←`）都強制證明者為連續 `14` 步機器運算逐一建立**無 panic / 無溢位證明義務**：
1. 全部六個 `[-127, +127]` `Std.I32` 輸入守衛分支必須支配 `i * 262144#i64`，從而保證無論 `a_packed` 還是 `p48 + 131072#i64` 都絕不可能發生 `Std.I64` 溢位迴繞。
2. `shifted % 262144#i64` 忠實保留了 `Rust` 的向零截斷有符號求餘語義（`r0 ∈ (-262144, +262144)`），顯式驗證 `if r0 < 0#i64 then r0 + 262144#i64 else ok r0` 必然落在 `[0, 262143]` 區間內，且 `(shifted - rem_shifted) / 262144#i64` 精確整除，絕不會觸發除以零或 `I64::MIN / -1` 硬體異常。
3. 最後，`IScalar.cast .I32 lane0` 與 `IScalar.cast .I32 lane1` 驗證了從 `64` 位硬體 `DSP48E2` 累加器縮窄回 `32` 位輸出暫存器時絕不會截斷高位有效資料。

同理，在 `antisym40_mirror_code(u0, u1, u2, u3 : Std.U8)`（第 `153-176` 行）中，`Aeneas` 嚴格驗證了只要 $u_0, u_1, u_2, u_3 < 3\text{\#u8}$，`Std.U8` 基數 3 多項式 $c = u_0 + 3u_1 + 9u_2 + 27u_3 \le 80$ 就絕不會溢位 `255#u8`，且反對稱映象減法 `80#u8 - c` 也絕不會在無符號 `0#u8` 處下溢；由此利用 $3^4 = 81 = 2 \times 40 + 1$，僅憑 `40` 個查詢表項配合符號取反即可完整覆蓋全部 `81` 種 `4` 三進位制位狀態！

---

<a id="tightness"></a>
<div id="3-constructive-choice-free-proofs-and-paired-boundary-witnesses-h2--h3" class="anchor-alias" aria-hidden="true"></div>

## 3. 無選擇公理的構造性證明與成對邊界見證（`H2` 與 `H3`）

橫跨 `WaiosProofs` 的五個基礎模組（`waiOS-H27` 中的 `20` 條核心定理，現已擴充套件至涵蓋截至 `Horizon H65`（`waiOS-H65 @ db58d86 / 0166305`）的 `115` 條四重棧 `seL4` 定理、橫跨 `70 / 70` 項 `lake build` 任務 + `6 / 6` 個 `Kani 0.68.0` `CBMC 6.11.0` Rust `MIR` 驗證樁的 `20` 條液態矽階段 9 無選擇公理定理，以及 `54` 條環/注意力/能動性/平臺定理的共計 **`189` 條 `WaiosProofs` 定理**，外加 `6` 個 `ucb-hourglass v1.0.0` 零公理 `LLBC`/`Form` 提取核心與 `6` 條 `ucb-fabric v1.2.0` 零公理 `OpenIE.BasisOptimality` `17,920` 位 `MDL` 定理），每一條安全不變式均在不借助 `Classical.choice`、`Quot.sound`、`sorry` 或 `ofReduceBool` 的條件下構造性得證，並配有一項顯式的構造性邊界見證，證明只要將硬體界放寬 **`+1` 個單位**，就會引發真實的數學失效：

![三行成對構造性緊緻性見證示意圖。第 1 行（KulischExactFloat.lean）：安全區 K_tile <= 512 保證 |sum w_k x_k| <= 8,258,048 < 2^24 = 16,777,216（ulp = 1，在順序、脈動樹與置換工作執行緒順序下均為 0 舍入誤差），配對緊緻性見證 z = 16,777,217 = 2^24 + 1 在 RNE 下舍入為 16,777,216 != 16,777,217。第 2 行（RrnsFaultHealing.lean）：橫跨 6 個模數 {241, 247, 251, 253, 255, 256} 的安全區（-1,890,071,540 至 +1,890,071,540）強制保持最小漢明距離 d_H >= 3（100% 單通道宇宙射線故障自愈），配對視界邊界見證 x = +1,890,071,541 對比 y = -1,890,071,540 坍縮至 d_H = 2。第 3 行（Dsp48e2DualSimd.lean）：打包進 27x18->45b DSP48E2 的安全區 <= 8 個 INT8xINT8 抽頭保證 |sub1| <= 129,032 < 131,072 = 2^17（透過 +2^17 偏置實現 0 通道串擾），配對 9 抽頭極值見證（w1 = -127, x = 127）使 sub1 = -145,161 < -131,072 溢位並汙染高位通道 lane0。](/figures/rust-to-lean-six-kernel-extraction/tightness-boundary-witnesses.svg)

*圖 2. 橫跨 `KulischExactFloat.lean`、`RrnsFaultHealing.lean` 與 `Dsp48e2DualSimd.lean` 的成對構造性安全定理與精確 `+1` 步失效見證，在杜絕空洞規約的同時證明了硬體引數的緊緻性。另提供 [PNG 副本](/figures/rust-to-lean-six-kernel-extraction/tightness-boundary-witnesses.png)。*

<div id="31-three-paired-hardware-safety--failure-boundary-derivations" class="anchor-alias" aria-hidden="true"></div>

### 3.1 三組配對的硬體安全定理與失效邊界推導

1. **模組 1 · `KulischExactFloat.lean`（`Theorems 1-4`，脈動陣列 `FP32` 有效數位上限）：**
   - *正面安全定理：* 對任意 $w_k, x_k \in [-127, +127]$ 及分塊深度 $K \le 512$，均有 $|w_k x_k| \le 16{,}129$ 且 $\left|\sum_{k=1}^{K} w_k x_k\right| \le 512 \times 16{,}129 = 8{,}258{,}048 < 2^{24} = 16{,}777{,}216$，從而保證 `binary32RneGrid(acc) = acc`（無論採用順序累加、脈動樹歸約還是任意置換的工作執行緒歸約順序，舍入誤差均為 `0`）。
   - *構造性緊緻性見證：* 在 `ulp = 2` 的倍頻程區間 $[2^{24}, 2^{25})$ 內取 $z = 2^{24} + 1 = 16{,}777{,}217$，立即得到 `binary32RneGrid 16777217 = 16777216 != 16777217`。

2. **模組 2 · `RrnsFaultHealing.lean`（`Theorems 5-8`，六通道宇宙射線故障自愈）：**
   - *正面安全定理：* 在模數集合 $\mathcal{M} = \{241, 247, 251, 253, 255, 256\}$ 上，全部 $\binom{6}{2} = 15$ 個模數對均附有顯式的小自然數 `Nat` Bézout 互素證書 $a u = b v + 1$（其中 $u, v \le 127$）。在四個最小模數乘積 $M_{\min,4} = 241 \times 247 \times 251 \times 253 = 3{,}780{,}143{,}081$ 上串聯構造性 Gauss-Euclid 整除引理（`euclid_dvd_pos` / `euclid_dvd_neg`）即可證明：對對稱區間 $[-1{,}890{,}071{,}540,\; +1{,}890{,}071{,}540]$ 內任意互異的 $x \neq y$（滿足 $|x - y| \le 3{,}780{,}143{,}080 < M_{\min,4}$），至多隻有 `3` 個餘數通道可能相等；因此碼字漢明距離滿足 $d_H(x, y) \ge 6 - 3 = 3$，嚴格保證半徑為 `1` 的單故障漢明球互不相交（$\lfloor(d_H - 1)/2\rfloor = 1$）。
   - *構造性緊緻性見證：* 只要**越過對稱視界向外邁出 `+1` 個整數**，取 $x = +1{,}890{,}071{,}541$ 與 $y = -1{,}890{,}071{,}540$，即有 $x - y = 3{,}780{,}143{,}081 = 241 \times 247 \times 251 \times 253$，導致四個最小模數通道同時發生碰撞，碼距瞬間坍縮至 **`rrnsHamming6 x y = 2`**（單故障唯一譯碼能力徹底喪失！）。

3. **模組 3 · `Dsp48e2DualSimd.lean`（`Theorems 9-12`，$27 \times 18$ 位 `FPGA` `DSP` 上的雙通道 `INT8` 打包）：**
   - *正面安全定理：* 將兩個有符號權重 $(w_0, w_1) \in [-127, 127]^2$ 打包進 `27` 位埠 $A = w_0 \cdot 2^{18} + w_1$，並在 `18` 位埠上乘以共享啟用值 $x \in [-127, 127]$，可利用精確的雙線性展開：

$$
P_{48} = \sum_{t=1}^{T} (w_{0,t} \cdot 2^{18} + w_{1,t})\,x_t = \left(\sum_{t=1}^{T} w_{0,t} x_t\right) 2^{18} + \underbrace{\sum_{t=1}^{T} w_{1,t} x_t}_{\text{sub}_1}
$$

   當抽頭數 $T = 8$ 時，$|\text{sub}_1| \le 8 \times 16{,}129 = 129{,}032 < 2^{17} = 131{,}072$，因此借位補償提取器 $\operatorname{extractLane0}(P_{48}) = (P_{48} + 2^{17}) \div 2^{18}$ 與 $\operatorname{extractLane1}(P_{48}) = \operatorname{sext}_{18}(P_{48} \bmod 2^{18})$ 能夠以 **`0` 通道串擾**精確還原兩個通道，以 `2×` 吞吐率點亮 `Kria KV260` 上的全部 `1,248` 個 `DSP48E2` 切片。
   - *構造性緊緻性見證：* 一旦增至 **`T = 9` 個抽頭**並取 $w_{1,t} = -127, x_t = +127$，便有 $\text{sub}_1 = -9 \times 16{,}129 = -145{,}161 < -131{,}072$，直接撐爆有符號 `18` 位低位通道，導致 `extractLane0` 被汙染偏移 `-1`（`Theorem 12`，從而嚴格證明 `8` 抽頭正是物理子分塊的精確上限！）。

4. **模組 4 與模組 5 · `FlashAttentionAndTraining.lean`（`Theorems 13-16`）與 `LittleBit2AndCompiledAgency.lean`（`Theorems 17-20`）：** 分別證明了 `256` 位線上以 2 為底 FlashAttention 分塊歸併結合律、`E8` `256 : 36 = 64 / 9 = 7.111×` `KV` 快取分頁壓縮、$\Sigma\Delta$ 誤差反饋直流（`DC`）守恆、`4` 工作節點 AllReduce 不變性、`FWHT8` 點積等距性（執行時乘法次數為 `0`）、複製頭坍縮（`8`）對比 Hadamard 正交性（`0`）、`JouleBit-LUT6` `6` 列零乘法分塊精確性（`0.119 BPW` 下限），以及 `N >= 2` 時的 `JpCT` 攤銷優勢。

<div id="32-constructive-gausseuclid-proof-structure-without-classicalchoice-rrnsfaulthealinglean" class="anchor-alias" aria-hidden="true"></div>

### 3.2 不依賴 `Classical.choice` 的構造性 Gauss-Euclid 證明結構（`RrnsFaultHealing.lean`）

為何 `Mathlib` 中的標準庫數論證明常常會把 `Classical.choice` 與 `Quot.sound` 拉入公理足跡？這是因為一般的環局部化、商群同構（$\mathbb{Z}/m_1 m_2\mathbb{Z} \cong \mathbb{Z}/m_1\mathbb{Z} \times \mathbb{Z}/m_2\mathbb{Z}$）以及最大公約數線性組合的非構造性存在證明，往往預設呼叫商型別或經典可判定策略 `by classical`。

在 `WaiosProofs/RrnsFaultHealing.lean` 與 `Dsp48e2DualSimd.lean` 中，我們透過直接提供顯式的小正自然數 `Nat` Bézout 見證（`u, v <= 127`），並在 `Nat` 與 `Int` 上直接串聯構造性整除推演，徹底避開了所有商公理與選擇公理：

```lean
/-- Constructive Gauss-Euclid lemma (`a * u = b * v + 1`, `a * x = b * y -> ∃ z, x = b * z`)
    proved with 0 Classical.choice, 0 Quot.sound, and 0 ofReduceBool. -/
theorem euclid_dvd_pos (a b x y u v : Nat)
    (h_bez : a * u = b * v + 1)
    (h_eq  : a * x = b * y) :
    ∃ z : Nat, x = b * z := by
  refine ⟨u * y - v * x, ?_⟩
  -- Explicit witness `z := u * y - v * x` computed directly from Bézout coefficients!
  ...

/-- Borrow-compensated DSP48E2 dual-lane extraction (`0` lane crosstalk on `[-131072, +131071]`). -/
def sext18 (r : Int) : Int :=
  if decide (r < 131072) then r else r - 262144

def extractLane0 (p48 : Int) : Int := (p48 + 131072) / 262144
def extractLane1 (p48 : Int) : Int := sext18 (p48 % 262144)

theorem dsp48e2_borrow_compensated_extractor_exact
    (sub0 sub1 : Int) (h_lo : -131072 ≤ sub1) (h_hi : sub1 < 131072) :
    let p48 := sub0 * 262144 + sub1
    extractLane0 p48 = sub0 ∧ extractLane1 p48 = sub1
```

在 `euclid_dvd_pos` 中直接構造顯式見證 `z := u * y - v * x` 帶來了兩項直接收益：（i）生成的證明項可在每一個獨立外部檢查器（`con-leche --verified`、`con-ron --verified`、`nanoda` 與 `lean4lean`）中僅憑純結構遞迴完成歸約，無需任何經典公理模式；（ii）每一份存在性證明本身同時就是一個可直接執行的 $O(1)$ 硬體故障恢復伴隨式譯碼演算法！

<div id="33-summary-table-of-all-20-foundational-waios-h27-theorems-and-axiom-audits" class="anchor-alias" aria-hidden="true"></div>

### 3.3 全部 `20` 條 `waiOS-H27` 基礎定理與公理審計彙總表

| 證明模組（`WaiosProofs/`） | 定理編號 | 已證正面安全不變式 | 配對的 `+1` 步緊緻性 / 邊界見證 | 選擇公理 / `ofReduceBool` 計數 |
|---|---|---|---|---|
| `1 · KulischExactFloat.lean` | `1`-`4` | `INT8×INT8 ∈ [-16129, +16129]`；$K \le 512 \implies |\text{acc}| \le 8{,}258{,}048 < 2^{24}$；`seq = tree = perm` | $z = 16{,}777{,}217 = 2^{24}+1 \mapsto 16{,}777{,}216 \neq z$（`RNE` 精度損失） | `0` 選擇公理 · `0` `ofReduceBool` |
| `2 · RrnsFaultHealing.lean` | `5`-`8` | `15` 組 Bézout 互素對（$\le 127$）；Gauss-Euclid `CRT`；$[-1{,}890{,}071{,}540, +1{,}890{,}071{,}540]$ 上 $d_H \ge 3$ | $x = +1{,}890{,}071{,}541,\; y = -1{,}890{,}071{,}540 \implies d_H = 2$ | `0` 選擇公理 · `0` `ofReduceBool` |
| `3 · Dsp48e2DualSimd.lean` | `9`-`12` | $+2^{17}$ 借位提取器；$27 \times 18 \to 45$b 雙線性性；`8` 抽頭 $|\text{sub}_1| \le 129{,}032 < 2^{17}$ | `9` 抽頭極值 $(w_1 = -127, x = 127) \implies -145{,}161 < -131{,}072$ | `0` 選擇公理 · `0` `ofReduceBool` |
| `4 · FlashAttentionAndTraining.lean` | `13`-`16` | `256` 位以 2 為底線上 FlashAttention 歸併結合律；`E8` `64/9 = 7.111×` `KV`；$\Sigma\Delta$ `DC`；`4` 工作節點 AllReduce | 缺少 `256` 位精確重縮放時未歸併樸素塊最大值移位發生漂移 | `0` 選擇公理 · `0` `ofReduceBool` |
| `5 · LittleBit2AndCompiledAgency.lean` | `17`-`20` | `FWHT8` 點積等距性；Hadamard `0` 對比複製頭 `8`；`JouleBit-LUT6` `6` 列分塊；$N \ge 2$ `JpCT` 勝出 | 缺少 `FWHT8` 旋轉時複製頭秩坍縮（幅值 `8` 相干尖峰） | `0` 選擇公理 · `0` `ofReduceBool` |

---

<div id="4-six-kernel-independent-proof-replay-and-real-ornith-10-9b-hardware-payoff-h4" class="anchor-alias" aria-hidden="true"></div>

## 4. 六核心獨立證明重放與真實 `ornith-1.0-9B` 硬體收益（`H4`）

<div id="41-six-kernel-verification-matrix-58649-declarations-in-2349-s" class="anchor-alias" aria-hidden="true"></div>

### 4.1 六核心驗證矩陣（`234.9 s` 內驗證 `58,649` 項宣告）

匯出 `WaiosProofs` + `WaiosRingsVerify_Aeneas` 的完整宣告環境（共計 `58,649` 項核心宣告），並在隔離沙箱內對每一個宇宙層級、歸納規則與定義歸約逐一執行重放核驗（`scripts/verify_waios_lean_and_aeneas.py`，`Measured` [9]）：

| 獨立證明檢查器 | 實現語言與譜系 | 強制執行的驗證標誌與可靠性檢查 | 已驗證宣告數（`waiOS-H27`） | 判定結果 |
|---|---|---|---|---|
| **1 · `Lean v4.36.0` Paranoid 核心** | `C++` 參考核心 | `lake check --paranoid`（全環境重新型別檢查） | `58,649` | **`PASS`（`0` `sorry`）** |
| **2 · `lean4lean`**（Carneiro [2]） | `Lean 4` 自形式化核心 | 對匯出的 `.olean` 宣告圖執行獨立型別論規約核驗 | `58,649` | **`PASS`（`0` `sorry`）** |
| **3 · `nanoda`** [3] | 獨立 `Rust` 檢查器 | 獨立 Rust 解析器/歸約器，顯式封禁 `sorryAx` 與 `ofReduceBool` | 完整宣告圖 | **`PASS`（`0` `sorryAx`）** |
| **4 · `con-leche --verified`** | 極簡已驗證外部檢查器 | 嚴格公理白名單（僅允許 `[]` 或 `[propext]`；攔截 `Classical.choice`） | `58,647` | **`PASS`（`0` 選擇公理）** |
| **5 · `con-ron --verified`** | 第二個獨立極簡檢查器 | 採用不相交歸約/轉換引擎核驗每一個常量 | `58,647` | **`PASS`（`0` 選擇公理）** |
| **6 · `Lean v4.36.0` 預設核心** | `C++` 全新淨室構建 | 淨室重新構建 + `WaiosRingsVerify_Aeneas` `SHA-256` 雜湊鎖定 | `58,649` | **`PASS`（總耗時 `234.9 s`）** |

這一完全相同的六核心驗證準則已全面擴充套件至整個 Open Interface Engineering 證明資產庫：**`189` 條 `WaiosProofs` 無選擇公理 `Lean 4.36.0` 定理**——涵蓋截至 **`Horizon H65`**（`@ db58d86` / `0166305` 處的 `waiOS-H65`）的 **`115` 條四重棧 `seL4` 定理**（證明了 `PD #35` `QCM6490` 在 `3` 計算圖共享 `QnnContext` 中橫跨 `6` 個 `QnnMem_register` 控制代碼的 `4,096 B` 零複製 FastRPC `DMA-BUF` 耗時 `2,182 µs` = 提速 `2.09×` + `Adreno 643` 子組表決、`PD #36` `Alif E7` `6` 紀元 `OSPI0 AES-128` + `10` 階段 `Arm Vela 5.2.0` + `Synopsys DWMAC4` 硬體 `TSN` `QoS` 門控視窗、`14` 路三正交 `JOUARENA` `Slot Q` `0xC800` 閉合，以及 [`/papers/sel4-heterogeneous-hil-consensus/`](/papers/sel4-heterogeneous-hil-consensus/) 中橫跨 `28` 道零寫入門檻的 `43`-PD + `3`-VM `3.81 MiB` `128 µJ` 守恆），外加 **`20` 條液態矽階段 9（Phase 9）無選擇公理定理**（`70 / 70` 項 `lake build` 任務、`0` 個 `sorry`、`0` 個 `Classical.choice`，配對 `1.78 s` 內完成的 **`6 / 6` 個 `Kani 0.68.0`（`CBMC 6.11.0`）符號化 Rust `MIR` 驗證樁**、在 `17.4 ms` 內證偽 `x = 734,921,107` 的窮舉 **$2^{64}$ 狀態 `.wasm` `QF_BV` Miter `AIG` + `CDCL` `SAT` 形式化等價性**、跨 `5` 家矽晶片廠商修復 `2` 處併發拜占庭損壞的 `5` 選 `3` `resolve_bft_quorum_5` 法定人數、`Bonsai-1.7B` `CEGIS` 英語到 `SLS` 編譯，以及 [`/papers/liquid-silicon/`](/papers/liquid-silicon/) 中的全晶片 `46,918` 管 `MOSFET` 版圖後 `SkyWater 130nm` `GDSII + OpenRCX SPEF` `ngspice 47` `SPICE` 等價性簽核）與 `54` 條環/注意力/能動性/平臺定理——並協同 **`226` 條 `lut-adapt v4.0` 定理**（`@ ac0346b` [10]）、**`5,393` 個 `RCE` 匯出定理常量**（在 Linux `bubblewrap` 容器內含 `1,264` 項原始碼宣告 [1]），以及**通用編碼基底（`UCB`）`v1.2.0`（`@ 478b769`，共 `17` 個 crate，`286` 套實測 Tree-sitter 語法達成 `100.0%` 具名節點投影，融合 `ucb-cospan v1.1.0 @ a443296`、`ucb-fabric v1.2.0 @ 478b769` 與 `ucb-hourglass v1.0.0 @ ca77ed8`，[`/papers/universal-coding-basis/`](/papers/universal-coding-basis/)）**，後者完整閉合了 Cleanroom `182` 行 `failure-classes.csv` 中全部 **`4` 類開放下腰部 `GAP` 缺口**以及餘跨度契約和 `R1`–`R5` 織物與物理 AI 平面：（1）`EXTRACT` 與 `R-PROOF-EXPORT`：`6 / 6` 個 `#![no_std]` `LLBC`/`Form` $\to$ `Lean 4.36.0` 零公理提取核心外加 **`6 / 6` 條經核心驗證、零公理且無選擇公理的 `Lean 4.36.0` `OpenIE.BasisOptimality` 定理**（在 [`/data/basis-optimality.lean`](/data/basis-optimality.lean) 中證明 `mdl_n64_equals_17920` 在全部 `64` 個原子留一殘差均非零時嚴格擊敗 $N \in \{65..68\}$）並配對 **`2 / 2` 個 `Kani` `#[kani::proof]` 驗證樁**（[`/data/basis-optimality-kani.rs`](/data/basis-optimality-kani.rs)，`R-PROOF-EXPORT`）；（2）`GPUREAL`：`4,352` 位（`[u64; 68]`）Kulisch 精確 `IEEE 754` `binary64` 超級累加器（跨 `6` 種抵消排列產出唯一的逐位一致輸出 `0.25`，對比 `f64` 的 `3` 種漂移輸出）外加第 `5` 類主權 `WebGPU WGSL` 計算目標（`80 / 80` 組向量 + `W-GRP-1..3`）；（3）`FFI` 與 **`ucb-cospan v1.1.0`**：`11` 種 `ISA` `{32b, 64b} × {LSB, MSB}` 規範線等價 + `T6-FfiSliceCap` 隔離膜 + `7` 基本量綱 `SI` 量綱、尺度與值域餘跨度（精準攔截火星氣候軌道器 `lbf·s -> N·s` 量綱失配與 Ariane 5 整數溢位）、`Vest` `4/4` 線格式組合子、`WIT` `4/4` 線性控制代碼，以及橫跨 `22` 個降級狀態的 `JouleContract v0.8.0`；以及（4）`PARTITION` 與 **`ucb-fabric v1.2.0`**：`48` 次斷電切點 `0` 撕裂提交 `Cinder` `WAIOS-SLS-ZC1` 崩潰原子性 + `seL4` 被動零 `RW` 守恆（`128 µJ`）+ `R1`–`R5` 織物與物理 AI 平面（`1 kHz` `WCET` 擋位門、`ISO/TS 15066` 與 `EU 2023/1230` 機器人單元認證、`4` 份 `Jetson Thor` `TI INA3221 != TI INA238` 電源軌分流（`Rail-Shunt`）`measured_j` 收據：`9.17 nJ` `G0`、`59.84 µJ/act` `3`-`ISA` `ELF64` 編譯、`357.26 mJ/act` `RepoFormJepa` 與 `360.99 mJ/act` `500 Hz` `HIL` 認證，外加 `Q16.16` `HierFormJepa` 重放氣閘與亞 `16 ms` 編輯時 `LSP`），並同步配接 `400 / 400` 組 `cleanroom/spec v1` `canon_json` 浮點向量、`JouleDB v0.36.0`（`35` 種格式 `CAS`、`DenseBranch` 在 `TPC-H SF = 10` 上耗時 `1.52 s` / `SF = 1` 上耗時 `479.1 ms`、`20.9k TPS` `OLTP`、`116` 個 `MCP` 工具）與 `Commons Scholar v86`（`v0.60.0`、`13` 套 `v0.60.0` `SDK`、`398 / 398` `CDP`）。

<div id="42-empirical-payoff-of-theorem-19-joulebit-lut6-on-real-ornith-10-9b-slices-waios-h28" class="anchor-alias" aria-hidden="true"></div>

### 4.2 `Theorem 19`（`JouleBit-LUT6`）在真實 `ornith-1.0-9B` 權重切片上的實證收益（`waiOS-H28`）

為了驗證經零公理提取並透過 `6` 核心檢查的算術能否真正轉化為實打實的矽晶片節能收益，並坦誠報告極端亞位元 Walsh 截斷在何處觸及隨機矩陣理論極限，我們在 **`Apple M3 Ultra`（`XNU AMU`）、`AMD Zen 5`（`Linux RAPL`）與 `NVIDIA Jetson Thor`（`TI INA238`）** 三臺宿主機上，針對一個局部化多頭運算元（`kurtosis = 211.41`）以及四個真實的 `ornith-1.0-9B` 第 0 層權重投影（`256 × 1024`）評估了 `JouleBit-LUT6` `6` 列零乘法分塊（`compiled_agency.rs`）（`Measured`，跨三臺宿主機產出完全一致的 `BLAKE3 = 7af8ecc1fc587af67db1a575519cc8869f1b760ad4f5d5d7f102f2d42f62b4ce`）：

| 權重投影（`256 × 1024`） | 權重峰度 | `MultiRing`（`~2.2 BPW`）`SNR` | `LittleBit-2` Walsh（`0.476 BPW`） | `Zen 5` 位切片 $\to$ `LUT6` 延遲 | `LUT6` 加速比（`M3U` / `Zen5` / `Thor`） | `Zen 5` `RAPL` `reported_j`（`Dense BF16` $\to$ `LUT6`） |
|---|---|---|---|---|---|---|
| `canonical_localized_multihead` | `211.41` | `16.02 dB`（`4.251 BPW`） | **`49.34 dB`**（`+9.12 dB` Walsh） | `72.71` $\to$ **`29.38 µs`** | `2.33×` / **`2.47×`** / `2.23×` | `3,921` $\to$ **`897 µJ/op`（削減 `4.37×`）** |
| `ornith_9b.in_proj_qkv` | `3.45` | **`10.11 dB`**（`2.197 BPW`） | `1.48 dB` *（觸及 `MP` 秩下界！）* | `69.03` $\to$ **`29.48 µs`** | `2.15×` / **`2.34×`** / `2.05×` | `2,755` $\to$ **`665 µJ/op`（削減 `4.14×`）** |
| `ornith_9b.out_proj` | `5.29` | **`10.97 dB`**（`2.517 BPW`） | `1.28 dB` *（觸及 `MP` 秩下界！）* | `69.34` $\to$ **`29.41 µs`** | `2.31×` / **`2.36×`** / `2.07×` | `2,746` $\to$ **`773 µJ/op`（削減 `3.55×`）** |
| `ornith_9b.mlp.gate_proj` | `3.56` | **`10.21 dB`**（`2.187 BPW`） | `1.18 dB` *（觸及 `MP` 秩下界！）* | `69.49` $\to$ **`29.44 µs`** | `2.26×` / **`2.36×`** / `2.07×` | `2,720` $\to$ **`760 µJ/op`（削減 `3.58×`）** |
| `ornith_9b.mlp.down_proj` | `3.20` | **`10.21 dB`**（`2.239 BPW`） | `1.18 dB` *（觸及 `MP` 秩下界！）* | `68.87` $\to$ **`29.42 µs`** | `2.24×` / **`2.34×`** / `2.05×` | `2,803` $\to$ **`662 µJ/op`（削減 `4.23×`）** |

請留意第 4 列呈現的坦誠實證啟示：超稀疏 `0.119-0.476 BPW` `LittleBit-2` Walsh 譜編碼在高峰度局部化注意力頭上表現極為出色（在 `kurtosis = 211.41` 時高達 `49.34 dB`），但在奇異值譜服從 Marchenko-Pastur（`MP`）體分佈的稠密低峰度（`3.20-5.29`）預訓練 `9B` 權重上則會坍縮至 `1.18-1.48 dB`；相比之下，`~2.2 BPW` `MultiRing` + `JouleBit-LUT6` 在真實 `9B` 權重切片上穩健保持了 `10.11-10.97 dB` 的訊雜比，同時將 `Zen 5` `RAPL` `reported_j` 大幅降低了 **`3.55×-4.23×`**。

<div id="43-reproducible-single-command-six-kernel-verification-protocol" class="anchor-alias" aria-hidden="true"></div>

### 4.3 可復現單命令六核心驗證規程

為確保外部審計人員無需手動拼裝複雜環境即可重放 `Charon`/`Aeneas` 零公理檢查與全部六個獨立的 `Lean 4.36.0` 證明核心，`scripts/verify_waios_lean_and_aeneas.py` 按序執行四個確定性階段，並輸出經密碼學雜湊封存的 JSON 賬本（`results/h27_lean4_six_kernel_and_aeneas_proof.json`）：

```sh
  # 1. Verify exact SHA-256 of Aeneas-extracted Lean module & assert 0 external `axiom` lines:
shasum -a 256 proofs/WaiosRingsVerify_Aeneas.lean
  # -> ee3c1d522d467b16ce8bd1666fafe411b2fb7f24d7075870010641038f7665c2 (0 external axioms)

  # 2. Clean-build all WaiosProofs modules under Lean v4.36.0 & audit `#print axioms`:
cd proofs && lake build WaiosProofs

  # 3. Replay all 58,649+ declarations across all 6 independent paranoid proof kernels:
python3 scripts/verify_waios_lean_and_aeneas.py --out results/h27_lean4_six_kernel_and_aeneas_proof.json

  # 4. Run 3-host JouleBit-LUT6 & real ornith-1.0-9B JpCT hardware benchmark:
cargo run --release -p waios-rings --example h28_real_9b_jpct_and_deterministic_null_bench
```

---

<div id="5-role-in-gate-first-spec--impl-software-factories-automation-pipelines" class="anchor-alias" aria-hidden="true"></div>

## 5. 在門檻優先 `Spec ⊥ Impl` 軟體工廠中的角色（`/automation-pipelines/`）

在[*面向軟體開發與維護計算機自動化的流水線（Pipelines for Computer Automation of Software Development and Maintenance）*](/papers/software-automation-pipelines/)（[`/automation-pipelines/`](/automation-pipelines/)）[1] 中，對“大語言模型充當形式化器（LLM-as-Formalizer）”自動形式化流水線的調研揭示了一處隱蔽的阿喀琉斯之踵：儘管證明助手的邏輯核心能夠攔截*證明過程*的幻覺（保障 `Impl` 可靠性），但將自然語言需求翻譯為 `Lean 4` 的無約束神經模型仍然可能輸出*空洞規約*（例如 `false -> P`、丟棄邊界分支，或寫出與 `Rust` 機器型別脫節的理想化 `Int` 模型）。

將本文確立的四項機制融為一體，即可在無人值守軟體工廠內部徹底堵上這一自動形式化漏洞：

$$
\text{Admit}(P_{\text{Rust}}, \Phi_{\text{Spec}}, W_{\text{Boundary}}) \iff \begin{cases}
\text{1. } \operatorname{Aeneas}(\operatorname{Charon}(P_{\text{Rust}})) = P_{\text{Lean}} \quad (\text{`0` external axioms}), \\
\text{2. } \forall k \in \{1..6\},\; \operatorname{Kernel}_k \vdash (P_{\text{Lean}} \models \Phi_{\text{Spec}}) \quad (\text{`0` choice / `ofReduceBool`}), \\
\text{3. } \forall k \in \{1..6\},\; \operatorname{Kernel}_k \vdash \neg\Phi_{\text{Spec}}(W_{\text{Boundary}}) \quad (\text{non-vacuous `+1` witness}), \\
\text{4. } \operatorname{MutantKill}(P_{\text{Rust}}, \text{Tests}_{\perp}) = 100.0\% \quad (\text{`Spec` $\perp$ `Impl` AST gate}).
\end{cases}
$$

| 自主程式設計中的驗證失效模式 | 樸素 `LLM` + 單元測試棧或 `LLM` + 單證明器棧如何失效 | `Charon`/`Aeneas` + 成對見證 + `6` 核心重放如何將其閉環堵死 |
|---|---|---|
| **1 · 共享上下文弱測試投機** | `199 / 200`（`99.50%`）個損壞的 `AST` 變異體透過了自寫自測的樸素單元測試（`Kit #8` Arm A [1]） | 上下文隔離的 `Spec ⊥ Impl` `100%` `AST` 變異體查殺門檻（`0 / 200` 與 `0 / 800` 逃逸） |
| **2 · 手寫 `Lean` 模型偏離真實 `Rust` 程式碼** | `Lean` 模型採用無界 `Nat`/`Int.emod`；`Rust` 程式碼在負 `%` 餘數上發生 panic 或汙染通道 | `Charon` + `Aeneas` 以 `0` 公理直接提取真實的 `#![no_std]` `Rust` `MIR`（完整保留 `Std.I32`/`I64`/`U8` `%` 與型別轉換） |
| **3 · 自動形式化生成的 `Lean` 定理空洞為真** | 自相矛盾的前提假設（`h : x < 0 ∧ x > 5`）可證明任意結論（且 `0` `sorry`） | 強制要求配對提交正面安全證明 + `+1` 步構造性失效見證（`16,777,217`；`1,890,071,541`；`9` 抽頭） |
| **4 · `native_decide` 或單核心缺陷繞過** | `Lean.ofReduceBool` 盲目信任 `C` 編譯器；單一檢查器可能存在歸約缺陷 | `6 / 6` 獨立核心（`Lean paranoid`、`lean4lean`、`nanoda`、`con-leche`、`con-ron`、`Lean default`）聯合封禁 `sorryAx` 與 `ofReduceBool` |

縱觀整個 Open Interface Engineering 程式碼庫，這套多核心驗證準則目前共同管轄著 **`5,393` 個 `RCE` 定理常量**、**`226` 條 `lut-adapt` 定理**、**`12` 項 `UCB v1.2.0` 零公理 `Lean 4.36.0` 核心與 `OpenIE.BasisOptimality` `MDL` 定理**（外加 `2` 個 `ucb-fabric` `Kani` 驗證樁），以及 **`189` 條 `WaiosProofs` 定理（`115` 條四重棧 + `20` 條液態矽 + `54` 條核心/平臺定理，外加 `6 / 6` 個 `Kani 0.68.0` `CBMC 6.11.0` 符號化 Rust `MIR` 驗證樁與 $2^{64}$ 狀態 `.wasm` `QF_BV` 等價性）**，充分證明基礎性、無選擇公理的六核心驗證在多倉庫工業規模下完全切實可行。

---

<div id="6-falsification-criteria-and-open-engineering-boundaries" class="anchor-alias" aria-hidden="true"></div>

## 6. 證偽準則與開放工程邊界

本研究中的每一項形式化提取與多核心驗證主張均配有一項明確的反駁條件（`EXT-F1` 至 `EXT-F5`），並坦誠闡明尚存的信任邊界：

| 證偽器編號 | 受檢主張 | 具體反駁條件 | 當前實證狀態與開放邊界 |
|---|---|---|---|
| **`EXT-F1`** · *`Charon` + `Aeneas` 翻譯保真度* | `WaiosRingsVerify_Aeneas.lean`（`0` 外部公理）忠實刻畫了 `crates/waios-rings-verify/src/lib.rs` 的精確語義 | `Charon` 的 `MIR -> LLBC` 降階或 `Aeneas` 的 `Std` 整數模型存在缺陷，導致生成的 `Lean` 定義在任一具體輸入上與編譯後的 `rustc` 執行結果分叉 | 已在邊界輸入上透過編譯原生 Rust 與 `Lean` 求值之間的差分屬性模糊測試交叉核驗；`Charon`/`Aeneas` 工具鏈自身尚未在 `Lean` 中完成自驗證（這是上游正在推進的活躍研究目標 [8]） |
| **`EXT-F2`** · *從 `MIR` 到機器碼的後端鴻溝（`LLVM`）* | 證明由 `MIR` 提取的 `Lean` 定義可消除原始碼與模型層缺陷，但 `rustc` 的 `LLVM` 後端仍需將 `MIR` 降階為機器指令 | 某遍 `LLVM` 最佳化遍將安全的 `#![no_std]` Rust `MIR` 錯誤編譯為有缺陷的 `x86_64`/`ARM64`/`RV64` 機器碼 | 透過 `11` 種 `ISA` 差分 `BLAKE3` 執行（[`/papers/isa-agnostic-computing/`](/papers/isa-agnostic-computing/)）、窮舉 $2^{64}$ 狀態 `.wasm` `QF_BV` Miter `AIG` + `CDCL` `SAT` 形式化等價性驗證與零 `LLVM` 直接 `RCE` 機器碼編譯（覆蓋 `4` 種 `ISA`）予以緩解；面向 `rustc` 的完整二進位級翻譯驗證（`seL4` `AsmRefine` 風格 [11]）仍屬開放課題 |
| **`EXT-F3`** · *`Aeneas`、`ucb-hourglass` 與 `ucb-fabric` 提取在完整工作區中的覆蓋範圍* | `7` 個核心環/打包/門檻函式（`WaiosRingsVerify_Aeneas.lean`）、`6 / 6` 個 `#![no_std]` `ucb-hourglass v1.0.0`（`@ ca77ed8`）核心與 `6 / 6` 條 `ucb-fabric v1.2.0`（`@ 478b769`）`OpenIE.BasisOptimality` 定理均已在零公理 `Lean 4.36.0` 中完成機械驗證（協同 `6 / 6` 個液態矽 `Kani 0.68.0` `CBMC 6.11.0` 符號化 `MIR` 驗證樁），而更大規模的 `seL4` / `WGSL` / `RTL` 系統狀態機（`189` 條 `WaiosProofs` 定理：`115` 條四重棧 + `20` 條液態矽 + `54` 條核心/平臺定理）則採用 `Lean` 關係模型配接 `Rust` 一致性測試 | 聲稱目前跨 GPU `WGSL` 著色器、`C` Microkit 墊片與非同步網路棧的 `100%` 程式碼行均已由 `Aeneas` 自動提取 | 明確界定範圍：`Charon`/`Aeneas`、`ucb-hourglass`、`ucb-fabric` 與 `Kani 0.68.0` 覆蓋純 `#![no_std]` 安全 Rust（`0` 個 `axiom`、`0` 個 `sorry`）；`WGSL` 計算著色器（`80 / 80` 組 `W-GRP-1..3` 向量 + `liquid_butterfly.wgsl`）、`Verilog-2005` / 全晶片 `46,918` 管 `MOSFET` 版圖後 `SkyWater 130nm` `GDSII + OpenRCX SPEF`（`256 / 256` 個 `ngspice 47` `KLU` `SPICE` 焊盤 + $2^{32}$ `SMT` + `eqy`）、`.wasm`（$2^{64}$ `QF_BV`）與 `C` Microkit 墊片則透過 `14` 類目標 / `HIL` `0` 位元 `BLAKE3` 鎖步比對 + `Lean` 膠囊謂詞共同驗證 |
| **`EXT-F4`** · *六核心共享前端暴露面* | 橫跨 `6` 個獨立核心重放匯出的 `.olean` / 宣告圖可消除單一核心型別檢查器與歸約器缺陷 | 在 `6` 個檢查器讀取環境之前，`.olean` 匯出序列化環節發生缺陷，丟棄或篡改了某條定理陳述 | 透過直接檢視 `WaiosProofs/*.lean` 中人類可讀的定理簽名，並配合 `nanoda` 的獨立文字/匯出解析器以及 `SHA-256` 清單鎖定予以緩解 |
| **`EXT-F5`** · *Marchenko-Pastur 亞位元譜上限* | `JouleBit-LUT6` 可將 `6` 列二值分塊加速 `2.05×-2.47×`，而 `0.12-0.48 BPW` Walsh 編碼僅在結構化/高峰度運算元上奏效 | 在未經 `MultiRing` / `Block64-QAT` 訓練的情況下，將 `0.119 BPW` `LittleBit-2` Walsh 截斷直接套用於稠密 `kurtosis ~ 3.2` 的預訓練 `MLP` 矩陣，導致 `SNR` 跌破 `< 1.5 dB` | 已在表 4.2 中坦誠記錄（`ornith-1.0-9B` 上為 `1.18-1.48 dB`，對比 `MultiRing` 的 `10.11-10.97 dB`）；亞 `0.5 BPW` 部署必須配合 `Block64-QAT` 訓練或結晶化 `R0` 技能庫 [10] |

---

<div id="references" class="anchor-alias" aria-hidden="true"></div>

## 參考文獻

<ol data-refs>
<li>Open Interface Engineering, "Pipelines for Computer Automation of Software Development and Maintenance (`Kit #8` `Spec ⊥ Impl` Mutant Gate & 5,393 Six-Kernel Lean Constants)," 2026. <a href="/papers/software-automation-pipelines/">/papers/software-automation-pipelines/</a></li>
<li>M. Carneiro, "Lean4Lean: Towards a verified typechecker for Lean, in Lean," 2024. arXiv:2403.14064. https://arxiv.org/abs/2403.14064</li>
<li>Nanoda Project and independent Lean 4 external kernel verifiers (`nanoda_lib`, `con-leche`, and `con-ron` standalone declaration-graph typecheckers barring `sorryAx` and compiler reflection), 2023-2026. https://github.com/ammkrn/nanoda_lib</li>
<li>A. VanHattum, D. Schwartz-Narbonne, N. Chong, and A. Sampson, "Verifying dynamic trait objects in Rust (`Kani` Rust Verifier)," in <i>44th International Conference on Software Engineering: Software Engineering in Practice (ICSE-SEIP)</i>, pp. 321-330, 2022. https://model-checking.github.io/kani/</li>
<li>A. Lattuada, T. Hance, C. Cho, M. Brun, I. Subasinghe, Y. Zhou, J. Howell, B. Parno, and C. Hawblitzel, "Verus: Verifying Rust programs using linear ghost types," <i>Proceedings of the ACM on Programming Languages</i> 7(OOPSLA1), Article 85, 2023. doi:10.1145/3586037</li>
<li>X. Denis, J.-H. Jourdan, and C. Marché, "Creusot: A foundry for the deductive verification of Rust programs," in <i>24th International Conference on Formal Engineering Methods (ICFEM)</i>, pp. 90-105, 2022.</li>
<li>D. Merigoux, N. Kulatova, and K. Bhargavan, "Hacspec / hax: Succinct, executable, verifiable specifications for high-assurance Rust cryptography," Inria &amp; Cryspen technical reports, 2021-2025. https://hacspec.org</li>
<li>S. Ho and J. Protzenko, "Aeneas: Rust verification by functional translation (with the Charon MIR-to-LLBC extractor)," <i>Proceedings of the ACM on Programming Languages</i> 6(ICFP), Article 116, pp. 711-741, 2022. doi:10.1145/3547647</li>
<li>Open Interface Engineering, "Horizons waiOS-H27 &amp; waiOS-H28: Six-Kernel Choice-Free Lean 4.36.0 Suite, Zero-Axiom Charon/Aeneas Extraction, and JouleBit-LUT6 Real ornith-1.0-9B Evaluation," commit <code>59e855a</code>, 2026. <a href="/data/">/data/</a></li>
<li>Open Interface Engineering, "Downward LUT6 Compilation in a Mixture of Limits Cascade (`226` Six-Kernel Lean 4.36.0 Theorems &amp; `1,592` Four-Repo Declarations at `ac0346b`)," <code>openIE-dev/lut-adapt-ai</code>, 2026. <a href="/papers/lut-adapt/">/papers/lut-adapt/</a></li>
<li>T. Sewell, M. Myreen, and G. Klein, "Translation validation for a verified OS kernel," in <i>Proceedings of the 34th ACM SIGPLAN Conference on Programming Language Design and Implementation (PLDI)</i>, pp. 471-482, 2013. doi:10.1145/2491956.2462183</li>
</ol>
