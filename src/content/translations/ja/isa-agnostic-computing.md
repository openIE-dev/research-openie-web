---
title: "x86およびArm複占を超えるISA非依存コンピューティング：エンディアン、ワード幅、およびオープン・ベクトルファブリックを横断する11アーキテクチャのビット不変性"
deck: "ベンダ固有の数値演算ライブラリのロックインおよびC++における暗黙のポインタ幅とバイト順序の前提がプロセッサ命令セットアーキテクチャ（ISA）の複占を維持している理由を検証し、普遍的コンピューティング砂時計の下半分に広がる32ビット、64ビット、リトルエンディアン、およびビッグエンディアンの11種類のアーキテクチャにわたってゼロビットの暗号学的出力不変性を実証する。"
lang: "ja"
source: "isa-agnostic-computing"
complete: true
---

<div id="isa-agnostic-computing-beyond-the-x86-and-arm-duopoly-eleven-architecture-bit-invariance-across-endianness-word-width-and-open-vector-fabrics" class="anchor-alias" aria-hidden="true"></div>

*改訂 e1f71e37、2026年12月1日。対話型ブリッジ：[Hardware Constellation](/hardware-constellation/) · [Language Constellation](/constellation/)。データおよびコード：[research.openie.dev/data/](/data/)。*

> **2026年12月8日訂正。** 本論文が `Apple M3 Ultra` について示すエネルギー値は、1つのプロセスの中央処理装置（CPU）のエネルギーをオペレーティングシステムが推定したものであり、それ以外は含まない。そのように成り立たない値は撤回と記した。

<div id="abstract" class="anchor-alias" aria-hidden="true"></div>

## 要旨

20年以上にわたり、汎用コンピューティングおよびアクセラレーテッド・コンピューティングは、単一ベンダのグラフィックス処理装置（`GPU`）ソフトウェアスタックと並んで、2つの支配的な命令セットアーキテクチャ（`ISA`）エコシステムへと集約されてきた。すなわち、Advanced Micro Devices（`AMD`）および `Intel` のワークステーションやサーバにおける `x86_64` と、モバイル、ノートPC、およびクラウドネイティブ・プロセッサにおける `AArch64`（`Arm`）である。従来の通念では、オープン標準（`RISC-V`、`OpenPOWER`、`OpenSPARC`）、クリーンスレートなソブリン設計（`LoongArch64`）、空間タイルメッシュ設計（`Tensix`、`Maverick-2`、言語処理装置（`LPU`）、およびウェハスケール・エンジン（`WSE`）設計）、ならびに動的ランダムアクセスメモリ・プロセッシング・イン・メモリ（`DRAM-PIM`）アーキテクチャの採用が遅れている原因は、シリコンの成熟度のみにあるとされてきた。しかし、実運用されている機械学習、データベース、およびシステムランタイムを監査すると、より鋭い構造的原因が浮かび上がる。それは、**加算順序の固定されていない浮動小数点ベンダライブラリ（`CUDA`、`oneDNN`、`Accelerate`）と、`64` ビットポインタ幅およびリトルエンディアン（`LSB`）メモリレイアウトに関する `C`/`C++` の暗黙の前提が生み出す人為的なソフトウェア障壁**である。新しいプロセッサを立ち上げるたびに数百万行のアセンブリ最適化済み数値演算カーネルを移植し、エンディアン横断の暗黙的な直列化破損やリダクション・ドリフトをデバッグしなければならない限り、挑戦者となるシリコンは、その物理的なエネルギー効率がどれほど優れていようと初日（Day 0）から締め出されたままとなる。

本稿は、`2025-2026` 年において `x86` と `Arm` の複占に挑戦している**5つのグローバル・ハードウェア潮流**を概観し、**11アーキテクチャのコンパイル済みバイナリ試練**（`waiOS-H32`）にわたって `waiOS` + `JouleDB`（`#![no_std]`、`#![forbid(unsafe_code)]`）決定的ランタイムを評価する。3台の物理ホスト（`Apple M3 Ultra` `Mach-O 64b arm64`、`AMD Zen 5` Executable and Linkable Format（`ELF`）`64b LSB x86-64`、および `NVIDIA`（`Blackwell` アーキテクチャ）`Jetson Thor` `ELF 64b LSB aarch64`）と、8つの異種 `ISA` 向けコンパイル済み `ELF` ターゲット（**`632` 個のネイティブ Application Profile 2023（`RVA23`）Vector Extension（`RVV`）`1.0` + `Zbb` ベクトル/ビット操作命令**を出力する `64` ビット RISC-V（`RV64`）、`LoongArch64` Loongson拡張（`LSX`）`128` ビット単一命令複数データ（`SIMD`）、リトルエンディアン（`LE`）`OpenPOWER`、ビッグエンディアン（`BE`）`OpenPOWER`、ビッグエンディアン International Business Machines（`IBM`）`Z s390x BE`、ビッグエンディアン Scalable Processor Architecture（`SPARC`）`V9 BE`、`32` ビット `x86 i686`、および `32` ビット `Arm ARMv7`）にわたり、すべてのターゲットが**完全に同一の `256` ビット暗号学的ハッシュ（`BLAKE3`）および Secure Hash Algorithm（`SHA-256`）Merkleルート・ダイジェスト**である `840d67d0abe05af8ed3e958e70508de0a59c858a6b2f2bfe8c32e2652d18956d` を封印する（`Block64-QAT` `Q24` ニューラル推論、`E8` Gosset格子デコード、Weight Synapse（`JSYN-v1`）コンテナ、`10,000` 次元 `BinaryHV` 連想想起、および `Ed25519` 署名にわたり出力ドリフト `0` ビット）。上層の [`/constellation/`](/constellation/)（`131` 個の普遍的構成要素へと写像された `270` 個の検証済み表層文法）の下に配置されることで、`11`-`ISA` + `14`-ファブリックのハードウェア不変性は、あらゆるプログラミング言語がベンダロックインなしに任意の双安定基板または物理基板へと決定的にロワリングされる**普遍的コンピューティング砂時計（Universal Computing Hourglass）**を完成させる。

**平易な言葉で**

1. 新しいオープンソースや特化型のコンピュータチップ（`RISC-V`、`OpenPOWER`、`LoongArch`、インメモリ `DRAM` プロセッサ、および空間データフロー・アレイ）が普及に苦戦している理由は、単にチップ設計が難しいからだけではなく、主流の人工知能（`AI`）やシステムソフトウェアが暗黙のうちに `Intel`/`AMD` または `Arm` のチップ構造、`64` ビットポインタ、リトルエンディアンのバイト順序、およびベンダ固有の数値演算ライブラリを前提としているからである。
2. 中核となる計算およびデータベース基盤（`waiOS` + `JouleDB`）を、明示的なワイヤエンディアン・フレーミングと厳密な代数環（`Q24`、`E8` 格子、`10,000` ビット・ハイパーベクトル、および `Ring R8`）を用いたメモリ安全な `#![no_std]` Rustで記述することにより、加算、シフト、排他的論理和（`XOR`）、およびビット計数が可能なあらゆるチップが、カスタムアセンブリの移植を一切行うことなく初日（Day 0）からスタック全体を実行できる。
3. **`32` ビットおよび `64` ビットワード、リトルエンディアンおよびビッグエンディアンの両バイト順序（`s390x`、`SPARC V9`、`OpenPOWER BE`）、ならびにオープンな `RISC-V RVA23` ベクトル命令を網羅する11種類の異なるプロセッサ・ターゲット**にわたってコンパイルし実行した結果、11ターゲットすべてが**完全に同一の `256` ビット暗号学的ハッシュ（`840d67d0...956d`）**を生成し、さらには整数パイプラインが `100%` 厳密さを維持したまま古いメインフレーム・エミュレータ内部の隠れた浮動小数点バグさえも捕捉した。

<div id="terms-and-evidence-labels" class="anchor-alias" aria-hidden="true"></div>

## 用語とエビデンスラベル

