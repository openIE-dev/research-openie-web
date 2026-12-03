---
title: "液体言語：導出された多チャネル公式、流動的バイナリ線形式（LIQB1）、およびクロックレス二線式シリコンアーキテクチャ"
deck: "任意の分類学的総数に依存せず分割不変な5軸チャネル基底 Λ*(T, ε, O) を数学的に導出し、DOI検証済み37報の国際的実証コーパスを64バイト・バイナリ線フレーム（LIQB1）へ統合して、クロックレス二線式矛盾許容結晶化を Lean 4 および論理合成可能な SystemVerilog で証明する。"
source: liquid-language
lang: ja
complete: true
---

<div id="liquid-language-a-derived-multi-channel-formula-fluid-binary-wire-format-liqb1-and-clockless-dual-rail-silicon-architecture" class="anchor-alias" aria-hidden="true"></div>

<ul id="terms" class="sr-only" aria-label="定義された頭字語と略語">
  <li>ABI: アプリケーションバイナリインタフェース（Application Binary Interface）</li>
  <li>ACL: 計算言語学会（Association for Computational Linguistics）</li>
  <li>AI: 人工知能（Artificial Intelligence）</li>
  <li>ALU: 算術論理演算装置（Arithmetic Logic Unit）</li>
  <li>AND: 論理積ゲート</li>
  <li>API: アプリケーションプログラミングインタフェース</li>
  <li>AQFP: 断熱的量子磁束パラメトロン超伝導論理（Adiabatic Quantum-Flux-Parametron）</li>
  <li>ASAP: 特定用途向けシステム・アーキテクチャ・プロセッサ会議</li>
  <li>ASCII: 情報交換用米国標準コード</li>
  <li>ASL: アメリカ手話（American Sign Language）</li>
  <li>AST: 抽象構文木（Abstract Syntax Tree）</li>
  <li>BLAKE3: 因果フレーム検証に用いる暗号学的ハッシュ関数</li>
  <li>BM25: Best Matching 25 語彙出現頻度ランキング関数</li>
  <li>BPE: バイト対符号化（Byte Pair Encoding）</li>
  <li>CAD: コンピュータ支援設計</li>
  <li>IEEE-754: 浮動小数点演算標準（指数スパイクなしでの概念参照）</li>
  <li>CMOS: 相補型金属酸化膜半導体</li>
  <li>CODATA: 国際科学会議データ委員会</li>
  <li>CPU: 中央演算処理装置</li>
  <li>CV: 子音・母音韻律骨格</li>
  <li>DOI: デジタルオブジェクト識別子（Digital Object Identifier）</li>
  <li>DSP: デジタル信号処理</li>
  <li>EMNLP: 自然言語処理における経験的手法会議</li>
  <li>HDL: ハードウェア記述言語</li>
  <li>HTML: ハイパーテキストマークアップ言語</li>
  <li>IEEE: 電気電子技術者協会</li>
  <li>IDX: 非ヒストグラム因果チャネル索引レコード接頭辞</li>
  <li>INA219: Texas Instruments 双方向電流・電力モニタ</li>
  <li>INA238: Texas Instruments 高精度デジタル電力モニタ</li>
  <li>INA260: Texas Instruments シャント統合型電力モニタ</li>
  <li>INA3221: Texas Instruments 3チャネル・シャント・バス電圧モニタ</li>
  <li>INF: IEEE-754 浮動小数点無限大例外値</li>
  <li>IR: 中間表現</li>
  <li>IRE: 無線技術者協会（Institute of Radio Engineers）</li>
  <li>ISA: 命令セットアーキテクチャ</li>
  <li>JSON: JavaScript Object Notation</li>
  <li>LICS: IEEE 計算機科学における論理シンポジウム</li>
  <li>LIQB: 液体言語バイナリ・マジックタグ接頭辞</li>
  <li>LIQB1: 液体言語バイナリ線形式バージョン1（64バイトフレーム）</li>
  <li>LIQL: 液体言語反証試験ファミリ</li>
  <li>LLM: 大規模言語モデル</li>
  <li>LNCS: Lecture Notes in Computer Science</li>
  <li>LSM: 液体状態マシン（Liquid State Machine）</li>
  <li>LUT: ルックアップテーブル</li>
  <li>LUT6: 6入力ルックアップテーブル</li>
  <li>MAP: 2値注釈付き矛盾許容論理（μ, λ）</li>
  <li>MCU: マイクロコントローラユニット</li>
  <li>MDL: 最小記述長</li>
  <li>MIT: マサチューセッツ工科大学</li>
  <li>MTJ: 磁気トンネル接合</li>
  <li>MUX: マルチプレクサ</li>
  <li>N64: 64原子普遍符号化基底核</li>
  <li>NAN: 非数（Not-a-Number）IEEE-754 例外状態</li>
  <li>NCL: ヌル規約論理（Null Convention Logic）クロックレス二線式非同期ファミリ</li>
  <li>OR: 論理和ゲート</li>
  <li>PASS: 事前登録反証試験合格</li>
  <li>PDF: Portable Document Format</li>
  <li>QCM6490: Qualcomm Dragonwing 産業用システムオンチップ</li>
  <li>RTL: レジスタ転送レベル・ハードウェア記述</li>
  <li>SHA: セキュアハッシュアルゴリズム</li>
  <li>SI: 国際単位系</li>
  <li>TH22: 2-of-2 ヌル規約論理しきい値ヒステリシスゲート</li>
  <li>UCB: 普遍符号化基底（Universal Coding Basis）</li>
  <li>URI: 統一資源識別子</li>
  <li>URL: 統一資源位置指定子</li>
  <li>UTF: Unicode 変換形式</li>
  <li>VSA: ベクトル記号アーキテクチャ</li>
  <li>XNOR: 排他的否定論理和・連続一致ゲート</li>
  <li>XOR: 排他的論理和・ビット単位可逆演算子</li>
  <li>YAML: YAML Ain't Markup Language</li>
</ul>

<p class="font-mono text-xs text-brand-slate mb-6">
  保存用印刷版: <a href="/pdfs/liquid-language.pdf">HTML-to-PDF</a> · 決定論的領収書（<code>9 / 9</code> ファイル、<code>--verify-replay</code> で SHA-256 検証済み）: <a href="/data/liquid-language/manifest.json">/data/liquid-language/manifest.json</a> (<code>sha256: 56a8fc6142f9303b...</code>) · 実証済み DOI レジストリ（<code>37 / 37</code> 件検証済み）: <a href="/data/liquid-language/citation-registry-verified.json">/data/liquid-language/citation-registry-verified.json</a>
