---
title: "原型理想語言：推導公式與多策略研究計劃"
deck: "停止語法構造列舉，從第一性原理推導候選理想語言 L*_phi：橫跨八種計算底線、在 Felleisen 獨立原語之上執行以底線為引數的蘭道爾能耗最小化，配以二十一條確定性驗證策略、十二項證偽器，以及覆蓋 12,117 種語言的可重放 (U, O, R) 差分標尺。"
source: ideal-language-derivation
lang: zh-Hant
complete: true
---

<div id="the-prototypical-ideal-language-a-derived-formula-and-multi-strategy-research-plan" class="anchor-alias" aria-hidden="true"></div>

<ul id="terms" class="sr-only" aria-label="已定義的縮略語與縮寫">
  <li>ABI: 應用程式二進位介面（Application Binary Interface）</li>
  <li>ADC: 模數轉換器（Analog-to-Digital Converter）</li>
  <li>ADT: 代數資料型別（Algebraic Data Type）</li>
  <li>AGX: 自主機器圖形與計算模組（Autonomous Machines Graphics and Compute Module）</li>
  <li>AI: 人工智慧（Artificial Intelligence）</li>
  <li>AIEE: 美國電氣工程師學會（American Institute of Electrical Engineers）</li>
  <li>AMS: 美國數學學會（American Mathematical Society）</li>
  <li>AMD: 超威半導體公司（Advanced Micro Devices）</li>
  <li>AOT: 提前編譯（Ahead-Of-Time compilation）</li>
  <li>API: 應用程式程式設計介面（Application Programming Interface）</li>
  <li>APU: 加速處理器（Accelerated Processing Unit）</li>
  <li>ARM64: 64 位 Arm 架構（64-bit Arm Architecture）</li>
  <li>ASE: 自動化軟體工程會議（Automated Software Engineering）</li>
  <li>AWK: AWK text-processing language</li>
  <li>AST: 抽象語法樹（Abstract Syntax Tree）</li>
  <li>BEAM: Bogdan 的 Erlang 抽象機（Bogdan's Erlang Abstract Machine）</li>
  <li>BPF: 伯克利資料包過濾器（Berkeley Packet Filter）</li>
  <li>BSS: Blum-Shub-Smale 實數機器模型</li>
  <li>BTF: BPF 型別格式（BPF Type Format）</li>
  <li>CACM: ACM 通訊（Communications of the ACM）</li>
  <li>CAS: 內容定址儲存（Content-Addressed Storage）</li>
  <li>CBF: 控制屏障函式（Control Barrier Function）</li>
  <li>CCC: 笛卡爾閉範疇（Cartesian Closed Category）</li>
  <li>CGO: 程式碼生成與最佳化研討會（Code Generation and Optimization Symposium）</li>
  <li>CHERI: 能力硬體增強型 RISC 指令集（Capability Hardware Enhanced RISC Instructions）</li>
  <li>CI: 持續整合（Continuous Integration）</li>
  <li>CIM: 相干伊辛機（Coherent Ising Machine）</li>
  <li>CLBG: 計算機語言基準測試博弈（Computer Language Benchmarks Game）</li>
  <li>CLR: 公共語言執行時（Common Language Runtime）</li>
  <li>CMOS: 互補金氧半導體（Complementary Metal-Oxide-Semiconductor）</li>
  <li>CPS: 續延傳遞風格（Continuation-Passing Style）</li>
  <li>CPU: 中央處理器（Central Processing Unit）</li>
  <li>CSP: 通訊順序程序（Communicating Sequential Processes）</li>
  <li>CSS: Calderbank-Shor-Steane 量子糾錯碼</li>
  <li>CSV: 逗號分隔值（Comma-Separated Values）</li>
  <li>DAG: 有向無環圖（Directed Acyclic Graph）</li>
  <li>DC: 直流電（Direct Current）</li>
  <li>DMA: 直接記憶體訪問（Direct Memory Access）</li>
  <li>DOI: 數字物件識別符號（Digital Object Identifier）</li>
  <li>DRAM: 動態隨機存取記憶體（Dynamic Random-Access Memory）</li>
  <li>DSL: 領域特定語言（Domain-Specific Language）</li>
  <li>DSP: 數字訊號處理器（Digital Signal Processor）</li>
  <li>EDVAC: 離散變數自動電子計算機（Electronic Discrete Variable Automatic Computer）</li>
  <li>ENTCS: 理論電腦科學電子筆記（Electronic Notes in Theoretical Computer Science）</li>
  <li>FFT: 快速傅立葉變換（Fast Fourier Transform）</li>
  <li>FIFO: 先進先出硬體佇列（First-In, First-Out hardware queue）</li>
  <li>FPGA: 現場可程式設計門陣列（Field-Programmable Gate Array）</li>
  <li>G0: 原始節點型別粒度或常數時間查詢檔位</li>
  <li>G1: 規範化構造名稱粒度</li>
  <li>G2: 概念詞庫粒度</li>
  <li>G3: 語義層粒度</li>
  <li>GC: 垃圾回收（Garbage Collection）</li>
  <li>GHC: 格拉斯哥 Haskell 編譯器（Glasgow Haskell Compiler）</li>
  <li>GPAC: 通用模擬計算機（General Purpose Analog Computer）</li>
  <li>GPU: 圖形處理器（Graphics Processing Unit）</li>
  <li>HOPL: 程式語言史會議（History of Programming Languages）</li>
  <li>HTML: 超文字標記語言（HyperText Markup Language）</li>
  <li>IBM: 國際商業機器公司（International Business Machines）</li>
  <li>ICALP: 自動機、語言與程式設計國際學術會議（International Colloquium on Automata, Languages, and Programming）</li>
  <li>IDL: 理想推導語言證偽器家族（Ideal Derived Language falsifier family）</li>
  <li>IEEE: 電氣與電子工程師協會（Institute of Electrical and Electronics Engineers）</li>
  <li>INA238: Texas Instruments 精密數字功率監測器</li>
  <li>INA3221: Texas Instruments 三通道分流與匯流排電壓監測器</li>
  <li>IO: 輸入與輸出（Input and Output）</li>
  <li>IOReport: Apple Silicon 無特權能耗遙測子系統</li>
  <li>IQR: 四分位距（Interquartile Range）</li>
  <li>IR: 中間表示（Intermediate Representation）</li>
  <li>ISA: 指令集架構（Instruction Set Architecture）</li>
  <li>JACM: ACM 學報（Journal of the ACM）</li>
  <li>JIT: 即時編譯（Just-In-Time compilation）</li>
  <li>JLAP: 邏輯與代數程式設計期刊（Journal of Logic and Algebraic Programming）</li>
  <li>JSC: JavaScriptCore 虛擬機器（JavaScriptCore virtual machine）</li>
  <li>JSON: JavaScript 物件表示法（JavaScript Object Notation）</li>
  <li>JVM: Java 虛擬機器（Java Virtual Machine）</li>
  <li>KL: Kullback-Leibler 散度</li>
  <li>LMCS: 電腦科學中的邏輯方法（Logical Methods in Computer Science）</li>
  <li>LLVM: 底層虛擬機器編譯器基礎設施（Low Level Virtual Machine compiler infrastructure）</li>
  <li>LSP: 語言伺服器協議（Language Server Protocol）</li>
  <li>LUT: 查詢表（Lookup Table）</li>
  <li>MDL: 最小描述長度（Minimum Description Length）</li>
  <li>MLIR: 多級中間表示（Multi-Level Intermediate Representation）</li>
  <li>MLISP: 含 9 條命令的圖靈完備極小 LISP 核心</li>
  <li>MMIO: 記憶體對映輸入與輸出（Memory-Mapped Input and Output）</li>
  <li>MPU: 記憶體保護單元（Memory Protection Unit）</li>
  <li>MUX: 多路複用器（Multiplexer）</li>
  <li>N64: 64 原子通用編碼基底核心（Sixty-four-atom Universal Coding Basis nucleus）</li>
  <li>NVIDIA: NVIDIA 加速計算硬體</li>
  <li>ODE: 常微分方程（Ordinary Differential Equation）</li>
  <li>OISC: 單指令集計算機（One-Instruction Set Computer）</li>
  <li>OOPSLA: 物件導向程式設計、系統、語言與應用會議（Object-Oriented Programming, Systems, Languages, and Applications）</li>
  <li>OS: 作業系統（Operating System）</li>
  <li>PHP: PHP Hypertext Preprocessor</li>
  <li>PLDB: 程式語言資料庫（Programming Language Database）</li>
  <li>PLDI: 程式語言設計與實現會議（Programming Language Design and Implementation）</li>
  <li>PNAS: 美國國家科學院院刊（Proceedings of the National Academy of Sciences）</li>
  <li>PR: 拉取請求（Pull Request）</li>
  <li>QIR: Quantum Intermediate Representation</li>
  <li>RAM: 隨機存取記憶體（Random-Access Memory）</li>
  <li>RAPL: 執行平均功率限制（Running Average Power Limit）</li>
  <li>RCE: Reality Code Engine</li>
  <li>RFC: 徵求意見稿（Request for Comments）</li>
  <li>RISC: 精簡指令集計算機（Reduced Instruction Set Computer）</li>
  <li>SC: 弛豫穩態組合規則族（Settle-Composition rule family）</li>
  <li>SHA: 安全雜湊演算法（Secure Hash Algorithm）</li>
  <li>SIMD: 單指令多資料（Single Instruction, Multiple Data）</li>
  <li>SKI: S、K、I 組合子演算</li>
  <li>SNR: 訊雜比（Signal-to-Noise Ratio）</li>
  <li>SPIR: 標準可移植中間表示（Standard Portable Intermediate Representation）</li>
  <li>SQL: 結構化查詢語言（Structured Query Language）</li>
  <li>SRAM: 靜態隨機存取記憶體（Static Random-Access Memory）</li>
  <li>SSA: 靜態單賦值（Static Single Assignment）</li>
  <li>SSH: 安全外殼協議（Secure Shell）</li>
  <li>SUBLEQ: 相減且小於等於零則跳轉指令（Subtract and Branch if Less than or Equal to Zero）</li>
  <li>TBS: 三體解決方案證偽器家族（Three-Body Solution falsifier family）</li>
  <li>TI: Texas Instruments</li>
  <li>TOPLAS: 程式語言與系統彙刊（Transactions on Programming Languages and Systems）</li>
  <li>UCB: 通用編碼基底（Universal Coding Basis）</li>
  <li>UI: 使用者介面（User Interface）</li>
  <li>URL: 統一資源定位符（Uniform Resource Locator）</li>
  <li>VM: 虛擬機器（Virtual Machine）</li>
  <li>Wasm: WebAssembly</li>
  <li>WasmGC: WebAssembly 垃圾回收擴充套件（WebAssembly Garbage Collection extension）</li>
</ul>

<p class="font-mono text-xs text-brand-slate mb-6">
  歸檔印刷版本：<a href="/pdfs/ideal-language-derivation.pdf">HTML 轉 PDF</a> · <a href="/pdfs/latex/ideal-language-derivation.pdf">LaTeX 排版 PDF</a>（<a href="/pdfs/latex/ideal-language-derivation.tex">.tex 原始碼</a>）· 第一波與第二波確定性收據（<code>17/21</code> 條研究軌，<code>26</code> 份檔案）：<a href="/data/lstar/manifest.json">/data/lstar/manifest.json</a>（<code>sha256: d085138572f8b403...</code>）
</p>

> **核心結論：公式優於列舉。** `131` 只是一個普查結果：即在已測量的 Tree-sitter 語法中越過 `8.8%` 頻率截斷線的表層構造名稱數量（在 `25%` 截斷線下則為 `45 ± 1`）。它從來都不是終點。理想語言是我們推導出的不動點 $L^*_\varphi$。它的規模源自公式推導，而非預先人為選定。圖靈完備性只是 $L^*_\varphi$ 之下的一種歷史候選計算底線，必須在能量有界、狀態有限且持續互動的矽片面前接受檢驗，而非不加質疑地作為前提假定。離散二進位開關同樣不被預先假定：如果某個原語之所以成立，僅僅是因為電晶體讓雙穩態開關變得廉價，那麼它只是電晶體時代的副產物，而非獨立於物理載體的計算不變式。每一個原語都必須贏得雙重准入資格：一次靠局部表達力，一次靠焦耳能耗。

