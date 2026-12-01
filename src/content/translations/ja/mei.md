---
title: "Metabolic Intelligence：タグからキャンパスまでの予算ネイティブ計算"
deck: "固定されたエネルギー予算の内部で動作するよう設計されたコンピュータ知能。コールドチェーン用センサタグ上で測定し、系統追従型データセンターについてモデル化しており、すべての数値にその取得方法を付記している。"
lang: "ja"
source: "mei"
complete: true
---

<div id="metabolic-intelligence-budget-native-compute-from-tag-to-campus" class="anchor-alias" aria-hidden="true"></div>

<div id="abstract" class="anchor-alias" aria-hidden="true"></div>

## 要旨

Metabolic Intelligence（代謝知能、以下MEI）は、固定されたエネルギー予算の内部で動作するよう設計されたコンピュータ知能である。本稿ではその定義を与え、コールドチェーン用センサタグに関するエミュレータ、データシート、およびコンピュータ支援設計（CAD）による検証結果を報告し、さらに系統電力上限に追従するデータセンターのプロトコルレベル試験を報告する。すべての数値には、それを算出した手法が付記されている。

**平易な言葉で**

1. コンピュータに固定のエネルギー予算を与え、その予算の範囲内で最良の回答を返すように設計する。
2. そうすれば、食品の鮮度を検査する超小型センサタグは室温でコイン電池1個により約8年間動作でき、コールドチェーン下の電圧降下時には署名付き予算ゲートが定例の無線ビーコンを拒否することで、安全上重要な警報を確実に到達させることができる。
3. データセンターは、電力系統からの要請に応じて処理を一時停止または縮小することで、誤った回答を返すことなく消費電力を削減できる。

<div id="1-introduction" class="anchor-alias" aria-hidden="true"></div>

## 1. はじめに

通常の計算システムは、エネルギーを処理終了後に報告されるコストとして扱う。本稿では、エネルギーを処理開始前に宣言される条件、すなわち単一タスクに対してはジュール（J）単位、持続負荷に対してはワット（W）単位の予算 $B$ として扱う。設計上の問いは、予算 $B$ の内部でいかなる回答が取得可能であり、いかにして最小のエネルギーでそれを取得するかである。

確立された3つの知見がこの枠組みを定める。

- **Landauer (1961)。** 温度 $T$ において1ビットを消去すると、少なくとも $k_B T \ln 2$（ただし $k_B = 1.380649 \times 10^{-23}$ J/K）が散逸する。$T = 300$ K では、これは $2.87 \times 10^{-21}$ J である。
- **Horowitz (2014)。** 実用的なCMOS演算はこれより何桁も多くのエネルギーを要する。45 nmプロセスにおいて、32ビット浮動小数点加算は約0.9 pJ、32ビットDRAM読出しは約640 pJを消費する。支配的なのは算術演算ではなくデータ移動である。
- **Howard (1966)。** ある観測における情報の価値（VoI）とは、意思決定の前にその観測を行うことで得られる決定利得の期待増分から観測コストを差し引いたものである。VoI ≤ 0 の観測は実施する価値がない。

これらを総合すると、回答あたりのエネルギーには現在の実務よりはるかに低い物理的下限が存在すること、その隔たりの大半はデータ移動に起因すること、そして観測や計算がそのジュールに見合うのは意思決定を変えうる場合に限られることが導かれる。

本稿は2つのスケールを対象とする。

| スケール | 予算単位 | 制御手段 | 測定対象となる結果 |
|---|---|---|---|
| センサタグ | 持続 µW；イベントあたり nJ から mJ | ヒータ稼働率、MCUスリープ、分類器の早期終了、2相無線予算ゲート | 電池寿命；逐次学習下の精度；コールドチェーン警報の生存率 |
| データセンター（100 MW、系統上限付き） | 受電 MW 上限 | 一時停止、速度、モデル選択、推論労力、蓄電池、負荷遮断 | 上限超過分数；処理された対話型リクエストの割合 |

<div id="2-definitions" class="anchor-alias" aria-hidden="true"></div>

## 2. 定義

| 用語 | 定義 |
|---|---|
| 予算 $B$ | タスクまたは拠点で利用可能なエネルギー（J）または電力（W）であり、処理開始前に固定される。 |
| 効用 $U(a)$ | 回答 $a$ に対して定められたスコア（精度、完全性テスト、または処理完了リクエスト）。 |
| 完了述語 $C(z)$ | タスク状態 $z$ を 0 または 1 に写像する明文化されたテスト。$C(z) = 1$ のときタスクは完了となる。 |
| 取得機構 $m$ | 意思決定への入力を獲得する手段。Lookup（保存された値の読出し）、Formula（閉形式の評価）、Solver（探索または最適化器の実行）、Model（学習済みモデルの実行）、Guess（事前分布の使用）。 |
| 結合分類器（Binding classifier） | 結合部位（入力特徴上のテンプレート）、存在量（学習された重み）、どのユニットを活性化させるかを制御するコンテキストスイッチ、協同応答のためのヒル指数、および結合検査1回あたりの計数コストを備えた認識ユニット。表では略称「enzyme（酵素）」を用いる。ビットレベルの変種は乗算を一切用いない。 |
| 代謝スケジュール（Metabolic schedule） | 最小の平均電力で監視目標を達成するセンシングおよび加熱のデューティサイクル。 |
| 系統追従型サービス（Grid-following service） | 電力系統からの信号を受信し、拠点の受電電力が上限未満に留まるよう順序付けられた制御手段を適用する制御プログラム。 |

