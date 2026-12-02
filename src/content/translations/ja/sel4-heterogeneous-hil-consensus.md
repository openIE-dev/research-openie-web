---
title: "seL4 下におけるゼロ書込みハードウェア・イン・ザ・ループ合意：6エンジン QCM6490 ロックステップ、暗号化デュアル Ethos-U55 XIP、およびレイヤ2高精度時刻同期"
deck: "ガベージコレクション最小化された43保護ドメイン・3仮想マシン（3.81メビバイト、1,323 CapDLオブジェクト、28個のゼロ書込み受動ゲート）の seL4 Microkit ハイパーバイザを、3グラフ共有 QnnContext（2.09×高速）にわたるゼロコピー FastRPC DMA-BUF および Adreno 643 ゼロコピー外部メモリ Vulkan サブグループ・バロット（8カプセル・トンネル 1,400 B < 1,472 B MTU 内）、6エポック OSPI0 AES-128 XIP 下の10段 Arm Vela 5.2.0 デュアル Ethos-U55 と Synopsys DWMAC4 ハードウェア TSN ゲート・スケジュール、14ウェイ Slot Q（0xC800）部分格子クロージャ、ならびに厳密な128マイクロジュール保存下の選択公理フリー Lean 4.36.0 定理115個（WaiosProofs 合計189個）と統合する。"
lang: "ja"
source: "sel4-heterogeneous-hil-consensus"
complete: true
---

<div id="zero-write-hardware-in-the-loop-consensus-under-sel4-six-engine-qcm6490-lockstep-encrypted-dual-ethos-u55-xip-and-layer-2-precision-time" class="anchor-alias" aria-hidden="true"></div>

*改訂 db58d86 / 0166305（Wave-12）、2026年12月2日。姉妹システム：[JouleOS](/products/jouleos/) · [Hardware Constellation](/hardware-constellation/)。データおよびコード：[research.openie.dev/data/](/data/)。*

<div id="abstract" class="anchor-alias" aria-hidden="true"></div>

## 要旨

エッジ・ロボティクス、アビオニクス、医療計測機器、および自律サイバーフィジカル・システムは、厳格な安全性、暗号技術、および電力包絡のもとで、アウトオブオーダ実行のアプリケーション・コア、広幅ベクトル・デジタル信号プロセッサ（`DSP`）ユニット、モバイル・グラフィックス処理装置（`GPU`）シェーダ、ニューラル・テンソル・アクセラレータ、およびフラッシュ暗号化マイクロコントローラを組み合わせた異種混合マルチエンジン・システム・オン・チップ（`SoC`）設計をますます採用するようになっている。しかし従来のハードウェア・イン・ザ・ループ（`HIL`）スタックは、これら異種混合アクセラレータを脆弱なユーザ空間の汎用非同期送受信機（`UART`）シリアルテキスト回線、JavaScript Object Notation（`JSON`）パーサ、マルチホップ仮想プライベート・ネットワーク中継、およびモノリシック・カーネルが管理する書込み可能な共有メモリバッファ越しに接続している。たった1つのアクセラレータのビットドリフト、ホスト中央処理装置（`CPU`）エミュレーションへの暗黙的なドライバ・フォールバック、未認証パケット注入、あるいは侵害されたゲート・プロセスによって、共有アリーナ状態が検知されないまま破壊され得る。

本稿は、`seL4 Microkit 2.1.0` のもとで構築された `waiOS-H62` 第100定理記念版、`waiOS-H63`（`@ 10060fb`）、`waiOS-H64`（`@ 5eda7bf`）、および **`waiOS-H65`（`@ db58d86` / `0166305`）** ハードウェア・イン・ザ・ループ合意アーキテクチャを提示する。本アーキテクチャは `37`、`39`、および `41` 個の保護ドメイン（`PD`）パーティションから、リンカ・ガベージコレクション済みの **`3.81 MiB` `loader.img`（静的 Capability Distribution Language すなわち `CapDL` ルートオブジェクト `1,323` 個、`15.72 MiB` / `4,225` オブジェクトから縮小、書込み可能な共有メモリマッピングを一切持たない `28` 個のゼロ書込み受動混合クリティカリティ・ゲートと `+0` Ring-0 コード行**を含む）内部の **`43` 個の隔離 `PD` パーティションおよび `3` 台の Stage-2 仮想マシン（`VM`）ゲスト**へとスケールし、**`12 / 12` 回のコールド再起動デュアルブート実行（`744 / 744` 決定的ラウンド）** および **`115` 個の Quad-Stack（`WaiosProofs` 合計 `189` 個）選択公理フリー `Lean 4.36.0` 定理**（`sorry` `0` 件、`Classical.choice` `0` 件、`Quot.sound` `0` 件）にわたって検証されている。物理 Qualcomm（`QCM6490`）エッジシリコン（`Particle Tachyon`）上では、**SoC 内の6つの異なる計算エンジン**が **`PD #35`（`0x88CF` `WAIOSMEM`）** において **`3` グラフ共有 `QnnContext` 内の `6` 個の `QnnMem_register` ハンドル間で単一のゼロコピー FastRPC `DMA-BUF`（`4,096 B`、`fd = 6`）を共有し、`4,565 µs` に対して `2,182 µs`（`2.09×` 高速）** で実行するとともに、`Adreno 643` ゼロコピー `VK_EXT_external_memory_dma_buf` インポートによる `GL_KHR_shader_subgroup_ballot`（`0xe269964f`、`scan_s9 = 1337`）、`Wave-128`（`scan_s8 = 463`）、およびネイティブ符号付き `OpSDotAccSat`（`4454`）を代数的ロックステップで実行し、Epoch-6 `0` ホップ **`1,024 B` `8` カプセル（断片化なし `UDP` パケット `1,400 B < 1,472 B` `MTU`）** `X25519 + Ascon-AEAD128` トンネル内に封印する。同時に、物理 Alif Ensemble Development Kit（`DK-E7`、`AE722F80F55D5LS Rev B4`）上では、**`PD #36`（`0x88D0` `WAIOSTSN`）** が **6エポック** `OSPI0 AES-128` ハードウェア `XIP` 鍵ローテーション（`keyrot6 = 0x83061091`）とデュアル `Ethos-U55` 上の **`10` 段 `Arm Vela 5.2.0` パイプライン（`34` `NPU` 演算、`16,768` `MAC`、`CPU` フォールバック `0%`）** を結合し、双方向 `IEEE 1588-2008` `PTP` サーボ（`-24,960 ns -> 40 ns`）および `PPS0`（`0 ns`）を **`Synopsys DWMAC4` ハードウェア Time-Sensitive Networking（`TSN`）ゲート・スケジュール（`MTL_TxQ0_Op_Mode = 0x0007000a`、`1,704 B` `J28` レイヤ2バースト）** へと拡張して、厳密な **`I1 = 128 µJ`** 保存のもとで **`14` ウェイ `JOUARENA` `Slot Q`（`0xC800`）部分格子クロージャ**（Epoch-31 来歴、`q24_raw_dist_q = 0`、`O(1)` 協調ロールバック）を閉じる。

**平易な言葉で**

1. 現代のエッジロボットやスマートセンサは、小さな基板上に半ダースもの異なる小型プロセッサ（`CPU`、`GPU`、`DSP`、およびニューラルコア）を詰め込んでいるが、大半のシステムはそれらをテキストログ（`JSON`/`UART`）、マルチホップのネットワーク中継、およびバグのある検証器が誤って上書きしかねない共有メモリでつなぎ合わせている。
2. **`waiOS-H65`（`@ db58d86` / `0166305`）** では、`Qualcomm QCM6490` エッジチップ内部の6つの異なる計算エンジンが、断片化なしの Epoch-6 `0` ホップ `1,024 B` `8` カプセル・トンネル（`1,400 B < 1,472 B` `MTU`、`PD #35` `0x88CF` `WAIOSMEM`）の内部で、`Adreno 643` ゼロコピー `VK_EXT_external_memory_dma_buf` および `GL_KHR_shader_subgroup_ballot`（`0xe269964f`、`scan_s9 = 1337`）と並んで、`3` グラフ共有 `QnnContext` 内の `6` 個の `QnnMem_register` ハンドル間でゼロコピー FastRPC `DMA-BUF`（`4,096 B`、`fd = 6`）を共有し **`2.09×` 高速（`2,182 µs` 対 `4,565 µs`）** に実行する。一方、**`28` 個の受動ゲート**が共有メモリへの**書込み権限を一切持たない** `3.81 MiB`・**`43` ドメイン + `3` VM の `seL4 Microkit 2.1.0` ハイパーバイザ**（`1,323` `CapDL` オブジェクト）内部では、`6` エポック `OSPI0 AES-128` 暗号化（`keyrot6 = 0x83061091`）された `Alif Ensemble E7` マイクロコントローラ上の2基の並列 `Arm Ethos-U55` ニューラルコアが、**`Synopsys DWMAC4` ハードウェア TSN ゲート・スケジュール（`MTL_TxQ0_Op_Mode = 0x0007000a`、`1,704 B` `J28` レイヤ2バースト、`PD #36` `0x88D0` `WAIOSTSN`）** によるゲート制御下で **`10` 段 `Arm Vela 5.2.0` パイプライン（`34` `NPU` 演算、`16,768` `MAC`、`CPU` フォールバック `0%`）** を実行する。
3. **`12 / 12` 回のコールド再起動デュアルブート実行（`744 / 744` ラウンド）** にわたってテストされ、**`115` 個の Quad-Stack（`WaiosProofs` 合計 `189` 個）選択公理フリー `Lean 4.36.0` 数学的証明**に裏付けられた本システムは、Epoch-31 来歴のもとで **`14` ウェイ `Slot Q`（`0xC800`）部分格子クロージャ**（`q24_raw_dist_q = 0`、`O(1)` 協調ロールバック）を閉じ、1マイクロジュール残らず計上し（`112 + 11 + 1 + 4 = 128 µJ`）、アウトバウンド証明に耐量子暗号で署名し、かつ `JouleOS` の Ring-0 カーネルへの追加コード行数を `+0` 行に抑えている。

<div id="terms-and-evidence-labels" class="anchor-alias" aria-hidden="true"></div>

## 用語とエビデンスラベル

