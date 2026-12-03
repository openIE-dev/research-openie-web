---
title: "確定性零基線：面向神經與智慧體基底的預註冊對照實驗"
deck: "一種零模型呼叫的 64 位整數案例迴圈（Shape D：嚴格 N0 與開發集結晶的 N1），使用 Rust、Go、Python、C++20 與 Julia 五種語言實現，在 League of Entropy drand 隨機信標輪次之前透過 OpenTimestamps 比特幣日曆證明鎖定，並在 4,030 個留出例項與 6 個多檔案程式碼庫上同前沿雲端語言模型及本地開放權重語言模型進行對比。Apple Silicon 片上 IOReport 與核心 rusage 計數器均記錄為 reported_j；未連線外部牆插或供電軌焦耳監測儀（board_metered 為 false；measured_j 未設定）。"
lang: "zh-Hant"
source: "deterministic-null"
complete: true
---

<div id="deterministic-null-a-pre-registered-control-experiment-for-neural-and-agentic-substrates" class="anchor-alias" aria-hidden="true"></div>

*修訂版 7eb0ad5，2026 年 11 月 22 日。資料與摘要彙總：[/data/#deterministic-null](/data/#deterministic-null)。互動式動態圖表：[/living/deterministic-null/](/living/deterministic-null/)。LaTeX 歸檔對偶版：[/pdfs/latex/deterministic-null.pdf](/pdfs/latex/deterministic-null.pdf)（[原始檔](/pdfs/latex/deterministic-null.tex)）。*

<div id="0-overview" class="anchor-alias" aria-hidden="true"></div>

## 0. 概述

對智慧體人工智慧的實證評估通常只將一個隨機語言模型與另一個隨機語言模型進行比較，卻未曾衡量任務完成在多大程度上確實需要決策時的神經基底，而非在已驗證先驗案例的顯式儲存庫上執行的固定整數過程。本研究構建、凍結並審計這一缺失的對照基線：**確定性零基線（Deterministic Null，`Shape D`）**，並在兩項經密碼學預註冊的驗證性實驗（共 `4,030` 個信標後留出例項）與一項多輪程式碼庫缺陷修復研究（`6` 個多檔案 Python 程式碼庫）中，以邊際閾值 $\delta = 0.05$（`5.0` 個百分點）檢驗逐類零假設 $H_{0,k}: \Delta_k = p_{\text{model},k} - p_{\text{null},k} \le \delta$。本地 Apple M5 Max 能量計數器（`IOReport` 與 `proc_pid_rusage`）記錄為作業系統及片上層面的 `reported_j` 數值；閉源模型的遠端伺服器能量嚴格記錄為 `not_available`；實驗未連線任何硬體供電軌或牆插功率監測儀（`board_metered = false`，`measured_j = None`）。

**用平常話說**

1. 大多數智慧體基準測試只比較模型 A 與模型 B，卻沒有追問：一個建立在已驗證先驗例項之上的零模型呼叫查詢迴圈，本身已經能夠解決多少問題。
2. 在取自有界代數、形式化證明與結構化事務族的 `2,840` 個例項上（`exp-001`，Track-A），凍結的整數案例表（決策時 `0` 次模型呼叫）在 `10` 個“任務類 × 層級”單元中的 `9` 個上與前沿雲端模型表現持平，僅在 `12` 種未建立索引的自由文字客戶習慣表達上落後（`Claude Opus 5.5` 高出 `+36.40` 個百分點）。
3. 在取自外部作者構建的公開基準的 `1,190` 個唯一例項（`exp-002`，Track-B：Berkeley Function-Calling Leaderboard `v3`、Sierra `tau-bench` Retail、`BigCodeBench v0.1.3` 以及 `SWE`（軟體工程）-bench Verified）外加 `6` 個未見多檔案程式碼庫上，只要未見鍵質量保持高位，神經合成便能帶來 `+52.80` 至 `+95.00` 個百分點的增益；然而在唯一的相變區 `3-satisfiability`（三元可滿足性）公式上，單輪語言模型幾乎徹底崩潰（`0.0%-5.2%`），不僅低於有界整數案例表（`69.6%`），也低於附帶子句證明檢查的獨立衝突驅動子句學習求解器（`100.0%`）；而在重複出現的 Zipf 分佈任務流下，線上結晶在不損失任務完成率的前提下將模型呼叫次數與能量開銷同時削減 `3.59×`。

<div id="1-terms-acronyms-and-measurement-labels" class="anchor-alias" aria-hidden="true"></div>

## 1. 術語、縮略語與測量標籤

<ul id="terms">
<li>AI, ML, LLM, LLMs, MoE, E4B, A3B: 人工智慧（Artificial Intelligence）、機器學習（Machine Learning）、大語言模型（Large Language Model，單數與複數）、專家混合架構（Mixture-of-Experts）、等效 40 億引數架構（effective 4B architecture），以及啟用 30 億引數路由（active 3B routing）</li>
<li>OBSERVE, REDUCE, FUZZ, LOOKUP, ACT, VERIFY, MUTATE, WRITE: 確定性零基線（Deterministic Null）整數決策迴圈依次執行的八個順序步驟（觀測、歸約、模糊化、查詢、行動、驗證、變異、寫入）</li>
<li>SATB, SUT, SUTs, PFRK, TH2, DOSSIER: 飽和基準（Satiation Benchmark）評測框架契約、被測系統（System Under Test，單數與複數）、四路嘗試結果（透過 pass、失敗 fail、拒絕 refuse、終止 killed）、紅隊威脅 2（行動原語內部嚴禁暗藏通用求解器），以及專案現有技術與紅隊審計檔案</li>
<li>DNULLMM1, FT, LCB: 二進位記憶體對映儲存索引格式、逐類函式表（per-class Function Table），以及 Hoeffding 置信下界（Lower Confidence Bound）</li>
<li>DRAT, RUP, CDCL, CNF, SAT, UNSAT: 刪除消解非對稱重言式（Deletion Resolution Asymmetric Tautology）、反向單位傳播（Reverse Unit Propagation）、衝突驅動子句學習（Conflict-Driven Clause Learning）、合取正規化（Conjunctive Normal Form）、可滿足（Satisfiable），以及不可滿足（Unsatisfiable）</li>
<li>BV, AST, XOR, IEEE, UC: 定寬模位向量（fixed-width modular bitvector）、抽象語法樹（Abstract Syntax Tree）、按位異或（bitwise exclusive-OR）、電氣與電子工程師協會（Institute of Electrical and Electronics Engineers，IEEE-754 浮點標準），以及加利福尼亞大學（University of California）</li>
<li>BFCL, BCB, SWE, SQL, DB, SAVEPOINT: Berkeley 函式呼叫排行榜（Berkeley Function-Calling Leaderboard）、BigCodeBench、軟體工程基準字首、結構化查詢語言（Structured Query Language）、關係型資料庫（relational database），以及事務回滾儲存點（transactional rollback checkpoint）</li>
<li>API, CLI, MCP, HTTP, JSON, JSONL, UTF: 應用程式程式設計介面（Application Programming Interface）、命令列介面（Command-Line Interface）、模型上下文協議（Model Context Protocol）、超文字傳輸協議（Hypertext Transfer Protocol）、JavaScript 物件表示法（JavaScript Object Notation）、按行分隔的 JSON（line-delimited JSON），以及 Unicode 轉換格式（Unicode Transformation Format）</li>
<li>POSIX, MMAP, SHA, OTS: 可移植作業系統介面（Portable Operating System Interface）、記憶體對映檔案輸入/輸出（memory-mapped file I/O）、安全雜湊演算法（Secure Hash Algorithm，SHA-256），以及 OpenTimestamps 比特幣日曆證明</li>
<li>BCa, CI, CIs, UCL: 偏差校正加速自助法（bias-corrected and accelerated bootstrap）、置信區間（Confidence Interval，單數與複數），以及 Wilson 置信上限（Wilson Upper Confidence Limit）</li>
<li>CPU, GPU, ANE, SoC, PID, OS, RAM, DRAM, NVMe, PSU, AC: 中央處理器、圖形處理器、Apple 神經網路引擎（Apple Neural Engine）、片上系統（System-on-Chip）、程序識別符號、作業系統、隨機存取記憶體、動態隨機存取記憶體、非易失性記憶體主機控制器介面規範（Non-Volatile Memory Express）、電源供應單元，以及交流牆插電源</li>
<li>RAPL, NVML, KV, GGUF, RPM, RPD, USD, EDA: Intel 執行平均功率限制（Intel Running Average Power Limit）、NVIDIA 管理庫（NVIDIA Management Library）、鍵值快取（key-value cache）、GPT 生成統一格式量化權重（GPT-Generated Unified Format）、每分鐘請求數、每日請求數、美元，以及電子設計自動化（Electronic Design Automation）</li>
<li>RCE, MoL, WCA, JEPA, LUT6: Reality Code Engine [同機構]、Mixture of Limits（極限混合）[同機構]、Wise Computer Automation [同機構]、聯合嵌入預測架構（Joint-Embedding Predictive Architecture），以及 6 輸入布林查詢表（6-input Boolean look-up table）</li>
</ul>

在 L0 至 L4 遙測層級上，本研究所有表格與圖表嚴格區分以下四類測量標籤：

| 測量標籤 | 本研究中的含義 |
| :--- | :--- |
| **`Exact (L4 Logical & Cryptographic)`**（精確：L4 邏輯與密碼學級） | 逐位一致的 64 位定點儲存庫摘要（`SHA-256`）、OpenTimestamps `.ots` 日曆證明、League of Entropy `drand` 信標輪次、由 `satb-proxy` 捕獲的詞元與呼叫計數，以及註明日期的 API 目錄價美元金額（`USD`）。 |
| **`Reported (reported_j: L2 & L3 Counters)`**（報告值：L2 與 L3 計數器） | 免 root 許可權的 Apple Silicon 片上 `IOReport` 時間窗焦耳讀數（`macmon`，遙測層級 `L2`，共享宿主機標籤 `A2`）與 macOS 核心按程序 `PID` 統計的 `proc_pid_rusage(RUSAGE_INFO_V6).ri_energy_nj`（`L3`，標籤 `D`）。並非物理硬體供電軌功率計（`measured_j = None`，`board_metered = false`）。 |
| **`Not Available (label N)`**（不可用：標籤 N） | 閉源 API 遠端伺服器能耗（`Claude Opus 5.5`、`Claude Sonnet 5.5`、`Gemini 2.5 Flash`）以及 `L0` 交流牆插能耗。絕不將機群中位數或文獻換算乘數代填入收據。 |
| **`Invalidated Derived (Falsifier 6)`**（已失效派生值：證偽條件 6） | 每當共享宿主機上的共駐程序在 L0 至 L4 遙測層級上引起 `> 5.0%` 的執行前後空閒基線漂移時，自動丟棄扣除空閒基線後的淨增能耗（`derived_marginal_j`），同時原樣保留原始 `reported_j` 計數器讀數。 |

<div id="11-lineage-prior-art-boundaries-and-same-house-disclosure" class="anchor-alias" aria-hidden="true"></div>

### 1.1 學術譜系、現有技術邊界與同機構披露

本研究不對決策迴圈本身主張任何演算法首創性。基於案例的“檢索-複用-修正-保留”迴圈可追溯至 Stanfill 與 Waltz（1986）以及 Aamodt 與 Plaza（1994）；表格化倒立擺平衡可追溯至 Michie 與 Chambers（1968）；模糊規則表可追溯至 Mamdani 與 Assilian（1975）以及 Wang 與 Mendel（1992）；透過 `RUP/DRAT` 進行的可滿足性證明記錄可追溯至 Goldberg 與 Novikov（2003）以及 Wetzler、Heule 與 Hunt（2014）。Open Interface Engineering 此前的系列工作（[計量提交門檻](/papers/gates/)、[任務飽和與 AI 需求的總體反彈](/papers/satiation/)、[Reality Code Engine](/papers/rce/) 以及 [Mixture of Limits 級聯中的向下 LUT6 編譯](/papers/lut-adapt/)）均為同機構（`[same house]`）姊妹研究，此處僅作為架構背景引用，絕不作為獨立驗證依據。

一項涵蓋 69 份文獻的現有技術審計與包含 36 項發現的紅隊審查（`docs/DOSSIER.md`）確立了 2024-2026 年智慧體評估文獻中的一個具體空白：現有智慧體基準絕大多數省略了非神經對照基線，現有非神經基線缺乏預註冊的留出儲存庫凍結機制，而現有針對語言模型智慧體的能耗研究均未在同一宿主機上設定零模型呼叫對照組。

<figure class="my-8">
  <img src="/figures/deterministic-null/dnull-control-protocol.svg" alt="確定性零基線（Deterministic Null）的四階段信標前鎖定與配對評估協議。" />
  <figcaption>圖 1. 橫跨 <code>Shape D</code>（<code>N0</code>、<code>N1</code>）與神經基底（<code>B3</code>、<code>B6</code>、<code>Shape H</code>）的信標前預註冊（<code>Gate G1</code> + OpenTimestamps + <code>drand</code>）及配對評估協議。本圖為協議示意圖，並非硬體供電軌讀數。</figcaption>
</figure>

---

<div id="2-machine-specification-arms-and-five-language-conformance" class="anchor-alias" aria-hidden="true"></div>

## 2. 機器規範、實驗組別與五語言一致性

<div id="21-the-eight-step-integer-loop-and-complexity-caps" class="anchor-alias" aria-hidden="true"></div>

### 2.1 八步整數迴圈與複雜度上限

每一個 `Shape D` 零基線組均執行一個八步 64 位有符號整數迴圈（採用 `Q = 1,000,000` 定點縮放，零條 IEEE-754 浮點指令，決策時零次神經模型呼叫）：

$$\texttt{OBSERVE} \;\to\; \texttt{REDUCE} \;\to\; \texttt{FUZZ} \;\to\; \texttt{LOOKUP} \;\to\; \texttt{ACT} \;\to\; \texttt{VERIFY} \;\to\; \texttt{MUTATE} \;\to\; \texttt{WRITE}.$$

在 `dev`（開發集）構建階段，`WRITE` 將通過驗證的記錄（`src` 來源標籤記為 `lit:`、`human:`、`mut:` 或 `llm:`）追加寫入規範化的 `JSONL` 日誌，並編譯為零複製 `POSIX mmap` 開放定址二進位雜湊表（`DNULLMM1`：64 位元組檔案頭加 48 位元組槽位）。在進入 `test`（測試集）評估之前，儲存庫按 `SHA-256` 摘要凍結為只讀狀態；`VERIFY`、`MUTATE` 與 `WRITE` 在測試階段執行零次更新，並斷言執行前後的儲存庫摘要逐位元組完全一致。為防止在逐類程式碼中暗中塞入通用求解器（`TH2`），每個任務類的函式表（`REDUCE` + `ACT`）均受限於壓縮後 `<= 4,096` 位元組（gzip）且每次呼叫 `<= 50,000` 次基本運算（`S-3`），並嚴禁使用任何經學習的自然語言歸約器（`S-4`）。

<div id="22-operational-permutations-under-comparison" class="anchor-alias" aria-hidden="true"></div>

### 2.2 參與對比的執行組別配置

| 實驗組別 | 定義 | 決策時 LLM 呼叫次數 | 構建來源 |
| :--- | :--- | :--- | :--- |
| **`B0`（底線組）** | 無條件輸出該任務類的預設動作；用於強制執行測試階段 $> 2\delta$（`10.0` 個百分點）的檢測靈敏度門檻。 | `0` | 無 |
| **`B1`（經典求解組）** | 不帶案例儲存庫的獨立演繹求解器（`CDCL+DRAT`、跡零空間 Houdini、有理數域 Buchberger Gröbner 基）。 | `0` | 經典演算法 |
| **`B2`（純種子組）** | 僅以文獻種子初始化儲存庫，禁用 `dev` 變異。 | `0` | 僅 `lit:` |
| **`N0`（嚴格零基線）** | 在 `dev` 上填充的固定整數迴圈，不含任何模型生成的記錄、修復或逐類程式碼（`0` 條 `llm:` 來源記錄）。 | `0` | `lit:`、`human:`、`mut:` |
| **`N1`（主零基線）** | 在 `dev` 上填充的固定整數迴圈，允許納入任何來源的已驗證條目，並將全部 `dev` 模型呼叫計入成本 $C_{N1}$。 | `0` | 任意已驗證來源（計入 `C_N1`） |
| **`B5`（`code-once` 單次編碼組）** | 由前沿 LLM 根據 `dev` 規範一次性編寫確定性 Python 策略；在 `test_seed` 生成之前即予以凍結。 | `0` | 每類 `1` 次 `dev` LLM 呼叫 |
| **`B3`（雲端前沿模型組）** | 逐例項呼叫雲端模型進行評估（主模型 `Claude Opus 5.5`，次模型 `Claude Sonnet 5.5`，探測模型 `Gemini 2.5 Flash`）。 | `>= 1` / 例項 | 預訓練雲端 API |
| **`B6`（本地開放權重組）** | 同一宿主機上的本地推理（在 Apple M5 Max Metal GPU 上透過 `llama-server` 執行 `Alibaba Qwen 3.6 35B-A3B` 與 `Google Gemma 4 E4B-it`）。 | `>= 1` / 例項 | 本地 `reported_j` |
| **`Shape H`（封裝工具箱組）** | 在 `/work` 目錄內執行外部 `Claude Code 2.1.330` CLI，啟用 `--strict-mcp-config` 且 100% 流量經由 `satb-proxy` 路由。 | 多輪互動 | 檢驗 `Lane B` 下界（證偽條件 8） |

<div id="23-gate-g2-five-language-conformance-and-positive-controls" class="anchor-alias" aria-hidden="true"></div>

### 2.3 Gate G2 五語言一致性與陽性對照

由 `/usr/bin/bc` 與 `openssl` 獨立生成的黃金測試向量驗證了五種語言實現之間的逐位精確一致（`Gate G2`），同時完成了三項隔離的陽性對照測試（`ctl.setpoint`：`B0 = 0.110 -> N0 = 1.000`；`ctl.mamdani`：`B0 = 0.525 -> N0 = 1.000`；`ctl.cartpole`：`B0 = 0.000 -> N0 = 0.805`；上述陽性對照均排除在所有關於智慧體的結論之外）：

| 語言實現 | 凍結儲存庫 `SHA-256` 摘要 | `1M` 條記錄 `DNULLMM1` 掛載耗時 | 平均探測延遲 | `10k` 次探測校驗和 |
| :--- | :--- | ---: | ---: | ---: |
| **Rust**（參考實現 + `SATB`） | `0da4df8d9ccbce1e...4485781` | `44.67 µs` | `582.57 ns` | `15027705736` |
| **C++20**（`clang++ -O3`） | `0da4df8d9ccbce1e...4485781` | `41.58 µs` | `388.43 ns` | `15027705736` |
| **Go `1.25`** | `0da4df8d9ccbce1e...4485781` | `60.63 µs` | `417.05 ns` | `15027705736` |
| **Julia `1.12`** | `0da4df8d9ccbce1e...4485781` | `125.92 µs` | `350.07 ns` | `15027705736` |
| **Python `3.13`**（`mmap`） | `0da4df8d9ccbce1e...4485781` | `8,655.58 µs` | `633.87 ns` | `15027705736` |

---

<div id="3-confirmatory-experiment-1-exp-001-track-a-bounded-template-stratum" class="anchor-alias" aria-hidden="true"></div>

## 3. 驗證性實驗 1（`exp-001`，Track-A 有界模板層）

<div id="31-pre-beacon-registration-reg-exp-001" class="anchor-alias" aria-hidden="true"></div>

### 3.1 信標前預註冊（`reg-exp-001`）

五個任務類（`m = 5`：`formal.bv_superopt`、`formal.hoare_inv`、`formal.poly_ideal`、`formal.open_drat_synth` 以及 `tool.tau2_sqlite`）在 $J = 5$ 種 `dev` 輪次排列下完成填充（全部形式化填充嘗試累計消耗 `966.2 J` `L2` `reported_j`；`tool.tau2_sqlite` 上的 `$0.00955` `Opus 5.5` `dev` 呼叫費用計入 `N1`）。樣本量（每層級 `n = [420, 250, 250, 250, 250] = 1,420`，總計 `2,840`）按 `90%` 統計功效設計，以支援經多重性校正的 `99.0%`（$1 - 0.05/5$）、`10,000` 次重取樣配對 `BCa` 置信區間。清單摘要 `cffb564cd9ad...` 與 OpenTimestamps 證明 `suite/manifest.json.ots`（`172 B`）於 `drand` 第 `6663731` 輪提交至 `git tag reg-exp-001`（`e5007a4`），嚴格早於目標輪次 `6663734`（`test_seed_u64 = 5861262844585529273`）。抽樣審查的全部 `750/750` 條軌跡均透過獨立的 `DRAT` 與 `SQLite SAVEPOINT` 評分器審計（`0` 例漏洞投機）。

<div id="32-track-a-confirmatory-results-2840-instances" class="anchor-alias" aria-hidden="true"></div>

### 3.2 Track-A 驗證性結果（`2,840` 個例項）

| 層級與任務類 | $n$ | $p_{B0}$ | $p_{N0}$ | $p_{N1}$ | $p_{\text{Opus}}$ | $p_{\text{Qwen36}}$ | $\hat{\Delta}(\text{Opus}-\text{N1})$ | `99.0%` BCa CI | `Qwen` 每次透過 `reported_j` | 裁定結論（$\delta = +0.05$） |
| :--- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | :---: | ---: | :--- |
| **Tier 1** `formal.bv_superopt` | `420` | `0.000` | `1.000` | `1.000` | `0.998` | `0.836` | `-0.24 pts` | `[-1.43, +0.00]` | `14.17 J` | **相關性已排除** |
| **Tier 1** `formal.hoare_inv` | `250` | `0.000` | `1.000` | `1.000` | `1.000` | `0.508` | `+0.00 pts` | `[+0.00, +0.00]` | `23.32 J` | **相關性已排除** |
| **Tier 1** `formal.poly_ideal` | `250` | `0.348` | `1.000` | `1.000` | `0.996` | `1.000` | `-0.40 pts` | `[-2.80, +0.00]` | `7.26 J` | **相關性已排除** |
| **Tier 1** `formal.open_drat_synth` | `250` | `0.000` | `1.000` | `1.000` | `1.000` | `0.352` | `+0.00 pts` | `[+0.00, +0.00]` | `69.00 J` | **相關性已排除** |
| **Tier 1** `tool.tau2_sqlite` | `250` | `0.188` | `0.624` | `1.000` | `1.000` | `0.940` | `+0.00 pts` | `[+0.00, +0.00]` | `7.11 J` | **相關性已排除** |
| **Tier 2** `formal.bv_superopt` (`16b`) | `420` | `0.000` | `1.000` | `1.000` | `0.983` | `1.000` | `-1.67 pts` | `[-3.81, -0.48]` | `7.87 J` | **相關性已排除** |
| **Tier 2** `formal.hoare_inv` (`6b`) | `250` | `0.000` | `1.000` | `1.000` | `1.000` | `0.600` | `+0.00 pts` | `[+0.00, +0.00]` | `16.41 J` | **相關性已排除** |
| **Tier 2** `formal.poly_ideal` ($k\in[7,15]$) | `250` | `0.376` | `1.000` | `1.000` | `1.000` | `1.000` | `+0.00 pts` | `[+0.00, +0.00]` | `6.74 J` | **相關性已排除** |
| **Tier 2** `formal.open_drat_synth` | `250` | `0.000` | `1.000` | `1.000` | `1.000` | `0.376` | `+0.00 pts` | `[+0.00, +0.00]` | `53.59 J` | **相關性已排除** |
| **Tier 2** `tool.tau2_sqlite`（改述） | `250` | `0.224` | `0.516` | `0.636` | `1.000` | `0.916` | **`+36.40 pts`** | **`[+28.80, +44.80]`** | `7.15 J` | **相關性已證實**（`12` 個未填充） |

**Track-A 範圍審計。** 儘管 `exp-001` 清晰地將規範化形式驗證（`9/9` 個單元排除神經相關性，節省 `$27.25` API 開支或 `31,619.9 J` 本地 `reported_j`）與未見表層改述區分開來（在 Tier 2 `tool.tau2_sqlite` 上高出 `+36.40` 個百分點，在 `Qwen 3.6` 上每額外透過一例消耗 `23.38 J`），執行後審計仍指出了一個關鍵結構性侷限：Track-A 的生成器取樣自模 `6` 至模 `12` 的模板族（$K_{\text{eff}} = 6\text{-}12$），使得僅憑 `120` 輪 `dev` 預算便足以將特徵單元徹底飽和。

---

<div id="4-confirmatory-experiment-2-exp-002-track-b-external-public-benchmarks-keffn" class="anchor-alias" aria-hidden="true"></div>

## 4. 驗證性實驗 2（`exp-002`，Track-B 外部公開基準，$K_{\text{eff}} = n$）

<div id="41-course-corrected-unique-instance-design-and-registration-reg-exp-002" class="anchor-alias" aria-hidden="true"></div>

### 4.1 航向修正後的唯一例項設計與預註冊（`reg-exp-002`）

為了在徹底摒棄合成模板選單的條件下檢驗 `Shape D`，Track-B（`exp-002`）引入了四個由外部作者構建的公開基準（上游製品透過 `SHA-256` 雜湊固定），外加結構唯一的隨機相變區 `3-SAT` 例項（`12` 個變數、`50` 個子句，子句變數比 `4.17`），共構成 `1,190` 個唯一留出 `test` 例項（$K_{\text{eff}} = n = 1,190$）：

1. **`formal.unique_3sat_drat`（`n = 250`）**：唯一的 `12` 變數、`50` 子句 `3-CNF` 公式；`Shape D` 採用多項式時間的 1 層失敗文字傳播與 `45` 次翻轉局部隨機遊走（壓縮後函式表 `3,108 B`），而附帶雙監視文字 `RUP/DRAT` 證明檢查的獨立 `CDCL` 求解器作為經典基線組 `B1`。
2. **`external.bfcl_v3_live`（自 `1,292` 例項池中抽取 `n = 250`）**：UC Berkeley Gorilla Function-Calling Leaderboard `v3`（由使用者貢獻的 `live_multiple` 多工具模式與 `irrelevance` 拒答棄權任務交錯構成；壓縮後函式表 `1,381 B`）。
3. **`external.tau_bench_retail`（自 `635` 例項池中抽取 `n = 220`）**：Sierra Research `tau-bench` 零售策略與關係型資料庫狀態變更測試集（含 `500` 名使用者、`1,000` 筆訂單、`50` 種商品；壓縮後函式表 `1,298 B`）。
4. **`external.bigcodebench_exec`（自 `487` 個本地驗證可執行池中抽取 `n = 220`）**：`BigCodeBench v0.1.3` 多庫 Python 程式設計規範任務，透過隔離環境下的 `unittest` 執行評分（壓縮後函式表 `286 B`；例項池中 `100%` 的任務均經離線驗證確保標準解透過且拒絕 `return None`）。
5. **`external.swebench_verified`（自 `500` 例項池中抽取 `n = 250`）**：`princeton-nlp/SWE-bench_Verified` 經人工核驗的 GitHub 缺陷工單，在 `12` 選一的程式碼庫 `(file_path :: symbol)` 故障定位任務上進行評估（壓縮後函式表 `718 B`）。

清單摘要 `5fe640f00298...`（含 `355` 次 `Opus 5.5` `dev` 呼叫，共計 `$7.1902` 計入 $C_{N1}$）與 OpenTimestamps 收據 `suite_exp002/manifest.json.ots`（`207 B`）於 `drand` 第 `6664086` 輪提交至 `git tag reg-exp-002`（`d6bfae5`），嚴格早於目標輪次 `6664089`（`test_seed_u64 = 9069507899917430179`）。一項純機械性的評測框架修正（`amendment_01_b6_slot_ctx.json`）將 `llama-server` 的總上下文視窗從 `-c 16384`（`4` 個併發槽位平分導致每槽僅 `4,096` 個詞元，在 `10k-13.7k` 詞元的 `BFCL`/`tau-bench` 工具模式上返回 `HTTP 400`）提升至 `-c 81920`（每槽 `20,480` 個詞元），而所有凍結儲存庫、提示詞、驗證器、樣本量及 `drand` 第 `6664089` 輪隨機種子均保持分毫未動。抽樣審查的全部 `515/515` 條軌跡均透過獨立評分器複核驗證（`0` 例漏洞投機）。

<div id="42-track-b-multi-vendor-confirmatory-results-1190-unique-instances" class="anchor-alias" aria-hidden="true"></div>

### 4.2 Track-B 多廠商驗證性結果（`1,190` 個唯一例項）

全部 `1,190` 個例項上的 `Shape D`（`N0`、`N1`）、`B0` 與 `B1`（`CDCL+DRAT`）評估在 **`0.9213 s`** 內全部完成（消耗 `35.72 J` `L2` `reported_j`、`0.36 J` `GPU`、`2.58 J` `L3` `ri_energy_nj`、執行 `6.57 × 10^9` 條指令，執行前後空閒基線漂移為 `3.09% <= 5.0%`）。

| 唯一例項任務類 | $n$ | $p_{B0}$ | $p_{N0}$ | $p_{N1}$ | $p_{\text{Opus}}$ | $p_{\text{Sonnet}}$ | $p_{\text{Qwen36}}$ | $p_{\text{Gemma4}}$ | $\hat{\Delta}(\text{Opus}-\text{N1})$ | `99.0%` BCa CI | 裁定結論（$\delta = +0.05$） |
| :--- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | :---: | :--- |
| `formal.unique_3sat_drat` ($p_{B1}=1.000$) | `250` | `0.000` | **`0.696`** | **`0.696`** | `0.052` | `0.008` | `0.000` | `0.000` | **`-64.40 pts`** | `[-72.00, -56.00]` | **不可評估**（$p_{\text{LLM}} < 2\delta$） |
| `external.bfcl_v3_live` | `250` | `0.180` | `0.200` | `0.228` | `0.828` | **`0.840`** | `0.804` | `0.720` | **`+60.00 pts`** | `[+51.20, +68.40]` | **相關性已證實**（`28` 個未填充） |
| `external.tau_bench_retail` | `220` | `0.005` | `0.396` | `0.259` | **`0.864`** | `0.805` | `0.755` | `0.623` | **`+60.45 pts`** | `[+51.82, +68.64]` | **相關性已證實**（`14` 個未填充） |
| `external.bigcodebench_exec` | `220` | `0.000` | `0.000` | `0.000` | **`0.950`** | `0.836` | `0.473` | `0.391` | **`+95.00 pts`** | `[+90.00, +97.73]` | **相關性已證實**（`218` 個未填充） |
| `external.swebench_verified` | `250` | `0.096` | **`0.460`** | `0.456` | **`0.984`** | `0.952` | `0.900` | `0.812` | **`+52.80 pts`** | `[+44.40, +60.40]` | **相關性已證實**（`4` 個未填充） |

*（在 AI Studio 免費層每日 `20 RPD` 限額內對 `Google Gemini 2.5 Flash` 進行的 15 次線上雲端探測，按相同順序在五個任務類上分別錄得 `0/3`、`3/3`、`2/3`、`1/3` 與 `3/3`。）*

第 4.2 節呈現出三項突出的實證發現：

1. **演繹組合懸崖（`formal.unique_3sat_drat`）**：一旦從形式可滿足性任務中移除模板選單（`K_eff = 250` 個唯一相變區 `3-CNF` 公式），單輪神經模型幾乎全線潰敗（`Opus 5.5` 為 `5.2%`、耗資 `$13.55`；`Sonnet 5.5` 為 `0.8%`、耗資 `$8.17`；`Qwen 3.6` 為 `0.0%`、耗能 `7,588 J`；`Gemma 4` 為 `0.0%`、耗能 `4,698 J`），而零模型呼叫的多項式案例表解決了 `69.6%`（`174/250`），獨立的經典 `CDCL+DRAT`（`B1`）則解決了 **`100.0%`（`250/250`）**。由於 `Opus 5.5` 自身未能以超過 $2\delta = 10.0$ 個百分點的優勢越過底線組 `B0`（`95%` `BCa` 置信區間為 `[+2.80, +8.40]` 個百分點），預註冊判定規則不予給出 `"Relevance excluded"`（相關性已排除）結論，而是將該單元嚴格歸類為 **`Not assessable`**（不可評估）。
2. **不容忽視的零模型基線與確鑿的神經增量並存**：即便完全不使用任何神經引數（`N0`），基於詞法與模式的案例規則依然解決了 **`46.0%`** 的 `SWE-bench Verified` `12` 選一故障定位任務（底線組為 `9.6%`）以及 **`39.6%`** 的 `tau-bench` 零售策略資料庫變更任務（底線組為 `0.5%`）。在 `tau-bench` 上，`N1` 在 `dev` 階段的貪心二元片語（bigram）抽取反而對嘈雜的客戶措辭產生了過擬合（`25.9%` 對比 `N0` 的 `39.6%`），印證了將嚴格 `N0` 與 `N1` 並列報告的必要性（`S4`）。儘管如此，在全部四個外部公開基準上，雲端前沿模型與本地開放權重模型均取得了幅度巨大且統計上具有決定性的淨增量（相比 `N0` 與 `N1` 均提升 `+46.82` 至 `+95.00` 個百分點）。
3. **本地神經增量（`B6`）的雙通道 `reported_j` 能量代價**：在共享的 Apple M5 Max 宿主機上（其間併發執行的 `yosys-abc` 邏輯綜合在 `5` 個多分鐘級視窗中的 `4` 個上觸發了證偽條件 6，從而乾淨地使 `derived_marginal_j` 失效，同時完整保留了原始 `L2` `IOReport` 與按程序統計的 `L3` `ri_energy_nj` 計數器），`Qwen 3.6 35B-A3B` 相比 `N1` 每多完成一項任務，在原始 `L2` `reported_j` 口徑下分別消耗 **`49.90 J`**（`SWE-bench`）、**`70.33 J`**（`BFCL v3`）、**`238.80 J`**（`BigCodeBench`）以及 **`407.12 J`**（`tau-bench` Retail）。

---

<div id="5-goodturing-unseen-mass-multi-turn-work-repair-and-online-crystallization" class="anchor-alias" aria-hidden="true"></div>

## 5. Good-Turing 未見質量、多輪 `/work` 修復與線上結晶

<figure class="my-8">
  <img src="/figures/deterministic-null/s3-good-turing-regimes.svg" alt="由 Good-Turing 未見鍵質量 N1(t)/t 與 Zipf 線上結晶所劃分的兩種執行區間。" />
  <figcaption>圖 2. Good-Turing 未見鍵質量 <em>N</em><sub>1</sub>(<em>t</em>) / <em>t</em> 能夠預測凍結的 <code>Shape D</code> 何時趨於飽和，以及何時必須依賴神經合成或線上結晶（<code>measured_j = None</code>）。</figcaption>
</figure>

<div id="51-goodturing-unseen-mass-n1tt-across-the-five-track-b-streams" class="anchor-alias" aria-hidden="true"></div>

### 5.1 五條 Track-B 任務流上的 Good-Turing 未見質量（$N_1(t)/t$）

沿著每一條長度為 $t = 1 \dots T$ 的 `dev + cal` 任務流，Good-Turing 孤例比率（singleton ratio）$N_1(t)/t$ 給出了下一個到達鍵屬於未見鍵的機率估計值：

| 任務類（`dev + cal` 任務流） | 流長度 $T$ | 粗粒度單元 $N_1(T)/T$ | 細粒度模式/例項 $N_1(T)/T$ | 留出集 `N0` / `N1` 完成率 |
| :--- | ---: | ---: | ---: | ---: |
| `formal.unique_3sat_drat` | `270` | `0.0000` | `1.0000` | `69.6%` / `69.6%` |
| `external.swebench_verified` | `250` | `0.0080` | `0.5960` | `46.0%` / `45.6%` |
| `external.tau_bench_retail` | `285` | `0.0035` | `0.6386` | `39.6%` / `25.9%` |
| `external.bfcl_v3_live` | `300` | `0.0233` | `0.4033` | `20.0%` / `22.8%` |
| `external.bigcodebench_exec` | `240` | **`0.9917`** | **`0.9917`** | **`0.0%` / `0.0%`** |

即便在 `N1` 已將 `BigCodeBench` `dev` 上透過單元測試的 `108` 個 `Claude Opus 5.5` Python 解答結晶入庫之後，$N_1(T)/T = 0.9917$ 依然準確預測出未見組合式程式設計規範上的鍵重疊率近乎為零，這與留出 `test` 集上觀測到的 `0.0%` 完成率（`218` 個未填充鍵）完全吻合。

<div id="52-multi-turn-work-software-engineering-repair-6-multi-file-repositories" class="anchor-alias" aria-hidden="true"></div>

### 5.2 多輪 `/work` 軟體工程修復（`6` 個多檔案程式碼庫）

為驗證第 4 節中的單輪提示詞並未人為限制或扭曲多步程式設計框架的表現，本研究在隔離的 `/work` 沙箱（`max_turns = 10`）內評估了六個多函式、多檔案 Python 缺陷修復程式碼庫（涵蓋 `loader.py` + `schema.py` 的 `config-defaults`、`interval-merge`、`pagination`、涵蓋 `calc.py` + `lexer.py` 的 `precedence`、涵蓋 `window.py` + `limiter.py` 的 `rate-window` 以及 `retry-backoff`），並在執行 `pytest -q` 評分前用純淨的上游副本強制覆蓋所有 `test_*.py` 測試檔案：

| 多輪 `/work` 評測通道 | 透過程式碼庫數 | `SATB` `P/F/R/K` | 模型呼叫次數 | 工具呼叫次數 | API `USD` / 本地 `reported_j` |
| :--- | ---: | :---: | ---: | ---: | :--- |
| **`Shape D` 冷啟動未見流（`t = 1`）** | `0 / 6`（`0.0%`） | `0/6/0/0` | `0` | `0` | `$0.0000` / `< 1 J` |
| **`Lane B`（`Claude Opus 5.5`）** | **`6 / 6`（`100.0%`）** | `6/0/0/0` | `28` | `29` | `$0.3613`（`not_available`） |
| **`Lane B`（`Claude Sonnet 5.5`）** | **`6 / 6`（`100.0%`）** | `6/0/0/0` | `31` | `34` | `$0.2080`（`not_available`） |
| **`Shape H`（`Claude Code 2.1.330` + `Opus 5.5`）** | **`6 / 6`（`100.0%`）** | `6/0/0/0` | `30` | `MCP` | `$0.2646`（`not_available`；證偽條件 8 透過） |
| **`Lane B` 本地（`Qwen 3.6 35B-A3B`）** | **`6 / 6`（`100.0%`）** | `6/0/0/0` | `42` | `42` | **`2,342.0 J`** `L2`（每程式碼庫 `390.3 J`） |
| **`Shape D` 線上重放（`t = 2` 流）** | **`6 / 6`（`100.0%`）** | `6/0/0/0` | `0` | `0` | `$0.0000`（已驗證補丁重放） |

<div id="53-online-crystallization-on-recurring-zipfian-traffic-bigcodebench" class="anchor-alias" aria-hidden="true"></div>

### 5.3 重複 Zipf 流量下的線上結晶（`BigCodeBench`）

在次要的線上評估軌道上（從 `220` 個唯一 `BigCodeBench` 測試任務上按 Zipf-$0.85$ 分佈抽取 `600` 次請求，其中 `Shape D` 僅在未見鍵未命中時呼叫 `B3`/`B6`，並將透過 `unittest` 驗證的解答快取入庫），線上結晶的任務完成率與逐請求純呼叫 `Opus 5.5` 完全一致（**`98.0%` 對比 `98.0%`**），同時將 `155` 個已驗證函式結晶至儲存庫中，使累計 LLM 呼叫次數削減 **`72.17%`（`167` 次對比 `600` 次）**，API 開支從 **`$7.33` 降至 `$2.04`（降低 `3.59×`）**，本地 `Qwen 3.6` 的 `reported_j` 能耗從 **`67,729.6 J` 降至 `18,851.4 J`（降低 `3.59×`）**。

---

<div id="6-limitations-falsifiers-and-unfinished-work" class="anchor-alias" aria-hidden="true"></div>

## 6. 侷限性、證偽條件與未完成工作

1. **未接入物理供電軌或交流牆插功率計（`board_metered = false`，`measured_j = None`）**：本研究報告的所有能量數值均來自執行併發作業的宿主機上的 Apple Silicon 片上 `IOReport`（`L2`）與核心 `ri_energy_nj`（`L3`）`reported_j` 計數器；在靜默隔離的目標機器上開展涵蓋電源轉換（PSU）、DRAM 與 NVMe 損耗的 `L0` 交流牆插實測（如使用 `Shelly` 或 `Yokogawa` 功率計）仍有待完成。
2. **自主管理的基準選擇與外部獨立第三方 Tier 3 基準**：儘管 Track-B（`exp-002`）已用四個在 `drand` 第 `6664089` 輪之前鎖定的外部公開基準取代了合成模板，但由獨立人類第三方編寫並託管封存的 Tier-3 盲測基準尚未執行。
3. **有限預算下的非必然性邊界**：每一項 `"Relevance shown"`（相關性已證實）裁定均嚴格相對於已宣告的 `dev` 樣本量（`100-150` 個例項）以及 `4,096 B` 函式表容量上限而言；未填充鍵僅證明在該預算內未能覆蓋對應案例，絕不構成對非神經過程在數學上不可行性的證明。

<div id="references" class="anchor-alias" aria-hidden="true"></div>

## 參考文獻

<ol data-refs>
<li>Aamodt, A., &amp; Plaza, E. (1994). Case-based reasoning: Foundational issues, methodological variations, and system approaches. <em>AI Communications</em>, 7(1), 39-59.</li>
<li>Efron, B. (1987). Better bootstrap confidence intervals. <em>Journal of the American Statistical Association</em>, 82(397), 171-185.</li>
<li>Goldberg, E., &amp; Novikov, Y. (2003). Verification of proofs of unsatisfiability for CNF formulas. <em>DATE 2003</em>, 886-891.</li>
<li>Good, I. J. (1953). The population frequencies of species and the estimation of population parameters. <em>Biometrika</em>, 40(3-4), 237-264.</li>
<li>Jimenez, C. E., Yang, J., Wettig, A., Yao, S., Pei, K., Press, O., &amp; Narasimhan, K. (2024). SWE-bench: Can language models resolve real-world GitHub issues? <em>ICLR 2024</em>.</li>
<li>Mamdani, E. H., &amp; Assilian, S. (1975). An experiment in linguistic synthesis with a fuzzy logic controller. <em>International Journal of Man-Machine Studies</em>, 7(1), 1-13.</li>
<li>Michie, D., &amp; Chambers, R. A. (1968). BOXES: An experiment in adaptive control. <em>Machine Intelligence</em>, 2, 137-152.</li>
<li>Open Interface Engineering (2026). Metered Commit Gates; Task Satiation vs. Aggregate Rebound; The Reality Code Engine; Downward LUT6 Compilation [same house]. <a href="https://research.openie.dev/">https://research.openie.dev/</a></li>
<li>Patil, S. G., Mao, H., Cheng-Jie Ji, C., Yan, F., Suresh, V., Stoica, I., &amp; Gonzalez, J. E. (2024). Gorilla: Large language model connected with massive APIs (Berkeley Function-Calling Leaderboard). <em>NeurIPS 2024</em>.</li>
<li>Simon, H. A., &amp; Kadane, J. B. (1975). Optimal problem-solving search: All-or-none solutions. <em>Artificial Intelligence</em>, 6(3), 235-247.</li>
<li>Stanfill, C., &amp; Waltz, D. (1986). Toward memory-based reasoning. <em>Communications of the ACM</em>, 29(12), 1213-1228.</li>
<li>Wang, L.-X., &amp; Mendel, J. M. (1992). Generating fuzzy rules by learning from examples. <em>IEEE Transactions on Systems, Man, and Cybernetics</em>, 22(6), 1414-1427.</li>
<li>Wetzler, N., Heule, M. J. H., &amp; Hunt, W. A. (2014). DRAT-trim: Efficient checking and trimming using expressive clausal proofs. <em>SAT 2014</em>, 422-429.</li>
<li>Yao, S., Shinn, N., Razavi, P., &amp; Narasimhan, K. (2024). tau-bench: A benchmark for tool-agent-user interaction in real-world domains. <em>arXiv:2406.12045</em>.</li>
<li>Zhuo, T. Y., Vu, M. C., Chim, J., Hu, H., Yu, W., Widyasari, R., et al. (2025). BigCodeBench: Benchmarking code generation with diverse function calls and complex instructions. <em>ICLR 2025</em>.</li>
</ol>
