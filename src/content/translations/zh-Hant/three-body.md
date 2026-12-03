---
title: "AGI 的追求解決了計算中的三體問題"
deck: "計算系統最常在規範、構建和使用它們的人員之間的交接點失敗。在每個交接點檢查每個假設，可以得到一個修正停留在其發生之處的堆疊。"
lang: "zh-Hant"
source: "three-body"
complete: true
---

<div id="the-pursuit-of-agi-resolves-the-three-body-problem-in-computing" class="anchor-alias" aria-hidden="true"></div>

*{{revision}}。LaTeX PDF：[/pdfs/latex/three-body.pdf](/pdfs/latex/three-body.pdf)（[原始檔](/pdfs/latex/three-body.tex)）。續篇工程處方：[《三體解決方案》](/papers/three-body-solution/) · 按計算底線索引的完備性與 `candidate L*_φ`：[研究 #35](/papers/ideal-language-derivation/) · 配套實現：[通用編碼基底（`UCB v2.0.0 @ 26f9f2a`）](/papers/universal-coding-basis/) · [引導式實驗 #23](/tutorials/?lab=lab-23-ucb-v2-0-threebody-arrive-lstar) · [復現套件 #25](/replication/#ucb-v2-0-threebody-arrive-lstar) · [Commons Scholar `v93`（`/threebody`）](https://scholar.askdavidc.ai/threebody)。*

<div id="abstract" class="anchor-alias" aria-hidden="true"></div>

## 摘要

大型工程失效常常起始於一個團隊向另一個團隊交接工作且假設未被書面記錄的情形。本文定義了這些交接，說明何時檢查它們能夠使系統保持穩定，並給出可能證偽的測試。

**用平常話說**

1. 大多數重大計算機失效發生在團隊或部件之間的交接處，而非內部。
2. 原因通常是一項未被記錄的猜測，例如某個數值的單位。
3. 若將每一項此類猜測書面化並由機器進行檢查，則在某處進行的修復能夠保持不變且不會破壞其上層的任何內容。

<div id="1-thesis" class="anchor-alias" aria-hidden="true"></div>

## 1. 論點

在劉慈欣的小說《三體》[1]中，文明居住在圍繞三顆恆星執行的行星上。由於無法預測相互引力下的三體位置，其季節沒有規律。本文的標題借用了這一計算圖景，並將其反轉：不穩定性是真實存在的，但它有可定位的原因，且該原因可以被消除。

計算系統由三體構成。**理論家**規定系統應當如何工作：數學、規範、演算法、物理模型。**製造者**實現系統：晶片設計者、編譯器和核心編寫者、庫作者、整合者。**使用者**執行系統：操作員、下游程式、依賴其輸出的人員和機器。每一體都具備能力並內部一致。定理成立。晶片符合其資料手冊。使用者遵循文件。

問題出現在它們之間。每一次從一體到另一體的交接都攜帶假設：關於單位、電壓、範圍、時序、記憶體、編碼、版本、執行包線以及意圖。當每一體假設交接不存在，或認為這是他人的職責時，這些假設從未被寫下來，而未寫下的假設永遠不會被檢查。

**核心論點。** 計算系統的不穩定性位於其未檢驗的介面，而非各體本身。認真追求通用人工智慧（AGI），將其視為必須在每一體和每一層堆疊上都能正確執行的系統，迫使所有介面假設必須明確並經檢驗。所有介面假設均明確且經檢驗的堆疊在精確意義上是穩定的：在某一層做出的修正在該層保持正確，並傳遞至其上的每一層。這就是標題所指的解決方案。

該論點屬於工程與理論範疇。它在[第 5 節](#5-definitions-and-propositions)中給出定義，基於[第 4 節](#4-the-interface-literature)中回顧的介面文獻，證據來源於獨立測試驗證的系統（[第 6 節](#6-the-stabilized-configuration)），並提供了可以擊敗該論點的協議和反例（[第 8 節](#8-protocols)和[第 9 節](#9-falsifiers)）。

<div id="2-the-three-body-problem-and-what-the-analogy-carries" class="anchor-alias" aria-hidden="true"></div>

## 2. 三體問題，以及類比的含義

<div id="21-what-the-physics-says" class="anchor-alias" aria-hidden="true"></div>

### 2.1 物理學原理

牛頓以閉式解求得了相互引力作用下兩體的運動：每個體圍繞它們的共同質心沿圓錐曲線運動。加入第三體後，問題的性質發生了改變。龐加萊為奧斯卡二世國王獎撰寫的論文，於 1890 年發表在 *Acta Mathematica* 上，表明除經典積分外，三體問題不存在能夠將其化為求積的進一步積分；在糾正其首次提交中的錯誤時，他發現了圍繞一個週期軌道的軌跡糾結，這被認為是決定性混沌的首次出現 [2, 3]。Barrow‑Green 的歷史著作追溯了從獎項到糾正後論文的整個過程 [3]。

“沒有一般的閉式解”需要謹慎使用，因為這一說法常被誇大。Sundman 在 1912 年和 1913 年發表的工作表明，只要總角動量不為零，三體問題確實存在一個對所有時間收斂的級數解 [4]，而 Wang 在 1991 年將全域性級數解推廣到 n 體問題 [5]。這些級數收斂極其緩慢，以至於在預測上毫無用處。龐加萊結果的實際意義仍然成立：不存在簡單公式，且相近的初始條件可以呈指數分離，因此無法對一般配置進行遠端預測。Lorenz 在 1963 年的三變數對流模型中發現了相同的敏感性 [6]。Stone 和 Leigh 在 2019 年表明，混沌的、非層次的三體問題可以用統計方式描述，即透過其結果的分佈來描述，儘管單個軌跡無法預測 [7]。

<div id="22-the-special-stable-configurations" class="anchor-alias" aria-hidden="true"></div>

### 2.2 特殊穩定構型

混沌是一般情形，而非唯一情形。拉格朗日於 1772 年發現，三個天體可以在共同旋轉的同時保持各自的相對位置：排列成一條直線，或位於等邊三角形的三個頂點處 [3]。在限制性問題中，當第三個天體質量極小時，這五個點即為拉格朗日點。當較大主天體相對於較小主天體足夠重時，三角形平動點是線性穩定的；這一條件由勞斯於 1874 年給出（質量比約大於 25）[8]。正因如此，航天器如今停泊於日地拉格朗日點附近。此外還存在更多週期解：穆爾於 1993 年透過數值方法發現了八字形軌道 [9]，陳西納和蒙哥馬利於 2000 年對等質量情形證明了其存在性 [10]，蘇瓦科夫和德米特拉希諾維奇於 2013 年發現了新的軌道族 [11]。

本文從這些解的形態中汲取啟示。每一種穩定構型都是一種特殊排列，在隨天體一同運動的參考系中，天體之間的力恰好達到平衡。穩定性並非任何單個天體的屬性，而是天體之間關係的屬性，以及使這些關係保持不變的參考系的屬性。

<div id="23-analogy-and-mechanism" class="anchor-alias" aria-hidden="true"></div>

### 2.3 類比與機制

從物理學借用的比喻可能產生誤導。下表將本文用作類比的內容與本文主張為機制的內容加以區分。

| 三體問題 | 在計算中 | 本文中的地位 |
|---|---|---|
| 三個質量體，各自單獨時簡單明瞭 | 理論家、製造者與使用者，各自單獨時內部一致 | 類比 |
| 不穩定性源於相互作用，而非源於任何單個質量體 | 故障發生在介面處，而非發生在各主體內部 | 機制，由第 3 節的故障研究及第 4 節的文獻支援 |
| 對初始條件的敏感依賴性 | 某一介面處未經檢查的微小不匹配，在跨層傳播過程中不斷放大 | 機制，表述為命題 2 |
| 不存在有用的一般封閉形式 | 沒有任何單個主體能夠僅憑自身模型預測整個系統的行為 | 類比；計算領域不存在運動方程 |
| 在共轉參考系中存在穩定構型 | 若一個棧的所有介面假設均經過檢驗，則修正在其產生之處得以保持 | 機制，表述為命題 3 |
| 混沌結果的統計描述 [7] | 即便無法預測單次故障，在大 N 條件下仍可測量故障率 | 方法，用於第 8 節的協議 |

本文從不主張計算服從牛頓動力學、介面施加力，或可為某個組織計算李雅普諾夫指數。物理學提供了詞彙與一條結構性啟示：穩定性來自關係，且存在於特殊構型之中，而非存在於一般情形之中。

<div id="3-the-three-bodies-of-computing-and-their-interfaces" class="anchor-alias" aria-hidden="true"></div>

## 3. 計算的三體及其介面

![三體（理論家、製造者和使用者）的示意圖，繪製為三角形角上的圓。每兩個體之間的邊緣是一個介面，標註跨越它的假設：理論家到製造者攜帶規範、其單位和工作範圍；製造者到使用者攜帶 API、版本以及電壓和時序限制；使用者到理論家攜帶實際使用、觀察到的失效以及從未書寫的意圖。每條帶的虛線部分標記了未被任何主體記錄或檢查的假設。](/figures/three-body/three-bodies.svg)

*圖 1. 三體及其三條介面。示意圖。各體繪製為實心，因為每個體單獨是連貫的。虛線帶是未檢驗的假設，失效由此產生。提供了一個 [PNG 副本](/figures/three-body/three-bodies.png)。*

上述三條交接邊界各自對應一種明確的介面失效模式：（1）理論家到製造者（執行包線與量綱漂移），（2）製造者到使用者（契約漂移與包線複用），以及（3）使用者到理論家（市場選擇與硬體彩票鴻溝）。

<div id="31-theorist-to-maker" class="anchor-alias" aria-hidden="true"></div>
<div id="3-1-theorist-to-maker" class="anchor-alias" aria-hidden="true"></div>

### 3.1 理論家到製造者：執行包線與量綱漂移

第一種介面失效模式是**執行包線與量綱漂移**。理論家的陳述預設了一個定義域：物理量綱、數值範圍、執行包線以及理想化機器。製造者的實現則預設該陳述已經完備。當雙方都未將包線與量綱明確記錄下來時，所得實現僅在一個並非其實際執行環境的世界中才是正確的。

1999 年火星氣候軌道器的損毀是教科書式的案例。事故調查委員會查明，地面軟體以英制單位（磅力秒，pound-force seconds）提供推進器衝量資料，而導航軟體期望公制單位（牛頓秒，newton seconds）；這一量綱漂移在巡航階段不斷累積，直至探測器以遠低於計劃的高度衝入火星大氣層 [12]。每一方都正確完成了本職工作，而量綱成了一項無人核驗的介面假設。

<div id="32-maker-to-user" class="anchor-alias" aria-hidden="true"></div>
<div id="3-2-maker-to-user" class="anchor-alias" aria-hidden="true"></div>

### 3.2 製造者到使用者：契約漂移與包線複用

第二種介面失效模式是**契約漂移與包線複用**。製造者釋出介面，使用者依賴該介面。文件僅寫明瞭契約的一部分，其餘部分則取決於實現碰巧表現出的行為。Hyrum 定律指出了這一後果：只要某個 API 的使用者足夠多，無論契約承諾了什麼，系統的每一種可觀測行為最終都會被人依賴 [13]。Spolsky 關於洩漏抽象的論述給出了互補視角：任何非平凡抽象都會在一定程度上暴露其原本試圖隱藏的底層細節 [14]。

1996 年阿麗亞娜 5 號（Ariane 5）的首飛展示了製造者的包線假設如何在跨代複用時傳遞給新使用者。調查委員會發現，複用自阿麗亞娜 4 號的慣性基準軟體將一個與水平速度相關的 64 位浮點數轉換為 16 位有符號整數；在阿麗亞娜 5 號更快的上升彈道上，該數值超出了表示範圍，型別轉換觸發異常，兩套基準單元相繼關機，運載火箭在飛行序列啟動約 40 秒後解體 [15]。該軟體對於其最初面向的執行包線是正確的，但這一包線作為未經重申也未經檢查的介面假設隨程式碼一同遷移 [15, 16]。

同樣的模式也出現在硬體邊界。指令集是一份供應商會隨時間修訂的契約。RISC-V 的非特權規範列出了若干已批准的基礎指令集以及不斷擴充的已批准擴充套件列表 [17]。Apple 於 2020 年宣佈將 Mac 從 Intel 處理器遷移至 Apple silicon，並提供 Rosetta 作為面向舊契約編譯的應用轉換層；Apple 支援文件同時指出，自 macOS 28 起 Rosetta 將僅保留用於部分舊款遊戲 [18]。轉換層本身也是一道帶有明確終止期限的介面：把指令契約當作固定不變而編寫的軟體終將遭遇未曾預料的修訂，而補救手段往往只是再疊加一層介面。

<div id="33-user-to-theorist" class="anchor-alias" aria-hidden="true"></div>
<div id="3-3-user-to-theorist" class="anchor-alias" aria-hidden="true"></div>

### 3.3 使用者到理論家：市場選擇與硬體彩票鴻溝

第三種介面失效模式是**市場選擇與硬體彩票鴻溝**，它位於最缺乏審視的回饋路徑上。使用者在實際執行中瞭解到系統真正做了什麼、在何處失效，以及他們原本真正想要表達的需求。然而，商業市場選擇過濾了哪些執行反饋能夠迴流至理論界：除非這些經驗以修訂後的形式化陳述返回給理論家，否則下一輪規範仍會重複舊假設。Zave 與 Jackson 關於需求工程的分析精準刻畫了這一鴻溝：需求是關於環境的陳述，規範是位於介面處的陳述，而連線兩者的領域知識往往付諸闕如 [19]。Hooker 提出的“硬體彩票”（hardware lottery）則揭示了該回饋路徑的逆向篩選機制：研究思想的興衰取決於市場上恰好可得的硬體與軟體生態，而非僅憑理論優劣，因此製造者造出的工具反過來篩選並限定了理論家能夠探索的抽象空間 [20]。

<div id="34-why-the-instability-looks-irreducible" class="anchor-alias" aria-hidden="true"></div>
<div id="34-three-named-failure-modes-and-why-the-instability-looks-irreducible" class="anchor-alias" aria-hidden="true"></div>

### 3.4 三種具名失效模式以及為何不穩定性看似不可約簡

綜合第 3.1 至 3.3 節，可以在三條介面上各自分離出一種典型失效模式：

1. **理論家到製造者：包線擦除。** 規範所預設的物理單位、數值範圍與物理執行包線在實現階段被遺漏（火星氣候軌道器 [12]）。
2. **製造者到使用者：契約與修訂漂移。** 呼叫方繫結了偶然的實現行為 [13, 14]，而製造者在既有程式碼之下修訂指令集、字寬或彈道包線（阿麗亞娜 5 號 [15, 16]；指令集遷移 [17, 18]）。
3. **使用者到理論家：市場選擇鴻溝。** 生產工作負載與已部署硬體在現場失效模式或真實負載不變式反饋回規範之前，就先行篩選了哪些工具和抽象能在市場上存續 [19, 20]。因便利性或契合在位硬體而贏得采納的方案，被誤認為具有理論完備性。

每個主體只能看到其自身連貫的模型。從任一主體內部來看，上述三種失效模式表現為運氣不佳或他人的錯誤，因為原因位於沒有任何主體擁有的邊界上。這是對“三體沒有簡單公式”這一論斷的計算對應：沒有單一參與者的模型能夠預測整體。Sculley 等人發現機器學習系統內部存在相同的結構，其中模型程式碼僅是系統的一小部分，而大部分維護成本存在於膠水程式碼、配置、資料依賴以及未宣告的消費者，即介面 [21]。

<div id="4-the-interface-literature" class="anchor-alias" aria-hidden="true"></div>

## 4. 介面文獻

本論文的各個組成部分並非新穎之見，其貢獻在於將它們整合為一個統一的論斷，並附以一套穩定化配置與一項測試。

**結構遵循通訊。** Conway 於 1968 年觀察到，設計系統的組織所產生的設計會複製該組織的通訊結構 [22]。MacCormack、Baldwin 與 Rusnak 對由緊耦合與松耦合組織分別構建的配對產品進行了映象假說檢驗，發現產品架構的差異方向與預測一致 [23]。若各主體之間不跨越某條邊界進行通訊，則系統在該邊界處存在一個未經審查的介面。

**介面是設計知識的所在。** Parnas 於 1972 年提出，系統應按各模組所隱藏的決策來劃分模組，使得某一決策的變更被限制在單一模組之內 [24]。Baldwin 與 Clark 將此推廣為設計規則：預先固定可見的介面決策，隱藏模組則可在其後自由變化 [25]。Henderson 與 Clark 表明，成熟企業在架構創新方面往往遭遇失敗，所謂架構創新是指改變已知元件之間的連線方式，原因在於其對介面的知識嵌入於組織結構之中，從未得到審視 [26]。

**正確性必須在端點處加以驗證。** Saltzer、Reed 與 Clark 的端到端論證認為，一項功能只有藉助端點處應用層的知識才能完整而正確地實現，因此低層的檢查至多是效能輔助手段 [27]。該論證並非主張中間介面無需檢查，而是指出，凡是關乎實質的屬性，必須在其語義可知之處加以驗證。

**契約使假設顯式化。** Hoare 於 1969 年為程式引入了前置條件與後置條件 [28]。Meyer 將其發展為契約式設計，其中每個例程均宣告其所要求的條件與所保證的結果 [29]。Liskov 與 Wing 定義了一個元件可替換另一個元件的條件：即在保留其使用者所依賴的行為的前提下 [30]。上述每一種方式都是將介面假設明確記錄下來，以便對其進行檢驗。

**複用在假設不匹配時失敗。** Garlan、Allen 與 Ockerbloom 於 1995 年發現，由現有部件構建系統之所以失敗，是因為每個部件對其他部件均存在隱式假設，涉及控制、資料、協議及環境等方面，且這些假設相互衝突 [31]。2009 年重新審視該問題時，他們發現問題依然存在 [32]。

**事故是互動失效的結果。** Leveson 的系統理論方法將安全視為一個控制問題：事故源於各元件之間的不安全互動，而這些元件本身均滿足各自的規格說明 [33]。Cook 關於複雜系統失效的簡短論述從運維角度得出了相同結論：災難性事故需要多重失效的共同作用，且系統通常在降級模式下執行 [34]。Lehman 關於軟體演化的觀察進一步引入了時間維度：在現實世界中被使用的程式必須持續變更，且若不主動加以控制，其複雜性將不斷增長 [35]。

**經過驗證的核心表明，邊界可以成為一項證明。** seL4 是首個具有機器檢驗證明的通用作業系統核心，該證明確認其實現滿足其規格說明 [36]。該證明是一次完全化的介面檢查：在規格說明與程式碼之間，不存在任何假設。

<div id="5-definitions-and-propositions" class="anchor-alias" aria-hidden="true"></div>

## 5. 定義與命題

<div id="51-definitions" class="anchor-alias" aria-hidden="true"></div>

### 5.1 定義

**定義 1（主體）。** 主體是對系統擁有內部一致模型的參與方：理論家、製造者或使用者。主體可以是個人、團隊、組織或程式。

**定義 2（介面）。** 介面是兩個主體之間，或堆疊的兩個層級之間的交接點，其中一方的輸出成為另一方的輸入。

**定義 3（介面假設）。** 介面假設是一個關於跨越介面的值的謂詞 $a$，接收方依賴該假設以保證自身的正確性。示例：單位、範圍、型別、電壓、時序界限、版本、包絡。

**定義 4（已檢查和未檢查）。** 當機制在每一次交叉時評估 $a$，並在 $a$ 失敗時拒絕該交叉時，假設被視為已檢查。未檢查的假設是指其被依賴但既未書面記錄也未進行評估。

**定義 5（堆疊）。** 堆疊是一個層級序列 $L_0, \dots, L_n$，其中每一層僅透過它們之間的介面消費下層的輸出。一個主體可以擁有多個層級；一個介面可以連線兩個主體或同一主體的兩個層級。

**定義 6（通用代理）。** 根據 Legg 和 Hutter 的定義，通用代理是其效能在廣泛環境類中進行衡量的代理，而非針對單一任務 [37]。Morris 等人透過效能和通用性兩方面對 AGI 水平進行操作化 [38]。本文關注的屬性是跨主體的通用性：代理必須能夠作為理論家、製造者和使用者，並在堆疊的每一層級上發揮作用。

<div id="52-propositions" class="anchor-alias" aria-hidden="true"></div>

### 5.2 命題

**命題 1（故障源於未檢查的介面）。** 如果每個主體相對於其自身模型都是正確的，則組合系統的每一次故障必然違背至少一個介面假設；若每個假設都被檢查，則首次被違背的假設將在其出現的介面處被拒絕。

*證明思路。* 若每個主體相對於其輸入是正確的，並且每個輸入滿足該主體依賴的假設，則透過對堆疊的歸納可得組合是正確的。因此，故障必然涉及某個交叉點上假設的失效。若該假設已被檢查，則在該交叉點即被拒絕，故障定位於該介面且不會傳播。 ∎

**命題 2（未檢查的不匹配會傳播）。** 若 $L_k$ 與 $L_{k+1}$ 之間的介面假設未被檢查，則該介面的違背可能在 $k$ 之上的每一層產生錯誤值，並且在 $k$ 之上僅以該層自身術語表述的檢查無法定位該錯誤。

*思路。* $k$ 之上的層僅看到 $L_{k+1}$ 的輸出，而這些輸出相對於 $L_{k+1}$ 的模型是形式良好的。火星氣候軌道器即為例項：其導航解在內部是一致的，卻是錯誤的 [12]。

**命題 3（穩定配置）。** 在一個每個介面假設都明確且已檢查的堆疊中，若在 $k$ 層進行的校正透過了其自身邊界的檢查，則其他邊界的所有已建立屬性保持不變，且 $k$ 之上的每一層都以原樣繼承該校正。

*思路。* 其他邊界的檢查對跨越這些邊界的值求值謂詞。校正後的 $L_k$ 僅改變跨越 $L_k$ 邊界的值，其輸出滿足上層邊界已檢查的假設。每個 $k$ 之上的層僅透過已檢查的介面消費 $L_k$，因此只要校正後的 $L_k$ 滿足該介面，消費者就會得到正確的輸入。 ∎

**命題 4（追求 AGI 強制顯式化）。** 設定義 6 中的通用代理必須在跨越所有三體及堆疊所有層的任務上透過正確性門。則對於每個被任務分佈跨越的介面，要麼代理將介面假設顯式化並進行檢查，要麼存在一個任務，其成功依賴於對該假設的未檢查猜測。

*論證。* 一個狹窄系統可以依賴其唯一環境的約定：固定的單位制、固定的指令集、固定的版本。通用代理面臨的環境在這些約定上可能各不相同，這是通用性的構造所致。必須檢測到在一種環境中成立而在另一環境中失效的假設才能處理它，而檢測本身即是檢查。正確性門是一種測試，執行要麼透過要麼失敗，沒有部分得分。在此門下，恰好錯誤的猜測等同於任務失敗，而非部分得分。因此，在門的約束下追求通用性會促使代理在其觸及的每個邊界上採用顯式、已檢查的介面。該命題並未聲稱任何現有系統已滿足此標準，只是說明目標的要求。

**命題 5（焦耳對穩定構型進行排序）。** 在透過門的堆疊中，優先選擇以最小能量完成每個介面的那一個，並且在介面處一次性進行的顯式檢查，其工作負載成本低於在其上層每一級都重新發現的失敗。

*概述。* 排序順序為先門後排名：正確性是每個候選者必須滿足的約束，而以焦耳計的完成能量僅對滿足該約束的候選者進行排序，類似於在約束最佳化中目標函式僅在可行集合上比較。邊界處的檢查在每次跨越時具有固定成本。未檢查的不匹配在其到達的每一級都會產生成本，並且該成本會在每次執行中重複，直至發現不匹配。

<div id="6-the-stabilized-configuration" class="anchor-alias" aria-hidden="true"></div>

## 6. 穩定構型

![三體排列在旋轉參考系內等邊三角形三個頂點處的示意圖，仿照拉格朗日構型。每條介面帶均為實線，帶有核驗標記與簡短標籤：一次性寫定的規範、入口處的門檻，以及返回理論家的軌跡與收據。中心坐落著一個共享框架，標有：單一規範、單一門檻、以焦耳排序。](/figures/three-body/stabilized.svg)

*圖 2. 穩定構型。示意圖。在物理學中，三體在隨它們一起旋轉的座標系中保持相對位置不變。在計算中，共享框架是一種顯式、機器可檢驗的意圖宣告，所有介面假設均已檢查，從而三體在系統變化時保持其關係。另提供 [PNG 副本](/figures/three-body/stabilized.png)。*

<div id="61-the-shared-frame" class="anchor-alias" aria-hidden="true"></div>

### 6.1 共享框架

拉格朗日的配置僅在隨物體運動的參考系中保持穩定。其計算對應物是所有三個實體共同讀取和寫入的共享表示，其中每個介面假設都是可檢查的陳述：形式規範、機器檢查的合約或型別。當理論家的陳述、製造者的實現以及使用者的觀測行為透過對這種表示的檢查相互關聯時，它們之間的交接是檢查而非翻譯。

<div id="62-every-interface-assumption-explicit" class="anchor-alias" aria-hidden="true"></div>

### 6.2 每個介面假設都明確

![包含六個層級的堆疊示意圖，自頂向下依次為意圖、規範、門檻、投影、執行時直至硬體與能量。每對相鄰層級之間坐落著一道繪作小門的介面，旁註其假設與檢查。在執行時層所做的修正以向上箭頭穿過每一道已檢查介面傳遞至上層。](/figures/three-body/stack-checks.svg)

*圖 3. 每個介面均已檢查的堆疊。示意圖。另提供 [PNG 副本](/figures/three-body/stack-checks.png)。*

該方法包括三步。列出堆疊的每一個邊界。對於每個邊界，寫出接收方依賴的假設（以謂詞形式），並命名在每次跨越時評估該假設的機制。當檢查失敗時，斷點位於該邊界；在該層進行糾正，透過該邊界的檢查後，糾正結果被上層繼承。

<div id="63-evidence-from-verified-systems" class="anchor-alias" aria-hidden="true"></div>

### 6.3 來自已驗證系統的證據

存在符合命題 3 所述的穩定配置的證據，來自於獨立團隊構建並測試的系統。

- **在隨機測試下的已驗證編譯器。** CompCert 是一款 C 編譯器，其最佳化的中端和後端攜帶機器檢查的證明，保證生成的程式碼保持原始碼的語義[39]。Yang、Chen、Eide 和 Regehr 使用隨機程式生成器 Csmith 對 CompCert 以及許多其他編譯器進行測試。他們在其他編譯器中報告了數百個此前未知的 bug。在 CompCert 中他們未發現已驗證中端的錯誤程式碼錯誤。所發現的缺陷位於證明之外的部分，例如前端以及對目標的未驗證假設[40]。正如命題 1 和命題 2 預測的那樣，錯誤出現在未檢查的假設處，而不是已檢查的邊界上。
- **已驗證的核心邊界。** seL4 的證明將其 C 實現關聯到抽象規範，使得在規範與程式碼之間不作任何假設[36]。該證明相對於關於編譯器、彙編程式碼和硬體的顯式假設陳述，這展示了第 6.2 節方法的實際應用：剩餘假設被寫成剩餘介面。
- **工業實踐中的規範。** Newcombe 等人報告稱，亞馬遜網路服務的工程師為核心分散式系統編寫了 TLA+ 規範，模型檢查發現了細微的設計缺陷，其中一些需要很長的事件序列，且在審查和測試中未被發現[41]。
- **作為檢查介面的單位。** Kennedy 的維度型別將量的單位作為其型別的一部分，因此 pound‑force‑second 值在沒有顯式轉換的情況下不能傳遞給期望 newton‑second 值的地方[42]。導致火星氣候軌道器失效的介面假設[12]在編譯時即被拒絕。

這些證據來自於每個單獨系統，且在構建時已考慮檢查。它表明穩定配置確實存在並且可以維持。但它並未表明該配置能夠擴充套件到跨越多個組織的堆疊。第 8 節的協議正是為此而編寫的，以進行測試。

<div id="7-the-hardware-side" class="anchor-alias" aria-hidden="true"></div>
<div id="7-hardware-as-a-constraining-and-selecting-agent" class="anchor-alias" aria-hidden="true"></div>

## 7. 作為約束與選擇主體的硬體

硬體邊界正是介面假設轉化為物理量的所在：供電電壓、熱包線、記憶體模型、指令契約，以及擦除狀態的熱力學代價（在溫度 $T$ 下每不可逆擦除一位元耗散 $k_B T \ln 2$ [43]）。第 3.2 節以指令契約為例，說明了製造者的介面如何隨時間修訂 [17, 18]。任何把硬體視為被動接收方的技術棧都在最底層留下了一道未經檢驗的介面；依命題 2，該處的失配可波及之上的每一層。

在這一構型中，硬體是一個主動施動主體：它**約束**了哪些計算能夠在有界時間與能量內執行，並**選擇**了哪些軟體抽象能夠在工程實踐中存續 [20]。將這一邊界視為從意圖通往指令流的無損通道 [44]（隔離在顯式六邊形埠與受檢介面卡之後 [45]），需要可核實的歷史與物理錨點，而非憑空外推的修辭：

- **經核實的數字訊號處理（`DSP`）時序錨點。** 在 `256` 點複數快速傅立葉變換（`FFT`）上，`1987` 年編譯型 C 程式碼在 **Intel `8088`（`4.77 MHz`）上耗時 `440 ms`**，在 **Motorola `68010`（`10 MHz`）上耗時 `110 ms`** [48]；而專用單晶片 `DSP` 彙編在 **Texas Instruments `TMS32010` 上僅耗時 `16 ms`**，在 **`TMS320C25` 上僅耗時 `3.44 ms`**（在 `64` 點下分別為 `555 µs` 與 `217 µs`）[46]，並伴有 *EDN*（`1982` 年）報告的 `32` 點複數 `FFT` `272 µs` 記錄 [47]：這一 `27.5×` 至 `127.9×` 的“平臺加程式碼”時延縮減完全建立在毫秒至微秒級實測資料之上（注：微處理器時序測量的是編譯型 C 程式碼，而 `DSP` 時序報告的是廠商手寫彙編例程）。
- **規範週期棧清單與建模對比實測分離。** 在配套的計算與基底機制週期棧總表（[`compute.openie.dev/stack`](https://compute.openie.dev/stack)）中，**`265` 個原語橫跨 `34` 個族**，其中 **`33` 個單元擁有量產出貨矽片，另有 `232` 個顯式硬體缺口**尚待專用硬體實現（詳見續篇研究[《三體解決方案》](/papers/three-body-solution/)，並在[研究 #35](/papers/ideal-language-derivation/) 中透過 **`candidate L*_φ`** 按計算底線加以索引）。在接入外部電源軌測量儀器之前，前瞻性低溫或**超導渦旋儲存器擦除條目嚴格作為*建模值*而非*實測值*入賬**（`est_j`，絕不標為 `measured_j`）。
- **基於 Landauer 倍數的硬體無關排序（`UCB v2.0.0 @ 26f9f2a`）。** 由於絕對能耗隨工藝製程微縮而下降，而 $k_B T \ln 2$ 固定了溫度 $T$ 下的熱力學下限 [43]，將效能表示為 Landauer 極限的倍數能夠使候選方案的相對排序在均勻矽片微縮下保持不變，同時暴露出真實的演算法與裝箱開銷。在 [`UCB v2.0.0`（`@ 26f9f2a`，`24` 個 `#![no_std]` `#![forbid(unsafe_code)]` crate，`350` 個實測語法且 `0` 個 `SemanticGenerator` 殘差）](/papers/universal-coding-basis/)中，`ucb-threebody`（[`/data/threebody-v2-0-conformance.json`](/data/threebody-v2-0-conformance.json)、[`/data/landauer-v3-40.jsonl`](/data/landauer-v3-40.jsonl)）在原始 `greensoftwarelab/Energy-Languages @ 1356528` `RAPL` 日誌上計算 Fleming-Wallace 幾何平均 Landauer `v3` 倍數（選出 `selected23`，與表 4 的 `21` 種語言 `selected21` 並列對照），並與 `Commons Scholar v93`（[`https://scholar.askdavidc.ai/threebody`](https://scholar.askdavidc.ai/threebody)）、`JouleDB v0.40.0`、`MathGround v82.0.0`（`512` 個 `MCP` 工具）及 `Wateringhole v0.91.0`（`221` 個工具）聯動，統一打包於[引導式實驗 #23](/tutorials/?lab=lab-23-ucb-v2-0-threebody-arrive-lstar) 與[復現套件 #25](/replication/#ucb-v2-0-threebody-arrive-lstar) 之中。

在本文中，硬體一側是一道顯式的選擇性介面，硬體結果與軟體一樣，在相同的正確性門檻與帶溯源標籤的能耗排序規則下接受評估。

<div id="8-protocols" class="anchor-alias" aria-hidden="true"></div>

## 8. 協議

每個協議在執行前已固定。能量數值帶有三種標籤之一：`est_j` 表示分析估計，`reported_j` 表示來自作業系統或片上計數器的讀取，`measured_j` 表示來自外部功率計的讀取。

<div id="81-interface-inventory" class="anchor-alias" aria-hidden="true"></div>

### 8.1 介面清單

對於目標系統，列舉所有主體之間以及層級之間的介面。對於每一個介面，記錄假設作為謂詞、其所有者以及是否有機制對其進行檢查。報告被檢查的假設所佔比例，以及沒有所有者的假設所佔比例。兩位獨立審計員對同一系統進行清點；報告他們的一致性。

<div id="82-break-and-catch" class="anchor-alias" aria-hidden="true"></div>

### 8.2 中斷與捕獲

對於每條已記錄的假設，在固定種子集上於該介面處注入一次違規。記錄該違規是在該介面處被拒絕、在後續層級被捕獲，還是未被捕獲。命題 1 預測，已檢查的假設將在其自身介面處被拒絕。命題 2 預測，未經審查的假設即便被捕獲，也會在更後的層級被捕獲，且無法定位其來源。

<div id="83-compounding" class="anchor-alias" aria-hidden="true"></div>

### 8.3 複合

在 $R$ 輪固定工作負載下，分別在未提升和在選定層級提升一個校正的情況下執行。記錄每輪的升級次數、失敗次數和能耗。命題 3 預測，加入校正後各輪的累計升級次數不高於未加入時，並且在提升前檢查的屬性在提升後不會失效。

<div id="84-cross-body-handoff" class="anchor-alias" aria-hidden="true"></div>

### 8.4 跨體交接

選擇一次真實的組織間交接：向實現者傳遞的規範、向下遊使用者提供的庫，或向軟體交付的硬體修訂。將交接表達為具有明確假設的共享表示，執行跨其的 break and catch 協議，並與透過文字文件進行的相同交接進行比較。報告每一側在介面處定位的失敗，並給出 Wilson 95% 區間。

<div id="85-generality-under-the-gate" class="anchor-alias" aria-hidden="true"></div>

### 8.5 門下的通用性

構建一個任務集合，使介面的約定多樣化：單位、指令合約、庫版本、編碼。對代理進行正確性門限評估。命題 4 預測，要在多樣化集合中取得成功，需要檢測約定，因此顯式檢查介面假設的代理應在多樣化任務中透過的比例高於假設預設約定的代理，而在預設任務上的成功率相匹配。按完成所消耗的焦耳數對透過的代理進行排序。

<div id="9-falsifiers" class="anchor-alias" aria-hidden="true"></div>

## 9. 證偽者

在所測試的執行之前固定。

| ID | 觀測內容 | 推翻物件 |
|---|---|---|
| TBP-F1 | 在中斷與捕獲協議中，對某一已檢查假設的違反在其自身介面處被接受 | 命題 1（就被測系統而言） |
| TBP-F2 | 在複合協議中，透過自身邊界檢查的修正導致另一邊界處原本透過的檢查失敗 | 命題 3 |
| TBP-F3 | 在跨主體協議中，共享表示在區間內定位到的介面失效數量不多於散文文件 | 顯式已檢查介面能穩定主體間交接的論斷 |
| TBP-F4 | 在泛化協議中，採用預設假設的智慧體在匹配預設效能的條件下，透過多樣化任務的比率不低於進行檢查的智慧體 | 命題 4 |
| TBP-F5 | 對一個執行中系統的介面清單發現了若干失效，其成因無法歸因於任何介面假設，且每個主體就其自身模型而言均正確 | 關於不穩定性的介面解釋 |
| TBP-F6 (`TBS-F6`) | 將受檢表示遷移跨越兩代經核實的硬體（例如從 `TMS32010` `555 µs` 遷至 `TMS320C25` `217 µs` 的 `64` 點 `FFT` 契約 [46]，或 `ucb-threebody` `UCB v2.0.0 @ 26f9f2a` [`/data/threebody-v2-0-conformance.json`](/data/threebody-v2-0-conformance.json) / `selected23` [`/data/landauer-v3-40.jsonl`](/data/landauer-v3-40.jsonl) 中的現代矽工藝節點）時，在不可逆位元擦除未發生改變的情況下逆轉了 Landauer 倍數排序，或者將僅完成建模的基底單元（`265` 個原語 / `34` 個族 / `232` 個缺口）准入標記為 `measured_j` | 命題 5 以及第 7 節的硬體選擇解釋 |

<div id="10-limits-of-the-argument" class="anchor-alias" aria-hidden="true"></div>
<div id="10-scope-and-method" class="anchor-alias" aria-hidden="true"></div>

## 10. 範圍與方法

物理作為結構進入。它提供了實體、關係和穩定配置的詞彙表，且每個命題都以計算本身的術語陳述並檢驗。對靈敏度的主張實際上是關於結果如何依賴未檢視的不匹配的主張，這些主張在大樣本下以統計方式測量，方式類似 Stone 和 Leigh [7]。

顯式性是被保持的，而非被宣告的。假設在系統遇到新環境時浮現，而程式所服務的世界持續變化 [35]。因此該方法將每個被發現的假設視為需要關閉的新介面：以謂詞形式書寫，給出檢查，並在命題 3 下保持檢查。穩定的配置如同在拉格朗日點附近的航天器透過持續站位保持來維持。

分析單元是角色之間的交接。一個人在一個下午內可以是理論家、製造者和使用者，因此該方法適用於任何交接發生的場景，無論是在同一團隊內部還是跨組織之間。所有構建系統的方法：：從形式化方法到帶測試的大模型，再到手寫程式碼加審查：：都透過同一度量進行定位：其介面假設中顯式且已檢查的比例，取自第 8.1 節的清單協議。

<div id="11-conclusion" class="anchor-alias" aria-hidden="true"></div>

## 11. 結論

三體問題教會物理學：不穩定性可以源於簡單部件之間的關係，而當穩定性出現時，它是這些關係在共享框架中的一種特殊排列。計算也有其自身的三體：：理論家、製造者和使用者，其不穩定性來源於它們之間的介面，在這些介面上假設會交叉且未被書面記錄或檢查。一個旨在實現通用智慧的系統必須在所有三體以及堆疊的每一層上進行操作，因此不能將這些假設隱含留下。認真對待這一目標意味著要把每一個介面假設寫下來，並在每一次交叉時進行檢查。在這樣構建的堆疊中，修正會保留在產生的地方並向上傳播，系統在變化時仍保持其形態。這就是 AGI 追求如何在計算中解決三體問題的方式。

<div id="references" class="anchor-alias" aria-hidden="true"></div>

## 參考文獻

[1] Liu Cixin, *The Three-Body Problem*, translated by Ken Liu. Tor Books, 2014. Original Chinese edition 三体, Chongqing Publishing House, 2008. ISBN 978-0-7653-7706-7.

[2] H. Poincaré, "Sur le problème des trois corps et les équations de la dynamique," *Acta Mathematica* 13, 1890, pp. 1 to 270. Introduction: doi:10.1007/BF02392506

[3] J. Barrow-Green, *Poincaré and the Three Body Problem*. History of Mathematics 11, American Mathematical Society, 1997. doi:10.1090/hmath/011

[4] K. F. Sundman, "Mémoire sur le problème des trois corps," *Acta Mathematica* 36, 1913, pp. 105 to 179. doi:10.1007/BF02422379

[5] Q. Wang, "The global solution of the N-body problem," *Celestial Mechanics and Dynamical Astronomy* 50, 1991, pp. 73 to 88. doi:10.1007/BF00048987

[6] E. N. Lorenz, "Deterministic Nonperiodic Flow," *Journal of the Atmospheric Sciences* 20(2), 1963, pp. 130 to 141. doi:10.1175/1520-0469(1963)020<0130:DNF>2.0.CO;2

[7] N. C. Stone and N. W. C. Leigh, "A statistical solution to the chaotic, non-hierarchical three-body problem," *Nature* 576, 2019, pp. 406 to 410. doi:10.1038/s41586-019-1833-8

[8] E. J. Routh, "On Laplace's Three Particles, with a Supplement on the Stability of Steady Motion," *Proceedings of the London Mathematical Society* s1-6, 1874, pp. 86 to 97. doi:10.1112/plms/s1-6.1.86

[9] C. Moore, "Braids in classical dynamics," *Physical Review Letters* 70, 1993, pp. 3675 to 3679. doi:10.1103/PhysRevLett.70.3675

[10] A. Chenciner and R. Montgomery, "A Remarkable Periodic Solution of the Three-Body Problem in the Case of Equal Masses," *Annals of Mathematics* 152(3), 2000, pp. 881 to 901. doi:10.2307/2661357

[11] M. Šuvakov and V. Dmitrašinović, "Three Classes of Newtonian Three-Body Planar Periodic Orbits," *Physical Review Letters* 110, 114301, 2013. doi:10.1103/PhysRevLett.110.114301

[12] Mars Climate Orbiter Mishap Investigation Board, *Phase I Report*. NASA, 10 November 1999. https://llis.nasa.gov/llis_lib/pdf/1009464main1_0641-mr.pdf

[13] H. Wright, "Hyrum's Law." https://www.hyrumslaw.com/

[14] J. Spolsky, "The Law of Leaky Abstractions," *Joel on Software*, 11 November 2002. https://www.joelonsoftware.com/2002/11/11/the-law-of-leaky-abstractions/

[15] J. L. Lions (chair), *Ariane 5 Flight 501 Failure: Report by the Inquiry Board*. European Space Agency, 19 July 1996. https://esamultimedia.esa.int/docs/esa-x-1819eng.pdf

[16] G. Le Lann, "An analysis of the Ariane 5 flight 501 failure: a system engineering perspective," *Proceedings of the IEEE International Conference on the Engineering of Computer-Based Systems*, 1997, pp. 339 to 346. doi:10.1109/ECBS.1997.581900

[17] RISC-V International, *The RISC-V Instruction Set Manual, Volume I: Unprivileged Architecture*, version 20250508, preface. https://docs.riscv.org/reference/isa/v20250508/unpriv/colophon.html

[18] Apple, "Using Intel-based apps on a Mac with Apple silicon," Apple Support, article 102527, published 21 September 2026. https://support.apple.com/en-us/102527

[19] P. Zave and M. Jackson, "Four Dark Corners of Requirements Engineering," *ACM Transactions on Software Engineering and Methodology* 6(1), 1997, pp. 1 to 30. doi:10.1145/237432.237434

[20] S. Hooker, "The Hardware Lottery," *Communications of the ACM* 64(12), 2021, pp. 58 to 65. doi:10.1145/3467017

[21] D. Sculley, G. Holt, D. Golovin, E. Davydov, T. Phillips, D. Ebner, V. Chaudhary, M. Young, J.-F. Crespo and D. Dennison, "Hidden Technical Debt in Machine Learning Systems," *Advances in Neural Information Processing Systems* 28, 2015. https://papers.nips.cc/paper_files/paper/2015/hash/86df7dcfd896fcaf2674f757a2463eba-Abstract.html

[22] M. E. Conway, "How Do Committees Invent?" *Datamation* 14(4), April 1968, pp. 28 to 31. https://www.melconway.com/Home/Committees_Paper.html

[23] A. MacCormack, C. Baldwin and J. Rusnak, "Exploring the duality between product and organizational architectures: A test of the 'mirroring' hypothesis," *Research Policy* 41(8), 2012, pp. 1309 to 1324. doi:10.1016/j.respol.2012.04.011

[24] D. L. Parnas, "On the criteria to be used in decomposing systems into modules," *Communications of the ACM* 15(12), 1972, pp. 1053 to 1058. doi:10.1145/361598.361623

[25] C. Y. Baldwin and K. B. Clark, *Design Rules, Volume 1: The Power of Modularity*. MIT Press, 2000. doi:10.7551/mitpress/2366.001.0001

[26] R. M. Henderson and K. B. Clark, "Architectural Innovation: The Reconfiguration of Existing Product Technologies and the Failure of Established Firms," *Administrative Science Quarterly* 35(1), 1990, pp. 9 to 30. doi:10.2307/2393549

[27] J. H. Saltzer, D. P. Reed and D. D. Clark, "End-to-end arguments in system design," *ACM Transactions on Computer Systems* 2(4), 1984, pp. 277 to 288. doi:10.1145/357401.357402

[28] C. A. R. Hoare, "An axiomatic basis for computer programming," *Communications of the ACM* 12(10), 1969, pp. 576 to 580. doi:10.1145/363235.363259

[29] B. Meyer, "Applying 'design by contract'," *Computer* 25(10), 1992, pp. 40 to 51. doi:10.1109/2.161279

[30] B. H. Liskov and J. M. Wing, "A behavioral notion of subtyping," *ACM Transactions on Programming Languages and Systems* 16(6), 1994, pp. 1811 to 1841. doi:10.1145/197320.197383

[31] D. Garlan, R. Allen and J. Ockerbloom, "Architectural mismatch: why reuse is so hard," *IEEE Software* 12(6), 1995, pp. 17 to 26. doi:10.1109/52.469757

[32] D. Garlan, R. Allen and J. Ockerbloom, "Architectural Mismatch: Why Reuse Is Still So Hard," *IEEE Software* 26(4), 2009, pp. 66 to 69. doi:10.1109/MS.2009.86

[33] N. G. Leveson, *Engineering a Safer World: Systems Thinking Applied to Safety*. MIT Press, 2012. doi:10.7551/mitpress/8179.001.0001

[34] R. I. Cook, "How Complex Systems Fail," Cognitive Technologies Laboratory, University of Chicago, 1998. https://how.complexsystems.fail/

[35] M. M. Lehman, "Programs, life cycles, and laws of software evolution," *Proceedings of the IEEE* 68(9), 1980, pp. 1060 to 1076. doi:10.1109/PROC.1980.11805

[36] G. Klein, K. Elphinstone, G. Heiser, J. Andronick, D. Cock, P. Derrin, D. Elkaduwe, K. Engelhardt, R. Kolanski, M. Norrish, T. Sewell, H. Tuch and S. Winwood, "seL4: Formal Verification of an OS Kernel," *Proceedings of the 22nd ACM Symposium on Operating Systems Principles*, 2009, pp. 207 to 220. doi:10.1145/1629575.1629596

[37] S. Legg and M. Hutter, "Universal Intelligence: A Definition of Machine Intelligence," *Minds and Machines* 17(4), 2007, pp. 391 to 444. doi:10.1007/s11023-007-9079-x

[38] M. R. Morris, J. Sohl-Dickstein, N. Fiedel, T. Warkentin, A. Dafoe, A. Faust, C. Farabet and S. Legg, "Levels of AGI for Operationalizing Progress on the Path to AGI," *Proceedings of the 41st International Conference on Machine Learning*, 2024. arXiv:2311.02462

[39] X. Leroy, "Formal verification of a realistic compiler," *Communications of the ACM* 52(7), 2009, pp. 107 to 115. doi:10.1145/1538788.1538814

[40] X. Yang, Y. Chen, E. Eide and J. Regehr, "Finding and understanding bugs in C compilers," *Proceedings of the 32nd ACM SIGPLAN Conference on Programming Language Design and Implementation*, 2011, pp. 283 to 294. doi:10.1145/1993498.1993532

[41] C. Newcombe, T. Rath, F. Zhang, B. Munteanu, M. Brooker and M. Deardeuff, "How Amazon Web Services uses formal methods," *Communications of the ACM* 58(4), 2015, pp. 66 to 73. doi:10.1145/2699417

[42] A. Kennedy, "Types for Units-of-Measure: Theory and Practice," in *Central European Functional Programming School*, Lecture Notes in Computer Science 6299, Springer, 2010, pp. 268 to 305. doi:10.1007/978-3-642-17685-2_8

[43] R. Landauer, "Irreversibility and Heat Generation in the Computing Process," *IBM Journal of Research and Development* 5(3), 1961, pp. 183 to 191. doi:10.1147/rd.53.0183

[44] C. E. Shannon, "A Mathematical Theory of Communication," *Bell System Technical Journal* 27(3), 1948, pp. 379 to 423 and 623 to 656. doi:10.1002/j.1538-7305.1948.tb01338.x

[45] A. Cockburn, "Hexagonal architecture (Ports and Adapters)," Alistair Cockburn Technical Essays, 2005. https://alistair.cockburn.us/hexagonal-architecture/

[46] Texas Instruments, *TMS320 Family Development Support Reference Guide* (`SPRU011`), Table 2-3, p. 2-13, 1986 (`256`-point complex `FFT`: `16 ms` `TMS32010`, `3.44 ms` `TMS320C25` radix-2 looped; `64`-point: `555 µs` `TMS32010`, `217 µs` `TMS320C25`). https://bitsavers.org/components/ti/TMS320xx/tools/TI_TMS320_Development_Support_Reference_Guide_1986.pdf

[47] R. H. Cushman, "EDN Product Showcase: ICs and semiconductors," *EDN*, 16 July 1982 (publisher online reprint; `TMS320` `32`-point complex `FFT` in `272 µs`). https://www.edn.com/edn-product-showcase-ics-and-semiconductors/

[48] J. A. S. Angus and M. T. Whitaker, "Parameter extraction using the Winograd Fourier transform," *Proceedings of the European Conference on Speech Technology (ECST)*, Edinburgh, pp. 1144 to 1147, 1987. doi:10.21437/ECST.1987-59