<ul id="terms">
<li>ISA, CPU, GPU, NPU, TPU, LPU, RDU, DPU, QPU, SNN, MCU, FPGA, CGRA, ASIC, VLIW, OoO, IPC, ROB：命令セットアーキテクチャ、中央処理装置、グラフィックス処理装置、ニューラル処理装置、テンソル処理装置、言語処理装置、再構成可能データフロー・ユニット、データ処理装置（または注記のある箇所では `UPMEM` DRAM処理ユニット）、量子処理装置、スパイキング・ニューラルネットワーク、マイクロコントローラ・ユニット、フィールドプログラマブル・ゲートアレイ、粗粒度再構成可能アレイ、特定用途向け集積回路、超長命令語、アウトオブオーダ実行、サイクルあたり命令数、およびリオーダ・バッファである</li>
<li>LSB, MSB, LE, BE, ELF, EABI5, ABI, IEEE, ULP, TCG, QEMU, BMC, NDA, OSS, OSL, ESA：最下位バイト順（リトルエンディアン）、最上位バイト順（ビッグエンディアン）、リトルエンディアン、ビッグエンディアン、Executable and Linkable Format（`ELF32`, `ELF64`）、Embedded Application Binary Interface version 5、アプリケーション・バイナリ・インタフェース、Institute of Electrical and Electronics Engineers（`IEEE-754`）、最終桁単位、Tiny Code Generator、Quick Emulator、ベースボード管理コントローラ、秘密保持契約、オープンソース・ソフトウェア、Open Source Lab（オレゴン州立大学）、および欧州宇宙機関である</li>
<li>RV64, RV64GC, RVA23, RVV, RVM, LA64, LSX, LASX, LBT, SW64, E2K, VSX, MMA, VIS, AVX, SSE, NEON, SVE2, SME2, AMX：64ビットRISC-V、汎用圧縮RISC-Vプロファイル、RISC-V Application Profile 2023（`RVA23`）、RISC-V Vector拡張（`RVV 1.0`）、RISC-V Matrix拡張、64ビットLoongArch、Loongson `128` ビットおよび `256` ビットSIMD拡張、Loongsonバイナリ変換、64ビットSunwayアーキテクチャ、Elbrus 2000 VLIWアーキテクチャ、OpenPOWER Vector Scalar Extension、Matrix-Multiply Assist、SPARC Visual Instruction Set、Advanced Vector Extensions、Streaming SIMD Extensions、Arm Advanced SIMD、Scalable Vector Extension 2、Scalable Matrix Extension 2、およびAdvanced Matrix Extensionsである</li>
<li>PIM, DRAM, SRAM, MRAM, WRAM, HBM, DDR4, DIMM, PCIe, NoC, CFU, RTL, VHDL, ICA, TSU, TOPS：プロセッシング・イン・メモリ、動的ランダムアクセスメモリ、静的ランダムアクセスメモリ、磁気抵抗ランダムアクセスメモリ、ワーキングRAM（`UPMEM`）、High Bandwidth Memory、Double Data Rate 4同期DRAM、デュアル・インライン・メモリモジュール、Peripheral Component Interconnect Express、ネットワーク・オン・チップ、Custom Function Unit（`FPGA` 密結合コア拡張）、レジスタ転送レベル、VHSICハードウェア記述言語、Intelligent Compute Architecture（`NextSilicon`）、Thermodynamic Sampling Unit（`Extropic`）、および毎秒テラ演算である</li>
<li>WAIOS, RCE, JSYN, LUT, LUT6, QAT, BPW, Q24, HV, R0, R1, R2, R3, R4, R5, R6, R7, R8, XOR, POPCNT：Hardware-Invariant Operating Substrate（`waiOS`）、Reality Code Engine、`JouleDB` Weight Synapse形式（`JSYN-v1`）、ルックアップテーブル（`JouleBit-LUT6`）、量子化考慮学習（`Block64-QAT`）、重みあたりビット数、符号付き40.24固定小数点環、ハイパーベクトル（`BinaryHV`）、正準 `waiOS` 代数/物理環（`R0` から `R8`）、排他的論理和、および立っているビットの計数（population count）である</li>
<li>BLAKE3, SHA, XNU, AMU, RAPL, TI, INA238, DC, CUDA, LLVM, VLA, VLEN, SYCL, HIP, TVM, MLIR, CIRCT, IREE, EDA, FRAM, CRC, GF, FIPS, C, ISA-F1：`BLAKE3` 256ビット暗号学的ハッシュ、Secure Hash Algorithm（`SHA-256`）、macOSハイブリッドカーネル（`XNU`）、Apple Activity Monitor Unitエネルギーカウンタ、Running Average Power Limitオンチップ・エネルギーカウンタ、Texas Instruments（`INA238` 直流レール電力モニタ）、直流、Compute Unified Device Architecture、Low Level Virtual Machineコンパイラ基盤、ベクトル長非依存（vector-length-agnostic）、ハードウェア・ベクトルレジスタ・ビット長（`VLEN`）、Khronos C++ヘテロジニアス・プログラミング層（`SYCL`）、Heterogeneous-Compute Interface for Portability、Tensor Virtual Machine（`Apache TVM`）、Multi-Level Intermediate Representation、Circuit IR Compilers and Tools、Intermediate Representation Execution Environment（`MLIR-IREE`）、電子設計自動化、強誘電体RAM、巡回冗長検査、ガロア体（`GF(2^255 - 19)`）、連邦情報処理標準（`FIPS 180-4`）、Cプログラミング言語、および `ISA` 非依存研究の反証条件プレフィックス（`ISA-F1` から `ISA-F5`）である</li>
<li>RV64IM, RV32IMAC, ARM64, SVE, TMUL, POWER, POWER10, SPARC, LEON, LEON4, GR740, CVA6, XCK26, KV260, XC7A100T, XC7A200T, QCM6490, DK, E7, EM, RV1, ROMA, ITX：64ビットおよび32ビットRISC-Vプロファイル（`RV64IM`, `RV32IMAC`）、64ビットArm（`ARM64`）、Scalable Vector Extension、Tile Matrix Multiply（`Intel AMX TMUL`）、IBM `POWER` / `POWER10` サーバアーキテクチャ、Scalable Processor Architecture（`SPARC V9`、耐放射線 `LEON` / `LEON4` / `GR740`）、ETH Zürich `CVA6` アプリケーションクラスRISC-Vコア、Xilinx `Kria KV260`（`XCK26`）および `Artix-7`（`XC7A100T` / `XC7A200T`）FPGA、Qualcomm `QCM6490`、Alif Ensemble `DK-E7`、Scaleway `EM-RV1` ベアメタルRISC-Vサーバ、DeepComputing `DC-ROMA III`、およびMini-`ITX` マザーボード・フォームファクタである</li>
<li>AMD, NVIDIA, AGX, IBM, SK, ETH, UCB, DARE, TT, ANT, WSE, AI, HPC, SDK, TCB, PD, DSP, HVX, WGSL, SPIR, PTX, DPC, BLAS, RNS, INT8, INT4, BF16, FP16, FP32, FMA, CMOS, DFF, PE, ZKP, TEE, KV, WLIQKV01, PMIC, GGUF, WASM, KB, MB, GB, TB：Advanced Micro Devices、NVIDIAアクセラレーテッド・コンピューティング（`Jetson AGX`）、International Business Machines、`SK Hynix`、スイス連邦工科大学チューリッヒ校（`ETH`）、カリフォルニア大学バークレー校（`ELF` `UCB` マシンタグ）、European High-Performance Computing Digital Autonomy with RISC-V in Europe（`DARE`）、Tenstorrent（`TT-Metalium`）、`Q.ANT` フォトニック・プロセッサ、Cerebras Wafer-Scale Engine（`WSE-3`）、人工知能、高性能計算、ソフトウェア開発キット、信頼計算基盤、`seL4` 保護ドメイン、デジタル信号プロセッサ、Hexagon Vector Extensions、WebGPU Shading Language、Standard Portable Intermediate Representation（`SPIR-V`）、Parallel Thread Execution、Data Parallel C++（`DPC++`）、Basic Linear Algebra Subprograms、剰余数系、8ビットおよび4ビット整数、Brain Floating Point 16、16ビットおよび32ビット浮動小数点、融合積和演算、相補型金属酸化膜半導体、D型フリップフロップ、プロセッシング要素（`liquid_silicon_pe`）、ゼロ知識証明、信頼実行環境、キー・バリュー注意キャッシュ、分離型整数 `KV` キャッシュ・ワイヤヘッダ、電力管理集積回路（`qcom_pmic`）、GPT-Generated Unified Format、WebAssembly（`wasm32-wasip1`）、キロバイト、メガバイト、ギガバイト、およびテラバイトである</li>
</ul>

本研究におけるすべての定量的数値には明示的な情報源認識論ラベルが付与され、すべての実行ターゲットは物理ハードウェア電力測定値と異種 `ISA` の機能適合性を厳格に分離する（`measured_j ⊥ reported_j ⊥ est_j ⊥ unmetered`）。

| ラベル | 認識論的適用範囲 |
|---|---|
| **予測**（`Projection`） | 明示されたシリコン・テープアウトまたは標準採用の仮定を条件とする将来予測ロードマップ・シナリオ |
| **企業報告**（`Company-reported`） | 独立した外部監査なしにシリコンベンダまたはコンソーシアムが公表したチップ仕様、クロック/コア数、またはSDK機能 |
| **届出値**（`Filed`） | 批准済み仕様書または公的機関の助成金開示資料（`RISC-V International RVA23` や `EuroHPC DARE` など） |
| **文献 / 報告値**（`Literature / Reported`） | 外部研究者によって報告された査読付きの計算機アーキテクチャまたはコンパイラ研究 |
| **実測**（`Measured`） | 再現可能な Open Interface Engineering 成果物（`h32_alt_isa_revolution_gauntlet.rs`, `results/h32_alt_isa_revolution_proof.json`；`Signed Provenance · Self-Checked`）から得られた決定的なコンパイル済みバイナリ検査（`llvm-objdump`, `readelf`）、暗号学的 `BLAKE3` / `SHA-256` Merkleダイジェスト、または物理ホストのエネルギー読取り値である。`QEMU` ユーザ/システムエミュレーション下で実行された異種 `ISA` の `ELF` ターゲットには明示的に **`unmetered`** ラベルが付与される（`board_metered: false` であり、エミュレートされたエネルギーではなく `ISA`/エンディアン/ワード幅の機能適合性のみを検証する）のに対し、物理 `NVIDIA Jetson Thor`（`TI INA238` `measured_j`）、`AMD Zen 5`（`Linux RAPL` `reported_j`）、および `Apple M3 Ultra`（`XNU AMU` `reported_j`）は校正済みのハードウェア・テレメトリを伴う |

---

<div id="1-deconstructing-the-artificial-software-barrier-protecting-the-x86-and-arm-duopoly" class="anchor-alias" aria-hidden="true"></div>

## 1. `x86` および `Arm` の複占を保護する人為的ソフトウェア障壁の解体

<div id="11-three-hidden-assumptions-that-lock-modern-software-to-two-cpu-families" class="anchor-alias" aria-hidden="true"></div>

### 1.1 現代のソフトウェアを2つの `CPU` ファミリに縛り付ける3つの隠れた前提

最先端の半導体プロセスに支えられたオープン標準アーキテクチャでさえ、クリーンスレートなプロセッサが人工知能（`AI`）、データベース、およびシステムワークロードにおいて複数年にわたるソフトウェア立ち上げ遅延に日常的に直面するのはなぜか。主流の `C++` および `Python` スタック（`PyTorch`、`TensorFlow`、`vLLM`、`llama.cpp`、RocksDB、および組込みミドルウェア）を検査すると、広く蔓延する3つのソフトウェア・アンチパターンが特定される。

1. **ベンダカーネルの `ISA` 別組合せ爆発（$M \times N$ 個の手書きカーネル）。** 主流の推論および線形代数スタックは、数百万行に及ぶアーキテクチャ固有のアセンブリ組込み関数（`CUDA PTX`、`Intel oneDNN` の `AVX-512`/`AMX`、`Arm Compute Library` の `NEON`/`SVE`、`Apple Accelerate`）に依存している。$N$ 種類のプロセッサ・アーキテクチャにわたって $M$ 種類の量子化/作用素バリアントを支援するには、$O(M \times N)$ 個の非安全なアセンブリ・バックエンドを作成し保守する必要がある。専任の50人規模のカーネルエンジニア・チームを持たない挑戦者 `ISA` は、シリコン本来の能力より `10×-100×` 低い未最適化のスカラー・フォールバックループを実行する羽目になる。
2. **暗黙のリトルエンディアン（`LSB`）メモリ再解釈（`reinterpret_cast` 型パニングの危険）。** レガシーな `C`/`C++` テンソルローダ（`GGUF`、`mmap` フラット構造体、`Protobuf` 高速パス）は、ホストメモリがリトルエンディアンであることを前提として、ファイルやソケットの生バイトポインタを直接 `uint32_t*`、`uint64_t*`、または `float*` へ日常的にキャストしている。ビッグエンディアン（`MSB`）のエンタープライズ、通信、および航空宇宙アーキテクチャ（`IBM Z s390x`、`OpenPOWER BE`、`OpenSPARC V9 / LEON`）上では、バイト順序を無視したポインタキャストがすべての重み、ヘッダ長、およびハッシュ状態を暗黙のうちに破壊する。
3. **暗黙の `64` ビットポインタ幅（`usize == 64` の切り捨てとハッシュドリフト）。** 正準な `u64` フレーミング（`to_le_bytes()`）を経ずに `usize` 長を直接ハッシュ化するシステムや、`> 4 GiB` の仮想アリーナを前提とするシステムは、`32` ビットの組込み、産業用、および耐放射線ターゲット（`i686`、`ARMv7`、`RV32IMAC`、`UPMEM` の `32` ビット `DRAM` `DPU`）においてコンパイルに失敗するか、一致しないダイジェストを生成する。