**エビデンス区分。** 本稿のすべての数値には、以下のいずれかのラベルが付記される。

| ラベル | 意味 | 裏付けられる範囲 |
|---|---|---|
| real protocol（実プロトコル） | 実稼働サーバまたはブローカとメッセージを交換した | 相互運用性（ワット数ではない） |
| emulator-measured（エミュレータ実測） | コンパイル済みバイナリをエミュレータ上で実行して得た命令数 | 相対コスト（ボード上のジュールではない） |
| datasheet（データシート） | ベンダの電気特性表 | スケジュールモデルへの入力 |
| cad-verified（CAD検証済み） | プログラムによる電子設計自動化、デザインルールチェック、ソリッド形状、および電気・熱シミュレーション | 製造準備完了性とモデル化されたディレーティング（ベンチ上の `measured_j` ではない） |
| host-counter（`reported_j`） | CADビルド用ワークステーション上のパッケージ・エネルギーレジスタ差分（Linux Running Average Power Limit, RAPL） | ビルドパイプラインのホスト計算エネルギー報告値（タグ基板のジュールではない） |
| measured-kernel model（実測カーネルモデル） | 実測GPUカーネルのスループットと公開消費電力の組み合わせ | 幅（バンド）を伴う回答あたりエネルギー推定値 |
| looked-up（文献参照値） | 公開されている中央値（例：提供トークン数/秒） | ベースライン |
| calculation（計算値） | 明示された入力からの代数計算 | 入力からの論理的帰結 |
| plant model（プラントモデル） | 拠点の電力・熱挙動シミュレータ | 明示された仮定下でのシナリオ比較 |

本稿のいかなる数値も、製造された実機タグやGPUラックに取り付けた外部電力計の読取り値ではない。ページフラグ `board_metered` は false であり、本稿全体を通じて `measured_j` は存在しない（`null`）。

<div id="3-the-obtain-cost-jmq" class="anchor-alias" aria-hidden="true"></div>

## 3. 取得コスト $J(m \mid q)$

意思決定 $y$ は入力量 $q$ に依存する。機構 $m$ は、エネルギー $E_m$（J）、相対単位での標準偏差 $\sigma_m$、陳腐化率 $\kappa_q$（毎秒の相対分散）、および経過時間 $t$（s）をもって $q$ を取得する。入力に対する意思決定の弾力性を $S_q = \partial \ln y / \partial \ln q$ とし、その意思決定に懸かっているエネルギーを $\lambda$（J）とする。2次近似において、相対分散 $v$ の入力誤差から生じる期待損失は $\tfrac{1}{2}\lambda S_q^2 v$ となる。取得コストはエネルギーとこの損失の和である。

$$
J(m \mid q) = E_m + \tfrac{1}{2}\,\lambda\, S_q^2\, \mathrm{var}_m(t), \qquad \mathrm{var}_m(t) = (\sigma_m^2 + \kappa_q t)\,(1 + 3 p_m),
$$

そして選択される機構は $m^* = \arg\min_m J(m \mid q)$ である。係数 $(1 + 3p_m)$ は、機構がその有効範囲外で適用される確率 $p_m$ によって分散を膨張させるものであり、係数 3 はモデル上の選択としてその旨を明記する。$S_q$ は仮定されるのではなく、意思決定関数上の中心差分によって計算される。

**補題 A（優越性）。** $m_1$ と $m_2$ が同一の $q$ を $E_{m_1} < E_{m_2}$ かつ $\mathrm{var}_{m_1} \le \mathrm{var}_{m_2}$ で取得するならば、すべての $\lambda, S_q \ge 0$ に対して $J(m_1 \mid q) < J(m_2 \mid q)$ が成り立つ。*証明：* $m_1$ は両項とも広義に小さく、第1項は狭義に小さい。したがって、同一の値のテーブル参照（Lookup）はその計算に勝り、同一の値の閉形式（Formula）は学習済みモデルに勝る。

**補題 B（購入すべき精度）。** 損失項を許容超過コスト $\varepsilon$（J）に等置すると $\tfrac{1}{2}\lambda S_q^2 \sigma^2 = \varepsilon$ となり、$\sigma^* = \sqrt{2\varepsilon / (\lambda S_q^2)}$ を得る。$\sigma^*$ より細かい精度は、損失を $\varepsilon$ 未満に減らすことなくエネルギーを消費する。

**補題 C（更新間隔）。** 陳腐化のみを考慮すると、損失は $\tfrac{1}{2}\lambda S_q^2 \kappa_q t$（J）として増大する。この損失が新規読取りのコスト $E$ に達した時点で更新すると、$t^* = 2E / (\lambda S_q^2 \kappa_q)$（s）を得る。センサのサンプリング間隔とキャッシュの生存期間は、異なる $\lambda$ における同一の量である。

$J$ の推定器自体も安価でなければならない。推定器は固定のエネルギー上限のもとで Lookup または Formula によって評価され、上限に達した場合は既定の機構が使用される。

<div id="4-sensor-tag" class="anchor-alias" aria-hidden="true"></div>

## 4. センサタグ

