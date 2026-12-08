---
title: "ポストPOSIXシングルレベル・ストアと封じ込め型ケイパビリティ・カーネル：バイトストリーム逆直列化税と環境権限エージェントループの打破"
deck: "レガシーなバイトストリーム型オペレーティングシステムおよび環境シェル型エージェントラッパが逆直列化レイテンシとシリコンエネルギーを何桁も浪費する理由を診断し、形式検証済みマイクロカーネル・ケイパビリティ、ゼロコピー・シングルレベル・ストア、クラッシュアトミック・アリーナ、および事前割当型マイクロジュール準備金を5万行未満の信頼計算基盤の内部で統合する。"
lang: "ja"
source: "post-posix-single-level-store"
complete: true
---

<div id="post-posix-single-level-stores-and-contained-capability-kernels-breaking-the-byte-stream-deserialization-tax-and-ambient-authority-agent-loops" class="anchor-alias" aria-hidden="true"></div>

*改訂 e1f71e37、2026年12月1日。姉妹システム：[JouleOS](/products/jouleos/) · [Liquid Silicon](/liquid-silicon/)。データおよびコード：[research.openie.dev/data/](/data/)。*

> **2026年12月8日訂正。** 本論文が `Apple M3 Ultra` について示すエネルギー値は、1つのプロセスの中央処理装置（CPU）のエネルギーをオペレーティングシステムが推定したものであり、それ以外は含まない。そのように成り立たない値は撤回と記した。

<div id="abstract" class="anchor-alias" aria-hidden="true"></div>

## 要旨

2026年に出荷されているオペレーティングシステムは、構造的に妥協を抱えた2つの類型に分かれる。第1の類型である*過去・過去（Past-Past）*型の既存主流OS（`Linux`、Windows New Technology（`NT`）、macOSハイブリッドカーネル（`XNU`）、および `Android` であり、`1970-2015` 年のテレタイプ端末と回転磁気ディスクの前提に根ざす）は、構造化状態やニューラル重みをPortable Operating System Interface（`POSIX`）バイトストリーム仮想ファイルシステム（`VFS`）へ無理に通し、ユーザ識別子（`UID`）のもとで起動されたすべてのプロセスに資格情報とソケットに対する環境権限（ambient authority）を付与し、信頼計算基盤（`TCB`）の内部に `30M-60M` 行の特権 `C`/`C++` コードを抱え込み、物理的エネルギーを事後的な未計量事項として扱う。第2の類型である*過去・現在（Past-Present）*型の人工知能（`AI`）オペレーティング・ラッパ（`2023-2026` 年）は、この1970年代のカーネル基盤をそのまま温存した上で新たな危険を付け加える。すなわち、封じ込められていないエージェント・シェルモードを備えた開発者向けディストリビューションは確率的なクラウドモデルに環境 `POSIX` 権限を引き渡し、ユーザ空間の大規模言語モデル（`LLM`）システムコール・スケジューラは確率的な提案と決定的な実行の区別を崩壊させ（`Proposer == Disposer`）、クラウドのグラフィカル・ユーザ・インタフェース（`GUI`）ラッパは多段階の複利的なエラー率を伴いながらレガシーなボタンをクリックするためにデータセンターのワット時を浪費する。

本稿は、30年にわたるクリーンスレート・オペレーティングシステム研究（`seL4`、`CertiKOS`、`Hubris`、`Asterinas`、`HarmonyOS Next`、`Fuchsia`、`Twizzler`、`Singularity`、`Barrelfish`、およびStanford `Cinder`）を監査し、我々自身の初期のモノリシックRing-0 `Jamba-3B` カーネル実験（`ai-os`：`1.8` ギガバイトのモデルをRing 0内部に埋め込んだ結果、`1` メガバイトから `14` メガバイトへのカーネルヒープ膨張と文字列スキャンによる見せかけのセキュリティを引き起こした）の率直な工学的失敗を記録した上で、4層の **Quad-Stack** 統合アーキテクチャ（`seL4 Microkit 2.1.0` + `JouleOS` + `waiOS` + `JouleDB`）を提示する。Linux Running Average Power Limit（`RAPL`）下の物理Advanced Micro Devices（`AMD`）`Zen 5`、`XNU` Activity Monitor Unit（`AMU`）下の `Apple M3 Ultra`、および直流（`DC`）電力を測定するTexas Instruments（`TI`）レールシャント・モニタ（`INA238`）下の `NVIDIA`（`Blackwell` アーキテクチャ）`Jetson Thor` にわたり、`41,824 B` のHardware-Invariant Operating Substrate（`WAIOS`）シングルレベル・ストア（`SLS`）ゼロコピー第1版（`ZC1`）エクステントをインプレースで直接バインドすることにより、コールドの作用素ロード・レイテンシは `85.34-111.73 µs` から **`2.92-5.07 ns`（`22,029×-31,532×` の高速化、ヒープ割当 `0` バイト）** へと短縮される。同時に、発話ごとの `LLM` スケジューリングを `CinderReserveBank` によって統御されるケイパビリティ封じ込め型の `PreClassifier -> Tier-A` 単一命令複数データ（`SIMD`）4ビット・ルックアップテーブル（`LUT4`）`-> Tier-B` カスケードへ置き換えることにより、レイテンシは **`13.15×-15.69×`** 短縮され、`Jetson Thor` 上の物理 `TI INA238` `measured_j` は **`17.09×`（`9.466 J -> 0.554 J`）** 削減され、しかも `28,001` 行の `JouleOS` Ring-0カーネル（`TCB` 上限 `< 50,000` 行）への追加コード行数は **`+0` 行** に抑えられる。

**平易な言葉で**

1. 現代のコンピュータは依然として、構造化された知識やニューラルメモリのあらゆる断片を1970年代の紙テープ式バイトファイルであるかのように扱っている。わずか `42` キロバイトの作用素を使うためだけに、オペレーティングシステムは仮想ディスクからバイト列を読み出し、ユーザメモリへコピーし、ヒープ上に展開しており、`3` から `5` ナノ秒で済む処理に `85` から `112` マイクロ秒を費やしている（`22,000×-31,500×` 遅い）。
2. 近年の「`AI` オペレーティングシステム」は、秘密鍵やバッテリ電力への完全なアクセス権を与えたままクラウドモデルをユーザの端末内で暴走させるか、あるいは些細な動作をスケジュールするたびに巨大なニューラルネットワークを起動しており（`Proposer == Disposer`）、物理的なチップエネルギーを `9×` から `17×` 多く浪費している。
3. 小さな検証済みケイパビリティ・マイクロカーネル（`seL4` + `JouleOS`、`50,000` 行未満）を、ゼロコピー・シングルレベル・ストア（`WAIOS-SLS-ZC1`）、クラッシュアトミック永続アリーナ（`JOUARENA`）、および厳格なマイクロジュール銀行口座（`CinderReserveBank`）から分離することにより、エージェントは読取り専用のハードウェア隔離された保護ドメイン内部で `20-29 µs` の浮動小数点ゼロ推論を実行し、エネルギーまたはケイパビリティ権限枠が尽きた瞬間に決定的に停止する。

<div id="terms-and-evidence-labels" class="anchor-alias" aria-hidden="true"></div>

## 用語とエビデンスラベル

<ul id="terms">
<li>POSIX, VFS, UID, TCB, OS, IPC, ABI, API, GUI, HMI, UX, QML, CLI, BPE, ASCII, UTF, JSON, GGUF, FP6：Portable Operating System Interface、仮想ファイルシステム、ユーザ識別子、信頼計算基盤（または `seL4` ケイパビリティ再型付けにおけるスレッド制御ブロック）、オペレーティングシステム、プロセス間通信、アプリケーション・バイナリ・インタフェース、アプリケーション・プログラミング・インタフェース、グラフィカル・ユーザ・インタフェース、ヒューマン・マシン・インタフェース、ユーザ体験、Qt Modeling Language、コマンドライン・インタフェース、バイトペア符号化、American Standard Code for Information Interchange、Unicode変換形式（`UTF-8`）、JavaScript Object Notation、GPT-Generated Unified Format、およびFairphone 6モバイルターゲット（`FP6`）である</li>
<li>CPU, GPU, NPU, MCU, ISA, SIMD, FPU, AVX, NEON, RVV, DMA, IOMMU, ACPI, EAS, DMAR, DRHD, BDF, PASID：中央処理装置、グラフィックス処理装置、ニューラル処理装置、マイクロコントローラ・ユニット、命令セットアーキテクチャ、単一命令複数データ、浮動小数点演算ユニット、Advanced Vector Extensions（`AVX-512`）、Arm Advanced SIMD（`NEON`）、RISC-V Vector拡張、ダイレクトメモリアクセス、入出力メモリ管理ユニット、Advanced Configuration and Power Interface、Energy Aware Scheduling、DMA Remappingテーブル、DMA Remapping Hardware Unit Definition、バス・デバイス・ファンクションPCI識別子、およびProcess Address Space Identifierである</li>
<li>AI, LLM, AIOS, AAIOS, KV, OOM, LoC, LOC, OSTD, SIP, CRDT, CALM, RO, OOB, PIN：人工知能、大規模言語モデル、LLM Agent Operating System（Mei et al.）、Autonomous AI Operating System、キー・バリュー注意キャッシュ、メモリ枯渇フォルト、コード行数、Operating System Standard Library（Asterinas `Framekernel`）、Software-Isolated Process（`Singularity`）、競合フリー複製データ型、Consistency As Logical Monotonicity、読取り専用権限、境界外メモリアクセス、およびPolicy Invariant Number（`Proposer != Disposer` を強制する `PIN 1..6`）である</li>
<li>SLS, WAIOS, ZC1, WSLSZC01, JOUARENA, JSYN, LUT, LUT4, BPW, HV, Q24：シングルレベル・ストア、Hardware-Invariant Operating Substrate（`waiOS`）、ゼロコピー・エクステント形式v1（`WAIOS-SLS-ZC1`、ワイヤヘッダ `WSLSZC01`）、クラッシュアトミック永続ケイパビリティ・アリーナ、`JouleDB` Weight Synapseコンテナ（`JSYN-v1`）、ルックアップテーブル（`SIMD-LUT4`）、重みあたりビット数、ハイパーベクトル（`BinaryHV`）、および符号付き40.24固定小数点環である</li>
<li>PD, CDT, CNode, TCB, NVM, NIC, CI, SOSP, OSDI, ASPLOS, ATC, YOLO：保護ドメイン、ケイパビリティ派生木（Capability Derivation Tree）、ケイパビリティ・ノードテーブル、スレッド制御ブロック（`seL4` カーネルオブジェクト内）、不揮発性メモリ、ネットワーク・インタフェース・コントローラ、継続的インテグレーション、Symposium on Operating Systems Principles、Operating Systems Design and Implementation、Architectural Support for Programming Languages and Operating Systems、Annual Technical Conference、および非封じ込め環境権限エージェント実行（「You Only Look Once」シェルモード）である</li>
<li>SMMU, VT：Arm System Memory Management Unit（`SMMUv3`）およびVirtualization Technology for Directed I/O（`VT-d`）である</li>
<li>BLAKE3, SHA, XNU, AMU, RAPL, TI, INA238, DC, RAM, VRAM, DRAM, SRAM, NVMe, SLS-F1：`BLAKE3` 256ビット暗号学的ハッシュ、Secure Hash Algorithm（`SHA-256`）、macOSハイブリッドカーネル（`XNU`）、Apple Activity Monitor Unitエネルギーカウンタ、Running Average Power Limitオンチップ・エネルギーカウンタ、Texas Instruments（`INA238` 高精度デジタル電力モニタ）、直流、ランダムアクセスメモリ、ビデオRAM、動的RAM、静的RAM、Non-Volatile Memory Express、およびシングルレベル・ストア研究の反証条件プレフィックス（`SLS-F1` から `SLS-F6`）である</li>
<li>AMD, NVIDIA, AGX, ARM64, IBM, AS, NT, NEXT, PDP, USER, SAP, VM, WRITE, FP16, BF16, KB, MB, GB：Advanced Micro Devices、NVIDIAアクセラレーテッド・コンピューティング、Jetson `AGX` モジュールファミリ、64ビットArmアーキテクチャ、International Business Machines（`IBM AS/400` / `IBM i`）、Windows `NT`、`HarmonyOS NEXT`、Digital Equipment Corporation `PDP-11`、POSIX `$USER` アカウント環境変数、エンタープライズ基幹業務スイート（`SAP`）、Stage-2仮想マシン、`DMA` 書込み操作（`DMA_WRITE`）、16ビット浮動小数点、Brain Floating Point 16、キロバイト、メガバイト、およびギガバイトである</li>
</ul>

