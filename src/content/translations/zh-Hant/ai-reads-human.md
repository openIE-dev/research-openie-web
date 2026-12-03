---
title: "“AI”閱讀人類語言：機器速度下的人類語言編碼及其能量代價"
deck: "工作進行中。為何機器之間交換的大量內容是為人類編寫的，這在位元組、token、時間以及 34 個解析與分詞工作負載的每程序 Apple Silicon 核心 rusage 能耗（reported_j）方面帶來了何種代價，以及為何外部壁式電錶能耗（measured_j）仍是未解決的問題。"
lang: "zh-Hant"
source: "ai-reads-human"
complete: true
---

<div id="ai-reads-human-human-language-encoding-at-machine-speed-and-the-energy-cost" class="anchor-alias" aria-hidden="true"></div>

*進行中，版本 af57f48，2026 年 11 月 22 日。互動式觀測臺、資料、程式碼與閱讀賬本：[research.openie.dev/living/ai-reads-human/](/living/ai-reads-human/)。共享術語：[詞彙表](/glossary/).*

<div id="abstract" class="anchor-alias" aria-hidden="true"></div>

## 摘要

軟體智慧體之間交換資料時，常用的是為人類閱讀設計的格式，例如 JSON、YAML、Markdown、XML 和 CSV。本研究將由此產生的額外計算負擔稱為“阻抗稅”（impedance tax），給出其定義與單位，並在一個含 20,000 條記錄的固定種子語料上測量其中三個部分：解析時間、五種開源分詞器的詞元數量，以及跨全部 34 個解析與 `tiktoken` 工作負載（第5c節）的雙通道 Apple M5 Max 作業系統/片上 `reported_j` 計數器。

早期在兩臺繁忙膝上型電腦上進行的未隔離全晶片測量，無法將解析開銷與後臺共存負載的漂移區分開（第5b節）。隨後，我們在專用工作子程序中隔離每個工作負載，並使用 macOS 核心的每程序計數器 `proc_pid_rusage(RUSAGE_INFO_V6).ri_energy_nj`（`L3`，標籤 `D`）進行測量，得到解析能耗的 `2,053.8×` 跨度：定長二進位（`struct.iter_unpack`）為 `280.4 nJ/record`，標準庫 JSON 為 `2,212.1 nJ/record`（`7.89×`），C 語言實現的 `libyaml` 為 `69,922.1 nJ/record`（`249.4×`），純 Python YAML 為 `575,799.3 nJ/record`（`2,053.8×`）。測量還表明，對緊湊 JSON 進行 `cl100k_base` 分詞耗能 `27,679.2 nJ/record`（為定長二進位的 `98.7×`），是 `json.loads()` 本身片上 `reported_j` 的 `12.5×`。

與此同時，全晶片 `IOReport`（`L2`，標籤 `A2`）在 170 個共享主機測量視窗中的 `109` 個上觸發了證偽條件 6（`> 5.0%` 的前後空閒基線漂移），這證實了在活躍主機上直接扣減未隔離的封裝功耗為何不可靠。本研究未連線外部內聯功率探針或電錶（`measured_j = None`，`board_metered = false`），GPU 模型預填充/解碼的焦耳數仍處於計劃階段（M4）。

**通俗概述**

1. 計算機與人類常使用同一種書面格式。這類格式便於人閱讀，但計算機回讀時需要額外的工作。
2. 在我們的 20,000 條記錄測試語料上，讀取定長二進位（`struct.iter_unpack`）在 Apple M5 Max 上的每程序核心 `ri_energy_nj`（`reported_j`）為 `280.4 nJ/record`；相比之下，Python 內建 JSON 讀取器為 `2,212 nJ/record`（`7.89×`），C 加速的 YAML 為 `69,922 nJ/record`（`249.4×`），純 Python YAML 為 `575,799 nJ/record`（`2,053.8×`）。
3. 用 `tiktoken`（`cl100k_base`）為 AI 模型對緊湊 JSON 進行分詞，耗能 `27,679 nJ/record`（為 CSV 分詞的 `1.69×`，為 `json.loads()` 解析本身的 `12.5×`），而此時語言模型尚未執行任何矩陣乘法。本頁所有能耗數字均為核心/片上 `reported_j` 計數器（`measured_j = None`，`board_metered = false`）；GPU 模型預填充/解碼能耗以及外部硬體功率探針仍在計劃之中。

> **狀態：工作仍在進行中，內容將持續擴充。** 標註為*計劃中*的章節（例如 GPU 預填充/解碼計數器 M4、自然語言語料 M6 以及跨語言 C/Rust 解析器 M8）尚未完成。本頁所有數字均由 `/living/ai-reads-human/` 下可供下載的檔案重新計算得出。片上能量計數器嚴格限定為 `reported_j`（`measured_j = None`，`board_metered = false`）。

<div id="1-background-formats-written-for-people" class="anchor-alias" aria-hidden="true"></div>

## 1. 背景：為人類編寫的格式

大多數今天代理之間交換的資料採用的規範把人類置於機器之上。下面引用的段落已供本頁閱讀；每個來源的閱讀狀態（FULL、PARTIAL 或 UNAVAILABLE）列於 [read ledger](/living/ai-reads-human/READ_LEDGER.md)。

- **TeX** 起始於 1982 年：原始檔 `tex.web`（已讀取標題及前 19,000 位元組；PARTIAL）記錄了版本 0 於 1982 年 9 月釋出，並從 3.0 版（1990 年 3 月）起標註後續版本的日期。
- **Markdown** 由 John Gruber 在 Aaron Swartz 的幫助下開發，並於 2004 年作為語法說明和將 Markdown 轉換為 HTML 的 Perl 指令碼釋出；CommonMark 規範（版本 0.31.2，2024 年 1 月 28 日）指出該說明“並未對語法做出明確的規定”，並列出了其仍未解決的問題（CommonMark 0.31.2，第 1.1 節和第 1.2 節）。
- **CSV** 於 2005 年 10 月由 RFC 4180 記錄，這是一份*資訊性* RFC，宣告“不存在正式的規範”，並寫下了大多數實現似乎遵循的做法。
- **JSON** 由 RFC 8259（2017 年 12 月，取代 RFC 7159）定義，為“一種輕量級、基於文字、語言無關的資料交換格式”。RFC 7493（2015 年 3 月，I-JSON）對協議進一步限定了其使用方式。
- **規範化和二進位形式** 也出現在標準記錄中：RFC 8785（2020 年 6 月）定義了 JSON 規範化方案，RFC 8949（2020 年 12 月，取代 RFC 7049）定義了 CBOR，這是一種帶有確定性編碼章節（第 4.2 節）的二進位資料格式，供協議採用。
- **YAML** 1.2.2 版（2021 年 10 月 1 日）列出了其“按優先順序遞減”的設計目標，最高優先順序目標是“YAML 應當易於人類閱讀”（第 1.1 節）。

