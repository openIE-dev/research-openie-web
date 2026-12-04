---
title: "超越感覺通道坍縮：完備 7×4 生物物理輸入圖譜、指稱三角定理與液態語言中的多通道意圖"
deck: "推導出橫跨 7 類能量與場載體及 4 層因果轉導深度的 28 格生物至矽基輸入通道空間，審計當代腦機介面（BCI）轉文本管線平均 86.3% 的容量損失，形式化指稱三角與可選 @joule 執行期分離，並在 64 位元組液態語言二進位線格式第 1 版（LIQB1）訊框中驗證 120/120 多通道意圖試驗。"
source: sensory-channel-collapse-bci-intent
lang: zh-Hant
complete: true
---

<div id="beyond-sensory-channel-collapse-a-complete-74-biophysical-input-atlas-the-referent-triangle-theorem-and-multi-channel-intent-in-liquid-language" class="anchor-alias" aria-hidden="true"></div>

<ul id="terms" class="sr-only" aria-label="已定義的縮略語與縮寫">
  <li>AAC: 輔助與替代溝通（Augmentative and Alternative Communication）</li>
  <li>ACh: 乙醯膽鹼神經調質（Acetylcholine）</li>
  <li>ACM: 美國電腦學會（Association for Computing Machinery）</li>
  <li>AI: 人工智慧（Artificial Intelligence）</li>
  <li>ALS: 肌萎縮性脊髓側索硬化症（Amyotrophic Lateral Sclerosis）</li>
  <li>ASAP: 專用系統、架構與處理器會議</li>
  <li>ASCII: 美國資訊交換標準程式碼</li>
  <li>ASHA: 美國言語-語言-聽力協會</li>
  <li>BCG: 心衝擊描記法機械心臟反衝感測（Ballistocardiography）</li>
  <li>BCI: 腦機介面（Brain-Computer Interface）</li>
  <li>BLAKE3: 用於 16 位元組 LIQB1 因果訊框完整性校驗的密碼學雜湊函式</li>
  <li>BMI: 腦機介面（Brain-Machine Interface）</li>
  <li>BOLD: 血氧水平相依磁振對比度</li>
  <li>BPE: 位元組對編碼（Byte Pair Encoding）</li>
  <li>CACM: 《美國電腦學會通訊》（Communications of the ACM）</li>
  <li>CER: 字元錯誤率（Character Error Rate）</li>
  <li>CMOS: 互補式金屬氧化物半導體</li>
  <li>CO2: 二氧化碳</li>
  <li>CODATA: 國際科學理事會資料委員會</li>
  <li>CONFLICT: 次協調雙軌 (1,1) 同時肯定與反駁衝突態</li>
  <li>CPU: 中央處理器</li>
  <li>CTRL: 控制神經肌肉研究實驗室字首（CTRL-labs）</li>
  <li>DA: 多巴胺神經調質（Dopamine）</li>
  <li>DOF: 自由度（Degrees of Freedom）</li>
  <li>DOI: 數位物件識別碼（Digital Object Identifier）</li>
  <li>DVS: 動態視覺感測器非同步事件相機（Dynamic Vision Sensor）</li>
  <li>ECG: 心電圖（Electrocardiography）</li>
  <li>ECoG: 皮質腦電圖硬腦膜下皮質表面記錄（Electrocorticography）</li>
  <li>EDA: 皮電活動（Electrodermal Activity）</li>
  <li>EEG: 腦電圖（Electroencephalography）</li>
  <li>EGG: 胃電圖腸神經慢波記錄（Electrogastrography）</li>
  <li>EMG: 肌電圖（Electromyography）</li>
  <li>EOG: 眼電圖角膜-視網膜偶極感測（Electrooculography）</li>
  <li>ERN: 錯誤相關負波前額中央衝突電位（Error-Related Negativity）</li>
  <li>FAIR: Meta 基礎人工智慧研究院（Fundamental AI Research）</li>
  <li>FSCV: 快速掃描循環伏安法（Fast-Scan Cyclic Voltammetry）</li>
  <li>GEVI: 基因編碼電壓指示劑（Genetically Encoded Voltage Indicator）</li>
  <li>GPT: 生成式預訓練 Transformer 模型</li>
  <li>HbO2: 氧合血紅素</li>
  <li>HbR: 去氧血紅素</li>
  <li>HCI: 人機互動（Human-Computer Interaction）</li>
  <li>HRV: 心率變異度（Heart Rate Variability）</li>
  <li>HTML: 超文字標記語言</li>
  <li>IEEE: 電氣與電子工程師協會</li>
  <li>INF: IEEE-754 浮點無窮大異常狀態</li>
  <li>JSON: JavaScript Object Notation</li>
  <li>LC: 腦幹正腎上腺素能藍斑核（Locus Coeruleus）</li>
  <li>LFP: 局部場電位（Local Field Potential）</li>
  <li>LIQB: 液態語言二進位魔數標頭字首</li>
  <li>LIQB1: 液態語言二進位線格式第 1 版（64 位元組訊框）</li>
  <li>LLM: 大型語言模型（Large Language Model）</li>
  <li>LM: 語言模型（Language Model）</li>
  <li>LUT6: 六輸入查詢表</li>
  <li>MAE: 平均絕對誤差（Mean Absolute Error）</li>
  <li>MAP: 雙值標註次協調邏輯（Paraconsistent Annotated Logic with Annotation of Two Values）</li>
  <li>MCG: 心磁圖（Magnetocardiography）</li>
  <li>MEA: 微電極陣列（Microelectrode Array）</li>
  <li>MEG: 腦磁圖（Magnetoencephalography）</li>
  <li>MLP: 多層感知器神經網路（Multi-Layer Perceptron）</li>
  <li>MMG: 肌音圖橫向肌肉壓力感測（Mechanomyography）</li>
  <li>MUAP: 運動單元動作電位（Motor-Unit Action Potential）</li>
  <li>MUX: 多工器</li>
  <li>NAN: 非數值（Not-a-Number）IEEE-754 浮點異常狀態</li>
  <li>NCL: 空約定邏輯（Null Convention Logic）無時脈雙軌硬體系列</li>
  <li>NE: 正腎上腺素（Norepinephrine）</li>
  <li>NEJM: 《新英格蘭醫學期刊》（New England Journal of Medicine）</li>
  <li>NULL: 雙軌 (0,0) 證據不足等待間隔態</li>
  <li>NV: 鑽石氮-空位量子自旋缺陷（Nitrogen-Vacancy）</li>
  <li>NWB: 神經資料無邊界標準容器結構（Neurodata Without Borders）</li>
  <li>OD: 光密度（Optical Density）</li>
  <li>OPM: 光泵磁力計（Optically Pumped Magnetometer）</li>
  <li>P300: 約 300 ms 處的頂葉正相事件相關電位</li>
  <li>PASS: 預先註冊證偽器檢驗通過</li>
  <li>PNAS: 《美國國家科學院院刊》</li>
  <li>RAPL: 執行平均功率限制晶片上能量計數器介面</li>
  <li>REFUTED: 雙軌 (0,1) 負向否決或反駁狀態</li>
  <li>REPLAY: 確定性逐位元精確校驗字首</li>
  <li>REST: 表徵性狀態轉移（Representational State Transfer）</li>
  <li>RNN: 循環神經網路（Recurrent Neural Network）</li>
  <li>ROI: 感興趣區域（Region of Interest）</li>
  <li>ROLE: 代數 Kanerva 超維角色向量字首</li>
  <li>SCBI: 感覺通道坍縮與 BCI 意圖證偽器系列</li>
  <li>SCR: 皮膚電導反應（Skin Conductance Response）</li>
  <li>SHA: 安全雜湊演算法</li>
  <li>SI: 國際單位制</li>
  <li>SIGGRAPH: 電腦圖學與互動技術專業組年會</li>
  <li>SONIC: 超音波高速神經介面架構</li>
  <li>SQUID: 超導量子干涉儀（Superconducting Quantum Interference Device）</li>
  <li>SSVEP: 穩態視覺誘發電位（Steady-State Visually Evoked Potential）</li>
  <li>TH22: 二進二空約定邏輯遲滯閘</li>
  <li>TPAMI: IEEE 模式分析與機器智慧彙刊</li>
  <li>TTS: 文字轉語音合成（Text-to-Speech）</li>
  <li>UCB: 通用編碼基底（Universal Coding Basis）</li>
  <li>ULEEN: 超低能耗邊緣無權重神經網路</li>
  <li>URL: 統一資源定位符</li>
  <li>US: 超音波機械成像（Ultrasound）</li>
  <li>VOC: 揮發性有機化合物（Volatile Organic Compound）</li>
  <li>VSA: 向量符號架構（Vector Symbolic Architecture）</li>
  <li>WNN: 基於查詢表的無權重神經網路（Weightless Neural Network）</li>
  <li>XOR: 可逆按位元互斥或綁定運算子</li>
</ul>

<p class="font-mono text-xs text-brand-slate mb-6">
  互動模擬器：<a href="/living/liquid-channels/">/living/liquid-channels/</a> · 確定性回執（<code>10 / 10</code> 個檔案，經 <code>--verify-replay</code> 完成 SHA-256 校驗）：<a href="/data/sensory-channels/manifest.json">/data/sensory-channels/manifest.json</a>（<code>sha256: 9fe1e5f9883d7e24...</code>） · 28 格輸入圖譜：<a href="/data/sensory-channels/theoretical-input-channel-atlas.json">/data/sensory-channels/theoretical-input-channel-atlas.json</a> · 已核驗引文（<code>53</code> 項 DOI + <code>2</code> 項存檔 URL）：<a href="/data/sensory-channels/citation-registry-verified.json">/data/sensory-channels/citation-registry-verified.json</a>
