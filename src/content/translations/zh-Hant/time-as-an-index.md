---
title: "時間作為索引：查閱未來所需的條件"
deck: "一份針對將時間視為可查詢維度的正式、數值與實證審計，涵蓋複雜性理論、量子基礎、模擬鬆弛硬體、密碼學、Lean 4 核心驗證的地平線模型（C1 至 C4，M1 至 M8），以及 195 個已編目的異常與悖論。未連線外部牆壁或導軌電源監測器（board_metered 為 false）。"
lang: "zh-Hant"
source: "time-as-an-index"
complete: true
---

<div id="time-as-an-index-what-it-would-take-to-look-up-tomorrow" class="anchor-alias" aria-hidden="true"></div>

*修訂版 af57f48，2026 年 11 月 22 日。資料與摘要概覽: [/data/#time-as-an-index](/data/#time-as-an-index). 互動式活躍圖形: [/living/time-as-an-index/](/living/time-as-an-index/). LaTeX 歸檔副本: [/pdfs/latex/time-as-an-index.pdf](/pdfs/latex/time-as-an-index.pdf) ([source](/pdfs/latex/time-as-an-index.tex)).*

<div id="0-overview" class="anchor-alias" aria-hidden="true"></div>

## 0. 概述

如果能夠像查詢關係表中的索引行一樣直接查詢物理或計算系統的未來狀態，則順序的暴力搜尋：：密碼金鑰恢復、雜湊原像逆算以及工作量證明謎題求解：：將不再能夠保護機密，因為目標證據從未缺失，只是未被索引。本研究在計算複雜性理論、量子逆因果性、物理鬆弛硬體、密碼遊戲歸約、Lean 4 中的形式化驗證（`31` 個經核心檢查的定理且沒有 `sorry` 公理）、確定性數值與符號模型（`seed = 20261122`）以及三個結構化公共目錄共計 `195` 條目（`81` 條報告的時間異常、`40` 條物理頻域邊緣案例和 `74` 條基礎悖論）上檢驗該前提。未連線任何硬體軌道或交流牆電源計量器（`board_metered = false`）。

結論在形式閉合類時間曲線（CTC）與已知實驗室物理之間的邊界上呈現清晰分割。 在 Deutsch 的固定點閉合類時間曲線模型內部，多項式時間的經典和量子計算機均可達到完整的多項式空間計算能力，從而在一次固定點查詢中崩潰橢圓曲線簽名、對稱分組密碼、密碼雜湊、工作量證明謎題以及準備-測量量子金鑰分發（QKD），僅保留一次性密碼本等資訊理論方案。 在形式時間環之外，沒有已知的物理過程能夠實現提前查詢：量子逆因果解釋遵循無訊號定理，後選傳送環路需支付逆機率重複費用（$\sim 1/p$，在 $1/d^2$ 上達到 $d$ 狀態證據電路），模擬動力學求解器以步數換取指數級能量波動或指數級頻率精度，且每一個可實現的“未來索引”都歸結為受 Hellman $T \cdot M^2 = N^2$ 權衡限制的預計算，在一次 $N$ 步填充後產生鹽值並在構建開始前透過新挑戰抵消。

**用平常話說**

1. **在數學時間環內部，幾乎所有基於數學的鎖一次性開啟。** 如果硬體能夠強制將暫存器送入自身過去並保持不變，僅一致性就會迫使非確定性和多項式空間答案以多項式門數出現；只有一次性密碼本等資訊理論秘密能夠存活。
2. **在已知物理中，沒有任何東西能夠將可讀答案向後傳送。** 量子延遲選擇和逆因果模型嚴格遵守邊際無訊號，後選會丟棄大約 $1/p$ 次失敗執行以保留一次一致執行；在 `81` 條審計的時間異常報告和 `40` 條頻率圖冊異常中，零個 Grade A 或 Grade B 案例能夠作為未解釋的來自未來的接收存活。
3. **今天所有可行的“明日查詢”都是提前支付的預計算。** 構建表格將搜尋提前到填充成本 $N$，遵循 $T \cdot M^2 = N^2$，每擦除一位至少消耗 $k_B T \ln 2$，並且在出現新鹽值或前塊雜湊阻止問題直至使用時刻時完全失效。

研究中的每一條實質性陳述都帶有四種顯式認識論標籤之一。

| Claim label | Operational meaning in this study |
| :--- | :--- |
| **`Established`** | 在其所述的形式模型內透過數學證明，或在同行評審的實驗物理中得到復現。 |
| **`Kernel-checked`** | 在 `Lean 4.36.0`（`code_and_proofs/lean/Horizon.lean` 和 `Paradox.lean`，已編目的 `31` 條定理，`0` 個 `sorry`、`0` 條自定義公理、`0` 個 `opaque`、`0` 個 `Lean.ofReduceBool`）中機械驗證，並在 Linux `bubblewrap`（`bwrap`）名稱空間沙箱內經 `lake check --paranoid` 的全部**六個獨立證明檢查器**一致接受（`con-leche --verified` 與 `con-ron --verified`：`58,796` 條宣告；`lean4lean`、`nanoda`、`leanchecker --paranoid` 與 `Lean v4.36.0`：`58,798` 條宣告）。在形式結構上建立數學一致性，絕不涉及自然界的物理主張。 |
| **`Conjecture`** | 連貫的理論提議或有爭議的經驗異常，具備明確的假設和可檢驗的反例，既未被證明也未被否定。 |
| **`Speculation`** | 未得到復現測量的支援，除非出現新物理否則與已確立的界限相矛盾，或被追溯至誤報/虛構（若有來源造假則標記為 `Debunked`）。 |

<div id="1-terms-and-acronyms" class="anchor-alias" aria-hidden="true"></div>

## 1. 術語與縮略語

<ul id="terms">
<li>CTC, CTCs, D-CTC, D-CTCs, P-CTC, P-CTCs: 閉合類時間曲線（們），Deutsch 固定點閉合類時間曲線（們），以及後選傳送閉合類時間曲線（們）</li>
<li>CR, CV, CNOT, SWAP: 遵守時間順序的暫存器，違反因果性的暫存器，受控非門，雙量子位元狀態交換門</li>
<li>PSPACE, NP, coNP, BQP, PP, PostBQP, HALT: 多項式空間複雜度類，非確定性多項式時間，NP 的補類，有界誤差量子多項式時間，機率多項式時間，後選有界誤差量子多項式時間，圖靈停機預言機</li>
<li>SAT, CNF, QKD, BB84, B92, OTP: 布林可滿足性問題，合取正規化，量子金鑰分發，Bennett‑Brassard 1984 協議，Bennett 1992 雙態協議，一次性密碼本</li>
<li>IND-CPA, IND-CCA, UUF-CMA, EUF-CMA: 選擇明文攻擊下的不可區分性，選擇密文攻擊下的不可區分性，選擇訊息攻擊下的通用不可偽造性，選擇訊息攻擊下的存在性不可偽造性</li>
<li>ECDSA, RSA, AES, SHA, PoW, ASIC, ASICs, IACR: 橢圓曲線數字簽名演算法，Rivest‑Shamir‑Adleman 加密體系，高階加密標準，安全雜湊演算法（SHA‑256 及雙重雜湊 SHA‑256d），工作量證明，專用積體電路，專用積體電路，國際密碼學研究協會</li>
<li>SQL, TSQL2, DAG, DFT, FFT, DPSS: 結構化查詢語言，時序 SQL2 規範，有向無環圖，離散傅立葉變換，快速傅立葉變換，離散平帶球面序列</li>
<li>TOPS, ARIA, BCI, BCIs, LLM, RL, IMO: 每秒萬億次操作，高階研究與發明局，腦機介面，腦機介面，大語言模型，強化學習，國際數學奧林匹克</li>
<li>DRM, AUC, QRNG, VLF, SEP, KJV, ZFC: Deese‑Roediger‑McDermott 虛假記憶正規化，受試者工作特徵曲線下面積，量子隨機數生成器，極低頻，斯坦福哲學百科全書，欽定版聖經，帶選擇公理的 Zermelo‑Fraenkel 集合論</li>
<li>MOND, RAR, CDM, LIGO, EHT, FRB, CMB, GRB, AGN, PTA, JWST, ALMA: 修正牛頓動力學，徑向加速度關係，冷暗物質（平坦 Lambda‑CDM），鐳射干涉引力波天文臺，事件視界望遠鏡，快速射電暴，宇宙微波背景，伽馬射線暴，活動星系核，脈衝星計時陣列，詹姆斯·韋伯太空望遠鏡，阿塔卡馬大型毫米/亞毫米陣列</li>
<li>HVP, QCD, QED, EFT, AMPS, DESI, SH0ES: 強子真空極化，量子色動力學，量子電動力學，有效場論，Almheiri‑Marolf‑Polchinski‑Sully 防火牆論證，暗能量光譜儀，超新星及 $H_0$ 用於狀態方程</li>
<li>OPERA, LSND, BEST, MICROSCOPE, GPS, RTG: 振盪專案與乳膠跟蹤裝置，液體閃爍體中微子探測器，Baksan 靜止轉變實驗，微衛星等效原理觀測實驗，全球定位系統，放射性同位素熱電發電機</li>
<li>AIR, SPR, DNA, NRC, TSVF, EPR, SNR, QNM, ULP, CODATA, DOI: 美國研究所，超心理學研究會，脫氧核糖核酸，國家研究委員會，兩態向量形式，愛因斯坦‑波多爾斯基‑羅森，訊雜比，準常模，最後有效位，國際科學理事會資料委員會，數字物件識別符號</li>
<li>TA, TA001, TA007, TA008, TA009, TA011, TA012, TA014, TA015, TA016, TA017, TA025, TA030, TA031, TA032, TA033, TA036, TA053, TA062, TA063, TA064, TA065, TA066, TA067, TA070, TA077, TA081: 時間異常目錄條目識別符號（`data/temporal-anomaly-catalog.csv`）</li>
<li>AA, AA01, AA02, AA03, AA04, AA05, AA06, AA07, AA08, AA09, AA10, AA11, AA12, AA17, AA18, AA19, AA26, AA31, AA32, AA34, AA37, AA38, AA40: 頻率異常圖集條目識別符號（`data/anomaly-atlas.csv`）</li>
<li>CSV, JSON, NDJSON, API, PyPI, AGPL, GPL, IP, CD, PROJEKT, WebMCP, RCE, LUT6: 逗號分隔值，JavaScript 物件表示法，換行分隔的 JavaScript 物件表示法，應用程式程式設計介面，Python 包索引，GNU Affero 通用公共許可證，GNU 通用公共許可證，智慧財產權，CD PROJEKT 公司商標持有者，Web 模型上下文協議，Reality Code Engine [same house]，6 輸入布林查詢表 [same house]</li>
<li>CVE, CWE, FRO, GMP, WHNF, CIC, FFI, RAPL: 通用漏洞披露，通用缺陷列舉，Lean 聚焦研究組織，GNU 多精度算術庫，弱頭正規化，歸納構造演算，外部函式介面，以及執行平均功率限制</li>
</ul>

為了使前向引用從上至下保持透明，第 1 節定義記號，第 2 節回顧時間迴圈複雜度，第 3 節討論時間索引和 Hellman 預計算，第 4 節分析逆因果和物理鬆弛，第 5 節對映密碼學存活性，第 6 節評估候選公理 `A1 to A8` 與零點條件 `Z1 to Z6`，第 7 節證明 Horizon 條件 `C1 to C4` 並執行模型 `M1 to M8`，第 8 節審計三個經驗賬本（`TA001` 到 `TA081`、`AA01` 到 `AA40`、以及 `P01 to P74`），第 9 節整合偽證 `F1 to F19` 以及遊戲機制。此前的 Open Interface Engineering 研究 - [Thermodynamic Bounds and an Optimal Tempo](/papers/agency/)、[Metered Commit Gates](/papers/gates/)、[Deterministic Null](/papers/deterministic-null/)、以及 [Downward LUT6 Compilation](/papers/lut-adapt/) - 為 `[same house]` 伴隨文獻，僅作架構上下文引用。

<div id="2-formal-models-of-time-loops-in-computation-d-ctc--pspace-p-ctc--pp-unbounded-δ2" class="anchor-alias" aria-hidden="true"></div>

## 2. 計算中時間迴圈的正式模型（`D-CTC = PSPACE`，`P-CTC = PP`，無界 $\Delta_2$）

Deutsch（1991）透過要求閉合類時間曲線邊界的運動學自洽性，解決了有限量子暫存器上的經典祖父悖論。設在 $\mathcal{H}_{\text{CR}}$ 上的遵循因果順序的輸入態 $\rho_{\text{in}}$ 透過聯合酉運算元 $U$ 與在 $\mathcal{H}_{\text{CV}}$ 上重新進入自身過去的違背因果性的暫存器 $\rho_{\text{CTC}}$ 發生相互作用。自洽性要求 $\rho_{\text{CTC}}$ 成為誘導量子通道（模型內部標記為 `Established`）的固定點：

$$\rho_{\text{CTC}} = \mathrm{Tr}_{\text{CR}}\!\left[\, U \left(\rho_{\text{in}} \otimes \rho_{\text{CTC}}\right) U^\dagger \,\right], \qquad \rho_{\text{out}} = \mathrm{Tr}_{\text{CV}}\!\left[\, U \left(\rho_{\text{in}} \otimes \rho_{\text{CTC}}\right) U^\dagger \,\right].$$

由於在有限維緊湊凸態空間上的每個完全正跡保持通道至少存在一個 Schauder‑Brouwer 固定點，任何電路都不會觸發邏輯矛盾；相反，確定性的悖論會轉化為混合態。關鍵在於，由於 $\rho_{\text{CTC}}$ 依賴於 $\rho_{\text{in}}$，有效的輸入到輸出對映 $\rho_{\text{in}} \mapsto \rho_{\text{out}}$ 在 $\rho_{\text{in}}$ 上是 **非線性** 的。正是這種非線性：：而非單純的量子疊加：：推動了所有形式的 CTC 模型中的計算躍遷。

| 正式結果 | 數學陳述 | 出版地點 / 狀態 | 認識論標籤 |
| :--- | :--- | :--- | :--- |
| **Brun (2003)** | 經典固定點暫存器檢查來自未來的候選因子，否則執行窮舉回退搜尋，僅在因子出現且不執行搜尋時一致。 | *Found. Phys. Lett.* 16:245 | **`Established`** (classical model) |
| **Bacon (2004)** | 多項式門量子電路耦合 `D-CTC` 量子位元透過在環路傳遞中指數放大微小狀態分離來求解 `NP` 完全 `SAT`。 | *Phys. Rev. A* 70:032309 | **`Established`** (in `D-CTC` model) |
| **Aaronson & Watrous (2009)** | 經典和量子多項式時間 `D-CTC` 機器具有相同的計算能力：$\mathrm{P}_{\text{CTC}} = \mathrm{BQP}_{\text{CTC}} = \mathrm{PSPACE}$。對抗性固定點選擇保持在 $\mathrm{PSPACE}$ 內。 | *Proc. R. Soc. A* 465:631 | **`Established`** (in `D-CTC` model) |
| **Bennett, Leung, Smith & Smolin (2009)** | 在*標記*統計集合上，`D-CTC` 演化違反凸線性性；在標記混合上定義計算可消除狀態判別捷徑。 | *Phys. Rev. Lett.* 103:170502 | **`Established`** critique; interpretation contested |
| **Lloyd et al. (2011)** | `P-CTC` 透過基于貝爾態後選的量子遙傳實現時間環路，對不一致分支賦予零權重；計算能力等價於 $\mathrm{PostBQP} = \mathrm{PP}$。 | *Phys. Rev. Lett.* 106:040403; *Phys. Rev. D* 84:025007 | **`Established`** (circuit model & photonic test of circuit, not a spacetime CTC) |
| **Brun, Wilde & Winter (2013)** | 多項式 `D-CTC` 電路以任意保真度克隆任意量子態，使 `D-CTC` 狀態空間實際上可被經典訪問。 | *Phys. Rev. Lett.* 111:190401 | **`Established`** (in `D-CTC` model) |
| **Aaronson, Bavarian, Gueltrini et al. (2024 v2)** | 無界寬度 `D-CTC` 圖靈機恰好決定 $\Delta_2 = \mathrm{P}^{\mathrm{HALT}}$（可歸約到停機問題的語言），糾正了 Raat (2023) 指出的 2016 預印本錯誤。 | `arXiv:1609.05507v2` (Oct 2024) | **`Established`** (corrected preprint) |

兩個結構性細節支配每個固定點演算法。首先，在 Brun (2003) 的知識創造構造中，回退的窮舉迴圈在一致歷史中從未執行，但**必須在電路描述中物理存在並能夠終止**；刪除回退會恢復諸如 `0` 的平凡非解固定點。其次，固定點不必唯一（`polchinski_multiplicity`）。復現 Bishop 的 `Qhronology`（`arXiv:2601.17459`, `v1.2.1`, AGPL-3.0-or-later non-commercial）祖父電路：：在 `CV` 上受控的 `CNOT` 以 `CR` 為目標，隨後 `SWAP`，輸入為 $|0\rangle\langle 0|_{\text{CR}}$：：在精確符號 SymPy（`M2`, `code_and_proofs/run_models_m1_m8.py`）下產生整個一引數對角族 $\rho_{\text{CR}} = \rho_{\text{CV}} = g|0\rangle\langle 0| + (1-g)|1\rangle\langle 1|$（$g \in [0,1]$）在 `D-CTC` 下，而 `P-CTC` 將 `CR` 唯一投影到 $|+\rangle\langle +|$，並伴隨最大混合 $\rho_{\text{CV}} = I/2$。

<figure class="my-8">
  <img src="/figures/time-as-an-index/ctc-vs-physics-hierarchy.svg" alt="五層層級比較無限制 D-CTC、多項式 D-CTC、後選 P-CTC、標準量子 BQP 與已知物理索引對密碼學存活性的影響。" />
  <figcaption>圖 1. 複雜度上限與密碼學存活性，從形式閉合類時間迴路（<code>Δ₂</code> 和 <code>PSPACE</code>）一直到後選電路（<code>PP</code>）、標準量子演算法（<code>BQP</code>）以及物理可實現的預計算（<code>Hellman T·M² = N²</code>）。合成圖示，非硬體功耗讀數。</figcaption>
</figure>

<div id="3-time-as-an-index-in-known-physics-temporal-databases-retroactive-lower-bounds-and-hellmans-tm2n2" class="anchor-alias" aria-hidden="true"></div>

## 3. 已知物理學中作為索引的時間：時間資料庫、追溯下界與 Hellman's $T \cdot M^2 = N^2$

電腦科學已經將已記錄的過去時間視為顯式索引（`Established`）：

1. **時序關係表和事件日誌**：`SQL:2011` 標準化了應用時間和系統版本化表，遵循 Snodgrass 的 `TSQL2` 設計（Kulkarni 和 Michels 2012），而確定性記錄與重放偵錯程式如 `rr`（O'Callahan 等 2017）透過記錄非確定性輸入並前向重執行轉移來重建過去的程式狀態。
2. **持久化與回溯資料結構**：Driscoll、Sarnak、Sleator 和 Tarjan（1989）證明，全持久化：：查詢或分支任何過去版本且從不修改歷史：：每步僅增加 $O(\log n)$ 開銷。相比之下，Demaine、Iacono 和 Langerman（2007）證明，*回溯*資料結構：：在過去時間戳 $t_0$ 插入或刪除操作並在隨後 $r$ 次操作中查詢更新後的現在：：一般情況下需要 $\Omega(r / \log r)$ 倍的乘法開銷（`Established`）。重寫早期步驟會迫使對其後鏈進行因果重新評估。
3. **預計算作為唯一的物理未來索引**：對一個 $N$-狀態確定性對映 $f : \{0,\dots,N-1\} \to \{0,\dots,N-1\}$ 的未記錄未來狀態進行索引，需要提前評估 $f$。Hellman（1980）使用長度為 $t$ 的 $m$ 雜湊鏈量化了這種權衡：儲存 $(x_{\text{start}}, x_{\text{end}})$ 對佔用 $M = m$ 詞的記憶體，線上求逆需要在覆蓋 $m t^2 = N$ 狀態的 $t$ 張表中進行 $T = t^2$ 次評估，且組合記憶體 $M_{\text{tot}} = m t$ 滿足（`Established`）：

$$T \cdot M_{\text{tot}}^2 = N^2 \qquad \text{after a one-time table fill of } \Theta(N) \text{ evaluations.}$$

在平衡執行點 $M_{\text{tot}} = T = N^{2/3}$（對於 $N = 2^{16} = 65{,}536$，$N^{2/3} \approx 1{,}625.5$）時，線上查詢之所以快速，僅因為填充工作已在前期支付了完整的 $N$ 步窮舉搜尋，隨後透過 Oechslin（2003）彩虹表在常數因子上進一步最佳化，並由 Fiat 和 Naor（2000）證明對通用隨機函式是最優的，同時符合 Bennett（1989）可逆鋪石界限。使用 $s$ 隨機位進行加鹽會將填充工作乘以 $2^s$，而將查詢繫結到新挑戰（請求後 nonce 或前一區塊頭雜湊）則將預計算表的複用率降至零（在 `M7` 中對 `200` 次新塊試驗的複用率為 `0.0%`，而單表未加鹽恢復的複用率為 `34.0%`）。

<div id="4-retrocausality-no-signalling-physical-settling-and-the-gabor-frequency-window" class="anchor-alias" aria-hidden="true"></div>

## 4. 逆因果律、無訊號傳輸、物理沉降與 Gabor 頻率窗

<div id="41-quantum-retrocausality-and-the-postselection-bill" class="anchor-alias" aria-hidden="true"></div>

### 4.1 量子逆因果律與後選擇代價

若干基礎方案使用未來邊界條件描述量子關聯：Aharonov‑Bergmann‑Lebowitz（1964）雙態向量形式（`TSVF`，`Established` 為等價改寫），Leifer 與 Pusey（2017）定理指出任何 $\lambda$‑介導的時間對稱本體論若要再現糾纏必須容許逆因果關聯（在給定假設下 `Established`），Price 與 Wharton（2015）之鋸齒閱讀（`Speculation` 為新物理），Castagnoli（2009‑2025）解釋規則將量子查詢計數與獲得一半解位的經典學習者進行比較（`Conjecture`），以及 Aharonov 與 Elitzur（`arXiv:2611.12971`，2026 年 11 月預印本）提出的雙支路時間平移模型，其中後選原子再激發僅在環境輻射記憶時間記憶體活：：大約為自由空間中的 $1\text{ fs}$：：隨後要求指數衰減的後選機率（`Conjecture`）。同樣，Ji、Lloyd 與 Wilde（*Phys. Rev. Lett.* 136:230801, 2026）從最大資訊和正則化 Doeblin 資訊推導出噪聲 `P-CTC` 逆因果容量，並明確指出標準量子力學允許零後向訊號傳遞（在 `P-CTC` 中 `Established`）。

這些框架皆未產生早期查詢 oracle，因為標準量子力學滿足 **no-signalling theorem**：對於任意雙體或雙時態 $\rho_{12}$ 以及任意透過設定 $y$ 自由選擇的未來/遠端儀器 $\{E_b^y\}$，只要滿足 $\sum_b E_b^y = I_2$，則較早的邊緣結果分佈嚴格獨立於 $y$：

$$P(a \mid x, y) = \mathrm{Tr}\!\left[(M_a^x \otimes I_2)\,\rho_{12}\right] = P(a \mid x).$$

以機率 $p$ 對期望的後選結果 $b = b^*$ 進行條件化，需要大約重複準備 $1/p$ 次（“anthropic computing”，Aaronson 2005）。在顯式的么正見證搜尋模型 `M2b`（`3` 到 `6` 位，位元，希爾伯特維度 $d = 2^n \in \{8, 16, 32, 64\}$）中，`P-CTC` 貝爾投影以精確機率 $P_{\text{post}} = 1/d^2$ 成功，需要期望重複 `64`、`256`、`1,024`、`4,096` 次：：嚴格而言比經典 $d/2$ 窮舉猜測（`4` 到 `32` 次查詢）更昂貴。

<div id="42-analog-settling-hardware-and-the-gabor-uncertainty-barrier" class="anchor-alias" aria-hidden="true"></div>

### 4.2 模擬沉降硬體與 Gabor 不確定性屏障

Physical relaxation machines 用連續動力學取代離散時鐘滴答，但每一種已分析的基底都將指數級組合硬度重新定位到另一種物理資源（`Established` 模式，Aaronson 2005）：

| Physical substrate | Mechanism | Limiting resource barrier | Status |
| :--- | :--- | :--- | :--- |
| **Physical reservoir computing** | 固定非線性介質投射過去的輸入流；線性讀出層訓練（Tanaka et al. 2019）。 | 對過去到達的因果濾波；對未來輸入零前瞻。 | **`Established`** |
| **Coherent Ising machines** | 簡併光學參量振盪器鬆弛至低損耗自旋態（Inagaki et al. 2016; McMahon et al. 2016）。 | 啟發式近似；連通性、校準以及硬例項求解時間仍未解決（*Nat. Rev. Phys.* 2026 年 11 月）。 | **`Established`**（啟發式） |
| **Continuous-time analog `SAT`** | 具有解吸引子的確定性常微分方程（Ercsey-Ravasz & Toroczkai 2011）。 | 多項式連續座標時間需要 **指數級輔助變數 / 能量波動** 跨越分形混沌盆地。 | **`Established`** |
| **Frequency-multiplexed memcomputing** | 將 $2^n$ 子集和編碼到諧波頻率中（Traversa & Di Ventra 2015）。 | 在有限頻寬內分辨 $2^n$ 頻率需要 $\delta f \sim 2^{-n}$，從而觀察視窗 $\Delta t \gtrsim 2^n$ 和每條線的 $2^{-n}$ 振幅（Aaronson 2015）。 | **`Speculation`**（多項式尺度有爭議） |
| **Thermodynamic & `p-bit` silicon** | Normal Computing `CN101`（2025 年 tape-out；ARIA 2026 年 bring-up）和 Extropic `Z1`（預計 `269,568` `p-bits`，`arXiv:2510.23972`）。 | 目標為線性代數/蒙特卡羅取樣；`1,000x`-`10,000x` 效率數字為廠商目標/預測，而非硬體層面的 `NP` 證明。 | **`Speculation`**（廠商目標） |

在頻域中表示軌跡 $x(t)$ 透過 $X(f) = \int x(t) e^{-2\pi i f t}\,dt$：：無論是數字上在 $O(N \log N)$ 運算（Cooley and Tukey 1965）還是光學上在矽金屬透鏡 `DFT` 陣列的單次傳播（Tanuwijaya et al. 2025, `arXiv:2502.08770`）以及光子聯合變換相關器（Yang et al. 2025, `arXiv:2504.01117`，投射 `305 TOPS/W`）：：都要求在變換之前完整的樣本視窗已存在，並遵循 Gabor（1946）均方根不確定性乘積（`Established`）：

$$\Delta t \cdot \Delta f \;\ge\; \frac{1}{4\pi}.$$

頻率變換以時間局部性換取頻譜解析度；它永不消除分離緊密模式所需的觀察時長。

<div id="5-cryptographic-consequences-ecdsa-sha-256d-proof-of-work-symmetric-ciphers-qkd-stateful-rewinding" class="anchor-alias" aria-hidden="true"></div>

## 5. 密碼學後果（`ECDSA`，`SHA-256d` 工作量證明，對稱密碼，`QKD`，有狀態回溯）

每個標準的公鑰、對稱金鑰和雜湊謎題都能在多項式時間內驗證候選見證，從而將金鑰恢復和隨機數搜尋置於 $\mathrm{NP}$（或 $\mathrm{NP} \cap \mathrm{coNP}$）$\subseteq \mathrm{PSPACE}$。因此，一個多項式 `D-CTC` 預言機在一次固定點評估中即可破壞所有計算密碼學，而現實中的量子和經典索引攻擊則在代數結構和輸入新鮮度上呈現明顯分界：

| 加密目標 | 正式 `D-CTC` (`PSPACE`) | 標準量子 (`BQP`) | 物理預計算 (`已知物理`) |
| :--- | :--- | :--- | :--- |
| **`ECDSA` / `secp256k1`** | **已破**（`1` 固定點查詢） | **已破** 在 $\mathrm{poly}(\log N)$ 透過 Shor 的群週期演算法 (Aggarwal et al. 2018) | **安全** 對於 256 位隨機曲線金鑰的通用表格安全 |
| **`SHA-256d` Proof of Work** | **已破** (`M7`: `1` 查詢解決 `8, 12, 16` 位謎題) | 二次 Grover $\frac{\pi}{4}\sqrt{N}$; **無淨優勢** 相較於專用 `ASIC` 時鐘速率的近期情況 | **安全**：頭部提交到 `prev_block_hash`，防止預塊表填充（`M7` 中 `0.0%` 重用） |
| **靜態雜湊原像** | **已破** | $2^n \to 2^{n/2}$ 查詢（Grover 最優） | **未加鹽的密碼** 降至 Hellman/彩虹表；每使用者鹽將填充乘以 $2^s$ |
| **Symmetric `AES-256`** | **已破**（已知明文金鑰搜尋） | $\sim 2^{128}$ Grover 查詢（保留 $\approx 128$ 位後量子安全） | 固定明文 Hellman 表在 $N = 2^{256}$ 不可行（Landauer 填充下限 $\approx 3.32 \times 10^{56}\text{ J}$） |
| **Prepare-and-measure `QKD` (`BB84`, `B92`)** | **在 `D-CTC` 中已破** 透過非線性狀態克隆/判別（Brun, Harrington & Wilde 2009；Bennett et al. 2009 對標記混合的爭議） | **安全** 基於希爾伯特空間不可克隆性和單配性 | 不適用（線上物理通道） |
| **有狀態 vs 無狀態遊戲** | 若金鑰是計算性的則已破 | 取決於底層原語 | **Meier (2022)** (`IACR ePrint 2022/1148`): 多項式限制的狀態回溯破壞有狀態 `IND-CCA` 和 `EUF-CMA` 記賬，而無狀態 `IND-CPA` 和 `UUF-CMA` 保持 |
| **一次性密碼本 (`OTP`) 與秘密共享** | **無條件安全** | **無條件安全** | **無條件安全**（所有明文保持等機率） |

<div id="6-candidate-searchable-time-axioms-a1a8-zero-point-ledger-z1z6-reconstruction-memory-and-bci-bits-per-joule" class="anchor-alias" aria-hidden="true"></div>

## 6. 候選可搜尋時間公理（`A1`-`A8`）、零點賬本（`Z1`-`Z6`）、重構記憶與 `BCI` 每焦耳位元數

<div id="61-testing-candidate-axioms-a1-to-a8-and-zero-point-ledger-z1-to-z6" class="anchor-alias" aria-hidden="true"></div>

### 6.1 測試候選公理 `A1 to A8` 與零點賬本 `Z1 to Z6`

| Candidate axiom | Evaluation against established physics | Label |
| :--- | :--- | :--- |
| **`A1`** (Time = net count of irreversible transitions; restored transitions add zero) | 在概念上與 Connes‑Rovelli (1994) 的熱時間以及 Barbour (2009) 的關係配置相聯絡，但光學鍾確認相對論的固有時間 $d\tau/dt = 1 + \Phi/c^2$ 與滴答耗散無關 (`F1`). | **`Conjecture`** |
| **`A2`** (Each bit restoration costs $k_B T \ln 2$) | 對 *盲* 2‑to‑1 復位嚴格成立（在 `300 K` 下為 `2.87e-21 J`，Landauer 1961）；已知的可逆反計算在熱力學上沒有下限 (Bennett 1973, `F2`). | **`Established`** (blind reset); conflicts for reversible |
| **`A3`** (Local arrow reversal where restoration succeeds) | 子系統熵可以局部下降，而向外輸出的熱浴熱量保持閉合系統熵在第二定律下不減. | **`Established`** locally |
| **`A4`** (Asynchronous cellular events stitched ~80 ms post‑hoc) | 成人人體包含 $\sim 3.0 \times 10^{13}$ 人體細胞和 $\sim 3.8 \times 10^{13}$ 細菌，日更換 $\sim 3.3 \times 10^{11}$ 細胞/天 (Sender, Fuchs & Milo 2016)，且閃光‑滯後感知整合隨後出現的 $\sim 80\text{ ms}$ (Eagleman & Sejnowski 2000; `F7`). | **`Established`** biology/percept; **`Speculation`** as fundamental physics |
| **`A5`** (Same‑element atoms lead/lag; retain distribution rather than mean) | 光學鍾在 $33\text{ cm}$ ($(4.1 \pm 1.6)\times 10^{-17}$, Chou et al. 2010) 以及跨越 $1\text{ mm}$ 的鍶 $-9.8(2.3)\times 10^{-20}\text{ mm}^{-1}$（匹配 $g/c^2 = 1.09\times 10^{-19}\text{ mm}^{-1}$, Bothwell et al. 2022) 上解析引力時延。測量的是速率梯度，而非未來訪問 (`F3`). | **`Established`** rates; **`Conjecture`** for extra information |
| **`A6`** (Temporal coexistence searchable like spatial coexistence) | Minkowski 符號 $(-,+,+,+)$ 將空間查詢限制在沿過去光錐 $J^-(o)$ 到達的訊號上；讀取 $J^-(o)$ 之外的記錄不違背無訊號傳遞原則 (`F4`, `F6`). | **`Speculation`** (for future cone) |
| **`A7`** (Cycles queryable in invertible Fourier / Compton basis) | Plancherel 恆等式 $E = h\nu$ 與 Cs‑133 物質波鍾接近 $\nu_C = 2.993 \times 10^{25}\text{ Hz}$ (Lan et al. 2013) 已得到驗證，但受 Gabor $\Delta t \cdot \Delta f \ge 1/(4\pi)$ 視窗界限限制 (`F5`). | **`Established`** math; **`Speculation`** as lived frame |
| **`A8`** (Querying time is querying vacuum energy) | 時間平移 Noether 共軛 **保持** 能量而非提供自由功；受零點賬本 `Z1 to Z6` 控制 (`F8`). | **`Established`** conjugacy; **`Speculation`** for net harvest |

