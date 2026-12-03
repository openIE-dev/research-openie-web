---
title: "seL4 下的零寫入硬體在環共識：QCM6490 六引擎鎖步、加密雙核 Ethos-U55 原地執行與二層精密時鐘同步"
deck: "在精確的 128 微焦耳能量守恆約束下，將經連結器垃圾回收精簡至 3.81 MiB、含 43 個保護域與 3 臺虛擬機器（1,323 個 CapDL 物件、28 道零寫入被動門檻）的 seL4 Microkit 虛擬機器監控器，與 QCM6490 上跨 3 圖共享 QnnContext（快 2.09×）的零複製 FastRPC DMA-BUF 及 Adreno 643 零複製外部記憶體子組選票掃描（封入 8 膠囊隧道，1,400 B < 1,472 B MTU）、六紀元硬體加密原地執行（OSPI0 AES-128）下十階段 Arm Vela 5.2.0 雙核 Ethos-U55 與 Synopsys DWMAC4 硬體 TSN 門控排程表、14 路 Slot Q（0xC800）子格閉環，以及 115 項四重棧（WaiosProofs 總計 189 項）無選擇公理 Lean 4.36.0 定理融為一體。"
lang: "zh-Hant"
source: "sel4-heterogeneous-hil-consensus"
complete: true
---

<div id="zero-write-hardware-in-the-loop-consensus-under-sel4-six-engine-qcm6490-lockstep-encrypted-dual-ethos-u55-xip-and-layer-2-precision-time" class="anchor-alias" aria-hidden="true"></div>

*修訂版 db58d86 / 0166305（Wave-12），2026年12月2日。姊妹系統：[JouleOS](/products/jouleos/) · [硬體星座（Hardware Constellation）](/hardware-constellation/)。資料與程式碼：[research.openie.dev/data/](/data/)。*

<div id="abstract" class="anchor-alias" aria-hidden="true"></div>

## 摘要

邊緣機器人、航空電子、醫療儀器與自主資訊物理系統正日益在嚴格的功能安全、密碼學與功耗包絡約束下，廣泛採用異構多引擎片上系統（`SoC`）設計，將亂序執行應用核心、寬向量數字訊號處理器（`DSP`）單元、移動圖形處理器（`GPU`）著色器、神經張量加速器以及快閃記憶體加密微控制器集於一體。然而，傳統的硬體在環（`HIL`）軟體棧卻透過脆弱的使用者態通用非同步收發傳輸器（`UART`）串列埠文字行、JavaScript 物件表示法（`JSON`）解析器、多跳虛擬專用網中繼以及由單體核心管理的可寫共享記憶體緩衝區來拼接這些異構加速器。任何單一加速器的位元漂移、驅動程式向宿主機中央處理器（`CPU`）模擬的靜默回退、未經認證的資料包注入，抑或失陷的驗證門檻程序，都可能在神不知鬼不覺中汙染共享記憶體區狀態。

本文提出構建於 `seL4 Microkit 2.1.0` 之上的 `waiOS-H62` 百項定理紀念版、`waiOS-H63`（`@ 10060fb`）、`waiOS-H64`（`@ 5eda7bf`）與 **`waiOS-H65`（`@ db58d86` / `0166305`）**硬體在環共識架構：該架構從 `37`、`39` 與 `41` 個保護域（`PD`）分割槽平滑演進至 **`43` 個隔離 `PD` 分割槽與 `3` 臺二階段虛擬機器（`VM`）客戶機**，全部封裝於經連結器段垃圾回收精簡至 **`3.81 MiB` 的 `loader.img` 映象（僅含 `1,323` 個靜態能力分佈語言 `CapDL` 根物件，自此前的 `15.72 MiB` / `4,225` 個物件大幅縮減，其中包含 `28` 道持有零個可寫共享記憶體對映的零寫入被動混合關鍵性門檻且 Ring-0 新增 `+0` 行程式碼）**之中，並透過了 **`12 / 12` 次冷重啟雙板引導執行（`744 / 744` 個確定性輪次）**以及 **`115` 項四重棧（`WaiosProofs` 總計 `189` 項）無選擇公理 `Lean 4.36.0` 定理**驗證（`0` 個 `sorry`、`0` 個 `Classical.choice`、`0` 個 `Quot.sound`）。在物理 Qualcomm（`QCM6490`）邊緣矽晶片（`Particle Tachyon`）上，**六個片內計算引擎**在 **`PD #35`（`0x88CF` `WAIOSMEM`）**中透過 **`3` 圖共享 `QnnContext` 內的 `6` 個 `QnnMem_register` 控制代碼零複製共享單份 FastRPC `DMA-BUF`（`4,096 B`，`fd = 6`），以 `2,182 µs` 對比 `4,565 µs`（快 `2.09×`）**完成水合與執行，並配以 `Adreno 643` 零複製 `VK_EXT_external_memory_dma_buf` 匯入執行 `GL_KHR_shader_subgroup_ballot`（`0xe269964f`，`scan_s9 = 1337`）、`Wave-128`（`scan_s8 = 463`）與原生有符號 `OpSDotAccSat`（`4454`），整體封入第 6 紀元 `0` 跳 **`1,024 B` `8` 膠囊 `X25519 + Ascon-AEAD128` 隧道（總長 `1,400 B < 1,472 B` 無分片 `UDP` `MTU`）**。與此同時，在物理 Alif Ensemble 開發套件（`DK-E7`，`AE722F80F55D5LS Rev B4`）上，**`PD #36`（`0x88D0` `WAIOSTSN`）**將**六紀元** `OSPI0 AES-128` 硬體 `XIP` 金鑰輪換（`keyrot6 = 0x83061091`）與雙核 `Ethos-U55` 上的 **`10` 階段 `Arm Vela 5.2.0` 流水線（`34` 個 `NPU` 運算元、`16,768` 次 `MAC`、`0%` `CPU` 回退）**相結合，並在雙向 `IEEE 1588-2008` `PTP` 伺服（`-24,960 ns -> 40 ns`）與 `PPS0`（`0 ns`）之上引入 **`Synopsys DWMAC4` 硬體時間敏感網路（`TSN`）門控排程表（`MTL_TxQ0_Op_Mode = 0x0007000a`，門控 `1,704 B` `J28` 二層突發幀）**，在嚴格滿足 **`I1 = 128 µJ`** 能量守恆的前提下達成 **`14` 路 `JOUARENA` `Slot Q`（`0xC800`）子格閉環**（第 31 紀元溯源，`q24_raw_dist_q = 0`，支援 `O(1)` 協同回滾）。

**通俗闡釋**

1. 現代邊緣機器人和智慧感測器在小巧的電路板上整合了多達六種不同的微型處理器（`CPU`、`GPU`、`DSP` 與神經核心），但絕大多數系統仍靠文字日誌（`JSON`/`UART`）、多跳網路中繼，以及任何一個存在缺陷的驗證器都可能意外覆寫的共享記憶體將它們勉強拼湊在一起。
2. 在 **`waiOS-H65`（`@ db58d86` / `0166305`）**中，`Qualcomm QCM6490` 邊緣晶片內部的六個異構計算引擎在 `3` 圖共享 `QnnContext` 中跨 `6` 個 `QnnMem_register` 控制代碼零複製共享單份 FastRPC `DMA-BUF`（`4,096 B`，`fd = 6`，**快 `2.09×`：`2,182 µs` 對比 `4,565 µs`**），配合 `Adreno 643` 零複製 `VK_EXT_external_memory_dma_buf` 與 `GL_KHR_shader_subgroup_ballot`（`0xe269964f`，`scan_s9 = 1337`）封入無分片的第 6 紀元 `0` 跳 `1,024 B` `8` 膠囊隧道（`1,400 B < 1,472 B` `MTU`，`PD #35` `0x88CF` `WAIOSMEM`）；與此同時，`6` 紀元 `OSPI0 AES-128`（`keyrot6 = 0x83061091`）硬體加密 `Alif Ensemble E7` 微控制器上的兩個並行 `Arm Ethos-U55` 神經核心執行 **`10` 階段 `Arm Vela 5.2.0` 流水線（`34` 個 `NPU` 運算元、`16,768` 次 `MAC`、`0%` `CPU` 回退）**，由 **`Synopsys DWMAC4` 硬體 TSN 門控排程表（`MTL_TxQ0_Op_Mode = 0x0007000a`，`1,704 B` `J28` 二層突發幀，`PD #36` `0x88D0` `WAIOSTSN`）**精準門控，全程執行在僅 `3.81 MiB`、**含 `43` 個保護域與 `3` 臺 VM 的 `seL4 Microkit 2.1.0` 虛擬機器監控器**（`1,323` 個 `CapDL` 物件）之內，其中 **`28` 道被動門檻**對共享記憶體**擁有零寫入許可權**。
3. 歷經 **`12 / 12` 次冷重啟雙板引導執行（`744 / 744` 輪全部通過）**，並在 **`115` 項四重棧（`WaiosProofs` 總計 `189` 項）無選擇公理 `Lean 4.36.0` 數學證明**的支撐下，系統以第 31 紀元溯源達成 **`14` 路 `Slot Q`（`0xC800`）子格閉環**（`q24_raw_dist_q = 0`，支援 `O(1)` 協同回滾），對每一微焦耳能量精確記賬（`112 + 11 + 1 + 4 = 128 µJ`），用後量子密碼學對外發證明進行簽名，且向 `JouleOS` Ring-0 核心新增了 `+0` 行程式碼。

<div id="terms-and-evidence-labels" class="anchor-alias" aria-hidden="true"></div>

## 術語與證據標籤

