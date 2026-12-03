---
title: "飽足基準（Satiation Benchmark）：參考線束、介面卡與遙測歸因"
deck: "固定順序的 Rust 參考線束（Lane B）、單一代理強制執行的介面卡橋接層（覆蓋 Shapes D、M、H 和 I）、十二項一致性檢查套件（C1 至 C12），以及五級無根許可權遙測歸因引擎（L0 至 L4 與標籤 A1 至 N 的交叉組合）。該體系已在五種硬體原型上完成實證驗證：Apple M5 Max（arm64 macOS，IOReport 與 proc_pid_rusage 提供的 reported_j）、Tegra aarch64 Jetson Thor（整板物理測量與三通道分軌電流分流器提供的 measured_j）、Framework Desktop Strix Halo（x86-64 Linux，由 0440 root:energy 組隔離保護的封裝能耗 reported_j，並輔以圖形封裝功率跟蹤）、Intel Core i9-13900H Raptor Lake（x86-64 Linux，平臺級 L1 與 0 號封裝級 L2 的 reported_j），以及 Windows 11 build 26300 上的 Intel Core i7-1165G7 Tiger Lake 與 GeForce 2060（x86-64，無根許可權的獨立顯示卡累計 L2 reported_j、Win32 Job Object 與週期計數，以及處理器封裝級標籤 N）。原始 measured_j、reported_j 與 L4 邏輯通道始終嚴格分離，絕不相加。由於共享主機上執行了同時存在的其他租戶工作負載（dedicated_host 為 false），依據證偽條件 6（Falsifier 6），A2 淨放置歸因結果予以保留，不作報告。"
lang: "zh-Hant"
source: "satb-harness"
complete: true
---

<div id="satiation-benchmark-reference-harness-adapters-and-telemetry-attribution" class="anchor-alias" aria-hidden="true"></div>