</p>

> **核心結論：停止將多通道人類與神經意圖坍縮為一維鍵盤字串。** 幾乎所有當代 `BCI`、神經運動腕帶與多模態 `AI` 管線都先解碼出豐富的時空生理訊號（`3D` 注視與指向射線、連續腕部 `sEMG` 運動單元脈衝序列、皮質 `ECoG`/`MEA` 動態，以及 `150 ms` 以內的前額中央 `ERN` 衝突電位），卻在末端將其強行塞入一維字元序列（在 `9` 套旗艦系統中造成 `72.5%-98.1%` 的容量損失）。本研究不再臨時列舉各種周邊裝置，而是推導出**完備的 `7 × 4 = 28` 格生物至矽基輸入通道物理與神經生物學空間**，證明意圖駐留在**指稱三角** $\mathcal{I} = \Phi(c_{\text{sense}}, o \in \mathcal{S}_t, \mathcal{G}_t)$ 之中（因此口渴時指向緊閉的碗櫃會確定性地解析為 `Retrieve(ceramic_cup, via=Open(cupboard))`，而孤立名詞不是遺失容器路徑、就是遺失目標物件），確立能量詮釋資料（`@joule`）嚴格屬於 `Option<JouleEnvelope>` 而非語言門檻，並在 `64` 位元組 `LIQB1` 訊框中驗證了 **`120 / 120`（`100.0%`）** 的意圖重構率，對比一維文本的 **`4 / 120`（`3.33%`）**。

---

<div id="abstract" class="anchor-alias" aria-hidden="true"></div>

## 摘要

從 Bolt 於 1980 年提出的 *「Put-That-There」* 媒體室 [1]、嬰兒前語言期指示行為 [2]，到 Oviatt 的多模態互動原則 [3]，人類溝通始終將低熵物理姿態綁定到共享空間場景 $\mathcal{S}_t$ 與語用共識背景 $\mathcal{G}_t$ 之上 [4, 5]。然而現代神經與神經運動介面，橫跨腕部運動單元 `sEMG` [17]、硬腦膜下言語 `ECoG` [22, 23, 38]、皮質內 `MEA` 手寫與言語解碼器 [25, 26]、穿戴式 `OPM`-`MEG` 打字（`Brain2Qwerty`）[28, 30]、`P300`+`LLM` 拼寫器（`ChatBCI`）[39] 以及 `fMRI` 語意重構 [32]，卻無一例外地終止於**一維文本序列化**。將多通道生理訊號坍縮為字元會丟棄連續握力阻抗、抹除 `0` 詞空間消歧能力，並忽略在有意識口頭說出「停」之前數百毫秒便觸發的自動 `80-150 ms` `ERN` 生物錯誤否決電位 [20, 21]。

為以第一性原理物理基礎取代周邊裝置清單與一維詞元瓶頸，第 1 節推導了**完備的 `7 × 4` 生物至矽基輸入通道矩陣**（`7` 類物理能量與場載體 × `4` 層因果轉導深度 = 涵蓋 `34` 種模態的 `28 / 28` 已填充生物物理單元格），並驗證其分割不變地飽和投影至姊妹研究[液態語言（`/papers/liquid-language/`）](/papers/liquid-language/)的核心語意層（`@root`、`@flux`、`@epist`、`@tempo`）。第 2 節量化了每類載體的空間解析度、延遲、原始生理頻寬（`bits/s`）與侵入性等級（`T0-ambient` 至 `T3-intracortical`）[6-37]。第 3 節審計了**感覺通道坍縮**（`9` 套旗艦系統平均 `86.26%` 容量損失），綜合 LeCun 的表徵批判 [43] 與 `AAC` 臨床證據 [5, 44]，證明**指稱三角定理**，並建立**語言與執行期分離準則**（`Option<JouleEnvelope>`）。第 4 節定義了 `@sense` -> `LIQB1` `64` 位元組線格式降階。第 5 節在四套文本坍縮失效基準上評估了確定性 **`120` 次「指向加語境 + 多通道」基準測試**（液態系統 `120 / 120`，對比一維文本 `4 / 120` 與帶 `LLM` 先驗文本 `35 / 120`）。第 6 節報告八項預先註冊證偽器（`SCBI-F1`-`SCBI-F8`，全部 `PASS`）及內容尋址回執（`sha256: 0249f0c24adb7694...`），第 7 節則闡明臨床與物理適用邊界。

---

<div id="1-first-principles-physical-derivation-of-organism-to-silicon-input-channels" class="anchor-alias" aria-hidden="true"></div>

## 1. 生物至矽基輸入通道的第一性原理物理推導

列舉商業輸入裝置（*滑鼠、麥克風、眼動儀、`EEG` 帽、腕帶*）將暫時的工業封裝混同於物理能力。意圖從生物有機體向矽基接收端的任何因果傳遞，都必須透過**物理能量或場載體**跨越空間與組織進行耦合，並在明確的**因果轉導深度**切入生物體的行動-感知閉環。

將生物溫度（`300 K`，非游離區）下可達的**七類基本物理能量與場載體**與**四層因果轉導深度**交叉，即可得到一個封閉的 `7 × 4 = 28` 格物理空間：

- **七類物理能量與場載體（`C1`-`C7`）：**
  1. **`C1` 機械、運動學與黏彈性聲學：** 應力張量 $\sigma_{ij}$、骨骼位移 $\mathbf{u}(t)$、切向/滑移力，以及聲帶/肌肉壓力波 $\Delta p(t)$。
  2. **`C2` 光學、光子與輻射度量：** 環境/主動光子輻射亮度 $L_\lambda(\mathbf{r}, \boldsymbol{\omega}, t)$、血流動力學光密度 $\Delta\text{OD}$，以及電壓/$\text{Ca}^{2+}$ 螢光 $\Delta F / F$。
  3. **`C3` 生物電與電生理：** 跨膜動作電位、α-運動單元脈衝序列、自主神經偶極，以及容積傳導的顱骨/皮質電位 $\Phi(\mathbf{r}, t)$。
  4. **`C4` 磁生理與量子自旋：** 樹突/軸突初級胞內磁感應強度 $\mathbf{B}(\mathbf{r}, t)$（`fT`-`pT` 級 `OPM`/`SQUID`/`NV`-鑽石）與核自旋磁化強度 $\mathbf{M}(t)$（`fMRI` `BOLD`）。
  5. **`C5` 超音波與深腦聲學：** 毫米至 `100 µm` 彈性波背向散射、超材料模態分離，以及微血管能量都卜勒頻移 $\Delta f_D$。
  6. **`C6` 生化、代謝與內感受：** 化學勢 $\mu_i$、汗液/間質液分析物濃度 $c_i(t)$、揮發性氣羽、呼吸相位，以及 `0.05 Hz` 腸胃慢波。
  7. **`C7` 共享世界空間與語用語境（$\mathcal{S}_t \times \mathcal{G}_t$）：** 度量三維場景包含拓樸（`inside(o, c)`）、近體空間關係、穩態/晝夜節律先驗，以及內容尋址的共識背景。
- **四層因果轉導深度（`D1`-`D4`）：**
  - **`D1` 外感受 / 環境層：** 在環境場景、光波前或接觸表面邊界耦合的訊號。
  - **`D2` 軀體 / 顯性運動層：** 自主骨骼肌運動學、雙眼眼動射線與聲道構音運動。
  - **`D3` 自主神經 / 內臟 / 生化層：** 非自主交感/迷走神經、瞳孔 `LC`-`NE`、血管、呼吸與代謝調節。
  - **`D4` 周邊神經肌肉與顱腦 / 皮質內神經層：** 脊髓 α-運動池（`sEMG`/`MMG`）、顱腦電/磁/超音波場，以及硬腦膜下/皮質內神經集群。

侵入性維度正交地劃分為四個臨床層級：**`T0-ambient`**（非侵入式穿戴、光學或環境感測器）、**`T1-epidural`**（真皮間質貼片或顱窗/硬腦膜外超音波耦合，不穿透硬腦膜）、**`T2-subdural`**（經血管靜脈支架電極或硬腦膜下皮質表面網格，不進入腦實質），以及 **`T3-intracortical`**（穿透性腦實質微電極、光學 `GEVI` 或神經化學微探針）。

評估 [`/data/sensory-channels/theoretical-input-channel-atlas.json`](/data/sensory-channels/theoretical-input-channel-atlas.json) 證實，全部 **`28 / 28` 個載體-深度單元格**均對應物理上已實現且經同儕審查的轉導通道（共計 `34` 種獨立模態）。此外，將研究 #36（`lean/UCB/Liquid.lean` 中的 `Theorem L1` 與 `Theorem L2`）的通用液態通道投影分別應用於全域彙總（`K = 1`）、依轉導深度分組（`K = 4`）、依物理載體分組（`K = 7`）或依單個單元格分組（`K = 28`）時，均推導出**完全相同的四軸核心語意基底** `{@root, @flux, @epist, @tempo}`，並配以可選的執行期能量詮釋資料 `Option<@joule>`。

![圖 1：完備的 7×4 物理能量載體乘以因果轉導深度輸入圖譜](/figures/sensory-channel-collapse/seven-carrier-transduction-atlas.svg)

---

<div id="2-biophysical-master-survey-across-all-seven-energy-and-field-carriers" class="anchor-alias" aria-hidden="true"></div>

## 2. 橫跨全部七類能量與場載體的生物物理總覽

每一類載體都具有獨特的時間-空間-頻寬物理特性，而一維文本序列化會系統性地摧毀這些特性：