對於真空能量提取（`Z1` 到 `Z6`），六條會計規則關閉每一個已知的實驗室迴圈（`Established`）：（`Z1`）靜止基態是被動的，$\mathrm{Tr}(U \rho_0 U^\dagger H) \ge E_0$（`500/500` Haar 隨機酉矩陣在 `M6` 中得到驗證，最小 $\Delta E = +0.347 > 0$）；（`Z2`）動態卡西米爾光子對 $\omega_1 + \omega_2 = \omega_d$ 直接從邊界泵汲取能量（Wilson 等 2011；`M6` 在 $r = 5.0$ 處的參量壓縮產生 $\sinh^2(5) = 5.51 \times 10^3$ 光子，由泵功支付）；（`Z3`）靜態鏡面吸引 $P = \pi^2 \hbar c / (240 a^4)$（在 $1\,\mu\text{m}$ 處為 `1.30e-3 Pa`，Lamoreaux 1997；在 $10\text{ nm}$ 處為 `1.30e5 Pa`）產生一次性功 $\pi^2 \hbar c / (720 a^3) = 4.33 \times 10^{-10}\text{ J/m}^2$，在 $1\,\mu\text{m}$ 處以相同方式在復位時償還（$W_{\text{net}} = 0$）；（`Z4`）反饋排序為每個被抹去的位元支付 $\ge k_B T \ln 2$；（`Z5`）實驗室參考系缺乏 CTC 或非靜止度規泵；以及（`Z6`）任何主張都必須在 $5\sigma$（`F8`）之上擁有閉環熱量計盈餘。

