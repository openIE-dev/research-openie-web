---
title: "原型的理想言語：導出された数式とマルチ戦略研究計画"
deck: "構文構成素の列挙を終え、第一原理から候補理想言語 L*_phi を導出する：8つの計算フロアにわたり Felleisen 独立プリミティブ上でフロア・パラメータ化ランダウアー最小化を実行し、21本の決定的検証戦略、12個の反証器、および12,117言語にわたるリプレイ可能な (U, O, R) 差分定規を構築する。"
source: ideal-language-derivation
lang: ja
complete: true
---

<div id="the-prototypical-ideal-language-a-derived-formula-and-multi-strategy-research-plan" class="anchor-alias" aria-hidden="true"></div>

<ul id="terms" class="sr-only" aria-label="定義済みの頭字語および略語">
  <li>ABI: アプリケーション・バイナリ・インタフェース（Application Binary Interface）</li>
  <li>ADC: アナログ・デジタル変換器（Analog-to-Digital Converter）</li>
  <li>ADT: 代数的データ型（Algebraic Data Type）</li>
  <li>AGX: 自律マシン向けグラフィックス・計算モジュール（Autonomous Machines Graphics and Compute Module）</li>
  <li>AI: 人工知能（Artificial Intelligence）</li>
  <li>AIEE: 米国電気学会（American Institute of Electrical Engineers）</li>
  <li>AMS: 米国数学会（American Mathematical Society）</li>
  <li>AMD: Advanced Micro Devices</li>
  <li>AOT: 事前コンパイル（Ahead-Of-Time compilation）</li>
  <li>API: アプリケーション・プログラミング・インタフェース（Application Programming Interface）</li>
  <li>APU: アクセラレーテッド・プロセッシング・ユニット（Accelerated Processing Unit）</li>
  <li>ARM64: 64ビット Arm アーキテクチャ（64-bit Arm Architecture）</li>
  <li>ASE: Automated Software Engineering 国際会議</li>
  <li>AWK: AWK text-processing language</li>
  <li>AST: 抽象構文木（Abstract Syntax Tree）</li>
  <li>BEAM: Bogdan の Erlang 抽象機械（Bogdan's Erlang Abstract Machine）</li>
  <li>BPF: Berkeley Packet Filter</li>
  <li>BSS: Blum-Shub-Smale 実数計算機モデル</li>
  <li>BTF: BPF Type Format</li>
  <li>CACM: Communications of the ACM</li>
  <li>CAS: コンテンツ・アドレス指定ストレージ（Content-Addressed Storage）</li>
  <li>CBF: 制御バリア関数（Control Barrier Function）</li>
  <li>CCC: デカルト閉圏（Cartesian Closed Category）</li>
  <li>CGO: Code Generation and Optimization Symposium</li>
  <li>CHERI: Capability Hardware Enhanced RISC Instructions</li>
  <li>CI: 継続的インテグレーション（Continuous Integration）</li>
  <li>CIM: コヒーレント・イジングマシン（Coherent Ising Machine）</li>
  <li>CLBG: Computer Language Benchmarks Game</li>
  <li>CLR: 共通言語ランタイム（Common Language Runtime）</li>
  <li>CMOS: 相補型金属酸化膜半導体（Complementary Metal-Oxide-Semiconductor）</li>
  <li>CPS: 継続渡しスタイル（Continuation-Passing Style）</li>
  <li>CPU: 中央処理装置（Central Processing Unit）</li>
  <li>CSP: Communicating Sequential Processes</li>
  <li>CSS: Calderbank-Shor-Steane 量子誤り訂正符号</li>
  <li>CSV: カンマ区切り値（Comma-Separated Values）</li>
  <li>DAG: 有向非巡回グラフ（Directed Acyclic Graph）</li>
  <li>DC: 直流（Direct Current）</li>
  <li>DMA: ダイレクト・メモリ・アクセス（Direct Memory Access）</li>
  <li>DOI: デジタルオブジェクト識別子（Digital Object Identifier）</li>
  <li>DRAM: 動的ランダムアクセスメモリ（Dynamic Random-Access Memory）</li>
  <li>DSL: ドメイン固有言語（Domain-Specific Language）</li>
  <li>DSP: デジタル信号プロセッサ（Digital Signal Processor）</li>
  <li>EDVAC: Electronic Discrete Variable Automatic Computer</li>
  <li>ENTCS: Electronic Notes in Theoretical Computer Science</li>
  <li>FFT: 高速フーリエ変換（Fast Fourier Transform）</li>
  <li>FIFO: 先入れ先出しハードウェア・キュー（First-In, First-Out hardware queue）</li>
  <li>FPGA: フィールド・プログラマブル・ゲート・アレイ（Field-Programmable Gate Array）</li>
  <li>G0: 生ノード型粒度または定数時間ルックアップ段</li>
  <li>G1: 正規化構文構成素名粒度</li>
  <li>G2: 概念語彙粒度</li>
  <li>G3: 意味階層粒度</li>
  <li>GC: ガベージコレクション（Garbage Collection）</li>
  <li>GHC: Glasgow Haskell Compiler</li>
  <li>GPAC: 汎用アナログ計算機（General Purpose Analog Computer）</li>
  <li>GPU: グラフィックス処理装置（Graphics Processing Unit）</li>
  <li>HOPL: History of Programming Languages 会議</li>
  <li>HTML: ハイパーテキスト・マークアップ言語（HyperText Markup Language）</li>
  <li>IBM: International Business Machines</li>
  <li>ICALP: International Colloquium on Automata, Languages, and Programming</li>
  <li>IDL: 理想導出言語反証器ファミリ（Ideal Derived Language falsifier family）</li>
  <li>IEEE: 米国電気電子学会（Institute of Electrical and Electronics Engineers）</li>
  <li>INA238: Texas Instruments 高精度デジタル電力モニタ</li>
  <li>INA3221: Texas Instruments 3チャネル・シャントおよびバス電圧モニタ</li>
  <li>IO: 入出力（Input and Output）</li>
  <li>IOReport: Apple Silicon 非特権エネルギー・テレメトリ・サブシステム</li>
  <li>IQR: 四分位範囲（Interquartile Range）</li>
  <li>IR: 中間表現（Intermediate Representation）</li>
  <li>ISA: 命令セットアーキテクチャ（Instruction Set Architecture）</li>
  <li>JACM: Journal of the ACM</li>
  <li>JIT: ジャストインタイム・コンパイル（Just-In-Time compilation）</li>
  <li>JLAP: Journal of Logic and Algebraic Programming</li>
  <li>JSC: JavaScriptCore 仮想マシン（JavaScriptCore virtual machine）</li>
  <li>JSON: JavaScript Object Notation</li>
  <li>JVM: Java 仮想マシン（Java Virtual Machine）</li>
  <li>KL: Kullback-Leibler ダイバージェンス</li>
  <li>LMCS: Logical Methods in Computer Science</li>
  <li>LLVM: Low Level Virtual Machine コンパイラ基盤</li>
  <li>LSP: Language Server Protocol</li>
  <li>LUT: ルックアップテーブル（Lookup Table）</li>
  <li>MDL: 最小記述長（Minimum Description Length）</li>
  <li>MLIR: 多段階中間表現（Multi-Level Intermediate Representation）</li>
  <li>MLISP: 9命令から成るチューリング完全最小 LISP カーネル</li>
  <li>MMIO: メモリマップド入出力（Memory-Mapped Input and Output）</li>
  <li>MPU: メモリ保護ユニット（Memory Protection Unit）</li>
  <li>MUX: マルチプレクサ（Multiplexer）</li>
  <li>N64: 64アトム普遍コーディング基底核（Sixty-four-atom Universal Coding Basis nucleus）</li>
  <li>NVIDIA: NVIDIA アクセラレーテッド・コンピューティング・ハードウェア</li>
  <li>ODE: 常微分方程式（Ordinary Differential Equation）</li>
  <li>OISC: 単一命令セットコンピュータ（One-Instruction Set Computer）</li>
  <li>OOPSLA: Object-Oriented Programming, Systems, Languages, and Applications</li>
  <li>OS: オペレーティングシステム（Operating System）</li>
  <li>PHP: PHP Hypertext Preprocessor</li>
  <li>PLDB: Programming Language Database</li>
  <li>PLDI: Programming Language Design and Implementation</li>
  <li>PNAS: 米国科学アカデミー紀要（Proceedings of the National Academy of Sciences）</li>
  <li>PR: プルリクエスト（Pull Request）</li>
  <li>QIR: Quantum Intermediate Representation</li>
  <li>RAM: ランダムアクセスメモリ（Random-Access Memory）</li>
  <li>RAPL: Running Average Power Limit</li>
  <li>RCE: Reality Code Engine</li>
  <li>RFC: Request for Comments</li>
  <li>RISC: 縮小命令セットコンピュータ（Reduced Instruction Set Computer）</li>
  <li>SC: 緩和合成規則ファミリ（Settle-Composition rule family）</li>
  <li>SHA: セキュアハッシュアルゴリズム（Secure Hash Algorithm）</li>
  <li>SIMD: 単一命令複数データ（Single Instruction, Multiple Data）</li>
  <li>SKI: S, K, I コンビネータ計算</li>
  <li>SNR: 信号対雑音比（Signal-to-Noise Ratio）</li>
  <li>SPIR: Standard Portable Intermediate Representation</li>
  <li>SQL: 構造化クエリ言語（Structured Query Language）</li>
  <li>SRAM: 静的ランダムアクセスメモリ（Static Random-Access Memory）</li>
  <li>SSA: 静的単一代入（Static Single Assignment）</li>
  <li>SSH: Secure Shell</li>
  <li>SUBLEQ: 減算およびゼロ以下分岐命令（Subtract and Branch if Less than or Equal to Zero）</li>
  <li>TBS: 三体ソリューション反証器ファミリ（Three-Body Solution falsifier family）</li>
  <li>TI: Texas Instruments</li>
  <li>TOPLAS: Transactions on Programming Languages and Systems</li>
  <li>UCB: 普遍コーディング基底（Universal Coding Basis）</li>
  <li>UI: ユーザ・インタフェース（User Interface）</li>
  <li>URL: Uniform Resource Locator</li>
  <li>VM: 仮想マシン（Virtual Machine）</li>
  <li>Wasm: WebAssembly</li>
  <li>WasmGC: WebAssembly ガベージコレクション拡張（WebAssembly Garbage Collection extension）</li>
</ul>

<p class="font-mono text-xs text-brand-slate mb-6">
  アーカイブ印刷版：<a href="/pdfs/ideal-language-derivation.pdf">HTML-to-PDF</a> · <a href="/pdfs/latex/ideal-language-derivation.pdf">組版済み LaTeX PDF</a>（<a href="/pdfs/latex/ideal-language-derivation.tex">.tex ソース</a>）· Wave-1 &amp; Wave-2 決定的レシート（<code>17/21</code> トラック、<code>26</code> ファイル）：<a href="/data/lstar/manifest.json">/data/lstar/manifest.json</a>（<code>sha256: d085138572f8b403...</code>）
</p>

> **結論（Bottom line）：列挙よりも数式。** `131` とはセンサス（統計調査）の結果にすぎなかった。すなわち、実測された Tree-sitter 文法群にわたり `8.8%` の頻度カットオフを超えた表層構文構成素名の個数（`25%` カットオフでは `45 ± 1`）であり、決して最終目的地ではなかった。理想言語とは我々が導出する不動点 $L^*_\varphi$ であり、その大きさは事前に選ばれるのではなく導出の結果として現れる。チューリング完全性とは $L^*_\varphi$ の下での歴史的な候補計算フロアの1つにすぎず、エネルギーが制限され、状態が有限で、外部と相互作用する実機シリコンに対して無条件に仮定されるのではなく検証される対象である。離散的な二値スイッチングもまた前提とはしない。もしあるプリミティブが、トランジスタによって双安定スイッチングが安価になったという理由だけで成立しているならば、それは計算基盤に依存しない不変条件ではなくトランジスタ時代の副産物にすぎない。すべてのプリミティブは2度にわたって採用資格を勝ち取らなければならない。1度目は局所的な表現力によって、2度目はジュールによってである。

