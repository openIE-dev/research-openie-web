---
title: "感覚チャネル崩壊を超えて：完全な 7×4 生物物理入力アトラス、指示三角形定理、および液体言語における多チャネル意図表現"
deck: "7種の物理エネルギー・場キャリアと4段階の因果変換深度からなる28セルの生体・シリコン間入力空間を導出し、現代のブレイン・コンピュータ・インタフェース（BCI）からテキストへのパイプラインにおける平均86.3%の容量損失を監査し、指示三角形定理および任意の @joule 実行時分離を定式化して、64バイトの液体言語バイナリ線形式バージョン1（LIQB1）フレームにおける120/120件の多チャネル意図試行を検証する。"
lang: "ja"
source: "sensory-channel-collapse-bci-intent"
complete: true
---

<div id="beyond-sensory-channel-collapse-a-complete-74-biophysical-input-atlas-the-referent-triangle-theorem-and-multi-channel-intent-in-liquid-language" class="anchor-alias" aria-hidden="true"></div>

<ul id="terms" class="sr-only" aria-label="定義された頭字語と略語">
  <li>AAC: 拡大・代替コミュニケーション（Augmentative and Alternative Communication）</li>
  <li>ACh: アセチルコリン神経修飾物質（Acetylcholine）</li>
  <li>ACM: 計算機学会（Association for Computing Machinery）</li>
  <li>AI: 人工知能（Artificial Intelligence）</li>
  <li>ALS: 筋萎縮性側索硬化症（Amyotrophic Lateral Sclerosis）</li>
  <li>ASAP: 特定用途向けシステム・アーキテクチャ・プロセッサ会議</li>
  <li>ASCII: 情報交換用米国標準コード</li>
  <li>ASHA: 米国言語聴覚学会（American Speech-Language-Hearing Association）</li>
  <li>BCG: 心弾動図・機械的心臓反動センシング（Ballistocardiography）</li>
  <li>BCI: ブレイン・コンピュータ・インタフェース（Brain-Computer Interface）</li>
  <li>BLAKE3: 16バイト LIQB1 因果フレーム完全性に用いる暗号学的ハッシュ関数</li>
  <li>BMI: ブレイン・マシン・インタフェース（Brain-Machine Interface）</li>
  <li>BOLD: 血中酸素濃度依存磁気共鳴コントラスト（Blood-Oxygen-Level-Dependent）</li>
  <li>BPE: バイト対符号化（Byte Pair Encoding）</li>
  <li>CACM: Communications of the ACM</li>
  <li>CER: 文字誤り率（Character Error Rate）</li>
  <li>CMOS: 相補型金属酸化膜半導体</li>
  <li>CO2: 二酸化炭素</li>
  <li>CODATA: 国際科学会議データ委員会</li>
  <li>CONFLICT: 矛盾許容二線式 (1,1) 同時肯定・反駁状態</li>
  <li>CPU: 中央演算処理装置</li>
  <li>CTRL: 神経筋制御研究機関接頭辞（CTRL-labs）</li>
  <li>DA: ドーパミン神経修飾物質（Dopamine）</li>
  <li>DOF: 自由度（Degrees of Freedom）</li>
  <li>DOI: デジタルオブジェクト識別子（Digital Object Identifier）</li>
  <li>DVS: 非同期イベントカメラ・動的視覚センサ（Dynamic Vision Sensor）</li>
  <li>ECG: 心電図（Electrocardiography）</li>
  <li>ECoG: 硬膜下皮質脳波記録（Electrocorticography）</li>
  <li>EDA: 皮膚電気活動（Electrodermal Activity）</li>
  <li>EEG: 脳波（Electroencephalography）</li>
  <li>EGG: 胃電図・腸管緩徐波記録（Electrogastrography）</li>
  <li>EMG: 筋電図（Electromyography）</li>
  <li>EOG: 眼電図・角膜網膜双極子センシング（Electrooculography）</li>
  <li>ERN: 前頭中心部エラー関連陰性電位（Error-Related Negativity）</li>
  <li>FAIR: Fundamental AI Research</li>
  <li>FSCV: 高速スキャンサイクリックボルタンメトリ（Fast-Scan Cyclic Voltammetry）</li>
  <li>GEVI: 遺伝的コード化膜電位指示薬（Genetically Encoded Voltage Indicator）</li>
  <li>GPT: 生成的事前学習トランスフォーマ（Generative Pre-trained Transformer）</li>
  <li>HbO2: 酸素化ヘモグロビン（Oxygenated Hemoglobin）</li>
  <li>HbR: 脱酸素化ヘモグロビン（Deoxygenated Hemoglobin）</li>
  <li>HCI: ヒューマン・コンピュータ・インタラクション（Human-Computer Interaction）</li>
  <li>HRV: 心拍変動（Heart Rate Variability）</li>
  <li>HTML: ハイパーテキストマークアップ言語</li>
  <li>IEEE: 電気電子技術者協会</li>
  <li>INF: IEEE-754 浮動小数点無限大例外状態</li>
  <li>JSON: JavaScript Object Notation</li>
  <li>LC: 脳幹ノルアドレナリン神経核・青斑核（Locus Coeruleus）</li>
  <li>LFP: 局所電場電位（Local Field Potential）</li>
  <li>LIQB: 液体言語バイナリ・マジックヘッダ接頭辞</li>
  <li>LIQB1: 液体言語バイナリ線形式バージョン1（64バイトフレーム）</li>
  <li>LLM: 大規模言語モデル（Large Language Model）</li>
  <li>LM: 言語モデル（Language Model）</li>
  <li>LUT6: 6入力ルックアップテーブル</li>
  <li>MAE: 平均絶対誤差（Mean Absolute Error）</li>
  <li>MAP: 2値注釈付き矛盾許容論理（Paraconsistent Annotated Logic with Annotation of Two Values）</li>
  <li>MCG: 心磁図（Magnetocardiography）</li>
  <li>MEA: 微小電極アレイ（Microelectrode Array）</li>
  <li>MEG: 脳磁図（Magnetoencephalography）</li>
  <li>MLP: 多層パーセプトロン神経回路網（Multi-Layer Perceptron）</li>
  <li>MMG: 筋音図・外側筋圧センシング（Mechanomyography）</li>
  <li>MUAP: 運動単位活動電位（Motor-Unit Action Potential）</li>
  <li>MUX: マルチプレクサ</li>
  <li>NAN: 非数（Not-a-Number）IEEE-754 浮動小数点例外状態</li>
  <li>NCL: ヌル規約論理（Null Convention Logic）クロックレス二線式ハードウェアファミリ</li>
  <li>NE: ノルエピネフリン（Norepinephrine）</li>
  <li>NEJM: New England Journal of Medicine</li>
  <li>NULL: 二線式 (0,0) 証拠不十分待機スペーサ</li>
  <li>NV: ダイヤモンド中の窒素-空孔量子スピン欠陥（Nitrogen-Vacancy）</li>
  <li>NWB: Neurodata Without Borders 標準コンテナスキーマ</li>
  <li>OD: 光学密度（Optical Density）</li>
  <li>OPM: 光ポンピング磁力計（Optically Pumped Magnetometer）</li>
  <li>P300: 300 ms 付近の頭頂部陽性事象関連電位</li>
  <li>PASS: 事前登録反証試験合格</li>
  <li>PNAS: 米国科学アカデミー紀要（Proceedings of the National Academy of Sciences）</li>
  <li>RAPL: Running Average Power Limit チップ内エネルギーカウンタ・インタフェース</li>
  <li>REFUTED: 二線式 (0,1) 負の拒否権または反駁状態</li>
  <li>REPLAY: 決定論的ビット完全検証チェック接頭辞</li>
  <li>REST: Representational State Transfer</li>
  <li>RNN: 再帰型ニューラルネットワーク（Recurrent Neural Network）</li>
  <li>ROI: 関心領域（Region of Interest）</li>
  <li>ROLE: 代数的 Kanerva 超次元ロールベクトル接頭辞</li>
  <li>SCBI: 感覚チャネル崩壊および BCI 意図反証試験ファミリ</li>
  <li>SCR: 皮膚コンダクタンス反応（Skin Conductance Response）</li>
  <li>SHA: セキュアハッシュアルゴリズム（Secure Hash Algorithm）</li>
  <li>SI: 国際単位系</li>
  <li>SIGGRAPH: Special Interest Group on Computer Graphics and Interactive Techniques</li>
  <li>SONIC: 超音波高レート神経インタフェースアーキテクチャ</li>
  <li>SQUID: 超伝導量子干渉計（Superconducting Quantum Interference Device）</li>
  <li>SSVEP: 定常状態視覚誘発電位（Steady-State Visually Evoked Potential）</li>
  <li>TH22: 2-of-2 ヌル規約論理ヒステリシスゲート</li>
  <li>TPAMI: IEEE Transactions on Pattern Analysis and Machine Intelligence</li>
  <li>TTS: テキスト音声合成（Text-to-Speech）</li>
  <li>UCB: 普遍符号化基底（Universal Coding Basis）</li>
  <li>ULEEN: 超低エネルギーエッジ重みなし神経回路網（Ultra Low-Energy Edge Weightless Neural Network）</li>
  <li>URL: 統一資源位置指定子</li>
  <li>US: 超音波機械的イメージング（Ultrasound）</li>
  <li>VOC: 揮発性有機化合物（Volatile Organic Compound）</li>
  <li>VSA: ベクトル記号アーキテクチャ（Vector Symbolic Architecture）</li>
  <li>WNN: ルックアップテーブルを用いる重みなし神経回路網（Weightless Neural Network）</li>
  <li>XOR: 排他的論理和・可逆ビット演算子</li>
</ul>

