---
title: "数式的習熟とコード＋シミュレーション・ドリーミング：なぜワールドモデルは依然として数式ではないのか"
deck: "グローバル研究統合、Cleanroom Mastery Suite アーキテクチャ（RCEdit Studio、flowRS、openIE コンピュータ支援設計（CAD）、MathGround、Pattern-Lang）、および大規模言語モデル（LLM） < ワールドモデル < 真の圧縮数式表現 < 計算 < 探索可能ワールド < ルックアップテーブル（LUT）の直流（DC）シャント実証検証。"
source: formulaic-mastery-dreaming
lang: ja
complete: true
---

<div id="formulaic-mastery-and-code--simulation-dreaming-why-a-world-model-is-still-not-a-formula" class="anchor-alias" aria-hidden="true"></div>

<ul id="terms" class="sr-only" aria-label="定義済みの頭字語および略語">
  <li>AGX: 自律マシン向けグラフィックス・計算モジュール（Autonomous Machines Graphics and Compute Module）</li>
  <li>AI: 人工知能（Artificial Intelligence）</li>
  <li>API: アプリケーション・プログラミング・インタフェース（Application Programming Interface）</li>
  <li>ASIC: 特定用途向け集積回路（Application-Specific Integrated Circuit）</li>
  <li>AST: 抽象構文木（Abstract Syntax Tree）</li>
  <li>BCI: ブレイン・コンピュータ・インタフェース（Brain-Computer Interface）</li>
  <li>BLAKE3: BLAKE3 暗号学的ハッシュ関数</li>
  <li>B-Rep: 境界表現ソリッド形状（Boundary Representation solid geometry）</li>
  <li>CAD: コンピュータ支援設計（Computer-Aided Design）</li>
  <li>CAS: 数式処理システム（Computer Algebra System）</li>
  <li>CBF: 制御バリア関数（Control Barrier Function）</li>
  <li>CEGIS: 反例誘導型帰納的合成（Counterexample-Guided Inductive Synthesis）</li>
  <li>CMOS: 相補型金属酸化膜半導体（Complementary Metal-Oxide-Semiconductor）</li>
  <li>CPU: 中央処理装置（Central Processing Unit）</li>
  <li>CSG: 空間領域構成法（Constructive Solid Geometry）</li>
  <li>CUDA: Compute Unified Device Architecture</li>
  <li>DC: 直流（Direct Current）</li>
  <li>DOF: 自由度（Degrees of Freedom）</li>
  <li>DRAM: 動的ランダムアクセスメモリ（Dynamic Random-Access Memory）</li>
  <li>DRC: デザインルールチェック（Design Rule Check）</li>
  <li>DSP: デジタル信号処理（Digital Signal Processing）</li>
  <li>EE: エンドエフェクタ（End-Effector）</li>
  <li>EEG: 脳波計測（Electroencephalography）</li>
  <li>EMG: 筋電図計測（Electromyography）</li>
  <li>EU: 欧州連合（European Union）</li>
  <li>FAIL: 失敗テストベースライン（Failing test baseline）</li>
  <li>FDM: 数式的ドリーミング習熟プロトコル（Formulaic Dreaming Mastery protocol）</li>
  <li>FEA: 有限要素解析（Finite Element Analysis）</li>
  <li>FNV: Fowler-Noll-Vo ハッシュ</li>
  <li>FP32: 32ビット IEEE 754 浮動小数点</li>
  <li>FPGA: フィールド・プログラマブル・ゲート・アレイ（Field-Programmable Gate Array）</li>
  <li>FPS: フレーム毎秒（Frames Per Second）</li>
  <li>GB: ギガバイト（Gigabyte）</li>
  <li>GCC: GNU Compiler Collection</li>
  <li>GGUF: GPT-Generated Unified Format</li>
  <li>GPU: グラフィックス処理装置（Graphics Processing Unit）</li>
  <li>GxP: 優良試験所・製造規範品質ガイドライン（Good Laboratory and Manufacturing Practice quality guidelines）</li>
  <li>HIL: ハードウェア・イン・ザ・ループ（Hardware-in-the-Loop）</li>
  <li>HNN: ハミルトニアン・ニューラルネットワーク（Hamiltonian Neural Network）</li>
  <li>IDE: 統合開発環境（Integrated Development Environment）</li>
  <li>INA238: Texas Instruments INA238 高精度電力モニタ</li>
  <li>INA260: Texas Instruments INA260 高精度電流・電力モニタ</li>
  <li>INA3221: Texas Instruments INA3221 3チャネル・シャントモニタ</li>
  <li>ISA: 命令セットアーキテクチャ（Instruction Set Architecture）</li>
  <li>ISO: 国際標準化機構（International Organization for Standardization）</li>
  <li>ITT: 治療意図解析（Intent-to-Treat）</li>
  <li>JEPA: 共同埋め込み予測アーキテクチャ（Joint-Embedding Predictive Architecture）</li>
  <li>JSON: JavaScript Object Notation</li>
  <li>LLM: 大規模言語モデル（Large Language Model）</li>
  <li>LNN: ラグランジアン・ニューラルネットワーク（Lagrangian Neural Network）</li>
  <li>LOC: コード行数（Lines of Code）</li>
  <li>LUT: ルックアップテーブル（Lookup Table）</li>
  <li>LUT6: 6入力ルックアップテーブル（Six-Input Lookup Table）</li>
  <li>MCU: マイクロコントローラ・ユニット（Microcontroller Unit）</li>
  <li>MDL: 最小記述長（Minimum Description Length）</li>
  <li>MJ: メガジュール（Megajoule）</li>
  <li>MJX: MuJoCo XLA GPU 物理エンジン</li>
  <li>MLP: 多層パーセプトロン（Multilayer Perceptron）</li>
  <li>MPC: モデル予測制御（Model Predictive Control）</li>
  <li>MSE: 平均二乗誤差（Mean Squared Error）</li>
  <li>NPU: ニューラル処理装置（Neural Processing Unit）</li>
  <li>NURBS: 非一様有理Bスプライン（Non-Uniform Rational B-Splines）</li>
  <li>NVIDIA: NVIDIA アクセラレーテッド・コンピューティング・ハードウェア</li>
  <li>ODE: 常微分方程式（Ordinary Differential Equation）</li>
  <li>OSI: Open Source Initiative</li>
  <li>PASS: 検証検査合格（Passing verification check）</li>
  <li>PCB: プリント基板（Printed Circuit Board）</li>
  <li>PD: 比例・微分制御器（Proportional-Derivative controller）</li>
  <li>PINN: 物理情報ニューラルネットワーク（Physics-Informed Neural Network）</li>
  <li>PR: プルリクエスト（Pull Request）</li>
  <li>RAM: ランダムアクセスメモリ（Random-Access Memory）</li>
  <li>RAPL: Running Average Power Limit</li>
  <li>RCE: Reality Code Engine</li>
  <li>RK4: 4次ルンゲ・クッタ積分器（Fourth-Order Runge-Kutta integrator）</li>
  <li>RL: 強化学習（Reinforcement Learning）</li>
  <li>ROS: Robot Operating System</li>
  <li>RS: 推奨規格 RS-274X ガーバー形式</li>
  <li>RTL: レジスタ転送レベル（Register-Transfer Level）</li>
  <li>RV64IM: 64ビット RISC-V 整数・乗算命令セットアーキテクチャ</li>
  <li>SAP: ソフトウェア自動化パイプライン反証器ファミリ（Software Automation Pipelines falsifier family）</li>
  <li>SATB: 飽和ベンチマーク（Satiation Benchmark）</li>
  <li>SCPI: プログラマブル計測器用標準コマンド（Standard Commands for Programmable Instruments）</li>
  <li>SHA-256: 256ビットセキュアハッシュアルゴリズム（Secure Hash Algorithm 256-bit）</li>
  <li>SIMD: 単一命令複数データ（Single Instruction, Multiple Data）</li>
  <li>SiLA: ラボ自動化標準化規格（Standardization in Lab Automation）</li>
  <li>SINDy: 非線形力学系のスパース同定（Sparse Identification of Nonlinear Dynamics）</li>
  <li>SOC: システム・オン・チップ（System-on-Chip）</li>
  <li>SPICE: 集積回路重視型シミュレーションプログラム（Simulation Program with Integrated Circuit Emphasis）</li>
  <li>SRAM: 静的ランダムアクセスメモリ（Static Random-Access Memory）</li>
  <li>STEP: ISO 10303 製品モデルデータ交換標準</li>
  <li>STL: ステレオリソグラフィ三角形メッシュ形式（Stereolithography triangle mesh format）</li>
  <li>SUT: 被試験システム（System Under Test）</li>
  <li>SWE: ソフトウェア工学ベンチマーク・スイープ（Software Engineering benchmark sweep）</li>
  <li>TI: Texas Instruments</li>
  <li>UI: ユーザ・インタフェース（User Interface）</li>
  <li>USD: Universal Scene Description / 米ドル（United States Dollar）</li>
  <li>UTF-8: 8ビット Unicode 変換形式</li>
  <li>VDD: ドレイン電源電圧レール（Drain Supply Voltage Rail）</li>
  <li>VIN: キャリア入力電圧レール（Carrier Input Voltage Rail）</li>
  <li>VISA: 仮想計測器ソフトウェアアーキテクチャ（Virtual Instrument Software Architecture）</li>
  <li>V-JEPA: ビデオ共同埋め込み予測アーキテクチャ（Video Joint-Embedding Predictive Architecture）</li>
  <li>WASM: WebAssembly</li>
  <li>WASM32: 32ビット WebAssembly ターゲット</li>
  <li>WCET: 最悪実行時間（Worst-Case Execution Time）</li>
