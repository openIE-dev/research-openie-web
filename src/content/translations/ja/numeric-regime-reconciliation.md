---
title: "反浮動小数点ドグマと親浮動小数点ドグマが破綻する場所：4レジーム数値規律、シストリック・タイル厳密性、およびKulisch 4,352ビット・エネルギー台帳"
deck: "我々自身のメインフレーム・エミュレータ浮動小数点診断を訂正し、ベンダ横断ドリフトを引き起こすコンパイラおよびリダクションの4つの原因を特定し、サブビット・ルックアップテーブルとハードウェア浮動小数点演算ユニット間の物理キャッシュ常駐クロスオーバーをベンチマーク評価し、さらに9つの厳密な代数環を4,352ビットKulischスーパーアキュムレータと統合する。"
lang: "ja"
source: "numeric-regime-reconciliation"
complete: true
---

<div id="where-anti-float-and-pro-float-dogmas-fail-a-four-regime-numeric-discipline-systolic-tile-exactness-and-kulisch-4352-bit-energy-ledgers" class="anchor-alias" aria-hidden="true"></div>

*改訂 e1f71e37、2026年12月1日。対話型ブリッジ：[/hardware-constellation/](/hardware-constellation/)。データおよびコード：[research.openie.dev/data/](/data/) · [Instruction-Set-Agnostic Computing](/papers/isa-agnostic-computing/)。*

> **2026年12月8日訂正。** 本論文が `Apple M3 Ultra` について示すエネルギー値は、1つのプロセスの中央処理装置（CPU）のエネルギーをオペレーティングシステムが推定したものであり、それ以外は含まない。そのように成り立たない値は撤回と記した。

<div id="abstract" class="anchor-alias" aria-hidden="true"></div>

## 要旨

システム工学および機械学習工学は、しばしば相反する2つの数値的ドグマ（教条）へと分裂する。第1の*親浮動小数点ドグマ（pro-float dogma）*は、メモリ帯域幅律速の単一ストリーム推論が動的ランダムアクセスメモリ（`DRAM`）転送でストールする場合や、非結合的な並列リダクションがベンダ間で暗黙のうちに乖離してマルチスケールのエネルギー台帳を破損させる場合でさえ、加算順序の固定されていない16ビットおよび32ビット浮動小数点ライブラリを普遍的な既定値として扱う。逆に、第2の*反浮動小数点ドグマ（anti-float dogma）*は、ベンダ横断のリダクション・ドリフトを過度に一般化し、Institute of Electrical and Electronics Engineers Standard 754（`IEEE-754`）の `binary32`（`f32`）および `binary64`（`f64`）算術が本質的に非決定的である、あるいは固定小数点整数や基数3の三値（ternary）ルックアップテーブルに対して時代遅れであるという誤った主張へと飛躍する。

本稿は、シリコン・ゲート物理、構成的形式証明、およびマルチプラットフォームのハードウェア電力測定に基づき、これら両極端の主張を反証する。我々はまず率直な自己訂正から始める。11ターゲットを対象とした `waiOS-H32` 検証においてビッグエンディアンの `s390x` 上で観測された見かけ上の `f32` 崩壊（`3.76 × 10^-6`）は、`IEEE-754` に起因するものではなく、2020年製の `qemu-s390x 5.1.0` におけるベクトルレジスタ・エイリアシングの不具合に起因していた。一方、準拠した `10 / 10` の物理およびエミュレートされたアーキテクチャはすべて、最終桁単位（`ULP`）誤差 `0` で完全に同一の16桁の `f32` 値 `0.9999399566476458` を生成した。次に、固定小数点 `Q24`（`i64`）単独では `616` 桁（decades）のダイナミックレンジにわたり破綻する理由（微小な `AdamW` 2次モーメント更新 $g^2 \sim 10^{-15}$ の `256 / 256` すべてをゼロへ切り捨て、さらに `f32` の `576` 個に対して `4,096` 個のWallace乗算器ビットゲートを要する）を示し、`0.461` 重みあたりビット数（`BPW`）の `Block64` 6ビット・ルックアップテーブル（`LUT6`、`15.1` キロバイト）カーネルと加算順序固定 `f32` 単一命令複数データ（`SIMD`）浮動小数点演算ユニット（`FPU`、`1.05` メガバイト）実行との間の厳密なハードウェア・クロスオーバーを明らかにする。すなわち、`1` メガバイトのレベル2キャッシュを持つ `NVIDIA`（`Blackwell` アーキテクチャ）`Jetson Thor` の `Batch = 1` では、`LUT6` が**速度で `1.22×`**、**Texas Instruments（`TI`）レールシャント（`INA238`）の `measured_j` で `1.18×`** 優位に立つ一方、重みがキャッシュに収まるか `Batch = 64` によってメモリフェッチが償却される場合には、垂直ベクトル化された `[f32; 8]` `SIMD` `FPU` 実行がアーキテクチャ横断ドリフト `0` `ULP`（`BLAKE3 = 1407af321ff786af...`）のまま**速度で `1.66×-4.75×`**、**ジュールで `1.64×-4.65×`** `LUT6` を上回る。最後に、選択公理フリーの `Lean 4.36.0` シストリック・タイル厳密性上界（$K_{\text{tile}} \le 512 \implies 8{,}258{,}048 < 2^{24}$）、融合積和演算（`FMA`）に依存しない `106` ビット `Dot2` 変換、`-1.0 J` という桁落ち幻覚を防ぐUlf Kulischの `4,352` ビット（`[u64; 68]`）厳密 `binary64` スーパーアキュムレータ、および基数3の三値を超えた9環の代数アトラス（`R0` から `R8`）を確立する。

**平易な言葉で**

1. 異なるチップがわずかに異なる計算結果を返す原因を標準的な `float` や `double` のせいだと非難するのは、*コンパイラの近道や並列加算の順序*を数値形式そのものと混同している。加算順序を固定すれば、まったく異なる10種類のプロセッサ・ファミリすべてがビット単位で完全に同一の16桁の `f32` 値（`0.9999399566476458`）を生成する。我々が以前に観測した唯一の例外は古いエミュレータのバグであり、本稿でこれを率直に訂正する。
2. サブビット・ルックアップテーブルも浮動小数点ハードウェアも、あらゆる場面で万能に勝つわけではない。コンパクトな `LUT6` テーブルは `Batch = 1` でチップの高速ローカルキャッシュに `f32` の重みが収まらない場合に勝利し（`Jetson Thor` 上で `1.22×` 高速かつ基板シャント・エネルギーが `1.18×` 低い）、専用の `f32` 浮動小数点ハードウェアは重みがキャッシュに収まるか `64` 個の入力をまとめて処理する場合に `1.66×` から `4.75×` の差で勝利し、しかも固定小数点 `Q24` では `100%` ゼロへ切り捨てられてしまう微小な `10^-15` の学習勾配を生かしたまま保持する。
3. 行列エンジンのタイル深さを `512` ステップ以下に抑え（`8,258,048 < 16,777,216` によりすべての `32` ビット浮動小数点 `FP32` Tensor-Core総和を厳密な整数に保つ）、バッチ方向に沿って垂直に `f32` をベクトル化し（ドリフト `0` `ULP`）、`4,352` ビットの厳密なKulischレジスタ（`544` バイト、`10^-21 J` から `10^+120 J` にわたり `-1.0 J` の桁落ち誤差に対して無敵）でエネルギー・レシートを合算し、9つの代数環（`R0` から `R8`）をネイティブなシリコン演算器に対応付けることで、いかなるアクセラレータ・ハードウェアも遊休化させずに使い切ることができる。

<div id="terms-and-evidence-labels" class="anchor-alias" aria-hidden="true"></div>

## 用語とエビデンスラベル