![本主題已閱讀的各規範的時間線](/living/ai-reads-human/charts/format-timeline.svg)

*圖 1. 讀取賬本中列出的文件所標註的日期。由 `scripts/make_charts.py` 生成。*

這些事實並不意味著面向人類的格式是錯誤的。它們說明，可讀性是明確的設計目標，而機器對其再次讀取的成本並未被最小化。當其他研究轉向機器導向的形式（CBOR、規範化 JSON、Protocol Buffers、Avro、safetensors、GGUF）時，本研究將其記錄為一種趨同觀察：多個社群在保留文字供人類使用的同時，為機器交換制定了固定或確定性的編碼方案。

<div id="2-the-impedance-tax-defined" class="anchor-alias" aria-hidden="true"></div>

## 2. 阻抗稅的定義

設記錄集合 R 攜帶機器消費者所需的資訊。設 F 為一種格式，其編碼器為 enc_F，解碼器為 dec_F；設 M 為規範機器形式：每個值對應唯一一個有效位元組串。

| 符號 | 含義 | 單位 |
|---|---|---|
| B_F | R 在格式 F 下的編碼大小 | 位元組 |
| N | 記錄數 | 1 |
| k | 分詞器 | 不適用 |
| T_{F,k} | k 對 R 的編碼所產生的詞元數 | 詞元 |
| d_{F,k} = B_F / T_{F,k} | 每詞元位元組數 | 位元組/詞元 |
| t_parse(F) | 將 R 解碼為記憶體值的牆鍾時間 | s |
| P | 某項操作期間的平均功率 | W = J/s |
| E | 某項操作的能量，E = ∫ P dt，近似為 P_avg · t | J |
| e_prefill | 模型處理每個輸入詞元的能量 | J/詞元 |

F 相對於 M 的**阻抗稅**，是消費者因資訊以 F 形式到達而額外消耗的能量：

Z(F) = E_enc(F) + E_parse(F) + E_tok(F,k) + e_prefill · T_{F,k} + E_ctx(F)（各項依次為編碼、解析、分詞、預填充與上下文能耗）

τ(F) = Z(F) − Z(M)（單位：焦耳），θ(F) = Z(F) / Z(M)（無量綱）

E_ctx(F) 是更長上下文所引起的額外解碼成本，其係數取決於模型，屬於待測量目標（下文 M4）。第 5c 節在 Apple M5 Max 上，以每程序核心 `reported_j`（`ri_energy_nj`）測量 `E_parse(F)` 與 `E_tok(F,k)`。

以下三個無量綱比值無需任何能量計數器即可測得：

- 位元組比 β_F = B_F / B_ref
- 詞元比 κ_{F,k} = T_{F,k} / T_{ref,k}
- 解析時間比 π_F = t_parse(F) / t_parse(ref)

它們由一個恆等式聯絡起來，下文的詞後設資料均滿足該恆等式：

κ_F = β_F · (d_ref / d_F)

因此，一種格式消耗更多詞元，可能是因為位元組更多，可能是因為其位元組被切分成更多片段，也可能二者兼有。

![阻抗稅的支付環節：編碼、傳輸、解析、分詞、模型讀取](/living/ai-reads-human/charts/impedance-pipeline.svg)

*圖 2. Z(F) 的各項構成。當路徑中沒有模型時（機器到機器），僅適用編碼、傳輸與解析；當模型讀取文字時，還需加上分詞與讀取。*

<div id="21-physical-scale-and-what-this-page-does-not-claim" class="anchor-alias" aria-hidden="true"></div>

### 2.1 物理尺度，以及本頁不作的斷言

在溫度 T 下擦除一位資訊的熱力學下限是 Landauer 極限 E = k_B T ln 2。取 k_B = 1.380649e-23 J/K（依據 2019 年國際單位制定義為精確值；該數值已於 2026 年 10 月 18 日對照 NIST CODATA 2022 玻爾茲曼常數頁面核對），在 T = 300 K 時，該值為每位 **2.871e-21 J**，由 `scripts/verify_numbers.py` 重新計算。八位即 2.297e-20 J。這是不可逆邏輯的下界，並非對解析成本的估計。實際軟體的能耗要高出數個數量級，其開銷來自記憶體訪問、指令執行和散熱。本頁不使用該極限來預測任何數值。

模型推理的能量資料來自其他作者在各自硬體上的測量，僅作為背景資料，並非我們的測量結果：

- Samsi 等人的 "From Words to Watts: Benchmarking the Energy Costs of Large Language Model Inference"（arXiv:2310.03003）將每個輸出 token 的能量定義為 GPU 總能耗除以解碼輸出的 token 數，並報告在最大生成長度為 512 的條件下，一個 650 億引數 LLaMA 模型每個輸出 token 約耗能 3 至 4 J。測量使用 NVIDIA DCGM，執行於其 MIT SuperCloud 環境（8、16 和 32 分片執行使用 V100 GPU）。該論文未將預填充（prefill）與解碼（decode）階段的能耗分開統計。
- Luccioni、Jernite 與 Strubell 的 "Power Hungry Processing: Watts Driving the Cost of AI Deployment?"（ACM FAccT 2024，DOI 10.1145/3630106.3658542）使用 CodeCarbon，在一臺 8 GPU A100 節點上按任務型別測量每 1,000 次推理的能耗；其表 2 報告文字分類的平均值為 0.002 kWh，文字生成為 0.047 kWh。這些數值已對照 ACM 更正版正式記錄 V1.1（2024 年 11 月 6 日）核對，該版本的表 2 數值及實驗設定（AWS 上 8 塊 A100 80GB GPU，使用 CodeCarbon）均與此一致。引用時應採用 V1.1：該論文指出，早期版本在一項比較中使用的是 0.012 kWh。論文其餘部分僅經過部分閱讀。

