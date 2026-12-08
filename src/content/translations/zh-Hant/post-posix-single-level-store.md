---
title: "後 POSIX 單級儲存與受控能力核心：打破位元組流反序列化稅與環境許可權智慧體迴圈"
deck: "診斷傳統位元組流作業系統與環境 Shell 智慧體封裝層為何在反序列化延遲與矽晶片能量上浪費數個數量級，並在不足 5 萬行程式碼的可信計算基內，將形式化驗證微核心能力、零複製單級儲存、崩潰原子記憶體區與前瞻性微焦耳儲備融為一體。"
lang: "zh-Hant"
source: "post-posix-single-level-store"
complete: true
---

<div id="post-posix-single-level-stores-and-contained-capability-kernels-breaking-the-byte-stream-deserialization-tax-and-ambient-authority-agent-loops" class="anchor-alias" aria-hidden="true"></div>

*修訂版 e1f71e37，2026年12月1日。姊妹系統：[JouleOS](/products/jouleos/) · [液態矽（Liquid Silicon）](/liquid-silicon/)。資料與程式碼：[research.openie.dev/data/](/data/)。*

> **2026年12月8日更正。** 本文為 `Apple M3 Ultra` 給出的能耗數值，是作業系統對單一行程的中央處理器（CPU）能耗的估計，不包含其他任何部分。不能按此成立的數值已標為撤回。

<div id="abstract" class="anchor-alias" aria-hidden="true"></div>

## 摘要

2026 年在用的作業系統可分為兩類在結構上存在根本妥協的陣營。*“過去之過去”（Past-Past）*的主流守成系統（`Linux`、Windows New Technology（`NT`）、macOS 混合核心（`XNU`）與 `Android`，植根於 `1970-2015` 年間的電傳打字機與旋轉磁碟假設）強行讓結構化狀態與神經網路權重穿過可移植作業系統介面（`POSIX`）位元組流虛擬檔案系統（`VFS`），向同一使用者識別符號（`UID`）下派生的每一個程序授予對憑據和套接字的環境許可權（ambient authority），在其可信計算基（`TCB`）中塞入 `30M-60M` 行特權 `C`/`C++` 程式碼，並將物理能量當作事後甚至不予統計的附庸。*“過去之現在”（Past-Present）*的人工智慧（`AI`）作業系統封裝層（`2023-2026`）則在原封不動保留這套 20 世紀 70 年代核心地基的同時引入了新的隱患：附帶無隔離智慧體 Shell 模式的精選開發者發行版將環境 `POSIX` 許可權直接交給隨機雲端模型；使用者態大語言模型（`LLM`）系統呼叫排程器抹平了隨機提議與確定性執行之間的界限（`Proposer == Disposer`）；而云端圖形使用者介面（`GUI`）封裝層則消耗資料中心瓦時去模擬點選傳統按鈕，並在多步操作中承受指數級複合的錯誤率。

本文系統審計了三十年來的全新設計（clean-slate）作業系統研究成果（`seL4`、`CertiKOS`、`Hubris`、`Asterinas`、`HarmonyOS Next`、`Fuchsia`、`Twizzler`、`Singularity`、`Barrelfish` 與 Stanford `Cinder`），坦誠記錄了我們早期單體 Ring-0 `Jamba-3B` 核心實驗（`ai-os`）的工程失敗（將 `1.8` GB 模型直接嵌入 Ring 0 觸發了 `1` MB 至 `14` MB 的核心堆膨脹，並淪為字串掃描式的表面安全做戲），進而提出四層**四重棧（Quad-Stack）**綜合架構（`seL4 Microkit 2.1.0` + `JouleOS` + `waiOS` + `JouleDB`）。在採用 Linux 執行平均功率限制（`RAPL`）的物理 Advanced Micro Devices（`AMD`）`Zen 5`、採用 `XNU` 活動監控單元（`AMU`）的 `Apple M3 Ultra`，以及配備測量直流（`DC`）功率的 Texas Instruments（`TI`）電源軌分流監測器（`INA238`）的 `NVIDIA`（`Blackwell` 架構）`Jetson Thor` 三類平臺上，原地直接繫結 `41,824 B` 的硬體不變作業系統基底（`WAIOS`）單級儲存（`SLS`）零複製第 1 版（`ZC1`）區段，可將運算元冷載入延遲從 `85.34-111.73 µs` 壓縮至 **`2.92-5.07 ns`（提速 `22,029×-31,532×`，堆記憶體分配為 `0` 位元組）**；同時，用受 `CinderReserveBank` 管控的能力受控級聯 `PreClassifier -> Tier-A` 單指令多資料（`SIMD`）4 位查詢表（`LUT4`）`-> Tier-B` 取代逐條話語呼叫的 `LLM` 排程，可將延遲降低 **`13.15×-15.69×`**，將 `Jetson Thor` 上的物理 `TI INA238` `measured_j` 降低 **`17.09×`（`9.466 J -> 0.554 J`）**，且向 `28,001` 行的 `JouleOS` Ring-0 核心新增 **`+0` 行程式碼**（嚴格守住 `< 50,000` 行的 `TCB` 上限）。

**通俗闡釋**

1. 現代計算機依然假裝每一份結構化知識或神經記憶都是一卷 20 世紀 70 年代的紙帶位元組檔案：為了使用一個僅 `42` KB 的微型運算元，作業系統必須從虛擬磁碟讀取位元組、將其複製到使用者記憶體，再解包到堆上，耗費 `85` 至 `112` 微秒，而非 `3` 至 `5` 納秒（慢了 `22,000×-31,500×`）。
2. 近期的“`AI` 作業系統”要麼放任雲端模型在使用者終端裡肆意執行，完全訪問私鑰並肆意消耗電池電量；要麼為了排程每一個微小動作而喚醒龐大的神經網路（`Proposer == Disposer`），多浪費 `9×` 至 `17×` 的物理晶片焦耳。
3. 透過將不足 `50,000` 行的精簡形式化驗證能力微核心（`seL4` + `JouleOS`）與零複製單級儲存（`WAIOS-SLS-ZC1`）、崩潰原子持久記憶體區（`JOUARENA`）以及嚴格的微焦耳銀行賬戶（`CinderReserveBank`）相分離，智慧體可以在只讀硬體隔離保護域內執行 `20-29 µs` 的零浮點推理，並在其能量預算或能力授權耗盡的瞬間確定性地立即停止。

<div id="terms-and-evidence-labels" class="anchor-alias" aria-hidden="true"></div>

## 術語與證據標籤

<ul id="terms">
<li>POSIX, VFS, UID, TCB, OS, IPC, ABI, API, GUI, HMI, UX, QML, CLI, BPE, ASCII, UTF, JSON, GGUF, FP6：可移植作業系統介面、虛擬檔案系統、使用者識別符號、可信計算基（或在 `seL4` 能力重定型中指執行緒控制塊）、作業系統、程序間通訊、應用程式二進位介面、應用程式程式設計介面、圖形使用者介面、人機介面、使用者體驗、Qt 建模語言、命令列介面、位元組對編碼、美國資訊交換標準程式碼、Unicode 轉換格式（`UTF-8`）、JavaScript 物件表示法、GPT 生成統一格式，以及 Fairphone 6 移動平臺目標（`FP6`）</li>
<li>CPU, GPU, NPU, MCU, ISA, SIMD, FPU, AVX, NEON, RVV, DMA, IOMMU, ACPI, EAS, DMAR, DRHD, BDF, PASID：中央處理器、圖形處理器、神經網路處理器、微控制器單元、指令集架構、單指令多資料、浮點運算單元、高階向量擴充套件（`AVX-512`）、Arm 高階 SIMD（`NEON`）、RISC-V 向量擴充套件、直接記憶體訪問、輸入輸出記憶體管理單元、高階配置與電源介面、能量感知排程、DMA 重對映表、DMA 重對映硬體單元定義、匯流排-裝置-功能 PCI 識別符號，以及程序地址空間識別符號</li>
<li>AI, LLM, AIOS, AAIOS, KV, OOM, LoC, LOC, OSTD, SIP, CRDT, CALM, RO, OOB, PIN：人工智慧、大語言模型、LLM 智慧體作業系統（Mei 等人）、自主 AI 作業系統、鍵值注意力快取、記憶體耗盡故障、程式碼行數、作業系統標準庫（Asterinas `Framekernel`）、軟體隔離程序（`Singularity`）、無衝突複製資料型別、邏輯單調性即一致性（Consistency As Logical Monotonicity）、只讀許可權、越界記憶體訪問，以及策略不變式編號（`PIN 1..6`，強制執行 `Proposer != Disposer`）</li>
<li>SLS, WAIOS, ZC1, WSLSZC01, JOUARENA, JSYN, LUT, LUT4, BPW, HV, Q24：單級儲存（Single-Level Store）、硬體不變作業系統基底（`waiOS`）、零複製區段格式第 1 版（`WAIOS-SLS-ZC1`，線格式魔數 `WSLSZC01`）、崩潰原子持久能力記憶體區、`JouleDB` 權重突觸容器（`JSYN-v1`）、查詢表（`SIMD-LUT4`）、每權重位元數、超維向量（`BinaryHV`），以及有符號 40.24 定點環</li>
<li>PD, CDT, CNode, TCB, NVM, NIC, CI, SOSP, OSDI, ASPLOS, ATC, YOLO：保護域（protection domain）、能力派生樹（Capability Derivation Tree）、能力節點表、執行緒控制塊（`seL4` 核心物件中）、非易失性儲存器、網路介面控制器、持續整合、作業系統原理研討會、作業系統設計與實現研討會、程式語言與作業系統架構支援會議、年度技術會議，以及無隔離環境許可權智慧體執行（“You Only Look Once” Shell 模式）</li>
<li>SMMU, VT：Arm 系統記憶體管理單元（`SMMUv3`）與面向定向 I/O 的虛擬化技術（`VT-d`）</li>
<li>BLAKE3, SHA, XNU, AMU, RAPL, TI, INA238, DC, RAM, VRAM, DRAM, SRAM, NVMe, SLS-F1：`BLAKE3` 256 位密碼學雜湊、安全雜湊演算法（`SHA-256`）、macOS 混合核心（`XNU`）、Apple 活動監控單元能量計數器、執行平均功率限制片上能量計數器、Texas Instruments（`INA238` 精密數字功率監測器）、直流電、隨機存取記憶體、視訊記憶體、動態 RAM、靜態 RAM、非易失性記憶體主機控制器介面規範，以及單級儲存研究證偽器字首（`SLS-F1` 至 `SLS-F6`）</li>
<li>AMD, NVIDIA, AGX, ARM64, IBM, AS, NT, NEXT, PDP, USER, SAP, VM, WRITE, FP16, BF16, KB, MB, GB：Advanced Micro Devices、NVIDIA 加速計算、Jetson `AGX` 模組家族、64 位 Arm 架構、International Business Machines（`IBM AS/400` / `IBM i`）、Windows `NT`、`HarmonyOS NEXT`、Digital Equipment Corporation `PDP-11`、POSIX `$USER` 賬戶環境變數、企業資源規劃套件（`SAP`）、二階段虛擬機器、`DMA` 寫操作（`DMA_WRITE`）、16 位浮點數、Brain Floating Point 16、千位元組、兆位元組與吉位元組</li>
</ul>