<div id="62-constructive-memory-provenance-fidelity-textual-timelessness-and-bci-throughput" class="anchor-alias" aria-hidden="true"></div>

### 6.2 構造性記憶、溯源保真度、文字無時性與 `BCI` 吞吐量

神經科學和認知心理學將人類記憶牢牢置於 **允許的過去光錐重建** 分支 (`C4`) 中，其中繫結失敗模式是 *來源* 而非向後因果 (`Established`)。

* **建構性回憶與編碼後失真**：在蛋白質合成阻斷下被重新啟用的記憶變得易變（Nader, Schafe & LeDoux 2000）；Bartlett（1932）的建構性回憶和Schacter（1999）的來源誤歸因在Loftus和Palmer（1974）中以量化形式出現，其中將動詞從*“smashed”*改為*“hit”*導致一週後錯誤的碎玻璃回憶率從`14%`上升到`32%`，在Roediger和McDermott（1995）的`DRM`正規化中，從未出現的關鍵誘餌在實驗1中被回憶的比例為`40%`，實驗2為`55%`（`F10`）。海馬逆向重放（Foster & Wilson 2006）、θ-γ相位編碼（Lisman & Jensen 2013）、預測處理（Friston 2010; Clark 2013）以及在未探索軌道前對`14.2%`合格事件的休息前演示（Dragoi & Tonegawa 2011）反映的是內部生成的先驗而非未來訊號。來源保真度透過$I(R; E) / H(R)$在重建$R$與編碼的過去記錄$E$之間進行量化。