---

<div id="abstract" class="anchor-alias" aria-hidden="true"></div>

## 摘要

[語言星座（The Language Constellation）](/constellation/)及配套研究的早期迭代曾將實測的 Tree-sitter 語法投影至 `131` 個句法構造之上，並在 `64` 生成元通用編碼基底（`UCB` / `N64`）內部針對該輸入矩陣確立了條件最小描述長度（`MDL`）壓縮性質。然而，對這一流水線的深入審計揭示了**密集觀測**（第谷·布拉赫的星表）與**第一性原理推導**（約翰內斯·開普勒的軌道方程）之間的根本分野：用編輯部選定的截斷閾值 $\theta$ 過濾 AST 節點頻率，統計出的只是歷史上語言設計者最常相互模仿與複製的表層特徵（在 `G1` 已宣告語法上取 $\theta \approx 8.8\%$ 時為 `131` 個名稱；取 $\theta = 25\%$ 時為 `45 ± 1`），而非物理可實現的計算系統究竟必須表達什麼。

本文將原型理想語言表述為一個受約束的蘭道爾能耗最小化問題：

$$L^*_\varphi = \arg\min_{C \subseteq U} \Lambda(C) \quad \text{subject to} \quad \text{cover}(C) = S,\; \text{Floor}_\varphi(C),\; \forall c \in C : \text{Indep}(c, C),$$

其中獨立性條件要求要麼滿足 Felleisen 非宏可表達性 $c \notin \text{MacroExp}(C \setminus \{c\})$，要麼在鎖定任務套件上的能耗溢付比滿足 $\rho_{\text{enc}}(c) > \kappa$。第 1 節沒有把 Church-Turing 完備性奉為先驗公理，而是將**八種候選計算底線** $\varphi \in \Phi$ 並排置於同一檢驗臺上進行對比評估：從 Turing/Church/Kleene/Post（`1936`，約 `~5` 個無型別原語）與 Gandy 機制（`1980`，約 `~6` 個原語），到本文選定的工作底線，即**帶蘭道爾擦除核算的有限狀態加互動底線**（約 `~10-12` 個開放原語），再到可逆計算底線、連續模擬底線（`GPAC`/`BSS`）、能量景觀底線（`Hopfield`/`Ising`，在 `'step'` 之外引入 `'settle'`）以及熱力學/存內計算底線，並由上方的超圖靈計算（`Copeland 2002`）嚴格充當非物理證偽圍欄。

為防止任何單一方法論把統計普查偏置悄悄帶回 $L^*_\varphi$，第 2 節將 `131` 作為 `census v1` 截斷值退役並建立差分評估，第 3 節對受約束的蘭道爾能耗代價模型加以形式化，第 4 節設立七道**標尺就緒門檻（Ruler Readiness Gates）**，第 5 節則預先註冊了一套橫跨 `Primitive`（原語）、`Energy`（能量）、`Descriptive`（描述性）與 `Adversarial`（對抗性）四大功能簇的**二十一策略確定性研究計劃（`S1`-`S21`）**。第 6 節彙報了橫跨 `26` 份逐位可復現內容定址製品（`sha256: d0851385...`）的**第一波與第二波確定性執行結果（`17 / 21` 條研究軌：`S1`-`S6`、`S8`-`S11`、`S14`-`S17`、`S19`-`S21`）**：**`6 / 6` 條非普查 `Primitive` 研究軌**（`S1`、`S5` `CCC`/效應處理器、`S6` Rissanen 兩部 `MDL`、`S8` 線性邏輯/Curry-Howard、`S9` $\pi$-演算/`CSP`、`S15` 程式合成加 `S17` `SKI`/`OISC` 下界）在同構意義下一致收斂於 **`10` 個核心原語**（唯有當動態能力密封/解封許可權衰減被顯式具體化時才增至 `11` 個；靜態能力在詞法 $\nu$-作用域紀律下新增 `0` 個原語）；橫跨 `Framework Ryzen AI Max+ 395`（`Linux powercap` RAPL，`11` 種語言，協同第一波 `Intel i9-13900H` RAPL 先導實驗）、`Apple M3 Ultra`（`macmon` IOReport，`20` 種語言）與 `Apple M5 Max`（`macmon`，`8` 種語言）的無特權三宿主機能耗掃描校準得出 $\kappa = 4.0$（三宿主機幾何平均編碼溢付比為 `3.19×`-`15.32×`；`M5 Max` 對比 `M3 Ultra` 的總能耗 `Spearman ρ = 1.000`，對比 `Ryzen AI Max+ 395` 的 `Spearman ρ = 0.900`）；前瞻性留出（holdout）評估在新到達語法 `287..311` 上取得 **`25 / 25`（`100.0% >= 95%`）** 通過率（在 `287..350` 全部擴充套件語法上達 `64 / 64`），且所需新增原語數為 `0`。第 7 節陳述十二項證偽器（`IDL-F1`-`IDL-F12`），第 8 節閉環全部七項跨站點對賬條目，第 9 節記錄五步上線推進次序。在第三波研究軌（`S7`、`S12`、`S13`、`S18`）與顯式標尺閾值最終簽核完成之前，所推導出的核心嚴格保留 **`candidate L*_φ (still refining)`**（仍在精化中的候選 $L^*_\varphi$）標籤。

---

<div id="1-the-ideal-language-as-a-derivable-formula" class="anchor-alias" aria-hidden="true"></div>

## 1. 作為可推導公式的理想語言

<div id="11-moving-beyond-the-1936-clerk-model" class="anchor-alias" aria-hidden="true"></div>

### 1.1 超越 1936 年的文員模型

語言設計的核心問題已不再是*“圖靈完備性要求什麼？”*，而是*“任何物理可實現的計算系統必須表達什麼，且需要付出怎樣的熱力學代價？”*

`1936` 年，Alan Turing [1] 透過理想化一位擁有有限局部注意力與無限紙帶供應的人類文員，回答了希爾伯特的*判定問題（Entscheidungsproblem）*。同一年，Alonzo Church（`\lambda`-演算 [2]）、Stephen Kleene（$\mu$-遞迴函式 [3]）與 Emil Post（組合重寫規則 [4]）各自獨立抵達了外延等價的可計算整數函式類。他們的殊途同歸有力揭示了在無界草稿空間上進行機械符號演算的理論極限。然而，這**並不是**關於一臺能量受限、狀態有限且與物理感測器、網路及執行器耦合的真實機器應當原生表達什麼的證據。

每一個真實計算系統都在執行六項不可約的物理動作：它**區分狀態**、**跨時間保持狀態**、**重複狀態轉移**、**組合模組化部件**、**與外部環境交換資訊**，並且**每擦除一位元至少耗散 $k_B T \ln 2$ 的熱量**。究竟哪種極小形式化底線能夠恰如其分地刻畫這些操作，是一個可檢驗的引數 $\varphi$，而非源自 `1936` 年的不容置疑的遺產。

<div id="12-eight-candidate-computational-floors-side-by-side" class="anchor-alias" aria-hidden="true"></div>

### 1.2 八種候選計算底線並排評估

表 1 對研究軌 `S1`（[`/data/lstar/`](/data/lstar/manifest.json)）中所執行的 $\Phi$ 內八種候選計算底線進行了並排評估。

| 計算底線 $\varphi$ | 主要文獻來源 | 核心論斷 | 對構造集合的推論（`S1` 輸出） |
| :--- | :--- | :--- | :--- |
| **$\varphi_1$ · Turing / Church / Kleene / Post（`1936`）** | Turing [1]、Church [2]、Kleene [3]、Post [4] | 無界紙帶或無限制遞迴定義了有效可計算性 | 需要條件分支、無界遞迴/迴圈與無界狀態。原則上單靠無型別 $\lambda$ 即足夠；在計入能耗定價前約有 `~5` 個原語（`\lambda`、choice、loop、ref、control）；併發與型別退化為全域性編碼 |
| **$\varphi_2$ · Gandy 機制（`1980`）** | Gandy [5]、Deutsch [6] | 物理離散機器服從有限狀態密度、因果局域性與有界訊號傳播速度，其可計算能力不超越圖靈機 | 與 $\varphi_1$ 具有相同的漸近可判定性，但因果局域性將**有界並行組合**（約 `~6` 個原語）從全域性交錯編碼提升為結構性必需原語 |
| **$\varphi_3$ · 有限狀態 + 互動 + 蘭道爾核算（工作選擇）** | Milner [7]、Wegner [8]、Landauer [9] | 真實矽片是與環境耦合的有限狀態轉換器；無界儲存是對外部發起的分配請求，且位元擦除必須支付 $k_B T \ln 2$ | 無界內部紙帶轉化為**通道互動**；迴圈僅在**時間**上無界，而在內部空間上有限；加入蘭道爾編碼上界（`\kappa`）+ 型別密封 + 規範後，得出**約 `~10-12` 個開放原語** |
| **$\varphi_4$ · 可逆 / 蘭道爾有界底線（`1961-1973`）** | Landauer [9]、Bennett [10]、Bérut 等人 [11] | 唯有邏輯位元擦除才揹負強制性的 $k_B T \ln 2$ 下限；雙射更新可避免根本性的擦除發熱 | 破壞性賦值分解為**可逆更新**（`x ^= f(y)`）外加一個**顯式計價的 `erase` 構造**，令熱力學耗散在語法層面清晰可見 |
| **$\varphi_5$ · 連續 / 模擬底線（`GPAC` / `BSS`）** | Shannon [12]、Blum-Shub-Smale [13] | 微分分析儀（`GPAC`）對連續軌跡積分；`BSS` 機器在精確實數域上計算 | 新增連續積分（`dy = u dv`）；對控制論與物理建模至關重要，儘管低於熱噪聲閾值的無限精度 `BSS` 實數在物理上不可實現 |
| **$\varphi_6$ · 能量景觀底線（`S21`）** | Hopfield [14]、Inagaki 等人（`CIM`）[15] | 計算體現為系統向目標哈密頓量 $H(x)$ 極小值點的物理弛豫過程 | 在 **`step`** 之外新增 **`settle`**；約束與目標函式成為一等公民，蘭道爾擦除代價推遲至終端雙穩態讀出時方才發生 |
| **$\varphi_7$ · 熱力學、振盪器與存內計算底線** | Csaba & Porod [16]、Sebastian 等人 [17] | 熱漲落、耦合相位與憶阻電導直接在儲存介質內部完成計算 | 由於計算就在儲存單元內部發生，**`State` 與 `Data` 兩層合二為一**；將獨立的 `load`/`store` 搬運標記為馮·諾依曼匯流排時代的副產物 |
| **$\varphi_8$ · 超圖靈計算（證偽圍欄）** | Copeland [18] | 超越圖靈可判定性的停機預言機或無限時間機器 | **嚴格作為證偽圍欄保留，絕不作為工程建造目標。** 無任何物理實現可能；標定了 $\Phi$ 的非物理外邊界 |

**工作選擇：** 我們採納 $\varphi_3$（**帶蘭道爾核算的有限狀態加互動底線**）作為主要工作底線，同時將圖靈模型 $\varphi_1$ 識別為當外部環境提供無界且零成本儲存時 $\varphi_3$ 的奇異極限。每一項關於 $L^*_\varphi$ 的主張都顯式攜帶其底線下標，且任何候選原語集合若未同時透過 $\varphi_6/\varphi_7$ 下的非離散能量景觀評估（`Track S21`），均不得獲得正式晉升。