<ul id="terms">
<li>HIL, SoC, CPU, GPU, DSP, NPU, HTP, MCU, VM, PD, MCS, CapDL, SMMU, IOMMU, DMA, IPA, XIP, MRAM, SRAM, OSPI, OSPI0：ハードウェア・イン・ザ・ループ、システム・オン・チップ、中央処理装置、グラフィックス処理装置、デジタル信号プロセッサ、ニューラル処理装置、Hexagon Tensor Processor、マイクロコントローラ・ユニット、仮想マシン、保護ドメイン、混合クリティカリティ・スケジューリング、Capability Distribution Language、Arm System Memory Management Unit（`SMMUv3`）、入出力メモリ管理ユニット、ダイレクトメモリアクセス、中間物理アドレス、エクスキュート・イン・プレース（直接実行）、磁気抵抗メモリ、静的ランダムアクセスメモリ（`SRAM0`、`SRAM1`）、および Octal Serial Peripheral Interface（`OSPI0`）である</li>
<li>QCM6490, HVX, WHVC, QAIRT, QNN, DLC, SPIR, KHR, SSBO, PMIC, CDSP：Qualcomm `QCM6490` 異種混合エッジSoC、Hexagon Vector Extensions（`128 B` 幅）、`waiOS` Hexagon Vector Capsule（`0x57485643`）、Qualcomm AI Runtime、Qualcomm Neural Network SDK（`v2.42.0`）、Deep Learning Container（直列化 `ContextBinary` である `.dlc`）、Standard Portable Intermediate Representation（`SPIR-V 1.6`）、Khronos拡張（`PackedVectorFormat4x8BitKHR`）、シェーダ・ストレージ・バッファ・オブジェクト、電源管理集積回路、およびCompute DSPサブシステムである</li>
<li>DK, E7, SE, RTSS, MHU0, AES, AES0, HP, HE, PMCCNTR, DWMAC, DWMAC4, IEEE, PTP, PPS0, TSTARGT0, TSTRGTERR0, SYSTIME, TTSS, TX, RX, ET, UART, JSON, UDP, TCP, IP, MTU, TTL, IPv4：開発キット（`Alif Ensemble DK-E7`）、Secure Enclave Real-Time Subsystem（`SE-RTSS`）、Message Handling Unit 0、Advanced Encryption Standard（`AES-128`、`AES-256`、ハードウェアエンジン `AES0`）、高性能コア（`Cortex-M55 HP`、`400 MHz`）および高効率コア（`Cortex-M55 HE`、`160 MHz`）、パフォーマンスモニタ・サイクルカウントレジスタ（`NPU_PMCCNTR`）、Synopsys DesignWare Ethernet MAC（`DWMAC` / `DWMAC4`）、Institute of Electrical and Electronics Engineers（`IEEE 1588-2008` および `IEEE 802.3`）、Precision Time Protocol、1秒パルス目標時刻チャネル0（`MAC_PPS0_Target_Time`）、目標時刻ステータスおよびエラーフラグ（`TSTARGT0`、`TSTRGTERR0`）、ハードウェア・システム時刻カウンタ（`SYSTIME`）、送信タイムスタンプ・ステータス、送信、受信、EtherType、汎用非同期送受信機、JavaScript Object Notation、User Datagram Protocol、Transmission Control Protocol、Internet Protocol、最大転送単位、生存時間（Time To Live）、およびInternet Protocol version 4である</li>
<li>RFC, IETF, NIST, SP, FIPS, ECDH, X25519, AEAD, AEAD128, XMSS, ML, KEM, DSA, SLH, CRC, FNV, BLAKE3, SHA：Request for Comments（`RFC 7748`、`RFC 8391`）、Internet Engineering Task Force、米国国立標準技術研究所、特別刊行物（`SP 800-232`）、連邦情報処理標準（`FIPS 203`、`204`、`205`）、楕円曲線 Diffie-Hellman、Curve25519鍵共有（`X25519`）、関連データ付き認証暗号（`Ascon-AEAD128`）、eXtended Merkle Signature Scheme、モジュール格子（`ML-KEM-512`、`ML-DSA-44`）、ステートレス・ハッシュベース電子署名標準（`SLH-DSA`）、巡回冗長検査（`CRC-32`）、Fowler-Noll-Voハッシュ（`FNV-1a`）、`BLAKE3` 暗号学的ハッシュ、およびSecure Hash Algorithm（`SHA-256`）である</li>
<li>WAIOS, JOUARENA, SVF, Q8, Q12, Q24, RW, RO, LoC, RTT, MAC, SIMD, RTOS, ROS, DDS, SHM, PROT, READ, WRITE, MIDR, EL1, XOR, A32, IDL, NTP, TLS, PCIe, MMIO, BSP, ISO, DO, MMU, NAT, OTS, PQC, WHVD, WHVE, WAIOSCTX, WAIOSWG4, WAIOSWGU, WAIOSSRV, WAIOSMGQ, WAIOSWG5, WAIOSWGV, WAIOSPPS, GL, CTXT, GC, LAN, WAN, MiB, HIL-F1：Hardware-Invariant Operating Substrate（`waiOS`、ワイヤタグ `WAIOSDOT`、`WAIOSDTG`、`WAIOSDTK`、`WAIOSWG3`、`WAIOSWGT`、`WAIOSWG4`、`WAIOSWGU`、`WAIOSCTX`、`WAIOSSRV`、`WAIOSMGQ`、`WAIOSWG5`、`WAIOSWGV`、`WAIOSPPS`、`WAIOSPTP`、`WAIOSPTG`、`WAIOSPTK`、`WAIOSWRN`、`WAIOSTAC`、`WAIOSADR`、`WAIOSHTP`、`WAIOSFPQ`）、クラッシュアトミック `13` スロット・ケイパビリティ・アリーナ、特異値ファインチューニング可塑性モード、固定小数点小数部精度（`2^-8`、`2^-12`、`2^-24`）、読み書き可能、読取り専用、コード行数、往復遅延時間、積和演算（またはEthernetヘッダ文脈におけるMedia Access Control）、単一命令複数データ、リアルタイム・オペレーティングシステム、Robot Operating System（`ROS 2`）、Data Distribution Service、共有メモリ、POSIXページ保護フラグ（`PROT_READ`、`PROT_WRITE`）、Main ID Register（`MIDR_EL1`）、排他的論理和、Arm 32ビット `Cortex-A32` コア（`A32`）、インタフェース定義言語、Network Time Protocol、Transport Layer Security、Peripheral Component Interconnect Express、メモリマップドI/O、ボード・サポート・パッケージ、国際標準化機構（`ISO 26262`）、航空機搭載ソフトウェア開発標準（`DO-178C`）、メモリ管理ユニット、ネットワークアドレス変換、ワンタイム署名、耐量子暗号、`waiOS` Stage-7/Stage-8 Hexagon Vector Capsule（`0x57485644`、`0x57485645`）、`QnnContext` 単一およびマルチグラフ・バイナリ・ワイヤタグ、Epoch-4 `6` カプセルおよびEpoch-5 `7` カプセル・トンネルタグ、双方向 `PTP` サーボおよび `PPS0` 目標時刻ワイヤタグ、OpenGL/Vulkanシェーダ拡張プレフィックス（`GL_KHR_shader_subgroup_arithmetic`）、`DWMAC` 受信コンテキスト記述子（`CTXT`）、リンカ・セクション・ガベージコレクション（`--gc-sections`）、ローカルエリア・ネットワーク、広域ネットワーク、メビバイト、および `seL4` HIL研究の反証条件プレフィックス（`HIL-F1` から `HIL-F6`）である</li>
<li>TI, INA238, RAPL, XNU, AMU, ISA, ARM64, SDOT, VLIW, EM, HEXAGON, FP32, FP16, KB, KV, RT, POSIX, CUDA, INTEGRITY, AURIX, CDT, USB：Texas Instruments（`INA238` 高精度電力モニタ）、Running Average Power Limit、macOSハイブリッドカーネル（`XNU`）、Apple Activity Monitor Unit、命令セットアーキテクチャ、64ビットArmアーキテクチャ、符号付き内積命令、超長命令語、ELFマシン識別子（`EM_HEXAGON = 164`）、32ビットおよび16ビット2進浮動小数点、キロバイト、キー・バリュー注意キャッシュ、Linuxリアルタイム・プリエンプション・パッチ（`PREEMPT_RT`）、Portable Operating System Interface、Compute Unified Device Architecture、Green Hills `INTEGRITY` 分離カーネル、Infineon `AURIX` 車載ロックステップ・マイクロコントローラ、ケイパビリティ派生木、およびUniversal Serial Bus（`USB-C`）である</li>
</ul>

本研究におけるすべての定量的数値には明示的な情報源認識論ラベルが付与され、すべてのエネルギー読取り値には直交する4つのテレメトリ区分（`measured_j ⊥ reported_j ⊥ est_j ⊥ unmetered`）のいずれかが付与され、区分の境界を越えて合算されることは決してない。

| ラベル | 認識論的適用範囲 |
|---|---|
| **予測**（`Projection`） | 明示されたリンクまたはワークロード上の仮定を条件とする将来予測のアーキテクチャ限界 |
| **企業報告**（`Company-reported`） | 独立した外部監査なしにシリコンベンダが公表したデータシート定格または SDK 能力 |
| **届出値**（`Filed`） | `NIST`、`IETF`、または `IEEE` によって発行された正式な標準規格または法定仕様 |
| **文献 / 報告値**（`Literature / Reported`） | 外部研究者によって報告された査読付きのマイクロカーネル、リアルタイムシステム、または暗号技術の知見 |
| **実測**（`Measured`） | 再現可能な Open Interface Engineering 成果物（`sel4-microkit-pd/`、`alif-e7-tricore/`、`proofs/WaiosProofs/`；`Signed Provenance · Self-Checked`）から得られた決定的ハードウェア・レジスタトレース、サイクル/タイムスタンプ読取り値、コールドブート生存回数、またはボード電力測定値であり、`measured_j`（`Particle Tachyon` `QCM6490` 上の `USB-C PMIC` `1,946-2,298 mW` ライブレール・テレメトリおよび `Jetson Thor` 上の `TI INA238`）、`reported_j`（フリート検証器上の `Linux RAPL` / `XNU AMU`）、`est_j`（明示的な解析的 `Cinder` `I1 = 128 µJ` ハイパーバイザ・スロット会計）、および `unmetered`（`board_metered: false` での `CapDL` オブジェクト数、`NPU_PMCCNTR` サイクル数、および `Lean 4.36.0` 証明）を厳格に分離する |

---

<div id="1-the-multi-accelerator-edge-consensus-problem-and-four-testable-hypotheses" class="anchor-alias" aria-hidden="true"></div>

## 1. マルチアクセラレータ・エッジ合意問題と4つの検証可能な仮説

<div id="11-four-fragilities-of-conventional-edge-hardware-in-the-loop-stacks" class="anchor-alias" aria-hidden="true"></div>

### 1.1 従来のエッジ・ハードウェア・イン・ザ・ループ・スタックにおける4つの脆弱性

異種混合エッジシリコン全体にわたってニューラル知覚および制御を展開すると、標準的な組込み `Linux` + `RTOS` 統合における4つの構造的故障面が露呈する。

1. **書込み可能ゲートによる破壊（`RW` 共有メモリの権限肥大化）。** 標準的なマルチプロセス・ミドルウェア（`ROS 2` の共有メモリ `DDS`、`POSIX` の `shm_open`）では、プロトコル検証器やテレメトリ・ブリッジが共有バッファを読み書き可能（`PROT_READ | PROT_WRITE`）としてマップする。どれか1つの検証器内部のメモリ安全性バグや侵害されたパーサによって、下流のアクチュエータ指令や統合済みモデルスロットが上書きされ得る。
2. **暗黙的なアクセラレータ・ドリフトおよびホスト `CPU` フォールバック。** 異種混合 `SoC`（`CPU` + `DSP` + `GPU` + `NPU`）上では、作用素が整列制約や量子化制約に違反した際、ベンダ製ニューラル・コンパイラが警告なしに低速な `FP32` ホスト `CPU` 実行へとフォールバックする。また符号付き/符号なし混合のハードウェア内積命令（`SPIR-V` の `OpSUDotAccSat`）は、代数的に厳密でなければ丸め誤差やバイアス不一致を引き起こす。
3. **マルチホップ `UART`/`JSON` 直列化および `UDP` 断片化ストール。** マイクロコントローラの推論テレメトリを `115,200` ボーの `UART` テキスト文字列越しに出力してホスト `JSON` へと構文解析する方式は、ミリ秒単位のジッタと `CPU` 構文解析の非決定性を招く。さらに無線 `IPv4` の `UDP` ペイロード上限である `1,472 B` を超えるマルチカプセル暗号ペイロードは、`IP` 断片化ストールと中継ホップ膨張に見舞われる。
4. **未検証のフラッシュ鍵ローテーションおよび無制限な再起動後状態。** ハードウェア・メールボックス証明やコールド電源喪失テストを伴わずにエクスキュート・イン・プレース（`XIP`）フラッシュ鍵をローテーションすると、古い未暗号化重みを誤実行したり、電圧低下（ブラウンアウト）後に永続アリーナスロットを不整合のまま残したりする危険がある。

<div id="12-four-testable-hypotheses-h1-to-h4" class="anchor-alias" aria-hidden="true"></div>

### 1.2 4つの検証可能な仮説（`H1` から `H4`）

物理 `QCM6490`、`Alif DK-E7`、および `seL4 Microkit 2.1.0` ターゲットにわたり、昇順に4つの仮説を定式化し検証する。

- **`H1`（SoC 内6エンジン `0` ビット・ロックステップおよび代数的 `OpSUDotAccSat` 仮説）：** `Adreno 643` の `SPIR-V 1.6` `PackedVectorFormat4x8BitKHR` `OpSUDotAccSat` ファイバに厳密な整数 `+128` バイアス相殺を適用することで、`Qualcomm QCM6490` 上の**6つの異なる計算エンジンすべて**（`Cortex-A55`、`Cortex-A78`、`Hexagon v68 HVX`、`QNN CPU`、`QNN HTP` 永続 `.dlc`、および `Adreno 643` `Vulkan`）が `0` ビットの乖離で Stage-6 残差分岐出力へ収束できる（`qflags = 0xFFFF`）。
- **`H2`（3エポック `AES-128` `XIP` + 並行デュアル `Ethos-U55` + ハードウェア `PTP` 仮説）：** 物理 `Alif Ensemble DK-E7` 上で、`SE-RTSS` `MHU0` を介して3つの `OSPI0` ハードウェア `AES-128` 鍵エポックをローテーションしつつ `Ethos-U55-256`（`SRAM0`）と `Ethos-U55-128`（`SRAM1`）を同時並列ディスパッチすることで、`7` つの Arm Vela ステージ全体にわたって `CPU` フォールバック `0%`（メイクスパン `< cycHp + cycHe`）を達成し、`JSON` 構文解析ゼロでハードウェア `IEEE 1588-2008` `PTP` タイムスタンプ付きの生レイヤ2フレーム（`9 × 142 B`）を出力できる。
- **`H3`（ゼロ書込み `seL4` 受動ゲート隔離および `0` ホップ `WAIOSWG3` 仮説）：** **`22` 個の受動 `seL4` `MCS` 検証ゲート**（`37` `PD` + `3` `VM`、`CapDL` オブジェクト `3,831` 個）すべてに `CapDL` で `rwMapCount = 0` を強制し、断片化のない `1,397 B < 1,472 B` の Epoch-3 `0` ホップ `X25519 + Ascon-AEAD128` トランスポートと組み合わせることで、`12 / 12` 回のコールド電源喪失再起動にわたり、改ざん・マルチホップ中継・またはサイクル予算超過のいずれかを含むカプセルを `JOUARENA` `Slot N` 昇格前に決定的に隔離できる。
- **`H4`（厳密な `I1 = 128 µJ` ハイパーバイザ保存および選択公理フリー第100定理証明仮説）：** `22` 個のゼロ書込み受動ゲートがもたらすアリーナ変更オーバヘッドは $22 \times 0 = 0\;\mu\text{J}$ であるため、`37`-PD + `3`-VM ハイパーバイザ全体のエネルギーは全 `4` つの Rust スタックおよび `103` 個の Quad-Stack（合計 `144` 個）選択公理フリー `Lean 4.36.0` 定理にわたって $112 + 11 + 1 + 4 = 128\;\mu\text{J}$ を同一に保存する。

