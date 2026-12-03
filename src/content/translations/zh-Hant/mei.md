---
title: "Metabolic Intelligence（代謝智慧）：從感測標籤到園區的預算原生計算"
deck: "專為在固定能量預算內執行而設計的計算機智慧，在冷鏈感測標籤上進行了測量，並針對電網跟隨型資料中心進行了建模，每個數值均標明瞭其獲取方式。"
lang: "zh-Hant"
source: "mei"
complete: true
---

<div id="metabolic-intelligence-budget-native-compute-from-tag-to-campus" class="anchor-alias" aria-hidden="true"></div>

<div id="abstract" class="anchor-alias" aria-hidden="true"></div>

## 摘要

Metabolic Intelligence（代謝智慧，簡稱 MEI）是專為在固定能量預算內執行而設計的計算機智慧。本文給出了其形式化定義，報告了針對冷鏈感測標籤的模擬器、資料手冊與計算機輔助設計（CAD）驗證結果，並報告了一項遵循電網功率上限的資料中心協議級測試。文中的每一個數值均附帶產生該數值的方法標籤。

**通俗闡釋**

1. 給計算機設定一個固定的能量預算，並設計它在這一預算之內給出儘可能好的答案。
2. 由此，一枚用於檢測食品新鮮度的微型感測標籤可以在室溫下依靠一粒紐扣電池執行約八年；而在冷鏈低溫導致電壓跌落時，帶簽名的預算門檻會拒絕例行無線電信標，從而確保安全關鍵型警報依然能夠送達。
3. 當電網要求削減用電時，資料中心可以透過暫停或縮減工作任務來降低功耗，同時不會給出錯誤答案。

<div id="1-introduction" class="anchor-alias" aria-hidden="true"></div>

## 1. 引言

傳統計算系統通常把能量視為工作完成後事後報告的成本。而在本文中，能量是在工作開始前預先宣告的條件：即預算 $B$，對單次任務以焦耳（J）計，對持續負載以瓦特（W）計。由此引出的設計問題是：在預算 $B$ 之內能夠獲得哪些答案，以及如何以最少的能量獲得這些答案。

三項經典結論確立了本文的分析框架。

- **Landauer（1961）。** 在溫度 $T$ 下擦除 1 位元至少耗散 $k_B T \ln 2$ 的熱量，其中玻爾茲曼常數 $k_B = 1.380649 \times 10^{-23}$ J/K。在 $T = 300$ K 時，該下限為 $2.87 \times 10^{-21}$ J。
- **Horowitz（2014）。** 實際 CMOS 運算消耗的能量要高出許多個數量級：在 45 nm 工藝下，一次 32 位浮點加法約為 0.9 pJ，而一次 32 位 DRAM 讀取約為 640 pJ。主導能耗的是資料搬移，而非算術運算。
- **Howard（1966）。** 一次觀測的資訊價值（VoI）等於在決策前進行該觀測所帶來的決策收益期望增益減去觀測成本。資訊價值 VoI ≤ 0 的觀測不值得執行。

這三點共同表明：單次回答能耗的物理下限遠低於當前工程實踐，其中絕大部分差距來自資料搬移，而且唯有當某次觀測或計算能夠改變決策時，它所消耗的焦耳才是值得的。

本文在兩個尺度上展開研究。

| 尺度 | 預算單位 | 控制手段 | 測量結果 |
|---|---|---|---|
| 感測標籤 | 持續 µW；單事件 nJ 至 mJ | 加熱器佔空比、MCU 休眠、分類器提前退出、兩階段無線電預算門檻 | 電池壽命；順序學習下的準確率；冷鏈警報存活率 |
| 資料中心（100 MW，受電網限額約束） | MW 輸入功率上限 | 暫停、速度調節、模型選擇、推理力度、電池放電、削減負載 | 超上限分鐘數；已服務的互動式請求佔比 |

<div id="2-definitions" class="anchor-alias" aria-hidden="true"></div>

## 2. 定義

| 術語 | 定義 |
|---|---|
| 預算 $B$ | 在工作開始前固定的、可供某項任務或某個站點使用的能量（J）或功率（W）。 |
| 效用 $U(a)$ | 針對答案 $a$ 規定的評分：準確率、完成性測試結果或已服務的請求。 |
| 完成性謂詞 $C(z)$ | 將任務狀態 $z$ 對映為 0 或 1 的明確判定準則。當 $C(z) = 1$ 時任務完成。 |
| 獲取機制 $m$ | 獲取決策輸入量的方式：查詢（Lookup，讀取已儲存的值）、公式（Formula，求值閉式表示式）、求解器（Solver，執行搜尋或最佳化器）、模型（Model，執行學習模型）、猜測（Guess，使用先驗分佈）。 |
| 結合分類器（Binding classifier） | 一種識別單元，包含結合位點（輸入特徵上的模板）、丰度（學習得到的權重）、門控哪些單元啟用的上下文開關、用於協同響應的 Hill 指數，以及每次結合檢查的計入成本。表格中使用簡稱“酶（enzyme）”。其位級變體不使用任何乘法運算。 |
| 代謝排程（Metabolic schedule） | 以最小平均功耗滿足監測目標的感測與加熱佔空比方案。 |
| 電網跟隨服務（Grid-following service） | 接收電網訊號並按既定順序施加控制手段、使站點輸入功率保持在上限以下的控制程式。 |

**證據等級。** 本文中的每個數值均帶有下列標籤之一。