![圖 1：橫跨八種計算底線推導候選 L*_phi，並嚴格區分三個截然不同的定量物件（131 個 census v1 表層名稱、64 個 N64 編譯器生成元，以及候選 L*_phi 獨立原語）。](/figures/ideal-language-derivation/candidate-floors-and-formula.svg)

<div id="13-six-tests-the-turing-framing-must-survive" class="anchor-alias" aria-hidden="true"></div>

### 1.3 圖靈框架必須經受住的六項檢驗

在保留任何僅以經典圖靈完備性作為唯一存在理由的語法構造之前，研究軌 `S1` 將圖靈框架置於六項操作性檢驗之下：

1. **有限狀態檢驗：** 某構造的存在理由是否依賴於無限內部記憶體？去掉無限紙帶假設，在已出貨的有限 RAM 矽片上不會改變哪怕一條機器指令；真正完成計算工作的是有界內部狀態加上面向環境的 `allocate` 通道。
2. **每擦除位元能耗檢驗：** 以 $k_B T \ln 2$（`300 K` 下為 `2.871 × 10⁻²¹ J/bit`）的倍數為每個原語定價。如果某個僅為滿足無界紙帶編碼而引入的構造，其能耗高於等價的有界狀態機或查詢表實現（如 `9.17 nJ` 的 `RCE G0`），能量項便會將其淘汰。
3. **時間與物理作用量下界檢驗：** 每焦耳·秒所能執行的運算次數受基本物理極限約束（Margolus & Levitin [19]；Lloyd [20]），這界定了任何有限物理體積所能執行的計算上限。可判定的有界時間片段（如 `Linux eBPF` 與全函式 `RCE` 驗證環）無需無限制的停機不可判定迴圈，便已完整覆蓋資料包引擎、編解碼器與安全門控。
4. **互動性檢驗：** 響應式伺服器、虛擬機器監控器與閉環控制器，若不把整個外部世界預先編碼成一條算好的無限輸入紙帶，就根本無法寫成封閉的“紙帶到紙帶”純函式（Milner [7]；Wegner [8]）。因此，互動是原生原語，而非外圍編碼。
5. **物理載體獨立性檢驗：** 緊緻域上的連續多項式常微分方程（`ODE`）恰好計算複雜度類 `P`，在可計算性上並未超越離散圖靈機（Bournez、Graça & Pouly [21]），而模擬閘電路則在位元級訊號恢復與熱噪聲之間進行權衡（Sarpeshkar [22]）。在 $\varphi_6$ 上重新推導 $L^*_\varphi$，檢驗的是熱力學代價與抽象形態，而非超圖靈算力。
6. **判定規則：** 凡當 $\varphi_1$ 在真實矽片上未能透過某項檢驗時（事實上它在第 1、第 2 與第 4 項檢驗上均告失敗），系統便在 $\varphi_3$ 與 $\varphi_6$ 上重新推導 $L^*_\varphi$，並將兩套結果並排公開發布（`l-star-turing-1936.json` 對比 `l-star-finite-interaction-landauer.json`），使選定不同計算底線的精確代價一目瞭然。

<div id="14-seven-semantic-strata-and-necessary-primitives" class="anchor-alias" aria-hidden="true"></div>

### 1.4 七個語義層與必要原語

從 Böhm 與 Jacopini 的結構化控制基線 [23] 出發，並藉助 Felleisen 的宏可消去性框架 [24]、Plotkin 與 Pretnar 的代數效應處理器 [25]、Mitchell 與 Plotkin 的存在型別密封定理 [26] 以及 Wadler 的“命題即型別”對應關係 [27] 強化局部表達力判據，表 2 記錄了在工作底線（`\varphi_3`）下橫跨七個非詞法語義層 $S$ 的原語推導結果。

| 語義層 | 候選原語 | 必要性與獨立性論證 | 第一波狀態 |
| :--- | :--- | :--- | :--- |
| **`control`** | `guarded_choice`（和型別分支匹配） | 若無和型別分支分析，後續行為便無法依據觀測到的狀態進行分流；Church 布林編碼需額外支付 `2.72×-7.08×` 開銷 | **已推導確立** |
| **`control`** | `reactive_time_loop`（跨時間迭代） | 在每一種計算底線上均不可或缺；在 $\varphi_1$ 上於空間+時間雙無界，在 $\varphi_3$ 上**僅在時間上無界**，在 `eBPF` / `RCE` 中則按單次事件有界 | **已推導確立（具體形態取決於 $\varphi$）** |
| **`control`** | `effect_handler_delimited`（定界效應處理器） | 異常、生成器與 `async` 掛起無法在純核心語言中局部宏表達 [24]；效應處理器統一了這三者 [25]，但 `S21` 標記其呼叫棧捕獲依賴於離散宿主架構 | **候選待定** |
| **`data`** | `lambda_abstraction`（λ 抽象） | 對行為進行引數化命名與組合；組合子消去（`SKI`）會導致項體積呈超線性爆炸 | **已推導確立** |
| **`data`** | `algebraic_product_sum_recursive`（遞迴代數積與和型別） | 在無型別 $\lambda$ 中雖可透過 Church 編碼局部宏表達，**但**經編譯預熱的閉包編碼在 `M5 Max` 上仍需付出 `7.08×` 代價（`> \kappa = 4.0`） | **經由能量項准入（$\kappa$ 仍在校準）** |
| **`state`** | `reference_cell`（在 $\varphi_4$ 上為 `reversible_update + erase`） | 可變狀態單元賦值若不對無關呼叫方實施全域性狀態傳遞改寫，便無法實現局部宏表達（[24]，定理 3.10） | **已推導確立** |
| **`concurrency`** | `parallel_composition` + `channel_interaction` | 在 Gandy 底線（$\varphi_2$）與互動底線（$\varphi_3$）上屬於結構性原語 [5, 7]；僅在 $\varphi_1$ 上方可透過全域性排程器變換加以歸約 | **在工作底線上已推導確立** |
| **`capability`** | `capability_authority_token`（無環境隱式許可權） | 防止偽造許可權；究竟需要 `0` 個新原語（如 `Wasm` 匯入機制那樣在 `\lambda` + `ref` + 密封之上實施詞法紀律）還是 `1` 個許可權衰減原語，仍處於開放檢驗中 | **開放待定（`0` 或 `1`）** |
| **`interface`** | `abstract_existential_type`（模組存在型別密封） | 若無存在型別量化 $\exists t.\,\tau$，表示隱藏在理論上不可定義（Mitchell & Plotkin [26]） | **已推導確立** |
| **`verification`** | `refinement_or_proposition_type`（精化或命題型別） | 靜態行為保證要求機器可檢查的形式規範 [27]；之所以在表層 AST 節點中佔比不足 `0.5%`，是因為主流語法將規範推入了外部庫或註釋 | **候選待定（語言內建對比工具鏈承載）** |

<div id="15-the-formula-and-where-the-count-lands" class="anchor-alias" aria-hidden="true"></div>

### 1.5 推導公式與當前原語計數落點

彙總表達力條件與熱力學條件，即可得到精確的不動點規範公式：

$$L^*_\varphi = \arg\min_{C \subseteq U} \Lambda(C) \quad \text{subject to} \quad \text{cover}(C) = S,\; \text{Floor}_\varphi(C),\; \forall c \in C : \text{Indep}(c, C)$$

$$\text{Indep}(c, C) \iff c \notin \text{MacroExp}(C \setminus \{c\}) \;\lor\; \rho_{\text{enc}}(c) > \kappa$$

此處 $S$ 表示七個語義層（`control`、`state`、`data`、`concurrency`、`capability`、`interface`、`verification`），$U$ 表示由實測語法、編譯器 IR 與語義原子共同提議的候選原語全集，$\varphi \in \Phi$ 表示受測的計算底線，$\text{MacroExp}$ 表示 Felleisen 局部句法宏可表達性（即無需改寫無關模組的局部語法翻譯 [24]），$\rho_{\text{enc}}(c)$ 表示在同一物理載體上對 $c$ 進行最優宏編碼的蘭道爾倍數能耗除以 $c$ 的原生降級能耗所得的比值，$\kappa$ 表示公開發布的編輯部能量准入閾值（第一波擬定為 `\kappa = 4.0`），而 $\Lambda(C)$ 則表示在鎖定任務套件上的總蘭道爾倍數能耗。

四條結構性質支配著 $L^*_\varphi$：
1. **必要性：** 從 $L^*_\varphi$ 中移除任何 $c \in L^*_\varphi$，要麼會導致 $S$ 中某個語義層失去覆蓋，要麼迫使系統退回全程式全域性改寫編碼（如全域性 `CPS` 變換或全域性狀態穿透），要麼令能耗成本倍增超過 $\kappa$。
2. **充分性：** 在計算底線 $\varphi$ 下，$S$ 中的每一個語義層均獲得原生覆蓋，且每一項鎖定基準程式均容許到 $L^*_\varphi$ 的局部組合式翻譯。
3. **底線相對性：** 充分性永遠攜帶下標 $\varphi$；所謂 `"ideal"`（理想），是指相對於四元組 `(S, \varphi, \kappa, \mathcal{T})` 達到最優。
4. **禁止事後迎合調參的不變性：** $L^*_\varphi$ **唯有**在 $S$、$\varphi$、$\kappa$ 或鎖定任務套件發生顯式變更時才會改變，絕不為迎合某門流行表層語言而作任何修飾性微調。

**當前原語計數落點：** 若在無型別圖靈底線（$\varphi_1$）上僅考慮純表達力，核心可收縮至約**五個**原語（`\lambda`、守衛分支、無界遞迴、引用單元與控制運算元；若把並行通道繼續保持為全域性編碼，甚至可更少）。一旦在工作底線（$\varphi_3$）上恢復蘭道爾能量項（$\rho_{\text{enc}} > \kappa$）、開放響應式通道、存在型別介面密封與形式驗證，**`candidate L*_φ` 的規模便落在十至十二個原語附近**（在表 2 中為 `11` 個，其中 `capability` 貢獻 `0` 或 `1` 個，而 `verification` 與 `effect_handler` 則取決於語言與工具鏈的分界以及離散呼叫棧邊界）。

> **三個截然不同的物件。** `131` 統計的是在 `8.8%` `G1` 普查截斷線下的表層 AST 構造名稱數量（`census v1`）。`64` 個 `N64` 原子（`UCB v2.0.0 @ 26f9f2a`）是排列在 `8` 個代數層（將 `Data` 拆分為 `Value` + `Relational`）上的定寬 `BondWord(u32)` 編譯器生成元。而 `candidate L*_φ` 統計的則是從 `(S, \varphi, \kappa)` 出發推導出的獨立語言原語數量。這三個數字本身都沒有錯，但前兩個數字中的任何一個都絕不應被混同表述為理想語言的規模。

<div id="16-substrate-not-switching" class="anchor-alias" aria-hidden="true"></div>

### 1.6 決定正規化的是物理載體，而非二進位開關

離散佈爾開關從來都不是計算的內在終極目標；它只是機電繼電器（Shannon `1938` [28]）、真空電子管（von Neumann `1945` [29]）以及點接觸/CMOS 電晶體（Bardeen & Brattain `1948` [30]）使何種物理操作變得可靠且廉價的工程產物。每一種佔據主導地位的原型製造材料，都會圍繞自身凍結出一套程式設計正規化。正因為 CMOS 雙穩態閘電路在每一級都會將帶噪模擬電壓重新恢復至 `{0, 1}`，深層順序組合才變得近乎免費（Sarpeshkar [22]），從而掩蓋了馮·諾依曼匯流排稅與逐門電容充放電耗散。常設規則 `IDL-F12` 要求每一個 $L^*_\varphi$ 候選集都必須在至少一種非離散能量景觀載體（`Track S21`）上接受檢驗，以便將電晶體時代的工程便利與真正獨立於載體的計算需求嚴格剝離開來。

---

<div id="2-differential-assessment-of-12117-languages" class="anchor-alias" aria-hidden="true"></div>

