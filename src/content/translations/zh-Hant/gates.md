---
title: "計量提交門：智慧體系統的能量至正確完成度量"
deck: "一種僅在檢查透過後才允許智慧體行動的門控機制、一種優先嚐試最低成本方法的級聯策略，以及兩者的能量測量結果，並按各自獲取方式加以標註。"
lang: "zh-Hant"
source: "gates"
complete: true
---

<div id="notational-intelligence-as-commit-law" class="anchor-alias" aria-hidden="true"></div>
<div id="metered-commit-gates-energy-to-correct-completion-for-agentic-systems" class="anchor-alias" aria-hidden="true"></div>

*修訂版 db13599，2026 年 11 月 5 日。資料與程式碼：[research.openie.dev/data/](/data/#gates)。LaTeX PDF：[/pdfs/latex/gates.pdf](/pdfs/latex/gates.pdf)（[來源](/pdfs/latex/gates.tex)）。

<div id="0-overview" class="anchor-alias" aria-hidden="true"></div>

## 0. 概述

本文定義了一種門控機制，使機器僅在檢查透過後才執行操作，並提出一種先嚐試成本最低方法的規則。文中報告了軟體實驗結果以及一次板級能耗測量，每項結果均標註了獲取方式。

**用平常話說**

1. 計算機在簡單檢查確認安全之前，不應執行不可撤銷的操作。
2. 應首先嚐試成本最低的完成任務方式，只有在沒有更便宜的方案時才使用大型 AI 模型。
3. 每一次決策都記錄其能耗，以便後續任何人核查。

本文包含兩部分，共用一條規則：正確性是門，焦耳是排序依據。第一部分是提交門。提案不得自行授權。不可逆操作僅在證書後執行，且每一次提交或拒絕都寫入收據。第二部分是限制混合：任務需要最小的期望能量才能結束，任務完成後所消耗的能量不產生已驗證的進展。其標準例項是一個級聯流程，先嚐試成本最低的方式：Lookup、Formula、Solver、Model。級聯在任務完成謂詞 $C(z)$ 成立時立即停止；若下一步會超出預算，則以收據形式拒絕。在所有正確完成任務的系統中，所需焦耳更少的排名更高。

一次板級測量為門控結構提供了基準。在 AMD Kria KV260 上，板載 INA260 讀取到的 SOM 級別 A/B/A 差異為每個門控週期 11,428 pJ（標準誤差 129 pJ，N = 4），對應 WCA 門控結構；種子結構每個種子週期為 98.0 pJ（標準誤差 30.8 pJ，N = 4）。INA260 位於 `VCC_SOM`，該電源為處理系統、可程式設計邏輯、DDR 記憶體以及模組調節器供電（[KV260 裝置樹，`ina260@40`](https://gbmc.googlesource.com/linux/+/ccd1cdca5cd433c8a5dff78b69a79b31d9b77ee1/arch/arm64/boot/dts/xilinx/zynqmp-sck-kv-g-revB.dtso)），因此這些是整模組的差異，而非核心軌或僅 PL 的數值（見 Section I.3.7）。Section I.4.9 表中的種子結構差異為 +0.0098 W（標準誤差 0.0031 W），即 9.8 mW，等同於約 100 MHz 時每個種子週期的 98.0 pJ。按本比較所用的 5 V 電源計算，電流為 1.96 mA，接近器件 1.25 mA 的電流解析度，且該差異被報告為不確定，直至使用 PL 軌電錶並進行至少 10 次測量。

<div id="01-contributions" class="anchor-alias" aria-hidden="true"></div>

### 0.1 貢獻

1. 一個提交信封：提案、隨後是證書、然後是提交或拒絕、再隨後是收據。證書是合取式的：查詢允許 AND 一個能量謂詞，可選地 AND 一個控制屏障函式。拒絕原因是帶型別的。Rust 軟體參考實現 Wise Computer Automation（WCA）執行它（第 I 部分）。
2. 一個帶型別的來源不變式。標記為 `ModelGenerated` 的輸出永不可提升為 `Deterministic`（第 I 部分和第 II 部分）。
3. 一個帶命名拒絕的級聯，以及在期望焦耳下最便宜優先是最優的條件，該條件來源於 Simon 與 Kadane 對順序搜尋的排序結果：按 $p_i / c_i$ 降序嘗試齒輪，其中 $p_i$ 是齒輪 $i$ 完成任務的機率，$c_i$ 是其期望能量（焦耳）（Simon 與 Kadane，1975）（第 II 部分）。
4. 將完成糾正的能量作為排序，定義見第 0.2 節。
5. 收據作為一種工具。每張收據儲存行為前的預測雜湊及其時間戳、結果、匹配、按層級劃分的焦耳（測量、報告、估計、從不求和）以及拒絕原因。

<div id="02-energy-to-correct-completion" class="anchor-alias" aria-hidden="true"></div>

### 0.2 能量至正確完成

設 $C(z)$ 為任務完成謂詞，其中寫入任何截止時間。對於具有策略 $\pi$ 且允許失效率為 $\delta$ 的系統 $S$，

$$
J^*(S) = \min_{\pi} \; \mathbb{E}[J_\pi] \quad \text{subject to} \quad \Pr[C(z) = 1] \ge 1 - \delta .
$$

正確性和截止時間是約束條件。在透過門限的系統中，僅憑焦耳值對它們進行排序。按照實數 $J^*$ 對系統進行排序形成全序預序，因為任意兩個實數都可比較。如果每次讀取的計量誤差最多為 $\epsilon$ 焦耳，則兩系統的 $J^*$ 差異大於 $2\epsilon$ 時仍保持其順序。MLPerf Power 在每個功率結果後面都附加一個準確性目標。$J^*$ 具有相同的形式。

<div id="03-how-to-read-this-paper" class="anchor-alias" aria-hidden="true"></div>

### 0.3 如何閱讀本文

章節 I 部分的章節編號為 I.n，章節 II 部分的章節編號為 II.n。每個部分都有各自的參考文獻列表。兩幅圖闡述了主要思想：圖 1（第 I.1 節）繪製了提交門，圖 2（第 II.1 節）繪製了極限混合的底部和平臺。本文不討論價格和需求。

<div id="part-i" class="anchor-alias" aria-hidden="true"></div>
<div id="part-i-the-commit-gate" class="anchor-alias" aria-hidden="true"></div>

## 第 I 部分. 提交門

<div id="abstract" class="anchor-alias" aria-hidden="true"></div>
<div id="i-abstract" class="anchor-alias" aria-hidden="true"></div>

## I. 摘要

代理提出動作。只有在允許動作執行時才會開始不可逆工作。本文將該許可步驟視為一個形式物件。Linus Lee 的記號智慧是指符號的變化可以使某些思考變得廉價而其他思考可表達。此處的主張更為狹窄。對於能夠移動物質或呼叫不可逆工具的機器，有用的記號是一條執行時規則：提案不得自行授權。軟體參考 Wise Computer Automation (WCA) 將該規則記錄為 schema `wca.commit.v1` 下的四個物件：提案、證書、型別化拒絕原因和提交決定。參考中使用的證書是合取式的。查詢表 (LUT) 允許位必須為真，能量謂詞必須為真。可選的控制屏障函式 (CBF) 可以新增。只讀呼叫可以繞過門禁。不可逆呼叫則不行。

本文中的能量數值是操作計數與分析能量常數的乘積（OpCounter 模型），而非板級功率。現場可程式設計門陣列 (FPGA) 行為在此分為三類。Icarus Verilog 模擬檢查所生成的暫存器傳輸邏輯。Alchitry Pt V2 執行閉環門，並在每一次決策上與軟體保持一致。它沒有計量儀表，因此其能量未計量。AMD Kria KV260 在其板載 INA260 功率監視器下執行門陣列。對同一位元流進行停止‑執行‑停止的交替 A/B/A 操作，在 25 MHz 下對 LUT 允許位、能量謂詞和屏障的八路並行評估，得到每個門週期 11,428 pJ 的板級計量差異（標準誤差 129 pJ，N = 4）。較小的種子陣列在每個種子週期產生 98.0 pJ（標準誤差 30.8 pJ，N = 4）。這些是 `measured_j` 在板級的測量值。它們不是核心軌道讀取，也不是閉環植物的焦耳成本（第 I.3.7 節）。Stage B 作為瀏覽器儀器可在 https://research.openie.dev/living/fpga-sim/ 訪問。它將相同的 Rust 門編譯為 WebAssembly (WASM)，並透過 WebGPU API 顯示 LUT 狀態和提交追蹤。該儀器是模擬，並非受測裝置 (DUT) 測量，也不是 Alchitry 板的功率。

測得的軟體結果有界。在一次 16 步的擺動情景（種子 1）中，參考提交 1 步並拒絕 15 步。該情景的分析能量為 8.6795e-10 焦耳。在報告的 Safe 定點埠-哈密頓檢查中，對連續能量預言 `Vdot <= epsilon` 的錯誤允許在所述網格上為 0，且在 209,261 次決策中出現 79 次錯誤拒絕（第 I.4.3 節）。這就是該測試集上的安全性與活性配對（第 I.4.10 節）。Model Context Protocol (MCP) 演示在不呼叫執行器的情況下拒絕不可逆工具呼叫。一個帶能量集合屏障和離散盾牌的玩具比較顯示在安全定義上存在分歧。這些結果均不宣稱矽能量領先、工業控制效能或核心軌道測量。

<div id="notation" class="anchor-alias" aria-hidden="true"></div>
<div id="i-notation" class="anchor-alias" aria-hidden="true"></div>

## I. 記號與術語

術語在首次科學使用時定義，並在此處彙總，以便後續章節使用簡寫。

| 術語 | 本文中的定義 |
|------|--------------------------|
| 符號智慧 | Lee 的主張：更好的記號能夠提升個人或系統的可靠能力，超出僅新增工具的效果。 |
| 提交門 | 在執行時的規則，要麼應用提議的動作，要麼拒絕它。提議者沒有第二條非正式渠道。 |
| 智慧計算機自動化 (WCA) | 實現提交門的軟體參考，位於提議與不可逆效果之間的邊界。 |
| 能源優先架構 (EFA) | 設計選擇：將能源謂詞放入許可權記錄中，而不僅在後續報告中出現。 |
| 提議 | 候選動作 `u`、狀態以及可選的分析能源提示。它不能提交。 |
| 證書 | 門記錄：LUT 允許、能源謂詞、可選 CBF 謂詞、原因和度量。 |
| 拒絕原因 | 型別化程式碼，如 `lut_veto`、`energy_veto`、`cbf_veto`、`budget_exceeded` 或 `policy`。 |
| 提交決定 | 將植物動作設為 `u` 或設為零的封裝。 |
| 查詢表 (LUT) | 從緊湊程式碼到允許或拒絕的離散對映。 |
| 三元查詢矩陣乘法器 (TLMM) | 參考的廉價三元表查詢提議路徑。 |
| 控制障礙函式 (CBF) | 當其不等式成立時的集合不變性證書（Ames et al., 2019）。 |
| 模型上下文協議 (MCP) | 工具呼叫傳輸。在本文中它是被測試的介面卡，而非植物證書。 |
| 系統一 | 型別化決策過程（Laya / Jev 類），在軟體中於已知選項間進行選擇。它們是提議者。 |
| 埠-哈密頓 | 用於對玩具植物進行被動式檢查的結構化能源模型。 |
| 執行時驗證 (RV) | 在執行軌跡上檢查屬性。與提交記錄相關但不相同。 |
| 被測裝置 (DUT) | 在宣告的工作負載和計量器下測量的硬體。第 I.3.7 節的 KV260 執行是本文唯一的 DUT 測量。 |
| 現場可程式設計門陣列 (FPGA) | 可重構邏輯。本文報告了 Verilog 模擬、使用未計量能源的 Alchitry Pt V2 程式設計（SRAM 載入）以及板級 KV260 計量讀數（第 I.3.7 節）。 |
| WebAssembly (WASM) | 瀏覽器的可移植編譯目標。Stage B WASM FPGA 模擬器可在 https://research.openie.dev/living/fpga-sim/ 獲取。 |
| WebGPU | 該模擬器的顯示和網格評估路徑所使用的瀏覽器 GPU API。 |
| Alchitry Pt V2 | 廠商文件標識為 Xilinx Artix-7 XC7A100T。FPGA 已程式設計（SRAM 載入）閉環提交門；能源未計量（第 I.3.7 節）。 |
| DiffLogic | 可微分邏輯閘網路，訓練以逼近布林結構（Petersen et al., 2022）。 |
| 分析能源估計 | `J = sum_op count_op * E_op`，使用具名常數。非板級功率。 |
| 建模值 | 由給定公式或擬合結構所得的量。 |
| 模擬值 | 透過執行軟體或 Verilog 模型所得的量。 |
| 板級實測值 | 來自特定裝置與負載上儀表的量。僅 KV260 的 NI-9 讀數屬於此類。 |
| Oracle 安全 | 與連續能量 oracle `Vdot <= epsilon` 在給定被控物件上的一致性。 |
| Check 安全 | 在閘電路中近似該 oracle 的離散安全不動點 / Q16.16 殘差。 |
| Set 安全 | 在屏障或遮蔽謂詞（例如能量集 CBF）下的集合不變性，可能與 oracle 安全不一致。 |

<div id="terms-used-here" class="anchor-alias" aria-hidden="true"></div>
<div id="i-terms-used-here" class="anchor-alias" aria-hidden="true"></div>

### I. 本文使用的術語

本文已區分三類安全謂詞。**Oracle-safe** 指連續 `Vdot <= epsilon` 的 oracle。**Check-safe** 指在門內跟蹤該 oracle 的離散 Safe Q16.16 殘差。**Set-safe** 指在屏障或護盾下的集合不變性。NI-4 表明 check-safe 與 set-safe 可能不一致。軟體參考是生成此處所有模擬結果的 Rust 實現。證據類別在記號表中定義：modeled、simulated、board-measured。頁面標誌 `board_metered` 為 true，僅因 KV260 讀取。

**分析常數。** `E_LUT_READ = 1e-12` J 以及第 I.3.4 節中的其他 OpCounter 常數是用於模型內部相對比較的工程替代值。它們不是經過校準的板上測量值。不要將其視為矽片焦耳。針對命名 oracle 的 zero-false-allows 計數保持原報告值。

**活體圖。** 提交棧：[/living/ni/#ni-diag-02](/living/ni/#ni-diag-02)。Seed-1 執行器：[/living/ni/#ni-run-01](/living/ni/#ni-run-01)。Safe false-allow=0：[/living/ni/#ni-run-02](/living/ni/#ni-run-02)。Stage B 模擬器：[/living/fpga-sim/](/living/fpga-sim/)。

**Part I 的範圍。** 第 I.2 節將提交記錄置於記號研究、資訊理論、尺度結果、LUT 網路、控制證書和執行時強制的背景下。第 I.3 節定義物件、被控物件、分析能量模型、瀏覽器儀器以及板卡。第 I.4 節僅報告由軟體參考、板卡或引用的外部來源產生的量。第 I.5 節回答已有出版形式的異議。第 I.6 節說明哪些情況會否定宣告以及哪些未被測量。

<div id="1-introduction" class="anchor-alias" aria-hidden="true"></div>
<div id="i1-introduction" class="anchor-alias" aria-hidden="true"></div>

## I.1. 引言

語言模型可以對動作進行排序。排序並不等同於授權。對工廠、外殼、支付或破壞性實驗步驟而言，重要的失效模式是提交：動作實際執行。軟分數在上游仍有用，但在不可逆分支上屬於錯誤型別，因為機率既未指明哪個謂詞失效，也未將執行器命令強制為零。

Lee（2022）清晰地闡述了先前的主張。記號並非裝飾。能夠使操作可執行的記號會改變哪些錯誤可以被記錄，哪些可以被隱藏。Iverson（1980）對陣列語言提出了相同的觀點：記號是思考的工具。Engelbart（1962）將語言、人工製品、方法和培訓視為一個系統。Kay（1972）和 Victor（2013；2012 講座）主張表示應將後果保持在被編輯的概念附近。Matuschak 與 Nielsen 詢問為何思考工具會在作為產品時停滯。該文獻涉及認知與媒介，但本身並未規定機器在移動前必須遵守的記錄。

近期人工智慧的工業中心是規模。Kaplan 等（2020）和 Hoffmann 等（2022）報告了引數、資料和計算的損失尺度關係。Hooker（2021）認為思想在符合可用硬體和核心時才會傳播。這些結果描述了提議者的能力如何隨投入資源而增長，卻未定義提交謂詞。

本文的貢獻是該謂詞的軟體參考實現，以及在玩具工廠上的實際表現報告。貢獻是組合性的。布林 LUT 保護、能量證書、三元表查詢和工具傳輸在先前工作中已有實現。參考實現將它們串聯為一個可審計的決策：提議、隨後證書、然後型別化的拒絕或提交。本文的主張是該參考實現的存在及其行為，而非優先順序。

三條測量宣告約束所有後續數值。第一，OpCounter 計算的焦耳為分析估計。第二，Verilog 結果為模擬。第三，唯一的板級焦耳是第 I.3.7 節中 KV260 板級差異，記錄為 `measured_j` 並標明儀表名稱。板級結果標誌僅在這些 KV260 執行時為真。Pt V2 未計量。讀者應能夠根據數值附帶的方法條款區分建模、模擬和板級測量。

圖 1 繪製了提交門。

![Flow diagram: propose, then certify against the predicate and certificate, then either commit an act on the world or refuse with no act. Both outcomes write a receipt with a hash, joules and a reason.](/figures/gates/commit-gate.svg)

*圖 1. 提交門。提議、認證、提交或拒絕以及收據的示意圖，定義於第 I.3 節。提供了一個 [PNG copy](/figures/gates/commit-gate.png)。*

<div id="i2-related-work" class="anchor-alias" aria-hidden="true"></div>

## I.2. 相關工作

<div id="21-notation-and-tools-for-thought" class="anchor-alias" aria-hidden="true"></div>
<div id="i21-notation-and-tools-for-thought" class="anchor-alias" aria-hidden="true"></div>

### I.2.1 記號與思維工具

Lee（2022）認為發明記號可能比發明額外的自動化工具更重要，因為記號會改變那些廉價的思考方式。與 The Gradient 的訪談記錄與該論文觀點一致，且並非獨立的實證結果。Iverson（1980）在圖靈獎演講中給出了經典的電腦科學論斷：記號是思維的工具，可執行性是檢驗的一部分。Engelbart（1962）將智慧定位於人類與人工製品的系統，而非單純的大腦。Kay（1972）提出了個人動態媒介的概念。Victor 的《Media for Thinking the Unthinkable》和《Inventing on Principle》主張創作者需要在想法尚在形成時即可看到其後果的表徵。Matuschak 與 Nielsen 在《How can we develop transformative tools for thought?》中記錄了此類工具的採納情況以及制度性失效模式。

本文沿用上述脈絡進行一次有限的推理。如果記號是可執行的，則一些失敗會成為普通資料，而非未被表徵的偶然。一個帶型別的拒絕原因即是一個例項。這並不支援強 Sapir‑Whorf 命題：：語言決定思維。強命題在第 I.5 節被否定。弱命題，即 Iverson 所述的觀點，是可執行記號會改變操作成本以及錯誤的可表徵性。

Chollet（2019）將智慧定義為技能獲取效率，並將該定義基於演算法資訊理論。該定義關注的是學習新技能，而非提交行為。

<div id="22-information-description-length-and-physical-cost" class="anchor-alias" aria-hidden="true"></div>
<div id="i22-information-description-length-and-physical-cost" class="anchor-alias" aria-hidden="true"></div>

### I.2.2 資訊、描述長度與物理代價

Shannon（1948）定義了熵和通道容量。Shannon（1959）定義了率失真：在給定保真度下需要多少描述。Kolmogorov（1965）透過程式大小定義描述長度。Solomonoff（1964）透過對程式的混合定義歸納推理。Chaitin（1977）發展了程式大小複雜度。Cover 和 Thomas（2006）是教材的主幹。Jaynes（1957）在約束下使用最大熵作為分佈的規則。Brillouin（1956）在 Maxwell 惡魔的論述中將資訊與物理負熵聯絡起來。

語言模型的交叉熵訓練是對資料分佈的 資訊理論 目標。Sutskever 2023 年在 Simons Institute 的演講（該演講不是論文）討論了無監督學習即壓縮。該事實並未為特定字串提供 Kolmogorov 證書，也未產生提交位。對訓練分佈的統計壓縮並非在植物約束下的執行時允許集合。

Landauer（1961）證明了下界：在理想模型中，邏輯不可逆擦除每位元至少耗散 `kT ln 2`。Bennett（1973）表明邏輯可逆計算在極限情況下可以避免該擦除成本。Horowitz（2014）報告了 CMOS 在操作和儲存移動上的實際能耗在皮焦耳量級，遠高於 Landauer 界限，並將能量而非電晶體數量視為約束。Mead（1990）提出了模擬效率的神經形態論證。Sandberg（2016）警告說，約 20 瓦的腦功率並不能界定從零開始訓練的工程系統的能耗。一個關於皮層劃分的預印本（arXiv:2102.06273）進一步警示不要將所有生物功率等同於可比的計算。本論文使用 Landauer 和 Horowitz 作為界限並列出實踐表格。它並未聲稱參考中的任何模型接近 `kT ln 2`。

<div id="23-scale-hardware-fit-and-price" class="anchor-alias" aria-hidden="true"></div>
<div id="i23-scale-hardware-fit-and-price" class="anchor-alias" aria-hidden="true"></div>
<div id="i23-scale-and-hardware-fit" class="anchor-alias" aria-hidden="true"></div>

### I.2.3 規模與硬體適配

Hestness 等（2017）、Kaplan 等（2020）和 Hoffmann 等（2022）記錄了深度學習損失的經驗尺度。Amodei 和 Hernandez（2018）在 OpenAI 部落格中描述了里程碑成果的訓練算力的快速增長。該頁面是一篇供應商隨筆。本文並不依賴於其中的具體倍增時間。Sutton（2019）認為，使用計算的一般方法已經超越了將人類知識內容編碼為固定特徵的系統。該隨筆並非對所有約束的反駁。提交謂詞是對行為的約束，而非手工構建的棋類特徵。Hooker（2021）解釋了為何在已裝配的晶片和庫獎勵密集矩陣乘法時，替代方案會失利。

本文按糾正完成所需的焦耳數進行排序，並將提案成本與許可成本分離。價格在兩者中均不作為術語。

<div id="24-lut-networks-ternary-lookup-and-differentiable-logic" class="anchor-alias" aria-hidden="true"></div>
<div id="i24-lut-networks-ternary-lookup-and-differentiable-logic" class="anchor-alias" aria-hidden="true"></div>

### I.2.4 LUT 網路、三值查詢與可微邏輯

Umuroglu 等人（2020）將稀疏低位網路對映到 FPGA 真值表（LogicNets）。Petersen 等人（2022）使用可微分鬆弛訓練邏輯閘網路（DiffLogic）。Bacellar 等人（2024）訓練無權 LUT 網路（可微分無權神經網路）。Ma 等人（2024）研究三值權重語言模型（BitNet b1.58）。Wei 等人（2024）在 CPU 上透過表查詢實現低位矩陣乘法（T-MAC）。TeLLMe 系列（arXiv:2504.16266）是一種面向 FPGA 執行的三值 LUT 矩陣乘法設計。這些系統表明表和門是真正的計算基底。但在所引用的論文中，它們並未在工具執行器上附加埠-哈密頓能量否決和型別化提交信封。

該參考文獻將 DiffLogic 用作玩具特徵上的薄允許表，並將 TLMM 作為提案路徑。這與將邏輯網路用作整個分類器的工作不同，後者是常規 DiffLogic 評估的物件（視覺基準，大規模門計數）。第 I.6 節記錄了容量差距。

<div id="25-certificates-shields-and-runtime-monitoring" class="anchor-alias" aria-hidden="true"></div>
<div id="i25-certificates-shields-and-runtime-monitoring" class="anchor-alias" aria-hidden="true"></div>

### I.2.5 證書、屏障與執行時監控

Ames 等人（2019）將控制屏障函式概述為集合不變性證書，通常透過濾波器或二次規劃強制實現。Alshiekh 等人（2018 預印本 arXiv:1708.08611）引入盾牌，將不安全動作替換為安全動作，儘可能保持最小干預。Dawson、Gao 和 Fan（2022）綜述了學習的 Lyapunov 與屏障證書以及將神經網路視為證書而不進行檢查的失效模式。Manek 和 Kolter（2020）學習具有 Lyapunov 結構的穩定動力學。Greydanus、Dzamba 和 Yosinski（2019）學習 Hamiltonian 神經網路。Roth 等人（2025）研究穩定的埠-Hamiltonian 神經網路。Yu、Zikelic 和 Henzinger（2024）使用執行時監視器修復神經證書。Leung 和 Paré（arXiv:2512.24493）為具有學習能量函式的埠-Hamiltonian 系統提供貝葉斯安全保證。他們的能量是植物的物理 Hamiltonian，而非計算能量。該參考文獻的 Safe path 使用相同的物理意義的能量。計算的焦耳是另一個賬戶（第 I.3.4 節）。Sanchez 等人（2018）綜述了執行時驗證分類法。

**門是 Simplex。** Sha 的 Simplex 架構在未驗證的高效能控制器旁執行一個已驗證的安全控制器，決策模組在植物離開其可恢復區域之前將控制權交給安全控制器（Sha 2001）。“提案可能無法自行授權”是該規則，從控制迴路延伸到工具呼叫和執行器。執行時保證是其在航空電子和機器人領域的名稱。三個較早的結果固定了其餘形狀。Saltzer 和 Schroeder 命名了完整中介：每次訪問都要檢查許可權（1975）。參考監視器是執行檢查的機制。Gray 的兩階段提交將準備與提交分離，使得沒有參與者單獨提交（1978）。Necula 的證明攜帶程式碼在未受信程式碼執行前由主機檢查（1997）。此處的提交記錄是位於不可逆效果前的參考監視器，配有 Simplex 開關以拒絕以及主機檢查的證書，類似於證明攜帶程式碼。該參考文獻在該血統上新增了一個合取和一個賬本：證書內部的能量謂詞，以及與決策同記錄的焦耳。

該參考文獻並未取代這些數學。Safe path 是對已知能量恆等式在擺上的保守不動點測試，`V = (1/2)(g theta^2 + omega^2)`，其導數 `Vdot = omega * u`。玩具對決中使用的 CBF 是對相同 `V` 的能量集合不等式，而非聲稱已在機械手上求解 Ames 二次規劃。卡車-杆上的學習 Lyapunov 結構是第二個玩具，報告於第 I.4 節，並非任意植物的吸引域定理。

<div id="26-world-models-typed-decisions-and-tool-transport" class="anchor-alias" aria-hidden="true"></div>
<div id="i26-world-models-typed-decisions-and-tool-transport" class="anchor-alias" aria-hidden="true"></div>

### I.2.6 世界模型、型別化決策與工具傳輸

Ha 和 Schmidhuber（2018）以及 Hafner 等人（DreamerV3，arXiv:2301.04104）表明，學習得到的模型可以從想象的軌跡中提出動作。LeCun 的 JEPA 論文（Meta research blog）主張使用預測性世界模型。LeCun 等人（2006）是更早的基於能量的學習教程。預測誤差在這些系統中並非嚴格為零。預測器可以位於門的上游。除非其預測是完美的且植物模型本身就是植物，否則它不能取代該門。本文並未在預測基準上與這些系統競爭。

System One 模型在一次前向傳播中返回每個允許選項的型別化答案和機率，且不產生自由形式文字。TypeSafe AI 將該類別命名為其託管的 Jev 模型（2026 年 9 月 15 日）。隨後出現了開放模型，其中包括 Convai Innovations 的 Laya，一種帶有決策頭的編碼器。當選項集合是型別化且已知時，它們會降低生成成本。Anthropic 的 Model Context Protocol 公告規定了工具的發現和傳輸。傳輸會傳送一次呼叫。它不評估 `Vdot`。在參考文獻的 MCP 介面卡中，不可逆工具在執行器執行前需要證書。這是關於該介面卡的工程宣告，由第 I.4 節的演示進行測試，而非對所有生產環境中的 MCP 伺服器的宣告。

<div id="27-what-the-composition-adds" class="anchor-alias" aria-hidden="true"></div>
<div id="i27-what-the-composition-adds" class="anchor-alias" aria-hidden="true"></div>

### I.2.7 組合所帶來的增益

遮蔽機制可拒絕不安全的動作，但在所引文獻中，並未以參考文獻所述的四欄位提交記錄形式匯出，也不包含分析性焦耳賬戶。DiffLogic 與 LUT 網路用於計算函式，在上述文獻中，它們並非置於獨立提議器與工具執行器之前的否決機制。能量感知屏障濾波器是連續的，而參考文獻中的允許位是一張表。組合性主張在於其連線方式：LUT 允許位、能量謂詞與可選屏障三者相與，以帶型別的原因加以記錄，在不可逆效應發生之前施加，且分析效能量與板級功耗保持明確區分。第 I.4 節說明了上述連線方式中哪些部分已被執行。

<div id="28-certify--commit-peers-20252026" class="anchor-alias" aria-hidden="true"></div>
<div id="i28-certify--commit-peers-20252026" class="anchor-alias" aria-hidden="true"></div>
<div id="i28-certify--commit-peers-2025-to-2026" class="anchor-alias" aria-hidden="true"></div>

### I.2.8 認證與提交對等體（2025 至 2026 年）

最近的多個系統在不可逆工具執行之前強制做出決策。

Shi 等人，**Progent**（arXiv:[2504.11703](https://arxiv.org/abs/2504.11703)），在每次工具呼叫時檢查符號最小特權規則，並使用 SMT 求解器使特權只能在未經批准的情況下收窄（單調約束）。Chen、Kang 和 Li，**ShieldAgent**（ICML 2025；[proceedings.mlr.press/v267/chen25ae.html](https://proceedings.mlr.press/v267/chen25ae.html)），在遮蔽之前對代理行為軌跡強制可驗證的安全策略電路。Yu、Žikelić 和 Henzinger（AAAI 2025；[doi:10.1609/aaai.v39i25.34840](https://doi.org/10.1609/aaai.v39i25.34840)）透過執行時監控修復神經證書。伴隨的工作線上上對 ReLU 控制屏障證書進行前瞻區域驗證（arXiv:[2507.11987](https://arxiv.org/abs/2507.11987)）。

**What Part I adds.** 這些同行工作分別是策略、遮蔽或證書修復物件。本文獻提供了一個四欄位提交信封（`proposal` → `certificate` → `commit|refuse` → receipt），其中包含一個合取 LUT 允許位和能量謂詞、型別化的拒絕原因，以及與板級功率區分開的分析焦耳。傳輸層（MCP）仍然是 proposal。板級焦耳僅在第 I.3.7 節的 KV260 執行中出現，位於板級。

<div id="i29-runtime-enforcement" class="anchor-alias" aria-hidden="true"></div>

### I.2.9 執行時強制執行

該門控裝置是一種安全自動機。Schneider 證明了執行監控器恰好能夠強制執行安全屬性 [Schneider 2000](https://doi.org/10.1145/353323.353382)，Ligatti、Bauer 與 Walker 將監控器擴充套件為可抑制或插入動作的編輯自動機 [Ligatti et al. 2005](https://doi.org/10.1007/s10207-004-0046-8)。Falcone 闡明瞭何時應強制執行而非僅作驗證 [Falcone 2010](https://doi.org/10.1007/978-3-642-16612-9_9)，Bauer、Leucker 與 Schallhart 為執行時判決賦予了三個取值 [Bauer et al. 2011](https://doi.org/10.1145/2000799.2000800)，分別對應允許、拒絕與 `settle_refuse`。本文在上述研究脈絡中的貢獻在於：在證書與收據中引入了能量謂詞。2024 年至 2026 年間的智慧體守衛具有相同的結構形式，即對擬議工具呼叫及其效果之間進行檢查：GuardAgent [arXiv:2406.09187](https://arxiv.org/abs/2406.09187) 與 AgentSpec [arXiv:2503.18666](https://arxiv.org/abs/2503.18666)。PolicyGuide 指出，對每個動作逐一進行檢查無法引導多步驟工作流 [arXiv:2608.19861](https://arxiv.org/abs/2608.19861)；正因如此，第二部分將停止條件置於任務謂詞 $C(z)$ 之上，而非單一動作之上。多步驟不可逆操作還需要補償機制，此由 saga 事務提供 [Garcia-Molina and Salem 1987](https://doi.org/10.1145/38713.38742)；而"提案不得自我授權"則是引用監控器原則，seL4 等能力核心透過形式化證明對其加以強制執行 [Klein et al. 2009](https://doi.org/10.1145/1629575.1629596)。第 I.4 節中的零誤允掃描是對網格的測試，而非證明；第 I.6 節明確說明了這一侷限，該侷限適用於對上述結果的一切概括性陳述。

<div id="i210-reference-points-for-the-board-figure" class="anchor-alias" aria-hidden="true"></div>

### I.2.10 板級圖的參考基準

FPGA 實現某一功能所消耗的能量預計高於 ASIC；Kuon 與 Rose 測量了動態功耗差距 [Kuon and Rose 2007](https://doi.org/10.1109/TCAD.2006.884574)，Horowitz 給出了用於框定此類資料的 CMOS 每次操作能耗 [Horowitz 2014](https://doi.org/10.1109/ISSCC.2014.6757323)。針對同一位元流的廠商功耗估算值與 SOM 讀數並列，作為 PL 電源軌協議的組成部分。

<div id="3-definitions-and-methods" class="anchor-alias" aria-hidden="true"></div>
<div id="i3-definitions-and-methods" class="anchor-alias" aria-hidden="true"></div>

## I.3. 定義與方法

<div id="31-objects" class="anchor-alias" aria-hidden="true"></div>
<div id="i31-objects" class="anchor-alias" aria-hidden="true"></div>

### I.3.1 物件

固定狀態 `x` 與候選動作集 `U` 中的候選動作 `u`，提案為如下元組

```text
Proposal = (u, x, hints)
```

`hints` 可包含解析能量量。提案不具有許可的語義。

證書為如下元組

```text
Certificate = (lut_allow, energy_ok, cbf_ok, reasons, metrics)
```

`lut_allow` 與 `energy_ok` 為布林值。`cbf_ok` 在所選組合模式要求時為布林值，否則預設。`reasons` 為拒絕原因列表。`metrics` 包含解析能量賬目及板級結果標誌。

模式 README 中的組合模式為：

```text
lut_and_energy        : commit <=> lut_allow AND energy_ok
lut_and_safe          : commit <=> lut_allow AND safe_energy_ok
lut_and_safe_and_cbf  : commit <=> lut_allow AND safe_energy_ok AND cbf_ok
```

消融模式 `energy_only` 與 `lut_only` 的存在是為了在對比實驗中可移除其中一個合取項，它們並非不可逆工具的預設模式。

提交決策為

```text
if commit then plant_action = u else plant_action = 0
```

並附有證書。不可逆工具的執行器僅在第一分支中被呼叫。

示例記錄。檔案 `artifacts/schemas/wca.commit.v1/examples/commit_decision_refuse.json` 儲存了一條拒絕記錄，其中 `lut_allow` 為真而 `energy_ok` 為假，原因碼為 `energy_veto`，不動點詳情字串為 `Vdot_q=1461 > eps_q=13`，`plant_action` 為 `[0.0]`，該記錄將板級結果標誌置為假。單個合取項為真不觸發提交。

<div id="32-plants-and-oracles" class="anchor-alias" aria-hidden="true"></div>
<div id="i32-plants-and-oracles" class="anchor-alias" aria-hidden="true"></div>

### I.3.2 被控物件與預言機

主要被控物件為擺。安全檢查所使用的連續參考量為 `g = 9.81`、`epsilon = 0.05`、`V = (1/2)(g theta^2 + omega^2)` 以及 `Vdot = omega * u`。連續預言機中的 `energy_ok` 表示 `Vdot <= epsilon`。

遺留離散檢查採用 Q8.8 定點近似，在模擬中與 Verilog 模組 `wca_ph_energy.v` 逐位匹配。安全檢查（`SafeFixedPointPHCertificate`）採用 Q16.16 格式及精確整數餘量。所報告的謂詞為

```text
energy_ok <=> 4*omega_q*u_q + 2*(abs(omega_q)+abs(u_q)) + 1
              <= floor(4*epsilon*S^2)
```

舍入論證見 `artifacts/RESULTS.md`：在最近舍入且誤差不超過半個最低有效位的條件下，`Vdot` 的上界為 `(prod + (1/2) abs + 1/4) / S^2`。設計目標為單側方向：若安全謂詞允許，則連續預言機亦允許；反之不作要求。額外的拒絕是可量化的代價，而非對安全方向的矛盾。

第二個被控物件為倒立擺小車，僅用於已學習 Lyapunov 函式的模擬。狀態為 `[x, xdot, theta, thetadot]`，引數取 `g = 9.81`，小車質量 1.0，擺杆質量 0.1，擺長 0.5。`V` 為二次型 `xi^T P xi / 2`，其中 `P` 透過 Cholesky 分解加單位矩陣倍數的方式保證正定性。擬合過程採用線性策略下 `Vdot + alpha V` 鉸鏈損失的隨機梯度法，隨機種子為 42，迭代 400 次，批大小 32，`alpha = 0.15`，詳見 `RESULTS.md`。連續門限條件為 `Vdot <= 0.05`。安全離散規則在此基礎上疊加 Lipschitz 餘量乘以半個最低有效位。本結果僅為單一擬合二次型在單一區域上的模擬驗證，不構成對其他被控物件的證明。

<div id="33-lut-allow-and-proposal-path" class="anchor-alias" aria-hidden="true"></div>
<div id="i33-lut-allow-and-proposal-path" class="anchor-alias" aria-hidden="true"></div>

### I.3.3 LUT 允許路徑與提案路徑

所報告實驗中的允許查詢表（allow LUT）是以掩碼 `21887` 對四個特徵（絕對 theta、絕對 omega、絕對 `u` 及一個能量位）進行 DiffLogic 匯出所得，除非某節另有說明。TLMM 是一種用作提議器的分組三值表查詢方法。等正確性（Iso-correctness）是指與樸素三值矩陣乘積在絕對容差 1e-12 範圍內的一致性，`RESULTS.md` 將其記錄為軟體層面的測量結果。規模行為是指 `wca-tlmm-scale` 在給定解析前向預算下所輸出的內容。結果部分所討論的預設預算為每次前向傳播 2e-10 焦耳，屬於解析預算，而非電氣預算。

<div id="34-analytical-energy-model" class="anchor-alias" aria-hidden="true"></div>
<div id="i34-analytical-energy-model" class="anchor-alias" aria-hidden="true"></div>

### I.3.4 解析能量模型

`RESULTS.md` 將兩類事實分開處理。操作計數在 OpCounter 中是精確值。焦耳數等於計數乘以常數：

| 常數 | 值（焦耳） | 作用 |
|----------|----------------|------|
| `E_LUT_READ` | 1e-12 | LUT 讀取 |
| `E_BRAM_WORD` | 1e-11 | BRAM 字 |
| `E_BITMASK_OP` | 5e-14 | 位掩碼操作 |
| `E_ADD` | 5e-13 | 加法 |
| `E_PACK` | 2e-13 | 打包 |
| `E_COMMIT_BASE` | 2e-11 | 提交開銷 |
| `E_REFUSE_OVERHEAD` | 5e-12 | 拒絕開銷 |

`J = sum count_op * E_op`。這些常數是工程替代值，並非實測資料。結構計數器（如共享 BRAM 命中次數）會被記錄，但除非其改變了已計數的讀取操作，否則不計入費用。修改某一常數將等比例重新縮放所有分析焦耳值。正因如此，這些數值不能與供應商的每焦耳令牌數、MLPerf Tiny 能耗資料或軌道測量值進行比較，只能在同一模型內部的不同模式之間相互比較。

內部表格中的效用指標為提交次數。提交次數並非任務獎勵。提交次數更多的策略可能在每焦耳效用上得分更高，同時卻違反能量預言機的約束。因此，第 I.4 節不將每焦耳效用視為安全指標。

<div id="35-tool-adapter" class="anchor-alias" aria-hidden="true"></div>
<div id="i35-tool-adapter" class="anchor-alias" aria-hidden="true"></div>

### I.3.5 工具介面卡

`wca-mcp-gate` 對工具進行分類。只讀工具可在無提交記錄的情況下執行。未知工具被視為不可逆工具。不可逆工具需要在已配置的組合模式下提供證書，預設模式為 `lut_and_safe_and_cbf`，配置檔案為 `artifacts/mcp_gate_demo.json`。拒絕執行時，`executed` 為 false，`executor_calls` 為 0。演示執行器記錄呼叫次數，不執行宿主機的輸入或輸出操作。演示檔案中的方法字串為 `rust_mcp_commit_gate_v1`。

<div id="36-simulation-of-verilog" class="anchor-alias" aria-hidden="true"></div>
<div id="i36-simulation-of-verilog" class="anchor-alias" aria-hidden="true"></div>

### I.3.6 Verilog 模擬

該程式碼倉庫為允許查詢表（LUT）及提交閘電路生成 Verilog 檔案與記憶體映象（`artifacts/fpga/`）。`wca-rtl-verify` 與 Icarus Verilog 對上述模型的逐位精確行為進行驗證，並與軟體預言機（oracle）進行比對。Icarus 執行模擬，不執行佈局佈線，也不對晶片進行實測。Vivado 報告僅出現於第 I.3.7 節的 KV260 執行中，內容為資源利用率與時序收斂結果。Vivado 功耗估算不屬於實驗結果。

<div id="37-browser-instrument-and-boards" class="anchor-alias" aria-hidden="true"></div>
<div id="i37-browser-instrument-and-boards" class="anchor-alias" aria-hidden="true"></div>

### I.3.7 瀏覽器儀器與開發板

複製完整性路徑分為三個階段。A 階段和 B 階段已存在。C 階段包含兩塊板：一塊用於決策一致性，一塊用於焦耳計量。

A 階段，已就緒。`wca-commit` 中的 Rust 二進位檔案執行回合、Safe 檢查、工具演示及解析焦耳賬目。Icarus 在工作站上模擬所生成的 Verilog。

B 階段，已釋出。純決策核心（提案輸入、證書輸出、植物步進、解析焦耳更新）編譯至 `wasm32`（`crates/wca-fpga-sim`）。位於 https://research.openie.dev/living/fpga-sim/ 的靜態頁面載入該模組。WebGPU 儲存 LUT 字及 `(step, lut_allow, energy_ok, cbf_ok, decision)` 的追蹤緩衝區以供顯示。WebGPU 時間戳不等於焦耳。在種子 1（16 步，theta 1.5，omega 3.0）下，WASM 回合報告：提交 1 次，拒絕 15 次，解析焦耳值 8.6795e-10，與 A 階段一致。WASM 模組是對同一 Rust crate 所執行函式的模擬，既非 Artix-7 的週期精確模型，也非開關活動功耗模型，更不能替代 Icarus 對 Verilog 的模擬。B 階段不宣告 Alchitry Pt V2 DUT。

C 階段，板已燒錄，能量未計量。一塊 Alchitry Pt V2 已被檢測並以閉環 WCA 提交門位元流載入（SRAM）：片上種子 1 擺錘植物動力學、TLMM 提案、允許 LUT、Safe Q16.16 埠哈密頓殘差，以及 Ames 風格能量集控制障礙函式（CBF）殘差。織物提交條件為 `lut_allow ∧ energy_ok ∧ cbf_ok`。115200 8N1 UART 與軟體複合黃金標準在允許/拒絕/提交上一致（提交 1 次，拒絕 15 次，唯一提交發生在第 6 步）。在該種子 1 閉環回合中，CBF 合取項相對於僅使用 LUT 和 Safe PH 時未改變允許/拒絕追蹤（唯一的 PH 提交滿足 u=0，因此 CBF Lie 檢驗成立）。此處**閉環**是指植物狀態由織物上的門提交與拒絕演化而來，而非植物/提案狀態的流式刺激 ROM。Pt V2 **無板載焦耳計**。未連線 USB 串聯電錶或分流器。Vivado 及後佈局佈線功耗估算均非 DUT 實測讀數。SparkFun 產品頁面標註 FPGA 型號為 XC7A100T-2FGG84I，並列出 101,440 個邏輯單元、240 個 DSP48E1 切片、4,860 Kb 塊 RAM 及 256 MB DDR3L（<https://www.sparkfun.com/alchitry-pt-v2.html>）；上述資料仍為供應商規格引數。構建者計量方法：[/living/fpga-sim/alchitry/#energy](/living/fpga-sim/alchitry/#energy)。

C 階段，板級計量。AMD Kria KV260 搭載板載 INA260 功率監測器（`ina260_u14`）。2026 年 9 月 30 日共進行三輪測試，每輪均採用交錯 A/B/A 方式，N = 4，穩定時間 15 秒，取樣時間 25 秒，取樣頻率約 4 Hz。第 1 輪將自由執行的種子邏輯（439 個 LUT）與板載基線位元流進行比較。該輪僅輸出瓦特數，無操作計數，因此無法給出每次操作的焦耳數。第 2 輪停止並執行一個種子位元流（975 個 LUT），在片上操作計數器下以約 100 MHz 執行。差值為 +0.0098 W（標準誤差 0.0031 W），即每個種子週期 98.0 pJ（標準誤差 30.8 pJ）。第 3 輪停止並執行門控位元流：八條通道，每條通道均為允許 LUT、Safe Q16.16 能量殘差與屏障殘差的合取，共使用 6,370 個 LUT 和 128 個 DSP 切片，時序在 25 MHz 下收斂。差值為 +0.2857 W（標準誤差 0.0032 W）。在每秒 2.4999 × 10⁷ 個門控週期下，每個門控週期為 11,428 pJ（標準誤差 129 pJ），每條通道決策約為 1.43 nJ。A2 減 A1 的漂移為 +0.0047 W（標準誤差 0.0040 W）。位元流雜湊值與日誌存於參考文獻的 `wca-kv260-meter` 製品中。

計量儀的可見範圍與侷限。INA260 規定最大偏置電流為 5 mA，最大系統增益誤差為 0.15%，電流步進為 1.25 mA（TI INA260 資料手冊）。偏置對同一板卡同一電源軌上的 A 和 B 均相同，因此停止與執行之差可消除該偏置。增益誤差對差值的影響至多為 0.15%。計量儀感測的是板級功耗，因此差值包含由使能訊號切換的時鐘樹與佈線功耗，而非僅門控邏輯本身的功耗。第 2 輪的差值距零約三個標準誤差。第 3 輪的差值距零約九十個標準誤差。後續協議已固定：透過模組穩壓器遙測或源測量單元讀取核心電源軌（VCCINT）；至少進行 30 對隨機交錯 A/B 測量；每塊至少完成 10⁹ 次門控評估；在每塊測量前以空閒基線記錄晶片溫度；同時報告原始值與扣除值；將 Vivado 功耗估算值與實測值及其偏差一併報告。第 3 輪並非閉環系統的焦耳成本，第 I.3.4 節的解析常數亦未經其校準。

B 階段的科學意義在於復現與檢驗，而非提出新的物理主張。讀者透過瀏覽器逐步重現同一 seed-1 片段，可讀取與機架列印結果相同的允許位和原因碼。與 A 階段的一致性是 B 階段的驗收測試，該測試在 seed 1 上透過。決策一致性是 Pt V2 的驗收測試，該測試在 seed 1 上透過。在規定工作負載下的計量讀數是 KV260 的驗收測試，第 2 輪和第 3 輪在板級均滿足該要求。

<div id="38-what-is-not-a-method-of-this-paper" class="anchor-alias" aria-hidden="true"></div>
<div id="i38-what-is-not-a-method-of-this-paper" class="anchor-alias" aria-hidden="true"></div>

### I.3.8 本文方法範圍之外的內容

無人類受試者研究。除第 I.5 節中的否定性陳述外，不涉及任何語言相對論主張。無訓練算力外推。無經濟飽和點識別。無針對 Groq、Etched 或 Taalas 吞吐量的最佳化。無世界模型基準測試。

<div id="4-results" class="anchor-alias" aria-hidden="true"></div>
<div id="i4-results" class="anchor-alias" aria-hidden="true"></div>

## I.4. 結果

本節中所有數值均在軟體參考中進行模擬，除非某句話引用了外部文獻。解析焦耳值採用第 I.3.4 節的方法。僅 NI-9 為板級實測值。

<div id="41-claim-ni-1-the-commit-record-exists-as-a-schema-and-a-rust-type" class="anchor-alias" aria-hidden="true"></div>
<div id="i41-claim-ni-1-the-commit-record-exists-as-a-schema-and-a-rust-type" class="anchor-alias" aria-hidden="true"></div>

### I.4.1 宣告 NI-1. 提交記錄以模式和 Rust 型別的形式存在

模式 `Proposal`、`Certificate`、`RefuseReason` 與 `CommitDecision` 位於 `artifacts/schemas/wca.commit.v1/` 目錄下。Rust 型別定義位於 `crates/wca-commit/src/schema.rs`。往返測試命令為 `cargo test -p wca-commit`。本結論為關於參考實現版本 `wca.commit.v1` 的存在性結果，而非唯一性定理。

<div id="42-claim-ni-2-seed-1-pendulum-episode" class="anchor-alias" aria-hidden="true"></div>
<div id="i42-claim-ni-2-seed-1-pendulum-episode" class="anchor-alias" aria-hidden="true"></div>

### I.4.2 宣告 NI-2. Seed-1 擺錘實驗片段

來自 `RESULTS.md` 的命令：

```text
cargo run --release --bin wca-soc-loop -- \
  --steps 16 --init-theta 1.5 --init-omega 3.0 --seed 1
```

報告結果：committed = 1，refused = 15，分析回合能量 = 8.6795e-10 焦耳。在該種子下，`--safe-ph` 的 committed 與 refused 計數及分析能量均與上述相同。`RESULTS.md` 指出，唯一的 commit 發生在第 6 步。該檔案中的工具鏈說明：Rust 1.98。重新執行二進位檔案即可復現。該能量並非晶片的實測值。

<div id="43-claim-ni-3-false-allows-of-the-safe-energy-check" class="anchor-alias" aria-hidden="true"></div>
<div id="i43-claim-ni-3-false-allows-of-the-safe-energy-check" class="anchor-alias" aria-hidden="true"></div>

### I.4.3 宣告 NI-3. 安全能量檢查的誤允許情況

`wca-ph-tighten` 將離散決策與連續預言機 `Vdot <= epsilon` 進行比較。在 21 的三次方網格加 200,000 個近閾值蒙特卡洛樣本（共 209,261 個決策）上：

| 路徑 | 誤允許 | 誤拒絕 | 均允許 | 均拒絕 |
|------|--------|--------|--------|--------|
| 舊版 Q8.8 | 30836 | 105 | 104711 | 73609 |
| Safe v1（Q8.8 過近似） | 0 | 42430 | 62386 | 104445 |
| Safe v2（Q16.16 殘差） | 0 | 79 | 104737 | 104445 |

`RESULTS.md` 還指出，在 41 的三次方網格加 50,000 個蒙特卡洛樣本的更密網格上，透過 `cargo test` 檢驗，斷言誤允許等於 0。相對於 Safe v1，Safe v2 在保持誤允許為 0 的同時，將誤拒絕從 42,430 降至 79。舊版 Q8.8 在此定義下不安全：其記錄了 30,836 次誤允許。這些計數是數值測試的屬性，而非物理擺的屬性。

<div id="44-claim-ni-4-toy-barrier-comparison-neither-definition-dominates" class="anchor-alias" aria-hidden="true"></div>
<div id="i44-claim-ni-4-toy-barrier-comparison-neither-definition-dominates" class="anchor-alias" aria-hidden="true"></div>

### I.4.4 宣告 NI-4. 玩具屏障比較，兩種定義互不佔優

`wca-cbf-bakeoff` 執行種子 0 至 4，共 40 步，時間步長 0.05，動作縮放係數 2.5，共享演示 TLMM 與 DiffLogic 掩碼 `21887`。能量集屏障使用 `h = 18 - V`，允許條件為 `h >= 0` 且 `omega * u <= kappa * h`，其中 `kappa = 0.05`。離散盾允許絕對值 theta 至多為 2、絕對值 omega 至多為 4 的步驟透過。閉環均值因軌跡發散而存在差異。檔案報告每回合的提交均值與違規計數之和。選定行如下：

| 過濾器 | 提交 | 拒絕 | 解析 J | 誤允許 vs PH | `h < 0` | `Vdot > epsilon` |
|--------|------|------|--------|-------------|---------|------------------|
| `lut_and_safe_ph` | 1 | 38 | 2.153e-09 | 0 | 4 | 0 |
| `cbf_energy_set` | 1 | 38 | 2.056e-09 | 3 | 0 | 3 |
| `shield_discrete` | 18 | 21 | 2.306e-09 | 90 | 38 | 90 |
| `lut_only` | 40 | 0 | 2.544e-09 | 194 | 220 | 194 |

在該被控物件與該預言機上，`lut_and_safe_ph` 的 `Vdot` 違規次數為零，`h < 0` 事件為四次。能量集屏障的 `h < 0` 事件為零，`Vdot` 違規為三次。盾提交次數更多，且頻繁違反能量預言機。`lut_only` 在報告表中的違規情況與 `always_allow` 一致。在共享的 200 步始終允許流上進行離線一致性檢驗，`lut_and_safe_ph` 與 `cbf_energy_set` 之間存在 4 處分歧，與盾之間存在 70 處分歧。

測試內部解讀：無源性與集不變性是不同的謂詞。LUT 與能量門控的組合不等價於 Ames 過濾器，且並非在每一列上均佔優。更豐富被控物件上的完整二次規劃基線不在本表之列，該比較仍屬開放問題。現有結果為上述分歧，這是反對將兩類證書合併為同一概念的證據。

<div id="45-claim-ni-5-cart-pole-safe-lyapunov-simulation" class="anchor-alias" aria-hidden="true"></div>
<div id="i45-claim-ni-5-cart-pole-safe-lyapunov-simulation" class="anchor-alias" aria-hidden="true"></div>

### I.4.5 宣告 NI-5. 倒立擺安全 Lyapunov 模擬

在第 I.3.2 節所述的審計中（網格 n = 7 加上 Lipschitz 盒內 20,000 個邊界樣本，共 26,487 次決策），Safe 學習 Lyapunov 與連續 `Vdot` 預言機的對比記錄如下：誤允許 0 次，誤拒絕 3 次，雙方均允許 15,925 次，雙方均拒絕 10,559 次。五個隨機種子的閉環均值：`lut_and_safe_lyap` 提交 11 次，拒絕 28 次，解析 J 為 2.719e-09，對該預言機記錄零次誤允許。同一 `V` 上的水平集屏障提交 14 次，記錄 15 次能量預言機違規。離散屏障提交 29 次，記錄 95 次違規。與擺系統相同的規律：Safe 合取項跟蹤其自身的預言機；不同的證書跟蹤不同的預言機；脫離預言機的寬鬆性並不等同於安全性。

這是一個額外的模擬被控物件，不足以在工業動力學上確立提交門控標準。

<div id="46-claim-ni-6-mcp-demo" class="anchor-alias" aria-hidden="true"></div>
<div id="i46-claim-ni-6-mcp-demo" class="anchor-alias" aria-hidden="true"></div>

### I.4.6 宣告 NI-6. MCP 演示

`artifacts/mcp_gate_demo.json` 記錄了四個案例。檔案中的板級結果標誌為 false。

| 案例 | 類別 | 已執行 | 執行器呼叫次數 | 提交 |
|------|------|--------|----------------|------|
| `read_only_bypass` | 只讀 | true | （無提交記錄） | 缺失 |
| `irreversible_refuse` | 不可逆 | false | 0 | false |
| `irreversible_allow` | 不可逆 | true | 1 | true |
| `shell_exec_gated` | 不可逆 | true | （已門控） | true |

拒絕案例列出了 `energy_veto`（`vdot` 為 6.0，對應 `eps` 為 0.05）和 `cbf_veto`。該案例的被控物件動作為 `[0.0]`。允許案例使用組合策略 `lut_and_safe_and_cbf`，被控物件動作為 `[-0.02]`。檔案中的備註指出，拒絕案例從不執行。這是介面卡的演示，而非針對計算機使用代理的實地研究。

<div id="47-claim-ni-7-tlmm-under-an-analytical-budget" class="anchor-alias" aria-hidden="true"></div>
<div id="i47-claim-ni-7-tlmm-under-an-analytical-budget" class="anchor-alias" aria-hidden="true"></div>

### I.4.7 宣告 NI-7. 解析預算下的 TLMM

`RESULTS.md` 報告了在正向預算下，接近 4.24e-11 分析焦耳的 2×4、組 2 配置的演示。仍然保持在 2e-10 正向預算內的最大配置止於 64 引數。寬度為 8×16 及以上的配置即使經過最佳化器也會超出該預算。針對樸素三元算術的等價性校驗是一種容差為 1e-12 的軟體比較。這些陳述並未說明該設計匹配 TeLLMe 吞吐量或任何板級能耗。

<div id="48-claim-ni-8-difflogic-allow-versus-an-energy-teacher-toy-only" class="anchor-alias" aria-hidden="true"></div>
<div id="i48-claim-ni-8-difflogic-allow-versus-an-energy-teacher-toy-only" class="anchor-alias" aria-hidden="true"></div>

### I.4.8 宣告 NI-8. DiffLogic 允許與能量教師對比，僅限玩具場景

在 `RESULTS.md` 中的硬多種子門基準上，經過閾值校準和更密集的標籤後，DiffLogic 在拒絕率 50.0 ± 15.9% 、閾值精度 0.890 ± 0.067 和召回率 0.802 ± 0.076 上匹配能量教師。位掩碼參考的拒絕率更高（71.0 ± 14.9%），召回率更低（0.454 ± 0.266）。校準前，DiffLogic 的拒絕率為 57.5 ± 14.1%，召回率為 0.724 ± 0.163。該匹配基於此玩具標註設定，並非 ImageNet 或控制套件的結果。根據分析模型，校準後門的每焦耳內部效用提升至 3.570e9（校準前為 3.212e9）。正如第 I.3.4 節所述，該比率使用提交計數作為效用。

<div id="49-claim-ni-9-board-level-joules-of-the-gate-fabric" class="anchor-alias" aria-hidden="true"></div>
<div id="i49-claim-ni-9-board-level-joules-of-the-gate-fabric" class="anchor-alias" aria-hidden="true"></div>

### I.4.9 宣告 NI-9. 閘電路結構的板級焦耳數

| 梯級 | 結構 | 時鐘 | 差值 (W) | 操作 | 每次操作焦耳數 | 標籤 |
|---|---|---|---|---|---|---|
| 1 | 種子自由執行 vs 板級基線 | 不適用 | −0.8212（SE 0.0024） | 無 | 無 | `measured_j`，僅瓦特 |
| 2 | 種子，停止 vs 執行 | 約 100 MHz | +0.0098（SE 0.0031） | 一個種子週期 | 98.0 pJ（SE 30.8） | `measured_j`，INA260，SOM 電源軌（`VCC_SOM`） |
| 3 | 門控，8 通道，停止 vs 執行 | 25 MHz | +0.2857（SE 0.0032） | 一個門控週期，8 次決策 | 11,428 pJ（SE 129） | `measured_j`，INA260，SOM 電源軌（`VCC_SOM`） |

每梯級 N = 4 次交錯 A/B/A 測量。梯級 1 的負號表示種子位元流的功耗低於板級基線位元流，並不意味著種子是免費的。第 I.3.7 節給出了板級讀數的限制。

<div id="410-safety-and-liveness" class="anchor-alias" aria-hidden="true"></div>
<div id="i410-safety-and-liveness" class="anchor-alias" aria-hidden="true"></div>

### I.4.10 安全性與活性

零誤放行即為安全。一個拒絕一切的門控同樣安全，卻毫無用處。活性是另一個維度：誤拒絕率，以及被門控智慧體完成的任務佔比。NI-3 在 Safe 網格上同時報告兩項指標。Safe v2 在零誤放行的前提下，將誤拒絕次數從 42,430 次降至 79 次。seed-1 回合在 16 步中僅執行 1 步，僅憑該計數無法判斷裝置是否達成目標。所需報告為每個裝置的前沿曲線：任務完成率對誤放行率，NI-4 的每種組合模式（`lut_only`、`shield_discrete`、`cbf_energy_set`、`lut_and_safe_ph`）對應一個資料點，每個資料點附帶其種子及分佈範圍。在智慧體工作負載上，同一前沿曲線以攻擊套件衡量誤放行，以良性任務套件衡量完成率。門控的評判依據是前沿曲線，而非單一維度。

<div id="411-what-the-scan-supports" class="anchor-alias" aria-hidden="true"></div>
<div id="i411-what-the-literature-search-supports" class="anchor-alias" aria-hidden="true"></div>

### I.4.11 文獻檢索所支援的結論

2026 年 9 月的文獻檢索（第 I.2.4 至 I.2.9 節）未發現任何已發表的系統，將可學習布林允許 LUT、埠哈密頓或李雅普諾夫能量謂詞，以及三值 LUT 提案組合為一個提交邊界，同時具備位精確 RTL 模擬與解析焦耳核算。最近鄰工作包括：遮蔽機制、能量感知屏障濾波器、以邏輯網路作為完整模型的方案，以及不含能量證書的 TLMM 設計。該檢索支援針對所檢索文獻的空白陳述，不支援對未發表工作的優先權主張，亦不支援能量領先性主張。

<div id="5-discussion" class="anchor-alias" aria-hidden="true"></div>
<div id="i5-discussion" class="anchor-alias" aria-hidden="true"></div>

## I.5. 討論

<div id="51-scale-does-not-answer-the-commit-question" class="anchor-alias" aria-hidden="true"></div>
<div id="i51-scale-does-not-answer-the-commit-question" class="anchor-alias" aria-hidden="true"></div>

### I.5.1 規模無法回答提交問題

Kaplan、Hoffmann、Hooker 與 Sutton 描述了損失與提案能力如何隨規模變化。更大的提案器仍可能生成一個不滿足 `Vdot <= epsilon` 的動作。將該提案器置於證書之後，是在證據表明規模有效之處使用規模，並在規模無從置喙之處使用謂詞。苦澀教訓所反對的，是那些阻礙學習的固化人工特徵，而非要求刪除安全謂詞。若未來某項結果表明，無約束策略能以更低的分析代價和相同的任務誤差透過同等的誤允許測試，則 NI-3 對該門控機制的工程偏好在該物件上將有所削弱。然而，提案與許可之間的邏輯區分將依然成立。

<div id="52-natural-language-and-mcp-are-transport-and-proposal" class="anchor-alias" aria-hidden="true"></div>
<div id="i52-natural-language-and-mcp-are-transport-and-proposal" class="anchor-alias" aria-hidden="true"></div>

### I.5.2 自然語言與 MCP 是傳輸與提案機制

MCP 解決了發現與呼叫形態的問題。System One 在無需自由生成的情況下解決了部分決策問題。兩者均非 `energy_ok`。NI-6 中的演示展示了一個不呼叫執行器的拒絕示例。生產部署可能繞過介面卡。此處的主張並非協議使繞過成為不可能，而是：若不可逆效果需具備可審計性，則許可權必須作為獨立記錄存在。

<div id="53-strong-linguistic-determinism-is-not-the-claim" class="anchor-alias" aria-hidden="true"></div>
<div id="i53-strong-linguistic-determinism-is-not-the-claim" class="anchor-alias" aria-hidden="true"></div>

### I.5.3 強語言決定論並非本文主張

語言決定思維的強假設並非前提。操作性陳述是局部的。在此模式中，未附透過證書的提交不構成成功記錄。無型別的置信字串可與成功標誌並儲存儲，但仍使原因處於未陳述狀態。列舉型別消除了這一特定歧義，而非描述人類認知。

<div id="54-formalism-can-be-wasteful-this-predicate-is-small" class="anchor-alias" aria-hidden="true"></div>
<div id="i54-formalism-can-be-wasteful-this-predicate-is-small" class="anchor-alias" aria-hidden="true"></div>

### I.5.4 形式化方法可能代價高昂，本謂詞規模較小

在每個步驟都要求對整個智慧體進行證明，將會佔據絕大部分預算。參考文獻對一個邊界進行了形式化。只讀呼叫可繞過此要求。Safe 殘差是一個不動點不等式，而非一般性的 SMT 查詢。在所述常數條件下，NI-2 的分析性片段能量為 8.6795e-10 焦耳。該值無法表示為生成模型板級能量的某個分數，因為該對比並未經過實測。在真實智慧體工作負載下，提案焦耳與門控焦耳之間的分配並未出現在結果中。在此得到驗證之前，成本方面的異議對於這一玩具門控而言已得到解答，但對於大型證書而言仍是一個懸而未決的問題。

<div id="55-a-wrong-model-with-a-green-light-is-a-real-failure" class="anchor-alias" aria-hidden="true"></div>
<div id="i55-a-wrong-model-with-a-green-light-is-a-real-failure" class="anchor-alias" aria-hidden="true"></div>

### I.5.5 模型錯誤而綠燈放行是真實的失效情形

若 `V` 並非該裝置的能量函式，則 `energy_ok` 可在裝置並不安全的情況下為真。參考文獻中所採用的緩解措施包括：在玩具系統上設定連續孿生體、引入獨立的原因碼，以及拒絕將機率視為證書。未採用的緩解措施則包括：擾動輸入-狀態穩定性、經驗證的吸引域，或 Leung 與 Paré 所研究的那類貝葉斯可信度預算。NI-4 是兩份受認可證書相互矛盾的證據。這一矛盾是為該謂詞命名的理由，而非在各自測試範圍之外信任其中任何一份的理由。

<div id="56-prior-certificate-theory-is-not-duplicated-here" class="anchor-alias" aria-hidden="true"></div>
<div id="i56-prior-certificate-theory-is-not-duplicated-here" class="anchor-alias" aria-hidden="true"></div>

### I.5.6 本文不重複已有證書理論

Ames、Alshiekh、Dawson 以及執行時監控相關文獻已對濾波器與監控器作出定義。NI-1 的新增貢獻在於：將乘積記錄、LUT 匯出與工具執行器的組合納入同一參考框架之中。在集合不變性方面，凡玩具屏障優於現有方法之處，論文均已明確指出（NI-4、NI-5）。當 `cbf_ok` 謂詞為所需條件時，組合即以該謂詞作為另一合取項。這並非聲稱 LUT 計算了 Ames 二次規劃。

<div id="57-predictors-and-specialized-inference-chips" class="anchor-alias" aria-hidden="true"></div>
<div id="i57-predictors-and-specialized-inference-chips" class="anchor-alias" aria-hidden="true"></div>

### I.5.7 預測器與專用推理晶片

世界模型能夠減少部分預測誤差，但仍會留有殘差。專用推理裝置改變了提案的成本結構。供應商吞吐量資料在經獨立計量裝置復現之前，僅為供應商自報資料。門控的職責在於不可逆分支的執行。若某裝置的唯一介面為令牌流，則在執行器或不可逆工具執行之前，提交記錄仍須儲存於某處。

<div id="58-analytical-joules-are-not-a-costume-for-watts" class="anchor-alias" aria-hidden="true"></div>
<div id="i58-analytical-joules-are-not-watts" class="anchor-alias" aria-hidden="true"></div>

### I.5.8 解析焦耳數不等於瓦特數

Section I.3.4 中的常數是選取的工程數值。它們使得計數在倉庫內部可比。它們並未針對 Artix-7 電源進行校準。將其報告為板上瓦特將是錯誤的測量報告。正確的報告是已有的：計算操作計數；對焦耳進行分析建模；板上焦耳僅來自 KV260 測量儀，並單獨歸檔。Section I.3.7 的 Stage B 使相同模型可在瀏覽器中檢查，地址為 <https://research.openie.dev/living/fpga-sim/>。它並未改變測量類別。KV260 的 rung 對其執行的 fabric 起作用。

<div id="6-limits-and-threats-to-validity" class="anchor-alias" aria-hidden="true"></div>
<div id="i6-limits-and-threats-to-validity" class="anchor-alias" aria-hidden="true"></div>

## I.6. 侷限性與效度威脅

內部效度。Seed-1 是一個初始條件。Safe 網格較大，但仍是一個經過選擇的邊界框和一個經過選擇的 epsilon。蒙特卡洛樣本在閾值附近對設計者選擇施壓的邊界進行壓力測試。不同的 epsilon 或不同的物件標識會使數值結論失效，直至重新執行。對比測試中的 CBF 是在同一 crate 中實現的能量集不等式，並非來自 Ames 參考實現的獨立編碼求解器。分歧具有參考價值，但尚未建立與文獻程式碼的絕對排名。

構造效度。以提交次數作為效用指標並不能衡量任務成功與否。誤允許是針對一個具名預言機定義的。一個系統可以同時滿足預言機安全和檢查安全（對 `Vdot <= epsilon` 的誤允許次數為零），但仍可能不滿足集合安全（`h >= 0`），NI-4 對此有所展示。將"安全"視為單一概念的讀者將會誤讀該表格。

外部效度。兩個物件均為玩具模型，不涉及機械臂、四旋翼飛行器或人在迴路的試驗。MCP 演示未呼叫網路，Verilog 為模擬執行，瀏覽器儀器以 B 階段模擬形式交付。Alchitry Pt V2 在決策上與之一致，且未計量。KV260 的讀數為板級開環讀數，供應商邏輯單元數量未在此處得到確認。

測量效度。分析常數可被編輯為任意量級。在此類常數下，與 Horowitz 皮焦耳表、Landauer 界限或供應商每焦耳令牌數的比較均無效。KV260 的執行梯級是在規定工作負載下的板級計量讀數，閉環執行期間的核心電源軌讀數是缺失的測量項。佈局佈線後工具功耗屬於第三類，仍非計量讀數，且未作為結果報告。

統計報告。凡 `RESULTS.md` 給出均值和標準差之處，本文均予以引用，不新增未經計算的置信區間。多種子覆蓋為對比測試及硬門基準測試報告分佈上的五個種子，這不構成大樣本宣告。

未宣告事項。以下內容不屬於研究結果：矽晶片焦耳領先地位；在 Landauer 界限附近執行；等效大腦功耗；在延遲上優於 System One；在世界模型基準測試上取得勝利；強語言決定論；以提交次數認定"智慧"。

證偽條件。若在所述 crate 修訂版上執行所述命令未能列印相應計數，則 NI-2 為假。若 Safe v2 測試在所述網格上報告誤允許，則 NI-3 為假。若演示檔案中的拒絕用例得以執行，則 NI-6 為假。若模式與執行時發生分歧，則 NI-1 為假。若 B 階段模擬器在種子 1 上與 A 階段結果不一致，則其自身驗收測試失敗。若未來的計量儀器在未進行校準研究的情況下將板級能量歸因於分析數值，則不能視為對分析模型的確認。

<div id="7-conclusion" class="anchor-alias" aria-hidden="true"></div>
<div id="i7-conclusion" class="anchor-alias" aria-hidden="true"></div>

## I.7. 結論

本文將提交決策定義為對 LUT 允許位和能量謂詞的合取證書，可選障礙，並展示了在不可逆效應之前發出決策的軟體參考。在報告的擺實驗中，Safe 固定點規則在所述測試集上對其連續 oracle `Vdot <= epsilon` 的零誤報，代價是 209,261 次決策中出現 79 次誤拒。在報告的比較中，該 oracle 與集合不變性不同。種子 1 執行的分析情節能量在已釋出常數下為 8.6795e-10 焦耳。MCP 演示中的工具拒絕不呼叫執行器。Verilog 檢查是模擬。瀏覽器 WASM 和 WebGPU 儀器可在 https://research.openie.dev/living/fpga-sim/ 獲得，以便在無需板卡的情況下檢查相同決策。它仍然是模擬，而非 DUT 結果。Alchitry Pt V2 在種子 1 的每一次決策上都與軟體一致，並保持未計量。KV260 在板級對門佈線進行計量：在 25 MHz 時每個八通道門週期 11,428 pJ。參考是測量得到的軟體製品和板級計量的佈線。閉環晶片焦耳是下一步測量。

<div id="references" class="anchor-alias" aria-hidden="true"></div>
<div id="i-references" class="anchor-alias" aria-hidden="true"></div>

## I. 參考文獻

Simon, H. A., and Kadane, J. B. Optimal problem-solving search: all-or-none solutions. Artificial Intelligence 6(3), 235-247, 1975. https://doi.org/10.1016/0004-3702(75)90002-8

Alshiekh, M., Bloem, R., Ehlers, R., Konighofer, B., Niekum, S., and Topcu, U. Safe reinforcement learning via shielding. arXiv:1708.08611.

Ames, A. D., Coogan, S., Egerstedt, M., Notomista, G., Sreenath, K., and Tabuada, P. Control barrier functions: theory and applications. European Control Conference, 2019. https://doi.org/10.23919/ECC.2019.8796030

Amodei, D., and Hernandez, D. AI and compute. OpenAI, 2018. https://openai.com/index/ai-and-compute/

Anthropic. Introducing the Model Context Protocol. https://www.anthropic.com/news/model-context-protocol

Bacellar, A., et al. Differentiable weightless neural networks. arXiv:2410.11112.

Bauer, A., Leucker, M., and Schallhart, C. Runtime verification for LTL and TLTL. ACM Transactions on Software Engineering and Methodology 20(4), 14, 2011. https://doi.org/10.1145/2000799.2000800

Bennett, C. H. Logical reversibility of computation. IBM Journal of Research and Development, 1973. https://doi.org/10.1147/rd.176.0525

Brillouin, L. Science and Information Theory. Academic Press, 1956.

Chaitin, G. J. Algorithmic information theory. IBM Journal of Research and Development, 1977. https://doi.org/10.1147/rd.214.0350

Chen, Z., Kang, M., and Li, B. ShieldAgent: Shielding Agents via Verifiable Safety Policy Reasoning. ICML 2025 (PMLR v267). arXiv:2503.22738. https://proceedings.mlr.press/v267/chen25ae.html

Chollet, F. On the measure of intelligence. arXiv:1911.01547.

Convai Innovations. Laya model card. https://huggingface.co/convaiinnovations/laya

Cover, T. M., and Thomas, J. A. Elements of Information Theory, 2nd ed. Wiley, 2006. https://doi.org/10.1002/047174882X

Dawson, C., Gao, S., and Fan, C. Safe control with learned certificates: a survey of neural Lyapunov, barrier, and contraction methods. arXiv:2202.11762.

Engelbart, D. C. Augmenting human intellect: a conceptual framework. 1962. https://www.dougengelbart.org/pubs/augment-3906-Framework.html

Falcone, Y. You should better enforce than verify. Runtime Verification (RV 2010), Lecture Notes in Computer Science 6418, 89-105. Springer, 2010. https://doi.org/10.1007/978-3-642-16612-9_9

Garcia-Molina, H., and Salem, K. Sagas. Proceedings of ACM SIGMOD 1987, 249-259. https://doi.org/10.1145/38713.38742

Gray, J. Notes on data base operating systems. In Operating Systems: An Advanced Course, Lecture Notes in Computer Science 60, 393-481. Springer, 1978. https://doi.org/10.1007/3-540-08755-9_9

Greydanus, S., Dzamba, M., and Yosinski, J. Hamiltonian neural networks. arXiv:1906.01563.

Ha, D., and Schmidhuber, J. World models. arXiv:1803.10122.

Hafner, D., Pasukonis, J., Ba, J., and Lillicrap, T. Mastering diverse domains through world models. arXiv:2301.04104.

Henzinger, T. A., Kueffner, K., and Yu, E. Formal verification of neural certificates done dynamically. arXiv:2507.11987. https://arxiv.org/abs/2507.11987

Hestness, J., et al. Deep learning scaling is predictable, empirically. arXiv:1712.00409.

Hoffmann, J., et al. Training compute-optimal large language models. arXiv:2203.15556.

Hooker, S. The hardware lottery. arXiv:2009.06489. Communications of the ACM, 2021. https://doi.org/10.1145/3467017

Horowitz, M. Computing's energy problem (and what we can do about it). IEEE International Solid-State Circuits Conference, 2014. https://doi.org/10.1109/ISSCC.2014.6757323

Iverson, K. E. Notation as a tool of thought. Communications of the ACM, 1980. https://dl.acm.org/doi/10.1145/358896.358899

Jaynes, E. T. Information theory and statistical mechanics. Physical Review 106, 620, 1957. https://doi.org/10.1103/PhysRev.106.620

Kang, S., Yu, T., and Hwang, S. J. PolicyGuide: from guarding one action to guiding the whole workflow for policy-compliant LLM agents. arXiv:2608.19861. https://arxiv.org/abs/2608.19861

Kaplan, J., et al. Scaling laws for neural language models. arXiv:2001.08361.

Kay, A. A personal computer for children of all ages. 1972. https://worrydream.com/refs/Kay_1972_-_A_Personal_Computer_for_Children_of_All_Ages.pdf

Klein, G., et al. seL4: formal verification of an OS kernel. Proceedings of SOSP 2009, 207-220. https://doi.org/10.1145/1629575.1629596

Kolmogorov, A. N. Three approaches to the quantitative definition of information. 1965. English: International Journal of Computer Mathematics, 1968. https://doi.org/10.1080/00207166808803030

Kuon, I., and Rose, J. Measuring the gap between FPGAs and ASICs. IEEE Transactions on Computer-Aided Design 26(2), 203-215, 2007. https://doi.org/10.1109/TCAD.2006.884574

Landauer, R. Irreversibility and heat generation in the computing process. IBM Journal of Research and Development, 1961. https://doi.org/10.1147/rd.53.0183

Laya. System One models and typed decision engines (comparison table, checked 2 October 2026). https://laya-ai.com/system-one-models

LeCun, Y. Path towards autonomous machine intelligence / JEPA discussion. Meta AI blog. https://ai.meta.com/blog/yann-lecun-advances-in-ai-research/

LeCun, Y., Chopra, S., Hadsell, R., Ranzato, M., and Huang, F. J. A tutorial on energy-based learning. 2006. http://yann.lecun.com/exdb/publis/pdf/lecun-06.pdf

Lee, L. Notational intelligence. 2022. https://thesephist.com/posts/notation/

Leung, C. H., and Paré, P. E. Bayesian safety guarantees for port-Hamiltonian systems with learned energy functions. arXiv:2512.24493.

Levy, W. B., and Calvert, V. G. Cerebral cortical communication overshadows computational energy-use, but these combine to predict synapse number. arXiv:2102.06273.

Ligatti, J., Bauer, L., and Walker, D. Edit automata: enforcement mechanisms for run-time security policies. International Journal of Information Security 4, 2-16, 2005. https://doi.org/10.1007/s10207-004-0046-8

Ma, S., et al. The era of 1-bit LLMs: all large language models are in 1.58 bits. arXiv:2402.17764.

Manek, G., and Kolter, J. Z. Learning stable deep dynamics models. arXiv:2001.06116.

Matuschak, A., and Nielsen, M. How can we develop transformative tools for thought? https://numinous.productions/ttft/

Mead, C. Neuromorphic electronic systems. Proceedings of the IEEE, 1990. https://doi.org/10.1109/5.58356

Necula, G. C. Proof-carrying code. Proceedings of the 24th ACM SIGPLAN-SIGACT Symposium on Principles of Programming Languages (POPL '97), 106-119, 1997. https://doi.org/10.1145/263699.263712

Petersen, F., et al. Deep differentiable logic gate networks. arXiv:2210.08277.

Qiao, Y., Chen, Z., Zhang, Y., Wang, Y., et al. TeLLMe: an energy-efficient ternary LLM accelerator for prefilling and decoding on edge FPGAs. arXiv:2504.16266.

Roth, F., et al. Stable port-Hamiltonian neural networks. arXiv:2502.02480.

Saltzer, J. H., and Schroeder, M. D. The protection of information in computer systems. Proceedings of the IEEE 63(9), 1278-1308, 1975. https://doi.org/10.1109/PROC.1975.9939

Sanchez, C., et al. A survey of challenges for runtime verification from advanced application domains. arXiv:1811.06740.

Sandberg, A. Energetics of the brain and AI. arXiv:1602.04019.

Schneider, F. B. Enforceable security policies. ACM Transactions on Information and System Security 3(1), 30-50, 2000. https://doi.org/10.1145/353323.353382

Sha, L. Using simplicity to control complexity. IEEE Software 18(4), 20-28, 2001. https://doi.org/10.1109/MS.2001.936213

Shannon, C. E. A mathematical theory of communication. Bell System Technical Journal, 1948. https://doi.org/10.1002/j.1538-7305.1948.tb01338.x

Shannon, C. E. Coding theorems for a discrete source with a fidelity criterion. IRE National Convention Record, 1959.

Shi, T., He, J., Wang, Z., et al. Progent: Securing AI Agents with Privilege Control. arXiv:2504.11703. https://arxiv.org/abs/2504.11703

Solomonoff, R. J. A formal theory of inductive inference, parts I and II. Information and Control, 1964.

SparkFun. Alchitry Pt V2 product page. https://www.sparkfun.com/alchitry-pt-v2.html

Sutskever, I. An observation on generalization. Simons Institute talk, 2023. https://www.youtube.com/watch?v=AKMuA_TVz3A

Sutton, R. The bitter lesson. 13 March 2019. http://www.incompleteideas.net/IncIdeas/BitterLesson.html

Texas Instruments. INA260 precision digital current and power monitor, data sheet. https://www.ti.com/lit/ds/symlink/ina260.pdf

TypeSafe AI. Introducing System One Models and Jev. 15 September 2026. https://typesafe.ai/blog/introducing-system-one-models-and-jev

Umuroglu, Y., et al. LogicNets. arXiv:2004.03021.

Victor, B. Inventing on principle. 2012. https://www.youtube.com/watch?v=PUv66718DII

Victor, B. Media for thinking the unthinkable. https://worrydream.com/MediaForThinkingTheUnthinkable/

Wang, H., Poskitt, C. M., and Sun, J. AgentSpec: customizable runtime enforcement for safe and reliable LLM agents. arXiv:2503.18666. https://arxiv.org/abs/2503.18666

Wei, J., et al. T-MAC. arXiv:2407.00088.

Xiang, Z., Zheng, L., Li, Y., Hong, J., et al. GuardAgent: safeguard LLM agents by a guard agent via knowledge-enabled reasoning. arXiv:2406.09187. https://arxiv.org/abs/2406.09187

Yu, E., Žikelić, Đ., and Henzinger, T. A. Neural control and certificate repair via runtime monitoring. AAAI 2025. https://doi.org/10.1609/aaai.v39i25.34840 (arXiv:2412.12996).

Local measurement record: `artifacts/RESULTS.md` in the `wca-lut-edge` software reference. KV260 meter record: `artifacts/stage-c/wca-kv260-meter/` (protocol, claim status, A/B/A logs and summaries). Schema examples: `artifacts/schemas/wca.commit.v1/examples/`. Demo: `artifacts/mcp_gate_demo.json`.

<div id="appendix-a-reproducibility" class="anchor-alias" aria-hidden="true"></div>
<div id="i-appendix-a-reproducibility" class="anchor-alias" aria-hidden="true"></div>

## I. 附錄 A. 可復現性

用於生成所引日誌的工作站路徑：`wca-lut-edge` 樹，Rust 1.98，如 `RESULTS.md` 中所記錄。日常命令：

```text
cargo test -p wca-commit
cargo run --release --bin wca-soc-loop -- \
  --steps 16 --init-theta 1.5 --init-omega 3.0 --seed 1
cargo run --release --bin wca-soc-loop -- \
  --steps 16 --init-theta 1.5 --init-omega 3.0 --seed 1 --safe-ph
cargo run --release --bin wca-ph-tighten -- --grid 21 --out artifacts/ph_tighten_report.json
cargo run --release --bin wca-cbf-bakeoff -- --out artifacts/cbf_bakeoff_report.json
cargo run --release --bin wca-lyap-plant -- --out artifacts/lyap_plant_report.json
cargo run --release --bin wca-mcp-gate -- --demo
cargo run --release --bin wca-tlmm-scale -- --out artifacts/tlmm_scale_report.json
```

Icarus Verilog 版本為 12.0，詳見 `RESULTS.md` 中的環境說明。RTL 檢查均為模擬結果。請勿將分析所得焦耳值視為板級功耗。

板級結果標誌僅對 KV260 階段 C 第 1 至第 3 梯級為真（第 I.3.7 節），屬板級測量。本文其餘所有結果均為模擬或分析結果。

<div id="appendix-b-browser-fpga-emulator-architecture-to-build" class="anchor-alias" aria-hidden="true"></div>
<div id="i-appendix-b-browser-fpga-emulator-architecture" class="anchor-alias" aria-hidden="true"></div>

## I. 附錄 B. 瀏覽器 FPGA 模擬器：體系結構

本附錄描述了 Stage B 模擬器的架構，執行地址為 <https://research.openie.dev/living/fpga-sim/>。下面的 Seed-1 協議數字來源於針對 Stage A 金色模型的 WASM 執行結果。

模組。

1. `decision_core`。純函式已由 Rust 證書、植物步驟和焦耳累加器表示。無需檔案系統，也不需要執行緒。目標 `wasm32-unknown-unknown`。
2. `lut_image`。與 Verilog 路徑載入的記憶體映像相同（`artifacts/fpga/wca_allow_lut.mem` 及其後續檔案）。瀏覽器副本必須與用於 Icarus 檢查的檔案雜湊匹配。
3. `trace`。固定模式：步驟索引、狀態、`u`、`lut_allow`、`energy_ok`、`cbf_ok`、原因碼、分析焦耳增量、植物動作。欄位名稱與 `wca.commit.v1` 完全相同，因而可以將轉儲與 crate 的 JSON 進行差異比較。
4. `webgpu_view`。裝置、佇列以及用於 LUT 和跟蹤的儲存緩衝區。著色器繪製允許和拒絕。第二次排程可以在網格上對映 Safe 剩餘。緩衝區用於檢查，並非功率模型。
5. `workstation_oracle`。Icarus 仍然是 RTL 參考。瀏覽器不取代它。WASM 與 Rust 二進位之間的不一致導致構建失敗。WASM 與 Icarus 在共享 LUT 映像上的不一致也導致構建失敗。兩者的比較均不涉及瓦特。

接受測試。Seed-1 測試透過（第 I.3.7 節）。其餘測試為模組的指定檢查。

- Seed-1，16 步，初始 theta 1.5，omega 3.0：已提交 1，已拒絕 15，分析焦耳 8.6795e-10，匹配 NI-2。
- Safe 網格冒煙：在已釋出的 209,261 決策測試子集上 false allow 為 0，匹配 NI-3 的方向。
- MCP 拒絕向量：執行器呼叫計數為 0，匹配 NI-6。
- 單元測試：WebGPU 緩衝區回讀等於 WASM 跟蹤。如果回讀不可用，頁面必須顯示 GPU 路徑未確認跟蹤，CPU WASM 跟蹤仍為結果。

板卡 **joules** 的物理後續。Stage C 已在 Alchitry Pt V2 上使用 UART 決策協議程式設計了閉環提交門；板卡仍未配備板載焦耳計。使用 USB 線上功率計或在 5 V 軌上使用分流電阻加示波器，在宣告的工作負載下，可實現板卡測量的焦耳。Vivado / 後 PAR 估算並非該計量。供應商的邏輯單元和儲存資料仍保持為供應商資料。參見 [/living/fpga-sim/alchitry/#energy](/living/fpga-sim/alchitry/#energy)。

模擬器不在範圍內的內容：在瀏覽器中訓練 DiffLogic 以及從著色器估算 Artix-7 動態功耗。

<div id="part-ii" class="anchor-alias" aria-hidden="true"></div>
<div id="mixture-of-limits-navigation-law-for-computer-intelligence" class="anchor-alias" aria-hidden="true"></div>
<div id="part-ii-the-cascade-mixture-of-limits" class="anchor-alias" aria-hidden="true"></div>

## 第 II 部分. 級聯策略（限制混合）

<div id="mol-abstract" class="anchor-alias" aria-hidden="true"></div>
<div id="ii1-the-rule" class="anchor-alias" aria-hidden="true"></div>

## II.1. 規則

一項任務由其狀態 $z$ 上的完備性謂詞 $C(z) \in \{0, 1\}$ 給定。**齒輪**是可能完成任務的機制：查詢（讀取已儲存的經驗證值）、公式（求值封閉形式）、求解器（執行搜尋、最佳化器或以證書結算）或模型（執行已學習的生成器）。齒輪 $i$ 具有透過機率 $p_i$，即其在該任務類上達到 $C(z) = 1$ 的機率，以及以焦耳（J）為單位的期望能耗 $c_i$。

任務的**下限**是某一齒輪策略以不超過 $\delta$ 的失敗機率達到 $C(z) = 1$ 所需的最小期望能耗，等於第 0.2 節中的 $J^*$。**平臺區**是超出下限後的支出區域：一旦 $C(z) = 1$，任何進一步的計算均無法提升 $C$，因此額外的焦耳在既定目標上毫無收益。

**限制混合**規則如下：按使首次完成的期望能耗最小化的順序依次嘗試各齒輪，在第一個完成 $C(z)$ 的齒輪處停止，當下一個齒輪將超出預算或無法改變決策時，以收據拒絕。查詢 → 公式 → 求解器 → 模型為標準順序。該順序僅在第 II.2 節推導的條件下最優。每次完成均經由第一部分的記錄：提議、認證、提交或拒絕、收據。

**模型的位置。** 模型置於最後是一種試驗順序，而非對模型能力的裁定。Snell 等人（2024）表明，測試時計算的計算最優排程在效率上比 best-of-N 高出 4 倍以上，且在某些問題上測試時計算可替代更大的模型。該結果涉及模型齒輪內部的排程，其與其他齒輪一樣以焦耳計價。模型齒輪在更廉價的齒輪無法完成 $C(z)$ 時開啟，當這些齒輪的通過率過低以至於無法覆蓋其失敗成本時，模型齒輪優先開啟。

圖 2 繪製了某一任務的下限與平臺區。

![針對某一任務，經驗證進展與支出關係的示意圖。隨著級聯從查詢升級至公式再至求解器，進展呈階梯式上升；求解器完成任務，標記下限。超出下限後，模型階段增加支出但無進一步經驗證進展，即資訊價值為零的平臺區。](/figures/gates/mol-plateau.svg)

*圖 2. 某一任務上的限制混合。示意圖，非實測資料。另提供 [PNG 副本](/figures/gates/mol-plateau.png)。*

**限制混合不是專家混合。** 專家混合（MoE）路由在單一生成模型內部選擇引數（Shazeer 等，2017；Fedus 等，2022）。限制混合則在各齒輪之間選擇是否支出以及在何處支出，MoE 模型可作為其模型齒輪。

| | MoE | 限制混合 |
|---|---|---|
| 選擇發生的位置 | 單一模型內部 | 跨齒輪，在任何模型執行之前 |
| 選擇的物件 | 執行哪些引數 | 哪個齒輪完成，或拒絕 |
| 成功標準 | 下一詞元似然 | $C(z) = 1$，經認證的提交及收據 |
| 拒絕 | 非原生結果 | 帶收據的型別化結果 |

<div id="ii2-expected-energy-of-a-cascade-and-the-optimal-order" class="anchor-alias" aria-hidden="true"></div>

## II.2. 級聯的期望能量與最優排序

**兩個齒輪。** 設輕齒輪 L 的透過機率為 $q_L$，能量為 $c_L$，其後接一個始終透過的重齒輪 H，能量為 $c_H$。先嚐試 L 的期望代價為 $c_L + (1 - q_L)\,c_H$，先嚐試 H 的期望代價為 $c_H$。因此，L 優先當且僅當

$$
c_L + (1 - q_L)\,c_H < c_H \iff c_L < q_L\, c_H .
$$

例如，一次代價為 $c_L = 10^{-9}$ J 的查詢在 $q_L = 0.3$ 的任務上透過，置於代價為 $c_H = 10$ J 的模型呼叫之前，每個任務期望節省 $q_L c_H - c_L \approx 3$ J。若 $q_L$ 低於 $c_L / c_H = 10^{-10}$，則順序反轉。

**多個齒輪。** 對於 $n$ 個齒輪依次嘗試直至首次透過，各結果相互獨立，順序 $\sigma$ 的期望能量為

$$
\mathbb{E}[J_\sigma] = \sum_{k=1}^{n} c_{\sigma(k)} \prod_{j<k} \bigl(1 - p_{\sigma(j)}\bigr).
$$

交換相鄰兩個齒輪 $a$ 與 $b$ 的順序，該求和式的變化量等於兩項共同因子乘以 $(c_a + (1-p_a)c_b) - (c_b + (1-p_b)c_a) = c_a p_b - c_b p_a$。因此，$a$ 應先於 $b$ 當且僅當 $p_a / c_a > p_b / c_b$，最優順序按 $p_i / c_i$ 降序排列齒輪（Simon 與 Kadane，1975）。當且僅當較廉價的齒輪同時具有更高的每焦耳透過機率時，最廉價優先才是最優策略。若該條件不滿足，級聯從較重的齒輪開始。在預算約束下，失敗的輕量嘗試所消耗的焦耳數已不可收回，因此能夠估計每任務 $p_i / c_i$ 的選擇器可以關閉固定順序無法關閉的任務。

**物理下界。** 任何在溫度 $T$ 下不可逆地擦除 $n$ 位元的齒輪，至少耗散

$$
E_{\text{Landauer}}(n, T) = n\, k_B T \ln 2, \qquad k_B = 1.380649 \times 10^{-23}\ \text{J/K},
$$

即在 300 K 時每位元 $2.87 \times 10^{-21}$ J（Landauer，1961；Bennett，1973，關於可逆極限）。實測 CMOS 操作的代價約為：45 nm 工藝下 32 位浮點加法約 0.9 pJ，DRAM 訪問約 1 至 2 nJ（Horowitz，2014，論文正文；全體會議幻燈片給出 64 位訪問為 1.3 至 2.6 nJ），比該下界高出八到十二個數量級。常被引用的每次 32 位 DRAM 讀取 640 pJ 並未出現在該論文或其幻燈片中，本文亦不採用此數值。因此，收據上的 Landauer 數值是一個標註的下界，而非任何測量結果。

**目錄代價模型。** 在齒輪執行之前，軟體將其參考定價為

$$
E_{\text{est}}(x) = \theta(D)\,\mu(S, V),
$$

其中 $\theta(D)$（無量綱）隨動作 $x$ 的難度類別 $D$ 縮放，$\mu(S, V)$（J）為原語 $S$ 在硬體檢視 $V$ 下的目錄能量。兩者均為已宣告的目錄常數，因此 $E_{\text{est}}$ 是用於排列齒輪順序的估計值，既非源自物理推導，也不作為測量結果報告。在關閉任務的系統之間進行排名時，使用實測焦耳數（第 0.2 節）。

<div id="ii3-stopping-conditions" class="anchor-alias" aria-hidden="true"></div>

## II.3. 停止條件

**資訊價值。** 設 $B$ 為某決策的收益，$x$ 為當前資訊狀態，$y$ 為進一步的觀測或計算，$c(y)$ 為其能量，$\lambda$ 為收益與焦耳之間的換算率。淨價值為

$$
\Delta(x, y) = \mathbb{E}[B \mid x, y] - \mathbb{E}[B \mid x] - \lambda\, c(y)
$$

（Howard, 1966；Russell and Wefald, 1991）。當 $\Delta \le 0$ 時，該規則拒絕升級。一旦 $C(z) = 1$，對於該任務上任意進一步的 $y$，前兩項相等，因此 $\Delta = -\lambda c(y) < 0$，隨即觸發停止。

**語法覆蓋。** 設 $G$ 為 Lookup、Formula 與 Solver 可用的已驗證推導集合。當存在推導 $q \vdash_G a$ 時，查詢 $q$ 被覆蓋。當 $q$ 被覆蓋時，Model 齒輪不會被開啟，因為被覆蓋的齒輪以機率 1 透過且能量低於 Model 齒輪，故依據第 II.2 節的雙齒輪不等式，其優先執行並關閉任務。當 $q$ 未被覆蓋且策略禁止使用 Model 齒輪時，該規則拒絕。

**求解拒絕。** 搜尋低能量配置的 Solver 齒輪，要麼到達經認證的不動點（提交），要麼報告其在預算範圍內無法收斂（拒絕）。

軟體參考中的具名拒絕原因：

| 原因 | 條件 |
|---|---|
| `voi` | 對每個可用的下一步均有 $\Delta \le 0$ |
| `grammar` | 未被覆蓋且不允許使用 Model 齒輪 |
| `energy` | 下一齒輪的估計能量超出剩餘預算 |
| `efa_certificate` | 提交前證書校驗失敗 |
| `settle_refuse` | Solver 在預算範圍內未能收斂 |
| `primitive_gap` | 所需原語在目錄中缺失 |
| `safety` | 能力檢查拒絕該操作 |

<div id="ii4-provenance-and-receipts" class="anchor-alias" aria-hidden="true"></div>

## II.4. 來源追溯與收據

每條答覆均附帶一個**回放類別**，說明其生成方式：`Deterministic`（查詢、公式或經認證的求解器）、`RetrievedCited`、`Composed` 或 `ModelGenerated`。型別系統禁止提升類別等級：`ModelGenerated` 不得被改寫為 `Deterministic`。收據上的能耗攜帶三種標籤之一：**Estimated**（目錄值、Landauer 值或指令燃料值）、**Unmetered**（無讀數）或 **Metered**（某具名儀表返回了讀數）。除非儀表返回讀數，否則軟體參考實現不設定 `measured_j`。本文將參考實現所導航的原語目錄（按族分組）稱為**週期棧**（Periodic Stack）；每個單元格的狀態為 Present（已實現）或 Gap（缺失）。

<div id="ii5-software-reference" class="anchor-alias" aria-hidden="true"></div>

## II.5. 軟體參考實現

軟體參考實現 `mixture-of-limits`（Apache-2.0 或 MIT 許可）附帶一個測試工具 `cargo run -p mol-cli -- prove`，該工具對每項準則列印 `VERIFIED` 並以退出碼 0 結束。工作區測試套件（`cargo test --workspace`）透過（P0），測試工具以退出碼 0 結束（P1）。標記為已驗證的準則意味著存在相應實現且該實現透過了其所述規範；這既非定理，亦非獨立復現，也非能耗測量。截至 2026 年 10 月 2 日的執行結果，測試工具列印了 43 條 `VERIFIED` 準則（此數字取代了此前約 29 條的統計）；下表逐項列出 P2 至 P24，II.5.1 至 II.5.3 描述了此後新增的乘積間隙準則 A11 至 A14。其餘準則未在本文中逐項列出，詳見軟體參考實現的 `PLAN.md` 及 `product/ACCEPTANCE`。

<div id="6-prove--claim-map" class="anchor-alias" aria-hidden="true"></div>

| 證明編號 | 準則 | 宣告編號 | 宣告 | 範圍說明 | 測量 |
|---|---|---|---|---|---|
| 證明號 | 標準 (PLAN) | 論文主張編號 | 主張（單句） | 軟體參考 / 範圍說明 | 測量 |
|---|---|---|---|---|---|
| P2 | 確定性關閉（雙執行） | `claim.mol.deterministic_close` | 相同的請求產生相同的提交/拒絕 + 限制標識。 | 無 | 未計量 |
| P3 | 公式/查詢關閉（無模型） | `claim.mol.formula_lookup_no_model` | Landauer / 單位轉換在查詢或公式時關閉提交；模型從未回答。 | 無 | 未計量 / 估計（收據上的 Landauer 下限） |
| P4 | 當 `!allow_model` 時的 VoI 拒絕 | `claim.mol.voi_refuse` | 自由形式請求 → 拒絕 `voi`。 | 無 | 未計量 |
| P5 | 結算提交 + 結算拒絕 | `claim.mol.settle_ternary` | 三元結算 → 提交；`will not settle` → 拒絕 `settle_refuse`。 | 軟體參考結算存根；無 VM / FPGA | 未計量 |
| P6 | 在分歧時的證書拒絕 | `claim.mol.efa_certificate_refuse` | 公式 + `diverge` → 拒絕 `efa_certificate`。 | 樹內證書 | 未計量 |
| P7 | 能力預設拒絕變異 | `claim.mol.capability_deny_mutate` | `AutomateGate::default().gate(Mutate)` → 拒絕。 | 無 | 未計量 |
| P8 | 收據標籤 | `claim.mol.receipt_honesty` | 軟體參考：`measured_j=None`，估計標記為（`EstimateKind`）。 | 實時 RAPL/NVML 預設關閉 超出範圍 | 未計量 / 估計 |
| P9 | `ModelGenerated` 不導致 `Deterministic` | `claim.mol.replay_no_strengthen` | `TypedAnswer::weaken_to` 返回 `ReplayCoercion`。 | 無 | 無 |
| P10 | 週期性堆疊實時目錄導航 | `claim.mol.stack_live_catalog` | 家族 + 當前 + 規模 → 在查詢時提交；258 個實時查詢/公式/求解/導航齒輪。 | μ 校準 + 矽硬體 超出範圍；軟體參考證明中的 Gap 模擬 | 未計量 |
| P11 | 透過登錄檔探測的 `primitive_gap` | `claim.mol.primitive_gap` | Gap 標記 `physical_settle` + 名稱缺失 → 拒絕 `primitive_gap`（非僅字串）。 | 無 | 未計量 |
| P12 | μ / 阻抗目錄 | `claim.mol.mu_catalog` | 收據標記 `mu_source=catalog`、`mu`、`landauer_floor_ratio`；`E≈θ·μ`（目錄估計，非 RAPL/`measured_j`）。 | μ **校準語料庫** 超出範圍 | 估計 |
| P13 | 收據記錄回放 | `claim.mol.receipt_replay` | JSONL/記憶體回放再現提交/拒絕 + 限制標識；模型從未回答。 | 無 | 未計量 |
| P14 | Z2 檢索+引用 | `claim.mol.z2_retrieve_cite` | 種子事實命中 → 提交 `RetrievedCited` + 引用標識；未知 → 拒絕 `claim_unknown`（不虛構）。 | 種子語料庫僅樹內 | 未計量 |
| P15 | Z1 組合/合成 | `claim.mol.z1_compose` | ≥2 條被引用的主張 → 提交 `Composed` + `synthesis.composed_from`；缺失 → 拒絕 `compose_missing`；從不單獨作為確定性/已檢索引用洗白。 | 無 | 未計量 |
| P16 | 代理郵箱迴圈 | `claim.mol.agent_mailbox` | 目標/訊息/行動 → 關閉 → 提交\|拒絕 + 轉錄中的回執；演示命中公式/引用/撰寫 COMMIT 及 voi/settle_refuse REFUSE；模型冷啟動；測量標誌保持。 | 無 | 未計量 |
| P17 | 雙時態狀態 + 記憶 | `claim.mol.bitemporal_memory` | 僅在混合限制關閉 COMMIT 時寫入；變更拒絕/自由形式記憶 → REFUSE；召回 → `RetrievedCited` + `memory:` 引用；未知 → `memory_unknown`。 | 無 | 未計量 |
| P18 | 織物路由 + 軟體參考清單 | `claim.mol.fabric_soft_ref` | 離線清單有效（`source=software_ref`，Cpu 始終可用）；查詢/公式 → Cpu；結算 → ThermoSettle\|Cpu；模型 → Gpu* 或 REFUSE `fabric_unavailable`；檢測 ≠ 實測焦耳值。 | 實時 wgpu 存在可選/證明不要求 | 未計量 |
| P19 | 桌面 Shell 無頭模式 | `claim.mol.desktop_headless` | `ShellSession` 請求/關閉 → 回執檢視（zone/fabric/limit/estimated_j/`measured_j=None`）；焦耳賬本；VoI 拒絕；無需 GUI。 | egui GUI 可選 | 未計量/估算 |
| P20 | 作業系統計量標籤 | `claim.mol.os_meter_honesty` | 功能關閉/虛擬機器/無許可權 → `measured_j=None`，元件為空，`measure_source=unavailable`；韌體標記已標註來源；預設關閉保持未計量。 | 實時探針可選（`energy-meter`） | 未計量（預設）/僅當探針返回時計量 |
| P21 | WASM 膠囊認證 | `claim.mol.wasm_capsule` | 在存根執行時下執行 `add.wasm`；燃料 → 僅 estimated_j；FS/網路授權/燃料超限/宿主共享 → REFUSE；關閉時為膠囊加蓋戳記。 | 可選 `wasmtime` 特性 | 未計量/估算（燃料） |
| P22 | 代理通道會話路徑 | `claim.mol.agent_lane` | 通道分割槽；無來源證明的 `host_invoke` 拒絕；關鍵字確認不足；需要 `GrantReceipt`；允許時加蓋 `AgentLaneReceipt` 戳記。 | 無 | 未計量 |
| P23 | 多織物計算回執 | `claim.mol.fabric_compute_receipt` | 軟體參考清單；`ComputeFabric` / `ScheduleDecision` / `ComputeStepReceipt` 含 `fabric_id`；級聯加蓋 `fabric:route` 戳記；CPU 公式 COMMIT；模型殘差可能 `fabric_unavailable`；軟體參考路徑上 `measured_j=None`。 | 無 | 未計量 |
| P23b | 實時織物軟檢測 | `claim.mol.fabric_live_soft` | 功能關閉時保持 software_ref；模擬/實時 Metal 可加蓋 `gpu_metal` 戳記；公式保持 Cpu；缺失 Gpu* 時故障關閉；證明不要求 GPU；除非計量否則 `measured_j=None`。 | 軟/可選檢測 | 未計量 |
| P23c | wgpu / Metal 微核心 | `claim.mol.kernel_vector_add` | 潔室 WGSL 向量加法；軟存根離線（校驗和相同）；Gpu* 列印 `kernel:vector_add` + `execution_proof` 戳記；可選的重疊計量器可在包上列印 `measured_j`，欄位名為 `energy_honesty=measured`；無軌道求和包焦耳值。 | 實時 Metal 可選；夾具可用於證明 | 未計量（預設）/ 僅在計量器返回時計量 |
| P24 | 生態系統端到端認證（單一收據） | `claim.mol.ecosystem_e2e` | 通道 → 織構（Cpu 軟體參考）→ WASM → 能量標籤（估算燃料；可選 meter_sample）→ 僅憑 `GrantReceipt` 呼叫宿主 → 對**單一**收據執行提交或拒絕；無授權拒絕 → `grant_receipt_required`。 | 無 | 未計量 / 估算 |

在測試框架之外：實時能耗計數器（RAPL、NVML）作為預設的近似手段、實時 GPU 檢測、裝置端證書硬體、已訓練的模型權重，以及用於 Gap 單元的矽級計量器。以上均不在宣告範圍之內。

<div id="ii51-phase-1-micro-perception-on-the-arena-a11-a14" class="anchor-alias" aria-hidden="true"></div>

### II.5.1 競技場上的第一階段微感知（A11，A14）

競技場針對型別化任務（決策、工單關閉、風險）對級聯絡統進行評分，基準線包括一個"始終呼叫模型"基準和一個小型葉節點基準。型別化基準以 `phase1=false` 執行。當 `phase1=true` 時，非結構化的工單、風險或決策字串首先經過樹內規則 AST 轉換器（`mol phase1`）處理，之後才進入級聯；無法識別的輸入將被拒絕，因此該轉換器從不作為模型使用，Model LAST 始終保持在最末位置。在 2026 年 10 月 2 日的軟體參考執行中（n = 36，America/New_York），級聯在 36 個案例中全部正確關閉，並在 5 個飽和案例中全部拒絕（5/5），而"始終呼叫模型"基準和葉節點基準在 36 個案例中各得 28 分，在飽和案例中均得 0 分（0/5）。級聯的平均估算焦耳數約為 2.1e-11，"始終呼叫模型"基準約為 5.0e-1，葉節點基準約為 2.5e-4。上述資料均為目錄估算值；`measured_j` 未設定，相關數字來自參考文獻自身釋出的表格，並非為本文重新執行所得。

<div id="ii52-tier-1-os-meters-a13" class="anchor-alias" aria-hidden="true"></div>

### II.5.2 第一層作業系統計量器（A13）

一項可選的構建特性新增了包級探針，使 `measured_j` 僅從真實讀數中填充：Linux RAPL（powercap `energy_uj` 增量）、NVIDIA（`nvidia-smi` 功率乘以時間視窗，或能量消耗增量，作為裝置總 GPU 能量）以及 macOS（SMC `PSTR` 瓦特數乘以時間視窗，無需 sudo；Energy Model 包通道不被使用，各電源軌從不求和）。測試框架在該特性關閉的情況下執行，因此 `measured_j` 在其中保持未設定狀態。準則 A13 對 RAPL、NVML 和 SMC 固定值加以標註，並禁止從利用率百分比推算數值。第二部分中的任何圖表均非來自上述探針的讀數。

<div id="ii53-primitive-distillation-a12" class="anchor-alias" aria-hidden="true"></div>

### II.5.3 原語蒸餾（A12）

在經過認證的 Model LAST 提交之後，`mol distill` 會將一條 Lookup 或 Formula 條目追加至具有確定性重放功能的儲存中；未經認證的提案永遠不會被蒸餾。對蒸餾後模式的第二次遍歷隨後在 Lookup 或 Formula 處關閉，而不會開啟 Model LAST（A12）。收據將 `estimated_j` 保持標記為估算值。

復現方式：`cargo run -p mol-cli -- prove`（共 43 項標準，涵蓋 A1 至 A14）、`-- arena`、`-- phase1 "please close ticket as R-OK"`、`-- distill "ticket summary" --gear lookup --store product/fixtures/distill_store.json`。程式碼：[openIE-dev/mixture-of-limits](https://github.com/openIE-dev/mixture-of-limits)。

<div id="ii6-related-work" class="anchor-alias" aria-hidden="true"></div>

## II.6. 相關工作

**級聯與元推理。** Viola 與 Jones（2001）執行了一個由提升分類器組成的級聯，其中低成本階段拒絕大多數輸入。Russell 與 Wefald（1991）按每次計算對決策網路的預期價值減去其成本來定價，並在沒有任何計算具有正淨價值時停止。Horvath（1987）為有界推理設定了相同的權衡。隨時演算法以可中斷的停止方式在計算量與質量之間進行權衡（Dean 與 Boddy，1988；Zilberstein，1996）。模型級聯僅在較小模型不確定時才將輸入傳送給較大模型（Varshney 與 Baral，2022），FrugalGPT 則在學習到的評分器接受答案時停止（Chen、Zaharia 與 Zou，2023）。混合限制（Mixture of Limits）在三個方面有所不同：檔位包含位於任何模型之前的非神經機制；停止條件是謂詞 $C(z)$，而非學習得到的分數；成本是收據上的焦耳數，而非美元或延遲。

**超出答案的消耗。** 推理模型在給出第一個正確答案後仍繼續消耗詞元，而答案本身並未改變（Chen 等，2024），一項綜述收集了提前停止的方法（Sui 等，2025）。推測解碼（Leviathan 等，2023）、混合深度（Mixture-of-Depths，Raposo 等，2024）、量化（Frantar 等，2022；Lin 等，2024）以及分頁 KV 快取（Kwon 等，2023）降低了模型檔位執行時的能耗，但並不決定其是否執行。

**公式恢復。** AI Feynman（Udrescu 與 Tegmark，2020）、SINDy（Brunton 等，2016）與 PySR（Cranmer，2023）從資料中恢復封閉形式；AlphaGeometry（Trinh 等，2024）與 AlphaProof（Hubert 等，2025）將提議器與符號驗證器或 Lean 驗證器配對使用。每種方法均產生公式（Formula）或經認證的求解器（Solver）檔位，以低於生成器的能耗完成所覆蓋的任務。

**模型間路由。** 這些系統選擇由哪個模型作答，但均未優先嚐試非神經檔位，也未以帶型別的原因拒絕請求。

| 系統 | 標題 | ID | 類別 | 路由或加速物件 | 能耗或成本（如報告所示） | 差異 |
|---|---|---|---|---|---|---|
| **RouteLLM** | *RouteLLM: Learning to Route LLMs with Preference Data*（arXiv）；ICLR 2025 會場標題使用 *from Preference Data* | arXiv:[2406.18665](https://arxiv.org/abs/2406.18665) · ICLR 2025 | 偏好路由器（強↔弱 LLM） | 查詢 → 強或弱 LLM | 成本/質量（API \$）；由作者報告 | 模型↔模型；無查詢表/公式下限；無型別化拒絕提交 |
| **PEARL**（路由） | *PEARL: Performance and energy aware routing for LLMs* | DOI:[10.1016/j.future.2025.108218](https://doi.org/10.1016/j.future.2025.108218) · FGCS 176:108218 | 能耗感知多 LLM 路由器 | 查詢 → 能耗上限下的 LLM（EMM 預測能耗） | 作者報告能耗感知路由（GPU/基礎設施） | 仍選擇某一模型；限制混合機制可在任何模型介入前拒絕 |
| **GreenServ** | *GreenServ: Energy-Efficient Context-Aware Dynamic Routing for Multi-Model LLM Inference* | arXiv:[2601.17551](https://arxiv.org/abs/2601.17551) · ICPE 2026 | 上下文賭博機多 LLM 路由器 | 查詢特徵 → LLM；精度對比**實測 GPU 能耗**（Zeus） | **已計量**（作者透過 Zeus 測量 GPU Wh）於其 LLM 池上 | 模型池路由；限制混合級聯的首級為非神經網路 |
| **VoltanaLLM** | *VoltanaLLM: Energy-Efficient and SLO-Aware Disaggregated LLM Serving via Adaptive Frequency Control and State-Space Routing* | arXiv:[2509.04827](https://arxiv.org/abs/2509.04827) | P/D 分離服務 + 頻率調節 + 狀態空間路由 | 預填充/解碼例項 + TTFT/ITL SLO 約束下的 GPU 頻率 | **已計量**（作者；pyNVML 於 A100/GH200）端到端 GPU 能耗較最大頻率基線最高降低約 36.3%（現場服務結果） | 路由**同一生成棧的例項**；限制混合機制可能從不開啟解碼 |
| **HCSpec** | *HCSpec: Two-Tier Horizontal Cascade Speculative Decoding for High-Efficiency Large Language Model Inference* | DOI:[10.18653/v1/2026.acl-long.353](https://doi.org/10.18653/v1/2026.acl-long.353) · ACL 2026 | 推測解碼（草稿↔目標） | 位置專用草稿級聯 → 目標驗證 | 延遲加速比（對比 EAGLE-3 / AR） | 加速生成；不在下限處拒絕生成 |
| **CAS-Spec** | *CAS-Spec: Cascade Adaptive Self-Speculative Decoding for On-the-Fly Lossless Inference Acceleration of LLMs* | arXiv:[2510.26843](https://arxiv.org/abs/2510.26843) · NeurIPS 2025 | 自推測級聯（DSIA 草稿） | 來自目標模型的草稿階段（稀疏性/量化）+ DyTC | 延遲加速比約 1.1×-2.3×（作者；相對 AR）；無損 token | 模型內部草稿層級 ≠ 限制混合機制下限 |
| **GCD** | *Grammar-Constrained Decoding for Structured NLP Tasks without Finetuning* | arXiv:[2305.13971](https://arxiv.org/abs/2305.13971) · DOI:[10.18653/v1/2023.emnlp-main.674](https://doi.org/10.18653/v1/2023.emnlp-main.674) · EMNLP 2023 | 語法約束 LLM 解碼 | 將 logit 掩碼至 CFG | 未計量/質量指標 | 約束 **token**；限制混合機制約束**提交** |

<div id="ii7-baselines-and-falsifiers" class="anchor-alias" aria-hidden="true"></div>

## II.7. 基線與證偽方案

級聯主張在一個有型別的任務集上進行測試，以每任務焦耳數對閉合率作為前沿邊界。各參與方案為：始終使用大模型；始終使用小模型；學習型路由器（Ong 等，2024）；評分級聯（Chen、Zaharia 與 Zou，2023）；一個估計每任務 $p_i / c_i$ 的選擇器；以及一個已知每任務最廉價充分配置的預言機。固定的 Lookup → Formula → Solver → Model 順序僅在其曲線低於所有方案時才佔據前沿。若在某一任務類別上實測的 $p_i / c_i$ 沿該順序不單調遞減，則根據第 II.2 節的推導，該順序即被證偽。若 `mol prove` 在所述修訂版上未以退出碼 0 退出，則測試框架主張被證偽。

<div id="ii8-limits" class="anchor-alias" aria-hidden="true"></div>

## II.8. 侷限性

該線束在軟體中是構造性的存在。沒有 Part II 圖是儀表讀數：目錄和 Landauer 能量是估計值，`measured_j` 線上束路徑上未設定。最優順序結果假設齒輪結果相互獨立；相關失效會改變期望能量，並需要使用第 II.2 節的完整求和以及條件機率。透過機率 $p_i$ 必須針對每個任務類別進行估計，估計誤差會影響順序。第 II.7 節的前沿比較尚未執行。

<div id="ii-references" class="anchor-alias" aria-hidden="true"></div>

## II. 參考文獻

Bennett, C. H. (1973). Logical reversibility of computation. *IBM Journal of Research and Development* 17(6):525-532. https://doi.org/10.1147/rd.176.0525

Brunton, S. L., Proctor, J. L., and Kutz, J. N. (2016). Discovering governing equations from data by sparse identification of nonlinear dynamical systems. *PNAS* 113(15):3932-3937. https://doi.org/10.1073/pnas.1517384113

Chen, L., Zaharia, M., and Zou, J. (2023). FrugalGPT. arXiv:2305.05176.

Chen, X., et al. (2024). Do NOT Think That Much for 2+3=? On the Overthinking of o1-Like LLMs. arXiv:2412.21187.

CAS-Spec (2025). Cascade Adaptive Self-Speculative Decoding. NeurIPS. arXiv:2510.26843.

Cranmer, M. (2023). Interpretable Machine Learning for Science with PySR and SymbolicRegression.jl. arXiv:2305.01582.

Dean, T., and Boddy, M. (1988). An analysis of time-dependent planning. AAAI-88, 49-54.

Fedus, W., Zoph, B., and Shazeer, N. (2022). Switch Transformers. *JMLR* 23(120).

Frantar, E., et al. (2022). GPTQ. arXiv:2210.17323.

Geng, S., et al. (2023). Grammar-Constrained Decoding for Structured NLP Tasks without Finetuning. EMNLP. https://doi.org/10.18653/v1/2023.emnlp-main.674

GreenServ (2026). Energy-Efficient Context-Aware Dynamic Routing for Multi-Model LLM Inference. ICPE. arXiv:2601.17551.

HCSpec (2026). Two-Tier Horizontal Cascade Speculative Decoding. ACL. https://doi.org/10.18653/v1/2026.acl-long.353

Horowitz, M. (2014). Computing's energy problem (and what we can do about it). ISSCC. https://doi.org/10.1109/ISSCC.2014.6757323

Horvitz, E. J. (1987). Reasoning about beliefs and actions under computational resource constraints. UAI. arXiv:1304.2759.

Howard, R. A. (1966). Information value theory. *IEEE Transactions on Systems Science and Cybernetics* 2(1):22-26. https://doi.org/10.1109/TSSC.1966.300074

Hubert, T., et al. (2025). Olympiad-level formal mathematical reasoning with reinforcement learning. *Nature*. https://doi.org/10.1038/s41586-025-09833-y

Kwon, W., et al. (2023). Efficient Memory Management for Large Language Model Serving with PagedAttention. arXiv:2309.06180.

Landauer, R. (1961). Irreversibility and heat generation in the computing process. *IBM Journal of Research and Development* 5(3):183-191. https://doi.org/10.1147/rd.53.0183

Leviathan, Y., Kalman, M., and Matias, Y. (2023). Fast Inference from Transformers via Speculative Decoding. ICML.

Lin, J., et al. (2024). AWQ. MLSys. arXiv:2306.00978.

Ong, I., et al. (2024). RouteLLM: Learning to Route LLMs with Preference Data. arXiv:2406.18665.

PEARL (2025). Performance and energy aware routing for LLMs. *Future Generation Computer Systems* 176:108218. https://doi.org/10.1016/j.future.2025.108218

Raposo, D., et al. (2024). Mixture-of-Depths. arXiv:2404.02258.

Russell, S., and Wefald, E. (1991). Principles of metareasoning. *Artificial Intelligence* 49:361-395. https://doi.org/10.1016/0004-3702(91)90015-C

Shazeer, N., et al. (2017). Outrageously Large Neural Networks: The Sparsely-Gated Mixture-of-Experts Layer. ICLR. arXiv:1701.06538.

Simon, H. A., and Kadane, J. B. (1975). Optimal problem-solving search: all-or-none solutions. *Artificial Intelligence* 6(3):235-247. https://doi.org/10.1016/0004-3702(75)90002-8

Snell, C., Lee, J., Xu, K., and Kumar, A. (2024). Scaling LLM Test-Time Compute Optimally can be More Effective than Scaling Model Parameters. arXiv:2408.03314.

Sui, Y., et al. (2025). Stop Overthinking: A Survey on Efficient Reasoning for Large Language Models. arXiv:2503.16419.

Trinh, T. H., et al. (2024). Solving olympiad geometry without human demonstrations. *Nature* 625:476-482. https://doi.org/10.1038/s41586-023-06747-5

Udrescu, S.-M., and Tegmark, M. (2020). AI Feynman. *Science Advances* 6(16). https://doi.org/10.1126/sciadv.aay2631

Varshney, N., and Baral, C. (2022). Model cascading. EMNLP. https://doi.org/10.18653/v1/2022.emnlp-main.756

Viola, P., and Jones, M. (2001). Rapid object detection using a boosted cascade of simple features. CVPR. https://doi.org/10.1109/CVPR.2001.990517

VoltanaLLM (2025). Energy-Efficient and SLO-Aware Disaggregated LLM Serving. arXiv:2509.04827.

Zilberstein, S. (1996). Using anytime algorithms in intelligent systems. *AI Magazine* 17(3).

<div id="ii-appendix-reproducibility" class="anchor-alias" aria-hidden="true"></div>

## II. 附錄. 可復現性

```bash
cargo test --workspace
cargo run -p mol-cli -- prove   # expect 43 VERIFIED lines (A1 to A14 included), exit 0
cargo run -p mol-cli -- arena   # refresh the arena table from a real run only
```