</p>

> **要点: 有限の学派数でも平坦なトークン・ヒストグラムでもなく、導出された物理基底である。** 現代の `AI` システムは、物理的不変量、単位、認識的不確実性、およびタイミング制約を、1次元の頻度併合 `BPE` トークンと量子化コサインベクトルを介して直列化している。このヒストグラム処理系は重要対を崩壊させ（`BPE` + `int8` コサイン下で `11 / 32` 衝突）、表現を `4.625×-7.375×` 倍に膨張させ、矛盾する証拠を消去してしまう。任意の文献分類数（`7`、`8`、`9`、あるいは `1,000`）を課すのではなく、**液体言語**（`.liq` ソーススコアおよび `LIQB1` `64` バイトバイナリ線形式）は、物理保存則から最小の5軸チャネル基底 `Λ*(T, ε, O)` を直接導出し、分類分割不変性（`B*(Π_1) = B*(Π_2)`）と5軸最小性を `Lean 4.36.0` 内で証明する。`LIQB1` へ降下させることで、誤衝突 `0 / 32`、消去ゼロの可逆 `XOR` 探索、クロックスキューのないクロックレス二線式 `NCL` `TH22` ヒステリシス、および確定結晶化時のみ発生する厳密な `300 K` ランダウアー消去（`2.870979 zJ/bit`）が実現する。

---

<div id="abstract" class="anchor-alias" aria-hidden="true"></div>

## 要旨

標準的な `LLM` トークナイザと古典的な同期式コンピュータアーキテクチャは共通の根本的ボトルネックを抱えている。すなわち、意味的・語用論的レールを欠くシャノン単独のチャネルエントロピー [1]、あるいはランダウアーの物理散逸下限 `k_B T ln 2` [2] に拘束された大域クロック同期ブールビット消去のいずれかに支配された単一の硬直した1次元列へ、多チャネルの意図を押し潰してしまう点である。論理可逆計算は読み出し前の強制熱散逸を回避し [3]、アルゴリズム構造理論は決定論的不変核と統計的雑音アンサンブルを分離するものの [4]、現代のソフトウェアインタフェースは依然として自然言語における調音速度と情報密度の結合のようなチャネル横断的意味 [5] を、線形 `BPE` サブワード頻度ヒストグラム [6] と非等方コサインベクトル空間 [7] へ平坦化している。

頻度ヒストグラム侵食と任意の分類学的列挙（`7`、`8`、`9`、または `N` 個の名称付き学派）の双方を排除するため、第1節では拘束物理観測量（`@root`、`@flux`、`@epist`、`@tempo`、`@joule`）から**普遍液体チャネル公式 `Λ*(T, ε, O)`** を定式化し、`Lean 4`（`lean/UCB/Liquid.lean`、定理 `L1`-`L8`）において**分類分割不変性**が実証文献のグループ化方法にかかわらず同一の導出基底を保証すること、および厳密な軸削除最小性がどの4軸部分集合も単射でないことを証明する。第2節では、世界の言語学、サイバネティクス、非連結形態論、非語彙的音声代替手段、矛盾許容論理、および非従来型・クロックレスシリコンにまたがる開放的かつ単調拡張可能な実証的証人集合（37編の一次研究 [8-37]、Crossref検証済み `DOI` `37 / 37` 件）を実体化する。第3節では `32` 対の重要不変量における**ヒストグラム侵食**を測定する（`BPE` + `int8` コサイン下の `11 / 32` 衝突に対し、`LIQB1` は `0 / 32`）。第4節では `16` の標準仕様にわたり**冗長性と流動性**を定量化する（`LIQB1` の `64` バイトに対する `4.625×-7.375×` の1次元膨張、`d_H = 1` における `100%` の無警告破損に対し `LIQB1` は `0%`、および `1 / N` 漸進的 `@flux` 減衰）。第5節では `64` バイト `LIQB1` バイナリ線形式とゲート演算子を定義する。第6節では**クロックレス二線式 `NCL` シリコン合成**（`liqb1-ncl-fluid-alu.sv`）と客観的な非ヒストグラム因果チャネル索引付けを規定する。第7節および第8節では、事前登録反証試験（`LIQL-F1`-`LIQL-F8`）、決定論的再生ダイジェスト（`sha256: 56a8fc6142f9303b...`）、および計測クラス直交性境界を提示する。

---

<div id="1-formula-over-enumeration-deriving-lambda-and-proving-partition-invariance" class="anchor-alias" aria-hidden="true"></div>

## 1. 列挙ではなく公式を：Λ*(T, ε, O) の導出と分割不変性の証明

学際的統合において学派の固定数（「`8`つの学派」など）を宣言すると、常に致命的な藁人形反論を招く。すなわち「*なぜ `7` や `9` や `1,000` ではないのか？*」という問いである。有限の列挙リストが測定しているのは構造的必然性ではなく文献収集の境界にすぎない（この方法論的欠陥は、最小プログラミングプリミティブに関する姉妹研究 [`/papers/ideal-language-derivation/`](/papers/ideal-language-derivation/) でも検証されている）。物理的・アルゴリズム的通信システムが調査バイアスを回避できるのは、**変分公式**からチャネル基底を導出し、分類学的再編成を行っても導出された基底が不変であることを証明した場合のみである。

`W` を言語学的・記号論的・物理ハードウェア的証人機構の開放的な実証集合とし、`ν(w) ∈ P(A ∪ O)` が各証人 `w` を必要とする直交物理観測量へ写像するとする。物理温度 `T`、目標近似精度 `ε`、および任意のドメイン拡張観測量 `O` に対し、**普遍液体チャネル公式**は次の最適化問題を解く。

`Λ*(T, ε, O) = argmin_{B ⊆ A ∪ O} Σ_{a ∈ B} w_a · I_erased(a) · k_B T ln 2   subject to   d_eff(B) ≥ ⌈log₂(1 / ε)⌉  and  H(S_ext | B) = 0`

ここで `I_erased(a)` は終端読み出し以前に軸 `a` に沿って消去される論理的非可逆ビット数を測り [2, 3]、`d_eff(B)` は連続精度 `ε` を保持する実効ビットプレーン深度であり、`H(S_ext | B) = 0` は構造・大きさ・極性・因果順序・エネルギー会計にわたる不変量制約上の残留エントロピーがゼロであることを要求する [4]。