1. **`C1` 機械、運動學與黏彈性聲學（`C1_D1`-`C1_D4`）：** 手部/手指指示射線（`0.8°-1.5°` 角精度、`8-25 ms` 延遲、`45-160 bits/s`）可在 `0` 個口語詞內錨定多物件指稱 [1, 2]。指尖機械受器在 `5-15 ms` 內調節法向/切向握力（`60-240 bits/s`）以防止初發滑移或壓碎易碎品 [6]，而 `8-12 Hz` 生理微震顫則追蹤中樞運動迴路增益 [7]。人類口語在詞彙吞吐量上收斂於 `~39 bits/s` 附近 [8]，同時承載於 `15-45 bits/s` 的非詞彙 $F_0$ 基頻輪廓、頻譜傾斜、咂嘴音與呼吸線索之上（或無聲舌部超音波運動學，`25-60 ms` [9]）；而橫向肌肉 `MMG`（`10-30 ms`、`20-80 bits/s`）則可不受皮膚-電極阻抗飄移影響地擷取機械肌纖維募集 [10]。
2. **`C2` 光學、光子與輻射度量（`C2_D1`-`C2_D4`）：** 非同步事件驅動 `DVS` 視網膜以微秒級時間解析度（`20 µs-1 ms`）在 `250-4,000 bits/s` 下擷取運動邊緣且無幀模糊 [15]。雙眼 `3D` 注視與輻輳深度（`0.3°-0.8°`、`2-15 ms`、`35-120 bits/s`）加上固視微掃視 [12]，在發聲之前便揭露出中央凹共同注意焦點。瞳孔直徑（`200-800 ms`、`2-10 bits/s`）在皮膚 `rPPG` 脈搏 [13] 旁指示相位性腦幹 `LC`-`NE` 驚奇度與認知負荷 [11]，而皮質 `fNIRS` 追蹤 $\text{HbO}_2/\text{HbR}$ 工作負荷（`T0-ambient`）[14]，化學遺傳學 `GEVI` 指示劑則可解析單胞體毫秒級電壓軌跡（`T3-intracortical`）[16]。
3. **`C3` 生物電與電生理（`C3_D1`-`C3_D4`）：** 除近場電容預觸覺、`EOG`、心臟 `ECG` `HRV` [18] 與相位性 `EDA` `SCR` [19] 外，`C3_D4` 涵蓋四個神經/神經肌肉層級：
   - *周邊運動單元（`T0-ambient`）：* 高密度腕部 `sEMG`（`Kaifosh et al. / CTRL-labs`, *Nature* 2025 [17]）在手指運動*提前* `15-45 ms` 解析脊髓 α-運動單元脈衝序列（`80-300 bits/s` 連續 `6` 自由度力/剛度流形）。
   - *非侵入式顱腦（`T0-ambient`）：* 頭皮/耳部 `EEG` 承載 `SSVEP`/`P300` 選擇訊號，以及**前額中央 `ERN`（錯誤相關負波，`80-150 ms`）**，這是一種在背側前扣帶皮質產生的自動衝突電位，在動作失誤或 `BCI` 誤選的瞬間立即觸發，比有意識的口頭糾正提前 `250-500 ms` [20, 21]。
   - *硬腦膜下與血管內（`T2-subdural`）：* 高密度言語/運動/聲調 `ECoG`（`1-3 mm`、`10-40 ms` 高 $\gamma$ 頻段、`50-260 bits/s`）[22, 23, 38] 與靜脈 `Stentrode` 支架電極陣列 [24]。
   - *皮質內（`T3-intracortical`）：* 穿透式 `MEA` 單神經元脈衝 + `LFP`（`0.05-0.4 mm`、`1-15 ms`、`200-1,500 bits/s`）[25, 26, 27]。
4. **`C4` 磁生理與量子自旋（`C4_D1`-`C4_D4`）：** 磁場穿透顱骨與組織時幾乎不發生電導模糊，涵蓋無遮擋 `6` 自由度手指線圈、非接觸式肌肉/心臟 `OPM`、穿戴式室溫 `OPM`-`MEG`（`3-8 mm`、`5-30 ms`、`15-80 bits/s`）[28, 29, 30]、`NV`-鑽石單軸突量子磁強測量（`0.5-2 ms`）[31]，以及全腦 `fMRI` `BOLD` 語意流形（`1.5 mm`、`4-10 s` 滯後）[32]。
5. **`C5` 超音波與深腦聲學（`C5_D1`-`C5_D4`）：** 空中相控陣聲納與**硬體編碼機械超材料模態分離**（`Kim, Avila et al., Rice University`, *Science Advances* [34]）在 `2-25 ms` 內被動分解法向壓力、剪力與振動模態（`T0-ambient`），而**功能超音波（`fUS`）**（`Norman, Maresca, Shapiro & Andersen`, *Neuron* 2021 [33]）在不穿透硬腦膜或皮質的情況下實現 **`100 µm` 深層組織微血管解析度**（`100-400 ms`），解碼單次試驗的運動前伸手與眼跳意圖（`T1-epidural`）。
6. **`C6` 生化、代謝與內感受（`C6_D1`-`C6_D4`）：** 環境 `VOC` 危險氣羽、邊緣系統同步的鼻呼吸相位（`0.15-0.35 Hz`）[36]、多工汗液電化學生物感測器（`乳酸`、`葡萄糖`、`皮質醇`）[35]、`0.05 Hz` 腸胃 `EGG` 節律 [37] 以及亞秒級 `FSCV` 神經調質（`DA`/`ACh`）瞬態共同調節穩態先驗與有符號獎賞預測誤差。
7. **`C7` 共享世界空間與語用語境（`C7_D1`-`C7_D4`）：** 場景包含圖 $\mathcal{S}_t$（`inside(cup, cupboard)`）、近體空間可達性、餐前/補水穩態先驗以及 `BLAKE3` 索引的情景共識背景 $\mathcal{G}_t$ [4, 5]，提供了使極簡生物訊號成為無歧義指令的關係環境。

| 載體（各 `4` 層深度） | 空間界限 | 延遲（`ms`） | 原始速率（`bits/s`） | 侵入性 | 被一維文本瓶頸抹除的資訊 | 在液態語言（`@sense` -> `LIQB1`）中保留的資訊 |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **`C1` 機械與聲學** [1,2,6-10] | `0.01-15 mm` / `0.8°` | `1 - 180` | `4 - 600` | `T0-ambient` | `3D` 指向射線、握力牛頓值、滑移相位、$F_0$ 韻律 | `@root` 目標 + `@flux` 力/$F_0$ + `@tempo` 筆畫節拍 |
| **`C2` 光學與光子** [11-16] | `1 µm - 20 mm` / `0.3°` | `0.02 - 2,500` | `2 - 4,000` | `T0-ambient`..`T3-intracortical` | `3D` 輻輳平面、`DVS` 運動脈衝、`LC`-`NE` 驚奇度 | `@root` 中央凹 ID + `@flux` 深度 + `@epist` 驚奇度 |
| **`C3` 生物電（`sEMG`/`ERN`/`MEA`）** [17-27] | `0.05 - 40 mm` | `1 - 2,500` | `1 - 1,500` | `T0-ambient`..`T3-intracortical` | 腕部 `6` 自由度剛度、`80-150 ms` `ERN` 否決、神經元群體流形 | `@flux` 牛頓值 + `@epist` `(1,1)` `ERN` 否決 + `@root` |
| **`C4` 磁與自旋（`MEG`/`NV`/`fMRI`）** [28-32] | `0.02 - 25 mm` | `1 - 6,000` | `2 - 180` | `T0-ambient`..`T1-epidural` | 被遮擋手指姿態、精確空間座標、`MEG` 相位 | `@root` + `@flux` 軌跡 + `@epist` `(μ, λ)` 信心度 |
| **`C5` 超音波（`fUS` 與超材料）** [33,34] | `0.1 - 8 mm`（`100 µm` `fUS`） | `2 - 400` | `2 - 160` | `T0-ambient`..`T1-epidural` | 硬體剪力/法向本徵模態與運動前伸手向量 | `@root` 模態 ID + 液態 `C(z)=0` 中的 `@flux` 伸手向量 |
| **`C6` 生化與內感受** [35-37] | `0.01 - 500 mm` | `50 - 25,000` | `0.05 - 40` | `T0-ambient`..`T3-intracortical` | 補水/血糖狀態、吸氣相位、`DA` 誤差符號 | `@tempo` 慢時域 + `@epist` 有符號誤差 + $\mathcal{G}_t$ 先驗 |
| **`C7` 空間與共識背景** [1,4,5] | `1 - 50 mm` / `O(1)` 雜湊 | `0.01 - 1,000` | `0.2 - 1,000` | `T0-ambient` | `inside(cup, cupboard)` 路徑、`0` 詞孿生物件身分、歷史 | `64 B` `LIQB1` 中 `0` 擦除 `XOR` `(Container ⊕ G_t)` |

---

<div id="3-critique-of-sensory-channel-collapse-across-contemporary-bci-and-ai" class="anchor-alias" aria-hidden="true"></div>

## 3. 當代 BCI 與 AI 中感覺通道坍縮的批判

<div id="31-quantitative-audit-of-nine-flagship-bci-to-text-pipelines" class="anchor-alias" aria-hidden="true"></div>

### 3.1 九套旗艦 BCI 轉文本管線的定量審計

在 [`/data/sensory-channels/bci-channel-collapse-survey.json`](/data/sensory-channels/bci-channel-collapse-survey.json) 中，每一個主流當代 `BCI` 與神經運動基礎模型都將一維文本詞元視為通用目標表徵，在底層生理通道容量中丟棄了 **`72.50%` 至 `98.08%`（均值 `86.26%`）**：