<div id="12-three-testable-hypotheses-h1-to-h3" class="anchor-alias" aria-hidden="true"></div>

### 1.2 3つの検証可能な仮説（`H1` から `H3`）

我々は昇順に3つの仮説を定式化し検証する。

- **`H1`（11アーキテクチャ・ゼロドリフト不変性仮説）：** ニューラル推論（`Block64-QAT` `Q24`）、最適球充填格子量子化器（`E8`）、連想ハイパーベクトル（`10,000` ビット `BinaryHV`）、重みコンテナ（`JSYN-v1`）、および暗号学的Merkleレシートを、明示的な正準リトルエンディアン・ワイヤフレーミング上の `#![no_std]` `#![forbid(unsafe_code)]` Rustで記述することにより、`32` ビットおよび `64` ビットワードならびに `LSB` および `MSB` バイト順序に跨る `11` 種類のコンパイル済みアーキテクチャにわたって**完全に同一の `256` ビット `BLAKE3` および `SHA-256` Merkleダイジェスト（ドリフト `0` ビット）**が得られる。
- **`H2`（組込み関数ゼロのオープン・ベクトル自動ベクトル化仮説）：** `waiOS` の内側ループ（`JouleBit-LUT6`、`Block64`、`BinaryHV` の `XOR + POPCNT`）はポインタ・エイリアシングのない純粋なデータ並列整数スライス畳み込み（`&[u64]` / `&[u8]` の借用規律）で構成されているため、`rustc`/`LLVM` はターゲット固有の `unsafe` 組込み関数を `0` 個としたまま、*完全に同一の可搬なRustソースコード*を **`632` 個のネイティブ `RISC-V RVA23`（`RVV 1.0` + `Zbb`）ベクトル/ビット操作命令**および `LoongArch64` `LSX` `128` ビット `SIMD` 命令へと自動的にロワリングする。
- **`H3`（普遍的コンピューティング砂時計仮説）：** 正準な決定的形式（`Form`）および `R0`-`R8` 環の上層に [`/constellation/`](/constellation/)（`270` 個の検証済み表層言語文法 $\to$ `131` 個の構成要素）を配し、下層に [`/hardware-constellation/`](/hardware-constellation/)（`11` 個の `CPU` `ISA` + `14` 個のアクセラレータ・ファミリ）を組み合わせることで、$O(L \times F)$ の言語×ハードウェア移植マトリクスは $O(L + F)$ の線形な射影へと縮約される。

---

<div id="2-five-wave-global-taxonomy-of-architectures-beyond-x86-and-arm-20252026" class="anchor-alias" aria-hidden="true"></div>

## 2. `x86` および `Arm` を超えるアーキテクチャの5つのグローバル潮流の分類（`2025-2026`）

オープン標準、ソブリン計画、空間アーキテクチャ系スタートアップ、メモリベンダ、および再構成可能ロジックにわたって世界のプロセッサ設計を調査すると、5つの明確なアーキテクチャ潮流が浮かび上がる（`Literature / Reported`、`Filed`、および `Company-reported`）。

| グローバル潮流 | 代表的な `ISA`、チップおよび組織（`2025-2026`） | ベクトル、行列およびメモリ・プリミティブ | Rust / `Linux` ツールチェーン成熟度と率直な境界 |
|---|---|---|---|
| **第1波 · オープンかつロイヤリティフリーな汎用 `CPU` `ISA`** | **`RISC-V RVA23`** [1]（`DeepComputing` Framework 13メインボード、`SpacemiT K3`、`Tenstorrent Ascalon` `8`-wide `OoO`、`AheadComputing`、`Ventana Veyron V2`、`OpenXiangShan Kunminghu-v3` [2]、`EuroHPC DARE`）；**`OpenPOWER v3.1`** [3]（`IBM POWER10/11`、`Raptor Talos II`/`Blackbird` ブロブフリー open-`BMC`、`Microwatt`）；**`OpenSPARC V9 / LEON4 / NOEL-V`**（`Frontgrade Gaisler` `GR740` 宇宙用シリコン）および **`J-Core`**（`SuperH`） | `RVA23` は **`RVV 1.0`**（`128-1024b`）、**`Zbb`**（`cpop`）、**`Zvbb`**（`vcpop.v`）を必須化；`OpenPOWER` は `128b` `VSX` + コア内 **`MMA`**（`INT8`/`INT4`/`BF16`）を提供；`SPARC VIS` | 公式Rust Tier-2（`riscv64gc`, `powerpc64le`, `powerpc64`, `sparc64`）。`RVA23` シリコン（`2025-2026`）は `RVA23` 以前のボードのベクトル性能ギャップを解消；`OpenPOWER` は所有者監査可能なサーバ（`OSU OSL`）に優れるがノートPC形態を欠く；`LEON` は `ESA` 耐放射線アビオニクスを対象とする |
| **第2波 · ソブリン・クリーンスレート `CPU` `ISA`** | **`LoongArch64`（`LA64`）** [4]（`Loongson 3A6000`、`3B6600` デスクトップ、`3C6000` `16-64c` サーバ、`2K3000` SoC）；**`SW64`**（`SW26010-Pro` `384` コア・スクラッチパッドHPC）；**`Elbrus E2K`**（`25`-op/cycle 明示的 `VLIW`） | `LoongArch` **`LSX`**（`128b` `SIMD`, `vpcnt`）+ **`LASX`**（`256b` `SIMD`）+ `LBT`；`SW64` `512b` `SIMD` + コア・スクラッチパッド | **`loongarch64-unknown-linux-gnu` は公式Rust Tier-2**（`Linux 5.19+`、アップストリーム `LLVM`、`NDA` 不要で市販ボード `~\$260-\$420`）；対照的に `SW64` と `E2K` は非公開の地域限定コンパイラフォークに制限されたままである |
| **第3波 · 空間、タイルメッシュおよび実行時データフロー `ISA`** | **Tenstorrent `Tensix`**（`Wormhole n150/n300`、`Blackhole`、オープンな `TT-Metalium` [5]）；**NextSilicon `Maverick-2`**（`5 nm` `ICA`）；**Groq `LPU`** [6]；**Cerebras `WSE-3`**；**SambaNova `RDU`**；**Mill Computing** Belt `ISA` | `40%-60%` に及ぶ `OoO` レジスタリネーム/`ROB`/コヒーレンシのシリコン税を排除：`Tensix` はタイルあたり `5` 個の小型 `RISC-V` コア + `1.5 MB` `SRAM` + `2D` `NoC` を集積；`LPU`/`WSE-3` は `230 MB-44 GB` の `SRAM` を決定的にストリーミング | 外部 `DRAM` トラフィック `0` でタイル内 `SRAM` に `100%` 収まる `waiOS` の `0.461-1.45 BPW` `Block64` タイルに理想的に適合 |
| **第4波 · プロセッシング・イン・メモリ（`PIM`）および `R7` オラクル** | **`UPMEM` `DRAM-PIM`** [7]（`DDR4` `DIMM` 内部の `2,560` 個の独立した `32` ビット・マルチスレッド `RISC` `DPU`、`64 KB` `WRAM`/コア、`> 2 TB/s` の内部帯域幅）；`SK Hynix AiM` / `Samsung HBM-PIM`；`SynSense Xylo`、`Loihi 2`、`Extropic TSU`、`Q.ANT`、`IonQ`/`QuEra` | アップストリーム `LLVM` の `dpu-upmem-dpurte-clang` が `#![no_std]` コードを `2,560` 個のメモリバンク・コアへ直接コンパイル；物理サンプラが `R7` 候補を提案 | `UPMEM` は `JouleDB` の `10,000` 次元 `BinaryHV` `XOR + POPCNT` および桁上げフリー `R4` `RNS` におけるCPUメモリバスのボトルネックを解消；`R7` 物理サンプラは整数ゲートを介して `H_res = 0` に固定 |
| **第5波 · オープン `FPGA` ソフトコア + カスタム `CFU`** | 出荷中の `AMD Kria KV260`（`XCK26`）および `Artix-7`（`XC7A100T` / `XC7A200T`）ボード上に論理合成された **`VexRiscv` / `NaxRiscv`** [8]、**ETH Zürich `CVA6`**、**`Microwatt` `OpenPOWER`** | `JouleBit-LUT6` / `BenesLUT6` を `1` クロックサイクルで実行する密結合 `RISC-V` Custom Function Unit（`CFU`） | カスタム `ASIC` テープアウト費用 `0`；オープンな `Yosys + nextpnr`（`openXC7`）ツールチェーンによりプロプライエタリな `EDA` ライセンスサーバが不要 |

---

<div id="3-the-eleven-architecture-compiled-binary-gauntlet-waios-h32" class="anchor-alias" aria-hidden="true"></div>

## 3. 11アーキテクチャのコンパイル済みバイナリ試練（`waiOS-H32`）

<div id="31-cross-endian-lsbmsb-cross-word-width-3264-bit-and-multi-isa-verification-h1--h2" class="anchor-alias" aria-hidden="true"></div>

### 3.1 エンディアン横断（`LSB`/`MSB`）、ワード幅横断（`32`/`64` ビット）、およびマルチ `ISA` 検証（`H1` および `H2`）