<p class="font-mono text-xs text-brand-slate mb-6">
  対話型シミュレータ: <a href="/living/liquid-channels/">/living/liquid-channels/</a> · 決定論的領収書（<code>10 / 10</code> ファイル、<code>--verify-replay</code> で SHA-256 検証済み）: <a href="/data/sensory-channels/manifest.json">/data/sensory-channels/manifest.json</a> (<code>sha256: 9fe1e5f9883d7e24...</code>) · 28セル入力アトラス: <a href="/data/sensory-channels/theoretical-input-channel-atlas.json">/data/sensory-channels/theoretical-input-channel-atlas.json</a> · 検証済み文献引用（<code>53</code> 件の DOI + <code>2</code> 件のアーカイブ URL）: <a href="/data/sensory-channels/citation-registry-verified.json">/data/sensory-channels/citation-registry-verified.json</a>
</p>

> **結論: 人間および神経の多チャネル意図を1次元キーボード文字列へ崩壊させるのをやめよ。** 現代のほぼすべての `BCI`、神経筋リストバンド、およびマルチモーダル `AI` パイプラインは、`3D` 視線・指差し光線、連続的な手首 `sEMG` 運動単位スパイク列、皮質 `ECoG`/`MEA` ダイナミクス、および `150 ms` 未満の前頭中心部 `ERN` 葛藤電位といった豊かな時空間生理信号を復号しながら、最終的にはそれらを1次元の文字列へ流し込んでいる（主要 `9` システムで `72.5%-98.1%` の容量損失）。本研究はガジェットを場当たり的に列挙する代わりに、**生体からシリコンへの入力チャネルに関する完全な `7 × 4 = 28` セルの物理・神経生物学空間**を導出し、意図が**指示三角形** $\mathcal{I} = \Phi(c_{\text{sense}}, o \in \mathcal{S}_t, \mathcal{G}_t)$ に宿ること（ゆえに喉が渇いているときに閉じた食器棚を指差せば決定論的に `Retrieve(ceramic_cup, via=Open(cupboard))` へ解決される一方、裸の名詞だけでは容器経路か標的のいずれかが失われること）を証明し、エネルギーメタデータ（`@joule`）が言語ゲートではなく厳密に `Option<JouleEnvelope>` であることを確立し、`64` バイト `LIQB1` フレームにおいて `1D` テキストの **`4 / 120` (`3.33%`)** に対し **`120 / 120` (`100.0%`)** の意図再構成を検証する。

---

<div id="abstract" class="anchor-alias" aria-hidden="true"></div>

## 要旨

1980年の Bolt による *"Put-That-There"* メディアルーム [1] や乳児の前言語的指差し [2]、さらには Oviatt のマルチモーダル・インタラクション原理 [3] に至るまで、人間のコミュニケーションは低エントロピーの物理的ジェスチャを共有空間シーン $\mathcal{S}_t$ と語用論的共通基盤 $\mathcal{G}_t$ に結びつけてきた [4, 5]。それにもかかわらず、手首運動単位 `sEMG` [17]、硬膜下発話 `ECoG` [22, 23, 38]、皮質内 `MEA` 手書き・発話デコーダ [25, 26]、ウェアラブル `OPM`-`MEG` タイピング（`Brain2Qwerty`）[28, 30]、`P300`+`LLM` スピーカ（`ChatBCI`）[39]、および `fMRI` 意味再構成 [32] にまたがる現代の神経・神経筋インタフェースは、一様に **`1D` テキスト直列化**へ帰着する。多チャネル生理信号を文字へ押し潰すことで、連続的な把持インピーダンスは破棄され、`0` 語の空間曖昧性解消は消え去り、意識的な言語 `"stop"` 命令より数百ミリ秒早く発火する自動的な `80-150 ms` の `ERN` 生体エラー拒否権 [20, 21] も無視されてしまう。

ガジェット一覧と `1D` トークンボトルネックを第一原理に基づく物理的基盤へ置き換えるため、第1節では**完全な `7 × 4` 生体-シリコン入力チャネル行列**（`7` つの物理エネルギー/場キャリア × `4` つの因果変換深度 = `34` モダリティにわたる `28 / 28` セルの充足生物物理空間）を導出し、姉妹研究 [液体言語 (`/papers/liquid-language/`)](/papers/liquid-language/) の中核意味階層（`@root`, `@flux`, `@epist`, `@tempo`）上への分割不変飽和を検証する。第2節では、全キャリアにおける空間分解能、レイテンシ、生生理帯域幅（`bits/s`）、および侵襲度（`T0-ambient` から `T3-intracortical`）を定量化する [6-37]。第3節では**感覚チャネル崩壊**（主要 `9` システムで平均 `86.26%` の容量損失）を監査し、LeCun の表現論的批判 [43] と `AAC` 臨床証拠 [5, 44] を統合して**指示三角形定理**を証明し、**言語対実行時分離規則**（`Option<JouleEnvelope>`）を確立する。第4節では `@sense` から `LIQB1` `64` バイト線形式への降下を定義する。第5節では4つのテキスト崩壊失敗スイートにわたり決定論的 **`120` 試行 Point-and-Context + 多チャネルベンチマーク**を評価する（液体言語 `120 / 120` 対 `1D` テキスト `4 / 120` および `LLM` 事前分布テキスト `35 / 120`）。第6節では8つの事前登録反証試験（`SCBI-F1`-`SCBI-F8`、全 `PASS`）と内容アドレス指定領収書（`sha256: 0249f0c24adb7694...`）を報告し、第7節では臨床的および物理的適用範囲の境界を述べる。

---

<div id="1-first-principles-physical-derivation-of-organism-to-silicon-input-channels" class="anchor-alias" aria-hidden="true"></div>

## 1. 生体からシリコンへの入力チャネルの第一原理物理導出

市販の入力デバイス（*マウス、マイクロフォン、アイトラッカ、`EEG` キャップ、リストバンド*）を列挙することは、一時的な工業的パッケージングを物理的能力と取り違えている。生物からシリコン受信機への意図の因果的伝達はすべて、空間と組織を横断して**物理エネルギーまたは場キャリア**を介して結合し、生物の行動・知覚ループにおける明確な**因果変換深度**で信号を取り出さなければならない。

生物学的温度（`300 K`、非電離領域）で利用可能な**7つの基本物理エネルギー・場キャリア**と**4つの因果変換深度**を直積すると、閉じた `7 × 4 = 28` セルの物理空間が得られる。

- **7つの物理エネルギー・場キャリア（`C1`-`C7`）：**
  1. **`C1` 機械・運動学・粘弾性音響（Mechanical, Kinematic & Viscoelastic-Acoustic）：** 応力テンソル $\sigma_{ij}$、骨格変位 $\mathbf{u}(t)$、剪断/滑り力、および発声・筋圧波 $\Delta p(t)$。
  2. **`C2` 光学・フォトニクス・放射測定（Optical, Photonic & Radiometric）：** 環境/能動光子放射輝度 $L_\lambda(\mathbf{r}, \boldsymbol{\omega}, t)$、血行動態光学密度 $\Delta\text{OD}$、および電位/$\text{Ca}^{2+}$ 蛍光 $\Delta F / F$。
  3. **`C3` 生体電気・電気生理（Bioelectric & Electrophysiological）：** 膜貫通活動電位、$\alpha$ 運動単位スパイク列、自律神経双極子、および体積伝導された頭蓋/皮質電位 $\Phi(\mathbf{r}, t)$。
  4. **`C4` 磁気生理・量子スピン（Magnetophysiological & Quantum-Spin）：** 一次細胞内樹状突起/軸索磁気誘導 $\mathbf{B}(\mathbf{r}, t)$（`fT`-`pT` 帯域 `OPM`/`SQUID`/`NV` ダイヤモンド）および核スピン磁化 $\mathbf{M}(t)$（`fMRI` `BOLD`）。
  5. **`C5` 超音波・深部脳音響（Ultrasonic & Deep-Brain Acoustic）：** ミリメートルから `100 µm` の弾性波後方散乱、メタマテリアルモード分離、および微小血管パワードップラ偏移 $\Delta f_D$。
  6. **`C6` 生化学・代謝・内受容（Biochemical, Metabolic & Interoceptive）：** 化学ポテンシャル $\mu_i$、汗/間質液分析対象濃度 $c_i(t)$、揮発性プルーム、呼吸位相、および `0.05 Hz` 腸管緩徐波。
  7. **`C7` 共有世界空間・語用論的文脈（$\mathcal{S}_t \times \mathcal{G}_t$）：** 計量 `3D` シーン包含トポロジ（`inside(o, c)`）、プロクセミクス、恒常性/概日事前分布、および内容アドレス指定共通基盤。
- **4つの因果変換深度（`D1`-`D4`）：**
  - **`D1` 外受容 / 環境（Exteroceptive / Environmental）：** 環境シーン、光学波面、または接触表面境界で結合される信号。
  - **`D2` 体性 / 顕在運動（Somatic / Overt Motor）：** 随意的な筋骨格キネマティクス、両眼眼球運動光線、および声道調音。
  - **`D3` 自律神経 / 内臓 / 生化学（Autonomic / Visceral / Biochemical）：** 不随意の交感/迷走神経、瞳孔 `LC`-`NE`、血管、呼吸、および代謝変調。
  - **`D4` 末梢神経筋および頭蓋 / 皮質内神経（Peripheral Neuromuscular & Cranial / Intracortical Neural）：** 脊髄 $\alpha$ 運動ニューロンプール（`sEMG`/`MMG`）、頭蓋電気/磁気/超音波場、および硬膜下/皮質内神経集団。

侵襲度は4つの臨床階層へ明瞭に直交化する。すなわち、**`T0-ambient`**（非侵襲ウェアラブル、光学、または環境センサ）、**`T1-epidural`**（硬膜穿刺を伴わない皮膚間質パッチまたは頭蓋窓/硬膜外超音波結合）、**`T2-subdural`**（実質侵入を伴わない血管内静脈ステント電極または硬膜下皮質表面グリッド）、および **`T3-intracortical`**（実質内微小電極、光学 `GEVI`、または神経化学マイクロプローブ）である。