本研究中的每一項定量主張均攜帶明確的來源認識論標籤，且每一項能量測量均歸屬於四類正交遙測等級之一（`measured_j ⊥ reported_j ⊥ est_j ⊥ unmetered`），絕不跨等級邊界相加：

| 標籤 | 認識論範圍 |
|---|---|
| **推演預測（Projection）** | 建立在明確陳述的工作負載或部署假設之上的前瞻性場景推算 |
| **廠商報告（Company-reported）** | 由廠商或發行版作者宣告、未經獨立審計的產品規格、程式碼行數或效能指標 |
| **監管備案（Filed）** | 公開監管檔案或政府審計備案中的法定披露資料 |
| **文獻報告（Literature / Reported）** | 外部作者在同行評審作業系統研究或基準測試中發表的資料（`SOSP`、`OSDI`、`ASPLOS`、`EuroSys`、`arXiv`） |
| **實測（Measured）** | 來自可復現 Open Interface Engineering 程式碼倉庫（`waiOS`、`JouleOS`、`JouleDB`；`Signed Provenance · Self-Checked`）的確定性計數、延遲軌跡或硬體能量讀數，嚴格區分 `measured_j`（NVIDIA Jetson AGX Thor 上的 `TI INA238` 外部直流分流器）、`reported_j`（AMD Zen 5 上的 `Linux RAPL` 與 Apple M3 Ultra 上的 `XNU AMU`）、`est_j`（解析單位成本模型）以及 `unmetered`（程式碼行數、`CapDL` 物件計數與 `board_metered: false` 下的 `CALM` 收斂檢查） |

---

<div id="1-structural-diagnosis-of-past-past-and-past-present-operating-systems" class="anchor-alias" aria-hidden="true"></div>

## 1. “過去之過去”與“過去之現在”作業系統的結構性診斷

<div id="11-five-silicon-strangling-abstractions-of-past-past-operating-systems-19702015" class="anchor-alias" aria-hidden="true"></div>

### 1.1 “過去之過去”作業系統的五種束縛矽晶片的抽象（`1970-2015`）

主流通用作業系統（`Linux`、`Windows NT`、`macOS/XNU` 與 `Android`）繼承了五項最初為 `PDP-11` 電傳打字機、單核標量處理器和毫秒級磁介質硬碟設計的底層抽象：

1. **萬物皆位元組流檔案（`VFS` 反序列化稅）。** 結構化張量、能力模式定義與運算元圖無法作為型別化持久記憶體物件原生駐留，而必須被展平為位元組檔案（`JSON`、`Protobuf`、`GGUF`），跨越 `NVMe -> 核心頁快取 -> 使用者緩衝區` 逐層複製，再解析到 `malloc` 堆上。正如第 1 至第 4 節所量化，在現代 `Zen 5`、`M3 Ultra` 與 `Jetson Thor` 宿主機上，反序列化單個 `41,824 B`（`256 × 1024` `Block64`）神經運算元需耗費 `85.34-111.73 µs`，而在能力對映單級儲存中僅需 **`2.92-5.07 ns`**，形成了高達 **`22,029×-31,532×` 的冷繫結稅**（`Measured`）。
2. **環境許可權（`UID == 使用者世界的根許可權`）。** 在標準 `POSIX` 自主訪問控制下，在 `$USER` 賬戶下啟動的每一個子指令碼、包安裝鉤子或程式設計智慧體都會自動繼承環境許可權，可直接讀取 `~/.ssh` 金鑰、雲端 API 令牌、瀏覽器會話資料庫以及外發網路套接字 [1]。
3. **特權單體膨脹（`30M-60M` 行 `C`/`C++` `TCB`）。** 裝置驅動、檔案系統、網路協議棧與 `ioctl` 多路複用器統統在 Ring 0 內執行，再疊加動輒數吉位元組的廠商使用者態加速器執行時，使得端到端形式化驗證遙不可及。
4. **熱力學盲視。** 物理能量消耗被掩蓋在粗糙的 `ACPI` 電源狀態或啟發式 `EAS` 任務放置背後，而非以整數微焦耳為單位進行核算、細分、守恆與密碼學簽名。
5. **跨廠商數值漂移。** 未固定歸約順序的多執行緒排程浮點歸約在 `AVX-512`、`NEON` 與 `RVV` 宿主機之間悄然分叉，破壞了狀態機確定性重放與可驗證計算收據（參見 [`/papers/numeric-regime-reconciliation/`](/papers/numeric-regime-reconciliation/)）。

<div id="12-three-traps-of-past-present-agent-operating-wrappers-20232026" class="anchor-alias" aria-hidden="true"></div>

### 1.2 “過去之現在”智慧體作業系統封裝層的三大陷阱（`2023-2026`）

近期號稱“AI 優先”的操作環境試圖升級開發者或企業工作流，卻絲毫未觸動底層的 `POSIX` 地基，從而製造出三種典型的失效模式：

- **陷阱 A · 主觀定製的環境 Shell 封裝層（`Omarchy v4 "Quattro"` 譜系）。** 諸如 `Omarchy`（`Arch Linux + Hyprland + Quickshell + Limine/Snapper` [2]）之類的精選開發者 Linux 發行版確實消除了桌面配置冗餘，將 Shell 小元件統一進單個 `QML` IPC 程序，並提供了 `Btrfs` 快照回滾。然而在平鋪式視窗管理器之下，依然躺著原封不動的 `40M+` 行單體 `Linux` 核心、`systemd` 與 `POSIX` 檔案系統；其標誌性的自主智慧體模式（“`YOLO` 模式”）直接賦予隨機雲端 `LLM` 無隔離的環境 Shell 許可權（`Proposer == 環境 POSIX Shell`），使一次提示注入或失控重試迴圈即可威脅全部使用者憑據、Docker 套接字以及無上限的宿主機功耗。
- **陷阱 B · 以 LLM 充當核心排程器（`Rutgers AIOS` / `AAIOS` 譜系）。** 諸如 `AIOS`（Mei 等人 [3]）之類的使用者態智慧體操作層在 `Linux` 之上的 Python/Redis 中對“LLM 系統呼叫”（上下文快照、記憶體管理器、工具分發）進行排隊。把一個隨機的、易受提示注入攻擊的 `7B-70B` 浮點生成器當作系統中央排程器，直接犯下了 **`Proposer == Disposer`** 的結構錯誤：搶佔數吉位元組的 `KV` 快取會劇烈抖動記憶體頻寬，而針對常規意圖喚醒 `24+` 步自迴歸迴圈，相比確定性優先的能力級聯要多消耗 **`8.90×-17.09×` 的矽晶片焦耳**並承受 **`13.15×-15.69×` 的更高延遲**（`Measured`，下文將詳加評估）。
- **陷阱 C · 雲端畫素點選桌面封裝層（`Warmwind` 類 `GUI` 智慧體）。** 在流式傳輸的雲端 `Linux` 桌面中讓視覺語言模型去點選傳統 `SAP` 或瀏覽器按鈕，會導致單步誤差呈指數級複合放大：即便單次點選準確率高達 `95%`，一個 `10` 步常規流程的完成率也會跌落至 $0.95^{10} \approx 59.87\%$（基於獨立伯努利步驟的 `Projection`），同時還要白白消耗雲端 `GPU` 瓦時在 `POSIX` 應用上方模擬人類滑鼠移動。

<div id="13-four-structural-hypotheses-h1-to-h4" class="anchor-alias" aria-hidden="true"></div>

### 1.3 四項結構性假設（`H1` 至 `H4`）

我們按遞進順序提出並檢驗四項結構性假設：