---

<div id="abstract" class="anchor-alias" aria-hidden="true"></div>

## 要旨

[The Language Constellation](/constellation/) および関連研究の初期イテレーションでは、実測された Tree-sitter 文法を `131` 個の構文構成素へと射影し、`64` ジェネレータから成る普遍コーディング基底（`UCB` / `N64`）の内部でその入力行列に対する条件付き最小記述長（`MDL`）圧縮特性を示した。しかしそのパイプラインを監査すると、**密な観測**（ティコ・ブラーエの星表）と**第一原理からの導出**（ヨハネス・ケプラーの軌道方程式）との間にある根本的な峻別が浮かび上がる。編集上のカットオフ閾値 $\theta$ で AST ノード頻度をフィルタリングする操作は、歴史上の言語設計者が最も頻繁に模倣・複写してきた表層名（`G1` 宣言文法において $\theta \approx 8.8\%$ で `131` 個、$\theta = 25\%$ で `45 ± 1` 個）を数えているのであって、物理的に実現可能な計算システムが表現を義務づけられるものを導出しているのではない。

本稿は、原型的理想言語を制約付きランダウアー・エネルギー最小化問題として定式化する。

$$L^*_\varphi = \arg\min_{C \subseteq U} \Lambda(C) \quad \text{subject to} \quad \text{cover}(C) = S,\; \text{Floor}_\varphi(C),\; \forall c \in C : \text{Indep}(c, C),$$

ここで独立性は、Felleisen の非マクロ表現可能性 $c \notin \text{MacroExp}(C \setminus \{c\})$、または固定タスク群にわたるエネルギー過払い比 $\rho_{\text{enc}}(c) > \kappa$ のいずれかを要求する。Church-Turing 完全性を公理として扱う代わりに、第1節では **8つの候補計算フロア** $\varphi \in \Phi$ を横並びで評価する。すなわち、Turing / Church / Kleene / Post（`1936` 年、型なしプリミティブ約 `~5` 個）および Gandy メカニズム（`1980` 年、プリミティブ約 `~6` 個）から、本研究の作業選択である**ランダウアー消去会計を備えた有限状態＋相互作用フロア**（開放プリミティブ約 `~10-12` 個）、さらには可逆フロア、連続アナログ・フロア（`GPAC`/`BSS`）、エネルギー景観フロア（`'step'` の横に `'settle'` を加える `Hopfield`/`Ising`）、および熱力学・インメモリ計算フロアまでを比較し、その上方を非物理的な反証フェンスとしてのみ機能するハイパーコンピュテーション（`Copeland 2002`）によって画定する。

単一の方法論がセンサス・バイアスを密かに $L^*_\varphi$ へと持ち込む事態を防ぐため、第2節では `131` を `census v1` カットオフとして退役させて差分評価を導入し、第3節では制約付きランダウアー・コストモデルを定式化し、第4節では7つの **定規準備完了ゲート（Ruler Readiness Gates）** を設定し、第5節では `Primitive`、`Energy`、`Descriptive`、`Adversarial` の4クラスタに分割された **21戦略の決定的研究計画（`S1`-`S21`）** を登録する。第6節では、ビット単位で完全再現可能なコンテンツ・アドレス指定済み成果物 `26` 件（`sha256: d0851385...`）にわたる **Wave 1 および Wave 2 の決定的実行（`17 / 21` トラック：`S1`-`S6`、`S8`-`S11`、`S14`-`S17`、`S19`-`S21`）** を報告する。その結果、**非センサス `Primitive` トラック `6 / 6` 本すべて**（`S1`、`S5` `CCC`／ハンドラ、`S6` Rissanen 二部 `MDL`、`S8` 線形論理／Curry-Howard、`S9` $\pi$ 計算／`CSP`、`S15` プログラム合成＋`S17` `SKI`／`OISC` 下界）が同型の範囲内で **`10` 個の中核プリミティブ**へと一致して収束した（動的ケイパビリティのシーラ／アンシーラ減衰を実体化する場合のみ `11` 個となり、静的ケイパビリティはレキシカル $\nu$ スコーピングの下で追加プリミティブ `0` 個となる）。さらに `Framework Ryzen AI Max+ 395`（`Linux powercap` RAPL、`11` 言語、Wave-1 の `Intel i9-13900H` RAPL パイロットと併設）、`Apple M3 Ultra`（`macmon` IOReport、`20` 言語）、および `Apple M5 Max`（`macmon`、`8` 言語）にわたる非特権3ホスト・エネルギースイープにより $\kappa = 4.0$ が較正され（3ホスト幾何平均の符号化比率 `3.19×`-`15.32×`；総エネルギーの `Spearman ρ` は `M5 Max` 対 `M3 Ultra` で `1.000`、対 `Ryzen AI Max+ 395` で `0.900`）、前向きホールドアウト評価では新規到達文法 `287..311` に対して **`25 / 25`（`100.0% >= 95%`）** で合格（拡張文法全体 `287..350` でも `64 / 64` 合格）し、新規プリミティブの追加は `0` 個であった。第7節では12個の反証器（`IDL-F1`-`IDL-F12`）を提示し、第8節ではサイト横断の整合化項目全7件を完結させ、第9節では5段階のロールアウト順序を記録する。Wave-3 トラック（`S7`、`S12`、`S13`、`S18`）および定規閾値の明示的承認が完了するまで、導出されたコアは厳格に **`candidate L*_φ (still refining)`** とラベル付けされたまま維持される。

---

<div id="1-the-ideal-language-as-a-derivable-formula" class="anchor-alias" aria-hidden="true"></div>

## 1. 導出可能な数式としての理想言語

<div id="11-moving-beyond-the-1936-clerk-model" class="anchor-alias" aria-hidden="true"></div>

### 1.1 1936年の書記モデルを超えて

言語設計の中心的な問いは、もはや*「チューリング完全性は何を要求するか」*ではない。*「物理的に実現可能なあらゆる計算システムは何を表現せねばならず、その熱力学的コストはいくらか」*である。

`1936` 年、Alan Turing [1] は、有限の局所的注意力と無制限の紙テープ供給をもって作業する人間の書記（clerk）を理想化することで、ヒルベルトの*決定問題（Entscheidungsproblem）*に答えた。Alonzo Church（`\lambda` 計算 [2]）、Stephen Kleene（$\mu$-再帰関数 [3]）、および Emil Post（組合せ書換え規則 [4]）も同年に外延的に等価な計算可能整数関数のクラスへと到達した。これらの収束は、非有界な作業領域上での機械的記号操作の限界に関する強力な証拠である。しかしそれは、有限のエネルギー予算の下で物理センサ、ネットワーク、およびアクチュエータと結合して動作する現実の機械が何をネイティブに表現できるよう設計されるべきかについての証拠では**ない**。

あらゆる現実の計算システムは、6つの既約な物理的行為を遂行する。すなわち、**状態を識別し**、**時間をまたいで状態を保持し**、**遷移を反復し**、**モジュール部品を合成し**、**外部環境と情報を交換し**、そして**消去される1ビットあたり少なくとも $k_B T \ln 2$ の熱を散逸する**。これらの操作を捉える最小の形式的フロアがいかなるものであるかは、`1936` 年からの無批判な遺産ではなく、検証可能なパラメータ $\varphi$ である。

<div id="12-eight-candidate-computational-floors-side-by-side" class="anchor-alias" aria-hidden="true"></div>

### 1.2 8つの候補計算フロアの横並び比較

表1は、トラック `S1`（[`/data/lstar/`](/data/lstar/manifest.json)）において実行された $\Phi$ 内の8つの候補計算フロアを横並びで評価したものである。

| フロア $\varphi$ | 一次出典 | 中核主張 | 構文構成素集合への帰結（`S1` 出力） |
| :--- | :--- | :--- | :--- |
| **$\varphi_1$ · Turing / Church / Kleene / Post（`1936`）** | Turing [1], Church [2], Kleene [3], Post [4] | 非有界テープまたは無制限再帰が実効的計算可能性を定義する | 条件分岐、非有界再帰／ループ、および非有界状態を要する。原理上は型なし $\lambda$ のみで十分であり、エネルギー価格付け前は約 `~5` 個のプリミティブ（`\lambda`, choice, loop, ref, control）となる。並行性や型は大域的符号化へと退化する |
| **$\varphi_2$ · Gandy メカニズム（`1980`）** | Gandy [5], Deutsch [6] | 物理的な離散機械は有限の状態密度、因果的局所性、および有界な信号速度に従い、チューリング機械を超えるものは計算しない | 漸近的な決定可能性は $\varphi_1$ と同一だが、因果的局所性によって**有界並列合成**（プリミティブ約 `~6` 個）が大域的インタリーブ符号化から構造的必然へと昇格する |
| **$\varphi_3$ · 有限状態 + 相互作用 + ランダウアー（作業選択）** | Milner [7], Wegner [8], Landauer [9] | 実機シリコンは環境と結合した有限状態トランスデューサであり、非有界記憶は外部への割当要求であり、ビット消去は $k_B T \ln 2$ を支払う | 非有界な内部テープは**チャネル相互作用**へと置き換わり、ループは内部空間ではなく**時間**においてのみ非有界となる。ランダウアー符号化上限（`\kappa`）＋型付き封印＋仕様を加えると、**約 `~10-12` 個の開放プリミティブ**が得られる |
| **$\varphi_4$ · 可逆 / ランダウアー有界（`1961-1973`）** | Landauer [9], Bennett [10], Bérut et al. [11] | 論理ビットの消去のみが必須の $k_B T \ln 2$ 下限を負い、全単射更新は原理的な消去発熱を回避する | 破壊的代入が**可逆更新**（`x ^= f(y)`）と**明示的に価格付けされた `erase` 構文**へと分解され、熱力学的散逸が構文上で可視化される |
| **$\varphi_5$ · 連続 / アナログ（`GPAC` / `BSS`）** | Shannon [12], Blum-Shub-Smale [13] | 微分解析機（`GPAC`）は連続軌道を積分し、`BSS` 機械は厳密実数上で計算する | 連続積分（`dy = u dv`）を追加する。制御や物理で重要となるが、熱雑音未満の無限精度 `BSS` 実数は非物理的である |
| **$\varphi_6$ · エネルギー景観（`S21`）** | Hopfield [14], Inagaki et al.（`CIM`）[15] | 目的ハミルトニアン $H(x)$ の極小点への物理的緩和としての計算 | **`step`** の横に **`settle`** を追加する。制約と目的関数が第一級市民となり、ランダウアー消去は終端の双安定読出し時点まで遅延される |
| **$\varphi_7$ · 熱力学・振動子・インメモリ計算** | Csaba & Porod [16], Sebastian et al. [17] | 熱ゆらぎ、結合位相、およびメモリスタ・コンダクタンスが記憶素子の内部で直接計算を行う | 記憶領域そのものが計算の場となるため **`State` 階層と `Data` 階層が融合**し、独立した `load`/`store` 転送をノイマン型バスの副産物として標識化する |
| **$\varphi_8$ · ハイパーコンピュテーション（反証フェンス）** | Copeland [18] | チューリング決定可能性を超える停止性オラクルまたは無限時間機械 | **構築目標ではなく、厳格に反証フェンスとしてのみ保持。** 物理的実現手段を持たず、$\Phi$ の非物理的な外縁境界を画定する |

**作業選択：** 我々は $\varphi_3$（**ランダウアー会計を備えた有限状態＋相互作用フロア**）を主たる作業フロアとして採用し、チューリングのモデル $\varphi_1$ を「外部環境が非有界の無償ストレージを供給する場合における $\varphi_3$ の特異極限」として位置づける。$L^*_\varphi$ に関するすべての主張は明示的なフロア添字を伴い、いかなる候補プリミティブ集合も $\varphi_6/\varphi_7$ の下での非離散エネルギー景観評価（`Track S21`）を併せて通過しない限り昇格することはできない。