[`/data/sensory-channels/theoretical-input-channel-atlas.json`](/data/sensory-channels/theoretical-input-channel-atlas.json) を評価すると、**`28 / 28` 個のキャリア・深度セル**すべてが物理的に実現され査読で裏付けられた変換チャネル（`34` の個別モダリティ）に対応していることが確認される。さらに、研究 #36（`lean/UCB/Liquid.lean` の定理 `L1` および `L2`）の普遍液体チャネル射影を全体プール（`K = 1`）、変換深度（`K = 4`）、物理キャリア（`K = 7`）、または個別セル（`K = 28`）によるグループ化へ適用しても、**完全に同一の4軸中核意味基底** `{@root, @flux, @epist, @tempo}` と任意の実行時エネルギーメタデータ `Option<@joule>` の組が得られる。

![図1：物理エネルギーキャリア（7種）対 因果変換深度（4段階）の完全入力アトラス](/figures/sensory-channel-collapse/seven-carrier-transduction-atlas.svg)

---

<div id="2-biophysical-master-survey-across-all-seven-energy-and-field-carriers" class="anchor-alias" aria-hidden="true"></div>

## 2. 全7エネルギー・場キャリアにわたる生物物理マスター調査

各キャリアクラスは `1D` テキスト直列化が体系的に破壊してしまう固有の時空間・帯域幅物理を有している。

1. **`C1` 機械・運動学・粘弾性音響（`C1_D1`-`C1_D4`）：** 直示的な手/指差し光線（角度精度 `0.8°-1.5°`、レイテンシ `8-25 ms`、`45-160 bits/s`）は発話語数 `0` で複数物体の指示を接地する [1, 2]。指先機械受容器は初期滑りや脆弱物の圧壊を防ぐため `5-15 ms` 以内に法線/剪断把持力を制御し（`60-240 bits/s`）[6]、`8-12 Hz` の生理学的微細振戦が中枢運動ループゲインを追跡する [7]。音声言語は非語彙的 $F_0$ 輪郭、スペクトル傾斜、クリック音、および呼吸手がかりの `15-45 bits/s` の上に乗る `~39 bits/s` の語彙スループットへ収束するか [8]、あるいは無音舌超音波キネマティクス（`25-60 ms`）[9] を用いる一方、外側筋 `MMG`（`10-30 ms`、`20-80 bits/s`）は皮膚電極インピーダンスドリフトなしに筋線維動員を捉える [10]。
2. **`C2` 光学・フォトニクス・放射測定（`C2_D1`-`C2_D4`）：** 非同期イベントベース `DVS` 網膜はフレームぼけなしにマイクロ秒単位（`20 µs-1 ms`）の動きエッジを `250-4,000 bits/s` で捕捉する [15]。両眼 `3D` 視線・輻輳深度（`0.3°-0.8°`、`2-15 ms`、`35-120 bits/s`）および固視微動 [12] は発話開始前に中心窩共同注意を露出させる。瞳孔径（`200-800 ms`、`2-10 bits/s`）は相動性脳幹 `LC`-`NE` 驚きと認知負荷を指標化し [11]、皮膚 `rPPG` 脈波 [13] と並ぶ一方、皮質 `fNIRS` は $\text{HbO}_2/\text{HbR}$ 作業負荷（`T0-ambient`）[14] を追跡し、化学遺伝学的 `GEVI` 指示薬は単一細胞体ミリ秒電位軌道（`T3-intracortical`）[16] を解像する。
3. **`C3` 生体電気・電気生理（`C3_D1`-`C3_D4`）：** 近接場静電容量プレタッチ、`EOG`、心臓 `ECG` `HRV` [18]、および相動性 `EDA` `SCR` [19] に加え、`C3_D4` は4つの神経/神経筋階層にまたがる：
   - *末梢運動単位（`T0-ambient`）：* 高密度手首 `sEMG`（`Kaifosh et al. / CTRL-labs`, *Nature* 2025 [17]）は指運動より `15-45 ms` *先行して*脊髄 $\alpha$ 運動単位スパイク列を解像する（連続 `6`-`DOF` 力/剛性多様体で `80-300 bits/s`）。
   - *非侵襲頭蓋（`T0-ambient`）：* 頭皮/耳 `EEG` は `SSVEP`/`P300` 選択に加えて**前頭中心部 `ERN`（エラー関連陰性電位、`80-150 ms`）**を運ぶ。これは動作が滑ったり `BCI` が誤選択した瞬間に背側前帯状皮質で生成される自動的な葛藤電位であり、意識的な言語訂正より `250-500 ms` *早く*発火する [20, 21]。
   - *硬膜下および血管内（`T2-subdural`）：* 高密度発話/運動/声調 `ECoG`（`1-3 mm`、`10-40 ms` 高 $\gamma$ 帯、`50-260 bits/s`）[22, 23, 38] および静脈 `Stentrode` アレイ [24]。
   - *皮質内（`T3-intracortical`）：* 刺入型 `MEA` 単一ユニットスパイク + `LFP`（`0.05-0.4 mm`、`1-15 ms`、`200-1,500 bits/s`）[25, 26, 27]。
4. **`C4` 磁気生理・量子スピン（`C4_D1`-`C4_D4`）：** 磁場は導電率のにじみをほぼゼロに抑えて頭蓋骨や組織を透過し、遮蔽のない `6`-`DOF` 指コイル、非接触筋/心臓 `OPM`、ウェアラブル室温 `OPM`-`MEG`（`3-8 mm`、`5-30 ms`、`15-80 bits/s`）[28, 29, 30]、`NV` ダイヤモンド単一軸索量子磁気計測（`0.5-2 ms`）[31]、および全脳 `fMRI` `BOLD` 意味多様体（`1.5 mm`、`4-10 s` 遅延）[32] にわたる。
5. **`C5` 超音波・深部脳音響（`C5_D1`-`C5_D4`）：** 空中フェーズドアレイソナーおよび**ハードウェア符号化機械メタマテリアルモダリティ分離**（`Kim, Avila et al., Rice University`, *Science Advances* [34]）は `2-25 ms`（`T0-ambient`）で法線圧、剪断、振動モードを受動的に分解し、一方**機能的超音波（`fUS`）**（`Norman, Maresca, Shapiro & Andersen`, *Neuron* 2021 [33]）は **`100 µm` の深部組織微小血管分解能**（`100-400 ms`）を達成し、硬膜や皮質を貫通せずに単一試行の運動前到達・サッカード意図を復号する（`T1-epidural`）。
6. **`C6` 生化学・代謝・内受容（`C6_D1`-`C6_D4`）：** 環境 `VOC` 危険プルーム、辺縁系に引き込まれる鼻呼吸位相（`0.15-0.35 Hz`）[36]、多重化汗電気化学バイオセンサ（`lactate`, `glucose`, `cortisol`）[35]、`0.05 Hz` 腸管 `EGG` 胃律動 [37]、およびサブ秒 `FSCV` 神経修飾物質（`DA`/`ACh`）過渡応答が恒常性事前分布と符号付き報酬予測誤差を条件付ける。
7. **`C7` 共有世界空間・語用論的文脈（`C7_D1`-`C7_D4`）：** シーン包含グラフ $\mathcal{S}_t$（`inside(cup, cupboard)`）、プロクセミクス到達可能性、食後/水分補給事前分布、および `BLAKE3` 索引付けされたエピソード的共通基盤 $\mathcal{G}_t$ [4, 5] が、最小限の生体信号を一意な指令へと変換する関係環境を供給する。

| キャリア（各 `4` 深度） | 空間限界 | レイテンシ（`ms`） | 生レート（`bits/s`） | 侵襲度 | `1D` テキストボトルネックで消去される情報 | 液体言語（`@sense` -> `LIQB1`）で保持される情報 |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **`C1` 機械・音響** [1,2,6-10] | `0.01-15 mm` / `0.8°` | `1 - 180` | `4 - 600` | `T0-ambient` | `3D` 指差し光線、把持ニュートン、滑り位相、$F_0$ 韻律 | `@root` 標的 + `@flux` 力/$F_0$ + `@tempo` ストローク |
| **`C2` 光学・フォトニクス** [11-16] | `1 µm - 20 mm` / `0.3°` | `0.02 - 2,500` | `2 - 4,000` | `T0-ambient`..`T3-intracortical` | `3D` 輻輳平面、`DVS` 運動スパイク、`LC`-`NE` 驚き | `@root` 中心窩 ID + `@flux` 深度 + `@epist` 驚き |
| **`C3` 生体電気（`sEMG`/`ERN`/`MEA`）** [17-27] | `0.05 - 40 mm` | `1 - 2,500` | `1 - 1,500` | `T0-ambient`..`T3-intracortical` | 手首 `6`-`DOF` 剛性、`80-150 ms` `ERN` 拒否権、集団多様体 | `@flux` ニュートン + `@epist` `(1,1)` `ERN` 拒否権 + `@root` |
| **`C4` 磁気・スピン（`MEG`/`NV`/`fMRI`）** [28-32] | `0.02 - 25 mm` | `1 - 6,000` | `2 - 180` | `T0-ambient`..`T1-epidural` | 遮蔽下指姿勢、厳密空間座標、`MEG` 位相 | `@root` + `@flux` 軌道 + `@epist` `(μ, λ)` 確信度 |
| **`C5` 超音波（`fUS` & メタマテリアル）** [33,34] | `0.1 - 8 mm` (`100 µm` `fUS`) | `2 - 400` | `2 - 160` | `T0-ambient`..`T1-epidural` | ハードウェア剪断/法線固有モードおよび運動前到達ベクトル | `@root` モード ID + 流動 `C(z)=0` 内の `@flux` 到達ベクトル |
| **`C6` 生化学・内受容** [35-37] | `0.01 - 500 mm` | `50 - 25,000` | `0.05 - 40` | `T0-ambient`..`T3-intracortical` | 水分/血糖状態、吸気位相、`DA` 誤差符号 | `@tempo` 緩慢ホライズン + `@epist` 符号付き誤差 + $\mathcal{G}_t$ 事前分布 |
| **`C7` 空間・共通基盤** [1,4,5] | `1 - 50 mm` / `O(1)` ハッシュ | `0.01 - 1,000` | `0.2 - 1,000` | `T0-ambient` | `inside(cup, cupboard)` 経路、`0` 語双子識別、履歴 | `64 B` `LIQB1` における消去ゼロ `XOR` `(Container ⊕ G_t)` |

---

