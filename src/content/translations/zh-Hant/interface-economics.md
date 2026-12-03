---
title: "未經審視的介面的代價"
deck: "介面故障的代價，只採用原始來源明確給出的數字，並把每個數字標註為核算成本、模型估計或調查估計。"
lang: "zh-Hant"
source: "interface-economics"
complete: true
---

*版本 1.0，2026 年 10 月 11 日。LaTeX PDF：[/pdfs/latex/interface-economics.pdf](/pdfs/latex/interface-economics.pdf)（[原始檔](/pdfs/latex/interface-economics.tex)）。*

<div id="abstract" class="anchor-alias" aria-hidden="true"></div>

## 摘要

本文彙集了在系統各部分之間的交接處發生的故障的已公佈代價，並按每個數字的產生方式為其貼上標籤。本文不把它們相加成一個總數。

**用平常話說**

1. 交接處的一些故障有確切的價格，比如一個損失的火星探測器，代價達數億美元。
2. 更大的全國性數字是來自調查和模型的估計，其中沒有一個只統計交接故障。
3. 寫下並檢查每一方所作的假設成本很低，但做這件事的人付出代價，而所有人都受益，所以這件事往往沒人去做。

<div id="0-definitions-and-scope" class="anchor-alias" aria-hidden="true"></div>

## 0. 定義與範圍

**介面**是一種交接，一方的輸出越過它成為另一方的輸入：從陳述系統應當做什麼的人（理論者），到構建系統的人（製造者），再到執行系統的人（使用者），或者在軟體與硬體棧的兩個層級之間。**介面假設**是對越過交接的值所施加的一個條件，接收方依賴它來保證自身的正確性，比如單位、範圍、型別、版本或執行包絡。當一個假設被依賴，卻既沒有寫下也沒有被檢查時，它就是**未經審視的**。一大批工程文獻，從 Garlan、Allen 和 Ockerbloom 關於架構失配的研究，到 Leveson 把事故視為互動故障的研究，都把許多系統故障定位在這樣的假設上 [18, 19]。本文追問這些故障的代價是多少，並且只用原始來源明確給出的數字來回答。每個數字都按種類標註。**核算成本**是機構或企業報告的實際支出或損失。**模型估計**是用一種明確陳述的方法，從調查、訪談或二手資料中得出的數字。**預測**是關於未來的陳述。這三種數字不相加。

單次介面故障的核算成本巨大而具體：包含火星氣候探測者號在內的火星勘測者 1998 專案耗資 3.276 億美元 [1]，ESA 批准了 2.14 億 ECU，用於挽回在首次 Ariane 5 發射中損失的 Cluster 任務 [4]。模型估計更大，也更寬泛：NIST 估算，美國軟體測試基礎設施不足造成的年度代價為 595 億美元 [6]，美國資本設施行業互操作性不足造成的代價為每年 158 億美元 [7]。CISQ 估算，2022 年美國軟體質量低劣的代價不低於 2.41 萬億美元，累積的技術債約為 1.52 萬億美元 [8]。這些數字都不是單獨衡量介面故障的。每一個都包含了它。

<div id="1-kinds-of-number" class="anchor-alias" aria-hidden="true"></div>

## 1. 數字的種類

關於軟體故障的經濟論斷以三種形式流傳，它們看起來相似，其實不同。專案預算是會計記錄。全國成本估計是一個模型的輸出，模型的輸入是調查、案例研究和關於規模的假設。預測則兩者都不是。本文遵循一條規則：每個數字都帶有它的種類、它的來源，以及它實際統計的是什麼。

把"介面故障"的代價當作單一年度總數的數字在流傳，卻沒有說明方法。第 3 節中的原始估計沒有一個把介面單獨分離出來，因此本文不把它們對應到任何單一總數上。

<div id="2-single-failures-accounted" class="anchor-alias" aria-hidden="true"></div>

## 2. 單次故障：核算