本頁不使用廣為引用的每詞 DRAM 讀取能耗數值（每次 32 位讀取 640 pJ）。其所註明的出處 Horowitz（2014）已經過閱讀：該論文給出每次 DRAM 訪問約 1 至 2 nJ；其全會報告幻燈片給出每次 64 位訪問為 1.3 至 2.6 nJ。640 pJ 這一數值僅出現在引用該文獻的後續幻燈片中。第 9 節記錄了這一情況。

<div id="3-what-was-measured" class="anchor-alias" aria-hidden="true"></div>

## 3. 測量內容

初始的解析時間和 token 計數基準在一臺虛擬化的 Intel Xeon 機器上執行 (8 vCPU, Linux 6.12, Python 3.13.5)，該機器不暴露 RAPL 能量計數器（`/sys/class/powercap` 不存在），隨後進行了 Apple M5 Max 能量實驗，報告見第 5b 節和 5c 節。語料庫為合成且已設種子（`scripts/gen_corpus.py`，種子 20261016）：共 20,000 條記錄，每條包含一個 id、一個三詞名稱、一個浮點分數、一個布林值、三個標籤和一個 31 位整數。

![五種編碼方式中的一條記錄](/living/ai-reads-human/charts/one-record-five-ways.svg)

*圖 3. 記錄 0 的 CSV、緊湊 JSON、YAML、XML 和 23 位元組的固定二進位佈局。二進位佈局將每個單詞儲存為指向 24 個共享單詞列表的單位元組索引，因此讀取時需要該列表。文字形式的位元組計數包括換行符。*

<div id="31-parse-time" class="anchor-alias" aria-hidden="true"></div>

### 3.1 解析時間

![每記錄解析時間：固定二進位 116 ns，JSON 標準庫 904 ns，YAML libyaml 85300 ns](/living/ai-reads-human/charts/parse-time-headline.svg)

*圖 4. 在 Linux Xeon 基準平臺上對 20,000 條記錄進行至少 9 次重複測量的最小值。資料來源：`/living/ai-reads-human/data/parse_time.tsv`，列 `ns_per_record`。對數刻度。*

| 格式與解析器 | Xeon 每記錄 ns | 與固定二進位的比率 |
|---|---|---|
| 固定二進位，`struct.iter_unpack` | 116 | 1.0 |
| JSON，Python 標準庫 | 904 | 7.8 |
| YAML，PyYAML 配合 libyaml | 85,300 | 735.3 |

在同一 Xeon 主機上，YAML 的耗時是 stdlib JSON 的 94.4 倍（在 Apple M5 Max 上，C `libyaml` 為 `22,404 ns` 對 `570 ns` = `39.3×`，純 Python YAML 為 `161,227 ns` = `282.9×`，見第 5c 節）。圖 5 給出了 Xeon 平臺上測試過的所有格式與解析器的完整表格。

![測試過的所有格式的每記錄解析時間](/living/ai-reads-human/charts/parse-time-all.svg)

*圖 5. `data/parse_time.tsv` 的所有行（除零複製 numpy 行外，該行不構建物件，無法比較）。*

**本測量的侷限性。** (a) 各解析器完成的工作不同：固定二進位讀取器返回元組，JSON 和 YAML 構建帶型別的 Python 物件，CSV 返回字串，而 XML 和 Markdown 行則構建樹或標記流但不轉換數值，因此這些比率反映的是端到端庫行為，而非各格式的內在成本。(b) 單一語言執行時（CPython 3.13）。(c) 語料為合成資料且識別符號較少。(d) 時間本身並非能量：因此第 5c 節直接測量了全部 34 個解析與標記化工作負載的每程序核心 `ri_energy_nj`（`reported_j`）。

<div id="32-tokens" class="anchor-alias" aria-hidden="true"></div>

### 3.2 詞元

語言模型讀取的是詞元（token），而不是位元組。以下是對同一批記錄，使用 `cl100k_base` 分詞器在每種檢視的前 2,000 條記錄上統計的結果（並在第 5c 節對全部 20,000 條記錄進行了驗證）：

![每條記錄的詞元數相對 CSV 的比值](/living/ai-reads-human/charts/tokens-vs-csv.svg)

*圖 6. κ 為某檢視每條記錄的詞元數除以 CSV 每條記錄的詞元數。資料來源：`/living/ai-reads-human/data/tokens.tsv`。*

| 檢視 | 每條記錄詞元數 | κ（相對 CSV） |
|---|---|---|
| CSV | 22.9 | 1.00 |
| JSON，緊湊格式 | 36.2 | 1.58 |
| YAML | 51.4 | 2.24 |
| JSON，美化格式（縮排 2） | 65.6 | 2.86 |

第 2 節中的恆等式在這些資料上成立：對於緊湊 JSON，β = 1.912，d_CSV/d_JSON = 0.826，因此 κ = 1.58；對於 YAML，2.028 × 1.107 = 2.24；對於美化 JSON，3.056 × 0.936 = 2.86。緊湊 JSON 的詞元成本較高，主要是因為其位元組數約為 CSV 的 1.9 倍；美化 JSON 的情況大體相同，另外還需加上縮排的開銷。YAML 既位元組更多，詞元又更短。

![五種分詞器下相對 CSV 的詞元比值](/living/ai-reads-human/charts/tokens-five-tokenizers.svg)

