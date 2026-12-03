---
title: "三體解決方案"
deck: "將關於計算失效的介面診斷轉化為工程處方：橫跨人、軟體（作為編碼理論的語言）以及作為約束與選擇主體的硬體構建有向迴圈，藉助語言星座與週期棧加以度量，以焦耳與蘭道爾倍數定價，並彌合意圖-語言、語言-織物與市場選擇三大鴻溝。"
source: three-body-solution
lang: zh-Hant
complete: true
---

<div id="the-three-body-solution" class="anchor-alias" aria-hidden="true"></div>

<ul id="terms" class="sr-only" aria-label="已定義的縮略語與縮寫">
  <li>AGI: 通用人工智慧（Artificial General Intelligence）</li>
  <li>AGX: 自主機器圖形與計算模組（Autonomous Machines Graphics and Compute Module）</li>
  <li>AMI: 美國微系統公司（American Microsystems, Inc.）</li>
  <li>FORM: 符號演算系統 FORM（Symbolic Manipulation System FORM）</li>
  <li>GF180: GlobalFoundries 180 奈米開放工藝節點</li>
  <li>GP: 數論計算器 GP（Gallery of Number Theory Calculator GP）</li>
  <li>IEEE: 電氣與電子工程師協會（Institute of Electrical and Electronics Engineers）</li>
  <li>KB: 千位元組（Kilobyte）</li>
  <li>NVIDIA: NVIDIA 加速計算硬體</li>
  <li>PARI: PARI 數論計算機代數系統</li>
  <li>SG13G2: IHP 130 奈米 SiGe BiCMOS 開放工藝節點</li>
  <li>SKY130: SkyWater 130 奈米開放 CMOS 工藝節點</li>
  <li>API: 應用程式程式設計介面（Application Programming Interface）</li>
  <li>ASIC: 專用積體電路（Application-Specific Integrated Circuit）</li>
  <li>AST: 抽象語法樹（Abstract Syntax Tree）</li>
  <li>BLAKE3: BLAKE3 密碼學雜湊函式</li>
  <li>BLC: 二進位 λ 演算（Binary Lambda Calculus）</li>
  <li>BOND: BondWord 組合式介面證偽器家族（BondWord compositional interface falsifier family）</li>
  <li>C2: 良基迴圈變元與時鐘原子</li>
  <li>C4: 顯式快速失敗守衛原子</li>
  <li>C25: Texas Instruments TMS320C25 數字訊號處理器</li>
  <li>CAS: 比較並交換協調與內容定址儲存（Compare-And-Swap coordination and Content-Addressed Storage）</li>
  <li>CDC: 變更資料捕獲與跨時鐘域轉換（Change-Data-Capture and Clock-Domain Crossing）</li>
  <li>CI: 置信區間（Confidence Interval）</li>
  <li>CID: 內容識別符號（Content Identifier）</li>
  <li>CLBG: 計算機語言基準測試博弈（Computer Language Benchmarks Game）</li>
  <li>CMOS: 互補金氧半導體（Complementary Metal-Oxide-Semiconductor）</li>
  <li>CPU: 中央處理器（Central Processing Unit）</li>
  <li>DAG: 有向無環圖（Directed Acyclic Graph）</li>
  <li>DBSP: 資料庫流處理器增量檢視維護（Database Stream Processor incremental view maintenance）</li>
  <li>DC: 直流電（Direct Current）</li>
  <li>DFS: 深度優先搜尋（Depth-First Search）</li>
  <li>DOI: 數字物件識別符號（Digital Object Identifier）</li>
  <li>DRAM: 動態隨機存取記憶體（Dynamic Random-Access Memory）</li>
  <li>DSP: 數字訊號處理（Digital Signal Processing）</li>
  <li>E0: 能力與邊界守衛原子</li>
  <li>E1: 輸入域守衛原子</li>
  <li>E2: 效應包絡守衛原子</li>
  <li>E3: 資源配額守衛原子</li>
  <li>E4: 隔離邊界守衛原子</li>
  <li>E5: 機密清零原子</li>
  <li>E7: 證明守衛原子</li>
  <li>EARS: 面向需求的簡易語法方法（Easy Approach to Requirements Syntax）</li>
  <li>ECST: 歐洲語音技術會議（European Conference on Speech Technology）</li>
  <li>EDN: 電子設計新聞（Electrical Design News）</li>
  <li>FFT: 快速傅立葉變換（Fast Fourier Transform）</li>
  <li>FNV: Fowler-Noll-Vo 雜湊</li>
  <li>FPGA: 現場可程式設計門陣列（Field-Programmable Gate Array）</li>
  <li>G0: 原始節點型別粒度或常數時間查詢檔位</li>
  <li>G1: 規範化構造名稱粒度</li>
  <li>G2: 概念詞庫粒度</li>
  <li>G3: 語義層粒度</li>
  <li>G4: 有界驗證第四環</li>
  <li>GC: 垃圾回收（Garbage Collection）</li>
  <li>GEMM: 通用矩陣乘法（General Matrix Multiply）</li>
  <li>GF: 結構欄位角色簽名粒度</li>
  <li>HIL: 硬體在環（Hardware-in-the-Loop）</li>
  <li>HLDS: 高層資料結構（High-Level Data Structure）</li>
  <li>HMI: 人機介面（Human-Machine Interface）</li>
  <li>I1: 足跡同態不變式</li>
  <li>I2: 層內局部寫入不變式</li>
  <li>I3: 完全中介不變式</li>
  <li>I4: 見證型別化不變式</li>
  <li>I5: 規範形式唯一性不變式</li>
  <li>IC: 積體電路（Integrated Circuit）</li>
  <li>ILP: 整數線性規劃（Integer Linear Programming）</li>
  <li>INA238: Texas Instruments INA238 精密功率監測器</li>
  <li>INA260: Texas Instruments INA260 精密電流與功率監測器</li>
  <li>INA3221: Texas Instruments INA3221 三通道分流監測器</li>
  <li>IPC: 每週期指令數（Instructions Per Cycle）</li>
  <li>IR: 中間表示（Intermediate Representation）</li>
  <li>ISA: 指令集架構（Instruction Set Architecture）</li>
  <li>ISLE: 指令選擇與降級表示式（Instruction Selection and Lowering Expressions）</li>
  <li>JEPA: 聯合嵌入預測架構（Joint-Embedding Predictive Architecture）</li>
  <li>LLM: 大語言模型（Large Language Model）</li>
  <li>LSP: 語言伺服器協議（Language Server Protocol）</li>
  <li>LUT: 查詢表（Lookup Table）</li>
  <li>LUT6: 六輸入查詢表（Six-Input Lookup Table）</li>
  <li>M6: 帶溯源標籤的能耗收據原子</li>
  <li>MCP: 模型上下文協議（Model Context Protocol）</li>
  <li>MCU: 微控制器單元（Microcontroller Unit）</li>
  <li>MDL: 最小描述長度（Minimum Description Length）</li>
  <li>MHz: 兆赫茲（Megahertz）</li>
  <li>MLIR: 多級中間表示（Multi-Level Intermediate Representation）</li>
  <li>N64: 64 元素最小基底核心（64-Element Minimum Basis Nucleus）</li>
  <li>N90: 覆蓋 90% 語料庫使用量的構造計數</li>
  <li>N95: 覆蓋 95% 語料庫使用量的構造計數</li>
  <li>N99: 覆蓋 99% 語料庫使用量的構造計數</li>
  <li>NASA: 美國國家航空航天局（National Aeronautics and Space Administration）</li>
  <li>NBER: 美國國家經濟研究局（National Bureau of Economic Research）</li>
  <li>NEC: 日本電氣股份有限公司（Nippon Electric Company）</li>
  <li>OEIS: 線上整數數列百科全書（On-Line Encyclopedia of Integer Sequences）</li>
  <li>OLTP: 聯機事務處理（Online Transaction Processing）</li>
  <li>OOPSLA: 物件導向程式設計、系統、語言與應用會議（Object-Oriented Programming, Systems, Languages, and Applications）</li>
  <li>PACMPL: ACM 程式語言彙刊（Proceedings of the ACM on Programming Languages）</li>
  <li>PG18: PostgreSQL 18</li>
  <li>PL: 程式語言（Programming Language）</li>
  <li>PMIC: 電源管理積體電路（Power Management Integrated Circuit）</li>
  <li>QMA: 量子 Merlin-Arthur 複雜度類（Quantum Merlin-Arthur complexity class）</li>
  <li>R5: 資料流與排程合成殘差軸</li>
  <li>R7: 密碼學成幀與摘要原子</li>
  <li>RAPL: 執行平均功率限制（Running Average Power Limit）</li>
  <li>RCE: Reality Code Engine</li>
  <li>RFU: 殘差織物利用率（Residual Fabric Utilization）</li>
  <li>RISC-V: 第五代精簡指令集計算機（Reduced Instruction Set Computer Five）</li>
  <li>S4: 有界快取載體原子</li>
  <li>S5: 僅追加單調日誌原子</li>
  <li>S6: 內部環狀態載體原子</li>
  <li>SDF: 同步資料流（Synchronous Dataflow）</li>
  <li>SF: 規模因子（Scale Factor）</li>
  <li>SI: 國際單位制（International System of Units）</li>
  <li>SKI: S、K、I 組合子演算</li>
  <li>SOS: 結構操作語義（Structural Operational Semantics）</li>
  <li>SPRU011: Texas Instruments TMS320 系列開發支援參考指南</li>
  <li>SQL: 結構化查詢語言（Structured Query Language）</li>
  <li>SRAM: 靜態隨機存取記憶體（Static Random-Access Memory）</li>
  <li>SURF: 簡潔範圍過濾器（Succinct Range Filter）</li>
  <li>SWE: 軟體工程（Software Engineering）</li>
  <li>TBP: 三體問題前作證偽器家族（Three-Body Problem predecessor falsifier family）</li>
  <li>TBS: 三體解決方案證偽器家族（Three-Body Solution falsifier family）</li>
  <li>TI: Texas Instruments</li>
  <li>TLA: 動作時序邏輯（Temporal Logic of Actions）</li>
  <li>TMS320: Texas Instruments TMS320 數字訊號處理器系列</li>
  <li>TMS32010: 第一代商用 Texas Instruments TMS320 處理器</li>
  <li>TMS32020: 第二代 Texas Instruments TMS320 處理器</li>
  <li>TMS320C25: CMOS 工藝 Texas Instruments TMS320C25 處理器</li>
  <li>TOPS: 每秒萬億次運算（Tera-Operations Per Second）</li>
  <li>TPC: 事務處理效能委員會（Transaction Processing Performance Council）</li>
  <li>TPS: 每秒事務數（Transactions Per Second）</li>
  <li>TS: TypeScript</li>
  <li>UCB: 通用編碼基底（Universal Coding Basis）</li>
  <li>V2: 顯式和型別變體消去原子</li>
  <li>V7: 顯式編解碼雙射原子</li>
  <li>VAULT16: 16 儲存體 64 千位元組 LUT6 SRAM 儲存庫</li>
  <li>VIN: 輸入供電電壓軌（Input supply voltage rail）</li>
  <li>WASM: WebAssembly</li>
  <li>WAT: WebAssembly 文字格式（WebAssembly Text format）</li>
  <li>WCET: 最壞情況執行時間（Worst-Case Execution Time）</li>