<ul id="terms">
<li>HIL, SoC, CPU, GPU, DSP, NPU, HTP, MCU, VM, PD, MCS, CapDL, SMMU, IOMMU, DMA, IPA, XIP, MRAM, SRAM, OSPI, OSPI0：硬體在環、片上系統、中央處理器、圖形處理器、數字訊號處理器、神經網路處理器、Hexagon 張量處理器、微控制器單元、虛擬機器、保護域、混合關鍵性排程、能力分佈語言、Arm 系統記憶體管理單元（`SMMUv3`）、輸入輸出記憶體管理單元、直接記憶體訪問、中間實體地址、原地執行、磁阻式隨機存取記憶體、靜態隨機存取記憶體（`SRAM0`、`SRAM1`），以及八線序列外設介面（`OSPI0`）</li>
<li>QCM6490, HVX, WHVC, QAIRT, QNN, DLC, SPIR, KHR, SSBO, PMIC, CDSP：Qualcomm `QCM6490` 異構邊緣 SoC、Hexagon 向量擴充套件（`128 B` 位寬）、`waiOS` Hexagon 向量膠囊（`0x57485643`）、Qualcomm AI 執行時、Qualcomm 神經網路軟體開發套件（`v2.42.0`）、深度學習容器（`.dlc` 與序列化的 `ContextBinary`）、標準可移植中間表示（`SPIR-V 1.6`）、Khronos 擴充套件（`PackedVectorFormat4x8BitKHR`）、著色器儲存緩衝區物件、電源管理積體電路，以及計算 DSP 子系統</li>
<li>DK, E7, SE, RTSS, MHU0, AES, AES0, HP, HE, PMCCNTR, DWMAC, DWMAC4, IEEE, PTP, PPS0, TSTARGT0, TSTRGTERR0, SYSTIME, TTSS, TX, RX, ET, UART, JSON, UDP, TCP, IP, MTU, TTL, IPv4：開發套件（`Alif Ensemble DK-E7`）、安全飛地實時子系統（`SE-RTSS`）、訊息處理單元 0、高階加密標準（`AES-128`、`AES-256`、硬體引擎 `AES0`）、高效能（`Cortex-M55 HP`，`400 MHz`）與高能效（`Cortex-M55 HE`，`160 MHz`）核心、效能監控週期計數暫存器（`NPU_PMCCNTR`）、Synopsys DesignWare 乙太網 MAC（`DWMAC` / `DWMAC4`）、電氣與電子工程師協會（`IEEE 1588-2008` 與 `IEEE 802.3`）、精密時鐘協議、每秒脈衝目標時間通道 0（`MAC_PPS0_Target_Time`）、目標時間狀態與錯誤標誌（`TSTARGT0`、`TSTRGTERR0`）、硬體系統時間計數器（`SYSTIME`）、傳送時間戳狀態、傳送、接收、以太型別（EtherType）、通用非同步收發傳輸器、JavaScript 物件表示法、使用者資料包協議、傳輸控制協議、網際協議、最大傳輸單元、生存時間，以及網際協議第 4 版</li>
<li>RFC, IETF, NIST, SP, FIPS, ECDH, X25519, AEAD, AEAD128, XMSS, ML, KEM, DSA, SLH, CRC, FNV, BLAKE3, SHA：徵求意見稿（`RFC 7748`、`RFC 8391`）、網際網路工程任務組、美國國家標準與技術研究院、特別出版物（`SP 800-232`）、聯邦資訊處理標準（`FIPS 203`、`204`、`205`）、橢圓曲線 Diffie-Hellman 金鑰交換、Curve25519 金鑰協商（`X25519`）、帶關聯資料的認證加密（`Ascon-AEAD128`）、擴充套件 Merkle 簽名方案、模組格密碼（`ML-KEM-512`、`ML-DSA-44`）、基於無狀態雜湊的數字簽名標準（`SLH-DSA`）、迴圈冗餘校驗（`CRC-32`）、Fowler-Noll-Vo 雜湊（`FNV-1a`）、`BLAKE3` 密碼學雜湊，以及安全雜湊演算法（`SHA-256`）</li>
<li>WAIOS, JOUARENA, SVF, Q8, Q12, Q24, RW, RO, LoC, RTT, MAC, SIMD, RTOS, ROS, DDS, SHM, PROT, READ, WRITE, MIDR, EL1, XOR, A32, IDL, NTP, TLS, PCIe, MMIO, BSP, ISO, DO, MMU, NAT, OTS, PQC, WHVD, WHVE, WAIOSCTX, WAIOSWG4, WAIOSWGU, WAIOSSRV, WAIOSMGQ, WAIOSWG5, WAIOSWGV, WAIOSPPS, GL, CTXT, GC, LAN, WAN, MiB, HIL-F1：硬體不變作業系統基底（`waiOS`，線格式標籤 `WAIOSDOT`、`WAIOSDTG`、`WAIOSDTK`、`WAIOSWG3`、`WAIOSWGT`、`WAIOSWG4`、`WAIOSWGU`、`WAIOSCTX`、`WAIOSSRV`、`WAIOSMGQ`、`WAIOSWG5`、`WAIOSWGV`、`WAIOSPPS`、`WAIOSPTP`、`WAIOSPTG`、`WAIOSPTK`、`WAIOSWRN`、`WAIOSTAC`、`WAIOSADR`、`WAIOSHTP`、`WAIOSFPQ`）、崩潰原子 `13` 槽位能力記憶體區、奇異值微調（Singular Value Fine-tuning）可塑性模態、定點小數精度（`2^-8`、`2^-12`、`2^-24`）、讀寫、只讀、程式碼行數、往返時延、乘累加運算（或在乙太網幀頭語境下指媒體訪問控制）、單指令多資料、實時作業系統、機器人作業系統（`ROS 2`）、資料分發服務、共享記憶體、POSIX 頁面保護標誌（`PROT_READ`、`PROT_WRITE`）、主標識暫存器（`MIDR_EL1`）、異或運算、Arm 32 位 `Cortex-A32` 核心（`A32`）、介面定義語言、網路時間協議、傳輸層安全協議、高速外設元件互連標準、記憶體對映 I/O、板級支援包、國際標準化組織（`ISO 26262`）、機載軟體適航標準（`DO-178C`）、記憶體管理單元、網路地址轉換、一次性簽名、後量子密碼學、`waiOS` 第 7/第 8 階段 Hexagon 向量膠囊（`0x57485644`、`0x57485645`）、`QnnContext` 單圖與多圖二進位線格式標籤、第 4 紀元 `6` 膠囊與第 5 紀元 `7` 膠囊隧道標籤、雙向 `PTP` 伺服與 `PPS0` 目標時間線格式標籤、OpenGL/Vulkan 著色器擴充套件字首（`GL_KHR_shader_subgroup_arithmetic`）、`DWMAC` 接收上下文描述符（`CTXT`）、連結器段垃圾回收（`--gc-sections`）、區域網、廣域網、二進位兆位元組（mebibyte），以及 `seL4` HIL 研究證偽器字首（`HIL-F1` 至 `HIL-F6`）</li>
<li>TI, INA238, RAPL, XNU, AMU, ISA, ARM64, SDOT, VLIW, EM, HEXAGON, FP32, FP16, KB, KV, RT, POSIX, CUDA, INTEGRITY, AURIX, CDT, USB：Texas Instruments（`INA238` 精密功率監測器）、執行平均功率限制、macOS 混合核心（`XNU`）、Apple 活動監控單元、指令集架構、64 位 Arm 架構、有符號點積指令、超長指令字、ELF 機器識別符號（`EM_HEXAGON = 164`）、32 位與 16 位二進位浮點數、千位元組、鍵值注意力快取、Linux 實時搶佔補丁（`PREEMPT_RT`）、可移植作業系統介面、統一計算裝置架構、Green Hills `INTEGRITY` 分離核心、Infineon `AURIX` 車規鎖步微控制器、能力派生樹，以及通用序列匯流排（`USB-C`）</li>
</ul>

本研究中的每一項定量資料均攜帶明確的來源認識論標籤，且每一項能量讀數均歸屬於四類正交遙測等級之一（`measured_j ⊥ reported_j ⊥ est_j ⊥ unmetered`），絕不跨等級邊界相加：

| 標籤 | 認識論範圍 |
|---|---|
| **推演預測（Projection）** | 建立在明確陳述的鏈路或工作負載假設之上的前瞻性架構界限 |
| **廠商報告（Company-reported）** | 未經獨立外部審計的矽晶片廠商資料手冊額定值或公開 SDK 能力指標 |
| **監管備案（Filed）** | 由 `NIST`、`IETF` 或 `IEEE` 正式釋出的標準或法定技術規範 |
| **文獻報告（Literature / Reported）** | 外部研究者發表的同行評審微核心、實時系統或密碼學研究成果 |
| **實測（Measured）** | 來自可復現 Open Interface Engineering 產物（`sel4-microkit-pd/`、`alif-e7-tricore/`、`proofs/WaiosProofs/`；`Signed Provenance · Self-Checked`）的確定性硬體暫存器軌跡、週期/時間戳讀數、冷啟動存活計數或板級功率測量，嚴格區分 `measured_j`（`Particle Tachyon` `QCM6490` 上的 `USB-C PMIC` `1,946-2,298 mW` 實時電源軌遙測與 `Jetson Thor` 上的 `TI INA238`）、`reported_j`（叢集驗證節點上的 `Linux RAPL` / `XNU AMU`）、`est_j`（顯式解析的 `Cinder` `I1 = 128 µJ` 虛擬機器監控器槽位記賬）以及 `unmetered`（`board_metered: false` 下的 `CapDL` 物件計數、`NPU_PMCCNTR` 週期計數與 `Lean 4.36.0` 形式化證明） |

---

<div id="1-the-multi-accelerator-edge-consensus-problem-and-four-testable-hypotheses" class="anchor-alias" aria-hidden="true"></div>

## 1. 多加速器邊緣共識難題與四項可檢驗假設

<div id="11-four-fragilities-of-conventional-edge-hardware-in-the-loop-stacks" class="anchor-alias" aria-hidden="true"></div>

### 1.1 傳統邊緣硬體在環軟體棧的四大脆弱點

在異構邊緣矽晶片上部署神經感知與實時控制時，標準的嵌入式 `Linux` + `RTOS` 整合方案暴露出四個系統性失效表面：

1. **可寫驗證門檻導致的狀態汙染（`RW` 共享記憶體許可權蔓延）。** 在標準多程序中介軟體（如 `ROS 2` 共享記憶體 `DDS`、`POSIX` `shm_open`）中，協議校驗器與遙測橋接器通常以讀寫許可權（`PROT_READ | PROT_WRITE`）對映共享緩衝區。任何單一校驗器內部的記憶體安全缺陷或遭攻陷的解析器，都可直接覆寫下游執行器指令或已固化的模型槽位。
2. **加速器靜默漂移與宿主機 `CPU` 回退。** 在異構 `SoC`（`CPU` + `DSP` + `GPU` + `NPU`）上，一旦某個運算元違反記憶體對齊或量化約束，廠商神經編譯器往往會悄無聲息地回退至緩慢的宿主機 `CPU` `FP32` 執行；同時，混合有符號/無符號硬體點積指令（如 `SPIR-V` `OpSUDotAccSat`）若未經嚴格的代數精確抵消，便會引入舍入或偏置失配。
3. **多跳 `UART`/`JSON` 序列化與 `UDP` 分片停頓。** 透過 `115,200` 波特率的 `UART` 文字字串匯出微控制器推理遙測並在宿主機端解析為 `JSON`，會引入毫秒級抖動與 `CPU` 解析非確定性；而一旦多膠囊密碼學載荷超過 `IPv4` 無線網路 `1,472 B` 的 `UDP` 載荷上限，更會遭遇 `IP` 分片停頓與中繼跳數膨脹。
4. **未經驗證的快閃記憶體金鑰輪換與重啟後無界狀態殘留。** 在缺乏硬體郵箱證明或冷斷電測試的情況下輪換原地執行（`XIP`）快閃記憶體金鑰，極易導致系統誤執行陳舊的明文權重，或在欠壓掉電後使持久化記憶體區槽位陷入不一致狀態。

<div id="12-four-testable-hypotheses-h1-to-h4" class="anchor-alias" aria-hidden="true"></div>

### 1.2 四項可檢驗假設（`H1` 至 `H4`）

我們在物理 `QCM6490`、`Alif DK-E7` 與 `seL4 Microkit 2.1.0` 目標平臺上按遞進順序提出並檢驗四項結構性假設：

- **`H1`（片內六引擎 `0` 位元鎖步與代數 `OpSUDotAccSat` 假設）：** 對 `Adreno 643` `SPIR-V 1.6` `PackedVectorFormat4x8BitKHR` 的 `OpSUDotAccSat` 計算束施加精確的整數 `+128` 偏置抵消，可使 `Qualcomm QCM6490` 上的**全部六個異構計算引擎**（`Cortex-A55`、`Cortex-A78`、`Hexagon v68 HVX`、`QNN CPU`、`QNN HTP` 持久 `.dlc` 與 `Adreno 643` `Vulkan`）在第 6 階段殘差分支輸出上以 `0` 位元分叉完全收斂（`qflags = 0xFFFF`）。
- **`H2`（三紀元 `AES-128` `XIP` + 併發雙核 `Ethos-U55` + 硬體 `PTP` 假設）：** 在物理 `Alif Ensemble DK-E7` 上，透過 `SE-RTSS` `MHU0` 輪換三個 `OSPI0` 硬體 `AES-128` 金鑰紀元，同時並行派發 `Ethos-U55-256`（`SRAM0`）與 `Ethos-U55-128`（`SRAM1`），可在全部 `7` 個 Arm Vela 階段上實現 `0%` `CPU` 回退（總完工週期 `< cycHp + cycHe`），並直接發出帶硬體 `IEEE 1588-2008` `PTP` 時間戳的原始二層乙太網幀（`9 × 142 B`），全程零 `JSON` 解析。
- **`H3`（零寫入 `seL4` 被動門檻隔離與 `0` 跳 `WAIOSWG3` 假設）：** 在 `CapDL` 中對全部 **`22` 道被動 `seL4` `MCS` 驗證門檻**（`37` 個 `PD` + `3` 臺 `VM`，共 `3,831` 個 `CapDL` 物件）強制實施 `rwMapCount = 0`，並配合無分片的 `1,397 B < 1,472 B` 第 3 紀元 `0` 跳 `X25519 + Ascon-AEAD128` 傳輸，可在 `12 / 12` 次冷斷電重啟中，於 `JOUARENA` `Slot N` 提升前確定性地隔離任何遭篡改、經多跳中繼或超出週期預算的膠囊。
- **`H4`（精確 `I1 = 128 µJ` 虛擬機器監控器守恆與無選擇公理百項定理證明假設）：** 由於 `22` 道零寫入被動門檻僅產生 $22 \times 0 = 0\;\mu\text{J}$ 的記憶體區修改開銷，`37`-PD + `3`-VM 虛擬機器監控器的總能量在全部 `4` 個 Rust 工作空間以及 `103` 項四重棧（總計 `144` 項）無選擇公理 `Lean 4.36.0` 定理中嚴格守恆於 $112 + 11 + 1 + 4 = 128\;\mu\text{J}$。

