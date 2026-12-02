---
title: "仮想シリコンから Liquid Silicon へ：合流射、ライブ Mill-Core 固化、および未来・現在型因果投機"
deck: "固定チップ型バイトストリームOS基盤およびコーディネータ中継型仮想アクセラレータから、5社のシリコンベンダを横断する合流的な計算射へのアーキテクチャ移行を辿る。ゼロコピー・シングルレベル・ストア、オンチップ・ワークグループ・バタフライ・メガカーネル、実行時 Mill-Core 固化、CEGIS 修復により 337 ns/クエリで動作する Bonsai-1.7B-Q1_0 実英語コンパイル、50,201 tok/s を達成する第12基盤 Qualcomm Dragonwing QCM6490 FastRPC DMA-BUF + QNN HTP V68、2つの同時破損を修復する5ベンダ・ビザンチン・クォーラム、網羅的 2^64 状態 WebAssembly 形式同値証明、および 46,918 個の MOSFET と 2,296 本の SPEF 寄生ネットにわたる SkyWater 130 nm ポストレイアウト ngspice 47 KLU アナログ過渡サインオフを、20 個の Lean 4.36.0 定理および 6 個の Kani 0.68.0 記号ハーネスとともに統合する。"
lang: "ja"
source: "liquid-silicon"
complete: true
---

<div id="from-virtual-silicon-to-liquid-silicon-confluent-morphisms-live-mill-core-solidification-and-future-present-causal-speculation" class="anchor-alias" aria-hidden="true"></div>

*改訂 Wave-12、2026年12月2日。対話型ブリッジ：[/liquid-silicon/](/liquid-silicon/)。データおよびコード：[research.openie.dev/data/](/data/) · [Hardware Constellation](/hardware-constellation/)。*

<div id="abstract" class="anchor-alias" aria-hidden="true"></div>

## 要旨

アクセラレーテッド・コンピューティング向けのソフトウェア基盤は歴史的に、2つの脆い体制の間で揺れ動いてきた。ハードウェアを固定された命令フェッチ型チップとして扱い、永続状態を直列化されたバイトストリームとして扱う*過去・過去（Past-Past）*体制（`1970-2015` 年）と、レガシーなオペレーティングシステムのソケットおよびネットワークパイプをコーディネータ・スケジュール型の仮想アクセラレータ内部に包み込む*過去・現在（Past-Present）*体制（`2020-2026` 年）である。初期の Phase 1 仮想シリコン・エミュレーション（`vSilicon`）を監査すると、標準ネットワーキング越しのチップ模倣が密線形代数で破綻する理由が明らかになる。疎な状態ベクトル戦略およびイベント駆動戦略は評価対象の `2 / 9` のワークロードで勝利した（構造化低エンタングルメント回路で `vQPU` が `79,365×`、`vSNN` が `1.1×`）ものの、密行列戦略はモノリシックな特定用途向け集積回路（`ASIC`）に対して `3.4×` から `40×` 遅れを取った。細粒度のシストリック依存関係を `20 µs` の Transmission Control Protocol（`TCP`）ホップおよびカーネル逆直列化キュー越しにルーティングすることは、通信回避レイテンシ下界に違反するためである。

本稿は、計算がいかなる静的なチップトポロジの模倣もやめ、稼働中のワークロードに合わせて異種混合プロセッサ、メモリ階層、および代数表現を再形成する合流的かつビット完全一致の数学的射（confluent morphism、`H_proc = 0`）として流れる実行アーキテクチャ、*未来・現在（Future-Present）*型の **Liquid Silicon**（`waios-liquid`）を提示する。6つの物理的レバー、すなわちゼロコピー・シングルレベル・ストア・バインド（`2.92-5.07 ns`）、サブビット・ルックアップおよび厳密なピタゴラスGivensバタフライ作用素モーフィング（次元 `4,096` で算術演算を `> 227×` 削減）、ライブ実行時 **Liquid Mill Core** 固化（`33.1×-53.0×` のレイテンシ高速化および `33.3×-50.1×` のエネルギー削減を達成し、実際の学習済み `Qwen3-8B` および `Bonsai-1.7B` 重み、Phase 8 において `CEGIS` Pass-2 修復で Pass-1 定数幻覚を捕捉し未知の英語クエリ `10,000` 件を `Apple M3 Ultra` 上で **`337 ns/query`**（`86,997,466×` 高速）、`NVIDIA Jetson AGX Thor` 上で **`1,259 ns/query`**（`815.0 mJ` 対 `20.51 kJ` = `161,647,890×` 高速かつ **`TI INA238` レールシャント `measured_j` を `4,999.8×` 低減**、`5ac0c10d…`）にて実行する反証ゲート付き実英語 `1`-bit `Bonsai-1.7B-Q1_0 -> WAIOS-SLS` コンパイラ、ならびにオンライン `Titans` 整数低ランク適応（`LoRA`）可塑性へと拡張）、ケイパビリティ有界な $K = 4$ 因果投機（実効コミット `2.998-4.61 µs` に加え、`NVIDIA`（`Blackwell`）`Jetson Thor` のデコード・レイテンシを **`2.76×`** 短縮して **`740.4 µs/tok`** へ、物理シャント `measured_j` を **`2.62×`** 低減して **`2.160 J`** へ、`Apple M3 Ultra` の `Qwen3-8B` レイテンシを **`2.55×`** 短縮して **`305.2 µs/tok`** へと引き下げる適応的投機マルチトークン圧縮）、6次元直交資源重ね合わせ（ホスト密度 `4.00×`）、および異種物理基盤の合成にわたり、我々は **Phase 8 および Phase 9** に至る **5社のシリコンベンダおよび12種以上のビット完全一致の物理・ニューロモーフィック・形式・ファウンドリ基盤**上で Liquid Silicon を評価する。すなわち、5ベンダ・ビザンチン・クォーラム（`Apple M3 Ultra` `Metal`、`AMD` `Zen 5` `Radeon 8060S` Vulkan + `Radeon Pro Vega 64` `Metal 3`、`NVIDIA` `Blackwell` `Jetson Thor`、`Qualcomm Dragonwing QCM6490` `Adreno 643` Vulkan + **第12実行基盤** FastRPC `DMA-BUF` + `QNN v2.42.0 HTP V68` + `Hexagon v68` による **`19.92 µs/tok` = `50,201 tok/s`** および `65.15 µJ/tok` `reported_j` `48536faf…`、ならびに **第5シリコンベンダ** `Intel Xeon W-2150B AVX-512` による `2.998 µs` 投機コミットと **`2` つの同時ビザンチン・シリコン破損を修復**する `resolve_bft_quorum_5`）；ベアメタル `seL4 Microkit 2.1.0`（`Arm Cortex-M55`）；**網羅的 $2^{64}$ 状態 `.wasm` `QF_BV` 形式同値証明**（隠れ分岐 `x = 734,921,107` を `17.4 ms` で反証する `UNSAT` Miter AIG）で検証された `wasm32-wasip1` およびクロスエンディアン（`s390x`、`powerpc64`、`riscv64gc`、`armv7`、`riscv32imac`）カプセル；`SynSense Xylo SYNS65302` `CuBa-LIF` スパイキング SNN（`b7ab533d…`）；`DSP` `0` 個のデュアルベンダ `FPGA` ビットストリーム（**`177.71 MHz`** `Artix-7` および **`133.51 MHz`** `iCE40HX8K`）と網羅的 $2^{32}$ `SMT` `BMC`；ならびに **`SkyWater 130 nm`** `GDSII`（`sky130_fd_sc_hd`、`DRC = 0`、`LVS = 0`）と `100%`（`2,296 / 2,296` 本）の `OpenRCX SPEF` 寄生ネット（`6,583 fF`、`139,085 Ω`）に対する**フルチップ `46,918` MOSFET ポストレイアウト `ngspice 47` `BSIM4v4.5` `KLU` 連続時間アナログ過渡サインオフ**（Phase 8 の `38` セル・`48 / 48` アナログビット `57e064b2…` を拡張し、**`256 / 256` 個のポストレイアウト・アナログ出力パッドサンプル**が `#![no_std]` Rust とビット単位で一致することを証明：`498eb273…`、`NM_min = 539 mV`、`819 ps` `clk->out_valid`、`43 pJ/vec`）である。**`20` 個すべての選択公理フリー `Lean 4.36.0` 定理**（`sorry` `0` 件、`Classical.choice` `0` 件）および **`6 / 6` 個の `Kani 0.68.0` 記号 Rust `MIR` ハーネス**が機械検証されている。

**平易な言葉で**

1. 通常のコンピュータ群を低速なオペレーティングシステムのネットワークパイプ越しに接続して単一の専用配線された行列チップのふりをさせようとしても、大きく敗北する（`3.4×-40×` 遅い）。オペレーティングシステム境界を跨いでメッセージをコピーし展開する処理の方が、計算そのものよりも長い時間を要するためである。
2. Liquid Silicon は凍結されたチップレイアウトを模倣する代わりに、数学の形状を変化させ、オペレーティングシステムのコピー税を排除する。未知のタスクは自動的に極小の高速カーネル（「Liquid Mill Core」）へとコンパイル・自己検査される。Phase 8 では、反証ゲート付きの `1`-bit `Bonsai-1.7B-Q1_0 -> WAIOS-SLS` コンパイラが `CEGIS` Pass-2 修復によって Pass-1 定数幻覚を捕捉し、未知の英語クエリ `10,000` 件を `Apple M3 Ultra` 上で **`337 ns/query`**（`86,997,466×` 高速）、`NVIDIA Jetson AGX Thor` 上で **`1,259 ns/query`**（**`TI INA238` レールシャント `measured_j` を `4,999.8×` 低減**）にて処理する。一方、`Titans` `LoRA` は `86.6-106.2 µs` でオンライン適応し、`Qualcomm Dragonwing QCM6490` は FastRPC `DMA-BUF` + `QNN HTP V68` + `Hexagon v68` により **`50,201 tok/s`**（`19.92 µs/tok`）を達成する。
3. **Phase 8 および Phase 9** にわたり、**競合する5社のシリコンベンダ**（`Apple`、`AMD`、`NVIDIA`、`Qualcomm`、および `resolve_bft_quorum_5` で `2` つの同時ビザンチン破損を修復する `Intel Xeon W-2150B AVX-512`）、ベアメタル `seL4`、全 **$2^{64}$ 状態**で証明された `.wasm` カプセル（`UNSAT` Miter AIG）、`SynSense Xylo SYNS65302` スパイキング・ニューロモーフィック・チップ、デュアルベンダ `FPGA` ビットストリーム、および **`46,918` 個の MOSFET と `2,296 / 2,296` 本の `OpenRCX SPEF` 寄生ネットを含む `SkyWater 130 nm` フルチップ・ポストレイアウト `ngspice 47` `KLU` アナログ過渡サインオフ**（出力パッド `256 / 256` サンプルが Rust とビット完全一致、`NM_min = 539 mV`、`819 ps`、`43 pJ/vec`）で検証した結果、すべての基盤が完全に同一の `BLAKE3` ダイジェスト（`0` ビットのドリフト）を出力し、**`20` 個の選択公理フリー `Lean 4.36.0` 定理**および **`6 / 6` 個の `Kani 0.68.0` 記号ハーネス**によって裏付けられた。

<div id="terms-and-evidence-labels" class="anchor-alias" aria-hidden="true"></div>

## 用語とエビデンスラベル