| 標籤 | 含義 | 可支撐的結論範圍 |
|---|---|---|
| 實機協議（real protocol） | 與真實伺服器或訊息代理交換了訊息 | 互操作性，而非瓦特數 |
| 模擬器實測（emulator-measured） | 編譯後二進位程式在模擬器下執行所得的指令計數 | 相對成本，而非板上焦耳 |
| 資料手冊（datasheet） | 廠商電氣特性表 | 排程模型的輸入引數 |
| CAD 驗證（`cad-verified`） | 程式化電子設計自動化、設計規則檢查、實體幾何與電熱耦合模擬 | 製造就緒度與建模降額，而非實驗臺 `measured_j` |
| 宿主機計數器（`reported_j`） | CAD 構建工作站上的封裝能量暫存器增量（Linux 執行平均功率限制，RAPL） | 構建流水線宿主機計算報告，而非標籤板上焦耳 |
| 實測核心模型（measured-kernel model） | 實測 GPU 核心吞吐量結合已發表功耗資料 | 帶置信區間的單次回答能耗估計值 |
| 查表值（looked-up） | 已發表的中位數（例如每秒服務詞元數） | 基線參考 |
| 推算值（calculation） | 由給定輸入經代數推導得出 | 給定輸入下的邏輯推論 |
| 站點模型（plant model） | 站點功率與熱行為模擬器 | 既定假設下的場景對比 |

本文中沒有任何數值來自已製造標籤或 GPU 機架上的外部能量計讀數。頁面標記 `board_metered` 為 false，且全文中 `measured_j` 始終預設（`null`）。

<div id="3-the-obtain-cost-jmq" class="anchor-alias" aria-hidden="true"></div>

## 3. 獲取成本 $J(m \mid q)$

設決策 $y$ 依賴於輸入量 $q$。機制 $m$ 以能量 $E_m$（J）、相對單位標準差 $\sigma_m$、陳舊化速率 $\kappa_q$（每秒相對方差）以及資料年齡 $t$（s）獲取 $q$。設 $S_q = \partial \ln y / \partial \ln q$ 為決策相對於該輸入的彈性，$\lambda$（J）為該決策所關乎的能量。展開至二階項，相對方差為 $v$ 的輸入誤差所導致的期望損失為 $\tfrac{1}{2}\lambda S_q^2 v$。獲取成本等於執行能量加上該期望損失：

$$
J(m \mid q) = E_m + \tfrac{1}{2}\,\lambda\, S_q^2\, \mathrm{var}_m(t), \qquad \mathrm{var}_m(t) = (\sigma_m^2 + \kappa_q t)\,(1 + 3 p_m),
$$

所選機制為 $m^* = \arg\min_m J(m \mid q)$。因子 $(1 + 3p_m)$ 按機制在其有效範圍之外被呼叫的機率 $p_m$ 放大方差；係數 3 是一項建模選擇，特此說明。$S_q$ 透過對決策函式求中心差分計算得出，而非人為假定。

**引理 A（佔優性）。** 若 $m_1$ 與 $m_2$ 獲取同一輸入量 $q$，且滿足 $E_{m_1} < E_{m_2}$ 及 $\mathrm{var}_{m_1} \le \mathrm{var}_{m_2}$，則對所有 $\lambda, S_q \ge 0$ 均有 $J(m_1 \mid q) < J(m_2 \mid q)$。*證明：* $m_1$ 的兩項均不大於 $m_2$，且第一項嚴格更小。因此，獲取同一數值時，查表優於計算，閉式公式優於學習模型。

**引理 B（應購置的精度）。** 令損失項等於可容忍的超額成本 $\varepsilon$（J），可得 $\tfrac{1}{2}\lambda S_q^2 \sigma^2 = \varepsilon$，即 $\sigma^* = \sqrt{2\varepsilon / (\lambda S_q^2)}$。比 $\sigma^*$ 更精細的精度只會消耗額外能量，而無助於將損失進一步降至 $\varepsilon$ 以下。

**引理 C（重新整理間隔）。** 僅考慮資料陳舊化時，損失按 $\tfrac{1}{2}\lambda S_q^2 \kappa_q t$（J）增長。當該損失達到一次新讀數的成本 $E$ 時執行重新整理，可得最優間隔 $t^* = 2E / (\lambda S_q^2 \kappa_q)$（s）。感測器的取樣間隔與快取的存活週期本質上是不同 $\lambda$ 下的同一個物理量。

對 $J$ 的估計器本身也必須低廉：它透過帶有固定能量上限的查詢（Lookup）或公式（Formula）求值；一旦觸及該上限，系統即直接採用預設機制。

<div id="4-sensor-tag" class="anchor-alias" aria-hidden="true"></div>

## 4. 感測標籤

<div id="41-classifier-cost" class="anchor-alias" aria-hidden="true"></div>

### 4.1 分類器成本

在具有 12 個輸入特徵的 Arm Cortex-M4 上，單次決策所需的指令數（模擬器實測）：

| 分類器 | 單次決策指令數 |
|---|---|
| 帶家族索引與提前退出的結合分類器 | 1,723 |
| int8 多層感知機（MLP） | 2,451 |
| 初版結合分類器（無提前退出） | 6,948 |

**單次決策能耗（推算值）。** STM32U3 資料手冊給出 3.3 V 下功耗為 15.5 µA/MHz，因此單個時鐘週期消耗 $15.5 \times 10^{-6}\,\text{A} \times 3.3\,\text{V} / 10^6\,\text{Hz} = 51$ pJ。按每週期約執行一條指令計，1,723 條指令約耗能 $1{,}800 \times 51\,\text{pJ} \approx 92$ nJ。

<div id="42-accuracy" class="anchor-alias" aria-hidden="true"></div>

### 4.2 準確率