**火星氣候探測者號。** 這裡的介面是一個單位：以磅力秒為單位的推進器衝量資料被當作牛頓秒讀取 [2]。NASA 的專案概況說明給出，火星勘測者 1998 專案的成本為 3.276 億美元，涵蓋探測者號與火星極地著陸器兩者：航天器研製 1.931 億美元，發射 9170 萬美元，執行 4280 萬美元 [1]。當時的報道稱，僅探測者號本身就是一個 1.25 億美元的航天器 [3]。種類：專案的核算成本，並附有單個航天器的報道數字。

**Ariane 5 Flight 501 與 Cluster。** 這裡的介面是一個包絡：從 Ariane 4 複用的軟體假設了一個水平速度範圍，而新運載火箭超出了這個範圍 [5]。四顆 Cluster 衛星損失。ESA 關於挽回工作的記述，記錄了其科學計劃委員會在 1996 年為各個方案所定的價格，其中包括按原設計重建四顆衛星需 3.51 億記賬單位；1997 年，ESA 以 2.14 億 ECU 批准了一項挽回任務，即 Cluster II [4, 17]。種類：ESA 所選挽回方案的核算成本，它是損失的下界，而不是衛星的價值或被推遲的科學研究的價值。

這兩個案例確定了問題的形狀。在每個案例中，每個機構都做好了自己的工作，而代價落在介面上。在每個案例中，本可以發現失配的檢查，其成本相對於損失而言都很低。兩個案例都不能放大成一個全國性數字，因為單次事故不是樣本。

<div id="3-national-estimates-modeled" class="anchor-alias" aria-hidden="true"></div>

## 3. 全國估計：模型

![本文引用的原始估計的條形圖，美元軸為對數刻度，按種類著色。核算成本：火星勘測者 1998 專案 3.276 億美元，Cluster II 挽回任務 2.14 億 ECU。模型估計：NIST 2004 年美國資本設施行業互操作性不足，每年 158 億美元；NIST 2002 年軟體測試基礎設施不足，每年 595 億美元；Stripe 2018 年開發者花在糟糕程式碼上的時間，每年約 850 億美元；CISQ 2022 年技術債，累積約 1.52 萬億美元；CISQ 2022 年美國軟體質量低劣的代價，2022 年至少 2.41 萬億美元。](/figures/interface-economics/estimates-by-kind.svg)

*圖 1。按種類劃分的估計。資料圖，對數軸。數值按來源所印 [1, 4, 6, 7, 8, 9]。各條形不可相加：CISQ 的總數包含與 NIST 和 Stripe 數字重疊的類別，而且一個存量（技術債）與若干年度流量畫在一起。另提供一份 [PNG 副本](/figures/interface-economics/estimates-by-kind.png)。*

**軟體測試，NIST 2002。** RTI International 受 NIST 委託估算，軟體測試基礎設施不足使美國經濟每年付出 222 億至 595 億美元，其中較高的數字是總成本，較低的數字是可行的改進能夠消除的部分 [6]。其方法把對兩個行業（交通運輸製造業和金融服務業）的開發者與使用者的調查，同向全國經濟的外推結合起來。種類：模型估計。

**互操作性，NIST 2004。** Gallaher 及其同事受 NIST 委託，根據對業主、運營者、建築師、工程師和承包商的訪談與調查，估算美國資本設施行業互操作性不足的代價為每年 158 億美元 [7]。這裡的互操作性是指在軟體系統之間交換和使用設計與運營資料的能力，它是摘要所定義意義上的一個介面。報告說明，其數字略去了它無法量化的成本。種類：模型估計，單一行業，被表述為保守估計。

**軟體質量低劣，CISQ 2022。** 資訊與軟體質量聯盟（CISQ）估算，2022 年美國軟體質量低劣的代價已增長到至少 2.41 萬億美元，累積的技術債已增長到約 1.52 萬億美元 [8]。報告由若干類別構建出總數：執行故障、失敗的專案、遺留系統問題，以及歸因於軟體漏洞的網路犯罪損失；其大部分輸入取自二手來源，其網路犯罪部分是把一項全球預測分攤到美國 [8]。種類：部分建立在其他估計之上的模型估計。它是這一領域有記載的最大數字，而且它是軟體質量整體的數字，不是介面的數字。