<ul id="terms">
<li>IEEE, ALU, FPU, CPU, GPU, TPU, LPU, NPU, DPU, QPU, MCU, FPGA, CGRA, ASIC, PIM：Institute of Electrical and Electronics Engineers（`IEEE-754`）、算術論理演算ユニット、浮動小数点演算ユニット、中央処理装置、グラフィックス処理装置、テンソル処理装置、言語処理装置、ニューラル処理装置、データ処理装置、量子処理装置、マイクロコントローラ・ユニット、フィールドプログラマブル・ゲートアレイ、粗粒度再構成可能アレイ、特定用途向け集積回路、およびプロセッシング・イン・メモリである</li>
<li>ULP, RNE, FMA, FTZ, DAZ, NaN, DFP, BFP, OCP, MXFP, MXINT4, MXINT8, FP32, FP16, FP8, BF16, INT8, INT4, Q24：最終桁単位、最近接偶数丸め、融合積和演算、フラッシュ・トゥ・ゼロ、非正規化数ゼロ扱い、非数、10進浮動小数点、ブロック浮動小数点、Open Compute Project、Microscaling浮動小数点、4ビットおよび8ビットMicroscaling整数、32ビット・16ビット・8ビット2進浮動小数点、Brain Floating Point 16、8ビットおよび4ビット符号付き整数、ならびに符号付き40.24固定小数点環である</li>
<li>ISA, SIMD, AVX, SSE, NEON, SVE, SME, AMX, RVV, LSX, VSX, HVX, WMMA, MXU, DSP, DSP48E2, TCG：命令セットアーキテクチャ、単一命令複数データ、Advanced Vector Extensions（`AVX2`, `AVX-512`）、Streaming SIMD Extensions、Arm Advanced SIMD、Scalable Vector Extension、Scalable Matrix Extension、Advanced Matrix Extensions、RISC-V Vector拡張、Loongson SIMD拡張、Vector Scalar Extension、Hexagon Vector Extensions、Wave Matrix Multiply-Accumulate、Matrix Multiply Unit（`TPU`）、デジタル信号プロセッサ、Xilinx UltraScale+ $27 \times 18$ ビットスライス（`DSP48E2`）、およびTiny Code Generator（`QEMU`）である</li>
<li>SRAM, DRAM, HBM, LLC, SLC, WRAM, MRAM, PCIe, WDM, TFLN, MZI, MEA：静的ランダムアクセスメモリ、動的ランダムアクセスメモリ、High Bandwidth Memory（`HBM3e`）、最終レベルキャッシュ、システムレベルキャッシュ、ワーキングRAM（`UPMEM`）、磁気抵抗メモリ、Peripheral Component Interconnect Express、波長分割多重、薄膜ニオブ酸リチウム、マッハ・ツェンダー（Mach-Zehnder）干渉計、および微小電極アレイである</li>
<li>GEMM, BLAS, FFT, FWHT, NTT, RNS, RRNS, VQ, MSE, PoT, APoT, CSD, LNS, PGA, TTFS, XNOR, QUBO, ZKP, FHE, TFHE, EBM, SSM, RoPE, PDE, CAD, FEA, SQL：一般行列乗算、Basic Linear Algebra Subprograms、高速フーリエ変換、高速ウォルシュ・アダマール（Walsh-Hadamard）変換、数論変換、剰余数系、冗長剰余数系、ベクトル量子化、平均二乗誤差、2のべき乗、加法型2のべき乗、正準符号付き桁表現、対数数系、射影幾何代数、最初発火時刻符号化、排他的否定論理和、二次制約なしバイナリ最適化、ゼロ知識証明、完全準同型暗号、トーラスFHE、エネルギーベースモデル、状態空間モデル、回転位置埋め込み、偏微分方程式、コンピュータ支援設計、有限要素解析、およびStructured Query Languageである</li>
<li>LUT, LUT4, LUT6, QAT, BPW, MAC, TOPS, HV, R0, R1, R2, R3, R4, R5, R6, R7, R8：ルックアップテーブル（`SIMD-LUT4`, `JouleBit-LUT6`, `BenesLUT6`）、量子化考慮学習（`Block64-QAT`）、重みあたりビット数、積和演算、毎秒テラ演算、ハイパーベクトル（`BinaryHV`）、および9つの正準 `waiOS` 代数/物理環（`R0` から `R8`）である</li>
<li>WAIOS, JSYN, BLAKE3, SHA, XNU, AMU, RAPL, TI, INA238, DC, LE, BE, TF32, VPU, RDU, IMMA, BRAM, DPA, TCAM, DIMM, GPI2, CZ, LIF, TEE, CC, ZK, STARK, POPCNT, XOR, MMA, NUM：Hardware-Invariant Operating Substrate（`waiOS`）、`JouleDB` Weight Synapse形式（`JSYN-v1`）、`BLAKE3` 256ビット暗号学的ハッシュ、Secure Hash Algorithm（`SHA-256`）、macOSハイブリッドカーネル（`XNU`）、Apple Activity Monitor Unitエネルギーカウンタ、Running Average Power Limitオンチップ・エネルギーカウンタ、Texas Instruments（`INA238` 電流/電力モニタ）、直流、リトルエンディアン、ビッグエンディアン、TensorFloat-32（`19` ビット短縮仮数）、Vector/Verifiable Processing Unit、Reconfigurable Dataflow Unit、Integer Matrix Multiply-Accumulate、ブロックRAM、Data-Path Accelerator、三値連想メモリ、デュアル・インライン・メモリモジュール、イオントラップ2量子ビット/1量子ビット・ゲートプリミティブ（`GPI2`, `CZ`）、漏れ積分発火モデル（`CuBa-LIF`）、信頼実行環境、コンフィデンシャル・コンピューティング、ゼロ知識Scalable Transparent Argument of Knowledge（`ZK-STARK`）、立っているビットの計数、排他的論理和、Matrix-Multiply Assist、および数値調停研究の反証条件プレフィックス（`NUM-F1` から `NUM-F6`）である</li>
<li>AMD, NVIDIA, AGX, AWS, IBM, SK, IQM, RV64, RVA23, SVE2, VLIW, SIMT, CDNA, CDNA3, RDNA, XDNA, HMX, ANE, WSE, MN, RNGD, VU47P, XC7, OCTEON, CN101, CL1, ANT：Advanced Micro Devices、NVIDIAアクセラレーテッド・コンピューティング、Jetson `AGX` モジュールファミリ、Amazon Web Services（`Trainium`, `Nitro`）、International Business Machines（`IBM Z`, `IBM Heron`）、`SK Hynix`、`IQM` 超伝導量子プロセッサ、64ビットRISC-V（`RVA23` プロファイル）、Scalable Vector Extension 2、超長命令語、単一命令複数スレッド、AMD計算/グラフィックス・アーキテクチャ（`CDNA`, `CDNA3`, `RDNA`, `XDNA`）、Hexagon Matrix Extensions、Apple Neural Engine、Cerebras Wafer-Scale Engine（`WSE-3`）、Preferred Networks `MN-Core 2`、FuriosaAI `RNGD`、Xilinx `Virtex VU47P` および `Artix-7`（`XC7`）、Marvell `OCTEON 10`、Normal Computing `CN101`、Cortical Labs `CL1`、および `Q.ANT` フォトニック・プロセッサである</li>
<li>KB, MB, GB, TB, DDR4, GDDR6, UMA, CMOS, CUDA, WGSL, SPIR, INT32, PTQ1, LUT16, GMAC, SNN, TDX, SEV, SNP, CORE, MATH：キロバイト、メガバイト、ギガバイト、テラバイト、Double Data Rate 4 DRAM、Graphics Double Data Rate 6（`GDDR6-AiM`）、ユニファイド・メモリアーキテクチャ、相補型金属酸化膜半導体、Compute Unified Device Architecture、WebGPU Shading Language、Standard Portable Intermediate Representation（`SPIR-V`）、32ビット符号付き整数、1ビット学習後量子化（`PTQ1_0`）、16エントリ・パレット化ルックアップテーブル、毎秒ギガ積和演算、スパイキング・ニューラルネットワーク、Intel Trust Domain Extensions、AMD Secure Encrypted Virtualization-Secure Nested Paging（`SEV-SNP`）、および正確丸め保証付きの `CORE-MATH` ライブラリである</li>
</ul>

本稿におけるすべての定量的数値には明示的な情報源認識論ラベルが付与され、すべてのエネルギー数値には直交する4つのテレメトリ区分（`measured_j ⊥ reported_j ⊥ est_j ⊥ unmetered`）のいずれかが付与され、区分の境界を越えて合算されることは決してない。

| ラベル | 認識論的適用範囲 |
|---|---|
| **予測**（`Projection`） | 明示されたハードウェア上の仮定を条件とする将来予測シナリオまたは解析的スケーリング境界 |
| **企業報告**（`Company-reported`） | 独立した外部監査なしにベンダが公表したシリコン仕様、ダイ容量、またはスループット値 |
| **届出値**（`Filed`） | 公的な規制当局または法定提出書類における監査済み開示値 |
| **文献 / 報告値**（`Literature / Reported`） | 外部著者によって報告された査読付きの数値解析、計算機算術、またはシステム研究の知見 |
| **実測**（`Measured`） | 再現可能な Open Interface Engineering 成果物（`crates/waios-rings`、`proofs/WaiosProofs/KulischExactFloat.lean`；`Signed Provenance · Self-Checked`）から得られた決定的な数値出力、サイクル/実時間計測、またはハードウェア電力読取り値であり、`measured_j`（NVIDIA Jetson AGX Thor上の外部物理直流レールシャント `TI INA238`）、`reported_j`（Apple M3 Ultra上の `XNU AMU` およびAMD Zen 5上の `Linux RAPL`）、`est_j`（解析的ゲート/ビットモデル）、および `unmetered`（`board_metered: false` でのビット完全一致、`ULP` 監査、および `Lean 4.36.0` 証明）を厳格に分離する |

---

<div id="1-candid-self-correction-and-the-true-sources-of-ieee-754-drift" class="anchor-alias" aria-hidden="true"></div>

## 1. 率直な自己訂正と `IEEE-754` ドリフトの真の原因

<div id="11-correcting-our-own-waios-h32-s390x-f32-diagnosis" class="anchor-alias" aria-hidden="true"></div>

### 1.1 我々自身の `waiOS-H32` `s390x` `f32` 診断の訂正

11アーキテクチャを対象とした我々の `waiOS-H32` クロスコンパイル研究（[`/papers/isa-agnostic-computing/`](/papers/isa-agnostic-computing/)）において、決定的な逐次 `f32` コサイン類似度カーネルを評価した際、`10` 種類のアーキテクチャ（`Apple M3 Ultra`、`AMD Zen 5`、`NVIDIA Jetson Thor`、`RISC-V RV64`、`LoongArch64`、`OpenPOWER LE`、`OpenPOWER BE`、`OpenSPARC V9 BE`、`x86 i686`、および `ARMv7`）では `0.9999399566476458` が得られたのに対し、`s390x-unknown-linux-gnu` は `3.76 × 10^-6` を返した（`Measured` [1]）。当初、その単一ターゲットの不一致を「`IEEE-754` 浮動小数点の非決定性」に帰したのは**事実誤認**であり、我々はここに正確な根本原因の訂正を記録する。

1. **`IEEE-754` シリコンではなくエミュレータのベクトル・エイリアシング不具合。** `ghcr.io/cross-rs/s390x-unknown-linux-gnu` コンテナを監査した結果、`gcc 5.4.0`（2016年）と組み合わされた `qemu-s390x version 5.1.0`（2020年）が特定された。そのレガシーなTiny Code Generator（`TCG`）における `s390x` `z/Vector` レジスタ変換が、上位と下位のベクトル浮動小数点レーンを誤ってエイリアシングしていたのである。実機のIBM Z（`z15`/`z16`/`z17`）メインフレームは、ハードウェア10進浮動小数点（`DFP`）と並んで厳格な `IEEE-754` `binary32`/`binary64` を実装している [2]。
2. **準拠した `10 / 10` のISAすべてにおける厳密な `0`-`ULP` 一致。** `32` ビットおよび `64` ビットポインタ、リトルエンディアンおよびビッグエンディアンのバイト順序、ならびに6つの異なる `ISA` ファミリに跨る準拠した10個の物理およびエミュレート・ターゲットすべてにおいて、逐次Rust `f32` および `f64` 算術は**完全に同一の16桁の結果 `0.9999399566476458`（ドリフト `0` `ULP`）**を生成した。

<div id="12-the-four-actual-degrees-of-freedom-above-the-scalar-alu" class="anchor-alias" aria-hidden="true"></div>

### 1.2 スカラー `ALU` の上位に存在する4つの実際の自由度

`IEEE-754`（`1985` 年、`2008` 年、および `2019` 年改訂 [2]）のもとでは、スカラーの `+`、`-`、`*`、`/`、`sqrt`、および `fma` は**完全に決定的な数学関数**である。既定の最近接偶数丸め（`RNE`）のもとでは、地球上のすべての準拠プロセッサは、無限精度の実数結果に最も近い一意な表現可能浮動小数点値（`<= 0.5 ULP`）を返さなければならない。ベンダ横断の浮動小数点の乖離は、スカラー `ALU` の上位にある固定されていない4つのソフトウェアおよびスケジューリング上の選択から*排他的に*発生する。