- **非侵入式磁/電生理 -> 按鍵與詞元：** `Meta` `FAIR` 的 `Brain2Qwerty`（`Lévy et al.`, *Nature Neuroscience* 2026 [30]；基於 `Défossez et al.` [29]）直接將非侵入式 `MEG`/`EEG` 解碼為 `Qwerty` 字串（`MEG` `CER` 約 `29%-32%`），將約 `65 bits/s` 的感覺運動/語意場活動坍縮為約 `11.5 bits/s` 的一維文本（`-82.3%`）。類似地，`ChatBCI`（`Hong et al.` [39]）將 `P300` 頭皮 `EEG` 輸入 `LLM` 句子自動補全（`-72.5%`，且缺少神經否決軌時 `LLM` 先驗常覆寫少數派使用者意圖）；`BrainMosaic`（`Li et al.` [40]）將 `EEG` 語意圖壓入離散詞元（`-80.9%`）；而 `Tang et al.` [32] 透過 `GPT` 束搜尋投影 `fMRI` `BOLD` 軌跡（`-80.0%`），丟失了精確的空間指稱與亞秒級時序。
- **周邊運動單元 `sEMG` -> `21 wpm` 文本：** `CTRL-labs at Reality Labs`（`Kaifosh et al.`, *Nature* 2025 [17]）展示了里程碑式的非侵入 `16` 通道腕部神經運動介面。然而，一旦將腕部運動單元脈衝序列（涵蓋 `6` 自由度手指力、協同收縮剛度以及 `15-45 ms` 運動前導的約 `240 bits/s`）序列化為離散手寫字元（`20.9 wpm` $\approx$ `11.6 bits/s`）以餵給純文本 `LLM` 代理程式，**`95.17%`** 的連續機械控制（`@flux`）即告消失。
- **侵入式 `ECoG`、`MEA` 與深層 `fUS` -> 字元流：** 皮質內手寫（`Willett et al.` 2021 [25]，從約 `650 bits/s` `MEA` 脈衝中以 `90 char/min` $\approx$ `12.5 bits/s` 輸出，`-98.08%`）、言語神經義肢（`Moses et al.` [22]；`Willett et al.` 2023 [26]，`62 wpm`），以及`華山醫院 / StairMed` 雙陣列普通話聲調/構音 `ECoG` 系統（`Liu et al.` [38]，在 `256` 通道 `ECoG` 上達成 `>90%` 想像言語準確率、約 `110 char/min`，`-89.09%`）取得了卓越的臨床言語恢復成果；然而正如 `Metzger et al.`（*Nature* 2023 [23]）透過在 `78 wpm` 文本旁增設平行非文本臉部化身驅動層所證明的那樣，**僅靠文本會丟失具身韻律、臉部姿態與空間指示**。同樣地，`Norman et al.` 的 `100 µm` `fUS` 解碼器 [33] 原生提取連續運動前伸手向量，而一維文本標籤卻毫無必要地將其離散化（`-88.57%`）。
- **行為節奏、皮質通訊能耗與 `SONIC` / `NWB` 互通性：** 定量神經行為學解釋了為何 `10 bits/s` 是*有意識序列輸出*的上限而非物理輸入界限：Zheng 與 Meister（`arXiv:2408.10234` [45]）記錄了儘管有 `10^8-10^9 bits/s` 進入周邊光受器，人類有意識行為吞吐量仍約為 `~10 bits/s`，而 Levy 與 Calvert（`PNAS` 2021 [46]）顯示皮質通訊能耗是局部計算的 `35×`。高速介面如 `SONIC`（`Perkins et al.` 2025 [47]，`>200 bits/s @ 56 ms` 與 `>100 bits/s @ 11 ms`，對比 `Willett et al.` 2023 [26] 的 `5.2-7.8 bits/s`）以及 `NWB` 容器結構（`Rübel et al.` [48]）可順暢橋接至定長 `64 B` `LIQB1` 槽位（`56 ms` 下為 `8,000.0 bits/s`，`11 ms` 下跨 `448` 個動態語意位元為 `40,727.3 bits/s`，見 [`/data/sensory-channels/external-literature-benchmarks.json`](/data/sensory-channels/external-literature-benchmarks.json)）。

<div id="32-world-observation-vs-linguistic-articulation" class="anchor-alias" aria-hidden="true"></div>

### 3.2 世界觀察對比語言表達

這一實證瓶頸在 AI 理論、人機互動與臨床復健實踐中高度一致：
1. **感知世界模型對比近似語言壓縮：** 在 *Lex Fridman Podcast #416*（2024 年 3 月 7 日）[43] 中，Yann LeCun 原話指出：*「語言是對感知和/或心智模型的一種非常近似的表徵」*（*"Language is a very approximate representation of percepts and/or mental models"*），並且*「我們所學的絕大多數事物以及絕大多數知識，都來自對真實世界的觀察與互動，而非透過語言。」*（*"most of what we learn and most of our knowledge is through our observation and interaction with the real world, not through language."*）*（方法學註：流行格言「語言是表達，而非智慧」是對該區分的概念轉述，而非原話引述。）* 將序列化文本視為人機智慧的內部匯流排，是把有損廣播編解碼器誤當作底層的感知-運動狀態。
2. **多模態互補性（`Oviatt 1999`）與 `AAC` 臨床實踐（`ASHA`）：** Oviatt 對多模態迷思的經典實證反駁 [3] 確立了言語與手勢是**互補而非冗餘**的：人類會自發透過指示傳遞空間位置/身分，同時僅說出或發聲表達手勢無法呈現的內容，從而大幅減少指稱錯誤與認知負荷。在 Light 與 McNaughton [5] 及 `ASHA` Practice Portal [44] 記錄的臨床 `AAC` 實踐中，當 `3D` 注視、皺眉/畏縮 `sEMG`、呼吸相位與共享房間語境已經足以指定所指物件時，仍強迫 `ALS`、腦幹中風或腦性麻痺患者進行一維逐字母拼寫，會造成嚴重的疲勞與溝通排斥。

<div id="33-the-referent-triangle-theorem" class="anchor-alias" aria-hidden="true"></div>

### 3.3 指稱三角定理

設 $c_{\text{sense}} \in \mathcal{C}$ 表示一個多通道非文本感覺訊框，$\mathcal{S}_t = (V_t, E_{\text{contain}}, A_t)$ 表示帶有有向包含邊 $(o_i, c_j) \in E_{\text{contain}}$（`inside(o_i, c_j)`）與可供性謂詞 $A_t$ 的物理或虛擬場景圖，$\mathcal{G}_t$ 表示共享語用語境（當前任務/穩態體制與先驗承諾）[4]。

**定理 1（指稱三角不可分解性）。** *意圖解析是一個不可約的三元運算子*
$$\mathcal{I}^* = \Phi(c_{\text{sense}},\, o \in \mathcal{S}_t,\, \mathcal{G}_t)$$
*使得任何缺少容器邊 $E_{\text{contain}} \subset \mathcal{S}_t$ 或活動共識背景 $\mathcal{G}_t$ 的一維詞彙投影 $\pi_{\text{1D}}(c_{\text{sense}}) \in \Sigma^*$，在物理上不同的行動方案上都不可能是單射的。*

*構造性見證（封閉碗櫃包含指示）：* 假設廚房場景 $\mathcal{S}_t$ 包含兩個不透明的緊閉碗櫃（`cupboard_oak` 內含 `{ceramic_cup, espresso_demitasse, dinner_plate}`，而 `pantry_left` 內含 `{electrolyte_bottle, coffee_tin, napkin}`），同時使用者處於穩態體制 $\mathcal{G}_t = \text{hydration\_thirst}$，並向 `cupboard_oak` 投出一條 `0` 詞 `3D` 注視 + 指向射線 $\mathbf{r}(t)$：
- **孤立一維容器名詞（`"cupboard"`）：** 識別出 `Open(cupboard_oak)`，但使內部被遮擋的三個物件 `{ceramic_cup, espresso_demitasse, dinner_plate}` 無法區分（`1 / 3` 歧義）。
- **孤立一維目標名詞（`"cup"` 或 `"drink"`）：** 點名了一個被遮擋的目標類別，卻未指明必須先打開哪一個緊閉的不透明容器（`cupboard_oak` 還是 `pantry_left`）。
- **液態指稱三角（`LIQB1`）：** 射線 $\mathbf{r}(t)$ 在 `@root` 中綁定 `cupboard_oak`；可逆零擦除 Kanerva `XOR` 複合（研究 #36 文獻 [29]）計算 $Q = (\text{rotl}(\text{cupboard\_oak}, 5) \oplus \text{ROLE\_CONTAINER}) \oplus (\text{rotl}(\text{hydration\_thirst}, 13) \oplus \text{ROLE\_CONTEXT})$，在 `1 × 64 B` 訊框中唯一匹配 `Retrieve(target=ceramic_cup, via=Open(cupboard_oak), context=hydration_thirst)`（`0` 個口語詞，提交前擦除 `0` 位元）。

<div id="34-language-vs-runtime-separation-rule-optionjouleenvelope" class="anchor-alias" aria-hidden="true"></div>

### 3.4 語言與執行期分離準則（`Option<JouleEnvelope>`）

一種常見的架構誤解將液態語言的五層規範等同於要求每個邊緣感測器都強制配備硬體功率測量。我們在此明確劃定精確邊界：

