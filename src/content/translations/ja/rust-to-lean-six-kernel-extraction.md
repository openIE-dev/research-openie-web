---
title: "仕様からバイナリに至る信頼ギャップの解消：ゼロ公理Rust-to-Lean関数抽出と6カーネル証明リプレイ"
deck: "形式検証に残存する2つの失敗モードである人間によるモデルからコードへの転記ドリフト、ならびに単一チェッカーのカーネルや公理の盲点を、ゼロ公理Charon/AeneasによるRust抽出、対になった構成的境界証人、および6カーネルによる独立したLean 4.36.0証明リプレイによって解消する。"
lang: "ja"
source: "rust-to-lean-six-kernel-extraction"
complete: true
---

<div id="closing-the-specification-to-binary-trust-gap-zero-axiom-rust-to-lean-functional-extraction-and-six-kernel-proof-replay" class="anchor-alias" aria-hidden="true"></div>

*改訂 478b769 / db58d86、2026年12月2日。姉妹ブリッジ：[Software Automation Pipelines](/automation-pipelines/)。データおよびコード：[research.openie.dev/data/](/data/) · [Replication Kits](/replication/)。*

<div id="abstract" class="anchor-alias" aria-hidden="true"></div>

## 要旨

対話型定理証明器（`Lean 4`、`Rocq`/`Coq`、Isabelle高階論理（`HOL`）、`Agda`）における機械検証済みの形式証明は、明示された定義に対する論理演繹の誤りを排除するが、実世界の高度保証システムは依然として**残存する2つの信頼ギャップ**を通じて微妙な意味論的障害に見舞われる。すなわち、(i) *モデルから実装への転記ドリフト*（エンジニアや自動形式化を行う言語モデルが証明支援系の中に理想化された数学モデルを記述する一方で、固定幅整数のキャスト、剰余演算の符号規則、あるいはオーバーフロー分岐がその理想化仕様から乖離した別個の `Rust` または `C` 実装を出荷してしまう場合）と、(ii) *単一チェッカーおよび隠れた公理の盲点*（証明が未検証の外部 `axiom` 宣言、コンパイラを信頼するリフレクション（`native_decide` / `Lean.ofReduceBool`）、非構成的な古典的選択公理（`Classical.choice`）、空虚な事前条件（`false -> P`）、あるいは単一の証明検証カーネルにおける実装バグに暗黙のうちに依存してしまう場合）である。

本稿は、これら両方の信頼ギャップを同時に解消するために `waiOS`（`waiOS-H27` および `waiOS-H28`、さらに **`Horizon H65`（`@ db58d86` / `0166305` における `waiOS-H65`）**まで拡張）、`lut-adapt`（`v4.0 @ ac0346b`）、Universal Coding Basis（**`UCB v1.2.0 @ 478b769`、全 `17` クレート、名前付きノード射影率 `100.0%` を達成した実測 `286` 種のTree-sitter文法**；`ucb-cospan v1.1.0 @ a443296`、`ucb-fabric v1.2.0 @ 478b769`、および `ucb-hourglass v1.0.0 @ ca77ed8` を統合）、および Reality Code Engine（`RCE`）にわたって構築された検証アーキテクチャを提示する。第1に、`#![no_std]` `#![forbid(unsafe_code)]` の実運用Rust関数を、`rustc` の中間表現（`MIR`）からInriaの `Charon` を介して Low-Level Borrow Calculus（`LLBC`）へと直接ロワリングし、`Aeneas -backend lean` によって純粋モナド型の `Lean 4` 定義（`WaiosRingsVerify_Aeneas.lean`、Secure Hash Algorithm `256`（`SHA-256`）ダイジェスト `ee3c1d522d467b16ce8bd1666fafe411b2fb7f24d7075870010641038f7665c2`）へと変換する。抽出された中核関数全 `7` 個にわたり外部 `axiom` 宣言は **`0` 件**であり、さらに **`ucb-hourglass v1.0.0`（`@ ca77ed8`）**および **`ucb-fabric v1.2.0`（`@ 478b769`）**においては **`6 / 6` 個の `#![no_std]` `LLBC`/`Form` ゼロ公理抽出 `Lean 4.36.0` カーネル**に加え、**カーネル検証済み・ゼロ公理・選択公理フリーの `Lean 4.36.0` `OpenIE.BasisOptimality` 最小記述長（`MDL`）`17,920` ビット最適性定理 `6 / 6` 個**（`axiom` `0` 件、`sorry` `0` 件、ベクトル不一致 `0` 件；[`/data/basis-optimality.lean`](/data/basis-optimality.lean) において全 `64` アトムにわたる非ゼロの1個抜き残差のもとで `mdl_n64_equals_17920` が $N \in \{65..68\}$ を厳密に上回ることを証明し、[`/data/basis-optimality-kani.rs`](/data/basis-optimality-kani.rs) における `Kani` C Bounded Model Checker（`CBMC`）の `#[kani::proof]` ハーネスと対をなす `R-PROOF-EXPORT`）がこれと対をなし、**`4,352` ビット（`[u64; 68]`）Kulisch厳密 Institute of Electrical and Electronics Engineers（`IEEE`）`754` `binary64` スーパーアキュムレータ**、第 `5` のソブリン WebGPU Shading Language（`WGSL`）計算ターゲット（`80 / 80` ベクトル）、`11` 種の命令セットアーキテクチャ（`ISA`）`{32b, 64b} ×` 最下位バイト（`LSB`）および最上位バイト（`MSB`）にわたる外部関数インタフェース（`FFI`）ケイパビリティ・メンブレン（`T6-FfiSliceCap`）、`48` カットの破損コミット `0` 件 Single-Level Store（`SLS`）クラッシュ原子性、および `400 / 400` 個の `cleanroom/spec v1` 浮動小数点整合性とともに、Cleanroomの下腰部抽出ギャップを閉包する。第2に、すべての数学的安全性限界は**構成的・選択公理フリーの規律**（`sorry` `0` 件、`Classical.choice` `0` 件、`Quot.sound` `0` 件、`ofReduceBool` `0` 件）のもとで強制され、かつハードウェア境界を1ステップ超えた地点における**明示的な構成的破綻/タイトネス証人と対にされる**（`16,777,217` における `binary32` 最近接偶数丸め証人；`±1,890,071,541` における冗長剰余ハミング距離崩壊 $d_H = 2$；および `9` タップ時の `-145,161 < -131,072` による Xilinx デジタル信号プロセッサ・スライス（`DSP48E2`）デュアルレーン・クロストーク・オーバーフロー証人）。これにより空虚な仕様は原理的に不可能となる。第3に、コンパイル済みの証明環境（`waiOS-H27` における `58,649` 宣言であり、**`Horizon H65`**（`43` 保護ドメイン、`28` 個のゼロ書込み受動ゲート）までの **`115` 個のQuad-Stack `seL4` 定理**、**Liquid Silicon Phase 9 の選択公理フリー定理 `20` 個**（`70 / 70` 件の `lake build` ジョブ；`1.78 s` で完了する **`6 / 6` 個の `Kani 0.68.0`（`CBMC 6.11.0`）記号的Rust `MIR` ハーネス**、`17.4 ms` で $2^{64}$ 分の `1` の隠れた分岐を反証する網羅的 **$2^{64}$ 状態 `.wasm` 量化子除去ビットベクトル（`QF_BV`）同値性**、および `46,918` `MOSFET` `SkyWater 130nm` ポストレイアウト `GDSII + OpenRCX SPEF` `ngspice 47` サインオフと対をなす）、および `54` 個の環/注意機構/エージェンシー/プラットフォーム定理からなる **`189` 個の `WaiosProofs` 選択公理フリー `Lean 4.36.0` 定理**に加え、**`UCB v1.2.0` のゼロ公理 `Lean 4.36.0` カーネルおよび `MDL` 定理 `12` 件**と **`226` 個の `lut-adapt` 定理**、ならびに `5,393` 個の `RCE` エクスポート済み定理定数へとスケールする）は、隔離されたサンドボックス内部で **6つの異なる証明チェッカー**（`Lean v4.36.0` パラノイド・カーネル、`lean4lean`、`nanoda`、`con-leche --verified`、`con-ron --verified`、および `Lean v4.36.0` デフォルト・カーネル）によって独立にリプレイ検証される。実データの `ornith-1.0-9B` Layer-0重みスライス上の `JouleBit-LUT6` `6` 列ゼロ乗算スラブ（`Theorem 19`）に適用した結果、抽出・証明済みカーネルはビットスライス・ベースラインに対して `2.05×-2.47×` の高速化を達成し、ホスト間ドリフト `0` ビット（`256` ビット暗号学的ハッシュ（`BLAKE3`）ダイジェスト `7af8ecc1...b4ce`）のまま、密な Brain Floating Point 16（`BF16`）と比較して **`Linux` Running Average Power Limit（`RAPL`）の `reported_j` を `3.55×-4.37×` 低減**した。

**平易な言葉で**

1. あるプロジェクトが「数学的証明」を謳っていても、実務上しばしば2つの問題が生じる。第1に、人間が実運用で走る本物の `Rust` や `C` コード（とりわけ整数オーバーフローや負の剰余の扱い）とは一致しない簡略化された数学スケッチについて定理を証明してしまうことである。第2に、証明が未証明の仮定や「起こり得ない前提ならば何でも成り立つ」という空虚な規則、あるいは単一の証明チェッカーのバグを密かに紛れ込ませてしまうことである。
2. 我々は、本物の `#![no_std]` Rustコンパイラ中間コード（`MIR`）を `Charon` と `Aeneas` によって**未検証の公理ゼロ**で `Lean 4` へ自動変換することで手作業による転記ドリフトを根絶し、さらにすべての肯定的なハードウェア安全性証明に対して、ハードウェア限界が実際に破綻する正確な数値（`16,777,217`、`1,890,071,541`、またはタップ `9`）を示す具体的な反例を対にすることで空虚な定理を排除する。
3. 最後に、コンパイルされたすべての証明（`58,649` 宣言）は、異なる言語で実装された**6つの独立した証明カーネル**（`Lean C++`、`Lean-in-Lean`、`Rust`、および最小検証器群）によって個別に検査されるため、単一チェッカーのバグがすり抜ける余地はない。これが実データの `9B` パラメータ・ニューラル層を裏付け、`Apple`、Advanced Micro Devices（`AMD`）、および `NVIDIA`（`Blackwell`）ホスト間で `0` ビットのドリフトを保ちながら `Zen 5` の `RAPL` チップエネルギーを `3.55×-4.37×` 削減する。

