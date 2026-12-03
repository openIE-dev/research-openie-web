---
title: "三体ソリューション"
deck: "計算障害のインタフェース診断を工学的処方箋へと転換する：人間、ソフトウェア（符号化された理論としての言語）、および制約し選択する主体としてのハードウェアにわたる有向サイクルを、Language Constellation と Periodic Stack によって計測し、ジュールおよびランダウアー倍数で価格付けし、意図-言語ギャップ、言語-ファブリック・ギャップ、および市場選択ギャップのすべてを閉じる。"
source: three-body-solution
lang: ja
complete: true
---

<div id="the-three-body-solution" class="anchor-alias" aria-hidden="true"></div>

<ul id="terms" class="sr-only" aria-label="定義済みの頭字語および略語">
  <li>AGI: 汎用人工知能（Artificial General Intelligence）</li>
  <li>AGX: 自律マシン向けグラフィックス・計算モジュール（Autonomous Machines Graphics and Compute Module）</li>
  <li>AMI: American Microsystems, Inc.</li>
  <li>FORM: 数式処理システム FORM（Symbolic Manipulation System FORM）</li>
  <li>GF180: GlobalFoundries 180ナノメートル・オープンプロセスノード</li>
  <li>GP: 数論計算機 GP（Gallery of Number Theory Calculator GP）</li>
  <li>IEEE: 米国電気電子学会（Institute of Electrical and Electronics Engineers）</li>
  <li>KB: キロバイト（Kilobyte）</li>
  <li>NVIDIA: NVIDIA アクセラレーテッド・コンピューティング・ハードウェア</li>
  <li>PARI: PARI 数論数式処理システム</li>
  <li>SG13G2: IHP 130ナノメートル SiGe BiCMOS オープンプロセスノード</li>
  <li>SKY130: SkyWater 130ナノメートル・オープン CMOS プロセスノード</li>
  <li>API: アプリケーション・プログラミング・インタフェース（Application Programming Interface）</li>
  <li>ASIC: 特定用途向け集積回路（Application-Specific Integrated Circuit）</li>
  <li>AST: 抽象構文木（Abstract Syntax Tree）</li>
  <li>BLAKE3: BLAKE3 暗号学的ハッシュ関数</li>
  <li>BLC: バイナリ・ラムダ計算（Binary Lambda Calculus）</li>
  <li>BOND: BondWord 合成的インタフェース反証器ファミリ（BondWord compositional interface falsifier family）</li>
  <li>C2: 整礎ループ変量およびクロック・アトム</li>
  <li>C4: 明示的フェイルファスト・ガード・アトム</li>
  <li>C25: Texas Instruments TMS320C25 デジタル信号プロセッサ</li>
  <li>CAS: 比較交換協調およびコンテンツ・アドレス指定ストレージ（Compare-And-Swap coordination and Content-Addressed Storage）</li>
  <li>CDC: 変更データキャプチャおよびクロックドメイン乗り換え（Change-Data-Capture and Clock-Domain Crossing）</li>
  <li>CI: 信頼区間（Confidence Interval）</li>
  <li>CID: コンテンツ識別子（Content Identifier）</li>
  <li>CLBG: Computer Language Benchmarks Game</li>
  <li>CMOS: 相補型金属酸化膜半導体（Complementary Metal-Oxide-Semiconductor）</li>
  <li>CPU: 中央処理装置（Central Processing Unit）</li>
  <li>DAG: 有向非巡回グラフ（Directed Acyclic Graph）</li>
  <li>DBSP: データベース・ストリーム・プロセッサ増分ビュー保守（Database Stream Processor incremental view maintenance）</li>
  <li>DC: 直流（Direct Current）</li>
  <li>DFS: 深さ優先探索（Depth-First Search）</li>
  <li>DOI: デジタルオブジェクト識別子（Digital Object Identifier）</li>
  <li>DRAM: 動的ランダムアクセスメモリ（Dynamic Random-Access Memory）</li>
  <li>DSP: デジタル信号処理（Digital Signal Processing）</li>
  <li>E0: ケイパビリティおよび境界ガード・アトム</li>
  <li>E1: 入力ドメイン・ガード・アトム</li>
  <li>E2: エフェクト包絡ガード・アトム</li>
  <li>E3: リソース割当枠ガード・アトム</li>
  <li>E4: 隔離境界ガード・アトム</li>
  <li>E5: 秘密情報ゼロ化アトム</li>
  <li>E7: アテステーション・ガード・アトム</li>
  <li>EARS: Easy Approach to Requirements Syntax</li>
  <li>ECST: 欧州音声技術会議（European Conference on Speech Technology）</li>
  <li>EDN: Electrical Design News</li>
  <li>FFT: 高速フーリエ変換（Fast Fourier Transform）</li>
  <li>FNV: Fowler-Noll-Vo ハッシュ</li>
  <li>FPGA: フィールド・プログラマブル・ゲート・アレイ（Field-Programmable Gate Array）</li>
  <li>G0: 生ノード型粒度または定数時間ルックアップ段</li>
  <li>G1: 正規化構文構成素名粒度</li>
  <li>G2: 概念語彙粒度</li>
  <li>G3: 意味階層粒度</li>
  <li>G4: 有界検証リング4</li>
  <li>GC: ガベージコレクション（Garbage Collection）</li>
  <li>GEMM: 汎用行列積（General Matrix Multiply）</li>
  <li>GF: 構造フィールド役割シグネチャ粒度</li>
  <li>HIL: ハードウェア・イン・ザ・ループ（Hardware-in-the-Loop）</li>
  <li>HLDS: 高水準データ構造（High-Level Data Structure）</li>
  <li>HMI: ヒューマンマシン・インタフェース（Human-Machine Interface）</li>
  <li>I1: フットプリント準同型不変条件</li>
  <li>I2: 階層局所書込み不変条件</li>
  <li>I3: 完全仲介不変条件</li>
  <li>I4: 証人型付け不変条件</li>
  <li>I5: 正準形式一意性不変条件</li>
  <li>IC: 集積回路（Integrated Circuit）</li>
  <li>ILP: 整数線形計画法（Integer Linear Programming）</li>
  <li>INA238: Texas Instruments INA238 高精度電力モニタ</li>
  <li>INA260: Texas Instruments INA260 高精度電流・電力モニタ</li>
  <li>INA3221: Texas Instruments INA3221 3チャネル・シャントモニタ</li>
  <li>IPC: サイクルあたり命令数（Instructions Per Cycle）</li>
  <li>IR: 中間表現（Intermediate Representation）</li>
  <li>ISA: 命令セットアーキテクチャ（Instruction Set Architecture）</li>
  <li>ISLE: 命令選択およびロワリング式（Instruction Selection and Lowering Expressions）</li>
  <li>JEPA: 共同埋め込み予測アーキテクチャ（Joint-Embedding Predictive Architecture）</li>
  <li>LLM: 大規模言語モデル（Large Language Model）</li>
  <li>LSP: Language Server Protocol</li>
  <li>LUT: ルックアップテーブル（Lookup Table）</li>
  <li>LUT6: 6入力ルックアップテーブル（Six-Input Lookup Table）</li>
  <li>M6: 出自ラベル付きエネルギー・レシート・アトム</li>
  <li>MCP: Model Context Protocol</li>
  <li>MCU: マイクロコントローラ・ユニット（Microcontroller Unit）</li>
  <li>MDL: 最小記述長（Minimum Description Length）</li>
  <li>MHz: メガヘルツ（Megahertz）</li>
  <li>MLIR: 多段階中間表現（Multi-Level Intermediate Representation）</li>
  <li>N64: 64要素最小基底核（64-Element Minimum Basis Nucleus）</li>
  <li>N90: コーパス使用量の90パーセントをカバーする構文構成素数</li>
  <li>N95: コーパス使用量の95パーセントをカバーする構文構成素数</li>
  <li>N99: コーパス使用量の99パーセントをカバーする構文構成素数</li>
  <li>NASA: 米国航空宇宙局（National Aeronautics and Space Administration）</li>
  <li>NBER: 全米経済研究所（National Bureau of Economic Research）</li>
  <li>NEC: 日本電気株式会社（Nippon Electric Company）</li>
  <li>OEIS: オンライン整数列大辞典（On-Line Encyclopedia of Integer Sequences）</li>
  <li>OLTP: オンライントランザクション処理（Online Transaction Processing）</li>
  <li>OOPSLA: Object-Oriented Programming, Systems, Languages, and Applications</li>
  <li>PACMPL: Proceedings of the ACM on Programming Languages</li>
  <li>PG18: PostgreSQL 18</li>
  <li>PL: プログラミング言語（Programming Language）</li>
  <li>PMIC: 電源管理集積回路（Power Management Integrated Circuit）</li>
  <li>QMA: Quantum Merlin-Arthur 計算量クラス</li>
  <li>R5: データフローおよびスケジュール合成残余軸</li>
  <li>R7: 暗号学的フレーミングおよびダイジェスト・アトム</li>
  <li>RAPL: Running Average Power Limit</li>
  <li>RCE: Reality Code Engine</li>
  <li>RFU: 残余ファブリック利用率（Residual Fabric Utilization）</li>
  <li>RISC-V: 第5世代縮小命令セットコンピュータ（Reduced Instruction Set Computer Five）</li>
  <li>S4: 有界キャッシュ担体アトム</li>
  <li>S5: 追記専用単調ログ・アトム</li>
  <li>S6: 内部リング状態担体アトム</li>
  <li>SDF: 同期データフロー（Synchronous Dataflow）</li>
  <li>SF: スケールファクタ（Scale Factor）</li>
  <li>SI: 国際単位系（International System of Units）</li>
  <li>SKI: S, K, I コンビネータ計算</li>
  <li>SOS: 構造的操作的意味論（Structural Operational Semantics）</li>
  <li>SPRU011: Texas Instruments TMS320 ファミリ開発サポート・リファレンスガイド</li>
  <li>SQL: 構造化クエリ言語（Structured Query Language）</li>
  <li>SRAM: 静的ランダムアクセスメモリ（Static Random-Access Memory）</li>
  <li>SURF: 簡潔範囲フィルタ（Succinct Range Filter）</li>
  <li>SWE: ソフトウェア工学（Software Engineering）</li>
  <li>TBP: 三体問題先行論文反証器ファミリ（Three-Body Problem predecessor falsifier family）</li>
  <li>TBS: 三体ソリューション反証器ファミリ（Three-Body Solution falsifier family）</li>
  <li>TI: Texas Instruments</li>
  <li>TLA: 動作時相論理（Temporal Logic of Actions）</li>
  <li>TMS320: Texas Instruments TMS320 デジタル信号プロセッサ・ファミリ</li>
  <li>TMS32010: 第1世代商用 Texas Instruments TMS320 プロセッサ</li>
  <li>TMS32020: 第2世代 Texas Instruments TMS320 プロセッサ</li>
  <li>TMS320C25: CMOS 版 Texas Instruments TMS320C25 プロセッサ</li>
  <li>TOPS: テラ演算毎秒（Tera-Operations Per Second）</li>
  <li>TPC: Transaction Processing Performance Council</li>
  <li>TPS: トランザクション毎秒（Transactions Per Second）</li>
  <li>TS: TypeScript</li>
  <li>UCB: 普遍コーディング基底（Universal Coding Basis）</li>
  <li>V2: 明示的直和バリアント除去アトム</li>
  <li>V7: 明示的コーデック全単射アトム</li>
  <li>VAULT16: 16バンク64キロバイト LUT6 SRAM ボールト</li>
  <li>VIN: 入力電源電圧レール（Input supply voltage rail）</li>
  <li>WASM: WebAssembly</li>
  <li>WAT: WebAssembly テキスト形式（WebAssembly Text format）</li>
  <li>WCET: 最悪実行時間（Worst-Case Execution Time）</li>