- **`H1`（零複製單級儲存繫結假設）：** 用經 `BLAKE3` 封存、按 `32` 位元組 `joule.shape` 對齊的 `WAIOS-SLS-ZC1` 能力區段取代 `POSIX` 位元組流反序列化，可消除 `100%` 的權重堆記憶體分配（`0 B`），並在 `x86_64` 與 `ARM64` 宿主機上將運算元冷繫結速度提升 `> 20,000×`。
- **`H2`（受控級聯與前瞻性 `Cinder` 截斷假設）：** 在前瞻性 `CinderReserveBank` 微焦耳子儲備內，透過 `0 pJ` 確定性 `PreClassifier -> Tier-A SIMD-LUT4 -> Tier-B` 級聯強制執行 `Proposer != Disposer`（`PIN 1..6`），可將意圖流能耗相比逐呼叫 `AIOS` `LLM` 排程降低 `> 8×-17×`，同時在精確步長邊界處截停失控的智慧體迴圈（嚴格守恆 `I1`/`I9`）。
- **`H3`（亞 `1 MiB` `seL4` 保護域神經隔離假設）：** 由於 `#![no_std]` `#![forbid(unsafe_code)]` 的 `0.461 BPW` `SIMD-LUT4` 運算元在無需 `std` 或 `malloc` 的固定整數記憶體中執行，真實的 `256 × 1024` 神經路由可完整裝入 `1 MiB` 的 `seL4 Microkit 2.1.0` 保護域內，配合 `IOMMU` 只讀 `DMA` 守衛、徽章認證 `IPC` 與 `100%` `CDT` 清零擦洗回收，且向 Ring-0 核心新增 `+0` 行程式碼。
- **`H4`（崩潰原子 `JOUARENA` 與 `CALM` 叢集收斂假設）：** 直接在事務性 `JOUARENA` 切片（`I14`）上執行零複製推理，能夠在提交中途斷電回滾後保持 `0` 位元 `Q24` 漂移；同時，`CALM` 並半格狀態複製可在無需全域性鎖的條件下使 `100%` 的混沌多宿主機流言（gossip）置換達成收斂，並確定性地拒絕未經校準的能量宣告（`I17`）。

![雙面板架構與基準測試示意圖。左面板：傳統 POSIX VFS 冷反序列化流水線（NVMe 經核心頁快取與使用者緩衝區再到堆解析，耗時 85.34 至 111.73 微秒）對比 WAIOS-SLS-ZC1 單級儲存能力繫結（2.92 至 5.07 納秒，快 22,029x 至 31,532x，0 堆位元組）。右面板：在 AMD Zen 5、Apple M3 Ultra 與 NVIDIA Jetson Thor 上實測的冷繫結與端到端 SIMD-LUT4 推理延遲，三者均封存完全一致的 BLAKE3 摘要 b46ddf6f...4cef98。](/figures/post-posix-single-level-store/posix-deserialization-tax.svg)

*圖 1. 左：透過 `WAIOS-SLS-ZC1` 零複製能力繫結徹底消除 `POSIX` `VFS` 位元組流反序列化流水線。右：跨 `AMD Zen 5`、`Apple M3 Ultra` 與 `NVIDIA Jetson Thor` 實測的冷繫結（`22,029×-31,532×`）及冷載入加推理（`4.28×-4.97×`）加速比（`0` 位元 `Q24` 一致性）。另提供 [PNG 副本](/figures/post-posix-single-level-store/posix-deserialization-tax.png)。*

---

<div id="2-clean-slate-operating-system-landscape-audit-19952026" class="anchor-alias" aria-hidden="true"></div>

## 2. 全新設計作業系統全景審計（`1995-2026`）

為了將**四重棧（Quad-Stack）**（`seL4` + `JouleOS` + `waiOS` + `JouleDB`）嚴謹地定位在作業系統研究脈絡中，表 2 對八個基礎核心與儲存譜系進行了系統審計（`Literature / Reported` 與 `Company-reported`）：

| 作業系統譜系 | 核心架構貢獻 | 面向自主後 POSIX 計算的結構性缺口 | 四重棧（Quad-Stack）架構綜合 |
|---|---|---|---|
| **形式化驗證能力微核心**（`seL4` [4]、`CertiKOS` [5]、`Hubris` [6]、`Genode`） | 經機器檢查的功能正確性與完整性（`seL4` 約 `10k` 行 `C` 程式碼）、靜態 `Microkit`/`Hubris` 任務隔離、顯式 `Untyped::retype` 記憶體能力 | 圍繞靜態嵌入式 `C`/Rust 控制迴圈設計；不提供原生單級儲存、前瞻性微焦耳儲備或跨 ISA 亞位元神經基底 | 保留 `seL4` `Microkit 2.1.0` + `< 50k` `LoC` 的 `JouleOS` 能力 `TCB`（`x86_64` 為 `28,001` `LoC`，`FP6` 為 `36,828`），同時在 Ring 3 掛載 `WAIOS-SLS-ZC1` 與 `Cinder` 儲備 |
| **安全 Rust `POSIX` 框核心**（`Asterinas` (`OSTD`) [7]、`Redox`、`Theseus` [8]） | `Asterinas` 將 `unsafe` Rust 隔離在精簡的 `OSTD` 框核心中；`Theseus` 展示了語言內編譯器管理的零複製狀態 | `Asterinas` 與 `Redox` 為相容 `200+` 個 `Linux`/`POSIX` 系統呼叫，重新引入了位元組流 `VFS` 序列化開銷 | 在 Ring-3 計算層（`waiOS`）全面採用 `#![forbid(unsafe_code)]` Rust，並用 `2.92 ns` 的 `WAIOS-SLS-ZC1` 能力檢視取代 `POSIX` `VFS` 熱路徑 |
| **商用能力微核心**（`Fuchsia` (`Zircon`) 與 `HarmonyOS NEXT` (`HongMeng`) [9]） | 基於控制代碼的物件能力、低延遲通道，以及移除傳統 `Linux`/`Android` 執行時（`HarmonyOS NEXT`，`Company-reported`） | 仍保留 `POSIX` `musl`/`fdio` 檔案墊片，將神經執行繫結至單一廠商專有 `NPU` 軟體棧，且不生成密碼學焦耳收據 | 開放 `11` 種 ISA 逐位精確性（`H_proc = 0`）+ `BLAKE3`/`Ed25519`/`SHA-256` Merkle 硬體能量收據 |
| **零複製單級儲存**（`IBM AS/400` (`IBM i`)、`Twizzler` [10]、`Singularity` (`SIP`s) [11]） | `Twizzler` 在 `NVM` 上提供無需序列化的不變持久指標；`Singularity` 展示了零複製型別化交換堆 | 早於亞位元 `0.461 BPW` 神經運算元、硬體分流器能量守恆與 Kulisch 精確分散式賬本出現 | 結合 `JOUARENA`（`I14`）崩潰原子切片 + `WAIOS-SLS-ZC1`（`I16` `32 B` `joule.shape` + `BLAKE3` 封存），服務零複製神經與關係狀態 |
| **多核心（Multikernels）**（`Barrelfish` [12]） | 將異構機器視為由獨立核心組成的訊息傳遞分散式網路，而非共享鎖快取一致性系統 | 顯式共識協議需手工調優，缺乏 `CALM` 半格證明或熱力學路由 | 將 `Barrelfish` 式的逐位點 `CoordinateProfile` 與 `CALM` `JoinSemilattice` 流言（`0` 屏障）及 `I17` 校準門檻相配對 |
| **能量核算核心**（`ECOSystem` [13] 與 Stanford `Cinder` [14]） | 一等公民核心**儲備（Reserves）**與**水龍頭（Taps）**（`subdivide` 細分、按比例消耗、撤銷回收），約束移動裝置電池耗電 | 僅限本地單裝置計數器；缺乏 `4,352` 位精確 Kulisch 叢集聚合、密碼學收據與 `Tier-A` 亞位元降級 | 統一事後 `I1` `EnergyAccount`、前瞻性 `CinderReserveBank`（`I8` 細分 + `I9` 回收）與 `4,352` 位 Kulisch `JouleDB` Merkle 賬本 |

---

<div id="3-archaeological-post-mortem-of-ai-os-and-the-four-layer-quad-stack" class="anchor-alias" aria-hidden="true"></div>

## 3. `ai-os` 的考古覆盤與四層四重棧（Quad-Stack）

<div id="31-candid-lessons-from-ai-os-phase-1-ring-0-llm-failure-to-phase-2-sel4-pivot" class="anchor-alias" aria-hidden="true"></div>

### 3.1 來自 `ai-os` 的坦誠教訓（從 `Phase 1` Ring-0 `LLM` 失敗到 `Phase 2` `seL4` 轉向）

在抵達四重棧（`waiOS-H37` 與 `waiOS-H38`）之前，我們在 2026 年 1 月至 3 月開展的 `ai-os` 原型先後執行了兩輪架構實驗，其失敗教訓直接塑造了最終設計（基於內部倉庫審計的 `Measured` 資料）：