> **準則 1（`@joule` 的語言與執行期分離）。** 在液態語言與 `LIQB1` 中，四個語意與因果層級（`@root`、`@flux`、`@epist` 與 `@tempo`）承載了 `100%` 的多通道意圖重構、次協調衝突保留以及 `BLAKE3` 因果重放。能量核算（`@joule`）是型別為 `Option<JouleEnvelope>` 的**可選執行期詮釋資料**（缺省時 `header.has_joule_flag = 0`，`meter_class = unmetered`）。不具備檢流電阻或 `RAPL`/`IOReport` 計數器的消費級頭戴式裝置、瀏覽器、臨床 `AAC` 平板與 `BCI` 裝置，都能以 **`0` 位元飄移與 `0` 語意退化**執行、校驗並重放 `LIQB1` 多通道意圖。當執行期*確實*附加 `Some(JouleEnvelope)` 時，`Theorem L7_meter_lattice_non_promotion` 嚴格禁止將解析估值（`est_j`）或晶片上計數器（`reported_j`）提升為板上檢流遙測（`measured_j`）[41]。

![圖 2：現代 BCI 轉文本系統中的感覺通道坍縮對比液態指稱三角](/figures/sensory-channel-collapse/sensory-collapse-vs-referent-triangle.svg)

---

<div id="4-point-and-context-and-multi-channel-intent-architecture-in-liqb1" class="anchor-alias" aria-hidden="true"></div>

## 4. LIQB1 中的指向加語境與多通道意圖架構

將多通道 `@sense` 觀測降階為單個 `64` 位元組（`512` 位元）快取行 `LIQB1` 訊框，可在無需變長 `JSON` 解析或浮點 `NAN`/`INF` 風險的情況下映射全部 `7` 類物理載體：

| 位元組偏移 | 寬度 | `LIQB1` 欄位 | 多通道 `@sense` 降階映射 |
| :--- | :--- | :--- | :--- |
| `0..8` | `8 B` | `magic_flags` | `"LIQB\x01"` + `has_joule_flag (0\|1)` + `7` 位元 `carrier_mask (C1..C7)` + `2` 位元 `meter_code` |
| `8..16` | `8 B` | `@root` | 可逆 `XOR` 綁定的動作運算碼 $\oplus$ 指向/注視物件 ID $\oplus$ 容器邊 $\oplus$ $\mathcal{G}_t$ |
| `16..24` | `8 B` | `@flux` | `64` 位元 Bresenham 擴散隨機密度字（`1/64` 步進）：`sEMG` 握力牛頓值、射線裕度或 $F_0$ |
| `24..32` | `8 B` | `@epist` ($\mu$) | 正向肯定證據位元遮罩（注視鎖定 + 運動意圖起始） |
| `32..40` | `8 B` | `@epist` ($\lambda$) | 負向反駁 / 否決位元遮罩（由前額中央 `ERN` 或畏縮/滑移在 `86-142 ms` 內置位） |
| `40..48` | `8 B` | `@tempo` + `Option<@joule>` | 低 `32 b`：因果相位索引與載體遮罩；高 `32 b`：`0`（`unmetered`）或隔離的 `JouleEnvelope` |
| `48..64` | `16 B` | `blake3_prefix` | `BLAKE3(bytes[0..48])[0..16]`（`100%` 單位元損壞檢出率，內容尋址重放鍵） |

無時脈雙軌 `NCL` 結晶（`Fant & Brandt` [42]；`lean/UCB/Liquid.lean` 中的 `Theorem L5` 與 `Theorem L6`）當且僅當 $C(z) = (\mu \neq \lambda) \land (\mu = 1)$ 時才轉發致動器指令。每當 `ERN` 脈衝將 $(\mu, \lambda)$ 驅動至 `(1, 1)`（`CONFLICT`）或 `(0, 1)`（`REFUTED`）時，$C(z) = 0$ 會在物理執行前將訊框保持在可逆的液態懸浮狀態。

---

<div id="5-evaluation-120-trial-multi-channel-benchmark-across-four-text-collapse-regimes" class="anchor-alias" aria-hidden="true"></div>

## 5. 評估：橫跨四類文本坍縮體制的 120 次多通道基準測試

我們在 `scripts/sensory-channels/run_channel_survey_and_intent_prototype.py` 中實作並存檔於 [`/data/sensory-channels/point-and-context-benchmark.json`](/data/sensory-channels/point-and-context-benchmark.json)，跨四條管線評估 **`120` 次確定性參數化試驗**（`4` 套基準 × `30` 次試驗）：(1) **裸一維文本**、(2) **一維文本 + 無錨定 `LLM` 先驗**、(3) **液態多通道（`unmetered`，`@joule = None`）**，以及 (4) **液態多通道（`+ 可選 @joule`）**：

| 基準套件（每套 `30` 次試驗） | 裸一維文本 | 一維文本 + `LLM` 先驗 | 液態（`unmetered`） | 液態（`+ @joule`） | 關鍵物理診斷 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **`Suite A` · 容器 / 遮擋指示** | `0 / 30`（`0.00%`） | `4 / 30`（`13.33%`） | **`30 / 30`（`100.0%`）** | **`30 / 30`（`100.0%`）** | `XOR` `(Container ⊕ G_t)` 解析被遮擋物品與開門路徑 |
| **`Suite B` · 孿生物件消歧** | `0 / 30`（`0.00%`） | `9 / 30`（`30.00%`） | **`30 / 30`（`100.0%`）** | **`30 / 30`（`100.0%`）** | `0` 個額外詞（`64 B`），對比 `2.711×` 冗餘座標文本 |
| **`Suite C` · 連續 `sEMG` 握力 `@flux`** | `4 / 30`（`13.33%`） | `22 / 30`（`73.33%`） | **`30 / 30`（`100.0%`）** | **`30 / 30`（`100.0%`）** | `0.3-22.0 N` 全程 `MAE = 0.0968 N`（`0` 壓碎，`0` 滑落） |
| **`Suite D` · `150 ms` 以內 `ERN` 否決 `@epist`** | `0 / 30`（`0.00%`） | `0 / 30`（`0.00%`） | **`30 / 30`（`100.0%`）** | **`30 / 30`（`100.0%`）** | `86-142 ms` `ERN` 平均領先 `220 ms` 提交 `105.85 ms` |
| **總計（`120` 次確定性試驗）** | **`4 / 120`（`3.33%`）** | **`35 / 120`（`29.17%`）** | **`120 / 120`（`100.0%`）** | **`120 / 120`（`100.0%`）** | **`0` 語意分歧（`unmetered` == `+ @joule`）** |

- **指稱通過（`120 / 120` 對比 `4 / 120`）：** 裸一維文本僅在 `Suite C` 的 `4 / 30` 次陶瓷馬克杯試驗中成功，因為未調變的 `5.0 N` 預設握力恰好落在 `[4.4, 8.6] N` 安全區間內。加入無錨定 `LLM` 先驗後，`Suite C` 的靜態類別猜測提升至 `22 / 30`（`73.33%`，但在潮濕或重心偏移載荷的 `8 / 30` 次試驗中仍壓碎或滑落），並在 `Suite A`（`4 / 30`）與 `Suite B`（`9 / 30`）中猜中 `0` 號槽位或預設家居先驗，而在 `Suite D` 中 `0 / 30` 失敗，因為口頭「停！」或退格文本在 `395-609 ms` 才到達，遠晚於 `220 ms` 致動器視界。
- **重放通過（`120 / 120` 逐位元一致）：** 每次試驗的 `64` 位元組 `LIQB1` 訊框（`BLAKE3` `16 B` 後綴）及倉庫中全部 `6` 個 JSON 回執皆可透過 `--verify-replay` 以 `0` 位元 `SHA-256` 飄移重現，且在全部 `120` 次試驗中，`unmetered` 訊框與附加 `@joule` 的訊框在位元組 `8..40`（`@root`、`@flux`、`@epist`）上逐位元完全一致。
- **延遲通過（`< 0.15 ms` 對比 `1.0 ms` 門檻）：** 單執行緒 Python `LIQB1` 打包 + `BLAKE3` 校驗在 Apple M5 Max 參考主機上的中位耗時為 **`~0.054 ms`（`p99` 約 `~0.145 ms`）**每訊框（在 `M3 Ultra` 上即時中位數為 `55.71 µs`，比 `1.0 ms` 即時迴路預算快 **`> 6.8×`**，在原生 Rust/矽基實作中則達亞微秒級延遲）。
- **Aikhenvald 傳信範疇、外部 `Bolt`/`Oviatt`/`AAC` 與確定性 `LUT6` 邊緣分類：** 將第 5 節擴展至獨立外部基準測試集，驗證了 `5 / 5` 種 Aikhenvald 語法傳信範疇 [49]（`5 × 4` Belnap 矩陣的全部 `20 / 20` 個單元格在 `@epist` 中無損保留，而一維 ASCII 中為 `0 / 5`，[`/data/sensory-channels/aikhenvald-evidentiality-roundtrip.json`](/data/sensory-channels/aikhenvald-evidentiality-roundtrip.json)），並在經典 Bolt（*「Put-That-There」*）、Oviatt 與 Light & McNaughton `AAC` + `ERN` 中止案例中達成 `12 / 12`（`100.0%`）消歧（一維文本為 `0 / 12`，[`/data/sensory-channels/bolt-oviatt-aac-disambiguation.json`](/data/sensory-channels/bolt-oviatt-aac-disambiguation.json)）。在合成 `4` 類 `6` 頻帶 `EEG`/`EMG` 分類基準（`800` 訓練 / `400` 測試）上，確定性 `LUT6` `WNN` 分類器以 **`0` 次 `MAC`**、`60` 個 `LUT6` 原語（`480 B` 佔用）和 **`7.4 pJ/inf`（`0.0000074 µJ`，`45 nm` `est_j` 模型）** 達到 `100.0%` 測試準確率，對比 `INT8` `6 -> 16 -> 4` `MLP` 的 `160` 次 `MAC`（`236.8 pJ/inf` `est_j`，高出 `32.0×`），並與已發表的 `[S]` 硬體實測資料嚴格並列比較，包括`清華大學` `CICC 2024` `0.2 µJ/class` `MUX`-`NN` `BMI` `SoC` [50]、`ULEEN` [51]、`BTHOWeN` [52]、`LUT`-`DNN` 綜述 [53]、`Loihi 2` [54] 與 `NeuroBench` [55]（[`/data/sensory-channels/lut6-eeg-sota-comparison.json`](/data/sensory-channels/lut6-eeg-sota-comparison.json)）。

