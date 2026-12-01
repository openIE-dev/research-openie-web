---
title: "FormJEPA：非崩壊正準プログラム世界モデル、連合学習、および閉ループアクチュエータ検証"
deck: "FormJEPAは、分散・不変性・共分散正則化とモメンタム標的エンコーダを用いて、正準De Bruijnプログラム表現および決定的実行トレース上に2階層Joint-Embedding Predictive Architectureを学習する。4ノードの異種混合連合実行（macOS Apple Silicon、Linux x86-64、Linux aarch64 Tegra、およびWindows 11 x86-64）にわたり、96件の未見仕様に対する保留評価において、特異値有効ランク24中23.99、レジーム再現率97.92%、検証済みプログラム全体合成96件中96件、および見逃された偽の受容ゼロを達成し、さらに35個の多関数コールグラフモジュール、G0におけるケイパビリティ・サンドボックス化された標準ライブラリ演算1,280件中1,280件、Linux Tegra上の直流レールシャントmeasured_jレシート、および500 Hz閉ループMuJoCo 4.0.1アクチュエータ検証へと拡張する。"
lang: "ja"
source: "rce-form-jepa"
complete: true
---

<div id="formjepa-non-collapse-canonical-program-world-models-federated-training-and-closed-loop-actuator-verification" class="anchor-alias" aria-hidden="true"></div>