![図1：8つの計算フロアにわたる候補 L*_phi の導出と、3つの異なる定量的対象（131個の census v1 表層名、64個の N64 コンパイラ・ジェネレータ、および候補 L*_phi 独立プリミティブ）の明確な分離。](/figures/ideal-language-derivation/candidate-floors-and-formula.svg)

<div id="13-six-tests-the-turing-framing-must-survive" class="anchor-alias" aria-hidden="true"></div>

### 1.3 チューリング枠組みが生き残らねばならない6つのテスト

古典的なチューリング完全性のみを唯一の存在根拠とする構文構成素を残す前に、トラック `S1` はチューリングの枠組みに対して6つの操作的テストを課す。

1. **有限状態テスト：** その構文構成素の正当化は無限の内部メモリに依存していないか。無限テープの仮定を取り除いても、出荷されている有限 RAM シリコン上の機械語命令は1つたりとも変わらない。実際に仕事をしているのは有界な内部状態と外部環境への `allocate` チャネルである。
2. **消去1ビットあたりエネルギー・テスト：** 各プリミティブを $k_B T \ln 2$（`300 K` において `2.871 × 10⁻²¹ J/bit`）の倍数で価格付けする。非有界テープ符号化のためだけに必要とされる構文構成素が、等価な有界状態機械やルックアップ実装（`9.17 nJ` の `RCE G0` など）よりも多くのエネルギーを消費するならば、エネルギー項がそれを棄却する。
3. **時間および物理的作用限界テスト：** 1ジュール・秒あたりの演算数に関する基礎物理限界（Margolus & Levitin [19]；Lloyd [20]）は、任意の有限な物理体積が実行し得る計算の上限を定める。決定可能な有界時間フラグメント（`Linux eBPF` や全域 `RCE` リング）は、停止性決定不能な無制限ループを持たずとも、パケットエンジン、コーデック、および安全ゲートをすでに網羅している。
4. **相互作用テスト：** リアクティブ・サーバ、ハイパーバイザ、および閉ループ制御器は、外部世界全体を事前計算された無限の入力テープとして符号化しない限り、閉じた「テープからテープへ」の関数としては記述できない（Milner [7]；Wegner [8]）。したがって相互作用は符号化ではなくプリミティブである。
5. **計算基盤独立性テスト：** コンパクト領域上の連続多項式常微分方程式（`ODE`）は複雑性クラス `P` と厳密に一致する範囲を計算し、計算可能性において離散チューリング機械を何ら超えない一方（Bournez, Graça & Pouly [21]）、アナログ・ゲートはビット単位の信号復元と熱雑音との間でトレードオフを行う（Sarpeshkar [22]）。$\varphi_6$ 上での $L^*_\varphi$ の再導出が検証するのは、ハイパー・チューリング的な計算能力ではなくコストと抽象化の形状である。
6. **判定規則：** 実機シリコン上で $\varphi_1$ がいずれかのテストに不合格となった場合（実際、テスト1、2、4で不合格となる）、$L^*_\varphi$ は $\varphi_3$ および $\varphi_6$ 上で再導出され、フロア選択に伴う正確なコストが可視化されるよう両集合が横並びで公開される（`l-star-turing-1936.json` 対 `l-star-finite-interaction-landauer.json`）。

<div id="14-seven-semantic-strata-and-necessary-primitives" class="anchor-alias" aria-hidden="true"></div>

### 1.4 7つの意味階層と必要プリミティブ

Böhm & Jacopini の構造化制御ベースライン [23] を出発点とし、Felleisen のマクロ消去可能性フレームワーク [24]、Plotkin & Pretnar の代数的エフェクト・ハンドラ [25]、Mitchell & Plotkin の存在型封印定理 [26]、および Wadler の「命題としての型」対応 [27] によって局所的表現力基準を強化した上で、表2は作業フロア（`\varphi_3`）における非語彙的7意味階層 $S$ にわたる導出結果を記録する。

| 意味階層 | 候補プリミティブ | 必要性および独立性の論拠 | Wave-1 ステータス |
| :--- | :--- | :--- | :--- |
| **`control`** | `guarded_choice`（直和型上の場合分け） | 直和型の場合分けがなければ、観測された状態に応じて後続の振る舞いを分岐できない。Church ブール符号化は `2.72×-7.08×` のオーバーヘッドを支払う | **導出済み** |
| **`control`** | `reactive_time_loop`（時間にわたる反復） | すべてのフロアで必須。$\varphi_1$ では空間＋時間の双方で非有界、$\varphi_3$ では**時間のみ**非有界、`eBPF` / `RCE` ではイベント単位で有界となる | **導出済み（形状は $\varphi$ に依存）** |
| **`control`** | `effect_handler_delimited` | 例外、ジェネレータ、および `async` 中断は純粋コア言語内では局所的にマクロ表現できない [24]。ハンドラは3者すべてを統一するが [25]、`S21` はコールスタック捕捉を離散ホスト固有として標識化する | **候補** |
| **`data`** | `lambda_abstraction` | 振る舞いのパラメータ化された命名と合成。コンビネータ消去（`SKI`）は項サイズを超線形に爆発させる | **導出済み** |
| **`data`** | `algebraic_product_sum_recursive` | 型なし $\lambda$ 内では Church 符号化により局所マクロ表現可能である**ものの**、ウォーム状態のコンパイル済みクロージャ符号化は `M5 Max` 上で `7.08×` のコスト（`> \kappa = 4.0`）を支払う | **エネルギー項により採用（$\kappa$ は精査中）** |
| **`state`** | `reference_cell`（$\varphi_4$ では `reversible_update + erase`） | 可変状態セルへの代入は、無関係な呼び出し元全体にわたる大域的な状態引き回し書換えなしには局所マクロ表現できない（[24], 定理 3.10） | **導出済み** |
| **`concurrency`** | `parallel_composition` + `channel_interaction` | Gandy（$\varphi_2$）および相互作用（$\varphi_3$）フロアにおいて構造的に不可欠 [5, 7]。$\varphi_1$ 上でのみ大域スケジューラ変換へと還元される | **作業フロアにて導出済み** |
| **`capability`** | `capability_authority_token`（アンビエント権限の排除） | 権限偽造を防止する。新規プリミティブ `0` 個（`Wasm` インポートのような `\lambda` + `ref` + 封印上のレキシカル規律）か減衰プリミティブ `1` 個かは検証中 | **未決（`0` または `1`）** |
| **`interface`** | `abstract_existential_type`（モジュール封印） | 存在型量化 $\exists t.\,\tau$ なしには表現隠蔽が定義不可能であることが証明されている（Mitchell & Plotkin [26]） | **導出済み** |
| **`verification`** | `refinement_or_proposition_type` | 静的な振る舞い保証には機械検証可能な仕様が不可欠 [27]。主流文法が仕様をライブラリやコメントへと押しやっているため、表層 AST ノードに占める割合は `0.5%` 未満にとどまる | **候補（言語組込み対ツールチェーン）** |

<div id="15-the-formula-and-where-the-count-lands" class="anchor-alias" aria-hidden="true"></div>

### 1.5 導出数式と現在のプリミティブ数の着地点

表現力条件と熱力学条件を統合すると、厳密な不動点仕様が得られる。

$$L^*_\varphi = \arg\min_{C \subseteq U} \Lambda(C) \quad \text{subject to} \quad \text{cover}(C) = S,\; \text{Floor}_\varphi(C),\; \forall c \in C : \text{Indep}(c, C)$$

$$\text{Indep}(c, C) \iff c \notin \text{MacroExp}(C \setminus \{c\}) \;\lor\; \rho_{\text{enc}}(c) > \kappa$$

ここで $S$ は7つの意味階層（`control`、`state`、`data`、`concurrency`、`capability`、`interface`、`verification`）、$U$ は実測文法・コンパイラ IR・意味アトムから提案される候補プリミティブの全体集合、$\varphi \in \Phi$ は検証対象の計算フロア、$\text{MacroExp}$ は Felleisen の局所構文マクロ表現可能性（無関係なモジュールを書き換えない翻訳 [24]）、$\rho_{\text{enc}}(c)$ は同一基盤上における $c$ のネイティブ・ロワリングに対する最良マクロ符号化のランダウアー倍数エネルギーコスト比、$\kappa$ は公開される編集上のエネルギー採用閾値（Wave 1 では `\kappa = 4.0` を提案）、そして $\Lambda(C)$ は固定タスク・スイート全体にわたる総ランダウアー倍数コストを表す。

$L^*_\varphi$ は以下の4つの構造的特性によって統治される。
1. **必要性：** いかなる $c \in L^*_\varphi$ を取り除いても、$S$ のいずれかの階層が未カバーとなるか、プログラム全体の大域的符号化（`CPS` 変換や大域状態スレッディング）を強いられるか、あるいはエネルギーコストが $\kappa$ 倍を超えて増大する。
2. **十分性：** フロア $\varphi$ の下で $S$ のすべての階層がネイティブにカバーされ、固定ベンチマークのあらゆるプログラムが $L^*_\varphi$ への局所的・合成的な翻訳を持つ。
3. **フロア相対性：** 十分性は常に添字 $\varphi$ を伴う。すなわち `"ideal"`（理想的）とは `(S, \varphi, \kappa, \mathcal{T})` に対する相対的最適を意味する。
4. **恣意的再調整の禁止（不変性）：** $L^*_\varphi$ が変化するのは $S$、$\varphi$、$\kappa$、または固定タスク・スイートが明示的に変更された場合**のみ**であり、人気の高い特定の表層言語に迎合するために調整されることは決してない。

**現在のプリミティブ数の着地点：** 型なしチューリング・フロア（$\varphi_1$）上で純粋な表現力のみを課した場合、コアはおよそ **5個** のプリミティブ（`\lambda`、ガード付き選択、非有界再帰、参照セル、制御演算子；並列チャネルを符号化のまま留め置くならばさらに少数）へと収縮する。これに対し、作業フロア（$\varphi_3$）上でランダウアー・エネルギー項（$\rho_{\text{enc}} > \kappa$）、開放リアクティブ・チャネル、存在型インタフェース封印、および検証を復元すると、**`candidate L*_φ` はおよそ10個から12個のプリミティブ付近に着地する**（表2では `11` 個；うち `capability` の寄与が `0` または `1` 個であり、`verification` と `effect_handler` は言語対ツールチェーン境界および離散スタック境界の帰結に依存する）。

> **3つの異なる対象。** `131` は `8.8%` の `G1` センサス・カットオフにおける表層 AST 構文構成素名の個数（`census v1`）を数えたものである。`64` 個の `N64` アトム（`UCB v2.0.0 @ 26f9f2a`）は、`8` つの代数階層（`Data` を `Value` + `Relational` に分割）にわたって配置された固定幅 `BondWord(u32)` コンパイラ・ジェネレータである。そして `candidate L*_φ` は `(S, \varphi, \kappa)` から導出される独立な言語プリミティブの個数を数える。これら3つの数値はいずれも誤りではないが、最初の2つのいずれをも「理想言語のサイズ」として提示してはならない。

<div id="16-substrate-not-switching" class="anchor-alias" aria-hidden="true"></div>

### 1.6 スイッチングではなく物理基盤

離散的なブール・スイッチングは、決して計算の本質的な目的ではなかった。それは電磁リレー（Shannon `1938` [28]）、真空管（von Neumann `1945` [29]）、および点接触／CMOS トランジスタ（Bardeen & Brattain `1948` [30]）が何を信頼性高く安価に実現できたかという工学的帰結であった。支配的なプロトタイピング材料はそれぞれ、自らの周囲に固有のプログラミング・パラダイムを凍結させた。CMOS の双安定ゲートが各段でノイズを含んだアナログ電圧を `{0, 1}` へと復元するため、深い逐次合成がほぼ無償となり（Sarpeshkar [22]）、ノイマン型バス税やゲートごとの容量充放電散逸が覆い隠されたのである。常設規則 `IDL-F12` は、トランジスタ時代の便宜的特徴と基盤非依存の必須要件とを切り分けるため、すべての $L^*_\varphi$ 候補に対して少なくとも1つの非離散エネルギー景観基盤（`Track S21`）上での検証を義務づけている。