ソースコードレベルの `#cfg` 回避策やターゲット別の許容誤差を一切用いずに `H1` と `H2` を検証するため、単一の `#![no_std]` `#![forbid(unsafe_code)]` ワークロード `h32_alt_isa_revolution_gauntlet.rs` を **11種類の異なるアーキテクチャ・ターゲット**（実験室の物理シリコンホスト `3` 台 + 異種 `ISA` ターゲット `8` 種）にわたってネイティブ `Mach-O` および静的リンク `Linux` `ELF32`/`ELF64` バイナリへとコンパイルし、エンドツーエンドで実行した（`Measured`、`results/h32_alt_isa_revolution_proof.json` に封印）。

![コンパイル済みバイナリ形式、ISAファミリ、32ビット対64ビットのワード幅、リトルエンディアンLSB対ビッグエンディアンMSBのバイト順序、632個のネイティブRISC-V RVA23 RVV 1.0 + Zbb命令を含むベクトル/ビット操作プロファイル、逐次f32コサイン監査（QEMU 5.1.0 s390x TCGバグと10/10ターゲットの厳密な0.999940の切り分け）、および11/11ターゲットでビット単位一致する256ビットBLAKE3 + SHA-256 Merkleダイジェスト840d67d0abe05af8ed3e958e70508de0a59c858a6b2f2bfe8c32e2652d18956dを、物理measured_j/reported_jと異種ターゲットunmeteredの明示的分離とともに示す11アーキテクチャ・マトリクス図。](/figures/isa-agnostic-computing/eleven-isa-endian-matrix.svg)

*図1. 11アーキテクチャのコンパイル済み `Mach-O` / `ELF` 不変性マトリクス（`waiOS-H32`）。すべての `32` ビット、`64` ビット、リトルエンディアン（`LSB`）、およびビッグエンディアン（`MSB`）ターゲットが、同一の `256` ビット `BLAKE3` + `SHA-256` Merkleダイジェスト `840d67d0...52d18956d`（出力ドリフト `0` ビット）を封印する。異種 `QEMU` ターゲットには物理ホストのハードウェア・テレメトリと厳格に分離された `unmetered` 適合性ラベルが付与される。[PNG版](/figures/isa-agnostic-computing/eleven-isa-endian-matrix.png)も提供されている。*

| ターゲット番号およびバイナリ形式 | `ISA` ファミリ | ワード / エンディアン | ベクトルおよびビット操作プロファイル | テレメトリ区分 | `f32` コサイン監査 | `Q24` + `E8` + `BinaryHV` + Merkle `BLAKE3` |
|---|---|---|---|---|---|---|
| **1 · `Apple M3 Ultra`**（`Mach-O 64b arm64`） | Arm `AArch64` | `64b` · `LSB` | `aarch64_neon_asimd` | 物理（`XNU AMU` `reported_j`） | `0.9999399566476458` | **`840d67d0...52d18956d`** |
| **2 · `AMD Zen 5`**（`ELF 64b LSB x86-64`） | `x86_64` | `64b` · `LSB` | `x86_64_avx2_sse42`（`AVX-512` ホスト） | 物理（`Linux RAPL` `reported_j`） | `0.9999399566476458` | **`840d67d0...52d18956d`** |
| **3 · `NVIDIA Jetson Thor`**（`ELF 64b LSB aarch64`） | Arm `AArch64` | `64b` · `LSB` | `aarch64_neon_asimd` | 物理（`TI INA238` **`measured_j`**） | `0.9999399566476458` | **`840d67d0...52d18956d`** |
| **4 · `RISC-V 64`**（`ELF 64b LSB UCB RISC-V`） | **`RISC-V`（`RV64`）** | `64b` · `LSB` | `RV64GC` + **`632` 個の `RVA23` `RVV 1.0`+`Zbb` 命令** | 適合性（`unmetered`） | `0.9999399566476458` | **`840d67d0...52d18956d`** |
| **5 · `LoongArch64`**（`ELF 64b LSB LoongArch`） | **`LoongArch`（`LA64`）** | `64b` · `LSB` | `loongarch64_lsx128`（`128b` `LSX` `SIMD`） | 適合性（`unmetered`） | `0.9999399566476458` | **`840d67d0...52d18956d`** |
| **6 · `OpenPOWER LE`**（`ELF 64b LSB PowerPC64`） | **`OpenPOWER`（`v3.1`）** | `64b` · `LSB` | `openpower_ppc64le_vsx` | 適合性（`unmetered`） | `0.9999399566476458` | **`840d67d0...52d18956d`** |
| **7 · `OpenPOWER BE`**（`ELF 64b MSB PowerPC64`） | **`OpenPOWER`（`v3.1`）** | `64b` · **`MSB`** | `openpower_ppc64_be_vsx` | 適合性（`unmetered`） | `0.9999399566476458` | **`840d67d0...52d18956d`** |
| **8 · `IBM Z s390x BE`**（`ELF 64b MSB IBM S/390`） | **`IBM Z`（`z/Arch`）** | `64b` · **`MSB`** | `s390x_zvector_be` | 適合性（`unmetered`） | `0.00000376` *（`QEMU 5.1` `TCG` バグ）* | **`840d67d0...52d18956d`** *（厳密一致！）* |
| **9 · `OpenSPARC V9 BE`**（`ELF 64b MSB SPARC V9`） | **`OpenSPARC` / `LEON`** | `64b` · **`MSB`** | `sparc64_v9_vis_be` | 適合性（`unmetered`） | `0.9999399566476458` | **`840d67d0...52d18956d`** |
| **10 · `x86 i686 32-Bit`**（`ELF 32b LSB 80386`） | `x86`（`32` ビット） | **`32b`** · `LSB` | `i686_sse2_32b` | 適合性（`unmetered`） | `0.9999399566476458` | **`840d67d0...52d18956d`** |
| **11 · `Arm ARMv7 32-Bit`**（`ELF 32b LSB EABI5`） | `ARMv7`（`32` ビット） | **`32b`** · `LSB` | `armv7_vfp_32b` | 適合性（`unmetered`） | `0.9999399566476458` | **`840d67d0...52d18956d`** |

<div id="32-three-empirical-findings-from-the-eleven-target-gauntlet" class="anchor-alias" aria-hidden="true"></div>

### 3.2 11ターゲット試練から得られた3つの実証的知見

1. **3つのビッグエンディアン（`MSB`）および2つの `32` ビットターゲットにわたる正準ワイヤエンディアン規律。** すべての整数 `Q24` `Block64-QAT` ドット積（`cos_ppm = 999,911`）、`8` 次元 $E_8$ Gosset格子デコード、`JSYN-v1` 重み直列化、`10,000` ビット `BinaryHV` 連想想起、`Ed25519` 署名、および `SHA-256` `MerkleTree` ルートが `840d67d0abe05af8ed3e958e70508de0a59c858a6b2f2bfe8c32e2652d18956d` へと収束した（`11 / 11` で厳密一致）。形式的には、$\operatorname{enc}_{\text{LE}}: \mathbb{Z}/2^{64}\mathbb{Z} \to \{0, \dots, 255\}^8$ を正準リトルエンディアン・バイト射影（`u64::to_le_bytes`）とし、$\operatorname{dec}_{\text{LE}}$（`u64::from_le_bytes`）を `LSB`（恒等移動）と `MSB`（単一のハードウェア `bswap` / `rev` 命令）の両方のロード/ストア経路にわたる厳密な左逆写像とすると、次式が成り立つ。

$$
\forall \text{ISA} \in \{1, \dots, 11\},\; \forall w \in \mathbb{Z}/2^{64}\mathbb{Z}, \qquad \operatorname{dec}_{\text{LE}}^{\text{ISA}}\!\bigl(\operatorname{enc}_{\text{LE}}^{\text{ISA}}(w)\bigr) = w
$$

2. **厳密な整数環による障害分離力（`s390x` `QEMU 5.1.0` バグの捕捉）。** `qemu-s390x 5.1.0` 下の `s390x` ビッグエンディアンにおいては、`TCG` のベクトルレジスタ・エイリアシングが診断用の `f32` コサイン検査を破損させた（他の `10` 個すべての `ISA` における `0.9999399566476458` に対し `3.76 × 10^-6`；詳細は [`/papers/numeric-regime-reconciliation/`](/papers/numeric-regime-reconciliation/) で分析している）一方で、*まったく同じ `s390x` バイナリ*の内部で実行された純粋整数の `waiOS` + `JouleDB` パイプラインは完全に無傷であり、厳密な `256` ビット・フリートダイジェスト `840d67d0...52d18956d` を出力した。
3. **`unsafe` ゼロでのネイティブ `RISC-V RVA23`（`RVV 1.0` + `Zbb`）ベクトルコード生成（`632` 命令）。** `-C target-feature=+v,+zbb` を付与してコンパイルした `#![no_std]` `#![forbid(unsafe_code)]` の `riscv64gc-unknown-none-elf` ビルド（`crates/waios-jouledb/src/alt_isa.rs`）を逆アセンブルした結果、インラインアセンブリ・ブロックを1つも用いることなく、安全で可搬なRustから **`632` 個のネイティブ `RVV 1.0` ベクトル命令および `Zbb` ビット操作命令**（`vsetivli zero, 8, e64, m4, ta, ma`、`vle64.v v8, (a0)`、`vxor.vv`、`cpop`）が自動出力されていることが確認された。

<div id="33-assembly-level-lowering-across-rv64-rva23-loongarch64-lsx-and-big-endian-msb-targets" class="anchor-alias" aria-hidden="true"></div>

### 3.3 `RV64 RVA23`、`LoongArch64 LSX`、およびビッグエンディアン `MSB` ターゲットにわたるアセンブリレベルのロワリング

アーキテクチャ固有の組込み関数なしに `#![forbid(unsafe_code)]` Rustが新興のオープン `ISA` やソブリン `ISA` 上で高いベクトル利用率を達成できる理由を理解するため、`h32_alt_isa_revolution_gauntlet.rs` 内部の3つのホットな内側カーネルを考察する。

