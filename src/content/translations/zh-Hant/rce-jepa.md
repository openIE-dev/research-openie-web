---
title: "RCE-JEPA：世界編碼，以 JEPA 為前提"
deck: "RCE-JEPA（RCE 是 Reality Code Engine；JEPA 是 Joint Embedding Predictive Architecture）保留其名稱以便工作可檢索。主題是世界編碼。JEPA 是前提：一個學習模型預測程式的緊湊摘要，而不是寫出下一個文字片段。World of Code 是規範程式形式加上精確的轉移與接受規則（Coding 法則）的空間。proposer 槽位是任意學習模型。checker 決定。論文中陳述了 H1 到 H15 的假設。已測量的結果覆蓋 H1（在 185 個手寫程式上中位描述長度比為 9.34），H2（checker 與模型能量比為 0.000582，或在 Apple M5 Max 上的晶片報告的 `reported_j` 中便宜 1,718 倍），H5 與 H11 在未見的離散 Form 形狀上透過 FormEBM-v2（5.85M 引數：接收者操作特徵曲線下面積（AUROC）0.8922 ≥ 0.85，頂部-1 可解率 84.05%，checker 呼叫次數減少 2.39 倍，且在 Spearman 0.9931 下嚴格 5 步累計缺陷單調性達 93.0% ≥ 80%，每候選 core `reported_j` 為 47.09 mJ）以及 span-歸一化分解的 FormEBM-v3（6.05M 引數：未見形狀 H5 AUROC 0.9437 ≥ 0.85，缺陷頭部可解率 83.44%，複合可解率頂部-1 為 80.98%，H11 嚴格 5 步單調性在 E_depth 上為 94.0%（Spearman 0.9966），在 E_total 上為 92.0%（Spearman 0.9846），且零樣本分佈外 H15 多-proposer 彙總 AUROC 從 0.2585 提升至 0.5278，在大跨度有效候選 vs 短無效候選上為 0.6018，每候選 core `reported_j` 為 232.45 mJ），H7 模糊臂（在 1,275 個變體中 0 次不變數違例），H8（在 10,500 條流 across 六個目標上 0 次回放不匹配），H14（確定性梯子關閉 111/151 任務，73.5%，零模型呼叫，剩餘 40 項任務），H15 單次並有限制 checker-feedback 的 H15-Iterative 在這 40 項殘餘任務上（單次 17/40 至 34/40；k=1 時 22/40，k=16 時 27/40 對於 8.42M FormJEPA-v1；在 Claude Opus 5.5 與 Claude Sonnet 5.5 上 40/40 閉合且在限制 checker 反饋下無矛盾並使用公共標準庫標頭檔案；在 xAI Grok 4.20 Reasoning 上 39/40；Gear-0 回放 0 次呼叫且每次查詢 0.325 µs；以及 200/200 Zipf(0.85) 3-Gear 流接納，前沿情節減少 16.67 倍），以及 151-任務 rce 修復 rung f 推廣審計（3/119 = 2.5% > 2.0%，0 矛盾，保持 rung f 處於 observe 模式）。完整的 intent-to-Form 合成（H3），跨模組簽名與追蹤的分佈外能量校準超過 0.5278，以及外部牆表能量（`measured_j`）仍待解決。"
lang: "zh-Hant"
source: "rce-jepa"
complete: true
---

<div id="rce-jepa-world-coding-with-jepa-as-premise" class="anchor-alias" aria-hidden="true"></div>

**狀態**。本文闡述了一個論點、十五個假設（H1-H15）、六個證偽者以及一套工作方案，並在 [/living/rce-jepa/](/living/rce-jepa/) 提供了互動式工具。其測量結果現已覆蓋 Phase 0 確定性底層（Form 語料庫和 H1、H7 的對抗模糊臂、H8 的六目標確定性流以及 H14 的確定性修復階梯）、本地 Apple M5 Max 檢查器對模型 `reported_j` 比率 **H2**（`C_check / E_model = 0.000582 <= 0.05`，`1,718` 倍更廉價）、單次和受限檢查器反饋 **H15** 在 **40 個開放剩餘任務** 上的表現（`17/40` 至 `34/40` 單次；**`40/40`（100.0%）** 在受限 `<= 5` 回合檢查器反饋加上公共標準庫簽名頭的 `H15-Iterative` 中，於 `Claude Opus 5.5` 與 `Claude Sonnet 5.5` 上無矛盾，`xAI Grok 4.20 Reasoning` 上 `39/40`，以及 **`40/40` 零呼叫重放**，延遲為 `0.325 µs` / `1.77 µJ`，來源於記憶體對映 Gear-0），以及面向目的訓練的潛在 Form JEPA 修復提議器 **`FormJEPA-v1`**（`8.42M` 可訓練引數，針對不相交的 Form S 表示式，容納 `177/200` 保留的合成缺陷和 `27/40` 剩餘任務（`k = 16`），將重複的 `Zipf(0.85)` Gear-2 片段從 `200` 降至 `12`，提升 `16.67×`，在與 `H15-Iterative` 配對時實現 `200/200` 流接納），對比多步邊際能量模型（EBM）評分器 **`FormEBM-v2`**（`5.85M` 可訓練引數，基於相同嚴格不相交的 `1,387`-Form 劃分，將未見形狀 **H5** 的受試者工作特徵曲線下面積（AUROC）從 `0.618` 提升至 **`0.8922 >= 0.85`**，實現 `84.05%` 的可解 top-1 準確率並減少 `2.39×` 的檢查呼叫；並將未見鏈 **H11** 的嚴格 5 步編輯單調性從 `36.0%` 提升至 **`93.0% >= 80%`**，Spearman `0.9931`，每候選核心 `reported_j` 消耗 `47.09 mJ`），跨度歸一化的雙頭分解評分器 **`FormEBM-v3`**（`6.05M` 可訓練引數，基於相同劃分，將未見形狀 **H5** AUROC 提升至 **`0.9437 >= 0.85`**，實現 `83.44%` 的缺陷頭部和 `80.98%` 的複合可解 top-1 準確率；將未見鏈 **H11** 的嚴格 5 步單調性提升至 **`94.0%`**（在 `E_depth` 上 Spearman `0.9966`）以及 **`92.0%`**（在 `E_total` 上 Spearman `0.9846`），並透過提升多提議者池化 AUROC 從 `0.2585` 到 **`0.5278`**，以及大跨度有效對短無效 AUROC 從 `0.6018`，在零-shot 分佈外（OOD）**H15** 上消除 Wave-4 跨任務編輯跨度倒置，候選核心 `reported_j` 能耗為 `232.45 mJ`），以及預註冊的 151 任務 **`rce repair`** 階段 `f` 推廣審計（`3/119 = 2.5% > 2.0%` 隨機份額，`3/3` 透過 `W-MUT-1`，`0` 矛盾，確認階段 `f` 仍處於 `observe` 模式）。誠實披露：完整的意向到 Form 合成（H3）、端到端焦耳等價（H4）、跨模組簽名與追蹤 OOD 能量校準超越 `0.5278`（跨多模組 git-history 重寫）、參考應用編碼（H6）、成本表預測（H9）、商數資料節省（H10）、決策頭校準（H12）、離散-連續長視程規劃（H13）、擴散/演化 H15 臂以及外部牆表計 `measured_j` 均仍未完成。JEPA 為前提：預測意義的摘要，而非表層文字。研究主題是世界編碼，任何在 Forms 上學習的提議器，遵循編碼律作為接受規則。決定性部分（提交門、精確重放、投影以及整數成本單元）在[the RCE paper](/papers/rce/) 中描述；本文關注提議器：在迴圈中引導對 Forms 的搜尋，而引擎負責渲染每個目標。迴路中的任何模型，無論託管還是本地，僅提供提議，安全性永不依賴於它。

![流程圖：陳述的意圖交給任意可學習的提議器，圖中以 JEPA 為例。解碼器提出按能量分數排序的候選程式形式，確定性檢查器接受候選或指出違反的規則，被接受的形式交給引擎進行精確重放、證明、其他語言的程式碼生成與放置](/figures/rce-jepa/pipeline.svg)

*圖 1. 所提出的流程。任意可學習的提議器將陳述的意圖對映為候選程式。圖中繪出的例項是 JEPA，它在潛空間中進行預測。解碼器將該提議轉換為固定形式的候選程式，並按能量分數（越低表示擬合越好）排序。確定性檢查器接受每個候選，或報告其需要修改，並返回違反的規則以供重新排序。虛線框內的全部內容都是可學習且不可信的，只有被接受的程式才會進入引擎。本地 Apple M5 Max 計數器的讀數嚴格記錄為 `reported_j`（`measured_j = None`，`board_metered = false`），遠端雲伺服器的能耗記錄為 `not_available`。*

通俗地說

1. 本研究的主題是世界編碼。世界編碼（World of Code）是程式形式（Form）的空間，外加關於下一狀態以及何種形式被接受的精確規則，即編碼定律（Laws of Coding）。JEPA 是前提，而不是方法的全部：它預測程式碼含義的摘要，而不是程式碼的下一個詞元。此處的 AI（人工智慧）指任何習得的提議者，而不是某一種特定架構。

2. 模型提出候選，檢查器作出裁決。基於跡線訓練的解碼器、擴散模型、證明檢查器內的強化學習、進化搜尋、庫學習以及約束解碼，都可以佔據這一位置。提議者改變時，門控機制不變。安全性不取決於提議者是否正確。

3. 實測下限與殘差基準須嚴格標註。在 185 個手寫程式上，描述長度比的中位數為 9.34（H1）。在 Apple M5 Max 上，於提交 `1762fb4b` 處，檢查一個 Form 的成本為 `49.04 mJ`，而每次本地 35B 候選生成的成本為 `84.25 J`，即便宜 `1,718×`（支援 H2）。模糊測試在 1,275 個被接受的變異體中未發現不變數被破壞（0 次，H7）。在六個目標上的 10,500 條流中，重放結果一致（H8）。確定性階梯在 151 個任務中閉合了 111 個（73.5%），且未呼叫任何模型，剩餘 40 個真實歷史任務（H14）。

在這 40 個殘差任務上（H15），單次提議者的透過數從 `17/40` 到 `34/40` 不等。有界檢查器反饋配合公開標準庫標頭檔案（`H15-Iterative`，無法接觸原始 Form）在 `Claude Opus 5.5` 和 `Claude Sonnet 5.5` 上閉合了 **`40/40`（`100.0%`）**，矛盾數為 `0`（在 `xAI Grok 4.20 Reasoning` 上為 `39/40`）。並且，這 **`40/40` 被固化為 Gear 0（`DNULLMM1`）**，可零呼叫重放。專門訓練的 `FormJEPA-v1`（`8.42M` 引數）在 `k = 16` 時透過 `27/40`。對比訓練的 `FormEBM-v2`（`5.85M` 引數：AUROC `0.8922`，單調性 `93.0%`）以及跨度歸一化的 `FormEBM-v3`（`6.05M` 引數：H5 上未見形狀 AUROC `0.9437`，H11 上 `E_depth` 單調性 `94.0%`、`E_total` 單調性 `92.0%`，零樣本 H15 合併 AUROC 從 `0.2585` 提升至 `0.5278`）無需呼叫檢查器即可為 Form 候選排序。**三擋 Gear 級聯**（3-Gear Cascade）在 `Zipf(0.85)` 的 200 次重複到達中透過 `200/200`，所需前沿模型回合減少 `16.67×`（`12` 對 `200`）。`rce repair` 的 `f` 檔仍處於觀察（`observe`）模式（`3/119 = 2.5% > 2.0%`，矛盾數為 `0`），且本文未聲稱任何外部壁式電錶讀數（`measured_j`）。

<div id="principles" class="anchor-alias" aria-hidden="true"></div>

## 原則

模型僅提出。  
檢查器決定。  
安全從不依賴於模型。  
在 Reality Code Engine 自身的工具鏈迴圈中不執行任何模型。  
每個被接受的程式形式都可以逐位重放。  
任何決策模型，無論是託管的還是本地的，都是門外的提議者。  
首先確定性。自動化的第一條規則是擁有一個可行的手動過程：在任何模型之前，先執行一系列精確、確定性的提議者梯層，模型僅在該梯層留下的空白上行動（在下文的提議者部分中說明）。

<div id="terms-heading" class="anchor-alias" aria-hidden="true"></div>

## 本頁使用的術語與縮略語

為使每個術語在使用前均已有定義，此處予以列出。僅出現在參考文獻條目中的縮略語（如會議名稱、報告系列）不在此列。

<ul id="terms">
<li>AGX: NVIDIA 的 Jetson AGX 系列嵌入式計算機</li>
<li>AILANG: 用於 AI 編寫程式碼的程式語言（專案名稱）</li>
<li>AIME: 美國邀請數學考試</li>
<li>AI: 人工智慧</li>
<li>AIXI: Hutter 的通用智慧體理論模型</li>
<li>AMD: 超威半導體公司</li>
<li>ANDF: 架構中立分發格式</li>
<li>API: 應用程式程式設計介面</li>
<li>APU：加速處理單元，將 CPU 核心與整合 GPU 合併於同一封裝</li>
<li>ARC: 抽象與推理語料庫，Chollet 度量和 ARC 獎使用的任務集</li>
<li>AST: 抽象語法樹</li>
<li>AUROC: 接收者操作特徵曲線下面積</li>
<li>BLAKE3: 加密雜湊函式</li>
<li>BLEU: 雙語評估替代指標，文字重疊得分</li>
<li>CALM: 作為邏輯單調性的連貫性</li>
<li>CEGIS: 反例引導的歸納綜合</li>
<li>CPU: 中央處理單元</li>
<li>CUDA: NVIDIA 的 GPU 程式設計平臺</li>
<li>CWM: 程式碼世界模型，一種在執行軌跡上部分訓練的開源權重程式碼模型</li>
<li>Dafny: 一種在程式碼旁邊放置規範和證明的程式語言</li>
<li>DBOS: 持久執行系統（專案名稱）</li>
<li>DIR: 傳遞給命令的目錄路徑</li>
<li>DNULLMM1: 開放定址二進位記憶體對映雜湊表儲存格式（64 位元組頭部加 48 位元組槽位）</li>
<li>EB-JEPA: 基於能量的 JEPA 庫（專案名稱）</li>
<li>EBM：基於能量的模型</li>
<li>ECE: 期望校準誤差</li>
<li>e-graph: 等式圖，一種包含許多等價程式的結構</li>
<li>EMA: 指數移動平均</li>
<li>EWD: Edsger W. Dijkstra 的編號手稿系列</li>
<li>ESBMC: 高效基於 SMT 的有界模型檢查器</li>
<li>FAIR: Meta 的基礎人工智慧研究組</li>
<li>FPR：假陽性率</li>
<li>GELU: 高斯誤差線性單元啟用函式</li>
<li>GPT: 生成式預訓練變換模型，OpenAI 的模型系列</li>
<li>GPU: 圖形處理單元</li>
<li>GRPO: DiffuCoder 報告中稱為耦合 GRPO 的強化學習更新</li>
<li>GSM8K: LLM-JEPA 使用的中小學數學文字題集合</li>
<li>HVM2: Higher Order Company 的互動組合子計算模型</li>
<li>IBM: 國際商業機器公司</li>
<li>ICOT: 日本新一代計算機技術研究所</li>
<li>IEEE: 電氣與電子工程師學會</li>
<li>IQR：四分位距</li>
<li>JACM: ACM 期刊（計算機協會）</li>
<li>LCM: 大概念模型，一種在句子嵌入空間而非詞元上進行預測的模型</li>
<li>LHS: 示例事件軌跡的左側</li>
<li>LLM: 大型語言模型</li>
<li>MBPP: 型別約束解碼報告中提到的簡短 Python 題目集</li>
<li>MDE: 模型驅動工程</li>
<li>METR: 報告 2025 年初開發者生產力試驗的團隊（Becker 等）</li>
<li>MLA: 多頭潛在注意力</li>
<li>MLIPS: 每秒百萬邏輯推理</li>
<li>MLIR: 多層次中間表示</li>
<li>MLP: 多層感知器</li>
<li>MoE: 專家混合模型</li>
<li>MPC: 模型預測控制，透過重複的短期推演進行規劃</li>
<li>NAIL: 一種規範形式的程式語言（專案名稱）</li>
<li>NVIDIA: GPU 製造商</li>
<li>OMG: 物件管理組</li>
<li>OOD：分佈外（out-of-distribution）</li>
<li>PAR: 基於模式的自動程式修復</li>
<li>PID: 作業系統中的程序識別符號</li>
<li>POSIX: 可移植作業系統介面</li>
<li>PTX: NVIDIA 的並行執行緒執行指令集</li>
<li>RAND RM: 蘭德公司研究備忘錄</li>
<li>RAPL: 英特爾的執行平均功耗限制能量計數器</li>
<li>README: 倉庫的首頁文件檔案</li>
<li>RF: RCE 規範中外部提案梯級-f 規則的標籤</li>
<li>RFC: 徵求意見稿，一種網際網路標準文件</li>
<li>RISC-V: 一種開放的精簡指令集計算機架構</li>
<li>RJ-F: RCE-JEPA 前提的證偽者標籤</li>
<li>RL: 強化學習</li>
<li>RMS：均方根（root mean square）</li>
<li>ROC：受試者工作特徵（receiver operating characteristic）</li>
<li>ROCm：Radeon Open Compute 平臺</li>
<li>SAT: 布林可滿足性</li>
<li>SATB: 飽和度基準遙測和測試規範</li>
<li>SFT: 監督式微調</li>
<li>SHA-256: 256 位摘要的安全雜湊演算法</li>
<li>SMC: 系統管理控制器</li>
<li>SoC: 片上系統</li>
<li>SONAR: 大型概念模型使用的句子嵌入空間，覆蓋 200 種語言</li>
<li>STAN-CS: 斯坦福電腦科學技術報告系列</li>
<li>STOP: 自學最佳化器</li>
<li>SUT: 被測系統</li>
<li>SWE-bench: 一個基於真實程式碼倉庫問題的基準測試集。SWE-bench Verified 是其經過人工稽核的子集，多份程式碼報告在該子集上給出了 pass@1 指標</li>
<li>TOPLAS: ACM 程式語言與系統彙刊</li>
<li>TPR：真陽性率（true positive rate）</li>
<li>UNCOL: 通用計算機導向語言</li>
<li>USD: 美元</li>
<li>VAX: 數字裝置公司的虛擬地址擴充套件計算機系列</li>
<li>Verus: 一種用於驗證 Rust 語言子集的驗證器</li>
<li>VICReg: 方差-不變性-協方差正則化</li>
<li>XML: 可擴充套件標記語言</li>
</ul>

<div id="outline" class="anchor-alias" aria-hidden="true"></div>

## 本頁組織方式

頁面應自上而下閱讀。在“一目瞭然的假設與反駁”之後，按以下順序包含這些部分：

1. 已有的內容以及本頁所涉及的內容（提案者部分）
2. 論點，分為五部分：第 1 部分，計算作為有限資訊系統；第 2 部分，壓縮為形式與模板；第 3 部分，運動學；第 4 部分，物理完全已知的世界模型；第 5 部分，作為可檢驗預測的後果
3. 透過承諾實現收斂
4. 第 1 節 歷史：七十年“說你想說的，得到程式”
5. 第 2 節 早期嘗試為何停滯
6. 第 3 節 通往程式碼世界的三條路徑：訓練、混合體以及計算的再概念化
7. 第 4 節 為什麼是現在
8. 第 5 節 JEPA 作為前提，以及其侷限
9. 第 6 節 提案者位置對架構中立
10. 第 7 節 程式碼世界
11. 第 8 節 一個具體例項：Reality Code Engine，附帶假設表和反駁
12. 狀態與參考文獻

<div id="hypotheses-overview" class="anchor-alias" aria-hidden="true"></div>

## 假設概覽