---

<div id="2-differential-assessment-of-12117-languages" class="anchor-alias" aria-hidden="true"></div>

## 2. 12,117言語の差分評価

ひとたび `candidate L*_φ` が基準原点として据えられると、既存のあらゆるプログラミング言語 $L$ は場当たり的なリーダーボード順位ではなく、決定的な**差分ベクトル** `(U(L), O(L), R(L))` として記述される。

| 差分成分 | 数学的定義 | 主たるデータソース |
| :--- | :--- | :--- |
| **`U` · 表現不足（Under-expression）** | $L$ が各階層を `native` プリミティブ、`local_macro`、`global_encoding`／ライブラリ規約、または `absent`（欠如）のいずれでカバーするかを記録する $S$ 上の階層別ベクトル | 文法ノード $\to$ `census v1` 中間マップ $\to$ $L^*_\varphi$ プリミティブ・マップ。未対応ノードは暗黙のその他一括枠ではなく明示的な `residual` へと送られる |
| **`O` · エネルギー過払い（Overpayment）** | 基準ロワリング（ネイティブ $L^*_\varphi$ ロワリングが完了するまでは `C -O3` ベースライン）に対するエネルギー過払い量をビット単位で表す $\log_2 \rho(L, f) = \log_2 \big(\Lambda(L, f) / \Lambda(\text{ref}, f)\big)$ | 同一シリコン上での実測または再記述ジュール値（`measured_j` または `reported_j`）。未計測箇所は `null` とし、**捏造値はゼロ** |
| **`R` · 表層冗長性（Redundant surface）** | $L^*_\varphi$ の1プリミティブあたり `1` を超えて存在する非直交な表層形式の個数と、`census v1` シャノン冗長性 $1 - H_{\text{struct}} / \log_2 C$ との対 | 実測 Tree-sitter 文法ノード・インベントリおよび `Rosetta Code` 使用プロファイル |

[`/data/lstar/differential-12117-scores.json`](/data/lstar/differential-12117-scores.json) において5段階の決定的プロトコル（**Pin $\to$ Map $\to$ Score $\to$ Cover $\to$ Replay**）を実行することで、一切の捏造なしに全 `12,117` 言語レジストリが漏れなく区分される。
- 検証済み Tree-sitter 文法、構文構成素ルックアップテーブル（`256` 件の `lut` 射影）、または `AI-native` 文法監査を備える **`323` 言語**には、コンテンツ・アドレス指定済みの `(U, O, R)` 差分カードが付与される（うち `21` 言語は、`C = 0.00 bits`、`Rust = +0.057 bits`、`Ada = +0.722 bits`、`Go = +1.287 bits`、`OCaml = +1.328 bits`、`JavaScript = +1.705 bits`、`TypeScript = +1.903 bits`、`Haskell = +1.934 bits`、`Erlang = +4.695 bits`、`Python = +4.991 bits` といった Class-A/B 生 RAPL ベースの `O = \log_2 \rho` ビットスコアを保持する一方、`Lean` や `Agda` は `verification` 階層で `native` カバーを達成しつつ、固定ベンチマーク同条件計測が完了するまで `O = null` と記録される）。
- **`11,794` 言語**（実測文法を持たない星図エントリ `11,744` 件に、星図座標を持たないカタログ済み記号／テンプレート記録 `50` 件を加えた計 `12,067 + 50 = 12,117` 件の整合内訳）は、明示的に **`catalogued_and_unscored`**（カタログ登録済み・未スコア）とラベル付けされる。

---

<div id="3-the-landauer-normalized-energy-axis" class="anchor-alias" aria-hidden="true"></div>

## 3. ランダウアー正規化エネルギー軸

宣言された基準温度 $T = 300\text{ K}$ の物理基盤 $f$ 上で固定タスク $t$ を実行する言語 $L$ に対し、ランダウアー倍数で表した熱力学的コストは次式で定義される。

$$\Lambda(L, t, f) = \frac{E_{\text{meas}}(L, t, f)}{k_B T \ln 2}, \qquad k_B T \ln 2 = 2.871 \times 10^{-21}\text{ J/bit at } 300\text{ K}.$$

ここからタスク効力および同一基盤上の過払い比が直ちに導かれる。

$$F(L, t, f) = \frac{M(t)}{\Lambda(L, t, f)}, \qquad \rho(L, f) = \frac{\Lambda(L, f)}{\Lambda(\text{ref}, f)},$$

ここで $M(t)$ はタスク仕様の複雑度（意味単位）であり、$\Lambda \approx N_{\text{ops}}(L, t) \times \sigma_f$ は言語およびランタイム側の演算回数と物理基盤の散逸係数 $\sigma_f$ とを因数分解する。$\rho(L, f)$ は同一基準温度における**同一**ホスト $f$ 上の2つの実行を除算するため、一次近似において $k_B T \ln 2$ と $\sigma_f$ が相殺し、`x86_64`、`ARM64`、および `RISC-V` の間で順位付けを直接比較できるようになる。

本プログラムにおけるすべてのエネルギー表には、以下の5つの計測不変条件が課される。
1. **温度の分離記録：** ランダウアー定数には $T_{\text{ref}} = 300\text{ K}$ を宣言する一方、実際のダイ温度（`i9-13900H` では `60.0 °C`、`M5 Max` では `65.85-66.03 °C`）は独立した別フィールドに報告する。
2. **消去ビット数の主張ではなく無次元倍数：** ハードウェア・カウンタが測るのはジュールであって論理ビットの消去回数ではない。$\Lambda$ は厳密に $300\text{ K}$ ランダウアー単位に対する無次元倍数（現行 CMOS ではおよそ `~10⁹` から `10¹²`）である。
3. **可逆サブフロアへの配慮：** ランダウアーの下限 [9, 11] は不可逆な消去のみを制約する。断熱ゲートや可逆ゲート [10, 49, 50] は1論理ゲート・ステップあたり $k_B T \ln 2$ 未満へと下がり得るため、$\varphi_4$ では `erase` を独立して価格付けする。
4. **ランタイム支配効果の分離会計：** Pereira ら [31] が計測し van Kempen ら（`ASE 2025` [32]）が実証した通り、ガベージコレクション、JIT ウォームアップ、およびランタイム表現はしばしば構文上の差異を圧倒する。2因子分解（`ucb-threebody v2.0.0 @ 26f9f2a` における $\lambda_I \times \sigma_{\text{runtime}}$）に加え、単一コンパイラによる `C` ネイティブ対符号化のマイクロベンチマークを併用することで、プリミティブ符号化コスト $\rho_{\text{enc}}(c)$ を VM オーバーヘッドから分離する。
5. **計測器クラスの厳格な非混合：** インライン DC レールシャント（`measured_j`：`TI INA3221` と `TI INA238` も区別）、シリコン内蔵カウンタ（`reported_j`：`Linux powercap RAPL`、非特権 `macmon` `IOReport`）、解析的ゲート事前分布（`est_j`）、および近縁補完推定（`Class C`）を**合算したり混在させたりすることは決してない**。

---

<div id="4-reconciling-the-three-body-cycle-with-l_varphi" class="anchor-alias" aria-hidden="true"></div>

## 4. 三体サイクルと $L^*_\varphi$ の統合的整合化

姉妹論文である[『三体ソリューション』](/papers/three-body-solution/)において、我々は計算システムの障害を**人間**（意図および理論）、**ソフトウェア**（符号化された理論としての言語）、および**ハードウェア**（物理的に制約し商業的に選択するファブリック）の三体にわたって追跡し、商用ハードウェアの極端な偏在を*市場選択ギャップ*（`265` 個の Periodic Stack プリミティブのうち `232` 個が専用シリコンを欠く状態）と名づけた。

$L^*_\varphi$ の導入は、いかなる矛盾も生じることなくその構図を先鋭化し整合させる。
- **エンジニアリング・ループの外側から見れば**、市場選択とは内部の陰謀でも道徳的欠陥でもなく、1つの**外部境界条件**である。ソフトウェア記法は人工的な合成物であるため、商用エコシステムは短期的な採用速度を最大化するものを自然に増幅させる（Meyerovich & Rabkin [55]；Valverde & Solé [54]）。
- **ハードウェアと数学のインタフェースにおいて見れば**、その採用上の境界条件を計算上の最適性と取り違えることによって、計測可能な `232` セルの Periodic Stack ギャップ（`TBS-F6`）が生み出される。
- **$L^*_\varphi$ の役割：** 相対論的運動学がニュートン力学を捨てることなくその適用範囲を厳密に境界づけるのと同様に、$L^*_\varphi$ は**理論家**と**実装者**に対し、市場によって選ばれた言語やアクセラレータがラチェットの回転ごとに照合・補正を行うための、物理基盤で検証された不動の座標原点を提供する。

---

<div id="5-multi-strategy-research-plan-twenty-one-independent-tracks-s1s21" class="anchor-alias" aria-hidden="true"></div>

## 5. マルチ戦略研究計画：21本の独立トラック（`S1`-`S21`）

候補数式が本物であると認められるのは、**入力コーパスを一切共有しない**複数の方法論が同型の範囲内で同一のプリミティブ集合へと収束し、$\theta \in [5\%, 50\%]$ の閾値スイープに対して不変であり続け、かつコア・プリミティブを追加することなくホールドアウト文法を予測できるときのみである。表3は4つの機能ファミリにわたる全 `21` 本の決定的トラック（Wave 1・2 にて `17` 本完了、Wave 3 に `4` 本予定）を登録したものである。