| 測試專案 | 結果 | 證據等級 |
|---|---|---|
| 相同模擬特徵，3 個隨機種子 | 結合分類器 82.9 / 86.9 / 88.7%；MLP 82.2 / 78.0 / 87.4% | 模擬特徵上的實機協議 |
| 壽命後期（第 90 至 180 天），帶漂移不變特徵 | LDA 94.9%，MLP 93.4%，結合分類器 90.0%（無此類特徵時為 80.8%），Tsetlin 機 89.1% | 模擬 |
| SmellNet，分 5 組順序學習 50 種食物，不回訪早期組 | 結合分類器 77.7%；無重放或正則化的 MLP 為 18.4% | 公開資料集 |
| SmellNet 跨日測試 | MLP 85.5%；結合分類器 79.8%（在 Cortex-M4 上結果相同） | 公開資料集 |

MLP 的 18.4% 僅代表災難性遺忘下限，而非持續學習基線。公平的對照實驗應當在相同記憶體與能量預算下執行彈性權重鞏固（Kirkpatrick et al., 2017）、帶小緩衝區的經驗回放（Rolnick et al., 2019）以及 iCaRL（Rebuffi et al., 2017），並按 MLPerf Tiny 規則（Banbury et al., 2021）評估保持準確率與單次推理能耗。該對照實驗已完成規範制定但尚未執行。在跨日 SmellNet 測試上，MLP 的準確率更高。漂移不變特徵為結合分類器、位級結合分類器以及 Tsetlin 機提升了 9 至 11 個百分點的壽命後期準確率。內部曾使用過一個雞肉腐敗資料集（Anwar and Anwar, 2025），但因該資料集無公開發布許可，本文未收錄其任何結果。

<div id="43-power-budget-and-battery-life" class="anchor-alias" aria-hidden="true"></div>

### 4.3 功耗預算與電池壽命

讀取一次金屬氧化物氣體感測器需消耗 0.5 至 27 mJ，具體取決於器件型號（資料手冊）。排程方案每天大約採集 9.6 次讀數。

| 分項 | 平均功率 | 證據等級 |
|---|---|---|
| 加熱器（Bosch BME690） | 3.0 µW | 資料手冊與排程模型 |
| MCU 休眠（ST STM32U3） | 6.9 µW | 資料手冊 |
| 總計 | 9.9 µW | 求和 |
| 改用 Nordic nRF54L15 休眠的同款標籤 | 5.1 µW | 資料手冊 |

**加熱器分項核驗。** $3.0\,\mu\text{W} \times 86{,}400\,\text{s/day} / 9.6\,\text{readings/day} = 27$ mJ/次讀數，對應資料手冊範圍的上限。單次 92 nJ、每天 9.6 次的分類平均功率僅為 $1.0 \times 10^{-11}$ W，可忽略不計。在此排程方案下，休眠電流（而非加熱或分類）是最大分項，因此應優先按休眠電流指標選型 MCU。

**電池壽命（推算值）。** 一粒 CR2032 電池在 21 °C、標稱 3.0 V 下放電至 2.0 V 約可提供 235 mAh 電量（Energizer 資料手冊），即 $0.235\,\text{A·h} \times 3600\,\text{s/h} \times 3.0\,\text{V} = 2.54$ kJ。標籤每年耗能 $9.9 \times 10^{-6}\,\text{W} \times 3.156 \times 10^7\,\text{s/yr} = 312$ J，因此不計自放電時壽命為 $2540 / 312 = 8.1$ 年，計入每年 1% 自放電時約為 7.5 年。鋰紐扣電池在 21 °C 以下所能釋放的能量會下降；第 4.4 節對 $-20\text{ °C}$、$+4\text{ °C}$ 與 $+25\text{ °C}$ 下的電熱電壓跌落進行了建模，並據此對無線電發射實施門控，而在冷鏈溫度下的實物實驗臺放電仍有待實測。3.0 µW 的加熱器平均功率意味著，對於開啟時功耗達毫瓦級的感測器而言，其佔空比極低；感測響應在該佔空比下能否保持穩定同樣有待實測。

<div id="44-reference-hardware-cold-chain-derating-and-cryptographic-budget-receipts" class="anchor-alias" aria-hidden="true"></div>

### 4.4 參考硬體、冷鏈降額與密碼學預算收據

為驗證該標籤架構在電氣、機械以及低溫紐扣電池阻抗上升條件下能夠形成閉環，本研究透過 `openie-cad`（`cad-eda`、`cad-router`、`cad-kernel`、`cad-sim`、`cad-mfg`、`cad-interop` 與 `cad-joules`）配合焦耳上下文協議（Joule Context Protocol，`JCP`，草案規範 `JCR-1`）及系統與任務邊界輸入/輸出（`SATB-IO`）溯源格（`jcp-satb-cad-spine`），以程式化方式生成了開源參考硬體包（`MEI-JCP-Tag-v1`）。該電路板為匯出的製造檔案包，尚未在實驗臺上進行實物貼裝測試（`board_metered: false`，`measured_j: null`）。

![MEI-JCP-Tag-v1 雙層佈線 PCB 版圖](/figures/mei/mei-jcp-tag-pcb.svg)

**雙層印製電路板（PCB）與 3D 外殼（`cad-verified`）。** `MEI-JCP-Tag-v1` 電路板尺寸為 $32.0\text{ mm} \times 24.0\text{ mm}$，採用雙層 1.6 mm FR-4 板材（`0.18 mm` 訊號線寬，`0.30 mm / 0.56 mm` 鍍通孔）。十個元器件共同實現了感測、線上電源軌計量與雜湊鏈式收據儲存閉環：