<ul id="terms">
<li>ASIC, CPU, GPU, NPU, TPU, LPU, RDU, IPU, DPU, QPU, SNN, MCU, FPGA, CGRA, SoC：特定用途向け集積回路、中央処理装置、グラフィックス処理装置、ニューラル処理装置、テンソル処理装置、言語処理装置、再構成可能データフロー装置、インテリジェンス処理装置、データ処理装置、量子処理装置、スパイキング・ニューラルネットワーク、マイクロコントローラ・ユニット、フィールド・プログラマブル・ゲート・アレイ、粗粒度再構成可能アレイ、およびシステム・オン・チップである</li>
<li>POSIX, VFS, TCP, UDP, HTTP, IP, WAN, LAN, RPC, IPC, ABI, API, CLI, UI, HTML, JSON：Portable Operating System Interface、仮想ファイルシステム、Transmission Control Protocol、User Datagram Protocol、Hypertext Transfer Protocol、Internet Protocol、広域ネットワーク、ローカルエリア・ネットワーク、遠隔手続き呼出し、プロセス間通信、アプリケーション・バイナリ・インタフェース、アプリケーション・プログラミング・インタフェース、コマンドライン・インタフェース、ユーザ・インタフェース、HyperText Markup Language、およびJavaScript Object Notationである</li>
<li>ISA, ARM64, SIMD, SIMT, VLIW, MIMD, BSP, NoC, DMA, IOMMU, SMMU, VT, PMIC：命令セットアーキテクチャ、64ビットArmアーキテクチャ、単一命令複数データ、単一命令複数スレッド、超長命令語、複数命令複数データ、バルク同期並列、ネットワーク・オン・チップ、ダイレクトメモリアクセス、入出力メモリ管理ユニット、Arm System Memory Management Unit（`SMMUv3`）、Virtualization Technology for Directed I/O（`VT-d`）、および電源管理集積回路である</li>
<li>SRAM, DRAM, HBM, UMA, DDR, LPDDR, ROM, XIP, CXL, RDMA, PCIe, OAM, NVSHMEM：静的ランダムアクセスメモリ、動的ランダムアクセスメモリ、高帯域幅メモリ（`HBM3e`）、統合メモリアーキテクチャ、ダブルデータレート・メモリ（`DDR5`、`LPDDR5`）、読取り専用メモリ、エクスキュート・イン・プレース（直接実行）、Compute Express Link、リモート・ダイレクトメモリアクセス、Peripheral Component Interconnect Express、Open Accelerator Module、およびNVIDIA OpenSHMEMライブラリである</li>
<li>CMOS, ReRAM, TCAM, DIMC, CPO, OFDMA, ICA, MPK, DSL, ILP, DP, GEMM, FLOPS, TOPS, ECC, SDC：相補型金属酸化膜半導体、抵抗変化型メモリ（`L-Si`）、3値連想メモリ、デジタル・インメモリ計算、コパッケージド・オプティクス、直交周波数分割多元接続、Intelligent Compute Architecture、Mirage Persistent Kernel、ドメイン固有言語、整数線形計画法、動的計画法、汎用行列乗算、毎秒浮動小数点演算回数、毎秒テラ演算回数、誤り訂正符号メモリ、およびサイレント・データ破損である</li>
<li>LLM, AI, HPC, FHE, KV, MLA, MoE, ONNX, MCP, WASM, WGSL, RADV, SPIR：大規模言語モデル、人工知能、高性能計算、完全準同型暗号、キー・バリュー注意キャッシュ、マルチヘッド潜在注意、混合エキスパート、Open Neural Network Exchange、Model Context Protocol、WebAssembly、WebGPU Shading Language、Mesa Radeon Vulkanドライバ、およびStandard Portable Intermediate Representation（`SPIR-V`）である</li>
<li>WAIOS, SLS, ZC1, JOUARENA, CALM, ACI, CRDT, BFT, RRNS, LUT, LUT4, LUT6, BPW, MAC, T-MAC, HV, DAG：Hardware-Invariant Operating Substrate（`waiOS`）、シングルレベル・ストア、ゼロコピー第1版エクステント形式（`WAIOS-SLS-ZC1`、マジック `WSLSZC01`）、クラッシュアトミック・ケイパビリティ・アリーナ、Consistency As Logical Monotonicity、結合的・可換・冪等な半束性質、競合フリー複製データ型、ビザンチン障害耐性、冗長剰余数系、ルックアップテーブル（`SIMD-LUT4`、`JouleBit-LUT6`）、重みあたりビット数、積和演算、3値ルックアップテーブル積和演算、ハイパーベクトル（`BinaryHV`）、および有向非巡回グラフである</li>
<li>PD, TCB, CDT, MCS, CapDL, EL0, CNTPCT, WLIQP2P1, WLIQCLU1, WLIQKV01, WAIOSZM1：保護ドメイン、信頼計算基盤（または `seL4` オブジェクト再型付け文脈におけるスレッド制御ブロック）、ケイパビリティ派生木、混合クリティカリティ・スケジューリング、Capability Distribution Language、例外レベル0、Arm物理カウンタ・タイマレジスタ（`CNTPCT_EL0`）、ピアツーピア・ゼロコピー・メッシュのワイヤマジック、4ベンダ・クラスタのワイヤマジック、分離型整数 `KV` キャッシュのワイヤマジック、およびゼロコピー・メッシュフレームのマジックである</li>
<li>RTL, DFF, DSP, DSP48, DSP48E1, SB, MAC16, IDCODE, SLICE, LUTX, FFX, GDSII, PVT, STA, WNS, DRC, LVS, PDK, SMT, BMC, QF, BV, BTOR2, VCD, SBY, EQY, LSB, MSB, GGUF, LoRA, SLA, WASM32, RO, M55：レジスタ転送レベル（`Verilog-2005`）、D型フリップフロップ、デジタル信号プロセッサ、Xilinx `DSP48`/`DSP48E1` 乗算器スライス、Lattice `SB_MAC16` ハード乗算器ブロック、Joint Test Action Groupシリコン識別コード、Xilinx Artix-7論理資源（`SLICE_LUTX`、`SLICE_FFX`）、Graphic Data System IIウェハ・フォトマスク形式、プロセス・電圧・温度の産業用コーナー包絡、静的タイミング解析（`OpenSTA 2.7.0`）、最悪負スラック、デザインルール・チェック、レイアウト対回路図チェック、プロセス設計キット（`sky130_fd_sc_hd`）、充足可能性モジュロ理論、有界モデル検査、限量記号なし固定幅ビットベクトル論理（`QF_BV`）、`BTOR2` ワードレベル・モデル検査形式、Value-Change Dump波形証人、SymbiYosys（`sby`）、Equivalence Checking with Yosys（`eqy`）、最下位バイトおよび最上位バイトのエンディアン、GPT-Generated Unified Format量子化重みコンテナ（`Q4_K_M`、`Q1_0`）、低ランク適応（`PlasticMillCoreOverlay`）、サービス品質保証契約、32ビットWebAssembly（`wasm32-wasip1`）、読取り専用メモリ権限、およびArm `Cortex-M55` マイクロコントローラ・コアである</li>
<li>BLAKE3, SHA, XNU, AMU, RAPL, TI, INA238, DC, RTT, TTFT, QCM6490, FP32, FP16, FP8, BF16, FPU, Q24, ULP, SM, PASS, LIQ：`BLAKE3` 256ビット暗号学的ハッシュ、Secure Hash Algorithm（`SHA-256`）、macOSハイブリッドカーネル（`XNU`）、Apple Activity Monitor Unitエネルギーカウンタ、Running Average Power Limitオンチップ・エネルギーカウンタ、Texas Instruments（`INA238` 高精度デジタル電力モニタ）、直流、往復遅延時間、初回トークン到達時間、Qualcomm `QCM6490` エッジSoC、32ビット・16ビット・8ビット浮動小数点、Brain Floating Point 16、浮動小数点演算ユニット、符号付き40.24固定小数点環、最終桁単位、ストリーミング・マルチプロセッサ、検証合格ステータス、およびLiquid Silicon反証条件プレフィックス（`LIQ-F1` から `LIQ-F6`）である</li>
<li>AMD, NVIDIA, AGX, WSE, HC1, CMU, CUDA, ROCm, HVM, ACF, UTF, POST, GET, KB, MB, GB, TB：Advanced Micro Devices、NVIDIAアクセラレーテッド・コンピューティング、Jetson `AGX` モジュールファミリ、Cerebras Wafer-Scale Engine、Taalas `HC1` マスクROM推論チップ、カーネギーメロン大学、Compute Unified Device Architecture、Radeon Open Computeプラットフォーム、Higher-Order Virtual Machine（`HVM2`）、Enfabrica Accelerated Compute Fabric（`ACF-S`）、Unicode変換形式（`UTF-8`）、HTTP `POST` および `GET` メソッド、キロバイト、メガバイト、ギガバイト、およびテラバイトである</li>
</ul>

本研究におけるすべての定量的数値には明示的な情報源認識論ラベルが付与され、すべてのエネルギー数値には厳格に直交する4つのテレメトリ区分（`measured_j ⊥ reported_j ⊥ est_j ⊥ unmetered`）のいずれかが付与され、区分の境界を越えて合算されることは決してない。

| ラベル | 認識論的適用範囲 |
|---|---|
| **予測**（`Projection`） | 明示されたスケーリング仮定を条件とする将来予測シナリオまたは解析的限界 |
| **企業報告**（`Company-reported`） | 独立した外部監査なしにハードウェアまたはクラウドのベンダが公表したスループット、効率、またはアーキテクチャ指標 |
| **届出値**（`Filed`） | 監査済みの公的規制または調達記録における法定開示値 |
| **文献 / 報告値**（`Literature / Reported`） | 外部研究者が自身の評価ハーネス上で報告した査読付き論文またはプレプリントの測定値 |
| **実測**（`Measured`） | 再現可能な Open Interface Engineering 成果物（`Signed Provenance · Self-Checked`）から得られた決定的実行トレース、実時間計測値、またはエネルギー読取り値である。エネルギー・テレメトリは `measured_j`（NVIDIA Jetson AGX Thor上の `TI INA238` や Qualcomm `QCM6490` 上の `qcom-battmgr` `PMIC` テレメトリなどの外部物理レールシャントまたはボード電力センサ）、`reported_j`（AMD Zen 5上の Linux `RAPL` + `amdgpu hwmon` や Apple Silicon上の `XNU AMU` などのオンダイ・ハードウェア・エネルギーカウンタ）、`est_j`（明示的な解析的単位コストモデル）、および `unmetered`（`board_metered: false` でのビット完全一致、サイクル数、または形式的カーネル証明）を厳格に分離する |

---

<div id="1-temporal-diagnosis--why-chip-imitation-over-legacy-operating-pipes-fails" class="anchor-alias" aria-hidden="true"></div>

## 1. 時間軸的診断：なぜレガシーOSパイプ越しのチップ模倣は破綻するのか

過去50年間にわたる計算アーキテクチャは、数学的意図、オペレーティングシステム状態、およびシリコン実行をどのように結合するかに応じて、3つの明確な時間的体制に分類される [1, 2]。

| 時間的体制 | 中核的なアーキテクチャ前提 | 代表的な基盤（`1970-2026` 年） | 構造的ボトルネック |
|---|---|---|---|
| **1 · 過去・過去**（`1970-2015` 年） | ハードウェアは固定された命令フェッチ型の「名詞」であり、永続状態はフラットなバイトファイルである | ノイマン型命令フェッチ、`POSIX` `VFS` ストリーム、モノリシック `C` カーネル、ベンダ固定の `ISA` および `GPU` ライブラリ | シリコンエネルギーの `90%-99%` が命令フェッチ、レジスタ/HBM間の往復転送、および `22,029×-31,532×` の `POSIX` コールド逆直列化税（ゼロコピー・バインドの `2.92-5.07 ns` に対し `85.34-111.73 µs`；`Measured` [2]）に費やされる |
| **2 · 過去・現在**（`2020-2026` 年） | レガシーな `POSIX` プロセスと `TCP` ソケットを分散スケジューラや仮想チップ・エミュレータで包み込む | コンテナ・オーケストレータ、`GPU`-over-`IP` シム、マルチプロセス推論サーバ、および Phase 1 コーディネータ中継型 `vSilicon` | オンダイのシストリック配線を `20 µs` の `TCP` ソケットとホスト `JSON`/`RPC` フレーミング越しに模倣すると通信回避レイテンシ下界に衝突し、密演算においてネイティブ `ASIC` シリコンに `3.4×-40×` 遅れを取る（`Measured`） |
| **3 · 未来・現在**（`Liquid Silicon`） | 計算は合流射（`H_proc = 0`）であり、ハードウェア特化はミリ秒単位の実行時相転移である | `WAIOS-SLS-ZC1` ゼロコピー・エクステント、永続クロスファブリック・メガカーネル、実行時 **Liquid Mill Core**、`seL4` ケイパビリティ、および $K = 4$ 因果投機 | レガシーなソフトウェア直列化とカーネル起動摩擦を排除；物理的な配線伝搬、メモリ帯域幅、および Landauer / Margolus-Levitin 限界 [3, 4] のみによって制約される |

<div id="11-candid-post-mortem-of-phase-1-virtual-silicon-2--9-wins-vs-3440-dense-deficit" class="anchor-alias" aria-hidden="true"></div>

### 1.1 Phase 1 仮想シリコンの率直な事後検証（`2 / 9` の勝利 対 `3.4×-40×` の密演算劣後）

Open Interface Engineering における仮想シリコン研究の Phase 1 は、*過去・現在*型の問いを立てた。すなわち、*コモディティ・サーバのクラスタは、標準ネットワーキング越しに13種類の専用固体アクセラレータ（`TPU`、`LPU`、`WSE`、`RDU`、`QPU`、`SNN`、および関連アーキテクチャ）を模倣できるか*という問いである。9つの戦略ファミリにわたる実証ベンチマークは、鮮明かつ示唆に富む分岐を示した（`Measured`）。

1. **Phase 1 `vSilicon` が勝利した領域（`2 / 9` 戦略）。** 低エンタングルメント回路シミュレーション（`vQPU`）および疎なイベント駆動型スパイキンググラフ（`vSNN`）においては、ソフトウェア定義の代数的ルーティングがベースラインの汎用実行を **`79,365×`**（素朴な密行列時間発展に対する `vQPU` のテンソルネットワーク/状態ベクトル圧縮）および **`1.1×`**（`vSNN` のイベントスキップ）上回った。アルゴリズム的な疎性が指数関数的計算や沈黙ニューロンの処理を丸ごと迂回したためである。
2. **Phase 1 `vSilicon` が敗北した領域（密演算 `7 / 9` 戦略で `3.4×-40×` 劣後）。** Phase 1 がコーディネータ中継型の `TCP` ワーカ群に跨る密な $O(N^2)$ 浮動小数点行列乗算上でモノリシックなシストリック `TPU` やストリーミング `LPU` をエミュレートしようとした場合、ワットあたりスループットとテールレイテンシはいずれもネイティブ・シリコンに対して `3.4×` から `40×` 遅れを取った。

この失敗メカニズムは、Ballard、Demmel、Holtz、および Schwartz [5] が確立した通信回避下界によって支配されている。それぞれサイズ $M$ のローカル高速メモリを持つ $P$ 台のプロセッサに跨る次元 $N$ の分散密汎用行列乗算（`GEMM`）は、最小帯域幅ワード数 $W_{\text{min}}$ および最小同期メッセージ数 $S_{\text{min}}$ を必要とする。

$$
W_{\text{min}} = \Omega\!\left(\frac{N^3}{P\sqrt{M}}\right), \qquad S_{\text{min}} = \Omega\!\left(\frac{N^3}{P M^{3/2}}\right)
$$

モノリシック `ASIC` 上では、隣接するシストリック・セル間のオンダイ配線レイテンシは1ビットあたり数フェムトジュールでサブナノ秒（約 `0.1-0.5 ns`）に収まる。一方、*過去・現在*型のコーディネータ中継 `POSIX` + `TCP` ループ上では、同期メッセージ1件ごとに約 `20 µs` のカーネルソケット横断（配線レイテンシ比で `40,000×` 低速）、中央コーディネータの折り返し、大域 `BarrierSync` ストール、および `UTF-8`/`JSON` あるいはヒープバッファのコピーが発生する。低速なソフトウェアパイプ越しに固定密回路を模倣する方式では、固定密回路に勝つことはできない。

<div id="12-four-testable-hypotheses-for-the-phase-transition-to-liquid-silicon" class="anchor-alias" aria-hidden="true"></div>

### 1.2 Liquid Silicon への相転移に関する4つの検証可能な仮説

**Liquid Silicon** はこの問いを逆転させる。凍結されたチップを模倣するのではなく、固定シリコンとレガシーソフトウェアの組合せが実時間レイテンシとエネルギーの `90%-99.9%` を浪費しているまさにその境界面を攻略する、命令フリーかつビット完全一致の射（`H_proc = 0`）として計算を表現するのである。本稿全体を通じて、昇順に4つの反証可能な仮説（`H1` から `H4`）を検証する。

