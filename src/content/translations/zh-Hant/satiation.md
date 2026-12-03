---
title: "任務飽和與 AI 需求的總體反彈"
deck: "已公佈的數字推理價格暴跌，並不能證明能量免費、執行免費，也不能證明一件雜務完成後價值無界。"
lang: "zh-Hant"
source: "satiation"
complete: true
---

<div id="satiation-and-scarcity-after-free-ai" class="anchor-alias" aria-hidden="true"></div>

*版本 1.1，2026 年 10 月 11 日。資料與程式碼：[research.openie.dev/data/](/data/#economics)。LaTeX PDF：[/pdfs/latex/satiation.pdf](/pdfs/latex/satiation.pdf)（[原始檔](/pdfs/latex/satiation.tex)）。*

<div id="abstract" class="anchor-alias" aria-hidden="true"></div>

## 摘要

一旦一項任務完成，在該任務上投入更多的機器工作便不會再增加任何東西。本文精確地定義這一停止點，並把它與另一個獨立的問題區分開來：對機器工作的總需求是否會持續增長。

**用平常話說**

1. 每項工作都有一條終點線。越過它之後，在這項工作上再多做的計算機工作都是浪費。
2. 更便宜的計算機工作仍然可能讓人們開始多得多的工作，因此總使用量可以繼續上升。
3. AI 的貨幣價格正在快速下降，但它所消耗的電力從來都不是免費的。

許多規劃模型把對機器智慧的需求當作沒有終點線。消費者理論早已包含相反的物件。飽和，以及與之相關的極樂點，是這樣一個區域：在其中，某種商品的更多單位不會提高效用，甚至可能降低效用（Andersen，2001）。本文為工作與照護定義一個可操作的近親概念：當一個明確陳述的完成性謂詞成立、後續呼叫不會把該謂詞的任何子句由假變真、並且撤銷該謂詞的呼叫屬於損害而非價值時，一個迴圈便達到了任務完成。參與時長、詞元數量與席位數量是不同的變數。它們可以在完成之後繼續上升。

必須把兩種論斷分開。任務層面的飽和按定義成立：一旦某項任務的完成性謂詞為真，在該任務上更多的合成就買不到任何東西。總體飽和是關於總需求的論斷，它並不由前者推出。更便宜的合成可以開啟新的任務（Acemoglu 和 Restrepo，2019）並提高總使用量，正如更便宜的煤提高了煤的總使用量（Jevons，1865）。每一項雜務都可以飽和，而對雜務的總需求卻可以無界增長。這種反彈是本文的核心識別問題。第 5.1 節給出兩個可檢驗的假設，以及能夠識別它們的資料。

第二個事實關乎價格，而非物理。Epoch AI 報告了固定推理效能價格的大幅下降（Epoch AI，2025；Emberson 和 Roodman，2026）。對於輸出為資訊且完成性檢驗有限的數字雜務，本文把由此產生的狀況稱為邊際免費。這個說法並不意味著焦耳是免費的，不意味著受控物件可以在沒有證書的情況下動作，也不意味著照護勞動已被自動化取代。Landauer 界是擦除的下界，而不是對當前加速器的描述（Landauer，1961；Horowitz，2014）。

本文不報告隨機對照試驗，不報告完成檢測器的錯誤率，也不報告完成之前與完成之後所耗能量的劃分。這些測量已在第 3.3 節中規定，但尚不存在。

<div id="notation" class="anchor-alias" aria-hidden="true"></div>

## 符號與術語

| 術語 | 本文中的定義 |
|------|--------------------------|
| 飽和 | 在所引理論中，指邊際效用降到零或零以下。在本文的操作性條款中，指完成之後，後續呼叫不會把 `C` 的任何子句由假變真；撤銷 `C` 的呼叫屬於損害而非價值（第 3.1 節）。 |
| 極樂點 | 一個商品組合，在該點上該商品的額外數量會降低效用。教科書中的物件。本文不作估計。 |
| 任務完成 | 完成性謂詞變為真的事件。與模型規模正交。 |
| 工作完成性 | 一個明確陳述的工作停止點：工單關閉、補丁合併、報告提交、賬目核對一致，或一個等價的書面檢驗。 |
| 照護完成性 | 一個明確陳述的照護停止點：評估完成、用藥核對完畢、接收方已獲通知、當事人處於安全狀態，或一個等價的書面檢驗。 |
| 邊際免費 | 一個數字合成步驟的邊際價格趨向於捆綁價格或可忽略的貨幣價格。焦耳與提交仍然有成本。 |
| 通用人工智慧（AGI） | 一個寬泛的能力目標。不是價格觀測，也不是本文的結果。 |
| 直接反彈 | 當某項服務的有效價格下降時，對同一服務的額外使用（Gillingham、Rapson 和 Wagner）。 |
| 建模 / 模擬 / 板上實測 | 公式、程式執行或儀表。本文的新數字不屬於這三類中的任何一類；其經驗內容是對已發表序列與檔案的引用。 |

範圍。第 2 節回顧飽和理論、任務自動化、注意力市場、技術週期證據與推理價格。第 3 節寫出各個謂詞，並說明哪些未作估計。第 4 節列出依賴於引用的論斷，並把它們與設計規則分開。第 5 節回應反彈、照護成本與軍事需求。第 6 節列出效度威脅。

<div id="1-introduction" class="anchor-alias" aria-hidden="true"></div>

## 1. 引言

一條對“智慧”具有恆定正斜率的需求曲線，會在一項工作完成之後仍然建議更多席位、更多詞元和更多智慧體。這一建議是一種建模選擇。它不是關於工作的定理。標準的消費者理論允許邊際效用下降並越過零。如果一項雜務有完成性謂詞，相關的問題就是：更多的模型輸出是否會改變該謂詞。如果不會，額外的輸出就是一種成本，在已寫下的目標上沒有任何增量。

最近的價格證據所指的方向與合成稀缺相反。Epoch 的序列顯示，達到某一給定基準效能的貨幣價格正在快速下降。開放權重與型別化決策程式（包括 System One）是另外的途徑，使一個原本稀缺的生成步驟變得便宜。那些把一項已關閉的雜務仍按合成稀缺來定價的團隊，使用的是一個過時的約束。

不能從價格序列推出的約束是物理的和制度的。計算會耗散能量。Horowitz（2014）記錄了資料移動與儲存器在實際 CMOS 能耗中占主導地位，其量級遠高於 Landauer 的理想擦除界。執行器不是詞元。簽名、臨床交接和一筆付款，都不會因為再取樣一段文字而被撤回。Baumol（1967）說明了生產率增長緩慢的部門如何吸收不斷上升的支出份額。Acemoglu 和 Restrepo（2019）把自動化建模為任務替代，加上可能出現的新任務創造。這些結果都沒有說語言模型會終結成本病。它們確實說明，“更多能力”不足以描述價值。

本文的正面論斷是定義性的和文獻性的。飽和是一個自洽的物件。已發表的推理價格已經急劇下降。參與度指標不是完成性指標。“不要花費”的停止點與“不要動作”的停止點是不同的謂詞。反面論斷同樣重要。本文不識別結構性需求系統，不估計反彈，也不報告實測能量。

<div id="2-related-work" class="anchor-alias" aria-hidden="true"></div>

## 2. 相關工作

<div id="21-satiation-and-bliss-points" class="anchor-alias" aria-hidden="true"></div>

### 2.1 飽和與極樂點

Andersen（2001）在結構變遷的演化模型中處理飽和，而不是把它當作一種口頭偏好。對本文而言，持久的要素是經濟學上的那一點：對一種商品的邊際估值可以降到零。教科書中的極樂點使其幾何結構變得明確。對於商品組合 `x*`，效用在某一座標上超過 `x*` 後不再增加，而一個光滑的表示在那裡可以有負的邊際效用。一個二次函式的例子，`U(x) = -a (x - x*)^2`，其中 `a > 0`，在 `x*` 處取得最大值，越過該點後導數為負。這個函式是用於講授定義的模型。它在本研究中並未擬合到任何智慧體日誌上。本文不報告任何係數 `a`。

操作性的轉譯需要一個謂詞，除非有人把它陳述出來，否則模型並不知道它。當回合 `z` 的書面完成性檢驗成立時令 `C(z) = 1`，否則為 0。在該回合上飽和，意味著存在一個時刻 `t*`，使得 `C` 在 `t*` 處為 1，並且對之後的所有呼叫，`C` 的任何子句都不會由假變真。撤銷 `C` 的呼叫屬於損害而非價值。第 3.1 節陳述了同一條規則。內部事件**經濟完成**是 `C` 變為 1 的時刻；本文把這一事件稱為任務完成。這是一個定義。只有在擁有一個帶標註的回合集合，以及一個其錯誤被計數的檢測器時，它才成為經驗論斷。第 4 節不包含這一計數。

Keynes 在 1930 年劃出了同一條界線。他把需要分為絕對需要，即無論他人擁有什麼都會感到的需要，以及相對需要，即因為滿足它能使我們高於他人才會感到的需要。他認為絕對需要是可以被滿足的。完成性謂詞就是一項任務的絕對需要，被寫了下來。相對的和開放式的欲求沒有這樣的謂詞，第 5.2 節把它們排除在論斷之外。

<div id="22-tasks-displacement-and-cost-disease" class="anchor-alias" aria-hidden="true"></div>

### 2.2 任務、替代與成本病

Baumol（1967）分析了不平衡增長。如果一個部門的生產率上升而另一個部門沒有，停滯部門的相對成本就會上升，即使其數量增長緩慢，它也可能主導支出。醫療、教育與現場表演是常見的例子。後來的衛生經濟學論文對其幅度與機制有所爭論。本文把 Baumol 用於一條否定性的指示：不要從詞元價格的下降推斷照護已經變成了一種軟體商品。在通常的制度意義上，照護仍然依賴於時間、信任與法律責任。一個文件模型可以增加記錄在案的活動，這是一種與 Baumol 相關的含混：被測量的產出可以變動，而照護謂詞並不變動。

與 David Autor 相關的勞動經濟學文獻把工作分解為機器可能執行、也可能不執行的任務。本文所依據的表述是 Acemoglu 和 Restrepo（2019），“Automation and New Tasks: How Technology Displaces and Reinstates Labor”，Journal of Economic Perspectives 33(2)，<https://www.aeaweb.org/articles?id=10.1257/jep.33.2.3>。他們認為，替代會降低勞動的任務份額，而新任務可以使其恢復。一個面向完成性的停止點更接近於完成一項任務，而不是創造一項新的參與型任務。一個沒有停止點的智慧體迴圈，可以在沒有生產率增益的情況下提高活動指標。這種可能性與他們關於弱自動化的警告是一致的。

<div id="23-attention-and-engagement" class="anchor-alias" aria-hidden="true"></div>

### 2.3 注意力與參與度

Wu 的著作 “The Attention Merchants”（出版社頁面：<https://www.penguinrandomhouse.com/books/234876/the-attention-merchants-by-tim-wu/>）描述了收割注意力並將其轉售的企業。Center for Humane Technology 關於注意力經濟的概述（<https://www.humanetech.com/youth/the-attention-economy>）是對同一模式的倡導性總結，而不是一項試驗。這裡使用的推論是有限的。如果一個產品的目標是任務時長，那麼一個在 `C = 1` 之後仍然繼續的會話可能看起來是成功的。如果目標是 `C`，同一個會話就是浪費或損害。在詞元日誌中，這兩個目標在觀測上並不等價。本文中沒有任何實驗估計福利差距。

<div id="24-historical-cycles" class="anchor-alias" aria-hidden="true"></div>

### 2.4 歷史週期

技術市場常常呈現投機階段、使用階段和之後的商品化階段。證據並不均衡。

Quinn（2019），“Technological revolutions and speculative finance: evidence from the British Bicycle Mania”，Cambridge Journal of Economics 43(2)，271-294，<https://doi.org/10.1093/cje/bey029>，研究了 1895 年至 1900 年腳踏車公司的股價。股價上漲超過 200%，隨後下跌超過 75%。該論文的結果關乎投機金融與基本面，而不是關於家庭層面一個經過測量的“腳踏車已足夠”謂詞。用它來描繪競賽階段的金融是有依據的。把它當作交通飽和的證明則沒有依據。

汽車、定期航空與電視在日常意義上擁有類似商品的市場：二手車輛、經收益管理定價的座位，以及作為內容投入品出售的面板。這些行只作歷史參照。它們不是迴歸。放松管制之後航空公司的收益管理是針對一個座位的定價制度，這是座位商品市場存在的證據，而不是旅客的出行需求已在全球飽和的證據。

Pew Research Center 的移動裝置情況說明（<https://www.pewresearch.org/internet/fact-sheet/mobile/>）是本文用於手機的普及飽和來源。專案檔案記錄了在 2024 年和 2025 年的情況說明讀數中，美國智慧手機擁有率接近 91%。引用這一數字的讀者應當開啟實時頁面，因為情況說明會被修訂。高擁有率是擴散的證據。它本身並不是“再多一個手機攝像頭的邊際價值為零”的證據。

數字雜務這一行，是本文用價格序列而非類比來辯護的那一行。見第 4.2 節。

<div id="25-inference-prices-and-open-weights" class="anchor-alias" aria-hidden="true"></div>

### 2.5 推理價格與開放權重

Epoch AI（2025），“LLM inference price trends”，<https://epoch.ai/data-insights/llm-inference-price-trends>，報告在該說明所涉及的各項基準上，固定效能下的價格每年下降約 9 倍到 900 倍。Emberson 和 Roodman 為 Epoch AI 撰寫的（2026）“The plunging price of thought”，<https://epoch.ai/publications/the-plunging-price-of-thought>，報告自大約 2023 年以來，達到給定效能的成本每季度下降約 47%，概括為每年約 13 倍，在前沿附近更快。這些是作者對其資料的總結。本文不重新估計該指數。經濟學上的解讀是狹窄的：對於固定的已測效能，合成的貨幣價格一直在快速下降。如果需求有彈性，下降的供給價格會改變需求量。它不會創造新的完成性謂詞，也不會把能量價格設為零。

System One 類工具作為一種機制是相關的，它能在具有已知選項集合的決策問題上進一步壓低價格。System One 模型在一次前向傳播中為每個允許的選項返回一個型別化答案和一個機率，不產生自由文字。TypeSafe AI 以其託管的 Jev 模型為這一類別命名（2026 年 9 月 15 日）。隨後出現了開放模型，其中包括 Convai Innovations 的 Laya。System One 模型負責提議。它不是完成性評估。

“前沿能力大約六個月後會到達更便宜的裝置”這一規劃經驗法則，並不是本文所引任何來源中經過測量的常數。蒸餾、量化與查表推理（Ma 等，2024；Wei 等，2024）是已發表的機制，藉助它們，某一給定能力可以遷移到更便宜的硬體上。遷移速度是每一對模型各自的經驗問題。

<div id="26-physical-cost" class="anchor-alias" aria-hidden="true"></div>

### 2.6 物理成本

Landauer（1961）給出了擦除的界。Bennett（1973）表明，可逆計算在理論上可以避開該界。Horowitz（2014）是關於 CMOS 的實踐性表述：每次操作的能量與資料移動的能量決定了設計約束，對於不可逆 CMOS 邏輯，其量級比 `kT ln 2` 高出許多個數量級。在 $T = 300$ K 時，該界為每個被擦除位元 $k_B T \ln 2 \approx 2.87 \times 10^{-21}$ J，其中 $k_B = 1.380649 \times 10^{-23}$ J/K。

Goldman Sachs 發表過一份題為 “Gen AI: Too Much Spend, Too Little Benefit?” 的研究報告（<https://www.goldmansachs.com/insights/top-of-mind/gen-ai-too-much-spend-too-little-benefit>）。一份重要的賣方報告質疑基礎設施支出相對於收益是否過多，這一點本身是一個檔案事實。報告中的美元數字在此不予引用，因為賣方估計值不是科學的能量核算。

<div id="3-definitions-and-methods" class="anchor-alias" aria-hidden="true"></div>

## 3. 定義與方法

<div id="31-predicates" class="anchor-alias" aria-hidden="true"></div>

### 3.1 謂詞

設一個回合是一串模型呼叫或工具呼叫 `z_1, ..., z_T`，連同一個面向人的狀態。完成性謂詞 `C` 把回合字首對映到 `{0, 1}`。下面是一些無需模型評分即可寫出的例子：

- 工作：測試透過且改動已合併；或賬目差異為零；或報告的必填欄位已填寫且報告已提交。
- 照護：用藥清單與來源一致，接收方臨床人員已拿到記錄，並且機構標記為關鍵的安全核查項均為真。

`C` 不是機率。一個輸出分數的檢測器，仍然需要一個閾值和一張錯誤表，才能成為第 4 節所缺實驗意義上的謂詞。

時刻 `t*` 處的內部事件**經濟完成**，意味著對所選檢驗而言，在 `t*` 之前的字首上 `C = 0`，而在 `t*` 處 `C = 1`。本文把目錄中的這一層稱為**任務完成**。相對於模型呼叫的飽和，意味著對所有 `t > t*`，額外的呼叫都不會把 `C` 的任何子句由假變真。撤銷 `C` 的呼叫屬於損害而非價值。這個定義並不是說人總是知道 `t*`。它說的是，如果沒有寫下任何 `C`，飽和論斷就還不是關於該產品的陳述。

邊際免費是關於貨幣價格的陳述。設 `p_t(q)` 為合成服務 `q` 在日期 `t` 的價格。存檔的價格證據是：對固定的基準效能，`p_t` 以 Epoch 所報告的速率下降。邊際免費意味著 `p_t` 低到這樣的程度，以至於席位許可已難以解釋該雜務的成本。它並不意味著功率對時間的積分為零。

因此，一條停止規則可以有兩類原因：經濟原因（謂詞成立，或達到預算或策略限制）與物理原因（達到安全或能量限制）。這兩類是不同的謂詞，應當記錄為不同的原因。

<div id="32-what-was-done-in-this-study" class="anchor-alias" aria-hidden="true"></div>

### 3.2 本研究做了什麼

本研究是一項結構化的閱讀。資料來源是專案在 2026 年 9 月 29 日至 30 日核對過的引用主幹，以及關於飽和的筆記。第 3.3 節列出那些能使操作性定義成為經驗性定義的測量。

第 4.10 節中的設計規則是以這些定義為條件的建議。它們不是經過估計的處理效應。讀者可以拒絕某條規則而不拒絕 Epoch 的價格序列，也可以接受價格序列而不接受某項產品建議。

<div id="33-measurements-specified-and-not-taken" class="anchor-alias" aria-hidden="true"></div>

### 3.3 已規定但尚未進行的測量

**謂詞是內生的。** Witt（2001）認為欲求是習得的，因此完成性謂詞 $C(z)$ 可能隨價格下降而逐步抬高。因此，一項跨越價格變化的飽和研究必須在價格變化之前，在其預註冊中凍結 $C(z)$，並把謂詞的任何變化作為單獨的處理來報告。

**H1 現在就可以從公開資料中讀出。** Chen 等人（2024）測量了在第一個正確答案之後所花費的詞元；Cuadron 等人（2025）對智慧體軌跡中的過度思考進行評分；Bai、Huang 和 Wang（2026）發現，在智慧體程式設計中，同一任務的詞元用量在不同執行之間相差可達 30 倍。把本文的 $C(z)$ 事後應用於這些軌跡，可以得到一個探索性的 H1 估計值，並標註為探索性。這是下一項測量。

**詞元與焦耳。** H1 和 H2 以詞元來表述；本文的論點以焦耳來表述。Masanet 等人（2020）發現，2010 年至 2018 年資料中心的計算量增長了約六倍，而能耗的增長要小得多，因此詞元彈性不等於能量彈性。每個假設都應以兩種單位報告，並註明資料所識別的是哪一種單位。

1. 分賬。對每個回合，分別對 `t <= t*` 的呼叫和 `t > t*` 的呼叫求和其解析能量，或日後求和其板上實測能量。只有當完成後的積分被估計出來時，該雜務上的直接反彈才是可見的。本倉庫不包含這一劃分。
2. 檢測器錯誤。在一個帶標註的語料庫上，統計誤判完成（某個子句為假時卻宣佈謂詞為真）和誤判繼續（`C` 為真而系統仍在繼續呼叫）。本文不公佈任何比率。
3. 照護交接。到達安全狀態的時間以及一份交接核查清單，與會話時長相對照。未測量。
4. 細分表。哪些產品具有簡短的 `C`，哪些是開放式研究或對抗性競賽。未估計。軍事情形在第 5 節被排除在飽和論斷之外，而不是被強行納入其中。
5. 實測能量。在一個明確陳述的工作負載上使用外接功率計。尚未完成。

在這些測量存在之前，關於“過量焦耳”的句子都是假設。關於 Epoch 價格的句子是引用。

<div id="34-illustrative-episodes-not-data" class="anchor-alias" aria-hidden="true"></div>

### 3.4 說明性回合，而非資料

支援服務檯。完成性：客戶的問題已解決，回覆已傳送，工單狀態為 Done。更多草稿不會改變 `C`。詞元計數器仍然可以繼續遞增。這個回合是為展示變數而構造的例子。它不是來自某個服務檯的樣本。

照護交接。完成性：關鍵欄位已填寫，用藥清單已核對，接收方已確認，當事人處於安全狀態。會話時長是另一個變數。這個回合是構造的。本文沒有分析任何醫院資料集。

程式設計雜務。完成性：產物與一個書面判定器（測試，或逐位精確檢查）相符。重新生成一個已經透過的產物不會提高 `C`。

<div id="28-fidelity-criteria-and-stop-rules" class="anchor-alias" aria-hidden="true"></div>

<div id="36-fidelity-criteria-and-stop-rules" class="anchor-alias" aria-hidden="true"></div>

### 3.6 保真度準則與停止規則

Shannon（1959）定義了率失真函式：在期望失真不超過所選保真度的前提下，所需的最小描述速率。其物件是在使用者陳述的約束下的通訊。它不是智慧的需求曲線。與本文的相似之處僅是結構上的。完成性謂詞 `C` 是一種硬保真度：所陳述的子句要麼成立，要麼不成立。語言模型的損失更接近於在訓練分佈上的平均失真。損失的下降，以及在固定基準下價格的下降，可以被解讀為沿著一條速率與資源曲線的移動，即 Kaplan 等（2020）和 Hoffmann 等（2022）為訓練所估計的那類曲線。這種移動並不會為某項具體雜務選定 `C`。把基準失真與雜務完成性混為一談，正是為已關閉的工作制定無上限席位計劃背後的範疇錯誤。

如果讀者想了解正式的推導，Cover 和 Thomas（2006）是進入率失真理論的教科書路徑。本文藉助保真度這一概念的存在，把兩個數分開：一個總能再改進一點點的分數，以及一個已經為真的謂詞。

<div id="29-rebound-taxonomy-without-a-new-estimate" class="anchor-alias" aria-hidden="true"></div>

<div id="37-rebound-taxonomy-without-a-new-estimate" class="anchor-alias" aria-hidden="true"></div>

### 3.7 反彈的分類，不作新的估計

反彈的經典文獻是 H2 的框架。Khazzoom（1980）表明，強制性的能效標準可以提高對該服務的使用；Brookes（1990）在整個經濟的層面上提出了同樣的論點；Saunders（1992）在新古典增長模型中推導了相應條件。Sorrell 和 Dimitropoulos（2008）給出了微觀經濟學定義及其侷限。Brockway、Sorrell、Semieniuk、Heun 和 Court（2021）回顧了證據，發現全經濟反彈可能侵蝕一半以上的預期節能量。任務飽和與這一發現並不矛盾。它是按任務計的停止點，而 H2 的總體反彈才是經典文獻的證據所適用之處。照明是用來檢驗它的歷史案例：Fouquet 和 Pearson（2006）追溯了英國七個世紀以來光的價格與使用，Tsao 等人（2010）發現光的使用隨效率提高而上升，這是一種可飽和但反彈很大的服務。

Gillingham、Rapson 和 Wagner 關於反彈的綜述，區分了被一句口號混為一談的各個渠道。直接反彈是當同一服務的有效成本下降時對它的額外使用。間接反彈是把節省下來的資源花在其他服務上。全經濟反彈透過價格與增長發揮作用。該綜述的政策領域是能源效率，而不是詞元。儘管如此，這一分類仍可作為關於識別的警示而遷移過來。`p_t` 的一次測得下降（論斷 S-2）本身並不能識別這三個渠道中的任何一個。在一項 `C` 已經為真的雜務上出現直接反彈，要求買方仍在為不改變 `C` 的呼叫付費。當新任務出現時，間接渠道與全經濟渠道可能很大（Acemoglu 和 Restrepo，2019）。一篇只報告一個彈性並稱之為“那個反彈”的論文，其設定是不充分的。本文不報告任何彈性。

這一模式由來已久。Jevons 在 1865 年論證，更高效的蒸汽機會提高而不是降低英國的煤炭總用量。Alcott 追溯了這一論證及其後的爭論（*Ecological Economics* 54(1)，2005）。Nordhaus 測量了一個多世紀以來計算的價格，發現它下降了許多個數量級，而計算總量卻在上升（*Journal of Economic History* 67(1)，2007）。智慧體工作負載已經顯示出使用這一側的情況。Anthropic 的工程團隊報告，就其自身系統而言，智慧體使用的詞元約為一次聊天互動的 4 倍，多智慧體系統約為 15 倍（2025 年 6 月 13 日）。這一數字由運營方報告，未經審計。它與“隨著任務形態的改變，每項任務的需求胃口上升”相一致，而這正是第 3.3 節的分賬必須與完成後的浪費區分開來的東西。

<div id="210-scarce-joules-and-the-economic-stop-20252026-peers" class="anchor-alias" aria-hidden="true"></div>

<div id="210-scarce-joules-and-the-economic-stop-2025-to-2026-peers" class="anchor-alias" aria-hidden="true"></div>

<div id="38-scarce-joules-and-the-economic-stop-2025-to-2026-peers" class="anchor-alias" aria-hidden="true"></div>

### 3.8 稀缺的焦耳與經濟停止點（2025 年至 2026 年的同類研究）

Epoch 的價格序列（S-2）顯示合成在貨幣上變得更便宜。最近關於能量的出版物顯示，焦耳仍然稀缺，而且在總量上往往還在增長。

Chung、Wu、Ma 和 Chowdhury（arXiv:[2601.22076](https://arxiv.org/abs/2601.22076)，2026）在 1,858 種配置上診斷推理能耗：僅任務型別一項就能使 LLM 每次響應的能耗變化約 25×；影片生成的能耗可比影象高出兩個數量級。*Joule* 文章 “Energy use of AI inference, efficiency pathways, and test-time scaling”（[cell.com/joule/fulltext/S2542-4351(26)00114-5](https://www.cell.com/joule/fulltext/S2542-4351(26)00114-5)，2026 年 4 月 22 日線上發表）估計，經過最佳化的前沿規模查詢的中位能耗低於一瓦時，同時報告長推理與智慧體查詢可使能耗提高一個數量級以上；8 到 20× 的效率提升已在視野之內，但並不是免費的焦耳。Luccioni、Strubell 和 Crawford（FAccT 2025）（[doi:10.1145/3715275.3732007](https://doi.org/10.1145/3715275.3732007)）警告，沒有停止點的效率提升可能放大總支出（Jevons）。Epoch AI 的能源概述（[epoch.ai/publications/ai-energy](https://epoch.ai/publications/ai-energy)，2026 年 7 月更新）把適度的單次查詢成本與快速倍增的資料中心總功率區分開來。

**對本文的解讀。** 邊際免費是關於貨幣價格的陳述。稀缺的焦耳是物理陳述。操作性的停止點是任務完成：當 `C(z) = 1` 時，更多的合成不會提高書面目標，而基於預算或策略理由的停止就是成功。估計值不是實測能量。

<div id="36-protocol-for-a-done-detector-study-not-executed" class="anchor-alias" aria-hidden="true"></div>

<div id="39-protocol-for-a-done-detector-study-not-executed" class="anchor-alias" aria-hidden="true"></div>

### 3.9 完成檢測器研究的方案（未執行）

下面的方案是一種針對未來測量的方法。其中沒有任何步驟已被執行。寫下它，是為了讓所缺的結果有一個退出準則，而不是一句口號。

總體。回合取自同一個產品介面，而不是開放式研究與工單關閉的混合。每個回合都有一個寫成文字的 `C`，包含有限個子句，每個子句都能由一個未操作該模型的人觀察到。目標樣本量是一項設計選擇；本文並不假裝做過功效計算。第一張可用的表需要足夠的正例和負例，使得一個比率不只是一則軼事。本檔案不包含這張表。

標註。兩名標註者在系統第一次宣佈完成時，以及在會話結束時，分別把每個子句標為真或假。分歧經裁定並計數。檢測器的決策與標註分開記錄。

主要比率。

- 誤判完成：系統宣佈 `C = 1`，而某個關鍵子句為假。
- 誤判繼續：所有關鍵子句均為真，而系統仍發出更多的模型呼叫或工具呼叫。
- 會話時長與呼叫次數是協變數，不是終點指標。

次要劃分，僅當存在能量賬目時進行。分別對經裁定的 `t*` 之前和之後的呼叫求和能量，無論是解析能量還是板上實測能量。在給出數字的同一句話中註明測量類別。OpCounter 的解析總量不能替代儀表，也不能與 Horowitz 的表格相比較。

排除。沒有書面 `C` 的回合不被標為“未飽和”。它們不在範圍之內。對抗性回合不在飽和終點指標的範圍之內；如果存在證書，它們仍可以就物理拒絕進行評分。

方案的失敗。如果標註者無法就子句達成一致，說明謂詞並沒有被寫出來。如果系統沒有宣佈完成的事件，誤判繼續就無法識別。釋出一份模型排行榜來代替這兩個比率，並不等於執行了本方案。

<div id="37-a-numerical-illustration-of-a-bliss-point-model-not-a-fit" class="anchor-alias" aria-hidden="true"></div>

<div id="310-a-numerical-illustration-of-a-bliss-point-model-not-a-fit" class="anchor-alias" aria-hidden="true"></div>

### 3.10 極樂點的數值示例（模型，而非擬合）

令一個座標 `x` 為單項雜務上的模型呼叫次數，並設

```text
U(x) = -(x - 4)^2
```

用於一項其構造的最大值位於四次呼叫處的雜務。於是 `U(0) = -16`，`U(4) = 0`，`U(8) = -16`。邊際效用為 `dU/dx = -2(x - 4)`，在 4 之前為正，在 4 處為零，在 4 之後為負。這個示例使用整數，使符號的變化無需擬合即可看見。選取 4 時沒有使用任何資料集。用另一個整數替換 4 會移動峰值，但不會改變定義。一個等於 `x` 的產品指標會把 `x = 8` 排在 `x = 4` 之上。一個等於 `U` 的產品指標則相反。論斷 S-3 就是這種非同一性，在這裡體現於一個完全確定的玩具函式中，在第 3.4 節則體現於構造的回合中。兩者都不是針對某家企業的福利估計。

可以附加詞元價格而不混淆單位。假設一次呼叫的貨幣成本為 `p`，買方支付 `p * x`，而價值遵循 `U`。買方剩餘的代理量 `U(x) - p x` 對任意 `p >= 0` 仍有一個有限的最大化點。`p` 的下降會移動這個最大化點，這正是該玩具模型上的反彈邏輯，而最大化點依然有限。這個玩具模型並不說明任何真實買方的最大化點位於何處。它阻斷的是“更低的 `p` 會消除最大值”這一推論。

圖 1 畫出了這個玩具模型以及另一個獨立的總體論斷。

![左：極樂點的模型示意。價值 U(x) 等於 x 減 4 的平方的相反數，並繪出價格為 0、2 和 4 時的剩餘 U 減 p 乘以 x；最大化點分別為 4 次、3 次和 2 次呼叫，在每個價格下都是有限的。右：總體反彈的示意圖，更低的價格開啟更多工，而每項任務仍在其自身的謂詞處停止。](/figures/satiation/satiation-rebound.svg)

*圖 1. 任務飽和與總體反彈。本節玩具模型的模型示意，而非擬合：$U(x) - p\,x$ 的最大化點為 $x = 4 - p/2$，在每個價格下都是有限的。右側面板是示意圖；本文不估計任何反彈。另提供 [PNG 副本](/figures/satiation/satiation-rebound.png)。*

<div id="38-reason-codes-as-a-partition-not-a-welfare-function" class="anchor-alias" aria-hidden="true"></div>

<div id="311-reason-codes-as-a-partition-not-a-welfare-function" class="anchor-alias" aria-hidden="true"></div>

### 3.11 原因碼是一種劃分，而非福利函式

令 `R` 為一條軌跡上拒絕程式碼的集合。按照模式中的分類法，把 `R` 劃分為 `R_econ = {policy, budget_exceeded}` 和 `R_phys = {lut_veto, energy_veto, cbf_veto}`。日後若增加其他程式碼，必須先以書面形式歸類，然後才能計數。一個軌跡區間只有在 `C` 已為 1 且程式碼屬於 `R_econ` 時，才計入完成後的經濟拒絕。只要程式碼屬於 `R_phys`，無論 `C` 是否為 1，它都計入物理拒絕。完成之後的一次不安全動作同時屬於兩種情形，應當在兩列中都計數，而不是取平均。MCP 演示中的不可逆拒絕是一個物理例子：能量程式碼與屏障程式碼，執行器呼叫次數為 0。它不是 `R_econ` 的例子。將來一個在補丁合併之後出現 `policy` 的回合，才是經濟的例子。本倉庫不包含那樣的回合。這一劃分說明了它將如何被評分。


<div id="4-evidence" class="anchor-alias" aria-hidden="true"></div>

## 4. 證據

<div id="41-claim-s-1-satiation-is-a-defined-economic-object" class="anchor-alias" aria-hidden="true"></div>

### 4.1 論斷 S-1。飽和是一個有定義的經濟物件

Andersen（2001），<https://doi.org/10.1007/PL00003852>，以及第 2.1 節中教科書式的極樂點構造支援 S-1。該論斷是理論性的。它不是本研究中任何使用者群體經過測量的效用函式。

<div id="42-claim-s-2-published-inference-prices-fell-sharply-at-fixed-performance" class="anchor-alias" aria-hidden="true"></div>

### 4.2 論斷 S-2。在固定效能下，已發表的推理價格急劇下降

由 Epoch AI（2025）以及 Emberson 和 Roodman（2026）支援，其幅度以這些說明所陳述的為準（第 2.5 節）。該論斷關乎這些作者所釋出的價格指數。它不是說每個組織的賬單都下降了 13 倍，也不是關於瓦特的論斷。

<div id="43-claim-s-3-engagement-variables-are-not-the-completeness-predicate" class="anchor-alias" aria-hidden="true"></div>

### 4.3 論斷 S-3。參與度變數不是完成性謂詞

由第 3.1 節的定義以及注意力文獻對任務時長目標的描述支援（Wu；Center for Humane Technology 的概述）。本文不主張任何關於福利損失的因果估計。其邏輯論斷是變數之間的非同一性：詞元數量可以增加，而 `C` 保持不變。第 3.4 節中構造的回合是非同一性的示例，而不是資料集。

<div id="44-claim-s-4-bicycle-mania-prices-detached-from-a-simple-fundamental-story" class="anchor-alias" aria-hidden="true"></div>

### 4.4 論斷 S-4。腳踏車狂熱時期的股價脫離了簡單的基本面敘事

由 Quinn（2019）支援：1895 年至 1900 年，腳踏車股價上漲超過 200%，隨後下跌超過 75%，在該論文的檢驗中，這既不能完全由基本面解釋，也不能由簡單的風險轉移解釋。論斷到此為止。它並不量化家庭對腳踏車的飽和。

<div id="45-claim-s-5-us-smartphone-ownership-is-high-in-the-cited-fact-sheet" class="anchor-alias" aria-hidden="true"></div>

### 4.5 論斷 S-5。在所引情況說明中，美國的智慧手機擁有率很高

專案檔案對 Pew 移動裝置情況說明的讀數是：2024 年和 2025 年兩行的擁有率接近 91%。本文所用的論斷是這一量級的擴散，前提是實時頁面與檔案一致。這是關於擁有率的普及飽和事實，不是對極樂點的估計。

<div id="46-claim-s-6-care-is-not-priced-as-a-pure-software-good-by-the-baumol-framework" class="anchor-alias" aria-hidden="true"></div>

### 4.6 論斷 S-6。在 Baumol 框架下，照護不被定價為純軟體商品

Baumol（1967）提供了框架。Acemoglu 和 Restrepo（2019）提供了任務的語言。該論斷是：當詞元價格下降時，這些框架並不意味著照護在勞動、信任或法律責任上的要求就此終結。該論斷不是對醫療支出的預測。

<div id="47-claim-s-7-a-sell-side-note-questions-spend-versus-benefit" class="anchor-alias" aria-hidden="true"></div>

### 4.7 論斷 S-7。一份賣方報告質疑支出與收益之比

第 2.6 節提到的 Goldman Sachs 頁面確實存在，並在其標題中提出了這個問題。

<div id="49-claim-s-9-physical-law-is-not-priced-to-zero-by-epoch" class="anchor-alias" aria-hidden="true"></div>

### 4.9 論斷 S-9。Epoch 並未把物理定律的價格降為零

Landauer（1961）和 Horowitz（2014）支援理想擦除界與 CMOS 實踐之間存在永久性的差距。S-9 只是說，引用 Epoch 並不能免除對 Landauer 的引用。

<div id="410-design-rules-marked-as-design" class="anchor-alias" aria-hidden="true"></div>

### 4.10 設計規則，標明為設計

如果接受這些定義，並希望產品最佳化的是 `C` 而不是詞元，這些規則就隨之成立。它們不是效應。

1. 在增加模型容量之前寫下 `C`。
2. 當 Epoch 類序列與開放權重適用於某項雜務時，把合成價格溢價視為暫時的。
3. 不要把建模或模擬得到的能量描述為實測能量。
4. 一旦雜務本身就是產品，就應優先選擇帶有錯誤表的 `C` 檢測器，而不是未經標註地擴大模型規模。
5. 在任何不可逆動作之前，要求一項單獨的物理安全檢查。
6. 當劃分存在時，分別報告完成之前與完成之後的能量。它目前還不存在。
7. 不要把飽和謂詞應用於對抗性競賽或軍事競賽（第 5.3 節）。
8. 如果產品的目標是注意力，就明說。此時完成性論斷不適用。

路線圖的否決檢驗，同樣屬於設計：一個為具有簡短 `C` 的雜務假定無界需求的計劃；一個需要合成永久稀缺、且沒有任何物理或法律責任楔子的定價；一個只使用置信度字串的安全敘事；一個抹去焦耳的“免費”主張；一個沒有 `C` 的智慧體迴圈。

<div id="411-what-would-be-a-result-and-is-not" class="anchor-alias" aria-hidden="true"></div>

### 4.11 什麼才算結果，而本文沒有

一張誤判完成率與誤判繼續率的表。一條 `t*` 之後呼叫次數的時間序列。在一個明確陳述的工作負載上的一次能量儀表讀數。一個結構性的反彈估計。在一項已飽和雜務上估計出的 AGI 價格溢價。這些都沒有出現在第 4 節所支援的論斷之中。


<div id="412-non-identity-stated-as-a-comparison-of-objectives" class="anchor-alias" aria-hidden="true"></div>

### 4.12 非同一性，表述為目標之間的比較

令 `x` 為呼叫次數，`s` 為會話時長，`J_pre` 與 `J_post` 為經裁定的完成之前與之後的能量，`C` 為謂詞。下列蘊含關係是定義性的。

| 觀測 | 並不意味著 |
|-------------|----------------|
| `x` 增加了 | `C` 增加了 |
| `s` 增加了 | 福利增加了 |
| `p` 下降了（S-2） | `J_post = 0` |
| `C = 1` | 檢測器的錯誤率已知 |
| 手機擁有率很高（S-5） | 再多一次模型呼叫的邊際價值為零 |
| 腳踏車股價經歷了繁榮與崩潰（S-4） | 家庭達到了交通方面的極樂點 |

右側一列是本文拒絕作出的推論清單。左側每一項觀測，要麼是第 4 節中的一條引用，要麼是第 3 節中的一個變數。這張表是把討論壓縮成的一項核查。一個斷言右側論斷的句子，已經離開了證據。

<div id="5-discussion" class="anchor-alias" aria-hidden="true"></div>

## 5. 討論

<div id="51-rebound-the-central-identification-problem" class="anchor-alias" aria-hidden="true"></div>

### 5.1 反彈：核心識別問題

有三項結果限制了自然實驗。Gundlach 等人（2025）發現，固定基準效能下的價格下降很快，而前沿價格並未下降；Du（2026）在價格演變中發現了結構性斷點與推理溢價，因此降價是與模型變化捆綁在一起出現的。Anthropic 的 Economic Index（2025 年 9 月）報告，在不同任務之間，成本每上升 1%，使用頻率就下降 0.29%，這是一個缺乏彈性的橫截面數字，而不是隨時間變化的價格變動。提供方層面的設計無法識別市場層面的反彈；該設計需要市場層面的價格與數量。

Gillingham、Rapson 和 Wagner 綜述了能源效率政策帶來的反彈。其機制是剩餘的需求彈性。如果合成的貨幣價格下降，在買方仍然看重再多一個單位的地方，使用量就會上升。在一項已關閉雜務的極樂點上，價值對該雜務上更多合成的直接導數不為正，因此該雜務上的直接反彈並不被蘊含。間接反彈、新任務與注意力的轉移仍可能存在。Acemoglu 和 Restrepo 的新任務邊際，是數量可能重新出現的一個地方。因此，論斷 S-2 並不意味著計算有一個全域性上限。它只意味著相對於一個明確陳述的 `C` 存在上限。否認全域性反彈需要第 3.3 節的劃分和一個需求系統。本文並不否認全域性反彈。它拒絕把“Jevons”當作不寫 `C` 的理由。

兩個假設使這一問題變得可檢驗。

- **H1. 完成後的花費。** 在 `C(z) = 1` 之後所花費的智慧體計算所佔的比例，即 `t > t*` 的焦耳或呼叫佔該回合全部焦耳或呼叫的比例，可測量地高於零。H1 是完成性停止點所消除的直接浪費。它可以從智慧體日誌中估計，只要每個回合都有一個經過標註的 `t*`（第 3.3 節，第 1 項）。
- **H2. 任務中的 Jevons。** H2 是 Khazzoom（1980）的直接反彈彈性，針對任務來表述。當合成價格下降時，所執行任務數量的彈性超過每項任務花費的下降。於是，即使每項任務都已飽和，總花費仍會上升。H2 是總體反彈。

**識別。** H1 不需要價格變動：只需要一個帶標註的語料庫、第 3.3 節第 2 項中的檢測器錯誤率，以及分賬。H2 需要外生的價格變化。提供方在固定模型質量下、於已知日期宣佈的降價，就是自然實驗。其設計是一個賬戶面板，記錄每次降價前後的支付價格、開啟的任務、每項任務的呼叫次數，以及每個回合的完成性標註。把使用了重新定價模型的賬戶，與使用價格未變模型的賬戶相比較，就能分別得到任務數量彈性和每項任務花費響應的雙重差分估計。每項任務的花費可以下降，而任務數量上升。兩個數字都需要。完成性停止點是關於前者的論斷。Jevons 是關於後者的論斷。本文對兩者都未作估計。

<div id="52-status-and-creative-goods" class="anchor-alias" aria-hidden="true"></div>

### 5.2 地位商品與創意商品

有些商品之所以有價值，恰恰是因為它們沒有完成：地位、開放式的藝術、其 `C` 不是有限核查清單的研究。第 3.1 節的定義並不把極樂點強加於這些商品。它強加的是一種細分。一項有限的雜務與一種開放式的實踐可以由同一家企業出售，但不應共享同一個需求假設。把一項有限的雜務當作開放式的能力競賽來定價，是一種範疇錯誤，而不是關於 AGI 的發現。

<div id="53-adversarial-demand" class="anchor-alias" aria-hidden="true"></div>

### 5.3 對抗性需求

如果對方的收益就是本方的損失，“足夠”就無法由一份局部的核查清單來定義。軍備競賽和某些安全競爭屬於這一類。物理提交約束仍然可以適用：一個不安全的動作可以被拒絕，而戰略需求仍然是開放的。範圍是論斷的一部分，而不是一條把它抵消掉的腳註。

<div id="54-incomplete-knowledge-of-done" class="anchor-alias" aria-hidden="true"></div>

### 5.4 對完成的不完全認知

人會誤判完成。檢測器也會出現誤判完成與誤判繼續。這是測量檢測器錯誤的理由，而第 3.3 節把這一測量列為缺失。它並不能成為理由，讓會話時長在一個漏掉交接就有責任方的領域中替代 `C`。凡是無法寫出謂詞之處，本文的操作性論斷便不置一詞。

<div id="55-baumol-is-not-solved" class="anchor-alias" aria-hidden="true"></div>

### 5.5 Baumol 問題並未解決

一個能更快起草記錄的模型，可以提高記錄的產出量，而把檢查、判斷與責任留給一個人。如果人的那部分殘差沒有加速，支出份額仍然可能像 Baumol 所描述的那樣變動。若說不是這樣，那就是一項本文獻所不包含的預測。允許作出的陳述是 S-6。

<div id="56-free-synthesis-is-not-free-actuation" class="anchor-alias" aria-hidden="true"></div>

### 5.6 免費的合成不等於免費的執行

推理的貨幣價格下降，對於移動一個物理系統所需的能量沒有任何說明。讓質量為 $m$ 的物體從靜止開始獲得速度變化 $\Delta v$，至少需要 $\tfrac12 m (\Delta v)^2$ 焦耳的功，無論下達這一命令的指令價格如何。Epoch 的價格與這份功處在不同的軸上。把它們合併為“免費的 AI”，就抹去了測量類別。

<div id="57-confidence-is-not-a-certificate" class="anchor-alias" aria-hidden="true"></div>

### 5.7 置信度不是證書

一個高的模型分數可以為各個提議排序。它不是完成性謂詞：一個分數需要一個閾值和一張錯誤表（相對於一個帶標註集合的假陽性率與真陽性率），然後才能決定 `C`。

<div id="58-sell-side-skepticism-is-not-a-measurement" class="anchor-alias" aria-hidden="true"></div>

### 5.8 賣方的懷疑不是測量

S-7 使文獻綜述不能忽視一個關於支出與收益的重要公開質疑。它並不允許一份研究報告代替儀表或需求估計。如果日後引用該報告的數字，來源必須是原始 PDF，標籤是賣方估計值。


<div id="59-what-a-structural-demand-estimate-would-require" class="anchor-alias" aria-hidden="true"></div>

### 5.9 結構性需求估計需要什麼

S-2 是一個來自二手已發表序列的供給價格事實。需求估計是另一種迴歸。它至少需要一個數量（呼叫次數、已關閉的任務，或兩者兼有）、一個價格，以及一種把沿需求曲線的移動與曲線本身的移動區分開的方法。Epoch 的基準價格不是企業層面的賬單，而一家企業的賬單也不是 `C`。要把它們聯絡起來，需要一個本研究所沒有的面板：在同一回合上記錄支付價格、所做呼叫以及經裁定的完成性標註的賬戶。沒有這樣的面板，`t*` 之後需求的斜率就無法識別。第 3.10 節的玩具剩餘只表明，一個二次極樂點在 `p` 下降時仍保持一個有限的最優點。它不是所缺的那項迴歸。

細分屬於同一個設計。在合併之前，把每個產品編碼為有限 `C` 或開放式。把一個工單服務檯與一個開放式研究工具合併在一起，會把兩種需求機制平均掉，並可能製造出需求無界的假象。第 5.3 節中的軍事排除，正是同一條規則在這樣一個領域中的應用：對手的目標使局部極樂點無法存在。一張帶有這些編碼的表，即使暫時沒有價格，也會比一個單一的總可定址市場數字更有資訊量。這張表沒有被建立。

<div id="510-why-no-multiple-of-kt-ln-2-is-stated" class="anchor-alias" aria-hidden="true"></div>

### 5.10 為什麼不陳述 `kT ln 2` 的任何倍數

Landauer 的結果是關於溫度 `T` 下理想化擦除的一個不等式。Horowitz（2014）在其教程的假設下，以皮焦耳為單位報告了特定 CMOS 操作和儲存器訪問的能量。把一者除以另一者，只有在有人選定了操作、活動因子、溫度和器件之後才能得出一個數。這些選擇都沒有在本文中測量過。陳述一個高於 Landauer 界的倍數，就等於假裝這些選擇已經做出。科學的陳述是不等式的方向：在 Horowitz 的描述中，實際的不可逆 CMOS 遠高於該界，而價格指數並不會把任何器件推到該界上。


<div id="6-limits-and-threats-to-validity" class="anchor-alias" aria-hidden="true"></div>

## 6. 侷限與效度威脅

構念效度。操作性飽和依賴於 `C`。一個帶有敵意或含糊的 `C` 會使謂詞變得任意。本文的防禦是要求以可觀察的子句寫出 `C`。許多真實產品還沒有這樣的書面表述。對於這些產品，該理論在經驗上尚不適用。

價格論斷的內部效度。S-2 繼承了 Epoch 所使用的任何識別方式（質量調整、基準選擇、標價與實際賬單之別）。本文沒有審計微觀資料。Epoch 序列的修訂會修訂 S-2 的幅度，但未必會修訂其方向。在把 S-2 用作面向決策層的數字之前，應當對照原始頁面重新閱讀。

外部效度。按定義，工作與照護排除了軍事對抗，也可能排除研究。手機擁有率不能遷移到智慧體產品上。腳踏車股價不能遷移到軟體利潤率上。構造的回合不是樣本。

測量效度。沒有焦耳的劃分，沒有檢測器的混淆矩陣，也沒有任何裝置上的能量計。廠商的硬體規格不是能量測量。

遺漏變數。新任務可以吸收廉價合成所釋放出來的支出。第 5.1 節陳述了這一點。一份把按雜務計的飽和當作總體計算需求預測的路線圖，並不能從本文得到依據。

發表偏倚與檔案型別。Wu 的是一本書。Humane Technology 的頁面是倡導材料。Goldman Sachs 屬於賣方。Quinn、Epoch、Baumol、Acemoglu 和 Restrepo、Landauer 以及 Horowitz 是承擔論證重量的引用，它們各自支援不同的句子。本文的結構是一種嘗試，防止這些句子被平均成一種情緒。

證偽條件。如果所引理論不包含邊際效用為零的區域，S-1 就不成立。它包含。如果 Epoch 的原始頁面沒有報告這類下降，S-2 就不成立。將來如果有一個帶標註的語料庫，其中在一個正確的 `C` 之後的額外呼叫系統性地提高了一個獨立規定的價值，那就會在該語料庫上證偽飽和。一個這樣的語料庫並不會證偽定義。它會界定定義的適用領域。



廠商的硬體規格列出的是容量，而不是開關活動、靜態功耗或某個工作負載的能量。一份能量報告必須寫明硬體、時鐘、工作負載、儀表與持續時間。

<div id="7-conclusion" class="anchor-alias" aria-hidden="true"></div>

## 7. 結論

飽和是所引理論中的一個標準物件，並且具有一個狹窄的操作形式：一個額外合成無法推進的書面完成性謂詞。Epoch 已發表的序列記錄了固定效能推理的貨幣價格急劇下降。這一下降支援把數字雜務描述為邊際免費，但不支援焦耳免費、受控物件動作免費，也不支援照護成本結構的終結。腳踏車股價、智慧手機的擴散以及注意力市場，在第 4 節所陳述的具體方面上各有強弱。所缺的科學物件是：一個帶標註的完成檢測器，一個完成前與完成後的能量劃分，以及一個能夠看見反彈的需求估計。在它們出現之前，本文的經驗內容是所引用的記錄，其形式內容是謂詞。

<div id="references" class="anchor-alias" aria-hidden="true"></div>

## 參考文獻

Cover, T. M., and Thomas, J. A. Elements of Information Theory, 2nd ed. Wiley, 2006. https://doi.org/10.1002/047174882X

Hoffmann, J., et al. Training compute-optimal large language models. arXiv:2203.15556.

Kaplan, J., et al. Scaling laws for neural language models. arXiv:2001.08361.

Shannon, C. E. Coding theorems for a discrete source with a fidelity criterion. IRE National Convention Record, 1959.

Acemoglu, D., and Restrepo, P. Automation and new tasks: how technology displaces and reinstates labor. Journal of Economic Perspectives 33(2), 2019. https://www.aeaweb.org/articles?id=10.1257/jep.33.2.3

Ames, A. D., et al. Control barrier functions: theory and applications. ECC 2019. https://doi.org/10.23919/ECC.2019.8796030

Andersen, E. S. Satiation in an evolutionary model of structural economic dynamics. Journal of Evolutionary Economics, 2001. https://doi.org/10.1007/PL00003852

Baumol, W. J. Macroeconomics of unbalanced growth: the anatomy of urban crisis. American Economic Review 57, 415-426, 1967.

Bennett, C. H. Logical reversibility of computation. IBM Journal of Research and Development, 1973. https://doi.org/10.1147/rd.176.0525

Center for Humane Technology. The attention economy. https://www.humanetech.com/youth/the-attention-economy

Emberson, L., and Roodman, D. / Epoch AI. The plunging price of thought. 22 September 2026. https://epoch.ai/publications/the-plunging-price-of-thought

Epoch AI. LLM inference price trends. 12 March 2025. https://epoch.ai/data-insights/llm-inference-price-trends

Gillingham, K., Rapson, D., and Wagner, G. The rebound effect and energy efficiency policy. Review of Environmental Economics and Policy 10(1), 68-88, 2016. https://doi.org/10.1093/reep/rev017 Working text: https://gwagner.com/wp-content/uploads/Gillingham-Rapson-Wagner-2015-Rebound-Effect.pdf

Alcott, B. Jevons' paradox. Ecological Economics 54(1), 9-21, 2005. https://doi.org/10.1016/j.ecolecon.2005.03.020

Anthropic. How we built our multi-agent research system. 13 June 2025. https://www.anthropic.com/engineering/multi-agent-research-system

Jevons, W. S. The Coal Question. London: Macmillan, 1865.

Keynes, J. M. Economic possibilities for our grandchildren. 1930. Reprinted in Essays in Persuasion, 1931.

Nordhaus, W. D. Two centuries of productivity growth in computing. Journal of Economic History 67(1), 128-159, 2007. https://doi.org/10.1017/S0022050707000058

Goldman Sachs. Gen AI: too much spend, too little benefit? https://www.goldmansachs.com/insights/top-of-mind/gen-ai-too-much-spend-too-little-benefit

Horowitz, M. Computing's energy problem (and what we can do about it). ISSCC 2014. https://doi.org/10.1109/ISSCC.2014.6757323

Landauer, R. Irreversibility and heat generation in the computing process. IBM Journal of Research and Development, 1961. https://doi.org/10.1147/rd.53.0183

Laya. System One models and typed decision engines (comparison table, checked 2 October 2026). https://laya-ai.com/system-one-models

Convai Innovations. Laya model card. https://huggingface.co/convaiinnovations/laya

TypeSafe AI. Introducing System One Models and Jev. 15 September 2026. https://typesafe.ai/blog/introducing-system-one-models-and-jev

Ma, S., et al. The era of 1-bit LLMs. arXiv:2402.17764.

Pew Research Center. Mobile fact sheet. https://www.pewresearch.org/internet/fact-sheet/mobile/

Quinn, W. Technological revolutions and speculative finance: evidence from the British Bicycle Mania. Cambridge Journal of Economics 43(2), 271-294, 2019. https://doi.org/10.1093/cje/bey029

Wei, J., et al. T-MAC. arXiv:2407.00088.

Wu, T. The Attention Merchants. Knopf. https://www.penguinrandomhouse.com/books/234876/the-attention-merchants-by-tim-wu/

Chung, J.-W., Wu, R., Ma, J. J., and Chowdhury, M. Where Do the Joules Go? Diagnosing Inference Energy Consumption. arXiv:2601.22076. https://arxiv.org/abs/2601.22076

Energy use of AI inference, efficiency pathways, and test-time scaling. *Joule*, 2026. https://www.cell.com/joule/fulltext/S2542-4351(26)00114-5

Luccioni, A. S., Strubell, E., and Crawford, K. From efficiency gains to rebound effects: the problem of Jevons' Paradox in AI's polarized environmental debate. *FAccT* 2025. https://doi.org/10.1145/3715275.3732007

Ostrovsky, N. / Epoch AI. What you need to know about AI energy use. Updated 14 July 2026. https://epoch.ai/publications/ai-energy

Anthropic. Anthropic Economic Index report: uneven geographic and enterprise AI adoption. September 2025. https://www.anthropic.com/research/anthropic-economic-index-september-2025-report

Bai, L., Huang, Z., Wang, X., et al. How do AI agents spend your money? Analyzing and predicting token consumption in agentic coding. arXiv:2604.22750, 2026. https://arxiv.org/abs/2604.22750

Brockway, P. E., Sorrell, S., Semieniuk, G., Heun, M. K., and Court, V. Energy efficiency and economy-wide rebound effects: a review of the evidence and its implications. Renewable and Sustainable Energy Reviews 141, 110781, 2021. https://doi.org/10.1016/j.rser.2021.110781

Brookes, L. The greenhouse effect: the fallacies in the energy efficiency solution. Energy Policy 18(2), 199-201, 1990. https://doi.org/10.1016/0301-4215(90)90145-T

Chen, X., Xu, J., Liang, T., et al. Do NOT think that much for 2+3=? On the overthinking of o1-like LLMs. arXiv:2412.21187, 2024. https://arxiv.org/abs/2412.21187

Cuadron, A., Li, D., Ma, W., et al. The danger of overthinking: examining the reasoning-action dilemma in agentic tasks. arXiv:2502.08235, 2025. https://arxiv.org/abs/2502.08235

Du, M. Tiered super-Moore's law: price evolution, production frontiers, and market competition in large language models. arXiv:2603.28576, 2026. https://arxiv.org/abs/2603.28576

Fouquet, R., and Pearson, P. J. G. Seven centuries of energy services: the price and use of light in the United Kingdom (1300-2000). The Energy Journal 27(1), 2006. https://doi.org/10.5547/ISSN0195-6574-EJ-Vol27-No1-8

Gundlach, H., Lynch, J., Mertens, M., et al. The price of progress: price performance and the future of AI. arXiv:2511.23455, 2025. https://arxiv.org/abs/2511.23455

Khazzoom, J. D. Economic implications of mandated efficiency in standards for household appliances. The Energy Journal 1(4), 1980. https://doi.org/10.5547/ISSN0195-6574-EJ-Vol1-No4-2

Masanet, E., Shehabi, A., Lei, N., Smith, S., and Koomey, J. Recalibrating global data center energy-use estimates. Science 367(6481), 984-986, 2020. https://doi.org/10.1126/science.aba3758

Saunders, H. D. The Khazzoom-Brookes postulate and neoclassical growth. The Energy Journal 13(4), 1992. https://doi.org/10.5547/ISSN0195-6574-EJ-Vol13-No4-7

Sorrell, S., and Dimitropoulos, J. The rebound effect: microeconomic definitions, limitations and extensions. Ecological Economics 65(3), 636-649, 2008. https://doi.org/10.1016/j.ecolecon.2007.08.013

Tsao, J. Y., Saunders, H. D., Creighton, J. R., Coltrin, M. E., and Simmons, J. A. Solid-state lighting: an energy-economics perspective. Journal of Physics D: Applied Physics 43(35), 354001, 2010. https://doi.org/10.1088/0022-3727/43/35/354001

Witt, U. Learning to consume: a theory of wants and the growth of demand. Journal of Evolutionary Economics 11(1), 23-36, 2001. https://doi.org/10.1007/PL00003851

<div id="appendix-a-decision-rules-and-non-results" class="anchor-alias" aria-hidden="true"></div>

## 附錄 A. 決策規則與非結果

| 編號 | 陳述 | 類別 |
|----|-----------|-------|
| R1 | 在增加容量之前寫下完成性謂詞。 | 設計 |
| R2 | 在 Epoch 類證據適用之處，預期合成價格溢價會被侵蝕。 | 設計，以 S-2 為條件 |
| R3 | 不要聲稱能量免費或執行免費。 | 源自 S-9 的約束 |
| R4 | 把經濟停止原因與物理停止原因分開。 | 設計 |
| R5 | 在把一個停止點視為準確之前，公佈檢測器的錯誤率。 | 尚不是結果 |
| R6 | 劃分完成之前與完成之後的能量。 | 尚不是結果 |
| R7 | 把對抗性競賽排除在飽和論斷之外。 | 範圍 |
| R8 | 在引用更精細的幅度之前，重新閱讀 Pew 與 Epoch 的原始資料。 | 方法 |




<div id="appendix-c-claim-map" class="anchor-alias" aria-hidden="true"></div>

## 附錄 C. 論斷地圖

目前得到支援：S-1 至 S-9，連同第 4 節中的範圍說明。

未得到支援：Baumol 成本病的終結；受控物件動作免費；軍事需求的飽和；數值上為零的全域性反彈；語言模型以 Landauer 量級執行；板卡瓦特數；把 AGI 價格當作關於已飽和雜務的事實；普遍適用的蒸餾滯後；矽片效能領先地位。

尚待進行的測量：第 3.3 節。