1. `U1`（`STM32WBA52CGU`）：位於頂層銅皮 `F.Cu` 的超低功耗微控制器與遠距離低功耗藍芽無線電門檻。
2. `U2`（`INA238AIDR`）+ `R_SHUNT`（`100 mΩ`，`0.1%`，`25 ppm/°C`）：跨接在原始 `CR2032` 供電軌（`VBAT_RAW` 至 `VDD_SYS`）上的 16 位積體電路間匯流排（`I2C`）分流監測器，帶硬體警報引腳 `JCP_ALERT`。
3. `U3`（`MB85RS256B`）：256 Kb 序列外設介面（`SPI`）鐵電隨機存取記憶體（`FRAM`），在欠壓跌落期間持久儲存雜湊鏈式 `JCR-1` 收據環。
4. `RT1` + `R_BIAS`（`10 kΩ` 負溫度係數 `NTC` 熱敏電阻分壓器）、`C1`（`100 nF`）、`C2`（`1 µF`）、`J1`（5 針序列線除錯與收據匯出通用非同步收發器排針），以及 `BT1`（位於底層銅皮 `B.Cu` 的 `Keystone 3034` `CR2032` 電池座）。

`cad-router` 將全部 14 條網路分解為 32 條 Steiner 連線，並實現了 100.0% 布通率（`135` 段銅走線，總長 `280.23 mm`，`14` 個過孔）。`cad-eda` 設計規則檢查（`DRC`）與認證以 **0 錯誤、0 警告（`CERTIFIED`）** 透過，並透過 `.kicad_pcb` 匯入/匯出往返驗證，同時生成了 RS-274X Gerber 光繪檔案、Excellon `.drl` 鑽孔檔案、物料清單（`bom.csv`）和貼片座標檔案（`cpl.csv`）。在 `cad-kernel` 中，卡扣式通風外殼（主殼體 `36.0 mm × 28.0 mm × 7.5 mm`，含 `Ø4.0 mm` 掛繩安裝耳的總 X 跨度為 `41.5 mm`，在 `RT1` 上方設有對流通風槽，內含四個支撐柱）求值為體積 `2,702.12 mm³` 的閉合外向邊界表示（`B-Rep`）實體（採用丙烯腈-丁二烯-苯乙烯 `ABS` 材質時重 `2.837 g`），並匯出為 ISO-10303 `STEP`（`174,694 B`）與二進位 `STL`（`852` 個三角形面片）。

**冷鏈 `CR2032` 電化學特性與 `10,000` 次喚醒 `JCP` 兩階段門檻（`cad-verified`，`est_j`）。** 在校準後的 `CR2032` 模型（標稱 `3.0 V`，`225 mAh` = `2,430 J`，$R_{\text{int}}(50\%\text{ SOC}, 25\text{ °C}) = 12.0\ \Omega$，Peukert 指數 $1.12$）上執行 `cad-sim::battery`，定量揭示了為何不對例行無線電突發脈衝做預算管控會導致冷鏈標籤失效：

| 環境溫度 $T$ | 50% SOC 下的內阻 $R_{\text{int}}$（`cad-sim`） | 12 mA 發射端電壓（50% SOC） | 12 mA 下放電至 2.00 V 的可用能量（`est_j`） | `10,000` 次喚醒中的例行信標（`允許 / 拒絕`） | 安全關鍵型警報（`允許 / 嘗試`） | 經驗證的 `JCR-1` 收據數 |
|---|---|---|---|---|---|---|
| $+25\text{ °C}$ | $12.00\ \Omega$ | $2.669\text{ V}$（跌落 $144.0\text{ mV}$） | $2{,}193.12\text{ J}$（$90.25\%$） | $500 / 0$ | $40 / 40$（$100.0\%$） | $1{,}080$ |
| $+4\text{ °C}$ | $25.72\ \Omega$ | $2.504\text{ V}$（跌落 $308.7\text{ mV}$） | $2{,}059.23\text{ J}$（$84.74\%$） | $430 / 70$ | $40 / 40$（$100.0\%$） | $1{,}010$ |
| $-20\text{ °C}$ | $71.78\ \Omega$ | $1.951\text{ V}$（跌落 $861.3\text{ mV}$） | $0.00\text{ J}$（無緩衝脈衝 $< 2.00\text{ V}$） | $10 / 490$ | $40 / 40$（$100.0\%$） | $590$ |

在 $-20\text{ °C}$ 下，Arrhenius 阻抗增長使 50% 荷電狀態下的內阻 $R_{\text{int}}$ 上升近六倍（達 $71.78\ \Omega$），將無緩衝的 $12\text{ mA}$ 無線電突發脈衝拉低至 $1.951\text{ V}$（低於 $2.00\text{ V}$ 欠壓復位閾值）。透過 `jcp_grant::shard` 將任務總授權分片為一個縮減的例行信標子授權與一個隔離的 $35\text{ mJ}$ 安全溫漂子授權（每次發射前由 `jcp_runtime::Runtime::hold_chained` 強制預留，發射後由 `settle_chained` 結算），系統在 $-20\text{ °C}$ 降額條件下確定性地拒絕了 $500$ 次非必要例行信標中的 $490$ 次，同時在全部 $10{,}000$ 次喚醒中完整保留了 **40 / 40（100.0%）** 次安全關鍵型溫度越限警報。每次執行均透過了 Ed25519 `COSE_Sign1` 簽名驗證（`jcp_receipt::verify_log`）與崩潰恢復賬本重建（`jcp_receipt::replay_ledger`）。

![統一的 SATB-IO、openie-cad 與 JCP JCR-1 溯源格及收據主幹](/figures/mei/jcp-satb-cad-spine.svg)