1. **非結合的な並列および `SIMD` リダクション木。** $\operatorname{fl}(\operatorname{fl}(a + b) + c) \neq \operatorname{fl}(a + \operatorname{fl}(b + c))$ であるため、水平 `SIMD` リダクションは括弧付けをレジスタ幅（`NEON`/`SSE` では `4` レーン、`AVX2` では `8`、`AVX-512` では `16`）に結び付けてしまい、動的なマルチスレッド・アトミック演算は実行ごとに加算順序を入れ替える。
2. **暗黙の `FMA` 縮約（`-ffp-contract=fast`）。** `fma(a, b, c)` は厳密な中間積から1回だけ丸めるのに対し、`a * b + c` は2回（乗算の後に加算）丸めるため、コンパイラが機会主義的に式を縮約すると中間境界付近で最大 `1 ULP` 乖離する。
3. **未標準化の超越関数 `libm` 近似。** `+` や `*` とは異なり、初等関数（`exp`, `log`, `sin`, `cos`, `tanh`, `pow`）は、`CORE-MATH` [3] のような正確丸め `0.5 ULP` ライブラリが登場する以前、`glibc`、`musl`、`libSystem`、および `ucrt` の間で歴史的に `0.5-3.0 ULP` ばらついていた。
4. **非正規化数の `FTZ`/`DAZ` 制御ビットおよび非正準 `NaN` ペイロード。** 非正規化数（`f32` における $|x| < 2^{-126}$）をゼロへ切り捨てるハードウェアの高速数値演算モードや、`x86` 対 `Arm` 対 `RISC-V` で異なるquiet-`NaN` の符号・ペイロード伝搬は、正準化しない限りビット単位のハッシュ不一致を引き起こす。

<div id="13-four-testable-hypotheses-h1-to-h4" class="anchor-alias" aria-hidden="true"></div>

### 1.3 4つの検証可能な仮説（`H1` から `H4`）

我々は昇順に4つの定量的仮説を検証する。

- **`H1`（ダイナミックレンジおよびシリコン乗算器物理仮説）：** 固定小数点 `Q24`（`i64`）は、現実的な `AdamW` 2次モーメント（$g^2 \sim 10^{-15}$）において微小勾配の `100%` アンダーフローを起こすと同時に、`f32` の `7.11×` にあたる部分積乗算器ゲート（$4{,}096$ 対 $576$）を消費する。これはスケール分離された浮動小数点表現が物理的に不可欠であり続ける理由を確立する。
- **`H2`（キャッシュ常駐性およびバッチ・クロスオーバー仮説）：** `0.461 BPW` `LUT6` も `f32` `SIMD` `FPU` も普遍的に優越することはない。`Batch = 1` で `f32` の重みがコアごとのレベル2キャッシュから溢れる場合には `LUT6` がレイテンシおよび `measured_j` で勝利する一方、重みがキャッシュに常駐するか `Batch >= 64` がメモリフェッチを償却する場合には、垂直ベクトル化された `[f32; 8]` `SIMD` `FPU` がISA横断ドリフト `0` `ULP` を達成しつつ `1.66×-4.75×` の差で勝利する。
- **`H3`（シストリック `FP32` 厳密整数タイル仮説）：** `INT8 × INT8` シストリック/Tensor-Core累積タイルの深さを $K_{\text{tile}} \le 512$ に制限することで、すべての中間和は `IEEE-754` `binary32` の `24` ビット厳密整数上限（$8{,}258{,}048 < 2^{24} = 16{,}777{,}216$）より厳密に小さく保たれ、GPUおよびTPUにわたるシストリック・リダクション順序ドリフトが排除される。
- **`H4`（Kulisch `4,352` ビット台帳および脱・三値環仮説）：** `f64` のエネルギー・レシートを `4,352` ビット（`[u64; 68]`）Kulischスーパーアキュムレータ内部で累積することで、厳格な結合法則を保ったまま $10^{-21}\text{ J}$ から $10^{+120}\text{ J}$ にわたる桁落ちを排除でき、さらに基数3の三値を超えて9つの代数環（`R0` から `R8`）へと拡張することで、ハードマクロ化された `DSP`、Tensor-Core、`PIM`、および物理サンプラ・シリコンを `100%` 活用できる。

---

<div id="2-why-fixed-point-alone-fails--dynamic-range-multiplier-gate-physics-and-the-cache-crossover" class="anchor-alias" aria-hidden="true"></div>

## 2. なぜ固定小数点単独では破綻するのか：ダイナミックレンジ、乗算器ゲート物理、およびキャッシュ・クロスオーバー

<div id="21-constant-relative-error-across-616-decades-vs-fixed-point-q24-collapse-h1" class="anchor-alias" aria-hidden="true"></div>

### 2.1 `616` 桁にわたる一定相対誤差 対 固定小数点 `Q24` の崩壊（`H1`）

符号付き `40.24` 固定小数点（`i64` 上の `Q24`）は、**一定の絶対間隔** $\Delta_{\text{abs}}(\text{Q24}) = 2^{-24} \approx 5.96046 \times 10^{-8}$ と最大絶対値 $|x|_{\max} = 2^{39} - 2^{-24} \approx 5.49756 \times 10^{11}$ を持つ。物理信号や最適化信号が $10^k$ 分の1に縮小するたびに、`Q24` は相対精度を10進で $k$ 桁ずつ失い、ついには $|x| < 2^{-25} \approx 2.98 \times 10^{-8}$ において一律に **`0`** へと切り捨てられる。対照的に、`IEEE-754` `f64`（符号 `1` + 指数 `11` + 明示的仮数 `52` ビット）は、**`616` 桁（orders of magnitude）**（正規化数の $2.225 \times 10^{-308}$ から $1.798 \times 10^{+308}$ まで、非正規化数を含めれば $4.94 \times 10^{-324}$ まで）にわたり**一定の相対精度** $\varepsilon_{\text{mach}} = 2^{-53} \approx 1.11 \times 10^{-16}$ を維持する。

| 物理量または機械学習量 | 真の大きさ | 固定小数点 `Q24`（`i64`）の結果 | `IEEE-754` `f32`（`binary32`） | `IEEE-754` `f64`（`binary64`） |
|---|---|---|---|---|
| **室温でのランダウアー1ビット消去**（$k_B T \ln 2$） | $2.8709267 \times 10^{-21}\text{ J}$ | **`0`（`100%` アンダーフロー）** | `2.8709266e-21`（`24b` 精度） | **`2.8709267e-21`（`53b` 精度）** |
| **`AdamW` 2次モーメント更新** $(1 - \beta_2)g^2$, $g = 10^{-6}$ | $1.0 \times 10^{-15}$ | **`0`（`256 / 256` 座標が消失）** | `1.0000000e-15`（`256 / 256` 生存） | **`1.000000000000000e-15`** |
| **惑星規模 / 複数年のフリート・エネルギー台帳** | $1.0 \times 10^{+20}\text{ J}$ | **`i64::MAX`（`5.5e11`）をオーバーフロー** | `1.0e20`（`24b` 精度） | **`1.0e20`（`53b` 精度）** |

`h33_float_double_reconciliation_bench.rs`（`Measured`）において、`AdamW`（$\beta_2 = 0.999 \implies \Delta v = 10^{-3} g^2 \in [10^{-15}, 6.55 \times 10^{-11}]$）のもとで現実的な小規模トランスフォーマ勾配 $g \in [10^{-6}, 2.56 \times 10^{-4}]$ を `256` 個評価したところ、**`Q24` の更新は `256 / 256`（`100.0%`）すべてがゼロへ切り捨てられて**適応的前処理が停止したのに対し、`f32` および `f64` は `256 / 256`（`100.0%`）を保持した。

トランジスタ・レベルでは、組み合わせWallace/Daddaアレイ乗算器は仮数幅 $W$ に対して二次関数 $O(W^2)$ でスケールする [4]。

$$
N_{\text{gates}}(\text{i64}) \propto 64^2 = 4{,}096, \quad N_{\text{gates}}(\text{f64}) \propto 53^2 = 2{,}809, \quad N_{\text{gates}}(\text{f32}) \propto 24^2 = 576, \quad N_{\text{gates}}(\text{BF16}) \propto 8^2 = 64
$$

浮動小数点は*スケール*（安価な `8` ビットまたは `11` ビットの整数指数加算器）を*精度*（`f32` では $24 \times 24 = 576$ 個の部分積ゲートであり、$64 \times 64$ 固定小数点より **`7.11×` 小さい**）から分離する。実際、狭ビット整数のニューラル形式（`OCP MXINT4`/`MXFP` [5]、`PTQ1_0`、および `waiOS` の `Block64-QAT`）でさえ、内部構造としては**ブロック浮動小数点（`BFP`）**表現である。すなわち、共有されるグループ指数が裾の重い重み外れ値（`kurtosis > 35`）を吸収する一方で、内部のドット積を狭いビット幅に保っているのである。

<div id="22-empirical-cache-residency-and-batch-crossover-lut6-vs-f32-simd-fpu-h2" class="anchor-alias" aria-hidden="true"></div>

### 2.2 キャッシュ常駐性とバッチ・クロスオーバーの実証（`LUT6` 対 `f32` `SIMD` `FPU`、`H2`）

`256 × 1024` 射影を `0.461 BPW` の `Block64-QAT` `JouleBit-LUT6` へ圧縮すると、重みフットプリントは **`69.41×`** 縮小し（`f32` の `1,048,576 B` $\to$ `LUT6` の `15,108 B`）、算術 `FMA` 演算をテーブル事前計算と `6` ビット・インデックス抽出およびレベル1キャッシュのロードポート・ギャザへと置き換える。3台の物理ホストにわたってハードウェア電力テレメトリ付きで両カーネルをベンチマーク評価すると、厳密な物理的境界が浮かび上がる（`Measured`、`Signed Provenance · Self-Checked`）。