* **媒體密度、目擊者轉述衰減與既視感**：糾正早期草稿中術語互換的錯誤，McLuhan的《Understanding Media》（1964）將*熱*媒體（如字母印刷）定義為高解析度/低參與度，而*冷*媒體定義為稀疏/高參與度；中性表述時，通道重建需求$D = 1 - I(X; C)/H(C)$利用內部生成的先驗（`Conjecture`）。在人類鏈條中（Wells & Olson 2003; NRC 2014），每跳保留率$f$隨$f^k$（$0.9^{10} = 0.35$）衰減。調查顯示約三分之二的成年人經歷過既視感（Brown 2004），但虛擬導航實驗確認即使有增強的知覺，下一轉預測仍保持在隨機水平（Cleary & Claxton 2018; `F12`），Bem（2011）的$d = 0.22$事後促進在大規模複製中失敗（Ritchie et al. 2012, $p = 0.83$; Galak et al. 2012, $N = 3{,}289$, $d = 0.04$; `F11`）。

* **經文與哲學的永恆性對映到因果錐**：經典文字：：`2 Samuel 23:2`（*“The Spirit of the Lord spake by me”*）、`Psalm 90:4`（*“a thousand years in thy sight are but as yesterday”*）、奧古斯丁《懺悔錄》XI.18-20（過去的事物作為記憶的現在，作為視野的現在，作為期待的未來，閱讀現在的跡象和因果），波愛修斯《慰藉》V.6（永恆作為超越時間序列的同步佔有），Weyl（1949）以及Barbour的時間膠囊：：區分位於時空之外的非時間立場（神學/形而上學，實驗物理學之外）與位於時空內部的具身觀察者，對後者而言，從過去光錐的星光和檔案中組裝更寬廣的“現在”是`Established`，而從外部接收特定未來結果$J^-(o)$將構成類時空訊號（`F4`, `F6`, `F11`, `Speculation`）。

* **人類輸出頻寬與`BCI`每焦耳位元數**：相對於$\sim 20\text{ W}$全腦代謝功率（Balasubramanian 2021）和$\sim 10^9\text{ bit/s}$感官攝入，人類行為吞吐量平均為$\sim 10\text{ bit/s}$（Zheng & Meister 2025），跨語言語音在`17`種語言中平均為`39 bit/s`（Coupé et al. 2019），產生$\eta = R/P \approx 0.5$至$1.95\text{ bit/J}$：：約為$310\text{ K}$Landauer上限$1/(k_B T \ln 2) = 3.37 \times 10^{20}\text{ bit/J}$的$1.7 \times 10^{20}$倍（`M5`）。皮層內語音`BCI`：：`78`詞/分鐘（$\approx 19\text{ bit/s}$, Metzger et al. 2023），`62`詞/分鐘（$\approx 15\text{ bit/s}$, Willett et al. 2023），以及`31.6`詞/分鐘（$\approx 7.7\text{ bit/s}$, Card et al. 2024）：：仍低於自然語音，並依賴語言模型先驗，其作者身份比例必須審計（`F13a`, `F13b`）。

<figure class="my-8">
  <img src="/figures/time-as-an-index/past-cone-provenance-dag.svg" alt="因果有向無環圖，比較實線的過去光錐記錄重建邊與虛線的推測時空訊號邊。" />
  <figcaption>圖 2. 允許的過去光錐重建（實線：有損編碼、已存記錄、模式/解碼器先驗以及來源門 <code>I(R;E)/H(R)</code>）與來自外部 <code>J⁻(o)</code> 的推測時空接收（虛線邊，在 <code>5σ</code> 下由 <code>F4, F6, F11, F12, F19</code> 測試）進行對比。</figcaption>
</figure>

<div id="7-the-horizon-theorem-c1c4-explicit-models-m1m8-and-lean-4-kernel-checked-proofs" class="anchor-alias" aria-hidden="true"></div>

## 7. 地平線定理（`C1`-`C4`）、顯式模型（`M1`-`M8`）與 Lean 4 核心驗證證明

<div id="71-formal-horizon-and-consistency-theorems-code_and_proofsleanhorizonlean" class="anchor-alias" aria-hidden="true"></div>

### 7.1 正式地平線與一致性定理（`code_and_proofs/lean/Horizon.lean`）

在任意時刻 $t$ 系統的狀態何時是當前記錄 $R$ 的一個定義良好的數學函式，且不違反相對論或量子力學？第 7 節將四個聯合相容的充分條件（`C1 to C4`）連同粗粒記錄視界（`H-coarse`）形式化，並在自包含的 `Lean 4.36.0` 中驗證了 `17` 條視界定理與 `14` 條悖論定理（共 `31` 條，零 `sorry`）（靈感來源於核心驗證工作流，如 AlphaProof，Hubert et al. 2025）：

| 視界條款 | 形式數學陳述 | 已驗證的 Lean 4 定理（`TQ`） | 狀態 |
| :--- | :--- | :--- | :--- |
| **`C1` 忠實索引** | 每個有限嚴格無環因果序均存在一個單射線性擴充套件嵌入 $\mathbb{N}$，保持因果先後關係（$u \prec v \implies \mathrm{idx}(u) < \mathrm{idx}(v)$）。 | `M1.exists_time_index`，`M1.dag_irrefl`，`M1.dag_asymm` | **`Kernel-checked`**（`propext`，`Quot.sound`） |
| **`C2` 無損動力學** | 在單射/雙射步進演化 $T$（有限么正性）下，$T^t(R)$ 被唯一確定，不同當前態對映到不同未來態，且 $T^{-t}(T^t(R)) = R$ 與 $I(R; X_t) = H(X_t) = 4.000\text{ bits}$ 在 `16` 個狀態上成立。 | `future_determined`，`iterate_injective`，`past_recovered` | **`Kernel-checked`**（`0` 公理 / `propext`） |
| **`C3` 帶限結構** | 任意 $d$ 模多項式/三角訊號（$z = e^{i\omega t}$）在任意 $d$ 個兩兩不同的過去取樣點處被唯一確定於每個未來點；$\mathbb{Z}/4\mathbb{Z}$ 上的 `DFT` 滿足精確 Plancherel 範數守恆 $\sum |X_k|^2 = 4 \sum |x_n|^2$。 | `M3.future_from_past_samples`，`M3.plancherel_z4` | **`Kernel-checked`**（標準 3） |
| **`C4` 過去光錐局域性** | 在 $1+1$ 閔可夫斯基空間中，$(\Delta t)^2 - (\Delta x)^2 = du \cdot dv$，時序先後關係是非自反且傳遞的，且 $I^+(o)$ 與 $J^-(o)$ 嚴格不相交（`past_cone_no_future_access`）。 | `M4.interval_lightcone`，`M4.future_timelike`，`M4.future_irrefl`，`M4.future_trans`，`M4.past_cone_no_future_access` | **`Kernel-checked`**（標準 3） |
| **`H-coarse` 視界邊界** | 任何非單射粗粒記錄（例如雙原子均值 `(-1, 1)` 與 `(0, 0)` 之比較，或 4 位狀態的 2 位分箱）均**不**存在精確解碼器；噪聲與有限 Slepian 視窗使外推誤差在視窗視界處發散。 | `M1.coarse_record_horizon`，`M1.mean_not_injective`，`M5.erase_not_injective` | **`Kernel-checked`**（`0` 公理） |
| **聯合可滿足性** | 存在顯式非空見證，同時滿足 `C1`、`C2`、`C3` 與 `C4`，以及基態被動性（`M6.ground_state_passive_two_level`）。 | `horizon_conditions_consistent`，`M6.ground_state_passive_two_level` | **`Kernel-checked`**（`propext`，`Quot.sound`） |

**六核心 `bubblewrap` 沙箱化 `lake check --paranoid` 審計（針對 `CVE-2026-72844`、`CVE-2026-72711`、`#16688` 與 `#16693` 加固）。** 針對 2026 年披露的 Lean 4 可靠性漏洞（包括 `CVE-2026-72844`（`leanprover/lean4#14576`，`<= v4.31.0` 中的幻影巢狀歸納 `.proj` 型別混淆 `CWE-843`）、`CVE-2026-72711`（`#14484`，`add_opaque` 中缺失自由變數閉包檢查）、`Kernel.Environment.replay` 跳過偽造的 `.inductInfo`（`#16688`）、`.olean.server` 側車與重放鍵不匹配（`#16674`、`#16675`）、`Prop` 結構體欄位投影收緊（`#14977`），以及信任編譯器的 `native_decide`（`Lean.ofReduceBool` `FFI`，`#16693`）），`openie-research-experiments/time-as-an-index/lean/verify_six_kernels.py`（`six_kernel_paranoid_audit.json`、`six_kernel_paranoid_audit.csv`，提交 `1f50db59`）強制檢查零 `sorry`、零自定義 `axiom`、零 `opaque`、零巢狀歸納型別、零帶有非 `Prop` 欄位的 `Prop` 結構體以及零 `Lean.ofReduceBool`（`10 / 31` 條零公理定理，`23 / 31` 條無選擇公理定理），在 `Lean v4.36.0` 中乾淨透過構建（`1,129.83 ms`，Linux `RAPL` 封裝 `reported_j` 為 `61.66 J`），並在非特權 Linux `bubblewrap 0.11.1`（`bwrap`）只讀、網路隔離名稱空間內匯出文字格式 `NDJSON` 宣告（`283,210.00 ms`，核心 `1,632.08 J` / 封裝 `27,217.18 J` `reported_j`，`measured_j = None`，`board_metered = false`），經全部六個獨立檢查器一致驗證透過：