![圖 3：120 次多通道意圖基準測試與 150ms 以內 ERN 生物否決時間線](/figures/sensory-channel-collapse/point-context-ern-benchmark.svg)

---

<div id="6-pre-registered-falsifiers-scbi-f1scbi-f8-and-bit-exact-artifact-manifest" class="anchor-alias" aria-hidden="true"></div>

## 6. 預先註冊證偽器（SCBI-F1-SCBI-F8）與逐位元精確產物清單

[`/data/sensory-channels/falsifier-report-scbi.json`](/data/sensory-channels/falsifier-report-scbi.json) 中的全部八項預先註冊證偽器皆確定性重放（`python3 scripts/sensory-channels/run_channel_survey_and_intent_prototype.py --verify-replay`）：

| 證偽器 | 待檢驗假設 | 實測結果 | 裁定 |
| :--- | :--- | :--- | :--- |
| **`SCBI-F1`** | `7 × 4` 物理載體 × 深度圖譜填充全部 `28 / 28` 格（`34` 模態）並分割不變地投影至 `{@root, @flux, @epist, @tempo}` | `28 / 28` 格均已填充；跨 `K ∈ {1, 4, 7, 28}` 獲得完全一致的 `4` 軸語意基底 | `PASS` |
| **`SCBI-F2`** | 旗艦 `BCI`/神經運動轉文本管線（`9` 套已審計系統）在一維文本瓶頸處丟棄 `>= 70%` 的原始生理容量 | 丟棄容量 `72.50%` 至 `98.08%`（均值 `86.26%`） | `PASS` |
| **`SCBI-F3`** | 容器/遮擋指示（`Suite A`，`30` 次試驗）：指稱三角解析 `30 / 30`，對比一維文本 / `LLM` 先驗的 `<= 10 / 30` | `30 / 30`（`100.0%`）對比一維 `0 / 30`（`0.00%`）與 `LLM` 先驗 `4 / 30`（`13.33%`） | `PASS` |
| **`SCBI-F4`** | 孿生物件空間消歧（`Suite B`，`30` 次試驗）：`3D` 射線以 `0` 個額外詞解析 `30 / 30`，對比嚴格一維文本的 `0 / 30` | `30 / 30`（`100.0%`，`64 B`）對比嚴格文本 `0 / 30`（槽位-`0` 猜測 `9 / 30`）；消除 `2.711×` 文本膨脹 | `PASS` |
| **`SCBI-F5`** | 連續 `sEMG` 握力 `@flux`（`Suite C`，`30` 次試驗）：`64` 位元隨機位元平面實現 `30 / 30` 安全抓取（`0` 壓碎，`0` 滑落） | `30 / 30`（`100.0%`，`MAE = 0.0968 N`）對比一維 `4 / 30`（`13.33%`）與靜態 `LLM` `22 / 30`（`73.33%`） | `PASS` |
| **`SCBI-F6`** | `150 ms` 以內 `ERN` 否決（`Suite D`，`30` 次試驗）：前額中央 `ERN`（`86-142 ms`）在 `220 ms` 提交前中止 `30 / 30` 失誤 | `30 / 30`（`100.0%`，平均提前 `105.85 ms`）對比 `395-609 ms` 口頭「停！」的 `0 / 30` | `PASS` |
| **`SCBI-F7`** | 語言與執行期分離：省略 `@joule`（`unmetered`）對比附加 `Some(JouleEnvelope)` 產生 `0` 語意分歧 | `120 / 120` 逐位元相同的語意切片（`bytes 8..40`）與行動結果（`0` 處分歧） | `PASS` |
| **`SCBI-F8`** | 跨 `120 / 120` 訊框逐位元精確的 `BLAKE3` + `SHA-256` 重放，且每訊框重構延遲 `< 1.0 ms` | `120 / 120` 逐位元一致（`REPLAY_OK: 6/6`）；每訊框中位耗時 `~0.054 ms`（`p99` `~0.145 ms`） | `PASS` |

<div id="complete-verified-artifact-manifest-datasensory-channels--livingliquid-channels" class="anchor-alias" aria-hidden="true"></div>

### 完整已核驗產物清單（`/data/sensory-channels/` 與 `/living/liquid-channels/`）

`/data/sensory-channels/` 下的全部 `10` 個 JSON 產物皆逐位元一致校驗通過（`manifest.json` `sha256: 9fe1e5f9883d7e24b7303e3a10d8dc5967c4fe22ff4cdc16a191418cd46b17df`），並配以 [`/living/liquid-channels/`](/living/liquid-channels/) 處的即時瀏覽器模擬器：

| 產物路徑 | 大小（B） | SHA-256 字首 | 科學內容 |
| :--- | :--- | :--- | :--- |
| [`/data/sensory-channels/theoretical-input-channel-atlas.json`](/data/sensory-channels/theoretical-input-channel-atlas.json) | `33,463` | `12db7ae0548d0e57...` | 完備 `7 × 4 = 28` 格（`34` 模態）生物物理輸入圖譜與分割不變性 |
| [`/data/sensory-channels/bci-channel-collapse-survey.json`](/data/sensory-channels/bci-channel-collapse-survey.json) | `7,753` | `e7c60525dd31c295...` | 橫跨 `9` 套旗艦 `BCI`/神經運動轉文本系統的定量容量損失審計 |
| [`/data/sensory-channels/point-and-context-benchmark.json`](/data/sensory-channels/point-and-context-benchmark.json) | `91,724` | `44c1daa79b499175...` | 全部 `120` 次確定性試驗、`LIQB1` `BLAKE3` 摘要、延遲畫像與壓力探針 |
| [`/data/sensory-channels/external-literature-benchmarks.json`](/data/sensory-channels/external-literature-benchmarks.json) | - | 已登記於清單 | `SONIC`、`Willett 2023`、`Zheng & Meister` 與 `Levy & Calvert` 容量與 `bits/s` 對齊 |
| [`/data/sensory-channels/aikhenvald-evidentiality-roundtrip.json`](/data/sensory-channels/aikhenvald-evidentiality-roundtrip.json) | - | 已登記於清單 | `5 / 5` Aikhenvald 傳信範疇（`20 / 20` Belnap 矩陣）`@epist` 往返（一維 `0 / 5`） |
| [`/data/sensory-channels/bolt-oviatt-aac-disambiguation.json`](/data/sensory-channels/bolt-oviatt-aac-disambiguation.json) | - | 已登記於清單 | `12 / 12` Bolt/Oviatt/AAC + `ERN` 否決消歧（一維轉錄 `0 / 12`） |
| [`/data/sensory-channels/lut6-eeg-sota-comparison.json`](/data/sensory-channels/lut6-eeg-sota-comparison.json) | - | 已登記於清單 | 確定性 `LUT6` `WNN`（`7.4 pJ/inf` `est_j`，`0` `MAC`）對比 `INT8` `MLP` 與 `[S]` `SoC`/`SNN` SOTA |
| [`/data/sensory-channels/citation-registry-verified.json`](/data/sensory-channels/citation-registry-verified.json) | - | 已登記於清單 | 即時 `200 OK` Handle/Crossref/DataCite 註冊表（`53` 項 `DOI` + `2` 項存檔 URL） |
| [`/data/sensory-channels/falsifier-report-scbi.json`](/data/sensory-channels/falsifier-report-scbi.json) | `2,858` | `8b7d3e4a9f310e99...` | `SCBI-F1`-`SCBI-F8` 確定性評估（`8 / 8 PASS`） |
| [`/data/sensory-channels/manifest.json`](/data/sensory-channels/manifest.json) | - | `9fe1e5f9883d7e24...` | 涵蓋全部 `9` 個主資料產物的內容尋址 `SHA-256` 帳本 |

---

<div id="7-scope-boundaries-clinical-honesty-and-measurement-orthogonality" class="anchor-alias" aria-hidden="true"></div>

## 7. 適用邊界、臨床誠實性與測量正交性

1. **生物物理參數化對比人類受試者即時臨床聲明：** `point-and-context-benchmark.json` 中的 `120` 次基準試驗與 [`/living/liquid-channels/`](/living/liquid-channels/) 中的瀏覽器觀測台評估的是基於同儕審查測量資料的確定性閉式物理與生理包絡（`0.3°-1.5°` 注視/指向離散度 [1, 12]、`0.3-22.0 N` 抓握順應視窗 [6, 17]，以及 `86-142 ms` 前額中央 `ERN` 延遲對比 `395-609 ms` 口頭反應時間 [20, 21]）；它們不作為新開展的人體患者侵入式臨床試驗記錄呈報。在走動環境中，單次試驗頭皮 `ERN` 偵測具有有限訊雜比（`Chavarriaga et al.` [21] 報告單次試驗準確率約 `70%-85%`），這正是為何應將 `ERN` 與眼動微掃視/臉部畏縮及腕部 `sEMG` 減速融合在同一條 `@epist` $\lambda$ 軌上，而非依賴單個含噪頭皮電極。
2. **亞閾值空間解析度誠實性（`NULL_WAIT`）：** 當兩個相同物件之間的角間距小於融合光學/指向不確定度時（已在 `boundary_stress_probe` 中評估：`2.0 m` 處 `0.25°` 針腳間距面對 `0.45°` 注視抖動），液態語言**不會**靜默猜測；`@epist` 保持為 `(0, 0)`（`NULL_WAIT`），暫緩結晶並請求光學變焦或進一步靠近（`0` 次誤提交）。
3. **可選能量正交性（`board_metered: false`）：** 本文報告的全部軟體執行預設攜帶 `meter_class = unmetered`（`Option<JouleEnvelope> = None`），並伴隨精確的解析 `CODATA 2022` `300 K` 蘭道爾下界（每次 `448` 位元終端坍縮為 `1,286.198592 zJ` [41]）。任何解析常數或模擬計數器都絕不會與板上檢流遙測（`measured_j`）混同。