| シリコンホスト、キャッシュ階層および電力計 | ワークロード領域 | `Block64` `LUT6`（`15.1 KB`） | 順序固定 `[f32; 8]` `SIMD` `FPU`（`1.05 MB`） | 実証上の勝者および物理的メカニズム |
|---|---|---|---|---|
| **`NVIDIA Jetson Thor`**（コアあたり `1 MB` L2キャッシュ、`TI INA238` **`measured_j`**） | **`Batch = 1`** | **`53.67 µs` · `1,677.4 µJ`** | `65.69 µs` · `1,978.4 µJ` | **`LUT6` が勝利（速度 `1.22×`、`measured_j` が `1.18×` 低減）**：`1.05 MB` の `f32` が `1 MB` L2キャッシュから溢れる |
| **`NVIDIA Jetson Thor`**（`TI INA238` **`measured_j`**） | **`Batch = 64`** | `53.13 µs/tok` · `1,430.7 µJ` | **`32.00 µs/tok` · `874.5 µJ`** | **`f32` `FPU` が勝利（速度 `1.66×`、`measured_j` が `1.64×` 低減）**：重み読出しが `64×` で償却される |
| **`Apple M3 Ultra`**（`32 MB` PコアL2キャッシュ + `192 MB` `SLC`、`XNU AMU` `reported_j`） | **`Batch = 1`** *(L2ホット)* | `46.62 µs` · エネルギー値は撤回 | **`30.10 µs`** · エネルギー値は撤回 | **`f32` `FPU` が勝利（速度 `1.55×`）**：`1.05 MB` が `32 MB` L2キャッシュ内に収まる |
| **`Apple M3 Ultra`**（`XNU AMU` `reported_j`） | **`Batch = 64`** | `45.79 µs/tok` · エネルギー値は撤回 | **`17.79 µs/tok`** · エネルギー値は撤回 | **`f32` `FPU` が勝利（速度 `2.57×`）**：垂直 `NEON` `FPU` が飽和稼働 |
| **`AMD Zen 5`**（`1 MB` L2キャッシュ + `32 MB` L3キャッシュ、`Linux RAPL` `reported_j`） | **`Batch = 1`** *(L3ホット)* | `85.42 µs` · `9,049.4 µJ` | **`45.19 µs` · `4,501.1 µJ`** | **`f32` `FPU` が勝利（速度 `1.89×`、`reported_j` が `2.01×` 低減）**：`512b` `FPU` 対 スカラー・ギャザ |
| **`AMD Zen 5`**（`Linux RAPL` `reported_j`） | **`Batch = 64`** | `85.09 µs/tok` · `8,490.5 µJ` | **`17.91 µs/tok` · `1,825.9 µJ`** | **`f32` `FPU` が勝利（速度 `4.75×`、`reported_j` が `4.65×` 低減）**：計算律速での `FPU` 優位 |

![2パネル構成のデータ図。左パネル：NVIDIA Jetson ThorのTI INA238 measured_j（1 MB L2キャッシュ溢れが生じるBatch=1ではLUT6が速度1.22倍・ジュール1.18倍で勝利し、Batch=64ではf32が1.66倍で勝利）、Apple M3 UltraのXNU AMU reported_j、およびAMD Zen 5のLinux RAPL reported_j（f32が最大で速度4.75倍・ジュール4.65倍で勝利）にわたる、15.1 KB Block64 LUT6と1.05 MB垂直ベクトル化f32 SIMD FPU間の実測レイテンシおよびジュール・クロスオーバー。右パネル：帯域幅律速のコールドデコード（レジームI）、計算律速/キャッシュホットなプリフィル（レジームII）、マルチスケール最適化および物理計算（レジームIII）、ならびにKulisch 4,352ビット熱力学台帳（レジームIV）を対応付ける4レジーム数値選択規律。](/figures/numeric-regime-reconciliation/four-regime-crossover.svg)

*図1. 左：`Jetson Thor`（`TI INA238` `measured_j`）、`M3 Ultra`（`XNU AMU` `reported_j`）、および `Zen 5`（`Linux RAPL` `reported_j`）にわたる、`0.461 BPW` `Block64` `LUT6` と垂直ベクトル化 `[f32; 8]` `SIMD` `FPU` の間のハードウェア実測クロスオーバー。右：そこから導かれる4レジーム数値選択規律。[PNG版](/figures/numeric-regime-reconciliation/four-regime-crossover.png)も提供されている。*

---

<div id="3-exact-systolic-fp32-tiles-k_tile--512-and-ring-r8-reproducible-ieee-754" class="anchor-alias" aria-hidden="true"></div>

## 3. 厳密なシストリック `FP32` タイル（`K_tile <= 512`）と `Ring R8` 再現可能 `IEEE-754`

<div id="31-choice-free-proof-of-systolic--tensor-core-exactness-kulischexactfloatlean-h3" class="anchor-alias" aria-hidden="true"></div>

### 3.1 シストリック / Tensor-Core 厳密性の選択公理フリー証明（`KulischExactFloat.lean`、`H3`）

なぜ `GPU` Tensor Core や `TPU` `MXU` シストリック・アレイ（`BF16 -> FP32`）はベンダ間でドリフトするのか。原因は乗算ではなく、`FP32` アキュムレータが $2^{24} = 16{,}777{,}216$ を超え、整数格子間隔が `ulp = 1` から `ulp >= 2` へと広がる瞬間のみにある。$|w_{ik}| \le 127$ および $|x_k| \le 127$ で有界な任意の整数符号化重みおよび活性化（`Ternary` $\subset$ `Pentary` $\subset$ `INT4` $\subset$ `MXINT8`）に対して、リダクション深さ $K$ を $K_{\text{tile}} \le 512$ の有界タイルへ分割すれば、次式が保証される。

$$
\left|\sum_{k=1}^{K_{\text{tile}}} w_{ik} x_k\right| \le 512 \times 127^2 = 512 \times 16{,}129 = 8{,}258{,}048 < 2^{23} < 2^{24} = 16{,}777{,}216
$$

`proofs/WaiosProofs/KulischExactFloat.lean`（`Lean 4.36.0`、`sorry` `0` 件、`Classical.choice` `0` 件、`ofReduceBool` `0` 件、独立した証明カーネル `6 / 6` 個でリプレイ検証済み [6]）では、以下の4つの定理がこの上界とその厳密な破綻境界を確定している。

```lean
def binary32RneGrid (z : Int) : Int :=
  if decide (-16777216 ≤ z ∧ z ≤ 16777216) then z else (z / 2) * 2

theorem kulisch_512_tile_step_and_significand_bound
    (k : Nat) (acc p : Int) (hk : k < 512)
    (hacc_lo : -16129 * (k : Int) ≤ acc) (hacc_hi : acc ≤ 16129 * (k : Int))
    (hp_lo : -16129 ≤ p) (hp_hi : p ≤ 16129) :
    -8258048 ≤ acc + p ∧ acc + p ≤ 8258048 ∧ binary32RneGrid (acc + p) = acc + p

theorem kulisch_binary32_significand_tightness_witness
    (z : Int) (hz_lo : -16777216 ≤ z) (hz_hi : z ≤ 16777216) :
    binary32RneGrid z = z ∧
    binary32RneGrid 16777217 = 16777216 ∧
    binary32RneGrid 16777217 ≠ 16777217
```

1. `kulisch_int8_product_bound`：4つの非負二項積 $(127 \pm w)(127 \pm x) \ge 0$ を用いて、$\forall w, x \in [-127, 127],\; w \cdot x \in [-16{,}129, +16{,}129]$ を証明する。
2. `kulisch_512_tile_step_and_significand_bound`：すべてのステップ $k < 512$ において $|\text{acc} + p| \le 8{,}258{,}048 < 16{,}777{,}216$ となり、したがって `binary32RneGrid (acc + p) = acc + p`（すべてのタップで丸め誤差 `0`）が成り立つ。
3. `kulisch_binary32_significand_tightness_witness`：すべての整数 $z \in [-16{,}777{,}216, +16{,}777{,}216]$ は `binary32` 上へ恒等的に射影される一方、$z = 2^{24} + 1 = 16{,}777{,}217$（`ulp = 2`）においては `RNE` のもとで `binary32RneGrid 16777217 = 16777216 != 16777217` となる。
4. `kulisch_systolic_tree_vs_sequential_invariance`：$[-2{,}064{,}512, +2{,}064{,}512]$ の部分和（$4 \times 2{,}064{,}512 = 8{,}258{,}048 < 2^{24}$）の内部では、逐次左畳み込み累積、平衡二分木シストリック累積、および転置マルチワーカ・リダクションはすべて**完全に同一の `binary32` ビットパターン（ドリフト `0` `ULP`）**へと評価される。

$8{,}258{,}048$ は $2^{23} = 8{,}388{,}608$ を下回り、$2^{24}$ に対して `2.03×` の余裕マージンを持つため、非対称な `INT8` 符号（$[-128, +127]$、最悪ケースの積 $(-128)(-128) = 16{,}384$、$512 \times 16{,}384 = 8{,}388{,}608 = 2^{23} < 2^{24}$）であっても、`NVIDIA Blackwell`、`AMD CDNA`、`Apple AMX/Metal`、`Google Cloud TPU v4-v7`、`AWS Trainium`、および `Groq LPU` シリコンにわたる `FP32` Tensor-Core および `TPU` `MXU` アキュムレータ内部で `100%` 厳密に保たれる。

<div id="34-operational-decision-procedure-for-runtime-ring-dispatch" class="anchor-alias" aria-hidden="true"></div>

### 3.4 実行時環ディスパッチのための操作的決定手続き

作用素のバインド時に、`waiOS` ランタイムは4つの静的な `I16` `joule.shape` 述語を評価することで、人手による調整なしに最適な決定的代数環を選択する。

$$
\operatorname{SelectRing}(W, B, \kappa, \text{role}) = \begin{cases}
R_8 \text{ (`ExactF64Superaccumulator`)}, & \text{if } \text{role} = \text{Ledger} \lor \text{role} = \text{AllReduce}, \\
R_8 \text{ (`f64` + `Dot2`)}, & \text{if } \text{role} = \text{Optimizer} \lor \kappa > 10^6, \\
R_3 \text{ ($K_{\text{tile}} \le 512$ Systolic)} \lor R_8 \text{ (`[f32; 8]`)}, & \text{if } B \ge 16 \lor |W|_{\text{bytes}} \le C_{\text{L2, L3}}, \\
R_0 \text{ (`LUT6`)} \lor R_1 \text{ ($E_8$)} \lor R_2 \text{ (`APoT`)}, & \text{otherwise (`Batch = 1..4` cold `DRAM` / edge `SRAM`).}
\end{cases}
$$

<div id="32-ring-r8-waios_ringsieee754_repro--zero-drift-f32-gemm-dot2-and-4352-bit-kulisch-ledgers-h4" class="anchor-alias" aria-hidden="true"></div>

### 3.2 `Ring R8`（`waios_rings::ieee754_repro`）：ゼロドリフト `f32` GEMM、`Dot2`、および `4,352` ビットKulisch台帳（`H4`）

`#![no_std]` `#![forbid(unsafe_code)]` のRustで実装された `Ring R8`（`BLAKE3 = 1407af321ff786afd4562df441d7feed151ec516c8ac9f2984591ad739d47a93`）は、3つの厳密かつ再現可能な `IEEE-754` プリミティブを提供する。