1. **`Phase 1`（`ai-os` 單體 Ring-0 `Jamba-3B` 核心：在 `TCB` 與安全性上雙雙失敗）：** `Phase 1` 準確診斷出 `POSIX` 的 `磁碟 -> VFS -> 堆 -> VRAM` 複製極其浪費，並試圖用語義化的 `NeuralFS` 索引與瞬態意圖介面取代資料夾樹。然而，把一個 `1.8 GB` 的 `Jamba-Reasoning-3B`（`Q4_K_M` `GGUF`）模型、`BPE` 分詞器與 `wasmi` 直譯器*直接塞進 Ring 0*，導致核心堆從 `1 MB -> 14 MB` 劇烈熱點膨脹（面臨 `OOM` 記憶體耗盡壓力），使特權 `TCB` 急劇失控，並把安全機制（`virtio-hal/src/sky_compute.rs`）退化為在原始 `*mut f32` 緩衝區裡掃描字面量 `ASCII` 子串 `"rm "` 和 `"kill"`，這具體而深刻地證明了：置於 Ring 0 內部的隨機模型或字串過濾器根本無法實施真正的隔離。
2. **`Phase 2`（`ai-os` 向 `seL4 Microkit 2.1.0` 轉向：受阻於 `std` 模型體積）：** 認識到 Ring-0 膨脹的弊端後，`Phase 2` 轉向 `seL4`（`sel4.elf`）+ `Microkit 2.1.0`（`aios.system`），透過共享實體記憶體（`0x10000000`）、`BootInfo` `Untyped::retype` 分配、`zero_and_free` 物理頁框清零擦洗以及 `ACPI` `VT-d` `DMAR`/`DRHD` `IOMMU` `SkyTensor` 邊界，將 `root_task`（`priority = 254`）與 `ai_engine`（`priority = 128`）徹底分離。然而 `ai_engine.c` 最終停留在返回模擬 `C` 字串的階段，原因在於 `1.8 GB` 的浮點 `LLM` 加上 `std` 執行時根本裝不進 `#![no_std]` 的 `1 MiB` `Microkit` 保護域。

<div id="32-the-four-layer-quad-stack-resolution-0-ring-0-lines-added" class="anchor-alias" aria-hidden="true"></div>

### 3.2 四層四重棧解決方案（Ring-0 新增程式碼 `+0` 行）

將 `seL4`（`ai-os`）、`JouleOS`、`waiOS` 與 `JouleDB` 合為一體，徹底解決了 `Phase 1` 與 `Phase 2` 遺留的每一處斷層：

| 層級 | 子系統與倉庫 | 架構職責與強制執行的不變式 |
|---|---|---|
| **`Layer-0` · 硬體與 `DMA` 隔離層** | `seL4 Microkit 2.1.0` + `sel4_and_federated_mesh.rs` | `Sel4UntypedArena` 夥伴重定型（`CNode -> {TCB, Notification, SlsTensorExtent}`）、遞迴 `CDT` `zero_and_free` 清零擦洗（`74,816 B` 經驗證 `100%` 歸零）、`IommuSkyTensorTable` `(bdf, pasid)` 只讀 `DMA` 邊界，以及徽章認證 `IPC`（拒絕未持有效徽章的 `0xDEAD` 呼叫） |
| **`Layer-1` · 能力與能量微核心層** | `JouleOS`（`joule-os-sota`）[15] | `< 50,000` 行能力 `TCB`（`x86_64` 為 `28,001` `LoC`，`FP6` 為 `36,828` `LoC`，**`joule-os-kernel` 新增程式碼為 `+0` `LoC`**）、`I1` 整數 `EnergyAccount`、`CinderReserveBank`（`I8` 細分 + `I9` 撤銷回收）、`I14` 崩潰原子 `JOUARENA`、`I16` `32 B` `joule.shape`，以及 `PIN 1..6`（`Proposer != Disposer`） |
| **`Layer-2` · 確定性亞位元與代數環計算層** | `waiOS`（`hardware-invariance`） | `#![no_std]` `#![forbid(unsafe_code)]` 的 `0.461 BPW` `SIMD-LUT4`（`41,824 B` 的 `256 × 1024` `Block64` 區段**輕鬆裝入 `Layer-0` 的 `1 MiB` `Microkit` `PD`**）、`WAIOS-SLS-ZC1` 零複製檢視、`Ring R8` `Dot2`，以及 `4,352` 位 Kulisch 超級累加器 |
| **`Layer-3` · 語義與 Merkle 持久化層** | `JouleDB` + `mesh-core` | `WeightDB` `JSYN-v1` + `10,000` 位 `BinaryHV` 聯想召回（在 Ring 3 中以 `0` Ring-0 堆位元組實現 `NeuralFS`）、`SHA-256` Merkle `LedgerEnergyReceipt` 樹，以及 `CALM` `JoinSemilattice` 叢集狀態收斂 |

形式上，前瞻性 `CinderReserveBank` 核算在每一棵智慧體委託樹上強制執行兩條守恆方程。當初始餘額為 $B_0$ 的父儲備將授權額度 $g_1, \dots, g_m$（`I8`：$\sum_{i=1}^{m} g_i \le B_0$）細分委託給不可信智慧體保護域，且各子保護域在完成、能量截斷或 `CDT` 撤銷（`I9`）之前實際消耗了 $s_i \le g_i$ 微焦耳時，回收後的最終餘額 $B_{\text{final}}$ 滿足：

$$
B_{\text{final}} = \left(B_0 - \sum_{i=1}^{m} g_i\right) + \sum_{i=1}^{m} (g_i - s_i) = B_0 - \sum_{i=1}^{m} s_i \ge 0
$$

失控的“`YOLO` 模式”重試風暴絕無可能耗盡系統電源：一旦子儲備 $i$ 達到 $g_i - s_i = 0$，能力水龍頭就會在精確的指令邊界處確定性關閉（在我們的 `Anti-YOLO` 壓力測試框架中精確停在 `step 25 / 25`）。

<div id="33-binary-layout-of-waios-sls-zc1-extents-and-i16-jouleshape-headers" class="anchor-alias" aria-hidden="true"></div>

### 3.3 `WAIOS-SLS-ZC1` 區段與 `I16` `joule.shape` 頭部的二進位佈局

當現代 `DRAM` 頻寬超過 `100-800 GB/s` 時，為何反序列化一個僅 `41,824 B` 的張量在 `POSIX` 下卻要耗費 `85-112 µs`？在傳統的 `POSIX` + `GGUF` 或 `SafeTensors` 工作流中，開啟一個運算元需要跨越使用者/核心態邊界（`openat`、`fstat`、`read` 或非對齊 `mmap`），將變長 `JSON` 或鍵值頭部解析到 `malloc` 分配的字串對映表上，動態校驗形狀後設資料，然後再將打包權重塊複製到按 `64 B` 對齊的堆緩衝區中。

`WAIOS-SLS-ZC1` 透過直接在單級儲存內部強制實施固定且靜態對齊的能力區段契約，消除了每一步動態解析與記憶體複製：

| 位元組偏移 | 欄位識別符號 | 大小（`B`） | `ZeroCopyBlock64View::bind` 強制執行的結構不變式 |
|---|---|---|---|
| `0..8` | `magic`（`WSLSZC01`） | `8` | 固定 `64` 位線格式標記；任何位元組流或版本不匹配均在 `O(1)` 時間內中止 |
| `8..40` | `joule_shape`（`I16`） | `32` | 固定 `JouleOS` `I16` 描述符，編碼行數（`256`）、列數（`1024`）、`Block64` 塊數、`Q24` 全域性縮放因子，以及最壞情況週期/微焦耳上界 |
| `40..72` | `blake3_seal` | `32` | 在 `joule_shape || payload` 上計算的 `256` 位 `BLAKE3` 摘要；在記憶體區封存/掛載時一次性完成校驗 |
| `72..41,824` | `block64_payload` | `41,752` | 按 `64 B` 快取行對齊的 `0.461 BPW` `Block64` 查詢索引 + `u8` 行/列增益；原地直接定址（堆分配為 `0` `B`） |

由於 `ZeroCopyBlock64View<'a>` 在 `#![forbid(unsafe_code)]` 約束下直接從只讀 `seL4` 共享記憶體頁框或持久化 `JOUARENA` 的 `Handle<PSlice<u8>>` 借用 `&'a [u8]`，繫結操作僅需 **`2.92-5.07 ns`**（約 `10-18` 個處理器時鐘週期）即可完成切片長度、對齊、魔數與封存後設資料檢查，全程不觸發哪怕一次核心系統呼叫或堆分配器呼叫。

<div id="34-capability-retyping-iommu-skytensor-guards-and-cdt-zero-scrubbing" class="anchor-alias" aria-hidden="true"></div>

### 3.4 能力重定型、`IOMMU` `SkyTensor` 守衛與 `CDT` 清零擦洗

為確保不可信智慧體保護域無法篡改 `SLS` 區段或跨會話洩露敏感狀態，`Layer-0`（`sel4_and_federated_mesh.rs`）強制執行三項由硬體支撐的能力不變式：

1. **確定性 `Sel4UntypedArena` 夥伴重定型。** 系統不連結動態核心堆分配器（`kmalloc`），而是將一塊 `1,048,576 B`（`1 MiB`）的物理未定型記憶體區域 $U_0$ 確定性地切分為互不相交的能力槽：

$$
U_0 \xrightarrow{\text{retype}} \mathcal{C}_{\text{root}} \oplus \mathcal{T}_{\text{ai}} \oplus \mathcal{N}_{\text{doorbell}} \oplus \mathcal{E}_{\text{SLS}}(\text{perms} = \text{RO},\; 41{,}824\text{ B}) \oplus \mathcal{S}_{\text{scratch}}(32{,}992\text{ B})
$$