<div id="41-classifier-cost" class="anchor-alias" aria-hidden="true"></div>

### 4.1 分類器コスト

12個の入力特徴を持つArm Cortex-M4上での1判定あたり命令数（emulator-measured）：

| 分類器 | 1判定あたり命令数 |
|---|---|
| ファミリ索引と早期終了を備えた結合分類器 | 1,723 |
| int8 多層パーセプトロン（MLP） | 2,451 |
| 結合分類器（早期終了なしの初期版） | 6,948 |

**1判定あたりエネルギー（calculation）。** STM32U3のデータシートによれば 3.3 V 動作時に 15.5 µA/MHz であるため、1クロックサイクルは $15.5 \times 10^{-6}\,\text{A} \times 3.3\,\text{V} / 10^6\,\text{Hz} = 51$ pJ を要する。1サイクルあたり約1命令とすると、1,723命令は約 $1{,}800 \times 51\,\text{pJ} \approx 92$ nJ を要する。

<div id="42-accuracy" class="anchor-alias" aria-hidden="true"></div>

### 4.2 精度

| テスト | 結果 | エビデンス |
|---|---|---|
| 同一のシミュレーション特徴、3シード | 結合分類器 82.9 / 86.9 / 88.7%；MLP 82.2 / 78.0 / 87.4% | シミュレーション特徴上の実プロトコル |
| 後期寿命（90日から180日）、ドリフト不変特徴あり | LDA 94.9%、MLP 93.4%、結合分類器 90.0%（当該特徴なしでは 80.8%）、Tsetlinマシン 89.1% | シミュレーション |
| SmellNet、50食品を5グループで逐次学習、過去グループの再訪なし | 結合分類器 77.7%；リプレイ・正則化なしのMLP 18.4% | 公開データセット |
| SmellNet、日跨ぎ評価 | MLP 85.5%；結合分類器 79.8%（Cortex-M4上でも同一） | 公開データセット |

MLPの 18.4% は破局的忘却の下限であり、継続学習ベースラインではない。公正な比較は、同一のメモリおよびエネルギー予算のもとでElastic Weight Consolidation（Kirkpatrick et al., 2017）、小規模バッファを用いた経験リプレイ（Rolnick et al., 2019）、およびiCaRL（Rebuffi et al., 2017）を実行し、MLPerf Tiny規約（Banbury et al., 2021）に従って保持精度と1推論あたりエネルギーを採点するものである。この比較は仕様化済みであるが未実施である。日跨ぎのSmellNetではMLPの方が高精度である。ドリフト不変特徴は、結合分類器、ビットレベル結合分類器、およびTsetlinマシンの後期寿命精度を9から11ポイント向上させる。鶏肉腐敗データセット（Anwar and Anwar, 2025）は内部で使用されたが、公開ライセンスがないため、その結果は本稿には掲載しない。

<div id="43-power-budget-and-battery-life" class="anchor-alias" aria-hidden="true"></div>

### 4.3 電力予算と電池寿命

金属酸化物半導体ガスセンサの1回の読取りは、部品に応じて 0.5 から 27 mJ を要する（datasheets）。本スケジュールでは1日あたり約 9.6 回の読取りを行う。

| 項目 | 平均電力 | エビデンス |
|---|---|---|
| ヒータ（Bosch BME690） | 3.0 µW | データシートおよびスケジュールモデル |
| MCUスリープ（ST STM32U3） | 6.9 µW | データシート |
| 合計 | 9.9 µW | 合算値 |
| Nordic nRF54L15 スリープを用いた同一タグ | 5.1 µW | データシート |

**ヒータ項の検算。** $3.0\,\mu\text{W} \times 86{,}400\,\text{s/day} / 9.6\,\text{readings/day} = 27$ mJ/回となり、データシート範囲の上限に一致する。92 nJ × 9.6 回/日の分類処理は平均 $1.0 \times 10^{-11}$ W であり無視できる。このスケジュールでは加熱や分類ではなくスリープ電流が最大の項となるため、MCUはスリープ電流を基準に選定される。

**電池寿命（calculation）。** CR2032電池は 21 °C・公称 3.0 V において終止電圧 2.0 V まで約 235 mAh を保持するため（Energizerデータシート）、$0.235\,\text{A·h} \times 3600\,\text{s/h} \times 3.0\,\text{V} = 2.54$ kJ となる。タグの年間消費エネルギーは $9.9 \times 10^{-6}\,\text{W} \times 3.156 \times 10^7\,\text{s/yr} = 312$ J/年であるため、寿命は自己放電なしで $2540 / 312 = 8.1$ 年、年率 1% の自己放電を見込むと約 7.5 年となる。リチウムコイン電池は 21 °C 未満では供給容量が低下する。第4.4節では $-20\text{ °C}$、$+4\text{ °C}$、および $+25\text{ °C}$ にわたる電気・熱的電圧降下をモデル化し、それに対して無線送信をゲート制御するが、コールドチェーン温度での実機ベンチ放電は今後実施すべき測定課題である。ヒータ平均電力 3.0 µW は、オン時にミリワット単位を消費するセンサに対して極めて低いデューティサイクルを意味する。そのデューティ比でセンサ応答が維持されるかどうかも、今後実施すべき測定課題である。

<div id="44-reference-hardware-cold-chain-derating-and-cryptographic-budget-receipts" class="anchor-alias" aria-hidden="true"></div>