`Λ*` を評価すると、5つの既約な中核物理観測量 `A_5` が分離される。

1. **`@root`（`Bit 0` - 可逆構造不変量）:** `XOR` 代数合成が論理ビット消去ゼロ（`(x ⊕ r) ⊕ r = x`）で成立する全単射的ロール・フィラー／関係骨格索引。
2. **`@flux`（`Bit 1` - 漸進的連続体分散）:** 指数オーバーフローを起こさずに単一ビット雑音下で `1 / N` の優雅な精度スケーリングを保つ有界ビットプレーン深度 [5]。
3. **`@epist`（`Bit 2` - 4状態矛盾許容極性）:** スカラー潰しなしに `NULL (0,0)`、`AFFIRMED (1,0)`、`REFUTED (0,1)`、`CONFLICT (1,1)` を区別する二線式 `(μ, λ)` 肯定証拠対反駁証拠 [6, 7]。
4. **`@tempo`（`Bit 3` - 非可換因果到着および位相）:** 遅延非依存の波面／時間同期分離 [5]。
5. **`@joule`（`Bit 4` - 物理散逸および計測クラス束）:** 厳格な物理計測境界（`measured_j != reported_j != est_j != unmetered`）を強制し、非可逆読み出しを `k_B T ln 2` で値付けする単調半束 [2]。

<div id="11-mechanized-lean-4-proof-of-partition-invariance-and-rank-5-minimality" class="anchor-alias" aria-hidden="true"></div>

### 1.1 分割不変性と階数5最小性の機械検証済み Lean 4 証明

`Λ*` がいかなる選択された学派数にも依存しないという数学的主張は、`Lean 4.36.0`（`lean/UCB/Liquid.lean`、定理 `L1`-`L8`）において公理やプレースホルダなし（`0 sorry`、カスタム公理 `0`）で機械化されており、[`/data/liquid-language/universal-channel-formula.json`](/data/liquid-language/universal-channel-formula.json) において経験的にも再検証されている。

| 定理ID | 形式命題（`lean/UCB/Liquid.lean`） | 科学的保証 |
| :--- | :--- | :--- |
| **`L1_partition_invariance`** | `p1.flatten = p2.flatten -> basisOfPartition p1 = basisOfPartition p2` | 証人を `1, 3, 5, 7, 8, 9, 12, 18,` あるいは `37` 個のクラスタに分類しても全く同一の `0x1F` 基底が生成される。 |
| **`L2_idempotent_witness_saturation`** | `join w b = b -> join b w = b` | `A_5` で覆われる実証文献をさらに追加しても冗長軸はゼロであり、外部軸は `ext_mask` を拡張する。 |
| **`L3a`-`L3e`** | `∃ s1 s2, s1 ≠ s2 ∧ dropAxis_k s1 = dropAxis_k s2` | 単一階層（`@root`、`@flux`、`@epist`、`@tempo`、`@joule`）のいずれを削除しても物理状態の衝突が生じ、`rank = 5` が最小である。 |
| **`L4_xor_reversible_zero_erasure`** | `(filler ^^^ role) ^^^ role = filler` | 可逆代数合成はコミット前の消去ビット数 `0` で完全な情報を保持する。 |
| **`L5_dual_rail_crystallizes_iff_xor`** | `dualRailCrystallizes (mu, lam) ↔ mu != lam` | 空隙 `(0,0)` も矛盾 `(1,1)` も、固体ルックアップ論理へ時期尚早に凍結されることはない。 |
| **`L6_ncl_th22_spacer_hysteresis`** | `TH22` reset, assert, and arrival-skew hold | クロックレス非同期二線式ゲートは大域クロックスキュー・グリッチを構造的に排除する。 |
| **`L7_meter_lattice_non_promotion`** | `combineMeter a b = .measured_j ↔ a = .measured_j ∧ b = .measured_j` | ソフトウェア／解析推定値がハードウェアシャント実測テレメトリとして偽装されることは決してない。 |
| **`L8_one_d_projection_non_injective`** | `∃ s1 s2, s1 ≠ s2 ∧ projectRigid1D s1 = projectRigid1D s2` | `Λ*` を構文のみへ1次元平坦化するいかなる射影も、異なる物理的意味を証明可能に消去する。 |

![図1：5層液体スコア、64バイト LIQB1 バイナリ線形式、および液体から固体への結晶化ゲート](/figures/liquid-language/five-tier-liquid-score.svg)

---

<div id="2-open-global-empirical-witness-corpus-37-doi-verified-sources" class="anchor-alias" aria-hidden="true"></div>

## 2. 開放的・国際的実証証人コーパス（DOI検証済み37文献）

研究知見を任意の番号付きクラブに閉じ込める代わりに、[`/data/liquid-language/global-witness-corpus.json`](/data/liquid-language/global-witness-corpus.json) は、各大陸・各種伝達モダリティ・非従来型物理計算基盤にわたる開放的かつ追記可能な実証証人コーパス（査読付き一次論文およびアーカイブ文献 `37` 報、Crossref および Handle `DOI` 解決により `37 / 37` 件をライブ検証済み）を索引付けしている。

### 2.1 1次元トークンテープを超える意味的・語用論的基盤とトポロジー

純粋に統計的なチャネル伝送が意味と文脈を破壊する理由は、独立した複数の情報理論研究プログラムによって解明されてきた。
- **構文・意味・語用論の三つ組と不確実性雲（中国）：** Zhong [8] は構文的シャノンビットが意味内容および語用的効用（`@root + @flux + @epist + @tempo`）へ統合的に結合されねばならないことを証明し、Li、Liu、および Gan [9] は3パラメータ雲滴 `(Ex, En, He)` を介して定性概念と定量概念の滑らかな分散を定式化した。
- **サイバネティクスにおける語用論的・定性的情報（ドイツ、ポーランド、イタリア）：** von Weizsäcker の新規性×確証の双対性に続き、Atmanspacher と Scheingraber [10] は力学的不安定点における語用論的情報を測定し、Kiełpiński により解析された Mazur のポーランド・サイバネティクス学派 [11] は自律制御ループ内の伝達情報（transinformation）を準情報（parainformation）および擬似情報（pseudoinformation）から分離し、Floridi [12] は強い意味的真理性証人（`@epist`）を確立した。
- **資源保存と動的場意味論（フランス、日本）：** Girard の線形論理 [13] は無制限な複製と暗黙の消去を線形の物理的資源会計（`@joule + @root`）に置き換え、Tsuda [14] は連結されたトークン文字列ではなく連続位相空間において状態軌道と文脈的立場を結合する動的神経「場（*Ba*）」を定式化した。

