---
title: "液状シリコンのための計算 RAID：異種ハードウェアにわたるケイパビリティ隔離ストライピング、段階的クォーラム、符号化線形代数、および熱力学的スキーム選択"
deck: "静的な5重複製やピーク毎秒テラ演算（TOPS）指標による調達を、所有する異種コンピュータ群のための計算的独立ディスク冗長アレイ（Computational RAID）の代数的・熱力学的規律へと置き換え、ケイパビリティ隔離サンドボックス、Apple 64ビット Arm（ARM64）・Advanced Micro Devices（AMD）Zen 5・Intel x86_64 にわたる3ベンダ実機ビット完全一致実行、段階的ビザンチンクォーラム、Reed-Solomon および Lagrange 符号化行列乗算、コミット後秘密シード Freivalds 検証、ならびに線形計画デッドラインストライピングを統合する。"
lang: "ja"
source: "computational-raid-liquid-silicon"
complete: true
---

<div id="computational-raid-for-liquid-silicon-capability-sandboxed-striping-escalating-quorums-coded-linear-algebra-and-thermodynamic-scheme-selection-across-heterogeneous-hardware" class="anchor-alias" aria-hidden="true"></div>

*{{revision}}。姉妹 Liquid トラック研究：[液体言語（研究 #36）](/papers/liquid-language/) · [感覚チャネルアーキテクチャ（研究 #37）](/papers/sensory-channel-collapse-bci-intent/) · [仮想シリコンから液状シリコンへ](/papers/liquid-silicon/)。再現可能なレシート：[/data/liquid-raid/manifest.json](/data/liquid-raid/manifest.json)。*

<ul id="terms" class="sr-only" aria-label="定義された頭字語と略語">
  <li>ABI: アプリケーションバイナリインタフェース（Application Binary Interface）</li>
  <li>ABFT: アルゴリズムベース耐故障性（Algorithm-Based Fault Tolerance）</li>
  <li>AI: 人工知能（Artificial Intelligence）</li>
  <li>ALU: 算術論理演算装置（Arithmetic Logic Unit）</li>
  <li>AMD: Advanced Micro Devices</li>
  <li>AMU: Apple アクティビティモニタユニット・エネルギーカウンタ（Activity Monitor Unit）</li>
  <li>ANE: Apple Neural Engine</li>
  <li>API: アプリケーションプログラミングインタフェース（Application Programming Interface）</li>
  <li>APU: アクセラレーテッド・プロセッシング・ユニット（Accelerated Processing Unit）</li>
  <li>ARM64: 64ビット Arm 命令セットアーキテクチャ</li>
  <li>ASIC: 特定用途向け集積回路（Application-Specific Integrated Circuit）</li>
  <li>ASPLOS: プログラミング言語およびオペレーティングシステムのためのアーキテクチャ支援会議（Architectural Support for Programming Languages and Operating Systems）</li>
  <li>AST: 抽象構文木（Abstract Syntax Tree）</li>
  <li>AVX: Advanced Vector Extensions</li>
  <li>AVX2: Advanced Vector Extensions 2</li>
  <li>BCI: ブレイン・コンピュータ・インタフェース（Brain-Computer Interface）</li>
  <li>BF16: Brain Floating Point 16ビット表現</li>
  <li>BFT: ビザンチン耐故障性（Byzantine Fault Tolerance）</li>
  <li>BLAKE3: 256ビット暗号学的ツリーハッシュ関数</li>
  <li>BOINC: Berkeley Open Infrastructure for Network Computing</li>
  <li>BOS: シーケンス先頭トークン（Beginning-of-Sequence）</li>
  <li>BPE: バイト対符号化（Byte Pair Encoding）</li>
  <li>CALM: 論理単調性としての一貫性（Consistency As Logical Monotonicity）</li>
  <li>CAP: ケイパビリティ記述子（Capability descriptor）</li>
  <li>CapDL: seL4 ケイパビリティ配布言語（Capability Distribution Language）</li>
  <li>CAS: 内容アドレス指定ストレージ（Content-Addressed Storage）</li>
  <li>CC: キャッシュコヒーレント（Cache-Coherent）</li>
  <li>ccNUMA: キャッシュコヒーレント非一様メモリアクセス（Cache-Coherent Non-Uniform Memory Access）</li>
  <li>CEGIS: 反例誘導型帰納的合成（Counterexample-Guided Inductive Synthesis）</li>
  <li>CENTAUR: IEEE A-SSCC 2025 で報告された超高効率混合精度インメモリ計算アクセラレータ</li>
  <li>CIM: インメモリ計算（Compute-In-Memory）</li>
  <li>CLI: コマンドラインインタフェース（Command-Line Interface）</li>
  <li>CMOS: 相補型金属酸化膜半導体（Complementary Metal-Oxide-Semiconductor）</li>
  <li>CODATA: 国際科学会議データ委員会（Committee on Data of the International Science Council）</li>
  <li>CPU: 中央演算処理装置（Central Processing Unit）</li>
  <li>CRAID: 計算 RAID 反証試験ファミリ接頭辞</li>
  <li>CSPRNG: 暗号学的に安全な擬似乱数生成器（Cryptographically Secure Pseudorandom Number Generator）</li>
  <li>CXL: Compute Express Link</li>
  <li>DAC: 設計自動化会議（Design Automation Conference）</li>
  <li>DC: 直流（Direct Current）</li>
  <li>DISC: 分散コンピューティング国際シンポジウム（International Symposium on Distributed Computing）</li>
  <li>DMA: ダイレクトメモリアクセス（Direct Memory Access）</li>
  <li>DRAM: 動的ランダムアクセスメモリ（Dynamic Random-Access Memory）</li>
  <li>DSA: DeepSeek スパースアテンション（DeepSeek Sparse Attention）</li>
  <li>DSM: 分散共有メモリ（Distributed Shared Memory）</li>
  <li>ECC: 誤り訂正符号メモリ（Error-Correcting Code memory）</li>
  <li>EPFL: スイス連邦工科大学ローザンヌ校（École Polytechnique Fédérale de Lausanne）</li>
  <li>ETH: スイス連邦工科大学チューリッヒ校（Eidgenössische Technische Hochschule Zürich）</li>
  <li>FHE: 完全準同型暗号（Fully Homomorphic Encryption）</li>
  <li>FLOPS: 毎秒浮動小数点演算回数（Floating-Point Operations Per Second）</li>
  <li>FMA: 融合積和演算（Fused Multiply-Add）</li>
  <li>FP16: 16ビット IEEE-754 浮動小数点数</li>
  <li>FP32: 32ビット IEEE-754 浮動小数点数</li>
  <li>FPGA: フィールドプログラマブルゲートアレイ（Field-Programmable Gate Array）</li>
  <li>FTO: 実施の自由・特許および先行技術境界（Freedom-to-Operate）</li>
  <li>FUSE: ユーザ空間ファイルシステム（Filesystem in Userspace）</li>
  <li>GB: ギガバイト（Gigabyte）</li>
  <li>GDSII: Graphic Data System II ウェハフォトマスク形式</li>
  <li>GEMM: 一般行列乗算（General Matrix Multiplication）</li>
  <li>GF: ガロア体・有限素体（Galois Field）</li>
  <li>GGUF: GPT-Generated Unified Format 量子化モデルコンテナ</li>
  <li>GPU: グラフィックス処理装置（Graphics Processing Unit）</li>
  <li>HBM: 高帯域幅メモリ（High Bandwidth Memory）</li>
  <li>HBM2: 第2世代高帯域幅メモリ</li>
  <li>HBM2e: 拡張第2世代高帯域幅メモリ</li>
  <li>HC1: Taalas ハードワイヤード・マスクROM Llama 推論プロセッサ</li>
  <li>HPC: 高性能計算（High-Performance Computing）</li>
  <li>HTML: ハイパーテキストマークアップ言語（HyperText Markup Language）</li>
  <li>HTP: Qualcomm Hexagon Tensor Processor</li>
  <li>HTTP: ハイパーテキスト転送プロトコル（Hypertext Transfer Protocol）</li>
  <li>HVX: Qualcomm Hexagon Vector Extensions</li>
  <li>IEEE: 電気電子技術者協会（Institute of Electrical and Electronics Engineers）</li>
  <li>INA238: Texas Instruments 高精度デジタル電力モニタ</li>
  <li>IO: 入出力（Input/Output）</li>
  <li>IOKit: macOS カーネルデバイスドライバフレームワーク</li>
  <li>IP: インターネットプロトコル（Internet Protocol）</li>
  <li>IPC: プロセス間通信（Inter-Process Communication）</li>
  <li>ISA: 命令セットアーキテクチャ（Instruction Set Architecture）</li>
  <li>JSON: JavaScript Object Notation</li>
  <li>KB: キロバイト（Kilobyte）</li>
  <li>KLU: Clark Kent LU 疎行列直接回路ソルバ</li>
  <li>KV: キー・バリュー・アテンションキャッシュ（Key-Value）</li>
  <li>LAN: ローカルエリアネットワーク（Local-Area Network）</li>
  <li>LCC: ラグランジュ符号化計算（Lagrange Coded Computing）</li>
  <li>LIQB1: Liquid Language 64バイト・バイナリ線形式バージョン1</li>
  <li>LLM: 大規模言語モデル（Large Language Model）</li>
  <li>LP: 線形計画法（Linear Programming）</li>
  <li>LRAT: 線形導出非対称恒真式証明形式（Linear Resolution Asymmetric Tautology）</li>
  <li>LUT: ルックアップテーブル（Lookup Table）</li>
  <li>LUT4: 4ビット・ルックアップテーブル</li>
  <li>M3U: Apple M3 Ultra</li>
  <li>MAC: 積和演算（Multiply-Accumulate operation）</li>
  <li>MB: メガバイト（Megabyte）</li>
  <li>MCP: Model Context Protocol</li>
  <li>MDS: 最大距離分離可能代数符号（Maximum Distance Separable）</li>
  <li>MEEK: DAC 2025 で報告された異種コアレベル実行チェッカ</li>
  <li>MICRO: IEEE/ACM マイクロアーキテクチャ国際シンポジウム</li>
  <li>MLX: Apple Silicon 配列・機械学習フレームワーク</li>
  <li>MMIO: メモリマップド入出力（Memory-Mapped Input/Output）</li>
  <li>MOESI: Modified-Owned-Exclusive-Shared-Invalid キャッシュコヒーレンスプロトコル</li>
  <li>MOSFET: 金属酸化膜半導体電界効果トランジスタ</li>
  <li>MOSIX: Multicomputer Operating System for UNIX</li>
  <li>MT: マルチスレッド（Multi-Thread）</li>
  <li>NEON: Arm Advanced SIMD アーキテクチャ拡張</li>
  <li>NPU: ニューラル処理装置（Neural Processing Unit）</li>
  <li>NUMA: 非一様メモリアクセス（Non-Uniform Memory Access）</li>
  <li>NVIDIA: NVIDIA Corporation アクセラレーテッドコンピューティングベンダ</li>
  <li>OOM: メモリ不足異常終了条件（Out-of-Memory）</li>
  <li>OS: オペレーティングシステム（Operating System）</li>
  <li>OSDI: USENIX オペレーティングシステム設計・実装シンポジウム</li>
  <li>OSS: オープンソースソフトウェア（Open-Source Software）</li>
  <li>PASS: 事前登録反証試験合格</li>
  <li>PD: seL4 保護ドメイン（Protection Domain）</li>
  <li>PID: プロセス識別子（Process Identifier）</li>
  <li>PMIC: 電源管理集積回路（Power Management Integrated Circuit）</li>
  <li>POSIX: 可搬オペレーティングシステムインタフェース（Portable Operating System Interface）</li>
  <li>QCM6490: Qualcomm Dragonwing 産業用システムオンチップ</li>
  <li>QF: 量限定子なし（Quantifier-Free）</li>
  <li>QNN: Qualcomm Neural Network SDK</li>
  <li>QUIC: UDPベースの多重化暗号化トランスポートプロトコル</li>
  <li>RAID: 独立ディスク冗長アレイ（本稿では計算 RAID へと一般化）</li>
  <li>RAIS: 独立サーバ冗長アレイ・ストレージ/サーバフェイルオーバアーキテクチャ（Redundant Array of Independent Servers）</li>
  <li>RAM: ランダムアクセスメモリ（Random-Access Memory）</li>
  <li>RAPL: Running Average Power Limit ハードウェアエネルギーカウンタ</li>
  <li>RDMA: リモートダイレクトメモリアクセス（Remote Direct Memory Access）</li>
  <li>RISC: 縮小命令セットコンピュータ（Reduced Instruction Set Computer）</li>
  <li>RMS: 二乗平均平方根（Root Mean Square）</li>
  <li>ROM: 読み出し専用メモリ（Read-Only Memory）</li>
  <li>RPC: リモートプロシージャコール（Remote Procedure Call）</li>
  <li>RRNS: 冗長剰余数系（Redundant Residue Number System）</li>
  <li>RUP: 逆単位伝播（Reverse Unit Propagation）</li>
  <li>RV32G: 32ビット RISC-V 汎用命令セット</li>
  <li>SAT: ブール充足可能性問題（Boolean Satisfiability）</li>
  <li>SC26: 高性能計算・ネットワーキング・ストレージ・解析国際会議 2026</li>
  <li>SDC: サイレントデータ破損（Silent Data Corruption）</li>
  <li>SGI: Silicon Graphics, Inc.</li>
  <li>SHA: セキュアハッシュアルゴリズム（Secure Hash Algorithm）</li>
  <li>SHM: 共有メモリ（Shared Memory）</li>
  <li>SIGBUS: POSIX バスエラー保護違反シグナル</li>
  <li>SIGSEGV: POSIX セグメンテーション違反シグナル</li>
  <li>SIMD: 単一命令複数データ（Single Instruction Multiple Data）</li>
  <li>SLA: サービス品質保証（Service-Level Agreement）</li>
  <li>SLS: 単一レベルストア（Single-Level Store）</li>
  <li>SNN: スパイキングニューラルネットワーク（Spiking Neural Network）</li>
  <li>SNR: 信号対雑音比（Signal-to-Noise Ratio）</li>
  <li>SPEF: 標準寄生素子交換形式（Standard Parasitic Exchange Format）</li>
  <li>SPICE: 集積回路重視シミュレーションプログラム（Simulation Program with Integrated Circuit Emphasis）</li>
  <li>SRAM: 静的ランダムアクセスメモリ（Static Random-Access Memory）</li>
  <li>SSCC: IEEE アジア固体回路会議（A-SSCC）</li>
  <li>SSH: Secure Shell プロトコル</li>
  <li>SSI: 単一システムイメージ（Single System Image）</li>
  <li>SWIM: スケーラブル弱一貫性感染型プロセスグループメンバシッププロトコル</li>
  <li>TB: テラバイト（Terabyte）</li>
  <li>TB4: Thunderbolt 4 インターコネクト</li>
  <li>TB5: Thunderbolt 5（80/120 Gbps）インターコネクト</li>
  <li>TCP: 伝送制御プロトコル（Transmission Control Protocol）</li>
  <li>TDP: 熱設計電力（Thermal Design Power）</li>
  <li>TFLOPS: 毎秒テラ浮動小数点演算回数</li>
  <li>TI: Texas Instruments</li>
  <li>TOPS: 毎秒テラ演算回数（Tera-Operations Per Second）</li>
  <li>UC: カリフォルニア大学（University of California）</li>
  <li>UCB: 普遍符号化基底（Universal Coding Basis）</li>
  <li>UIUC: イリノイ大学アーバナ・シャンペーン校（University of Illinois Urbana-Champaign）</li>
  <li>ULP: 最終桁単位（Unit in the Last Place）</li>
  <li>UMA: ユニファイドメモリアーキテクチャ（Unified Memory Architecture）</li>
  <li>UN: 国際連合（United Nations）</li>
  <li>UNIX: ベル研究所マルチユーザ・オペレーティングシステム系譜</li>
  <li>USB: ユニバーサルシリアルバス（Universal Serial Bus）</li>
  <li>USB4: 第4世代ユニバーサルシリアルバス</li>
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
  <li>WLIQKV01: 分離型整数 KV キャッシュ線フレームマジック</li>
  <li>WPP: 世界人口推計（World Population Prospects）</li>
  <li>XNU: macOS ハイブリッドカーネル</li>
  <li>ZC1: ゼロコピー・バージョン1エクステント形式</li>
</ul>

<p class="font-mono text-xs text-brand-slate mb-6">
  保存用印刷版: <a href="/pdfs/computational-raid-liquid-silicon.pdf">HTML-to-PDF</a> · 決定論的および実機クロスベンダレシート（<code>9 / 9</code> ファイル、<code>--verify-replay</code> で SHA-256 検証済み）: <a href="/data/liquid-raid/manifest.json">/data/liquid-raid/manifest.json</a> (<code>sha256: 5f6b929907099915...</code>) · ライブ3ベンダダイジェスト: <a href="/data/liquid-raid/live-cross-vendor-digests.json">/data/liquid-raid/live-cross-vendor-digests.json</a>
</p>

> **統治原則: 計算アクセスこそが製品であり、囲い込みの堀（モート）は製品ではない。** 2026年半ばの推定世界人口 **`83億100万人`**（`UN WPP 2024`）にわたり、何十億台もの高性能なノートPC、デスクトップ、ワークステーション、およびエッジモジュールが遊休状態のまま放置されるか単一ベンダのソフトウェアサイロに閉じ込められている一方で、中央集権型データセンタはハードウェア供給ボトルネックとサーバあたり `2.5 kW` の専用化設備の背後で最先端推論を配給制にしている。Open Interface Engineering が構築する**計算 RAID（Computational RAID）**においては、所有する物理ハードウェアは無条件に所有者の手元に留まり、ホストの root 権限ではなくデフォルト拒否のケイパビリティ・サンドボックス（`seL4` 保護ドメインおよび `WASI` カプセル）が唯一のスケジューリング単位として機能し、さらに代数的検証またはパリティが適用可能な領域では、競合チップメーカをまたぐ耐故障実行が力任せの **`5.000×`** ビザンチン複製ではなく単一実行エネルギーの **`1.006×` から `1.503×`** で達成される。

---

<div id="abstract" class="anchor-alias" aria-hidden="true"></div>

## 要旨

異種コンピュータ群を信頼性の高い高スループットな計算プールへと統合する試みは、これまで両極端の失敗を繰り返してきた。透過的な単一システムイメージ（`SSI`）カーネルは、細粒度のページフォルトやシストリック活性化がパッケージ内配線より `250×` から `14,124×` 遅いローカルエリア・インターコネクトを横断した瞬間に崩壊し、一方で素朴なビザンチン耐故障性（`BFT`）は計算エネルギーを `2f + 1` 倍（$f = 2$ で `5.0×`）に膨張させた挙げ句、ベンダ間の `1-4 ULP` の浮動小数点ドリフトによって完全に破綻する。逆に、暗号学的な外部委託（`FHE` および `zkML`）は証明者のエネルギーを **$10^3\times$ から $10^5\times$** に肥大化させ、日常的なプライベート計算を現実離れしたコストへと押し上げてしまう。

本研究は**液状シリコンのための計算 RAID（Computational RAID for Liquid Silicon）**を定式化し、実証的に検証する。これは古典的なストレージアレイ冗長化概念（`RAID 0`、`RAID 1`、`RAID 5`、`RAID 6`、バックグラウンド `Scrub`、および `Hot Spare` フェイルオーバ）を厳密整数計算射（$H_{\text{proc}} = 0$）の上へ写像するケイパビリティ隔離型の規律である。合成的な `TDP × utilization` 近似（`Phase 0` テレメトリ刷新）やフィクスチャ文字列（`"mill-core-step-canonical"`）を排し、3種の物理シリコンアーキテクチャ、すなわち **`Apple M3 Ultra`**（`arm64` macOS、`macmon pipe` 経由の root 不要 `IOReport`）、**`AMD Ryzen AI Max+ 395`**（`x86_64` Linux、`RAPL` `energy_uj` + `amdgpu` hwmon）、および **`Intel Core i9-13900H`**（`x86_64` Linux、`RAPL` `energy_uj`）にわたる**実機マルチベンダ・ハードウェア実行（`Phase 1`）**へと置き換えた結果、評価対象の全5種のワークロード（`W1` 標準 `(3,4,5)` および連続 `8` 三つ組ピタゴラス Givens バタフライ、`W2` `512×512` `int8`/三値 `GEMM`、`W3` `4096` スケール・タイル化 `GEMM`、ならびに `W4` `64` トークン自己回帰デコード）は、3社のチップメーカすべてにおいて **100% 同一の `SHA-256` および `BLAKE3` ダイジェスト**を出力しつつ、ワークロード形状に応じてエネルギー勝者を **`4.4×` から `6.0×`** 逆転させた。**仮説あたり `10,000` 回の決定論的故障注入試行（`H0` から `H4` および陰性対照）**にわたり、段階的 `Compare-3 -> 3-of-5` クォーラム（`H0`）は `Always-5` のエネルギーを**同種構成で `39.90%`、ジュール順ソート異種構成で `72.89%`** 削減し（見逃し故障 `0 / 10,000`）、Reed-Solomon `MDS` 符号化 `GEMM`（`H1`）は `5` 重ミラーエネルギーの **`0.301×`（$K=8, N=12$）および `0.400×`（$K=4, N=8$）**で動作し（ビザンチン破損または消失の見逃し `0 / 10,000`）、コミット後秘密シード Freivalds 検証（`H2`）は固定ベクトル Huang-Abraham `ABFT` を欺く（誤受理 `100%`）零空間偽造行列を単一実行エネルギーの **`1.0057×`**（$n = 4096$）で **`10,000 / 10,000`（`100%`）**捕捉し、ケイパビリティ比例 `LP` ストライピング（`H3`）は余裕容量下での `mac-ssi` の `40 -> 22 tok/s` という `3` ノード速度低下を定量的に説明するとともに厳しいデッドライン下で均等分割比 **`45.02%` の省エネルギー（メイクスパン `2.53×` 高速化）**を達成し、単一チップ `1.5×` ショック（`H4`）は厳密な $1 + 0.5/N$ プール境界（単一チップの `+50.0%` に対し **$N = 5$ で `+10.00%`**、ダイジェスト不変性 `100%`）に従い、さらに `7` 段階の順序付きポリシーコンパイラは分岐を含むパーサ・コミットカーネル **`10,000 / 10,000`** 件を厳密に `parity_eligible = false` へとルーティングした。

| ラベル | 認識論的・テレメトリ適用範囲（`measured_j ⊥ reported_j ⊥ est_j ⊥ unmetered`） |
| :--- | :--- |
| **Measured (Live Fleet)** | 暗号学的ダイジェスト（`SHA-256` + `BLAKE3`）を伴う再現可能な Open Interface Engineering 実機実行。本研究のハードウェア・テレメトリは厳密に `reported_j`（`Apple M3 Ultra` 上の `macmon pipe` 経由 `macOS` root 不要 `IOReport`；`AMD Zen 5` および `Intel Core i9-13900H` 上の `Linux` `powercap` `intel-rapl:0/energy_uj` および `amdgpu` hwmon）に属し、外部 DC シャント `measured_j`（`Jetson Thor` 上の `TI INA238`）、`SPICE` モデル `est_j`、または `unmetered` ソフトウェアリプレイと合算・混同されることは決してない。 |
| **Literature / Reported** | 外部著者が自身のテストベッド上で報告した査読済みシステム、耐故障性、または回路実測値（`uBFT`、`Chop Chop`、`Contagion`、`HeteroMosaic`、`ParaVerser`、`MEEK`、`CENTAUR`、`Occamy`）。 |
| **Company-reported** | ベンダが開示したシリコン仕様、価格、またはラック電力包絡（`Apple`、`AMD` / `Taalas`、`Marvell` / `Penguin Solutions`）。一次開示資料に記載のない非公式数値は未検証として明示的に標識化する。 |
| **Projection** | 明示されたパラメータを条件とする解析的スケーリング境界（`Apple M6` の世代間向上率や `UN WPP 2024` の2026年半ば人口統計分母など）。 |

---

<div id="1-ownership-capability-boundaries-and-forty-years-of-single-system-image-lessons" class="anchor-alias" aria-hidden="true"></div>

## 1. 所有権、ケイパビリティ境界、および単一システムイメージ40年の教訓

<div id="11-why-compute-access-beats-artificial-moatsand-how-private-data-changes-the-cost-equation" class="anchor-alias" aria-hidden="true"></div>

### 1.1 なぜ計算アクセスは人為的な堀に勝るのか、そしてプライベートデータがいかにコスト方程式を変えるか

計算オーケストレーションをプロプライエタリなレント抽出層として扱うことは、クラウド・ロックインの根本的な過ちを繰り返すことにほかならない。ユーザはハードウェアとプライベート文脈の双方の管理権を手放し、バッチエンドポイントを借り戻す羽目になる。液状シリコン（Liquid Silicon）アーキテクチャにおいては、**計算アクセスこそが製品であり、囲い込みの堀は製品ではない**。

1. **所有する物理ハードウェアはローカル所有者の主権下に留まる。** 家庭、研究室、企業、あるいは市民プールへの参加によって root 認証情報やアンビエントな `POSIX` ファイルシステム可視性が移転することは一切ない。すべての参加者は即時の単独失効権（`revoke_cdt_and_zeroize`）を保持する。
2. **デフォルト拒否のケイパビリティ・サンドボックスが唯一のスケジューリング単位である。** ワークは有界な `64` バイト `LIQB1`（[`/papers/liquid-language/`](/papers/liquid-language/)）または `WAIOS-SLS-ZC1`（[`/papers/liquid-silicon/`](/papers/liquid-silicon/)）計算射としてのみ到着し、`seL4` 保護ドメイン（入力エクステントに対する `perms = "r"`、アンビエントなネットワークソケットゼロ）または決定論的 `wasm32-wasip1` カプセルの内部で実行される。
3. **率直なプライベートデータ熱力学（`$10^3\times\text{-}10^5\times$` の暗号税 対 `~1.01×` のローカル検証優先）。** 入力が公開データであるか、所有者の信頼されたローカルフリート（スタジオ内の Mac 群と Linux ワークステーション群など）内で共有されている場合、ワークは `MDS` パリティや段階的クォーラムを介してノード間へ自由にシャーディングされる。一方、入力に機密性の高い個人情報、臨床情報、あるいは `BCI` 感覚状態（[`/papers/sensory-channel-collapse-bci-intent/`](/papers/sensory-channel-collapse-bci-intent/)）が含まれる場合、生のシャードを信頼できない第三者ノードへ外部委託すれば平文が漏洩し、かといって密な `GEMM` を完全準同型暗号（`FHE`）やゼロ知識機械学習証明（`zkML`）で包めばエネルギーとレイテンシが **$10^3\times$ から $10^5\times$** に膨張する [1]。計算 RAID はこの境界を隠さず率直に明示する。プライベートなワークロードは（`CAS` 経由で取得した公開重みや公開 Mill Core を用いて）所有者管理下のハードウェアに留め、信頼できないピア上で `10,000×` もの証明者ジュールを浪費する代わりに、ローカルの `~1.01×` Freivalds スクラブまたは信頼実行領域のケイパビリティ隔離に依拠する。

<div id="12-historical-audit-nine-single-system-image-ssi-and-pool-architectures-19852026" class="anchor-alias" aria-hidden="true"></div>

### 1.2 歴史的監査：9つの単一システムイメージ（`SSI`）およびプールアーキテクチャ（`1985-2026`）

分散計算プールを設計する前に、オペレーティングシステム50年の歴史に誠実に向き合わなければならない。別々のコンピュータに汎用配線越しで均一なナノ秒 RAM を共有しているかのように振る舞わせようとしたシステムはすべて同じ物理の壁に激突し、生き残ったシステムはすべて明示的な結合境界を尊重していた。

| システムと時代 | アーキテクチャ機構 | 成功した領域 | 停滞した理由または物理的境界の所在 |
| :--- | :--- | :--- | :--- |
| **`MOSIX`** (`1985-2018`) [2] | カーネルレベルの透過的 UNIX/Linux プロセスマイグレーション（`fork` + 動的負荷分散） | 粗粒度の CPU 律速バッチプロセスが大学クラスタ間で円滑に移動 | 共有メモリスレッド、`mmap` 領域、GPU コンテキスト、およびアクティブな `IPC` ソケットがプロセスをホームノードに釘付けにした |
| **`Sprite`** (`UC Berkeley`, `1988`) [3] | 共有ネットワークファイルシステム + 遊休デスクトップワークステーションへのプロセス退避・移動 | 高速リモートファイルキャッシュにより遊休ワークステーションのサイクルを回収 | すべてのリモートシステムコールがホームワークステーションへ転送され、I/O 集中負荷の下でコーディネータのボトルネックが発生 |
| **`Amoeba`** (`1990`) [4] | マイクロカーネル + 暗号学的ケイパビリティオブジェクト + 共有ラックプロセッサプール | クリーンなケイパビリティ安全性（`port + rights + random check field`）と高速 `RPC` | `POSIX` アプリケーションの放棄を要し、ゼロコピー・アクセラレータメモリや代数的耐故障符号化を欠いていた |
| **`Plan 9`** (`Bell Labs`, `1990-1995`) [5] | `9P` 越しにリモート `CPU`・ストレージ・デバイスサーバをマウントするプロセス別名前空間 | 分散を明示的に保つことで Linux 名前空間や `WASI` へと概念的に継承 | カーネル未満のテンソルシャーディング、GPU ワーキングセット計画、ビザンチン・シリコン検証は試みられなかった |
| **`Kerrighed` / `OpenSSI`** (`2001-2010`) [6] | 完全な単一 Linux カーネル幻想（`PID`、`IPC`、ソフトウェアページフォルト `DSM`） | 無修正のマルチプロセススクリプトを1台の仮想マシンとして実行 | 深い Linux カーネルパッチの保守負荷と Ethernet 越しの `4 KB` ページフォルト・ピンポン（`false sharing`）により崩壊 |
| **`SGI Altix`** (`NUMAlink`, `2003-2011`) | 数百ソケットにまたがるプロプライエタリなハードウェア・キャッシュコヒーレント `ccNUMA` ファブリック | `HPC` 共有メモリコード向けのサブマイクロ秒リモートキャッシュライン読み出し | 極端な専用ファブリックコストと**障害封じ込めゼロ**：回復不能な単一の `ECC` またはカーネル障害がマルチラック `SSI` 全体をクラッシュさせた |
| **`HTCondor`** (`1988-present`) [7] | ClassAd ケイパビリティ・マッチメイキング + 遊休マシン間のジョブ全体チェックポイント・移動 | 粗粒度の独立ジョブにおいて国立研究所群で `38` 年間の実運用寿命を達成 | ジョブ全体（`分-時間` 単位）をスケジュールするものであり、サブ秒の対話型推論や符号化行列タイルは対象外 |
| **`BOINC`** (`2004-present`) [8] | 冗長マルチホスト複製（`Compare-2/3`）を用いた惑星規模のボランティアプール | 数百万ホストにわたる信頼できない民生ハードウェアのプール化を実証 | 自明並列タスクに限定され、IEEE-754 浮動小数点不一致のため曖昧な場当たり的検証器（`homogeneous redundancy`）を強いられた |
| **`mac-ssi`** (`OpenIE`, `2026`, `Measured`) | `ssi run` プロセス全体ディスパッチ；`ssi serve` Metal ワーキングセット・シャードプランナ（`RAM` の `75%-93%`）；`ssi-memory` `SIGBUS` `MOESI` `DSM`；`g52` 単一ノード Metal エンジン | `608 GB` の `4`-Mac プール；`120B-Q3` が **`40 tok/s`（`1`ノード `M3 Ultra`）**および `22 tok/s`（`3`ノード）；`MOESI` `DSM` を実機で **`177 MB/s`** 検証；`g52` `DSA` 単一ノードカーネル速度 | `1` ノードに収まる `66 GB` モデルを `3` ノードへ分割すると**速度が `45%` 低下（`40 -> 22 tok/s`）**し、`177 MB/s` の `TCP` `DSM` は `2.5 TB/s` の `UltraFusion` を **`14,124×` 下回る**ことを実証 |

歴史の審判は一点の曇りもない。**`mac-ssi` の `g52` 単一ノード Metal エンジンおよび `ssi run` 粗粒度配置が成功するのは、`Plan 9`、`HTCondor`、および `BOINC` が成功したのと全く同じ物理的理由によるものであり、1ノード常駐可能なモデルに対する素朴な3ノード・パイプラインシャーディングが速度を失うのは、`Kerrighed` のページフォルト `DSM` が停滞したのと全く同じ理由による。** インターコネクトの物理法則は、`10 GB/s` のケーブルを `2,500 GB/s` のシリコンとして扱うことを許さない。

---

<div id="2-computational-raid-matrix-granularity-boundaries-and-freedom-to-operate" class="anchor-alias" aria-hidden="true"></div>

## 2. 計算 RAID マトリクス、粒度境界、および実施の自由（FTO）

<div id="21-mapping-storage-raid-onto-exact-ring-computational-morphisms" class="anchor-alias" aria-hidden="true"></div>

### 2.1 ストレージ RAID から厳密環計算射への写像

古典的なストレージ RAID（Patterson, Gibson, and Katz, 1988 [9]）は、高価な単一メインフレームディスクを、明示的なストライピング、ミラーリング、パリティ、およびスクラブ規則に統治された汎用ドライブアレイへと置き換えた。受動的なバイトブロックから能動的な**計算射** $y = F(x)$ へと RAID を一般化するには、液状シリコン（[`/papers/liquid-silicon/`](/papers/liquid-silicon/)）で確立された1つの根本的前提条件が不可欠である。すなわち、独立したシリコンベンダが同一入力に対してビット単位で完全に同一の出力を生成するための**厳密な整数環・有理数環（$H_{\text{proc}} = 0$）**である。ひとたび $H_{\text{proc}} = 0$ が成立すれば、6つの明確な**計算 RAID** レベルが立ち現れる（`図1`）。

| 計算 RAID レベル | ストレージ対応概念 | $H_{\text{proc}} = 0$ 計算射上の機構 | ビザンチン・ストラグラ耐性 | 単一実行 `1×` に対する公称計算エネルギー | 適用可能なカーネルクラス |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **`RAID 0`** · *ケイパビリティ `LP` ストライプ* | ブロック・ストライピング | 線形計画 $\min \sum x_i (e_{\text{comp},i} + e_{\text{move},i})$（制約 $x_i / r_i \le D$）により独立タイル/バッチ $x_i$ を分割 | $f = 0$（デッドライン・メモリ溢れアクセラレータ；`Scrub` または `RAID 5` と併用） | ローカル `1.00×`；厳しい $D$ 下で `1.05×`（均等分割より `45.0%` 低減） | データ並列タイル、バッチプレフィル、または単一ホストのワーキングセットを超えるモデル（$W_{\text{mem}} > M_1$） |
| **`RAID 1`** · *段階的クォーラム* | ディスク・ミラーリング | 異なる3ベンダ間で `Compare-3` を実行し、ダイジェスト不一致時のみ `3-of-5`（`resolve_bft_quorum_5`）へ段階的拡大 | 任意・共謀ビザンチン故障 $f = 2$ を修復（`2f + 1 = 5` プール） | **`3.005×`**（`5.0×` `Always-5` 比で同種 `39.9%` / **異種 `72.9%`** 削減） | 分岐パーサ、`SAT`/`LRAT` ゲート、`seL4` コミットを含むすべての決定論的カーネルに対し**普遍的に適用可能** |
| **`RAID 5`** · *`MDS` 符号化パリティ* | 単一・複数パリティストライプ | $\mathbb{F}_{2^{61}-1}$ 上の組織的 Reed-Solomon / Cauchy `MDS` 行ブロック符号化 $N = K + 2f$ [10, 11] + Berlekamp-Welch 復号 [12] | 未知位置のビザンチン破損 $f$ 件**または**ストラグラ消失 $2f$ 件を再試行 `0` 回で修復 | $f = 2$ において **`1.503×`**（$K=8,N=12$）から **`2.002×`**（$K=4,N=8$） | 線形および双線形演算子（`int8` / 三値 `GEMM`、畳み込み、`KV` 射影；$\deg = 1$） |
| **`RAID 6`** · *Lagrange `LCC`* | 二重・一般化多項式パリティ | 次数 $\deg$ の多項式 $F$ を $N \ge (K-1)\deg + S + 2A + 1$ 点で評価する `Lagrange Coded Computing` [13] | ビザンチン敵対者 $A$ 件**および**ストラグラ $S$ 件を同時に修復 | $K=4, \deg=2, A=2, S=0$（$N = 11$）において **`2.750×`** | 有界次数多項式カーネル（$\deg = 2$ の二次ノルム・双線形形式；$\deg \ge 3$ では `RAID 1` へ切替） |
| **`Scrub`** · *秘密シード Freivalds* | バックグラウンド媒体スクラブ | 単一ワーカが $C = AB$ を計算し、検証器がコミット後の秘密シード $2f+1$ 個で $A(Br^{(t)}) \equiv Cr^{(t)} \pmod{2^{61}-1}$ を検査 [14] | **いかなる**偽造行列も確率 $1 - (2^{61}-1)^{-(2f+1)}$ で捕捉し、失敗時に拡大 | $p_{\text{fault}} = 10^{-3}$ において **`1.0057×`**（$n = 4096$）から **`1.031×`**（$n = 512$） | 計算が重く検証が安価な非対称タスク（`GEMM`、`SAT`->`LRAT`、合成->`CEGIS` 証人検査） |
| **`Hot Spare`** · *`CAS` リプレイ & シールド* | 待機スペアドライブ再構築 | 内容アドレス指定 `BLAKE3` `WAIOS-SLS-ZC1` エクステント（`2.92 ns` バインド）+ $1 + (\alpha - 1)/N$ 異種プール代替 | `ARM64` ノードと `x86_64` ノード間での即時の状態なしフェイルオーバ | 待機計算 `0`；`1 + 0.5/N` フリート変動シールド | ステートレス/チェックポイント済み Mill Core、固化済み `SLS` スキル、分離型 `WLIQKV01` キャッシュ |

![図1：計算 RAID の分類体系、エネルギー倍率、および4段階の実行粒度](/figures/computational-raid/raid-compute-taxonomy-and-granularity.svg)

<div id="22-four-level-coupling-granularity-principle-instruction--kernel--function--program" class="anchor-alias" aria-hidden="true"></div>

### 2.2 4段階結合粒度原理（`Instruction / Kernel / Function / Program`）

計算 RAID プリミティブが性能向上をもたらすか退行を招くかは、4つの物理粒度における算術演算量とインターコネクト転送量の比率によって決定される。

1. **レベル1: 命令・キャッシュライン・ページフォルト `DSM`（計算 `< 1 ns` 対 配線フォルト `10-200 µs`）：** `Apple M3 Ultra` はパッケージ内 `UltraFusion` インターポーザ上で **`2,500 GB/s`**（`2.5 TB/s`）でデータを移動させる。直結の `Thunderbolt 5`（`TB5`）ケーブルは `80 Gbps`（**片道 `10 GB/s`**、すなわち **`250×` の帯域幅の崖**）を提供し、`USB4`（`30 Gbps`）は **`3.75 GB/s`**（`667×` の崖）にとどまり、`IP`/`TCP` 越しの `mac-ssi` の `SIGBUS` `MOESI` ページフォルト `DSM` は **`177 MB/s`**（**`UltraFusion` の `14,124×` 下**）となる。したがって、命令レベルの耐故障性はネットワークソケット越しではなく、厳密にダイ上の `6` チャネル `RRNS` 法 $\{241, 247, 251, 253, 255, 256\}$（[`/papers/liquid-silicon/`](/papers/liquid-silicon/)）に属する。
2. **レベル2: 粗粒度演算子カーネル（`n >= 4096` `GEMM` タイルまたは容量溢れ層）：** $n \times n$ の `GEMM` は $3n^2$ バイトに対して $2n^3$ 回の演算（算術強度 $O(n)$）を実行する。モデルがすでに1台のホストの GPU ワーキングセットに収まっている場合（`mac-ssi` `120B-Q3` の `40 -> 22 tok/s`）、`TB5` や `USB4` 越しにシャーディングすると速度もエネルギーも悪化するが、**メモリ容量が溢れる場合**（`608 GB` にまたがる `400B-600B` モデルなど、$W_{\text{mem}} > M_1$）または**厳しいレイテンシ期限**（$D < W / r_1$）が `Scrub`（`Freivalds`）や `RAID 5`（`MDS` パリティ）と組み合わせた並列タイルスループットを要求する場合には決定的な勝利を収める。
3. **レベル3: ケイパビリティ関数・スキル計算射（`LIQB1` / `WAIOS-SLS-ZC1` サンドボックス）：** `seL4` 保護ドメインまたは `WASI` カプセル内で実行される自己完結型の計算射（入力 `64 B` から `256 KB`、`32 B` `BLAKE3` レシート）は、`RAID 1` 段階的クォーラム、$K = 4$ 投機的継続、および `Hot Spare` クロス ISA リプレイにとって**主要なスイートスポット**となる。
4. **レベル4: プログラム全体・バッチワークユニット（`ssi run`、`HTCondor`、`BOINC`）：** 実行途中のネットワークバリアがゼロであり、最も低エネルギーな遊休ホストへのジョブ全体配置はインターコネクト・オーバヘッドをほぼゼロに抑える。

<div id="23-freedom-to-operate-fto-boundary-storageserver-rais-vs-algebraic-coded-compute" class="anchor-alias" aria-hidden="true"></div>

### 2.3 実施の自由（`FTO`）の境界：ストレージ・サーバ `RAIS` 対 代数的符号化計算

ストレージ・アプライアンス型のサーバ冗長化と代数的計算 RAID の間には、明確な技術的・法的境界が存在する。

- **ストレージおよび仮想サーバ・アプライアンス冗長化（`RAIS`）：** *Deeply Human Inc.* に譲渡された登録特許 `US 12,710,880 B2` および継続出願 `US 2026/0377069 A1`（「Redundant Array of Independent Servers」）は、ディスクレベル RAID のハードウェア・ストレージ障害代替手段として、ネットワーク接続型サーバ・アプライアンス間にわたり**保存データブロック、仮想サーバ状態ボリューム、およびストレージコントローラ・パリティストライプ**を分散・再構築する技術を扱っている。
- **厳密環計算射上の代数的計算 RAID：** 本研究のいかなるプリミティブも、受動的なディスクボリュームや仮想マシン・ブロックイメージをストライピングしない。代わりに計算 RAID は、**数十年来のパブリックドメインの数理計算機科学**に直接立脚している。すなわち、乱択多項式恒等性行列検証（`Freivalds`, `1979` [14]）、有限体多項式補間および誤り位置多項式復号（`Reed & Solomon`, `1960` [10]；`Berlekamp & Welch`, `1986` [12]）、行列チェックサム `ABFT`（`Huang & Abraham`, `1984` [15]）、MDS 符号化分散線形代数（`Lee et al.`, `2018` [11]）、`Lagrange Coded Computing`（`Yu et al.`, `2019` [13]）、および形式検証済みケイパビリティ・マイクロカーネル（`seL4`, `Klein et al.`, `2009` [16]）である。`BLAKE3` レシート検証とランダウアー・エネルギースケジューリングを伴うステートレスなケイパビリティ有界計算射の上での動作は、直交する先行技術に根差した数学的領域を占めている。

---

<div id="3-thermodynamic-selection-rule-crossover-inequalities-and-the-7-step-policy-compiler" class="anchor-alias" aria-hidden="true"></div>

## 3. 熱力学的選択規則、交差不等式、および7段階ポリシーコンパイラ

<div id="31-landauer-multiple-objective-equations-12-and-three-exact-crossover-inequalities" class="anchor-alias" aria-hidden="true"></div>

### 3.1 ランダウアー倍数目的関数（`Equations 1-2`）および3つの厳密交差不等式

恣意的なヒューリスティクスなしに耐故障スキームを順位付けするため、目標の故障・ストラグラ契約 $(f, S)$ および機密性境界 $\mathcal{C}$ を満たすすべての候補スキーム $s$ を、`CODATA 2022` の室温（`300 K`）熱力学的ビットコミットメント下限（$k_B T_{\text{amb}} \ln 2 = 2.870979\text{ zJ/bit}$）[17] に対する無次元の**ランダウアー倍数（Landauer Multiple）** $\Lambda_s$ によって値付けする。

$$
\Lambda_s = \frac{E_s}{B \cdot k_B T_{\text{amb}} \ln 2} \tag{1}
$$

ここで $B$ は呼び出し元へコミットされる有用な出力ビット数を表し、$E_s$ は単一の同質テレメトリクラス（`measured_j`、`reported_j`、または `est_j`）内におけるスキーム $s$ の総期待エネルギーである。残留未検出故障上限 $\varepsilon_{\text{accept}}$ およびレイテンシ期限 $D$ を満たす有効スキーム集合 $\mathcal{S}_{\text{valid}}(f, S, \mathcal{C})$ の中で、最適スキーム $s^*$ は次式を解く。

$$
s^* = \arg\min_{s \in \mathcal{S}_{\text{valid}}(f, S, \mathcal{C})} \Lambda_s \quad \text{subject to} \quad P_{\text{undetected}}(s) \le \varepsilon_{\text{accept}}, \quad T_{\text{makespan}}(s) \le D \tag{2}
$$

式 `(2)` を評価すると、**3つの閉形式交差不等式**（`/data/liquid-raid/policy-compiler-and-landauer.json`）が導かれる。

1. **不等式1: 安価な非対称検証が存在する場合、検証優先（`Scrub`）は常に符号化パリティ（`RAID 5`）を優越する。**
   $$E_{\text{single}} + (2f + 1)E_{\text{verify}} + p_{\text{fault}} E_{\text{recover}} < \frac{K + 2f}{K} E_{\text{single}} + E_{\text{encode}} + p_{\text{fault}} E_{\text{decode}}$$
   $n = 4096$、$f = 2$、$p_{\text{fault}} = 10^{-3}$ の $n \times n$ `GEMM` において、$(2f+1) = 5$ 回の Freivalds 検査のコストは $\frac{15}{4096} E_{\text{single}} = 0.00366 E_{\text{single}}$ に期待回復コスト $0.002 E_{\text{single}}$ を加えた **`1.0057×`** となり、$K = 8, N = 12$ の `MDS`（`1.503×`）を **`33.1%`**、静的 `5` 重ミラーリング（`5.000×`）を **`79.89%`** 下回る。
2. **不等式2: 検証に再評価が必要であり多項式次数 $\deg$ が小さい場合、符号化パリティ（`RAID 5` / `RAID 6` `LCC`）は段階的ミラー（`RAID 1`）を優越する。**
   $$\frac{(K - 1)\deg + S + 2f + 1}{K} E_{\text{single}} + E_{\text{codec}} < \Bigl(3 + 2\bigl(1 - (1 - p_{\text{fault}})^3\bigr)\Bigr) E_{\text{single}}$$
   準三次オーダーの検証器が存在しない場合（例えば行列・ベクトルストリームや、出力検査が完全評価と等価な多層多項式ブロック）、線形 `MDS`（$\deg = 1, S = 0, f = 2 \implies (K+4)/K = 1.50\times\text{-}2.00\times$）および二次 `LCC`（$\deg = 2, K = 4, f = 2 \implies 11/4 = 2.75\times$）は `Compare-3 -> 5`（`3.005×`）を上回るが、三次以上の多項式（$\deg \ge 3 \implies 14/4 = 3.50\times > 3.005\times$）および非多項式分岐は **`RAID 1` 段階的ミラー**へと交差移行する。
3. **不等式3: ケイパビリティ `LP` ストライピング（`RAID 0`）は容量溢れまたは厳しい期限のときにのみ起動する。**
   $$\text{Stripe to node } i > 1 \iff \bigl(W_{\text{mem}} > M_1\bigr) \;\lor\; \left(\frac{W}{r_1} > D\right), \quad x^* = \arg\min_{x \ge 0} \sum_{i=1}^{m} x_i (e_{\text{comp},i} + e_{\text{move},i}) \;\;\text{s.t.}\;\; \frac{x_i}{r_i} \le D,\; \sum_{i=1}^{m} x_i = W$$
   $\sum_i (x_i / W)(e_{\text{comp},i} + e_{\text{move},i}) \ge \min_i e_{\text{comp},i}$ である以上、ノード $1$ がすでに最小の $e_{\text{comp},1}$ を持ちかつ期限 $D$ を満たしているときには、$e_{\text{move},i} > 0$ を伴うリモートリンク越しのストライピングが無制約エネルギーを下げることは**決してない**。

<div id="32-seven-step-ordered-policy-compiler-contract---energy---latency---supply" class="anchor-alias" aria-hidden="true"></div>

### 3.2 7段階順序付きポリシーコンパイラ（`Contract -> Energy -> Latency -> Supply`）

実行時システムは、厳格な優先順位（**`1. Contract & Capabilities -> 2. Energy -> 3. Latency -> 4. Supply`**）を強制する決定論的 `7` 段階辞書式パイプラインを通じて、すべての `.liq` または `WAIOS-SLS-ZC1` カーネル記述子をコンパイルする。

1. **ステップ1（`Contract / Capability Gate`）：** 明示的な `seL4` `CapDL` または `WASI` 資源境界を検証し、アンビエントな `POSIX` 権限を即座に拒否する（`admitted = false`）。
2. **ステップ2（`Exact-Ring Determinism Gate`）：** $H_{\text{proc}} = 0$ を検査する。`ULP` 結合律ドリフトを伴う浮動小数点カーネルは厳密なクロスベンダ・ハッシュ投票を使用できないため、単一アーキテクチャ実行または区間演算境界へ固定される（[`/papers/numeric-regime-reconciliation/`](/papers/numeric-regime-reconciliation/)）。
3. **ステップ3（`Confidentiality Gate`）：** 入力にプライベート・機密タグが付与されている場合、信頼できない外部へのシャーディングを禁止し、明示的な `FHE`/`zkML` 予算（$10^3\text{-}10^5\times$）が承認されない限りローカル所有ハードウェアでの `Scrub`（`~1.01×`）を選択する。
4. **ステップ4（`Algebraic Linearity & Parity-Eligibility Gate`）：** AST の分岐エントロピーと多項式次数を検査する。データ依存の分岐（`if`、クランプ、ルックアップテーブル制御フロー、トークナイザ併合、`SAT`/`LRAT` ステップ）が1つでも存在すれば **`parity_eligible = false`** を強制し、`RAID 5` および `RAID 6` を無条件に除外する。
5. **ステップ5（`Landauer Energy Minimization`）：** ステップ1-4を通過した全スキームの中から $\Lambda_s$ を最小化する $s^*$ を選択する（`Scrub` $<$ `MDS` $<$ `deg-2 LCC` $<$ `Escalating Compare-3->5` $<$ `Static Always-5`）。
6. **ステップ6（`Deadline LP Striping`）：** 不等式3（`solve_capability_lp`）を解き、$D$ と $M_i$ が充足されるまで $e_{\text{comp},i} + e_{\text{move},i}$ の昇順に厳密に従ってリモートノードを起動する。
7. **ステップ7（`Multi-Vendor Supply & Hot-Spare Diversity`）：** 相関したマイクロアーキテクチャ・エラッタや単一チップの供給ショックがプールを危殆化させないよう、独立したクォーラムスロットに異なるシリコンベンダ（`Apple`、`AMD`、`Intel`、`NVIDIA`、`Qualcomm`）を割り当てる。

---

<div id="4-live-three-vendor-hardware-execution-phase-0-telemetry--phase-1-digests" class="anchor-alias" aria-hidden="true"></div>

## 4. 3ベンダ実機ハードウェアライブ実行（`Phase 0` テレメトリおよび `Phase 1` ダイジェスト）

<div id="41-replacing-tdp--utilization-phase-0-and-fixture-strings-phase-1-on-live-fleet-metal" class="anchor-alias" aria-hidden="true"></div>

### 4.1 実機フリートメタル上での `TDP × Utilization`（`Phase 0`）およびフィクスチャ文字列（`Phase 1`）の置換

従来の予備的なクラスタ推定では、しばしばエネルギーを `TDP × utilization` で近似し、`ucb-silicon` 内のスタンドアロン `#![no_std]` クォーラムコンビネータを決定論的フィクスチャ文字列（`"mill-core-step-canonical"`）上でテストしていた。本研究ではこの2つのギャップを同時に解消した。

- **`Phase 0`（root 不要ハードウェアカウンタ・テレメトリ）：** `macOS arm64` 上では、計測ハーネスが `macmon pipe` を介して root 権限なしで `100 ms` 間隔の `IOReport` ハードウェアエネルギー・テレメトリ（`chip_power`、`cpu_power`、`gpu_power`、`sys_power` -> `reported_j`）をストリーミング取得する。`Linux x86_64` 上では、カーネル実行前後の正確なハードウェアパッケージ・マイクロジュールカウンタを `/sys/class/powercap/intel-rapl:0/energy_uj` から読み取るとともに、`25 ms` 間隔の `/sys/class/hwmon/*/power1_average` `amdgpu` テレメトリ（`reported_j`）を併用し、終了時に `/tmp` 内の一時コンパイル生成物をすべて清掃する。
- **`Phase 1`（ライブ3ベンダ `W1`-`W4` 実行およびクォーラム）：** `2026-12-03 UTC` に、同一の C11 整数カーネル（`-O3`、`Apple clang 21.0.0` 上のネイティブ `ARM64 NEON` 対 `Ubuntu clang 21.1.8` 上の `x86_64 AVX2`）を、競合する3社のシリコンベンダの物理マシン3台にわたり `SSH` 経由でライブ実行した（`/data/liquid-raid/live-cross-vendor-digests.json`）。
  1. **ベンダ1（`Apple`）：** `Davids-Mac-Studio-M3-Ultra-256GB.local`（`Darwin 27.2.0 arm64`、**`Apple M3 Ultra`**、`256 GiB` `UMA`）。
  2. **ベンダ2（`AMD`）：** `framework-128gb-0001`（`Linux 7.0.0-44-generic x86_64`、**`AMD Ryzen AI Max+ 395 w/ Radeon 8060S`**、`128 GiB`）。
  3. **ベンダ3（`Intel`）：** `djc-asus-rog`（`Linux 7.0.0-43-generic x86_64`、**`13th Gen Intel Core i9-13900H`**）。

| ライブワークロード（`Phase 1`） | `Apple M3 Ultra`（`arm64` `IOReport` `reported_j`） | `AMD Ryzen AI Max+ 395`（`x86_64` `RAPL` `reported_j`） | `Intel Core i9-13900H`（`x86_64` `RAPL` `reported_j`） | ライブ3ベンダ完全一致 `BLAKE3` & `SHA-256`（ドリフト `0` ビット） |
| :--- | :--- | :--- | :--- | :--- |
| **`W1` 標準 `(3,4,5)` バタフライ**（`dim = 4096`、`12` 層、`32 KB`） | **`0.027 ms`**（`0.0028 J` `reported_j`） | `0.095 ms`（`0.0888 J` `reported_j`） | `0.075 ms`（`0.1182 J` `reported_j`） | `BLAKE3`: `bd46d6925ab260c7...` · `SHA-256`: `e9a284015ea76a99...`（**3/3 + Python 完全一致**） |
| **`W1` 連続 `8` 三つ組バタフライ**（`dim = 4096`、`25,000` 連鎖パス） | **`906.69 ms`**（**`99.31 J`**、`3.97 mJ/pass`） | `5,737.56 ms`（`331.15 J`、`13.25 mJ/pass`） | `5,509.07 ms`（`307.61 J`、`12.30 mJ/pass`） | `BLAKE3`: `8211a656f4e2e71d...` · `SHA-256`: `572ddcff86c5ac60...`（**3/3 完全一致**） |
| **`W2` `Int8 × Ternary GEMM`**（`n = 512`、`160` パス、`1.05 MB`） | **`360.31 ms`**（**`37.65 J`**、**`0.235 J/GEMM`**） | `2,822.83 ms`（`224.79 J`、`1.405 J/GEMM`） | `3,092.31 ms`（`105.98 J`、`0.662 J/GEMM`） | `BLAKE3`: `b65079d3e187634f...` · `SHA-256`: `97727dd81e7eefdd...`（**3/3 完全一致**） |
| **`W3` タイル化 `Int8 × Ternary GEMM`**（`512 × 4096 × 4096` タイル、`2` パス、`8.39 MB`） | **`391.41 ms`**（**`37.33 J`**、**`18.66 J/tile`**） | `2,129.22 ms`（`130.59 J`、`65.30 J/tile`） | `2,478.74 ms`（`109.73 J`、`54.86 J/tile`） | `BLAKE3`: `b607557df922a974...` · `SHA-256`: `f15262d9b22491bf...`（**3/3 完全一致**） |
| **`W4` `64`トークン Mill-Core デコード**（`d = 512`、`vocab = 4096`、`120` ストリーム = `7,680` tok） | `8,981.39 ms`（`922.39 J`、`120.1 mJ/tok`） | `5,761.30 ms`（`363.51 J`、`47.3 mJ/tok`） | **`5,167.70 ms`**（**`209.30 J`**、**`27.3 mJ/tok`**） | `BLAKE3`: `18db1da15ca03b7f...` · `SHA-256`: `de87a83f8651ec3a...`（**3/3 完全一致**、トークン `[8,7,7,0,0,9,8,12...]`） |

2つの実証結果が直ちに際立つ（`図2`）。

1. **実機3ベンダによる `3-of-4`（$f = 1$）および `3-of-5`（$f = 2$）クォーラム成立（`10,000 / 10,000` 試行）：** `Apple`、`AMD`、および `Intel` が全5種のワークロードにわたり独立して同一の `256` ビットダイジェストを生成するため（さらに `W1` は独立した純 Python 参照実装ともレーン単位で `[497, 2661, -3975, 12552, -44752, -1273, -17272, 71496]` と完全一致する）、これら3社の物理実機ダイジェストを `resolve_bft_quorum_4`（実機3ベンダ + ビザンチン故障 `1` 件）および `resolve_bft_quorum_5`（実機3ベンダ + 共謀または独立の同時ビザンチン故障 `2` 件）へ直接入力すると、ランダムなスロット順列 **`10,000 / 10,000`（`100.0%`）** を修復しつつ、`2-of-4` 分裂および `2-of-5` の3故障突破を `100%` 拒否する。
2. **ピーク `TOPS` がワークロード形状をまたいで破綻することの実機証明：** `Apple M3 Ultra` は SIMD ベクトル化可能な `GEMM` および `4096` 幅バタフライ・ワークロード（`W1`-`W3`）において**実時間速度で `5.4×` から `7.8×`**、**低 `reported_j` で `3.3×` から `6.0×`**（`W2` で `0.235 J` 対 `1.405 J`）圧倒する。ところが、`64` ビット切り捨て整数除算がボトルネックとなる厳密に単一コア直列の自己回帰ループである `W4` においては、高ブーストの `x86_64` コア（**`209.30 J`** の `Intel Core i9-13900H` および **`363.51 J`** の `AMD Ryzen AI Max+ 395`）が `M3 Ultra`（`922.39 J`；1本のスカラスレッドのために `32` コア・`256 GB` `UMA` パッケージを起動状態に保つことで約 `~102.7 W` のチップ電力を消費する）を **`4.41×` および `2.54×` 低い `reported_j`** で打ち負かす。ピーク `TOPS` ではなく、ワークロード別に索引付けされた実機の `reported_j` / `measured_j` テーブルのみが、`W3` と `W4` の双方を真のエネルギー最小点へと導くことができる。

![図2：3ベンダ実機ハードウェアのビット完全一致レシートおよび H0-H4 故障注入ベンチマーク](/figures/computational-raid/live-cross-vendor-quorum-and-falsifiers.svg)

---

<div id="5-falsifiable-evaluation-h0h4-and-negative-control-10000-trials-each" class="anchor-alias" aria-hidden="true"></div>

## 5. 反証可能評価：`H0`-`H4` および陰性対照（各 `10,000` 試行）

`scripts/liquid-raid/run_computational_raid_experiments.py`（`master_seed = 20261203`、各スキーム `10,000` 試行、`--verify-replay` により決定論的リプレイ検証済み）におけるすべての仮説は、具体的な定量ゲートを検証する。

<div id="51-h0-escalating-mirror-compare-3---escalate-5-vs-always-5" class="anchor-alias" aria-hidden="true"></div>

### 5.1 `H0` 段階的ミラー（`Compare-3 -> Escalate-5` 対 `Always-5`）

`5` ベンダプール上の $f = 2$ ビザンチン脅威モデルの下では、最初に `2` レプリカのみを実行する方式は共謀に対して安全ではない。共謀した2つのビザンチンノードが偽造ダイジェストで一致し得るためである。**独立した `3` ベンダノード（`Compare-3`）**を実行すれば、鳩の巣原理によってこの抜け穴が塞がる。すなわち、`5` ノードプール内の故障ノードが高々 $f = 2$ 個であれば、全員一致した任意の `3` ノードには少なくとも $3 - 2 = 1$ 個の誠実なノードが含まれるため、誤受理なしの厳密な `3` 者全員一致が保証される。ステージ1で不一致が観測されたときにのみ、コーディネータはノード `4` および `5` を起動して `resolve_bft_quorum_5` を実行する（`/data/liquid-raid/h0-escalating-mirror.json`）。

- **公称 `SDC`（$p_{\text{fault}} = 10^{-3}$）：** `26 / 10,000` 試行でのみ段階的拡大が発生し（同種エネルギー `3.0052×` 対 `5.000×` = **`39.90%` 削減**、`>= 35%` ゲートを突破；さらにジュール最小の上位 `3` 台のフリートホストを優先配置した場合は `1.196 J` 対 `4.413 J` で **`72.89%` の `reported_j` 削減**）、**未検出故障は `0 / 10,000`** である。
- **敵対的 `5%` 共謀 `f = 2` ビザンチン攻撃 + $10^{-2}$ ランダム故障：** `765 / 10,000` 試行で段階的拡大を行いながらも、**同種構成で `36.94%`**、**異種構成で `67.49%`** のエネルギーを節約し、**未検出故障 `0 / 10,000`** を維持する。（なお非共謀 $f = 1$ プールでは、`Compare-2 -> Escalate-3` は `2.0022` レプリカ = **`4` 重 `BFT` 比 `49.95%` 削減**、`Always-3` 比 `33.26%` 削減となる。）

<div id="52-h1-coded-parity-mds-coded-integerternary-gemm-over-f2611" class="anchor-alias" aria-hidden="true"></div>
<div id="52-h1-coded-parity-mds-coded-integerternary-gemm-over-mathbbf_261-1" class="anchor-alias" aria-hidden="true"></div>

### 5.2 `H1` 符号化パリティ（$\mathbb{F}_{2^{61}-1}$ 上の `MDS` 符号化整数・三値 `GEMM`）

`int8` 活性化行列 $A$ を $K$ 個の行ブロックへ分割し、$N = K + 2f$ 台のワーカ（$f = 2$）にわたり多項式シャード $\tilde{A}_s = \sum_{m=0}^{K-1} A_m x_s^m \pmod{2^{61}-1}$ を評価することで、各ワーカは `GEMM` の `1 / K` のみを計算すればよくなる。結果の返却時、新たなランダム列射影 $r \in \mathbb{F}_{2^{61}-1}^{n}$ が行列シンドロームを1次元の Reed-Solomon 符号語へと縮約し、Berlekamp-Welch 誤り位置特定（`berlekamp_welch_locate_2_errors`）と厳密なラグランジュ補間によって解を復元する（`/data/liquid-raid/h1-coded-matmul-mds.json`）。

- **`K = 4, N = 8`（ビザンチン故障 $f = 2$ 件またはストラグラ $2f = 4$ 件）：** 単一 `GEMM` 演算量の **`2.0020×`** = **`5` 重ミラーエネルギーの `0.4004×`**（`59.96%` 節約、`<= 0.5×` ゲート合格）で実行され、未知位置ビザンチン故障および `4` シャード消失の **`10,000 / 10,000`** 試行すべてで厳密な符号付き整数を復元する（未検出破損 `0` 件）。
- **`K = 8, N = 12`（ビザンチン故障 $f = 2$ 件またはストラグラ $2f = 4$ 件）：** 単一 `GEMM` 演算量の **`1.5029×`** = **`5` 重ミラーエネルギーの `0.3006×`**（`69.94%` 節約）で実行され、同じく **`10,000 / 10,000`** 試行でビット完全一致の復元を達成する（未検出破損 `0` 件）。

<div id="53-h2-verify-first-secret-seed-freivalds-vs-forged-huangabraham-abft" class="anchor-alias" aria-hidden="true"></div>

### 5.3 `H2` 検証優先（秘密シード `Freivalds` 対 偽造 `Huang-Abraham ABFT`）

古典的な Huang-Abraham `ABFT` [15] は、**固定された公知の重みベクトル** $\mathbf{1} = (1, \dots, 1)^T$ を用いて行和と列和を検査する。`10,000` 回の敵対的試行（`/data/liquid-raid/h2-freivalds-verify-first.json`）において、攻撃者は $\mathbf{1}$ の右零空間と左零空間の双方に属する釣り合いの取れた $2 \times 2$ 市松模様摂動（$\Delta_{i_1,j_1} = +\delta, \Delta_{i_1,j_2} = -\delta, \Delta_{i_2,j_1} = -\delta, \Delta_{i_2,j_2} = +\delta$）を注入する。

- **固定ベクトル Huang-Abraham `ABFT`：** **`10,000 / 10,000`（`100.0%`）の誤受理**を喫する。破損したすべての行列が行和・列和の双方の不変量検査を無警告で通過してしまう。
- **コミット後秘密シード Freivalds（$\pmod{2^{61}-1}$ での $2f + 1 = 5$ 回検査）：** $r^{(1)}, \dots, r^{(5)}$ はワーカが $C'$ をコミットした*後に* CSPRNG から抽出されるため、敵対者の健全性突破確率は高々 $(2^{61}-1)^{-5} = 1.53 \times 10^{-92}$ に抑えられる。秘密シード Freivalds は、$n = 4096$ では単一実行エネルギーの **`1.0057×`**（`M3 Ultra` 上で `18.768 J` 対 `18.663 J`、**`Always-5` 比 `79.89%` 削減**）、$n = 512$ では **`1.0313×`**（`<< 1.2×` ゲート）のコストで、偽造行列 **`10,000 / 10,000`（`100.0%`）** を捕捉する（誤受理 `0` 件）。

<div id="54-h3-capability-sized-lp-striping-vs-equal-split-and-mac-ssi-grounding" class="anchor-alias" aria-hidden="true"></div>

### 5.4 `H3` ケイパビリティ比例 `LP` ストライピング 対 均等分割および `mac-ssi` 実機検証

実測されたフリートの `W3` レート（ローカル `UltraFusion` ホストの `Apple M3 Ultra` が `5.110 tiles/s`・`18.663 J/tile`；`10 GB/s` `TB5` 越しの `Apple M5 Max` が `TB5` 移動エネルギー `0.42 J` 込みで `3.450 tiles/s`・`21.820 J/tile`；`30 Gbps` `USB4` 越しの `AMD Ryzen AI Max+ 395` が移動エネルギー `0.95 J` 込みで `0.939 tiles/s`・`66.247 J/tile`；`/data/liquid-raid/h3-lp-capability-striping.json`）にわたりケイパビリティ `LP` を解くことで、不等式3の両面が実証される。

1. **緩い期限（$W = 100$ タイル、$D = 25.0\text{ s} \ge 19.57\text{ s}$）：** `LP` は **`M3 Ultra` に `100.0%`、リモートノードに `0.0%`** を割り当て（`1,866.3 J`）、`Super-120B-Q3`（約 `~66 GB`）が1台の `256 GB` Studio の約 `~238 GB` Metal ワーキングセットにすでに収まっていたにもかかわらず `mac-ssi` の `ssi serve` が **`40 tok/s`（`1`ノード `M3 Ultra`）**から **`22 tok/s`（`3`ノード `ggml-rpc`）**へと低下した理由を定量的に説明する。
2. **厳しい期限（$W = 100$ タイル、$D = 14.0\text{ s} < 19.57\text{ s}$）：** 単一ノード実行では期限 $D$ を満たせない。素朴な `Equal-Split`（各 `33.33` タイル）は最遅ノードの背後で停滞し（メイクスパン `35.49 s` = **`2.818 tiles/s`**、`14.0 s` の `SLA` に違反！）、しかも `3,557.7 J` を浪費する。ケイパビリティ `LP` は `M3 Ultra` に `71.54` タイル、`M5 Max`（`TB5`）に `28.46` タイル、`USB4` ノードに `0.0` タイルを割り当て、**`1,956.1 J`（`45.02%` のエネルギー削減**、およびランダム化された厳しい期限 `10,000` 試行にわたる**平均節約率 `44.83%`** で `> 15%` ゲートを大幅に超過）にて期限 $D = 14.0\text{ s}$ を厳密に達成する（**`7.143 tiles/s` = 均等分割下限より `2.535×` 高速**）。

<div id="55-h4-15-single-chip-swap-shield-and-10000-trial-branchy-negative-control" class="anchor-alias" aria-hidden="true"></div>

### 5.5 `H4` `1.5×` 単一チップ交換シールドおよび `10,000` 試行の分岐カーネル陰性対照

- **`H4`（`1 + 0.5/N` フリート摂動シールド、`/data/liquid-raid/h4-chip-swap-shield.json`）：** `1` ノードに `1.5×` の世代間高速化または `1/1.5×`（`0.667×`）のサーマルスロットリング/供給代替を与えると、単一チップ構成（$N = 1$）は **`+50.00%` / `-33.33%`**（`>= 30%` の振幅）も大きく変動する。一方、$N$ ノードのケイパビリティ・ストライプ化された Liquid RAID プール全体では、フリート容量は $1 + (\alpha - 1)/N$ に従い、**$N = 3$ で `+16.67%` / `-11.11%`**、**$N = 5$ で `+10.00%` / `-6.67%`** に抑えられ、かつ **`10,000 / 10,000`（`100.0%`）のゴールデン `BLAKE3` ダイジェスト不変性**を保つ。`Apple M6` の `M5` に対する予測向上率（`1T` で約 `~10%-12%`、`MT` で約 `~21%-27%`）であっても、`5` ノードプール全体ではわずか `+4.2%-5.4%` の変動にとどまり、単一ベンダのアップグレード身代金を無力化する。
- **陰性対照（分岐カーネルのパリティ除外）：** 非線形な分岐カーネル `10,000` 件（`json_wai2_strict_parser`、`sel4_capdl_commit_gate`、`bpe_branch_tokenizer`、`rup_lrat_clause_checker`、`conditional_cinder_rollback`）をテストした結果、ポリシーコンパイラのステップ4は **`10,000 / 10,000`（`100.0%`）すべてで `parity_eligible = false`** を設定した（誤ルーティング `0` 件）。逆に、区分的分岐演算子へ線形パリティ $g(x_1 + x_2) \stackrel{?}{=} g(x_1) + g(x_2)$ を強制適用すると、代数的検査の **`10,000 / 10,000`（`100.0%`）** が破綻する。

![図3：ランダウアー倍数によるスキーム選択、7段階順序付きポリシーコンパイラ、およびポスト TOPS 調達評価基準](/figures/computational-raid/landauer-policy-compiler-and-procurement.svg)

---

<div id="6-post-tops-hardware-procurement-rubric-and-2026-frontier-landscape" class="anchor-alias" aria-hidden="true"></div>

## 6. ポスト TOPS ハードウェア調達評価基準と2026年フロンティア動向

<div id="61-replacing-peak-tops-with-a-five-axis-procurement-rubric" class="anchor-alias" aria-hidden="true"></div>

### 6.1 ピーク `TOPS` に代わる5軸調達評価基準

ピーク `TOPS` はメモリ常駐性、インターコネクトの崖、検証コスト、およびアイドル時のパッケージ電力を欠落させている。計算 RAID はピーク `TOPS` を5つの計測可能な調達座標へと置き換える（`図3`）。

1. **タスクあたり検証済みジュール（ワークロードクラス別の $J_{\text{verified}}$）：** 密タイル（`W3`）と直列制御（`W4`）の双方において、Freivalds・MDS・クォーラム検証を含めた `measured_j` または `reported_j` を計測する。
2. **有効アクセラレータ・ワーキングセット単価（`$ / Working-Set GB`）：** `mac-ssi` の `plan_shards` が実機で証明した通り、macOS Metal は利用可能な GPU バッファ・ワーキングセットを物理 `RAM` の `75%-93%` から `KV` およびスクラッチ余裕を差し引いた容量に制限する。調達はカタログ上の生 `RAM` ではなく**`OOM` を起こさない有効ワーキングセット・ギガバイト**で値付けし、かつ正確な算術を徹底しなければならない。すなわち、**`512 GB` 搭載の `Apple M5 Ultra` Mac Studio（`$22,299`、`Company-reported`）**は **`64 GB` `M5 Pro` Mac mini `8` 台分（`8 × 64 GB = 512 GB`；`5 × 64 GB = 320 GB` であり `512 GB` ではない）**の生メモリに匹敵しつつ、`350B-450B` モデルが単一の `512 GB` `UltraFusion` パッケージに収まる限り、外部 `TB5` による `250×` の帯域幅の崖を `7` 箇所すべて回避できるのである！
3. **パッケージ対ファブリック帯域幅比および移動エネルギー（$B_{\text{pkg}} / B_{\text{link}}, e_{\text{move}}$）：** `2.5 TB/s` のパッケージ内 `UltraFusion` を、`10 GB/s` の直結 `TB5`（`RDMA` 向けに `hop_limit = 1`、ハブゼロ）や **`SC26` `Marvell` / `Penguin Solutions` の `16 TB` 光 `CXL` メモリプール**（`Company-reported`）のようなラックスケール光メモリプールと対比評価する。
4. **root 不要テレメトリおよび厳密環整数スループット：** 浮動小数点 `FMA` の非結合性に煩わされない高速な `int8`/`int32`/`int64` パイプラインと並び、アクセス可能な `IOReport`、`RAPL`、または `INA238` レールを必須とする。
5. **クロスベンダ故障独立性（`>= 3` 社の異なるシリコンメーカ）：** `RAID 1` や `RAID 5` クォーラムの全スロットを単一のファウンドリ、マイクロアーキテクチャ、またはコンパイラバックエンドで埋めてはならない。

<div id="62-situating-computational-raid-against-20242026-research-and-silicon-milestones" class="anchor-alias" aria-hidden="true"></div>

### 6.2 2024-2026年の研究・シリコンマイルストーンに対する計算 RAID の位置付け

| 2024-2026年のベンチマーク / システム | 主要指標と開示区分 | 計算 RAID との構造的関係 |
| :--- | :--- | :--- |
| **`Taalas HC1`（2026年11月17日、`AMD` による `$2.9B` 買収）** [18] | トランジスタ数 `53B`、`815 mm²` レチクル、マスク `ROM` `3/6-bit` 重み、`2.5 kW/server`（`Company-reported`；非公式の `200 W/chip` 数値は**未検証**） | ゼロフェッチ専用化の物理極限（約 `~17,000 tok/s`）を実証する一方、**あらゆる流動性を犠牲にする**（重みのいかなる変更も新規ウェハマスクを要する）。Liquid Mill Core + `RAID` は所有する汎用シリコン上で実行時専用化を獲得する |
| **`HeteroMosaic`** (`UIUC-ChenLab`, `MICRO 2026`) [19] | 異種アクセラレータ・モザイクのアーキテクチャ上限モデリング（`Literature / Reported`） | シミュレーションにおける理論的な異種スケジューリング上限を確立。計算 RAID は実機物理 `H_proc = 0` クロスベンダ・ダイジェスト、`TB5`/`USB4` 移動ペナルティ、およびビザンチン回復を付加する |
| **`EPFL uBFT`** (`ASPLOS 2023`) [20] & **`Chop Chop`** (`OSDI 2024`) [21] | `uBFT`：**`~10 µs`** `RDMA` テールレイテンシ BFT 状態機械複製；`Chop Chop`：バッチレイテンシ **`3.6 s`** で **`43.6M msg/s`** の BFT 順序付け（`Literature / Reported`） | レイテンシ対スループットの両極で**合意・メッセージ順序付け**を解決するが、状態遷移の実行自体は依然として `2f + 1` 回のレプリカ実行を要する。`RAID 5`（`MDS`）および `Scrub`（`Freivalds`）は*計算実行*を `5×` から `1.006×-1.503×` へと削減する |
| **`Contagion`** (`DISC 2019`) [22] | 決定論的大域ロックなしの **`O(log N)`** メッセージ標本によるリーダレス確率的ビザンチン合意（`Literature / Reported`） | コーディネータのボトルネックなしに `Compare-3 -> 5` レシートのゴシップを大規模ピアプールへ拡大する際、`CALM` 半束伝播を補完する |
| **`ParaVerser`** (`2025`) [23] & **`MEEK`** (`DAC 2025`) [24] | シリコン `SDC` に対するマルチコア/異種コアレベル実行検査（`MEEK`）および並列多様検証（`ParaVerser`）（`Literature / Reported`） | ローカルのチェッカコアによりチップ内 `SDC` を捕捉。計算 RAID は検査を独立したチップメーカ間（`Apple + AMD + Intel`）および代数的 `GF(2^{61}-1)` 符号へと引き上げる |
| **`CENTAUR`** (`IEEE A-SSCC 2025`) [25] & **`Occamy`** (`ETH Zürich`, `2024-2025`) [26] | `CENTAUR`：**`38.5 TFLOPS/W`** 混合精度 `CIM` マクロ；`Occamy`：デュアルチップレット **`432` `RV32G` コア** + `HBM2e`（`Literature / Reported`） | 次世代の超低 $\Lambda_s$ 計算チップレットおよびオープン `RISC-V` メニーコアは、`.liq` 契約を書き換えることなく計算 RAID ポリシーコンパイラのステップ5およびステップ7へそのまま組み込まれる |

---

<div id="7-pre-registered-falsifiers-craid-f0craid-f6-and-reproducible-manifest" class="anchor-alias" aria-hidden="true"></div>

## 7. 事前登録反証試験（`CRAID-F0`-`CRAID-F6`）および再現可能マニフェスト

`/data/liquid-raid/` 配下の全 `7` 件の事前登録反証試験および全 `9` 個の内容アドレス指定 JSON アーティファクトは、`python3 scripts/liquid-raid/run_computational_raid_experiments.py --verify-replay` によりビット単位で完全に再現される（`REPLAY_OK: 9/9`、マニフェスト `sha256: 5f6b92990709991529d448eef14ecad70ec30d07d7e90f452b4d6d1f40c3dd52`）。

| 反証試験 ID | 仮説および具体的反証ゲート | 実測結果（`10,000` 試行 / 実機ハードウェア） | 判定 |
| :--- | :--- | :--- | :--- |
| **`CRAID-F0`** | `Apple ARM64`、`AMD Zen 5`、および `Intel x86_64` にわたる実機 `W1`-`W4` 実行が `0` ビット誤差（`SHA-256` & `BLAKE3`）で一致し、`3-of-4` および `3-of-5` 実機ダイジェスト・クォーラム `10,000 / 10,000` 件を修復すること | 実機ワークロード `5 / 5` 件が `3` ベンダ + Python 参照実装でビット完全一致；`BFT` 修復 `10,000 / 10,000` 件；`IOReport` & `RAPL` `reported_j` を取得 | `PASS` |
| **`CRAID-F1`** | `H0` `Compare-3 -> Escalate-5` が $f \le 2$ 共謀下で未検出故障 `0 / 10,000` のまま `Always-5` のエネルギーを `>= 35%` 削減すること | **同種 `39.90%`** および**ジュール順ソート `72.89%`** 削減（$p = 10^{-3}$）；`5%` 能動共謀下で `36.94%` 削減；見逃し `0 / 10,000` | `PASS` |
| **`CRAID-F2`** | `H1` `MDS` 符号化 `GEMM`（$K=4,N=8$ & $K=8,N=12$）が未検出破損 `0 / 10,000` のまま `5` 重ミラーエネルギーの `<= 0.5×` で動作すること | `5` 重ミラー比 **`0.4004×`**（$K=4,N=8$）および **`0.3006×`**（$K=8,N=12$）；ビザンチンまたは `4` 消失の失敗 **`0 / 10,000`** | `PASS` |
| **`CRAID-F3`** | `H2` 零空間偽造行列が固定ベクトル `ABFT` を欺く一方、`2f+1` 秘密シード Freivalds が `< 1.2×` エネルギーで `10,000 / 10,000` 件を捕捉すること | 固定 `ABFT`：**誤受理 `10,000 / 10,000`（`100%`）**；秘密 Freivalds：**`1.0057×`**（$n=4096$）/ **`1.0313×`**（$n=512$）で **`10,000 / 10,000` 件捕捉** | `PASS` |
| **`CRAID-F4`** | `H3` ケイパビリティ `LP` が緩い $D$ 下でリモートストライプ `0` を割り当て、厳しい $D$ 下で均等分割に対しエネルギー `> 15%` 削減＋高スループットを達成すること | 緩い $D$ 下でリモート `0%`（`mac-ssi` の `40 -> 22 tok/s` を診断）；均等分割比 **`45.02%` 省エネ**（`10k` スイープ平均 `44.83%`）および **`2.535×` スループット** | `PASS` |
| **`CRAID-F5`** | `H4` `1.5×` / `0.667×` チップ交換が $N=1$ を `>= 30%` 変動させる一方、$N=3, 5$ をダイジェスト不変性 `100%` のまま $1 + (\alpha - 1)/N$ に抑えること | $N=1$：`+50.0% / -33.3%`；$N=3$：**`+16.67% / -11.11%`**；$N=5$：**`+10.00% / -6.67%`**；**厳密な `BLAKE3` 一致 `10,000 / 10,000`** | `PASS` |
| **`CRAID-F6`** | 陰性対照：`7` 段階コンパイラが分岐パーサ/コミットカーネル `10,000 / 10,000` 件を `parity_eligible = false` へルーティングすること | **誤ルーティング `0 / 10,000`**（`100%` `parity_eligible = false`）；強制線形パリティは代数検査 `10,000 / 10,000` 件で失敗 | `PASS` |

| アーティファクトパス（`/data/liquid-raid/`） | サイズ（`B`） | `SHA-256` 接頭辞 | 科学的・ハードウェア的内容 |
| :--- | :--- | :--- | :--- |
| [`/data/liquid-raid/live-cross-vendor-digests.json`](/data/liquid-raid/live-cross-vendor-digests.json) | `16,285` | `25f9f065b9b77afc...` | ライブ `SSH` 実機レシート（`Apple M3 Ultra`、`AMD Ryzen AI Max+ 395`、`Intel Core i9-13900H`）、`IOReport`/`RAPL` `reported_j`、`10,000` 試行の `3-of-4` & `3-of-5` 実機ダイジェスト・クォーラム |
| [`/data/liquid-raid/h0-escalating-mirror.json`](/data/liquid-raid/h0-escalating-mirror.json) | `2,469` | `f3218a9a963ad503...` | `H0` `Compare-3 -> Escalate-5` 対 `Always-5`（同種 `39.90%` / 異種 `72.89%` 節約、見逃し `0 / 10,000`） |
| [`/data/liquid-raid/h1-coded-matmul-mds.json`](/data/liquid-raid/h1-coded-matmul-mds.json) | `1,633` | `a32a8c9c6f12880b...` | `H1` $\mathbb{F}_{2^{61}-1}$ 上の Reed-Solomon `MDS` 符号化 `GEMM`（`5` 重比 `0.3006×` & `0.4004×`、Berlekamp-Welch `10,000 / 10,000`） |
| [`/data/liquid-raid/h2-freivalds-verify-first.json`](/data/liquid-raid/h2-freivalds-verify-first.json) | `1,074` | `757719cf0f02eb46...` | `H2` 零空間偽造行列 `10,000` 件（固定 `ABFT` `100%` 失敗 対 `1.0057×` での秘密シード Freivalds `100%` 捕捉） |
| [`/data/liquid-raid/h3-lp-capability-striping.json`](/data/liquid-raid/h3-lp-capability-striping.json) | `2,946` | `57c59402349ee3cf...` | `H3` ケイパビリティ `LP` ソルバ、`TB5`/`USB4` 移動エネルギー、`mac-ssi` `40 -> 22 tok/s` 診断、厳しい期限 `10,000` 試行 |
| [`/data/liquid-raid/h4-chip-swap-shield.json`](/data/liquid-raid/h4-chip-swap-shield.json) | `1,932` | `c84507a1f1d33120...` | `H4` $N = 1, 3, 5$ にわたる `1.5×` および `1/1.5×` 単一チップ摂動スイープ（ゴールデンダイジェスト不変性 `100%`） |
| [`/data/liquid-raid/policy-compiler-and-landauer.json`](/data/liquid-raid/policy-compiler-and-landauer.json) | `3,214` | `48dc7747ca9b1227...` | `300 K` ランダウアー倍数 $\Lambda_s$、`3` つの交差不等式、`7` 段階コンパイラ、および分岐陰性対照 `10,000` 試行 |
| [`/data/liquid-raid/falsifier-report-craid.json`](/data/liquid-raid/falsifier-report-craid.json) | `3,189` | `881454e59bdf442f...` | `CRAID-F0`-`CRAID-F6` マスター検証判定台帳（`7 / 7 PASS`） |
| [`/data/liquid-raid/manifest.json`](/data/liquid-raid/manifest.json) | - | `5f6b929907099915...` | 全 `8` データアーティファクトにわたる内容アドレス指定 `SHA-256` および `BLAKE3` マニフェスト |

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
  <li>M. J. Litzkow, M. Livny, and M. W. Mutka, "Condor-A hunter of idle workstations," in <i>Proceedings of the 8th International Conference on Distributed Computing Systems (ICDCS)</i>, pp. 104-111, 1988. doi:<a href="https://doi.org/10.1109/DCS.1988.12507">10.1109/DCS.1988.12507</a></li>
  <li>D. P. Anderson, "BOINC: A system for public-resource computing and storage," in <i>Proceedings of the 5th IEEE/ACM International Workshop on Grid Computing</i>, pp. 4-10, 2004. doi:<a href="https://doi.org/10.1109/GRID.2004.14">10.1109/GRID.2004.14</a></li>
  <li>D. A. Patterson, G. Gibson, and R. H. Katz, "A case for redundant arrays of inexpensive disks (RAID)," in <i>Proceedings of ACM SIGMOD</i>, pp. 109-116, 1988. doi:<a href="https://doi.org/10.1145/50202.50214">10.1145/50202.50214</a></li>
  <li>I. S. Reed and G. Solomon, "Polynomial codes over certain finite fields," <i>Journal of the Society for Industrial and Applied Mathematics</i>, vol. 8, no. 2, pp. 300-304, 1960. doi:<a href="https://doi.org/10.1137/0108018">10.1137/0108018</a></li>
  <li>K. Lee, M. Lam, R. Pedarsani, D. Papailiopoulos, and K. Ramchandran, "Speeding up distributed machine learning using codes," <i>IEEE Transactions on Information Theory</i>, vol. 64, no. 3, pp. 1514-1529, 2018. doi:<a href="https://doi.org/10.1109/TIT.2017.2736066">10.1109/TIT.2017.2736066</a></li>
  <li>E. R. Berlekamp and L. R. Welch, "Error correction for algebraic block codes," U.S. Patent 4,633,470, Dec. 30, 1986 (expired into public domain).</li>
  <li>Q. Yu, S. Li, N. Raviv, S. M. M. Kalan, M. Soltanolkotabi, and S. A. Avestimehr, "Lagrange coded computing: Optimal design for resiliency, security, and privacy," in <i>Proceedings of AISTATS</i>, PMLR vol. 89, pp. 1215-1225, 2019.</li>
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
</ol>