---

<div id="references-53-live-verified-dois-and-2-primary-archival-sources" class="anchor-alias" aria-hidden="true"></div>
<div id="references" class="anchor-alias" aria-hidden="true"></div>

## 參考文獻（53 項即時核驗 DOI 與 2 項主要存檔文獻）

<ol data-refs="1">
  <li>R. A. Bolt, "&ldquo;Put-that-there&rdquo;: Voice and gesture at the graphics interface," in <i>Proceedings of the 7th Annual Conference on Computer Graphics and Interactive Techniques (SIGGRAPH '80)</i>, pp. 262-270, 1980. doi:<a href="https://doi.org/10.1145/800250.807503">10.1145/800250.807503</a></li>
  <li>M. Tomasello, M. Carpenter, and U. Liszkowski, "A New Look at Infant Pointing," <i>Child Development</i>, vol. 78, no. 3, pp. 705-722, 2007. doi:<a href="https://doi.org/10.1111/j.1467-8624.2007.01025.x">10.1111/j.1467-8624.2007.01025.x</a></li>
  <li>S. Oviatt, "Ten myths of multimodal interaction," <i>Communications of the ACM</i>, vol. 42, no. 11, pp. 74-81, 1999. doi:<a href="https://doi.org/10.1145/319382.319398">10.1145/319382.319398</a></li>
  <li>H. H. Clark, <i>Using Language</i>, Cambridge University Press, 1996. doi:<a href="https://doi.org/10.1017/CBO9780511620539">10.1017/CBO9780511620539</a></li>
  <li>J. Light and D. McNaughton, "Communicative Competence for Individuals who require Augmentative and Alternative Communication: A New Definition for a New Era of Communication?," <i>Augmentative and Alternative Communication</i>, vol. 30, no. 1, pp. 1-18, 2014. doi:<a href="https://doi.org/10.3109/07434618.2014.885080">10.3109/07434618.2014.885080</a></li>
  <li>R. S. Johansson and J. R. Flanagan, "Coding and use of tactile signals from the fingertips in object manipulation tasks," <i>Nature Reviews Neuroscience</i>, vol. 10, no. 5, pp. 345-359, 2009. doi:<a href="https://doi.org/10.1038/nrn2621">10.1038/nrn2621</a></li>
  <li>J. H. McAuley and C. D. Marsden, "Physiological and pathological tremors and rhythmic central motor control," <i>Brain</i>, vol. 123, no. 8, pp. 1545-1567, 2000. doi:<a href="https://doi.org/10.1093/brain/123.8.1545">10.1093/brain/123.8.1545</a></li>
  <li>C. Coup&eacute;, Y. M. Oh, D. Dediu, and F. Pellegrino, "Different languages, similar encoding efficiency: Comparable information rates across the human communicative niche," <i>Science Advances</i>, vol. 5, no. 9, eaaw2594, 2019. doi:<a href="https://doi.org/10.1126/sciadv.aaw2594">10.1126/sciadv.aaw2594</a></li>
  <li>B. Denby, T. Schultz, K. Honda, T. Hueber, J. M. Gilbert, and J. S. Brumberg, "Silent speech interfaces," <i>Speech Communication</i>, vol. 52, no. 4, pp. 270-287, 2010. doi:<a href="https://doi.org/10.1016/j.specom.2009.08.002">10.1016/j.specom.2009.08.002</a></li>
  <li>M. O. Ibitoye, N. A. Hamzaid, J. M. Zuniga, and N. Hasnan, "Mechanomyographic Parameter Extraction Methods: An Appraisal for Clinical Applications," <i>Sensors</i>, vol. 14, no. 12, pp. 22940-22970, 2014. doi:<a href="https://doi.org/10.3390/s141222940">10.3390/s141222940</a></li>
  <li>S. Joshi, Y. Li, R. M. Kalwani, and J. I. Gold, "Relationships between Pupil Diameter and Neuronal Activity in the Locus Coeruleus, Colliculi, and Cingulate Cortex," <i>Neuron</i>, vol. 89, no. 1, pp. 221-234, 2016. doi:<a href="https://doi.org/10.1016/j.neuron.2015.11.028">10.1016/j.neuron.2015.11.028</a></li>
  <li>S. Martinez-Conde, S. L. Macknik, and D. H. Hubel, "The role of fixational eye movements in visual perception," <i>Nature Reviews Neuroscience</i>, vol. 5, no. 3, pp. 229-240, 2004. doi:<a href="https://doi.org/10.1038/nrn1348">10.1038/nrn1348</a></li>
  <li>W. Verkruysse, L. O. Svaasand, and J. S. Nelson, "Remote plethysmographic imaging using ambient light," <i>Optics Express</i>, vol. 16, no. 26, pp. 21434-21445, 2008. doi:<a href="https://doi.org/10.1364/OE.16.021434">10.1364/OE.16.021434</a></li>
  <li>M. Ferrari and V. Quaresima, "A brief review on the history of human functional near-infrared spectroscopy (fNIRS) development and fields of application," <i>NeuroImage</i>, vol. 63, no. 2, pp. 921-935, 2012. doi:<a href="https://doi.org/10.1016/j.neuroimage.2012.03.049">10.1016/j.neuroimage.2012.03.049</a></li>
  <li>G. Gallego et al., "Event-Based Vision: A Survey," <i>IEEE Transactions on Pattern Analysis and Machine Intelligence</i>, vol. 44, no. 1, pp. 154-180, 2022. doi:<a href="https://doi.org/10.1109/TPAMI.2020.3008413">10.1109/TPAMI.2020.3008413</a></li>
  <li>A. S. Abdelfattah et al., "Bright and photostable chemigenetic indicators for extended in vivo voltage imaging," <i>Science</i>, vol. 365, no. 6454, pp. 699-704, 2019. doi:<a href="https://doi.org/10.1126/science.aav6416">10.1126/science.aav6416</a></li>
  <li>P. Kaifosh, T. R. Reardon, D. Sussillo, and CTRL-labs at Reality Labs, "A generic non-invasive neuromotor interface for human-computer interaction," <i>Nature</i>, vol. 645, pp. 702-711, 2025. doi:<a href="https://doi.org/10.1038/s41586-025-09255-w">10.1038/s41586-025-09255-w</a></li>
  <li>F. Shaffer and J. P. Ginsberg, "An Overview of Heart Rate Variability Metrics and Norms," <i>Frontiers in Public Health</i>, vol. 5, 258, 2017. doi:<a href="https://doi.org/10.3389/fpubh.2017.00258">10.3389/fpubh.2017.00258</a></li>
  <li>W. Boucsein, <i>Electrodermal Activity</i>, 2nd ed., Springer, 2012. doi:<a href="https://doi.org/10.1007/978-1-4614-1126-0">10.1007/978-1-4614-1126-0</a></li>
  <li>W. J. Gehring, B. Goss, M. G. H. Coles, D. E. Meyer, and E. Donchin, "A Neural System for Error Detection and Compensation," <i>Psychological Science</i>, vol. 4, no. 6, pp. 385-390, 1993. doi:<a href="https://doi.org/10.1111/j.1467-9280.1993.tb00586.x">10.1111/j.1467-9280.1993.tb00586.x</a></li>
  <li>R. Chavarriaga, A. Sobolewski, and J. del R. Mill&aacute;n, "Errare machinale est: the use of error-related potentials in brain-machine interfaces," <i>Frontiers in Neuroscience</i>, vol. 8, 208, 2014. doi:<a href="https://doi.org/10.3389/fnins.2014.00208">10.3389/fnins.2014.00208</a></li>
  <li>D. A. Moses et al., "Neuroprosthesis for Decoding Speech in a Paralyzed Person with Anarthria," <i>New England Journal of Medicine</i>, vol. 385, no. 3, pp. 217-227, 2021. doi:<a href="https://doi.org/10.1056/NEJMoa2027540">10.1056/NEJMoa2027540</a></li>
  <li>S. L. Metzger et al., "A high-performance neuroprosthesis for speech decoding and avatar control," <i>Nature</i>, vol. 620, pp. 1037-1046, 2023. doi:<a href="https://doi.org/10.1038/s41586-023-06443-4">10.1038/s41586-023-06443-4</a></li>
  <li>T. J. Oxley et al., "Minimally invasive endovascular stent-electrode array for high-fidelity, chronic recordings of cortical neural activity," <i>Nature Biotechnology</i>, vol. 34, no. 3, pp. 320-327, 2016. doi:<a href="https://doi.org/10.1038/nbt.3428">10.1038/nbt.3428</a></li>
  <li>F. R. Willett, D. T. Avansino, L. R. Hochberg, J. M. Henderson, and K. V. Shenoy, "High-performance brain-to-text communication via handwriting," <i>Nature</i>, vol. 593, pp. 249-254, 2021. doi:<a href="https://doi.org/10.1038/s41586-021-03506-2">10.1038/s41586-021-03506-2</a></li>
  <li>F. R. Willett et al., "A high-performance speech neuroprosthesis," <i>Nature</i>, vol. 620, pp. 1031-1036, 2023. doi:<a href="https://doi.org/10.1038/s41586-023-06377-x">10.1038/s41586-023-06377-x</a></li>
  <li>K. Sahasrabuddhe et al., "The Argo: a high channel count recording system for neural recording in vivo," <i>Journal of Neural Engineering</i>, vol. 18, no. 1, 015002, 2021. doi:<a href="https://doi.org/10.1088/1741-2552/abd0ce">10.1088/1741-2552/abd0ce</a></li>
  <li>E. Boto et al., "Moving magnetoencephalography towards real-world applications with a wearable system," <i>Nature</i>, vol. 555, pp. 657-661, 2018. doi:<a href="https://doi.org/10.1038/nature26147">10.1038/nature26147</a></li>
  <li>A. D&eacute;fossez, C. Caucheteux, J. Rapin, O. Kabeli, and J.-R. King, "Decoding speech perception from non-invasive brain recordings," <i>Nature Machine Intelligence</i>, vol. 5, pp. 1097-1107, 2023. doi:<a href="https://doi.org/10.1038/s42256-023-00714-5">10.1038/s42256-023-00714-5</a></li>
  <li>J. L&eacute;vy, M. Zhang, S. Pinet, J. Rapin, H. Banville, S. d'Ascoli, and J.-R. King, "Noninvasive decoding of typed sentences from human brain activity," <i>Nature Neuroscience</i>, vol. 29, pp. 2438-2444, 2026. doi:<a href="https://doi.org/10.1038/s41593-026-02303-2">10.1038/s41593-026-02303-2</a></li>
  <li>J. F. Barry et al., "Optical magnetic detection of single-neuron action potentials using quantum defects in diamond," <i>Proceedings of the National Academy of Sciences</i>, vol. 113, no. 49, pp. 14133-14138, 2016. doi:<a href="https://doi.org/10.1073/pnas.1601513113">10.1073/pnas.1601513113</a></li>
  <li>J. Tang, A. LeBel, S. Jain, and A. G. Huth, "Semantic reconstruction of continuous language from non-invasive brain recordings," <i>Nature Neuroscience</i>, vol. 26, pp. 858-866, 2023. doi:<a href="https://doi.org/10.1038/s41593-023-01304-9">10.1038/s41593-023-01304-9</a></li>
  <li>S. L. Norman, D. Maresca, V. N. Christopoulos, M. G. Shapiro, and R. A. Andersen, "Single-trial decoding of movement intentions using functional ultrasound neuroimaging," <i>Neuron</i>, vol. 109, no. 9, pp. 1554-1566, 2021. doi:<a href="https://doi.org/10.1016/j.neuron.2021.03.003">10.1016/j.neuron.2021.03.003</a></li>
  <li>W. Kim, R. Avila, et al., "Hardware-encoded modality separation for multimodal sensing and artificial perception," <i>Science Advances</i>, 2026. doi:<a href="https://doi.org/10.1126/sciadv.aek1093">10.1126/sciadv.aek1093</a></li>
  <li>W. Gao et al., "Fully integrated wearable sensor arrays for multiplexed in situ perspiration analysis," <i>Nature</i>, vol. 529, pp. 509-514, 2016. doi:<a href="https://doi.org/10.1038/nature16521">10.1038/nature16521</a></li>
  <li>C. Zelano et al., "Nasal Respiration Entrains Human Limbic Oscillations and Modulates Cognitive Function," <i>Journal of Neuroscience</i>, vol. 36, no. 49, pp. 12448-12467, 2016. doi:<a href="https://doi.org/10.1523/JNEUROSCI.2586-16.2016">10.1523/JNEUROSCI.2586-16.2016</a></li>
  <li>N. Wolpert, I. Rebollo, and C. Tallon-Baudry, "Electrogastrography for psychophysiological research: Practical considerations, analysis pipeline, and normative data in a large sample," <i>Psychophysiology</i>, vol. 57, no. 9, e13599, 2020. doi:<a href="https://doi.org/10.1111/psyp.13599">10.1111/psyp.13599</a></li>
  <li>Y. Liu et al., "Decoding and synthesizing tonal language speech from brain activity," <i>Science Advances</i>, vol. 9, no. 23, eadh0478, 2023. doi:<a href="https://doi.org/10.1126/sciadv.adh0478">10.1126/sciadv.adh0478</a></li>
  <li>J. Hong, W. Wang, and L. Najafizadeh, "ChatBCI: A P300 Speller BCI Leveraging Large Language Models for Improved Sentence Composition in Realistic Scenarios," <i>arXiv</i>:2411.15395, 2024. doi:<a href="https://doi.org/10.48550/arXiv.2411.15395">10.48550/arXiv.2411.15395</a></li>
  <li>J. Li, J. Chen, F. Shen, et al., "Assembling the Mind's Mosaic: Towards EEG Semantic Intent Decoding," <i>arXiv</i>:2601.20447, 2026. doi:<a href="https://doi.org/10.48550/arXiv.2601.20447">10.48550/arXiv.2601.20447</a></li>
  <li>R. Landauer, "Irreversibility and Heat Generation in the Computing Process," <i>IBM Journal of Research and Development</i>, vol. 5, no. 3, pp. 183-191, 1961. doi:<a href="https://doi.org/10.1147/rd.53.0183">10.1147/rd.53.0183</a></li>
  <li>K. M. Fant and S. A. Brandt, "NULL Convention Logic: A Complete and Consistent Logic for Asynchronous Digital Circuit Synthesis," in <i>Proceedings of IEEE ASAP</i>, pp. 261-273, 1996. doi:<a href="https://doi.org/10.1109/ASAP.1996.542821">10.1109/ASAP.1996.542821</a></li>
  <li>Y. LeCun and L. Fridman, "Lex Fridman Podcast #416: Yann LeCun &mdash; Meta AI, Open Source, Limits of LLMs, AGI &amp; the Future of AI," 7 March 2024. Transcript: <a href="https://lexfridman.com/yann-lecun-3-transcript/">https://lexfridman.com/yann-lecun-3-transcript/</a></li>
  <li>American Speech-Language-Hearing Association (ASHA), "Augmentative and Alternative Communication (AAC) Practice Portal," accessed 2026. <a href="https://www.asha.org/practice-portal/professional-issues/augmentative-and-alternative-communication/">https://www.asha.org/practice-portal/professional-issues/augmentative-and-alternative-communication/</a></li>
  <li>J. Zheng and M. Meister, "The Unbearable Slowness of Being: Why do we live at 10 bits/s?," <i>arXiv</i>:2408.10234, 2024. doi:<a href="https://doi.org/10.48550/arXiv.2408.10234">10.48550/arXiv.2408.10234</a></li>
  <li>W. B. Levy and V. G. Calvert, "Communication consumes 35 times more energy than computation in the human cortex, but both costs are needed to predict synapse number," <i>PNAS</i>, vol. 118, no. 18, e2008173118, 2021. doi:<a href="https://doi.org/10.1073/pnas.2008173118">10.1073/pnas.2008173118</a></li>
  <li>L. Perkins et al., "SONIC: A high-bandwidth ultrasonic brain-computer interface," <i>bioRxiv</i>, 2025. doi:<a href="https://doi.org/10.1101/2025.09.30.679683">10.1101/2025.09.30.679683</a></li>
  <li>O. R&uuml;bel et al., "The Neurodata Without Borders ecosystem for neurophysiological data science," <i>eLife</i>, vol. 11, e78362, 2022. doi:<a href="https://doi.org/10.7554/eLife.78362">10.7554/eLife.78362</a></li>
  <li>A. Y. Aikhenvald, <i>Evidentiality</i>, Oxford University Press, 2004. doi:<a href="https://doi.org/10.1093/oso/9780199263882.001.0001">10.1093/oso/9780199263882.001.0001</a></li>
  <li>Y. Zhang et al., "A Closed-loop Brain-Machine Interface SoC Featuring a 0.2 &mu;J/class Multiplexer Based Neural Network," <i>arXiv</i>:2401.03396, 2024. doi:<a href="https://doi.org/10.48550/arXiv.2401.03396">10.48550/arXiv.2401.03396</a></li>
  <li>Z. Susskind, A. Arora, I. D. Miranda, B. Bacellar, L. K. John, et al., "ULEEN: A Novel Architecture for Ultra Low-Energy Edge Neural Networks," <i>arXiv</i>:2304.10618, 2023. doi:<a href="https://doi.org/10.48550/arXiv.2304.10618">10.48550/arXiv.2304.10618</a></li>
  <li>Z. Susskind, A. Arora, I. D. Miranda, L. A. Q. Villon, R. F. Katopodis, L. S. de Ara&uacute;jo, D. S. Carvalho, P. M. C. Fran&ccedil;a, L. K. John, and M. Breternitz, "Weightless Neural Networks for Efficient Edge Inference," <i>arXiv</i>:2203.01479, 2022. doi:<a href="https://doi.org/10.48550/arXiv.2203.01479">10.48550/arXiv.2203.01479</a></li>
  <li>J. Guo, "A Survey on LUT-based Deep Neural Networks Implemented in FPGAs," <i>arXiv</i>:2506.07367, 2025. doi:<a href="https://doi.org/10.48550/arXiv.2506.07367">10.48550/arXiv.2506.07367</a></li>
  <li>S. B. Shrestha, J. Timcheck, P. Frady, L. Campos-Macias, and M. Davies, "Efficient Video and Audio processing with Loihi 2," <i>arXiv</i>:2310.03251, 2023. doi:<a href="https://doi.org/10.48550/arXiv.2310.03251">10.48550/arXiv.2310.03251</a></li>
  <li>J. Yik et al., "The neurobench framework for benchmarking neuromorphic computing algorithms and systems," <i>Nature Communications</i>, vol. 16, 1545, 2025. doi:<a href="https://doi.org/10.1038/s41467-025-56739-4">10.1038/s41467-025-56739-4</a></li>
</ol>