</ul>

*{{revision}}。[《AGI 的追求解決了計算中的三體問題》](/papers/three-body/)之續篇。配套實現：[通用編碼基底（`UCB v2.0.0 @ 26f9f2a`）](/papers/universal-coding-basis/) · [研究 #35（`candidate L*_φ`）](/papers/ideal-language-derivation/) · [引導式實驗 #23](/tutorials/?lab=lab-23-ucb-v2-0-threebody-arrive-lstar) · [復現套件 #25](/replication/#ucb-v2-0-threebody-arrive-lstar) · [Commons Scholar `v93`（`/threebody`）](https://scholar.askdavidc.ai/threebody)。*

<div id="abstract" class="anchor-alias" aria-hidden="true"></div>

## 摘要

前作論文[《AGI 的追求解決了計算中的三體問題》](/papers/three-body/) [1] 將計算失效定位在各角色之間未經審視的交接邊界上。本文將這一診斷轉化為具體的工程處方。計算並非靜態堆疊的層級棧，而是一個有向迴圈：理論提出構想，語言加以編碼，硬體施加約束與選擇，並將存活下來的結果（以及矽片拒絕製造的部分）作為修訂後的理論反饋回去。硬體是一個擁有自身物理約束與商業激勵的主動施動主體，而非被動的底層地板。本處方中的三體分別是**人**（意圖與領域模型）、**軟體**（作為編碼理論的語言）以及**硬體**（施加約束與選擇的計算織物）。三種失效模式分別坐落在這三者之間的三個介面上：**意圖-語言鴻溝**、**語言-織物鴻溝**以及**市場選擇鴻溝**；在市場選擇鴻溝中，晶片廠商把資金投向原語張量中已經擁有現成客戶群的狹窄切片（在當下即面向深度學習的稠密矩陣乘法），卻讓熱力學效能更優的原語一直無人建造。兩套開放儀器在不充當排他性高牆的前提下對整個迴圈進行度量：[語言星座（The Language Constellation）](/constellation/)（橫跨 `12,117` 種編目語言的 `411` 個歸一化語法，在受測的 $N = 64$ 正交生成元核心之上透過頻率閾值函式 $N_{\text{core}}(\theta, \gamma, \mathcal{S})$ 推導核心構造集合）以及[週期棧（The Periodic Stack）](https://compute.openie.dev/stack)（橫跨 `34` 個代數族的 `265` 個不可約計算原語，其中 `33` 個單元已有量產專用矽片，其餘 `232` 個仍為開放的硬體缺口）。表達力、蘭道爾歸一化效能與冗餘度作為診斷儀器運作，而非准入門檻。可計算硬體中原語的完備性構成了結構性護城河：誰能填補這 `232` 個缺口，誰就能在完工總焦耳能耗上贏得下游計算。六項預先註冊的證偽器（`TBS-F1` 至 `TBS-F6`）與四個開放理論問題為每一項主張劃定了嚴格邊界。

**通俗闡釋**

1. 我們的第一篇三體論文指出了重大計算機失效從*何處*開始：各團隊與各層級之間未成文的猜測。本續篇則明確闡明*應當建造什麼*來修復這一閉環。
2. 計算機晶片並非中立的背景管道。晶片製造商只建造眼下能大批次售出的功能（目前就是神經網路所需的矩陣運算），而讓 `265` 個基礎計算構建塊中的 `232` 個缺乏專用硬體支援。矽片上造出了什麼，反過來又限制了軟體與研究人員下一步去嘗試什麼。
3. 透過利用語言星座度量語言、利用週期棧測繪缺失的晶片運算、對每一次交接進行自動檢查，並以焦耳與蘭道爾單位為計算工作定價，這一閉環每轉動一圈都會變得更加嚴密；誰為那些缺失的構建塊造出硬體，誰就能在能效與速度上勝出。

<div id="1-from-diagnosis-to-prescription" class="anchor-alias" aria-hidden="true"></div>

## 1. 從診斷到處方

前作研究 [1] 確立了一項結構性診斷：當各自內部自洽的參與者（理論家、製造者與使用者）跨越未經審視的邊界交換規範、二進位檔案與執行反饋時，物理單位、數值包絡或指令契約上的微小失配會沿著每一個消費層向上傳播（火星氣候探測者號 [2]；阿麗亞娜 5 號 501 次航班 [3]；Hyrum 觀察結論 [4]；抽象洩漏 [5]；需求與領域鴻溝 [6]）。藉助組織映象關係 [7]、資訊隱藏設計規則 [8] 以及拉格朗日共轉三體平衡解 [9, 10]，前作表明，只要檢查每一項邊界謂詞，就能將修正限制在其所在的層級之內（[`/papers/three-body/`](/papers/three-body/)，命題 1 至命題 5）。

然而，當底層計算載體本身也在不斷演進時，單憑診斷並不能告訴工程團隊應當建造什麼。把計算視作三個靜態疊放的層級，遺漏了閉合整個迴路的返回邊。在工程實踐中，計算是作為一個**有向迴圈**運作的：

$$\text{Theory proposes} \;\longrightarrow\; \text{Language encodes} \;\longrightarrow\; \text{Hardware constrains-and-selects} \;\longrightarrow\; \text{Revised theory.}$$

硬體並非靜候在軟體下方的固定地板。透過物理極限與商業資本配置的雙重作用，矽片主動篩選出哪些抽象能夠廉價執行、哪些抽象陷入資源匱乏，Hooker 將這一機制命名為*硬體彩票（hardware lottery）* [11]。這些篩選結果會直接反饋回去，決定理論家下一步提出怎樣的模型。延續前作 [1] 中的拉格朗日位置保持（station-keeping）圖景，動態穩定性歸屬於在同一個共享且持續受檢的參考系內維持的三體相互關係。本文在[第 2 節](#2-the-three-bodies-redefined)、[第 3 節](#3-the-directed-cycle-and-the-ratchet)、[第 4 節](#4-three-failure-modes-one-per-interface)、[第 5 節](#5-the-constellation-as-the-map)、[第 6 節](#6-expressiveness-efficacy-and-redundancy-as-measuring-tools)、[第 7 節](#7-hardware-as-an-agent-constrains-and-selects)、[第 8 節](#8-closing-all-three-gaps-completeness-as-a-moat)、[第 9 節](#9-conclusion)與[第 10 節](#10-open-questions-and-falsifiers)中展開的工程處方，將完整閉合這一迴圈的全部三條邊，包括矽片與數學之間的市場選擇邊。

![將計算描繪為橫跨人、軟體（作為編碼理論的語言）與硬體（施加約束與選擇的織物）的有向迴圈示意圖，展示了意圖-語言鴻溝、語言-織物鴻溝、市場選擇鴻溝，以及由語言星座、週期棧和帶溯源標籤的焦耳收據驅動的中央位置保持棘輪。](/figures/three-body-solution/directed-cycle-ratchet.svg)

*圖 1。作為有向迴圈與位置保持棘輪的三體解決方案。人提出意圖與形式模型；軟體將理論編碼為結構化語言投影；硬體在物理上施加約束並在商業上進行選擇，將存活的執行結果與缺失單元拒絕訊號返回以修訂理論。紅色虛線框標出了三種介面失效模式；中心框標出了度量儀器。*

<div id="2-the-three-bodies-redefined" class="anchor-alias" aria-hidden="true"></div>

## 2. 重新定義的三體

為了從組織層面的失效分析邁向可建造的工程儀器，我們圍繞承載計算的具體工程製品重新定義三體：**人**、**軟體**（作為編碼理論的語言）以及**硬體**（施加約束與選擇的計算織物）。將其對映回前作基於角色的三體（*理論家*、*製造者*、*使用者* [1]）之所以富有啟發，恰恰在於這一對映**並非一一對應**：

| 本處方中重定義的主體 | 核心製品與能動性 | 與前作*理論家 / 製造者 / 使用者* [1] 的關係 | 對映並非一一對應之處 |
|---|---|---|---|
| **1. 人** | 持有領域意圖、數學模型、安全包絡與任務目標的人類及智慧體委託方 | 橫跨*理論家*（提出模型）與*使用者*（發起任務並觀測現場結果） | 同一個人或自主智慧體經常在幾分鐘內交替扮演模型規範制定者與輸出消費者的角色；在形式化編碼之前，意圖棲身於此 |
| **2. 軟體（作為編碼理論的語言）** | 形式語法、型別/效應演算、規範中間形式以及降級編譯器 | 將*理論家*的數學編碼為由軟體*製造者*構建並維護的可執行記號 | 程式語言既不是純粹的人類散文，也不是裸露的矽片；它是凝固的理論（Frozen Theory），充當從高熵意圖通往確定性狀態轉移的通訊通道 [12] |
| **3. 硬體（施加約束與選擇的織物）** | 電晶體、時鐘、儲存層次結構、專用資料通路以及廠商產品路線圖 | 由矽片*製造者*建造，由*使用者*在物理包絡下執行，並重塑*理論家*的研究議程 [11] | 前作僅將硬體簡要處理為“一組有待顯式化的介面”。而在本文中，硬體是完整的第三體，其熱力學下限與廠商商業選擇會主動過濾另外兩體 |

[圖 1](#1-from-diagnosis-to-prescription) 中的每一條有向邊都是一個可操作的介面：

1. **意圖 $\to$ 語言（`People` $\to$ `Software`）：** 領域需求、物理單位與不變式被投影進可編碼的語法與語義核心之中。
2. **語言 $\to$ 織物（`Software` $\to$ `Hardware`）：** 結構化項跨越指令集、記憶體序或可配置邏輯契約被降級到物理開關之上。
3. **織物 $\to$ 理論（`Hardware` $\to$ `People`）：** 矽片能夠廉價執行的部分，以及它拒絕實現或定價高昂到難以企及的部分，會作為經驗成本訊號返回給人類與機器理論家，從而重塑哪些演算法在表面上看起來切實可行 [11]。

<div id="3-the-directed-cycle-and-the-ratchet" class="anchor-alias" aria-hidden="true"></div>

## 3. 有向迴圈與棘輪

令 $s_k = (\mathcal{A}_k, \mathcal{G}_k, \mathcal{C}_k)$ 表示計算生態系統在第 $k$ 輪迴圈時的狀態，其中 $\mathcal{A}_k$ 是橫跨三條邊的介面假設集合，$\mathcal{G}_k \subseteq \{1, \dots, 265\}$ 是在經驗證的硬體或常數時間查詢織物中得以實現的不可約計算原語子集，而 $\mathcal{C}_k$ 則是帶有溯源標籤能耗收據、按內容定址的已驗證軟體分子目錄。

在第 $k \to k+1$ 輪推進中，理論提出候選抽象，語言將其編碼為結構化項，隨後硬體施加複合存活過濾器：

$$\Phi_{\text{hw}} = \Phi_{\text{phys}} \cap \Phi_{\text{mkt}},$$

其中 $\Phi_{\text{phys}}$ 強制執行物理守恆、時序收斂以及蘭道爾擦除下界（在溫度 $T$ 下每不可逆擦除一位元耗散 $E_L = k_B T \ln 2$ [13, 14]），而 $\Phi_{\text{mkt}}$ 則反映晶片廠商選擇流片並量產哪些資料通路。若缺乏儀器度量，$\Phi_{\text{mkt}}$ 僅僅因為現有硬體缺乏對相關原語的原生支援，便會悄無聲息地淘汰掉在數學上成立且低能耗的優秀設計。

當全部三個介面都配備度量儀器後，每一輪推進便轉而作為**單調位置保持棘輪** $\mathcal{R}(s_k) = s_{k+1}$ 運作，與 [`/papers/communication-avalanche/`](/papers/communication-avalanche/) [15] 中分析的非退化法定人數棘輪同構。

**定義 1（棘輪的一輪收緊）。** 在固定任務基準集 $\mathcal{T}$ 上，若以下三個可度量條件同時成立，則迴圈狀態轉移 $s_k \to s_{k+1}$ 構成棘輪的一輪收緊轉動：

1. **未檢查假設減少：** 未經審視的介面謂詞佔比 $u(s_k) = |\mathcal{A}_k^{\text{unexamined}}| / |\mathcal{A}_k|$ 下降（$u(s_{k+1}) \le u(s_k)$），同時此前已驗證的規範分子與變異體擊殺證書絕不發生退化（$\mathcal{C}_k^{\text{verified}} \subseteq \mathcal{C}_{k+1}^{\text{verified}}$）。
2. **原語完備性提高：** 橫跨物理載體清單的已佔據且已驗證原語單元數量不發生萎縮（$|\mathcal{G}_{k+1}| \ge |\mathcal{G}_k|$），且新填補的缺口單元均得到顯式登記。
3. **完工焦耳能耗降低：** 對於基準集中的任務 $t \in \mathcal{T}$，在正確性對齊且遙測類別完全一致的前提下（同一電源軌上的 `measured_j` 僅與 `measured_j` 比較；`reported_j` 僅與 `reported_j` 比較），完工能耗滿足 $J_{k+1}(t) \le J_k(t)$，且至少在一項任務或一個介面上取得嚴格不等號。

**從全函式步形式逼近圖靈完備性。** 當我們指出棘輪*朝圖靈完備性方向收緊*時，會浮現出一個微妙的理論張力：在 Reality Code Engine（[`/papers/rce/`](/papers/rce/) [16]）中，規範形式 `Form` $P = (S, E, \delta, D, \lambda)$ 要求單步轉移 $\delta : S \times E \to S$ 是全函式且必然終止的，並刻意不引入任何無守衛發散，以確保等價性與邊界謂詞保持可判定。在本文中，“朝圖靈完備性方向棘輪收緊”是指**在任意有界視界 $B \in \mathbb{N}$ 上單調擴充套件由燃料索引（fuel-indexed）的全函式、經重放驗證的單步轉移與硬體原語族**（`C2` 顯式時鐘/燃料變元），逐步彌合表達力缺口與物理載體缺口，使得任何具有有界物理能量預算 $J_{\max} < \infty$ 的可計算軌跡均可實現，而無需在單步內部重新引入未經驗證的不終止性。至於在無限預算極限下，燃料索引的全函式性與無界圖靈通用性之間如何精確關聯，仍在[第 10 節](#10-open-questions-and-falsifiers)中作為顯式的開放問題列出。

<div id="4-three-failure-modes-one-per-interface" class="anchor-alias" aria-hidden="true"></div>

## 4. 三種失效模式，每個介面各居其一

相互耦合的開放引數（不斷變化的環境、持續演進的工作負載、遷移中的硬體目標）與封閉引數（凍結的二進位契約、固化的單位慣例、剛性的矽片光掩模）令三體閉環極為脆弱。追求通用人工智慧（AGI，按跨多樣化環境與能力層級的執行廣度加以定義 [17, 18]）要求同時在全部三體上實現通用性，這注定會撞上每一處未經審視的失配（[`/papers/three-body/`](/papers/three-body/)，命題 4 [1]）。將每一處暴露出的失配寫成由機器求值的謂詞，便可在[圖 1](#1-from-diagnosis-to-prescription) 的三條邊上分離出三種截然不同的失效模式：

<div id="41-intent-language-gap-people--software" class="anchor-alias" aria-hidden="true"></div>

### 4.1 意圖-語言鴻溝（人 $\leftrightarrow$ 軟體）

**意圖-語言鴻溝**涵蓋了人類或智慧體委託方在物理或數學領域中的真實意圖，與所選程式語言顯式表示並檢查的內容之間的未成文假設。它統一了前作中從理論家到製造者以及從使用者到理論家的失效：遺漏的物理單位（火星氣候探測者號中的 `lbf·s` 對比 `N·s` [2]）、未宣告的環境不變式 [6]，以及**隱藏在庫呼叫背後的語義**。對 `240` 個程式語言語法與 `37` 種語言使用語料庫的實證分析（[第 5 節](#5-the-constellation-as-the-map)）表明，併發與驗證在結構語法節點中所佔比例不足 `< 0.5%`（分別為 `0.06%-0.10%` 與 `0.14%-0.50%`），因為主流語言將它們深埋在無型別的庫呼叫（`spawn`、`lock`、`assert`）內部。表層語法解析器看到的只是一次普通函式呼叫，而併發或安全義務卻在不言之中悄然越過了邊界。

<div id="42-language-fabric-gap-software--hardware" class="anchor-alias" aria-hidden="true"></div>

### 4.2 語言-織物鴻溝（軟體 $\leftrightarrow$ 硬體）

**語言-織物鴻溝**涵蓋了語言的抽象執行契約與目標編譯器及矽片織物實際執行行為之間的未成文假設。它包括跨越軌跡包絡的靜默整數溢位（阿麗亞娜 5 號 [3]）、指令集契約修訂與翻譯層退役（RISC-V 擴充套件配置 [19]；二進位翻譯生命週期 [1]）、跨執行緒排程的非結合浮點歸約，以及**非同態投影漂移**。當規範的多層軟體分子被投影為存量表層程式碼，隨後僅靠啟發式關鍵字匹配器而非保結構的埠-效應（port-and-effect）表往回提升（lift）時，便會滋生虛假的能力位並丟失已宣告的不變式（在引入同態 Tree-sitter 提升之前，樸素拼接探針下的精確足跡往返成功率為 `0 / 24`）。閉合這一介面既需要組合式埠-效應型別檢查，也需要權威的 ISA 降級驗證，例如 *Arrival* [20] 中針對 `10,807` 條 Cranelift AArch64 路徑所展示的形式化驗證。

<div id="43-market-selection-gap-hardware--mathematics" class="anchor-alias" aria-hidden="true"></div>

### 4.3 市場選擇鴻溝（硬體 $\leftrightarrow$ 數學）

**市場選擇鴻溝**坐落在從硬體返回數學理論的反饋邊上，這是前作論文未曾命名的第三種失效模式。矽片廠商並不會對數學原語張量進行均勻取樣；他們將光掩模預算、先進封裝以及編譯器團隊集中配置給已經擁有大規模商業需求的狹窄切片。在今天，這個切片就是面向自迴歸神經網路負載的稠密低精度矩陣乘法（`GEMM`）。

在包含 `265` 個原語的週期棧中，其餘 `232` 個原語單元（包括可逆置換、精確 Kulisch 超累加器、內容定址 `LUT6` 路由儲存體、格/偏序集並運算、有界能力標籤以及確定性資料流屏障）在商用矽片中依然無人建造，即便它們的熱力學下限已逼近零位元擦除。隨後，研究人員在針對 `GEMM` 深度最佳化的 GPU 上對新理論進行基準測試，觀察到未經硬體加速的結構化演算法掛鐘速度不佳，便誤以為隨機稠密矩陣模型在數學本質上優於精確符號表示或查詢表公式 [11]。市場流行度就這樣偽裝成了基礎計算最優性。

<div id="5-the-constellation-as-the-map" class="anchor-alias" aria-hidden="true"></div>

## 5. 作為地圖的語言星座

測繪從`人類意圖 → 可編碼語言 → 可計算織物`的路徑，需要一張實證測繪地圖，而非流於軼事的語言優劣論辯。[語言星座（The Language Constellation）](/constellation/)透過五個顯式元件提供了這張地圖：涵蓋 `12,117` 種語言的編目目錄、歸一化的 Tree-sitter 與編譯器預言機（`HLDS`）語法測量、分析透鏡、三維語義流形，以及隔離在六邊形埠與受檢介面卡 [21] 之後的確定性重放收據。

<div id="51-core-vocabulary-as-a-derivation-function-not-a-dogma" class="anchor-alias" aria-hidden="true"></div>

### 5.1 作為推導函式而非教條的核心詞彙表

我們的跨語法壓縮研究（最初共 `411` 個去重唯一語法，以 `n = 240` 種通用程式語言覆蓋 `270` 個具名 OpenIE 條目中的 `263` 個；隨後 `ucb-arrive v1.9.0 @ ee516a5` 在僅追加 `prev_cid` 到達賬本中補齊了全部 `7` 個缺失的星座名稱：`Austral`、`Ezhil`、`Nadeshiko`、`Alusus`、`PARI/GP`、`FORM` 與 `Cadabra`，實現 `270 / 270` 全數閉環，而 `ucb-threebody v2.0.0 @ 26f9f2a` 則在 [`/data/threebody-v2-0-conformance.json`](/data/threebody-v2-0-conformance.json) 與 [`/data/ucb-v2-0-manifest.json`](/data/ucb-v2-0-manifest.json) 中將 `#![no_std]` 實測語法擴充套件至**橫跨 `24` 個 `#![no_std]` `#![forbid(unsafe_code)]` crate 的 `350` 個，且保持 `0` 個 `SemanticGenerator` 殘差**）得出了一項核心方法論發現：**全覆蓋表層詞彙表持續發散，而頻率閾值核心則迅速趨於飽和**：

$$N_{\text{core}}(\theta, \gamma, \mathcal{S}) = \bigl|\{\, c \;:\; \text{df}_{\mathcal{S}}(c) \ge \theta \,\}\bigr|, \qquad N_{\text{cover}}(t, \gamma, n) \approx K_\gamma \cdot n^\beta \quad (\beta \approx 0.79\text{--}0.87).$$

此處 $\mathcal{S}$ 為語法樣本，$\gamma \in \{\text{G0}, \text{G1}, \text{GF}, \text{G2}, \text{G3}\}$ 為歸一化粒度，$\text{df}_{\mathcal{S}}(c)$ 為文件頻率（即宣告瞭構造 $c$ 的語法佔比）：

| 粒度 $\gamma$ | 全並集 $V$（`n = 240` 種程式語言） | 亞線性指數 $\beta$ | $\text{df} \ge 50\%$ | $\text{df} \ge 25\%$（`20` 次抽樣穩定性） | $\text{df} \ge 10\%$ | `95%` 平均覆蓋率 | 兩部分 MDL 拐點 |
|---|---|---|---|---|---|---|---|
| `G0` 原始節點型別 | `14,815` | `0.81` | `3` | `23` | `102` | `10,534` | `1,599` |
| `G1` 規範化名稱 | `11,506` | `0.79` | `18` | `45 ± 1` | `123` | `7,692` | `939` |
| `GF` 欄位角色簽名 | `5,262` | `0.80` | `19` | `44 ± 1` | `70` | `3,433` | `432` |
| `G2` 概念 + 開放殘差 | `3,731` | `0.80` | `24` | `36 ± 0` | `48` | `2,048` | `282` |
| `G3` 語義層 | `9` | `0.00` | `7` | `9` | `9` | `9` | `9` |

在原始或規範化的表層構造中，有 `65%` 至 `78%` 僅在單一語法中出現過一次。強行要求未分桶的 `100%` 表層覆蓋率會製造出一個隨每一種新到達語法按 $n^\beta$ 不斷膨脹的移動靶，而 $N_{\text{core}}(\theta, \gamma, \mathcal{S})$ 在 $n \approx 25$ 時便已趨於平坦。在這一推導函式下，**`131` 絕非先驗公理**：它是 $N_{\text{core}}$ 在 `G1` 已宣告名稱上取 $\theta \approx 8.8\%$（`240` 個語法中的 `21` 個）時的經驗求值結果，同時恰好吻合橫跨 *Rosetta Code*（`RosettaCodeData @ 1d475861` [22]）與 `60` 個鎖定開源倉庫解析的 `37` 種語言上的 `99%` 彙總概念使用覆蓋率（在 `G2` 粒度下 $N_{99} = 120\text{--}137$）；在這些語料中，中位單一語言將 `90%` 的 AST 節點花在區區 `25-26` 個構造上（彙總為 `28-29` 個概念），而已宣告的前 `131` 項構造與實際使用頻率前 `131` 項構造之間僅共享 `63-66` 個名稱。[研究 #35（`/papers/ideal-language-derivation/`）](/papers/ideal-language-derivation/)透過將 `census v1` 的 `131` 個表層名稱（嚴格作為中間表層對映表保留）與 `64` 個 `N64` `BondWord(u32)` 編譯器生成元以及按計算底線索引的推導核心 **`candidate L*_φ`**（`計數開放`）區分開來，使這一分層關係完全顯式化。

<div id="52-the-64-atom-nucleus-port-and-effect-bonding-and-honest-residuals" class="anchor-alias" aria-hidden="true"></div>

### 5.2 64 原子核心、埠-效應成鍵與誠實殘差

在表層語法之下坐落著**通用編碼基底（`UCB v2.0.0 @ 26f9f2a` / `N64`）**（[`/papers/universal-coding-basis/`](/papers/universal-coding-basis/) [23]）：組織在 `8` 個電腦科學語義層（`Value`、`Control`、`State`、`Relational`、`Concurrency`、`Capability`、`Interface`、`Verification`）上的 `64` 個正交語義生成元，橫跨 **`24` 個 `#![no_std]` `#![forbid(unsafe_code)]` crate**（`ucb-dreaming v1.7.0 @ d1e96a2`、`v1.8.0 @ 37af56b`、`ucb-arrive v1.9.0 @ ee516a5` 與 `ucb-threebody v2.0.0 @ 26f9f2a`）及 **`350` 個實測語法**，由 `24` 個規範軟體分子完整張成（`0` 個死原子）。無論是由 `131` 個構造組成的表層核心（`census v1`），還是由 `64` 個原子組成的語義核心，在本文中均嚴格作為**受測工作假說**（`TBS-F4`）提出，絕非不可撼動的常數。

兩項結構性保障機制確保這張地圖保持誠實：

1. **回應語義本體相對性（Turner 與 Eden）。** Turner 與 Eden [24, 25] 指出，程式語言的本體會因採用集合論指稱語義還是構造性型別論語義而發生偏移。`N64` 核心透過在小步狀態轉移 [26] 與四種組合鍵（順序鍵 `;`、Bernstein 不相交併行鍵 $\otimes$ [27]、單所有者融合載體鍵 $\&$ 以及驗證見證鍵 $\langle g \rangle$）之上，使用具體的 `32` 位操作**介面字** $\iota(a) = \langle \sigma, \text{in}, \text{out}, \text{rd}, \text{wr}, \text{ext}\rangle$（`BondWord(u32)`，在 `11` 種分類 `Unit..Any` 上將全部 `64` 個介面字緊湊打包進 `256 B`）為每個原子 $a \in \{0, \dots, 63\}$ 賦予型別，消解了這一歧義；所有成鍵合法性均可在 $O(|\text{term}|)$ 掩碼運算內判定而無需組合列舉，並由 `4` 個零公理 Lean `4.36.0` 模組（`Bond`、`BondCert`、`Arrive`、`Necessity`）、擊殺全部 `144 / 144`（`100.0% >= 95%`，Clopper-Pearson `0.0206`）個 `BOND-F3` 成鍵變異體，以及橫跨 `6` 種語言的 `144 / 144` 份 `Landed(m, L)` 往返准入收據（`BOND-F5`，[`/data/bonding-arrive-v1-9-conformance.json`](/data/bonding-arrive-v1-9-conformance.json)）加以支撐。
2. **不設准入高牆的純粹度量。** 語言星座**只做度量，絕不拒絕或審查新到達的語言**。在僅追加到達流水線（`ucb-arrive v1.9.0 @ ee516a5`）中，任何未被可逆“構造到項”對映表覆蓋的語法節點型別，都會進入一個**顯式公開發布的殘差集合**，而絕不會被悄無聲息地塞進一個兜底桶來人為製造同義反復式的 `100%` 覆蓋率。真正的完備性意味著沒有任何本質語義被靜默丟棄。

<div id="6-expressiveness-efficacy-and-redundancy-as-measuring-tools" class="anchor-alias" aria-hidden="true"></div>

## 6. 作為度量工具的表達力、效能與冗餘度

三體解決方案不把語言比較當作宗派之爭或排他性准入門檻，而是在語言 $L$、任務 $t$ 與計算織物 $f$ 之上定義了三個定量座標：

<div id="61-expressiveness-elf-capped-by-shipped-silicon" class="anchor-alias" aria-hidden="true"></div>

### 6.1 表達力 $E(L, f)$：受限於已出貨矽片

在語言層面上，跨層均衡表達力 $E(L) \in [0, 1]$ 度量已宣告概念（$D_L$）與活躍使用概念（$U_L$，節點佔比 $\ge 10^{-4}$）在七個非詞法語義層（`control`、`state`、`data`、`concurrency`、`capability`、`interface`、`verification`）上的平均覆蓋率：

$$E(L) = \frac{1}{7} \sum_{s=1}^{7} \frac{|(D_L \cup U_L) \cap K_s|}{|K_s|}.$$

至關重要的是，**系統實際兌現的表達力**是語言與織物的聯合函式：

$$E(L, f) = \frac{1}{7} \sum_{s=1}^{7} \frac{|(D_L \cup U_L) \cap \text{Native}(f) \cap K_s|}{|K_s|},$$

其中 $\text{Native}(f)$ 是由織物 $f$ 直接原生支援而無需軟體模擬陷入（emulation traps）的原語子集。廠商市場選擇（[第 4.3 節](#43-market-selection-gap-hardware--mathematics)）壓縮了 $\text{Native}(f)$ 的範圍：即便一門語言能夠乾淨利落地表達精確區間累加器、帶能力標籤的指標或細粒度確定性屏障，實際兌現的表達力 $E(L, f)$ 依然受限於矽片廠商實際出貨的硬體，而非僅僅取決於物理學所容許的極限。

<div id="62-efficacy-flf-landauer-multiples-per-unit-of-meaning" class="anchor-alias" aria-hidden="true"></div>

### 6.2 效能 $F(L, f)$：每意義單位的蘭道爾倍數

要將前作 [1] 的命題 5（*正確性是前提條件；焦耳能耗對通過驗證的候選方案進行排序*）推廣至語言層面，需要一個不會隨每次 CMOS 光刻製程微縮而過時的分母。遵循 Landauer [13] 與 Bérut 等人的實驗驗證 [14]（並參照近期的非平衡反饋熱浴研究 [28] 與矽基 DRAM 擦除極限測量 [29]），我們將能耗表示為熱浴溫度 $T$ 下的無量綱**蘭道爾倍數（Landauer multiples）**：

$$\Lambda(L, t, f) = \frac{E_{\text{meas}}(L, t, f)}{k_B T \ln 2}, \qquad E_L(300\text{ K}) = 2.870979 \times 10^{-21}\text{ J/bit},$$

並按任務規範 $t$ 的不可替代**意義單位** $M(t)$（即規範構造計數或所需輸出資訊量 $I(t)$）加以歸一化。將 $\Lambda(L, t, f) = N_{\text{ops}}(L, t) \cdot \sigma_f$ 進行分解，可把語言/工具鏈運算量 $N_{\text{ops}}$ 與載體耗散因子 $\sigma_f = J_{\text{op}}(f) / E_L$ 清晰剝離。在同一公共載體 $f$ 上相對於 C 基線的相對效能定義為 $F(L, f) = 1 / \rho(L, f)$，其中 $\rho(L, f) = \Lambda(L, f) / \Lambda(\text{C}, f)$。

在 Pereira 等人 [30] 涵蓋 `40` 種語言的計算機語言基準測試博弈（`CLBG`）佇列（`Haswell i5-4460` `RAPL` CPU + DRAM）上施加顯式編輯部透鏡 $E(L) \ge 0.50 \land \rho(L, f) \le 4.0$（即 $F \ge 0.25$），既揭示出鮮明的能效分層，也暴露出必須透明陳述的聚合方式敏感性：

- **基準套件總和表（`Pereira 2021` 表 4 算術能耗總和，`selected21`）：** 篩選出 **`21` 種語言**，其中包括 `14` 種直接實測語言（`C` 在每任務 $2.02 \times 10^{22}$ $E_L$ 下取 $\rho = 1.00$，`Rust` $1.03$，`C++` $1.34$，`Ada` $1.70$，`Java` $1.98$，`Pascal` $2.14$，`Common Lisp` $2.27$，`OCaml` $2.40$，`Fortran` $2.52$，`Swift` $2.79$，`Haskell` $3.10$，`C#` $3.14$，`Go` $3.23$，`Dart` $3.83$）外加 `7` 種標記為 `needs_measurement` 的暫定納入語言（`D`、`Nim`、`Scala`、`Kotlin`、`Zig`、`Clojure`、`Julia`）；同時將 `F#`（$4.13$）、`JavaScript`（$4.45$）、`Racket`（$7.91$）、`TypeScript`（$21.50$）、`PHP`（$29.30$）、`Erlang`（$42.23$）、`Ruby`（$69.91$）、`Python`（$75.88$）與 `Perl`（$79.58$）降級。
- **原始日誌幾何平均敏感性（`ucb-threebody` 中的 `selected23`，[`/data/landauer-v3-40.jsonl`](/data/landauer-v3-40.jsonl)）[31]：** 在原始 `greensoftwarelab/Energy-Languages @ 1356528` 逐任務 `RAPL` 日誌（`6-10` 項任務，剔除計數器迴繞，從而避免單一重型基準主導結果）上重新計算 Fleming-Wallace 幾何平均值，會篩選出 **`23` 種語言**（`selected23`）：`F#`（$4.13 \to 2.67$）、`JavaScript`（$4.45 \to 3.26$）與 `TypeScript`（橫跨 `6` 項任務從 $21.50 \to 3.74$）下穿 $\rho = 4.0$ 閾值，而 `Dart` 則移至 $4.48$，其中 `Haskell`、`JavaScript`、`TypeScript` 與 `Dart` 恰好處於留一任務交叉驗證（leave-one-task-out）邊界上。
- **執行時與工具鏈警示：** 正如 van Kempen 等人 [32] 在受控再分析中所展示的那樣，語言間的能耗差異主要追蹤的是執行時機制、記憶體流量與具體實現選擇，而非孤立的表層語法標籤；插補估算的近親語言資料絕不能與直接 `RAPL` 或直流分流器實測值混為一談。

<div id="63-redundancy-rl-shannon-and-kolmogorov-proxies" class="anchor-alias" aria-hidden="true"></div>

### 6.3 冗餘度 $R(L)$：夏農代理與柯爾莫哥洛夫代理

第三個座標度量的是僅增添語法糖 [33, 34] 而未引入語義區分的表層多樣性：

1. **實測夏農結構冗餘度 [12]：** 在語言星座已測量的各語法中，設語言具有 $C(L)$ 個被佔據構造且構造使用熵為 $H(L) = -\sum_c p_c \log_2 p_c$，則表層冗餘度定義為 $R_{\text{Shannon}}(L) = 1 - H(L) / \log_2 C(L)$。
2. **擬議的柯爾莫哥洛夫式演算法冗餘度：** 由於基於 AST 節點標籤的夏農熵無法區分十個不同的迴圈關鍵字究竟是否編譯為同一個狀態機，我們提出演算法冗餘度伴隨指標 $R_K(L; P) = 1 - K(\text{Form}(P)) / |P_L|$，並預先透過一個**可計算代理指標**加以操作化：

$$\widehat{R}_K(L; P) = 1 - \frac{\bigl|\text{zstd}\bigl(\text{canon\_dag}(\text{lift}_L(P))\bigr)\bigr|}{\bigl|\text{zstd}(\text{norm\_ast}_L(P))\bigr|},$$

在對齊的 Rosetta 任務語料庫上對比壓縮後的規範 `BondWord` DAG 位元組數與壓縮後的歸一化表層 AST 位元組數（`TBS-F3`）。全部三個座標（$E$、$F$ 與 $R$）都是幫助看清工程權衡的診斷儀器，絕非禁止在人類互動邊界使用高冗餘度或動態型別記號的高牆，只要其投影能夠乾淨無損地落入已驗證核心即可。

<div id="7-hardware-as-an-agent-constrains-and-selects" class="anchor-alias" aria-hidden="true"></div>

## 7. 作為施動主體的硬體：約束與選擇

硬體既不是中立的沙礫，也不是無足輕重的實現細節。每一個商用晶片家族都體現著一項鮮明論斷：哪些運算配得上專用連線，而哪些運算必須在通用核心上繳納高達 `100×-10,000×` 的取指、暫存器堆與 DRAM 流量稅。當深度學習 `GEMM` 主導風險投資與超大規模雲廠商資本開支時，矽片路線圖便不斷加深稠密低精度乘加陣列，同時令計算基底的其餘部分陷入資源枯竭。

<div id="71-verified-historical-precedent-dedicated-fft-silicon" class="anchor-alias" aria-hidden="true"></div>

### 7.1 經核實的歷史先例：專用 FFT 矽片

計算史早已記錄下，當一項基礎數學變換走出通用軟體迴圈、遷入專用硬體架構時會發生什麼。嚴格依據經核實的一手時延文獻：

| 平臺與執行體制 | 32 點複數 `FFT` | 64 點複數 `FFT` | 128 點複數 `FFT` | 256 點複數 `FFT` | 256 點下相對於 `8088` / `68010` 的加速比 | 一手文獻來源 |
|---|---|---|---|---|---|---|
| **Intel `8088` @ `4.77 MHz`**（編譯型 C，通用微處理器） | - | - | `190 ms` | **`440 ms`** | `1.0×` / `0.25×` | Angus & Whitaker `1987`，第 `1145` 頁 [35] |
| **Motorola `68010` @ `10 MHz`**（編譯型 C，通用微處理器） | - | - | `50 ms` | **`110 ms`** | `4.0×` / `1.0×` | Angus & Whitaker `1987`，第 `1145` 頁 [35] |
| **TI `TMS32010` @ `20 MHz`**（單晶片 `DSP`，手寫彙編） | **`272 µs`**（*EDN* `1982` [36]） | **`555 µs`** | `7 ms` | **`16 ms`** | **`27.5×`** / **`6.9×`** | TI `SPRU011` `1986`，表 `2-3` [37]；[35] |
| **TI `TMS320C25`**（`CMOS` 單晶片 `DSP`，基 2 迴圈 / 基 4） | - | **`217 µs`** | - | **`3.44 ms`**（基 4 為 `1.5 ms`） | **`127.9×`** / **`32.0×`**（基 4 為 `293×`） | TI `SPRU011` `1986`，表 `2-3`，第 `2-13` 頁 [37] |

將中等規模的複數傅立葉變換遷移到早期 `TMS320` 數字訊號處理器上，使 `256` 點幀的執行時延從通用微處理器上的數百毫秒驟降至個位數毫秒（從 `440 ms` 與 `110 ms` 降至 `16 ms` 與 `3.44 ms`，實現 **`27.5×` 至 `127.9×` 的縮減**），並使 `32` 點與 `64` 點幀降至**數百微秒**（`272 µs` [36]；`555 µs` 與 `217 µs` [37]），從而在下游一舉解鎖了實時語音編碼、聲吶、調變解調器與醫學成像。

**方法論說明：** Angus 與 Whitaker [35] 中的 `8088` 和 `68010` 時延測量的是 `1987` 年編譯型 C 程式，而 `SPRU011` [37] 與 Cushman [36] 中的 `TMS320` 時延則是廠商針對手寫彙編例程釋出的基準資料。因此，每一組比值比較的都是**硬體平臺加上其慣用工具鏈**，而非孤立的裸電晶體物理效能。即便坦誠闡明這一前提，其結構性啟示依然穩固成立：為不可約原語配備原生資料通路，會從根本上改變哪些下游應用在物理上可行。

![雙面板對比圖：左側對比經核實的 8088、68010、TMS32010 與 TMS320C25 歷史 256 點複數 FFT 時延，右側展示橫跨 34 個代數族共 265 個不可約原語的週期棧清單（33 個擁有出貨矽片的單元對比 232 個尚未建造的硬體缺口）。](/figures/three-body-solution/market-selection-stack-gaps.svg)

*圖 2。左圖：經核實的一手 `FFT` 時延資料（[35, 36, 37]），展示了當演算法獲得專用資料通路矽片支援時實現的 `27.5×-127.9×`“平臺加程式碼”時延驟降。右圖：規範週期棧清單（橫跨 `34` 個代數族的 `265` 個原語：`33` 個已佔據矽片單元對比 `232` 個未建造缺口），直觀揭示了市場選擇鴻溝。*

<div id="72-the-periodic-stack-and-provenance-labeled-energy-observability" class="anchor-alias" aria-hidden="true"></div>

### 7.2 週期棧與帶溯源標籤的能耗可觀測性

為了看清當今以 `GEMM` 為中心的市場究竟遺落了什麼，[週期棧（The Periodic Stack）](https://compute.openie.dev/stack)（規範參考版本 `2026-04-08`）沿著六個代數與熱力學座標對計算運算進行了系統分類：

- **`265` 個不可約原語**，組織為 **`34` 個代數族**；
- **`33` 個單元（`12.5%`）擁有已出貨專用矽片**，高度聚集在稠密線性代數、標準整數/IEEE 浮點算術、密碼學雜湊以及資料包成幀周圍；
- **`232` 個顯式硬體缺口（`87.5%`）**，凡在座標空間中直接毗鄰已佔據鄰居的未建造單元，均支援門捷列夫式的空位預測。

在每一項跨載體比較的根基處，都坐落著**嚴格的能耗溯源紀律**。生態系統中的每一個能耗數值都必須攜帶四個不可互換標籤之一：`measured_j`（外部物理直流電源軌分流器實測，如 `TI INA3221`、`TI INA238` 或 `TI INA260`，且絕不跨不同分流 IC 晶片求和）、`reported_j`（片上 `RAPL` 或 `IOReport` 硬體計數器）、`est_j`（解析門級電容模型或蒙特卡洛模型），或 `unmetered`（形式化證明與語法計數）。舉例而言，`2026` 年近期一項超導渦旋儲存器研究 [38] 測量到低於 $k_B T \ln 2$ 的連續驅動耗散，但透過數值模擬推導出位元擦除功（在 `150 kHz` 下約為蘭道爾下限的 `~5×`）；在我們的賬本中，該數值嚴格按*建模估計值*（`est_j`）入賬，絕不標為 `measured_j`。凡是高頻復現構造容許經驗證的規範查詢表或電路形式之處，確定性查詢（[`/papers/rce-form-jepa/`](/papers/rce-form-jepa/) [39] 中 `TI INA3221` 淨動態 `measured_j` 為 `9.17 nJ`；[`/papers/formulaic-mastery-dreaming/`](/papers/formulaic-mastery-dreaming/) [40] 中 `VIN` `TI INA238` `measured_j` 為 `28.98 nJ`）在能效上均以超過七個數量級的優勢擊敗隨機詞元生成，從而將生成式推理嚴格保留給未曾見過的新穎殘差任務。

<div id="8-closing-all-three-gaps-completeness-as-a-moat" class="anchor-alias" aria-hidden="true"></div>

## 8. 彌合全部三大鴻溝；作為護城河的完備性

兩項工程原則統領著本處方：**公式優於列舉**（一次性發現並驗證規範不變式，隨後以 $O(1)$ 執行或查表，而非在每次呼叫時重新取樣詞元 [40, 41]）以及**極簡主義**（維護最小的正交基底，使其型別化組合能夠完整張成目標領域，且不發生靜默語義丟失 [23]）。

彌合[圖 1](#1-from-diagnosis-to-prescription) 的全部三條邊，需要將每一種失效模式與一項具體的機器檢查配對：

1. **彌合意圖 $\leftrightarrow$ 語言：** 將上下文隔離的 `EARS` 規範（`Spec` $\perp$ `Impl`）與 `7` 基本 `SI` 量綱及尺度包絡餘跨度檢查（`ucb-cospan`，在連結期捕獲單位失配）以及 `512 / 512` 語義 AST 變異體擊殺坩堝配對，同時由 `ucb-arrive` 將每一個未對映構造記錄進顯式殘差賬本。
2. **彌合語言 $\leftrightarrow$ 織物：** 將組合式 `BondWord(u32)` 埠-效應檢查（`I1` 足跡同態、`I2` 層內局部寫入、`I3` 守衛主導完全中介、`I4` 見證型別化、`I5` `BLAKE3` 規範形式唯一性）與五部分投影收據 `Landed(m, L)` 配對；該收據要求滿足層精確往返提升 $\pi_\sigma(\text{lift}_L(\text{project}_L(m))) = \pi_\sigma(\text{fp}(m))$、`CID` 相等性、語言 $L$ 內的成鍵變異體擊殺、`10` 次重新命名 alpha 不變性，以及 `M6` 能耗溯源標籤。
3. **彌合硬體 $\leftrightarrow$ 數學（以完備性構築競爭護城河）：** 週期棧讓市場選擇鴻溝清晰可見：**商業流行度不等於基底完備性**。在此我們提出本文的核心戰略論斷與可檢驗預測：*誰能在可驗證、低能耗的可計算硬體中率先實現那些缺失的原語單元（橫跨 FPGA 疊加層如 `VAULT16` `LUT6` 儲存體 [41]、開放代工廠 ASIC 宏單元如橫跨 `14` 個目標直抵後版圖 `SkyWater 130 nm` 的 `Liquid Silicon` [42]，以及確定性排程織物），誰就能在完工焦耳能耗與下游時延上贏得通用計算*。評價計算織物的標準應當是其填補的週期棧缺口單元數與經驗證的完工焦耳能耗，而非在眼下恰好暢銷的某一個單一運算元核心上堆砌的峰值 `TOPS`。

<div id="81-one-worked-turn-of-the-ratchet-on-existing-receipts" class="anchor-alias" aria-hidden="true"></div>

### 8.1 基於現有收據的棘輪單輪實證推演

為了在不虛構遠期資料的前提下具體演示定義 1，我們利用橫跨 [`/papers/rce-form-jepa/`](/papers/rce-form-jepa/) [39]、[`/papers/residual-fabric-utilization/`](/papers/residual-fabric-utilization/) [43] 與 [`/papers/lut-adapt/`](/papers/lut-adapt/) [41] 的現有經審計製品，完整追蹤棘輪完成的一輪轉動：

- **入輪狀態（$s_k$）：** 一份新到達規範作為未見殘差任務進入系統（在 NVIDIA Jetson AGX Thor `TI INA3221` 物理直流電源軌分流器上進行冷態 `RepoFormJepa` 合成：**淨動態 `measured_j` 為 `0.357 J`**，總能耗為 `3.619 J`；或者對於 `R5` 上 `167.77M` 元素 `8` 執行緒資料流排程，`LLM` 基線排程消耗高出 `5.705×` 的 `TI INA238` `measured_j`，而四個得分更高的候選排程方案則暗藏共享記憶體競態或儲存體衝突隱患 [43]）。
- **三介面聯合檢查：** （i）*意圖-語言介面：* 候選程式被剝離為無識別符號的 De Bruijn `Form`（橫跨 Rust、Python 與 C 實現 `0.0` alpha 重新命名漂移），並針對 `EARS` 輸入/輸出探針完成核驗；（ii）*語言-織物介面：* `ucb-fabric` 的 R1-R5 靜態分析器在執行前悉數攔截並拒絕全部 `4 / 4` 個暗藏隱患的高分排程方案 [43]；（iii）*硬體-數學介面：* 存活下來的已驗證製品透過 `BLAKE3` 進行內容定址，並降級進常數時間 `G0` / `VAULT16` `LUT6` `SRAM` 槽位，而非滯留在自迴歸詞元空間內 [39, 41]。
- **出輪狀態（$s_{k+1}$）：** 准入路徑上未經檢查的介面隱患降至 `0`（`4 / 4` 個競態/衝突候選被拒絕）；週期棧中的查詢/路由單元得到直接呼叫（`VAULT16` `64.00 KB` `Beneš-LUT6` `SRAM` 儲存庫重放全部 `1,464 / 1,464` 個已結晶擾動 [41]）；同一條 Jetson AGX Thor `TI INA3221` 電源軌上的重複執行能耗從**淨動態 `measured_j` `0.357 J` 驟降至 `9.17 nJ`**（總能耗 `0.164 µJ`，在同一塊電錶上實現 **`38.9M×` 動態 `measured_j` 縮減**，同時嚴格保持 `TI INA3221`、`TI INA238` 的 `12.226 J` 排程 `measured_j`、宿主機 `RAPL` `reported_j` 與解析 `est_j` 互不混用）。此後每一次後續呼叫均可以 $O(1)$ 複雜度直接繼承這份已驗證收據。全部六項證偽器（`TBS-F1..TBS-F6`）、Felleisen [34] 宏可表達性核心分層，以及 `selected21`/`selected23` Landauer `v3` 表均在 `ucb-threebody`（`UCB v2.0.0 @ 26f9f2a`，[`/data/threebody-v2-0-conformance.json`](/data/threebody-v2-0-conformance.json)，[引導式實驗 #23](/tutorials/?lab=lab-23-ucb-v2-0-threebody-arrive-lstar)，[復現套件 #25](/replication/#ucb-v2-0-threebody-arrive-lstar)）中確定性執行，並實時呈現於 `Commons Scholar v93`（`v0.67.0 @ 3ac6b9b`，`78` 個模型上下文協議（`MCP`）工具，[`https://scholar.askdavidc.ai/threebody`](https://scholar.askdavidc.ai/threebody)）、`JouleDB v0.40.0`（`@ 0ecbd2c`，`132` 個 `MCP` 工具、`67` 格式 `CAS`、簡潔範圍過濾器（`SURF` / `SuRF`）、`FastLanes-1024`、`3` 表 `CDC` `DBSP`、`TPC`-H `SF = 1.0` 僅 `298.9 ms` 及 `SF = 10.0` 幾何平均 `1.34×`、`20.9k TPS` 下 `8 / 8` `PG18` `OLTP`）、`MathGround v82.0.0`（`@ 741afa4`，`HMI` `10.6`，`512` 個 `MCP` 工具、`1,032` 個支柱、`356` 輪波次、`81` 道門檻、`570` 項六核心 Lean `4.36.0` 證明）與 `Wateringhole v0.91.0`（`@ 320bea83`，`221` 個工具、`204` 個 `MCP` 工具、`102` 個應用）。

<div id="9-conclusion" class="anchor-alias" aria-hidden="true"></div>

## 9. 結論

計算的三體（人、作為編碼理論的軟體，以及作為約束與選擇主體的硬體）唯有在彼此之間的每一個介面都顯式化、經由機器檢查並以帶溯源標籤的焦耳能耗明確定價時，才能維持穩定的協同構型。這一要求同樣毫不含糊地延伸至矽片與數學之間的**市場選擇鴻溝**：廠商對單一熱門運算元核心的過度聚焦，令 `265` 個計算原語中的 `232` 個無人建造，並在無聲無息中扭曲了理論界下一步的探索方向。真正彌合這些缺口（而非一味加深現有的 `GEMM` 切片），才是通往高效通用智慧的物理強制函式。[語言星座](/constellation/)與[週期棧](https://compute.openie.dev/stack)提供了開放的度量儀器，逐輪清晰標示出整個迴圈中有多少已經閉合、又有多少仍有待建造。

<div id="10-open-questions-and-falsifiers" class="anchor-alias" aria-hidden="true"></div>

## 10. 開放問題與證偽器

全部六項證偽器均在旨在檢驗它們的實驗執行之前預先鎖定：

| 編號 | 預先註冊的可觀測結果 | 一旦觸發將推翻的主張 |
|---|---|---|
| **TBS-F1** | 在固定多體工作負載上經歷連續多輪推進後，溯源對齊的完工焦耳能耗 $J_k$ 與未經審視的介面假設佔比 $u(s_k)$ 均未下降 | [第 3 節](#3-the-directed-cycle-and-the-ratchet)中的棘輪收緊模型 |
| **TBS-F2** | 語言-織物聯合表達力 $E(L, f)$ 在下游缺陷率與能耗結果上對語言的排序能力，並不優於平凡基線（僅靠原始構造計數 $C(L)$） | [第 6.1 節](#61-expressiveness-elf-capped-by-shipped-silicon)中作為診斷儀器的表達力指標 |
| **TBS-F3** | 夏農冗餘度 $R_{\text{Shannon}}(L)$ 與壓縮規範 DAG 代理指標 $\widehat{R}_K(L; P)$ 對語言的區分能力，均未超越原始表層與構造之比 $N/C$ | [第 6.3 節](#63-redundancy-rl-shannon-and-kolmogorov-proxies)中的冗餘度座標與柯爾莫哥洛夫代理指標 |
| **TBS-F4** | 實測生產程式所需的某項語義原語無法在 `131` 構造表層核心上表示，或無法在不發生靜默語義丟失的前提下在 `64` 原子 `BondWord` 核心上賦予型別（`BOND-F1` / `BOND-F5`） | [第 5 節](#5-the-constellation-as-the-map)所陳述的當前 `131` 構造 / `64` 原子基底假說（要求修訂基底，但無需拋棄度量框架本身） |
| **TBS-F5** | 當各主體內部均自洽時，對多體計算閉環的實證失效審計發現了無法歸因於全部三個介面（`intent-language`、`language-fabric`、`market-selection`）中任何一個的系統性失效 | [第 2 節](#2-the-three-bodies-redefined)與[第 4 節](#4-three-failure-modes-one-per-interface)中的三體介面解釋框架 |
| **TBS-F6** | 在對齊矽片面積與功耗預算的前提下，實現了週期棧 `232` 個缺口單元中更大比例的計算織物，相較於單純加深稠密矩陣乘法的織物，在完工焦耳能耗（`measured_j`）或下游應用時延上並未展現出可度量的優勢 | [第 7 節](#7-hardware-as-an-agent-constrains-and-selects)與[第 8 節](#8-closing-all-three-gaps-completeness-as-a-moat)中關於“完備性即護城河”的主張與工程處方 |

伴隨上述證偽器，還有四個開放的基礎性問題留待持續探究：

1. **全函式步形式對比按計算底線索引的完備性（已在[研究 #35](/papers/ideal-language-derivation/) 中予以回應）。** 規範的 `RCE` `Form` 在每一次狀態轉移上強制要求終止性，且不增添任何無界內部紙帶算力，而傳統文獻往往將表達力與 `1936` 年圖靈完備性（$\varphi_1$）混為一談。按計算底線 $\varphi$ 對完備性進行顯式索引即可消解這一張力：全函式 `RCE` 驗證環（`G0..G4`）與 `Linux eBPF` 棲身於有界時間可判定子底線，開放事件迴圈棲身於有限狀態加互動底線（$\varphi_3$，在時間上無界而在內部狀態上有限），而市場選擇則在外部充當非惡意的採用率邊界條件，並對照 `candidate L*_φ` 持續加以校準修正。
2. **軟體主體的粒度。** `軟體 = 作為編碼理論的語言`究竟是一個單一而乾淨的主體，還是實證失效模式終將迫使我們將其拆分為四體系統，把*宣告式語言規範*與*最佳化降級編譯器*分離開來？
3. **零插補下直接可計算的 $E(L, f)$ 與 $F(L, f)$。** 鑑於隱藏在庫中的併發/驗證語義（佔語法節點不足 `< 0.5%`）以及跨基準測試的工具鏈方差 [32]，究竟怎樣的最小呼叫解析靜態分析加上無特權硬體計數器協議（將 `perf` 指令計數與物理直流分流器配對），才能使 $E(L, f)$ 與蘭道爾歸一化的 $F(L, f)$ 橫跨全部 `240` 種程式語言實現零插補行的直接計算？
4. **促使廠商填補缺口的激勵機制。** 怎樣的開放披露制度、基準測試採購規則或多專案矽片拼車晶圓經濟學（`SKY130`、`SG13G2`、`GF180` 或可重構 `LUT6` 疊加層），才能使硬體廠商填補`週期棧`缺口單元的商業成本低於再流片一代稠密 `GEMM` 陣列？

<div id="references" class="anchor-alias" aria-hidden="true"></div>

## 參考文獻

<ol data-refs>
<li>Open Interface Engineering, "The Pursuit of AGI Resolves the Three-Body Problem in Computing," 2026. <a href="/papers/three-body/">/papers/three-body/</a></li>
<li>Mars Climate Orbiter Mishap Investigation Board, <i>Phase I Report</i>, National Aeronautics and Space Administration, November 1999. <a href="https://llis.nasa.gov/llis_lib/pdf/1009464main1_0641-mr.pdf">https://llis.nasa.gov/llis_lib/pdf/1009464main1_0641-mr.pdf</a></li>
<li>J.-L. Lions et al., <i>Ariane 5: Flight 501 Failure, Report by the Inquiry Board</i>, Paris, 19 July 1996. <a href="https://esamultimedia.esa.int/docs/esa-x-1819eng.pdf">https://esamultimedia.esa.int/docs/esa-x-1819eng.pdf</a></li>
<li>H. Wright, "Hyrum's Law," in T. Winters, T. Manshreck, and H. Wright (eds.), <i>Software Engineering at Google</i>, O'Reilly, 2020, ch. 1 and ch. 8. <a href="https://www.hyrumslaw.com/">https://www.hyrumslaw.com/</a></li>
<li>J. Spolsky, "The Law of Leaky Abstractions," <i>Joel on Software</i>, 11 November 2002. <a href="https://www.joelonsoftware.com/2002/11/11/the-law-of-leaky-abstractions/">https://www.joelonsoftware.com/2002/11/11/the-law-of-leaky-abstractions/</a></li>
<li>P. Zave and M. Jackson, "Four dark corners of requirements engineering," <i>ACM Transactions on Software Engineering and Methodology</i> 6(1), pp. 1-30, 1997. doi:<a href="https://doi.org/10.1145/237432.237434">10.1145/237432.237434</a></li>
<li>M. E. Conway, "How do committees invent?," <i>Datamation</i> 14(4), pp. 28-31, April 1968.</li>
<li>D. L. Parnas, "On the criteria to be used in decomposing systems into modules," <i>Communications of the ACM</i> 15(12), pp. 1053-1058, 1972. doi:<a href="https://doi.org/10.1145/361598.361623">10.1145/361598.361623</a></li>
<li>H. Poincaré, "Sur le problème des trois corps et les équations de la dynamique," <i>Acta Mathematica</i> 13, pp. 1-270, 1890.</li>
<li>J. Barrow-Green, <i>Poincaré and the Three Body Problem</i>, History of Mathematics, vol. 11, American Mathematical Society, 1997.</li>
<li>S. Hooker, "The hardware lottery," <i>Communications of the ACM</i> 64(12), pp. 58-65, 2021. doi:<a href="https://doi.org/10.1145/3467017">10.1145/3467017</a></li>
<li>C. E. Shannon, "A mathematical theory of communication," <i>Bell System Technical Journal</i> 27(3), pp. 379-423 and 27(4), pp. 623-656, 1948. doi:<a href="https://doi.org/10.1002/j.1538-7305.1948.tb01338.x">10.1002/j.1538-7305.1948.tb01338.x</a></li>
<li>R. Landauer, "Irreversibility and heat generation in the computing process," <i>IBM Journal of Research and Development</i> 5(3), pp. 183-191, 1961. doi:<a href="https://doi.org/10.1147/rd.53.0183">10.1147/rd.53.0183</a></li>
<li>A. Bérut, A. Arakelyan, A. Petrosyan, S. Ciliberto, R. Dillenschneider, and E. Lutz, "Experimental verification of Landauer's principle linking information and thermodynamics," <i>Nature</i> 483, pp. 187-189, 2012. doi:<a href="https://doi.org/10.1038/nature10872">10.1038/nature10872</a></li>
<li>Open Interface Engineering, "The Communication Tool Avalanche: Biophysical Thresholds, Attested Multi-Agent Orchestration, and Physical Shunt Telemetry," 2026 (45 Lean 4.36.0 theorems in <code>openie-research-experiments/communication-avalanche/{QuorumRatchet,OrchestrationFlow,EnzymaticSynthesis}.lean</code>). <a href="/papers/communication-avalanche/">/papers/communication-avalanche/</a></li>
<li>Open Interface Engineering, "Reality Code Engine (RCE): Deterministic Total Step Forms and Verified Replay," 2026. <a href="/papers/rce/">/papers/rce/</a></li>
<li>S. Legg and M. Hutter, "Universal intelligence: A definition of machine intelligence," <i>Minds and Machines</i> 17(4), pp. 391-444, 2007. doi:<a href="https://doi.org/10.1007/s11023-007-9079-x">10.1007/s11023-007-9079-x</a></li>
<li>M. R. Morris et al., "Position: Levels of AGI for operationalizing progress on the path to AGI," <i>Proceedings of the 41st International Conference on Machine Learning</i>, PMLR 235, 2024. <a href="https://arxiv.org/abs/2311.02462">https://arxiv.org/abs/2311.02462</a></li>
<li>RISC-V International, <i>The RISC-V Instruction Set Manual, Volume I: Unprivileged Architecture</i>, ratified specification, 2024. <a href="https://riscv.org/technical/specifications/">https://riscv.org/technical/specifications/</a></li>
<li>M. McLoughlin, A. Sheng, C. Fallin, B. Parno, F. Brown, and A. VanHattum, "Scaling instruction-selection verification against authoritative ISA semantics," <i>Proceedings of the ACM on Programming Languages</i> 9(OOPSLA2), Article 418, pp. 4064-4090, 2025. doi:<a href="https://doi.org/10.1145/3764383">10.1145/3764383</a></li>
<li>A. Cockburn, "Hexagonal architecture," Alistair Cockburn practitioner article, 2005. <a href="https://alistair.cockburn.us/hexagonal-architecture/">https://alistair.cockburn.us/hexagonal-architecture/</a></li>
<li>S. Nanz and C. A. Furia, "A comparative study of programming languages in Rosetta Code," <i>Proceedings of the 37th International Conference on Software Engineering (ICSE)</i>, pp. 778-788, 2015. <a href="https://arxiv.org/abs/1409.0252">https://arxiv.org/abs/1409.0252</a></li>
<li>Open Interface Engineering, "The Universal Coding Basis: An Orthogonal 64-Element Computational Nucleus and Deterministic Design Gate for Software Automation (<code>UCB v2.0.0 @ 26f9f2a</code>, <code>24</code> <code>#![no_std]</code> crates, <code>350</code> measured grammars, <code>ucb-arrive</code> <code>BondWord(u32)</code>, and <code>ucb-threebody</code> <code>selected23</code>)," 2026. <a href="/papers/universal-coding-basis/">/papers/universal-coding-basis/</a> · <a href="/papers/ideal-language-derivation/">/papers/ideal-language-derivation/</a> · <a href="/tutorials/?lab=lab-23-ucb-v2-0-threebody-arrive-lstar">Guided Lab #23</a> · <a href="/replication/#ucb-v2-0-threebody-arrive-lstar">Replication Kit #25</a> · <a href="https://scholar.askdavidc.ai/threebody">https://scholar.askdavidc.ai/threebody</a></li>
<li>R. Turner and A. H. Eden, "Towards a programming language ontology," in G. Dodig-Crnkovic and S. Stuart (eds.), <i>Computation, Information, Cognition: The Nexus and the Liminal</i>, Cambridge Scholars Publishing, pp. 147-159, 2007. <a href="https://eden-study.org/pubs/2007ontology/">https://eden-study.org/pubs/2007ontology/</a></li>
<li>A. H. Eden and R. Turner, "Problems in the ontology of computer programs," <i>Applied Ontology</i> 2(1), pp. 13-36, 2007. doi:<a href="https://doi.org/10.3233/APO-2007-026">10.3233/APO-2007-026</a></li>
<li>G. D. Plotkin, "A structural approach to operational semantics," <i>The Journal of Logic and Algebraic Programming</i> 60-61, pp. 17-139, 2004 (original Aarhus technical report DAIMI FN-19, 1981). doi:<a href="https://doi.org/10.1016/j.jlap.2004.05.001">10.1016/j.jlap.2004.05.001</a></li>
<li>A. J. Bernstein, "Analysis of programs for parallel processing," <i>IEEE Transactions on Electronic Computers</i> EC-15(5), pp. 757-763, 1966. doi:<a href="https://doi.org/10.1109/PGEC.1966.264565">10.1109/PGEC.1966.264565</a></li>
<li>S. Dago and L. Bellon, "Shifting erasure cost below the Landauer bound with a demon-biased thermal bath," <i>Physical Review Letters</i> 137(14), 147101, 2026. doi:<a href="https://doi.org/10.1103/rw6w-bskc">10.1103/rw6w-bskc</a></li>
<li>T. Shimizu, K. Chida, G. Yamahata, and K. Nishiguchi, "Thermodynamic constraints in dynamic random-access memory cells: Experimental verification of energy efficiency limits in information erasure," <i>Physical Review Letters</i> 136(11), 117103, 2026. doi:<a href="https://doi.org/10.1103/1sgm-dhys">10.1103/1sgm-dhys</a></li>
<li>R. Pereira, M. Couto, F. Ribeiro, R. Rua, J. Cunha, J. P. Fernandes, and J. Saraiva, "Ranking programming languages by energy efficiency," <i>Science of Computer Programming</i> 205, 102609, 2021. doi:<a href="https://doi.org/10.1016/j.scico.2021.102609">10.1016/j.scico.2021.102609</a></li>
<li>P. J. Fleming and J. J. Wallace, "How not to lie with statistics: The correct way to summarize benchmark results," <i>Communications of the ACM</i> 29(3), pp. 218-221, 1986. doi:<a href="https://doi.org/10.1145/5666.5673">10.1145/5666.5673</a></li>
<li>N. van Kempen, H. Kwon, D. T. Nguyen, and E. D. Berger, "It's not easy being green: On the energy efficiency of programming languages," <i>Proceedings of the IEEE/ACM International Conference on Automated Software Engineering (ASE)</i>, 2025. doi:<a href="https://doi.org/10.1109/ASE63991.2025.00131">10.1109/ASE63991.2025.00131</a></li>
<li>C. Böhm and G. Jacopini, "Flow diagrams, Turing machines and languages with only two formation rules," <i>Communications of the ACM</i> 9(5), pp. 366-371, 1966. doi:<a href="https://doi.org/10.1145/355592.365646">10.1145/355592.365646</a></li>
<li>M. Felleisen, "On the expressive power of programming languages," <i>Science of Computer Programming</i> 17(1-3), pp. 35-75, 1991. doi:<a href="https://doi.org/10.1016/0167-6423(91)90036-W">10.1016/0167-6423(91)90036-W</a></li>
<li>J. A. S. Angus and M. T. Whitaker, "Parameter extraction using the Winograd Fourier transform," <i>Proceedings of the European Conference on Speech Technology (ECST)</i>, Edinburgh, pp. 1144-1147, 1987. doi:<a href="https://doi.org/10.21437/ECST.1987-59">10.21437/ECST.1987-59</a></li>
<li>R. H. Cushman, "EDN product showcase: ICs and semiconductors," <i>EDN</i>, 16 July 1982 (online publisher reprint; print page unverified). <a href="https://www.edn.com/edn-product-showcase-ics-and-semiconductors/">https://www.edn.com/edn-product-showcase-ics-and-semiconductors/</a></li>
<li>Texas Instruments, <i>TMS320 Family Development Support Reference Guide (SPRU011)</i>, Table 2-3, p. 2-13, 1986. <a href="https://bitsavers.org/components/ti/TMS320xx/tools/TI_TMS320_Development_Support_Reference_Guide_1986.pdf">https://bitsavers.org/components/ti/TMS320xx/tools/TI_TMS320_Development_Support_Reference_Guide_1986.pdf</a></li>
<li>N. Fridman, I. Keren, A. Noah, Y. Zur, M. E. Huber, N. Katz, R. Willa, H. Steinberg, and Y. Anahory, "Approaching Landauer's limit in a single superconducting vortex memory bit," <i>Nature Communications</i> 17, 11101, 2026. doi:<a href="https://doi.org/10.1038/s41467-026-77988-x">10.1038/s41467-026-77988-x</a></li>
<li>Open Interface Engineering, "FormJEPA: Non-Collapse Canonical Program World Models, Federated Training, and Closed-Loop Actuator Verification," 2026. <a href="/papers/rce-form-jepa/">/papers/rce-form-jepa/</a></li>
<li>Open Interface Engineering, "Formulaic Mastery and Code + Simulation Dreaming: Why a World Model Is Still Not a Formula," 2026. <a href="/papers/formulaic-mastery-dreaming/">/papers/formulaic-mastery-dreaming/</a></li>
<li>Open Interface Engineering, "Downward Compilation of Admitted Intelligence into Lookup Tables and Reconfigurable Logic (lut-adapt)," 2026. <a href="/papers/lut-adapt/">/papers/lut-adapt/</a></li>
<li>Open Interface Engineering, "Liquid Silicon: Bit-Exact Portable Hardware Lowering Across Open Foundries and Reconfigurable Fabrics," 2026. <a href="/papers/liquid-silicon/">/papers/liquid-silicon/</a></li>
<li>Open Interface Engineering, "After the Language-to-Machine Mapping Closes: Residual Fabric Utilization, Gear-Leakage Accounting, and Workload Break-Even Falsifiers," 2026. <a href="/papers/residual-fabric-utilization/">/papers/residual-fabric-utilization/</a></li>
</ol>