**溯源交半格與構建流水線能量核算（`reported_j` 對比 `est_j`）。** 在 32 核 Linux 工作站上執行的 7 階段 `openie-cad` 構建（掛鐘時間 `6.93 s`）中，`jcp-satb-cad-spine` 在全部 `280 × 280 = 78,400` 個受測 `(SATB 邊界 × 歸因 × 機制)` 組合上強制執行單調交半格（`0` 次靜默溯源或電源軌覆蓋度越級提升），同時滿足 `SATB` Falsifier 6（當構建前後空閒基線漂移 `> 5.00%` 時，從帶簽名的規範確定性簡明二進位物件表示 `det-CBOR` 核心載荷中省略 `satb_derived_marginal_uj`，僅保留 `satb_raw_counter_uj`）與 `SATB` 第 7 步守恆校驗（`|sum(phases) - window| <= 1 µJ`，實測殘差為 `0 µJ`）。宿主機 Linux `RAPL`（`package-0`）記錄了 `380.20 J`（`reported_j`，廠商不透明 `HwShunt` `Partial`），並同時記錄了 `242.07 J` 的解析 `est_j`（含 `45.15 J` FR-4 + ABS 隱含材料能耗估計值、`14.50 J` 表面貼裝批次組裝估計值，以及 `182.42 J` 解析計算能耗估計值），全部封裝於 `8` 份經驗證的 `JCR-1` 收據中（鏈頭 `head = d5b3827b...01b2cd`），而實物標籤的 `measured_j` 保持為 `null`。

<div id="5-data-center-energy-per-answer" class="anchor-alias" aria-hidden="true"></div>

## 5. 資料中心單次回答能耗

**方法。** 單次回答能耗（Wh）= 輸出詞元數 × 單 GPU 功率（kW）÷ 單 GPU 每秒輸出詞元數 ÷ 3600。吞吐量取自 NVIDIA AI Configurator 0.12.0（實測 GPU 核心，SGLang，NVFP4）。單 GPU 功率由已發表的單晶片吞吐量除以已發表的每兆瓦吞吐量（InferenceX）求得：GB300 為 2.12 kW，B300 為 1.90 kW，B200 為 1.71 kW，Vera Rubin 為 3.30 kW，MI355X 為 2.09 kW。單使用者服務速度採用 Artificial Analysis 中位數：DeepSeek V4 Pro 為 79 詞元/秒，V4 Flash 為 125，Qwen3-VL 為 48.5。

| 工作負載（GB300） | 單次回答能耗 | 證據等級 |
|---|---|---|
| 對話，DeepSeek V4 Pro（輸入 2k 詞元，輸出 500 詞元） | 50 詞元/秒/使用者時為 0.32 Wh；79 時為 0.92；159 時為 4.57 | 實測核心模型 |
| 同上，融合估計值 | 0.20 Wh（第 10 至第 90 百分位區間為 0.04 至 0.68） | 模型與查表值 |
| 對話，V4 Flash | 50 詞元/秒/使用者時為 49 mWh；159 時為 180 mWh | 實測核心模型 |
| 智慧體單輪互動，V4 Flash（輸入 32k，快取命中 28k，輸出 1k） | 96 詞元/秒/使用者時為 0.16 Wh | 實測核心模型 |
| 影片片段，720p 8 秒（Wan 2.2） | 390 Wh | 模型 |

單次回答能耗隨單使用者生成速度急劇上升，因為更高的單使用者速度會壓縮每塊 GPU 併發服務的批大小。將流式輸出速度匹配至人類閱讀速度，估計可在 GB300 上將每兆瓦完成的工作量提高 1.92 倍（區間 1.19 至 2.93），在 Vera Rubin 上提高 2.0 倍（區間 1.2 至 3.4）。將大部分常規對話路由至較小模型並配合速度匹配，估計可帶來 2.3 至 4.4 倍的提升。建模接受長度為 2.8 的推測解碼可將每輸出詞元能耗降低約 1.55 倍，在此基礎上疊加速度匹配仍可額外帶來 1.4 至 1.8 倍提升。以上均為帶置信區間的估計值；最能收窄這些區間的測量是在單個 GPU 資源池上開展為期一天的計量測能。

<div id="6-grid-following-data-center" class="anchor-alias" aria-hidden="true"></div>

## 6. 電網跟隨型資料中心

<div id="61-controls-and-their-order" class="anchor-alias" aria-hidden="true"></div>

### 6.1 控制手段及其順序

當電網要求削減負荷時，系統按固定順序對可推遲工作施加控制：暫停可推遲工作、降低單使用者輸出速度、路由至較小模型、降低推理力度、電池放電、削減負載。互動式工作與帶認證要求的工作要麼完整執行完畢，要麼被明確拒絕，絕不對其降級執行。服務契約可宣告不變式（例如 `never_lower_precision`、`max_deferral`），負載削減僅在這些保護範圍之外啟用。路由至較小模型會改變由哪個模型回答可推遲工作，本文並不假定這一操作毫無質量損失（在 GPQA 上，V4 Flash 約落後 V4 Pro 1.5 個百分點）。

<div id="62-system" class="anchor-alias" aria-hidden="true"></div>

### 6.2 系統

- **電網輸入：** OpenADR 3.1 客戶端（OAuth2、輪詢、需求報告），已針對開源伺服器 openleadr-rs 完成測試。實機協議。
- **兜底通道：** 基於 MQTT、攜帶 CloudEvents 與 JWS ES256 簽名的 DSX Flex 客戶端，已針對真實訊息代理與模式定義完成測試。實機協議。
- **控制手段：** Dynamo 規劃器中的 GPU 功率預算、限制在途請求數並設定路由、推理力度與速度檔位的閘道器、作業暫停、Redfish 節點休眠、電池變流器。
- **線上學習：** 透過遞推最小二乘法擬合各資源池的速度曲線；對功率模型施加偏差校正（在高溫日自動學習到了 +5 MW 偏差）。
- **受控站點：** 一座 100 MW GB300 資料中心的模擬模型。站點模型。

<div id="63-results" class="anchor-alias" aria-hidden="true"></div>

### 6.3 結果