1. **垂直ベクトル化された正準ペアワイズ `[f32; 8]` `GEMM`（`batched_pinned_f32_gemm`）。** 従来の `BLAS` はリダクション軸 $k$ に沿って*水平方向に*ベクトル化するため、`NEON`（`4`）対 `AVX-512`（`16`）のレーン幅に括弧付けが結合してしまう。これに対し `Ring R8` は、正準平衡二分 $k$-木（`PairwiseTreeAccF32`、ヒープ `0` バイト）を固定した上で、*`8` 個のバッチトークンを跨いで垂直方向に*ベクトル化する（`[f32; 8]`）。各 `SIMD` レーンは水平シャッフルを一切行うことなく独立したトークンを計算するため、すべての `ISA` にわたり単一トークンの `pinned_pairwise_dot_f32` と **`0` `ULP`** で完全一致しつつ、`M3 Ultra` および `Zen 5` 上で `17.79-17.91 µs/tok` に到達する。
2. **`FMA` フリーの `106` ビット無誤差変換（`Dot2`）。** Veltkamp分割（$c = (2^{27} + 1)a$）、Dekkerの `TwoProd`、およびKnuthの `TwoSum`（Ogita, Rump, and Oishi の `Dot2` [7]）を用いることで、`dot2_compensated_f64` は*ハードウェア `FMA` の有無に依存することなく*レジスタ `FPU` 速度で約 `106` ビット（`quad-double` 相当）の作業精度を実現し、素朴な `f64` では `0.0` に崩壊する $((10^9 + 1)(10^9 - 1)) + 3.25 + 0.25 - ((10^9 + 1)(10^9 - 1))$ に対して厳密な `3.5`（`0` `ULP`）を復元する。
3. **Ulf Kulischの `4,352` ビット（`[u64; 68]`、`544 B`）厳密 `binary64` スーパーアキュムレータ（`ExactF64Superaccumulator`）[8]。** 宇宙論的・フリート規模の準備金から単一のランダウアー・ビット消去にまで跨る、以下の5つの物理エネルギー台帳エントリの合算を考える。

$$
S = \bigl[+10^{120},\; +1.0,\; +2.8709267 \times 10^{-21},\; -10^{120},\; -1.0\bigr]\text{ J} = +2.8709267 \times 10^{-21}\text{ J}
$$

固定小数点 `Q24` は非対称にクランプされた上でランダウアー項を切り捨て、**`-5.96046 × 10^-8 J`**（符号が逆で、桁も $2 \times 10^{13}\times$ 誤っている）を返す。左から右への素朴な `f64` 加算は $+1.0$ と $+2.87 \times 10^{-21}$ を $+10^{120}$ の中に吸収して消失させ、$10^{120} - 10^{120} \to 0.0$ と打ち消した後に $-1.0$ を加算するため、**`-1.0 J` を返し、負の物理ジュールという幻覚を生む**。すべての有限な `f64` は厳密な2進有理数 $(-1)^s \cdot m \cdot 2^e$（$0 \le m < 2^{53}$, $-1074 \le e \le 971$）であり、すべての `f64 * f64` の積は $-2148 \le e_x + e_y \le 1942$ を満たすため、Kulischの固定長 `4,352` ビット（`544 B`、`8.5` キャッシュライン）2の補数レジスタは、**中間丸めゼロのまま任意のスレッド/ノード順列で任意個の `f64` 値または積を累積**し、読出し時にただ1回だけ丸め（`0.5 ULP` `RNE`）を行う（順列の `100%` にわたり `+2.8709267e-21 J`）。

<div id="33-bit-level-derivation-of-the-4352-bit-kulisch-register-and-fma-free-dot2" class="anchor-alias" aria-hidden="true"></div>

### 3.3 `4,352` ビットKulischレジスタと `FMA` フリー `Dot2` のビットレベル導出

`#![no_std]` ランタイム全体での独立した実装を容易にするため、`ExactF64Superaccumulator`（`crates/waios-rings/src/ieee754_repro.rs`）および `dot2_compensated_f64` の厳密なビット幾何構造を記録する。

1. **厳密な2進有理積スパン（`4,196` 仮数位置 + 桁上がりガード）。** すべての正規化または非正規化の有限 `IEEE-754` `binary64` 値は、$M \in [0, 2^{53} - 1] \cap \mathbb{Z}$ および $E \in [-1074, 971] \cap \mathbb{Z}$ を用いて一意に $x = (-1)^s \cdot M \cdot 2^E$ と表される（ここで $2^{-1074} = 2^{-1022 - 52}$ は最小の非正規化量子 $\approx 4.94 \times 10^{-324}$ を表し、$(2^{53}-1)\cdot 2^{971} \approx 1.79769 \times 10^{308}$ は最大の有限 `f64` を表す）。任意の厳密な積 $p = x \cdot y$ に対して次式が成り立つ。

$$
p = (-1)^{s_x \oplus s_y} (M_x M_y) \cdot 2^{E_x + E_y}, \qquad 0 \le M_x M_y < 2^{106}, \qquad -2148 \le E_x + E_y \le 1942
$$

$p$ の最下位ビットは重み $2^{-2148}$ に位置し、最大積 $(2^{53}-1)^2 \cdot 2^{1942} < 2^{2048}$ の最上位ビットは重み $2^{2047}$ に位置するため、そのスパンは $2047 - (-2148) + 1 = 4{,}196$ ビット位置となる。2の補数の `u64` ワードを `68` 個（`68 × 64 = 4,352` ビット = `544 B`）割り当てることで、ワード `0` のビット `0` を $2^{-2148}$ に、ワード `67` のビット `63` を $2^{+2203}$ に固定できる（$2^{2047}$ の上位に `156` 個の符号付き桁上がり/桁借りガードビットが確保され、オーバーフローなしで $2^{155}$ 回を超える最大の `f64 * f64` 積の累積が可能となる）。2の補数整数加算 `acc.merge(&peer_acc)` は厳密に結合的かつ可換であるため、

$$
\forall A, B, C \in \mathbb{Z}/2^{4352}\mathbb{Z}, \qquad (A \oplus B) \oplus C = A \oplus (B \oplus C), \qquad A \oplus B = B \oplus A
$$

任意のスレッドスケジュールやネットワーク・トポロジにわたる分散 `JouleDB` `LedgerEnergyReceipt` リダクションは、ビット単位で同一の `544 B` スーパーアキュムレータと、ビット単位で同一の最終 `0.5 ULP` `RNE` 読出し値を生成する。

2. **`FMA` フリー `Dot2` 無誤差変換（約 `106` ビット作業精度）。** 1スカラーあたり `544 B` が不要な場面（レジームIIIにおける幾何学的 `PDE`/`CAD` 内側ループなど）では、Veltkamp分割が $c = (2^{27} + 1) \otimes a$ を用いて任意の `53` ビット `f64` 値 $a$ を厳密な上位 `26` ビットと下位 `27` ビットの組 $(a_{\text{hi}}, a_{\text{lo}})$ へと分割する。

$$
a_{\text{hi}} = c \ominus (c \ominus a), \qquad a_{\text{lo}} = a \ominus a_{\text{hi}}, \qquad a = a_{\text{hi}} + a_{\text{lo}} \text{ (exact)}
$$

続いてDekkerの `TwoProd` が、**`FMA` 命令を一切使わず純粋な `IEEE-754` の `+`、`-`、`*` のみで厳密に** $p + e = a \cdot b$ を満たす $(p, e) = \operatorname{TwoProd}(a, b)$ を計算する。これにより、`x86` 対 `Arm` 対 `wasm32` の間での `FMA` 有無によるドリフトを排除しつつ、実効仮数精度を `53` ビットから `106` ビットへと倍増させる。

---

<div id="4-the-four-regime-numeric-discipline-and-the-nine-ring-atlas-r0-to-r8" class="anchor-alias" aria-hidden="true"></div>

## 4. 4レジーム数値規律と9環アトラス（`R0` から `R8`）

<div id="41-four-regime-numeric-selection-discipline" class="anchor-alias" aria-hidden="true"></div>

### 4.1 4レジーム数値選択規律

| 数値レジーム | ワークロードおよび物理的制約 | 正準 `waiOS` / `JouleDB` 基盤 | 競合する数値表現が敗北する物理的理由 |
|---|---|---|---|
| **レジーム I · 帯域幅律速のコールドデコードおよびエッジ `SRAM`** | `L2`/`L3` キャッシュを超える（`> 32 MB`）`Batch = 1..4` デコード、または `MCU`/`FPGA`/`Tensix` オンタイル `SRAM` | `Block64-QAT` `JouleBit-LUT6` / `SIMD-LUT4`（`Q24` `i64` 環、`0.461-1.45 BPW`） | `f32` はトークンあたり `69.41×` 多くの `DRAM` バイトを移動する；`Thor` の `1 MB` L2キャッシュ溢れでは `LUT6` が速度 `1.22×` / `measured_j` `1.18×` で勝利 |
| **レジーム II · 計算律速のプリフィルおよびキャッシュホット層** | `Batch >= 16-64` プリフィル、バッチ `SQL` スコアリング、または `<= 32 MB` キャッシュ常駐の専門層 | 垂直ベクトル化 `[f32; 8]` `PinnedPairwiseF32`（`Ring R8`）または $K_{\text{tile}} \le 512$ シストリック `R3` | 専用の $24 \times 24$ / $8 \times 8$ ハードウェア `FPU` および Tensor Core が `H_proc = 0` のまま速度 `1.66×-4.75×`・ジュール `1.64×-4.65×` で `LUT6` ギャザに勝利 |
| **レジーム III · マルチスケール最適化、物理および幾何計算** | `AdamW` モーメント（$g^2 \sim 10^{-15}$）、`RoPE`/ソフトマックス、`PDE`/`CAD`/ロボティクス運動学（$\kappa \le 10^{30}$） | `IEEE-754` `f32`/`f64` + `FMA` フリー `Dot2`（約 `106` ビット）+ `CORE-MATH` `0.5 ULP` [3] | `Q24` は微小な `AdamW` 座標 `256 / 256` 個を `0` へ切り捨てる；`Dot2` は `FMA` ドリフトなしで `106` ビット補償精度を提供 |
| **レジーム IV · 熱力学台帳および並列リダクション** | `JouleDB` `LedgerEnergyReceipt` 合算（$10^{-21}\text{ J}$ から $10^{+120}\text{ J}$）、マークル精算、分散All-Reduce | `ExactF64Superaccumulator`（`4,352` ビット `[u64; 68]` Kulischスーパーアキュムレータ） | 素朴な `f64` は桁落ち下で `-1.0 J` の幻覚を起こしスレッド順序で変動；`Q24` はオーバーフロー；Kulischは `100%` 結合的かつ `0.5 ULP` 厳密 |

<div id="42-why-radix-3-ternary-alone-leaves-80-of-silicon-dark--and-the-r0-to-r8-atlas" class="anchor-alias" aria-hidden="true"></div>

### 4.2 なぜ基数3の三値単独ではシリコンの `80%+` が遊休化するのか：そして `R0` から `R8` のアトラス

