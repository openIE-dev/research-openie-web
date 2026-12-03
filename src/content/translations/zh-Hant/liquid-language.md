---
title: "液態語言：推導的多通道公式、流式二進位線格式（LIQB1）與無時鐘雙軌矽基架構"
deck: "針對任意分類計數數學推導分割槽不變的五軸通道基底 Λ*(T, ε, O)，將 37 項經過 DOI 核驗的全球實證文獻綜合為 64 位元組二進位線幀（LIQB1），並在 Lean 4 與可綜合 SystemVerilog 中證明無時鐘雙軌次協調結晶。"
source: liquid-language
lang: zh-Hant
complete: true
---

<div id="liquid-language-a-derived-multi-channel-formula-fluid-binary-wire-format-liqb1-and-clockless-dual-rail-silicon-architecture" class="anchor-alias" aria-hidden="true"></div>

<ul id="terms" class="sr-only" aria-label="已定義的縮略語與縮寫">
  <li>ABI: 應用程式二進位介面（Application Binary Interface）</li>
  <li>ACL: 計算語言學協會（Association for Computational Linguistics）</li>
  <li>AI: 人工智慧（Artificial Intelligence）</li>
  <li>ALU: 算術邏輯單元（Arithmetic Logic Unit）</li>
  <li>AND: 邏輯與門</li>
  <li>API: 應用程式程式設計介面（Application Programming Interface）</li>
  <li>AQFP: 絕熱量子磁通引數子超導邏輯（Adiabatic Quantum-Flux-Parametron）</li>
  <li>ASAP: 專用系統、架構與處理器會議</li>
  <li>ASCII: 美國資訊交換標準程式碼</li>
  <li>ASL: 美國手語（American Sign Language）</li>
  <li>AST: 抽象語法樹（Abstract Syntax Tree）</li>
  <li>BLAKE3: 用於因果幀校驗的密碼學雜湊函式</li>
  <li>BCI: 腦機介面（Brain-Computer Interface）</li>
  <li>BM25: 最佳匹配 25 詞頻排序函式</li>
  <li>BPE: 位元組對編碼（Byte Pair Encoding）</li>
  <li>CAD: 計算機輔助設計（Computer-Aided Design）</li>
  <li>IEEE-754: 浮點算術標準（概念引用，無指數跳變）</li>
  <li>CMOS: 互補金氧半導體</li>
  <li>CODATA: 國際科學理事會資料委員會</li>
  <li>CPU: 中央處理器</li>
  <li>CV: 子音-母音韻律骨架</li>
  <li>DOI: 數字物件識別符號（Digital Object Identifier）</li>
  <li>DSP: 數字訊號處理</li>
  <li>EMNLP: 自然語言處理實證方法會議</li>
  <li>HDL: 硬體描述語言</li>
  <li>HTML: 超文字標記語言</li>
  <li>IEEE: 電氣與電子工程師協會</li>
  <li>IDX: 非直方圖因果通道索引記錄字首</li>
  <li>INA219: 德州儀器雙向電流與功率監視器</li>
  <li>INA238: 德州儀器精密數字功率監視器</li>
  <li>INA260: 德州儀器整合檢流電阻功率監視器</li>
  <li>INA3221: 德州儀器三通道檢流與匯流排電壓監視器</li>
  <li>INF: IEEE-754 浮點無窮大異常值</li>
  <li>IR: 中間表示</li>
  <li>IRE: 無線電工程師協會</li>
  <li>ISA: 指令集架構</li>
  <li>JSON: JavaScript Object Notation</li>
  <li>LICS: IEEE 電腦科學邏輯研討會</li>
  <li>LIQB: 液態語言二進位魔數字首</li>
  <li>LIQB1: 液態語言二進位線格式第 1 版（64 位元組幀）</li>
  <li>LIQL: 液態語言證偽器系列</li>
  <li>LLM: 大語言模型</li>
  <li>LNCS: 電腦科學講義叢書</li>
  <li>LSM: 液態狀態機（Liquid State Machine）</li>
  <li>LUT: 查詢表</li>
  <li>LUT6: 六輸入查詢表</li>
  <li>MAP: 雙值標註次協調邏輯 (μ, λ)</li>
  <li>MCU: 微控制單元</li>
  <li>MDL: 最小描述長度</li>
  <li>MIT: 麻省理工學院</li>
  <li>MRI: 磁共振成像（用於 fMRI 神經成像）</li>
  <li>MTJ: 磁隧道結（Magnetic Tunnel Junction）</li>
  <li>MUX: 多路複用器</li>
  <li>N64: 通用編碼基底六十四原子核心</li>
  <li>NAN: 非數值（Not-a-Number）IEEE-754 異常狀態</li>
  <li>NCL: 空約定邏輯（Null Convention Logic）無時鐘雙軌非同步門系列</li>
  <li>OR: 邏輯或門</li>
  <li>PASS: 預註冊證偽器校驗透過</li>
  <li>PDF: 行動式文件格式</li>
  <li>QCM6490: 高通 Dragonwing 工業級片上系統</li>
  <li>QCM6498: 高通配套片上系統型號標識</li>
  <li>IOReport: Apple Silicon 無特權能耗遙測子系統</li>
  <li>RAID: 獨立磁碟冗餘陣列（廣義化為計算型 Computational RAID）</li>
  <li>RAPL: Running Average Power Limit 硬體能耗計數器</li>
  <li>RTL: 暫存器傳輸級硬體描述</li>
  <li>SC: 譜邊界編號字首（如 SC-1）</li>
  <li>SHA: 安全雜湊演算法</li>
  <li>SI: 國際單位制</li>
  <li>STM32F7: 意法半導體 Arm Cortex-M7 微控制器系列</li>
  <li>STM32H7: 意法半導體高效能雙核微控制器系列</li>
  <li>TH22: 二進二空約定邏輯閾值遲滯門</li>
  <li>UCB: 通用編碼基底</li>
  <li>URI: 統一資源識別符號</li>
  <li>URL: 統一資源定位符</li>
  <li>UTF: Unicode 轉換格式</li>
  <li>VSA: 向量符號架構</li>
  <li>XNOR: 同或連續重合門</li>
  <li>XOR: 可逆按位異或運算元</li>
  <li>YAML: YAML Ain't Markup Language</li>
</ul>