</ul>

*{{revision}}。[『AGIの追求が計算における三体問題を解決する』](/papers/three-body/)の続編。姉妹実装：[普遍コーディング基底（`UCB v2.0.0 @ 26f9f2a`）](/papers/universal-coding-basis/) · [研究 #35（`candidate L*_φ`）](/papers/ideal-language-derivation/) · [ガイド付きラボ #23](/tutorials/?lab=lab-23-ucb-v2-0-threebody-arrive-lstar) · [再現キット #25](/replication/#ucb-v2-0-threebody-arrive-lstar) · [Commons Scholar `v93`（`/threebody`）](https://scholar.askdavidc.ai/threebody)。*

<div id="abstract" class="anchor-alias" aria-hidden="true"></div>

## 要旨

先行論文[『AGIの追求が計算における三体問題を解決する』](/papers/three-body/) [1] は、計算システムの障害が役割間の検証されていない引き渡し（ハンドオフ）に潜むことを突き止めた。本稿はその診断を工学的な処方箋へと転換する。計算とは静的な積層スタックではなく有向サイクルである。すなわち、理論が提案し、言語が符号化し、ハードウェアが制約し選択して、生き残ったもの（およびシリコンが製造を拒んだもの）を改訂された理論として送り返す。ハードウェアは受動的な床ではなく、固有の物理的制約と商業的インセンティブを持つ能動的な主体（エージェント）である。本処方箋における三体とは、**人間**（意図およびドメインモデル）、**ソフトウェア**（符号化された理論としての言語）、および**ハードウェア**（制約し選択する計算ファブリック）である。それらの間の3つのインタフェースには、それぞれ1つずつ計3つの故障モードが存在する。すなわち**意図-言語ギャップ**、**言語-ファブリック・ギャップ**、そして、すでに顧客基盤を持つプリミティブ・テンソルの薄いスライス（現在で言えば深層学習向けの密行列積）にベンダが資金を集中させる一方で熱力学的に優れたプリミティブを未実装のまま放置する**市場選択ギャップ**である。排他的な壁として振る舞うことなくこのサイクルを計測する2つのオープンな計測器が存在する。1つは [The Language Constellation](/constellation/)（カタログ化された `12,117` 言語にわたる `411` 個の正規化文法を備え、検証中の $N = 64$ 直交ジェネレータ核上で頻度閾値関数 $N_{\text{core}}(\theta, \gamma, \mathcal{S})$ によってコア構文構成素集合を導出するもの）、もう1つは [The Periodic Stack](https://compute.openie.dev/stack)（`34` の代数ファミリにわたる `265` 個の既約計算プリミティブのうち、`33` セルに出荷済み専用シリコンが存在し、`232` セルが未実装のハードウェア・ギャップとして残されているもの）である。表現力、ランダウアー正規化効力（efficacy）、および冗長性は、入場ゲートではなく診断機器として機能する。計算可能なハードウェアにおけるプリミティブの完全性は構造的な競争上の堀（モート）を形成する。すなわち、残る `232` 個のギャップを閉じた者が、完了までのジュール数において下流の計算を制する。事前登録された6つの反証器（`TBS-F1` から `TBS-F6`）と4つの未解決の理論的問いが、すべての主張の適用限界を画定する。

**平易な言葉で**

1. 最初の三体論文は、大規模なコンピュータ障害が*どこで*始まるか、すなわちチーム間やレイヤ間の暗黙の推測に起因することを示した。続編となる本稿は、そのループを修復するために*何を構築すべきか*を述べる。
2. コンピュータ・チップは中立的な裏方の配管ではない。チップメーカーは今すぐ大量に売れるもの（現在はニューラルネットワーク向けの行列演算）を作り、`265` 個の基本的な計算構成要素のうち `232` 個を専用ハードウェアなしのまま放置している。そしてシリコン上に作られたものが、次にソフトウェアや研究者が何を試すかを制限してしまう。
3. Constellation で言語を計測し、Periodic Stack で欠落しているチップ演算を地図化し、すべての引き渡しを機械で自動検証し、作業をジュールとランダウアー単位で価格付けすることで、ループが一巡するごとに引き締まりが増す。そして欠落している構成要素のためのハードウェアを構築した者が、エネルギー効率と速度で勝利を収める。

<div id="1-from-diagnosis-to-prescription" class="anchor-alias" aria-hidden="true"></div>

## 1. 診断から処方箋へ

先行研究 [1] は構造的な診断を確立した。すなわち、理論家、製作者、利用者という内部的には一貫した参加者が、検証されていない境界を越えて仕様、バイナリ、および運用フィードバックを交換するとき、単位、数値包絡、あるいは命令契約におけるわずかな不整合が、それを利用する上位のあらゆる層へと伝播する（Mars Climate Orbiter [2]；Ariane 5 Flight 501 [3]；Hyrum の観察 [4]；漏れのある抽象化 [5]；要件とドメインのギャップ [6]）。組織のミラーリング構造 [7]、情報隠蔽の設計規則 [8]、およびラグランジュの共回転三体平衡解 [9, 10] に依拠しつつ、先行論文はすべての境界述語を検証することで修正をそれが行われた層に封じ込められることを示した（[`/papers/three-body/`](/papers/three-body/)、命題1から命題5）。

しかし、基盤となる計算基盤そのものが動いているとき、診断だけではエンジニアリング集団に何を構築すべきかを教えてはくれない。計算を3つの積み重なった層として扱う見方は、ループを閉じる帰還エッジを見落としている。実際には、計算は次のような**有向サイクル**として動作している。

$$\text{Theory proposes} \;\longrightarrow\; \text{Language encodes} \;\longrightarrow\; \text{Hardware constrains-and-selects} \;\longrightarrow\; \text{Revised theory.}$$

ハードウェアはソフトウェアの下で受動的に待機している固定された床ではない。物理的限界と商業的な資本配分の双方を通じて、シリコンはどの抽象化が安価に実行され、どの抽象化が飢餓状態に置かれるかを選別する。これは Hooker が*ハードウェアの宝くじ（hardware lottery）* [11] と名づけたメカニズムである。その選別結果は、理論家が次に何を提案するかにそのまま跳ね返る。先行研究 [1] のラグランジュ位置保持（station-keeping）の比喩を保つならば、動的な安定性は、共有され継続的に検証されるフレームの内部で保たれる三体すべての関係性に宿る。[第2節](#2-the-three-bodies-redefined)、[第3節](#3-the-directed-cycle-and-the-ratchet)、[第4節](#4-three-failure-modes-one-per-interface)、[第5節](#5-the-constellation-as-the-map)、[第6節](#6-expressiveness-efficacy-and-redundancy-as-measuring-tools)、[第7節](#7-hardware-as-an-agent-constrains-and-selects)、[第8節](#8-closing-all-three-gaps-completeness-as-a-moat)、[第9節](#9-conclusion)、および[第10節](#10-open-questions-and-falsifiers)にわたって展開される処方箋は、シリコンと数学の間の市場選択エッジを含め、このサイクルの3つのエッジすべてを閉じるものである。

![人間、ソフトウェア（符号化された理論としての言語）、およびハードウェア（制約し選択するファブリック）にわたる有向サイクルとしての計算の図。意図-言語ギャップ、言語-ファブリック・ギャップ、市場選択ギャップ、ならびに Language Constellation、Periodic Stack、および出自ラベル付きジュール・レシートによって駆動される中央の位置保持ラチェットを示す。](/figures/three-body-solution/directed-cycle-ratchet.svg)

*図1。有向サイクルおよび位置保持ラチェットとしての三体ソリューション。人間は意図と形式モデルを提案し、ソフトウェアは理論を構造化された言語射影として符号化し、ハードウェアは物理的に制約し商業的に選択して、生き残った実行と欠落セル拒否応答を返して理論を改訂させる。赤の破線枠は3つのインタフェース故障モードを示し、中央のフレームは計測器群を示す。*

<div id="2-the-three-bodies-redefined" class="anchor-alias" aria-hidden="true"></div>

## 2. 再定義された三体

組織的な障害分析から構築可能な計測器へと前進するため、我々は計算を担う具体的な成果物を軸として三体を再定義する。すなわち、**人間**、**ソフトウェア**（符号化された理論としての言語）、および**ハードウェア**（制約し選択する計算ファブリック）である。先行論文の役割ベースの三体（*理論家*、*製作者*、*利用者* [1]）への対応関係が示唆に富むのは、まさにそれが**一対一ではない**箇所においてである。

| 本処方箋で再定義された主体 | 中核成果物と主体性（エージェンシー） | 先行論文の*理論家 / 製作者 / 利用者* [1] との関係 | 対応が一対一にならない箇所 |
|---|---|---|---|
| **1. 人間（People）** | ドメインの意図、数学モデル、安全包絡、およびタスク目標を保持する人間およびエージェント主体 | *理論家*（モデルの考案）と*利用者*（タスクの起案および現場結果の観測）の双方にまたがる | 1人の人間や自律エージェントが数分のうちにモデルの仕様策定とその出力の消費を日常的に行き来する。形式的な符号化の前段階において、意図はここに宿る |
| **2. ソフトウェア（符号化された理論としての言語）** | 形式文法、型・エフェクト計算体系、正準中間形式、およびロワリング・コンパイラ | *理論家*の数学を、ソフトウェア*製作者*が構築・保守する実行可能な記法へと符号化する | プログラミング言語は純粋な人間の散文でも裸のシリコンでもない。高エントロピーな意図から決定的な状態遷移へと至る通信路 [12] として機能する「凍結された理論（Frozen Theory）」である |
| **3. ハードウェア（制約し選択するファブリック）** | トランジスタ、クロック、メモリ階層、専用データパス、およびベンダの製品ロードマップ | シリコン*製作者*によって構築され、*利用者*によって物理包絡の下で運用され、*理論家*の研究アジェンダを形作る [11] | 先行論文ではハードウェアを「明示化すべきインタフェースの集合」として簡潔に扱った。本稿ではハードウェアを完全な第3の主体として位置づけ、その熱力学的下限とベンダによる選別が他の二体を能動的にフィルタリングする |

[図1](#1-from-diagnosis-to-prescription)の各有向エッジは運用上のインタフェースである。

1. **意図 $\to$ 言語（`People` $\to$ `Software`）：** ドメイン要件、物理単位、および不変条件が、符号化可能な文法と意味核へと射影される。
2. **言語 $\to$ ファブリック（`Software` $\to$ `Hardware`）：** 構造化された項が、命令セット、メモリ順序付け、または再構成可能論理の契約を越えて物理スイッチ上へとロワリングされる。
3. **ファブリック $\to$ 理論（`Hardware` $\to$ `People`）：** シリコンが安価に実行するもの、および実装を拒否したり手の届かないコストを課したりするものが、経験的なコスト信号として人間および機械の理論家へと還流し、どのアルゴリズムが有望に見えるかを塗り替える [11]。

<div id="3-the-directed-cycle-and-the-ratchet" class="anchor-alias" aria-hidden="true"></div>

## 3. 有向サイクルとラチェット

サイクル第 $k$ パスにおける計算エコシステムの状態を $s_k = (\mathcal{A}_k, \mathcal{G}_k, \mathcal{C}_k)$ と表す。ここで $\mathcal{A}_k$ は3つのエッジにわたるインタフェース仮定の集合、$\mathcal{G}_k \subseteq \{1, \dots, 265\}$ は検証済みハードウェアまたは定数時間ルックアップ・ファブリックにおいて実現された既約計算プリミティブの部分集合、$\mathcal{C}_k$ は出自ラベル付きエネルギー・レシートを備えたコンテンツ・アドレス指定済みの検証済みソフトウェア分子カタログである。

パス $k \to k+1$ において、理論は候補となる抽象化を提案し、言語はそれを構造化された項へと符号化し、ハードウェアは複合的な生存フィルタ

$$\Phi_{\text{hw}} = \Phi_{\text{phys}} \cap \Phi_{\text{mkt}},$$

を適用する。ここで $\Phi_{\text{phys}}$ は物理的保存則、タイミング収束、およびランダウアーの消去限界（温度 $T$ において不可逆に消去される1ビットあたり $E_L = k_B T \ln 2$ [13, 14]）を強制し、一方で $\Phi_{\text{mkt}}$ はベンダがどのデータパスをテープアウトして出荷するかという商業的選択を反映する。計測器を備えないまま放置すれば、$\Phi_{\text{mkt}}$ は既存の主流ハードウェアがそのプリミティブをネイティブに支援していないというだけの理由で、数学的に妥当で低エネルギーな設計を暗黙のうちに切り捨ててしまう。

3つのインタフェースすべてに計測器が組み込まれるとき、各パスは [`/papers/communication-avalanche/`](/papers/communication-avalanche/) [15] で解析された非退行クォーラム・ラチェットと同様の**単調位置保持ラチェット** $\mathcal{R}(s_k) = s_{k+1}$ として機能する。

**定義1（ラチェットの1回転）。** 固定されたタスク・ベンチマーク $\mathcal{T}$ 上において、以下の3つの計測可能な条件が同時に満たされるとき、サイクル遷移 $s_k \to s_{k+1}$ はラチェットを1段階引き締める回転を構成する。

1. **未検証仮定の減少：** 未検証のインタフェース述語の比率 $u(s_k) = |\mathcal{A}_k^{\text{unexamined}}| / |\mathcal{A}_k|$ が減少し（$u(s_{k+1}) \le u(s_k)$）、かつ以前に検証された正準分子およびミュータント殺傷証明書が決して退行しない（$\mathcal{C}_k^{\text{verified}} \subseteq \mathcal{C}_{k+1}^{\text{verified}}$）。
2. **プリミティブ完全性の向上：** 基盤インベントリ全体で占有・検証されたプリミティブ・セルが減少しない（$|\mathcal{G}_{k+1}| \ge |\mathcal{G}_k|$）とともに、新たに閉じられたギャップ・セルが明示的に登録される。
3. **完了までのジュール数の低減：** 同一の正当性および同一のテレメトリ区分（同一レール上の `measured_j` は `measured_j` 同士でのみ比較し、`reported_j` は `reported_j` 同士でのみ比較する）の下で、タスク $t \in \mathcal{T}$ の完了エネルギーが $J_{k+1}(t) \le J_k(t)$ を満たし、少なくとも1つのタスクまたはインタフェースにおいて狭義の不等号が成立する。

**全域ステップ形式からのチューリング完全性への漸近。** ラチェットが*チューリング完全性に向かって*引き締まると述べるとき、繊細な理論的緊張が生じる。Reality Code Engine（[`/papers/rce/`](/papers/rce/) [16]）においては、正準 `Form` $P = (S, E, \delta, D, \lambda)$ は全域かつ停止する1ステップ遷移 $\delta : S \times E \to S$ を要求し、等価性や境界述語の決定可能性を保つため無ガードの発散を意図的にゼロに抑えている。本稿における「チューリング完全性に向かってラチェットを回す」とは、1ステップの内部に未検証の非停止性を再導入することなく、有界な物理エネルギー予算 $J_{\max} < \infty$ を持つあらゆる計算可能トレースを実現できるよう、**任意の有界ホライズン $B \in \mathbb{N}$ にわたる燃料インデックス付き（fuel-indexed）の全域・リプレイ検証済みステップ遷移およびハードウェア・プリミティブの族を単調に拡大し**（`C2` 明示的クロック／燃料変量）、表現力および物理基盤のギャップを閉じていくことを意味する。無限予算極限において燃料インデックス付き全域性と非有界チューリング普遍性がどのように結びつくかは、[第10節](#10-open-questions-and-falsifiers)において明示的な未解決問題として扱われる。

<div id="4-three-failure-modes-one-per-interface" class="anchor-alias" aria-hidden="true"></div>

## 4. 3つの故障モード：各インタフェースに1つずつ

結合された開放パラメータ（変化する環境、進化するワークロード、移行するハードウェア・ターゲット）と閉鎖パラメータ（凍結されたバイナリ契約、焼き付けられた単位規約、硬直的なシリコン・マスク）は、三体ループを脆くする。多様な環境と能力レベルにわたる運用上の広さとして定義される汎用人工知能（AGI）[17, 18] の追求は、三体すべてに同時に汎用性を要求するため、検証されていないあらゆる不整合との衝突を必然的にもたらす（[`/papers/three-body/`](/papers/three-body/)、命題4 [1]）。露呈した各不整合を機械評価可能な述語として書き下すことで、[図1](#1-from-diagnosis-to-prescription)の各エッジに対応する3つの明確な故障モードが分離される。

<div id="41-intent-language-gap-people--software" class="anchor-alias" aria-hidden="true"></div>

### 4.1 意図-言語ギャップ（人間 $\leftrightarrow$ ソフトウェア）

**意図-言語ギャップ**は、人間またはエージェント主体が物理領域や数学領域で意図したことと、選択されたプログラミング言語が明示的に表現し検証することとの間にある暗黙の仮定から成る。これは先行論文における「理論家から製作者へ」および「利用者から理論家へ」の失敗を統合したものであり、省略された物理単位（Mars Climate Orbiter における `lbf·s` 対 `N·s` [2]）、記述されない環境不変条件 [6]、および**ライブラリに隠蔽された意味論**を含む。`240` 個のプログラミング言語文法と `37` 言語の使用コーパスにわたる実証分析（[第5節](#5-the-constellation-as-the-map)）により、並行性と検証が構造的構文ノードに占める割合は `< 0.5%`（それぞれ `0.06%-0.10%` および `0.14%-0.50%`）にとどまることが明らかになった。主流の言語がそれらを型付けされていないライブラリ呼び出し（`spawn`、`lock`、`assert`）の内部に埋め込んでしまうためである。表層の構文解析器からは通常の関数呼び出しにしか見えないまま、並行性や安全性の責務が暗黙のうちに境界を通過してしまう。

<div id="42-language-fabric-gap-software--hardware" class="anchor-alias" aria-hidden="true"></div>

### 4.2 言語-ファブリック・ギャップ（ソフトウェア $\leftrightarrow$ ハードウェア）

**言語-ファブリック・ギャップ**は、言語の抽象的な実行契約と、ターゲット・コンパイラおよびシリコン・ファブリックが実際に遂行する動作との間にある暗黙の仮定から成る。これには、軌道包絡を越える無警告の整数オーバーフロー（Ariane 5 [3]）、命令セット契約の改訂やバイナリ変換レイヤの廃止（RISC-V 拡張プロファイル [19]；バイナリ変換ライフサイクル [1]）、スレッド・スケジュール間で非結合的となる浮動小数点リダクション、および**非準同型射影ドリフト**が含まれる。複数階層にわたる正準ソフトウェア分子を既存の表層コードへと射影し、構造を保存するポート・アンド・エフェクト表ではなくヒューリスティックなキーワード・マッチャで引き戻す（lift する）と、偽のケイパビリティ・ビットが出現し、宣言された不変条件が脱落する（準同型 Tree-sitter リフティング導入前の素朴な連結プローブでは、厳密なフットプリント往復一致は `0 / 24` であった）。このエッジを閉じるには、合成的なポート・アンド・エフェクト型検査と、*Arrival* [20] において検証済み Cranelift AArch64 パス `10,807` 本に対して実証されたような権威ある ISA ロワリング検証の双方が不可欠である。

<div id="43-market-selection-gap-hardware--mathematics" class="anchor-alias" aria-hidden="true"></div>

### 4.3 市場選択ギャップ（ハードウェア $\leftrightarrow$ 数学）

**市場選択ギャップ**は、ハードウェアから数学理論へと戻る帰還エッジ上に位置する、先行論文では名づけられていなかった第3の故障モードである。シリコン・ベンダは数学的プリミティブのテンソルを一様にサンプリングするわけではない。マスク予算、パッケージング、およびコンパイラ開発チームを、すでに大量の商業需要が見込める狭いスライスへと集中的に配分する。今日において、そのスライスとは自己回帰型ニューラル・ワークロード向けの密な低精度行列積（`GEMM`）である。

`265` 演算から成る Periodic Stack のうち残る `232` 個のプリミティブ・セル（可逆置換、厳密な Kulisch スーパーアキュムレータ、コンテンツ・アドレス指定 `LUT6` ルーティング・バンク、束／半順序集合の結び演算、有界ケイパビリティ・タグ、決定的データフロー・バリアなど）は、たとえその熱力学的下限がゼロ・ビット消去に漸近するものであっても、汎用商用シリコン上では未実装のまま放置されている。その結果、研究者は新しい理論を `GEMM` 最適化済み GPU 上でベンチマークし、ハードウェア加速のない構造的アルゴリズムの実時間速度が遅いことを観測して、確率的な密行列モデルの方が厳密な記号表現やルックアップ定式化よりも数学的に優れていると誤って結論づけてしまう [11]。市場における人気が、基礎的な計算最適性の仮面をかぶっているのである。

<div id="5-the-constellation-as-the-map" class="anchor-alias" aria-hidden="true"></div>

## 5. 地図としての Language Constellation

`人間の意図 → 符号化可能な言語 → 計算可能なファブリック` へと至る経路を描くには、逸話的な言語擁護論ではなく実証的な地図製作が必要である。[The Language Constellation](/constellation/) は、ヘキサゴナル・ポートと検証済みアダプタ [21] の背後に分離された5つの明示的コンポーネント、すなわち `12,117` 言語のカタログ、正規化された Tree-sitter およびコンパイラ・オラクル（`HLDS`）文法計測、分析レンズ、3軸意味多様体、ならびに決定的リプレイ・レシートを用いてその地図を提供する。

<div id="51-core-vocabulary-as-a-derivation-function-not-a-dogma" class="anchor-alias" aria-hidden="true"></div>

### 5.1 教義ではなく導出関数としてのコア語彙

我々の文法横断圧縮研究（当初は名前付き OpenIE エントリ `270` 件中 `263` 件を汎用プログラミング言語 `n = 240` とともにカバーする重複排除済み一意文法 `411` 個から出発し、その後に `ucb-arrive v1.9.0 @ ee516a5` が追記専用の `prev_cid` 到着台帳において欠落していた Constellation 名 `7` 件すべて（`Austral`、`Ezhil`、`Nadeshiko`、`Alusus`、`PARI/GP`、`FORM`、および `Cadabra`）を `270 / 270` へと閉じ、さらに `ucb-threebody v2.0.0 @ 26f9f2a` が [`/data/threebody-v2-0-conformance.json`](/data/threebody-v2-0-conformance.json) および [`/data/ucb-v2-0-manifest.json`](/data/ucb-v2-0-manifest.json) において `#![no_std]` 実測文法を**`24` 個の `#![no_std]` `#![forbid(unsafe_code)]` クレートにわたり `SemanticGenerator` 残差 `0` 件の `350` 文法**へと拡大）における中心的な方法論的知見は、**全カバー表層語彙は発散し続ける一方、頻度閾値コアは飽和する**という事実である。

$$N_{\text{core}}(\theta, \gamma, \mathcal{S}) = \bigl|\{\, c \;:\; \text{df}_{\mathcal{S}}(c) \ge \theta \,\}\bigr|, \qquad N_{\text{cover}}(t, \gamma, n) \approx K_\gamma \cdot n^\beta \quad (\beta \approx 0.79\text{--}0.87).$$

ここで $\mathcal{S}$ は文法標本、$\gamma \in \{\text{G0}, \text{G1}, \text{GF}, \text{G2}, \text{G3}\}$ は正規化粒度、$\text{df}_{\mathcal{S}}(c)$ は文書頻度（構文構成素 $c$ を宣言する文法の割合）である。

| 粒度 $\gamma$ | 完全和集合 $V$（`n = 240` PL） | 劣線形指数 $\beta$ | $\text{df} \ge 50\%$ | $\text{df} \ge 25\%$（`20` 回抽出安定性） | $\text{df} \ge 10\%$ | `95%` 平均カバー数 | 二部 MDL エルボー点 |
|---|---|---|---|---|---|---|---|
| `G0` 生ノード型 | `14,815` | `0.81` | `3` | `23` | `102` | `10,534` | `1,599` |
| `G1` 正規化構成素名 | `11,506` | `0.79` | `18` | `45 ± 1` | `123` | `7,692` | `939` |
| `GF` フィールド役割シグネチャ | `5,262` | `0.80` | `19` | `44 ± 1` | `70` | `3,433` | `432` |
| `G2` 概念 + 開放残余 | `3,731` | `0.80` | `24` | `36 ± 0` | `48` | `2,048` | `282` |
| `G3` 意味階層 | `9` | `0.00` | `7` | `9` | `9` | `9` | `9` |

生または正規化済みの表層構文構成素の `65%` から `78%` は、ただ1つの文法にしか出現しない。バケット統合なしの `100%` 表層カバー率を要求すれば、新たな文法が到着するたびに $n^\beta$ で増大し続ける移動標的を生むのに対し、$N_{\text{core}}(\theta, \gamma, \mathcal{S})$ は $n \approx 25$ 付近で平坦化する。この導出関数の下では、**`131` は公理ではない**。それは `G1` 宣言構成素名において $\theta \approx 8.8\%$（`240` 文法中 `21` 文法）で $N_{\text{core}}$ を経験的に評価した値であり、同時に *Rosetta Code*（`RosettaCodeData @ 1d475861` [22]）および固定された公開オープンソース・リポジトリ `60` 件にわたって解析された `37` 言語における `99%` プール概念使用カバー数（`G2` において $N_{99} = 120\text{--}137$）とも一致する。なお、中央値的な単一言語は全 AST ノードの `90%` をわずか `25-26` 個の構文構成素（プールされた概念では `28-29` 個）に費やしており、宣言ベースの上位 `131` 個と使用頻度ベースの上位 `131` 個が共有する名前は `63-66` 個にとどまる。[研究 #35（`/papers/ideal-language-derivation/`）](/papers/ideal-language-derivation/)は、中間的な表層マッピング表として厳格に保持される `census v1` の `131` 個の表層名と、`64` 個の `N64` `BondWord(u32)` コンパイラ・ジェネレータ、およびフロア指標付きの導出コア **`candidate L*_φ`**（`個数は未確定`）とを明確に分離することで、この階層化を明示している。

<div id="52-the-64-atom-nucleus-port-and-effect-bonding-and-honest-residuals" class="anchor-alias" aria-hidden="true"></div>

### 5.2 64アトム核、ポート・アンド・エフェクト結合、および誠実な残余

表層構文の下には **普遍コーディング基底（`UCB v2.0.0 @ 26f9f2a` / `N64`）**（[`/papers/universal-coding-basis/`](/papers/universal-coding-basis/) [23]）が位置する。これは計算機科学の `8` 階層（`Value`、`Control`、`State`、`Relational`、`Concurrency`、`Capability`、`Interface`、`Verification`）にわたって編成された `64` 個の直交意味ジェネレータであり、**`24` 個の `#![no_std]` `#![forbid(unsafe_code)]` クレート**（`ucb-dreaming v1.7.0 @ d1e96a2`、`v1.8.0 @ 37af56b`、`ucb-arrive v1.9.0 @ ee516a5`、および `ucb-threebody v2.0.0 @ 26f9f2a`）および**実測 `350` 文法**にわたり、`24` 個の正準ソフトウェア分子によって余すところなく張られる（死蔵アトム `0` 個）。`131` 構文構成素から成る表層コア（`census v1`）も、`64` アトムから成る意味核も、本稿では決して不可侵の定数としてではなく、厳密に**検証中の作業仮説**（`TBS-F4`）として提示される。

2つの構造的安全装置がこの地図の誠実さを担保している。

1. **意味論的オントロジー相対性への応答（Turner & Eden）。** Turner と Eden [24, 25] は、集合論的な表示的意味論を採るか構成的型理論の意味論を採るかによって、プログラミング言語のオントロジーが移動することを示した。`N64` 核は、小ステップ状態遷移 [26] と4種の合成結合（逐次 `;`、Bernstein 非交差並列 $\otimes$ [27]、単一所有者融合担体 $\&$、および検証証人 $\langle g \rangle$）の上で、各アトム $a \in \{0, \dots, 63\}$ を具体的な `32` ビット操作的**インタフェース語** $\iota(a) = \langle \sigma, \text{in}, \text{out}, \text{rd}, \text{wr}, \text{ext}\rangle$（`11` ソート `Unit..Any` 上で全 `64` 語を `256 B` に格納する `BondWord(u32)`）によって型付けし、組合せ爆発を伴わず $O(|\text{term}|)$ のマスク演算で判定することでこの曖昧性を解消する。この体系は `4` 個のゼロ公理 Lean `4.36.0` モジュール（`Bond`、`BondCert`、`Arrive`、`Necessity`）、`BOND-F3` 結合ミュータント殺傷 `144 / 144`（`100.0% >= 95%`、Clopper-Pearson `0.0206`）、および `6` 言語にわたる `Landed(m, L)` 往復受入レシート `144 / 144`（`BOND-F5`、[`/data/bonding-arrive-v1-9-conformance.json`](/data/bonding-arrive-v1-9-conformance.json)）によって裏付けられている。
2. **入場障壁のない計測。** Constellation は**計測するだけであり、新たに到着する言語を決して拒絶も検閲もしない**。追記専用の到着パイプライン（`ucb-arrive v1.9.0 @ ee516a5`）において、可逆な「構文構成素から項へ」の変換表で対応づけられない文法ノード型は、同語反復的な `100%` カバー率を捏造する「その他一括」バケットへ暗黙に押し込められるのではなく、**明示的に公開される残余集合（residual set）**へと記録される。完全性とは、本質的なものが何ひとつ暗黙のうちに捨てられなかったことを意味する。

<div id="6-expressiveness-efficacy-and-redundancy-as-measuring-tools" class="anchor-alias" aria-hidden="true"></div>

## 6. 計測ツールとしての表現力、効力、および冗長性

言語間の比較を部族的な論争や排他的な入場ゲートとして扱う代わりに、三体ソリューションは言語 $L$、タスク $t$、および計算ファブリック $f$ 上に3つの定量的座標を定義する。

<div id="61-expressiveness-elf-capped-by-shipped-silicon" class="anchor-alias" aria-hidden="true"></div>

### 6.1 表現力 $E(L, f)$：出荷済みシリコンによる上限

言語単体のレベルでは、階層均衡表現力 $E(L) \in [0, 1]$ は、非語彙的な7つの意味階層（`control`、`state`、`data`、`concurrency`、`capability`、`interface`、`verification`）にわたり、宣言された概念（$D_L$）および実際に使用されている概念（$U_L$、ノード比率 $\ge 10^{-4}$）の平均カバー率を測る。

$$E(L) = \frac{1}{7} \sum_{s=1}^{7} \frac{|(D_L \cup U_L) \cap K_s|}{|K_s|}.$$

決定的に重要なのは、**システムとして実現される表現力**が言語とファブリックの結合関数となる点である。

$$E(L, f) = \frac{1}{7} \sum_{s=1}^{7} \frac{|(D_L \cup U_L) \cap \text{Native}(f) \cap K_s|}{|K_s|},$$

ここで $\text{Native}(f)$ は、ソフトウェア・エミュレーション・トラップを介さずファブリック $f$ が直接サポートするプリミティブの部分集合である。ベンダによる市場選択（[第4.3節](#43-market-selection-gap-hardware--mathematics)）は $\text{Native}(f)$ を縮小させる。たとえある言語が厳密な区間アキュムレータ、ケイパビリティ・タグ付きポインタ、あるいは細粒度の決定的バリアを美しく表現できたとしても、実現される表現力 $E(L, f)$ は物理学が許容する範囲だけでなく、シリコン・ベンダが実際に出荷したハードウェアによって頭打ちとなる。

<div id="62-efficacy-flf-landauer-multiples-per-unit-of-meaning" class="anchor-alias" aria-hidden="true"></div>

### 6.2 効力 $F(L, f)$：意味単位あたりのランダウアー倍数

先行論文 [1] の命題5（*正当性は前提条件であり、合格した候補の順序はジュールが決める*）を言語へと拡張するには、CMOS リソグラフィが微細化するたびに陳腐化しない分母が必要である。Landauer [13] および Bérut らによる実験的検証 [14]（ならびに近年の非平衡フィードバック熱浴 [28] やシリコン DRAM 消去限界の実測 [29]）に従い、我々は熱浴温度 $T$ における無次元の**ランダウアー倍数（Landauer multiples）**によってエネルギーを表現する。

$$\Lambda(L, t, f) = \frac{E_{\text{meas}}(L, t, f)}{k_B T \ln 2}, \qquad E_L(300\text{ K}) = 2.870979 \times 10^{-21}\text{ J/bit},$$

これをタスク仕様 $t$ の代替不可能な**意味単位** $M(t)$（正準構文構成素数または要求出力情報量 $I(t)$）あたりで正規化する。$\Lambda(L, t, f) = N_{\text{ops}}(L, t) \cdot \sigma_f$ と分解することで、言語・ツールチェーン側の仕事量 $N_{\text{ops}}$ と物理基盤係数 $\sigma_f = J_{\text{op}}(f) / E_L$ とが切り分けられる。共通基盤 $f$ 上の C ベースラインに対する相対効力は $F(L, f) = 1 / \rho(L, f)$（ただし $\rho(L, f) = \Lambda(L, f) / \Lambda(\text{C}, f)$）で与えられる。

Pereira ら [30] による `40` 言語の Computer Language Benchmarks Game（`CLBG`）コホート（`Haswell i5-4460` `RAPL` CPU + DRAM）に対して明示的な編集レンズ $E(L) \ge 0.50 \land \rho(L, f) \le 4.0$（$F \ge 0.25$）を適用すると、明確な分離と同時に、透明性をもって記述すべき集計方法への感度が浮かび上がる。

- **スイート総計テーブル（`Pereira 2021` 表4の算術エネルギー総和、`selected21`）：** **`21` 言語**を選出する。内訳は直接実測された `14` 言語（1タスクあたり $2.02 \times 10^{22}$ $E_L$ で $\rho = 1.00$ の `C`、`Rust` $1.03$、`C++` $1.34$、`Ada` $1.70$、`Java` $1.98$、`Pascal` $2.14$、`Common Lisp` $2.27$、`OCaml` $2.40$、`Fortran` $2.52$、`Swift` $2.79$、`Haskell` $3.10$、`C#` $3.14$、`Go` $3.23$、`Dart` $3.83$）に加え、`needs_measurement` フラグ付きの暫定採用 `7` 言語（`D`、`Nim`、`Scala`、`Kotlin`、`Zig`、`Clojure`、`Julia`）である。一方、`F#`（$4.13$）、`JavaScript`（$4.45$）、`Racket`（$7.91$）、`TypeScript`（$21.50$）、`PHP`（$29.30$）、`Erlang`（$42.23$）、`Ruby`（$69.91$）、`Python`（$75.88$）、および `Perl`（$79.58$）は閾値外へと退けられる。
- **生ログ幾何平均に対する感度（`ucb-threebody` の `selected23`、[`/data/landauer-v3-40.jsonl`](/data/landauer-v3-40.jsonl)）[31]：** 生の `greensoftwarelab/Energy-Languages @ 1356528` タスク別 `RAPL` ログ（`6-10` タスク、単一の重いベンチマークが支配しないようカウンタ・ラップを除外）上で Fleming-Wallace 幾何平均を再計算すると、**`23` 言語**（`selected23`）が選出される。`F#`（$4.13 \to 2.67$）、`JavaScript`（$4.45 \to 3.26$）、および `TypeScript`（`6` タスクにわたり $21.50 \to 3.74$）が $\rho = 4.0$ 未満へと入る一方、`Dart` は $4.48$ へと移動し、`Haskell`、`JavaScript`、`TypeScript`、および `Dart` が1タスク抜き交差検証（leave-one-task-out）の境界線上に位置する。
- **ランタイムおよびツールチェーンに関する留意事項：** van Kempen ら [32] が統制された再解析で示した通り、言語間のエネルギー差は孤立した構文ラベルそのものよりも、ランタイム、メモリ・トラフィック、および実装上の選択を強く反映する。したがって、近縁言語からの補完推定値を直接の `RAPL` 計測や DC シャント実測と混同してはならない。

<div id="63-redundancy-rl-shannon-and-kolmogorov-proxies" class="anchor-alias" aria-hidden="true"></div>

### 6.3 冗長性 $R(L)$：シャノンおよびコルモゴロフ代理指標

第3の座標は、意味的な識別力を増やすことなく糖衣構文（syntactic sugar）[33, 34] のみを付け加える表層の多様性を測る。

1. **実測シャノン構造的冗長性 [12]：** Constellation の実測文法において、占有構文構成素数を $C(L)$、構文構成素使用エントロピーを $H(L) = -\sum_c p_c \log_2 p_c$ とするとき、表層冗長性は $R_{\text{Shannon}}(L) = 1 - H(L) / \log_2 C(L)$ で与えられる。
2. **提案するコルモゴロフ型アルゴリズム的冗長性：** AST ノードラベル上のシャノン・エントロピーでは、10通りの異なるループ・キーワードが同一の状態機械へコンパイルされるかどうかを判別できないため、アルゴリズム的な対指標 $R_K(L; P) = 1 - K(\text{Form}(P)) / |P_L|$ を提案し、あらかじめ次の**計算可能な代理指標**によって操作化する。

$$\widehat{R}_K(L; P) = 1 - \frac{\bigl|\text{zstd}\bigl(\text{canon\_dag}(\text{lift}_L(P))\bigr)\bigr|}{\bigl|\text{zstd}(\text{norm\_ast}_L(P))\bigr|},$$

これは揃えた Rosetta タスク・コーパス上で、圧縮された正準 `BondWord` DAG のバイト数と圧縮された正規化表層 AST のバイト数とを比較するものである（`TBS-F3`）。$E$、$F$、$R$ の3座標はいずれもトレードオフを明確に可視化するための計測器であり、人間の境界において高冗長あるいは動的型付けの記法を用いること自体を禁じる壁ではない（その射影が検証済みの核へとクリーンに着地する限りにおいて）。

<div id="7-hardware-as-an-agent-constrains-and-selects" class="anchor-alias" aria-hidden="true"></div>

## 7. 主体としてのハードウェア：制約し選択する

ハードウェアは中立的な砂でもなければ、単なる実装詳細でもない。あらゆる商用チップ・ファミリは、どの演算が専用配線に値し、どの演算が汎用コア上で命令フェッチ、レジスタファイル、および DRAM トラフィックの `100×-10,000×` もの税金を引き受けなければならないかについての明確なテーゼを体現している。深層学習の `GEMM` がベンチャー資金やハイパースケーラの設備投資を支配するとき、シリコン・ロードマップは密な低精度積和アレイをひたすら深化させる一方で、計算基底の残りの部分を飢餓状態に置く。

<div id="71-verified-historical-precedent-dedicated-fft-silicon" class="anchor-alias" aria-hidden="true"></div>

### 7.1 検証済みの歴史的先例：専用 FFT シリコン

基礎的な数学変換が汎用ソフトウェアのループから専用アーキテクチャへと移行したとき何が起きるかを、計算機史はすでに記録している。検証済みの一次資料のタイミング値に厳密に基づけば、以下の通りである。

| プラットフォームおよび実行形態 | 32点複素 `FFT` | 64点複素 `FFT` | 128点複素 `FFT` | 256点複素 `FFT` | 256点における対 `8088` / `68010` 高速化倍率 | 一次出典 |
|---|---|---|---|---|---|---|
| **Intel `8088` @ `4.77 MHz`**（コンパイル済み C、汎用マイクロプロセッサ） | - | - | `190 ms` | **`440 ms`** | `1.0×` / `0.25×` | Angus & Whitaker `1987`, p. `1145` [35] |
| **Motorola `68010` @ `10 MHz`**（コンパイル済み C、汎用マイクロプロセッサ） | - | - | `50 ms` | **`110 ms`** | `4.0×` / `1.0×` | Angus & Whitaker `1987`, p. `1145` [35] |
| **TI `TMS32010` @ `20 MHz`**（シングルチップ `DSP`、ハンドコード・アセンブリ） | **`272 µs`**（*EDN* `1982` [36]） | **`555 µs`** | `7 ms` | **`16 ms`** | **`27.5×`** / **`6.9×`** | TI `SPRU011` `1986`, 表 `2-3` [37]; [35] |
| **TI `TMS320C25`**（`CMOS` シングルチップ `DSP`、基数2ループ / 基数4） | - | **`217 µs`** | - | **`3.44 ms`**（基数4で `1.5 ms`） | **`127.9×`** / **`32.0×`**（基数4で `293×`） | TI `SPRU011` `1986`, 表 `2-3`, p. `2-13` [37] |

中規模の複素フーリエ変換を初期の `TMS320` デジタル信号プロセッサへと移したことで、`256` 点フレームの実行レイテンシは汎用マイクロプロセッサ上の数百ミリ秒から1桁ミリ秒へと劇的に短縮され（`440 ms` および `110 ms` から `16 ms` および `3.44 ms` へ、すなわち **`27.5×` から `127.9×` の短縮**）、`32` 点および `64` 点フレームでは**数百マイクロ秒**（`272 µs` [36]；`555 µs` および `217 µs` [37]）へと突入し、下流におけるリアルタイム音声符号化、ソナー、モデム、および医用画像処理を一挙に解き放った。

**方法論上の注記：** Angus と Whitaker [35] における `8088` および `68010` のタイミングは `1987` 年当時のコンパイル済み C プログラムを計測したものであるのに対し、`SPRU011` [37] および Cushman [36] における `TMS320` のタイミングは手書きアセンブリ・ルーチンに対するメーカ公表ベンチマークである。したがって各比率は孤立した裸のトランジスタ物理ではなく、**プラットフォームとその慣用的ツールチェーンの組み合わせ**を比較している。その留保を率直に明記した上でも、構造的な教訓は揺るがない。すなわち、既約プリミティブに対するネイティブ・データパスの実装は、下流でどのアプリケーションが物理的に実現可能となるかそのものを変容させるのである。

![8088、68010、TMS32010、および TMS320C25 にわたる検証済みの歴史的256点複素 FFT タイミング（左）と、34ファミリ265個の既約プリミティブから成る Periodic Stack インベントリ（出荷済みシリコンを持つ33セル対未実装ハードウェア・ギャップ232セル、右）を比較する2パネル図。](/figures/three-body-solution/market-selection-stack-gaps.svg)

*図2。左：アルゴリズムが専用データパス・シリコンを獲得した際に生じる `27.5×-127.9×` のプラットフォーム＋コード・レイテンシ短縮を示す検証済み一次 `FFT` タイミング（[35, 36, 37]）。右：市場選択ギャップを可視化する正準 Periodic Stack インベントリ（`34` 代数ファミリにわたる `265` プリミティブ：占有済みシリコン `33` セル対未実装ギャップ `232` セル）。*

<div id="72-the-periodic-stack-and-provenance-labeled-energy-observability" class="anchor-alias" aria-hidden="true"></div>

### 7.2 Periodic Stack と出自ラベル付きエネルギー可観測性

今日の `GEMM` 偏重市場が何を置き去りにしているかを可視化するため、[The Periodic Stack](https://compute.openie.dev/stack)（正準リファレンス `2026-04-08`）は計算演算を6つの代数的・熱力学的座標に沿って分類している。

- **`34` の代数ファミリ**に編成された **`265` 個の既約プリミティブ**；
- **出荷済み専用シリコンを持つ `33` セル（`12.5%`）**：密線形代数、標準整数／IEEE 浮動小数点演算、暗号学的ハッシュ、およびパケット・フレーミングの周辺に極度に集中している；
- **明示的なハードウェア・ギャップである `232` セル（`87.5%`）**：座標空間上で占有済みセルのすぐ隣に未実装セルが位置する箇所では、メンデレーエフ流の空セル予測を支える。

あらゆる基盤比較の土台には**厳格なエネルギー出自管理**が据えられている。エコシステム内のすべての数値は、互換性のない4つのタグのいずれかを必ず伴う。すなわち、`measured_j`（`TI INA3221`、`TI INA238`、`TI INA260` などの外部物理 DC レールシャント実測であり、異なるシャント IC 間で合算することは決してない）、`reported_j`（オンチップの `RAPL` または `IOReport` カウンタ）、`est_j`（解析的なゲート／容量モデルまたはモンテカルロ・モデル）、あるいは `unmetered`（形式証明および構文カウント）である。例えば、近年の `2026` 年超伝導渦メモリ研究 [38] は連続駆動散逸を $k_B T \ln 2$ 未満で実測しつつ、ビット消去仕事については数値シミュレーションから導出している（`150 kHz` においてランダウアー下限の約 `~5×`）。我々の台帳では、これは厳格に*モデル推定値*（`est_j`）として記録され、決して `measured_j` としては扱われない。反復出現する構文構成素が検証済みの正準テーブルまたは回路形式を許容するあらゆる場面において、決定的ルックアップ（[`/papers/rce-form-jepa/`](/papers/rce-form-jepa/) [39] における正味動的 `TI INA3221` `measured_j` で `9.17 nJ`；[`/papers/formulaic-mastery-dreaming/`](/papers/formulaic-mastery-dreaming/) [40] における `VIN` `TI INA238` `measured_j` で `28.98 nJ`）は確率的トークン生成を7桁以上圧倒し、生成的推論を未知の新規残余タスクのみへと厳格に限定する。

<div id="8-closing-all-three-gaps-completeness-as-a-moat" class="anchor-alias" aria-hidden="true"></div>

## 8. 3つのギャップすべてを閉じる：競争上の堀としての完全性

本処方箋は2つの工学原則によって統治される。すなわち、**列挙よりも数式（formula over enumeration）**（正準不変条件を一度だけ発見・検証し、呼び出しのたびにトークンを再サンプリングするのではなく $O(1)$ で実行またはルックアップすること [40, 41]）と、**ミニマリズム**（暗黙の意味損失なしに対象ドメインを張る型付き合成が可能な最小の直交基底を維持すること [23]）である。

[図1](#1-from-diagnosis-to-prescription)の3つのエッジすべてを閉じるため、各故障モードには具体的な機械検査が対として割り当てられる。

1. **意図 $\leftrightarrow$ 言語を閉じる：** コンテキスト分離された `EARS` 仕様（`Spec` $\perp$ `Impl`）に、`7` 基本 `SI` 次元およびスケール包絡コスパン検査（リンク時に単位不整合を捕捉する `ucb-cospan`）と `512 / 512` 意味的 AST ミュータント殺傷クルーシブルを組み合わせ、さらに未対応のあらゆる構文構成素を `ucb-arrive` によって明示的な残余台帳へと記録する。
2. **言語 $\leftrightarrow$ ファブリックを閉じる：** 合成的な `BondWord(u32)` ポート・アンド・エフェクト検査（`I1` フットプリント準同型、`I2` 階層局所書込み、`I3` ガード支配下の完全仲介、`I4` 証人型付け、`I5` `BLAKE3` 正準形式一意性）に、階層厳密な往復リフティング $\pi_\sigma(\text{lift}_L(\text{project}_L(m))) = \pi_\sigma(\text{fp}(m))$、`CID` 一致、言語 $L$ 内での結合ミュータント殺傷、`10` 回改名アルファ不変性、および `M6` エネルギー出自タグを要求する5部構成の射影レシート `Landed(m, L)` を組み合わせる。
3. **ハードウェア $\leftrightarrow$ 数学を閉じる（競争上の堀としての完全性）：** Periodic Stack は市場選択ギャップを白日の下にさらす。すなわち、**商業的な人気は基底の完全性ではない**。ここに本稿の中心的な戦略的主張であり検証可能な予測を述べる。*FPGA オーバーレイ（`VAULT16` `LUT6` バンク [41]）、オープンファウンドリ ASIC マクロ（レイアウト後 `SkyWater 130 nm` まで `14` ターゲットにわたる `Liquid Silicon` [42]）、および決定的スケジューリング・ファブリックにわたり、欠落しているプリミティブ・セルを検証可能かつ低エネルギーな計算可能ハードウェアとして実装した者が、完了までのジュール数と下流レイテンシにおいて汎用計算を制する*。計算ファブリックは、すでに売れている単一カーネル上のピーク `TOPS` ではなく、閉じた Periodic Stack ギャップ・セルの数と検証済みの完了ジュール数によって順位づけられるべきである。

<div id="81-one-worked-turn-of-the-ratchet-on-existing-receipts" class="anchor-alias" aria-hidden="true"></div>

### 8.1 既存レシートを用いたラチェット1回転の実証トレース

将来の架空の数値を捏造することなく定義1を実証するため、[`/papers/rce-form-jepa/`](/papers/rce-form-jepa/) [39]、[`/papers/residual-fabric-utilization/`](/papers/residual-fabric-utilization/) [43]、および [`/papers/lut-adapt/`](/papers/lut-adapt/) [41] にわたる監査済み既存成果物を用いて、完了したラチェット1回転を具体的に辿る。

- **パス入口（$s_k$）：** 未知の残余タスクとして入力仕様が到着する（NVIDIA Jetson AGX Thor の `TI INA3221` 物理 DC レールシャント上でのコールド `RepoFormJepa` 合成：**正味動的 `measured_j` が `0.357 J`**、総計 `3.619 J`；あるいは `R5` 上の `167.77M` 要素・`8` スレッド・データフロー・スケジュールにおいて、`LLM` ベースライン・スケジュールは `5.705×` 高い `TI INA238` `measured_j` を消費し、より高スコアの候補スケジュール4件には共有メモリ競合やバンク競合のハザードが潜んでいる [43]）。
- **3インタフェース検査：** （i）*意図-言語：* 候補プログラムは識別子を持たない De Bruijn `Form` へと剥ぎ取られ（Rust、Python、C にわたりアルファ改名ドリフト `0.0`）、`EARS` 入出力プローブに対して検査される；（ii）*言語-ファブリック：* `ucb-fabric` の R1-R5 静的解析器が、危険をはらむ高スコア・スケジュール `4 / 4` 件すべてを実行前に拒否する [43]；（iii）*ハードウェア-数学：* 生き残った検証済み成果物は `BLAKE3` によってコンテンツ・アドレス指定され、自己回帰トークン空間に留め置かれることなく定数時間の `G0` / `VAULT16` `LUT6` `SRAM` スロットへとロワリングされる [39, 41]。
- **パス出口（$s_{k+1}$）：** 承認経路上の未検証インタフェース・ハザードは `0` へと低下し（競合・衝突候補 `4 / 4` 件を拒否）、Periodic Stack のルックアップ／ルーティング・セルが直接駆動され（`VAULT16` `64.00 KB` `Beneš-LUT6` `SRAM` ボールトが結晶化済み摂動 `1,464 / 1,464` 件をリプレイ [41]）、同一の Jetson AGX Thor `TI INA3221` レールにおける反復実行エネルギーは**正味動的 `measured_j` で `0.357 J` から `9.17 nJ` へと低下**する（総計 `0.164 µJ`、同一計測器上で **`38.9M×` の動的 `measured_j` 低減**を達成しつつ、`TI INA3221`、`TI INA238` の `12.226 J` スケジュール `measured_j`、ホスト `RAPL` `reported_j`、および解析的 `est_j` の非混合原則を厳格に維持）。以降のすべての呼び出し元は、この検証済みレシートを $O(1)$ で継承する。6つの反証器すべて（`TBS-F1..TBS-F6`）、Felleisen [34] のマクロ表現力カーネル階層化、および `selected21`/`selected23` Landauer `v3` テーブルは `ucb-threebody`（`UCB v2.0.0 @ 26f9f2a`、[`/data/threebody-v2-0-conformance.json`](/data/threebody-v2-0-conformance.json)、[ガイド付きラボ #23](/tutorials/?lab=lab-23-ucb-v2-0-threebody-arrive-lstar)、[再現キット #25](/replication/#ucb-v2-0-threebody-arrive-lstar)）において決定的に実行され、`Commons Scholar v93`（`v0.67.0 @ 3ac6b9b`、`78` 個の Model Context Protocol（`MCP`）ツール、[`https://scholar.askdavidc.ai/threebody`](https://scholar.askdavidc.ai/threebody)）、`JouleDB v0.40.0`（`@ 0ecbd2c`、`132` 個の `MCP` ツール、`67` 形式 `CAS`、簡潔範囲フィルタ（`SURF` / `SuRF`）、`FastLanes-1024`、`3` テーブル `CDC` `DBSP`、`298.9 ms` の `TPC`-H `SF = 1.0` および `1.34×` の `SF = 10.0`、`20.9k TPS` における `8 / 8` `PG18` `OLTP`）、`MathGround v82.0.0`（`@ 741afa4`、`HMI` `10.6`、`512` 個の `MCP` ツール、`1,032` ピラー、`356` ウェーブ、`81` ゲート、`570` 個の6カーネル Lean `4.36.0` 証明）、および `Wateringhole v0.91.0`（`@ 320bea83`、`221` ツール、`204` 個の `MCP` ツール、`102` アプリ）にわたってライブ公開されている。

<div id="9-conclusion" class="anchor-alias" aria-hidden="true"></div>

## 9. 結論

計算における三体、すなわち人間、符号化された理論としてのソフトウェア、および制約し選択する主体としてのハードウェアが安定な配置を保つのは、それらの間のすべてのインタフェースが明示化され、機械によって検証され、出自ラベル付きのジュール単位で価格付けされたときのみである。その要件はシリコンと数学の間の**市場選択ギャップ**にもそのまま当てはまる。そこでは単一の人気カーネルへのベンダの集中が `265` 個の計算プリミティブのうち `232` 個を未実装のまま取り残し、理論が次に何を試みるかを静かに歪めている。既存の `GEMM` スライスをただ掘り下げるのではなく、これらのギャップを閉じることこそが、効率的な汎用知能に向けた物理的強制関数（forcing function）である。[The Language Constellation](/constellation/) と [The Periodic Stack](https://compute.openie.dev/stack) は、サイクルのどれだけが閉じられ、どれだけがこれから構築すべきものとして開かれているかを、一巡ごとに可視化するオープンな計測器を提供する。

<div id="10-open-questions-and-falsifiers" class="anchor-alias" aria-hidden="true"></div>

## 10. 未解決の問いと反証器

6つの反証器はすべて、それらを検証するための実験実行に先立って固定されている。

| ID | 事前登録された観測事象 | 成立した場合に棄却される主張 |
|---|---|---|
| **TBS-F1** | 固定された多体ワークロード上の連続するパスにわたり、出自を揃えた完了ジュール数 $J_k$ も未検証インタフェース仮定比率 $u(s_k)$ も減少しない | [第3節](#3-the-directed-cycle-and-the-ratchet)におけるラチェット引き締めモデル |
| **TBS-F2** | 言語とファブリックの結合表現力 $E(L, f)$ が、下流の欠陥率およびエネルギー結果に関して自明なベースライン（生の構文構成素数 $C(L)$ のみ）と同等以下にしか言語を順序づけられない | 診断機器としての[第6.1節](#61-expressiveness-elf-capped-by-shipped-silicon)の表現力指標 |
| **TBS-F3** | シャノン冗長性 $R_{\text{Shannon}}(L)$ も圧縮正準 DAG 代理指標 $\widehat{R}_K(L; P)$ も、生の表層対構成素比 $N/C$ を超えて言語を識別できない | [第6.3節](#63-redundancy-rl-shannon-and-kolmogorov-proxies)における冗長性座標およびコルモゴロフ代理指標 |
| **TBS-F4** | 実測された本番プログラムが必要とする意味プリミティブが、暗黙の意味損失なしには `131` 構文構成素の表層コア上で表現できない、あるいは `64` アトム `BondWord` 核上で型付けできない（`BOND-F1` / `BOND-F5`） | [第5節](#5-the-constellation-as-the-map)で述べた現在の `131` 構文構成素 / `64` アトム基底仮説（計測フレームワーク自体の放棄ではなく、基底の改訂を要求する） |
| **TBS-F5** | 各主体が内部的に一貫しているにもかかわらず、多体計算ループの実証的障害監査において、3つのインタフェース（`intent-language`、`language-fabric`、`market-selection`）のいずれにも帰属させられないシステム障害が発見される | [第2節](#2-the-three-bodies-redefined)および[第4節](#4-three-failure-modes-one-per-interface)における三体インタフェース説明体系 |
| **TBS-F6** | 同一のシリコン面積および電力予算の下で、Periodic Stack の `232` 個のギャップ・セルのより大きな割合を実装した計算ファブリックが、密行列積のみを深化させたファブリックに対して完了ジュール数（`measured_j`）または下流アプリケーション・レイテンシで計測可能な優位性を示さない | [第7節](#7-hardware-as-an-agent-constrains-and-selects)および[第8節](#8-closing-all-three-gaps-completeness-as-a-moat)における「競争上の堀としての完全性」の主張と処方箋 |

これらの反証器とともに、継続的な探究課題として4つの基礎的な未解決問題が並走する。

1. **全域ステップ形式とフロア指標付き完全性の関係（[研究 #35](/papers/ideal-language-derivation/) にて対応）。** 正準 `RCE` `Form` はすべての遷移に停止性を課し、非有界な内部テープの能力を付加しない一方、古典的な議論はしばしば表現力を `1936` 年のチューリング完全性（$\varphi_1$）と混同する。完全性をその計算フロア $\varphi$ によって明示的にインデックス付けすることで、この緊張は解消される。すなわち、全域 `RCE` 検証リング（`G0..G4`）および `Linux eBPF` は有界時間の決定可能な部分フロアに属し、開放イベントループは有限状態＋相互作用フロア（$\varphi_3$：時間については非有界だが内部状態は有限）に属し、市場選択は外部から働く非悪意の採用境界条件として `candidate L*_φ` を基準に補正される。
2. **ソフトウェア主体の粒度。** `ソフトウェア = 符号化された理論としての言語` は単一のクリーンな主体として扱えるのか、それとも実証的な故障モードの分析によって、*宣言的な言語仕様*と*最適化ロワリング・コンパイラ*とを切り分けた四体系への分割がいずれ要請されるのか。
3. **補完推定なしに直接計算可能な $E(L, f)$ および $F(L, f)$。** ライブラリ内部に隠蔽された並行性・検証（構文ノードの `< 0.5%`）およびベンチマーク間のツールチェーン分散 [32] を踏まえたとき、補完推定行を一切含めずに全 `240` プログラミング言語にわたって $E(L, f)$ とランダウアー正規化 $F(L, f)$ を直接計算可能にする最小限のコール解決付き静的解析と非特権ハードウェア・カウンタ・プロトコル（物理 DC シャントと対にした `perf` 命令計測）とはどのようなものか。
4. **ギャップ閉鎖に向けたベンダ・インセンティブ設計。** どのようなオープン情報開示、ベンチマーク調達規則、あるいはマルチプロジェクト・シリコン・シャトルの経済設計（`SKY130`、`SG13G2`、`GF180`、または再構成可能 `LUT6` オーバーレイ）があれば、ハードウェア・ベンダにとって密 `GEMM` タイルをもう1世代テープアウトするよりも `Periodic Stack` のギャップ・セルを閉じる方が商業的に安価になるのか。

<div id="references" class="anchor-alias" aria-hidden="true"></div>

## 参考文献

<ol data-refs>
<li>Open Interface Engineering, "The Pursuit of AGI Resolves the Three-Body Problem in Computing," 2026. <a href="/papers/three-body/">/papers/three-body/</a></li>
<li>Mars Climate Orbiter Mishap Investigation Board, <i>Phase I Report</i>, National Aeronautics and Space Administration, November 1999. <a href="https://llis.nasa.gov/llis_lib/pdf/1009464main1_0641-mr.pdf">https://llis.nasa.gov/llis_lib/pdf/1009464main1_0641-mr.pdf</a></li>
<li>J.-L. Lions et al., <i>Ariane 5: Flight 501 Failure, Report by the Inquiry Board</i>, Paris, 19 July 1996. <a href="https://esamultimedia.esa.int/docs/esa-x-1819eng.pdf">https://esamultimedia.esa.int/docs/esa-x-1819eng.pdf</a></li>
<li>H. Wright, "Hyrum's Law," in T. Winters, T. Manshreck, and H. Wright (eds.), <i>Software Engineering at Google</i>, O'Reilly, 2020, ch. 1 and ch. 8. <a href="https://www.hyrumslaw.com/">https://www.hyrumslaw.com/</a></li>
<li>J. Spolsky, "The Law of Leaky Abstractions," <i>Joel on Software</i>, 11 November 2002. <a href="https://www.joelonsoftware.com/2002/11/11/the-law-of-leaky-abstractions/">https://www.joelonsoftware.com/2002/11/11/the-law-of-leaky-abstractions/</a></li>
<li>P. Zave and M. Jackson, "Four dark corners of requirements engineering," <i>ACM Transactions on Software Engineering and Methodology</i> 6(1), pp. 1-30, 1997. doi:<a href="https://doi.org/10.1145/237432.237434">10.1145/237432.237434</a></li>
<li>M. E. Conway, "How do committees invent?," <i>Datamation</i> 14(4), pp. 28-31, April 1968.</li>
<li>D. L. Parnas, "On the criteria to be used in decomposing systems into modules," <i>Communications of the ACM</i> 15(12), pp. 1053-1058, 1972. doi:<a href="https://doi.org/10.1145/361598.361623">10.1145/361598.361623</a></li>
<li>H. Poincaré, "Sur le problème des trois corps et les équations de la dynamique," <i>Acta Mathematica</i> 13, pp. 1-270, 1890.</li>
<li>J. Barrow-Green, <i>Poincaré and the Three Body Problem</i>, History of Mathematics, vol. 11, American Mathematical Society, 1997.</li>
<li>S. Hooker, "The hardware lottery," <i>Communications of the ACM</i> 64(12), pp. 58-65, 2021. doi:<a href="https://doi.org/10.1145/3467017">10.1145/3467017</a></li>
<li>C. E. Shannon, "A mathematical theory of communication," <i>Bell System Technical Journal</i> 27(3), pp. 379-423 and 27(4), pp. 623-656, 1948. doi:<a href="https://doi.org/10.1002/j.1538-7305.1948.tb01338.x">10.1002/j.1538-7305.1948.tb01338.x</a></li>
<li>R. Landauer, "Irreversibility and heat generation in the computing process," <i>IBM Journal of Research and Development</i> 5(3), pp. 183-191, 1961. doi:<a href="https://doi.org/10.1147/rd.53.0183">10.1147/rd.53.0183</a></li>
<li>A. Bérut, A. Arakelyan, A. Petrosyan, S. Ciliberto, R. Dillenschneider, and E. Lutz, "Experimental verification of Landauer's principle linking information and thermodynamics," <i>Nature</i> 483, pp. 187-189, 2012. doi:<a href="https://doi.org/10.1038/nature10872">10.1038/nature10872</a></li>
<li>Open Interface Engineering, "The Communication Tool Avalanche: Biophysical Thresholds, Attested Multi-Agent Orchestration, and Physical Shunt Telemetry," 2026 (45 Lean 4.36.0 theorems in <code>openie-research-experiments/communication-avalanche/{QuorumRatchet,OrchestrationFlow,EnzymaticSynthesis}.lean</code>). <a href="/papers/communication-avalanche/">/papers/communication-avalanche/</a></li>
<li>Open Interface Engineering, "Reality Code Engine (RCE): Deterministic Total Step Forms and Verified Replay," 2026. <a href="/papers/rce/">/papers/rce/</a></li>
<li>S. Legg and M. Hutter, "Universal intelligence: A definition of machine intelligence," <i>Minds and Machines</i> 17(4), pp. 391-444, 2007. doi:<a href="https://doi.org/10.1007/s11023-007-9079-x">10.1007/s11023-007-9079-x</a></li>
<li>M. R. Morris et al., "Position: Levels of AGI for operationalizing progress on the path to AGI," <i>Proceedings of the 41st International Conference on Machine Learning</i>, PMLR 235, 2024. <a href="https://arxiv.org/abs/2311.02462">https://arxiv.org/abs/2311.02462</a></li>
<li>RISC-V International, <i>The RISC-V Instruction Set Manual, Volume I: Unprivileged Architecture</i>, ratified specification, 2024. <a href="https://riscv.org/technical/specifications/">https://riscv.org/technical/specifications/</a></li>
<li>M. McLoughlin, A. Sheng, C. Fallin, B. Parno, F. Brown, and A. VanHattum, "Scaling instruction-selection verification against authoritative ISA semantics," <i>Proceedings of the ACM on Programming Languages</i> 9(OOPSLA2), Article 418, pp. 4064-4090, 2025. doi:<a href="https://doi.org/10.1145/3764383">10.1145/3764383</a></li>
<li>A. Cockburn, "Hexagonal architecture," Alistair Cockburn practitioner article, 2005. <a href="https://alistair.cockburn.us/hexagonal-architecture/">https://alistair.cockburn.us/hexagonal-architecture/</a></li>
<li>S. Nanz and C. A. Furia, "A comparative study of programming languages in Rosetta Code," <i>Proceedings of the 37th International Conference on Software Engineering (ICSE)</i>, pp. 778-788, 2015. <a href="https://arxiv.org/abs/1409.0252">https://arxiv.org/abs/1409.0252</a></li>
<li>Open Interface Engineering, "The Universal Coding Basis: An Orthogonal 64-Element Computational Nucleus and Deterministic Design Gate for Software Automation (<code>UCB v2.0.0 @ 26f9f2a</code>, <code>24</code> <code>#![no_std]</code> crates, <code>350</code> measured grammars, <code>ucb-arrive</code> <code>BondWord(u32)</code>, and <code>ucb-threebody</code> <code>selected23</code>)," 2026. <a href="/papers/universal-coding-basis/">/papers/universal-coding-basis/</a> · <a href="/papers/ideal-language-derivation/">/papers/ideal-language-derivation/</a> · <a href="/tutorials/?lab=lab-23-ucb-v2-0-threebody-arrive-lstar">Guided Lab #23</a> · <a href="/replication/#ucb-v2-0-threebody-arrive-lstar">Replication Kit #25</a> · <a href="https://scholar.askdavidc.ai/threebody">https://scholar.askdavidc.ai/threebody</a></li>
<li>R. Turner and A. H. Eden, "Towards a programming language ontology," in G. Dodig-Crnkovic and S. Stuart (eds.), <i>Computation, Information, Cognition: The Nexus and the Liminal</i>, Cambridge Scholars Publishing, pp. 147-159, 2007. <a href="https://eden-study.org/pubs/2007ontology/">https://eden-study.org/pubs/2007ontology/</a></li>
<li>A. H. Eden and R. Turner, "Problems in the ontology of computer programs," <i>Applied Ontology</i> 2(1), pp. 13-36, 2007. doi:<a href="https://doi.org/10.3233/APO-2007-026">10.3233/APO-2007-026</a></li>
<li>G. D. Plotkin, "A structural approach to operational semantics," <i>The Journal of Logic and Algebraic Programming</i> 60-61, pp. 17-139, 2004 (original Aarhus technical report DAIMI FN-19, 1981). doi:<a href="https://doi.org/10.1016/j.jlap.2004.05.001">10.1016/j.jlap.2004.05.001</a></li>
<li>A. J. Bernstein, "Analysis of programs for parallel processing," <i>IEEE Transactions on Electronic Computers</i> EC-15(5), pp. 757-763, 1966. doi:<a href="https://doi.org/10.1109/PGEC.1966.264565">10.1109/PGEC.1966.264565</a></li>
<li>S. Dago and L. Bellon, "Shifting erasure cost below the Landauer bound with a demon-biased thermal bath," <i>Physical Review Letters</i> 137(14), 147101, 2026. doi:<a href="https://doi.org/10.1103/rw6w-bskc">10.1103/rw6w-bskc</a></li>
<li>T. Shimizu, K. Chida, G. Yamahata, and K. Nishiguchi, "Thermodynamic constraints in dynamic random-access memory cells: Experimental verification of energy efficiency limits in information erasure," <i>Physical Review Letters</i> 136(11), 117103, 2026. doi:<a href="https://doi.org/10.1103/1sgm-dhys">10.1103/1sgm-dhys</a></li>
<li>R. Pereira, M. Couto, F. Ribeiro, R. Rua, J. Cunha, J. P. Fernandes, and J. Saraiva, "Ranking programming languages by energy efficiency," <i>Science of Computer Programming</i> 205, 102609, 2021. doi:<a href="https://doi.org/10.1016/j.scico.2021.102609">10.1016/j.scico.2021.102609</a></li>
<li>P. J. Fleming and J. J. Wallace, "How not to lie with statistics: The correct way to summarize benchmark results," <i>Communications of the ACM</i> 29(3), pp. 218-221, 1986. doi:<a href="https://doi.org/10.1145/5666.5673">10.1145/5666.5673</a></li>
<li>N. van Kempen, H. Kwon, D. T. Nguyen, and E. D. Berger, "It's not easy being green: On the energy efficiency of programming languages," <i>Proceedings of the IEEE/ACM International Conference on Automated Software Engineering (ASE)</i>, 2025. doi:<a href="https://doi.org/10.1109/ASE63991.2025.00131">10.1109/ASE63991.2025.00131</a></li>
<li>C. Böhm and G. Jacopini, "Flow diagrams, Turing machines and languages with only two formation rules," <i>Communications of the ACM</i> 9(5), pp. 366-371, 1966. doi:<a href="https://doi.org/10.1145/355592.365646">10.1145/355592.365646</a></li>
<li>M. Felleisen, "On the expressive power of programming languages," <i>Science of Computer Programming</i> 17(1-3), pp. 35-75, 1991. doi:<a href="https://doi.org/10.1016/0167-6423(91)90036-W">10.1016/0167-6423(91)90036-W</a></li>
<li>J. A. S. Angus and M. T. Whitaker, "Parameter extraction using the Winograd Fourier transform," <i>Proceedings of the European Conference on Speech Technology (ECST)</i>, Edinburgh, pp. 1144-1147, 1987. doi:<a href="https://doi.org/10.21437/ECST.1987-59">10.21437/ECST.1987-59</a></li>
<li>R. H. Cushman, "EDN product showcase: ICs and semiconductors," <i>EDN</i>, 16 July 1982 (online publisher reprint; print page unverified). <a href="https://www.edn.com/edn-product-showcase-ics-and-semiconductors/">https://www.edn.com/edn-product-showcase-ics-and-semiconductors/</a></li>
<li>Texas Instruments, <i>TMS320 Family Development Support Reference Guide (SPRU011)</i>, Table 2-3, p. 2-13, 1986. <a href="https://bitsavers.org/components/ti/TMS320xx/tools/TI_TMS320_Development_Support_Reference_Guide_1986.pdf">https://bitsavers.org/components/ti/TMS320xx/tools/TI_TMS320_Development_Support_Reference_Guide_1986.pdf</a></li>
<li>N. Fridman, I. Keren, A. Noah, Y. Zur, M. E. Huber, N. Katz, R. Willa, H. Steinberg, and Y. Anahory, "Approaching Landauer's limit in a single superconducting vortex memory bit," <i>Nature Communications</i> 17, 11101, 2026. doi:<a href="https://doi.org/10.1038/s41467-026-77988-x">10.1038/s41467-026-77988-x</a></li>
<li>Open Interface Engineering, "FormJEPA: Non-Collapse Canonical Program World Models, Federated Training, and Closed-Loop Actuator Verification," 2026. <a href="/papers/rce-form-jepa/">/papers/rce-form-jepa/</a></li>
<li>Open Interface Engineering, "Formulaic Mastery and Code + Simulation Dreaming: Why a World Model Is Still Not a Formula," 2026. <a href="/papers/formulaic-mastery-dreaming/">/papers/formulaic-mastery-dreaming/</a></li>
<li>Open Interface Engineering, "Downward Compilation of Admitted Intelligence into Lookup Tables and Reconfigurable Logic (lut-adapt)," 2026. <a href="/papers/lut-adapt/">/papers/lut-adapt/</a></li>
<li>Open Interface Engineering, "Liquid Silicon: Bit-Exact Portable Hardware Lowering Across Open Foundries and Reconfigurable Fabrics," 2026. <a href="/papers/liquid-silicon/">/papers/liquid-silicon/</a></li>
<li>Open Interface Engineering, "After the Language-to-Machine Mapping Closes: Residual Fabric Utilization, Gear-Leakage Accounting, and Workload Break-Even Falsifiers," 2026. <a href="/papers/residual-fabric-utilization/">/papers/residual-fabric-utilization/</a></li>
</ol>