本研究におけるすべての定量的主張には明示的な情報源認識論ラベルが付与され、すべてのエネルギー測定値には直交する4つのテレメトリ区分（`measured_j ⊥ reported_j ⊥ est_j ⊥ unmetered`）のいずれかが付与され、区分の境界を越えて合算されることは決してない。

| ラベル | 認識論的適用範囲 |
|---|---|
| **予測**（`Projection`） | 明示されたワークロードまたは展開上の仮定を条件とする将来予測シナリオ |
| **企業報告**（`Company-reported`） | 独立した監査なしにベンダまたはディストリビューション作者が公表した製品仕様、コード行数、または性能指標 |
| **届出値**（`Filed`） | 公的な規制当局または政府監査への提出書類における法定開示値 |
| **文献 / 報告値**（`Literature / Reported`） | 外部著者によって報告された査読付き研究OSまたはベンチマーク測定値（`SOSP`、`OSDI`、`ASPLOS`、`EuroSys`、`arXiv`） |
| **実測**（`Measured`） | 再現可能な Open Interface Engineering リポジトリ（`waiOS`、`JouleOS`、`JouleDB`；`Signed Provenance · Self-Checked`）から得られた決定的計数、レイテンシ・トレース、またはハードウェア・エネルギー読取り値であり、`measured_j`（NVIDIA Jetson AGX Thor上の外部直流シャント `TI INA238`）、`reported_j`（AMD Zen 5上の `Linux RAPL` およびApple M3 Ultra上の `XNU AMU`）、`est_j`（解析的単位コストモデル）、および `unmetered`（`board_metered: false` でのコード行数、`CapDL` オブジェクト数、および `CALM` 収束検査）を厳格に分離する |

---

<div id="1-structural-diagnosis-of-past-past-and-past-present-operating-systems" class="anchor-alias" aria-hidden="true"></div>

## 1. 「過去・過去」型および「過去・現在」型オペレーティングシステムの構造的診断

<div id="11-five-silicon-strangling-abstractions-of-past-past-operating-systems-19702015" class="anchor-alias" aria-hidden="true"></div>

### 1.1 「過去・過去」型オペレーティングシステムのシリコンを窒息させる5つの抽象化（`1970-2015`）

主流の汎用オペレーティングシステム（`Linux`、`Windows NT`、`macOS/XNU`、および `Android`）は、`PDP-11` テレタイプ端末、単一コアスカラープロセッサ、およびミリ秒単位の磁気ディスク向けに設計された5つの基礎的抽象化を継承している。

1. **すべてはバイトストリーム・ファイルである（`VFS` 逆直列化税）。** 構造化テンソル、ケイパビリティ・スキーマ、および作用素グラフは、型付き永続メモリオブジェクトとしてネイティブに存在することができず、バイトファイル（`JSON`、`Protobuf`、`GGUF`）へと平坦化され、`NVMe -> Kernel Page Cache -> User Buffer` を跨いでコピーされ、`malloc` ヒープ上へと構文解析されなければならない。第1節から第4節で定量化するとおり、単一の `41,824 B`（`256 × 1024` `Block64`）ニューラル作用素を逆直列化する処理は、現代の `Zen 5`、`M3 Ultra`、および `Jetson Thor` ホストにおいて `85.34-111.73 µs` を要するのに対し、ケイパビリティ・マップされたシングルレベル・ストアでは **`2.92-5.07 ns`** で完了する。すなわち **`22,029×-31,532×` のコールドバインド税**が課されている（`Measured`）。
2. **環境権限（`UID == Root-of-User-World`）。** 標準的な `POSIX` 任意アクセス制御のもとでは、`$USER` 権限で起動されたすべての子スクリプト、パッケージインストール・フック、またはコーディング・エージェントが、`~/.ssh` 鍵、クラウドAPIトークン、ブラウザのセッション・データベース、および外部向けネットワークソケットを読み取る環境権限をそのまま継承する [1]。
3. **特権モノリシック肥大化（`30M-60M` 行の `C`/`C++` `TCB`）。** デバイスドライバ、ファイルシステム、ネットワークスタック、および `ioctl` マルチプレクサが、数ギガバイト規模のベンダ製ユーザ空間アクセラレータ・ランタイムと並んでRing 0内部で実行されるため、エンドツーエンドの形式検証は不可能な領域に追いやられている。
4. **熱力学的盲目性。** 物理的なエネルギー消費は、整数マイクロジュール単位で計量・細分化・保存・暗号署名されるのではなく、粗い `ACPI` 電力状態や発見的な `EAS` タスク配置の背後に隠蔽されている。
5. **ベンダ横断の数値ドリフト。** 固定されていないスレッドスケジュールによる浮動小数点リダクションは、`AVX-512`、`NEON`、および `RVV` ホスト間で暗黙のうちに乖離し、状態マシン・リプレイおよび検証可能な計算レシートを破綻させる（[`/papers/numeric-regime-reconciliation/`](/papers/numeric-regime-reconciliation/)）。

<div id="12-three-traps-of-past-present-agent-operating-wrappers-20232026" class="anchor-alias" aria-hidden="true"></div>

### 1.2 「過去・現在」型エージェントOSラッパの3つの罠（`2023-2026`）

近年の「AIファースト」を掲げるオペレーティング環境は、`POSIX` 基盤には手を付けないまま開発者や企業のワークフローを近代化しようと試み、結果として3つの明確な故障モードを生み出している。

- **罠 A · 独自設定の環境シェル・ラッパ（`Omarchy v4 "Quattro"` 系譜）。** `Omarchy`（`Arch Linux + Hyprland + Quickshell + Limine/Snapper` [2]）のような厳選された開発者向けLinuxディストリビューションは、デスクトップ設定の肥大化を適切に排除し、シェルウィジェットを単一の `QML` IPCプロセスに統合し、`Btrfs` スナップショットによるロールバックを提供する。しかしタイル型ウィンドウマネージャの下には、`40M+` 行のモノリシック `Linux` カーネル、`systemd`、および `POSIX` ファイルシステムが手付かずのまま横たわっており、その象徴である自律エージェントモード（「`YOLO` モード」）は確率的なクラウド `LLM` に封じ込められていない環境シェル権限（`Proposer == Ambient POSIX Shell`）を与えるため、たった1回のプロンプトインジェクションや暴走リトライループによってユーザ資格情報、Dockerソケット、および無制限のホスト電力が危険に晒される。
- **罠 B · カーネルスケジューラとしてのLLM（`Rutgers AIOS` / `AAIOS` 系譜）。** `AIOS`（Mei et al. [3]）のようなユーザ空間エージェントOS層は、`Linux` 上のPython/Redisで「LLMシステムコール」（コンテキスト・スナップショット、メモリマネージャ、ツールディスパッチ）をキューイングする。プロンプトインジェクションに対して脆弱な確率的 `7B-70B` 浮動小数点生成器をシステムの中央ディスパッチャとして扱うことは **`Proposer == Disposer`** という誤りを犯す。数ギガバイトに及ぶ `KV` キャッシュのプリエンプションはメモリ帯域幅をスラッシングさせ、定型的な意図に対して `24+` ステップの自己回帰ループを起動することは、決定的処理優先のケイパビリティ・カスケードと比較して **`8.90×-17.09×` 多くのシリコンジュール**と **`13.15×-15.69×` 高いレイテンシ**を費やす（`Measured`、以下で詳述）。
- **罠 C · クラウド画素クリック型デスクトップ・ラッパ（`Warmwind` クラスの `GUI` エージェント）。** 視覚言語モデルがレガシーな `SAP` やブラウザのボタンをクリックするクラウド `Linux` デスクトップのストリーミングでは、操作ごとのエラーが指数関数的に累積する。単一クリック精度が `95%` であっても、`10` ステップの定型業務の完了率は $0.95^{10} \approx 59.87\%$ まで劣化する（独立ベルヌーイ試行からの `Projection`）上、`POSIX` アプリ上で人間のマウス移動を模倣するためにクラウド `GPU` のワット時を燃焼させ続ける。