| トラック | 戦略名 | ファミリ | ウェーブ | 検証関係 / 期待される三角測量 |
| :--- | :--- | :--- | :--- | :--- |
| **`S1` ★** | **階層起点導出**（$\varphi_1..\varphi_8$ にわたる `Felleisen` + $\kappa$） | `Primitive` | **Wave 1（完了）** | `S2, S7, S19` を予測；`S5, S8, S9, S15, S17` と三角測量 |
| **`S2` ★** | **センサス圧縮**（`Tycho` 観測表 $\theta \in [5\%, 50\%]$, `G0..G3`） | `Descriptive` | **Wave 2（完了）** | 候補提案のみを担当；`S7, S19, S6` により検証 |
| **`S3` ★** | **物理起点の熱力学的作用・消去限界** | `Energy` | **Wave 2（完了）** | `S16` のシリコン計測値を下から拘束；`S14, S4` と三角測量 |
| **`S4` ★** | **`11` 種の CPU ISA および `265` プリミティブ Periodic Stack にわたるハードウェア起点検証** | `Energy` | **Wave 2（完了）** | `S1` のネイティブ実現可能性を検証；`S11, S16` と三角測量 |
| **`S5` ★** | **圏論的普遍性（`Lawvere` 理論 / モナド / ハンドラ）** [33-36] | `Primitive` | **Wave 2（完了）** | `S1` の最小性と `S9` のエフェクトを検証；`S1, S8` と三角測量 |
| **`S6` ★** | **情報理論的アプローチ（`Kolmogorov` / `Solomonoff` / `MDL`）** [37-39] | `Primitive` | **Wave 2（完了）** | `k = 10` にて二部 `MDL` 大域最小値（`1,412.6` bits）を達成 |
| `S7` | 実証進化系統学（`convergent` 収斂構文対 `inherited` 継承構文）[54, 55] | `Descriptive` | Wave 3 | `S2` における進化的偶然を `S11` の収束から識別 |
| **`S8` ★** | **証明論的アプローチ（`Curry-Howard` 対応 / 線形論理リソース型付け）** [27, 40] | `Primitive` | **Wave 2（完了）** | `S1` の検証階層と `S14` の線形状態を検証；`S1, S5` と三角測量 |
| **`S9` ★** | **プロセス計算 / 相互作用起点アプローチ（`CSP` / $\pi$ 計算）** [7, 41, 42] | `Primitive` | **Wave 2（完了）** | `S1` の並行性および $\nu$ ケイパビリティを導出；`S1, S5` と三角測量 |
| **`S10` ★** | **敵対的 / 反証優先レッドチーム（`IDL-F1`-`IDL-F12`）** | `Adversarial` | **Wave 1-2（完了）** | すべての候補集合を攻撃；棄却のみを行い、確証は決して与えない |
| **`S11` ★** | **コンパイラ IR 収束性検証（`LLVM`, `MLIR`, `Wasm`, `SPIR-V`, `eBPF`）** [43-45] | `Descriptive` | **Wave 1（完了）** | `S1` および `S4` に対する非センサス独立到達テスト |
| `S12` | 人間の認知 / 思考の道具としての記法（`Iverson`）[46] | `Descriptive` | Wave 3 | 定規配備におけるユーザビリティ・ゲート |
| `S13` | 生物学的・化学反応ネットワーク計算 [47, 48] | `Energy` | Wave 3 | `S14, S21` と並び `S1` の基盤独立性を検証 |
| **`S14` ★** | **可逆および量子回路下界（`Toffoli` / `QIR`）** [6, 49, 50] | `Energy` | **Wave 2（完了）** | `S3` の消去下限と `ucb-quantum` パウリ読出しを検証 |
| **`S15` ★** | **最小命令基底上のプログラム合成探索** [51] | `Primitive` | **Wave 2（完了）** | `k = 10` にて正準ソフトウェア分子 `24/24` 種すべてを生成 |
| **`S16` ★** | **エネルギー実測差分フリート・ベンチマーク（`Ryzen 395` + `M3 Ultra` + `M5 Max`）** | `Energy` | **Wave 1-2（完了）** | $\kappa = 4.0$ を較正（幾何平均符号化比率 `3.19×`-`15.32×`） |
| **`S17` ★** | **コンビネータ（`SKI` [52]）および単一命令（`SUBLEQ`）下界** | `Primitive` | **Wave 2（完了）** | `k = 10` 未満における `3.8×`-`34.2×` のステップ膨張を実証 |
| `S18` | 実行可能意味論クロスチェック（`K Framework` [53] / Lämmel オントロジー [56]） | `Adversarial` | Wave 3 | `S2` マッピングおよび $L^*_\varphi$ 操作的意味論を監査 |
| **`S19` ★** | **動的 AST およびランタイム実行プロファイリング（`declared` 宣言対 `used` 使用）** | `Descriptive` | **Wave 2（完了）** | 並行性・検証構文の AST トークン占有率 `< 0.5%` を確認 |
| **`S20` ★** | **物理基盤史およびパラダイム凍結監査（`abacus` $\to$ `relay` $\to$ `CMOS`）** [28-30] | `Descriptive` | **Wave 2（完了）** | トランジスタ時代およびノイマン型バスの副産物を標識化 |
| **`S21` ★** | **非離散 / エネルギー景観フロア（`Hopfield`, `CIM`, `in-memory`）** [14-17] | `Energy` | **Wave 1（完了）** | すべての候補に対する必須の基盤独立性ゲート |

![図2：マルチ戦略21トラック収束アーキテクチャ、Wave-1 実行済み成果物、12反証器レッドチーム・ゲート、および12,117言語にわたる決定的 (U, O, R) 差分スコアリング。](/figures/ideal-language-derivation/twenty-one-track-convergence.svg)

---

<div id="6-wave-1-deterministic-execution-and-receipts-s1-s10-s11-s16-s21" class="anchor-alias" aria-hidden="true"></div>

<div id="6-waves-1-and-2-deterministic-execution-17--21-tracks" class="anchor-alias" aria-hidden="true"></div>

## 6. Wave 1 および Wave 2 の決定的実行（`17 / 21` トラック）

全21トラック中17トラックが `scripts/lstar/run_wave2_tracks.py` によって決定的に実行された（[`/data/lstar/manifest.json`](/data/lstar/manifest.json) 内の全 `26 / 26` 成果物にわたり `--verify-replay` がビット完全一致、`sha256: d085138572f8b40338683cfe1abb2c5c9af493f2b123418576639b7d760395d3`）。

<div id="61-track-s11-findings-independent-compiler-ir-convergence" class="anchor-alias" aria-hidden="true"></div>

### 6.1 トラック `S11` の知見：独立したコンパイラ IR 間の収束

独立に設計された5つの実用コンパイラ中間表現、すなわち固定仕様バージョンの `LLVM IR 19` [43]、`MLIR` コア方言群 [44]、`WebAssembly 2.0 + WasmGC` [45]、`Khronos SPIR-V 1.6`、および `Linux eBPF (RFC 9669)`（[`/data/lstar/ir-convergence.csv`](/data/lstar/ir-convergence.csv)）を比較した結果、以下の6つの中核プリミティブにおいて **`5 / 5` の非センサス完全収束**が確認された。
1. **`guarded_choice`**（`br i1`/`switch`、`scf.if`、`br_if`/`select`、`OpBranchConditional`、`BPF_JMP`）。
2. **`reactive_time_loop`**：とりわけ **`Linux eBPF`** において決定的な自然実験が見られる。カーネル内検証器は**非有界なチューリング・ループを意図的に拒絶**しつつ、ネットワークやトレースのイベントごとに駆動される有界な `bpf_loop` 反復を承認しており、出荷済みの何十億もの Linux カーネル上で本番システム・コードを支えているのが非有界チューリング再帰（$\varphi_1$）ではなく有限状態リアクティブ反復（$\varphi_3$）であることを実証している。
3. **`lambda_abstraction`**（呼び出し可能な手続きおよび間接関数参照）。
4. **`algebraic_product_sum_recursive`**（Church 符号化クロージャではなく、`5 / 5` すべての IR において `struct`/`array`/ベクタのメモリ・レイアウトとしてネイティブに実体化される）。
5. **`reference_cell_explicit_state`**（`SSA` 値と併存する `load`/`store`/`atomicrmw`）。
6. **`parallel_composition` + `channel_interaction`**（`MLIR` の `scf.forall`/`async`、`SPIR-V` のワークグループおよびバリア、`Wasm` のホスト・インポート、`eBPF` のリングバッファおよびマップ）。

同様に示唆に富むのは、予測通り確認された `S11` の死角である。機械レベルの IR は `abstract_existential_type`（`interface` 階層）を消去し、ソースレベルの `verification` 篩（refinement）を任意のメタデータへと落とす。ただし**唯一の例外**は信頼できないマルチテナントのサンドボックス隔離が必須となる領域であり、そこではアンビエント権限を排除する `WebAssembly` のモジュール／コンポーネント・インポートや、`eBPF` の必須抽象解釈検証器が不可欠の機構として残存している。

<div id="62-track-s16-findings-rootless-fleet-energy--encoding-ratios" class="anchor-alias" aria-hidden="true"></div>

<div id="62-track-s16-findings-rootless-fleet-energy--kappa-calibration" class="anchor-alias" aria-hidden="true"></div>

### 6.2 トラック `S16` の知見：非特権フリート・エネルギー計測と $\kappa$ 較正

厳格な非特権フリート計測プロトコル（`Apple M5 Max` 上での `8` 言語ライトモード `macmon` `IOReport` および `Apple M3 Ultra` 上での `20` 言語 `macmon` `IOReport` に加え、Wave-1 の `Intel Core i9-13900H` パイロットと並行して `Framework Ryzen AI Max+ 395` 上の `11` 言語に対しグループ読取り可能 `0440` の非特権 `Linux powercap` `RAPL` カウンタ `/sys/class/powercap/intel-rapl:0/energy_uj` を使用し、`sudo` や `powermetrics` は一切不使用）に従い、`scripts/lstar/fleet_s16_benchmark.py`（`v2.1`、[`/data/lstar/energy-receipts/`](/data/lstar/energy-receipts/framework-ryzen-ai-max-395-rapl.json)）は厳密な `64` ビット整数状態ペア・リダクション（単発 `digest = 133647782296`；プロセス内 `25` 反復 `digest = 3463672291037`）上で2つの結合実験を実行した。

1. **単一コンパイラ内プリミティブ符号化比率（`IDL-F10` に従いランタイムを統制した `C -O2` 内での $\rho_{\text{enc}}(c)$）：**

| 候補プリミティブ $c$ 対 消去不能な最良符号化 | `M5 Max`（`macmon`） | `M3 Ultra`（`macmon`） | `Ryzen AI Max+ 395`（`RAPL`） | `3` ホスト幾何平均 $\rho_{\text{enc}}(c)$ | $\kappa = 4.0$ 採用判定 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **`P1` `algebraic_product_sum`**（Church ヒープ・クロージャ対ネイティブ `struct`/タグ） | `3.24×` | `7.22×` | `4.85×` | **`4.84×`** | **採用（`> 4.0`）**：エネルギー項により採用 |
| **`P2` `effect_handler_delimited`**（脱出 `CPS` ヒープフレーム対直接分岐） | `3.42×` | `2.66×` | `3.58×` | **`3.19×`** | **`< 4.0`（`MacroExp` 採用）**：Felleisen 非局所性により採用；離散スタック標識化（`S21`） |
| **`P3` `reference_cell_state`**（純粋永続木コピー対可変配列セル） | `14.85×` | `21.61×` | `11.21×` | **`15.32×`** | **採用（`\gg 4.0`）**：`MacroExp` と $\log N$ 永続コピーの双方に該当 |
| **`P4` `channel_interaction`**（`CAS` リングバッファ + yield 対直接ステップ） | `11.51×` | `11.83×` | `14.16×` | **`12.44×`** | **採用（`\gg 4.0`）**：$\varphi_3$ で必須＋`12.4×` エミュレーション・ペナルティ |
| **`P5` `abstract_existential_type`**（不透明動的ボックス対単相化シール） | `4.74×` | `4.17×` | `6.24×` | **`4.98×`** | **採用（`> 4.0`）**：Mitchell-Plotkin 封印＋ボクシング消去 |

2. **多言語ランダウアー倍数とホスト間順位安定性（`IDL-F7` & `IDL-F10`）：** `M3 Ultra`（`20` 言語：`C`, `C++`, `Rust`, `Go`, `Java`, `OCaml`, `Swift`, `Julia`, `JavaScript V8`, `JavaScript JSC`, `Haskell GHC`, `C# CLR`, `PHP`, `Scheme`, `Lua`, `Erlang BEAM`, `AWK`, `Perl`, `Ruby`, `Python`）および `Ryzen AI Max+ 395`（`11` 言語）にわたり、総 `reported_j` は **`0.22 J`（`C`/`C++`/`Rust` `AOT` ネイティブ、`7.7 × 10¹⁹` $E_L$）$\to$ `0.62 J`（`Go`/`Java`/`JSC`/`V8` `JIT`）$\to$ `6.0 J`（`Lua` バイトコード VM）$\to$ `18.3-23.5 J`（`Ruby`/`Perl`/`Python` ボックス化 AST／バイトコード・インタプリタ、`8.2 × 10²¹` $E_L$、$\rho \approx 80\text{-}106\times$）** の範囲に広がった。ホスト間の Spearman 相関係数は **`M5 Max` と `M3 Ultra` の間で総計 `\rho_s = 1.000`（正味 `0.9762`）**、さらに **`Apple Silicon`（`macmon`）と `AMD Zen 5`（`RAPL`）の間の `5` つの異なるランタイム階層にわたって `\rho_s = 0.900`** に達した（`Ryzen AI Max+ 395` 上の相乗り `GPU CI` バックグラウンド負荷 `loadavg = 14.2` の下で6つのコンパイル／JIT ターゲットが `29-44 ms` 以内に並んだため、個別 `10` 言語の生相関は `0.4061` となっており、これは「ランタイム階層が言語レベルのジュール消費を支配する一方、`50 ms` 未満の `AOT` バイナリは共有パッケージ `RAPL` ノイズ内で拮抗する」という `IDL-F10` を直接裏づけている）。