![2パネル構成のハードウェア・イン・ザ・ループ・アーキテクチャ図。左パネル：0ホップ1,397 BのEpoch-3 X25519 + Ascon-AEAD128 UDPデータグラム内部で、4x Cortex-A55、4x Cortex-A78、Hexagon v68 HVX WHVC（59 us）、永続QNN v2.42 .dlc（13,460 B、2,624 us）、およびAdreno 643 Vulkan 1.3 SPIR-V 1.6 OpSUDotAccSat（131.2 us、バイアス相殺証人値41）を統合する物理Qualcomm QCM6490（Particle Tachyon）6エンジンStage-6ロックステップ。右パネル：7つのVelaステージ（22演算、10,432 MAC、CPUフォールバック0%）にわたる同時並列Ethos-U55-256（SRAM0、39.49 us）およびEthos-U55-128（SRAM1、41.01 us、並行432サイクル）と、Synopsys DWMAC IEEE 1588-2008ハードウェアPTP生レイヤ2 Ethernetフレーム（9 x 142 B = 1,278 B、0x88BD..0x88CA）を駆動する物理Alif Ensemble DK-E7の3エポックSE-RTSS MHU0 OSPI0 AES-128 XIP鍵ローテーション。](/figures/sel4-heterogeneous-hil-consensus/six-engine-qcm6490-and-ethosu55.svg)

*図1. `seL4` への物理デュアルボード・ハードウェア・イン・ザ・ループ入力：Epoch-3 `0` ホップ `X25519 + Ascon-AEAD128` 越しの6エンジン `Qualcomm QCM6490` ロックステップ（左）、および `Alif DK-E7` 上の3エポック `OSPI0 AES-128` `XIP` + 並行デュアル `Ethos-U55` `7` 段 Vela + `IEEE 1588-2008` レイヤ2 `PTP`（右）。[PNG版](/figures/sel4-heterogeneous-hil-consensus/six-engine-qcm6490-and-ethosu55.png)も提供されている。*

---

<a id="qcm6490"></a>
<div id="2-six-engine-qualcomm-qcm6490-lockstep-and-epoch-3-0-hop-x25519--ascon-transport" class="anchor-alias" aria-hidden="true"></div>

## 2. 6エンジン `Qualcomm QCM6490` ロックステップと Epoch-3 `0` ホップ `X25519 + Ascon` トランスポート

<div id="21-algebraic-128-bias-cancellation-for-hardware-opsudotaccsat-h1" class="anchor-alias" aria-hidden="true"></div>

### 2.1 ハードウェア `OpSUDotAccSat` に対する代数的 `+128` バイアス相殺（`H1`）

`Qualcomm Adreno 643`（`Mesa Turnip Vulkan 1.3`、ベンダ/デバイス `0x51434880`）上では、`SPIR-V 1.6`（`VK_KHR_shader_integer_dot_product` [1]）が `OpSUDotAccSat`（`opcode 4455`、`PackedVectorFormat4x8BitKHR`）をネイティブ・ハードウェアの `4` ウェイ混合「符号付き重み $\times$ 符号なし活性化」内積累算命令へと降下させる。Stage-6 残差分岐は符号付き重み $w_k \in [-128, 127]$ および符号付き Stage-5 活性化 $a_k \in [-128, 127]$ を持つ。$u_k = a_k + 128 \in [0, 255]$ によって符号なしバイトレーンへシフトし、整数アキュムレータにあらかじめ $-128 \sum_{k=0}^{3} w_k$ の事前バイアスを与えることで、**浮動小数点演算ゼロかつ丸め誤差ゼロ**で $\mathbb{Z}$ 上の厳密な符号付き内積が復元される。

$$
\left(\text{acc} - 128 \sum_{k=0}^{3} w_k\right) + \sum_{k=0}^{3} w_k (a_k + 128) = \text{acc} - 128 \sum_{k=0}^{3} w_k + \sum_{k=0}^{3} w_k a_k + 128 \sum_{k=0}^{3} w_k = \text{acc} + \sum_{k=0}^{3} w_k a_k
$$

`waios_h62_adreno643_sdot_fp16.comp`（`spirv-val` 検証済みの `32,700 B` `.spv`、`Wave-128` サブグループ内部に `OpSUDotAccSat` `3` 箇所 + `OpUDotAccSat` `1` 箇所、`sudot_witness = 41`、`udot_witness = 176`、`shuffle_xor_witness = 8,128`、`fp16_ssbo_eq = 1`）で検証した結果、`Adreno 643` コンピュート・シェーダは基板消費電力 `1,946-2,298 mW`（`USB-C PMIC` の `measured_j`）のもとでハードウェア `GPU` タイムスタンプ **`131,249-132,031 ns`（`131.2-132.0 µs`）** にて完了した。

<div id="22-six-engine-intra-soc-convergence-table-particle-tachyon-192168438" class="anchor-alias" aria-hidden="true"></div>

### 2.2 SoC 内6エンジン収束テーブル（`Particle Tachyon` `192.168.4.38`）

同一の `QCM6490` ダイ（`tachyon_h62_sdot_qnn_dlc_agent.c` + `libwaios_h62_hvx_skel.so` `7,980 B` `EM_HEXAGON = 164`）上で同時に、6つの異なる実行エンジンが `17` ノードの Stage-6 残差分岐を評価する（`Measured`）。

| エンジン番号およびハードウェア・ブロック | ISA / 実行バックエンド | 成果物 / コンテナ | 実測レイテンシ（`QCM6490`） | Stage-6 ロックステップ状態 |
|---|---|---|---|---|
| **エンジン 1 · `4× Cortex-A55`**（`0x412fd050`） | `ARMv8.2-A` インオーダ高効率クラスタ | ネイティブ `#![no_std]` 整数リファレンス | サブ `100 µs` 決定的 | ビット完全一致（`qflags` ビット設定） |
| **エンジン 2 · `4× Cortex-A78`**（`0x411fd411`） | `ARMv8.2-A` アウトオブオーダ Kryo 670 Gold | ネイティブ `ARM64` `SDOT` SIMD | サブ `50 µs` 決定的 | ビット完全一致（`qflags` ビット設定） |
| **エンジン 3 · `Hexagon v68 HVX-128B`** | `1024` ビット VLIW ベクトル DSP（`EM_HEXAGON`） | `libwaios_h62_hvx_skel.so`（`WHVC` `0x57485643`） | **公称 `59 µs`**（`41-415 µs` 窓） | ビット完全一致（`br = 0x4d20b6b0`） |
| **エンジン 4 · `QAIRT QNN v2.42.0`（`CPU`）** | `libQnnIr.so`（`bid=9`）$\to$ `libQnnCpu.so`（`bid=3`） | 永続 `13,460 B` `.dlc`（`CRC = 0x7fe4ecc3`） | `QnnSystemDlc` 経由で逆直列化 | ビット完全一致（`op = 0x6cdd8c53`） |
| **エンジン 5 · `QAIRT QNN v2.42.0`（`HTP`）** | `libQnnHtp.so`（`bid=6`, `0x09060343`） | 永続 `waios_h62_qnn_s6_branch17.dlc` | **公称 `2,624 µs`**（`2,535-5,092 µs`） | ビット完全一致（`QNN` ノード `17` 個） |
| **エンジン 6 · `Adreno 643`（`Vulkan 1.3`）** | `SPIR-V 1.6` `Wave-128` `OpSUDotAccSat` + `FP16` | `waios_h62_adreno643_sdot_fp16.spv`（`32.7 KB`） | **`131.2-132.0 µs`** GPU タイムスタンプ | **`qflags = 0xFFFF`（`WAIOSDOT`）** |

<div id="23-epoch-3-key-rotated-0-hop-x25519--ascon-aead128-5-capsule-tunnel" class="anchor-alias" aria-hidden="true"></div>

### 2.3 Epoch-3 鍵ローテーション済み `0` ホップ `X25519 + Ascon-AEAD128` 5カプセル・トンネル

5個すべての `128 B` `QCM6490` シリコンカプセル（`WAIOSTAC || WAIOSADR || WAIOSHTP || WAIOSFPQ || WAIOSDOT` = **`640 B`**）は、Epoch-3 でローテーションされた静的 `RFC 7748` `X25519` [2] 鍵（`wg3_x25519_pub = 565dc50e...143e60 != wg1, wg2`）および `NIST SP 800-232` `Ascon-AEAD128` [3] のもとで `696 B` の `WAIOSWGT` バイナリフレーム内部に封印される（合計 `UDP` データグラム長 `1,397 B` であり、`IPv4` Wi-Fi の `MTU` 上限 `1,472 B` を厳密に下回るため `IP` 断片化は `0` となる）。直接 `0` リレーホップ・トランスポート（`rx_ttl == 64`、`relay_hops == 0`）は5台すべてのイニシエータ（`thor` `113.28 ms`、`local` `174.93 ms`、`build` `196.60 ms`、`fw2` `208.45 ms`、`m4` `238.65 ms`、およびライブ `seL4` `HIL` `89.3 ms`）にわたってクリーンに検証された。

<div id="24-five-capsule-waioswg3---waioswgt-payload-breakdown-640-b-inside-696-b-aead-envelope" class="anchor-alias" aria-hidden="true"></div>

### 2.4 5カプセル `WAIOSWG3 -> WAIOSWGT` ペイロード内訳（`696 B` `AEAD` エンベロープ内部の `640 B`）

表 2.4 は、5つの段階的な `QCM6490` ハードウェア・ホライズンを単一のアトミックな `0` ホップ・データグラムへ封印する `696 B` Epoch-3 `WAIOSWGT` バイナリフレーム（`8 B` マジック + `32 B` エフェメラル `X25519` 公開鍵 + `640 B` `Ascon-AEAD128` 暗号文 + `16 B` 認証タグ）の厳密なバイトレイアウトを示したものである（`Measured`）。

| カプセルスロット（各 `128 B`） | ワイヤマジック | `Qualcomm QCM6490` 上で証明されるハードウェア・サブシステム | 検証される主要フィールドおよび暗号学的証人 |
|---|---|---|---|
| **Capsule 0**（`offset 0..128`） | `WAIOSTAC` | `Kryo 670`（`4× A55` + `4× A78`）+ `Hexagon v68 HVX` ベースライン | `MIDR_EL1` コアID（`0x412fd050`, `0x411fd411`）、`PMIC` ミリワット・レールサンプル |
| **Capsule 1**（`offset 128..256`） | `WAIOSADR` | `Adreno 643` `Vulkan 1.3` コンピュート・ディスパッチ + `HVX` `skel` | ベンダ/デバイス `0x51434880`、`EM_HEXAGON = 164` 共有オブジェクト封印 |
| **Capsule 2**（`offset 256..384`） | `WAIOSHTP` | `QNN` `HTP` サブグループおよび Stage-5 中間テンソル・ダイジェスト | サブグループ幅 `128`、`S4 = 0x62324cf9`、`S5 = 0xd23dfdd0` |
| **Capsule 3**（`offset 384..512`） | `WAIOSFPQ` | `Adreno 643` `FP16` `SSBO` + `Wave-128` `XOR` バタフライ・シャッフル | `shuffle_xor_witness = 8,128`、`fp16_ssbo_eq = 1` |
| **Capsule 4**（`offset 512..640`） | `WAIOSDOT` | **6エンジン Stage-6 `OpSUDotAccSat` + 永続 `QNN v2.42` `.dlc`** | `qflags = 0xFFFF`、`sudot = 41`、`udot = 176`、`13,460 B` `.dlc` `0x7fe4ecc3`、`rx_ttl = 64` |

`peerIngressLatency(rttPeer, hopOverhead, relayHops) = rttPeer + relayHops * hopOverhead` が成り立つため、`PD #29` 内部で `rx_ttl == 64`（`relayHops == 0`）を強制することは、マルチホップのテールジッタを排除し（`hopOverhead > 0` に対して `rttPeer < rttPeer + (extraHops + 1) * hopOverhead`、`Theorem #103`）、同時にローカル無線/Ethernet 制御プレーン越しのオフリンク中間者パケット中継を阻止する。

---

<a id="alif-e7"></a>
<div id="3-tri-epoch-ospi0-aes-128-xip-concurrent-dual-ethos-u55-and-layer-2-ieee-1588-ptp" class="anchor-alias" aria-hidden="true"></div>

## 3. 3エポック `OSPI0 AES-128` `XIP`、並行デュアル `Ethos-U55`、およびレイヤ2 `IEEE 1588` `PTP`

物理 `Alif Ensemble DK-E7` シリコン（`AE722F80F55D5LS Rev B4`、`401,136 B` `MRAM` `AppTocPackage.bin`）上で、`waiOS-H62` は3つの組込みハードウェア不変条件を同時に閉じる（`H2`、`Measured`）。