<div id="3-critique-of-sensory-channel-collapse-across-contemporary-bci-and-ai" class="anchor-alias" aria-hidden="true"></div>

## 3. 現代の BCI と AI にわたる感覚チャネル崩壊の批判的検証

<div id="31-quantitative-audit-of-nine-flagship-bci-to-text-pipelines" class="anchor-alias" aria-hidden="true"></div>

### 3.1 主要9件の BCI-to-Text パイプラインの定量的監査

[`/data/sensory-channels/bci-channel-collapse-survey.json`](/data/sensory-channels/bci-channel-collapse-survey.json) 全般にわたり、現代の著名な `BCI` および神経筋基盤モデルはすべて `1D` テキストトークンを普遍的な出力表現として扱っており、基底となる生理学的チャネル容量の **`72.50%` から `98.08%`（平均 `86.26%`）** を破棄している。

- **非侵襲脳磁図/脳波 -> キーストロークおよびトークン：** `Meta` `FAIR` の `Brain2Qwerty`（`Lévy et al.`, *Nature Neuroscience* 2026 [30]、`Défossez et al.` [29] に基づく）は非侵襲 `MEG`/`EEG` を直接 `Qwerty` 文字列へ復号し（`MEG` `CER` `~29%-32%`）、感覚運動・意味場活動の `~65 bits/s` を `1D` テキストの `~11.5 bits/s` へ崩壊させている（`-82.3%`）。同様に、`ChatBCI`（`Hong et al.` [39]）は頭皮 `P300` `EEG` を `LLM` 文補完へ流し込み（`-72.5%`、神経拒否権レールがないため `LLM` の事前分布が少数派のユーザ意図を日常的に上書きする）、`BrainMosaic`（`Li et al.` [40]）は `EEG` 意味グラフを離散トークンへ押し込め（`-80.9%`）、`Tang et al.` [32] は `fMRI` `BOLD` 軌道を `GPT` ビームサーチに通す（`-80.0%`）ことで、厳密な空間指示対象とサブ秒タイミングを喪失している。
- **末梢運動単位 `sEMG` -> `21 wpm` テキスト：** `CTRL-labs at Reality Labs`（`Kaifosh et al.`, *Nature* 2025 [17]）は画期的な非侵襲 `16` チャネル手首神経筋インタフェースを実証した。それにもかかわらず、手首運動単位スパイク列（`6`-`DOF` 指力、共収縮剛性、および `15-45 ms` 運動前先行を含む `~240 bits/s`）をテキスト専用 `LLM` エージェントへ渡すために離散的な手書き文字（`20.9 wpm` $\approx$ `11.6 bits/s`）へ直列化するたびに、連続的機械制御（`@flux`）の **`95.17%`** が消失する。
- **侵襲的 `ECoG`、`MEA`、および深部 `fUS` -> 文字列ストリーム：** 皮質内手書き（`Willett et al.` 2021 [25]、`~650 bits/s` の `MEA` スパイクから `90 char/min` $\approx$ `12.5 bits/s`、`-98.08%`）、発話神経プロテーゼ（`Moses et al.` [22]、`Willett et al.` 2023 [26]、`62 wpm`）、および `Huashan / StairMed` 二重アレイ北京官話声調・調音 `ECoG` システム（`Liu et al.` [38]、`256` チャネル `ECoG` から想像発話 `>90%` を `~110 char/min` で復号、`-89.09%`）は驚異的な臨床的発話再建を達成している。しかし `Metzger et al.`（*Nature* 2023 [23]）が `78 wpm` のテキストと並列に非テキスト顔アバター駆動層を追加して実証したように、**テキスト単独では身体化された韻律、表情の構え、および空間直示が欠落する**。同様に、`Norman et al.` の `100 µm` `fUS` デコーダ [33] は本来連続的な運動前到達ベクトルを抽出するが、`1D` テキストラベルはそれを不必要に離散化してしまう（`-88.57%`）。
- **行動ペーシング、皮質通信コスト、および `SONIC` / `NWB` 相互運用性：** 定量的神経行動学は、`10 bits/s` が物理的入力上限ではなく*意識的逐次処理*の上限にすぎない理由を確立している。Zheng と Meister（`arXiv:2408.10234` [45]）は末梢光受容器へ `10^8-10^9 bits/s` が流入するにもかかわらず意識的な人間の行動スループットが `~10 bits/s` であることを記録し、Levy と Calvert（`PNAS` 2021 [46]）は皮質間通信が局所計算より `35×` 多くのエネルギーを消費することを示している。`SONIC`（`Perkins et al.` 2025 [47]、`Willett et al.` 2023 [26] の `5.2-7.8 bits/s` に対し `>200 bits/s @ 56 ms` および `>100 bits/s @ 11 ms`）や `NWB` コンテナスキーマ（`Rübel et al.` [48]）といった高レートインタフェースは、`448` 個の動的意味ビットを有する固定 `64 B` `LIQB1` スロット（`56 ms` で `8,000.0 bits/s`、`11 ms` で `40,727.3 bits/s`、[`/data/sensory-channels/external-literature-benchmarks.json`](/data/sensory-channels/external-literature-benchmarks.json)）へ円滑に橋渡しされる。

<div id="32-world-observation-vs-linguistic-articulation" class="anchor-alias" aria-hidden="true"></div>

### 3.2 世界観測対言語的表出

この実証的ボトルネックは、`AI` 理論、ヒューマン・コンピュータ・インタラクション、および臨床リハビリテーション実践の間で完全に一致する。
1. **知覚世界モデル対近似的言語圧縮：** *Lex Fridman Podcast #416*（2024年3月7日）[43] において、Yann LeCun は逐語的に次のように述べている。「*Language is a very approximate representation of percepts and/or mental models*（言語は知覚および/またはメンタルモデルの極めて近似的な表現である）」そして「*most of what we learn and most of our knowledge is through our observation and interaction with the real world, not through language*（我々が学ぶ大部分および知識の大部分は言語を通じてではなく、実世界の観測と相互作用を通じたものである）」。*（方法論的注記：よく流布している警句 `"language is articulation, not intelligence"` はこの区別の概念的言い換えであり、逐語的引用ではない。）* 直列化テキストを人間・機械知能の内部バスとして扱うことは、損失のある放送用コーデックを基底の知覚運動状態そのものと誤認するものである。
2. **マルチモーダル相補性（`Oviatt 1999`）および `AAC` 臨床実践（`ASHA`）：** マルチモーダルの神話を実証的に反証した Oviatt の古典的研究 [3] は、発話とジェスチャが**冗長ではなく相補的である**ことを確立した。すなわち人間は自然に指差しで空間的位置と個体識別を運びつつ、ジェスチャで示せない内容のみを発話や発声で補うことで、指示誤りと認知負荷を削減する。Light と McNaughton [5] および `ASHA` Practice Portal [44] に記録された臨床 `AAC` 実践において、`3D` 視線、眉/しかめ面 `sEMG`、呼吸位相、および共有室内文脈がすでに指示対象を特定しているにもかかわらず、`ALS`、脳幹脳卒中、または脳性麻痺の当事者に `1D` の一文字ずつ綴る入力を強いることは、深刻な疲労とコミュニケーション排除をもたらす。

<div id="33-the-referent-triangle-theorem" class="anchor-alias" aria-hidden="true"></div>

### 3.3 指示三角形定理

$c_{\text{sense}} \in \mathcal{C}$ を多チャネル非テキスト感覚フレーム、$\mathcal{S}_t = (V_t, E_{\text{contain}}, A_t)$ を有向包含辺 $(o_i, c_j) \in E_{\text{contain}}$（`inside(o_i, c_j)`）とアフォーダンス述語 $A_t$ を備えた物理または仮想シーングラフ、そして $\mathcal{G}_t$ を共有語用論的文脈（活性タスク/恒常性レジームおよび事前コミットメント）とする [4]。

**定理1（指示三角形の非分解性）** *意図解決は既約な三項演算子*
$$\mathcal{I}^* = \Phi(c_{\text{sense}},\, o \in \mathcal{S}_t,\, \mathcal{G}_t)$$
*であり、包含辺 $E_{\text{contain}} \subset \mathcal{S}_t$ または活性共通基盤 $\mathcal{G}_t$ のいずれかを欠くいかなる `1D` 語彙射影 $\pi_{\text{1D}}(c_{\text{sense}}) \in \Sigma^*$ も、物理的に異なる行動計画の上で単射になり得ない。*

*構成的証人（閉鎖食器棚の包含直示）：* 台所シーン $\mathcal{S}_t$ に2つの不透明な閉じた食器棚（`{ceramic_cup, espresso_demitasse, dinner_plate}` を収容する `cupboard_oak` と `{electrolyte_bottle, coffee_tin, napkin}` を収容する `pantry_left`）があり、ユーザがレジーム $\mathcal{G}_t = \text{hydration\_thirst}$ にあって `0` 語の `3D` 視線 + 指差し光線 $\mathbf{r}(t)$ を `cupboard_oak` に向けていると仮定する。
- **裸の `1D` 容器名詞（`"cupboard"`）：** `Open(cupboard_oak)` を特定するが、遮蔽された内部の3物体 `{ceramic_cup, espresso_demitasse, dinner_plate}` を区別できない（`1 / 3` の曖昧性）。
- **裸の `1D` 標的名詞（`"cup"` または `"drink"`）：** 遮蔽された標的クラスを名指すが、どちらの不透明容器（`cupboard_oak` 対 `pantry_left`）を先に開けるべきかを指定しない。
- **液体指示三角形（`LIQB1`）：** 光線 $\mathbf{r}(t)$ が `@root` に `cupboard_oak` を束縛し、可逆・消去ゼロの Kanerva `XOR` 合成（研究 #36 の参考文献 [29]）が $Q = (\text{rotl}(\text{cupboard\_oak}, 5) \oplus \text{ROLE\_CONTAINER}) \oplus (\text{rotl}(\text{hydration\_thirst}, 13) \oplus \text{ROLE\_CONTEXT})$ を計算して、`1 × 64 B` フレーム（発話語数 `0`、コミット前消去ビット `0`）で `Retrieve(target=ceramic_cup, via=Open(cupboard_oak), context=hydration_thirst)` へ一意に整合する。