| 獨立證明檢查器（`bwrap` 中的 `lake check --paranoid`） | 實現與可靠性基礎 | 已驗證宣告數 | 裁決結果 | 已緩解的漏洞類別 |
| :--- | :--- | :---: | :---: | :--- |
| **`con-leche --verified`** | 在 `ZFC` 集合論中經形式化證明相容的極小參考核心（Breitner，絕不接受 `False`） | `58,796` | **`Accepts`** | `CVE-2026-72844`（巢狀歸納 `.proj`）、`CVE-2026-72711`（`add_opaque`）、`WHNF` 快取缺陷 |
| **`con-ron --verified`** | 經 *Aeneas* 驗證的 `con-leche` Rust 精化實現 | `58,796` | **`Accepts`** | `CVE-2026-72844`、`CVE-2026-72711`、C++ 記憶體與 `GMP` 大數庫缺陷（`#14833`） |
| **`lean4lean`** | 獨立的 Lean-in-Lean `CIC` 型別檢查器（Carneiro） | `58,798` | **`Accepts`** | C++ 核心實現分歧與 `#14977` 投影型別檢查 |
| **`nanoda`** | 獨立的零 Lean 執行時 Rust 匯出驗證器（已攔截 `sorryAx`） | `58,798` | **`Accepts`** | `.olean` 重放篡改（`#16674`、`#16688`）與未經許可的 `sorryAx` |
| **`leanchecker --paranoid`** | 零策略信任、零編譯器信任的全新環境 C++ 核心重放 | `58,798` | **`Accepts`** | 超程式設計環境變異、`skipKernelTC` 與 `Lean.ofReduceBool`（`#16693`） |
| **`Lean v4.36.0`（預設）** | 修復 `CVE` 後的 2026 年 11 月 C++ 核心（強制執行 `#print axioms`） | `58,798` | **`Accepts`** | 全部 2026 年核心 `CVE` 均已修補；`0` 個 `sorry`、`0` 個 `opaque`、`0` 個 `ofReduceBool` |

<div id="72-numerical--symbolic-verification-across-m1-to-m8-and-f5-seed--20261122" class="anchor-alias" aria-hidden="true"></div>

### 7.2 跨 `M1 to M8` 與 `F5` 的數值與符號驗證（`seed = 20261122`）

執行 `code_and_proofs/run_models_m1_m8.py` 會生成確定性的 JSON 驗證（`code_and_proofs/models_m1_m8_results.json`），覆蓋所有八個模型以及預先註冊的 `F5` 譜測試。

| Model | Verified computation (`seed = 20261122`) | Quantitative output | Physical falsifier |
| :--- | :--- | :--- | :--- |
| **`M1` Indexed dataset** | `n = 1,000,000` 條有序記錄；直接索引 vs 二分查詢 vs 線性掃描至 `777,777`；4 位世界上的 2 位粗糙記錄；在 $t=5$ 進行 2 對 1 的有損步。 | `1` 步 vs `20` 步 ($\lfloor \log_2 10^6 \rfloor + 1$) vs `777,778` 步；粗糙互資訊 `2.000` vs `4.000` 位；在 $t=5$ 有 `8/16` 未來存活。 | `F3` |
| **`M2` & `M2b` Loops** | 馬爾可夫不動點；`Qhronology` CNOT+SWAP 符號檢查；在 `D-CTC` 與 `P-CTC` 下的 `3..6` 位（`d = 8..64`）么正見證迴圈。 | `D-CTC` 在 `1` 次查詢中收斂到見證（`residual = 0.0`）；`P-CTC` 在 $P = 1/d^2$（`64, 256, 1,024, 4,096` 次試驗）中成功。 | `F4`, `F6` |
| **`M3` Frequency index** | `N = 128` Plancherel 檢查；精確 $d = 8$ Vandermonde 恢復；`128` 樣本的次奈奎斯特外推（`W = 0.035`，`20` 次執行）。 | Plancherel 誤差 `2.34e-16`；`DPSS` 特徵值 `[0.991, 0.928, 0.681, 0.289, 0.063, 0.008]`；`cond = 1.94e9`；前導 `1..8` 誤差 `2.5e-5`（無噪聲）$\to$ `5.3e-3`（`80 dB`）$\to$ `0.470`（`20 dB`），在前導 `57..64` 處上升至 `0.600`‑`1.294`。 | `F5` |
| **`M4` Gödel spacetime** | 對 $ds^2 = -dt^2 - 2e^{\sqrt{2}\omega x} dt\,dy - \frac{1}{2}e^{2\sqrt{2}\omega x} dy^2 + dx^2 + dz^2$ 進行精確 SymPy Christoffel、Ricci 與 Einstein 張量求值。 | $\det g = -\frac{1}{2}e^{2\sqrt{2}\omega x} < 0$；$R = -2\omega^2$；$g_{yy} < 0$ 在所有位置（$\partial_y$ 類時空）；$G_{\mu\nu} + (-\omega^2)g_{\mu\nu} - 2\omega^2 u_\mu u_\nu \equiv \mathbf{0}$（`4x4` 零矩陣）。 | `F4`, `F6` |
| **`M5` Count time** | `16` 狀態置換 Shannon 熵守恆 vs 位復位；Landauer 房間/主體層。 | 雙射 $\Delta H = 4.44 \times 10^{-16}\text{ nats}$；`300 K` 層 `2.871e-21 J/bit`（`0.0179 eV`）；$2^{128}$ 位 $= 9.77 \times 10^{17}\text{ J}$；$2^{256}$ 位 $= 3.32 \times 10^{56}\text{ J}$。 | `F1`, `F2` |
| **`M6` Energy query** | 對基態施加 `500` 個 Haar 隨機 $4\times 4$ 么正；在 $r = 5.0$ 進行壓縮；靜態 Casimir 板。 | $\min \Delta E = +0.347 > 0$（被動）；$\sinh^2(5) = 5,506.1$ 光子（Monte Carlo `5,558.4`），由泵驅動支付；閉環 $W_{\text{net}} = 0.0\text{ J}$。 | `F8` |
| **`M7` Crypto PoW** | 真實 `SHA-256d` `8, 12, 16` 位謎題（`10` 次執行）+ `16` 位 Hellman 鏈（`m = 256, t = 64`）在未加鹽與新塊挑戰上。 | 有效 nonce `392, 4245, 9459`（`1` 次 `D-CTC` 查詢 vs 平均後選試驗 `243.9, 5,294.2, 27,078.9`）；Hellman 重用在新塊雜湊上下降 `34.0%` $\to$ **`0.0%`**。 | `F5` |
| **`M8` Compton bridge** | CODATA `e⁻` 與 `Cs-133` 康普頓頻率 $\nu_C = mc^2/h$ 以及 `1 mm` 垂直紅移跨 `1` 儒略年。 | $\nu_{C,e} = 1.235590 \times 10^{20}\text{ Hz}$；$\nu_{C,\text{Cs}} = 2.993486 \times 10^{25}\text{ Hz}$；$\Delta\tau = 3.443 \times 10^{-12}\text{ s/yr}$（`6.48e14 rad` 康普頓，`0.199 rad` 超精細）。 | `F3` |
| **`F5` `SHA-256` FFT test** | 預註冊 `rfft` 週期圖，跨 `N = 65,536` 連續 `SHA-256` 摘要（`32,767` 內部箱）+ `k = 1, 2, 4, 8` 位字首預測器。 | 最大箱 `10.5368` 對比 Gumbel 中位數 `10.7637`（Šidák $p = 0.5809$；**`0` 箱** $< 10^{-6}$）；字首 $z = -0.32, -0.50, +0.11, +1.82$（全部在 $\pm 5\sigma$ 內；保留原假設）。 | `F5`（已執行，原假設成立） |

<div id="8-empirical-ledgers-81-temporal-anomalies-40-entry-frequency-atlas-and-74-paradox-constraint-accounting" class="anchor-alias" aria-hidden="true"></div>

## 8. 實證賬本：81 個時間異常、40 條目頻率圖譜與 74 個悖論約束核算

<div id="81-temporal-anomaly-catalog-ta001-to-ta081-datatemporal-anomaly-catalogcsv" class="anchor-alias" aria-hidden="true"></div>

### 8.1 時間異常編目（`TA001` 至 `TA081`，`data/temporal-anomaly-catalog.csv`）

審計 `81` 篇被廣泛引用的人類 (`65`) 和非人類 (`16`) 時間異常報告，涵蓋人類類別 `H1`（時間滑移，`7`）、`H2`（錯位人物/文物，`17`）、`H3`（預知/預感，`8`）、`H4`（既視感/夢境，`4`）、`H5`（已證實的宗教/文化睡眠膨脹文字，`8`）、`H6`（臨床/感知扭曲，`8`）和 `H7`（物理/時鐘測量，`13`），以及非人類類別 `N1`（動物災害前兆，`3`）、`N2`（伴侶動物，`2`）、`N3`（機械性晝夜節律/首要預期，`6`）、`N4`（千年休眠/隱生狀態，`4`）和 `N5`（非平衡鬆弛，`1`），得到 `33` 項 A 級同行評議測量、`20` 項 B 級同期/文字記錄、`11` 項 C 級後期轉述和 `17` 項 D 級騙局/虛構/誤認：

* **零未解釋的 A 級或 B 級未來訊號案例存活。** 著名的病毒式“時間旅行者”在原始資料檢查後崩塌：Rudolph Fentz（`TA012`）是 Jack Finney 1951 年短篇小說《I'm Scared》；John Titor（`TA014`）、Andrew Carlssin（`TA015`）、Håkan Nordkvist（`TA017`）和 Sergei Ponomarenko（`TA016`）可追溯至論壇虛構、*Weekly World News* 諷刺、瑞典養老金廣告以及 2012 年烏克蘭電視劇情；1928 年查理·卓別林首映剪輯（`TA009`）、1941 年南叉橋照片（`TA008`）和 1860 年 Waldmüller 畫作（`TA011`）顯示當時的助聽器、太陽鏡/相機和祈禱書；`OPERA` 超光速中微子（`TA053`）可追溯至 `73 ns` 的鬆動光纖聯結器。
* **目錄中真實、可重複的時間旅行嚴格為單向相對論膨脹或代謝懸浮**：Hafele‑Keating 時鐘（`TA062`）、`GPS` `+38.6 µs/day` 的淨時鐘前進（`TA063`）、Sergei Krikalev 的 `~0.02 s` 軌道運動偏移（`TA064`）、`1 mm` 鍶光學鍾紅移（`TA065`）以及 `46,000` 年西伯利亞線蟲隱生狀態（`TA077`，Shatilovich et al. 2023）。未解決的 A/B 級報告：：凡爾賽 1901（`TA001`）、回顧性 Aberfan 信件（`TA025`）、預感元分析（`TA031`）和前震蟾蜍（`TA067`）：：直接對映到前瞻性封閉協議 `F11`、`F12`、`F14` 和 `F15`。