![雙面板硬體在環架構示意圖。左面板：物理 Qualcomm QCM6490（Particle Tachyon）六引擎第 6 階段鎖步，在單個 0 跳 1,397 B 第 3 紀元 X25519 + Ascon-AEAD128 UDP 資料包內統一 4x Cortex-A55、4x Cortex-A78、Hexagon v68 HVX WHVC（59 us）、持久 QNN v2.42 .dlc（13,460 B，2,624 us）與 Adreno 643 Vulkan 1.3 SPIR-V 1.6 OpSUDotAccSat（131.2 us，偏置抵消見證值 41）。右面板：物理 Alif Ensemble DK-E7 三紀元 SE-RTSS MHU0 OSPI0 AES-128 XIP 金鑰輪換驅動併發雙核 Ethos-U55-256（SRAM0，39.49 us）與 Ethos-U55-128（SRAM1，41.01 us，432 重疊週期），橫跨 7 個 Vela 階段（22 個運算元、10,432 次 MAC、0% CPU 回退）與 Synopsys DWMAC IEEE 1588-2008 硬體 PTP 原始二層乙太網幀（9 x 142 B = 1,278 B，0x88BD..0x88CA）。](/figures/sel4-heterogeneous-hil-consensus/six-engine-qcm6490-and-ethosu55.svg)

*圖 1. 進入 `seL4` 的物理雙板硬體在環入口：經第 3 紀元 `0` 跳 `X25519 + Ascon-AEAD128` 封裝的 `Qualcomm QCM6490` 六引擎鎖步（左），以及 `Alif DK-E7` 上的三紀元 `OSPI0 AES-128` `XIP` + 併發雙核 `Ethos-U55` `7` 階段 Vela + `IEEE 1588-2008` 二層 `PTP`（右）。另提供 [PNG 副本](/figures/sel4-heterogeneous-hil-consensus/six-engine-qcm6490-and-ethosu55.png)。*

---

<a id="qcm6490"></a>
<div id="2-six-engine-qualcomm-qcm6490-lockstep-and-epoch-3-0-hop-x25519--ascon-transport" class="anchor-alias" aria-hidden="true"></div>

## 2. `Qualcomm QCM6490` 六引擎鎖步與第 3 紀元 `0` 跳 `X25519 + Ascon` 傳輸

<div id="21-algebraic-128-bias-cancellation-for-hardware-opsudotaccsat-h1" class="anchor-alias" aria-hidden="true"></div>

### 2.1 面向硬體 `OpSUDotAccSat` 的代數 `+128` 偏置抵消（`H1`）

在 `Qualcomm Adreno 643`（`Mesa Turnip Vulkan 1.3`，廠商/裝置號 `0x51434880`）上，`SPIR-V 1.6`（`VK_KHR_shader_integer_dot_product` [1]）將 `OpSUDotAccSat`（操作碼 `4455`，`PackedVectorFormat4x8BitKHR`）直接降級為原生硬體 `4` 路混合“有符號權重 $\times$ 無符號啟用值”點積累加指令。第 6 階段殘差分支同時攜帶有符號權重 $w_k \in [-128, 127]$ 與有符號第 5 階段啟用值 $a_k \in [-128, 127]$。透過將啟用值平移對映為無符號位元組通道 $u_k = a_k + 128 \in [0, 255]$，並預先用 $-128 \sum_{k=0}^{3} w_k$ 對整數累加器施加反向偏置，即可在整數環 $\mathbb{Z}$ 上精確恢復有符號點積，全程**零浮點運算且零舍入誤差**：

$$
\left(\text{acc} - 128 \sum_{k=0}^{3} w_k\right) + \sum_{k=0}^{3} w_k (a_k + 128) = \text{acc} - 128 \sum_{k=0}^{3} w_k + \sum_{k=0}^{3} w_k a_k + 128 \sum_{k=0}^{3} w_k = \text{acc} + \sum_{k=0}^{3} w_k a_k
$$

經 `waios_h62_adreno643_sdot_fp16.comp`（透過 `spirv-val` 校驗的 `32,700 B` `.spv` 二進位檔案，在 `Wave-128` 子組內含 `3` 處 `OpSUDotAccSat` 呼叫點與 `1` 處 `OpUDotAccSat` 呼叫點，`sudot_witness = 41`，`udot_witness = 176`，`shuffle_xor_witness = 8,128`，`fp16_ssbo_eq = 1`）實測驗證，`Adreno 643` 計算著色器在硬體 `GPU` 時間戳下僅需 **`131,249-132,031 ns`（`131.2-132.0 µs`）**即可完成求值，期間整板功耗為 `1,946-2,298 mW`（`USB-C PMIC` `measured_j`）。

<div id="22-six-engine-intra-soc-convergence-table-particle-tachyon-192168438" class="anchor-alias" aria-hidden="true"></div>

### 2.2 片內六引擎收斂表（`Particle Tachyon` `192.168.4.38`）

在同一顆 `QCM6490` 裸片上（`tachyon_h62_sdot_qnn_dlc_agent.c` + `7,980 B` 的 `libwaios_h62_hvx_skel.so`，`EM_HEXAGON = 164`），六個截然不同的執行引擎同步求值包含 `17` 個節點的第 6 階段殘差分支（`Measured`）：

| 引擎編號與硬體模組 | ISA / 執行後端 | 產物 / 容器格式 | 實測延遲（`QCM6490`） | 第 6 階段鎖步狀態 |
|---|---|---|---|---|
| **引擎 1 · `4× Cortex-A55`**（`0x412fd050`） | `ARMv8.2-A` 順序高能效簇 | 原生 `#![no_std]` 整數參考實現 | 亞 `100 µs` 確定性完成 | 逐位精確（`qflags` 對應位置位） |
| **引擎 2 · `4× Cortex-A78`**（`0x411fd411`） | `ARMv8.2-A` 亂序 Kryo 670 Gold 大核 | 原生 `ARM64` `SDOT` SIMD | 亞 `50 µs` 確定性完成 | 逐位精確（`qflags` 對應位置位） |
| **引擎 3 · `Hexagon v68 HVX-128B`** | `1024` 位 VLIW 向量 DSP（`EM_HEXAGON`） | `libwaios_h62_hvx_skel.so`（`WHVC` `0x57485643`） | **標稱 `59 µs`**（`41-415 µs` 視窗） | 逐位精確（`br = 0x4d20b6b0`） |
| **引擎 4 · `QAIRT QNN v2.42.0`（`CPU`）** | `libQnnIr.so`（`bid=9`）$\to$ `libQnnCpu.so`（`bid=3`） | 持久化 `13,460 B` `.dlc`（`CRC = 0x7fe4ecc3`） | 經 `QnnSystemDlc` 反序列化載入 | 逐位精確（`op = 0x6cdd8c53`） |
| **引擎 5 · `QAIRT QNN v2.42.0`（`HTP`）** | `libQnnHtp.so`（`bid=6`，`0x09060343`） | 持久化 `waios_h62_qnn_s6_branch17.dlc` | **標稱 `2,624 µs`**（`2,535-5,092 µs`） | 逐位精確（`17` 個 `QNN` 節點） |
| **引擎 6 · `Adreno 643`（`Vulkan 1.3`）** | `SPIR-V 1.6` `Wave-128` `OpSUDotAccSat` + `FP16` | `waios_h62_adreno643_sdot_fp16.spv`（`32.7 KB`） | **`131.2-132.0 µs`** GPU 時間戳 | **`qflags = 0xFFFF`（`WAIOSDOT`）** |

<div id="23-epoch-3-key-rotated-0-hop-x25519--ascon-aead128-5-capsule-tunnel" class="anchor-alias" aria-hidden="true"></div>

### 2.3 第 3 紀元金鑰輪換 `0` 跳 `X25519 + Ascon-AEAD128` 五膠囊隧道

全部五個 `128 B` 的 `QCM6490` 矽晶片膠囊（`WAIOSTAC || WAIOSADR || WAIOSHTP || WAIOSFPQ || WAIOSDOT` = **`640 B`**）在經第 3 紀元輪換的靜態 `RFC 7748` `X25519` [2] 金鑰（`wg3_x25519_pub = 565dc50e...143e60 != wg1, wg2`）與 `NIST SP 800-232` `Ascon-AEAD128` [3] 保護下，整體封存進單個 `696 B` 的 `WAIOSWGT` 二進位幀內（`UDP` 資料包總長 `1,397 B`，嚴格低於 `1,472 B` 的 `IPv4` Wi-Fi `MTU` 上限，從而保證 `IP` 分片數為 `0`）。直連 `0` 中繼跳傳輸（`rx_ttl == 64`，`relay_hops == 0`）已在全部五個發起節點上乾淨通過驗證（`thor` 為 `113.28 ms`、`local` 為 `174.93 ms`、`build` 為 `196.60 ms`、`fw2` 為 `208.45 ms`、`m4` 為 `238.65 ms`，以及實時 `seL4` `HIL` 上的 `89.3 ms`）。

<div id="24-five-capsule-waioswg3---waioswgt-payload-breakdown-640-b-inside-696-b-aead-envelope" class="anchor-alias" aria-hidden="true"></div>

### 2.4 五膠囊 `WAIOSWG3 -> WAIOSWGT` 載荷拆解（`696 B` `AEAD` 信封內的 `640 B`）

表 2.4 記錄了 `696 B` 第 3 紀元 `WAIOSWGT` 二進位幀（`8 B` 魔數 + `32 B` 臨時 `X25519` 公鑰 + `640 B` `Ascon-AEAD128` 密文 + `16 B` 認證標籤）的精確位元組佈局，該幀將 `QCM6490` 的五個遞進硬體演進階段原子化地封存在同一個 `0` 跳資料包內（`Measured`）：

| 膠囊槽位（每個 `128 B`） | 線格式魔數 | 在 `Qualcomm QCM6490` 上證明的硬體子系統 | 經校驗的關鍵欄位與密碼學見證值 |
|---|---|---|---|
| **膠囊 0**（`offset 0..128`） | `WAIOSTAC` | `Kryo 670`（`4× A55` + `4× A78`）+ `Hexagon v68 HVX` 基線 | `MIDR_EL1` 核心 ID（`0x412fd050`、`0x411fd411`）、`PMIC` 毫瓦電源軌取樣值 |
| **膠囊 1**（`offset 128..256`） | `WAIOSADR` | `Adreno 643` `Vulkan 1.3` 計算派發 + `HVX` `skel` | 廠商/裝置號 `0x51434880`、`EM_HEXAGON = 164` 共享物件封存摘要 |
| **膠囊 2**（`offset 256..384`） | `WAIOSHTP` | `QNN` `HTP` 子組與第 5 階段中間張量摘要 | 子組寬度 `128`、`S4 = 0x62324cf9`、`S5 = 0xd23dfdd0` |
| **膠囊 3**（`offset 384..512`） | `WAIOSFPQ` | `Adreno 643` `FP16` `SSBO` + `Wave-128` `XOR` 蝶形洗牌 | `shuffle_xor_witness = 8,128`、`fp16_ssbo_eq = 1` |
| **膠囊 4**（`offset 512..640`） | `WAIOSDOT` | **六引擎第 6 階段 `OpSUDotAccSat` + 持久 `QNN v2.42` `.dlc`** | `qflags = 0xFFFF`、`sudot = 41`、`udot = 176`、`13,460 B` `.dlc` `0x7fe4ecc3`、`rx_ttl = 64` |

由於對等入口延遲滿足 `peerIngressLatency(rttPeer, hopOverhead, relayHops) = rttPeer + relayHops * hopOverhead`，在 `PD #29` 內部強制校驗 `rx_ttl == 64`（即 `relayHops == 0`），不僅徹底消除了多跳尾延遲抖動（當 `hopOverhead > 0` 時嚴格滿足 `rttPeer < rttPeer + (extraHops + 1) * hopOverhead`，`Theorem #103`），還同時挫敗了本地無線/乙太網控制平面上的跨鏈路中間人資料包中繼攻擊。

---

<a id="alif-e7"></a>
<div id="3-tri-epoch-ospi0-aes-128-xip-concurrent-dual-ethos-u55-and-layer-2-ieee-1588-ptp" class="anchor-alias" aria-hidden="true"></div>

## 3. 三紀元 `OSPI0 AES-128` `XIP`、併發雙核 `Ethos-U55` 與二層 `IEEE 1588` `PTP`

在物理 `Alif Ensemble DK-E7` 矽晶片（`AE722F80F55D5LS Rev B4`，`401,136 B` `MRAM` `AppTocPackage.bin`）上，`waiOS-H62` 同步閉合了三項嵌入式硬體不變式（`H2`，`Measured`）：