本頁面測試十五個假設，H1 至 H15，在討論任何一個之前先在此完整列出。每個假設均附有其度量指標與閾值，彙總於[第 8 節](#hypotheses)的一張表中，隨後列出證偽項 RJ-F1 至 RJ-F6。

1. H1. Form 空間遠小於同一程式的源程式空間。（在 185 個手寫程式上得到支援：中位數 rho 為 9.34。）
2. H2. 檢查器相對於生成的成本很低。（在 Apple M5 Max 的 `reported_j` 上得到支援：C_check / E_model = 0.000582 <= 0.05，便宜 `1,718×`。）
3. H3. 在表示空間中進行預測可以達到有用的接受率。
4. H4. 每個被接受程式的能耗下降。
5. H5. 能量排序將機率質量集中到有效 Form 上。（對比式 `FormEBM-v2` 達到 AUROC `0.8922 >= 0.85`，可解性 top-1 準確率為 `84.05%`；跨度歸一化的 `FormEBM-v3` 將未見形狀上的 AUROC 提升至 `0.9437 >= 0.85`，缺陷頭 top-1 準確率為 `83.44%`，複合可解性 top-1 準確率為 `80.98%`，而未校準的 `FormJEPA-v1` 為 `0.618`；零樣本 OOD H15 的彙總 AUROC 由 `0.2585` 提升至 `0.5278`，超過 `0.5278` 的跨模組簽名/軌跡校準仍未解決。）
6. H6. 參考應用可以被編碼為 Form。
7. H7. 安全性不依賴於模型。（模糊測試組實測：在 1,275 個變異體中出現 0 次違規。）
8. H8. 每個被接受的 Form 都可以確定性地重放。（在六個目標上的 10,500 條流中得到支援：0 次不匹配。）
9. H9. 成本可以在執行之前預測。
10. H10. 在商（規範 Form）上學習可以節省訓練資料。
11. H11. 能量與編輯距離單調相關。（對比式 `FormEBM-v2` 達到 `93.0% >= 80%` 的嚴格 5 步單調性；分解式 `FormEBM-v3` 在 100 條未見累積缺陷鏈上，`E_depth` 達到 `94.0%`（Spearman `0.9966`），`E_total` 達到 `92.0%`（Spearman `0.9846`），而 `FormJEPA-v1` 為 `36.0%`；無約束的同線隨機遊走切片仍低於 `80%`。）
12. H12. 決策頭在門控結果上是校準的。
13. H13. 在長編輯序列上，離散潛變數比連續潛變數的規劃效果更好。
14. H14. 一個公開、確定性的精確提議器階梯，在零模型呼叫的情況下，關閉了已登記任務集中可測量的一部分；該比例即為學習型提議器在殘餘任務上必須超越的基線。（已支援：151 個任務中的 111 個，即 73.5%，留下 40 個未解決任務。）
15. H15. 在匹配預算下，於 40 個任務的殘餘上比較各類提議器，並與 Gear-0 結晶及 3-Gear 級聯一同評估。在六個單次呼叫的雲端/本地提議器上進行了基準測試（`17/40` 至 `34/40`）；專門訓練的 `FormJEPA-v1`（`k = 1` 時為 `22/40`，`k = 16` 時為 `27/40`；使用 `FormEBM-v2` 重排序的帶型別 `k = 1` 時為 `25/40`；在 `FormEBM-v3` 的 `E_def` 下，帶型別 `k = 1` 時為 `24/40`，多提議器 `k = 1` 時為 `27/40`）；使用公共標準庫標頭檔案的有界檢查器反饋 `H15-Iterative`（在 `Opus 5.5` 和 `Sonnet 5.5` 上為 `40/40`，矛盾數為 `0`；在 `Grok 4.20` 上為 `39/40`）；以及 Shape D（`DNULLMM1`）的 Gear-0 重放（零呼叫下為 `40/40`；在 `Zipf(0.85)` 上 3-Gear 回合數縮減 `16.67×`，且 `200/200` 次准入）；擴散法與進化法仍未解決。

<div id="falsifiers-overview" class="anchor-alias" aria-hidden="true"></div>

## 證偽條件概覽

六項觀察會削弱部分前提，完整內容見第 8 節在其檢驗的假設之後。

1. RJ-F1. 在任意五種目標語言上，提升覆蓋率在 80% 以下即出現平臺期。
2. RJ-F2. 為參考應用編寫意圖規範的成本高於手工編寫其表單的成本。
3. RJ-F3. H3 失效，而 token 分支在同一門限下透過。
4. RJ-F4. H11 失效且搜尋在光束預算內未能達到可接受的表單。
5. RJ-F5. 決策頭的校準始終不如基於形狀雜湊的頻率表。
6. RJ-F6. 一個在痕跡上訓練的 token 空間模型在相同能量和相同門限接受率下關閉了 40 項任務的殘差，且未使用表單商。

<div id="proposer" class="anchor-alias" aria-hidden="true"></div>

## 已有的內容以及本頁的主題

Reality Code Engine 在其公共參考檢查器和引擎設計中保留了決定問題一半的內容。其公開論文[The Reality Code Engine](/papers/rce/) 描述了該部分的設計：一個在入口處檢查每個候選的提交門、精確回放（執行時狀態是對日誌的轉移函式的左摺疊）、一種 Form 到其他語言的投影，以及整數成本核算（`est_j`），並嚴格與作業系統/晶片計數器讀數（`reported_j`，首次在 Apple M5 Max 上的提交 `1762fb4b` 記錄）以及外部牆表讀數（`measured_j`，RCE 沒有此類讀數）分離。核心定理在證明助理 Lean 4.36.0 中得到檢驗（在 `f87d6af2` 處的 `64` 個模組中，由 `1,264` 條原始碼宣告生成 `5,393` 個核心定理常量，並經 `lake check --paranoid` 的全部六個獨立證明檢查器驗證透過），其規範和 Lean 庫均為公開。此頁面僅引用該論文中模型提議者執行的公開記錄，其餘內容視為設計背景。

**本頁面聚焦於提議器（proposer）**：即負責建議應嘗試哪種 Form 的可學習部分。檢查器、重放機制以及向其他語言的投影均為公開程式碼，引擎的門控（gate）與 `est_j` 計量則屬於已規定的設計。第 8 節現報告六個現成模型的基準測試，以及記憶體對映的 Gear-0 結晶化結果，並給出首個專門訓練的潛在 Form JEPA 修復提議器（`FormJEPA-v1`，可訓練引數 `8.42M`，基於互不相交的規範 Form S 表示式訓練）。在 `200` 個留出的合成 Form 缺陷中，它修復了 `177/200`；在 `40` 個開放的殘餘任務中，它修復了 `27/40`，且核心 `reported_j` 低於一焦耳。第 8 節還報告了對比式多步間隔能量評分器（`FormEBM-v2`，引數 `5.85M`，使用相同的 `1,387` 個 Form 互不相交劃分），其在未見形狀的 H5 AUROC 上達到 `0.8922`，在 H11 的嚴格 5 步編輯單調性上達到 `93.0%`，同時將可解的檢查呼叫次數減少至 `2.39×`。此外是跨度歸一化的雙頭分解評分器（`FormEBM-v3`，引數 `6.05M`，同一劃分），它將未見形狀的 H5 AUROC 提升至 `0.9437`，H11 嚴格 5 步單調性在 `E_depth` 上達到 `94.0%`、在 `E_total` 上達到 `92.0%`，並將零樣本分佈外 H15 多提議器合併 AUROC 從 `0.2585` 提高到 `0.5278`，其中大跨度有效重寫與短跨度無效重寫的 AUROC 為 `0.6018`。最後是有界的檢查器反饋殘餘閉合，使用公開的標準庫標頭檔案（`H15-Iterative`），以 `0` 次矛盾閉合了 `40/40` 個殘餘任務，並透過 `40/40` 次零呼叫 Gear-0 重放驗證。互動式實驗工具見[互動式實驗](/living/rce-jepa/)。而完整的意圖到 Form 合成、跨模組簽名與追蹤的分佈外能量校準，以及門控收據決策頭，仍屬未解決的問題。

<div id="ladder" class="anchor-alias" aria-hidden="true"></div>

### 確定性優先：提議器之下的階梯

自動化的第一條規則是擁有一個可行的手動過程。RCE-JEPA 所提出的內容只有在已經可行的手動變體或確定性自動化變體之上才有意義；學習得到的提議者是新增在其上的，而不是取代它。因而設計將提議者按梯級排序，精確的提議者首先執行：

1. **複用。** 內容雜湊（其規範文字的雜湊）或無名形狀（將每個名稱替換為其位置的 Form，使得重新命名不改變它）與已存 Form 匹配的 Form 將原樣複用。
2. **按型別查詢。** `rce search` 查詢型別與任務所需型別匹配的已存處理器。
3. **確定性重寫。** `rce fmt` 為規範規則表中方法為 “altered” 的規則寫入重寫；每條規則產生一個結果，第二次執行則找不到可重寫的內容。
4. **有界列舉。** 在規範的無名投影中列舉所有不超過固定上限的微小編輯，每個候選由檢查器評判。
5. **重新命名。** 將一個值名稱在其作用域內變為另一個值名稱，或將一個繫結變為檢查器報告中命名的名稱，最多到固定上限，每個候選由檢查器評判。

學習得到的提議者僅作用於梯級未覆蓋的殘餘任務。它在規範 Form 編輯空間中提出編輯，且同一檢查器對每個提議的評判方式與對梯級候選的評判完全相同。降低隨機模型需要完成的工作量會縮小其動作空間，而較小的動作空間更易於掌握。這就是預期 H10（在商上學習可節省資料）成立的原因，也解釋了 H14 為什麼讓梯級的基準份額成為學習提議者在殘餘上必須超越的基準。梯級是公開的，位於 `rce repair` 的 openIE-dev/rce 中，並在 openie-research-experiments 的 `rce/bench/ladder` 下注冊了三次執行，其檔案將梯級 1-5 標記為 a-e；第 5 階梯為第三次執行新增。它們的結果在下文第 8 節與 H14 一起報告，表明它關閉了其梯級所逆轉的突變類，並且在真實歷史的 41 項變更中關閉了 1 項，因此殘餘幾乎覆蓋了所有真實缺陷。

<div id="rung-f" class="anchor-alias" aria-hidden="true"></div>

`rce repair` 在 openIE-dev/rce 主分支上擁有第六層梯級，標記為 f，僅在梯級 1-5 未關閉任何內容時執行。梯級 f 本身不呼叫模型。由模型在託管服務或本地機器上、或由人工在 RCE 之外編寫的程式，僅以輸入檔案的形式到達此處，每個檔案帶有標記其來源的標籤，並透過其 SHA-256 摘要記錄。檢查器對每個檔案的評判方式與對梯級候選的評判相同，包括突變門：：該門拒絕任何示例或檢查能夠透過單一微小編輯使程式失效的程式；在檢查器判斷之前，改變示例、檢查或法律的提議會被直接拒絕。梯級的模式由規範中的資料決定，可為 `off`、`observe` 或 `auto`，當前保持在 `observe`：每個提議都會被評判，檢查器接受的每個提議都會隨其 diff、摘要和來源一起報告，程式保持開放，且不會覆蓋任何原始檔。在 `auto` 模式下，首個被接受的提議將關閉程式，報告會將該關閉標記為隨機的。

規範僅在記錄的評估滿足提升準則時才允許將 `observe` 更改為 `auto`。該準則已在 openIE-dev/rce 中於任何觀察之前註冊（`rce-repair-rung-f-promotion-2026-11-03`，`sha256: abf7f131f240e3f9...`），並在其旁邊標註了 SHA-256，遵循的規則是：至少 98% 的關閉來自確定性 rung，至多 2% 來自隨機 rung，且每個隨機輸出均受門控。在第 2、3 輪的 151 項任務中，每輪使用任務的原始程式作為已知良好版本，最多 2% 的關閉可來自 rung f；每個被觀察為已接受的提案也必須透過突變門；且任何提案都不得與原始程式相矛盾，即在某些事件序列後表現不同。確定性命令 `rce repair criterion` 從觀察記錄中評估該準則，規範自身的檢查在記錄的評估滿足準則之前會拒絕 `auto` 模式。在提交 `1762fb4b` 的已註冊 151 項任務評估中（在下文第 8 節報告），rung 1 到 5 為每項任務的已知良好原始關閉提供了 `116` 項任務的 `0` 次模型呼叫，留下 `35` 項未完成任務（其中 `25` 項不可解析的 `W-SYN-1` 檔案被 rung f 跳過，`10` 項為未完成的解析任務）。將組合的外部提案（`FormJEPA-v1` 加上記錄的殘餘修復，`91` 項提案被評估）輸入後得到 `3` 項觀察到的 rung-f 接受：`3/3`（`100.0%`）透過突變門，且 `0` 項與原始衝突（`3/3` 已恢復），然而 `119` 項關閉中有 `3` 項為 `2.5% > 2.0%`，因此 `rce repair criterion` 確定返回 `holds: false` 並保持 rung f 處於 `observe` 模式。

<div id="steer" class="anchor-alias" aria-hidden="true"></div>

### 模型引導，引擎渲染

機器人已經以這種方式工作。在 V-JEPA 2-AC，即 V-JEPA 2 影片模型的動作條件版中，規劃器透過最小化預測的未來表徵與目標影象表徵之間的距離來搜尋機器人動作；它從不生成畫素 [B1]。編碼器在超過一百萬小時的影片上進行預訓練，動作條件預測器在不足 62 小時的未標記機器人影片上進行訓練 [B1, abstract]。RCE-JEPA 對程式碼提出相同的劃分：一個學習模型選擇對 Form 的編輯，而引擎從接受的 Form 渲染每一種目標語言。沒有模型會直接輸出程式碼。

程式碼與機器人在一個決定性方面不同。機器人的世界模型必須 *學習* 世界如何運動，$z_{t+1}=g_\phi(z_t,a_t)$。在 RCE 中，轉移函式 $\delta$ 已給出並得到證明，因此前向動力學根本不需要學習。剩下要學習的是逆向過程：哪種編輯將候選項移動到意圖所要求的方向。MuZero 學習模型的原因正如其作者所述，規劃方法 “依賴於對環境動力學的瞭解” [T1, Sec. 1]；這裡這些動力學已經被寫下來。

<div id="one-form" class="anchor-alias" aria-hidden="true"></div>

### 一個真實形式

在架構之前，是物件。這是來自公共倉庫的完整程式（`examples/surface/counter.rce` 位於 openIE-dev/rce，提交 `1762fb4b`），共十四行 RCE 表面語法，未作編輯：

```text
intent "a counter that never goes negative"
    example Inc, Inc, Dec -> 1
    example Dec -> kept: Underflow

state Counter
    n: u64 = 0

event Inc
event Dec

error Underflow

step Counter on Inc -> n + 1
step Counter on Dec -> try n.checked_sub(1) else Underflow
```

將其讀取為 $P=(S,E,\delta,D,\lambda)$。`state` 塊為 S，一個從零開始的無符號 64 位整數。兩個 `event` 行是 E。兩個 `step` 行是 $\delta$。`intent` 塊是對意圖的簡要規範，已在本頁 $\sigma(I)$ 中給出：兩個必需的軌跡，其中一個必須以保留步驟結束。零時的遞減不適用：該步驟在 `Underflow` 時保持狀態不變，且依據定理 T8 狀態保持不變。提議者的任務，如本示例所述：僅依據 `intent` 塊，找出門接受的 `state`、`event` 和 `step` 行。

<div id="architecture" class="anchor-alias" aria-hidden="true"></div>

### 架構

這裡繪製的框是提議者介面。它並非一種架構。提議者讀取意圖和當前 Form 並返回候選編輯或候選 Form。門位於介面之外。JEPA 編碼器在潛在空間中進行預測，是一種例項。經過軌跡訓練的解碼器、擴散程式碼模型、在形式環境中的強化學習、進化搜尋、庫學習以及受約束解碼都是其他例項。下面第 6 節列出每一種例項、它對檢查器的需求、已知的失效模式以及它將推動的假設。決策頭是同一介面的一個小型型別化例項。任何例項僅負責提議，編碼定律不依賴於它。

![Inside a dashed region labelled learned and untrusted: an intent encoder, a proposer acting as an inverse model, an exact rollout by the transition function, a Form encoder with energy, a tree search, and a decision head. Outside it: the gate, which alone admits programs, and the checker and engine, which replay and project. A requires-change arrow returns the broken rule to the search](/figures/rce-jepa/architecture.svg)

*圖 2. 模型引導，引擎渲染。橙色框為學習且不可信；藍色框為由轉移函式進行的精確 rollout，作為搜尋期間的模擬器使用；綠色框為 RCE 論文描述的部分，公開程式碼或指定設計（見該論文）。只有門允許。設計圖，而非資料。*

| 元件 | 角色 | 初始設計 | 原因 |
| --- | --- | --- | --- |
| Form encoder $E_f$ | 將表單及其在示例事件上的追蹤對映到潛在 $z_f$ | 對錶單的規範 JSON（JavaScript 物件表示法）以及追蹤標記使用小型 transformer，並透過 SIGReg（草繪各向同性高斯正則化）[B2] 正則化；第二支路使用離散或軟碼本瓶頸 [B3, B4, B5]（SC-JEPA 的軟碼本與 EMA（指數移動平均）教師和重建錨點 [B5, Sec. 4.4.1 and App. B.1] 一起穩定） | 追蹤定義等價關係，且追蹤是自由的因為 $\delta$ 是精確的。離散標記保持長時預測的穩定性，而連續潛在會累積誤差 [B3]；布林潛在透過按位相等實現精確狀態重新識別，這是 [B4] 中對早期工作引用的動機 |
| Intent encoder $E_I$ | 將 $\sigma(I)$（必需的追蹤、契約、測試、散文）對映到相同空間 | 共享架構，訓練使得已知接受的擬合 $f^\star$ 中 $E_I(\sigma(I))$ 接近 $E_f(f^\star)$ | 將目標和候選放在同一度量中，正如 V-JEPA 2-AC 對目標影象的處理方式 [B1] |
| Proposer $\Pi_\theta$ | 在給定 $z_I$ 和當前 $z_f$ 的情況下，提出型別化的表單編輯 | 一個目標條件的逆模型，LeWAM 將其形狀與 GC-IDM（目標條件逆動力學模型）進行比較，這是 Nguyen 等人 (2026) 的基線，LeWAM 對其進行評估，而非 LeWAM 作者提出的模型 [B6, Sec. 4.2 and App. A.2] | 當 $\delta$ 為精確時，逆過程即為可學習物件 |
| Energy $\mathcal{E}$ | 在門前對候選進行排序 | $\alpha V(f)+\beta\,d(z_{\tau(f)},z_{\sigma(I)})+\gamma\,C(f)$，其中 $C(f)$ 來自 `est_j` | 單獨訓練的能量函式不可比 [T2, Sec. 1.3]；$\alpha,\beta,\gamma$ 在保留切片上擬合，以最大化接受與需要更改之間的 AUROC（受試者工作特徵曲線下面積），並隨每次執行報告 |
| Planner | 在編輯上搜尋 | 對 proposer 編輯進行束搜尋或樹搜尋，使用 $\mathcal{E}$ 評分，並在每個節點進行精確 rollout | V-JEPA 2-AC 使用交叉熵方法（CEM）在連續動作上進行規劃 [B1]；表單編輯是離散且組合的，故 CEM 不適用 |
| Decision head | 透過校準機率進行有界選擇：每個空位的值、排名、等價性判決 | 由 RCE 專案構建的小型決策模型，基於門收據（下一小節）進行訓練 | 校準機率 $p_i$ 對最便宜的級聯進行排序 |

**從不學習:** $\delta$、$\lambda$、fold、hash 鏈、投影、gate 和 promotion 路徑。它們是固定且已認證的，promotion 從不重新訓練它們。

<div id="decision-head" class="anchor-alias" aria-hidden="true"></div>

### 決策頭是提議器，位於門控之外

2026 年出現了一類小型、節能感知的決策模型。決策模型接受一段狀態和一個固定問題，返回每個選項的型別化答案及其機率，且不生成文字；對同一狀態的所有問題在一次請求中得到回答 [B7; B8]。答案受限：是或否、在呼叫方提供的選項集合中進行選擇（Jev 最多 255 項；Laya 的準確率在約 20 項後下降），或在宣告的尺度上給出分數 [B8]。本節列出的成員作為概念的收斂示例，而非 RCE 的組成部分：

- **Laya**，一種約 4.21 億引數的開放權重模型，基於 ModernBERT-large 編碼器並配有兩層決策頭，採用 Apache 2.0 許可證釋出 [B8, B9]。
- **Kev**，一系列基於 Qwen 骨幹的開放決策模型，引數規模從 0.8 到 270 億不等，每個檢查點均附帶已校準的溫度引數 [B10]。
- **Liquid AI 的開放 d1 模型**，d1-3B 與 d1-omni-600M，於 2026 年 10 月 7 日釋出，面向邊緣和物理系統：d1-3B 在 NVIDIA Jetson AGX Thor 上回答單個問題耗時 16 ms，在 Jetson Orin Nano 上耗時 50 ms，能夠讀取攝像頭幀，並在 Isaac Sim 機器人模擬器中展示了在硬體在環設定下模型執行於 Jetson 上的環境導航能力 [B11]。

對該類中一個託管成員的獨立基準測試表明，其選擇機率校準良好，22 個選擇資料集共計 279 925 條答案的期望校準誤差（ECE）為 0.028 [B7]；其二元（是或否）機率校準較差（單標籤 ECE 0.052，多標籤 ECE 0.168），需要調節閾值 [B7, Sec. 4.3]。該類已記錄的弱點包括計數、算術和日期比較，以及在狀態被無關內容填充時準確率下降 [B8, B12]。

決策頭是上述提議者介面中的一個外掛。JEPA 編碼器是另一種外掛。無論是託管還是本地，決策頭僅負責提出建議。

**RCE 專案的計劃**：專案將自行構建決策頭，並在自己的門控收據上進行訓練和校準。在引擎設計中，每一次門控決策都會寫入收據，記錄候選項、結果、違規規則以及 `est_j`，因此校準資料無需額外標註。提供給決策頭的狀態是 Form 的規範化 JSON 及其追蹤資訊，天然體積小，這直接解決了已記錄的填充狀態弱點。決策頭充當提議者。任何決策模型，無論是託管還是本地，由專案或他人構建，都僅提供建議；它永不接受 Form，RCE 的安全性從不依賴於該模型。

<div id="data" class="anchor-alias" aria-hidden="true"></div>

### 資料

V-JEPA 2 對非常大的被動預訓練與一個小的動作條件集合 [B1]。RCE 類比有四個層級。

| 層級 | 來源 | 大小目標 | 訓練方式 |
| --- | --- | --- | --- |
| 被動：形式與痕跡 | 從已固定的公共語料庫中提升的形式，依據 RCE 論文（第 6 節）在程式碼公開後提升；來自該論文生態系統協議的種子生成器的形式（第 2.3 節），以及每個被提升的處理器 | $10^5$ 到 $10^6$ 形式帶痕跡 | 形式編碼器，透過在潛在空間中預測掩碼規則和掩碼痕跡段 |
| 配對：意圖與適配 | 附加到提升程式的測試和合約；形式自身的痕跡作為自生成規範；預註冊的棕地應用；以形式編寫的基準規範 | $10^4$ 對開始 | 意圖編碼器和提議器 |
| 決策收據 | 每一次門控決策 | 無上限，無標註成本 | 決策頭的校準 |
| 硬負例 | 需要更改的裁決，帶有命名的破壞規則；模型提出的等價但門未接受的等價（在 RCE 論文第 5.5 節的模型-提議者執行公開記錄中，18 個提議中 15 個，12 種不同改寫） | 隨每次執行增長 | 對比訊號：有效對無效，有等價對無等價 |

近似重複的 Form 在任何拆分之前透過形狀雜湊去除，保留集的拆分也基於形狀雜湊，而非表面文字。第一個語料庫已存在：Form 語料庫第 1 版（2026 年 10 月 23 日）包含來自公共倉庫（第 4 版，2026 年 10 月 24 日）的 192 種不同手寫程式形狀，其中 55 種帶有意圖塊，負例 3,456 條（343 條需要更改的符合性程式，每條都有其診斷碼，以及 3,113 條檢查器驗證的突變體，包含空白標記和型別資訊，需要跨 31 種診斷碼進行更改），配有資料集卡和基於形狀雜湊的拆分；其生成器位於倉庫中的 `scripts/corpus.py`，資料行位於 [research.openie.dev/data/](/data/#rce-jepa)。這是配對和硬負例層級中最小的規模；被動層級（提升的程式）為空，直至提升流水線公開。在此基礎上，H1 有首次測量，已在執行前預註冊：185 個程式的 rho = b(code)/b(P) 中位數為 9.34，相對於生成的 Python（四分位距 8.45 到 10.81；第 1 版在 173 個程式上為 9.31，Rust 為 17.33，JavaScript 為 11.06，Scala 為 13.66），高於閾值 5；前 173 個程式中有 171 個超過 5（Wilson 95% 區間 0.96 到 1.00）。在壓縮描述長度（gzip）下，Python 的比率為 3.57，Rust 為 5.73，隨後在主要指標旁報告，以免將該數值誤解為資訊內容的宣告：H1 關注的是提案者搜尋的空間，即其詞彙表下的 token 數量。生成的原始碼是參考檢查器自身的，排除共享執行時，且在人口中不存在提升或模型編寫的程式。在 Apple M5 Max 上，提交 `1762fb4b`，H2 現在在作業系統/晶片 `reported_j` 中測量：`rce check` 對每個 Form 檢查的中位耗時為 `7.32 ms`，能耗為 `0.04904 J`（核心 `ri_energy_nj`），相較於本地 `Qwen 3.6 35B-A3B` 上每個候選的 `84.25 J`（`C_check / E_model = 0.000582 <= 0.05`；詳情見下文第 8 節）。以及意圖塊帶來的收益測量，RJ-F2 和 H7 均基於此：在會改變程式行為的突變體中，其自身示例行捕獲了 392 中的 317 條（0.81，Wilson 95% 區間 0.77 到 0.85；54 個程式中有 24 個捕獲全部），未捕獲的更改幾乎全部是一個常量被移動了一位，而沒有任何示例對其進行練習。

<div id="training" class="anchor-alias" aria-hidden="true"></div>

### 訓練簡述

- **編碼器目標。** 潛在預測加 SIGReg，即 LeJEPA 的配方，只需一個權衡超引數且不需要停止梯度或師生方案 [B2, abstract]，以及 LeWorldModel，它透過兩個損失項端到端訓練 [B13, abstract]。同一系列工作給出兩點警示：LeWorldModel 的作者將各向同性高斯目標標記為低內在維度環境中的可能限制 [B13, Sec. 4.2 and Sec. 6]，並將對比逆動力學提出為一種分佈無關的替代方案 [B14]，然而該方案僅在連續控制上評估，並且在離散狀態變化相似的組合拼圖任務上明顯遜於 SIGReg [B14, Appendix D]；此外 SIGReg 和 VISReg “並不保證學習到的潛在表徵保留規劃所需的所有關鍵資訊” [B15, Sec. 4.1]。兩條路徑並行執行，配有輔助頭部預測 Form 的精確、低成本屬性（單調標籤、燃料上限、規則計數）。
- **多步預測。** 使用 k 步遞迴預測進行訓練在 EB-JEPA 消融實驗中顯著提升效果，因其降低了曝光偏差，Pareto 最優點約在 k = 4 附近 [B16, Fig. 3]；RoboJEPA 將自迴歸訓練 rollout 從 K = 2 提升至 K = 10 步的長時程冷卻，僅在大規模計算（約 10<sup>21</sup> FLOPs 以上）時才顯現收益 [B17, Sec. 3.3 and App. C.2]；與規劃器時域匹配的 rollout 一致性項來源於 Temporal-Distance JEPA [B18, abstract]。
- **單調能量。** 單調成本排序使得偏離達成目標軌跡的計劃代價更高；若缺少此項，成本曲面的局部最小值可能導致規劃器產生次優計劃 [B19]。單調性並非任務所保證：EB-JEPA 導航任務是非單調的，因為最佳路徑首先遠離目標 [B16]。這裡它是預註冊的診斷 (H11)，而非假設。
- **提議者。** 在配對層級的意圖、Form 與編輯三元組上進行監督學習，然後在其自身透過門控接受的軌跡上進一步改進：門控即獎勵。
- **永不直接解碼潛在。** MoRAE 報告在凍結的 JEPA 潛在空間中直接生成運動“失敗得非常明顯”，並將失敗歸因於潛在譜的病態條件以及小的潛在誤差在解碼後被放大為大幅偽影 [B20, abstract and Sec. 3]。提議者輸出的是已型別化的編輯；潛在用於排序，而非渲染。

<div id="convergence" class="anchor-alias" aria-hidden="true"></div>

### 收斂：各部分的已有基礎

沒有任何單獨的 RCE-JEPA 部件是全新 的。每個部件都有已有的歸屬，下面列出的是收斂關係，而非優先順序。尚未測量的是整體系統，這正是假設所針對的物件。

| 部件 | 存在位置 | 建立的內容 | 與 RCE-JEPA 的區別 |
| --- | --- | --- | --- |
| 預測緊湊計劃，然後解碼程式 | Latent Programmer [B21] | 從規範預測離散潛在碼，然後生成程式；字串轉換準確率提升 5 到 7 點（相對提升超過 10%），相較最佳基線；在從文件字串生成 Python 程式碼的 BLEU 也更高 [B21, Sec. 5.1 and 5.3] | 開放目標語言，無規範形式，無檢查器 |
| 學習執行，而非僅文字 | LaSynth [B22]; Code World Model (CWM) [B23]; analysis of CWMs [B24] | 潛在執行在受限 C 域中提升合成；CWM 在來自 Python 直譯器和 Docker 環境的觀察-動作軌跡上進行中期訓練 | 動力學被學習；在 RCE 中它們是精確的 |
| 等價類作為學習目標 | EqNet, Allamanis et al. [B25] | 在等價類上訓練的符號表示式的連續表示 | 表示式，而非完整程式 |
| 代理提出，求解器驗證 | Agentic model checking [B26]; verified synthesis for concept design driven by a large language model (LLM) [B27]; AlphaProof, Clover, AutoVerus (Section 3 below) | “Agents propose, solvers verify” 被闡述為原則；針對 Alloy 不變式以及正負場景的 CEGIS 風格合成（反例引導歸納合成） | 提議者生成 token；無潛在規劃，無能量計量 |
| JEPA 作為潛在推理器 | JEPA-Reasoner [B28] | 潛在推理與 token 生成解耦 | 文字領域 |
| 執行前預測成本 | Compiler world models [B29] | 一個轉移模型在潛在空間中展開排程動作以預測終態表示，排序器利用該表示在更少硬體測量之前對候選進行排序；該分數是工作負載內部的排名，而非校準成本 [B29, Sec. 3.2 and Sec. 6] | 僅張量程式排程 |
| 離散潛在 | Discrete-JEPA [B3]; discrete world models via regularization [B4]; SC-JEPA [B5] | 離散 token 能保持長期符號預測的穩定性 [B3]；在無重建的情況下學習布林潛在（規劃留待未來工作）[B4]；軟碼本瓶頸，配合 EMA 教師和重建錨點，以穩定一步潛在預測，而非長期展開 [B5] | 合成影象、拼圖、時間序列；而非程式 |
| 穩定的 JEPA 訓練 | LeJEPA [B2]; LeWorldModel [B13] | 無 collapse 的訓練，不使用 stop-gradient、教師網路或超引數排程器；仍採用標準學習率預熱和餘弦排程 [B2, abstract and Sec. 6.1]；不使用 stop-gradient、EMA 或預訓練編碼器，採用兩項損失 [B13, Sec. 3.1] | 可作為目標函式複用；僅在影象 [B2] 和畫素 [B13] 上驗證，未在程式資料上測試 |
| 小型校準決策模型 | Laya [B9]; Kev [B10]; Liquid AI open d1 [B11]; benchmark [B7] | 帶有每個選項機率的型別化答案。Kev 在每個檢查點提供已擬合的溫度 [B10]；Laya 提供過度自信的答案（平均 ECE 0.466），僅在進行每種型別的溫度重新擬合後達到 0.081 [B9]。延遲：在 T4 GPU 上 Laya 每個問題約 33 到 40 毫秒，在 H100 上 Kev 對六個問題為 18.1 毫秒，但在 CPU 或 Mac 上為數百毫秒（Laya 在 CPU 上 193 到 464 毫秒，Kev-4B 在 M5 Mac 上 721 毫秒）[B9, B10]；d1-3B 在 Jetson AGX Thor 上每個問題 16 毫秒，在 Jetson Orin Nano 上 50 毫秒 [B11]；一位託管成員獨立對校準進行基準測試 [B7] | 沒有世界模型；在 RCE-JEPA 中，決策頭是多個提議者之一 |
| 基於追蹤訓練的提議者 | Code World Model [B23], Section 3 below | 在 Python 執行追蹤和代理軌跡上進行中期訓練。SWE-bench 驗證的 pass@1 為 53.9% 基線，使用最多 16 次取樣時為 65.8%，如報告所述 | 動力學被學習。在 Form 中轉移是精確的。作者將追蹤預測稱為“第一步” |
| 評估器門控的進化搜尋 | AlphaEvolve (Novikov et al., Section 3 below) | 模型提出編輯。自動評估器決定。這裡使用的核心示例是 4×4 複數矩陣乘法，需 48 次標量乘法 | 在存在評估器的情況下有效。該報告未使用 Form 商 |
| 取樣時的約束 | Type-constrained decoding (Mündler et al., the Swiss Federal Institute of Technology Zurich and the University of California, Berkeley, Section 3 below) | 在 HumanEval 上編譯錯誤下降 75.3%，在 MBPP 上下降 52.1%。僅語法錯誤：9.0% 和 4.9% | TypeScript 規模。型別並非完整的接受規則 |
| 規範到已驗證程式碼 | Vericoding (Bursuc et al., Section 3 below) | 12,504 條規範。成功率為 Dafny 82.2%，Verus 44.2%，Lean 26.8%。摘要將這些比例四捨五入為 82%、44% 和 27% | 規範仍需編寫。自然語言描述貢獻有限 |

<div id="specification-cost" class="anchor-alias" aria-hidden="true"></div>

### 規範成本的命名

檢查器保證 Form 有效；但它並不保證該 Form 是所期望的。在經驗證的 LLM 驅動的概念設計合成中，僅使用不變式的合成“快速達到了已驗證的設計，但往往在不同執行之間產生不一致的設計”，這表明“僅靠不變式會對設計任務約束不足”；情景引導的合成比自然語言提示更一致地恢復了預期設計，儘管最小情景可能出現過擬合 [B27, abstract]，在 3 種應用和 12 種變體以及一種 LLM 配置下 [B27, Sec. 5]。主要的失敗“不是有界驗證的失敗，而是規範覆蓋的失敗” [B27, Sec. 5.6]。在 seL4 中，抽象規範大約耗時 4 人月，證明大約耗時 20 人年（Klein 等，2009，下面第 2 節）。封閉的程式世界使接受變得精確且搜尋可解。它將意圖的不確定性轉移到 $\sigma(I)$；並未消除不確定性。下面的反例生成器 RJ-F2 將該成本公開並可度量。

<div id="h11-h13" class="anchor-alias" aria-hidden="true"></div>

### 提議器假設

提案者透過 H11（單調能量）、H12（決策頭校準）和 H13（離散對抗連續潛變數）進行測試，並根據確定性梯形的殘差（H14、H15）進行評分。所有十五個假設 H1 至 H15 按數值順序列出，並在下文第 8 節的同一表格中給出閾值，遵循相同的約定：在執行前預註冊，凍結引擎提交併記錄二進位雜湊，對每個臂使用相同的門。

H3 控制現在已固定：使用相同的門和相同的成本核算，Qwen2.5-Coder-1.5B 提出表面碼，該臂已在 RCE 論文（第 5.5 節）中執行，其中該門未接受 18 個提議等價中的 15 個，僅接受了一個不同的重寫規則，而該規則已在引擎中存在。

<div id="falsifiers-moved" class="anchor-alias" aria-hidden="true"></div>

**反駁者。** 對前提本身的反駁者 RJ-F1 至 RJ-F6 現在緊隨它們所檢驗的假設，直接位於 [第 8 節以下的表格](#falsifiers)之後。

<div id="risks" class="anchor-alias" aria-hidden="true"></div>

### 風險與緩解措施

| 風險 | 證據 | 緩解措施 |
| --- | --- | --- |
| 解碼潛在向量會放大微小錯誤 | 在凍結的 JEPA 潛在空間中直接生成運動時表現極差，原因在於光譜條件不良和解碼器放大 [B20] | 永不解碼潛在向量；提議者輸出已標記的編輯，門控檢查這些編輯 |
| 表徵未收斂卻學習了錯誤的內容 | SIGReg 下的 “物理表徵懶惰” [B15] | 輔助的精確屬性頭；逆動力學正則化器 |
| 各向同性先驗不匹配低維 Form 空間 | [B13]; [B14] | SIGReg 與對比逆動力學臂並列使用，需記住逆動力學臂在離散謎題狀態上較弱 [B14] |
| 能量項不具可比性 | [T2, Sec. 1.3] | 為每個實驗擬合 $\alpha,\beta,\gamma$ 並公開發布 |
| 決策頭在填充狀態下退化 | 類的已記錄弱點 [B8, B12] | 僅輸入規範的 Form JSON 並進行追蹤 |
| 表達能力上限 | Rice 定理 [T3]; 受限語言 | 提升覆蓋率即為度量；RJ-F1 為否定者 |
| 規範成本佔主導 | seL4 工作量（下文第 2 節）；不變約束不足 [B27] | RJ-F2；捕獲執行程式追蹤並推斷合約的工具，作為獨立交付物 |
| 基準預言機弱點 | PatchDiff（Wang、Pradel 與 Liu，第 3 節）：7.8% 被計為正確的補丁在開發者測試中失敗，解決率被高估約 6.4 點。METR 對 2025 年初工具的試驗（Becker 等，第 3 節）：16 位開發者，246 項任務，測得完成時間高出 19%。預測值低 24%。事後估計低 20% | 接受即為門控加回放，而非測試套件。第 8 節 (H15) 強制 `rce check` 加上對每個候選的義務保持 |
| 學習的規劃延遲 | V-JEPA 2 模型預測控制每個動作約耗時 16 秒 [B1] | 在 Form 上搜尋並使用精確檢查器（Apple M5 Max 上 `7.32 ms` / `49.04 mJ`）以及 Gear-0 晶體化（每次查詢 `0.325 µs` / `1.77 µJ`）以限制重複 rollout |

分階段試點計劃從資料引擎到收斂，針對每一階段設定預註冊和退出標準，隨專案工作筆記儲存並在此概述：Phase 0 構建提升語料庫和接收資料集，並測量 H14 的確定性階梯，該階段無需學習型提議者；Phase 1 訓練 Form 編碼器並測試 H1、H5 與 H11；Phase 2 構建並校準決策頭 (H12)；Phase 3 訓練專用 JEPA 提議者和規劃器以滿足令牌控制 (H3、H4、H10、H13)，擴充套件第 8 節報告的首個單次離線 H15 基線；Phase 4 將晶片上 `reported_j` (H2) 擴充套件至外部牆表計 `measured_j` (H8、H9)；Phase 5 執行收斂協議，其中 Gear-0 提升使模型在每個閉合形狀上脫離迴圈。與 Phase 0 同時進行的是 vericoding 基準的一個切片（來源 C34，列於下文“透過承諾實現收斂”），選取其在 Dafny、Verus 與 Lean 中的狀態機形任務，將其提升為 Forms 並在 RCE 門控下與已釋出的 vericoding 結果一起評分，作為從規範到 Form 步驟的外部基準 (H6、H7 與 H8)。

<div id="proposer-references" class="anchor-alias" aria-hidden="true"></div>

### 提議者參考文獻

標有 [T] 的參考文獻列於下文的論文參考文獻部分；對第 2、3 和 5 節的引用指向本頁下文各節。標籤遵循下文主要參考文獻的慣例。此處 **Full** 表示已通讀全文，包括參考文獻和附錄；對於 B9 和 B10，在 2026 年 10 月 14 日閱讀了實時模型卡和 README。

1. [B1] M. Assran et al., "V-JEPA 2: Self-Supervised Video Models Enable Understanding, Prediction and Planning", 2025. [arXiv:2506.09985](https://arxiv.org/abs/2506.09985). Full.
2. [B2] R. Balestriero and Y. LeCun, "LeJEPA: Provable and Scalable Self-Supervised Learning Without the Heuristics", 2025. [arXiv:2511.08544](https://arxiv.org/abs/2511.08544). Full.
3. [B3] J. Baek et al., "Discrete JEPA: Learning Discrete Token Representations without Reconstruction", 2025. [arXiv:2506.14373](https://arxiv.org/abs/2506.14373). Full.
4. [B4] D. Bizzaro and L. Serafini, "Discrete World Models via Regularization", 2026. [arXiv:2603.01748](https://arxiv.org/abs/2603.01748). Full.
5. [B5] Y. He et al., "SC-JEPA: Stabilizing Latent Predictive Learning for Time-Series Anomaly Prediction", 2026. [arXiv:2602.04643](https://arxiv.org/abs/2602.04643). Full.
6. [B6] M. Fu et al., "LeWAM: End-to-End World and Action Modeling with JEPAs", 2026. [arXiv:2610.12818](https://arxiv.org/abs/2610.12818). Full.
7. [B7] T. Deußer, L. Sparrenberg and R. Sifa, "Evaluating and Benchmarking the System One Model Jev", 2026. [arXiv:2609.37647](https://arxiv.org/abs/2609.37647). Full.
8. [B8] W. Wu, "Jev vs Laya: Comparing and Choosing Between Closed-Source and Open-Source System One Decision Models", 23 September 2026. [wilsonwu.me](https://wilsonwu.me/en/blog/2026/jev-vs-laya/). Full.
9. [B9] Nandakishor M (Convai Innovations), Laya model card. [Hugging Face](https://huggingface.co/convaiinnovations/laya). Full (read live 14 October 2026).
10. [B10] J. Palmer, Kev. [GitHub](https://github.com/jaredpalmer/kev). Full (README, read live 14 October 2026).
11. [B11] Liquid AI, "Open d1: Edge decision models for text, vision, and audio", 7 October 2026. [liquid.ai](https://www.liquid.ai/blog/d1-open). Full.
12. [B12] Sanity, "Decision model" (glossary). [sanity.io](https://www.sanity.io/glossary/decision-model). Full.
13. [B13] L. Maes, Q. Le Lidec, D. Scieur, Y. LeCun and R. Balestriero, "LeWorldModel: Stable End-to-End Joint-Embedding Predictive Architecture from Pixels", 2026. [arXiv:2603.19312](https://arxiv.org/abs/2603.19312). Full.
14. [B14] J. Boylan and C. Hokamp, "No Gaussian Required: Contrastive Inverse Dynamics for JEPA World Models", 2026. [arXiv:2608.17542](https://arxiv.org/abs/2608.17542). Full.
15. [B15] P. Zhu et al., "Spectral-Target Physical Latent Structuring for JEPA-Style World Models", 2026. [arXiv:2609.04264](https://arxiv.org/abs/2609.04264). Full.
16. [B16] B. Terver et al., "A Lightweight Library for Energy-Based Joint-Embedding Predictive Architectures", 2026. [arXiv:2602.03604](https://arxiv.org/abs/2602.03604). Full.
17. [B17] A. Zholus et al., "RoboJEPA: Scaling Robotic Latent World Models", 2026. [arXiv:2610.10515](https://arxiv.org/abs/2610.10515). Full.
18. [B18] J. Bai and J. Xiong, "Temporal-Distance JEPA: Plan-Aware Representation Learning for Latent World Model Predictive Control", 2026. [arXiv:2607.25337](https://arxiv.org/abs/2607.25337). Full.
19. [B19] A. Chahe, S. Cai and L. Zhou, "Latent World Models with Monotone Planning Costs for Image-Goal Navigation", 2026. [arXiv:2608.09073](https://arxiv.org/abs/2608.09073). Full.
20. [B20] Y. Zhu et al., "MoRAE: Flow-Friendly Self-Supervised Latents for Text-to-Motion Generation", 2026. [arXiv:2607.29180](https://arxiv.org/abs/2607.29180). Full.
21. [B21] J. Hong, D. Dohan, R. Singh, C. Sutton and M. Zaheer, "Latent Programmer: Discrete Latent Codes for Program Synthesis", ICML 2021. [PMLR PDF](https://proceedings.mlr.press/v139/hong21a/hong21a.pdf). Full.
22. [B22] X. Chen, D. Song and Y. Tian, "Latent Execution for Neural Program Synthesis", NeurIPS 2021. [arXiv:2107.00101](https://arxiv.org/abs/2107.00101). Full.
23. [B23] Meta FAIR CodeGen Team, "CWM: An Open-Weights LLM for Research on Code Generation with World Models", 2025. [arXiv:2510.02387](https://arxiv.org/abs/2510.02387). Full.
24. [B24] B. Rahmani, "Debugging Code World Models", 2026. [arXiv:2602.07672](https://arxiv.org/abs/2602.07672). Full.
25. [B25] M. Allamanis, P. Chanthirasegaran, P. Kohli and C. Sutton, "Learning Continuous Semantic Representations of Symbolic Expressions", ICML 2017. [arXiv:1611.01423](https://arxiv.org/abs/1611.01423). Full.
26. [B26] Y. Sun, J. Liu, D. Kroening and J. Xue, "Agentic Model Checking", 2026. [arXiv:2605.21434](https://arxiv.org/abs/2605.21434). Full.
27. [B27] A. Cunha, "Verified LLM-Driven Synthesis for Concept Design", 2026. [arXiv:2607.15718](https://arxiv.org/abs/2607.15718). Full.
28. [B28] B. K. Liu, Z. P. Chen and D. P. Woodruff, "JEPA-Reasoner: Decoupling Latent Reasoning from Token Generation", 2025. [arXiv:2512.19171](https://arxiv.org/abs/2512.19171). Full.
29. [B29] H. Pan et al., "Toward Compiler World Models: Learning Latent Dynamics for Efficient Tensor Program Search", 2026. [arXiv:2606.09312](https://arxiv.org/abs/2606.09312). Full.
30. [B30] Open Interface Engineering, "Exact-proposer ladder: registered run", openIE-dev/openie-research-experiments, `rce/bench/ladder/exact-proposers/`: registration committed before the run at `3030469d`, results at `70a0a776` (pull request #21); ladder openIE-dev/rce `6d04a096`. [GitHub](https://github.com/openIE-dev/openie-research-experiments/tree/main/rce/bench/ladder/exact-proposers). Full.
31. [B31] Open Interface Engineering, "Exact-proposer ladder on real defects: registered run", openIE-dev/openie-research-experiments, `rce/bench/ladder/real-defects/`: registration committed before the run at `64e70389`, results at `00e3b005` (pull request #22); ladder openIE-dev/rce `7dc4eded`. [GitHub](https://github.com/openIE-dev/openie-research-experiments/tree/main/rce/bench/ladder/real-defects). Full.
32. [B32] Open Interface Engineering, "Exact-proposer ladder with renames: registered run", openIE-dev/openie-research-experiments, `rce/bench/ladder/rung-e/`: registration committed before the run at `be5f370d`, results at `3a5227c2`, merged at `f76ba9d8` (pull request #23); ladder openIE-dev/rce `8a5d90ea`. [GitHub](https://github.com/openIE-dev/openie-research-experiments/tree/f76ba9d8d02d57b773afbf105333417d55f72e2c/rce/bench/ladder/rung-e). Full.
33. [B33] Open Interface Engineering, "RCE-JEPA H2, single-shot H15, and Shape D (DNULLMM1) Gear-0 on the 40 open residual tasks", registered 22 November 2026 (`rce-jepa-h15-and-shape-d-gear0-2026-11-22`, `sha256: b64c4c671ae85755...`) on `openIE-dev/rce` at commit `1762fb4b` (20 November 2026, binary `sha256: 1d3b0d07ff5b2e8f...`), Apple M5 Max dual-channel `reported_j` receipts (`measured_j = None`, `board_metered = false`). [research.openie.dev/data/](/data/#rce-jepa). Full.
34. [B34] Open Interface Engineering, "FormJEPA-v1 latent Form repair proposer, 3-Gear Cascade, and rce repair rung f criterion evaluation on the 151-task ladder and 40 residual tasks", registered 22 November 2026 (`rce-jepa-form-jepa-v1-2026-11-22`, `sha256: 22682e6e936ec120...`; `rce-repair-rung-f-wave3-eval-2026-11-22`, `sha256: 04aff4b2b44cdbea...`) on `openIE-dev/rce` at commit `1762fb4b` (Linux x86_64 binary `sha256: 5ef9931ff23a310f...`), AMD Ryzen AI Max+ 395 Linux powercap RAPL `reported_j` receipts (`measured_j = None`, `board_metered = false`). [research.openie.dev/data/](/data/#rce-jepa). Full.
35. [B35] Open Interface Engineering, "FormEBM-v2 contrastive multi-step margin latent energy scorer (H5, H11) and H15-Iterative bounded checker-feedback residual closure (40/40) with DNULLMM1 Gear-0 v2 crystallization", registered 23 November 2026 (`rce-jepa-form-ebm-v2-2026-11-23`, `sha256: 128f17e69361ea89...`; `rce-jepa-h15-iterative-2026-11-23`, `sha256: a7774d3bd03ae450...`) on `openIE-dev/rce` at commit `1762fb4b` (Linux x86_64 binary `sha256: 331464496009d98a...`), AMD Ryzen AI Max+ 395 / Radeon 8060S Linux powercap RAPL `reported_j` receipts (`measured_j = None`, `board_metered = false`). [research.openie.dev/living/rce-jepa/](/living/rce-jepa/) · [research.openie.dev/data/](/data/#rce-jepa). Full.
36. [B36] Open Interface Engineering, "FormEBM-v3 span-normalized two-head decomposed contrastive energy scorer (H5, H11, and zero-shot OOD H15 cross-span transfer)", registered 23 November 2026 (`rce-jepa-form-ebm-v3-2026-11-23`, `sha256: cb7ee1ac8dc5c594...`) on `openIE-dev/rce` at commit `1762fb4b` (Linux x86_64 binary `sha256: 386be0c26389550e...`; checkpoint `sha256: 71e642f1bb0b9c06...`), AMD Ryzen AI Max+ 395 / Radeon 8060S Linux powercap RAPL `reported_j` receipts (`measured_j = None`, `board_metered = false`). [research.openie.dev/living/rce-jepa/](/living/rce-jepa/) · [research.openie.dev/data/](/data/#rce-jepa). Full.

<div id="thesis" class="anchor-alias" aria-hidden="true"></div>

## 論點：軟體構建處於「編碼法則」確立之前

試想 1660 年代的歐洲。開普勒已在《新天文學》（1609）中發表了行星運動的兩條規律，又在《世界的和諧》（1619）中發表了第三條 [T4]。伽利略與惠更斯從關於運動的假設中推導出了可檢驗的結論 [T5, Sec. 1]。炮手、磨坊工匠與造船工匠憑經驗法則和漫長的學徒生涯從事建造。天空已被極為細心地觀測了兩千年，然而預測仍是一片拼湊之作。據喬治·史密斯記述，牛頓"熟悉計算行星軌道的七種不同方法，精度大致相當"，而計算所得的位置"有時偏差多達月球視直徑的四分之一" [T5, Sec. 2]。當時有許多精良的星表，卻沒有任何一套理論能說明這些星表為何有效。

1687 年，《自然哲學的數學原理》問世。寥寥數條運動公理加上一個平方反比力，由此便可預先計算軌跡，在鑄造炮管之前估算成本，而誤差所指向的是新天體，而非運氣不佳。史密斯總結了這一變革：《原理》之後，"物理理論在回答關於世界的具體問題時獲得了凌駕於觀測之上的首要地位" [T5, Sec. 1]。伽利略關於勻強重力的結果並未消失，而是成為平方反比引力的一個極限情形，該理論進而解釋了行星偏離開普勒定律的種種偏差 [T5, Secs. 1 and 2]。

用平常話說，其前提是：**軟體構造實踐（包括當今大語言模型輔助程式設計）處於"程式設計定律"誕生之前的階段。** 此處"軟體構造實踐"指從業者與系統，即人類開發者與程式碼生成模型，他們依靠經驗性的試驗、測試與審查來產出程式碼，而非從形式規則集推導得出。這一實踐今日仍停留在17世紀60年代的水平。它具備細緻的觀察：pass@k（k個取樣程式中至少一個通過測試的機率），用於下文第4節；以及SWE-bench Verified（一個經過審查的程式碼倉庫問題集），用於下文第3節。它具備工藝技巧：提示詞措辭、重試機制與反覆試錯。程式碼生成模型的輸出是機率分佈的取樣結果，因此同一請求明天可能產生不同的程式；當ChatGPT（預設溫度下的gpt-3.5-turbo）被問及同一程式設計問題五次時，在三個資料集中有47.56%至75.76%的問題不存在任何一個測試使五次回答的輸出完全相同，且"將溫度設為0並不能保證程式碼生成的確定性"（Ouyang et al., 2023，摘要）。實踐中人類一側所呈現的規律性，用Lehman的話說，是那些"源於人員與組織的習慣與實踐"的規律 [T6, Sec. V-A, p. 1069]。Hoare及其同事於1987年指出了同樣的缺口："那麼，為軟體工程專業提供形式基礎的程式設計定律究竟是什麼？許多程式設計師可能連一條定律都無法引述" [T7, p. 673]。Dijkstra早已標明瞭該實踐至今仍依賴的經驗方法的侷限："程式測試可以是發現缺陷存在的有效手段，但對於證明缺陷不存在則完全無能為力" [T8, Argument three]。程式沒有公認的守恆量，程式碼生成器也不遵循任何運動方程，成本是在事後以詞元數和電能來度量的，而非在工作開始前計算得出。

"程式設計定律"命名的是工藝層，其定義與下文另外三個層次一併給出。RCE-JEPA提案作為猜想在此陳述：該工藝可以獲得一小組規則，藉助其下各層的成果，在程式碼執行之前即可計算出所產出程式碼的行為與成本。候選規則為：(L1) 確定性轉換規則，(L2) 每次轉換的資訊與能量核算，(L3) 每個程式的規範形式（即壓縮），以及(L4) 一條組合規則，使L1至L3在程式合併時得以保持。[Reality Code Engine (RCE)](/about/rce/) 為每項候選規則提出了具體方案；假設H1至H15是相應的檢驗，按數字順序列於下文第8節的一張表中。本節中凡未附數字與來源的內容，均非實測結果。

該類比存在侷限性，現陳述如下。牛頓描述的是一個無人設計的世界；程式則由人編寫，因此其規則在一定程度上是被選擇的，而非被發現的。力學涉及連續量與嚴格的能量守恆；程式的狀態是離散且有限的，晶片所消耗的能量取決於硬體，而不僅僅取決於程式本身。Rice 定理 [T3] 表明，不存在通用過程能夠判定任意程式所計算內容的任何非平凡性質，而停機問題 [T9] 是其中最廣為人知的情形；RCE 僅透過在一種受限語言中工作來規避上述限制，該語言的程式攜帶終止界，而這一限制在可表達性方面是有代價的。最後，即便是《*自然哲學的數學原理*》本身也並非"鐘錶宇宙"：Smith 指出，該方面"由拉普拉斯所新增" [T5, Sec. 1]；單憑運動公理並不能解決力學中的所有問題，因為對於非質點的物體，這些公理"必須輔以進一步的原理" [T5, Sec. 5]；而且"牛頓理論現在被認為僅在有限條件下以高度近似的方式成立" [T5, Sec. 1]。這一主張是類比，而非等價。

<div id="not-yet" class="anchor-alias" aria-hidden="true"></div>

### 從理論到實踐的四個法則層次

四個短語很容易混淆，本頁將其嚴格區分。每個短語對應不同的層次，從理論到科學再到藝術依次排列，且各自在當今的形式化程度上有所不同。本文中這四個短語絕不互換使用。

![A spectrum from theory to art with four separate layers: "Laws of Computation", "Laws of Programming Languages", "Laws of Programming" and "Laws of Coding", each with its question, its representative work and how formalized it is today, and RCE-JEPA drawn as a bridge across the layers rather than a merger](/figures/rce-jepa/layers.svg)

*圖 3. 該譜系。從左至右依次為："Laws of Computation"（理論）、"Laws of Programming Languages"與"Laws of Programming"（科學）、"Laws of Coding"（藝術）。每個層次下方的條形圖表示其當今的形式化程度，這是一種定性判斷，詳見下表說明。RCE-JEPA 被繪製為一座在各層之間傳遞證據的橋樑，而非將各層合併。本圖為定性示意圖，非資料圖。*

| 層次 | 定義 | 研究者 | 當今形式化程度 |
| --- | --- | --- | --- |
| "Laws of Computation" | 物理與資訊極限：什麼是可計算的，以及在資訊、時間和能量方面的代價。 | Shannon [T10]；Landauer [T11]；Bennett 與 Landauer [T12, T13]；Turing [T9] 與 Rice [T3]；Lloyd [T14]；Wolpert [T15]；Carette、James 與 Sabry [T16]。 | 極限方面存在精確定理：以位元計量的資訊量、擦除下界 $k_BT\ln 2$、不可判定性。目前尚無統一理論能預測給定程式在給定機器上的代價；Bennett 與 Landauer 指出，其極限"與現代技術的實際極限相距甚遠"[T13, 第 48 頁]。 |
| "Laws of Programming Languages" | 語義學與型別理論：確定某語言中程式含義的規則。 | Hoare 的公理語義 [T17]；Milner [T18]；Harel [T19]；Lamport [T20]；Berry 與 Gonthier [T21]；Halbwachs 等 [T22]；Leroy 的驗證編譯器與 Letouzey 的提取（見下文第 1 節）。 | 對於部分語言和編譯器已完全形式化，並在 CompCert 中經過機器驗證（見下文第 1 節）。形式化語義是語言被設計時所具備的屬性，並非每種語言都具備。 |
| "Laws of Programming" | 正確程式構造的代數定律：用於對程式進行變換並從規約推導程式的等式。 | Hoare、Hayes、He、Morgan、Roscoe、Sanders、Sorensen、Spivey 與 Sufrin [T7]；Dijkstra 的程式推導方法與 Bird 的列表演算（見下文第 1 節）。 | 針對一種小型語言已整理出近百條定律 [T7]；據作者自述，"距離了解如何將其直接應用於現代技術所要求規模的正確高效程式設計，仍有很長的路要走"[T7, 第 686 頁]。 |
| "Laws of Coding" | 由人或模型生成可執行程式碼的經驗性技藝。這是當今 AI 程式設計所處的層次。 | Brooks [T23]；Lehman [T6]；Hindle 等 [T24]；下文第 3 節中的各項報告。 | 僅有經驗性規律與基準測試，尚無定律。AI 程式設計工具的輸出為取樣結果，因此同一請求可能產生不同的程式（Ouyang 等，2023，見上文引用）。 |

**RCE-JEPA 與各層次的關係。** RCE-JEPA 是一座橋樑，而非一次融合。它工作於"編碼定律"層，其中學習模型負責提出程式碼，並將每個提案與其下方各層相連：Form 具有固定含義（"程式語言定律"），已接受的 Form 可依據既定規則進行變換（"程式設計定律"），其代價須對照物理極限加以核算（"計算定律"）；RCE 目前以整數單位計量該代價，而非焦耳。下文每條假設均註明其所檢驗的層次。若此橋樑成立，則這門技藝將獲得借鑑自科學與理論的規則，而各層次仍保持獨立。

力學有其《自然哲學的數學原理》，計算科學尚無。上文所列"計算定律"的各組成部分是精確的，但它們尚未被整合為一套能夠同時預測行為與代價的正式體系，正如《原理》將開普勒與伽利略的規律統一起來那樣。這是一個懸而未決的開放問題，而非已解決的問題。

這一空白並非前人的失敗。每個時代都在其機器、資訊理論以及構建與最佳化程式的技藝所允許的範圍內盡其所能。下方時間線說明了每個時代所擁有的條件，資料來自所引文獻，並呈現了各時代的成就。

![從 1940 年代至今分為五個時代的時間線，每個時代包含三條軌道：硬體、資訊理論，以及用於構建和最佳化演算法的應用電腦科學，展示了來源註明的硬體資料與里程碑成果，以"計算定律"這一開放問題作為結尾](/figures/rce-jepa/eras.svg)

*圖 4. 通往"計算定律"之路上的五個時代。上軌道：硬體，資料來自下表所列文獻。中軌道：資訊理論。下軌道：用於開發和最佳化演算法的應用電腦科學（編譯器、複雜性理論、綜合、驗證）。右側方框為開放問題：統一的"計算定律"。本圖為歷史示意圖，非實測資料。*

| 時代 | 硬體（儲存、運算、能耗） | 資訊理論 | 演算法應用電腦科學 | 所實現的可能性及其侷限所在 |
| --- | --- | --- | --- | --- |
| 1940s 至 1950s | 單副本機器，其記憶體"通常過小"，執行速度"通常過慢"[T8]。在 IBM 704 上，一個包含 47 條語句的 FORTRAN（公式翻譯）程式編譯需"六分鐘，生成約 1000 條指令"[T25, PDF p. 2]。 | Shannon（1948）將資訊化為可度量的量："通訊的基本問題在於在某一點精確或近似地再現在另一點所選取的訊息"[T10, Introduction, p. 1]。 | 首批最佳化編譯器[T25]。 | 從公式到機器碼的翻譯實現了自動化。每條指令與每個記憶體字都彌足珍貴，因此工作重心在於將程式壓縮排機器，正如 Dijkstra 所回憶的那樣[T8]。 |
| 1960s | IBM System/360（1964）的四種型號在記憶體容量上相差 16 倍，在效能上相差 50 倍，卻共享同一指令集[T26]。 | Landauer（1961）將資訊擦除與熱量相關聯[T11]；Solomonoff、Kolmogorov 與 Chaitin 將複雜性定義為最短描述長度[T27, T28, T29]。 | Hoare 提出用於程式正確性證明的公理化基礎（1969）[T17]。 | 正確性與資訊在理論層面獲得了精確定義。Dijkstra（1972）指出：隨著"可用機器的能力增長逾千倍，社會應用這些機器的雄心也隨之同步膨脹"[T8]，軟體危機隨之而來。 |
| 1970s 至 1980s | Alto（1973）：具有 4,096 個 32 位字的可寫控制儲存器；VAX-11/780（1977）：具有 5,120 個 96 位字的控制儲存器；Moore 於 1975 年預測電晶體密度每兩年翻倍[T26]。 | Bennett（1973）證明通用計算機"可在每一步均實現邏輯可逆，同時保持其簡潔性及執行通用計算的能力"[T30, abstract, p. 525]；Bennett 與 Landauer（1985）闡明瞭物理極限[T13]。 | Brooks（1986）將本質複雜性與偶然複雜性加以區分[T23]；Hoare 與八位合著者為一種程式語言給出了近百條代數定律[T7]；Lehman 提出軟體演化的經驗規律[T6]。 | 程式成為代數物件。Hoare 等人坦承尚存的差距："我們距離知曉如何將這些定律直接應用於現代技術所要求規模的正確且高效程式的設計，仍相去甚遠"[T7, p. 686]。 |
| 1990s 至 2000s | 指令級並行與更快的電晶體使效能在 1986 年至約 2002 年間每年增長約 50% [T26]。 | Lloyd（2000）以能量為界約束每秒運算次數 [T14]。 | McKee（1995）提出計算的基本定律 [T31]；機器驗證的編譯器與核心，即 CompCert 與 seL4（見下文第 1 節）。 | 證明已觸達真實系統，但代價高昂：seL4 的證明耗費約 20 人年（見下文第 1 節）。 |
| 2010s 至今 | Dennard 縮放"至 2012 年幾乎歸零"；一次 32 千位元組快取訪問的能耗約為 32 位加法的 200 倍，片外 DRAM（動態隨機存取記憶體）的能耗約為末級快取訪問的 10 倍；谷歌 TPU（張量處理單元）v1 每週期執行 256 x 256 次乘累加運算，配備 24 兆位元組本地儲存器，在其工作負載上的能效是 CPU 的 80 倍以上 [T26]。一個擁有 650 億引數的語言模型每輸出一個詞元約消耗 3 至 4 焦耳（Samsi 等，見下文第 4 節）。 | Wolpert 的計算隨機熱力學 [T15]；預測被證明等價於語言模型的壓縮 [T32]；Carette、James 與 Sabry 基於資訊守恆重建計算模型 [T16]。 | 學習型程式碼生成器；模型加驗證器迴圈；確定性模擬測試（持此觀點者見下文）。 | 在提議者廉價且充裕的情況下，驗證既廉價又精確。針對硬體重寫的 Python 矩陣乘法執行速度"提升逾 62,000 倍" [T26]：程式與其機器之間的距離如今已相當巨大，可被度量，且值得彌合。 |

**為何進展在當下成為可能（觀點，待檢驗）。** 有三項條件從未同時具備，而今日均已實現。面向真實系統的機器驗證工具已然存在，因此規則可被強制執行，而非僅憑期望。學習型模型能夠批次提出候選程式，數量可達數千之多，從而使尋找滿足規則之程式的搜尋代價變得可承受。此外，能耗資料可直接從普通硬體的計數器中讀取，因此成本可與預測相互印證，而非依賴猜測。此前的每個時代，上述三項條件中至少有一項付之闕如。這一切並不使"計算定律"的出現成為必然；而是使其變得可檢驗，這正是以下各假說的目的所在。

<div id="symbols-used-in-this-section" class="anchor-alias" aria-hidden="true"></div>

### 本節使用的符號

- $P=(S,E,\delta,D,\lambda)$：將程式視為函式式狀態機。$S$ 為有限狀態集；$E$ 為有限事件集（輸入）；$\delta: S\times E\to S$ 為轉移函式；$D$ 為推導集，即由純函式從某一狀態計算所得的值；$\lambda: S\times E\to O$ 為對映至有限輸出集 $O$ 的輸出函式。
- $\Omega_n$：規模至多為 $n$ 個符號的規範形式集合。形式（Form）是程式在 RCE 中經檢查器驗證的規範表示（第 8 節）。
- $X$：表層程式集合（即人或模型所編寫的文字）。$\kappa: X\to\Omega$：從表層程式到形式的規範化對映。
- $H(\cdot)$：以位元為單位的夏農熵 [T10]。$K(x)$：柯爾莫哥洛夫複雜度，即在固定通用機器上輸出 $x$ 的最短程式的位元長度 [T27, T28]。
- $k_B=1.380649\times10^{-23}\ \mathrm{J\,K^{-1}}$：玻爾茲曼常數。$T$：以開爾文（K）為單位的溫度。J：焦耳。
- JEPA：聯合嵌入預測架構 [LeCun 2022，同上引]。MDL：最小描述長度 [T33]。EBM：基於能量的模型。

<div id="part-1-computation-as-a-finite-information-system" class="anchor-alias" aria-hidden="true"></div>

### 第 1 部分. 作為有限資訊系統的計算

將一個程式剝去其語法、註釋、縮排以及作者的編碼習慣，剩下的便是一臺從一個狀態遷移到下一個狀態、每次處理一個事件的機器。該機器是有限的，而有限之物可以被計數。

**定義。** 程式是一個確定性函式狀態機 $P=(S,E,\delta,D,\lambda)$，其中 $S$ 與 $E$ 有限，$\delta$ 為全函式。確定性意味著 $\delta$ 是一個函式而非關係：一個狀態與一個事件恰好給出唯一的下一個狀態。

**資訊量上界。** 若某一 Form 由任意分佈從 $\Omega_n$ 中抽取，其熵至多等於均勻分佈的熵：對於 $n$ 種等可能結果，"當所有 p<sub>i</sub> 相等時，H 取最大值且等於 log n" [T10, Sec. 6, property 2, p. 11]：

$$H(P)\;\le\;\log_2\lvert\Omega_n\rvert\ \text{bits}.$$

對於含 $a$ 個符號的字母表，$\lvert\Omega_n\rvert\le\sum_{k\le n}a^k$，故 $H(P)\le n\log_2 a+1$ 位元。每一個 Form，無論其行為序列多長，都是一條有限訊息。

**壓縮與理解。** Kolmogorov 複雜度 $K(x)$ [T27, T28] 度量一個物件的最短描述長度。Kolmogorov 將物件 y 在給定 x 條件下的"相對複雜度"定義為"從 x 生成 y 的'程式' p 的最小長度 l(p)" [T28, Sec. 3, p. 165]；Solomonoff 歸納法 [T27] 與 Rissanen 的最小描述長度準則 [T33] 將"偏好最短描述"轉化為預測與模型選擇的規則。連線學習的橋樑是 Shannon 的信源編碼定理 [T10, Sec. 9, Theorem 9, p. 16]：一個好的編碼對 $x$ 大約花費 $-\log_2 p(x)$ 位元（Shannon 的第二種證明為機率為 $p_s$ 的訊息賦予長度為 $m_s$ 的二進位編碼，滿足 $\log_2(1/p_s)\le m_s<1+\log_2(1/p_s)$ [T10, Sec. 9, p. 17]），因此更好的預測器即是更好的壓縮器。Delétang 等人直接指出："最大化（資料的）log2 似然等價於最小化每條訊息所需的位元數" [T32, Sec. 1]。$K$ 本身不可計算：Kolmogorov 已指出，條件複雜度"即便已知對所有 x 和 y 均有限，也無法被有效計算（一般遞迴意義下）" [T28, Sec. 3, p. 165]；Schmidhuber 亦指出"不存在找到計算任意給定資料的最短程式的通用方法" [T34, Sec. 1]。在具有規範 Form 的受限語言中，Form 的長度是 $K$ 在加性常數意義下的一個可計算上界。

<div id="part-2-compression-into-form-and-template" class="anchor-alias" aria-hidden="true"></div>

### 第 2 部分. 壓縮為形式與模板

**等價類。** 定義 $x\sim y \iff \kappa(x)=\kappa(y)$。每個形式 $f\in\Omega$ 是類 $[f]=\kappa^{-1}(f)$ 的代表元，該類包含 $m_f=\lvert[f]\rvert$ 個表層程式。由於 $\kappa$ 是一個函式，熵的鏈式法則 $H(x,y)=H(x)+H_x(y)$ [T10, Sec. 6, property 5, p. 12] 給出

$$H(X)\;=\;H(\kappa(X))\;+\;H\big(X\mid\kappa(X)\big).$$

輸出形式而非表層文字的預測器無需承擔第二項的代價。若同一類中各表層變體出現機率相等，則每個形式所節省的量為

$$\Delta H_f=\log_2 m_f\ \text{bits},\qquad \rho_f=\frac{\lvert x\rvert}{\lvert f\rvert}\quad(\text{bytes of surface code per byte of Form}).$$

這正是預測器在商空間 $X/\!\sim\;\cong\;\Omega$ 上工作的原因：它學習一個更小、更簡潔的目標，且其中每個點都是檢驗器能夠判斷的物件。

**模板作為低維流形。** 模板或無程式碼模式是帶有空洞的形式。若一個模板有 $h$ 個空洞，每個空洞可取 $v$ 個值之一，則它覆蓋 $v^h$ 個形式，並由 $h\log_2 v$ 位定址，通常遠少於 $\log_2\lvert\Omega_n\rvert$。程式空間極為廣闊，而人們實際需要的程式僅分佈在其中的薄層之上。這是一個猜想，與以下觀察相符：程式碼比自然語言更具可預測性 [T24]，且在已學習的程式碼嵌入中，"語義相似的物件被對映到相近的向量" [T35, Sec. 1]。

**語料庫測量。** H1 對手寫程式總體給出了一個已釋出的下界。在 185 個程式上，$\rho$ = b(code)/b(P) 相對於生成的 Python 程式碼的中位數為 9.34，高於閾值 5。該執行在測量之前已完成註冊。上述提案的資料部分給出了四分位距、173 個程式上版本 1 的數值 9.31，以及壓縮描述檢驗。提升語料庫上的節省量 $\Delta H$ 仍在計劃之中，該語料庫在提升流水線公開之前將保持為空。9.34 這一數值是針對手寫程式的實測下界，並非對提升程式或模型生成程式的測量結果。

---

讓一百位程式設計師編寫一個購物車程式，你將得到一百個程式。在這一百個程式之下，或許只有三四種思路。表層是一片眾聲喧譁，而形式是它們共同呈現的面孔。

<div id="part-3-kinematics-a-newtonian-form-of-computing" class="anchor-alias" aria-hidden="true"></div>

### 第 3 部分. 運動學：計算的牛頓形式

扔出一塊石頭，已知其起始位置、速度以及所受外力，牛頓定律便能告訴你它落在何處。確定性程式具有同樣的性質，且更為嚴格：沒有空氣，沒有風，沒有對世界的舍入。給定起始狀態和到達的事件，其整個未來便已固定。

**軌跡。** 對於初始狀態 $s_0$ 和事件流 $e_0,e_1,\dots,e_{T-1}$，

$$s_{t+1}=\delta(s_t,e_t),\qquad t=0,\dots,T-1.$$

此處提出的對應關係，作為類比：

- 狀態 $s_t$ 扮演位置的角色；
- 事件 $e_t$ 扮演施加衝量的角色；
- $\delta$ 扮演運動方程的角色；
- 事件日誌是一份記錄，可從中精確重放軌跡，這是記錄層面的可逆性，即便 $\delta$ 會丟棄資訊；Bennett 指出，"只要允許計算儲存其輸入的副本，任何確定性計算均可被重新程式設計為一系列邏輯可逆步驟" [T12]；
- 步驟計數或燃料 $t$ 扮演時間的角色；
- 每次轉換的能量（單位：焦耳）是代價。

**能量下限。** Landauer 論證道，邏輯不可逆性"與物理不可逆性相關聯，每個機器週期需要最小熱量產生，對於每個不可逆函式，通常約為 kT 量級" [T11, 摘要, 第 183 頁]；重置一個位元使熵減少 k log<sub>e</sub> 2，從而"向環境提供每個恢復位元 0.6931 kT" [T11, 第 4 節, 第 187 頁]。Landauer 原理，如 Bennett 後來所重述，認為邏輯不可逆操作（如擦除）"必須伴隨著環境中相應的熵增" [T12, 摘要]。每個被擦除位元的下限為

$$E_{\min}=k_B T\ln 2\approx 2.87\times10^{-21}\ \mathrm{J}\quad\text{at } T=300\ \mathrm{K}.$$

若轉換 $t$ 擦除 $b_t$ 個位元，則 $E_{\text{total}}\ge k_B T\ln 2\sum_t b_t$。Lloyd 補充了速度的上限："物理裝置處理資訊的速度受其能量限制" [T14, 摘要]，對於能量 $E$，每秒最多執行 $2E/\pi\hbar$ 次操作，其中 $\hbar=1.0546\times10^{-34}\ \mathrm{J\,s}$ 為約化普朗克常數。實際晶片每次操作的能耗比 Landauer 下限高出許多個數量級；RCE 專案在撰寫本文時尚無實測的每操作焦耳數，H9（下文第 8 節）為計劃中的測量專案。Kolmogorov 於 1965 年指出了缺失的代價維度：其複雜性度量"未考慮為從物件 x 過渡到物件 y 而準備程式 p 的'難度'" [T28, 第 4 節, 第 167 頁]。Wolpert 引用 Boyd 的話，提出警示："同一計算（從輸入到輸出）的不同實現可能具有截然不同的熱力學後果" [T15, 第 I.B 節]：能量屬於程式與機器的共同屬性。

**定義（運動學程式）。** $P$ 是運動學的，若對每個 $s_0$ 及每個有限事件流，

$$\text{(i)}\ \operatorname{Var}[s_T]=0,\qquad \text{(ii)}\ E_{\text{total}}=\sum_{t=0}^{T-1}c(s_t,e_t)\ \le\ c_{\max}\,F$$

其中 $c: S\times E\to\mathbb{R}_{\ge0}$ 為某特定機器的以焦耳為單位的代價表，$c_{\max}$ 為其最大條目，$F$ 為終止性證明給出的燃料上界（最大步數）。條件 (i) 表明軌跡方差為零；條件 (ii) 表明其代價可在執行前計算得出，或至少可被有界估計。RCE 規範附錄 C.6.4 中的代價表採用整數單位，而非焦耳；以焦耳每單位表示某特定機器代價的表格目前作為提案存於規範倉庫中，H9 即為相應測試。

**對比。** 隨機生成器從引數為 $\theta$ 的模型中返回樣本 $x\sim p_\theta(x\mid\text{prompt})$。其輸出為一個分佈，其正確性為一個機率，其代價僅在取樣後方可知曉。RCE-JEPA 保留了生成器的隨機性，但使其所生成的物件具有運動學確定性，並在二者之間引入一個確定性檢驗器。

<div id="part-4-a-world-model-whose-physics-is-known-exactly" class="anchor-alias" aria-hidden="true"></div>

### 第 4 部分. 物理規律精確已知的世界模型

大多數世界模型是在迷霧中構建的。機器人從模糊的攝像頭中學習物理規律；遊戲智慧體推斷它無法讀取的規則。程式碼是規則被明確寫下的罕見領域。

**世界模型。** 在 JEPA 的意義上 [LeCun 2022，見上引]，世界模型是一個預測器 $\hat z_{t+1}=g_\phi(z_t,a_t)$，從當前潛在表示 $z_{t+1}=\mathrm{enc}(s_{t+1})$ 和動作 $a_t$ 預測下一個潛在表示，具有可學習引數 $\phi$。對於程式碼而言，世界即 Form 的狀態空間，動作即事件，因此目標由 $\delta$ 精確計算：

$$\mathcal{L}(\phi)=\mathbb{E}\,\big\lVert g_\phi\big(\mathrm{enc}(s_t),e_t\big)-\mathrm{enc}\big(\delta(s_t,e_t)\big)\big\rVert^2 .$$

目標中不存在偶然性（不可約）噪聲。MuZero 從以下觀察出發：前瞻規劃演算法"均依賴對環境動態的瞭解，例如遊戲規則或精確的模擬器"，並轉而學習一個模型 [T1，第 1 節]；對於程式碼，這些規則即 $\delta$，可完整獲取。

**與學習物理規律的模型的對比。** CWM（程式碼世界模型）[B23] 是一個在 Python 執行軌跡和智慧體軌跡上進行中間訓練的解碼器。該報告中的軌跡預測是一個已學習的直譯器，作者將其稱為"第一步"，並將神經偵錯程式留作未來工作。V-JEPA 2 [B1] 從影片中學習物理規律，據報告摘要包含 62 小時的機器人影片，其動作條件預測器使用的無標註機器人影片不足 62 小時。其模型預測控制每個動作耗時約 16 秒。在 Form 中，$\delta$ 即物理規律，且是精確的，因此不存在需要擬合的偶然性噪聲。提議器仍需學習的內容在下文第 7 節中闡述：意圖到 Form 的對映、搜尋引導，以及梯形結構未能閉合的殘差。

**意圖解碼作為逆問題。** 給定以約束形式表述的意圖 $I$，找到一個軌跡滿足該意圖的 Form。這被寫成能量最小化問題，採用基於能量的模型的意義 [T36，T2]：

$$\mathcal{E}(I,f)=\alpha\,V(f)+\beta\,d\big(\tau(f),\sigma(I)\big)+\gamma\,C(f),\qquad z^\star=\arg\min_{z}\ \mathcal{E}\big(I,\mathrm{dec}(z)\big).$$

其中 $V(f)$ 為檢查器違規次數（無量綱）；$\tau(f)$ 為 $f$ 在意圖示例事件上的軌跡集合；$\sigma(I)$ 為意圖所要求的軌跡；$d$ 為兩者之間的距離（不匹配狀態的無量綱計數）；$C(f)$ 為每次執行的預測能量，單位為焦耳；$\alpha,\beta\ge0$ 為無量綱權重，$\gamma\ge0$ 的單位為 $\mathrm{J}^{-1}$；$\mathrm{dec}$ 為從潛在點到 Form 的解碼器。最小化結果被解碼後接受檢查；由檢查器而非 $\mathcal{E}$ 決定是否接受。Du 與 Mordatch 指出："兩個或多個能量的求和對應於滿足其所有目標或約束" [T36，第 1 節]，這正是三項可以相加的原因。LeCun 等人補充了一項警示："將兩個分別訓練的基於能量的模型進行組合並不簡單：無法先驗地保證其能量尺度是可通約的" [T2，第 1.3 節，第 6 頁]。因此，權重 $\alpha,\beta,\gamma$ 必須經過標定，而非直接假定，其值隨每個實驗一併報告。

<div id="part-5-consequences-as-testable-predictions" class="anchor-alias" aria-hidden="true"></div>

### 第 5 部分. 作為可檢驗預測的推論

一個無法被證偽的論題不是真正的論題。上述每個部分均對應一項可將其推翻的檢驗。

- 第 1 部分與 T2（壓縮為形式）由 H1、H3 和 H10 檢驗。
- 第 3 部分（運動學、能量核算）由 H2、H4、H8 和 H9 檢驗。
- 第 4 部分（世界模型、逆問題）由 H5 至 H7 檢驗。
- 提議器由 H11 至 H13 檢驗，基於 H14 所測量的確定性階梯的殘差。H15 在該殘差上比較各提議器類別，尚未完成。全部十五項假設（含度量指標與閾值）按數字順序匯於下文第 8 節的一張表中。

![三個面板：一大片曲面程式雲；箭頭將其摺疊到一張薄曲面的規範形式流形上，熵節省量為 log2 m 位元；狀態 s0 至 s4 在轉移函式 delta 下的軌跡，每步標註以焦耳為單位的能量，總量由燃料上界約束](/figures/rce-jepa/thesis.svg)

*圖 5. 資訊與運動學。左：程式空間，其中許多曲面程式 X 表達相同的行為。中：規範化對映 κ 將每個等價類摺疊為低維流形 Ω 上的一個形式，對含 m 個等可能變體的等價類節省 ΔH = log2 m 位元。右：形式按確定性方式演化，s(t+1) = δ(s(t), e(t))，每次轉移耗費 c 焦耳，執行前總量由 c_max · F 上界約束。概念示意圖，非實驗資料。*

<div id="chain" class="anchor-alias" aria-hidden="true"></div>

### 可證明鏈：假設、層次與證據

"編碼定律"的主張，其可信度取決於最薄弱的環節。該錶針對每條假設，指明其所檢驗的四層定律中的哪一層，再逐一追溯三個實現層面：演算法層（Form 的數學結構與預測器）、軟體環境層（檢查器、語料庫、測試框架）以及硬體層（機器及其計量器）。每個環節攜帶以下四種標籤之一。**[C] 引用文獻：** 已發表的結果，按賬本所載內容讀取。**[M] 實測資料：** 由 OpenIE 作者在執行前完成註冊的某次執行中所測得的數值，其來源存於公開倉庫。**[X] 已測，不支援：** 某次已註冊測量的結果不支援所對應的假設。**[P] 計劃實驗：** 尚未執行的測試。若某環節部分已測，則同時攜帶 [M] 與 [P] 兩個標籤。如頁面末尾的狀態章節所述，目前有四條假設具有已測環節。H15 尚無已測環節。此四條分別為：H1（針對 Form 語料庫的手寫程式，即上方提案者的資料章節）、H7（僅針對其模糊測試分支）、H8（針對六個目標）以及 H14（其三次已註冊執行 [B30, B31, B32] 按已註冊規則支援該假設，詳見下文第 8 節）。已測環節記錄的是某次已註冊執行的存在及其發現，其本身並不構成支援與否的裁定。該鏈條是將所有剩餘 [P] 轉化為 [M] 或 [X] 的計劃，任何一個 [P] 仍有可能使其斷裂。

![十四條假設 H1 至 H14 與演算法、軟體環境、硬體三個層面構成的網格圖；每個單元格按證據型別著色，分別為：引用文獻、實測資料、已測但不支援、計劃實驗或不適用。在軟體層，H1 與 H7 同時攜帶實測資料與計劃實驗，H8 與 H14 攜帶實測資料；在硬體層，H8 攜帶引用文獻與實測資料](/figures/rce-jepa/chain.svg)

*圖 6. "編碼定律"的可證鏈條。行：假設 H1 至 H14，每條均標註其所檢驗的定律層級。H15 未繪於圖中，在下方表格中作為計劃工作列出，尚無已測環節。列：實現層面，即演算法、軟體環境、硬體。藍色：引用文獻。綠色：實測資料。硃紅色：已測，不支援。橙色：計劃實驗。灰色：不適用。下方表格給出每個單元格的內容及來源。*

| ID | 假設 | 測試的法律層 | 演算法 | 軟體環境 | 硬體 |
| --- | --- | --- | --- | --- | --- |
| H1 | Form 遠小於原始碼 | “程式語言定律”(規範含義)和“編碼定律” | [C] 鏈式規則：預測 Form 可節省 $H(X\mid\kappa(X))$ 位 [T10] | [M] 中位數 $\rho$ 為 9.34，基於 185 個手寫的 Form 語料庫程式相對於生成的 Python，超過閾值 5，已在執行前登記（上述提案者的資料部分）。[P] $\rho$ 在提升語料庫的規範序列化上，直到提升管線公開前為空 | 不適用（位計數） |
| H2 | 檢查器相對於生成成本低 | “程式語言定律” | [C] 驗證結果可能比證明生成器更容易：CompCert 的暫存器分配器（Leroy，以下第 4 節） | [P] 檢查器每個候選的壁鐘時間和週期 | [P] 在命名儀表上以焦耳計的 $C_{\text{check}}/E_{\text{model}}$ |
| H3 | 潛在預測達到有用的接受度 | “編碼定律” | [C] 表徵空間中的預測（I-JEPA 與 V-JEPA 2，以下第 4 節；LLM-JEPA，Huang、LeCun 與 Balestriero，以下第 5 節） | [P] 在保留的 intent-to-Form 任務上 pass@1 | 不適用 |
| H4 | 每個被接受程式的能耗下降 | “計算定律” | [C] Landauer 下限每擦除位 $k_BT\ln 2$ [T11, T12] | [P] 在單一測試平臺中兩臂的 $J_{\text{acc}}$ | [C] 對於 65B 模型每個 token 大約 3 到 4 J（Samsi 等）；記憶體訪問主導算術運算 [T26]。[P] 裝置儀表，減去空閒功耗 |
| H5 | 能量排序偏好有效的 Form | “編碼定律” | [C] 能量相加以組合約束 [T36] | [P] 對已接受與需要更改的能量的 AUROC | 不適用 |
| H6 | 參考應用可編碼 | “程式語言定律” | [C] 沒有通用過程能夠決定非平凡的語義屬性 [T9, T3]，因此採用受限語言 | [P] 7 個參考應用全部作為已檢查的 Form | [P] 在不同機器上重放相同的 Form（與 H8） |
| H7 | 安全性獨立於模型 | “程式語言定律” | [C] 大約六 CPU 年後，Csmith 在 CompCert 中未發現錯誤程式碼錯誤（Yang 等，以下第 4 節） | [M] 模糊測試臂：在兩次執行中對 1,275 個檢查器接受的突變體的五個宣告不變式均未違規，每次在執行前已登記（`rce/bench/adversarial/`）。[P] 模型生成的對抗 Form，尚未存在的臂 | [C] 投機執行側通道超出指令集語義範圍 [T26]；超出 Form 範疇，已宣告 |
| H8 | 確定性 | “程式語言定律” and “計算定律” | [C] 任意確定性計算在給定其輸入副本的情況下可以實現邏輯可逆 [T12] | [M] 對 10,500 條種子事件流進行位相同重放，未出現與參考的任何不匹配行，已在執行前登記 (`rce/bench/determinism/`) | [C] 中斷在“不可預測且不可復現的時刻”到達 [T8]. [M] 同一執行在六個目標上：四種指令集 (x86_64, aarch64, s390x 大端, wasm32) 和三種作業系統 (Linux, macOS, Windows) |
| H9 | 執行前預測成本 | “計算定律” | [C] 能量限制速度 [T14]; 成本界限 $c_{\max}F$ (上述第 3 部分) | [P] 每種形式的成本表預測 | [C] 同一計算的實現其熱力學成本不同 [T15]. [P] 中位誤差在測得焦耳值的 20% 以內 |
| H10 | 在商上學習可節省資料 | “編碼定律” | [C] 更好的預測即更好的壓縮 [T32]; 最小描述長度 [T33] | [P] 在最多隻有一半訓練樣本的情況下獲得相同接受度 | [P] 對兩個預測器的訓練能耗均已測量 |
| H11 | 能量隨編輯距離單調遞增 | “編碼定律” | [C] 單調成本排序使得偏離目標更遠的計劃成本更高 (Chahe 等, [B19] 在提議者章節) | [P] 能量隨編輯距離上升的家族比例 | 不適用 |
| H12 | 決策頭在門輸出上校準 | “編碼定律” and “計算定律” | [C] 校準的型別化決策是可測量的：對一個託管決策模型的彙總 Choice ECE 為 0.028 ([B7]) | [P] 在 10<sup>4</sup> 次接收後，每種決策型別的 ECE，基於頻率表 | [P] 在指定裝置上每次決策的延遲和焦耳數 |
| H13 | 離散相對於連續潛變數 | “編碼定律” | [C] 在連續潛變數累計誤差的情況下，離散 token 維持了長程預測的穩定性 ([B3]) | [P] 編輯長度為 1、5、20 時的規劃成功率 | 不適用 |
| H14 | 確定性梯子共享 | “編碼定律” | [C] 精確齒輪（查詢、規則、合成）在 RCE 論文級聯的任何模型之前執行，使用偽造器 RCE-F1 在它們關閉的共享上且不呼叫模型 | [M] 公開梯子在零模型呼叫下關閉的已登記任務集的比例：三次已登記執行 [B30, B31, B32]; 第 3 次執行關閉 111/151 (73.5%)，達到或超過已登記的 10%，因此 H14 由其已登記規則支援，且真實歷史中 41 項變化中有 1 項改變 (2.4%) (見下文第 8 節) | 不適用 |
| H15 | 提議者類別在殘差上。未完成 | “編碼定律” | [P] 對 40 項殘差任務的四類，能量相等，門接受度相同。未執行 | [P] 比較尚未執行 | [P] 當存在指定計量器時能量相等。未給出焦耳數值 |

<div id="who-holds" class="anchor-alias" aria-hidden="true"></div>

### 持有這些觀點者及其原因

想法很少單獨出現。論文的每一部分都呼應了先前的論點，這些論點出於各自的原因，由從未聽說過 RCE 的人提出。它們被列為收斂觀察：方向上的一致，而非對 RCE 專案主張的確認。對於 OpenIE 作者完整閱讀的來源，會標註其章節並引用；對於未閱讀的條目，則說明未閱讀並不引用任何內容。

**那些已經持有此觀點的人。** 程式設計和計算應擁有其自身法律的想法並非 RCE 專案首創，且早於該領域的大多數工作。此頁加入了一場已持續至少四十年的討論，並將其列為收斂，而非優先順序。

- **Hoare 等人，《程式設計定律》（1987）。** 九位作者認為“傳統的過程式程式是數學表示式，並且它們遵循一套與其他任何數學、工程或自然科學分支同樣豐富且優雅的定律”[T7，第 672 頁]，並列出了近百條定律。他們還指出仍然存在的空白（如上時間線所引）[T7，第 686 頁]。  
- **Bennett 與 Landauer，《計算的基本物理極限》（1985）。** “我們正在尋找必須支配所有資訊處理的通用定律，無論其實現方式如何”[T13，第 48 頁]。他們補充了本頁共享的警示：“就我們已發現的極限而言，它們離現代技術的真實極限仍相當遙遠”[T13，第 48 頁]。他們對可逆機器的結論是：“因此不存在必須消耗的最小能量來執行任何給定計算”[T13，第 51 頁]，而擦除和錯誤糾正仍會耗散能量，因為正如他們所言，“任何糾正裝置因此必須消耗一定能量”[T13，第 51 頁]。  
- **McKee，《一些（提議的）計算基本定律》（1995）。** IEEE Computer 上的一篇短文，提出了該領域的定律[T31]。OpenIE 作者未能獲得原文，故僅列出標題而未引用或概述。  
- **Carette、James 與 Sabry，《擁抱物理定律》（2022）。** 他們指出量子理論和熱力學“暗示資訊是物理過程乃至原始計算操作的守恆量”，並提出“重新構建基礎計算模型，以擁抱資訊守恆原理”[T16，摘要，PDF 第 2 頁]。他們的結論概述：“整個電腦科學體系，包括其主流計算模型、程式語言和邏輯，都是建立在經典物理之上”[T16，第 5.5 節，第 45 頁]。  
- **Lehman（1980）** 提出了軟體演化的五條經驗規律，適用於嵌入現實世界的程式[T6]。第一條“持續變化”：一個被使用且作為其規範實現的程式“反映某種其他現實”，會持續變化或逐漸失去效用[T6，表 I，第 1068 頁]。他明確指出這些規律並非物理定律：“然而，它們顯然不像物理和化學規律那樣不可變”，因為它們“源自人和組織的習慣與實踐”[T6，第 V-A 節，第 1069 頁]，這與本頁在“編碼定律”和“計算定律”之間保持的距離相同。**Brooks** 將“本質任務：：構造組成抽象軟體實體的複雜概念結構”與偶然任務區分開來[T23，PDF 第 1 頁]。**Dijkstra** 觀察到計算機跨越了“10<sup>10</sup> 或更高”的時間粒度比率，這使其成為“第一個為我們提供高度層次化人工製品既可能又必要的環境”[T8]。  

下面的各組分別體現了同一思想的不同分支。

**Compression as understanding (Part 1, T2).** Solomonoff、Kolmogorov 和 Chaitin 將複雜度定義為最短描述 [T27, T28, T29]；Rissanen 將其作為模型選擇準則 [T33]；Hutter 的獎項、AIXI 以及 Sutskever 的演講將其擴充套件到智慧（此處未閱讀；未引用）。Delétang 及其 DeepMind 同事認為“壓縮效果好的模型泛化效果好” [T32, Sec. 1]，並展示了大語言模型能夠壓縮影象和音訊。Schmidhuber 認為，如果宇宙的歷史是可計算的，其最簡解釋“將是計算它的最短程式” [T34, Sec. 1]。分歧：Delétang 等人警告說“在超出某一點的規模擴充套件會惡化壓縮效能，因為必須考慮模型引數” [T32, Sec. 1]，而 Chollet 主張“僅在給定任務上衡量技能不足以衡量智慧” [T37, abstract]；固定語料庫的壓縮並不等同於對新技能的高效學習。

**Computation as physics (Part 3).** Landauer [T11]、Bennett [T12, T30] 和 Lloyd [T14] 認為資訊處理是具有能量成本和限制的物理過程。Lloyd：“能量限制速度，熵限制記憶” [T14, Sec. 1.5]。Wolpert 的隨機熱力學將計算（包括有限自動機）視為非平衡物理：“計算機最突出的特性之一是它們本質上是非平衡系統” [T15, abstract]；有限自動機在第 XII 節中討論 [T15]。Fredkin 和 Toffoli 的保守邏輯 [T38]、Feynman 的計算講座、Wheeler 的“資訊即實體”以及 Wolfram 的計算宇宙都指向同一方向（此處未閱讀）。分歧：Bennett 記錄了對 Landauer 原理的反對意見，認為該原理是錯誤的，或者作為熱力學第二定律的推論，要麼不必要要麼不足以驅逐 Maxwell 惡魔，並對這些意見作出回應 [T12]；爭論聚焦於基礎而非地板大小。第二個分歧是歷史性的：Landauer 寫道“我們相信表現出邏輯不可逆性的裝置對計算是必不可少的” [T11, Sec. 3, p. 186]，而 Bennett 1973 年的構造證明它們並非必需，代價是大約兩倍的步驟數和大量的臨時歷史 [T30, pp. 525, 529]；隨後 Bennett 估計“kT ln 2 如 Landauer 所論 [1]，僅對每步丟棄約一位元的機器是一個近似下界” [T30, p. 532]。

**狀態機與確定性語義（第 1 部分，T3）。** 圖靈機 [T9]、Milner 的演算 [T18]、Harel 的狀態圖 [T19]、Lamport 的 TLA：：將程式視為狀態上行為集合的形式 [T20]、同步語言 Esterel 與 Lustre（Berry、Halbwachs）[T21, T22]、Elliott 的函式式響應式程式設計 [T39]、Elm 架構、FoundationDB 與 TigerBeetle 的確定性模擬測試，以及 Hoare 與 Dijkstra 將程式視為謂詞的觀點 [T17]，皆將程式視為具有精確定義語義的狀態機。此處將其列為歷史參考。FoundationDB、TigerBeetle 頁面以及 Elm 指南已全文閱讀，用於下文的收斂章節（其 FoundationDB、TigerBeetle 與 Elm Architecture 行）；其餘文獻未全文閱讀，故未直接引用。限制：圖靈 [T9] 與 Rice [T3] 界定了對任意程式可決定性的上限；確定性語義在封閉語言中易於陳述，卻在真實硬體、執行緒和網路環境中難以保持。

**程式作為低維流形上的資料（第 2 部分）。** Hindle 等人發現軟體“自然”，其重複性高於英語 [T24]（此處未全文閱讀）。Alon 等人的 code2vec 將程式碼對映為向量，使“語義相似的物件對映到相近的向量” [T35, 第 1 節]。基於草圖的合成（Solar-Lezama）、DreamCoder 的庫學習（Ellis et al. 2021，見下文第 2 節；其補充材料將庫學習描述為“自動重構” [Ellis et al. 2021, supplement S3.2, p. 39]）以及 Allamanis 對程式碼機器學習的綜述，都指向相同的方向（Solar-Lezama 與 Allamanis 此處未閱讀）。分歧：code2vec 的作者報告稱“當給定無資訊、混淆或對抗性的變數名時，標籤的預測通常不夠準確” [T35, 第 7 節]：學習到的嵌入可能追蹤名稱而非意義，這正是規範形式（canonical Form）試圖彌合的缺口。

**世界模型與潛在預測（第 4 部分）。** LeCun 在 Meta FAIR 的 JEPA 專案（上文已引用）、Ha 與 Schmidhuber “學習環境的壓縮空間和時間表徵” [T40, 摘要]、MuZero [T1]、物理資訊神經網路，其先驗物理知識“可作為正則化因子，將可接受解的空間約束到可管理的規模” [T41, 第 1 節]，以及受模型模擬“隨時間漂移至更高或更低能量狀態”啟發的 Hamiltonian 神經網路 [T42, 第 1 節]，皆在學習動力學中構建結構。Lagrangian 網路（Cranmer）、Dreamer（Hafner）與 Koopman 運算元學習共享此目標（此處未閱讀）。分歧：Ha 與 Schmidhuber 發現學習到的世界模型“會被控制器利用，即使在實際環境中不存在此類利用” [T40, 第 4.5 節]；Greydanus 等人指出其方法假設守恆量，因而無法建模摩擦 [T42, 第 3.2 節]。對於程式碼而言，檢查器是防止利用模型錯誤的防護機制。

**基於能量的模型（第 4 部分）。** Hopfield [T43] 與 Hinton [T44] 將學習框定為塑造能量表面（此處不作閱讀）；Du 和 Mordatch [T36] 展示了透過下降學習得到的能量實現隱式生成，LeCun（上述引用）則將能量最小化置於 JEPA 推理的核心。該領域內部的分歧在於訓練穩定性和取樣成本，Du 和 Mordatch 在 [T36] 中對此進行了討論。

<div id="lane-3-views" class="anchor-alias" aria-hidden="true"></div>

### 從專案外部審視第三通道

第 3 節記錄了重新構想計算、程式設計或編碼的方案。這些是收斂觀察。下面的承諾部分將相同的名稱逐一對映到七個承諾上。

- **Unison。** 定義是其語法樹的雜湊。名稱是一種檢視。兩個具有相同樹的文字是相同的定義。這是規範形式的同一性一半。
- **egg。** e-graph 將一組等價程式作為一個結構儲存（Willsey 等，下面第 3 節）。編碼法則使用相同的商：許多表面程式，一個形式。
- **Interaction nets。** HVM2（Higher Order Company 的互動組合子模型）將計算視為局部重寫，模型中固有並行。第 3 節引用了該模型，但未包含該論文的圖示。
- **Proof assistants。** Lean、Dafny 和 Verus 將正確性設為可檢查物件。vericoding 基準是第 3 節引用的測得底線。AlphaProof、DeepSeek-Prover-V2、Kimina-Prover Preview 和 Goedel-Prover 使用 Lean 核心作為入口。在此處閱讀的報告中，領域是數學。
- **Elliott，denotational design。** “例項的意義是意義的例項”。語義模型定義正確性並將其傳遞到實現（Elliott，2009，2016 年修訂）。這是一種手工學科。它與形式必須只有一種意義的要求相同。
- **Propagators。** Radul 和 Sussman（2009）將計算描述為向共享單元新增資訊的自治機器，統一表示式和約束。報告為理論，附有 Scheme 實現。
- **Lean，作為工程專案。** Lean FRO（Focused Research Organization）第 1 年路線圖，2023 年 8 月至 2024 年 7 月，列出標準庫、模組系統、Lake 與 Reservoir、證明自動化、機器學習整合以及新程式碼生成器。後續年份此處未使用。
- **Chollet。** 智慧即技能獲取效率，使用抽象與推理語料庫（ARC）作為衡量標準 [T37]。第 3 節中的 ARC 獎結果是該專案的後續測量。2019 年之後的演講未單獨引用。

![Grid mapping six research communities, compression, computation as physics, state machines, programs as data, world models and energy-based models, to thesis parts T1 to T4, with filled dots where a community's argument bears on a part](/figures/rce-jepa/groups.svg)

*圖 7. 哪些社群涉及論點的哪些部分。實心點標記收斂觀察，而非確認。第 1 部分：有限資訊系統；T2：壓縮為形式；T3：運動學與能量；T4：世界模型與逆問題。*

<div id="thesis-references" class="anchor-alias" aria-hidden="true"></div>

### 論點參考文獻

賬本：Full = 完全閱讀; Partial = 部分閱讀; Unavailable = 未閱讀（付費牆或未檢索），僅列出識別符號且從不引用。

1. [T1] J. Schrittwieser et al., "Mastering Atari, Go, Chess and Shogi by Planning with a Learned Model", Nature 588 (2020). [arXiv:1911.08265](https://arxiv.org/abs/1911.08265). Full.
2. [T2] Y. LeCun et al., "A tutorial on energy-based learning", 2006. [PDF](http://yann.lecun.com/exdb/publis/pdf/lecun-06.pdf). Full.
3. [T3] H. G. Rice, "Classes of recursively enumerable sets and their decision problems", Trans. AMS 74 (1953). [doi:10.1090/S0002-9947-1953-0053041-6](https://doi.org/10.1090/S0002-9947-1953-0053041-6). Unavailable.
4. [T4] M. A. Di Liscia, "Johannes Kepler", Stanford Encyclopedia of Philosophy. [plato.stanford.edu](https://plato.stanford.edu/entries/kepler/). Full.
5. [T5] G. E. Smith, "Newton's Philosophiae Naturalis Principia Mathematica", Stanford Encyclopedia of Philosophy. [plato.stanford.edu](https://plato.stanford.edu/entries/newton-principia/). Full.
6. [T6] M. M. Lehman, "Programs, life cycles, and laws of software evolution", Proceedings of the IEEE 68(9) (1980). [doi:10.1109/PROC.1980.11805](https://doi.org/10.1109/PROC.1980.11805). Full.
7. [T7] C. A. R. Hoare, I. J. Hayes, He Jifeng, C. C. Morgan, A. W. Roscoe, J. W. Sanders, I. H. Sorensen, J. M. Spivey and B. A. Sufrin, "Laws of Programming", Communications of the ACM 30(8), 672-686 (1987). [doi:10.1145/27651.27653](https://doi.org/10.1145/27651.27653); [PDF copy](https://www.cs.ox.ac.uk/bill.roscoe/publications/20.pdf). Full.
8. [T8] E. W. Dijkstra, "The Humble Programmer", ACM Turing Lecture 1972, EWD 340. [Transcription](https://www.cs.utexas.edu/~EWD/transcriptions/EWD03xx/EWD340.html); [doi:10.1145/355604.361591](https://doi.org/10.1145/355604.361591). Full.
9. [T9] A. M. Turing, "On computable numbers", Proc. London Math. Soc. 42 (1936). [doi:10.1112/plms/s2-42.1.230](https://doi.org/10.1112/plms/s2-42.1.230). Unavailable.
10. [T10] C. E. Shannon, "A mathematical theory of communication", Bell System Technical Journal 27 (1948). [doi:10.1002/j.1538-7305.1948.tb01338.x](https://doi.org/10.1002/j.1538-7305.1948.tb01338.x); [reprint](https://people.math.harvard.edu/~ctm/home/text/others/shannon/entropy/entropy.pdf) (page numbers refer to this reprint). Full (all 55 pp. of the reprint, Parts I to V and Appendices 1 to 7).
11. [T11] R. Landauer, "Irreversibility and heat generation in the computing process", IBM J. Res. Dev. 5 (1961). [doi:10.1147/rd.53.0183](https://doi.org/10.1147/rd.53.0183). Full.
12. [T12] C. H. Bennett, "Notes on Landauer's principle, reversible computation, and Maxwell's Demon", 2003. [arXiv:physics/0210005](https://arxiv.org/abs/physics/0210005). Full.
13. [T13] C. H. Bennett and R. Landauer, "The Fundamental Physical Limits of Computation", Scientific American 253(1), 48-57 (1985). [doi:10.1038/scientificamerican0785-48](https://doi.org/10.1038/scientificamerican0785-48); [PDF copy](http://physics.bu.edu/~pankajm/PY541/Bennett-Landauer.pdf). Full (all text pages of the linked copy, pp. 48-56).
14. [T14] S. Lloyd, "Ultimate physical limits to computation", Nature 406 (2000). [arXiv:quant-ph/9908043](https://arxiv.org/abs/quant-ph/9908043). Full.
15. [T15] D. H. Wolpert, "The stochastic thermodynamics of computation", J. Phys. A 52 (2019). [arXiv:1905.05669](https://arxiv.org/abs/1905.05669). Full.
16. [T16] J. Carette, R. P. James and A. Sabry, "Embracing the laws of physics: Three reversible models of computation", Advances in Computers (2022). [doi:10.1016/bs.adcom.2021.11.009](https://doi.org/10.1016/bs.adcom.2021.11.009); [author copy](https://www.cas.mcmaster.ca/~carette/publications/EmbracingTheLaws.pdf). Full.
17. [T17] C. A. R. Hoare, "An axiomatic basis for computer programming", CACM 12 (1969). [doi:10.1145/363235.363259](https://doi.org/10.1145/363235.363259). Unavailable.
18. [T18] R. Milner, A Calculus of Communicating Systems, LNCS 92 (1980). [doi:10.1007/3-540-10235-3](https://doi.org/10.1007/3-540-10235-3). Unavailable.
19. [T19] D. Harel, "Statecharts: a visual formalism for complex systems", Sci. Comput. Program. 8 (1987). [doi:10.1016/0167-6423(87)90035-9](https://doi.org/10.1016/0167-6423(87)90035-9). Unavailable.
20. [T20] L. Lamport, "The temporal logic of actions", ACM TOPLAS 16 (1994). [doi:10.1145/177492.177726](https://doi.org/10.1145/177492.177726). Unavailable.
21. [T21] G. Berry and G. Gonthier, "The Esterel synchronous programming language", Sci. Comput. Program. 19 (1992). [doi:10.1016/0167-6423(92)90005-V](https://doi.org/10.1016/0167-6423(92)90005-V). Unavailable.
22. [T22] N. Halbwachs et al., "The synchronous data flow programming language LUSTRE", Proc. IEEE 79 (1991). [doi:10.1109/5.97300](https://doi.org/10.1109/5.97300). Unavailable.
23. [T23] F. P. Brooks, "No Silver Bullet: Essence and Accidents of Software Engineering", IEEE Computer 20(4) (1987; first presented 1986). [doi:10.1109/MC.1987.1663532](https://doi.org/10.1109/MC.1987.1663532); [PDF copy](https://worrydream.com/refs/Brooks_1986_-_No_Silver_Bullet.pdf). Full.
24. [T24] A. Hindle et al., "On the naturalness of software", ICSE (International Conference on Software Engineering) 2012. [doi:10.1109/ICSE.2012.6227135](https://doi.org/10.1109/ICSE.2012.6227135). Unavailable.
25. [T25] J. W. Backus et al., "The FORTRAN Automatic Coding System", Western Joint Computer Conference (1957). [Computer History Museum copy](https://archive.computerhistory.org/resources/text/Fortran/102663113.05.01.acc.pdf). Full.
26. [T26] J. L. Hennessy and D. A. Patterson, "A New Golden Age for Computer Architecture", Communications of the ACM 62(2) (2019). [doi:10.1145/3282307](https://doi.org/10.1145/3282307); [CACM web text](https://cacm.acm.org/research/a-new-golden-age-for-computer-architecture/). Full.
27. [T27] R. J. Solomonoff, "A formal theory of inductive inference, Part I", Information and Control 7 (1964). [doi:10.1016/S0019-9958(64)90223-2](https://doi.org/10.1016/S0019-9958(64)90223-2). Unavailable.
28. [T28] A. N. Kolmogorov, "Three approaches to the quantitative definition of information", Problems of Information Transmission 1 (1965); English reprint, International Journal of Computer Mathematics 2 (1968), [doi:10.1080/00207166808803030](https://doi.org/10.1080/00207166808803030). Full (page numbers from the 1968 reprint).
29. [T29] G. J. Chaitin, "On the length of programs for computing finite binary sequences", J. ACM 13 (1966). [doi:10.1145/321356.321363](https://doi.org/10.1145/321356.321363). Unavailable.
30. [T30] C. H. Bennett, "Logical Reversibility of Computation", IBM J. Res. Dev. 17(6), 525-532 (1973). [doi:10.1147/rd.176.0525](https://doi.org/10.1147/rd.176.0525). Full.
31. [T31] G. McKee, "A Few (Proposed) Fundamental Laws of Computation", IEEE Computer 28(1), 120 (1995), Open Channel. No DOI located; [DBLP table of contents](https://vldb.org/dblp/db/journals/computer/computer28.html). Unavailable.
32. [T32] G. Delétang et al., "Language Modeling Is Compression", ICLR 2024. [arXiv:2309.10668](https://arxiv.org/abs/2309.10668). Full.
33. [T33] J. Rissanen, "Modeling by shortest data description", Automatica 14 (1978). [doi:10.1016/0005-1098(78)90005-5](https://doi.org/10.1016/0005-1098(78)90005-5). Unavailable.
34. [T34] J. Schmidhuber, "Driven by Compression Progress", 2009. [arXiv:0812.4360](https://arxiv.org/abs/0812.4360). Full.
35. [T35] U. Alon et al., "code2vec: Learning Distributed Representations of Code", POPL 2019. [arXiv:1803.09473](https://arxiv.org/abs/1803.09473). Full.
36. [T36] Y. Du and I. Mordatch, "Implicit Generation and Modeling with Energy-Based Models", NeurIPS 2019. [arXiv:1903.08689](https://arxiv.org/abs/1903.08689). Full.
37. [T37] F. Chollet, "On the Measure of Intelligence", 2019. [arXiv:1911.01547](https://arxiv.org/abs/1911.01547). Full.
38. [T38] E. Fredkin and T. Toffoli, "Conservative logic", Int. J. Theor. Phys. 21 (1982). [doi:10.1007/BF01857727](https://doi.org/10.1007/BF01857727). Unavailable.
39. [T39] C. Elliott and P. Hudak, "Functional reactive animation", ICFP 1997. [doi:10.1145/258948.258973](https://doi.org/10.1145/258948.258973). Unavailable.
40. [T40] D. Ha and J. Schmidhuber, "World Models", 2018. [arXiv:1803.10122](https://arxiv.org/abs/1803.10122). Full.
41. [T41] M. Raissi, P. Perdikaris and G. E. Karniadakis, "Physics Informed Deep Learning (Part I)", 2017. [arXiv:1711.10561](https://arxiv.org/abs/1711.10561). Full.
42. [T42] S. Greydanus, M. Dzamba and J. Yosinski, "Hamiltonian Neural Networks", NeurIPS 2019. [arXiv:1906.01563](https://arxiv.org/abs/1906.01563). Full.
43. [T43] J. J. Hopfield, "Neural networks and physical systems with emergent collective computational abilities", PNAS 79 (1982). [doi:10.1073/pnas.79.8.2554](https://doi.org/10.1073/pnas.79.8.2554). Unavailable.
44. [T44] G. E. Hinton, "Training products of experts by minimizing contrastive divergence", Neural Computation 14 (2002). [doi:10.1162/089976602760128018](https://doi.org/10.1162/089976602760128018). Unavailable.

<div id="convergence-commitments" class="anchor-alias" aria-hidden="true"></div>

## 以承諾實現收斂

RCE 論文基於七項承諾。每項承諾都是由不同的人獨立達成的，往往不止一次，出於各自的動機。下表列出了其主要來源（論文、官方文件或程式碼庫）已公開並與此處所寫句子進行核對的專案。每一行說明了專案實現了什麼，以及相對於承諾的停止位置。這些是收斂觀察：方向上的一致性，而非對 RCE 主張的確認，也不構成排名。來自 OpenIE（RCE 背後的組織）的專案標記為 *same house*，且從不作為證據使用。

本節使用的縮寫：RCE，Reality Code Engine；AST，抽象語法樹；IR，中間表示；LLM，大型語言模型；JSON，JavaScript 物件表示法；WASM，WebAssembly；SMT，可滿足性模理論（Z3 為 SMT 求解器）；DST，確定性模擬測試；CEGIS，反例引導歸納合成。

![Grid of seven commitments, canonical form, log and replay, projection, stored intent, deterministic gate, promotion and reuse, and energy or cost, against verified outside projects; a filled dot marks a commitment that the project's own primary source states](/figures/rce-jepa/convergence.svg)

*圖 8. 根據每個已驗證外部專案的主要來源，顯示其達到的承諾。實心點表示收斂觀察，而非得分；RCE 未繪製。點選影象可放大。*

<div id="cc1" class="anchor-alias" aria-hidden="true"></div>

### 1. 唯一規範形式，表層文字為檢視

| 專案 | 建立的內容 | 停止的地方 |
| --- | --- | --- |
| Intentional Programming, Simonyi, 1995 [C1] | 程式是由節點組成的樹，每個節點是一個意圖的例項；使用者編輯樹並以任意記號檢視；計算意圖可以與實現分離 | 微軟的研究系統；報告未描述確定性或重放模型（事務檔案用於版本控制，但未給出重放語義） |
| Unison [C2] | 每個定義由其語法樹的雜湊標識；名稱作為獨立的後設資料儲存 | 雜湊基於結構：行為相同但結構不同的兩個定義會得到不同的雜湊 |
| Equality saturation and egg [C3; C4] | e-graph 同時儲存程式的許多等價版本；成本模型挑選其中一個（Tate 等人：基於靜態成本模型的偽布林求解器；egg：使用使用者提供的成本函式的提取器） | 一種針對每個函式的最佳化與合成技術（Tate 等人為函式內部；egg 在使用者定義的語言上處理項，且不內建繫結支援）；當不終止時飽和被限制，e-graph 並未作為程式的儲存形式保留 |
| Tacit, 2026 [C5] | AST 為唯一真理；每個有效的 AST 對應唯一的位元組精確規範文字；定義透過 BLAKE3 雜湊定址；錯誤程式碼會轉化為帶型別的 Hole 節點 | 單一目標（LLVM）；未宣告狀態機語義 |
| X07, 2026 [C6] | 規範源為 JSON AST，使用 JSON Patch 編輯；擁有 646 條診斷程式碼目錄並強制快速修復覆蓋 | 規範的位元組，而非規範的行為 |
| Codifide, 2026 [C7] | 規範形式為帶型別的超圖，具有確定性的位元組形式和 SHA-256 雜湊；表層語法是其投影；意圖是定義身份的一部分 | 作者將其描述為一種合同與分派語言，而非通用計算模型 |
| NAIL [C8] | `nail canonicalize` 將任意程式標準化；`nail check --strict` 拒絕非規範輸入 | 受 RFC 8785 啟發的 JSON 子集，作者自稱不聲稱完全符合 RFC 8785；僅進行位元組規範化 |
| EqNet, Allamanis et al., 2017 [C9] | 在已知等價類上訓練神經表示，使等價表示式得到相同或高度相似的向量 | 布林和多項式表示式（監督式），而非完整程式 |

<div id="cc2" class="anchor-alias" aria-hidden="true"></div>

### 2. 程式是日誌上的確定性狀態機

| 專案 | 建立的內容 | 停止的地方 |
| --- | --- | --- |
| Abstract State Machines, Gurevich, 2000 [C10] | 論文標題即結果：順序抽象狀態機捕獲順序演算法 | 一個定理，而非系統：每個由三條公設（順序時間、抽象狀態、有限探索；Def. 6.1）定義的順序演算法，都存在等價的順序抽象狀態機，使其逐步匹配（主定理 6.13）。公設覆蓋所有順序演算法的論證是提出的，而非證明的 |
| Event sourcing, Fowler, 2005 [C11] | “將對應用狀態的所有更改捕獲為事件序列” | 一種模式，作為草案發布；僅當閘道器記錄外部查詢響應並在回放期間抑制外部更新時，回放才能保持一致 |
| The Elm Architecture [C12] | Model, View, Update：狀態、狀態的檢視以及來自訊息的更新 | 單一語言和單一目標（瀏覽器） |
| Dedalus and the CALM theorem, Hellerstein, Alvaro et al. [C13; C14] | Dedalus：帶顯式時間的 Datalog，用於建模可變狀態和非同步訊息。CALM：當且僅當程式是單調的，才存在一致的、無協調的分散式實現（由 Ameloot 等人證明；[C14] 提供了證明思路） | Dedalus 與 Bloom 為研究語言，CALM 為定理；均不向其他語言發射 |
| Durable execution: Temporal, Restate [C15; C16] | Temporal：工作流程式碼“必須是確定性的，以支援回放”。Restate：每一步及其結果都記錄在日誌中 | 回放用於彈性，而非程式身份 |
| TigerBeetle deterministic simulation testing, 2026 [C17] | 邏輯確定性（類似 FoundationDB）加上物理確定性：副本收斂到位元組級相同的狀態；真實程式碼在模擬器中執行 | 單一資料庫，手工構建以遵循此紀律 |
| FoundationDB simulation testing [C18] | “在單執行緒程序中對整個 FoundationDB 叢集進行確定性模擬”；確定性“允許對模擬執行進行完美可重複性” | 針對單一資料庫的測試紀律，而非程式形式 |
| musil [C19] | 作為 Python 庫的顯式狀態模型檢查器；其 simulate 模式在帶種子、可回放的模擬網路上執行真實節點程式碼 | 有界狀態空間；檢查模型，模擬發現缺陷而非證明其不存在 |
| AILANG; agent-scroll [C20; C21] | AILANG：每個構造都有確定性語義，支援可回放執行和結構化追蹤。agent-scroll：規範的、位元組確定的、雜湊鏈式記錄，配有驗證器可捕獲任何單位元組更改 | AILANG 為函式式語言，不是狀態機形式；agent-scroll 記錄對話，而非程式 |

<div id="cc3" class="anchor-alias" aria-hidden="true"></div>

### 3. 每個目標是一種投影：一次編寫，多次輸出

| 專案 | 建立的內容 | 停止的層級 |
| --- | --- | --- |
| MLIR [C22] | 一個可複用的編譯器基礎設施，跨越抽象層次、硬體目標和領域 | 從原始碼以下開始：它沒有解析器生成或抽象語法樹構建（第 7 節），其論文將跨可擴充套件方言生態系統的翻譯驗證列為未解決問題（第 2 節） |
| Model Driven Architecture, OMG, 2003 [C23] | 計算無關、平臺無關和平臺特定的視角 | Petre 報告稱，來自 Forward 和 Lethbridge 的調查顯示，保持模型與程式碼同步是最大的問題（68% 認同）[C24] |
| Protocol Buffers; Lumos [C25; C26] | 定義一次模式並在多種語言中生成繫結（Lumos：Rust 和 TypeScript 用於 Solana） | 資料形狀，而非行為；同一 Protocol Buffers 訊息可以有多種二進位序列化（“在未完全解析之前無法比較兩個訊息是否相等”） |
| Forge, 2026 [C27] | “許多前端提供一個已驗證的中間表示，該表示再供給許多後端” | 板卡和外設描述，而非通用程式 |
| Faber Romanus, 2026 [C28] | 一個高階 IR 投射到 Rust、Go、TypeScript、Swift 和 Faber，並透過低階 IR 投射到 LLVM 和 WASM 文字，配合 Metal 和 CUDA 核心；支援情況按目標逐一衡量並宣告 | 跨目標的一致性透過語料庫覆蓋率衡量，而非證明 |
| Intent, 2026 [C29] | 一個原始檔編譯為 Rust、JavaScript 和 WASM；合約在每個目標執行時強制執行，並可選地由 Z3 檢查 | 三個目標 |
| NanoLang [C30] | 核心語義在 Coq 中證明且無公理；C 為生產目標 | PTX 和 RISC-V 為實驗性；LLVM 和 WASM 為計劃中目標 |

<div id="cc4" class="anchor-alias" aria-hidden="true"></div>

### 4. 儲存意圖，推導實現

| 專案 | 建立的內容 | 停止的地方 |
| --- | --- | --- |
| FORTRAN，Backus 等，1957；演繹合成，Manna 和 Waldinger，1980 [C31; C32] | 從公式自動生成程式碼；從構造性證明中提取程式 | FORTRAN 成為編譯器；演繹合成當時沒有實現 |
| 規範驅動開發，Böckeler 分類 [C33] | 三個層次：spec-first、spec-anchored 和 spec-as-source，其中“只有規範由人編輯，人從不接觸程式碼”；在 Kiro、spec-kit 和 Tessl 中，只有 Tessl 探索 spec-as-source | 規範是自然語言，Böckeler 看到從同一規範重複生成的程式碼不同；沒有檢查程式碼是否等同於規範 |
| Vericoding 基準，2025 [C34] | 12,504 條 Dafny、Verus 和 Lean 的形式規範；至少一種九種現成 LLM，每種嘗試五次，分別解決了 82%（Dafny）、44%（Verus）和 27%（Lean）的任務，最佳單模型達到了 67.5%、30.9% 和 17.9%（表 3）；在測試的一個子集（Verina，157 任務；第 4.1 節）中加入自然語言描述未產生統計顯著的提升 | 規範語言即證明語言；沒有執行時形式或多目標輸出；在成功案例中約 9% 的規範過於薄弱，未能捕獲意圖（第 4 節） |
| Codifide [C7] | 每個定義都攜帶編譯永不丟棄的意圖 | 合約與分派範圍 |

**推薦。** Vericoding 基準 [C34] 被用作從規範到 Form 的外部基準：其狀態機形狀的 Dafny、Verus 和 Lean 規範的一個切片被提升為 Forms，並在 RCE 門接受的共享旁邊報告了相應的結果，以對比已釋出的 vericoding 結果。

<div id="cc5" class="anchor-alias" aria-hidden="true"></div>

### 5. 模型提議，確定性門控決定

| 專案 | 所建立的內容 | 停止的地方 |
| --- | --- | --- |
| CompCert; seL4 [C35; C36] | 機器檢查的編譯器和核心；CompCert 用已驗證的檢查器驗證未驗證啟發式的輸出；seL4 的證明耗時約 20 人年 | 每件工件的證明工作量 |
| Sketching, Solar-Lezama 等, 2006（後被稱為 CEGIS 的反例驅動迴圈）[C37] | 針對人工編寫的部分程式（草圖）和可執行規範，合成器提出候選，檢查器返回反例，迴圈重複 | 提出者是 SAT 求解器，而非學習模型；僅限於有限程式（輸入有界、保證終止），且只對有界例項提供保證 |
| AlphaProof; Clover; AutoVerus [C38; C39; C40] | 模型提出；Lean、Dafny 或 Verus 檢查 | 對證明或程式碼文字設門限；沒有規範的程式形式 |
| Agentic model checking, 2026; LLM 驅動的概念設計驗證合成, 2026 [C41; C42] | “代理提出，求解器驗證”（LLM 仍負責對反例進行現實性篩選）；在第二種情況下，僅憑不變式約束設計，執行多次會得到不同的設計，其中一些不合理 | [C41] 使用 LLM 推斷的規範驗證現有程式碼；檢查有界（預設展開 4）且相對規範，作者將導致“靜默漏掉錯誤”的過弱規範稱為主要失效模式。[C42] 為設計模型（非程式碼）合成協同規則，僅在有界 Alloy 範圍內檢查，LLM 將設計翻譯為 Alloy。兩者均警告有效性不等同於意圖 |
| Vera, 2026; Vow; Thermite [C43; C44; C45] | Vera：強制合同，由 Z3 SMT 求解器在可判定時證明，否則在執行時檢查：“模型不必正確，只需可檢查”。Vow：透過 ESBMC 有界模型檢查靜態驗證合同。Thermite：合同在失敗時提供反例並記錄保證等級（Verus/Z3、Lean、Kani 有界、執行時） | 在函式處設門限；沒有重放或提升 |
| Decision models, a class of concept [C46] | 整個輸出為型別化答案的模型（從封閉集合中選一項、有限分數或是/否機率），每個選項都有機率，經過校準訓練 | 需要封閉的選項集合。RCE 專案自行構建決策頭部，未使用外部決策模型 |

<div id="cc6" class="anchor-alias" aria-hidden="true"></div>

### 6. 已接受的工作被晉級並複用

| 專案 | 建立內容 | 停止位置 |
| --- | --- | --- |
| Gödel machine, Schmidhuber; Löbian obstacle, Yudkowsky and Herreshoff [C47; C48] | 僅在獲得證明後才進行自我重寫，證明依據其自身公理，表明重寫的效用高於繼續搜尋；在直接形式化中，基於證明的代理無法信任使用其自身證明系統的後繼（Löb 定理），因此信任隨每次重寫而下降，論文的技術變通僅是部分的 | 理論 |
| Voyager; STOP; Darwin Gödel Machine; AlphaEvolve [C49; C50; C51; C52] | 不斷擴充套件的可執行技能庫；能夠自我改進的支架（模型權重保持不變）；自我修改代理的存檔（僅在仍能編譯並可編輯程式碼時保留；父代由基準分數選擇）；在自動評估器下進化的程式碼 | 透過分數或評估器進行選擇，而非在介面處透過證明。Voyager 的評估器是 GPT-4 批評者；AlphaEvolve 的分數可能包含 LLM 評分反饋，其正確性來源於構造、隨機測試或迴圈外的人為與驗證審查 |
| Getafix; Sorald; TBar [C53; C54; C55] | 從過去的修復中挖掘或作為模板編寫的修復模式，在沒有模型的情況下複用於新案例；在完美的錯誤定位下，TBar 正確修復了 395 個 Defects4J 缺陷中的 74 個（對 101 個提供了合理補丁），並在標準錯誤定位下修復了 43 個 | 模式針對每個缺陷類別，針對一種語言學習或編寫（Getafix 的方法本身與語言無關）；Getafix 僅透過重新執行靜態分析器檢查其最高排名的修復 |

<div id="cc7" class="anchor-alias" aria-hidden="true"></div>

### 7. 能耗或成本是目標

| 專案 | 建立內容 | 止於 |
| --- | --- | --- |
| Landauer, 1961; Bennett, 1973 [C56; C57] | 擦除位元存在熱力學下限；計算原則上可以實現邏輯可逆 | 物理學，而非軟體目標 |
| FrugalGPT, 2023 [C58] | 一系列模型的級聯在其任務上匹配最佳單模型，同時成本降低最高 98% | 美元成本；模型下不存在確定性層級 |
| Cost-of-pass, 2025; AI Agents That Matter, 2024 [C59; C60] | 正確解的預期貨幣成本；報告並與準確率共同最佳化成本 | 美元和 token，而非焦耳；Cost-of-Pass 作者指出能量可替代美元但未進行測量 |
| Compiler world models, 2026 [C61] | 在潛在空間中透過排程動作推進張量程式狀態，然後在工作負載內對候選排程進行排序，隨後在硬體上測量（相對得分，而非延遲預測） | 僅限張量排程（TVM AutoScheduler）；對候選進行排序，不生成排程 |
| Codifide [C7] | 透過宣告的成本在滿足條件的候選中進行選擇 | 宣告的成本，而非測量的能量 |
| JouleOS (OpenIE) [same house] | 能量預算以及 `est_j`, `reported_j`, `measured_j` 標籤 | 同機構：列出以作披露，而非作為證據 |

<div id="cc-lanes" class="anchor-alias" aria-hidden="true"></div>

### 四項承諾如何與後續通道銜接

第 3 節記錄了三條通道。圖 8 保持不變。此處的註釋是已在表中出現的來源的收斂讀數，加上通道報告，而非得分。

- **一種規範形式。** Unison [C2] 透過其語法樹的雜湊標識定義，名稱是一個檢視。egg [C4] 將等價程式儲存為一個 e-graph。兩者都將結構，而非表面文字，視為物件。
- **模型提出，確定性門決定。** AlphaEvolve [C52] 和 AlphaProof [C38] 是混合例項，連同 vericoding 基準 [C34]。第 3 節加入了 Lean 證明器 DeepSeek-Prover-V2、Kimina-Prover Preview 和 Goedel-Prover，其中 Lean 核心充當門，型別約束解碼則在模型取樣時由型別系統發揮作用。
- **提升與複用。** DreamCoder（Ellis 等，下面第 2 節）透過壓縮學習庫。LILO（Grand 等，下面第 3 節）將大語言模型與符號重構配對。庫是這些系統中的複用步驟。它們報告的領域規模較小。
- **成本。** 在 CWM 報告中，測試時 16 次取樣的最佳結果將 SWE-bench Verified 的 pass@1 從 53.9% 提升至 65.8% [B23]。這是一項針對單一基準的計算成本，而非焦耳測量。Mercury 報告在 H100 上的吞吐量分別為 1,109 和 737 token/秒（Inception Labs，下面第 3 節）。吞吐量不是焦耳。本頁仍將成本視為電能，若有儀表讀數則減去空閒功耗，且不將這些數值轉換為焦耳。

<div id="cc-rce" class="anchor-alias" aria-hidden="true"></div>

### RCE 論文的陳述（OpenIE 自身工作）

以下內容摘自 [the RCE paper](/papers/rce/)（修訂版 df38742，2026 年 11 月 6 日）。它們在此列為專案自身的工作，而非與上述專案的比較。

- **Canonical form.** 規範序列化在 Form 上是單射的，因此兩個不同的 Form 會產生不同的形狀雜湊。行為等價性另行定義（適配等價），在引擎設計中等價變體透過 e-graph 中的聲學重寫進行分組；論文並未聲稱等價行為必然產生唯一的規範形式。
- **Proofs.** 在 Lean 4 上對核心演算證明了確定性、全域性、將日誌重放為摺疊以及保留步驟的原子性（不應用的事件保持狀態）。Rust 程式發射器在核心上被證明為向 MiniRust 的驗證翻譯，MiniRust 是所發射 Rust 子集的深度嵌入；Rust 編譯器實現 MiniRust 的部分被信任並經過測試。此證明覆蓋程式發射器，而不涉及 Form 投影。
- **Gate.** 在引擎設計中，候選項需透過已記錄輸入的重放、帶覆蓋界限的影子執行、輸出模式檢查以及 Kani 證明證書；提出的重寫還需 Z3 證明。在一次公開記錄的執行中，一個本地 15 億引數模型提出了 18 條建議，其中 13 條是不同的；門控未接受 15 條，接受的 3 條實際上是同一重寫的三個名稱，重複了引擎已有的規則。
- **Energy.** 在引擎設計中，每個收據都攜帶 `est_j`；未定價的模型呼叫絕不會被讀取為零。`measured_j`（牆表計）在迄今所有結果中均為空。

<div id="cc-refs" class="anchor-alias" aria-hidden="true"></div>

### 本節來源

標籤如賬本所示：Full = 已完整閱讀整個原始來源（論文、文件頁面、README 或專案描述），包括其中的參考文獻和附錄（如有）。此處列出的每個來源均已在 2026 年 10 月 14 日或之前完整閱讀；[C46] 指向決策標題部分列出的來源。

1. [C1] C. Simonyi, "The Death of Computer Languages, the Birth of Intentional Programming", Microsoft Research MSR-TR-95-52, September 1995. [Microsoft Research](https://www.microsoft.com/en-us/research/publication/the-death-of-computer-languages-the-birth-of-intentional-programming/); [PDF copy](https://uni.r-brause.de/seminare/SemSS07/simonyi95death.pdf). Full.
2. [C2] Unison, "The big idea". [unison-lang.org](https://www.unison-lang.org/docs/the-big-idea/). Full.
3. [C3] R. Tate, M. Stepp, Z. Tatlock and S. Lerner, "Equality Saturation: A New Approach to Optimization", Logical Methods in Computer Science 7(1:10), 2011 (extended version of POPL 2009). [arXiv:1012.1802](https://arxiv.org/abs/1012.1802). Full.
4. [C4] M. Willsey, C. Nandi, Y. R. Wang, O. Flatt, Z. Tatlock and P. Panchekha, "egg: Fast and Extensible Equality Saturation", POPL 2021. [arXiv:2004.03082](https://arxiv.org/abs/2004.03082). Full.
5. [C5] Tacit. [github.com/weetster/tacit](https://github.com/weetster/tacit). Full (README).
6. [C6] X07. [github.com/x07lang/x07](https://github.com/x07lang/x07). Full (README).
7. [C7] Codifide. [github.com/codifide/codifide-programming-language](https://github.com/codifide/codifide-programming-language). Full (README).
8. [C8] NAIL. [pypi.org/project/nail-lang](https://pypi.org/project/nail-lang/). Full (project description).
9. [C9] M. Allamanis, P. Chanthirasegaran, P. Kohli and C. Sutton, "Learning Continuous Semantic Representations of Symbolic Expressions", ICML 2017 (PMLR 70). [arXiv:1611.01423](https://arxiv.org/abs/1611.01423). Full.
10. [C10] Y. Gurevich, "Sequential Abstract State Machines Capture Sequential Algorithms", ACM TOCL 1(1), 2000. [doi:10.1145/343369.343384](https://doi.org/10.1145/343369.343384); [PDF copy](https://www.cs.tau.ac.il/~nachumd/models/gurevich.pdf). Full.
11. [C11] M. Fowler, "Event Sourcing", 2005. [martinfowler.com](https://martinfowler.com/eaaDev/EventSourcing.html). Full.
12. [C12] The Elm Architecture. [guide.elm-lang.org](https://guide.elm-lang.org/architecture/). Full.
13. [C13] P. Alvaro, W. R. Marczak, N. Conway, J. M. Hellerstein, D. Maier and R. Sears, "Dedalus: Datalog in Time and Space", UC Berkeley EECS-2009-173, December 2009. [PDF](https://www2.eecs.berkeley.edu/Pubs/TechRpts/2009/EECS-2009-173.pdf). Full.
14. [C14] J. M. Hellerstein and P. Alvaro, "Keeping CALM: When Distributed Consistency is Easy", 2019. [arXiv:1901.01930](https://arxiv.org/abs/1901.01930). Full. The formal proof is T. J. Ameloot, F. Neven and J. Van den Bussche, "Relational transducers for declarative networking", JACM 60(2), 2013.
15. [C15] Temporal, "Workflow Definition". [docs.temporal.io](https://docs.temporal.io/workflow-definition). Full.
16. [C16] Restate, "Key Concepts: Durable Execution". [docs.restate.dev](https://docs.restate.dev/foundations/key-concepts#durable-execution). Full.
17. [C17] C. Bhandari, "Protocol-Aware Deterministic Simulation Testing", TigerBeetle, 20 August 2026. [tigerbeetle.com](https://tigerbeetle.com/blog/2026-08-20-protocol-aware-dst/). Full.
18. [C18] FoundationDB, "Simulation and Testing". [apple.github.io/foundationdb](https://apple.github.io/foundationdb/testing.html). Full.
19. [C19] musil (project description, version 0.35.6). [pypi.org/project/musil](https://pypi.org/project/musil/). Full.
20. [C20] AILANG. [github.com/sunholo-data/ailang](https://github.com/sunholo-data/ailang). Full (README).
21. [C21] agent-scroll. [github.com/p-vbordei/agent-scroll](https://github.com/p-vbordei/agent-scroll). Full (README).
22. [C22] C. Lattner et al., "MLIR: A Compiler Infrastructure for the End of Moore's Law", 2020. [arXiv:2002.11054](https://arxiv.org/abs/2002.11054). Full.
23. [C23] OMG, MDA Guide Version 1.0, 2003. [PDF](https://www.omg.org/mda/mda_files/MDA_Guide_Version1-0.pdf). Full.
24. [C24] M. Petre, "UML in practice", ICSE 2013. [author copy](https://oro.open.ac.uk/35805/). Full.
25. [C25] Protocol Buffers overview. [protobuf.dev](https://protobuf.dev/overview/). Full.
26. [C26] Lumos introduction. [docs.lumos-lang.org](https://docs.lumos-lang.org/getting-started/introduction). Full.
27. [C27] Forge. [github.com/Sanjith-Shan/Forge](https://github.com/Sanjith-Shan/Forge). Full (README).
28. [C28] Faber Romanus. [github.com/faberlang/faber](https://github.com/faberlang/faber). Full (README).
29. [C29] Intent. [github.com/lhaig/intent](https://github.com/lhaig/intent). Full (README).
30. [C30] NanoLang. [github.com/jordanhubbard/nanolang](https://github.com/jordanhubbard/nanolang). Full (README).
31. [C31] J. W. Backus et al., "The FORTRAN Automatic Coding System", 1957. [Computer History Museum copy](https://archive.computerhistory.org/resources/text/Fortran/102663113.05.01.acc.pdf). Full.
32. [C32] Z. Manna and R. Waldinger, "A Deductive Approach to Program Synthesis", ACM TOPLAS 2(1), 1980. [doi:10.1145/357084.357090](https://doi.org/10.1145/357084.357090). Full.
33. [C33] B. Böckeler, "Understanding Spec-Driven-Development: Kiro, spec-kit, and Tessl", martinfowler.com, 15 October 2025. [martinfowler.com](https://martinfowler.com/articles/exploring-gen-ai/sdd-3-tools.html). Full.
34. [C34] S. Bursuc, T. Ehrenborg, S. Lin et al., "A benchmark for vericoding: formally verified program synthesis", 2025. [arXiv:2509.22908](https://arxiv.org/abs/2509.22908). Full.
35. [C35] X. Leroy, "Formal verification of a realistic compiler", CACM, 2009. [PDF](https://xavierleroy.org/publi/compcert-CACM.pdf). Full.
36. [C36] G. Klein et al., "seL4: Formal Verification of an OS Kernel", SOSP 2009. [PDF](https://www.sigops.org/s/conferences/sosp/2009/papers/klein-sosp09.pdf). Full.
37. [C37] A. Solar-Lezama, L. Tancau, R. Bodik, V. Saraswat and S. Seshia, "Combinatorial Sketching for Finite Programs", ASPLOS 2006. [PDF](https://people.csail.mit.edu/asolar/papers/asplos06-final.pdf). Full.
38. [C38] T. Hubert et al., "Olympiad-level formal mathematical reasoning with reinforcement learning", Nature, 2025. [Nature](https://www.nature.com/articles/s41586-025-09833-y). Full.
39. [C39] C. Sun et al., "Clover: Closed-Loop Verifiable Code Generation". [arXiv:2310.17807](https://arxiv.org/abs/2310.17807). Full.
40. [C40] C. Yang et al., "AutoVerus". [arXiv:2409.13082](https://arxiv.org/abs/2409.13082). Full.
41. [C41] Y. Sun, J. Liu, D. Kroening and J. Xue, "Agentic Model Checking", 2026. [arXiv:2605.21434](https://arxiv.org/abs/2605.21434). Full.
42. [C42] A. Cunha, "Verified LLM-Driven Synthesis for Concept Design", 2026. [arXiv:2607.15718](https://arxiv.org/abs/2607.15718). Full.
43. [C43] Vera. [github.com/aallan/vera](https://github.com/aallan/vera). Full (README).
44. [C44] Vow. [github.com/vow-lang/vow](https://github.com/vow-lang/vow). Full (README).
45. [C45] Thermite. [github.com/dollspace-gay/Thermite](https://github.com/dollspace-gay/Thermite). Full (README).
46. [C46] Decision models as a class: see the decision-head section above and its sources [B7; B8; B12].
47. [C47] J. Schmidhuber, "Goedel Machines: Self-Referential Universal Problem Solvers Making Provably Optimal Self-Improvements", TR IDSIA-19-03 (v5, 2006). [arXiv:cs/0309048](https://arxiv.org/abs/cs/0309048). Full.
48. [C48] E. Yudkowsky and M. Herreshoff, "Tiling Agents for Self-Modifying AI, and the Löbian Obstacle", MIRI early draft, 7 October 2013. [PDF](https://intelligence.org/files/TilingAgentsDraft.pdf). Full.
49. [C49] G. Wang et al., "Voyager: An Open-Ended Embodied Agent with Large Language Models", 2023. [arXiv:2305.16291](https://arxiv.org/abs/2305.16291). Full.
50. [C50] E. Zelikman, E. Lorch, L. Mackey and A. T. Kalai, "Self-Taught Optimizer (STOP): Recursively Self-Improving Code Generation", COLM 2024. [arXiv:2310.02304](https://arxiv.org/abs/2310.02304). Full.
51. [C51] J. Zhang, S. Hu, C. Lu, R. Lange and J. Clune, "Darwin Gödel Machine: Open-Ended Evolution of Self-Improving Agents", ICLR 2026. [arXiv:2505.22954](https://arxiv.org/abs/2505.22954). Full.
52. [C52] A. Novikov et al., "AlphaEvolve: A coding agent for scientific and algorithmic discovery", Google DeepMind white paper, 2025. [arXiv:2506.13131](https://arxiv.org/abs/2506.13131). Full.
53. [C53] J. Bader, A. Scott, M. Pradel and S. Chandra, "Getafix: Learning to Fix Bugs Automatically", OOPSLA 2019. [arXiv:1902.06111](https://arxiv.org/abs/1902.06111). Full.
54. [C54] K. Etemadi et al., "Sorald: Automatic Patch Suggestions for SonarQube Static Analysis Violations", 2021 (v2 2022). [arXiv:2103.12033](https://arxiv.org/abs/2103.12033). Full.
55. [C55] K. Liu et al., "TBar: Revisiting Template-based Automated Program Repair", 2019. [arXiv:1903.08409](https://arxiv.org/abs/1903.08409). Full.
56. [C56] R. Landauer, "Irreversibility and heat generation in the computing process", 1961. [doi:10.1147/rd.53.0183](https://doi.org/10.1147/rd.53.0183). Full.
57. [C57] C. H. Bennett, "Logical Reversibility of Computation", 1973. [doi:10.1147/rd.176.0525](https://doi.org/10.1147/rd.176.0525). Full.
58. [C58] L. Chen, M. Zaharia and J. Zou, "FrugalGPT", 2023. [arXiv:2305.05176](https://arxiv.org/abs/2305.05176). Full.
59. [C59] M. H. Erol, B. El, M. Suzgun, M. Yüksekgönül and J. Zou, "Cost-of-Pass: An Economic Framework for Evaluating Language Models", ICLR 2026. [arXiv:2504.13359](https://arxiv.org/abs/2504.13359). Full.
60. [C60] S. Kapoor, B. Stroebl, Z. S. Siegel, N. Nadgir and A. Narayanan, "AI Agents That Matter", 2024. [arXiv:2407.01502](https://arxiv.org/abs/2407.01502). Full.
61. [C61] H. Pan, L. Huang, X. Zhou, M. Xing and Y. Wu, "Toward Compiler World Models: Learning Latent Dynamics for Efficient Tensor Program Search", 2026. [arXiv:2606.09312](https://arxiv.org/abs/2606.09312). Full.

**Not carried over from the survey**, because the primary source was not obtained or did not support the claim: Smalltalk image claims, Darklang hashing, Pantograph and Grove, Codong, Lume, Magpie, Codex (Tedrow), Spec IR, Boruna, d-raft, Sockudo, DBOS, P language compilation to C, UNCOL and ANDF, Thrift and OpenAPI, Pact, Aver, Prove, reqlan, translation validation (Pnueli), SyGuS, Futamura and Turchin, PAR, DéjàVu and Gabel and Su, Simon and Kadane, and the comparative scoreboard.

<div id="1-history-seventy-years-of-say-what-you-want-get-the-program" class="anchor-alias" aria-hidden="true"></div>

## 1. 歷史：七十年的「表達需求，獲得程式」

這個主題背後的願望由來已久。變化在於哪些部分現在變得廉價。下面的時間線列出了主要的嘗試；其後的文字說明了每一次的成果以及停滯之處。

![Timeline from FORTRAN in 1954 through deductive synthesis, program derivation, fourth-generation languages and CASE tools, the Fifth Generation project, No Silver Bullet, refinement methods and Model Driven Architecture, verified systems CompCert and seL4, large language model code generation, constrained decoding and verifier loops, to the open question of learned proposers with deterministic checkers](/figures/rce-jepa/timeline.svg)

*圖 9. 將意圖宣告轉化為可執行程式的嘗試。CASE 代表計算機輔助軟體工程；UML 代表統一建模語言；Z、B 和 VDM（維也納開發方法）是數學規範方法；Coq 是證明助理。綠色：機器檢驗系統。琥珀色：學習模型。藍色：本主題研究的問題。*

- **自動程式設計，1950 年代。** FORTRAN（FORmula TRANslation）被稱為 “The FORTRAN Automatic Coding System”。其作者寫道，其目的是讓 IBM 704 “自行編碼問題併產生與人類編碼員同等質量的程式（但沒有錯誤）”（Backus 等，1957，第 188 頁；PDF 第 2 頁）。示例：科學家寫出一個公式；系統生成機器碼。今天這被稱為編譯器，而不是自動程式設計。  
- **演繹綜合，1960-80 年代。** Simon 的啟發式編譯器（1963）將程式設計視為啟發式問題求解：一種基於通用問題求解器（GPS）的手段-目標搜尋，透過 “selective trial-and-error search” 編寫例程（Simon，RAND RM-3588-PR，1963，Summary，第 vii 頁）。Manna 和 Waldinger（1980）將程式視為從構造性證明中提取的產物，證明表明規範可以實現：“從這樣的證明中，可以提取計算 z 的程式”（Manna 和 Waldinger，STAN-CS-78-690，1978，Specification 部分；同一句出現在 TOPLAS 文章，1980，第 92 頁）；兩個版本均指出 “不存在實現”（報告，Motivation，第 2 頁；TOPLAS，第 91 頁）。JACM 文章直接引用 Simon 的結論：“編譯任務：：至少是簡單的編譯任務：：可以有益地被視為問題求解任務”（Simon，1963，Summary，第 505 頁），且未作實際宣告：“不會對本文所述的啟發式程式設計過程作出作為編譯器構建的實用方法的宣告”（Introduction，第 493 頁）。Manna 和 Waldinger 觀察到，當足夠強大的自動定理證明器的開發陷入停滯時，定理證明已被 “作為程式綜合方法而被放棄”（TOPLAS，1980，第 120 頁）。上述四篇文獻均已全文閱讀。  
- **程式推導，1975-86 年。** Dijkstra 將受保護命令 “作為程式的構建塊” 引入，並提出從最終狀態條件出發的 “程式的形式化推導”（Dijkstra，EWD 472，abstract）。Bird 的列表演算（Bird-Meertens 形式主義） “透過代數恆等式的重寫來匯出高效解”（Bird，1986，PDF 第 3 頁）。示例：對於 Gries 的問題 “計算列表所有段的和的最小值”，直接程式需要 O(n³) 步，而使用演算重寫可得到 “線性時間演算法”（Sec. 4.2，PDF 第 34 頁）。  
- **第四代語言、CASE 工具與專家系統，1980 年代。** 報表生成器、表單構建器和圖形工具承諾從螢幕和圖形直接生成程式。Brooks 在 1986 年回顧圖形程式設計、自動程式設計和專家系統時指出，它們 “都未能帶來數量級的改進”（Brooks，1986，PDF 第 1、8-11 頁）。Kemerer 報告稱，引用早期研究顯示 “引入一年後，70% 的 CASE 工具和技術從未被使用”，且 “使用整合 CASE 工具編寫的首個專案通常未能交付改進的結果”；他將部分放棄歸因於學習曲線在超過舊技術之前先下降（Kemerer，1992，第 23-24 頁，圖 1）。  
- **日本第五代計算機系統專案，1982-92 年。** 該國家級計劃基於 Prolog 系列的邏輯程式設計；ICOT 在十年間花費 “約 540 億日元，即約 4.5 億美元”（van de Riet，1993，第 1 節，第 83 頁）。1981 年計劃中的一個目標是 “減輕軟體生成的負擔，使高階需求規格足以進行自動處理”（第 3 節，第 85 頁）。並行推理機達到了 100 MLIPS 的目標，但 van de Riet 將 “架構突破” 與 “軟體突破” 評為失敗，並將技術影響評為 “小”（第 6 節，第 103 頁）；關於程式設計所需的努力，“幾乎沒有證據”（第 4.1 節，第 86 頁）。  
- **細化與模型驅動方法，1980 年代-2000 年代。** Z、B 和 VDM 透過逐步細化數學規範直至程式碼。物件管理組織（OMG）的模型驅動架構指南 “規定了系統的三種視角：計算無關視角、平臺無關視角和平臺特定視角”（OMG，2003，第 2.2.5 節，PDF 第 13 頁）。示例：一次繪製類圖即可生成 Java 和 SQL（結構化查詢語言）。Hutchinson 等人指出，MDE “在缺乏實證資料支援的情況下大多被開發”（2011，第 1 節，第 471 頁）；在對 250 多名從業者的調查中，74% 表示 MDE “需要他們進行顯著的額外培訓”（第 4.3.1 節，第 475 頁），且一位受訪者報告內部生產率提升 4-8 倍，而對外宣稱 “1.5-2 倍”（第 5.2.6 節，第 478 頁）。作者將其結果稱為 “有趣且具啟示性，而非決定性的”（第 3.1 節，第 473 頁）。  
- **機器檢查系統，2008-09 年。** CompCert 是一個 C 編譯器，其 “語義保持證明” 在 Coq 證明助理中完成（Leroy，2009，abstract，PDF 第 1 頁）。seL4 是一個 “8,700 行 C 程式碼” 的微核心，擁有機器檢查的 “功能正確性證明”（abstract，PDF 第 1 頁）；該證明耗時約 “20 人年”（Klein 等，2009，第 5.2 節，PDF 第 13 頁）。Coq 能將已證明的函式提取為普通程式碼，目標語言包括 “Ocaml、Haskell 或 Scheme 等函式式語言”（Letouzey，2008，第 1 節，PDF 第 1 頁）；提取步驟本身尚未機械化驗證，其正確性仍依賴紙面證明（第 6 節，PDF 第 10 頁）。

<div id="2-why-the-earlier-attempts-stalled" class="anchor-alias" aria-hidden="true"></div>

## 2. 早期嘗試停滯的原因

- **本質複雜度與偶然複雜度。** Brooks 將“本質任務，即構成抽象軟體實體的複雜概念結構的構造”與“偶然任務，即在程式語言中表示這些抽象實體”（摘要，PDF 第 1 頁）區分開來。他引用 Parnas 的話：“自動程式設計一直是對使用比當時程式設計師可用的語言更高階的語言進行程式設計的委婉說法”（PDF 第 9 頁），並寫道“即使是完美的程式驗證也只能證明程式滿足其規範”（PDF 第 11 頁）（Brooks，1986）。例子：更好的工資規則記號並不能決定規則本身應為何。
- **自然語言是模糊的。** Dijkstra 認為形式化文字是，“當你仔細想想時，是一種極其有效的工具，用來排除所有在使用母語時幾乎不可能避免的荒唐之事”（Dijkstra，EWD 667，第 6 段）。例子：“按姓名和日期對使用者進行排序”至少有兩種解釋。
- **規格成本與程式本身等同。** 在 seL4 中，抽象規格花費“大約 4 個人月”，而證明花費約 20 人年，相比之下“包括 Haskell 工作在內的總成本為 2.2 人年”用於構建核心本身（Klein 等，2009，第 5.2 節，PDF 第 12-13 頁）。這 20 人年中約有 9 人年用於研究和可重用的證明工具；seL4 特定的證明“為 11 人年”（PDF 第 13 頁）。
- **組合搜尋。** 搜尋所有程式的複雜度隨程式長度呈指數增長。DreamCoder 透過學習可重用片段庫和神經網路“載入程式搜尋”，在“醒-睡”迴圈中實現此目標（Ellis 等，2021，摘要，PDF 第 1 頁）；論文稱此類搜尋“對通用演算法而言是不可解的，因為搜尋空間的組合性質”（引言，PDF 第 2 頁）；補充材料再次指出尋找程式“困難在於無限大、組合性的搜尋景觀”（補充材料 S4.1，PDF 第 42 頁），這正是限制演繹合成的同類搜尋問題。
- **脆弱性與採納。** 圖到程式碼的工具生成的程式碼隨後被手工編輯，導致模型與程式碼之間產生漂移。Petre 報告早期調查顯示“模型中心方法最大的感知問題是保持模型與程式碼同步（68% 同意）”（Forward 和 Lethbridge，Petre 報告，2013，作者稿第 3 頁）；在 Petre 的 50 位受訪者中，35 人未使用 UML（統一建模語言），3 人使用自動程式碼生成（第 4-5 頁）。CASE 和模型驅動工程的採納研究列在賬本中但未閱讀，因此未引用其中的資料。
- **觀點。** 共同的線索是，每種方法都解決了一個成本（記號、證明、生成），而另一個環節仍需手工完成：編寫規格、搜尋程式或檢查結果。

<div id="3-three-lanes" class="anchor-alias" aria-hidden="true"></div>

## 3. 通向程式碼世界的三條通道

第 1 節中的願望已經很久了。到 2026 年 11 月發生的變化是，多個研究專案出於各自的原因，現在在可以給出是或否的事物旁邊放置了一位有學識的提議者。本節記錄了三條路徑。路徑是一種收斂觀察：方向上的一致性，而非排序，也不是聲稱某個專案取代了另一個專案。下文的每一幅圖均由引用來源如實報告。除第 3.3 節的最後一行外，所有圖都不是對 Reality Code Engine 的測量。

<div id="lane-training" class="anchor-alias" aria-hidden="true"></div>

### 3.1 在主流架構上訓練

| 誰 | 據報告 | 該來源中未完成的內容 |
| --- | --- | --- |
| Meta FAIR CodeGen. CWM，一個 320 億引數的密集解碼器 [B23] | 當模型看到執行過程而非僅文字時，程式碼學習效果更佳。中間訓練使用 Python 追蹤和智慧體軌跡。基礎模型在 SWE-bench Verified 上的 pass@1 為 53.9%，測試時採用最優 16 個樣本後達 65.8%。LiveCodeBench 68.6%。CruxEval-O 94.3%。1.2 億條追蹤函式。來自 1.02 萬張影象的 300 萬條 ForagerAgent 軌跡。一個 80 億引數的消融實驗：追蹤將 CruxEval-O 從 44.6 提升至 73.9，Forager 將 SWE-bench Verified 從 18.4 提升至 22.1。 | 作者將追蹤預測稱為"第一步"。神經偵錯程式及其在驗證中的應用是該報告中的未來工作。 |
| SWE-RL，Wei 等人 | 基於拉取請求歷史的強化學習。獎勵為與參考補丁的相似度，而非語義等價。Llama3-SWE-RL-70B 在 SWE-bench Verified 上報告為 41.0%。 | 獎勵並非語義等價。 |
| SWE-smith，Yang 等人 | 每個程式碼倉庫的合成任務：50,000 個例項，128 個程式碼倉庫。SWE-agent-LM-32B 的 pass@1 為 40.2%。 | 論文中僅使用監督微調。強化學習是一個名為 SkyRL 的外部系統。 |
| DiffuCoder，Gong 等人；Mercury，Inception Labs | 非自迴歸（掩碼擴散）程式碼生成。DiffuCoder 是一個在 1,300 億詞元上訓練的 70 億引數模型；coupled-GRPO 在 EvalPlus 上額外提升 4.4%。Mercury 在 H100 上報告為每秒 1,109 和 737 個詞元。 | 與自迴歸模型的質量對等性在本文所讀來源中尚未確立。 |
| PatchDiff，Wang、Pradel 和 Liu；METR，Becker 等人 | 基準測試可能高估成功率，實際生產效率可能下降。PatchDiff：7.8% 被計為正確的補丁未能透過開發者測試，解決率被高估約 6.4 個百分點。METR 針對 2025 年初工具的研究：16 名開發者，246 項任務，實測完成時間高出 19%。預測降低 24% 以及事後估計降低 20% 的結論均與該測量結果不符。 | 兩項檢驗均針對 2025 年初至中期的工具。 |
| SWE-Bench Pro，Scale AI。公開排行榜於 2026 年 11 月 6 日獲取 | 旨在抵抗資料汙染（採用著佐權及私有程式碼倉庫）並要求長篇修改：平均跨 4.1 個檔案修改 107.4 行。1,865 項任務，41 個程式碼倉庫（731 個公開，276 個私有，858 個保留）。當日公開排行榜：Muse Spark 1.1 為 61.50 +/- 3.10；gpt-5.4 (xHigh) 為 59.10；Muse Spark 為 55.00；claude-opus-4-6 (thinking) 為 51.90；gemini-3.1-pro 為 46.10。其中前四名均使用 mini-swe-agent 執行。同頁釋出文字：GPT-5 為 23.3%，Opus 4.1 為 23.1%，而在 SWE-bench Verified 上超過 70%。私有集：Opus 4.1 為 17.8%，GPT-5 為 14.9%。該頁面未顯示更新日期。 | 參考標準仍為失敗轉透過及透過轉通過測試。 |
| Multi-SWE-bench，ByteDance Seed | 跨 Java、TypeScript、JavaScript、Go、Rust、C 和 C++ 的問題解決。來自 2,456 個候選例項中的 1,632 個例項，由 68 名標註人員完成標註。 | 2026 年 11 月的排行榜資料未能獲取，該頁面亦未說明任何資料。 |

該通道保留了一種廣泛使用的模型結構，通常為預測下一個詞元（詞片段）的解碼器，並對訓練資料或獎勵進行調整。

**Lane reading.** 上述訓練報告正向語義化邁進：執行軌跡、環境動態以及檢查器可見的獎勵。測試套件仍然是oracle，PatchDiff 證明測試套件不完整。SWE-Bench Pro 的板塊高於其釋出文字，仍然通過測試對補丁進行評分。這就是《編碼法則》名稱的開端。精確檢查器將“測試透過”替換為已接受的表單。接受是世界的一部分，而非事後擬合的分數。

<div id="lane-hybrids" class="anchor-alias" aria-hidden="true"></div>

### 3.2 創造性混合方法

此通道將已學習的提議者與已存在的門配對：評估器、證明核心、型別系統或一組示例。

| 誰 | 如報告 | 在該來源中未完成 |
| --- | --- | --- |
| AlphaEvolve, Google DeepMind [C52] | 一個大型語言模型提出程式碼編輯。一個進化迴圈將其包裝。自動評估器決定。使用 48 次標量乘法完成 4×4 複數矩陣乘法。還包括資料中心排程、電路簡化，以及自身訓練的加速，此處未使用進一步的圖。 | 它在評估器存在的情況下有效。 |
| AlphaProof, Google DeepMind [C38] | 在 Lean 中採用 AlphaZero 風格的強化學習。形式化環境為推理提供基礎。8000 萬自動形式化的陳述。2024 年國際數學奧林匹克中，5 道非幾何題中有 3 道取得銀牌，使用 AlphaGeometry 2，進行多日計算。 | 計算成本。報告的是數學，而非軟體。 |
| DeepSeek-Prover-V2-671B | 由 DeepSeek-V3 進行子目標分解，子目標的證明被拼接成鏈式思考的冷啟動，然後進行強化學習。Lean 4 核心是門檻。miniF2F 測試通過率 88.9%。PutnamBench 658 題中透過 49 題。新建 ProverBench 包含 325 題。正式環境下 2024、2025 年 AIME 15 題中有 6 題透過，非正式多數投票下 DeepSeek-V3 為 8 題。 | 數學，而非軟體。形式化與非形式化的差距仍然非零。 |
| Kimina-Prover Preview, Moonshot and Numina | 基於 Qwen2.5-72B。大規模強化學習結合 Lean 4 中的形式推理模式。miniF2F 在 pass@8192 上達到 80.7%。釋出了 15 億和 70 億引數的蒸餾模型。 | 預覽版釋出。 |
| Goedel-Prover, Princeton | 自然語言問題自動形式化為 Lean（164 萬條陳述）。專家迭代構建超過 80 萬條證明。僅使用監督微調。miniF2F 在 pass@32 上為 57.6%。PutnamBench 在 pass@512 上為 7。 | 版本 1 中未使用強化學習。 |
| Vericoding benchmark, Beneficial AI Foundation [C34] | 從形式規範生成程式碼和證明。12,504 條規範。成功率為 Dafny 82.2%，Verus 44.2%，Lean 26.8%。摘要將這些比例四捨五入為 82%、44% 和 27%，這也是下文承諾部分的四捨五入方式。劃分為 3,029 條 Dafny、2,334 條 Verus 和 7,141 條 Lean。Dafny 驗證在該工作線上從 68% 提升至一年內的 96%。自然語言描述貢獻甚微。 | 編寫規範的成本仍然存在。 |
| Type-constrained decoding, Mündler et al. | 型別系統約束 token 取樣。作者隸屬於瑞士聯邦理工學院蘇黎世校區和加州大學伯克利分校。HumanEval 上編譯錯誤下降 75.3%，MBPP（報告中提到的短 Python 集）下降 52.1%。僅語法約束在這兩個集合上分別為 9.0% 和 4.9%。 | 僅限 TypeScript 規模。型別並未完全接受行為。 |
| DreamCoder, Ellis et al. LILO, Grand et al. | 透過壓縮排行庫學習。LILO 新增了大型語言模型和符號重構（Stitch）。DreamCoder 引自第 2 節的全文。LILO 在此階段為抽象層級。 | 在讀取車道的原始碼中使用了小型領域特定語言。 |
| egg, Willsey et al. [C4] | 等價飽和：將一組等價程式儲存為一個 e-graph。程式語言原理，2021。 | 仍需有人編寫重寫規則。 |
| ARC Prize 2024, Chollet, Knoop, Kamradt and Landers. Akyurek et al. | 透過深度學習指導的程式合成，加上測試時訓練。ARC（抽象與推理語料庫）在 ARC-AGI-1 上的私有得分在 2024 年從 33% 提升至 55.5%。未達到 85% 的目標。Akyurek 等人在任務示例上於推理時更新權重：在 ARC 公共驗證集上使用 80 億引數模型達到 53.0%，與程式合成整合時為 61.9%。 | 未達到 85% 的目標。Akyurek 方法為少樣本。 |
| ARC Prize 2025 results page | ARC-AGI-2 私有賽道獲勝者，任務成本上限為每任務 0.20 美元。NVARC（該頁面列出的獲勝作品）24.0%，使用合成資料、測試時訓練和一個小型遞迴網路。ARChitects 16.5%，採用二維掩碼擴散語言模型並進行遞迴細化。MindsAI 12.6%。該頁面的論文獎項：約 700 萬引數的小型遞迴網路在 ARC-AGI-1 上約 45%，在 ARC-AGI-2 上約 8%；SOAR（該頁面稱為自我微調的進化程式合成）在 ARC-AGI-1 上最高達 52%；CompressARC，一種無預訓練的最小描述長度方法，在 ARC-AGI-1 上約 20% 至 34%，在 ARC-AGI-2 上約 4%。 | 大獎未被領取。ARC-AGI-3：：互動式賽道，正在開發中。 |
| Large Concept Models, Meta FAIR | 在句子嵌入空間進行自迴歸預測，SONAR（報告中命名的句子嵌入空間，支援 200 種語言），而非基於 token。均方誤差、擴散和量化變體。16 億引數模型，使用約 1.3 萬億 token。一個架構擴充套件至 70 億引數，使用約 2.7 萬億 token。 | 在摘要中，概念被定義為句子，即代理。未給出任何程式碼層面的結果。 |

**通道讀取。** 每個這些混合體都具有上述原則中所述的形狀：模型提出，而確定性門決定。AlphaEvolve 和 AlphaProof 是明確的接觸點。Lean 證明器具有相同的形狀，核心充當門，它們報告的增益來自針對該核心生成的資料。ARC Prize 2025 頁面展示了程式搜尋、測試時訓練、擴散和小型遞迴網路在一個迴圈中的應用：提出、針對示例檢查、精煉。共享的限制也是共享的。它們需要一個評估器、一個核心或一組示例。編碼定律聲稱，存在一種此類環境用於一般編碼，而不僅限於數學和基準核心。大型概念模型是語言中 JEPA 的最接近的無標記相對物：在概念空間中進行預測，仍然沒有精確的接受步驟。

<div id="lane-formula" class="anchor-alias" aria-hidden="true"></div>

### 3.3 計算、程式設計與編碼的再概念化

這條路徑並非始於某個基準測試分數，而是始於一個關於程式本質的問題。

| 主體 | 報告所述 | 該來源中未完成的部分 |
| --- | --- | --- |
| HVM2，Higher Order Company | 以互動組合子作為計算模型，並整合固有並行性。本頁引用該模型。 | 本頁不採用該論文中的資料。生產環境採用情況仍待觀察。 |
| Unison [C2] | 定義即其語法樹的雜湊值。名稱是該雜湊之上的檢視。該語言已投入生產使用。 | 生態規模。 |
| Lean、Dafny 與 Verus 社群，經由 vericoding 基準 [C34] | 證明即核心可檢驗的程式。正確性是一個可檢驗的物件。本頁所用的實測下限為上表中的 vericoding 一行。 | 編寫規約的成本依然存在。 |
| egg [C4] | 以資料形式表示的程式等價類。程式位於商空間之中。 | 重寫規則的完備性。 |
| Lean FRO（Focused Research Organization，聚焦研究組織），第一年路線圖，2023 年 8 月至 2024 年 7 月 | Lean 既是一門語言，也是面向數學以及軟硬體驗證的證明助手。該頁面列出的交付物包括標準庫、模組系統、Lake 與 Reservoir、證明自動化、機器學習整合以及新的程式碼生成器。 | 本頁不採用後續年度的路線圖。 |
| Conal Elliott，指稱式設計 | “例項的含義即含義的例項。”語義模型界定正確性，並將其傳遞至實現。該文寫於 2009 年，2016 年修訂。 | 一種人工設計規範。 |
| Radul 與 Sussman，傳播子（propagators） | 將計算視為向共享單元新增資訊的自主機器。該理論統一了表示式式程式設計與約束程式設計，包括增量式分散式搜尋。為 2009 年技術報告，附有 Scheme 實現。 | 採用情況。 |
| Chollet，關於智慧度量 [T37] | 將智慧視為技能習得的效率。ARC 是度量基準，程式合成是其框架。2019 年論文為引文依據。關於在任務發生時完成合成的後續演講不單獨引用。凡 ARC Prize 2024 報告提及深度學習引導的程式合成之處，以該報告為引文依據。 | 在本次審讀的摘要中，形式化度量未超出 ARC 範圍得到操作化。 |
| 本專案，Laws of Coding（編碼定律） | 規範形式（canonical Form）是研究物件。表層文字是其投影。成本被計量。已測結果如下：H1 中 185 個程式的中位 rho 為 9.34；H2 中 `C_check / E_model = 0.000582 <= 0.05`（在 M5 Max 上便宜 `1,718×`）；H5 與 H11 在未見過的、互不相交的 Form 形態上，經由 `FormEBM-v2`（AUROC `0.8922`，5 步單調性 `93.0%`），以及跨度歸一化的 `FormEBM-v3`（`6.05M` 引數：AUROC `0.9437`，`E_depth` 單調性 `94.0%` / `E_total` 單調性 `92.0%`，零樣本 OOD 的 H15 彙總 AUROC 由 `0.2585` 提升至 `0.5278`）；H7 中，經模糊測試的分支上有 1,275 個變異體，違規數為 0；H8 中，10,500 個流、六個目標，失配數為 0；H14 第 3 輪中，151 項任務中有 111 項（73.5%）在 0 次模型呼叫下關閉；H15 在 40 項剩餘任務上，單次嘗試透過數由 17/40 升至 34/40，`FormJEPA-v1`（`8.42M` 引數，`474.76 mJ` RAPL 核心 `reported_j`）為 `27/40`（`k = 16`），`H15-Iterative` 在 `Opus 5.5` 與 `Sonnet 5.5` 上為 `40/40`（`0` 處矛盾）；`40/40` 的 0 呼叫 Gear-0 回放（`0.325 µs`，每次探測 `1.77 µJ`）；在 `Zipf(0.85)` 上三檔（3-Gear）情節數減少 `16.67×`（`200/200` 被接納）；以及對 151 項任務的 `rce repair` 第 `f` 級審計（`3/119 = 2.5% > 2.0%`，`0` 處矛盾，停留在 `observe`）。 | 完整的意圖到 Form 合成（H3），超出 `0.5278` 的跨模組簽名與軌跡 OOD 能量校準，H4、H6、H9、H10、H12、H13，H15 的擴散與進化分支，以及牆電錶測得的 `measured_j`，仍未完成。 |

**通道讀取。** Unison（身份是結構的雜湊）、egg（程式作為等價類）、interaction nets（計算作為局部重寫）和 proof assistants（正確性作為物件）各自持有《編碼法則》共同闡述的一個要素：一個規範形式、精確重放、投射到目標以及可檢查的接受。Elliott 的指示性設計和 propagator 說明是同一需求的早期表述：意義決定實現，計算新增資訊而非僅僅輸出文字。它們是獨立的收斂，各自源自不同的起點。Chollet 的度量指出要計數的物件是系統獲取技能的效率，這也是提案者比較同時跟蹤呼叫預算和物理能量的原因（第 8 節）。

<div id="4-why-now-the-case-for-closed-form-deterministic-ai-proposed-code" class="anchor-alias" aria-hidden="true"></div>

## 4. 為何是現在：封閉形式、確定性、AI 提議程式碼的理由

**本節為觀點，基於上述歷史以及第 3 節中的三條路徑構建。它是待測試的案例，而非結果。**

- **檢查器廉價且可靠，彌補了早期嘗試的不足。** 使用隨機程式生成器 Csmith，作者發現 CompCert 是“我們測試的唯一一個 Csmith 找不到錯誤程式碼的編譯器”，在“大約六 CPU 年”的嘗試後（Yang 等，2011，Sec. 3.1，PDF 第 6 頁）。機器檢查的規則可以提供生成器無法提供的信任。CompCert 本身採用了這種模式：其暫存器分配器執行未經驗證的圖著色啟發式演算法，並使用在 Coq 中證明正確的驗證器檢查每個結果，因為圖著色“比直接證明正確更容易事後驗證”（Leroy，2009，Sec. 4.2，PDF 第 7 頁）。
- **確定性語義解決非確定性問題。** 如果允許生成器變化，但接受的產物被精確檢查並重放，則模型的執行間差異對結果不再重要。
- **迴圈驗證證據已存在。** AlphaCode 的行為過濾、Codex-S 的 oracle 測試選擇（77.5% 對比 44.5% 的對數機率排序）、Clover、AutoVerus 和 AlphaProof 在檢查選擇提案時均顯示出顯著提升。第 3 節記錄了後續系統的相同模式：模型提出，評估器、證明核心或型別系統決定。
- **學習預測器現在在潛在空間工作。** I-JEPA 和 V-JEPA 2 表明，預測目標的摘要而非每個細節，在這些任務上表現良好：V-JEPA 2 在 5 項機器人任務中有 4 項成功率更高（1 項持平），並且在比較中規劃速度約為生成式影片模型的 15 倍（表 3，PDF 第 15 頁）。在程式中，識別符號拼寫、格式和目標語言等細節可以在結構確定後 deterministically 填充。第 5 節闡述了前提以及在出現 Forms 與 Coding 法則後其停止的條件。
- **逐標記生成成本高昂。** LLaMA 65B 在 8 到 32 塊 V100 GPU 上分片執行，輸出限制為 512 標記，使用“約 3-4 焦耳每個輸出標記”，僅計入 GPU 能耗（Samsi 等，2023，Secs. III-C 和 IV-C，PDF 第 4-6 頁）。在對 88 種模型的研究中，文字生成模型平均每 1,000 次查詢消耗 0.047 kWh（千瓦時），每次查詢僅生成 10 個新標記（表 2），並且“多用途生成架構的成本位元定任務系統高出數個數量級”，部分原因是生成器需要在“整個詞彙表”中進行選擇（Luccioni 等，2024，abstract，PDF 第 1 頁；Sec. 4.1 和表 2，PDF 第 6 頁；Sec. 4.2.1，PDF 第 8 頁）。
- **同主機檢查-模型比較（第 8 節，H2）。** 與其將外部 V100 資料與本地筆記本時間混合，第 8 節在同一 Apple M5 Max 主機上測量兩者：每次 Form 檢查 `0.04904 J`，而本地 `Qwen 3.6 35B-A3B` 的每個候選耗費 `84.25 J`（每次批准的殘餘修復 `124.81 J`）。

<div id="what-could-still-fail" class="anchor-alias" aria-hidden="true"></div>

### 潛在失敗因素

- **表達能力上限 (H6)。** 如果真實程式需要形式無法陳述的副作用或非確定性，“全部程式碼”前提將失效。
- **意圖可能成為瓶頸。** 更小的輸出空間並不能解決意圖未明確的問題。訊號：H1 與 H2 成立而 H3 失效。
- **規格遊戲。** 檢查器證明 Form 結構良好且滿足宣告的屬性，而不是它是否符合使用者的真實意圖。基準任務透過回放檢查行為軌跡；剩餘風險被標記而非解決。
- **語料稀缺。** 訊號：隨著語料庫增長，H3 持平。
- **崩塌。** JEPA 需要防崩塌措施，例如 I-JEPA 與 V-JEPA 2 中的 EMA（指數移動平均）目標編碼器；LeCun (2022) 提出 VICReg 風格的資訊最大化方案（第 4.5 節）。崩塌的 Form 嵌入會導致 H5 失效。第 5 節將此限制與其他限制並列列出。
- **測量誤差。** 無根計數器（macmon `IOReport` L2、核心 `ri_energy_nj` L3、RAPL）覆蓋 SoC 或工藝計數器（`reported_j`），而不是交流（AC）牆壁功率（`measured_j`）。
- **基線漂移。** 共享主機上的共租程序會使 L2 空閒基線漂移（Falsifier 6），需要使用每程序識別符號（PID）L3 計數器或專用空閒主機。

<div id="5-jepa-as-premise" class="anchor-alias" aria-hidden="true"></div>

## 5. JEPA 作為前提及其邊界

前提保持不變。JEPA 在嵌入空間中進行預測，而不是在原始輸入空間中。論文引用了 LeCun 2022 年關於該思想的表述。V-JEPA 2 報告了 62 小時的機器人影片以及從 65% 到 80% 的零樣本抓取-放置成功率 [B1]。正如同一報告的提議者章節所述，動作條件預測器的訓練使用的未標記機器人影片不足 62 小時。LLM-JEPA 報告稱，在自然語言到正規表示式任務、GSM8K（小學數學集合）和 Spider（文字到資料庫查詢集合）上，嵌入空間損失優於 token 損失，規模為 10 億引數（Huang、LeCun 和 Balestriero，2025）。對於程式碼，這與有用物件是意義而非 token 的直覺相吻合。

一旦 Form 存在，並且一旦編碼法則固定了等價性和接受性，該前提就不是整個方法。隨後列出六個限制，它們是擴充套件提議者的理由，而非放棄前提的理由。

1. **一種可以精確計算的近似幾何。** JEPA 學習近似的潛在幾何。編碼法則提供了精確的幾何：規範 Form 以及檢查器已經決定的等價關係。透過自監督學習這些內容會在本可以直接計算的對映上消耗資料。H10 是檢驗在商空間上學習是否節省資料的測試。H10 尚未執行。
2. **坍塌。** 表徵坍塌以及針對其的正則化器是 JEPA 訓練中的未解問題。精確的規範化器不會坍塌。它透過規則而非損失將每個表層程式對映到一個 Form。
3. **缺乏原生接受。** JEPA 沒有原生解碼器，也沒有接受步驟。程式碼需要離散、可檢查的輸出。能量分數對候選項進行排序，但不決定最終結果。檢查器負責決定。
4. **點而非商。** 替代 Form 構成一個商。許多表層程式可以對應同一個 Form，而一個 Form 可以投射到多個目標。JEPA 嵌入的是點，它並不證明兩個點屬於同一 Form。e-graph 能做到，結構雜湊也能做到。在第 8 節中，`rce fmt nameless` 將 `9` 個 alpha-重新命名的局部變數突變中的 `7` 個對映到相同的記憶體對映 Gear-0（`DNULLMM1`）槽，模型呼叫次數為零。
5. **證據規模。** LLM-JEPA 的證據規模在 10 億到 20 億引數之間，且使用的是小資料集。此頁的任何來源都未顯示 JEPA 在倉庫規模程式碼上的訓練情況。
6. **學習規劃的成本。** V-JEPA 2 的模型預測控制（MPC）每個動作約耗時 16 秒 [B1]。在使用廉價精確檢查器（`7.32 ms`、`49.04 mJ` L3 `reported_j` 在 M5 Max 上）和 Gear-0 查詢（`0.325 µs`、`1.77 µJ`）的情況下，對 Form 的搜尋在任何學習規劃器訓練之前就已經限制了重複 rollout 的成本。

**後果。** JEPA 仍然是前提：預測意義，而非文字。提議者槽可以推廣到任何基於 Form 的學習提議者。第 3 節中命名的例項包括在訓練中期執行的自迴歸模型（CWM）、擴散程式碼模型、形式環境中的強化學習（AlphaProof 與 Lean prover）、進化搜尋（AlphaEvolve）、庫學習（DreamCoder 與 LILO）以及受約束的解碼。大型概念模型在語言上與前提並列，尚未在程式碼上實現。所有這些的門檻是相同的。第 6 節給出了分類法。第 7 節說明了它們所提議的世界。

<div id="6-proposer-slot" class="anchor-alias" aria-hidden="true"></div>

## 6. 提議器槽與架構無關

圖 1 繪製了一條管線。學習框是一個槽，而不是單一的架構。JEPA 是圖中的例項。框外繪製的門在插入不同的提議者時不會改變。表格列出，對於第 3 節中讀取的每種提議者，它學習了什麼，需要來自編碼定律的哪些元件（規範化器、檢查器、成本計量器），已有來源命名的失效模式，以及它移動或將要移動的假設。第 8 節現在報告了第一種目的訓練的潛在 Form JEPA 修復提議者（`FormJEPA-v1`，`8.42M` 可訓練引數）以及在 40 項殘差任務上使用的六種現成的自迴歸、推理和混合 Gated-DeltaNet / MoE 模型。

| 提案者 | 學習內容 | 需要檢查者提供的內容 | 已知失敗模式 | 推動/可能推動的假設 |
| --- | --- | --- | --- | --- |
| JEPA，嵌入預測器（`FormJEPA-v1` 在第 8 節） | Form 結構和編輯的近似潛在幾何（EMA 目標編碼器 + VICReg + 潛在條件化型別編輯解碼器） | 規範化器、檢查器、成本計量器和離散編輯頭。能量分數不接受 | 無本地接受。未校準的潛在距離單獨給出 AUROC `0.618`，且緊湊的非預訓練模型在沒有 Gear-2 回退的情況下錯過開放的多模組 API 遷移（在 H15 上 `0/9`） | `FormJEPA-v1` 在 H15 上的測量（`k = 1` 時 `22/40`，`k = 16` 時 `27/40`）以及不相交的合成缺陷（`177/200`）；完整的 intent-to-Form H3、已校準的 H5/H11、H10 和 H13 仍待開放 |
| 自迴歸 / 推理 / 軌跡訓練解碼器（Claude、Grok、生成式預訓練 Transformer 開源權重（GPT-OSS）、DeepSeek、Qwen 3.6、CWM 類） | 下一標記預測、鏈式思考推理、混合門控-DeltaNet / MoE，或執行軌跡 | 檢查器作為接受，加上 Gear-0 晶化以防重複形狀重新呼叫模型 | 標記空間重試每個局部候選消耗 `84.25 J`（`Qwen 3.6`），長推理軌跡可能耗盡固定完成上限（`DeepSeek V4.1` `17/40`） | 首次單次（`k = 1`）H15 臂在第 8 節測量（`17/40` 到 `34/40`）；RJ-F6 測試軌跡訓練標記模型是否在等能量下匹配 Form-quotient 訓練 |
| 擴散程式碼模型 | 掩碼或去噪程式，而非從左到右的標記流 | 檢查器作為接受。約束也可在取樣時起作用 | 與自迴歸模型的質量等價性在此處閱讀的來源中尚未確立 | H15 的擴散臂（開放） |
| 在形式化環境中的強化學習 | 核心接受的步驟，如 AlphaProof 和第 3 節的 Lean 證明器 | 核心即環境。對於軟體而言，該角色是檢查器 | 在此處閱讀的報告中，領域是數學而非軟體。計算成本是 AlphaProof 結果的一部分。Goedel-Prover 版本 1 沒有強化學習 | H3 和 H12，如果相同迴圈在 Forms 上執行（開放） |
| 進化搜尋 | 編輯，由評估器保留或丟棄，如 AlphaEvolve 和 ARC 獎 2025 頁面上的 SOAR | 評估器。此處評估器是檢查器，而非僅測試套件 | 迴圈在存在評估器的情況下工作。ARC 上的示例檢查並非軟體的一般接受規則 | H15 的進化臂，基於 H14 的殘差（開放） |
| 庫學習（DreamCoder、LILO） | 透過壓縮得到的可重用庫，是否在迴圈中使用大型語言模型 | 檢查器用於庫生成的程式 | 此通道閱讀的來源中的領域較小 | H10（開放） |
| 受約束解碼 | 權重中沒有新內容。約束掩碼非法標記，類似於型別約束報告 | 在取樣時使用語法或型別系統，以及行為檢查器 | 主要結果是 TypeScript 規模。語法和型別並未完全接受。編譯錯誤在 HumanEval 上下降至 75.3%，在 MBPP 上下降至 52.1%，而僅語法時分別為 9.0% 和 4.9% | H3，僅針對型別失敗的那部分錯誤比例 |
| 大規模概念模型 | 下一個句子嵌入，而非下一個標記 | 精確的接受步驟，摘要中未包含 | 概念即為句子。摘要中沒有程式碼特定的結果 | 在出現程式碼結果之前，H1 至 H15 均不適用 |

在提議者部分的確定性梯形在任何這些操作之前執行（H14：`111/151` 在 `0` 次呼叫後關閉，留下 `40` 個殘餘任務）。第 8 節報告了六模型即用型 H15 基線加 Shape D（`DNULLMM1`）Gear-0 結晶，以及在這 40 個任務上使用專門訓練的 `FormJEPA-v1` 手臂加 3-Gear 級聯的結果，同時保持擴散和進化手臂、意圖到 Form H3，以及牆式計量伺服器焦耳等價顯式開放。

<div id="7-world-of-code" class="anchor-alias" aria-hidden="true"></div>

## 7. 程式碼世界

**定義。** 程式碼世界是形式的狀態空間，加上精確的轉移和精確的接受規則。在論文的記號中，狀態空間記為 S，轉移記為函式 δ，接受記為檢查器對形式的判定。對程式碼而言，“世界模型”指該空間的模型。不同於物理世界模型，物理規律是完全已知的。論文第 4 部分指出，對於 JEPA 風格的預測器，同一物理規律約束第 6 節中的每個提議者。CWM 從軌跡中學習直譯器。V-JEPA 2 從影片中學習物理。在形式中，轉移是已給定的。下一狀態不存在不可約噪聲。

**學習被移除的地方，仍然存在的地方。** 規範化、等價性和重放是計算過程。一旦編碼定律固定它們，模型就不必再學習它們。仍需學習的是從宣告意圖到形式的對映、搜尋的引導以及確定性層級留下的任何內容的排序（`40` 個真實歷史任務在 H14 第 3 次執行後）。一旦任何提議者解決這些殘餘任務並通過門檻，Gear-0 晶化將每個遞迴（以及 `7/9` 在 `rce fmt nameless` 下的 alpha 重新命名）轉化為 `0.325 µs` 的確定性查詢。

**評估。** 測試套件並非編碼定律。PatchDiff 報告 7.8% 被計為正確的補丁在開發者測試中失敗，且解決率被高估約 6.4 點。METR 試驗報告 16 名開發者、246 項任務，使用 2025 年初工具時測得的完成時間高出 19%。SWE-Bench Pro 於 2026 年 11 月 6 日抓取的板塊仍使用 fail-to-pass 和 pass-to-pass 測試作為判據。Multi-SWE-bench 將語言集合擴充套件至 Java、TypeScript、JavaScript、Go、Rust、C 和 C++。本頁的接受即為門檻（`rce check` 退出 `0` 加上義務保持），並透過 `rce hash` 與 `rce equiv` 對歷史原件進一步驗證。

**對擴充套件主張的反駁者。** RJ-F6 與第 8 節中的其他內容一起指出，若一個 token 空間模型在相同能量和相同門檻接受下關閉 40 項任務的殘餘而不使用形式商，則會幫助提議者：單次前沿 token 模型在首次遇到時最多關閉 `34/40`（`85.0%`），而 `FormJEPA-v1`（`8.42M` 引數，基於商歸一化的形式 S 表示式）在本地 35B token 空間修復中以 `27/40`（`k = 16`）匹配，且在 `reported_j` 低一個數量級的情況下，`rce fmt nameless` 在 alpha 重新命名下提供 `7/9` 零呼叫商命中；等大小商對錶面樣本效率的受控測試（H10）和意圖到形式的 H3 仍未解決。

<div id="8-one-concrete-instance-the-reality-code-engine" class="anchor-alias" aria-hidden="true"></div>

## 8. 一個具體例項：現實程式碼引擎

RCE 是一種封閉的程式形式，可能還有其他形式；上述問題適用於任何具有小且可檢查程式形狀的語言。在 RCE 中每個程式是一個形式 P = (S, E, δ, D, λ)：

- **S，狀態：** 程式持有的型別化資料，例如編輯器的游標位置和文字緩衝區。
- **E，事件：** 程式可以接收的輸入，例如“鍵被按下”或“檔案開啟”。
- **δ（delta），轉移函式：** 給出當前狀態和事件時的下一個狀態的規則。
- **D，推導：** 記錄的、雜湊鏈式的步驟歷史，使每一次執行都能逐位重放。
- **λ（lambda），輸出：** 程式在給定狀態下顯示或發出的內容，例如可見的文字行。

檢查器接受一個 Form，或給出它違反的規則名稱。在提交 `f87d6af2`（2026 年 11 月 23 日；Rust 檢查器二進位檔案與 `1762fb4b` 保持一致）處，公共參考檢查器能夠精確重放一個接受的 Form，透過 `2,236` 項符合性測試中的 `2,221` 項且 `0` 項失敗（`837` 個 Rust 單元測試），生成 Rust、Python、JavaScript 和 Scala 程式碼，並由跨 `64` 個模組、源自 `1,264` 條原始碼宣告的 `5,393` 個 Lean 4.36.0 核心定理常量支撐（定理 T1 到 T63，已在 Linux `bubblewrap` 內經 `lake check --paranoid` 的全部六個獨立證明檢查器驗證透過）。 在 Apple M5 Max 上，雙通道 `reported_j` 收據記錄每次 Form 檢查消耗 `49.04 mJ`（L3 `ri_energy_nj`，`7.32 ms`/Form）以及每次完整的 62-Form 檢查、追蹤執行和五目標發射套件消耗 `15.44 J`（`2.32 s`/pass；`measured_j = None`，`board_metered = false`）。完整描述見 [RCE 主題頁](/about/rce/) 和 [github.com/openIE-dev/rce](https://github.com/openIE-dev/rce)。

**RCE-JEPA** 是工作名稱，保留此名稱以便執行緒可檢索。主題是世界編碼。JEPA，聯合嵌入預測器，是前提：預測意義，而非表面文字。提議者槽是任何在 Form 上學習的提議者。檢查、證明、推導、發射和定位仍由 RCE 負責。目標是每個時鐘週期和每焦耳的最佳效能。*工作假設：* 如果所有程式碼都能編碼在 Form 中，則所有程式碼都可以透過其上的聯合嵌入或基於能量的模型生成。下面的假設設計為能夠讓證據否定該假設。

<div id="defined-quantities" class="anchor-alias" aria-hidden="true"></div>

### 定義量

- **輸出空間。** 在詞彙表 V 上長度為 L 的自由生成的原始空間為 |V|<sup>L</sup>。Ω<sub>n</sub>（omega）是大小為 n（Form 節點）的有效 Form 集；Ω<sub>n</sub><sup>✓</sup> ⊆ Ω<sub>n</sub> 是檢查器接受的子集。以 log<sub>2</sub>|Ω<sub>n</sub>| 位報告，估計方法為語法計數和抽樣。  
- **描述長度。** b(P) 為對 Form P 進行規範編碼所需的位數；b(code) = tokens × log<sub>2</sub>|V| 為等價的生成原始碼位數。比率 ρ（rho）= b(code) / b(P)。  
- **驗證成本。** C<sub>check</sub>(P)：檢查器決定 P 所需的牆時、週期和焦耳。單元測試給出 C<sub>test</sub>；透過的測試是證據，而非證明。  
- **接受機率。** a = P(檢查器接受且任務規範滿足 | 意圖)，在基準上測量為 pass@1。  
- **每個接受程式的焦耳。** J<sub>acc</sub> = (E<sub>model</sub> + E<sub>check</sub> + E<sub>retry</sub>) / N<sub>accepted</sub>，在一次基準執行中求和（對 L2/L3 計數器標記為 `reported_j`，僅在外接硬體功率計時標記為 `measured_j`）。  
- **每個接受程式的週期。** K<sub>acc</sub>，在 CPU（中央處理單元）或 GPU 週期中相同，計數器可讀時使用。  
- **AUROC**（受試者工作特徵曲線下面積）：隨機選取的接受 Form 獲得的能量低於隨機選取的需要修改的 Form 的機率；0.5 為隨機水平，1.0 為完美。

**論點（觀點，待驗證）。** 一個 Form 具有五個帶型別的槽位，且具有固定的組合規則。將輸出約束到 Ω<sub>n</sub> 在模型被呼叫之前就去除大部分 |V|<sup>L</sup>，因此每個程式預測的位數更少（ρ > 1），檢查器給出確定性的裁決：：接受或需要修改：：取代了機率性測試，而需要修改的裁決成本低且結構化，命名了具體規則，從而使重試有指導而非盲目。

<div id="hypotheses" class="anchor-alias" aria-hidden="true"></div>

### 可證偽假設 H1 至 H15

所有十五個假設按數字順序列出。H1 到 H7 直接檢驗 RCE-JEPA 論點，H8 到 H10 檢驗上述“編碼定律”論點，H11 到 H13 檢驗提議者，H14 測量其下的確定性階梯，H15 在 40 任務殘差以及 Shape D（`DNULLMM1`）Gear-0 結晶上比較提議者類別。

| 編號 | 假設 | 指標 | 成立條件 | 證偽條件 |
| --- | --- | --- | --- | --- |
| H1 | 對於同一程式，形式空間遠小於原始碼空間。**在人工編寫語料上得到支援**（185 個程式的中位數 ρ = 9.34） | ρ = b(code)/b(P)，語料上的中位數 | ρ ≥ 5 | ρ < 2 |
| H2 | 檢查器相對於生成而言開銷很低。**在 Apple M5 Max 的 `reported_j` 中得到支援**：`C_check / E_model = 0.04904 J / 84.25 J = 0.000582`（便宜 `1,718×`；`measured_j = None`） | 每個候選的 C<sub>check</sub> / E<sub>model</sub>（焦耳） | ≤ 0.05 | ≥ 0.5 |
| H3 | 表示空間中的預測能夠達到有用的接受率 | 在留出的意圖到形式任務上，被接受形式的 pass@1 | ≥ 同一任務上基線的 pass@1 | < 0.5 × 基線 |
| H4 | 每個被接受程式的能耗下降 | J<sub>acc</sub>(RCE-JEPA) / J<sub>acc</sub>(基線) | ≤ 0.1 | ≥ 1 |
| H5 | 能量排序將機率質量集中在有效形式上。**在未見過的測試形式形狀上達到 AUROC 閾值**：對比學習的 `FormEBM-v2`（`5.85M` 引數）在未見形狀上達到 AUROC **`0.8922 >= 0.85`**（可解 top-1 準確率 `84.05%`）；跨度歸一化分解的 `FormEBM-v3`（`6.05M` 引數）將未見形狀上的 AUROC 提升至 **`0.9437 >= 0.85`**（僅 `E_def` 時為 `0.9386`），測試覆蓋 `200` 個未見測試 beam 上的 `3,064` 個候選（未校準的 `FormJEPA-v1` 為 `0.618`）。`E_def` 與 `E_total` 的可解 top-1 準確率分別為 `83.44%` 與 `80.98%`（在全部 `200` 個 beam 上的原始值分別為 `68.0%` 與 `66.0%`），`rce check` 呼叫次數分別減少 `2.23×` 與 `2.14×`。零樣本 OOD 的 H15 合併 AUROC 由 `0.2585` 提升至 `0.5278`（大跨度有效樣本與短跨度無效樣本之間為 `0.6018`），而跨模組簽名/追蹤的 OOD 校準仍待解決 | 型別檢查通過率（top-1）；E 對被接受與需要修改的形式之間的 AUROC | top-1 有效率 ≥ 0.8；AUROC ≥ 0.85 | AUROC ≤ 0.6 |
| H6 | 參考應用可被編碼 | 6 個參考應用加 RCEdb 中，完整表示為通過檢查器且可逐位重放的形式的比例 | 7 個全部通過 | 任一應用需要使用形式之外的逃逸機制 |
| H7 | 安全性與模型無關（模糊測試分支：1,275 個變異體中違規數為 0；模型分支仍待完成） | 被檢查器接受、但違反既定不變式的對抗性形式（模糊生成與模型生成），按類別統計 | 0 | ≥ 1 個已確認 |
| H8 | 確定性：每個被接受的形式都能重放出逐位一致的軌跡與輸出。**已得到支援**（在 6 個目標上的 10,500 條事件流中，不匹配數為 0） | 在至少 3 臺不同機器與作業系統上記錄的至少 10,000 條事件流中的不匹配數 | 0 | 出現任一不匹配 |
| H9 | 執行前即可預測成本 | 在指定機器上，成本表預測與實測能耗（焦耳，使用具名功率計）之間的中位誤差，覆蓋測試族 | ≤ 20% | > 50% |
| H10 | 在商空間上學習可節省資料 | 預測規範形式的預測器，要達到與在表層程式碼上訓練、規模相同的預測器相同的測試接受率所需的訓練樣本數 | 至多一半（節省 2 倍或更多） | 節省低於 1.25 倍 |
| H11 | 能量隨編輯距離單調遞增。**在未見過的 5 步累積缺陷鏈上得到支援**：對比學習的 `FormEBM-v2` 達到 `93.0% >= 80%` 的嚴格 5 步單調性（Spearman `ρ = 0.9931`）；雙頭 `FormEBM-v3` 在 `E_depth` 上達到 **`94.0% >= 80%`**（`94/100`，Spearman `ρ = 0.9966`），在複合 `E_total` 上達到 **`92.0% >= 80%`**（`92/100`，Spearman `ρ = 0.9846`；未校準的 `FormJEPA-v1` 為 `36.0%`）。不受約束的同線隨機遊走切片中，`v2` 為 `38.0%`，`v3` 的 `E_depth` / `E_total` 分別為 `32.0%` / `18.0%` | 在測試族中，能量 E 隨編輯距離從 1 增至 k（相對於一個已接受擬合）而上升的族所佔比例 | ≥ 80% 的族 | < 80% 的族 |
| H12 | 決策頭在閘門結果上經過校準 | 在 10<sup>4</sup> 份回執之後，按決策型別統計的 ECE | ECE ≤ 0.1，且優於按形狀雜湊構建的頻數表 | ECE > 0.2，或不優於頻數表 |
| H13 | 在長編輯序列上，離散潛變數的規劃效果優於連續潛變數 | 在編輯序列長度為 1、5 和 20 時的規劃成功率，離散分支對比連續 SIGReg 分支 | 長度為 20 時離散分支更高 | 兩個分支均未達到 H3 閾值 |
| H14 | 確定性階梯能夠在不呼叫模型的情況下完成一部分任務。**依其預先登記的規則得到支援**：三次登記執行 [B30, B31, B32]，見表後報告 | 在一組登記任務中，公開的確定性階梯（複用、按型別查詢、確定性重寫、有界列舉）在零次模型呼叫下完成的比例；每次完成都須通過檢查器，且階梯提交固定不變 | ≥ 10% 的登記任務，並報告完成每項任務的階梯層級（登記閾值，保持不變）。實測：執行 1，120 箇中的 118 個（98.3%），針對階梯按構造可逆的變異；執行 2，151 箇中的 31 個（20.5%），其中 27 個為守衛取反；執行 3，普通分支，151 箇中的 111 個（73.5%），其中 110 個為守衛取反與重新命名 | < 10% 的登記任務，與 RCE 論文的證偽項 RCE-F1 採用相同下限。三次執行均未達到。對於規則未特別針對的 41 個真實歷史任務，執行 2 與執行 3 各完成 1 個（2.4%） |
| H15 | 在 40 個殘餘任務上，不同提議者類別存在差異。**已在以下各類上測量**：單次提議者 [B33]、`FormJEPA-v1` [B34]、有界檢查器反饋的 `H15-Iterative` + `FormEBM-v2` [B35]，以及跨度歸一化的 `FormEBM-v3` [B36]。單次模型透過 `17/40` 至 `34/40`；`FormJEPA-v1` 在 `k = 1` 時透過 `22/40`（使用 `FormEBM-v2` 時為 `25/40`；使用 `FormEBM-v3` 的 `E_def` 時，型別約束下為 `24/40`，多提議者下為 `27/40`），在 `k = 16` 時透過 `27/40`；`H15-Iterative` 在 `Opus 5.5` 與 `Sonnet 5.5` 上透過 **`40/40`（`100.0%`）**，無矛盾（在 `Grok 4.20` 上為 `39/40`）；熱啟動的 `DNULLMM1` Gear-0 以 **`0` 次呼叫**重放 **`40/40`**；三檔 Cascade 對 `Zipf(0.85)` 到達的 `200/200` 次請求予以接受，Gear-2 回合減少 `16.67×`。擴散、進化以及牆上功率計分支仍待完成 | 來自 H14 執行 3 普通分支的 40 個殘餘任務中，閘門接受（`C(z) = 1`）的比例，由 `rce check`、義務保持性、`rce hash` 與 `rce equiv` 審計；並報告各分支份額及本地 `reported_j` [B33, B34, B35, B36] | 登記執行報告各分支份額及本地 `reported_j` [B33, B34, B35, B36]；擴散/進化分支與伺服器牆上功率計的一致性仍待完成 | 各類別在不同任務上評分，或輸出未經驗證 |

<div id="h14-result" class="anchor-alias" aria-hidden="true"></div>

**H14，已測量。** 該梯子是 `rce repair` 的 openIE-dev/rce，梯級為上文提議者部分，列舉上限為 2000 個候選。它有三次執行，每次在執行前均已註冊，三次執行的結果即為當前結果。執行 1 [B30] 在沒有模型呼叫的情況下關閉了 120 項任務中的 118 項，但其 120 項任務中有 119 項是運算子和整數文字的變異，這在構造上限制了列舉的反轉，且 118 項關閉中有 9 項在透過示例和檢查後並非原始程式。執行 2 [B31] 沒有運算子或文字變異：來自 openIE-dev/rce git 歷史的 41 項更改，27 項 guard 否定和 83 項重新命名，共計 151 項任務。它在沒有模型呼叫的情況下關閉了其中的 31 項（20.5%）：41 項歷史任務中的 1 項；全部 27 項 guard 否定，每一項均由刪除 `not` 的列舉編輯實現，該編輯在構造上反轉了該變異；以及 83 項重新命名中的 3 項，均未恢復為原始程式。在 41 項歷史任務中，39 項是因語言變更而更新的程式，而非缺陷；僅有 2 項是程式缺陷，梯子關閉了其中 1 項。若不計 guard 否定，則 124 項任務中有 4 項關閉（3.2%）。執行 2 的預測 P3，即 10% 到 40% 的重新命名會關閉，未實現，其反例 F1 已滿足：執行 1 的關閉率並未在真實歷史的更改中延續。執行 3 [B32] 在 openIE-dev/rce `8a5d90ea` 上以不變的方式執行了執行 2 的 151 項任務，使用第 5 級梯級、重新命名，在第 4 級之後；其註冊記錄表明第 5 級梯級是為執行 2 之後的重新命名構建的。其普通臂，僅給出任務的梯子，關閉了 151 項中的 111 項（73.5%），且沒有模型呼叫，其中 103 項恢復為原始程式：全部 83 項重新命名（第 5 級 80 項，第 4 級 3 項），其中 77 項恢復；全部 27 項 guard 否定，結果同執行 2；以及 41 項歷史任務中的 1 項，與執行 2 相同。若不計 guard 否定，則 124 項任務中有 84 項關閉（67.7%）。其已知良好臂為每個任務提供原始程式：關閉了 151 項中的 116 項，恢復 114 項，包括全部 83 項重新命名恢復以及 41 項歷史任務中的 6 項。執行 3 的預測 P6，即在已知良好臂中每個 guard 和歷史任務保持其普通臂的結果，未實現：另外 5 項歷史任務關閉，且普通臂中關閉的那項在第 5 級而非第 3 級關閉。執行 3 的六個反例均未滿足，且梯子在兩臂中報告的模型呼叫均為零。H14 的註冊規則是：在已註冊任務的 10% 或以上獲得支援，且在公共確定性梯子在零模型呼叫下關閉的比例低於 10% 時視為偽造。普通臂滿足這些條件。依據該規則，H14 獲得支援：執行 3 的普通臂關閉了 151 項中的 111 項（73.5%），剩餘 40 項來自 git 歷史的未關閉殘餘任務。

<div id="h15-result" class="anchor-alias" aria-hidden="true"></div>

**H2、單次 H15 和 Shape D（`DNULLMM1`）Gear-0 在 40 項開放殘差任務上的測量 [B33]。** 在執行前已註冊（`rce-jepa-h15-and-shape-d-gear0-2026-11-22`，`sha256: b64c4c671ae85755...`），相對於 `openIE-dev/rce` 提交 `1762fb4b`（`2026-11-20`，二進位 `sha256: 1d3b0d07ff5b2e8f...`），這 40 項殘差任務（`sha256: 3ca3a32769145e9b...`；`25` `W-SYN-1`，`5` `W-LEN-1`，`4` `W-NAME-1,W-TY-1`，`3` `W-NAME-1`，`1` `W-WORLD-1`，`1` `W-CAP-3,W-WORLD-1`，`1` `W-INT-1`）在嚴格門限謂詞 `C(z) = 1` 下評估：(1) `rce check candidate.rce` 退出 `0`（強制 `W-UI-1` 和 `W-MUT-1` 非空），(2) `no_spec_deletion` 保留所有宣告的 `state`、`event`、`error`、`struct`、`kind`、`fn`、`extern` 和 `step` 頭部以及每個 `example` 左側軌跡和突變體的 `check` 計數，(3) 透過 `rce hash`（`restored`）、`rce equiv fuel 2000`（`behaviour-equal`）和 `rce repair` 執行 `f` `observe` 模式進行二次等價審計。

| 臂 / 架構族 | 模型 | 呼叫次數 | 接納數（`C(z)=1`） | 恢復 + 行為等價 | 輸入 / 輸出 Token | 成本（\$） | 片上 `reported_j` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| **Arm 0**：冷啟動靜態 Shape D Gear-0 | `DNULLMM1`（0 條記錄）+ `a..e` | 0 | 0 / 40（0.0%） | 0 | 0 / 0 | \$0.0000 | < 0.001 J（37.7 µs） |
| **Arm 1a**：雲端自迴歸 + 自適應思考 | `claude-opus-5-5` | 40 | **34 / 40（85.0%）** | 33（30 + 3） | 114,855 / 32,159 | \$1.3783 | `not_available`（N） |
| **Arm 1b**：雲端自迴歸 + 自適應思考 | `claude-sonnet-5-5` | 40 | **32 / 40（80.0%）** | 32（30 + 2） | 114,855 / 30,764 | \$0.8060 | `not_available`（N） |
| **Arm 2c**：雲端推理 Transformer | `xai:grok-4.20-0309-reasoning` | 40 | **31 / 40（77.5%）** | 30（28 + 2） | 76,546 / 18,474 | \$0.2747 | `not_available`（N） |
| **Arm 2a**：雲端推理 MoE（Cerebras） | `cerebras:gpt-oss-120b` | 40 | **29 / 40（72.5%）** | 27（25 + 2） | 78,825 / 43,596 | \$0.1340 | `not_available`（N） |
| **Arm 3**：本地混合 Gated-DeltaNet + 稀疏 MoE | `Qwen3.6-35B-A3B`（量化 `Q5_K_M`） | 40 | **27 / 40（67.5%）** | 26（25 + 1） | 82,330 / 18,411 | \$0.0000 | **3,369.89 J** 被測系統（`124.81 J/adm`） |
| **Arm 2b**：雲端多頭潛在注意力（MLA）稀疏 MoE（Fireworks） | `deepseek-v4p1-flash` | 40 | **17 / 40（42.5%）** | 16（15 + 1） | 63,446 / 64,215 | \$0.0930 | `not_available`（N） |
| **Arm 5a**：專門訓練的潛在 Form JEPA（`k = 1`）[B34] | `FormJEPA-v1`（`8.42M` 引數，貪心解碼） | 40 | **22 / 40（55.0%）** | 22（20 + 2） | Form S 表示式 | \$0.0000 | **58.65 mJ** 核心 / **1.19 J** 封裝 RAPL/prop |
| **Arm 5b**：專門訓練的潛在 Form JEPA（`k = 16`）[B34] | `FormJEPA-v1`（`8.42M` 引數，潛在束搜尋） | 40 | **27 / 40（67.5%）** | 27（25 + 2） | Form S 表示式 | \$0.0000 | **474.76 mJ** 核心 / **6.74 J** 封裝 RAPL/prop |
| **Arm 6**：三檔級聯 v1（`t = 1` 冷啟動 Gear-0 → `FormJEPA-v1` → 單次 `Opus 5.5`）[B34] | `DNULLMM1` + `FormJEPA-v1` + `Opus 5.5` | 13 G2 | **34 / 40（85.0%）** | 33 | Form + 13 次雲端呼叫 | **\$0.8108** | `FormJEPA` RAPL + 13 次雲端呼叫（N） |
| **Arm 4a**：溫啟動 Gear-0 v1（`t = 2` 回放）[B33] | `DNULLMM1`（34 個已結晶） | **0** | **34 / 40（85.0%）** | 33 | 0 / 0 | **\$0.0000** | **0.325 µs / 1.77 µJ** 探針 + `rce check` |
| **Arm 7a**：有界檢查器反饋 + 標準庫標頭檔案（`<= 5` 輪）[B35] | `claude-opus-5-5`（`H15-Iterative`） | 42 | **40 / 40（100.0%）** | 39（34 + 5） | 133,527 / 45,711 | \$1.8104 | `not_available`（N） |
| **Arm 7b**：有界檢查器反饋 + 標準庫標頭檔案（`<= 5` 輪）[B35] | `claude-sonnet-5-5`（`H15-Iterative`） | 43 | **40 / 40（100.0%）** | 39（35 + 4） | 137,385 / 46,668 | **\$1.1122** | `not_available`（N） |
| **Arm 7c**：有界檢查器反饋 + 標準庫標頭檔案（`<= 5` 輪）[B35] | `xai:grok-4.20-0309-reasoning`（`H15-Iterative`） | 50 | **39 / 40（97.5%）** | 37（30 + 7） | 269,930 / 28,903 | \$4.0555 | `not_available`（N） |
| **Arm 4b**：溫啟動 Gear-0 v2（`t = 2` 完整回放）[B35] | `DNULLMM1`（40 個已結晶） | **0** | **40 / 40（100.0%）** | 39（34 + 5） | 0 / 0 | **\$0.0000** | **0.325 µs / 1.77 µJ** 探針 + `rce check` |

- **假設 H2 得到支援（本地檢查相對於模型的能量優勢為 1,718 倍）：** 在 Apple M5 Max 上，逐表單檢查成本 `C_check = 0.049038 J`（L3 `ri_energy_nj`，`7.32 ms`），而一次本地 `Qwen 3.6 35B-A3B` 候選生成成本 `E_model = 84.247 J`（`3,303.62 J` L2 GPU + `66.26 J` L3 `llama-server` PID，跨 40 個候選；`14,476.18 J` 粗略 L2 SoC，`derived_marginal_j` 被 Falsifier 6 在 `68.31%` 空閒漂移時作廢），得到 **`C_check / E_model = 0.000582 <= 0.05`**（`measured_j = None`，`board_metered = false`）。
- **形狀 D（`DNULLMM1`）Gear-0 延遲、能量、無名不變性以及 `Zipf(0.85)` 攤銷：** 對 40,000 次行動式作業系統介面（POSIX）`mmap` 查詢針對凍結的 34 條記錄儲存（`sha256: d92a57b40de0b0ec...`，驗證前後位元組完全相同），平均探測延遲為 **`0.3246 µs`**（`324.6 ns`，`9,516.5` 條指令）和 **`1.771 µJ`**（`1,771.3 nJ` L3 `ri_energy_nj`）。按 `rce fmt nameless`（定理 T7）對槽位進行鍵控時，當本地變數進行 α 重新命名時，可實現 **`7 / 9`（`77.8%`）** 的零呼叫命中率。在經驗證的僅結晶化的 `Zipf(s = 0.85)` 遞迴流中，200 次到達的情況下，2-Gear `DNULLMM1` 將模型呼叫從 `200` 減少至 **`48`（`4.17×` 縮減）**，對應 `Opus 5.5`（`$6.81` 降至 `$2.63`；`5.41×` / `37` 次呼叫伴隨未命中去重），`Sonnet 5.5` 為 `56`（`3.57×`），`Grok 4.20` 為 `57`（`3.51×`），`GPT-OSS-120B` 為 `66`（`3.03×`），本地 `Qwen 3.6` 為 `94`（`2.13×` 呼叫，**`1.56×` 本地能量降低**：`16,457.9 J` 降至 `10,553.5 J`）。
- **關於 H15 的範圍披露：** 40 條歷史原始記錄中有兩條早於 `W-MUT-1` 空洞示例規則（`spec/examples/57_float_vectors.rce@b2b932da` 和 `programs/multi/washer.rce@2cc82de7`），佔接近 `34/40` 上限的一部分。擴散程式碼模型、進化表單搜尋以及硬體牆表計 `measured_j` 仍保持開放。

<div id="form-jepa-and-rung-f-result" class="anchor-alias" aria-hidden="true"></div>

**`FormJEPA-v1` 潛在 Form 修復提議器、三檔級聯與 151 項任務 `rce repair` 第 `f` 級晉升審計，實測 [B34]。** 預先註冊於資料集生成、權重初始化和第 `f` 級執行之前（`rce-jepa-form-jepa-v1-2026-11-22`，`sha256: 22682e6e936ec120...`；`rce-repair-rung-f-wave3-eval-2026-11-22`，`sha256: 04aff4b2b44cdbea...`），針對 `openIE-dev/rce` 提交 `1762fb4b`（Linux x86_64 二進位 `sha256: 5ef9931ff23a310f...`）。`FormJEPA-v1`（可訓練引數 `8,424,073` 個，含 EMA 目標緩衝區為 `13,917,577` 個；檢查點 `sha256: cbfbf2274175c737...`）以隨機初始化（`seed = 20261122`）開始訓練，所用資料為 `6,329` 個經檢查器驗證的缺陷對，覆蓋 `1,106` 個互不重疊的有效 Form 形狀。這些形狀取自 `1,387` 個唯一 Form 形狀，經四層路徑、slug、宣告名稱及 `458` 個摘要的 `rce fmt nameless` 排除後得到，與 151 項階梯任務或 40 項殘餘任務的重疊數為 `0`。該模型將一個 6 層 Pre-LN Transformer 上下文編碼器（`d = 256`，作用於商歸一化的 Form AST S 表示式詞元）與一個 EMA 目標編碼器（`τ = 0.996`）配對，並使用 3 層殘差 MLP 潛在預測器，訓練時採用 Smooth-L<sub>1</sub> 損失以及 VICReg 方差-協方差防坍縮正則化。訓練後，上下文有效秩由第 0 輪的 `32.90` 提升至 **`85.24`**，座標標準差由 `0.1038` 增至 `0.3830`，正例對的潛在 L<sub>2</sub> 能量由 `149.25` 降至 `10.57`，隨機對則為 `13.02`。此外，模型包含一個 2 層、以潛在變數為條件的型別化編輯解碼器，其候選按 `||z_hat_y - E_ema(y_cand)||_2^2` 重新排序。

- **離散合成、151 階梯和 40 殘差任務的準確率隨模型規模變化:** 在 `200` 個未見 `shape_hash` 的離散合成 Form 缺陷上，`FormJEPA-v1` 在 `k = 1` 時取得 **`156/200` (`78.0%`)**，在 `k = 16` 時取得 **`177/200` (`88.5%`)**。在 151 任務階梯（普通臂）上，單獨的 `FormJEPA-v1` 在 `k = 1` 時取得 `27/151`，在 `k = 16` 時取得 `57/151`，將組合確定性階梯（`111/151`）加上 `FormJEPA-v1 (k = 16)` 提升至 **`138/151` (`91.4%`)**，且未呼叫任何前沿函式。在 40 項開放殘差任務（H15）上，`FormJEPA-v1` 在 `k = 1` 時取得 **`22/40` (`55.0%`)**，在 `k = 16` 時取得 **`27/40` (`67.5%`)**（`25` 項恢復 + `2` 項行為相等 = `27/27` 行為相同，平均每任務 `5.33` 次 `rce check` 呼叫），匹配本地 `Qwen 3.6 35B-A3B`（`27/40`）在結構化語法、長度方法和能力修復（`24/25` `W-SYN-1`，`2/5` `W-LEN-1`，`1/1` `W-WORLD-1`）上的表現，同時關閉 `0/9` 多模組密碼學標準庫遷移（`W-NAME-1` / `W-TY-1` 涉及 `hpke`、`mls`、`pq`、`pqxdh`、`energy`），複合任務 `W-CAP-3,W-WORLD-1`，以及在 Gear-2 前沿提議仍然必需的空示例合成任務。

- **推理 `reported_j`、3-Gear 級聯以及誠實的 H5/H11 診斷:** 在 AMD Ryzen AI Max+ 395 Linux `powercap` RAPL 計數器（`measured_j = None`，`board_metered = false`，`derived_marginal_pkg_reported_j = None`，在 Falsifier 6 下 `33.38%` 共租包漂移）中，每個提議的 CPU 推理成本為 **`58.65 mJ`** RAPL 核心（`1.194 J` 整體封裝，`10.15 ms`）在 `k = 1` 時，以及 **`474.76 mJ`** RAPL 核心（`6.736 J` 整體封裝，`67.51 ms`）在 `k = 16` 時，分別比本地 35B 候選模型（`84.25 J`）低 `70.6×` 到 `1,436×`（`k = 1` 時 `12.5×` 到 `177.5×`，`k = 16` 時）。將 `FormJEPA-v1 (k = 16)` 作為 Gear 1 插入 `DNULLMM1` Gear 0 與 `Claude Opus 5.5` Gear 2 之間，可保持 `34/40` 單通路閉合，同時將 `Opus 5.5` 的呼叫次數從 `40` 降至 `13`（`$1.38` 到 `$0.81`），在 `200` 條 `Zipf(0.85)` 流中將 Gear-2 前沿呼叫從 `200`（無狀態）和 `48`（2-Gear）削減至 **`23` 次（`8.70×` 縮減；`152` Gear-0 命中，`25` Gear-1 接納，`7` Gear-2 接納）**；使用本地 `Qwen 3.6` 作為 Gear 2 時，`Zipf(0.85)` 35B 呼叫降至 `49`（`4.08×` 縮減），接納的到達次數從 `141/200` 增至 `154/200`。未校準的負 Latent L<sub>2</sub> 距離單獨即可在 `925` 條束候選上獲得 AUROC **`0.618`**（H5 結果不確定：高於 `0.60` 否定下限，低於 `0.85` 支援上限），並隨累計編輯距離 `0..4` 上升（`0.00, 0.99, 2.26, 3.27, 3.89`，隨後在 `d = 5` 為 `3.72`；`18/50 = 36.0% < 80%` 嚴格 5 步單調性在 H11 上），表明此處的修復準確率來源於將型別化編輯解碼器條件化於 `(z_x, z_hat_y)`，而非僅靠平滑的未校準潛在能量。

- **151 任務 `rce repair` 階梯 `f` 提升判決:** 在 `observe` 模式下執行 `rce repair`（`bound 2000`，針對每個任務的已知良好原始檔案和外部提議檔案）遍歷全部 151 階梯任務，並依據 2026 年 11 月 3 日註冊的 `rce repair` 標準（`sha256: abf7f131f240e3f9...`）評估 `rce repair criterion`，記錄 `116/151` 項精確閉合（由階梯 `a..e` 完成）以及 `35` 項未完成任務（`25` 項不可解析的 `W-SYN-1` 檔案因規則 RF-2 被跳過，`10` 項開放解析任務判定為缺失覆蓋為 `0`）。在合併外部提議（`FormJEPA-v1` + 已記錄的 H15 修復，共計 `91` 項提議）下，階梯 `f` 觀察到 **`3` 項接納任務**（`hpke`、`mls_key_schedule`、`energy`），**`3/3`（`100.0%`）** 透過 `W-MUT-1` 突變門，並且 **`0`** 與已知良好原始相沖突（`3/3` 已恢復）；由於 `3 / 119 = 2.5% > 2.0%`，`rce repair criterion` 返回 **`holds: false`**（`exit = 1`），保持階梯 `f` 處於 `observe` 模式。

![左：透過 Gear 0 DNULLMM1（40/40 預熱重放）、Gear 1 FormJEPA-v1 加 FormEBM-v2、以及 Gear 2 H15-Iterative 在確定性提交門後產生的三個齒輪殘差級聯，從精確梯級 `a` 到 `e`（共 200 次 Zipf(0.85) 到達）。右：測量得到的 FormEBM-v2 H5 ROC 曲線（AUROC 0.8922 對比 Siamese L2 0.7208）以及 H11 5 步編輯距離能量圖（嚴格單調性 93.0%，Spearman rho 0.9931）](/figures/rce-jepa/three-gear-and-ebm.svg)

*圖 10. 測量的三齒輪殘差級聯及 `FormEBM-v2` 潛在能量診斷，位於 `openIE-dev/rce` 提交 `1762fb4b` [B35]。左：確定性梯級 `a..e`（`111/151`），Gear 0 `DNULLMM1`（`40/40` 預熱零呼叫重放），Gear 1 `FormJEPA-v1` + `FormEBM-v2`，以及 Gear 2 `H15-Iterative` 由 `rce check` + `W-MUT-1` + `no_spec_deletion` 門控（`200/200` 在 `Zipf(0.85)` 上被接受，出現次數比 Gear-2 少 `16.67×`）。右：未見形狀 H5 ROC 曲線（`AUROC = 0.8922`）和未見鏈路 H11 5 步累計缺陷能量曲線（嚴格單調性 `93.0%`，IQR 陰影）。互動式瀏覽器：[/living/rce-jepa/](/living/rce-jepa/).*

<div id="form-ebm-and-h15-iterative-result" class="anchor-alias" aria-hidden="true"></div>

**對比式多步間隔能量評分器（FormEBM-v2，H5 與 H11）與 40/40 有界檢查器反饋殘差閉合（H15-Iterative + Gear-0 v2），測量結果 [B35]。** 兩項針對性評估均在語料生成、權重初始化和 API 執行之前預先註冊（rce-jepa-form-ebm-v2-2026-11-23，sha256: 128f17e69361ea89...；rce-jepa-h15-iterative-2026-11-23，sha256: a7774d3bd03ae450...），並基於 openIE-dev/rce 提交 1762fb4b（Linux x86_64 二進位檔案 sha256: 331464496009d98a...）進行。兩項評估分別檢驗：(A) 在完全相同且嚴格不相交的 1,387 個 Form 劃分上，以對比式加成對編輯深度間隔能量頭取代未經校準的座標距離，能否閉合 H5 與 H11；(B) 提供公開的 stdlib/lib 模組標頭檔案以及有界的確定性檢查器診斷資訊（max_turns = 5，完全不訪問 original），能否閉合單次 H15 遺留的六個殘餘任務。

- **`FormEBM-v2` 架構、分詞器修復，以及未見形狀的 H5 / H11 結果（`137` 個未見測試 Form 形狀，`0` 重疊）：** 兩個結構性原因解釋了 `FormJEPA-v1` 在 H5 上僅達到 `0.618` AUROC、在 H11 上僅達到 `36.0%` 嚴格 5 步單調性的原因。其一，其單檔案 S 表示式分詞器把活躍但未使用的繫結（`let x`，被 `W-UNUSED-1` 拒絕）與下劃線字首繫結（`let _x`，被接受）對映到同一個 `<ID:k>` 槽位，並且每當出現未繫結識別符號時都會移動後續 `<ID:j>` 的索引。其二，其座標式 Smooth-L<sub>1</sub> 損失不包含對比有效性或編輯深度間隔。`FormEBM-v2` 擁有 `5,851,649` 個可訓練引數，檢查點 `sha256: 2204a0b9cbd0d96c...`，在 AMD Ryzen AI Max+ 395 / Radeon 8060S APU 上訓練耗時 `857.2 s`，核心 RAPL 為 `5,375.0 J`，APU 封裝 RAPL 為 `40,602.4 J`。它引入了以參考為錨點的 `PairFormTokenizer`（`504` 個活躍令牌，區分下劃線字首繫結、新引入的識別符號槽位，以及模 32 的整數類別，並使用純句法的差異標籤且不呼叫檢查器）、一個 5 層共享孿生 Transformer、一個 1 層交叉注意力 RMS 差分模組，以及一個 softplus 能量頭。該能量頭僅在 `1,106` 個訓練 Form 上訓練，使用 `5,955` 個有效性間隔三元組（`m = 1.0`）和 `600` 條 5 步累積破壞鏈（`γ = 0.50(j − i)`）。VICReg 有效秩在 `z_ref` 上由 `26.48` 擴充套件到 `55.70`，在 `z_cand` 上由 `46.44` 擴充套件到 `74.72`。在 `137` 個未見的留出測試 Form 形狀上：
  - **H5（`N = 200` 個未見測試束，`3,064` 個候選）：** 標量能量達到 **AUROC `0.8922 >= 0.85`**（對比 `FormJEPA-v1` 的 `0.6180` 和未校準孿生 L<sub>2</sub> 的 `0.7208`）。在不對束內條目呼叫 `rce check` 的前提下（`k = 1`），前一位有效選擇率從未重排序時的 `22.5%`（`45/200`）和孿生 L<sub>2</sub> 的 `25.0%`（`50/200`）提升至可解束上的 **`84.05%`**（`137/163`；全部 `200` 個束的原始率為 `68.50%`）。同時，首個有效 Form 所需的平均 `rce check` 呼叫次數降低了 **`2.39×`**（每束 `3.577` 次降至 `1.497` 次）。十執行緒 CPU 打分每個候選的核心 RAPL 成本為 **`47.09 mJ`**（`6.30 ms`）；每個 16 項束的核心能耗為 `752.03 mJ`，封裝總能耗為 `11.88 J`。在 Falsifier 6 下，由於 `13.7%` 的空閒漂移，`derived_marginal_pkg_reported_j = None`。
  - **H11（`N = 100` 條未見的 5 步累積缺陷鏈）：** 嚴格 5 步單調性（`E_0 < E_1 < E_2 < E_3 < E_4 < E_5`）從 `FormJEPA-v1` 的 `36.0%` 和孿生 L<sub>2</sub> 的 `18.0%` 提升至 **`93.0%`（`93/100 >= 80%`）**。平均 Spearman 秩相關係數為 **`ρ = 0.9931`**（中位數 `1.0000`），在 `d = 0..5` 上的平均能量為 `[0.0007, 2.36, 5.16, 7.99, 12.21, 17.25]`，且沒有 `d = 5` 的迴繞。
  - **坦率的領域邊界：** 在無約束的 5 步隨機遊走（`N = 50`）上，允許對已損壞的行進行兩次覆寫而不增加新的 AST 缺陷，平均能量仍從 `0.0007` 攀升至 `7.07`（平均 `ρ = 0.8513`，中位數 `0.9429`），但逐步嚴格遞增的比例僅為 `38.0%`（非遞減比例為 `46.0%`）。對 OOD 的 `40` 個任務 git 歷史殘差的零樣本遷移，使任務內 `k = 1` 型別化編輯的透過數從 `FormJEPA-v1` 的 `22/40` 提升至 `25/40`（束容量為 `30/40`）。然而，跨任務合併 AUROC 反轉為 `0.2630`（在 `332` 個多提議者候選上為 `0.2585`），原因是單行編輯深度訓練會給大型有效多行標準庫遷移分配比 1 個令牌的句法編輯更高的原始能量。
- **`H15-Iterative` 有界檢查器反饋 + 公開 `stdlib/lib` 標頭檔案（`40 / 40` 已關閉，`0` 處矛盾，`40 / 40` Gear-0 重放）：** 為匯入的 `stdlib/lib` 模組（`crypto.cat`、`crypto.unhex`、`crypto.tohex`、`core.bytes`、`pq`）提供公開宣告簽名（`pub const`、`pub struct`、`pub kind`、`pub fn`，函式體已剝離，嚴格排除任務檔案本身），並在最多 `max_turns = 5` 的範圍內提供逐字的確定性 `rce check` 與 `W-MUT-1` 診斷（且不訪問 `original`），可將准入率從單次嘗試的 `34/40` 提升至 **`40/40`（`100.0%`）**。這一結果在 **`Claude Opus 5.5`** 上成立（第 1 輪 `38` 個，第 2 輪 `2` 個；共 `42` 次呼叫，`1.8104 美元`；`34` 個精確恢復加 `5` 個行為等價，即 `39` 個行為一致，**`0` 處矛盾**），在 **`Claude Sonnet 5.5`** 上亦然（第 1 輪 `38` 個，第 2 輪 `1` 個，第 3 輪 `1` 個；共 `43` 次呼叫，**`1.1122 美元`**；`35` 個精確恢復加 `4` 個行為等價，**`0` 處矛盾**）。在 **xAI Grok 4.20 Reasoning** 上為 **`39/40`（`97.5%`）**（第 1 輪 `35` 個，第 2 輪 `2` 個，第 3 輪 `2` 個；共 `50` 次呼叫，`4.0555 美元`，**`0` 處矛盾**）。此前未解決的四個密碼學遷移（`stdlib/lib/hpke.rce`、`stdlib/lib/mls.rce`、`stdlib/lib/pq.rce`、`programs/ecosystem/pqxdh.rce`）全部實現了**精確雜湊 `restored`**（在 `Opus 5.5` 和 `Sonnet 5.5` 上於第 1 輪完成，在 `Grok 4.20` 上於第 1 至 3 輪完成）。兩個歷史上存在 `W-MUT-1` 之前空洞示例問題的任務（`57_float_vectors.rce`、`washer.rce`）均在 `rce equiv fuel 2000` 下以 **`behaviour-equal`** 關閉（僅 `washer.rce` 在 `Grok 4.20` 上經過 5 輪後仍未關閉）。將全部 40 個已驗證修復固化為 `DNULLMM1` Gear-0 v2（`sha256: 80cf265038bcd5eb...`）後，重放可達 **`40/40`（`100.0%`）**，且**模型呼叫為 `0` 次**。在更新後的三檔 `Zipf(0.85)` 請求流（`M = 200` 個到達）中，系統准入了 **`200/200`（`100.0%`）** 的到達請求，其中包括 `163` 次 Gear-0 命中、`25` 次本地 Gear-1 准入，以及 `12` 個 Gear-2 片段，共消耗 `14` 輪 API 呼叫，費用為 `0.9822 美元`。與無狀態的 `200` 次呼叫相比，片段數減少了 **`16.67×`**。

<div id="form-ebm-v3-result" class="anchor-alias" aria-hidden="true"></div>

**跨度歸一化的雙頭分解評分器（`FormEBM-v3`，H5、H11 以及零樣本 OOD H15 跨跨度遷移），測量值 [B36]。** 在合成多跨度對生成、權重初始化和評估之前預先註冊（`rce-jepa-form-ebm-v3-2026-11-23`，`sha256: cb7ee1ac8dc5c594...`），針對 `openIE-dev/rce` 提交 `1762fb4b`（Linux x86_64 二進位檔案 `sha256: 386be0c26389550e...`），`FormEBM-v3`（`6,052,802` 個可訓練引數，純 `float32` ROCm `Radeon 8060S` 檢查點 `sha256: 71e642f1bb0b9c06...`；訓練耗時 `2,528.3 s`，核心 RAPL 能耗 `13,312.3 J`，APU 封裝 RAPL 能耗 `48,422.2 J`）測試是否將缺陷有效性與累積編輯深度在完全不相交的相同 `1,387` 形式拆分（`1,106` 訓練、`144` 驗證、`137` 未見測試形狀；與 151 階梯或 40 個 H15 任務 `0` 重疊，且評分期間 `0` 次 `rce check` 呼叫）上解耦，能夠解決 `FormEBM-v2` 的跨任務 OOD 編輯大小反轉（`0.2585`），同時不使 H5 或 H11 效能退化：

- **支援對齊的分詞與雙頭分解:** `PairFormTokenizerv3`（`max_seq_len = 384`，`560` 個活躍 token）用行移位不變的序列對齊取代原始行索引比較，將詞法繫結/匯入的新識別符號（`<BOUND_NEW_ID:0..31>`）與未繫結的自由符號（`<UNBOUND_NEW_ID:0..15>`）分離，並計算顯式歸一化的差分比例 `ρ_diff = Δ_tok / max(1, L_cand)`。在共享的 5 層 Siamese 編碼器和交叉差分塊上，跨度不變缺陷頭 `E_def(x, y, r) = softplus(g_def(feats_def))`（在束內加所有對跨任務批次 margin `m = 2.5`，並使用 L<sub>2</sub> 正錨，對 `4,983` 對包括 `219` 個 `k = 2..10` 多跨度有效重寫（嚴格來源於 `train_forms`）進行訓練）與累計腐敗深度頭 `E_depth(y_0, y_d) = softplus(g_depth(feats_depth))` 分離，透過 `E_total = E_def + 0.15 · E_depth / log2(2 + Δ_tok)` 組合（VICReg 有效秩 `42.79` 在 `z_ref` 上，`57.93` 在 `z_cand` 上，座標標準差 `0.3332 / 0.3113 >= 0.25`）。
- **強化未見形狀 H5 (`0.9437`) 與未見鏈路 H11 (`94.0%` / `92.0%`):** 在 `200` 條未見保留測試束（`3,064` 個候選）上，`FormEBM-v3` 將 **H5 AUROC 從 `0.8922`（`FormEBM-v2`）提升至 `0.9437 >= 0.85`**（單獨 `E_def` 為 `0.9386`，在 `FPR = 4.6%` 時達到 `TPR = 78.9%`），實現 **`83.44%`（`136/163`，`E_def`）和 `80.98%`（`132/163`，`E_total`）的可解 top-1 準確率**（均 `>= 80.0%`；`1.601` / `1.669` 次平均 `rce check` 呼叫 vs `3.577` 次未重新排序），並將 **H11 在 `100` 條未見腐敗鏈上嚴格的 5 步單調性提升至 `94.0%`（`E_depth`，Spearman `ρ = 0.9966`，中位數 `1.0000`）以及 `92.0%`（`E_total`，`ρ = 0.9846`，中位數 `1.0000`）**。十執行緒 CPU 在 `max_seq_len = 384` 時每個候選的核心 RAPL 能耗為 `232.45 mJ`（`32.55 ms`，比本地 35B 生成低 `362×`；`derived_marginal_pkg_reported_j = None` 在 `37.7%` 同租戶包漂移）。
- **零-shot OOD H15 反演已解決 (`0.2585 → 0.5278`)，以及跨模組候選:** 將零-shot 轉移至 `40` 任務 git 歷史殘差（`303` 個多提議者候選，涵蓋所有 `40/40` 封閉的多百行 `hpke`、`mls`、`pq` 與 `pqxdh` 遷移），`FormEBM-v3` 將跨任務 pooled AUROC 從 `0.2585`（`FormEBM-v2`）提升至 **`0.5278`**（提升 `+0.2693`，清除 falsifier F4 `> 0.50`；在 Δ_tok ≥ 10 的大跨度有效重寫上為 **`0.6018`**，相較於短 `0/1` token 無效候選），並在 `286` 項 typed-edit 池上從 `0.2630` → `0.4985`，同時在 `E_def` 下實現 **`27/40` 多提議者和 `24/40` typed-edit 任務內 `k = 1` 接受**（`E_total` 下為 `25/40` 與 `22/40`），將平均 typed-beam 檢查次數從 `5.55` 降至 `5.10`。在 `279` 行 `stdlib/lib/hpke.rce` 遷移（`Δ_tok = 146`）上，有效能降至 `E_total = 0.9645`（`E_def = 0.8826`），但在未見多模組密碼 API（`mls.rce`、`pq.rce`、`pqxdh.rce`）和 vacuous-example 義務（`washer.rce`）上，零-shot pooled 校準仍停留在約 `0.53`，因為單檔案語法未匯入 `stdlib/lib` 型別簽名或精確 `rce trace` 回滾，無法驗證跨模組呼叫合約。

<div id="falsifiers" class="anchor-alias" aria-hidden="true"></div>

### 對前提本身的證偽者 RJ-F1 至 RJ-F6

每個偽造者都是一種會削弱前提部分的觀測；其中若干以上述假設的形式給出（RJ-F3 對 H3，RJ-F4 對 H11，RJ-F6 對 H3 和 H10）。

| 編號 | 觀察結果 | 所否定的主張 |
| --- | --- | --- |
| RJ-F1 | 窮盡構造列表後，在五種目標語言中的任一種上，提升覆蓋率都停滯於 80% 以下 | 「可由 RCE 生成全部程式碼」的主張，以及面向 Form 的自主編碼的適用範圍 |
| RJ-F2 | 為 7 個參考應用編寫 σ(I) 所需的人時成本，高於手工編寫其 Form | 「閉合消除了規約成本」的主張（實際上只是轉移了規約成本） |
| RJ-F3 | 在同一門限下，H3 失敗而詞元分支透過 | Form 空間上的潛在提議；門限依然成立，JEPA 的一半不成立 |
| RJ-F4 | H11 失敗，且搜尋在束預算內未能到達被接受的 Form | Form 空間中的能量引導規劃（在未見過的累計 1..5 缺陷鏈上未被觸發：`FormEBM-v2` 達到 `93.0%`，`FormEBM-v3` 達到 `94.0%` 的 `E_depth` 與 `92.0%` 的 `E_total` 嚴格單調性，H5 AUROC 為 `0.9437`；跨模組簽名/軌跡的 OOD 能量校準超出 `0.5278` 的部分仍待解決） |
| RJ-F5 | 決策頭的校準從未超過基於形狀雜湊的頻率表 | 決策模型一支；相較於已提升處理器的統計資料，它並無增益 |
| RJ-F6 | 以執行軌跡訓練的 CWM 類詞元空間模型，在能量相同且以同一門限作為接受規則的條件下，能夠解決 H14 第 3 輪普通分支殘留的 40 個任務 | 在訓練/提議階段，Form 商（quotient）對提議者有增益的主張（注：對於 Gear-0 複用，`rce fmt nameless` 已可在 0 次呼叫下恢復 `7/9` 個 alpha 重新命名；與 H3/H10 的訓練型提議者對等性，有待訓練好的 JEPA 分支後方可評估） |

如果 H4 失效（每個接受的程式沒有焦耳優勢）或 H6 失效（表單無法表達參考應用），則整體論點被否定。任一單獨失效即足以否定。

<div id="what-will-be-delivered" class="anchor-alias" aria-hidden="true"></div>

### 將交付的成果

範圍，組織為平行工作流，在評估平臺匯合。每個交付物要麼生成表單，要麼生成提出表單的模型，或測量結果。

- **W1. 表單語料庫和資料集卡。** 表單與意圖陳述和檢查器判決配對，來源於手寫表單、參考應用表單和檢查器驗證的變體；卡片涵蓋來源、許可證、規模分佈、負例生成、已知缺口和汙染控制；H1 的規範序列化。
- **W2. 編碼器和預測器。** 意圖編碼器、EMA 表單目標編碼器、表示空間預測器以及能量頭 E(intent, P)，配備防崩塌措施、嵌入空間與標記空間損失消融實驗，及帶有測量訓練能量的模型卡。
- **W3. 檢查器約束解碼器。** 語法約束的候選表單按能量排序後提交給檢查器，生成 requires-change 診斷，每條診斷標明其規則，在固定的重試預算下反饋；檢查器是唯一的接受權威，且無繞過路徑至引擎。
- **W4. 意圖到表單基準。** 單元和複合任務，參考應用（遊戲引擎、文字編輯器、影片播放器、聊天應用、瀏覽器、終端）以及 RCEdb；每個任務包含意圖、參考表單、回放軌跡以及等價的源語言基線任務；使用留出劃分。
- **W5. 以焦耳計量的評估平臺。** 兩個分支在相同硬體和任務上執行；pass@1、pass@k、ρ、C<sub>check</sub>、J<sub>acc</sub>、K<sub>acc</sub>、每次接受的重試次數、能量排序 AUROC；無根計數器（`reported_j`）、空閒漂移 Falsifier 6 門控、原始日誌保留、不可用的雲計數器報告為 `not_available` 而非估計值。
- **W6. 研究文章。** 本案例擴充套件至 H1 到 H15 的結果，包括負面結果、圖表、表格和可復現性說明。
- **W7. 開放製品。** 公開：表單規範、參考檢查器及其發射器、基準任務和軌跡、平臺、資料集和模型卡，以及在許可證允許的情況下的權重。僅在所有復現所需材料均公開時才報告數字。
- **W8. 演示。** 將宣告的意圖對映到預測表單再到檢查器判決（包括顯示的 requires-change 判決），隨後回放並由參考檢查器以兩種語言輸出程式碼，螢幕上顯示焦耳讀數。

<div id="status" class="anchor-alias" aria-hidden="true"></div>

## 狀態

研究主題（開放），於 2026 年 11 月 23 日依據 `openIE-dev/rce` 提交 `f87d6af2`（2026 年 11 月 23 日；跨 `64` 個模組、由 `1,264` 條原始碼宣告生成的 `5,393` 個 Lean 4.36.0 定理常量，涵蓋定理 T1 至 T63，經 `lake check --paranoid` 的全部六個獨立證明檢查器驗證透過，`2,221/2,236` 項一致性測試透過且 `0` 項失敗，`837` 項 Rust 檢查器單元測試；實證基準測試針對 `1762fb4b` 註冊；互動式觀測臺見 [/living/rce-jepa/](/living/rce-jepa/)）更新。

第 0 階段的確定性基線已完成測量。H1 在手工編寫的程式總體上獲得支援：185 個程式的中位 rho 為 `9.34`（W1 第 1 版為 173 個程式，結果為 `9.31`）。H8 在六個目標上的 `10,500` 條種子事件流中獲得支援，`0` 次不一致（`rce/bench/determinism/`）。H7 的模糊測試分支在 `1,275` 個通過檢查器的變異體中發現 `0` 次不變式違反（`rce/bench/adversarial/`）。H14 在 `rce repair` 的三次註冊執行 [B30, B31, B32] 中獲得支援：在第 3 次執行的基礎方案中，共關閉 `111/151` 項任務（`73.5%`），且未進行任何模型呼叫；另有 `40` 項git歷史遺留任務仍未關閉。

2026 年 11 月 22 日至 23 日 [B33, B34, B35, B36]，基於 Apple M5 Max 與 AMD Ryzen AI Max+ 395 / Radeon 8060S 的 `reported_j` 憑據（`measured_j = None`，`board_metered = false`），H2 獲得支援：`C_check / E_model = 0.04904 J / 84.25 J = 0.000582 <= 0.05`，成本降低為 `1,718×`；62 個 Form 的完整檢查、執行與輸出套件耗能 `15.44 J`。訓練並評估了 **`FormJEPA-v1`**（`8.42M` 引數）：在 `200` 個未見過的合成缺陷中正確識別 `177` 個；在 H15 上，`k = 1` 時為 `22/40`，`k = 16` 時為 `27/40`，單次能耗為 `58.65-474.76 mJ`（RAPL 核心 `reported_j`）。對比式 **`FormEBM-v2`**（`5.85M` 引數）：H5 AUROC `0.8922 >= 0.85`，可解問題的 top-1 準確率為 `84.05%`；H11 在嚴格的 5 步單調性上達到 **`93.0% >= 80%`**，Spearman 相關係數為 `0.9931`，每個候選的核心 `reported_j` 為 `47.09 mJ`。經跨度歸一化並分解的 **`FormEBM-v3`**（`6.05M` 引數，使用完全相同且互不重疊的 `1,387` 個 Form 劃分）：H5 AUROC `0.9437 >= 0.85`，基於 `E_def` 的可解問題 top-1 準確率為 `83.44%`，基於 `E_total` 的為 `80.98%`；H11 在 `E_depth` 上的嚴格 5 步單調性為 **`94.0%`**（Spearman `0.9966`），在 `E_total` 上為 **`92.0%`**（Spearman `0.9846`）；零樣本 OOD 的 H15 多提議者彙總 AUROC 由 `0.2585` 提升至 **`0.5278`**，其中大跨度有效改寫與短跨度無效改寫之間為 `0.6018`，每個候選的核心 `reported_j` 為 `232.45 mJ`。在 **`H15-Iterative`** 中，於有界的 `<= 5` 輪檢查器反饋，並提供公共 `stdlib/lib` 簽名頭的條件下，**`Claude Opus 5.5`**（`1.81` 美元）與 **`Claude Sonnet 5.5`**（`1.11` 美元）關閉了 **`40/40`**（`100.0%`）項遺留開放任務，且 `0` 次矛盾（`xAI Grok 4.20 Reasoning` 為 `39/40`）。全部 `40/40` 項已固化為 **`DNULLMM1` Gear-0 v2**（`0` 次模型呼叫，探測耗時 `0.325 µs`，能耗 `1.77 µJ`）；在 `200/200` 個 `Zipf(0.85)` 的 3-Gear 流式准入中，Gear-2 的回放次數減少為 `16.67×` 分之一。對 151 項任務的 `rce repair` 第 `f` 級晉升進行了審計：`3/119 = 2.5% > 2.0%`，其中 `3/3` 透過 `W-MUT-1`，且 `0` 次矛盾，確認第 `f` 級仍處於觀察模式。

仍未完成的工作包括：完整的意圖到 Form 的合成（H3）；端到端焦耳級對等（H4）；超出 `0.5278` 的跨模組簽名與軌跡 OOD 能量校準，適用於多模組 git 歷史改寫；參考應用編碼（H6）；成本表預測（H9）；商數樣本效率（H10）；門控憑據決策頭校準（H12）；離散與連續長時程規劃的對比（H13）；擴散與進化式 H15 分支；以及外部硬體功率計量（`measured_j`）。

<div id="references" class="anchor-alias" aria-hidden="true"></div>

## 參考文獻

每個來源都有一個閱讀標籤。**Full:** 完整閱讀。**Partial:** 已檢索全文並搜尋引用段落，已在其上下文中核查，但未通讀整部作品。**Unavailable:** 未獲取。"PDF p." 給出連結副本中的頁碼；Sec. 給出章節。

- Assran et al. 2023. Self-Supervised Learning from Images with a Joint-Embedding Predictive Architecture. CVPR. [arXiv:2301.08243](https://arxiv.org/abs/2301.08243). Full.
- Assran et al. 2025. V-JEPA 2. [arXiv:2506.09985](https://arxiv.org/abs/2506.09985). Full.
- Backus et al. 1957. The FORTRAN Automatic Coding System. Western Joint Computer Conference. [Computer History Museum copy](https://archive.computerhistory.org/resources/text/Fortran/102663113.05.01.acc.pdf). Full.
- Bird 1986. An Introduction to the Theory of Lists. Oxford PRG-56. [PDF](https://www.cs.ox.ac.uk/files/3378/PRG56.pdf). Full.
- Brooks 1986. No Silver Bullet: Essence and Accident in Software Engineering. [PDF](https://worrydream.com/refs/Brooks_1986_-_No_Silver_Bullet.pdf) (page numbers refer to this copy). Full.
- Chen et al. 2021. Evaluating Large Language Models Trained on Code. [arXiv:2107.03374](https://arxiv.org/abs/2107.03374). Full.
- Dijkstra. EWD 472, Guarded commands, non-determinacy and formal derivation of programs. [Transcription](https://www.cs.utexas.edu/~EWD/transcriptions/EWD04xx/EWD472.html). Full.
- Dijkstra. EWD 667, On the foolishness of "natural language programming". [Transcription](https://www.cs.utexas.edu/~EWD/transcriptions/EWD06xx/EWD667.html). Full.
- Ellis et al. 2021. DreamCoder. PLDI. [arXiv:2006.08381](https://arxiv.org/abs/2006.08381); [version with supplement](https://www.cs.cornell.edu/~ellisk/documents/dreamcoder_with_supplement.pdf). Full (main text and supplement S1 to S4.8, PDF pp. 23-68, read in full).
- Hubert et al. 2025. Olympiad-level formal mathematical reasoning with reinforcement learning (AlphaProof). Nature. [Nature](https://www.nature.com/articles/s41586-025-09833-y). Full.
- Klein et al. 2009. seL4: Formal Verification of an OS Kernel. SOSP. [PDF](https://www.sigops.org/s/conferences/sosp/2009/papers/klein-sosp09.pdf). Full.
- Leroy 2009. Formal verification of a realistic compiler. CACM. [PDF](https://xavierleroy.org/publi/compcert-CACM.pdf). Full.
- Letouzey 2008. Extraction in Coq: an Overview. CiE. [PDF](https://www.irif.fr/~letouzey/download/letouzey_extr_cie08.pdf). Full.
- Li et al. 2022. Competition-Level Code Generation with AlphaCode. [arXiv:2203.07814](https://arxiv.org/abs/2203.07814). Full.
- Luccioni, Jernite, Strubell 2024. Power Hungry Processing. FAccT. [arXiv:2311.16863](https://arxiv.org/abs/2311.16863). Full.
- OMG 2003. MDA Guide Version 1.0. [PDF](https://www.omg.org/mda/mda_files/MDA_Guide_Version1-0.pdf). Full.
- Ouyang et al. 2023. An Empirical Study of the Non-determinism of ChatGPT in Code Generation (v1 title: LLM is Like a Box of Chocolates). [arXiv:2308.02828](https://arxiv.org/abs/2308.02828). Full.
- Samsi et al. 2023. From Words to Watts. IEEE HPEC. [arXiv:2310.03003](https://arxiv.org/abs/2310.03003). Full.
- Sun et al. 2024. Clover: Closed-Loop Verifiable Code Generation. [arXiv:2310.17807](https://arxiv.org/abs/2310.17807). Full.
- Yang et al. 2011. Finding and Understanding Bugs in C Compilers (Csmith). PLDI. [PDF](https://users.cs.utah.edu/~regehr/papers/pldi11-preprint.pdf). Full.
- Yang et al. 2024. AutoVerus. [arXiv:2409.13082](https://arxiv.org/abs/2409.13082). Full.
- LeCun 2022. A Path Towards Autonomous Machine Intelligence, version 0.9.2. [OpenReview](https://openreview.net/forum?id=BZ5a1r-kVsf). Full.
- Simon 1963. Experiments with a Heuristic Compiler. Journal of the ACM 10(4), 493-506. [DOI 10.1145/321186.321192](https://doi.org/10.1145/321186.321192). Full.
- Manna and Waldinger 1980. A Deductive Approach to Program Synthesis. ACM TOPLAS 2(1), 90-121. [DOI 10.1145/357084.357090](https://doi.org/10.1145/357084.357090). Full.
- van de Riet 1993. An overview and appraisal of the Fifth Generation Computer System project. Future Generation Computer Systems 9, 83-103. [DOI 10.1016/0167-739X(93)90002-7](https://doi.org/10.1016/0167-739X(93)90002-7). Full.
- Kemerer 1992. How the Learning Curve Affects CASE Tool Adoption. IEEE Software 9(3), 23-28. [DOI 10.1109/52.136161](https://doi.org/10.1109/52.136161). Full.
- Hutchinson, Whittle, Rouncefield and Kristoffersen 2011. Empirical Assessment of MDE in Industry. ICSE, 471-480. [DOI 10.1145/1985793.1985858](https://doi.org/10.1145/1985793.1985858). Full.
- Petre 2013. UML in practice. ICSE. [DOI 10.1109/ICSE.2013.6606618](https://doi.org/10.1109/ICSE.2013.6606618); [author copy, Open Research Online](https://oro.open.ac.uk/35805/) (page numbers refer to this copy). Full.
- Simon 1963. Experiments with a Heuristic Compiler. RAND RM-3588-PR. [Internet Archive](https://archive.org/details/bitsavers_randiplRM3mpilerMay63_4935437); a memorandum related to but distinct from the JACM article. Full (prose pp. iii-63; program listings in Appendices A and B scanned).
- Manna and Waldinger 1978. A Deductive Approach to Program Synthesis. Stanford STAN-CS-78-690. [Report version](http://i.stanford.edu/TR/CS-TR-78-690.html), which predates the TOPLAS article. Full.
- Huang, LeCun and Balestriero 2025. LLM-JEPA. [arXiv:2509.14252](https://arxiv.org/abs/2509.14252). Partial (abstract, repository README and run script).
- Wei et al. 2025. SWE-RL. [arXiv:2502.18449](https://arxiv.org/abs/2502.18449). Partial (abstract and method summary).
- Yang et al. 2025. SWE-smith. [arXiv:2504.21798](https://arxiv.org/abs/2504.21798). Partial (abstract and repository README).
- Shansan Gong, Ruixiang Zhang, Huangjie Zheng, Jiatao Gu, Navdeep Jaitly, Lingpeng Kong and Yizhe Zhang 2025. DiffuCoder. [arXiv:2506.20639](https://arxiv.org/abs/2506.20639). Partial (abstract). Author list from arXiv metadata, not a PDF title page.
- Inception Labs 2025. Mercury. [arXiv:2506.17298](https://arxiv.org/abs/2506.17298). Partial (abstract).
- Wang, Pradel and Liu 2025. Are "Solved Issues" in SWE-bench Really Solved Correctly? [arXiv:2503.15223](https://arxiv.org/abs/2503.15223). ICSE (International Conference on Software Engineering) 2026. Partial (findings summary).
- Becker, Rush, Barnes and Rein 2025. Measuring the Impact of Early-2025 AI on Experienced Open-Source Developer Productivity. [arXiv:2507.09089](https://arxiv.org/abs/2507.09089). Partial (summary, and the abstract via arXiv metadata). Author list from arXiv metadata, not a PDF title page.
- Niels Mündler, Jingxuan He, Hao Wang, Koushik Sen, Dawn Song and Martin Vechev 2025. Type-Constrained Code Generation with Language Models. [arXiv:2504.09246](https://arxiv.org/abs/2504.09246). Partial (headline result). Affiliation: the Swiss Federal Institute of Technology Zurich and the University of California, Berkeley, from the author list, not a PDF title page.
- Grand et al. 2023. LILO. [arXiv:2310.19791](https://arxiv.org/abs/2310.19791). Partial (abstract).
- Higher Order Company. HVM2. [PDF](https://raw.githubusercontent.com/HigherOrderCO/HVM/main/paper/HVM2.pdf). Partial (summary). The model is cited. Figures from that paper are not used.
- DeepSeek 2025. DeepSeek-Prover-V2. [arXiv:2504.21801](https://arxiv.org/abs/2504.21801). Partial (arXiv metadata and abstract).
- Moonshot and Numina 2025. Kimina-Prover Preview. [arXiv:2504.11354](https://arxiv.org/abs/2504.11354). Partial (abstract).
- Princeton 2025. Goedel-Prover. [arXiv:2502.07640](https://arxiv.org/abs/2502.07640). Partial (abstract).
- Scale AI. SWE-Bench Pro public leaderboard, page text fetched 6 November 2026. [scale.com/leaderboard/swe_bench_pro_public](https://scale.com/leaderboard/swe_bench_pro_public). Full (page text). The page prints no update date.
- ByteDance Seed 2025. Multi-SWE-bench. [arXiv:2504.02605](https://arxiv.org/abs/2504.02605). Partial (abstract). No November 2026 leaderboard figure was retrieved, and none is stated.
- Meta FAIR 2024. Large Concept Models. [arXiv:2412.08821](https://arxiv.org/abs/2412.08821). Partial (abstract).
- Chollet, Knoop, Kamradt and Landers 2024. ARC Prize 2024 Technical Report. [arXiv:2412.04604](https://arxiv.org/abs/2412.04604). Partial (abstract).
- Akyurek et al. 2024. Test-time training on ARC. [arXiv:2411.07279](https://arxiv.org/abs/2411.07279). Partial (abstract).
- ARC Prize 2025 results page. [arcprize.org/competitions/2025/](https://arcprize.org/competitions/2025/). Full (page).
- Lean FRO (Focused Research Organization). Year 1 roadmap, August 2023 to July 2024. [lean-fro.org/about/roadmap/](https://lean-fro.org/about/roadmap/). Partial (deliverables list). Later-year roadmaps are not used.
- Conal Elliott 2009, revised 2016. Denotational design with type class morphisms. [conal.net/papers/type-class-morphisms/](https://conal.net/papers/type-class-morphisms/). Partial (abstract page).
- Radul and Sussman 2009. The Art of the Propagator. MIT-CSAIL-TR-2009-002. [dspace.mit.edu/handle/1721.1/44215](https://dspace.mit.edu/handle/1721.1/44215). Partial (abstract).

<div id="ecosystem-update-8efcd0b0" class="anchor-alias" aria-hidden="true"></div>

## 生態系統同步更新（2026年11月29日，提交 `8efcd0b0`）

在 `openIE-dev/rce` 提交 `8efcd0b0`（2026年11月29日）中，姊妹研究 [`FormJEPA`](/papers/rce-form-jepa/) 將潛在提議器推進至 4 節點聯邦平均（結合方差-不變性-協方差正則化與指數移動平均目標網路 `tau = 0.96`），維持 `23.99 / 24` 的有效潛在秩（`96 / 96` 留出任務准入，`0` 錯誤提交），透過 `RepoFormJepa` 編碼 `35 / 35` 個跨 Rust、Python 與 C 的多函式呼叫圖模組且重新命名漂移為 `0.0`，將程序內 Gear 0 標準庫覆蓋提升至 `1,208 / 1,280`（`94.4%`），並在 `500 Hz` `MuJoCo 4.0.1` 閉環接觸控制中驗證了 `4 / 4` 組安全回合（`<= 0.48 mm`，`6.90 N <= 140 N`；`measured_j = None`）。