| 場景 | 超上限分鐘數 | 互動式請求服務率 | 備註 |
|---|---|---|---|
| A 至 C：削減 60/70%，有提前通知、前饋或無通知 | 0 | 100% | 提前通知主要節省電池電量 |
| D：削減 90/95%，高速站點（159 詞元/秒/使用者） | 0 | 100% | 全部知識類對話完成重路由；推理力度調低 |
| E：削減 90/95%，禁用節點休眠 | 96 | 1% | 僅空閒 GPU 功耗即已超出 10 MW 上限 |
| L 至 M：查表基準速度下削減 60/70% 與 90/95% | 0 | 100% / 52.6% | 原本已較低的速度無法進一步下調 |
| N：無通知、無電池、10 分鐘內響應 | 7.5 | 99.8% | 225 秒內壓降至上限以下 |
| O：持續 10 小時削減 60% | 0 | 100% | 全部滿足截止期限 |
| P：連續 3 小時每 5 分鐘更新一次上限 | 0 | 98.8% | |
| Q：恢復爬坡速率限制為 2 MW/分鐘 | 0 | 100% | 最大爬坡 2.9 MW/分鐘，對比無限制時的 29 至 47 |
| R：持續 10 小時削減 90% | 0 | 13% | 按策略優先保障影片任務截止期限 |

在每一次執行中，沒有任何控制呼叫失敗，伺服器接受了所有 OpenADR 報告，也沒有任何 DSX 訊息被拒絕。在啟用節點休眠的前提下，所有場景的超上限時間均為零。維持功率上限的代價以可用性來度量：在場景 M、R 與 E 中，獲得服務的互動式請求佔比分別降至 52.6%、13% 與 1%。被拒絕和被推遲的工作均被如實計數，絕不隱瞞。

**引理 D（深度削減下必須啟用節點休眠）。** 若空閒輸入功率 $P_{\text{idle}}$ 超過功率上限 $P_{\text{cap}}$，則任何保持節點上電的速度、路由或推理力度控制組合都無法滿足該上限，因為這些控制手段僅作用於高於空閒基線的那部分功率。場景 E 正是這一引理的例項：上限約為 10 MW，空閒輸入功率高於該值，導致超上限達 96 分鐘。

<div id="64-the-stop-rule" class="anchor-alias" aria-hidden="true"></div>

### 6.4 停止規則

當完成性謂詞 $C(z) = 1$ 且後續工作的資訊價值 VoI ≤ 0 時，繼續投入能量不會在既定目標上換來任何收益。系統在四個位置執行該停止規則：當查詢（Lookup）或公式（Formula）即可閉合輸入時，不執行模型；當接收端是人類時，流式輸出速度不超過人類閱讀速度；當輸入功率上限生效時，按每兆瓦損失最少服務量的順序暫停或削減負載；當預期讀數變化低於閾值且電池預算吃緊時，跳過加熱器脈衝。

<div id="7-related-work" class="anchor-alias" aria-hidden="true"></div>

## 7. 相關工作

**基於能量的模型與聯想記憶模型。** Hopfield（1982）將聯想記憶表述為能量函式上的下降過程。Krotov 與 Hopfield（2016）透過高階能量提升了儲存容量（稠密聯想記憶）。Ramsauer 等人（2020）證明了 softmax 注意力等價於現代 Hopfield 更新。Hoover 等人（2023）構建了最小化詞元能量的注意力層，Gladstone 等人（2025）訓練了透過最小化學習到的能量來進行預測的 Transformer。Bodnia 與 Hanin（2026）描述了一種在推理軌跡上以能量打分的推理模型。在所有這些工作中，“能量”都是一個標量目標函式，而非物理焦耳。

**潛空間世界模型。** LeCun（2022）提出了聯合嵌入預測架構。V-JEPA 2-AC（Assran et al., 2025）在大規模影片預訓練外加不到 62 小時的機器人影片微調後，可根據影象目標規劃機械臂動作。第 4 節中結合分類器的免預訓練特性僅適用於感測分類這一路徑；潛空間世界模型則依賴於大規模預訓練。

**高效序列模型。** Mamba（Gu and Dao, 2023）與 Mamba-2（Dao and Gu, 2024）以恆定大小的狀態實現了隨序列長度線性擴充套件的計算複雜度。

**邊緣分類器。** Tsetlin 機（Granmo, 2018）學習命題邏輯子句；一款全數字 65 nm 加速器在 MNIST 上達到了每幀 8.6 nJ 的能效（Tunheim et al., 2025）。超維計算（Kanerva, 2009）在高維隨機向量上執行運算。

**計算基底。** Intel 的 Hala Point 包含 1,152 顆 Loihi 2 處理器，標稱最大功耗為 2,600 W（Intel, 2024）。Chen 等人（2025）在 14 nm 模擬存內計算晶片上執行了 ALBERT。Ahmed 等人（2025）在光子處理器上執行了 ResNet、BERT 與 Atari 智慧體。目前尚未檢索到已發表的神經形態氣體感測能耗資料。

**能量感知服務排程。** PEARL、OmniRouter（2025）以及能量感知推理模型路由（2026）用於在多個語言模型之間選擇由哪個模型作答。NVIDIA Dynamo 1.5 引入了功耗感知擴縮容，而 DSX Flex（Emerald AI, 2026）向電網提供站點級負荷柔性。本文第 3 節獲取成本的不同之處在於：它在執行任何模型之前，先在非模型機制之間做出選擇。

**價格與物理能量。** 固定推理能力的貨幣價格已大幅下降（Epoch AI, 2025）。然而，貨幣價格的下降並不會降低單次運算的物理能量消耗，後者仍受 Landauer 與 Horowitz 給出的物理下界約束。