### 4.4 参照ハードウェア、コールドチェーン・ディレーティング、および暗号学的予算レシート

タグのアーキテクチャが電気的・機械的に、かつ低温時のコイン電池インピーダンス上昇下でも成立することを検証するため、本研究ではJoule Context Protocol（`JCP`、草稿仕様 `JCR-1`）およびSystem-and-Task-Boundary Input/Output（`SATB-IO`）来歴束（`jcp-satb-cad-spine`）と組み合わせた `openie-cad`（`cad-eda`、`cad-router`、`cad-kernel`、`cad-sim`、`cad-mfg`、`cad-interop`、および `cad-joules`）を通じて、オープン参照パッケージ（`MEI-JCP-Tag-v1`）をプログラム的に生成する。この基板はエクスポートされた製造用パッケージであり、まだベンチ上で物理的に実装・組立されたものではない（`board_metered: false`、`measured_j: null`）。

![MEI-JCP-Tag-v1 2層配線済みPCBレイアウト](/figures/mei/mei-jcp-tag-pcb.svg)

**2層プリント基板（PCB）および3D筐体（`cad-verified`）。** `MEI-JCP-Tag-v1` 基板は、板厚 1.6 mm の2層 FR-4 上で $32.0\text{ mm} \times 24.0\text{ mm}$ の外形寸法を持つ（信号配線幅 `0.18 mm`、スルーホールビア `0.30 mm / 0.56 mm`）。以下の10個の部品が、センシング、インライン電源レール計量、およびハッシュ連鎖レシート保存ループを実現する。

1. `U1`（`STM32WBA52CGU`）：`F.Cu` 面上の超低消費電力マイクロコントローラおよび長距離Bluetooth Low Energy無線ゲート。
2. `U2`（`INA238AIDR`）+ `R_SHUNT`（`100 mΩ`、`0.1%`、`25 ppm/°C`）：ハードウェア警告ピン `JCP_ALERT` を備え、生の `CR2032` 給電ライン（`VBAT_RAW` から `VDD_SYS`）を跨ぐ16ビット `I2C` シャントモニタ。
3. `U3`（`MB85RS256B`）：ブラウンアウト（電圧低下）を跨いでハッシュ連鎖された `JCR-1` レシートリングを保持する 256 キロビット `SPI` 強誘電体メモリ（`FRAM`）。
4. `RT1` + `R_BIAS`（`10 kΩ` 負温度係数 `NTC` サーミスタ分圧回路）、`C1`（`100 nF`）、`C2`（`1 µF`）、`J1`（5ピン Serial Wire Debug およびレシートダンプ用 UART ヘッダ）、ならびに `BT1`（`B.Cu` 面上の `Keystone 3034` `CR2032` ホルダ）。

`cad-router` は全14ネットを32本のスタイナー接続へ分解し、100.0% の配線（総配線長 `280.23 mm` の銅配線セグメント `135` 本、ビア `14` 個）を完了する。`cad-eda` のデザインルールチェック（`DRC`）および認証は **エラー 0 件・警告 0 件（`CERTIFIED`）** で合格し、RS-274X ガーバ、Excellon `.drl`、部品表（`bom.csv`）、部品配置表（`cpl.csv`）とともに `.kicad_pcb` のインポート/エクスポートによる往復検証を通過している。`cad-kernel` において、スナップフィット式通気筐体（主シェル `36.0 mm × 28.0 mm × 7.5 mm`、`Ø4.0 mm` ストラップ取付耳を含むX方向全長 `41.5 mm`、`RT1` 直上の対流スリット、および内部スタンドオフ4本）は、体積 `2,702.12 mm³`（ABS樹脂で `2.837 g`）の閉じた外向き境界表現（`B-Rep`）ソリッドとして評価され、ISO-10303 `STEP`（`174,694 B`）およびバイナリ `STL`（`852` 三角形）へエクスポートされる。

**コールドチェーンにおける `CR2032` 電気化学特性と `10,000` ウェイクアップの `JCP` 2相ゲート（`cad-verified`、`est_j`）。** 較正済み `CR2032` モデル（公称 `3.0 V`、`225 mAh` = `2,430 J`、$R_{\text{int}}(50\%\text{ SOC}, 25\text{ °C}) = 12.0\ \Omega$、Peukert指数 $1.12$）上で `cad-sim::battery` を評価すると、定例の無線バーストに予算制約を課さない場合にコールドチェーン用タグが故障する理由が定量化される。

| 周囲温度 $T$ | 50% SOC における $R_{\text{int}}$（`cad-sim`） | 12 mA 送信時の端子電圧（50% SOC） | 12 mA における 2.00 V までの利用可能エネルギー（`est_j`） | `10,000` ウェイクアップ中の定例ビーコン（`allow / refused`） | 安全上重要な警報（`allow / attempts`） | 検証済み `JCR-1` レシート数 |
|---|---|---|---|---|---|---|
| $+25\text{ °C}$ | $12.00\ \Omega$ | $2.669\text{ V}$（電圧降下 $144.0\text{ mV}$） | $2{,}193.12\text{ J}$（$90.25\%$） | $500 / 0$ | $40 / 40$（$100.0\%$） | $1{,}080$ |
| $+4\text{ °C}$ | $25.72\ \Omega$ | $2.504\text{ V}$（電圧降下 $308.7\text{ mV}$） | $2{,}059.23\text{ J}$（$84.74\%$） | $430 / 70$ | $40 / 40$（$100.0\%$） | $1{,}010$ |
| $-20\text{ °C}$ | $71.78\ \Omega$ | $1.951\text{ V}$（電圧降下 $861.3\text{ mV}$） | $0.00\text{ J}$（無バッファパルス $< 2.00\text{ V}$） | $10 / 490$ | $40 / 40$（$100.0\%$） | $590$ |