<div id="13-four-structural-hypotheses-h1-to-h4" class="anchor-alias" aria-hidden="true"></div>

### 1.3 4つの構造的仮説（`H1` から `H4`）

我々は昇順に4つの仮説を定式化し検証する。

- **`H1`（ゼロコピー・シングルレベル・ストア・バインド仮説）：** `POSIX` バイトストリーム逆直列化を、`BLAKE3` 封印済みかつ `32` バイト `joule.shape` 整列済みの `WAIOS-SLS-ZC1` ケイパビリティ・エクステントに置き換えることで、重みのヒープ割当を `100%` 排除（`0 B`）し、`x86_64` および `ARM64` ホスト全体でコールドの作用素バインドを `> 20,000×` 高速化できる。
- **`H2`（封じ込め型カスケードおよび事前割当型 `Cinder` 遮断仮説）：** 事前割当型 `CinderReserveBank` マイクロジュール副準備金の内部で `0 pJ` の決定的 `PreClassifier -> Tier-A SIMD-LUT4 -> Tier-B` カスケードを介して `Proposer != Disposer`（`PIN 1..6`）を強制することで、呼び出しごとの `AIOS` `LLM` スケジューリングと比較して意図ストリームのエネルギーを `> 8×-17×` 削減しつつ、暴走エージェントループを厳密なステップ境界で停止できる（`I1`/`I9` 保存）。
- **`H3`（`1 MiB` 未満の `seL4` 保護ドメイン・ニューラル封じ込め仮説）：** `#![no_std]` `#![forbid(unsafe_code)]` の `0.461 BPW` `SIMD-LUT4` 作用素は `std` や `malloc` を用いず固定整数メモリ内で実行されるため、実用の `256 × 1024` ニューラル・ルーティングは、`IOMMU` 読取り専用 `DMA` ガード、バッジ認証付き `IPC`、および `100%` の `CDT` ゼロ消去回収を備えた `1 MiB` の `seL4 Microkit 2.1.0` 保護ドメイン内部に収まり、Ring-0カーネルへの追加コード行数は `+0` 行となる。
- **`H4`（クラッシュアトミック `JOUARENA` および `CALM` フリート収束仮説）：** トランザクショナルな `JOUARENA` スライス（`I14`）上でゼロコピー推論を直接実行することで、コミット途中の電源喪失ロールバックを経ても `0` ビットの `Q24` ドリフトで回復でき、さらに `CALM` 結び半束（join-semilattice）状態複製は未較正のエネルギー主張を拒否（`I17`）しつつ、グローバルロックなしで無秩序な多ホスト・ゴシップ順列の `100%` を収束させる。

![2パネル構成のアーキテクチャおよびベンチマーク図。左パネル：レガシーなPOSIX VFSコールド逆直列化パイプライン（NVMeからカーネルページキャッシュ、ユーザバッファ、ヒープ構文解析へと至り85.34から111.73マイクロ秒を要する）と、WAIOS-SLS-ZC1シングルレベル・ストアのケイパビリティ・バインド（2.92から5.07ナノ秒、22,029倍から31,532倍高速、ヒープ0バイト）との対比。右パネル：同一のBLAKE3ダイジェストb46ddf6f...4cef98を封印したAMD Zen 5、Apple M3 Ultra、およびNVIDIA Jetson ThorにわたるコールドバインドおよびエンドツーエンドSIMD-LUT4推論レイテンシの実測値。](/figures/post-posix-single-level-store/posix-deserialization-tax.svg)

*図1. 左：`WAIOS-SLS-ZC1` ゼロコピー・ケイパビリティ・バインドによる `POSIX` `VFS` バイトストリーム逆直列化パイプラインの排除。右：`AMD Zen 5`、`Apple M3 Ultra`、および `NVIDIA Jetson Thor` にわたるコールドバインド（`22,029×-31,532×`）およびコールドロード＋推論（`4.28×-4.97×`）の実測高速化倍率（`0` ビット `Q24` 一致）。[PNG版](/figures/post-posix-single-level-store/posix-deserialization-tax.png)も提供されている。*

---

<div id="2-clean-slate-operating-system-landscape-audit-19952026" class="anchor-alias" aria-hidden="true"></div>

## 2. クリーンスレート・オペレーティングシステム研究の俯瞰監査（`1995-2026`）

**Quad-Stack**（`seL4` + `JouleOS` + `waiOS` + `JouleDB`）をオペレーティングシステム研究の文脈に厳密に位置付けるため、表2では8つの基礎的なカーネルおよびストレージ系譜を監査する（`Literature / Reported` および `Company-reported`）。

| オペレーティングシステム系譜 | 主なアーキテクチャ上の貢献 | 自律的ポストPOSIX計算に対する構造的ギャップ | Quad-Stack におけるアーキテクチャ統合 |
|---|---|---|---|
| **形式検証済みケイパビリティ・マイクロカーネル**：`seL4` [4]、`CertiKOS` [5]、`Hubris` [6]、`Genode` | 機械検査済みの機能的正当性と完全性（`seL4` は約 `10k` `LoC` の `C`）、静的な `Microkit`/`Hubris` タスク隔離、明示的な `Untyped::retype` メモリ・ケイパビリティ | 静的な組込み `C`/Rust制御ループを中心に設計されており、ネイティブなシングルレベル・ストア、事前割当型マイクロジュール準備金、およびISA横断サブビット・ニューラル基盤を備えない | `seL4` `Microkit 2.1.0` + `< 50k` `LoC` の `JouleOS` ケイパビリティ `TCB`（`x86_64` で `28,001` `LoC`、`FP6` で `36,828`）を維持しつつ、Ring 3に `WAIOS-SLS-ZC1` と `Cinder` 準備金をマウント |
| **安全Rust `POSIX` フレームカーネル**：`Asterinas`（`OSTD`）[7]、`Redox`、`Theseus` [8] | `Asterinas` は `unsafe` Rustを小さな `OSTD` フレームカーネル内に隔離；`Theseus` は言語内コンパイラ管理によるゼロコピー状態を実証 | `Asterinas` と `Redox` は `200+` 個の `Linux`/`POSIX` システムコール互換性を維持するため、バイトストリーム `VFS` 直列化オーバヘッドを再導入する | Ring-3計算基盤（`waiOS`）全体に `#![forbid(unsafe_code)]` Rustを採用しつつ、`POSIX` `VFS` ホットパスを `2.92 ns` の `WAIOS-SLS-ZC1` ケイパビリティ・ビューに置換 |
| **商用ケイパビリティ・マイクロカーネル**：`Fuchsia`（`Zircon`）および `HarmonyOS NEXT`（`HongMeng`）[9] | ハンドルベースのオブジェクト・ケイパビリティ、低レイテンシ・チャネル、およびレガシー `Linux`/`Android` ランタイムの除去（`HarmonyOS NEXT`、`Company-reported`） | `POSIX` `musl`/`fdio` ファイル互換層を残し、ニューラル実行を単一ベンダ独自のプロプライエタリ `NPU` スタックに固定し、暗号学的ジュール・レシートを出力しない | オープンな `11` ISAビット完全一致（`H_proc = 0`）+ `BLAKE3`/`Ed25519`/`SHA-256` マークル・ハードウェア・エネルギー・レシート |
| **ゼロコピー・シングルレベル・ストア**：`IBM AS/400`（`IBM i`）、`Twizzler` [10]、`Singularity`（`SIP`）[11] | `Twizzler` は直列化なしで `NVM` 横断の不変永続ポインタを提供；`Singularity` はゼロコピーの型付き交換ヒープを実証 | サブビット `0.461 BPW` ニューラル作用素、ハードウェアシャントによるエネルギー保存、およびKulisch厳密分散台帳より前の設計である | `JOUARENA`（`I14`）クラッシュアトミック・スライス + `WAIOS-SLS-ZC1`（`I16` `32 B` `joule.shape` + `BLAKE3` 封印）を結合し、ニューラル状態と関係状態のゼロコピーを実現 |
| **マルチカーネル**：`Barrelfish` [12] | 異種混合マシンを共有ロック・キャッシュコヒーレンスではなく独立コア群の分散メッセージパッシング網として扱う | 明示的合意プロトコルに手動調整を要し、`CALM` 半束証明や熱力学的ルーティングを持たない | `Barrelfish` 型のローカス単位 `CoordinateProfile` を、`CALM` `JoinSemilattice` ゴシップ（バリア `0`）および `I17` 較正ゲートと結合 |
| **エネルギー計量カーネル**：`ECOSystem` [13] および Stanford `Cinder` [14] | モバイル電池消耗を境界付ける第一級カーネル資源としての **Reserves** と **Taps**（`subdivide`、比例消費、失効回収） | 単一デバイスのローカルカウンタのみに留まり、`4,352` ビット厳密Kulischフリート集約、暗号学的レシート、および `Tier-A` サブビット低位化を欠く | 事後記録型 `I1` `EnergyAccount`、事前割当型 `CinderReserveBank`（`I8` 細分化 + `I9` 回収）、および `4,352` ビットKulisch `JouleDB` マークル台帳を統合 |

---

<div id="3-archaeological-post-mortem-of-ai-os-and-the-four-layer-quad-stack" class="anchor-alias" aria-hidden="true"></div>

## 3. `ai-os` の考古学的検証と4層 Quad-Stack

<div id="31-candid-lessons-from-ai-os-phase-1-ring-0-llm-failure-to-phase-2-sel4-pivot" class="anchor-alias" aria-hidden="true"></div>

