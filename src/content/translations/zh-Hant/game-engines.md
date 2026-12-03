---
title: "一次編寫遊戲，隨處執行：精確重放止於何處、容差始於何處"
deck: "可以將遊戲一次性編寫為受檢查的狀態機，並投射到多個引擎、指令集、作業系統和圖形堆疊嗎？在所有九個預註冊的偽造者套件中執行：30 個多架構目標 × 主機單元，執行 100,000 個 tick，使用 Q32.32 整數物理（GE-H1：0 / 25,500 條狀態摘要不匹配，跨 arm64 macOS、aarch64 Linux、Zen 5 和 Raptor Lake x86_64 Linux，以及 Tiger Lake x86_64 Windows 11），25,000 個跨平臺浮點 tick（GE-H2：t_div = 10 Windows Universal C Runtime 與 Apple libm 對比 Linux glibc sin/cos，t_div = 192-406 融合乘加降級且未使用 -ffast-math），8 條硬體圖形端點，覆蓋 Metal、Vulkan 和 DirectX 12（GE-H3：0.00%-9.34% 畫素漂移，Δ_max ≤ 2，峰值訊雜比 ≥ 64.2 dB，結構相似度 ≥ 0.99983，涉及全部 28 對組合），17 種多引擎遊戲行為（GE-H4：−76.2% 原始碼行相對於 Unity C#，0 / 680 條追蹤不匹配），10,000 個 actor 的擴充套件（GE-H5：0.058-0.125 ms/tick 編譯後 vs N_20ms = 390 解釋型 Python），260 個介面故障模組（GE-H6：98.46% 召回率，F1 = 0.9922 對比 0.1159 僅解析），840 條混沌 Lyapunov 軌跡（GE-H7：R²_mean = 0.994-1.000），三個 1 小時、216,000 tick 的三系統回放，僅使用緊湊輸入日誌（GE-H8：0 / 6,480 條不匹配），以及 36 個無頭 Godot 4.7.2 任務（GE-H9：36 / 36 完全追蹤相同）。"
lang: "zh-Hant"
source: "game-engines"
complete: true
---

<div id="writing-a-game-once-and-running-it-everywhere-where-exact-replay-ends-and-tolerance-begins" class="anchor-alias" aria-hidden="true"></div>

*修訂 5c50a85，2026年11月23日。互動式探索器，3-OS / 3-API 跨 GPU 檢查器，`GE-H4`-`GE-H9` 實證閉合觀測站，以及可玩 `Q32.32` 時間預算競技場： [research.openie.dev/living/game-engines/](/living/game-engines/).*

<div id="abstract" class="anchor-alias" aria-hidden="true"></div>

## 摘要

本研究探討一款遊戲能否先編寫為經過檢驗的狀態機，再投影到不同語言、各類作業系統（OS）、各種中央處理器（CPU）指令集架構（ISA）以及各類圖形處理器（GPU）應用程式介面（API）上。所考察的規範與全部九個已執行的實證證偽套件（`GE-H1` 至 `GE-H9`）共同確立了一個清晰且封閉的邊界。對於遊戲規則、多引擎行為輸出、高角色數模擬，以及在固定點整數運算下的跨作業系統一小時級重放，結論為**是**。其中，`(GE-H1)` 顯示：在 `100,000` 個刻度的 16 體二維競技場模擬中，投影到 `30` 個目標×主機組合上（覆蓋 `arm64` `macOS 27.2.1`、`aarch64` `Linux 6.8`、超威半導體（Advanced Micro Devices，`AMD`）Zen 5 與英特爾 Raptor Lake `x86_64` `Linux 7.0`，以及裸機英特爾 Tiger Lake `x86_64` `Windows 11` 26300 版本，包括 Microsoft Visual C++（`MSVC`）編譯器 `cl.exe`），共 `0 / 25,500` 個 256 位安全雜湊演算法（Secure Hash Algorithm 256-bit，`SHA-256`）檢查點不匹配；其能耗在 macOS 每程序 `reported_j` 中為 `0.073 J` 至 `13.60 J`，在 Linux 執行平均功率限制（Running Average Power Limit，`RAPL`）封裝 `reported_j` 中為 `1.89 J` 至 `181.87 J`。`(GE-H4)` 顯示：在 *Haunted Jaunt*、*Survival Shooter* 與 *Tanks* 中，於 Reality Code Engine（`RCE`）Forms 中編寫 `17` 個行為，相較於慣用的 Unity `MonoBehaviour` C# 程式碼，非註釋原始碼行數（`SLOC`）減少 `76.22%`（`326` 對 `1,371` 行 `SLOC`；膠水程式碼行減少 `92.51%`）；相較於 Bevy 風格的 Rust 實體元件系統（`ECS`）程式碼（`846` 行 `SLOC`）減少 `61.47%`；相較於 Godot 4 `Node` GDScript（`679` 行 `SLOC`）減少 `51.99%`，且軌跡不匹配數為 `0 / 680`。`(GE-H5)` 顯示：在 `500` 個刻度內，對 $N \in [64, 10{,}000]$ 個角色進行測試時，參考實現 `rce emit python` 在接近 GameRule 的 `308` 個角色上限時，於 $N_{20\text{ms}} = 390$ 處越過 `20 ms` 預算；`rce emit js` 則在 $N_{20\text{ms}} = 3{,}906$ 處達到該預算。編譯後的 WebAssembly（`Wasm`）、C++20 `-O3` 與原生 Rust `-O3` 投影在 $N = 10{,}000$ 時，每刻度耗時 `0.058`-`0.125 ms`，Linux `RAPL` 封裝 `reported_j` 為每刻度 `1.69`-`3.67 mJ`，`SHA-256` 不匹配數為 `0 / 50`。`(GE-H6)` 顯示：在覆蓋 `26` 種介面缺陷模式的 `260` 個模組中，結合靜態 Form 與四邊清單檢查的方法捕獲了 `128 / 130` 個注入故障（召回率 `98.46%`，誤報 `0`，故障 `F1 = 0.9922`）；相比之下，沒有中間表示（`IR`）的純解析動態檢查僅捕獲 `8 / 130`（`6.15%`，`F1 = 0.1159`）。`(GE-H8)` 顯示：三段 1 小時（`60 Hz` 下 `216,000` 個刻度）的會話，僅憑 `44.6` 千位元組（`KB`）壓縮輸入日誌 $D$ 即可完成重放（比壓縮狀態快照小 `116×`-`292×`），並且在 `macOS arm64`、`Linux x86_64` 與 `Windows 11 x86_64` 上，檢查點 `SHA-256` 不匹配數為 `0 / 6,480`。`(GE-H9)` 顯示：Form 到 Godot 4 的發射器在 `Godot 4.7.2` 下無頭執行的對等性達到 `36 / 36`（`100.0%`，刻度雜湊不匹配數為 `0 / 18,000`）。

當不固定的浮點超越函式或融合乘加（`FMA`）降級進入混沌動力學時，結論為**否**。`(GE-H2)` 顯示：即使不使用 `-ffast-math` 或 `/fp:fast`，Windows 通用 C 執行時（`UCRT`）、Apple `libSystem` `libm` 與 Linux `glibc` 的 `std::sin`/`std::cos` 仍會在刻度 `10` 至 `37` 處形成三方發散三角；`MSVC` `/fp:precise` 與 `Clang` `-ffp-contract=fast` 在刻度 `192` 處發散；`x86_64` 與 `arm64` 的 `FMA` 則在刻度 `406` 處發散。`(GE-H7)` 顯示：在三個混沌物理模板上，跨越 $\delta_0 \in [2^{-52}, 2^{-10}]$ 的 `840` 條成對軌跡中，宏觀發散時間 $t^*$ 服從 $t^* = \hat{\alpha} + (1/\hat{\Lambda})\ln(\Delta/\delta_0)$，隱含的李雅普諾夫指數為 $\hat{\Lambda} \in \{1.95, 2.48, 5.07\}\ \text{s}^{-1}$，單元均值 $R^2 \in [0.9940, 0.9995]$，雙側 $p \le 10^{-77.6}$。

對於跨 GPU 後端的逐位精確畫素，結論為**否**；但在有界單向容差門限下，結論為**是**。`(GE-H3)` 顯示：在八個硬體 `GPU × API` 端點上（包括 Apple `Metal`；Linux Mesa Radeon Vulkan（`RADV`）；英偉達（Nvidia，`NVIDIA`）的 Linux 與 Windows `Vulkan`、Windows DirectX 12（`DX12`）；以及英特爾 Linux Mesa Vulkan（`ANV`）、Windows `Vulkan` 與 `DX12`），在 `512×512` `RGBA8Unorm` 下，`27 / 28` 個硬體組合的原始 `SHA-256` 存在差異；然而，全部 `28 / 28` 組合都保持最大逐通道誤差 $\Delta_{\max} \le 2 / 255$、峰值訊雜比（`PSNR`）`>= 64.16 dB`，以及結構相似性（`SSIM`）`>= 0.99983`，且 `measured_j = None`，`board_metered = false`。

**簡明概述**

1. **只要算術運算與效果都位於受檢的 Form 之內，精確模擬、緊湊規則、高角色數量與長達一小時的重放便都能成立。** 在 `100,000` 個物理 tick 上（`GE-H1`，覆蓋原生 Rust、使用 `Clang` 的 C++20、編譯器集合（`GCC`）與 `MSVC`、`Wasm`、JavaScript `BigInt` 以及 Python，共 `30` 個單元，`0 / 25,500` 次失配），三段 1 小時、`216,000` 個 tick 的遊戲會話僅憑 `44.6 KB` 壓縮輸入日誌即可重放（`GE-H8`，覆蓋 `macOS`、`Linux` 與 `Windows 11`，`0 / 6,480` 次失配）。`17` 個多引擎遊戲行為（`GE-H4`）相較 Unity C# 減少 `76.2%` 的行為程式碼行，相較分別維護 C# + GDScript + Rust `ECS` 減少 `88.7%`。`10,000` 個角色的空間網格競技場（`GE-H5`）在編譯型 C++20 中每 tick 耗時 `0.058 ms`、能耗 `1.69 mJ`，而解釋執行的 Python 中每 tick 耗時 `564.6 ms`、能耗 `13.09 J`。`260` 項靜態介面故障測試（`GE-H6`）的檢出率為 `98.46%`，僅做解析的方法為 `6.15%`。`36` 個無頭 `Godot 4.7.2` 任務（`GE-H9`）實現 `36 / 36` 次精確軌跡一致。每一種投影都復現出完全相同的規範狀態雜湊。

2. **即便不啟用快速數學標誌，標準浮點物理在 `Windows`、`macOS` 與 `Linux` 之間的漂移速度仍呈對數級加快。** 純代數運算 `+`、`-`、`*`、`/` 與 `sqrt`，在禁用 `FMA`（`/fp:strict` 與 `-ffp-contract=off`）時，於所有測試的作業系統與指令集架構下，全部 `25,000` 個 tick 均保持一致。但跨 Windows `UCRT`、macOS `libm` 與 Linux `glibc` 的 `std::sin`/`std::cos` 會在第 `10` 至 `37` 個 tick 內翻轉一個位元（`GE-H2`），預設 `FMA` 規則則在第 `192` 至 `406` 個 tick 處發生分歧。`840` 條受控擾動軌跡（`GE-H7`）表明，將 $\delta_0$ 從 $2^{-10}$ 縮小到電氣與電子工程師學會（`IEEE`）754 `binary64` 機器精度 $2^{-52}$，只能額外換得 `5.7` 至 `14.4` 秒（$R^2_{\text{mean}} \ge 0.994$）。

3. **即便是同一塊顯示卡，`DirectX 12` 與 `Vulkan` 之間也可能翻轉畫素位元，因此渲染應置於單向容差閘門的下游。** 在八個硬體 `GPU × API` 端點（`Metal`、`Vulkan` 與 `DirectX 12`）以及 Windows Advanced Rasterization Platform（`WARP`）與 `Mesa llvmpipe` 上，在同一塊 `NVIDIA GeForce 2060` 上切換 `DirectX 12` 與 `Vulkan`（`108.34 dB` `PSNR`），或在 `Intel Iris Xe` 上切換（`79.52 dB` `PSNR`），會透過著色器編譯器的降級過程改變 `1` 個最低有效位（`LSB`）。跨廠商組合則在 `0.00%` 至 `9.34%` 的畫素上相差 `<= 2` `LSB`（`PSNR >= 64.16 dB`，`SSIM >= 0.99983`），且從未破壞模擬狀態（`GE-H3`）。

![擬議拆分的示意圖。頂部方框包含遊戲形式 P = S, E, δ, D, λ，帶有型別化介面模式和嚴格檢查器。箭頭指向四個投影：左側精確區中的模擬（Rust、WebAssembly、XState、SCXML、Python）和指令碼（Rhai、Lua、Luau），由每時刻狀態雜湊判斷；右側容差區中的場景（類BSN、glTF、OpenUSD）和渲染（Slang、WGSL、WESL），由每畫素誤差判斷。一條虛線垂直線標出確定性邊界。底部帶列出僅作為已記錄事件進入的主機效應：輸入、時鐘、音訊、網路、資產輸入和輸出、GPU繪製、裝飾物理。](/figures/game-engines/architecture.svg)

*圖 1. 擬議拆分。一個形式饋送四個投影。模擬和指令碼位於精確區，由每時刻狀態雜湊判斷。場景和渲染位於容差區，由每畫素誤差判斷。主機效應僅作為已記錄事件進入。*

![網格圖，十一行表示現有表示形式（Slang、Naga、WGSL 和 WESL、glTF、OpenUSD、BSN、SCXML 和 XState、VGDL、GameRule、nAIVE、SpacetimeDB），七列表示能力（行為、場景、著色器、執行順序、多目標、重放日誌、跨層檢查）。綠色單元格標記已記錄能力，琥珀色為部分，灰色為缺失或未記錄。跨層列除 Slang 和 nAIVE 有部分標記外均為灰色。](/figures/game-engines/coverage.svg)

*圖 2. 現有表示形式的覆蓋範圍，僅根據本研究閱讀的文件評分。綠色：已記錄能力。琥珀色：部分。灰色：缺失或未記錄。最右側列（跨層檢查）幾乎為空。*