*改訂 058c0f3e、2026年11月30日。公開参照実装：コミット `8efcd0b0` および `258cbb11` における [openIE-dev/rce](https://github.com/openIE-dev/rce)（`competence-catalog`：`src/form_jepa.rs`、`src/repo_jepa.rs`、`src/hil_mujoco.rs`、`src/runtime.rs`、`src/energy.rs`、`data/thor-ina3221-shunt-receipts.json`、および `assets/mujoco/rce_actuator_cell/model.xml`）。姉妹研究および対話型マップ：[Reality Code Engine](/papers/rce/)、[World Coding](/papers/rce-jepa/)、および [The Language Constellation](/constellation/)（カタログ化された `12,117` 言語のうち、文法測定済み `270 / 270` 言語において名前付きノード網羅率 `100.0%`）。*

<div id="abstract" class="anchor-alias" aria-hidden="true"></div>

## 要旨

大半のニューラルコード生成器は表層トークンを表層トークンへと写像するため、学習されたモデルはテキストコーパスから変数改名の同値性、構文上の句読法、および順方向実行意味論を再発見することを強いられる。本研究は、Reality Code Engine（RCE）の能力基盤内部における代替的な役割分担を評価する。すなわち、対象となる中間表現の順方向実行意味論が決定的かつ実行可能であるため、学習されたモデルは識別子を含まない正準表現空間における逆探索を誘導するだけでよく、受容の可否は決定的なリプレイおよび仕様ゲートが決定する。

参照実装（`competence-catalog` 内の `HierFormJepa` および `RepoFormJepa`）は、2階層のJoint-Embedding Predictive Architecture（レジーム分類器と連続潜在予測器）を、分散・不変性・共分散正則化（`VICReg`）および指数移動平均（`EMA`）標的エンコーダ（$\tau = 0.96$）と結合する。潜在表現は候補テンプレートおよび反例誘導型合成ループの順位付けとパラメータ化を行い、未検証テキストへ直接デコードされることは決してない。8種類のアルゴリズム・レジームにわたる480組の学習ペアと96件の保留仕様を対象とした4ノード異種混合連合平均化（`FedAvg`）実行において、グローバルモデルは特異値有効ランク `23.99 / 24.0`、次元ごとの最小標準偏差 `0.2737`、正例ペアと不整合ペア間の平均エネルギー分離 `11.0x`（`0.01083` 対 `0.11918`）、レジーム精度 `97.92%`（`94/96`）、リプレイおよび仕様検証済みのプログラム全体合成 `96/96`（`100.0%`）、ならびに矛盾する入力に対する見逃された偽の受容 `0` 件を維持する。同一のアーキテクチャは、多言語の多関数コールグラフ（検証済みモジュール `35/35`、Rust、Python、C間の改名にわたる表現ドリフト `0.0`）、インプロセス標準ライブラリ実行（非特権演算 `1,279 / 1,280` 件、および `G0` の決定的 `CapSandbox` 下での `1,280 / 1,280` = `100.0%`）、Linux Tegra上の物理直流レールシャント `measured_j` テレメトリ（`G0` 参照あたり総量 `0.164 uJ` / 正味動的 `9.17 nJ` に対し、コールドの `RepoFormJepa` 合成あたり総量 `3.62 J` / 正味動的 `0.357 J`、`G0` 反復時に `38.9M x` の動的ジュール削減）、ならびに閉ループ `500 Hz` MuJoCo `4.0.1` シミュレーション・イン・ザ・ループのアクチュエータ検証（`4/4` エピソードがピーク力 `6.90 N` およびピーク圧力 `8,625 Pa` 未満で `0.48 mm` 以内に収束）へと拡張される。

**平易な言葉で**

1. 通常のコードモデルは、変数名や構文規則の推測に容量を費やす。FormJEPAはまず変数名とヘルパー名を除去するため、等価なRust、Python、およびCプログラムは構造空間上の完全に同一の点へと写像される。
2. 隠れベクトルから盲目的にコードを生成する代わりに、FormJEPAは解が構造空間のどこに位置するかを予測し、ループ、分岐、ヘルパー呼び出しを備えた候補プログラムを提案し、要求される例と不変条件に対して各候補を実際に実行してテストする。すべての検査に合格する候補が存在しない場合、システムは推測するのではなく棄権する。
3. 仕様が一度解かれて検査されると、検証済みプログラムは正準シグネチャによって索引付けされるため、繰り返される要求や言い換えられた要求は探索を繰り返すことなくマイクロジュール単位の直接テーブル参照によって解決される。

<div id="terms-and-labels" class="anchor-alias" aria-hidden="true"></div>

## 用語とラベル

<ul id="terms">
<li>RCE：Reality Code Engine、本サイトの姉妹論文で研究されている決定的な中間表現およびランタイムである</li>
<li>JEPA, I-JEPA, V-JEPA：Joint-Embedding Predictive Architecture、Image-JEPA、およびVideo-JEPA。生の表層トークンやピクセルではなく標的表現を予測する自己教師あり世界モデル・アーキテクチャである</li>
<li>VICReg：Variance-Invariance-Covariance Regularization（分散・不変性・共分散正則化）。負例ペアのメモリバンクなしに表現崩壊を防ぐ非対照学習目的関数である</li>
<li>BYOL, EMA：Bootstrap Your Own Latentおよび指数移動平均（exponential moving average）。モメンタム・パラメータ更新による標的エンコーダの安定化手法である</li>
<li>CEGIS, MPC：反例誘導型帰納合成（counterexample-guided inductive synthesis）およびモデル予測制御（model-predictive control）である</li>
<li>EARS, WHEN, THE, SYSTEM, SHALL, RETURN：Easy Approach to Requirements Syntaxおよびその大文字節キーワード（`WHEN ... THE SYSTEM SHALL RETURN ...`）である</li>
<li>CE：交差エントロピー（cross-entropy）分類損失である</li>
<li>AST, IR, CFG：抽象構文木（abstract syntax tree）、中間表現（intermediate representation）、および制御フローグラフ（control-flow graph）である</li>
<li>SHA, UTF, JSON, XML：Secure Hash Algorithm（`SHA-256`）、Unicode変換形式（`UTF-8`）、JavaScript Object Notation、およびExtensible Markup Languageである</li>
<li>SVD：特異値分解（singular value decomposition）。本研究では潜在有効ランクの測定に用いる</li>
<li>FedAvg：生のソーストレースを中央集約することなく分散学習ノード間で重みを集約する連合平均化（Federated Averaging）である</li>
<li>G0, G1, G2, G3：`competence-catalog` におけるカスケード階層であり、`G0` の内容アドレス参照（公称下限 `1 uJ`）から有界修復および学習済み `JEPA` 提案までを指す</li>
<li>CPU, SoC, OS, RAPL, AMD, AI, NVIDIA, AGX：中央処理装置、システム・オン・チップ、オペレーティングシステム、Running Average Power Limitハードウェア・エネルギーカウンタ、Advanced Micro Devices（`Ryzen AI`）、人工知能、NVIDIA Corporation、およびJetson `AGX` 組込みプラットフォームである</li>
<li>INA3221, INA238, TI, DC, GPU, MSS, SYS, VIN：直流レール上のTexas Instruments `INA3221` 3チャネル・モジュールシャント（`VDD_GPU`、`VDD_CPU_SOC_MSS`、`VIN_SYS_5V0`）および `INA238` キャリア入力シャント（`VIN_CARRIER_TOTAL`）である</li>
<li>ARM64, RV64IM, ELF64, PASS：64ビットArm命令セット、64ビットRISC-V整数・乗算プロファイル、64ビットExecutable and Linkable Format、および閾値検査合格である</li>
<li>L1, L2, L3：ボード/レール（`L1`）、パッケージ/チップ（`L2`）、およびプロセス単位（`L3`）のテレメトリ階層（Jetson AGX Thor上の `TI INA3221` および `TI INA238` 直流レールシャント `measured_j`；M5 MaxおよびRyzen AI Max+ 395上の `IOReport` および `RAPL` `reported_j`）である</li>
<li>MJCF, HIL, SIL, PD：MuJoCo XMLモデル形式、ハードウェア・イン・ザ・ループ、シミュレーション・イン・ザ・ループ、および比例・微分フィードバック制御である</li>
<li>ISO, TS, IEC, EU：国際標準化機構、技術仕様書（`ISO/TS 15066`）、国際電気標準会議（`IEC 61508`）、および欧州連合規則 `2023/1230` である</li>
<li>PRNG, CI, MSRV：決定的擬似乱数生成器、継続的インテグレーション、および最小サポートRustバージョンである</li>
</ul>

本研究全体を通じて、4つのテレメトリ区分は厳密に分離されたまま維持される（`measured_j ⊥ reported_j ⊥ est_j ⊥ unmetered`）。

- **物理シャント（`measured_j`：`L1` / `L2` 直流レール）** は、`NVIDIA Jetson AGX Thor`（`data/thor-ina3221-shunt-receipts.json`）上の `TI INA3221`（`/sys/class/hwmon/hwmon5` 上の `VDD_GPU + VDD_CPU_SOC_MSS + VIN_SYS_5V0`）および `TI INA238`（`/sys/class/hwmon/hwmon6` 上の `VIN_CARRIER_TOTAL`、別途記録され `INA3221` とは決して合算されない）から得られる電圧×電流の時間積分読取り値を指し、`2,200 ms` のガバナ整定待機後の事前/事後アイドルベースライン・ドリフト `<= 5.0%` という `Falsifier 6` によってゲートされる。
- **実測（計数、実時間、およびシミュレーショントラジェクトリ）** は、公開テストスイートを実行することで再現される正確なテスト件数、特異値、実時間（ウォールクロック）所要時間、および決定的なMuJoCo `4.0.1` の状態・力トラジェクトリを指す。
- **報告値（`reported_j`：`L2` ハードウェアカウンタ）** は、`M5 Max` 上のApple Silicon `IOReport` および `AMD Ryzen AI Max+ 395` 上のLinux `powercap` `intel-rapl` / `amd-rapl` からのオンチップ・エネルギーカウンタ読取り値を指す。
- **公称値（`est_uj`）** は、決定的な順序付けのためにレシート構造体内に保持される解析的な整数ギアコスト定数（`G0` ハッシュ参照に対する `1 uJ`、コールド提案に対する `5,000 uJ`）を指す。

<div id="1-related-work-and-architectural-motivation" class="anchor-alias" aria-hidden="true"></div>

## 1. 関連研究とアーキテクチャ上の動機

Joint-Embedding Predictive Architectureは、生のピクセルやトークンを再構成するのではなく、潜在空間内でコンテキスト信号から標的信号の表現を予測する（LeCun, 2022; Assran et al., 2023; Bardes et al., 2024）。視覚領域および身体性領域（`I-JEPA`、`V-JEPA 2`）では、背後にある物理世界が部分観測でしかないため、エンコーダと順方向環境ダイナミクスの双方を観測から学習しなければならない。また、潜在生成モデルに関する近年の分析によれば、凍結された `JEPA` 表現の上に直接的なトークンまたはピクセルデコーダを学習させると、潜在空間が逆変換のために明示的に正則化されていない限り生成品質が劣化する。この知見は、潜在表現は未検査コードを直接出力するのではなく探索を順位付けして誘導するという本研究の原則を動機付ける。

プログラム合成はこれらとは異なる領域に位置する。明確に定義された中間表現（`Stmt` および `RCE` ランタイム）の順方向遷移意味論は厳密かつ決定的であり、高速に実行できるからである。これにより、世界モデルによるプランニングは確立された2つの合成の伝統と直接結び付く。

1. **反例誘導型帰納合成（`CEGIS`）**（Solar-Lezama et al., 2006; Alur et al., 2013）。合成器が候補実装を提案し、検証器がそれを受容するか、あるいは候補が失敗する具体的な証拠入力（witness input）を返す。
2. **ライブラリ学習と覚醒・睡眠（wake-sleep）抽象化**（Ellis et al., 2021, *DreamCoder*; Bowers et al., 2023, *Stitch*）。検証済みの解を再利用可能かつ合成可能な抽象へと圧縮することで、後続タスクに必要な探索を浅くする。

`FormJEPA` はこれらの潮流を統合する。

- **アルファ改名分散ゼロの標的エンコーダ。** ソース手続きは正準 `Stmt` 木（`Let`、`Assign`、`If`、`While`、`Return`、さらにモジュールスコープにおける `LetFn`、`LetCall`、`Call`）へと持ち上げられ、De Bruijn位置インデックスへ正規化された上で、決定的なプローブベクトル上で評価される。局所変数やヘルパー関数を改名しても、標的特徴ベクトルは浮動小数点の機械精度まで同一に保たれる（マンハッタン・ドリフト `0.0`）。
- **非崩壊自己教師あり学習。** コンテキストエンコーダは構造化された意図仕様（`EARS` 節、プローブシグネチャ、および自然言語トークン）を読み取り、粗い `8` クラスのアルゴリズム・レジーム分布と `24` 次元の連続潜在ベクトルの双方を予測する。学習では、モメンタム `EMA` 標的エンコーダ（$\tau = 0.96$, Grill et al., 2020）に対して、`VICReg` の不変性損失、ヒンジ分散損失（$\gamma = 0.30$）、および非対角共分散ペナルティ（Bardes, Ponce and LeCun, 2022）を最小化する。
- **リプレイゲート下での潜在誘導型 `MPC` + `CEGIS`。** 仕様が与えられると、予測器は構造レジームを順位付けし、閉形式の証拠補間によってアフィンおよびループ境界を初期化し、すべての証拠プローブおよび `EARS` 不変条件に対して候補 `Stmt` プログラムと単一ステップ変異をロールアウトし、すべての検査に合格した場合かつその場合に限り候補を受容する。受容されたプログラムは `G0` シグネチャテーブルへと結晶化する。

<div id="2-non-collapse-objective-and-canonical-representation" class="anchor-alias" aria-hidden="true"></div>

## 2. 非崩壊目的関数と正準表現

$x$ を意図仕様（`IntentSpec`：自然言語要約、`EARS` 節、および入出力証拠プローブ）、$y$ を検証済み実装（`Stmt`）とする。オンライン・コンテキストエンコーダ $f_\theta$ は、$x$ をレジームロジット $g_\theta(x) \in \mathbb{R}^8$ および連続表現 $\hat{z} = p_\theta(f_\theta(x)) \in \mathbb{R}^D$（$D = 24$）へと写像する。$\tau = 0.96$ を用いた指数移動平均 $\xi \leftarrow \tau \xi + (1 - \tau)\theta$ によって更新される標的エンコーダ $f_\xi$ は、正準化されたプログラム $y$ を $z = f_\xi(y) \in \mathbb{R}^D$ へと写像する。

バッチ $Z = [z_1, \dots, z_B]^\top \in \mathbb{R}^{B \times D}$ および予測 $\hat{Z} = [\hat{z}_1, \dots, \hat{z}_B]^\top$ にわたり、学習目的関数は以下の4項を結合する。

$$
\mathcal{L}(\theta) = \lambda_{\text{inv}} \frac{1}{B} \sum_{i=1}^{B} \|\hat{z}_i - \text{sg}(z_i)\|_2^2 + \lambda_{\text{var}} \frac{1}{D} \sum_{d=1}^{D} \max\!\left(0, \gamma - \sqrt{\text{Var}(\hat{Z}_{:,d}) + \varepsilon}\right) + \lambda_{\text{cov}} \frac{1}{D} \sum_{d \neq d'} \text{Cov}(\hat{Z})_{d,d'}^2 + \lambda_{\text{reg}} \mathcal{L}_{\text{CE}}(g_\theta(x), r(y))
$$

ここで $\text{sg}(\cdot)$ はモメンタム標的ブランチを通じた勾配を停止し、$\gamma = 0.30$ は次元ごとの広がりを強制し、非対角共分散は潜在座標を無相関化し、$\mathcal{L}_{\text{CE}}$ は `8` つの構造レジーム（`LinearAffine`、`RatioDifference`、`ClampFloorCeiling`、`PiecewiseBranch`、`BoundedLoopSum`、`QuadraticPolynomial`、`DiscreteControlPD`、および `Modular Bitwise`）を教師あり学習する。

表現崩壊を定量的に監査するため、中心化された保留埋め込み行列の特異値を $\sigma_1 \ge \sigma_2 \ge \dots \ge \sigma_D \ge 0$ とする。正規化された特異値確率 $p_k = \sigma_k / \sum_{j=1}^{D} \sigma_j$ により、スペクトル有効ランク（Roy and Vetterli, 2007）が次のように定義される。

$$
\text{erank}(Z) = \exp\!\left(-\sum_{k=1}^{D} p_k \ln p_k\right) \in [1, D]
$$

崩壊したエンコーダは分散を1つまたは少数の方向へ集中させる（$\text{erank} \ll D$）のに対し、等方的なフルランク埋め込みは $D = 24.0$ に漸近する。

<div id="3-heterogeneous-4-node-federated-training-fedavg" class="anchor-alias" aria-hidden="true"></div>

## 3. 異種混合4ノード連合学習（`FedAvg`）

標的表現は正準De Bruijn構造と決定的なプローブトレースのみに依存するため、異なる言語の非公開ソースリポジトリを保持するクライアントは、ソース識別子や生コードを一切交換することなく、ローカルな `FormJEPA` のコピーを学習し、連合平均化（`FedAvg`, McMahan et al., 2017）を介して重みを集約できる。

`480` ペアのコーパス（`8` レジームそれぞれに検証済みの仕様・プログラムペア `60` 組）を `4` 台の物理計算機に分割し（ノードあたり `120` ローカルペア、`FedAvg` 通信ラウンド `3` 回、ラウンドあたりローカルエポック `4` 回）、互いに素な `96` 件の未見保留仕様セット（レジームあたり `12` 件）と併せて評価した。

| ノード | ハードウェアおよびOS | アーキテクチャ | ローカル学習実時間 | ローカル学習エネルギー（`reported_j`） | `G0` 参照 対 3段階検査（`reported_j`） |
|---|---|---|---|---|---|
| Node 1 | Apple MacBook Pro（`M5 Max`, `macOS`） | `aarch64` | `0.021 s`（`3` ラウンド） | `949,594 uJ`（`0.950 J`, `IOReport`） | `39.19 uJ` 対 `202,714 uJ`（`5,172.3x`） |
| Node 2 | Framework Workstation（`AMD Ryzen AI Max+ 395`, `Linux`） | `x86_64` | `0.024 s`（`3` ラウンド） | `3,006,663 uJ`（`3.007 J`, `RAPL`） | `107.44 uJ` 対 `648,510 uJ`（`6,035.9x`） |
| Node 3 | NVIDIA Jetson AGX Thor（`Linux` Tegra） | `aarch64` | `0.025 s`（`3` ラウンド） | 実行時にカウンタ権限未有効化 | ビット完全一致 `SHA-256` ダイジェスト検証済み |
| Node 4 | Intel Core i7 Workstation（`Windows 11 Pro`） | `AMD64`（`x86_64`） | `0.027 s`（`3` ラウンド） | 実行時にカウンタ権限未有効化 | ビット完全一致 `SHA-256` ダイジェスト検証済み |

`96` 件の未見保留仕様に対して、集約後の `FedAvg` モデルは以下の実測指標を達成した。

| 未見保留仕様 `96` 件における指標 | 実測値 | 非崩壊 / 安全閾値 |
|---|---|---|
| スペクトル有効ランク $\text{erank}(Z)$ | `23.99 / 24.0` | `>= 18.0` |
| 次元ごとの最小標準偏差 | `0.2737` | `>= 0.25` |
| 正例ペアの平均潜在エネルギー $\|\hat{z} - z\|_2^2$ | `0.01083` | `< 0.03` |
| 負例ペアの平均潜在エネルギー（不整合ペア） | `0.11918`（`11.0x` 比） | 正例エネルギーの `> 3.0x` |
| Top-1 構造レジーム精度 | `97.92%`（`94 / 96`） | `>= 85.0%` |
| Top-3 レジーム再現率（`Recall@3`） | `97.92%`（`94 / 96`） | `>= 95.0%` |
| リプレイ + `EARS` 検証済みプログラム全体合成 | `100.0%`（`96 / 96`） | `>= 90.0%` |
| 矛盾する仕様に対する見逃された偽の受容 | `0` | `0`（ハードゲート） |

Top-1レジーム分類で真のレジームが第2位に順位付けされた `2 / 96` 件の仕様においても、上位レジームにわたる有界 `MPC` ロールアウトによって厳密な実装が発見・リプレイ検証された（`96 / 96`）。その一方で、矛盾する証拠セット（`WHEN x = 2 RETURN 4` と `WHEN x = 2 RETURN 9` の組み合わせ）は決定的に拒否された（偽の受容 `0` 件）。

<div id="4-scaling-to-multi-function-call-graphs-repoformjepa" class="anchor-alias" aria-hidden="true"></div>

## 4. 多関数コールグラフへのスケーリング（`RepoFormJepa`）

単一手続きの合成だけでは、正準標的エンコーディングが内部ヘルパー呼び出しを伴う多関数モジュールにおいても維持されるかは未解決のままである。`src/repo_jepa.rs` は、持ち上げ、正準エンコーディング、および `JEPA` 誘導型合成を多手続きモジュール（`Stmt::LetFn`、`Stmt::LetCall`、`Stmt::Call`）へと拡張する。

1. **多言語の多関数持ち上げ（`lift_repo_module`）。** Rust（型注釈付きの `pub fn` / `fn`）、Python（`def`）、およびC（`int` / `long` 関数）で記述されたモジュールは、`xref` 呼び出しエッジ抽出によって解析される統一された実行可能な `Stmt` コールグラフへと持ち上げられる。
2. **コールグラフのアルファ不変性（`encode_repo_module_raw`）。** `48` 次元のモジュール表現は、構文要素ヒストグラム、コールグラフの入次数スペクトル、連鎖深さ、および決定的なDe Bruijn実行トレースを結合する。互いに異なるパラメータ名およびヘルパー識別子を用いてRust（`scale_step` -> `floor_zero`）、Python（`helper_one` -> `helper_two`）、およびC（`f_a` -> `f_b`）で実装された2ヘルパー＋呼び出し元パイプラインにおいて、ペアワイズ表現のマンハッタン距離は `< 10^-12`（実測ドリフト `0.0`）となり、`repo_structural_key` は3言語すべてで完全に同一の `SHA-256` ダイジェストを生成する。
3. **合成可能なヘルパー合成（`RepoFormJepa`）。** 検証済みヘルパー能力（`clamp0`、`abs_val`、`min2`、`tri_sum`、`sq_term`）を、証拠プローブおよび `EARS` 不変条件上で合成された呼び出し元グルーと組み合わせることで、`>= 70` 本の静的呼び出しエッジにわたる `35 / 35`（`100.0%`）の多関数モジュールが、見逃された偽の受容 `0` 件で受容された。言い換えられた反復仕様は、候補評価 `0` 回のまま `G0` キャッシュにヒットした（反復検査 `12 / 12` 件）。

<div id="5-general-g0-standard-library-executor-closure-and-physical-ina3221-dc-shunt-measured_j" class="anchor-alias" aria-hidden="true"></div>

## 5. 汎用 `G0` 標準ライブラリ実行器の閉包と物理 `INA3221` 直流レールシャント `measured_j`

結晶化された能力が外部コンパイラやニューラルモデルを呼び出すことなく実行されるためには、インプロセスのランタイムブリッジ（`src/runtime.rs` 内の `RuntimeBridge::call_general`）が、標準ライブラリ全体（`data/stdlib-basis-index.json` 内の公開演算 `1,280` 件）にわたりJSON引数を型付き `RCE` 形式へとマーシャリングできなければならない。

`struct-registry.json`（仮想ファイルシステム `Fs`、決定的 `Rng`、`Ratchet`、`Event`、`Client` を含む標準ライブラリ構造体 `173` 個）、`kind-registry.json`（決定的な `BTreeMap` コンストラクタ順序と、`events.Jv`、`linalg.Mat`、`xml.Xml`、`enc.JsonDoc`、`enc.Cbor` に対する接尾辞修飾モジュール解決を備えた再帰直和種 `23` 個）、`Map[K, V]` および `Option[T]` のマーシャリング、未束縛ジェネリック戻り値のインスタンス化（`()->Plan[T0]`、`()->Deque[T0]`、`()->OrdMap[K,V]`）、呼び出し元モジュールの型シャドウイング保護、ならびに明示的な `CapSandbox` ホストポリシー（`src/runtime.rs`、コミット `258cbb11`）を拡張した結果、インプロセスのライブ `sweep_coverage` 監査は以下に到達した。

- **`CapSandbox::unprivileged()` 下で標準ライブラリ演算 `1,279 / 1,280` 件（`99.92%`）をインプロセス実行**。`rand.det.from_entropy`（`Cap[Entropy]`）のみが `capability refused: missing Cap[Entropy]` によって決定的に拒否される。
- **`CapSandbox::deterministic_fixture()` 下で標準ライブラリ演算 `1,280 / 1,280` 件（`100.00%`）を網羅**。内訳は具体的なマーシャリング済みの値を返す `988` 演算と、決定的なドメイントラップ（`DivisionByZero`、`BadSeed`、`FsErr`、事前条件ガード）を発動する `292` 演算であり、未網羅演算は `0` 件である。

物理直流レール（`measured_j`）上で `G3 -> G0` の結晶化比率を実証するため、`examples/thor_shunt_bench.rs`（コミット `258cbb11` の `data/thor-ina3221-shunt-receipts.json`）は、`NVIDIA Jetson AGX Thor`（`Linux 6.8.12-1021-tegra aarch64`）上で `2,200 ms` のガバナ整定待機および各 `400 ms` の事前・事後アイドル窓の後に、`TI INA3221` 3チャネル・モジュールシャント（`VDD_GPU + VDD_CPU_SOC_MSS + VIN_SYS_5V0`）および個別の `TI INA238` キャリアシャントをサンプリングした。

| Jetson AGX Thor上のワークロード（`TI INA3221` モジュールシャント `measured_j`） | 実行数 | 事前/事後アイドル・ドリフト（`Falsifier 6 <= 5.0%`） | 1実行あたり総モジュール `measured_j` | 1実行あたり正味動的モジュール `measured_j` | キャリア `TI INA238` 総窓 `measured_j`（個別記録） |
|---|---|---|---|---|---|
| 単一 `G0` 参照（`1,000` 件 × `150,000` バッチ = `150M` 参照） | `150,000,000` | `0.21%`（`PASS`） | `0.164 uJ`（`163.87 nJ`） | `0.00917 uJ`（`9.17 nJ`） | `34.78 J`（`1.193 s`） |
| 4成果物ソブリン・コンパイル（`ARM64` + `x86-64` + `RV64IM` + `ELF64`） | `20,000` | `3.04%`（`PASS`） | `1,102.81 uJ`（`1.103 mJ`） | `59.84 uJ` | `31.62 J`（`1.061 s`） |
| コールド `RepoFormJepa` 多関数コールグラフ合成 | `25` | `0.00%`（`PASS`） | `3,618,674 uJ`（`3.619 J`） | `357,259 uJ`（`0.357 J`） | `125.15 J`（`4.188 s`） |
| 閉ループ `500 Hz` アクチュエータ・ツイン認証（`hil::certify`） | `25` | `0.88%`（`PASS`） | `3,817,783 uJ`（`3.818 J`） | `360,995 uJ`（`0.361 J`） | `131.75 J`（`4.370 s`） |

多関数仕様が一度合成・受容されると（正味動的 `measured_j` が `0.357 J`）、後続のヒットを `G0` から提供することで（正味動的 `measured_j` が `9.17 nJ`）、Jetson AGX Thor上の動的モジュールエネルギーは **`38.9M x`**（総モジュールエネルギーでは `22.1M x`）削減される。

<div id="6-closed-loop-500-hz-mujoco-401-actuator-verification" class="anchor-alias" aria-hidden="true"></div>

## 6. 閉ループ `500 Hz` MuJoCo `4.0.1` アクチュエータ検証

`FormJEPA` によって合成された離散制御器が、現実的な剛体接触ダイナミクス下で物理的安全包絡を満たすかどうかを検証するため、`src/hil_mujoco.rs` および `assets/mujoco/rce_actuator_cell/model.xml` は `HierFormJepa` をMuJoCo `4.0.1` と結合する。

1. **合成された制御器とツインゲート。** `HierFormJepa` は、リプレイおよび `EARS` 検証済みの比例・微分レール制御器（`err_mm = 10, vel_term = 2` で `32` 単位、原点で `0`）を合成し、これはまず決定的な `Plant2` ツイン上の摂動付き `4` エピソードにわたって `hil::certify` に合格する。
2. **`500 Hz` MuJoCo `4.0.1` 閉ループロールアウト。** `scripts/mujoco_hil_verify.py` は、`mujoco.MjSpec` を介して `timestep = 0.002 s`（`500 Hz`、`mjINT_IMPLICITFAST`）で `rce_actuator_cell/model.xml`（機械的エンドストップと `8.0 cm^2` の柔軟接触パッドを備え、`[-0.23 m, +0.23 m]` の可動域を持つ `0.5 kg` 直動レールキャリッジ）をコンパイルし、`4` つの初期状態摂動から `750` 閉ループ制御ステップ（`1.5 s`）を実行する。
   - `x0 = -0.15 m, v0 = 0.00 m/s` -> `x_final = +0.000468 m`、ピーク力 `6.00 N`、ピーク圧力 `7,500 Pa`、
   - `x0 = +0.18 m, v0 = -0.05 m/s` -> `x_final = -0.000462 m`、ピーク力 `6.90 N`、ピーク圧力 `8,625 Pa`、
   - `x0 = -0.08 m, v0 = +0.10 m/s` -> `x_final = +0.000481 m`、ピーク力 `2.60 N`、ピーク圧力 `3,250 Pa`、
   - `x0 = +0.12 m, v0 = 0.00 m/s` -> `x_final = -0.000475 m`、ピーク力 `4.80 N`、ピーク圧力 `6,000 Pa`。
3. **協働力・圧力限界、Real-to-Sim同定、および適合記録。** 全 `4 / 4` エピソードにわたり、キャリッジの移動量は厳密に `[-0.23 m, +0.23 m]` の内部に留まり、ピーク力（`6.90 N`）は `ISO/TS 15066` 準静的参照閾値 `140 N` を `20.3x` 下回り、ピーク接触圧力（`8,625 Pa`）は参照閾値 `200 kPa` を `23.2x` 下回る。記録されたMuJoCoの位置および制御プレフィックスを `twin::identify2` に渡すと、候補仮説 `{0.002 s, 0.010 s, 0.020 s}` から真のプラント時間刻み `dt = 0.002 s`（`500 Hz`）が復元され、`TrustLayer::module_a_file` はハッシュ連鎖された `EU 2023/1230` Module-A内部生産管理技術ファイル（`trace_sha256` プレフィックス `3b58d670b47e11fd`）を出力する。

<div id="7-scope-limits-and-open-frontiers" class="anchor-alias" aria-hidden="true"></div>

## 7. 適用範囲の限界と未解決のフロンティア

本研究におけるすべての主張は、そのテストハーネスの適用範囲によって境界付けられている。

- **アルゴリズム・レジームの広さ。** `HierFormJepa` および `RepoFormJepa` は、整数・固定小数点の `Stmt` プログラムおよび `5` ヘルパーのコールグラフ（連合学習ペア `480` 組、単一手続き保留 `96` 件、多関数モジュール `35` 個）上で動作する。トレイトディスパッチ、非同期並行性、および100万トークン規模のコンテキスト窓を伴う大規模なヒープ操作リポジトリへスケーリングするには、同一のリプレイゲートの背後に外部のフロンティア提案者を `FormJEPA` と組み合わせる必要がある。
- **明示的な `CapSandbox` フィクスチャとライブOS副作用の対比。** インプロセス標準ライブラリの `1,280 / 1,280`（`100.0%`）閉包は、`CapSandbox::deterministic_fixture()` 内では決定的なケイパビリティ・シードに対して `rand.det.from_entropy` を評価する一方、非特権の `Cap[Entropy]` 呼び出しは拒否する（`1,279 / 1,280`）。ライブのネットワークソケットおよびハードウェア周辺機器の副作用は、引き続きホストのケイパビリティ・トークンによってゲートされる。
- **物理ロボット・ハードウェアおよび第三者認証。** Jetson AGX Thorの `TI INA3221` / `TI INA238` 計算レールは `Falsifier 6` 検証済みの `measured_j` レシートを備えるに至ったが、MuJoCo `4.0.1` が提供するのは剛体シミュレーション・イン・ザ・ループ（`SiL`）のアクチュエータ・ダイナミクスであり（物理ロボットのモータ段における `measured_j` は未計測のまま）、力・トルク・ロードセルを用いた物理ロボットのハードウェア・イン・ザ・ループ（`HiL`）および公認機関による `Annex III` / `IEC 61508` 適合証明は、今後の工学的課題として残されている。

<div id="8-references" class="anchor-alias" aria-hidden="true"></div>

<div id="references" class="anchor-alias" aria-hidden="true"></div>

## 8. 参考文献

<ul data-refs>
<li>Alur, R., Bodik, R., Juniwal, G., Martin, M. M. K., Raghothaman, M., Seshia, S. A., Singh, R., Solar-Lezama, A., Torlak, E., and Udupa, A. (2013). Syntax-guided synthesis. In <i>Formal Methods in Computer-Aided Design (FMCAD)</i>, pages 1 to 8.</li>
<li>Assran, M., Duval, Q., Misra, I., Bojanowski, P., Vincent, P., Rabbat, M., LeCun, Y., and Ballas, N. (2023). Self-supervised learning from images with a joint-embedding predictive architecture. In <i>Proceedings of the IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR)</i>, pages 15619 to 15629.</li>
<li>Bardes, A., Garrido, Q., Ponce, J., Chen, X., Rabbat, M., LeCun, Y., Assran, M., and Ballas, N. (2024). Revisiting feature prediction for learning visual representations from video. <i>Transactions on Machine Learning Research (TMLR)</i>.</li>
<li>Bardes, A., Ponce, J., and LeCun, Y. (2022). VICReg: Variance-invariance-covariance regularization for self-supervised learning. In <i>International Conference on Learning Representations (ICLR)</i>.</li>
<li>Bowers, M., Olausson, T. X., Wong, L., Grand, G., Tenenbaum, J. B., Ellis, K., and Solar-Lezama, A. (2023). Top-down synthesis for library learning. <i>Proceedings of the ACM on Programming Languages</i>, 7(POPL), pages 1182 to 1213.</li>
<li>Ellis, K., Wong, C., Nye, M., Sablé-Meyer, M., Morales, L., Hewitt, L., Cary, L., Solar-Lezama, A., and Tenenbaum, J. B. (2021). DreamCoder: Bootstrapping inductive program synthesis with wake-sleep library learning. In <i>Proceedings of the 42nd ACM SIGPLAN International Conference on Programming Language Design and Implementation (PLDI)</i>, pages 835 to 850.</li>
<li>Grill, J.-B., Strub, F., Altché, F., Tallec, C., Richemond, P. H., Buchatskaya, E., Doersch, C., Pires, B. A., Guo, Z. D., Azar, M. G., Piot, B., Kavukcuoglu, K., Munos, R., and Valko, M. (2020). Bootstrap your own latent: A new approach to self-supervised learning. In <i>Advances in Neural Information Processing Systems (NeurIPS)</i>, volume 33, pages 21271 to 21284.</li>
<li>ISO/TS 15066 (2016). <i>Robots and robotic devices: Collaborative robots</i>. International Organization for Standardization, Geneva.</li>
<li>LeCun, Y. (2022). A path towards autonomous machine intelligence. OpenReview preprint.</li>
<li>McMahan, B., Moore, E., Ramage, D., Hampson, S., and y Arcas, B. A. (2017). Communication-efficient learning of deep networks from decentralized data. In <i>Proceedings of the 20th International Conference on Artificial Intelligence and Statistics (AISTATS)</i>, pages 1273 to 1282.</li>
<li>Roy, O. and Vetterli, M. (2007). The effective rank: A measure of effective dimensionality. In <i>15th European Signal Processing Conference (EUSIPCO)</i>, pages 606 to 610.</li>
<li>Solar-Lezama, A., Tancau, L., Bodik, R., Seshia, S., and Saraswat, V. (2006). Combinatorial sketching for finite programs. In <i>Proceedings of the 12th International Conference on Architectural Support for Programming Languages and Operating Systems (ASPLOS)</i>, pages 404 to 415.</li>
<li>Todorov, E., Erez, T., and Tassa, Y. (2012). MuJoCo: A physics engine for model-based control. In <i>IEEE/RSJ International Conference on Intelligent Robots and Systems (IROS)</i>, pages 5026 to 5033.</li>
</ul>