1. **`10,000` ビット `BinaryHV` 連想ハミング想起（`[u64; 157]` の `XOR + POPCNT`）：**
   固定長 `[u64; 157]` チャンク上のイテレータ zip-fold（`a.iter().zip(b.iter()).map(|(&x, &y)| (x ^ y).count_ones()).sum::<u32>()`）として可搬なRustで記述されているため、`LLVM` はエイリアシングのないスライス境界とハードウェアのビット計数（population-count）意味論の両方を認識する。
   - **`RISC-V RVA23`（`+v,+zbb`）**上では、`rustc` が `RVV 1.0` の `64` ビット・ベクトルグループを構成し（`vsetivli zero, 8, e64, m4, ta, ma`）、連続する `u64` ワードを `vle64.v` でストリーミングし、`vxor.vv` でビット単位の差分を計算し、ネイティブ `Zbb` の `cpop` / ベクトル・ビット計数リダクションを呼び出す。これが出力された **`632` 個の `RVV 1.0` + `Zbb` 命令**の大部分を占めている。
   - **`LoongArch64`（`loongarch64-unknown-linux-gnu`）**上では、`LLVM` は `loongarch64` 向けの `#cfg` 属性を1つも必要とせず、同一のループを `128` ビット `LSX` ベクトルロード（`vld`）、`vxor.v`、および `vpcnt.d`（`64` ビットレーンのビット計数）へとロワリングする。
   - **ビッグエンディアンの `IBM Z s390x` および `OpenPOWER BE`** 上では、正準な `u64::from_le_bytes` は単一のハードウェア・バイト反転ロード（`s390x` では `lrvg`、`PowerISA` では `ldbrx`）へとコンパイルされ、その後のレジスタレベルの `XOR` および `POPCNT`（`popcnt` / `cntpopd`）はビット置換に対して代数的に不変である！

2. **正準 `Q24` `Block64-QAT` 累積（`i64` / `i128` 厳密環）：**
   浮動小数点 `SIMD` 水平リダクション（`128b` `LSX` 対 `256b` `LASX` 対 `512b` `AVX-512` 対 可変長 `VLEN` `RVV` に応じて丸めが変化する `vfadd` 木）とは異なり、$\mathbb{Z}/2^{64}\mathbb{Z}$ および $\mathbb{Z}/2^{128}\mathbb{Z}$ における `Q24` 整数加算は**厳密に結合的かつ可換**である。

$$
\forall x_1, \dots, x_K \in \mathbb{Z}, \quad \left|\sum_{k=1}^{K} x_k\right| < 2^{63} \implies \operatorname{Reduce}_{\text{RVV}(VLEN=128)}(x) = \operatorname{Reduce}_{\text{RVV}(VLEN=1024)}(x) = \operatorname{Reduce}_{\text{s390x-BE}}(x)
$$

   したがって、`RISC-V RVV 1.0`（`VLEN = 128..1024`）や `Arm SVE2`（`128..2048`）のようなベクトル長非依存（`VLA`）アーキテクチャは、出力ビットを1ビットたりとも変えることなく、チップ世代間でハードウェア・ベクトルレジスタ幅を動的に変更できる！

3. **`E8` Gosset格子デコード（$D_8^+ = D_8 \cup (D_8 + \frac{1}{2}\mathbf{1})$）：**
   `8` 次元 $E_8$ 格子符号語のデコードは、`8` バイトのパリティ検査（`XOR` 和の偶奇性）と厳密な半整数シフト（2倍化された `i32` グリッド）のみを使用し、`32` ビット `ARMv7`/`i686` の2レジスタ対と `64` ビット `RV64`/`LA64`/`OpenPOWER` のワイドレジスタの双方で同一に実行される（`11 / 11` すべてのターゲットで `cos_ppm = 999,911`）。

<div id="34-canonical-wire-framing-primitives-and-disassembled-rva23-vector-loop" class="anchor-alias" aria-hidden="true"></div>

### 3.4 正準ワイヤ・フレーミング・プリミティブと逆アセンブルされた `RVA23` ベクトルループ

外部の `C++` テンソルランタイムにおいて我々が遭遇または監査したすべての `ISA` 横断バグは、暗黙のホストエンディアン・メモリキャストまたはポインタ幅整数の直列化に起因していた。`crates/waios-jouledb/src/alt_isa.rs` では、3つの `#![no_std]` `#![forbid(unsafe_code)]` 原則によってホストのバイト順序と `usize` 幅を上位層から不可視にしている。

```rust
#![no_std]
#![forbid(unsafe_code)]

/// Canonical little-endian u64 word loader: compiles to 1 load on LSB,
/// and 1 hardware byte-reverse load (`lrvg` on s390x, `ldbrx` on PowerISA) on MSB.
#[inline(always)]
pub fn read_u64_le_exact(buf: &[u8], offset: usize) -> Option<u64> {
    let slice = buf.get(offset..offset.checked_add(8)?)?;
    let bytes: [u8; 8] = [
        slice[0], slice[1], slice[2], slice[3],
        slice[4], slice[5], slice[6], slice[7],
    ];
    Some(u64::from_le_bytes(bytes))
}

/// 10,000-bit BinaryHV Hamming distance: autovectorizes to RVV 1.0 + Zbb (`cpop`),
/// LoongArch64 LSX (`vpcnt.d`), AVX-512 (`vpopcntq`), and NEON (`cnt`) with 0 unsafe.
pub fn binary_hv_hamming_10k(a: &[u64; 157], b: &[u64; 157]) -> u32 {
    let mut dist: u32 = 0;
    let mut i: usize = 0;
    while i < 157 {
        dist += (a[i] ^ b[i]).count_ones();
        i += 1;
    }
    dist
}
```

コンパイル済みの `riscv64gc-unknown-none-elf` 成果物に対して `llvm-objdump -d --mattr=+v,+zbb` を検査すると、`LLVM` がこれらの安全なRustループをハードウェア・スケジュールされた `RVA23` ベクトルグループ命令へと直接変換していることがわかる。

```text
  # Disassembly excerpt from waios-jouledb (riscv64gc +v,+zbb, 632 vector/bitmanip ops total)
  vsetivli  zero, 8, e64, m4, ta, ma   # Configure 4-register group of 64-bit elements
  vle64.v   v8, (a0)                   # Unit-stride vector load of BinaryHV / Block64 words
  vle64.v   v12, (a1)                  # Unit-stride vector load of query hypervector words
  vxor.vv   v8, v8, v12                # Parallel 512-bit / VLEN-agnostic bitwise XOR
  cpop      a4, a3                     # Zbb hardware scalar/tail population count
```

<div id="35-subsystem-by-subsystem-breakdown-of-the-sealed-840d67d052d18956d-digest" class="anchor-alias" aria-hidden="true"></div>

### 3.5 封印された `840d67d0...52d18956d` ダイジェストのサブシステム別内訳

自明なスカラー・チェックサムをテストするのではなく、`256` ビットの `BLAKE3` + `SHA-256` Merkleルート `840d67d0abe05af8ed3e958e70508de0a59c858a6b2f2bfe8c32e2652d18956d` は、**いずれかの段階で `1` ビットでも不一致が生じれば最終封印全体に波及する**よう、数値計算、幾何学、データベース、および暗号の6つの異なる段階を直列に連鎖させている。

| 試練の段階 | 数学 / データ構造演算 | `11` ターゲットにわたって負荷試験されるワード / バイトの危険要因 | 観測されたターゲット横断結果 |
|---|---|---|---|
| **段階1 · `Block64-QAT` `Q24`** | 符号付き `40.24`（`i64`/`i128`）における `256 × 1024` サブビット・ルックアップ射影 | `32b`（`i686`, `ARMv7`）対 `64b` レジスタにわたる符号拡張；`u8` ゲインシフト | `cos_ppm = 999,911`（`11 / 11` ビット厳密一致） |
| **段階2 · `E8` Gosset格子** | `8D` $D_8^+$ 剰余類パリティ検査コードブック・デコード（`XOR` + 半整数シフト） | 符号付き右シフト丸めおよび `MSB` 対 `LSB` のバイトレーン添字付け | `0` ビット乖離（`11 / 11` ビット厳密一致） |
| **段階3 · `JSYN-v1` コンテナ** | バイナリ重みコンテナ符号化、ヘッダ `CRC`/ダイジェスト検査、およびゼロコピー再解析 | `u64::to_le_bytes` へ正規化された `usize`（`32b` 対 `64b`）長フィールド | 同一のワイヤバイト列（`11 / 11` ビット厳密一致） |
| **段階4 · `10,000`-D `BinaryHV`** | `[u64; 157]` 連想束縛（bundle）、巡回置換シフト、およびハミング上位 $k$ 件検索 | ワード境界を跨ぐビット回転および `MSB` レジスタにおける `POPCNT` 不変性 | 同一の順位および距離（`11 / 11`） |
| **段階5 · `Ed25519` 署名** | Curve25519（`GF(2^255 - 19)`）決定的スカラー倍算（`5`×`51`b / `10`×`26`b リム） | `32b × 32b -> 64b` 対 `64b × 64b -> 128b` の桁上げリム伝搬 | 同一の `64 B` 署名（`11 / 11`） |
| **段階6 · `SHA-256` Merkle + `BLAKE3`** | 多葉 `JouleDB` `MerkleTree` 畳み込み + `256` ビット `BLAKE3` チャンク圧縮 | 単一バイナリ内でのビッグエンディアン `SHA-256` `u32` ワード対リトルエンディアン `BLAKE3` `u32` ワード！ | **`840d67d0...52d18956d`（`11 / 11`）** |

段階6における意図的なエンディアン交差負荷に注目されたい。`SHA-256` は本来*ビッグエンディアン*の `32` ビットワード・アルゴリズム（`FIPS 180-4`）であるのに対し、`BLAKE3` は本来*リトルエンディアン*の `32` ビットワード・アルゴリズムである。`8` つのリトルエンディアン・アーキテクチャと `3` つのビッグエンディアン・アーキテクチャ（`OpenPOWER BE`、`s390x BE`、`OpenSPARC V9 BE`）にわたって単一バイナリ内で両方を実行することで、双方向の対称的なエンディアン正当性が確認される。

---

<div id="4-the-universal-computing-hourglass--uniting-constellation-and-hardware-constellation" class="anchor-alias" aria-hidden="true"></div>

## 4. 普遍的コンピューティング砂時計：`/constellation/` と `/hardware-constellation/` の統合

![普遍的コンピューティング砂時計の図。上部コーン：/constellation/ における12,117種のカタログ化済み人間向けプログラミング言語と、131個の普遍的構成要素へと持ち上げられる270個の文法検証済みフロントエンド（COBOL、Fortran、C、C++、Rust、Python、TypeScript、Lean、Verilog）。細い決定的くびれ（ウエスト）：正準RCE状態機械形式 P = (S, E, delta, D, lambda) + waiOSのR0からR8までの厳密代数環 + WAIOS-SLS-ZC1ゼロコピー・エクステント（H_proc = 0、BLAKE3 + COSE_Sign1レシート）。下部コーン：/hardware-constellation/ における11種の検証済みCPU ISA/エンディアン/ワード幅ターゲット（x86_64、AArch64、RV64 RVA23、LoongArch64、OpenPOWER LE/BE、s390x BE、SPARC V9 BE、i686、ARMv7）と14種のグローバル・アクセラレータ・ファミリ（TPU、LPU/WSE-3/Tensix、GPU、NPU、FPGA、DPU、UPMEM PIM、QPU、フォトニック、ニューロモルフィック、熱力学、ZKP/TEE、ウェットウェア、ベアメタルMCU）。](/figures/isa-agnostic-computing/fourteen-fabric-hourglass.svg)