### 3.1 `ai-os` から得た率直な教訓（`Phase 1` Ring-0 `LLM` の失敗から `Phase 2` `seL4` 転換まで）

Quad-Stack（`waiOS-H37` および `waiOS-H38`）に到達する以前、2026年1月から3月にかけての我々の `ai-os` プロトタイプは2つのアーキテクチャ実験を行っており、そこでの失敗が最終設計を直接形作った（内部リポジトリ監査による `Measured`）。

1. **`Phase 1`（`ai-os` モノリシックRing-0 `Jamba-3B` カーネル、`TCB` とセキュリティで失敗）：** `Phase 1` は `POSIX` の `Disk -> VFS -> Heap -> VRAM` コピーが浪費的であることを正しく診断し、フォルダ階層を意味的な `NeuralFS` 索引とエフェメラルな意図サーフェスに置き換えようと試みた。しかし、`1.8 GB` の `Jamba-Reasoning-3B`（`Q4_K_M` `GGUF`）モデル、`BPE` トークナイザ、および `wasmi` インタプリタを*Ring 0の直接内部*に埋め込んだ結果、`1 MB -> 14 MB` のカーネルヒープ集中（`OOM` 圧力）が生じ、特権 `TCB` が爆発的に肥大化し、さらにセキュリティ（`virtio-hal/src/sky_compute.rs`）が生の `*mut f32` バッファから `ASCII` の `"rm "` や `"kill"` という部分文字列を走査するだけの見せかけに堕した。これは、Ring 0内部の確率的モデルや文字列フィルタでは決して隔離を強制できないことを具体的に実証した。
2. **`Phase 2`（`ai-os` `seL4 Microkit 2.1.0` への転換、`std` モデルサイズで停滞）：** Ring-0肥大化を認識した `Phase 2` は、`seL4`（`sel4.elf`）+ `Microkit 2.1.0`（`aios.system`）へと転換し、共有物理メモリ（`0x10000000`）、`BootInfo` の `Untyped::retype` 割当、`zero_and_free` フレーム消去、および `ACPI` `VT-d` `DMAR`/`DRHD` `IOMMU` `SkyTensor` 境界を介して `root_task`（`priority = 254`）を `ai_engine`（`priority = 128`）から分離した。しかし、`1.8 GB` の浮動小数点 `LLM` と `std` ランタイムは `#![no_std]` の `1 MiB` `Microkit` 保護ドメイン内部に収まらなかったため、`ai_engine.c` はモックの `C` 文字列を返す段階で停滞した。

<div id="32-the-four-layer-quad-stack-resolution-0-ring-0-lines-added" class="anchor-alias" aria-hidden="true"></div>

### 3.2 4層 Quad-Stack による解決（Ring-0 追加コード行数 `+0` 行）

`seL4`（`ai-os`）、`JouleOS`、`waiOS`、および `JouleDB` を統合することで、`Phase 1` と `Phase 2` のすべてのギャップが解決される。

| 層 | サブシステムおよびリポジトリ | アーキテクチャ上の責務および強制される不変条件 |
|---|---|---|
| **`Layer-0` · ハードウェアおよび `DMA` 隔離** | `seL4 Microkit 2.1.0` + `sel4_and_federated_mesh.rs` | `Sel4UntypedArena` バディ再型付け（`CNode -> {TCB, Notification, SlsTensorExtent}`）、再帰的 `CDT` `zero_and_free` 消去（`74,816 B` が `100%` ゼロクリアされたことを検証）、`IommuSkyTensorTable` `(bdf, pasid)` 読取り専用 `DMA` 境界、およびバッジ認証付き `IPC`（バッジなしの `0xDEAD` 呼び出しを拒否） |
| **`Layer-1` · ケイパビリティおよびエネルギー・マイクロカーネル** | `JouleOS`（`joule-os-sota`）[15] | `< 50,000` 行のケイパビリティ `TCB`（`x86_64` で `28,001` `LoC`、`FP6` で `36,828` `LoC`、**`joule-os-kernel` への追加 `LoC` は `+0` 行**）、`I1` 整数 `EnergyAccount`、`CinderReserveBank`（`I8` 細分化 + `I9` 失効回収）、`I14` クラッシュアトミック `JOUARENA`、`I16` `32 B` `joule.shape`、および `PIN 1..6`（`Proposer != Disposer`） |
| **`Layer-2` · 決定的サブビットおよび環計算** | `waiOS`（`hardware-invariance`） | `#![no_std]` `#![forbid(unsafe_code)]` の `0.461 BPW` `SIMD-LUT4`（`41,824 B` の `256 × 1024` `Block64` エクステントが **`Layer-0` の `1 MiB` `Microkit` `PD` 内に余裕をもって収まる**）、`WAIOS-SLS-ZC1` ゼロコピー・ビュー、`Ring R8` `Dot2`、および `4,352` ビットKulischスーパーアキュムレータ |
| **`Layer-3` · 意味記憶およびマークル永続化** | `JouleDB` + `mesh-core` | `WeightDB` `JSYN-v1` + `10,000` ビット `BinaryHV` 連想想起（Ring-0ヒープ `0` バイトでRing 3上に `NeuralFS` を実現）、`SHA-256` マークル `LedgerEnergyReceipt` 木、および `CALM` `JoinSemilattice` フリート状態収束 |

形式的には、事前割当型 `CinderReserveBank` 会計はあらゆるエージェント委譲木にわたって2つの保存方程式を強制する。残高 $B_0$ を持つ親準備金が、完了・遮断・または `CDT` 失効（`I9`）までに $s_i \le g_i$ マイクロジュールを消費する非信頼エージェント保護ドメイン群に対して権限枠 $g_1, \dots, g_m$ を細分化（`I8`：$\sum_{i=1}^{m} g_i \le B_0$）するとき、回収後の残高 $B_{\text{final}}$ は次式を満たす。

$$
B_{\text{final}} = \left(B_0 - \sum_{i=1}^{m} g_i\right) + \sum_{i=1}^{m} (g_i - s_i) = B_0 - \sum_{i=1}^{m} s_i \ge 0
$$

封じ込められていない「`YOLO` モード」のリトライ嵐がシステム電力を枯渇させることはあり得ない。子準備金 $i$ が $g_i - s_i = 0$ に達した瞬間、ケイパビリティ・タップは厳密な命令境界で決定的に閉鎖される（我々の `Anti-YOLO` ストレスハーネスにおける `step 25 / 25`）。

<div id="33-binary-layout-of-waios-sls-zc1-extents-and-i16-jouleshape-headers" class="anchor-alias" aria-hidden="true"></div>

### 3.3 `WAIOS-SLS-ZC1` エクステントと `I16` `joule.shape` ヘッダのバイナリレイアウト

`DRAM` 帯域幅が `100-800 GB/s` を超えているにもかかわらず、なぜ `41,824 B` のテンソルに対する `POSIX` 逆直列化に `85-112 µs` もかかるのか。従来の `POSIX` + `GGUF` や `SafeTensors` のワークフローでは、作用素を開く処理がユーザ/カーネル境界を横断し（`openat`、`fstat`、`read` または非整列 `mmap`）、可変長の `JSON` やキー・バリュー・ヘッダを `malloc` 割当された文字列マップ上へ構文解析し、形状メタデータを動的に検証した上で、パックされた重みブロックを `64 B` 整列のヒープバッファへとコピーするからである。

`WAIOS-SLS-ZC1` は、シングルレベル・ストアの直接内部で固定かつ静的整列されたケイパビリティ・エクステント契約を強制することにより、動的な構文解析およびコピー工程をすべて排除する。

| バイトオフセット | フィールド識別子 | サイズ（`B`） | `ZeroCopyBlock64View::bind` 時に強制される構造的不変条件 |
|---|---|---|---|
| `0..8` | `magic`（`WSLSZC01`） | `8` | 定数 `64` ビットのワイヤタグ；いかなるバイトストリーム不一致やバージョン不一致も `O(1)` で中断 |
| `8..40` | `joule_shape`（`I16`） | `32` | 行数（`256`）、列数（`1024`）、`Block64` 個数、`Q24` 大域スケール、および最悪ケースのサイクル/マイクロジュール上界を符号化する固定 `JouleOS` `I16` 記述子 |
| `40..72` | `blake3_seal` | `32` | `joule_shape || payload` 上で計算される `256` ビット `BLAKE3` ダイジェスト；アリーナの封印/マウント時に一度だけ検証 |
| `72..41,824` | `block64_payload` | `41,752` | `64 B` キャッシュライン整列された `0.461 BPW` `Block64` ルックアップ・インデックス + `u8` 行/列ゲイン；インプレースで直接アドレス指定（ヒープ `0` `B`） |

`ZeroCopyBlock64View<'a>` は `#![forbid(unsafe_code)]` のもとで読取り専用の `seL4` 共有メモリフレームまたは永続的な `JOUARENA` の `Handle<PSlice<u8>>` から `&'a [u8]` を直接借用するため、バインド処理はカーネルのシステムコールやヒープアロケータを1回も呼び出すことなく、スライス長、整列、マジック値、および封印メタデータを **`2.92-5.07 ns`**（約 `10-18` プロセッサ・クロックサイクル）で検査する。

<div id="34-capability-retyping-iommu-skytensor-guards-and-cdt-zero-scrubbing" class="anchor-alias" aria-hidden="true"></div>

### 3.4 ケイパビリティ再型付け、`IOMMU` `SkyTensor` ガード、および `CDT` ゼロ消去

非信頼エージェント保護ドメインが `SLS` エクステントを破壊したりセッション間で機密状態を漏洩させたりできないことを保証するため、`Layer-0`（`sel4_and_federated_mesh.rs`）はハードウェア裏付けを持つ3つのケイパビリティ不変条件を強制する。

1. **決定的な `Sel4UntypedArena` バディ再型付け。** 動的なカーネルヒープ・アロケータ（`kmalloc`）をリンクする代わりに、`1,048,576 B`（`1 MiB`）の物理未型付け（untyped）メモリ領域 $U_0$ を互いに素なケイパビリティ・スロットへと決定的に分割する。