<div id="8-limits" class="anchor-alias" aria-hidden="true"></div>

## 8. 侷限性

- 文中沒有任何數值來自已實物組裝的感測標籤或 GPU 資源池上的外部能量計（`board_metered: false`，`measured_j: null`）。標籤穩態功耗來自資料手冊加排程模型；指令計數來自模擬器實測；`MEI-JCP-Tag-v1` 雙層 PCB、3D 外殼以及 `-20 °C / +4 °C / +25 °C` 紐扣電池阻抗曲線均為經 CAD 驗證的製造匯出檔案與電化學模擬結果（`est_j`），而 Linux `RAPL` 宿主機構建計數器被嚴格隔離在 `reported_j` 中；資料中心功率則是由實機協議驅動的站點模型結果。
- 儘管第 4.4 節對 `CR2032` 的 Arrhenius 阻抗電壓跌落進行了建模，並在模擬中驗證了 `10,000` 次喚醒下的 `JCP` 無線電拒絕機制，但組裝後的 `MEI-JCP-Tag-v1` 電路板在低溫溫箱中的實物放電曲線，以及氣體感測器在規定加熱佔空比下的實際響應，仍有待實驗臺實測。
- 順序學習對比實驗使用的是未引入持續學習方法的 MLP；公平對照實驗已完成規範制定但尚未執行。
- 單次回答能耗數值均為附帶第 10 至第 90 百分位區間的估計值。
- 本文不對節水量做出任何宣告，也不聲稱受功率上限約束的站點與服務相同工作負載的無上限站點完全等價。

<div id="9-conclusion" class="anchor-alias" aria-hidden="true"></div>

## 9. 結論

在工作開始前將能量預先宣告為預算，能夠把多項系統設計選擇轉化為明確的計算問題：用哪種機制獲取輸入（第 3 節）、感測器以多高頻率取樣（引理 C）、低溫電池阻抗上升時冷鏈標籤准入哪些無線電發射（第 4.4 節），以及在電網功率上限約束下站點按何種順序施加控制（第 6 節）。在感測標籤端，室溫排程方案以 9.9 µW 的平均功耗在一粒紐扣電池上實現了約 8 年壽命；零 DRC 錯誤的 `MEI-JCP-Tag-v1` 參考硬體包（`32 mm × 24 mm` 雙層 PCB + 通風型 `36 mm × 28 mm × 7.5 mm` 外殼 + Ed25519 `JCR-1` 收據環）在模擬中驗證了：當 $-20\text{ °C}$ 電壓跌落迫使例行信標被拒絕時，兩階段 `hold` / `settle` 授權分片依然能夠 100% 保留安全關鍵型溫漂越限警報。在資料中心站點端，在配備節點休眠的所有建模場景中，按固定順序施加控制均使輸入功率嚴格保持在上限以下，同時以實測的互動式服務率量化了維持上限的代價。下一步測量需要接入外部能量計：在低溫溫箱中測量組裝好的 `MEI-JCP-Tag-v1` 板上分流器，以及在單個 GPU 資源池上連續計量一整天的實際能耗。

<div id="91-november-2026-horizon-h56-hypervisor-alif-dk-e7-quorum-and-post-quantum-receipt-spine--d744028---87b3a52---90fa086" class="anchor-alias" aria-hidden="true"></div>

### 9.1 2026 年 11 月 Horizon `H56` 虛擬機器監控器、Alif DK-E7 法定人數與後量子收據主幹（`@ d744028` / `@ 87b3a52` / `@ 90fa086`）

跨越 [尋找 JouleOS（The Search for JouleOS）](/products/jouleos/)（`joule-os-sota @ d744028`、`hardware-invariance @ 87b3a52`、`joule-os-tristack @ 90fa086`）與 [`open-standards`](/standards/) 的姊妹系統里程碑進一步擴充套件了第 4.4 節所使用的 `JCP` 與 `JCR-1` 收據主幹：

- **Horizon `H56` `seL4` 虛擬機器監控器與實機 Alif Ensemble DK-E7 法定人數**：在基於 `VirtIO 1.2`（`Split` + `Packed` + `IN_ORDER` + `RING_RESET` + `MultiPort`）的 `26-PD` + `3-VM` `seL4` 虛擬機器監控器上隔離 `netd`、`signer` 與 `intentd`（Ring-0 驅動/JSON/TLS/Ed25519 程式碼行數為 `0`），並配合跨 **Alif Ensemble DK-E7** 四核 CPU 複合體、雙 `Ethos-U55` Vela（`CONV+POOL+ADD`）微型 NPU 及雙向 `J28 DWMAC` 乙太網的實機硬體法定人數驗證。
- **後量子密碼學門檻、`55` 條 Lean `4.36.0` 證明與 `JCR-1 v1.2`**：新增 `FIPS 203 ML-KEM-512`、`ML-DSA-44`、`SLH-DSA-SHA3-128` 與 `NIST SP 800-232 Ascon` 門檻以及 `55` 條經 Lean `4.36.0` 核心檢查的定理；與此同時，`open-standards` 形式化了 `JCP` 條款 `C17`、`C21`、`C25` 與 `C36`（持久化修正接受流、受汙染子預算的精確 `u64` 扣減、`RAPL 10 ms` 與 `NVML 100 ms` 計數器更新週期下限，其中短於該週期的時間跨度一律定級為 `Est` 而絕不定為 `HwShunt`、`S2` WebAssembly 燃料與微虛擬機器能量越界封存，以及 `DPoP` + `RFC 9396/8693` 授權衰減）、`JCR-1 v1.2` 混合 `ML-DSA + Ed25519` 複合收據（`213` 項跨語言裁決一致），以及帶歐盟機械法規附件 III（Annex III）Merkle 安全日誌的 `JouleClaw` 反事實引證支撐（在進行實物低溫溫箱分流器測試之前，`MEI-JCP-Tag-v1` 的 `board_metered: false` 與 `measured_j: null` 保持不變）。