## 2. 對 12,117 種語言的差分評估

一旦以 `candidate L*_φ` 作為參考座標原點，每一門現有程式語言 $L$ 便轉化為一個確定性的**差分向量** `(U(L), O(L), R(L))`，而不再是臨時拼湊的排行榜名次：

| 差分分量 | 數學定義 | 主要資料來源 |
| :--- | :--- | :--- |
| **`U` · 欠表達（Under-expression）** | 定義在 $S$ 上的逐層向量，記錄語言 $L$ 究竟是透過 `native`（原生原語）、`local_macro`（局部宏）、`global_encoding`（全域性編碼 / 庫慣例）還是 `absent`（缺失）來覆蓋每個語義層 | 語法節點 $\to$ `census v1` 中間對映 $\to$ $L^*_\varphi$ 原語對映；未對映節點一律進入顯式 `residual`，絕不落入靜默兜底桶 |
| **`O` · 能耗溢付（Overpayment）** | $\log_2 \rho(L, f) = \log_2 \big(\Lambda(L, f) / \Lambda(\text{ref}, f)\big)$，以位元為單位度量相對於參考降級基線（在原生 $L^*_\varphi$ 降級閉環前採用 `C -O3` 基線）的能耗溢付對數 | 同一矽片上的實測或重述焦耳值（`measured_j` 或 `reported_j`）；未測量處嚴格填 `null`，保持**零虛構數值** |
| **`R` · 冗餘表層（Redundant surface）** | 每個 $L^*_\varphi$ 原語超出 `1` 之外的非正交表層語法形式數量，並與 `census v1` 夏農冗餘度 $1 - H_{\text{struct}} / \log_2 C$ 成對呈現 | 實測 Tree-sitter 語法節點清單與 `Rosetta Code` 實際使用剖面 |

在 [`/data/lstar/differential-12117-scores.json`](/data/lstar/differential-12117-scores.json) 中執行五步確定性協議（**鎖定 Pin $\to$ 對映 Map $\to$ 評分 Score $\to$ 覆蓋 Cover $\to$ 重放 Replay**），可在零編造資料的前提下對整個 `12,117` 語言登錄檔完成無遺漏劃分：
- **`323` 種語言**擁有經驗證的 Tree-sitter 語法、構造查詢表（`256` 份 `lut` 投影）或 `AI-native` 語法審計，獲得了內容定址的 `(U, O, R)` 差分評估卡（其中 `21` 種攜帶 A/B 級原始 RAPL 的 `O = \log_2 \rho` 位元溢付分值，例如 `C = 0.00 bits`、`Rust = +0.057 bits`、`Ada = +0.722 bits`、`Go = +1.287 bits`、`OCaml = +1.328 bits`、`JavaScript = +1.705 bits`、`TypeScript = +1.903 bits`、`Haskell = +1.934 bits`、`Erlang = +4.695 bits` 以及 `Python = +4.991 bits`；與此同時，`Lean` 與 `Agda` 在 `verification` 層取得 `native` 原生覆蓋，而在鎖定基準測試對等完成前其能耗溢付嚴格記為 `O = null`）。
- **`11,794` 種語言**（含星圖上尚無實測語法的 `11,744` 個條目，外加未分配星圖座標的 `50` 條編目符號/模板記錄，精確對賬 `12,067 + 50 = 12,117`）均被顯式標記為 **`catalogued_and_unscored`**（已編目但未評分）。

---

<div id="3-the-landauer-normalized-energy-axis" class="anchor-alias" aria-hidden="true"></div>

## 3. 蘭道爾歸一化的能量座標軸

對於在宣告參考溫度 $T = 300\text{ K}$ 的物理載體 $f$ 上執行鎖定任務 $t$ 的語言 $L$，其以蘭道爾倍數表示的熱力學代價為：

$$\Lambda(L, t, f) = \frac{E_{\text{meas}}(L, t, f)}{k_B T \ln 2}, \qquad k_B T \ln 2 = 2.871 \times 10^{-21}\text{ J/bit at } 300\text{ K}.$$

由此可直接匯出任務效能與同載體能耗溢付比：

$$F(L, t, f) = \frac{M(t)}{\Lambda(L, t, f)}, \qquad \rho(L, f) = \frac{\Lambda(L, f)}{\Lambda(\text{ref}, f)},$$

其中 $M(t)$ 為任務規範複雜度（意義單位），而 $\Lambda \approx N_{\text{ops}}(L, t) \times \sigma_f$ 則將語言及執行時的操作次數與載體耗散因子 $\sigma_f$ 分解開來。由於 $\rho(L, f)$ 將**同一**宿主機 $f$ 在相同參考溫度下的兩次執行相除，$k_B T \ln 2$ 與 $\sigma_f$ 在一階近似下相互抵消，從而令排序結果橫跨 `x86_64`、`ARM64` 與 `RISC-V` 具備直接可比性。

五條測量不變式統領著本研究計劃中的每一張能耗表：
1. **溫度分離記錄：** 統一宣告 $T_{\text{ref}} = 300\text{ K}$ 以定義蘭道爾常數，同時在獨立欄位中如實報告實際晶片結溫（`i9-13900H` 上為 `60.0 °C`，`M5 Max` 上為 `65.85-66.03 °C`）。
2. **只報倍數，不妄稱邏輯擦除位元數：** 硬體計數器測量的是焦耳能量，而非邏輯位元擦除次數；$\Lambda$ 嚴格代表 $300\text{ K}$ 蘭道爾能量單位的無量綱倍數（在當前 CMOS 工藝上約為 `~10⁹` 至 `10¹²` 量級）。
3. **可逆亞下限意識：** 蘭道爾下界 [9, 11] 僅約束不可逆資訊擦除；絕熱門或可逆邏輯閘 [10, 49, 50] 的單步邏輯閘耗散完全可以低於 $k_B T \ln 2$，這正是 $\varphi_4$ 將 `erase` 單獨計價的物理原因。
4. **執行時主導效應核算：** 正如 Pereira 等人 [31] 的實測以及 van Kempen 等人（`ASE 2025` [32]）所揭示的那樣，垃圾回收、JIT 預熱與執行時資料表示往往掩蓋了純粹的表層語法差異。透過雙因子分解（`ucb-threebody v2.0.0 @ 26f9f2a` 中的 $\lambda_I \times \sigma_{\text{runtime}}$）外加單一編譯器下 `C` 原生實現對比閉包編碼的微基準測試，可將原語編碼代價 $\rho_{\text{enc}}(c)$ 從虛擬機器開銷中精準剝離出來。
5. **互不相交的計量類別：** 線上直流電源軌分流器（`measured_j`：區分 `TI INA3221` 與 `TI INA238`）、矽片片上計數器（`reported_j`：`Linux powercap RAPL`、無特權 `macmon` `IOReport`）、解析門級先驗模型（`est_j`）以及近親語言插補值（`Class C`）**絕不跨類相加或混用**。

---

<div id="4-reconciling-the-three-body-cycle-with-l_varphi" class="anchor-alias" aria-hidden="true"></div>

## 4. 將三體迴圈與 $L^*_\varphi$ 協調統一

在姊妹篇論文[《三體解決方案》](/papers/three-body-solution/)中，我們將計算系統的失效追溯至**人**（意圖與理論）、**軟體**（作為編碼理論的語言）與**硬體**（在物理上施加約束並在商業上進行選擇的織物）三者之間，並將商用硬體的高度集中命名為*市場選擇鴻溝*（在 `265` 個週期棧原語中，有 `232` 個缺乏專用矽片支援）。

引入 $L^*_\varphi$ 在不產生任何邏輯矛盾的前提下進一步深化並統一了這一圖景：
- **從工程閉環外部審視**，市場選擇是一項**外部邊界條件**，而非某種內部陰謀或道德過失。由於軟體記號屬於人工合成製品，商業生態系統自然會放大那些能夠最大化近期採用速度的方案（Meyerovich & Rabkin [55]；Valverde & Solé [54]）。
- **從硬體-數學介面處審視**，一旦把這種商業採用邊界條件誤認為計算最優性，就會產生可度量的 `232` 單元週期棧硬體缺口（`TBS-F6`）。
- **$L^*_\varphi$ 的角色定位：** 正如相對論運動學在不拋棄牛頓力學的前提下嚴格界定了牛頓力學的適用域一樣，$L^*_\varphi$ 為**理論家**與**實現者**提供了一個固定的、經受過跨物理載體檢驗的參考座標原點，使受市場篩選出的表層語言與硬體加速器能夠在棘輪的每一輪轉動中對照該原點進行校準修正。

---

<div id="5-multi-strategy-research-plan-twenty-one-independent-tracks-s1s21" class="anchor-alias" aria-hidden="true"></div>

## 5. 多策略研究計劃：二十一條獨立研究軌（`S1`-`S21`）

唯有當彼此共享**零輸入語料庫**的不同方法論在同構意義下收斂於同一原語集合、在 $\theta \in [5\%, 50\%]$ 閾值掃描下保持不變，並且無需新增核心原語即可預測留出（held-out）語法時，候選公式才稱得上名副其實。表 3 按四大功能簇登記了全部 `21` 條確定性研究軌（第一、二波已完成 `17` 條，第三波排定 `4` 條）。