*圖 7. 同一比值在 `cl100k_base`、`o200k_base`、GPT-2、Mistral-7B-v0.1 和 Qwen2.5-0.5B 分詞器下的表現。五種分詞器的排序一致，但差距大小並不一致（美化 JSON 在 GPT-2 下為 CSV 的 3.66 倍，在 Qwen2.5 下為 2.22 倍）。未測試任何封閉的商用分詞器。*

![每條記錄的編碼位元組數](/living/ai-reads-human/charts/bytes-per-record.svg)

*圖 8. 每條記錄的位元組數。23 位元組的二進位數值未計入共享詞表；任何關於二進位形式大小的嚴謹論斷，都必須註明其所依賴的詞表（或字典）及版本與雜湊值。*

**一個值得明確陳述的負面結果。** 將二進位佈局以文字形式寫給模型，並不能消除這一額外成本：以 base64 表示時為每條記錄 20.3 個詞元（κ = 0.89），以十六進位制表示時為 22.7 個（κ = 0.99），與 CSV 大致相當，因為文字模型需要的是文字形式的檢視。對模型而言，節省來自於傳送更少、選擇更得當的欄位，而非改變所傳送內容的編碼方式。該結論屬於計劃中的驗證項（M7），尚未經過測量。

<div id="4-why-the-hazards-come-with-the-readability" class="anchor-alias" aria-hidden="true"></div>

## 4. 為什麼可讀性伴隨風險

為人類和松耦合程式設計的格式，使得同一輸入對不同的讀取者可能產生不同的含義。表格列出了在讀取規範中發現的風險，以及在指定庫版本上執行的測試中發現的風險（Python 3.13.5、Node v20.19.2、jq 1.7、PyYAML 6.0.2、lxml 6.1.3）。測試行（T、U、X、Y、C 程式碼）位於 `tests-formats/RESULTS.txt` 中，僅描述這些版本。“Spec”指引用文件的文字。

| 類 | 格式 | 危害 | 證據 |
|---|---|---|---|
| 歧義 | JSON | 重複成員名導致“不可預測”的行為；實現會報告最後一個、全部或失敗。測試的三個工具均保留最後一個值。 | RFC 8259 第 4 節；T1 |
| 歧義 | Markdown | 原始描述未明確指定語法；方言因此分化。 | CommonMark 0.31.2 第 1.2 節 |
| 解析器差異 | JSON 數值 | 9007199254740993 在 Python 中精確，在 Node 中舍入為 ...992。 | RFC 8259 第 6 節；T2 和 N2 |
| 解析器差異 | JSON | Python 的 `json` 接受裸 `NaN` 和 `Infinity`，而規範規定這些值不允許。 | RFC 8259 第 6 節；T6 |
| 非規範形式 | JSON | `1`、`1.0`、`1e0`、`10E-1`、`0.1e1` 是同一個數的五種寫法，對應兩種 Python 型別。 | U3 |
| 非規範形式 | JSON | 成員順序不改變含義，但會改變位元組序列及其任何雜湊值。 | T8 |
| 順序 | JSON 規範化 | 按 UTF-16 碼元排序與碼點順序在 U+1F600 與 U+FFEE 上不同。 | RFC 8785 第 3.2.3 節；U2 |
| 非規範形式 | CBOR | 確定性編碼是一個可選的配置檔案，協議可選擇採用；它不是預設行為。 | RFC 8949 第 4.2 節 |
| 非規範形式 | Protocol Buffers | “不要假定序列化訊息的位元組輸出是穩定的。” | Protobuf 編碼指南，“影響” |
| 數值危害 | JSON | 實現可能限制範圍和精度；精確可表示的整數範圍為 ±(2^53)−1。 | RFC 8259 第 6 和 9 節；RFC 7493 第 2.2 節 |
| 數值危害 | JSON | `1e400` 在 Python 和 Node 中均變為 `inf`；`-0` 的處理方式不同。 | T3, N3, T4, N4 |
| 數值危害 | YAML 1.1 解析器 | 在 PyYAML 中，`010` 是 8，`12:30:45` 是 45045，而 `country: NO` 是 `{country: False}`。 | Y 行 |
| 數值危害 | TOML | 規範規定無法無損儲存的整數是錯誤；Python 的 `tomllib` 接受了 2^63。 | TOML 1.0.0；T 行 |
| Unicode | JSON | `"\uDEAD"`（未配對代理）被語法允許；它能解析，但在 UTF-8 編碼時失敗。 | RFC 8259 第 8.2 節；T5 |
| Unicode | JSON | 同一文字的 NFC 和 NFD 形式是不同的鍵。 | U1 |
| 注入 | CSV | 以 `=` 開頭的單元格對解析器是純資料，對某些電子表格程式則是公式。 | OWASP CSV 注入；C 行 |
| 注入 | XML | 啟用實體解析後，lxml 透過外部實體讀取本地檔案。 | X 行 |
| 資源膨脹 | YAML | 166 位元組的別名擴充套件為 59,049 個邏輯葉節點。 | Y 別名測試 |
| 資源膨脹 | XML | 202 位元組的內部實體擴充套件為 10,000 個字元（49.5 倍）。 | X 行 |
| 資源膨脹 | JSON | 深度限制由實現定義；Python 在 100,000 層巢狀時引發 `RecursionError`。 | RFC 8259 第 9 節；T9 |
| 全性 | 任何解析器 | 庫異常是函式返回型別之外的控制流。 | T5, T9 |

這些理由都不構成為了人類而避開這些格式的依據。每一條理由所說明的，只是同一段文字不應在機器之間充當唯一的權威來源。

<div id="5-planned-measuring-energy" class="anchor-alias" aria-hidden="true"></div>

## 5. 計劃：能量測量

測量路線圖將已完成的解析/分詞 `reported_j` 計數器與開放的 GPU 推理及外部硬體功率探針區分開來：