$$
U_0 \xrightarrow{\text{retype}} \mathcal{C}_{\text{root}} \oplus \mathcal{T}_{\text{ai}} \oplus \mathcal{N}_{\text{doorbell}} \oplus \mathcal{E}_{\text{SLS}}(\text{perms} = \text{RO},\; 41{,}824\text{ B}) \oplus \mathcal{S}_{\text{scratch}}(32{,}992\text{ B})
$$

2. **ハードウェア `IOMMU` `(bdf, pasid)` `SkyTensor` `DMA` 隔離。** アクセラレータ（`GPU`、`NPU`、または `NIC`）が `SLS` エクステントへアクセスする際、`IommuSkyTensorTable` はPCI `(bdf, pasid)` をキーとする第2段階 `VT-d` / `SMMUv3` アドレス変換エントリを、読取り専用の物理ページ範囲 `[base, base + 41,824)` に厳密に限定してプログラムする。いかなる不正な書込み（`RO` 権限枠に対する `DMA_WRITE`）や境界外読出し（`addr >= base + len`）も、ホスト `DRAM` に触れる前にハードウェア上で即座にフォルトを起こす。
3. **再帰的 `CDT` 失効と物理ゼロ消去（`74,816 B`）。** エージェント・セッションが終了するか `Cinder` エネルギー遮断に到達すると、親 `CNode` ケイパビリティの失効処理がケイパビリティ派生木（CDT）内のすべての子フレーム（テンソルページとスクラッチページにわたる `74,816 B`）を再帰的に走査し、すべてのバイトを `0x00` で上書きし、非ゼロの残留バイトがゼロであることを検証した上で、バディブロックを $U_0$ へと再合体させる。

<div id="35-cross-repository-integration-matrix-waios--jouleos--jouledb" class="anchor-alias" aria-hidden="true"></div>

### 3.5 リポジトリ横断統合マトリクス（`waiOS` + `JouleOS` + `JouleDB`）

スタンドアロンのシミュレータ上のみで評価される概念的なオペレーティングシステム提案とは異なり、Quad-Stackは継続的なクロスターゲット検証のもとで3つの本番Rustワークスペースにわたって実行される（`Measured`）。

| ワークスペースおよびモジュール | 検証済みターゲット環境 | 主要な公開プリミティブ | 監査済み不変条件のステータス |
|---|---|---|---|
| **`JouleOS`**（`joule-energy`, `joule-os-engine-waios`, `joule-os-tcb`） | `x86_64`、`ARM64`（`Fairphone 6` `FP6`）、`--no-default-features` ベアメタル | `CinderReserveBank`、`verify_and_reconcile_kulisch`、`WaiOsSlsRouterEngine` | `joule-os-tcb`（`I10`/`I11`）ゲート `15 / 15` 合格；**Ring-0 `LoC` は `28,001 / 50,000`（追加 `+0` 行）** |
| **`waiOS`**（`waios-jouleos`, `cinder_and_zerocopy_sls`, `quadstack.rs`） | `Zen 5`、`M3 Ultra`、`Jetson Thor`、`x86_64-unknown-none`、`riscv64gc-unknown-none-elf` | `ZeroCopyBlock64View::bind`、`Sel4UntypedArena`、`IommuSkyTensorTable` | `#![no_std]` `#![forbid(unsafe_code)]`；`0` ビット `Q24` 一致（`b46ddf6f...4cef98`） |
| **`JouleDB`**（`joule-db-weights`, `joule-db-ledger`, `mesh-core`） | マルチノード `Linux` + `macOS` + `ARM64` エッジクラスタ | `forward_simd_lut4_q24`、`ingest_jouleos_receipts_into_ledger`、`CALM` ゴシップ | `4,352` ビットKulischマークル保存 + `250 / 250` `CALM` 収束（`f4f89cf5...`） |

---

<div id="4-multi-host-empirical-evaluation-amd-zen-5-apple-m3-ultra-nvidia-jetson-thor" class="anchor-alias" aria-hidden="true"></div>

## 4. マルチホスト実証評価（`AMD Zen 5`、`Apple M3 Ultra`、`NVIDIA Jetson Thor`）

<div id="41-eliminating-the-posix-deserialization-tax-h1-verification" class="anchor-alias" aria-hidden="true"></div>

### 4.1 `POSIX` 逆直列化税の排除（`H1` 検証）

`32 B` の `I16` `joule.shape` ヘッダと `256` ビット `BLAKE3` 封印を埋め込んだ `41,824 B`（`256 × 1024` `Block64`）作用素を `ZeroCopyBlock64View::bind`（`WAIOS-SLS-ZC1`）経由で直接マップした場合と、レガシーな `POSIX` ファイル読出し＋逆直列化を行った場合の比較を以下に示す（`Measured`、`Signed Provenance · Self-Checked`）。

| 物理シリコンホストおよびアーキテクチャ | レガシー `POSIX` コールド逆直列化 | `WAIOS-SLS-ZC1` ゼロコピー・バインド | コールドバインド高速化倍率（`Heap B`） | コールドロード + `SIMD-LUT4` 推論（`POSIX` $\to$ `SLS`） | エンドツーエンド高速化倍率 | ホスト横断 `Q24` `BLAKE3` ダイジェスト |
|---|---|---|---|---|---|---|
| **`AMD Zen 5`**（`fw2`, `x86_64`） | `85.34 µs` | **`3.58 ns`** | **`23,852×`**（`0 B`） | `93.20 µs` $\to$ **`20.94 µs`** | **`4.45×`** | `b46ddf6f...4cef98`（**完全一致**） |
| **`Apple M3 Ultra`**（`build`, `ARM64`） | `91.98 µs` | **`2.92 ns`** | **`31,532×`**（`0 B`） | `100.86 µs` $\to$ **`20.30 µs`** | **`4.97×`** | `b46ddf6f...4cef98`（**完全一致**） |
| **`NVIDIA Jetson Thor`**（`thor`, `ARM64`） | `111.73 µs` | **`5.07 ns`** | **`22,029×`**（`0 B`） | `124.36 µs` $\to$ **`29.07 µs`** | **`4.28×`** | `b46ddf6f...4cef98`（**完全一致**） |

![2パネル構成のアーキテクチャおよびハードウェア・エネルギー図。左パネル：Layer-0 seL4 Microkit 2.1.0のUntyped/IOMMU/CDT隔離、Layer-1 JouleOSの5万行未満ケイパビリティ・カーネル（Ring-0追加0行）、1 MiB PD内部のLayer-2 waiOS 0.461 BPW SIMD-LUT4、およびLayer-3 JouleDB JOUARENA + CALM半束メッシュを統合する4層Quad-Stackアーキテクチャ。右パネル：Jetson ThorのTI INA238 measured_j（17.09倍低減、9.466 Jから0.554 J）、Apple M3 UltraのXNU AMU reported_j（そのプロセスの CPU エネルギー、15.47倍）、およびAMD Zen 5のLinux RAPL reported_j（8.90倍）にわたる、Rutgers AIOS流の発話あたり24ステップLLMスケジューリングに対するCinder封じ込め型カスケードの実測エネルギーおよびレイテンシ削減。](/figures/post-posix-single-level-store/quadstack-cinder-containment.svg)

*図2. 左：統一された4層 Quad-Stack アーキテクチャ（`28,001` 行の `JouleOS` カーネルへのRing-0追加 `LoC` は `+0` 行）。右：`128` 件の意図にわたり、`TI INA238` の `measured_j` を `XNU AMU` および `Linux RAPL` の `reported_j` から厳密に分離した上で比較した、発話ごとの `AIOS` `LLM` スケジューリングに対する `Cinder` 封じ込め型カスケードのハードウェア・エネルギーおよびレイテンシ削減。[PNG版](/figures/post-posix-single-level-store/quadstack-cinder-containment.png)も提供されている。*

<div id="42-contained-cascade-vs-per-call-aios-scheduling--sel4-microkit-pd-execution-h2--h3" class="anchor-alias" aria-hidden="true"></div>

### 4.2 封じ込め型カスケード 対 呼び出しごとの `AIOS` スケジューリングおよび `seL4` `Microkit` `PD` 実行（`H2` および `H3`）

`128` 件の意図ストリーム（ニューラル・オーバヘッド `0 pJ` の決定的 `PreClassifier` 一致 `112` 件、シングルパス `Tier-A` `ZeroCopyBlock64View` `SIMD-LUT4` で解決される曖昧なエスカレーション `16` 件、および生成的 `Tier-B` スロット抽出 `8` 件）を、すべての発話に対して `24` ステップの `LLM` スケジューリングを実行する `AIOS` 流の方式と比較した結果を以下に示す（`Measured`）。

| シリコンホストおよびテレメトリ区分 | `AIOS` 呼び出しごとレイテンシ $\to$ 封じ込め型カスケード | レイテンシ高速化倍率 | `AIOS` エネルギー $\to$ 封じ込め型カスケード | ハードウェア・ジュール削減倍率 | 隔離 `seL4` `PD` `SIMD-LUT4`（`1,000` 呼び出し） | `IOMMU` / `Badge` / `74,816 B` `CDT` 消去 |
|---|---|---|---|---|---|---|
| **`NVIDIA Jetson Thor`**（`TI INA238` **`measured_j`**） | `356.82 ms` $\to$ **`22.77 ms`** | **`15.67×`** | `9.466 J` $\to$ **`0.554 J`** | **`measured_j` が `17.09×` 低減** | **`29.25 µs/回`**（`659.2 µJ/回` `measured_j`） | `RO`+`OOB` 阻止 · `0xDEAD` 阻止 · `100%` ゼロ消去 |
| **`Apple M3 Ultra`**（`XNU AMU` `reported_j`、そのプロセスの CPU エネルギー） | `248.65 ms` $\to$ **`15.84 ms`** | **`15.69×`** | `1.244 J` $\to$ **`0.080 J`** | **`reported_j` が `15.47×` 低減** | **`22.16 µs/回`**（エネルギー値は撤回） | `RO`+`OOB` 阻止 · `0xDEAD` 阻止 · `100%` ゼロ消去 |
| **`AMD Zen 5`**（`Linux RAPL` `reported_j`） | `276.89 ms` $\to$ **`21.06 ms`** | **`13.15×`** | `19.464 J` $\to$ **`2.188 J`** | **`reported_j` が `8.90×` 低減** | **`20.58 µs/回`**（`873.7 µJ/回` `reported_j`） | `RO`+`OOB` 阻止 · `0xDEAD` 阻止 · `100%` ゼロ消去 |