2. **硬體 `IOMMU` `(bdf, pasid)` `SkyTensor` `DMA` 隔離。** 當加速器（`GPU`、`NPU` 或 `NIC`）訪問某個 `SLS` 區段時，`IommuSkyTensorTable` 嚴格針對只讀物理頁範圍 `[base, base + 41,824)` 程式設計以 PCI `(bdf, pasid)` 為鍵的二階段 `VT-d` / `SMMUv3` 地址轉換表項。任何惡意寫入（向 `RO` 授權發起 `DMA_WRITE`）或越界讀取（`addr >= base + len`）在觸及宿主機 `DRAM` 之前就會立即觸發硬體故障。
3. **遞迴 `CDT` 撤銷與物理清零擦洗（`74,816 B`）。** 當智慧體會話終止或觸發其 `Cinder` 能量截斷時，撤銷其父 `CNode` 能力會遞迴遍歷能力派生樹中的每一個子頁框（橫跨張量頁與暫存頁共計 `74,816 B`），用 `0x00` 覆寫每一個位元組，驗證殘餘非零位元組數為零，隨後將夥伴塊合併回 $U_0$。

<div id="35-cross-repository-integration-matrix-waios--jouleos--jouledb" class="anchor-alias" aria-hidden="true"></div>

### 3.5 跨倉庫整合矩陣（`waiOS` + `JouleOS` + `JouleDB`）

不同於僅在獨立模擬器中評估的概念性作業系統方案，四重棧橫跨三個生產級 Rust 工作空間執行，並接受持續跨目標驗證（`Measured`）：

| 工作空間與模組 | 經驗證的目標環境 | 匯出的核心原語 | 經審計的不變式狀態 |
|---|---|---|---|
| **`JouleOS`**（`joule-energy`、`joule-os-engine-waios`、`joule-os-tcb`） | `x86_64`、`ARM64`（`Fairphone 6` `FP6`）、`--no-default-features` 裸機 | `CinderReserveBank`、`verify_and_reconcile_kulisch`、`WaiOsSlsRouterEngine` | `15 / 15` 項 `joule-os-tcb`（`I10`/`I11`）門檻全部通過；**Ring-0 程式碼量為 `28,001 / 50,000` `LoC`（新增 `+0` 行）** |
| **`waiOS`**（`waios-jouleos`、`cinder_and_zerocopy_sls`、`quadstack.rs`） | `Zen 5`、`M3 Ultra`、`Jetson Thor`、`x86_64-unknown-none`、`riscv64gc-unknown-none-elf` | `ZeroCopyBlock64View::bind`、`Sel4UntypedArena`、`IommuSkyTensorTable` | `#![no_std]` `#![forbid(unsafe_code)]`；`0` 位元 `Q24` 一致性（`b46ddf6f...4cef98`） |
| **`JouleDB`**（`joule-db-weights`、`joule-db-ledger`、`mesh-core`） | 多節點 `Linux` + `macOS` + `ARM64` 邊緣叢集 | `forward_simd_lut4_q24`、`ingest_jouleos_receipts_into_ledger`、`CALM` 流言 | `4,352` 位 Kulisch Merkle 守恆 + `250 / 250` `CALM` 收斂（`f4f89cf5...`） |

---

<div id="4-multi-host-empirical-evaluation-amd-zen-5-apple-m3-ultra-nvidia-jetson-thor" class="anchor-alias" aria-hidden="true"></div>

## 4. 多宿主機實證評估（`AMD Zen 5`、`Apple M3 Ultra`、`NVIDIA Jetson Thor`）

<div id="41-eliminating-the-posix-deserialization-tax-h1-verification" class="anchor-alias" aria-hidden="true"></div>

### 4.1 消除 `POSIX` 反序列化稅（`H1` 驗證）

將內嵌 `32 B` `I16` `joule.shape` 頭部與 `256` 位 `BLAKE3` 封存的 `41,824 B`（`256 × 1024` `Block64`）運算元直接透過 `ZeroCopyBlock64View::bind`（`WAIOS-SLS-ZC1`）對映，並與傳統 `POSIX` 檔案讀取加反序列化進行實測對比（`Measured`，`Signed Provenance · Self-Checked`）：

| 物理矽宿主機與架構 | 傳統 `POSIX` 冷反序列化 | `WAIOS-SLS-ZC1` 零複製繫結 | 冷繫結加速比（堆記憶體 `B`） | 冷載入 + `SIMD-LUT4` 推理（`POSIX` $\to$ `SLS`） | 端到端加速比 | 跨宿主機 `Q24` `BLAKE3` 摘要 |
|---|---|---|---|---|---|---|
| **`AMD Zen 5`**（`fw2`，`x86_64`） | `85.34 µs` | **`3.58 ns`** | **`23,852×`**（`0 B`） | `93.20 µs` $\to$ **`20.94 µs`** | **`4.45×`** | `b46ddf6f...4cef98`（**完全精確**） |
| **`Apple M3 Ultra`**（`build`，`ARM64`） | `91.98 µs` | **`2.92 ns`** | **`31,532×`**（`0 B`） | `100.86 µs` $\to$ **`20.30 µs`** | **`4.97×`** | `b46ddf6f...4cef98`（**完全精確**） |
| **`NVIDIA Jetson Thor`**（`thor`，`ARM64`） | `111.73 µs` | **`5.07 ns`** | **`22,029×`**（`0 B`） | `124.36 µs` $\to$ **`29.07 µs`** | **`4.28×`** | `b46ddf6f...4cef98`（**完全精確**） |

![雙面板架構與硬體能耗對比圖。左面板：融合 Layer-0 seL4 Microkit 2.1.0 Untyped/IOMMU/CDT 隔離、Layer-1 JouleOS 不足 50k LoC 能力核心（新增 +0 Ring-0 LoC）、Layer-2 位於 1 MiB PD 內的 waiOS 0.461 BPW SIMD-LUT4，以及 Layer-3 JouleDB JOUARENA + CALM 半格網格的四層四重棧架構。右面板：Cinder 受控級聯對比 Rutgers AIOS 式 24 步逐條話語 LLM 排程在 Jetson Thor TI INA238 measured_j（降低 17.09x，從 9.466 J 降至 0.554 J）、Apple M3 Ultra XNU AMU reported_j（其行程的 CPU 能耗，15.47x）與 AMD Zen 5 Linux RAPL reported_j（8.90x）上的實測能耗與延遲驟降。](/figures/post-posix-single-level-store/quadstack-cinder-containment.svg)

*圖 2. 左：統一的四層四重棧架構（向 `28,001` 行 `JouleOS` 核心新增 `+0` 行 Ring-0 程式碼）。右：在 `128` 條意圖上，`Cinder` 受控級聯相比逐條話語 `AIOS` `LLM` 排程的硬體能耗與延遲降幅，同時將 `TI INA238` `measured_j` 與 `XNU AMU` 及 `Linux RAPL` 的 `reported_j` 嚴格分離。另提供 [PNG 副本](/figures/post-posix-single-level-store/quadstack-cinder-containment.png)。*

<div id="42-contained-cascade-vs-per-call-aios-scheduling--sel4-microkit-pd-execution-h2--h3" class="anchor-alias" aria-hidden="true"></div>

### 4.2 受控級聯對比逐呼叫 `AIOS` 排程及 `seL4` `Microkit` `PD` 執行（`H2` 與 `H3`）

在包含 `128` 條意圖的測試流上（其中 `112` 條由確定性 `PreClassifier` 以 `0 pJ` 神經開銷直接匹配，`16` 條模糊升級請求在單趟 `Tier-A` `ZeroCopyBlock64View` `SIMD-LUT4` 中解析，`8` 條執行生成式 `Tier-B` 槽位提取），與每條話語均執行 `24` 步 `LLM` 排程的 `AIOS` 模式進行實測對比（`Measured`）：

| 矽宿主機與遙測等級 | `AIOS` 逐呼叫延遲 $\to$ 受控級聯 | 延遲加速比 | `AIOS` 能耗 $\to$ 受控級聯 | 硬體焦耳降幅 | 隔離 `seL4` `PD` `SIMD-LUT4`（`1,000` 次呼叫） | `IOMMU` / `徽章` / `74,816 B` `CDT` 擦洗 |
|---|---|---|---|---|---|---|
| **`NVIDIA Jetson Thor`**（`TI INA238` **`measured_j`**） | `356.82 ms` $\to$ **`22.77 ms`** | **`15.67×`** | `9.466 J` $\to$ **`0.554 J`** | **`measured_j` 降低 `17.09×`** | **`29.25 µs/次`**（`659.2 µJ/次` `measured_j`） | `RO`+`OOB` 已攔截 · `0xDEAD` 已攔截 · `100%` 清零 |
| **`Apple M3 Ultra`**（`XNU AMU` `reported_j`，其行程的 CPU 能耗） | `248.65 ms` $\to$ **`15.84 ms`** | **`15.69×`** | `1.244 J` $\to$ **`0.080 J`** | **`reported_j` 降低 `15.47×`** | **`22.16 µs/次`**（能耗數值已撤回） | `RO`+`OOB` 已攔截 · `0xDEAD` 已攔截 · `100%` 清零 |
| **`AMD Zen 5`**（`Linux RAPL` `reported_j`） | `276.89 ms` $\to$ **`21.06 ms`** | **`13.15×`** | `19.464 J` $\to$ **`2.188 J`** | **`reported_j` 降低 `8.90×`** | **`20.58 µs/次`**（`873.7 µJ/次` `reported_j`） | `RO`+`OOB` 已攔截 · `0xDEAD` 已攔截 · `100%` 清零 |