| ID | 測量內容 | 狀態 |
|---|---|---|
| M1, M2, M3 | 解析時間、詞元數、分詞器吞吐量 | **已完成**（`data/parse_time.tsv`、`data/tokens.tsv`、`data/tokenize_time.tsv`） |
| M5 | 針對全部 34 個工作負載的解析和 `tiktoken` 能量測量，透過雙通道 Apple M5 Max `reported_j`（`L3` 每程序 `ri_energy_nj` + `L2` 整晶片 `IOReport`，採用 Falsifier 6 空閒漂移門控） | **已完成 `reported_j`**（第 5c 節；`data/energy_reported_j.tsv`；`measured_j = None`，`board_metered = false`） |
| M4 | 針對上下文長度的預填充能量和每詞元解碼能量，相同模型、GPU，採用硬體能量計數器或外部軌/壁探針 | 計劃中（需要專用 GPU 計數器或線上功率探針） |
| M6 | 第二個語料庫：自然語言文件和日誌，對比識別符號密集的遙測資料 | 計劃中 |
| M7 | 任務層面：代理回答一組固定問題所需詞元數，來自其所需欄位的投影與完整文件的對比 | 計劃中 |
| M8 | 其他格式的解析器（simdjson、rapidyaml、libxml2 C、pulldown-cmark），以界定語言-執行時效應 | 計劃中 |

外部壁插或線上 USB-C 功率探針讀數（`measured_j`）仍未收集；第 5c 節嚴格報告作業系統/晶片上 `reported_j` 計數器。

<div id="5b-measured-energy-no-net-effect-resolved" class="anchor-alias" aria-hidden="true"></div>

## 5b. 實測能耗：未解析出淨效應

*首次全晶片減法嘗試，於2026-10-18在兩臺Apple M5 Max膝上型電腦上執行（48 GB機型使用電池供電，128 GB機型使用交流電源），macOS 27.0.1，Python 3.13.16，功率計數器macmon 0.10.0（48 GB機型）和0.9.0（128 GB機型），讀取整個SoC的`IOReport`和SMC感測器（`all_power`和`sys_power`）。在相同的20,000條記錄上進行九種解析工作負載，每種工作負載在單執行緒上迴圈10 s，共10輪交錯執行，每輪前後均設定10 s空閒視窗。資料檔案：`/living/ai-reads-human/data/energy_joules.tsv`，以及原始樣本位於`/living/ai-reads-human/data/energy_raw_m5max48/`和`energy_raw_m5max128/`。*

**非隔離全晶片嘗試的結果：淨高於空閒的封裝減法無法在繁忙主機上解析單執行緒解析任務。** 在兩臺膝上型電腦上（一分鐘負載平均值為41至68），前後空閒基線在視窗間移動2至7 W，而單個解析執行緒僅向功耗為18至36 W的晶片增加1至5 W，導致每個淨均值均處於零的1.5個標準誤差範圍內（其中若干為負值）。這一失敗促使了5c節中雙通道協議的提出：將全晶片`IOReport`（`L2`，由Falsifier 6門控，從而自動拒絕漂移的淨減法）與macOS核心的per-PID `proc_pid_rusage(RUSAGE_INFO_V6).ri_energy_nj`（`L3`）配對，後者將CPU能耗嚴格歸因於執行各工作負載的專用工作子程序。

<div id="5c-dual-channel-apple-m5-max-reported_j-across-all-34-parse-and-tokenize-workloads" class="anchor-alias" aria-hidden="true"></div>

## 5c. 覆蓋全部 34 個解析與分詞工作負載的雙通道 Apple M5 Max `reported_j` 測量

*執行時間為 2026-11-22(`16:44:52` 至 `16:53:22 UTC`),平臺為 Apple M5 Max(`128 GB` 記憶體,`macOS 27.2.1` `arm64`,`Python 3.13.14`,`macmon 0.12.0`),隨機語料種子 `20261016`(`20,000` 條記錄,分佈於 12 個經 SHA-256 固定的檔案中),共進行 `5` 輪交錯隨機化實驗,即 `34` 個工作負載 × `5` 輪 = `170` 個獨立工作子程序時間視窗。資料檔案:[`/living/ai-reads-human/data/energy_reported_j.tsv`](/living/ai-reads-human/data/energy_reported_j.tsv) 與 [`/living/ai-reads-human/data/energy_reported_j_summary.json`](/living/ai-reads-human/data/energy_reported_j_summary.json)。互動式瀏覽器:[`/living/ai-reads-human/`](/living/ai-reads-human/)。*

<div id="telemetry-channels-and-falsifier-6-demonstration" class="anchor-alias" aria-hidden="true"></div>

### 遙測通道與 Falsifier 6 演示

每個測量視窗同時記錄了兩個無根遙測通道，同時保持 `measured_j = None` 和 `board_metered = false`：

1. **程序級 `L3` `reported_j`（共享主機標籤 `D`，共租戶隔離）**：`proc_pid_rusage(worker_pid, RUSAGE_INFO_V6).ri_energy_nj`，由 XNU 核心嚴格在專用於該單一格式/分詞器遍歷的工作子程序執行緒上進行積分。
2. **全 SoC `L2` `reported_j`（共享主機標籤 `A2`，Falsifier 6 門控）**：`macmon pipe` 取樣 Apple Silicon `IOReport` `chip_power`，並伴隨 `0.8 s` 的視窗前後空閒基線。 在 **Falsifier 6** 下，任何前後空閒基線漂移超過 `> 5.0%` 的視窗，其 `derived_marginal_j` 將自動作廢而不是報告。 在此共享主機上（平均 1 分鐘負載 `12.92`，空閒晶片功耗 `30.5-35.4 W`），Falsifier 6 在 34 個工作負載中使 **`109` / `170` 視窗（`64.1%`）** 失效（其中 `61 / 170` 視窗有效，`0 / 34` 工作負載在全部 `5 / 5` 副本中均透過），定量復現了第 5b 節的診斷，而 `L3` `ri_energy_nj` 則乾淨地解析了每一個工作負載。

<div id="parse-stage-l3-reported_j-16-workloads-20000-records" class="anchor-alias" aria-hidden="true"></div>

### 解析階段 `L3` `reported_j`（`16` 個工作負載，`20,000` 條記錄）