<div id="34-language-vs-runtime-separation-rule-optionjouleenvelope" class="anchor-alias" aria-hidden="true"></div>

### 3.4 言語対実行時分離規則（`Option<JouleEnvelope>`）

よくある設計上の誤解として、液体言語の5階層仕様をすべてのエッジセンサに対するハードウェア電力計測の義務化と同一視することが挙げられる。ここで厳密な境界を明示する。

> **規則1（`@joule` に関する言語対実行時分離）** 液体言語および `LIQB1` において、4つの意味・因果階層である `@root`、`@flux`、`@epist`、および `@tempo` が、多チャネル意図再構成、矛盾許容葛藤保持、および `BLAKE3` 因果再生の `100%` を担う。エネルギー会計（`@joule`）は `Option<JouleEnvelope>` として型付けされた**任意の実行時メタデータ**である（欠如時は `header.has_joule_flag = 0`, `meter_class = unmetered`）。シャント抵抗や `RAPL`/`IOReport` カウンタを持たない民生用ヘッドセット、ブラウザ、臨床 `AAC` タブレット、および `BCI` リグは、**`0` ビットのドリフトかつ `0` の意味劣化**で `LIQB1` 多チャネル意図を実行・検証・再生する。実行時が `Some(JouleEnvelope)` を添付する*場合*には、`Theorem L7_meter_lattice_non_promotion` が解析推定値（`est_j`）やチップ内カウンタ（`reported_j`）の基板シャント実測テレメトリ（`measured_j`）への昇格を厳格に阻止する [41]。

![図2：現代の BCI-to-Text システムにおける感覚チャネル崩壊 対 液体指示三角形](/figures/sensory-channel-collapse/sensory-collapse-vs-referent-triangle.svg)

---

<div id="4-point-and-context-and-multi-channel-intent-architecture-in-liqb1" class="anchor-alias" aria-hidden="true"></div>

## 4. LIQB1 における Point-and-Context および多チャネル意図アーキテクチャ

多チャネル `@sense` 観測を単一の `64` バイト（`512` ビット）キャッシュライン `LIQB1` フレームへ降下させることで、可変長 `JSON` パースや浮動小数点 `NAN`/`INF` の危険なしに全 `7` 種の物理キャリアを写像できる。

| バイト位置 | 幅 | `LIQB1` フィールド | 多チャネル `@sense` 降下 |
| :--- | :--- | :--- | :--- |
| `0..8` | `8 B` | `magic_flags` | `"LIQB\x01"` + `has_joule_flag (0\|1)` + `7` ビット `carrier_mask (C1..C7)` + `2` ビット `meter_code` |
| `8..16` | `8 B` | `@root` | 可逆 `XOR` 束縛された行動オペコード $\oplus$ 指差し/中心窩指示対象 ID $\oplus$ 容器辺 $\oplus$ $\mathcal{G}_t$ |
| `16..24` | `8 B` | `@flux` | `64` ビット Bresenham 分散確率密度ワード（`1/64` 刻み）：`sEMG` 把持ニュートン、光線マージン、または $F_0$ |
| `24..32` | `8 B` | `@epist` ($\mu$) | 正の肯定証拠ビットマスク（視線固視ロック + 運動意図立ち上がり） |
| `32..40` | `8 B` | `@epist` ($\lambda$) | 負の反駁・拒否権ビットマスク（前頭中心部 `ERN` またはしかめ面/滑りにより `86-142 ms` 以内にアサート） |
| `40..48` | `8 B` | `@tempo` + `Option<@joule>` | 下位 `32 b`: 因果位相索引とキャリアマスク；上位 `32 b`: `0`（`unmetered`）または隔離された `JouleEnvelope` |
| `48..64` | `16 B` | `blake3_prefix` | `BLAKE3(bytes[0..48])[0..16]`（`100%` の単一ビット破損検出、内容アドレス指定再生キー） |

クロックレス二線式 `NCL` 結晶化（`Fant & Brandt` [42]、`lean/UCB/Liquid.lean` の定理 `L5` および `L6`）は、$C(z) = (\mu \neq \lambda) \land (\mu = 1)$ のときに限りアクチュエータ命令を送出する。`ERN` スパイクが $(\mu, \lambda) = (1, 1)$（`CONFLICT`）または $(0, 1)$（`REFUTED`）を駆動するたび、$C(z) = 0$ が物理駆動に先立ってフレームを可逆な液体懸濁状態に保持する。

---

<div id="5-evaluation-120-trial-multi-channel-benchmark-across-four-text-collapse-regimes" class="anchor-alias" aria-hidden="true"></div>

## 5. 評価：4つのテキスト崩壊レジームにわたる120試行多チャネルベンチマーク

`scripts/sensory-channels/run_channel_survey_and_intent_prototype.py` に実装され [`/data/sensory-channels/point-and-context-benchmark.json`](/data/sensory-channels/point-and-context-benchmark.json) にアーカイブされている **`120` 回の決定論的パラメータ化試行**（`4` スイート × `30` 試行）を、4つのパイプライン、すなわち（1）**裸の `1D` テキスト**、（2）**`1D` テキスト + 非接地 `LLM` 事前分布**、（3）**液体多チャネル（`unmetered`, `@joule = None`）**、および（4）**液体多チャネル（`+ 任意 @joule`）**にわたり評価する。

| ベンチマークスイート（各 `30` 試行） | 裸の `1D` テキスト | `1D` テキスト + `LLM` 事前分布 | 液体（`unmetered`） | 液体（`+ @joule`） | 主要物理診断 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **`Suite A` · 容器 / 遮蔽直示** | `0 / 30` (`0.00%`) | `4 / 30` (`13.33%`) | **`30 / 30` (`100.0%`)** | **`30 / 30` (`100.0%`)** | `XOR` `(Container ⊕ G_t)` が遮蔽物体と扉経路を解決 |
| **`Suite B` · 双子指示対象曖昧性解消** | `0 / 30` (`0.00%`) | `9 / 30` (`30.00%`) | **`30 / 30` (`100.0%`)** | **`30 / 30` (`100.0%`)** | 追加語数 `0`（`64 B`）対 `2.711×` 冗長座標テキスト |
| **`Suite C` · 連続 `sEMG` 把持 `@flux`** | `4 / 30` (`13.33%`) | `22 / 30` (`73.33%`) | **`30 / 30` (`100.0%`)** | **`30 / 30` (`100.0%`)** | `0.3-22.0 N` 全域で `MAE = 0.0968 N`（圧壊 `0`、滑り `0`） |
| **`Suite D` · サブ `150 ms` `ERN` 拒否権 `@epist`** | `0 / 30` (`0.00%`) | `0 / 30` (`0.00%`) | **`30 / 30` (`100.0%`)** | **`30 / 30` (`100.0%`)** | `86-142 ms` の `ERN` が `220 ms` コミットに平均 `105.85 ms` 先行 |
| **合計（`120` 決定論的試行）** | **`4 / 120` (`3.33%`)** | **`35 / 120` (`29.17%`)** | **`120 / 120` (`100.0%`)** | **`120 / 120` (`100.0%`)** | **意味乖離 `0`（`unmetered` == `+ @joule`）** |

- **合格、指示対象（`120 / 120` 対 `4 / 120`）：** 裸の `1D` テキストが成功するのは、無変調の `5.0 N` 既定把持がたまたま `[4.4, 8.6] N` の範囲内に収まった `Suite C` のセラミックマグ試行 `4 / 30` 件のみである。非接地 `LLM` 事前分布を加えると `Suite C` の静的クラス推測は `22 / 30`（`73.33%`、ただし濡れた負荷や移動負荷の `8 / 30` 試行で依然として圧壊または落下）へ上昇し、`Suite A` で `4 / 30`、`Suite B` で `9 / 30` のスロット `0` や既定家庭事前分布を当てに行くものの、言語 `"stop!"` やバックスペース入力が `220 ms` アクチュエータホライズンよりはるかに遅い `395-609 ms` に到着するため `Suite D` では `0 / 30` と全敗する。
- **合格、再生（`120 / 120` ビット完全一致）：** すべての試行の `64` バイト `LIQB1` フレーム（`BLAKE3` `16 B` 接尾辞）および全 `6` 個のリポジトリ JSON 領収書は `--verify-replay` を介して `0` ビットの `SHA-256` ドリフトで再現し、全 `120` 試行にわたって `bytes 8..40`（`@root`, `@flux`, `@epist`）は `unmetered` フレームと `@joule` 注釈付きフレームの間でビット単位で完全に同一である。
- **合格、レイテンシ（`1.0 ms` ゲートに対し `< 0.15 ms`）：** シングルスレッド Python による `LIQB1` パッキング + `BLAKE3` 検証は、Apple M5 Max リファレンスホスト上でフレームあたり **中央値 `~0.054 ms`（`p99` `~0.145 ms`）** で実行される（`M3 Ultra` 実機上では中央値 `55.71 µs` であり、`1.0 ms` 実時間ループ予算より `> 6.8×` 高速、ネイティブ Rust/シリコンではサブマイクロ秒レイテンシ）。
- **Aikhenvald 証拠性、外部 `Bolt`/`Oviatt`/`AAC`、および決定論的 `LUT6` エッジ分類：** 第5節を独立した外部フィクスチャへ拡張し、Aikhenvald 文法的証拠性 [49] `5 / 5` 件（`1D` ASCII の `0 / 5` に対し、`5 × 4` Belnap 行列全 `20 / 20` セルを `@epist` 内に無損失保持、[`/data/sensory-channels/aikhenvald-evidentiality-roundtrip.json`](/data/sensory-channels/aikhenvald-evidentiality-roundtrip.json)）および古典的 Bolt（*"Put-That-There"*）、Oviatt、Light & McNaughton `AAC` + `ERN` 中断ケース `12 / 12` 件（`100.0%`）（`1D` テキストの `0 / 12` に対し、[`/data/sensory-channels/bolt-oviatt-aac-disambiguation.json`](/data/sensory-channels/bolt-oviatt-aac-disambiguation.json)）を検証する。合成 `4` クラス `6` 帯域 `EEG`/`EMG` 分類ベンチマーク（訓練 `800` / テスト `400`）において、決定論的 `LUT6` `WNN` 分類器は **`MAC` `0` 回**、`60` 個の `LUT6` プリミティブ（`480 B` フットプリント）、および **`7.4 pJ/inf`（`0.0000074 µJ`、`est_j` `45 nm` モデル）** でテスト精度 `100.0%` を達成し、`INT8` `6 -> 16 -> 4` `MLP` の `160` `MAC`（`236.8 pJ/inf` `est_j`、`32.0×` 高消費）と対照をなし、`Tsinghua` `CICC 2024` `0.2 µJ/class` `MUX`-`NN` `BMI` `SoC` [50]、`ULEEN` [51]、`BTHOWeN` [52]、`LUT`-`DNN` サーベイ [53]、`Loihi 2` [54]、および `NeuroBench` [55] から公表された `[S]` ハードウェア数値と厳密に並置して評価される（[`/data/sensory-channels/lut6-eeg-sota-comparison.json`](/data/sensory-channels/lut6-eeg-sota-comparison.json)）。