### 2.2 非連結・マルチモーダル・非語彙的な人間の符号化体系

人間の自然言語および形式伝達システムは、1次元線形テキストが多チャネル信号伝達の一つの損失的射影にすぎないことを示す多様な戦略を発達させてきた。
- **関係文法、ジャイナ教述定、多テープ・セム語形態論、および素性幾何学：** Kiparsky によるパーニニ『ヴャーカラナ』の形式的再構成 [15] は関係的 *kāraka* 構造グラフを線形語順から切り離し（`@root`）、Priest [16] は肯定・否定・双方・不定の状態を保持するジャイナ教の *Syādvāda / Saptabhaṅgī* パラメータ付き真理主張を定式化し（`@epist`）、Kiraz [17] はアラビア語／シリア語の非線形語根・語型形態論を同期並列有限状態テープとしてモデル化し（`@root + @tempo`）、Taylor [18] は物理的調音幾何学が部分字素の素性ビットへ直接写像される朝鮮文字 *訓民正音（Hunminjeongeum）* を分析した。
- **視空間手話、太鼓言語、口笛言語、結縄、および証拠性体系：** Brentari [19] は手話（`ASL` および同系言語）が非手指韻律文法階層と同期した複数の手指調音器官を同時伝送することを実証した（`@root + @flux + @tempo`）。Seifart ら [20] はアマゾン川流域の *Bora* 族の *Manguaré* スリットドラムが発話をリズミカルな母音間間隔と語彙声調へ圧縮する機構を計測し（`@flux + @tempo`）、Stern による古典的な通文化代替音声研究 [21] はスペクトルチャネルの切断がなぜ `5×-8×` 倍の補償的拡張を強いるのかを文書化した。Rialland [22] および Carreiras ら [23]（*Silbo Gomero* fMRI 神経画像研究）は、神経言語回路が連続的な非語彙的周波数変調を本来的に復号していることを証明した。Hyland [24] はアンデス地方の *Khipu*（キープ）の紐が平面的な1次元文字を超えた多層的な色彩・撚り方向・結び目レジスタを符号化することを記録した（`@root + @flux + @epist`）。Barnes [25] はアマゾンの *Tuyuca* 語があらゆる定動詞に必須の5経路認識的証拠性レールを埋め込んでいることを確立し（`@epist`）、Levinson [26] は言語横断的な幾何学的座標枠不変性を実証した（`@root + @flux`）。

### 2.3 クロックも IEEE 浮動小数点数も持たない非古典論理と物理シリコン計算

論理学とハードウェア工学の独立した潮流もまた、液体プリミティブをバイナリ回路内に直接実装してきた。
- **矛盾許容形式体系および2線式 `MAP` ハードウェア：** da Costa [27] は局所的矛盾が大域状態を自明化（爆発）させない非爆発論理を構築し、Abe、Akama、および Nakamatsu [28] は注釈付き2線式 `(μ, λ)` 束を、未確定 `(0,0)`・肯定 `(1,0)`・反駁 `(0,1)`・矛盾 `(1,1)` 信号を分離するハードウェア `MAP` `CMOS` 回路へ直接変換した。
- **可逆 `XOR` 結合、確率的ビットプレーン、無限接頭辞、および流体リザーバ：** Kanerva [29] は消去ゼロの代数的逆変換を持つ固定幅 `XOR` バイナリスパッタ符号化を導入した（`@root`）。Gaines [30] は単一ゲートの `AND`/`MUX` 確率的計算ストリームが `1 / N` の耐故障性を持つ滑らかな連続体混合を達成することを証明した。Escardó [31] は遅延 `2^N` 接頭辞ストリーム上の厳密実数計算が時期尚早な浮動小数点切り捨てを回避することを示し、Maass、Natschläger、および Markram [32] は線形読み出し結晶化の前に過渡的摂動を分離する動的液体状態マシン（`LSM`）を定式化した。
- **位相符号化、クロックレス二線式、断熱的、および確率的スピン・ハードウェア：** 後藤英一（Goto）の日本発パラメトロン [33] は、2値を双安定分数調波発振の位相差（`0` 対 `π`）として表現した。Fant と Brandt [34] はクロックレス二線式**ヌル規約論理（`NCL`）**を導入し、自己タイミング `(NULL, DATA_0, DATA_1)` 完了検出（`TH22` ヒステリシスゲート）によって大域クロックツリースキューを排除した。Takeuchi、Yamanashi、および Yoshikawa [35] は静的 `k_B T ln 2` スイッチング散逸境界を下回って動作する断熱的量子磁束パラメトロン（`AQFP`）超伝導ゲートを実証し、Camsari ら [36] および Borders ら [37] は熱雑音によって駆動される可逆双方向確率的 `p-bit` / `MTJ` イジング論理を実装した。

---

<div id="3-quantifying-histogram-erosion-bpe-cosine-collisions-vs-liqb1" class="anchor-alias" aria-hidden="true"></div>

## 3. ヒストグラム侵食の定量化：BPE + コサイン衝突 vs. LIQB1

[`/data/liquid-language/anti-histogram-erosion.json`](/data/liquid-language/anti-histogram-erosion.json) に収録された `32` 対の重要不変量に対する決定論的評価では、コーパス頻度トークン化（コサインしきい値 `0.92` で評価された `BPE` + `int8` 量子化バッグ埋め込み）と直接的な `LIQB1` 降下を、5つの危険ファミリにわたって対比している。
- **比較演算子境界の反転**（`x < 100` 対 `x <= 100`、`v > 0` 対 `v >= 0`）。
- **ハードウェア部品識別子の近傍対**（`INA3221` 対 `INA238`、`STM32H7` 対 `STM32F7`、`QCM6490` 対 `QCM6498`）。
- **物理 `SI` 対ヤード・ポンド法次元タグ**（`unit=lbf_s` 対 `unit=N_s`、`torque=mN_m` 対 `torque=N_m`）。
- **矛盾許容レールおよびラップ／検査付き算術不変量**（`confirmed(1,0)` 対 `conflicted(1,1)`、`u32_wrapping_add` 対 `i32_checked_add`）。
- **計測クラス権限の分離**（`measured_j` 対 `reported_j`、`measured_j` 対 `est_j`、`est_j` 対 `unmetered`）。