</ul>

*2026年12月2日（コミット `652b5b6` における `openie-research-experiments`、`Signed Provenance · Self-Checked`）。インタラクティブ 60fps ブラウザラボ：[Lab #19 (`/tutorials/?lab=lab-19-formulaic-dreaming-lut`)](/tutorials/?lab=lab-19-formulaic-dreaming-lut)。スタンドアロン Apache-2.0 再現キット：[Kit #21 (`kits/formulaic-dreaming-mastery/`)](/replication/#formulaic-dreaming-mastery) および [Kit #20 (`kits/post-structuring-and-e1-crossing/`)](/replication/#post-structuring-and-e1-crossing)。Cleanroom Mastery Suite：[cleanroom.openie.dev](https://cleanroom.openie.dev) および [cleanroom.openie.dev/flowrs/](https://cleanroom.openie.dev/flowrs/)。*

<div id="abstract" class="anchor-alias" aria-hidden="true"></div>

## 要旨

ソフトウェアシステムおよび身体化された物理システムは、本番リポジトリや物理アクチュエータに触れる前に制御器を合成し、欠陥を修復し、反事実的な設計を検証するため、しばしば*ドリーミング*（*dreaming*：夢見・内部想像推論）と呼ばれるオフライン想像にますます依存するようになっている。現代の機械学習研究は、この移行を自己回帰型の大規模言語モデル（LLM）から生成型または潜在空間型のニューラル*ワールドモデル*（*world models*）への移行として位置づけている。本研究は、ニューラル・ワールドモデルの段階で立ち止まることがなぜ指数関数的な熱力学的ギャップおよび安全性保証ギャップを未解決のまま残すのかを明らかにする。すなわち、**ニューラル・ワールドモデルは依然として数式ではない**のである。密な浮動小数点重み行列の内部で状態遷移を近似することは、ヨハネス・ケプラーの圧縮された関数方程式ではなくティコ・ブラーエの経験的数表構造を温存することに等しく、多段ロールアウトにわたって超線形のシンプレクティック・ドリフトを引き起こし、想像上の軌道ごとに何ワットもの電力を消費し、解析的な安全性証明書を放棄してしまう。

我々は厳密な6層習熟階層（six-tier mastery hierarchy）を定式化し、実証的に監査する。

$$\text{LLM} < \text{World Model} < \text{True Compressed Formulaic Representation} < \text{Compute} < \text{Searchable World} < \text{LUT}$$

`±18%` のペイロード不確実性を伴う障害物跨ぎ2自由度マニピュレータの `32` シナリオおよび保存系の `200` ステップ・ハミルトニアン・プローブ `8` 件（`Kit #21`、コミット `652b5b6` におけるプロトコル `FDM-6TIER-v1`）にわたり、NVIDIA Jetson AGX Thor 開発者キット上の直流シャント・テレメトリ（`measured_j`：`TI INA238` キャリア全体 `VIN` および `TI INA3221` レールシャント）と `unmetered` の Apple M5 Max ホストを併用した検証により、スループットと1ジュールあたりの物理ロールアウト数の双方において全6層にわたる厳密な単調増加順序が確認された。すなわち、**`VIN` `measured_j` あたりのロールアウト数は `0.008353 < 7.5925 < 45.2476 < 640.1491 < 1,311.7932 < 431,345.5815`** である。ダイナミクスを **`374 B` の厳密な記号数式**（`-O3` コンパイル済み浮動小数点ニューラル・ワールドモデルより `744.77×` 小さく、`8B` 量子化 LLM より `1.344 × 10^7×` 小さい）へと圧縮することで、`200` ステップのエネルギー・ドリフトは **`205.0×` 削減**され（`38.806% -> 0.189%`）、Linux `GCC 13.3.0` と macOS `Clang 21.0.0` の双方でビット完全一致（`d8dd7d3813f887d4`）のゼロ浮動小数点 `Q32.32` 固定小数点計算へとロワリングされる。さらにこれは、**物理1ジュールあたりニューラル・ワールドモデルの `172.77×`**（LLM の `157,044.6×`）もの世界をドリーミングして衝突 `0` 回で **`32 / 32`（`100.0%`）** の障害物タスクを完遂する反事実的**探索可能ワールド（Searchable World）**を解放し、承認された方策を `65,536` セルの $O(1)$ ルックアップテーブル（`LUT`）へと結晶化させることで、**1クエリあたり `0.982 ns` および総計 `28.98 nJ` `VIN` `measured_j`（1ジュールあたりのホライズン数で LLM の `5.16 × 10^7×`）**での実行を達成する。最後に、**Cleanroom Mastery Suite** がいかにして **RCEdit Studio**、**flowRS**（`flowrs.openie.dev`）、**openIE CAD**（`cad.openie.dev`）、**MathGround**（`mathground.ai`）、および **Pattern-Lang**（`pattern-lang.ai`）を統合し、ソフトウェア工学、実機ハードウェア・信号・ウェットラボ、およびマルチフィジックス・シミュレーションにわたってこの6層ラダーを実用化するかを示す。

**平易な言葉で**

1. 言語モデルで次の単語を推測するのは高コストでもろい。ニューラル動画や潜在空間の「ワールドモデル」を訓練する方が優れているとはいえ、それでも正確な物理方程式を発見する代わりにぼやけた重みテーブルを丸暗記しているため、長期計画では小さな誤差が雪だるま式に膨れ上がる。
2. 幾何学、代数、および物理的不変条件をごく小さな厳密な数式に圧縮し、整数の固定小数点演算で実行すれば、機械は1ジュールあたり何十万通りものコードとシミュレーションの未来をドリーミングし、危険な経路を早期に切り捨て、勝ち残った反射動作を1ステップのルックアップテーブルに保存できる。
3. Cleanroom はこれらの要素を1つの習熟スイートとして統合する。ソフトウェア・リポジトリ向けの `RCEdit Studio`、ハードウェア・リアルタイム信号・科学計測器・個人知識ボールト向けの `flowRS`（ハードウェアが作動する前に人間のハッシュ承認を強制）、そしてコードとシミュレーションにおける低エネルギー・ドリーミングを担う `openIE CAD` + `MathGround` + `Pattern-Lang` である。

---

<div id="1-global-research-synthesis-dreaming-in-neural-world-models-vs-formulaic-discovery" class="anchor-alias" aria-hidden="true"></div>

## 1. グローバル研究統合：ニューラル・ワールドモデルにおけるドリーミング対数式的発見

ロボティクス、自律科学、およびソフトウェア合成にわたり、不可逆な行動を確定する前に内部モデルの中で*ドリーミング*を行うオフライン反事実ロールアウトは、Richard Sutton の Dyna アーキテクチャ [1] や Ha と Schmidhuber の *World Models* [2] に遡る、サンプル効率の高い知能の中核メカニズムとして浮上してきた。2023年から2026年にかけて、そのドリーミングの基盤をめぐり4つの異なる研究パラダイムが競い合ってきた。

1. **生成動画およびピクセル拡散ワールドモデル。** NVIDIA の *Cosmos* [3] や Google DeepMind の *Genie 2* / *Genie 3* [4] などの産業用基盤ワールドモデルは、行動やテキストプロンプトに条件づけられた視覚的に豊かな反事実動画ストリームを合成する。人間のプレビュー向けとしては視覚的表現力が高いものの、ピクセルレベルの拡散モデルや自己回帰動画トークナイザはデータセンタ GPU 上で毎秒数十フレームを描画するために `30-700 W` を消費し、明示的な剛体接触ヤコビアンやキルヒホッフの回路制約を欠いており、訓練時のカメラ分布の外へ外挿すると物理的に許容されないめり込み（貫通）を幻覚してしまう。
2. **潜在状態空間および共同埋め込みワールドモデル。** Hafner らの *DreamerV3* [5]（`arXiv:2301.04104`）は多様なドメインにわたり回帰型状態空間モデルの内部で潜在軌道を想像することで方策を訓練し、Meta の *V-JEPA 2* [6]（`arXiv:2506.09985`）はピクセル再構成を行わずにゼロショットのロボット計画を実現するため、抽象的な埋め込み空間（約 `~1.2B` パラメータ）でマスクされた時空間表現を予測する。潜在予測器はピクセル描画の無駄を省き、ヒューリスティックな提案事前分布としては有効に機能する（OpenIE のカスケード・ギア `G3` における `FormJEPA` [7] と同様）。**しかし、潜在ニューラルネットワークも依然として数式ではない。** 状態遷移は経験リスク最小化によって訓練された数十万から数十億個の浮動小数点重みに分散符号化されたままである。
3. **物理構造化事前分布、記号回帰、および Wake-Sleep ライブラリ圧縮。** Greydanus、Dzamba、Yosinski の *Hamiltonian Neural Networks*（`HNN`、`arXiv:1906.01563` [8]）および Cranmer らの *Lagrangian Neural Networks*（`LNN` [9]）は、制約のない多層パーセプトロン（`MLP`）が長期ロールアウトにわたって体系的にエネルギー保存則に違反することを実証し、シンプレクティック事前分布の導入を動機づけた。ニューラル重みから明示的な方程式へとさらに踏み込んだ Brunton、Proctor、Kutz の *SINDy* [10]、Udrescu と Tegmark の *AI Feynman*（`arXiv:1905.11481` [11]）、Ellis らの Wake-Sleep 型 *DreamCoder*（`arXiv:2006.08381` [12]）、Romera-Paredes らの *FunSearch*（*Nature* 2023 [13]）、および Trinh らの *AlphaGeometry*（*Nature* 2024 [14]）は、ドメインの構造が決定的な検証器によって検査される**短い実行可能プログラムまたは閉じた解析的数式**へと圧縮されたとき、分布外汎化性能が飛躍的に向上すると同時に表現サイズが3桁から7桁縮小することを示している。
4. **超並列物理エンジンとハードウェア・ルックアップ蒸留。** 身体化シミュレーションにおいて、*Genesis*（GPU 上で `43M+ FPS` の剛体・変形体シミュレーション [15]）および DeepMind の *MuJoCo Warp / MJX* [16] は、最小限のネイティブ・カーネルへとロワリングされた解析的な多関節剛体方程式が毎秒数百万もの反事実ワールドをシミュレートし、生成動画モデルを何桁も上回る速度を達成することを実証している。さらにデプロイの最下層では、Umuroglu らの *LogicNets*（`arXiv:2004.03021` [17]）、Petersen らの *Deep Differentiable Logic Gate Networks*（`DiffLogic`、`arXiv:2206.04140` [18]）、および OpenIE の *Downward LUT6 Compilation*（`LUT-Adapt` [19]）が、有界な制御写像がひとたび検証されれば、それを内容アドレス指定 SRAM や FPGA ルックアップテーブル（`LUT`）へと直接蒸留することで、実行時推論を単一ナノ秒・サブ `30 nJ` のテーブル参照へと縮退させられることを示している。

これら4つの潮流を統合すると、世間でよく語られる*「LLM 対ワールドモデル」*という二項対立が、なぜ物理的最適解の3分の2手前で止まっているのかが明らかになる。LLM からニューラル・ワールドモデルへ移行しても、表層のテキスト・トークンが密な潜在ベクトルに置き換わるだけで、**計算は依然として近似的な重みテーブルの内部に閉じ込められたままである**。真の相転移は Tier 3（経験的観測を厳密かつ検証可能な**数式表現**へと圧縮する段階）で生じる。なぜなら、数式だけがゼロ浮動小数点の最小計算（Tier 4）、コードとシミュレーションを横断するバリア枝刈り付き反事実探索（Tier 5）、および下向きの $O(1)$ `LUT` 結晶化（Tier 6）を同時に解き放つからである。

![NVIDIA Jetson AGX Thor の DC シャント上で実測された6層の数式的習熟およびコード＋シミュレーション・ドリーミング階層と、Cleanroom Mastery Suite の5つの柱を示す図。](/figures/formulaic-mastery-dreaming/six-tier-mastery.svg)

*図 1. 6層の数式的習熟階層（`Kit #21 @ 652b5b6`、NVIDIA Jetson AGX Thor 上の物理 `TI INA238` `VIN` `measured_j` 実測値）と、Cleanroom Mastery Suite を構成する5つの運用エンジン（`RCEdit Studio`、`flowRS`、`openIE CAD`、`MathGround`、および `Pattern-Lang`）。*

---

<div id="2-formalizing-the-six-tier-mastery-hierarchy" class="anchor-alias" aria-hidden="true"></div>

## 2. 6層習熟階層の定式化

$\mathcal{X} \subset \mathbb{R}^d$ を物理的または計算的な状態空間、$\mathcal{U} \subset \mathbb{R}^m$ を行動またはコード摂動のアルファベット、$f^\star : \mathcal{X} \times \mathcal{U} \to \mathcal{X}$ を保存構造不変量 $H : \mathcal{X} \to \mathbb{R}$（全機械的ハミルトニアン・エネルギーや会計上の貸借一致保存など）および安全許容集合 $\mathcal{S} = \{x \in \mathcal{X} : h_{\text{safe}}(x) \ge 0\}$ を持つ真のプラントまたは状態機械遷移とし、$T \in \mathbb{N}$ を計画ホライズンとする。構造的習熟度が段階的に高まる6つの表現を比較する。

1. **Tier 1（`LLM`：自己回帰型表層トークン・ロールアウト）。** 状態と軌道は可変長の `UTF-8` 文字列へと直列化され、$O(10^9\text{--}10^{11})$ 個のパラメータ上で自己回帰的にデコードされる。想像上のロールアウト1回ごとに何百回もの行列・ベクトル DRAM スイープを要し、シンプレクティック構造、幾何学的衝突多様体、および単位不変性を一切持たない。
2. **Tier 2（`World Model`：密ニューラル状態・行動予測器、*依然として数式ではない*）。** 学習された遷移ネットワーク $\hat{f}_\theta : \mathcal{X} \times \mathcal{U} \to \mathcal{X}$（または潜在ダイナミクス $\hat{z}_{t+1} = g_\theta(z_t, u_t)$）は、1ステップの経験損失を $\mathbb{E}[\|\hat{f}_\theta(x, u) - f^\star(x, u)\|_2^2] \le \varepsilon_1^2$ 以下に抑える。しかし $\hat{f}_\theta$ は $f^\star$ の厳密な生成方程式によって拘束されていないため、展開された $T$ ステップ誤差は感度ヤコビアン $L_f > 1$ に沿って最悪ケースで指数関数的に増幅し、不変量の等位集合を跨いで $H(\hat{x}_T) - H(x_0) \ne 0$ へとドリフトする。その結果、真の物理系では衝突している（$h_{\text{safe}}(x_t) < 0$）にもかかわらず、想像上の軌道が障害物境界を安全（$h_{\text{safe}}(\hat{x}_t) \ge 0$）と誤分類する事態が生じる。
3. **Tier 3（`True Compressed Formulaic Representation`：正準記号 AST）。** 最小記述長（`MDL`）圧縮と法則発見（`Pattern-Lang` + `MathGround` + `openIE CAD` + `RCE` の正準 `Form`）により、状態遷移は厳密なオイラー・ラグランジュ慣性項 $M(q)\ddot{q} + C(q,\dot{q})\dot{q} + g(q) = \tau$、厳密な B-Rep 符号付き距離 $h_{\text{safe}}(q)$、および厳密な保存構造を符号化したバイト長 $|F_{\text{sym}}| \ll |\theta|$ のコンパクトな型付き記号式 $F_{\text{sym}}$ として表現される。シンプレクティック積分または4次ルンゲ・クッタ（`RK4`）サブステッピングの下で、不変量ドリフトは何桁も低下し、表現サイズはメガバイト／ギガバイト単位から数百バイトへと縮小する。
4. **Tier 4（`Compute`：ゼロ浮動小数点・固定小数点最小カーネル）。** $F_{\text{sym}}$ は不透明な数十億重みのチェックポイントではなく明示的な代数式であるため、`L1` 命令キャッシュおよびデータキャッシュ（`< 4 KiB`）に完全に収まるゼロ浮動小数点の決定的固定小数点演算（`Q32.32` `int64` / `int128`、あるいはベアメタル `SIMD` / `Verilog` `RTL`）へと直接ロワリングされ、異種コンパイラおよび命令セット（`x86-64`、`aarch64`、`RV64IM`、`WASM32`）間でビット完全一致の状態ダイジェストを保証する。
5. **Tier 5（`Searchable World`：反事実コード＋シミュレーション・ドリーミング）。** 単一の未探索制御数式（Tier 3 または Tier 4）は1本の軌道を高速に実行できるものの、*それ単独では新たな障害物や不確実なペイロードを回避する安全な方策を合成できない*。Tier 4 のマイクロジュール単位のステップコストと Tier 3 の厳密な解析的制御バリア関数（`CBF` [20]）$h_{\text{safe}}(x_t) < 0$ および Simon-Kadane [21] の残余コスト枝刈りを組み合わせることで、シミュレーションは**探索可能ワールド（Searchable World）**へと変貌する。すなわち、候補となる**制御器コード AST** と**ロバストな物理パラメータ包絡**の双方にわたって同時にドリーミングを行い、安全性バリアまたはエネルギーバリアに違反した正確なティックで許容不能な反事実ブランチを即座に打ち切ることで、破綻が確定したホライズンを最後まで計算してジュールを浪費することを防ぐエンジンである。
6. **Tier 6（`LUT`：下向き結晶化された $O(1)$ 内容アドレス指定反射）。** Tier 5 が量子化された状態セル（またはソフトウェアにおける De Bruijn 責務ハッシュ）にわたって無衝突かつロバストな制御写像 $\pi^\star : \mathcal{Q}_{\text{cell}} \to \mathcal{U}$ を検証すると、下向きコンパイルが承認済みの解をフラットなキャッシュ常駐ルックアップテーブル（`LUT`）へと表形式化する。オンライン実行は微分方程式の積分も木探索も完全にバイパスし、ホライズン全体の方策クエリを $O(1)$ 時間（`< 1 ns`）かつ数十ナノジュールで解決しつつ、包絡外の厳密な未踏状態のみをラダーの上位層へとエスカレーションする。

<div id="why-the-unlock-is-exponential-not-merely-linear" class="anchor-alias" aria-hidden="true"></div>

### なぜこの解放は単なる線形ではなく指数関数的であるのか

6層チェーンを駆け上がることは、一定割合の速度向上を足し合わせるのではなく、4つの独立した物理的因子を掛け合わせる効果をもたらす。

$$
\text{Dreamed Safe Horizons per Joule} \;=\; \underbrace{\frac{1}{J_{\text{byte-move}}(|R|)}}_{\text{1. MDL Memory Fit (SRAM vs. DRAM)}} \;\times\; \underbrace{\frac{1}{N_{\text{ops/tick}}}}_{\text{2. Exact Algebraic Sparsity}} \;\times\; \underbrace{\frac{T}{\mathbb{E}[\tau_{\text{prune}}]}}_{\text{3. Early Barrier Pruning}} \;\times\; \underbrace{T \cdot K_{\text{search}}}_{\text{4. Horizon-to-}O(1)\text{ LUT Collapse}}
$$

1. **メモリ階層の相転移（`DRAM` -> `L1 SRAM`）：** Horowitz の `45 nm` / `7 nm` CMOS エネルギー表によれば、オフチップ `DRAM` 読み出しはローカルレジスタ／`L1` `SRAM` 読み出しに比べて1ビットあたり `100-640×` ものエネルギーを消費する [22]。`5.03 GB` の LLM やメガバイト規模のニューラル・ワールドモデルを **`374 B`** の数式へと圧縮することで、`DRAM` 帯域律速のテンソル・ストリーミングからキャッシュミス・ゼロの `L1` レジスタ実行へと直接移行できる。
2. **ホライズン複合忠実度：** 1ステップ遷移誤差が経験的な重み補間ではなく厳密な構造方程式によって抑えられるとき、有効な計画ホライズン $T_{\max}$ はニューラル・ヤコビアンの爆発による対数的崩壊を起こさず、積分器の打ち切り誤差 $O(\Delta t^4)$ に反比例して伸びるため、数秒規模の物理接触計画が不可能から日常的処理へと変わる。
3. **反事実ブランチの早期枝刈り（$T / \mathbb{E}[\tau_{\text{prune}}]$）：** `CBF` 安全性証明書 $h_{\text{safe}}(x_t)$ がドリーマー内部の解析式として与えられているため、安全でない候補コード方策は平均してホライズンの中盤（`Kit #21` では `38.93 / 80` ティック）で打ち切られ、固定小数点ロワリングに加えて1ジュールあたりの実効反事実スループットをさらに約2倍に引き上げる。
4. **償却される $O(1)$ 結晶化：** Tier 5 で一度ドリーミングされた反事実ワールドは、繰り返される何百万回もの Tier 6 `LUT` 参照にわたって償却され、探索計算を恒久的な $O(1)$ 反射資本へと転換する。

---

<div id="3-cleanroom-as-the-sovereign-mastery-suite-rcedit--flowrs--dreaming-triad" class="anchor-alias" aria-hidden="true"></div>

## 3. 自律型習熟スイートとしての Cleanroom（`RCEdit` + `flowRS` + ドリーミング三つ組）

Cleanroom（`cleanroom.openie.dev`）は、コンピュータ知能の時代に数式的習熟をもたらすために設計された Open Interface Engineering の統合ツールスイートである。単一モデルの周囲にチャット・ラッパーを被せるのではなく、Cleanroom はソフトウェア、物理ハードウェア／ラボ、およびコード＋シミュレーション・ドリーミングにわたる5つの専門的かつ決定的なエンジンを結合している。

| スイートの柱 | 主な提供サーフェス | 解決する中核的な工学的課題 | 6層習熟における役割 |
|---|---|---|---|
| **1 · `RCEdit Studio`** | [`cleanroom.openie.dev/rcedit/`](https://cleanroom.openie.dev/rcedit/) · `/workbench/` | アクティブな GitHub Linguist `855` 言語（文法実測済みフロントエンド `286` 種）にわたる多言語ソフトウェア開発と Day-2 ライフサイクル保守、`8D` ハイパーグラフ・コードストレージ、プロンプト不要の `SWE-sweep` バグ発見、およびサブミリ秒の `Lux` `UI` デザインゲート（`~309 µs/画面`、LLM 呼び出し `0` 回）。 | 表層リポジトリを正準 `Form` へと圧縮し（`Tier 3`）、`11` 種の CPU `ISA` + `5` 種の GPU ターゲット上で実行し（`Tier 4`）、検証済み修復を探索し（`Tier 5`）、`G0` De Bruijn 結晶へと定着させる（`Tier 6`）。 |
| **2 · `flowRS`** | [`cleanroom.openie.dev/flowrs/`](https://cleanroom.openie.dev/flowrs/) · [`flowrs.openie.dev`](https://flowrs.openie.dev/) | 物理ハードウェア・プログラミング、ライブ `DSP`／音声／レーダ信号、生体信号および `BCI`（ローカル神経データ封じ込めと明示的同意レシートを備えた `EEG`/`EMG`）、`VISA`/`SCPI` ベンチトップ計測器、`#![no_std]` `MCU`/`NPU`/FPGA `LUT` ファームウェア（`Tier-0 browser == Tier-1 native` 等価性）、`ROS 2` ロボティクス接続、自律 `SiLA 2`/`GxP` ウェットラボ、永続ワークフロー、および `Folio` v2 + `DeltaDB` セカンドブレイン・ボールトのための、**エージェント提案・決定的ワイヤ結線 IDE 兼パーソナル自律アシスタント**。 | 自然言語／音声による提案（`Tier 1/2`）を型付き `28` ノード `flowG` グラフ（`Tier 3`）、ゼロアロケーション `Rust` ループ（`Tier 4`）、シャドウ反事実実行（`Tier 5`）、および `LUT` ゲートウェア（`Tier 6`）へと橋渡しし、**いかなる物理アクチュエータやハードウェア・バスが作動する前にも人間による `SHA-256` 承認を強制する**。 |
| **3 · `openIE CAD`** | [`cad.openie.dev`](https://cad.openie.dev/) | 幾何学的・電子的・構造的・光子的身体化：解析的 `B-Rep` `CSG` および `NURBS` ソリッド（`STEP`/`STL`）、`KiCad` 回路図／`PCB` `DRC`（`RS-274X` ガーバー）+ `SPICE` 回路シミュレーション、`FEA` 応力・熱場解析、および `184` 演算子を備えた光学・フォトニクス・量子ワークベンチ。 | 厳密な符号付き距離形状、慣性テンソル、回路方程式、および DRC バリア（`Tier 3`）を供給し、物理エージェントが幻覚動画ピクセルではなく真の `CAD` 多様体に対してドリーミングできるようにする（`Tier 5`）。 |
| **4 · `MathGround`** | [`mathground.ai`](https://mathground.ai/) | 力学、熱力学、および制御理論にわたる記号代数、厳密有理数、次元・単位検査、微分保存方程式、ならびに `Lean 4` 証明エクスポート。 | 単位やスケーリングの不整合を排除し、`CBF`／リアプノフ安定性証明書（`Tier 3`）を証明して `Q32.32`（`Tier 4`）および厳密な `4,352` ビット Kulisch アキュムレータへと直接ロワリングする。 |
| **5 · `Pattern-Lang`** | [`pattern-lang.ai`](https://pattern-lang.ai/) | 生のトレース、ログ、およびセンサストリーム上の合成的不変量発見と構造的プログラム圧縮。 | ノイズを含む軌道から最小限の `374 B` 級記号数式（`Tier 3`）を抽出し、解決済みレジームを下向きに `SRAM`/FPGA `LUT6` 反射回路（`Tier 6`）へとコンパイルする。 |

<div id="why-rcedit-and-flowrs-form-two-complementary-halves-of-mastery" class="anchor-alias" aria-hidden="true"></div>

### なぜ `RCEdit` と `flowRS` は習熟の相補的な両輪を成すのか

ソフトウェア保守（`RCEdit Studio`）と物理・運用自動化（`flowRS`）は、生の LLM エージェントの下では鏡像関係にある理由によって破綻する。
- **ソフトウェア・リポジトリ**においては、リポジトリを正準ハイパーグラフへと持ち上げない限り（`Kit #19` および `Kit #20`）、無制約なトークンループが毎ターン約 `~85%` の静的ファイルを再読取りし [23]、コンテキスト共有 AST ミュータントの `99.5%` を見逃し（`Kit #8`）、繰り返し発生する編集のたびに推論ワットを再支払いし続ける。
- **ハードウェア、生体信号、科学計測器、およびウェットラボのパイプライン**においては、無制約な言語モデルに命令型の `Python` グルーコードや直接的なシリアルコマンドを即興生成させると、機器の損傷、タイミングジッタ、暗黙の単位エラー、および同意なきテレメトリ流出の危険を招く。`flowRS` は AI を厳格に**グラフ提案**のみに閉じ込めることでこれを解決する。すべてのブロックはコンパイル時の単位・サンプリングレート・`WCET` 検査を備えた `28` 個の決定的 `flowG` プリミティブへとロワリングされ、インストール不要のブラウザ・シミュレータ（`Tier-0`）とコンパイル済みネイティブ `#![no_std]` `Rust`（`Tier-1`）で同一に動作し、ローカルファーストの `Folio` v2 + `DeltaDB` セカンドブレイン・ボールトに出所履歴を記録し、物理ピン、`ROS 2` トピック、または `SiLA 2` 分注機に触れる前に必須の人間による `SHA-256` 署名ラッチで停止する。

---

<div id="4-empirical-verification-i--six-tier-formulaic-dreaming-benchmark-kit-21-protocol-fdm-6tier-v1" class="anchor-alias" aria-hidden="true"></div>

## 4. 実証検証 I：6層数式的ドリーミング・ベンチマーク（`Kit #21`、プロトコル `FDM-6TIER-v1`）

<div id="41-experimental-setup-and-pre-registered-plant" class="anchor-alias" aria-hidden="true"></div>

### 4.1 実験設定および事前登録プラント

`Kit #21`（コミット `652b5b6` における `openie-research-experiments/kits/formulaic-dreaming-mastery/`、`Signed Provenance · Self-Checked`）は、同一の非線形物理制御ベンチマーク上で全6層を評価する。対象プラントは平面2リンク回転関節ロボット・マニピュレータ（リンク長 $l_1 = 0.30\text{ m}$, $l_2 = 0.28\text{ m}$、公称リンク質量 $m_1 = 1.20\text{ kg}$, $m_2 = 0.95\text{ kg}$、関節粘性減衰 $b = 0.08\text{ N}\cdot\text{m}\cdot\text{s/rad}$、重力加速度 $g = 9.81\text{ m/s}^2$、トルク飽和 $|\tau_i| \le 14.0\text{ N}\cdot\text{m}$、ホライズン $\Delta t = 20\text{ ms}$ で $T = 80$ ティック）であり、外輪領域の $(x_{\text{obs}}, y_{\text{obs}}) = (0.34\text{ m}, 0.25\text{ m})$・半径 $r_{\text{obs}} = 0.095\text{ m}$ に配置された円筒障害物を跨いで `32` 個の目標姿勢へ到達するタスク（`SHA-256 = 3febe574671b506547ee241dfed4dbe9b239125e05863a784997853500cd512c`、`BLAKE3 = d480e563421b9e8a401bf9f22a291a6a9cf702ef1b3beb5725c44a8ba8b76bd9`）を、`±18%` の先端ペイロード質量摂動（$m_2 \in \{0.82, 1.00, 1.18\}\times m_{2,\text{nom}}$）の下で課すほか、無外力保存系（`b = 0`, $\tau = 0$）における `200` ステップのシンプレクティック・エネルギー保存プローブ `8` 件を併せて実施する。

ハードウェア電力テレメトリ（`measured_j`）は **NVIDIA Jetson AGX Thor Developer Kit**（`14` コア `aarch64`、`Linux 6.8.12-1021-tegra`、`GCC 13.3.0`、`122.86 GiB` RAM）上で記録され、3系統の物理 DC シャントを `~180-185 Hz` でサンプリングした。内訳はキャリア全体の `VIN_CARRIER`（`TI INA238`、`/sys/class/hwmon/hwmon5/power1_input`）、`VDD_GPU`（`TI INA3221` チャネル1）、および `VDD_CPU_SOC`（`TI INA3221` チャネル2）である。異種アーキテクチャ間の決定性は **Apple M5 Max** ワークステーション（`18` 論理コア、`Darwin 27.2.0 arm64`、`Clang 21.0.0`、`128.0 GiB` RAM、`unmetered`）上で検証した。SATB `Falsifier 6`（実行前後のアイドル・ドリフト閾値 `<= 5.0%`）に照らすと、`VDD_GPU` のアイドル・ドリフトは `0.17% <= 5.0%`（`PASS`：`2.375 W -> 2.371 W`）であった一方、`VDD_CPU_SOC`（`25.80 W -> 8.93 W`）および `VIN_CARRIER`（`45.08 W -> 24.58 W`）は `5.03 GB` の `GGUF` チェックポイント読込み後の mmap 解除に伴う CPU 周波数沈静化を捉えていた。したがって、閾値を満たさないレールでは `A2` アイドル差し引きを適用せず、以下に報告するすべてのジュール値は未差し引きの生の物理 `measured_j` として計上している。

<div id="42-six-tier-results-jetson-agx-thor-measured_j--apple-m5-max-unmetered" class="anchor-alias" aria-hidden="true"></div>

### 4.2 6層の実測結果（`Jetson AGX Thor` `measured_j` および `Apple M5 Max` `unmetered`）

| 層および実行基盤 | 表現サイズ | Thor スループット（`rollouts/s`） | Apple M5 Max（`rollouts/s`） | Thor 総計 `VIN` `measured_j` | Thor `Rollouts / VIN J`（`measured_j`） | `200` ステップ保存系エネルギー・ドリフト | 安全目標達成数（衝突 `0` 回） |
|---|---:|---:|---:|---:|---:|---:|---:|
| **Tier 1 · `LLM`**（`Qwen3-8B-Q4_K_M` CUDA `llama-server`） | `5,027,553,280 B` | `0.72` | `0.74` *（台帳値）* | `2,873.05 J`（`24` ロールアウト） | **`0.008353`** | -（EE 誤差 `0.419 m`） | `0 / 16`（`0.0%`） |
| **Tier 2 · `World Model`**（`-O3` C99 `FP32` `MLP` `6->256->256->4`） | `278,544 B` | `204.16` | `307.62` | `1,078.96 J`（`8,192` ロールアウト） | **`7.5925`** | **`38.806%`**（誤差 `0.507 m`） | `0 / 32`（`0.0%`） |
| **Tier 3 · `True Compressed Formulaic Representation`**（記号 AST） | **`374 B`** | `1,198.27` | `1,577.05` | `11.49 J`（`520` ロールアウト） | **`45.2476`** | **`0.189%`**（`205.0×` 低減） | `0 / 32` *（固定数式1個、探索なし）* |
| **Tier 4 · `Compute`**（`-O3` C99 ゼロ浮動小数点 `Q32.32` 固定小数点） | **`374 B`** | `18,145.54` | `20,850.12` | `409.50 J`（`262,144` ロールアウト） | **`640.1491`** | 厳密 `Q32.32`（`d8dd7d3813f887d4`） | `0 / 32` *（未探索 `PD` 数式1個）* |
| **Tier 5 · `Searchable World`**（`-O3` C99 コード＋シミュレーション・ドリーミング） | `4,470 B` | `36,731.77` | `41,018.20` | `312.24 J`（`409,600` ワールド） | **`1,311.7932`** | 厳密 `Q32.32` + `CBF` 早期打ち切り | **`32 / 32`（`100.0%`、衝突 `0` 回）** |
| **Tier 6 · `LUT`**（`-O3` C99 `65,536` セル $O(1)$ 方策テーブル） | `262,144 B` | **`12,730,602.94`** | **`9,536,081.55`** | `9.27 J`（`3.20 × 10^8` クエリ） | **`431,345.5815`**（`28.98 nJ`/クエリ） | Tier 5 より表形式化（`0.982 ns`/クエリ） | **`32 / 32`（`100.0%`、衝突 `0` 回）** |

`receipts/kit21_jetson_thor_measured.json`（`BLAKE3 = 751f39c1...`）および `receipts/kit21_apple_m5_max_unmetered.json`（`BLAKE3 = 96896fcd...`）からは、4つの実証的知見が浮かび上がる。

1. **低い1ステップ・ニューラル誤差は破局的なホライズン・ドリフトを覆い隠す（Tier 2 対 Tier 3）。** Python インタプリタのオーバヘッドを完全に排したネイティブ `-O3` C99 へとコンパイルした場合でさえ、`278,544 B` のニューラル `MLP` ワールドモデルは `1` ステップ訓練 `MSE` こそ `0.01034` と良好であるにもかかわらず、`200` 保存ステップ後には**力学的エネルギーで `38.806%` ものドリフト**（エンドエフェクタ誤差 `0.5069 m` はアーム全長 `0.58 m` にほぼ匹敵する）を起こし、`32` 個の障害物シナリオのうち安全に解けたものは `0 / 32` であった。対照的に、**`374 B` の記号数式（`BLAKE3 = 0fddca21...`、Tier 2 より `744.77×` 小さく、Tier 1 より `13,442,656×` 小さい）**は `200` ステップのドリフトを **`0.189%`**（ドリフト `205.0×` 低減）に抑えつつ、コンパイル済み C99 ニューラルネットワークよりも**物理1ジュールあたり `5.96×` 多くのロールアウト**を実行する。
2. **異種シリコン間でビット完全一致する固定小数点決定性（Tier 4）。** `374 B` の記号方程式をゼロ浮動小数点 `Q32.32` 固定小数点 C99（`Tier 4`）へとロワリングすると、実行速度は `18,145.54` rollouts/s（Thor 上で `VIN` `measured_j` あたり `640.15` ロールアウト、Apple M5 Max 上で `20,850.12` rollouts/s）へと加速し、`GCC 13.3.0`（`Linux aarch64`）と `Clang 21.0.0`（`macOS arm64`）の双方において **`262,144` 本の 80 ステップ軌道すべてにわたり完全に同一の64ビット `FNV-1a` 状態トレース・ダイジェスト `d8dd7d3813f887d4`** を生成する。
3. **なぜ高速な計算単体でもなお探索可能ワールドに及ばないのか（Tier 4 < Tier 5）。** 単一の未探索な比例・微分（`PD`）制御数式のみを用いる Tier 3 および Tier 4 が、障害物跨ぎタスクでは依然として `0 / 32` にとどまる点に注目されたい。関節空間での直線補間が障害物の円環領域をそのまま横切ってしまうためである。Tier 4 を **Tier 5（`Searchable World`）** の内部に包み込み、解析的 `CBF` 衝突早期打ち切りと Simon-Kadane コスト限界を備えて `2` 通りのロバスト・ペイロード包絡にわたり `64` 個の非線形計算トルク＋斥力ポテンシャル＋接線渦流**コード式**候補を探索させると、**`409,600` 本の反事実ブランチのうち `307,200` 本**が平均ティック **`38.93 / 80`** で枝刈りされ（Thor と M5 Max の双方で厳密に `15,947,040` ティック）、実効スループットは **`VIN` `measured_j` あたり `1,311.79` ドリームド・ワールド（ニューラル・ワールドモデルの `172.77×`、LLM の `157,044.6×`）** へと跳ね上がり、`±18%` のペイロード不確実性の下で**衝突 `0` 回・`32 / 32`（`100.0%`）** の全シナリオ安全完遂を達成する。
4. **ナノジュール級の $O(1)$ `LUT` 定着（Tier 6）。** Tier 5 で検証された方策を `65,536` セル（`262,144 B`）の内容アドレス指定ルックアップテーブルに表形式化すると、`320,000,000` 件のオンライン・クエリ（80ステップ・ホライズン換算で `4,000,000` 回相当）を `314.20 ms`（`0.982 ns`/クエリ）、**1クエリあたり総計 `28.98 nJ` `VIN` `measured_j`（`VDD_CPU_SOC` `measured_j` で `10.70 nJ`）** で解決し、無衝突完遂率 `32 / 32`（`100.0%`）を維持したまま **`VIN` `measured_j` あたり `431,345.58` ホライズン（Tier 1 `LLM` の `51,639,600.3×`、Tier 2 `World Model` の `56,812.1×`）** を達成する。

---

<div id="5-empirical-verification-ii--paired-repository-structuring--multi-gear-crossing-kit-20-protocol-e1-e3-sap-f10-v1" class="anchor-alias" aria-hidden="true"></div>

## 5. 実証検証 II：対比較リポジトリ構造化とマルチギア交差（`Kit #20`、プロトコル `E1-E3-SAP-F10-v1`）

ソフトウェア自動化（`RCEdit Studio`）においても、まったく同じ原理が未構造化テキストのままのコールド・リポジトリ（`Tier 1/2`）と、正準**探索可能ワールド**ハイパーグラフへと索引付けされたリポジトリ（`Tier 3-6`）とを分かつ。先行する `Kit #19`（`@ fab4cf5`）において、未構造化の既存（brownfield）GitHub プルリクエスト `384` 件に対し構造化コストなし（`C_struct = 0`）でコールド `G0/G1` ルックアップを評価したところ、解決数は `3 / 384 = 0.78%`（`[0.27%, 2.27%]`）にとどまり、正準構造化の初期投資 $C_{\text{struct}} > 0$ を省略できないことが実証された。

`Kit #20`（コミット `652b5b6` における `openie-research-experiments/kits/post-structuring-and-e1-crossing/`、マニフェスト `SHA-256 = 1ea6e600ed532b7c006b5468a101115347fadc5079f5c4e2fa63fa5b2f7c028b`）は、Jetson AGX Thor の3レール DC シャント計測（`receipts/kit20_jetson_thor_measured.json`、`BLAKE3 = ff08b9da...`）の下で、この系命題の両面を直接検証する。

1. **トラック A：構造化前後での対比較による外部ブラウンフィールド評価（公開 `8` リポジトリにわたる `N = 70` PR、`SAP-F10`）。** `stretchr/testify`、`expressjs/express`、`tj/commander.js`、`spf13/cobra`、`pallets/werkzeug`、`pallets/click`、`BurntSushi/ripgrep`、および `rust-lang/regex` にわたるライブ・オラクル検証済み `FAIL_TO_PASS` マージ済みプルリクエスト `70` 件（`G2..G5` をハード無効化し、`Spec ⊥ Impl` + `100%` AST ミュータント殺傷を強制）において：
   - **`Arm 0`（`C_struct = 0`、コールド未構造化）：** **`1 / 70 = 1.43%`** を解決（`95%` Wilson 信頼区間 `[0.25%, 7.66%]`；`<= 15 LOC` の PR では `1 / 25 = 4.00%`）。
   - **独立した事前構造化パス（`C_struct`）：** PR 差分、失敗テスト、および git 履歴へのアクセスを一切遮断（アクセス `0`）したまま、ベース・ソースツリー全体から `44,157` 個の正準ハイパーノード、`1,299` 個のクローン同値グループ、および `321` 個のエントリガード／シグネチャ・スロットを、`143.5 ms`・**総計 `0.266 J` `VIN` `measured_j`**（`VDD_CPU_SOC` で `0.090 J`）で索引付け。
   - **`Arm 1`（`C_struct > 0`、構造化後 `G0/G1`）：** **`8 / 70 = 11.43%`** を解決（`95%` Wilson 信頼区間 `[5.91%, 20.96%]`；対象スコープ `<= 15 LOC` の PR では **`8 / 25 = 32.00%`** `[17.21%, 51.59%]`）。これは **`8.0×` の対比較ゲイン（改善不一致 `7` 件 対 退行 `0` 件、厳密両側 McNemar 検定 $p = 0.015625$）** であり、LLM 呼び出し `0` 回のまま複文および複数ファイルにまたがる欠陥（`stretchr/testify` `#1337`, `#1362`, `#1485`, `#1681`、`expressjs/express` `#4893`, `#5555`, `#6525`、および `tj/commander.js` `#2630`）を解決した。
2. **トラック B：マルチギア `Proposition E1` 交差（`N* = 4`）および `Proposition E3` トークン崩壊（`M = 125` の `Zipf(0.85)` 到着）。** Jetson AGX Thor 上で `125` 回の `Zipf(0.85)` タスク到着（`5` ラウンド × `25` タスク）にわたり、純粋生成（`Qwen3-8B-Q4_K_M` CUDA）と即時 `G0` 結晶化を備えた完全な `C_struct + G0..G4` カスケードを競合させた結果：
   - 検証済み完了タスクあたりの累積 `VIN` `measured_j`、トークン数、および制御された `\$1/MJ` シャントコストは、初期 `C_struct = 0.266 J` を含めても **`N* = 4` 到着時点**で純粋生成を恒久的に下回る（完了タスクあたり `662.09 J` 対 `3,657.42 J` `VIN` `measured_j` = **解決タスクあたりエネルギー `5.52×` 低減**、完了タスク数は **`30` 件 対 `7` 件**）。
   - ひとたび `G0` へと結晶化された反復タスク（ラウンド `2-5` における `G0` ヒット `13` 件）では、トークン比率が `100%`（`G4` 平均 `67.90 J` `VIN` `measured_j`）から **`0` トークン（`0.0%`）** へと崩壊する一方、未カバーのアーキテクチャ級ブラウンフィールド到着 `95 / 125` 件は、`G5` フロンティア合成と人間の意図誘導を必要とする残余比率 $1 - f$ を定量化している。

---

<div id="6-falsification-criteria-and-open-boundaries" class="anchor-alias" aria-hidden="true"></div>

## 6. 反証基準と未解決の境界

| 反証器 ID | 検証対象の主張 | 具体的な反証条件 | 現在の実証ステータス（`@ 652b5b6`） |
|---|---|---|---|
| **`FDM-F1`** · *厳密な6層ジュール順序* | 条件を揃えた多段物理ダイナミクスおよび障害物計画にわたり、`measured_j` あたりの物理ロールアウト数は `LLM < World Model < Formula < Compute < Searchable World < LUT` に従う | 外部のシャント実測再現実験（`TI INA238` / `INA3221` / `INA260`）において、同一の安全性およびホライズン許容誤差の下でいずれかの層間に逆転が観測されること | Jetson AGX Thor（`0.008353 < 7.5925 < 45.2476 < 640.1491 < 1,311.7932 < 431,345.5815` rollouts/`VIN J`）および Apple M5 Max スループットで支持；外部独立ラボによる再現検証を歓迎（[`/replication/#formulaic-dreaming-mastery`](/replication/#formulaic-dreaming-mastery)） |
| **`FDM-F2`** · *ニューラル・ワールドモデルのホライズン・ドリフト* | 無制約の密 `MLP` ワールドモデルは、同等以下のバイトサイズを持つ圧縮記号数式に対して超線形の保存系エネルギー・ドリフトを示す | 記号的保存構造を埋め込まない密浮動小数点 `MLP` が、`<= 374 B` の表現サイズで `374 B` 数式の `200` ステップ・エネルギー・ドリフト `0.189%` に並ぶかそれを上回ること | Tier 2（`278,544 B`）は `38.806%` ドリフトするのに対し Tier 3（`374 B`）は `0.189%`（`205.0×` の差）；ハイブリッド・シンプレクティック・ニューラル事前分布（`HNN`/`LNN`）は正準座標系ではドリフトを縮めるが、部分観測プラントにおける Tier 3 数式抽出を動機づける |
| **`FDM-F3`** · *ハードウェア作動ゲート（`flowRS` および `HIL`）* | 決定的な `CBF`/`WCET` 検査および人間の `SHA-256` 署名承認を通過しない限り、未承認のエージェント・グラフ変異や包絡外の Tier 6 `LUT` 行動が物理ハードウェア・バスに到達することはゼロである | 敵対的プロンプト、センサ・グリッチ、または `LUT` 量子化境界のいずれかによって、ベンチトップ実機ハードウェア上で未承認の物理書き込みまたは衝突が発生すること | `Kit #21` の Tier 5 および Tier 6 では `±18%` ペイロード不確実性の下で衝突 `0 / 32`；`MuJoCo`／ベンチトップ・シミュレーションを超えた実機ロボットアームおよび `SiLA 2` ウェットラボ実地試験は現在進行中の未解決境界である |
| **`FDM-F4`** · *変形体・乱流・部分観測レジーム* | 数式圧縮（`Pattern-Lang` + `MathGround` + `openIE CAD`）はハイブリッド残差閉包を介して剛体多関節機構の外へも拡張される | 粉粒体、乱流流体、または布接触シーンにおいて、学習済み残差なしではコンパクトな解析的閉包がいずれも許容可能な多段精度を達成できないこと | **明示的な適用範囲境界：** 剛体運動学、`SPICE` 回路、線形／モーダル `FEA`、および離散プロトコルは厳密な数式へとクリーンに圧縮される；高レイノルズ数乱流や変形体知覚では、いずれか一方を捨てるのではなく、ニューラル `JEPA` エンコーダ（`Tier 2`）から数式的保存不変量（`Tier 3`）へと状態を供給する構成が必要となる |

---

<div id="references" class="anchor-alias" aria-hidden="true"></div>

## 参考文献

<ol data-refs>
<li>R. S. Sutton, "Dyna, an integrated architecture for learning, planning, and reacting," <i>ACM SIGART Bulletin</i> 2(4), pp. 160-163, 1991. doi:10.1145/122344.122377</li>
<li>D. Ha and J. Schmidhuber, "World Models," in <i>Advances in Neural Information Processing Systems (NeurIPS)</i> 31, 2018. arXiv:1803.10122.</li>
<li>NVIDIA, "Cosmos World Foundation Model Platform for Physical AI," technical report, 2025. https://arxiv.org/abs/2501.03575</li>
<li>J. Parker-Holder et al., "Genie 2: A large-scale foundation world model," and DeepMind interactive world-model technical reports, Google DeepMind, 2024-2026. https://deepmind.google/discover/blog/genie-2-a-large-scale-foundation-world-model/</li>
<li>D. Hafner, J. Pasukonis, J. Ba, and T. Lillicrap, "Mastering Diverse Domains through World Models (DreamerV3)," <i>Nature</i>, 2025 (preprint 2023). arXiv:2301.04104.</li>
<li>M. Assran et al., "V-JEPA 2: Self-Supervised Video Models Enable Understanding, Prediction and Planning," Meta FAIR, 2025. arXiv:2506.09985.</li>
<li>Open Interface Engineering, "FormJEPA: Non-Collapse Canonical Program World Models, Federated Training, and Closed-Loop Actuator Verification," 2026. <a href="/papers/rce-form-jepa/">/papers/rce-form-jepa/</a></li>
<li>S. Greydanus, M. Dzamba, and J. Yosinski, "Hamiltonian Neural Networks," in <i>Advances in Neural Information Processing Systems (NeurIPS)</i> 32, 2019. arXiv:1906.01563.</li>
<li>M. Cranmer, S. Greydanus, S. Hoyer, P. Battaglia, D. Spergel, and S. Ho, "Lagrangian Neural Networks," in <i>ICLR Workshop on Integration of Deep Neural Models and Differential Equations</i>, 2020. arXiv:2003.04630.</li>
<li>S. L. Brunton, J. L. Proctor, and J. N. Kutz, "Discovering governing equations from data by sparse identification of nonlinear dynamical systems (SINDy)," <i>Proceedings of the National Academy of Sciences (PNAS)</i> 113(15), pp. 3932-3937, 2016. doi:10.1073/pnas.1517384113</li>
<li>S.-M. Udrescu and M. Tegmark, "AI Feynman: A physics-inspired method for symbolic regression," <i>Science Advances</i> 6(16), eaay2631, 2020. arXiv:1905.11481.</li>
<li>K. Ellis et al., "DreamCoder: Bootstrapping inductive program synthesis with wake-sleep library learning," in <i>Proceedings of the 42nd ACM SIGPLAN International Conference on Programming Language Design and Implementation (PLDI)</i>, pp. 835-850, 2021. arXiv:2006.08381.</li>
<li>B. Romera-Paredes et al., "Mathematical discoveries from program search with large language models (FunSearch)," <i>Nature</i> 625, pp. 468-475, 2024 (published online December 2023). doi:10.1038/s41586-023-06924-6</li>
<li>T. H. Trinh, Y. Wu, Q. V. Le, H. He, and T. Luong, "Solving olympiad geometry without human demonstrations (AlphaGeometry)," <i>Nature</i> 625, pp. 476-482, 2024. doi:10.1038/s41586-023-06747-5</li>
<li>Genesis Authors, "Genesis: A Generative and Universal Physics Engine for Robotics and Beyond," 2024-2025. https://genesis-embodied-ai.github.io/</li>
<li>E. Todorov, T. Erez, and Y. Tassa, "MuJoCo: A physics engine for model-based control," in <i>IEEE/RSJ IROS</i>, pp. 5026-5033, 2012, and Google DeepMind <i>MuJoCo XLA (MJX) / Warp</i> GPU acceleration documentation, 2024-2026.</li>
<li>Y. Umuroglu, Y. Akhauri, N. J. Fraser, and M. Blott, "LogicNets: Co-Designed Neural Networks and Circuits for Extreme-Throughput Applications," in <i>30th International Conference on Field-Programmable Logic and Applications (FPL)</i>, pp. 291-297, 2020. arXiv:2004.03021.</li>
<li>F. Petersen, C. Borgelt, H. Kuehne, and O. Deussen, "Deep Differentiable Logic Gate Networks," in <i>Advances in Neural Information Processing Systems (NeurIPS)</i> 35, 2022. arXiv:2206.04140.</li>
<li>Open Interface Engineering, "Downward LUT6 Compilation in a Mixture of Limits Cascade," <code>openIE-dev/lut-adapt-ai</code> v4.0 commit <code>ac0346b</code>, 2026. <a href="/papers/lut-adapt/">/papers/lut-adapt/</a></li>
<li>A. D. Ames, S. Coogan, M. Egerstedt, G. Notomista, K. Sreenath, and P. Tabuada, "Control Barrier Functions: Theory and Applications," in <i>18th European Control Conference (ECC)</i>, pp. 3420-3431, 2019. arXiv:1903.11199.</li>
<li>H. A. Simon and J. B. Kadane, "Optimal problem-solving search: All-or-none solutions," <i>Artificial Intelligence</i> 6(3), pp. 235-247, 1975. doi:10.1016/0004-3702(75)90002-8</li>
<li>M. Horowitz, "Computing's energy problem (and what we can do about it)," in <i>IEEE International Solid-State Circuits Conference (ISSCC)</i>, pp. 10-14, 2014. doi:10.1109/ISSCC.2014.6757323</li>
<li>L. Bai, Z. Huang, and X. Wang, "How Do AI Agents Spend Your Money? Analyzing and Predicting Token Consumption in Agentic Coding Tasks," 2026. arXiv:2604.22750.</li>
<li>Open Interface Engineering, "Standalone Apache-2.0 Replication Kits #19, #20, and #21," <code>openIE-dev/openie-research-experiments</code> commit <code>652b5b6</code>, 2 December 2026. <a href="/replication/">/replication/</a></li>
</ol>