三値算術を支持する古典的な教科書の議論は、基数経済度 $E(r, N) = r \cdot \lceil \log_r N \rceil$ を $r = e \approx 2.718 \implies 3$ で最小化するものである [9]。しかし現実の物理シリコン上では、その導出は4つの独立した前提において破綻する。（i）`CMOS` の `SRAM`、`DRAM`、およびバスは物理的に双安定（$r_{\text{phys}} = 2$）であるため、$\log_2 3 \approx 1.585$ ビット/トリットは `2` ビット状態の `20.8%` を浪費するか、バイトあたり `5` トリット（`243 / 256`）の除算アンパックを必要とする。（ii）単位大きさ $\{-1, 0, +1\}$ は裾の重いチャネルに対するグループ内ダイナミックレンジをまったく持たない。（iii）直積超立方体 $\{-1, 0, +1\}^d$ は、Viazovskaによる最適な8次元 $E_8$ 球充填および24次元Leech格子 $\Lambda_{24}$ 球充填 [10, 11] と比較して高次元の整形・充填損失を被る。（iv）乗算器レスの三値回路を `AMD Kria KV260`（`XCK26`）上へ論理合成したところ、**ハードマクロ化された $27 \times 18$ ビット `DSP48E2` 乗算器 `1,248 / 1,248` 個（`100%`）すべてが未使用のまま遊休化した**。これと同様に、スカラー三値アンパックは `TPU` `MXU` や `GPU` Tensor Core 上でもダイ面積の `80%+` を遊休化させてしまう。

![2パネル構成の技術図。左パネル：[+10^120, +1.0, +2.87e-21, -10^120, -1.0] Jを、Q24が-5.96e-8 Jを返し素朴なf64が-1.0 Jを返す状況下で厳密な+2.8709267e-21 Jへと解決する2^-2148から2^+2203までのKulisch 4,352ビット（68 x u64 = 544 B）binary64スーパーアキュムレータのビットスパン、およびK_tile <= 512厳密FP32整数上限（8,258,048 < 16,777,216 対 16,777,217 RNE反例）。右パネル：ブールLUT6、E8/Leech格子、2進有理PoT/CSD、五値/MXINT8シストリック・タイル、桁上げなしRNS/NTT、トロピカル/AdderNet、整数Clifford PGA、物理提案・認証R7、および再現可能IEEE-754 R8を全14種類のグローバル・アクセラレータ・ファミリへ対応付ける9環代数アトラスR0からR8。](/figures/numeric-regime-reconciliation/kulisch-and-r0-r8-rings.svg)

*図2. 左：素朴な `f64` における `-1.0 J` 桁落ちに対する厳密な `4,352` ビットKulisch `binary64` スーパーアキュムレータのスパン、および $K_{\text{tile}} \le 512$ Tensor-Core整数厳密性上限（`8,258,048 < 2^24`）。右：`14` 種類のグローバル計算ファブリック・ファミリ（[`/hardware-constellation/`](/hardware-constellation/)）にわたって遊休シリコンを解消する9環代数アトラス（`R0` から `R8`）。[PNG版](/figures/numeric-regime-reconciliation/kulisch-and-r0-r8-rings.png)も提供されている。*

いかなるハードウェアも遊休化させないため、`waiOS` は9つの代数環および物理環（`R0` から `R8`）を `14` 種類のグローバル計算ファブリック・ファミリの厳密なネイティブ実行ユニットへと対応付ける。

| 環ID | 代数構造および表現 | 実効密度 | スカラー三値 $\{-1, 0, +1\}$ を上回る理由 | 主なネイティブ・シリコン対象 |
|---|---|---|---|---|
| **`R0`** | サブビット・ブール論理 / `BenesLUT6`（$\mathbb{F}_2^k \to \mathbb{F}_2$） | `0.0-0.5 BPW` | 実行時 `MAC` が `0` 回；結晶化されたスキルを `64` ビット `LUT` 真理値表や `P4` マッチ・アクション段へ直接コンパイル | `FPGA`（`XCK26`, `VU47P`, `XC7`, `iCE40`）、`CGRA`、`Pensando` `P4` `DPU` |
| **`R1`** | $E_8$ Gosset格子およびLeech格子 $\Lambda_{24}$ `VQ`（$D_8^+$, `QuIP#`/`QTip` [11]） | `1.5-2.0 BPW` | 最適な8次元/24次元球充填 [10]；厳密なパリティ `XOR + add` により `< 2 BPW` でより低い量子化 `MSE` を実現 | `CPU`、`GPU`、`LPU`、`UPMEM` `DRAM-PIM`、`UMA` 上での帯域幅律速デコード |
| **`R2`** | 2進有理 `PoT`、`APoT` / `CSD`（$\pm 2^{-a} \pm 2^{-b}$）、および `LNS` | `2.0-4.0 BPW` | `48-96 dB` の外れ値ダイナミックレンジと `100%` の基数2符号密度（基数3アンパック `0`）を兼ね備えた乗算器レス `shift + add` | `DSP` レス `FPGA`、ベアメタル `Cortex-M`/`RISC-V` `MCU`、`SSM`/注意機構の外れ値 |
| **`R3`** | 平衡五値 $\{-2..+2\}$ / `MXINT4` / `MXINT8`（$K_{\text{tile}} \le 512$） | `2.32-8.0 BPW` | ハードマクロ化された Tensor Core、`TPU` `MXU`、`DSP48E2`（`2× INT8` SIMD）、`XDNA 2`、および `Hexagon HVX` を `H_proc = 0` で `100%` 点灯 | `TPU v4-v7`、`Blackwell`/`CDNA`、`Trainium`、`Groq LPU`、`Cerebras WSE-3`、`XCK26` |
| **`R4`** | 桁上げなし `RNS`（$\prod \mathbb{Z}/m_i\mathbb{Z}$）、`RRNS`、および有限体 `NTT`（$\mathbb{Z}_p$） | 厳密モジュラ | `100%` 桁上げなしの `O(1)` 並列 `LUT` チャネル；`1` パス宇宙線自己修復（`RRNS`）；厳密な $O(N\log N)$ の `SSM`/`FHE`/`ZKP` | `LUT6` `FPGA`、`UPMEM` `PIM`、`WDM` フォトニック `NPU`、`Fabric` `VPU`、宇宙用シリコン |
| **`R5`** | トロピカル半環 $(\mathbb{Z}, \max, +)$ および $L_1$ `AdderNet`（$-\|W - X\|_1$） | 厳密 `i8`/`i16` | `ReLU`・トロピカル同型により乗算 `0` 回；比較器ツリーの1パスでViterbi/ルーティングを解決 | `BlueField`/`Pensando` `DPU`、`Hailo`/`Ethos-U55` エッジ `NPU`、`FPGA` ツリー |
| **`R6`** | 整数Clifford `PGA` $\mathcal{G}(3,0,1)$ およびLipschitz四元数 $\mathbb{H}_{\mathbb{Z}}$ | 厳密ロータ | $3 \times 3$ 行列より `4×-9×` 少ないパラメータかつドリフト `0` で厳密な $SE(3)$ 剛体同変性を実現 | 身体性ロボティクス、`MuJoCo` ツイン、`CAD`/`FEA`、生体分子幾何 |
| **`R7`** | 物理提案・認証（$\mathcal{O}_{\text{phys}} \to C(z^*) \in \{0,1\}$） | `1` スパイク/`p-bit`/量子ビット | 厳密な整数残差/証拠ゲートを介して、ノイズを伴う量子、フォトニック（`TFLN`/`MZI`）、ニューロモルフィック（`TTFS`）、`p-bit`、またはオルガノイド（`MEA`）サンプラを `H_res = 0` エンジンへと転換 | `IonQ`/`IBM`/`QuEra`/`D-Wave` `QPU`、`Q.ANT`、`Loihi 2`/`Xylo`、`Extropic`、`FinalSpark` |
| **`R8`** | 再現可能かつ厳密な `IEEE-754`（`[f32; 8]` ペアワイズ、`Dot2`、`4,352b` Kulisch） | `32-4,352 b` | `616` 桁の相対精度、キャッシュホット/バッチ処理での `1.66×-4.75×` `FPU` 勝利、ドリフト `0` `ULP`、結合的な厳密ジュール台帳 | すべての `IEEE-754` `CPU` `SIMD`（`AVX-512`, `NEON`, `SVE2`, `RVV`, `VSX`, `LSX`）および `GPU` `FPU` |

---

<div id="5-eliminating-stranded-silicon-across-all-14-global-compute-fabric-families" class="anchor-alias" aria-hidden="true"></div>

## 5. 全 `14` 種類のグローバル計算ファブリック・ファミリにわたる遊休シリコンの解消

`CUDA` 専用の `BF16` フレームワークであれ、CPU専用の三値ルックアップ・ランタイムであれ、単一形式ランタイムの中心的な工学的失敗は*遊休シリコン（stranded silicon）*にある。すなわち、対価を支払って導入したハードウェア乗算器列、シストリック・アレイ、ベクトルエンジン、あるいはインメモリ・バンクプロセッサをアイドル状態のまま放置してしまうことである。表5は、[`/hardware-constellation/`](/hardware-constellation/) にカタログ化された全 **`14` 種類のグローバル計算ファブリック・ファミリ**にわたり、9つの `waiOS` 環（`R0` から `R8`）を対応付けたものである（ラボでの `Measured` ステータス、ならびに `Company-reported` / `Literature / Reported` のアーキテクチャ仕様）。