<div id="appendix-a-notation" class="anchor-alias" aria-hidden="true"></div>

## 附錄 A. 符號說明

| 符號 | 含義 | 單位 |
|---|---|---|
| $B$ | 能量或功率預算 | J 或 W |
| $C(z)$ | 完成性謂詞 | 0 或 1 |
| $q$, $y$ | 輸入量與決策 | |
| $m$ | 獲取機制 | |
| $E_m$ | 機制 $m$ 的能耗 | J |
| $S_q$ | 彈性 $\partial \ln y / \partial \ln q$ | 無量綱 |
| $\lambda$ | 決策所關乎的能量 | J |
| $\sigma_m$ | 獲取值的標準差 | 相對值 |
| $\kappa_q$ | 陳舊化速率 | 每秒相對方差 |
| $t$ | 數值年齡 | s |
| $p_m$ | 超出有效範圍使用的機率 | |
| $J(m \mid q)$ | 獲取成本 | J |
| $P_{\text{cap}}$, $P_{\text{idle}}$ | 電網功率上限與空閒輸入功率 | W |

<div id="references" class="anchor-alias" aria-hidden="true"></div>

## 參考文獻

Ahmed, S. R., et al. (2025). Universal photonic artificial intelligence acceleration. *Nature*. https://doi.org/10.1038/s41586-025-08854-x

Assran, M., et al. (2025). V-JEPA 2: Self-Supervised Video Models Enable Understanding, Prediction and Planning. arXiv:2506.09985.

Banbury, C., et al. (2021). MLPerf Tiny Benchmark. arXiv:2106.07597.

Bodnia, E., and Hanin, B. (2026). Energy-Based Models for Reasoning, LLMs for the Interface. https://logicalintelligence.com/blog/energy-based-models-for-reasoning

Bosch Sensortec BME690; Renesas ZMOD4410; Sensirion SGP41; ST STM32U3; ST STM32WBA52; Nordic nRF54L15; Texas Instruments INA238; Fujitsu MB85RS256B. Product datasheets, 2026.

Chen, A., et al. (2025). Demonstration of transformer-based ALBERT model on a 14nm analog AI inference chip. *Nature Communications*. https://doi.org/10.1038/s41467-025-63794-4

Dao, T., and Gu, A. (2024). Transformers are SSMs: Generalized Models and Efficient Algorithms Through Structured State Space Duality. arXiv:2405.21060.

Emerald AI (2026). DSX Flex deployment with NVIDIA and Silicon Valley Power. https://www.emeraldai.co/blog/nvidia-dsx-pilot-framework

Energizer. CR2032 product datasheet. https://data.energizer.com/pdfs/cr2032.pdf

Epoch AI (2025). LLM inference prices. https://epoch.ai/data-insights

Gladstone, A., et al. (2025). Energy-Based Transformers are Scalable Learners and Thinkers. arXiv:2507.02092.

Granmo, O.-C. (2018). The Tsetlin Machine. arXiv:1804.01508.

Gu, A., and Dao, T. (2023). Mamba: Linear-Time Sequence Modeling with Selective State Spaces. arXiv:2312.00752.

Hoover, B., et al. (2023). Energy Transformer. NeurIPS. arXiv:2302.07253.

Hopfield, J. J. (1982). Neural networks and physical systems with emergent collective computational abilities. *PNAS* 79(8):2554-2558.

Horowitz, M. (2014). Computing's energy problem (and what we can do about it). ISSCC, 10-14.

Howard, R. A. (1966). Information Value Theory. *IEEE Transactions on Systems Science and Cybernetics* 2(1):22-26.

InferenceX (2026). Vera Rubin NVL72 agentic inference. https://inferencex.semianalysis.com/blog/vera-rubin-nvl72-agentic-inference

Intel (2024). Hala Point neuromorphic system. https://newsroom.intel.com/artificial-intelligence/intel-builds-worlds-largest-neuromorphic-system-to-enable-more-sustainable-ai

Kanerva, P. (2009). Hyperdimensional Computing. *Cognitive Computation* 1:139-159.

Kirkpatrick, J., et al. (2017). Overcoming catastrophic forgetting in neural networks. *PNAS* 114(13):3521-3526.

Krotov, D., and Hopfield, J. J. (2016). Dense Associative Memory for Pattern Recognition. arXiv:1606.01164.

Landauer, R. (1961). Irreversibility and Heat Generation in the Computing Process. *IBM Journal of Research and Development* 5(3):183-191.

LeCun, Y. (2022). A Path Towards Autonomous Machine Intelligence, version 0.9.2. https://openreview.net/pdf?id=BZ5a1r-kVsf

NVIDIA (2026). Dynamo 1.5 documentation. https://docs.nvidia.com/dynamo

OmniRouter (2025). arXiv:2502.20576.

OpenADR Alliance. OpenADR 3.1 specification; openleadr-rs reference server.

Ramsauer, H., et al. (2020). Hopfield Networks is All You Need. arXiv:2008.02217.

Rebuffi, S.-A., et al. (2017). iCaRL: Incremental Classifier and Representation Learning. CVPR.

Rolnick, D., et al. (2019). Experience Replay for Continual Learning. NeurIPS. arXiv:1811.11682.

Transaction Science (2026). Joule Context Protocol (`JCP` / `JCR-1`) draft specification. https://jcp.transaction.science/

Tunheim, S. A., et al. (2025). An All-digital 65-nm Tsetlin Machine Image Classification Accelerator with 8.6 nJ per MNIST Frame. arXiv:2501.19347.