決定論的 `BPE` + `int8` コサイン集約の下では、不変量対の **`11 / 32`（`34.38%`）** がコサイン `0.92` を超えて衝突し、相反する安全境界、ハードウェアモニタ、またはエネルギー制度を区別不能な近傍として扱う。`LIQB1`（`@root` 素性ビット + `16` バイト `BLAKE3` 接頭辞）へ降下させた場合、衝突する対は **`0 / 32`（`0.00%`）** となる（同一長 `64` バイトフレーム間で `min d_H = 197` ビット）。

---

<div id="4-redundancy-vs-fluidity-and-graceful-1n-bitplane-scaling" class="anchor-alias" aria-hidden="true"></div>

## 4. 冗長性 vs. 流動性と優雅な 1/N ビットプレーンスケーリング

[`/data/liquid-language/redundancy-vs-fluidity.json`](/data/liquid-language/redundancy-vs-fluidity.json) における `16` の標準マルチティアシステム仕様（`S01`-`S16`）の評価は、古典的1次元表現の罠の両側面を定量化する。

| 表現方式 | `64 B` `LIQB1` に対するペイロード比 | 単一ビット反転の無警告破損 | 軟連続体誤差（`8..256` ビット） | 壊滅的指数／INF発生率 |
| :--- | :--- | :--- | :--- | :--- |
| **1次元連結トークンテキスト** | `4.625×-7.375×`（平均 `5.703×`、代替音声に一致 [21]） | 可変（無保護文字列トークン） | 冗長な ASCII 構文解析を要する | 浮動小数点パーサ不一致時に高率 |
| **1次元密パッキング（`d_H = 1`）** | `0.219×-0.312×`（`14-20 B`） | `100.0%` 無警告破損（妥当に見える別名化） | 該当なし | 該当なし |
| **IEEE-754 固定浮動小数点プレーン** | 固定 `32` または `64` ビット・スカラー | ビット位置非対称 | 最大 `43.8%`（`>= 2×` 跳躍または `NAN`/`INF` [30]） | `28.1%-62.5%` |
| **5層液体形式（`LIQB1`）** | `1.000×`（`64 B` 固定キャッシュライン） | `0.0%`（`100%` `BLAKE3` 接頭辞検出） | 厳密な **`1 / N`**（`[0.125, 0.0625, 0.03125, 0.015625, 0.003906]`） | `8..256` ビット全域で **`0.0%`** |

---

<div id="5-wire-format-liqb1-and-zero-erasure-vs-crystallization-operations" class="anchor-alias" aria-hidden="true"></div>

## 5. 線形式（LIQB1）と消去ゼロ演算 vs. 結晶化演算

すべての `.liq` スコアは決定論的に `64` バイト・キャッシュラインのバイナリフレーム（`LIQB1`）へコンパイルされ、そのビット厳密なゴールデンベクタは [`/data/liquid-language/liqb1-fluid-binary-vectors.json`](/data/liquid-language/liqb1-fluid-binary-vectors.json) に格納されている。

| バイトオフセット | 幅 | 階層 | フィールド内容 |
| :--- | :--- | :--- | :--- |
| `0..8` | `8 B` | ヘッダ | マジック `LIQB\x01\x00\x00\x00` + スキーマバージョン |
| `8..16` | `8 B` | `@root` | 素性 `L*_φ` コンビネータビット、層、関係演算子、`SI` 単位コード |
| `16..24` | `8 B` | `@flux` | 確率的ビットプレーン連続体密度ワード（`1 / N` ハミング重み符号化） |
| `24..32` | `8 B` | `@epist` (μ) | 正の肯定証拠ビットマスク |
| `32..40` | `8 B` | `@epist` (λ) | 負の反駁証拠ビットマスク |
| `40..48` | `8 B` | `@tempo` + `@joule` | 位相索引、`SC-1` スペクトル境界、計測クラスID、ランダウアー上限、粘性ポリシー |
| `48..64` | `16 B` | 完全性 | ドメイン分離された因果 `BLAKE3` 検証接頭辞 |

可逆構造探索の間、ロール・フィラー合成は `C = A ⊕ rotl(B, r)` を計算する（論理消去ビット数 `0` = 非可逆熱 `0 k_B T ln 2` [3, 29]）。非可逆ランダウアー散逸は終端の固体結晶化（`C(z) = 1`）のみに厳密に隔離され、ここで `448` 個の液体ビットが確定した `64` ビット・ルックアップキーへ縮約される（`300 K` における `CODATA 2022` 下限 `448 × 2.870979 zJ/bit = 1,286.198592 zJ = 1.286199 aJ`）。

---

<div id="6-clockless-dual-rail-ncl-silicon-synthesis-and-non-histogram-causal-indexing" class="anchor-alias" aria-hidden="true"></div>

## 6. クロックレス二線式 NCL シリコン合成と非ヒストグラム因果索引付け

クロック同期 CMOS レジスタは、すべての中間液体信号に大域的最悪クリティカルパスのクロックパルスへの追従を強制し、多チャネルの到着時刻が異なるときはいつでもタイミングハザードを再導入する。`.liq` / `LIQB1` を**クロックレス二線式 `NCL`**（`fant_brandt_1996` [34]、定理 `L6_ncl_th22_spacer_hysteresis` で機械証明済み）へ降下させることで、データ極性と完了検出の双方を同一の差動レール `(μ, λ)` 上に符号化する。
- `NULL_WAIT (0,0)`: 到着不完全／証拠不足スペーサ。
- `AFFIRMED (1,0)` および `REFUTED (0,1)`: 完了した単一勝者確定（`C(z) = μ ⊕ λ = 1`）。
- `CONFLICT (1,1)`: 矛盾許容緊張状態（`μ ∧ λ = 1`）。外部統合または計測が緊張を解消するまで、時期尚早なルックアップ確定を阻止する [28]。

`TH22` ヒステリシスは、両レールが正常に到着するまで部分遷移 `(1,0)` または `(0,1)` において直前の出力を保持するため、`16 / 16` の検証済みゲート遷移ベクタがスキュー・グリッチなしで実行され（`causal-channel-index-benchmark.json`）、論理合成可能な SystemVerilog（`ucb-liquid` 内の `liqb1_ncl_fluid_alu`）として直接出力される。物理ゲートと並び、5層因果索引付けは古典的 `BM25` 語彙頻度バッグが `11 / 32` の不変量反転衝突を起こす場面でも `0 / 32` のエイリアシングを保つ（[`/data/liquid-language/causal-channel-index-benchmark.json`](/data/liquid-language/causal-channel-index-benchmark.json)）。