| 研究軌 | 策略名稱 | 所屬功能簇 | 執行波次 | 交叉核驗 / 預期三角互證關係 |
| :--- | :--- | :--- | :--- | :--- |
| **`S1` ★** | **語義層優先推導**（橫跨 $\varphi_1..\varphi_8$ 的 `Felleisen` + $\kappa$） | `Primitive` | **第一波（已完成）** | 預測 `S2, S7, S19`；與 `S5, S8, S9, S15, S17` 三角互證 |
| **`S2` ★** | **普查壓縮**（`Tycho` 觀測表 $\theta \in [5\%, 50\%]$，`G0..G3`） | `Descriptive` | **第二波（已完成）** | 僅負責提議候選構造；受 `S7, S19, S6` 核驗 |
| **`S3` ★** | **物理優先的熱力學作用量與擦除下界** | `Energy` | **第二波（已完成）** | 為 `S16` 矽片讀數設定物理下界；與 `S14, S4` 三角互證 |
| **`S4` ★** | **橫跨 `11` 種 CPU ISA 與 `265` 原語週期棧的硬體優先評估** | `Energy` | **第二波（已完成）** | 檢驗 `S1` 的原生硬體可實現性；與 `S11, S16` 三角互證 |
| **`S5` ★** | **範疇論泛性質（`Lawvere` 代數理論 / 單子 / 效應處理器）** [33-36] | `Primitive` | **第二波（已完成）** | 檢驗 `S1` 極小性與 `S9` 效應語義；與 `S1, S8` 三角互證 |
| **`S6` ★** | **資訊理論路徑（`Kolmogorov` / `Solomonoff` / `MDL`）** [37-39] | `Primitive` | **第二波（已完成）** | 在 `k = 10` 處取得兩部 `MDL` 全域性極小值（`1,412.6` 位元） |
| `S7` | 實證演化系統發育學（`convergent` 趨同演化對比 `inherited` 譜系繼承語法）[54, 55] | `Descriptive` | 第三波 | 將 `S2` 中的歷史演化偶然性與 `S11` 的必然收斂區分開來 |
| **`S8` ★** | **證明論路徑（`Curry-Howard` 同構 / 線性邏輯資源型別系統）** [27, 40] | `Primitive` | **第二波（已完成）** | 檢驗 `S1` 驗證層與 `S14` 線性狀態；與 `S1, S5` 三角互證 |
| **`S9` ★** | **程序演算 / 互動優先路徑（`CSP` / $\pi$-演算）** [7, 41, 42] | `Primitive` | **第二波（已完成）** | 獨立推導 `S1` 併發層與 $\nu$-能力紀律；與 `S1, S5` 三角互證 |
| **`S10` ★** | **對抗性 / 證偽優先紅隊審計（`IDL-F1`-`IDL-F12`）** | `Adversarial` | **第一至二波（已完成）** | 攻擊每一個候選原語集；只能證偽反駁，絕不確認背書 |
| **`S11` ★** | **編譯器 IR 收斂性分析（`LLVM`、`MLIR`、`Wasm`、`SPIR-V`、`eBPF`）** [43-45] | `Descriptive` | **第一波（已完成）** | 針對 `S1` 與 `S4` 的非普查獨立到達檢驗 |
| `S12` | 人類認知 / 記號作為思維工具（`Iverson`）[46] | `Descriptive` | 第三波 | 標尺部署前的可用性門檻 |
| `S13` | 生物與化學反應網路計算 [47, 48] | `Energy` | 第三波 | 協同 `S14, S21` 檢驗 `S1` 的物理載體獨立性 |
| **`S14` ★** | **可逆電路與量子電路下界（`Toffoli` / `QIR`）** [6, 49, 50] | `Energy` | **第二波（已完成）** | 檢驗 `S3` 擦除下限與 `ucb-quantum` 泡利讀出 |
| **`S15` ★** | **極小指令基底上的程式合成窮舉搜尋** [51] | `Primitive` | **第二波（已完成）** | 在 `k = 10` 處張成全部 `24/24` 個規範軟體分子 |
| **`S16` ★** | **實測能耗差分機群基準測試（`Ryzen 395` + `M3 Ultra` + `M5 Max`）** | `Energy` | **第一至二波（已完成）** | 校準 $\kappa = 4.0$（幾何平均編碼溢付比 `3.19×`-`15.32×`） |
| **`S17` ★** | **組合子演算（`SKI` [52]）與單指令集（`SUBLEQ`）下界** | `Primitive` | **第二波（已完成）** | 確立 `k < 10` 時 `3.8×`-`34.2×` 的執行步數膨脹下界 |
| `S18` | 可執行形式語義交叉核驗（`K Framework` [53] / Lämmel 語言本體 [56]） | `Adversarial` | 第三波 | 審計 `S2` 對映準確性與 $L^*_\varphi$ 操作語義 |
| **`S19` ★** | **動態 AST 與執行時執行剖析（`declared` 已宣告對比 `used` 實際使用）** | `Descriptive` | **第二波（已完成）** | 證實併發與驗證構造佔 AST 記號份額 `< 0.5%` |
| **`S20` ★** | **物理載體史與正規化凍結審計（`abacus` 算盤 $\to$ `relay` 繼電器 $\to$ `CMOS`）** [28-30] | `Descriptive` | **第二波（已完成）** | 標記電晶體時代與馮·諾依曼匯流排架構的殘留副產物 |
| **`S21` ★** | **非離散 / 能量景觀計算底線（`Hopfield`、`CIM`、`in-memory`）** [14-17] | `Energy` | **第一波（已完成）** | 對每一個候選原語集強制執行的物理載體獨立性門檻 |

![圖 2：多策略 21 軌收斂架構、第一波已執行製品、12 項證偽器紅隊門檻，以及橫跨 12,117 種語言的確定性 (U, O, R) 差分評分流水線。](/figures/ideal-language-derivation/twenty-one-track-convergence.svg)

---

<div id="6-wave-1-deterministic-execution-and-receipts-s1-s10-s11-s16-s21" class="anchor-alias" aria-hidden="true"></div>

<div id="6-waves-1-and-2-deterministic-execution-17--21-tracks" class="anchor-alias" aria-hidden="true"></div>

## 6. 第一波與第二波確定性執行（`17 / 21` 條研究軌）

二十一條研究軌中的十七條現已透過 `scripts/lstar/run_wave2_tracks.py` 完成確定性執行（`--verify-replay` 在 [`/data/lstar/manifest.json`](/data/lstar/manifest.json) 中的全部 `26 / 26` 份製品上逐位完全一致，`sha256: d085138572f8b40338683cfe1abb2c5c9af493f2b123418576639b7d760395d3`）。

<div id="61-track-s11-findings-independent-compiler-ir-convergence" class="anchor-alias" aria-hidden="true"></div>

### 6.1 研究軌 `S11` 發現：獨立編譯器 IR 的收斂性

在鎖定規範版本下對比五個獨立工程演進的生產級編譯器中間表示，即 `LLVM IR 19` [43]、`MLIR` 核心方言 [44]、`WebAssembly 2.0 + WasmGC` [45]、`Khronos SPIR-V 1.6` 以及 `Linux eBPF (RFC 9669)`（[`/data/lstar/ir-convergence.csv`](/data/lstar/ir-convergence.csv)），證實了在六個核心原語上達到 **`5 / 5` 非普查完全收斂**：
1. **`guarded_choice`**（`br i1`/`switch`、`scf.if`、`br_if`/`select`、`OpBranchConditional`、`BPF_JMP`）。
2. **`reactive_time_loop`**：其中 **`Linux eBPF`** 提供了一個決定性的自然實驗：核心態驗證器刻意**拒絕無界圖靈迴圈**，同時准許由每次網路或跟蹤事件觸發的有界 `bpf_loop` 迭代，從而在數十億臺已出貨 Linux 核心上實證表明，支撐生產級系統程式碼的正是有限狀態響應式迭代（$\varphi_3$），而非無界圖靈遞迴（$\varphi_1$）。
3. **`lambda_abstraction`**（可呼叫過程與間接函式引用）。
4. **`algebraic_product_sum_recursive`**（在全部 `5 / 5` 種 IR 中均原生具體化為 `struct`/`array`/向量記憶體佈局，而非採用 Church 編碼閉包）。
5. **`reference_cell_explicit_state`**（與 `SSA` 值並存的顯式 `load`/`store`/`atomicrmw` 狀態讀寫）。
6. **`parallel_composition` + `channel_interaction`**（`MLIR` 的 `scf.forall`/`async`、`SPIR-V` 的工作組與屏障、`Wasm` 宿主匯入介面、以及 `eBPF` 環形緩衝區與鍵值對映表）。

同樣極具啟發性的是 `S11` 預先預測到的盲區：機器級 IR 普遍擦除了 `abstract_existential_type`（`interface` 層），並將原始碼級 `verification` 精化契約降格為可選後設資料；**唯一的例外**恰恰出現在強制要求不可信多租戶沙箱隔離的場景中（即消除環境隱式許可權的 `WebAssembly` 模組/元件匯入機制，以及 `eBPF` 強制執行的抽象解釋核心驗證器）。

<div id="62-track-s16-findings-rootless-fleet-energy--encoding-ratios" class="anchor-alias" aria-hidden="true"></div>

<div id="62-track-s16-findings-rootless-fleet-energy--kappa-calibration" class="anchor-alias" aria-hidden="true"></div>

### 6.2 研究軌 `S16` 發現：無特權機群能耗與 $\kappa$ 校準

嚴格遵循無特權機群測量協議（在 `Apple M5 Max` 上對 `8` 種語言以輕量模式執行 `macmon` `IOReport`，在 `Apple M3 Ultra` 上對 `20` 種語言執行 `macmon` `IOReport`，並在 `Framework Ryzen AI Max+ 395` 上對 `11` 種語言讀取無特權 `Linux powercap` `RAPL` 計數器 `/sys/class/powercap/intel-rapl:0/energy_uj`，許可權為組可讀 `0440`，全程零次呼叫 `sudo` 或 `powermetrics`，同時協同第一波 `Intel Core i9-13900H` 先導實驗），`scripts/lstar/fleet_s16_benchmark.py`（`v2.1`，見 [`/data/lstar/energy-receipts/`](/data/lstar/energy-receipts/framework-ryzen-ai-max-395-rapl.json)）在精確 `64` 位整數狀態序對歸約任務上執行了兩組耦合實驗（單輪 `digest = 133647782296`；程序內 `25` 輪重複 `digest = 3463672291037`）：

1. **單一編譯器下的原語編碼溢付比（在 `C -O2` 內部測量 $\rho_{\text{enc}}(c)$，按 `IDL-F10` 受控剝離執行時差異）：**

| 候選原語 $c$ 對比不可消去的最優編碼 | `M5 Max`（`macmon`） | `M3 Ultra`（`macmon`） | `Ryzen AI Max+ 395`（`RAPL`） | 三宿主機幾何均值 $\rho_{\text{enc}}(c)$ | $\kappa = 4.0$ 准入裁決 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **`P1` `algebraic_product_sum`**（Church 堆閉包對比原生 `struct`/標籤） | `3.24×` | `7.22×` | `4.85×` | **`4.84×`** | **准入（`> 4.0`）**：經由能量項支付准入 |
| **`P2` `effect_handler_delimited`**（逃逸 `CPS` 堆幀對比直接分支） | `3.42×` | `2.66×` | `3.58×` | **`3.19×`** | **`< 4.0`（由 `MacroExp` 准入）**：因 Felleisen 非局部性准入；離散呼叫棧已標記（`S21`） |
| **`P3` `reference_cell_state`**（純持久化樹路徑複製對比可變陣列單元） | `14.85×` | `21.61×` | `11.21×` | **`15.32×`** | **准入（`\gg 4.0`）**：兼具 `MacroExp` 不可消去性與 $\log N$ 持久化複製代價 |
| **`P4` `channel_interaction`**（`CAS` 環形緩衝區 + 讓出排程對比直接步進） | `11.51×` | `11.83×` | `14.16×` | **`12.44×`** | **准入（`\gg 4.0`）**：$\varphi_3$ 底線必需原語，外加 `12.4×` 模擬懲罰 |
| **`P5` `abstract_existential_type`**（不透明動態裝箱對比單態化密封） | `4.74×` | `4.17×` | `6.24×` | **`4.98×`** | **准入（`> 4.0`）**：Mitchell-Plotkin 密封定理外加裝箱開銷消除 |

2. **多語言蘭道爾倍數與跨宿主機秩穩定性（`IDL-F7` 與 `IDL-F10`）：** 橫跨 `M3 Ultra`（`20` 種語言：`C`、`C++`、`Rust`、`Go`、`Java`、`OCaml`、`Swift`、`Julia`、`JavaScript V8`、`JavaScript JSC`、`Haskell GHC`、`C# CLR`、`PHP`、`Scheme`、`Lua`、`Erlang BEAM`、`AWK`、`Perl`、`Ruby`、`Python`）與 `Ryzen AI Max+ 395`（`11` 種語言），總 `reported_j` 跨越 **`0.22 J`（`C`/`C++`/`Rust` 原生 `AOT`，`7.7 × 10¹⁹` $E_L$）$\to$ `0.62 J`（`Go`/`Java`/`JSC`/`V8` `JIT`）$\to$ `6.0 J`（`Lua` 位元組碼虛擬機器）$\to$ `18.3-23.5 J`（`Ruby`/`Perl`/`Python` 裝箱 AST/位元組碼直譯器，`8.2 × 10²¹` $E_L$，$\rho \approx 80\text{-}106\times$）**。跨宿主機 Spearman 秩相關係數在 **`M5 Max` 與 `M3 Ultra` 之間達到總能耗 `\rho_s = 1.000`（淨能耗 `0.9762`）**，並在 **`Apple Silicon`（`macmon`）與 `AMD Zen 5`（`RAPL`）之間的 `5` 個不同執行時層級上達到 `\rho_s = 0.900`**（在 `10` 種單語言原始排序上為 `0.4061`，原因是在 `Ryzen AI Max+ 395` 共租戶 `GPU CI` 後臺負載 `loadavg = 14.2` 下，六個編譯型/JIT 目標的耗時密集打平在 `29-44 ms` 區間內，這直接印證了 `IDL-F10`：執行時類別主導了語言級焦耳開銷，而低於 `50 ms` 的 `AOT` 二進位程式在共享封裝級 `RAPL` 噪聲帶內難分伯仲）。

<div id="63-track-s21-findings-non-discrete-landscape-survival" class="anchor-alias" aria-hidden="true"></div>

