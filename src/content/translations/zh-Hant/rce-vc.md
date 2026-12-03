---
title: "RCE-VC：版本控制定律"
deck: "RCE-VC（版本控制參考實現，與 Reality Code Engine 語言無關）將每次變更接納至單一規範倉庫狀態，或以記錄的理由拒絕它，將 Rust 和 Python 檔案拆分為無名稱的頂層條目，並讀寫普通 Git 歷史。里程碑 M0、M1 和 M2 已於公開提交 aba99fce 實現（49 個離線測試）。在 Apple M5 Max 上以 100000 單位執行時，接納耗時 69.7 至 73.6 微秒，並消耗 317 至 365 微焦耳的每程序核心 rusage 能量（`reported_j`；`measured_j` 未設定）。"
lang: "zh-Hant"
source: "rce-vc"
complete: true
---

<div id="rce-vc-law-of-version-control" class="anchor-alias" aria-hidden="true"></div>

*修訂版 af57f48，2026年11月22日。參考實現：[openIE-dev/rce-vc](https://github.com/openIE-dev/rce-vc)，位於 [`aba99fcec4414a32bff30ab075668350d3fb80bf`](https://github.com/openIE-dev/rce-vc/tree/aba99fcec4414a32bff30ab075668350d3fb80bf)（2026年11月13日），在初始 `8bf9c9af` 樹的基礎上更新，內容包括 `rcevc-keys` 頂層 Rust/Python 條目拆分、`rcevc-core::assure` 邊界（`49` 項離線測試），以及 Apple M5 Max 於2026年11月22日記錄的 `reported_j` 准入測量。*

<div id="abstract" class="anchor-alias" aria-hidden="true"></div>

## 摘要

RCE-VC 是一種版本控制設計，也是 Rust 中的一個小型參考實現。許多作者、人員或程式向同一共享狀態提交更改。具名檢查接受結果，或者更改被拒絕並記錄理由。作者可以繼續使用 Git。該參考實現並非 Reality Code Engine 語言。它採用相同的框架：一個 Form、一次整體步驟、雜湊鏈日誌、無名鍵以及一個以模型為最後一步的齒輪層級。

**簡明說明**

1. 任意數量的人員和程式可以同時寫入。當具名檢查接受結果時，更改進入共享歷史。若檢查未接受，則更改被排除，並記錄原因。誰提交的更改並不決定其是否被接受。

2. 不涉及相同物件的更改無需相互等待。當它們重疊時，預先記錄的代價對透過的結果進行排序，並且一次被接受的結果（包括已解決的衝突）會被複用。只有在較廉價的步驟失敗後才會呼叫模型，其答案仍需通過檢查。

3. 該參考實現讀寫普通 Git 歷史，並將 Rust 和 Python 檔案拆分為無名的頂層項（`rcevc-keys`），因此作者無需離開 Git。在 Apple M5 Max 上的 `aba99fce` 提交中，對一個包含 100,000 單元的倉庫進行更改接受耗時 `69.7-73.6 µs`，能耗為 `317-365 µJ`，在作業系統每程序核心 `ri_energy_nj`（`reported_j`）中。收據 `est_uj` 欄位保持為宣告的整數表（在相同工作負載下平均 `424,153 µJ`），且未連線外部硬體軌道或牆壁監視器（`measured_j = None`，`board_metered = false`）。

<div id="terms-and-labels" class="anchor-alias" aria-hidden="true"></div>

## 術語和標籤

<ul id="terms">
<li>SHA：SHA-256，參考實現用於金鑰、內容摘要和日誌的雜湊函式</li>
<li>BLAKE3：一種密碼學雜湊函式，被設定為內部金鑰的設計目標；參考實現目前尚未使用它</li>
<li>HAMT：雜湊陣列對映字典樹（hash array mapped trie），用於儲存倉庫狀態的持久化對映</li>
<li>UTF：UTF-8，Git 檔案對映所接受的文字編碼</li>
<li>MSRV：最低支援的 Rust 版本（`rcevc-core` 與 `rcevc-proj-git` 為 `1.85`，`rcevc-keys` 為 `1.90`）</li>
<li>CI：持續整合（在 `rustc 1.100.0` 上執行 `cargo test --locked --offline --all-targets`）</li>
<li>CAS：比較並交換（compare-and-swap）引用更新（`CasRef` 與 `GitDir::compare_and_swap_ref`）</li>
<li>FIPS：美國聯邦資訊處理標準（Federal Information Processing Standards）；SHA-256 檢驗使用 FIPS 180-4 測試向量</li>
<li>RFC：徵求意見稿（Request for Comments）；inflate 程式碼遵循 RFC 1950 與 RFC 1951</li>
<li>SATB、CPU、GPU、PID、SMC、SoC：Satiation Benchmark 遙測規範、中央處理器、圖形處理器、程序識別符號、系統管理控制器與片上系統</li>
<li>VC1、VC2、VC3、VC4、VC5：參考實現所檢驗的五個命題，其檢驗測試見下文</li>
<li>CONGRA：專案筆記中提到的一個語料庫，用於未來的重放；本頁不展開其全稱</li>
<li>README：參考實現倉庫中隨附的概述檔案</li>
</ul>

在整片（L2）和每程序（L3）遙測中，此頁上有三個標籤分別獨立：

- **測量（壁鐘時間和計數）** 表示來自發布版的壁鐘時間、指令計數或路徑計數（`aba99fce` 在 Apple M5 Max 上，README 基準在 `8bf9c9af` 列印時）。
- **已報告 (`reported_j`：L2 和 L3 計數器)** 表示在 Apple M5 Max（`macOS 27.2.1`）上讀取的作業系統或晶片內計數器：整片 `IOReport` 透過 `macmon`（L2，共享主機標籤 `A2`，在 `<= 5.0%` 的前後空閒漂移下由 Falsifier 6 門控）以及每個 PID 的核心 `proc_pid_rusage(RUSAGE_INFO_V6).ri_energy_nj`（L3，標籤 `D`）。未連線外部硬體電源軌或牆上電源探頭（`measured_j = None`，`board_metered = false`）。
- **宣告（`est_uj` / `est_j`）** 表示在 `rcevc-core` 中複製到收據上的預設整數成本表。它是原始碼中編寫的分析表，絕不是計數器或壁鐘計量讀取。

<div id="1-what-the-reference-is-and-what-it-is-not" class="anchor-alias" aria-hidden="true"></div>

## 1. 參考是什麼，以及它不是什麼

該專案的目標是一種歷史，許多人類和代理可以同時寫入，而無需要求寫入者停止使用 Git。專案說明中的框架是：分支、差異化和合併到一條主線是一種舊介面，相容性是維持該介面的原因，而確定性規則應在任何可能的地方決定規則，最後使用模型。

現實程式碼引擎（RCE）是一種在其自身論文中研究的程式語言，該論文位於本站點。RCE-VC 並非構建於該語言之上。它不解析 RCE 程式，不發出它們，也不呼叫 RCE 檢查器。它所共享的是框架：倉庫的表單、稱為 δ 的完全確定性步驟、其摺疊即為狀態的雜湊鏈式日誌、無名稱鍵，以及一個齒輪階梯，其中模型最後執行且不受信任。

在提交 `aba99fce`（`13 November 2026`）時，公共工作區為版本 0.1.0 幷包含**三個** crate：

1. `rcevc-core` 是確定性核心：無時鐘、無隨機性、無 I/O、無依賴，且 `#![forbid(unsafe_code)]`（MSRV `1.85`）。它現在還包括 `rcevc-core::assure`，這是一個保證邊界，確保已檢查的操作僅從該倉庫日誌中已有的結果鑄造，並且僅應用於其所檢查的頭部和門，而 `CasRef` 重試一個操作識別符號，因此另一個寫入者的相同目標永遠不會被誤認為是成功。
2. `rcevc-keys` 使用供應商提供的 `tree-sitter 0.27.2`、`tree-sitter-rust 0.24.2` 和 `tree-sitter-python 0.25.0`（MSRV `1.90`，從 `vendor/` 離線構建，使用 C 編譯器且零網路獲取）將 Rust（`.rs`）和 Python（`.py`）原始檔拆分為頂級項。每個項的識別符號是規範化標記體的核心無名稱鍵，對項重新命名、空白和註釋不變，而確切的原始位元組保留在 `parts` 中，以便 `project` 無損地將它們連線回來；非 `.rs`/`.py` 路徑或解析錯誤樹幹淨地回退到原始位元組上的一個葉。
3. `rcevc-proj-git` 是 Git 投影（`#![forbid(unsafe_code)]`，MSRV `1.85`），攜帶其自己的 SHA-1、zlib 和 Git 物件程式碼以及 `GitDir::compare_and_swap_ref`，以便核心保持無依賴。

CI 執行 `cargo test --locked --offline --all-targets` 和 `cargo clippy --locked --offline --all-targets -- -D warnings` 於 `rustc 1.100.0`，執行**49 個離線測試**（`29` 個在 `rcevc-core` 中、`8` 個在 `rcevc-keys` 中，以及 `12` 個在 `rcevc-proj-git` 中，針對 `git 2.43` 驗證）。編號超過 VC5 的命題未在本頁陳述。

<div id="2-law-of-version-control" class="anchor-alias" aria-hidden="true"></div>

## 2. 版本控制定律

參考實現給出如下表述。該段同時位於程式碼倉庫 README 與 crate 文件的開頭，此處僅引用一次。

> 版本控制即將變更准入一個規範的、無名稱的倉庫狀態。每一項變更僅當具名檢查器依據宣告的契約接受其變更後狀態時才被准入，否則以記錄在案的理由被拒絕；依賴閉包不滿足條件的變更無需協調即可准入；在可准入的整合方案之間，由明確給出的成本對候選方案排序；每一個已接受的結果，包括每一個已解決的衝突，都會被複用。

本頁其餘部分說明參考實現在提交 `aba99fce` 中實現了什麼、在其上測得了什麼，以及尚未實現什麼。上述表述是參考實現所力求達到的標準，並非對現有版本控制工具行為的描述。

<div id="3-quantities" class="anchor-alias" aria-hidden="true"></div>

## 3. 數量

一個**單元**由一段文字體和一組依賴槽位組成。若依賴列表為空，則該單元為葉節點，其文字體為字面文字，因此 shell 指令碼中的美元符號仍保持為美元符號。若依賴列表非空，則美元符號後接索引會選擇對應的依賴，兩個美元符號則表示字面美元符號。

單元的**鍵**是一種與名稱無關的標識。重新命名改變的是名稱繫結到哪個槽位，但不改變鍵。參考實現定義如下：

$$
\mathrm{key}(u) = H(\texttt{rcevc/unit/v1},\; \mathrm{body}(u),\; \mathrm{key}(d_0), \ldots, \mathrm{key}(d_{m-1}))
$$

其中 $H$ 為經過帶版本號且具域分離的編碼器實現的 SHA-256，$d_i$ 為依賴單元。由字典樹雜湊的**內容摘要**則是另一個值：$H(\mathrm{body}, \text{dependency names})$。

**草稿**是未經驗證的對映，用於創世以及任何從外部讀取的內容。對草稿進行封印會檢查它併產生一個**狀態**。狀態是良構的：依賴均可解析，文字體中的每個索引都已繫結，且依賴圖中不存在環。狀態持有三個持久對映。單元對映是 Merkle HAMT。鍵對映與反向依賴索引是持久的，但不屬於 Merkle 根的一部分。複製狀態與讀取其根的代價均為 $O(1)$。當兩個狀態的根相等時，二者相等。差異計算只遍歷雜湊不同的子樹，因此其代價取決於差異大小，而非倉庫規模。鍵已改變但自身單元未改變的依賴者被有意排除在差異之外。下文定義的閉包會攜帶這些依賴者。若將其納入差異，共享的依賴者會被誤判為衝突。

**編輯**會改變若干槽位，並在最後對所觸及槽位的反向依賴閉包進行一次驗證。編輯過程中的中間狀態可能是非良構的，這是有意為之，例如先刪除再放入。

**變更**帶有一個不透明的寫入者標籤、一個基準狀態、一個層級、一組操作以及一條說明。操作包括 put、delete 和 rename。層級包括僅名稱、勘誤、含義變更與介面變更。僅名稱層級由核心檢查：鍵的多重集必須保持不變。變更識別符號覆蓋所有欄位。說明是宣告的意圖，例如提交標題。准入時不讀取說明，且它不依賴寫入者標籤。

對於變更 $c$ 相對於狀態 $s$，

$$
\mathrm{writes}(c, s) = \mathrm{diff}(s,\; \mathrm{apply}(s, c)).
$$

讀取集即 put 所依賴的單元以及 rename 的來源。變更 $c$ 在狀態及後狀態中的閉包，由寫入集、變更前的依賴者、變更後的依賴者以及讀取集共同構成。當兩個變更各自的寫入集都與對方的閉包不相交時，二者在 $s$ 上可交換：

$$
\mathrm{commutes}(a, b, s) \iff \mathrm{writes}(a) \cap \mathrm{closure}(b) = \emptyset \;\land\; \mathrm{writes}(b) \cap \mathrm{closure}(a) = \emptyset.
$$

參考測試表明，可交換的變更以任一順序應用時，都得到相同的根。

步驟 **δ** 是 submit。它對使用者輸入是全函式的：返回帶回執的接受結果，或帶原因的拒絕結果，且無論哪種結果，都會追加一條雜湊鏈式日誌條目。頭部（head）是該日誌的摺疊結果。重放（replay）會驗證雜湊鏈，並重新整合每個條目。對於衝突，重放使用記錄下來的解決結果，而不呼叫提議者（proposer）。重放還會檢查每個前狀態根、每個後狀態根以及每個拒絕原因。

<div id="4-the-repository-form" class="anchor-alias" aria-hidden="true"></div>

## 4. 倉庫形式

README 將實現的形式劃分為九個部分，並附加 `rcevc-keys` 項分割器和 `rcevc-core::assure` 邊界。

| 部分 | 位置 | 功能 |
|---|---|---|
| R，無名鍵 | `model.rs`, `rcevc-keys` | 如上所述的鍵；`rcevc-keys` 將 `.rs` 和 `.py` 檔案拆分為頂層項，並保持無損位元組對映。重新命名不會改變鍵。 |
| S，持久狀態 | `hamt.rs`, `model.rs` | Merkle HAMT。克隆和根操作為 $O(1)$，差分成本為差異的大小，採用規範的 trie 形狀。鍵以及逆向依賴索引在編輯時更新，而不是在整個倉庫上更新。 |
| Δ，型別化更改 | `change.rs` | 在宣告的基準上進行放置、刪除和重新命名，伴隨宣告的層級。僅名稱的檢查由核心完成。 |
| X，交換性 | `change.rs` | 寫入即實際差分。閉包在前後新增依賴項，並進行讀取。互不相交的閉包可以交換。 |
| K 與 G，檢查器與門 | `gate.rs` | 每個檢查器宣告一個屬性類、一個連結假設、一個受信任的基準、一個權威、一個範圍以及一個摘要。 |
| δ，梯子 | `repo.rs`, `assure.rs` | 查詢、交換、結構合併、重新驗證、提議者，以及 CAS 引用保證(`CasRef`)。門在每條路徑上執行。 |
| D，日誌 | `repo.rs` | 雜湊鏈式條目。頭部是摺疊。回放在沒有提議者的情況下重建它。 |
| U，複用 | `repo.rs` | 解決方案儲存在無名衝突簽名下，且僅在門接受後才儲存。 |
| C，成本 | `repo.rs` | 宣告的每層表(`est_uj`)。收據攜帶該總和。 |

檢查器的權威可以是 pinned、replay、proved、derived 或 inferred 之一。其範圍分為三類。**單元**：對 delta 中的單元重新檢查。**閉包**：判決取決於單元及其傳遞依賴，因此門還會重新檢查依賴項。**全域性**：檢查整個狀態。如果之前的頭部透過且宣告的範圍為真，則範圍內的重新檢查等同於完整檢查。測試 `delta_gate_agrees_with_full_gate` 在 600 次試驗中記錄了這種一致性，拒絕次數超過 100 次。對範圍撒謊的檢查器會破壞 VC2。範圍被信任。此版本中沒有透過隱藏其餘狀態來強制執行範圍。

門的摘要覆蓋每個檢查器的宣告，該摘要用於生成創世雜湊。Trie 形狀是規範的：字首要麼為空，要麼是單個葉子，要麼是包含兩個或更多鍵的分支。根不依賴於到達的順序歷史。所有雜湊的內容都會透過編碼器，並附帶形式為 `rcevc/<thing>/vN` 的帶版本的域標籤。更改標籤覆蓋的內容意味著需要升級版本。

<div id="5-the-transition" class="anchor-alias" aria-hidden="true"></div>

## 5. 變遷

`submit` 總是採取以下路徑之一。齒輪名稱即收據上所寫的名稱。

1. **G0，查詢。** 針對同一頭部的同一變更識別符號，若已被拒絕，則返回儲存的拒絕結果。該重試的宣告成本僅為 G0 行。測試 `g0_identical_retry_costs_one_lookup` 記錄了這一點。
2. **Base。** 基礎快照必須存在，否則原因為未知基礎。將操作應用於該基礎必須成功，否則原因為應用錯誤或格式錯誤的單元。僅含名稱的宣告若未使鍵的多重集保持不變，則被拒絕。
3. **G1，交換。** 設移動集為從基礎到當前頭部的差分。若變更的閉包在基礎和頭部均未命中該集合，則直接將變更應用於頭部，無需合併。
4. **G2，結構合併。** 否則，引用按槽逐一在頭部移動內容與變更自身修改內容的並集上進行合併。一側未變：取另一側。兩側相等：任取其一。任何其他槽均為衝突。
5. **Conflict。** 簽名形式為 $H(\mathrm{key}_{base}, \mathrm{key}_{head}, \mathrm{key}_{theirs})$，其中不使用槽的名稱。G0 複用返回針對該簽名的儲存解析。若無儲存解析，則 G4 詢問提出者。若無提出者，或提出者未返回任何內容，則變更被拒絕並附帶衝突槽。在重放期間使用記錄的解析，且不呼叫提出者。
6. **G3，重新驗證。** 合併後的賦值在頭部上構建，並進行格式良好性檢查。若該檢查失敗，則變更被拒絕並視為格式錯誤。
7. **Gate，在每條路徑上，包括 G1。** 將候選變更及與當前頭部的差分交給門控。檢查器失敗將拒絕該變更並指明檢查器名稱。
8. **Accept。** 提出者的解析僅在此刻被複制到複用儲存中。新的頭部被快照。收據記錄所使用的齒輪、門控證據、解析結果以及 `est_uj`。

拒絕也會被記錄。頭部不發生移動。

<div id="6-propositions-the-tests-hold" class="anchor-alias" aria-hidden="true"></div>

## 6. 測試所保證的命題

在 `aba99fce` 提交處,`cargo test --offline` 執行 49 項測試(`29` 項核心測試、`8` 項金鑰測試、`12` 項 git 測試),與下列命題一一對應:

| 主張 | 倉庫中命名的測試 |
|---|---|
| VC1,全域性與無懸空狀態:每次提交都被接受或附理由拒絕,並被記錄 | `vc1_every_submission_is_accepted_or_refused_and_logged` |
| VC2,歸納式綠色:每個頭部都結構良好且透過門禁(400 次隨機提交、過期基線、被汙染的變更) | `vc2_every_head_is_well_formed_and_passes_the_gate` |
| VC3,交換性蘊含與順序無關的結果:可交換時,兩種順序得到相同結果(3,000 次隨機試驗,超過 500 對可交換的組合)以及不相交寫入者在兩種順序下均在 G1 完成整合 | `vc3_commutation_implies_order_independence` 與 `vc3_disjoint_writers_integrate_at_g1_in_either_order` |
| VC4,文字無衝突時仍能捕獲語義衝突(同名改動與新呼叫方之間的元數變更) | `vc4_identical_edits_merge_and_semantic_conflicts_are_caught_at_g3` |
| VC5,已解決的衝突可透過與名稱無關的簽名被複用 | `vc5_resolved_conflicts_are_reused_by_name_free_signature` |
| 模型結果只是候選,從不被直接信任 | `model_output_is_a_candidate_never_trusted` |
| 狀態是日誌的摺疊結果 | `replay_reproduces_head_without_any_proposer` |
| 重新命名不改變任何鍵,且僅改名的情形會被校驗 | `renames_change_no_keys_and_name_only_is_verified` |
| G0 冪等重試只需一次查詢 | `g0_identical_retry_costs_one_lookup` |
| 作用域門禁與完整門禁結果一致(600 次試驗,拒絕次數超過 100) | `delta_gate_agrees_with_full_gate` |
| 快照不受後續編輯影響;增量計算與從零計算結果一致 | `snapshots_share_structure_and_diff_is_exact`,以及 `hamt.rs` 中的 HAMT 測試 |
| SHA-256 與公佈的測試向量一致 | `hash.rs` 中的 FIPS 180-4 測試向量 |

VC5 的測試先經由提議者接受一個衝突,隨後在另一個槽位名下提交同一衝突。第二次接受走的是 G0 查詢檔位,不經過 G4,也不再次呼叫提議者,其 `est_uj` 不足提議者路徑回執值的百分之一。該比值僅是對所宣告回執成本的比較。

另有一項測試向提議者輸入被汙染的結果。門禁拒絕了該結果,頭部保持不變,被拒絕的解決方案也未被儲存以供複用。

<div id="7-measured-wall-time" class="anchor-alias" aria-hidden="true"></div>

## 7. 實測牆上時間

工作負載，如 Swarm 示例所實現的那樣：每個輪次中的每位寫作者都基於該輪次的起始 HEAD 提交，因此輪次後期的提交會變得陳舊。每五個寫作者中就有一位編輯熱點模組（`below(5) == 0`）。每五十次提交中就有一次攜帶禁用令牌（`below(50) == 0`），這對應 README 中所述的 2% 中毒率。示例中的提議者是一個確定性的佔位實現，它將兩個實體合併。它不是一個學習模型。示例在每個模組中儲存 10 單位。示例使用的固定種子為 `0x5eed`。

<div id="71-path-shares-at-400-units" class="anchor-alias" aria-hidden="true"></div>

### 7.1 400單元的路徑份額

README的路徑表是預設叢集：64個寫入者，20輪，40個模組，400個單元，1,280次提交。份額為所有提交的佔比。

| 路徑 | 份額 |
|---|---:|
| 在 G1 接受（交換，無合併） | 57.0% |
| 在 G2 接受，然後 G3（結構合併，重新驗證） | 27.3% |
| 在 G2 接受，然後 G4，然後 G3（衝突，提議者，重新驗證） | 13.8% |
| 被門拒絕 | 1.9% |

四個份額總和為 100%。每次拒絕都是汙染變更，包括 6 個繼承了汙染的提議者輸出。1,280 次提交中有 1,259 次基於過時基準，且這些過時提交中有 98.1% 在無寫入者變基的情況下被接納。該示例進行了 182 次提議者呼叫。從創世重放且無提議者時，復現了相同的頭。

![在參考構建上測量的准入路徑和牆上時間](/figures/rce-vc/swarm-and-timing.svg)

*圖 1. 400 單元、20 輪叢集的測量路徑份額，以及在基準參考構建上 5 輪計時執行的每次提交測量牆上時間。釋出版，單核。所述的接收成本未顯示在本圖中。*

<div id="72-integration-cost-against-repository-size" class="anchor-alias" aria-hidden="true"></div>

### 7.2 整合成本與倉庫規模的關係

README 中的計時錶與此前工作負載形態相同：64 名寫入者、5 輪、同一隨機種子、release 構建、單核執行。表中單元格為每次提交的實測牆鍾時間。M0 是早期版本，採用克隆對映（cloned maps）的狀態表示；M1 是持久化 Merkle 狀態。

| 單元數 | 模組數 | M0，克隆對映 | M1，持久化狀態（README 宿主機） | README 中列印的比值 |
|---:|---:|---:|---:|---:|
| 400 | 40 | 2,103 µs | 98 µs | 21 倍 |
| 4,000 | 400 | 27,536 µs | 105 µs | 262 倍 |
| 40,000 | 4,000 | 未執行 | 136 µs | |
| 100,000 | 10,000 | 未執行 | 188 µs | |

最後一行 100,000 單元的示例對應命令 `swarm -- 64 5 10000`，即 64 名寫入者、5 輪、10,000 個模組。M0 的耗時隨倉庫規模增長，而 M1 基本保持平穩。M1 中剩餘的上升來自字典樹深度，以及每輪內發生變更的數量。這一結果得益於以下機制：快照共享結構，diff 與門控會跳過相同的子樹，編輯只需對被修改的單元及其依賴者重新鍵化，門控僅需複核增量宣告範圍內的內容。

<div id="73-measured-wall-time-and-on-chip-reported_j-at-100000-units-commit-aba99fce" class="anchor-alias" aria-hidden="true"></div>

### 7.3 測量的牆時長和晶片上 `reported_j` 於 100,000 單位 (提交 `aba99fce`)

在 2026 年 11 月 22 日，`openIE-dev/rce-vc` 在提交 `aba99fce`（`rustc 1.100.0`，釋出構建）在 Apple M5 Max（`macOS 27.2.1` `arm64`）上執行並進行儀器化，使用雙通道 SATB `reported_j` 機制：透過 `macmon` 的全晶片 `IOReport`（L2，標籤 `A2`，Falsifier 6 `<= 5.0%` 空閒漂移門）與每個 PID 核心 `proc_pid_rusage(RUSAGE_INFO_V6).ri_energy_nj`（L3，標籤 `D`）配對，在 `100,000` 單位（`10,000` 模組 × `10` 單位）：

| `100,000` 單位工作負載（`aba99fce`，Apple M5 Max） | 錄入 / 試驗 | 試驗 | 中位牆時長 / 錄入 | 中位 L3 `reported_j` / 錄入 | 指令數 / 錄入 | 宣告的 `CostTable` `est_uj` / 錄入 |
|---|---:|---:|---:|---:|---:|---:|
| **README swarm（`64` 寫入者 × `5` 輪次）** | `320` (`315` acc, `5` ref) | `5` | **`69.69 µs`** (`63.5-84.1 µs`) | **`365.35 µJ`** (`346.4-395.7 µJ`) | `1,147,137` | `438,530.4 µJ` |
| **Sustained window（`64` 寫入者 × `500` 輪次）** | `32,000` (`31,357` acc, `643` ref) | `3` | **`73.56 µs`** (`69.3-75.7 µs`) | **`317.21 µJ`** (`278.9-369.0 µJ`) | `1,153,976` | `424,152.7 µJ` |

- **創世及路徑細分**：構建 `100,000` 單位 Merkle HAMT 初始狀態的中位耗時為 **`1.244 s`**（共 `5` 次試驗）。在 `32,000` 提交的持續執行（`2.35 s` 視窗）中，`26,103` 提交（`81.6%`）在 `G1Commute` 被錄入，`2,594`（`8.1%`）在 `G2Structural > G3Revalidate` 被錄入，`2,660`（`8.3%`）透過 `G4Proposer` 錄入並有 `2,660` 條衝突簽名被提升以供複用，`643`（`2.0%`）有害提交被拒絕（`30,857` / `31,490` 的陳舊提交 = `98.0%` 在無寫入者重基準的情況下被錄入）。
- **L2 與 L3 一致性及 Falsifier 6**：在兩個透過 Falsifier 6（空閒漂移 `2.67%` 和 `1.22%`）的持續試驗中，全晶片 L2 `IOReport` 的淨邊際能量分別為 `9.22 J` 和 `4.66 J`（每次錄入 `288.2 µJ` 和 `145.6 µJ`），而每個 PID L3 `ri_energy_nj` 為 `11.81 J` 和 `8.92 J`（每次錄入 `369.0 µJ` 和 `278.9 µJ`），中間的試驗（空閒漂移 `7.28% > 5.0%` 由於併發主機作業）其 L2 淨扣減被 Falsifier 6 自動失效。注意佔位符 `CostTable`（每次錄入 `424-439 mJ`）高估了僅 CPU 錄入約三個數量級，因為其 `5,000,000 µJ`（`5 J`）的 `Proposer` 條目預設了神經網路提議者，而非示例中的確定性佔位符（`measured_j = None`，`board_metered = false`）。

<div id="8-stated-cost-on-receipts" class="anchor-alias" aria-hidden="true"></div>

## 8. 收據上的標價

`CostTable` 在 `aba99fce` 中的預設表格（單位為微焦耳）仍作為倉庫收據中每行的標價：

| 行 | 何者新增 | 標價 µJ |
|---|---|---:|
| G0 | 在每次嘗試開始時收取。對每個重用的衝突簽名再次收取。記憶化的拒絕僅為此行。 | 1 |
| G1 | 當嘗試到達交換測試時收取 | 10 |
| G2 | 當嘗試執行結構合併時收取 | 100 |
| Checker | 對每個檢查器收取一次，在到達門的每條路徑上，包括 G1 | 1,000 |
| Proposer | 對每次提議器呼叫收取一次 | 5,000,000 |

G3 寫在路徑上，沒有自己的行。收據的 `est_uj` 是嘗試新增的各行之和。將此表替換為硬體軌道的 `measured_j` 是里程碑 M6，仍為開放狀態；第 7.3 節提供了第一個作業系統 `reported_j` 校準（使用確定性替身提議器時，每個 `100,000` 單位準入為 `317-365 µJ`）。

<div id="9-the-git-projection" class="anchor-alias" aria-hidden="true"></div>

## 9. Git 投影

該投影對應里程碑 M2，位於 `rcevc-proj-git` 中。葉子單元即檔案位元組本身。帶有依賴關係的單元則被寫成一個帶有簡短頭部的檔案；參考實現將其視為 UTF-8 檔案上的一個雙射。

```
#rcevc-unit v1
#dep <slot>
#body
<body>
```

每個依賴項都寫一行 `#dep`。

**輸出.** `export` 為每個被接受的條目在 `main` 上寫入一次提交。作者即寫入者標籤。主題為變更資訊；若資訊為空，則為一行命名變更識別符號及其齒輪的內容。每個被接受的提交都攜帶如下 trailer：`RCE-VC-Change`、`RCE-VC-Pre`、`RCE-VC-Post`、`RCE-VC-Path`、`RCE-VC-Evidence`、`RCE-VC-Resolved`、`RCE-VC-Est-uJ` 與 `RCE-VC-Entry`。`RCE-VC-Est-uJ` 為宣告的微焦耳總和，而非測量值。引用 `refs/rcevc/log` 對每條日誌條目（包括拒絕）都有一次提交，且拒絕的提交還攜帶 `RCE-VC-Reason`。在相同日誌和相同時間基準下，`export` 產生相同的提交識別符號。

**輸入.** `ingest` 從一個 tip 向上遍歷父提交，直至找到其 `RCE-VC-Post` trailer 為快照的提交。該快照即為基底。tip 樹相對於該基底形成一次變更，包括新增和刪除。若內容多集未變，則層級為僅名稱。該分支即為提案。梯子決定。寫入者無需重新基底。

README 對 git 2.43 進行以下檢查，位於 `tests/git_interop.rs`（`rcevc-proj-git` 中的 `12` 個測試，提交 `aba99fce`）：

| 檢查 | README 中記錄的結果 |
|---|---|
| 對匯出的歷史執行 `git fsck --full --strict` | 乾淨 |
| `main` 上的每個提交在其 `RCE-VC-Post` trailer 中重新匯入到根目錄 | 是 |
| 在不同目錄下對同一日誌進行兩次 export | 提交識別符號相同 |
| Git 的 trailer 解析器讀取收據 | 是 |
| 在基底已過期的分支上有兩個普通 Git 提交 | 被 ingest 為一次變更，在 G1 接受，`main` 向前推進 |
| Git 本身寫入的物件，包括 dynamic-Huffman 壓縮 | 已讀取 |
| 包含禁止 token 的普通 Git 提交 | 被拒絕，記錄於 `refs/rcevc/log`，`main` 未移動 |

該投影的限制如 README 所述：僅限鬆散物件和鬆散引用；匯出時檔案模式為 100644，因此可執行位尚未成為單獨屬性；符號連結、子模組以及非 UTF-8 檔案會以原因被拒絕，而非猜測。

專案提及名為 Mergiraf 的結構化合並，它使用 tree-sitter，旨在處理解析形狀的檔案。這是一項收斂觀察。此頁面未對該參考進行評分，也未對任何其他版本控制系統進行評分。

<div id="10-limits-of-this-version" class="anchor-alias" aria-hidden="true"></div>

## 10. 本版本的限制

在提交 `aba99fce` 時：

1. `rcevc-keys` 將 Rust (`.rs`) 和 Python (`.py`) 檔案拆分為頂層條目（依賴關係僅指向同一檔案中較早的條目），但 TypeScript 拆分以及 50 個軟體包 / 1,000 個倉庫的往返評估尚未完成；其他檔案型別仍作為整檔案葉單元。
2. Git 儲存採用鬆散物件和鬆散引用。沒有 packfile，也沒有打包引用。匯出僅寫入模式 100644。拒絕符號連結、子模組和非 UTF-8 檔案。
3. 每次匯出的提交都會重建整個樹。
4. 反向依賴集合在更新時會被克隆。具有大量依賴者的單元會使該更新變得龐大。
5. 金鑰計算是遞迴的。超過約 10,000 個單元的依賴鏈可能導致棧溢位。
6. 一個全內容根節點在單元數量上是線性的。攝入過程僅用它來猜測僅名稱級別。核心的僅名稱檢查會遍歷差異。
7. 快照儲存在記憶體中，沒有保留策略，也沒有單獨的儲存。
8. `submit` 是單執行緒的（`CasRef` 保護引用交換，而 `submit` 按順序接受可交換的變更）。租約尚未構建。
9. 檢查器被信任會如實說明其作用域（Wasmtime 沙箱 M3 尚未構建）。
10. 片上 `reported_j`（每次 `100,000` 單元准入為 `317-365 µJ`）已透過核心 `ri_energy_nj` 在外部記錄，而倉庫內收據欄位仍攜帶所述的 `est_uj` 表，外部硬體軌道的 `measured_j`（M6）仍處於開放狀態（`measured_j = None`，`board_metered = false`）。

<div id="11-next-work" class="anchor-alias" aria-hidden="true"></div>

## 11. 後續工作

- **完成 M1（`rcevc-keys` 擴充套件與語料往返）。** 在 Rust 和 Python 之外加入 TypeScript 語法，支援跨檔案的條目依賴，並在至少 50 個真實 crate 與 package 上驗證位元組級一致的往返。同一檔案中對不同函式的獨立編輯在 G1 層級應當可交換。
- **完成 M2（BLAKE3 內部鍵與 `gix` packfile）。** 將內部雜湊遷移到 BLAKE3，同時保留 FIPS 180-4 SHA-256 向量作為獨立測試並提升域標籤版本；將 Git 物件儲存遷移到 `gix`（`gitoxide`），以處理 packfile 與 packed refs，隨後完成 1,000 個倉庫歷史的往返驗證。
- **M3（基於 Wasmtime 的 `rcevc-gate`）。** 將檢查器以帶燃料限制、確定性的 WebAssembly 模組執行，並固定其摘要；透過只暴露宣告切片的方式，強制執行所宣告的作用範圍。
- **M4（租約與單調通道）。** 面向單調變更的併發流式處理，無需協調。
- **M5（衝突語料重放）。** 將 Merge-Bench、CONGRA 與 AgenticFlict 透過階梯進行重放，統計在 G0、G1、G2、G3 與 G4 各層級上的解決數量。
- **M6（`rcevc-meter`）。** 以校準後的 `reported_j` 和外部硬體電源軌的 `measured_j` 取代 `est_uj`。

<div id="12-copyright-and-license" class="anchor-alias" aria-hidden="true"></div>

## 12. 版權和許可證

版權 2026 Open Interface Engineering, Inc.

參考實現位於 [openIE-dev/rce-vc](https://github.com/openIE-dev/rce-vc) 的提交 `aba99fcec4414a32bff30ab075668350d3fb80bf`（2026年11月13日），採用 Apache License, Version 2.0。該樹中的許可證檔案將版權宣告為 Open Interface Engineering, Inc.，而 crate 清單設定 `license = "Apache-2.0"`。本頁是該參考實現的學習文字。

<div id="ecosystem-update-8efcd0b0" class="anchor-alias" aria-hidden="true"></div>

## 生態系統同步更新（2026年11月29日，提交 `8efcd0b0`）

在 `openIE-dev/rce-vc` 保持固定於提交 `aba99fce`（`49` 項離線測試，Apple M5 Max 上 10 萬單元准入耗時 `69.7 至 73.6 微秒`、核心 `reported_j` 能耗 `317 至 365 微焦`）的同時，姊妹研究 [`FormJEPA`](/papers/rce-form-jepa/)（`openIE-dev/rce` 提交 `8efcd0b0`，2026年11月29日）已將無名稱 De Bruijn 位置鍵擴充套件至 `35 / 35` 個 Rust、Python 與 C 多函式呼叫圖模組（alpha 重新命名漂移為 `0.0`）以及 `269 / 269` 種語言語法前端（[`/constellation/`](/constellation/)；`measured_j = None`）。