| 格式和解析器 | 語料庫位元組數 | 每 `20k` 記錄的牆鍾時間（ms）（均值 ± 標準差） | `L3` 每記錄 `nJ`（均值 ± 標準差） | `L3` 每位元組 `nJ` | 每記錄指令數 | `L3` 相對於二進位的能耗比 |
|---|---:|---:|---:|---:|---:|---:|
| 固定二進位（`numpy.frombuffer`，零複製檢視） | `460,000` | `0.0002 ± 0.0000` | `0.04 ± 0.01` | `0.002` | `0.3` | `0.00×`（僅檢視） |
| **固定二進位（`struct.iter_unpack`，參考實現）** | `460,000` | `1.359 ± 0.351` | **`280.36 ± 111.38`** | `12.19` | `1,397.4` | **`1.00×`** |
| JSON（`orjson`，C/Rust SIMD） | `2,325,428` | `7.053 ± 1.359` | **`1,405.93 ± 372.34`** | `12.09` | `6,187.0` | **`5.01×`** |
| CSV（`csv`，Python 標準庫） | `1,205,469` | `8.804 ± 1.309` | **`1,798.22 ± 435.28`** | `29.83` | `8,812.4` | **`6.41×`** |
| MessagePack（`msgpack`） | `1,660,773` | `10.817 ± 3.321` | **`1,802.46 ± 593.84`** | `21.71` | `9,593.3` | **`6.43×`** |
| **JSON（`json.loads`，Python 標準庫）** | `2,325,428` | `11.396 ± 1.219` | **`2,212.12 ± 409.29`** | `19.03` | `12,700.6` | **`7.89×`** |
| JSON 格式化（`json.loads`，縮排 2） | `3,685,429` | `11.716 ± 2.225` | **`2,648.45 ± 669.32`** | `14.37` | `13,433.3` | **`9.45×`** |
| CBOR（`cbor2`） | `1,660,877` | `15.286 ± 1.250` | **`2,719.58 ± 365.78`** | `32.75` | `14,514.3` | **`9.70×`** |
| XML（`lxml` C 庫） | `2,885,487` | `22.204 ± 2.392` | **`3,800.46 ± 331.49`** | `26.34` | `19,521.4` | **`13.56×`** |
| XML（`xml.etree.ElementTree`） | `2,885,487` | `26.354 ± 0.750` | **`6,029.30 ± 370.65`** | `41.79` | `27,495.7` | **`21.51×`** |
| JSON Lines（每行 `json.loads`） | `2,325,427` | `22.729 ± 1.481` | **`6,130.27 ± 946.08`** | `52.72` | `27,414.8` | **`21.87×`** |
| Markdown 表格（`markdown-it-py`，詞元） | `1,525,499` | `115.160 ± 7.576` | **`22,824.50 ± 2,464.64`** | `299.24` | `115,255.0` | **`81.41×`** |
| TOML（`tomllib`，Python 標準庫） | `2,505,426` | `298.582 ± 60.674` | **`57,803.43 ± 16,269.64`** | `461.43` | `260,140.9` | **`206.17×`** |
| **YAML（`PyYAML` 配合 C `libyaml`）** | `2,445,427` | `448.071 ± 95.009` | **`69,922.12 ± 13,405.09`** | `571.86` | `371,347.0` | **`249.40×`** |
| Markdown 列表（`markdown-it-py`，詞元） | `1,925,427` | `417.700 ± 54.289` | **`99,595.04 ± 17,044.11`** | `1,034.52` | `377,878.0` | **`355.23×`** |
| **YAML（`PyYAML`，純 Python）** | `2,445,427` | `3,224.548 ± 375.725` | **`575,799.27 ± 56,674.36`** | `4,709.19` | `2,706,372.9` | **`2,053.75×`** |

<div id="tokenization-stage-l3-reported_j-18-tiktoken-workloads-20000-records" class="anchor-alias" aria-hidden="true"></div>

### 分詞階段 `L3` `reported_j`（`18` 個 `tiktoken` 工作負載，`20,000` 條記錄）

當語言模型攝入的是文字而非結構化記憶體時，位元組對分詞（第 2 節中的 `E_tok(F,k)`）在緊湊格式上主導了 CPU 解碼開銷：

| 分詞器與檢視 | 每 `20k` 詞元數 | 每 `20k` 牆鍾耗時（ms，均值 ± 標準差） | `L3` `nJ / 記錄`（均值 ± 標準差） | `L3` `nJ / 詞元` | 相對 CSV 的比值（`同詞元`） | 相對固定二進位解析的比值 |
|---|---:|---:|---:|---:|---:|---:|
| `cl100k_base` · CSV（`recs.csv`） | `459,916` | `73.442 ± 20.454` | **`16,384.84 ± 4,362.40`** | `712.51` | `1.000×` | `58.44×` |
| `cl100k_base` · Markdown 表格 | `569,973` | `105.364 ± 18.819` | **`23,385.73 ± 5,597.57`** | `820.59` | `1.427×` | `83.41×` |
| `cl100k_base` · Markdown 列表 | `649,947` | `105.199 ± 11.723` | **`26,749.70 ± 4,445.05`** | `823.13` | `1.633×` | `95.41×` |
| `cl100k_base` · JSONL（`recs.jsonl`） | `753,109` | `154.114 ± 43.130` | **`26,983.02 ± 9,347.95`** | `716.58` | `1.647×` | `96.24×` |
| **`cl100k_base` · JSON 緊湊格式（`recs.json`）** | `733,111` | `124.295 ± 7.051` | **`27,679.19 ± 2,697.37`** | `755.12` | **`1.689×`** | **`98.73×`**（相對 `json.loads` 為 `12.51×`） |
| `cl100k_base` · XML（`recs.xml`） | `1,046,596` | `171.844 ± 21.381` | **`36,730.51 ± 6,968.26`** | `701.90` | `2.242×` | `131.01×` |
| `cl100k_base` · TOML（`recs.toml`） | `933,109` | `178.111 ± 23.760` | **`38,499.73 ± 6,633.02`** | `825.19` | `2.350×` | `137.32×` |
| `cl100k_base` · YAML（`recs.yaml`） | `1,029,947` | `208.434 ± 33.837` | **`51,880.14 ± 12,381.40`** | `1,007.43` | `3.166×` | `185.05×` |
| **`cl100k_base` · JSON 美化格式（`recs_pretty.json`）** | `1,313,111` | `266.827 ± 21.754` | **`70,590.45 ± 10,239.93`** | `1,075.16` | **`4.308×`** | **`251.78×`**（相對美化 JSON 的 `json.loads` 為 `26.65×`） |
| `o200k_base` · CSV（`recs.csv`） | `464,995` | `51.864 ± 5.906` | **`9,570.91 ± 1,012.53`** | `411.66` | `1.000×` | `34.14×` |
| `o200k_base` · JSON 緊湊格式（`recs.json`） | `754,794` | `93.277 ± 8.521` | **`15,125.65 ± 1,287.77`** | `400.79` | `1.580×` | `53.95×`（相對 `json.loads` 為 `6.84×`） |
| `o200k_base` · Markdown 表格 / 列表 | `574,818` / `654,792` | `68.091` / `68.666` | **`15,693.90`** / **`17,362.58`** | `546.05` / `530.32` | `1.640×` / `1.814×` | `55.98×` / `61.93×` |
| `o200k_base` · JSONL / XML / TOML | `774.8k` / `1,054.8k` / `934.8k` | `83.02` / `114.79` / `106.68` | **`21,530.58`** / **`22,997.48`** / **`25,307.32`** | `555.78` / `436.05` / `541.45` | `2.250×`-`2.644×` | `76.79×`-`90.27×` |
| `o200k_base` · YAML（`recs.yaml`） | `1,034,792` | `141.338 ± 24.980` | **`29,401.44 ± 7,308.15`** | `568.26` | `3.072×` | `104.87×` |
| `o200k_base` · JSON 美化格式（`recs_pretty.json`） | `1,314,794` | `193.648 ± 18.210` | **`37,070.18 ± 3,651.35`** | `563.89` | `3.873×` | `132.22×` |