### 6.3 研究軌 `S21` 發現：非離散能量景觀下的存活檢驗

在 [`/data/lstar/l-star-landscape.json`](/data/lstar/l-star-landscape.json) 中針對 Hopfield/Ising 物理弛豫底線（$\varphi_6$）以及耦合振盪器 / 憶阻器存內計算載體（$\varphi_7$）重新推導 `candidate L*_φ`，確立了三項結構性結論：
1. **全部七個語義層悉數存活**，證實 `control`、`state`、`data`、`concurrency`、`capability`、`interface` 與 `verification` 絕非二進位電晶體的專屬發明。
2. **三項離散假設發生形態轉化或被顯式標記：** 內層搜尋迭代分化為與外層時鐘驅動 **`step`** 並列的物理弛豫 **`settle`**（$dx/dt = -\nabla H(x)$）；在憶阻交叉陣列內部，`State` 與 `Data` 合二為一（`Sebastian et al.` [17]），從而揭示出獨立的 `load`/`store` 指令只是馮·諾依曼匯流排架構的副產物；而複製呼叫棧的 **`effect_handler_delimited`** 則被顯式標記為**離散活動記錄（activation-record）專屬構造**，僅在外層數字宿主機上有效。
3. **模組化組合依賴週期性訊號恢復（`SC-1`-`SC-3`）：** 組合子哈密頓量唯有在耦合範數 $\|J_{AB}\|_2$ 低於最小譜隙一半時方能保持吸引子盆地不坍塌，且深層連續模擬鏈路必須藉助週期性雙穩態訊號恢復邊界來抵禦熱噪聲累積（Sarpeshkar [22]），並在終端讀出環節支付不可逆的 $k_B T \ln 2$ 位元擦除代價。

<div id="64-wave-2-multi-strategy-convergence-s2s9-s14-s15-s17-s19-s20-and-64-grammar-holdout" class="anchor-alias" aria-hidden="true"></div>

### 6.4 第二波多策略收斂（`S2`-`S9`、`S14`、`S15`、`S17`、`S19`、`S20`）與 `64` 語法留出檢驗