- **`H1`（ゼロインピーダンス永続メガカーネル仮説）：** 永続的な CPU/GPU SRAM メガカーネル内部で `POSIX` 逆直列化（`WAIOS-SLS-ZC1`）、CPU対GPU起動キュー、および中間 `HBM` 往復転送を排除することにより、ベンダ横断出力乖離 `0` ビット（`H_proc = 0`）を保ったままエンドツーエンドのマルチパラダイム・レイテンシを `> 50×` 高速化できる。
- **`H2`（ライブ Liquid Mill Core 固化仮説）：** コールドのニューラルまたは密トレースを実行時に蒸留し、反証検査済みのサブビット `SIMD-LUT4` + 厳密ピタゴラス・バタフライ **Liquid Mill Core** へと固化させることにより、ハードウェアの再製造なしに以降の呼び出しで `> 30×` のレイテンシ短縮およびジュール削減を達成できる。
- **`H3`（未来・現在型因果投機仮説）：** 上流入力の到着中に、ケイパビリティ隔離された `Cinder` マイクロジュール副準備金の内部で $K = 4$ 本の合流的継続分岐を事前評価することにより、`WorldCommit` 回収時に厳密な `I1` 整数マイクロジュール保存を維持しつつ実効コミット・レイテンシを `5 µs` 未満へと圧縮できる。
- **`H4`（合流的4ベンダ・クォーラムおよび6次元重ね合わせ仮説）：** Demmel の `2.5D` メモリ複製（メッセージ数を $c^{3/2}$ 削減）、`CALM` 結び半束によるピアツーピア状態収束（大域バリア `0`）、および6次元 `OFDMA` 資源配置を結合することにより、競合する4社のシリコンベンダ（`Apple`、`AMD`、`NVIDIA`、`Qualcomm`）とベアメタル `seL4` 保護ドメインを `0` ビットのドリフトで統合し、単一のビザンチン・ノード障害をリトライゼロで修復できる。

![過去・過去型の固定シリコンとPOSIXバイトストリーム逆直列化、Demmelのレイテンシ壁に衝突する過去・現在型のTCPコーディネータ・チップラッパ、およびWAIOS-SLS-ZC1の2.92 nsゼロコピー・エクステント、永続SRAMバタフライ・メガカーネル、ライブLiquid Mill Core、K=4因果投機を結合する未来・現在型Liquid Siliconを対比する3世代アーキテクチャ図。](/figures/liquid-silicon/temporal-phase-transition.svg)

*図1. 過去・過去（`POSIX` バイトファイル + 固定 `ISA`）および過去・現在（`TCP` コーディネータ・チップラッパ）から未来・現在型 Liquid Silicon（`waios-liquid`）へのアーキテクチャ相転移。[PNG版](/figures/liquid-silicon/temporal-phase-transition.png)も提供されている。*

---

<div id="2-global-survey-of-adjacent-pioneers-and-structural-gaps" class="anchor-alias" aria-hidden="true"></div>

## 2. 隣接する先駆的研究の俯瞰と構造的ギャップ

2025年から2026年にかけて、6つの独立した研究および産業系譜が Liquid Silicon に関連する個別の物理的構成要素を実証したが、そのいずれもが専用ハードウェア・アプライアンスのサイロ、特殊な半導体製造要件、または浮動小数点ドリフトの境界で立ち止まっていた。

| 系譜および代表的システム | 実証された能力（`Literature / Reported` または `Company-reported`） | Liquid Silicon に対する構造的境界 |
|---|---|---|
| **実行時モーフィング・データフロー・シリコン**：NextSilicon `Maverick-2`（`5 nm` `ICA`）[6] | 標準的な C++/Python/HPC バイナリのライブ実行テレメトリを監視し、ホットループをオンダイの空間的 **Mill Core** へと動的にコンパイルすることで、`< 50%` の電力で最大 `6×-10×` の GPU 高速化を報告（`Company-reported`） | 単一のプロプライエタリ `PCIe`/`OAM` アクセラレータ・ダイに閉じ込められており、異種混合の `Apple`/`AMD`/`NVIDIA`/`Qualcomm`/`MCU` フリートに跨ることも `seL4` ケイパビリティ署名付きジュール・レシートを出力することもできない |
| **命令フリー空間ファブリック**：Efficient Computer `Electron E1` [7] | プログラムカウンタゼロ・命令フェッチゼロの生産者対消費者型空間データフロー・タイルへ C/C++ をコンパイルし、スカラー組込み CPU 比で `100×-350×` のエネルギー削減を報告（`Company-reported`） | 既存の異種混合サーバやエッジ SoC 横断のライブ実行時固化ではなく、単一の静的な組込み空間チップを対象としている |
| **デバイスレベルの「Liquid Silicon」**：Zha & Li（`L-Si` / `Meltrix` / `Re-Meltrix`）[8] | セルが論理・メモリ・配線・`TCAM` の間でインプレース変形するモノリシック $\text{HfO}_2$ `ReRAM` アレイを用い、ポスト `CMOS` デバイス層において *Liquid Silicon* の語を提唱（`Literature / Reported`） | 出荷済みの商用シリコン上で動作するソフトウェア定義の仮想ファブリックではなく、特殊な `ReRAM` ウェハ製造を必要とする |
| **時間的パイプライン仮想化および専用配線 `ROM`**：`PipeRench` [9] および Taalas `HC1` [10] | `PipeRench` はサイクル単位のストライプ再構成により深いハードウェア・パイプラインを仮想化（`Literature / Reported`）；Taalas `HC1` は `Llama-3.1-8B` 重みをマスク `ROM` シリコンに焼き込み約 `17,000 tok/s` を実現（`Company-reported`） | Taalas `HC1` は**流動性ゼロ**（モデル変更には新たなマスク製造が必要）という代償と引き換えにゼロフェッチ特化の上限を示した；`PipeRench` は単一チップ `CGRA` のストライプ切替えに留まった |
| **永続 GPU メガカーネルおよびタイル DSL**：CMU `Mirage MPK` [11] および Stanford `ThunderKittens 2.0` [12] | `MPK` はデバイスメモリ・セマフォを用いてマルチ GPU の LLM 推論を単一の永続 GPU メガカーネルへコンパイル（同一 GPU 上の `vLLM`/`SGLang` 比で `1.2×-6.0×`）；`ThunderKittens` は `16×16` SRAM タイル演算を融合（`Literature / Reported`） | データセンター向け `CUDA`/`ROCm` の浮動小数点スタックに限定されており、ベンダ横断のビット完全一致（`H_proc = 0`）、`seL4` DMA 隔離、およびサブビット `LUT` 固化を備えない |
| **非対称フリート・コンパイラおよび合流ネット**：`Pathways` [13]、`Alpa` [14]、Lafont [15]、Taelin `HVM`/`Bend` [16] | `Alpa` は帯域幅の断崖に沿って作用素内並列と作用素間並列を分割；Lafont の Interaction Combinators（`1997` 年）と `HVM` は強 Church-Rosser 合流性（ロック `0`、バリア `0`）を確立（`Literature / Reported`） | ゼロコピーの `WAIOS-SLS-ZC1` ケイパビリティ・ストレージ、ハードウェアシャント/カウンタによるマイクロジュール保存（`Cinder`）、および検証済み4ベンダ GPU/MCU ビット同一性を欠く |

<div id="21-rack-scale-optical-disaggregation-memory-fabrics-and-confluent-reduction" class="anchor-alias" aria-hidden="true"></div>

### 2.1 ラックスケール光分離、メモリファブリック、および合流簡約

計算カーネルにとどまらず、2025年から2026年にかけての3つのインフラストラクチャ転換が、ソフトウェア定義の仮想ダイが物理ラック全体にわたってアドレス指定できる範囲を塗り替えている。

1. **光インターポーザおよびコパッケージド・オプティクス（`CPO`）。** Celestial AI の *Photonic Fabric* や Lightmatter の `Passage` 3次元光インターポーザ（総二分割帯域幅 `> 200 Tbps`、`Company-reported`）といったシステムは、ラックレベルのメモリアクセス・レイテンシを平坦化し、計算ダイを同一パッケージ内の `HBM` スタックから切り離す。
2. **直接メモリ意味論ネットワーキングおよび `KV` 中心の分離（Disaggregation）。** `CXL.mem` 対 Ethernet ブリッジ（ヘッドレス `DRAM` プール上で `89.6%` の `TTFT` 短縮を報告する `Enfabrica ACF-S` `3.2 Tbps` メモリファブリック、`Company-reported`）、`KV` キャッシュ分離型サービング（`Mooncake` [17]）、およびピアツーピア異種混合 `RDMA`-over-`Thunderbolt` クラスタリング（`Exo` クラスのローカルメッシュ）は、メモリ容量（`$/GB`）と行列スループット（`$/TOPS`）を単一パッケージの硬直的な比率で購入する必要がないことを実証している。
3. **分散ロックの排除としての強合流性。** Lafont の Interaction Combinators [15] においては、計算可能なすべての関数が3種類のノード（*Constructor*、*Duplicator*、および *Eraser*）上の局所書換えへと帰着し、**強 Church-Rosser 性**を満たす。すなわち、状態 $G$ が1ステップで $G_1$ へ簡約され、独立な1ステップで $G_2$ へ簡約されるならば、両経路は高々1ステップで再び合流する。作用素グラフを厳密整数環（`H_proc = 0`）および単調な結び半束状態マージに制限すると、簡約順序は結果の `BLAKE3` ダイジェストを一切変化させ得ないため、`Apple`、`AMD`、`NVIDIA`、および `Qualcomm` ノードに跨る独立したタイル群を分散ロックゼロで並行評価することが可能となる。

これらの系譜を統合することで、Liquid Silicon が埋める正確なギャップが浮かび上がる。すなわち、*Taalas 流のゼロフェッチ・カーネル特化*、*NextSilicon 流のライブ実行時ホットスポット固化*、*Mirage/ThunderKittens 流のゼロ起動 SRAM 常駐*、および *Lafont/CALM 流のロックフリー合流性*を、`0` ビットの決定的合意のもとで出荷済みのコモディティ `Apple`、`AMD`、`NVIDIA`、`Qualcomm`、および `Arm` ベアメタル・シリコン全体にわたって同時に達成することである。

---

<div id="3-six-physical-levers-of-the-liquid-silicon-architecture" class="anchor-alias" aria-hidden="true"></div>

## 3. Liquid Silicon アーキテクチャの6つの物理的レバー

<div id="31-lever-1--collapsing-the-31532-deserialization-and-kernel-launch-tax" class="anchor-alias" aria-hidden="true"></div>

### 3.1 レバー 1：`31,532×` の逆直列化およびカーネル起動税の解消

従来の `Linux + Python` 推論スタックを実行する数キロワット級のアクセラレータであっても、`batch = 1` の実時間レイテンシの大部分をホスト対デバイス起動キュー、`ioctl` 遷移、`POSIX` ファイル読出し、および中間 `HBM` 往復転送に費やしている。Liquid Silicon は作用素を `WAIOS-SLS-ZC1` シングルレベル・ストア（`WSLSZC01`）内部の不変な `BLAKE3` 封印済みエクステントとして直接マウントし、Apple Silicon 上での `41,824 B` コールド・テンソル・バインド・レイテンシを `91.98 µs` から **`2.92 ns`（`31,532×` の高速化、ヒープ割当 `0` バイト）** へと短縮する（`Measured` [2]）。CPU コア、`Metal`/`Vulkan` `WGSL` ワークグループ、および `seL4` 保護ドメインにわたる永続タイルワーカはピン留めされたリングバッファ上に常駐し続け、カーネル起動システムコールをサブマイクロ秒のキャッシュライン通知またはドアベル通知に置き換える。

<div id="32-lever-2--algebraic-operator-morphing-simd-lut4--exact-pythagorean-givens-butterfly" class="anchor-alias" aria-hidden="true"></div>

### 3.2 レバー 2：代数的作用素モーフィング（`SIMD-LUT4` + 厳密ピタゴラス Givens バタフライ）

密射影ごとに $2N^2$ 回の浮動小数点積和演算を力任せに実行する代わりに、Liquid Silicon は代数的作用素計算量とビット幅表現の双方を変換する。

$$
G_{\text{alg}}(N) = \underbrace{\frac{2N^2}{3N\log_2 N}}_{\text{Butterfly vs. Dense } (227.56\times \text{ at } N = 4096)} \times \underbrace{\frac{16\text{ bits}}{0.461\text{ BPW}}}_{\text{WAIOS SIMD-LUT4 } (34.71\times \text{ bandwidth})} \times \underbrace{\frac{O(N)}{O(1)}}_{\text{BinaryHV Associative Recall}}
$$

三角超越関数ドリフト（`sin`/`cos` の `ULP` 不一致）を生じさせることなく、`Metal`、`RADV Vulkan`、`NVIDIA Vulkan`、`Turnip Adreno Vulkan`、およびベアメタル `no_std` CPU にわたって **`0` ビットのベンダ横断ドリフト（`H_proc = 0`）** を保証するため、`ExactButterflyOperator` は構造化直交混合を $a^2 + b^2 = c^2$ を満たす **8個の正準整数ピタゴラス Givens 三つ組** $(a, b, c) \in \{(3,4,5), (4,3,5), (5,12,13), (12,5,13), (8,15,17), (7,24,25), (20,21,29), (9,40,41)\}$ に制限する。任意の整数対 $(x, y) \in \mathbb{Z}^2$ に対して、非スケール Givens 写像 $(u, v) = (ax - by,\; bx + ay)$ は $\mathbb{Z}$ 上で厳密な2次 $L_2$ ノルム保存を満たす。

$$
u^2 + v^2 = (ax - by)^2 + (bx + ay)^2 = (a^2 + b^2)(x^2 + y^2) = c^2(x^2 + y^2)
$$

`liquid_butterfly.wgsl` の内部では、`512 × 512` の3値 `T-MAC` 射影と $\log_2(512) = 9$ 層すべてのピタゴラス Givens バタフライ層が融合され、オンチップ・ワークグループ `SRAM`（`var<workgroup> smem: array<i32, 512>`、**中間 `HBM` または `DRAM` 往復転送 `0` 回**）の内部で完全に完結する単一の GPU コンピュート・ディスパッチとして動作する。

<div id="33-lever-3--live-runtime-solidification-into-liquid-mill-cores" class="anchor-alias" aria-hidden="true"></div>

### 3.3 レバー 3：「Liquid Mill Core」へのライブ実行時固化