*図2. 普遍的コンピューティング砂時計（ペアワイズ移植の `O(L × F)` に対する `O(L + F)` の計算量）：カタログ化された `12,117` 言語のうち `270` 個の検証済み表層文法（[`/constellation/`](/constellation/)）がくびれ（ウエスト）において正準な決定的形式（`Form`）および `R0`-`R8` 環へと収束し、そこから `11` 個の `CPU` `ISA` ターゲットおよび `14` 個のグローバル計算ファブリック・ファミリ（[`/hardware-constellation/`](/hardware-constellation/)）へとビット単位同一に射影される。[PNG版](/figures/isa-agnostic-computing/fourteen-fabric-hourglass.png)も提供されている。*

<div id="41-collapsing-the-olf-porting-matrix-to-olf-h3" class="anchor-alias" aria-hidden="true"></div>

### 4.1 $O(L \times F)$ 移植マトリクスから $O(L + F)$ への縮約（`H3`）

従来のソフトウェア・エコシステムでは、$F$ 種類のハードウェア・アーキテクチャおよびアクセラレータにわたって $L$ 種類のプログラミング言語を支援するために、$O(L \times F)$ 個のコンパイラ・バックエンド、ランタイム・バインディング、および数値検証スイートが必要となる。これが、レガシーな基幹業務言語（`COBOL`、`Fortran`、`Ada`）が老朽化したメインフレーム上に取り残される一方で、新しいシリコン（`RISC-V RVA23`、`Tensix`、`UPMEM` `PIM`、`LoongArch64`）がAIフレームワークの同等支援を得るまでに何年も待たされる理由である。

[The Language Constellation](/constellation/) [9] と [The Hardware Constellation](/hardware-constellation/) を統合することで、明快な砂時計のくびれが確立される。

$$
\underbrace{L = 270 \text{ Measured Grammars}}_{\text{Surface Projections (`12,117` catalogued)}} \;\xrightarrow{\;\text{Lift}\;}\; \underbrace{P = (S, E, \delta, D, \lambda) \;\otimes\; \text{Rings } R_0\text{..}R_8}_{\text{Deterministic Waist (`131` constructs, } H_{\text{proc}} = 0\text{)}} \;\xrightarrow{\;\text{Lower}\;}\; \underbrace{11 \text{ CPU ISAs} \;\cup\; 14 \text{ Fabric Families}}_{\text{Physical Execution (`840d67d0...` exact)}}
$$

| 砂時計の層 | 対象範囲と検証済み規模 | 決定性およびソブリン特性 |
|---|---|---|
| **上部コーン · 表層言語**（[`/constellation/`](/constellation/) および [`/papers/universal-coding-basis/`](/papers/universal-coding-basis/)） | `12,117` 種のカタログ化済み言語（`855 / 855` のアクティブLinguist閉包）；名前付きノード網羅率 `100.0%` の **`270` 個の文法実測済みフロントエンド**（`Rust`, `Python`, `C`, `COBOL`, `Fortran`, `Verilog`, `Lean`）+ サイロ化を解消した `48` 言語 | `1.75×-4.15×` の表層構文糖衣を剥がし、`131` 個の普遍的構成要素と `64` 個の直交 `N64` 基底生成元へと還元（`24 / 24` のRosetta Code多言語保留（holdout）検証で誤検出 `0` 件 [9]） |
| **細いくびれ · 正準形式（`Form`）と環** | `RCE` / `ucb-form v0.9.0` 状態機械形式（`Form`）$P = (S, E, \delta, D, \lambda)$ + `waiOS` 環 `R0`-`R8` + `WAIOS-SLS-ZC1` ケイパビリティ・エクステント | `5,393` 個の `RCE` + **`148` 個の `waiOS`（`107` Quad-Stack + `10` Liquid Silicon）** + **`226` 個の `lut-adapt`（`1,592` 個の6カーネル宣言）**の `Lean 4.36.0` 定理；`#![no_std]` `#![forbid(unsafe_code)]`；ベンダ `BLAS`/`CUDA` 依存 `0` |
| **下部コーン · オープン `ISA`、`7` つのLiquid基板およびグローバル・ファブリック**（[`/hardware-constellation/`](/hardware-constellation/) および [`/papers/liquid-silicon/`](/papers/liquid-silicon/)） | **`11` 個のコンパイル済み `CPU` `ISA`/エンディアン/幅ターゲット**（`840d67d0...`）、**`36` ファブリックの `lut-adapt v4.0` 整数適合性**、**`7` つのビット厳密Liquid Silicon基板**（`4` ベンダのGPU/CPU + `seL4` + `WASM` + `Verilog-2005` `RTL`）、および **`14` 個のアクセラレータ・ファミリ** | 厳格な `measured_j ⊥ reported_j ⊥ unmetered` テレメトリを伴う初日（Day-0）ビット厳密実行（`R0`-`R6`, `R8` では `H_proc = 0`；`R7` 物理サンプラでは `H_res = 0`） |

<div id="42-practical-hardware-diversity--sovereign-supply-chains-aerospace-and-edge-longevity" class="anchor-alias" aria-hidden="true"></div>

### 4.2 実践的なハードウェア多様性：ソブリン・サプライチェーン、航空宇宙、およびエッジの長期保守性

ソフトウェアの正当性と性能を `x86_64`、`Arm`、および `CUDA` から切り離すことで、直ちに3つの工学的ケイパビリティが解放される。

1. **マルチベンダ・サプライチェーンの強靭性。** ウェハ割当、輸出ライセンス、またはベンダの価格改定によって特定の `CPU` または `GPU` ファミリが寸断された場合でも、まったく同一の `WAIOS-SLS-ZC1` エクステントと `#![no_std]` クレートは、モデル出力の再検証やデータベース索引の書き直しを一切必要とせず、数秒で `RISC-V RVA23`、`LoongArch64`、`OpenPOWER`、または `FPGA` ソフトコア上へと再コンパイルできる（`BLAKE3` `840d67d0...` 不変）。
2. **ヘテロジニアスな `Byzantine` `ISA` 横断多数決。** 安全重視のアビオニクス（`LEON4` `SPARC V9 BE`）、車載システム（`ARMv8`/`RISC-V`）、および金融決済（`s390x` `BE` + `x86_64` `LE`）は、*完全に独立したシリコン設計、ファウンドリ、ワード幅、およびエンディアン*を跨いで同一のワークロードを同時に実行し、`0` ビットの `BLAKE3` 比較を用いることで、ハードウェア・トロイ、コンパイラの誤コンパイル、あるいはエミュレータのバグを捕捉できる（`qemu-s390x 5.1.0` 上で実証されたとおりである）。
3. **30年スケールのバイナリおよび状態アーカイブ。** `WAIOS-SLS-ZC1` と `JSYN-v1` はホストのポインタサイズや `libm` のバージョンに依存しないワイヤ厳密なリトルエンディアン・レイアウトを規定しているため、今日アーカイブされた作用素は数十年後の将来の `64` ビット、`128` ビット、あるいは空間プロセッサ上でも完全に同一に再生される。

<div id="43-dual-lowering-paths--portable-llvm-autovectorization-and-zero-llvm-sovereign-emission" class="anchor-alias" aria-hidden="true"></div>

### 4.3 二重のロワリング経路：可搬な `LLVM` 自動ベクトル化とゼロ `LLVM` ソブリン出力

普遍的コンピューティング砂時計の内部では、決定的なウエストからターゲット `ISA` へのロワリングにおいて、脅威モデルとハードウェアの新規性に応じた2つの相補的なコンパイルモードを支援している。

```text
Canonical Form P = (S, E, δ, D, λ) ⊗ Exact Rings R0..R8
  ├── Path A (Throughput & Broad Tier-2 Reach):
  │     #![no_std] #![forbid(unsafe_code)] Rust ──► rustc / LLVM
  │     ──► 11 CPU ISAs (incl. 632 RVA23 RVV+Zbb ops, LoongArch LSX, s390x BE, SPARC V9 BE)
  │     ──► 4-Vendor WGSL / SPIR-V 1.6 GPUs + Hexagon HVX + Vela Ethos-U55
  │
  └── Path B (Zero-Compiler-Trust Sovereign Emission):
        openIE-dev/rce Direct Machine-Code Backend (0 LLVM LoC)
        ──► Native x86_64, AArch64, Static Linux RV64IM ELF64 (20/20 byte-exact), and wasm32
        ──► MLIR / CIRCT + openXC7 (Yosys + nextpnr-xilinx) License-Free FPGA Gateware
```

同一の `256` ビット `BLAKE3` オラクルに対して経路A（Path A）と経路B（Path B）を差分実行することで、相互のコンパイラ検証可能性が得られる。すなわち、経路Aは `11` 種の `CPU` ターゲットおよび `14` 種のアクセラレータ・ファミリにわたるベクトル/行列拡張を即座に解放する一方、経路B（信頼ビルド経路内の `LLVM` コード行数 `0` 行）は、重要な `x86_64`、`AArch64`、`RV64IM`、`wasm32`、または `LUT6` `FPGA` 展開において、アップストリーム `LLVM` のいかなるバックエンドパスもプログラムの意味論を暗黙のうちに変質させていないことを検証する。

<div id="44-extending-cross-isa-invariance-to-seven-bit-exact-substrates-verilog-2005-pe-and-disaggregated-qwen3-8b-kv-teleportation" class="anchor-alias" aria-hidden="true"></div>

### 4.4 7つのビット厳密基盤（`Verilog-2005` `PE`）および分離型 `Qwen3-8B` `KV` テレポーテーションへの `ISA` 横断不変性の拡張

姉妹研究である [Liquid Silicon](/papers/liquid-silicon/)（`waios-liquid`）のフェーズ6では、アーキテクチャ横断不変性は命令フェッチ型の `CPU`、`GPU` シェーダ、ベアメタル `seL4 Microkit 2.1.0` 保護ドメイン、および `wasm32-wasip1`（`c8a89b2d3cca8f9a...`）を超え、**第7のビット厳密基盤である論理合成済みゲートレベル `CMOS` ロジック**、ならびにライブのベンダ横断LLM分離実行（disaggregation）へと拡張される（`Measured`）。