在對抗性無限重試注入（`Anti-YOLO` 測試）下，`CinderReserveBank` 在全部三臺宿主機上均於第 `25 / 25` 步確定性地截停了惡意智慧體，並保持 `I1`/`I9` 微焦耳精確守恆；同時 `15 / 15` 項 `joule-os-tcb`（`I10`/`I11`）門檻驗證透過了 **`28,001 / 50,000` 行 Ring-0 程式碼**（新增 `+0` 行）。

<div id="43-crash-atomic-jouarena-persistence-and-calm-250--250-fleet-convergence-h4" class="anchor-alias" aria-hidden="true"></div>

### 4.3 崩潰原子 `JOUARENA` 持久化與 `CALM` `250 / 250` 叢集收斂（`H4`）

1. **崩潰原子零複製 `JOUARENA`（`I14`）：** 透過 `Arena::transaction`（`Handle<PSlice<u8>>`）提交 `WAIOS-SLS-ZC1` 區段、在事務中途注入模擬斷電故障（觸發 `ArenaError::Unpersisted` 撤銷日誌回滾）、透過 `Arena::mount` 冷重掛載，並直接在持久化記憶體區切片上執行 `infer_zero_copy_from_jouarena`，全程使用 **`0` 個 `unsafe` 塊**，且產生了 **`0` 位元 `Q24` 漂移**（`Measured`）。
2. **混沌 `CALM` `JoinSemilattice` 收斂與 `I17` 校準門檻：** 在橫跨 `Zen 5`、`M3 Ultra`、`Jetson Thor` 以及一個未經校準的雲端 `GPU` 節點（`calibrated = false`）、每輪帶 `3×` 流言重複的 `250` 組隨機資料包亂序置換中，**`250 / 250`（`100.0%`）個副本在 `0` 屏障條件下完全收斂**至相同的 `BLAKE3` 叢集摘要 `f4f89cf57d4941721fc5209e358b3babef498d9c658c428d801a740ffc99212d`，確定性地拒絕了未經校準的節點（`I17`），並選出了範例中所寫能耗數值最低的節點。

---

<div id="5-architectural-synthesis--six-axis-comparison-across-operating-system-paradigms" class="anchor-alias" aria-hidden="true"></div>

## 5. 架構綜合：跨作業系統正規化的六軸對比

<div id="51-formal-jouarena-crash-recovery-semantics-and-ephemeral-intent-surfaces" class="anchor-alias" aria-hidden="true"></div>

### 5.1 形式化 `JOUARENA` 崩潰恢復語義與瞬態意圖 `Surface`

為了在不犧牲斷電永續性的前提下同時取代 `POSIX` 扁平檔案持久化與臃腫的桌面應用程序，`JOUARENA`（`I14`）將持久記憶體建模為一列帶有紀元戳與撤銷日誌的記憶體區狀態序列 $\mathcal{A}_e$。每一個可變事務 $T: \mathcal{A}_e \to \mathcal{A}_{e+1}$ 在翻轉原子紀元提交字之前，都會預先暫存一條撤銷記錄 $U_e$ 與一個 `BLAKE3` 封存摘要 $h_{e+1}$：

$$
\operatorname{Recover}(\mathcal{A}_{\text{raw}}) = \begin{cases}
\mathcal{A}_{e+1}, & \text{if } \text{commit\_epoch} = e + 1 \land \operatorname{BLAKE3}(\mathcal{A}_{e+1}) = h_{e+1}, \\
\operatorname{ApplyUndo}(\mathcal{A}_{\text{raw}}, U_e) = \mathcal{A}_e, & \text{otherwise (`ArenaError::Unpersisted`).}
\end{cases}
$$

```rust
// Zero-copy capability bind over durable JOUARENA or seL4 RO shared memory (#![forbid(unsafe_code)])
pub fn bind<'a>(sls_extent: &'a [u8]) -> Result<ZeroCopyBlock64View<'a>, SlsBindError> {
    if sls_extent.len() < 72 || &sls_extent[0..8] != b"WSLSZC01" {
        return Err(SlsBindError::InvalidMagicOrLength);
    }
    let shape = JouleShapeHeader::decode_le(&sls_extent[8..40])?;
    let expected_seal = &sls_extent[40..72];
    Ok(ZeroCopyBlock64View { shape, expected_seal, payload: &sls_extent[72..] })
}
```

由於 $\mathcal{A}_e$ 內部已提交的 `WAIOS-SLS-ZC1` 區段絕不會被原地覆寫（更新操作會將新槽位提升為 $e \to e + 1$，並支援以 $O(1)$ 開銷回滾至已合併基線槽位），因此在紀元 $e$ 讀取 `&'a [u8]` 切片的活躍 `seL4` 保護域無需任何讀寫鎖，也絕不會觀測到撕裂寫（torn writes）。

在人機介面（`HMI`）邊界處，這一單級儲存徹底消除了*“過去之現在”*在主觀定製開發者平鋪式 Shell（`Omarchy`）與失控智慧體迴圈之間的兩難取捨：

1. **以瞬態意圖 `Surface` 取代環境許可權常駐程序。** 互動請求不再啟動攜帶 `$USER` 憑據執行的常駐 `Electron` 或 `POSIX` 程序，而是具象化為一個能力受限的 `Surface`，嚴格繫結至為該任務明確授權的 `JOUARENA` 控制代碼與 `CinderReserveBank` 微焦耳水龍頭。
2. **嚴格執行 `Proposer != Disposer`（`PIN 1..6`）。** 神經模型（`Tier-A` `SIMD-LUT4` 或 `Tier-B` 生成式槽位提取器）僅能輸出結構化的候選動作；確定性的零模型 `Disposer` 提交門檻必須在任何外部可見的狀態轉移提交之前，先行校驗能力徽章、`IOMMU` 邊界與微焦耳餘額。
3. **零外洩本地優先索引。** 對使用者文件與運算元能力的語義召回透過 `JouleDB` 的 `10,000` 位 `BinaryHV` 聯想記憶在 Ring 3 內完成（Ring-0 堆分配為 `0` 位元組，外發雲端 `API` 呼叫為 `0` 次），在不引發核心 `OOM` 或憑據暴露的前提下兌現了早期 `ai-os` `NeuralFS` 的設計初衷。

<div id="52-six-axis-operating-system-comparison-matrix" class="anchor-alias" aria-hidden="true"></div>

### 5.2 六軸作業系統對比矩陣

表 5.2 綜合對比了第 1 至第 4 節所審計的五類作業系統正規化在結構、安全、儲存、數值計算與熱力學五個維度上的特性：

| 架構對比軸 | 1 · 傳統單體 `POSIX`（`Linux`、`NT`、`XNU`） | 2 · 環境 Shell 智慧體發行版（`Omarchy v4` “`YOLO` 模式”） | 3 · 使用者態 `LLM` 排程器（`Rutgers AIOS` / `GUI` 雲端封裝） | 4 · 安全 Rust `POSIX` 框核心（`Asterinas` / `Redox`） | 5 · 後 `POSIX` 四重棧（`seL4` + `JouleOS` + `waiOS` + `JouleDB`） |
|---|---|---|---|---|---|
| **特權 Ring-0 `TCB`** | `30M-60M` `LoC` `C`/`C++`（驅動、`VFS`、網路均在 Ring 0） | `Hyprland` 底層仍為未改動的約 `40M` `LoC` `Linux` 核心 + `systemd` | 未改動的約 `40M` `LoC` `Linux` 核心 + Python/Redis 使用者態守護程序 | 精簡 `OSTD` `unsafe` 核心，但耦合了 `200+` 個 `POSIX` 系統呼叫 | 形式化驗證 `seL4` + **`28,001` `LoC`（`x86_64`）/ `36,828` `LoC`（`FP6`）**（低於 `50k` `I11` 上限，**Ring-0 新增 `+0` `LoC`**） |
| **許可權模型與智慧體隔離** | 環境 `UID`（`$USER` 可讀 `~/.ssh`、令牌與套接字） | `Proposer == 環境 POSIX Shell`；單次提示注入即可接管 `$USER` | `Proposer == Disposer`；易受提示注入的 `LLM` 直接排隊系統呼叫 | `POSIX` 檔案描述符背後的程序/能力混合體 | 硬體 `seL4` `PD`（被動門檻上可寫共享對映為 `0`）、`IOMMU` `RO` `DMA`、`0xDEAD` 徽章守衛、`74,816 B` `CDT` 清零擦洗 |
| **運算元與狀態儲存** | 位元組流 `VFS`（`85.34-111.73 µs` 冷反序列化，伴隨堆複製） | 位元組流 `POSIX` 檔案之上的 `Btrfs` + `Limine/Snapper` 快照 | Python 堆 + Redis `JSON`/張量序列化 | `POSIX` `VFS` 頁快取 + Rust `std` 堆解析 | **`WAIOS-SLS-ZC1`（`2.92-5.07 ns` 零複製繫結，快 `22,029×-31,532×`，堆記憶體為 `0` `B`）** + 崩潰原子 `JOUARENA`（`I14`） |
| **意圖分發與延遲** | 手動啟動應用 / Shell 指令碼 | 人類平鋪式 UX + 雲端 `CLI` 智慧體迴圈（每輪 `100 ms-10 s`） | 每條話語 `24` 步 `LLM`（`128` 條意圖耗時 `248.65-356.82 ms`） | 原生 Rust 系統呼叫（無內建意圖級聯） | `0 pJ` `PreClassifier` $\to$ `20-29 µs` `0.461 BPW` `Tier-A` `SIMD-LUT4` $\to$ `Tier-B`（**快 `13.15×-15.69×`**：`15.84-22.77 ms`） |
| **能量核算與截斷** | 粗糙的 `ACPI`/`EAS` 啟發式調節；逐智慧體焦耳上限為 `0` | 失控智慧體迴圈期間無上限消耗宿主機 CPU/電池/API 額度 | **矽晶片焦耳高出 `8.90×-17.09×`**（Thor `INA238` `measured_j` 為 `9.466 J`） | 未予核算（核心焦耳儲備數為 `0`） | 前瞻性 `CinderReserveBank`（`I8`/`I9` 在第 `25/25` 步精確截斷，**Thor `INA238` `measured_j` 僅 `0.554 J`**）+ `4,352` 位 Kulisch Merkle 賬本 |
| **跨 ISA 確定性** | 未固定順序導致 `AVX-512`、`NEON`、`RVV` 間浮點漂移 | 雲端模型與宿主機 `libm` 均不具確定性 | 隨機 `FP16`/`BF16` GPU 詞元取樣 | 標準 Rust `f32`/`f64` 目標平臺語義 | 跨 `11` 種 ISA 實現 **`0` 位元 `Q24` 與 `Ring R8` 一致性（`b46ddf6f...4cef98`）** + `250 / 250` `0` 屏障 `CALM` 叢集收斂 |