実行時ホットスポット特化と決定的下方コンパイル（`waios-compile` + `ib_vsilicon::Composer`）を統合することで、コールドまたは新規のタスクは高容量の密パス（$E_{\text{cold}}$）上で一度だけ実行され、その後ランタイムが決定的な作用素トレースを抽出し、コンパクトな `SIMD-LUT4` + `ExactButterflyOperator` **Liquid Mill Core**（$E_{\text{distill}}$）をコンパイルし、保留証人（held-out witnesses）に対して振る舞い事後条件の反証検査を行った上で、得られた `WAIOS-SLS-ZC1` エクステントをアトミックにマウントする。$N \ge 2$ 回の呼び出し（$N = n_{\text{tail}} + 2$）にわたって、累積エネルギーは次式が成り立つ限り静的な密実行を厳密に上回る。

$$
E_{\text{cold}} + E_{\text{distill}} + (N - 1)\,E_{\text{mill}} < N \cdot E_{\text{cold}} \iff E_{\text{distill}} + (N - 1)\,E_{\text{mill}} < (N - 1)\,E_{\text{cold}}
$$

<div id="34-lever-4--future-present-causal-speculation-and-demmel-25d-confluence" class="anchor-alias" aria-hidden="true"></div>

### 3.4 レバー 4：未来・現在型因果投機と Demmel `2.5D` 合流性

物理的な電磁波伝搬は $v \approx 2 \times 10^8\text{ m/s}$（光ファイバ内で約 `5 µs/km`）に従うため、遠隔クラウド `ASIC` 呼び出しには `40-250 ms` の広域往復レイテンシが課される。Liquid Silicon は **未来・現在型因果投機（Future-Present Causal Speculation）** によって上流到着レイテンシをローカルで隠蔽する。

1. **ケイパビリティ有界な $K = 4$ 分岐事前評価。** 部分トークン、センサフレーム、または `/v1/liquid/prefill` コンテキストバイトがまだストリーミング到着している間に、ランタイムはルート `Cinder` マイクロジュール準備金 $R_0$ を $K = 4$ 個の隔離された投機サンドボックスへと細分化し（$4g \le R_0$）、上位 $K$ 個の合流的継続を事前評価する（$s_0, s_1, s_2, s_3 \le g$）。
2. **`WorldCommit` ポインタ交換と厳密な `I1` 回収。** 最終トリガが到着した際、継続 $k^*$ が一致していれば、コミットはナノ秒単位の `WAIOS-SLS-ZC1` ケイパビリティ・ハンドル交換（エンドツーエンド・コミット `1.58-4.61 µs`）へと帰着し、選択されなかった投機アリーナはゼロ消去（`zero_and_free`）され、未使用のマイクロジュールはルート準備金へと返還される。

$$
R_{\text{final}} + \sum_{k=0}^{3} s_k = \left(R_0 - 4g + \sum_{k=0}^{3}(g - s_k)\right) + \sum_{k=0}^{3} s_k = R_0
$$

3. **Demmel `2.5D` 複製 + `CALM` 半束メッシュ。** マルチノード・クラスタ全体では、不変な `BLAKE3` アドレス指定の `SLS` エクステントをメモリ豊富な $c$ 台のノードへ複製することで同期メッセージ数を $c^{3/2}$ 分の1に削減し（$c = 4 \implies 8\times$ のメッセージ削減 [5]）、同時にピアツーピアの `WLIQP2P1` 状態更新は結合的・可換・冪等（`ACI`）な `CALM` 半束（`calmMax` [18]）を介して**コーディネータ・ホップ `0` 回かつ大域バリア `0` 個**でマージされる。

<div id="35-levers-5--6--six-dimensional-ofdma-superimposition-virtual-foundry-and-cross-physics-composition" class="anchor-alias" aria-hidden="true"></div>

### 3.5 レバー 5 および 6：6次元 `OFDMA` 重ね合わせ、仮想ファウンドリ、および異種物理合成

モノリシックな GPU 割当は、メモリ帯域幅律速フェーズにおいて計算ユニットの最大 `80%` を遊休化させる。Liquid Silicon はすべてのワークロード $w$ および物理ホスト $h$ を6次元の非負資源ベクトルとしてモデル化する。

$$
\mathbf{r}(w) = \bigl(r_{\text{comp}},\, r_{\text{bw}},\, r_{\text{cap}},\, r_{\text{net}},\, r_{\text{joule}},\, r_{\text{therm}}\bigr) \in \mathbb{R}_{\ge 0}^6
$$

相補的な仮想タイル群が直交する部分空間を占有する場合（たとえば計算高密度の `ExactButterflyOperator` タイルを、メモリ容量律速の `10,000` ビット `BinaryHV` 連想想起シャードおよびネットワーク律速の `WLIQP2P1` パイプラインと同時スケジュールする場合）、`OFDMA` 配置エンジンはホストごとの熱包絡およびマイクロジュール包絡を遵守しつつ、`24` 個の仮想アクセラレータ・タイルを `6` 台の物理ホスト上へと高密度実装する（**ホスト密度 `4.00×`**）。

$$
\forall h \in \{1, \dots, 6\}, \quad \sum_{w \in \mathcal{A}(h)} \mathbf{r}(w) \preceq \mathbf{C}(h)
$$

アーキテクトはまた **仮想ファウンドリ（Virtual Foundry）**（`Composer::search`）を呼び出し、`33,600` 通りの `(Operator, PrecisionRing, BridgeLevel)` 三つ組候補を `397-803 µs` で走査し、複合仮想ダイ（サブビット `LUT` コア、ピタゴラス・バタフライ演算器、連想 `BinaryHV` プール、`vQPU` 状態ベクトルスライス、および `seL4` ケイパビリティ・ゲートを結合した実効 `17,152` `TOPS` の `IS-Hyperion-X1-Liquid`）を **`1.08-2.80 µs`** でテープアウトできる。いかなる半導体ファウンドリも、`0 pJ` の形式的ケイパビリティ・ゲート、`1 TB` のコヒーレント連想 `UMA` プール、`0.461 BPW` の `SIMD-LUT4` 保管庫、融合 `WGSL` ワークグループ・シェーダ、およびハードウェア署名付き Kulisch マイクロジュール台帳を単一の物理レチクル上にモノリシック製造することはできないが、Liquid Silicon はそれらを単一の命令フリー仮想ダイへと合成する。

<div id="36-zero-retry-fault-healing-rrns-six-moduli-code--3-of-4-byzantine-quorum" class="anchor-alias" aria-hidden="true"></div>

### 3.6 ゼロリトライ障害修復（`RRNS` 6法符号 + `3-of-4` ビザンチン・クォーラム）

データセンター向けの誤り訂正メモリ（`ECC`）を持たない異種混合のコンシューマ機、エッジ機、およびワークステーション・ノードにわたって運用するには、単一レーンの `SRAM` ビット反転とサイレント・ノード破損（`SDC`）の双方に対する決定的保護が不可欠である。

1. **ノード内 `RRNS` 単一サイクル障害特定。** スカラー・アキュムレータおよび制御タグは、互いに素な6つの法 $\mathcal{M} = \{251, 253, 255, 256\} \cup \{241, 247\}$ 上で符号化され、4チャネルのダイナミックレンジ $M_{\text{data}} = 251 \times 253 \times 255 \times 256 = 4{,}145{,}475{,}840$ を張りつつ、2つの冗長パリティ法（`241`、`247`）によって任意の単一破損剰余チャネルを1パス（リトライ `0` 回）で特定・修復する。
2. **ベンダ間 `3-of-4` `BFT` ダイジェスト・クォーラム。** 4社のシリコンベンダすべてが `H_proc = 0`（`d_Apple = d_AMD = d_NVIDIA = d_Qualcomm = d^*`）を満たすため、決定的選択器 `bftQuorum4(d_0, d_1, d_2, d_3)` は高々1つのベンダ・ノードが任意のビザンチン障害またはサイレント・データ破損を被っても常に `some d^*` を復元する。

$$
\forall d^*, r \in \mathbb{N}, \quad \operatorname{bftQuorum4}(r, d^*, d^*, d^*) = \operatorname{bftQuorum4}(d^*, r, d^*, d^*) = \operatorname{bftQuorum4}(d^*, d^*, r, d^*) = \operatorname{bftQuorum4}(d^*, d^*, d^*, r) = \operatorname{some}(d^*)
$$

従来の浮動小数点クラスタでは、ハードウェア障害が皆無であっても `1-4 ULP` の丸め差異によって各ベンダの出力ハッシュが互いに異なるものになるため、ベンダ横断の厳密ダイジェスト投票を実行することができない。

---

<div id="4-choice-free-lean-4360-mechanization-and-bare-metal-sel4--cortex-m55-containment" class="anchor-alias" aria-hidden="true"></div>

## 4. 選択公理フリーの `Lean 4.36.0` 機械化証明とベアメタル `seL4` / `Cortex-M55` 封じ込め

<div id="41-thirteen-constructive-theorems-liquidsiliconbutterflyandspeculativecinderlean" class="anchor-alias" aria-hidden="true"></div>
<div id="41-twenty-constructive-theorems-and-six-kani-0680-symbolic-rust-mir-harnesses" class="anchor-alias" aria-hidden="true"></div>

### 4.1 20個の構成的定理（`Lean 4.36.0`）および6個の記号検証ハーネス（`Kani 0.68.0`）

Phase 3 から Phase 9 にわたり、`waios-liquid`（`#![no_std]`、`#![forbid(unsafe_code)]`）のすべての代数的、熱力学的、耐障害性、オンライン可塑性、分離型 `KV` 分割、ゲートレベル `Verilog-2005`、ゼロ `DSP` `II = 1` `ASIC` パイプライン、クロスエンディアン・ワイヤ全単射、適応的投機マルチトークン圧縮、`BSIM4v4.5` / ポストレイアウト `SPEF` アナログ雑音余裕、`Bonsai-1.7B-Q1_0 -> WAIOS-SLS` コンパイラの `CEGIS` 修復、5ベンダ・ビザンチン・クォーラム（`resolve_bft_quorum_5`）、$2^{64}$ 状態 `.wasm` 同値性、およびニューロモーフィック `CuBa-LIF` パリティ不変条件は、`Lean 4.36.0`（`WaiosProofs/LiquidSiliconButterflyAndSpeculativeCinder.lean`、`sorry` `0` 件、`Classical.choice` `0` 件、`Quot.sound` `0` 件）内の **`20` 個の選択公理フリー定理**および **`6 / 6` 個の `Kani 0.68.0` 記号 Rust `MIR` ハーネス**によって構成的に検証されている。

| 定理識別子 | `Lean 4.36.0` で検証された形式的命題 | 公理フットプリント |
|---|---|---|
| `pythagorean_rotations_all_eight_exact` | 正準Givens三つ組 `(3,4,5)..(9,40,41)` の全 `8` 個が `a^2 + b^2 = c^2` を満たす | `[]`（公理 `0` 個） |
| `pythagorean_givens_norm_exact` | $\forall a,b,c,x,y \in \mathbb{Z}$, $a^2+b^2=c^2 \implies (ax-by)^2 + (bx+ay)^2 = c^2(x^2+y^2)$ | `[propext]`（選択公理 `0`） |
| `butterfly_4096_and_demmel_25d_dominance` | $N=4096$ にて `ExactButterflyOperator` は密演算 `33,554,432` 回に対し `147,456` 回で完了（`> 227×` 削減）；$c=4$ の `2.5D` は同期メッセージ `800` 件を `100` 件に削減（`8×`） | `[]`（公理 `0` 個） |
| `speculative_cinder_worldcommit_and_millcore_dominance` | $K=4$ 投機 `WorldCommit` 回収にわたる厳密な `I1` 保存 `rootFinal + spentTotal = root0` + 厳密な Mill-Core エネルギー優越 | `[propext]`（選択公理 `0`） |
| `calm_semilattice_aci_zero_barrier` | `Nat` 上の `calmMax` は結合的・可換・冪等（`ACI`）であり、任意のパケット順序入れ替え/重複下でロックフリー収束を保証する | `[]`（公理 `0` 個） |
| `rrns_six_moduli_pairwise_coprime_and_range` | `{241, 247, 251, 253, 255, 256}` の全 `15` 対が $\gcd = 1$ を満たす（ダイナミックレンジ `4,145,475,840`） | `[]`（公理 `0` 個） |
| `bft_four_vendor_quorum_heals_any_single_fault` | `bftQuorum4` は任意の単一不正またはサイレント・データ破損ベンダスロット（`detected_byzantine_slot = 2`）をリトライ `0` 回で修復する | `[propext]`（選択公理 `0`） |
| `thermodynamic_heterogeneous_router_strictly_dominates_static` | インピーダンス整合 `SLA` ルーティング（`SLA` 要求 `100` 件にわたり `AMD Zen 5` 静的配置の `4.10 J` に対しフリート `2.56 J` = `1.60×` ジュール低減）は任意の単一静的ホストを厳密に上回る | `[]`（公理 `0` 個） |
| `plastic_lora_overlay_i64_headroom_and_rollback_exact` | オンライン `Titans` 整数 `LoRA` オーバレイの最悪ケース・アキュムレータ `68,182,605,824 < i64::MAX`（`> 1.35 × 10^8×` の余裕）および読取り専用ベースシリコンへの厳密な `O(1)` Cinder ロールバック | `[]`（公理 `0` 個） |
| `disaggregated_prefill_decode_kv_split_exact` & `verilog_rtl_ternary_pe_matches_software_exact` | ベンダ横断の分離型 `WLIQKV01` `Prefill -> Decode` `KV` 分割はモノリシック実行とビット単位で一致し、`5` 段パイプライン `Verilog-2005` `liquid_silicon_pe` は Rust ゴールデン算術と完全に一致する | `[propext]`（選択公理 `0`） |
| `speculative_draft_verify_lossless_and_latency_dominance` | 逐次デコードに対する可逆な $K = 4$ 投機ドラフト検証のトークン/`KV` 同値性、および `Titans` 適応が受理率を `100%` へと引き上げた後の厳密なレイテンシ優越 | `[]`（公理 `0` 個） |
| `canonical_le32_wire_bijection_endian_invariant` | 正準リトルエンディアン `le32` `WAIOS-SLS-ZC1` ワイヤ符号化は `{32-bit, 64-bit} × {LSB, MSB}` ホスト（`s390x`、`powerpc64`、`riscv64gc`、`armv7`、`riscv32imac`、`wasm32`）にわたってエンディアン不変な厳密全単射をなす | `[propext]`（選択公理 `0`） |
| `pipelined_ii1_ternary_asic_cycle_and_zero_dsp_dominance` | `3` 段 `II = 1` の `liquid_mill_asic_pe` は `DSP` 乗算器ブロック `0` 個（`DSP48E1` `0` 個、`SB_MAC16` `0` 個）で $B$ 本のベクトルを $B + 2$ サイクルにて完了し、ソフトウェア参照レーンと完全に一致する | `[propext]`（選択公理 `0`） |
| `ngspice_bsim4_noise_margin_and_postlayout_spef_pad_exact` *（定理 14-15）* | `BSIM4v4.5` アナログ雑音余裕の禁止帯違反 `0` 件（`27 °C`/`1.80 V` で `NM_min = 540 mV`、`100 °C`/`1.62 V` で `486 mV`、ポストレイアウト `SPEF` で `539 mV`）および `46,918` MOSFET の出力パッド `256 / 256` サンプル完全一致（`498eb273…`） | `[]` / `[propext]`（選択公理 `0`） |
| `bonsai_cegis_pass2_repair_and_qcm6490_htp_dmabuf_parity` *（定理 16-17）* | `Bonsai-1.7B-Q1_0 -> WAIOS-SLS` コンパイラ反証器が Pass-1 定数幻覚を棄却し、未知クエリ上の `CEGIS` Pass-2 修復を保証するとともに、`QCM6490` FastRPC `DMA-BUF` + `QNN HTP V68` のビット完全一致を維持する（`48536faf…`） | `[propext]`（選択公理 `0`） |
| `resolve_bft_quorum_5_double_fault_and_wasm64_xylo_snn_exact` *（定理 18-20 + `6 / 6` `Kani 0.68.0` ハーネス）* | `resolve_bft_quorum_5` が `5` ベンダ（`Apple`、`AMD`、`NVIDIA`、`Qualcomm`、`Intel`）間で任意の `2` 個の同時ビザンチン破損を修復し、`QF_BV` Miter AIG が $2^{64}$ 状態 `.wasm` 同値性（`UNSAT`）を証明し、`SynSense Xylo SYNS65302` `CuBa-LIF` が厳密一致（`b7ab533d…`）を保つ（`6 / 6` `Kani 0.68.0` 記号 `MIR` ハーネス併用） | `[propext]`（選択公理 `0`） |