![図3：120試行多チャネル意図ベンチマークおよび150 ms未満ERN生体拒否権タイムライン](/figures/sensory-channel-collapse/point-context-ern-benchmark.svg)

---

<div id="6-pre-registered-falsifiers-scbi-f1scbi-f8-and-bit-exact-artifact-manifest" class="anchor-alias" aria-hidden="true"></div>

## 6. 事前登録反証試験（`SCBI-F1`-`SCBI-F8`）とビット厳密アーティファクトマニフェスト

[`/data/sensory-channels/falsifier-report-scbi.json`](/data/sensory-channels/falsifier-report-scbi.json) の8つの事前登録反証試験はすべて決定論的に再生する（`python3 scripts/sensory-channels/run_channel_survey_and_intent_prototype.py --verify-replay`）。

| 反証試験 | 検証仮説 | 実測結果 | 判定 |
| :--- | :--- | :--- | :--- |
| **`SCBI-F1`** | `7 × 4` 物理キャリア × 深度アトラスが `28 / 28` セル（`34` モダリティ）を充足し、`{@root, @flux, @epist, @tempo}` 上へ分割不変に射影される | `28 / 28` セル充足；`K ∈ {1, 4, 7, 28}` にわたり同一の `4` 軸意味基底 | `PASS` |
| **`SCBI-F2`** | 主要 `BCI`/神経筋-to-テキストパイプライン（監査 `9` システム）が `1D` テキストボトルネックで生生理容量の `>= 70%` を破棄する | `72.50%` から `98.08%` の破棄容量（平均 `86.26%`） | `PASS` |
| **`SCBI-F3`** | 容器/遮蔽直示（`Suite A`、`30` 試行）：指示三角形が `30 / 30` を解決する一方、`1D` テキスト/`LLM` 事前分布は `<= 10 / 30` にとどまる | 液体 `30 / 30` (`100.0%`) 対 `1D` `0 / 30` (`0.00%`) および `LLM` 事前分布 `4 / 30` (`13.33%`) | `PASS` |
| **`SCBI-F4`** | 双子指示対象空間曖昧性解消（`Suite B`、`30` 試行）：`3D` 光線が追加語数 `0` で `30 / 30` を解決する一方、厳格 `1D` テキストは `0 / 30` | `30 / 30` (`100.0%`, `64 B`) 対厳格 `0 / 30` (`9 / 30` スロット `0`)；`2.711×` のテキスト肥大化を削減 | `PASS` |
| **`SCBI-F5`** | 連続 `sEMG` 把持 `@flux`（`Suite C`、`30` 試行）：`64` ビット確率ビットプレーンが `30 / 30` の安全把持（圧壊 `0`、滑り `0`）を達成する | `30 / 30` (`100.0%`, `MAE = 0.0968 N`) 対 `1D` `4 / 30` (`13.33%`) および静的 `LLM` `22 / 30` (`73.33%`) | `PASS` |
| **`SCBI-F6`** | サブ `150 ms` `ERN` 拒否権（`Suite D`、`30` 試行）：前頭中心部 `ERN`（`86-142 ms`）が `220 ms` コミット前に `30 / 30` の滑りを中断する | `30 / 30` (`100.0%`, 平均先行 `105.85 ms`) 対 `395-609 ms` 言語 `"stop!"` の `0 / 30` | `PASS` |
| **`SCBI-F7`** | 言語対実行時分離：`@joule` 省略（`unmetered`）と `Some(JouleEnvelope)` 添付の間で意味乖離が `0` である | `120 / 120` ビット同一意味スライス（`bytes 8..40`）および行動結果（乖離 `0`） | `PASS` |
| **`SCBI-F8`** | `120 / 120` フレームにわたるビット厳密 `BLAKE3` + `SHA-256` 再生とフレームあたり `< 1.0 ms` の再構成レイテンシ | `120 / 120` ビット厳密（`REPLAY_OK: 6/6`）；フレームあたり中央値 `~0.054 ms`（`p99` `~0.145 ms`） | `PASS` |

<div id="complete-verified-artifact-manifest-datasensory-channels--livingliquid-channels" class="anchor-alias" aria-hidden="true"></div>

### 完全検証済みアーティファクトマニフェスト（`/data/sensory-channels/` および `/living/liquid-channels/`）

`/data/sensory-channels/` 配下の全 `10` 個の JSON アーティファクトはビット同一で検証され（`manifest.json` `sha256: 9fe1e5f9883d7e24b7303e3a10d8dc5967c4fe22ff4cdc16a191418cd46b17df`）、[`/living/liquid-channels/`](/living/liquid-channels/) のライブブラウザシミュレータが併設されている。

| アーティファクトパス | サイズ（B） | SHA-256 接頭辞 | 科学的内容 |
| :--- | :--- | :--- | :--- |
| [`/data/sensory-channels/theoretical-input-channel-atlas.json`](/data/sensory-channels/theoretical-input-channel-atlas.json) | `33,463` | `12db7ae0548d0e57...` | 完全な `7 × 4 = 28` セル（`34` モダリティ）生物物理入力アトラスおよび分割不変性 |
| [`/data/sensory-channels/bci-channel-collapse-survey.json`](/data/sensory-channels/bci-channel-collapse-survey.json) | `7,753` | `e7c60525dd31c295...` | 主要 `9` 件の `BCI`/神経筋-to-テキストシステムにわたる定量的容量損失監査 |
| [`/data/sensory-channels/point-and-context-benchmark.json`](/data/sensory-channels/point-and-context-benchmark.json) | `91,724` | `44c1daa79b499175...` | 全 `120` 決定論的試行、`LIQB1` `BLAKE3` ダイジェスト、レイテンシプロファイルおよびストレスプローブ |
| [`/data/sensory-channels/external-literature-benchmarks.json`](/data/sensory-channels/external-literature-benchmarks.json) | - | マニフェスト登録済み | `SONIC`、`Willett 2023`、`Zheng & Meister`、および `Levy & Calvert` の容量と `bits/s` 整合 |
| [`/data/sensory-channels/aikhenvald-evidentiality-roundtrip.json`](/data/sensory-channels/aikhenvald-evidentiality-roundtrip.json) | - | マニフェスト登録済み | `5 / 5` Aikhenvald 証拠性（`20 / 20` Belnap 行列）の `@epist` 往復（`1D` では `0 / 5`） |
| [`/data/sensory-channels/bolt-oviatt-aac-disambiguation.json`](/data/sensory-channels/bolt-oviatt-aac-disambiguation.json) | - | マニフェスト登録済み | `12 / 12` Bolt/Oviatt/AAC + `ERN` 拒否権曖昧性解消（`1D` 書き起こしでは `0 / 12`） |
| [`/data/sensory-channels/lut6-eeg-sota-comparison.json`](/data/sensory-channels/lut6-eeg-sota-comparison.json) | - | マニフェスト登録済み | 決定論的 `LUT6` `WNN`（`7.4 pJ/inf` `est_j`、`MAC` `0` 回）対 `INT8` `MLP` および `[S]` `SoC`/`SNN` SOTA |
| [`/data/sensory-channels/citation-registry-verified.json`](/data/sensory-channels/citation-registry-verified.json) | - | マニフェスト登録済み | ライブ `200 OK` Handle/Crossref/DataCite レジストリ（`53` 件の `DOI` + `2` 件のアーカイブ URL） |
| [`/data/sensory-channels/falsifier-report-scbi.json`](/data/sensory-channels/falsifier-report-scbi.json) | `2,858` | `8b7d3e4a9f310e99...` | `SCBI-F1`-`SCBI-F8` 決定論的評価（`8 / 8 PASS`） |
| [`/data/sensory-channels/manifest.json`](/data/sensory-channels/manifest.json) | - | `9fe1e5f9883d7e24...` | 全 `9` 個の主要データアーティファクトにわたる内容アドレス指定 `SHA-256` 台帳 |

---

<div id="7-scope-boundaries-clinical-honesty-and-measurement-orthogonality" class="anchor-alias" aria-hidden="true"></div>

## 7. 適用範囲の境界、臨床的誠実性、および計測の直交性