![図2：導出された普遍チャネル公式 Λ*、任意グループ化に対する分割不変性、およびクロックレス二線式 NCL シリコン](/figures/liquid-language/derived-channel-formula-and-ncl-silicon.svg)

---

<div id="7-pre-registered-falsifiers-liql-f1-liql-f8-and-bit-exact-replay" class="anchor-alias" aria-hidden="true"></div>

## 7. 事前登録反証試験（LIQL-F1-LIQL-F8）とビット厳密再生

[`/data/liquid-language/falsifier-report-liql.json`](/data/liquid-language/falsifier-report-liql.json) に収録された全8件の事前登録反証試験は、`scripts/liquid-language/run_liquid_experiments.py --verify-replay` によってビット単位で同一に再生される。

| 反証試験 | 検証対象仮説 | 実測結果 | 判定 |
| :--- | :--- | :--- | :--- |
| **`LIQL-F1`** | `BPE` + `int8` コサイン下で重要対の `>= 9 / 32` が衝突するのに対し `LIQB1` は `0 / 32` | `11 / 32` vs. `0 / 32`（`min d_H = 197` ビット） | `PASS` |
| **`LIQL-F2`** | 1次元連結トークン列は `64` バイト `LIQB1` に対して `4.6×-7.4×` 膨張する | `4.625×-7.375×`（平均 `5.703×`） | `PASS` |
| **`LIQL-F3`** | `d_H = 1` 直列パッキングは `100%` の `1` ビット無警告破損を被るのに対し `LIQB1` は `0%` | `100%` vs. `0.0%`（`BLAKE3` 接頭辞が `100%` 捕捉） | `PASS` |
| **`LIQL-F4`** | `@flux` ビットプレーンは `8..256` ビットにわたり厳密に `1 / N` で劣化（`NAN`/`INF` は `0%`） | `[0.125 .. 0.003906]`、スパイク `0.0%` | `PASS` |
| **`LIQL-F5`** | `2` 線式 `(μ, λ)` `MAP` `CMOS` ゲートが `(1,1)` 矛盾と `(0,0)` 空隙を保持する | `16 / 16` ゲートベクタ完全一致 | `PASS` |
| **`LIQL-F6`** | `XOR` 結合は `0` ビット消去、確定 `C(z) = 1` は `300 K` で `448` ビット消去する | `A_recovered == A`、下限 `1,286.198592 zJ` | `PASS` |
| **`LIQL-F7`** | 導出 `Λ*` は `K ∈ {1,3,5,7,8,9,12,18,37}` で分割不変、階数 `5`、`DOI` `37/37` | 全 `K` で `0x1F`、削除対 `5` 件、`DOI` `37/37` | `PASS` |
| **`LIQL-F8`** | クロックレス `NCL` `TH22` ヒステリシスはグリッチなし；因果非ヒストグラム索引が `4` 状態位相と計測器を分離 | `16 / 16` `TH22` スキュー安全；索引衝突 `0 / 32` | `PASS` |

### 完全検証済みアーティファクトマニフェスト（`/data/liquid-language/`）

`/data/liquid-language/` 配下の全 `9` 個の決定論的 JSON ファイルはビット単位で再現される（`REPLAY_OK: 9/9`、マニフェスト `sha256: 56a8fc6142f9303bb68dc35229d77653eee0c531e09a4240637bed84f9e68c35`）。

| アーティファクトパス | サイズ（B） | SHA-256 接頭辞 | 科学的内容 |
| :--- | :--- | :--- | :--- |
| [`/data/liquid-language/universal-channel-formula.json`](/data/liquid-language/universal-channel-formula.json) | `3,308` | `f6c747904a04a306...` | 変分導出 `Λ*`、`Lean 4` `L1`-`L8` 証明、分割不変性 `K ∈ {1..37}`、階数 `5` 最小性 |
| [`/data/liquid-language/global-witness-corpus.json`](/data/liquid-language/global-witness-corpus.json) | `23,358` | `e44e1961491b3628...` | 開放的 `37` 報の国際モダリティ・非従来型ハードウェア証人集合（検証済み `DOI` `37 / 37` 件） |
| [`/data/liquid-language/citation-registry-verified.json`](/data/liquid-language/citation-registry-verified.json) | `22,700` | `dab21a3d0729a1c1...` | 全 `37` 件の文献引用に対する Crossref + Handle `200 OK` ライブ検証記録 |
| [`/data/liquid-language/anti-histogram-erosion.json`](/data/liquid-language/anti-histogram-erosion.json) | `19,260` | `5c8849fde9ecfc9b...` | `32` 対の重要不変量（`BPE`+`int8` 衝突 `11/32` vs. `LIQB1` `0/32`） |
| [`/data/liquid-language/redundancy-vs-fluidity.json`](/data/liquid-language/redundancy-vs-fluidity.json) | `8,308` | `effc87dbb3b2621f...` | `16` 仕様（1次元 `4.625×-7.375×` vs. `LIQB1`、`d_H = 1`）+ `8..256` ビット `1 / N` 曲線 |
| [`/data/liquid-language/liqb1-fluid-binary-vectors.json`](/data/liquid-language/liqb1-fluid-binary-vectors.json) | `11,364` | `d9463d6e92c0f613...` | ゴールデン `64` バイト `LIQB1` フレーム、消去ゼロ `XOR`、`16` 個の2線式 `CMOS` ベクタ、`300 K` ランダウアー |
| [`/data/liquid-language/causal-channel-index-benchmark.json`](/data/liquid-language/causal-channel-index-benchmark.json) | `2,956` | `27a8e00e4baaa8a9...` | クロックレス `NCL` `TH22` ヒステリシス遷移 + 非ヒストグラム因果索引 vs. `BM25` |
| [`/data/liquid-language/falsifier-report-liql.json`](/data/liquid-language/falsifier-report-liql.json) | `3,129` | `c9612688c9895d4a...` | `LIQL-F1`-`LIQL-F8` 決定論的評価（`8 / 8 PASS`） |
| [`/data/liquid-language/manifest.json`](/data/liquid-language/manifest.json) | - | `56a8fc6142f9303b...` | 全 `8` データファイルにわたる内容アドレス `SHA-256` ダイジェスト台帳 |

---