---

<div id="6-containment-under-prompt-injection-vs-linux-namespaces-cgroups-and-landlock" class="anchor-alias" aria-hidden="true"></div>

## 6. 提示注入下的隔離遏制：對比 Linux 名稱空間、`cgroups` 與 `Landlock`

系統工程界常見的一種質疑是：既然 `Linux` 已經提供了使用者名稱空間、`seccomp-bpf`、`Landlock` 與 `cgroups v2`，後 `POSIX` 能力核心與單級儲存是否仍有必要？針對自主智慧體威脅模型對這兩種路徑進行評估，可以清晰分離出 `Linux` 沙箱無法彌合的四大結構性缺口（`Literature / Reported` 與 `Measured`）：

<div id="61-four-structural-gaps-of-retrofitted-posix-sandboxes" class="anchor-alias" aria-hidden="true"></div>

### 6.1 改裝型 `POSIX` 沙箱的四大結構性缺口

1. **核心攻擊面耦合（`seccomp` 與使用者名稱空間）。** 容器執行時與非特權使用者名稱空間共享宿主機約 `40M` 行的單體 `Linux` Ring-0 核心（`io_uring`、`netfilter`、`ebpf`、`VFS` 檔案系統），其中層出不窮的提權漏洞屢屢繞過使用者態過濾器。相比之下，`seL4` [4] 提供了經形式化驗證的能力核心（約 `10k` `LoC` `C` 程式碼），並配以 `JouleOS` 僅 `28,001` 行的能力層（Ring-0 驅動/模型程式碼為 `+0` `LoC`）。
2. **反序列化稅原封未動。** 即便把 `Python` 或 `Rust` 推理工作程序包裹在 `Landlock` + `seccomp` 內，每一次運算元冷載入依然被迫穿過 `POSIX` 位元組流解析（耗費 `85.34-111.73 µs`，對比 `WAIOS-SLS-ZC1` 繫結的 `2.92-5.07 ns`）。
3. **掛鐘 CPU 配額對比物理微焦耳守恆。** Linux `cgroups v2` 的 `cpu.max` 僅對掛鐘時間片做節流，無法區分低功耗標量休眠與滿功耗 `AVX-512` 或獨立 `GPU` `DMA` 突發脈衝（相同指令數下的物理 `DRAM` 能耗差異可達 `10.36×` [16]）。`CinderReserveBank`（`I8`/`I9`）則直接扣減經校準的硬體微焦耳（`TI INA238` `measured_j` 或 `RAPL`/`AMU` `reported_j`），並在預算耗盡的精確時刻撤銷能力水龍頭。
4. **會話後物理 `RAM` 資料殘留。** 標準 `POSIX` 的 `munmap` 與程序退出將記憶體頁歸還給核心夥伴分配器時，並不會在加速器可見的 `DMA` 視窗上立即執行同步清零校驗；而 `Sel4UntypedArena` 的 `revoke_cdt_and_zeroize` 則會在記憶體塊合併前確定性地擦洗並校驗全部 `74,816 B`。

<div id="62-blast-radius-comparison-under-adversarial-agent-compromise" class="anchor-alias" aria-hidden="true"></div>

### 6.2 對抗性智慧體失陷下的爆炸半徑對比

假設一份不可信的外部文件或工具輸出向當前活躍的智慧體輪次注入了對抗性指令。設 $\mathcal{B}(\text{env})$ 表示失陷提議者所能觸及的最壞情況狀態、憑據與能量爆炸半徑：

$$
\mathcal{B}_{\text{YOLO}} = \bigl(\text{All } \$USER \text{ files/keys},\; \text{Unbounded socket egress},\; \text{Unbounded battery/API } J\bigr)
$$

$$
\mathcal{B}_{\text{QuadStack}}(g_i) = \bigl(\text{Read-only } \mathcal{E}_{\text{SLS}},\; 0 \text{ writable shared maps},\; 0 \text{ unbadged IPC},\; \Delta E \le g_i\;\mu\text{J}\bigr)
$$

| 注入智慧體上下文的威脅向量 | 環境 `POSIX` “`YOLO` 模式”後果 | 改裝型 `Linux` 容器（`seccomp` + `cgroups`） | 後 `POSIX` 四重棧（`seL4` + `JouleOS` + `waiOS`） |
|---|---|---|---|
| **1 · 竊取 `~/.ssh` 或雲端憑據** | 在 `$USER` `UID` 下立即得手 | 僅當繫結掛載顯式排除了工作區機密時才可阻斷 | 不可達：`PD` 持有 `0` 個環境 `VFS` 或網路能力 |
| **2 · 篡改記憶體中共享的模型權重** | 直接覆寫可寫使用者檔案或 `mmap` 對映 | 只讀掛載可阻斷，但宿主機核心 `VFS` 仍暴露在外 | 硬體故障：`SLS` 在 `CapDL` 中對映為 `RO` + `IOMMU` `RO` `DMA` 守衛 |
| **3 · 偽造對端核心 / 賬本 `IPC` 通道** | 在 `$USER` 下允許本地套接字寫入 | 需額外部署逐套接字令牌守護程序 | 核心拒絕：無徽章 `0xDEAD` `IPC` 在硬體/核心層直接丟棄 |
| **4 · 無限工具/推理重試耗電風暴** | 耗盡筆記本電池或雲端詞元預算 | `cpu.max` 僅放慢掛鐘速率；`GPU` 功耗無上限 | 精確停在第 `25 / 25` 步（`g_i = 0`）；`I1`/`I9` 守恆精度達 `1 µJ` |
| **5 · 跨租戶 `RAM` 殘留窺探** | 存在堆記憶體複用或延遲頁清零風險 | 核心 `init_on_free` 為可選項（伴隨效能開銷） | `74,816 B` `CDT` 同步清零擦洗（`100%` 校驗為 `0x00`） |

<div id="63-multi-device-sovereign-state-replication-without-cloud-brokers" class="anchor-alias" aria-hidden="true"></div>

### 6.3 無需雲端代理的多裝置主權狀態複製

在*“過去之現在”*的作業系統封裝層中，跨開發者工作站、邊緣機器人控制器與移動手機同步智慧體記憶，通常需要將序列化的 `JSON` 或向量資料庫快照路由經過中心化的多租戶雲端代理，從而再次引入反序列化延遲與憑據外洩風險。而在四重棧下，由於每一個 `WAIOS-SLS-ZC1` 區段均不可變，且透過內嵌的 `256` 位 `BLAKE3` 封存（`offset 40..72`）實現自認證，對等裝置可直接透過加密點對點通道同步狀態：

1. **內容定址增量傳輸。** 對等節點僅交換活躍 `JOUARENA` 槽位表的 `32 B` `BLAKE3` 摘要；接收端裝置上已駐留的區段可在 `2.92-5.07 ns` 內原地繫結，網路傳輸量為零。
2. **無屏障 `CALM` 後設資料合併。** 單調能力索引、`BinaryHV` 聯想記憶與經 `I17` 校準的能量畫像透過 `JoinSemilattice::join` 按任意到達順序在本地合併，在無需雲端協調器的情況下使全部 `250 / 250` 組受測多宿主機流言排程收斂至 `f4f89cf57d4941721fc5209e358b3babef498d9c658c428d801a740ffc99212d`。
3. **精確分散式能量對賬。** 跨裝置的 `LedgerEnergyReceipt` 批次先摺疊進 `4,352` 位 Kulisch 超級累加器（`verify_and_reconcile_kulisch`），隨後再向 `JouleDB` 提交 `SHA-256` Merkle 根，在絕不將不同遙測等級相加的前提下，跨異構 `TI INA238`（`measured_j`）與 `RAPL`/`AMU`（`reported_j`）賬本嚴格保持滿足結合律的精確性。

---

<div id="7-falsification-criteria-and-open-engineering-boundaries" class="anchor-alias" aria-hidden="true"></div>

## 7. 證偽準則與開放工程邊界

本文的每一項架構主張均配有一項具體的反駁檢驗（`SLS-F1` 至 `SLS-F6`）及明確的開放工程邊界：