<p class="font-mono text-xs text-brand-slate mb-6">
  存檔列印版：<a href="/pdfs/liquid-language.pdf">HTML 轉 PDF</a> · 確定性憑證（<code>9 / 9</code> 個檔案，經 <code>--verify-replay</code> 完成 SHA-256 校驗）：<a href="/data/liquid-language/manifest.json">/data/liquid-language/manifest.json</a>（<code>sha256: 56a8fc6142f9303b...</code>） · 實時 DOI 登錄檔（<code>37 / 37</code> 項已驗證）：<a href="/data/liquid-language/citation-registry-verified.json">/data/liquid-language/citation-registry-verified.json</a>
</p>

> **核心結論：推導出的物理基底，而非有限流派計數或扁平詞元直方圖。** 當代 `AI` 系統透過一維頻率合併 `BPE` 詞元與量化餘弦向量來序列化物理不變數、單位、認知不確定性以及時序約束。這種直方圖流水線會導致關鍵對比對坍縮（`BPE` + `int8` 餘弦下 `11 / 32` 碰撞），將表徵膨脹 `4.625×-7.375×`，並抹除相互矛盾的證據。**液態語言**（`.liq` 源樂譜與 `LIQB1` `64` 位元組二進位線格式）不再人為設定有限流派普查數目（`7`、`8`、`9` 或 `1,000`），而是直接從物理守恆律推導出最小五軸通道基底 `Λ*(T, ε, O)`，並在 `Lean 4.36.0` 中證明了分類分割槽不變性（`B*(Π_1) = B*(Π_2)`）與五軸極小性。降階為 `LIQB1` 後，它實現 `0 / 32` 虛假碰撞、零擦除可逆 `XOR` 探索、無時鐘偏斜的無時鐘雙軌 `NCL` `TH22` 遲滯，以及僅在確定結晶時發生的精確 `300 K` 蘭道爾擦除（`2.870979 zJ/bit`）。

---

<div id="abstract" class="anchor-alias" aria-hidden="true"></div>

## 摘要

標準 `LLM` 分詞器與經典同步計算機架構共享同一個根本瓶頸：兩者都將多通道意圖壓扁到單一剛性一維序列上，分別受制於缺乏語義或語用軌道的純夏農通道熵 [1]，或受制於受蘭道爾物理耗散下界 `k_B T ln 2` [2] 約束的全域性時鐘布林位擦除。儘管邏輯可逆計算在讀出之前可以避免強制熱耗散 [3]，且演算法結構理論能夠將確定性不變核與統計噪聲系綜分離開來 [4]，現代軟體介面仍然將跨通道意義（例如人類口語中發音速率與資訊密度的耦合 [5]）壓扁成線性 `BPE` 子詞頻率直方圖 [6] 與各向異性餘弦向量空間 [7]。

為消除頻率直方圖侵蝕與任意分類列舉（`7`、`8`、`9` 或 `N` 個命名學派），第 1 節從受約束的物理可觀測量（`@root`、`@flux`、`@epist`、`@tempo`、`@joule`）形式化**通用液態通道公式 `Λ*(T, ε, O)`**，並在 `Lean 4`（`lean/UCB/Liquid.lean`，定理 `L1`-`L8`）中證明**分類分割槽不變性**確保無論如何對實證文獻分組都能匯出完全相同的基底，同時嚴格刪減極小性證明不存在任何單射的四軸子集。第 2 節例項化了一個開放、單調可擴充套件的實證見證語料庫（涵蓋全球語言學、控制論、非線性構詞、非詞彙言語替代系統、次協調邏輯與非常規/無時鐘矽基硬體的 `37` 項原始研究 [8-37]，`37 / 37` 項均透過 Crossref 實時核驗 `DOI`）。第 3 節在 `32` 對關鍵不變數上測量**直方圖侵蝕**（`BPE` + `int8` 餘弦下 `11 / 32` 碰撞，而 `LIQB1` 為 `0 / 32`）。第 4 節跨 `16` 項規範定量刻畫**冗餘度與流動性**（一維膨脹 `4.625×-7.375×` 對比 `64` 位元組 `LIQB1`，`d_H = 1` 時 `100%` 靜默篡改對比 `LIQB1` 的 `0%`，以及 `1 / N` 漸進 `@flux` 衰減）。第 5 節定義 `64` 位元組 `LIQB1` 二進位線格式與門運算元。第 6 節規定**無時鐘雙軌 `NCL` 矽基綜合**（`liqb1-ncl-fluid-alu.sv`）與客觀的非直方圖因果通道索引。第 7 節與第 8 節給出預註冊證偽器（`LIQL-F1`-`LIQL-F8`）、確定性重放摘要（`sha256: 56a8fc6142f9303b...`）以及計量類別正交邊界。

---

<div id="1-formula-over-enumeration-deriving-lambda-t-epsilon-o-and-proving-partition-invariance" class="anchor-alias" aria-hidden="true"></div>

## 1. 公式優於列舉：推導 Λ*(T, ε, O) 與證明分割槽不變性

每當一項跨學科綜合宣告一個固定的學派計數（例如固定數量的“若干學派”）時，它都會招致致命的稻草人反駁：*為什麼不是 `7`、`9` 或 `1,000` 個流派？* 有限列舉清單衡量的是文獻編目邊界，而非結構必然性（[`/papers/ideal-language-derivation/`](/papers/ideal-language-derivation/) 中關於最小程式設計原語的姊妹研究已剖析過這一方法論缺陷）。物理與演算法通訊系統唯有透過**變分公式**推導通道基底，並證明分類重組不會改變所推導的基底，才能避免普查偏差。

設 `W` 為一個包含語言學、符號學與物理硬體見證機制的開放實證集合，令 `ν(w) ∈ P(A ∪ O)` 將每個見證 `w` 對映到其所需的正交物理可觀測量。對於物理溫度 `T`、目標逼近精度 `ε` 以及可選域擴充套件可觀測量 `O`，**通用液態通道公式**求解：

`Λ*(T, ε, O) = argmin_{B ⊆ A ∪ O} Σ_{a ∈ B} w_a · I_erased(a) · k_B T ln 2   subject to   d_eff(B) ≥ ⌈log₂(1 / ε)⌉  and  H(S_ext | B) = 0`

其中 `I_erased(a)` 度量在終端讀出前沿軸 `a` 邏輯不可逆擦除的位元數 [2, 3]，`d_eff(B)` 為保持連續精度 `ε` 的有效位平面深度，而 `H(S_ext | B) = 0` 要求跨結構、量級、極性、因果順序與能量核算的不變性約束下剩餘熵為零 [4]。

求解 `Λ*` 可分離出五個不可約的核心物理可觀測量 `A_5`：