<div id="8-scope-boundaries-and-measurement-orthogonality" class="anchor-alias" aria-hidden="true"></div>

## 8. 適用範囲の境界と計測の直交性

`scripts/liquid-language/run_liquid_experiments.py` によって計算されたすべての経験的ベンチマークは、厳密な解析的物理定数（`300 K` における `CODATA 2022` `k_B T ln 2` = `2.870979 zJ/bit`、`448` ビット縮約あたり `1,286.198592 zJ`）と並置された決定論的ソフトウェア実行（`unmetered`）を表す。定理 `L7_meter_lattice_non_promotion` により、解析的下限やシミュレートされたソフトウェア実行が基板壁電力（`measured_j`）としてラベル付けされることはなく、チップ内カウンタ（`reported_j`）やスイッチング推定（`est_j`）と合算または比率化されることも決してない。

---

<div id="references" class="anchor-alias" aria-hidden="true"></div>

## 参考文献（100% ライブ検証済み Crossref & Handle DOI）

<ol data-refs="1">
  <li>C. E. Shannon, "A Mathematical Theory of Communication," <i>Bell System Technical Journal</i>, vol. 27, no. 3, pp. 379–423, 1948. doi:<a href="https://doi.org/10.1002/j.1538-7305.1948.tb01338.x">10.1002/j.1538-7305.1948.tb01338.x</a></li>
  <li>R. Landauer, "Irreversibility and Heat Generation in the Computing Process," <i>IBM Journal of Research and Development</i>, vol. 5, no. 3, pp. 183–191, 1961. doi:<a href="https://doi.org/10.1147/rd.53.0183">10.1147/rd.53.0183</a></li>
  <li>C. H. Bennett, "Logical Reversibility of Computation," <i>IBM Journal of Research and Development</i>, vol. 17, no. 6, pp. 525–532, 1973. doi:<a href="https://doi.org/10.1147/rd.176.0525">10.1147/rd.176.0525</a></li>
  <li>A. N. Kolmogorov, "Three Approaches to the Quantitative Definition of Information," <i>International Journal of Computer Mathematics</i>, vol. 2, no. 1–4, pp. 157–168, 1968. doi:<a href="https://doi.org/10.1080/00207166808803030">10.1080/00207166808803030</a></li>
  <li>C. Coupé, Y. M. Oh, D. Dediu, and F. Pellegrino, "Different languages, similar encoding efficiency: Comparable information rates across the human communicative niche," <i>Science Advances</i>, vol. 5, no. 9, eaaw2594, 2019. doi:<a href="https://doi.org/10.1126/sciadv.aaw2594">10.1126/sciadv.aaw2594</a></li>
  <li>R. Sennrich, B. Haddow, and A. Birch, "Neural Machine Translation of Rare Words with Subword Units," in <i>Proceedings of ACL</i>, pp. 1715–1725, 2016. doi:<a href="https://doi.org/10.18653/v1/P16-1162">10.18653/v1/P16-1162</a></li>
  <li>K. Ethayarajh, "How Contextual are Contextualized Word Representations? Comparing the Geometry of BERT, ELMo, and GPT-2 Embeddings," in <i>Proceedings of EMNLP-IJCNLP</i>, pp. 55–65, 2019. doi:<a href="https://doi.org/10.18653/v1/D19-1006">10.18653/v1/D19-1006</a></li>
  <li>Y. Zhong, "A theory of semantic information," <i>China Communications</i>, vol. 14, no. 1, pp. 1–17, 2017. doi:<a href="https://doi.org/10.1109/CC.2017.7839754">10.1109/CC.2017.7839754</a></li>
  <li>D. Li, C. Liu, and W. Gan, "A new cognitive model: Cloud model," <i>International Journal of Intelligent Systems</i>, vol. 24, no. 3, pp. 357–375, 2009. doi:<a href="https://doi.org/10.1002/int.20340">10.1002/int.20340</a></li>
  <li>H. Atmanspacher and H. Scheingraber, "Pragmatic information and dynamical instabilities in a multimode continuous-wave dye laser," <i>Canadian Journal of Physics</i>, vol. 68, no. 7–8, pp. 728–737, 1990. doi:<a href="https://doi.org/10.1139/p90-105">10.1139/p90-105</a></li>
  <li>K. Kiełpiński, "Informacja pozorna i fałszywa w jakościowej teorii informacji (Marian Mazur's Qualitative Information Theory)," <i>Cybersecurity and Law</i>, vol. 10, no. 2, 2023. doi:<a href="https://doi.org/10.35467/cal/169305">10.35467/cal/169305</a></li>
  <li>L. Floridi, "Outline of a Theory of Strongly Semantic Information," <i>Minds and Machines</i>, vol. 14, no. 2, pp. 197–222, 2004. doi:<a href="https://doi.org/10.1023/B:MIND.0000021684.50925.c9">10.1023/B:MIND.0000021684.50925.c9</a></li>
  <li>J.-Y. Girard, "Linear logic," <i>Theoretical Computer Science</i>, vol. 50, no. 1, pp. 1–101, 1987. doi:<a href="https://doi.org/10.1016/0304-3975(87)90045-4">10.1016/0304-3975(87)90045-4</a></li>
  <li>I. Tsuda, "Toward an interpretation of dynamic neural activity in terms of chaotic dynamical systems," <i>Behavioral and Brain Sciences</i>, vol. 24, no. 5, pp. 793–810, 2001. doi:<a href="https://doi.org/10.1017/S0140525X01000097">10.1017/S0140525X01000097</a></li>
  <li>P. Kiparsky, "On the Architecture of Pāṇini's Grammar," in <i>Sanskrit Computational Linguistics</i>, LNCS, Springer, pp. 33–94, 2009. doi:<a href="https://doi.org/10.1007/978-3-642-00155-0_2">10.1007/978-3-642-00155-0_2</a></li>
  <li>G. Priest, "Jaina Logic: A Contemporary Perspective," <i>History and Philosophy of Logic</i>, vol. 29, no. 3, pp. 263–278, 2008. doi:<a href="https://doi.org/10.1080/01445340701690233">10.1080/01445340701690233</a></li>
  <li>G. A. Kiraz, "Multitiered Nonlinear Morphology Using Multitape Finite Automata: A Case Study on Syriac and Arabic," <i>Computational Linguistics</i>, vol. 26, no. 1, pp. 77–105, 2000. doi:<a href="https://doi.org/10.1162/089120100561647">10.1162/089120100561647</a></li>
  <li>I. Taylor, "The Korean Writing System: An Alphabet? A Syllabary? A Logography?," in <i>Processing of Visible Language</i>, Springer, pp. 67–82, 1980. doi:<a href="https://doi.org/10.1007/978-1-4684-1068-6_5">10.1007/978-1-4684-1068-6_5</a></li>
  <li>D. Brentari, <i>A Prosodic Model of Sign Language Phonology</i>, MIT Press, 1998. doi:<a href="https://doi.org/10.7551/mitpress/5644.001.0001">10.7551/mitpress/5644.001.0001</a></li>
  <li>F. Seifart, J. Meyer, S. Grawunder, and L. Dentel, "Reducing language to rhythm: Amazonian Bora drummed language exploits speech rhythm for long-distance communication," <i>Royal Society Open Science</i>, vol. 5, 170354, 2018. doi:<a href="https://doi.org/10.1098/rsos.170354">10.1098/rsos.170354</a></li>
  <li>T. Stern, "Drum and Whistle Languages: An Analysis of Speech Surrogates," <i>American Anthropologist</i>, vol. 59, no. 3, pp. 487–506, 1957. doi:<a href="https://doi.org/10.1525/aa.1957.59.3.02a00070">10.1525/aa.1957.59.3.02a00070</a></li>
  <li>A. Rialland, "Phonological and phonetic aspects of whistled languages," <i>Phonology</i>, vol. 22, no. 2, pp. 237–271, 2005. doi:<a href="https://doi.org/10.1017/S0952675705000552">10.1017/S0952675705000552</a></li>
  <li>M. Carreiras, J. López, F. Rivero, and D. Corina, "Neural processing of a whistled language," <i>Nature</i>, vol. 433, pp. 31–32, 2005. doi:<a href="https://doi.org/10.1038/433031a">10.1038/433031a</a></li>
  <li>S. Hyland, "Writing with Twisted Cords: The Inscriptive Capacity of Andean Khipus," <i>Current Anthropology</i>, vol. 58, no. 3, pp. 412–419, 2017. doi:<a href="https://doi.org/10.1086/691682">10.1086/691682</a></li>
  <li>J. Barnes, "Evidentials in the Tuyuca Verb," <i>International Journal of American Linguistics</i>, vol. 50, no. 3, pp. 255–271, 1984. doi:<a href="https://doi.org/10.1086/465835">10.1086/465835</a></li>
  <li>S. C. Levinson, <i>Space in Language and Cognition: Explorations in Cognitive Diversity</i>, Cambridge University Press, 2003. doi:<a href="https://doi.org/10.1017/CBO9780511613609">10.1017/CBO9780511613609</a></li>
  <li>N. C. A. da Costa, "On the theory of inconsistent formal systems," <i>Notre Dame Journal of Formal Logic</i>, vol. 15, no. 4, pp. 497–510, 1974. doi:<a href="https://doi.org/10.1305/ndjfl/1093891487">10.1305/ndjfl/1093891487</a></li>
  <li>J. M. Abe, S. Akama, and K. Nakamatsu, <i>Introduction to Annotated Logics: Foundations for Paracomplete and Paraconsistent Reasoning</i>, Springer, 2015. doi:<a href="https://doi.org/10.1007/978-3-319-17912-4">10.1007/978-3-319-17912-4</a></li>
  <li>P. Kanerva, "Binary spatter-coding of ordered k-tuples," in <i>Artificial Neural Networks (ICANN 96)</i>, LNCS vol. 1112, pp. 869–873, 1996. doi:<a href="https://doi.org/10.1007/3-540-61510-5_146">10.1007/3-540-61510-5_146</a></li>
  <li>B. R. Gaines, "Stochastic Computing Systems," in <i>Advances in Information Systems Science</i>, vol. 2, pp. 37–172, 1969. doi:<a href="https://doi.org/10.1007/978-1-4899-5841-9_2">10.1007/978-1-4899-5841-9_2</a></li>
  <li>M. H. Escardó, "Infinite sets that admit fast exhaustive search," in <i>Proceedings of the 22nd IEEE Symposium on Logic in Computer Science (LICS)</i>, pp. 443–452, 2007. doi:<a href="https://doi.org/10.1109/LICS.2007.25">10.1109/LICS.2007.25</a></li>
  <li>W. Maass, T. Natschläger, and H. Markram, "Real-Time Computing Without Stable States: A New Framework for Neural Computation Based on Perturbations," <i>Neural Computation</i>, vol. 14, no. 11, pp. 2531–2560, 2002. doi:<a href="https://doi.org/10.1162/089976602760407955">10.1162/089976602760407955</a></li>
  <li>E. Goto, "The Parametron, a Digital Computing Element which Utilizes Parametric Oscillation," <i>Proceedings of the IRE</i>, vol. 47, no. 8, pp. 1304–1316, 1959. doi:<a href="https://doi.org/10.1109/JRPROC.1959.287195">10.1109/JRPROC.1959.287195</a></li>
  <li>K. M. Fant and S. A. Brandt, "NULL Convention Logic: A Complete and Consistent Logic for Asynchronous Digital Circuit Synthesis," in <i>Proceedings of IEEE ASAP</i>, pp. 261–273, 1996. doi:<a href="https://doi.org/10.1109/ASAP.1996.542821">10.1109/ASAP.1996.542821</a></li>
  <li>N. Takeuchi, Y. Yamanashi, and N. Yoshikawa, "Energy efficiency of adiabatic superconductor logic," <i>Superconductor Science and Technology</i>, vol. 28, no. 1, 015003, 2015. doi:<a href="https://doi.org/10.1088/0953-2048/28/1/015003">10.1088/0953-2048/28/1/015003</a></li>
  <li>K. Y. Camsari, R. Faria, B. M. Sutton, and S. Datta, "Stochastic p-Bits for Invertible Logic," <i>Physical Review X</i>, vol. 7, no. 3, 031014, 2017. doi:<a href="https://doi.org/10.1103/PhysRevX.7.031014">10.1103/PhysRevX.7.031014</a></li>
  <li>W. A. Borders, A. Z. Pervaiz, S. Fukami, K. Y. Camsari, H. Ohno, and S. Datta, "Integer factorization using stochastic magnetic tunnel junctions," <i>Nature</i>, vol. 573, pp. 390–393, 2019. doi:<a href="https://doi.org/10.1038/s41586-019-1557-9">10.1038/s41586-019-1557-9</a></li>
</ol>