<div id="42-cold-booted-bare-metal-sel4-microkit-210-aarch64-unknown-none-and-arm-cortex-m55" class="anchor-alias" aria-hidden="true"></div>

### 4.2 コールドブートされたベアメタル `seL4 Microkit 2.1.0`（`aarch64-unknown-none`）および `Arm Cortex-M55`

Liquid Silicon が `POSIX` ランタイム、ヒープアロケータ、および特権的な書込み可能共有メモリを一切必要としないことを検証するため、未変更の `#![no_std]` `waios-liquid` クレートを4つの制限ターゲット（`riscv32imac-unknown-none-elf`、`wasm32-wasip1`、`thumbv8m.main-none-eabi`、および `aarch64-unknown-none`）向けにコンパイルし、`seL4 Microkit 2.1.0` の内部でコールドブートした（`crates/waios-liquid/baremetal/verify_baremetal.sh`、`Measured`）。

- **`Arm Cortex-M55` ファームウェア（`thumbv8m.main-none-eabi`）：** `#![forbid(unsafe_code)]` のまま `5,942,740 B` の静的組込みアーカイブ（`libliquid_fw.a`）へとクリーンにコンパイルされる。
- **`seL4 Microkit 2.1.0` 2保護ドメイン・ハイパーバイザ・イメージ（`loader.img`、`9,253,036 B`、静的 `CapDL` オブジェクト `1,780` 個）：** `liquid_root_pd`（`priority = 200`）と並んで、**書込み可能な共有メモリマッピングがゼロ**（`2,880 B` の `WAIOS-SLS-ZC1` エクステント上で `perms = "r"` のみ）の受動 `liquid_mill_pd`（`priority = 252`）を起動する。同期 `MCS` `microkit_ppcall`（`240,750` `CNTPCT_EL0` ティック）越しに呼び出された `liquid_mill_pd` は、`SIMD-LUT4` + `ExactButterflyOperator` を実行して `BLAKE3` ダイジェスト `c8a89b2d3cca8f9a8443b04e804b43c0ec0637c05a4945791f7f5864a0252966` を返し、ユーザ空間の macOS および Linux ホストとビット単位で完全一致する（`matches_userspace_bit_exact = true`）。同時に `Sel4UntypedArena` の `revoke_cdt_and_zeroize` は全 `5,696` フレームバイトをゼロ消去し（非ゼロ残留バイト `0`）、`IommuSkyTensorTable` は不正な書込みおよび境界外 `DMA` 読出しを阻止する。

---

<div id="5-four-vendor-empirical-evaluation-across-apple-amd-nvidia-and-qualcomm" class="anchor-alias" aria-hidden="true"></div>

## 5. `Apple`、`AMD`、`NVIDIA`、および `Qualcomm` にわたる4ベンダ実証評価

完全な `waios-liquid` ベンチマーク・スイート（サーバ/ワークステーション・ホスト上で `1,000` 反復、`1.65 W` の `QCM6490` エッジシリコン上で `500` 反復）、ライブのノード間 `WLIQP2P1` テレポーテーション、OpenAI 互換 HTTP ゲートウェイ固化、および同時 `4` ベンダ・クラスタ・クォーラムを、以下の4つの物理アーキテクチャにわたって評価した（`Measured`、`Signed Provenance · Self-Checked`）。

1. **`Apple M3 Ultra`（`build`）：** `ARM64` + `Apple Metal` GPU + `XNU AMU` オンダイ・エネルギーカウンタ（`reported_j`）。
2. **`AMD Zen 5`（`fw2`）：** `x86_64` + `AMD Radeon 8060S`（`RADV Vulkan`）+ `Linux RAPL` および `amdgpu hwmon` カウンタ（`reported_j`）。
3. **`NVIDIA Jetson AGX Thor`（`thor`）：** `ARM64` + `Blackwell` GPU（`Vulkan 595.78`）+ 外部 `TI INA238` 直流レールシャント（`measured_j`）。
4. **`Qualcomm QCM6490`（`Particle Tachyon`）：** `ARM64`（`Kryo 670`）+ `Adreno 643`（`Mesa Turnip Vulkan 1.3`）+ `qcom-battmgr` `PMIC`（`1.65 W` 包絡、`measured_j`）。

![2パネル構成の実証図。左パネル：Apple M3 Ultra Metal、AMD Radeon 8060S RADV Vulkan、NVIDIA Jetson Thor Blackwell Vulkan、Qualcomm QCM6490 Adreno 643 Turnip Vulkan、およびベアメタルseL4 Microkit 2.1.0を結集し、4ノード実時間89.74 msかつ同一のBLAKE3ダイジェスト75c803d6...およびc8a89b2d...を達成した4ベンダ連合クラスタ・クォーラム。右パネル：measured_jとreported_jを厳格に分離した上で示す、未来・現在型K=4因果投機、5パラダイム永続メガカーネル、およびライブLiquid Mill Core固化にわたるレイテンシ短縮とハードウェア・エネルギー削減。](/figures/liquid-silicon/four-vendor-megakernel-and-millcore.svg)

*図2. 左：`512 × 512` `batch = 64` の融合ワークグループSRAM `T-MAC + 9層バタフライ`（`75c803d6...`）および `128 × 128` Mill Core（`c8a89b2d...`）における同時4ベンダ CPU/GPU + ベアメタル `seL4` クォーラム（`H_proc = 0`）。右：`TI INA238` / `PMIC` の `measured_j` を `XNU AMU` および `Linux RAPL` の `reported_j` と直交させたまま示したホスト別レイテンシおよびエネルギー比。[PNG版](/figures/liquid-silicon/four-vendor-megakernel-and-millcore.png)も提供されている。*

<div id="51-multi-host-benchmark-telemetry-h1-to-h4-verification" class="anchor-alias" aria-hidden="true"></div>

### 5.1 マルチホスト・ベンチマーク・テレメトリ（`H1` から `H4` の検証）

| 実証項目および指標 | `Apple M3 Ultra`（`AMU` `reported_j`） | `AMD Zen 5`（`RAPL` `reported_j`） | `NVIDIA Jetson Thor`（`INA238` `measured_j`） | `Qualcomm QCM6490`（`PMIC` `measured_j`） | ベンダ横断 `BLAKE3`（`H_proc = 0`） |
|---|---|---|---|---|---|
| **1 · 未来・現在コミット（`K = 4`, `H3`）** | **`3.85 µs`**（`8.2 µJ/op` `reported_j`） | **`3.45 µs`**（`400 µJ/op` `reported_j`） | **`3.79 µs`**（`225 µJ/op` `measured_j`） | **`4.61 µs`**（コールド比 `21.72×`） | `2b27c5fbaa181c67...`（**4/4 完全一致**） |
| **対 ローカル逐次応答 / `45 ms` クラウド WAN** | `14.58×`（`17.76×` J）/ **`11,679×`** | `14.79×`（`10.10×` J）/ **`13,055×`** | `23.40×`（`16.80×` J）/ **`11,886×`** | `21.72×`（`13.90×` J）/ **`9,770×`** | `I1` 保存；`3,000` 分岐をゼロ消去 |
| **2 · 永続5パラダイム・メガカーネル（`H1`）** | **`27.32 µs/pass`**（`100 µJ` `reported_j`） | **`39.38 µs/pass`**（`3.11 mJ` `reported_j`） | **`53.62 µs/pass`**（`2.35 mJ` `measured_j`） | **`71.55×` 高速化** | `8bf11de97ca9332a...`（**4/4 完全一致**） |
| **対 分断スタック（`JSON` + バリア）** | **`114.74×` 高速** / `123.70×` 低 J | **`81.17×` 高速** / `65.70×` 低 J | **`77.80×` 高速** / **`76.20×` 低 `measured_j`** | **`71.55×` 高速** / **`61.65×` 低 `measured_j`** | `JSON` `0` · syscall `0` · バリア `0` |
| **`2048` 次元バタフライ 対 密 $O(N^2)$** | `19.6 µs` 対 `2,975 µs`（**`151.55×`**） | `118.8 µs` 対 `1,712 µs`（**`14.40×`**） | `86.9 µs` 対 `5,024 µs`（**`57.80×`**） | `0` ビット整数 Givens 厳密性 | `14.50×-78.85×` 低 J |
| **3 · 固化済み Liquid Mill Core（`H2`）** | **`25.99 µs`**（**`53.00×`**, `39.68×` J） | **`30.94 µs`**（**`33.14×`**, `33.30×` J） | **`50.70 µs`**（**`47.60×`**, **`42.10×` `measured_j`**） | **`44.06×` 高速化**（**`50.10×` `measured_j`**） | `886f9f5a5814cdd7...`（**4/4 完全一致**） |
| **4 · 6次元 `OFDMA` + `CALM` メッシュ（`H4`）** | 密度 `4.00×` · `200/200` `CALM` | 密度 `4.00×` · `200/200` `CALM` | 密度 `4.00×` · `200/200` `CALM` | 密度 `4.00×` · `200/200` `CALM` | `39ed1afce9cc10b3...`（**4/4 完全一致**） |
| **5 · 仮想ファウンドリ（`IS-Hyperion-X1`）** | **`1,584 ns`**（`33.6k` 走査 `397 µs`） | **`1,082 ns`**（`33.6k` 走査 `510 µs`） | **`2,796 ns`**（`33.6k` 走査 `803 µs`） | テープアウト **`1,614 ns`** | `8d3cf0aff7c26397...`（**4/4 完全一致**） |

<div id="52-simultaneous-four-vendor-gpu-wgsl-quorum-and-drop-in-http-gateway" class="anchor-alias" aria-hidden="true"></div>

### 5.2 同時4ベンダ GPU `WGSL` クォーラムおよびドロップイン HTTP ゲートウェイ

アウトバウンド `WLIQCLU1` トンネル（`waios liquid-cluster-hub` + `waios liquid-cluster-worker`、`results/liquid_cluster_4vendor_quorum.json`）越しに全4台の物理ノードを同時接続した結果、完全な4ベンダ並列実行、暗号学的 `Ed25519` ハードウェア・レシート検証、および `3-of-4` `BFT` クォーラム封印が**合計実時間 `89.74 ms`** で完了した（`Measured`）。

- **融合オンチップ `SRAM` GPU `WGSL` メガカーネル（`512 × 512`、`batch = 64`、出力 `i32` `32,768` 個）：** `AMD Radeon 8060S`（`RADV Vulkan`、単体 `193.50 µs` = `3.02 µs/vec`、クラスタモードで最大 **`46.29×` の GPU 高速化**）、`NVIDIA Jetson Thor`（`Blackwell Vulkan 595.78`、`702.00 µs`、**`28.44×`**）、`Apple M3 Ultra`（`Metal`、`655.92 µs`、**`10.51×`**）、および `Qualcomm Adreno 643`（`Turnip Vulkan 1.3`、`Kryo 670` CPU 比 **`8.66×`**）のすべてが、**完全に同一の 256 ビット `BLAKE3` ダイジェスト** `75c803d6c118a46ff6983589f1f896850f2a969da32ec10fe57000095b272639` を出力した。
- **ノード間 `WAIOS-SLS-ZC1` テレポーテーションおよび `seL4` 一致性（`128 × 128` Mill Core）：** `172,640 B` のゼロコピー `WSLSZC01` エクステントを `Zen 5 -> M3 Ultra`、`Jetson Thor -> M3 Ultra`、および `QCM6490 -> M3 Ultra` 間でピアツーピア・ストリーミングした結果、重みヒープ割当 `0` バイトのまま、4ベンダすべておよびベアメタル `seL4` `liquid_mill_pd` が `c8a89b2d3cca8f9a8443b04e804b43c0ec0637c05a4945791f7f5864a0252966` へと収束した。
- **ドロップイン OpenAI 互換 HTTP ゲートウェイ（`waios liquid-gateway`）：** コールドの `/v1/chat/completions` 呼び出し（`M3 Ultra` で `1,328.0 µs`、`Zen 5` で `966.8 µs`）は常駐 Mill Core を自動的に蒸留・反証検査し（初回のみのコンパイル `47.74 ms` / `59.14 ms`）、以降のホットな HTTP 完了を **`28.38 µs`（`M3 Ultra` で `45.63×` 高速）** および **`44.36 µs`（`Zen 5` で `21.79×` 高速）** へと加速させた。さらに `/v1/liquid/prefill` + `/v1/chat/completions` による投機コミットは、署名付き `X-Liquid-Output-Blake3` ヘッダを伴って **`1.58 µs`（`818.06×` 高速）** および **`2.35 µs`（`412.27×` 高速）** で解決された。