敵対的な無限リトライ注入（`Anti-YOLO` テスト）のもとで、`CinderReserveBank` は3台すべてのホストにおいて厳密な `I1`/`I9` マイクロジュール保存を保ったままステップ `25 / 25` で暴走エージェントを決定的に停止させ、`joule-os-tcb`（`I10`/`I11`）の `15 / 15` ゲートが **Ring-0 コード行数 `28,001 / 50,000` 行**（追加 `+0` 行）を検証した。

<div id="43-crash-atomic-jouarena-persistence-and-calm-250--250-fleet-convergence-h4" class="anchor-alias" aria-hidden="true"></div>

### 4.3 クラッシュアトミック `JOUARENA` 永続化と `CALM` `250 / 250` フリート収束（`H4`）

1. **クラッシュアトミック・ゼロコピー `JOUARENA`（`I14`）：** `Arena::transaction`（`Handle<PSlice<u8>>`）を介した `WAIOS-SLS-ZC1` エクステントのコミット、トランザクション途中の模擬電源喪失フォルト注入（`ArenaError::Unpersisted` によるアンドゥログ・ロールバック）、`Arena::mount` を介したコールド再マウント、および永続アリーナ・スライス上での直接的な `infer_zero_copy_from_jouarena` 実行は、**`unsafe` ブロック `0` 個**で動作し、**`0` ビットの `Q24` ドリフト**を達成した（`Measured`）。
2. **無秩序な `CALM` `JoinSemilattice` 収束と `I17` 較正ゲート：** `Zen 5`、`M3 Ultra`、`Jetson Thor`、および未較正のクラウド `GPU` ノード（`calibrated = false`）に跨り、ラウンドあたり `3×` のゴシップ重複を伴うランダムなパケット順序入れ替え順列 `250` 通りにおいて、**`250 / 250`（`100.0%`）のレプリカがバリア `0` で**同一の `BLAKE3` クラスタ・ダイジェスト `f4f89cf57d4941721fc5209e358b3babef498d9c658c428d801a740ffc99212d` へと収束し、未較正ノードを決定的に拒否（`I17`）した上で例に書き込まれたエネルギー値が最も低いノードを選択した。

---

<div id="5-architectural-synthesis--six-axis-comparison-across-operating-system-paradigms" class="anchor-alias" aria-hidden="true"></div>

## 5. アーキテクチャ統合：オペレーティングシステム・パラダイム横断の6軸比較

<div id="51-formal-jouarena-crash-recovery-semantics-and-ephemeral-intent-surfaces" class="anchor-alias" aria-hidden="true"></div>

### 5.1 形式的 `JOUARENA` クラッシュ回復意味論とエフェメラル意図 `Surface`

電源断に対する永続性を犠牲にすることなく、`POSIX` フラットファイル永続化と肥大化したデスクトップ・アプリケーション・プロセスの双方を置き換えるため、`JOUARENA`（`I14`）は永続メモリをエポック刻印およびアンドゥログを備えたアリーナ状態の列 $\mathcal{A}_e$ としてモデル化する。変更を伴うすべてのトランザクション $T: \mathcal{A}_e \to \mathcal{A}_{e+1}$ は、アトミックなエポック・コミットワードを反転させる前に、アンドゥ記録 $U_e$ と `BLAKE3` 封印 $h_{e+1}$ をステージングする。

$$
\operatorname{Recover}(\mathcal{A}_{\text{raw}}) = \begin{cases}
\mathcal{A}_{e+1}, & \text{if } \text{commit\_epoch} = e + 1 \land \operatorname{BLAKE3}(\mathcal{A}_{e+1}) = h_{e+1}, \\
\operatorname{ApplyUndo}(\mathcal{A}_{\text{raw}}, U_e) = \mathcal{A}_e, & \text{otherwise (`ArenaError::Unpersisted`).}
\end{cases}
$$

```rust
// Zero-copy capability bind over durable JOUARENA or seL4 RO shared memory (#![forbid(unsafe_code)])
pub fn bind<'a>(sls_extent: &'a [u8]) -> Result<ZeroCopyBlock64View<'a>, SlsBindError> {
    if sls_extent.len() < 72 || &sls_extent[0..8] != b"WSLSZC01" {
        return Err(SlsBindError::InvalidMagicOrLength);
    }
    let shape = JouleShapeHeader::decode_le(&sls_extent[8..40])?;
    let expected_seal = &sls_extent[40..72];
    Ok(ZeroCopyBlock64View { shape, expected_seal, payload: &sls_extent[72..] })
}
```

$\mathcal{A}_e$ 内部のコミット済み `WAIOS-SLS-ZC1` エクステントは決してインプレースで書き換えられないため（更新は統合済みベースライン・スロットへの $O(1)$ ロールバックを伴って新スロット $e \to e + 1$ を昇格させる）、エポック $e$ で `&'a [u8]` スライスを読み取る稼働中の `seL4` 保護ドメインはリード・ライト・ロックを一切必要とせず、中途半端な書込み（torn write）を観測することも決してない。

ヒューマン・マシン・インタフェース（`HMI`）境界において、このシングルレベル・ストアは、独自設定の開発者向けタイル型シェル（`Omarchy`）と封じ込められていないエージェントループとの間にあった*過去・現在*型のトレードオフを解消する。

1. **環境プロセスに代わるエフェメラル意図 `Surface`。** `$USER` 資格情報で動作する常駐 `Electron` プロセスや `POSIX` プロセスを起動する代わりに、対話型リクエストは、そのタスクに対して認可された厳密な `JOUARENA` ハンドル群および `CinderReserveBank` マイクロジュール・タップのみに束縛されたケイパビリティ・スコープ付きの `Surface` を実体化する。
2. **厳格な `Proposer != Disposer`（`PIN 1..6`）。** ニューラルモデル（`Tier-A` `SIMD-LUT4` または `Tier-B` 生成スロット抽出器）は構造化された候補アクションを出力することしか許されず、外部から観測可能ないかなる状態遷移もコミットされる前に、モデルを一切含まない決定的な `Disposer` ゲートがケイパビリティ・バッジ、`IOMMU` 境界、およびマイクロジュール残高を検証する。
3. **外部流出ゼロのローカルファースト索引付け。** ユーザ文書および作用素能力に対する意味的想起は、`JouleDB` の `10,000` ビット `BinaryHV` 連想メモリ（Ring-0ヒープ `0` バイト、外部クラウド `API` 呼び出し `0` 回）を介してRing 3で実行され、カーネル `OOM` や資格情報露出を引き起こすことなく当初の `ai-os` `NeuralFS` の設計目標を達成する。

<div id="52-six-axis-operating-system-comparison-matrix" class="anchor-alias" aria-hidden="true"></div>

### 5.2 6軸オペレーティングシステム比較マトリクス

表5.2は、第1節から第4節にわたって監査した5つのオペレーティングシステム・パラダイムの構造、セキュリティ、ストレージ、数値計算、および熱力学的特性を統合したものである。

| アーキテクチャ軸 | 1 · レガシー・モノリシック `POSIX`（`Linux`, `NT`, `XNU`） | 2 · 環境シェル型エージェント・ディストロ（`Omarchy v4`「`YOLO` モード」） | 3 · ユーザ空間 `LLM` スケジューラ（`Rutgers AIOS` / `GUI` クラウド） | 4 · 安全Rust `POSIX` フレームカーネル（`Asterinas` / `Redox`） | 5 · ポスト `POSIX` Quad-Stack（`seL4` + `JouleOS` + `waiOS` + `JouleDB`） |
|---|---|---|---|---|---|
| **特権Ring-0 `TCB`** | `30M-60M` `LoC` の `C`/`C++`（Ring 0内に `drivers`, `VFS`, `net`） | `Hyprland` の下に未変更の約 `40M` `LoC` `Linux` カーネル + `systemd` | 未変更の約 `40M` `LoC` `Linux` カーネル + Python/Redisユーザデーモン | 小さな `OSTD` `unsafe` コアだが `200+` 個の `POSIX` システムコールと結合 | 形式検証済み `seL4` + **`28,001` `LoC`（`x86_64`）/ `36,828` `LoC`（`FP6`）**（`< 50k` `I11` 上限、**Ring-0追加 `+0` `LoC`**） |
| **権限およびエージェント封じ込め** | 環境 `UID`（`$USER` が `~/.ssh`、トークン、ソケットを読出し可能） | `Proposer == Ambient POSIX Shell`；1回のプロンプトインジェクションで `$USER` を掌握 | `Proposer == Disposer`；プロンプトインジェクション可能な `LLM` がシステムコールをキュー登録 | `POSIX` ファイル記述子の背後でのプロセス/ケイパビリティ折衷 | ハードウェア `seL4` `PD`（受動ゲート上の書込み可能共有マップ `0`）、`IOMMU` `RO` `DMA`、`0xDEAD` バッジガード、`74,816 B` `CDT` ゼロ消去 |
| **作用素および状態ストレージ** | バイトストリーム `VFS`（コールド逆直列化 `85.34-111.73 µs`、ヒープコピー） | バイトストリーム `POSIX` ファイル上の `Btrfs` + `Limine/Snapper` スナップショット | Pythonヒープ + Redis `JSON`/テンソル直列化 | `POSIX` `VFS` ページキャッシュ + Rust `std` ヒープ構文解析 | **`WAIOS-SLS-ZC1`（`2.92-5.07 ns` ゼロコピー・バインド、`22,029×-31,532×` 高速、ヒープ `0` `B`）** + クラッシュアトミック `JOUARENA`（`I14`） |
| **意図ディスパッチおよびレイテンシ** | 手動アプリ起動 / シェルスクリプト | 人間向けタイルUX + クラウド `CLI` エージェントループ（`100 ms-10 s`/ターン） | 発話あたり `24` ステップ `LLM`（`128` 意図で `248.65-356.82 ms`） | ネイティブRustシステムコール（組込み意図カスケードなし） | `0 pJ` `PreClassifier` $\to$ `20-29 µs` `0.461 BPW` `Tier-A` `SIMD-LUT4` $\to$ `Tier-B`（**`13.15×-15.69×` 高速**：`15.84-22.77 ms`） |
| **エネルギー計量および遮断** | 粗い `ACPI`/`EAS` ヒューリスティクス；エージェント単位のジュール上限ゼロ | 暴走エージェントループ中にホストCPU/電池/APIを無制限消費 | **`8.90×-17.09×` 高いシリコンジュール**（Thor `INA238` `measured_j` で `9.466 J`） | 未計量（カーネル・ジュール準備金 `0`） | 事前割当型 `CinderReserveBank`（ステップ `25/25` での `I8`/`I9` 厳密遮断、**Thor `INA238` `measured_j` で `0.554 J`**）+ `4,352` ビットKulischマークル台帳 |
| **ISA横断決定性** | `AVX-512`, `NEON`, `RVV` 間で未固定の浮動小数点ドリフト | クラウドモデルおよびホスト `libm` の非決定性 | 確率的な `FP16`/`BF16` GPUトークン・サンプリング | 標準Rust `f32`/`f64` ターゲット意味論 | `11` ISAにわたる **`0` ビット `Q24` および `Ring R8` 一致（`b46ddf6f...4cef98`）** + `250 / 250` バリア `0` `CALM` フリート収束 |