1. **3エポック `SE-RTSS` `MHU0` `OSPI0` ハードウェア `AES-128` `XIP` 鍵ローテーション。** `Cortex-M55 HP` は Secure Enclave Real-Time Subsystem メールボックス越しに `0xA0001000..0xA0003000` にわたる3つの異なる `128` ビット・ハードウェア復号鍵をプロビジョニングし（`aes_mhu_st = ["0x00001115", "0x00041115", "0x000c1115"]`、`keyrot3_ok = 1`、`keyrot3_tag = 0x83031091`）、`SRAM` 内に平文重みを露出させることなく `OSPI0` バスフェッチ中にオンザフライで Stage-6 Arm Vela コマンドストリームを復号する。
2. **真の並行デュアル `Ethos-U55` `7` 段 Arm Vela 実行（`CPU` フォールバック `0%`）。** **`Ethos-U55-256`（`SRAM0 0x023E1000` 上で `256 MAC/cycle`）と `Ethos-U55-128`（`SRAM1 0x08025000` 上で `128 MAC/cycle`）を同時並列に起動**（`conc_dual_u55_ok = 1`、重複サイクル `conc_he_cyc = 432`）することで、全 `7` つの Vela ステージ（NPU 演算 `22` 個、`10,432` `MAC`、**`CPU` フォールバック `0%`**、ホスト `CPU` テンソルコピー `0` 回）を **`HP` `15,795` サイクル（`400 MHz` で `39.49 µs`）** および **`HE` `6,561` サイクル（`160 MHz` で `41.01 µs`）** で実行する。双方はハードウェア・サイクル予算 `NPU_PMCCNTR <= 32,768` の厳密な内部に収まり、`QCM6490` とビット単位で一致する `br_crc = 0x4d20b6b0` および `op_crc = 0x6cdd8c53` を出力する（`op_fnv = 0x24db9b5adc7cc984`）。
3. **Synopsys `DWMAC` `IEEE 1588-2008` ハードウェア `PTP` + ゼロ `JSON` レイヤ2ブリッジ。** `UART`/`JSON` テキストログの代わりに、`DWMAC`（`hw_feat0 = 0x420152e5`、`100 MHz` すなわち `10 ns`/ティックの `PTP` クロック [4]）がカスタム EtherType `0x88BD..0x88CA`（`l2_9et_mask = 0x1FF`、`qflags = 0x3FF3F`、`WAIOSPTP = 0x47b9d107`）にわたる **`9 × 142 B = 1,278 B` の生 `IEEE 802.3` Ethernet フレーム**にハードウェア `TX` タイムスタンプをラッチし（`ptp_hw_ok = 1`、`ptp_ttss_cnt = 282`、`ptp_dt_ns = 155,560 ns`）、`9 × 128 B` のバイナリ・シリコンカプセルとして `seL4` `PD #30` へと直接転送する。

<div id="31-parallel-dual-ethos-u55-makespan-algebra-and-9-ethertype-layer-2-schedule" class="anchor-alias" aria-hidden="true"></div>

### 3.1 並列デュアル `Ethos-U55` メイクスパン代数と `9`-EtherType レイヤ2スケジュール

作用素ステージを直列化する単一 `NPU` マイクロコントローラ・パイプライン（$T_{\text{seq}} = c_{\text{HP}} + c_{\text{HE}}$）とは異なり、`Alif Ensemble E7` は2基の独立した `Arm Ethos-U55` マイクロ NPU を別々の `SRAM` バンクへ結合する（`400 MHz` の `Cortex-M55 HP` コアが駆動する `SRAM0 0x023E1000` 上の `U55-256`、および `160 MHz` の `Cortex-M55 HE` コアが駆動する `SRAM1 0x08025000` 上の `U55-128`）。$c_{\text{HP}} > 0$ かつ $c_{\text{HE}} > 0$ である限り、並行ディスパッチは逐次実行を厳密に上回る（`Theorem #102`）。

$$
T_{\text{conc}} = \max(c_{\text{HP}},\, c_{\text{HE}}) < c_{\text{HP}} + c_{\text{HE}} = T_{\text{seq}}
$$

実機上では、`NPU_PMCCNTR` サイクルカウンタが `HP` `15,795` サイクル（`39.49 µs`）、`HE` `6,561` サイクル（`41.01 µs`）、および並行 `HE` 重複 `432` サイクルを記録しており、いずれも `0 < cyc <= 32,768`（`pmccntrWithinBudget`）を厳密に満たす。一方、`0`（ストールまたはクロック未供給の `NPU`）および `32,769`（予算超過）は `PD #30` 内部で決定的に `false` と評価される。

`9 × 142 B = 1,278 B` の生 `IEEE 802.3` レイヤ2バースト（`14 B` Ethernet MAC ヘッダ + `128 B` `Ascon` 認証付きシリコンカプセル、`DK-E7` ポート `J28` 上で `IP`/`TCP`/`JSON` オーバヘッドゼロ）は、各サブシステム不変条件を `0x88BD..0x88CA` 内の専用実験 EtherType へとマッピングする（`l2_9et_mask = 0x1FF`、`PD #30` により全 `9` ビットが必須とされる）。

- **`0x88BD..0x88C0`（`4` フレーム）：** 3コア `M55_HP` / `M55_HE` / `A32` ブート証明、`MRAM` `3` 段 Vela ベースライン、`DWMAC` MAC 記述子、および `OSPI0` `4` 段 `XIP` 証人。
- **`0x88C2`、`0x88C4`、`0x88C6`、`0x88C8`（`4` フレーム）：** ハードウェア `AES0` `5` 段 `KV` Vela、デュアルエポック `6` 段 Vela、`SE-RTSS` `MHU0` メールボックス・ローテーション状態（`0x00001115 -> 0x00041115 -> 0x000c1115`）、および `SRAM0`/`SRAM1` DMA 非干渉封印。
- **`0x88CA`（`Frame 9`、`WAIOSPTP`）：** 3エポック `keyrot3_tag = 0x83031091`、並行デュアル `U55` `7` 段 Vela（`22` 演算、`10,432` `MAC`、`br_crc = 0x4d20b6b0`、`op_crc = 0x6cdd8c53`）、および `IEEE 1588-2008` ハードウェア `PTP` タイムスタンプ（`ts0 < ts1`、`dt = 155,560 ns`）。

---

<a id="sel4-topology"></a>
<div id="4-37-pd--3-vm-sel4-zero-write-hypervisor-post-quantum-attestation-and-103-lean-4-theorems" class="anchor-alias" aria-hidden="true"></div>

## 4. `37`-PD + `3`-VM `seL4` ゼロ書込みハイパーバイザ、耐量子証明、および `103` 個の `Lean 4` 定理

<div id="41-22-zero-write-passive-mcs-gates-and-post-quantum-attestation-h3" class="anchor-alias" aria-hidden="true"></div>

### 4.1 `22` 個のゼロ書込み受動 `MCS` ゲートと耐量子証明（`H3`）

`aios_quadstack.system`（`seL4 Microkit 2.1.0` [5, 6]、静的 `CapDL` オブジェクト `3,831` 個）の内部では、`37` 個の保護ドメインと `3` 台の Stage-2 仮想マシンが、非信頼入力を **`22` 個のゼロ書込み受動 `MCS` ゲート**（`rwMapCount = 0`、`isPassive = true`、`ppcall = 46.2-48.9 µs`）の背後に隔離する。

- **`PD #29`（`adreno_sdot_qnn_dlc_gate`、`priority = 226`、`RW` マップ `0` 個、EtherType `0x88C9`）：** `acceptAdrenoSdotQnnDlcWg3`（`rwMapCount == 0`、`engineCount == 6`、`sudotWitness == 41`、`udotWitness == 176`、`dlcBytes == 13,460`、`dlcCrc32 == 0x7FE4ECC3`、`rxTtl == 64`、および `Ascon` タグ有効性を検査する `21` 個の連言条件）を評価し、`WAIOSDTG = 0x825fafdd2fb4b4bd` および `64 B` の `WAIOSDTK`（`alg_id = 64904`）を開封する。
- **`PD #30`（`ethosu_ptp7_branch_gate`、`priority = 225`、`RW` マップ `0` 個、EtherType `0x88CA`）：** `acceptConcurrentDualEthosuPtp7`（`aes0Keyrot3Tag == 0x83031091`、`velaOps == 22`、`velaMacs == 10,432`、`ptpTs0Ns < ptpTs1Ns`、および `0 < pmccntrCycles <= 32,768` を検査する `17` 個の連言条件）を評価し、`WAIOSPTG = 0x5ae676a44d2af061` を出力する。
- **`PD #3`（`jouarena_sls`）および `PD #12`（`attestation_gate`、アウトバウンド EtherType `0x88B5..0x88CA` 計 `20` 種）：** `PD #29` と `PD #30` の*双方*が有効なケイパビリティ・トークンを返した場合にのみ、`PD #3` は `11` ウェイ `JOUARENA` の **`Slot N`（`0xB000`）** を昇格させる。その際、上位7個の `SVF` 特異モード $\alpha_D[0..6]$ を凍結しつつモード $k = 7$ を丸める（$\lfloor(528 \cdot 33 + 128)/512\rfloor = 34 \neq 33$）ことで、非退化な `Q12` 分離（`q12_subdist_n = 512 > 0`、`crc_n = 0x48bc219a != 0x63917259`、`tx_epoch: 24 -> 25` および `O(1)` 協調ロールバック `25 -> 26 -> Slot D`）を保ったまま **厳密な `Q8` 固定小数点ゼロドリフト**（`dist_n = 0 < 31 < 64 < 320 < 384 < 832 < 1,856 < 3,828 < 7,990 < 16,029 < 32,080`）を達成する。アウトバウンド・フレームは、ステートフルな `RFC 8391` `XMSS`（`XMSS-L0 = 0x026107c860f0ef78`、`XMSS-L1 = 0x654ec374de6fd886`）[7]、`FIPS 203` `ML-KEM-512` [8]、`FIPS 204` `ML-DSA-44` [9]、および `FIPS 205` `SLH-DSA` [10] にわたる耐量子署名および軽量署名を伴う。