<div id="53-end-to-end-http-gateway-lifecycle-trace-cold---distill---mill-core---speculative-commit" class="anchor-alias" aria-hidden="true"></div>

### 5.3 エンドツーエンド HTTP ゲートウェイ・ライフサイクルトレース（`Cold -> Distill -> Mill Core -> Speculative Commit`）

表 5.3 は、`Apple M3 Ultra`（`results/liquid_gateway_m3_ultra.json`）および `AMD Zen 5`（`results/liquid_gateway_zen5_fw2.json`）にわたって実測された厳密な6段階の HTTP 遷移シーケンスを記録したものである。

| 段階および HTTP エンドポイント | `X-Liquid-Mode` 応答ヘッダ | `Apple M3 Ultra` エンジン・レイテンシおよび `AMU` `reported_j` | `AMD Zen 5` エンジン・レイテンシおよび `RAPL` `reported_j` | ISA 横断 `X-Liquid-Output-Blake3` |
|---|---|---|---|---|
| **1 · `POST /v1/chat/completions`** *（Cold #1）* | `cold_dense_solidify` | `1,328.0 µs` | `966.8 µs` | `cb3dc0a1...`（**完全一致**） |
| **2 · `POST /v1/chat/completions`** *（自動蒸留 + 反証ゲート）* | `cold_dense_solidify` *（`WSLSZC01` をマウント）* | `47.74 ms`（`168.8 mJ` `reported_j`） | `59.14 ms`（`3.26 J` `reported_j`） | `bd2777a4...`（**完全一致**） |
| **3 · `POST /v1/chat/completions`** *（ホット常駐 Mill Core）* | **`solidified_mill_core`** | **`28.38 µs`（`45.63×` 高速）** | **`44.36 µs`（`21.79×` 高速）** | セッションごとの決定的レシート |
| **4 · `POST /v1/liquid/prefill` + `/v1/chat/completions`** | **`future_present_speculative_commit`** | **`1.58 µs`（`818.06×` 高速）** | **`2.35 µs`（`412.27×` 高速）** | 決定的投機コミット |
| **5 · `POST /v1/liquid/tapeout`** | `virtual_foundry_tapeout` | `IS-Hyperion-X1-Liquid`（`17,152` `TOPS`） | `IS-Hyperion-X1-Liquid`（`17,152` `TOPS`） | `8d3cf0af...`（**完全一致**） |
| **6 · `GET /studio` + `/v1/liquid/sel4-pd`** | `sel4_microkit_pd_proof` | `7,525 B` Studio UI · `5,696 B` ゼロ消去 | 非ゼロ残留バイト `0` を検証済み | `c8a89b2d...`（**完全一致**） |

<div id="54-peer-to-peer-wliqp2p1-mesh-teleportation-breakdown" class="anchor-alias" aria-hidden="true"></div>

### 5.4 ピアツーピア `WLIQP2P1` メッシュ・テレポーテーションの内訳

ノード間同期が `POSIX` ヒープ割当とコーディネータ・ボトルネックの双方を回避していることを確認するため、表 5.4 では `172,640 B` の `WSLSZC01` エクステント（`batch = 64`、`i32` 出力 `32,768` 個）にわたってテストされた3本の物理ピアツーピア・リンクを個別に切り出して示す。

| 送信元ノードおよび GPU バックエンド | 宛先ノードおよび GPU バックエンド | 送信元の融合 `WGSL` レイテンシ（対ローカル CPU 高速化倍率） | 宛先の `Metal` レイテンシおよび `AMU` `reported_j` | ベンダ横断 `BLAKE3`（`32,768` 個の `i32`） |
|---|---|---|---|---|
| **`AMD Zen 5`（`Radeon 8060S` `RADV Vulkan`）** | `Apple M3 Ultra`（`Metal`） | **`193.50 µs`**（`3.02 µs/vec`、単体 **`33.27×`** / クラスタ **`46.29×`**） | `655.92 µs`（`10.25 µs/vec`、`10.51×`、`276.9 mJ`） | `75c803d6c118a46ff6983589...`（**AMD == Apple**） |
| **`NVIDIA Jetson Thor`（`Blackwell` `Vulkan 595.78`）** | `Apple M3 Ultra`（`Metal`） | **`702.00 µs`**（`10.97 µs/vec`、対 CPU **`28.44×`**） | `695.88 µs`（`10.87 µs/vec`、`9.72×`、`295.3 mJ`） | `75c803d6c118a46ff6983589...`（**NVIDIA == Apple**） |
| **`Qualcomm QCM6490`（`Adreno 643` `Turnip Vulkan 1.3`）** | `Apple M3 Ultra`（`Metal`） | `Kryo 670` 比 **`8.66×` の GPU 高速化**（`1.65 W` `PMIC`） | ゼロコピー `WSLSZC01` バインド検証済み（ヒープ `0` B） | `75c803d6c118a46ff6983589...`（**Qualcomm == Apple**） |

<div id="55-seven-substrate-closure-real-gguf-solidification-verilog-2005-cmos-synthesis-online-titans-plasticity-and-disaggregated-qwen3-8b-kv-teleportation" class="anchor-alias" aria-hidden="true"></div>

### 5.5 7基盤クロージャ：実学習済み `GGUF` 固化、`Verilog-2005` `CMOS` 合成、オンライン `Titans` 可塑性、および分離型 `Qwen3-8B` `KV` テレポーテーション

Phase 5 および Phase 6 は、4ベンダ・シリコン + ベアメタル `seL4` の検証背骨を **`7` つのビット完全一致実行基盤**および **`18` 個の `Ed25519` 署名済みレシートバンドル**へと拡張する（`Measured`、`Signed Provenance · Self-Checked`）。

1. **実学習済み `LLM` `GGUF` 固化および第6基盤 `WASM32`（`gguf_solidifier.rs`）：** `Qwen3-8B-Q4_K_M.gguf`（`4,794.87 MiB`、`399` テンソル、`blk.35.ffn_up.weight` `[4096, 12288]`）を純粋な整数 `Q24`（浮動小数点演算 `0` 回）でストリーミング処理することで、コールドの `306.04 µs` に対し **`24.95 µs`（`12.26×` 高速）** で実行される `41,568 B` の `WAIOS-SLS-ZC1` Mill Core を蒸留しつつ、`512 / 512` の `RRNS` 破損をリトライ `0` 回で修復した。また `bonsai-1.7b-q1_0.gguf`（`236.80 MiB`、`310` テンソル）はコールドの `1,098.24 µs` に対し **`24.12 µs`（`45.52×` 高速）** へと固化した。スタンドアロンの `wasm32-wasip1` カプセルを `wasmtime` 内部で実行すると `c8a89b2d3cca8f9a8443b04e804b43c0ec0637c05a4945791f7f5864a0252966` が出力され、ソフトウェア/ファームウェア `6 / 6` 基盤でのビット完全一致が確認された。
2. **第7のビット完全一致基盤：ゲートレベル `Verilog-2005` `CMOS` 合成（`rtl_tapeout.rs`, `liquid_rtl_yosys_tapeout.json`）：** `waios liquid-rtl-tapeout` は、固化済みの3値行列と `4` 段の厳密ピタゴラス Givens バタフライ回転を、乗算器フリー（`DSP48` `0` 個 / `FP16` `0` 個）の `15,833 B` パイプライン化ハードウェア・モジュール `liquid_silicon_pe`（パイプライン・レイテンシ `5` サイクル、開始間隔 `II = 1`、`RTL` `BLAKE3` `c7829ef8bbf164a8...`）へと直接降下させる。`32` 本のテストベンチ・ベクトルにわたる **`Icarus Verilog`** のサイクル精度シミュレーションは、Rust ゴールデン・ダイジェスト `b46fa3c15ffebac5832d2f3875f063dd5d369162a4247bfb6199d0e2473585d1` に対して **出力 `512 / 512` レーンのビット完全一致**を検証し、**`Yosys`（`synth`）** は同設計を **`81,431` 個の `CMOS` 論理セル**、**`2,011` 個の `DFF` フリップフロップ**、および **`84,622` ワイヤビット**へとマッピングした（`Apple AMU` `reported_j` で `2,433 µJ`）。
3. **オンライン `Titans` ゼロ再コンパイル Mill Core 可塑性（`plasticity.rs`）：** 書込み可能な共有メモリ権限を付与したり凍結済み Mill Core を再コンパイルしたりすることなくテスト時の継続適応を支援するため、`#![no_std]` の `PlasticMillCoreOverlay` は読取り専用（`seL4` の `perms = "r"`）ベース・エクステントの上に有界なランク $R$ の整数 `LoRA` 高速重み差分をマウントする。

$$
y = \operatorname{Base}_{\text{RO}}(x) + \bigl((B \cdot (A \cdot x)) \gg 8\bigr)
$$

   このオーバレイは Hebbian 符号誤差ステップ（`adapt_online_step`、`68,182,605,824 < i64::MAX` すなわち `> 1.35 × 10^8×` の余裕をもって `Lean 4.36.0` でオーバフロー不在を証明済み）を介してオンライン更新され、さらに厳密なベースライン動作を瞬時に復元する `O(1)` の Cinder ゼロ消去ロールバック（`rollback_to_base_silicon`）を備える。
4. **ベンダ横断の分離型 `Qwen3-8B` Prefill $\to$ Decode `KV` テレポーテーション（`disaggregated_kv.rs`）：** `Qwen3-8B-Q4_K_M.gguf` の `4` 層を固化し、**`Apple M3 Ultra`（`aarch64-macos`）** 上で `16` トークンのプロンプト・プリフィルを実行し、`133,473 B`（`WLIQKV01` 整数 `KV` キャッシュ + 固化済みエクステント）をテレポートさせた上で、リモートの異種シリコン上で `8` 個の自己回帰 Decode トークンを実行した結果、ビット完全一致のベンダ横断パリティ（`3e59fcdab5a466a837ed1237dfeda3c015789e79f8b67f2bf6b1c8e3e876641b`、`tokens_match_bit_exact = true`、`kv_cache_matches_bit_exact = true`）を達成した。

| 分離型 `Qwen3-8B` `KV` 経路（`133,473 B` `WLIQKV01`） | Prefill ホスト（`Apple M3 Ultra` 上の `16` トークン） | リモート Decode スループット（`8` トークン） | Decode ハードウェア・テレメトリ（直交区分、非合算） | ベンダ横断 `KV` およびトークン `BLAKE3` |
|---|---|---|---|---|
| **`Apple M3 Ultra` $\to$ `AMD Zen 5`**（`x86_64-linux`） | `2,106.6 µs`（`314 µJ` `AMU` `reported_j`） | **`169.2 µs/tok`（`5,910 tok/s`）** | `710.8 mJ`（`710,763 µJ`）`Linux RAPL` `reported_j` | `3e59fcdab5a466a8...`（**完全一致**） |
| **`Apple M3 Ultra` $\to$ `Qualcomm QCM6490`**（`2.89 W` エッジ） | `2,060.3 µs`（`524 µJ` `AMU` `reported_j`） | **`713.3 µs/tok`（`1,402 tok/s`）** | **`22.4 mJ`（`22,392 µJ`）`qcom_pmic` `measured_j`**（**Decode J が `31.74×` 低減**） | `3e59fcdab5a466a8...`（**完全一致**） |

<div id="56-phase-7-nine-target-closure-skywater-130-nm-wafer-gdsii-sign-off-drc--0-lvs--0-dual-vendor-fpga-bitstreams-exhaustive-232-smt-proof-and-adaptive-speculative-multi-token-collapse" class="anchor-alias" aria-hidden="true"></div>

### 5.6 Phase 7 9ターゲット・クロージャ：`SkyWater 130 nm` ウェハ `GDSII` サインオフ（`DRC = 0`, `LVS = 0`）、デュアルベンダ `FPGA` ビットストリーム、網羅的 $2^{32}$ `SMT` 証明、および適応的投機マルチトークン圧縮

Phase 7（`asic_fpga_tapeout.rs`、`speculative_decode.rs`、および `liquid_endian_capsule.rs`；合計 `22` 個の `Ed25519` 署名済みレシートバンドル、`Measured`、`Signed Provenance · Self-Checked`）は、Liquid Silicon を振る舞い/合成レベルの `Verilog-2005` セルから、物理ファウンドリ・フォトマスク、配線済みの商用 `FPGA` バイナリ、網羅的 $2^{32}$ 入力の形式同値証明、および実モデルにおける投機マルチトークン圧縮へと前進させ、**`9` つのビット完全一致の物理・形式・ファウンドリ・ターゲット**を完結させる。