| グローバル・ファブリック・ファミリ | 代表的なシリコン・エコシステム | ネイティブ・ハードウェア・データパス | 割り当てられる `waiOS` 環および不変性契約 |
|---|---|---|---|
| **1 · ハイパースケーラ・シストリック `TPU` およびテンソル `ASIC`** | Google Cloud `TPU v4-v7`、`Coral Edge TPU`、AWS `Trainium`/`Inferentia2`、Azure `Maia`、Huawei `Ascend` | `128×128` / `256×256` の `BF16 -> FP32` および `INT8 -> INT32` シストリック `MXU` | **`R3`**（$K_{\text{tile}} \le 512$ 厳密整数イン `FP32` `MXU`、`H_proc = 0`）+ **`R8`**（`VPU` リダクション） |
| **2 · 決定的 `SRAM` `LPU`、ウェハおよびデータフロー `ASIC`** | Groq `LPU`（`230 MB` `SRAM`）、Cerebras `WSE-3`（`44 GB` `SRAM`）、SambaNova `RDU`、Tenstorrent `Tensix`、`MN-Core 2`、Furiosa `RNGD`、`Maverick-2` | コンパイラ・スケジュール型 `VLIW` ストリーム、`900k` 空間ウェハコア、`5`-RISC-V + `1.5 MB` `SRAM` `Tensix` タイル | **`R1`**（タイル `SRAM` 内の `E8` `VQ`）、**`R3`**（`INT8`/`MXFP` 厳密タイル）、**`R4`**（タイル単位 `RNS`） |
| **3 · `GPU` `SIMT` および行列タイル・ファブリック** | NVIDIA `Blackwell`（`sm_110` `Jetson Thor`, `B200`）、AMD `CDNA3/4` および `RDNA 3.5`（`Radeon 8060S`）、Apple `Metal 4`、Intel `Xe`/`Gaudi`、Qualcomm `Adreno 643` | `IMMA` / `WMMA` / `simdgroup_matrix` Tensor Core + `WGSL` ワークグループ `SRAM` + `SPIR-V` `OpSUDotAccSat` | **`R3`**（$K_{\text{tile}} \le 512$ Tensor Core）、**`R0`/`R2`**（ワークグループ `SRAM` バタフライ）、**`R8`**（`[f32; 8]` および `Dot2`） |
| **4 · クライアントおよびエッジ空間 `NPU`** | AMD `XDNA 2`（`AIE-ML v2`）、Qualcomm `Hexagon v68-v79`（`HVX`+`HMX`）、Apple `ANE`、`Hailo-8/10H` | `2D` `VLIW` タイルメッシュ、`1024b` `HVX`（`103 GMAC/s` `Measured`）、パレット化 `LUT16` グラフエンジン | **`R3`**（`INT8 -> INT32` 厳密シフト丸め）、**`R1`**（`lut16` パレット化）、**`R5`**（`Hailo` 空間 $L_1$ ノルム） |
| **5 · `FPGA`、`CGRA` および空間ロジック** | AMD `Kria XCK26`（`117k` `LUT6` + `1,248` `DSP48E2`）、`Virtex VU47P`（`9,024` `DSP48E2`）、`Artix-7`、`Versal`、Intel `Agilex 7`、Lattice `iCE40`、Efficient `E1` | `6` 入力 `LUT` ファブリック + ハードマクロ化された $27 \times 18 \to 45$ ビット `DSP48E2` 列 + `BRAM`/`UltraRAM` | **`R0`**（`LUT` ファブリック内の `BenesLUT6`）と**同時に `R3`**（全 `1,248` 個の `DSP48E2` 上での `2× INT8` デュアルレーン・パッキング） |
| **6 · インネットワーク `DPU` およびエンクレーブ** | NVIDIA `BlueField-3/4`（`256` スレッド `RISC-V` `DPA`）、AMD `Pensando`（`P4` `TCAM`+`SRAM`）、Marvell `OCTEON 10`、AWS `Nitro` | `400-800 Gbps` ラインレート・パケット・マッチアクション・パイプラインおよびハードウェア・エンクレーブ | **`R0`**（`P4` マッチアクション表へ `1:1` コンパイルされる `BenesLUT6`）+ **`R5`**（トロピカル・ラインレート・ルーティング） |
| **7 · プロセッシング・イン・メモリ（`PIM`）** | `UPMEM` `DRAM-PIM`（`DDR4` `DIMM` 内部の `2,560` 個の `32b` `RISC` `DPU`、`> 2 TB/s`）、SK Hynix `GDDR6-AiM`、Samsung `HBM-PIM` | 乗算器レス `RISC` バンクプロセッサ（`64 KB` `WRAM`/バンク）およびバンクレベル `MAC` | **`R0`/`R1`/`R4`**（`DRAM` バンク内部での桁上げなし `RNS` + `10,000` ビット `BinaryHV` `XOR+POPCNT`） |
| **8 · 量子処理装置（`QPU`）** | イオントラップ（`IonQ`, `Quantinuum`）、超伝導（`IBM Heron`, `IQM`, `Rigetti`）、中性原子（`QuEra`, `Pasqal`）、光量子（`Quandela`）、`D-Wave` | ネイティブ `GPI2`/`CZ`/リュードベリ閉塞/`QUBO` 量子サンプリング | **`R7`**（量子提案 $z^* \to$ 厳密な整数デジタル証拠ゲート $C(z^*) = 1$、`H_res = 0`） |
| **9 · 古典フォトニック・テンソルおよび `NTT` エンジン** | `Q.ANT LENA`（`TFLN` アナログ・フォトニック `NPU`）、Lightmatter `MZI`、Optalysys `Etile` 光学 `NTT` | 非線形光波混合、$SU(N)$ Clements `MZI` メッシュ、光学フーリエ/`NTT` | **`R7`**（光学提案 + デジタル反復残差 $r = b - A\hat{x}$）および **`R4`**（`WDM` 1波長あたり `1` 法） |
| **10 · ニューロモルフィック・イベント駆動シリコン** | SynSense `Xylo Audio 3`、Intel `Loihi 2`（`Hala Point`）、`SpiNNaker2`、BrainChip `Akida` | 同期整数 `CuBa-LIF` コア（`Xylo`）および非同期段階スパイク・メッシュ | **`R3`**（`Xylo` の `100%` 決定的整数 `SNN`）および **`R7`**（`TTFS` スパイク提案 + デジタルゲート） |
| **11 · 熱力学 `p-bit` シリコン** | Extropic `X-0`/`Z-1`（`p-bit` 熱雑音）、Normal Computing `CN101` | サブスレッショルド $k_B T$ ボルツマン/ギブス緩和およびオルンシュタイン・ウーレンベック（Ornstein-Uhlenbeck）拡散 | **`R7`**（厳密な整数エネルギー/制約検査でゲートされるフェムトジュール・ギブス標本提案） |
| **12 · コンフィデンシャル `TEE` および `ZKP`/`FHE` `VPU`** | Intel `TDX`、AMD `SEV-SNP`、NVIDIA `CC`、Fabric `VPU`、Cornami `TruStream`、Ingonyama | ハードウェア・メモリ暗号化 + `Goldilocks`/`BabyBear`/`Mersenne31` `NTT` および `TFHE` | **`R4`**（素数体 `NTT` `ZK-STARK` 証明）および **`R0`**（`BenesLUT6` $\equiv$ `TFHE` プログラマブル・ブートストラップ） |
| **13 · バイオコンピューティング / ウェットウェア基盤** | FinalSpark `Neuroplatform`、Cortical Labs `CL1` | `CMOS` `MEA` 上の生体大脳皮質オルガノイド / 神経培養細胞 | **`R7`**（デジタル $C(z^*) = 1$ の背後に厳格に隔離された生体スパイク列リザーバ提案） |
| **14 · グローバル `CPU` ベクトル `ISA` および `MCU`** | `x86_64`（`AMX`/`AVX-512`）、`ARMv9`（`SME2`/`SVE2`）、`RISC-V`（`RVA23` `RVV`）、`s390x`、`OpenPOWER`（`MMA`）、`LoongArch64`、`Cortex-M55` + `Ethos-U55` | `128-1024b` ベクトル/行列レジスタおよび決定的 `SRAM`/`MRAM` `MCU` | **`R0`-`R6` + `R8`**（`11` ターゲット・ビット完全一致 `840d67d0...` および `Ring R8` `1407af32...`、`0` `ULP`） |

<div id="51-end-to-end-multi-regime-forward-backward-and-ledger-execution-flow" class="anchor-alias" aria-hidden="true"></div>

### 5.1 エンドツーエンドのマルチレジーム順伝搬・逆伝搬・台帳実行フロー

連続的なプロンプト・プリフィル、単一ユーザの自己回帰トークン・デコード、オンライン継続重み更新、および暗号学的エネルギー精算を組み合わせた現実の混合ワークロード自律システムでは、4つのフェーズすべてに単一の数値形式を強制すると、深刻なレイテンシ、エネルギー、または数値安定性のペナルティが生じる。4レジーム数値選択規律のもとでは、1回の順伝搬・逆伝搬・精算サイクルが、ベンダ横断のビット単位再現性を一度も失うことなく数値表現間を滑らかに遷移する。

1. **プリフィル・フェーズ（`Batch = 64`、レジーム II $\to$ `Ring R8` / `R3`）：** 入力されたコンテキストブロックは、垂直ベクトル化された `[f32; 8]` `SIMD` `FPU` 木（`17.79-32.00 µs/tok`、`LUT6` より `1.66×-4.75×` 高速）または $K_{\text{tile}} \le 512$ シストリック `INT8 -> FP32` Tensor Core（`8,258,048 < 2^24`、丸め誤差 `0`）上で実行される。
2. **デコード・フェーズ（`Batch = 1` コールド `DRAM` / `1 MB` L2キャッシュ溢れ、レジーム I $\to$ `R0`/`R1`/`Q24`）：** 自己回帰の単一トークン生成は、`69.41×` 圧縮された `Block64-QAT` `JouleBit-LUT6`（`f32` の `1,048,576 B` に対し `15,108 B`）または `E8` 格子コードブックへと切り替わり、`DRAM` 帯域幅ストールを回避する（`Jetson Thor` 上で `1.22×` 高速かつ `TI INA238` `measured_j` が `1.18×` 低減）。
3. **最適化および運動学フィードバック・フェーズ（レジーム III $\to$ `Ring R8` `f32`/`f64` + `Dot2`）：** 逆伝搬された微小勾配（$g \in [10^{-6}, 10^{-4}]$）は `IEEE-754` `f32`/`f64` で `AdamW` モーメント $v_t = \beta_2 v_{t-1} + (1 - \beta_2)g_t^2 \sim 10^{-15}$ を更新し（`Q24` の `0 / 256` に対し `256 / 256` の座標を保持）、高条件数の幾何残差は `FMA` フリーの `106` ビット `Dot2` を介して実行される。
4. **熱力学台帳精算フェーズ（レジーム IV $\to$ `ExactF64Superaccumulator`）：** 各フェーズから得られたハードウェア・エネルギー読取り値は、テレメトリ区分（`measured_j` 対 `reported_j` 対 `est_j`）ごとに厳格に分離されたまま、区分別の `4,352` ビット `[u64; 68]` Kulischスーパーアキュムレータ（`sum_receipt_joules_exact_kulisch`）へと畳み込まれ、任意の分散ワーカ順列にわたって厳密な `0.5 ULP` のマークルルート一致を保証する。

<div id="52-summary-comparison-against-ideological-single-format-stacks" class="anchor-alias" aria-hidden="true"></div>

### 5.2 教条的な単一形式スタックとの総括比較