<div id="82-frequency-anomaly-atlas-aa01-to-aa40-dataanomaly-atlascsv" class="anchor-alias" aria-hidden="true"></div>

### 8.2 頻率異常圖譜（`AA01` 至 `AA40`，`data/anomaly-atlas.csv`）

撰寫 `40` 個天空（`21`）和地球實驗室（`19`）前沿異常的頻率形式（`16` `已解決`，`17` `未解決`，`7` `有爭議`），將最尖銳的物理邊界置於黑洞和宇宙視界（`圖 3`）：

1. **黑洞視界振盪衰減和混沌延遲（`AA01`-`AA08`）**：每個 Kerr-Schwarzschild 視界尺度隨 $c^3/(GM)$ 變化。對於一個 $62\,M_\odot$ 殘餘（`GW150914`，`AA04`），基頻振盪 $f_{\text{QNM}} \approx 195\text{ Hz}$ 位於 $9.39 \times \nu_H$（$\nu_H = 20.7\text{ Hz}$，`AA03`），而 `GW250114`（`AA05`）探測視界角速度 $2\Omega_H$ 和表面重力衰減 $\kappa$（`F16`）。在二維引力島模型（Penington 2019；Almheiri 等 2019）中，內部資訊在 Page 時間後透過 Hawking 輻射返回，混沌延遲為 $t_{\text{scr}} = (4GM/c^3)\ln S \approx 0.23\text{ s}$，位於 $62\,M_\odot$（$1/t_{\text{scr}} \approx 4.35\text{ Hz}$），與 `AA06` 中聲稱並被否定的 `4.4 Hz` 普朗克回聲間隔相匹配；`F17`。
2. **宇宙膨脹率與星系加速（`AA09`-`AA12`）**：將 Milgrom 的 `MOND` 尺度 $a_0 \approx 1.2 \times 10^{-10}\text{ m/s}^2$ 轉換為頻率得到 $a_0/c = 4.00 \times 10^{-19}\text{ Hz}$，在 `6%`-`15%` 範圍內與 $H_0 / (2\pi) = 3.48 \times 10^{-19}$ 到 $3.77 \times 10^{-19}\text{ Hz}$ 在普朗克和 `SH0ES`（`AA09`）之間一致。$a_0(z)$ 是否隨 $H(z)$ 變化（在平坦 $\Lambda\text{CDM}$ 中 $z = 2$ 處約高 `3.0x`）或保持不變，可透過高紅移動力學旋轉曲線直接檢驗（`F18`）。

<figure class="my-8">
  <img src="/figures/time-as-an-index/frequency-anomaly-atlas.svg" alt="Logarithmic frequency map of 28 single-frequency entries from AA01 to AA40 across open, contested, and resolved lanes." />
  <figcaption>圖 3. 頻率異常圖譜（<code>AA01</code> 到 <code>AA40</code>）：<code>28</code> 個單頻天空和實驗室邊緣案例繪於 <code>61</code> 個十倍頻程，從 <code>MOND a₀/c = 4.0×10⁻¹⁹ Hz</code> 到 <code>ν_Planck = 2.95×10⁴² Hz</code>（<code>12</code> 個多尺度條目列於 <code>data/anomaly-atlas.csv</code>）。</figcaption>
</figure>

<div id="83-paradox-ledger-p01-to-p74-dataparadox-ledgercsv-and-code_and_proofsleanparadoxlean" class="anchor-alias" aria-hidden="true"></div>

### 8.3 悖論賬本（`P01` 至 `P74`，`data/paradox-ledger.csv` 與 `code_and_proofs/lean/Paradox.lean`）

對理論物理（`36`）、數學與邏輯（`20`）、資訊與計算（`9`）、機率與決策理論（`7`）以及網路/資源經濟學（`2`）中 **`74`** 個悖論進行目錄化（`45` `已解決`，`15` `部分解決`，`14` `未解決`），將表面矛盾轉化為 **十一條明確的價格標籤**，這些標籤經由 `TQ.Paradox` 中的 `14` 條 Lean 定理以及 `run_models_m1_m8.py` 中的數值檢查得到驗證：

| Lean 4 定理（`TQ.Paradox`） | 悖論約束已證明 | 公理足跡 |
| :--- | :--- | :--- |
| `no_total_self_oracle` | 沒有全域布林預言機 $O : Q \to \mathrm{Bool}$ 與其否定對角線 $d$ 相一致（`Liar` `P45`，`Halting` `P48`，`F19`）。 | **None**（`0` 公理） |
| `no_universal_answer_table` | 不存在滿射 $Q \to (Q \to \mathrm{Bool})$（`Cantor` `P41`，`Russell` `P40`）。 | **None**（`0` 公理） |
| `mixed_answer_unique` | 在 $\mathbb{Q}$ 上，$p = 1 - p$ 具有唯一不動點 $p = 1/2 \in [0, 1]$（Deutsch 混合規避用於 `P01`，`P45`）。 | Standard 3 |
| `grandfather_no_pure` & `polchinski_multiplicity` | `!b ≠ b` 禁止純 NOT 迴圈不動點（`P01`），而 `id` 允許多個不同的不動點（`Polchinski` `P06`，`Novikov` `P05`）。 | **None**（`0` 公理） |
| `no_injection_gt` & `incompressible` | 有限鴿巢原理禁止滿射 $\mathrm{Fin}(2^n - 1) \to \mathrm{Fin}(2^n)$（`Bootstrap` `P02`，`Kolmogorov` `P66`）。 | Standard 3 |
| `recurrence` | 任意 $\mathrm{Fin}\,n$ 上的雙射在 $x$ 步內返回每個狀態 $1 \le d \le n$（`Poincaré` `P25`，迫使付費的 Past Hypothesis `P28`）。 | Standard 3 |
| `zeno_dichotomy`, `instant_measure_zero`, `countable_instants_null` | 精確縮放的幾何部分和 $2^n - 1$、零單例區間時長以及有界有限字首覆蓋（`Zeno` `P51`，`P52`，`Skolem` `P50`）。 | Standard 3 |
| `hilbert_hotel`, `galileo_squares`, `monty_hall` | `Nat.succ` 與 $n \mapsto n^2$ 在無限 $\mathbb{N}$ 上是單射但非滿射（`P60`，`P61`，在有限 Bekenstein 區域 `2.58e43 bits`（`1 m, 1 kg`）被阻斷，`P69`）；知情的門選擇獲勝機率為 `2/3`（`P64`）。 | Standard 3 |

這十一條會計規則：：（1）無全域布林自預言機，（2）付費不動點選擇，（3）每個不可壓縮位元的來源或 $\mathrm{PSPACE}$ 債務，（4）需要鄰域積分的零測度瞬間，（5）幀標記的世界線固有時間，（6）付費低熵 Past Hypothesis 邊界，（7）Landauer $k_B T \ln 2$ 重置下限加 Zeno 測量反作用，（8）Bekenstein（$2.58 \times 10^{43}\text{ bits}$）和全息（$1.38 \times 10^{69}\text{ bits/m}^2$）容量上限，（9）量子關聯區別於經典記錄，（10）適當的先驗與有界效用（`Two Envelopes` `P56`，`St Petersburg` `P57`，`Bertrand` `P59`），以及（11）觀察者宣告的記錄（`Wigner's Friend` `P15`，`Firewall` `P37`）：：留下 `14` 項真正的未解決債務（`P03, P04, P07, P14, P15, P28, P29, P32..P37, P39`）。

<div id="9-falsifiers-f1f19-and-energy-native-game-design-translation" class="anchor-alias" aria-hidden="true"></div>

## 9. 證偽因子（`F1`-`F19`）與能源原生遊戲設計轉化

<div id="91-consolidated-falsifier-registry-f1-to-f19" class="anchor-alias" aria-hidden="true"></div>

### 9.1 綜合證偽因子登錄檔（`F1 to F19`）

本研究中的每一項推測或猜想性主張，都對應著一個具體的決策規則。