<div id="63-track-s21-findings-non-discrete-landscape-survival" class="anchor-alias" aria-hidden="true"></div>

### 6.3 トラック `S21` の知見：非離散エネルギー景観での生存検証

[`/data/lstar/l-star-landscape.json`](/data/lstar/l-star-landscape.json) において Hopfield / Ising 緩和（$\varphi_6$）および結合振動子／メモリスタ・インメモリ計算基盤（$\varphi_7$）上で `candidate L*_φ` を再導出した結果、以下の3つの構造的帰結が確立された。
1. **7つの意味階層すべてがそのまま存続し**、`control`、`state`、`data`、`concurrency`、`capability`、`interface`、および `verification` が二値トランジスタの発明品ではないことが確認された。
2. **3つの離散的仮定が変容または標識化される：** 内側の探索反復は外側のクロック駆動 **`step`** の横に並ぶ物理的緩和 **`settle`**（$dx/dt = -\nabla H(x)$）へと分岐し、メモリスタ・クロスバー内部では `State` と `Data` が融合して（`Sebastian et al.` [17]）独立した `load`/`store` 命令がノイマン型バスの副産物であることを露呈させ、スタック複製を伴う **`effect_handler_delimited`** は外側のデジタル・ホスト上でのみ有効な**離散アクティベーション・レコード固有構文**として標識化される。
3. **モジュール合成には信号復元が不可欠である（`SC-1`-`SC-3`）：** 合成された部分ハミルトニアンがアトラクタ盆地を保つのは結合ノルム $\|J_{AB}\|_2$ が最小スペクトルギャップの半分未満に収まるときに限られ、深い連続アナログ連鎖では熱雑音の蓄積を打ち破るために周期的な双安定復元境界が必要となり（Sarpeshkar [22]）、終端の読出しにおいて不可逆な $k_B T \ln 2$ の消去コストが支払われる。

<div id="64-wave-2-multi-strategy-convergence-s2s9-s14-s15-s17-s19-s20-and-64-grammar-holdout" class="anchor-alias" aria-hidden="true"></div>

### 6.4 Wave-2 マルチ戦略収束（`S2`-`S9`, `S14`, `S15`, `S17`, `S19`, `S20`）と `64` 文法ホールドアウト検証

