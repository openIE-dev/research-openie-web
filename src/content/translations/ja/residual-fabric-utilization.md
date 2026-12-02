---
title: "残余ファブリック利用：トークンループのカテゴリー錯誤を超えた関数形式、5つの非言語的未解決軸、および総システムコスト損益分岐"
deck: "より高密度な観測表の内部における発見的コーパス補間を、既知の低エントロピー命令セットアーキテクチャ（ISA）機械上の関数的プログラム形式と対比する。真に未解決な5つの非言語的計算ファブリック問題（現在 ucb-fabric v1.2.0 @ 478b769 において 17 クレートおよび名前付きノード射影 100.0% の実測済み Tree-sitter 286 文法にわたり実装され、ucb-cospan v1.1.0、公理ゼロの Lean 4.36.0 最小記述長（MDL）17,920 ビット基底最適性証明、ならびに 5 ベンダにわたる 14 種の Liquid Silicon ターゲットを伴う）をマッピングし、Jetson Thor 上でレールシャントにより実測された FormJEPA スケジュール合成（手作業調整ベースライン比 1.152 倍、大規模言語モデル（LLM）ベースライン比 5.705 倍低い物理 measured_j）を報告し、6ギア漏洩の定式化および外部ブラウンフィールド・リポジトリ上の命題 E4（RFU-F2、Kit #19 @ fab4cf5：C_struct = 0 のコールド状態で 3 / 384 = 0.78%）の検証を行ったうえで、補助金付き LLM トークンに対する総システムコスト保守損益分岐ホライズンを導出する。"
lang: "ja"
source: "residual-fabric-utilization"
complete: true
---

<div id="residual-fabric-utilization-functional-forms-beyond-the-token-loop-category-error-five-non-linguistic-open-axes-and-total-system-cost-break-even" class="anchor-alias" aria-hidden="true"></div>