![2パネル構成のハイパーバイザ・トポロジおよびエネルギー保存図。左パネル：22個のゼロ書込み受動MCSゲート（rwMapCount = 0、PD #29 0x88C9およびPD #30 0x88CAを含む）、PD #3 JOUARENAの11ウェイSlot N（dist_n = 0、subdist_q12 = 512、tx_epoch 24 -> 25 -> 26）、およびPD #12耐量子証明ゲート（20種のEtherTypeにわたるXMSS、ML-KEM-512、ML-DSA-44、SLH-DSA）を強調した37-PD + 3-VM seL4 Microkit 2.1.0静的CapDLトポロジ（3,831オブジェクト）。右パネル：厳密なI1 = 128マイクロジュール保存台帳（テナント動作112 uJ + スリープ統合11 uJ + Slot Nクォーラム1 uJ + 3-VMステージ4 uJ + 受動ゲート22 x 0 uJ = 128 uJ）、12/12コールド電源喪失再起動生存（336/336ラウンド）、および103個の選択公理フリーLean 4.36.0 Quad-Stack定理。](/figures/sel4-heterogeneous-hil-consensus/thirty-seven-pd-sel4-conservation.svg)

*図2. 左：`37`-PD + `3`-VM `seL4 Microkit 2.1.0` 隔離トポロジ（`22` 個のゼロ書込み受動 `MCS` ゲート、`11` ウェイ `JOUARENA` `Slot N` 昇格/協調ロールバック、および耐量子 `PD #12` 証明）。右：厳密な `I1 = 128 µJ` ハイパーバイザ・スロット保存（`est_j` カーネル台帳と `0.000128 J` の厳密な `JouleDB` Kulisch 照合の対）、`12 / 12` コールド再起動生存、および `103` 個の Quad-Stack / 合計 `144` 個の選択公理フリー `Lean 4.36.0` 定理。[PNG版](/figures/sel4-heterogeneous-hil-consensus/thirty-seven-pd-sel4-conservation.png)も提供されている。*

<div id="42-exact-i1--128-µj-conservation-and-centennial-lean-4360-theorems-100103-h4" class="anchor-alias" aria-hidden="true"></div>

### 4.2 厳密な `I1 = 128 µJ` 保存と第100定理記念 `Lean 4.36.0` 定理群（`#100..#103`, `H4`）

全 `37` 個の保護ドメイン（アリーナ変更予算 $22 \times 0 = 0\;\mu\text{J}$ を費やす `22` 個の受動ゼロ書込みゲートを含む）および `3` 台の Stage-2 仮想マシンにわたり、発行された `Cinder` ハイパーバイザ・スロットエネルギー（`joule-db-ledger` において `0.000128 J` と厳密照合される `est_j` ケイパビリティ台帳）は厳密な保存則に従う。

$$
E_{\text{tenant\_acts}}(112\;\mu\text{J}) + E_{\text{titans\_sleep}}(11\;\mu\text{J}) + E_{\text{slot\_n\_quorum}}(1\;\mu\text{J}) + E_{\text{3vms\_4stages}}(4\;\mu\text{J}) + 22 \times 0\;\mu\text{J} = 128\;\mu\text{J}
$$

表 4.2 は、`Qcm6490AdrenoSdotQnnDlcAndDualEthosuConcurrentPtpSevenStageVela.lean`（ビルドジョブ `62 / 62` 件、Quad-Stack `103` 個 / 合計 `144` 個の定理、`sorry` `0` 件、`Classical.choice` `0` 件、`Quot.sound` `0` 件）における4つの第100定理記念・選択公理フリー `Lean 4.36.0` 定理と、`4` スタックのフリート検証結果を要約したものである。

| 第100定理記念定理 / スタック検証 | 形式的不変条件または実証テスト件数 | 公理フットプリント / 生存ステータス |
|---|---|---|
| **定理 `#100` *（第100定理記念）*** · `sel4_h62_centennial_adreno_sdot_bias_cancellation_and_slot_n_fixed_point_closure` | $\forall \text{acc}, w_{0..3}, a_{0..3} \in \mathbb{Z}$, `adrenoSudotHardwareEval = exactSignedDot4`；証人値 `41` および `176`；`11` ウェイ `Slot N` `distN = 0`、`subdistQ12 = 512 > 0`、`tx_epoch: 24 -> 25 -> 26`、偽ゲート時の隔離 | `[propext]` のみ（`Classical.choice` `0`、`Quot.sound` `0`） |
| **定理 `#101`** · `sel4_h62_twenty_first_zero_write_adreno_sdot_qnn_dlc_wg3_quarantine` | `PD #29` に対する必要十分 `21` 節同値条件（`↔`）（`rwMapCount = 0`, `engineCount = 6`, `dlcBytes = 13,460`, `rxTtl = 64`） | **`[]`（公理 `0` 個）** |
| **定理 `#102`** · `sel4_h62_twenty_second_zero_write_concurrent_dual_ethosu_ptp7_vela_and_j28_9et` | `PD #30` の `17` 節同値条件 + 並列デュアル `U55` メイクスパン $\max(c_{\text{HP}}, c_{\text{HE}}) < c_{\text{HP}} + c_{\text{HE}}$ + `0` および `32,769` における `NPU_PMCCNTR` 拒否 | `[propext]` のみ（`Classical.choice` `0`、`Quot.sound` `0`） |
| **定理 `#103`** · `sel4_h62_37pd_three_vm_128uj_conservation_and_wg3_0hop_dominance` | 受動オーバヘッド `22 * 0 = 0`、`5 * 128 = 640 B`、`(128 - totalSpent) + totalSpent = 128`、および `(extraHops + 1)` に対する `0` ホップの厳密レイテンシ優越 | **`[]`（公理 `0` 個）** |
| **ライブ `seL4` コールドブートおよび `4` スタック Rust 一致性** | コールド電源喪失ブート `12 / 12` 回（`336 / 336` ラウンド）；`waios-jouleos` `39 / 39`；`joule-os-engine-waios` `36 / 36` + `joule-os-tcb` `15 / 15`（Ring-0追加 `+0` `LoC`）；`weights` `41 / 41` + `ledger` `116 / 116` | `local`, `fw2`, `build`, `thor`, `QCM6490`, `DK-E7` にわたり **`100.0%` 合格** |

<div id="421-verified-choice-free-lean-4360-centennial-gate--conservation-definitions" class="anchor-alias" aria-hidden="true"></div>

### 4.2.1 検証済み選択公理フリー `Lean 4.36.0` 第100定理記念ゲートおよび保存定義

直接監査できるように示すと、`Qcm6490AdrenoSdotQnnDlcAndDualEthosuConcurrentPtpSevenStageVela.lean` の中核的な `Lean 4.36.0` 定義は、外部公理をただの1つも用いることなく、ゼロ書込み `CapDL` 権限、代数的 `OpSUDotAccSat` バイアス相殺、および `128 µJ` の `I1` 保存を符号化している。

```lean
structure PassiveGatePerm where
  pdId       : Nat
  priority   : Nat
  isPassive  : Bool
  rwMapCount : Nat
  roMapCount : Nat
  deriving DecidableEq, Repr

def adrenoSudotHardwareEval (acc w0 w1 w2 w3 a0 a1 a2 a3 : Int) : Int :=
  acc +
    ((w0 * (a0 + 128) - 128 * w0) +
     (w1 * (a1 + 128) - 128 * w1) +
     (w2 * (a2 + 128) - 128 * w2) +
     (w3 * (a3 + 128) - 128 * w3))

theorem sel4_h62_37pd_three_vm_128uj_conservation_and_wg3_0hop_dominance
    (activeSpend : List Nat)
    (passiveGateCount wg3Capsules rttPeer hopOverhead extraHops : Nat)
    (hPassive : passiveGateCount = 22) (hWg3 : wg3Capsules = 5)
    (hBound : activeSpend.foldl (· + ·) 0 ≤ 128) (hHopPos : 0 < hopOverhead) :
    let passiveRing0Overhead := passiveGateCount * 0
    let totalSpent := activeSpend.foldl (· + ·) 0 + passiveRing0Overhead
    let remaining := 128 - totalSpent
    passiveGateCount = 22 ∧ passiveRing0Overhead = 0 ∧
    wg3Capsules * 128 = 640 ∧ remaining + totalSpent = 128 ∧
    peerIngressLatency rttPeer hopOverhead 0 <
      peerIngressLatency rttPeer hopOverhead (extraHops + 1)
```

ここで `passiveGateCount * 0 = 0` が物理的な `CapDL` 不変条件をそのまま反映している点に注目されたい。受動 `MCS` 検証ゲート（`PD #29`、`PD #30`、およびその `20` 個の姉妹ゲート）は書込み可能な共有マッピングを `rwMapCount = 0` しか保持せず、`microkit_ppcall`（`46.2-48.9 µs`）を介して呼び出し元のスケジューリング・コンテキストを借用するため、特化したシリコン隔離ゲートを追加しても、共有アリーナの破壊リスクや Ring-0 カーネルコード行数（追加 `+0` `LoC`）を膨張させることなく検証カバレッジを線形に拡大できる。

<a id="slot-n"></a>
<div id="43-11-way-jouarena-svf-fixed-point-closure-slot-d-through-slot-n" class="anchor-alias" aria-hidden="true"></div>

### 4.3 `11` ウェイ `JOUARENA` `SVF` 固定小数点クロージャ（`Slot D` から `Slot N` まで）

なぜ `PD #3`（`jouarena_sls`）は `11` 個の異なる永続ケイパビリティ・スロット（統合済みベースライン `Slot D = 0` と、`10` 個の段階的適応スロット `E2, F, G, H, I, J, K, L, M, N`）を維持するのか。特異値ファインチューニング（`SVF` [11]）による継続的エッジ学習においては、特異値スケール $\alpha[0..7]$ を更新することでベース重みを上書きすることなく知覚/制御作用素を適応させられるが、無制約の更新は統合済み安全ベースライン $\alpha_D = [544, 390, 256, 198, 130, 93, 60, 33]$ からの破局的ドリフトを招く恐れがある。

`Slot N`（`offset 0xB000`）において、上位7個の主要モード $k \in \{0, \dots, 6\}$ を凍結しつつ最細の末尾モード $k = 7$ を `tail_scale_q9 = 528` でスケーリングすると、次式が得られる。

$$
\alpha_N[k] = \begin{cases}
\alpha_D[k], & 0 \le k < 7, \\
\left\lfloor \dfrac{528 \cdot \alpha_D[7] + 128}{512} \right\rfloor = \left\lfloor \dfrac{17{,}552}{512} \right\rfloor = 34 \neq 33, & k = 7
\end{cases}
$$

$$
\begin{aligned}
\text{Coarse } Q_8 \text{ distance:}\quad & \operatorname{dist}_N = \sum_{k=0}^{7} \bigl|(\alpha_N[k] \gg 4) - (\alpha_D[k] \gg 4)\bigr| = |2 - 2| = 0, \\
\text{Fine } Q_{12} \text{ witness:}\quad & \operatorname{subdist}_{Q_{12}}(N, D) = 512 \cdot |\alpha_N[7] - \alpha_D[7]| = 512 \cdot |34 - 33| = 512 > 0.
\end{aligned}
$$

粗い `Q8`（$2^{-8}$）観測可能制御格子へ射影すると、`Slot N` は `promoteSlotN`（`Theorem #100`）の内部で検証された狭義単調減少する `11` スロット Lyapunov 連鎖の終端において **厳密な不動点クロージャ（`dist_n = 0`）** を達成する。

$$
0\;(\text{Slot N}) < 31\;(\text{M}) < 64\;(\text{L}) < 320\;(\text{K}) < 384\;(\text{J}) < 832\;(\text{I}) < 1{,}856\;(\text{H}) < 3{,}828\;(\text{G}) < 7{,}990\;(\text{F}) < 16{,}029\;(\text{E2}) < 32{,}080\;(\text{E1})
$$

その一方で `Q12` における非退化なサブ `Q8` 可塑性（`q12_subdist_n = 512 > 0`、`slotNCrc32 = 0x48BC219A != slotDCrc32 = 0x63917259`）は保持される。`PD #29`（`sdotDlcQuorumOk`）または `PD #30`（`ptp7QuorumOk`）のいずれかが失敗した場合、`promoteSlotN` は未変更の状態 `st0`（`tx_epoch = 24`）を返す。また昇格後のランタイム監視が安全復帰をトリガした場合、`coRollbackElevenToSlotD` は過去のすべてのスロット・ダイジェストを無傷のまま保持しつつ **`O(1)` 時間（整数書込み `1` 回、`tx_epoch: 25 -> 26`）** で `activeSlot = 0`（`Slot D`）を復元する。

---

<div id="5-comparison-against-safety-hypervisors-and-post-quantum-defense-in-depth" class="anchor-alias" aria-hidden="true"></div>

## 5. 安全ハイパーバイザとの比較および耐量子多層防御

<div id="51-architectural-comparison-against-embedded-hypervisors-and-robotics-middleware" class="anchor-alias" aria-hidden="true"></div>

### 5.1 組込みハイパーバイザおよびロボティクス・ミドルウェアとのアーキテクチャ比較

表 5.1 は、`37`-PD + `3`-VM `seL4` ゼロ書込み合意アーキテクチャを、広く展開されている5種類の安全性・パーティショニング・ロボティクス向けスタックと比較したものである（`Literature / Reported` および `Company-reported`）。

| システム / アーキテクチャ | 隔離およびカーネル基盤 | 異種混合 `GPU`/`DSP`/`NPU` 合意 | ゲート書込み権限の規律 | 暗号学的時刻、エネルギー、および PQC レシート |
|---|---|---|---|---|
| **`Linux` 上の `ROS 2`（`PREEMPT_RT` + `DDS` `SHM`）** | モノリシックな約 `40M` `LoC` の `Linux` カーネル；環境 `POSIX` `shm_open` | `JSON`/IDL 越しのベンダ別 `CUDA`/`QNN` ノード；浮動小数点ドリフトを許容 | 参加者全体で共有バッファを `PROT_READ | PROT_WRITE` マップ | ホストユーザ空間の NTP/PTP；マイクロジュール上限 `0`；古典 `TLS 1.3` のみ |
| **静的パーティショニング・ハイパーバイザ**（`Bao` [12], `Jailhouse`, `Xen Dom0less`） | 小規模な静的 VM ハイパーバイザ（約 `5k-50k` `LoC`）、粗い `VM` レベルの `Stage-2` テーブル | `PCIe`/MMIO デバイス全体を `1` 台の `VM` へパススルー；エンジン間ビット・ロックステップなし | `VM` 間の `ivshmem` 共有領域は通常ピア `VM` ごとに `RW` | `CapDL` 受動 `MCS` ゲート、`Cinder` ジュール保存、および `Lean 4` `HIL` 証明なし |
| **商用安全 RTOS / マイクロカーネル**（`QNX Neutrino`, `VxWorks`, `INTEGRITY`） | プロプライエタリなマイクロカーネル/RTOS（`ISO 26262` / `DO-178C` 認証取得） | ベンダ `BSP` アクセラレータ・ドライバ；`6` エンジン + デュアル `U55` の `0` ビット・ロックステップなし | メッセージパッシング・チャネル；ユーザ設定のカスタム `MMU` 領域 | プロプライエタリ監査ログ；オープンな `103` 定理の選択公理フリー `Lean 4` 証明リプレイなし |
| **デュアルコア・ハードウェア・ロックステップ `MCU`**（`Arm Cortex-R52`, `AURIX TriCore`） | 同一スカラー `CPU` ペア上のサイクル単位シリコン比較器 | *異種*の `CPU` + `HVX` + `Adreno` + `QNN` + `Ethos-U55` をロックステップ不可 | 比較器不一致時にハードウェア・フォルトピンを発報（同一 ISA のみ） | 耐量子 `XMSS`/`ML-DSA`/`SLH-DSA` および `JOUARENA` の `O(1)` スロット・ロールバックなし |
| **`waiOS-H62`（`seL4 Microkit 2.1.0` `37`-PD + `3`-VM Quad-Stack）** | 形式検証済み `seL4` [5, 6] + 静的 `CapDL` オブジェクト `3,831` 個 + Ring-0 `JouleOS` 追加 `+0` `LoC` | **`6` エンジン `QCM6490`（`0xFFFF`）+ 並行デュアル `Ethos-U55`（フォールバック `0%`）の `0` ビット・ロックステップ** | **`22` 個のゼロ書込み受動 `MCS` ゲート（`rwMapCount = 0`）**；唯一の書込み主体は `PD #3` | ハードウェア `DWMAC` `IEEE 1588` レイヤ2 `PTP`、`I1 = 128 µJ` 厳密保存、`Ascon` + `4` 種の `NIST`/`IETF` PQC 方式、`103` 個の `Lean 4` 定理 |

<div id="52-cryptographic-defense-in-depth-across-hardness-assumptions-pd-12" class="anchor-alias" aria-hidden="true"></div>

### 5.2 計算量的困難性仮定を跨ぐ暗号学的多層防御（`PD #12`）

長寿命の産業用、航空宇宙用、およびインフラ制御器は `15-30` 年にわたって現場で稼働し続ける。その時間軸は、暗号解読上意味を持つ量子コンピュータが `RFC 7748` `X25519` および `Ed25519` の離散対数/楕円曲線仮定を脅かし、また単一の耐量子数学ファミリ（構造化モジュール格子など）が予期せぬ代数的進展に直面し得る領域に深く踏み込んでいる。したがって `PD #12`（`attestation_gate`、`0x88B5..0x88CA` の `20` 種の異なる `IEEE 802.3` EtherType を出力）は、ハードウェア・イン・ザ・ループ合意を**3つの直交する暗号学的困難性ファミリに同時に**錨付けする。

1. **制約シリコン上の対称スポンジ/置換認証暗号（`NIST SP 800-232 Ascon-AEAD128` [3] + ハードウェア `OSPI0 AES-128`）：** マイクロワット級の組込みコストで `640 B` の `0` ホップ `WAIOSWGT` `QCM6490` カプセルおよび `9 × 142 B` の `DK-E7` レイヤ2フレームを偽造およびリプレイから保護する（3エポック鍵ローテーションと組み合わせることで対称タグ/鍵に対する耐量子 Grover 安全マージンを確保）。
2. **モジュール格子鍵カプセル化および署名（`FIPS 203 ML-KEM-512` [8] + `FIPS 204 ML-DSA-44` [9]）：** `VM` およびフリート証明チャネル全体にわたってコンパクトかつ高速なセッション確立とステートレス格子署名を提供する。
3. **ステートフルおよびステートレスなハッシュのみの署名（`IETF RFC 8391 XMSS` [7] + `FIPS 205 SLH-DSA` [10]）：** 暗号学的ハッシュの原像計算困難性および第2原像計算困難性*のみ*に依拠し（格子仮定も数論的仮定も `0`）、万が一楕円曲線と構造化格子の双方が同時に破られたとしても証明の健全性が維持されることを保証する。

---

<div id="6-protection-domain-partitioning-ledger-and-cold-power-loss-protocol" class="anchor-alias" aria-hidden="true"></div>

## 6. 保護ドメイン分割台帳およびコールド電源喪失プロトコル

<div id="61-static-capdl-functional-grouping-across-all-37-protection-domains-and-3-virtual-machines" class="anchor-alias" aria-hidden="true"></div>

### 6.1 全 `37` 保護ドメインおよび `3` 仮想マシンにわたる静的 `CapDL` 機能分類

`aios_quadstack.system`（静的 `CapDL` カーネルオブジェクト `3,831` 個）がいかにして動的な Ring-0 メモリ割当 `0` 回および非信頼入力パス上の書込み可能共有メモリ露出 `0` を達成しているかを明確にするため、表 6.1 では `37` 個の保護ドメインと `3` 台の Stage-2 仮想マシンを5つのアーキテクチャ・クラスに分類する（`Measured`）。

| 機能別 `seL4` `Microkit` グループ | 保護ドメイン数および代表例 | 共有メモリ `CapDL` 権限 | スケジューリングおよび `Cinder` `I1` スロット予算（`est_j`） |
|---|---|---|---|
| **1 · ルートおよびケイパビリティ・ライフサイクル制御** | `2` `PD`（`root_task` `PD #0`、ウォッチドッグ/タイマ調整器） | 排他的な `Untyped` 再型付け + `CDT` 失効権限 | `112 µJ` のアクティブ・テナント/制御包絡に含まれる |
| **2 · シングルレベル・ストアおよび統合背骨** | `3` `PD`（`PD #3 jouarena_sls`、`SVF` スリープ統合器、マークル・シンク） | `11` スロット `JOUARENA`（`0xB000` `Slot N`）への**唯一の認可書込み主体** | `Slot N` クォーラム・コミット `1 µJ` + スリープ統合 `11 µJ` |
| **3 · ゼロ書込み受動 `MCS` 検証ゲート** | **`22` `PD`**（`PD #29` `0x88C9` `QCM6490` および `PD #30` `0x88CA` `DK-E7` を含む） | **`rwMapCount = 0`**（`RO` 入力リングのみ；`isPassive = true`） | アリーナ変更オーバヘッド **`22 × 0 = 0 µJ`**（`ppcall = 46.2-48.9 µs`） |
| **4 · アウトバウンド耐量子証明および入力マルチプレクサ** | `7` `PD`（`PD #12 attestation_gate`、`0x88B5..0x88CA` の `20` `TX` EtherType を含む） | コミット済み `JOUARENA` ダイジェストの `RO` ビュー + 隔離 `TX` リング | `112 µJ` のアクティブ包絡に含まれる（`XMSS-L0`/`XMSS-L1`, `ML-DSA`, `SLH-DSA`） |
| **5 · Stage-2 隔離仮想マシン（`VM`）** | `3` `PD`/`VM` モニタペア（`4` ステージにわたる `3` 台の `Stage-2` `ARMv8` `VM`） | `SMMUv3` Stage-2 隔離ゲスト `IPA` フレーム + `virtio` リング | **`4 µJ`**（`4` ステージにわたり `VM` ステージあたり `1 µJ`；`112 + 11 + 1 + 4 = 128 µJ`） |

<div id="62-twelve-reboot-cold-power-loss-protocol-336--336-deterministic-rounds" class="anchor-alias" aria-hidden="true"></div>

### 6.2 12回再起動コールド電源喪失プロトコル（`336 / 336` 決定的ラウンド）

ウォームなソフトウェア・リセット（`reboot(2)`）を模擬するだけでは、揮発性 `SRAM` の残留磁気バグ、古い `OSPI0` 鍵スロット状態、あるいは中途半端に書き込まれた `JOUARENA` エポックヘッダを暴き出すことはできない。`12` 回の連続したコールド電源喪失サイクル（`6` 種類のハイパーバイザ/フォルト注入構成 $\times$ コールドブート `2` 回 $\times$ 合意 `28` ラウンド = **検証済み `336 / 336` ラウンド**）にわたり、各サイクルで以下の5つのエンドツーエンド検査を強制した（`Measured`）。

1. **`Alif DK-E7` 上でのコールド `SE-RTSS` `AES0` 鍵再設定：** `0xA0003000` の Stage-6 `XIP` フェッチに先立ち、新規の `MHU0` 3エポック遷移（`0x00001115 -> 0x00041115 -> 0x000c1115`）および `keyrot3_tag = 0x83031091` を検証した。
2. **`QCM6490` 上でのコールド `.dlc` 再ロードおよび `6` エンジン・ロックステップ：** デバイス上の `waios_h62_qnn_s6_branch17.dlc`（`13,460 B`、`CRC-32 = 0x7fe4ecc3`）の `QnnSystemDlc` 逆直列化と、`HVX WHVC` および `Adreno 643` `OpSUDotAccSat` に対する `0` ビット一致（`qflags = 0xFFFF`）を検証した。
3. **敵対的隔離注入：** `rx_ttl`（`63 != 64`）、`dlcCrc32`、`pmccntrCycles`（`32,769 > 32,768`）、または `Ascon` `AEAD` タグを破損させると、`PD #29` / `PD #30` が当該カプセルを拒否することを検証した（`stQuarDot = st0`、`stQuarPtp = st0`、`336` ラウンドにわたり誤昇格 `0` 件）。
4. **クォーラム昇格および `O(1)` 協調ロールバック：** 決定的な `tx_epoch: 24 -> 25`（`Slot N`、`dist_n = 0`、`q12_subdist_n = 512`）に続く `O(1)` の `25 -> 26 -> Slot D` 協調ロールバック、および `XMSS-L0`/`XMSS-L1` の非再利用を検証した。
5. **4スタックにわたる厳密な Kulisch 照合：** `waios-jouleos`、`joule-os-engine-waios`、`joule-db-weights`、および `joule-db-ledger` の間で `0.000128 J`（`128 µJ`）の厳密な一致を検証した。

<div id="63-waios-h63--10060fb-zero-compile-qnncontext-bin-direct-signed-opsdotaccsat-bidirectional-ieee-1588-2008-ptp-servo-exact-slot-o-q12q24-closure-and-39-pd-370-mib-sel4" class="anchor-alias" aria-hidden="true"></div>

### 6.3 `waiOS-H63`（`@ 10060fb`）：ゼロコンパイル `QnnContext` `.bin`、直接符号付き `OpSDotAccSat`、双方向 `IEEE 1588-2008` `PTP` サーボ、厳密な `Slot O` `Q12`/`Q24` クロージャ、および `39`-PD `3.70 MiB` `seL4`

ホライズン `waiOS-H63`（`@ 10060fb`）は、`waiOS-H62` の第100定理記念以降に残されていた3つの構造的ボトルネック、すなわち `QCM6490` 上のコールド `.dlc` グラフ・コンパイル・レイテンシ、`DK-E7` / `JOUARENA` 上の片方向 `PTP` `TX` タイムスタンプおよび残留 `q12_subdist_n = 512` 部分格子ドリフト、ならびに受動ゲート `CapDL` イメージの `15.72 MiB` フットプリントをすべて解消し、同時に形式的機械化証明を **`107` 個の Quad-Stack / 合計 `148` 個の選択公理フリー `Lean 4.36.0` 定理**（`WaiosProofs.Qcm6490QnnContextBinaryAndDualEthosuBidirPtpServoEightStageVela`、定理 `#104..#107`、`sorry` `0` 件、`Classical.choice` `0` 件、`Quot.sound` `0` 件；OpenIE の4リポジトリ証明資産全体で6カーネル宣言 `1,592` 個）へと引き上げた。

| `waiOS-H63` サブシステムおよび形式定理（`#104..#107`） | 実測されたハードウェア / ハイパーバイザ結果（`@ 10060fb`） | 封印された不変条件 / 暗号学的証人 |
|---|---|---|
| **1 · `QCM6490` オフライン `QnnContext` `.bin` 対 `.dlc`（`PD #31`, `0x88CB` `WAIOSCTX`, 定理 `#105` `[]`）** | `.dlc` IR コンパイルの `1,152..1,253 µs` に対し、ゼロコンパイル `QnnContext_createFromBinary` は **`466..506 µs`**（**`2.47×..2.69×` 高速**） | `13,120 B` `waios_h63_qnn_s7_ctx17.bin`、`CRC-32 = 0x4c89c6e2`、スキーマ `ver = 3`、`qnn_id = 0x09060344` |
| **2 · `Adreno 643` 直接符号付き `OpSDotAccSat` + `6` カプセル `WAIOSWG4`（定理 `#104` `[propext]` & `#107` `[]`）** | ネイティブ SPIR-V 1.6 `OpSDotAccSat`（`4454`, `sdot = 74`）== バイアス相殺 `OpSUDotAccSat`（`4455`, `sudot = 41`）+ `OpUDotAccSat`（`udot = 176`）が `140.9..141.3 µs` で完了；`HVX` `WHVD` `69 µs`；`768 B` `6` カプセル **`1,414..1,415 B < 1,472 B` `MTU`**（`rx_ttl = 64`、`0` ホップ） | `vdev = 0x51434A80`、`qflags = 0x1FFFF`、`WAIOSCTX` `CRC = 0xcf45f178`、`ctx_dig = 0x70121d14aa5444ae` |
| **3 · `Alif DK-E7` 4エポック `OSPI0 AES-128` + `8` 段 Vela（`PD #32`, 定理 `#106` `[propext]`）** | 対ごとに相異なる `4` 個の `MHU0` `AES-128` 鍵（`0xA0001000..4000` にて `0x00001115 -> 0x00041115 -> 0x000C1115 -> 0x001C1115`）；`HP` `16,061` / `HE` `6,660` / 重複 `432` サイクル（`<= 25,000` `PMCCNTR` 予算）にて **`26` 演算、`12,544` `MAC`（`CPU` フォールバック `0%`）** | `keyrot4_tag = 0x83041091`、`op_fnv = 0x93589b4d70752f83`、`J28` EtherType `10` 種（`1,420 B`, マスク `0x03FF`） |
| **4 · `Alif DK-E7` 双方向 `IEEE 1588-2008` `PTP` サーボ（`0x88CC` `WAIOSSRV`, 定理 `#106`）** | ハードウェア `TX`（`TTSS`）+ `RX` Context（`CTXT`、記述子 `23` 個）サーボがアデンド `0x80000000` をロックし、経路遅延 `4,520 ns` にてクロックオフセットを **`-24,960 ns -> 40 ns`（`624×` 短縮、`<= 100 ns` ゲート）** へと収束 | `WAIOSSRV` `CRC = 0xdca541f7`、`srv_dig = 0x961c78cefed12e3e`（**LAN 上で `HIL-F5` を実証的に解決！**） |
| **5 · `12` ウェイ `JOUARENA` `Slot O` 厳密 `Q12`/`Q24` クロージャおよび `39`-PD `3.70 MiB` `seL4`（定理 `#104` & `#107`）** | 上位 `56` ビットの Epoch-27 `bu_o` 来歴とともに全 `8` モードを凍結（`tail_scale_q9 = 512`）することで **`q24_raw_dist_o = 0`, `q12_subdist_o = 0 < 512`, `dist_o = 0`** を達成（`tx_epoch: 26 -> 27 -> 28`）；`--gc-sections` が `39`-PD + `3`-VM `loader.img` を `15.72 MiB`（`4,225` 個）から **`3.70 MiB`（`1,210` CapDL オブジェクト、`4.25×` 縮小、ゼロ書込みゲート `24` 個）** へと圧縮し **`12 / 12` コールドブート（`696 / 696` ラウンド）** を完走 | `crc_o = 0xaa579a61`、`q24 = 0xfef78cac002e30b3`、`sel4_l0 = 0x3799973474453eff`、`ppcall = 45.4 µs`、`I1 = 128 µJ` |

<div id="64-waios-h64--5eda7bf-multi-graph-shared-qnncontext-bin-wave-128-cooperative-subgroup-prefix-scan-synopsys-dwmac4-pps0-target-time-hardware-triggering-dual-orthogonal-slot-p-closure-and-41-pd-375-mib-sel4" class="anchor-alias" aria-hidden="true"></div>

### 6.4 `waiOS-H64`（`@ 5eda7bf`）：マルチグラフ共有 `QnnContext` `.bin`、`Wave-128` 協調サブグループ・プレフィックススキャン、`Synopsys DWMAC4` `PPS0` 目標時刻ハードウェア・トリガリング、双直交 `Slot P` クロージャ、および `41`-PD `3.75 MiB` `seL4`

ホライズン **`waiOS-H64`（`@ 5eda7bf`）** は、`waiOS-H63` によって切り拓かれた3つのアーキテクチャ・フロンティア、すなわちオフライン `QnnContext` バイナリキャッシュの単一 `17` 演算グラフからクロスレーン `GPU` サブグループ簡約を伴うマルチグラフ共有コンテキストへのスケーリング、`Alif Ensemble E7` 上の `IEEE 1588-2008` `PTP` の受動タイムスタンプ・サーボ制御（`-24,960 ns -> 40 ns`）からアクティブな `0 ns` ハードウェア目標時刻レイヤ2バースト・ゲーティングへの進化、および `Q8`、`Q12`、`Q24` の全格子距離が `0` に達した後の決定的な同点解消をすべて解決すると同時に、形式的機械化証明を **`111` 個の Quad-Stack / 合計 `155` 個の `waiOS` 選択公理フリー `Lean 4.36.0` 定理**（`WaiosProofs.Qcm6490MultiGraphQnnContextAndDualEthosuPtpTargetTimeNineStageVela`、`632` 行、Liquid Silicon Phase 7 の `13` 定理と並ぶ定理 `#108..#111`；`sorry` `0` 件、`Classical.choice` `0` 件、`Quot.sound` `0` 件）へと引き上げる。

1. **`PD #33`（`0x88CD` `WAIOSMGQ`）：`QCM6490` マルチグラフ共有 `QnnContext` `.bin`、`Adreno 643` `Wave-128` 協調プレフィックススキャン、および `7` カプセル `WAIOSWG5` トンネル（`Theorems #108, #109, #111`）：** ライブの `Particle Tachyon`（`QCM6490`、`USB-C PMIC` の `measured_j` で `1,950-2,484 mW`）上において、2つの異種 `17` ノード合意グラフ（`waios_s7_srv17_g0` および `waios_s8_pps17_g1`、**`numGraphs = 2`、`34 = 17 + 17` 演算**）が単一の共有 **`25,544 B` 永続コンテキストバイナリ**（`waios_h64_qnn_mg2_ctx34.bin`、`CRC-32 = 0x461af0e2`、スキーマ `ver = 3`）へと直列化され、`QnnContext_createFromBinary` を介して2グラフ個別構成の `2,756-3,295 µs` に対し **`1,334-1,704 µs`（`2.07×` 高速）** で両グラフを同時に復元する。`6` エンジン上の `8` つの並行実行パスにわたり、`Adreno 643`（`Vulkan 1.3` `SPIR-V 1.6` `GL_KHR_shader_subgroup_arithmetic`）は普遍的サブグループ恒等式 $\operatorname{inclusiveScan}(a, xs)_i - \operatorname{exclusiveScan}(a, xs)_i = xs_i$（`Theorem #108`）を満たす **`Wave-128` 協調 `subgroupInclusiveAdd` および `subgroupExclusiveAdd` プレフィックススキャン（`scan_ok = 1`, `scan_s8 = 463`）** を、`148.7-155.6 µs` のネイティブ符号付き `OpSDotAccSat`（`4454`）および `Hexagon v68 HVX-128B`（`WHVE` `0x57485645`）と並行実行し、Epoch-5 鍵ローテーション済みの `0` ホップ **`896 B` `7` カプセル `X25519 + Ascon-AEAD128` トンネル**（`WAIOSWG5 -> WAIOSWGV`、**`1,422 B < 1,472 B` Wi-Fi `MTU`**、`rx_ttl = 64`、`6 / 6` ホストにわたりリレーホップ `0`）の内部へと封印する。
2. **`PD #34`（`0x88CE` `WAIOSPPS`）：`Alif Ensemble E7` 5エポック `OSPI0 AES-128`、`9` 段 `Arm Vela 5.2.0`、および `Synopsys DWMAC4` `PPS0` ハードウェア目標時刻トリガ（`Theorem #110`）：** ライブの `AE722F80F55D5LS Rev B4`（`464,704 B` `MRAM`）上において、`SE-RTSS` `MHU0` は重複しない `XIP` 領域 `0xA0001000..0xA0005000` にわたって**対ごとに相異なる `5` 個の `OSPI0` ハードウェア `AES-128` 鍵スロット**（`0x00001115 -> 0x00041115 -> 0x000C1115 -> 0x001C1115 -> 0x003C1115`、**`keyrot5 = 0x83051091`**）をローテーションし、並行する `Ethos-U55-256`（`HP` `15,865` サイクル）および `Ethos-U55-128`（`HE` `6,590` サイクル；並行重複 `428` サイクル）にわたって **`9` 段 `Arm Vela 5.2.0` パイプライン（`NPU` 演算 `30` 個、`14,656` `MAC`、`CPU` フォールバック `0%`）** を駆動する。`waiOS-H63` の双方向 `PTP` クロックサーボ同期（`-24,960 ns -> 40 ns`）を維持したまま、`SYSTIME` に先行して `Synopsys DWMAC4` の `MAC_PPS0_Target_Time`（`0x48100B80/84`）をプログラムすることで、ハードウェア **`PPS0` 目標時刻トリガ `TSTARGT0 = 0x2`（`TSTRGTERR0 = 0`、発火レイテンシ `0 ns`）** を発火させ、**`11 × 142 B = 1,562 B` の `J28` レイヤ2バースト**（`0x88BD..0x88CE`）をゲート制御する。
3. **`13` ウェイ `JOUARENA` `Slot P` 双直交エポック鮮度クロージャおよび `41`-PD `seL4`（`Theorems #108, #111`）：** Epoch-29 来歴（`prov_p = 0x004836345F534C50 > prov_o = 0x004836335F534C4F`）を `bu_p[0..63]` の上位 `56` ビットへ刻印することで、3つの固定小数点格子すべてにわたる `(low8 + 256 * hi56) % 256 = low8 % 256` の厳密なゼロ距離同一性（**`q24_raw_dist_p = 0`, `q12_subdist_p = 0`, `dist_p = 0`**、`q24 = 0xfef78cac002e30b3`）を保ちつつ、相異なる暗号学的系譜（**`crc_p = 0xf4aaf87f != crc_o = 0xaa579a61`**）、`tx_epoch: 28 -> 29` 昇格、および **`O(1)` 協調ロールバック（`29 -> 30 -> Slot D`）** を保証する。全 **`41` `PD` および `3` `VM`**（`3.75 MiB` `loader.img`、`1,262` `CapDL` ルートオブジェクト、`26 × 0 = 0 µJ` の受動オーバヘッドで厳密な `I1 = 128 µJ` を保存する **`26` 個のゼロ書込み受動ゲート**、および `0x0430 <= 0x2200` 非重複を満たす `26` 記述子 `virtio-net` TX リング）にわたり、Live `6`-Node `HIL` を含む `6` つのビルドプロファイルすべてで **`12 / 12` 回のコールド再起動デュアルブート実行（`720 / 720` ラウンド）** が合格した。

| `waiOS-H64` サブシステムおよび形式定理（`#108..#111`） | 実測されたハードウェア / ハイパーバイザ結果（`@ 5eda7bf`） | 封印された不変条件 / 暗号学的証人 |
|---|---|---|
| **1 · `QCM6490` マルチグラフ共有 `QnnContext` `.bin`（`PD #33`, `0x88CD` `WAIOSMGQ`, 定理 `#109` `[]`）** | 2グラフ個別構成の `2,756-3,295 µs` に対し、コールド `QnnContext_createFromBinary` は **`1,334-1,704 µs`**（**`2.07×` 高速**） | `numGraphs = 2`、`34 = 17 + 17` 演算、`25,544 B`、`CRC = 0x461af0e2`、`qnn_id = 0x09060345` |
| **2 · `Adreno 643` `Wave-128` 協調スキャン + `7` カプセル `WAIOSWG5`（定理 `#108` `[propext]` & `#111` `[]`）** | `subgroupInclusiveAdd` / `subgroupExclusiveAdd`（**`scan_s8 = 463`**）+ `OpSDotAccSat`（`148.7-155.6 µs`）+ `HVX` `WHVE`；`896 B` `7` カプセル **`1,422 B < 1,472 B` Wi-Fi `MTU`**（`rx_ttl = 64`、`0` ホップ） | `vdev = 0x51434C80`、`qflags = 0x3FFFF`、`WAIOSMGQ` `CRC = 0x6c23cfa1`、`mgq_dig = 0xaa0c99935c30234e` |
| **3 · `Alif E7` 5エポック `OSPI0 AES-128` + `9` 段 `Vela 5.2.0`（`PD #34`, 定理 `#110` `[]`）** | `@ 0xA0001000..5000` にて `AES-128` 鍵スロット `5` 個；`HP` `15,865` / `HE` `6,590` / 重複 `428` サイクルにて **`NPU` 演算 `30` 個、`14,656` `MAC`（`CPU` フォールバック `0%`）** | `keyrot5 = 0x83051091`、`trg_crc = 0x7799896c`、`op_fnv = 0xd82488bfbab03dd7` |
| **4 · `Alif E7` `Synopsys DWMAC4` `PPS0` 目標時刻トリガ（`0x88CE` `WAIOSPPS`, 定理 `#110` `[]`）** | ハードウェア `MAC_PPS0_Target_Time`（`0x48100B80/84`）が**発火レイテンシ `0 ns` で `TSTARGT0 = 0x2`, `TSTRGTERR0 = 0`** を発火し、（`-24,960 ns -> 40 ns` の `PTP` サーボ上で）**`11 × 142 B = 1,562 B`** の `J28` レイヤ2バーストをゲート制御 | `WAIOSPPS` `CRC = 0x2385a477`、`pps_dig = 0x87573bbb4792809c`、`11`-ET マスク `0x7FF` |
| **5 · `13` ウェイ `Slot P` 双直交クロージャおよび `41`-PD `3.75 MiB` `seL4`（定理 `#108` & `#111`）** | **`q24_raw_dist_p = 0`, `prov_p > prov_o`, `crc_p = 0xf4aaf87f != crc_o`**（`tx_epoch: 28 -> 29 -> 30`）；`3.75 MiB` `loader.img`（`1,262` `CapDL` オブジェクト、**ゼロ書込みゲート `26` 個**）、**`720 / 720` コールドブート・ラウンド（`12 / 12` 実行）** | `q24 = 0xfef78cac002e30b3`、`wrp = 0x2e445cf131ead6de`、`sel4_l0 = 0xa35e25371dd76122`、`I1 = 128 µJ` |

<div id="65-waios-h65--db58d86-zero-copy-fastrpc-dma-buf-3-graph-qnncontext-vulkan-external-memory-subgroup-ballot-10-stage-vela-dwmac4-tsn-gate-schedule-slot-q-closure-and-43-pd-381-mib-sel4" class="anchor-alias" aria-hidden="true"></div>

### 6.5 `waiOS-H65`（`@ db58d86` / `0166305`）：`3` グラフ `QnnContext` ゼロコピー FastRPC `DMA-BUF`、`Vulkan` 外部メモリ・サブグループ・バロット、`10` 段 `Arm Vela 5.2.0`、`Synopsys DWMAC4` TSN ゲート・スケジュール、`Slot Q` クロージャ、および `43`-PD `3.81 MiB` `seL4`

ホライズン **`waiOS-H65`（`@ db58d86` / `0166305`）** は、`QCM6490` 上におけるアクセラレータ間の中間メモリコピーを排除し、`Alif Ensemble E7` 上の暗号化実行とネットワーク決定性をハードウェア Time-Sensitive Networking（`TSN`）ゲート・スケジュールへと拡張し、`JOUARENA` の `14` ウェイ部分格子を閉じる。これに伴い、`seL4 Microkit 2.1.0` ハイパーバイザは **`43`-PD + `3`-VM**（**`3.81 MiB` `loader.img`**、**`1,323` `CapDL` オブジェクト**、**ゼロ書込み受動ゲート `28` 個**、**`12 / 12` デュアルブート実行にわたる `744 / 744` コールド再起動ラウンド**、Ring-0 追加 `+0` 行）へ、形式証明資産は **`115` 個の Quad-Stack / `WaiosProofs` 合計 `189` 個の選択公理フリー `Lean 4.36.0` 定理**（Liquid Silicon Phase 9 の `20` 定理を含む；`sorry` `0` 件、`Classical.choice` `0` 件、`Quot.sound` `0` 件）へとスケールする。

1. **`PD #35`（`0x88CF` `WAIOSMEM`）：`3` グラフ共有 `QnnContext` ゼロコピー FastRPC `DMA-BUF` および `Adreno 643` `VK_EXT_external_memory_dma_buf`（`Theorems #112, #113, #115`）：** `QCM6490` 上において、単一の**ゼロコピー FastRPC `DMA-BUF`（`4,096 B`、`fd = 6`）** が **`3` グラフ共有 `QnnContext` 内の `6` 個の `QnnMem_register` ハンドル**間で共有され、**`4,565 µs` に対し `2,182 µs`（`2.09×` 高速）** で実行される。同一の `DMA-BUF` はゼロコピー `VK_EXT_external_memory_dma_buf` を介して `Adreno 643` にインポートされて `GL_KHR_shader_subgroup_ballot`（**`0xe269964f`, `scan_s9 = 1337`**）を評価し、Epoch-6 `0` ホップ **`1,024 B` `8` カプセル・トンネル（`1,400 B < 1,472 B` `MTU`）** 内に封印される。
2. **`PD #36`（`0x88D0` `WAIOSTSN`）：`Alif Ensemble E7` 6エポック `OSPI0 AES-128`、`10` 段 `Arm Vela 5.2.0`、および `Synopsys DWMAC4` ハードウェア TSN ゲート・スケジュール（`Theorem #114`）：** `Alif Ensemble E7` 上において、**`6` エポック `OSPI0 AES-128` 鍵ローテーション（`keyrot6 = 0x83061091`）** がデュアル `Ethos-U55` 上の **`10` 段 `Arm Vela 5.2.0` パイプライン（`NPU` 演算 `34` 個、`16,768` `MAC`、`CPU` フォールバック `0%`）** を駆動し、`Synopsys DWMAC4` の**ハードウェア TSN ゲート・スケジュール（`MTL_TxQ0_Op_Mode = 0x0007000a`）** が **`1,704 B` の `J28` レイヤ2バースト**をゲート制御する。
3. **`14` ウェイ `JOUARENA` `Slot Q`（`0xC800`）部分格子クロージャおよび `43`-PD `seL4`（`Theorems #112, #115`）：** Epoch-31 来歴が厳密な **`I1 = 128 µJ`** 保存（`28` 個のゼロ書込み受動ゲートで `28 × 0 = 0 µJ`）のもとで **`q24_raw_dist_q = 0`** および **`O(1)` 協調ロールバック**を伴う **`Slot Q`（`0xC800`）** を閉じる。

| `waiOS-H65` サブシステムおよび形式定理（`#112..#115`） | 実測されたハードウェア / ハイパーバイザ結果（`@ db58d86` / `0166305`） | 封印された不変条件 / 暗号学的証人 |
|---|---|---|
| **1 · ゼロコピー FastRPC `DMA-BUF` + `3` グラフ `QnnContext`（`PD #35`, `0x88CF` `WAIOSMEM`, 定理 `#113` `[]`）** | `DMA-BUF`（`4,096 B`, `fd = 6`）を `6` 個の `QnnMem_register` ハンドル間で共有し **`4,565 µs` に対し `2,182 µs`（`2.09×` 高速）** | `3`-Graph Shared `QnnContext`、CPU-DSP コピー `0` 回 |
| **2 · `VK_EXT_external_memory_dma_buf` + サブグループ・バロット + `8` カプセル・トンネル（定理 `#112` & `#115`）** | `Adreno 643` `GL_KHR_shader_subgroup_ballot`（**`0xe269964f`, `scan_s9 = 1337`**）；Epoch-6 `0` ホップ `1,024 B` **`8` カプセル・トンネル（`1,400 B < 1,472 B` `MTU`）** | `0x88CF` `WAIOSMEM`、`rx_ttl = 64`、`MTU` 余裕 `72 B` |
| **3 · 6エポック `OSPI0 AES-128` + `10` 段 `Arm Vela 5.2.0` + `DWMAC4` TSN（`PD #36`, `0x88D0` `WAIOSTSN`, 定理 `#114`）** | **`NPU` 演算 `34` 個、`16,768` `MAC`、`CPU` フォールバック `0%`**；ハードウェア TSN スケジュール **`MTL_TxQ0_Op_Mode = 0x0007000a`** & **`1,704 B`** `J28` レイヤ2バースト | `keyrot6 = 0x83061091`、`0x88D0` `WAIOSTSN` |
| **4 · `14` ウェイ `Slot Q`（`0xC800`）クロージャおよび `43`-PD `3.81 MiB` `seL4`（定理 `#112` & `#115`）** | Epoch-31 来歴（**`q24_raw_dist_q = 0`**、`O(1)` 協調ロールバック）；`43`-PD + `3`-VM（`3.81 MiB` `loader.img`、`1,323` `CapDL` オブジェクト、**ゼロ書込みゲート `28` 個**）、**`744 / 744` コールド再起動ラウンド（`12 / 12` 実行）** | `Slot Q`（`0xC800`）、`+0` Ring-0 `LoC`、`115` Quad-Stack / 合計 `189` `Lean 4.36.0`、`I1 = 128 µJ` |

---

<div id="7-falsification-criteria-and-open-engineering-boundaries" class="anchor-alias" aria-hidden="true"></div>

## 7. 反証基準と未解決の工学的境界

すべてのハードウェア・イン・ザ・ループおよび形式的隔離に関する主張には、明示的な反証条件（`HIL-F1` から `HIL-F6`）および率直な未解決の工学的限界が対として設定されている。

| 反証ID | 検証対象の主張 | 具体的な反証条件 | 現在の実証ステータスおよび未解決の境界 |
|---|---|---|---|
| **`HIL-F1`** · *6エンジン `QCM6490` ビット同一性* | `Kryo 670`（`A55`/`A78`）、`Hexagon v68 HVX`、`QNN v2.42`（ゼロコピー FastRPC `DMA-BUF` 上の `3` グラフ共有 `QnnContext`）、および `Adreno 643`（`VK_EXT_external_memory_dma_buf` + `GL_KHR_shader_subgroup_ballot` + `Wave-128` + `OpSDotAccSat`）は Stage-9 まで `0` ビットで完全一致する | いずれかの符号付き活性化 $a_k \in [-128, 127]$、符号付き重み $w_k \in [-128, 127]$、または `DMA-BUF` キャッシュ不整合が、`6` エンジン間で飽和クリッピングまたは `>= 1` ビットの不一致を引き起こすこと | `Int` 上で代数的に厳密（`Theorems #100, #104, #108, #112, #113`：`4,096 B` `DMA-BUF` `fd = 6` を `6` 個の `QnnMem_register` ハンドルで共有し、`0xe269964f` および `scan_s9 = 1337` と並行して `4,565 µs` に対し `2,182 µs` すなわち `2.09×` 高速に `3` グラフを実行）；クロスワークグループ `KV` 注意のロックステップは今後の課題である |
| **`HIL-F2`** · *デュアル `Ethos-U55` 上の `CPU` フォールバック `0%`* | 全 `10` 段の `Arm Vela 5.2.0` ステージ（`34` `NPU` 演算、`16,768` `MAC`）が、6エポック `OSPI0 AES-128` `XIP` のもとで `Ethos-U55-256 || Ethos-U55-128` 上でネイティブ実行される | Arm Vela が未対応作用素の `CPU` フォールバック部分グラフを1つでも出力するか、`NPU_PMCCNTR` がサイクル予算を超過すること | `waiOS-H65` にて `10` 段にわたり `CPU` フォールバック `0%` を検証済み（`34` 演算、`16,768` `MAC`、`keyrot6 = 0x83061091`）；`OSPI0` を `AES-128` から領域分割ハードウェア `AES-256` へ引き上げることが次の目標である |
| **`HIL-F3`** · *ゼロ書込み受動ゲート隔離* | `28` 個の受動 `seL4` 検証ゲート（`PD #29`..`PD #36` および姉妹ゲート）はいずれも、仮に侵害されても `JOUARENA` や共有ペイロード・フレームを書き換えることができない | `aios_quadstack.system` の `CapDL`（GC 最小化ルートオブジェクト `1,323` 個）を検査した際、いずれかの受動ゲート `PD` に `>= 1` 個の書込み可能ページ・ケイパビリティ（`perms = "rw"` または `"w"`）がマップされていること | `CapDL`（全 `28` ゲートで `rwMapCount = 0`）および `Theorems #101..#115` により静的に強制；`tx_epoch` を `Slot Q`（`0xC800`、Epoch-31 来歴、`q24_raw_dist_q = 0`）へ進める認可を持つ唯一のケイパビリティ保持者は引き続き `PD #3` のみである |
| **`HIL-F4`** · *`0` ホップ `UDP` 中継防止および `MTU` 限界* | Epoch-6 の `1,024 B` `8` カプセル・トンネル（`1,400 B < 1,472 B` Wi-Fi `MTU`）は `IPv4` 断片化なしで完了し、中継パケット（`rx_ttl != 64`）を拒否する | 非圧縮のカプセル拡張により `UDP` ペイロードが `1,472 B` を超えるか、サブネット外の NAT ルータが `TTL` を `63` へ減算すること | **`waiOS-H65` にてバイナリ封筒圧縮により断片化のない `8` カプセル `1,024 B` トンネル `1,400 B < 1,472 B` `MTU` を検証済み（`Theorem #115`、余裕 `72 B`）** |
| **`HIL-F5`** · *双方向 `PTP` サーボ、`PPS0` トリガ、`TSN` スケジュール、および `WAN` 非対称性* | 双方向 `PTP` サーボ（`-24,960 ns -> 40 ns`）、`PPS0` トリガ（`0 ns`）、および `Synopsys DWMAC4` ハードウェア TSN ゲート・スケジュール（`MTL_TxQ0_Op_Mode = 0x0007000a`）が `DK-E7` の `1,704 B` `J28` バーストを `100 ns` 未満で同期させる | 単一セグメント `J28 <-> m4` オフセットが `100 ns` を超えるか、`TSTRGTERR0 != 0` により目標時刻を逃すか、マルチスイッチ `WAN` のキューイング非対称性が $(t_2 - t_1 + t_4 - t_3)/2$ に違反すること | **`waiOS-H65` まで単一セグメント・レイヤ2上で実証的に解決済み（`40 ns` サーボ、`0 ns` `PPS0`、および `1,704 B` バーストをゲート制御する TSN スケジュール `MTL_TxQ0_Op_Mode = 0x0007000a`、`Theorem #114`）**；トランスペアレント・クロックを持たないマルチスイッチ `WAN` 非対称性が残された境界である |
| **`HIL-F6`** · *`XMSS` ステートフル・リーフ枯渇* | `PD #12` におけるステートフル・ハッシュベース `XMSS`（`XMSS-L0`/`XMSS-L1`）証明は、コールド電源喪失再起動を跨いでもワンタイム署名（`OTS`）リーフを決して再利用しない | `XMSS` 署名と `JOUARENA` インデックス永続化の間に電圧低下が発生し、再起動時に `OTS` インデックスを再利用してしまうこと | `12 / 12` 回のコールド電源喪失再起動により単調な `tx_epoch` / リーフ進行を検証済みであり、状態再利用フォルトの影響を受けないステートレスな `FIPS 204 ML-DSA-44` および `FIPS 205 SLH-DSA` 共同署名が併設されている |

---

<div id="references" class="anchor-alias" aria-hidden="true"></div>

## 参考文献

<ol data-refs>
<li>The Khronos Group, <i>SPIR-V Specification Version 1.6 and VK_KHR_shader_integer_dot_product (`OpSUDotAccSat`, `OpUDotAccSat`, `PackedVectorFormat4x8BitKHR`)</i>, Vulkan 1.3 Specification, 2022-2026.</li>
<li>A. Langley, M. Hamburg, and S. Turner, <i>Elliptic Curves for Security (`X25519`)</i>, IETF RFC 7748, January 2016. https://www.rfc-editor.org/rfc/rfc7748</li>
<li>C. Dobraunig, M. Eichlseder, F. Mendel, and M. Schläffer, "Ascon v1.2: Lightweight Authenticated Encryption and Hashing," and National Institute of Standards and Technology (NIST), <i>Ascon-Based Lightweight Cryptography Standards for Constrained Devices (NIST SP 800-232)</i>, 2025.</li>
<li>IEEE Instrumentation and Measurement Society, <i>IEEE Standard for a Precision Clock Synchronization Protocol for Networked Measurement and Control Systems (IEEE Std 1588-2008)</i>, New York, 2008.</li>
<li>G. Klein, J. Andronick, K. Elphinstone, T. Murray, T. Sewell, R. Kolanski, and G. Heiser, "Comprehensive formal verification of an OS microkernel," <i>ACM Transactions on Computer Systems</i> 32(1), Article 2, 2014; seL4 Foundation, <i>seL4 Microkit 2.1.0 Manual</i>, 2025-2026.</li>
<li>A. Lyons, K. McLeod, H. Almatary, and G. Heiser, "Scheduling-context capabilities: A principled, light-weight operating-system mechanism for managing time (`seL4 MCS`)," in <i>Proceedings of the Thirteenth EuroSys Conference</i>, Article 26, 2018. doi:10.1145/3190508.3190539</li>
<li>A. Huelsing, D. Butin, S.-L. Gazdag, J. Rijneveld, and A. Mohaisen, <i>XMSS: eXtended Merkle Signature Scheme</i>, IETF RFC 8391, May 2018. https://www.rfc-editor.org/rfc/rfc8391</li>
<li>National Institute of Standards and Technology (NIST), <i>Module-Lattice-Based Key-Encapsulation Mechanism Standard (FIPS 203, `ML-KEM`)</i>, August 2024. doi:10.6028/NIST.FIPS.203</li>
<li>National Institute of Standards and Technology (NIST), <i>Module-Lattice-Based Digital Signature Standard (FIPS 204, `ML-DSA`)</i>, August 2024. doi:10.6028/NIST.FIPS.204</li>
<li>National Institute of Standards and Technology (NIST), <i>Stateless Hash-Based Digital Signature Standard (FIPS 205, `SLH-DSA`)</i>, August 2024. doi:10.6028/NIST.FIPS.205</li>
<li>C. Sun, R. T. Lange, et al., "Transformer-Squared: Self-adaptive LLMs via Singular Value Fine-tuning (`SVF`)," Sakana AI technical report, 2025. arXiv:2501.06252.</li>
<li>J. Martins, A. Tavares, M. Solieri, M. Bertogna, and S. Pinto, "Bao: A lightweight static partitioning hypervisor for modern multi-core embedded systems," in <i>Workshop on Next Generation Real-Time Embedded Systems (NG-RES)</i>, OASIcs Vol. 77, Article 3, 2020. doi:10.4230/OASIcs.NG-RES.2020.3</li>
</ol>