$-20\text{ °C}$ では、アレニウス則に従うインピーダンス増大により $R_{\text{int}}$ がほぼ6倍（充電状態 50% で $71.78\ \Omega$）に上昇し、バッファなしの $12\text{ mA}$ 無線バースト時の端子電圧を $1.951\text{ V}$（ブラウンアウト閾値 $2.00\text{ V}$ 未満）まで引き下げる。`jcp_grant::shard` を介してミッション予算枠を減衰付きの定例ビーコン用子枠と隔離された $35\text{ mJ}$ の安全逸脱用子枠とに分割し（各送信前に `jcp_runtime::Runtime::hold_chained` で強制し、送信後に `settle_chained` で精算する）、$-20\text{ °C}$ のディレーティング下で不要不急な定例ビーコン $500$ 件中 $490$ 件を決定的に拒否しつつ、全 $10{,}000$ 回のウェイクアップにわたり安全上重要な温度逸脱警報を **40 件中 40 件（100.0%）** 保全した。すべての実行は Ed25519 `COSE_Sign1` 検証（`jcp_receipt::verify_log`）およびクラッシュ回復台帳再構成（`jcp_receipt::replay_ledger`）に合格している。

![統合されたSATB-IO、openie-cad、およびJCP JCR-1来歴束とレシート基盤](/figures/mei/jcp-satb-cad-spine.svg)

**来歴の交半束（meet-semilattice）とビルドパイプライン計量（`reported_j` 対 `est_j`）。** 32コアLinuxワークステーション上での7段階 `openie-cad` ビルド（実時間 `6.93 s`）にわたり、`jcp-satb-cad-spine` はテストされた `280 × 280 = 78,400` 通りの `(SATB boundary × attribution × mechanism)` ペアに対する単調な交半束（暗黙の来歴昇格やレール網羅昇格 `0` 件）、`SATB` Falsifier 6（事前/事後アイドルベースライン・ドリフトが `> 5.00%` の場合、署名対象の正準決定的CBORである `det-CBOR` コアから `satb_derived_marginal_uj` を除外し `satb_raw_counter_uj` のみを保持する規則）、および `SATB` Step 7（`|sum(phases) - window| <= 1 µJ`、観測残差 `0 µJ`）を強制する。ホストLinuxの `RAPL`（`package-0`）は `380.20 J`（`reported_j`、ベンダ不透明な `HwShunt` `Partial`）を記録し、これと並行して `242.07 J` の解析的 `est_j`（FR-4 + ABSの内包材料推定値 `45.15 J`、表面実装組立バッチ推定値 `14.50 J`、および解析的計算推定値 `182.42 J`）が検証済み `JCR-1` レシート `8` 件（`head = d5b3827b...01b2cd`）に封印される一方、物理タグの `measured_j` は `null` のまま維持される。

<div id="5-data-center-energy-per-answer" class="anchor-alias" aria-hidden="true"></div>

## 5. データセンターにおける回答あたりエネルギー

**手法。** 回答あたりエネルギー（Wh）= 出力トークン数 × GPUあたり電力（kW）÷ GPUあたり毎秒出力トークン数 ÷ 3600。スループットは NVIDIA AI Configurator 0.12.0（実測GPUカーネル、SGLang、NVFP4）による。GPUあたり電力は公開されているチップあたりスループットを公開されているMWあたりスループット（InferenceX）で除して算出したものであり、GB300 は 2.12 kW、B300 は 1.90 kW、B200 は 1.71 kW、Vera Rubin は 3.30 kW、MI355X は 2.09 kW である。ユーザあたりの提供速度は Artificial Analysis の中央値（DeepSeek V4 Pro は 79 トークン/秒、V4 Flash は 125、Qwen3-VL は 48.5）を用いた。

| ワークロード（GB300） | 回答あたりエネルギー | エビデンス |
|---|---|---|
| チャット、DeepSeek V4 Pro（入力 2k トークン、出力 500） | 50 トークン/秒/ユーザで 0.32 Wh；79 で 0.92；159 で 4.57 | 実測カーネルモデル |
| 同上、統合推定値 | 0.20 Wh（10から90パーセンタイル：0.04 から 0.68） | モデルおよび文献参照値 |
| チャット、V4 Flash | 50 トークン/秒/ユーザで 49 mWh；159 で 180 mWh | 実測カーネルモデル |
| エージェント・ターン、V4 Flash（入力 32k、キャッシュ 28k、出力 1k） | 96 トークン/秒/ユーザで 0.16 Wh | 実測カーネルモデル |
| 動画クリップ、720p・8秒（Wan 2.2） | 390 Wh | モデル |