*改訂 478b769 / fab4cf5（Wave-12）、2026年12月2日。インタラクティブ・ブリッジ：[Language Constellation](/constellation/) · [Hardware Constellation](/hardware-constellation/) · [Liquid Silicon](/liquid-silicon/) · [Automation Pipelines](/automation-pipelines/) · [Commons Scholar v86（`/fabric` および `/cospan`）](https://scholar.askdavidc.ai/fabric)。データおよびコード：[research.openie.dev/data/](/data/)。*

<div id="abstract" class="anchor-alias" aria-hidden="true"></div>

## 要旨

現代の自動ソフトウェア工学は圧倒的に、自己回帰型大規模言語モデル（`LLMs`）の内部でパラメータ数、コンテキスト・ウィンドウ、および事前学習コーパスを拡大することと進歩とを同一視している。方法論的に見れば、統計的なトークン分布をスケーリングすることはTycho Braheの天文学プログラムと並行している。すなわち、閉じた予測法則を持たないまま、より精巧な観測器具でより高密度な観測表を編纂し、学習コーパスの凸包内部における発見的補間に留まり続けているのである。同時に、この分野を「人工知能（`AI`）コーディング」と名付けることは、人間向けの対話インタフェース（自己回帰型の表層トークンループ）を本来の工学的到達点と取り違えるという根本的なカテゴリー錯誤を犯している。背後の命令アーキテクチャが部分的に未知のままである人間の自然言語や生体神経組織とは異なり、すべてのプログラミング言語は **完全に列挙され、人間によって設計された低エントロピーの命令セットアーキテクチャ（`ISA`）**（`x86_64`、64ビットArm（`ARM64`）、第5世代縮小命令セットコンピュータ（`RISC-V`）、WebAssembly（`Wasm`）、および論理合成可能なレジスタ転送論理）へとロワリングされる。[Language Constellation](/constellation/) および [普遍コーディング基底](/papers/universal-coding-basis/)（`ucb-fabric` により拡張され名前付きノード射影 `100.0%` で実測された `286 / 286` のTree-sitter文法、アクティブなGitHub Linguistの `855 / 855` 双方向閉包、`131` 個の普遍構文要素、ならびに `@ 478b769` において `17` クレート［`ucb-cospan v1.1.0` および `ucb-fabric v1.2.0` を含む］にわたり、$N = 64$ が $N \in \{65..68\}$ を厳密に上回る `17,920` ビット最小記述長（`MDL`）大域最適解であることを示す **`6` 個の公理ゼロ `Lean 4.36.0` `OpenIE.BasisOptimality` 定理** と `Kani` ハーネスを備え、`JouleDB v0.36.0` および `Commons Scholar v86` に支えられてReality Code Engine（`RCE`）の決定的状態機械形式（`Form`）$P = (S, E, \delta, D, \lambda)$ へとロワリングされる `64` 個の直交 `N64` `v1.2.0` ジェネレータ）にわたり、表層から機械命令への意味論は、`11` 種の中央処理装置（`CPU`）`ISA` ならびに `5` 社のシリコンベンダにわたる `14` 種の異種混合 [Liquid Silicon](/papers/liquid-silicon/) 物理・形式・ニューロモーフィック・ファウンドリターゲット（デュアルベンダのフィールド・プログラマブル・ゲート・アレイ（`FPGA`）ビットストリーム、$2^{64}$ 状態の網羅的 `.wasm` 等価性、およびフルチップ `46,918` 金属酸化膜半導体電界効果トランジスタ（`MOSFET`）ポストレイアウト `SkyWater 130 nm` Graphic Data System II（`GDSII`）+ Standard Parasitic Exchange Format（`SPEF`）`SPICE` アナログ・サインオフを含む）にわたってビット厳密に検証されている。

実測済み構文要素から `ISA` へのロワリングが閉じているものとして扱われるならば、編集のたびに統計的トークン共起から `for` ループや算術の意味論を再導出することは、能力を一切拡張しないままエネルギーを浪費する行為にほかならない。本研究は、生成的探索および潜在空間探索がその熱力学的コストに見合う **真に未解決な5つの非言語的残余軸（`R1`-`R5`）** をマッピングし、**`ucb-fabric v1.2.0`（`@ 478b769`）** および **`ucb-cospan v1.1.0`** においてその決定的検証スパインを提供する。すなわち、（`R1`）並列・シストリック・スケジューリング（`17 -> 1` の共有静的ランダムアクセスメモリ（`SRAM`）バタフライ・メガカーネル融合による `67×` の起動・パス・レイテンシ削減および最大 `50.66×` の `5` ベンダ・グラフィックス処理装置（`GPU`）高速化、ならびにLiu-Laylandレートモノトニック10億分率スケジューリングと、`1 kHz` 制御ループ内部での確率的提案者を拒否する `1 kHz` 最悪実行時間（`WCET`）ギアゲート）、（`R2`）共有メモリ並行性およびハザードフリー性（`43` 保護ドメイン・イメージ内の `28` 個の受動 `waiOS-H65` ゲートにわたる `seL4` `rwMapCount = 0`、バリア・エポック共有メモリ競合証明器、およびゼロバリア結び半束収束）、（`R3`）メモリ階層およびキャッシュ・コヒーレンス・データフロー（`4,096 × 4,096` キャッシュ壁における `2.75×` パック3値クロスオーバー、`alpha* = 0.5429` の階層分割、`64 B`/`128 B` 偽共有および `SRAM` バンク競合ストライド解析器、ならびに分離デコードにおける `31.74×` 低いエネルギー）、（`R4`）クロック領域および時間領域の同期（`-24,960 ns -> 40 ns` のPrecision Time Protocol（`PTP`）サーボロック、`0 ns` のハードウェア1秒あたりパルス目標時刻トリガ、`waiOS-H65` ハードウェアTime-Sensitive Networking（`TSN`）ゲートウィンドウ、およびグレイコード・クロック領域横断（`CDC`）+ `ISO/TS 15066` および `EU 2023/1230` ロボットセル認証）、ならびに（`R5`）既知の `N64` プリミティブ上での未列挙のアルゴリズムおよびデータフロー・トポロジ（Lee-Messerschmitt Synchronous Dataflow（`SDF`）による `22` ファブリック配置、`Jetson Thor` 上で `TI INA3221 != TI INA238` を厳格に分離した `4` 件のシャント・レシート［**`9.17 nJ`** の `G0` ルックアップ（`1,000` 件バッチで `9.17 µJ`）、**`59.84 µJ/act`** の `3`-`ISA` `ELF64` コンパイル、**`357.26 mJ/act`** の `RepoFormJepa`、**`360.99 mJ/act`** の `500 Hz` `HIL` 認証］、および実機 `FormJEPA` 合成）である。`8` ワーカスレッド上の `40 × 4,194,304`（`167.77M`）ストリーム要素にわたる実機Priority-9 Joint-Embedding Predictive Architecture（`FormJEPA`）ファブリック・スケジュール合成検証（`RFU-H2`）において、`Admit_fabric` は **より高いスコアを持つ危険な候補スケジュール `4 / 4` 件を決定的に拒否（誤受入 `0` 件）** し、レベル1データキャッシュ常駐の `16,384 B`・`4` 段レジスタ融合スケジュールを受諾した。同スケジュールは **`NVIDIA`（`Blackwell`）`Jetson` 自律マシン向け（`AGX`）`Thor` 上でTexas Instruments（`TI`）電流シャントモニタ（`INA238`）および3チャネル・レールモニタ（`INA3221`；`TI INA3221 != TI INA238` として厳格に非合算）により `5,809.74 µs/iter`（ボード物理 `measured_j` `12.226 J`）** で実行され、**手作業調整された `2` パス・シャード化ベースライン（`6,597.12 µs/iter`、`14.086 J`）より `1.136×` 高速かつ物理 `measured_j` が `1.152×` 低く**、**大規模言語モデル（`LLM`）のチャネル/ミューテックス・ベースライン（`33,881.38 µs/iter`、`69.752 J`）より `5.832×` 高速かつ `measured_j` が `5.705×` 低い** と同時に、`Apple M3 Ultra`（`1,159.50 µs/iter`、それぞれ `1.112×` および `3.130×` 高速、`unmetered`）および逆順スレッド完了順序とも同一の256ビット・ダイジェスト（`4c2f11a0...`）で一致した。我々はさらに **6ギアの役割分担**、ギア漏洩会計（$\mathcal{L}_{\text{leak}}$）、`Q16.16` `HierFormJepa` リプレイ・エアロック、`16 ms` 未満の編集時Language Server Protocol（`LSP`）検証、`R-PRICE-1`、バージョン管理された文法網羅率（`185` $\to$ `286` $\to$ `855` $\to$ カタログ化された `12,117` エントリ；未実測の `11,262` 言語を明示的に区分）、および **補助金 対 基盤の総システムコスト損益分岐モデル**（$M^*$）を定式化し、事前登録された5つの反証条件（`RFU-F1` から `RFU-F5`；`RFU-F2` における命題E4 `Kit #19 @ fab4cf5` の外部GitHub `32` リポジトリでのコールド閉包率 `3 / 384 = 0.78%` を含む）を提示する。

**平易な言葉で**

1. コード生成ニューラルネットワークにさらに多くのパラメータと学習リポジトリを追加することは、Johannes Keplerの楕円を持たないままより巨大な惑星観測表を編纂するようなものである。前例が密な領域では補間が滑らかになるが、プロンプトのたびに統計的な雲の中で推測を繰り返し、次の編集ではまたゼロからやり直すことになる。
2. この分野を「AIコーディング」と呼ぶことは、チャットトークンというインタフェースを最終到達点と取り違えている。人間の脳とは異なり、あらゆるプログラミング言語のターゲット（`x86_64`、`ARM64`、`RISC-V`、`WebAssembly`、およびデジタル論理ゲートなどのチップ）は人間が設計したものであり、完全に一覧化された命令マニュアルを持ち、`5` 社のチップベンダにわたる検証済み `14` 種のLiquid Siliconターゲットからポストレイアウト `46,918` トランジスタ `SPICE` 物理レベルに至るまで決定的に動作する。
3. 実測された `286` の言語文法が `131` の共通構文要素と `64` の中核構成要素（`N64 v1.2.0`、`17` クレート、公理ゼロの `Lean 4.36.0` にて `17,920` ビット `MDL` 最小性が証明済み）へ綺麗に写像された後に残る真の難問は、言語的ではなく物理的な問題である（`ucb-fabric`）。すなわち、並列コアのスケジューリング（`R1`）、メモリ競合の防止（`R2`）、キャッシュおよびメモリ階層への適合（`R3`）、ハードウェア・クロックの同期（`R4`）、そして新しいデータフロー配置の発明（`R5`）である。
4. `167.77M` 要素・`8` スレッドの実機テストにおいて、`FormJEPA`（`G3`）は `8` つの候補スケジュールを提案し、決定的 `Admit_fabric` ゲートはより高いスコアを持つバグ混入候補 `4 / 4` 件すべてを阻止（誤受入 `0` 件）したうえで、`16` キロバイトのキャッシュ融合スケジュールを選択した。このスケジュールは `NVIDIA Jetson AGX Thor`（`TI INA238` レールシャント `measured_j`）上で、手作業調整の `2` パス・ベースラインを **物理ジュール `1.152×` 低減** で、`LLM` のチャネル/ミューテックス・ベースラインを **物理ジュール `5.705×` 低減** でそれぞれ上回り、ホスト間ドリフト `0` ビット（`4c2f11a0...`）を達成した。これは、上位ギアが一度だけコストを支払って価値を生み出し、`2..M` 回目の編集にわたる `9.17 nJ` の `G0` ルックアップへと結晶化する仕組みを実証している。

<div id="terms-and-evidence-marks" class="anchor-alias" aria-hidden="true"></div>

## 用語とエビデンスマーク

<ul id="terms">
<li>RCE, UCB, WAIOS, SLS, ZC1, DNULLMM1, OFPN, MDL：Reality Code Engine（形式 `Form` $P = (S, E, \delta, D, \lambda)$）、普遍コーディング基底（Universal Coding Basis；`@ 478b769` における `17` クレート横断の `64` ジェネレータ核 `N64 v1.2.0`）、Hardware-Invariant Operating Substrate（`waiOS`）、シングルレベル・ストア、ゼロコピー・エクステント形式（`WAIOS-SLS-ZC1`）、メモリマップド決定的ヌル・ルックアップストア（`DNULLMM1`）、One-Form-Per-Node Prolly-Merkle木、および最小記述長（`17,920` ビット `OpenIE.BasisOptimality`）である</li>
<li>ISA, CPU, GPU, NPU, MCU, FPGA, ASIC, SoC, SNN, MOSFET, GDSII, SPEF, SPICE, KLU：命令セットアーキテクチャ、中央処理装置、グラフィックス処理装置、ニューラル処理装置、マイクロコントローラ・ユニット、フィールド・プログラマブル・ゲート・アレイ、特定用途向け集積回路、システム・オン・チップ、スパイキング・ニューラル・ネットワーク（`SynSense Xylo`）、金属酸化膜半導体電界効果トランジスタ、Graphic Data System II レイアウト、Standard Parasitic Exchange Format、Simulation Program with Integrated Circuit Emphasis（`ngspice 47`）、およびClark Kent LU疎行列ソルバである</li>
<li>ARM64, AVX, RISC, RV64, RV64IM, RVA23, SPARC, SIMD, LUT, LUT4, LUT6, RTL, HDL, COBOL：64ビットArmアーキテクチャ（`AArch64`）、Intel Advanced Vector Extensions（`AVX-512`）、縮小命令セットコンピュータ（`RISC-V`）、64ビットRISC-V（整数・乗算プロファイル `RV64IM` およびベクトル・ビット操作プロファイル `RVA23`）、Scalable Processor Architecture（`SPARC V9`）、単一命令複数データ、ルックアップテーブル（`SIMD-LUT4`, `LUT6`）、レジスタ転送レベル（`Verilog-2005`）、ハードウェア記述言語、およびCommon Business-Oriented Language（`COBOL-85`）である</li>
<li>SRAM, DRAM, RAM, HBM, L1D, KV, WLIQKV01, FP16, BA, RADV, CUDA, QNN, HTP：静的ランダムアクセスメモリ、動的ランダムアクセスメモリ、ランダムアクセスメモリ、広帯域幅メモリ（High Bandwidth Memory）、レベル1データキャッシュ（`L1D`）、キー・バリュー注意キャッシュ、分離キー・バリュー・エクステント・ワイヤフレーム（`WLIQKV01`）、16ビット浮動小数点、Blahut-Arimoto容量階層分割（`BA-Tiered-Expert-AirMoL`）、Mesa Radeon Vulkanドライバ（`RADV`）、Compute Unified Device Architecture、およびQualcomm AI Engine Direct（`QNN` Hexagon Tensor Processor `HTP V68`）である</li>
<li>AI, LLM, JEPA, VICReg, VSA, AST, CFG, IR, HLDS, DSL, SMT, QF, BV, CEGIS, EARS, LSP, IDE, HUD：人工知能、大規模言語モデル、Joint-Embedding Predictive Architecture（`FormJEPA`, `HierFormJepa`, `RepoFormJepa`）、分散・不変性・共分散正則化、ベクトル記号アーキテクチャ、抽象構文木、文脈自由文法（または明記された箇所では制御フローグラフ）、中間表現、Mercuryコンパイラ高水準データ構造（`HLDS`）、ドメイン固有言語、背景理論付き充足可能性（`QF_BV` 量化子なしビットベクトル）、反例誘導型帰納的合成、Easy Approach to Requirements Syntax、Language Server Protocol、統合開発環境、およびヘッドアップ・ディスプレイである</li>
<li>CALM, CRDT, PTP, PPS0, TSN, QoS, CDC, SDF, RTOS, EU, ISO, IEEE, PMCCNTR, PD, TCB, DMA, BUF, RW, TOCTOU, WCET, HIL：Consistency As Logical Monotonicity、競合フリー複製データ型、Precision Time Protocol（`IEEE 1588-2008`）および1秒あたりパルス目標時刻0（`PPS0`）ハードウェアトリガ、Time-Sensitive Networking（`QoS` ゲートスケジュール・ウィンドウ）、クロック領域横断、Lee-Messerschmitt Synchronous Dataflow、リアルタイム・オペレーティング・システム（`Zephyr` / `seL4`）、欧州連合（機械規則 `EU 2023/1230`）、国際標準化機構（`ISO/TS 15066`）、Institute of Electrical and Electronics Engineers、ハードウェア性能モニタ・サイクルカウントレジスタ（`PMCCNTR`）、`seL4` 保護ドメイン、信頼計算基盤、ダイレクトメモリアクセス・バッファ（`DMA-BUF`）、同時読書きマッピング（`rwMapCount`）、検査時点と使用時点の競合（Time-of-Check-to-Time-of-Use）、最悪実行時間、およびハードウェア・イン・ザ・ループである</li>
<li>TI, INA3221, INA238, INA260, PMIC, RAPL, AMU, XNU, DC, QCM6490, AGX, AMD, NVIDIA：Texas Instruments（`INA3221`、`INA238`、および `INA260` レールシャント・モニタ；`TI INA3221 != TI INA238` として決して合算しない）、電源管理集積回路、Running Average Power Limit、Apple Activity Monitor Unit（`XNU AMU`）、直流、Qualcomm `QCM6490` エッジSoC、Jetson `AGX` Thor、Advanced Micro Devices、およびNVIDIAアクセラレーテッド・コンピューティングである</li>
<li>BLAKE3, SHA, COSE, IETF, RFC, TCO, KLOC, LoC, PR, CI, API, JSON, SaaS, MJ, KB, MB, GB, II, MII, PASS, RFU：`BLAKE3` 256ビット暗号学的ハッシュ、Secure Hash Algorithm（`SHA-256`）、CBOR Object Signing and Encryption（`IETF RFC 9052 COSE_Sign1`）、総所有コスト、千ソースコード行数、コード行数、プルリクエスト、継続的インテグレーション、アプリケーション・プログラミング・インタフェース、JavaScript Object Notation、Software as a Service、メガジュール、キロバイト、メガバイト、ギガバイト、モジュロ・スケジューリング開始間隔および最小開始間隔、検証ゲート合格ステータス、ならびに残余ファブリック利用（Residual Fabric Utilization）反証条件プレフィックス（`RFU-F1` から `RFU-F5`）である</li>
</ul>

本稿におけるすべての定量的記述には明示的な情報源認識論マークが付与され、すべてのエネルギー値は直交する4つのテレメトリ区分（`measured_j ⊥ reported_j ⊥ est_j ⊥ unmetered`）にわたる厳格な非合算則に従う。

| エビデンスマーク | 認識論的適用範囲 |
|---|---|
| **予測 / 解析的**（`Projection / Analytical`） | 明示されたワークロード・パラメータを条件とする閉形式のコスト、網羅率、または償却閾値 |
| **企業報告 / 届出値**（`Company-reported / Filed`） | 未検証の外挿を行わずに引用されたベンダ価格、プラットフォーム・テレメトリ、または法定調達開示値（`GAO-19-471`） |
| **文献 / 報告値**（`Literature / Reported`） | 外部の研究者が自身の評価ハーネス上で報告した査読付きまたはアーカイブ済みの実証的知見 |
| **実測（`Signed Provenance · Self-Checked`）** | Open Interface Engineering のアーティファクト（`UCB v1.2.0 @ 478b769`、`35` 形式バイナリ `CAS`・`TPC-H SF=10` `1.52 s`［幾何平均 `1.70×`］・`20.9k TPS`・`116` 個の `MCP` ツールを備える `JouleDB v0.36.0`、ならびに `v0.60.0` `SDK` と `/fabric` および `/cospan` を備える `Commons Scholar v86`）全体にわたる再現可能なリポジトリ計数、`BLAKE3` / `SHA-256` ダイジェスト、タイミング・トレース、および物理電力レシート。エネルギー区分は決して混合されない（`R-PRICE-1` および `22` の降格状態にわたりバッチ内上限相殺 `0` を強制する `JouleContract v0.8.0` に準拠）：`measured_j` は外部ボードシャント読取り値（`NVIDIA Jetson AGX Thor` の `TI INA3221` 上での正味動的 `G0` ルックアップ `9.17 nJ`［`1,000` 件バッチで `9.17 µJ`］対 `3`-`ISA` `ELF64` コンパイル `59.84 µJ/act` 対 コールド `RepoFormJepa` `357.26 mJ/act` 対 `500 Hz` `HIL` 認証 `360.99 mJ/act`；ボード全体シャント `TI INA238` とは `TI INA3221 != TI INA238` として厳格に分離）、`reported_j` はオンダイまたはホスト `PMIC` カウンタ（`Linux RAPL`、`Apple XNU AMU`、`QCM6490` `qcom-battmgr` `PMIC`）、`est_j` は明示的な単位コストモデル、`unmetered`（`board_metered: false`）は接続された電力レールを伴わない機能的・構造的・形式的証明アーティファクトを表す |

---

<div id="1-methodological-premise--keplers-ellipse-vs-tychos-observation-table-and-the-category-error" class="anchor-alias" aria-hidden="true"></div>

## 1. 方法論的前提：Keplerの楕円 対 Tychoの観測表、およびカテゴリー錯誤

<div id="11-approach-difference-functional-forms-vs-denser-observation-tables" class="anchor-alias" aria-hidden="true"></div>

### 1.1 アプローチの相違：関数形式 対 より高密度な観測表

16世紀の天文学において、Tycho Braheはヨーロッパで最も精密な観測表を編纂したが、観測記録をどれほど高密度にし四分儀をどれほど精密にしても、閉じた軌道方程式が自然に現れることはなかった。表による補間を単一の関数形式（楕円、およびそれに続くKeplerの3法則 [1]）へと置き換えたJohannes Keplerの方法論的転換は、その後の測定データの認識論的価値を一変させた。いったん関数的関係が成立すれば、追加の観測はあらゆる軌道を最初から再集計させるのではなく、既知の形式のパラメータを精緻化する役割を果たすからである。

より巨大なパラメータ行列や数兆トークン規模のコード・リポジトリによって自己回帰型 `LLM` をスケーリングすることは、**より優れた観測器具を手にしたTycho** にほかならない。出力されるすべてのトークン $w_t \sim p_\theta(w_t \mid w_{<t}, C)$ は、学習分布 $\mathcal{D}_{\text{train}}$ の凸包内部で補間を行う [2, 3]。$\mathcal{D}_{\text{train}}$ が密な領域（定型的なWebハンドラなど）では補間は流暢に見えるが、$\mathcal{D}_{\text{train}}$ が疎な領域（学習データの少ないレガシー方言、モジュール横断の状態不変条件、カスタム・ハードウェア・スケジュールなど）では、ニューラル重みが外部の基底真理（ground-truth）意味論を持たないため、分布は確信に満ちた幻覚を起こす。

対照的に、`ucb-fabric` により `270 -> 286` へと拡張され名前付きノード射影 `100.0%` で実測された `286 / 286` の表層文法を `131` 個の普遍的な構文・意味構成要素へと縮約し（[Language Constellation](/constellation/) [4]）、ソフトウェア合成を `64` 個の直交De Bruijnジェネレータ（`@ 478b769` における `17` クレートの `N64 v1.2.0`；`6` 個の公理ゼロ `Lean 4.36.0` `OpenIE.BasisOptimality` 定理および `Kani` により $N = 64$ が $N \in \{65..68\}$ を厳密に上回る `17,920` ビット `MDL` 最小であることが証明済み [5]）へと因数分解し、それらを決定的な余代数的 `RCE` 形式（`Form`）$P = (S, E, \delta, D, \lambda)$ [6] へとロワリングするアプローチは、**より高密度なコーパス表ではなく関数的関係** を探求するものである。いったん振る舞い遷移が正準的な形式（`Form`）として捕捉され、コンテキスト分離されたオラクル（`Spec ⊥ Impl`）に対して検証されれば、その構文要素のGitHubクローンをさらに1,000万件追加投入したところで、意味的精度はゼロしか向上せず、実行に要するエネルギーもゼロ・ジュールしか節約されない。

<div id="12-formalizing-the-category-error-ai-coding-names-the-interface-not-the-destination" class="anchor-alias" aria-hidden="true"></div>

### 1.2 カテゴリー錯誤の定式化（「AIコーディング」は到達点ではなくインタフェースを名指している）

主流のベンチマークは自動ソフトウェア工学を*「AIコーディング」*と位置付け、対話的トークン生成という人間向けの対話層にちなんで分野全体に名前を付けている。この枠組みは、未知の自然基盤と既知の人工機械との間で厳密な **カテゴリー錯誤** を犯している。

| 基盤の特性 | 人間の自然言語および生体大脳皮質 | ターゲットとなるデジタル計算機械（`x86_64`, `ARM64`, `RISC-V`, `Wasm`, `RTL`） |
|---|---|---|
| **命令セット** | 未知の生体神経コード；開かれた語用論的曖昧性 | **100%列挙済みで人間が設計した有限のオペコード・ゲート仕様** |
| **アーキテクチャ上のエントロピー** | 話者や時代を跨ぐ高い文脈的・文化的ドリフト | **低エントロピー**：アーキテクチャ状態遷移は決定的関数である（`H_proc = 0`） |
| **物理的境界** | モデル化されていない自由度を伴う連続的な電気化学的結合 | **有界なデジタル抽象化**：閾値下の電圧マージンはクロック・ラッチ契約の下に綺麗に抽象化される |
| **多様性の起源** | 共進化による有機的な歴史 | **同じ部屋へ通じる偶発的・歴史的な複数の扉**（`1955` 年に `C#` が存在しなかったのは市場・歴史上の理由であり、基盤上の必然ではない） |

`COBOL-85`、`Fortran 77`、`C`、`Rust`、`Python`、あるいは `TypeScript` のいずれであれ、あらゆる表層プログラミング言語は同一の有界な物理命令セットへとロワリングされる。一連の姉妹研究を通じて、Open Interface Engineering は **`11` 種のコンパイル済み `CPU` `ISA`**（`32`/`64` ビット語長ならびにリトル・ビッグエンディアンの `s390x`、`OpenPOWER`、`SPARC V9`、`RISC-V RVA23`、`LoongArch64`、`x86_64`、および `ARM64` にわたる `840d67d0...52d18956d` [7]）および **`5` 社のシリコンベンダ（`Apple`、`AMD`、`NVIDIA`、`Qualcomm`、および `Intel`）にわたる `14` 種の異種混合 Liquid Silicon 実行・形式・ニューロモーフィック・ファウンドリターゲット**（`Apple Metal`、`AMD RADV Vulkan`、`AMD Radeon Pro Vega 64 Metal 3`、`NVIDIA Blackwell Vulkan`、`Qualcomm Adreno Vulkan` + `50,201 tok/s` の `QNN HTP V68`、`Intel Xeon AVX-512`、ベアメタル `seL4 Microkit 2.1.0`、`Arm Cortex-M55`、`SynSense Xylo` ニューロモーフィック `SNN`、$2^{64}$ 状態の網羅的 `.wasm QF_BV` 形式等価性、**`81,431` セルの `Yosys` `Verilog-2005` ゲートレベル論理合成ネットリスト**、および `43 pJ/vec` にて出力パッド `256 / 256` サンプルがビット単位で完全一致する **フルチップ `46,918` `MOSFET` ポストレイアウト `SkyWater 130 nm` `GDSII` + `SPEF` `ngspice 47` `KLU` `SPICE` アナログ・サインオフ** [8]）にわたり、**`0` ビットの `BLAKE3` 暗号学的出力不変性** を検証した。ターゲットとなる `ISA` がすでに完全に仕様化され、そのレール・ジュールが実測可能であるにもかかわらず、編集のたびに統計的トークン共起から有界ループの機械的意味を再導出することは、人間のプロンプト・インタフェースと計算上の本質的課題とを混同している。

<div id="13-five-pre-registered-hypotheses-h1-to-h5" class="anchor-alias" aria-hidden="true"></div>

### 1.3 事前登録された5つの仮説（`H1` から `H5`）

単なる断言によって普遍的閉包を主張することなくこの枠組みを厳密に評価するため、我々は昇順に5つの仮説（`H1` から `H5`）を検証し、後述の「仮説と反証条件」節における反証条件 `RFU-F1` から `RFU-F5` と対にする。

- **`H1`（コーパス不変性仮説）：** いったん正準的な形式（`Form`）と `Spec ⊥ Impl` オラクルがある構文要素領域を網羅すれば、学習コーパスの規模を拡大しても検証済み受入率や実行ジュールにおける改善は無視できる水準（$\le 1\%$）にとどまる。
- **`H2`（実ワークロード `G0/G1` 網羅率仮説）：** 一度限りの正準リポジトリ構造化を経た後では、対象とする本番ドメイン内部における定常的な保守遷移の `60%-80%+` が、ニューラル提案者を一切呼び出すことなく `G0/G1` で決定的に解決される。
- **`H3`（補助金 対 基盤の保守損益分岐仮説）：** 有限の保守ホライズン $M^*$ を超えるリポジトリにおいては、`2..M` 回目の変更がコールドスタートではなく解決済み構造を再利用するため、正準構造化に `G0/G1` ルックアップを加えた総システムコストは永続的な補助金付き `LLM` トークン課金を下回る。
- **`H4`（判定者ゼロの定常ギア漏洩仮説）：** `6` ギア・カスケードを計装することで、網羅済み構文要素の `G2` 超への定常的な漏洩を $\mathcal{L}_{\text{leak}} \le 5\%$ に抑えつつ、`G3` の誤受入逃亡率を厳密に $E_{\text{esc}} = 0$ に維持できる。
- **`H5`（ファブリック・スケジュール合成仮説）：** `G3/G4` 探索を既知の `N64` プリミティブ上のスケジュールおよびデータフロー提案へと制約し、リプレイ等価性、競合フリー性、および `measured_j` によってゲート制御することで、手作業で調整されたベースラインや `LLM` 提案ベースラインを上回る結晶化ファブリック・スケジュールを発見できる。

![左右対比のアーキテクチャ図。左：Tycho型の観測表スケーリング（1編集あたり約0.357 Jから数ジュールのトークンコストで表層構文を再導出し続けるコーパス凸包内部での自己回帰トークン補間）。右：Kepler型の関数形式ロワリング（カタログ化された12,117言語および実測済み270/270文法が131構文要素、64個のN64ジェネレータ、およびRCE形式P = (S, E, delta, D, lambda)へと縮約され、81,431セルのYosys Verilog-2005論理を含む7種のLiquid Silicon基盤および11種のCPU ISAへビット一致でロワリングされる）。](/media/residual-fabric-utilization/fig1-kepler-ellipse-vs-tycho-table.svg)

*図1. Tycho型のコーパス表スケーリング（`LLM` の凸包トークン補間）とKepler型の関数形式ロワリング（実測済み `270` 文法 $\to$ `131` 構文要素 $\to$ `64` 個の `N64` ジェネレータ $\to$ 決定的形式 `Form` $\to$ 既知の低エントロピー `ISA` および `81,431` セル `Verilog-2005` シリコン）との方法論的対比。[PNG版](/media/residual-fabric-utilization/fig1-kepler-ellipse-vs-tycho-table.png)も提供されている。*

---

<div id="2-the-residual-problem-map-r1r5--where-generative-search-earns-its-cost" class="anchor-alias" aria-hidden="true"></div>

## 2. 残余問題マップ（`R1`-`R5`）：生成的探索がそのコストに見合う領域

実測済み構文要素にわたる表層言語から `ISA` へのロワリングを閉じたものとして扱うことは、ソフトウェア工学が終わったことを意味**しない**。むしろそれは、組合せ論的に未解決のまま残されている非言語的フロンティア、すなわち **物理計算ファブリックをいかにスケジュールし、同期し、キャッシュし、クロック同期させ、合成するか** という課題を正確に切り出すものである。マルチデバイス・スケジュール、メモリ・タイリング、および未知のアルゴリズム・トポロジの空間はハードウェア資源に対して超指数関数的に増大するため、総当たり列挙は計算量的に不可能である。したがって、受け入れられたすべての構成が `G0` へと結晶化される限り、*すでに既知である計算プリミティブ*の上での有界な生成的探索および潜在空間探索（`G3`/`G4`）には真の価値がある。

表2に、5つの残余ファブリック利用軸（`R1`-`R5`）、それらの物理的状態空間、および検証済みの Open Interface Engineering 実証アンカー（`Measured`）を整理する。

| 軸 | 未解決の物理的・アルゴリズム的課題 | なぜ構文レベルの `LLM` ループは的を外すのか | 検証済み実証アンカーおよび結晶化レシート（`Measured`） |
|---|---|---|---|
| **`R1` · 並列・シストリック・スケジューリング** | モジュロ開始間隔（`II` 対 `MII`）、マルチパス・ホスト対デバイス起動の排除、空間的ワークグループ `SRAM` タイル融合、および `1 kHz` `RTOS` レートモノトニック `WCET` スケジューリング | トークンモデルは `HBM` 往復ゼロのワークグループ常駐性や `1 kHz` 制御ループ・デッドラインを証明する代わりに、逐次的なフレームワーク呼び出し（`PyTorch`/`CUDA` ホスト・ディスパッチ）を出力する | **`17 -> 1` ホストパス共有 `SRAM` ピタゴラス・バタフライ・メガカーネル**（`liquid_butterfly.wgsl`：**起動・パス・レイテンシ `67×` 削減** および最大 **`50.66×` の `5` ベンダ `GPU` 高速化**、`0` ビット `75c803d6...` 一致 [8]）、`RCE-Compile` モジュロ・リストスケジューリング [9]、および **`ucb-fabric v1.2.0`（`@ 478b769`）Liu-Laylandレートモノトニックfloor-`ppb` + `Zephyr`/`seL4` マニフェスト + `1 kHz` ループ内での確率的提案者を拒否する `1 kHz` `WCET` ギアゲート** [5] |
| **`R2` · 共有メモリ並行性およびハザードフリー性** | データ競合フリー性、`DMA` ケイパビリティ隔離、バリア・エポック所有権、ロックフリー共有エクステント、および協調不要の分散状態マージ | 統計的パッチは微妙な検査時点・使用時点の競合（`TOCTOU`）、デッドロック、または書込み可能な共有バッファを頻繁に混入させる | **`28` 個の受動 `waiOS-H65`（`43`-PD、`3.81 MiB`）ケイパビリティ・ゲート** にわたるベアメタル `seL4` **`rwMapCount = 0`**（同時読書き共有ページ `0` 件 [10]）+ **`ucb-fabric` バリア・エポック共有メモリ競合証明器**（`r2_shared_memory_race_caught_and_clean_admitted = true` [5]）+ **`CALM` 結び半束によるバリア `0` のピアツーピア収束** [8, 11] |
| **`R3` · メモリ階層およびキャッシュ・コヒーレンス・データフロー** | レベル1データ（`L1D`）、`L1`/`L2` キャッシュ容量壁、`64 B`/`128 B` 偽共有および `SRAM` バンク競合ストライド、ゼロコピー `DMA-BUF` ハンドオフ、ならびに分離 `KV` 配置の均衡化 | 自己回帰コード生成器はメモリを平坦で一様な `RAM` として扱い、キャッシュライン追い出しクリフやバイトあたりの `DRAM` 転送ジュールを無視する | **`4,096 × 4,096` `L1D`/`L2` キャッシュ壁における `2.75×` パック3値クロスオーバー**（重みあたり `0.461` ビット 対 `FP16`）、**`BA-Tiered-Expert-AirMoL` $\alpha^* = 0.5429$ 分割**、`QCM6490` 上での分離 **`WLIQKV01` による `31.74×` 低いデコード `reported_j`** + `waiOS-H65` `PD #35` ゼロコピー `DMA-BUF`（`CPU` `memcpy` `0` 回、`2.09×` `3` グラフ `QnnContext`）[8, 10, 12]、および **`ucb-fabric` `64 B`/`128 B` 偽共有・`SRAM` バンク競合解析器** [5] |
| **`R4` · クロック領域および時間領域の同期** | ノード横断の発振器位相・周波数ドリフト、グレイコード `CDC`、最悪実行時間（`WCET`）サイクル包絡、および `TSN` / ロボットセル実時間デッドライン | 時間概念を持たないテキスト生成は、ハードウェア `PMCCNTR` サイクル・ジッタ、`CDC` 準安定性、またはサブマイクロ秒の分散位相サーボループに対する認識を一切持たない | **`waiOS-H63` 双方向 `IEEE 1588-2008` `PTP` サーボ**（`-24,960 ns` から `40 ns`、`624×` 引き締め）、**`waiOS-H64` `PPS0` `0 ns` トリガ**、**`waiOS-H65` `PD #36` ハードウェア `TSN` `QoS` ゲートスケジュール・ウィンドウ**（`PPS0_Interval = 199,999`, `PPS0_Width = 99,999`）[10]、および **`ucb-fabric` グレイコード `CDC` + ループ有界 `WCET` + `ISO/TS 15066` および `EU 2023/1230` ロボットセル認証** [5] |
| **`R5` · 未列挙のアルゴリズムおよびデータフロー・アーキテクチャ** | 既知の `N64` プリミティブの未発明の合成およびLee-Messerschmitt `SDF` マルチファブリック配置の発見 | 純粋な `G0` ルックアップは未列挙のアルゴリズム・トポロジを発明できず、純粋な `LLM` の散文は代数的厳密性を検証できない | **実機Priority-9 `G3`（`FormJEPA`）スケジュール探索（`§2.3`）**（より高スコアの危険なスケジュール `4 / 4` 件を拒否し、`Thor` `TI INA238` 上で **手作業調整比 `1.152×`・`LLM` 比 `5.705×` 低い `measured_j`** の `cand_01_jepa_top_l1_fused_2048` を結晶化）+ **`ucb-fabric` Lee-Messerschmitt `SDF` 均衡ソルバ、`22` ファブリック配置、および `Jetson Thor` 上の `4` 件の `TI INA3221`（`!= TI INA238`）シャント・レシート（`9.17 nJ` `G0` ルックアップ［`9.17 µJ / 1,000`］、`59.84 µJ/act` `3`-`ISA` `ELF64` コンパイル、`357.26 mJ/act` `RepoFormJepa`、`360.99 mJ/act` `500 Hz` `HIL` 認証）** [5] |

![残余ファブリック利用の5軸技術アーキテクチャ図（R1 並列・シストリック・スケジューリング：17->1 SRAMメガカーネルによるレイテンシ67倍削減・GPU 46.29倍高速化；R2 並行性およびハザードフリー性：24個のHorizon H63ゲートにわたるseL4 rwMapCount=0 + CALM 0バリア；R3 メモリ階層データフロー：4096x4096 L1D/L2 2.75倍クロスオーバー、alpha*=0.5429、WLIQKV01によるQCM6490デコード・ジュール31.74倍低減；R4 クロック・時間同期：IEEE 1588-2008 PTP -24,960 ns -> 40 ns + PMCCNTR；R5 未列挙N64アルゴリズム・トポロジ）。G3/G4が既知プリミティブの配置を提案し、Spec perp Impl + measured_jゲートを経て9.17 nJのG0結晶化へと至る流れを示す。](/media/residual-fabric-utilization/fig2-residual-fabric-five-axes.svg)

*図2. 5つの非言語的な残余ファブリック利用軸（`R1`-`R5`）。上位ギア（`G3`-`G5`）は決して表層構文を推測せず、既知の `N64` プリミティブ上の候補スケジュールおよびトポロジを提案し、決定的ゲートがそれらを検証して `9.17 nJ` の `G0` ルックアップへと結晶化させる。[PNG版](/media/residual-fabric-utilization/fig2-residual-fabric-five-axes.png)も提供されている。*

<div id="21-formal-fabric-schedule-admission-and-sovereign-behavioral-receipts" class="anchor-alias" aria-hidden="true"></div>

### 2.1 形式的ファブリック・スケジュール受入と自律的振る舞いレシート

$\mathcal{P}_{64}$ を参照余代数的遷移 $\delta_{\text{ref}}$ を持つ検証済み `N64` プリミティブ合成とし、$\sigma \in \Sigma_{\text{fabric}}(R1 \times \dots \times R5)$ を `G3`（`FormJEPA`）または `G4` によって提案された候補スケジュール、ワークグループ・タイル・バインド、メモリ階層分割、あるいはクロック領域割当とする。ファブリック・ゲートはモデルの尤度を信用する代わりに、直交する3つの述語が同時に成立する場合かつその場合に限り、$\sigma$ を `G0` テーブルへと受け入れる。

$$
\operatorname{Admit}_{\text{fabric}}(\sigma) \iff \underbrace{\bigl(H_{\text{BLAKE3}}(\mathcal{P}_{64}[\sigma], D) = H_{\text{BLAKE3}}(\delta_{\text{ref}}, D)\bigr)}_{\text{0-Bit Replay and Spec }\perp\text{ Impl Gate}} \;\wedge\; \underbrace{\bigl(\text{rwMapCount}(\sigma) = 0 \;\wedge\; \operatorname{RaceFree}(\sigma)\bigr)}_{\text{Capability and Concurrency Invariant}} \;\wedge\; \underbrace{\bigl(J_{\text{meas}}(\sigma) < J_{\text{meas}}(\sigma_{\text{base}})\bigr)}_{\text{Physical Rail Improvement}}
$$

受け入れられたすべての射影は、ネイティブの `x86_64`/`ARM64`、`RV64IM`、ブラウザの `Wasm32`、エッジの `QCM6490`、またはロボティクス向け `seL4` 保護ドメインのいずれをターゲットとする場合であっても、リンク時に **`ucb-cospan v1.1.0`**（`@ a443296`：Mars Climate Orbiter の `lbf·s -> N·s` 不整合や Ariane 5 のオーバーフローをリンク時に捕捉する `7` 基本SI次元＋有理スケール＋範囲包絡コスパン検証、`4 / 4` 件の密輸変異を阻止する非展性 `Vest` ワイヤ・コーデック、`4 / 4` 件のライフサイクル・バグを捕捉する `WIT` 線形 `own<R>`/`borrow<R>` ハンドル、および `R-PRICE-1` のもと `22` の降格状態にわたりバッチ内上限相殺 `0` を保証する `JouleContract v0.8.0` [5]）によって検査されたうえで、入力ダイジェスト、`N64` フットプリント・マスク、ゲートハッシュ、およびテレメトリ区分（`measured_j ⊥ reported_j ⊥ est_j`）を束縛したコンパクトな `IETF RFC 9052 COSE_Sign1` 自律的振る舞いレシートを発行する。第三者は提案者を信頼したり独自のソースコードを露出させたりすることなく、これをオフラインで検証できる。

<div id="22-scheduled-unprompted-invariant-sweeps-over-eight-dimensional-hypergraphs" class="anchor-alias" aria-hidden="true"></div>

### 2.2 8次元ハイパーグラフ上の定期的・プロンプト不要不変条件走査

ソフトウェアのライフサイクル支出の `60%-80%+` は初期リリース後に発生するため [17, 18]、検証を対話的な人間のプロンプトだけに閉じ込めておくとモジュール横断のドリフトが未検出のまま放置される。ステートレスな `LLM` 走査におけるプロンプト不要リポジトリ欠陥再現率が約 `4.7%` にとどまる事実はその表れである [16]。Cleanroomはリポジトリを、**`JouleDB v0.36.0`**（`35` 形式バイナリ `CAS`、`TPC-H SF=10` `1.52 s`［幾何平均 `1.70×`］、`20.9k TPS`、`116` 個の `MCP` ツール）および **`Commons Scholar v86`**（`v0.60.0` `SDK`、`/fabric` および `/cospan` 対話型観測所）に支えられた、振る舞いハッシュ、`N64` ビットマスク、資源ワイヤ、`EARS` 事前条件、ケイパビリティ境界、Prolly-Merkle `OFPN` 履歴、デザイントークン・バインディング、およびハードウェア・ジュール包絡を索引付けした **8次元ハイパーグラフ** として表現する（これによりテキストファイルは基底真理ストアではなく可逆な表層射影となる）。継続的な **定期的・プロンプト不要不変条件走査** は、変更箇所および推移的ハイパーグラフ近傍をサブミリ秒の `G0`-`G2` パスで走査し（`20` ベンチマーク・ワークスペースにわたり `LLM` トークン `0`、適合率・再現率 `100.0%` で `959 µs` [5]）、走査自体の `reported_j` または `measured_j` コストとともに厳密な推移的 **影響範囲（ブラスト半径）**（影響を受ける形式 `Form` ノードおよび下流契約）を報告する。

<div id="23-live-priority-9-rail-shunt-verification-of-formjepa-fabric-schedule-synthesis-rfu-h2--h5" class="anchor-alias" aria-hidden="true"></div>

### 2.3 `FormJEPA` ファブリック・スケジュール合成の実機Priority-9レールシャント検証（`RFU-H2` / `H5`）

解析モデルではなく実機の物理レールシャント・ハードウェア上で `H5` およびBlueprint Priority 9（`RFU-H2`）をエンドツーエンドで検証するため（`/data/formjepa_fabric_schedule_thor_ina238.json` および `/data/formjepa_fabric_schedule_m3_ultra.json`、スキーマ `openie.residual_fabric.formjepa_schedule_receipt.v1`、`Measured`、`Signed Provenance · Self-Checked`）、4つの `N64` 基底ジェネレータ `{V3_BoundedScalar, S6_BoundedRingWindow, C2_BoundedFold, T0_CommutingPar}` を合成するワークロードにおいて、**`8` ワーカスレッド上の `40` 反復 × `4,194,304`（合計 `167.77M`）ストリーム要素** にわたり、自動化された `FormJEPA`（`G3`）スケジュール・ランキングおよび `Admit_fabric` 検証を実行した。

1. **判定者ゼロのゲートによる高スコア危険候補の拒否（`4 / 4` 件拒否、誤受入 `0` 件）：** `FormJEPA`（`G3` 探索誘導）は、`R1`-`R3` のタイル、スクラッチパッド、およびリダクション次元にわたり `8` つの候補スケジュールをランク付けした。決定的に重要な点として、**埋め込まれた `4` つの危険な候補**（`rwMapCount = 0` に違反する `shared_rw_scratch`、ハロー境界を破損させる `overlapping_shard`、並列リダクションの順序不変性を破壊する `non_assoc_fold`、および部分ウィンドウの端数を脱落させる `tail_drop`）は、正当な最適解（`64,920`）よりも **高い生のヒューリスティック潜在スコア（`64,960-65,110`）** を記録した。しかし `G3` は受入判定者としての権限を一切持たないため、**`Admit_fabric(σ)` は危険な候補 `4 / 4` 件すべてを決定的に拒否（`false_admissions = 0`）** し、最上位にランクされた競合フリー候補 **`cand_01_jepa_top_l1_fused_2048`**（`2,048` 要素タイル、**`L1D` 常駐 `16,384 B`・`4` 段レジスタ融合 `T0_CommutingPar` スケジュール**、`rw_shared_maps = 0`）を受諾した。
2. **`NVIDIA Jetson AGX Thor` における物理 `TI INA238 / INA3221` レールシャント `measured_j` の優位性：** `Linux hwmon` 電流シャント・レール積分器（`measured_j`）で直接計測した結果、`cand_01_jepa_top_l1_fused_2048` は **`5,809.74 µs/iter`（ボード `measured_j` `12.226 J` = `12,226,070 µJ`、SoC `measured_j` `6.698 J` = `6,697,840 µJ`、シャントサンプル `86` 点）** で実行され、**手作業調整された `2` パス・シャード化ベースライン（`6,597.12 µs/iter`、ボード `measured_j` `14.086 J`）をレイテンシで `1.136×`、物理 `measured_j` 低減で `1.152×` 上回り**、さらに **`LLM` のチャネル/ミューテックス・ベースライン（`33,881.38 µs/iter`、ボード `measured_j` `69.752 J`、シャントサンプル `574` 点）をレイテンシで `5.832×`、物理 `measured_j` 低減で `5.705×` 上回った**。
3. **ホスト横断および逆順完了における `0` ビット合流性（`4c2f11a0...`）：** 同一ワークロードを **`Apple M3 Ultra`（`aarch64-macos`、`unmetered` ホスト横断検証）** 上で実行すると **`1,159.50 µs/iter`** を達成し、`1,289.27 µs/iter` の手作業調整 `2` パス・シャーディングより **`1.112×` 高速**、`3,628.84 µs/iter` の `LLM` チャネル/ミューテックスより **`3.130×` 高速** であった。`thor`（`aarch64-linux`）、`Apple M3 Ultra`（`aarch64-macos`）、順方向ワーカ・リダクション、および敵対的な逆順スレッド完了マージ（`reverse_completion_order_bit_exact = true`）のすべてにわたり、全実行が **完全に同一の `256` ビット出力ダイジェスト `4c2f11a09024876ef62c438ed90042e7193c6bfbc0344eff526c2f9f484b2c1f`** を出力した。

| ベンチマーク群（`40 × 4,194,304` = `167.77M` 要素、`8` スレッド） | `NVIDIA Jetson AGX Thor` レイテンシ | `Thor` `TI INA238 / INA3221` 物理 `measured_j`（ボード / SoC） | `Apple M3 Ultra` レイテンシ（`unmetered`、`measured_j` と非混合） | `Admit_fabric` および `256` ビット・ダイジェスト（`H_proc = 0`） |
|---|---|---|---|---|
| **1 · `LLM` チャネル / ミューテックス・ベースライン** | `33,881.38 µs/iter`（合計 `1.355 s`） | `69.752 J` ボード / `36.947 J` SoC（`574` サンプル） | `3,628.84 µs/iter`（合計 `145.15 ms`、`unmetered`） | 参照ベースライン（`4c2f11a09024876e...`） |
| **2 · 手作業調整 `2` パス・シャード化ベースライン** | `6,597.12 µs/iter`（合計 `263.88 ms`） | `14.086 J` ボード / `7.452 J` SoC（`84` サンプル） | `1,289.27 µs/iter`（合計 `51.57 ms`、`unmetered`） | ビット完全一致（`4c2f11a09024876e...`） |
| **3 · 埋め込まれた高スコア危険 `G3` 候補（`4` 件）** | ヒューリスティック・スコア `64,960-65,110`（`> 64,920`） | **ゲート後実行エネルギー `0 J`（`Refused`）** | **コミット前拒否（`Refused`）** | **`4 / 4` 件拒否（誤受入 `0` 件）** |
| **4 · `FormJEPA` + `Admit_fabric` 結晶化（`cand_01_jepa_top_l1_fused_2048`）** | **`5,809.74 µs/iter`（手作業調整比 `1.136×`、`LLM` 比 `5.832×`）** | **`12.226 J` ボード / `6.698 J` SoC（`1.152×` および `5.705×` 低い `measured_j`）** | **`1,159.50 µs/iter`（`1.112×` および `3.130×` 高速、`unmetered`）** | **`rw_shared_maps = 0` · `4c2f11a09024876e...`（順方向 == 逆順）** |

---

<div id="3-six-gear-division-of-labor-gear-leakage-accounting-and-versioned-coverage" class="anchor-alias" aria-hidden="true"></div>

## 3. 6ギアの役割分担、ギア漏洩会計、およびバージョン管理された網羅率

<div id="31-absolute-division-of-labor-across-gears-g0g5-and-leakage-metrics" class="anchor-alias" aria-hidden="true"></div>

### 3.1 ギア `G0`-`G5` にわたる絶対的役割分担と漏洩指標

ファブリック利用と償却型ソフトウェア保守を監査可能な工学規律へと昇華させるため、Cleanroom / `RCE` カスケードは、**定常的な決定的実行（`G0`-`G2`）**、**潜在探索の誘導（`G3`）**、**未知ギャップの合成（`G4`）**、および **一般化された人間の方向付け（`G5`）** の間に絶対的な分離を強制する。

| ギア | 動作メカニズム | 権限および起動トリガ | エネルギー包絡および出所（`measured_j ⊥ reported_j ⊥ est_j`） |
|---|---|---|---|
| **`G0` · 正準ハッシュ・シャント** | `DNULLMM1` / `WAIOS-SLS-ZC1` 内の無名De Bruijn `BLAKE3` ルックアップ（`2.92 ns` ゼロコピー・バインド；改名衝突 `0 / 500` [8, 9]） | 正準シグネチャ + 契約の完全一致；**主たる経済エンジン** | 正味動的 `measured_j` **`9.17 nJ`**（`NVIDIA Jetson AGX Thor` `TI INA3221` [13]）；ワークステーション `est_j` 約 `1 µJ` |
| **`G1` · 部分形式（Sub-Form）合成** | 決定的代数正規形書換え、`OFPN` Prolly-Merkleマージ、および `RCE-VC` `split_workspace` 閉包（モデル呼び出し `0` 回で修復閉包 `111 / 151` = `73.5%` [14]） | 単体としてはシグネチャ不在だが、検証済み `G0` 部分形式へと分解可能 | `100k` 単位ワークスペース分割あたり `317-365 µJ`（`Apple Silicon` `reported_j` [14]） |
| **`G2` · 局所記号アダプタ** | 有界 `e-graph` 等価飽和（`egg`）、`Z3` `SMT` ビットベクトル・配列責務、および `Lux` 約 `309 µs` デザイン・アクセシビリティ・ソルバ [5] | 決定可能な限界内での局所的な代数・レイアウト・インタフェース適応 | ローカル `CPU` `reported_j` `0.8-15 mJ`（ニューラルトークン `0`） |
| **`G3` · `FormJEPA` 探索誘導** | 非生成的な正準潜在ワールドモデル（`FormJEPA` / `HierFormJepa`、`8.42M` パラメータ、`4` ノード `FedAvg` にわたる **有効ランク `23.99 / 24.0`** [13]） | **探索ランカー専用（判定者としての権限 `0`）**；`R1`-`R5` スケジュールをパラメータ化し、受入は決定的ゲートが判定（保留 `E_esc = 0 / 96`、`Kit #8` ミュータント `0 / 200` [15]） | コールドミス時の正味動的 `measured_j` **`0.357 J`**（`Thor` `TI INA3221` [13]）；以降の `G0` ヒットより **`38.9M×` 高い** |
| **`G4` · 残余ギャップ提案者** | 制約付きローカル / フロンティア合成（`N64` プリミティブ上で `CFG` マスク適用） | `canonical_sig ∉ G0 ∧ G1_G2_G3_local_search == failed` の **場合かつその場合に限り** 起動；全呼び出しでギャップ理由 + 結晶化ステータスを記録 | ローカル量子化 `reported_j` `0.5-12 J` または外部 `est_j` `5-50+ J`（解決されたシグネチャあたり **高々1回** のみ支払う） |
| **`G5` · 人間によるアーキテクチャ方向付け** | 技術者が新規仕様、ドメイン公理、または `R5` アルゴリズム的知見を供給 | 仕様自体が未確定である場合のエスカレーション；所要時間とジュールを記録し、再利用可能な `G1`/`G2` ハンドラへと一般化 | 人間の実所要時間 + ワークステーション `reported_j` を記録；同一形状が二度と再エスカレーションしないよう一般化 |

2つの第一級実行時テレメトリ不変条件がカスケードの健全性を統御する。

$$
\mathcal{L}_{\text{leak}} = \frac{\bigl|\{q \in \mathcal{Q}_{\text{covered}} : \operatorname{gear}(q) \in \{G3, G4, G5\}\}\bigr|}{|\mathcal{Q}_{\text{covered}}|}, \qquad E_{\text{esc}} = \Pr\bigl[\text{semantic fault}(y) \;\big|\; \operatorname{Gate}_{\text{Spec}\perp\text{Impl}}(y) = \text{PASS}\bigr]
$$

正準構文要素がすでに `G0`-`G2` スパイン内に常駐している定常タスク $q \in \mathcal{Q}_{\text{covered}}$ が `G3`-`G5` へとエスカレートした場合、それは **ギア漏洩バグ**（$\mathcal{L}_{\text{leak}} > 0$）として記録される。`96` タスクの `FormJEPA` 保留スイート、固定小数点 `Q16.16` `HierFormJepa` `R-PROPOSER` 提案者非依存リプレイ・エアロック（`ucb-fabric v1.2.0 @ 478b769`）、および `200` ミュータントの `Kit #8` Arm C/Dクルーシブル（`Spec ⊥ Impl`）全体において、誤受入逃亡率は **$E_{\text{esc}} = 0 / 96$ および $0 / 200$（`0.00%`）** と実測された。これは、`LLM` が共有コンテキスト内でテストとコードを共同作成した場合のミュータント逃亡率 `199 / 200`（`99.50%`）と鮮烈な対照をなしている（`Measured` [5, 13, 15]）。

<div id="32-versioned-grammar-coverage-growth-artifact-185--269--270--855--12117" class="anchor-alias" aria-hidden="true"></div>
<div id="32-versioned-grammar-coverage-growth-artifact-185-to-269-to-270-to-855-to-12117" class="anchor-alias" aria-hidden="true"></div>
<div id="32-versioned-grammar-coverage-growth-artifact-185--269--270--286--855--12117" class="anchor-alias" aria-hidden="true"></div>
<div id="32-versioned-grammar-coverage-growth-artifact-185-to-269-to-270-to-286-to-855-to-12117" class="anchor-alias" aria-hidden="true"></div>

### 3.2 バージョン管理された文法網羅率の成長アーティファクト（`185` $\to$ `269` $\to$ `270` $\to$ `286` $\to$ `855` $\to$ `12,117`）

外部の研究者が合成的な外挿なしに Constellation の普遍性仮説をストレステストできるよう、表3.2では実測済み表層言語網羅率の厳密なバージョン別推移を、未実測の残余部分に対する明示的な境界とともに公開する（`Measured`、`unmetered` 構造監査）。

| マイルストーンおよびリポジトリ・コミット | 検証済みアーティファクト範囲 | 構文要素 / 基底マッピング | 未実測残余に対する明示的な誠実性境界 |
|---|---|---|---|
| **Stage 1 · 手書きシード（`W1`）** | **`185` 個の正準 `W1` `RCE` 形式（`Form`）** + `60` 個の `C`/`Rust`/`Python` カーネル（`E5-Scale` における `500` 個の意味的ミュータント [9]） | De Bruijnアルファ改名衝突 `0 / 500`（再ビルド `reported_j` を `167.8×-448.5×` 削減） | 中核アルゴリズム・カーネルのみを網羅；表層構文解析は依然として言語別 |
| **Stage 2 · 初期文法持ち上げ（`@ 8efcd0b0`）** | **`269` 個の実Tree-sitter文法** を構文解析・マッピング | 表層ノード型を `131` 個の候補普遍構文要素へ縮約 | 完全な名前付きノード閉包が未了の文法 `1` 件；産業用 `Linguist` のロングテールは未マッピング |
| **Stage 3 · 完全名前付きノード閉包（`@ 258cbb11` $\to$ `@ 478b769`）** | **名前付きノード射影 `100.0%` で実測された `270 -> 286 / 286` Tree-sitter文法**（`#![no_std]` `ucb-fabric` `node-types.json` 取り込みにより拡張）+ `Mercury` コンパイラ `HLDS`（`6 / 6`）+ Rosetta Code保留 `24 / 24`（誤ヒット `0`）[4, 5] | `131` 個の構文要素への厳密な全射射影（糖衣構文を `1.75×-4.15×` 除去） | 公開形式文法を欠くカタログ言語に対してパーサ指標を捏造することを拒否 |
| **Stage 4 · アクティブ産業閉包（`@ b51b8df` $\to$ `@ 478b769`）** | **アクティブなGitHub Linguist `855 / 855`（`100.0%`）言語** を **`64` 個の `N64 v1.2.0` 直交ジェネレータ** へ双方向閉包（`24` 分子にわたり `0xffffffffffffffff` 活性；`6` 個の公理ゼロ `Lean 4.36.0` `OpenIE.BasisOptimality` 定理および `Kani` により $N = 64$ の `17,920` ビット `MDL` 最適性が $N \in \{65..68\}$ に対して証明済み [5]） | `384` 通りの多言語実現（`64 × 6`）がドリフト `0 / 640` で `64` 座標へと `6.0×` 縮約 | アクティブなGitHubリポジトリ言語の `100%` を網羅；アーカイブ・歴史的方言は `Linguist` の対象外 |
| **Stage 5 · 全カタログ台帳（`/constellation/data.json`）** | **カタログ化された `12,117` のプログラミング言語・クエリ言語・`HDL`・仕様記述言語** | `Linguist` 閉包済み `855` 言語 + 文法実測済み `286` 言語（名前付きノード `100.0%`） | **歴史的・地域的・ニッチな `DSL` エントリ `11,262` 件を明示的に `unmeasured` と記録**（捏造された網羅率数値 `0` 件） |

![2パネル構成の技術図。パネルAは6ギア・カスケードのルーティング・スパイン（G0：9.17 nJ Thor INA3221ルックアップ -> G1：317-365 uJ RCE-VC合成 -> G2：約309 us Lux/SMT局所ソルバ -> G3：判定権限0の0.357 J FormJEPA 23.99/24.0ランク探索誘導 -> G4：ログ記録付き未知ギャップ提案者 -> G5：一般化された人間の方向付け）ならびにL_leak境界およびE_esc = 0/96・0/200のSpec perp Implゲートを示す。パネルBは185個のW1形式 -> 269（@ 8efcd0b0）-> 270/270 100%名前付きノード文法（@ 258cbb11）-> 855/855 GitHub Linguist閉包（@ b51b8df）-> 11,262件を明示的にunmeasuredとラベル付けしたカタログ化12,117言語へと至るバージョン管理された文法網羅率ラダーをプロットする。](/media/residual-fabric-utilization/fig3-gear-leakage-and-coverage-curve.svg)

*図3. 左：6ギアの役割分担（`G0`-`G5`）、定常漏洩境界（$\mathcal{L}_{\text{leak}}$）、および逃亡ゼロの `Spec ⊥ Impl` ゲート（$E_{\text{esc}} = 0$）。右：`185` 個の `W1` 形式（`Form`）からアクティブなGitHub Linguistの `855 / 855` 閉包（`@ b51b8df`）に至るバージョン管理された文法網羅率の推移（`11,262` 件のアーカイブ・エントリは明示的に `unmeasured` と記録）。[PNG版](/media/residual-fabric-utilization/fig3-gear-leakage-and-coverage-curve.png)も提供されている。*

---

<div id="4-total-system-cost-subsidy-vs-substrate-maintenance-break-even-model" class="anchor-alias" aria-hidden="true"></div>

## 4. 総システムコスト（補助金 対 基盤）保守損益分岐モデル

<div id="41-accounting-for-frontier-subsidies-vs-canonical-structuring-labor" class="anchor-alias" aria-hidden="true"></div>

### 4.1 フロンティア補助金 対 正準構造化労力の会計処理

隔離された単一ハードウェア経路の上では、コールドな `0.357 J` のニューラル・パスを `9.17 nJ` の `G0` ルックアップへ置き換えることにより、**正味動的 `measured_j` の `38.9M×` 削減** が達成される（`NVIDIA Jetson AGX Thor` `TI INA3221` [13]）。しかし商業上の現実においては、エンジニアリング組織がデータセンターの事前学習設備減価償却費を直接支払うわけではない。フロンティア `LLM` ベンダは数十億ドル規模の事前学習資本支出を外部化し、補助金付きの限界APIトークンを販売しているからである（`Company-reported` / `Filed` [16]）。したがって誠実な総所有コスト（`TCO`）モデルは、累積 $M$ 回のリポジトリ変更にわたり、**永続的な補助金付きトークン賃料** と **正準基盤を構築・保守するための人的・計算コストの全額** とを正面から対決させなければならない。

リポジトリの運用ホライズンにわたる開発および保守の累積遷移回数を $M \ge 1$ とする（ここで保守はライフサイクルコストの `60%-80%+` を占める [17, 18]）。

1. **補助金付きステートレス・トークン軌跡（$\operatorname{TCO}_{\text{tok}}$）：** ステートレスなトークンループは毎回約 `85%` の静的コンテキストを再読取りし [19]、チケットごとにゼロからコードを再導出するため、各変更 $m \in \{1, \dots, M\}$ には一定の期待トークン＋レビュー修復コスト $c_{\text{tok}} > 0$（マルチターン・リトライ消費および見逃された欠陥の手戻りを含む）が発生する。
   $$
   \operatorname{TCO}_{\text{tok}}(M) = M \cdot c_{\text{tok}}
   $$
2. **正準基盤軌跡（$\operatorname{TCO}_{\text{sub}}$）：** Cleanroomの導入には、コードベース規模 $L$（単位：`KLOC`）に比例する一度限りのリポジトリ構造化および `Spec ⊥ Impl` 持ち上げ初期費用 $C_{\text{struct}}(L) = \kappa_{\text{lift}} \cdot L$ が発生する。その後は、実ワークロード変更のうち割合 $\theta_{G0,G1} \in [0, 1]$ が限界コスト $c_{G0}$（物理法則に整合した **`\$1 / MJ`**、すなわち1ルックアップあたりナノドル単位にサブミリ秒ゲート検査を加えた透明な価格設定）にて `G0`/`G1` 内部で決定的に解決される一方、残余の割合 $(1 - \theta_{G0,G1})$ は単位コスト $c_{\text{res}}$ で `G3`-`G5` を呼び出し、将来の再利用のために `G0` へと結晶化される。
   $$
   \operatorname{TCO}_{\text{sub}}(M) = C_{\text{struct}}(L) + M \cdot \Bigl(\theta_{G0,G1}\, c_{G0} + (1 - \theta_{G0,G1})\, c_{\text{res}}\Bigr)
   $$

<div id="42-closed-form-break-even-horizon-m-and-the-6080-domain-threshold" class="anchor-alias" aria-hidden="true"></div>

### 4.2 閉形式の損益分岐ホライズン $M^*$ と `60%-80%` ドメイン閾値

$\operatorname{TCO}_{\text{sub}}(M^*) = \operatorname{TCO}_{\text{tok}}(M^*)$ と置くことで、厳密な保守損益分岐ホライズン $M^*$ が導出される（`Analytical`）。

$$
M^*(\theta_{G0,G1}) = \frac{C_{\text{struct}}(L)}{c_{\text{tok}} - \bigl[(1 - \theta_{G0,G1})\, c_{\text{res}} + \theta_{G0,G1}\, c_{G0}\bigr]}
$$

$c_{G0} \ll c_{\text{tok}} \le c_{\text{res}}$ であるから（ここで $c_{\text{res}} / c_{\text{tok}} = \rho \ge 1$ は、真に新規な `G4`/`G5` ミス時により厳格な `Spec ⊥ Impl` ゲートを構築するコストを反映する）、正の償却（$M^* < \infty$）が成立するためには $\theta_{G0,G1} > 1 - 1/\rho$ が必要であり、企業導入において1年以内の迅速な投資回収が実現するのは、まさに $\theta_{G0,G1}$ が **`60%-80%` のドメイン網羅率帯域**（GitHubの実証クローン密度 `70%` [20] および `G1` 修復閉包率 `73.5%` [14] に一致）へ入ったときである。表4.2では、$c_{\text{res}} = 1.25\, c_{\text{tok}}$ および $c_{G0} \approx 0.01\, c_{\text{tok}}$ の仮定のもとで、代表的な3つのエンジニアリング資産類型にわたって $M^*$ を評価する（`Analytical` 予測）。

| ワークロード類型および規模（$L$） | 月間変更数（$\dot{m}$） | ベースライン補助金付き支出（$c_{\text{tok}}$） | 構造化初期費用（$C_{\text{struct}}$） | $\theta_{G0,G1} = 40\%$（$M^*$ / 月数） | **$\theta_{G0,G1} = 70\%$（$M^*$ / 月数）** | **$\theta_{G0,G1} = 80\%$（$M^*$ / 月数）** | $\theta = 75\%$ における3年間純削減額 |
|---|---|---|---|---|---|---|---|
| **1 · SaaS Webサービス（`50 KLOC`）** | `180 / mo` | `\$18 / change`（`\$3,240/mo`） | `\$12,500` | `2,802`（`15.6 mo`） | **`1,135`（`6.3 mo`）** | **`907`（`5.0 mo`）** | **`+\$66,400`（3年間TCOが `56.9%` 低減）** |
| **2 · 自律組込み / ロボティクス（`120 KLOC`）** | `240 / mo` | `\$32 / change`（`\$7,680/mo`） | `\$36,000` | `4,536`（`18.9 mo`） | **`1,838`（`7.7 mo`）** | **`1,468`（`6.1 mo`）** | **`+\$148,900`（3年間TCOが `53.9%` 低減）** |
| **3 · エンタープライズ基幹台帳（`500 KLOC`）** | `600 / mo` | `\$45 / change`（`\$27,000/mo`） | `\$150,000` | `13,441`（`22.4 mo`） | **`5,445`（`9.1 mo`）** | **`4,351`（`7.3 mo`）** | **`+\$518,200`（3年間TCOが `53.3%` 低減）** |

決定的に重要なのは、検証された各 `G3`-`G5` 解決策が `G0` へと結晶化するにつれて $\theta_{G0,G1}(m)$ が $m$ とともに単調増加する点である。すなわち **変更 `2..M` は変更 `1` よりも厳密に安価になり**、ステートレスな `LLM` コーディングツールの横ばいの限界コスト構造を逆転させる。

![一定の傾きで増え続ける補助金付きトークン賃料（M * c_tok：初期費用は\$0だが編集のたびにゼロからやり直すため永続的に線形累積する）と、Cleanroom正準基盤の軌跡（初期のC_struct構造化ステップの後、変更の60%-80%が\$1/MJでの9.17 nJ G0/G1ルックアップにヒットするため緩やかな償却勾配となる）とを比較した36か月累積総システムコスト（TCO）損益分岐チャート。5.0から9.1か月における厳密な損益分岐点M*および単調な結晶化による優位拡大を強調している。](/media/residual-fabric-utilization/fig4-subsidy-vs-substrate-breakeven.svg)

*図4. `36` か月にわたり、永続的な補助金付き `LLM` トークン課金と、一度限りの正準リポジトリ構造化＋`G0`/`G1` ルックアップ再利用とを比較した総システムコスト（`TCO`）損益分岐モデル。実ワークロードの `G0`/`G1` 閾値 `60%-80%` を超えることで、投資回収期間 $M^*$ は `5.0-9.1` か月以内に収まり、`2..M` 回目の編集は `1` 回目の編集よりも漸進的に安価になる。[PNG版](/media/residual-fabric-utilization/fig4-subsidy-vs-substrate-breakeven.png)も提供されている。*

---

<div id="hypotheses-and-falsifiers" class="anchor-alias" aria-hidden="true"></div>

## 仮説と反証条件

本稿におけるすべての方法論的、アーキテクチャ的、および商業的主張（`H1` から `H5`）は、事前登録された具体的な反証プロトコル（`RFU-F1` から `RFU-F5`）によって統御される。

| 反証ID | 検証対象の仮説 | 具体的な実験的反証条件 | 現在の実証ベースラインおよび測定プロトコル |
|---|---|---|---|
| **`RFU-F1`** · *Keplerコーパス不変性反証条件*（`H1`） | いったん正準的な形式（`Form`）+ `Spec ⊥ Impl` ゲートがある構文要素領域を網羅すれば、表層コードのコーパス事例を `10×-100×` 追加しても検証済み出力品質や実行時ジュールの変化は無視できる水準（$\le 1\%$）にとどまる | すでに `N64` で網羅された領域において事前学習コーパス密度を2倍または `10×` に拡大した結果、検証済み実行 `measured_j` が `> 5%` 削減されるか、正準形式（`Form`）射影では到達不能な意味的受入が発見されること | `384` 通りの多言語 `N64` 実現上で支持されている（コーパス・トークン `0` でのアルファ改名ドリフト `0 / 640`、ミュータント殺傷 `512 / 512` [5]）；新たに持ち上げられたドメインパック全体で継続的ストレステストを実施予定 |
| **`RFU-F2`** · *実ワークロード `60%-80%` `G0/G1` 網羅率反証条件*（`H2`） | 一度限りのリポジトリ構造化の後、Webサービス、組込み、またはビジネスロジックのコードベース内における実コミット・チケット遷移の `60%-80%+` が人間や `G4` の介入なしに `G0/G1` で解決される | 保留された外部GitHubまたは顧客のコミット・ストリームにわたる構造化後の監査リプレイにおいて、対象エンジニアリング領域での $\theta_{G0,G1} < 50\%$ が測定されること | 構造化後シミュレーション（`Kit #18`）は `245 / 300`（`81.7%`）をモデル化し、内部 `rce repair` は `G1` で `111 / 151`（`73.5%`、モデル呼び出し `0` 回 [14]）および `Vending-BALROG` で `99.82%` [12] を閉包；対照的に **命題 E4（`Kit #19 @ fab4cf5`）：未構造化の外部公開ブラウンフィールドGitHubリポジトリ `32` 件（`32` リポジトリ × `12` PR = マージ済み `FAIL_TO_PASS` PR `384` 件、`N_raw = 4,432` から抽出された `N = 384`）に対するコールド `G0/G1`（`C_struct = 0`、`G2..G5` 無効）は $\hat{\theta}_{G0,G1} = 3 / 384 = 0.78\%$（`95%` Wilson区間 `[0.27%, 2.27%]`；単一文変更では `3 / 37 = 8.11%`；`Jetson Thor` の `TI INA3221` 正味動的 `measured_j` は `6.671 J`）** を記録し、`81.7%` の構造化後シミュレーションから素朴にコールド転移するのではなく、事前の正準 `Form` 構造化 $C_{\text{struct}}(L) > 0$（第4.1節）が構造的に不可欠であることを実証的に裏付けた；保留された*構造化後*の複数リポジトリ・コミット・ストリームは引き続き検証課題である |
| **`RFU-F3`** · *補助金 対 基盤の総システムコスト反証条件*（`H3`） | 月間変更数 $\dot{m} \ge 150$ のリポジトリにおいて、全額計上された構造化＋保守コスト $\operatorname{TCO}_{\text{sub}}(M)$ は `12` か月以内に補助金付きトークン支出 $\operatorname{TCO}_{\text{tok}}(M)$ を下回る | 人的＋計算労力 $C_{\text{struct}}(L)$ または継続的な形式（`Form`）スキーマ保守により、条件を揃えたエンジニアリング・チームにおいて実測の `24` か月 `TCO` が補助金付き `LLM` API支出を上回ること | 第4.2節にて解析的 `TCO` 損益分岐点 $M^*$ を導出（$\theta_{G0,G1} \in [0.70, 0.80]$ で `5.0-9.1` か月）；顧客固有パラメータ向けに `cleanroom.openie.dev/pricing` 上で対話的に公開 |
| **`RFU-F4`** · *定常ギア漏洩反証条件*（`H4`） | `G0`-`G2` は網羅済み構文要素上で完全性を維持し（$\mathcal{L}_{\text{leak}} \le 5.0\%$）、かつ `G3` `FormJEPA` は決して受入判定者として振る舞わない（$E_{\text{esc}} = 0$） | 本番カスケード・テレメトリにおいて網羅済み定常タスクの $\mathcal{L}_{\text{leak}} > 5.0\%$ が `G3`-`G5` へエスカレートするか、`G3` がランク付けしたいずれかの候補が `Spec ⊥ Impl` を迂回して $E_{\text{esc}} > 0$ を引き起こすこと | 現在の測定値は $E_{\text{esc}} = 0 / 96$（`FormJEPA` 保留）および $0 / 200$（`Kit #8` Arm C/D）；リクエストごとのギア経路および漏洩カウンタを `RCEdit` カスケードHUD内に直接計装済み |
| **`RFU-F5`** · *ファブリック・スケジュール合成反証条件*（`H5`） | リプレイ、競合フリー不変条件、および `measured_j` によってゲート制御された `N64` プリミティブ上の `G3`/`G4` スケジュール探索は、ベースラインを上回る新規な結晶化ファブリック・スケジュールを発見する | 並行・ストリーミング・ベンチマーク・スイート全体において、`G3`/`G4` + `Spec ⊥ Impl` が `TI INA3221` / `INA238` の `measured_j` 上で手作業調整ベースラインと `LLM` 提案ベースラインの双方を上回る競合フリー・スケジュールを1つも結晶化できないこと | **実機Priority-9ランにより裏付け（`§2.3`）**：`Admit_fabric` がより高スコアの危険な候補 `4 / 4` 件を拒否（誤受入 `0` 件）して `cand_01_jepa_top_l1_fused_2048`（`16 KB` `L1D` 融合）を結晶化し、`Jetson AGX Thor` 上で手作業調整 `2` パス・シャーディングを **速度 `1.136×` / 物理 `measured_j` 低減 `1.152×`** で、`LLM` チャネル/ミューテックスを **速度 `5.832×` / `measured_j` 低減 `5.705×`** で上回った（`M3 Ultra` と `4c2f11a0...` ビット完全一致）；次はマルチノード `GPU` ステンシル・スケジュール合成を実施予定 |

---

<div id="limitations" class="anchor-alias" aria-hidden="true"></div>

## 限界

1. **普遍的ソフトウェア閉包に関する明示的な非主張。** **本研究は、ソフトウェア全体に対する関数的な「楕円」がすでに発見されたと主張するものではない。** 本研究が主張するのは具体的な方法論上およびアーキテクチャ上の基準である。すなわち、探求すべき対象はより高密度な統計的観測表ではなく正準的な関数形式であること、到達点となる命令セット機械は完全に既知かつ低エントロピーであること、そして真に未解決な科学的課題は表層構文の再導出ではなく物理計算ファブリックの利用（`R1`-`R5`）にあるということである。
2. **未実測のカタログ残余（`11,262 / 12,117` 言語）。** `286 / 286`（`ucb-fabric v1.2.0 @ 478b769` により `270 -> 286` へ拡張）のTree-sitterおよびコンパイラ・オラクル文法が名前付きノード射影 `100.0%` で実測され、アクティブなGitHub Linguistの `855 / 855` 言語が `N64` へ双方向閉包している一方で、`/constellation/data.json` に含まれる残りの `11,262` 件の歴史的・地域的・専門的 `DSL` エントリは検証済みの形式文法を欠いており、網羅率を外挿して主張するのではなく明示的な `unmeasured` ステータスが付与されている。
3. **有界・代数的フラグメント外における任意等価性の決定不能性。** Riceの定理 [21] およびRichardsonの定理 [22] により、無制約な非停止ループ、任意のポインタ・エイリアシング、または超越実数にわたる普遍的な振る舞い等価性は決定不能である。`RCE` および `N64` における全入力等価性証明は、有限状態余代数領域および4つの決定可能な算術環へと厳格に制限されており、一般のリポジトリ走査は有界モデル検査、`100%` `AST` ミュータント殺傷クルーシブル、および決定的な本番リプレイログ $D$ に依拠している。
4. **移行時の摩擦および外部ハードウェア再現検証。** 制約のないテキストエディタに慣れ親しんだ開発チームをハイパーグラフ・形式バックエンド型ワークフローへと移行させる際には、オンボーディング時の摩擦（第4.1節の `C_struct`）が生じる。`ucb-fabric v1.2.0`（`@ 478b769`）は取り込み済み文法スイート全体にわたり `16 ms` 未満・見逃しエラーゼロの編集時 `LSP` 診断を検証しているが、外部の数百万行規模モノレポ全体にわたる完全なマルチクレート非同期 `IDE` 統合は依然として活発な工学的フロンティアである。最後に、`TI INA3221`（`!= TI INA238`）、`INA238`、および `INA260` の `measured_j` レシート（ならびに `R-PRICE-1` に従う `QCM6490` `PMIC` の `reported_j`）は内部で再現可能であるものの、外部顧客のモノレポにわたる独立した第三者試験機関でのシャント再現検証は今後の課題として開かれている（[`/replication/`](/replication/)）。

---

<div id="references" class="anchor-alias" aria-hidden="true"></div>

## 参考文献

<ol data-refs>
<li>J. Kepler, <i>Astronomia Nova</i> (`1609`) and <i>Harmonices Mundi</i> (`1619`), establishing elliptical planetary functional forms over Tycho Brahe's observational tables.</li>
<li>J. Kaplan, S. McCandlish, T. Henighan, T. B. Brown, B. Chess, R. Child, S. Gray, A. Radford, J. Wu, and D. Amodei, "Scaling Laws for Neural Language Models," 2020. arXiv:2001.08361.</li>
<li>S. Dziri, X. Lu, M. Sclar, X. L. Li, L. Jiang, B. Y. Lin, P. West, C. Bhagavatula, R. Le Bras, J. D. Hwang, S. Sanyal, S. Welleck, N. Sabharwal, and Y. Choi, "Faith and Fate: Limits of Transformers on Compositionality," in <i>Advances in Neural Information Processing Systems (NeurIPS)</i> 36, 2023. arXiv:2305.18654.</li>
<li>Open Interface Engineering, "The Language Constellation: 12,117 Catalogued Languages, 855/855 Active GitHub Linguist Closure, and 286 Measured Grammars Across 131 Universal Constructs," <code>openIE-dev/rce</code> commit <code>258cbb11</code> and <code>openIE-dev/universal-coding-basis</code> <code>v1.2.0 @ 478b769</code>, 2026. <a href="/constellation/">/constellation/</a></li>
<li>Open Interface Engineering, "The Universal Coding Basis: An Orthogonal 64-Element Computational Nucleus and Deterministic Design Gate for Software Automation," <code>openIE-dev/universal-coding-basis</code> <code>v1.2.0</code> at commit <code>478b769</code> (<code>17</code> crates: <code>ucb-hourglass v1.0.0</code>, <code>ucb-cospan v1.1.0 @ a443296</code>, and <code>ucb-fabric v1.2.0</code>), 2026. <a href="/papers/universal-coding-basis/">/papers/universal-coding-basis/</a></li>
<li>Open Interface Engineering, "The Reality Code Engine: One Lossless Form for Native, Verified, Low-Energy Programming," <code>openIE-dev/rce</code> commit <code>f87d6af2</code>, 2026. <a href="/papers/rce/">/papers/rce/</a></li>
<li>Open Interface Engineering, "ISA-Agnostic Computing Beyond the x86 and Arm Duopoly: Eleven-Architecture Bit-Invariance Across Endianness, Word Width, and Open Vector Fabrics," <code>waiOS-H32</code>, 2026. <a href="/papers/isa-agnostic-computing/">/papers/isa-agnostic-computing/</a></li>
<li>Open Interface Engineering, "From Virtual Silicon to Liquid Silicon: Confluent Morphisms, Live Mill-Core Solidification, and Future-Present Causal Speculation," Phases 1-9 (<code>14</code> physical, formal, and post-layout <code>46,918</code>-MOSFET <code>SkyWater 130 nm</code> <code>GDSII + SPEF</code> <code>SPICE</code> targets across <code>5</code> silicon vendors, <code>20</code> <code>Lean 4.36.0</code> theorems + <code>6/6</code> <code>Kani 0.68.0</code> harnesses), 2026. <a href="/papers/liquid-silicon/">/papers/liquid-silicon/</a></li>
<li>Open Interface Engineering, "RCE Compile: A Candidate Normative Framework for Compilation, Tested Against Twelve Compiler Families," <code>openIE-dev/rce</code> commit <code>258cbb11</code>, 2026. <a href="/papers/rce-compile/">/papers/rce-compile/</a></li>
<li>Open Interface Engineering, "Zero-Write Hardware-in-the-Loop Consensus Under seL4," <code>waiOS-H63</code>, <code>waiOS-H64</code>, and <code>waiOS-H65</code> at commits <code>db58d86</code> / <code>0166305</code> (<code>43-PD</code> <code>3.81 MiB</code> <code>seL4</code>, <code>28</code> passive <code>rwMapCount = 0</code> gates, zero-copy <code>QnnContext</code> + <code>DMA-BUF</code>, <code>10</code>-stage <code>Arm Vela 5.2.0</code>, hardware <code>TSN</code> <code>QoS</code> window, and <code>115 / 189</code> <code>Lean 4.36.0</code> theorems), 2026. <a href="/papers/sel4-heterogeneous-hil-consensus/">/papers/sel4-heterogeneous-hil-consensus/</a></li>
<li>J. M. Hellerstein and P. Alvaro, "Keeping CALM: When distributed consistency is easy," <i>Communications of the ACM</i> 63(9), pp. 72-81, 2020. doi:10.1145/3369736</li>
<li>Open Interface Engineering, "Downward LUT6 Compilation in a Mixture of Limits Cascade (<code>BA-Tiered-Expert-AirMoL</code> <code>alpha* = 0.5429</code> and <code>1,000</code>-step <code>Vending-BALROG</code>)," 2026. <a href="/papers/lut-adapt/">/papers/lut-adapt/</a></li>
<li>Open Interface Engineering, "FormJEPA: Non-Collapse Canonical Program World Models, Federated Training, and Closed-Loop Actuator Verification (Jetson AGX Thor <code>TI INA3221</code> <code>9.17 nJ</code> vs. <code>0.357 J</code> Shunt Receipts)," 2026. <a href="/papers/rce-form-jepa/">/papers/rce-form-jepa/</a></li>
<li>Open Interface Engineering, "RCE-VC: Name-Free Item-Granular Version Control and Dependency-Closed Workspace Splitting," <code>openIE-dev/rce</code> commit <code>d05887df</code>, 2026. <a href="/papers/rce-vc/">/papers/rce-vc/</a></li>
<li>Open Interface Engineering, "Clean-Room Core vs. Drop-In Standards Bridge (<code>Kit #8</code>: <code>Spec ⊥ Impl</code> Mutant-Kill Gate vs. 99.5% Shared-Context Mutant Escape)," <code>openie-research-experiments</code> commit <code>d036b64</code>, 2026. <a href="/standards/">/standards/</a> · <a href="/replication/">/replication/</a></li>
<li>Open Interface Engineering, "Pipelines for Computer Automation of Software Development and Maintenance," 2026. <a href="/papers/software-automation-pipelines/">/papers/software-automation-pipelines/</a></li>
<li>M. M. Lehman, "Programs, life cycles, and laws of software evolution," <i>Proceedings of the IEEE</i> 68(9), pp. 1060-1076, September 1980; ISO/IEC, <i>ISO/IEC 14764:2006 - Software Engineering - Software Life Cycle Processes - Maintenance</i>, 2006.</li>
<li>U.S. Government Accountability Office (GAO), <i>Information Technology: Agencies Need to Develop Modernization Plans for Critical Legacy Systems</i>, Report GAO-19-471, June 2019. https://www.gao.gov/products/gao-19-471</li>
<li>L. Bai, Z. Huang, and X. Wang, "How Do AI Agents Spend Your Money? Analyzing and Predicting Token Consumption in Agentic Coding Tasks," 2026. arXiv:2604.22750.</li>
<li>C. V. Lopes, P. Maj, P. Martins, V. Saini, D. Yang, J. Zitny, H. Sajnani, and J. Vitek, "DéjàVu: A map of code duplicates on GitHub," <i>Proceedings of the ACM on Programming Languages</i> 1(OOPSLA), Article 84, 2017. doi:10.1145/3133908</li>
<li>H. G. Rice, "Classes of recursively enumerable sets and their decision problems," <i>Transactions of the American Mathematical Society</i> 74(2), pp. 358-366, 1953.</li>
<li>D. Richardson, "Some undecidable problems involving elementary functions of a real variable," <i>Journal of Symbolic Logic</i> 33(4), pp. 514-520, 1968.</li>
</ol>