1. **第7の基盤（`Verilog-2005` `liquid_silicon_pe`）：** 固化（solidified）された三値行列と `4` 段の厳密なピタゴラスGivensバタフライ回転を、乗算器フリー（`DSP` `0` 個 / `FP16` `0` 個）の `15,833 B` パイプライン型 `Verilog-2005` プロセッシング要素（レイテンシ `5` サイクル、開始間隔 `II = 1`、`RTL` `BLAKE3` `c7829ef8bbf164a8...`）へと直接ロワリングすることで、`Icarus Verilog` 下で **`512 / 512` のサイクル精度ビット厳密レーン一致**（`32` ベクトル、`b46fa3c15ffebac5832d2f38...`）を達成し、`Yosys` を介して **`81,431` 個の `CMOS` セル、`2,011` 個の `DFF` フリップフロップ、および `84,622` ワイヤビット**へと論理合成される（エネルギー値は撤回）。
2. **分離型ベンダ横断 `Qwen3-8B` Prefill $\to$ Decode `KV` テレポーテーション：** **`Apple M3 Ultra`（`ARM64` `macOS`）**上で `4` 個の固化済み `Qwen3-8B-Q4_K_M.gguf` 層にわたる `16` トークンのプリフィルを実行し、`133,473 B`（`WLIQKV01` 整数 `KV` キャッシュ + 固化済みエクステント）をテレポートさせ、リモート側の **`AMD Zen 5`（`x86_64` `Linux`：`169.2 µs/tok`、`5,910 tok/s`、`RAPL` `reported_j` で `710.8 mJ`）**または **`Qualcomm QCM6490`（`ARM64` `2.89 W` エッジ：`713.3 µs/tok`、`1,402 tok/s`、`qcom_pmic` `measured_j` で `22.4 mJ` = デコードのジュール消費が `31.74×` 低減）**上で `8` トークンをデコードした結果、**完全に同一の `256` ビット `BLAKE3` `KV` およびトークン・ダイジェスト** `3e59fcdab5a466a837ed1237dfeda3c015789e79f8b67f2bf6b1c8e3e876641b` が生成された。これは、計算負荷の高いプロンプト・プリフィルと低ワットのエッジ・トークンデコードを、浮動小数点 `KV` ドリフトなしに `x86_64` と `ARM64` のチップメーカ間で自由に分割できることを実証している。

---

<div id="5-comparison-against-cross-platform-compiler-stacks-and-global-replication-paths" class="anchor-alias" aria-hidden="true"></div>

## 5. クロスプラットフォーム・コンパイラスタックとの比較およびグローバル追試経路

<div id="51-five-axis-comparison-against-cuda-sycloneapi-openclvulkan-and-tvmiree" class="anchor-alias" aria-hidden="true"></div>

### 5.1 `CUDA`、`SYCL`/`oneAPI`、`OpenCL`/`Vulkan`、および `TVM`/`IREE` との5軸比較

既存の可搬性レイヤは複数のアクセラレータにわたる*コード実行*は解決するものの、ベンダ横断のビット単位決定性（`H_proc = 0`）、ビッグエンディアン/`32` ビットCPU互換性、および `#![no_std]` ベアメタル安全性は未解決のまま残している（`Literature / Reported` および `Measured`）。

| 可搬性スタック | 支援される `CPU` およびアクセラレータ範囲 | ベンダ横断のビット単位出力同一性（`H_proc = 0`） | ビッグエンディアン（`MSB`）および `32` ビット支援 | ランタイム `TCB` および `#![no_std]` ベアメタル適性 |
|---|---|---|---|---|
| **`CUDA` + `cuDNN` / `TensorRT`** | 単一ベンダ（`NVIDIA` GPUのみ） | ワークスペース自動チューニング下でGPU世代間（`Hopper` 対 `Blackwell`）にドリフトが生じる | なし（`64b` `LSB` `x86_64`/`ARM64` ホストのみ） | 数 `GB` のプロプライエタリ `C++` ランタイム + 専有カーネルドライバ |
| **`SYCL` / Intel `oneAPI` / `HIP`** | `Intel`、`AMD`、および部分的な `NVIDIA` バックエンド | 浮動小数点リダクションがサブグループ/ウェーブフロント幅（`32` 対 `64`）によって変動 | `64b` `LSB` ホスト中心 | 大規模な `LLVM`/`DPC++` `std` ホストランタイム |
| **`OpenCL` / 生 `Vulkan`（`FP16`/`FP32`）** | 広範なデスクトップおよびモバイル `GPU`/`DSP` | 順序未固定の `FP16`/`FP32` `FMA` およびワークグループ・アトミック演算が `1-10+ ULP` 乖離 | リトルエンディアン・バッファ前提が一般的 | ホストドライバ必須；厳密な整数 `WGSL`/`SPIR-V`（`waiOS` 経路！）に制限した場合のみ安全 |
| **`Apache TVM` / `MLIR-IREE`** [10] | マルチバックエンド・テンソルコンパイラ（`CPU`, `GPU`, `Vulkan`, `Metal`, `MCU` `microTVM`） | スループットを最適化（`autotvm`）し、スケジュール依存の浮動小数点丸めを許容 | 主として `LSB` `32b`/`64b`；ビッグエンディアン `s390x`/`SPARC` が `BLAKE3` でゲート検査されることは稀 | `IREE` のCランタイムは小型（`~50 KB`）だが、`0` ビット `11`-`ISA` Merkleレシートや `Cinder` ジュールを欠く |
| **`waiOS` + `JouleDB` + `RCE` 砂時計** | **`11` 種の `CPU` `ISA`（`32/64b`, `LSB/MSB`）+ `14` 種のファブリック・ファミリ（`4` ベンダ `GPU`, `NPU`, `FPGA`, `PIM`, `QPU`）** | **`0` ビット `BLAKE3` 同一性（`840d67d0...` で `11/11` `CPU`；`75c803d6...` で `4/4` `GPU`）** | **`3 / 3` ビッグエンディアン（`s390x`, `POWER BE`, `SPARC V9`）+ `2 / 2` `32b` で厳密一致** | **`#![no_std]` `#![forbid(unsafe_code)]`**；`seL4` `PD` および `Cortex-M55` でコールドブート可能 |

<div id="52-reproducible-physical-silicon-replication-pathways-beyond-local-lab-hosts" class="anchor-alias" aria-hidden="true"></div>

### 5.2 ローカル実験室ホストを超える再現可能な物理シリコン追試経路

外部の研究者が設備投資の障壁なしに、我々の `3` 台の実験室物理ホスト（`Apple M3 Ultra`、`AMD Zen 5`、`NVIDIA Jetson Thor`、および姉妹研究における `Qualcomm QCM6490` と `Alif DK-E7`）を非 `x86` / 非 `Arm` の物理ボードへと拡張できるよう、表5.2では表3.1の異種 `ELF` ターゲットに対応する検証済みのリモートおよびオープンハードウェア・テストベッドをまとめている。

| 代替 `ISA` / ファブリック・ファミリ | 利用可能な物理シリコン・テストベッド（`2025-2026`） | 検証コマンドおよび期待される `BLAKE3` 封印値 |
|---|---|---|
| **`RISC-V 64`（`RV64GC` / `RVA23`）** | Scaleway `EM-RV1` ベアメタル `RISC-V`（`fr-par-2`）、`DeepComputing` Framework `DC-ROMA III`、`SpacemiT K1/K3` | `cargo run --release --example h32_alt_isa_revolution_gauntlet` $\to$ `840d67d0...52d18956d` |
| **`OpenPOWER v3.1`（`ppc64le` / `ppc64`）** | オレゴン州立大学 Open Source Lab（`OSU OSL`）の無償 `IBM POWER10` コミュニティVMおよび `Raptor Talos II` | ネイティブ `POWER10` `VSX`/`MMA` 実行 $\to$ `840d67d0...52d18956d` |
| **`IBM Z s390x` ビッグエンディアン（`MSB`）** | `IBM LinuxONE Community Cloud`（`z16` / `z17` `s390x` Linuxインスタンス） | `840d67d0...52d18956d` 整数封印 + ネイティブ `z16` の `0`-`ULP` `f32`（`NUM-F1`）を確認 |
| **`LoongArch64`（`LA64` `LSX`/`LASX`）** | 市販の `Loongson 3A6000` / `2K3000` Mini-ITXボード（`Debian`/`Arch` `loongarch64`） | ネイティブ `LSX` `128b` 実行 $\to$ `840d67d0...52d18956d` |
| **空間 `Tensix` および `UPMEM` `DRAM-PIM`** | Koyeb Serverless `Tenstorrent Wormhole n300s`（`TT-Metalium`）および `UPMEM` Cloud `2,560`-DPU `DDR4` サーバ | タイル上 `1.5 MB` `SRAM` `Block64` および `DRAM` 内 `BinaryHV` `XOR+POPCNT` |
| **オープン `FPGA` ソフトコア（`VexRiscv` + `CFU`）** | `AMD Kria KV260`（`XCK26`）および `Artix-7`（ライセンス不要の `openXC7` ツールチェーン） | ハードウェア `LUT6` + `1,248 × DSP48E2`（`R0` + `R3` ビット厳密一致） |

<div id="53-five-rule-engineering-checklist-for-endian--and-word-width-invariant-systems" class="anchor-alias" aria-hidden="true"></div>

### 5.3 エンディアンおよびワード幅に不変なシステムのための5原則エンジニアリング・チェックリスト

11アーキテクチャにわたる `waiOS-H32` の立ち上げを再利用可能なエンジニアリング規律へと凝縮すると、未知の `ISA` における初日（Day-0）の移植失敗を根絶する5つの具体的な原則が得られる。