由 `170` 個視窗的測量活動可以得出以下三項發現：

1. **對 JSON 進行分詞的 CPU `reported_j` 消耗約高一個數量級，相比於解析**：`tiktoken`（`cl100k_base`，使用編譯型 Rust 實現）在緊湊 JSON 上耗費 `27,679.2 nJ/record`（每 `20,000` 條記錄 `0.554 J`，每條記錄 `129,192` 條指令），**`12.51×` Python 的 `json.loads()`（`2,212.1 nJ/record`）**，**`19.69×` `orjson.loads()`（`1,405.9 nJ/record`）**，以及 **`98.73×` `struct.iter_unpack`（`280.4 nJ/record`）**。將 JSON 縮排（`indent=2`）會導致 `cl100k_base` 分詞能耗進一步增加 `2.55×`，達到 `70,590.5 nJ/record`（相當於 CSV 分詞的 `4.31×`），僅用於掃描空白字元序列。

2. **解析能耗比例緊隨指令比例，且有效功耗變化幅度較小（每個 worker PID `3.28-5.65 W`）**：C `libyaml` 消耗 `3.31 W` 的有效 worker 功率（相較於 `329.8×` 壁掛時間，二進位 `reported_j` 為 `249.4×`），而逐行 `jsonl` 與美化後 JSON `tiktoken` 的功率為 `5.37-5.46 W`（`reported_j` 分別為 `21.87×` 與 `251.78×`，而壁掛時間分別為 `16.73×` 與 `196.37×`），這進一步說明直接使用 per-process `ri_energy_nj` 計數器比透過壁掛時間乘以固定功率估算更為合理。

3. **來源邊界**：`ri_energy_nj` 是作業系統/韌體計數器（`reported_j`，遙測層級 `L3`），而非外部硬體分流或插座功率分析儀（`measured_j = None`，`board_metered = false`），且仍然覆蓋神經網路前向傳播之前的主機 CPU/記憶體工作（`e_prefill · T_{F,k}` 在 M4 中）。

<div id="6-where-a-canonical-machine-form-fits" class="anchor-alias" aria-hidden="true"></div>

## 6. 規範機器形式適用的位置

應對該稅的一種方法是保留一種規範的機器形式用於儲存和交換，僅在有人請求閱讀時才發出人類文字。若干專案已為此問題的部分環節採用了該路線：確定性 CBOR、規範 JSON、模式繫結的二進位格式。這樣一種形式所需的屬性是可測試的：每個值對應一個有效的位元組字串、宣告的版本、封閉模式、解碼前宣告的大小和深度界限，以及一個指明其所依賴字典的大小宣告。

<div id="61-an-open-design-question" class="anchor-alias" aria-hidden="true"></div>

### 6.1 一個開放的設計問題

哪一種規範交換格式最合適，本文不作定論。規範 JSON（RFC 8785）保留了文字形式，但需要為數字格式化和鍵順序制定規則；確定性 CBOR（RFC 8949 第 4.2 節）為二進位格式，在 Python `cbor2` 中為 `2,719.6 nJ/record`，相對基準為 `9.70×`，但具體選擇仍留給各協議自行決定。長度字首或定長步長的二進位格式（在 `struct.iter_unpack` 中為 `280.4 nJ/record`，零複製緩衝區檢視則為 `0.04 nJ/record`）幾乎消除了機器之間的全部解析開銷，而文字模型仍需要投影后的文字檢視（在 `cl100k_base` 下，CSV 為 `16,384.8 nJ/record`，美化格式 JSON 為 `70,590.5 nJ/record`）。一旦把 GPU 模型預填充（`M4`）和欄位投影任務（`M7`）納入考量，何種端到端權衡最終佔優，仍有待研究。

<div id="7-reproduce-this-page" class="anchor-alias" aria-hidden="true"></div>

## 7. 復現此頁面

此站點中，所有必需內容位於 `/living/ai-reads-human/` 下：