1. **`@root`（`Bit 0`：可逆結構不變數）：** 雙射角色-填充體/關係骨架索引，其中 `XOR` 代數複合實現零邏輯位元擦除（`(x ⊕ r) ⊕ r = x`）。
2. **`@flux`（`Bit 1`：漸進連續譜彌散）：** 有界位平面深度，在單位元噪聲下保持 `1 / N` 平滑精度縮放而無指數溢位 [5]。
3. **`@epist`（`Bit 2`：四態次協調極性）：** 雙軌 `(μ, λ)` 證據與反駁，區分 `NULL (0,0)`、`AFFIRMED (1,0)`、`REFUTED (0,1)` 與 `CONFLICT (1,1)` 而不做標量坍縮 [6, 7]。
4. **`@tempo`（`Bit 3`：非交換因果到達與相位）：** 延遲不敏感波前與時間同步分離 [5]。
5. **`@joule`（`Bit 4`：物理耗散與計量類別格）：** 單調半格強制執行嚴格物理測量邊界（`measured_j != reported_j != est_j != unmetered`），並以 `k_B T ln 2` 為不可逆讀出定價 [2]。

### 1.1 分割槽不變性與 5 秩極小性的 Lean 4 機械化證明

`Λ*` 不依賴於任何人為選擇的流派計數這一數學命題已在 `Lean 4.36.0`（`lean/UCB/Liquid.lean`，定理 `L1`-`L8`）中無公理、無佔位符地機械化證明（`0 sorry`，`0` 條自定義公理），並在 [`/data/liquid-language/universal-channel-formula.json`](/data/liquid-language/universal-channel-formula.json) 中透過實證複核：

| 定理編號 | 形式化陳述（`lean/UCB/Liquid.lean`） | 科學保證 |
| :--- | :--- | :--- |
| **`L1_partition_invariance`** | `p1.flatten = p2.flatten -> basisOfPartition p1 = basisOfPartition p2` | 將見證分組為 `1, 3, 5, 7, 8, 9, 12, 18` 或 `37` 個簇均產生完全相同的 `0x1F` 基底。 |
| **`L2_idempotent_witness_saturation`** | `join w b = b -> join b w = b` | 新增更多已被 `A_5` 覆蓋的實證文獻不會增加冗餘軸；外部軸僅擴充套件 `ext_mask`。 |
| **`L3a`-`L3e`** | `∃ s1 s2, s1 ≠ s2 ∧ dropAxis_k s1 = dropAxis_k s2` | 丟棄任意單個層級（`@root`、`@flux`、`@epist`、`@tempo` 或 `@joule`）都會產生物理狀態碰撞；`rank = 5` 為極小秩。 |
| **`L4_xor_reversible_zero_erasure`** | `(filler ^^^ role) ^^^ role = filler` | 可逆代數複合在提交之前以 `0` 擦除位元儲存完整資訊。 |
| **`L5_dual_rail_crystallizes_iff_xor`** | `dualRailCrystallizes (mu, lam) ↔ mu != lam` | 空態 `(0,0)` 與矛盾態 `(1,1)` 都不會過早凍結為固態查詢邏輯。 |
| **`L6_ncl_th22_spacer_hysteresis`** | `TH22` 復位、置位與到達偏斜保持 | 無時鐘非同步雙軌門從根本上消除全域性時鐘偏斜毛刺。 |
| **`L7_meter_lattice_non_promotion`** | `combineMeter a b = .measured_j ↔ a = .measured_j ∧ b = .measured_j` | 軟體或解析估值永遠無法被洗白為硬體檢流遙測。 |
| **`L8_one_d_projection_non_injective`** | `∃ s1 s2, s1 ≠ s2 ∧ projectRigid1D s1 = projectRigid1D s2` | 任何將 `Λ*` 僅壓扁到一維句法上的投影都會可證明地擦除不同的物理意義。 |

![圖 1：五層液態樂譜、64 位元組 LIQB1 二進位線格式與液態到固態結晶門](/figures/liquid-language/five-tier-liquid-score.svg)

---

<div id="2-open-global-empirical-witness-corpus-37-doi-verified-sources" class="anchor-alias" aria-hidden="true"></div>

## 2. 開放全球實證見證語料庫（37 項 DOI 核驗文獻）

[`/data/liquid-language/global-witness-corpus.json`](/data/liquid-language/global-witness-corpus.json) 不將學術界鎖定在任意編號的封閉俱樂部中，而是索引了一個開放、可追加的實證見證語料庫（橫跨各大洲、交際模態以及非常規物理計算基底的 `37` 項同行評審原始研究與檔案文獻，其中 `37 / 37` 項已透過 Crossref 與 Handle `DOI` 實時解析驗證）。

### 2.1 超越一維詞元帶的語義-語用基礎與拓撲結構

多項獨立的資訊理論研究綱領揭示了為何純統計通道傳輸會破壞意義與語境：
- **句法-語義-語用三元組與不確定性雲（中國）：** 鍾義信 [8] 證明句法夏農位元必須與語義內容及語用效用聯合繫結（`@root + @flux + @epist + @tempo`），而李德毅、劉常昱與幹文燕 [9] 透過三引數雲滴 `(Ex, En, He)` 形式化了定性與定量概念之間的平滑轉換彌散。
- **控制論中的語用與定性資訊（德國、波蘭、義大利）：** 沿襲 von Weizsäcker 的新穎度乘確證度對偶，Atmanspacher 與 Scheingraber [10] 在動力學不穩定性處測量了語用資訊；Kiełpiński [11] 分析的 Mazur 波蘭控制論學派在自主控制迴路中區分了傳遞資訊、旁資訊與偽資訊；Floridi [12] 則建立了強語義真值見證（`@epist`）。
- **資源守恆與動態場語義（法國、日本）：** Girard 的線性邏輯 [13] 以線性物理資源核算取代了無界複製與靜默擦除（`@joule + @root`），而津田一郎 [14] 形式化了在連續相空間而非串聯詞元串中將狀態軌跡與語境立場耦合的動態神經“場”（*Ba*）。

### 2.2 非串聯、多模態與非詞彙人類編碼系統