1. **生の構造体ポインタキャストを禁止する（`#![forbid(unsafe_code)]` + 明示的な `from_le_bytes` / `to_le_bytes`）。** すべての永続ヘッダおよびワイヤヘッダ（`WAIOS-SLS-ZC1`、`JSYN-v1`）は正準リトルエンディアン・バイト配列を介して固定幅ワードをデコードし、`LSB` ターゲットではゼロコストのロードへ、`MSB` ターゲット（`s390x`、`OpenPOWER BE`、`SPARC V9`）では単一のハードウェア・バイト反転命令へとコンパイルされる。
2. **`usize` または `isize` を暗号学的ハッシュやバイナリフレームへ直接入力しない。** すべてのスライス長およびオフセットを明示的な `u64`（`(len as u64).to_le_bytes()`）へ正規化することで、`32` ビット（`i686`、`ARMv7`、`RV32IMAC`、`UPMEM`）と `64` ビットのターゲットが完全に同一のMerkleダイジェストを出力するようにする。
3. **内側リダクションを結合的に保つか、明示的に木構造を固定する。** 可変なハードウェア・ベクトル幅（`128b` `LSX`/`NEON` 対 `512b` `AVX-512` 対 `VLA` `RVV 1.0`）が丸め順序を決して入れ替えないよう、厳密な整数環（`R0`-`R6`、`Q24`、`4,352` ビットKulisch）または垂直ベクトル化された `Ring R8`（`[f32; 8]` ペアワイズ木）を使用する。
4. **データ並列ループをベンダ組込み関数ではなくスライス借用上に記述する。** 安全な固定チャンク・ループ（`&[u64; 157]`、`&[u8; 64]`）を用いることで、`#cfg` によるアセンブリ技術的負債を抱え込むことなく、`LLVM` にネイティブな `RVV 1.0` + `Zbb`（`632` 命令）および `LoongArch LSX` 命令を自動出力させることができる。
5. **`QEMU` による機能適合性（`unmetered`）を物理レール・テレメトリ（`measured_j` / `reported_j`）から厳格に分離する。** エミュレートされた命令数を外挿して合成の電力主張を作り出してはならない。

---

<div id="6-falsification-criteria-and-open-engineering-boundaries" class="anchor-alias" aria-hidden="true"></div>

## 6. 反証基準と未解決のエンジニアリング境界

本研究におけるすべての `ISA` 横断主張には、明示的な反証条件（`ISA-F1` から `ISA-F5`）ならびに機能エミュレーションと物理シリコン計量の率直な区別が対として付与されている。

| 反証条件ID | 検証対象の主張 | 具体的な反証条件 | 現在の実証状況および未解決の境界 |
|---|---|---|---|
| **`ISA-F1`** · *異種物理シリコンの一致性 対 `QEMU` 適合性* | 物理 `RISC-V RVA23`、`LoongArch 3A6000`、`IBM POWER10`、`IBM Z z16`、および `LEON4 SPARC V9` ボードが、`QEMU` 上のELFバイナリで観測されたものと完全に同一の `840d67d0...52d18956d` ダイジェストを出力すること | ローカル外の `8` 個の `ISA` ターゲットのいずれかにおいて、コンパイル済み `ELF` バイナリをネイティブ物理シリコン上で実行した際に `840d67d0...` から `>= 1` ビット乖離すること | `3` 台の物理ホスト（`M3 Ultra`、`Zen 5`、`Jetson Thor` + 姉妹研究における `QCM6490` および `Alif DK-E7`）は実シリコン上で検証済み；ベアメタルの `Scaleway EM-RV1`（`RISC-V`）、`OSU OpenPOWER`（`POWER10`）、`IBM LinuxONE`（`s390x`）、および `Loongson 3A6000` 物理ボード実行が現在進行中のハードウェア追試キューにある |
| **`ISA-F2`** · *厳格な `unmetered` 適合性の誠実性* | 異種 `ISA` の `QEMU` 実行が決して捏造または外挿されたジュール数値を報告しないこと | いずれかの台帳エントリが、ユーザモードまたはシステムモードの `QEMU` ターゲットに対して `unmetered`（`board_metered: false`）ではなく `measured_j` または `reported_j` を帰属させること | `results/h32_alt_isa_revolution_proof.json` および表3.1で厳格に強制：`TI INA238`、`RAPL`、または `XNU AMU` センサを備えた物理ホストのみがエネルギー値を出力する |
| **`ISA-F3`** · *自動ベクトル化性能 対 手動調整済み行列ユニット* | 可搬な `#![forbid(unsafe_code)]` Rustは `RVV 1.0`（`632` 命令）および `LSX`（`128b`）へクリーンに自動ベクトル化されるが、外積行列タイル（`AMX`, `SME2`, `POWER10 MMA`）には明示的なタイル・ロワリングが必要であること | スカラー/ベクトルの `LLVM` 自動ベクトル化が、コンパイラ・バックエンド組込み関数や `MLIR` ロワリングなしに2次元行列レジスタ拡張（`Intel AMX` `TMUL`, `Arm SME2`, `POWER10 MMA`）を自動的にターゲットにすると仮定すること | 率直に境界を明示：`LLVM` は1次元 `SIMD`（`AVX-512`, `NEON`, `RVV 1.0`, `LSX`, `VSX`）を自動ベクトル化する一方、2次元行列タイルレジスタにはケイパビリティ・ゲート付きの専用 `Ring R3` バックエンド出力器を要する |
| **`ISA-F4`** · *`16` ビットおよびサブ `32` ビット `MCU` のアドレス上限* | `waiOS` の `#![no_std]` コア環が `32` ビットの `ARMv7`、`i686`、`RV32IMAC`、および `Cortex-M55` まで無修正でクリーンにコンパイルされること | マイクロタイル・ストリーミングなしに `41,824 B` の完全な `Block64` エクステントを超小型 `16` ビット `MSP430`（`2-8 KB` `FRAM`）へ展開するとアドレス空間が溢れること | `32` ビットおよび `64` ビットターゲットは無修正で合格；`16 KB` 未満の `8`/`16` ビット `MCU` には `R0` `BenesLUT6` マイクロボールト（`<= 4 KB`）が必要となる |
| **`ISA-F5`** · *ニッチなターゲットにおける `LLVM` バックエンドのバグ表面* | `ISA` 横断の `BLAKE3` 比較が、実行頻度の低い `LLVM` バックエンド（`sparc64`、`powerpc64` `BE`、`loongarch64`）における誤コンパイルを捕捉すること | Tier-2/Tier-3バックエンド上の `LLVM` 命令選択バグが、試練スイート外の未テスト入力において制御フローを暗黙のうちに変質させること | `11` ターゲット差分実行をゼロ `LLVM` ソブリン・コンパイル（`openIE-dev/rce` の `4`-`ISA` 直接出力器 [11]）および `Charon`/`Aeneas` による `Lean 4` 関数抽出（[`/papers/rust-to-lean-six-kernel-extraction/`](/papers/rust-to-lean-six-kernel-extraction/)）と組み合わせることで緩和している |

---

<div id="references" class="anchor-alias" aria-hidden="true"></div>

## 参考文献

<ol data-refs>
<li>RISC-V International, <i>RISC-V RVA23 Profile Specification (`RVA23U64` and `RVA23S64`, mandating `RVV 1.0` Vector and `Zbb`/`Zvbb` Bit-Manipulation Extensions)</i>, Ratified Standard, October 2024. https://riscv.org/specifications/ratified/</li>
<li>Y. Xu, Z. Yu, D. Tang, G. Chen, L. Chen, L. Gou, Y. Jin, Q. Li, X. Li, Z. Li, et al., "Towards developing high performance RISC-V processors using agile methodology (`XiangShan` / `Kunminghu`)," in <i>55th IEEE/ACM International Symposium on Microarchitecture (MICRO)</i>, pp. 1178-1199, 2022, and <i>Kunminghu-v3</i> open RTL releases, Beijing Institute of Open Source Chip, 2025-2026.</li>
<li>OpenPOWER Foundation and IBM Corporation, <i>Power ISA Version 3.1C (`VSX` and Matrix-Multiply Assist `MMA` Architecture)</i>, 2024-2025. https://openpowerfoundation.org/specifications/isa/</li>
<li>Loongson Technology Corporation, <i>LoongArch Reference Manual Volume 1: Basic Architecture (`LA64`, `LSX` 128-bit and `LASX` 256-bit Vector Extensions)</i>, and Rust `loongarch64-unknown-linux-gnu` Tier-2 platform documentation, 2023-2026.</li>
<li>Tenstorrent Inc., <i>TT-Metalium Low-Level Programming Model and Tensix Tile Architecture (`Wormhole` and `Blackhole`)</i>, open-source documentation, 2024-2026. https://github.com/tenstorrent/tt-metal</li>
<li>D. Abts, J. Ross, J. Sparling, M. Wong-VanHaren, M. Baker, T. Hawkins, A. Bell, J. Thompson, T. Kahsai, G. Kimmell, et al., "Think fast: A tensor streaming processor (`TSP` / `Groq LPU`) for accelerating deep learning workloads," in <i>47th ACM/IEEE Annual International Symposium on Computer Architecture (ISCA)</i>, pp. 145-158, 2020. doi:10.1109/ISCA45697.2020.00023</li>
<li>J. Gómez-Luna, I. El Hajj, I. Fernandez, C. Giannoula, G. F. Oliveira, and O. Mutlu, "Benchmarking a new paradigm: Experimental analysis and characterization of a real processing-in-memory system (`UPMEM DRAM-PIM`)," <i>IEEE Access</i> 10, pp. 52565-52608, 2022. doi:10.1109/ACCESS.2022.3174101</li>
<li>C. Papon, "VexRiscv and NaxRiscv: Open-source SpinalHDL RISC-V processors with Custom Function Unit (`CFU`) extensions," SpinalHDL open-source hardware repository, 2018-2026. https://github.com/SpinalHDL/VexRiscv</li>
<li>Open Interface Engineering, "The Language Constellation: 12,117 Catalogued Languages and 270 Measured Tree-Sitter Grammars Across 131 Universal Constructs," <code>openIE-dev/rce</code> commit <code>258cbb11</code>, 2026. <a href="/constellation/">/constellation/</a></li>
<li>T. Chen, T. Moreau, Z. Jiang, L. Zheng, E. Yan, H. Shen, M. Cowan, L. Wang, Y. Hu, L. Ceze, C. Guestrin, and A. Krishnamurthy, "TVM: An automated end-to-end optimizing compiler for deep learning," in <i>13th USENIX Symposium on Operating Systems Design and Implementation (OSDI)</i>, pp. 578-594, 2018; The IREE Authors, <i>MLIR-IREE Compiler and Runtime</i>, 2020-2026.</li>
<li>Open Interface Engineering, "Pipelines for Computer Automation of Software Development and Maintenance (Sovereign Zero-LLVM 4-ISA Backend)," 2026. <a href="/papers/software-automation-pipelines/">/papers/software-automation-pipelines/</a></li>
</ol>