ユーザあたりの速度を上げると各GPUが処理するバッチサイズが小さくなるため、回答あたりエネルギーはユーザあたり速度とともに急激に増大する。ストリーム速度を人間の読書速度に合わせることで、MWあたりの仕事量は GB300 で推定 1.92×（幅 1.19 から 2.93）、Vera Rubin で推定 2.0×（幅 1.2 から 3.4）向上する。大半のチャットをより小規模なモデルへルーティングし、さらに速度整合を組み合わせると、推定 2.3 から 4.4× となる。受容長 2.8 をモデル化した投機的デコーディングは出力トークンあたりエネルギーを約 1.55× 低減させ、その後に速度整合が上乗せする効果は 1.4 から 1.8× に留まる。これらは幅を伴う推定値であり、その幅を最も狭める測定は1つのGPUプールにおける1日分の計量エネルギーである。

<div id="6-grid-following-data-center" class="anchor-alias" aria-hidden="true"></div>

## 6. 系統追従型データセンター

<div id="61-controls-and-their-order" class="anchor-alias" aria-hidden="true"></div>

### 6.1 制御手段とその適用順序

電力系統から削減要請があった場合、遅延可能なワークロードに対して固定された順序で制御が適用される。すなわち、遅延可能ワークロードの一時停止、ユーザあたり速度の引き下げ、小規模モデルへのルーティング、推論労力の引き下げ、蓄電池の放電、そして負荷遮断である。対話型および認証付きワークロードは完了まで実行されるか拒否されるかのいずれかであり、品質劣化は行われない。契約によって不変条件（たとえば `never_lower_precision`、`max_deferral`）が宣言され、負荷遮断はそれらの対象外でのみ用いられる。小規模モデルへのルーティングは遅延可能ワークロードに回答するモデルを切り替えるものであり、品質損失がないとは仮定しない（V4 Flash は GPQA において V4 Pro を約 1.5 ポイント下回る）。

<div id="62-system" class="anchor-alias" aria-hidden="true"></div>

### 6.2 システム

- **系統入力：** オープンソースの openleadr-rs サーバに対して試験された OpenADR 3.1 クライアント（OAuth2、ポーリング、需要報告）。実プロトコル。
- **バックストップ：** 実ブローカおよびスキーマに対して試験された、CloudEvents および JWS ES256 署名を用いる MQTT 上の DSX Flex クライアント。実プロトコル。
- **制御手段：** Dynamo プランナ内のGPU電力予算、処理中リクエスト数の上限設定およびルーティング・推論労力・速度階層の設定を行うゲートウェイ、ジョブ一時停止、Redfish ノードスリープ、蓄電池コンバータ。
- **学習：** 逐次最小二乗法によるプールごとの速度曲線、および電力モデルのバイアス補正（猛暑日に +5 MW を学習）。
- **プラント：** 100 MW GB300 拠点のモデル。プラントモデル。

<div id="63-results" class="anchor-alias" aria-hidden="true"></div>

### 6.3 結果

| シナリオ | 上限超過分数 | 対話型処理割合 | 備考 |
|---|---|---|---|
| A から C：60/70% 削減、事前通知あり・フィードフォワード・通知なし | 0 | 100% | 事前通知は主に蓄電池を節約 |
| D：90/95% 削減、高速サイト（159 トークン/秒/ユーザ） | 0 | 100% | 全知識チャットをルーティング；推論労力低 |
| E：90/95% 削減、ノードスリープなし | 96 | 1% | アイドルGPUのみで 10 MW 上限を超過 |
| L から M：文献参照速度、60/70% および 90/95% 削減 | 0 | 100% / 52.6% | すでに低い速度はそれ以上下げられない |
| N：通知なし、蓄電池なし、10分応答 | 7.5 | 99.8% | 225 秒以内に上限未満へ収束 |
| O：10時間にわたる 60% 削減 | 0 | 100% | デッドライン維持 |
| P：3時間にわたり5分ごとに新上限 | 0 | 98.8% | |
| Q：回復ランプを 2 MW/分に制限 | 0 | 100% | 無制限時の 29 から 47 に対し最大上昇 2.9 MW/分 |
| R：10時間にわたる 90% 削減 | 0 | 13% | ポリシーにより動画デッドラインを優先 |

すべての実行において制御呼び出しの失敗はゼロであり、サーバはすべての OpenADR 報告を受理し、拒否された DSX メッセージは皆無であった。ノードスリープが利用可能な場合、すべてのシナリオで上限超過時間はゼロであった。上限を遵守するコストは可用性として測定され、処理された対話型リクエストの割合はシナリオ M、R、E においてそれぞれ 52.6%、13%、1% に低下する。拒否および遅延された処理は隠蔽されず計数される。

**補題 D（大幅削減時にはスリープが不可欠である）。** アイドル受電電力 $P_{\text{idle}}$ が上限 $P_{\text{cap}}$ を超える場合、ノードの電源を入れたままにするいかなる速度・ルーティング・推論労力制御の組み合わせも上限を満たすことはできない。それらの制御はアイドル電力を超える部分にしか作用しないからである。シナリオ E がその実例であり、約 10 MW の上限に対してアイドル受電電力がそれを上回り、96 分間の超過が生じた。

<div id="64-the-stop-rule" class="anchor-alias" aria-hidden="true"></div>

### 6.4 停止規則