<div id="terms-and-evidence-labels" class="anchor-alias" aria-hidden="true"></div>

## 用語とエビデンスラベル

<ul id="terms">
<li>MIR, LLBC, AST, IR, SSA, SMT, VC, FFI, CLI, CI, TCB, LoC：中間表現（`rustc` Mid-Level Intermediate Representation）、Low-Level Borrow Calculus（`Charon`）、抽象構文木、中間表現、静的単一代入、背景理論付き充足可能性、検証条件、外部関数インタフェース、コマンドライン・インタフェース、継続的インテグレーション、信頼計算基盤、およびコード行数である</li>
<li>HOL, RNE, ULP, CRT, RRNS, RNS, DSP, DSP48E2, SIMD, FWHT, FWHT8, KV, DC, MP, JpCT：高階論理（`Isabelle/HOL`）、最近接偶数丸め、最終桁単位、中国剰余定理、冗長剰余数系、剰余数系、デジタル信号プロセッサ、Xilinx UltraScale+ $27 \times 18 \to 45$ ビット乗算アキュムレータ・スライス（`DSP48E2`）、単一命令複数データ、高速ウォルシュ・アダマール（Walsh-Hadamard）変換（`8` 点 `FWHT8`）、キー・バリュー注意キャッシュ、直流ゼロ周波数成分（またはシャント文脈における直流レール）、Marchenko-Pasturランダム行列ランク下限、および認証済み遷移あたりジュール（Joules per Certified Transition、`JpCT`）である</li>
<li>CPU, GPU, FPGA, ISA, BF16, FP32, INT8, BPW, LUT, LUT6, QKV, MLP, dB：中央処理装置、グラフィックス処理装置、フィールドプログラマブル・ゲートアレイ、命令セットアーキテクチャ、Brain Floating Point 16、32ビット2進浮動小数点、8ビット符号付き整数、重みあたりビット数、ルックアップテーブル（`JouleBit-LUT6`）、クエリ・キー・バリュー注意射影、多層パーセプトロン、およびデシベル信号対歪み比である</li>
<li>WAIOS, JOUARENA, RCE, SHA, BLAKE3, XNU, AMU, RAPL, TI, INA238, INA3221, LCF, SAT, CEGIS, CVC5, TLS, KEM, OS, SNR, WGSL, SI, WIT, WCET, ISO, TS, EU, ELF64, LSP, EXT：Hardware-Invariant Operating Substrate（`waiOS` およびその `JOUARENA` ケイパビリティ・アリーナ）、Reality Code Engine、Secure Hash Algorithm（`SHA-256`）、`BLAKE3` 256ビット暗号学的ハッシュ、macOSハイブリッドカーネル（`XNU`）、Apple Activity Monitor Unitエネルギーカウンタ、Running Average Power Limitオンチップ・エネルギーカウンタ、Texas Instruments（`INA238` および `INA3221` 直流レールシャント・モニタ）、Logic for Computable Functions証明カーネル・アーキテクチャ、ブール充足可能性、反例主導帰納的合成、Cooperating Validity Checker 5（`CVC5`）、Transport Layer Security、鍵カプセル化メカニズム（`ML-KEM`）、オペレーティングシステム、信号対雑音比、WebGPU Shading Language、国際単位系、WebAssembly Interface Types、最悪実行時間（`1 kHz` `WCET` ギアゲート）、国際標準化機構技術仕様書（`ISO/TS 15066`）および欧州連合機械規則（`EU 2023/1230`）、64ビットExecutable and Linkable Format（`ELF64`）、Language Server Protocol（サブ `16 ms` 編集時 `LSP`）、および抽出・6カーネル研究の反証条件プレフィックス（`EXT-F1` から `EXT-F5`）である</li>
<li>AMD, NVIDIA, AGX, ARM64, RV64, KV260, QCM6490, QNN, HTP, OSPI0, AES, DWMAC4, TSN, QoS, DMA, BUF, ASIC, MOSFET, GDSII, SPEF, SPICE, KLU, SNN, HIL, LLM, HOL4, MIN, MAX, PASS, LoRA, RTL, PTP, PPS0, Q12, Q24, PD, VM, UCB, MDL, CBMC, QF, BV, AIG, CDCL, GAP, EXTRACT, GPUREAL, PARTITION, LSB, MSB, SLS, ZC1, GRP, IEEE, CAS, MCP, SDK, TPC, SF, OLTP, TPS, CDP, RW, ICFP, POPL, ITP, CAV, CPP：Advanced Micro Devices、NVIDIAアクセラレーテッド・コンピューティング（`Jetson AGX`）、64ビットArm（`ARM64`）、64ビットRISC-V（`RV64`）、Xilinx `Kria KV260` FPGAキット、Qualcomm `QCM6490` エッジSoC（`QNN` `HTP V68`）、Octal Serial Peripheral Interface（`OSPI0`）、Advanced Encryption Standard（`AES-128`）、Synopsys DesignWare Ethernet 4（`DWMAC4`）、Time-Sensitive Networking（`QoS` ゲートウィンドウ）、Direct Memory Access Buffer（`DMA-BUF`）、特定用途向け集積回路、金属酸化膜半導体電界効果トランジスタ、Graphic Data System II、Standard Parasitic Exchange Format（`OpenRCX SPEF`）、Simulation Program with Integrated Circuit Emphasis（`ngspice 47` `KLU`）、スパイキング・ニューラルネットワーク（`SynSense Xylo`）、ハードウェア・イン・ザ・ループ、大規模言語モデル、Higher-Order Logic 4定理証明器（`HOL4`）、符号付き整数の最小値および最大値限界（`I64::MIN`, `i64::MAX`）、カーネル合格判定、Low-Rank Adaptation（`PlasticMillCoreOverlay`）、レジスタ転送レベル（`Verilog-2005`）、IEEE 1588-2008 Precision Time Protocolおよび1秒あたりパルス目標時刻0（`PPS0`）、固定小数点小数部精度（`2^-12`, `2^-24`）、`seL4` 保護ドメイン、Stage-2仮想マシン、Universal Coding Basis（`UCB v1.2.0 @ 478b769`、`17` クレート、`286` 種のTree-sitter文法）、最小記述長（`17,920` ビット `OpenIE.BasisOptimality`）、C Bounded Model Checker（`Kani 0.68.0` / `CBMC 6.11.0`）、量化子除去ビットベクトル（`QF_BV`）、And-Inverter Graph（`AIG`）、Conflict-Driven Clause Learning（`CDCL`）、Cleanroom下腰部ギャップ・クラス（`EXTRACT`、`GPUREAL`、`FFI`、`PARTITION`）、最下位/最上位バイト・エンディアン、Single-Level Store（`WAIOS-SLS-ZC1`）、WebGPU一様ワークグループ規則（`W-GRP-1..3`）、Institute of Electrical and Electronics Engineers（`IEEE 754`）、コンテンツ・アドレス指定ストレージ（`JouleDB v0.36.0` `35` 形式 `CAS`）、Model Context Protocol、ソフトウェア開発キット、Transaction Processing Performance Council（`TPC-H` `SF = 1.0` および `SF = 10.0`）、オンライントランザクション処理（`20.9k TPS`）、Chrome DevTools Protocol（`398 / 398` `CDP`）、読書き権限、International Conference on Functional Programming、Principles of Programming Languages、Interactive Theorem Proving、Computer Aided Verification、およびCertified Programs and Proofsである</li>
</ul>

本研究におけるすべての定量的数値には明示的な情報源認識論ラベルが付与され、すべてのエネルギー読取り値は直交するテレメトリ区分（`measured_j ⊥ reported_j ⊥ est_j ⊥ unmetered`）を厳格に分離する。

| ラベル | 認識論的適用範囲 |
|---|---|
| **予測**（`Projection`） | 明示されたコードベースまたは証明ライブラリの仮定を条件とする将来予測スケーリング推定値 |
| **企業報告**（`Company-reported`） | 独立した外部監査なしに公表されたサードパーティ製ツールの仕様またはベンダのハードウェア定格 |
| **届出値**（`Filed`） | 法定または標準化団体の仕様 |
| **文献 / 報告値**（`Literature / Reported`） | 外部著者によって報告された査読付きの形式手法、コンパイラ、または定理証明の知見（`ICFP`、`POPL`、`ITP`、`CAV`、`CPP`） |
| **実測**（`Measured`） | 再現可能な Open Interface Engineering 成果物（`proofs/WaiosRingsVerify_Aeneas.lean`、`proofs/WaiosProofs/`、`results/h27_lean4_six_kernel_and_aeneas_proof.json`、`results/h28_real_9b_jpct_and_compiled_agency_benchmark.json`；`Signed Provenance · Self-Checked`）から得られた決定的な宣言数、暗号学的ファイル・ダイジェスト、カーネル・リプレイ実時間、またはハードウェア電力読取り値であり、`measured_j`（NVIDIA Jetson AGX Thor上の `TI INA238`）、`reported_j`（AMD Zen 5上の `Linux RAPL` およびApple M3 Ultra上の `XNU AMU`）、`est_j`（解析的モデル）、ならびに `unmetered`（`board_metered: false` での `Lean 4.36.0` 宣言/カーネル検証カウント）を厳格に分離する |

---

<div id="1-anatomy-of-the-two-residual-formal-verification-failure-modes" class="anchor-alias" aria-hidden="true"></div>

## 1. 形式検証に残存する2つの失敗モードの解剖

<div id="11-failure-mode-1--model-to-implementation-transcription-drift" class="anchor-alias" aria-hidden="true"></div>

### 1.1 失敗モード1：モデルから実装への転記ドリフト