<div id="1-terms-notation-and-the-idea-under-test" class="anchor-alias" aria-hidden="true"></div>

## 1. 術語、記號與待檢驗的思路

<ul id="terms">
<li>RCE、IR、ECS、FSM、SDF、AST、DAG、LCG：Reality Code Engine（同一家），中間表示，實體元件系統，有限狀態機，有符號距離場，抽象語法樹，有向無環圖，線性同餘生成器</li>
<li>中央處理器, 圖形處理器, 指令集架構, 指令集架構, 單指令多資料, 高階向量擴充套件 2, Arm 高階單指令多資料, 特殊功能單元, 光柵操作流水線, Intel 猛禽湖移動架構, Intel 虎湖移動架構</li>
<li>IEEE、FMA、VFMADD、VFNMADD、FMADD、FMSUB、ULP、LSB、SHA、MAE、RMSE、PSNR、SSIM、SD、OLS、CI、TP、FP、FN、TN、RGBA8：Institute of Electrical and Electronics Engineers（如 IEEE 754 浮點數），融合乘加，x86_64 向量融合乘加和取負乘加操作碼，AArch64 標量融合乘加和乘減操作碼，單位最後位，最低有效位，Secure Hash Algorithm（`SHA-256`），平均絕對誤差，均方根誤差，峰值訊雜比，結構相似性指數，標準差，普通最小二乘，置信區間，真陽性，假陽性，假陰性，真陰性，以及每通道 8 位的紅綠藍 alpha 幀緩衝格式</li>
<li>WGSL、WESL、SPIR-V、GLSL、HLSL、MSL、D3D11、D3D12、DX12、VULKAN、METAL、DXIL、DXBC、DXC、FXC、WARP、WDDM、CUDA、UBO：WebGPU 著色語言，WebGPU 擴充套件著色語言，Standard Portable Intermediate Representation V，OpenGL 著色語言，高階著色語言，Metal 著色語言，Direct3D 11，Direct3D 12，DirectX 12，`wgpu::Backends::VULKAN` 和 `wgpu::Backends::METAL` 後端標誌，DirectX 中間語言，DirectX 位元組碼，DirectX 著色器編譯器，傳統 Direct3D Effect 編譯工具，Windows 高階光柵化平臺軟體 DirectX 12 光柵化器，Windows 顯示驅動模型，統一計算裝置架構，以及統一緩衝物件</li>
<li>RADV、ANV、LLVM、GNU、GCC、MSVC、UCRT、NT、PE、OS、OSs、API、APIs、JIT、VM、SLOC、HUD、UI、SFX、LOS、AABB、HP、XP、AP、KB、MB、CRUD、NL、VLM、LLM、GFW、Xvfb、WebXR、WebMCP、URL、JSON、YAML、README、NTFS、CRLF、CS0246、RE、ENGINE、DFU：Mesa Radeon Vulkan 驅動、Mesa Intel Vulkan 驅動、Low Level Virtual Machine 編譯器基礎設施、GNU 的 Not Unix 專案、GNU 編譯器集合、Microsoft Visual C++ 編譯器（`cl.exe`）、Windows 通用 C 執行時（`ucrtbase.dll`）、Windows 新技術核心（Windows NT）、Windows 可移植可執行檔案、作業系統、應用程式程式設計介面、即時編譯器、虛擬機器、非註釋非空白原始碼行數、抬頭顯示、使用者介面、聲音效果、視線範圍、軸對齊包圍盒、生命值、經驗值、行動點、千位元組、兆位元組、建立/讀取/更新/刪除操作、自然語言、視覺語言模型、大型語言模型、Great Firewall 網路過濾器、X 虛擬幀緩衝顯示伺服器、Web 擴充套件現實 API、Web 模型上下文協議、統一資源定位符、JavaScript 物件表示法、YAML 不是標記語言、倉庫 README 文件檔案、新技術檔案系統、回車換行序列、C# 編譯器缺失型別診斷 CS0246、Capcom RE ENGINE（“Reach for the Moon” / “RE neXt” 引擎品牌）、以及 Dagstuhl Follow-Ups DOI 字首</li>
<li>SCXML, GDL, VGDL, BSN, BSL, MLIR, ACID, GGPO, glTF, OpenUSD, USD, LAN, AI, CIG：狀態圖 XML、遊戲描述語言、影片遊戲描述語言、Bevy 場景表示法、Boldsea 語義語言、多級中間表示、原子性/一致性/隔離性/永續性事務、Good Game Peace Out 回滾網路庫、圖形語言傳輸格式（ISO/IEC 12113:2022）、開放通用場景描述、通用場景描述、區域網、人工智慧和計算智慧與遊戲</li>
<li>SATB, RAPL, MSR, PID, RUSAGE, V6, AMD, NVIDIA, RTX, V100, GH200, CTC: 飽和分層基準遙測級別（`L2` 插座/封裝計數器，`L3` 每程序核心計數器）[同一家]，執行平均功率限制，特定模型暫存器，程序識別符號，`proc_pid_rusage` (`RUSAGE_INFO_V6`)，超威半導體，NVIDIA 公司，NVIDIA GeForce RTX GPU 系列，Volta V100 GPU，Grace Hopper GH200 超晶片，以及閉時間曲線</li>
</ul>

為了讓前向引用從頭到尾保持透明，第 1 節定義 Form 記號，第 2 節綜述現有的遊戲表示方法，第 3 節分析浮點發散，第 4 節列出各類中間表示，第 5 節給出擬議的分層方案，第 6 節報告全部九個已執行的證偽測試套件（`GE-H1` 至 `GE-H9`），覆蓋三種作業系統、三種指令集架構、三種 GPU 應用程式介面以及四種遊戲行為工具鏈，第 7 節列出不可行性標記，第 8 節記錄來源與侷限。