$C(z) = 1$ であり、かつ追加処理の VoI ≤ 0 であるとき、それ以上のエネルギーを投じても宣言された目的関数上は何も得られない。本システムはこの停止を4つの地点で実行する。すなわち、Lookup または Formula が入力を閉じる場合にはモデルを実行しないこと、消費者が人間である場合には人間の読書速度を超えてストリーム配信しないこと、受電上限が拘束するときには MW あたりのサービス損失が最小となる順序で一時停止または負荷遮断を行うこと、そして読取り値の期待変化量が閾値未満であり電池予算が拘束している場合にはヒータパルスを省略することである。

<div id="7-related-work" class="anchor-alias" aria-hidden="true"></div>

## 7. 関連研究

**エネルギーベースモデルと連想記憶モデル。** Hopfield (1982) は連想記憶をエネルギー関数上の降下として定式化した。Krotov and Hopfield (2016) は高次エネルギーによって記憶容量を引き上げた（Dense Associative Memory）。Ramsauer et al. (2020) はソフトマックス注意機構が現代的なHopfield更新であることを示した。Hoover et al. (2023) はトークンエネルギーを最小化する注意層を構築し、Gladstone et al. (2025) は学習されたエネルギーを最小化することで予測を行うトランスフォーマを学習させた。Bodnia and Hanin (2026) はトレース上のエネルギーによって採点される推論モデルを記述している。これらすべてにおいて「エネルギー」とはスカラー目的関数であり、物理的なジュールではない。

**潜在世界モデル。** LeCun (2022) はJoint-Embedding Predictive Architectureを提案した。V-JEPA 2-AC（Assran et al., 2025）は、大規模な動画事前学習と62時間未満のロボット動画を用いて画像目標からロボットアームの計画を立てる。第4節の結合分類器における事前学習不要という性質はその経路にのみ当てはまり、潜在世界モデルは大規模な事前学習に依存する。

**効率的系列モデル。** Mamba（Gu and Dao, 2023）および Mamba-2（Dao and Gu, 2024）は、定数サイズの状態を用いて系列長に対して線形にスケールする。

**エッジ分類器。** Tsetlinマシン（Granmo, 2018）は命題論理節を学習し、全デジタル 65 nm アクセラレータにおいて MNIST 1フレームあたり 8.6 nJ に到達している（Tunheim et al., 2025）。高次元計算（Hyperdimensional computing, Kanerva, 2009）は高次元ランダムベクトル上で演算を行う。

**計算基盤。** Intel の Hala Point は 1,152 個の Loihi 2 プロセッサを搭載し、公称最大電力は 2,600 W である（Intel, 2024）。Chen et al. (2025) は 14 nm アナログ・インメモリチップ上で ALBERT を実行した。Ahmed et al. (2025) はフォトニック・プロセッサ上で ResNet、BERT、および Atari エージェントを実行した。ニューロモルフィックなガスセンシングに関する公開エネルギー数値は確認されなかった。

**エネルギー考慮型サービング。** PEARL、OmniRouter (2025)、およびエネルギー考慮型推論モデル・ルーティング (2026) は、どの言語モデルが回答するかを選択する。NVIDIA Dynamo 1.5 は電力を考慮したスケーリングを追加し、DSX Flex（Emerald AI, 2026）は電力系統に対して拠点の柔軟性を提供する。第3節の取得コストは、いかなるモデルを実行するよりも前に非モデル機構の間で選択を行う点でこれらと異なる。

**価格とエネルギー。** 一定の推論能力に対する金銭価格は急激に低下している（Epoch AI, 2025）。しかし価格の低下は1演算あたりの物理的エネルギーを引き下げるものではなく、物理的エネルギーは Landauer および Horowitz によって下から抑えられている。

<div id="8-limits" class="anchor-alias" aria-hidden="true"></div>

## 8. 限界

- いかなる数値も、物理的に実装されたタグやGPUプールに取り付けた外部電力計から得られたものではない（`board_metered: false`、`measured_j: null`）。タグの定常電力はデータシートとスケジュールモデルによる値であり、命令数はエミュレータ実測であり、`MEI-JCP-Tag-v1` の2層PCB、3D筐体、および `-20 °C / +4 °C / +25 °C` コイン電池インピーダンス曲線はCAD検証済みの製造用エクスポートおよび電気化学シミュレーション（`est_j`）であり、Linux `RAPL` ホストビルドカウンタは厳密に `reported_j` に分離されており、データセンター電力は実プロトコルで駆動されるプラントモデルである。
- 第4.4節では `CR2032` のアレニウス・インピーダンス降下をモデル化し、それに対する `10,000` ウェイクアップの `JCP` 無線拒否をシミュレーションで検証しているが、実装済み `MEI-JCP-Tag-v1` 基板の恒温槽内放電および提示されたヒータ稼働率でのガスセンサ応答は、今後実施すべきベンチ測定として残されている。
- 逐次学習の比較では継続学習手法を用いないMLPを使用しており、公正な比較は仕様化済みであるが未実施である。
- 回答あたりエネルギーの数値は、10から90パーセンタイルの幅を伴う推定値である。
- 節水量や、同一ワークロードを処理する上限なし拠点との同等性についてはいかなる主張も行わない。

<div id="9-conclusion" class="anchor-alias" aria-hidden="true"></div>

## 9. 結論