1. **`80` ステップ `SkyWater 130 nm`（`sky130_fd_sc_hd`, `9` コーナー `PVT`）物理ウェハ `GDSII` サインオフ（`results/liquid_foundry_gdsii_fpga_smt.json`）：** `waios liquid-foundry-signoff` は、乗算器フリーの `3` 段 `liquid_mill_asic_pe`（`3,051 B` の `Verilog-2005`、開始間隔 `II = 1`、`RTL` `BLAKE3` `20786d9acacf73d7...`、`Icarus Verilog` の `64 / 64` ベクトルが Rust ゴールデン `fdf3f0da8b3335996e816436e096489ddf2514861e3dadb1bf3ef7e4df259175` とビット完全一致）を **`LibreLane 3.0.17`（`Yosys` + `OpenROAD` + `OpenSTA 2.7.0` + `Magic` + `KLayout` + `netgen`）** の全 `80` 物理実装ステップに通し、**`67,600.00 µm²`（`260 × 260 µm`）シリコンダイ**（コア面積 `58,890.20 µm²`、`sky130_fd_sc_hd` 標準セル `3,113` 個、物理インスタンス `12,359` 個）上に **`4,945,244 B`（`4.95 MB`）の `liquid_mill_asic_pe.gds` ウェハ・フォトマスク**（`BLAKE3` `fb5b26dae96f6f1c17af65aa8ca9a0acc5842b89f4e580c64e919f9e058658d6`）を生成する。全 `9` 個の産業用 `PVT` コーナー（`-40 °C..+100 °C`、`1.60 V..1.95 V`）にわたり、`OpenSTA 2.7.0` は **`22.675 mW`（`OpenSTA` 解析セルモデルによる `226.75 pJ/vector` `est_j`；ホスト・サインオフ実行は `Apple AMU` の `reported_j` で `217.55 mJ`）** にて **`setup WNS = +0.000 ns` かつ `hold WNS = +0.000 ns` で `100.00 MHz`（`10.00 ns` クロック）** をクロージャし、かつ **`Magic DRC = 0`、`KLayout DRC = 0`、`Route DRC = 0`、`netgen LVS = 0`、および `Antenna Violations = 0`** を達成した。
2. **デュアルベンダ物理 `FPGA` ビットストリーム合成（`DSP` 乗算器 `0` 個）：** ハード乗算器ブロックを1つもインスタンス化することなく、同一の `3,051 B` `liquid_mill_asic_pe` `RTL` が2種類の商用 `FPGA` ファミリへとクリーンに配置配線される。
   - **`AMD/Xilinx Artix-7 XC7A100T-1FGG484C`（`Alchitry Pt V2`, `IDCODE 0x03631093`）：** `793` `SLICE_LUTX`（`0.62%`）、`223` `SLICE_FFX`、**`DSP48E1` `0` 個**を使用し、**配線後 $F_{\max}$ `177.71 MHz`** でクロージャする `3,825,907 B` の `.bit` イメージ（`BLAKE3` `db49711ffffa386d...`）を出力する。
   - **`Lattice iCE40HX8K-CB132`（`Alchitry Cu V2`）：** `768` 個の `LUT4`（`10.0%`）、`768` 個のフリップフロップ、**`SB_MAC16` `0` 個**を使用し、**配線後 $F_{\max}$ `133.51 MHz`** でクロージャする `135,100 B` の `.bin` イメージ（`BLAKE3` `1945a1dc3a7c81a8...`）を出力する。
3. **網羅的 $2^{32}$ ベクトル（`4,294,967,296` 入力）`SMT` およびゲートネットリスト・サインオフ（`results/liquid_foundry_smt_thor.json`）：** 有限個のランダム・ベクトル抽出のみに頼るのではなく、**`Bitwuzla 0.11.0`（`QF_BV` `BMC`）** および **`Z3` / `Boolector`（`btormc 3.2.4` `BTOR2` `BMC`）** が全 $2^{32} = 4{,}294{,}967{,}296$ 通りの `32` ビット・パックド `int8` 入力組合せにわたって `100%` のサイクル精度ビット同一性を網羅的に証明する（未証明状態 `0` 件；`129.64 s` の形式検証実行にわたり **`NVIDIA Jetson Thor` 上の `TI INA238` 直流レールシャントによる `measured_j` で `5.582 J`（`5,581,642,622 nJ`）**）。同時に `SymbiYosys`（`sby`）および `eqy` が振る舞い `RTL` と合成済み `CMOS` ゲートネットリストの間の順序回路同値性を証明し、注入された2種類のハードウェア変異（`1` トリットの重み反転および `1` ゲートのブール反転）はいずれも決定的に反証される（最小 `.vcd` 波形反例を伴う `FAIL`）。
4. ***未来・現在（Future-Present）*型の適応的投機マルチトークン圧縮（$K = 4$ 先読み）およびクロスエンディアン移植性（`results/liquid_spec_decode_thor.json`, `results/liquid_spec_decode_m3_ultra.json`）：** $K = 4$ 投機先読みドラフティングを、不変な `WAIOS-SLS-ZC1` ドラフタ基盤（`drafter_base_sls_immutable_verified = true`、再コンパイル `0` 回）上のサブ `110 µs` オンライン `Titans` 整数 `LoRA` 高速重み適応と結合することで、逐次実行に対する `100%` ビット完全一致のトークンおよび `KV` キャッシュ同一性を保ったままマルチトークン自己回帰生成ラウンドを大幅に圧縮する（さらに `liquid_endian_capsule` が `s390x`、`powerpc64`、`riscv64gc`、`armv7`、`riscv32imac`、および `wasm32` にわたる同一の `le32` ワイヤダイジェストを検証する）。

| Phase 7 ファウンドリ / 投機ターゲット | 物理成果物 / ワークロード | 主要ハードウェア / タイミング・クロージャ | エネルギー・テレメトリ（`measured_j ⊥ reported_j ⊥ est_j`） | ビット完全一致ダイジェスト / サインオフ証人 |
|---|---|---|---|---|
| **`SkyWater 130 nm` ウェハ `GDSII`**（`sky130_fd_sc_hd`） | `4,945,244 B` `.gds`（`67,600 µm²`, 標準セル `3,113` 個, インスタンス `12,359` 個） | **`100.00 MHz`** `9` コーナー `PVT`（`setup/hold WNS = +0.000 ns`） | **`22.675 mW`（`226.75 pJ/vec` `est_j` `OpenSTA`）**；`217.55 mJ` `reported_j` `AMU` | `fb5b26dae96f6f1c...`（`DRC = 0`, `LVS = 0`, `Antenna = 0`） |
| **デュアルベンダ `FPGA` ビットストリーム**（`DSP` ブロック `0` 個） | `Artix-7` `3.83 MB` `.bit`（`793` `LUT`, `DSP48E1` `0` 個）および `iCE40HX8K` `135 KB` `.bin`（`768` `LUT4`, `SB_MAC16` `0` 個） | **`177.71 MHz`**（`Artix-7`）および **`133.51 MHz`**（`iCE40HX8K`）配線後 $F_{\max}$ | `unmetered` 静的ビットストリーム合成（ハード乗算器 `0` 個） | `db49711f...`（`.bit`）および `1945a1dc...`（`.bin`）, `fdf3f0da...`（`64/64` `iverilog`） |
| **網羅的 $2^{32}$ `SMT` + `eqy` ゲート・サインオフ** | `4,294,967,296` 入力（`Bitwuzla 0.11` + `Z3` + `Boolector` + `eqy`） | 未証明状態 `0` 件；`1` トリットおよび `1` ゲート変異を反証（`.vcd`） | **`5.582 J` `measured_j`**（`Jetson Thor` 上の `TI INA238` シャント） | `9455d0efa93b9a03...`（`Ed25519` Thor レシート） |
| **適応的投機圧縮（`NVIDIA Jetson Thor`）** | `8` 層（`K = 4`, `64` トークン）：`106.2 µs` の `Titans` 適応が **`63`（`0.00%`）$\to$ `13` ラウンド（受理率 `100.00%`）** へ圧縮 | `2,050.3` $\to$ **`740.4 µs/tok`（`2.76×` 高速）** | `5.672 J` $\to$ **`2.160 J` `measured_j`（`TI INA238`, `2.62×` 低 J）** | `df189ef48414477f...`（**`AMD Zen 5` とビット完全一致**） |
| **適応的投機圧縮（`Apple M3 Ultra`）** | `Qwen3-8B-Q4_K_M.gguf`（固化済み `8` 層, `K = 4`, `64` トークン）：`86.6 µs` の `Titans` 適応が **`62`（`0.41%`）$\to$ `13` ラウンド（受理率 `100.00%`）** へ圧縮 | `778.4` $\to$ **`305.2 µs/tok`（`2.55×` 高速）** | `126.6 mJ` $\to$ **`77.2 mJ` `reported_j`（`AppleAmuCounter`, `1.64×` 低 J）** | `56ad662bf5232258...`（トークン）および `8a556f72...`（`KV`） |

<div id="57-phases-8-and-9-closure-46918-mosfet-post-layout-spef-ngspice-47-analog-sign-off-bonsai-17b-cegis-compiler-12th-qcm6490-htp-substrate-5-vendor-bft-quorum-and-264-wasm-miter-equivalence" class="anchor-alias" aria-hidden="true"></div>

### 5.7 Phase 8 および Phase 9 クロージャ：フルチップ `46,918` MOSFET ポストレイアウト `SPEF` `ngspice 47` `KLU` アナログ・サインオフ、`Bonsai-1.7B-Q1_0` `CEGIS` 実英語コンパイラ、第12基盤 `QCM6490 HTP V68`、5ベンダ `BFT` クォーラム、および $2^{64}$ 状態 `.wasm` 同値証明

**Phase 8 および Phase 9**（`Measured`、`Signed Provenance · Self-Checked`）は、トランジスタレベルの連続時間アナログ過渡応答、実英語の意味コンパイル、ゼロコピー・モバイル NPU およびスパイキング・ニューロモーフィック・シリコン、5ベンダ・ビザンチン耐障害性、ならびに網羅的 $2^{64}$ 状態記号検証の境界を完結させる。

1. **Phase 8 · 連続時間 `MOSFET` アナログ過渡検証（`ngspice 47` `BSIM4v4.5`）、`CEGIS` 修復付き実英語 `Bonsai-1.7B-Q1_0 -> WAIOS-SLS` コンパイラ、および第12基盤 `Qualcomm Dragonwing QCM6490`：**
   - *`SkyWater 130 nm` セルの `BSIM4v4.5` アナログ過渡検証：* `38` 個の `sky130_fd_sc_hd` 標準セルにわたる `ngspice 47` 連続時間 SPICE シミュレーションにより、公称条件（`27 °C`、`1.80 V`、最小雑音余裕 **`NM_min = 540 mV`**）および高温低電圧コーナー（`100 °C`、`1.62 V`、**`NM_min = 486 mV`**）の双方で**禁止帯違反 `0` 件**を確認し、**`48 / 48` 個のアナログビット**を厳密に復元した（`57e064b2…`）。
   - *反証ゲート付き `1`-bit `Bonsai-1.7B-Q1_0 -> WAIOS-SLS` コンパイラと `CEGIS` 修復：* 実英語の `Bonsai-1.7B-Q1_0` から意味カーネルを蒸留する際、反証ゲートが Pass-1 定数幻覚を捕捉し、`CEGIS` Pass-2 修復によって厳密なカーネルを合成した上で、**未知の英語クエリ `10,000` 件**を **`Apple M3 Ultra` 上で `337 ns/query`（`86,997,466×` 高速）**、**`NVIDIA Jetson AGX Thor` 上で `1,259 ns/query`** にて実行し、消費エネルギーを **`20.51 kJ` から `815.0 mJ`**（**`161,647,890×` 高速**かつ **`TI INA238` レールシャント `measured_j` で `4,999.8×` 低減**、ダイジェスト `5ac0c10d…`）へと引き下げた。
   - *第12実行基盤（`Qualcomm Dragonwing QCM6490`）：* FastRPC `DMA-BUF` + `QNN v2.42.0 HTP V68` + `Hexagon v68` のゼロコピー結合により、**`65.15 µJ/tok` `reported_j`** にて **`19.92 µs/tok`（`50,201 tok/s`）** をビット完全一致で達成した（`48536faf…`）。
2. **Phase 9 · フルチップ `46,918` MOSFET ポストレイアウト `OpenRCX SPEF` アナログ・サインオフ、第5シリコンベンダ（`Intel AVX-512`）、$2^{64}$ 状態 `.wasm` 同値性、`SynSense Xylo` `SNN`、`20` 個の `Lean 4.36.0` 定理、および `6 / 6` 個の `Kani 0.68.0` ハーネス：**
   - *フルチップ・ポストレイアウト・アナログ・サインオフ（`46,918` MOSFET）：* `SkyWater 130 nm` `GDSII` フォトマスクから **`100%`（`2,296 / 2,296` 本）の `OpenRCX SPEF` 寄生ネット**（総結合容量 `6,583 fF`、総配線抵抗 `139,085 Ω`）を抽出し、`ngspice 47` `KLU` 疎行列ソルバによるサインオフを実行した結果、**`256 / 256` 個のポストレイアウト・アナログ出力パッドサンプル**が `#![no_std]` Rust とビット単位で完全一致することを証明した（`498eb273…`、**`NM_min = 539 mV`**、**`819 ps` `clk->out_valid`**、**`43 pJ/vec`**）。
   - *第5シリコンベンダおよび二重ビザンチン修復（`resolve_bft_quorum_5`）：* **`Intel Xeon W-2150B AVX-512` + `AMD Radeon Pro Vega 64 Metal 3`** を統合し、**`2.998 µs` の投機コミット**と全5ベンダ（`Apple`、`AMD`、`NVIDIA`、`Qualcomm`、`Intel`）にわたる **`100%` 同一の `BLAKE3` ダイジェスト**を達成するとともに、`resolve_bft_quorum_5` がリトライなしで **`2` つの同時ビザンチン・シリコン破損**を修復した。
   - *網羅的 $2^{64}$ 状態 `.wasm` 形式同値性、`SynSense Xylo` `CuBa-LIF`、および `Kani` ハーネス：* `QF_BV` Miter AIG が `.wasm` カプセルの全 $2^{64}$ 状態にわたる同値性（`UNSAT`）を証明し（埋め込まれた隠れ分岐 `x = 734,921,107` を **`17.4 ms`** で決定的に反証）、**`SynSense Xylo SYNS65302`（`CuBa-LIF`）**スパイキング SNN が同一ダイジェスト `b7ab533d…` へ収束し、形式証明スイートは **`20` 個の選択公理フリー `Lean 4.36.0` 定理**および **`6 / 6` 個の `Kani 0.68.0` 記号 Rust `MIR` ハーネス**へと到達した。