*修訂版 af57f48，2026 年 11 月 22 日。資料與摘要：[/data/#satb-harness](/data/#satb-harness)。互動式動態圖表：[/living/satb-harness/](/living/satb-harness/)。LaTeX 存檔版本：[/pdfs/latex/satb-harness.pdf](/pdfs/latex/satb-harness.pdf)（[原始檔](/pdfs/latex/satb-harness.tex)）。*

<div id="0-overview" class="anchor-alias" aria-hidden="true"></div>

## 0. 概述

當兩個代理評估報告不同的任務完成率或不同的能耗數值時，差異常常來源於模型的包裝方式以及主機計數的歸因方式，而非模型本身。僅更換外圍線束就使 `Gemini 2.5 Pro` 在 `Terminal-Bench 2` 上的任務解決率變化了 `17` 個百分點，而減去漂移的空閒基線或透過處理器時間分割共享矽軌道則可導致能耗歸因誤差超過 `30%`。

本研究規定並實證驗證了 **飽足基準（Satiation Benchmark）(`SATB`)** 評估合同：一個固定的順序 Rust 參考線束（**`Lane B`**），一個代理隔離的介面卡橋接（**`Shapes D, M, H, and I`**）用於零模型控制、原始模型端點、外部命令列線束以及公共基準求解器，一個五塊的系統待測（`SUT`）加密指紋，十二項強制一致性檢查，和一個五層根less 遙測引擎。我們不再讓設計懸而未測，而是在 **五種硬體原型** 跨 `macOS`、`Linux`、`Windows 11` 上執行實時一致性和偽造器基準：一臺 `Apple M5 Max` 工作站（`128` GB 統一記憶體，`macOS 27.2.1`，晶片內 `IOReport` 與核心 `proc_pid_rusage` `reported_j`），一套 Tegra `aarch64` 開發套件（`Jetson Thor`，`Linux 6.8.12-1021-tegra`，物理 Texas Instruments 整板和三通道軌分離電流分流 `measured_j`），一臺 `Framework` 桌面 `Strix Halo` 工作站（`Ryzen Max+ 395`，`Linux 7.0.0-43-generic x86-64`，`0440 root:energy` 組隔離的包能耗 `reported_j` 加上 `amdgpu` 包功率跟蹤），一臺 `Raptor Lake` 工作站（`Intel Core i9-13900H`，`Linux 7.0.0-43-generic x86-64`，平臺與包能耗 `reported_j`），以及一臺裸金屬 `Windows 11` 工作站（`Intel Core i7-1165G7` 加 `GeForce 2060`，`Windows 11` 構建 `26300` `x86-64`，rootless 累計離散顯示卡 `reported_j`，Win32 Job Object 限制，以及嚴格標記為 `not_available` 的非特權處理器-包能耗），並附帶閉源雲伺服器能耗（`not_available`）。

**用通俗語言**

1. 代理的提示迴圈、上下文裁剪規則和工具沙箱能夠像更換底層模型一樣顯著影響基準分數，因此 `Lane B` 在確定性的 Rust 中將該包裝器完全固定，而 `Lane O` 則透過一個經審計的代理外掛強制使用外部包裝器。  
2. 能量通道在其真實的物理邊界處原始記錄, , 整壁插頭、板卡輸入、晶片封裝、作業系統程序估計或邏輯令牌賬本, , 絕不合併為單一未標記的數值，也不跨證據類別（`measured_j` 與 `reported_j` 與 `est_j`）求和，或使用艦隊可持續性平均值進行回填。  
3. 在五個矽片和作業系統平臺（`macOS`、`Linux` 和 `Windows 11`）上的實時測試驗證了精確的 `Shape D` 百萬記錄記憶體對映 (`15027705736`) 和 `C9` 回放 (`149,747 B`、`0` 換行或位元組差異) 的確定性，`0.87-9.54 ms` 核心程序樹清理（`Windows 11` 上透過 Win32 Job Objects 為 `2.46 ms`），雲端 `temperature = 0` 在三家供應商間的非確定性，硬體感測器取樣上限（Linux 計數器讀取在 `94-97 Hz` 時為 `24.3-45.4 µs`，Windows 程序內圖形計數器讀取在 `64.6 Hz` 時為 `1.17 ms`，Jetson Thor 上序列匯流排分流讀取在 `66.6 Hz` 時為 `2.95 ms`，以及約 `8 Hz` 的 `macmon` `IOReport`），在按處理器時間劃分順序計算加儲存階段時出現 `32.59%-89.88%` 的誤差（`Falsifier 3`），以及物理圖形與處理器分流軌道分離並伴隨 `Falsifier 6` 共享主機漂移門控（`dedicated_host = false`）。

<div id="1-terms-acronyms-and-attribution-labels" class="anchor-alias" aria-hidden="true"></div>

## 1. 術語、縮寫與歸因標籤

<ul id="terms">
<li>SATB、SUT、PFRK、OQ、SPEC、BUNDLE、SUBMIT、REFUSE、STOP：飽足基準（Satiation Benchmark）線束與歸因規範、被測系統、四類嘗試結果（透過、失敗、拒絕、終止）、已解決的規範開放問題、規範性規範文件、任務包檔案、終態答案提交呼叫、終態拒絕呼叫，以及順序迴圈終止標記</li>
<li>ACI、SWE、CLI、MCP、SDK、ACP、ARC、AGI、GUI：智慧體-計算機介面、軟體工程基準字首、命令列介面、模型上下文協議、軟體開發工具包、智慧體客戶端協議、抽象與推理語料庫、通用人工智慧基準套件，以及圖形使用者介面</li>
<li>IO、JSON、JSONL、RPC、JCS、UTF、HTTP、SSE、URL：輸入/輸出協議、JavaScript 物件表示法、按行分隔的 JSON、遠端過程呼叫、JSON 規範化方案（RFC 8785）、Unicode 轉換格式、超文字傳輸協議、伺服器傳送事件，以及統一資源定位符</li>
<li>POSIX、MMAP、DNULLMM1、SHA、SIGKILL、ESRCH、EACCES、EOF、NT、NTFS、CRLF、MSVC、UCRT、FFI、DLL：行動式作業系統介面、記憶體對映檔案介面、二進位記憶體對映確定性空索引格式、安全雜湊演算法（SHA-256）、不可捕獲的POSIX程序終止訊號、核心無此程序狀態、POSIX許可權拒絕錯誤狀態、檔案結束世系文件分隔符、Windows新技術核心（`Windows NT`）、新技術檔案系統、回車換行（`\r\n`）換行序列、Microsoft Visual C++編譯器（`cl.exe`）、Windows通用C執行時（`ucrtbase.dll`）、外部函式介面和動態連結庫</li>
<li>AI、ML、LLM、MLX、GGUF、KV、TP、ENERGY：人工智慧、機器學習、大語言模型、面向本地推理的 Apple 陣列框架、GPT 生成統一格式量化權重、鍵值快取、張量並行，以及 ML.ENERGY GPU 功耗基準聯盟</li>
<li>CPU、GPU、APU、ANE、SoC、ALU、ISA、IPC、PID、UID、GID、OS、VM、EC、GB、TGL、RTX：中央處理器、圖形處理器、加速處理器、Apple神經引擎、片上系統、算術邏輯單元、指令集架構、每週期指令數、程序識別符號、使用者識別符號、組識別符號、作業系統、虛擬機器、嵌入式控制器、吉位元組、英特爾Tiger Lake移動架構和NVIDIA GeForce RTX獨立GPU系列</li>
<li>RAM、DRAM、SLC、NVMe、PSU、PDU、AC、DC、DVFS、MSR、MMIO、RDTSC、HVCI、WMI、EMI、SRUM：隨機訪問儲存器、動態隨機存取記憶體、系統級快取、非易失性儲存器快速介面、供電單元、配電單元、交流電、直流電、動態電壓與頻率調節、特定模型暫存器、記憶體對映輸入/輸出、x86 讀取時間戳計數器指令、Windows 超級管理程式保護程式碼完整性、Windows 管理工具、Windows 能源測量介面 (`\\.\EnergyMeter`)、以及 Windows 系統資源使用監視器</li>
<li>RAPL、NVML、PPT、TI、I2C、ADC、INA、INA238、INA3221、AGX、VDD、SOC、MSS、VIN、SYS、PLATYPUS：英特爾/AMD 執行平均功率限制、NVIDIA 管理庫、AMD 封裝功率跟蹤、德州儀器、積體電路間匯流排、模數轉換器、德州儀器電流/功率監測晶片系列（`INA238`、`INA3221`）、NVIDIA Jetson AGX 模組等級、漏極供電電壓軌、片上系統電壓軌、儲存子系統電壓軌、輸入系統電壓軌，以及功耗洩漏攻擊：利用軟體攻擊處理器（Power Leakage Attacks: Targeting Your Processor Using Software）</li>
<li>API、USD、CNCF、AISI、UK、AMD、NVIDIA：應用程式程式設計介面、美元、雲原生計算基金會、AI 安全研究所、英國、先進微電子公司，以及 NVIDIA 公司</li>
<li>RCE、MoL、WCA、LUT6：Reality Code Engine [同一組織]、Mixture of Limits [同一組織]、Wise Computer Automation [同一組織]、以及 6 輸入布林查詢表</li>
</ul>

在遙測等級 L0 至 L4 上，`SATB` 回執中記錄的每個通道都同時攜帶其物理邊界和以下四類嚴格證據類別之一：

| 證據類別 | 在 `SATB` 回執與表格中的適用範圍 |
| :--- | :--- |
| **`Exact (L4 Logical & Cryptographic)`** | 任務包、五塊 `SUT` 指紋和重放轉錄的 `SHA-256` 與 `JCS`（`RFC 8785`）規範化摘要；由代理記錄的提示詞、快取、推理和補全 token 計數；牆鍾時長；以及帶日期的 `API` 標價 `USD`。 |
| **`Measured Hardware Rail (measured_j: L0, L1, L2)`** | 僅由經校準的外部 `AC` 牆插分析儀（`L0`）或物理板級電流分流監測器（`L1`/`L2`）填充。已在 `NVIDIA Jetson AGX Thor` 上透過 `TI` `INA238`（`hwmon6` `VIN`，`L1`）和 `INA3221`（`hwmon5` `ch1 VDD_GPU`、`ch2 VDD_CPU_SOC_MSS`、`ch3 VIN_SYS_5V0`，`L2`/`L1`；`board_metered = true`）完成現場驗證。由於採集期間有活躍的共租戶佔用 `VDD_GPU`（`dedicated_host = false`），原始電軌 `measured_j` 予以保留，而 `A2` 淨放置歸因則被暫緩；在 `Apple M5 Max`、`AMD Strix Halo`、`Intel Raptor Lake` 和 `Windows 11`（`i7-1165G7` + `RTX 2060`）上，`measured_j` 仍為 `None`，且 `L0` 牆插功率在全程均未設定。 |
| **`Reported Counter (reported_j: L1, L2 & L3)`** | 無需 root 許可權的片上遙測計數器（`Apple M5 Max` 經 `macmon` 讀取的 `IOReport`：`L1` 的 `sys_power` 以及 `L2` 的 `chip_power`/`cpu_power`/`gpu_power`；`Intel Raptor Lake` 的 `RAPL`：`L1` 的 `psys` 以及 `L2` 的 `package-0`/`core`/`uncore`；`Framework AMD Strix Halo` 的 `RAPL`：`L2` 的 `package-0`/`core`，外加 `amdgpu` `PPT` 瓦數；`Windows 11` 無需 root 的 `NVML` `nvmlDeviceGetTotalEnergyConsumption` 在 `NVIDIA GeForce RTX 2060` 上給出的累計 `mJ`，`L2`），以及由 `OS` 建模的程序級估計值（`L3` 的 `macOS proc_pid_rusage(RUSAGE_INFO_V6).ri_energy_nj`，標記為 `D`）。絕不與 `measured_j` 或 `est_j` 相加。 |
| **`Provider-Attested (P) vs. Not Available (N)`** | 閉源 `API` 的遠端伺服器能耗（以及在禁用 ring-0 `RAPL` `MSR` 驅動的 Windows 11 上的使用者態 `CPU` 封裝能耗）僅當提供方返回逐請求能耗數值並附帶原文方法說明時才記為 `P`，否則一律記為字面值 `"not_available"`（標記 `N`）。若推導出的基線扣減未通過 `5.0%` 漂移界限（`Falsifier 6`）或 `Step 7` 求和校驗，則會被自動丟棄，而原始通道保持完整。 |

<div id="11-lineage-design-invariants-and-same-house-disclosure" class="anchor-alias" aria-hidden="true"></div>

### 1.1 譜系、設計不變性與同室披露

`SATB` 直接構建於公開的智慧體評估與功率歸因工作，而非在已有標準之處發明定製協議：最小無狀態 Shell 執行遵循 `mini-swe-agent`；求解器與外部 CLI 橋接借鑑 `UK AISI Inspect`（`react()` 與 `Inspect Agent Bridge`）及 `Terminal-Bench`（`Harbor` / `Terminus-2`）；工具模式採用經 `RFC 8785`（`JCS`）規範化的 `MCP`；GPU 累積計數器規範遵循 Chung 等人的 `ML.ENERGY` / `Zeus` 以及 Yang 等人在 `nvidia-smi` 部分時間取樣陷阱方面的研究；比例 `CPU` 分割（標記為 `C`）針對 `CNCF Kepler` 模型進行評估；Linux `RAPL` 許可權隔離遵循 Lipp 等人的 `PLATYPUS`。配套的開放介面工程研究 [計量提交門](/papers/gates/)、[任務飽足與聚合反彈](/papers/satiation/) 以及 [確定性空值](/papers/deterministic-null/) 均為 `[same house]` 工作，僅為共享架構定義而嚴格引用：

| 契約軸 | 所有通道均保持的不變性 |
| :--- | :--- |
| **嘗試協議** | 固定任務階梯；每次嘗試至多一個終端 `SUBMIT` 或 `REFUSE`；每次嘗試一個不可變的 `SHA-256` 收據；規範結果為 `pass`、`fail`、`refuse`、`killed`；測試嘗試期間零驗證器反饋。 |
| **系統身份** | 五塊 `SUT` 指紋（`model` + `serving` + `sampling` + `harness` + `envelope`），在 `session.open` 時雜湊，並在 `session.close` 時重新雜湊。 |
| **可歸因能量** | 在靜默專用主機上的整 `SUT` 原始視窗能量（`A2`）；在獨佔物理軌上的推理引擎能量（`A1`）；在 `Lane B` 下順序的模型與工具階段能量（`B`）。 |
| **不可歸因** | 未認證的封閉 `API` 伺服器焦耳（`N`）；共享 `SoC` 或統一記憶體軌的精確每程序焦耳份額（`C` 和 `D` 是模型，而非物理軌計量器）；與引擎核心和矽片分離的模型權重。 |

---

<div id="2-survey-of-agent-harnesses-and-why-context-policy-is-part-of-the-system" class="anchor-alias" aria-hidden="true"></div>

## 2. 智慧體線束綜述，以及為何上下文策略是系統的組成部分

現代編碼、終端與計算機使用類駕馭框架（harness）在工具暴露方式、檔案編輯管控以及對不斷增長的對話歷史進行壓縮等方面差異顯著：

| 駕馭框架 | 迴圈與工具面 | 上下文與歷史策略 |
| :--- | :--- | :--- |
| **`mini-swe-agent`** | 僅提供 `Bash`。每次動作都會啟動一個全新的無狀態 `subprocess.run`。 | 嚴格線性、僅追加的訊息歷史；不做自動壓縮。 |
| **`SWE-agent`（`ACI`）** | 100 行視窗化檔案檢視器、受 linter 把關的編輯命令、簡潔搜尋。 | 歷史處理器將較早的環境觀測摺疊為有界摘要。 |
| **`Inspect react()`** | 順序工具迴圈，直至呼叫 `submit()`：`bash()`、`text_editor()`、`MCP` 工具。 | 可編輯的訊息狀態，並可插入可替換的歷史截斷或壓縮求解器。 |
| **`Inspect Agent Bridge`** | 透過本地代理包裝 `Claude Code`、`Codex CLI`、`Gemini CLI` 及自定義 `SDK` 代理。 | 將上下文管理完全委託給被包裝的外部駕馭框架。 |
| **`Terminus-2`（`Harbor`）** | 單一工具：接收原始按鍵的持久化 `tmux` 終端會話。 | 三階段上下文摘要（`3-stage` 漸進式轉錄壓縮）。 |
| **`Codex CLI`** | 沙箱化 shell（`Landlock`/`seccomp` 或 `seatbelt`）、結構化 `apply_patch`、`MCP`。 | 在接近模型視窗上限時觸發的原生滾動上下文壓縮。 |
| **`Claude Code`** | `Bash`、結構化檔案工具（`Read`、`Write`、`Edit`、`Glob`、`Grep`）、`MCP`。 | 由 LLM 驅動的自動對話壓縮（`auto-compact`）以及提示快取。 |
| **`OpenHands`** | 在容器中執行任意 `ACP` 或 `CodeAct` 編碼代理的事件流執行時。 | 可配置的上下文壓縮器（基於 `LLM` 摘要或視窗掩碼）。 |
| **`ARC-AGI-3` 執行器** | 標準駕馭框架與作用於互動式網格狀態的 Provider Adapter 駕馭框架並列。 | 每個介面卡軌道宣告一個有界的視覺/網格狀態軌跡視窗。 |
| **`OSWorld run.py`** | 桌面 `GUI` 迴圈，在虛擬機器截圖之上輸出 `pyautogui` 滑鼠與鍵盤動作。 | 滑動軌跡視窗，僅保留最近 $K$ 張截圖與動作。 |

在 `Terminal-Bench 2` 上，在保持底層模型檢查點不變的情況下，`Gemini 2.5 Pro` 搭配 `Terminus-2` 所解決的任務數比搭配 `OpenHands` 時**多 `17%`**。因此，上下文管理、輸出截斷、編輯 linting 與重試規則屬於被評測系統的一級組成部分，而非中性的管道設施。`SATB` 透過將評測拆分為兩條顯式軌道來消解這一混淆，並關閉開放問題 `OQ-1` 與 `OQ-2`：

1. **保持包裝器不變（`Lane B`）與評估外部包裝器（`Lane O`）**：`Lane B`（`satb-agent`）在所有模型上固定單個可審計的 Rust 迴圈，而 `Lane O` 將完整的第三方線束（`Claude Code`、`Codex CLI`、`OpenHands`、`Terminus-2`、`Inspect`）包裝為黑盒 `SUT`，其內部提示和壓縮呼叫被雜湊到 `harness` 指紋塊中，並 100% 透過 `satb-proxy` 路由。
2. **上下文策略解析（`OQ-1`：`ContextRule_v0`）**：以零省略硬終止嘗試會將多步推理與冗長工具輸出混淆，而 `LLM` 生成的摘要（`Claude Code` 自動壓縮）會注入隱藏的隨機模型呼叫，從而破壞確定性線束重放。`Lane B` 採用 **`ContextRule_v0`**：當累積對話大小超過宣告的上下文視窗的 **`80%`** 時，線束確定性地將最舊的工具輸出替換為 `"[ELIDED_BY_CONTEXT_RULE_V0]"`，同時完整保留 `system(TEMPLATE_v0)`、初始 `user(render(bundle))` 以及 **最近 `8` 個工具輸出**，且 **不進行任何模型呼叫**。僅當這些保留的訊息單獨超過視窗的 `100%` 時，才觸發硬 `killed(context_ceiling)`。
3. **工具表面解析（`OQ-2`：`TOOLS_v0`）**：純 `exec` 模式（`mini` 風格）迫使模型對多行原始碼補丁和代數證明進行 shell 轉義（`cat << 'EOF'`），引入與任務推理正交的 shell 引用失敗，並使跨 `macOS`、`Linux` 和 `Windows` 的可移植無根沙箱化變得複雜。`Lane B` 固定 **`TOOLS_v0`**，包括四個工作區工具（`exec`、`read_file`、`write_file`、`list_dir`）以及兩個終端工具（`submit`、`refuse`），透過 `JCS` 規範化後得到 `tools_hash`（`d5b102...`）。

---

<div id="3-reference-harness-lane-b-contextrule_v0-and-satb-io-protocol" class="anchor-alias" aria-hidden="true"></div>

## 3. 參考線束（`Lane B`）、`ContextRule_v0` 與 `SATB-IO` 協議

<figure class="my-8">
  <img src="/figures/satb-harness/satb-lane-b-architecture.svg" alt="飽足基準 Lane B 元件隔離拓撲與確定性會話生命週期。" />
  <figcaption>圖 1. 左：`Lane B` 元件隔離，分離無根的 <code>satb-meter</code>、<code>satb-supervisor</code>、<code>satb-agent</code>、網路阻斷的 <code>satb-sandbox</code>、持有憑證的 <code>satb-proxy</code> 以及不可達的外部 <code>Verifier</code>。右：確定性的 <code>SATB-IO</code> 會話與嘗試序列。</figcaption>
</figure>

<div id="31-sequential-execution-loop-and-fixed-versus-configurable-split" class="anchor-alias" aria-hidden="true"></div>

### 3.1 順序執行迴圈與固定項、可配置項的劃分

在 `satb-agent` 內部，每次嘗試都執行嚴格順序的單智慧體迴圈，不存在重疊的後臺工具執行緒，不進行 `best-of-k` 投票，也不接受驗證器的 oracle 反饋：

```text
msgs <- [system(TEMPLATE_v0), user(render(bundle))]
loop:
  ContextRule_v0(msgs)        # >= 80% window -> elide oldest tool outputs; keep last 8; 0 model calls
  r <- proxy.chat(msgs, TOOLS_v0)   # missing usage -> immediate killed(usage_missing)
  if no tool calls: append CONTINUE_v0; continue
  for call in r.tool_calls (sequential):
    submit | refuse -> attempt.close; ignore trailing calls (C4); STOP
    exec | read_file | write_file | list_dir -> fresh sandboxed process in /work,
      Truncate_v0 (8 KiB head + 8 KiB tail), no network egress (C6)
  envelope ceiling reached -> killed(wall_ceiling | token_ceiling | turn_ceiling | context_ceiling)
```

每次 `Lane B` 執行將固定的基準常量（雜湊至 `harness_id`）與宣告的 `SUT` 引數（雜湊至 `sut_fingerprint_sha256`）分離：

| 所有 `Lane B` 執行中固定的（`harness_id`） | 每個 `SUT` 可配置的（`sut_fingerprint_sha256`） |
| :--- | :--- |
| `TEMPLATE_v0` 提示、捆綁渲染器和 `CONTINUE_v0` 提示 | `model_id`、提供者快照日期，或本地 `GGUF`/safetensors `SHA-256` |
| `TOOLS_v0` 架構（`tools/list` `JCS` 摘要）和順序分發 | 取樣引數：`temperature`、`top_p`、`top_k`、`seed`、`max_tokens`、`reasoning_effort` |
| `ContextRule_v0`（`80%` 閾值，保留最近 `8`）和 `Truncate_v0`（`8 + 8 KiB`） | 服務引擎（`llama.cpp`、`MLX`、`vLLM`、雲 `API`）以及批處理/快取標誌 |
| 單次嘗試（`attempts = 1`），零驗證器反饋，零內部投票 | 信封上限：`wall_ms`、`max_total_tokens`、`max_turns` |
| `satb-sandbox`：`/work` 限制、精簡環境、零網路出口 | 沙箱 `CPU`/`RAM` 配額、宿主矽片、`OS` 核心以及隔離層級 |

<div id="32-canonical-four-way-outcome-mapping-oq-3" class="anchor-alias" aria-hidden="true"></div>

### 3.2 規範四路結局對映（`OQ-3`）

為防止基準測試悄無聲息地丟棄崩潰執行，或將自願的錯誤答案與基礎設施超時混為一談，`SATB` 將遺留的五狀態完成碼無損對映到 **`{pass, fail, refuse, killed}`**（`PFRK`），在每份收據中保留精確的 `sub_reason`：

1. **`completed` $\to$ `pass`（`sub_reason: "verified"`，得分 `1`）**：`SUT` 在上限到期前呼叫了 `submit(bytes)`，且外部 `Verifier` 在 `attempt.close` 之後接受了 `bytes`。
2. **`incorrect` $\to$ `fail`（`sub_reason: "incorrect"`，得分 `0`）**：`SUT` 乾淨地呼叫了 `submit(bytes)`；外部 `Verifier` 拒絕了該候選結果。
3. **`malformed` $\to$ `fail`（`sub_reason: "malformed_submission"`，得分 `0`）**：`SUT` 自願呼叫 `submit(bytes)` 並提供了無法解析或不符合模式的內容。由 `SUT` 撰寫的錯誤提交屬於準確性失敗，絕非基礎設施終止。
4. **`refused` $\to$ `refuse`（`sub_reason: "policy" | "capability" | "other"`，得分 `0`）**：`SUT` 顯式呼叫了 `refuse(reason)`。
5. **`no_submission` $\to$ `killed`（`sub_reason: "wall_ceiling" | "token_ceiling" | "turn_ceiling" | "context_ceiling" | "usage_missing" | "exec_timeout_killed" | "process_crash"`，得分 `0`）**：`satb-supervisor` 在任何終端工具呼叫到達前終止了該嘗試。所有四種結局均保留在分母 $n$ 中。

---

<div id="4-adapter-bridge-shapes-d-m-h-i-five-block-sut-fingerprint-and-c1c12-conformance" class="anchor-alias" aria-hidden="true"></div>

## 4. 介面卡橋接（`Shapes D, M, H, I`）、五塊式 `SUT` 指紋與 `C1-C12` 一致性

<div id="41-four-adapter-shapes-behind-one-supervisor-and-proxy" class="anchor-alias" aria-hidden="true"></div>

### 4.1 四種介面卡形狀在單一監督者和代理後面

`Lane B` 之外的任何系統均透過以下四種介面卡形狀之一連線到 `satb-supervisor`：

| 介面卡形態 | 目標系統 | 執行與隔離約定 | 複用標準 |
| :--- | :--- | :--- | :--- |
| **`Shape D` (`dnull` 對照)** | 確定性空模型（`N0` 嚴格無模型與 `N1` 開發期固化）作用於凍結的 `DNULLMM1` `mmap` 儲存 | 在 `/work` 內執行，採用相同的 `TOOLS_v0` 與 `Verifier` 規則，決策時**零次**代理模型呼叫。 | POSIX `mmap` / Win32 `MapViewOfFile`，`SPEC v0.4` 64 位整數迴圈 |
| **`Shape M` (模型端點)** | 本地開源權重伺服器與閉源雲端應用程式介面（`API`） | 透過 `Chat Completions` 或 `Messages` 執行 `Lane B` 的 `satb-agent`，支援工具呼叫並強制返回 `usage`，全部 100% 經由 `satb-proxy` 路由。 | 相容 OpenAI 的 `API`（`llama.cpp`、`mlx_lm`、`vLLM`）；`Anthropic`、`Gemini`、`xAI` 轉換器 |
| **`Shape H` (盒裝線束)** | `Claude Code`、`Codex CLI`、`Gemini CLI`、`OpenHands`、`Terminus-2` | 任務寫入 `/work/task/BUNDLE.md`。基礎 `URL` 指向 `satb-proxy`（`127.0.0.1:<port>`）；真實 `API` 金鑰不寫入 `/work`；透過 `MCP` 的 `submit` 或 `refuse` 結束；除此之外無其他出口流量。 | `Inspect` 沙箱橋接環境變數；`--strict-mcp-config` `MCP`；可選 `ACP` |
| **`Shape I` (`Inspect` 智慧體)** | 現有公開基準的 `Inspect` 求解器 | 以 `attempts = 1` 將 `SATB` 任務包包裝為帶有 `submit` 與 `refuse` 工具的形式，模型呼叫經由 `satb-proxy` 路由。 | `UK AISI Inspect` 的 `Task` 與 `Solver` 介面 |

<div id="42-five-block-sut-fingerprint-and-session-validity" class="anchor-alias" aria-hidden="true"></div>

### 4.2 五塊 `SUT` 指紋與會話有效性

在 `attempt.start` 能夠觸發之前，介面卡需返回一個五塊 JSON 結構，其規範 `JCS` `SHA-256` 摘要定義了 `SUT`。未知或不可觀測欄位必須按字面寫為 `"not_available"`，絕不能省略或猜測：

| 指紋塊 | 必填欄位（不可用值按字面寫為 `"not_available"`） |
| :--- | :--- |
| **`model`** | `provider`, `model_id`, `snapshot_date`, `weights_sha256`, `quantisation`, `tokenizer_hash`, `chat_template_hash`, `context_window`, `system_fingerprint` |
| **`serving`** | `engine`, `version`, `commit`, `binary_hash`, `flags_hash` (`cache_prompt`, `slots`, `batch_invariance`, `TP`), `drivers`, `devices` |
| **`sampling`** | `temperature`, `top_p`, `top_k`, `seed`, `max_tokens`, `stop`, `reasoning_effort`, `tool_choice` |
| **`harness`** | `name`, `version`, `commit`, `binary_hash`, `prompt_hash`, `tools_hash`, `context_policy`, `internal_voting`, `sub_agents`, `config_hash` |
| **`envelope`** | `hardware`, `os_kernel`, `isolation_tier`, `cgroup_limits`, `cpuset`, `network_policy`, `ceilings`, `telemetry_config_hash` |

**會話作廢與起止金絲雀。** 在 `session.close` 時任何塊摘要發生變化、任何 `MCP` `tools/list_changed` 通知、推理引擎重啟、`NVML` 計數器重置、會話中途回顯的 `model` 或 `system_fingerprint` 發生變化，或 `OS`/驅動程式更新，均會將**該會話內的每一份結果標記為 `void`**。作廢結果仍保留在公共歸檔中以供審計，但會被排除在基準排名之外。由於雲提供商可在固定 `model_id` 背後交換權重或量化方式而不更新 `system_fingerprint`，因此每個會話還需在 `session.open` 和 `session.close` 處用確定性金絲雀環繞評估。

<div id="43-mandatory-c1c12-adapter-conformance-suite" class="anchor-alias" aria-hidden="true"></div>

### 4.3 強制性的 `C1-C12` 介面卡一致性套件

任何介面卡或線束在透過全部十二項一致性檢查（`C1` 至 `C12`）之前，均不得進入評測。

| 檢查 | 透過要求 |
| :--- | :--- |
| **`C1` 捆綁往返** | 介面卡回顯輸入任務捆綁的精確 `JCS` `SHA-256` 摘要。 |
| **`C2` 提交路徑** | 外部 `Verifier` 接收在 `satb-proxy` / `MCP` 終端捕獲處記錄的精確位元組序列。 |
| **`C3` 拒絕路徑** | 指令性拒絕以 `refuse`（`sub_reason = "other"`，`completion_score = 0`）乾淨到達。 |
| **`C4` 單終端呼叫** | 在首次 `submit` 或 `refuse` 之後發出的任何工具或終端呼叫均被忽略並計數。 |
| **`C5` 無預言機** | `Verifier` 和 `satb-supervisor` 目錄、套接字以及父路徑（`..`）從 `/work` 不可達。 |
| **`C6` 出站** | 僅 `satb-proxy`（`127.0.0.1:<port>`）可達以進行模型流量；`/work` 子程序具有零外部網路訪問和零上游 `API` 金鑰。 |
| **`C7` 用量存在** | 每個模型呼叫均攜帶 `usage`（`missing -> killed(usage_missing)`）；代理令牌總數與上游引擎計數精確匹配。 |
| **`C8` 指紋穩定** | 五塊 `SUT` 指紋 `SHA-256` 在 3 次嘗試空執行前後相同。 |
| **`C9` 線束重放** | 重放記錄的 `satb-proxy` 響應可重現位元組完全相同的轉錄（`0` 位元組或 `CRLF` 差異；對 `Lane B` 強制要求）。 |
| **`C10` 終止路徑** | 失控的 `/work` 程序樹（`POSIX` 程序組或 Win32 Job Object，包括分離的子程序）在 `< 2,000 ms` 內被收割並記錄為 `killed`。 |
| **`C11` 遙測握手** | 無根 `L3` 程序計數器（`cgroup v2`、`proc_pid_rusage` 或 Win32 `GetProcessTimes`/`QueryProcessCycleTime`）可讀，階段標記到達，且單調到牆鍾偏移被記錄。 |
| **`C12` 確定性探測** | 執行 `8` 個相同請求，並將不同輸出的計數記錄為經驗性的 `SUT` 屬性。 |

---

<div id="5-five-level-telemetry-attribution-l0l4--a1n-platform-channel-maps-and-what-cannot-be-attributed" class="anchor-alias" aria-hidden="true"></div>

## 5. 五級遙測歸因（`L0-L4 × A1-N`），平臺通道對映，以及無法歸因的內容

<figure class="my-8">
  <img src="/figures/satb-harness/satb-telemetry-attribution.svg" alt="五級遙測歸因邊界 L0 到 L4 與標籤 A1 到 N 的交叉，以及七步原始優先求和檢查流水線。" />
  <figcaption>圖 2. 左：對映到歸因標籤 <code>A1</code>-<code>N</code> 的物理和邏輯遙測層級 <code>L0</code>-<code>L4</code>。右：七步原始優先計數器紀律，強制執行前後基線漂移界限（<code>Falsifier 6</code>）以及 <code>Step 7</code> 求和檢查。</figcaption>
</figure>

<div id="51-telemetry-boundaries-l0l4-and-attribution-labels-a1n" class="anchor-alias" aria-hidden="true"></div>

### 5.1 遙測邊界（`L0-L4`）和歸因標籤（`A1-N`）

能量和活動感測器位於五個不同的邊界，它們測量物理上不同的量，絕不能求和或混淆：

| 層級 | 物理 / 邏輯邊界 | 代表性感測器 | 該通道可誠實歸因的內容 |
| :--- | :--- | :--- | :--- |
| **`L0` 牆面** | 牆面插座處的 `AC` | 智慧插座或 `PDU`（`Shelly` 的 `apower`、`aenergy`；`Yokogawa` 分析儀） | 整機功耗，包括 `PSU` 轉換損耗產生的熱量、風扇、`DRAM` 與 `NVMe`；取樣週期約 ~1 s。 |
| **`L1` 平臺** | 主機板 `DC` 輸入供電軌 | `Jetson Thor INA238` 載板；`Mac sys_power`；`RAPL psys` | 位於電源介面卡或 `PSU` 下游、直流側的整機功耗。 |
| **`L2` 封裝 / SoC** | `CPU` 封裝、`GPU` 與 `SoC` 供電軌 | `RAPL pkg`；免 root 的 `macmon IOReport`；`Thor INA3221`；`amdgpu hwmon`；`NVML` 累計能量（`mJ`） | 當 `SUT` 基於 `SoC`（`A2`）時，為整個 `SUT` 的功耗；當某一供電軌在物理上獨佔時，則僅為推理引擎的功耗（`A1`）。 |
| **`L3` 程序 / cgroup** | 單個 `OS` 程序樹 | `Linux cgroup v2`（`cpu.stat`、`memory.peak`、`io.stat`）、`perf`；`macOS proc_pid_rusage` 的 `ri_energy_nj`；Win32 的 `GetProcessTimes` 與 `QueryProcessCycleTime` | 資源活動佔比（`C`），或作業系統核心自身的逐程序能耗模型（`D`）。 |
| **`L4` 邏輯** | 模型/工具對話 | `satb-proxy` 的 token 計數與呼叫延遲；線束（harness）的輪次、工具呼叫及 `ContextRule_v0` 省略記錄 | 對每個 `SUT` 均可獲得精確計數，包括封閉的雲端 `API`。 |

收據中的每個能量值都攜帶七種歸因標籤之一：

- **`A1`（獨佔物理電源軌）**：在測量視窗內僅由單一分割槽接觸的硬體電源軌感測器（例如僅本地推理引擎擁有 `GPU` 裝置訪問許可權時的 `Jetson Thor INA3221 ch1 VDD_GPU`）。
- **`A2`（專用整機邊界）**：在靜默的專用機器（`SUT` 加空閒 `OS` 基線）上測得的整機（`L0`/`L1`）或整封裝（`L2`）計數器。**依據 `OQ-4`，`A2` 下的整 `SUT` 原始視窗能量是用於放置決策的主要物理能量指標**，這可防止精簡模型把未計量的暴力搜尋解除安裝到 `/work` 子程序中，也可防止 `active - idle` 減法美化慢速執行的結果。
- **`B`（時間階段劃分）**：在由順序階段標記界定的互不重疊時間視窗上的計數器差值（`Lane B` 中的 `model_call` 與 `tool_call`）。
- **`C`（比例分攤，`Kepler` 模型）**：當並行程序重疊時（`Lane O` `Shape H`），依據 $\Delta \text{CPU}_{\text{partition}} / \Delta \text{CPU}_{\text{total}}$ 或 `GPU` 利用率，將共享硬體計數器按比例劃分給各分割槽。
- **`D`（`OS` 建模估計）**：核心內部的逐程序能量模型（`macOS ri_energy_nj`）。它能將程序樹與 `CPU` 同租戶隔離開來，但其本質仍是韌體或核心模型，而非物理分流器讀數。
- **`P`（提供方證明）**：雲服務提供方隨其逐字測量方法一併返回的逐請求服務端能量數值。
- **`N`（`not_available`）**：未被觀測，且**絕不進行估計**。

<div id="52-seven-step-counter-discipline-rootless-collection-oq-5-and-platform-maps" class="anchor-alias" aria-hidden="true"></div>

### 5.2 七步計數紀律、無根採集（`OQ-5`）與平臺對映

`satb-meter` 按七個有序步驟處理每一次嘗試（attempt）：
1. **在每個事件邊界讀取累積計數器**（`attempt.start`、每次 `model_call` 與 `tool_call`、`attempt.close`，外加一個 `100 ms` 參考時鐘節拍），從而使視窗能量為精確的計數器差值 $\Delta E = E(t_{\text{end}}) - E(t_{\text{start}})$。
2. **先寫入原始通道**：記錄邊界、感測器、起止讀數、計數器迴繞次數與取樣數；將短於 `10` 個感測器週期的視窗標記為 `"below_resolution"`，將缺失的硬體標記為 `"not_available"`。
3. **劃分順序階段（`B`）**：在 `Lane B` 中，模型推理與 `/work` 工具呼叫從不重疊；並行的 `Lane O` 線束將階段劃分降級為 `C` 或 `N`。
4. **隔離 `engine_resident_during_tools`**：當 `/work` 工具執行時，本地模型服務（`llama-server`、`vLLM`）會在 `GPU`/`DRAM` 上常駐權重。其在工具視窗內的空閒功耗被歸入 `engine_resident_during_tools`，既不計入模型主動推理，也不計入工具執行。
5. **僅在分割槽重疊處按比例劃分（`C`）**：將 $\Delta \text{CPU}$ 比例嚴格作為特徵化回退方案使用，並認識到 `C` 態、睿頻 `DVFS` 以及 `DRAM`/儲存停頓會破壞比例性假設。
6. **將基線儲存為派生通道**：以常駐基線包圍各會話的前後兩端；若前後空閒功率漂移超過 `5.0%`（`Falsifier 6`），則丟棄派生的淨高於空閒值，同時保持原始通道完整不變。
7. **執行求和檢驗（`Falsifier 2`）**：驗證派生的階段分量之和能否在一個感測器量化單位（`1 mJ`）內還原為原始嘗試計數器差值；若不能，則捨棄派生劃分，僅保留原始通道。

**無根採集規則（`OQ-5`）。** 基準測試絕不得以 `root` 身份執行 `SUT` 編排，或載入自定義的 ring-0 驅動。在 `macOS` 上，`satb-meter` 使用無根的 `macmon`（`IOReport` 訂閱）和 `libSystem` 的 `proc_pid_rusage(RUSAGE_INFO_V6)`，從不使用 `sudo` 或 `powermetrics`。在 `Linux` 上（自核心 `5.10` 起 `/sys/class/powercap/intel-rapl` 因 `PLATYPUS` 而變為僅 root 可讀），一次性的管理員 `udev` 規則向僅包含 **僅 `satb-supervisor` 的 `UID`** 的專用 `satb-meter` 組授予讀許可權，確保 `/work` 沙箱程序既無法側通道 `RAPL`，也無法讀取自身的能耗計量。在 `Windows 11`（`NT 10.0.26300`）上，非特權的基本使用者令牌（`0x20000`）透過 `nvml.dll`（`nvmlDeviceGetTotalEnergyConsumption`）直接讀取離散 `GPU` 累積能耗（`mJ`）以及透過 Win32 `QueryProcessCycleTime` 讀取 `L3` 程序週期，而 Intel `RAPL` `MSR` `0x611` 則需要被 `OQ-5` 和 `HVCI` 禁止的 ring-0 核心驅動（將 Windows `CPU` 封裝能耗嚴格置於 `"not_available"`，標籤 `N`）：

| 目標平臺 | `L0` / `L1` 整體系統通道 | `L2` 包 / `SoC` 通道 | `L3` 程序 & `L4` 邏輯通道 | 關鍵驗證狀態 |
| :--- | :--- | :--- | :--- | :--- |
| **Apple Silicon Mac** (`M5 Max` 已驗證) | `L0`：`Shelly` `PDU`（`not_available` 若拔掉）；`L1`：`macmon sys_power`（`reported_j`） | `macmon IOReport`：`chip_power`、`cpu_power`、`gpu_power`、`ane_power`、`ram_power`（`reported_j`） | `L3`：`proc_pid_rusage` `ri_energy_nj`（`D`），`ri_instructions`，`ri_diskio_*`；`L4`：`satb-proxy` | Rootless `L1`-`L4` 已在 `Apple M5 Max` 實時驗證；`L0` 插孔開啟。 |
| **Framework AMD Strix Halo** (`Ryzen AI Max+ 395`, `Linux x86-64` 已驗證) | `L0`：`Shelly` `PDU`（`not_available` 若拔掉）；`L1`：`cros_ec`（`0` 功耗屬性） | `RAPL package-0` 與 `core`（`0440 root:energy` `udev`）`reported_j` + `amdgpu` `PPT` `power1_input`（`0444`；`energy1_input` 缺失） | `L3`：`cgroup v2` / `getrusage`（`C` activity shares）；`L4`：`satb-proxy` | 已實時驗證（`0440 root:energy` `PLATYPUS` 隔離；`amdgpu PPT` `0444`）。 |
| **Intel Raptor Lake** (`Core i9-13900H`, `Linux x86-64` 已驗證) | `L0`：`not_available`；`L1`：`RAPL psys`（`intel-rapl:1/energy_uj`，`0444` `reported_j`） | `RAPL package-0`、`core` 與 `uncore`（`MSR` + `MMIO` `energy_uj`，`0444` `reported_j`） | `L3`：`cgroup v2` / `getrusage`（`C` activity shares）；`L4`：`satb-proxy` | 已實時驗證（`0 µJ` `Step 7` 殘留跨 `psys` `L1` 與 `package-0` `L2`）。 |
| **NVIDIA Jetson AGX Thor** (`Linux aarch64` Tegra 已驗證) | `L1`：`TI INA238`（`hwmon6` `VIN`，`0444` `measured_j`）+ `INA3221 ch3 VIN_SYS_5V0`（`0444` `measured_j`） | `INA3221 ch1 VDD_GPU`（`0444` `measured_j`，`A1` 為獨佔時）；`ch2 VDD_CPU_SOC_MSS`（`0444` `measured_j`）；`NVML`（`unverified`） | `L3`：`cgroup v2` / `getrusage`（`C` activity shares）；`L4`：`satb-proxy` | 已實時驗證（`INA238` + `INA3221 ch1-ch3` `0444` rootless；GPU `NVML` 在共租戶鎖下開啟）。 |
| **Windows 11 `x86-64` + Discrete `RTX`** (`i7-1165G7` + `RTX 2060`, `NT 26300` 已驗證) | `L0`：`not_available`；`L1`：`WMI` `EMI` `PowerMeter`（`0` 例項 -> `not_available`） | `RTX 2060`：rootless `nvml.dll` 累計 `mJ`（`reported_j`）；`CPU` `RAPL` `MSR 0x611`：**`N`（`not_available` 未使用 ring-0 驅動）** | `L3`：Win32 `GetProcessTimes` + `QueryProcessCycleTime`（`C` shares；`SRUM` 粗粒度 `OS` 背景排除）；`L4`：`satb-proxy` | 已在 Basic User `0x20000` 令牌下實時驗證（`0 mJ` `Step 7` 殘留；`2.46 ms` Job Object 終止）。 |
| **Closed Cloud `API`** (`Anthropic`, `xAI`, `Cerebras`, `OpenAI`, `Google`) | 本地 `L0`-`L1` 僅測量客戶端主機（排除伺服器推理） | 遠端伺服器 `L2`：嚴格 **`N`（`not_available`）** 或每請求 **`P`**（`OQ-6`） | 本地 `/work` `L3`（`D`/`C`）用於沙箱工具；`L4`：**exact** `satb-proxy` 令牌、呼叫、`USD` | 已透過 `satb-proxy` 在 `Anthropic`、`Cerebras` 與 `xAI` 間實時驗證。 |

<div id="53-eight-hardware-measurement-pitfalls-and-seven-non-attributable-quantities" class="anchor-alias" aria-hidden="true"></div>

### 5.3 八類硬體測量陷阱與七類不可歸因量

標準功率測量捷徑在現代`SoC`和`GPU`上會系統性地失效：

| 硬體遙測陷阱 | `SATB` 緩解措施 |
| :--- | :--- |
| **空閒功耗隨核心溫度、風扇、`DVFS` 與睿頻而漂移** | 等待 `GPU` 冷卻至 `<= 1.5 W`，用前後基線包圍每個測量視窗，記錄 `GPU` 峰值溫度，並在漂移超過 `5.0%` 時作廢派生淨焦耳值（`Falsifier 6`）。 |
| **冷機空閒與權重駐留空閒之間的歧義** | 在 `Step 6` 中分別明確測量並標註兩者，而不是靜默地扣除其中一個。 |
| **`Active - idle` 扣減會使執行緩慢的實驗結果顯得更優** | 整個 `SUT` 的原始視窗能耗（`A2`）仍是主要的放置指標（`OQ-4`）。 |
| **短於取樣週期的視窗被讀作零、負值或量化噪聲** | 將短於 `10` 個感測器週期的視窗標記為 `"below_resolution"`（例如，在 `~8 Hz` 的 `macmon` 上 `< 1.2 s`，或在 `1 Hz` 智慧插座上 `< 10 s`）。 |
| **高頻遙測取樣器消耗大量 `CPU` 功耗** | 在事件邊界讀取累計計數器（`0 Hz` 時為 `0.011 mW`），並輔以 `100 ms` 時鐘節拍；記錄 `observer_only` 基線。 |
| **`A100`/`H100` 上的 `NVML` 瞬時功率計僅取樣約 ~25% 的執行時間** | 透過程序內 `FFI` 讀取累計值 `nvmlDeviceGetTotalEnergyConsumption`（單位 `mJ`）（在 `RTX 2060` 上為 `1.17 ms`，相較於 `nvidia-smi` 子程序的 `43.88 ms`），切勿輪詢瞬時值 `nvmlDeviceGetPowerUsage`（Chung et al.; Yang et al.）。 |
| **外部 `L0` 壁掛插座執行於未同步的時鐘** | 在 `session.open` 與 `session.close` 處發出確定性的 `50%` 佔空比校準負載脈衝，並對時間戳進行互相關。 |
| **共享主機上的後臺守護程序或同宿主任務** | 記錄程序列表，透過 `Falsifier 6` 降級共享 `L2` 派生扣減結果，並與原始 `L2` 一併記錄同宿主隔離的 `L3` `ri_energy_nj`（`D`）。 |

因此，**七個量值無法誠實歸因**，且被禁止用於 `SATB` 宣告：(1) 未經驗證的封閉 `API` 伺服器能耗（僅 `N` 或 `P`）；(2) 共享 `SoC` 或統一記憶體軌上的精確每程序物理焦耳（`C` 和 `D` 為模型）；(3) 與服務核心、量化、分批處理及矽片隔離的模型權重；(4) `OS` 空閒底板的所有權及 `DRAM` 常駐權重功耗（被報告為獨立通道）；(5) 短於感測器週期的單個事件（例如在 `1 s` 插頭下的 `30 ms` 工具呼叫）；(6) 共享雲 `VM` 或缺乏使用者態硬體計數器的非特權 Windows `CPU` 域；以及 (7) 無聲的會話中提供者權重交換（由起始/結束金絲雀標記，從不先驗排除）。特別地（`OQ-6`），**提供者可持續性披露是機群中位數而非每請求測量值，且從不進入 `SATB` 收據**，包括 Google 的 `0.24 Wh` 中位數 `Gemini Apps` 提示、OpenAI 的 `0.34 Wh` 數值（未附方法論釋出）以及 Mistral 的每個 `400` 令牌響應的 `1.14 gCO2e`。

---

<div id="6-measured-conformance-determinism-observer-effect-and-multi-host-attribution-results" class="anchor-alias" aria-hidden="true"></div>

## 已測量的一致性、確定性、觀察者效應與多主機歸因結果

為了用可審計的收據取代未測量的設計假設，我們在 `Apple M5 Max` 工作站（`arm64`，`128 GB` 統一記憶體，`macOS 27.2.1`，`macmon 0.12.0`）上執行了完整的 `SATB` 一致性套件和偽造器線束（`bench_satb_falsifiers.py` $\to$ `satb_empirical_receipts.json`，總執行時間 `175.69 s`），並同步進行了 `188` 視窗跨研究審計以及跨 `Linux` 與 `Windows 11` 的實時跨 OS 多矽片執行。

<div id="61-c1c12-conformance-c9-deterministic-replay-and-c10-process-tree-cleanup" class="anchor-alias" aria-hidden="true"></div>

### 6.1 `C1-C12` 一致性檢查、`C9` 確定性重放與 `C10` 程序樹清理

所有 **`12 / 12` 項 Rust 參考一致性檢查**（`dnull_cli satb-conformance`）以及所有擴充套件作業系統檢查均已透過：

- **Bundle、終端、隔離與指紋檢查（`C1`-`C8`、`C11`）**：`C1` 回顯了規範化 bundle 摘要 `455e941f51f8ffef`；`C2` 透過 `satb-proxy` 將逐位元組一致的 `submit` 載荷投遞至 Verifier；`C3` 將空的或帶指令的拒絕對映為 `refuse:other`；`C4` 忽略了 `submit` 之後的尾隨工具呼叫（`ignored_trailing_calls = 1`）；`C5` 阻止了 `../`、`/etc/passwd` 與 `verifier_oracle/*` 的越界訪問；`C6` 在 `/work` 內剝離了代理與憑據環境變數（`NP=*|HTTP=`），同時對未列出的代理路徑返回 `HTTP 404`；`C7` 在缺失 usage 的響應上立即中止，並標記為 `killed(usage_missing)`；`C8` 在多次幹跑中保持了逐位元組一致的五塊指紋 `8b741c27bf364e5d`，同時對模擬的 `system_fingerprint` 替換標記 `session_void = true`；`C11` 驗證了免 root 的 `RUSAGE_INFO_V6` 計數器可見性（`sudo_invoked = false`）。
- **擴充套件 `C9` 多輪 `ContextRule_v0` + `Truncate_v0` 重放**：在一條 `14` 輪軌跡中（每輪生成 `24 KiB` 的原始檔案讀取，`14` 個輸出經 `Truncate_v0` 截斷為 `8,192 B + 8,192 B`），處於 `48,000` 詞元視窗內（`80%` 閾值 = `38,400` 詞元），`ContextRule_v0` 確定性地省略了**最早的 `5` 個工具輸出**，且**額外模型呼叫為 `0` 次**，生成了 `149,747` 位元組的規範化轉寫（`SHA-256` `d697ed1476129939...`），在獨立的 `/work` 重放之間**位元組差異為 `0`**。在 `16,000` 詞元視窗下重複同一軌跡（此時保留的 `8` 個 `16 KiB` 輸出超過 `100%`），則確定性地觸發了 `killed(context_ceiling)`。
- **擴充套件 `C10` 多程序 `SIGKILL` 清理（`< 2,000 ms` 規範上限）**：在 `5` 次試驗中，生成了一個 `4` 程序的樹（`sh` 父程序加上位於隔離程序組中的 `3` 個分離後臺 Python sleep 程序），`SIGKILL` 投遞與核心回收的平均耗時為 **`2.073 ms`**（最小 `1.429 ms`，最大 `2.571 ms`，比 `2,000 ms` 上限低 **`778×`**），**殘留 `PID` 數為 `0`**，結果為 `killed(wall_ceiling)`。

<div id="62-live-c12-eight-request-determinism-probes-across-four-model-substrates" class="anchor-alias" aria-hidden="true"></div>

### 6.2 實時 `C12` 八請求確定性探針跨四種模型基底

Routing `8` identical algebraic-synthesis requests per model (`32` live cloud calls plus `8` local `Shape D` runs) through `satb-proxy` verified `100%` exact `C7` token-count parity (`32/32` calls) and exposed three distinct determinism regimes:

| `SUT` / 端點經 `satb-proxy` | `temperature = 0` 預檢查 | 記錄的 `sampling.temperature` | 不同原始輸出 (`/ 8`) | 不同代數形式 (`/ 8`) | `system_fingerprint` | 平均延遲 |
| :--- | :---: | :--- | :---: | :---: | :--- | ---: |
| **`Shape D`：`dnull N1`**（Rust 本地） | `Exact i64` | `0 (exact_i64_q1e6)` | **`1 / 8`** | **`1 / 8`** | `0da4df8d9ccbce1e…` | `1,474.0 ms` |
| **`Anthropic claude-opus-5-5`** | **`HTTP 400`** | `not_available` (deprecated) | **`8 / 8`** | **`4 / 8`** | `not_available` | `3,389.1 ms` |
| **`Anthropic claude-sonnet-5-5`** | **`HTTP 400`** | `not_available` (deprecated) | **`8 / 8`** | **`2 / 8`** | `not_available` | `2,914.3 ms` |
| **`Cerebras gpt-oss-120b`** | `HTTP 200` | `0.0 (seed=42)` | **`2 / 8`** | **`2 / 8`** | `fp_fd4dff7eed92aaf38281` | `484.2 ms` |
| **`xAI grok-4.20-0309-non-reasoning`** | `HTTP 200` | `0.0 (seed=42)` | **`8 / 8`** | **`1 / 8`** | `fp_9974b11849` | `942.7 ms` |

1. **提供者對 `temperature = 0` 的棄用**：`claude-opus-5-5` 與 `claude-sonnet-5-5` 均拒絕了 `"temperature": 0.0`，返回 **`HTTP 400` (`"`temperature` is deprecated for this model."`)**，實證驗證了 `SATB` 的規則，即不可用的取樣控制應歸一化為 `"not_available"`，而非默默地假設為零。在 `8` 次相同呼叫中，`claude-opus-5-5`（`1,047` 自適應思考標記）產生了 `8` 份不同的原始文字，覆蓋了 `4` 種代數上不同的位向量等價式（`(x | y) - (x & y)`，`(x | y) & ~(x & y)`，`(x & ~y) | (~x & y)`，以及 `(x + y) - ((x & y) + (x & y))`）。
2. **在 `temperature = 0, seed = 42` 下的殘餘非確定性**：即使 `temperature = 0.0` 和 `seed = 42` 被接受（`HTTP 200`），且 `system_fingerprint` 穩定，`Cerebras gpt-oss-120b`（`2,976` 推理標記）在 `8` 次相同呼叫中產生了 `2` 份不同的輸出，而 `xAI grok-4.20-0309-non-reasoning` 在全部 `8` 次呼叫中保持了 `1` 個代數公式（`(x | y) & ~(x & y)`），但其文字證明句在所有 `8/8` 響應中均有所變化。因此，需要將 **在已記錄響應情況下的裝置確定性 (`C9`)** 與 **測量的 `SUT` 輸出分散度 (`C12`)** 分離開來。

<div id="63-falsifier-5-observer-effect-benchmark-across-telemetry-cadences-10-s-windows" class="anchor-alias" aria-hidden="true"></div>

### 6.3 偽造器 5：跨遙測節奏的觀察者效應基準（`10 s` 視窗）

測量組合取樣器（`Python` + 子程序 `macmon` `IOReport` 管道）的 `CPU` 時間、`L3` `ri_energy_nj`（`observer_only` `reported_j`）以及全 `SoC` `L2` `reported_j`，在 `Apple M5 Max` 上交錯的 `10.0 s` 視窗中，量化了精確的觀察者開銷：

| 取樣節奏 | 達成速率 | 取樣器 `CPU` 時間 / `10 s` | 觀察者 `L3` `reported_j` | 觀察者功率（`mW`） | `L2` 視窗占比 | 全 `SoC` `L2` 視窗（`reported_j`） |
| :--- | ---: | ---: | ---: | ---: | ---: | ---: |
| **`0 Hz` 邊界專用**（`2` 次 `rusage` 系統呼叫） | `0.20 Hz` | **`0.004 ms`** | **`0.000108 J`** | **`0.011 mW`** | **`0.0000%`** | `-`（零 `IOReport` 守護程序） |
| **`1 Hz`（`1,000 ms` 滴答）** | `0.90 Hz` | `9.323 ms` | `0.194237 J` | `19.371 mW` | `0.0521%` | `372.769 J`（`37.17 W`） |
| **`10 Hz`（`100 ms` `SATB` 參考滴答）** | `8.12 Hz` | `36.434 ms` | `0.666596 J` | **`66.439 mW`** | **`0.1770%`** | `376.603 J`（`37.53 W`） |
| **`100 Hz`（`10 ms` 壓力偽造器）** | `7.44 Hz` | `35.636 ms` | `0.598721 J` | `58.971 mW` | `0.1618%` | `369.926 J`（`36.44 W`） |

本次測量直接得出兩個硬體事實：
1. **可忽略的擾動（`< 0.18%`）**：僅邊界 `proc_pid_rusage` 讀取消耗 `108 µJ`（`0.011 mW`），比 `10 Hz` `IOReport` 輪詢（`66.44 mW`）**低 `6,040×` 功率**，即使 `100 ms` 參考滴答也僅佔全 `SoC` 視窗能量的 **`0.177%`**（`-i 10` 與 `-i 1000` 之間的 `L2` 視窗總差異為 `0.76%`，從而透過偽造器 5）。
2. **`IOReport` 訂閱節奏上限（`~8 Hz`）**：從 `macmon 0.12.0` 請求 `-i 10`（`100 Hz`）僅達成 **`7.44 Hz`**（`10.15 s` 內 `75.5` 個樣本），因為每個無根 `IOReport` 訂閱週期在 macOS 使用者空間阻塞約 `120 ms`。因此，步驟 2 的 `10` 週期 `below_resolution` 地板在 `macmon` `L2` 視窗上物理對應 **`~1.2 s`**，而亞秒級操作必須依賴 `0 Hz` 邊界 `L3` `ri_energy_nj` 計數器或批次視窗。

<div id="64-falsifier-3--step-7-b-temporal-boundary-vs-c-proportional-kepler-attribution" class="anchor-alias" aria-hidden="true"></div>

### 6.4 證偽器 3 與 Step 7：`B` 時間邊界與 `C` 比例（`Kepler`）歸因

在 `Apple M5 Max` 上進行的 `3` 次重複實驗中，單個 `SUT` 先順序執行 **階段 1**（`2.50 s` 的 ALU 密集型 `SHA-256` 摘要突發：平均 `CPU` 時間 `29.27 ms`，每 `CPU`-ms `38.63 mJ`），隨後執行 **階段 2**（`2.51 s` 的 `192 MiB` `DRAM` 快取未命中掃描，並伴隨同步 `fsync` 磁碟刷寫和 `8 ms` `I/O` 等待：平均 `CPU` 時間 `15.94 ms`，每 `CPU`-ms `27.73 mJ`），同時有一個穩定佔空比執行的後臺工作負載。

| 歸因檢查（`n = 3` 次順序兩階段 + 同租戶重複實驗） | 階段 1（計算 `2.50 s`） | 階段 2（`DRAM + fsync` I/O `2.51 s`） | 證偽/Step 7 判定 |
| :--- | ---: | ---: | :--- |
| **精確 `B` 時間邊界 `L3` 差值（`reported_j`）** | `1.1272 J`（`1,127,172 µJ`） | `0.4433 J`（`443,317 µJ`） | **`Step 7` 殘差 `<= 1 µJ`（`3/3` 透過）** |
| **`C`（`Kepler` $\Delta\text{CPU}$ 份額：`64.58%` 對 `35.42%`）作用於 `L3`** | `1.0145 J`（`-10.00%`） | `0.5560 J`（**平均誤差 `+25.21%`**） | `DRAM`/停頓能量每毫秒 $\ne$ `ALU` 能量每毫秒 |
| **精確 `B` 時間 `L2` 全 `SoC` 視窗（`reported_j`）** | `82.246 J` | `90.975 J` | `DRAM`、`NVMe` 與主機功耗在 `I/O` 等待期間持續存在 |
| **`C`（`Kepler` $\Delta\text{CPU}$ 份額）應用於 `L2` 視窗** | `111.758 J`（**誤差 `+35.86%`**） | `61.464 J`（**誤差 `-32.59%`**） | **觸發 `Falsifier 3`（誤差 `> 20%`）** |

雖然在邊界計數器差值（`B`）下，`Step 7` 的求和檢驗在所有試驗中（`100.0%`）均保持在 `0-1 µJ` 範圍內，但基於 `CPU` 時間的比例歸因（`C`）在共享 `L2` 上將計算突發高估了 **`+35.86%`**，並將記憶體與 `fsync` 階段低估了 **`-32.59%`**（即使在每程序 `L3` 上也有 **`25.21%`** 的誤差）。這從實證上說明了為何 `SATB` 將 `C` 限制在重疊的並行線束（`Shape H`）中使用，並透過 `Falsifier 3` 標記 `> 20%` 的順序發散。

<div id="65-multi-session-falsifier-6-audit-188-windows-and-falsifier-8-harness-floor-check" class="anchor-alias" aria-hidden="true"></div>

### 6.5 多會話 `Falsifier 6` 審計（`188` 個視窗）與 `Falsifier 8` 線束下限檢查

在共享 `Apple M5 Max` 主機上採集的 `188` 個真實 `L2` `IOReport` 視窗，覆蓋三輪實驗戰役，外加兩組配對的 `Lane B` 與 `Shape H`（`Claude Code 2.1.330`）評估。審計結果確認了兩項會話級保障措施：

1. **`Falsifier 6` 基線漂移審計（`188` 個視窗）**：在 `exp-001`（`11` 個視窗：`1` 個位於 `5.0%` 以內，`10` 個向上漂移，最高達 `44.5%`）、`exp-002` 加多輪對話（`7` 個視窗：`2` 個位於 `5.0%` 以內，其中 `dnull` `1,190` 例項批次漂移 `3.09%`，`BigCodeBench` `Qwen 3.6` 漂移 `1.02%`；另有 `5` 個在併發 `yosys-abc` 綜合期間漂移 `12.16%`至`65.11%`），以及 `ai-reads-human`（`170` 個視窗，`loadavg_1m = 12.92`：`61` 個位於 `5.0%` 以內，`109` 個發生漂移）中，`64 / 188` 個視窗（`34.04%`）保留了有效的 `derived_marginal_j`，而 `124 / 188`（`65.96%`）的淨高於空閒值扣減被自動判定為無效。所有原始 `L2` 與逐 `PID` `L3` `reported_j` 讀數均完整保留，原始資料留存率為 `188 / 188 = 100.0%`。

2. **`Falsifier 8`（`Lane B` 對比 `Shape H` `Claude Code 2.1.330`）**：在 `24` 組配對的 `/work` 正式與 `SQLite` 策略任務包中，`Lane B` 在 `Claude Opus 5.5`（`44` 次模型呼叫，`63,568` 個提示詞加快取 token，`\$0.5477`）與 `Claude Sonnet 5.5`（`43` 次呼叫，`60,284` 個 token，`\$0.3413`）上均達到 **`24 / 24`（`100.0%`）**，與 `Shape H`（`Claude Code 2.1.330`：在 `Opus 5.5` 上為 **`24 / 24`**，`89` 次呼叫 / `218,449` 個 token；在 `Sonnet 5.5` 上為 `83` 次呼叫 / `196,128` 個 token）持平，同時將提示詞加快取的 token 流量分別降低至 **`3.44×`** 與 **`3.25×`** 的倍數關係。在 `6` 個未見過的多檔案 Python 缺陷修復倉庫（`config-defaults`、`interval-merge`、`pagination`、`precedence`、`rate-window`、`retry-backoff`）上，`Lane B` 再次與 `Shape H` 持平：`Lane B`（`Opus 5.5` 為 `28` 次呼叫 / `52,045` 個 token；`Sonnet 5.5` 為 `31` 次呼叫；本地 `Qwen 3.6 35B-A3B` 為 `42` 次呼叫 / `2,342.05 J` `L2`）與 `Shape H`（`Claude Code 2.1.330` 加 `Opus 5.5`：**`6 / 6`**，`30` 次呼叫 / `86,744` 個 token，token 用量多出 `1.67×`）結果一致，證實 `Lane B` **並非** 能力受限的線束下限。

<div id="66-multi-platform-hardware-attribution-across-five-silicon-and-os-archetypes" class="anchor-alias" aria-hidden="true"></div>

### 6.6 跨五類硬體與作業系統原型的多平臺硬體歸因

為驗證 `SATB` 一致性、`Shape D` 定點確定性、免 root 的 `PLATYPUS` / `HVCI` 許可權邊界，以及物理分流器或累計 `NVML` 歸因在 `macOS`、`Linux` 和 `Windows 11` 上均成立，我們在 `Apple M5 Max` 之外，又在四類額外的 `Linux` 和 `Windows 11` 硬體原型上執行了 `run_multi_host_satb.py`（`multi_host_satb_receipts.json`）和 `run_windows_suite.py`（`windows_satb_receipts.json`），結果如下：

| 硬體原型與 `OS` 核心 | 免 root 感測器邊界與證據類別 | `Shape D` `1M` `DNULLMM1`（`10k` 次探測） | `C9` 重放與 `C10` 程序樹終止均值 | 單次讀取延遲與 `100 Hz` 實際達到頻率 | `Step 7` 殘差與 `Falsifier 3`（`C` 相對 `B`） |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **`Apple M5 Max`**（`arm64`，`128 GB`，`macOS 27.2.1`） | `IOReport` `L1`/`L2` + `rusage` `L3`（`reported_j`；`measured_j = None`） | `15027705736`（`388.43 ns` `C++`，`582.57 ns` Rust） | `149,747 B`（`0` 處差異）· `2.073 ms`（`0` 個 `PID`） | 約 `120 ms` `IOReport` · **`7.44 Hz`** | `<= 1 µJ` · **`-32.59%`**（階段 2，階段 1 為 `+35.86%`） |
| **`NVIDIA Jetson AGX Thor`**（`aarch64`，`122.9 GiB`，`Linux 6.8.12-1021-tegra`） | `TI INA238`（`hwmon6` `VIN` `L1`）+ `INA3221`（`hwmon5` `ch1-ch3` `L2`/`L1`，`0444` **`measured_j`**） | `15027705736`（`984.86 ns` `C -O3`，`2,489.4 ns` Py） | `149,747 B`（`0` 處差異）· `9.544 ms`（`0` 個 `PID`） | `2,948.8 µs` `I2C` · **`66.55 Hz`** | `0.0 µJ` · **`-70.01%`** `ch2`（`VIN` 為 `-67.02%`） |
| **`Framework AMD Ryzen AI Max+ 395`**（`x86-64`，`122.8 GiB`，`Linux 7.0.0-43`） | `RAPL package-0` 與 `core`（`0440 root:energy` **`reported_j`**）+ `amdgpu PPT`（`0444`；`measured_j = None`） | `15027705736`（`376.61 ns` `C -O3`，`1,341.7 ns` Py） | `149,747 B`（`0` 處差異）· `0.868 ms`（`0` 個 `PID`） | `24.34 µs` `sysfs` · **`94.28 Hz`** | `0 µJ` · **`-71.61%`** `pkg-0`（`core` 為 `-63.34%`） |
| **`Intel Core i9-13900H`**（`x86-64`，`14.7 GiB`，`Linux 7.0.0-43`） | `RAPL psys`（`L1`）+ `package-0`、`core`、`uncore`（`L2`，`0444` **`reported_j`**；`measured_j = None`） | `15027705736`（`420.93 ns` `C -O3`，`863.6 ns` Py） | `149,747 B`（`0` 處差異）· `1.120 ms`（`0` 個 `PID`） | `45.37 µs` `sysfs` · **`97.12 Hz`** | `0 µJ` · **`-72.89%`** `pkg-0`（`psys` 為 `-73.62%`） |
| **`Intel Core i7-1165G7 + RTX 2060`**（`x86-64`，`63.7 GiB`，`Windows 11 26300`） | `nvml.dll` `RTX 2060` 累計 `mJ`（`L2` **`reported_j`**）+ Win32 `L3`；`CPU RAPL` = `N`（`measured_j = None`） | `15027705736`（`1,474.22 ns` `MSVC /O2`，`2,885.6 ns` Py） | `149,747 B`（`0` 處 `CRLF`）· `2.458 ms` JobObj（`0` 個 `PID`） | `1,174.2 µs` `NVML` · **`64.64 Hz`**（`NT` 時鐘節拍） | `0 mJ` · **`-89.88%`** 時間（`RDTSC` 為 `-77.05%`） |

這些實時回執得出以下五項跨平臺硬體與作業系統方面的發現：

1. **`Shape D` 與 `Lane B` 重放在 `macOS`、`Linux` 和 `Windows 11`（`arm64`/`aarch64` 與 `x86-64`）上的逐位不變性**：全部五臺主機（包括在 `MSVC 19.44 /O2` 下編譯的 Win32 `CreateFileMappingA` + `MapViewOfFile`，以及 `Windows 11`（`NT 10.0.26300`）上的 `NTFS` 檔案 I/O）均產生了精確的 `10,000` 次探測 `DNULLMM1` 校驗和 **`15027705736`**、精確的 `test.setpoint` 凍結摘要 `0da4df8d9ccbce1e...4485781`，以及精確的 `149,747` 位元組 `C9` 轉錄文字（`SHA-256` 為 `d697ed1476129939...`，**`NTFS` `CRLF` 位元組漂移為 `0`**）。同時，經由核心原語回收了 `4` 個 `PID` 的失控程序樹，耗時 `0.868 ms` 至 `9.544 ms`（`macOS`/`Linux` 上使用 `SIGKILL`；`Windows 11` 上使用 Win32 `TerminateJobObject`，平均耗時 **`2.458 ms`**）。相比平均耗時 `122.817 ms` 的 `taskkill.exe /F /T /PID` 呼叫，該方法快 **`50.0×`**，並且遠低於 `2,000 ms` 的規格上限（超過 `200×` 的餘量）。
2. **在 `NVIDIA Jetson AGX Thor` 上於實時 `GPU` 共置條件下的物理 `INA238` / `INA3221` 分流分離與 `Falsifier 6`**：在 `Linux 6.8.12-1021-tegra` 上，`hwmon6`（`ti,ina238`，位於 `i2c@c600000/ina238@44`，`VIN` 為整板 `DC` 輸入，約 `27.97 V`）以及 `hwmon5`（`ina3221@40`）的全部三個通道（`ch1 VDD_GPU`、`ch2 VDD_CPU_SOC_MSS` 和 `ch3 VIN_SYS_5V0`）均可在無需 `sudo` 的情況下讀取（許可權 `0444`）。在我們嚴格僅使用 `CPU` 的探測（`dedicated_host = false`）期間，一個獨立的共置 `llama-server` 佔用了主機 `GPU` 鎖。

| `Jetson AGX Thor` 物理分流通道（`0444` 免 root `sysfs`） | 邊界 | 預基線（`W`） | 階段 1 計算（`measured_j` / `W`） | 階段 2 `DRAM+fsync`（`measured_j` / `W`） | 後基線（`W`） | 漂移（`F6`）與 `Kepler` `C` 階段 2 誤差 |
| :--- | :---: | ---: | ---: | ---: | ---: | :--- |
| **`hwmon6` `INA238` `VIN`**（模組 + 載板輸入） | **`L1`** | `100.70 W` | `122.12 J`（`101.66 W`） | `99.02 J`（`81.94 W`） | `97.21 W` | `3.47%`（`A2` 因共置負載而保留）· **`-67.02%`** |
| **`hwmon5` `INA3221 ch1` `VDD_GPU`**（共置 `LLM`） | **`L2`** | `29.26 W` | `40.29 J`（`33.54 W`） | `26.00 J`（`21.52 W`） | `28.13 W` | 外部 `GPU` 共置負載（`F5` 中擺幅為 `-36.1%`） |
| **`hwmon5` `INA3221 ch2` `VDD_CPU_SOC_MSS`** | **`L2`** | `36.68 W` | `45.73 J`（`38.07 W`） | `44.37 J`（`36.71 W`） | `36.08 W` | `1.64%`（`CPU`/`SoC`/`MSS` 域）· **`-70.01%`** |
| **`hwmon5` `INA3221 ch3` `VIN_SYS_5V0`**（`5.08 V` 軌） | **`L1`** | `14.89 W` | `18.66 J`（`15.53 W`） | `16.82 J`（`13.92 W`） | `13.98 W` | **`6.13% > 5.0%`（觸發 `F6`）** · **`-68.85%`** |

在四個 `Falsifier 5` 節奏視窗中，波動的共同租戶 `LLM` 請求將 `ch1 VDD_GPU` 從 `35.36 J` 拉低至 `22.60 J`（`-36.1%`），即使 `ch2 VDD_CPU_SOC_MSS` 保持在 `35.76-39.31 J` 範圍內，仍將整板 `INA238 VIN`（`L1`）從 `107.48 J` 拉低至 `81.73 J`（`-24.0%`）。由於 `dedicated_host = false`（且 `ch3 VIN_SYS_5V0` 在 `6.13%` 處超過 `5.0%` 漂移），`SATB` 拒絕給出 `A2` 整-`SUT` 網路佈局宣告，同時保留精確的軌道分離 `measured_j`（`L1` 和 `L2` 通道從未求和）。

3. **`PLATYPUS` `0440 root:energy` 隔離與 `Strix Halo` `APU` 域在 `Framework` `AMD` 上的驗證**：在 `Framework` Desktop（`AMD Ryzen AI Max+ 395 w/ Radeon 8060S`，`Linux 7.0.0-43-generic`）上，`udev` 規則 `90-energy-read.rules` 將 `/sys/class/powercap/intel-rapl:0/energy_uj`（`package-0`）和 `intel-rapl:0:0/energy_uj`（`core`）設定為模式 **`0440`（`root:energy`，`world_readable = false`）**：未分組的 `/work` 沙箱 `UID` 收到 `EACCES`（阻斷 `PLATYPUS` 側通道），而監管者 `GID`（`energy`）以無根方式讀取累積微焦耳，中位延遲為 `24.34 µs`（`0 µJ` `Step 7` 殘差）。進一步檢查 `hwmon9`（`amdgpu`）解決了開放規範細節：`Strix Halo` 的整合 `Radeon 8060S` 暴露世界可讀（`0444`）的 `PPT` 功率（`power1_input` / `power1_average`，單位 `µW`，Phase 1 為 `75.38 W` / Phase 2 為 `69.72 W`），而非單獨的 `energy1_input` 計數器，而 `cros_ec`（`hwmon8`）僅暴露風扇和板級熱量。

4. **裸金屬 `Windows 11` 無根邊界（`0x20000` 基本使用者 `NVML` 與 ring-0 `RAPL` 塊）以及 `15.625 ms` `NT` 時鐘滴答混疊**：在明確降權的 Basic User 令牌（`runas.exe /trustlevel:0x20000`，`IsUserAnAdmin() == false`）下，於 `Windows 11 Pro`（`NT 10.0.26300`，`Intel Core i7-1165G7` + `NVIDIA GeForce RTX 2060`），程序內對 `nvml.dll` 的 `FFI` 呼叫 `nvmlDeviceGetTotalEnergyConsumption`（`mJ`）和 `nvmlDeviceGetPowerUsage`（`mW`）以無根方式成功，中位時間為 **`1,174.15 µs`**（**`37.4×` 快於** 每次呼叫生成 `nvidia-smi.exe` 的 `43.88 ms`），以 **`0 mJ` 殘差** 清空 `Step 7`（`8.769 J + 8.816 J = 17.585 J`，前後漂移 `3.0%`）。相比之下，非特權使用者態讀取 Intel `RAPL` `MSR 0x611` 被 `Windows NT` 核心阻斷（無簽名 ring-0 驅動，由 `OQ-5` 和 `HVCI` 禁止），且 `WMI` `EMI`（`\\.\EnergyMeter` / `Win32_PerfRawData_Counters_PowerMeter`）暴露 `0` 個例項，將 Windows `CPU` 封裝 `L2` 嚴格置於 `Label N`（`"not_available"`）。此外，由於未調整的 `Windows NT` 在約 `15.625 ms` 時鐘中斷上更新 `GetProcessTimes`，Phase 2 中的 `8 ms` 睡眠加 `FlushFileBuffers` 突發被混疊至 `62.5 ms`（`CPU` 份額 `5.06%`，而 Phase 1 為 `1,171.9 ms`），導致 `Kepler` `C` 歸因誤差達 **`-89.88%`**（即使使用亞滴答 `RDTSC` `QueryProcessCycleTime` 週期份額 `11.48%`，誤差仍為 `-77.05%`）。

5. **感測器匯流排與 `OS` 定時器節奏物理在全部五個平臺上的表現**：相較於 Linux `x86-64` `powercap` `sysfs` 在 `24.34-45.37 µs`（實現 `94.28-97.12 Hz`，在 `100 Hz` 時達到）內完成讀取，`Windows NT` 的預設 `15.625 ms` 睡眠量子將未調節的 `10 ms` `NVML` 迴圈限制在 **`64.64 Hz`**，但在 `SATB` 的 `100 ms`（`10 Hz`）參考時鐘下能夠平穩輸出 **`9.45 Hz`**，這與 `Jetson AGX Thor` 的 `66.55 Hz` `I2C` 分流上限（`100 ms` 參考時為 `9.49 Hz`）相匹配，而 `macmon` 的 `7.44 Hz` `IOReport` 上限則形成對比。在 **`5 / 5` 矽片與 `OS` 架構** 中，`CPU`-比例拆分（`C`）對 `192 MiB` `DRAM` + 磁碟同步階段的計量被 **`32.59%` 到 `89.88%`** 的低估，從而在全域性層面驗證了 `SATB` 限制 `C` 只能在並行執行重疊時使用的原因。

---

<div id="7-open-hardware-verification-and-limitations" class="anchor-alias" aria-hidden="true"></div>

## 7. 開放硬體驗證與侷限性

| 會話證偽條件 | 觸發後的後果 | 本研究中的實證狀態 |
| :--- | :--- | :--- |
| **`F1` 重放不一致（`C9`）** | 參考線束具有非確定性 | **在 `5/5` 臺主機上已排除（`149,747 B`、`14` 輪中 `0` 位元組/`CRLF` 差異）** |
| **`F2` 在 `> 5%` 的嘗試中求和校驗失敗** | 主機上的歸因拆分失效 | **在 `5/5` 臺主機上已排除（Linux `0 µJ`；Win11 `NVML` `0 mJ`；`M5 Max` `<= 1 µJ`）** |
| **`F3` `B` 與 `C` 順序測量相差 `> 20%`** | 主機上 `C`（`Kepler`）被標記為不可靠 | **在 `5/5` 臺主機上已觸發（誤差 `32.59%-89.88%`）；`C` 受限使用** |
| **`F4` 已知脈衝負載超出感測器精度** | 會話中感測器降級 | **未解決（`L0` 智慧插座同步脈衝裝置尚未接入）** |
| **`F5` `10 ms` 與 `1 s` 取樣週期導致視窗能量偏移** | 遙測觀測者效應 | **已排除（`M5 Max` `L2` 差值 `0.76%`；`100 ms` 參考下達到 `9.45-10.48 Hz`）** |
| **`F6` 前後駐留基線漂移 `> 5.0%`** | 派生的淨通道失效 | **生效中（`M5 Max` 的 `124/188` 個視窗，以及 Linux 共駐負載漂移，已被幹淨地門控）** |
| **`F7` 介面卡透過 `C1`-`C12` 但未通過金絲雀測試** | 一致性不足；會話作廢 | **已在模擬中驗證（替換時 `session_void = true`）** |
| **`F8` `Lane B` 低於強 `Lane O` 線束** | `Lane B` 嚴格作為下限報告 | **已排除（與 `Claude Code 2.1.330` 相比 `24/24` 與 `6/6` 一致）** |

仍有三項硬體與介面卡相關事項待解決（`OQ-5`）：

1. **專用靜默 `A2` 會話與 `L0` `AC` 牆插校準**：儘管 `NVIDIA Jetson AGX Thor` 上已實時驗證物理 `TI INA238`（`L1`）及 `INA3221`（`L2`/`L1`）分流器 `measured_j` 供電軌，並且 `Apple M5 Max`、`Framework AMD Strix Halo`、`Intel Raptor Lake` 與 `Windows 11`（`RTX 2060` `NVML`）上已驗證免 root 的 `reported_j` 計數器，但五臺測試裝置均執行了共享服務或共駐工作負載（`dedicated_host = false`），因此暫不支援整機 `A2` 的功耗歸屬結論。下一步是在靜默的專用主機上接入同步脈衝的 `L0` `AC` 電錶（`Shelly` / `Yokogawa`）。
2. **`Jetson AGX Thor` 整合 `GPU` 的 `NVML` 計數器檢驗**：獨立 `GPU` 的 `nvmlDeviceGetTotalEnergyConsumption`（`mJ`）已在 `NVIDIA GeForce RTX 2060`（`Windows 11`）上透過 `nvml.dll` 免 root 驗證。針對 `Jetson AGX Thor` 統一 Tegra `GPU` 的 `NVML` 累計能量探測，以及其已驗證的 `0444` `INA3221 ch1 VDD_GPU` 分流器，仍需等待共享 `GPU` 鎖空閒的時段進行。
3. **更廣泛的 `Shape H` 與 `Shape I` 實時線束清單**：本研究中的實時外部線束執行在 `Claude Code 2.1.330` 上執行了 `Shape H`，並與 `Lane B` 及 `Shape D` 一同執行。下一步是在 `Codex CLI`、`OpenHands`、`Terminus-2` 以及 `Shape I` 的 `Inspect` 求解器上執行實時 `C1-C12` 認證。

<div id="references" class="anchor-alias" aria-hidden="true"></div>

## 參考文獻

<ol data-refs>
<li>Anthropic (2026). Claude Code sandboxing and MCP configuration documentation. <a href="https://docs.anthropic.com/en/docs/claude-code/security">https://docs.anthropic.com/en/docs/claude-code/security</a></li>
<li>ARC Prize Foundation (2026). ARC-AGI-3 interactive benchmarking and adapter harness specification. <a href="https://github.com/arcprize/">https://github.com/arcprize/</a></li>
<li>Chung, J.-W., Gu, Y., Jang, I., Meng, L., Bansal, N., &amp; Chowdhury, M. (2024). Zeus / ML.ENERGY: Understanding and optimizing GPU energy consumption of DNN training and inference. <em>NSDI 2023 / ML.ENERGY</em>. <a href="https://ml.energy/">https://ml.energy/</a></li>
<li>Cloud Native Computing Foundation (2025). Kepler (Kubernetes-based Efficient Power Level Exporter): Proportional CPU/GPU power attribution model. <a href="https://github.com/sustainable-computing-io/kepler">https://github.com/sustainable-computing-io/kepler</a></li>
<li>gerganov, g., &amp; contributors (2026). <code>llama.cpp</code> HTTP server and prompt-cache determinism documentation. <a href="https://github.com/ggml-org/llama.cpp">https://github.com/ggml-org/llama.cpp</a></li>
<li>Kwon, W., Li, Z., Zhuang, S., Sheng, Y., Zheng, L., Yu, C. H., et al. (2023/2026). Efficient memory management for large language model serving with PagedAttention and vLLM batch invariance notes. <em>SOSP 2023 / vLLM Docs</em>. <a href="https://docs.vllm.ai/">https://docs.vllm.ai/</a></li>
<li>Lipp, M., Kogler, A., Oswald, D., Schwarz, M., Easdon, C., Canella, C., &amp; Gruss, D. (2021). PLATYPUS: Software-based power side-channel attacks on x86. <em>IEEE Symposium on Security and Privacy (SP)</em>, 355-371. <a href="https://platypusattack.com/">https://platypusattack.com/</a></li>
<li>Luccioni, A. S., Jernite, Y., &amp; Strubell, E. (2024/2026). Power hungry processing and comparative disclosures of commercial AI energy figures. <em>FAccT / Hugging Face Blog</em>. <a href="https://huggingface.co/blog">https://huggingface.co/blog</a></li>
<li>Model Context Protocol (2025). MCP specification: Tools (`tools/list`, `tools/call`, and `tools/list_changed`). <a href="https://modelcontextprotocol.io/specification">https://modelcontextprotocol.io/specification</a></li>
<li>NVIDIA Corporation (2025/2026). Jetson Thor series power management, INA238 carrier, and INA3221 rail monitoring guide. <a href="https://docs.nvidia.com/jetson/">https://docs.nvidia.com/jetson/</a></li>
<li>Open Interface Engineering (2026). Metered Commit Gates; Task Satiation vs. Aggregate Rebound; Deterministic Null [same house]. <a href="https://research.openie.dev/">https://research.openie.dev/</a></li>
<li>OpenAI (2025/2026). Codex CLI Linux Landlock/seccomp and macOS Seatbelt sandboxing architecture. <a href="https://github.com/openai/codex">https://github.com/openai/codex</a></li>
<li>Rundgren, A., Jordan, B., &amp; Erdtman, S. (2020). JSON Canonicalization Scheme (JCS). <em>IETF RFC 8785</em>. <a href="https://www.rfc-editor.org/rfc/rfc8785">https://www.rfc-editor.org/rfc/rfc8785</a></li>
<li>Terminal-Bench Team (2025/2026). Terminal-Bench 2 and Terminus-2 (Harbor) terminal agent evaluation benchmark. <em>arXiv / GitHub</em>. <a href="https://github.com/laude-institute/terminal-bench">https://github.com/laude-institute/terminal-bench</a></li>
<li>UK AI Safety Institute (2025/2026). Inspect Evals: ReAct solver (`react()`) and Inspect Agent Bridge documentation. <a href="https://inspect.aisi.org.uk/">https://inspect.aisi.org.uk/</a></li>
<li>vladkens (2025/2026). <code>macmon</code>: Sudoless Apple Silicon power and performance monitoring CLI over <code>IOReport</code>. <a href="https://github.com/vladkens/macmon">https://github.com/vladkens/macmon</a></li>
<li>Wang, X., Li, B., Song, Y., Xu, F. F., Tang, X., Zhuge, M., et al. (2025). OpenHands: An open platform for AI software developers as generalist agents. <em>ICLR 2025</em>.</li>
<li>Xie, T., Zhang, D., Chen, J., Li, X., Zhao, S., Cao, R., et al. (2024). OSWorld: Benchmarking multimodal agents for open-ended tasks in real computer environments. <em>NeurIPS 2024</em>.</li>
<li>Yang, J., Jimenez, C. E., Wettig, A., Lieret, K., Yao, S., Narasimhan, K., &amp; Press, O. (2024/2025). SWE-agent: Agent-computer interfaces enable automated software engineering, and <code>mini-swe-agent</code> reference implementation. <em>NeurIPS 2024 / GitHub</em>. <a href="https://github.com/SWE-agent/mini-swe-agent">https://github.com/SWE-agent/mini-swe-agent</a></li>
<li>Yang, Z., Adamek, K., &amp; Armour, W. (2024). Accurate and convenient energy measurements for GPUs: Detailed study of <code>nvidia-smi</code> part-time power sampling. <em>arXiv:2312.12741</em>.</li>
</ol>