処理開始前にエネルギーを予算として明示することで、いくつかの設計上の選択は計算問題へと転化する。すなわち、どの機構で入力を取得するか（第3節）、どの頻度でセンサをサンプリングするか（補題 C）、低温下で電池インピーダンスが上昇した際にコールドチェーン用タグがどの無線送信を受容するか（第4.4節）、そして系統上限のもとで拠点がどの制御手段を適用するか（第6節）である。タグ側では、室温スケジュールによりコイン電池1個・9.9 µW で約8年の寿命が得られ、DRCクリア済みの `MEI-JCP-Tag-v1` 参照パッケージ（`32 mm × 24 mm` 2層PCB + 通気口付き `36 mm × 28 mm × 7.5 mm` 筐体 + Ed25519 `JCR-1` レシートリング）は、$-20\text{ °C}$ の電圧降下によって定例ビーコンの拒否を余儀なくされる状況でも、2相 `hold` / `settle` シャーディングが安全上重要な逸脱警報を 100% 保全することをシミュレーションで検証した。拠点側では、固定順序で適用された制御手段により、ノードスリープを備えたすべてのモデル化シナリオにおいて、対話型サービス上の測定されたコストと引き換えに受電電力を上限未満に維持した。次の測定には外部電力計が必要となる。すなわち、恒温槽内での実装済み `MEI-JCP-Tag-v1` 基板シャント測定と、1つのGPUプールにおける1日分のエネルギー測定である。

<div id="91-november-2026-horizon-h56-hypervisor-alif-dk-e7-quorum-and-post-quantum-receipt-spine--d744028---87b3a52---90fa086" class="anchor-alias" aria-hidden="true"></div>

### 9.1 2026年11月の到達点：Horizon `H56` ハイパーバイザ、Alif DK-E7 クォーラム、および耐量子レシート基盤（`@ d744028` / `@ 87b3a52` / `@ 90fa086`）

[The Search for JouleOS](/products/jouleos/)（`joule-os-sota @ d744028`、`hardware-invariance @ 87b3a52`、`joule-os-tristack @ 90fa086`）および [`open-standards`](/standards/) にわたる姉妹システムのマイルストーンは、第4.4節で用いた `JCP` および `JCR-1` レシート基盤を以下のように拡張している。

- **Horizon `H56` `seL4` ハイパーバイザおよびライブ Alif Ensemble DK-E7 クォーラム**：`VirtIO 1.2`（`Split` + `Packed` + `IN_ORDER` + `RING_RESET` + `MultiPort`）上の `26-PD` + `3-VM` `seL4` ハイパーバイザ（Ring-0 のドライバ/JSON/TLS/Ed25519 コード行数 `0` 行）にわたり `netd`、`signer`、および `intentd` を隔離し、**Alif Ensemble DK-E7** の4-CPU複合体、デュアル `Ethos-U55` Vela（`CONV+POOL+ADD`）マイクロNPU、および双方向 `J28 DWMAC` Ethernet にわたる実機ハードウェア・クォーラムと結合している。
- **耐量子暗号ゲート、`55` 個の Lean `4.36.0` 証明、および `JCR-1 v1.2`**：カーネル検査済みの Lean `4.36.0` 定理 `55` 個とともに `FIPS 203 ML-KEM-512`、`ML-DSA-44`、`SLH-DSA-SHA3-128`、および `NIST SP 800-232 Ascon` ゲートを追加し、同時に `open-standards` において `JCP` 条項 `C17`、`C21`、`C25`、および `C36`（永続的修正受諾ストリーム、汚染サブ予算の厳密 `u64` 引落し、それより短い区間を `HwShunt` ではなく `Est` と格付けする `RAPL 10 ms` および `NVML 100 ms` のカウンタ更新周期下限、`S2` WebAssembly 燃料およびマイクロVMエネルギー違反封印、ならびに `DPoP` + `RFC 9396/8693` 権限減衰）、`JCR-1 v1.2` ハイブリッド `ML-DSA + Ed25519` 複合レシート（言語横断判定 `213` 件）、およびEU機械規則 Annex III マークル安全ログを備えた `JouleClaw` 反事実引用裏付けを形式化している（なお、`MEI-JCP-Tag-v1` については物理的な低温恒温槽シャント試験が行われるまで `board_metered: false` および `measured_j: null` のままである）。

<div id="appendix-a-notation" class="anchor-alias" aria-hidden="true"></div>

## 付録 A. 記法

| 記号 | 意味 | 単位 |
|---|---|---|
| $B$ | エネルギーまたは電力予算 | J または W |
| $C(z)$ | 完了述語 | 0 または 1 |
| $q$, $y$ | 入力量および意思決定 | |
| $m$ | 取得機構 | |
| $E_m$ | 機構 $m$ のエネルギー | J |
| $S_q$ | 弾力性 $\partial \ln y / \partial \ln q$ | 無次元 |
| $\lambda$ | 意思決定に懸かっているエネルギー | J |
| $\sigma_m$ | 取得値の標準偏差 | 相対値 |
| $\kappa_q$ | 陳腐化率 | 毎秒の相対分散 |
| $t$ | 値の経過時間 | s |
| $p_m$ | 有効範囲外で使用される確率 | |
| $J(m \mid q)$ | 取得コスト | J |
| $P_{\text{cap}}$, $P_{\text{idle}}$ | 系統上限およびアイドル受電電力 | W |

<div id="references" class="anchor-alias" aria-hidden="true"></div>

## 参考文献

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