1. **生物物理学的パラメータ化対ライブ被験者主張：** `point-and-context-benchmark.json` の `120` 試行ベンチマークおよび [`/living/liquid-channels/`](/living/liquid-channels/) のブラウザ観測所は、査読済み実測値（`0.3°-1.5°` の視線/指差し分散 [1, 12]、`0.3-22.0 N` の把持コンプライアンス範囲 [6, 17]、および `395-609 ms` の発話反応時間に対する `86-142 ms` の前頭中心部 `ERN` レイテンシ [20, 21]）に基づいた決定論的閉形式物理・生理包絡を評価するものであり、人間の患者に対する新たな侵襲的臨床試験記録として提示するものではない。歩行・日常環境における単一試行頭皮 `ERN` 検出は有限の信号対雑音比（`Chavarriaga et al.` [21] における単一試行精度 `~70%-85%`）を示すため、単一の雑音の多い頭皮電極に依存するのではなく、同じ `@epist` $\lambda$ レール上で `ERN` を眼球固視微動/顔面しかめ面および手首 `sEMG` 減速と融合することが動機付けられる。
2. **しきい値未満の空間分解能に対する誠実性（`NULL_WAIT`）：** 2つの同一物体が融合された光学/指差し不確定性より近接して配置されている場合（`boundary_stress_probe` で評価：`0.45°` 視線ジッタのもと `2.0 m` 距離での `0.25°` ピン間隔）、液体言語は黙って当て推量を行わ**ない**。`@epist` は `(0, 0)`（`NULL_WAIT`）にとどまり、結晶化を保留して光学ズームまたは近接アプローチを要求する（誤コミット `0` 件）。
3. **任意エネルギーの直交性（`board_metered: false`）：** ここで報告するすべてのソフトウェア実行は既定で `meter_class = unmetered`（`Option<JouleEnvelope> = None`）を帯びており、厳密な解析的 `CODATA 2022` `300 K` ランダウアー下限（`448` ビット終端崩壊あたり `1,286.198592 zJ` [41]）と並置されている。解析定数もシミュレートされたカウンタも、基板シャント実測テレメトリ（`measured_j`）と混同されることは決してない。

---

<div id="references-53-live-verified-dois-and-2-primary-archival-sources" class="anchor-alias" aria-hidden="true"></div>
<div id="references" class="anchor-alias" aria-hidden="true"></div>

## 参考文献（ライブ検証済み DOI 53件および一次アーカイブ出典 2件）