人類自然語言與形式交際系統演化出多樣化策略，表明一維線性文字只是多通道訊號傳輸的一種有損投影：
- **關係語法、耆那教謂述、多帶閃米特構詞與特徵幾何：** Kiparsky 對波你尼（Pāṇini）*Vyākaraṇa* [15] 的形式化重構將關係 *kāraka* 結構圖與線性詞序解耦（`@root`）；Priest [16] 形式化了保留肯定、否定、兼含與不定狀態的耆那教 *Syādvāda / Saptabhaṅgī* 引數化真值斷言（`@epist`）；Kiraz [17] 將阿拉伯語與敘利亞語非線性詞根-詞模構詞建模為同步並行的有限狀態帶（`@root + @tempo`）；Taylor [18] 分析了朝鮮語 *訓民正音*（*Hunminjeongeum*），其中物理發音幾何直接對映到子字形特徵位元。
- **視覺空間手語、鼓語、哨語、結繩與傳信系統：** Brentari [19] 證明手語（`ASL` 及同源手語）與非手控韻律語法層級同步傳輸併發的手動發音器（`@root + @flux + @tempo`）。Seifart 等人 [20] 測量了亞馬孫 *Bora* *Manguaré* 狹縫木鼓如何將口語壓縮為節奏化母音間時距與詞彙聲調（`@flux + @tempo`），而 Stern 的經典跨文化替代語言研究 [21] 記錄了截斷頻譜通道為何迫使表徵產生 `5×-8×` 的補償性膨脹。Rialland [22] 與 Carreiras 等人 [23]（*Silbo Gomero* fMRI 神經成像）證明人類神經語言迴路天然解碼連續的非詞彙頻率調製。Hyland [24] 記錄了安第斯 *奇普*（*Khipu*）繩結如何在平面一維文字之外編碼多層色彩、捻向/股數與繩結暫存器（`@root + @flux + @epist`）。Barnes [25] 證實亞馬孫 *Tuyuca* 語在每個限定動詞上強制嵌入五路認知傳信軌（`@epist`），而 Levinson [26] 證明了跨語言的幾何參考框架不變性（`@root + @flux`）。

### 2.3 無時鐘、無 IEEE 浮點數的非經典邏輯與物理矽基計算

邏輯學與硬體工程的獨立分支在二進位電路中原生實現了液態原語：
- **次協調形式演算與雙軌 `MAP` 硬體：** da Costa [27] 構建了防止局部矛盾使全域性狀態瑣碎化的非爆炸邏輯，而 Abe、Akama 與 Nakamatsu [28] 將標註雙軌 `(μ, λ)` 格直接轉化為分離未定 `(0,0)`、確證 `(1,0)`、反駁 `(0,1)` 與衝突 `(1,1)` 訊號的硬體 `MAP` `CMOS` 電路。
- **可逆 `XOR` 繫結、隨機位平面、無窮字首與液態儲層：** Kanerva [29] 提出了具有 `0` 擦除代數逆運算的定寬 `XOR` 二進位離散編碼（`@root`）。Gaines [30] 證明單門 `AND`/`MUX` 隨機計算流以 `1 / N` 容錯度實現平滑連續譜混合。Escardó [31] 展示了惰性 `2^N` 字首流上的精確實數計算如何避免過早浮點截斷，而 Maass、Natschläger 與 Markram [32] 形式化了線上性讀出結晶前分離瞬態擾動的動態液態狀態機（`LSM`）。
- **相位編碼、無時鐘雙軌、絕熱與隨機自旋硬體：** 後藤英一（Goto）的日本引數子（Parametron）[33] 將二進位值表示為雙穩態亞諧波振盪相位偏移（`0` 對比 `π`）。Fant 與 Brandt [34] 提出了無時鐘雙軌**空約定邏輯（`NCL`）**，透過自定時 `(NULL, DATA_0, DATA_1)` 完成檢測（`TH22` 遲滯門）消除了全域性時鐘樹偏斜。Takeuchi、Yamanashi 與 Yoshikawa [35] 演示了在低於靜態 `k_B T ln 2` 開關耗散界下執行的絕熱量子磁通引數子（`AQFP`）超導門，而 Camsari 等人 [36] 與 Borders 等人 [37] 實現了由熱噪聲原生驅動的可逆雙向機率 `p-bit` / `MTJ` Ising 邏輯。

---

<div id="3-quantifying-histogram-erosion-bpe-cosine-collisions-vs-liqb1" class="anchor-alias" aria-hidden="true"></div>

## 3. 量化直方圖侵蝕：BPE + 餘弦碰撞對比 LIQB1

[`/data/liquid-language/anti-histogram-erosion.json`](/data/liquid-language/anti-histogram-erosion.json) 中針對 `32` 對關鍵不變數的確定性評估，跨越五大風險家族將語料頻率分詞（`BPE` + `int8` 量化詞袋嵌入，餘弦閾值 `0.92`）與直接 `LIQB1` 降階進行了對比：
- **比較算符邊界反轉**（`x < 100` 對比 `x <= 100`，`v > 0` 對比 `v >= 0`）。
- **硬體器件編號近鄰**（`INA3221` 對比 `INA238`，`STM32H7` 對比 `STM32F7`，`QCM6490` 對比 `QCM6498`）。
- **物理 `SI` 對比英制量綱標籤**（`unit=lbf_s` 對比 `unit=N_s`，`torque=mN_m` 對比 `torque=N_m`）。
- **次協調軌道與迴繞/檢查算術不變數**（`confirmed(1,0)` 對比 `conflicted(1,1)`，`u32_wrapping_add` 對比 `i32_checked_add`）。
- **計量類別權威性隔離**（`measured_j` 對比 `reported_j`，`measured_j` 對比 `est_j`，`est_j` 對比 `unmetered`）。

在確定性 `BPE` + `int8` 餘弦聚合下，**`11 / 32`（`34.38%`）** 的不變數對在餘弦 `0.92` 以上發生碰撞，將相反的安全邊界、硬體監視器或能量制度視為不可區分的近鄰。降階為 `LIQB1`（`@root` 特徵位 + `16` 位元組 `BLAKE3` 字首）後，碰撞對為 **`0 / 32`（`0.00%`）**（相同長度的 `64` 位元組幀之間最小漢明距離 `min d_H = 197` 位）。

---

<div id="4-redundancy-vs-fluidity-and-graceful-1-n-bitplane-scaling" class="anchor-alias" aria-hidden="true"></div>

## 4. 冗餘度對比流動性與優雅的 1/N 位平面縮放

[`/data/liquid-language/redundancy-vs-fluidity.json`](/data/liquid-language/redundancy-vs-fluidity.json) 對 `16` 項典型多層系統規範（`S01`-`S16`）的評估定量刻畫了經典一維表徵陷阱的兩端：