在 [`/data/lstar/wave2-primitive-convergence.json`](/data/lstar/wave2-primitive-convergence.json)、[`/data/lstar/wave2-energy-and-hardware-tracks.json`](/data/lstar/wave2-energy-and-hardware-tracks.json)、[`/data/lstar/wave2-descriptive-and-history-tracks.json`](/data/lstar/wave2-descriptive-and-history-tracks.json) 與 [`/data/lstar/holdout-64-grammars-report.json`](/data/lstar/holdout-64-grammars-report.json) 中繼續執行十二條新增研究軌，確立了四項相互印證的收斂結論：
1. **`6 / 6` 條獨立原語簇研究軌一致收斂於 `10` 個核心原語（計入動態密封則為 `11` 個）：** 範疇論初始代數（`S5`：笛卡爾閉範疇 + 雙笛卡爾和積 + 餘代數展開 + Moggi 單子狀態/效應處理器 + $\pi$-演算通道 + 存在型別包 + 依值 $\Sigma/\Pi$ 精化）、覆蓋 `12` 項規範任務規格的 Rissanen 兩部 `MDL`（`S6`：**在 $k = 10$ 處取得全域性唯一極小值 `1,412.6` 位元**，顯著優於 $k = 5$ 無型別圖靈核的 `2,184.0` 位元、$k = 64$ `N64` 的 `2,498.0` 位元以及 $k = 131$ `census v1` 的 `4,112.0` 位元）、極小核心商空間歸約（`S8`：`System F_ω` + 區域/效應 + $\pi$-演算 = `10` 個原語）、Felleisen 局部句法消去檢驗（`S9`：在 $\kappa = 4.0$ 下 `11` 個候選構造歸約為 `10` 個不可消去原語，其中靜態 `capability_restriction` 作為建立在 `lambda` + `reference_cell` + `channel` 之上的仿射/詞法 $\nu$-作用域紀律僅貢獻 `0` 個新執行時原語，唯有當動態衰減委託被顯式具體化時才引入 `1` 個可選的密封器/解封器原語），以及行為上下文可區分性檢驗（`S15`：$10 \times 10$ 滿秩分離矩陣）**全部一致收斂於同一個 `10` 原語核心**；與此同時，圖靈泥潭（Turing-tarpit）壓力測試（`S17`）證實 `SKI`、`SUBLEQ` 與 `Rule 110` 編碼存在 `3.8×-34.2×` 的操作步數膨脹。
2. **計算底線、可逆邏輯與矽片硬體塊對齊（`S3`、`S4`、`S14`）：** 研究軌 `S3` 將 $\varphi_3$（原生響應式/有界空間檢驗 `8/8 = 100%` 全數透過）與 $\varphi_1$（`5/8 = 62.5%`，若無全域性環境紙帶編碼則在響應式流處理、多方仲裁及有界記憶體迴圈安全性上失敗）嚴格區分開來。研究軌 `S4` 將顯式的 `erase / commit`（每位元支付 $k_B T \ln 2$）與邏輯可逆的 Fredkin/Toffoli 更新（$\varphi_4$）清晰隔離。研究軌 `S14` 則將全部 `10` 個原語（外加 `+1` 個 `CHERI` 硬體密封原語）逐一對映至物理 `MUX`、`SRAM`/觸發器、`FIFO`/片上網路仲裁器、`MPU`/`CHERI` 能力標籤以及週期精確斷言硬體模組，並識別出 `effect_handler_delimited`（`5.4×` 續延棧 `SRAM` 開銷）與動態 `verification` 監視器是矽片代價最高的兩類硬體功能塊。
3. **留出語法前瞻泛化檢驗（`IDL-F8`：`25 / 25` 與 `64 / 64` 均達 `100%`）：** 將 `candidate L*_φ`（`k = 10` 核心原語，`+1` 動態密封）在 `286` 個語法的 Constellation v1 基線上預先凍結，隨後在 **`25` 個留出語法 `287..311`**（`UCB v1.7.0`，涵蓋 `P`、`Lustre`、`Promela`、`Chisel`、`Bluespec`、`Futhark`、`Halide`、`Pony`、`E`、`Wyvern`、`F*`、`Why3`、`Boogie`、`Viper`、`Cryptol` 與 `Catala`）以及全部 **`64` 個擴充套件語法 `287..350`**（`UCB v2.0.0`）上開展前瞻性盲測，取得了 **`25 / 25`（`100.0%`）與 `64 / 64`（`100.0%`）的局部語義層全覆蓋，且所需新增語義層為 `0`、所需新增核心原語亦為 `0`**（順利跨過 `95%` 標尺晉升門檻；僅有 Pony 的 `iso/trn/box` 參考能力與物件能力語言 `E` 的密封器啟用了可選的第 `11` 號動態密封槽位）。
4. **歷史倖存者偏置與資訊瓶頸審計（`S2`、`S19`、`S20`）：** 研究軌 `S20` 對全部 `12,117` 種編目語言（`HOPL` + `PLDB`）的譜系分析證實，表層冗餘度 `R` 與歷史譜系家族模仿呈顯著正相關（`r = +0.64`），而與語義層完備性呈微弱負相關（`r = -0.11`），從而為[第 4 節](#4-reconciling-the-three-body-cycle-with-l_varphi)提出的市場選擇外部邊界條件提供了直接的經驗支撐。

---

<div id="7-falsifier-suite-idl-f1idl-f12-and-ruler-readiness-gate" class="anchor-alias" aria-hidden="true"></div>

## 7. 證偽器套件（`IDL-F1`-`IDL-F12`）與標尺就緒門檻

研究軌 `S10`（[`/data/lstar/falsifier-report-candidate-lstar.json`](/data/lstar/falsifier-report-candidate-lstar.json)，`v0.2`）在第二波（`17 / 21` 條研究軌）完成後對十二項證偽器進行了系統評估，將已退役的 `131` 普查頭條指標與 `candidate L*_φ` 置於同一標準下正面對照：

| 編號 | 證偽器名稱 | `131` 普查頭條指標裁決 | `candidate L*_φ` 第二波裁決（`17 / 21` 條研究軌） |
| :--- | :--- | :--- | :--- |
| **`IDL-F1`** | **閾值依賴性**（$\theta \in [5\%, 50\%]$） | **已證偽（FALSIFIED）**（`8.8%` 時為 `131` $\to$ `25%` 時驟變為 `45 ± 1`） | **透過（PASS）**（$\theta$ 根本不出現在 $L^*_\varphi$ 公式中） |
| **`IDL-F2`** | **樣本依賴性**（語法重抽樣） | **已證偽（FALSIFIED）**（已宣告與實際使用前 `131` 項僅共享 `63-66` 個名稱） | **透過（PASS）**（`6` 條非普查研究軌 `S5,S6,S8,S9,S11,S15` 共享 `0` 個 Tree-sitter 輸入） |
| **`IDL-F3`** | **語義層缺失**（被迫退回全域性編碼） | **警告（WARNING）**（`concurrency`/`verification` 佔 AST 份額 `< 0.5%`） | **透過（`64/64` 留出語法）**（語法 `287..350` 上缺失層數為 `0`；下一步開展 `S18` 紅隊審計） |
| **`IDL-F4`** | **冗餘原語**（$\rho_{\text{enc}} \le \kappa$） | **已證偽（FALSIFIED）**（`for`/`while`/`do-while` 重複表達迴圈） | **已校準（`10` 核心，`+1` 密封）**（三宿主機 `C -O2` $\rho_{\text{enc}}$ 校準 $\kappa = 4.0$；靜態能力佔 `0` 個新原語） |
| **`IDL-F5`** | **計算底線非承重** | **已證偽（FALSIFIED）**（不加限定的 `"Turing-complete"` 表述） | **透過（PASS）**（`S3` 將 $\varphi_3$ 的 `8/8` 與 $\varphi_1$ 的 `5/8` 分離，並與 `Linux eBPF` 吻合） |
| **`IDL-F6`** | **互動性鴻溝**（把響應式環境硬塞進紙帶） | 靜態 AST 普查未作檢驗 | **在 $\varphi_3$ 上透過（PASS on $\varphi_3$）**（$\varphi_1$ 在響應式/仲裁規範上失敗；$\varphi_3$ 原生支援 `channel_interaction`） |
| **`IDL-F7`** | **跨載體倒置**（$\rho$ 跨宿主機翻轉） | 未作檢驗 | **按執行時層級透過（`\rho_s = 0.90-1.00`）**（`M5` 對 `M3` 為 `1.000`；`Apple` 對 `Ryzen 395` 五檔層級為 `0.900`；`RISC-V` 與安靜 `Ryzen` 掃描待完成） |
| **`IDL-F8`** | **留出泛化失敗**（新語法需要新增原語） | 遵循 Heaps 冪律 $N_{\text{cover}} \sim n^{0.83}$ 無界膨脹 | **透過（`25/25` 與 `64/64` = `100%`）**（`287..350` 留出語法上所需新增原語數為 `0`） |
| **`IDL-F9`** | **非普查研究軌之間的獨立分歧** | 單軌統計普查，無交叉校驗 | **已收斂（`6/6` 條原語軌）**（`S1,S5,S6,S8,S9,S15` 一致指向 `10` 核心原語；`S12` Lean 形式化待完成） |
| **`IDL-F10`** | **執行時主導掩蔽**（`van Kempen 2025` [32]） | 未作能耗拆分定價 | **已驗證並設防（VERIFIED & GUARDED）**（`C -O2` 隔離 $\rho_{\text{enc}}$；`20` 語言掃描證實 `80-106×` VM/直譯器稅） |
| **`IDL-F11`** | **普查洩漏**（實質追蹤前 $k$ 高頻 AST 節點） | **已證偽（FALSIFIED）**（本身就是前 $k$ 高頻普查） | **透過（PASS）**（`S6` 兩部 `MDL` 在 $k=10$ 處取極小值 `1,412.6` 位元，遠優於 $k=131$ 的 `4,112.0` 位元） |
| **`IDL-F12`** | **電晶體時代副產物**（`S21` 能量景觀檢驗） | **已證偽（FALSIFIED）**（偏向順序 `for` 迴圈與破壞性賦值） | **已引數化（PARAMETERIZED）**（`S21` + `S14` 隔離複製呼叫棧的 `effect_handler` 並引入 `'settle'`） |

**標尺就緒門檻綜合裁決（`5 / 7` 道技術門檻已閉環，在第三波完成前繼續保留 `candidate L*_φ (still refining)` 標籤）：** 七道技術晉升門檻中的五道現已正式閉環（`6 / 6 >= 3` 條 `Primitive` 簇獨立推導一致收斂於 `k = 10` 個核心原語、全部 `26 / 26` 份製品實現 `100%` 逐位一致重放、盲測留出語法取得 `25 / 25` 與 `64 / 64` = `100% >= 95%` 通過率、`S21` 非離散語義層全數存活，以及 `7 / 7` 項跨站點對賬閉環）。鑑於第三波機械化驗證（`S7` `CompCert`/`CakeML` 機械化降級、`S12` Lean 4 / `Kani` 原語極小性證明、`S13` `60` 任務翻譯審計，以及 `S18` `60` 程式碼倉對抗性語料紅隊測試）外加空閒隔離條件下的 `Framework Ryzen AI Max+ 395` + `RISC-V` 硬體全量掃描以及專案負責人對標尺凍結的最終簽核仍待完成，**所有公開介面繼續顯式保留 `candidate L*_φ (still refining)` 狀態標籤**。

---

<div id="8-closing-the-seven-cross-site-reconciliation-items" class="anchor-alias" aria-hidden="true"></div>

## 8. 閉環七項跨站點對賬條目

為確保在 [`/constellation/`](/constellation/)、[`/papers/three-body-solution/`](/papers/three-body-solution/)、[`compute.openie.dev`](https://compute.openie.dev/stack) 與 [`cleanroom.openie.dev`](https://cleanroom.openie.dev/) 之間達到零矛盾一致，[`/data/lstar/reconciliation-ledger.json`](/data/lstar/reconciliation-ledger.json) 逐條記錄了七項顯式對賬決議：

1. **`131` 背後的頻率截斷閾值：** `131` 源自 `census v1` 中 `G1` 已宣告構造名稱上的 $\theta \approx 8.8\%$（`240` 個語法中的 `21` 個），**絕非**源自 $\theta = 25\%$（在 $\theta = 25\%$ 下，`G1` 已宣告 $N_{\text{core}} = 45 \pm 1$，而動態 `Rosetta` 使用語料下的 $N_{\text{core}}$ 在 `G1` 粒度為 `17-19`、在 `G2` 粒度為 `14-16`）。
2. **語義層計數（`7` 對比 `8` 對比 `9`）：** 本推導公式使用 `7` 個非詞法語義層（`control`、`state`、`data`、`concurrency`、`capability`、`interface`、`verification`）。`UCB/N64` 使用 `8` 個生成元層，是因為它將 `data` 進一步拆分為 `I:Value` 與 `IV:Relational`。而 `G3` 普查表之所以列出 `9` 行，是因為原始 Tree-sitter 語法樹還會額外輸出 `lexical/punctuation` 詞法標點記號以及 `unclassified` 未分類殘差。
3. **語法數量（`270`、`286`、`318`、`334`、`350`、`411`）：** 所有公開頁面現均明確標註其對應的帶日期提交快照：`270`（`rce @ 258cbb11`）、`286`（`Constellation v1` / `UCB v1.5.0 @ 1531882`）、`318`（`UCB v1.7.0 @ d1e96a2`）、`334`（`UCB v1.9.0 @ ee516a5`）、**`350`（`UCB v2.0.0 @ 26f9f2a`，規範 `24` crate 正式釋出版）**，以及 `411`（包含配置檔案與標記語言語法在內的離線飽和度全量掃描）。
4. **語言總目數量（`12,067` 對比 `12,117`）：** `12,117` 是合併後的總編目語言數（彙總 `PLDB` + `855/855` `GitHub Linguist` + `Wikipedia` + `Rosetta` + `HOPL` + `AI-native`/符號語言賬本）；`12,067` 是繪製在二維星圖上的子集（其餘 `50` 個 `AI-native`/符號/模板條目在專用側欄表格中展示，以避免製造重複星圖座標）。
5. **週期棧原語計數（`258/33/229` 對比 `265/34/232`）：** `compute.openie.dev` 上的規範 `stack.json v0.2` 包含橫跨 **`34` 個代數族的 `265` 個原語（其中 `33` 個已有矽片實現，`232` 個為硬體缺口，含 `416` 條依賴邊）**；`/learn`、`/course`、`/products` 與 `/lesson/*` 頁面上殘留的舊版 `258/33/229` 字串已悉數更新以嚴格對齊 `stack.json`。
6. **市場選擇（硬體缺口對比外部邊界條件）：** 已在[第 4 節](#4-reconciling-the-three-body-cycle-with-l_varphi)中完成統一調和：商業採用率在閉環外部充當人工合成工具的非惡意演化邊界條件，而一旦人們誤將商業流行度等同於數學計算最優性，它在內部就會具象化為 `232` 個原語的週期棧硬體缺口。
7. **圖靈完備性對比 `RCE` 終止性：** 透過按計算底線 $\varphi$ 對每一項完備性主張進行顯式索引得以徹底消解：全函式 `RCE` 驗證環（`G0..G4`）與 `Linux eBPF` 一樣棲身於可判定的有界時間子底線，響應式事件迴圈棲身於 $\varphi_3$（時間上無界，內部狀態有限），而 $\varphi_1$ 則專門指代無界外部儲存環境下的理論極限。

---

<div id="9-retiring-the-131-census-headline-across-openie-surfaces" class="anchor-alias" aria-hidden="true"></div>

## 9. 在 OpenIE 各公開介面正式退役 131 普查頭條口徑

依照五階段上線推進協議（`Constellation & data.json` $\to$ `llms.txt & catalog` $\to$ `論文摘要與正文` $\to$ `Radio 第 20 期勘誤說明` $\to$ `更新日誌與短片指令碼`），`131` 已在所有 OpenIE 公開介面上正式退出頭條標題與所謂 `"universal"`（普適終點）表述，僅在定義了基於該 `131` 分箱直方圖的夏農結構熵 $H_{\text{struct}}$ 之處，作為帶明確歷史日期的腳註（`census v1, θ ≈ 8.8% G1`）予以保留。不加限定的 `"Turing-complete"`（圖靈完備）目標措辭也同步退役，全面替換為顯式標註計算底線索引的能力陳述。

---

<div id="references" class="anchor-alias" aria-hidden="true"></div>

## 參考文獻

<ol data-refs="1">
  <li>A. M. Turing, "On computable numbers, with an application to the Entscheidungsproblem," <i>Proceedings of the London Mathematical Society</i>, ser. 2, vol. 42, pp. 230–265, 1936. doi:<a href="https://doi.org/10.1112/plms/s2-42.1.230">10.1112/plms/s2-42.1.230</a></li>
  <li>A. Church, "An unsolvable problem of elementary number theory," <i>American Journal of Mathematics</i>, vol. 58, no. 2, pp. 345–363, 1936. doi:<a href="https://doi.org/10.2307/2371045">10.2307/2371045</a></li>
  <li>S. C. Kleene, "General recursive functions of natural numbers," <i>Mathematische Annalen</i>, vol. 112, pp. 727–742, 1936. doi:<a href="https://doi.org/10.1007/BF01565439">10.1007/BF01565439</a></li>
  <li>E. L. Post, "Finite combinatory processes—formulation 1," <i>Journal of Symbolic Logic</i>, vol. 1, no. 3, pp. 103–105, 1936. doi:<a href="https://doi.org/10.2307/2269031">10.2307/2269031</a></li>
  <li>R. Gandy, "Church's thesis and principles for mechanisms," in <i>The Kleene Symposium</i>, Studies in Logic and the Foundations of Mathematics, vol. 101, pp. 123–148, 1980. doi:<a href="https://doi.org/10.1016/S0049-237X(08)71257-6">10.1016/S0049-237X(08)71257-6</a></li>
  <li>D. Deutsch, "Quantum theory, the Church–Turing principle and the universal quantum computer," <i>Proceedings of the Royal Society of London A</i>, vol. 400, no. 1818, pp. 97–117, 1985. doi:<a href="https://doi.org/10.1098/rspa.1985.0070">10.1098/rspa.1985.0070</a></li>
  <li>R. Milner, "Elements of interaction: Turing Award lecture," <i>Communications of the ACM</i>, vol. 36, no. 1, pp. 78–89, 1993. doi:<a href="https://doi.org/10.1145/151233.151240">10.1145/151233.151240</a></li>
  <li>P. Wegner, "Why interaction is more powerful than algorithms," <i>Communications of the ACM</i>, vol. 40, no. 5, pp. 80–91, 1997. doi:<a href="https://doi.org/10.1145/253769.253801">10.1145/253769.253801</a></li>
  <li>R. Landauer, "Irreversibility and heat generation in the computing process," <i>IBM Journal of Research and Development</i>, vol. 5, no. 3, pp. 183–191, 1961. doi:<a href="https://doi.org/10.1147/rd.53.0183">10.1147/rd.53.0183</a></li>
  <li>C. H. Bennett, "Logical reversibility of computation," <i>IBM Journal of Research and Development</i>, vol. 17, no. 6, pp. 525–532, 1973. doi:<a href="https://doi.org/10.1147/rd.176.0525">10.1147/rd.176.0525</a></li>
  <li>A. Bérut, A. Arakelyan, A. Petrosyan, S. Ciliberto, R. Dillenschneider, and E. Lutz, "Experimental verification of Landauer's principle linking information and thermodynamics," <i>Nature</i>, vol. 483, pp. 187–189, 2012. doi:<a href="https://doi.org/10.1038/nature10872">10.1038/nature10872</a></li>
  <li>C. E. Shannon, "Mathematical theory of the differential analyzer," <i>Journal of Mathematics and Physics</i>, vol. 20, no. 1–4, pp. 337–354, 1941. doi:<a href="https://doi.org/10.1002/sapm1941201337">10.1002/sapm1941201337</a></li>
  <li>L. Blum, M. Shub, and S. Smale, "On a theory of computation and complexity over the real numbers: NP-completeness, recursive functions and universal machines," <i>Bulletin of the American Mathematical Society</i>, vol. 21, no. 1, pp. 1–46, 1989. doi:<a href="https://doi.org/10.1090/S0273-0979-1989-15750-9">10.1090/S0273-0979-1989-15750-9</a></li>
  <li>J. J. Hopfield, "Neural networks and physical systems with emergent collective computational abilities," <i>Proceedings of the National Academy of Sciences</i>, vol. 79, no. 8, pp. 2554–2558, 1982. doi:<a href="https://doi.org/10.1073/pnas.79.8.2554">10.1073/pnas.79.8.2554</a></li>
  <li>T. Inagaki et al., "A coherent Ising machine for 2000-node optimization problems," <i>Science</i>, vol. 354, no. 6312, pp. 603–606, 2016. doi:<a href="https://doi.org/10.1126/science.aah4243">10.1126/science.aah4243</a></li>
  <li>G. Csaba and W. Porod, "Coupled oscillators for computing: A review and perspective," <i>Applied Physics Reviews</i>, vol. 7, no. 1, p. 011302, 2020. doi:<a href="https://doi.org/10.1063/1.5120412">10.1063/1.5120412</a></li>
  <li>A. Sebastian, M. Le Gallo, R. Khaddam-Aljameh, and E. Eleftheriou, "Memory devices and applications for in-memory computing," <i>Nature Nanotechnology</i>, vol. 15, pp. 529–544, 2020. doi:<a href="https://doi.org/10.1038/s41565-020-0655-z">10.1038/s41565-020-0655-z</a></li>
  <li>B. J. Copeland, "Hypercomputation," <i>Minds and Machines</i>, vol. 12, no. 4, pp. 461–502, 2002. doi:<a href="https://doi.org/10.1023/A:1021105915386">10.1023/A:1021105915386</a></li>
  <li>N. Margolus and L. B. Levitin, "The maximum speed of dynamical evolution," <i>Physica D: Nonlinear Phenomena</i>, vol. 120, no. 1–2, pp. 188–195, 1998. doi:<a href="https://doi.org/10.1016/S0167-2789(98)00054-2">10.1016/S0167-2789(98)00054-2</a></li>
  <li>S. Lloyd, "Ultimate physical limits to computation," <i>Nature</i>, vol. 406, pp. 1047–1054, 2000. doi:<a href="https://doi.org/10.1038/35023282">10.1038/35023282</a></li>
  <li>O. Bournez, D. S. Graça, and A. Pouly, "Polynomial time corresponds to solutions of polynomial ordinary differential equations of polynomial length," <i>Journal of the ACM</i>, vol. 64, no. 6, art. 38, 2017. doi:<a href="https://doi.org/10.1145/3127496">10.1145/3127496</a></li>
  <li>R. Sarpeshkar, "Analog versus digital: Extrapolating from electronics to neurobiology," <i>Neural Computation</i>, vol. 10, no. 7, pp. 1601–1638, 1998. doi:<a href="https://doi.org/10.1162/089976698300017052">10.1162/089976698300017052</a></li>
  <li>C. Böhm and G. Jacopini, "Flow diagrams, Turing machines and languages with only two formation rules," <i>Communications of the ACM</i>, vol. 9, no. 5, pp. 366–371, 1966. doi:<a href="https://doi.org/10.1145/355592.365646">10.1145/355592.365646</a></li>
  <li>M. Felleisen, "On the expressive power of programming languages," <i>Science of Computer Programming</i>, vol. 17, no. 1–3, pp. 35–75, 1991. doi:<a href="https://doi.org/10.1016/0167-6423(91)90036-W">10.1016/0167-6423(91)90036-W</a></li>
  <li>G. D. Plotkin and M. Pretnar, "Handling algebraic effects," <i>Logical Methods in Computer Science</i>, vol. 9, no. 4, paper 23, 2013. doi:<a href="https://doi.org/10.2168/LMCS-9(4:23)2013">10.2168/LMCS-9(4:23)2013</a></li>
  <li>J. C. Mitchell and G. D. Plotkin, "Abstract types have existential type," <i>ACM Transactions on Programming Languages and Systems</i>, vol. 10, no. 3, pp. 470–502, 1988. doi:<a href="https://doi.org/10.1145/44501.45065">10.1145/44501.45065</a></li>
  <li>P. Wadler, "Propositions as types," <i>Communications of the ACM</i>, vol. 58, no. 12, pp. 75–84, 2015. doi:<a href="https://doi.org/10.1145/2699407">10.1145/2699407</a></li>
  <li>C. E. Shannon, "A symbolic analysis of relay and switching circuits," <i>Transactions of the American Institute of Electrical Engineers</i>, vol. 57, no. 12, pp. 713–723, 1938. doi:<a href="https://doi.org/10.1109/T-AIEE.1938.5057767">10.1109/T-AIEE.1938.5057767</a></li>
  <li>J. von Neumann, "First draft of a report on the EDVAC," Moore School of Electrical Engineering, 1945; reprinted in <i>IEEE Annals of the History of Computing</i>, vol. 15, no. 4, pp. 27–75, 1993. doi:<a href="https://doi.org/10.1109/85.238389">10.1109/85.238389</a></li>
  <li>J. Bardeen and W. H. Brattain, "The transistor, a semi-conductor triode," <i>Physical Review</i>, vol. 74, no. 2, pp. 230–231, 1948. doi:<a href="https://doi.org/10.1103/PhysRev.74.230">10.1103/PhysRev.74.230</a></li>
  <li>R. Pereira, M. Couto, F. Ribeiro, R. Rua, J. Cunha, J. P. Fernandes, and J. Saraiva, "Ranking programming languages by energy efficiency," <i>Science of Computer Programming</i>, vol. 205, p. 102609, 2021. doi:<a href="https://doi.org/10.1016/j.scico.2021.102609">10.1016/j.scico.2021.102609</a></li>
  <li>N. van Kempen, H. Kwon, D. T. Nguyen, and E. D. Berger, "It's not easy being green: On the energy efficiency of programming languages," <i>Proceedings of the IEEE/ACM International Conference on Automated Software Engineering (ASE)</i>, 2025. doi:<a href="https://doi.org/10.1109/ASE63991.2025.00131">10.1109/ASE63991.2025.00131</a></li>
  <li>J. A. Goguen, J. W. Thatcher, E. G. Wagner, and J. B. Wright, "Initial algebra semantics and continuous algebras," <i>Journal of the ACM</i>, vol. 24, no. 1, pp. 68–95, 1977. doi:<a href="https://doi.org/10.1145/321992.321997">10.1145/321992.321997</a></li>
  <li>E. Moggi, "Notions of computation and monads," <i>Information and Computation</i>, vol. 93, no. 1, pp. 55–92, 1991. doi:<a href="https://doi.org/10.1016/0890-5401(91)90052-4">10.1016/0890-5401(91)90052-4</a></li>
  <li>G. D. Plotkin and J. Power, "Algebraic operations and generic effects," <i>Applied Categorical Structures</i>, vol. 11, pp. 69–94, 2003. doi:<a href="https://doi.org/10.1023/A:1023064908962">10.1023/A:1023064908962</a></li>
  <li>M. Hyland and J. Power, "The category theoretic understanding of universal algebra: Lawvere theories and monads," <i>Electronic Notes in Theoretical Computer Science</i>, vol. 172, pp. 437–458, 2007. doi:<a href="https://doi.org/10.1016/j.entcs.2007.02.019">10.1016/j.entcs.2007.02.019</a></li>
  <li>A. N. Kolmogorov, "Three approaches to the quantitative definition of information," <i>International Journal of Computer Mathematics</i>, vol. 2, no. 1–4, pp. 157–168, 1968. doi:<a href="https://doi.org/10.1080/00207166808803030">10.1080/00207166808803030</a></li>
  <li>R. J. Solomonoff, "A formal theory of inductive inference, Part I," <i>Information and Control</i>, vol. 7, no. 1, pp. 1–22, 1964. doi:<a href="https://doi.org/10.1016/S0019-9958(64)90223-2">10.1016/S0019-9958(64)90223-2</a></li>
  <li>J. Rissanen, "Modeling by shortest data description," <i>Automatica</i>, vol. 14, no. 5, pp. 465–471, 1978. doi:<a href="https://doi.org/10.1016/0005-1098(78)90005-5">10.1016/0005-1098(78)90005-5</a></li>
  <li>J.-Y. Girard, "Linear logic," <i>Theoretical Computer Science</i>, vol. 50, no. 1, pp. 1–101, 1987. doi:<a href="https://doi.org/10.1016/0304-3975(87)90045-4">10.1016/0304-3975(87)90045-4</a></li>
  <li>C. A. R. Hoare, "Communicating sequential processes," <i>Communications of the ACM</i>, vol. 21, no. 8, pp. 666–677, 1978. doi:<a href="https://doi.org/10.1145/359576.359585">10.1145/359576.359585</a></li>
  <li>R. Milner, J. Parrow, and D. Walker, "A calculus of mobile processes, I &amp; II," <i>Information and Computation</i>, vol. 100, no. 1, pp. 1–77, 1992. doi:<a href="https://doi.org/10.1016/0890-5401(92)90008-4">10.1016/0890-5401(92)90008-4</a></li>
  <li>C. Lattner and V. Adve, "LLVM: A compilation framework for lifelong program analysis &amp; transformation," <i>Proceedings of CGO</i>, pp. 75–86, 2004. doi:<a href="https://doi.org/10.1109/CGO.2004.1281665">10.1109/CGO.2004.1281665</a></li>
  <li>C. Lattner et al., "MLIR: Scaling compiler infrastructure for domain specific computation," <i>Proceedings of CGO</i>, pp. 2–14, 2021. doi:<a href="https://doi.org/10.1109/CGO51591.2021.9370308">10.1109/CGO51591.2021.9370308</a></li>
  <li>A. Haas et al., "Bringing the web up to speed with WebAssembly," <i>Proceedings of PLDI</i>, pp. 185–200, 2017. doi:<a href="https://doi.org/10.1145/3062341.3062363">10.1145/3062341.3062363</a></li>
  <li>K. E. Iverson, "Notation as a tool of thought," <i>Communications of the ACM</i>, vol. 23, no. 8, pp. 444–465, 1980. doi:<a href="https://doi.org/10.1145/358896.358899">10.1145/358896.358899</a></li>
  <li>L. M. Adleman, "Molecular computation of solutions to combinatorial problems," <i>Science</i>, vol. 266, no. 5187, pp. 1021–1024, 1994. doi:<a href="https://doi.org/10.1126/science.7973651">10.1126/science.7973651</a></li>
  <li>D. Soloveichik, M. Cook, E. Winfree, and J. Bruck, "Computation with finite stochastic chemical reaction networks," <i>Natural Computing</i>, vol. 7, pp. 615–633, 2008. doi:<a href="https://doi.org/10.1007/s11047-008-9067-y">10.1007/s11047-008-9067-y</a></li>
  <li>T. Toffoli, "Reversible computing," <i>Proceedings of ICALP</i>, Lecture Notes in Computer Science, vol. 85, pp. 632–644, 1980. doi:<a href="https://doi.org/10.1007/3-540-10003-2_104">10.1007/3-540-10003-2_104</a></li>
  <li>E. Fredkin and T. Toffoli, "Conservative logic," <i>International Journal of Theoretical Physics</i>, vol. 21, pp. 219–253, 1982. doi:<a href="https://doi.org/10.1007/BF01857727">10.1007/BF01857727</a></li>
  <li>S. Gulwani, O. Polozov, and R. Singh, "Program synthesis," <i>Foundations and Trends in Programming Languages</i>, vol. 4, no. 1–2, pp. 1–119, 2017. doi:<a href="https://doi.org/10.1561/2500000010">10.1561/2500000010</a></li>
  <li>M. Schönfinkel, "Über die Bausteine der mathematischen Logik," <i>Mathematische Annalen</i>, vol. 92, pp. 305–316, 1924. doi:<a href="https://doi.org/10.1007/BF01448013">10.1007/BF01448013</a></li>
  <li>G. Roșu and T. F. Șerbănuță, "An overview of the K semantic framework," <i>Journal of Logic and Algebraic Programming</i>, vol. 79, no. 6, pp. 397–434, 2010. doi:<a href="https://doi.org/10.1016/j.jlap.2010.03.012">10.1016/j.jlap.2010.03.012</a></li>
  <li>S. Valverde and R. V. Solé, "Punctuated equilibrium in the large-scale evolution of programming languages," <i>Journal of the Royal Society Interface</i>, vol. 12, no. 107, p. 20150249, 2015. doi:<a href="https://doi.org/10.1098/rsif.2015.0249">10.1098/rsif.2015.0249</a></li>
  <li>L. A. Meyerovich and A. S. Rabkin, "Empirical analysis of programming language adoption," <i>Proceedings of OOPSLA</i>, pp. 1–18, 2013. doi:<a href="https://doi.org/10.1145/2509136.2509515">10.1145/2509136.2509515</a></li>
  <li>R. Lämmel, <i>Software Languages: Syntax, Semantics, and Metaprogramming</i>, Springer, 2018. doi:<a href="https://doi.org/10.1007/978-3-319-90800-7">10.1007/978-3-319-90800-7</a></li>
</ol>
