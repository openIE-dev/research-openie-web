---
title: "ソフトウェア開発および保守のコンピュータ自動化パイプライン"
deck: "人間向けのトークンループ・インターフェース（「AIコーディング」）にちなんでソフトウェア自動化を名付けることがなぜカテゴリー錯誤を犯すのかを解明する。完全に既知の命令セットアーキテクチャ（ISA）上でのケプラー的関数形式とティコ・ブラーエ流のコーパス観測表を対比し、64要素のUniversal Coding Basis（UCB）、サブミリ秒のLuxデザインゲート、無人ソフトウェア・ファクトリ、および残余計算ファブリック利用を統合する。"
lang: "ja"
source: "software-automation-pipelines"
complete: true
---

<div id="pipelines-for-computer-automation-of-software-development-and-maintenance" class="anchor-alias" aria-hidden="true"></div>

*{{revision}}。対話型ブリッジ：[/automation-pipelines/](/automation-pipelines/)。姉妹研究：[Universal Coding Basis（`UCB v2.0.0 @ 26f9f2a`）](/papers/universal-coding-basis/) · [理想言語の導出（`Study #35`、`candidate L*_φ`）](/papers/ideal-language-derivation/) · [『三体ソリューション』](/papers/three-body-solution/) · [Residual Fabric Utilization](/papers/residual-fabric-utilization/) · [数式的習熟とコード＋シミュレーション・ドリーミング（`Study #33`）](/papers/formulaic-mastery-dreaming/) · [The Language Constellation](/constellation/) · [ガイド付きラボ #23](/tutorials/?lab=lab-23-ucb-v2-0-threebody-arrive-lstar) · [再現キット #25](/replication/#ucb-v2-0-threebody-arrive-lstar) · [Commons Scholar `v93`（`/threebody`）](https://scholar.askdavidc.ai/threebody)。データおよびコード：[research.openie.dev/data/](/data/)。*

<div id="abstract" class="anchor-alias" aria-hidden="true"></div>

## 要旨

現代の言説は自動化されたソフトウェア工学を「AIコーディング」と呼び、工学上の*目標*（ソフトウェア構築および複数年にわたるソフトウェア保守の自動化）ではなく、人間向けの対話*インターフェース*（自己回帰的なトークン生成ループ）にちなんでこの分野を名付けている。この枠組みは根本的なカテゴリー錯誤を犯している。内部の命令アーキテクチャが完全には特定されていない未知の基質である人間の自然言語や生物学的な脳とは異なり、あらゆるプログラミング言語は**完全に既知で低エントロピーな、人間が設計した命令セットアーキテクチャ（`ISA`：`x86`、`Arm`、`RISC-V`、およびそれらの列挙された動作モード）**の上へとロワリング（lowering）される。表層言語とは同じ既知の部屋へと通じる偶発的・歴史的な扉に過ぎない。ソフトウェア・システムの寿命にわたる `2` 回目から $n$ 回目までの変更を、コーパスの共起頻度から `for` ループや状態遷移の意味論を毎回再導出する統計的トークン・サンプラに通すことは、ヨハネス・ケプラーの関数的な楕円軌道と、ティコ・ブラーエのより高密度な観測表とを取り違えることである。ひとたび正準的な関数形式（`P = (S, E, \delta, D, \lambda)`）が存在すれば、追加のコーパス・クローンはパラメータを微調整するにとどまり、解決済みの作業はハードウェア参照（ルックアップ）の下限コストで実行される。これにより、高次の生成探索（`FormJEPA` およびフロンティア提案者）は、真に未解決な非言語的フロンティア、すなわち**物理的な計算ファブリックがいかに利用されるか**（スケジューリング、並列化、共有メモリ並行処理ハザード、キャッシュ・コヒーレンス、クロック/時間ドメイン間相互作用、および新規アルゴリズム/データフロー・アーキテクチャ；[`/papers/residual-fabric-utilization/`](/papers/residual-fabric-utilization/) にて体系化）において初めてそのジュールコストに見合う働きをすることになる。

外部文献の実証的測定値と、自己検証済みのOpen Interface Engineering参照実装（コミット `258cbb11` の `openIE-dev/rce`、[`/papers/universal-coding-basis/`](/papers/universal-coding-basis/) および [`/papers/ideal-language-derivation/`](/papers/ideal-language-derivation/)（`candidate L*_φ`）における **`26f9f2a`（`24` 個の `#![no_std]` `#![forbid(unsafe_code)]` クレート、`SemanticGenerator` 残差 `0` 件の実測 `350` 文法、および `24 / 24` オープン標準閉包：`ucb-hourglass v1.0.0`、`ucb-cospan v1.1.0 @ a443296`、`ucb-fabric v1.2.0 @ 478b769`、`ucb-standards v1.3.0 @ c8c3f22`、`ucb-substrate v1.4.0 @ ab428fa`、`ucb-silicon v1.5.0 @ 1531882`、`ucb-quantum v1.6.0 @ 09e0b85`、`ucb-dreaming v1.7.0 @ d1e96a2`、`v1.8.0 @ 37af56b`、`ucb-arrive v1.9.0 @ ee516a5` `BondWord(u32)`、ならびに `/data/threebody-v2-0-conformance.json` および `/data/landauer-v3-40.jsonl` Fleming-Wallace `selected23` を備えた `ucb-threebody v2.0.0 @ 26f9f2a`）の `openIE-dev/universal-coding-basis` `UCB` / `N64 v2.0.0`**、**`cleanroom/spec v1`**、`Lux` `lux-gate`、**`JouleDB v0.40.0`（`@ 0ecbd2c`）**、**`Commons Scholar v93`（`v0.67.0 @ 3ac6b9b`、`78` 個のModel Context Protocol（`MCP`）ツール、[`/threebody`](https://scholar.askdavidc.ai/threebody)）**、**`MathGround v82.0.0`（`@ 741afa4`、ヒューマンマシン・インタフェース（`HMI`）`10.6`、`512` 個の `MCP` ツール、`1,032` ピラー、`356` ウェーブ、`81` ゲート、`570` 個の6カーネル `Lean 4.36.0` 証明）**、**`Wateringhole v0.91.0`（`@ 320bea83`、`221` ツール / `204` 個の `MCP` ツール / `102` アプリ）**、**`Pattern-Lang` Wave 9（1バイトあたり `1.8377` ビット）**、および `openIE-dev/openie-research-experiments` のKit `#1` から `#25` [51, 52]）を統合し、本稿は主流の自己回帰パイプラインにおける鮮明な飽和の非対称性を記録する。フロンティアのトークンループは、人間が箇所を特定したプロンプト付きの課題ベンチマークでは `70%` 台後半から `90%` 台後半の解決率に迫る一方で、プロンプトなしのリポジトリ全体にわたる潜在欠陥スイープでは約 `4.7%` しか回収できず、チャット1ターンの `1,000` 倍から `1,200` 倍のトークン量を消費し、セッション通信量の約 `85%` を静的なリポジトリ・コンテキストの再読込みに費やしている。ソフトウェア・ライフサイクルの全8段階（`512 / 512` のコンテキスト隔離型意味的ミュータント殺傷、大規模言語モデル（`LLM`）トークン `0` での `20` ワークスペース・プロンプトなしソフトウェア工学（`SWE`）スイープ（`SWE-sweep`）自動修復 `100%`、`6` 個のゼロ公理 `Lean 4.36.0` 最小記述長（`MDL`）`17,920` ビット最適性定理、`SemanticGenerator` 残差 `0` 件の `#![no_std]` 測定済みTree-sitter文法 `350` 個、`6 / 6` 個の `#![no_std]` Low-Level Borrow Calculus（`LLBC`）/`Form` $\to$ `Lean 4.36.0` ゼロ公理抽出カーネル・`4,352` ビット `[u64; 68]` Kulisch厳密米国電気電子学会（`IEEE`）`754` `binary64` スーパーアキュムレータ・`ARM64`（`64` ビットArm）/`x86-64`/64ビット縮小命令セットコンピュータ（`RISC`-V）整数・乗算（`RV64IM`）/`Wasm32` に WebGPU Shading Language（`WGSL`、`80 / 80` ベクトル）を加えた `5` ターゲット・ロワリング・`11`-`ISA` `{32b, 64b} ×` 最下位バイト（`LSB`）・最上位バイト（`MSB`）ワイヤ整合性 + `T6-FfiSliceCap`・`48` カットSingle-Level Store（`SLS`）破損コミット `0` 件のクラッシュ原子性 + `seL4` `128 µJ` ゼロ書込み保存則による Cleanroom `182` 行 `failure-classes.csv` の下腰部ギャップ全 `4` クラス（**`ucb-hourglass`**）の閉包、**`ucb-cospan v1.1.0`** の国際単位系（`SI`）コスパン + `Vest` ワイヤコーデック + WebAssembly Interface Types（`WIT`）線形ハンドル + `JouleContract v0.8.0`、**`ucb-fabric v1.2.0`** の `R1`-`R5` 物理ファブリック認証 + サブ `16 ms` 編集時Language Server Protocol（`LSP`）+ レールシャント専用ゲート `R-PRICE-1`、**`ucb-standards v1.3.0` + `ucb-substrate v1.4.0`** の `24 / 24` オープン標準閉包 + `11` サーフェス `JouleTable` バインディング、**`ucb-silicon v1.5.0`** の `fpos` `HardwareGraph` + フェーズ6 `Liquid Silicon` `9 / 9` ゼロビット・ターゲット + 16レーン・ウォッチメモリ（`VAULT16`）`64` キロバイト（`KB`）6入力ルックアップテーブル（`LUT6`）静的ランダムアクセスメモリ（`SRAM`）、**`ucb-quantum v1.6.0`** の量子フォールト距離証明検査 + ポストレイアウト `46,918` トランジスタ・アナログ波形サインオフ + `64` ビット・ニードル・トロイ反証（`x == 734_921_107`）+ `300` ケルビンLandauer倍数効力（$E / (b \cdot k_B T \ln 2)$）および `8` 階層結合則（`strata_mask(composed) == strata_mask(a) | strata_mask(b)`）、**`ucb-dreaming v1.7.0 @ d1e96a2` + `v1.8.0 @ 37af56b` + `ucb-arrive v1.9.0 @ ee516a5`**（`256 B` パック化 `BondWord(u32)` ポート・アンド・エフェクト語、結合ミュータント殺傷 `144 / 144`、Constellation到着閉包 `270 / 270`、`Landed(m, L)` 往復 `144 / 144`、ゼロ公理Lean `4.36.0` 結合/到着モジュール `4` 個）+ **`ucb-threebody v2.0.0 @ 26f9f2a`**（表4 `21` 言語 `selected21` と並ぶFleming-Wallace幾何平均Landauer `v3` `selected23`、Felleisenマクロ表現力カーネル、`265/34/232` Periodic Stack上の三体ソリューション（`TBS`）-`F1..F6`、`apm:128` $d=6$ 置換符号、`Pelagos` 3ウェイMcNemar、および整数 `picture-dct/2` 検証）、`400 / 400` 個の `cleanroom/spec v1` `canon_json` 浮動小数点ベクトル、および `16 / 16` のレガシーCommon Business-Oriented Language（`COBOL`）/`Fortran`/`C89`/Procedural Language Structured Query Language（`PL-SQL`）リプレイ持ち上げ器を備えた `64` 要素・`24` クレート構成の最小基底核 **`UCB v2.0.0 @ 26f9f2a`**、ならびにモデル呼び出しゼロ・`~309 µs/screen` の `Lux` ユーザインターフェース（`UI`）デザインゲート（決定的自動修正 `94.3%`）から、**`67` 形式ユニバーサル・バイナリ・コンテンツ・アドレス指定ストレージ（`CAS`）・`FastLanes-1024`・簡潔範囲フィルタ（`SURF` / `SuRF`）・`RoaringBitmap32`（`20.62×` 高速化）・`3` テーブル変更データキャプチャ（`CDC`）Database Stream Processor（`DBSP`）結合同期・`DenseBranch` によるTransaction Processing Performance Council（`TPC`）-H スケールファクタ `1.0` で `298.9 ms`（幾何平均 `1.50×`、単独勝利 `8` 件）およびスケールファクタ `10.0` で幾何平均 `1.34×`（`DenseBranch` `1.52 s`、`Q18: 0.91×` 勝利）・`20.9k` トランザクション毎秒（`TPS`）におけるPostgreSQL 18（`PG18`）オンライントランザクション処理（`OLTP`）`8 / 8` 完勝・`132` 個の `MCP` ツールを備えた `JouleDB v0.40.0`（`@ 0ecbd2c`）**、および **`78` 個の `MCP` ツール・[`threebody`](https://scholar.askdavidc.ai/threebody)・[`quantum`](https://scholar.askdavidc.ai/quantum)・[`standards`](https://scholar.askdavidc.ai/standards)・[`substrate`](https://scholar.askdavidc.ai/substrate)・[`silicon`](https://scholar.askdavidc.ai/silicon)・[`fabric`](https://scholar.askdavidc.ai/fabric)・[`cospan`](https://scholar.askdavidc.ai/cospan) 観測所・`13` 個のソフトウェア開発キット・`398 / 398` 件のChrome DevTools Protocol（`CDP`）検査を備えた `Commons Scholar v93`（`v0.67.0 @ 3ac6b9b`）** に至るまで）を通じて、1つの不変条件が健全性と総保有コスト（TCO）の双方を支配する。すなわち、*我々はより優れたティコの観測表を作っているのではなく、検証済みの状態遷移を正準形式とナノジュール単位のルックアップへと結晶化させ、生成探索を真の残余ギャップのみに閉じ込めているのである*。

**平易な言葉で**

1. **ケプラーの楕円軌道対ティコの星表：** コード生成ニューラルネットワークのパラメータ数やGitHubファイル数を増やしてスケールアップすることは、軌道方程式を持たないままティコ・ブラーエが惑星の点の観測表をより高密度に記録するようなものである。あらゆるプログラミング言語は最終的に**100%既知の、人間が設計したコンピュータ・チップ（`x86`、`Arm`、`RISC-V`）**の上で動作するため、`#2` 回目から `#1,000` 回目の変更においてループや台帳検査の意味を統計的な単語予測で毎回推測し直すことはカテゴリー錯誤であり、工学上の目標ではなくチャット・インターフェース（「AIコーディング」）にちなんで分野を名付けてしまっている。
2. 現在のトークンループ型アシスタントは、人間のバグ報告がすでに壊れたファイルを指し示している場合には高い性能を発揮するが、プロンプトなしではリポジトリ内に潜む欠陥の10個中9個以上を見逃し（再現率 `~4.7%`）、共有コンテキスト下のテストでは注入された論理バグの `99.5%` をすり抜けさせ、生成された画面の `36%` でチームの `UI` デザインシステムを破壊し、さらにソフトウェア費用の `60%-80%+` を占める保守において編集のたびにゼロからやり直す。
3. カタログ化された `12,117` 言語（アクティブなLinguist閉包 `855 / 855`、[`/constellation/`](/constellation/) および [`Study #35` `candidate L*_φ`](/papers/ideal-language-derivation/) における測定済み文法 `350` 個）を、`64` 要素の **Universal Coding Basis（`@ 26f9f2a` における `UCB / N64 v2.0.0`、`24` 個の `#![no_std]` クレート、`24 / 24` オープン標準、`BondWord(u32)` ポート・アンド・エフェクト結合、および `ucb-threebody` `300` ケルビンLandauer `v3` `selected23`）**、`~309 µs/screen` の決定的デザインゲート **Lux**（自動修正 `94.3%`）、**`cleanroom/spec v1`** ハードウェア・シャント・レシート（正準浮動小数点ベクトル `400 / 400` 個）、**`Scholar v93`（`v0.67.0 @ 3ac6b9b`、`78` 個の `MCP` ツール、[`/threebody`](https://scholar.askdavidc.ai/threebody)）+ `JouleDB v0.40.0`**（`@ 0ecbd2c`、`67` 形式 `CAS`、`FastLanes-1024`、`SuRF`、`RoaringBitmap32` `20.62×` 高速化、`298.9 ms` `TPC`-H スケールファクタ `1.0` & `1.34×` スケールファクタ `10.0`、`8 / 8` `PG18` `OLTP` 完勝、`132` 個の `MCP` ツール）モーフィック検索、**`MathGround v82.0.0`**（`@ 741afa4`、`HMI` `10.6`、`512` 個の `MCP` ツール、`1,032` ピラー、`356` ウェーブ、`81` ゲート、`570` 個の6カーネル `Lean 4.36.0` 証明）+ **`Wateringhole v0.91.0`**（`@ 320bea83`、`221` ツール / `204` 個の `MCP` ツール / `102` アプリ）+ **`Pattern-Lang` Wave 9**（1バイトあたり `1.8377` ビット）、および Reality Code Engine（`RCE`）`6` ギアカスケードと組み合わせることで、`2..n` 回目の変更は `9.17 nJ` のルックアップへと転化し、学習された世界モデル（`FormJEPA`）および数式的コード＋シミュレーション・ドリーミング（[`Study #33`](/papers/formulaic-mastery-dreaming/)、[`Lab #19`](/tutorials/?lab=lab-19-formulaic-dreaming-lut)、[`Lab #22`](/tutorials/?lab=lab-22-ucb-v1-6-quantum-landauer-bonding)、[`Lab #23`](/tutorials/?lab=lab-23-ucb-v2-0-threebody-arrive-lstar)、[`Kit #25`](/replication/#ucb-v2-0-threebody-arrive-lstar)、ならびに Cleanroom [`/physical/`](https://cleanroom.openie.dev/physical/) 検証済みロボットマインド + [`flowRS`](https://cleanroom.openie.dev/flowrs/) ハードウェアゲート）は、真に未解決なハードウェア・スケジューリング、並行処理、および物理制御のフロンティア（[`/papers/residual-fabric-utilization/`](/papers/residual-fabric-utilization/)）のために温存される。

<div id="terms-and-evidence-labels" class="anchor-alias" aria-hidden="true"></div>

## 用語とエビデンスラベル

<ul id="terms">
<li>AI, LLM, SFT, RL：人工知能、大規模言語モデル、教師ありファインチューニング、および強化学習である</li>
<li>GRPO, DAPO, GSPO：Group Relative Policy Optimization、Decoupled Clip and Dynamic Sampling Policy Optimization、およびGroup Sequence Policy Optimizationであり、マルチステップのコードおよび推論ロールアウトのための結果駆動型事後学習アルゴリズムである</li>
<li>JEPA, VICReg, EMA, MPC, FedAvg：Joint-Embedding Predictive Architecture、Variance-Invariance-Covariance Regularization、指数移動平均ターゲット符号化、モデル予測制御、およびFederated Averagingである</li>
<li>SMT, SAT, CEGIS, SyGuS, DRAT：モジュロ理論充足可能性、ブール充足可能性、反例誘導型帰納的合成、構文誘導型合成、およびDelete Resolution Asymmetric Tautology節証明証明書である</li>
<li>AST, LST, CFG, IR, SSA, HLDS：抽象構文木、可逆意味構文木（Lossless Semantic Tree）、文脈自由文法（または注記箇所では制御フローグラフ）、中間表現、静的単一代入、およびHigh-Level Data Structure（MercuryコンパイラIR）である</li>
<li>RCE, EARS, VSA, PPD, RAG：Reality Code Engine、Easy Approach to Requirements Syntax、ベクトル記号アーキテクチャ、Price-Per-Distinctionレシートプロトコル（`scholar-jouledb-ppd/1`）、および検索拡張生成である</li>
<li>LSP, DAP, IDE, CLI, API, JSON, XML, UTF, CRUD, CoW：Language Server Protocol、Debug Adapter Protocol、統合開発環境、コマンドライン・インターフェース、アプリケーション・プログラミング・インターフェース、JavaScript Object Notation、Extensible Markup Language、Unicode Transformation Format（`UTF-8`）、作成・読取り・更新・削除のステートフル操作、およびコピー・オン・ライトである</li>
<li>WASI, LLVM, MLIR, CIRCT, RTL, LUT, FPGA, SRAM, DRAM, HBM, NVMe, EDA：WebAssembly System Interface、Low Level Virtual Machineコンパイラ基盤、Multi-Level Intermediate Representation、Circuit IR Compilers and Tools、レジスタ転送レベル、ルックアップテーブル（`LUT6`）、フィールドプログラマブル・ゲートアレイ、静的ランダムアクセスメモリ、動的ランダムアクセスメモリ、High Bandwidth Memory、Non-Volatile Memory Express、および電子設計自動化である</li>
<li>ISA, ARM64, RV64IM, ELF64, SIMD, GPU, CPU, NPU, MCU：命令セットアーキテクチャ、64ビットArmアーキテクチャ、64ビットRISC-V整数/乗算プロファイル、64ビットExecutable and Linkable Format、単一命令複数データ、グラフィックス処理装置、中央処理装置、ニューラル処理装置、およびマイクロコントローラ・ユニットである</li>
<li>RAPL, TI, DC, VDD, MSS, SYS, VIN, PASS：Running Average Power Limitオンチップ・エネルギーカウンタ、Texas Instruments（`INA3221`、`INA238`、および `INA260` 電流シャントモニタ）、直流、電源レール（`VDD_GPU`、`VDD_CPU_SOC_MSS`、`VIN_SYS_5V0`、`VIN`）、およびドリフトゲート合格ステータスである</li>
<li>IETF, RFC, COSE, OTLP, SHA, BLAKE, JCR, ML-DSA：Internet Engineering Task Force、Request for Comments（`RFC 9052`）、CBOR Object Signing and Encryption（`COSE_Sign1`）、OpenTelemetry Protocol、Secure Hash Algorithm（`SHA-256`）、`BLAKE3` 暗号学的ハッシュ、Joule Cryptographic Receipt（`JCR-1 v1.2`）、およびモジュール格子ベース電子署名標準（`FIPS 204 ML-DSA-44`）である</li>
<li>ISO, IEC, GAO, CISQ, O&amp;M, SPC, TCO, IP：国際標準化機構、国際電気標準会議（`ISO/IEC 14764`）、米国政府説明責任局、Consortium for Information &amp; Software Quality、運用および保守、統計的工程管理、総保有コスト、および知的財産である</li>
<li>IEA, TWh, MW, kW, Wh, FAIR, METR, RCT, SWE, ARC, AGI, LTCB, BM25, FP32, INT8, Q16, Q32, PD, VM, LoC, PR, CI, CD, OS：国際エネルギー機関、テラワット時、メガワット、キロワット、ワット時、Fundamental AI Research、Model Evaluation &amp; Threat Research、ランダム化比較試験、ソフトウェア工学ベンチマーク（`SWE-bench`、`SWE-sweep`）、Abstraction and Reasoning Corpus（`ARC-AGI-3`）、汎用人工知能、Large Text Compression Benchmark、Best Matching 25語彙検索、32ビット浮動小数点、8ビット整数、固定小数点形式（`Q16.16`、`Q32.32`）、保護ドメイン、仮想マシン、コード行数、プルリクエスト、継続的インテグレーション、継続的デリバリ、およびオペレーティングシステムである</li>
<li>UCB, UCB1, N64, BOND, TBS, SURF, HMI, PEC, ZNE, DICE, TMR, EM, IOMMU, OTOC, IDCT, DCT, JPEG, BP, CAUGHT, PARI, GP, FORM, MDL, WIT, WCET, SDF, CDC, SI, AP2, SD, JWT, SPRT, TSN, QoS, DMA, BUF, GAP, EXTRACT, GPUREAL, FFI, PARTITION, LLBC, MIR, CBMC, WGSL, GRP, LSB, MSB, WAIOS, SLS, ZC1, RW, OFPN, VOPR, RLS, SQL, PG18, PL, CAS, LOTUS, DBSP, JOIN, SYNC, TPC, SF, OLTP, TPS, CDP, MCP, SDK, UI, W3C, DTCG, WCAG, EAA, EU, A2UI, OASIS, SARIF, SCIP, SOC2, COBOL, FORTRAN, ANSI, JCL, KB, LUT6, VAULT16, CBOR, JCP, UEFI, MMIO, SKY130A, LRAT, RUP, RAT, DEM, CNF, QIR, PPM, MOSFET, BSIM4, SPICE, SPEF, GDSII, KLU, BFT, HVX, QCM6490, QF, BV, PRNG, CUBA, LIF, SYNS65302, MIH, HTTP, PLZ22, CAD, CBF, FDM, SAP-F1：Universal Coding Basis（`@ 26f9f2a` における `UCB / N64 v2.0.0`、`24` 個の `#![no_std]` クレート、測定済み文法 `350` 個、および `24 / 24` オープン標準：`ucb-hourglass v1.0.0`、`ucb-cospan v1.1.0 @ a443296`、`ucb-fabric v1.2.0 @ 478b769`、`ucb-standards v1.3.0 @ c8c3f22`、`ucb-substrate v1.4.0 @ ab428fa`、`ucb-silicon v1.5.0 @ 1531882`、`ucb-quantum v1.6.0 @ 09e0b85`、`ucb-dreaming v1.7.0 @ d1e96a2`、`v1.8.0 @ 37af56b`、`ucb-arrive v1.9.0 @ ee516a5`、および `ucb-threebody v2.0.0 @ 26f9f2a`）、その `128 B` バイナリ・クォーラム・エンベロープ、`64` 要素最小基底核、`BondWord(u32)` 合成的インタフェース反証器ファミリ（`BOND-F1..F5`）、三体ソリューション反証器ファミリ（`TBS-F1..F6`）、簡潔範囲フィルタ（`SuRF`）、ヒューマンマシン・インタフェース（`HMI 10.6`）、確率的誤り相殺（`PEC`）、ゼロ雑音外挿（`ZNE`）、二重インターロック記憶セル（`12T DICE`）、三重モジュール冗長（`TMR`）、エレクトロマイグレーション（`10-Yr EM`）、入出力メモリ管理ユニット（`IOMMU`）、非時間順序相関子（`OTOC`）、逆離散コサイン変換（`IDCT`）、離散コサイン変換（`DCT`）、Joint Photographic Experts Group（`JPEG`）、確率伝播（`Relay-BP`）、捕捉済み反証ステータス（`CAUGHT`）、PARI/GP数論代数システム、数式処理システム `FORM`、最小記述長（`17,920` ビット `OpenIE.BasisOptimality`）、WebAssembly Interface Types（`own<R>`/`borrow<R>`）、最悪実行時間、Lee-Messerschmitt同期データフロー、クロックドメイン乗り換えおよび変更データキャプチャ、国際単位系、Agent Payments Protocol（`AP2`）およびSelective Disclosure JSON Web Token（`SD-JWT`）、Wald逐次確率比検定、Time-Sensitive Networking（`QoS` ゲート窓）、ダイレクトメモリアクセス・バッファ（`DMA-BUF`）、Cleanroom下腰部ギャップ・クラス（`EXTRACT`、`GPUREAL`、`FFI`、`PARTITION`）、Low-Level Borrow Calculus、Rust中間レベル中間表現、C有界モデル検査器（`Kani`）、WebGPU Shading Language（`W-GRP-1..3`）、最下位/最上位バイト・エンディアン、Single-Level Store（`WAIOS-SLS-ZC1`）、読書き権限、One-Form-Per-Node Prolly-Merkle VCS、Viewstamped Operation Replicationクラスタ・シミュレータ、行レベルセキュリティ、Structured Query Language、PostgreSQL 18（`PG18`）、およびProcedural Language（`PL/SQL`）、コンテンツ・アドレス指定ストレージ（`67` 形式 `JouleDB v0.40.0`）、意味的関係カスケード演算子（`LOTUS SEM_CASCADE`）、Database Stream Processor増分結合同期（`DBSP_JOIN_SYNC`）、Transaction Processing Performance Council（`TPC-H` スケールファクタ `SF = 1.0` および `SF = 10.0`）、オンライントランザクション処理（`20.9k TPS`）、Chrome DevTools Protocol（`398 / 398` `CDP`）、Model Context Protocol、ソフトウェア開発キット、ユーザインターフェース、World Wide Web Consortium、Design Tokens Community Group、Web Content Accessibility Guidelines（`WCAG 2.2`）、欧州アクセシビリティ法および欧州連合機械規則（`EU 2023/1230`）、Google Agent-to-UI（`A2UI 1.0`）、Organization for the Advancement of Structured Information Standards、Static Analysis Results Interchange Format（`SARIF 2.1.0`）、Sourcegraph Code Intelligence Protocol、System and Organization Controls 2、Common Business-Oriented Language、Formula Translation、米国国家規格協会（`ANSI C89`）、Job Control Language、キロバイト、6入力ルックアップテーブル（`VAULT16` `64 KB` ウォッチ `SRAM`）、Concise Binary Object Representation、Joule Context Protocol、Unified Extensible Firmware Interface、メモリマップド入出力、SkyWater `130 nm` ファウンドリPDK（`SKY130A`）、線形導出非対称トートロジー（`LRAT`）、逆単位伝播（`RUP`）、導出非対称トートロジー（`RAT`）、検出器誤りモデル（`DEM`）、連言標準形（`CNF`）、量子中間表現（`QIR`）、Pauli積測定（`PPM`）、金属酸化膜半導体電界効果トランジスタ（`BSIM4` `SPICE` 過渡モデル）、標準寄生パラメータ交換形式（`OpenRCX SPEF`）、Graphic Data System IIフォトマスク（`GDSII`）、Clark Kent LU疎行列ソルバ（`KLU`）、ビザンチン障害耐性（`BFT`）、Qualcomm `QCM6490` Hexagon Vector Extensions（`HVX`）、量化子除去固定長ビットベクトル論理（`QF_BV`）、擬似乱数生成器（`PRNG`）、電流ベース漏洩積分発火（`SynSense Xylo SYNS65302` 上の `CUBA-LIF`）、マルチインデックス・ハッシング（`MIH`）、Hypertext Transfer Protocol（`HTTP`）、Pattern-Lang Wave 9可逆コーデック（`PLZ22` `1.8377 bpb`）、コンピュータ支援設計（`openIE CAD`）、制御バリア関数、数式的ドリーミング習熟（`Study #33`）、およびソフトウェア自動化パイプライン反証条件プレフィックス（`SAP-F1` から `SAP-F11`）である</li>
</ul>

本稿におけるすべての外部および内部の定量的数値には、情報源認識論ラベルと、エネルギーが記述されるすべての場合において決して境界を越えて合算されることのない厳格に直交する4つのテレメトリ区分（`measured_j ⊥ reported_j ⊥ est_j ⊥ unmetered`）のいずれかとが付与される。

| ラベル | 認識論的適用範囲 |
|---|---|
| **予測**（`Projection`） | 明示された成長または普及の仮定に基づいて構築された将来予測またはシナリオ |
| **企業報告**（`Company-reported`） | 独立した外部監査なしにベンダが公表した運用指標、ベンチマーク・スコア、料金体系、または容量数値 |
| **届出値**（`Filed`） | 公的な規制当局への提出書類（Form 10-QやForm 10-Kなど）における監査済みまたは法定の開示値 |
| **文献 / 報告値**（`Literature / Reported`） | 外部研究者が独自のベンチマーク・ハーネス上で報告した査読付きまたはプレプリントの実証的知見 |
| **実測**（`Measured`） | 再現可能な公開成果物（OpenIEリポジトリのレシートについては `Signed Provenance · Self-Checked`）から得られた決定的なカウント、時間計測、またはエネルギー読取り値。エネルギー値は、`measured_j`（アイドル・ドリフト `Falsifier 6 <= 5.0%` のもとでのNVIDIA Jetson AGX Thor上の `TI INA3221` やAMD Kria KV260上の `TI INA260` などの外部物理直流レールシャント）、`reported_j`（Linux `powercap` `RAPL` やApple Silicon `IOReport` などのオンチップ/OSハードウェア・エネルギーカウンタ）、`est_j`（ルックアップの `~1 µJ` 対コールド提案の `~5,000,000 µJ` などの解析的単位コスト定数）、および `unmetered`（`board_metered: false` でのカウントまたは証明）を厳格に分離する |

---

<div id="1-goal-reframing--automation-first-intelligence-as-means" class="anchor-alias" aria-hidden="true"></div>

## 1. 目標の再定義：自動化を第一とし、知能を手段とする

ソフトウェア開発およびソフトウェア保守は、構造化された成果物上の状態遷移問題を成す。ステップ $t$ において、リポジトリ $R_t$ は工学上の義務 $\Sigma_t$（新規仕様の実装、リグレッションの修復、依存関係にわたるインターフェース移行、または実行時障害が発生する前の潜在的な不変条件違反の発見）に直面する。自動化パイプラインは $(R_t, \Sigma_t)$ を受諾述語 $C(R_{t+1}, \Sigma_t) \in \{0, 1\}$ でゲート制御された候補遷移 $R_{t+1}$ へと写像し、その過程でエネルギー $J_t$ を消費するとともに、流出欠陥リスク $\epsilon_{\text{esc}} = \Pr[\text{semantic fault}(R_{t+1}) \mid C(R_{t+1}, \Sigma_t) = 1]$ を負う。

産業界や学術界のベンチマークがこの分野を「AIコーディング」と位置づけるとき、それらは*工学上の目標*（$(R_t, \Sigma_t) \mapsto R_{t+1}$ の高信頼かつ低エネルギーな自動化）を、特定の1つの*実装機構*（自己回帰条件付き分布 $p_\theta(w_k \mid w_{<k}, R_t, \Sigma_t)$ から表層言語のトークン列 $w_1, \dots, w_T$ をサンプリングすること）へと潰してしまっている。その枠組みのもとでは次の事態が生じる。

1. **あらゆる非生成的機構がモデルの周囲に貼られたパッチのように見える。** 型システム、`SMT` ソルバ、文法マスク、`e-graph` 書換え、およびコンテンツ・アドレス指定スキルキャッシュが、一次的な計算エンジンとしてではなく、トークンの幻覚（ハルシネーション）を後始末するための仮設の足場として扱われる。
2. **反復作業が初回発見と同じコストを支払い続ける。** 公開ソフトウェア・コーパスの実証研究がGitHub上のファイルの約 `70%` は過去のファイルのクローンまたは準クローンであると報告しているにもかかわらず（`Literature / Reported`、Lopes et al. [1]）、ステートレスなトークンループは、タスク $1$ とまったく同じようにタスク $10,000$ においても生のテキストから構文、変数束縛、および制御フローを再導出する。
3. **構文エントロピーが推論の難易度であるかのように偽装される。** Rust、Python、C++、COBOL、またはVerilogにわたって表現された単一のアルゴリズムに対し、表層トークン生成器は状態遷移に関する追加情報を一切持たない何百もの句読法、キーワード、およびライブラリ規約の習得を強いられる。

目的を**ソフトウェア開発およびソフトウェア保守のコンピュータ自動化**として再定義することで、アーキテクチャ上の対称性が回復される。コンピュータ知能は、以下の6つの候補基質にわたるモジュール式の設計変数となる。

- **自己回帰型表層トークンモデル**（`SFT` および結果ベース `RL` で学習された密モデルおよびMixture-of-Expertsトランスフォーマ）、
- **正準潜在世界モデル**（アルファ不変なDe Bruijnプログラム構造上で動作する `FormJEPA` などの非生成型 `JEPA` 予測器 [18]）、
- **演繹的および制約ベース合成器**（`SyGuS`、`CEGIS`、`SMT`/`Z3`、および等価飽和 `e-graph` [9, 10, 11]）、
- **有界ニューロシンボリック・ハイブリッド**（文法マスク付き提案者、ソルバ枝刈り探索、意味的 `LST` リファクタリング・レシピ [15, 16, 17]）、
- **多言語表層射影を備えた決定的状態機械 `Form`**（`RCE` $P = (S, E, \delta, D, \lambda)$、`/constellation/`、[`Study #35` `candidate L*_φ`](/papers/ideal-language-derivation/)、および `@ 26f9f2a` における `24` 個の `#![no_std]` クレート・測定済み文法 `350` 個・`ucb-threebody` `selected23`・`24 / 24` オープン標準にわたる `64` 要素の `Universal Coding Basis` `UCB / N64 v2.0.0` [19, 20, 51]）、ならびに
- **下方コンパイル型ルックアップ・カスケードおよび数式的コード＋シミュレーション・ドリーミング**（`Mixture of Limits` / `lut-adapt`、`Pattern-Lang` Wave 9 `PLZ22` `1.8377 bpb`、`MathGround v82.0.0` `@ 741afa4` `HMI 10.6` `512` 個の `MCP` ツール / `1,032` ピラー / `356` ウェーブ / `81` ゲート / `570` 個の6カーネル `Lean` 証明、`Wateringhole v0.91.0` `@ 320bea83` `221` ツール / `204` 個の `MCP` / `102` アプリ、9段 `Avalanche`、および Cleanroom [`/physical/`](https://cleanroom.openie.dev/physical/) 検証済みロボットマインド + [`flowRS`](https://cleanroom.openie.dev/flowrs/) ハードウェアゲートにわたる `Study #33` `LLM < World Model < Formula < Compute < Searchable World < LUT` [21, 22, 52]）。

<div id="11-the-kepler-vs-tycho-approach-difference-the-known-destination-category-error-and-where-generative-capacity-earns-its-cost" class="anchor-alias" aria-hidden="true"></div>

### 1.1 ケプラー対ティコのアプローチの相違、既知の到達点におけるカテゴリー錯誤、および生成能力がそのコストに見合う領域

3つの基礎的な明確化が、本研究プログラムを「より良いプロンプト / より巨大なコーディングモデル」という工学から峻別する。

1. **方法論上の相違（ケプラーの関数的楕円対ティコの観測表）。** 我々はより優れたティコ・ブラーエの観測表を作っているのではなく、関数的な楕円を探しているのである。`LLM` にパラメータ、コンテキスト長、または合成軌跡を追加することは、より高密度なティコの表を作ること、すなわち学習コーパスの凸包内部におけるより高精度な補間にほかならず、重みそのものが分布であるため疎な領域では依然として自信満々の幻覚が引き起こされる。これとは対照的に、測定済みの `350` 個（`ucb-fabric`、`ucb-quantum`、`ucb-dreaming`、`ucb-arrive`、および `ucb-threebody` により `270 -> 286 -> 302 -> 318 -> 334 -> 350`）のTree-sitter文法（アクティブなLinguist双方向閉包 `855 / 855`、Constellation到着閉包 `270 / 270`）を `census v1` の `131` 個の表層構文名（[`/constellation/`](/constellation/) の中間マッピング表であり、[`Study #35` `candidate L*_φ`](/papers/ideal-language-derivation/) とは明確に区別される）を経て `64` 個の直交する計算生成元（`UCB / N64 v2.0.0 @ 26f9f2a`、`10` 個のゼロ公理 `Lean 4.36.0` 定理 + `4` 個の `UCB` `Lean 4` モジュールにおいて `17,920` ビット `MDL` 最小性が証明済み、[`/papers/universal-coding-basis/`](/papers/universal-coding-basis/)）へと持ち上げることは、正準的な関数関係を求める営みである。**ひとたび検証済みの関数的 `Form` がある義務領域を網羅すれば、追加のコーパス・クローンがもたらす価値はごくわずか（コスト事前分布の微調整のみ）であり、二度と再学習される必要はない**。
2. **「AIコーディング」のカテゴリー錯誤（既知の設計された `ISA` 対未知の生物学的な脳）。** この分野を「AIコーディング」と名付けることは、人間向けの対話手法（自己回帰トークンループ）を自動化の対象そのものと取り違えている。人間の自然言語は、命令アーキテクチャが完全には特定されていない未知の生物学的基質である人間の脳とインターフェースする。プログラミング言語はその正反対を行う。**あらゆるプログラミング言語の到達点は、`100%` 既知で低エントロピーな、人間が設計した命令セット計算機（`x86`、`ARM64`、`RISC-V`、`Wasm32`、およびそれらの列挙されたアーキテクチャ・モード）**であり、仕様で定められた命令しか実行できない。`12,117` 個の表層言語は偶発的な歴史的・組織的・人間工学的理由によって存在する（1950年代に `C#` が存在しなかったのは歴史的理由によるものであり、双安定シリコンがそれを必要としたからではない）。それらは同じ既知の部屋へと通じる異なる扉である。到達点の `ISA` が列挙され、経路ごとのジュールが測定可能になった段階において、ソフトウェアの `2` 回目から $n$ 回目の変更を、編集のたびにトークン共起から `for` ループや整数の意味論を統計的に再導出するモデルへ通し続けることはカテゴリー錯誤である。
3. **真に未解決のまま残る領域：残余ファブリック利用（[`/papers/residual-fabric-utilization/`](/papers/residual-fabric-utilization/)）。** 表層言語から既知の `ISA` へのロワリングを原理的に閉じた問題として扱うことは、ソフトウェア工学のすべてがすでに解決済みであると主張するものでは*ない*。むしろそれは、上位ギア（`G3` `FormJEPA`、`G4` ローカル探索、および `G5` フロンティア/人間エスカレーション）が正当にそのエネルギーコストに見合う働きをする非言語的フロンティア、すなわち**物理的な計算ファブリックがいかに使われるか**を厳密に特定するものである。ヘテロジニアス・コア間のスケジューリング、並列タイル分解、共有メモリの競合状態、キャッシュ・コヒーレンス通信、クロック/周波数/時間ドメイン境界の横断、およびこれまで列挙されてこなかったアルゴリズムやデータフロー・アーキテクチャは、総当たり列挙には広大すぎる組合せ空間に広がっている。我々のカスケードにおいて、学習されたモデルが表層の句読法を推測することは決してない。モデルは*既知の*プリミティブの新しいスケジュールや合成を提案し、決定的リプレイおよび競合/不変条件ゲートが受諾を判定し（流出する偽の受諾 `0` 件）、検証されたすべてのスケジュールは恒久的に `G0` へと結晶化する（[`/papers/residual-fabric-utilization/`](/papers/residual-fabric-utilization/)）。

各パイプラインは、同一の4つの物理的および形式的軸で評価される：(i) 意味的健全性（$\epsilon_{\text{esc}}$）、(ii) リポジトリ全体にわたるプロンプトなしの欠陥発見、(iii) 人間のエンジニアに要求される残余仕様エントロピー、および (iv) 長期タスク・ホライズンにわたる受諾遷移1件あたりのエネルギー $J$（`measured_j`、`reported_j`、または明示的にラベル付けされた `est_j`）である。

![入力コンテキスト、確率的表面積、検証ゲート、および反復タスクのジュール・スケーリングにわたり、自己回帰トークンループ、純粋記号合成、有界ニューロシンボリック・ハイブリッド、および決定的Form＋Constellation 6ギアカスケードの4つのソフトウェア自動化パイプライン・アーキテクチャを比較した図。](/figures/software-automation-pipelines/pipeline-taxonomy.svg)

*図1. 4つのソフトウェア自動化パイプラインのアーキテクチャ比較。生き残るパイプラインは、決定的受諾と正準ルックアップ再利用の背後で、無制約な確率的生成の実行時表面積を縮小する。[PNG版](/figures/software-automation-pipelines/pipeline-taxonomy.png) も提供されている。*

---

<div id="2-operational-anatomy-and-saturation-asymmetry-of-the-dominant-autoregressive-pipeline" class="anchor-alias" aria-hidden="true"></div>

## 2. 主流の自己回帰パイプラインの運用構造と飽和の非対称性

<div id="21-four-operational-layers-of-autoregressive-code-automation" class="anchor-alias" aria-hidden="true"></div>

### 2.1 自己回帰コード自動化の4つの運用層

現在主流の「AIコーディング」スタックは、学習段階と推論段階の双方が浮動小数点データセンターのスループットに密結合した4層の産業パイプラインとして稼働している。

| 運用層 | 2025-2026年における支配的機構 | 実証的スケーリングまたはコスト指標 | 認識論ラベルおよび出典 |
|---|---|---|---|
| **1. データセット** | 公開ソースリポジトリ（ファイルレベルで約 `70%` のクローン重複）、教師から生徒への合成軌跡、およびコンテナ化された単体テスト実行サンドボックス | GitHub上で年間 `518.7M` 件のマージ済みプルリクエスト；コンテナ終了コードでフィルタリングされた合成報酬トレース | `Literature / Reported` [1]；`Company-reported` [23] |
| **2. 学習シーケンス** | 自己回帰事前学習 $\to$ 命令/差分 `SFT` $\to$ テストハーネスに対する結果ベースおよびマルチターン・エージェント型 `RL`（`GRPO`、`DAPO`、`GSPO`） | 事後学習により、計算負荷が静的な次トークン交差エントロピーから数百万ロールアウトのサンドボックス・コンテナ実行へと移行 | `Literature / Reported` [24, 25] |
| **3. 電力制約下の計算** | 熱および系統連系制約下にあるハイパースケールGPU/アクセラレータ・クラスタ | フロンティア学習計算需要は年率 `~4-5×`、最大規模ランの学習支出は年率 `~2.4×`；世界のデータセンター電力消費は `~415 TWh`（2024年）$\to$ `~945-950 TWh`（2030年） | `Literature / Reported` [2]；`Projection`（IEA [3, 4]） |
| **4. 実行時トークンループ** | 反復的な読取り・提案・テスト・再試行ループを実行するIDEプラグイン、CLIシェル、およびバックグラウンド・クラウドエージェント | エージェント型コーディングは単一ターン・チャットの `~1,000-1,200×` のトークンを消費（実行間で最大 `30×` のばらつき）；セッショントークンの `~85%` を入力コンテキストの再読込みに消費；単純なテキストプロンプトの中央値が `0.24 Wh`（`864 J`）であるのに対し、エージェント型推論はその数百倍から数千倍を消費 | `Measured`（`8` モデル、SWE-bench Verified、Bai et al. [5]）；事業者による `Measured` / `Projection` [4, 26] |

第4層からは、2つの構造的ボトルネックが直接生じる。

1. **二次から線形のコンテキスト再取込み肥大化。** 自己回帰ループはセッションを跨いで永続的かつ正準的なプログラム状態を保持しないため、あらゆるツール呼び出し（`grep`、ファイル読取り、テストのトレースバック、再試行差分）が生のUTF-8テキストをプロンプトウィンドウへと追記し直す。Bai, Huang, and Wang [5]（`SWE-bench Verified` 上で8つのフロンティアおよびオープンウェイト・モデルにわたり `Measured`）は、エージェント型コーディングがコードチャットの約 `1,000` 倍から `1,200` 倍のトークンを消費すること、セッションコストの `~85%` がパッチトークンの出力ではなく入力コンテキストの反復的なプリフィル（prefill）に費やされていること、そしてより多くのトークンを費やしてもパッチ精度は単調には向上しないことを示している。
2. **計算量に直結した実行時運用コスト。** 2025年半ばから2026年半ばにかけての公的な規制当局提出書類およびベンダの料金改定は、投機的な市場予測を持ち出すまでもなく、ステートレス推論ループの運用上の帰結を記録している。独立系エディタ・シェルは定額シート制から従量課金型のAPIトークン転嫁方式へと価格体系を変更し（`Company-reported` [6, 7]）、ハイパースケール・クラウド事業者は月間 `3.2千兆（quadrillion）` トークン超のスループットと並行して四半期あたり数十億ドル規模の持分法計算損失を計上し（`Filed` および `Company-reported` [8, 27]）、独立系のエージェント型コーディング・ハーネスは補助金付きの推論容量を確保するため計算資源を所有するモデル開発企業やクラウド事業者へと相次いで統合された。タスク $N$ がタスク $1$ と同じプリフィルおよびデコードのジュールを消費する限り、実行時のソフトウェア保守は恒久的にアクセラレータのワット時に縛られ続ける。

<div id="22-prompted-saturation-vs-unprompted-repository-discovery-asymmetry" class="anchor-alias" aria-hidden="true"></div>

### 2.2 プロンプト付き飽和とプロンプトなしリポジトリ全体発見の非対称性

局所化された人間プロンプト付きの課題ベンチマークのみで自己回帰パイプラインを評価することは、*プロンプト付き修復*と*プロンプトなし保守発見*の間にある深刻な能力の断崖を覆い隠してしまう。

| ベンチマーク領域 | システムに与えられる箇所特定情報 | 2026年の代表的な回収率 | 構造的ボトルネック | ラベルおよび出典 |
|---|---|---|---|---|
| **プロンプト付き単一課題修復**（`SWE-bench Verified` / 厳選サブセット） | 失敗症状、スタックトレース、または対象モジュールを明記した人間作成の課題報告 | 上位マルチターン・ハーネスで `70%` 台後半から `90%` 台後半 | 狭い条件付き探索 $H(\Delta R \mid \text{issue})$；`Spec` と `Impl` がコンテキストを共有する場合、弱いテストへの過適合に対して脆弱 | `Company-reported` および `Literature / Reported` [5, 28] |
| **共有コンテキスト自己認証パッチ**（`Kit #8` Arm A 素朴な仕様ゲート） | 同一のLLMコンテキストがテストアサーションと候補パッチを作成または選択 | `199 / 200`（`99.50%`）のAST意味的ミュータントを誤って受諾（ミュータント殺傷率 `0.50%`） | グッドハート型仕様ゲーミング（Goodhart, 1975 [29]）：空虚（vacuous）または恒真な検査が壊れた候補を通過させる | `Measured`（`Signed Provenance · Self-Checked`、`@ d036b64`） |
| **プロンプトなしリポジトリ全体欠陥発見**（Meta FAIR `SWE-sweep` クラスの全リポジトリ監査） | 課題プロンプトなし；複数ファイルから成るコードベース全体を監査し、偽陽性の洪水なしに真の潜在欠陥を浮上させる必要がある | 1桁台の `~4.7%` の潜在欠陥回収率 | コンテキストウィンドウの断片化、ファイル間相互作用の二次空間、および正準的なモジュール横断不変条件の欠如 | `Literature / Reported` [30] |
| **熟知したリポジトリにおける熟練保守者のRCT**（METRオープンソース開発者試験） | 成熟したリポジトリ上の実保守タスク（`n = 246` タスク、開発者 `16` 名） | AIアシスタント使用時にタスク完了が `19%` 遅延（`2026` 年の追跡コホートは著者らにより交絡/信頼不能なシグナルと注記） | 人間によるレビュー、プロンプト誘導、および微細な欠陥の後始末が素の下書き速度を上回る | `Literature / Reported`（Becker et al. [31, 32]） |

形式的には、課題プロンプトは外部オラクルのヒントを与え、探索空間を $O(|R|^2)$ のモジュール間相互作用から数ファイルの近傍 $B_\varepsilon(r_0) \subset R$ へと縮小させる。いまだ人間がバグに気づいても箇所を特定してもいない状況（実稼働ソフトウェア保守、セキュリティ監査、および依存関係の進化において支配的な領域そのもの）では、スライディング・テキストウィンドウ上のステートレスなトークン・サンプリングは、再現率の崩壊（`~4.7%`）と誤警報の膨張に同時に見舞われる。

![2パネルのデータ図。左パネル：プロンプト付き局所化SWE-bench修復の75から95パーセント帯に対し、プロンプトなし全リポジトリSWE-sweep欠陥発見が4.7パーセント、素朴な共有コンテキストでのミュータント生存率が99.5パーセントであることを示すベンチマーク飽和の非対称性。右パネル：Jetson AGX Thor INA3221 measured_jおよびLinux RAPL reported_jにおいて、1から50,000回の反復タスクにわたりステートレス自己回帰トークンループとG0ルックアップで償却される1回限りのリプレイゲート付き合成を比較した両対数累積エネルギー軌跡。](/figures/software-automation-pipelines/amortization-and-gap.svg)

*図2. 左：プロンプト付き課題解決とプロンプトなし全リポジトリ欠陥発見の非対称性、および共有コンテキスト対 `Spec ⊥ Impl` におけるミュータント流出率。右：タスク・ホライズン $N$ にわたる累積動的エネルギー・スケーリング（`@ 258cbb11` におけるJetson AGX Thor `TI INA3221` 上の `measured_j` と解析的 `est_j` 参照曲線を、合算しない別個の軸上にプロット）。[PNG版](/figures/software-automation-pipelines/amortization-and-gap.png) も提供されている。*

---

<div id="3-survey-of-alternative-automation-pipelines" class="anchor-alias" aria-hidden="true"></div>

## 3. 代替自動化パイプラインの体系的調査

正準 `Form` カスケードを導入する前に、第3節ではプログラミング言語、形式手法、およびニューロシンボリック・システム研究にわたって開発されてきた5つの代替ソフトウェア自動化系統を概観する。

<div id="31-five-non-monolithic-pipeline-families" class="anchor-alias" aria-hidden="true"></div>

### 3.1 5つの非モノリシック・パイプライン系統

1. **純粋演繹的・帰納的合成（`SyGuS`、`CEGIS`、および等価飽和）。**
   古典的なプログラム合成は、形式仕様から機械的に実装を導出する。演繹的洗練（deductive refinement）は意味保存規則によって仕様を変換し、`CEGIS`（Solar-Lezama et al. [10]）は候補生成器と有界 `SAT`/`SMT` 反例オラクル（`Z3`、de Moura and Bjørner [33]）を交互に実行し、`SyGuS` は候補を明示的な文法に制限し [9]、等価飽和（`egg`、Willsey et al. [11]）は最小コスト項を抽出する前に指数関数的に多数の代数的書換えを `e-graph` 内に圧縮する。
   - *強み*：構文や型の幻覚が `0%` であり、決定可能なフラグメント内で厳密な健全性を持つ。
   - *限界*：学習された構造的事前分布を持たない場合、ASTノード数が数十個を超えると組合せ爆発を起こし、さらに完全な形式仕様を記述するための初期の人間工数が大きい。

2. **能動的ニューロシンボリック・ハイブリッド（記号構造の背後へ降格されたニューラル提案者）。**
   近年のハイブリッド・アーキテクチャは、ニューラルモデルの役割を記号的ホスト内部でのコンパクトな選択肢の提案に制限する。
   - *ソルバ枝刈り探索（`Gordian` クラスのアーキテクチャ）*は、制約伝播と無効分岐の枝刈りを自己回帰的な思考連鎖（chain-of-thought）ロールアウトではなく決定的ソルバへ委譲し、構造化合成および推論ワークロードにおいて **`91%-96%` のトークン削減**を達成する（`Literature / Reported` [15]）。
   - *オートマトンおよびスキーマ制約付きデコーディング（`SchemaGuard` / `Outlines` / `llguidance`）*は、文脈自由文法やJSON/型スキーマを生成中にロジットへ直接適用される決定性有限状態またはプッシュダウン・トークンマスクへとコンパイルし、無制約なJSONモード・プロンプティングにおける `~23%` の構造/スキーマ失敗に対して構造的妥当性を **`100.0%`** へと引き上げる（`Literature / Reported` [16]；ローカルの `Kit #8` Arm Dでも再現され、無駄な構文/型トークンを `298,175` から `0` へ削減し、Zen 5 `RAPL` `reported_j` を `45.22×` 低減）。
   - *ビルド時コンパイル型AI（Build-phase Compiled AI）*は、ビルド/コンパイル時にのみ厳格にオフラインでニューラル合成を呼び出し、静的な検証を一度だけ受けて実行時にはモデル呼び出しゼロで動作する決定的パーサ、データマッパ、またはポリシーテーブルを出力する。
   - *決定的Lossless Semantic Tree（`LST`）リファクタリング（`Moderne` / `OpenRewrite`）* [17] は、複数リポジトリにまたがるコードベースを型属性付き・書式保持型の構文グラフとして表現する。決定的レシピが数百万行のコードにわたって決定的なフレームワーク移行やセキュリティパッチを実行し、小規模な有界モデルはレシピの選択やパラメータ設定にのみ用いられる。

3. **多数生成フィルタリング（`AlphaCode` 系統）。**
   `AlphaCode`（Li et al. [12]）は、問題ごとに $10^4$ から $10^6$ 個の候補をサンプリングし、コンパイルと例題実行によってフィルタリングし、振る舞いの同値類をクラスタリングすることで競技プログラミングの合成を実証した。しかしデプロイ時に数百万件の完全長トークン補完をサンプリングすることは解決1件あたりメガジュール単位のエネルギーを消費するため、単独の推論時フィルタリングは現在では学習時 `RL`（`GRPO`/`DAPO`）へとほぼ吸収され、実行フィルタはオフラインでロールアウトを採点する役割を担っている。

4. **純粋記号実行および有界モデル検査（`KLEE`、`CBMC`）。**
   記号実行エンジン（Cadar et al. [13]）は、具体的な入力を記号ビットベクトルに置き換え、`SMT` によって解かれる充足可能な分岐条件にわたって実行状態をフォークする。有界ループ内部でのプロンプトなしの局所クラッシュおよびアサーション違反の発見には有効である一方、純粋記号実行は分岐深さ $b$ に対する指数関数的な経路爆発（$O(2^b)$）、環境システムコールのモデル化ギャップ、およびヒープ多用または浮動小数点コードベースにおけるソルバのタイムアウトに直面する。

5. **形式化器としてのLLM（定理証明支援系への自動形式化）。**
   自動形式化（autoformalization）パイプラインは、自然言語のdocstringやレガシー・ソースコードを `Lean 4`、`Rocq`/`Coq`、`Dafny`、または `Verus` の証明義務へと翻訳するようニューラルモデルに促し、証明カーネルを用いて無効な証明を棄却する（Cunha [14]）。カーネル検査は*証明*の幻覚（`Impl` の健全性）を排除するものの、失敗の表面を完全に*仕様*翻訳の側へと移動させる。もし形式化器が空虚に真である事前条件（`false -> P`）を出力したり境界条項を脱落させたりすれば、証明カーネルはユーザの意図から乖離した定理を正当なものとして認証してしまう。

<div id="32-comparative-summary-and-empirical-design-invariant" class="anchor-alias" aria-hidden="true"></div>

### 3.2 比較要約と実証的設計不変条件

| パイプライン系統 | 確率的実行時表面 | 意味的健全性の保証 | プロンプトなし発見能力 | 反復タスクのコスト軌跡 |
|---|---|---|---|---|
| **自己回帰トークンループ** | コンテキスト読取り、箇所特定、差分生成、およびテスト作成の `100%` | 内在的保証なし；既存の単体テストに依存（`Kit #8` の共有コンテキスト素朴仕様下でミュータント流出 `99.5%`） | 低（プロンプトなし全リポジトリ `SWE-sweep` で `~4.7%` [30]） | 実行のたびに平坦な $O(T_{\text{ctx}})$ のトークン・プリフィル + デコード |
| **多数生成フィルタリング** | タスクあたり $K \gg 1$ 個の並列確率的補完 | 例題テストによる同値クラスタリングのみ | なし（問題プロンプト + 入出力例が必要） | オフライン `RL` に組み込まない限り実行時ジュールが $K \times$ 悪化 |
| **純粋記号 / 演繹的手法**（`SyGuS`、`KLEE`、`egg`） | `0%`（決定的ソルバ / `e-graph` / 記号状態フォーク） | モデル化された意味論上で健全；ループ展開または決定可能理論で有界 | 局所的なアサーション/クラッシュ経路では高；$2^b$ の経路爆発で停滞 | 書換えテーブルへ正準化しない限り編集ごとに再求解 |
| **有界ニューロシンボリック・ハイブリッド**（`Gordian`、`SchemaGuard`、`Moderne` `LST`） | 縮小（ソルバ枝刈り下で残余トークン `4%-9%`；`LST` ではレシピ選択のみ） | `100%` の構文/スキーマ妥当性；決定的ASTレシピ意味論 | 中（`LST` リポジトリ全体にわたる規則カタログ・パターンスイープ） | 生のトークンループより `10×-25×` 低コスト；レシピへコンパイル後は決定的 |
| **形式化器としてのLLM**（`Lean 4` / `Verus` / `Dafny` 自動形式化） | 仕様 + 証明スクリプトのトークン生成 | *明記された仕様に対する*証明カーネルの健全性は `100%`；仕様の空虚さ（vacuity）に脆弱 [14] | リポジトリ全体の不変条件マイニングと組み合わせない限り低 | 証明検査はモジュール単位で償却；仕様翻訳はモデル依存のまま |

これら5つの系統すべてにわたり、1つの**実証的設計不変条件**が信頼性とエネルギー効率の双方を支配している。

> **確率的表面最小化不変条件（Stochastic Surface Minimization Invariant）。** *ソフトウェア保守において高い信頼性でスケールするパイプラインは、無制約な確率的生成の実行時表面積を最小化する。すなわち、学習されたモデルをコンテキスト隔離された決定的ゲートの背後でのコールドスタート提案または潜在探索誘導のみに閉じ込め、受諾された遷移を正準的な決定的表現へと結晶化させる。*

---

<div id="4-inverting-the-premise--constellation-rce-standards-bridge-and-morphic-memory" class="anchor-alias" aria-hidden="true"></div>

## 4. 前提の逆転：Constellation、RCE、Standards Bridge、およびモーフィック・メモリ

自己回帰テキスト生成器をソフトウェア保守の中心に据えてその出力の周囲に静的検査を後付けする代わりに、Open Interface Engineeringのアーキテクチャはスタックを逆転させる。すなわち、**正準的な決定的構造が中心に座し**、表層のプログラミング言語は双方向の射影となり、独立したゲートが副作用の前に受諾を強制し、学習された世界モデル（`FormJEPA` およびフロンティア提案者）は未網羅のコールドスタート残余に対してのみ厳格に動作する。

<div id="41-the-language-constellation-constellation--surface-diversity-as-projection" class="anchor-alias" aria-hidden="true"></div>

### 4.1 The Language Constellation（`/constellation/`）：射影としての表層的多様性

自己回帰コードモデルは、`12,000` を超える人間のプログラミング言語、クエリ言語、ハードウェア記述言語、および設定言語を別々のトークン分布として扱う。[The Language Constellation](/constellation/)（コミット `258cbb11` の `openIE-dev/rce/competence-catalog`）は、それとは正反対の仮説を実証的に検証している。

- **カタログ化された `12,117` 言語（ライブ対話型マップ上に描画された `12,067` ノード）**：8つの公開キュレーション・レジストリ（`PLDB`、`GitHub Linguist`、`Pygments`、`Wikipedia`、`Esolangs`、`Hyperpolyglot`、`Rosetta Code`、および `Wikidata`）を統合し、未取込みの言語に対しては捏造されたエントロピー値や網羅率を決して付与しないという明示的な誠実性契約を維持している。
- **名前付きノード網羅率 `100.0%`・`SemanticGenerator` 残差 `0` 件の文法測定済みTree-sitterおよび領域フロントエンド `350` 個（`ucb-fabric`、`ucb-quantum`、`ucb-dreaming`、`ucb-arrive`、および `ucb-threebody v2.0.0 @ 26f9f2a` により `270 -> 286 -> 302 -> 318 -> 334 -> 350`）**を、**`census v1` の `131` 個の表層構文構成要素名**（式、構造化制御フロー、モジュール、代数的データ型、並行処理プリミティブ、およびビット演算/シリアライズ操作にわたる `structure::CONSTRUCTS`；[`Study #35`](/papers/ideal-language-derivation/) において `64` 個の `N64` コンパイラ生成元および導出コア `candidate L*_φ` とは明確に区別される）へと射影している。実測された構文表層対構成要素比（$N/C$）は、推論が始まる前に正準正規化がどれほどの構文糖衣（syntactic sugar）を削ぎ落とすかを定量化する：Go `1.75`、Python `1.77`、TypeScript `2.44`、Rust `2.56`、C++ `3.38`、およびLean `4.15` である（`Measured`、`Signed Provenance · Self-Checked`）。
- **ゼロドリフト多言語ホールドアウト（Rosetta Codeの原文そのままのスニペット `24 / 24` 件）。** コミット `258cbb11`（`src/rosetta.rs`）において、サードパーティのPython、Rust、およびC実装 `24 / 24` 件すべてが決定的に正準 `Stmt` 形式へと持ち上げられる。`10` 個のアルゴリズムに対してそれぞれ1つの正準実装を受諾するだけで、識別子名に依存しない振る舞いキーを介して全 `20 / 20` 件の言語横断の綴りが `G0` で解決される一方、保留（ホールドアウト）された `4 / 4` 件のアルゴリズム（`collatz_steps`、`digit_sum`）は誠実に新規未登録（ミス）としてフラグ付けされる（偽陽性ヒット `0` 件）。
- **ケイパビリティ導出型の命令ロワリング（`RISC-V`）。** 形式的な `RISC-V` ビットベクトル意味論から命令列を直接列挙し、`XLEN` `4/8` の網羅的検証と有界サンプリングによって振る舞いを照合することで、`popcount` はベースライン `clang -O2` の `28` 命令から `1` 命令へ、`ctz`（末尾ゼロビット計数）は `12` 命令から `1` 命令へと短縮され、コンパイラのターゲットフラグが決定的なハードウェア・ケイパビリティ・ルックアップへと転化する。

<div id="42-reality-code-engine-rce-and-the-6-gear-thermodynamic-cascade" class="anchor-alias" aria-hidden="true"></div>

### 4.2 Reality Code Engine（`RCE`）と6ギア熱力学カスケード

表層射影の下層において、[Reality Code Engine](/papers/rce/) は受諾されたすべての計算を決定的な状態機械の**形式**（**Form**）として表現する。

$$
P = (S, E, \delta, D, \lambda)
$$

ここで $S$ は明示的な型付き状態空間、$E$ は入力イベント・アルファベット、$\delta: S \times E \to S$ は純粋・全域・決定的な遷移関数、$D$ は追記専用の `SHA-256` ハッシュ連鎖型永続イベントログ、$\lambda$ は出力射影である。現在の状態は $D$ 上での $\delta$ の厳密な畳み込み（fold）であるため、`10,500` 本のイベントストリームと `6` つの実行ターゲットにわたるリプレイにおいて、状態または出力の乖離は `0` 件である（`Measured` [19]）。

あらゆるリクエストを数十億パラメータのモデルへ送る代わりに、`competence-catalog`（`@ 258cbb11`）は到着した仕様をエネルギーコストの厳格な昇順に並べられた**6ギア熱力学カスケード**によって解決する。

| カスケード・ギア | 機構 | 監査済み精度 / 網羅率（`@ 258cbb11` / `@ f87d6af2`） | 物理シャント `measured_j`（Jetson AGX Thor `INA3221`） | オンチップ・カウンタ `reported_j` | 解析モデル `est_j` |
|---|---|---|---|---|---|
| **`G0` · 正準ルックアップ** | 識別子フリーDe Bruijn `SHA-256` / `BLAKE3` 署名および `DNULLMM1` mmapルックアップ + `CapSandbox` ランタイム | `CapSandbox` 内で標準ライブラリ演算 `1,280 / 1,280`（`100.0%`）（非特権 `1,279 / 1,280`）；アルファ改名衝突 `0 / 500` | **正味動的 `9.17 nJ`** / 総量 `0.164 µJ`（`150M` ルックアップ、ドリフト `0.21%` `PASS`） | `1.77 µJ`（`DNULLMM1`）から `39.19 µJ`（M5 Max `IOReport`）/ `107.44 µJ`（Zen 5 `RAPL`） | `1 µJ`（`est_uj` レシート下限） |
| **`G1` · 決定的書換え** | 代数的正規形規則、`RCE-VC` アイテム分割、および `split_workspace` ファイル横断依存閉包 | `RCE-VC v0.2.0` テスト `52 / 52`（`@ d05887df`）；修復ラダータスク `111 / 151`（`73.5%`）をモデル呼び出し `0` で完結 | 未設定（`RCE-VC` ベンチでは `board_metered: false`） | `100k` 単位受諾あたり `317-365 µJ`（`69.7-73.6 µs`、M5 Max `L3`） | `10-100 µJ`（`est_j`） |
| **`G2` · ソルバおよびE-Graph** | 等価飽和（`e-graph`）、`CEGIS` 証人補間、および4フラグメント決定可能同値性 | 多項式、有理式、指数/対数、および $\tan(\theta/2)$ 三角関数フラグメントで厳密；`DRAT` 3-SAT証人検査 `50 / 50` | 4成果物ソブリン・コンパイルあたり正味動的 `59.84 µJ` / 総量 `1,102.81 µJ`（ドリフト `3.04%` `PASS`） | 完全な `rce check` あたり `49.04 mJ`（M5 Max）；`librce_rt.rlib` を用いた `rustc -O3` で `2.81 J`（`20.07×` 削減、Zen 5 `RAPL`） | `10^3-10^5 µJ`（`est_j`） |
| **`G3` · 正準世界モデル** | リプレイゲート下で `MPC` + `CEGIS` を誘導する4ノード連合 `HierFormJepa` + `RepoFormJepa`（`VICReg` + `EMA` $\tau = 0.96$） | 有効ランク `23.99 / 24.0`；未知ホールドアウト合成 `96 / 96`（`100.0%`）；多言語コールグラフ・モジュール `35 / 35`；偽の受諾 `0` | コールド `RepoFormJepa` 合成あたり**正味動的 `0.357 J`** / 総量 `3.619 J`（ドリフト `0.00%` `PASS`；`G0` 正味動的の **`38.9M×`**） | `FormJEPA-v1` で `474.8 mJ`（$k=16$、`RAPL` コア）；`FormEBM-v2` で `47.09 mJ` | `500,000 µJ`（`0.5 J` `est_j`） |
| **`G4` · ローカル量子化 / 三値モデル** | リプレイゲート背後のパック化整数 / `LUT6` 支援ローカル `0.5B-35B` モデル（`AirMoL`、`Ternary-Bonsai-2-27B`、`Qwen 3.6 35B-A3B`） | シングルショット `H15` で `27 / 40`；`BigCodeBench v0.1.3` で `90.62%`（破損コミット `0.0%`） | `300` クエリ `Zipf(0.85)` ストリーム全体で `13.27 J`（コールド `Inkling-2-Mini` の `396.27 J` より `29.86×` 低減、Thor `@ 6a22dee`） | ローカル `35B` コールド修復提案あたり `84.25 J`（M5 Max `IOReport`） | `5,000,000 µJ`（`5 J` `est_uj` 参照定数） |
| **`G5` · フロンティア・エスカレーション** | 未網羅ミスに対してのみ厳格に起動され、その後 `G0` へと結晶化されるマルチターン・チェッカー誘導型フロンティア提案者（`H15-Iterative`、`max_turns = 5`） | 残余閉包 `40 / 40`（`100.0%`）（`Claude Opus 5.5` および `Sonnet 5.5`、矛盾 `0`）；`Zipf(0.85)` フロンティア呼び出し `16.67×` 削減 | リモートクラウド受電端では未計測（`measured_j = null`） | ローカルハーネス・カウンタのみ；リモートデータセンターは `unmetered` | 単純プロンプト `864 J` [26] からエージェント型セッション `10^4-10^5 J`（`est_j` [4, 5]） |

このカスケードの構造的基盤は、**`5,393` 個のLean `4.36.0` 定理定数**（`f87d6af2` の `openIE-dev/rce` における `T1` から `T63` にわたる `1,264` 個のソース宣言であり、隔離されたLinux `bubblewrap` コンテナ内部で **`6 / 6` すべての独立した証明カーネル**（`lean4lean`、`nanoda`、`con-leche --verified`、`con-ron --verified`、`leanchecker --paranoid`、および `Lean v4.36.0`）により、`sorry` `0` 件、`opaque` `0` 件、失敗 `0` 件で全会一致で受諾）、**`2,221 / 2,236` 件の合格適合性テスト**（失敗 `0` 件）、ならびにネイティブな `x86-64`、`aarch64`、スタンドアロン静的Linux `RV64IM` `ELF64`（`qemu-riscv64` 下で `20 / 20` バイト完全一致）、および `wasm32` バイナリを出力するゼロLLVMの**4-ISAソブリン・コンパイラ・バックエンド**によって機械検査されている [18, 19, 34]。

<div id="43-four-structural-leverage-points-where-the-engineering-dent-lives" class="anchor-alias" aria-hidden="true"></div>

### 4.3 4つの構造的レバレッジポイント（「工学上の突破口が存在する場所」）

第2節、第3節、および第4節を比較することで、4つの具体的な工学的レバレッジポイントが浮かび上がる。いずれもクリーンルームの `RCE` スタック上、あるいはApache-2.0の [Standards Bridge](/standards/)（`Kit #8`、`#9`、および `#10` [35]）を介した主流の `Rust`、`Python`、`TypeScript`、`Wasmtime`、および `OpenTelemetry` リポジトリ上で今日再現可能である。

1. **受諾前の失敗検出と早期アボート（`Kit #8` および `Kit #9`）。**
   自己回帰エージェントが自らの単体テストを作成するかコンテキストを共有する場合、グッドハート型仕様ゲーミング [29] によって空虚な検査が生成され、壊れたAST意味的ミュータントの `199 / 200`（`99.50%`）が受諾されてしまう（`Kit #8` Arm A `@ d036b64`、`Signed Provenance · Self-Checked`）。**コンテキスト隔離（`Spec ⊥ Impl`）に加えて `100%` AST Mutant Kill Gate**（`Arm C`：`SPEC_VACUOUS_REFUSED` により弱い仕様を拒否）を強制することで、流出する偽の受諾は **`0 / 200`（`0.00%`、厳密な95% Clopper-Pearson区間 `[0.0000, 0.0183]`）**へと抑え込まれる。このゲートをループ内の文脈自由文法および型トークン・マスキング（`Arm D`）と組み合わせることで、**構文/型の無駄なトークンが `100.0%` 排除され（`298,175 -> 0`）**、意味的な偽の受諾は `0 / 800` に保たれ、検証速度は **`44.19×` 高速化**し（`570.5 µs -> 12.9 µs`）、AMD Zen 5 Linux `RAPL` `reported_j` は **`45.22×` 削減**される（`55,337 µJ -> 1,223.7 µJ`）。実行境界においては、`Kit #9`（`wasm_gate_m3`：`1,882 B`、`#![no_std]`、ゼロ `WASI` の `Wasmtime 50.0.1` スライス隔離ゲート）がウォーム時 **`1.04 µs`（`777.8 µJ` `RAPL` `reported_j`）**でプリコミット検査を強制するとともに、まったく同一の `330,000,004` Wasm燃料を消費する2つのカーネルが物理的なDRAM `RAPL` `reported_j` において **`10.36×` 乖離する**こと（`1.35 J` 対 `14.00 J`）を実証し、命令燃料と並んでハードウェア・シャントおよびカウンタが不可欠である理由を示している。

2. **構造的・モーフィック・メモリ対入力トークン肥大化（`De Bruijn` + `Scholar × JouleDB`）。**
   静的なソースファイルの再読込みに費やされる `~85%` のセッショントークン税 [5] を排除するため、リポジトリ・メモリは生の識別子文字列ではなく*正準的な振る舞いと型付き主張*を索引付けしなければならない。
   - *コードレベル（`E5-Scale` [34]）*：`245` 個のベースプログラムと `500` 個の実行検証済み意味的ミュータントにわたる名前フリーのDe Bruijn位置ハッシュは、**アルファ改名による偽のキャッシュヒット `0 / 500`** を達成し（素朴なAST識別子除去では偽ヒット `150 / 500` = `30.0%`）、ウォームキャッシュ再コンパイルの `reported_j` を **`167.8×`（`clang -O3`）から `448.5×`（`rustc -O3`）**回避する。
   - *仕様および設計根拠レベル（`Kit #10`、`Scholar v93 × JouleDB v0.40.0`、`Signed Provenance · Self-Checked`）*：`10,240` ビット・5軸役割直交ベクトル記号型の**Morphic Claim Basins**（`scholar-jouledb-ppd/1`）が、アーキテクチャ上のアサーション、不変条件、および対立する工学的立場を **`74.90 µJ / distinction`（Linux `RAPL` `reported_j`）**で索引付けし（$N = 2,048$ における `BM25 + 384-d FP32` ベクトルスキャンより `13.30×` 高速かつ `reported_j` が `12.89×` 低減）、`40,960 B` のベイスン・ホログラムと `61,374 B` のコードブックを `3.82 MB` のマルチインデックスより **`37.29×` 少ないメモリ**に格納する。同時に **`JouleDB v0.40.0`（`@ 0ecbd2c`）** は **`67` 形式のユニバーサル・バイナリ・コンテンツ・アドレス指定ストレージ（`CAS`）**、**`FastLanes-1024`**、**`SuRF`（`SURF`）**、**`RoaringBitmap32`（`20.62×` 高速化）**、**`3` テーブル `CDC` `DBSP`（`DBSP_JOIN_SYNC`）**、`LOTUS SEM_CASCADE` 意味的関係演算子、`Extended RaBitQ` 量子化ベクトル検索、**`TPC-H` `SF = 1.0` の `298.9 ms`（`DenseBranch` 幾何平均 `1.50×`、単独勝利 `8` 件）および `SF = 10.0` の幾何平均 `1.34×`（`DenseBranch` `1.52 s`、`16 / 22 < 2.0×`、`Q18: 0.91×` 勝利）**、**`8 / 8` `PG18` `OLTP` 完勝（`20.9k TPS`）**、ならびに **`132` 個の `MCP` ツール**（`visionOS` + `.mcpb` + `7` `SDK`）を、**`Commons Scholar v93`（`v0.67.0 @ 3ac6b9b`）**（**`78` 個の `MCP` ツール**、ライブ公開の [`threebody`](https://scholar.askdavidc.ai/threebody)、[`quantum`](https://scholar.askdavidc.ai/quantum)、[`standards`](https://scholar.askdavidc.ai/standards)、[`substrate`](https://scholar.askdavidc.ai/substrate)、[`silicon`](https://scholar.askdavidc.ai/silicon)、[`fabric`](https://scholar.askdavidc.ai/fabric)、および [`cospan`](https://scholar.askdavidc.ai/cospan) 観測所、**`13` 個の多言語 `SDK`**、ならびに **`398 / 398` 件の `CDP` 検査**）および **`Wateringhole v0.91.0`（`@ 320bea83`）**（**`221` ツール / `204` 個の `MCP` ツール / `102` アプリ**）と統合している。

3. **プロンプトなしの不整合浮上、`UCB / N64 v2.0.0`（`24` クレート、`350` 文法、および `24/24` オープン標準）閉包、およびサブミリ秒の `Lux` デザインゲート（`cleanroom/spec v1`）。**
   トークンループでプロンプトなしの欠陥発見が失敗するのは、潜在的なバグが暗黙の前提同士が衝突するモジュール間およびデザインからコードへの受け渡し境界に潜んでいるからである [36]。以下の4つの決定的機構は、*人間からのバグ・プロンプトを待つことなく*不整合を浮上させる。
   - *最小基底核、`24` クレート `ucb-hourglass` / `ucb-cospan` / `ucb-fabric` / `ucb-standards` / `ucb-substrate` / `ucb-silicon` / `ucb-quantum` / `ucb-dreaming` / `ucb-arrive` / `ucb-threebody` 閉包、およびゼロトークン `SWE-sweep`（`UCB v2.0.0 @ 26f9f2a`、`24` 個の `#![no_std]` クレート、[`/papers/universal-coding-basis/`](/papers/universal-coding-basis/)）* [51]：`64` 個の直交生成元（`8 × 8` `u64` ビットマスク、`0xffffffffffffffff` を張る `24` 個の正準分子、かつ `6` 個のゼロ公理 `Lean 4.36.0` `OpenIE.BasisOptimality` 定理 + `2` 個の `Kani` ハーネスにより $N \in \{65..68\}$ に対して `17,920` ビット `MDL` 最小と証明済み）にわたりソフトウェアを因数分解し、コンテキスト隔離された `EARS` クルーシブルと組み合わせることで、**`512 / 512`（`100.0%`）**の意味的 `AST` ミュータントを殺傷し（空虚な仕様 `64 / 64` 件を拒否）、**`20` 個のマルチファイル・ワークスペースにわたり `959 µs` で適合率および再現率 `100.0%`** を達成し（`LLM` トークン `0` での `CoW` 自動修復 `12 / 12` 件）、`OFPN` Prolly-Merkle木（`48 B` `FastCDC` 再利用率 `96.0%`）によってGit `diff3` の偽陽性コンフリクト `12 / 12` 件を解消し、`512` 個の `VOPR` Day-30障害シードと `384 / 384` 個の `Cedar` ポリシーポイントを検証し、**Cleanroom の `182` 行 `failure-classes.csv` における未解決の下腰部 `GAP` 全 `4` クラスを閉包**し（`EXTRACT`：`6 / 6` 個の `#![no_std]` `LLBC`/`Form` $\to$ `Lean 4.36.0` ゼロ公理カーネル、`GPUREAL`：`4,352` ビット `[u64; 68]` Kulisch厳密 `IEEE 754` `binary64` スーパーアキュムレータ + 第 `5` のソブリン `WebGPU WGSL` ターゲット `80 / 80` ベクトル + `W-GRP-1..3`、`FFI`：`11`-`ISA` `{32b, 64b} × {LSB, MSB}` ワイヤ整合性 + `T6-FfiSliceCap`、および `PARTITION`：`Cinder` `WAIOS-SLS-ZC1` `48` カット破損コミット `0` 件クラッシュ原子性 + `seL4` `128 µJ` ゼロ `RW`）、**`ucb-cospan v1.1.0`（`@ a443296`）においてコンポーネント間コスパン契約を検証**し（リンク時にMars Climate Orbiterの `lbf·s -> N·s` およびAriane 5オーバーフローを捕捉する `7` 基本 `SI` 次元・スケール・エンベロープ・コスパン、密輸 `4 / 4` 件を阻止する `Vest` ワイヤコーデック、バグ `4 / 4` 件を捕捉する `WIT` 線形 `own<R>`/`borrow<R>` ハンドル、`22` 降格状態にわたる `JouleContract v0.8.0`、`wca.commit.v1` + Simon-Kadane + `AP2 SD-JWT` / `x402 v2`）、**`ucb-fabric v1.2.0`（`@ 478b769`）において `R1`-`R5` ファブリック・プレーンを認証**し（Liu-Laylandフロア `ppb` + `Zephyr`/`seL4` + `1 kHz` `WCET` 提案者拒否 `R1`、バリアエポック競合証明器 `R2`、`64 B`/`128 B` 偽共有および `SRAM` バンク競合解析器 `R3`、グレイコード `CDC` + `ISO/TS 15066` および `EU 2023/1230` ロボットセル認証 `R4`、Lee-Messerschmitt `SDF` + `22` ファブリック配置 + `4` 件の `Thor` `TI INA3221 != TI INA238` シャント・レシート `R5`、`Q16.16` `HierFormJepa` `R-PROPOSER` エアロック、サブ `16 ms` 編集時 `LSP`、レールシャント専用ゲート `R-PRICE-1` / `R-BUDGET` / `R-DEPS`）、**`ucb-standards v1.3.0`（`@ c8c3f22`）+ `ucb-substrate v1.4.0`（`@ ab428fa`）において Transaction Science オープン標準 `24 / 24`（`100%`）すべてを閉包**し（浮動小数点・ブール値・nullフリーの `JCR-1` `CBOR` ベクトル `7 / 7` 件、`JouleSpec v0.3`、`JCP v0.3`、`JoulePlan v0.1`、`11` サーフェス `JouleTable` バインディング、Cleanroom `Plant2`）、**`ucb-silicon v1.5.0`（`@ 1531882`）へと検証を引き継ぎ**（`fpos` `UEFI`/`seL4` `HardwareGraph`、フェーズ6 `Liquid Silicon` `9 / 9` ゼロビット・ターゲット、`VAULT16` `64 KB` `14` バンク `7,168` スロット `LUT6` ウォッチ `SRAM`、`SKY130A`/`UCIe 2.0`/`RaBitQ` 安全性、および `400 / 400` 個の `cleanroom/spec v1` `canon_json` 浮動小数点ベクトル）、**`ucb-quantum v1.6.0`（`@ 09e0b85`）において量子・ポストレイアウト `SPICE`・Landauer階層結合ゲートを封印**し（`wai-quantum` `DEM` パリティ `wai:fault-cnf/1` + `surface:3/z/3` $d = 3$ [`1,335` 追加]・`bb:72/z/6` $d = 6$ [`4.7M`]・`bb:72/x/6` $d = 6$ [`4.1M`] にわたり `RAT` ステップを拒否する `#![no_std]` `RUP` `LRAT` フォールト距離証明書 + `QIR` `6` 演算 `PPM` リーダ；ポストレイアウト `46,918` `MOSFET` `SkyWater 130 nm` `GDSII` + `OpenRCX SPEF` [`2,296` ネット] `BSIM4` `ngspice-47 KLU` `SPICE` [`9,061 ps` スラック、`43 pJ/vec` `est_j`]、`QCM6490` `HVX` `4×128 B` `DMA-BUF`、`5` ベンダ $f = 2$ `BFT` クォーラム [`waiOS-H65` `43`-`PD` `seL4`、`20` `Lean` + `6` `Kani`]、および `Bonsai-1.7B` `CEGIS`；`10,000` サンプル `PRNG` ファジングが偽合格する `64` ビット `QF_BV` ニードル・トロイ反証 [`x == 734_921_107`] + `SynSense Xylo SYNS65302` `CUBA-LIF`；`joule-moq` `2×` ライブ `HTTP` イグレス窓、`MIH` `13` テーブル `256` ビット・ルーティング、`300` ケルビンLandauer倍数効力 $E / (b \cdot k_B T \ln 2)$ [$E \ge 0.5 \land F \ge 0.25 \implies$ 表4 `21` 言語 `selected21`]、`8` 階層結合則 `strata_mask(composed) == strata_mask(a) | strata_mask(b)`、および $O(1)$ 増分到着再スコアリング）、さらに **`ucb-dreaming v1.7.0 @ d1e96a2`、`v1.8.0 @ 37af56b`、`ucb-arrive v1.9.0 @ ee516a5`、および `ucb-threebody v2.0.0 @ 26f9f2a` にわたる Wave-15 閉包を完結させる**（`FDM-6TIER-v1`、動的 `PEC`/`ZNE`、耐放射線 `12T DICE` + `TMR` + `10-Yr EM`、ベアメタル `DMA`/`IOMMU`、`300` Pictureシャード [`/data/dreaming-v1-7-conformance.json`](/data/dreaming-v1-7-conformance.json)；`11` ソート上の `256 B` パック化 `BondWord(u32)`、`BOND-F3` ミュータント殺傷 `144 / 144`、`Austral`/`Ezhil`/`Nadeshiko`/`Alusus`/`PARI/GP`/`FORM`/`Cadabra` にわたる `270 / 270` Constellation到着閉包、`Landed(m, L)` 往復 `144 / 144`、ゼロ公理Lean `4.36.0` モジュール `4` 個、`D410-D412` `bb:144` `Relay-BP` + `CAUGHT` `wai/falsify` パッチ `26 / 26` 件 [`/data/bonding-arrive-v1-9-conformance.json`](/data/bonding-arrive-v1-9-conformance.json)；ならびに測定済み文法 `350` 個、Fleming-Wallace幾何平均Landauer `v3` `selected23` [`/data/landauer-v3-40.jsonl`](/data/landauer-v3-40.jsonl)、Felleisenマクロ表現力カーネル、`TBS-F1..TBS-F6`、`apm:128` $d=6$ 置換符号、`Pelagos` 3ウェイMcNemar、qudit疎Weyl + 1次元 `OTOC` + Glynnボソン・サンプリング、および `D424` `picture-dct/2` 整数 `JPEG` `IDCT` [`252 / 253` top-1、偽一致 `0 / 47`] [`/data/threebody-v2-0-conformance.json`](/data/threebody-v2-0-conformance.json)）。
   - *中立的な決定的デザイン制御プレーン（`Lux` `lux-gate`、Rustクレート `5` 個、テスト `185 / 185` 件 + `ucb-surface v0.8.0`）* [51, 52]：プロンプトから画面を生成するツール群における `36%` の `AI` `UI` デザインシステム違反率に対処するため、`lux-gate` は `W3C DTCG` `JSON`、`DESIGN.md`、Figma、Penpot、および `Google A2UI 1.0`（`zeroArbitraryHtml: true` + `95%` Wilson / Wald `SPRT`）の出力を**LLM呼び出し `0` 回・`~309 µs / screen`** で検査し、クリーンなゴールデン画面での**誤ブロック `0 / 50` 件**、**欠陥画面の捕捉 `50 / 50` 件**、**決定的自動修正 `94.3%`**、`7` つのビューポートにわたる `WCAG 2.2 AA/AAA` および `EAA` コントラスト検査、`64 / 64` の `RLS` ローカルファースト同期プローブ、ならびに `OASIS SARIF 2.1.0` `PR` ゲートを達成する。
   - *編集時リプレイ・ゲーティング（`/constellation/` 内の `src/editor_loop.rs`、`ucb-fabric` 編集時 `LSP`）および静的モジュール間検査（`GE-H6` [37]）*：`52` 回の編集から成るRustプロトタイプ・トレースおよび `ucb-fabric` のサブ `16 ms` 編集時 `LSP` スイート（`lsp_edit_time_zero_escaped_errors_verified = true`）において、欠陥編集は編集時に即座に棄却され、`51` 件の編集は `G0` ルックアップ（解析的 `est_j` 平均 `20.2 µJ`）で解決され、**流出する実行時エラーは `0` 件**となる。また、明示的な `Form` マニフェストの検査により、注入された `130` 件のモジュール間インターフェース障害の **`98.46%` を捕捉**する（構文解析単独の $F_1 = 0.1159$ に対し $F_1 = 0.9922$）。
   - *非裁定型の矛盾保全（`JouleDB` `non_arbiter = true`）*：モーフィック・ベイスンは対立する立場のペア `128 / 128` 件をそのまま保全し（結合分離度 `+61.18σ`、`truth.lock` 矛盾フラグ `5` 件、`579 B` の `IETF RFC 9052 COSE_Sign1` レシートに署名）、相反するリポジトリ不変条件を解決のために即座に浮上させる。

4. **縮小し続けるニューラル残余を備えた決定的スパイン（`lut-adapt v4.0 @ ac0346b`、`JouleOS waiOS-H65 @ db58d86 / 0166305`）。**
   受諾された解が `G0`-`G2` ティアへと結晶化していく $N$ 件のリポジトリ・タスクのストリームにおいて、タスク $n$ が過去に受諾されたコンピテンスによって網羅される確率を $f(n) \in [0, 1)$ とする（Zipf($s$) ワークロード分布のもとでは、$f(n)$ はライブラリ規模とともに単調に増加する）。ステップ $n$ における期待エネルギーは次の通りである。

$$
\mathbb{E}[J_n] = f(n)\,\bigl(J_{G0} + J_{\text{gate}}\bigr) + \bigl(1 - f(n)\bigr)\,\bigl(J_{\text{propose}} + J_{\text{gate}}\bigr)
$$

   テレメトリ区分を厳格に分離したまま評価すると（`TI INA3221 != TI INA238`、異なるシャントIC間で決して合算しない）、`@ 258cbb11` および `ucb-fabric @ 478b769` のJetson AGX Thor物理 `TI INA3221` 直流シャント（`measured_j`）上では、コールド `RepoFormJepa` 合成の $J_{\text{propose}}$ が正味動的 `0.357 J`（`357.26 mJ/act`、総量 `3.619 J`）であるのに対し、$J_{G0}$ は正味動的 `9.17 nJ`（総量 `0.164 µJ`）であり、ひとたび受諾されれば**動的 `measured_j` が `38.9M×` 低下**する。下方コンパイルをさらに推し進めた `lut-adapt v4.0`（`openIE-dev/lut-adapt-ai @ ac0346b` [21]）は、`16` バンク・`64.00 KB` の `VAULT16` `Beneš-LUT6` `SRAM` ボールト内（ソース覗き見 `0` 件）での公開dev分割 `183 / 183` 件および多重摂動結晶化 `ARC-AGI-3` リプレイ `1,464 / 1,464` 件、`1.00 GB` の `enwik9` で `< 159 MB` の壁を破る全5ティア `LTCB` 第1位の可逆圧縮（`MoL-LTCB-CM11`：**`158.85 MB` = `1.2708 bpb`**）、ビット完全一致の **`36` ファブリック `waiOS` 適合性**、および **`lut-adapt` 6カーネル `Lean 4.36.0` 定理 `226` 個**を実証している。一方、`JouleOS` **`waiOS-H65`（`@ db58d86` / `0166305`** [38]）は、GC最小化された **`3.81 MiB` の `seL4` イメージ**内部に **`43` 個の保護ドメインと `3` 個の仮想マシン**を隔離している（CapDLオブジェクト `1,323` 個、**ゼロ書込みパッシブゲート `28` 個**、**`12 / 12` デュアルブート実行にわたるコールドリブート `744 / 744` ラウンド**、Ring-0ドライバ/TLS/JSON/Ed25519 `LoC` `0` 行、ゼロコピー `QCM6490` `DMA-BUF` `3` グラフ `QnnContext` `2.09×` 高速化 + `Alif E7` `10` 段 `Vela` + ハードウェア `TSN` `QoS` 窓、および**Quad-Stack `115` 個 / 合計 `189` 個の `WaiosProofs` 選択公理フリー `Lean 4.36.0` 証明**）。

---

<div id="5-the-software-factory-ai-to-ai-co-work-dark-long-working-agents-and-the-researchsearchcoding-triad" class="anchor-alias" aria-hidden="true"></div>

## 5. ソフトウェア・ファクトリ、AI間協働、ダーク長時間稼働エージェント、および研究・検索・コーディングの三位一体

単一の対話型エディタ提案から産業規模のソフトウェア工学へと自動化をスケールさせると、単一ターン・ベンチマークが捨象している4つのシステムレベルの領域が露わになる：(i) マルチステーション型の**ソフトウェア・ファクトリ**、(ii) 専門エージェント間の**AI間協働（AI-to-AI co-work）**、(iii) 無人稼働する**ダーク長時間稼働自律エージェントおよびコーディング・エージェント**、そして (iv) **研究・検索・コーディング**の間の閉ループである。

![研究、検索、およびAI間バイナリ協働の三位一体が、286個のConstellation文法、6ギアカスケード、ゼロLLVM 4-ISAロワリング、およびダーク無人G0結晶化にわたる8段階ライフサイクル・パイプラインを駆動するソブリン・ゲートファースト・ソフトウェア・ファクトリのアーキテクチャ図（クラウド自己回帰トークン・ファクトリとの対比）。](/figures/software-automation-pipelines/factory-lifecycle-sovereignty.svg)

*図3. ソフトウェア・ライフサイクルの全8段階にわたるソブリン・ゲートファースト・ソフトウェア・ファクトリのシステム・アーキテクチャ。研究・検索・コーディングの三位一体、型付きバイナリAI間協働、レガシー文法の持ち上げ、および無人の長期ホライズン結晶化を統合している。[PNG版](/figures/software-automation-pipelines/factory-lifecycle-sovereignty.png) も提供されている。*

<div id="51-from-industrial-software-factories-to-lights-out-gate-first-production" class="anchor-alias" aria-hidden="true"></div>

### 5.1 産業用ソフトウェア・ファクトリから無人ゲートファースト生産へ

標準化されたツール群、再利用可能な検証済みサブアセンブリ、および規律ある検査ステーションによって仕様を動作するソフトウェアへと変換する**ソフトウェア・ファクトリ**という工学的ビジョンは、1968年のNATOソフトウェア工学会議におけるBemerとMcIlroy [41]、日立ソフトウェア工場（1969年）、およびCusumanoによる産業用ソフトウェア・ファクトリの比較研究 [42] にまで遡る。2025年から2026年にかけて、一方の端で自然言語のチケットを受け取り、人間のコードレビューなしにもう一方の端でプルリクエストをマージすることを目指した自律型LLMパイプラインを中心として、「ダーク」すなわち「ライトアウト（無人消灯）」ソフトウェア・ファクトリが再浮上した。

統計的工程管理（`SPC`）は、なぜ*ゲートを持たない自己回帰トークン・ファクトリ*がパイプライン深さとともに急速に劣化するかを説明する。あるファクトリが $K$ 個の逐次ステーション（要件分解、スキーマ移行、バックエンド合成、API配線、テスト生成、デプロイメント・スクリプト作成）を連鎖させ、無制約な各確率的ステーションがそれぞれ独立に確率 $\epsilon_1 = 1 - p > 0$ で微細な意味的欠陥を混入させると仮定する。すべてのステーション境界に独立かつ高い検出力を持つ受諾述語が存在しない場合、エンドツーエンドの無欠陥歩留まりは指数関数的に減衰する。

$$
Y_{\text{ungated}}(K) = \prod_{i=1}^{K} (1 - \epsilon_i) \approx (1 - \epsilon_1)^K
$$

ステーションあたりの信頼性を楽観的に $1 - \epsilon_1 = 0.98$ と見積もってさえ、$K = 100$ ステーションの自律ビルドのクリーンな出力歩留まりは $0.98^{100} \approx 13.26\%$ にすぎない。さらにファクトリの単体テストが同一のモデルコンテキスト内部で共同作成される場合（`Kit #8` Arm A、ミュータント流出率 `99.50%`）、壊れたアセンブリは検知されないまま下流へと通過していく。これとは対照的に、**ゲートファースト決定的ソフトウェア・ファクトリ**は、*すべての*ステーション境界にコンテキスト隔離された受諾ゲート（`Spec ⊥ Impl` + `100%` AST Mutant Kill Gate：`Kit #8` Arm C/Dで流出ミュータント `0 / 200` および `0 / 800`、ならびに `Kit #9` における `1,882 B`・`1.04 µs` の `wasm_gate_m3` スライスゲートとの対）を介在させつつ、受諾されたサブアセンブリをコンテンツ・アドレス指定の `G0` モジュール（`@ 258cbb11` において `CapSandbox` 標準ライブラリ閉包 `1,280 / 1,280`）へと結晶化させる。欠陥は下流の $K$ 段階にわたって複合増幅するのではなくステーション $i$ においてマイクロ秒単位で局所的にアボートされ、反復されるファクトリのサブアセンブリは `9.17 nJ`（`INA3221` 正味動的 `measured_j`）の `G0` 下限で実行される。

<div id="52-ai-to-ai-co-work--transcript-chatter-vs-thresholded-binary-quorum" class="anchor-alias" aria-hidden="true"></div>

### 5.2 AI間協働：トランスクリプトのおしゃべり対閾値付きバイナリ・クォーラム

現代のコーディング・ハーネスは、マルチエージェント・チーム（プランナ、リトリーバ、コーダ、テスト作成者、セキュリティ・レビュア）間で作業を分割する傾向を強めている。従来のフレームワークでは、**AI間協働**はエージェント間の通信（ワイヤ）プロトコルとして人間可読な `UTF-8` Markdownや `JSON` のチャット・トランスクリプトを使用する。この選択は2つの深刻な税を課す。

1. **シリアライズおよび再トークン化のインピーダンス。** [*「AI」は人間の言葉を読む（"AI" Reads Human）*](/papers/ai-reads-human/)（`Measured`、Apple Silicon `L2`/`L3` `reported_j` [43]）において `34` ワークロードおよび `170` 計測ウィンドウにわたり定量化されている通り、型付き機械状態を冗長な `UTF-8` テキストへシリアライズし、エージェント間のホップごとにそれを構文解析して再トークン化することは、ゼロコピーのバイナリフレームに比べて何桁も多くのプロセッサ時間と `reported_j` を消費すると同時に、協調する $M$ 体のエージェントにわたって $O(M \cdot T_{\text{ctx}})$ のコンテキスト・プリフィル肥大化を増幅させる。
2. **相関した幻覚とグッドハート型談合。** 協調するエージェント同士が無制約な自然言語の根拠説明を共有すると、提案者からの説得力ある思考連鎖の散文が下流の批評エージェントにバイアスをかけ、誤った前提を受け入れさせてしまう。

AI間協働を逆転させるアプローチは、チャット・トランスクリプトを**閾値付き信号外部化および型付きバイナリ・エンベロープ**（[*The Communication Tool Avalanche*](/papers/communication-avalanche/) [22] および `Kit #9` [35]）へと置き換える。

- **ゼロコピー型付きワイヤ・エンベロープ**：エージェントは、正準De Bruijnハッシュ、反例証人（witness）、および型付き状態差分を、`FlatBuffers`（`161.0 B`、署名なしゼロコピー読取り `0.65 µs`）、`WAI1`（`128.0 B`、`76.8 µs`）、または `IETF RFC 9052 COSE_Sign1` レシート（`144.7 B`：`371.6 B` の `JSON` 比でワイヤバイト数 `-61.1%`、Zen 5 `RAPL` `reported_j` `-5.1%` 低減）の内部で交換する。
- **イベント駆動型クォーラム・ラチェット（`CTA-T1..T45` および `DES-10`）**：6カーネル検査済みのLean `4.36.0` 定理 `45` 個（`sorry` `0` 件）および `5` 台のハードウェアホスト（`CTA-E4`）にわたり機械検査されており、閾値付きイベント駆動型ハンドオフは**空ポーリング起動 `0` 回**のまま **Jetson AGX Thor `VDD_CPU_SOC_MSS` 上で `927.30 µJ / edge`（`TI INA3221` `measured_j`）**で実行される。`10` 専門陣営による `DES-10` 合成ベンチマーク（`CTA-E5`）では、構造化されたマルチエージェント協働は単独の専門陣営の **`<= 49 / 100` に対して `98 / 100` の検証済み合格**を達成し、閾値なしのブロードキャスト・ループと比較して **`9.26×` から `26.87×` 高いThor `measured_j` ジュールあたりコヒーレンス（Coherence-per-Joule）**と **`75,374×` 低い `measured_j` ハンドオフ・オーバーヘッド**を実現している（`Measured`、`Signed Provenance · Self-Checked` [22]）。
- **厳格な役割直交性（`Proposer ⊥ Specifier ⊥ Gatekeeper ⊥ Memory`）**：協働するエージェントが共有された散文の中で自らの出力を採点することは決してない。提案者は候補 `Form` またはパッチを出力し、独立した仕様記述者はミュータント検査済みの義務を出力し、決定的ゲートは二値判定と最小反例を返し、モーフィック・メモリは意見の不一致をそのまま保全する（`non_arbiter = true`）。

<div id="53-dark-long-working-autonomous-agents-and-coding-agents" class="anchor-alias" aria-hidden="true"></div>

### 5.3 ダーク長時間稼働自律エージェントとコーディング・エージェント

無人で動作する**ダーク自律コーディング・エージェント**（数時間から数日間にわたるリポジトリ移行、継続的なファジングと修復キャンペーン、あるいは夜間の機能実装を任されたバックグラウンド・ワーカ）は、ステートレスなトークンループにおいては複合する3つの理由から破綻する。

1. **コンテキストウィンドウの腐敗とプレフィックス汚染。** ツール出力、スタックトレース、および失敗した差分が何百ターンにもわたって蓄積するにつれ、アテンションの信号対雑音比は急激に劣化する。制御された二峰性ストリーム・ストレステスト（`lut-adapt` `LA-36` [21]）において、小規模な自己回帰モデル（`uLM-28M` から `Qwen3-0.6B`）は **`93.75%` のプレフィックス汚染による精度崩壊**を起こすのに対し、`5,984 B` の決定的 `Wearable-MoL` ルックアップ・スパインは、状態遷移がスライディング・プロンプト履歴ではなく正準的な構造キーによって索引付けされるため、**プレフィックス汚染 `0.00%`** を示す。
2. **稼働中ワークスペースおよびデータベースの破損。** ステートフルなシェル呼び出しや `CRUD` ツール呼び出しを実行する長時間稼働エージェントは、軌跡の途中のステップが失敗した際に、中途半端に適用された編集や破損したテスト状態を日常的に放置する。3ターンのステートフルな `MCPMark` `CRUD` ワークフロー `24` 件（`lut-adapt` `LA-73` [21]）において、保護なしのエージェント実行は **`75.00%` のライブ・サンドボックス状態破損**を引き起こしたのに対し、決定的なコピー・オン・ライト（`CoW`）トランザクション・ロールバックをWave-2冪等 `LUT6` 重複排除（重複排除演算 `576` 回、クリーンな `CoW` ロールバック `18` 回）と組み合わせることで、Jetson Thor `INA238` `VIN` `measured_j` を低減させつつ（`1.3840 J -> 1.0858 J`）、**ライブ状態破損 `0.00%`** を達成した。
3. **再試行ストームによる電力暴走。** [*目標を保持するエージェントの熱力学的限界と最適テンポ*](/papers/agency/) [44] において導出されている通り、自律ループをその最適検証テンポを超えて駆動すると、目標完了を前進させることなく未検証の再試行に暴走的なエネルギーを浪費することになる。

堅牢なダーク・コーディング・エージェントは、プロンプト履歴による状態管理を4つの決定的機構へと置き換える：(i) **追記専用 `SHA-256` イベントログ・チェックポイント $D$**（`RCE` `Form`）、(ii) **マークル化されたファイル横断ワークスペース・スナップショット**（`RCE-VC v0.2.0 @ d05887df`：M5 Max `L3` `reported_j` `317-365 µJ` での `split_workspace` `G1` 依存閉包）、(iii) **エピソード単位の明示的な `Wasmtime` 燃料およびハードウェア・ジュール予算**、ならびに (iv) `G0` / `LUT6` ボールトへの**継続的なオンライン下方結晶化**である。長期ホライズン・ベンチマークにおいて、このアーキテクチャは `Vending-BALROG` 上で **`1,000` ステップ（`16,000` 状態遷移、不変条件違反 `0` 件）にわたる生存率 `100.0%`**（全ステップの `99.82%` を `LUT6` から直接提供、`Z3` より `128.61×` 高速、Thor `INA3221` `measured_j` で `8.75 µJ/op`、`LA-62`）および **`256` ステップのマルチフィジックス・ホライズン生存率 `100.0%`**（`LUT6` 比率 `99.22%`、未コンパイル `Z3` より `1,332.6×` 高速、`LA-48`）を維持している [21]。

<div id="54-the-epistemic-triad--interplay-of-research-search-and-coding" class="anchor-alias" aria-hidden="true"></div>

### 5.4 認識論的三位一体：研究、検索、およびコーディングの相互作用

現実のソフトウェア工学は孤立したコード出力では決してなく、**研究（Research）**、**検索（Search）**、および**コーディング（Coding）**にわたる閉じた認識論的ループである。

| 認識論の柱 | ソフトウェア・ライフサイクルにおける役割 | トークン単独スタックにおける失敗 | 決定的・モーフィックな実現（`Signed Provenance · Self-Checked`） |
|---|---|---|---|
| **1 · 研究（Research）**（*何が既知であり健全か？*） | 設計前にアルゴリズム、定理、標準規格（`RFC`）、過去の失敗例、および計算量限界を調査する | モデルが学習カットオフ時点で凍結されたパラメータ記憶やノイズの多いWebスニペットに依存し、壊れたパターンを暗黙のうちに再発明する | **`Commons Scholar v93`（`v0.67.0 @ 3ac6b9b`）**（`31,300+` 件の収録およびオープンアクセス文献 `227,408+` 件にわたる索引付け済み逐語主張 `272,400+` 件、**`78` 個の `MCP` ツール**、ライブ公開の [`threebody`](https://scholar.askdavidc.ai/threebody)、[`quantum`](https://scholar.askdavidc.ai/quantum)、[`standards`](https://scholar.askdavidc.ai/standards)、[`substrate`](https://scholar.askdavidc.ai/substrate)、[`silicon`](https://scholar.askdavidc.ai/silicon)、[`fabric`](https://scholar.askdavidc.ai/fabric)、および [`cospan`](https://scholar.askdavidc.ai/cospan) 観測所、**`13` 個の `SDK`**、**`398 / 398` 件の `CDP` 検査**）+ **`MathGround v82.0.0`（`@ 741afa4`、`HMI` `10.6`、`512` 個の `MCP` ツール、`1,032` ピラー、`356` ウェーブ、`81` ゲート、`570` 個の6カーネル `Lean` 証明）** + **`Wateringhole v0.91.0`（`@ 320bea83`、`221` ツール / `204` 個の `MCP` / `102` アプリ）**が自動化された§6先行技術事前検査を、`RCE` `5,393` 個、`WaiosProofs` `189` 個、`lut-adapt` `226` 個、および `Universal Coding Basis v2.0.0` `16` 個の `Lean 4.36.0` モジュール/証明とともに実行 |
| **2 · 検索（Search）**（*このリポジトリおよび領域に何が存在するか？*） | 振る舞い上の厳密な等価物、コールグラフ依存関係、アーキテクチャ制約、および相反する仕様を特定する | 語彙的な `grep` は改名されたクローンを見逃す；`BM25 + FP32` コサインRAGは否定表現を曖昧にし、矛盾を平均化して消し去り、`~85%` の静的ファイルをコンテキストへ流し込む | **二重の構造的 + モーフィック・インデックス**：(a) De Bruijn名前なしコードハッシュ（改名衝突 `0 / 500`、`E5-Scale`）+ **`Pattern-Lang` Wave 9（`PLZ22` `1.8377 bpb`）**不変条件発見；(b) **`JouleDB v0.40.0`（`@ 0ecbd2c`）**（**`67` 形式ユニバーサル・バイナリ `CAS`**、**`FastLanes-1024`**、**`SuRF`（`SURF`）**、**`RoaringBitmap32`（`20.62×` 高速化）**、**`3` テーブル `CDC` `DBSP`（`DBSP_JOIN_SYNC`）**、`LOTUS SEM_CASCADE`、`Extended RaBitQ`、**`TPC-H` `SF = 1.0` `298.9 ms`（`DenseBranch` 幾何平均 `1.50×`、`8` 勝）および `SF = 10.0` 幾何平均 `1.34×`（`DenseBranch` `1.52 s`、`Q18: 0.91×` 勝利）**、**`8 / 8` `PG18` `OLTP`（`20.9k TPS`）**、**`132` 個の `MCP` ツール**）+ `10,240` ビットMorphic Claim Basins（`74.90 µJ / distinction` `RAPL` `reported_j`、矛盾保全 `128 / 128`、`non_arbiter = true`） |
| **3 · コーディング（Coding）**（*合成、ゲート制御、およびロワリング*） | 仕様 + 検索された不変条件を、対象ハードウェア全体にわたる検証済み実行可能遷移へと変換する | 編集のたびに表層構文を1トークンずつ再生成；共有コンテキストでのミュータント流出 `199 / 200`；`AI` `UI` デザイン逸脱 `36%` | **`/constellation/`（`855/855` Linguist、`350` 文法）+ [`Study #35` `candidate L*_φ`](/papers/ideal-language-derivation/) + `UCB / N64 v2.0.0 @ 26f9f2a`（ミュータント殺傷 `512/512`、`BOND-F3` `144/144`、`24` 個の `#![no_std]` クレート、`24/24` オープン標準、`ucb-threebody` Landauer `v3` `selected23` & `BondWord(u32)` 結合）+ `Lux`（`~309 µs/screen`、自動修正 `94.3%`）+ Cleanroom習熟スイート（[`Study #33`](/papers/formulaic-mastery-dreaming/)、[`Lab #19`](/tutorials/?lab=lab-19-formulaic-dreaming-lut)、[`Lab #22`](/tutorials/?lab=lab-22-ucb-v1-6-quantum-landauer-bonding)、[`Lab #23`](/tutorials/?lab=lab-23-ucb-v2-0-threebody-arrive-lstar)、[`/physical/`](https://cleanroom.openie.dev/physical/) ロボットマインド + [`flowRS`](https://cleanroom.openie.dev/flowrs/) ゲート、`Kits #20-#25` [51, 52]）**：残余ミスを一度だけ合成し、`5` ターゲット + `11` `ISA` + `14` 個の `Liquid Silicon` ターゲットへロワリングし、`cleanroom/spec v1` / `COSE_Sign1` レシートを検索および研究へと書き戻す |

研究、検索、およびコーディングがコンテンツ・アドレス指定の `BLAKE3` / De Bruijn識別子と `scholar-jouledb-ppd/1` `COSE_Sign1` レシートを共有するとき、解決されたすべてのバグや否定的な反証事例が即座にリポジトリ検索と組織的研究を強化し、ソフトウェア保守を記憶を持たないコストの底なし沼から、蓄積型のコンピテンス・ラチェットへと変貌させる。

---

<div id="6-global-enterprise-legacy-maintenance-and-sovereign-code-governance" class="anchor-alias" aria-hidden="true"></div>

## 6. グローバル企業のレガシー保守とソブリン・コード・ガバナンス

<div id="61-the-global-enterprise-legacy-maintenance-ledger" class="anchor-alias" aria-hidden="true"></div>

### 6.1 グローバル企業のレガシー保守台帳

グリーンフィールド（新規開発）のトイ・アプリのみで自動化パイプラインを評価することは、世界のエンジニアリング労働力や企業のIT予算が実際にどこへ投じられているかを無視するものである。50年にわたるソフトウェア工学の実証研究および政府監査にわたり、リリース後のソフトウェア保守と進化がライフサイクル・コストの大半を占めている。

- **総ライフサイクル支出の `60%` から `80%+` は保守において発生する。** 産業用ソフトウェア進化に関する基礎的な縦断研究（Lehman [45]；Erlikh [46]；`ISO/IEC 14764` の是正保守、適応保守、完全化保守、および予防保守 [47]）は、初期開発が生涯システムコストのわずか `20%-40%` にすぎない一方、数十年にわたり稼働するエンタープライズ・システムでは、変化するハードウェア、法規制、依存関係、およびセキュリティ脅威への適応にライフサイクル工数の `80%-90%` が日常的に費やされていることを確立している（`Literature / Reported`）。
- **政府およびミッションクリティカルなレガシー運用（O&M比率 `>75%-80%`）。** 連邦政府の情報技術投資を監査した米国政府説明責任局（`GAO-19-471` [48]、`Filed` 政府監査）は、連邦省庁が**年間約900億ドル超（`~$90B+`）の連邦IT予算のうち `75%-80%` 以上**を老朽化システムの運用および保守（`O&M`）に費やしていることを記録した。これには、`30` 年から `60` 年にわたるドメイン規則が蓄積された `COBOL`、`Fortran`、`PL/I`、`Ada`、`Assembler`、および `RPG` で記述された税務、給付、航空、銀行決済、および防衛のミッションクリティカルな資産が含まれる。
- **開発者の週間労働時間と技術的負債の足かせ（保守比率 `~42%`）。** 数千人のエンジニアを対象とした産業調査（*The Developer Coefficient*、Stripe / Harris Poll [49]、`Company-reported` 調査）は、開発者が**週 `41.1` 時間の労働時間のうち約 `17.3` 時間（`~42%`）**を保守、不良コードのデバッグ（`3.8` 時間）、および技術的負債への対処（`13.5` 時間）に費やしていると報告しており、またConsortium for Information & Software Quality（`CISQ`、Krasner [50]、`Literature / Reported` 経済モデル）は、米国におけるソフトウェア品質不良の年間コストを**2兆4,100億ドル（`$2.41 trillion`）**、蓄積された技術的負債の元本を**1兆5,200億ドル（`$1.52 trillion`）**と推計している。

自己回帰トークンループは構造的な理由からレガシー・エンタープライズのモダナイゼーションを苦手とする。レガシー言語（`COBOL`、`PL/I`、`RPG`、`VHDL`、`Fortran`、組込み方言の `C`）はWeb事前学習コーパスにおいて過小代表されており、重要な業務上の不変条件はdocstringではなく固定小数点10進意味論（`COMP-3` パック10進数）やプログラム横断のバッチ状態の内部に暗黙的に埋め込まれており、決済や安全重要制御においては暗黙の `0.01%` の翻訳幻覚すら許容されないためである。

Constellation + `RCE` パイプラインは、レガシー保守に対して統計的ではなく構造的に対処する。
1. **第一級のレガシー文法取込み**：`/constellation/`（`@ 258cbb11`）は、レガシー基盤言語（`COBOL`、`Fortran`、`Pascal`、`Ada`、`Erlang`、`Prolog`、`Verilog`、`VHDL`、さらにコンパイラ・オラクルによる `Mercury` の `HLDS` 持ち上げ `6 / 6` 件）の実文法を意図的に取り込んで検証し、それらを `Rust`、`Python`、`TypeScript`、および `Go` と*完全に同一の `131` 個の普遍的構成要素*へと写像する。
2. **振る舞いおよび決定可能同値性によるゲーティング**：レガシー翻訳（`COBOL` または `C` $\to$ 正準 `Form` $\to$ `Rust` またはネイティブ `ELF64`）は、トークンのもっともらしさによってではなく、取得された実稼働イベントログ $D$ にわたるリプレイ同値性、持ち上げられた仕様に対する `100%` のASTミュータント殺傷、および決定可能な算術フラグメント上の厳密な代数的同値性（`SAP-F3`）によってゲート制御される。

<div id="62-keeping-proprietary-code-sovereign-zero-exfiltration-governance" class="anchor-alias" aria-hidden="true"></div>

### 6.2 プロプライエタリ・コードの主権維持（ゼロ流出ガバナンス）

シリコン設計、航空宇宙・防衛、クオンツ金融、通信、医療、および産業用ロボティクス分野の企業にとって、ソースリポジトリは企業の最も重要な知的財産（クラウン・ジュエル）である。クラウドホスト型の自己回帰コーディング・パイプラインは、プロプライエタリなソースファイル、内部API、スタックトレース、およびセキュリティ脆弱性を外部ネットワーク境界を越えてマルチテナントのベンダ・クラスタへとストリーミング送信することを要求するため、深刻な**コード主権（code-sovereignty）ハザード**を引き起こす：(i) 外部におけるプロンプト/KVキャッシュの滞留とテナント間漏洩の潜在的リスク、(ii) 機密環境、エアギャップ環境、あるいは艦載・工場フロア環境での運用不能性、および (iii) 外部APIの価格改定、レート制限、およびモデル廃止への存立に関わる運用依存である。

プロプライエタリ・コードを **100% ソブリン（主権的）**に保つためには、4つの層にわたってソフトウェア自動化を外部クラウド推論から切り離す必要がある。

1. **エアギャップ対応のローカル `G0-G4` 知能とゼロソース連合学習。** `G0` De Bruijn mmapストア、`G1` `RCE-VC` ワークスペース分割器、`G2` `Z3`/`e-graph` ソルバ、`G3` `FormJEPA` / `RepoFormJepa` 正準世界モデル（パラメータ数 `8.42M`、Thor `INA3221` 正味動的 `measured_j` `0.357 J`）、および `G4` ローカル・パック化整数/三値 `0.5B-35B` モデルは、**外部ネットワーク・ソケットゼロ**のままローカル・ワークステーションまたはオンプレミス・サーバ上で完全に実行される。複数の社内事業部門が協力して `FormJEPA` を改善する場合にも、`4` ノード・ヘテロジニアス `FedAvg`（`@ 258cbb11`：macOS ARM64、Linux Zen 5、Jetson Thor、およびWindows 11 x86-64にわたり有効ランク `23.99 / 24.0`）が*生のソースファイルや識別子を一切共有することなく*コンパクトな重み差分のみを交換する。
2. **ソブリンなゼロLLVMコンパイルとライセンスフリーのシリコン・ロワリング。** `openIE-dev/rce` は外部コンパイラ・クラウドへの依存なしに正準 `Form` をネイティブ `x86-64`、`aarch64`、静的Linux `RV64IM` `ELF64`（`20 / 20` バイト完全一致）、および `wasm32` へと直接コンパイルし、同時に `lut-adapt` は `LLVM MLIR / CIRCT` およびライセンスフリーの `openXC7`（`nextpnr-xilinx` + Project X-Ray：外部へ通信する商用 `EDA` ライセンスサーバ `0` 台）を介してホットな決定ボールトをロワリングする。
3. **マイクロカーネルおよびケイパビリティ・サンドボックスによる封じ込め。** 信頼されないパッチや新たに合成されたパッチは、`CapSandbox`（標準ライブラリ網羅 `1,280 / 1,280`）、`1,882 B`・`#![no_std]`・ゼロ `WASI` の `wasm_gate_m3` スライス・サンドボックス（ウォーム時 `1.04 µs`）、または `JouleOS Horizon H56`（Ring-0のドライバ/ネットワーク/JSONコード行数 `0` 行のまま `26` 個の保護ドメインと `3` 個のVMを隔離する `seL4` ハイパーバイザ [38]）の内部で実行され、自律コーディング・エージェントによる機密情報の外部流出やホスト認証情報の改ざんを防止する。
4. **ソースに関するゼロ知識の暗号学的監査可能性。** `100%` Apache-2.0の `IETF RFC 9052 COSE_Sign1` および耐量子ハイブリッド `JCR-1 v1.2`（`FIPS 204 ML-DSA-44 + Ed25519`）レシートを用いることで、企業は**プロプライエタリなソースコードを1行たりとも開示することなく**、バイナリ・ダイジェスト $H_{\text{bin}}$ が `Spec ⊥ Impl` の `100%` ミュータントゲート、`6` カーネルLean `4.36.0` 検査、およびハードウェア・ジュール限界を通過したことを外部の規制当局や顧客に対して証明できる。

---

<div id="7-pathway-infrastructure-requirements-and-the-full-eight-stage-lifecycle" class="anchor-alias" aria-hidden="true"></div>

## 7. 経路別インフラ要件と全8段階ライフサイクル

<div id="71-infrastructure-requirements-across-four-automation-pathways" class="anchor-alias" aria-hidden="true"></div>

### 7.1 4つの自動化経路にわたるインフラ要件

ソフトウェア自動化パイプラインを選択することは、同時に組織を特定の物理計算、メモリ、ネットワーク、電力、およびガバナンスのフットプリントへとコミットさせることを意味する。

| インフラ次元 | 経路A · クラウド自己回帰トークン・ファクトリ | 経路B · オンプレミス密モデル / MoE GPUクラスタ | 経路C · 古典的記号手法および決定的リファクタリング・ファーム | 経路D · ソブリン決定的ファクトリ + 6ギアカスケード（OpenIE + Apache-2.0 Bridge） |
|---|---|---|---|---|
| **計算シリコン** | マルチテナント・ハイパースケール `H100`/`B200`/アクセラレータ・ポッド（`MW` 規模のデータセンター割当て） | 専用オンプレミス `8×-64×` エンタープライズGPUラック（`FP8`/`BF16`/`INT4` テンソルコア） | マルチコア `x86-64` / `ARM64` CPUビルドおよび `SMT`/`LST` ワーカノード | コモディティ開発者ノートPC / `1-4` ノードのオンプレミスCPU+NPUサーバ（`G0-G4`）+ オプションのMCU / `FPGA`（`KV260` / `XC7A200T`）エッジ |
| **メモリおよびワーキングセット・フットプリント** | 並行エージェントループにわたる長大コンテキスト（`128k-1M` トークン）`KV` キャッシュのためノードあたり数百 `GB` の `HBM3e` | `58 GB-640 GB` の `VRAM` / ユニファイドRAM（`120B-552B` MoE重み + エージェントごとの `KV` 状態） | `SMT` 節データベース、`KLEE` 記号状態、またはマルチリポジトリ `LST` グラフ用の `16-128 GB` `DRAM` | **`64.00 KB` `SRAM`**（`VAULT16` `LUT6`）、**`102.3 KB`**（`JouleDB` `2,048` 主張モーフィック・ベイスン + コードブック）、`mmap` `DNULLMM1`、+ コールド `G3`/`G4` 用の `4-24 GB` RAM |
| **ネットワークおよびコード主権** | プロプライエタリなソース、差分、およびツールログの継続的な外向き `TLS` ストリーミング；クラウドベンダ内滞留 | ソブリンなオンプレミスLAN、高額なGPU間 `NVLink`/`RDMA` ファブリックコスト | ソブリンなオンプレミスLAN / エアギャップ対応可能 | **`100%` エアギャップ対応可能**（ソース外部送信 `0 B`）；AI間協働用の `128-579 B` 型付きバイナリフレーム（`WAI1` / `FlatBuffers` / `COSE_Sign1`） |
| **電力および冷却包絡** | 液冷ラックあたり `40-120+ kW`；セッションごとにチャット比 `~1,000-1,200×` のトークン消費 | オンプレミス・サーバシャーシあたり `3-15 kW` + 専用冷水 / 空調設備（HVAC） | `200 W-2 kW` の標準空冷サーバ / ワークステーション | **`< 1 W` パッシブエッジ**（`0.86 est_W` M.2 `55.2 est_C`）から **`15-120 W` ワークステーション**；反復時は `9.17 nJ`（`INA3221` `measured_j`）/ `74.90 µJ`（`RAPL` `reported_j`）へ低下 |
| **ツールチェーンおよびベンダ独立性** | プロプライエタリなモデル重み、非公開システムプロンプト、および従量課金APIトークンティアへのロックイン | オープンウェイト・モデル（`Apache-2.0` / コミュニティ）、ただしベンダのGPUカーネルスタックに結合 | オープンな `SMT`（`Z3`）/ `LLVM` / `OpenRewrite`（`Apache-2.0` / `MIT`）、手動仕様記述のオーバーヘッドあり | **`100%` オープン標準およびソブリン・バイナリ**：`Apache-2.0` `Wasmtime`、`MLIR/CIRCT`、`OTel`、`COSE_Sign1` + ゼロLLVM `4`-ISAおよび `openXC7` ビットストリーム |

<div id="72-end-to-end-eight-stage-software-lifecycle-coverage" class="anchor-alias" aria-hidden="true"></div>

### 7.2 エンドツーエンドの全8段階ソフトウェア・ライフサイクル網羅

ソフトウェア工学は、初期の知見探索から数十年にわたる保守、そして最終的な結晶化に至る8つの連続した段階にわたる。以下の表は、無制約な自己回帰パイプラインとソブリン決定的カスケードが各段階をどのように実行するかを対応付けたものである。

| ライフサイクル段階 | 無制約な自己回帰パイプライン（「AIコーディング」） | ソブリン・ゲートファースト・ファクトリ（`Constellation` + `RCE` + `JouleDB` + `Standards Bridge`） | 監査済みレシート / 指標 |
|---|---|---|---|
| **1 · 研究および先行技術** | パラメータ記憶の想起または場当たり的なWeb検索；準最適な設計の頻繁な再発明 | `Commons Scholar v93` §6先行技術スイープ + 6カーネルLean `4.36.0` 数学ライブラリ検査 | 逐語主張 `272,400+` 件；6カーネルLean定数 `5,393` 個（`sorry` `0` 件） |
| **2 · 要件および仕様** | コーダと同一コンテキストに混在する散文プロンプト；曖昧なエッジケース | `Spec ⊥ Impl` 下で隔離された `EARS` / 形式事前条件 + `JouleDB` モーフィック不変条件検査 | `SPEC_VACUOUS_REFUSED` が弱い仕様 `31/40` および `40/40` 件をブロック（`Kit #8`） |
| **3 · 合成およびAI間協働** | `~85%` の静的ファイルを再読込みする冗長な `UTF-8` チャットループ；$O(N \cdot T_{\text{ctx}})$ のトークン消費 | `6` ギアカスケード（`G0 -> G5`）+ `CFG` トークンマスク + 型付きバイナリ・クォーラム（`DES-10`） | 単独 `<=49/100` に対し `98/100`；ハンドオフ `measured_j` `75,374×` 低減 [22] |
| **4 · プリコミット検証** | 共有コンテキスト単体テスト（`Kit #8` Arm Aで `199/200` のASTミュータントが流出） | `100%` AST Mutant Kill Gate + `wasm_gate_m3` スライスゲート + `500 Hz` `MuJoCo 4.0.1` ツイン | 偽の受諾 `0/200` および `0/800`；ウォーム時 `1.04 µs`（`777.8 µJ` `RAPL`） |
| **5 · ビルドおよびシリコン・ロワリング** | 言語ごとの `rustc`/`clang` 再コンパイル（素朴なAST改名でキャッシュミス `30%`） | De Bruijn名前なしキャッシュ + ゼロLLVM `4`-ISA（`x86-64`、`ARM64`、`RV64IM`、`wasm32`）+ `CIRCT` | 改名衝突 `0/500`；`librce_rt` コンパイル `reported_j` `20.07×` 削減 |
| **6 · ソブリン・ランタイムおよび計量** | 広範なシステムコール権限を持つ未計量のコンテナ/ホストプロセス | `seL4` `43`-PD `JouleOS waiOS-H65`（ゼロ書込みパッシブゲート `28` 個）+ `CapSandbox`（`1,280/1,280`）+ `OTel` / `R-PRICE-1` 直交性ガード | Ring-0ドライバ/TLS LoC `0` 行；区分横断エネルギー合算 `3/3` 件ブロック（`TI INA3221 != TI INA238`） |
| **7 · ダーク保守およびレガシー** | プロンプトなし `SWE-sweep` 再現率 `~4.7%`；保護なし `MCPMark` 状態破損 `75.0%` | `350` 文法持ち上げ（`COBOL`/`Fortran`/`C`/`Rust`/`QIR`/`SPICE`）+ `CoW` ロールバック + マニフェスト障害検査 | `MCPMark` 破損 `0.00%`；インターフェース障害再現率 `98.46%`（`GE-H6`） |
| **8 · 組織的結晶化** | ステートレス・リセット：チャットセッション終了とともに知識が蒸発 | 受諾された `Form` を `G0` / `64 KB` `VAULT16` へハッシュ格納 + `579 B` `COSE_Sign1` `PPD` レシート | `9.17 nJ` 対 `0.357 J`（Thor `INA3221` 動的 `measured_j` `38.9M×` 低下） |

---

<div id="8-five-layer-pipeline-taxonomy-falsification-criteria-and-open-boundaries" class="anchor-alias" aria-hidden="true"></div>

## 8. 5層パイプライン分類体系、反証基準、および未解決の境界

<div id="81-five-layer-pipeline-comparison-matrix" class="anchor-alias" aria-hidden="true"></div>

### 8.1 5層パイプライン比較マトリクス

| アーキテクチャ軸 | 1 · 自己回帰トークンループ | 2 · 純粋記号 / 演繹的合成 | 3 · 有界ニューロシンボリック・ハイブリッド | 4 · 決定的Form + Constellation 6ギアカスケード（およびApache-2.0 Standards Bridge） |
|---|---|---|---|---|
| **工学上の目標** | チャット/課題テキストを条件としてもっともらしい表層コード差分を出力する | 形式論理仕様から構成上正しいプログラムを導出する | ソルバ枝刈りまたはASTレシピのレール内にニューラル生成を制約する | 流出受諾 `0` 件、ソブリン常駐、および最小ジュールで全ライフサイクルのソフトウェア構築およびレガシー保守を自動化する |
| **主たる知能基質** | 毎ターン呼び出される密 / 疎な自己回帰LLM（`SFT` + `GRPO`/`DAPO` `RL`） | `SMT`（`Z3`）、`SyGuS`/`CEGIS`、`e-graph` 等価飽和、記号実行 | LLM提案者 + `CFG`/スキーマ・トークンマスク（`SchemaGuard`）、ソルバ枝刈り（`Gordian`）、`LST` レシピ（`Moderne`） | `6` ギア階層：`G0` De Bruijnルックアップ + `JouleDB` モーフィック・ベイスン $\to$ `G1` 書換え $\to$ `G2` `e-graph`/`SMT` $\to$ `G3` `FormJEPA` 世界モデル $\to$ `G4/G5` 残余LLM |
| **検証スパイン** | 多くの場合共有コンテキストで共同作成される事後的な単体テスト（`Kit #8` Arm Aでミュータント流出 `199/200`） | 演繹規則、`SMT` 充足不能コア（unsat core）、有界ループ展開 | `100%` の文法/型妥当性 + 決定的 `LST` 変換 | `Spec ⊥ Impl` + `100%` AST Mutant Kill Gate（流出 `0/200`）+ `1.04 µs` `Wasmtime` `M3` ゲート + 6カーネルLean `4.36.0` 証明 `5,393` 個 + `500 Hz` `MuJoCo 4.0.1` アクチュエータ・ツイン |
| **熱力学的コスト構造** | ステートレスな $O(N \cdot T_{\text{ctx}})$：チャット比 `~1,000-1,200×` トークン、入力再読込み `~85%`；永久に平坦な限界ジュール | ニューラルトークンゼロ；小規模なAST/分岐上限を超えると指数関数的なソルバCPUジュール | トークン削減 `91%-96%`（`Gordian`）およびゲート `RAPL` `reported_j` `45.22×` 削減（`Kit #8` Arm D） | コールド合成は一度だけ支払う（正味 `INA3221` `measured_j` `0.357 J`）；反復は正味 `G0` の `9.17 nJ` へ償却（`measured_j` `38.9M×` 削減；`Zipf(0.85)` `300` クエリストリームで `29.86×` 削減） |
| **表層、主権、およびファクトリモデル** | クラウドトークンAPI、`UTF-8` チャット・トランスクリプト、外部へのソース送信、言語ごとに細分化されたラッパー | 単一言語の形式DSL（`SyGuS-IF`、`SMT-LIB`）、ローカルCPUのみ | エコシステムごとのAST/文法プラグインを介した主流言語 | `COBOL`/`Fortran`/`Rust`/`Python`/`OpenQASM`/`SPICE` を含む検証済み文法 `350` 個（`/constellation/` + `UCB v2.0.0 @ 26f9f2a`）+ `100%` エアギャップ対応ソブリン `G0-G4` + 型付きバイナリAI間協働 + `Apache-2.0` `Wasmtime`/`OTel`/`COSE_Sign1` |

<div id="82-falsification-criteria-and-open-engineering-boundaries" class="anchor-alias" aria-hidden="true"></div>

### 8.2 反証基準と未解決の工学的境界

本稿におけるすべてのアーキテクチャ上の主張には、具体的な実験的反証条件と、何が未解決のまま残されているかの明示的な記述が対として付与されている。

| 反証条件ID | 検証対象の主張 | 具体的な反証条件 | 現在の実証的ステータスおよび未解決の境界 |
|---|---|---|---|
| **`SAP-F1`** · *外部シャント償却* | 解決されたリポジトリ・タスクあたりの累積エネルギーは、有限のホライズン $N^*$ の後にステートレスな自己回帰ループを下回る | 校正済みの物理直流レールシャント（`measured_j`、アイドル・ドリフト `Falsifier 6 <= 5.0%`）のもとで両パイプラインを実行した独立した外部研究機関が、現実的な `Zipf` 分布の保守ストリーム上で交差ホライズン $N^*$ を観測しない場合 | `300` クエリ `Zipf(0.85)` ストリーム上で内部的に交差を実証済み（`@ 6a22dee` にてThor `INA3221`/`INA238` で `29.86×`、KV260 `INA260` `measured_j` で `21.61×`、かつ `TI INA3221 != TI INA238` は決して合算せず）；サードパーティ外部研究機関によるシャント・レシートは今後の課題（[`/replication/`](/replication/)） |
| **`SAP-F2`** · *プロンプトなしマルチファイル発見* | 正準 `Form` 持ち上げ + モジュール間マニフェスト検査 + `JouleDB` 非裁定ベイスンにより、プロンプトなしの全リポジトリ・バグ回収率が `~4.7%` を大幅に上回る | 課題プロンプトなしの保留された数千ファイル規模のオープンソース・リポジトリにおいて、同一ジュール条件下でプロンプトなしの `Form`/契約不整合浮上の適合率・再現率がステートレスなスライディング・ウィンドウLLMスイープを上回らない場合 | 注入されたインターフェース障害 `130` 件で再現率 `98.46%`（`F1 = 0.9922`、`GE-H6`）および `52` 編集Rustループで流出エラー `0` 件を実証済み；外部の数百万LoC規模リポジトリにおける大規模なプロンプトなし `SWE-sweep` 評価は今後の課題 |
| **`SAP-F3`** · *決定不能な同値性の境界* | ソブリン・コンパイルおよび言語横断の持ち上げは、決定可能な数学的フラグメントの外側では決して全入力同値性を主張しない | 4つの決定可能フラグメントの外側にある一般のチューリング完全なループ、ポインタ、または超越関数式に対して普遍的同値性（`forall inputs`）を主張するレシートが1つでも発行された場合 | ライスの定理 [39] およびリチャードソンの定理 [40] に基づき強制：全入力に対する同値性は多項式、有理式、指数/対数、および $\tan(\theta/2)$ フラグメントに限定して証明され、一般のプログラムには明示的な有限有界サンプリング・ラベルが付与される |
| **`SAP-F4`** · *ライブ多言語エディタ没入性* | リプレイ受諾済み `G0` コンピテンスに裏付けられた生成 `LSP`/`DAP`/tree-sitterアダプタが、言語横断で対話的編集（キー打鍵予算 `<= 16 ms`）を維持する | `editor_loop.rs` および `ucb-fabric` 編集時 `LSP` を同期手続きから全 `350` 個の測定済み文法（`UCB v2.0.0 @ 26f9f2a`）にわたるヒープ割当て・非同期マルチクレート・ワークスペースへ拡張した際、フレーム時間予算を超過するか実行時エラーを漏洩させた場合 | `52` 編集Rustループ（流出実行時エラー `0` 件）、`14` エディタ向け `rce-lsp` パッケージング、および `ucb-fabric v1.2.0`（`@ 478b769`）のサブ `16 ms` 流出エラーゼロ編集時 `LSP`（`lsp_edit_time_zero_escaped_errors_verified = true`）で検証済み；全 `350` 文法にわたる百万行規模の非同期マルチクレート・ライブIDE評価は今後の課題 |
| **`SAP-F5`** · *自動形式化における仕様の空虚さ* | `Spec ⊥ Impl` 隔離 + `100%` AST Mutant Kill Gateがグッドハート型仕様ゲーミングを阻止する | 自動化された仕様形式化器が `SPEC_VACUOUS_REFUSED` を通過して構文的ASTミュータントの `100%` を殺傷しながら、保留されたオラクルテスト上でドメイン外の意味的バグを $> 2.0\%$ 受諾した場合 | `Kit #8` で偽の受諾 `0 / 200`（`Arm C`）および `0 / 800`（`Arm D`）；`rce repair` の段 `f` では弱い仕様上で `3 / 119`（`2.5% > 2.0%`）が観測されたため自動昇格させず観察モードに据え置いている |
| **`SAP-F6`** · *AI間型付きバイナリ協働対トランスクリプト協働* | `Proposer ⊥ Specifier ⊥ Gatekeeper` を伴う閾値付きバイナリ・ハンドオフ（`WAI1` / `FlatBuffers` / `COSE_Sign1`）が、`UTF-8` チャット・スウォームよりも高いジュールあたり検証済み合格率を達成する | マルチエージェント `UTF-8` トランスクリプト・スウォームが、コンテキスト隔離ゲートなしにより低い物理 `measured_j` または `RAPL` `reported_j` で `DES-10` の検証済み合格率に並ぶか上回った場合 | 単独 `<= 49 / 100` に対し `98 / 100` を、`9.26×-26.87×` 高いThor `measured_j` CpJおよび `75,374×` 低い `measured_j` ハンドオフで達成（`CTA-E5`）；ヘテロジニアスな企業モノレポにおける `10` 専門陣営超へのスケーリングは今後の課題 |
| **`SAP-F7`** · *ダーク長期ホライズンのステートフル整合性* | コピー・オン・ライトのワークスペース・スナップショット + 追記専用イベントログ $D$ + `LUT6`/`G0` 結晶化が、`> 1,000` ステップのダーク実行にわたる無人の状態破損を防止する | 無人の数千ステップ保守キャンペーンにおいて、棄却されたステップが稼働中のリポジトリ/データベース状態を書き換えるか、過去に結晶化された `G0` タスク上でプレフィックス汚染による退行を起こした場合 | `24` 件の `MCPMark` ステートフル `CRUD` ワークフローでライブ破損 `0.00%`（`LA-73`）、プレフィックス汚染 `0.00%`（`LA-36`）、および `Vending-BALROG` `1,000` ステップ生存率 `100.0%`（`LA-62`）；実稼働 `CI/CD` フリートにおける数週間の無人キャンペーンは今後の課題 |
| **`SAP-F8`** · *レガシー資産の持ち上げとソブリン・エアギャップ同等性* | `/constellation/` および `ucb-legacy` を通じて持ち上げられたレガシー `COBOL`/`Fortran`/`PL/I`/`C` ワークロードが、外部送信 `0` のエアギャップ・ファクトリ内で10進/状態意味論を保持する | 持ち上げられたレガシーのバッチ/トランザクション・モジュールが実稼働リプレイログ上で乖離するか（`COMP-3` 10進丸めや暗黙の `COMMON` ブロック・エイリアシングなど）、`G0-G4` 合成中に外部ネットワーク呼び出しを必要とした場合 | **`UCB / N64 v2.0.0`（`@ 26f9f2a`、`24` クレート）において、`16 / 16` 個のレガシー `COBOL-85 COMP-3`、`FORTRAN 77/90`、`ANSI C89`、および `PL/SQL` モジュールが `128 / 128` リプレイイベントにわたり検証済み（乖離 `0` 件、翻訳ミュータント殺傷 `64 / 64`、ソース外部送信 `0 B`）**（[`/papers/universal-coding-basis/`](/papers/universal-coding-basis/)）；メインフレーム全体の `JCL`/CICS資産は現在進行中の工学的拡張対象 |
| **`SAP-F9`** · *ケプラー的コーパス飽和対ティコ・スケーリング* | 正準的な関数的 `Form`（`ucb-form` / `ucb-hourglass` / `ucb-fabric` / `ucb-silicon` / `ucb-quantum` / `ucb-arrive` / `ucb-threebody v2.0.0` / `RCE`）がある義務領域をひとたび網羅すれば、重複または言い換えられた表層コード・クローンを追加投入しても、検証済み解の品質や実行ジュールにはごくわずかな変化しか生じない | すでに網羅された `N64` 生成元の表層構文クローンを `10×-100×` 追加することで `G0` 出力精度が実質的に変化するか、解決済み形式の退行防止にそれが必要となる場合 | `384` 個の多言語射影（`64` 個の `N64` 形式への `6.0×` 縮約、改名ドリフト `0 / 640`）、`6` 個のゼロ公理 `Lean 4.36.0` `OpenIE.BasisOptimality` `17,920` ビット `MDL` 定理、`BondWord(u32)` `8` 階層結合（`strata_mask(composed) == strata_mask(a) | strata_mask(b)`、`Landed(m, L)` `144 / 144`）、および `1,000` ステップ `Zipf(0.85)` キャンペーン（`64` 個の固有義務後に `Good-Turing` 未知質量 $\hat{u} = 0.0$）で支持；外部ドメイン転移の飽和曲線は [`/papers/residual-fabric-utilization/`](/papers/residual-fabric-utilization/) および [`/papers/formulaic-mastery-dreaming/`](/papers/formulaic-mastery-dreaming/) で追跡 |
| **`SAP-F10`** · *実ワークロードにおける `60%-80%` の `G0/G1` 網羅率閾値* | 対象工学領域（Webサービス、組込み制御、金融/業務ロジック）の実稼働マルチファイル・リポジトリにわたり、1回限りの構造化後は定例保守遷移の `>= 60%-80%` が正準 `Form` へ写像され、人間の介入なしに `G0`/`G1` で解決される | 監査された実世界の保守コミット・ストリームにおいて、定例遷移の `< 60%` しか `G0`/`G1` で解決されないか、定型的な構文/ボイラープレート編集が `G3`-`G5` モデル呼び出しへと漏出した場合 | `1,000` ステップ `Zipf(0.85)` ファクトリストリームで `G0` ヒット率 `93.18%`（`N* = 4`）、Rustエディタ・トレースで `51 / 52`（`98.1%`）、構造化後の `Kit #18` ドメインシミュレーションで `245 / 300`（`81.7%`）を達成；その一方で**命題E4（`Kit #19` `@ fab4cf5`）**に基づき**未構造化コールド公開ブラウンフィールドGitHubリポジトリ（`C_struct = 0`、`G2..G5` 無効、`32` リポジトリ × マージ済み `FAIL_TO_PASS` PR `12` 件 = `384`、`N_raw = 4,432`）**を評価すると、`G0`/`G1` が解決するのは **`3 / 384 = 0.78%`（`95%` Wilson信頼区間 `[0.27%, 2.27%]`；単一文PRで `3 / 37 = 8.11%` `[2.80%, 21.30%]`；複文/複数ファイルPRで `0 / 347`；`Jetson AGX Thor` 上の `TI INA3221` 正味動的 `measured_j` は `6.671 J`）**にとどまり、構造化後シミュレーションの `81.7%` が未構造化リポジトリへ素朴にコールド転移するのではなく事前の正準 `Form` 構造化 $C_{\text{struct}}(L) > 0$ が構造的に不可欠であることを実証的に裏付け、*構造化後*のマルチリポジトリ企業コミット・ストリームを未解決の実証ゲートとして残している |
| **`SAP-F11`** · *補助金付きトークンに対する総システムコスト（`TCO`）損益分岐* | リポジトリ保守ライフサイクルの `2..n` 回目の変更にわたり、完全計上された基盤 `TCO`（1回限りの構造化、ゲート作成、および `G0` インデックス保守を含む）が、外部補助金付きのフロンティアAPIトークンへの永続的支出を下回る | 正準 `Form` を構築・維持するための人間/計算の構造化オーバーヘッドが、現実的なチームの変更頻度において、補助金付きトークン + PRレビュー + 流出欠陥修正の累積コストを上回った場合 | `cleanroom/spec v1` のストラングラー型段階導入は `3` 回の実行で `CI` 損益分岐に到達（`src/ledger.rs` 橋頭堡上でモデル化されたトークン支出削減 `~93.2%`、`$1 / MJ` 整数 `cleanroom-ledger/1`、`400 / 400` 個の `canon_json` 浮動小数点ベクトル）；リポジトリ規模と変更テンポにわたる実証的 `TCO` 損益分岐曲線は、補助金付きAPI価格と物理ジュールを混同することなく明示的に監査され続ける |

---

<div id="references" class="anchor-alias" aria-hidden="true"></div>

## 参考文献

<ol data-refs>
<li>C. V. Lopes, P. Maj, P. Martins, V. Saini, D. Yang, J. Zitny, H. Sajnani, and J. Vitek, "DéjàVu: A map of code duplicates on GitHub," <i>Proceedings of the ACM on Programming Languages</i> 1(OOPSLA), Article 84, 2017. doi:10.1145/3133908</li>
<li>Epoch AI, "Trends in AI training compute, hardware spend, and inference price series," technical reports and data insights, 2025-2026. https://epoch.ai/trends</li>
<li>International Energy Agency (IEA), <i>Energy and AI</i>, Executive Summary, April 2025. https://www.iea.org/reports/energy-and-ai/executive-summary</li>
<li>International Energy Agency (IEA), <i>Key Questions on Energy and AI</i>, Executive Summary, 2026. https://www.iea.org/reports/key-questions-on-energy-and-ai/executive-summary</li>
<li>L. Bai, Z. Huang, and X. Wang, "How Do AI Agents Spend Your Money? Analyzing and Predicting Token Consumption in Agentic Coding Tasks," 2026. arXiv:2604.22750. https://arxiv.org/abs/2604.22750</li>
<li>Cursor, "Clarifying our pricing," June 2025. https://cursor.com/blog/june-2025-pricing</li>
<li>GitHub, "GitHub Copilot individual plan flex allotments and usage-based billing update," May 2026. https://github.blog/jp/2026-05-15-github-copilot-individual-plans-introducing-flex-allotments-in-pro-and-pro-and-a-new-max-plan/</li>
<li>Microsoft Corporation, Form 10-Q for the quarterly period ended 30 September 2025, Note 3 and Item 2. https://www.sec.gov/Archives/edgar/data/789019/000119312525256321/msft-20250930.htm</li>
<li>R. Alur, R. Bodik, G. Juniwal, M. M. K. Martin, M. Raghothaman, S. A. Seshia, R. Singh, A. Solar-Lezama, E. Torlak, and A. Udupa, "Syntax-guided synthesis," in <i>Formal Methods in Computer-Aided Design (FMCAD)</i>, pp. 1-8, 2013.</li>
<li>A. Solar-Lezama, L. Tancau, R. Bodik, S. Seshia, and V. Saraswat, "Combinatorial sketching for finite programs," in <i>Proceedings of the 12th International Conference on Architectural Support for Programming Languages and Operating Systems (ASPLOS)</i>, pp. 404-415, 2006.</li>
<li>M. Willsey, C. Nandi, Y. R. Wang, O. Flatt, Z. Tatlock, and P. Panchekha, "egg: Fast and extensible equality saturation," <i>Proceedings of the ACM on Programming Languages</i> 5(POPL), Article 23, 2021. doi:10.1145/3434304</li>
<li>Y. Li, D. Choi, J. Chung, N. Kushman, J. Schrittwieser, R. Leblond, T. Eccles, J. Keeling, F. Gimeno, A. Dal Lago et al., "Competition-level code generation with AlphaCode," <i>Science</i> 378(6624), pp. 1092-1097, 2022. doi:10.1126/science.abq1158</li>
<li>C. Cadar, D. Dunbar, and D. Engler, "KLEE: Unassisted and automatic generation of high-coverage tests for complex systems programs," in <i>8th USENIX Symposium on Operating Systems Design and Implementation (OSDI)</i>, pp. 209-224, 2008.</li>
<li>A. Cunha, "Verified LLM-Driven Synthesis for Concept Design," 2026. arXiv:2607.15718. https://arxiv.org/abs/2607.15718</li>
<li>Solver-pruned neuro-symbolic search literature (Gordian-class constraint-guided branch pruning vs. unconstrained chain-of-thought token rollouts, reporting 91%-96% token reductions on bounded combinatorial and program-synthesis benchmarks), 2025-2026; see also OpenIE <code>Kit #2</code> Unique 3-SAT <code>O(m)</code> DRAT feedback benchmark (<a href="/papers/deterministic-null/">/papers/deterministic-null/</a>).</li>
<li>Grammar- and schema-constrained decoding benchmarks (SchemaGuard, Outlines, and <code>llguidance</code> context-free token masking reporting 100% schema/grammar validity vs. ~23% unconstrained JSON-mode structural failures), R. Louf and B. Willard, "Efficient Guided Generation for Large Language Models," arXiv:2307.09702, and 2025-2026 schema-compliance evaluations; reproduced locally in OpenIE <code>Kit #8</code> Arm D (<a href="/standards/#layer-3-spec-fidelity">/standards/</a>).</li>
<li>Moderne and OpenRewrite Project, "Lossless Semantic Trees (LST) for large-scale deterministic automated refactoring," technical documentation, 2024-2026. https://docs.openrewrite.org/concepts-and-explanations/lossless-semantic-trees</li>
<li>Open Interface Engineering, "FormJEPA: Non-Collapse Canonical Program World Models, Federated Training, and Closed-Loop Actuator Verification," <code>openIE-dev/rce</code> commit <code>258cbb11</code>, 2026. <a href="/papers/rce-form-jepa/">/papers/rce-form-jepa/</a></li>
<li>Open Interface Engineering, "The Reality Code Engine: One Lossless Form for Native, Verified, Low-Energy Programming," <code>openIE-dev/rce</code> commit <code>f87d6af2</code>, 2026. <a href="/papers/rce/">/papers/rce/</a></li>
<li>Open Interface Engineering, "The Language Constellation: 12,117 Catalogued Languages and 350 Measured Grammars Projected Through 131 Census-v1 Surface Names Toward Derived Core <code>candidate L*_φ</code>," interactive dataset and reference (<code>openIE-dev/rce @ 258cbb11</code>, <code>ucb-fabric v1.2.0 @ 478b769</code>, <code>ucb-quantum v1.6.0 @ 09e0b85</code>, <code>ucb-arrive v1.9.0 @ ee516a5</code>, and <code>ucb-threebody v2.0.0 @ 26f9f2a</code>), 2026. <a href="/constellation/">/constellation/</a> · <a href="/papers/ideal-language-derivation/">/papers/ideal-language-derivation/</a></li>
<li>Open Interface Engineering, "Downward LUT6 Compilation in a Mixture of Limits Cascade," <code>openIE-dev/lut-adapt-ai</code> v4.0 commit <code>ac0346b</code> (<code>MoL-LTCB-CM11</code> <code>158.85 MB</code> <code>enwik9</code>, <code>36</code>-fabric <code>waiOS</code>, <code>226 / 1,592</code> six-kernel <code>Lean 4.36.0</code> proofs), 2026. <a href="/papers/lut-adapt/">/papers/lut-adapt/</a></li>
<li>Open Interface Engineering, "The Communication Tool Avalanche: Thresholded Signal Externalization, Event-Driven Orchestration, and Coherence per Joule," 2026. <a href="/papers/communication-avalanche/">/papers/communication-avalanche/</a></li>
<li>GitHub, "Octoverse: A new developer joins GitHub every second as AI leads TypeScript to #1," 2025. https://github.blog/news-insights/octoverse/octoverse-a-new-developer-joins-github-every-second-as-ai-leads-typescript-to-1/</li>
<li>Z. Shao, P. Wang, Q. Zhu, R. Xu, J. Song, X. Bi, H. Zhang, M. Zhang, Y. K. Li, Y. Wu, and D. Guo, "DeepSeekMath: Pushing the limits of mathematical reasoning in open language models (GRPO)," 2024. arXiv:2402.03300. https://arxiv.org/abs/2402.03300</li>
<li>Q. Yu et al., "DAPO: An open-source LLM reinforcement learning system at scale," 2025. arXiv:2503.14476. https://arxiv.org/abs/2503.14476</li>
<li>C. Elsworth et al., "Measuring the environmental impact of delivering AI at Google Scale," 2025. arXiv:2508.15734. https://arxiv.org/abs/2508.15734</li>
<li>S. Pichai, "I/O 2026: Welcome to the agentic Gemini era," Google Blog, 19 May 2026. https://blog.google/innovation-and-ai/sundar-pichai-io-2026/</li>
<li>C. E. Jimenez, J. Yang, A. Wettig, S. Yao, K. Pei, O. Press, and K. R. Narasimhan, "SWE-bench: Can language models resolve real-world GitHub issues?" in <i>ICLR</i>, 2024. arXiv:2310.06770.</li>
<li>C. A. E. Goodhart, "Problems of Monetary Management: The U.K. Experience," in <i>Papers in Monetary Economics</i>, Reserve Bank of Australia, 1975; M. Strathern, "'Improving ratings': Audit in the British University system," <i>European Review</i> 5(3), pp. 305-321, 1997.</li>
<li>Meta Fundamental AI Research (FAIR) and repository-scale unprompted bug-discovery evaluations (SWE-sweep-class whole-repository hidden-defect benchmarks contrasting single-digit ~4.7% unprompted repository defect recovery against localized issue-repair leaderboards), 2025-2026.</li>
<li>J. Becker, N. Rush, E. Barnes, and D. Rein, "Measuring the Impact of Early-2025 AI on Experienced Open-Source Developer Productivity," METR, 2025. arXiv:2507.09089. https://arxiv.org/abs/2507.09089</li>
<li>METR, "Developer productivity randomized controlled trial cohort update," 24 February 2026. https://metr.org/blog/2026-02-24-uplift-update/</li>
<li>L. de Moura and N. Bjørner, "Z3: An efficient SMT solver," in <i>Tools and Algorithms for the Construction and Analysis of Systems (TACAS)</i>, pp. 337-340, 2008.</li>
<li>Open Interface Engineering, <i>RCE Compile</i> (compiler normal-form and nameless De Bruijn cache study), <code>openIE-dev/rce</code> commits <code>258cbb11</code> and <code>f87d6af2</code>, 2026. <a href="/papers/rce-compile/">/papers/rce-compile/</a></li>
<li>Open Interface Engineering, "Clean-Room Core vs. Drop-In Standards Bridge" and standalone Apache-2.0 Replication Kits <code>#8</code> (<code>kits/spec-fidelity-barrier</code> @ <code>d036b64</code>), <code>#9</code> (<code>kits/standards-bridge</code> @ <code>d036b64</code>), and <code>#10</code> (<code>kits/scholar-jouledb-price-per-distinction</code> @ <code>8a05945</code>), 2026. <a href="/standards/">/standards/</a> · <a href="/replication/">/replication/</a></li>
<li>Open Interface Engineering, "The Pursuit of AGI Resolves the Three-Body Problem in Computing," 2026. <a href="/papers/three-body/">/papers/three-body/</a></li>
<li>Open Interface Engineering, "Writing a Game Once and Running It Everywhere: Where Exact Replay Ends and Tolerance Begins," falsifier suite <code>GE-H6</code>, 2026. <a href="/papers/game-engines/">/papers/game-engines/</a></li>
<li>Open Interface Engineering, "The Search for JouleOS" and "Zero-Write Hardware-in-the-Loop Consensus Under seL4," Horizons <code>H56</code> (<code>joule-os-sota @ d744028</code>), <code>waiOS-H63</code> (<code>@ 10060fb</code>), <code>waiOS-H64</code> (<code>@ 5eda7bf</code>), and <code>waiOS-H65</code> (<code>hardware-invariance @ db58d86</code> / <code>joule-os-sota @ 0166305</code>, <code>43-PD</code> <code>3.81 MiB</code> <code>seL4</code>, <code>28</code> zero-write gates, <code>115 / 189</code> <code>Lean 4.36.0</code> theorems), 2026. <a href="/products/jouleos/">/products/jouleos/</a> · <a href="/papers/sel4-heterogeneous-hil-consensus/">/papers/sel4-heterogeneous-hil-consensus/</a></li>
<li>H. G. Rice, "Classes of recursively enumerable sets and their decision problems," <i>Transactions of the American Mathematical Society</i> 74(2), pp. 358-366, 1953.</li>
<li>D. Richardson, "Some undecidable problems involving elementary functions of a real variable," <i>Journal of Symbolic Logic</i> 33(4), pp. 514-520, 1968.</li>
<li>M. D. McIlroy, "Mass produced software components," and R. W. Bemer, "Economics of program production," in <i>Software Engineering: Report on a Conference Sponsored by the NATO Science Committee</i>, Garmisch, Germany, October 1968, pp. 138-155.</li>
<li>M. A. Cusumano, "The software factory: A historical interpretation," <i>IEEE Software</i> 6(2), pp. 23-30, March 1989; <i>Japan's Software Factories: A Challenge to U.S. Management</i>, Oxford University Press, 1991.</li>
<li>Open Interface Engineering, "'AI' Reads Human: Human Language Encoding at Machine Speed and the Energy Cost," 34-workload wire and tokenization benchmark, 2026. <a href="/papers/ai-reads-human/">/papers/ai-reads-human/</a></li>
<li>Open Interface Engineering, "Thermodynamic Bounds and an Optimal Tempo for Goal-Holding Agents," 2026. <a href="/papers/agency/">/papers/agency/</a></li>
<li>M. M. Lehman, "Programs, life cycles, and principles of software evolution," <i>Proceedings of the IEEE</i> 68(9), pp. 1060-1076, September 1980. doi:10.1109/PROC.1980.11805</li>
<li>L. Erlikh, "Leveraging legacy system dollars for e-business," <i>IT Professional</i> 2(3), pp. 17-23, May/June 2000. doi:10.1109/6294.846201</li>
<li>ISO/IEC, <i>ISO/IEC 14764:2006 - Software Engineering - Software Life Cycle Processes - Maintenance</i>, International Organization for Standardization, Geneva, 2006.</li>
<li>U.S. Government Accountability Office (GAO), <i>Information Technology: Agencies Need to Develop Modernization Plans for Critical Legacy Systems</i>, Report GAO-19-471, June 2019. https://www.gao.gov/products/gao-19-471</li>
<li>Stripe and Harris Poll, <i>The Developer Coefficient: Software Engineering Efficiency and Technical Debt Global Report</i>, 2018. https://stripe.com/files/reports/the-developer-coefficient.pdf</li>
<li>H. Krasner, <i>The Cost of Poor Software Quality in the US: A 2022 Report</i>, Consortium for Information &amp; Software Quality (CISQ), 2022. https://www.it-cisq.org/the-cost-of-poor-quality-software-in-the-us-a-2022-report/</li>
<li>Open Interface Engineering, "The Universal Coding Basis: An Orthogonal 64-Element Computational Nucleus and Deterministic Design Gate for Software Automation (<code>UCB / N64 v2.0.0 @ 26f9f2a</code>, <code>24</code> crates, <code>350</code> measured grammars &amp; <code>24/24</code> Open Standards: <code>ucb-hourglass v1.0.0</code>, <code>ucb-cospan v1.1.0</code>, <code>ucb-fabric v1.2.0</code>, <code>ucb-standards v1.3.0</code>, <code>ucb-substrate v1.4.0</code>, <code>ucb-silicon v1.5.0</code>, <code>ucb-quantum v1.6.0</code>, <code>ucb-dreaming v1.7.0</code>, <code>v1.8.0</code>, <code>ucb-arrive v1.9.0</code> <code>BondWord(u32)</code>, and <code>ucb-threebody v2.0.0</code> <code>selected23</code> / <code>threebody-v2-0-conformance.json</code> / <code>landauer-v3-40.jsonl</code>, <code>Lux</code> <code>lux-gate</code>, <code>cleanroom/spec v1</code>, <code>JouleDB v0.40.0</code>, and <code>Commons Scholar v93</code>)," and companion studies "Ideal Language Derivation (<code>Study #35</code>, <code>candidate L*_φ</code>)" and "Residual Fabric Utilization," 2026. <a href="/papers/universal-coding-basis/">/papers/universal-coding-basis/</a> · <a href="/papers/ideal-language-derivation/">/papers/ideal-language-derivation/</a> · <a href="/tutorials/?lab=lab-23-ucb-v2-0-threebody-arrive-lstar">Guided Lab #23</a> · <a href="/replication/#ucb-v2-0-threebody-arrive-lstar">Replication Kit #25</a> · <a href="https://scholar.askdavidc.ai/threebody">https://scholar.askdavidc.ai/threebody</a> · <a href="/papers/residual-fabric-utilization/">/papers/residual-fabric-utilization/</a></li>
<li>Open Interface Engineering, "Formulaic Mastery and Code + Simulation Dreaming: Why a World Model Is Still Not a Formula (<code>Study #33</code>, <code>Kits #20-#25</code>, <code>Lab #19</code> &amp; <code>Lab #23</code>, Cleanroom <code>/physical/</code> Robot Mind + <code>flowRS</code> Gate, <code>MathGround v82.0.0</code> [<code>512</code> MCP], <code>Wateringhole v0.91.0</code> [<code>221</code> tools], and <code>Pattern-Lang Wave 9</code>)," December 2026. <a href="/papers/formulaic-mastery-dreaming/">/papers/formulaic-mastery-dreaming/</a> · <a href="/tutorials/?lab=lab-19-formulaic-dreaming-lut">/tutorials/?lab=lab-19-formulaic-dreaming-lut</a> · <a href="https://cleanroom.openie.dev/physical/">https://cleanroom.openie.dev/physical/</a></li>
</ol>