- `data/parse_time.tsv`、`data/tokens.tsv`、`data/tokenize_time.tsv`、`data/ENV.txt`、`data/SUMMARY.txt`：Linux Xeon 的時間和 token 基準。
- `data/energy_reported_j.tsv` 與 `data/energy_reported_j_summary.json`：34 項工作負載、170 視窗的 Apple M5 Max 雙通道 `reported_j`（`L3` `ri_energy_nj` + `L2` `IOReport` Falsifier 6）資料集（`data/energy_joules.tsv` 保留了 2026 年十月的早期未隔離全晶片空執行）。
- `scripts/gen_corpus.py`（已種子化語料庫）、`bench_parse.py`、`bench_tokens.py`、`bench_tokenize_time.py`、`summarize.py`：用於測量的指令碼。
- `scripts/make_charts.py`：從結果檔案重新生成所有圖表，並校驗標題數值。
- `scripts/verify_numbers.py`：重新計算文中引用的所有數字；若不匹配則以非零狀態退出。
- `tests-formats/`：危害測試行背後的指令碼。

```
python3 -m venv --system-site-packages venv
venv/bin/pip install tiktoken tokenizers msgpack cbor2 orjson ruamel.yaml markdown-it-py psutil
venv/bin/python scripts/gen_corpus.py 20000
venv/bin/python scripts/bench_parse.py 9 > results/parse_time.tsv
venv/bin/python scripts/bench_tokens.py 2000 > results/tokens.tsv
venv/bin/python scripts/make_charts.py charts && venv/bin/python scripts/verify_numbers.py
```

GPT-2、Mistral-7B-v0.1 和 Qwen2.5-0.5B 的分詞器詞彙表由 `bench_tokens.py` 從模型中心下載。時序和 `ri_energy_nj` 計數器依賴於主機處理器和作業系統；預計不同格式之間的多數量級排序關係保持不變，而絕對納秒和納焦耳數值會隨硬體變化。

<div id="8-threats-to-validity" class="anchor-alias" aria-hidden="true"></div>

## 8. 有效性威脅

- 核心 `ri_energy_nj`（`L3` 的 `reported_j`）是 Apple Silicon 上基於模型的作業系統計數器，而非內聯直流電軌或交流牆插計量表（`measured_j = None`，`board_metered = false`）；GPU 模型預填充/解碼焦耳數（`M4`）在此尚未實測。
- 在共享主機上，全SoC `IOReport`（`L2`）的淨高於空閒值扣減容易受到同機租戶負載漂移的影響（第5c節中 Falsifier 6 使 `109 / 170` 個視窗失效；第5b節為零結果）。
- Python 物件分配開銷對若干解析項有貢獻（`M8` 中的編譯型 C/Rust 解析器將限定執行時開銷；需注意 `orjson` 與 `tiktoken` 本身已執行編譯後的原生程式碼）。
- 僅測試了一個合成的、識別符號較少的語料庫（`seed = 20261016`）；自然語言文字與遙測日誌仍未檢驗（`M6`）。
- 所測試的分詞器均為開源分詞器；閉源商業分詞器未經測試。
- 23 位元組的二進位佈局依賴於一個共享的 24 字詞典（`SHA-256` 固定記錄於 `data/energy_reported_j_summary.json`），而每條記錄的位元組數統計並未重複列出該詞典。

<div id="9-read-ledger-and-references" class="anchor-alias" aria-hidden="true"></div>

## 9. 讀取賬本與參考文獻

各来源的状态见[读取账本](/living/ai-reads-human/READ_LEDGER.md)（FULL、PARTIAL、UNAVAILABLE）。已引用：RFC 8259、RFC 7493、RFC 8785、RFC 8949、RFC 4180、CommonMark 0.31.2、YAML 1.2.2（第 1.1 节）、TOML 1.0.0、Protocol Buffers 编码指南、OWASP CSV Injection、`tex.web`（仅头部，PARTIAL）、Samsi 等 arXiv:2310.03003、Luccioni 等 DOI 10.1145/3630106.3658542。HTML 来源均以去除标签的纯文本形式读取，因此其中的图表未被读取。

**未讀取（付費牆或不可用），列出識別符號且未用於任何論斷：**

| 專案 | 識別符號 |
|---|---|
| ISO 32000-1:2008, Portable Document Format | ISO 目錄（付費牆） |
| ISO/IEC 29500, Office Open XML | ISO/IEC 29500（免費等價物 ECMA-376 僅部分讀取） |
| ISO/IEC 26300, OpenDocument | ISO/IEC 26300（免費 OASIS ODF 1.3 第 1 部分已讀） |
| IEEE 754-2019, Floating-Point Arithmetic | DOI 10.1109/IEEESTD.2019.8766229 |
| Sennrich, Haddow, Birch, "Neural Machine Translation of Rare Words with Subword Units" | DOI 10.18653/v1/P16-1162 |
| The Unicode Standard and UAX #15 | unicode.org（未獲取） |
| ECMA-262（RFC 8785 引用的數值序列化） | 未獲取 |
| The TeXbook, printed edition | ISBN 978-0-201-13447-6 |
| Horowitz, "Computing's energy problem", 640 pJ per 32-bit DRAM read 引文的歸屬來源 | **已讀；在論文或全體會議幻燈片中未找到 640 pJ（其給出 1 至 2 nJ，以及每 64 位訪問 1.3 至 2.6 nJ）；未使用** |
| Strubell 等 2019；Patterson 等 2021 和 2022；Wu 等 2021 | 僅在 Samsi 和 Luccioni 論文內部被引用；未讀取，未提出任何論斷 |

<div id="10-what-will-be-added" class="anchor-alias" aria-hidden="true"></div>

## 10. 將要新增的內容

計劃的擴充套件（不按固定順序）：GPU 模型預填充和解碼的每 token 能量（`M4`）以及外部線上壁掛式電錶驗證（`measured_j`）；編譯後的 C/Rust 原生解析器（`M8`）；自然語言和結構化日誌語料庫（`M6`）；面向代理欄位投影工作負載的每任務 token 計數（`M7`）；來自賬本的更多格式（PDF 2.0、C2PA、Markdown 方言、LaTeX）及其風險；以及模型規範二進位投影的詳細比較。

*© 2026 Open Interface Engineering, Inc. 文字、圖表、資料和指令碼：MIT 或 Apache-2.0，由您選擇。*