| 表徵體制 | 相對 `64 B` `LIQB1` 的載荷倍率 | 單位元翻轉靜默篡改率 | 軟連續譜誤差（`8..256` 位） | 災難性指數 / INF 發生率 |
| :--- | :--- | :--- | :--- | :--- |
| **一維串聯詞元文字** | `4.625× - 7.375×`（均值 `5.703×`，與言語替代系統 [21] 一致） | 不定（未受保護的字串詞元） | 需要冗長的 ASCII 解析 | 浮點解析不匹配時偏高 |
| **一維緻密打包（`d_H = 1`）** | `0.219× - 0.312×`（`14-20 B`） | `100.0%` 靜默篡改（看似合法的別名） | 不適用 | 不適用 |
| **IEEE-754 定長浮點平面** | 固定 `32` 或 `64` 位標量 | 位位置非對稱 | 高達 `43.8%`（`>= 2×` 跳變或 `NAN`/`INF` [30]） | `28.1% - 62.5%` |
| **五層液態表徵（`LIQB1`）** | `1.000×`（`64 B` 固定快取記憶體行） | `0.0%`（`100%` `BLAKE3` 字首檢出） | 嚴格 **`1 / N`**（`[0.125, 0.0625, 0.03125, 0.015625, 0.003906]`） | `8..256` 位全程 **`0.0%`** |

---

<div id="5-wire-format-liqb1-and-zero-erasure-vs-crystallization-operations" class="anchor-alias" aria-hidden="true"></div>

## 5. 線格式（LIQB1）與零擦除對比結晶操作

每份 `.liq` 樂譜均確定性地編譯為 `64` 位元組對齊快取記憶體行的二進位幀（`LIQB1`），其逐位精確的黃金向量存放在 [`/data/liquid-language/liqb1-fluid-binary-vectors.json`](/data/liquid-language/liqb1-fluid-binary-vectors.json)：

| 位元組偏移 | 寬度 | 層級 | 欄位內容 |
| :--- | :--- | :--- | :--- |
| `0..8` | `8 B` | 幀頭 | 魔數 `LIQB\x01\x00\x00\x00` + 模式版本號 |
| `8..16` | `8 B` | `@root` | 特徵 `L*_φ` 組合子位元、層級、關係運算元、`SI` 單位程式碼 |
| `16..24` | `8 B` | `@flux` | 隨機位平面連續譜密度字（`1 / N` 漢明權重編碼） |
| `24..32` | `8 B` | `@epist` (μ) | 正向肯定證據位掩碼 |
| `32..40` | `8 B` | `@epist` (λ) | 負向反駁證據位掩碼 |
| `40..48` | `8 B` | `@tempo` + `@joule` | 相位索引、`SC-1` 譜界、計量類別 ID、蘭道爾上限、粘度策略 |
| `48..64` | `16 B` | 完整性 | 域分離因果 `BLAKE3` 校驗字首 |

在可逆結構探索期間，角色-填充體複合計算 `C = A ⊕ rotl(B, r)`（邏輯擦除 `0` 位元 = `0 k_B T ln 2` 不可逆熱量 [3, 29]）。不可逆蘭道爾耗散被嚴格隔離於終端固態結晶（`C(z) = 1`），此時 `448` 個液態位元坍縮為一個已提交的 `64` 位查詢鍵（`448 × 2.870979 zJ/bit = 1,286.198592 zJ = 1.286199 aJ`，對應 `300 K` 下的 `CODATA 2022` 下界）。

<div id="51-optional-joule-runtimeprocurement-metadata-and-sensory-channel-orthogonality" class="anchor-alias" aria-hidden="true"></div>
<div id="5-1-optional-joule-runtime-procurement-metadata-and-sensory-channel-orthogonality" class="anchor-alias" aria-hidden="true"></div>

### 5.1 可選的 `@joule` 執行期與採購詮釋資料及感官通道正交性

儘管定理 `L3e` 確立了每當必須區分物理耗散類別（`measured_j != reported_j != est_j != unmetered`）時 `@joule` 在結構上不可冗餘省略，但**在 `.liq` 原始碼程式中，`@joule` 嚴格屬於可選的執行期與採購詮釋資料，絕非表達人類或智慧體意圖時的語法或硬體先決條件**：

1. **無硬體計數器時的預設 `unmetered` 降階。** 任何未附帶顯式 `@joule` 標註而編寫的 `.liq` 總譜，均可乾淨地編譯為位元組 `40..48` 內 `meter_class_id = unmetered`（`0x00`）的規範 `64` 位元組 `LIQB1` 幀。缺乏外部 `INA238` 電源軌檢流電阻或晶片內建 `RAPL` / `IOReport` 計數器的通用主機、瀏覽器、微控制器與輔助裝置，皆能以零表達力損失以及語義層零 `BLAKE3` 負載分歧執行完全相同的 `@root`、`@flux`、`@epist` 與 `@tempo` 語義。
2. **採購與排程透鏡而非編寫門檻。** 在 Open Interface Engineering 的執行期技術棧中，`@joule` 充當執行與硬體採購透鏡——在正確性門檻通過之後，對等價候選載體、容錯 `RAID` 方案（[`/papers/computational-raid-liquid-silicon/`](/papers/computational-raid-liquid-silicon/)，研究 #38）及結晶預算進行排序——而非限制哪些意圖可以被書寫或傳輸。
3. **一等感官與 `BCI` 意圖保留。** 保持 `@joule` 的可選性與正交性，可確保高維人類感官、視覺空間、韻律與神經 `BCI` 意圖通道直接降階至 `@root + @flux + @epist + @tempo`，而無需承受序列化瓶頸或計數器耦合，從而使 `.liq` 與 [`/papers/sensory-channel-collapse-bci-intent/`](/papers/sensory-channel-collapse-bci-intent/)（研究 #37）所建立的感官通道保留架構直接對齊。

---

<div id="6-clockless-dual-rail-ncl-silicon-synthesis-and-non-histogram-causal-indexing" class="anchor-alias" aria-hidden="true"></div>

## 6. 無時鐘雙軌 NCL 矽基綜合與非直方圖因果索引

時鐘同步 CMOS 暫存器迫使每個中間液態訊號服從全域性最壞關鍵路徑時鐘脈衝，只要多通道到達時間不同就會重新引入時序冒險。將 `.liq` / `LIQB1` 降階至**無時鐘雙軌 `NCL`**（`fant_brandt_1996` [34]，已在定理 `L6_ncl_th22_spacer_hysteresis` 中機械化）可在同一組差分軌道 `(μ, λ)` 上同時編碼資料極性與完成檢測：
- `NULL_WAIT (0,0)`：未完成到達 / 證據不足間隔態。
- `AFFIRMED (1,0)` 與 `REFUTED (0,1)`：完整單一勝出者結算（`C(z) = μ ⊕ λ = 1`）。
- `CONFLICT (1,1)`：次協調張力（`μ ∧ λ = 1`），在外部綜合或測量解決張力前阻止過早查詢提交 [28]。