| 評価基準 | 純粋 `FP16`/`BF16` 未固定 `BLAS` スタック | 純粋固定小数点 `Q24` + スカラー三値スタック | `waiOS` 4レジーム + 9環（`R0`-`R8`）調停スタック |
|---|---|---|---|
| **ISA横断 `f32`/`f64` `ULP` ドリフト** | `AVX-512` 対 `NEON` 対 スレッドスケジュール間で `1-10+ ULP` ドリフト | ハードウェア `FPU` を全面禁止することで `f32` を回避 | `[f32; 8]` 垂直木および `Dot2` により準拠 `10 / 10` `ISA` 間で**ドリフト `0` `ULP`（`1407af32...`）** |
| **微小勾配 `AdamW` の生存率（$g = 10^{-6}$）** | 未スケール `FP16`（`< 6e-8`）では `0%`；`FP32` マスタ重みでは `100%` | **`0 / 256`（`Q24` で `100%` が `0` へアンダーフロー）** | レジーム III の `f32`/`f64` において **`256 / 256`（`100%` 生存）** |
| **`Batch = 1` `1 MB` キャッシュ溢れ効率（`Thor`）** | `1 MB` レベル2キャッシュから溢れる（`65.69 µs`、`1,978.4 µJ` `INA238` `measured_j`） | **`53.67 µs`、`1,677.4 µJ` `INA238` `measured_j`（`1.22×` / `1.18×` 勝利）** | 自動的にレジーム I の `Block64` `LUT6` へルーティング（`1,677.4 µJ` `measured_j`） |
| **`Batch = 64` / キャッシュホット・プリフィル（`Zen 5`）** | 高速（約 `18 µs/tok`）だが非決定的な水平 `SIMD` | 低速（`85.09 µs/tok`、`8,490.5 µJ` `RAPL` `reported_j`） | `0` `ULP` のまま **`17.91 µs/tok`、`1,825.9 µJ` `RAPL` `reported_j`（`4.75×` / `4.65×` 勝利）** |
| **ハードマクロ `DSP48E2` / Tensor-Core 稼働率** | 非結合的 `FP32` ドリフト（`K > 512`）を伴い Tensor Core を使用 | **使用 `DSP48E2` は `0 / 1,248`（`0%`）**（シリコン `100%` 遊休化） | `H_proc = 0` で **`DSP48E2`（`2× INT8`）および Tensor-Core（`K_tile <= 512`）を `100%` 稼働** |
| **マルチスケール・ジュール台帳（`10^-21` から `10^+120 J`）** | 桁落ちにより **`-1.0 J`** の幻覚を発生 | クランプ/アンダーフロー（`-5.96e-8 J`、符号もスケールも誤り） | **厳密な `+2.8709267e-21 J`**（`0.5 ULP` `RNE`、`100%` 結合的な `544 B` Kulisch） |

---

<div id="6-falsification-criteria-and-open-engineering-boundaries" class="anchor-alias" aria-hidden="true"></div>

## 6. 反証基準と未解決の工学的境界

本研究におけるすべての数学的およびマイクロアーキテクチャ上の主張には、具体的な反証テスト（`NUM-F1` から `NUM-F6`）および明示的な未解決の境界が対として設定されている。

| 反証ID | 検証対象の主張 | 具体的な反証条件 | 現在の実証ステータスおよび未解決の境界 |
|---|---|---|---|
| **`NUM-F1`** · *実機 IBM Z `s390x` の `Ring R8` 一致* | 我々の `waiOS-H32` `s390x` `f32` 不一致（`3.76e-6`）は `qemu-s390x 5.1.0` の `TCG` バグであり、実機の `z15`/`z16`/`z17` シリコンは `0.9999399566476458` および `Ring R8` の `1407af32...` とビット単位で完全一致する | ネイティブ IBM `LinuxONE`（`z16`/`z17`）実機上で `h33_float_double_reconciliation_bench` を実行した際、他の `10` 種類の `ISA` から `>= 1 ULP` の乖離が生じること | エミュレータの `TCG` バグを特定済み；整数ダイジェスト `840d67d0...` はすでに `s390x` 上で一致確認済み；ネイティブ `LinuxONE` 実機での `Ring R8` レシート取得を予定 |
| **`NUM-F2`** · *`LUT6` 対 `f32` キャッシュ・クロスオーバーの移動* | CPU上で `LUT6` が `f32` `FPU` に勝つのは、低バッチ（`Batch = 1..4`）で `f32` 重みがローカルキャッシュから溢れる場合に限られる | `7B-70B` のコールド `DRAM` ストリーミング・モデル（`4-140 GB` >> `192 MB` `SLC`）の `Batch = 1` において、`f32` がレイテンシまたはジュールで `Block64` `LUT6` に勝つこと | `1.05 MB` 単一射影スケールでのクロスオーバーを検証済み（`Thor` の `1 MB` L2溢れ 対 `M3 Ultra` の `32 MB` L2ホット）；`70B` 全層での `INA238` クロスオーバー曲線は今後の課題 |
| **`NUM-F3`** · *シストリック $K_{\text{tile}} \le 512$ 非正規化数 / `BF16` 入力ガード* | $|w|, |x| \le 127$ かつ $K_{\text{tile}} \le 512$ のとき、`BF16 -> FP32` 内の `INT8` シストリック・タイルはすべての内部木順序にわたり厳密（丸め `0`）に保たれる | いずれかのベンダの Tensor Core または `TPU` `MXU` が中間 `FP32` 仮数を `24` ビット未満に切り詰めること（非公開の `TF32` 風 `19` ビット・アキュムレータ切り詰めなど） | `KulischExactFloat.lean` で `24` ビット `FP32` アキュムレータ厳密性を証明済み；ハードウェア実行時セルフテストが起動時に `16,777,216` 対 `16,777,217` の検査値を注入し短縮仮数モードを検出 |
| **`NUM-F4`** · *Kulisch `4,352` ビット・オーバーフロー包絡* | `ExactF64Superaccumulator`（`[u64; 68]`）は何百万個もの有限 `f64` 値や積を中間丸め `0` で累積する | 最大 `f64` 項（$\pm 1.798 \times 10^{308}$）の $> 2^{55}$ 回の和が $2^{2147}$ 上位の `57` 個の桁上がりガードビットをオーバーフローさせること | `[u64; 68]` は `4,352 - 4,291 = 61` 個の上位ガード/符号ビットを提供（桁上がりオーバーフローまでに最大 `10^308` の加算が `> 10^18` 回可能）；非有限の `NaN`/`Inf` 入力は明示的にフラグ付けされ拒否される |
| **`NUM-F5`** · *超越関数 `CORE-MATH` の統合* | `Ring R8` のビット単位 `ISA` 横断再現性は、有理/ドット積カーネル（`+`, `-`, `*`, `/`, `sqrt`, `Dot2`）から `Softmax`/`RoPE` の超越関数へと拡張される | プラットフォーム標準 `std` の `f32::exp` や `f32::sin` を直接呼び出すことで `glibc` 対 `libSystem` 間に `0.5-2.0 ULP` のドリフトが混入すること | `Ring R8` の有理/GEMM/`Dot2`/Kulischプリミティブはプラットフォーム `libm` 呼び出しが `0` 回；`exp`/`sincos` 向けの完全な `#![no_std]` `0.5 ULP` `CORE-MATH` 多項式移植を統合中 |
| **`NUM-F6`** · *`R7` 物理サンプラの棄却率オーバヘッド* | `R7` 提案・認証はデジタル検査 $C(z^*) = 1$ を介してノイズのある量子/フォトニック/熱力学ハードウェアを `H_res = 0` エンジンへと転換する | 物理デバイスのノイズにより受容確率 $\Pr[C(z^*) = 1] \to 0$ となった際、繰り返される提案が直接的なデジタル `R0`-`R4` 解法より多くのエネルギーを消費すること | `Cinder` マイクロジュール上限により有界化：`R7` オラクル提案が予算内で $C(z^*) = 1$ に失敗した場合、実行は決定的に厳密なデジタル `R3`/`R4` へとフォールバックする |

---

<div id="references" class="anchor-alias" aria-hidden="true"></div>

## 参考文献

<ol data-refs>
<li>Open Interface Engineering, "Where Anti-Float Dogma Fails: Reconciling waiOS and JouleDB with the IEEE-754 Float and Double Ecosystems," <code>hardware-invariance</code> Horizon <code>waiOS-H33</code> (<code>crates/waios-rings/src/ieee754_repro.rs</code>), 2026. <a href="/hardware-constellation/">/hardware-constellation/</a></li>
<li>IEEE Computer Society, <i>IEEE Standard for Floating-Point Arithmetic (IEEE Std 754-2019)</i>, New York, July 2019. doi:10.1109/IEEESTD.2019.8766229</li>
<li>A. Sibidanov, P. Zimmermann, and S. Glondu, "The CORE-MATH project," in <i>29th IEEE Symposium on Computer Arithmetic (ARITH)</i>, pp. 26-34, 2022. arXiv:2202.04177.</li>
<li>C. S. Wallace, "A suggestion for a fast multiplier," <i>IEEE Transactions on Electronic Computers</i> EC-13(1), pp. 14-17, 1964; L. Dadda, "Some schemes for parallel multipliers," <i>Alta Frequenza</i> 34, pp. 349-356, 1965.</li>
<li>B. D. Rouhani, R. Zhao, A. More, M. Hall, A. Khodamoradi, S. Deng, D. Choudhary, M. Cornea, E. Dellinger, K. Denolf, et al., "Microscaling data formats for deep learning," Open Compute Project (OCP) specification and <i>arXiv:2310.10537</i>, 2023.</li>
<li>Open Interface Engineering, "Closing the Specification-to-Binary Trust Gap: Zero-Axiom Rust-to-Lean Functional Extraction and Six-Kernel Proof Replay," <code>proofs/WaiosProofs/KulischExactFloat.lean</code>, 2026. <a href="/papers/rust-to-lean-six-kernel-extraction/">/papers/rust-to-lean-six-kernel-extraction/</a></li>
<li>T. Ogita, S. M. Rump, and S. Oishi, "Accurate sum and dot product," <i>SIAM Journal on Scientific Computing</i> 26(6), pp. 1955-1988, 2005. doi:10.1137/030601818</li>
<li>U. W. Kulisch, <i>Computer Arithmetic and Validity: Theory, Implementation, and Applications</i>, 2nd ed., De Gruyter, Berlin, 2013; U. Kulisch and V. Snyder, "The exact dot product as basic tool for long interval arithmetic," <i>Computing</i> 91(3), pp. 307-313, 2011.</li>
<li>B. Hayes, "Third base," <i>American Scientist</i> 89(6), pp. 490-494, 2001.</li>
<li>M. S. Viazovska, "The sphere packing problem in dimension 8," <i>Annals of Mathematics</i> 185(3), pp. 991-1015, 2017; H. Cohn, A. Kumar, S. D. Miller, D. Radchenko, and M. Viazovska, "The sphere packing problem in dimension 24," <i>Annals of Mathematics</i> 185(3), pp. 1017-1033, 2017.</li>
<li>A. Tseng, J. Chee, Q. Sun, V. Kuleshov, and C. De Sa, "QuIP#: Even better LLM quantization with Hadamard incoherence and lattice codebooks," in <i>Proceedings of the 41st International Conference on Machine Learning (ICML)</i>, 2024. arXiv:2402.04396.</li>
</ol>