---

<div id="6-containment-under-prompt-injection-vs-linux-namespaces-cgroups-and-landlock" class="anchor-alias" aria-hidden="true"></div>

## 6. プロンプトインジェクション下の封じ込め 対 Linux名前空間、`cgroups`、および `Landlock`

システム分野で頻繁に提起される疑問として、`Linux` がすでにユーザ名前空間、`seccomp-bpf`、`Landlock`、および `cgroups v2` を備えているにもかかわらず、なぜポスト `POSIX` のケイパビリティ・カーネルやシングルレベル・ストアが必要なのかという反論がある。自律エージェントの脅威モデルに対して両アプローチを評価すると、`Linux` のサンドボックスが開けたままにしている4つの具体的なギャップが浮き彫りになる（`Literature / Reported` および `Measured`）。

<div id="61-four-structural-gaps-of-retrofitted-posix-sandboxes" class="anchor-alias" aria-hidden="true"></div>

### 6.1 後付け `POSIX` サンドボックスの4つの構造的ギャップ

1. **カーネル攻撃対象領域の結合（`seccomp` およびユーザ名前空間）。** コンテナランタイムおよび非特権ユーザ名前空間は、ホストのモノリシックな約 `40M` 行の `Linux` Ring-0カーネル（`io_uring`、`netfilter`、`ebpf`、`VFS` ファイルシステム）を共有しており、そこでは権限昇格の脆弱性がユーザ空間フィルタを繰り返し迂回してきた。対照的に、`seL4` [4] は形式検証済みケイパビリティ・カーネル（約 `10k` `LoC` の `C`）を提供し、`JouleOS` の `28,001` 行のケイパビリティ層（Ring-0のドライバ/モデル `LoC` は `+0` 行）と組み合わされる。
2. **手付かずのまま残る直列化税。** `Python` や `Rust` の推論ワーカを `Landlock` + `seccomp` の内部で包んでも、コールドの作用素ロードは依然として毎回 `POSIX` バイトストリーム構文解析を通過させられる（`85.34-111.73 µs` 対 `WAIOS-SLS-ZC1` バインドの `2.92-5.07 ns`）。
3. **実時間CPUクォータ 対 物理マイクロジュール保存。** Linux `cgroups v2` の `cpu.max` は実時間のタイムスライスを絞るだけであり、低電力のスカラー・スリープと最大電力の `AVX-512` やディスクリート `GPU` `DMA` バーストとを区別できない（同一命令数で物理 `DRAM` エネルギーが `10.36×` 乖離する [16]）。`CinderReserveBank`（`I8`/`I9`）は較正済みのハードウェア・マイクロジュール（`TI INA238` の `measured_j` または `RAPL`/`AMU` の `reported_j`）を引き落とし、予算枯渇の厳密な時点でケイパビリティ・タップを失効させる。
4. **セッション終了後の物理 `RAM` 残留磁気（リマネンス）。** 標準的な `POSIX` の `munmap` およびプロセス終了は、アクセラレータから可視な `DMA` ウィンドウ全体にわたる即時の同期的ゼロ検証を行わないままページをカーネルのバディアロケータへ返却する。一方、`Sel4UntypedArena` の `revoke_cdt_and_zeroize` は、ブロック再合体の前に全 `74,816 B` を決定的に消去・検証する。

<div id="62-blast-radius-comparison-under-adversarial-agent-compromise" class="anchor-alias" aria-hidden="true"></div>

### 6.2 敵対的エージェント侵害下における影響範囲（ブラスト半径）の比較

信頼できない外部文書やツール出力が、実行中のエージェント・ターンに敵対的な命令を注入したと仮定する。侵害された提案者が到達可能な状態・資格情報・エネルギーの最悪ケースの影響範囲を $\mathcal{B}(\text{env})$ と表す。

$$
\mathcal{B}_{\text{YOLO}} = \bigl(\text{All } \$USER \text{ files/keys},\; \text{Unbounded socket egress},\; \text{Unbounded battery/API } J\bigr)
$$

$$
\mathcal{B}_{\text{QuadStack}}(g_i) = \bigl(\text{Read-only } \mathcal{E}_{\text{SLS}},\; 0 \text{ writable shared maps},\; 0 \text{ unbadged IPC},\; \Delta E \le g_i\;\mu\text{J}\bigr)
$$

| エージェント・コンテキストへ注入された脅威ベクトル | 環境 `POSIX`「`YOLO` モード」での結果 | 後付け `Linux` コンテナ（`seccomp` + `cgroups`） | ポスト `POSIX` Quad-Stack（`seL4` + `JouleOS` + `waiOS`） |
|---|---|---|---|
| **1 · `~/.ssh` またはクラウド資格情報の外部送信** | `$USER` `UID` のもとで即座に成功 | バインドマウントからワークスペース秘密情報を除外した場合のみ阻止 | 到達不能：`PD` は環境 `VFS` やネットワークのケイパビリティを `0` 個しか保持しない |
| **2 · メモリ内の共有モデル重みの破壊** | 書込み可能なユーザファイル/mmapを上書き | 読取り専用マウントなら阻止；ただしホストカーネル `VFS` は露出 | ハードウェアフォルト：`SLS` は `CapDL` で `RO` マップ + `IOMMU` `RO` `DMA` ガード |
| **3 · ピアカーネル / 台帳 `IPC` チャネルのなりすまし** | `$USER` のもとでローカルソケット書込みが許可される | ソケットごとのトークンデーモンが必要 | カーネル拒否：バッジなし `0xDEAD` `IPC` はハードウェア/カーネルで破棄 |
| **4 · 無限ツール/推論リトライによる電力嵐** | ノートPCの電池またはクラウドトークン予算を枯渇させる | `cpu.max` は実時間レートを落とすが `GPU` 電力は無制限 | ステップ `25 / 25`（`g_i = 0`）で停止；`I1`/`I9` を `1 µJ` 単位まで保存 |
| **5 · テナント間の `RAM` 残留データ盗み見** | ヒープ再利用または遅延ページゼロ化のリスク | カーネル `init_on_free` は任意設定（性能コストあり） | `74,816 B` の `CDT` 同期ゼロ消去（`0x00` を `100%` 検証） |

<div id="63-multi-device-sovereign-state-replication-without-cloud-brokers" class="anchor-alias" aria-hidden="true"></div>

### 6.3 クラウドブローカを用いないマルチデバイス自律状態複製

*過去・現在*型のオペレーティング・ラッパでは、開発者ワークステーション、エッジ・ロボティクス制御器、およびモバイル端末の間でエージェントの記憶を同期する際、直列化された `JSON` やベクトルデータベースのスナップショットを中央集権的なマルチテナント・クラウドブローカ経由でルーティングするのが一般的であり、逆直列化レイテンシと資格情報の外部流出の双方を再招来している。Quad-Stackのもとでは、すべての `WAIOS-SLS-ZC1` エクステントが不変であり、埋め込まれた `256` ビット `BLAKE3` 封印（`offset 40..72`）によって自己認証されるため、ピア・デバイス群は暗号化されたポイントツーポイント通信路上で状態を直接同期する。

1. **内容アドレス指定による差分転送。** ピア同士はアクティブな `JOUARENA` スロットテーブルの `32 B` `BLAKE3` ダイジェストを交換し、受信側デバイスにすでに常駐しているエクステントはネットワーク転送ゼロのまま `2.92-5.07 ns` でバインドされる。
2. **バリアフリーの `CALM` メタデータ・マージ。** 単調な能力索引、`BinaryHV` 連想メモリ、および `I17` 較正済みエネルギー・プロファイルは、クラウド調停者を介さず `JoinSemilattice::join` によって任意の到着順序でローカルにマージされ、テストされた `250 / 250` 通りの多ホスト・ゴシップ・スケジュールすべてにおいて `f4f89cf57d4941721fc5209e358b3babef498d9c658c428d801a740ffc99212d` へと収束する。
3. **厳密な分散エネルギー照合。** デバイス横断の `LedgerEnergyReceipt` バッチは、`JouleDB` へ `SHA-256` マークルルートをコミットする前に `4,352` ビットKulischスーパーアキュムレータ（`verify_and_reconcile_kulisch`）へと畳み込まれ、異なるテレメトリ区分を決して合算することなく、異種混合の `TI INA238`（`measured_j`）台帳および `RAPL`/`AMU`（`reported_j`）台帳にわたる結合法則の厳密性を維持する。

---