由於 `TH22` 遲滯在部分轉換 `(1,0)` 或 `(0,1)` 期間保持先前輸出，直至兩條軌道均清晰到達，`16 / 16` 組已驗證門轉換向量均無偏斜毛刺地執行（`causal-channel-index-benchmark.json`），並直接輸出為可綜合 SystemVerilog（`ucb-liquid` 中的 `liqb1_ncl_fluid_alu`）。與物理門並列，五層因果索引保持 `0 / 32` 混疊，而經典 `BM25` 詞頻袋則遭受 `11 / 32` 不變數翻轉碰撞（[`/data/liquid-language/causal-channel-index-benchmark.json`](/data/liquid-language/causal-channel-index-benchmark.json)）。

![圖 2：推導出的通用通道公式 Λ*、跨越任意分組的分割槽不變性與無時鐘雙軌 NCL 矽基硬體](/figures/liquid-language/derived-channel-formula-and-ncl-silicon.svg)

---

<div id="7-pre-registered-falsifiers-liql-f1-liql-f8-and-bit-exact-replay" class="anchor-alias" aria-hidden="true"></div>

## 7. 預註冊證偽器（LIQL-F1-LIQL-F8）與逐位精確重放

[`/data/liquid-language/falsifier-report-liql.json`](/data/liquid-language/falsifier-report-liql.json) 中的全部八項預註冊證偽器均可透過 `scripts/liquid-language/run_liquid_experiments.py --verify-replay` 實現逐位一致重放：

| 證偽器 | 待檢驗假設 | 實測結果 | 裁定 |
| :--- | :--- | :--- | :--- |
| **`LIQL-F1`** | `BPE` + `int8` 餘弦下 `>= 9 / 32` 關鍵對碰撞，對比 `LIQB1` 的 `0 / 32` | `11 / 32` 對比 `0 / 32`（`min d_H = 197` 位） | `PASS` |
| **`LIQL-F2`** | 一維串聯詞元流相對 `64` 位元組 `LIQB1` 膨脹 `4.6×-7.4×` | `4.625×-7.375×`（均值 `5.703×`） | `PASS` |
| **`LIQL-F3`** | `d_H = 1` 序列打包承受 `100%` 單位元靜默篡改，對比 `LIQB1` 的 `0%` | `100%` 對比 `0.0%`（`BLAKE3` 字首檢出率 `100%`） | `PASS` |
| **`LIQL-F4`** | `@flux` 位平面在 `8..256` 位上嚴格按 `1 / N` 退化（`0%` `NAN`/`INF`） | `[0.125 .. 0.003906]`，`0.0%` 尖峰 | `PASS` |
| **`LIQL-F5`** | 雙軌 `(μ, λ)` `MAP` `CMOS` 門保留 `(1,1)` 衝突與 `(0,0)` 空態 | `16 / 16` 門向量精確匹配 | `PASS` |
| **`LIQL-F6`** | `XOR` 繫結擦除 `0` 位元；`C(z) = 1` 提交在 `300 K` 下擦除 `448` 位元 | `A_recovered == A`；`1,286.198592 zJ` 下界 | `PASS` |
| **`LIQL-F7`** | 推導出的 `Λ*` 在 `K ∈ {1,3,5,7,8,9,12,18,37}` 下分割槽不變，秩為 `5`，`37/37` `DOI` | 全 `K` 均為 `0x1F`；`5` 組刪減碰撞對；`37/37` `DOI` | `PASS` |
| **`LIQL-F8`** | 無時鐘 `NCL` `TH22` 遲滯無毛刺；因果非直方圖索引隔離 `4` 態相位與計量類 | `16 / 16` `TH22` 抗偏斜；`0 / 32` 索引碰撞 | `PASS` |

### 完整已核驗產物清單（`/data/liquid-language/`）

`/data/liquid-language/` 下的全部 `9` 個確定性 JSON 檔案均逐位元重現（`REPLAY_OK: 9/9`，清單 `sha256: 56a8fc6142f9303bb68dc35229d77653eee0c531e09a4240637bed84f9e68c35`）：

| 產物路徑 | 大小 (B) | SHA-256 字首 | 科學內容 |
| :--- | :--- | :--- | :--- |
| [`/data/liquid-language/universal-channel-formula.json`](/data/liquid-language/universal-channel-formula.json) | `3,308` | `f6c747904a04a306...` | 變分推導 `Λ*`、`Lean 4` `L1`-`L8` 證明、`K ∈ {1..37}` 分割槽不變性、秩 `5` 極小性 |
| [`/data/liquid-language/global-witness-corpus.json`](/data/liquid-language/global-witness-corpus.json) | `23,358` | `e44e1961491b3628...` | 開放 `37` 項全球模態與非常規硬體見證集（`37 / 37` 項 `DOI` 已驗證） |
| [`/data/liquid-language/citation-registry-verified.json`](/data/liquid-language/citation-registry-verified.json) | `22,700` | `dab21a3d0729a1c1...` | 全部 `37` 條參考文獻的 Crossref + Handle `200 OK` 實時核驗記錄 |
| [`/data/liquid-language/anti-histogram-erosion.json`](/data/liquid-language/anti-histogram-erosion.json) | `19,260` | `5c8849fde9ecfc9b...` | `32` 對關鍵不變數（`BPE`+`int8` `11/32` 碰撞對比 `LIQB1` `0/32`） |
| [`/data/liquid-language/redundancy-vs-fluidity.json`](/data/liquid-language/redundancy-vs-fluidity.json) | `8,308` | `effc87dbb3b2621f...` | `16` 項規範（`4.625×-7.375×` 一維對比 `LIQB1`，`d_H = 1`）+ `8..256` 位 `1 / N` 曲線 |
| [`/data/liquid-language/liqb1-fluid-binary-vectors.json`](/data/liquid-language/liqb1-fluid-binary-vectors.json) | `11,364` | `d9463d6e92c0f613...` | 黃金 `64` 位元組 `LIQB1` 幀、零擦除 `XOR`、`16` 組雙軌 `CMOS` 向量、`300 K` 蘭道爾下界 |
| [`/data/liquid-language/causal-channel-index-benchmark.json`](/data/liquid-language/causal-channel-index-benchmark.json) | `2,956` | `27a8e00e4baaa8a9...` | 無時鐘 `NCL` `TH22` 遲滯轉換 + 非直方圖因果索引對比 `BM25` |
| [`/data/liquid-language/falsifier-report-liql.json`](/data/liquid-language/falsifier-report-liql.json) | `3,129` | `c9612688c9895d4a...` | `LIQL-F1`-`LIQL-F8` 確定性評估（`8 / 8 PASS`） |
| [`/data/liquid-language/manifest.json`](/data/liquid-language/manifest.json) | - | `56a8fc6142f9303b...` | 覆蓋全部 `8` 個資料檔案的內容定址 `SHA-256` 摘要賬本 |

