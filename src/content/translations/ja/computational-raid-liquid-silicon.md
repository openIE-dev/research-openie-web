---
title: "Liquid Silicon のための計算 RAID：異種ハードウェアにわたるケイパビリティ隔離ストライピング、段階的クォーラム、符号化線形代数、および熱力学的スキーム選択"
deck: "静的な5重複製やピーク TOPS による調達を、所有する異種コンピュータ向けの計算 RAID（Redundant Array of Independent Disks）代数・熱力学規律へと置き換える。ケイパビリティ隔離サンドボックス、Apple 64ビット Arm（ARM64）・AMD Zen 5・Intel x86_64 にわたるライブ3ベンダ・ビット完全一致実行、段階的ビザンチンクォーラム、Reed-Solomon および Lagrange 符号化行列積、コミット後秘密シード Freivalds 検証、ならびに線形計画法デッドライン・ストライピングを統合する。"
lang: "ja"
source: "computational-raid-liquid-silicon"
complete: true
---

<div id="computational-raid-for-liquid-silicon-capability-sandboxed-striping-escalating-quorums-coded-linear-algebra-and-thermodynamic-scheme-selection-across-heterogeneous-hardware" class="anchor-alias" aria-hidden="true"></div>

*{{revision}}。姉妹 Liquid トラック研究：[液体言語（研究 #36）](/papers/liquid-language/) · [感覚チャネルアーキテクチャ（研究 #37）](/papers/sensory-channel-collapse-bci-intent/) · [仮想シリコンから Liquid Silicon へ](/papers/liquid-silicon/)。再現可能領収書：[/data/liquid-raid/manifest.json](/data/liquid-raid/manifest.json)。*

<ul id="terms" class="sr-only" aria-label="定義された頭字語と略語">
  <li>ABI: アプリケーションバイナリインタフェース（Application Binary Interface）</li>
  <li>ABFT: アルゴリズムベース耐障害性（Algorithm-Based Fault Tolerance）</li>
  <li>AI: 人工知能（Artificial Intelligence）</li>
  <li>ALU: 算術論理演算装置（Arithmetic Logic Unit）</li>
  <li>AMD: Advanced Micro Devices</li>
  <li>AMU: Apple Activity Monitor Unit エネルギーカウンタ</li>
  <li>ANE: Apple Neural Engine</li>
  <li>API: アプリケーションプログラミングインタフェース（Application Programming Interface）</li>
  <li>APU: 加速処理装置（Accelerated Processing Unit）</li>
  <li>ARM64: 64ビット Arm 命令セットアーキテクチャ</li>
  <li>ASIC: 特定用途向け集積回路（Application-Specific Integrated Circuit）</li>
  <li>ASPLOS: Architectural Support for Programming Languages and Operating Systems</li>
  <li>AST: 抽象構文木（Abstract Syntax Tree）</li>
  <li>AVX: Advanced Vector Extensions</li>
  <li>AVX2: Advanced Vector Extensions 2</li>
  <li>BCI: ブレイン・コンピュータ・インタフェース（Brain-Computer Interface）</li>
  <li>BF16: Brain Floating Point 16ビット表現</li>
  <li>BFT: ビザンチン耐障害性（Byzantine Fault Tolerance）</li>
  <li>BLAKE3: 256ビット暗号学的木ハッシュ関数</li>
  <li>BOINC: Berkeley Open Infrastructure for Network Computing</li>
  <li>BOS: 系列開始トークン（Beginning-of-Sequence）</li>
  <li>BPE: バイト対符号化（Byte Pair Encoding）</li>
  <li>CALM: 論理的単調性としての一貫性（Consistency As Logical Monotonicity）</li>
  <li>CAP: ケイパビリティ記述子（Capability descriptor）</li>
  <li>CapDL: seL4 ケイパビリティ配布言語（seL4 Capability Distribution Language）</li>
  <li>CAS: 内容アドレス指定ストレージ（Content-Addressed Storage）</li>
  <li>CC: キャッシュコヒーレント（Cache-Coherent）</li>
  <li>ccNUMA: キャッシュコヒーレント不均一メモリアクセス（Cache-Coherent Non-Uniform Memory Access）</li>
  <li>CEGIS: 反例誘導型帰納合成（Counterexample-Guided Inductive Synthesis）</li>
  <li>CENTAUR: IEEE A-SSCC 2025 で報告された超高効率混合精度インメモリ計算アクセラレータ</li>
  <li>CIM: インメモリ計算（Compute-In-Memory）</li>
  <li>CLI: コマンドラインインタフェース（Command-Line Interface）</li>
  <li>CMOS: 相補型金属酸化膜半導体</li>
  <li>CODATA: 国際科学会議データ委員会</li>
  <li>CPU: 中央演算処理装置</li>
  <li>CRAID: 計算 RAID 反証試験ファミリ接頭辞</li>
  <li>CSPRNG: 暗号論的擬似乱数生成器（Cryptographically Secure Pseudorandom Number Generator）</li>
  <li>CXL: Compute Express Link</li>
  <li>DAC: 設計自動化会議（Design Automation Conference）</li>
  <li>DC: 直流（Direct Current）</li>
  <li>DISC: International Symposium on Distributed Computing</li>
  <li>DMA: ダイレクトメモリアクセス（Direct Memory Access）</li>
  <li>DRAM: 動的ランダムアクセスメモリ（Dynamic Random-Access Memory）</li>
  <li>DSA: DeepSeek Sparse Attention</li>
  <li>DSM: 分散共有メモリ（Distributed Shared Memory）</li>
  <li>ECC: 誤り訂正符号メモリ（Error-Correcting Code memory）</li>
  <li>EPFL: スイス連邦工科大学ローザンヌ校（École Polytechnique Fédérale de Lausanne）</li>
  <li>ETH: スイス連邦工科大学チューリッヒ校（Eidgenössische Technische Hochschule Zürich）</li>
  <li>FHE: 完全準同型暗号（Fully Homomorphic Encryption）</li>
  <li>FLOPS: 毎秒浮動小数点演算回数（Floating-Point Operations Per Second）</li>
  <li>FMA: 融合積和演算（Fused Multiply-Add）</li>
  <li>FP16: 16ビット IEEE-754 浮動小数点</li>
  <li>FP32: 32ビット IEEE-754 浮動小数点</li>
  <li>FPGA: フィールド・プログラマブル・ゲート・アレイ（Field-Programmable Gate Array）</li>
  <li>FTO: 実施権（Freedom-to-Operate）特許および先行技術境界</li>
  <li>FUSE: ユーザ空間ファイルシステム（Filesystem in Userspace）</li>
  <li>GB: ギガバイト（Gigabyte）</li>
  <li>GDSII: Graphic Data System II ウェハフォトマスク形式</li>
  <li>GEMM: 一般行列積（General Matrix Multiplication）</li>
  <li>GF: ガロア体・有限素体（Galois Field）</li>
  <li>GGUF: GPT-Generated Unified Format 量子化モデルコンテナ</li>
  <li>GPU: グラフィックス処理装置（Graphics Processing Unit）</li>
  <li>HBM: 高帯域幅メモリ（High Bandwidth Memory）</li>
  <li>HBM2: High Bandwidth Memory 第2世代</li>
  <li>HBM2e: 拡張 High Bandwidth Memory 第2世代</li>
  <li>HC1: Taalas ハードワイヤードマスク ROM Llama 推論プロセッサ</li>
  <li>HPC: 高性能計算（High-Performance Computing）</li>
  <li>HTML: ハイパーテキストマークアップ言語</li>
  <li>HTP: Qualcomm Hexagon Tensor Processor</li>
  <li>HTTP: ハイパーテキスト転送プロトコル</li>
  <li>HVX: Qualcomm Hexagon Vector Extensions</li>
  <li>IEEE: 電気電子技術者協会</li>
  <li>INA238: Texas Instruments 高精度デジタル電力モニタ</li>
  <li>IO: 入出力（Input/Output）</li>
  <li>IOKit: macOS カーネルデバイスドライバフレームワーク</li>
  <li>IP: インターネットプロトコル（Internet Protocol）</li>
  <li>IPC: プロセス間通信（Inter-Process Communication）</li>
  <li>ISA: 命令セットアーキテクチャ（Instruction Set Architecture）</li>
  <li>JSON: JavaScript Object Notation</li>
  <li>KB: キロバイト（Kilobyte）</li>
  <li>KLU: Clark Kent LU 疎直接回路ソルバ</li>
  <li>KV: キー・バリュー注意キャッシュ（Key-Value attention cache）</li>
  <li>LAN: ローカルエリアネットワーク（Local-Area Network）</li>
  <li>LCC: ラグランジュ符号化計算（Lagrange Coded Computing）</li>
  <li>LIQB1: 液体言語 64バイト・バイナリ線形式バージョン1</li>
  <li>LLM: 大規模言語モデル（Large Language Model）</li>
  <li>LP: 線形計画法（Linear Programming）</li>
  <li>LRAT: 線形導出非対称恒真式証明形式（Linear Resolution Asymmetric Tautology）</li>
  <li>LUT: ルックアップテーブル（Lookup Table）</li>
  <li>LUT4: 4ビット・ルックアップテーブル</li>
  <li>M3U: Apple M3 Ultra</li>
  <li>MAC: 積和演算（Multiply-Accumulate operation）</li>
  <li>MB: メガバイト（Megabyte）</li>
  <li>MCP: Model Context Protocol</li>
  <li>MDS: 最大距離分離代数符号（Maximum Distance Separable）</li>
  <li>MEEK: DAC 2025 で報告された異種コアレベル実行検査器</li>
  <li>MICRO: IEEE/ACM International Symposium on Microarchitecture</li>
  <li>MLX: Apple Silicon 配列・機械学習フレームワーク</li>
  <li>MMIO: メモリマップド入出力（Memory-Mapped Input/Output）</li>
  <li>MOESI: Modified-Owned-Exclusive-Shared-Invalid キャッシュコヒーレンスプロトコル</li>
  <li>MOSFET: 金属酸化膜半導体電界効果トランジスタ</li>
  <li>MOSIX: UNIX 用マルチコンピュータ・オペレーティングシステム</li>
  <li>MT: マルチスレッド（Multi-Thread）</li>
  <li>NEON: Arm Advanced SIMD アーキテクチャ拡張</li>
  <li>NPU: ニューラル処理装置（Neural Processing Unit）</li>
  <li>NUMA: 不均一メモリアクセス（Non-Uniform Memory Access）</li>
  <li>NVIDIA: NVIDIA Corporation アクセラレーション計算ベンダ</li>
  <li>OOM: メモリ不足アボート状態（Out-of-Memory）</li>
  <li>OS: オペレーティングシステム（Operating System）</li>
  <li>OSDI: USENIX Symposium on Operating Systems Design and Implementation</li>
  <li>OSS: オープンソースソフトウェア（Open-Source Software）</li>
  <li>PASS: 事前登録反証試験合格</li>
  <li>PD: seL4 保護ドメイン（seL4 Protection Domain）</li>
  <li>PID: プロセス識別子（Process Identifier）</li>
  <li>PMIC: 電源管理集積回路（Power Management Integrated Circuit）</li>
  <li>POSIX: Portable Operating System Interface</li>
  <li>QCM6490: Qualcomm Dragonwing 産業用システムオンチップ</li>
  <li>QF: 限量子なし（Quantifier-Free）</li>
  <li>QNN: Qualcomm Neural Network SDK</li>
  <li>QUIC: UDP ベース多重化暗号化トランスポートプロトコル</li>
  <li>RAID: 独立ディスクの冗長配列（ここでは計算 RAID へ一般化）</li>
  <li>RAIS: 独立サーバの冗長配列（ストレージ/サーバフェイルオーバーアーキテクチャ）</li>
  <li>RAM: ランダムアクセスメモリ（Random-Access Memory）</li>
  <li>RAPL: Running Average Power Limit ハードウェアエネルギーカウンタ</li>
  <li>RDMA: リモートダイレクトメモリアクセス（Remote Direct Memory Access）</li>
  <li>RISC: 縮小命令セットコンピュータ（Reduced Instruction Set Computer）</li>
  <li>RMS: 二乗平均平方根（Root Mean Square）</li>
  <li>ROM: 読み出し専用メモリ（Read-Only Memory）</li>
  <li>RPC: 遠隔手続き呼出し（Remote Procedure Call）</li>
  <li>RRNS: 冗長剰余数系（Redundant Residue Number System）</li>
  <li>RUP: 逆単位伝播（Reverse Unit Propagation）</li>
  <li>RV32G: 32ビット RISC-V 汎用命令セット</li>
  <li>SAT: ブール充足可能性問題（Boolean Satisfiability）</li>
  <li>SC26: 国際高性能計算・ネットワーキング・ストレージ・解析会議 2026</li>
  <li>SDC: 無音データ破損（Silent Data Corruption）</li>
  <li>SGI: Silicon Graphics, Inc.</li>
  <li>SHA: セキュアハッシュアルゴリズム（Secure Hash Algorithm）</li>
  <li>SHM: 共有メモリ（Shared Memory）</li>
  <li>SIGBUS: POSIX バスエラー保護違反シグナル</li>
  <li>SIGSEGV: POSIX セグメンテーション違反フォルトシグナル</li>
  <li>SIMD: 単一命令複数データ（Single Instruction Multiple Data）</li>
  <li>SLA: サービスレベル合意（Service-Level Agreement）</li>
  <li>SLS: シングルレベル・ストア（Single-Level Store）</li>
  <li>SNN: スパイキングニューラルネットワーク（Spiking Neural Network）</li>
  <li>SNR: 信号対雑音比（Signal-to-Noise Ratio）</li>
  <li>SPEF: 標準寄生交換形式（Standard Parasitic Exchange Format）</li>
  <li>SPICE: Simulation Program with Integrated Circuit Emphasis</li>
  <li>SRAM: 静的ランダムアクセスメモリ（Static Random-Access Memory）</li>
  <li>SSCC: IEEE Asian Solid-State Circuits Conference (A-SSCC)</li>
  <li>SSH: Secure Shell プロトコル</li>
  <li>SSI: 単一システムイメージ（Single System Image）</li>
  <li>SWIM: Scalable Weakly-consistent Infection-style Process Group Membership Protocol</li>
  <li>TB: テラバイト（Terabyte）</li>
  <li>TB4: Thunderbolt 4 インターコネクト</li>
  <li>TB5: Thunderbolt 5（80/120 Gbps）インターコネクト</li>
  <li>TCP: Transmission Control Protocol</li>
  <li>TDP: 熱設計電力（Thermal Design Power）</li>
  <li>TFLOPS: 毎秒1兆回浮動小数点演算（Tera Floating-Point Operations Per Second）</li>
  <li>TI: Texas Instruments</li>
  <li>TOPS: 毎秒1兆回演算（Tera-Operations Per Second）</li>
  <li>UC: カリフォルニア大学（University of California）</li>
  <li>UCB: 普遍符号化基底（Universal Coding Basis）</li>
  <li>UIUC: イリノイ大学アーバナ・シャンペーン校（University of Illinois Urbana-Champaign）</li>
  <li>ULP: 最下位桁単位（Unit in the Last Place）</li>
  <li>UMA: 統合メモリアーキテクチャ（Unified Memory Architecture）</li>
  <li>UN: 国際連合（United Nations）</li>
  <li>UNIX: Bell Labs マルチユーザ OS 系譜</li>
  <li>USB: Universal Serial Bus</li>
  <li>USB4: Universal Serial Bus 第4世代</li>
  <li>UTC: 協定世界時（Coordinated Universal Time）</li>
  <li>VFS: 仮想ファイルシステム（Virtual Filesystem）</li>
  <li>VM: 仮想マシン（Virtual Machine）</li>
  <li>WAI: World-Agent Interface</li>
  <li>WAI2: World-Agent Interface バージョン2</li>
  <li>WAIOS: ハードウェア不変オペレーティング基盤（Hardware-Invariant Operating Substrate）</li>
  <li>WAN: 広域ネットワーク（Wide-Area Network）</li>
  <li>WASI: WebAssembly System Interface</li>
  <li>WASM: WebAssembly</li>
  <li>WGSL: WebGPU Shading Language</li>
  <li>WLIQKV01: 分離整数 KV キャッシュ線フレームマジック</li>
  <li>WPP: 世界人口推計（World Population Prospects）</li>
  <li>XNU: macOS ハイブリッドカーネル</li>
  <li>ZC1: ゼロコピー・バージョン1エクステント形式</li>
</ul>

<p class="font-mono text-xs text-brand-slate mb-6">
  保存用印刷版: <a href="/pdfs/computational-raid-liquid-silicon.pdf">HTML-to-PDF</a> · 決定論的およびライブ複数ベンダ領収書（<code>11 / 11</code> ファイル、<code>--verify-replay</code> で SHA-256 検証済み）: <a href="/data/liquid-raid/manifest.json">/data/liquid-raid/manifest.json</a> (<code>sha256: b2d976cf9ce3a85f...</code>) · ライブ3ベンダダイジェスト: <a href="/data/liquid-raid/live-cross-vendor-digests.json">/data/liquid-raid/live-cross-vendor-digests.json</a>
</p>

> **指導原理: 計算アクセスこそが製品である。囲い込みの堀ではない。** 2026年半ばの推計 **`83億100万人`**（`UN WPP 2024`）の背後で、何十億台もの高性能ラップトップ、デスクトップ、ワークステーション、エッジモジュールが遊休状態にあるか単一ベンダのソフトウェア・サイロの奥に閉じ込められており、その一方で集中型データセンターはハードウェア供給ボトルネックとサーバあたり `2.5 kW` の特化構成を背景にフロンティア推論を配給制にしている。Open Interface Engineering は、所有する実機が完全に所有者の手元に留まり、ホストの root 権限ではなくデフォルト拒否のケイパビリティ・サンドボックス（`seL4` 保護ドメインおよび `WASI` カプセル）が唯一のスケジューリング単位となり、かつ競合半導体メーカをまたぐ耐障害実行が力任せの **`5.000×`** ビザンチン複製ではなく代数的検証またはパリティが適用できる箇所で単一実行比 **`1.006×` から `1.503×`** のエネルギーで済むように**計算 RAID（Computational RAID）**を構築する。

---

<div id="abstract" class="anchor-alias" aria-hidden="true"></div>

## 要旨

異種コンピュータを信頼性の高い高スループットプールへ統合する試みは、両極端で繰り返し失敗してきた。透過的単一システムイメージ（`SSI`）カーネルは細粒度ページフォールトやシストリック活性化がパッケージ内配線より `250×` から `14,124×` 遅いローカルエリア・インターコネクトを越えた瞬間に崩壊し、一方で単純なビザンチン耐障害性（`BFT`）は計算エネルギーを `2f + 1` 倍（$f = 2$ で `5.0×`）に膨張させたうえ、`1-4 ULP` のベンダ間浮動小数点ドリフトのもとで完全に破綻する。逆に、暗号学的外部委託（`FHE` や `zkML`）は証明器エネルギーを **$10^3\times$ から $10^5\times$** に跳ね上げ、日常的なプライベート計算の手から届かなくしてしまう。

本研究は **Liquid Silicon のための計算 RAID** を定式化し実証検証する。これは古典的なストレージアレイ冗長概念（`RAID 0`、`RAID 1`、`RAID 5`、`RAID 6`、バックグラウンド `Scrub`、および `Hot Spare` フェイルオーバー）を厳密整数計算射（$H_{\text{proc}} = 0$）上へ写像するケイパビリティ・サンドボックス規律である。合成的な `TDP × 利用率` 近似（`Phase 0` テレメトリ刷新）およびフィクスチャ文字列（`"mill-core-step-canonical"`）を、**3つの物理シリコンアーキテクチャにわたるライブ複数ベンダ・ハードウェア実行（`Phase 1`）**、すなわち **`Apple M3 Ultra`**（`arm64` macOS、`macmon pipe` 経由のルートレス `IOReport`）、**`AMD Ryzen AI Max+ 395`**（`x86_64` Linux、`RAPL` `energy_uj` + `amdgpu` hwmon）、および **`Intel Core i9-13900H`**（`x86_64` Linux、`RAPL` `energy_uj`）へ置き換えたところ、評価した5つのワークロードすべて（`W1` 正準 `(3,4,5)` および持続 `8` 組ピタゴラス Givens バタフライ、`W2` `512×512` `int8`/三値 `GEMM`、`W3` `4096` 規模タイル化 `GEMM`、および `W4` `64` トークン自己回帰デコード）が3社すべてで **100% 同一の `SHA-256` および `BLAKE3` ダイジェスト**を出力する一方、ワークロード形状によってエネルギー勝者が **`4.4×` から `6.0×`** 入れ替わった。仮説あたり **`10,000` 回の決定論的故障注入試行（`H0` から `H4` および負の対照）** において、段階的 `Compare-3 -> 3-of-5` クォーラム（`H0`）は `Always-5` エネルギーを**同種構成で `39.90%` / ジュール順で `72.89%`** 削減し（見逃し故障 `0 / 10,000`）；Reed-Solomon `MDS` 符号化 `GEMM`（`H1`）は `5` 重ミラーエネルギーの **`0.301×` ($K=8, N=12$) および `0.400×` ($K=4, N=8$)** で動作し（見逃されたビザンチンまたは消失破損 `0 / 10,000`）；コミット後秘密シード Freivalds 検査（`H2`）は固定ベクトル Huang-Abraham `ABFT` を欺く（誤受理 `100%`）零空間偽造行列を単一実行比 **`1.0057×`** ($n = 4096$) のエネルギーで **`10,000 / 10,000` (`100%`)** 捕捉し；ケイパビリティサイズ `LP` ストライピング（`H3`）は緩い容量下における `mac-ssi` の `40 -> 22 tok/s` `3` ノード減速を説明するとともに厳しいデッドライン下で均等分割比 **`45.02%` の省エネ（メイクスパン `2.53×` 高速）** を達成し；単一チップ `1.5×` ショック（`H4`）は厳密な $1 + 0.5/N$ プール境界に従い（単一チップ `+50.0%` に対し $N = 5$ で **`+10.00%`**、`100%` ダイジェスト不変）；そして `7` 段階順序付きポリシーコンパイラは **`10,000 / 10,000`** の分岐多いパーサ/コミットカーネルを厳格に `parity_eligible = false` へ振り分ける。

| ラベル | 認識論的およびテレメトリ範囲（`measured_j ⊥ reported_j ⊥ est_j ⊥ unmetered`） |
| :--- | :--- |
| **実測（ライブ・フリート）** | 暗号学的ダイジェスト（`SHA-256` + `BLAKE3`）を伴う再現可能な Open Interface Engineering 実行。本研究におけるハードウェアテレメトリは厳密に `reported_j`（`Apple M3 Ultra` 上の `macmon pipe` 経由 `macOS` ルートレス `IOReport`、`AMD Zen 5` および `Intel Core i9-13900H` 上の `Linux` `powercap` `intel-rapl:0/energy_uj` および `amdgpu` hwmon）に属し、外部 DC シャント `measured_j`（`Jetson Thor` 上の `TI INA238`）、`SPICE` モデル `est_j`、または `unmetered` ソフトウェア再生と合算または混同されることは決してない。 |
| **文献 / 報告値** | 外部著者らが独自のテストベッド上で報告した査読済みシステム、耐障害性、または回路実測値（`uBFT`, `Chop Chop`, `Contagion`, `HeteroMosaic`, `ParaVerser`, `MEEK`, `CENTAUR`, `Occamy`）。 |
| **企業公表値** | ベンダが開示したシリコン仕様、価格、またはラック包絡（`Apple`, `AMD` / `Taalas`, `Marvell` / `Penguin Solutions`）。一次開示が省略している未検証の非公式主張はその旨を明示的に注記する。 |
| **予測値** | 明示されたパラメータに基づく解析的スケーリング境界（`Apple M6` の世代向上率や `UN WPP 2024` の2026年半ば人口分母など）。 |

---

<div id="1-ownership-capability-boundaries-and-forty-years-of-single-system-image-lessons" class="anchor-alias" aria-hidden="true"></div>

## 1. 所有権、ケイパビリティ境界、および単一システムイメージ40年の教訓

<div id="11-why-compute-access-beats-artificial-moatsand-how-private-data-changes-the-cost-equation" class="anchor-alias" aria-hidden="true"></div>

### 1.1 なぜ計算アクセスは人工的な堀に勝るのか、そしてプライベートデータがいかにコスト方程式を変えるか

計算オーケストレーションをプロプライエタリな地代徴収レイヤとして扱うことは、クラウドロックインの中核的過ちを繰り返すものである。ユーザはハードウェアとプライベート文脈双方の保管権を放棄し、バッチエンドポイントを借り戻すことになる。Liquid Silicon アーキテクチャのもとでは、**計算アクセスこそが製品であり、堀ではない**。

1. **所有する実機は現地所有者の主権下に留まる。** 家庭、研究室、企業、あるいは市民プールへの参加によって、root 認証情報や環境的 `POSIX` ファイルシステム可視性が譲渡されることは一切ない。各参加者は即時の単独取り消し権（`revoke_cdt_and_zeroize`）を保持する。
2. **デフォルト拒否のケイパビリティ・サンドボックスが唯一のスケジューリング単位である。** 仕事は有界の `64` バイト `LIQB1`（[`/papers/liquid-language/`](/papers/liquid-language/)）または `WAIOS-SLS-ZC1`（[`/papers/liquid-silicon/`](/papers/liquid-silicon/)）射としてのみ到着し、`seL4` 保護ドメイン（入力エクステント上の `perms = "r"`、環境ネットワークソケットゼロ）または決定論的 `wasm32-wasip1` カプセル内で実行される。
3. **率直なプライベートデータ熱力学（`$10^3\times$-$10^5\times$` の暗号学的税金 対 `~1.01×` 現地検証ファースト）。** 入力が公開されているか、あるいは所有者の信頼できるローカルフリート（スタジオの Mac と Linux ワークステーション群など）内で共有されている場合、仕事は `MDS` パリティや段階的クォーラムを介してノード間へ自在にシャードされる。一方、入力が機密性の高い個人情報、臨床データ、または `BCI` 感覚状態（[`/papers/sensory-channel-collapse-bci-intent/`](/papers/sensory-channel-collapse-bci-intent/)）を含む場合、信頼できない第三者ノードへ生のシャードを外部委託すれば平文が漏洩し、密な `GEMM` を完全準同型暗号（`FHE`）やゼロ知識機械学習証明（`zkML`）で包めばエネルギーとレイテンシが **$10^3\times$ から $10^5\times$** 膨張する [1]。計算 RAID はこの境界を隠蔽せず明言する。すなわち、プライベートなワークロードは所有者管理下の実機（`CAS` 経由で取得した公開重みまたは公開 Mill Core を使用）に留め、信頼できないピア上で `10,000×` の証明器ジュールを燃やすのではなく、局所 `~1.01×` Freivalds スクラブまたは信頼済みエンクレーブのケイパビリティ隔離に依存する。

<div id="12-historical-audit-nine-single-system-image-ssi-and-pool-architectures-19852026" class="anchor-alias" aria-hidden="true"></div>

### 1.2 歴史的監査：9つの単一システムイメージ（`SSI`）およびプールアーキテクチャ（`1985-2026`）

分散計算プールを設計する前に、50年にわたるオペレーティングシステムの歴史と誠実に向き合わなければならない。汎用ケーブル越しに別々のコンピュータへ均一なナノ秒 RAM を共有しているかのように振る舞わせようとしたシステムはことごとく同じ物理の壁に激突し、生き残ったシステムはいずれも明示的な結合境界を尊重していた。

| システムと時代 | アーキテクチャ機構 | 成功した領域 | 停滞した理由または物理的境界の所在 |
| :--- | :--- | :--- | :--- |
| **`MOSIX`** (`1985-2018`) [2] | カーネルレベルの透過的 UNIX/Linux プロセスマイグレーション（`fork` + 動的負荷分散） | 粗粒度の CPU 負荷バッチプロセスを大学クラスタ間で円滑に移行 | 共有メモリスレッド、`mmap` 領域、GPU コンテキスト、および活性 `IPC` ソケットがプロセスをホームノードに固定した |
| **`Sprite`** (`UC Berkeley`, `1988`) [3] | 共有ネットワークファイルシステム + 遊休デスクトップワークステーションへのプロセス退避/移行 | 高速なリモートファイルキャッシュにより遊休ワークステーション計算サイクルを回収 | すべてのリモートシステムコールがホームワークステーションへ転送され、I/O 負荷時にコーディネータボトルネックを生じた |
| **`Amoeba`** (`1990`) [4] | マイクロカーネル + 暗号学的ケイパビリティオブジェクト + 共有ラックプロセッサプール | 明快なケイパビリティセキュリティ（`port + rights + random check field`）と高速 `RPC` | `POSIX` アプリケーションの放棄が必要であり、ゼロコピー・アクセラレータメモリや代数的故障符号化を欠いた |
| **`Plan 9`** (`Bell Labs`, `1990-1995`) [5] | `9P` 越しにリモート `CPU`、ストレージ、デバイスサーバをマウントするプロセス単位名前空間 | 分散を明示的に保つことで Linux 名前空間や `WASI` へ概念的に生き残った | サブカーネルテンソル・シャーディング、GPU ワーキングセット計画、またはビザンチン・シリコン検証は試みなかった |
| **`Kerrighed` / `OpenSSI`** (`2001-2010`) [6] | 完全な単一 Linux カーネル幻想（`PID`、`IPC`、ソフトウェアページフォールト `DSM`） | 未改変のマルチプロセススクリプトを1台の仮想マシンとして実行 | 深い Linux カーネルパッチの激しい変動と、イーサネット越しの `4 KB` ページフォールト・ピンポン（`false sharing`）で崩壊 |
| **`SGI Altix`** (`NUMAlink`, `2003-2011`) | 数百ソケットにまたがるプロプライエタリなハードウェアキャッシュコヒーレント `ccNUMA` ファブリック | `HPC` 共有メモリコード向けのサブマイクロ秒リモートキャッシュラインロード | 極めて高い独自ファブリックコストと**障害封じ込めゼロ**：1つの回復不能 `ECC` またはカーネル障害がマルチラック `SSI` 全体を停止させた |
| **`HTCondor`** (`1988-現在`) [7] | ClassAd ケイパビリティマッチング + 遊休マシン上でのジョブ全体チェックポイント/移行 | 粗粒度の独立ジョブにおいて国立研究所で `38` 年の本番長期運用 | ジョブ全体（`分-時間`）をスケジュールし、サブ秒の対話型推論や符号化行列タイルは扱わない |
| **`BOINC`** (`2004-現在`) [8] | 冗長マルチホスト複製（`Compare-2/3`）を用いる惑星規模ボランティアプール | 数百万ホストにわたる非信頼民生ハードウェア・プーリングを実証 | 並列分割容易なタスクに限定され、IEEE-754 浮動小数点差異により曖昧な場当たり的検証器（`homogeneous redundancy`）を強いられた |
| **`mac-ssi`** (`OpenIE`, `2026`, `実測`) | `ssi run` 全プロセスディスパッチ；`ssi serve` Metal ワーキングセット・シャード計画器（`75%-93%` `RAM`）；`ssi-memory` `SIGBUS` `MOESI` `DSM`；`g52` 単一ノード Metal エンジン | `608 GB` `4`-Mac プール；`120B-Q3` で **`40 tok/s`（`1` ノード `M3 Ultra`）** 対 `22 tok/s`（`3` ノード）；`MOESI` `DSM` ハードウェア検証済み **`177 MB/s`**；`g52` `DSA` 単一ノードカーネル速度 | `1` ノード内に収まる `66 GB` モデルを `3` ノードへシャードすると **`45%` 減速（`40 -> 22 tok/s`）** すること、および `177 MB/s` `TCP` `DSM` が `2.5 TB/s` `UltraFusion` より **`14,124×` 下位** にあることを実証 |

歴史的審判は明白である。**`mac-ssi` の `g52` 単一ノード Metal エンジンと `ssi run` 粗粒度配置が成功するのは `Plan 9`、`HTCondor`、`BOINC` が成功したのと全く同じ物理的理由によるものであり、1ノード常駐モデルの単純な3ノードパイプライン・シャーディングが減速するのは `Kerrighed` ページフォールト `DSM` が失速したのと全く同じ理由によるものである。** インターコネクト物理学は、`10 GB/s` のケーブルを `2,500 GB/s` のシリコンとして扱うことを禁じている。

---

<div id="2-computational-raid-matrix-granularity-boundaries-and-freedom-to-operate" class="anchor-alias" aria-hidden="true"></div>

## 2. 計算 RAID 行列、粒度境界、および実施権（FTO）

<div id="21-mapping-storage-raid-onto-exact-ring-computational-morphisms" class="anchor-alias" aria-hidden="true"></div>

### 2.1 ストレージ RAID の厳密環計算射への写像

古典的なストレージ RAID（Patterson, Gibson, and Katz, 1988 [9]）は、単一の高価なメインフレームディスクを、明示的なストライピング、ミラーリング、パリティ、およびスクラビング規則に支配された汎用ドライブ配列へ置き換えた。RAID を受動的なバイトブロックから能動的な**計算射** $y = F(x)$ へ一般化するには、Liquid Silicon（[`/papers/liquid-silicon/`](/papers/liquid-silicon/)）で確立された1つの基礎的前提、すなわち独立したシリコンベンダが同一入力に対してビット完全一致出力を発行するための**厳密整数/有理数環（$H_{\text{proc}} = 0$）**が必要となる。ひとたび $H_{\text{proc}} = 0$ が成立すれば、6つの異なる**計算 RAID** レベルが現れる（`図1`）。

| 計算 RAID レベル | ストレージ対応物 | $H_{\text{proc}} = 0$ 射上の計算機構 | ビザンチン / 遅延ノード耐性 | 公称計算エネルギー（対 `1×` 単一実行） | 適格カーネルクラス |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **`RAID 0`** · *ケイパビリティ `LP` ストライプ* | ブロックストライピング | 線形計画 $\min \sum x_i (e_{\text{comp},i} + e_{\text{move},i})$ s.t. $x_i / r_i \le D$ により独立タイル/バッチ $x_i$ を分割 | $f = 0$（デッドラインおよびメモリ溢れ加速器；`Scrub` または `RAID 5` と併用） | 局所 `1.00×`；厳しい $D$ 下で `1.05×`（均等分割比 `45.0%` 削減） | データ並列タイル、バッチプレフィル、または単一ホストワーキングセット超過モデル（$W_{\text{mem}} > M_1$） |
| **`RAID 1`** · *段階的クォーラム* | ディスクミラーリング | 異なる3ベンダ間で `Compare-3` を実行；ダイジェスト不一致時のみ `3-of-5`（`resolve_bft_quorum_5`）へ段階上昇 | $f = 2$ の任意/共謀ビザンチン故障を修復（`2f + 1 = 5` プール） | **`3.005×`**（`5.0×` `Always-5` 比で同種 `39.9%` / **異種 `72.9%`** 削減） | 分岐多いパーサ、`SAT`/`LRAT` ゲート、`seL4` コミットを含む全決定論的カーネルで**普遍的** |
| **`RAID 5`** · *`MDS` 符号化パリティ* | 単一/多重パリティストライプ | $\mathbb{F}_{2^{61}-1}$ 上の組織的 Reed-Solomon / Cauchy `MDS` 行ブロック符号化 $N = K + 2f$ [10, 11] + Berlekamp-Welch 復号 [12] | `0` リトライで $f$ 個の未知ビザンチン破損**または** $2f$ 個の遅延ノード消失を修復 | $f = 2$ において **`1.503×`** ($K=8,N=12$) から **`2.002×`** ($K=4,N=8$) | 線形および双線形作用素（`int8` / 三値 `GEMM`、畳み込み、`KV` 射影；$\deg = 1$） |
| **`RAID 6`** · *Lagrange `LCC`* | 二重/一般化多項式パリティ | $N \ge (K-1)\deg + S + 2A + 1$ 点で次数 $\deg$ の多項式 $F$ を評価する `Lagrange Coded Computing` [13] | $A$ 個のビザンチン敵対者**および** $S$ 個の遅延ノードを同時に修復 | $K=4, \deg=2, A=2, S=0$ ($N = 11$) で **`2.750×`** | 有界次数多項式カーネル（$\deg = 2$ 二次ノルム/双線形形式；$\deg \ge 3$ で `RAID 1` へ切替） |
| **`Scrub`** · *秘密シード Freivalds* | バックグラウンド媒体スクラブ | 単一ワーカーが $C = AB$ を計算；検証器が $2f+1$ 個のコミット後秘密シードに対し $A(Br^{(t)}) \equiv Cr^{(t)} \pmod{2^{61}-1}$ を検査 [14] | 確率 $1 - (2^{61}-1)^{-(2f+1)}$ で**あらゆる**偽造行列を捕捉し、失敗時に段階上昇 | $p_{\text{fault}} = 10^{-3}$ で **`1.0057×`** ($n = 4096$) から **`1.031×`** ($n = 512$) | 非対称な計算重・検証軽タスク（`GEMM`、`SAT`->`LRAT`、合成->`CEGIS` 証人検査） |
| **`Hot Spare`** · *`CAS` 再生と盾* | 待機予備ドライブ再構築 | 内容アドレス指定 `BLAKE3` `WAIOS-SLS-ZC1` エクステント（`2.92 ns` バインド）+ $1 + (\alpha - 1)/N$ 異種プール置換 | `ARM64` と `x86_64` ノード間の即時状態レス・フェイルオーバー | 待機計算 `0`；`1 + 0.5/N` フリート分散シールド | 無状態/チェックポイント化 Mill Core、固化 `SLS` スキル、および分離 `WLIQKV01` キャッシュ |

![図1：計算 RAID 分類体系、エネルギー倍率、および4段階実行粒度](/figures/computational-raid/raid-compute-taxonomy-and-granularity.svg)

<div id="22-four-level-coupling-granularity-principle-instruction--kernel--function--program" class="anchor-alias" aria-hidden="true"></div>

### 2.2 4段階結合粒度原理（`命令 / カーネル / 関数 / プログラム`）

計算 RAID プリミティブが勝利するか劣化するかを支配するのは、4つの物理粒度にわたる算術仕事量対インターコネクト転送量の比である。

1. **レベル1: 命令 / キャッシュライン / ページフォールト `DSM`（`< 1 ns` 計算対 `10-200 µs` 配線フォルト）：** `Apple M3 Ultra` はパッケージ内 `UltraFusion` インターポーザ越しに **`2,500 GB/s`**（`2.5 TB/s`）でデータを移動する。直結 `Thunderbolt 5`（`TB5`）ケーブルは `80 Gbps`（**双方向各 `10 GB/s`**、すなわち **`250×` の帯域幅の崖**）、`USB4`（`30 Gbps`）は **`3.75 GB/s`**（`667×` の崖）、そして `mac-ssi` の `IP`/`TCP` 越し `SIGBUS` `MOESI` ページフォールト `DSM` は **`177 MB/s`**（**`UltraFusion` の `14,124×` 下位**）しか出ない。したがって命令レベルの耐障害性は、ネットワークソケット越しではなく `6` チャネル `RRNS` 法 $\{241, 247, 251, 253, 255, 256\}$（[`/papers/liquid-silicon/`](/papers/liquid-silicon/)）を介して厳密にオンダイに属する。
2. **レベル2: 粗粒度作用素カーネル（`n >= 4096` `GEMM` タイルまたは容量溢れレイヤ）：** $n \times n$ の `GEMM` は $3n^2$ バイト上で $2n^3$ 演算を実行する（$O(n)$ 算術強度）。モデルがすでに単一ホストの GPU ワーキングセット内に収まっている限り `TB5` や `USB4` 越しのシャーディングは速度とエネルギーを失うが（`mac-ssi` `120B-Q3` `40 -> 22 tok/s`）、**メモリ容量が溢れる**（$W_{\text{mem}} > M_1$、例えば `608 GB` にわたる `400B-600B` モデル）か、あるいは**厳しいレイテンシデッドライン**（$D < W / r_1$）が `Scrub`（`Freivalds`）または `RAID 5`（`MDS` パリティ）を伴う並列タイルスループットを要求する場合には決定的に勝利する。
3. **レベル3: ケイパビリティ関数 / スキル射（`LIQB1` / `WAIOS-SLS-ZC1` サンドボックス）：** `seL4` 保護ドメインまたは `WASI` カプセル内で実行される自己完結射（`64 B` から `256 KB` 入力、`32 B` `BLAKE3` 領収書）は、`RAID 1` 段階的クォーラム、$K = 4$ 投機的継続、および `Hot Spare` 異 ISA 再生にとって**主たるスイートスポット**を成す。
4. **レベル4: プログラム全体 / バッチ作業単位（`ssi run`, `HTCondor`, `BOINC`）：** 実行途中のネットワークバリアがゼロであり、最小エネルギーの遊休ホストへのジョブ全体配置はインターコネクト・オーバーヘッドをほぼゼロに抑える。

<div id="23-freedom-to-operate-fto-boundary-storageserver-rais-vs-algebraic-coded-compute" class="anchor-alias" aria-hidden="true"></div>

### 2.3 実施権（`FTO`）境界：ストレージ/サーバ `RAIS` 対 代数的符号化計算

明確な技術的・法的境界線が、ストレージ/アプライアンス・サーバ冗長性と代数的計算 RAID とを隔てている。

- **ストレージおよび仮想サーバアプライアンス冗長性（`RAIS`）：** *Deeply Human Inc.* に譲渡された登録特許 `US 12,710,880 B2` および継続出願 `US 2026/0377069 A1`（「Redundant Array of Independent Servers」）は、ディスクレベル RAID のハードウェア/ストレージ・フェイルオーバー代替として、ネットワーク接続されたサーバアプライアンス間にわたり**保存されたデータブロック、仮想サーバ状態ボリューム、およびストレージコントローラ・パリティストライプ**を分散・再構築することを扱っている。
- **厳密環射上の代数的計算 RAID：** 本研究のいずれのプリミティブも、受動的なディスクボリュームや仮想マシンブロックイメージをストライピングしない。代わりに計算 RAID は、**数十年にわたるパブリックドメインの数理計算機科学**に直接立脚している。すなわち、乱択多項式恒等性行列検証（`Freivalds`, `1979` [14]）、有限体多項式補間および誤り位置特定復号（`Reed & Solomon`, `1960` [10]; `Berlekamp & Welch`, `1986` [12]）、行列チェックサム `ABFT`（`Huang & Abraham`, `1984` [15]）、MDS 符号化分散線形代数（`Lee et al.`, `2018` [11]）、`Lagrange Coded Computing`（`Yu et al.`, `2019` [13]）、および形式検証済みケイパビリティマイクロカーネル（`seL4`, `Klein et al.`, `2009` [16]）である。`BLAKE3` 領収書検証とランダウアー・エネルギースケジューリングを伴う無状態ケイパビリティ有界射上で動作することは、先行技術に根ざした直交的な数理領域を占めている。

---

<div id="3-thermodynamic-selection-rule-crossover-inequalities-and-the-7-step-policy-compiler" class="anchor-alias" aria-hidden="true"></div>

## 3. 熱力学的選択規則、交差不等式、および7段階ポリシーコンパイラ

<div id="31-landauer-multiple-objective-equations-12-and-three-exact-crossover-inequalities" class="anchor-alias" aria-hidden="true"></div>

### 3.1 ランダウアー倍数目的関数（`式 1-2`）と3つの厳密交差不等式

任意のヒューリスティックなしに耐障害スキームを順位付けするため、目標故障/遅延ノード契約 $(f, S)$ および機密境界 $\mathcal{C}$ を満たす各候補スキーム $s$ には、`CODATA 2022` 室温（`300 K`）熱力学的ビットコミットメント下限（$k_B T_{\text{amb}} \ln 2 = 2.870979\text{ zJ/bit}$）[17] に対する無次元の**ランダウアー倍数** $\Lambda_s$ による価格が付けられる。

$$
\Lambda_s = \frac{E_s}{B \cdot k_B T_{\text{amb}} \ln 2} \tag{1}
$$

ここで $B$ は呼び出し元へコミットされる有効出力ビット数、$E_s$ は単一の同質テレメトリクラス（`measured_j`、`reported_j`、または `est_j`）内におけるスキーム $s$ の総期待エネルギーを表す。許容未検出故障上限 $\varepsilon_{\text{accept}}$ およびレイテンシデッドライン $D$ を満たす有効スキーム群 $\mathcal{S}_{\text{valid}}(f, S, \mathcal{C})$ のうち、最適スキーム $s^*$ は次を解く。

$$
s^* = \arg\min_{s \in \mathcal{S}_{\text{valid}}(f, S, \mathcal{C})} \Lambda_s \quad \text{subject to} \quad P_{\text{undetected}}(s) \le \varepsilon_{\text{accept}}, \quad T_{\text{makespan}}(s) \le D \tag{2}
$$

式 `(2)` を評価すると**3つの閉形式交差不等式**（`/data/liquid-raid/policy-compiler-and-landauer.json`）が得られる。

1. **不等式1: 安価な非対称検証が存在するとき、検証ファースト（`Scrub`）は符号化パリティ（`RAID 5`）を支配する。**
   $$E_{\text{single}} + (2f + 1)E_{\text{verify}} + p_{\text{fault}} E_{\text{recover}} < \frac{K + 2f}{K} E_{\text{single}} + E_{\text{encode}} + p_{\text{fault}} E_{\text{decode}}$$
   $n = 4096$、$f = 2$、$p_{\text{fault}} = 10^{-3}$ の $n \times n$ `GEMM` において、$(2f+1) = 5$ 回の Freivalds 検査は $\frac{15}{4096} E_{\text{single}} = 0.00366 E_{\text{single}}$ に期待回復コスト $0.002 E_{\text{single}}$ を加えた **`1.0057×`** となり、$K = 8, N = 12$ `MDS`（`1.503×`）を **`33.1%`**、静的 `5` 重ミラーリング（`5.000×`）を **`79.89%`** 上回る。
2. **不等式2: 検証が再評価を要し、かつ多項式次数 $\deg$ が小さいとき、符号化パリティ（`RAID 5` / `RAID 6` `LCC`）は段階的ミラー（`RAID 1`）を支配する。**
   $$\frac{(K - 1)\deg + S + 2f + 1}{K} E_{\text{single}} + E_{\text{codec}} < \Bigl(3 + 2\bigl(1 - (1 - p_{\text{fault}})^3\bigr)\Bigr) E_{\text{single}}$$
   劣三次検証器が存在しない場合（たとえば出力検査が全評価に等しい行列ベクトルストリームや多層多項式ブロック）、線形 `MDS`（$\deg = 1, S = 0, f = 2 \implies (K+4)/K = 1.50\times\text{-}2.00\times$）および二次 `LCC`（$\deg = 2, K = 4, f = 2 \implies 11/4 = 2.75\times$）は `Compare-3 -> 5`（`3.005×`）を凌駕する一方、三次以上の多項式（$\deg \ge 3 \implies 14/4 = 3.50\times > 3.005\times$）および非多項式分岐は **`RAID 1` 段階的ミラー** へ交差する。
3. **不等式3: ケイパビリティ `LP` ストライピング（`RAID 0`）は容量溢れまたは厳しいデッドライン時にのみ発動する。**
   $$\text{Stripe to node } i > 1 \iff \bigl(W_{\text{mem}} > M_1\bigr) \;\lor\; \left(\frac{W}{r_1} > D\right), \quad x^* = \arg\min_{x \ge 0} \sum_{i=1}^{m} x_i (e_{\text{comp},i} + e_{\text{move},i}) \;\;\text{s.t.}\;\; \frac{x_i}{r_i} \le D,\; \sum_{i=1}^{m} x_i = W$$
   $\sum_i (x_i / W)(e_{\text{comp},i} + e_{\text{move},i}) \ge \min_i e_{\text{comp},i}$ であるため、ノード $1$ がすでに最小の $e_{\text{comp},1}$ を持ちデッドライン $D$ を満たしているときに $e_{\text{move},i} > 0$ のリモートリンク越しにストライピングしても、無制約エネルギーが低下することは**決してない**。

<div id="32-seven-step-ordered-policy-compiler-contract---energy---latency---supply" class="anchor-alias" aria-hidden="true"></div>

### 3.2 7段階順序付きポリシーコンパイラ（`Contract -> Energy -> Latency -> Supply`）

ランタイムはすべての `.liq` または `WAIOS-SLS-ZC1` カーネル記述子を、厳密な優先順位（**`1. 契約とケイパビリティ -> 2. エネルギー -> 3. レイテンシ -> 4. 供給`**）を強制する決定論的 `7` 段階辞書式パイプラインに通してコンパイルする。

1. **ステップ1（`契約 / ケイパビリティゲート`）：** 明示的な `seL4` `CapDL` または `WASI` 資源境界を検証し、環境 `POSIX` 権限を即座に拒否する（`admitted = false`）。
2. **ステップ2（`厳密環決定論性ゲート`）：** $H_{\text{proc}} = 0$ を検査する。`ULP` 結合性ドリフトを伴う浮動小数点カーネルは厳密なベンダ横断ハッシュ投票を使用できないため、単一アーキテクチャ実行または区間境界へ固定される（[`/papers/numeric-regime-reconciliation/`](/papers/numeric-regime-reconciliation/)）。
3. **ステップ3（`機密性ゲート`）：** 入力がプライベート/機密タグを持つ場合、非信頼外部シャーディングを禁止する。明示的な `FHE`/`zkML` 予算（$10^3\text{-}10^5\times$）が承認されない限り、現地所有実機の `Scrub`（`~1.01×`）を選択する。
4. **ステップ4（`代数的線形性およびパリティ適格性ゲート`）：** AST 分岐エントロピーと多項式次数を検査する。データ依存分岐（`if`、クランプ、ルックアップテーブル制御流、トークナイザマージ、`SAT`/`LRAT` ステップ）はすべて **`parity_eligible = false`** を強制し、`RAID 5` と `RAID 6` を無条件に除外する。
5. **ステップ5（`ランダウアーエネルギー最小化`）：** ステップ 1-4 を通過した全スキームから $\Lambda_s$ を最小化する $s^*$ を選択する（`Scrub` $<$ `MDS` $<$ `deg-2 LCC` $<$ `段階的 Compare-3->5` $<$ `静的 Always-5`）。
6. **ステップ6（`デッドライン LP ストライピング`）：** 不等式3（`solve_capability_lp`）を解き、$D$ と $M_i$ が閉じるまで $e_{\text{comp},i} + e_{\text{move},i}$ の昇順にのみリモートノードを起動する。
7. **ステップ7（`複数ベンダ供給およびホットスペア多様性`）：** 相関したマイクロアーキテクチャ・エラッタや単一チップ供給ショックがプールを損なわないよう、独立したクォーラムスロットに異なるシリコンベンダ（`Apple`, `AMD`, `Intel`, `NVIDIA`, `Qualcomm`）を割り当てる。

---

<div id="4-live-three-vendor-hardware-execution-phase-0-telemetry--phase-1-digests" class="anchor-alias" aria-hidden="true"></div>

## 4. ライブ3ベンダ・ハードウェア実行（`Phase 0` テレメトリと `Phase 1` ダイジェスト）

<div id="41-replacing-tdp--utilization-phase-0-and-fixture-strings-phase-1-on-live-fleet-metal" class="anchor-alias" aria-hidden="true"></div>

### 4.1 ライブ・フリート実機上での `TDP × 利用率`（`Phase 0`）およびフィクスチャ文字列（`Phase 1`）の置換

従来の予備的なクラスタ推計は多くの場合、`TDP × 利用率` でエネルギーを近似し、`ucb-silicon` 内の独立 `#![no_std]` クォーラム結合子を確定論的フィクスチャ文字列（`"mill-core-step-canonical"`）上で試験していた。この両方のギャップを同時に埋めるため：

- **`Phase 0`（ルートレス・ハードウェアカウンタ・テレメトリ）：** `macOS arm64` 上では、本ハーネスは `macmon pipe` を介して `100 ms` の `IOReport` ハードウェアエネルギー・テレメトリをルートレスでストリーミングする（`chip_power`, `cpu_power`, `gpu_power`, `sys_power` -> `reported_j`）。`Linux x86_64` 上では、カーネル実行前後の正確なハードウェアパッケージ・マイクロジュールカウンタを `/sys/class/powercap/intel-rapl:0/energy_uj` から読み取り、あわせて `25 ms` の `/sys/class/hwmon/*/power1_average` `amdgpu` テレメトリ（`reported_j`）を取得し、終了時に `/tmp` 内のすべての一時コンパイル成果物を削除する。
- **`Phase 1`（ライブ3ベンダ `W1`-`W4` 実行およびクォーラム）：** `2026-12-03 UTC` において、同一の C11 整数カーネル（`-O3`、`Apple clang 21.0.0` 上のネイティブ `ARM64 NEON` 対 `Ubuntu clang 21.1.8` 上の `x86_64 AVX2`）を、`SSH` 経由で競合する3つのシリコンベンダの3台の物理マシン上でライブ実行した（`/data/liquid-raid/live-cross-vendor-digests.json`）。
  1. **ベンダ1（`Apple`）：** `Mac-Studio-M3-Ultra-256GB.local`（`Darwin 27.2.0 arm64`、**`Apple M3 Ultra`**、`256 GiB` `UMA`）。
  2. **ベンダ2（`AMD`）：** `framework-128gb-0001`（`Linux 7.0.0-44-generic x86_64`、**`AMD Ryzen AI Max+ 395 w/ Radeon 8060S`**、`128 GiB`）。
  3. **ベンダ3（`Intel`）：** `djc-asus-rog`（`Linux 7.0.0-43-generic x86_64`、**`13th Gen Intel Core i9-13900H`**）。

| ライブワークロード（`Phase 1`） | `Apple M3 Ultra` (`arm64` `IOReport` `reported_j`) | `AMD Ryzen AI Max+ 395` (`x86_64` `RAPL` `reported_j`) | `Intel Core i9-13900H` (`x86_64` `RAPL` `reported_j`) | ライブ3ベンダ同一 `BLAKE3` & `SHA-256`（`0` ビットドリフト） |
| :--- | :--- | :--- | :--- | :--- |
| **`W1` 正準 `(3,4,5)` バタフライ** (`dim = 4096`, `12` 層, `32 KB`) | **`0.027 ms`** (`0.0028 J` `reported_j`) | `0.095 ms` (`0.0888 J` `reported_j`) | `0.075 ms` (`0.1182 J` `reported_j`) | `BLAKE3`: `bd46d6925ab260c7...` · `SHA-256`: `e9a284015ea76a99...` (**3/3 + Python 完全一致**) |
| **`W1` 持続 `8` 組バタフライ** (`dim = 4096`, `25,000` 連鎖パス) | **`906.69 ms`** (**`99.31 J`**, `3.97 mJ/pass`) | `5,737.56 ms` (`331.15 J`, `13.25 mJ/pass`) | `5,509.07 ms` (`307.61 J`, `12.30 mJ/pass`) | `BLAKE3`: `8211a656f4e2e71d...` · `SHA-256`: `572ddcff86c5ac60...` (**3/3 完全一致**) |
| **`W2` `Int8 × 三値 GEMM`** (`n = 512`, `160` パス, `1.05 MB`) | **`360.31 ms`** (**`37.65 J`**, **`0.235 J/GEMM`**) | `2,822.83 ms` (`224.79 J`, `1.405 J/GEMM`) | `3,092.31 ms` (`105.98 J`, `0.662 J/GEMM`) | `BLAKE3`: `b65079d3e187634f...` · `SHA-256`: `97727dd81e7eefdd...` (**3/3 完全一致**) |
| **`W3` タイル化 `Int8 × 三値 GEMM`** (`512 × 4096 × 4096` タイル, `2` パス, `8.39 MB`) | **`391.41 ms`** (**`37.33 J`**, **`18.66 J/tile`**) | `2,129.22 ms` (`130.59 J`, `65.30 J/tile`) | `2,478.74 ms` (`109.73 J`, `54.86 J/tile`) | `BLAKE3`: `b607557df922a974...` · `SHA-256`: `f15262d9b22491bf...` (**3/3 完全一致**) |
| **`W4` `64` トークン Mill-Core デコード** (`d = 512`, `vocab = 4096`, `120` ストリーム = `7,680` tok) | `8,981.39 ms` (`922.39 J`, `120.1 mJ/tok`) | `5,761.30 ms` (`363.51 J`, `47.3 mJ/tok`) | **`5,167.70 ms`** (**`209.30 J`**, **`27.3 mJ/tok`**) | `BLAKE3`: `18db1da15ca03b7f...` · `SHA-256`: `de87a83f8651ec3a...` (**3/3 完全一致**, トークン `[8,7,7,0,0,9,8,12...]`) |

2つの実証結果が直ちに際立つ（`図2`）。

1. **実機3ベンダ `3-of-4` ($f = 1$) および `3-of-5` ($f = 2$) クォーラム閉包（`10,000 / 10,000` 試行）：** `Apple`、`AMD`、および `Intel` が5つのワークロードすべてにわたって独立に同一の `256` ビットダイジェストを生成する（さらに `W1` は独立した純粋 Python 参照実装とレーン単位で一致する：`[497, 2661, -3975, 12552, -44752, -1273, -17272, 71496]`）ため、これら3つのライブ物理ベンダダイジェストを直接 `resolve_bft_quorum_4`（`3` ライブベンダ + `1` ビザンチン故障）および `resolve_bft_quorum_5`（`3` ライブベンダ + `2` 同時共謀または独立ビザンチン故障）へ供給すると、ランダムなスロット置換 **`10,000 / 10,000` (`100.0%`)** を修復する一方、`2-of-4` 分裂および `2-of-5` 3重故障侵害の `100%` を拒否する。
2. **ピーク `TOPS` がワークロード形状を横断して破綻するライブ証明：** `Apple M3 Ultra` は SIMD ベクトル化可能な `GEMM` および `4096` 幅バタフライワークロード（`W1`-`W3`）を、ウォール速度で **`5.4×` から `7.8×`**、`reported_j` の低さで **`3.3×` から `6.0×`**（`W2` で `0.235 J` 対 `1.405 J`）支配する。ところが `W4`（`64` ビット切り捨て整数除算に律速される厳密に単一コア直列の自己回帰ループ）においては、高ブースト `x86_64` コア（`Intel Core i9-13900H` が **`209.30 J`**、`AMD Ryzen AI Max+ 395` が **`363.51 J`**）が、`1` 本のスカラー・スレッドのために `32` コア `256 GB` `UMA` パッケージを起床し続けて `~102.7 W` のチップ電力を消費する `M3 Ultra`（`922.39 J`）を、`reported_j` の低さで **`4.41×` および `2.54×`** 上回る。ピーク `TOPS` ではなく、ライブのワークロード索引付き `reported_j` / `measured_j` テーブルのみが、`W3` と `W4` の双方を真のエネルギー最小点へ誘導できる。

![図2：ライブ3ベンダ・ハードウェアビット同一性領収書および H0-H4 故障注入ベンチマーク](/figures/computational-raid/live-cross-vendor-quorum-and-falsifiers.svg)

---

<div id="5-falsifiable-evaluation-h0h4-and-negative-control-10000-trials-each" class="anchor-alias" aria-hidden="true"></div>

## 5. 反証可能評価：`H0`-`H4` および負の対照（各 `10,000` 試行）

`scripts/liquid-raid/run_computational_raid_experiments.py` 内の各仮説（`master_seed = 20261203`、スキームあたり `10,000` 試行、`--verify-replay` による決定論的再生検証済み）は具体的な定量的ゲートを検証する。

<div id="51-h0-escalating-mirror-compare-3---escalate-5-vs-always-5" class="anchor-alias" aria-hidden="true"></div>

### 5.1 `H0` 段階的ミラー（`Compare-3 -> Escalate-5` 対 `Always-5`）

`5` ベンダプール上の $f = 2$ ビザンチン脅威モデルのもとでは、共謀した2つのビザンチンノードが偽造ダイジェストで合意し得るため、最初に `2` レプリカのみを実行することは共謀に対して安全ではない。**`3` つの独立ベンダノード（`Compare-3`）** を実行すれば鳩の巣原理によりその抜け穴は塞がれる。すなわち、`5` ノードプール内で故障しているのが最大 $f = 2$ ノードであれば、全会一致した任意の `3` ノードには少なくとも $3 - 2 = 1$ 個の誠実ノードが含まれ、`3` 者全会一致の合意は誤受理なしに厳密となる。Stage 1 で不一致を観測した場合にのみ、コーディネータはノード `4` と `5` を起床させて `resolve_bft_quorum_5` を実行する（`/data/liquid-raid/h0-escalating-mirror.json`）。

- **公称 `SDC` ($p_{\text{fault}} = 10^{-3}$)：** `26 / 10,000` 試行で段階上昇する（`Always-5` `5.000×` に対し同種エネルギー `3.0052×` = **`39.90%` 削減**であり `>= 35%` ゲートを超過；さらに最小ジュール順の `3` フリートホストを先に並べると **`72.89%` の `reported_j` 削減** [`1.196 J` 対 `4.413 J`]）、未検出故障は **`0 / 10,000`** である。
- **敵対的 `5%` 共謀 `f = 2` ビザンチン攻撃 + $10^{-2}$ ランダム故障：** `765 / 10,000` 試行で段階上昇するが、依然として**同種構成で `36.94%`**、**異種構成で `67.49%`** のエネルギーを節約し、未検出故障は **`0 / 10,000`** である。（非共謀 $f = 1$ プールでは、`Compare-2 -> Escalate-3` は `2.0022` レプリカを使用し、`4` 重 `BFT` 比で **`49.95%` 削減**、`Always-3` 比で `33.26%` 削減となる。）

<div id="52-h1-coded-parity-mds-coded-integerternary-gemm-over-mathbb-f_261-1" class="anchor-alias" aria-hidden="true"></div>
<div id="52-h1-coded-parity-mds-coded-integerternary-gemm-over-f261-1" class="anchor-alias" aria-hidden="true"></div>

### 5.2 `H1` 符号化パリティ（$\mathbb{F}_{2^{61}-1}$ 上の `MDS` 符号化整数/三値 `GEMM`）

`int8` 活性化 $A$ を $K$ 個の行ブロックへ分割し、$N = K + 2f$ ワーカー（$f = 2$）にわたって多項式シャード $\tilde{A}_s = \sum_{m=0}^{K-1} A_m x_s^m \pmod{2^{61}-1}$ を評価することで、各ワーカーは `GEMM` の `1 / K` を計算できる。返却時、新鮮なランダム列射影 $r \in \mathbb{F}_{2^{61}-1}^{n}$ が行列シンドロームを1次元 Reed-Solomon 符号語へ畳み込み、Berlekamp-Welch 誤り位置特定（`berlekamp_welch_locate_2_errors`）に続く厳密ラグランジュ補間によって解かれる（`/data/liquid-raid/h1-coded-matmul-mds.json`）。

- **`K = 4, N = 8` ($f = 2$ ビザンチンまたは $2f = 4$ 遅延ノード)：** 単一 `GEMM` 演算の **`2.0020×`** = **`5` 重ミラーエネルギーの `0.4004×`**（`59.96%` 削減、`<= 0.5×` ゲート合格）のコストで、未知位置のビザンチンおよび `4` シャード消失試行 **`10,000 / 10,000`** において厳密符号付き整数を復元する（未検出破損 `0`）。
- **`K = 8, N = 12` ($f = 2$ ビザンチンまたは $2f = 4$ 遅延ノード)：** 単一 `GEMM` 演算の **`1.5029×`** = **`5` 重ミラーエネルギーの `0.3006×`**（`69.94%` 削減）のコストで、同じく **`10,000 / 10,000`** のビット完全一致復元を達成する（未検出破損 `0`）。

<div id="53-h2-verify-first-secret-seed-freivalds-vs-forged-huangabraham-abft" class="anchor-alias" aria-hidden="true"></div>

### 5.3 `H2` 検証ファースト（`秘密シード Freivalds` 対 偽造 `Huang-Abraham ABFT`）

古典的な Huang-Abraham `ABFT` [15] は、**固定され公知の重みベクトル** $\mathbf{1} = (1, \dots, 1)^T$ を用いて行和と列和を検査する。`10,000` 回の敵対的試行（`/data/liquid-raid/h2-freivalds-verify-first.json`）において、攻撃者は $\mathbf{1}$ の右零空間と左零空間の双方に属する平衡 $2 \times 2$ チェッカーボード摂動（$\Delta_{i_1,j_1} = +\delta, \Delta_{i_1,j_2} = -\delta, \Delta_{i_2,j_1} = -\delta, \Delta_{i_2,j_2} = +\delta$）を注入する。

- **固定ベクトル Huang-Abraham `ABFT`：** **`10,000 / 10,000` (`100.0%`) の誤受理**を被る。破損したすべての行列が行和・列和不変量の双方を黙って通過してしまう。
- **コミット後秘密シード Freivalds（$2f + 1 = 5$ 検査 $\pmod{2^{61}-1}$）：** ワーカーが $C'$ をコミットした*後*に CSPRNG から $r^{(1)}, \dots, r^{(5)}$ を引くため、敵対者の健全性確率は高々 $(2^{61}-1)^{-5} = 1.53 \times 10^{-92}$ に過ぎない。秘密シード Freivalds は $n = 4096$ において単一実行比 **`1.0057×`**（`M3 Ultra` で `18.768 J` 対 `18.663 J`、**`Always-5` 比 `79.89%` 削減**）、$n = 512$ において **`1.0313×`**（`<< 1.2×` ゲート）のエネルギーで偽造行列の **`10,000 / 10,000` (`100.0%`)** を捕捉する（誤受理 `0`）。

<div id="54-h3-capability-sized-lp-striping-vs-equal-split-and-mac-ssi-grounding" class="anchor-alias" aria-hidden="true"></div>

### 5.4 `H3` ケイパビリティサイズ `LP` ストライピング 対 均等分割および `mac-ssi` 実証接地

実測フリート `W3` レート（現地 `UltraFusion` ホスト `Apple M3 Ultra`：`5.110 tiles/s`、`18.663 J/tile`；`10 GB/s` `TB5` 越し `Apple M5 Max`：`3.450 tiles/s`、`0.42 J` `TB5` 移動エネルギーを含め `21.820 J/tile`；`30 Gbps` `USB4` 越し `AMD Ryzen AI Max+ 395`：`0.939 tiles/s`、`0.95 J` 移動エネルギーを含め `66.247 J/tile`；`/data/liquid-raid/h3-lp-capability-striping.json`）にわたってケイパビリティ `LP` を解くと、不等式3の双方が実証される。

1. **緩いデッドライン（$W = 100$ タイル、$D = 25.0\text{ s} \ge 19.57\text{ s}$）：** `LP` は **`M3 Ultra` に `100.0%`、リモートノードに `0.0%`** を割り当てる（`1,866.3 J`）。これにより、`Super-120B-Q3`（`~66 GB`）がすでに `256 GB` Studio の `~238 GB` Metal ワーキングセットに収まっていたにもかかわらず `mac-ssi` `ssi serve` が **`40 tok/s`（`1` ノード `M3 Ultra`）** から **`22 tok/s`（`3` ノード `ggml-rpc`）** へ低下した理由が定量的に説明される。
2. **厳しいデッドライン（$W = 100$ タイル、$D = 14.0\text{ s} < 19.57\text{ s}$）：** 単一ノード実行は $D$ を満たせない。素朴な `Equal-Split`（各 `33.33` タイル）は最遅ノードに引きずられて停滞し（メイクスパン `35.49 s` = **`2.818 tiles/s`**、`14.0 s` `SLA` に違反！）、`3,557.7 J` を消費する。ケイパビリティ `LP` は `M3 Ultra` に `71.54` タイル、`M5 Max`（`TB5`）に `28.46` タイル、`USB4` ノードに `0.0` を割り当て、**`1,956.1 J`（`45.02%` のエネルギー削減**、および `10,000` 回の無作為厳しいデッドラインにわたる平均節約率 **`44.83%`** であり `> 15%` ゲートを大幅に超過）で $D = 14.0\text{ s}$ を厳密に達成する（**`7.143 tiles/s` = 均等分割最小境界より `2.535×` 高速**）。

<div id="55-h4-15-single-chip-swap-shield-and-10000-trial-branchy-negative-control" class="anchor-alias" aria-hidden="true"></div>

### 5.5 `H4` `1.5×` 単一チップ交換シールドと `10,000` 試行分岐多い負の対照

- **`H4`（`1 + 0.5/N` フリート摂動シールド、`/data/liquid-raid/h4-chip-swap-shield.json`）：** `1` ノードに `1.5×` 世代高速化または `1/1.5×`（`0.667×`）スロットル/供給置換を与えると、単一チップアーキテクチャ（$N = 1$）は **`+50.00%` / `-33.33%`**（`>= 30%` 変動）揺れる。$N$ ノードのケイパビリティストライピング Liquid RAID プール全体では、フリート容量は $1 + (\alpha - 1)/N$ に従い、**$N = 3$ で `+16.67%` / `-11.11%`**、**$N = 5$ で `+10.00%` / `-6.67%`** に抑えられ、ゴールデン `BLAKE3` ダイジェスト不変性は **`10,000 / 10,000` (`100.0%`)** である。`Apple M6` の対 `M5` 予測向上（`1T` `~10%-12%`、`MT` `~21%-27%`）でさえ、`5` ノードプールへの影響はわずか `+4.2%-5.4%` にとどまり、単一ベンダのアップグレード身代金を無効化する。
- **負の対照（`分岐カーネルパリティ除外`）：** `10,000` 個の非線形・分岐多いカーネル（`json_wai2_strict_parser`, `sel4_capdl_commit_gate`, `bpe_branch_tokenizer`, `rup_lrat_clause_checker`, `conditional_cinder_rollback`）を試験したところ、ポリシーコンパイラのステップ4は **`10,000 / 10,000` (`100.0%`)** に対して **`parity_eligible = false`** を設定し（誤ルーティング `0` 件）、一方で区分的分岐演算子に線形パリティ $g(x_1 + x_2) \stackrel{?}{=} g(x_1) + g(x_2)$ を強制すると **`10,000 / 10,000` (`100.0%`)** の代数的検査が失敗する。
- **クリーンルーム仕様差分検査およびバースト・テレメトリエイリアシング・プローブ：** 2つの構造的反証プローブによって第5節を拡張すると、実行時投票が捕捉できるものと捕捉できないものの双方が確認される。（1）Knight & Leveson [28] 由来の仕様レベルバグを注入した独立クリーンルーム Python/C89 参照オラクル（`Freivalds` + `K=4,N=8` `LCC` 一致 `2,000 / 2,000`、`3,000` 試行）は、実行時 `N=3` 投票が共有仕様の共通要因バグ（境界の off-by-one や暗黙の `i32` クランプなど）を **`3,000 / 3,000` (`100%`)** 見逃すのに対し、`Spec ⊥ Impl` 差分検証が **`3,000 / 3,000` (`100%`)** 捕捉することを証明する（[`/data/liquid-raid/cleanroom-nversion-check.json`](/data/liquid-raid/cleanroom-nversion-check.json)）。そして（2）バースト性 `2 ms` `120 W` / `18 ms` `15 W` 計算矩形波（真のエネルギー `255.0 J`）のシミュレーションにより、`10-50 Hz` ポーリング（`nvidia-smi` 型、Yang, Adamek & Armour [29]; `MLPerf Power` [30]; `Hawkeye` [31]; `Gupta et al.` [32]; `Schöne et al.` [33]）が最大 **`370.59%`** のエイリアシング誤差を被る一方、積分型 `reported_j` アキュムレータは **`0.0016%`** 以内、`10 kHz` ハードウェアシャントは **`0.0%`** 以内にとどまることが証明される（[`/data/liquid-raid/sampling-interval-aliasing-probe.json`](/data/liquid-raid/sampling-interval-aliasing-probe.json)）。

![図3：ランダウアー倍数スキーム選択、7段階順序付きポリシーコンパイラ、およびポストTOPS調達基準](/figures/computational-raid/landauer-policy-compiler-and-procurement.svg)

---

<div id="6-post-tops-hardware-procurement-rubric-and-2026-frontier-landscape" class="anchor-alias" aria-hidden="true"></div>

## 6. ポスト TOPS ハードウェア調達基準と2026年フロンティア情勢

<div id="61-replacing-peak-tops-with-a-five-axis-procurement-rubric" class="anchor-alias" aria-hidden="true"></div>

### 6.1 ピーク `TOPS` を5軸調達基準へ置き換える

ピーク `TOPS` はメモリ常駐性、インターコネクトの崖、検証コスト、およびアイドルパッケージ電力を欠落させている。計算 RAID はピーク `TOPS` を5つの測定可能な調達座標へ置き換える（`図3`）。

1. **タスクあたり検証済みジュール（ワークロードクラス別 $J_{\text{verified}}$）：** 密タイル（`W3`）と直列制御（`W4`）の双方について、Freivalds/MDS/クォーラム検証込みの `measured_j` または `reported_j` を測定する。
2. **使用可能アクセラレータ・ワーキングセット単価（`$ / Working-Set GB`）：** `mac-ssi` の `plan_shards` が実機で証明した通り、macOS Metal は使用可能 GPU バッファワーキングセットを物理 `RAM` から `KV` とスクラッチヘッドルームを引いた `75%-93%` に制限する。調達は生のカタログ `RAM` ではなく**使用可能な非 `OOM` ワーキングセットギガバイト数**に価格を付け、厳密な算術を強制しなければならない。すなわち **`512 GB` の `Apple M5 Ultra` Mac Studio（`$22,299`、`企業公表値`）**は **`64 GB` `M5 Pro` Mac mini `8` 台（`8 × 64 GB = 512 GB`；`5 × 64 GB = 320 GB` であり `512 GB` ではない）**の生メモリと一致し、しかも `350B-450B` モデルが1つの `512 GB` `UltraFusion` パッケージ内に収まる限り `7` 本の外部 `TB5` `250×` 帯域幅の崖を回避できる！
3. **パッケージ対ファブリック帯域幅比および移動エネルギー（$B_{\text{pkg}} / B_{\text{link}}, e_{\text{move}}$）：** パッケージ内 `2.5 TB/s` `UltraFusion` を、`10 GB/s` 直結 `TB5`（`RDMA` で `hop_limit = 1`、ハブゼロ）および **`SC26` `Marvell` / `Penguin Solutions` `16 TB` フォトニック `CXL` メモリプール**（`企業公表値`）などのラックスケール光メモリプールと対比する。
4. **ルートレス・テレメトリおよび厳密環整数スループット：** 浮動小数点 `FMA` 非結合性から自由な高速 `int8`/`int32`/`int64` パイプラインと並んで、アクセス可能な `IOReport`、`RAPL`、または `INA238` レールを要求する。
5. **ベンダ横断故障独立性（`>= 3` の異なるシリコン製造元）：** `RAID 1` または `RAID 5` クォーラムのすべてのスロットを単一のファウンドリ、マイクロアーキテクチャ、またはコンパイラバックエンドから埋めてはならない。

<div id="62-situating-computational-raid-against-20242026-research-and-silicon-milestones" class="anchor-alias" aria-hidden="true"></div>

### 6.2 2024-2026年の研究・シリコンマイルストーンにおける計算 RAID の位置付け

| 2024-2026 ベンチマーク / システム | 主要指標および開示区分 | 計算 RAID との構造的関係 |
| :--- | :--- | :--- |
| **`Taalas HC1` (`AMD` による `$2.9B` 買収, 2026年11月17日)** [18] | `53B` トランジスタ、`815 mm²` レチクル、マスク `ROM` `3/6` ビット重み、`2.5 kW/server`（`企業公表値`；非公式な `200 W/chip` の数字は依然**未検証**） | ゼロフェッチ特化の物理限界（`~17,000 tok/s`）を証明するが**すべての流動性を犠牲にする**（重みを1つ変えるだけで新ウェハマスクが必要）；Liquid Mill Core + `RAID` は所有汎用シリコン上で実行時特化を獲得する |
| **`HeteroMosaic`** (`UIUC-ChenLab`, `MICRO 2026`) [19] | 異種アクセラレータモザイクのアーキテクチャ上界モデリング（`文献 / 報告値`） | シミュレーション上で理論的異種スケジューリング上限を確立；計算 RAID は実機の物理 `H_proc = 0` ベンダ横断ダイジェスト、`TB5`/`USB4` 移動ペナルティ、およびビザンチン回復を追加する |
| **`EPFL uBFT`** (`ASPLOS 2023`) [20] & **`Chop Chop`** (`OSDI 2024`) [21] | `uBFT`: **`~10 µs`** `RDMA` テールレイテンシ BFT 状態機械複製；`Chop Chop`: **`3.6 s`** バッチレイテンシで **`43.6M msg/s`** BFT 順序付け（`文献 / 報告値`） | レイテンシ対スループットの両極で**合意/メッセージ順序付け**を解決するが、依然としてレプリカに状態遷移を `2f + 1` 回実行させる；`RAID 5`（`MDS`）と `Scrub`（`Freivalds`）は*計算実行*を `5×` から `1.006×-1.503×` へ削減する |
| **`Contagion`** (`DISC 2019`) [22] | 決定論的グローバルロックなしに **`O(log N)`** メッセージサンプルで行うリーダレス確率的ビザンチン合意（`文献 / 報告値`） | 大規模ピアプールへ `Compare-3 -> 5` 領収書ゴシップを拡大する際、コーディネータボトルネックなしに `CALM` 半束伝播を補完する |
| **`ParaVerser`** (`2025`) [23] & **`MEEK`** (`DAC 2025`) [24] | シリコン `SDC` に対するマルチコア/異種コアレベル実行検査（`MEEK`）および並列多様検証（`ParaVerser`）（`文献 / 報告値`） | 局所チェッカーコアによりチップ内 `SDC` を捕捉する；計算 RAID は検査を独立シリコンメーカ間（`Apple + AMD + Intel`）および代数的 `GF(2^{61}-1)` 符号へ引き上げる |
| **`CENTAUR`** (`IEEE A-SSCC 2025`) [25] & **`Occamy`** (`ETH Zürich`, `2024-2025`) [26] | `CENTAUR`: **`38.5 TFLOPS/W`** 混合精度 `CIM` マクロ；`Occamy`: デュアルチップレット **`432` `RV32G` コア** + `HBM2e`（`文献 / 報告値`） | 次世代超低 $\Lambda_s$ 計算チップレットおよびオープン `RISC-V` メニーコアが、`.liq` 契約を書き換えることなく計算 RAID ポリシーコンパイラのステップ5とステップ7へ直接組み込まれる |

---

<div id="7-pre-registered-falsifiers-craid-f0craid-f6-and-reproducible-manifest" class="anchor-alias" aria-hidden="true"></div>

## 7. 事前登録反証試験（`CRAID-F0`-`CRAID-F6`）と再現可能マニフェスト

`/data/liquid-raid/` 配下の全 `7` つの事前登録反証試験と `11` 個の内容アドレス指定 JSON アーティファクトは、`python3 scripts/liquid-raid/run_computational_raid_experiments.py --verify-replay` によりビット同一で再現する（`REPLAY_OK: 11/11`、マニフェスト `sha256: b2d976cf9ce3a85f4e3456f76c1e3efc95311bbb6e9b22ebae5bde828e713041`）。

| 反証 ID | 仮説および具体的反証ゲート | 実測結果（`10,000` 試行 / ライブハードウェア） | 判定 |
| :--- | :--- | :--- | :--- |
| **`CRAID-F0`** | `Apple ARM64`、`AMD Zen 5`、および `Intel x86_64` にわたるライブ `W1`-`W4` 実行が `0` ビット（`SHA-256` & `BLAKE3`）で一致し、`10,000 / 10,000` の `3-of-4` および `3-of-5` ライブダイジェストクォーラムを修復すること | `3` ベンダ + Python 参照間で `5 / 5` ライブワークロードがビット厳密一致；`10,000 / 10,000` `BFT` 修復；`IOReport` & `RAPL` `reported_j` 取得 | `PASS` |
| **`CRAID-F1`** | `H0` `Compare-3 -> Escalate-5` が $f \le 2$ 共謀下で未検出故障 `0 / 10,000` のまま `Always-5` エネルギーを `>= 35%` 削減すること | **同種 `39.90%`** および **ジュール順 `72.89%`** 削減（$p = 10^{-3}$）；`5%` 能動共謀下で `36.94%`；見逃し `0 / 10,000` | `PASS` |
| **`CRAID-F2`** | `H1` `MDS` 符号化 `GEMM`（$K=4,N=8$ & $K=8,N=12$）が未検出破損 `0 / 10,000` のまま `5` 重ミラーエネルギーの `<= 0.5×` で動作すること | `5` 重ミラー比 **`0.4004×`** ($K=4,N=8$) および **`0.3006×`** ($K=8,N=12$)；ビザンチンまたは `4` 消失失敗 **`0 / 10,000`** | `PASS` |
| **`CRAID-F3`** | `H2` 零空間偽造行列が固定ベクトル `ABFT` を欺く一方、`2f+1` 秘密シード Freivalds が `< 1.2×` エネルギーで `10,000 / 10,000` を捕捉すること | 固定 `ABFT`: **`10,000 / 10,000` 誤受理 (`100%`)**；秘密 Freivalds: **`10,000 / 10,000` 捕捉**、エネルギー **`1.0057×`** ($n=4096$) / **`1.0313×`** ($n=512$) | `PASS` |
| **`CRAID-F4`** | `H3` ケイパビリティ `LP` が緩い $D$ 下でリモートストライプ `0` を割り当て、厳しい $D$ 下で均等分割より `> 15%` 省エネ + 高スループットを達成すること | 緩い $D$ 下でリモート `0%`（`mac-ssi` `40 -> 22 tok/s` を診断）；均等分割比 **`45.02%` エネルギー削減**（`10k` スイープ平均 `44.83%`）& **`2.535×` スループット** | `PASS` |
| **`CRAID-F5`** | `H4` `1.5×` / `0.667×` チップ交換が $N=1$ を `>= 30%` 揺らす一方、$N=3, 5$ を `100%` ダイジェスト不変のもと $1 + (\alpha - 1)/N$ に抑えること | $N=1$: `+50.0% / -33.3%`；$N=3$: **`+16.67% / -11.11%`**；$N=5$: **`+10.00% / -6.67%`**；**`10,000 / 10,000` 厳密 `BLAKE3`** | `PASS` |
| **`CRAID-F6`** | 負の対照：`7` 段階コンパイラが `10,000 / 10,000` の分岐多いパーサ/コミットカーネルを `parity_eligible = false` へ振り分けること | **誤ルーティング `0 / 10,000`**（`100%` `parity_eligible = false`）；強制線形パリティは `10,000 / 10,000` の代数的検査に失敗 | `PASS` |

| アーティファクトパス（`/data/liquid-raid/`） | サイズ（`B`） | `SHA-256` 接頭辞 | 科学およびハードウェア内容 |
| :--- | :--- | :--- | :--- |
| [`/data/liquid-raid/live-cross-vendor-digests.json`](/data/liquid-raid/live-cross-vendor-digests.json) | `16,285` | `25f9f065b9b77afc...` | ライブ `SSH` ハードウェア領収書（`Apple M3 Ultra`, `AMD Ryzen AI Max+ 395`, `Intel Core i9-13900H`）、`IOReport`/`RAPL` `reported_j`、`10,000` 試行 `3-of-4` & `3-of-5` ライブダイジェストクォーラム |
| [`/data/liquid-raid/h0-escalating-mirror.json`](/data/liquid-raid/h0-escalating-mirror.json) | `2,469` | `f3218a9a963ad503...` | `H0` `Compare-3 -> Escalate-5` 対 `Always-5`（同種 `39.90%` / 異種 `72.89%` 節約、見逃し `0 / 10,000`） |
| [`/data/liquid-raid/h1-coded-matmul-mds.json`](/data/liquid-raid/h1-coded-matmul-mds.json) | `1,633` | `a32a8c9c6f12880b...` | $\mathbb{F}_{2^{61}-1}$ 上の `H1` Reed-Solomon `MDS` 符号化 `GEMM`（`5` 重比 `0.3006×` & `0.4004×`、Berlekamp-Welch `10,000 / 10,000`） |
| [`/data/liquid-raid/h2-freivalds-verify-first.json`](/data/liquid-raid/h2-freivalds-verify-first.json) | `1,074` | `757719cf0f02eb46...` | `H2` `10,000` 件の零空間偽造行列（固定 `ABFT` `100%` 失敗 対 秘密シード Freivalds `1.0057×` で `100%` 捕捉） |
| [`/data/liquid-raid/h3-lp-capability-striping.json`](/data/liquid-raid/h3-lp-capability-striping.json) | `2,946` | `57c59402349ee3cf...` | `H3` ケイパビリティ `LP` ソルバ、`TB5`/`USB4` 移動エネルギー、`mac-ssi` `40 -> 22 tok/s` 診断、`10,000` 回の厳しいデッドライン試行 |
| [`/data/liquid-raid/h4-chip-swap-shield.json`](/data/liquid-raid/h4-chip-swap-shield.json) | `1,932` | `c84507a1f1d33120...` | $N = 1, 3, 5$ にわたる `H4` `1.5×` および `1/1.5×` 単一チップ摂動スイープ（`100%` ゴールデンダイジェスト不変性） |
| [`/data/liquid-raid/policy-compiler-and-landauer.json`](/data/liquid-raid/policy-compiler-and-landauer.json) | `3,214` | `48dc7747ca9b1227...` | `300 K` ランダウアー倍数 $\Lambda_s$、`3` つの交差不等式、`7` 段階コンパイラ、および `10,000` 試行分岐多い負の対照 |
| [`/data/liquid-raid/cleanroom-nversion-check.json`](/data/liquid-raid/cleanroom-nversion-check.json) | - | マニフェスト登録済み | `2,000` 試行クリーンルームオラクル検査 + `3,000` 試行 Knight & Leveson 共通要因 `Spec ⊥ Impl` 証明 |
| [`/data/liquid-raid/sampling-interval-aliasing-probe.json`](/data/liquid-raid/sampling-interval-aliasing-probe.json) | - | マニフェスト登録済み | `2 ms` `120 W` / `18 ms` `15 W` エイリアシング（粗ポーリング `370.59%` 対 積分カウンタ `0.0016%`） |
| [`/data/liquid-raid/falsifier-report-craid.json`](/data/liquid-raid/falsifier-report-craid.json) | `3,189` | `881454e59bdf442f...` | `CRAID-F0`-`CRAID-F6` マスター検証判定台帳（`7 / 7 PASS`） |
| [`/data/liquid-raid/manifest.json`](/data/liquid-raid/manifest.json) | - | `b2d976cf9ce3a85f...` | 全 `10` 個のデータアーティファクトにわたる内容アドレス指定 `SHA-256` および `BLAKE3` マニフェスト |

---

<div id="references" class="anchor-alias" aria-hidden="true"></div>

## 参考文献

<ol data-refs="1">
  <li>C. Gentry, "Fully homomorphic encryption using ideal lattices," in <i>Proceedings of the 41st Annual ACM Symposium on Theory of Computing (STOC)</i>, pp. 169-178, 2009. doi:<a href="https://doi.org/10.1145/1536414.1536440">10.1145/1536414.1536440</a></li>
  <li>A. Barak and A. Shiloh, "A distributed load-balancing policy for a multicomputer," <i>Software: Practice and Experience</i>, vol. 15, no. 9, pp. 901-913, 1985. doi:<a href="https://doi.org/10.1002/spe.4380150905">10.1002/spe.4380150905</a></li>
  <li>J. K. Ousterhout, A. R. Cherenson, F. Douglis, M. N. Nelson, and B. B. Welch, "The Sprite network operating system," <i>IEEE Computer</i>, vol. 21, no. 2, pp. 23-36, 1988. doi:<a href="https://doi.org/10.1109/2.16">10.1109/2.16</a></li>
  <li>A. S. Tanenbaum, R. van Renesse, H. van Staveren, G. J. Sharp, and S. J. Mullender, "Experiences with the Amoeba distributed operating system," <i>Communications of the ACM</i>, vol. 33, no. 12, pp. 46-63, 1990. doi:<a href="https://doi.org/10.1145/96267.96281">10.1145/96267.96281</a></li>
  <li>R. Pike, D. Presotto, S. Dorward, B. Flandrena, K. Thompson, H. Trickey, and P. Winterbottom, "Plan 9 from Bell Labs," <i>Computing Systems</i>, vol. 8, no. 3, pp. 221-254, 1995.</li>
  <li>C. Morin, R. Lottiaux, G. Vallée, P. Gallard, G. Utard, R. Badrinath, and L. Rilling, "Kerrighed: A single system image cluster operating system for high performance computing," in <i>Euro-Par 2003 Parallel Processing</i>, Springer LNCS vol. 2790, pp. 1291-1294, 2003. doi:<a href="https://doi.org/10.1007/978-3-540-45209-6_175">10.1007/978-3-540-45209-6_175</a></li>
  <li>M. J. Litzkow, M. Livny, and M. W. Mutka, "Condor - A hunter of idle workstations," in <i>Proceedings of the 8th International Conference on Distributed Computing Systems (ICDCS)</i>, pp. 104-111, 1988. doi:<a href="https://doi.org/10.1109/DCS.1988.12507">10.1109/DCS.1988.12507</a></li>
  <li>D. P. Anderson, "BOINC: A system for public-resource computing and storage," in <i>Proceedings of the 5th IEEE/ACM International Workshop on Grid Computing</i>, pp. 4-10, 2004. doi:<a href="https://doi.org/10.1109/GRID.2004.14">10.1109/GRID.2004.14</a></li>
  <li>D. A. Patterson, G. Gibson, and R. H. Katz, "A case for redundant arrays of inexpensive disks (RAID)," in <i>Proceedings of ACM SIGMOD</i>, pp. 109-116, 1988. doi:<a href="https://doi.org/10.1145/50202.50214">10.1145/50202.50214</a></li>
  <li>I. S. Reed and G. Solomon, "Polynomial codes over certain finite fields," <i>Journal of the Society for Industrial and Applied Mathematics</i>, vol. 8, no. 2, pp. 300-304, 1960. doi:<a href="https://doi.org/10.1137/0108018">10.1137/0108018</a></li>
  <li>K. Lee, M. Lam, R. Pedarsani, D. Papailiopoulos, and K. Ramchandran, "Speeding up distributed machine learning using codes," <i>IEEE Transactions on Information Theory</i>, vol. 64, no. 3, pp. 1514-1529, 2018. doi:<a href="https://doi.org/10.1109/TIT.2017.2736066">10.1109/TIT.2017.2736066</a></li>
  <li>E. R. Berlekamp and L. R. Welch, "Error correction for algebraic block codes," U.S. Patent 4,633,470, Dec. 30, 1986 (expired into public domain).</li>
  <li>Q. Yu, S. Li, N. Raviv, S. M. M. Kalan, M. Soltanolkotabi, and S. A. Avestimehr, "Lagrange coded computing: Optimal design for resiliency, security, and privacy," in <i>Proceedings of AISTATS</i>, PMLR vol. 89, pp. 1215-1225, 2019. arXiv:<a href="https://arxiv.org/abs/1806.00939">1806.00939</a></li>
  <li>R. Freivalds, "Fast probabilistic algorithms," in <i>Mathematical Foundations of Computer Science (MFCS)</i>, Springer LNCS vol. 74, pp. 57-69, 1979. doi:<a href="https://doi.org/10.1007/3-540-09526-8_5">10.1007/3-540-09526-8_5</a></li>
  <li>K.-H. Huang and J. A. Abraham, "Algorithm-based fault tolerance for matrix operations," <i>IEEE Transactions on Computers</i>, vol. C-33, no. 6, pp. 518-528, 1984. doi:<a href="https://doi.org/10.1109/TC.1984.1676475">10.1109/TC.1984.1676475</a></li>
  <li>G. Klein et al., "seL4: Formal verification of an OS kernel," in <i>Proceedings of the ACM SIGOPS 22nd Symposium on Operating Systems Principles (SOSP)</i>, pp. 207-220, 2009. doi:<a href="https://doi.org/10.1145/1629575.1629596">10.1145/1629575.1629596</a></li>
  <li>R. Landauer, "Irreversibility and heat generation in the computing process," <i>IBM Journal of Research and Development</i>, vol. 5, no. 3, pp. 183-191, 1961. doi:<a href="https://doi.org/10.1147/rd.53.0183">10.1147/rd.53.0183</a></li>
  <li>Advanced Micro Devices (AMD) and Taalas Inc., "AMD acquisition of Taalas ($2.9B, Nov. 17, 2026) and HC1 53B-transistor 815 mm² mask-ROM 3/6-bit inference server disclosures (2.5 kW/server)," corporate and technical disclosures, 2025-2026.</li>
  <li>UIUC ChenLab, "HeteroMosaic: Upper-bound modeling and scheduling across heterogeneous accelerator mosaics," in <i>Proceedings of the 59th IEEE/ACM International Symposium on Microarchitecture (MICRO)</i>, 2026.</li>
  <li>M. K. Aguilera, R. Guerraoui, A. Murat, A. Xygkis, I. Zablotchi, et al., "uBFT: Microsecond-scale BFT using disaggregated memory," in <i>Proceedings of ACM ASPLOS</i>, vol. 2, pp. 862-877, 2023. doi:<a href="https://doi.org/10.1145/3575693.3575732">10.1145/3575693.3575732</a></li>
  <li>M. Chambon, R. Guerraoui, M. Pavlovic, and A. Xygkis, "Chop Chop: Byzantine atomic broadcast to the network limit," in <i>18th USENIX Symposium on Operating Systems Design and Implementation (OSDI)</i>, pp. 429-447, 2024.</li>
  <li>R. Guerraoui, P. Kuznetsov, M. Monti, M. Pavlovic, and D.-A. Seredinschi, "Scalable Byzantine reliable broadcast ( and Contagion probabilistic consensus)," in <i>33rd International Symposium on Distributed Computing (DISC)</i>, LIPIcs vol. 146, pp. 22:1-22:16, 2019. doi:<a href="https://doi.org/10.4230/LIPIcs.DISC.2019.22">10.4230/LIPIcs.DISC.2019.22</a></li>
  <li>ParaVerser Authors, "ParaVerser: Parallelized diverse verification for silent data corruption resilience," architecture and dependability technical report, 2025.</li>
  <li>MEEK Authors, "MEEK: Low-overhead heterogeneous core execution checking against silent data corruption," in <i>Proceedings of the 62nd ACM/IEEE Design Automation Conference (DAC)</i>, 2025.</li>
  <li>CENTAUR Authors, "CENTAUR: A 38.5-TFLOPS/W energy-efficient compute-in-memory accelerator," in <i>Proceedings of the IEEE Asian Solid-State Circuits Conference (A-SSCC)</i>, 2025.</li>
  <li>G. Paulin, P. Scheffler, T. Benz, M. Cavalcante, T. Fischer, M. Eggimann, Y. Zhang, N. Wistoff, L. Bertaccini, L. Colagrande, G. Ottavi, F. K. Gürkaynak, D. Rossi, and L. Benini, "Occamy: A 432-core 28.1-DP-GFLOP/s/W 83%-FPU-utilization dual-chiplet, dual-HBM2E RISC-V-based accelerator for stencil and sparse linear algebra Computations in 12-nm FinFET," <i>IEEE Journal of Solid-State Circuits</i>, vol. 60, no. 1, pp. 181-195, 2025. doi:<a href="https://doi.org/10.1109/JSSC.2024.3443235">10.1109/JSSC.2024.3443235</a></li>
  <li>United Nations Department of Economic and Social Affairs, Population Division, <i>World Population Prospects 2024 (WPP 2024)</i>, mid-2026 global population series (8.301 billion), 2024; Marvell Technology and Penguin Solutions, "16 TB optical CXL photonic memory pool demonstration," <i>Supercomputing (SC26)</i> disclosures, Nov. 2026.</li>
  <li>J. C. Knight and N. G. Leveson, "An experimental evaluation of the assumption of independence in multiversion programming," <i>IEEE Transactions on Software Engineering</i>, vol. SE-12, no. 1, pp. 96-109, 1986. doi:<a href="https://doi.org/10.1109/TSE.1986.6312924">10.1109/TSE.1986.6312924</a></li>
  <li>Z. Yang, K. Adamek, and W. Armour, "Part-time Power Measurements: nvidia-smi's Lack of Attention," <i>arXiv</i>:2312.02741, 2023. doi:<a href="https://doi.org/10.48550/arXiv.2312.02741">10.48550/arXiv.2312.02741</a></li>
  <li>A. Tschand et al., "MLPerf Power: Benchmarking the Energy Efficiency of Machine Learning Systems from Microwatts to Megawatts for Sustainable AI," <i>arXiv</i>:2410.12032, 2024. doi:<a href="https://doi.org/10.48550/arXiv.2410.12032">10.48550/arXiv.2410.12032</a></li>
  <li>E. Badash et al., "Hawkeye: Reproducing GPU-Level Non-Determinism," <i>arXiv</i>:2603.20421, 2026. doi:<a href="https://doi.org/10.48550/arXiv.2603.20421">10.48550/arXiv.2603.20421</a></li>
  <li>S. Gupta, J. Hellings, S. Rahnama, X. Yao, and M. Sadoghi, "Dissecting BFT Consensus: In Trusted Components we Trust!," <i>arXiv</i>:2202.01354, 2022. doi:<a href="https://doi.org/10.48550/arXiv.2202.01354">10.48550/arXiv.2202.01354</a></li>
  <li>R. Sch&ouml;ne, T. Ilsche, M. Bielert, F. Velten, M. Schmidl, and D. Hackenberg, "Energy Efficiency Aspects of the AMD Zen 2 Architecture," <i>arXiv</i>:2108.00808, 2021. doi:<a href="https://doi.org/10.48550/arXiv.2108.00808">10.48550/arXiv.2108.00808</a></li>
</ol>