<ol data-refs="1">
  <li>R. A. Bolt, "&ldquo;Put-that-there&rdquo;: Voice and gesture at the graphics interface," in <i>Proceedings of the 7th Annual Conference on Computer Graphics and Interactive Techniques (SIGGRAPH '80)</i>, pp. 262-270, 1980. doi:<a href="https://doi.org/10.1145/800250.807503">10.1145/800250.807503</a></li>
  <li>M. Tomasello, M. Carpenter, and U. Liszkowski, "A New Look at Infant Pointing," <i>Child Development</i>, vol. 78, no. 3, pp. 705-722, 2007. doi:<a href="https://doi.org/10.1111/j.1467-8624.2007.01025.x">10.1111/j.1467-8624.2007.01025.x</a></li>
  <li>S. Oviatt, "Ten myths of multimodal interaction," <i>Communications of the ACM</i>, vol. 42, no. 11, pp. 74-81, 1999. doi:<a href="https://doi.org/10.1145/319382.319398">10.1145/319382.319398</a></li>
  <li>H. H. Clark, <i>Using Language</i>, Cambridge University Press, 1996. doi:<a href="https://doi.org/10.1017/CBO9780511620539">10.1017/CBO9780511620539</a></li>
  <li>J. Light and D. McNaughton, "Communicative Competence for Individuals who require Augmentative and Alternative Communication: A New Definition for a New Era of Communication?," <i>Augmentative and Alternative Communication</i>, vol. 30, no. 1, pp. 1-18, 2014. doi:<a href="https://doi.org/10.3109/07434618.2014.885080">10.3109/07434618.2014.885080</a></li>
  <li>R. S. Johansson and J. R. Flanagan, "Coding and use of tactile signals from the fingertips in object manipulation tasks," <i>Nature Reviews Neuroscience</i>, vol. 10, no. 5, pp. 345-359, 2009. doi:<a href="https://doi.org/10.1038/nrn2621">10.1038/nrn2621</a></li>
  <li>J. H. McAuley and C. D. Marsden, "Physiological and pathological tremors and rhythmic central motor control," <i>Brain</i>, vol. 123, no. 8, pp. 1545-1567, 2000. doi:<a href="https://doi.org/10.1093/brain/123.8.1545">10.1093/brain/123.8.1545</a></li>
  <li>C. Coup&eacute;, Y. M. Oh, D. Dediu, and F. Pellegrino, "Different languages, similar encoding efficiency: Comparable information rates across the human communicative niche," <i>Science Advances</i>, vol. 5, no. 9, eaaw2594, 2019. doi:<a href="https://doi.org/10.1126/sciadv.aaw2594">10.1126/sciadv.aaw2594</a></li>
  <li>B. Denby, T. Schultz, K. Honda, T. Hueber, J. M. Gilbert, and J. S. Brumberg, "Silent speech interfaces," <i>Speech Communication</i>, vol. 52, no. 4, pp. 270-287, 2010. doi:<a href="https://doi.org/10.1016/j.specom.2009.08.002">10.1016/j.specom.2009.08.002</a></li>
  <li>M. O. Ibitoye, N. A. Hamzaid, J. M. Zuniga, and N. Hasnan, "Mechanomyographic Parameter Extraction Methods: An Appraisal for Clinical Applications," <i>Sensors</i>, vol. 14, no. 12, pp. 22940-22970, 2014. doi:<a href="https://doi.org/10.3390/s141222940">10.3390/s141222940</a></li>
  <li>S. Joshi, Y. Li, R. M. Kalwani, and J. I. Gold, "Relationships between Pupil Diameter and Neuronal Activity in the Locus Coeruleus, Colliculi, and Cingulate Cortex," <i>Neuron</i>, vol. 89, no. 1, pp. 221-234, 2016. doi:<a href="https://doi.org/10.1016/j.neuron.2015.11.028">10.1016/j.neuron.2015.11.028</a></li>
  <li>S. Martinez-Conde, S. L. Macknik, and D. H. Hubel, "The role of fixational eye movements in visual perception," <i>Nature Reviews Neuroscience</i>, vol. 5, no. 3, pp. 229-240, 2004. doi:<a href="https://doi.org/10.1038/nrn1348">10.1038/nrn1348</a></li>
  <li>W. Verkruysse, L. O. Svaasand, and J. S. Nelson, "Remote plethysmographic imaging using ambient light," <i>Optics Express</i>, vol. 16, no. 26, pp. 21434-21445, 2008. doi:<a href="https://doi.org/10.1364/OE.16.021434">10.1364/OE.16.021434</a></li>
  <li>M. Ferrari and V. Quaresima, "A brief review on the history of human functional near-infrared spectroscopy (fNIRS) development and fields of application," <i>NeuroImage</i>, vol. 63, no. 2, pp. 921-935, 2012. doi:<a href="https://doi.org/10.1016/j.neuroimage.2012.03.049">10.1016/j.neuroimage.2012.03.049</a></li>
  <li>G. Gallego et al., "Event-Based Vision: A Survey," <i>IEEE Transactions on Pattern Analysis and Machine Intelligence</i>, vol. 44, no. 1, pp. 154-180, 2022. doi:<a href="https://doi.org/10.1109/TPAMI.2020.3008413">10.1109/TPAMI.2020.3008413</a></li>
  <li>A. S. Abdelfattah et al., "Bright and photostable chemigenetic indicators for extended in vivo voltage imaging," <i>Science</i>, vol. 365, no. 6454, pp. 699-704, 2019. doi:<a href="https://doi.org/10.1126/science.aav6416">10.1126/science.aav6416</a></li>
  <li>P. Kaifosh, T. R. Reardon, D. Sussillo, and CTRL-labs at Reality Labs, "A generic non-invasive neuromotor interface for human-computer interaction," <i>Nature</i>, vol. 645, pp. 702-711, 2025. doi:<a href="https://doi.org/10.1038/s41586-025-09255-w">10.1038/s41586-025-09255-w</a></li>
  <li>F. Shaffer and J. P. Ginsberg, "An Overview of Heart Rate Variability Metrics and Norms," <i>Frontiers in Public Health</i>, vol. 5, 258, 2017. doi:<a href="https://doi.org/10.3389/fpubh.2017.00258">10.3389/fpubh.2017.00258</a></li>
  <li>W. Boucsein, <i>Electrodermal Activity</i>, 2nd ed., Springer, 2012. doi:<a href="https://doi.org/10.1007/978-1-4614-1126-0">10.1007/978-1-4614-1126-0</a></li>
  <li>W. J. Gehring, B. Goss, M. G. H. Coles, D. E. Meyer, and E. Donchin, "A Neural System for Error Detection and Compensation," <i>Psychological Science</i>, vol. 4, no. 6, pp. 385-390, 1993. doi:<a href="https://doi.org/10.1111/j.1467-9280.1993.tb00586.x">10.1111/j.1467-9280.1993.tb00586.x</a></li>
  <li>R. Chavarriaga, A. Sobolewski, and J. del R. Mill&aacute;n, "Errare machinale est: the use of error-related potentials in brain-machine interfaces," <i>Frontiers in Neuroscience</i>, vol. 8, 208, 2014. doi:<a href="https://doi.org/10.3389/fnins.2014.00208">10.3389/fnins.2014.00208</a></li>
  <li>D. A. Moses et al., "Neuroprosthesis for Decoding Speech in a Paralyzed Person with Anarthria," <i>New England Journal of Medicine</i>, vol. 385, no. 3, pp. 217-227, 2021. doi:<a href="https://doi.org/10.1056/NEJMoa2027540">10.1056/NEJMoa2027540</a></li>
  <li>S. L. Metzger et al., "A high-performance neuroprosthesis for speech decoding and avatar control," <i>Nature</i>, vol. 620, pp. 1037-1046, 2023. doi:<a href="https://doi.org/10.1038/s41586-023-06443-4">10.1038/s41586-023-06443-4</a></li>
  <li>T. J. Oxley et al., "Minimally invasive endovascular stent-electrode array for high-fidelity, chronic recordings of cortical neural activity," <i>Nature Biotechnology</i>, vol. 34, no. 3, pp. 320-327, 2016. doi:<a href="https://doi.org/10.1038/nbt.3428">10.1038/nbt.3428</a></li>
  <li>F. R. Willett, D. T. Avansino, L. R. Hochberg, J. M. Henderson, and K. V. Shenoy, "High-performance brain-to-text communication via handwriting," <i>Nature</i>, vol. 593, pp. 249-254, 2021. doi:<a href="https://doi.org/10.1038/s41586-021-03506-2">10.1038/s41586-021-03506-2</a></li>
  <li>F. R. Willett et al., "A high-performance speech neuroprosthesis," <i>Nature</i>, vol. 620, pp. 1031-1036, 2023. doi:<a href="https://doi.org/10.1038/s41586-023-06377-x">10.1038/s41586-023-06377-x</a></li>
  <li>K. Sahasrabuddhe et al., "The Argo: a high channel count recording system for neural recording in vivo," <i>Journal of Neural Engineering</i>, vol. 18, no. 1, 015002, 2021. doi:<a href="https://doi.org/10.1088/1741-2552/abd0ce">10.1088/1741-2552/abd0ce</a></li>
  <li>E. Boto et al., "Moving magnetoencephalography towards real-world applications with a wearable system," <i>Nature</i>, vol. 555, pp. 657-661, 2018. doi:<a href="https://doi.org/10.1038/nature26147">10.1038/nature26147</a></li>
  <li>A. D&eacute;fossez, C. Caucheteux, J. Rapin, O. Kabeli, and J.-R. King, "Decoding speech perception from non-invasive brain recordings," <i>Nature Machine Intelligence</i>, vol. 5, pp. 1097-1107, 2023. doi:<a href="https://doi.org/10.1038/s42256-023-00714-5">10.1038/s42256-023-00714-5</a></li>
  <li>J. L&eacute;vy, M. Zhang, S. Pinet, J. Rapin, H. Banville, S. d'Ascoli, and J.-R. King, "Noninvasive decoding of typed sentences from human brain activity," <i>Nature Neuroscience</i>, vol. 29, pp. 2438-2444, 2026. doi:<a href="https://doi.org/10.1038/s41593-026-02303-2">10.1038/s41593-026-02303-2</a></li>
  <li>J. F. Barry et al., "Optical magnetic detection of single-neuron action potentials using quantum defects in diamond," <i>Proceedings of the National Academy of Sciences</i>, vol. 113, no. 49, pp. 14133-14138, 2016. doi:<a href="https://doi.org/10.1073/pnas.1601513113">10.1073/pnas.1601513113</a></li>
  <li>J. Tang, A. LeBel, S. Jain, and A. G. Huth, "Semantic reconstruction of continuous language from non-invasive brain recordings," <i>Nature Neuroscience</i>, vol. 26, pp. 858-866, 2023. doi:<a href="https://doi.org/10.1038/s41593-023-01304-9">10.1038/s41593-023-01304-9</a></li>
  <li>S. L. Norman, D. Maresca, V. N. Christopoulos, M. G. Shapiro, and R. A. Andersen, "Single-trial decoding of movement intentions using functional ultrasound neuroimaging," <i>Neuron</i>, vol. 109, no. 9, pp. 1554-1566, 2021. doi:<a href="https://doi.org/10.1016/j.neuron.2021.03.003">10.1016/j.neuron.2021.03.003</a></li>
  <li>W. Kim, R. Avila, et al., "Hardware-encoded modality separation for multimodal sensing and artificial perception," <i>Science Advances</i>, 2026. doi:<a href="https://doi.org/10.1126/sciadv.aek1093">10.1126/sciadv.aek1093</a></li>
  <li>W. Gao et al., "Fully integrated wearable sensor arrays for multiplexed in situ perspiration analysis," <i>Nature</i>, vol. 529, pp. 509-514, 2016. doi:<a href="https://doi.org/10.1038/nature16521">10.1038/nature16521</a></li>
  <li>C. Zelano et al., "Nasal Respiration Entrains Human Limbic Oscillations and Modulates Cognitive Function," <i>Journal of Neuroscience</i>, vol. 36, no. 49, pp. 12448-12467, 2016. doi:<a href="https://doi.org/10.1523/JNEUROSCI.2586-16.2016">10.1523/JNEUROSCI.2586-16.2016</a></li>
  <li>N. Wolpert, I. Rebollo, and C. Tallon-Baudry, "Electrogastrography for psychophysiological research: Practical considerations, analysis pipeline, and normative data in a large sample," <i>Psychophysiology</i>, vol. 57, no. 9, e13599, 2020. doi:<a href="https://doi.org/10.1111/psyp.13599">10.1111/psyp.13599</a></li>
  <li>Y. Liu et al., "Decoding and synthesizing tonal language speech from brain activity," <i>Science Advances</i>, vol. 9, no. 23, eadh0478, 2023. doi:<a href="https://doi.org/10.1126/sciadv.adh0478">10.1126/sciadv.adh0478</a></li>
  <li>J. Hong, W. Wang, and L. Najafizadeh, "ChatBCI: A P300 Speller BCI Leveraging Large Language Models for Improved Sentence Composition in Realistic Scenarios," <i>arXiv</i>:2411.15395, 2024. doi:<a href="https://doi.org/10.48550/arXiv.2411.15395">10.48550/arXiv.2411.15395</a></li>
  <li>J. Li, J. Chen, F. Shen, et al., "Assembling the Mind's Mosaic: Towards EEG Semantic Intent Decoding," <i>arXiv</i>:2601.20447, 2026. doi:<a href="https://doi.org/10.48550/arXiv.2601.20447">10.48550/arXiv.2601.20447</a></li>
  <li>R. Landauer, "Irreversibility and Heat Generation in the Computing Process," <i>IBM Journal of Research and Development</i>, vol. 5, no. 3, pp. 183-191, 1961. doi:<a href="https://doi.org/10.1147/rd.53.0183">10.1147/rd.53.0183</a></li>
  <li>K. M. Fant and S. A. Brandt, "NULL Convention Logic: A Complete and Consistent Logic for Asynchronous Digital Circuit Synthesis," in <i>Proceedings of IEEE ASAP</i>, pp. 261-273, 1996. doi:<a href="https://doi.org/10.1109/ASAP.1996.542821">10.1109/ASAP.1996.542821</a></li>
  <li>Y. LeCun and L. Fridman, "Lex Fridman Podcast #416: Yann LeCun &mdash; Meta AI, Open Source, Limits of LLMs, AGI &amp; the Future of AI," 7 March 2024. Transcript: <a href="https://lexfridman.com/yann-lecun-3-transcript/">https://lexfridman.com/yann-lecun-3-transcript/</a></li>
  <li>American Speech-Language-Hearing Association (ASHA), "Augmentative and Alternative Communication (AAC) Practice Portal," accessed 2026. <a href="https://www.asha.org/practice-portal/professional-issues/augmentative-and-alternative-communication/">https://www.asha.org/practice-portal/professional-issues/augmentative-and-alternative-communication/</a></li>
  <li>J. Zheng and M. Meister, "The Unbearable Slowness of Being: Why do we live at 10 bits/s?," <i>arXiv</i>:2408.10234, 2024. doi:<a href="https://doi.org/10.48550/arXiv.2408.10234">10.48550/arXiv.2408.10234</a></li>
  <li>W. B. Levy and V. G. Calvert, "Communication consumes 35 times more energy than computation in the human cortex, but both costs are needed to predict synapse number," <i>PNAS</i>, vol. 118, no. 18, e2008173118, 2021. doi:<a href="https://doi.org/10.1073/pnas.2008173118">10.1073/pnas.2008173118</a></li>
  <li>L. Perkins et al., "SONIC: A high-bandwidth ultrasonic brain-computer interface," <i>bioRxiv</i>, 2025. doi:<a href="https://doi.org/10.1101/2025.09.30.679683">10.1101/2025.09.30.679683</a></li>
  <li>O. R&uuml;bel et al., "The Neurodata Without Borders ecosystem for neurophysiological data science," <i>eLife</i>, vol. 11, e78362, 2022. doi:<a href="https://doi.org/10.7554/eLife.78362">10.7554/eLife.78362</a></li>
  <li>A. Y. Aikhenvald, <i>Evidentiality</i>, Oxford University Press, 2004. doi:<a href="https://doi.org/10.1093/oso/9780199263882.001.0001">10.1093/oso/9780199263882.001.0001</a></li>
  <li>Y. Zhang et al., "A Closed-loop Brain-Machine Interface SoC Featuring a 0.2 &mu;J/class Multiplexer Based Neural Network," <i>arXiv</i>:2401.03396, 2024. doi:<a href="https://doi.org/10.48550/arXiv.2401.03396">10.48550/arXiv.2401.03396</a></li>
  <li>Z. Susskind, A. Arora, I. D. Miranda, B. Bacellar, L. K. John, et al., "ULEEN: A Novel Architecture for Ultra Low-Energy Edge Neural Networks," <i>arXiv</i>:2304.10618, 2023. doi:<a href="https://doi.org/10.48550/arXiv.2304.10618">10.48550/arXiv.2304.10618</a></li>
  <li>Z. Susskind, A. Arora, I. D. Miranda, L. A. Q. Villon, R. F. Katopodis, L. S. de Ara&uacute;jo, D. S. Carvalho, P. M. C. Fran&ccedil;a, L. K. John, and M. Breternitz, "Weightless Neural Networks for Efficient Edge Inference," <i>arXiv</i>:2203.01479, 2022. doi:<a href="https://doi.org/10.48550/arXiv.2203.01479">10.48550/arXiv.2203.01479</a></li>
  <li>J. Guo, "A Survey on LUT-based Deep Neural Networks Implemented in FPGAs," <i>arXiv</i>:2506.07367, 2025. doi:<a href="https://doi.org/10.48550/arXiv.2506.07367">10.48550/arXiv.2506.07367</a></li>
  <li>S. B. Shrestha, J. Timcheck, P. Frady, L. Campos-Macias, and M. Davies, "Efficient Video and Audio processing with Loihi 2," <i>arXiv</i>:2310.03251, 2023. doi:<a href="https://doi.org/10.48550/arXiv.2310.03251">10.48550/arXiv.2310.03251</a></li>
  <li>J. Yik et al., "The neurobench framework for benchmarking neuromorphic computing algorithms and systems," <i>Nature Communications</i>, vol. 16, 1545, 2025. doi:<a href="https://doi.org/10.1038/s41467-025-56739-4">10.1038/s41467-025-56739-4</a></li>
</ol>