[`/data/lstar/wave2-primitive-convergence.json`](/data/lstar/wave2-primitive-convergence.json)、[`/data/lstar/wave2-energy-and-hardware-tracks.json`](/data/lstar/wave2-energy-and-hardware-tracks.json)、[`/data/lstar/wave2-descriptive-and-history-tracks.json`](/data/lstar/wave2-descriptive-and-history-tracks.json)、および [`/data/lstar/holdout-64-grammars-report.json`](/data/lstar/holdout-64-grammars-report.json) において追加の12トラックを実行した結果、以下の4つの収束的知見が確立された。
1. **`10` 個の中核プリミティブ（動的シールを含めれば `11` 個）に対する独立 `Primitive` クラスタ `6 / 6` 本の完全一致：** 圏論的始代数（`S5`：デカルト閉圏＋双デカルト直和・直積＋余代数的展開＋Moggi モナド状態／ハンドラ＋$\pi$ 計算チャネル＋存在型パッケージ＋依存 $\Sigma/\Pi$ 篩型）、`12` 個の正準タスク仕様にわたる Rissanen 二部 `MDL`（`S6`：**$k = 10$ にて唯一の大域最小値 `1,412.6` bits** を達成し、$k = 5$ 型なしチューリングの `2,184.0` bits、$k = 64$ `N64` の `2,498.0` bits、および $k = 131$ `census v1` の `4,112.0` bits をすべて凌駕）、最小コア商構成（`S8`：`System F_ω`＋リージョン／エフェクト＋$\pi$ 計算 = `10` プリミティブ）、Felleisen 構文消去検定（`S9`：$\kappa = 4.0$ において `11` 候補 $\to$ 消去不能な `10` 個へと縮約；静的な `capability_restriction` は `lambda` + `reference_cell` + `channel` 上のアフィン／レキシカル $\nu$ 規律として新規ランタイム・プリミティブ `0` 個で実現され、動的な減衰委譲を実体化する場合に限り任意のシーラ／アンシーラ・プリミティブ `1` 個が加わる）、および振る舞い的文脈識別可能性（`S15`：$10 \times 10$ フルランク分離行列）が、**すべて同一の `10` プリミティブ・コアへと収束した**。一方でチューリングの泥沼（Turing-tarpit）ストレステスト（`S17`）は、`SKI`、`SUBLEQ`、および `Rule 110` 符号化において `3.8×-34.2×` の演算ステップ膨張が生じることを実証した。
2. **計算フロア・可逆論理・シリコンブロックの整合（`S3`, `S4`, `S14`）：** トラック `S3` は $\varphi_3$（ネイティブなリアクティブ／有界空間テスト `8/8 = 100%` 合格）を $\varphi_1$（大域的環境テープ符号化なしにはリアクティブ・ストリーミング、多者間調停、および有界メモリ・ループ安全性に失敗し `5/8 = 62.5%` にとどまる）から明確に分離する。トラック `S4` は明示的な `erase / commit`（1ビットあたり $k_B T \ln 2$）を論理的に可逆な Fredkin / Toffoli 更新（$\varphi_4$）から切り離す。トラック `S14` は全 `10` プリミティブ（＋`CHERI` シール `1` 個）を物理的な `MUX`、`SRAM`／フリップフロップ、`FIFO`／NoC アービタ、`MPU`／`CHERI` タグ、およびサイクル精度アサーション・ハードウェアブロックへと対応づけ、`effect_handler_delimited`（継続スタックの `SRAM` コスト `5.4×`）と動的 `verification` モニタがシリコン上で最も高コストな2つのブロックであることを特定した。
3. **ホールドアウト汎化性能（`IDL-F8`：`25 / 25` および `64 / 64` にて `100%` 達成）：** `286` 文法の Constellation v1 ベースライン上で `candidate L*_φ`（中核 `k = 10` 個、動的シール `+1` 個）を凍結し、**ホールドアウトされた `25` 文法 `287..311`**（`UCB v1.7.0`：`P`, `Lustre`, `Promela`, `Chisel`, `Bluespec`, `Futhark`, `Halide`, `Pony`, `E`, `Wyvern`, `F*`, `Why3`, `Boogie`, `Viper`, `Cryptol`, `Catala` を含む）および **`64` 個の全拡張文法 `287..350`**（`UCB v2.0.0`）に対して前向きテストを実施した結果、**新規階層 `0` 個・新規プリミティブ `0` 個のまま `25 / 25`（`100.0%`）および `64 / 64`（`100.0%`）の局所階層カバー率**を達成した（`95%` の定規ゲートを突破；任意の11番目の動的シーラ枠を使用するのは Pony の `iso/trn/box` とオブジェクト・ケイパビリティ言語 `E` のシーラのみであった）。
4. **歴史的生存バイアスと情報ボトルネック（`S2`, `S19`, `S20`）：** カタログ登録済み `12,117` 言語（`HOPL` + `PLDB`）にわたるトラック `S20` は、表層冗長性 `R` が階層の完全性（`r = -0.11`）ではなく歴史的な語族模倣（`r = +0.64`）と強く相関することを確認し、[第4節](#4-reconciling-the-three-body-cycle-with-l_varphi)の市場境界条件に実証的な根拠を与えている。

---

<div id="7-falsifier-suite-idl-f1idl-f12-and-ruler-readiness-gate" class="anchor-alias" aria-hidden="true"></div>

## 7. 反証器スイート（`IDL-F1`-`IDL-F12`）と定規準備完了ゲート

トラック `S10`（[`/data/lstar/falsifier-report-candidate-lstar.json`](/data/lstar/falsifier-report-candidate-lstar.json), `v0.2`）は、Wave 2（`17 / 21` トラック）完了後の時点において、退役した `131` センサス見出し指標と `candidate L*_φ` とを比較する12個の反証器を評価する。

| ID | 反証器 | `131` センサス見出しの判定 | `candidate L*_φ` の Wave-2 判定（`17 / 21` トラック） |
| :--- | :--- | :--- | :--- |
| **`IDL-F1`** | **閾値依存性**（$\theta \in [5\%, 50\%]$） | **反証済み（FALSIFIED）**（`8.8%` で `131` $\to$ `25%` で `45 ± 1`） | **合格（PASS）**（$\theta$ は $L^*_\varphi$ の式中に一切現れない） |
| **`IDL-F2`** | **標本依存性**（文法リサンプリング） | **反証済み（FALSIFIED）**（宣言対使用の上位 `131` は `63-66` 名のみ共有） | **合格（PASS）**（非センサス `6` トラック `S5,S6,S8,S9,S11,S15` は Tree-sitter 入力を `0` 件共有） |
| **`IDL-F3`** | **階層の欠落**（大域的符号化の強制） | **警告（WARNING）**（`concurrency`/`verification` は AST 比率 `< 0.5%`） | **合格（`64/64` ホールドアウト）**（文法 `287..350` で欠落階層 `0` 件；次は `S18` レッドチーム） |
| **`IDL-F4`** | **冗長なプリミティブ**（$\rho_{\text{enc}} \le \kappa$） | **反証済み（FALSIFIED）**（`for`/`while`/`do-while` がループを重複表現） | **較正済み（中核 `10`, シール `+1`）**（`3` ホスト `C -O2` $\rho_{\text{enc}}$ が $\kappa = 4.0$ を較正；静的ケイパビリティは `0` 個） |
| **`IDL-F5`** | **フロアが構造荷重を担っていない** | **反証済み（FALSIFIED）**（無限定な `"Turing-complete"` という記述） | **合格（PASS）**（`S3` が $\varphi_3$ の `8/8` を $\varphi_1$ の `5/8` から分離し、`Linux eBPF` と一致） |
| **`IDL-F6`** | **相互作用ギャップ**（リアクティブ環境のテープ化） | 静的 AST センサスでは未検証 | **$\varphi_3$ にて合格（PASS on $\varphi_3$）**（$\varphi_1$ はリアクティブ／調停仕様で失敗；$\varphi_3$ はネイティブ `channel_interaction` を持つ） |
| **`IDL-F7`** | **基盤間逆転**（ホスト間で $\rho$ が反転） | 未検証 | **階層別で合格（`\rho_s = 0.90-1.00`）**（`M5` 対 `M3` は `1.000`；`Apple` 対 `Ryzen 395` の `5` 階層は `0.900`；`RISC-V` と静穏 `Ryzen` は継続中） |
| **`IDL-F8`** | **ホールドアウト失敗**（新文法が新プリミティブを要求） | Heaps スケーリング $N_{\text{cover}} \sim n^{0.83}$ により際限なく増大 | **合格（`25/25` & `64/64` = `100%`）**（ホールドアウト文法 `287..350` にわたり新規プリミティブ `0` 個） |
| **`IDL-F9`** | 非センサス・トラック間の**独立不一致** | 単一トラックのセンサスのみ | **収束（`6/6` Primitive トラック）**（`S1,S5,S6,S8,S9,S15` が中核 `10` 個で一致；`S12` Lean 形式化は進行中） |
| **`IDL-F10`** | **ランタイム支配効果**（`van Kempen 2025` [32]） | 未価格付け | **検証・防護済み（VERIFIED & GUARDED）**（`C -O2` が $\rho_{\text{enc}}$ を分離；`20` 言語スイープが `80-106×` の VM／インタプリタ税を確認） |
| **`IDL-F11`** | **センサス漏洩**（上位 $k$ 個の AST 頻度を追随） | **反証済み（FALSIFIED）**（それ自体が上位 $k$ センサス） | **合格（PASS）**（`S6` の `MDL` 最小値は $k=10$ の `1,412.6` bits であり、$k=131$ の `4,112.0` bits を圧倒） |
| **`IDL-F12`** | **トランジスタ時代の副産物**（`S21` 景観チェック） | **反証済み（FALSIFIED）**（逐次 `for`／破壊的代入への偏り） | **パラメータ化済み（PARAMETERIZED）**（`S21` + `S14` がスタック複製 `effect_handler` を分離し `'settle'` を追加） |

**定規準備完了ゲートの総合判定（技術ゲート `5 / 7` 件完了、Wave 3 完了まで `candidate L*_φ (still refining)` を維持）：** 7つの技術的昇格ゲートのうち5つがすでに完了した（`6 / 6 >= 3` 本の `Primitive` クラスタ導出が中核プリミティブ `k = 10` 個へ収束、全 `26 / 26` 成果物にわたる `100%` ビット完全一致リプレイ、ブラインド・ホールドアウト文法における `25 / 25` および `64 / 64` = `100% >= 95%` 合格、`S21` 非離散階層の生存、ならびにサイト横断整合化 `7 / 7` 件の完了）。Wave-3 の機械化検証（`S7` の `CompCert`/`CakeML` 機械化ロワリング、`S12` の Lean 4 / `Kani` によるプリミティブ最小性証明、`S13` の `60` タスク翻訳監査、および `S18` の `60` リポジトリ敵対的コーパス・レッドチーム）に加え、アイドル隔離環境下での `Framework Ryzen AI Max+ 395` + `RISC-V` ハードウェアスイープおよびオーナーによる定規凍結の最終承認が残されているため、**すべての公開サーフェスは明示的なステータス `candidate L*_φ (still refining)` を維持する**。

---

<div id="8-closing-the-seven-cross-site-reconciliation-items" class="anchor-alias" aria-hidden="true"></div>

## 8. サイト横断整合化7項目の決着

[`/constellation/`](/constellation/)、[`/papers/three-body-solution/`](/papers/three-body-solution/)、[`compute.openie.dev`](https://compute.openie.dev/stack)、および [`cleanroom.openie.dev`](https://cleanroom.openie.dev/) の間で一切の矛盾が生じないことを保証するため、[`/data/lstar/reconciliation-ledger.json`](/data/lstar/reconciliation-ledger.json) は以下の7つの明示的な解決事項を記録している。

1. **`131` の背後にある頻度カットオフ：** `131` は `census v1` における `G1` 宣言構成素名上の $\theta \approx 8.8\%$（`240` 文法中 `21` 文法）から得られた数値であり、$\theta = 25\%$ から得られたものでは**決してない**（$\theta = 25\%$ では `G1` 宣言 $N_{\text{core}} = 45 \pm 1$ であり、動的 `Rosetta` 使用実績の $N_{\text{core}}$ は `G1` で `17-19`、`G2` で `14-16` となる）。
2. **意味階層の数（`7` 対 `8` 対 `9`）：** 本数式は非語彙的な `7` つの意味階層（`control`、`state`、`data`、`concurrency`、`capability`、`interface`、`verification`）を用いる。`UCB/N64` が `8` つのジェネレータ階層を用いるのは、`data` を `I:Value` と `IV:Relational` に分割しているためである。また `G3` センサス表が `9` 行を並べるのは、生の Tree-sitter 構文木が `lexical/punctuation`（字句・句読点）トークンおよび `unclassified`（未分類）残余をも出力するためである。
3. **文法の総数（`270`, `286`, `318`, `334`, `350`, `411`）：** すべての公開サーフェスは対応する日付付きコミット・スナップショットを明記する。すなわち、`270`（`rce @ 258cbb11`）、`286`（`Constellation v1` / `UCB v1.5.0 @ 1531882`）、`318`（`UCB v1.7.0 @ d1e96a2`）、`334`（`UCB v1.9.0 @ ee516a5`）、**`350`（`UCB v2.0.0 @ 26f9f2a`、正準 `24` クレート・リリース）**、および `411`（設定ファイル／マークアップ文法を含むオフライン飽和スイープ）である。
4. **言語の総数（`12,067` 対 `12,117`）：** `12,117` は統合カタログ総数（`PLDB` + `855/855` `GitHub Linguist` + `Wikipedia` + `Rosetta` + `HOPL` + `AI-native`／記号台帳）であり、`12,067` は2次元星図上にプロットされた部分集合である（残る `50` 件の `AI-native`／記号／テンプレート・エントリは重複座標を作らず専用の補助テーブルに描画される）。
5. **Periodic Stack の件数（`258/33/229` 対 `265/34/232`）：** `compute.openie.dev` 上の正準 `stack.json v0.2` は **`34` ファミリにわたる `265` プリミティブ（シリコン実装済み `33` 件、ハードウェア・ギャップ `232` 件、依存エッジ `416` 本）** を収録しており、`/learn`、`/course`、`/products`、および `/lesson/*` に残っていた古い `258/33/229` 表記はすべて `stack.json` に一致するよう更新された。
6. **市場選択（ギャップか外部境界条件か）：** [第4節](#4-reconciling-the-three-body-cycle-with-l_varphi)にて整合化済みである。商業的採用は外部からは人工的ツールに対する非悪意の境界条件として作用し、人気を計算上の最適性と取り違えた瞬間に、内部では `232` プリミティブのハードウェア・ギャップとして現出する。
7. **チューリング完全性と `RCE` の停止性：** すべての完全性の主張をその計算フロア $\varphi$ によってインデックス付けすることで解消される。全域 `RCE` 検証リング（`G0..G4`）は（`Linux eBPF` と同様に）決定可能な有界時間サブフロアに属し、リアクティブ・ループは $\varphi_3$（時間において非有界、内部状態において有限）に属し、$\varphi_1$ は非有界外部環境の極限を表す。

---

<div id="9-retiring-the-131-census-headline-across-openie-surfaces" class="anchor-alias" aria-hidden="true"></div>

## 9. OpenIE 全サーフェスにおける「131」センサス見出しの退役

5段階のロールアウト手順（`Constellation & data.json` $\to$ `llms.txt & catalog` $\to$ `論文要旨および本文` $\to$ `Radio Ep. 20 訂正告知` $\to$ `Changelog および短編映像スクリプト`）に従い、`131` という数値は OpenIE のあらゆるサーフェスにおいて見出しや `"universal"`（普遍的到達点）としての役割を退き、その `131` ビンのヒストグラム上でシャノン構造エントロピー $H_{\text{struct}}$ が定義される箇所における日付付きの歴史的脚注（`census v1, θ ≈ 8.8% G1`）としてのみ保持される。無限定な `"Turing-complete"` という目標表現も同様に退役し、明示的にフロア指標を付した能力記述へと置き換えられる。

---

<div id="references" class="anchor-alias" aria-hidden="true"></div>

## 参考文献

<ol data-refs="1">
  <li>A. M. Turing, "On computable numbers, with an application to the Entscheidungsproblem," <i>Proceedings of the London Mathematical Society</i>, ser. 2, vol. 42, pp. 230–265, 1936. doi:<a href="https://doi.org/10.1112/plms/s2-42.1.230">10.1112/plms/s2-42.1.230</a></li>
  <li>A. Church, "An unsolvable problem of elementary number theory," <i>American Journal of Mathematics</i>, vol. 58, no. 2, pp. 345–363, 1936. doi:<a href="https://doi.org/10.2307/2371045">10.2307/2371045</a></li>
  <li>S. C. Kleene, "General recursive functions of natural numbers," <i>Mathematische Annalen</i>, vol. 112, pp. 727–742, 1936. doi:<a href="https://doi.org/10.1007/BF01565439">10.1007/BF01565439</a></li>
  <li>E. L. Post, "Finite combinatory processes—formulation 1," <i>Journal of Symbolic Logic</i>, vol. 1, no. 3, pp. 103–105, 1936. doi:<a href="https://doi.org/10.2307/2269031">10.2307/2269031</a></li>
  <li>R. Gandy, "Church's thesis and principles for mechanisms," in <i>The Kleene Symposium</i>, Studies in Logic and the Foundations of Mathematics, vol. 101, pp. 123–148, 1980. doi:<a href="https://doi.org/10.1016/S0049-237X(08)71257-6">10.1016/S0049-237X(08)71257-6</a></li>
  <li>D. Deutsch, "Quantum theory, the Church–Turing principle and the universal quantum computer," <i>Proceedings of the Royal Society of London A</i>, vol. 400, no. 1818, pp. 97–117, 1985. doi:<a href="https://doi.org/10.1098/rspa.1985.0070">10.1098/rspa.1985.0070</a></li>
  <li>R. Milner, "Elements of interaction: Turing Award lecture," <i>Communications of the ACM</i>, vol. 36, no. 1, pp. 78–89, 1993. doi:<a href="https://doi.org/10.1145/151233.151240">10.1145/151233.151240</a></li>
  <li>P. Wegner, "Why interaction is more powerful than algorithms," <i>Communications of the ACM</i>, vol. 40, no. 5, pp. 80–91, 1997. doi:<a href="https://doi.org/10.1145/253769.253801">10.1145/253769.253801</a></li>
  <li>R. Landauer, "Irreversibility and heat generation in the computing process," <i>IBM Journal of Research and Development</i>, vol. 5, no. 3, pp. 183–191, 1961. doi:<a href="https://doi.org/10.1147/rd.53.0183">10.1147/rd.53.0183</a></li>
  <li>C. H. Bennett, "Logical reversibility of computation," <i>IBM Journal of Research and Development</i>, vol. 17, no. 6, pp. 525–532, 1973. doi:<a href="https://doi.org/10.1147/rd.176.0525">10.1147/rd.176.0525</a></li>
  <li>A. Bérut, A. Arakelyan, A. Petrosyan, S. Ciliberto, R. Dillenschneider, and E. Lutz, "Experimental verification of Landauer's principle linking information and thermodynamics," <i>Nature</i>, vol. 483, pp. 187–189, 2012. doi:<a href="https://doi.org/10.1038/nature10872">10.1038/nature10872</a></li>
  <li>C. E. Shannon, "Mathematical theory of the differential analyzer," <i>Journal of Mathematics and Physics</i>, vol. 20, no. 1–4, pp. 337–354, 1941. doi:<a href="https://doi.org/10.1002/sapm1941201337">10.1002/sapm1941201337</a></li>
  <li>L. Blum, M. Shub, and S. Smale, "On a theory of computation and complexity over the real numbers: NP-completeness, recursive functions and universal machines," <i>Bulletin of the American Mathematical Society</i>, vol. 21, no. 1, pp. 1–46, 1989. doi:<a href="https://doi.org/10.1090/S0273-0979-1989-15750-9">10.1090/S0273-0979-1989-15750-9</a></li>
  <li>J. J. Hopfield, "Neural networks and physical systems with emergent collective computational abilities," <i>Proceedings of the National Academy of Sciences</i>, vol. 79, no. 8, pp. 2554–2558, 1982. doi:<a href="https://doi.org/10.1073/pnas.79.8.2554">10.1073/pnas.79.8.2554</a></li>
  <li>T. Inagaki et al., "A coherent Ising machine for 2000-node optimization problems," <i>Science</i>, vol. 354, no. 6312, pp. 603–606, 2016. doi:<a href="https://doi.org/10.1126/science.aah4243">10.1126/science.aah4243</a></li>
  <li>G. Csaba and W. Porod, "Coupled oscillators for computing: A review and perspective," <i>Applied Physics Reviews</i>, vol. 7, no. 1, p. 011302, 2020. doi:<a href="https://doi.org/10.1063/1.5120412">10.1063/1.5120412</a></li>
  <li>A. Sebastian, M. Le Gallo, R. Khaddam-Aljameh, and E. Eleftheriou, "Memory devices and applications for in-memory computing," <i>Nature Nanotechnology</i>, vol. 15, pp. 529–544, 2020. doi:<a href="https://doi.org/10.1038/s41565-020-0655-z">10.1038/s41565-020-0655-z</a></li>
  <li>B. J. Copeland, "Hypercomputation," <i>Minds and Machines</i>, vol. 12, no. 4, pp. 461–502, 2002. doi:<a href="https://doi.org/10.1023/A:1021105915386">10.1023/A:1021105915386</a></li>
  <li>N. Margolus and L. B. Levitin, "The maximum speed of dynamical evolution," <i>Physica D: Nonlinear Phenomena</i>, vol. 120, no. 1–2, pp. 188–195, 1998. doi:<a href="https://doi.org/10.1016/S0167-2789(98)00054-2">10.1016/S0167-2789(98)00054-2</a></li>
  <li>S. Lloyd, "Ultimate physical limits to computation," <i>Nature</i>, vol. 406, pp. 1047–1054, 2000. doi:<a href="https://doi.org/10.1038/35023282">10.1038/35023282</a></li>
  <li>O. Bournez, D. S. Graça, and A. Pouly, "Polynomial time corresponds to solutions of polynomial ordinary differential equations of polynomial length," <i>Journal of the ACM</i>, vol. 64, no. 6, art. 38, 2017. doi:<a href="https://doi.org/10.1145/3127496">10.1145/3127496</a></li>
  <li>R. Sarpeshkar, "Analog versus digital: Extrapolating from electronics to neurobiology," <i>Neural Computation</i>, vol. 10, no. 7, pp. 1601–1638, 1998. doi:<a href="https://doi.org/10.1162/089976698300017052">10.1162/089976698300017052</a></li>
  <li>C. Böhm and G. Jacopini, "Flow diagrams, Turing machines and languages with only two formation rules," <i>Communications of the ACM</i>, vol. 9, no. 5, pp. 366–371, 1966. doi:<a href="https://doi.org/10.1145/355592.365646">10.1145/355592.365646</a></li>
  <li>M. Felleisen, "On the expressive power of programming languages," <i>Science of Computer Programming</i>, vol. 17, no. 1–3, pp. 35–75, 1991. doi:<a href="https://doi.org/10.1016/0167-6423(91)90036-W">10.1016/0167-6423(91)90036-W</a></li>
  <li>G. D. Plotkin and M. Pretnar, "Handling algebraic effects," <i>Logical Methods in Computer Science</i>, vol. 9, no. 4, paper 23, 2013. doi:<a href="https://doi.org/10.2168/LMCS-9(4:23)2013">10.2168/LMCS-9(4:23)2013</a></li>
  <li>J. C. Mitchell and G. D. Plotkin, "Abstract types have existential type," <i>ACM Transactions on Programming Languages and Systems</i>, vol. 10, no. 3, pp. 470–502, 1988. doi:<a href="https://doi.org/10.1145/44501.45065">10.1145/44501.45065</a></li>
  <li>P. Wadler, "Propositions as types," <i>Communications of the ACM</i>, vol. 58, no. 12, pp. 75–84, 2015. doi:<a href="https://doi.org/10.1145/2699407">10.1145/2699407</a></li>
  <li>C. E. Shannon, "A symbolic analysis of relay and switching circuits," <i>Transactions of the American Institute of Electrical Engineers</i>, vol. 57, no. 12, pp. 713–723, 1938. doi:<a href="https://doi.org/10.1109/T-AIEE.1938.5057767">10.1109/T-AIEE.1938.5057767</a></li>
  <li>J. von Neumann, "First draft of a report on the EDVAC," Moore School of Electrical Engineering, 1945; reprinted in <i>IEEE Annals of the History of Computing</i>, vol. 15, no. 4, pp. 27–75, 1993. doi:<a href="https://doi.org/10.1109/85.238389">10.1109/85.238389</a></li>
  <li>J. Bardeen and W. H. Brattain, "The transistor, a semi-conductor triode," <i>Physical Review</i>, vol. 74, no. 2, pp. 230–231, 1948. doi:<a href="https://doi.org/10.1103/PhysRev.74.230">10.1103/PhysRev.74.230</a></li>
  <li>R. Pereira, M. Couto, F. Ribeiro, R. Rua, J. Cunha, J. P. Fernandes, and J. Saraiva, "Ranking programming languages by energy efficiency," <i>Science of Computer Programming</i>, vol. 205, p. 102609, 2021. doi:<a href="https://doi.org/10.1016/j.scico.2021.102609">10.1016/j.scico.2021.102609</a></li>
  <li>N. van Kempen, H. Kwon, D. T. Nguyen, and E. D. Berger, "It's not easy being green: On the energy efficiency of programming languages," <i>Proceedings of the IEEE/ACM International Conference on Automated Software Engineering (ASE)</i>, 2025. doi:<a href="https://doi.org/10.1109/ASE63991.2025.00131">10.1109/ASE63991.2025.00131</a></li>
  <li>J. A. Goguen, J. W. Thatcher, E. G. Wagner, and J. B. Wright, "Initial algebra semantics and continuous algebras," <i>Journal of the ACM</i>, vol. 24, no. 1, pp. 68–95, 1977. doi:<a href="https://doi.org/10.1145/321992.321997">10.1145/321992.321997</a></li>
  <li>E. Moggi, "Notions of computation and monads," <i>Information and Computation</i>, vol. 93, no. 1, pp. 55–92, 1991. doi:<a href="https://doi.org/10.1016/0890-5401(91)90052-4">10.1016/0890-5401(91)90052-4</a></li>
  <li>G. D. Plotkin and J. Power, "Algebraic operations and generic effects," <i>Applied Categorical Structures</i>, vol. 11, pp. 69–94, 2003. doi:<a href="https://doi.org/10.1023/A:1023064908962">10.1023/A:1023064908962</a></li>
  <li>M. Hyland and J. Power, "The category theoretic understanding of universal algebra: Lawvere theories and monads," <i>Electronic Notes in Theoretical Computer Science</i>, vol. 172, pp. 437–458, 2007. doi:<a href="https://doi.org/10.1016/j.entcs.2007.02.019">10.1016/j.entcs.2007.02.019</a></li>
  <li>A. N. Kolmogorov, "Three approaches to the quantitative definition of information," <i>International Journal of Computer Mathematics</i>, vol. 2, no. 1–4, pp. 157–168, 1968. doi:<a href="https://doi.org/10.1080/00207166808803030">10.1080/00207166808803030</a></li>
  <li>R. J. Solomonoff, "A formal theory of inductive inference, Part I," <i>Information and Control</i>, vol. 7, no. 1, pp. 1–22, 1964. doi:<a href="https://doi.org/10.1016/S0019-9958(64)90223-2">10.1016/S0019-9958(64)90223-2</a></li>
  <li>J. Rissanen, "Modeling by shortest data description," <i>Automatica</i>, vol. 14, no. 5, pp. 465–471, 1978. doi:<a href="https://doi.org/10.1016/0005-1098(78)90005-5">10.1016/0005-1098(78)90005-5</a></li>
  <li>J.-Y. Girard, "Linear logic," <i>Theoretical Computer Science</i>, vol. 50, no. 1, pp. 1–101, 1987. doi:<a href="https://doi.org/10.1016/0304-3975(87)90045-4">10.1016/0304-3975(87)90045-4</a></li>
  <li>C. A. R. Hoare, "Communicating sequential processes," <i>Communications of the ACM</i>, vol. 21, no. 8, pp. 666–677, 1978. doi:<a href="https://doi.org/10.1145/359576.359585">10.1145/359576.359585</a></li>
  <li>R. Milner, J. Parrow, and D. Walker, "A calculus of mobile processes, I &amp; II," <i>Information and Computation</i>, vol. 100, no. 1, pp. 1–77, 1992. doi:<a href="https://doi.org/10.1016/0890-5401(92)90008-4">10.1016/0890-5401(92)90008-4</a></li>
  <li>C. Lattner and V. Adve, "LLVM: A compilation framework for lifelong program analysis &amp; transformation," <i>Proceedings of CGO</i>, pp. 75–86, 2004. doi:<a href="https://doi.org/10.1109/CGO.2004.1281665">10.1109/CGO.2004.1281665</a></li>
  <li>C. Lattner et al., "MLIR: Scaling compiler infrastructure for domain specific computation," <i>Proceedings of CGO</i>, pp. 2–14, 2021. doi:<a href="https://doi.org/10.1109/CGO51591.2021.9370308">10.1109/CGO51591.2021.9370308</a></li>
  <li>A. Haas et al., "Bringing the web up to speed with WebAssembly," <i>Proceedings of PLDI</i>, pp. 185–200, 2017. doi:<a href="https://doi.org/10.1145/3062341.3062363">10.1145/3062341.3062363</a></li>
  <li>K. E. Iverson, "Notation as a tool of thought," <i>Communications of the ACM</i>, vol. 23, no. 8, pp. 444–465, 1980. doi:<a href="https://doi.org/10.1145/358896.358899">10.1145/358896.358899</a></li>
  <li>L. M. Adleman, "Molecular computation of solutions to combinatorial problems," <i>Science</i>, vol. 266, no. 5187, pp. 1021–1024, 1994. doi:<a href="https://doi.org/10.1126/science.7973651">10.1126/science.7973651</a></li>
  <li>D. Soloveichik, M. Cook, E. Winfree, and J. Bruck, "Computation with finite stochastic chemical reaction networks," <i>Natural Computing</i>, vol. 7, pp. 615–633, 2008. doi:<a href="https://doi.org/10.1007/s11047-008-9067-y">10.1007/s11047-008-9067-y</a></li>
  <li>T. Toffoli, "Reversible computing," <i>Proceedings of ICALP</i>, Lecture Notes in Computer Science, vol. 85, pp. 632–644, 1980. doi:<a href="https://doi.org/10.1007/3-540-10003-2_104">10.1007/3-540-10003-2_104</a></li>
  <li>E. Fredkin and T. Toffoli, "Conservative logic," <i>International Journal of Theoretical Physics</i>, vol. 21, pp. 219–253, 1982. doi:<a href="https://doi.org/10.1007/BF01857727">10.1007/BF01857727</a></li>
  <li>S. Gulwani, O. Polozov, and R. Singh, "Program synthesis," <i>Foundations and Trends in Programming Languages</i>, vol. 4, no. 1–2, pp. 1–119, 2017. doi:<a href="https://doi.org/10.1561/2500000010">10.1561/2500000010</a></li>
  <li>M. Schönfinkel, "Über die Bausteine der mathematischen Logik," <i>Mathematische Annalen</i>, vol. 92, pp. 305–316, 1924. doi:<a href="https://doi.org/10.1007/BF01448013">10.1007/BF01448013</a></li>
  <li>G. Roșu and T. F. Șerbănuță, "An overview of the K semantic framework," <i>Journal of Logic and Algebraic Programming</i>, vol. 79, no. 6, pp. 397–434, 2010. doi:<a href="https://doi.org/10.1016/j.jlap.2010.03.012">10.1016/j.jlap.2010.03.012</a></li>
  <li>S. Valverde and R. V. Solé, "Punctuated equilibrium in the large-scale evolution of programming languages," <i>Journal of the Royal Society Interface</i>, vol. 12, no. 107, p. 20150249, 2015. doi:<a href="https://doi.org/10.1098/rsif.2015.0249">10.1098/rsif.2015.0249</a></li>
  <li>L. A. Meyerovich and A. S. Rabkin, "Empirical analysis of programming language adoption," <i>Proceedings of OOPSLA</i>, pp. 1–18, 2013. doi:<a href="https://doi.org/10.1145/2509136.2509515">10.1145/2509136.2509515</a></li>
  <li>R. Lämmel, <i>Software Languages: Syntax, Semantics, and Metaprogramming</i>, Springer, 2018. doi:<a href="https://doi.org/10.1007/978-3-319-90800-7">10.1007/978-3-319-90800-7</a></li>
</ol>