| Phase 8 および 9 のマイルストーン | 物理成果物 / 実行基盤 | タイミング / スループット指標 | エネルギー / 電気テレメトリ | 暗号学的 / 形式的証人 |
|---|---|---|---|---|
| **Phase 8 · `38` セル `SkyWater 130 nm` アナログ過渡** | `ngspice 47` `BSIM4v4.5`（`27 °C`/`1.80 V` および `100 °C`/`1.62 V`） | 禁止帯違反 `0` 件 | `NM_min = 540 mV` および `486 mV` | アナログビット `48 / 48`（`57e064b2…`） |
| **Phase 8 · `Bonsai-1.7B-Q1_0 -> WAIOS-SLS`（`CEGIS`）** | 未知英語クエリ `10,000` 件（Pass-2 修復） | **`337 ns/query`**（`M3U`, `86,997,466×`）· **`1,259 ns/query`**（`Thor`, `161,647,890×`） | **`815.0 mJ` 対 `20.51 kJ`（`TI INA238` `measured_j` `4,999.8×` 低減）** | `5ac0c10d…`（Pass-1 幻覚を捕捉） |
| **Phase 8 · 第12基盤 `Dragonwing QCM6490`** | FastRPC `DMA-BUF` + `QNN v2.42.0 HTP V68` + `Hexagon v68` | **`19.92 µs/tok`（`50,201 tok/s`）** | **`65.15 µJ/tok` `reported_j`** | `48536faf…`（**完全一致**） |
| **Phase 9 · フルチップ・ポストレイアウト `46,918` MOSFET** | `SkyWater 130 nm` `GDSII` + `2,296 / 2,296` `OpenRCX SPEF` ネット（`ngspice 47` `KLU`） | **`819 ps` `clk->out_valid`**（パッド `256 / 256` サンプル） | **`43 pJ/vec`** · `NM_min = 539 mV`（`6,583 fF`, `139,085 Ω`） | `498eb273…`（**`#![no_std]` Rust と 100% 一致**） |
| **Phase 9 · 第5ベンダ（`Intel AVX-512`）+ 5者 `BFT`** | `Intel Xeon W-2150B AVX-512` + `AMD Vega 64 Metal 3` + `resolve_bft_quorum_5` | **`2.998 µs`** 投機コミット（リトライ `0` 回） | `unmetered` `5` ベンダ一致 | `Apple == AMD == NVIDIA == Qualcomm == Intel`（`2` 故障修復） |
| **Phase 9 · `.wasm` $2^{64}$ Miter + `SynSense Xylo` + `Lean`/`Kani`** | `QF_BV` Miter AIG + `Xylo SYNS65302` `CuBa-LIF` + `Lean 4.36.0` + `Kani 0.68.0` | 隠れ分岐 `x = 734,921,107` を **`17.4 ms`** で反証 | `unmetered` 記号形式検証 | `UNSAT` $2^{64}$ · `b7ab533d…` · **`20` Lean 定理 + `6/6` Kani** |

---

<div id="6-developer-ergonomics--three-progressive-entry-doors" class="anchor-alias" aria-hidden="true"></div>

## 6. 開発者エルゴノミクス：3つの段階的エントリドア

アプリケーション技術者に `23` 種類の作用素戦略、`6D` 配置ベクトル、あるいは `CapDL` ケイパビリティ記述子の手作業管理を強いることなく Liquid Silicon を利用可能にするため、ランタイムは3つの段階的インタフェースを提供する（[`/liquid-silicon/`](/liquid-silicon/)）。

1. **ドア 1 · ゼロコード・ドロップイン・プロキシ（`waios liquid-gateway`）：** 既存の OpenAI `/v1/chat/completions` クライアントおよび `MCP` クライアントが、未変更の HTTP リクエストをそのままローカルデーモンへ向ける。反復される作用素パスは自動的に `WAIOS-SLS-ZC1` Mill Core へと固化し、`X-Liquid-*` 暗号学的レシートヘッダを出力する。
2. **ドア 2 · 合流射関数（`#[liquid::morphism]`）：** Interaction Combinators [15, 16] およびタイルレベルの `SRAM` スケジュール [12] に着想を得て、開発者はスレッド、ロック、ソケット、またはデバイスコピー呼び出しを一切記述することなく、`BLAKE3` アドレス指定の `SLS` ハンドル上の純粋な決定的射を記述できる。
3. **ドア 3 · 即時仮想ファウンドリ（`/v1/liquid/tapeout`）：** システム・アーキテクトがレイテンシ、メモリ、およびマイクロジュールの包絡を指定すると、サブミリ秒で `33,600` 通りの三つ組の組合せを探索し、異種混合のローカルおよびエッジ・フリート全体にわたってカスタム仮想ダイをマウントする（`1.08-2.80 µs`）。

---

<div id="7-falsification-criteria-and-open-engineering-boundaries" class="anchor-alias" aria-hidden="true"></div>

## 7. 反証基準と未解決の工学的境界

本研究におけるすべての主張には、明示的な反証条件（`LIQ-F1` から `LIQ-F6`）および率直なアーキテクチャ適用範囲の限界が対として設定されている。

| 反証ID | 検証対象の主張 | 具体的な反証条件 | 現在の実証ステータスおよび未解決の境界 |
|---|---|---|---|
| **`LIQ-F1`** · *5ベンダ GPU/CPU/ASIC ビット同一性* | 融合 `WGSL` `T-MAC + 9層ピタゴラス・バタフライ`、`SIMD-LUT4` Mill Core、およびポストレイアウト・シリコンは、`Apple`、`AMD`、`NVIDIA`、`Qualcomm`、`Intel`、`seL4`、`SynSense Xylo`、および `SkyWater 130 nm` にわたって `H_proc = 0` を満たす | 準拠するいずれかの GPU/CPU/NPU またはポストレイアウト・アナログサンプルが、正準入力に対して `75c803d6...`、`c8a89b2d...`、または `498eb273...` から乖離する `BLAKE3` ダイジェストを生成すること | 物理 `5 / 5` ベンダ（`resolve_bft_quorum_5` が `2` つの同時ビザンチン故障を修復）+ `QCM6490 HTP V68`（`50,201 tok/s`）+ `46,918` MOSFET 上の `ngspice 47` `KLU` アナログサンプル `256 / 256` 個で完全一致（`0` ビットのドリフト）；融合 `SRAM` シェーダを SM あたり `48-64 KB`（`N > 4096`）を超えてスケールさせるにはマルチパス・タイル化ステージングが必要 |
| **`LIQ-F2`** · *非構造化密演算の境界* | Liquid Silicon は同一の密な $O(N^2)$ `BF16` 回路を `TCP` 越しに実行してモノリシック `ASIC` Tensor Core に勝つとは決して主張しない | バタフライ/サブビット近似がタスク許容誤差に違反する高バッチかつ非圧縮・高ランクの密 $O(N^2)$ 浮動小数点行列乗算を要するあらゆるワークロード | 率直に境界を画定：精度損失なしに作用素を `SIMD-LUT4`、構造化バタフライ、または連想想起へ圧縮できない場合には、ネイティブの `Ring R8` `FP32`/`BF16` Tensor Core またはローカル `FPU` が必要となる（[`/papers/numeric-regime-reconciliation/`](/papers/numeric-regime-reconciliation/)） |
| **`LIQ-F3`** · *ライブ Mill-Core 損益分岐ホライズン* | 実行時固化（`eCold + eDistill + (N-1)*eMill`）は有限の反復回数 $N^*$ 以降に静的な密実行を上回る | 蒸留エネルギー $E_{\text{distill}}$（HTTP 自動蒸留 `47.74-59.14 ms`）が、純粋に1回限り（$N = 1$）の局所性ゼロなランダム・トークンストリーム上で償却できないこと | HTTP ゲートウェイ上の損益分岐点は $N^* \approx 37\text{-}62$ 回の呼び出しで到達する（`M3 Ultra` における蒸留 `168.8 mJ` 対コールド差分 `4.5 mJ`）；厳密に `N = 1` の固有ストリームは蒸留をバイパスすべきである |
| **`LIQ-F4`** · *投機分岐ミス時の浪費* | ケイパビリティ有界な $K = 4$ `Future-Present` 投機は `I1` マイクロジュールを保存し（`rootFinal + spentTotal = root0`）、分岐ヒット率 $p_{\text{hit}} > 0$ のときコミットを加速する | $p_{\text{hit}} \to 0$ となる敵対的な高エントロピー入力のもとで、投機分岐がレイテンシ利得なしに最大 $4g$ マイクロジュールを消費するか、`WorldCommit` 後に未消去バイトを漏洩させること | `I1` 保存、`5,696 B` の `100%` ゼロ消去、および Phase 7 オンライン `Titans` 高速重み圧縮（`86.6-106.2 µs` で受理率 `0.00%-0.41% -> 100.00%` へ向上し、`Thor` の `measured_j` を `2.62×`、`M3 Ultra` の `reported_j` を `1.64×` 低減）を検証済み；非圧縮白色雑音ストリーム上での適応的 $K \to 0$ スロットリングは引き続き有効である |
| **`LIQ-F5`** · *サブミリ秒 WAN の物理下限* | `Future-Present` は光速伝搬 $c$ に違反するのではなく、ローカルでの因果的事前実行によって広域レイテンシを隠蔽する | 事前プレフィックス・エントロピーがゼロのまま `> 1,000 km` 遠方で発生した未キャッシュの因果トリガは、ローカルコミット前に物理的な光ファイバ伝搬（約 `5 µs/km`）を支払わなければならないこと | 全テレメトリで明示的に分離：`1.58-4.61 µs` はトリガ到着後のローカル投機コミットを測定した値であり、`45 ms` の遠隔クラウド WAN `RTT` と誠実に対比されている |
| **`LIQ-F6`** · *外部光および CXL 分離* | `WAIOS-SLS-ZC1` ゼロコピー・テレポーテーションは `TCP`/`Thunderbolt` から `RDMA`、`CXL.mem`、および光インターポーザへとクリーンに拡張される | 直接的な `CXL.mem` または光 `RDMA` のハードウェア・コヒーレンスが非キャッシュ・スヌープ・ストールを引き起こし、`2.92-5.07 ns` のローカル `SLS` バインド・レイテンシを劣化させること | ライブ `TCP` の `WLIQP2P1` および `WLIQCLU1` `4` ベンダ・メッシュを検証済み（`4` ノード・クォーラム `89.74 ms`）；物理 `CXL 3.0` スイッチおよびコパッケージド光インターポーザのベンチマークは未解決のハードウェア・フロンティアである |

---

<div id="references" class="anchor-alias" aria-hidden="true"></div>

## 参考文献

<ol data-refs>
<li>Open Interface Engineering, "From Virtual Silicon to Liquid Silicon: Nine-Target Cross-Vendor, Bare-Metal seL4, Dual-Vendor FPGA, Exhaustive 2^32 SMT, and SkyWater 130 nm GDSII Empirical Receipts," <code>hardware-invariance</code> <code>crates/waios-liquid</code> and <code>proofs/WaiosProofs/LiquidSiliconButterflyAndSpeculativeCinder.lean</code>, 2026. <a href="/liquid-silicon/">/liquid-silicon/</a></li>
<li>Open Interface Engineering, "Post-POSIX Single-Level Stores and Contained Capability Kernels: Breaking the Byte-Stream Deserialization Tax and Ambient-Authority Agent Loops," 2026. <a href="/papers/post-posix-single-level-store/">/papers/post-posix-single-level-store/</a></li>
<li>R. Landauer, "Irreversibility and heat generation in the computing process," <i>IBM Journal of Research and Development</i> 5(3), pp. 183-191, 1961. doi:10.1147/rd.53.0183</li>
<li>N. Margolus and L. B. Levitin, "The maximum speed of dynamical evolution," <i>Physica D: Nonlinear Phenomena</i> 120(1-2), pp. 188-195, 1998. doi:10.1016/S0167-2789(98)00054-2</li>
<li>G. Ballard, J. Demmel, O. Holtz, and O. Schwartz, "Minimizing communication in numerical linear algebra," <i>SIAM Journal on Matrix Analysis and Applications</i> 32(3), pp. 866-901, 2011; J. Solomonik and J. Demmel, "Communication-optimal parallel 2.5D matrix multiplication and LU factorization algorithms," in <i>Euro-Par</i>, pp. 90-109, 2011.</li>
<li>NextSilicon, "Maverick-2 Intelligent Compute Architecture (ICA) runtime telemetry-driven dataflow Mill Cores," technical architecture disclosures and Sandia National Laboratories vanguard deployment reports, 2024-2026.</li>
<li>B. Lucia, G. Gobieski, et al. (Efficient Computer), "The Electron E1 spatial dataflow Fabric processor," IEEE Micro / Hot Chips architecture disclosures, 2024-2026.</li>
<li>Y. Zha and J. Li, "Liquid Silicon: Monolithic 3D ReRAM-based nonvolatile reconfigurable architecture (`Meltrix` and `Re-Meltrix`)," in <i>Proceedings of the International Symposium on Microarchitecture (MICRO) / DAC</i>, 2018-2021.</li>
<li>S. C. Goldstein, H. Schmit, M. Budiu, S. Cadambi, M. Moe, and R. R. Taylor, "PipeRench: A reconfigurable architecture and compiler," <i>IEEE Computer</i> 33(4), pp. 70-77, 2000. doi:10.1109/2.839324</li>
<li>Taalas Inc., "HC1 hardwired mask-ROM Llama-3.1-8B silicon inference architecture," company technical disclosures, 2025-2026.</li>
<li>M. Wu, X. Cheng, Z. Jia, et al., "Mirage: A multi-level superoptimizer for tensor programs, and Mirage Persistent Kernel (MPK)," in <i>OSDI</i>, 2025-2026.</li>
<li>B. Spector, S. Arora, A. Narayan, C. Ré, et al., "ThunderKittens: Simple, fast, and adorable AI kernels," in <i>ICLR</i>, 2025, and <i>ThunderKittens 2.0 / HipKittens</i> technical reports, Stanford Hazy Research, 2025-2026.</li>
<li>P. Barham, A. Chowdhery, J. Dean, et al., "Pathways: Asynchronous distributed dataflow for ML," in <i>Proceedings of Machine Learning and Systems (MLSys)</i> 4, pp. 430-449, 2022.</li>
<li>L. Zheng, Z. Li, H. Zhang, Y. Zhuang, Z. Chen, Y. Huang, Y. Wang, Y. Xu, D. Zhuo, E. P. Xing, J. E. Gonzalez, and I. Stoica, "Alpa: Automating inter- and intra-operator parallelism for distributed deep learning," in <i>16th USENIX Symposium on Operating Systems Design and Implementation (OSDI)</i>, pp. 559-578, 2022.</li>
<li>Y. Lafont, "Interaction Combinators," <i>Information and Computation</i> 137(1), pp. 69-101, 1997. doi:10.1006/inco.1997.2643</li>
<li>V. Taelin, "HVM2: A parallel evaluator for interaction combinators, and the Bend high-level language," HigherOrderCO technical report, 2024-2025.</li>
<li>R. Qin, Z. Li, W. He, M. Zhang, Y. Wu, W. Zheng, and X. Xu, "Mooncake: A KVCache-centric disaggregated architecture for LLM serving," in <i>23rd USENIX Conference on File and Storage Technologies (FAST)</i>, 2025. arXiv:2407.00079.</li>
<li>J. M. Hellerstein and P. Alvaro, "Keeping CALM: When distributed consistency is easy," <i>Communications of the ACM</i> 63(9), pp. 72-81, 2020. doi:10.1145/3369736</li>
</ol>