---

<div id="8-scope-boundaries-and-measurement-orthogonality" class="anchor-alias" aria-hidden="true"></div>

## 8. 適用邊界與計量正交性

由 `scripts/liquid-language/run_liquid_experiments.py` 計算的全部實證基準均代表確定性軟體執行（`unmetered`），並輔以精確解析物理常數（`2.870979 zJ/bit` = `300 K` 下的 `CODATA 2022` `k_B T ln 2`，在每 `448` 位坍縮中產生 `1,286.198592 zJ`）。根據定理 `L7_meter_lattice_non_promotion`，任何解析下界或軟體模擬執行都不會被標註為板級牆插功耗（`measured_j`），也不會與片上計數器（`reported_j`）或開關估值（`est_j`）相加或求比。

---

<div id="references" class="anchor-alias" aria-hidden="true"></div>

## 參考文獻（100% 實時核驗的 Crossref 與 Handle DOI）

<ol data-refs="1">
  <li>C. E. Shannon, "A Mathematical Theory of Communication," <i>Bell System Technical Journal</i>, vol. 27, no. 3, pp. 379–423, 1948. doi:<a href="https://doi.org/10.1002/j.1538-7305.1948.tb01338.x">10.1002/j.1538-7305.1948.tb01338.x</a></li>
  <li>R. Landauer, "Irreversibility and Heat Generation in the Computing Process," <i>IBM Journal of Research and Development</i>, vol. 5, no. 3, pp. 183–191, 1961. doi:<a href="https://doi.org/10.1147/rd.53.0183">10.1147/rd.53.0183</a></li>
  <li>C. H. Bennett, "Logical Reversibility of Computation," <i>IBM Journal of Research and Development</i>, vol. 17, no. 6, pp. 525–532, 1973. doi:<a href="https://doi.org/10.1147/rd.176.0525">10.1147/rd.176.0525</a></li>
  <li>A. N. Kolmogorov, "Three Approaches to the Quantitative Definition of Information," <i>International Journal of Computer Mathematics</i>, vol. 2, no. 1–4, pp. 157–168, 1968. doi:<a href="https://doi.org/10.1080/00207166808803030">10.1080/00207166808803030</a></li>
  <li>C. Coupé, Y. M. Oh, D. Dediu, and F. Pellegrino, "Different languages, similar encoding efficiency: Comparable information rates across the human communicative niche," <i>Science Advances</i>, vol. 5, no. 9, eaaw2594, 2019. doi:<a href="https://doi.org/10.1126/sciadv.aaw2594">10.1126/sciadv.aaw2594</a></li>
  <li>R. Sennrich, B. Haddow, and A. Birch, "Neural Machine Translation of Rare Words with Subword Units," in <i>Proceedings of ACL</i>, pp. 1715–1725, 2016. doi:<a href="https://doi.org/10.18653/v1/P16-1162">10.18653/v1/P16-1162</a></li>
  <li>K. Ethayarajh, "How Contextual are Contextualized Word Representations? Comparing the Geometry of BERT, ELMo, and GPT-2 Embeddings," in <i>Proceedings of EMNLP-IJCNLP</i>, pp. 55–65, 2019. doi:<a href="https://doi.org/10.18653/v1/D19-1006">10.18653/v1/D19-1006</a></li>
  <li>Y. Zhong, "A theory of semantic information," <i>China Communications</i>, vol. 14, no. 1, pp. 1–17, 2017. doi:<a href="https://doi.org/10.1109/CC.2017.7839754">10.1109/CC.2017.7839754</a></li>
  <li>D. Li, C. Liu, and W. Gan, "A new cognitive model: Cloud model," <i>International Journal of Intelligent Systems</i>, vol. 24, no. 3, pp. 357–375, 2009. doi:<a href="https://doi.org/10.1002/int.20340">10.1002/int.20340</a></li>
  <li>H. Atmanspacher and H. Scheingraber, "Pragmatic information and dynamical instabilities in a multimode continuous-wave dye laser," <i>Canadian Journal of Physics</i>, vol. 68, no. 7–8, pp. 728–737, 1990. doi:<a href="https://doi.org/10.1139/p90-105">10.1139/p90-105</a></li>
  <li>K. Kiełpiński, "Informacja pozorna i fałszywa w jakościowej teorii informacji (Marian Mazur's Qualitative Information Theory)," <i>Cybersecurity and Law</i>, vol. 10, no. 2, 2023. doi:<a href="https://doi.org/10.35467/cal/169305">10.35467/cal/169305</a></li>
  <li>L. Floridi, "Outline of a Theory of Strongly Semantic Information," <i>Minds and Machines</i>, vol. 14, no. 2, pp. 197–222, 2004. doi:<a href="https://doi.org/10.1023/B:MIND.0000021684.50925.c9">10.1023/B:MIND.0000021684.50925.c9</a></li>
  <li>J.-Y. Girard, "Linear logic," <i>Theoretical Computer Science</i>, vol. 50, no. 1, pp. 1–101, 1987. doi:<a href="https://doi.org/10.1016/0304-3975(87)90045-4">10.1016/0304-3975(87)90045-4</a></li>
  <li>I. Tsuda, "Toward an interpretation of dynamic neural activity in terms of chaotic dynamical systems," <i>Behavioral and Brain Sciences</i>, vol. 24, no. 5, pp. 793–810, 2001. doi:<a href="https://doi.org/10.1017/S0140525X01000097">10.1017/S0140525X01000097</a></li>
  <li>P. Kiparsky, "On the Architecture of Pāṇini's Grammar," in <i>Sanskrit Computational Linguistics</i>, LNCS, Springer, pp. 33–94, 2009. doi:<a href="https://doi.org/10.1007/978-3-642-00155-0_2">10.1007/978-3-642-00155-0_2</a></li>
  <li>G. Priest, "Jaina Logic: A Contemporary Perspective," <i>History and Philosophy of Logic</i>, vol. 29, no. 3, pp. 263–278, 2008. doi:<a href="https://doi.org/10.1080/01445340701690233">10.1080/01445340701690233</a></li>
  <li>G. A. Kiraz, "Multitiered Nonlinear Morphology Using Multitape Finite Automata: A Case Study on Syriac and Arabic," <i>Computational Linguistics</i>, vol. 26, no. 1, pp. 77–105, 2000. doi:<a href="https://doi.org/10.1162/089120100561647">10.1162/089120100561647</a></li>
  <li>I. Taylor, "The Korean Writing System: An Alphabet? A Syllabary? A Logography?," in <i>Processing of Visible Language</i>, Springer, pp. 67–82, 1980. doi:<a href="https://doi.org/10.1007/978-1-4684-1068-6_5">10.1007/978-1-4684-1068-6_5</a></li>
  <li>D. Brentari, <i>A Prosodic Model of Sign Language Phonology</i>, MIT Press, 1998. doi:<a href="https://doi.org/10.7551/mitpress/5644.001.0001">10.7551/mitpress/5644.001.0001</a></li>
  <li>F. Seifart, J. Meyer, S. Grawunder, and L. Dentel, "Reducing language to rhythm: Amazonian Bora drummed language exploits speech rhythm for long-distance communication," <i>Royal Society Open Science</i>, vol. 5, 170354, 2018. doi:<a href="https://doi.org/10.1098/rsos.170354">10.1098/rsos.170354</a></li>
  <li>T. Stern, "Drum and Whistle Languages: An Analysis of Speech Surrogates," <i>American Anthropologist</i>, vol. 59, no. 3, pp. 487–506, 1957. doi:<a href="https://doi.org/10.1525/aa.1957.59.3.02a00070">10.1525/aa.1957.59.3.02a00070</a></li>
  <li>A. Rialland, "Phonological and phonetic aspects of whistled languages," <i>Phonology</i>, vol. 22, no. 2, pp. 237–271, 2005. doi:<a href="https://doi.org/10.1017/S0952675705000552">10.1017/S0952675705000552</a></li>
  <li>M. Carreiras, J. López, F. Rivero, and D. Corina, "Neural processing of a whistled language," <i>Nature</i>, vol. 433, pp. 31–32, 2005. doi:<a href="https://doi.org/10.1038/433031a">10.1038/433031a</a></li>
  <li>S. Hyland, "Writing with Twisted Cords: The Inscriptive Capacity of Andean Khipus," <i>Current Anthropology</i>, vol. 58, no. 3, pp. 412–419, 2017. doi:<a href="https://doi.org/10.1086/691682">10.1086/691682</a></li>
  <li>J. Barnes, "Evidentials in the Tuyuca Verb," <i>International Journal of American Linguistics</i>, vol. 50, no. 3, pp. 255–271, 1984. doi:<a href="https://doi.org/10.1086/465835">10.1086/465835</a></li>
  <li>S. C. Levinson, <i>Space in Language and Cognition: Explorations in Cognitive Diversity</i>, Cambridge University Press, 2003. doi:<a href="https://doi.org/10.1017/CBO9780511613609">10.1017/CBO9780511613609</a></li>
  <li>N. C. A. da Costa, "On the theory of inconsistent formal systems," <i>Notre Dame Journal of Formal Logic</i>, vol. 15, no. 4, pp. 497–510, 1974. doi:<a href="https://doi.org/10.1305/ndjfl/1093891487">10.1305/ndjfl/1093891487</a></li>
  <li>J. M. Abe, S. Akama, and K. Nakamatsu, <i>Introduction to Annotated Logics: Foundations for Paracomplete and Paraconsistent Reasoning</i>, Springer, 2015. doi:<a href="https://doi.org/10.1007/978-3-319-17912-4">10.1007/978-3-319-17912-4</a></li>
  <li>P. Kanerva, "Binary spatter-coding of ordered k-tuples," in <i>Artificial Neural Networks (ICANN 96)</i>, LNCS vol. 1112, pp. 869–873, 1996. doi:<a href="https://doi.org/10.1007/3-540-61510-5_146">10.1007/3-540-61510-5_146</a></li>
  <li>B. R. Gaines, "Stochastic Computing Systems," in <i>Advances in Information Systems Science</i>, vol. 2, pp. 37–172, 1969. doi:<a href="https://doi.org/10.1007/978-1-4899-5841-9_2">10.1007/978-1-4899-5841-9_2</a></li>
  <li>M. H. Escardó, "Infinite sets that admit fast exhaustive search," in <i>Proceedings of the 22nd IEEE Symposium on Logic in Computer Science (LICS)</i>, pp. 443–452, 2007. doi:<a href="https://doi.org/10.1109/LICS.2007.25">10.1109/LICS.2007.25</a></li>
  <li>W. Maass, T. Natschläger, and H. Markram, "Real-Time Computing Without Stable States: A New Framework for Neural Computation Based on Perturbations," <i>Neural Computation</i>, vol. 14, no. 11, pp. 2531–2560, 2002. doi:<a href="https://doi.org/10.1162/089976602760407955">10.1162/089976602760407955</a></li>
  <li>E. Goto, "The Parametron, a Digital Computing Element which Utilizes Parametric Oscillation," <i>Proceedings of the IRE</i>, vol. 47, no. 8, pp. 1304–1316, 1959. doi:<a href="https://doi.org/10.1109/JRPROC.1959.287195">10.1109/JRPROC.1959.287195</a></li>
  <li>K. M. Fant and S. A. Brandt, "NULL Convention Logic: A Complete and Consistent Logic for Asynchronous Digital Circuit Synthesis," in <i>Proceedings of IEEE ASAP</i>, pp. 261–273, 1996. doi:<a href="https://doi.org/10.1109/ASAP.1996.542821">10.1109/ASAP.1996.542821</a></li>
  <li>N. Takeuchi, Y. Yamanashi, and N. Yoshikawa, "Energy efficiency of adiabatic superconductor logic," <i>Superconductor Science and Technology</i>, vol. 28, no. 1, 015003, 2015. doi:<a href="https://doi.org/10.1088/0953-2048/28/1/015003">10.1088/0953-2048/28/1/015003</a></li>
  <li>K. Y. Camsari, R. Faria, B. M. Sutton, and S. Datta, "Stochastic p-Bits for Invertible Logic," <i>Physical Review X</i>, vol. 7, no. 3, 031014, 2017. doi:<a href="https://doi.org/10.1103/PhysRevX.7.031014">10.1103/PhysRevX.7.031014</a></li>
  <li>W. A. Borders, A. Z. Pervaiz, S. Fukami, K. Y. Camsari, H. Ohno, and S. Datta, "Integer factorization using stochastic magnetic tunnel junctions," <i>Nature</i>, vol. 573, pp. 390–393, 2019. doi:<a href="https://doi.org/10.1038/s41586-019-1557-9">10.1038/s41586-019-1557-9</a></li>
</ol>