<div id="7-falsification-criteria-and-open-engineering-boundaries" class="anchor-alias" aria-hidden="true"></div>

## 7. 反証基準と未解決の工学的境界

各アーキテクチャ上の主張には、具体的な反証テスト（`SLS-F1` から `SLS-F6`）および明示的な未解決の限界が対として設定されている。

| 反証ID | 検証対象の主張 | 具体的な反証条件 | 現在の実証ステータスおよび未解決の境界 |
|---|---|---|---|
| **`SLS-F1`** · *ゼロコピー整列および完全性ゲート* | `ZeroCopyBlock64View::bind` は破損または非整列エクステントを拒否しつつ、ヒープ割当 `0` で `< 10 ns` 以内に `WAIOS-SLS-ZC1` スライスをバインドする | 非整列ポインタ、切り詰められたスライス、改ざんされた `I16` `joule.shape` ヘッダ、または `BLAKE3` 不一致のいずれかがバインドに成功するか未定義動作を引き起こすこと | `#![forbid(unsafe_code)]` のスライス境界 + `BLAKE3` 検査を検証済み（初回封印検証後のホットバインドは `2.92-5.07 ns`；初回ページフォルト時のコールド暗号ハッシュ走査は $O(|E|)$ でスケール） |
| **`SLS-F2`** · *レガシー `POSIX` 互換境界* | 未移植の既存 `POSIX` コンパイラおよびツール（`git`, `clang`, `rustc`）は依然としてバイトストリーム・ファイルを前提とする | `VFS` が存在しない環境で互換シムなしに未移植の `POSIX` 開発ツールチェーンを実行すると失敗すること | ネイティブ・エージェントが `WAIOS-SLS-ZC1` を使用する一方、レガシー `Linux` ユーザランドをStage-2 `seL4` 仮想マシン内部に収容することで明示的に対処（[`/papers/sel4-heterogeneous-hil-consensus/`](/papers/sel4-heterogeneous-hil-consensus/) における隔離 `VM` `3` 台） |
| **`SLS-F3`** · *事前割当型 `Cinder` 準備金の健全性* | `CinderReserveBank`（`I8`/`I9`）はいかなる子エージェントも委譲マイクロジュール上限を超過することを防ぎ、失効時に `I1` を厳密に保存する | 並行細分化、アンダーフロー、または `CDT` 失効のいずれかが `>= 1 µJ` の漏洩・二重計上を起こすか、ステップ `25 / 25` を超える実行を許すこと | Rustプロパティテストおよび選択公理フリーの `Lean 4.36.0` 証明（`sorry` `0` 件）で検証済み；物理ハードウェア割込みレイテンシに起因する有界な閾値超過後の命令スキッド（約 `1-5 µs`）はガード準備金に対して計上される |
| **`SLS-F4`** · *`PreClassifier` ルーティング再現率* | `0 pJ` の `PreClassifier -> Tier-A -> Tier-B` カスケードは意味的タスク精度を維持しつつジュールを `8.90×-17.09×` 削減する | 曖昧な自然言語の敵対的言い回しが `Tier-B` へエスカレートせず、誤って `PreClassifier` または `Tier-A` に捕捉されること | 信頼度閾値付きの棄権により不確実な入力は `Tier-B` へエスカレートする；オープンエンドなマルチターン対話における棄権閾値の較正は引き続き活発な評価フロンティアである |
| **`SLS-F5`** · *`TCB` コード行数上限（`I11`）* | ニューラル封じ込め、`SLS`、`JOUARENA`、およびKulisch台帳を追加しても `joule-os-kernel` が `50,000` `LoC` を超えることは決してない | いずれかの機能コミットがRing-0 `joule-os-kernel` を `50,000` `LoC` 超に増やすか、Ring-3の `waios-*` クレートに `unsafe` コードを導入すること | `x86_64` で `28,001` `LoC`、`Fairphone 6` で `36,828` `LoC`、Ring-0追加行数 `+0` 行にて `joule-os-tcb` のCIゲート `15 / 15` 合格 |
| **`SLS-F6`** · *非単調トランザクション調停* | `CALM` `JoinSemilattice` 収束（バリア `0`）は厳密に単調な状態更新にのみ適用される | バリアフリーの `CALM` ゴシップを非単調操作（排他的在庫減算や鍵失効など）に直接適用するとスプリットブレイン異常が生じること | `CALM` 定理 [17] により強制：単調なテレメトリ/ルーティング状態はバリア `0` の半束（`250 / 250` 収束）を用い、非単調なスロット昇格/ロールバックは明示的なエポック・バリア（`tx_epoch`）を進める |

---

<div id="references" class="anchor-alias" aria-hidden="true"></div>

## 参考文献

<ol data-refs>
<li>J. H. Saltzer and M. D. Schroeder, "The protection of information in computer systems," <i>Proceedings of the IEEE</i> 63(9), pp. 1278-1308, 1975; M. S. Miller, K.-P. Yee, and J. Shapiro, "Capability myths demolished," Technical Report SRL2003-02, Johns Hopkins University Systems Research Laboratory, 2003.</li>
<li>Omarchy Project (Basecamp / 37signals open-source developer Linux distribution), <i>Omarchy v4 ("Quattro"): Arch Linux, Hyprland, Quickshell, Limine/Snapper, and coding-agent shell integration</i>, release documentation, 2025-2026. https://omarchy.org</li>
<li>K. Mei, X. Zhu, W. Xu, W. Hua, M. Jin, Z. Li, S. Xu, R. Ye, Y. Ge, and Y. Zhang, "AIOS: LLM Agent Operating System," in <i>Conference on Language Modeling (COLM) / arXiv:2403.16971</i>, Rutgers University, 2024-2025. https://arxiv.org/abs/2403.16971</li>
<li>G. Klein, K. Elphinstone, G. Heiser, J. Andronick, D. Cock, P. Derrin, D. Elkaduwe, K. Engelhardt, R. Kolanski, M. Norrish, T. Sewell, H. Tuch, and S. Winwood, "seL4: Formal verification of an OS kernel," in <i>Proceedings of the ACM SIGOPS 22nd Symposium on Operating Systems Principles (SOSP)</i>, pp. 207-220, 2009. doi:10.1145/1629575.1629596</li>
<li>R. Gu, Z. Shao, H. Chen, X. N. Wu, J. Kim, V. Sjöberg, and D. Costanzo, "CertiKOS: An extensible architecture for building certified concurrent OS kernels," in <i>12th USENIX Symposium on Operating Systems Design and Implementation (OSDI)</i>, pp. 653-669, 2016.</li>
<li>C. Biffle, B. Cantrill, et al., <i>Oxide Hubris: A small open-source Rust microcontroller operating system for deeply embedded root-of-trust systems</i>, Oxide Computer Company, 2021-2026. https://hubris.oxide.computer</li>
<li>X. Peng, et al., "Asterinas: A Linux ABI-compatible, general-purpose Rust framekernel OS with a small and sound OSTD trusted computing base," in <i>USENIX ATC / EuroSys</i> technical reports, 2024-2026. https://asterinas.github.io</li>
<li>K. Boos, N. Liyanage, R. Ijaz, and L. Zhong, "Theseus: An experiment in operating system structure and state management," in <i>14th USENIX Symposium on Operating Systems Design and Implementation (OSDI)</i>, pp. 1-19, 2020.</li>
<li>H. Chen, et al., "Microkernel goes general: Performance and compatibility in the HongMeng production microkernel," in <i>18th USENIX Symposium on Operating Systems Design and Implementation (OSDI)</i>, pp. 465-485, 2024; Fuchsia Project, <i>Zircon Kernel Concepts and Handle Capabilities</i>, 2024-2026.</li>
<li>D. Bittman, P. Alvaro, P. Mehra, D. D. E. Long, and E. L. Miller, "Twizzler: A data-centric OS for non-volatile memory," in <i>USENIX Annual Technical Conference (ATC)</i>, pp. 65-80, 2020.</li>
<li>G. C. Hunt and J. R. Larus, "Singularity: Rethinking the software stack," <i>ACM SIGOPS Operating Systems Review</i> 41(2), pp. 37-49, 2007. doi:10.1145/1243418.1243424</li>
<li>A. Baumann, P. Barham, P.-E. Dagand, T. Harris, R. Isaacs, S. Peter, T. Roscoe, A. Schüpbach, and A. Singhania, "The multikernel: A new OS architecture for scalable multicore systems," in <i>Proceedings of the ACM SIGOPS 22nd Symposium on Operating Systems Principles (SOSP)</i>, pp. 29-44, 2009. doi:10.1145/1629575.1629579</li>
<li>H. Zeng, C. S. Ellis, A. R. Lebeck, and A. Vahdat, "ECOSystem: Managing energy as a first class operating system resource," in <i>10th International Conference on Architectural Support for Programming Languages and Operating Systems (ASPLOS)</i>, pp. 123-132, 2002.</li>
<li>A. Roy, S. M. Rumble, R. Stutsman, P. Levis, D. Mazières, and N. Zeldovich, "Energy management in mobile devices with the Cinder operating system," in <i>Proceedings of the Sixth European Conference on Computer Systems (EuroSys)</i>, pp. 139-152, 2011. doi:10.1145/1966445.1966459</li>
<li>Open Interface Engineering, "The Search for JouleOS: Capability Microkernel, Prospective Cinder Reserves, and Crash-Atomic JOUARENA," <code>joule-os-sota</code> and <code>hardware-invariance</code> Horizons <code>waiOS-H37</code>-<code>waiOS-H38</code>, 2026. <a href="/products/jouleos/">/products/jouleos/</a></li>
<li>Open Interface Engineering, "Clean-Room Core vs. Drop-In Standards Bridge (`Kit #9`: Wasmtime fuel vs. 10.36x physical DRAM RAPL divergence)," 2026. <a href="/standards/">/standards/</a></li>
<li>J. M. Hellerstein and P. Alvaro, "Keeping CALM: When distributed consistency is easy," <i>Communications of the ACM</i> 63(9), pp. 72-81, 2020. doi:10.1145/3369736</li>
</ol>
