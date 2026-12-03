---
title: "被許諾的萬億美元 AI 程式設計市場"
deck: "誰預測了萬億美元的人工智慧程式設計市場，每項預測統計了什麼，以及每項預測對能量、令牌和複用作了什麼假設。"
lang: "zh-Hant"
source: "ai-coding-market"
complete: true
---

<div id="the-one-path-error-the-economics-of-autonomous-coding" class="anchor-alias" aria-hidden="true"></div>

*版本 1.1，2026 年 10 月 11 日。資料與程式碼：[research.openie.dev/data/](/data/#economics)。LaTeX PDF：[/pdfs/latex/ai-coding-market.pdf](/pdfs/latex/ai-coding-market.pdf)（[原始檔](/pdfs/latex/ai-coding-market.tex)）。*


<div id="abstract" class="anchor-alias" aria-hidden="true"></div>

## 摘要

預測稱 AI 程式設計每年將價值數萬億美元。本文列出是誰這麼說的，按每個數字實際是什麼為其貼上標籤，並指出這些預測所共有的假設。

**用平常話說**

1. 關於 AI 程式設計的大數字大多是對未來的猜測，而不是已經賺到的錢的計數。
2. 它們幾乎全都假設：每一段新程式碼都需要一個大型 AI 模型，並永遠按詞付費。
3. 如果能把可用的程式碼儲存並複用，重複任務的成本就會降向執行它所耗電力的成本，那些預測就會偏高。

<div id="1-projections-and-measurements-are-different-objects" class="anchor-alias" aria-hidden="true"></div>

## 1. 預測與測量是不同的物件

下文每個數字都帶有以下五種標籤之一。

| 標籤 | 含義 |
|---|---|
| **預測** | 基於明確假設的預測或價值估計 |
| **公司自報** | 公司關於自身給出的數字，例如年化執行率收入（最近一個月乘以十二）或融資估值 |
| **調查估計** | 來自買方調查的市場規模數字 |
| **備案** | 監管備案檔案中的數字 |
| **測量** | 來自一次保留了產物的執行的計數或能量讀數。能量讀數帶有以下三種標籤之一：`est_j` 表示分析估計，`reported_j` 表示作業系統或片上計數器，`measured_j` 表示外接功率計 |

只有最後一行是關於正確結果成本的證據。其餘各行是關於市場預期的證據。

<div id="2-who-projects-what" class="anchor-alias" aria-hidden="true"></div>

## 2. 誰預測了什麼

<div id="21-developer-value-the-trillion" class="anchor-alias" aria-hidden="true"></div>

### 2.1 開發者價值：那一萬億

| 論斷 | 數字 | 標籤 | 來源 |
|---|---|---|---|
| 全球軟體開發者 | 約 3,000 萬（各估計為 2,700 萬至 4,700 萬） | 預測輸入 | Appenzeller 與 Li [1] |
| 每位開發者每年的價值 | 100,000 美元（假設） | 預測輸入 | [1] |
| 年度經濟貢獻 | 約 3 萬億美元 | 預測 | [1] |
| GitHub 上的開發者 | 1.8 億以上；當年合併 5.187 億個拉取請求 | 公司自報 | GitHub Octoverse 2025 [17] |
| 生成式 AI 在 63 個用例中的價值 | 每年 2.6 萬億至 4.4 萬億美元；軟體工程生產率為當前該職能年度支出的 20% 至 45% | 預測 | McKinsey [15] |
| 生成式 AI 對全球 GDP 的影響 | 十年期內 7% | 預測 | Goldman Sachs [16] |
| 簡單助手帶來的生產率提升 | 約 20% | 基於訪談的估計 | [1] |
| 同類最佳部署帶來的生產率提升 | "至少翻倍" | "基於軼事證據"的估計 | [1] |

開發者人數是軟數字：3,000 萬是對專業人員的估計，而僅 GitHub 一家就統計了六倍於此的、在其上構建的賬戶 [17]。每位開發者的價值和生產率倍數同樣是軟數字（第 2.7 節）。McKinsey 2023 年的估計是這個市場最初的那一萬億，它是跨所有職能的價值估計 [15]。同一篇風險投資文章說，AI 程式設計生態系統能夠"支撐數十家十億美元公司，甚至一家萬億美元巨頭" [1]。這句話就是那一萬億。它是價值估計，不是收入預測。

<div id="22-tool-revenue-and-enterprise-spend" class="anchor-alias" aria-hidden="true"></div>

### 2.2 工具收入與企業支出

| 論斷 | 數字 | 標籤 | 來源 |
|---|---|---|---|
| 2025 年企業在 AI 程式設計工具上的支出 | 40 億美元，佔部門級 AI 支出的 55% | 調查估計 | Menlo Ventures [2] |
| 2025 年企業生成式 AI 支出 | 370 億美元 | 調查估計 | [2] |
| 2026 年 AI 程式碼工具市場 | 93.5 億美元，到 2031 年達 299.6 億美元 | 預測 | Mordor Intelligence [3] |

市場今天報告的收入以十億計。那一萬億是市場希望攫取的價值。

<div id="23-company-revenue-and-valuations" class="anchor-alias" aria-hidden="true"></div>

### 2.3 公司收入與估值

| 公司論斷 | 數字 | 日期 | 標籤 | 來源 |
|---|---|---|---|---|
| Cursor 年化收入 | 超過 10 億美元 | 2025 年 11 月 13 日 | 公司自報 | Cursor [5] |
| Cursor Pro 重新定價 | 從請求次數上限改為"每月 20 美元、按 API 定價計的前沿模型用量"，併為此變更退款 | 2025 年 6 月至 7 月 | 公司自報 | Cursor [18] |
| Cursor D 輪 | 23 億美元，投後估值 293 億美元 | 2025 年 11 月 13 日 | 公司自報 | [5] |
| Anthropic 執行率收入 | 140 億美元 | 2026 年 2 月 12 日 | 公司自報 | Anthropic [6] |
| Claude Code 執行率收入 | 超過 25 億美元 | 2026 年 2 月 12 日 | 公司自報 | [6] |
| Anthropic G 輪 | 300 億美元，投後估值 3,800 億美元 | 2026 年 2 月 12 日 | 公司自報 | [6] |

Anthropic 表示，該輪融資用於"基礎設施擴張" [6]。收入、估值與算力是同一個賭注。

圖 1 把第 2.1 至 2.3 節和第 2.6 節的美元數字放在同一條軸上，並以各來源所帶的標籤標註。

![本文各表中美元數字的對數座標點圖。預測：開發者貢獻約 3 萬億美元，生成式 AI 價值 2.6 萬億至 4.4 萬億，全球 AI 支出 1.5 萬億，AI 程式碼工具市場 2026 年 93.5 億、2031 年 299.6 億。估計：資本支出超過 4,000 億。調查估計：企業生成式 AI 支出 370 億，AI 程式設計工具支出 40 億。公司報告：Claude Code 年化收入超過 25 億，Cursor 超過 10 億。](/figures/ai-coding-market/spend-by-label.svg)

*圖 1. 按標籤劃分的美元數字。資料圖，對數座標。來源：Appenzeller 與 Li [1]、Menlo Ventures [2]、Mordor Intelligence [3]、Cursor [5]、Anthropic [6]、IEA [10]、McKinsey [15]、Gartner [24]。另提供 [PNG 副本](/figures/ai-coding-market/spend-by-label.png)。*

<div id="24-inference-tokens-and-unit-economics" class="anchor-alias" aria-hidden="true"></div>

### 2.4 推理、詞元與單位經濟

| 論斷 | 數字 | 標籤 | 來源 |
|---|---|---|---|
| Google 每月處理的詞元 | 9.7 萬億（2024），約 480 萬億（2025），超過 3.2 千萬億（2026 年 5 月） | 公司自報 | Pichai [8] |
| Google 內部 AI 開發者工具 | 2026 年 3 月每天 5,000 億詞元，5 月每天超過 3 萬億 | 公司自報 | [8] |
| 按標價計一次智慧體程式設計查詢的成本 | 2.25 美元：100,000 詞元上下文按每百萬詞元 15 美元計為 1.50 美元，10,000 輸出詞元按每百萬詞元 75 美元計為 0.75 美元 | 示例 | Appenzeller 與 Li [1] |
| 同上，每小時 3 次、每天 7 小時、每年 200 天 | 每位開發者每年 9,450 美元（4,200 次 × 2.25 美元），約 10,000 美元 | 示例 | [1] |
| 智慧體程式設計相對於程式碼推理和程式碼對話的詞元用量 | 約多 1,000 倍；同一任務的不同執行相差可達 30 倍；更高的詞元用量"並不轉化為更高的準確率" | 測量（八個模型，SWE-bench Verified） | Bai、Huang 與 Wang [9] |
| 截至 2025 年 9 月 30 日的季度，Microsoft 對 OpenAI 投資的淨虧損 | 稅前 41 億美元，為其權益法份額，計入其他費用；淨利潤減少 31 億美元（每股攤薄 0.41 美元） | 備案與公司自報 | Microsoft Form 10-Q [7]；Microsoft FY26 Q1 performance [19] |

來源中有兩句話直白地說出了這種經濟學。Pichai："許多公司已經把全年的詞元預算用光了，而現在才五月" [8]。Appenzeller 與 Li："幾十年來，軟體開發成本幾乎完全是人力成本，但現在 LLM 增加了相當大的運營支出部分" [1]。

圖 2 畫出詞元序列。

![Google 每月處理詞元數的對數座標折線圖：2024 年 9.7 萬億，2025 年約 480 萬億，2026 年 5 月超過 3.2 千萬億，均為公司報告。](/figures/ai-coding-market/tokens.svg)

*圖 2. Google 每月處理的詞元。資料圖，公司報告，對數座標。來源：Pichai [8]；關於詞元用量的說明來自 Bai、Huang 與 Wang [9]。另提供 [PNG 副本](/figures/ai-coding-market/tokens.png)。*

<div id="25-price-per-token" class="anchor-alias" aria-hidden="true"></div>

### 2.5 每詞元價格

| 論斷 | 數字 | 標籤 | 來源 |
|---|---|---|---|
| 固定水平 AI 效能的成本 | 自 2023 年以來每季度下降約 47%，約每年 13 倍 | 測量的價格序列（五個基準） | Epoch AI [4] |
| 達到固定基準分數的價格 | 每年下降 9 至 900 倍，取決於里程碑；下降最快的是最近的，也最不確定能否持續 | 測量的價格序列（對數線性擬合） | Epoch AI [34] |
| 同等效能下的推理成本 | 約每年下降 10 倍：從 2021 年的每百萬詞元 60 美元降至 0.06 美元 | 估計 | Appenzeller, a16z [20] |
| DeepSeek API 降價，2025 年 9 月 29 日 | 開發者成本"降低 50% 以上" | 公司自報 | DeepSeek [21] |

[4] 的每年 13 倍只是一個寬區間中的一點 [34]。下降由競爭和開放權重驅動，正如 DeepSeek 的降價所示 [21]。它不需要任何能量核算。這是第 5 節的第一種下降。複用加上另一種下降：每個任務的呼叫次數。

圖 3 畫出兩條價格序列。

![固定能力下每百萬詞元價格的對數座標圖。a16z 的一項估計從 2021 年的 60 美元降到 2024 年的 0.06 美元，約每年十倍。一條虛線表示 Epoch AI 自 2023 年以來約每年十三倍的斜率，以 2023 年的十美元為指數起點。](/figures/ai-coding-market/price-trend.svg)

*圖 3. 固定能力水平的價格。資料圖，對數座標：a16z 的端點按原文所印 [20]；Epoch AI 線是自 2023 年以來約每年 13 倍的所述速率 [4]，以任意起點為指數，只用於顯示斜率。按里程碑的區間來自 Epoch AI [34]。另提供 [PNG 副本](/figures/ai-coding-market/price-trend.png)。*

<div id="26-energy-and-capital" class="anchor-alias" aria-hidden="true"></div>

### 2.6 能源與資本

| 論斷 | 數字 | 標籤 | 來源 |
|---|---|---|---|
| 2024 年資料中心用電 | 約 415 TWh，約佔全球用電的 1.5% | 估計 | IEA, *Energy and AI* [11] |
| 2030 年資料中心用電 | 約 945 TWh，基準情景 | 預測 | [11] |
| 資料中心用電，2025 年至 2030 年 | 485 TWh 至 950 TWh，約佔全球需求的 3% | 估計與預測 | IEA, *Key Questions on Energy and AI* [10] |
| 最大科技公司的資本支出 | 2025 年超過 4,000 億美元，預計 2026 年再增長 75% | 報告與預測 | [10] |
| Alphabet 資本支出 | 2022 年 310 億美元；預計 2026 年約 1,800 億至 1,900 億美元 | 公司自報與指引 | Pichai [8] |
| 每任務能耗 | 每年至少下降一個數量級；推理與智慧體任務"每次查詢所用能量是簡單文字生成的數百或數千倍" | 估計 | [10] |
| 向生產環境助手發出的一次中位文字提示 | 0.24 Wh | 運營方測量 | Elsworth et al. [12] |
| Stargate | 四年 5,000 億美元，用於一家實驗室的 AI 基礎設施，其中 1,000 億美元立即部署 | 公司公告 | OpenAI [22] |
| 2025 年全球 AI 支出 | 約 1.5 萬億美元 | 預測 | Gartner [24] |
| 資本支出必須賺回的收入 | "AI's \$600B Question" | 分析 | Sequoia Capital [23] |

必須償付的租金是硬體租金。這種規模的資本支出與承諾，要靠定價高於其能量成本的使用來回收。在能靠複用收束的任務上，這一基礎更小。

<div id="27-productivity-evidence" class="anchor-alias" aria-hidden="true"></div>

### 2.7 生產率證據

| 研究 | n | 設計 | 效應 | 來源 |
|---|---|---|---|---|
| a16z 文章 | 訪談 | 估計 | 簡單助手約 20%；同類最佳"至少翻倍" | [1] |
| GitHub Copilot，HTTP 伺服器任務 | 招募的開發者 | 對照實驗 | 在一個玩具任務上快 55.8% | Peng et al. [27] |
| Google 企業試驗 | 96 名工程師 | 隨機對照試驗 | 任務用時減少約 21% | Paradis et al. [28] |
| METR，2025 年初 | 16 名資深開源開發者，246 個任務 | 隨機對照試驗 | 使用 AI 時慢 19% | Becker et al. [25] |
| METR，2026 年更新 | 新佇列 | 隨機對照試驗 | 作者稱新資料是"不可靠的訊號" | METR [26] |

測得的效應從慢 19% 到在一個玩具任務上快 56% 不等。價值估計的兩個因子，即開發者人數和生產率倍數，都是軟數字。這削弱了那一萬億。這也意味著，更便宜的程式設計所釋放的任何價值都不是一個已知數字。

<div id="3-what-the-projections-assume" class="anchor-alias" aria-hidden="true"></div>

## 3. 預測假設了什麼

合起來看，這些預測建立在四個假設之上。每一個都是關於設計空間中某一個方向的陳述，而不是關於軟體價值的陳述。

1. **一個方向：生成。** 每個變更都由模型寫出。價值估計按模型縮放生產率，成本示例為每一次查詢定價 [1]。
2. **高能耗與高算力。** 詞元量、資料中心用電與資本支出被預測為同步增長 [8, 10, 11]。每次查詢的能耗在下降，而每個任務的詞元增長得更快 [9, 10]。
3. **按詞元收租。** 收入按詞元計費，或按成本即為詞元的席位計費。一位開發者的年度詞元成本被預測為與一份薪水同一量級 [1]。
4. **AI 永遠在迴路中。** 第 10,000 個任務的成本與第 1 個任務相同，因為模型在第 1 個任務上學到的任何東西，在第 10,000 個任務上都無法脫離模型執行。

陳述那一萬億的文章也陳述了它的極限："雖然替代定價在早期市場中有效，但商品的成本最終會收斂到其邊際成本，定價也是如此" [1]。本文同意這一點，並追問一個正確程式設計任務的邊際成本是多少。

<div id="4-what-a-correct-task-costs" class="anchor-alias" aria-hidden="true"></div>

## 4. 正確任務的成本是多少

為一項程式設計任務定義：$C \in \{0, 1\}$ 為其驗收檢查的結果（測試透過、證明核對透過，或輸出與參考一致），$J$ 為達到 $C = 1$ 所用的能量（焦耳），$c_J$ 為能量價格（美元每焦耳），$c_{\text{check}}$ 為執行該檢查的成本（美元）。買方為 $C = 1$ 付費，而不是為詞元付費。

**能量界定邊際成本。** 一次執行的邊際成本至少為 $c_J J$，因為電力必須購買。在競爭下，價格趨向邊際成本 [1, 14]。

**大量程式碼被複用。** Gurevich 證明，每一個順序演算法都被一個順序抽象狀態機所刻畫：一組狀態與一條轉移規則 [35]。Lopes 及其同事測得，GitHub 上約 70% 的程式碼是先前建立檔案的克隆 [36]。凡是已有通過檢查的解，任務就可以透過檢索並檢查它來收束，而不必再次生成。

**命題 E0（被覆蓋任務的價格）。** 當一個已儲存的解透過其檢查時，稱該任務被覆蓋。令 $J_{\text{floor}}$ 為檢索、應用並檢查該解所需的能量。在結果透過同一檢查的賣方之間的競爭下，被覆蓋任務的價格趨向

$$p_{\text{covered}} \to c_J \, J_{\text{floor}} + c_{\text{check}}.$$

生成只在未被覆蓋的任務上才需要。對於覆蓋比例為 $f \in [0, 1]$、未被覆蓋任務上平均生成成本為 $p_{\text{gen}}$ 的任務流，每個任務的期望價格為 $\bar p = f \, p_{\text{covered}} + (1 - f) \, p_{\text{gen}}$。比例 $f$ 尚未被測量（命題 E4）。

<div id="5-where-the-projections-are-fragile" class="anchor-alias" aria-hidden="true"></div>

## 5. 預測在何處脆弱

**按詞元定價。** 靠複用收束的任務不需要詞元，因此按詞元計價的收入線在其上賺不到任何東西。一個任務流上的詞元總收入隨 $1 - f$ 縮放。

**每個迴路中的模型。** 若一次找到的解被儲存並檢查，則同一形狀的後續任務不再需要模型，因此每個任務的模型呼叫次數隨 $f$ 增大而下降。它們在真實工作中是否如此，由命題 E3 測量。

**每任務能耗。** 向生產環境助手發出的一次中位文字提示，由其運營方測得為 0.24 Wh，即 864 J [12]，而 IEA 把推理與智慧體查詢的能耗定為簡單查詢的數百或數千倍 [10]。尚無公開測量在同一批任務上比較生成與檢索，因此此處不陳述任何比值。

**兩種下降相乘。** 把每個任務的成本寫成 $p = n \cdot q$，其中 $n$ 為每個任務的模型呼叫次數，$q$ 為每次呼叫的美元數。固定效能下每次呼叫的價格每年下降 9 至 900 倍，取決於任務 [4, 34]。複用降低 $n$。外推詞元量的預測只建模了 $q$。

**捆綁。** 邊際成本接近零、且與人們已有的工具互補的商品，往往會捆綁進該工具，其單獨價格隨之消失 [13, 14]。Nalebuff 表明捆綁可以阻止進入 [32]，Adams 與 Yellen 表明它可以進行價格歧視 [33]；Spolsky 描述了把互補品商品化的策略 [31]。定價變化可見：GitHub 自 2026 年 6 月 1 日起把 Copilot 的個人計劃改為按用量計費 [30]，Cursor 在 2025 年把 Pro 從請求次數上限改為透傳 API 定價 [18]。

**什麼仍然成立。** 第 2.1 節的價值估計可以成立。脆弱的是如下假設：該價值以對生成的收費來收取，因為那種收費只適用於比例 $1 - f$。

<div id="6-demand" class="anchor-alias" aria-hidden="true"></div>

## 6. 需求

更便宜的任務可以提高總需求。那篇風險投資文章預期如此："we believe Jevon's Paradox in this case holds" [1]。應把兩種效應分開。一旦 $C = 1$，對某一任務的需求就停止。總使用量仍可增長，因為更便宜的工作會開啟新任務。已發表的彈性很小。在 Anthropic API 樣本的各任務之間，成本每上升 1% 與使用頻率下降 0.29% 相關，彈性為 $\varepsilon \approx -0.29$ [29]。這是跨任務的截面，而不是隨時間的價格變化。當 $|\varepsilon| < 1$ 時，固定任務集上的價格下降會降低收入，因為收入 $R = pQ$ 的變化為 $dR/R = (1 + \varepsilon)\, dp/p$。

<div id="7-propositions-and-protocols" class="anchor-alias" aria-hidden="true"></div>

## 7. 命題與協議

**命題 E1（成本曲線相交）。** 對於一個程式碼庫中的任務流，儲存並複用已檢查之解的方法，其每個已解決任務的累積成本，在有限個任務之後會落到每次變更都生成的方法之下。*協議：* 在外接功率計下對同一問題流執行兩種方法。按任務序號報告 `measured_j` 與每個已解決任務的美元數，以及相交序號。

**命題 E2（價格追隨地板）。** 凡能靠檢索與規則收束的程式設計能力，其標價趨向 $c_J J_{\text{floor}} + c_{\text{check}}$。*協議：* 跟蹤此類能力檔的標價，相對其隨時間測得的執行能量。

**命題 E3（成本中的詞元份額）。** 在複用增長的程式碼庫中，作為詞元支付的任務成本份額會下降。*協議：* 按輪次記錄每個已收束任務的詞元、焦耳與美元，並按輪次報告成本中的詞元份額。

**命題 E4（覆蓋）。** 真實程式設計任務量中的覆蓋比例 $f$ 是可測的。*協議：* 從公共程式碼庫中隨機抽取已合併的拉取請求樣本（GitHub 報告一年內合併了 5.187 億個 [17]），測試每一個是否存在透過該庫測試的檢索解，並以 95% Wilson 區間報告 $f$。

<div id="references" class="anchor-alias" aria-hidden="true"></div>

## 參考文獻

[1] G. Appenzeller and Y. Li, "The Trillion Dollar AI Software Development Stack," 9 October 2025. https://a16z.com/the-trillion-dollar-ai-software-development-stack/

[2] Menlo Ventures, "2025: The State of Generative AI in the Enterprise," December 2025. https://menlovc.com/perspective/2025-the-state-of-generative-ai-in-the-enterprise/

[3] Mordor Intelligence, "AI Code Tools Market Size, Share and 2031 Growth Trends Report," fetched 11 October 2026. https://www.mordorintelligence.com/industry-reports/artificial-intelligence-code-tools-market

[4] B. Emberson and D. Roodman, "The plunging price of thought," Epoch AI, 22 September 2026. https://epoch.ai/publications/the-plunging-price-of-thought

[5] Cursor, "Past, Present, and Future" (Series D announcement), 13 November 2025. https://cursor.com/blog/series-d

[6] Anthropic, "Anthropic raises \$30 billion in Series G funding at \$380 billion post-money valuation," 12 February 2026. https://www.anthropic.com/news/anthropic-raises-30-billion-series-g-funding-380-billion-post-money-valuation

[7] Microsoft Corporation, Form 10-Q for the quarter ended 30 September 2025, Note 3 and Item 2. https://www.sec.gov/Archives/edgar/data/789019/000119312525256321/msft-20250930.htm

[8] S. Pichai, "I/O 2026: Welcome to the agentic Gemini era," 19 May 2026. https://blog.google/innovation-and-ai/sundar-pichai-io-2026/

[9] L. Bai, Z. Huang and X. Wang, "How Do AI Agents Spend Your Money? Analyzing and Predicting Token Consumption in Agentic Coding Tasks," 2026. arXiv:2604.22750. https://arxiv.org/abs/2604.22750

[10] International Energy Agency, *Key Questions on Energy and AI*, executive summary, 2026. https://www.iea.org/reports/key-questions-on-energy-and-ai/executive-summary

[11] International Energy Agency, *Energy and AI*, executive summary, April 2025. https://www.iea.org/reports/energy-and-ai/executive-summary

[12] C. Elsworth et al., "Measuring the environmental impact of delivering AI at Google Scale," 2025. arXiv:2508.15734. https://arxiv.org/abs/2508.15734

[13] Y. Bakos and E. Brynjolfsson, "Bundling Information Goods: Pricing, Profits, and Efficiency," *Management Science* 45(12), 1999. doi:10.1287/mnsc.45.12.1613

[14] C. Shapiro and H. R. Varian, *Information Rules: A Strategic Guide to the Network Economy*, Harvard Business School Press, 1998.

[15] McKinsey & Company, "The economic potential of generative AI: The next productivity frontier," June 2023. https://www.mckinsey.com/capabilities/tech-and-ai/our-insights/the-economic-potential-of-generative-ai-the-next-productivity-frontier

[16] Goldman Sachs, "Generative AI could raise global GDP by 7%," April 2023. https://www.goldmansachs.com/intelligence/pages/generative-ai-could-raise-global-gdp-by-7-percent.html

[17] GitHub, "Octoverse: A new developer joins GitHub every second as AI leads TypeScript to #1," 2025. https://github.blog/news-insights/octoverse/octoverse-a-new-developer-joins-github-every-second-as-ai-leads-typescript-to-1/

[18] Cursor, "Clarifying our pricing," June 2025 pricing post. https://cursor.com/blog/june-2025-pricing

[19] Microsoft Investor Relations, FY26 Q1 Performance. https://www.microsoft.com/en-us/investor/earnings/fy-2026-q1/performance

[20] G. Appenzeller, "Welcome to LLMflation: LLM inference cost is going down fast," a16z, November 2024. https://a16z.com/llmflation-llm-inference-cost/

[21] DeepSeek, DeepSeek-V3.2-Exp release and API price reduction, 29 September 2025 (in Chinese). https://api-docs.deepseek.com/zh-cn/news/news250929

[22] OpenAI, "Announcing The Stargate Project," 21 January 2025. https://openai.com/index/announcing-the-stargate-project/

[23] D. Cahn, "AI's \$600B Question," Sequoia Capital, 2024. https://www.sequoiacap.com/article/ais-600b-question/

[24] Gartner, "Gartner Says Worldwide AI Spending Will Total \$1.5 Trillion in 2025," 17 September 2025. https://www.gartner.com/en/newsroom/press-releases/2025-09-17-gartner-says-worldwide-ai-spending-will-total-1-point-5-trillion-in-2025

[25] J. Becker, N. Rush, E. Barnes and D. Rein, "Measuring the Impact of Early-2025 AI on Experienced Open-Source Developer Productivity," METR, 2025. arXiv:2507.09089. https://arxiv.org/abs/2507.09089

[26] METR, uplift study update, 24 February 2026. https://metr.org/blog/2026-02-24-uplift-update/

[27] S. Peng, E. Kalliamvakou, P. Cihon and M. Demirer, "The Impact of AI on Developer Productivity: Evidence from GitHub Copilot," 2023. arXiv:2302.06590. https://arxiv.org/abs/2302.06590

[28] E. Paradis, K. Grey, Q. Madison et al., "How much does AI impact development speed? An enterprise-based randomized controlled trial," 2024. arXiv:2410.12944. https://arxiv.org/abs/2410.12944

[29] Anthropic, "Anthropic Economic Index report: Uneven geographic and enterprise AI adoption," September 2025. https://www.anthropic.com/research/anthropic-economic-index-september-2025-report

[30] GitHub Japan blog, "GitHub Copilotの個人向けプラン: ProとPro+へのフレックス枠追加と新しいMaxプランのご紹介," 15 May 2026 (in Japanese). https://github.blog/jp/2026-05-15-github-copilot-individual-plans-introducing-flex-allotments-in-pro-and-pro-and-a-new-max-plan/

[31] J. Spolsky, "Strategy Letter V," Joel on Software, 12 June 2002. https://www.joelonsoftware.com/2002/06/12/strategy-letter-v/

[32] B. Nalebuff, "Bundling as an Entry Barrier," *Quarterly Journal of Economics* 119(1), 2004. doi:10.1162/003355304772839551

[33] W. J. Adams and J. L. Yellen, "Commodity Bundling and the Burden of Monopoly," *Quarterly Journal of Economics* 90(3), 1976. doi:10.2307/1886045

[34] Epoch AI, "LLM inference prices have fallen rapidly but unequally across tasks," data insight. https://epoch.ai/data-insights/llm-inference-price-trends

[35] Y. Gurevich, "Sequential abstract-state machines capture sequential algorithms," *ACM Transactions on Computational Logic* 1(1), 2000, pp. 77 to 111. doi:10.1145/343369.343384

[36] C. V. Lopes, P. Maj, P. Martins, V. Saini, D. Yang, J. Zitny, H. Sajnani and J. Vitek, "DéjàVu: a map of code duplicates on GitHub," *Proceedings of the ACM on Programming Languages* 1(OOPSLA), 2017, article 84. doi:10.1145/3133908