| ID | 目標主張 | 協議與 $5\sigma$ / 正式決策閾值 | 當前狀態 |
| :--- | :--- | :--- | :--- |
| **`F1`** | `A1` 耗散計數固有時間 | 共置光鍾在每滴答的耗散上相差 $\ge 10^6\times$，在 $10^6\text{ s}$ 期間：如果已逝比例在 $10^{-15}$ 內等於 `1`，則 `A1` 作為物理固有時間失效。 | 未直接測試；標準相對論預測 `1` |
| **`F2`** | `A2` 可逆與盲重置熱 | 已知的可逆反計算在 $5\sigma$ 處耗散 $< 0.5\,k_B T \ln 2$，駁斥 `A2` 的普遍成本；盲重置 $< 0.9\,k_B T \ln 2$ 駁斥 Landauer。 | 已確認盲 Landauer 下限；`A2` 受限 |
| **`F3`** | `A5` 原子分辨時鐘殘差 | 在 $t$ 處的每原子光鍾殘差與 $t + \tau$ 處的 `QRNG` 位之間的互資訊：在 $10^7$ 個樣本中低於 $10^{-3}\text{ bit/sample}$ 時失效。 | 開放（`Conjecture`） |
| **`F4`** | 類時間訊號 (`A6`, 逆因果) | 在 $10^7$ 次 `QRNG` 切換試驗中出現 $\sigma \approx 3\times 10^{-4}$ 的雙時間邊際位移 $|P(a \mid x, y) - P(a \mid x, y')|$：在 $5\sigma$ 內失效。 | 對無訊號保持成立（`0` 違規） |
| **`F5`** | `A7` 譜 `SHA-256` / `PoW` 快捷方式 | `FFT` 功率譜和對連續 `SHA-256` 摘要的 $k$ 位字首測試（$p < 10^{-6}$ 家族層面；$2^{-k} \pm 5\sigma$）。 | **此處執行 (`N = 65,536`)**：`0` 桶 $< 10^{-6}$，空保持 |
| **`F6`** | `A6` 超光速 / 早到 | 在 $10^9$ 次計時事件（`NANOGrav`、`GRB`、中微子基線）中，抵達時間比 $t_{\text{emit}} + L/c$ 早 $> 5\times$ 的時序抖動。 | 對因果保持成立（`OPERA` 聯結器已修正） |
| **`F7`** | `A4` 全身全域性相位鎖定 | 在 $\ge 7\text{ days}$ 期間，跨越 $\ge 3$ 條獨立體細胞系的相位鎖定值為 $> 0.9$，駁斥非同步 `A4`。 | `A4` 由週轉資料支援 |
| **`F8`** | `A8` / `Z6` 閉環真空功 | 在閉合重置迴圈中，密封熱量計淨功為 $W_{\text{net}} > 0$，高於 $5\sigma$，且未消耗外部驅動。 | 零正值；被動性保持 |
| **`F9`** | `A1`-`A8` 的形式不一致性 | 經核心檢查的 Lean 4 推導，從形式化的 `A1`-`A8`、有限維量子通道和 Minkowski 因果性得到 `False`。 | 弱化的 `C1`-`C4` 被證明一致（`Horizon.lean`） |
| **`F10`** | 建構記憶來源 | 預註冊的 `DRM` 加上誤導資訊測試（$n \ge 200$）：若誘餌回憶比無關侵入高出 $< 0.05$ 且 `AUC >= 0.95`，則為偽造。 | 存活（`40-55%` `DRM`，`32%` 對比 `14%` Loftus） |
| **`F11`** | 人類預知 (`TA025, TA030..TA032`) | `SHA-256` 提交的響應在 $t_1$ 與在 $t_2 \ge t_1 + 24\text{ h}$ 抽取的 `QRNG` 位（$N \ge 10^5$，$\sigma \approx 1.58\times 10^{-3}$）比較：需要 $> 0.5 + 5\sigma \approx 0.508$ 複製 + `F4`。 | 先前複製結果為偶然（`d = 0.04`） |
| **`F12`** | 似曾相識 / 夢境導航 (`TA033, TA036`) | 在 `QRNG` 選擇的迷宮轉向之前的預先提交報告（$N \ge 10^4$ 標記的試驗，$5\sigma$ 閾值）。 | 在 Cleary 與 Claxton (2018) 中被證偽 |
| **`F13`** | 更密集的 `BCI` 協議與作者身份 | （a）意圖內容的互資訊 $> 39\text{ bit/s}$ 超過 $\ge 10\text{ h}$；（b）盲態使用者與解碼器作者身份的辨別 $\ge 0.90$。 | 當前 `BCI` 為 `7.7`-`19 bit/s` |
| **`F14`** | 動物災害前兆 (`TA066..TA070`) | 針對去聚類地震目錄的持續多年監測 + 並行 `VLF`/氡/地震記錄（$\ge 20$ 事件，增益 $> 2$ 於 $p < 10^{-3}$）。 | 對物理前兆開放 |
| **`F15`** | 封存檔案逆向認知 (`TA001..TA007`) | 在第三方託管的未公開過去狀態的現場預先雜湊見證報告與匹配對照（$\ge 500$ 次訪問，$5\sigma$）。 | 在託管下未測試 |
| **`F16`** | 視界直接波讀取 (`AA04, AA05`) | $\ge 10$ 合併後事件（`SNR >= 30`）測試 $2\Omega_H$ 與 $\kappa$，在 inspiral Kerr 引數的 `10%` 範圍內，貝葉斯因子上升。 | `猜想`（`GW250114` 激勵） |
| **`F17`** | 擾亂回聲梳與電路延遲 (`AA01, AA06`) | （a）堆疊 $\ge 20$ 合併以獲得 $t_{\text{scr}} = (4GM/c^3)\ln S$ 梳在 $5\sigma$；（b）$S = 4..10$ 量子位元擾亂解碼延遲 $\propto \log S$ 與線性比較。 | `O1`-`O3` 回聲與噪聲一致 |
| **`F18`** | `MOND` 的宇宙尺度 $a_0(z)$ (`AA09, AA12`) | 跨越 $1 \le z \le 2.5$ 的動力學 `RAR`（$\ge 30$ 星系/箱）：在 $z=2$ 處 $a_0(z)/a_0(0) = H(z)/H_0 \approx 3.0$ 與在 $5\sigma$ 處常數 $1 \pm 0.2$ 對比。 | `猜想`（JWST/ALMA 可檢驗） |
| **`F19`** | Novikov 對角陰謀審計 (`P01, P05, P45`) | 在 $t_1$ 提交預測；自動硬體在 $t_2$ 否定預測。相對於對照的硬體驅動失效率過剩用於檢驗向後一致性。 | `推測`（基線預測 `0` 過剩） |

<div id="92-translating-time-indexing-physics-into-honest-energy-native-game-mechanics" class="anchor-alias" aria-hidden="true"></div>

### 9.2 將時間索引物理學轉化為誠實的能源原生遊戲機制

在策略與謎題設計中（在 [/living/time-as-an-index/](/living/time-as-an-index/) 的儀器 4 中互動式探索），用明確的焦耳、熱量、記憶和新鮮度預算取代幻想的自由時間旅行，會將第 2 節到第 8 節的定理轉化為跨越四個時代的可觸控玩家權衡：

* **Era 1 - Sweep (`Sequential Brute Search`)**：實時順序猜測對每個雜湊消耗確定性的焦耳，並在未索引的金庫上暴露出破壞性的尾部方差，而已驗證的確定性指令碼則擁有可預測的能量包絡。
* **Era 2 - Ledger vs Salt Storms & Freshness Seals (`Hellman T·M² = N²`)**：預填 Hellman 賬本需一次性支付 $N$ 焦耳以購買廉價的 $N^{2/3}$ 線上查詢，直至防禦者部署 *Salt Storms*（將填充成本乘以 $2^s$，觸發 `stale ledger` 失效）或 *Freshness Seals*（將挑戰鏈至最新區塊雜湊，使零預計算無法提前啟動）。*Rewind Charms* 能擊敗有狀態守衛（`IND-CCA` / `EUF-CMA`），同時在無狀態守衛（`Meier 2022`）上彈跳。
* **Era 3 - Fourier Lens & Settling Basin (`Gabor & Analog Relaxation`)**：*Fourier Lens* 僅在觀測視窗滿足 $\Delta t \ge 1/(4\pi\,\Delta f)$ 時以 $O(N \log N)$ 成本揭示週期性金庫排程（否則因 `smear` 失敗）；*Settling Basin* 在相位轉變例項上快速放寬易解例項，卻在指數熱波動上出現尖峰（`Ercsey-Ravasz & Toroczkai 2011`），並配合 *Landauer Counter* 對每個被擦除位收取 $k_B T \ln 2$，除非時間用於可逆逆計算。
* **Era 4 - Postselection Gamble & Consistency Loop (`PP` and `PSPACE` Endgame)**：*Postselection Gamble* 在 $1/p$ 能量消耗下保證得到見證（`PP` 上限）；*Consistency Loop* 解鎖單查詢 `PSPACE` 固定點，同時面臨對手固定點選擇的風險（`paradox lockout`）和柯西視界熱耗（`chronology collapse`），而 *One-Time Pad* 設定的金庫在每個時代仍在數學上不可破解。敘事承諾機制（`Surprise Pact`，將玩家繫結至稍後在無訊號傳遞下揭示的雜湊當前狀態）從經典民間傳說以及 Andrzej Sapkowski 1993 年短篇《A Question of Price》（收錄於 *The Last Wish*）的遠距離主題靈感中汲取驚喜債務動機；*The Witcher* 為 CD PROJEKT S.A. 的註冊商標，本獨立研究與模擬工作未使用這些作品中的任何名稱、角色、文字或資產，也未與 CD PROJEKT S.A. 或 Andrzej Sapkowski 有任何關聯或獲得其認可。

<div id="references" class="anchor-alias" aria-hidden="true"></div>

## 參考文獻

*透明性說明：原始碼訪問主要來自 arXiv 預印本、開放獲取會議論文、Lean 4 / SymPy / Python 程式碼，以及直接執行或檢查的 `Qhronology v1.2.1`；付費牆後的歷史專著和期刊文章（`Deutsch 1991`、`Gödel 1949`、`Landauer 1961`、`Cooley & Tukey 1965`、`Gabor 1946`、`Hellman 1980`、`Hawking 1992`、`Friedman et al. 1990`、`Bennett 1973/1989`、`Fiat & Naor 2000`、`Oechslin 2003`、`Bartlett 1932`、`McLuhan 1964`、`Weyl 1949`）透過已驗證的數字物件識別符號（DOI）以及開放獲取文獻中的二次數學重述進行引用。

<ol data-refs>
<li>Aaronson, S. (2005). NP-complete problems and physical reality. <em>ACM SIGACT News</em>, 36(1), 30-52. <code>arXiv:quant-ph/0502072</code>.</li>
<li>Aaronson, S. (2005). Quantum computing, postselection, and probabilistic polynomial-time. <em>Proceedings of the Royal Society A</em>, 461(2063), 3473-3482. doi:10.1098/rspa.2005.1546.</li>
<li>Aaronson, S. (2015). Memrefuting (technical critique of polynomial-resource memcomputing claims). <em>Shtetl-Optimized</em>.</li>
<li>Aaronson, S., &amp; Watrous, J. (2009). Closed timelike curves make quantum and classical computing equivalent. <em>Proceedings of the Royal Society A</em>, 465(2102), 631-647. doi:10.1098/rspa.2008.0350; <code>arXiv:0808.2669</code>.</li>
<li>Aaronson, S., Bavarian, M., Gueltrini, G., Cubitt, T., O'Donnell, R., Grewal, S., &amp; Raat, F. (2024). Computability theory of closed timelike curves (v2 correction). <code>arXiv:1609.05507v2</code>.</li>
<li>Aggarwal, D., Brennen, G. K., Lee, T., Santha, M., &amp; Tomamichel, M. (2018). Quantum attacks on Bitcoin, and how to protect against them. <em>Ledger</em>, 3, 41-62. <code>arXiv:1710.10377</code>.</li>
<li>Aharonov, Y., Bergmann, P. G., &amp; Lebowitz, J. L. (1964). Time symmetry in the quantum process of measurement. <em>Physical Review</em>, 134(6B), B1410-B1416. doi:10.1103/PhysRev.134.B1410.</li>
<li>Aharonov, Y., &amp; Elitzur, A. C. (2026). Time running backwards, and where it stops (preprint). <code>arXiv:2611.12971</code>.</li>
<li>Almheiri, A., Engelhardt, N., Marolf, D., &amp; Maxfield, H. (2019). The entropy of bulk quantum fields and the entanglement wedge of an evaporating black hole. <em>Journal of High Energy Physics</em>, 2019(12), 063.</li>
<li>Almheiri, A., Marolf, D., Polchinski, J., &amp; Sully, J. (2013). Black holes: Complementarity or firewalls? <em>Journal of High Energy Physics</em>, 2013(2), 062.</li>
<li>Bacon, D. (2004). Quantum computational complexity in the presence of closed timelike curves. <em>Physical Review A</em>, 70(3), 032309. doi:10.1103/PhysRevA.70.032309; <code>arXiv:quant-ph/0309189</code>.</li>
<li>Balasubramanian, V. (2021). Brain power. <em>Proceedings of the National Academy of Sciences</em>, 118(32), e2107022118.</li>
<li>Bekenstein, J. D. (1981). Universal upper bound on the entropy-to-energy ratio for bounded systems. <em>Physical Review D</em>, 23(2), 287-298.</li>
<li>Bem, D. J. (2011). Feeling the future: Experimental evidence for anomalous retroactive influences on cognition and affect. <em>Journal of Personality and Social Psychology</em>, 100(3), 407-425; failed replications in Ritchie, Wiseman &amp; French (2012), <em>PLOS ONE</em> 7(3):e32719, and Galak et al. (2012), <em>JPSP</em> 103(6):933-948.</li>
<li>Bennett, C. H. (1973). Logical reversibility of computation. <em>IBM Journal of Research and Development</em>, 17(6), 525-532; and Bennett, C. H. (1989). Time/space trade-offs for reversible computation. <em>SIAM Journal on Computing</em>, 18(4), 766-776. doi:10.1137/0218053.</li>
<li>Bennett, C. H., Leung, D., Smith, G., &amp; Smolin, J. A. (2009). Can closed timelike curves or nonlinear quantum mechanics improve quantum state discrimination or help solve hard problems? <em>Physical Review Letters</em>, 103(17), 170502. <code>arXiv:0908.3023</code>.</li>
<li>Bishop, L. G. (2026). Qhronology: Simulating quantum mechanics with closed timelike curves in Python. <code>arXiv:2601.17459</code> (software package <code>qhronology</code> v1.0.0-v1.2.1).</li>
<li>Bothwell, T., Kennedy, C. J., Aeppli, A., Kedar, D., Robinson, J. M., Oelker, E., Staron, A., &amp; Ye, J. (2022). Resolving the gravitational redshift across a millimetre-scale atomic sample. <em>Nature</em>, 602, 420-424.</li>
<li>Brown, A. S. (2004). <em>The Déjà Vu Experience</em>. Psychology Press; and Cleary, A. M., &amp; Claxton, A. B. (2018). Déjà vu: An illusion of prediction. <em>Psychological Science</em>, 29(4), 635-644.</li>
<li>Brun, T. A. (2003). Computers with closed timelike curves can solve hard problems. <em>Foundations of Physics Letters</em>, 16(3), 245-253. <code>arXiv:gr-qc/0209061</code>.</li>
<li>Brun, T. A., Harrington, J., &amp; Wilde, M. M. (2009). Localized closed timelike curves can perfectly distinguish quantum states. <em>Physical Review Letters</em>, 102(21), 210402. <code>arXiv:0811.1209</code>.</li>
<li>Brun, T. A., Wilde, M. M., &amp; Winter, A. (2013). Quantum state cloning using Deutschian closed timelike curves. <em>Physical Review Letters</em>, 111(19), 190401. <code>arXiv:1306.1795</code>.</li>
<li>Card, N. S., Wairagkar, M., Iacobacci, C., et al. (2024). An accurate and rapidly calibrating speech neuroprosthesis. <em>New England Journal of Medicine</em>, 391(7), 609-618.</li>
<li>Castagnoli, G. (2025). Quantum computational speedup and retrocausality. <code>arXiv:2505.08346</code> (extending <em>Int. J. Theor. Phys.</em> 2009 and <code>arXiv:1603.02246</code>).</li>
<li>Chou, C. W., Hume, D. B., Rosenband, T., &amp; Wineland, D. J. (2010). Optical clocks and relativity. <em>Science</em>, 329(5999), 1630-1633.</li>
<li>Connes, A., &amp; Rovelli, C. (1994). Von Neumann algebra automorphisms and time-thermodynamics relation in generally covariant quantum theories. <em>Classical and Quantum Gravity</em>, 11(12), 2899-2917.</li>
<li>Cooley, J. W., &amp; Tukey, J. W. (1965). An algorithm for the machine calculation of complex Fourier series. <em>Mathematics of Computation</em>, 19(90), 297-301. doi:10.1090/S0025-5718-1965-0178586-1.</li>
<li>Coupé, C., Oh, Y. M., Dediu, D., &amp; Pellegrino, F. (2019). Different languages, similar encoding efficiency: Comparable information rates across the human communicative niche. <em>Science Advances</em>, 5(9), eaaw2594.</li>
<li>Demaine, E. D., Iacono, J., &amp; Langerman, S. (2007). Retroactive data structures. <em>ACM Transactions on Algorithms</em>, 3(2), Article 13.</li>
<li>Deutsch, D. (1991). Quantum mechanics near closed timelike lines. <em>Physical Review D</em>, 44(10), 3197-3217. doi:10.1103/PhysRevD.44.3197.</li>
<li>Dragoi, G., &amp; Tonegawa, S. (2011). Preplay of future place cell sequences by hippocampal cellular assemblies. <em>Nature</em>, 469, 397-401; and Foster, D. J., &amp; Wilson, M. A. (2006). Reverse replay of behavioural sequences in hippocampal place cells during the awake state. <em>Nature</em>, 440, 680-683.</li>
<li>Driscoll, J. R., Sarnak, N., Sleator, D. D., &amp; Tarjan, R. E. (1989). Making data structures persistent. <em>Journal of Computer and System Sciences</em>, 38(1), 86-124.</li>
<li>Eagleman, D. M., &amp; Sejnowski, T. J. (2000). Motion integration and postdiction in visual awareness. <em>Science</em>, 287(5460), 2036-2038.</li>
<li>Echeverria, F., Klinkhammer, G., &amp; Thorne, K. S. (1991). Billiard balls in wormhole spacetimes with closed timelike curves: Classical theory. <em>Physical Review D</em>, 44(4), 1077-1099; and Friedman, J., Morris, M. S., Novikov, I. D., Echeverria, F., Klinkhammer, G., Thorne, K. S., &amp; Yurtsever, U. (1990). Cauchy problem in spacetimes with closed timelike curves. <em>Physical Review D</em>, 42(6), 1915-1930. doi:10.1103/PhysRevD.42.1915.</li>
<li>Ercsey-Ravasz, M., &amp; Toroczkai, Z. (2011). Optimization hardness as transient chaos in an analog approach to constraint satisfaction. <em>Nature Physics</em>, 7, 966-970. <code>arXiv:1208.0526</code>.</li>
<li>Fiat, A., &amp; Naor, M. (2000). Rigorous time-space trade-offs for inverting functions. <em>SIAM Journal on Computing</em>, 29(3), 790-803. doi:10.1137/S0097539795280512.</li>
<li>Gabor, D. (1946). Theory of communication. <em>Journal of the Institution of Electrical Engineers - Part III</em>, 93(26), 429-457. doi:10.1049/ji-3-2.1946.0074.</li>
<li>Gödel, K. (1949). An example of a new type of cosmological solutions of Einstein's field equations of gravitation. <em>Reviews of Modern Physics</em>, 21(3), 447-450. doi:10.1103/RevModPhys.21.447.</li>
<li>Grover, L. K. (1996). A fast quantum mechanical algorithm for database search. <em>Proceedings of the 28th Annual ACM Symposium on Theory of Computing (STOC)</em>, 212-219.</li>
<li>Hawking, S. W. (1992). Chronology protection conjecture. <em>Physical Review D</em>, 46(2), 603-611. doi:10.1103/PhysRevD.46.603.</li>
<li>Hellman, M. E. (1980). A cryptanalytic time-memory trade-off. <em>IEEE Transactions on Information Theory</em>, 26(4), 401-406.</li>
<li>Hubert, T., Mehta, R., Sartran, L., et al. (2025). Olympiad-level formal mathematical reasoning with reinforcement learning (AlphaProof). <em>Nature</em>.</li>
<li>Inagaki, T., Haribara, Y., Igarashi, K., et al. (2016). A coherent Ising machine for 2000-node optimization problems. <em>Science</em>, 354(6312), 603-606. doi:10.1126/science.aah4243; and McMahon, P. L., et al. (2016). A fully programmable 100-spin coherent Ising machine. <em>Science</em>, 354(6312), 614-617. doi:10.1126/science.aah5178.</li>
<li>Ji, Z., Lloyd, S., &amp; Wilde, M. M. (2026). Retrocausal quantum and classical capacities of noisy closed timelike curves. <em>Physical Review Letters</em>, 136, 230801. <code>arXiv:2509.08965</code>.</li>
<li>Kulkarni, K., &amp; Michels, J.-E. (2012). Temporal features in SQL:2011. <em>ACM SIGMOD Record</em>, 41(3), 34-43. doi:10.1145/2380776.2380786.</li>
<li>Lamoreaux, S. K. (1997). Demonstration of the Casimir force in the 0.6 to 6 µm range. <em>Physical Review Letters</em>, 78(1), 5-8; and Wilson, C. M., Johansson, G., Pourkabirian, A., et al. (2011). Observation of the dynamical Casimir effect in a superconducting circuit. <em>Nature</em>, 479, 376-379.</li>
<li>Lan, S.-Y., Kuan, P.-C., Estey, B., English, D., Brown, J. M., Hohensee, M. A., &amp; Müller, H. (2013). A clock directly linking time to a particle's mass. <em>Science</em>, 339(6119), 554-557.</li>
<li>Landauer, R. (1961). Irreversibility and heat generation in the computing process. <em>IBM Journal of Research and Development</em>, 5(3), 183-191. doi:10.1147/rd.53.0183.</li>
<li>Leifer, M. S., &amp; Pusey, M. F. (2017). Is a time symmetric interpretation of quantum theory possible without retrocausality? <em>Proceedings of the Royal Society A</em>, 473(2202), 20160607. <code>arXiv:1607.07871</code>.</li>
<li>Lloyd, S., Maccone, L., Garcia-Patron, R., Giovannetti, V., Shikano, Y., Pirandola, S., Rozema, L. A., Darabi, A., Soudagar, Y., Shalm, L. K., &amp; Steinberg, A. M. (2011). Closed timelike curves via postselection: Theory and experimental test of consistency. <em>Physical Review Letters</em>, 106(4), 040403; <em>Physical Review D</em>, 84(2), 025007. <code>arXiv:1005.2219</code>.</li>
<li>Loftus, E. F., &amp; Palmer, J. C. (1974). Reconstruction of automobile destruction: An example of the interaction between language and memory. <em>Journal of Verbal Learning and Verbal Behavior</em>, 13(5), 585-589; and Roediger, H. L., &amp; McDermott, K. B. (1995). Creating false memories: Remembering words not presented in lists. <em>JEP: Learning, Memory, and Cognition</em>, 21(4), 803-814.</li>
<li>Meier, R. (2022). Security against time-traveling adversaries. <em>IACR Cryptology ePrint Archive</em>, Paper 2022/1148.</li>
<li>Metzger, S. L., Littlejohn, K. T., Silva, A. B., et al. (2023). A high-performance neuroprosthesis for speech decoding and avatar control. <em>Nature</em>, 620, 1037-1046; and Willett, F. R., Kunz, E. M., Fan, C., et al. (2023). A high-performance speech neuroprosthesis. <em>Nature</em>, 620, 1031-1036.</li>
<li>Nader, K., Schafe, G. E., &amp; LeDoux, J. E. (2000). Fear memories require protein synthesis in the amygdala for reconsolidation after retrieval. <em>Nature</em>, 406, 722-726. doi:10.1038/35021052; and Schacter, D. L. (1999). The seven sins of memory. <em>American Psychologist</em>, 54(3), 182-203.</li>
<li>O'Callahan, R., Jones, C., Froyd, N., Huey, K., Noll, A., &amp; Partush, N. (2017). Engineering record and replay for deployability (<code>rr</code>). <em>USENIX ATC 2017</em>, 377-389.</li>
<li>Oechslin, P. (2003). Making a faster cryptanalytic time-memory trade-off. <em>Advances in Cryptology - CRYPTO 2003</em>, LNCS 2729, 617-630. doi:10.1007/978-3-540-45146-4_36.</li>
<li>Open Interface Engineering (2026). Thermodynamic Bounds and an Optimal Tempo; Metered Commit Gates; Deterministic Null; Downward LUT6 Compilation [same house]. <a href="https://research.openie.dev/">https://research.openie.dev/</a></li>
<li>Penington, G. (2020). Entanglement wedge reconstruction and the information paradox. <em>Journal of High Energy Physics</em>, 2020(9), 002 (preprint 2019).</li>
<li>Sender, R., Fuchs, S., &amp; Milo, R. (2016). Revised estimates for the number of human and bacteria cells in the body. <em>PLOS Biology</em>, 14(8), e1002533; and Shatilovich, A., Gade, V. R., Pippel, M., et al. (2023). A novel nematode species from the Siberian permafrost shares adaptive mechanisms for cryptobiotic survival with C. elegans dauer larva. <em>PLOS Genetics</em>, 19(7), e1010798.</li>
<li>Tanuwijaya, R., et al. (2025). Complex discrete Fourier transform on a metalens array. <code>arXiv:2502.08770</code>; and Yang, Y., et al. (2025). Photonic joint-transform correlator for high-efficiency convolution. <code>arXiv:2504.01117</code>.</li>
<li>Woith, H., Petersen, G. M., Hainzl, S., &amp; Dahm, T. (2018). Review: Can animals predict earthquakes? <em>Bulletin of the Seismological Society of America</em>, 108(3A), 1031-1045.</li>
<li>Zheng, J., &amp; Meister, M. (2025). The unbearable slowness of being: Why do we live at 10 bits/s? <em>Neuron</em>, 113(2), 192-204.</li>
</ol>