[現實程式碼引擎（RCE）](https://research.openie.dev/about/rce/) 把程式視為一個稱為 Form 的狀態機，記為 $P = (S, E, \delta, D, \lambda)$：

- $S$：狀態集合；
- $E$：事件集合（輸入）；
- $\delta : S \times E \to S$：轉移函式；
- $D$：記錄每一步操作的僅追加日誌；
- $\lambda$：從狀態到可觀察輸出的輸出對映。

嚴格檢查器要麼接受一個 Form，要麼指出它違反了哪條規則。隨後，發射器將通過檢查的 Form 投影為 Rust、Python、JavaScript 和 Scala 程式碼。XState（一個 JavaScript 與 TypeScript 狀態相簿）、SCXML（全球資訊網聯盟（W3C）推薦標準）、WebAssembly（`Wasm`）以及 Godot 4 GDScript 並非核心檢查器內建的 `rce emit` 目標。第 6 節對編譯後的 `Wasm` 投影進行測試（`GE-H1`、`GE-H5`），並直接基於 `rce emit form` 構建了獨立的 Form 到 Godot 4 GDScript 發射器（`GE-H9`）。由於每一步都寫入 $D$，任何一次執行都可以被重放。

遊戲引擎是一臺規模大得多的機器。它執行固定步長模擬、指令碼層、場景描述以及在 GPU 上執行的渲染管線。第 1 至第 8 節要探討的是：這些層次中哪些可以置於 Form 之內，哪些必須作為宿主效應留在外部，以及精確性在何處必須讓位於容差。

這一思路由來已久。斯坦福大學的[遊戲描述語言（GDL）規範](http://ggp.stanford.edu/readings/gdl_spec.pdf)涵蓋 “有限、離散、確定性的多人完全資訊遊戲”，並指出此類遊戲的自然底層模型 “是一個有限狀態機”。遊戲引擎的新穎之處不在於狀態機本身，而在於其周邊的一切：浮點物理、指令碼、場景以及 GPU。

<div id="2-what-the-landscape-shows" class="anchor-alias" aria-hidden="true"></div>

## 2. 景觀所示

<div id="21-game-logic-as-data-already-works-on-one-backend" class="anchor-alias" aria-hidden="true"></div>

### 2.1 遊戲邏輯作為資料已在單一後端生效

GameRule（[Multimedia Systems 32:564, 2026](https://doi.org/10.1007/s00530-026-02629-8)）將行為表達為每個行動者（per-actor）的 *when-do* 規則，涵蓋 14 種建立、讀取、更新和刪除動作以及 6 種條件。其確定性契約非常具體：一箇中央排程器以宣告順序從單個 FixedUpdate 執行，最後一次寫入勝出，且生成與刪除操作被推遲到遍歷結束時執行。作者透過引用 Unity 手冊來論證該契約，手冊指出指令碼執行順序“在不同構建、機器或 Unity 版本間無法保證”。在三個 Unity 示例遊戲（Haunted Jaunt、Survival Shooter、Tanks）中，行為程式碼從 572 行縮減至 107 行（−81.3%）。

代價是可量化的。規則解釋的開銷約為每個行動者每步 $c \approx 65\ \mu\text{s}$。在步長預算 $T = 20$ ms 下，行動者上限為

$$N_{\max} = \frac{T}{c} = \frac{20\ \text{ms}}{65\ \mu\text{s}} \approx 308,$$

這與論文觀察結果一致：預算在 200 到 350 個行動者之間被超出（350 個行動者時為 23.872 ms）。目前僅存在 Unity 後端，因此跨引擎的可移植性僅被論證而未得到實際驗證。

<div id="22-order-of-execution-can-be-made-deterministic-by-construction" class="anchor-alias" aria-hidden="true"></div>

### 2.2 執行順序可透過構造實現確定性

ECS 模式將遊戲狀態儲存為附加到實體識別符號的元件，並以系統形式在其上執行行為。Redmond、Castello、Calderón Trilla 和 Kuper 為其給出了形式模型 Core ECS（[arXiv:2508.15264](https://arxiv.org/abs/2508.15264)）。他們證明，如果每個併發變異對均可交換，則排程是確定的；並且寫入不相交元件標籤集合的兩個子排程可並行執行而不會改變結果。透過調研 Bevy ECS、EnTT、Flecs、Specs 和 apecs，他們發現沒有一個允許在與其他變異併發時附加新元件；此類結構變更會被推遲並序列應用。Tasnim 和 Zhao（[SAC 2026, doi:10.1145/3748522.3779910](https://doi.org/10.1145/3748522.3779910)）為原型 ECS 增加了操作語義和型別系統，該系統跟蹤每個系統的讀寫集合，並報告了一個塔防模擬：在並行原型佈局下達到 109.54 幀每秒，而物件導向基線為 36.13 幀每秒。GameRule 的推遲生成和刪除採用了相同的規則，是獨立得出的。

<div id="23-compiling-is-not-the-same-as-being-right" class="anchor-alias" aria-hidden="true"></div>

### 2.3 編譯透過不等於結果正確

Mage 基準測試（[arXiv:2605.07342](https://arxiv.org/abs/2605.07342)）在 26 個 Unity 機制模式上共進行了 858 次生成嘗試。在沒有 IR 的情況下，43% 的輸出在執行時透過了檢驗，但機制 F1（請求機制與實現機制之間的一致性）僅約為 0.12。以 IR 為條件後，執行時通過率降至 14% 至 21%，但機制 F1 提升至 0.82 至 1.00。編譯通過率與功能正確性呈負相關：缺失型別錯誤 CS0246 在 IR 條件下出現了 469 次，而在無 IR 條件下出現次數為零。僅含行為的 IR 與完整場景 IR 在統計上無顯著差異（McNemar p = 1.0）。這對 RCE 的啟示是：僅能證明"能夠編譯"的檢查器衡量的是錯誤的量。介面檢查必須是行為層面的。

<div id="24-public-benchmarks-with-replayable-traces-exist" class="anchor-alias" aria-hidden="true"></div>

### 2.4 存在可重放軌跡的公開基準

GameCraft-Bench（[arXiv:2606.17861](https://arxiv.org/abs/2606.17861)；[倉庫](https://github.com/FreedomIntelligence/gamecraft-bench)）提供了15個家族中的140個Godot 4二維任務。提交內容攜帶可重放輸入軌跡。論文中最強的代理得分41.46%，倉庫後續報告65.70%至75.86%。它未涵蓋Unity、Unreal、3D、多人遊戲或大型物理場景。[Summer Engine](https://www.summerengine.com/templates)釋出了17個開源遊戲模板（賽車、平臺跳躍、塔防、類銀河戰士惡魔城、倖存者、第一人稱射擊、區域網多人、體素及其他）。通用影片遊戲人工智慧框架及其VGDL（[arXiv:1802.10363](https://arxiv.org/abs/1802.10363)）提供了120個單人遊戲和60個雙人遊戲，這些遊戲由精靈、互動、終止和關卡對映集定義。

<div id="25-convergence-across-industry-and-research" class="anchor-alias" aria-hidden="true"></div>

### 2.5 工業界與研究界的趨同

多項工作正在趨同於相同的形態：宣告式場景與管線檔案、沙盒化指令碼層、現代著色器語言以及事件日誌。

- [nAIVE](https://github.com/poro/nAIVE) 使用 Rust 基於 `wgpu` 構建，採用 ECS（hecs）、YAML 場景、材質與渲染管線、帶每個實體沙盒化的 Lua 5.4、交叉編譯為 WGSL 的 Slang 著色器、Rapier 物理、帶 YAML 模式驗證的事件匯流排，以及無頭測試執行器。其[網站](https://naive.dev/)展示了一個 92 行 YAML 檔案宣告的五遍延遲管線。其 README 還描述了 GPU 計算模擬驅動 50,000+ 實體的方案，這一選擇將其置於下文所繪邊界中容差一側。
- Capcom 將 REX（“RE neXt Engine”）描述為 RE ENGINE 的分階段演進，涉及約 200 名工程師（[Capcom IR](https://www.capcom.co.jp/ir/english/data/oar/2025/re-engine.html)）。媒體報道（[PC Gamer](https://www.pcgamer.com/gaming-industry/game-development/capcom-announces-plans-to-transform-its-re-engine-into-an-ai-generation-game-engine/)）指出其中包含六個程式，包括將不同型別資料轉換為一組通用規則的 Re:Dox，以及將遊戲機制思想轉換為標準化程式語言的 RE:Flows；報道還稱有超過 2,000 人使用 RE Engine。
- Bevy 的 BSN 提案（[討論 14437](https://github.com/bevyengine/bevy/discussions/14437)）將場景定義為可組合的 Patch、EntityPatch 和 DynamicScene 值，並提供 `bsn!` 宏與資產格式，同時將事件處理器留待解決。
- [SpacetimeDB](https://github.com/clockworklabs/SpacetimeDB) 將遊戲邏輯作為約簡器（reducers）執行，這些約簡器以 ACID 事務形式在表上執行，並重放提交日誌，該日誌實質上是換名的 RCE 日誌 $D$。
- 可執行本體論（[doi:10.48550/arXiv.2601.07964](https://doi.org/10.48550/arXiv.2601.07964)）在僅追加、不可變的事件圖上使用 BSL 對遊戲行為建模。該論文推薦一種混合方法，其中物理、渲染和動畫保持傳統的高頻方法，而任務與決策則在事件圖上執行，透過聚合事件進行連線。這正是本文所提出的同一層拆分。

<div id="3-the-physics-of-divergence-why-exactness-is-binary" class="anchor-alias" aria-hidden="true"></div>

## 3. 分歧的物理學：為什麼精確性是二元的

浮點加法不滿足結合律。在並行硬體上，歸約的執行順序會因執行而異。一項關於並行硬體上浮點非結合性的研究（[arXiv:2408.05148](https://arxiv.org/abs/2408.05148)）定義了標量變異性

$$V_s = 1 - \left| \frac{f_{nd}}{f_d} \right|,$$

其中 $f_d$ 為確定性歸約，$f_{nd}$ 為非確定性歸約。對 $10^6$ 個服從正態分佈的雙精度數求和並改變其順序後，結果最多變化約 $4.26 \times 10^{-13}$，且 $|V_s|$ 的最大值以 $\sqrt{n}$ 的速度增長。在 NVIDIA V100 上，確定性樹形歸約相對於原子累加的開銷約為 0.2%；在 GH200 上則最高達 7.8%。在 1,000 次圖網路訓練中，每次執行都得到了不同的權重。

遊戲會將這些微小差異放大為可見的結果。剛體接觸與多體動力學通常具有混沌性。在局部 Lyapunov 指數 $\Lambda$ 下，擾動按如下規律增長

$$\delta(t) = \delta_0 \, e^{\Lambda t},$$

因此擾動增長到遊戲中可見尺度 $\Delta$ 所需的時間為

$$t^{*} = \frac{1}{\Lambda} \ln\frac{\Delta}{\delta_0}.$$

*示例模型：* 取 $\delta_0 \approx 6 \times 10^{-8}$（單精度的一個 ULP，相對誤差），$\Delta = 1$（牆另一側的物件），並假設 $\Lambda = 2\ \text{s}^{-1}$。則 $t^{*} \approx 0.5 \ln(1.7 \times 10^{7}) \approx 8.3$ s。對數是關鍵：將 $\delta_0$ 縮小百萬倍僅能獲得約 6.9 秒的額外時間。因此，近似一致性無法拯救模擬。狀態要麼是位級相同，要麼最終會發散，這一預測已在 25,000 條多 ISA 與 3 種作業系統的碰撞計數（`GE-H2`）以及 840 條軌跡的 $\ln(\Delta/\delta_0)$ 斜率掃描（`GE-H7`）中直接驗證。

實踐也印證了這一點。[Gaffer On Games](https://gafferongames.com/post/floating_point_determinism/) 指出，跨機器的確定性要求相同的編譯器與指令集；Battlezone 2 曾遭遇 AMD 與 Intel 在超越函式上的差異；MotoGP 的回放資料無法在 Xbox 與個人電腦之間共享。該文還引述了 Markstein 的建議，即禁止 FMA 收縮與重結合。[Rapier 指南](https://rapier.rs/docs/user_guides/rust/determinism/) 展示了一條可行路徑：只有啟用其 `enhanced-determinism` 特性（與 `simd8` 不相容）、執行於 IEEE 754-2008 目標平臺（Wasm 符合要求）並使用軟體實現的超越函式時，跨平臺確定性才能成立。

為了渲染，[WGSL 規範](https://www.w3.org/TR/WGSL/) 宣告：“WGSL 有時允許對給定特性出現多種可能的行為。這是可移植性風險。” 其浮點章節進一步指出：“WGSL 未指定舍入模式”；“實現可以重新關聯運算”；它“如果轉換後的表示式至少與原始表示式同等精確，則可以融合運算”；許多運算的次正規輸入輸出“可能被衝零”；以及 `fma` 內建“可能展開為普通乘法…和加法”。因此畫素在不同實現之間被規定為可能不同。[SPIR-V 規範](https://registry.khronos.org/SPIR-V/specs/unified1/SPIRV.html) 提供了更窄的工具：其 NoContraction 裝飾標記了一個算術指令，宣告“不能與其他指令合併為單一操作”，並且此類指令“不得重新關聯”。這僅是針對某一後端的單指令保護，而不是對整個著色器的可移植保證。

<div id="4-the-ir-table" class="anchor-alias" aria-hidden="true"></div>

## 4. IR 表

| 表示 | 層 | 最強屬性（已文件化） | 為形成所缺失的要素 |
|---|---|---|---|
| [Slang](https://shader-slang.org/) | 著色器 | 模組 IR；針對 D3D12、Vulkan、Metal、D3D11、OpenGL、CUDA、WebGPU、CPU 的後端；能力系統 | 缺少遊戲狀態、事件，對浮點數沒有精確語義保證 |
| [Naga](https://github.com/gfx-rs/wgpu/tree/trunk/naga) | 著色器 | 已驗證的 IR；支援 WGSL、SPIR-V 和 GLSL 輸入；輸出 SPIR-V、WGSL、MSL、HLSL 和 GLSL | 同上；缺少對場景模式的連結 |
| [WGSL](https://www.w3.org/TR/WGSL/) / [WESL](https://wesl-lang.dev/) | 著色器 | 一致性分析；WESL 額外提供匯入、條件編譯、包、`wgsl-test` | 允許重新關聯、融合和清零；缺少主機端型別 |
| [SPIR-V](https://registry.khronos.org/SPIR-V/specs/unified1/SPIRV.html) | 著色器二進位 IR | NoContraction 裝飾禁止在指令層面進行融合和重新關聯 | 僅限於指令層面；缺乏遊戲語義 |
| [MLIR](https://mlir.llvm.org/) | 編譯器基礎設施 | 用於下降的多層方言 | 不是遊戲模型；語義由各方言自行定義 |
| [glTF 2.0](https://www.khronos.org/gltf/) (ISO/IEC 12113:2022) | 資產與場景 | 跨工具的互換標準 | 缺乏行為描述和執行順序 |
| [OpenUSD](https://openusd.org/release/intro.html) | 場景 | 組合弧、名稱空間路徑 | 自稱“非繫結系統”；缺乏模擬語義 |
| [BSN](https://github.com/bevyengine/bevy/discussions/14437) | 場景 | 針對元件的型別化補丁、版本化匯入 | 事件處理器未解析；僅限 Bevy |
| [SCXML](https://www.w3.org/TR/scxml/) / [XState](https://stately.ai/docs/xstate) | 行為 | 微步和宏步語義、文件順序優先順序、序列並行區域 | 資料模型平臺特定；缺乏數值約束、場景或著色器 |
| [GDL](http://ggp.stanford.edu/readings/gdl_spec.pdf) | 規則 | 對有限、離散、確定性遊戲的邏輯描述 | 缺乏連續物理和渲染 |
| [VGDL](https://arxiv.org/abs/1802.10363) | 規則 | 緊湊的 2D 網格遊戲，大型公共語料庫 | 僅限 2D 網格；缺乏渲染或物理保真度 |
| [Core ECS](https://arxiv.org/abs/2508.15264) | 執行順序 | 提供確定性併發排程條件的定理 | 形式模型，而非引擎格式；缺少場景或著色器 |
| [GameRule](https://doi.org/10.1007/s00530-026-02629-8) | 規則 | 確定性排程器合同，測得的程式碼節省 | 僅限 Unity；每個 actor 約 65 µs；缺乏形式檢查器 |
| [nAIVE](https://github.com/poro/nAIVE) | 完整引擎 | YAML 場景和管線、Lua、Slang、事件模式驗證 | 未公佈正式語義或跨層型別檢查 |
| [SpacetimeDB](https://github.com/clockworklabs/SpacetimeDB) | 伺服器邏輯 | 將 reducer 作為事務、提交日誌重放 | 僅限伺服器端；缺少客戶端渲染或場景 |

<div id="5-proposed-architecture" class="anchor-alias" aria-hidden="true"></div>

## 5. 擬議架構

<div id="51-layer-split" class="anchor-alias" aria-hidden="true"></div>

### 5.1 分層劃分

1. **模擬形式（精確）。** $S$ 儲存定點數或嚴格 IEEE 754 數值，禁用 FMA 與重結合，超越函式由整數或固定版本的軟體例程實現。$E$ 儲存 tick 事件與記錄的輸入。$\delta$ 採用 SCXML 宏步語義：每個 tick 內，按佇列順序處理事件，依文件順序解決衝突，並以序列方式執行並行區域。集合按宣告順序遍歷，遵循 GameRule 的契約（宣告順序、後寫覆蓋、結構性變更延遲到 tick 末尾）。若需要並行，檢查器僅接受滿足 Core ECS 不相交條件的排程。
2. **指令碼投影（精確）。** 設計者指令碼編譯為作用於 $S$ 的守衛與動作，輸出形式可為 [Rhai](https://rhai.rs/book/about/features.html)（沙箱化，具備“Don't Panic”保證，支援 no-std 與 Wasm）、Lua、[Luau](https://luau.org/)（預設沙箱化，支援漸進式型別），或帶型別的引擎指令碼，如 Godot 4 GDScript（`GE-H9`）。指令碼只能透過宣告的動作呼叫 $\delta$，不能直接讀取時鐘、隨機源或 GPU 結果。
3. **場景投影（容差下游）。** $\lambda$ 將 $S$ 對映為類 BSN 的補丁樹，其元件模式屬於形式的一部分。glTF 與 OpenUSD 作為資產的匯出目標。
4. **渲染投影（容差）。** 材質與渲染通道以 Slang 或 WGSL 編寫，並經 Slang 或 Naga 輸出至 `DirectX 12`、`Metal` 與 `Vulkan` 後端。渲染是 $\lambda(s)$ 的純函式。GPU 結果從不迴流至 $S$。

<div id="52-inside-the-form-versus-host-effects" class="anchor-alias" aria-hidden="true"></div>

### 5.2 Form 內部與宿主效應

Form 內部包括：狀態、狀態轉移、規則執行順序、面向玩法相關剛體的定點物理，以及種子位於 $S$ 中的隨機數生成器和介面模式。Form 外部的效應以日誌事件的形式記錄，包括裝置輸入、掛鐘時間、網路資料包、音訊輸出、資產輸入與輸出、GPU 繪製，以及用於裝飾性效果的任何第三方物理計算。重放時將 $D$ 重新輸入 $\delta$，而不再訪問裝置。儲存開銷適中。在邏輯幀速率 $f_{\text{tick}} = 60$ Hz、每幀輸入 $b = 2$ 至 $16$ 位元組的條件下，原始日誌以 $120$ 至 $960$ B/s 的速度增長（每小時原始資料 `0.43` 至 `3.5` MB，經第 6.8 節所述 gzip 壓縮後每小時為 `44.6 KB`）。

<div id="53-determinism-boundary" class="anchor-alias" aria-hidden="true"></div>

### 5.3 決定性邊界

- **精確區準則：** 對於目標 A 和 B 的每個 tick $t$，$H(s_t^A) = H(s_t^B)$，其中 $H$ 是對 $S$ 的規範序列化進行的密碼學雜湊。
- **容差區準則：** 對於相同 $s_t$ 的渲染幀 $I^A$ 與 $I^B$，每通道誤差超過 $\varepsilon$ 的畫素比例不得超過 $p_{\max}$，並配合受限的結構相似度（`SSIM`）和峰值訊雜比（`PSNR`）下限。第 6.3 節在八個硬體 `GPU × API` 端點上執行此校準，覆蓋 `DirectX 12`、`Metal` 與 `Vulkan`（`Apple Metal`、`AMD RADV Vulkan`、`NVIDIA` Linux/Windows `Vulkan` 與 Windows `DX12`，以及 `Intel` Linux `ANV Vulkan` 與 Windows `Vulkan` / `DX12`）。
- 回滾網路採用 [GGPO](https://github.com/pond3r/ggpo) 風格，依賴輸入預測和投機執行，僅在該邊界的精確側有效。

<div id="54-cross-layer-interface-checking" class="anchor-alias" aria-hidden="true"></div>

### 5.4 跨層介面檢查

在任何產物輸出之前，檢查器會驗證四類有型別的邊。(a) 指令碼到模擬:每個動作都必須指向一個已宣告的轉移，且引數型別一致;(b) 模擬到場景:$\lambda$ 的輸出必須與元件模式相匹配;(c) 場景到渲染:每個材質繫結都必須對應一個型別、組與繫結索引相容的 Slang 或 WGSL 資源;(d) 事件覆蓋:指令碼監聽的每個事件都必須能由某個轉移或宿主來源產生。正因為 Mage 的發現(見第 2.3 節),這些邊的檢查以行為軌跡而非編譯是否透過為判定依據。

<div id="6-falsifier-first-test-plan-and-full-ge-h1ge-h9-empirical-closure" class="anchor-alias" aria-hidden="true"></div>

## 6. 偽造者優先測試計劃與完整的 `GE-H1`-`GE-H9` 經驗閉包

每個假設均列出其殺滅準則。若準則滿足，則撤回該主張。6.1 至 6.10 小節報告了全部九個已執行的經驗偽造者套件（`GE-H1` 至 `GE-H9`，預註冊於 `PREREG_wave3_multi_isa_wgpu.json` `1721e5bdffaf...` 和 `PREREG_wave5_ge_h4_h9.json` `7d02115e37d3...`），並附帶互動式焦耳預算的 `Q32.32` 時序預算競技場。

| 編號 | 假設 | 測試語料 | 度量指標 | 終止判據 | 狀態 |
|---|---|---|---|---|---|
| GE-H1 | 模擬投影在不同語言、作業系統與 CPU 指令集之間按位完全一致 | 16 體二維競技場 Form(`Q32.32` 定點數,`732` 位元組狀態),覆蓋 `arm64` macOS、`aarch64` Linux、AMD/Intel `x86_64` Linux 以及 Tiger Lake `x86_64` Windows 11 | 在 Rust、Wasm32、C++20(`Clang`/`GCC`/`MSVC`)、Node.js `BigInt`、Python 3 中計算 $H(s_t)$,執行 $10^5$ 個時間步(`30` 個單元) | 任一 `(host, target)` 單元在任一檢查點出現雜湊不匹配 | **已執行(`3` 個作業系統與 `3` 種指令集上 `0 / 25,500` 次不匹配,見第 6.1 節)** |
| GE-H2 | 嚴格模式與三作業系統/跨指令集浮點邊界及庫/FMA 漂移 | 16 體二維混沌競技場(`25,000` 個時間步,覆蓋 `arm64` macOS、`aarch64` Linux、`x86_64` Linux 與 `x86_64` Windows 11) | 精確發散時間步 `t_div`,涵蓋嚴格 `f64`、三作業系統 `UCRT`/`libSystem`/`glibc` 的 `sin/cos`、`MSVC` 與 `Clang` 的 `FMA`、V8 `Math.sin` 以及 `f32` | 在固定代數運算下出現非預期不匹配,或出現未預測的靜默漂移 | **已在 `macOS`、`Linux` 與 `Windows 11` 上執行(見第 6.2 節)** |
| GE-H3 | 跨 GPU 與跨 API 渲染保持在有界容差之內(`wgpu` / WGSL) | 4 個標準 `Q32.32` 狀態(`t = 0, 250, 1k, 10k`),在 `8` 個硬體 `GPU × API` 端點(`DX12`、`Metal`、`Vulkan`)+ `WARP` + `llvmpipe` + `CPU Q16.16` 上以 `512×512` `RGBA8Unorm` 渲染 | 幀緩衝 `SHA-256`、差異畫素 `%`、$\Delta_{\max}$、MAE、RMSE、`PSNR` 與 `SSIM` | 任一物理 GPU 配對未滿足 `PSNR > 40 dB`、`SSIM > 0.999` 或 $p(\Delta > 8) \le 0.001$ | **已執行(`28/28` 個配對 = `112/112` 幀透過門限:`PSNR ≥ 64.16 dB`、`SSIM ≥ 0.99983`,見第 6.3 節)** |
| GE-H4 | 形式化編碼的規則比 GameRule 減少程式碼量 | 跨 *Haunted Jaunt*(`5`)、*Survival Shooter*(`7`)與 *Tanks*(`5`)共 `17` 個行為 × `4` 種語言(`68` 個模組,`680` 條軌跡) | 非註釋 `SLOC`、詞法記號、膠水程式碼行數、跨語言軌跡一致性 | 相對 Unity C# 的行為 `SLOC` 削減 `< 50%`(GameRule: `81.3%`),或軌跡不匹配數 `> 0` | **已執行(相對 Unity C# 為 `−76.22%` SLOC,相對 Rust ECS 為 `−61.47%`,相對 GDScript 為 `−51.99%`;`0 / 680` 次不匹配,見第 6.4 節)** |
| GE-H5 | Form 執行時超過 GameRule 的上限 | 多主體 `Q32.32` `16×16` 空間網格競技場(`N = 64..10,000`,每單元 `500` 個時間步,`5` 個層級 + Linux `RAPL` `reported_j`) | p50/p99 每步 `ms/tick`、`RAPL` `mJ/tick`、$N_{20\text{ms}}$、跨層級 `SHA-256` | 在 $N = 350$ 以下編譯後 Form 單步時間 `> 20 ms`,或雜湊不匹配數 `> 0` | **已執行(Python 為 `N_20ms = 390`,Node.js 為 `3,906`;編譯版在 `N = 10,000` 時為 `0.058-0.125 ms/tick`,`0 / 50` 次不匹配,見第 6.5 節)** |
| GE-H6 | 介面檢查能夠捕獲真實缺陷 | `26` 類缺陷模式 × `10` 個模組(`130` 個注入故障 + `130` 個有效對照 = `260` 個模組) | `TP`、`FP`、`FN`、`TN`、檢出召回率 `%`、精確率 `%`、故障 `F1` | 對注入故障的檢出率 `< 90%`,或 `F1` 不優於無 IR 基線 `0.12` | **已執行(`128 / 130` = `98.46%` 召回率,`0` 個假陽性,`F1 = 0.9922`,而僅解析基線為 `0.1159`,見第 6.6 節)** |
| GE-H7 | 混沌物理模板上完整的 $\ln(\Delta/\delta_0)$ 斜率掃描 | `3` 個混沌模板(`GE-T1`..`GE-T3`)× `7` 個擾動 $\delta_0 \in [2^{-52}, 2^{-10}]$ × `40` 個隨機種子(`840` 條軌跡,`60 Hz`) | OLS 斜率 $\hat{\beta} = 1/\hat{\Lambda}$、隱含 $\hat{\Lambda}$、$R^2$、95% 自助法置信區間、雙側 $p$ | $t^*$ 對 $\ln(\Delta/\delta_0)$ 的斜率與零不可區分($p \ge 0.01$) | **已執行($\hat{\Lambda} \in \{1.95, 2.48, 5.07\}\ \text{s}^{-1}$,$R^2_{\text{mean}} = 0.9940\text{-}0.9995$,$p \le 10^{-77.6}$,見第 6.7 節)** |
| GE-H8 | 重放是完備的 | 三段 1 小時(`216,000` 個時間步,`60 Hz`)會話,僅依據緊湊輸入日誌 $D$ 在 `macOS`、`Linux` 與 `Windows 11` 上重放 + `4` 個洩漏對照 | `2,160` 個步長為 `100` 的檢查點 + 最終 `SHA-256` 摘要,壓縮後的 $|D|$ 與狀態流對比 | 僅憑 $D$ 在任一作業系統間出現雜湊不匹配,或洩漏對照未能產生分歧 | **已執行(`3` 個作業系統上 `0 / 6,480` 次檢查點不匹配;gzip 壓縮後 `44.6 KB` 的 $D$ 比狀態流小 `116×-292×`;`4/4` 個洩漏在 `t = 1` 處產生分歧,見第 6.8 節)** |
| GE-H9 | 基準對等性 | `form_to_gdscript.py` 在 `Godot 4.7.2 --headless` 中執行 `36` 個確定性任務(`15` 個 GameCraft-Bench 族 × `2` + `6` 個核心繫統,`18,000` 個時間步)及 140 個任務的歸檔審計 | 通過率與逐時間步 `SHA-256` 對等性,對比手寫原生 GDScript | 在相同輸入流上通過率更低,或狀態軌跡不匹配數 `> 0` | **已執行(`36 / 36` = `100.0%` 透過對等,`0 / 18,000` 次時間步雜湊不匹配,見第 6.9 節)** |

![跨越確定性邊界的雙面板實證摘要。左面板展示精確區 GE-H1（在 arm64 macOS、aarch64 Linux、AMD/Intel x86_64 Linux 以及 Intel x86_64 Windows 11 上，30 個單元共 25,500 個 SHA-256 檢查點，不匹配數為 0）以及 GE-H2 三作業系統 f64 發散刻度（Windows UCRT 與 Apple libm 相對 GNU glibc sin/cos 的 t_div = 10；Windows UCRT 與 Apple libm 的 t_div = 37；MSVC /fp:precise 與 Clang -ffp-contract=fast 的 t_div = 192；x86_64 VFMADD 與 arm64 FMADD 的 t_div = 406）。右面板展示容差區 GE-H3 在 8 個硬體 GPU×API 端點上的最小 PSNR 柱狀圖，涵蓋 DirectX 12、Metal 和 Vulkan，並將同一 GPU 上 DX12 與 Vulkan 編譯器漂移（RTX 2060 為 108.3 dB，Iris Xe 為 79.5 dB）與跨廠商光柵化差異（64.2 至 72.1 dB）區分開來，所有數值均遠高於 40 dB 的門限。](/figures/game-engines/cross-gpu-tolerance.svg)

*圖 3. `GE-H1`、`GE-H2` 和 `GE-H3` 的實證邊界。上游 `Q32.32` 模擬狀態 (`S`) 在六臺機器、三種作業系統（`macOS`、`Linux`、`Windows 11`）和三種 ISA 上實現了 `0 / 25,500` 次 `SHA-256` 檢查點不匹配，而未固定的 `f64` `sin/cos` 和 `FMA` 在 `10` 到 `406` tick 之間跨 OS/編譯器/ISA 邊界出現偏差。下游的 $\lambda(s_t)$，在完全相同的 Windows 11 GPU 上切換 `DirectX 12` 與 `Vulkan` 會透過著色器降低導致 `1` 個最低有效位翻轉（`79.5-108.3 dB` `PSNR`），同時所有 `28 / 28` 硬體 `GPU × API` 對的 `PSNR` 嚴格保持在 `64.16 dB` 以上，`SSIM` 為 `0.99983`（`measured_j = None`，`board_metered = false`）。*

![四面板實證總結，閉合 GE-H4 至 GE-H9。面板 A 顯示 GE-H4 在 17 個模組中的行為 SLOC（326 行 RCE SLOC 對比 679 行 Godot 4 GDScript、846 行 Bevy Rust ECS 和 1,371 行 Unity MonoBehaviour C#，在 680 條跟蹤中未出現不匹配）。面板 B 顯示 GE-H5 從 64 到 10,000 個角色的對數-對數步進時間，rce emit python 在 N=390 時跨過 20 ms，rce emit js 在 N=3,906 時跨過，編譯的 Wasm32、C++20 和 Rust 在 N=10,000 時保持在 0.058 至 0.125 ms/滴之間。面板 C 顯示 GE-H6 故障檢測（召回率 98.46%，F1=0.9922 對比 6.15%，F1=0.1159 僅解析）以及 GE-H7 線性 t* 與 ln(Delta/delta0) 軌跡在三個混沌模板上的表現（R²=0.994 至 1.000）。面板 D 總結 GE-H8 1 小時 216,000 滴的 3-OS 重放，使用 44.6 KB gzip 日誌（在 6,480 條中無不匹配）以及 GE-H9 Godot 4.7.2 無頭等價性（36 項任務全部通過，18,000 滴中無不匹配）。](/figures/game-engines/ge-h4-h9-closure.svg)

*圖 4. `GE-H4` 至 `GE-H9` 的完整實證閉合（`openIE-dev/rce` 提交 `1762fb4b`，`Godot 4.7.2 --headless`，`macOS arm64`、`Linux x86_64` 與 `Windows 11 x86_64`；`measured_j = None`，`board_metered = false`）。*

<div id="61-ge-h1-three-os-and-three-isa-100000-tick-determinism-q3232-integer-physics" class="anchor-alias" aria-hidden="true"></div>

### 6.1 `GE-H1`:三作業系統與三指令集架構的 10 萬 tick 確定性（`Q32.32` 整數物理）

*預註冊於 `PREREG_wave3_multi_isa_wgpu.json`（`SHA-256: 1721e5bdffaf...`）。遙測嚴格區分 `SATB` 等級 `L2` 與 `L3` 的 `reported_j`。`L2` 為 Linux 下的 `/sys/class/powercap/intel-rapl:0/energy_uj` 套接字/封裝（socket/package）及核心計數器；`L3` 為 macOS 下按程序（per-PID）呼叫 `proc_pid_rusage(child_pid, RUSAGE_INFO_V6).ri_energy_nj` 所得資料，以及 Windows 11 上基於 Win32 `GetProcessTimes` 與 `QueryProcessCycleTime` 的活動記賬（該系統上非特權 ring-3 的 `RAPL` `MSR` 訪問被阻止）。此時 `measured_j = None`，`board_metered = false`。互動式探索器與原始 JSON 見 [`/living/game-engines/`](/living/game-engines/)（[`results.json`](/living/game-engines/results.json)）。*

一個 16 體 + 4 拾取物的二維彈性碰撞與冷卻有限狀態機競技場形式（`Q32.32` 有符號 64 位定點座標，取值範圍 `[-64, +64]`，`128` 位中間乘積，整數向下取整平方根 `isqrt_u128`，延遲的結構性拾取物重生，`732` 位元組小端序規範狀態向量）在 **六臺機器、三種指令集架構（`arm64`/`AArch64`、`x86_64`、`wasm32`）、三種作業系統（`macOS 27.2.1`、`Ubuntu Linux 6.8 / 7.0`、`Microsoft Windows 11 Pro` 構建版本 `26300`）以及七種語言/編譯器投影（`30` 個目標 × 宿主單元）** 上執行了 `100,000` 個時鐘週期：

| 主機（`ISA` · `OS`） | 目標投影 | 壁鐘 ms / `100k`（均值 ± 標準差） | `ns / tick` | 遙測通道（`reported_j`） | `reported_j` / `100k`（J） | 已驗證 `SHA-256` 檢查點 |
|---|---|---:|---:|---|---:|:---:|
| **Apple M5 Max**（`arm64` · `macOS 27.2.1`） | `rust_native`（`rustc 1.100 -O`） | `22.333 ± 5.043` | `223.3` | 每PID `ri_energy_nj` 的 `L3` | **`0.1028 ± 0.0247`** | `100 / 100`（`stride 1,000`） |
| **Apple M5 Max**（`arm64` · `macOS 27.2.1`） | `cpp20_clang_o3`（`Apple Clang 21`） | `21.022 ± 1.657` | `210.2` | 每PID `ri_energy_nj` 的 `L3` | **`0.1090 ± 0.0134`** | `100 / 100`（`stride 1,000`） |
| **Apple M5 Max**（`arm64` · `macOS 27.2.1`） | `rust_wasm32_node`（`Node v26.13`） | `84.300 ± 11.334` | `843.0` | 每PID `ri_energy_nj` 的 `L3` | **`0.4480 ± 0.0881`** | `100 / 100`（`stride 1,000`） |
| **Apple M5 Max**（`arm64` · `macOS 27.2.1`） | `javascript_bigint_node`（`ES2024`） | `717.955 ± 36.304` | `7,179.6` | 每PID `ri_energy_nj` 的 `L3` | **`4.4021 ± 0.4048`** | `100 / 100`（`stride 1,000`） |
| **Apple M5 Max**（`arm64` · `macOS 27.2.1`） | `python_3_13`（`CPython 3.13.14`） | `2,945.816 ± 284.033` | `29,458.2` | 每PID `ri_energy_nj` 的 `L3` | **`13.5999 ± 1.9086`** | `100 / 100`（`stride 1,000`） |
| **Apple M3 Ultra**（`arm64` · `macOS 27.2.1`） | `rust_native` / `cpp20_clang_o3` | `32.711` / `33.727` | `327.1` / `337.3` | 每PID `ri_energy_nj` 的 `L3` | **`0.0729` / `0.0755`** | `2 × 1,000 / 1,000`（`stride 100`） |
| **AMD Ryzen AI Max+ 395**（`Zen 5` `x86_64` · `Linux 7.0`） | `rust_native` / `cpp20_clang_o3` / `cpp20_gcc_o3` | `21.793` / `23.061` / `26.677` | `217.9` - `266.8` | `L2` AMD RAPL 包（核心 `0.13`-`0.21 J`） | **`1.958` / `2.349` / `2.932`** | `3 × 1,000 / 1,000`（`stride 100`） |
| **AMD Ryzen AI Max+ 395**（`Zen 5` `x86_64` · `Linux 7.0`） | `rust_wasm32` / `js_bigint` / `python_3_14` | `145.29` / `1,347.80` / `2,546.42` | `1,452.9` - `25,464.2` | `L2` AMD RAPL 包（核心 `1.01`-`12.23 J`） | **`14.44` / `115.81` / `181.87`** | `3 × 1,000 / 1,000`（`stride 100`） |
| **Intel Core i9-13900H**（`Raptor Lake` `x86_64` · `Linux 7.0`） | `rust_native` / `cpp20_clang_o3` / `cpp20_gcc_o3` | `39.718` / `36.868` / `58.792` | `368.7` - `587.9` | `L2` Intel RAPL 包（核心 `1.64`-`2.68 J`） | **`2.062` / `1.888` / `3.026`** | `3 × 1,000 / 1,000`（`stride 100`） |
| **Intel Core i9-13900H**（`Raptor Lake` `x86_64` · `Linux 7.0`） | `rust_wasm32` / `js_bigint` / `python_3_14` | `158.35` / `1,390.46` / `3,375.07` | `1,583.5` - `33,750.7` | `L2` Intel RAPL 包（核心 `5.65`-`124.90 J`） | **`6.89` / `60.79` / `149.48`** | `3 × 1,000 / 1,000`（`stride 100`） |
| **NVIDIA Jetson Thor**（`Armv9-A` `aarch64` · `Linux 6.8`） | `rust_native` / `clang` / `gcc` / `wasm32` / `js` / `py3.12` | `39.28`（`GCC`）- `4,407.89`（`Py`） | `392.8` - `44,078.9` | 僅CPU（`reported_j = null`，GPU未觸及） | `null` | `6 × 1,000 / 1,000`（`stride 100`） |
| **Intel Core i7-1165G7**（`Tiger Lake` `x86_64` · `Windows 11 26300`） | `rust_native`（`x86_64-pc-windows-msvc`） / `cpp20_msvc_o2`（`cl.exe 19.44`） | `49.730 ± 1.727` / `343.363 ± 3.827` | `497.3` / `3,433.6` | Win32 `L3` 週期（`138.9M` / `958.9M`；CPU `RAPL` 被阻止） | `null` | `2 × 1,000 / 1,000`（`stride 100`） |
| **Intel Core i7-1165G7**（`Tiger Lake` `x86_64` · `Windows 11 26300`） | `rust_wasm32`（`Node v26.13`） / `js_bigint` / `python_3_10` | `198.01` / `1,776.96` / `8,899.23` | `1,980.1` - `88,992.3` | Win32 `L3` 週期（`553.8M` - `24,722.2M`；CPU `RAPL` 被阻止） | `null` | `3 × 1,000 / 1,000`（`stride 100`） |

- **判定**：**`PASS_ZERO_MISMATCHES`（`0 / 25,500` 已驗證 `SHA-256` 檢查點遍及 `30` 單元格；`0 / 300,000` 成對 stride-`100` 比較遍及 `25` 完整軌跡單元格，涵蓋 `macOS`、`Linux` 與 `Windows 11`）**。每個目標在每臺主機上均在 tick `100` 時產生 `2683c3f7cb8b...`，在 tick `1,000` 時產生 `21fa688e4ee8...`，在 tick `50,000` 時產生 `ea01ba793841...`，在 tick `100,000` 時產生 `82e404df6475d64d...`。
- **Windows `MSVC` `<__msvc_int128.hpp>` 與 `LLVM` `i128` 程式碼生成**：在裸機 Windows 11（`x86_64` `PE`）上，`MSVC`（`cl.exe 19.44.35207 /std:c++20 /O2 /fp:strict`）缺乏內建 `__int128` 標量型別，將 `<__msvc_int128.hpp>` 中的 `std::_Signed128` 與 `std::_Unsigned128` 算術降級為多字型檔例程（`343.36 ms`、`958.9M` CPU 週期每 `100k` tick，較 `rustc 1.100` LLVM 本地 `x86_64-pc-windows-msvc` 的 `49.73 ms` / `138.9M` 週期慢 `6.90×`，且較 `Node.js` `Wasm32` JIT 的 `198.01 ms` 慢 `1.73×`），但在全部 `1,000` 檢查點上仍保持 `100%` 位對位狀態一致性。
- **跨 `macOS`、`Linux` 與 `Windows 11` 的遙測範圍**：請注意為何 `L2` 與 `L3` 通道絕不可混用：Apple `L3` `ri_energy_nj` 將 CPU 核心能耗嚴格歸屬到基準子程序 PID（原生 Rust/C++ 為 `0.073`-`0.109 J`），Linux `/sys/class/powercap/intel-rapl:0`（`L2`）彙總整個插槽的封裝功耗（封裝 `1.89`-`2.06 J` 對比 `core` `0.13`-`1.83 J`），而 Windows `NT 10.0.26300` 在未載入環-0 核心驅動的情況下阻止非特權使用者模式的 Intel `RAPL` `MSR` 讀取，同時提供精確的每 PID `L3` 週期計數（`QueryProcessCycleTime`）。

<div id="62-ge-h2-three-os-and-cross-isa-25000-tick-floating-point-drift-ieee-754-f64" class="anchor-alias" aria-hidden="true"></div>

### 6.2 `GE-H2`：三作業系統及跨指令集的 25,000 tick 浮點漂移（`IEEE 754` `f64`）

為檢驗在禁用 `-ffast-math` 與 `/fp:fast` 的前提下，`IEEE 754` `binary64`（`f64`）模擬能否在 `Windows 11`、`macOS` 和 `Linux`（`x86_64` 與 `arm64`/`aarch64`）之間保持同步，我們將同一個 16 體混沌競技場推進 `25,000` 個 tick（按 `60 Hz` 計，合 `~6.94` 分鐘）。在每一個 tick 上，我們分別對規範化的 `IEEE 754` 位元位（`t_div_ieee_bits`）、量化至 `10^-3` 競技場單位的位置（`t_div_macro_1e3`）以及離散的遊戲玩法狀態（`t_div_gameplay`）計算雜湊。

| 主機 / 目標 A | 主機 / 目標 B | 擾動機制 | `t_div_ieee_bits` | `t_div_macro_1e3` | `t_div_gameplay` |
|---|---|---|---:|---:|---:|
| `Windows 11 x86_64` (`MSVC /fp:strict`, `Rust`, `V8`, `Py`) | `arm64 macOS` & `x86_64`/`aarch64 Linux` (`Clang`/`GCC`/`Rust`) | 3-OS & 3-ISA `f64` & `f32` 代數運算 + `sqrt`，`FMA` 關閉 (`/fp:strict`, `-ffp-contract=off`，無三角函式) | `None (>25,000)` | `None (>25,000)` | `None (>25,000)` |
| `x86_64 Linux glibc 2.43` (`f64_trig`) | `aarch64 Linux glibc 2.39` (`f64_trig`) | 跨 ISA Linux GNU `glibc` `std::sin/cos` (`-ffp-contract=off`，無 `-ffast-math`) | `None (>25,000)` | `None (>25,000)` | `None (>25,000)` |
| **`Windows 11 x86_64 UCRT` (`MSVC /fp:strict` & `Rust`)** | **`x86_64 Linux GNU glibc 2.43` (`Clang` & `Rust`, `-ffp-contract=off`)** | **跨 OS 同 ISA (`x86_64`) `std::sin/cos` (`ucrtbase.dll` vs `glibc`，無 fast-math)** | **`10`** (`0.17 s`) | **`7,899`** | **`10,392`** (`173.2 s`) |
| **Apple `arm64` macOS (`f64_trig`, `-ffp-contract=off`)** | **AMD/Intel `x86_64` & Thor `aarch64` Linux (`f64_trig`, `-ffp-contract=off`)** | **跨 OS 標準 `libm` `std::sin/cos` (`Apple libSystem` vs `GNU glibc`，無 `-ffast-math`)** | **`10`** (`0.17 s`) | **`5,900`** | **`9,798`** (`163.3 s`) |
| **`Windows 11 x86_64 UCRT` (`MSVC /fp:strict` & `Rust`)** | **Apple `arm64` macOS (`libSystem`, `-ffp-contract=off`)** | **跨 OS & 跨 ISA `std::sin/cos` (`Windows UCRT` vs `Apple libSystem`，無 fast-math)** | **`37`** (`0.62 s`) | **`5,900`** | **`9,798`** (`163.3 s`) |
| **`Windows 11 MSVC` (`/O2 /arch:AVX2 /fp:precise` 預設)** | **`x86_64 Linux Clang 21` (`-O3 -mavx2 -mfma -ffp-contract=fast` 預設)** | **跨編譯器 `x86_64` `FMA` 預設 (`MSVC /fp:precise` 無收縮 vs `Clang` `FMA`，僅代數運算)** | **`192`** (`3.20 s`) | **`5,927`** | **`8,869`** (`147.8 s`) |
| **`x86_64` Linux (`-O3 -mavx2 -mfma -ffp-contract=fast`)** | **Apple `arm64` & Thor `aarch64` (`-O3 -ffp-contract=fast`)** | **跨 ISA `FMA` 降低 (`x86_64 VFMADD/VFNMADD` vs `AArch64 FMADD/FMSUB`，僅代數運算，無 `-ffast-math`)** | **`406`** (`6.77 s`) | **`7,422`** | **`11,205`** (`186.8 s`) |
| **`Windows 11` & `Linux x86_64` `Node.js` (`V8 Math.sin/cos`)** | **`macOS arm64` & `Linux aarch64` `Node.js` (`V8 Math.sin/cos`)** | **跨 ISA Node.js V8 `Math.sin/cos` (`0` 漂移 Win11 vs Linux `x86_64`；與 `arm64`/`aarch64` 發散)** | **`66`** (`1.10 s`) | **`7,617`** | **`10,093`** (`168.2 s`) |
| **`cpp_f64_strict` (`/fp:strict`, `-ffp-contract=off`)** | **`MSVC /fp:fast`, `Rust mul_add`, 或 `Clang -ffast-math`** | **同主機 `FMA` 收縮 (`/fp:strict` vs `/fp:fast` 或顯式 `mul_add`)** | **`192`** (`3.20 s`) | **`5,927`-`6,576`** | **`8,869`-`10,093`** |
| **`cpp_f64_strict` / `trig`** | **`cpp_f32_strict` / `trig`** | **精度降級 (`binary64` `f64` vs `binary32` `f32`)** | **`1`** | **`8`-`9`** | **`1,370`-`2,240`** |

四項尖銳的 3-OS 與跨 ISA 發現如下：
1. **IEEE 754-2008 `+`, `-`, `*`, `/`, 與 `sqrt` 在禁用 `FMA`（`/fp:strict` 與 `-ffp-contract=off`）時在 `Windows 11`、`macOS` 與 `Linux` 上的 `x86_64` 與 `arm64`/`aarch64` 上實現位級可移植**（在 `MSVC`、`Clang`、`GCC`、`Rustc`、`V8` 與 `CPython` 上共計 `25,000` tick 中 `0` 次不匹配），因為所有五個操作均被規定向 `0.5` ULP 舍入。
2. **所有三大 OS 數學庫（`Windows UCRT`、`macOS libSystem` 與 `Linux GNU glibc`）在嚴格 `f64`（`no fast-math`）下形成兩兩分歧的三角形**：即使在同一 `x86_64` ISA 上，`Windows` 的 `ucrtbase.dll`（`10.0.26100.9711`）在 tick `10`（`t_div_gameplay = 10,392`）即與 `Linux glibc 2.43` 分歧，而 `Windows UCRT` 在 tick `37`（`t_div_gameplay = 9,798`）與 `Apple libSystem` 分歧，`Apple libSystem` 在 tick `10`（`t_div_gameplay = 9,798`）又與 `glibc` 分歧。於 `Windows 11` 中，`MSVC /fp:strict`、`Rust x86_64-pc-windows-msvc` 與 `CPython 3.10` 均連結 `ucrtbase.dll` 並在 `> 25,000` tick 上保持一致（`b1fbc91788a59cff`），但在 tick `149` 與 `Windows Node.js V8` 分歧。
3. **預設編譯器 `FMA` 策略在相同 `x86_64` ISA 上的 `MSVC` 與 `Clang`（`t = 192`）以及跨 `x86_64` 與 `AArch64`（`t = 406`）之間出現分歧**：`MSVC` 的預設 `/O2 /arch:AVX2 /fp:precise` 不會摺疊 `a + b * c`（`> 25,000` tick 與 `/fp:strict` 完全相同），因此在 tick `192`（`t_div_gameplay = 8,869`）與 `Clang 21` 的預設 `-O3 -mavx2 -mfma`（預設開啟 `-ffp-contract=fast`）產生分歧。即使兩者均啟用摺疊，LLVM 在 `x86_64`（`VFMADD`/`VFNMADD`）與 `AArch64`（`FMADD`/`FMSUB`）上對取負乘減的降級方式不同，也在 tick `406`（`t_div_gameplay = 11,205`）出現分歧。
4. **JavaScript V8 的 `Math.sin`/`Math.cos` 在 `x86_64` 上的 OS 無關（`Windows 11 Node v26.13` 與 `Linux x86_64 Node v22.22` 在 `> 25,000` tick 上保持一致），但在 ISA 上存在依賴（`x86_64` 與 `arm64`/`aarch64` 在 tick `66` 分歧）**。

<div id="63-ge-h3-three-os-three-api-headless-wgpu-directx-12--metal--vulkan-rendering-tolerance" class="anchor-alias" aria-hidden="true"></div>

### 6.3 `GE-H3`：三系統、三 API 無頭 `wgpu`（`DirectX 12` / `Metal` / `Vulkan`）渲染容差

為檢驗圖 1 右側在三大主流桌面圖形 API 上的情況，`ge_h3_wgpu_bench`（`wgpu v22.1.0`，`Backends::DX12 | Backends::VULKAN | Backends::METAL`）透過同一套兩遍式 WGSL 著色器，將四個標準 `Q32.32` 模擬快照（`ticks 0, 250, 1,000, 10,000`）渲染到 `512×512` 的 `RGBA8Unorm` 幀緩衝中（每幀 `262,144` 畫素，`1,048,576` 位元組）。測試覆蓋八個硬體 **`GPU × API` 端點**（`Apple M3 Ultra Metal`、`AMD Radeon 8060S Linux RADV Vulkan`、`Intel Iris Xe RPL-P Linux ANV Vulkan`、`NVIDIA RTX 4050 Linux Vulkan`、`NVIDIA RTX 2060 Win11 DirectX 12`、`NVIDIA RTX 2060 Win11 Vulkan`、`Intel Iris Xe TGL Win11 DirectX 12` 和 `Intel Iris Xe TGL Win11 Vulkan`），並納入 **`Microsoft Basic Render Driver`（`Win11 DirectX 12 WARP`）**、**`Mesa llvmpipe`（`Linux CPU Vulkan`）** 以及零浮點的 **`CPU Q16.16`** 整數參考光柵化器作為對照。

| 介面卡 A (`OS` · `API` · 驅動) | 介面卡 B (`OS` · `API` · 驅動) | 平均差異畫素 (`%`) | 最大 $|\Delta|$ (`0..255`) | 平均 MAE (`u8`) | 平均 RMSE (`u8`) | 最小 `PSNR` (`dB`) | 最小 `SSIM` | `GE-H3` 門限 |
|---|---|---:|---:|---:|---:|---:|---:|:---:|
| **NVIDIA RTX 2060 (`Win11 DirectX 12` · `591.74`)** | **NVIDIA RTX 4050 (`Linux Vulkan` · `595.99.02`)** | **`0.000%`** (`0` px) | **`0`** | `0.00000` | `0.00000` | **`∞` (`4/4` 精確)** | **`1.000000`** | **透過** |
| **NVIDIA RTX 2060 (`Win11 DirectX 12` · `HLSL`/`DXIL`)** | **NVIDIA RTX 2060 (`Win11 Vulkan` · `SPIR-V`)** *(同一 GPU)* | **`0.0002%`** (`0-1` px) | **`1`** | `0.000001` | `0.00049` | **`108.34`** | **`1.000000`** | **透過** |
| **Intel Iris Xe (`Win11 DirectX 12` · `31.0.101.3222`)** | **Intel Iris Xe (`Linux Vulkan` · Mesa `ANV` 26.0.8)** | `0.0003%` | `1` | `0.000001` | `0.00059` | **`105.33`** | **`1.000000`** | **透過** |
| **Intel Iris Xe (`Win11 DirectX 12` · `HLSL`/`DXIL`)** | **Intel Iris Xe (`Win11 Vulkan` · `SPIR-V`)** *(同一 GPU)* | **`0.283%`** (`729-758` px) | **`1`** | `0.00071` | `0.02665` | **`79.52`** | **`0.999996`** | **透過** |
| **Apple M3 Ultra (`macOS Metal` 4)** | **Intel Iris Xe (`Win11 DirectX 12` / `Linux ANV Vulkan`)** | `1.301%` | `2` | `0.00386` | `0.06215` | **`72.06`** | **`0.999986`** | **透過** |
| **Apple M3 Ultra (`macOS Metal` 4)** | **Intel Iris Xe (`Win11 Vulkan` · `31.0.101.3222`)** | `1.573%` | `2` | `0.00455` | `0.06743` | **`71.39`** | **`0.999982`** | **透過** |
| **AMD Radeon 8060S (`Linux Vulkan` · Mesa `RADV`)** | **Apple M3 Ultra (`macOS Metal` 4)** | `3.103%` | `1` | `0.00788` | `0.08876` | **`69.09`** | **`0.999956`** | **透過** |
| **AMD Radeon 8060S (`Linux Vulkan` · Mesa `RADV`)** | **Intel Iris Xe (`Win11 DirectX 12` / `Win11 Vulkan`)** | `3.774%` / `3.565%` | `2` | `0.01022` / `0.00968` | `0.10116` / `0.09844` | **`67.97`** / **`68.20`** | **`0.999951`** | **透過** |
| **AMD Radeon 8060S (`Linux Vulkan` · Mesa `RADV`)** | **NVIDIA RTX 2060 (`Win11 DX12` / `Vulkan`) & RTX 4050** | `6.554%` | `2` | `0.01735` | `0.13180` | **`65.64`** | **`0.999874`** | **透過** |
| **NVIDIA RTX 2060 (`Win11 DirectX 12`)** | **Intel Iris Xe (`Win11 DirectX 12`)** *(同一 Win11 主機)* | `8.279%` | `2` | `0.02149` | `0.14667` | **`64.79`** | **`0.999844`** | **透過** |
| **Apple M3 Ultra (`macOS Metal` 4)** | **NVIDIA RTX 2060 (`Win11 DX12` / `Vulkan`) & RTX 4050** | `9.337%` | `2` | `0.02467` | `0.15721` | **`64.16`** | **`0.999833`** | **透過** |
| **Apple M3 Ultra (`macOS Metal` 4)** | **`Microsoft WARP` (`Win11 DirectX 12` CPU)** | `0.003%` | `1` | `0.000008` | `0.00271` | **`98.79`** | **`1.000000`** | **透過** |
| **`Microsoft WARP` (`Win11 DirectX 12` CPU)** | **`Mesa llvmpipe` (`Linux LLVM 21.1.8` CPU `Vulkan`)** | `1.591%` | `2` | `0.00543` | `0.07359` | **`70.35`** | **`0.999983`** | **透過** |
| 硬體 GPU (`DX12`/`Metal`/`Vulkan` 上的 `8` 個端點) | **`CPU Q16.16` 零浮點整數參考 (`4` 臺主機)** | `20.400%` - `27.626%` | `2` | `0.05612` - `0.07864` | `0.23689` - `0.28068` | `59.13` - `60.58` | `0.999556` - `0.999693` | **透過** |

- **隔離著色器編譯器（`DX12` `HLSL`/`DXIL` 與 `Vulkan` `SPIR-V`）漂移與 GPU 矽片差異**：在**完全相同的物理 GPU 和完全相同的 Windows 11 機器**上對比 `DirectX 12` 與 `Vulkan`，可將編譯器翻譯（`Naga` `WGSL -> HLSL` 與 `WGSL -> SPIR-V`）與硬體 SFU/ROP 設計區分開來。在 `NVIDIA GeForce RTX 2060` 上，`Win11 DirectX 12` 與 `Win11 Vulkan` 在第 `0` 和 `250` 拍產生位完全相同的 `SHA-256` 幀緩衝，隨後在第 `1,000` 和 `10,000` 拍於單個掠射鏡面畫素上以 `1` LSB 發生偏離（均值差異 `0.0002%`，`PSNR` 為 `108.34 dB`），而 `RTX 2060 (Win11 DirectX 12)` 與 `RTX 4050 (Linux Vulkan)` 在 `4 / 4` 幀上實現位完全匹配（Turing 與 Ada Lovelace 架構以及 Windows `DX12` 與 Linux `Vulkan` 之間 `0` 個差異畫素）！在 `Intel Iris Xe Graphics`（`Tiger Lake`）上，`Win11 DirectX 12` 與 `Win11 Vulkan` 在全部 `4` 幀中存在 `0.283%` 畫素差異（`PSNR` 為 `79.52 dB`，$\Delta_{\max} = 1$），而 `Win11 DirectX 12` 與 `Linux Mesa ANV Vulkan` 的差異僅為 `0.0003%`（`PSNR` 為 `105.33 dB`，在第 `0` 和 `1,000` 拍實現位完全相同）。
- **在全部 `28 / 28` 硬體 `GPU × API` 配對（`112 / 112` 幀）中確認有界容差**：`27 / 28` 硬體端點配對的原始 `RGBA8` `SHA-256` 摘要存在差異，然而**任何硬體配對在 `DirectX 12`、`Metal` 和 `Vulkan` 下均無畫素差異超過 `2 / 255`**（$p(|\Delta| > 8) = 0.000000 \le 0.001$），`PSNR` 超過 `64.16 dB`（比 `> 40.0 dB` 門限高 `+24.16 dB`），且 `SSIM` 超過 `0.999833`（高於 `0.999` 門限），單幀耗時為 `0.29`-`6.04 ms`。
- **軟體光柵化器對比（`WARP` 與 `llvmpipe` 與 `CPU Q16.16`）**：即使是軟體 CPU GPU-API 模擬器也會跨 API 產生差異，`Microsoft Basic Render Driver`（`Win11 DirectX 12 WARP`）與 `Mesa llvmpipe`（`Linux Vulkan`）存在 `1.591%` 畫素差異（`PSNR` 為 `70.35 dB`，$\Delta_{\max} = 2$），而零浮點 `CPU Q16.16` 整數軟體光柵化器在**全部四個 OS/ISA 宿主機上均實現 `0` 個 `SHA-256` 幀緩衝失配**（`macOS arm64`、`Linux AMD x86_64`、`Linux Intel x86_64` 以及 `Windows 11 x86_64`：第 `0` 拍為 `9c693a38...`，第 `10,000` 拍為 `ce3b2cec...`）。

<div id="64-ge-h4-form-encoded-behavior-rules-across-17-modules-and-4-languages-haunted-jaunt-survival-shooter-tanks" class="anchor-alias" aria-hidden="true"></div>

### 6.4 `GE-H4`：跨 17 個模組和 4 種語言的表單編碼行為規則（`Haunted Jaunt`、`Survival Shooter`、`Tanks`）

*預註冊於 `PREREG_wave5_ge_h4_h9.json`（`SHA-256: 7d02115e37d3...`）。每個 `.rce` 模組均由 `openIE-dev/rce`（`commit 1762fb4bb65a`，規範草案 `0.9`）在入口處透過 `rce check` 和 `rce test` 進行檢查和測試。*

為了檢驗通用 `.rce` 表單在 GameRule（第 2.1 節）所研究的恰好三個參考遊戲上是否實現至少 `50%` 的行為程式碼縮減，並在多個引擎正規化間進行投射，所有 **17** 個演員和導演行為，**Haunted Jaunt**（`PlayerStealth`、`GhostPatrol`、`GargoyleSpotter`、`ObserverLineOfSight`、`ExitTrigger`）、**Survival Shooter**（`PlayerAvatar`、`GunRaycaster`、`ZombunnyChaser`、`ZomBearBruiser`、`HellephantBoss`、`WaveSpawner`、`ScoreHUD`）以及 **Tanks**（`TankChassis`、`ShellBallisticsQ32`、`ExplosionFalloff`、`TankHealthShield`、`RoundDirector`）被編寫為 `.rce` 表單，並與行為相同的慣用實現配對，分別使用 **Unity `MonoBehaviour` C#**（透過 Microsoft Visual C# `csc.exe 4.0.30319` 在 Windows 11 上編譯和執行）、**Godot 4 `Node` GDScript**（透過 `Godot 4.7.2 --headless` 在 Linux 上執行）以及 **Bevy 式 Rust `ECS`**（`Component` + `Event` + `Query` 系統，使用 `rustc 1.100` 編譯）。在每個模組的 `10` 條確定性 20 事件軌跡（`170` 條軌跡 × `4` 套工具鏈 = `680` 次執行）中，跨語言狀態摘要不匹配為 **`0 / 680`**：

| 遊戲套件（`modules`） | `.rce` 表單行為 `SLOC`（含 `intent`） | Unity `MonoBehaviour` C# `SLOC` | Bevy Rust `ECS` `SLOC` | Godot 4 `Node` GDScript `SLOC` | 相對 Unity C# 的削減（`with intent`） | 相對 Rust `ECS` / GDScript 的削減 | 膠水程式碼行數（`.rce` / C# / `ECS` / `.gd`） |
|---|---:|---:|---:|---:|---:|---:|---:|
| **Haunted Jaunt（`5`）** | **`90`**（`105`） | `391` | `238` | `190` | **`−76.98%`**（`−73.15%`） | `−62.18%` / `−52.63%` | `17` / `230` / `112` / `54` |
| **Survival Shooter（`7`）** | **`148`**（`169`） | `590` | `367` | `288` | **`−74.92%`**（`−71.36%`） | `−59.67%` / `−48.61%` | `27` / `351` / `168` / `81` |
| **Tanks（`5`）** | **`88`**（`103`） | `390` | `241` | `201` | **`−77.44%`**（`−73.59%`） | `−63.49%` / `−56.22%` | `17` / `233` / `111` / `57` |
| **總計（`17` 個模組）** | **`326`**（`377`） | **`1,371`** | **`846`** | **`679`** | **`−76.22%`**（`−72.50%`） | **`−61.47%` / `−51.99%`** | **`61` / `814` / `391` / `192`** |

- **透過 `>= 50%` 閾值，並分析 GameRule 達到 `81.3%` 的原因**：純 `.rce` 行為規則相較於慣用的 Unity `MonoBehaviour` C# 將 `SLOC` 減少了 **`76.22%`**。即使計入 `.rce` 中嵌入的 `51` 行 `intent` 以及 `34` 條經門控檢查的 `example` 斷言（三個基線指令碼均不包含這些內容），減幅仍為 `72.50%`。詞法記號減少了 **`66.15%`**（`2,348` 對 `6,937`），生命週期、佇列與序列化膠水程式碼減少了 **`92.51%`**（`61` 對 `814` 行）。與 GameRule 的 `81.3%`（`572 -> 107` 行）相比，約 `5` 個百分點的差距反映了表達能力的通用性差異：GameRule 在 C# 中硬編碼了 14 個 Unity CRUD 動詞，而 `.rce` 則直接在語言中表達任意算術、位掩碼以及 `Q32.32` 彈道計算。以一個 `.rce` Form 取代三個獨立的引擎程式碼庫（合計 `2,896` 行 `SLOC`），可將可維護的行為 `SLOC` 減少 **`88.74%`**。

<div id="65-ge-h5-multi-actor-q3232-runtime-scaling-and-rapl-energy-across-5-projection-tiers-n--64-to-10000" class="anchor-alias" aria-hidden="true"></div>

### 6.5 `GE-H5`：多行動者 `Q32.32` 執行時擴充套件性與 `RAPL` 能耗（5 個投影層級，`N = 64` 至 `10,000`）

為檢驗 Form 投影是否能突破 GameRule 的約 308 行動者（20 ms）規則解釋上限，使用 `Q32.32` 二維競技場 Form（`ge_h5_actor_arena.rce`，經 `rce check` 驗證），該 Form 結合 16×16 均勻空間網格（256 個單元格，範圍 `[-64, +64]^2`）與巡邏、追逐、擁擠規避及脈衝冷卻轉移，在空載 `Intel Core i9-13900H`（`Linux 7.0`，`SATB` `L2` `intel-rapl:0` 套接字與核心 `energy_uj`，`measured_j = None`，`board_metered = false`）上，對 $N \in \{64, 128, 256, 300, 350, 500, 1{,}000, 2{,}500, 5{,}000, 10{,}000\}$ 進行了 **500** 個時步的步進，跨越五個 Form 投影層級：

| 投影層級 | `p50 ms/tick`（`N = 300`） | `p50 ms/tick`（`N = 350`） | `p50 ms/tick`（`N = 1,000`） | `p50` / `p99 ms/tick`（`N = 10,000`） | `L2` `RAPL` pkg `mJ/tick`（`N = 10,000`） | 行動者上限 $N_{20\text{ms}}$ | `500`-tick `SHA-256` 奇偶性 |
|---|---:|---:|---:|---:|---:|---:|:---:|
| **`rce emit python`（`CPython 3.14`）** | `13.662` | `18.115` | `55.525` | `564.575` / `648.061` | `13,090.57`（`core 10,826.87`） | **`390`** *（實測）* | `10 / 10` |
| **`rce emit js`（`Node.js v22.22.1`）** | `1.479` | `1.846` | `4.769` | `57.050` / `66.313` | `1,559.77`（`core 1,183.86`） | **`3,906`** *（實測，`11.2×`）* | `10 / 10` |
| **Form `Rust -> Wasm32`（`Node V8`）** | `0.0040` | `0.0044` | `0.0089` | **`0.0724`** / `0.0810` | **`2.211`**（`core 1.908`） | **`> 10,000`**（`~2.76M` 線性） | `10 / 10` |
| **Form `C++20`（`clang++ -O3`）** | `0.0033` | `0.0036` | `0.0073` | **`0.0583`** / `0.0654` | **`1.694`**（`core 1.454`） | **`> 10,000`**（`~3.43M` 線性） | `10 / 10` |
| **Form `Rust`（`rustc -C opt-level=3`）** | `0.0035` | `0.0041` | `0.0129` | **`0.1248`** / `0.1274` | **`3.673`**（`core 3.156`） | **`> 10,000`**（`~1.60M` 線性） | `10 / 10` |

- **解釋並超越 300 行動者上限**：參考 `rce emit python`（`rt.py`，其對每個表示式進行整數裝箱並檢查範圍與燃料不變數）每個行動者的開銷為 `45.5`-`56.5 µs`，在 **$N_{20\text{ms}} = 390$** 時跨越 `20.0 ms`，重現了 GameRule 測得的精確直譯器機制（`65 µs`/行動者，$N_{\max} \approx 308$）。切換至 V8 的 `BigInt` JIT（`rce emit js`）將 $N_{20\text{ms}}$ 提升 `10.0×` 至 **`3,906`** 個行動者，而無裝箱的編譯投影（`Wasm32`、`C++20 -O3`、`Rust -O3`）在 **`0.058`-`0.125 ms`** 內步進 **`10,000`** 個行動者（`5.8`-`12.5 ns`/行動者，在 `10,000` 個行動者時使用少於 `20 ms` 預算的 `0.63%`，並將套接字 `RAPL` `reported_j`/tick 相對 `rce emit python` 降低 **`3,564×` 至 `7,728×`**），同時出現 **`0 / 50`** 個 `SHA-256` 狀態不匹配。

<div id="66-ge-h6-static-4-edge-interface-checking-across-26-defect-patterns-260-modules-zero-runtime-ticks" class="anchor-alias" aria-hidden="true"></div>

### 6.6 `GE-H6`: 靜態 4 邊介面檢查，跨越 26 種缺陷模式（`260` 模組，零執行時刻）

對第 5.4 節四邊檢查器與第 2.3 節法師病理（“編譯不等於正確”）的測試，所有 **26** 種遊戲介面缺陷模式（`P01` 節點路徑拼寫錯誤、`P02` 缺失訊號處理程式、`P03` 訊號載荷元數不匹配、`P04` 載荷型別不匹配、`P05` 方向物理層/掩碼反轉、`P06` 未處理的 `kind` 變體、`P07` 空場景資源控制代碼、`P08` 實體標籤拼寫錯誤、`P09` 動畫回撥缺失事件、`P10` 毫秒與秒增量時間不匹配、`P11` 渲染通道對模擬狀態 $S$ 的變異、`P12` 儲存模式缺失欄位、`P13` 網路資料包欄位重排序、`P14` 未對映的主機輸入動作、`P15` `u64` 冷卻時間下溢、`P16` 死亡實體動作分派、`P17` 單例啟動順序讀取競爭、`P18` 懸空資產識別符號、`P19` 局部與世界座標混淆、`P20` 重入碰撞遍歷刪除、`P21` 缺失 WGSL 統一繫結、`P22` WGSL `vec3`/`vec4` `16` 位元組 UBO 對齊不匹配、`P23` 未宣告的音訊匯流排、`P24` 陳舊 HUD 狀態繫結、`P25` 庫存槽溢位，以及 `P26` 傳送門過渡持久狀態丟失）被例項化為 **`260` 個具體模組束**（每個模式 `5` 個故障注入 + `5` 個有效對照 = `130` 個故障 + `130` 個有效）：

| 驗證門（`0` 引擎執行時滴答） | `TP`（/ 130） | `FP`（/ 130） | `FN`（/ 130） | `TN`（/ 130） | 故障檢測召回率（%） | 精確率（%） | 故障 `F1` | 准入池有效份額 |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| **靜態形式（`rce check` + `rce test`）+ 4 邊清單驗證器** | **`128`** | **`0`** | **`2`** | **`130`** | **`98.46%`**（`≥ 90%` 門） | **`100.00%`** | **`0.9922`** | **`0.9848`**（`130 / 132`） |
| **無型別動態指令碼解析基線（`godot --headless --check-only`）** | `8` | `0` | `122` | `130` | `6.15%` | `100.00%` | **`0.1159`** | `0.5159`（`130 / 252`） |

- **為什麼僅解析的動態檢查落在 `F1 = 0.1159`（`≈ 0.12`）**：執行 `Godot 4.7.2 --headless --check-only` 僅捕獲了 `8` 個在直接 GDScript 呼叫上元數（`P03`）或靜態 `int`/`String` 註解（`P04`）衝突的模組，靜默透過了所有 `122` 個基於字串鍵的 `get_node("...")`、`emit_signal("...")`、物理掩碼、UBO 偏移、儲存/網路字典以及不變數缺陷。
- **靜態形式檢查的精確邊界（`2 / 130` 個可檢查 `FN`）**：真實的 `rce check` 和 `rce test`（`W-STEP-2`、`W-TY-1`、`W-NAME-1`、`W-INT-1`，檢查 `u64` 減法）加上四邊清單驗證器捕獲了 `128 / 130` 個故障且 `0` 個假陽性。倖存的 `2` 個故障（`P10_fault_5` 和 `P19_fault_5`）是故意未包裝的 `i64` 標量，缺少 `LocalX`/`WorldX` 新型別結構體或非零 `example` 斷言，證明維度和座標幀錯誤需要不同的新型別包裝器或定量的 `intent` 示例才能被靜態捕獲。

<div id="67-ge-h7-full-lnδδ0-lyapunov-slope-sweep-across-3-chaotic-physics-templates-840-trajectories" class="anchor-alias" aria-hidden="true"></div>

### 6.7 `GE-H7`：完整的 $\ln(\Delta / \delta_0)$ Lyapunov 斜率掃描，覆蓋 3 個混沌物理模板（`840` 條軌跡）

為直接檢驗第3節的對數時域 $t^* = (1/\Lambda)\ln(\Delta/\delta_0)$ 在不同連續物理拓撲中的適用性，我們使用三個 `60 Hz`、`IEEE 754` `binary64`（`-fp-contract=off`）模板進行步進計算：**`GE-T1`**（帶五個凸形 Sinai 擋板的 `16-Body Chaotic Bumper Arena`，即16體混沌擋板競技場）、**`GE-T2`**（在重力與彈性地面回彈作用下的 `12-Peg Galton/Pinball Elastic Lattice`，即12釘 Galton/彈球彈性點陣）以及 **`GE-T3`**（帶三次硬化彈簧與中央橋墩的 `8-Node Coupled Spring-Pendulum Bridge`，即8節點耦合彈簧擺橋）。每個模板從 `40` 個確定性種子出發，施加 `7` 種單座標擾動 $\delta_0 \in \{2^{-52}, 2^{-44}, 2^{-36}, 2^{-28}, 2^{-23}, 2^{-16}, 2^{-10}\}$，共得到 `840` 對參考軌跡與擾動軌跡。宏觀發散閾值取 $\Delta = 1.0$ 個競技場單位，初始值滿足亞單位條件 `|x_0| < 1`，因此 `+2^-52` 在首次接觸之前不會被舍入掉。

| 模板（每個模板 `280` 條軌跡，`0` 條右刪失） | $\delta_0 = 2^{-10}$ 時的平均 $t^*$（`s`） | $\delta_0 = 2^{-23}$ 時的平均 $t^*$（`f32` ULP，`s`） | $\delta_0 = 2^{-52}$ 時的平均 $t^*$（`f64` ULP，`s`） | OLS 斜率 $\hat{\beta} = 1/\hat{\Lambda}$（`s/nat`，`95%` 自助法置信區間） | 隱含 $\hat{\Lambda}$（$\text{s}^{-1}$，`95%` 自助法置信區間） | $R^2_{\text{traj}}$ / $R^2_{\text{mean}}$ | 雙側 $t_{278}$（$p$ 值） |
|---|---:|---:|---:|---:|---:|---:|---:|
| **`GE-T1`：16體擋板競技場** | `2.80 ± 0.92` | `6.52 ± 1.38` | `14.49 ± 2.43` | **`0.4025`**（`[0.3823, 0.4246]`） | **`2.4846`**（`[2.3554, 2.6157]`） | `0.8569` / **`0.99953`** | `40.81`（**$10^{-118.7}$**） |
| **`GE-T2`：12釘 Galton 點陣** | `1.85 ± 0.61` | `3.88 ± 0.98` | `7.57 ± 1.64` | **`0.1974`**（`[0.1804, 0.2145]`） | **`5.0671`**（`[4.6611, 5.5436]`） | `0.7176` / **`0.99629`** | `26.58`（**$10^{-77.6}$**） |
| **`GE-T3`：8節點耦合橋** | `2.94 ± 1.14` | `7.99 ± 2.02` | `17.36 ± 3.16` | **`0.5121`**（`[0.4802, 0.5440]`） | **`1.9528`**（`[1.8382, 2.0823]`） | `0.8169` / **`0.99395`** | `35.21`（**$10^{-103.7}$**） |

- **實驗確認近似浮點一致性為何失效**：在 $\delta_0$ 跨越 `12.6` 個數量級的範圍內（從 $2^{-10}$ 降至 $2^{-52}$，縮小 $4.2 \times 10^{12}$ 倍），單元格均值發散時間嚴格隨 $\ln(\Delta/\delta_0)$ 線性增長（$R^2_{\text{mean}} \in [0.9940, 0.9995]$，$p \le 10^{-77.6}$）。將單精度（`2^-23`）升級為雙精度（`2^-52`，擾動縮小 $5.37 \times 10^8$ 倍）後，可見的宏觀發散僅被推遲：`GE-T2` 中為 **`3.69 s`**，`GE-T1` 中為 **`7.97 s`**，`GE-T3` 中為 **`9.37 s`**。

<div id="68-ge-h8-complete-1-hour-216000-tick-replay-from-compact-input-stream-d-alone-across-3-oss" class="anchor-alias" aria-hidden="true"></div>

### 6.8 `GE-H8`：僅從緊湊輸入流 $D$ 出發在 3 個作業系統上完成 1 小時（`216,000`-tick）的重放

為驗證長時間多子系統遊戲會話能否僅從輸入流 $D$ 出發完整重放而無需隱藏引擎狀態，三個 **1 小時（`216,000`-tick，`60 Hz`）** `Q32.32` 會話（`HauntedJaunt_1h`、`SurvivalShooter_1h`、`TanksQ32_1h`）使用完全相同的 `432,024`-byte 二進位輸入日誌（`24`-byte 頭部 + 每 tick `2` 位元組）在 **`macOS 27.2.1 arm64`**（`Apple M5 Max`）、**`Linux 7.0 x86_64`**（`Intel Core i9-13900H`）和 **`Windows 11 Pro 26300 x86_64`**（`Intel Core i7-1165G7`）上進行了重放：

| 1 小時會話（`216,000` ticks @ `60 Hz`） | 原始 / gzip $|D|$ | 原始 / gzip 完整狀態流 | Gzip 大小比率（`Snap / D`） | 重放牆鍾時間 `ms`（`macOS` / `Win11`） | `3`-OS 步長 `100` 檢查點 | 最終 1 小時 `SHA-256`（tick 216,000，所有 `3` 個 OS） |
|---|---:|---:|---:|---:|:---:|---|
| **`HauntedJaunt_1h`**（`169`-B 狀態） | `432.0 KB` / **`44.60 KB`** | `36.50 MB` / `5.19 MB` | **`116.28×`**（`84.5×` 原始） | `4.19` / `7.30 ms` | **`2,160 / 2,160`** | `b4120d81a8fb5b6916ef443b2e3ebc59...` |
| **`SurvivalShooter_1h`**（`365`-B 狀態） | `432.0 KB` / **`44.60 KB`** | `78.84 MB` / `7.00 MB` | **`156.97×`**（`182.5×` 原始） | `8.32` / `11.02 ms` | **`2,160 / 2,160`** | `6cce1282304dfdc5b623ad5be42357de...` |
| **`TanksQ32_1h`**（`222`-B 狀態） | `432.0 KB` / **`44.58 KB`** | `47.95 MB` / `13.03 MB` | **`292.27×`**（`111.0×` 原始） | `3.90` / `4.94 ms` | **`2,160 / 2,160`** | `ca627edaf8cb56532a33ee83997a8487...` |

- **零跨作業系統漂移與正向環境洩漏證偽器**：純形式重放實現了 **`0 / 6,480`** 個檢查點 `SHA-256` 不匹配，跨越 `macOS arm64`、`Linux x86_64` 和 `Windows 11 x86_64`，從 `44.6 KB` 壓縮日誌中以 `3.9`-`11.0 ms` 重新模擬了 1 小時 `60 Hz` 遊戲過程。相反，在 `HauntedJaunt_1h` 上啟用四個環境主機洩漏控制中的任意一個（`GE-L1` 牆鍾納秒、`GE-L2` 棧地址熵、`GE-L3` 隨機化 `HashMap` 迭代順序或 `GE-L4` 主機 `f64::sin`），均導致從 $D$ 的重放在 **`t_div = 1`** 處中斷，其中 `GE-L4`（`f64::sin`）在 `macOS`（`0d1722cf...`）、`Linux`（`50f9ff25...`）和 `Windows 11`（`54d0f774...`）上產生了三個互不相同的 1 小時摘要。

<div id="69-ge-h9-form-to-godot-472-headless-gdscript-emitter-and-36-task-parity-suite" class="anchor-alias" aria-hidden="true"></div>

### 6.9 `GE-H9`：Form 到 Godot 4.7.2 無頭 GDScript 發射器與 36 任務等價測試套件

- **對外部 `GameCraft-Bench` 140 任務存檔的客觀審計**：直接檢查 [`FreedomIntelligence/gamecraft-bench`](https://github.com/FreedomIntelligence/gamecraft-bench) 可確認，所有 `140` 個任務目錄遍佈 `15` 種 2D 遊戲族（包括 `instruction.md`、`tests/rubric.json` 與 oracle `solution/files/`），均可在 GitHub 公共下載。然而，每個任務本質上是開放式自然語言遊戲提示，而非正式的狀態轉換規格；其官方驗證器（`gamecraft_bench.verifier`）在 `Xvfb`、`xdotool` 與 `ffmpeg`（`x11grab`）下回放代理生成的 `demo_outputs/*.json` 軌跡，再透過外部多模態 VLM 判官（`GAMECRAFT_BENCH_JUDGE`，在 140 任務代理執行中消耗 `148.5M`-`2.24B` LLM 令牌）對捕獲的影片幀進行評分。對端到端 LLM + VLM 影片評分標準的評估會把自然語言合成與 VLM 判官的方差混入編譯器正確性之中。

- **確定性 36 任務 Form 到 Godot 4.7.2（`godot --headless`）等價基準**：為直接在 Godot 4 的真實執行時測試 Form 到引擎的發射，`form_to_gdscript.py` 將已批准的 `.rce` Form（透過 `rce emit form` JSON AST，來自 `openIE-dev/rce` 提交 `1762fb4bb65a`）編譯為獨立的靜態型別 **Godot 4 GDScript**（`extends SceneTree`），使用 64 位 `int` 強制轉換、`Q32.32` 肢體拆分輔助函式以及事務性的 `fail`/`kept` 狀態回滾。針對 **36 項確定性遊戲任務**，在 `GameCraft-Bench` 的 `15` 個家族（`Platformer`、`Strategy`、`Tycoon`、`Open-world`、`Roguelike`、`Visual novel`、`Puzzle`、`Shooter`、`Simulation`、`Card game`、`Horror`（含 `horror-signal-lost` 的無線電電池干擾機制）、`Rhythm`、`Idle`、`Racing`、`Sports`）中各選取 `2` 任務，再加上 `6` 項參考與多人系統（`Haunted Jaunt`、`Survival Shooter`、`Tanks Q32.32`、`Inventory/Crafting`、`Quest DAG`、`4-Player Lockstep Arena`），Form 發射的 GDScript 與獨立編寫的慣用原生 GDScript 實現均在 `Godot Engine v4.7.2.stable.official.ed1daf0bf --headless` 下執行，每任務 `500` 條確定性輸入事件（每臂 `18,000` tick = `36,000` Godot VM tick）：

  - **Form 接收（`rce check` + `rce test`）**：**`36 / 36`（`100.0%`）**。
  - **Godot 4.7.2 `--headless` 執行通過率**：Form 發射 **`36 / 36`（`100.0%`）** 對比原生 GDScript **`36 / 36`（`100.0%`）**。
  - **每 tick 與滾動 `SHA-256` 狀態追蹤等價性**：**`36 / 36` 任務（每 tick `0 / 18,000` `SHA-256` 不匹配）**。

<a id="playable-joule-native-q3232-chrono-budget-arena-livinggame-engines"></a>

<div id="610-playable-joule-native-q3232-chrono-budget-arena-livinggame-engines" class="anchor-alias" aria-hidden="true"></div>

### 6.10 基於焦耳原生 `Q32.32` 的可玩 Chrono-Budget 競技場（`/living/game-engines/`）

將本研究的精確 `Q32.32` 重放契約與[時間作為索引](/papers/time-as-an-index/)（第 9.2 節）的能量原生時序機制相結合，[`/living/game-engines/`](/living/game-engines/) 的儀器 4 提供了一款可在 JavaScript `BigInt` 中執行的、可玩的 `60 Hz` 確定性軌道導航與拾取防禦小遊戲（模擬內部 0 次浮點運算）：

- **實時 `SHA-256` 狀態磁帶與確定性重放**：每個時鐘週期更新滾動 `SHA-256` 狀態摘要，並將緊湊的 1 位元組玩家輸入事件記錄到 $D$ 中；點選 `Replay & Verify SHA-256` 將從 `(seed, D)` 重新執行整場比賽，並驗證按位雜湊相等性（`replayed_sha256 === live_sha256`）。
- **焦耳預算時序前瞻與回溯（`est_j` 設計模型）**：查詢未來軌跡（`Hellman Branch Preview`，在 `K` 個時鐘週期前模擬 `3` 個候選轉向分支）或回溯至持久因果檢查點時，會從顯式微焦耳（`µJ`）電池中扣除費用（每個推測時鐘週期的 `step_cost_uj` 加上丟棄非選中未來或回溯時間線時的朗道分支擦除成本），支援透過鍵盤、滑鼠/觸控以及 `WebXR` / `Gamepad` 控制器（包括 Meta Quest Browser）進行遊玩。

<div id="7-infeasibility-flags" class="anchor-alias" aria-hidden="true"></div>

## 7. 不可行性標記

1. **跨 GPU 與跨 API 的逐位一致硬體渲染：不可行。** 在 `GE-H3` 中，`27 / 28` 個硬體 `GPU × API` 組合的原始 `SHA-256` 發生分歧，其中包括 `2 / 2` 個同一 GPU 上的 `DirectX 12` 與 `Vulkan` 組合。而當 GPU 輸出從不回饋至 $S$ 時，有界感知容差（`PSNR >= 64.16 dB`、`SSIM >= 0.99983`、$\Delta_{\max} \le 2$）在 `DirectX 12`、`Metal` 與 `Vulkan` 之間成立。

2. **使用標準浮點設定實現跨平臺精確物理：在 `Windows`、`macOS` 與 `Linux` 之間不可行。** 即使*不*使用 `-ffast-math` 或 `/fp:fast`，標準的 `std::sin`/`std::cos` 形式仍會在 `Windows UCRT`、`Apple libSystem` 與 `GNU glibc` 之間形成三方分歧（`t_div = 10` 至 `37`）。預設的 `MSVC /fp:precise` 與 `Clang -ffp-contract=fast` 在 `x86_64` 上於 `t_div = 192` 處分歧。跨指令集的 `FMA`（`x86_64` 與 `arm64`）在 `t_div = 406` 處分歧（`GE-H2`）。`840` 條混沌軌跡證實了 $t^* \propto \ln(\Delta/\delta_0)$，並給出 $\hat{\Lambda} = 1.95$-$5.07\ \text{s}^{-1}$（`GE-H7`）。

3. **模擬內部的 GPU 計算：作為精確計算不可行，僅在使用確定性歸約時可行。** 在所引硬體上，其實測開銷約為 0.2% 至 7.8%。除非在所有目標上對每條指令加以防護（使用 SPIR-V NoContraction），否則仍會受到編譯器收縮（contraction）的影響。

4. **多引擎確定性行為生成：從受檢 Form 降級時可行（`GE-H4`、`GE-H8`、`GE-H9`），從無型別、以字串為鍵的指令碼生成時不可行（`GE-H6`）。** 在 `17` 個遊戲行為中（涵蓋 `.rce`、Windows 11 C#、Godot 4 GDScript 與 Rust `ECS`），共 `0 / 680` 次不一致；在 `36` 個無頭 `Godot 4.7.2` 任務中，共 `0 / 18,000` 次 tick 不一致。Form 投影保持了逐位一致的行為對等性。相比之下，僅解析的動態檢查漏檢了 `93.85%`（`122 / 130`）的注入跨層與語義故障（`F1 = 0.1159`）。

5. **大規模角色數量下的解釋型規則：在封裝式直譯器中受限（`rce emit python` 中 `N_20ms = 390`），可透過 JIT 或編譯投影解決（`GE-H5`）。** 未封裝的 `Wasm32`、`C++20 -O3` 與 `Rust -O3` 投影在 `10,000` 個 `Q32.32` 角色上，每 tick 耗時 `0.058`-`0.125 ms`。其 Linux `RAPL` `reported_j`/tick 比 `rce emit python` 低 `3,564×`-`7,728×`，且 `SHA-256` 無漂移。

6. **專有第三方遊戲引擎的內部排程器作為無防護的精確宿主：未經驗證。** 第 6 節已驗證裸機 Windows 11 `PE`（`rustc`、`MSVC` 與 `csc.exe`）、`DirectX 12`（`wgpu`）以及無頭 `Godot 4.7.2` `SceneTree` 執行。然而，GameRule 所引 Unity 手冊宣告，除非由單一確定性排程迴圈驅動，否則不保證 `MonoBehaviour` 指令碼的執行順序。Unity 與 Unreal 的模板目錄均無法讀取（其頁面為客戶端渲染），且未讀取任何 Unreal 執行順序的來源。

<div id="8-sources-and-limits" class="anchor-alias" aria-hidden="true"></div>

## 8. 來源與侷限

上文引用的每一項來源都已在所引段落處通讀，以下情況除外：GameCraft-Bench 論文（僅讀取了摘要、程式碼倉庫 README、任務目錄結構以及 `tests/test.sh` 驗證指令碼）；RCE 的 about 頁面（閱讀了該摘要頁面，並結合 `openIE-dev/rce` 提交 `1762fb4bb65a` 的規範與檢查器原始碼）；以及 Capcom 的新聞報道（僅閱讀了一篇文章）。用於說明遙測層級（`SATB`）和以焦耳為預算的時間性遊戲機制的配套本室研究，為 [Time as an Index](/papers/time-as-an-index/) 與 [Satiation Tiered Benchmark Harness](/papers/satb-harness/)（`[same house]`）。以下來源已查閱但未作為證據引用：[Ludii 門戶](https://ludii.games/)（將遊戲描述為由 ludeme 構成的結構化集合）、Game Grammar 愛好者程式碼倉庫，以及 [PlayCanvas](https://github.com/playcanvas/engine)、[Babylon.js](https://github.com/BabylonJS/Babylon.js) 和 [three.js](https://github.com/mrdoob/three.js) 的 README 檔案；這些檔案描述的是渲染庫，而非遊戲描述格式。

未閱讀、付費牆阻擋或其他方式不可獲取的文獻有：T. Schaul, “A Video Game Description Language for Model-based or Interactive Learning,” IEEE CIG 2013, doi:10.1109/CIG.2013.6633610；J. Gregory, *Game Engine Architecture*, doi:10.1201/9781315267845。M. Ebner 等, “Towards a Video Game Description Language,” doi:10.4230/DFU.Vol6.12191.85，雖為開放獲取但本研究未閱讀。

在所有九個經驗套件（`GE-H1` 至 `GE-H9`）中，`measured_j = None` 且 `board_metered = false` 在全部六臺主機上（嚴格分離 macOS `L3` 每程序 `ri_energy_nj`、Linux `L2` 套接字/核心 `RAPL` `reported_j` 以及 Windows 11 `L3` `GetProcessTimes`/`QueryProcessCycleTime` 活動計數器，並將 Chrono-Budget Arena 的 `est_j` 機制保持為嚴格解析）。兩個故意的靜態限制仍被記錄：在 `GE-H6` 中，未帶標籤的裸 `i64` 標量（無單位或座標空間新型別結構體）導致了 `2 / 130` 個假陰性；而在 `GE-H9` 中，未執行官方 `GameCraft-Bench` VLM 判斷的視覺評分（超過 `140` 個自然語言提示），因為它評估的是開放式 LLM 資產/專案合成及外部 VLM 量規評分，而非確定性的 Form 到引擎的行為編譯。