**開發者時間，Stripe 2018。** Stripe 與 Harris Poll 合作開展的一項調查報告，開發者每週約花 17.3 小時在除錯和重構等維護工作上，每週約花 4 小時在"糟糕程式碼"上，報告把後者估值為全球每年近 850 億美元 [9]。種類：基於調查的估計。

這些數字共有的是一種結構，而不是一個總數。每一個統計的都是一個被依賴而未被檢查的假設的代價：一條未經測試的路徑，一種無法跨系統傳遞的資料格式，一個位於邊界上的漏洞，一個沒有人能重新陳述其契約的遺留系統。一個沒有在產生處被檢查的失配，會作為格式良好的輸入傳給它之上的每一個層級，因此它的代價出現在遠離其原因的地方，就像火星氣候探測者號的導航解那樣，它內部自洽，卻是錯的 [2]。這也是全國估計必須靠模型而不能靠計數的原因。

<div id="4-technical-debt-is-an-interface-account" class="anchor-alias" aria-hidden="true"></div>

## 4. 技術債是一本介面賬

Cunningham 在 1992 年提出技術債，指交付其結構尚未與團隊所學相匹配的程式碼所付出的代價，在債務償還之前，此後的每一次修改都要支付利息 [10]。Sculley 及其同事表明，在機器學習系統中，這種債務的大部分位於模型之外，位於膠水程式碼、配置、資料依賴和未宣告的使用者之中 [11]。用上文定義的術語來說，技術債的很大一部分是記在賬上的一筆未經審視的介面假設的餘額，其利息是一個未被檢查的失配在每一次執行中向它之上的每一個層級收取的代價。

CISQ 估計美國累積的技術債約為 1.52 萬億美元，這是一個存量，以修復成本計量 [8]。第 3 節的年度數字是流量。其經濟後果是一個假設，在第 7 節中加以檢驗：在一個邊界上一次性支付的檢查，在整個工作負載上的成本，可能低於在故障所到達的每一個層級上反覆支付的代價。

<div id="5-standards-are-how-markets-close-interfaces" class="anchor-alias" aria-hidden="true"></div>

## 5. 標準是市場封閉介面的方式

經濟學家以另一個名字研究介面問題已有數十年：相容性。Katz 和 Shapiro 表明，當一個產品的價值隨其可協作的使用者數量上升時，企業實現相容的激勵取決於其規模和地位，市場可能提供過少的相容性 [12]。Farrell 和 Saloner 表明，由於每個使用者的選擇取決於他人的選擇，市場可能停留在舊標準上，也可能過快地轉向新標準 [13]。David 關於 QWERTY 鍵盤的歷史研究使路徑依賴變得具體 [14]。Baldwin 和 Clark 表明，設計規則，即事先固定的可見介面，正是模組化產業得以形成的前提 [15]。Swann 為英國政府所作的綜述總結了標準促進生產率和貿易的證據 [16]。

共同的線索是：介面是一種帶有私人成本的公共品。寫下一個假設並檢查它，會使越過該邊界的每一方受益，但成本由動手寫的人承擔。每一方都有理由把交接當作別人的工作。標準機構、監管者和平臺所有者，是歷史上承擔這一成本的機構。機器檢查的表示，比如攜帶計量單位的型別，或由模型檢查器檢查的形式化規格 [20, 21]，會把封閉一個介面的私人成本降向執行其檢查的成本。

<div id="6-generated-code-crosses-the-same-interfaces" class="anchor-alias" aria-hidden="true"></div>

## 6. 生成的程式碼跨越同樣的介面

由自動生成器產生的程式碼，跨越的邊界與手寫程式碼相同：在規格與實現之間，在庫與其使用者之間，在軟體與其下方的指令契約之間。每一次跨越都攜帶著假設，而生成器除非被構建為會檢查，否則不會檢查這些假設。因此，第 3 節的數字同樣關係到自動程式碼生成。如果軟體質量低劣的代價中有很大一部分是邊界上未被檢查的假設的代價，那麼封閉介面的價值可能超過更快寫程式碼的價值。這是一個關於價值所在的假設，而不是一項測量。第 7 節的協議就是測量它的方法。