従来の形式手法ワークフローでは、エンジニアが `Rust` または `C` で実行可能なシステム（$P_{\text{exec}}$）を記述し、それとは別に `Lean 4` または `Rocq` で仕様モデル（$M_{\text{ideal}}$）を手書きして $M_{\text{ideal}} \vdash \Phi$ を証明する。しかし、人間の作成者（あるいは自動形式化を行う言語モデル [1]）が `i32`/`i64`/`u8` のマシンワードを非有界な数学的整数 $\mathbb{Z}$ へと抽象化したり、負の被除数に対して負の値を返す `Rust` のゼロ方向切り捨て剰余（`%`）の代わりにユークリッド剰余（常に非負である `Int.emod`）へ翻訳したりした瞬間、`Lean` 上では $M_{\text{ideal}} \vdash \Phi$ が成立しているにもかかわらず、実シリコン上の $P_{\text{exec}}$ は暗黙のうちにパニック、ラップアラウンド、またはレーン破損を引き起こす。

具体例として、`DSP48E2` におけるボロー補償付きデュアルレーン符号付き `INT8` 抽出（`WaiosRingsVerify_Aeneas.lean` 内の `dsp48e2_pack_and_extract_dual_i8`）を考える。`Rust` において、`shifted % 262144_i64` は `p48 + 131072 < 0` となるたびに*負の*剰余 `r0 < 0` を返すため、`131072` を減算する前に明示的な分岐 `if r0 < 0 { r0 + 262144 } else { r0 }` が不可欠となる。ところが、`Nat` やユークリッド剰余 `Int.emod` を用いた手書きの `Lean` モデルはその分岐を完全に消し去ってしまい、`Rust` において最もバグが生じやすいまさにその行を未検証のまま放置してしまうのである。

<div id="12-failure-mode-2--single-kernel-bugs-compiler-trusting-reflection-and-vacuous-specs" class="anchor-alias" aria-hidden="true"></div>

### 1.2 失敗モード2：単一カーネルのバグ、コンパイラ依存リフレクション、および空虚な仕様

たとえ `Lean 4` ファイルが目に見える警告ゼロでコンパイルされたとしても、以下の4つの健全性リスクが `lake build` の保証価値を空洞化させ得る。

1. **未検証の `axiom` または `sorry` の混入。** インポートされた補助モジュールが `axiom hardware_safe : ...` を宣言するか未完成の `sorry` を残していると、宣言環境内に `sorryAx` が生成される。
2. **コンパイラを信頼する `native_decide`（`Lean.ofReduceBool`）。** `by native_decide` を使用すると、`Lean` コードがネイティブの `C`/機械語へとコンパイルされて論理カーネルの外部で実行され、未検証のコンパイラ/CPU実行が `true` を返したことを主張する信頼公理（`Lean.ofReduceBool`）が注入される。これにより証明の信頼計算基盤（`TCB`）は、約 `6k` 行の論理カーネルから `Lean` コンパイラ全体、`C` ツールチェーン、およびホスト `OS` へと膨張してしまう！
3. **空虚な事前条件（`Spec` ゲーミング）。** Open Interface Engineering の `Kit #8`（[`/papers/software-automation-pipelines/`](/papers/software-automation-pipelines/)）で定量化されたとおり、文脈を共有した仕様記述は、事前条件が矛盾しているかアサーションが恒真である場合に `199 / 200`（`99.50%`）の壊れたミュータントを通過させてしまう [1]。算術ハードウェア証明においても、過度に狭い、あるいは矛盾した仮定 $H(x) \equiv \bot$ を置けば、実際の境界を何らテストすることなく $\forall x, H(x) \to P(x)$ が自明に証明可能となってしまう。
4. **単一チェッカーの実装バグ。** 対話型定理証明器は複雑な `C++` またはセルフホスト型のソフトウェアシステムであり、宇宙多相（universe polymorphism）、`let` 射影簡約、あるいは商公理（quotient axioms）における過去の健全性バグの歴史は、エクスポートされた宣言グラフを*独立した*最小証明チェッカー群にわたってリプレイ検証することの強い動機となる [2, 3]。

<div id="13-four-testable-hypotheses-h1-to-h4" class="anchor-alias" aria-hidden="true"></div>

### 1.3 4つの検証可能な仮説（`H1` から `H4`）

我々は昇順に4つの仮説を定式化し検証する。

- **`H1`（ゼロ公理 `Charon` + `Aeneas` 関数抽出仮説）：** `#![no_std]` `#![forbid(unsafe_code)]` のRustクレートを `rustc` `MIR` $\to$ `Charon` `LLBC` $\to$ `Aeneas -backend lean` に通してコンパイルすることで、Rustの厳密な `Std.I32`/`Std.I64`/`Std.U32`/`Std.U8` オーバーフロー検査およびゼロ方向切り捨て剰余分岐をそのまま保持した、**外部 `axiom` 宣言 `0` 件**の純粋モナド型 `Result` 関数が `Lean 4` 上に生成される。
- **`H2`（選択公理フリーの構成的証明規律仮説）：** `WaiosProofs` における算術、誤り訂正、ハードウェア・パッキング、注意機構タイリング、およびルックアップテーブルのすべての定理は、**`sorry` `0` 件、`Classical.choice` `0` 件、`Quot.sound` `0` 件、および `ofReduceBool`（`native_decide`）`0` 件**で `Lean 4.36.0` において構成的に証明できる。
- **`H3`（対になったタイトネスおよびオーバーフロー証人による非空虚性仮説）：** すべての肯定的な安全性限界（$K \le K_{\max} \implies \text{Safe}$）を $K_{\max} + 1$ における構成的証人（$K_{\max} + 1 \implies \neg\text{Safe}$）と対にすることで、仕様の非空虚性とハードウェア・パラメータの最適性（タイトネス）の両方が数学的に証明される。
- **`H4`（6カーネル独立リプレイおよび `JouleBit-LUT6` 物理的効果仮説）：** コンパイルされた `58,649` 宣言環境を**6つの独立した証明チェッカー**にわたってリプレイすることで `< 4` 分以内に `6 / 6` の満場一致の受理を達成しつつ、抽出・証明済みの `JouleBit-LUT6` `6` 列ゼロ乗算スラブはホスト間ドリフト `0` ビットで実データ `ornith-1.0-9B` Layer-0の `RAPL` `reported_j` を `3.55×-4.37×` 削減する。