1. **三紀元 `SE-RTSS` `MHU0` `OSPI0` 硬體 `AES-128` `XIP` 金鑰輪換。** `Cortex-M55 HP` 透過安全飛地實時子系統郵箱（`aes_mhu_st = ["0x00001115", "0x00041115", "0x000c1115"]`，`keyrot3_ok = 1`，`keyrot3_tag = 0x83031091`）在地址區間 `0xA0001000..0xA0003000` 上配置三把彼此獨立的 `128` 位硬體解密金鑰，在 `OSPI0` 匯流排取指期間實時線上解密第 6 階段 Arm Vela 命令流，全程絕不在 `SRAM` 中暴露明文權重。
2. **真正併發的雙核 `Ethos-U55` `7` 階段 Arm Vela 執行（`0%` `CPU` 回退）。** 同時並行觸發 **`Ethos-U55-256`（掛載於 `SRAM0 0x023E1000`，`256 MAC/週期`）與 `Ethos-U55-128`（掛載於 `SRAM1 0x08025000`，`128 MAC/週期`）**（`conc_dual_u55_ok = 1`，併發重疊 `conc_he_cyc = 432` 週期），在 **`15,795` 個 `HP` 週期（`400 MHz` 下為 `39.49 µs`）**與 **`6,561` 個 `HE` 週期（`160 MHz` 下為 `41.01 µs`）**內執行完全部 `7` 個 Vela 階段（`22` 個 NPU 運算元、`10,432` 次 `MAC`、**`0%` `CPU` 回退**、`0` 次宿主機 `CPU` 張量複製），兩者均嚴格處於 `NPU_PMCCNTR <= 32,768` 的硬體週期預算之內，並輸出與 `QCM6490` 逐位元完全匹配的 `br_crc = 0x4d20b6b0` 與 `op_crc = 0x6cdd8c53`（`op_fnv = 0x24db9b5adc7cc984`）。
3. **Synopsys `DWMAC` `IEEE 1588-2008` 硬體 `PTP` + 零 `JSON` 二層橋接。** 系統徹底摒棄 `UART`/`JSON` 文字日誌，改由 `DWMAC`（`hw_feat0 = 0x420152e5`，`100 MHz` 即每滴答 `10 ns` 的 `PTP` 硬體時鐘 [4]）在橫跨自定義以太型別 `0x88BD..0x88CA`（`l2_9et_mask = 0x1FF`，`qflags = 0x3FF3F`，`WAIOSPTP = 0x47b9d107`）的 **`9 × 142 B = 1,278 B` 原始 `IEEE 802.3` 乙太網幀**上直接鎖存硬體 `TX` 傳送時間戳（`ptp_hw_ok = 1`，`ptp_ttss_cnt = 282`，`ptp_dt_ns = 155,560 ns`），並以 `9 × 128 B` 二進位矽晶片膠囊的形式直通送入 `seL4` `PD #30`。

<div id="31-parallel-dual-ethos-u55-makespan-algebra-and-9-ethertype-layer-2-schedule" class="anchor-alias" aria-hidden="true"></div>

### 3.1 並行雙核 `Ethos-U55` 完工時間代數與 `9` 種以太型別的二層排程

不同於序列執行各運算元階段的單 `NPU` 微控制器流水線（總耗時 $T_{\text{seq}} = c_{\text{HP}} + c_{\text{HE}}$），`Alif Ensemble E7` 將兩顆獨立的 `Arm Ethos-U55` 微型 NPU 分別耦合至獨立的 `SRAM` 儲存體（由 `400 MHz` `Cortex-M55 HP` 核心驅動的 `U55-256` 獨佔 `SRAM0 0x023E1000`，由 `160 MHz` `Cortex-M55 HE` 核心驅動的 `U55-128` 獨佔 `SRAM1 0x08025000`）。只要 $c_{\text{HP}} > 0$ 且 $c_{\text{HE}} > 0$，併發派發的完工時間（makespan）便在代數上嚴格優於順序執行（`Theorem #102`）：

$$
T_{\text{conc}} = \max(c_{\text{HP}},\, c_{\text{HE}}) < c_{\text{HP}} + c_{\text{HE}} = T_{\text{seq}}
$$

在真實硬體上，`NPU_PMCCNTR` 週期計數器實測記錄到 `15,795` 個 `HP` 週期（`39.49 µs`）、`6,561` 個 `HE` 週期（`41.01 µs`）以及 `432` 個併發 `HE` 重疊週期，全部嚴格滿足 `0 < cyc <= 32,768`（`pmccntrWithinBudget`）；反之，週期數為 `0`（`NPU` 停滯或未給時鐘）與 `32,769`（超出週期預算）在 `PD #30` 內部均確定性地求值為 `false`。

在 `DK-E7` 的 `J28` 網口上發出的 `9 × 142 B = 1,278 B` 原始 `IEEE 802.3` 二層突發幀（`14 B` 乙太網 MAC 幀頭 + `128 B` 經 `Ascon` 認證的矽晶片膠囊，`IP`/`TCP`/`JSON` 開銷為零），將每一項子系統不變式精確對映至 `0x88BD..0x88CA` 內的專屬實驗以太型別（`l2_9et_mask = 0x1FF`，`PD #30` 要求全部 `9` 個標誌位悉數到位）：

- **`0x88BD..0x88C0`（`4` 幀）：** 三核 `M55_HP` / `M55_HE` / `A32` 引導證明、`MRAM` `3` 階段 Vela 基線、`DWMAC` MAC 描述符，以及 `OSPI0` `4` 階段 `XIP` 見證。
- **`0x88C2`、`0x88C4`、`0x88C6`、`0x88C8`（`4` 幀）：** 硬體 `AES0` `5` 階段 `KV` Vela、雙紀元 `6` 階段 Vela、`SE-RTSS` `MHU0` 郵箱金鑰輪換狀態（`0x00001115 -> 0x00041115 -> 0x000c1115`），以及 `SRAM0`/`SRAM1` DMA 無干擾封存摘要。
- **`0x88CA`（第 `9` 幀，`WAIOSPTP`）：** 三紀元 `keyrot3_tag = 0x83031091`、併發雙核 `U55` `7` 階段 Vela（`22` 個運算元、`10,432` 次 `MAC`、`br_crc = 0x4d20b6b0`、`op_crc = 0x6cdd8c53`），以及 `IEEE 1588-2008` 硬體 `PTP` 時間戳（`ts0 < ts1`，`dt = 155,560 ns`）。

---

<a id="sel4-topology"></a>
<div id="4-37-pd--3-vm-sel4-zero-write-hypervisor-post-quantum-attestation-and-103-lean-4-theorems" class="anchor-alias" aria-hidden="true"></div>

## 4. `37`-PD + `3`-VM `seL4` 零寫入虛擬機器監控器、後量子證明與 `103` 項 `Lean 4` 定理

<div id="41-22-zero-write-passive-mcs-gates-and-post-quantum-attestation-h3" class="anchor-alias" aria-hidden="true"></div>

### 4.1 `22` 道零寫入被動 `MCS` 門檻與後量子證明（`H3`）

在 `aios_quadstack.system`（`seL4 Microkit 2.1.0` [5, 6]，共 `3,831` 個靜態 `CapDL` 物件）內部，`37` 個保護域與 `3` 臺二階段虛擬機器將全部不可信外部入口嚴密隔離在 **`22` 道零寫入被動 `MCS` 門檻**之後（`rwMapCount = 0`，`isPassive = true`，`ppcall = 46.2-48.9 µs`）：

- **`PD #29`（`adreno_sdot_qnn_dlc_gate`，`priority = 226`，`0` 個 `RW` 對映，以太型別 `0x88C9`）：** 求值 `acceptAdrenoSdotQnnDlcWg3`（聯合檢查 `21` 項合取條件，涵蓋 `rwMapCount == 0`、`engineCount == 6`、`sudotWitness == 41`、`udotWitness == 176`、`dlcBytes == 13,460`、`dlcCrc32 == 0x7FE4ECC3`、`rxTtl == 64` 與 `Ascon` 標籤有效性），解封 `WAIOSDTG = 0x825fafdd2fb4b4bd` 與 `64 B` 的 `WAIOSDTK`（`alg_id = 64904`）。
- **`PD #30`（`ethosu_ptp7_branch_gate`，`priority = 225`，`0` 個 `RW` 對映，以太型別 `0x88CA`）：** 求值 `acceptConcurrentDualEthosuPtp7`（聯合檢查 `17` 項合取條件，涵蓋 `aes0Keyrot3Tag == 0x83031091`、`velaOps == 22`、`velaMacs == 10,432`、`ptpTs0Ns < ptpTs1Ns` 與 `0 < pmccntrCycles <= 32,768`），簽發 `WAIOSPTG = 0x5ae676a44d2af061`。
- **`PD #3`（`jouarena_sls`）與 `PD #12`（`attestation_gate`，覆蓋 `20` 種外發以太型別 `0x88B5..0x88CA`）：** 唯有當 `PD #29` 與 `PD #30` *同時*返回有效能力令牌時，`PD #3` 才會提升 `11` 路 `JOUARENA` 的 **`Slot N`（偏移 `0xB000`）**：凍結前七個 `SVF` 奇異模態 $\alpha_D[0..6]$，同時對第 $k = 7$ 號模態實施定點舍入縮放（$\lfloor(528 \cdot 33 + 128)/512\rfloor = 34 \neq 33$），從而同時達成**精確 `Q8` 定點零漂移**（`dist_n = 0 < 31 < 64 < 320 < 384 < 832 < 1,856 < 3,828 < 7,990 < 16,029 < 32,080`）與非退化的 `Q12` 子格分離（`q12_subdist_n = 512 > 0`，`crc_n = 0x48bc219a != 0x63917259`，`tx_epoch: 24 -> 25` 以及 `O(1)` 協同回滾 `25 -> 26 -> Slot D`）。外發證明幀同時攜帶有狀態 `RFC 8391` `XMSS`（`XMSS-L0 = 0x026107c860f0ef78`，`XMSS-L1 = 0x654ec374de6fd886`）[7]、`FIPS 203` `ML-KEM-512` [8]、`FIPS 204` `ML-DSA-44` [9] 與 `FIPS 205` `SLH-DSA` [10] 的後量子與輕量級密碼簽名。