<div id="7-propositions-and-protocols" class="anchor-alias" aria-hidden="true"></div>

## 7. 命題與協議

**命題 E1（介面占比）。** 在一組具有核算成本的軟體故障中，其原因為違反了介面假設（按摘要中的定義）的成本佔比，超過其原因完全位於某一個機構內部的成本佔比。

*協議：* 取一個帶有成本欄位的公開事故語料庫，比如機構的事故報告或監管檔案。由兩名編碼員在不知道成本的情況下，按摘要中的定義把每個原因歸類為介面原因或內部原因。報告按成本加權的介面占比及其自助法區間，以及編碼員之間的一致性。

**命題 E2（檢查划算）。** 對於固定的工作負載，在一個介面上增加一項顯式檢查的成本，低於它所拒絕的故障的期望代價，後者按故障原本會到達的每一個層級求和。形式化地說，對於一個被跨越 $N$ 次的介面，設 $c$ 為一次檢查的成本（以美元計），$\pi$ 為一次跨越違反該假設的機率，$L_m$ 為一次未被發現的違反在它所到達的 $M$ 個層級中的第 $m$ 層所造成的代價（以美元計）。當 $N c < N \pi \sum_{m=1}^{M} L_m$，即 $c < \pi \sum_m L_m$ 時，檢查是划算的。第 2 節的兩個核算案例的 $\sum_m L_m$ 量級為 $10^8$ 美元，因此對於每次跨越成本低於 $10^8 \pi$ 美元的任何檢查，該條件都成立。

*協議：* 在一個各層級執行成本已知的系統上，以固定的種子集對每一條已記錄的介面假設注入一次違反，記錄每項檢查的成本，以及每一次未被發現的違反在其落點處的代價。兩者都以焦耳報告，並按所述價格以美元報告。

**命題 E3（封閉介面會降低其私人成本）。** 當介面假設是共享表示的一部分，並且按構造被檢查時，單獨一方封閉它的成本會降向執行該檢查的成本。

*協議：* 選擇組織之間的一次真實交接，比如交給實現者的一份規格。在一個實驗組中以散文文件承載它，在另一個實驗組中以機器檢查的表示承載它。記錄交接每一側的人工工時，以及每個實驗組中定位在介面上的故障，並給出 Wilson 95% 區間。

<div id="8-conclusion" class="anchor-alias" aria-hidden="true"></div>

## 8. 結論

未經審視的介面的代價是真實的、巨大的，而且衡量得很差。單次故障可以精確定價，它們表明，損失落在一個每個機構都以為屬於別人的邊界上。全國估計是模型，其中最大的那些描述的是軟體質量整體。沒有任何原始來源單獨給出介面故障的代價，本文也不提供這樣一個數字。證據所支援的是一種結構：代價在邊界上產生，向上傳播，並以債務的形式累積，所處的市場對已檢查介面這一公共品供給不足。第 7 節的命題說明了如何檢驗這一結構。

<div id="references" class="anchor-alias" aria-hidden="true"></div>

## 參考文獻

[1] NASA Jet Propulsion Laboratory, "Mars Climate Orbiter Fact Sheet," Mars Surveyor 1998 project. Archived copy: https://web.archive.org/web/20121003073752/http://mars.jpl.nasa.gov/msp98/orbiter/fact.html

[2] Mars Climate Orbiter Mishap Investigation Board, *Phase I Report*. NASA, 10 November 1999. https://llis.nasa.gov/llis_lib/pdf/1009464main1_0641-mr.pdf

[3] A. Pollack, "Two Teams, Two Measures Equaled One Lost Spacecraft," *The New York Times*, 1 October 1999. https://archive.nytimes.com/www.nytimes.com/library/national/science/100199sci-nasa-mars.html

[4] European Space Agency, "Cluster will fly again!," press release N° 12 1997, 26 March 1997. https://www.esa.int/Newsroom/Press_Releases/Cluster_will_fly_again