| 證偽器編號 | 受檢主張 | 具體反駁條件 | 當前實證狀態與開放邊界 |
|---|---|---|---|
| **`SLS-F1`** · *零複製對齊與完整性門檻* | `ZeroCopyBlock64View::bind` 在 `< 10 ns` 內以 `0` 次堆分配繫結 `WAIOS-SLS-ZC1` 切片，同時拒絕損壞或未對齊的區段 | 任何未對齊指標、截斷切片、遭篡改的 `I16` `joule.shape` 頭部或 `BLAKE3` 不匹配成功完成繫結或觸發未定義行為 | 已驗證 `#![forbid(unsafe_code)]` 切片邊界 + `BLAKE3` 校驗（初始封存校驗後的熱繫結為 `2.92-5.07 ns`；首次缺頁時的冷密碼學雜湊掃描按 $O(|E|)$ 線性擴充套件） |
| **`SLS-F2`** · *傳統 `POSIX` 相容性邊界* | 現有未移植的 `POSIX` 編譯器與工具（`git`、`clang`、`rustc`）仍預期位元組流檔案 | 在缺失 `VFS` 且無相容墊片時直接執行未移植的 `POSIX` 開發者工具鏈會失敗 | 透過將傳統 `Linux` 使用者態隔離在二階段 `seL4` 虛擬機器內顯式處理（[`/papers/sel4-heterogeneous-hil-consensus/`](/papers/sel4-heterogeneous-hil-consensus/) 中的 `3` 個隔離 `VM`），而原生智慧體直接使用 `WAIOS-SLS-ZC1` |
| **`SLS-F3`** · *前瞻性 `Cinder` 儲備可靠性* | `CinderReserveBank`（`I8`/`I9`）阻止任何子智慧體超出其受委託微焦耳上限，並在撤銷時精確守恆 `I1` | 任何併發細分、下溢或 `CDT` 撤銷發生 `>= 1 µJ` 的洩漏或重複計數，或允許執行越過第 `25 / 25` 步 | 已透過 Rust 屬性測試與無選擇公理 `Lean 4.36.0` 證明（`0` 個 `sorry`）驗證；物理硬體中斷延遲會引入有界的越閾值指令滑移（約 `1-5 µs`），由保護儲備額度予以衝抵 |
| **`SLS-F4`** · *`PreClassifier` 路由召回率* | `0 pJ` 的 `PreClassifier -> Tier-A -> Tier-B` 級聯在將焦耳消耗降低 `8.90×-17.09×` 的同時保持語義任務準確率 | 模糊的自然語言對抗性表述被錯誤截留在 `PreClassifier` 或 `Tier-A` 中，而未升級至 `Tier-B` | 基於置信度閾值的棄權機制會將不確定輸入升級至 `Tier-B`；在開放式多輪對話上校準棄權閾值仍是活躍的評估前沿 |
| **`SLS-F5`** · *`TCB` 程式碼行數上限（`I11`）* | 引入神經隔離、`SLS`、`JOUARENA` 與 Kulisch 賬本絕不會將 `joule-os-kernel` 推高至 `50,000` `LoC` 以上 | 任何功能提交使 Ring-0 `joule-os-kernel` 超過 `50,000` `LoC`，或向 `waios-*` Ring-3 crate 引入 `unsafe` 程式碼 | `15 / 15` 項 `joule-os-tcb` CI 門檻在 `28,001` `LoC`（`x86_64`）與 `36,828` `LoC`（`Fairphone 6`）下全部通過，Ring-0 新增程式碼 `+0` 行 |
| **`SLS-F6`** · *非單調事務協調* | `CALM` `JoinSemilattice` 收斂（`0` 屏障）嚴格僅適用於單調狀態更新 | 將無屏障 `CALM` 流言直接用於非單調操作（如排他性庫存扣減或金鑰吊銷）會導致腦裂異常 | 由 `CALM` 定理 [17] 嚴格劃界：單調遙測/路由狀態採用 `0` 屏障半格（`250 / 250` 收斂），而非單調槽位提升/回滾則步進顯式紀元屏障（`tx_epoch`） |

---

<div id="references" class="anchor-alias" aria-hidden="true"></div>

## 參考文獻

<ol data-refs>
<li>J. H. Saltzer and M. D. Schroeder, "The protection of information in computer systems," <i>Proceedings of the IEEE</i> 63(9), pp. 1278-1308, 1975; M. S. Miller, K.-P. Yee, and J. Shapiro, "Capability myths demolished," Technical Report SRL2003-02, Johns Hopkins University Systems Research Laboratory, 2003.</li>
<li>Omarchy Project (Basecamp / 37signals open-source developer Linux distribution), <i>Omarchy v4 ("Quattro"): Arch Linux, Hyprland, Quickshell, Limine/Snapper, and coding-agent shell integration</i>, release documentation, 2025-2026. https://omarchy.org</li>
<li>K. Mei, X. Zhu, W. Xu, W. Hua, M. Jin, Z. Li, S. Xu, R. Ye, Y. Ge, and Y. Zhang, "AIOS: LLM Agent Operating System," in <i>Conference on Language Modeling (COLM) / arXiv:2403.16971</i>, Rutgers University, 2024-2025. https://arxiv.org/abs/2403.16971</li>
<li>G. Klein, K. Elphinstone, G. Heiser, J. Andronick, D. Cock, P. Derrin, D. Elkaduwe, K. Engelhardt, R. Kolanski, M. Norrish, T. Sewell, H. Tuch, and S. Winwood, "seL4: Formal verification of an OS kernel," in <i>Proceedings of the ACM SIGOPS 22nd Symposium on Operating Systems Principles (SOSP)</i>, pp. 207-220, 2009. doi:10.1145/1629575.1629596</li>
<li>R. Gu, Z. Shao, H. Chen, X. N. Wu, J. Kim, V. Sjöberg, and D. Costanzo, "CertiKOS: An extensible architecture for building certified concurrent OS kernels," in <i>12th USENIX Symposium on Operating Systems Design and Implementation (OSDI)</i>, pp. 653-669, 2016.</li>
<li>C. Biffle, B. Cantrill, et al., <i>Oxide Hubris: A small open-source Rust microcontroller operating system for deeply embedded root-of-trust systems</i>, Oxide Computer Company, 2021-2026. https://hubris.oxide.computer</li>
<li>X. Peng, et al., "Asterinas: A Linux ABI-compatible, general-purpose Rust framekernel OS with a small and sound OSTD trusted computing base," in <i>USENIX ATC / EuroSys</i> technical reports, 2024-2026. https://asterinas.github.io</li>
<li>K. Boos, N. Liyanage, R. Ijaz, and L. Zhong, "Theseus: An experiment in operating system structure and state management," in <i>14th USENIX Symposium on Operating Systems Design and Implementation (OSDI)</i>, pp. 1-19, 2020.</li>
<li>H. Chen, et al., "Microkernel goes general: Performance and compatibility in the HongMeng production microkernel," in <i>18th USENIX Symposium on Operating Systems Design and Implementation (OSDI)</i>, pp. 465-485, 2024; Fuchsia Project, <i>Zircon Kernel Concepts and Handle Capabilities</i>, 2024-2026.</li>
<li>D. Bittman, P. Alvaro, P. Mehra, D. D. E. Long, and E. L. Miller, "Twizzler: A data-centric OS for non-volatile memory," in <i>USENIX Annual Technical Conference (ATC)</i>, pp. 65-80, 2020.</li>
<li>G. C. Hunt and J. R. Larus, "Singularity: Rethinking the software stack," <i>ACM SIGOPS Operating Systems Review</i> 41(2), pp. 37-49, 2007. doi:10.1145/1243418.1243424</li>
<li>A. Baumann, P. Barham, P.-E. Dagand, T. Harris, R. Isaacs, S. Peter, T. Roscoe, A. Schüpbach, and A. Singhania, "The multikernel: A new OS architecture for scalable multicore systems," in <i>Proceedings of the ACM SIGOPS 22nd Symposium on Operating Systems Principles (SOSP)</i>, pp. 29-44, 2009. doi:10.1145/1629575.1629579</li>
<li>H. Zeng, C. S. Ellis, A. R. Lebeck, and A. Vahdat, "ECOSystem: Managing energy as a first class operating system resource," in <i>10th International Conference on Architectural Support for Programming Languages and Operating Systems (ASPLOS)</i>, pp. 123-132, 2002.</li>
<li>A. Roy, S. M. Rumble, R. Stutsman, P. Levis, D. Mazières, and N. Zeldovich, "Energy management in mobile devices with the Cinder operating system," in <i>Proceedings of the Sixth European Conference on Computer Systems (EuroSys)</i>, pp. 139-152, 2011. doi:10.1145/1966445.1966459</li>
<li>Open Interface Engineering, "The Search for JouleOS: Capability Microkernel, Prospective Cinder Reserves, and Crash-Atomic JOUARENA," <code>joule-os-sota</code> and <code>hardware-invariance</code> Horizons <code>waiOS-H37</code>-<code>waiOS-H38</code>, 2026. <a href="/products/jouleos/">/products/jouleos/</a></li>
<li>Open Interface Engineering, "Clean-Room Core vs. Drop-In Standards Bridge (`Kit #9`: Wasmtime fuel vs. 10.36x physical DRAM RAPL divergence)," 2026. <a href="/standards/">/standards/</a></li>
<li>J. M. Hellerstein and P. Alvaro, "Keeping CALM: When distributed consistency is easy," <i>Communications of the ACM</i> 63(9), pp. 72-81, 2020. doi:10.1145/3369736</li>
</ol>