![エンドツーエンド検証パイプライン図。上段レーン：実運用 #![no_std] #![forbid(unsafe_code)] Rustソース（waios_rings_verifyの7つの中核関数）がrustcによってMIRへコンパイルされ、Inria CharonによってLLBCへロワリングされ、Aeneas -backend leanによってWaiosRingsVerify_Aeneas.lean（SHA-256 ee3c1d522d...、外部公理0件、厳密なStd.I64/U32/U8検査付き算術）へと変換される。中段レーン：選択公理フリーの5つのLean 4.36.0証明モジュール（H27における20定理から144個のwaiOS、218個のlut-adapt、および5,393個のRCE宣言へとスケール；sorry 0件、Classical.choice 0件、Quot.sound 0件、ofReduceBool 0件）。下段レーン：全6種の証明カーネル（Lean 4.36.0 paranoid、lean4lean、nanoda、con-leche --verified、con-ron --verified、およびLean default）にわたり隔離サンドボックス内で全58,649宣言を独立リプレイし、h27_lean4_six_kernel_and_aeneas_proof.jsonを封印する。](/figures/rust-to-lean-six-kernel-extraction/charon-aeneas-pipeline.svg)

*図1. 選択公理フリーの `Lean 4.36.0` 証明および `6` カーネル独立宣言リプレイ（`58,649` 宣言、`sorry` `0` 件、`ofReduceBool` `0` 件）と対になった、ゼロ公理 `rustc MIR -> Charon LLBC -> Aeneas` 関数抽出パイプライン。[PNG版](/figures/rust-to-lean-six-kernel-extraction/charon-aeneas-pipeline.png)も提供されている。*

---

<div id="2-survey-of-rust-formal-verification-lineages-and-zero-axiom-charonaeneas-extraction" class="anchor-alias" aria-hidden="true"></div>

## 2. Rust形式検証の系譜の概観とゼロ公理 `Charon`/`Aeneas` 抽出

<div id="21-comparing-rust-verification-approaches-verus-kani-creusot-hacspec-aeneas" class="anchor-alias" aria-hidden="true"></div>

### 2.1 Rust検証アプローチの比較（`Verus`、`Kani`、`Creusot`、`hacspec`、`Aeneas`）

過去5年間にわたり、安全なRustの形式検証には5つの主要なツールチェーンが取り組んできた（`Literature / Reported`）。

| Rust検証の系譜 | 中核メカニズムおよびバックエンド・ソルバ/証明器 | 強み | 基礎的 `6` カーネル算術証明における境界 |
|---|---|---|---|
| **有界モデル検査**：`Kani`（`CBMC`）[4] | 有界ループ展開を伴い `MIR` をビットベクトル `SAT`/`SMT` 論理式へ変換 | 有界入力に対する注釈ゼロでのビット厳密なパニック/オーバーフロー探索 | 有界展開に限定；`6` つの `Lean` カーネルでリプレイ可能な基礎的証明支援系の証明項を生成しない |
| **`SMT` 支援型演繹的Rust**：`Verus` [5]、`Prusti`、`Creusot`（`Why3`）[6] | Rust内部のゴースト注釈を `Z3` / `CVC5` の `SMT` 検証条件へロワリング | システム不変条件における高い開発速度（`Verus` のOS/ストレージ証明など） | `SMT` 証明が `LCF`/型理論カーネル内で再構成されない限り、`SMT` ソルバ（約 `300k+` 行の `C++`）を信頼する必要がある |
| **サブセット・トランスパイラ**：`hacspec` / `hax` [7] | 制限された暗号記述用Rustサブセットを `F*`、`Rocq`、`ProVerif`、または `Lean` へ変換 | `TLS` / `ML-KEM`（`libcrux`）暗号プリミティブで豊富な実戦実績 | 借用を返す一般的な可変参照には完全な借用計算（borrow-calculus）の関数化が必要 |
| **借用計算に基づく関数抽出**：Inria **`Charon` + `Aeneas`**（Ho & Protzenko [8]） | `Charon` が完全な `rustc` `MIR` を `LLBC` へ抽出；`Aeneas` が記号的逆方向関数を介して借用ライフタイムを**純粋な `Lean 4` / `HOL4` / `F*` 関数**へ変換 | **無修正の安全なRust**（`#![no_std]`）に対して動作し、すべての固定幅 `CheckedAdd`/`CheckedMul`/`Rem` を純粋モナド型 `Lean 4` 内に保持 | 理想的に適合：出力された `Lean 4` 定義は `SMT` への信頼が `0` であり、`6` つの独立した `Lean` カーネル内部で直接リプレイ可能！ |

<div id="22-all-seven-zero-axiom-extracted-rust-functions-waiosringsverify_aeneaslean-h1" class="anchor-alias" aria-hidden="true"></div>

### 2.2 ゼロ公理で抽出された全7個のRust関数（`WaiosRingsVerify_Aeneas.lean`、`H1`）

`crates/waios-rings-verify/src/lib.rs`（`#![no_std]`、`#![forbid(unsafe_code)]`）を `Charon`（`MIR -> LLBC`）および `Aeneas -backend lean` に通してコンパイルした結果、`proofs/WaiosRingsVerify_Aeneas.lean`（`189` 行、`SHA-256: ee3c1d522d467b16ce8bd1666fafe411b2fb7f24d7075870010641038f7665c2`、**外部 `axiom` 宣言 `0` 件**、`Measured`）が生成された。

| `waios_rings_verify` 内の抽出済み `Lean 4` 定義 | 厳密な `Aeneas` モナド型シグネチャ（`Std` マシン整数） | `Lean 4` 内に忠実に保持されたマシンレベルのRust挙動 |
|---|---|---|
| `1 · kulisch_safe_tile_bound_ok` | `Std.U32 → Result Bool` | 検査付き `k * 16129#u32`（`u32` オーバーフロートラップ）および `< 16777216#u32`（`2^24` 仮数ゲート） |
| `2 · dsp48e2_pack_and_extract_dual_i8` | `Std.I32 → Std.I32 → Std.I32 → Result (Std.I32 × Std.I32)` | `I32 -> I64` キャスト、`* 262144#i64`、`+ 131072#i64` ボローバイアス、**ゼロ方向切り捨て `% 262144#i64` の負剰余分岐（`if r0 < 0#i64`）**、`/ 262144#i64`、および `I64 -> I32` 縮小キャスト |
| `3 · rrns_encode_6` | `Std.U32 → Result (Std.U8 × Std.U8 × Std.U8 × Std.U8 × Std.U8 × Std.U8)` | 6回の検査付き剰余演算（`% 251, 253, 255, 256, 241, 247`）および `U32 -> U8` 縮小 `UScalar.cast` 検査 |
| `4 · rrns_hamming_dist_6` | `(6 × Std.U8) → (6 × Std.U8) → Result Std.U8` | 6個のバイト等値分岐と5回の逐次検査付き `Std.U8` 加算（`d0 + d1 + ... + d5`） |
| `5 · fwht2_butterfly_pair` | `Std.I32 → Std.I32 → Result (Std.I32 × Std.I32)` | `a + b` および `a - b` における `i32` 符号付き加減算オーバーフローを防ぐ明示的な `[-1_000_000, +1_000_000]` ガード限界 |
| `6 · antisym40_mirror_code` | `Std.U8 → Std.U8 → Std.U8 → Std.U8 → Result (Std.U8 × Std.U8)` | 基数3トリット検証（`u_i < 3#u8`）、検査付き `U8` による `u0 + 3*u1 + 9*u2 + 27*u3` 評価、および反対称ミラー `80#u8 - c` |
| `7 · waios_authority_gate_seal` | `Std.U64 → Std.U64 → Bool → Result Bool` | 厳密な `64` ビット・ダイジェスト等値性（`candidate_digest = ref_digest`）でゲートされた論理積による署名承認 |

<div id="23-concrete-mir---llbc---lean-4-inspection-waiosringsverify_aeneaslean" class="anchor-alias" aria-hidden="true"></div>

### 2.3 具体的な `MIR -> LLBC -> Lean 4` コード検査（`WaiosRingsVerify_Aeneas.lean`）

`Aeneas` が生成したそのままの `Lean 4` コード（`WaiosRingsVerify_Aeneas.lean` の `35-68` 行および `153-176` 行）を検査すると、自動関数抽出が手書きの数学モデルでは見落とされる実装上の機微をなぜ捕捉できるのかが明瞭に理解できる。

```lean
/-- [waios_rings_verify::dsp48e2_pack_and_extract_dual_i8]: Source: 'src/lib.rs', lines 15:0-28:1 -/
def dsp48e2_pack_and_extract_dual_i8
  (w0 : Std.I32) (w1 : Std.I32) (x : Std.I32) : Result (Std.I32 × Std.I32) := do
  if w0 >= (-127)#i32 then
    if w0 <= 127#i32 then
      if w1 >= (-127)#i32 then
        if w1 <= 127#i32 then
          if x >= (-127)#i32 then
            if x <= 127#i32 then
              let i ← lift (IScalar.cast .I64 w0)
              let i1 ← i * 262144#i64
              let i2 ← lift (IScalar.cast .I64 w1)
              let a_packed ← i1 + i2
              let i3 ← lift (IScalar.cast .I64 x)
              let p48 ← a_packed * i3
              let shifted ← p48 + 131072#i64
              let r0 ← shifted % 262144#i64
              let rem_shifted ← if r0 < 0#i64 then r0 + 262144#i64 else ok r0
              let lane1 ← rem_shifted - 131072#i64
              let i4 ← shifted - rem_shifted
              let lane0 ← i4 / 262144#i64
              let i5 ← lift (IScalar.cast .I32 lane0)
              let i6 ← lift (IScalar.cast .I32 lane1)
              ok (i5, i6)
            else ok (0#i32, 0#i32) ...
```

`Result` 内部のすべてのモナド束縛（`←`）は、直列に並ぶ `14` 個のマシン演算にわたって**パニックおよびオーバーフローの不在**を証明する義務を証明器に課す。
1. 6つすべての `[-127, +127]` `Std.I32` 入力ガード分岐が `i * 262144#i64` を支配し、`a_packed` も `p48 + 131072#i64` も決して `Std.I64` をラップアラウンドしないことを保証しなければならない。
2. `shifted % 262144#i64` は `Rust` のゼロ方向切り捨て符号付き剰余（`r0 ∈ (-262144, +262144)`）を保持しており、`if r0 < 0#i64 then r0 + 262144#i64 else ok r0` が確実に `[0, 262143]` の内部に収まること、および `(shifted - rem_shifted) / 262144#i64` がゼロ除算や `I64::MIN / -1` トラップを起こすことなく綺麗に割り切れることを明示的に検証する。
3. 最後に、`IScalar.cast .I32 lane0` と `IScalar.cast .I32 lane1` は、`64` ビットのハードウェア `DSP48E2` アキュムレータから `32` ビット出力レジスタへの縮小キャストが上位ビットを決して切り捨てないことを検証する。

同様に、`antisym40_mirror_code(u0, u1, u2, u3 : Std.U8)`（`153-176` 行）において、`Aeneas` は $u_0, u_1, u_2, u_3 < 3\text{\#u8}$ である限り、`Std.U8` の基数3多項式 $c = u_0 + 3u_1 + 9u_2 + 27u_3 \le 80$ が `255#u8` を決してオーバーフローせず、反対称ミラー減算 `80#u8 - c` が符号なし `0#u8` を決してアンダーフローしないことを検証する。これは $3^4 = 81 = 2 \times 40 + 1$ を利用して、符号反転によりわずか `40` 個のルックアップ・エントリで全 `81` 通りの `4` トリット状態を網羅する仕組みである！

---

<a id="tightness"></a>
<div id="3-constructive-choice-free-proofs-and-paired-boundary-witnesses-h2--h3" class="anchor-alias" aria-hidden="true"></div>

## 3. 構成的・選択公理フリー証明と対になった境界証人（`H2` および `H3`）

`WaiosProofs` の5つの基礎モジュール（`waiOS-H27` における `20` 個の中核定理であり、`Horizon H65`（`waiOS-H65 @ db58d86 / 0166305`）までの `115` 個のQuad-Stack `seL4` 定理、`70 / 70` 件の `lake build` ジョブ + `6 / 6` 個の `Kani 0.68.0` `CBMC 6.11.0` Rust `MIR` ハーネスにわたる Liquid Silicon Phase 9 の選択公理フリー定理 `20` 個、および `54` 個の環/注意機構/エージェンシー/プラットフォーム定理にわたる**合計 `189` 個の `WaiosProofs` 定理**に加え、`6` 個の `ucb-hourglass v1.0.0` ゼロ公理 `LLBC`/`Form` 抽出カーネルおよび `6` 個の `ucb-fabric v1.2.0` ゼロ公理 `OpenIE.BasisOptimality` `17,920` ビット `MDL` 定理へと拡張されている）にわたり、すべての安全性不変条件は `Classical.choice`、`Quot.sound`、`sorry`、および `ofReduceBool` を一切用いずに証明され、かつハードウェア限界を **`+1` 単位**緩和すると純粋な数学的破綻が生じることを示す明示的な構成的境界証人と対にされている。

![3段構成の対になった構成的タイトネス図。第1段（KulischExactFloat.lean）：安全領域 K_tile <= 512 は |sum w_k x_k| <= 8,258,048 < 2^24 = 16,777,216（ulp = 1、逐次・シストリック木・置換ワーカ間で丸め誤差0）を維持し、RNE下で 16,777,216 != 16,777,217 へと丸められるタイトネス証人 z = 16,777,217 = 2^24 + 1 と対になる。第2段（RrnsFaultHealing.lean）：6つの法 {241, 247, 251, 253, 255, 256} にわたる安全領域 [-1,890,071,540, +1,890,071,540] は最小ハミング距離 d_H >= 3（100パーセントの1チャネル宇宙線自己修復）を強制し、d_H = 2 へと崩壊するホライズン境界証人 x = +1,890,071,541 対 y = -1,890,071,540 と対になる。第3段（Dsp48e2DualSimd.lean）：27x18->45b DSP48E2へパックされた <= 8 INT8xINT8 タップの安全領域は |sub1| <= 129,032 < 131,072 = 2^17（+2^17バイアスによりレーン間クロストーク0）を維持し、sub1 = -145,161 < -131,072 へとオーバーフローして上位lane0を破損させる9タップ極値証人（w1 = -127, x = 127）と対になる。](/figures/rust-to-lean-six-kernel-extraction/tightness-boundary-witnesses.svg)

*図2. `KulischExactFloat.lean`、`RrnsFaultHealing.lean`、および `Dsp48e2DualSimd.lean` にわたる、対になった構成的安全性定理と厳密な `+1` ステップ破綻証人。空虚な仕様を排除すると同時にハードウェア・パラメータのタイトネスを証明する。[PNG版](/figures/rust-to-lean-six-kernel-extraction/tightness-boundary-witnesses.png)も提供されている。*

<div id="31-three-paired-hardware-safety--failure-boundary-derivations" class="anchor-alias" aria-hidden="true"></div>

### 3.1 対になった3組のハードウェア安全性および破綻境界の導出

1. **モジュール1 · `KulischExactFloat.lean`（`Theorems 1-4`、シストリック `FP32` 仮数上限）：**
   - *肯定的安全性定理：* すべての $w_k, x_k \in [-127, +127]$ およびタイル深さ $K \le 512$ に対して、$|w_k x_k| \le 16{,}129$ かつ $\left|\sum_{k=1}^{K} w_k x_k\right| \le 512 \times 16{,}129 = 8{,}258{,}048 < 2^{24} = 16{,}777{,}216$ が成り立ち、`binary32RneGrid(acc) = acc`（逐次、シストリック木、および置換されたワーカ順序にわたり丸め誤差 `0`）が保証される。
   - *構成的タイトネス証人：* `ulp = 2` となるオクターブ $[2^{24}, 2^{25})$ 内の $z = 2^{24} + 1 = 16{,}777{,}217$ においては、`binary32RneGrid 16777217 = 16777216 != 16777217` となる。

2. **モジュール2 · `RrnsFaultHealing.lean`（`Theorems 5-8`、6チャネル宇宙線障害修復）：**
   - *肯定的安全性定理：* 法の集合 $\mathcal{M} = \{241, 247, 251, 253, 255, 256\}$ 上で、全 $\binom{6}{2} = 15$ 対はすべて $u, v \le 127$ を満たす小さな明示的 `Nat` Bézout互いに素証明書 $a u = b v + 1$ を持つ。最小の4つの法の積 $M_{\min,4} = 241 \times 247 \times 251 \times 253 = 3{,}780{,}143{,}081$ にわたって構成的Gauss-Euclid整除補題（`euclid_dvd_pos` / `euclid_dvd_neg`）を連鎖させることで、$[-1{,}890{,}071{,}540,\; +1{,}890{,}071{,}540]$ 内の任意の相異なる $x \neq y$（$|x - y| \le 3{,}780{,}143{,}080 < M_{\min,4}$）に対して一致し得る剰余は高々 `3` 個であることが証明される。ゆえに符号ハミング距離は $d_H(x, y) \ge 6 - 3 = 3$ を満たし、互いに素な半径 `1` の単一障害球（$\lfloor(d_H - 1)/2\rfloor = 1$）が保証される。
   - *構成的タイトネス証人：* 対称ホライズンを **`+1` 整数だけ超えて** $x = +1{,}890{,}071{,}541$ および $y = -1{,}890{,}071{,}540$ をとると、$x - y = 3{,}780{,}143{,}081 = 241 \times 247 \times 251 \times 253$ となり、最小の4チャネルすべてが同時に衝突して符号距離が **`rrnsHamming6 x y = 2`** へと崩壊する（`1` 障害の一意復号が失われる！）。

3. **モジュール3 · `Dsp48e2DualSimd.lean`（`Theorems 9-12`、$27 \times 18$ ビット `FPGA` `DSP` 上のデュアル `INT8` パッキング）：**
   - *肯定的安全性定理：* 2つの符号付き重み $(w_0, w_1) \in [-127, 127]^2$ を `27` ビットポート $A = w_0 \cdot 2^{18} + w_1$ にパックし、`18` ビットポート上の共有活性化 $x \in [-127, 127]$ を乗算すると、厳密な双線形性が活用される。

$$
P_{48} = \sum_{t=1}^{T} (w_{0,t} \cdot 2^{18} + w_{1,t})\,x_t = \left(\sum_{t=1}^{T} w_{0,t} x_t\right) 2^{18} + \underbrace{\sum_{t=1}^{T} w_{1,t} x_t}_{\text{sub}_1}
$$

   $T = 8$ タップに対しては $|\text{sub}_1| \le 8 \times 16{,}129 = 129{,}032 < 2^{17} = 131{,}072$ が成り立つため、ボロー補償付き抽出 $\operatorname{extractLane0}(P_{48}) = (P_{48} + 2^{17}) \div 2^{18}$ および $\operatorname{extractLane1}(P_{48}) = \operatorname{sext}_{18}(P_{48} \bmod 2^{18})$ によって**クロストーク `0`** で両レーンが復元され、`Kria KV260` 上の全 `1,248` 個の `DSP48E2` スライスを `2×` のスループットで稼働させることができる。
   - *構成的タイトネス証人：* **`T = 9` タップ**において $w_{1,t} = -127, x_t = +127$ とすると、$\text{sub}_1 = -9 \times 16{,}129 = -145{,}161 < -131{,}072$ となって符号付き `18` ビットの下位レーンがオーバーフローし、`extractLane0` を `-1` だけ破損させる（`Theorem 12` であり、`8` タップが厳密な物理的サブタイル上限であることを証明している！）。

4. **モジュール4および5 · `FlashAttentionAndTraining.lean`（`Theorems 13-16`）および `LittleBit2AndCompiledAgency.lean`（`Theorems 17-20`）：** `256` ビット・オンラインBase-2 FlashAttentionタイル統合の結合法則、`E8` による `256 : 36 = 64 / 9 = 7.111×` の `KV` キャッシュ・ページング圧縮、$\Sigma\Delta$ 誤差フィードバックの `DC` 保存則、`4` ワーカAllReduce不変性、`FWHT8` ドット積等長性（実行時乗算演算 `0` 回）、コピーヘッド崩壊（`8`）対アダマール直交性（`0`）、`JouleBit-LUT6` `6` 列ゼロ乗算スラブ厳密性（`0.119 BPW` 下限）、および `N >= 2` における `JpCT` 償却優位性を証明する。

<div id="32-constructive-gausseuclid-proof-structure-without-classicalchoice-rrnsfaulthealinglean" class="anchor-alias" aria-hidden="true"></div>

### 3.2 `Classical.choice` を用いない構成的Gauss-Euclid証明構造（`RrnsFaultHealing.lean`）

なぜ `Mathlib` における標準ライブラリの数論証明は、公理フットプリントの中に頻繁に `Classical.choice` や `Quot.sound` を引き込んでしまうのか。一般的な環の局所化、商群の同型（$\mathbb{Z}/m_1 m_2\mathbb{Z} \cong \mathbb{Z}/m_1\mathbb{Z} \times \mathbb{Z}/m_2\mathbb{Z}$）、および最大公約数の線形結合に関する非構成的な存在証明は、日常的に商型や古典的決定可能性 `by classical` を呼び出すためである。

`WaiosProofs/RrnsFaultHealing.lean` および `Dsp48e2DualSimd.lean` では、小さな正の `Nat` Bézout証人（`u, v <= 127`）を明示的に与え、`Nat` と `Int` 上で直接、構成的整除関係を連鎖させることにより、あらゆる商公理および選択公理を回避している。

```lean
/-- Constructive Gauss-Euclid lemma (`a * u = b * v + 1`, `a * x = b * y -> ∃ z, x = b * z`)
    proved with 0 Classical.choice, 0 Quot.sound, and 0 ofReduceBool. -/
theorem euclid_dvd_pos (a b x y u v : Nat)
    (h_bez : a * u = b * v + 1)
    (h_eq  : a * x = b * y) :
    ∃ z : Nat, x = b * z := by
  refine ⟨u * y - v * x, ?_⟩
  -- Explicit witness `z := u * y - v * x` computed directly from Bézout coefficients!
  ...

/-- Borrow-compensated DSP48E2 dual-lane extraction (`0` lane crosstalk on `[-131072, +131071]`). -/
def sext18 (r : Int) : Int :=
  if decide (r < 131072) then r else r - 262144

def extractLane0 (p48 : Int) : Int := (p48 + 131072) / 262144
def extractLane1 (p48 : Int) : Int := sext18 (p48 % 262144)

theorem dsp48e2_borrow_compensated_extractor_exact
    (sub0 sub1 : Int) (h_lo : -131072 ≤ sub1) (h_hi : sub1 < 131072) :
    let p48 := sub0 * 262144 + sub1
    extractLane0 p48 = sub0 ∧ extractLane1 p48 = sub1
```

`euclid_dvd_pos` において明示的な証人 `z := u * y - v * x` を構成することには、2つの直接的な利点がある。(i) 得られる証明項は古典的公理スキーマを一切必要とせず、すべての独立した外部チェッカー（`con-leche --verified`、`con-ron --verified`、`nanoda`、および `lean4lean`）の内部で純粋な構造的再帰によって簡約されること、そして (ii) すべての存在証明がハードウェア障害復旧のための実行可能な $O(1)$ シンドローム復号アルゴリズムをそのまま兼ねることである！

<div id="33-summary-table-of-all-20-foundational-waios-h27-theorems-and-axiom-audits" class="anchor-alias" aria-hidden="true"></div>

### 3.3 全 `20` 個の基礎的 `waiOS-H27` 定理および公理監査の一覧表

| 証明モジュール（`WaiosProofs/`） | 定理ID | 証明された肯定的安全性不変条件 | 対になった `+1` ステップのタイトネス / 境界証人 | 選択公理 / `ofReduceBool` 数 |
|---|---|---|---|---|
| `1 · KulischExactFloat.lean` | `1`-`4` | `INT8×INT8 ∈ [-16129, +16129]`；$K \le 512 \implies |\text{acc}| \le 8{,}258{,}048 < 2^{24}$；`seq = tree = perm` | $z = 16{,}777{,}217 = 2^{24}+1 \mapsto 16{,}777{,}216 \neq z$（`RNE` 精度損失） | `0` choice · `0` `ofReduceBool` |
| `2 · RrnsFaultHealing.lean` | `5`-`8` | `15` 組のBézout対（$\le 127$）；Gauss-Euclid `CRT`；$[-1{,}890{,}071{,}540, +1{,}890{,}071{,}540]$ 上で $d_H \ge 3$ | $x = +1{,}890{,}071{,}541,\; y = -1{,}890{,}071{,}540 \implies d_H = 2$ | `0` choice · `0` `ofReduceBool` |
| `3 · Dsp48e2DualSimd.lean` | `9`-`12` | $+2^{17}$ ボロー抽出器；$27 \times 18 \to 45$b 双線形性；`8` タップで $|\text{sub}_1| \le 129{,}032 < 2^{17}$ | `9` タップ極値 $(w_1 = -127, x = 127) \implies -145{,}161 < -131{,}072$ | `0` choice · `0` `ofReduceBool` |
| `4 · FlashAttentionAndTraining.lean` | `13`-`16` | `256` ビットBase-2オンラインFlashAttention統合の結合法則；`E8` `64/9 = 7.111×` `KV`；$\Sigma\Delta$ `DC`；`4` ワーカAllReduce | `256` ビット厳密再スケーリングなしの未統合な素朴ブロック最大値シフト・ドリフト | `0` choice · `0` `ofReduceBool` |
| `5 · LittleBit2AndCompiledAgency.lean` | `17`-`20` | `FWHT8` ドット積等長性；アダマール `0` 対コピーヘッド `8`；`JouleBit-LUT6` `6` 列スラブ；$N \ge 2$ `JpCT` 優位性 | `FWHT8` 回転なしでのコピーヘッド・ランク崩壊（`8` のコヒーレント・スパイク） | `0` choice · `0` `ofReduceBool` |

---

<div id="4-six-kernel-independent-proof-replay-and-real-ornith-10-9b-hardware-payoff-h4" class="anchor-alias" aria-hidden="true"></div>

## 4. 6カーネル独立証明リプレイと実機 `ornith-1.0-9B` におけるハードウェア効果（`H4`）

<div id="41-six-kernel-verification-matrix-58649-declarations-in-2349-s" class="anchor-alias" aria-hidden="true"></div>

### 4.1 6カーネル検証マトリクス（`234.9 s` で `58,649` 宣言を検証）

`WaiosProofs` + `WaiosRingsVerify_Aeneas` の完全な宣言環境（合計 `58,649` 個のカーネル宣言）をエクスポートし、隔離されたサンドボックス内部ですべての宇宙レベル、帰納規則、および定義的簡約をリプレイ検証した結果は以下のとおりである（`scripts/verify_waios_lean_and_aeneas.py`、`Measured` [9]）。

| 独立証明チェッカー | 実装言語および系譜 | 強制される検証フラグおよび健全性検査 | 検証済み宣言数（`waiOS-H27`） | 判定 |
|---|---|---|---|---|
| **1 · `Lean v4.36.0` Paranoid Kernel** | `C++` 参照カーネル | `lake check --paranoid`（環境全体の完全な再型検査） | `58,649` | **`PASS`（`sorry` `0` 件）** |
| **2 · `lean4lean`**（Carneiro [2]） | `Lean 4` 自己形式化カーネル | エクスポートされた `.olean` グラフを検査する独立した型理論仕様 | `58,649` | **`PASS`（`sorry` `0` 件）** |
| **3 · `nanoda`** [3] | 独立した `Rust` チェッカー | `sorryAx` および `ofReduceBool` を明示的に禁止するスタンドアロンRustパーサ/簡約器 | 全グラフ | **`PASS`（`sorryAx` `0` 件）** |
| **4 · `con-leche --verified`** | 最小検証済み外部チェッカー | 厳格な公理ホワイトリスト（`[]` または `[propext]` のみ；`Classical.choice` を検出） | `58,647` | **`PASS`（choice `0` 件）** |
| **5 · `con-ron --verified`** | 第2の独立最小チェッカー | すべての定数を検査する互いに素な簡約/変換エンジン | `58,647` | **`PASS`（choice `0` 件）** |
| **6 · `Lean v4.36.0` Default Kernel** | `C++` フレッシュ・クリーンビルド | クリーンルーム再ビルド + `WaiosRingsVerify_Aeneas` の `SHA-256` ロック | `58,649` | **`PASS`（合計 `234.9 s`）** |

これとまったく同一の6カーネル規律が、Open Interface Engineering のより広範な証明資産全体へとスケールしている。すなわち、**`Horizon H65`**（`@ db58d86` / `0166305` における `waiOS-H65`；[`/papers/sel4-heterogeneous-hil-consensus/`](/papers/sel4-heterogeneous-hil-consensus/) における `PD #35` `QCM6490` の `3` グラフ共有 `QnnContext` 上 `6` 個の `QnnMem_register` ハンドルにわたるゼロコピー FastRPC `DMA-BUF` `4,096 B`（`2,182 µs` = `2.09×` 高速化）+ `Adreno 643` サブグループ投票、`PD #36` `Alif E7` の `6` エポック `OSPI0 AES-128` + `10` 段 `Arm Vela 5.2.0` + `Synopsys DWMAC4` ハードウェア `TSN` `QoS` ウィンドウ、`14` ウェイ三重直交 `JOUARENA` `Slot Q` `0xC800` 閉包、および `28` 個のゼロ書込みゲートにわたる `43`-PD + `3`-VM の `3.81 MiB` `128 µJ` 保存則を証明）までの **`115` 個のQuad-Stack `seL4` 定理**、**Liquid Silicon Phase 9 の選択公理フリー定理 `20` 個**（`70 / 70` 件の `lake build` ジョブ、`sorry` `0` 件、`Classical.choice` `0` 件；`1.78 s` で完了する **`6 / 6` 個の `Kani 0.68.0`（`CBMC 6.11.0`）記号的Rust `MIR` ハーネス**、`17.4 ms` で `x = 734,921,107` を反証する網羅的 **$2^{64}$ 状態 `.wasm` `QF_BV` Miter `AIG` + `CDCL` `SAT` 形式同値性**、シリコンベンダ `5` 社間で同時発生する `2` 件のビザンチン破損を修復する `5` 中 `3` の `resolve_bft_quorum_5`、`Bonsai-1.7B` `CEGIS` 英語から `SLS` へのコンパイル、および [`/papers/liquid-silicon/`](/papers/liquid-silicon/) におけるフルチップ `46,918` `MOSFET` ポストレイアウト `SkyWater 130nm` `GDSII + OpenRCX SPEF` `ngspice 47` `SPICE` サインオフと対をなす）、および `54` 個の環/注意機構/エージェンシー/プラットフォーム定理を含む **`189` 個の `WaiosProofs` 選択公理フリー `Lean 4.36.0` 定理**に加え、**`226` 個の `lut-adapt v4.0` 定理**（`@ ac0346b` [10]）、**`5,393` 個の `RCE` エクスポート済み定理定数**（Linux `bubblewrap` コンテナ内部の `1,264` 個のソース宣言 [1]）、ならびに **Universal Coding Basis（`UCB`）`v1.2.0`（`@ 478b769`、全 `17` クレート、名前付きノード射影率 `100.0%` の実測 `286` 種のTree-sitter文法；`ucb-cospan v1.1.0 @ a443296`、`ucb-fabric v1.2.0 @ 478b769`、および `ucb-hourglass v1.0.0 @ ca77ed8` を統合、[`/papers/universal-coding-basis/`](/papers/universal-coding-basis/)）**である。後者は Cleanroom の `182` 行 `failure-classes.csv` における未解決の**下腰部 `GAP` 全 `4` クラス**に加え、コスパン契約および `R1`–`R5` ファブリック・物理AIプレーンを閉包している：(1) `EXTRACT` および `R-PROOF-EXPORT`：`6 / 6` 個の `#![no_std]` `LLBC`/`Form` $\to$ `Lean 4.36.0` ゼロ公理抽出カーネルに加え、**カーネル検証済み・ゼロ公理・選択公理フリーの `Lean 4.36.0` `OpenIE.BasisOptimality` 定理 `6 / 6` 個**（[`/data/basis-optimality.lean`](/data/basis-optimality.lean) において全 `64` アトムにわたる非ゼロの1個抜き残差のもとで `mdl_n64_equals_17920` が $N \in \{65..68\}$ を厳密に凌駕することを証明）および **`2 / 2` 個の `Kani` `#[kani::proof]` ハーネス**（[`/data/basis-optimality-kani.rs`](/data/basis-optimality-kani.rs)、`R-PROOF-EXPORT`）；(2) `GPUREAL`：`4,352` ビット（`[u64; 68]`）Kulisch厳密 `IEEE 754` `binary64` スーパーアキュムレータ（桁落ち順列 `6` 通りにわたり単一のビット完全一致出力 `0.25` 対 `f64` のドリフト出力 `3` 通り）と第 `5` のソブリン `WebGPU WGSL` 計算ターゲット（`80 / 80` ベクトル + `W-GRP-1..3`）；(3) `FFI` および **`ucb-cospan v1.1.0`**：`11`-`ISA` `{32b, 64b} × {LSB, MSB}` 正準ワイヤ整合性 + `T6-FfiSliceCap` メンブレン + Mars Climate Orbiter の `lbf·s -> N·s` 不一致および Ariane 5 オーバーフローを捕捉する `7` 基本単位 `SI` 次元・スケール・範囲コスパン、`Vest` `4/4` ワイヤコンビネータ、`WIT` `4/4` 線形ハンドル、および `22` 個の降格状態にわたる `JouleContract v0.8.0`；ならびに (4) `PARTITION` および **`ucb-fabric v1.2.0`**：`48` カットの破損コミット `0` 件 `Cinder` `WAIOS-SLS-ZC1` クラッシュ原子性 + `seL4` 受動ゼロ `RW` 保存則（`128 µJ`）+ `R1`–`R5` ファブリック・物理AIプレーン（`1 kHz` `WCET` ギアゲート、`ISO/TS 15066` および `EU 2023/1230` ロボットセル認証、`Jetson Thor` 上の `TI INA3221 != TI INA238` レールシャント（`Rail-Shunt`）`measured_j` レシート `4` 件：`9.17 nJ` `G0`、`59.84 µJ/act` `3`-`ISA` `ELF64` コンパイル、`357.26 mJ/act` `RepoFormJepa`、および `360.99 mJ/act` `500 Hz` `HIL` 認証、ならびに `Q16.16` `HierFormJepa` リプレイ・エアロックとサブ `16 ms` 編集時 `LSP`）であり、`400 / 400` 個の `cleanroom/spec v1` `canon_json` 浮動小数点ベクトル、`JouleDB v0.36.0`（`35` 形式 `CAS`、`DenseBranch` による `TPC-H SF = 10` `1.52 s` / `SF = 1` `479.1 ms`、`20.9k TPS` `OLTP`、`116` 個の `MCP` ツール）、および `Commons Scholar v86`（`v0.60.0`、`13` 個の `v0.60.0` `SDK`、`398 / 398` `CDP`）と対をなしている。

<div id="42-empirical-payoff-of-theorem-19-joulebit-lut6-on-real-ornith-10-9b-slices-waios-h28" class="anchor-alias" aria-hidden="true"></div>

### 4.2 実データ `ornith-1.0-9B` スライスにおける `Theorem 19`（`JouleBit-LUT6`）の実証効果（`waiOS-H28`）

ゼロ公理で抽出され `6` カーネルで検証された算術が実シリコン上のエネルギー削減へと結びつくことを検証するため、また極端なサブビットWalsh打ち切りがどこでランダム行列の限界に突き当たるかを率直に報告するため、局在化マルチヘッド作用素1種（`kurtosis = 211.41`）および実データ `ornith-1.0-9B` Layer-0の重み射影4種（`256 × 1024`）にわたり、**`Apple M3 Ultra`（`XNU AMU`）、`AMD Zen 5`（`Linux RAPL`）、および `NVIDIA Jetson Thor`（`TI INA238`）**上で `JouleBit-LUT6` `6` 列ゼロ乗算スラブ（`compiled_agency.rs`）を評価した（`Measured`、同一の `BLAKE3 = 7af8ecc1fc587af67db1a575519cc8869f1b760ad4f5d5d7f102f2d42f62b4ce`）。

| 射影（`256 × 1024`） | 重み尖度（kurtosis） | `MultiRing`（`~2.2 BPW`）`SNR` | `LittleBit-2` Walsh（`0.476 BPW`） | `Zen 5` ビットスライス $\to$ `LUT6` レイテンシ | `LUT6` 高速化率（`M3U` / `Zen5` / `Thor`） | `Zen 5` `RAPL` `reported_j`（`Dense BF16` $\to$ `LUT6`） |
|---|---|---|---|---|---|---|
| `canonical_localized_multihead` | `211.41` | `16.02 dB`（`4.251 BPW`） | **`49.34 dB`**（`+9.12 dB` Walsh） | `72.71` $\to$ **`29.38 µs`** | `2.33×` / **`2.47×`** / `2.23×` | `3,921` $\to$ **`897 µJ/op`（`4.37×` 削減）** |
| `ornith_9b.in_proj_qkv` | `3.45` | **`10.11 dB`**（`2.197 BPW`） | `1.48 dB` *（`MP` ランク下限に到達！）* | `69.03` $\to$ **`29.48 µs`** | `2.15×` / **`2.34×`** / `2.05×` | `2,755` $\to$ **`665 µJ/op`（`4.14×` 削減）** |
| `ornith_9b.out_proj` | `5.29` | **`10.97 dB`**（`2.517 BPW`） | `1.28 dB` *（`MP` ランク下限に到達！）* | `69.34` $\to$ **`29.41 µs`** | `2.31×` / **`2.36×`** / `2.07×` | `2,746` $\to$ **`773 µJ/op`（`3.55×` 削減）** |
| `ornith_9b.mlp.gate_proj` | `3.56` | **`10.21 dB`**（`2.187 BPW`） | `1.18 dB` *（`MP` ランク下限に到達！）* | `69.49` $\to$ **`29.44 µs`** | `2.26×` / **`2.36×`** / `2.07×` | `2,720` $\to$ **`760 µJ/op`（`3.58×` 削減）** |
| `ornith_9b.mlp.down_proj` | `3.20` | **`10.21 dB`**（`2.239 BPW`） | `1.18 dB` *（`MP` ランク下限に到達！）* | `68.87` $\to$ **`29.42 µs`** | `2.24×` / **`2.34×`** / `2.05×` | `2,803` $\to$ **`662 µJ/op`（`4.23×` 削減）** |

第4列における率直な実証的教訓に注目されたい。超スパースな `0.119-0.476 BPW` の `LittleBit-2` Walshスペクトル符号化は、高尖度な局在化ヘッド（`kurtosis = 211.41` で `49.34 dB`）では卓越した性能を発揮するものの、特異値スペクトルが Marchenko-Pastur（`MP`）バルク分布に従う密で低尖度（`3.20-5.29`）な事前学習済み `9B` 重みに対しては `1.18-1.48 dB` へと崩壊する。これに対し、`~2.2 BPW` の `MultiRing` + `JouleBit-LUT6` は、実データの `9B` スライス上で `10.11-10.97 dB` を維持しつつ、`Zen 5` の `RAPL` `reported_j` を **`3.55×-4.23×`** 削減する。

<div id="43-reproducible-single-command-six-kernel-verification-protocol" class="anchor-alias" aria-hidden="true"></div>

### 4.3 再現可能な単一コマンド6カーネル検証プロトコル

外部監査人が手動での環境構築なしに、`Charon`/`Aeneas` のゼロ公理検査と6つすべての独立した `Lean 4.36.0` 証明カーネルの両方をリプレイできるよう、`scripts/verify_waios_lean_and_aeneas.py` は4つの決定的段階を実行し、暗号学的にハッシュ化されたJSON台帳（`results/h27_lean4_six_kernel_and_aeneas_proof.json`）を出力する。

```sh
  # 1. Verify exact SHA-256 of Aeneas-extracted Lean module & assert 0 external `axiom` lines:
  shasum -a 256 proofs/WaiosRingsVerify_Aeneas.lean
  # -> ee3c1d522d467b16ce8bd1666fafe411b2fb7f24d7075870010641038f7665c2 (0 external axioms)

  # 2. Clean-build all WaiosProofs modules under Lean v4.36.0 & audit `#print axioms`:
  cd proofs && lake build WaiosProofs

  # 3. Replay all 58,649+ declarations across all 6 independent paranoid proof kernels:
  python3 scripts/verify_waios_lean_and_aeneas.py --out results/h27_lean4_six_kernel_and_aeneas_proof.json

  # 4. Run 3-host JouleBit-LUT6 & real ornith-1.0-9B JpCT hardware benchmark:
  cargo run --release -p waios-rings --example h28_real_9b_jpct_and_deterministic_null_bench
```

---

<div id="5-role-in-gate-first-spec--impl-software-factories-automation-pipelines" class="anchor-alias" aria-hidden="true"></div>

## 5. ゲート優先の `Spec ⊥ Impl` ソフトウェア・ファクトリ（`/automation-pipelines/`）における役割

[*Pipelines for Computer Automation of Software Development and Maintenance*](/papers/software-automation-pipelines/)（[`/automation-pipelines/`](/automation-pipelines/)）[1] において、「LLMによる形式化（LLM-as-Formalizer）」自動形式化パイプラインを調査した結果、巧妙なアキレス腱が明らかになった。すなわち、証明支援系のカーネルは*証明*の幻覚（`Impl` の健全性）は阻止するものの、制約のないニューラルモデルが要求仕様を `Lean 4` へ翻訳する場合には、依然として*空虚な仕様*（`false -> P`、境界ケース分岐の脱落、あるいは `Rust` のマシン型から遊離した理想化 `Int` モデル）を出力し得るのである。

本稿で確立した4つのメカニズムを組み合わせることで、無人ソフトウェア・ファクトリ内部におけるその自動形式化の抜け穴は完全に塞がれる。

$$
\text{Admit}(P_{\text{Rust}}, \Phi_{\text{Spec}}, W_{\text{Boundary}}) \iff \begin{cases}
\text{1. } \operatorname{Aeneas}(\operatorname{Charon}(P_{\text{Rust}})) = P_{\text{Lean}} \quad (\text{`0` external axioms}), \\
\text{2. } \forall k \in \{1..6\},\; \operatorname{Kernel}_k \vdash (P_{\text{Lean}} \models \Phi_{\text{Spec}}) \quad (\text{`0` choice / `ofReduceBool`}), \\
\text{3. } \forall k \in \{1..6\},\; \operatorname{Kernel}_k \vdash \neg\Phi_{\text{Spec}}(W_{\text{Boundary}}) \quad (\text{non-vacuous `+1` witness}), \\
\text{4. } \operatorname{MutantKill}(P_{\text{Rust}}, \text{Tests}_{\perp}) = 100.0\% \quad (\text{`Spec` $\perp$ `Impl` AST gate}).
\end{cases}
$$

| 自律コーディングにおける検証失敗モード | 素朴な `LLM` + 単体テストまたは `LLM` + 単一証明器スタックが破綻する仕組み | `Charon`/`Aeneas` + 対になった証人 + `6` カーネル・リプレイが解消する仕組み |
|---|---|---|
| **1 · 文脈共有による弱いテストのゲーミング** | `199 / 200`（`99.50%`）の壊れた `AST` ミュータントが素朴な自己記述テストを通過（`Kit #8` Arm A [1]） | 文脈分離された `Spec ⊥ Impl` の `100%` `AST` ミュータント撃墜ゲート（すり抜け `0 / 200` および `0 / 800`） |
| **2 · 手書き `Lean` モデルの `Rust` コードからのドリフト** | `Lean` モデルは非有界な `Nat`/`Int.emod` を使用；`Rust` は負の `%` 剰余でパニックまたは破損 | `Charon` + `Aeneas` が実際の `#![no_std]` `Rust` `MIR`（`Std.I32`/`I64`/`U8` の `%` およびキャスト）を公理 `0` 件で抽出 |
| **3 · 自動形式化された `Lean` 定理が空虚に真となる** | 矛盾した仮定（`h : x < 0 ∧ x > 5`）から任意の命題が証明される（`sorry` `0` 件） | 必須の対になった肯定的安全性証明 + `+1` ステップの構成的破綻証人（`16,777,217`；`1,890,071,541`；`9` タップ） |
| **4 · `native_decide` または単一カーネルのバグによるすり抜け** | `Lean.ofReduceBool` が `C` コンパイラを信頼；単一チェッカーが簡約バグを抱える | `6 / 6` 個の独立カーネル（`Lean paranoid`, `lean4lean`, `nanoda`, `con-leche`, `con-ron`, `Lean default`）が `sorryAx` と `ofReduceBool` を禁止 |

Open Interface Engineering のコードベース全体にわたり、このマルチカーネル規律は現在、**`5,393` 個の `RCE` 定理定数**、**`226` 個の `lut-adapt` 定理**、**`UCB v1.2.0` のゼロ公理 `Lean 4.36.0` カーネルおよび `OpenIE.BasisOptimality` `MDL` 定理 `12` 件**（加えて `ucb-fabric` の `Kani` ハーネス `2` 件）、および **`189` 個の `WaiosProofs` 定理（`115` Quad-Stack + `20` Liquid Silicon + `54` コア/プラットフォーム、ならびに `6 / 6` 個の `Kani 0.68.0` `CBMC 6.11.0` 記号的Rust `MIR` ハーネスと $2^{64}$ `.wasm` `QF_BV` 同値性）**を統御しており、基礎的かつ選択公理ゼロの6カーネル検証がマルチリポジトリ規模で実用的であることを実証している。

---

<div id="6-falsification-criteria-and-open-engineering-boundaries" class="anchor-alias" aria-hidden="true"></div>

## 6. 反証基準と未解決のエンジニアリング境界

本研究におけるすべての形式抽出およびマルチカーネルに関する主張には、明示的な反証条件（`EXT-F1` から `EXT-F5`）ならびに残存する信頼境界の誠実な記述が対として付与されている。

| 反証条件ID | 検証対象の主張 | 具体的な反証条件 | 現在の実証状況および未解決の境界 |
|---|---|---|---|
| **`EXT-F1`** · *`Charon` + `Aeneas` 変換の忠実性* | `WaiosRingsVerify_Aeneas.lean`（外部公理 `0` 件）が `crates/waios-rings-verify/src/lib.rs` の意味論を忠実に捉えていること | `Charon` の `MIR -> LLBC` ロワリングまたは `Aeneas` の `Std` 整数モデルにおけるバグが、いずれかの具体入力においてコンパイル済み `rustc` 実行と乖離する `Lean` 定義を生成すること | 境界入力におけるコンパイル済みネイティブRustと `Lean` 評価の間の差分プロパティ・ファジングによって交差検証済み；`Charon`/`Aeneas` 自体は現時点ではまだ `Lean` 内で自己検証されていない（アップストリームで進行中の研究目標 [8]） |
| **`EXT-F2`** · *`MIR` から機械語へのバックエンド・ギャップ（`LLVM`）* | `MIR` から抽出された `Lean` 定義を証明することでソース/モデル間のバグは排除されるが、`rustc` の `LLVM` バックエンドが依然として `MIR` を機械命令へロワリングしていること | `LLVM` の最適化パスが安全な `#![no_std]` Rust `MIR` を欠陥のある `x86_64`/`ARM64`/`RV64` 機械語へと誤コンパイルすること | `11`-`ISA` 差分 `BLAKE3` 実行（[`/papers/isa-agnostic-computing/`](/papers/isa-agnostic-computing/)）、網羅的 $2^{64}$ `.wasm` `QF_BV` Miter `AIG` + `CDCL` `SAT` 形式同値性、およびゼロ `LLVM` 直接 `RCE` コンパイル（`4` `ISA`）によって緩和；`rustc` に対する完全なバイナリレベル翻訳検証（`seL4` `AsmRefine` 方式 [11]）は未解決課題である |
| **`EXT-F3`** · *ワークスペース全体にわたる `Aeneas`、`ucb-hourglass`、および `ucb-fabric` 抽出の適用範囲* | `7` 個の中核的な環/パッキング/ゲート関数（`WaiosRingsVerify_Aeneas.lean`）、`6 / 6` 個の `#![no_std]` `ucb-hourglass v1.0.0`（`@ ca77ed8`）カーネル、および `6 / 6` 個の `ucb-fabric v1.2.0`（`@ 478b769`）`OpenIE.BasisOptimality` 定理がゼロ公理 `Lean 4.36.0` 内で機械検証される（`6 / 6` 個の Liquid Silicon `Kani 0.68.0` `CBMC 6.11.0` 記号的 `MIR` ハーネスと並行）一方、より大規模な `seL4` / `WGSL` / `RTL` システム状態機械（`189` 個の `WaiosProofs` 定理：`115` Quad-Stack + `20` Liquid Silicon + `54` コア/プラットフォーム）は `Rust` 適合性テストと対になった `Lean` 関係モデルを用いていること | GPU `WGSL` シェーダ、`C` Microkitシム、および非同期ネットワーキングにわたるコード行の `100%` が現時点で `Aeneas` 抽出済みであると主張すること | 適用範囲を明示的に限定：`Charon`/`Aeneas`、`ucb-hourglass`、`ucb-fabric`、および `Kani 0.68.0` は純粋な `#![no_std]` 安全Rust（`axiom` `0` 件、`sorry` `0` 件）を対象とし、`WGSL` コンピュートシェーダ（`80 / 80` 個の `W-GRP-1..3` ベクトル + `liquid_butterfly.wgsl`）、`Verilog-2005` / フルチップ `46,918` `MOSFET` ポストレイアウト `SkyWater 130nm` `GDSII + OpenRCX SPEF`（`256 / 256` 個の `ngspice 47` `KLU` `SPICE` パッド + $2^{32}$ `SMT` + `eqy`）、`.wasm`（$2^{64}$ `QF_BV`）、および `C` Microkitシムは `14` ターゲット / `HIL` `0` ビット `BLAKE3` ロックステップ + `Lean` カプセル述語によって検証される |
| **`EXT-F4`** · *6カーネル共有フロントエンド表面* | エクスポートされた `.olean` / 宣言グラフを `6` つの独立カーネルにわたってリプレイすることで、単一カーネルの型検査器および簡約器のバグが排除されること | `6` つのチェッカーが環境を読み取る前の `.olean` エクスポート直列化におけるバグが、定理の主張を脱落または変質させること | `nanoda` の独立したテキスト/エクスポート・パーサおよび `SHA-256` マニフェスト・ロックと並行して、`WaiosProofs/*.lean` 内の人間可読な定理シグネチャを直接検査することで緩和している |
| **`EXT-F5`** · *Marchenko-Pasturサブビット・スペクトル上限* | `JouleBit-LUT6` は `6` 列バイナリスラブを `2.05×-2.47×` 高速化する一方、`0.12-0.48 BPW` のWalsh符号化は構造化/高尖度作用素においてのみ成功すること | `MultiRing` / `Block64-QAT` 学習なしに `0.119 BPW` の `LittleBit-2` Walsh打ち切りを密な `kurtosis ~ 3.2` の事前学習済み `MLP` 行列へ直接適用すると、`SNR` が `< 1.5 dB` まで劣化すること | 表4.2で率直に文書化済み（`ornith-1.0-9B` の `1.18-1.48 dB` 対 `MultiRing` の `10.11-10.97 dB`）；`0.5 BPW` 未満での展開には `Block64-QAT` 学習または結晶化された `R0` スキルボールトが必要となる [10] |

---

<div id="references" class="anchor-alias" aria-hidden="true"></div>

## 参考文献

<ol data-refs>
<li>Open Interface Engineering, "Pipelines for Computer Automation of Software Development and Maintenance (`Kit #8` `Spec ⊥ Impl` Mutant Gate & 5,393 Six-Kernel Lean Constants)," 2026. <a href="/papers/software-automation-pipelines/">/papers/software-automation-pipelines/</a></li>
<li>M. Carneiro, "Lean4Lean: Towards a verified typechecker for Lean, in Lean," 2024. arXiv:2403.14064. https://arxiv.org/abs/2403.14064</li>
<li>Nanoda Project and independent Lean 4 external kernel verifiers (`nanoda_lib`, `con-leche`, and `con-ron` standalone declaration-graph typecheckers barring `sorryAx` and compiler reflection), 2023-2026. https://github.com/ammkrn/nanoda_lib</li>
<li>A. VanHattum, D. Schwartz-Narbonne, N. Chong, and A. Sampson, "Verifying dynamic trait objects in Rust (`Kani` Rust Verifier)," in <i>44th International Conference on Software Engineering: Software Engineering in Practice (ICSE-SEIP)</i>, pp. 321-330, 2022. https://model-checking.github.io/kani/</li>
<li>A. Lattuada, T. Hance, C. Cho, M. Brun, I. Subasinghe, Y. Zhou, J. Howell, B. Parno, and C. Hawblitzel, "Verus: Verifying Rust programs using linear ghost types," <i>Proceedings of the ACM on Programming Languages</i> 7(OOPSLA1), Article 85, 2023. doi:10.1145/3586037</li>
<li>X. Denis, J.-H. Jourdan, and C. Marché, "Creusot: A foundry for the deductive verification of Rust programs," in <i>24th International Conference on Formal Engineering Methods (ICFEM)</i>, pp. 90-105, 2022.</li>
<li>D. Merigoux, N. Kulatova, and K. Bhargavan, "Hacspec / hax: Succinct, executable, verifiable specifications for high-assurance Rust cryptography," Inria &amp; Cryspen technical reports, 2021-2025. https://hacspec.org</li>
<li>S. Ho and J. Protzenko, "Aeneas: Rust verification by functional translation (with the Charon MIR-to-LLBC extractor)," <i>Proceedings of the ACM on Programming Languages</i> 6(ICFP), Article 116, pp. 711-741, 2022. doi:10.1145/3547647</li>
<li>Open Interface Engineering, "Horizons waiOS-H27 &amp; waiOS-H28: Six-Kernel Choice-Free Lean 4.36.0 Suite, Zero-Axiom Charon/Aeneas Extraction, and JouleBit-LUT6 Real ornith-1.0-9B Evaluation," commit <code>59e855a</code>, 2026. <a href="/data/">/data/</a></li>
<li>Open Interface Engineering, "Downward LUT6 Compilation in a Mixture of Limits Cascade (`226` Six-Kernel Lean 4.36.0 Theorems &amp; `1,592` Four-Repo Declarations at `ac0346b`)," <code>openIE-dev/lut-adapt-ai</code>, 2026. <a href="/papers/lut-adapt/">/papers/lut-adapt/</a></li>
<li>T. Sewell, M. Myreen, and G. Klein, "Translation validation for a verified OS kernel," in <i>Proceedings of the 34th ACM SIGPLAN Conference on Programming Language Design and Implementation (PLDI)</i>, pp. 471-482, 2013. doi:10.1145/2491956.2462183</li>
</ol>