[5] J. L. Lions (chair), *Ariane 5 Flight 501 Failure: Report by the Inquiry Board*. European Space Agency, 19 July 1996. https://esamultimedia.esa.int/docs/esa-x-1819eng.pdf

[6] RTI International for the National Institute of Standards and Technology, *The Economic Impacts of Inadequate Infrastructure for Software Testing*, Planning Report 02-3, May 2002. https://www.nist.gov/system/files/documents/director/planning/report02-3.pdf

[7] M. P. Gallaher, A. C. O'Connor, J. L. Dettbarn and L. T. Gilday, *Cost Analysis of Inadequate Interoperability in the U.S. Capital Facilities Industry*, NIST GCR 04-867, 2004. doi:10.6028/NIST.GCR.04-867

[8] H. Krasner, *The Cost of Poor Software Quality in the US: A 2022 Report*. Consortium for Information and Software Quality, 2022. https://www.it-cisq.org/the-cost-of-poor-quality-software-in-the-us-a-2022-report/

[9] Stripe, *The Developer Coefficient*, with Harris Poll, September 2018. https://stripe.com/files/reports/the-developer-coefficient.pdf

[10] W. Cunningham, "The WyCash portfolio management system," *OOPSLA 1992 Addendum*, *ACM SIGPLAN OOPS Messenger* 4(2), 1993, pp. 29 to 30. doi:10.1145/157710.157715

[11] D. Sculley, G. Holt, D. Golovin, E. Davydov, T. Phillips, D. Ebner, V. Chaudhary, M. Young, J.-F. Crespo and D. Dennison, "Hidden Technical Debt in Machine Learning Systems," *Advances in Neural Information Processing Systems* 28, 2015. https://papers.nips.cc/paper_files/paper/2015/hash/86df7dcfd896fcaf2674f757a2463eba-Abstract.html

[12] M. L. Katz and C. Shapiro, "Network Externalities, Competition, and Compatibility," *American Economic Review* 75(3), June 1985, pp. 424 to 440. RePEc:aea:aecrev:v:75:y:1985:i:3:p:424-40. https://www.jstor.org/stable/1814809

[13] J. Farrell and G. Saloner, "Standardization, Compatibility, and Innovation," *RAND Journal of Economics* 16(1), 1985, pp. 70 to 83. doi:10.2307/2555589

[14] P. A. David, "Clio and the Economics of QWERTY," *American Economic Review* 75(2), Papers and Proceedings, May 1985, pp. 332 to 337. RePEc:aea:aecrev:v:75:y:1985:i:2:p:332-37. https://www.jstor.org/stable/1805621

[15] C. Y. Baldwin and K. B. Clark, *Design Rules, Volume 1: The Power of Modularity*. MIT Press, 2000. doi:10.7551/mitpress/2366.001.0001

[16] G. M. P. Swann, *The Economics of Standardization: An Update*. Report for the UK Department for Business, Innovation and Skills, 2010. https://www.gov.uk/government/publications/economics-of-standardisation-update-to-report

[17] European Space Agency, "The Resurrection of the Cluster Scientific Mission," *ESA Bulletin* 91, 1997. https://www.esa.int/esapub/bulletin/bullet91/b91cred.htm

[18] D. Garlan, R. Allen and J. Ockerbloom, "Architectural mismatch: why reuse is so hard," *IEEE Software* 12(6), 1995, pp. 17 to 26. doi:10.1109/52.469757

[19] N. G. Leveson, *Engineering a Safer World: Systems Thinking Applied to Safety*. MIT Press, 2012. doi:10.7551/mitpress/8179.001.0001

[20] A. Kennedy, "Types for Units-of-Measure: Theory and Practice," in *Central European Functional Programming School*, Lecture Notes in Computer Science 6299, Springer, 2010, pp. 268 to 305. doi:10.1007/978-3-642-17685-2_8

[21] C. Newcombe, T. Rath, F. Zhang, B. Munteanu, M. Brooker and M. Deardeuff, "How Amazon Web Services uses formal methods," *Communications of the ACM* 58(4), 2015, pp. 66 to 73. doi:10.1145/2699417