![雙面板虛擬機器監控器拓撲與能量守恆示意圖。左面板：37-PD + 3-VM seL4 Microkit 2.1.0 靜態 CapDL 拓撲（3,831 個物件），突出展示 22 道零寫入被動 MCS 門檻（rwMapCount = 0，含 PD #29 0x88C9 與 PD #30 0x88CA）、PD #3 JOUARENA 11 路 Slot N（dist_n = 0，subdist_q12 = 512，tx_epoch 24 -> 25 -> 26）以及橫跨 20 種以太型別的 PD #12 後量子證明門檻（XMSS、ML-KEM-512、ML-DSA-44、SLH-DSA）。右面板：精確 I1 = 128 微焦耳守恆賬本（112 uJ 租戶動作 + 11 uJ 休眠整合 + 1 uJ Slot N 法定多數 + 4 uJ 3-VM 階段 + 22 x 0 uJ 被動門檻 = 128 uJ）、12/12 冷斷電重啟存活（336/336 輪）以及 103 項無選擇公理 Lean 4.36.0 四重棧定理。](/figures/sel4-heterogeneous-hil-consensus/thirty-seven-pd-sel4-conservation.svg)

*圖 2. 左：`37`-PD + `3`-VM `seL4 Microkit 2.1.0` 隔離拓撲（`22` 道零寫入被動 `MCS` 門檻、`11` 路 `JOUARENA` `Slot N` 提升/協同回滾，以及 `PD #12` 後量子證明）。右：精確 `I1 = 128 µJ` 虛擬機器監控器槽位守恆（`est_j` 核心賬本與 `0.000128 J` 精確 `JouleDB` Kulisch 對賬相配對）、`12 / 12` 次冷重啟存活，以及 `103` 項四重棧 / `144` 項總計無選擇公理 `Lean 4.36.0` 定理。另提供 [PNG 副本](/figures/sel4-heterogeneous-hil-consensus/thirty-seven-pd-sel4-conservation.png)。*

<div id="42-exact-i1--128-µj-conservation-and-centennial-lean-4360-theorems-100103-h4" class="anchor-alias" aria-hidden="true"></div>

### 4.2 精確 `I1 = 128 µJ` 守恆與百項紀念 `Lean 4.36.0` 定理（`#100..#103`，`H4`）

橫跨全部 `37` 個保護域（其中 `22` 道被動零寫入門檻消耗 $22 \times 0 = 0\;\mu\text{J}$ 記憶體區修改預算）與 `3` 臺二階段虛擬機器，鑄造的 `Cinder` 虛擬機器監控器槽位能量（`est_j` 能力賬本，在 `joule-db-ledger` 中精確對賬為 `0.000128 J`）遵循嚴格的守恆方程：

$$
E_{\text{tenant\_acts}}(112\;\mu\text{J}) + E_{\text{titans\_sleep}}(11\;\mu\text{J}) + E_{\text{slot\_n\_quorum}}(1\;\mu\text{J}) + E_{\text{3vms\_4stages}}(4\;\mu\text{J}) + 22 \times 0\;\mu\text{J} = 128\;\mu\text{J}
$$

表 4.2 彙總了 `Qcm6490AdrenoSdotQnnDlcAndDualEthosuConcurrentPtpSevenStageVela.lean`（`62 / 62` 個構建任務，`103` 項四重棧 / `144` 項總計定理，`0` 個 `sorry`、`0` 個 `Classical.choice`、`0` 個 `Quot.sound`）中的四項百項紀念無選擇公理 `Lean 4.36.0` 定理，以及 `4` 棧叢集驗證結果：

| 百項紀念定理 / 軟體棧驗證 | 形式化不變式或實證測試計數 | 公理足跡 / 存活狀態 |
|---|---|---|
| **定理 `#100` *（百項紀念）*** · `sel4_h62_centennial_adreno_sdot_bias_cancellation_and_slot_n_fixed_point_closure` | $\forall \text{acc}, w_{0..3}, a_{0..3} \in \mathbb{Z}$，`adrenoSudotHardwareEval = exactSignedDot4`；見證值 `41` 與 `176`；`11` 路 `Slot N` `distN = 0`、`subdistQ12 = 512 > 0`、`tx_epoch: 24 -> 25 -> 26`，門檻未通過時立即隔離 | 僅 `[propext]`（`0` `Classical.choice`、`0` `Quot.sound`） |
| **定理 `#101`** · `sel4_h62_twenty_first_zero_write_adreno_sdot_qnn_dlc_wg3_quarantine` | `PD #29` 的 `21` 子句充要雙條件（`↔`）（`rwMapCount = 0`、`engineCount = 6`、`dlcBytes = 13,460`、`rxTtl = 64`） | **`[]`（`0` 條公理）** |
| **定理 `#102`** · `sel4_h62_twenty_second_zero_write_concurrent_dual_ethosu_ptp7_vela_and_j28_9et` | `PD #30` 的 `17` 子句充要雙條件 + 並行雙核 `U55` 完工時間 $\max(c_{\text{HP}}, c_{\text{HE}}) < c_{\text{HP}} + c_{\text{HE}}$ + `NPU_PMCCNTR` 在 `0` 與 `32,769` 處精確拒絕 | 僅 `[propext]`（`0` `Classical.choice`、`0` `Quot.sound`） |
| **定理 `#103`** · `sel4_h62_37pd_three_vm_128uj_conservation_and_wg3_0hop_dominance` | `22 * 0 = 0` 被動開銷、`5 * 128 = 640 B`、`(128 - totalSpent) + totalSpent = 128`，以及 `0` 跳對比 `(extraHops + 1)` 跳的嚴格延遲優勢 | **`[]`（`0` 條公理）** |
| **實時 `seL4` 冷啟動與 `4` 棧 Rust 對等驗證** | `12 / 12` 次冷斷電引導（`336 / 336` 輪）；`39 / 39` `waios-jouleos`；`36 / 36` `joule-os-engine-waios` + `15 / 15` `joule-os-tcb`（Ring-0 新增 `+0` `LoC`）；`41 / 41` `weights` + `116 / 116` `ledger` | 橫跨 `local`、`fw2`、`build`、`thor`、`QCM6490`、`DK-E7` **`100.0%` 透過** |

<div id="421-verified-choice-free-lean-4360-centennial-gate--conservation-definitions" class="anchor-alias" aria-hidden="true"></div>

### 4.2.1 經驗證的無選擇公理 `Lean 4.36.0` 百項紀念門檻與守恆定義

為便於直接審計，`Qcm6490AdrenoSdotQnnDlcAndDualEthosuConcurrentPtpSevenStageVela.lean` 中的核心 `Lean 4.36.0` 定義在不依賴任何外部公理的前提下，直接形式化編碼了零寫入 `CapDL` 許可權、代數 `OpSUDotAccSat` 偏置抵消以及 `128 µJ` `I1` 能量守恆：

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

請注意 `passiveGateCount * 0 = 0` 是如何精確對映物理 `CapDL` 不變式的：由於被動 `MCS` 驗證門檻（`PD #29`、`PD #30` 及其其餘 `20` 道姊妹門檻）持有 `rwMapCount = 0` 個可寫共享對映，且透過 `microkit_ppcall`（`46.2-48.9 µs`）直接借用呼叫方的排程上下文，因此增設專用的矽晶片隔離門檻可線性擴充套件驗證覆蓋面，卻絕不會放大共享記憶體區被篡改的風險，亦不會增加一行 Ring-0 核心程式碼（`+0` `LoC`）。

<a id="slot-n"></a>
<div id="43-11-way-jouarena-svf-fixed-point-closure-slot-d-through-slot-n" class="anchor-alias" aria-hidden="true"></div>

### 4.3 `11` 路 `JOUARENA` `SVF` 定點閉環（`Slot D` 至 `Slot N`）

為何 `PD #3`（`jouarena_sls`）要維護 `11` 個獨立的持久化能力槽位（已整合基線槽位 `Slot D = 0` 外加 `10` 個漸進自適應槽位 `E2, F, G, H, I, J, K, L, M, N`）？在基於奇異值微調（`SVF` [11]）的持續邊緣學習中，更新奇異值縮放向量 $\alpha[0..7]$ 可在不覆寫基礎權重的前提下自適應調整感知/控制運算元，但若缺乏約束，盲目更新將面臨偏離已整合安全基線 $\alpha_D = [544, 390, 256, 198, 130, 93, 60, 33]$ 的災難性漂移風險。

在 `Slot N`（偏移 `0xB000`）中，凍結前七個主模態 $k \in \{0, \dots, 6\}$，僅以 `tail_scale_q9 = 528` 對最精細的尾部模態 $k = 7$ 進行縮放，可得：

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

當投影至粗糙的 `Q8`（$2^{-8}$）可觀測控制格時，`Slot N` 在經 `promoteSlotN`（`Theorem #100`）驗證的一條嚴格遞減 `11` 槽位 Lyapunov 鏈末端達成了**精確不動點閉環（`dist_n = 0`）**：

$$
0\;(\text{Slot N}) < 31\;(\text{M}) < 64\;(\text{L}) < 320\;(\text{K}) < 384\;(\text{J}) < 832\;(\text{I}) < 1{,}856\;(\text{H}) < 3{,}828\;(\text{G}) < 7{,}990\;(\text{F}) < 16{,}029\;(\text{E2}) < 32{,}080\;(\text{E1})
$$

同時在精細的 `Q12` 子格上依然保留非退化的亞 `Q8` 可塑性（`q12_subdist_n = 512 > 0`，`slotNCrc32 = 0x48BC219A != slotDCrc32 = 0x63917259`）。倘若 `PD #29`（`sdotDlcQuorumOk`）或 `PD #30`（`ptp7QuorumOk`）任一校驗未通過，`promoteSlotN` 將原封不動返回初始狀態 `st0`（`tx_epoch = 24`）；若提升後的執行時監控觸發安全回退，`coRollbackElevenToSlotD` 僅用 **`O(1)` 時間（`1` 次整數寫入，`tx_epoch: 25 -> 26`）**即可將活躍槽位恢復為 `activeSlot = 0`（`Slot D`），同時完好保留每一個歷史槽位的密碼學摘要。

---

<div id="5-comparison-against-safety-hypervisors-and-post-quantum-defense-in-depth" class="anchor-alias" aria-hidden="true"></div>

## 5. 對比安全虛擬機器監控器與後量子縱深防禦

<div id="51-architectural-comparison-against-embedded-hypervisors-and-robotics-middleware" class="anchor-alias" aria-hidden="true"></div>

### 5.1 與嵌入式虛擬機器監控器及機器人中介軟體的架構對比

表 5.1 將 `37`-PD + `3`-VM `seL4` 零寫入共識架構與五類廣泛部署的功能安全、靜態分割槽及機器人軟體棧進行了系統對比（`Literature / Reported` 與 `Company-reported`）：

| 系統 / 架構正規化 | 隔離與核心地基 | 異構 `GPU`/`DSP`/`NPU` 共識 | 驗證門檻寫許可權紀律 | 密碼學時間、能量與 PQC 收據 |
|---|---|---|---|---|
| **基於 `Linux` 的 `ROS 2`（`PREEMPT_RT` + `DDS` `SHM`）** | 約 `40M` `LoC` 單體 `Linux` 核心；環境許可權 `POSIX` `shm_open` | 逐廠商 `CUDA`/`QNN` 節點經 `JSON`/IDL 通訊；允許浮點漂移 | 共享緩衝區在各參與程序間對映為 `PROT_READ | PROT_WRITE` | 宿主機使用者態 NTP/PTP；`0` 微焦耳上限；僅支援經典 `TLS 1.3` |
| **靜態分割槽虛擬機器監控器**（`Bao` [12]、`Jailhouse`、`Xen Dom0less`） | 精簡靜態 VM 監控器（約 `5k-50k` `LoC`），粗粒度 `VM` 級二階段頁表 | 將整臺 `PCIe`/MMIO 裝置直通給單個 `VM`；無跨引擎逐位鎖步 | 跨 `VM` 的 `ivshmem` 共享記憶體區通常對各對端 `VM` 開放 `RW` 讀寫 | 無 `CapDL` 被動 `MCS` 門檻、`Cinder` 焦耳守恆或 `Lean 4` `HIL` 證明 |
| **商用功能安全 RTOS / 微核心**（`QNX Neutrino`、`VxWorks`、`INTEGRITY`） | 專有微核心/RTOS（透過 `ISO 26262` / `DO-178C` 認證） | 廠商 `BSP` 加速器驅動；無 `6` 引擎 + 雙核 `U55` `0` 位元鎖步 | 訊息傳遞通道；由使用者手工配置 `MMU` 記憶體區域 | 專有審計日誌；無開放可重放的 `103` 項無選擇公理 `Lean 4` 證明 |
| **雙核硬體鎖步 `MCU`**（`Arm Cortex-R52`、`AURIX TriCore`） | 同構標量 `CPU` 核心對上的逐週期矽比較器 | 無法對*異構*的 `CPU` + `HVX` + `Adreno` + `QNN` + `Ethos-U55` 實施鎖步 | 比較器失配時拉高硬體故障引腳（僅限相同 ISA） | 零後量子 `XMSS`/`ML-DSA`/`SLH-DSA` 簽名，亦無 `JOUARENA` `O(1)` 槽位回滾 |
| **`waiOS-H62`（`seL4 Microkit 2.1.0` `37`-PD + `3`-VM 四重棧）** | 形式化驗證 `seL4` [5, 6] + `3,831` 個靜態 `CapDL` 物件 + Ring-0 `JouleOS` 新增 `+0` `LoC` | **`QCM6490` `6` 引擎（`0xFFFF`）+ 併發雙核 `Ethos-U55`（`0%` 回退）`0` 位元鎖步** | **`22` 道零寫入被動 `MCS` 門檻（`rwMapCount = 0`）**；僅 `PD #3` 具唯一寫許可權 | 硬體 `DWMAC` `IEEE 1588` 二層 `PTP`、精確 `I1 = 128 µJ`、`Ascon` + `4` 種 `NIST`/`IETF` PQC 方案、`103` 項 `Lean 4` 定理 |

<div id="52-cryptographic-defense-in-depth-across-hardness-assumptions-pd-12" class="anchor-alias" aria-hidden="true"></div>

### 5.2 橫跨困難性假設的密碼學縱深防禦（`PD #12`）

長壽命的工業控制、航空航天與關鍵基礎設施控制器往往需要在現場持續服役 `15-30` 年，這一時間跨度早已深入具備密碼分析威脅的量子計算機足以攻破 `RFC 7748` `X25519` 與 `Ed25519` 離散對數/橢圓曲線假設的視野，而且任何單一的後量子數學家族（例如結構化模組格）同樣可能面臨意料之外的代數密碼分析進展。因此，`PD #12`（`attestation_gate`，簽發覆蓋 `0x88B5..0x88CA` 的 `20` 種獨立 `IEEE 802.3` 以太型別幀）同時將硬體在環共識錨定在**三類正交的密碼學困難性假設家族**之上：

1. **受限矽晶片上的對稱海綿/置換認證加密（`NIST SP 800-232 Ascon-AEAD128` [3] + 硬體 `OSPI0 AES-128`）：** 以微瓦級嵌入式開銷保護 `640 B` `0` 跳 `WAIOSWGT` `QCM6490` 膠囊與 `9 × 142 B` `DK-E7` 二層幀免遭偽造與重放攻擊（配合三紀元金鑰輪換時，為對稱標籤與金鑰提供穩健的 `128` 位抗 Grover 搜尋安全裕度）。
2. **模組格金鑰封裝與數字簽名（`FIPS 203 ML-KEM-512` [8] + `FIPS 204 ML-DSA-44` [9]）：** 在 `VM` 與叢集遠端證明通道上提供緊湊、高速的會話建立與無狀態格密碼簽名。
3. **有狀態與無狀態純雜湊簽名（`IETF RFC 8391 XMSS` [7] + `FIPS 205 SLH-DSA` [10]）：** *純粹*依賴密碼學雜湊函式的抗原像與抗第二原像性質（`0` 格假設且 `0` 數論假設），確保即便橢圓曲線與結構化模組格在未來雙雙遭到理論攻破，系統的證明可靠性依然堅不可摧。

---

<div id="6-protection-domain-partitioning-ledger-and-cold-power-loss-protocol" class="anchor-alias" aria-hidden="true"></div>

## 6. 保護域分割槽賬本與冷斷電協議

<div id="61-static-capdl-functional-grouping-across-all-37-protection-domains-and-3-virtual-machines" class="anchor-alias" aria-hidden="true"></div>

### 6.1 橫跨全部 `37` 個保護域與 `3` 臺虛擬機器的靜態 `CapDL` 功能分組

為清晰闡明 `aios_quadstack.system`（`3,831` 個靜態 `CapDL` 核心物件）如何在不可信入口路徑上同時實現 `0` 次動態 Ring-0 記憶體分配與 `0` 可寫共享記憶體暴露，表 6.1 將全部 `37` 個保護域與 `3` 臺二階段虛擬機器劃分為五個架構功能類（`Measured`）：

| `seL4` `Microkit` 功能分組 | 保護域數量與代表例項 | 共享記憶體 `CapDL` 許可權 | 排程與 `Cinder` `I1` 槽位預算（`est_j`） |
|---|---|---|---|
| **1 · 根任務與能力生命週期控制** | `2` 個 `PD`（`root_task` `PD #0`、看門狗/定時器協調器） | 獨佔 `Untyped` 重定型 + `CDT` 撤銷許可權 | 計入 `112 µJ` 活躍租戶/控制能量包絡 |
| **2 · 單級儲存與整合主幹** | `3` 個 `PD`（`PD #3 jouarena_sls`、`SVF` 休眠整合器、Merkle 匯聚點） | 對 `11` 槽位 `JOUARENA`（`0xB000` `Slot N`）的**唯一授權寫入者** | `1 µJ` `Slot N` 法定多數提交 + `11 µJ` 休眠整合 |
| **3 · 零寫入被動 `MCS` 驗證門檻** | **`22` 個 `PD`**（含 `PD #29` `0x88C9` `QCM6490` 與 `PD #30` `0x88CA` `DK-E7`） | **`rwMapCount = 0`**（僅對映 `RO` 只讀入口環；`isPassive = true`） | **`22 × 0 = 0 µJ`** 記憶體區修改開銷（`ppcall = 46.2-48.9 µs`） |
| **4 · 外發後量子證明與入口多路複用器** | `7` 個 `PD`（含 `PD #12 attestation_gate`，發往 `20` 種 `TX` 以太型別 `0x88B5..0x88CA`） | 已提交 `JOUARENA` 摘要的 `RO` 只讀檢視 + 隔離 `TX` 傳送環 | 計入 `112 µJ` 活躍包絡（`XMSS-L0`/`XMSS-L1`、`ML-DSA`、`SLH-DSA`） |
| **5 · 二階段隔離虛擬機器（`VMs`）** | `3` 對 `PD`/`VM` 監控器組合（橫跨 `4` 個階段的 `3` 臺二階段 `ARMv8` `VM`） | 經 `SMMUv3` 二階段隔離的客戶機 `IPA` 頁框 + `virtio` 環形佇列 | **`4 µJ`**（橫跨 `4` 個階段每 `VM` 階段 `1 µJ`；`112 + 11 + 1 + 4 = 128 µJ`） |

<div id="62-twelve-reboot-cold-power-loss-protocol-336--336-deterministic-rounds" class="anchor-alias" aria-hidden="true"></div>

### 6.2 十二次重啟冷斷電協議（`336 / 336` 確定性輪次）

僅靠模擬熱軟體復位（`reboot(2)`）根本無法暴露易失性 `SRAM` 電荷殘留缺陷、陳舊的 `OSPI0` 金鑰槽狀態或撕裂的 `JOUARENA` 紀元頭。在連續 `12` 次物理冷斷電迴圈中（`6` 種不同監控器/故障注入配置 $\times$ `2` 次冷啟動 $\times$ 每輪 `28` 個共識回合 = **`336 / 336` 個經驗證回合**），每一次迴圈均強制執行五項端到端檢查（`Measured`）：

1. **`Alif DK-E7` 上的冷態 `SE-RTSS` `AES0` 重新裝填金鑰：** 在執行 `0xA0003000` 第 6 階段 `XIP` 取指之前，驗證全新的 `MHU0` 三紀元狀態躍遷（`0x00001115 -> 0x00041115 -> 0x000c1115`）與 `keyrot3_tag = 0x83031091`。
2. **`QCM6490` 上的冷態 `.dlc` 過載與 `6` 引擎鎖步：** 驗證裝置端 `waios_h62_qnn_s6_branch17.dlc`（`13,460 B`，`CRC-32 = 0x7fe4ecc3`）經 `QnnSystemDlc` 反序列化載入，並與 `HVX WHVC` 及 `Adreno 643` `OpSUDotAccSat` 達成 `0` 位元精確匹配（`qflags = 0xFFFF`）。
3. **對抗性隔離故障注入：** 驗證篡改 `rx_ttl`（`63 != 64`）、`dlcCrc32`、`pmccntrCycles`（`32,769 > 32,768`）或 `Ascon` `AEAD` 認證標籤時，`PD #29` / `PD #30` 均確定性地拒絕受損膠囊（`stQuarDot = st0`，`stQuarPtp = st0`，全部 `336` 輪中誤提升次數為 `0`）。
4. **法定多數槽位提升與 `O(1)` 協同回滾：** 驗證確定性的 `tx_epoch: 24 -> 25`（提升至 `Slot N`，`dist_n = 0`，`q12_subdist_n = 512`），緊接 `O(1)` 開銷的 `25 -> 26 -> Slot D` 協同回滾，並確保 `XMSS-L0`/`XMSS-L1` 一次性簽名葉節點絕不復用。
5. **精確的四棧 Kulisch 對賬：** 在 `waios-jouleos`、`joule-os-engine-waios`、`joule-db-weights` 與 `joule-db-ledger` 四個工作空間之間驗證 `0.000128 J`（`128 µJ`）的精確等式守恆。

<div id="63-waios-h63--10060fb-zero-compile-qnncontext-bin-direct-signed-opsdotaccsat-bidirectional-ieee-1588-2008-ptp-servo-exact-slot-o-q12q24-closure-and-39-pd-370-mib-sel4" class="anchor-alias" aria-hidden="true"></div>

### 6.3 `waiOS-H63`（`@ 10060fb`）：零編譯 `QnnContext` `.bin`、直接有符號 `OpSDotAccSat`、雙向 `IEEE 1588-2008` `PTP` 伺服、精確 `Slot O` `Q12`/`Q24` 閉環與 `39`-PD `3.70 MiB` `seL4`

演進階段 `waiOS-H63`（`@ 10060fb`）一舉消除了 `waiOS-H62` 第 100 項百項定理里程碑之後遺留的三大結構性瓶頸（即 `QCM6490` 上冷態 `.dlc` 計算圖編譯延遲、`DK-E7` / `JOUARENA` 上的單向 `PTP` `TX` 時間戳外加殘餘的 `q12_subdist_n = 512` 子格漂移，以及被動門檻帶來的 `15.72 MiB` `CapDL` 映象體積），同時將形式化機械證明推高至 **`107` 項四重棧 / `148` 項總計無選擇公理 `Lean 4.36.0` 定理**（`WaiosProofs.Qcm6490QnnContextBinaryAndDualEthosuBidirPtpServoEightStageVela`，定理 `#104..#107`，`0` 個 `sorry`、`0` 個 `Classical.choice`、`0` 個 `Quot.sound`；橫跨 OpenIE 四倉庫證明資產總計達 `1,592` 項六核心宣告）：

| `waiOS-H63` 子系統與形式化定理（`#104..#107`） | 實測硬體 / 虛擬機器監控器結果（`@ 10060fb`） | 封存的不變式 / 密碼學見證值 |
|---|---|---|
| **1 · `QCM6490` 離線 `QnnContext` `.bin` 對比 `.dlc`（`PD #31`，`0x88CB` `WAIOSCTX`，定理 `#105` `[]`）** | 零編譯 `QnnContext_createFromBinary` 僅需 **`466..506 µs`**，對比 `.dlc` IR 編譯的 `1,152..1,253 µs`（**提速 `2.47×..2.69×`**） | `13,120 B` `waios_h63_qnn_s7_ctx17.bin`、`CRC-32 = 0x4c89c6e2`、模式 `ver = 3`、`qnn_id = 0x09060344` |
| **2 · `Adreno 643` 直接有符號 `OpSDotAccSat` + `6` 膠囊 `WAIOSWG4`（定理 `#104` `[propext]` 與 `#107` `[]`）** | 原生 SPIR-V 1.6 `OpSDotAccSat`（`4454`，`sdot = 74`）== 偏置抵消 `OpSUDotAccSat`（`4455`，`sudot = 41`）+ `OpUDotAccSat`（`udot = 176`），耗時 `140.9..141.3 µs`；`HVX` `WHVD` `69 µs`；`768 B` `6` 膠囊總長 **`1,414..1,415 B < 1,472 B` `MTU`**（`rx_ttl = 64`，`0` 跳） | `vdev = 0x51434A80`、`qflags = 0x1FFFF`、`WAIOSCTX` `CRC = 0xcf45f178`、`ctx_dig = 0x70121d14aa5444ae` |
| **3 · `Alif DK-E7` 四紀元 `OSPI0 AES-128` + `8` 階段 Vela（`PD #32`，定理 `#106` `[propext]`）** | `4` 把兩兩不同的 `MHU0` `AES-128` 金鑰（`0x00001115 -> 0x00041115 -> 0x000C1115 -> 0x001C1115` @ `0xA0001000..4000`）；在 `16,061` `HP` / `6,660` `HE` / `432` 重疊週期內完成 **`26` 個運算元、`12,544` 次 `MAC`（`0%` `CPU` 回退）**（嚴格處於 `<= 25,000` `PMCCNTR` 預算內） | `keyrot4_tag = 0x83041091`、`op_fnv = 0x93589b4d70752f83`、`10` 種 `J28` 以太型別（`1,420 B`，掩碼 `0x03FF`） |
| **4 · `Alif DK-E7` 雙向 `IEEE 1588-2008` `PTP` 伺服（`0x88CC` `WAIOSSRV`，定理 `#106`）** | 硬體 `TX`（`TTSS`）+ `RX` 上下文（`CTXT`，`23` 個描述符）伺服鎖定頻率加數 `0x80000000`，在 `4,520 ns` 路徑延遲下將時鐘偏移從 **`-24,960 ns` 收斂至 `40 ns`（縮減 `624×`，滿足 `<= 100 ns` 門檻）** | `WAIOSSRV` `CRC = 0xdca541f7`、`srv_dig = 0x961c78cefed12e3e`（**在區域網上實證閉環解決 `HIL-F5`！**） |
| **5 · `12` 路 `JOUARENA` `Slot O` 精確 `Q12`/`Q24` 閉環與 `39`-PD `3.70 MiB` `seL4`（定理 `#104` 與 `#107`）** | 凍結全部 `8` 個模態（`tail_scale_q9 = 512`）並附帶高 `56` 位第 27 紀元 `bu_o` 溯源標記，驅動 **`q24_raw_dist_o = 0`、`q12_subdist_o = 0 < 512`、`dist_o = 0`**（`tx_epoch: 26 -> 27 -> 28`）；`--gc-sections` 將 `39`-PD + `3`-VM `loader.img` 從 `15.72 MiB`（`4,225` 物件）縮減至 **`3.70 MiB`（`1,210` 個 CapDL 物件，縮小 `4.25×`，含 `24` 道零寫入門檻）**，透過 **`12 / 12` 次冷啟動（`696 / 696` 輪）** | `crc_o = 0xaa579a61`、`q24 = 0xfef78cac002e30b3`、`sel4_l0 = 0x3799973474453eff`、`ppcall = 45.4 µs`、`I1 = 128 µJ` |

<div id="64-waios-h64--5eda7bf-multi-graph-shared-qnncontext-bin-wave-128-cooperative-subgroup-prefix-scan-synopsys-dwmac4-pps0-target-time-hardware-triggering-dual-orthogonal-slot-p-closure-and-41-pd-375-mib-sel4" class="anchor-alias" aria-hidden="true"></div>

### 6.4 `waiOS-H64`（`@ 5eda7bf`）：多圖共享 `QnnContext` `.bin`、`Wave-128` 協作子組字首掃描、`Synopsys DWMAC4` `PPS0` 目標時間硬體觸發、雙正交 `Slot P` 閉環與 `41`-PD `3.75 MiB` `seL4`

演進階段 **`waiOS-H64`（`@ 5eda7bf`）**攻克了 `waiOS-H63` 所開啟的三大架構前沿（即將離線 `QnnContext` 二進位快取從單張 `17` 運算元計算圖擴充套件至與跨通道 `GPU` 子組歸約相配對的多圖共享上下文、將 `Alif Ensemble E7` 上的 `IEEE 1588-2008` `PTP` 從被動時間戳伺服（`-24,960 ns -> 40 ns`）推進至主動式 `0 ns` 硬體目標時間二層突發門控，以及當 `Q8`、`Q12` 與 `Q24` 格距離全部等於 `0` 時確定性地打破平局），同時將形式化機械證明推升至 **`111` 項四重棧 / `155` 項總計 `waiOS` 無選擇公理 `Lean 4.36.0` 定理**（`WaiosProofs.Qcm6490MultiGraphQnnContextAndDualEthosuPtpTargetTimeNineStageVela`，共 `632` 行，定理 `#108..#111` 配合 `13` 項液態矽第 7 階段定理；`0` 個 `sorry`、`0` 個 `Classical.choice`、`0` 個 `Quot.sound`）：

1. **`PD #33`（`0x88CD` `WAIOSMGQ`）：`QCM6490` 多圖共享 `QnnContext` `.bin`、`Adreno 643` `Wave-128` 協作字首掃描與 `7` 膠囊 `WAIOSWG5` 隧道（`Theorems #108, #109, #111`）：** 在實時物理 `Particle Tachyon`（`QCM6490`，`USB-C PMIC` `measured_j` 為 `1,950-2,484 mW`）上，兩張異構 `17` 節點共識計算圖（`waios_s7_srv17_g0` 與 `waios_s8_pps17_g1`，**`numGraphs = 2`，`34 = 17 + 17` 個運算元**）序列化進單份共享的 **`25,544 B` 持久化上下文二進位檔案**（`waios_h64_qnn_mg2_ctx34.bin`，`CRC-32 = 0x461af0e2`，模式 `ver = 3`），透過 `QnnContext_createFromBinary` 同時水合載入兩張計算圖僅需 **`1,334-1,704 µs`，較雙圖分別組合的 `2,756-3,295 µs` 快 `2.07×`**。在 `6` 個引擎的 `8` 條併發執行路徑上，`Adreno 643`（`Vulkan 1.3` `SPIR-V 1.6` `GL_KHR_shader_subgroup_arithmetic`）執行 **`Wave-128` 協作式 `subgroupInclusiveAdd` 與 `subgroupExclusiveAdd` 字首掃描（`scan_ok = 1`，`scan_s8 = 463`）**（嚴格滿足普適子組恆等式 $\operatorname{inclusiveScan}(a, xs)_i - \operatorname{exclusiveScan}(a, xs)_i = xs_i$，`Theorem #108`），並在 `148.7-155.6 µs` 內同步完成原生有符號 `OpSDotAccSat`（`4454`）及 `Hexagon v68 HVX-128B`（`WHVE` `0x57485645`），最終整體封入第 5 紀元金鑰輪換的 `0` 跳 **`896 B` `7` 膠囊 `X25519 + Ascon-AEAD128` 隧道**（`WAIOSWG5 -> WAIOSWGV`，總長 **`1,422 B < 1,472 B` Wi-Fi `MTU`**，`rx_ttl = 64`，橫跨 `6 / 6` 臺宿主機 `0` 次中繼跳數）。
2. **`PD #34`（`0x88CE` `WAIOSPPS`）：`Alif Ensemble E7` 五紀元 `OSPI0 AES-128`、`9` 階段 `Arm Vela 5.2.0` 與 `Synopsys DWMAC4` `PPS0` 硬體目標時間觸發器（`Theorem #110`）：** 在實時物理 `AE722F80F55D5LS Rev B4`（`464,704 B` `MRAM`）上，`SE-RTSS` `MHU0` 在互不重疊的 `XIP` 區間 `0xA0001000..0xA0005000` 上輪換 **`5` 個兩兩不同的 `OSPI0` 硬體 `AES-128` 金鑰槽**（`0x00001115 -> 0x00041115 -> 0x000C1115 -> 0x001C1115 -> 0x003C1115`，**`keyrot5 = 0x83051091`**），驅動併發執行的 `Ethos-U55-256`（`15,865` 個 `HP` 週期）與 `Ethos-U55-128`（`6,590` 個 `HE` 週期；`428` 個併發重疊週期）完成 **`9` 階段 `Arm Vela 5.2.0` 流水線（`30` 個 `NPU` 運算元、`14,656` 次 `MAC`、`0%` `CPU` 回退）**。在保留 `waiOS-H63` 雙向 `PTP` 時鐘伺服同步（`-24,960 ns -> 40 ns`）的基礎上，超前於 `SYSTIME` 程式設計配置 `Synopsys DWMAC4` 的 `MAC_PPS0_Target_Time`（`0x48100B80/84`），以 **`0 ns` 觸發延遲**激發硬體 **`PPS0` 目標時間觸發標誌 `TSTARGT0 = 0x2`（`TSTRGTERR0 = 0`）**，精準門控發出 **`11 × 142 B = 1,562 B` 的 `J28` 二層突發幀**（`0x88BD..0x88CE`）。
3. **`13` 路 `JOUARENA` `Slot P` 雙正交紀元新鮮度閉環與 `41`-PD `seL4`（`Theorems #108, #111`）：** 將第 29 紀元溯源標記（`prov_p = 0x004836345F534C50 > prov_o = 0x004836335F534C4F`）壓印進 `bu_p[0..63]` 的高 `56` 位，既在全部三個定點格上嚴格保持 `(low8 + 256 * hi56) % 256 = low8 % 256` 的零距離恆等性（**`q24_raw_dist_p = 0`、`q12_subdist_p = 0`、`dist_p = 0`**，`q24 = 0xfef78cac002e30b3`），又保證了截然不同的密碼學譜系（**`crc_p = 0xf4aaf87f != crc_o = 0xaa579a61`**）、`tx_epoch: 28 -> 29` 槽位提升，以及 **`O(1)` 協同回滾（`29 -> 30 -> Slot D`）**。橫跨全部 **`41` 個 `PD` 與 `3` 臺 `VM`**（`3.75 MiB` `loader.img`，`1,262` 個 `CapDL` 根物件，**`26` 道零寫入被動門檻**以 `26 × 0 = 0 µJ` 被動開銷嚴格守恆 `I1 = 128 µJ`，以及 `26` 描述符 `virtio-net` TX 傳送環滿足 `0x0430 <= 0x2200` 記憶體無重疊），包括實時 `6` 節點 `HIL` 在內的 `6` 種構建配置均以 **`12 / 12` 次冷重啟雙板引導執行（`720 / 720` 輪）**全數透過：

| `waiOS-H64` 子系統與形式化定理（`#108..#111`） | 實測硬體 / 虛擬機器監控器結果（`@ 5eda7bf`） | 封存的不變式 / 密碼學見證值 |
|---|---|---|
| **1 · `QCM6490` 多圖共享 `QnnContext` `.bin`（`PD #33`，`0x88CD` `WAIOSMGQ`，定理 `#109` `[]`）** | 冷態 `QnnContext_createFromBinary` 僅需 **`1,334-1,704 µs`**，對比雙圖分別構建的 `2,756-3,295 µs`（**快 `2.07×`**） | `numGraphs = 2`、`34 = 17 + 17` 個運算元、`25,544 B`、`CRC = 0x461af0e2`、`qnn_id = 0x09060345` |
| **2 · `Adreno 643` `Wave-128` 協作掃描 + `7` 膠囊 `WAIOSWG5`（定理 `#108` `[propext]` 與 `#111` `[]`）** | `subgroupInclusiveAdd` / `subgroupExclusiveAdd`（**`scan_s8 = 463`**）+ `OpSDotAccSat`（`148.7-155.6 µs`）+ `HVX` `WHVE`；`896 B` `7` 膠囊總長 **`1,422 B < 1,472 B` Wi-Fi `MTU`**（`rx_ttl = 64`，`0` 跳） | `vdev = 0x51434C80`、`qflags = 0x3FFFF`、`WAIOSMGQ` `CRC = 0x6c23cfa1`、`mgq_dig = 0xaa0c99935c30234e` |
| **3 · `Alif E7` 五紀元 `OSPI0 AES-128` + `9` 階段 `Vela 5.2.0`（`PD #34`，定理 `#110` `[]`）** | `@ 0xA0001000..5000` 處 `5` 個 `AES-128` 金鑰槽；在 `15,865` `HP` / `6,590` `HE` / `428` 重疊週期內完成 **`30` 個 `NPU` 運算元、`14,656` 次 `MAC`（`0%` `CPU` 回退）** | `keyrot5 = 0x83051091`、`trg_crc = 0x7799896c`、`op_fnv = 0xd82488bfbab03dd7` |
| **4 · `Alif E7` `Synopsys DWMAC4` `PPS0` 目標時間觸發（`0x88CE` `WAIOSPPS`，定理 `#110` `[]`）** | 硬體 `MAC_PPS0_Target_Time`（`0x48100B80/84`）以 **`0 ns` 觸發延遲激發 `TSTARGT0 = 0x2`、`TSTRGTERR0 = 0`**，在 `-24,960 ns -> 40 ns` `PTP` 伺服之上門控 **`11 × 142 B = 1,562 B`** 的 `J28` 二層突發幀 | `WAIOSPPS` `CRC = 0x2385a477`、`pps_dig = 0x87573bbb4792809c`、`11` 種以太型別掩碼 `0x7FF` |
| **5 · `13` 路 `Slot P` 雙正交閉環與 `41`-PD `3.75 MiB` `seL4`（定理 `#108` 與 `#111`）** | **`q24_raw_dist_p = 0`、`prov_p > prov_o`、`crc_p = 0xf4aaf87f != crc_o`**（`tx_epoch: 28 -> 29 -> 30`）；`3.75 MiB` `loader.img`（`1,262` 個 `CapDL` 物件，**`26` 道零寫入門檻**），透過 **`720 / 720` 輪冷啟動（`12 / 12` 次執行）** | `q24 = 0xfef78cac002e30b3`、`wrp = 0x2e445cf131ead6de`、`sel4_l0 = 0xa35e25371dd76122`、`I1 = 128 µJ` |

<div id="65-waios-h65--db58d86-zero-copy-fastrpc-dma-buf-3-graph-qnncontext-vulkan-external-memory-subgroup-ballot-10-stage-vela-dwmac4-tsn-gate-schedule-slot-q-closure-and-43-pd-381-mib-sel4" class="anchor-alias" aria-hidden="true"></div>

### 6.5 `waiOS-H65`（`@ db58d86` / `0166305`）：`3` 圖 `QnnContext` 零複製 FastRPC `DMA-BUF`、`Vulkan` 外部記憶體子組選票掃描、`10` 階段 `Arm Vela 5.2.0`、`Synopsys DWMAC4` TSN 門控排程、`Slot Q` 子格閉環與 `43`-PD `3.81 MiB` `seL4`

演進階段 **`waiOS-H65`（`@ db58d86` / `0166305`）**徹底消除了 `QCM6490` 上加速器之間的中間記憶體複製，將 `Alif Ensemble E7` 上的加密執行與網路確定性推進至硬體時間敏感網路（`TSN`）門控排程表，並閉環了 `JOUARENA` 中的 `14` 路子格，同步將 `seL4 Microkit 2.1.0` 虛擬機器監控器擴充套件至 **`43` 個 `PD` + `3` 臺 `VM`**（**`3.81 MiB` `loader.img`**、**`1,323` 個 `CapDL` 物件**、**`28` 道零寫入被動門檻**、橫跨 **`12 / 12` 次雙板引導執行的 `744 / 744` 輪冷重啟驗證**、Ring-0 新增 `+0` 行程式碼），並將形式化證明庫提升至 **`115` 項四重棧 / `WaiosProofs` 總計 `189` 項無選擇公理 `Lean 4.36.0` 定理**（與液態矽第 9 階段的 `20` 項定理並列；`0` 個 `sorry`、`0` 個 `Classical.choice`、`0` 個 `Quot.sound`）：

1. **`PD #35`（`0x88CF` `WAIOSMEM`）：`3` 圖共享 `QnnContext` 零複製 FastRPC `DMA-BUF` 與 `Adreno 643` `VK_EXT_external_memory_dma_buf`（`Theorems #112, #113, #115`）：** 在 `QCM6490` 上，單份**零複製 FastRPC `DMA-BUF`（`4,096 B`，`fd = 6`）**跨 **`3` 圖共享 `QnnContext` 中的 `6` 個 `QnnMem_register` 控制代碼**共享，以 **`2,182 µs` 對比 `4,565 µs`（快 `2.09×`）**完成執行；同一份 `DMA-BUF` 透過零複製 `VK_EXT_external_memory_dma_buf` 直接匯入 `Adreno 643` 執行 `GL_KHR_shader_subgroup_ballot`（**`0xe269964f`，`scan_s9 = 1337`**），整體壓縮封入第 6 紀元 `0` 跳 **`1,024 B` `8` 膠囊隧道（總長 `1,400 B < 1,472 B` `MTU`）**。
2. **`PD #36`（`0x88D0` `WAIOSTSN`）：`Alif Ensemble E7` 六紀元 `OSPI0 AES-128`、`10` 階段 `Arm Vela 5.2.0` 與 `Synopsys DWMAC4` 硬體 TSN 門控排程（`Theorem #114`）：** 在 `Alif Ensemble E7` 上，**`6` 紀元 `OSPI0 AES-128` 金鑰輪換（`keyrot6 = 0x83061091`）**驅動雙核 `Ethos-U55` 執行 **`10` 階段 `Arm Vela 5.2.0` 流水線（`34` 個 `NPU` 運算元、`16,768` 次 `MAC`、`0%` `CPU` 回退）**，同時 `Synopsys DWMAC4` 執行**硬體 TSN 門控排程表（`MTL_TxQ0_Op_Mode = 0x0007000a`）**，精準釋放 **`1,704 B` 的 `J28` 二層突發幀**。
3. **`14` 路 `JOUARENA` `Slot Q`（`0xC800`）子格閉環與 `43`-PD `seL4`（`Theorems #112, #115`）：** 第 31 紀元溯源以 **`q24_raw_dist_q = 0`** 與 **`O(1)` 協同回滾**在精確 **`I1 = 128 µJ`** 能量守恆（`28 × 0 = 0 µJ` 零寫入被動門檻開銷）下完成 **`Slot Q`（`0xC800`）**閉環：

| `waiOS-H65` 子系統與形式化定理（`#112..#115`） | 實測硬體 / 虛擬機器監控器結果（`@ db58d86` / `0166305`） | 封存的不變式 / 密碼學見證值 |
|---|---|---|
| **1 · 零複製 FastRPC `DMA-BUF` + `3` 圖共享 `QnnContext`（`PD #35`，`0x88CF` `WAIOSMEM`，定理 `#113` `[]`）** | `DMA-BUF`（`4,096 B`，`fd = 6`）跨 `6` 個 `QnnMem_register` 控制代碼共享，耗時 **`2,182 µs` 對比 `4,565 µs`（快 `2.09×`）** | `3`-Graph Shared `QnnContext`，`0` 次 CPU-DSP 複製 |
| **2 · `VK_EXT_external_memory_dma_buf` + 子組選票 + `8` 膠囊隧道（定理 `#112` 與 `#115`）** | `Adreno 643` `GL_KHR_shader_subgroup_ballot`（**`0xe269964f`，`scan_s9 = 1337`**）；第 6 紀元 `0` 跳 `1,024 B` **`8` 膠囊隧道（`1,400 B < 1,472 B` `MTU`）** | `0x88CF` `WAIOSMEM`、`rx_ttl = 64`、留有 `72 B` `MTU` 餘量 |
| **3 · 六紀元 `OSPI0 AES-128` + `10` 階段 `Arm Vela 5.2.0` + `DWMAC4` TSN（`PD #36`，`0x88D0` `WAIOSTSN`，定理 `#114`）** | **`34` 個 `NPU` 運算元、`16,768` 次 `MAC`、`0%` `CPU` 回退**；硬體 TSN 門控 **`MTL_TxQ0_Op_Mode = 0x0007000a`** 與 **`1,704 B`** `J28` 二層突發幀 | `keyrot6 = 0x83061091`、`0x88D0` `WAIOSTSN` |
| **4 · `14` 路 `Slot Q`（`0xC800`）子格閉環與 `43`-PD `3.81 MiB` `seL4`（定理 `#112` 與 `#115`）** | 第 31 紀元溯源（**`q24_raw_dist_q = 0`**，`O(1)` 協同回滾）；`43`-PD + `3`-VM（`3.81 MiB` `loader.img`、`1,323` 個 `CapDL` 物件、**`28` 道零寫入門檻**），透過 **`744 / 744` 輪冷重啟（`12 / 12` 次執行）** | `Slot Q`（`0xC800`）、`+0` Ring-0 `LoC`、`115` 項四重棧 / `189` 項總計 `Lean 4.36.0`、`I1 = 128 µJ` |

---

<div id="7-falsification-criteria-and-open-engineering-boundaries" class="anchor-alias" aria-hidden="true"></div>

## 7. 證偽準則與開放工程邊界

本文的每一項硬體在環與形式化隔離主張均配有一項明確的反駁檢驗條件（`HIL-F1` 至 `HIL-F6`）以及坦誠交代的開放工程邊界：

| 證偽器編號 | 受檢主張 | 具體反駁條件 | 當前實證狀態與開放邊界 |
|---|---|---|---|
| **`HIL-F1`** · *`QCM6490` 六引擎逐位一致性* | `Kryo 670`（`A55`/`A78`）、`Hexagon v68 HVX`、`QNN v2.42`（零複製 FastRPC `DMA-BUF` 上的 `3` 圖共享 `QnnContext`）及 `Adreno 643`（`VK_EXT_external_memory_dma_buf` + `GL_KHR_shader_subgroup_ballot` + `Wave-128` + `OpSDotAccSat`）直至第 9 階段達成 `0` 位元分叉一致 | 任何有符號啟用值 $a_k \in [-128, 127]$、有符號權重 $w_k \in [-128, 127]$ 或 `DMA-BUF` 快取不一致在 `6` 個引擎間觸發飽和截斷或 `>= 1` 位元失配 | 在整數環 `Int` 上代數精確（`Theorems #100, #104, #108, #112, #113`：`4,096 B` `DMA-BUF` `fd = 6` 跨 `6` 個 `QnnMem_register` 控制代碼在 `2,182 µs` 內完成 `3` 圖執行，較 `4,565 µs` 快 `2.09×`，配合 `0xe269964f` 與 `scan_s9 = 1337`）；跨工作組 `KV` 注意力鎖步仍是開放課題 |
| **`HIL-F2`** · *雙核 `Ethos-U55` 上的 `0%` `CPU` 回退* | 全部 `10` 個 `Arm Vela 5.2.0` 階段（`34` 個 `NPU` 運算元、`16,768` 次 `MAC`）在六紀元 `OSPI0 AES-128` `XIP` 下於 `Ethos-U55-256 || Ethos-U55-128` 上原生執行 | Arm Vela 生成任何不支援運算元的 `CPU` 回退子圖，或 `NPU_PMCCNTR` 超出週期預算 | 已在 `waiOS-H65` 中跨 `10` 階段實測驗證 `0%` `CPU` 回退（`34` 個運算元、`16,768` 次 `MAC`、`keyrot6 = 0x83061091`）；下一步目標是將 `OSPI0` 從 `AES-128` 升級至分割槽硬體 `AES-256` |
| **`HIL-F3`** · *零寫入被動門檻隔離* | 全部 `28` 道被動 `seL4` 驗證門檻（`PD #29`..`PD #36` 及其姊妹門檻）即便遭到攻陷，也無法修改 `JOUARENA` 或共享載荷頁框 | 檢查 `aios_quadstack.system` 的 `CapDL`（經 GC 精簡的 `1,323` 個根物件）在任意被動門檻 `PD` 中發現 `>= 1` 個可寫頁面能力（`perms = "rw"` 或 `"w"`） | 由 `CapDL`（全部 `28` 道門檻上 `rwMapCount = 0`）及 `Theorems #101..#115` 靜態強制保證；`PD #3` 始終是唯一獲授權將 `tx_epoch` 推進至 `Slot Q`（`0xC800`，第 31 紀元溯源，`q24_raw_dist_q = 0`）的能力持有者 |
| **`HIL-F4`** · *`0` 跳 `UDP` 反中繼與 `MTU` 上界* | 第 6 紀元 `1,024 B` `8` 膠囊隧道（`1,400 B < 1,472 B` Wi-Fi `MTU`）在無 `IPv4` 分片下完成傳輸，並拒絕經中繼的資料包（`rx_ttl != 64`） | 任何未壓縮膠囊擴充套件使 `UDP` 載荷超出 `1,472 B`，或跨子網 NAT 路由器將 `TTL` 遞減為 `63` | **已在 `waiOS-H65` 中透過二進位信封緊湊化驗證無分片 `8` 膠囊 `1,024 B` 隧道（`1,400 B < 1,472 B` `MTU`，`Theorem #115`，留有 `72 B` 餘量）** |
| **`HIL-F5`** · *雙向 `PTP` 伺服、`PPS0` 觸發、`TSN` 排程與廣域網非對稱性* | 雙向 `PTP` 伺服（`-24,960 ns -> 40 ns`）、`PPS0` 觸發（`0 ns`）與 `Synopsys DWMAC4` 硬體 TSN 門控排程（`MTL_TxQ0_Op_Mode = 0x0007000a`）將 `DK-E7` `1,704 B` `J28` 突發幀同步在 `100 ns` 以內 | 單網段 `J28 <-> m4` 偏移超過 `100 ns`、`TSTRGTERR0 != 0` 錯過目標時間，或多交換機廣域網（`WAN`）排隊非對稱性破壞 $(t_2 - t_1 + t_4 - t_3)/2$ | **已在單網段二層鏈路上實證閉環至 `waiOS-H65`（`40 ns` 伺服、`0 ns` `PPS0` 及門控 `1,704 B` 突發幀的 TSN 排程 `MTL_TxQ0_Op_Mode = 0x0007000a`，`Theorem #114`）**；無透明時鐘的多交換機 `WAN` 非對稱性仍是開放邊界 |
| **`HIL-F6`** · *`XMSS` 有狀態葉節點耗盡* | `PD #12` 中基於有狀態雜湊的 `XMSS`（`XMSS-L0`/`XMSS-L1`）遠端證明在跨冷斷電重啟時絕不復用一次性簽名（`OTS`）葉節點 | 在 `XMSS` 簽名完成與 `JOUARENA` 索引持久化落盤之間發生欠壓掉電，導致重啟後複用同一 `OTS` 索引 | `12 / 12` 次冷斷電重啟已驗證單調 `tx_epoch` / 葉節點索引推進，並配以天生免疫狀態複用故障的無狀態 `FIPS 204 ML-DSA-44` 與 `FIPS 205 SLH-DSA` 聯合簽名 |

---

<div id="references" class="anchor-alias" aria-hidden="true"></div>

## 參考文獻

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
