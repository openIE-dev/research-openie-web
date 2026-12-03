---
title: "通訊工具雪崩：閾值訊號外部化、事件驅動編排和每焦耳相干性"
deck: "一個涉及外部化訊號棘輪的生物學、形式學、歷史學以及五主機硬體審計，覆蓋自古代群體開關與門控奈米孔的七十六年人工智慧發展，至十正規化數字酶合成、閉環向下編譯和同意門控神經介面。包括在 Tegra aarch64 Jetson Thor 上對整板及三通道軌道電流分流 `measured_j` 的物理測量，並行四主機片上 `reported_j`（`board_metered` 為 true）。"
lang: "zh-Hant"
source: "communication-avalanche"
complete: true
---

<div id="the-communication-tool-avalanche-thresholded-signal-externalization-event-driven-orchestration-and-coherence-per-joule" class="anchor-alias" aria-hidden="true"></div>

*修訂版 bdb6b96，2026年11月23日。資料與摘要：[資料與摘要](/data/#communication-avalanche)。互動式動態觀測站（4 個儀器 + 10 圖相簿）：[動態觀測站](/living/communication-avalanche/)。5秒至90秒短片：[短影片](/tv/)。互動式教程（實驗 1-5）：[教程](/tutorials/)。音訊深度解讀：[音訊](/radio/)。存檔副本：[PDF](/pdfs/communication-avalanche.pdf) · [LaTeX PDF](/pdfs/latex/communication-avalanche.pdf)（[原始檔](/pdfs/latex/communication-avalanche.tex)）。*

<div id="0-abstract-and-epistemic-scope" class="anchor-alias" aria-hidden="true"></div>

## 0. 摘要與認知範圍

只要個體參與者把結構化狀態外部化到共享媒介中，鄰近參與者能夠跨越選擇性閾值或驗證門限接收該訊號，並由此產生的狀態轉移鎖定有用的工作成果而不退回先前的噪聲狀態，集體能動性就會隨之擴充套件。在長達38億年的生物演化中，集體能力的重大躍升多次與新的細胞間或個體間通訊基質相伴出現，而不是源於孤立細胞體積的單純增大。這些基質包括原始膜泡、細菌群體協同的開關式切換、鈣門控的藍細菌奈米孔、盤基網柄菌類的環核苷酸波、領鞭毛蟲的電活動鈣瞬變、後生動物的間隙連線、資訊素痕跡介導的激勵協同、拓撲群集，以及組合性的人類語言、文字、印刷術和分組交換網路。當代人工智慧在稀疏專家混合架構和多智慧體驗證迴路中實現了其數字對應物。新興的神經與旁分泌技術則指向一種未來的雙向類比對應物，但這一設想目前仍屬推測。

本研究形式化、模擬並審計了該跨尺度論點，沿兩條具體可交付成果展開：計算編排效率（以每焦耳相干性量化）和候選神經補充通路。使用 Lean 4.36.0 機械驗證的證明（QuorumRatchet、OrchestrationFlow 和 EnzymaticSynthesis 共 45 個定理，無不完整佔位符，無自定義公理）確立了門控外部化棘輪的非退化、零時鐘亞閾值空閒守恆、合作 Hill 噪聲抑制、隔膜奈米孔故障包容、確定性優先模型升級的焦耳主導性、逐次最短路徑減費最優性，以及在可選多代理橋接下個體自主不變數的保持。預註冊的確定性模擬（種子 `20261123`）量化了細菌群體代謝節省（低密度下調控子能量節省 `95.49%` 至 `99.17%`）、藍細菌絲狀體存活率（快速孔閉合時 `95.0%` 存活，對比無門控時的 `0.0%`）、三維拓撲叢集內聚性（四倍擴充套件後 `100.0%` 連通，對比固定度量半徑的 `0.68%` 至 `4.30%`）、適應性原質團最短路徑剪枝（超線性反饋下 `100.0%` 通量集中），以及合成示範移除後 20 代文化保留（經認證外部化人工製品時 `100.0%` 最優保留，對比未驗證模仿下的 `29.27%`）。跨越五種硬體和作業系統原型，包括物理 Texas Instruments 整板和軌分離電流分流器在 Tegra `aarch64` 開發者套件上（`board_metered = true`，處理器和記憶體軌上每 `1` 千位元組邊沿 `measured_j` = `927.30` 微焦耳）以及 Running Average Power Limit (RAPL)、Darwin 核心和圖形驅動能量計數器在四臺 Linux、macOS 和 Windows 11 工作站上（`reported_j`），編譯的 Rust 密碼雜湊（BLAKE3）加 `Ed25519` 通道認證在 `25.95` 至 `37.39` 微秒內驗證信封（每邊沿 `64` 位元組至 `64` 千位元組為 `643` 至 `926` 微焦耳），零時鐘 `eventfd` 閾值節點比 `1,000` 赫茲時鐘輪詢在 `1%` 突發佔空比下少用 `2.21x` 套接字能量（`136.32 J` 對比 `300.73 J`，`2.58 ms` 對比 `570.38 ms`，頻率 `10 Hz`），且在預註冊的 60 任務 Python 程式碼修復基準（`240` 輪次）中，異構認證編排器匹配單體前沿模型的 `59 / 60`（`98.33%`）通過率，伴隨 `0 / 60`（`0.00%`）虛假提交，在本地套接字 `reported_j` 為 `432.75 J` 和 `21` 次模型呼叫下（`0.136` 任務每焦耳，比 `902.51 J` 單體基線高 `2.09x` 每焦耳相干性，比退化為 `52 / 60 = 86.67%` 且有 `8 / 60 = 13.33%` 虛假提交的未認證四代理級聯高 `14.97x`），同時包容 `200 / 200`（`100.0%`）注入的拜占庭通道故障，並在 `2.40` 微秒內重計算最小成本故障轉移路由。將 `1950` 至 `2026` 年的 `38` 個歷史人工智慧里程碑對映到相同的三相棘輪，既診斷了歷史寒冬，又透過亞毫焦耳數字酶（比自然語言代理切換快 `78,855x` 且物理分流 `measured_j` 低 `75,374x`）統一了十個競爭正規化孤島：在每孤立單一正規化停滯於或低於 `49%`（`48%` 單模型，`49%` 三代理辯論）的 `100` 任務五體制基準中，立即的十陣營數字酶合成達到 `98 / 100`（`98.0%`），伴隨 `1%` 虛假提交和 `9.26x` 至 `26.87x` 更高的物理軌每焦耳相干性；將 `6.05` 百萬引數的跨度歸一化潛在能量模型線上串聯於樹搜尋及演化候選生成器與經形式化驗證的程式碼校驗器之間，跨越 `140` 項未見形狀任務（`2,240` 個候選）達到 `0.9580` 受試者工作特徵曲線下面積且求解率損失為 `0.00%`，同時將校驗器評估削減 `2.55x` 至 `4.78x`（物理處理器軌 `measured_j` 為 `458.16 J`，對比順序搜尋的 `567.51 J` 和全池的 `1,001.48 J`）；以及實時執行 `1,000` 次到達的齊夫（`s = 0.85`）向下結晶流，在 `16` 毫焦耳或以下閉合 `99.11%` 至 `99.33%` 的預熱後到達，實現 `100.0%` 預言機一致性（`0` 次迴歸）、減少 `33.33x` 前沿喚醒、物理軌 `25.96x`（計數器軌 `31.65x`）每焦耳相干性增益，以及對注入的未攤銷分佈偏移規則實現 `6 / 6` 自動驅逐，從而錨定了一個可證偽的月、季度、年度和十年向下編譯藍圖。在 18 種神經介面模態和 16 項主要細胞外囊泡研究中，在複製的臨床前動物拯救與未驗證的人類臨床療效之間強制實施嚴格分離。

<div id="terms-and-acronyms" class="anchor-alias" aria-hidden="true"></div>

### 術語和首字母縮略詞

<ul id="terms">
<li>AD、ADSC、AHL、AI、AIP、AKI、AMP、API、APP、ASIC、AST、ATP：阿爾茨海默病、脂肪來源幹細胞、醯基高絲氨酸內酯、人工智慧、自誘導肽、急性腎損傷、腺苷一磷酸、應用程式程式設計介面、澱粉樣前體蛋白、專用積體電路、抽象語法樹和腺苷三磷酸</li>
<li>BBB、BBI、BCE、BCI、BCIs、BLAKE3、BM、BMI、BMSC、BMSCs、BOLD、BTBR：血腦屏障、腦對腦介面、公元前（Before Common Era）、腦-計算機介面（brain-computer interface(s)）、加密雜湊函式 BLAKE3、Brain-Modality 目錄字首、腦-機介面（brain-machine interface）、骨髓間充質幹細胞（bone marrow mesenchymal stem cell(s)）、血氧水平依賴訊號，以及 Black and Tan Brachyury 近交小鼠品系</li>
<li>BM01、BM02、BM03、BM04、BM05、BM06、BM07、BM08、BM09、BM10、BM11、BM12、BM13、BM14、BM15、BM16、BM17、BM18：神經與旁分泌介面目錄識別符號（`openie-research-experiments/communication-avalanche/catalogs/bci-sensing-modulation-matrix.csv`）</li>
<li>CA、CA1、CCE、CE、CI、CIS、CL、CNS、COX2、CPU、CRC、CT、CTA、CpJ：通訊雪崩模型與假說字首（`CA-M1` 至 `CA-M5`、`CA-H1` 至 `CA-H8`）、海馬角回1區、累積文化演化、公元紀年、持續整合、連續交錯取樣、通訊階梯目錄字首、中樞神經系統、環氧合酶-2、中央處理器、迴圈冗餘校驗（`CRC`）、計算機斷層掃描、通訊工具雪崩（`CTA-T1` 至 `CTA-T45`）以及每焦耳相干性</li>
<li>CL01、CL02、CL03、CL04、CL05、CL06、CL07、CL08、CL09、CL10、CL11、CL12、CL13、CL14、CL15、CL16、CL17、CL18、CL19、CL20、CL21、CL22、CL23、CL24：進化通訊階梯目錄識別符號（`openie-research-experiments/communication-avalanche/catalogs/evolutionary-communication-ladder.csv`）</li>
<li>DAG、DAGs、DBS、DNA、DOI、DPSC：有向無環圖、腦深部電刺激、脫氧核糖核酸、數字物件識別符號，以及牙髓幹細胞</li>
<li>ECoG、EEG、EOD、ESC、ESCs、ESCRT、EV、EVs：皮層腦電圖、腦電圖、電器官放電、胚胎幹細胞、運輸所需內體分選複合體、細胞外囊泡</li>
<li>EV01、EV02、EV03、EV04、EV05、EV06、EV07、EV08、EV09、EV10、EV11、EV12、EV13、EV14、EV15、EV16：分泌組與細胞外囊泡原始研究識別符號（`openie-research-experiments/communication-avalanche/catalogs/secretome-ev-evidence-ledger.csv`）</li>
<li>FDA、FLOPs、FP16、FT：美國食品藥品監督管理局、浮點運算次數、16位浮點格式，以及單鏈路容錯</li>
<li>GABA、GABARB1、GMP、GPCR、GPU、GSH、GST、GSTM2：γ-氨基丁酸、GABA B型受體亞基1、藥品生產質量管理規範、G蛋白偶聯受體、圖形處理器、還原型谷胱甘肽、谷胱甘肽S-轉移酶，以及谷胱甘肽S-轉移酶μ2</li>
<li>ICMS、IDE、IDO、IFN、IL、INT4、IP3、ISA、ITR：皮層內微刺激、研究性器械豁免、吲哚胺 2,3-雙加氧酶、干擾素、白細胞介素、4 位整數格式、1,4,5-三磷酸肌醇、指令集架構和資訊傳輸速率</li>
<li>JASN、JMLR、JSON：美國腎臟病學會會刊（Journal of the American Society of Nephrology）、《機器學習研究雜誌》（Journal of Machine Learning Research）和 JavaScript 物件表示法（JavaScript Object Notation）</li>
<li>KV、KV260：鍵值（KV）注意力快取和 AMD Xilinx Kria KV260 視覺開發板</li>
<li>LCC、LLM、LLMs、LPS、LUCA、LUT、LUT6：最大連通分量、大語言模型、脂多糖、末次通用共同祖先、布林查詢表，以及 6 輸入布林查詢表 `[same house]`</li>
<li>M1、MACs、MCAO、MD、MEF、MEFs、MEG、ML、MR、MSC、MSCs、MST、MV、MVs、MoE：初級運動皮層、乘累加運算、大腦中動脈閉塞、平均最短路徑距離、小鼠胚胎成纖維細胞、腦磁圖、機器學習、磁共振、間充質幹細胞、最小生成樹、微囊泡和專家混合模型（Mixture of Experts）</li>
<li>NAD、NLRP3、NMDA、NSC、NSCs、NVMe：煙醯胺腺嘌呤二核苷酸、含 NACHT、LRR 和 PYD 結構域蛋白 3（NOD-like receptor family pyrin domain containing 3）、N-甲基-D-天冬氨酸、神經幹細胞、非易失性記憶體快速通道（Non-Volatile Memory Express）</li>
<li>OD、ODE、OPM、ORF、ORFs：起訖點（OD）對、常微分方程、光泵磁力計和開放閱讀框</li>
<li>PD、PDE、PGC、PMC、PMCID、PMID、PMU、PNAS、POLIS、PRIMA、PRIME、PS1：帕金森病、磷酸二酯酶、過氧化物酶體增殖物啟用受體 γ 共啟用因子、PubMed Central、PubMed Central 識別符號、PubMed 識別符號、效能監控單元、美國國家科學院院刊、群體協同學習與推斷學會（Population Orchestrated Learning and Inference Society）、光伏視網膜植入微陣列、精準機器人植入腦機介面試驗，以及早老素 1</li>
<li>RAPL、RCT、RGECO1、RK4、RL、RNA、RNase、ROS、RVG：執行平均功率限制、隨機對照試驗、紅色遺傳編碼鈣指示劑 1、四階龍格-庫塔積分器、強化學習、核糖核酸、核糖核酸酶、活性氧和狂犬病病毒糖蛋白肽</li>
<li>S1、SA、SHA、SHED、SLOC、SNR、SSP、SSVEP、STN、SWITCH：初級體感皮層、衰老相關（如 SA-beta-galactosidase 中的 SA）、安全雜湊演算法、人脫落乳牙幹細胞、原始碼行數、訊雜比、連續最短路徑最小費用流演算法、穩態視覺誘發電位、丘腦底核，以及 Stentrode With Thought-Controlled Digital Switch 研究</li>
<li>TBI、TCP、TL、TLS、TMS、TNF：創傷性腦損傷、傳輸控制協議、總歸一化網路長度、傳輸層安全協議、經顱磁刺激和腫瘤壞死因子</li>
<li>VGCC, VGCCs, SoC, INA260：電壓門控鈣通道、片上系統和德州儀器INA260線上功率感測器</li>
<li>aDBS, cAMP, cDBS, cGMP, eNAMPT, fNIRS, hNSC, hiPSC, mRNA, mTOR, miRNA, sEV, sEVs, tACS, tDCS, tFUS：自適應深腦刺激、環磷酸腺苷、常規連續深腦刺激、環磷酸鳥苷、細胞外菸醯胺磷酸核糖轉移酶、功能性近紅外光譜、人神經幹細胞、人誘導多能幹細胞、信使RNA、雷帕黴素機制靶點、微RNA、小細胞外囊泡、經顱交流電刺激、經顱直流電刺激和經顱聚焦超聲</li>
<li>AI01, AI02, AI03, AI04, AI05, AI06, AI07, AI08, AI09, AI10, AI11, AI12, AI13, AI14, AI15, AI16, AI17, AI18, AI19, AI20, AI21, AI22, AI23, AI24, AI25, AI26, AI27, AI28, AI29, AI30, AI31, AI32, AI33, AI34, AI35, AI36, AI37, AI38：1950-2026人工智慧棘輪里程碑識別符號（`openie-research-experiments/communication-avalanche/catalogs/ai-history-ratchet-1950-2026.csv`）</li>
<li>AR, AUROC, CEC, CF, CNF, CoT, CVE, CVPR：代數規則、受試者工作特徵曲線下面積、恆定誤差輪、確定性因子、合取正規化、思維鏈、常見漏洞與暴露以及IEEE/CVF計算機視覺與模式識別會議</li>
<li>DD, DENDRAL, DES, DNULLMM1, DQN, DSP48E2：演繹資料庫、樹突演算法專家質譜系統、數字酶促合成（`DES-10`）、確定性空二進位記憶體對映儲存格式v1、深度Q網路和AMD UltraScale+ 48位數字訊號處理片</li>
<li>EBM, EC, EFD_CLOEXEC, EMA, FPGA, GAN, GPT, GRPO：基於能量的模型、嵌入式控制器、Linux關閉時執行事件檔案描述符標誌、指數移動平均、可現場程式設計門陣列、生成對抗網路、生成式預訓練變換器和群相對策略最佳化</li>
<li>HBM, HD01, HD02, HD03, HD04, HM01, HM02, HM03, HM04, HQ01, HQ02, HQ03, HQ04, HY01, HY02, HY03, HY04, HY05, HY06：高頻寬記憶體和十年（`HD01`-`HD04`）、月（`HM01`-`HM04`）、季度（`HQ01`-`HQ04`）和年（`HY01`-`HY06`）酶促視界路線圖識別符號（`openie-research-experiments/communication-avalanche/catalogs/enzymatic-horizon-roadmap.csv`）</li>
<li>ICLR, ICML, IJCAI, ILSVRC, INA238, INA3221, IPA, IPL, IR, JEPA, I-JEPA：國際學習表徵會議、國際機器學習會議、國際人工智慧聯合會議、ImageNet大規模視覺識別挑戰、德州儀器線上功率監視器（`INA238`、`INA3221`）、不變點注意力、資訊處理語言、中間表示、聯合嵌入預測架構和基於影象的聯合嵌入預測架構</li>
<li>KKT、KL、KS、KSs、LNCS、LSTM、MAXIM、MCP、MCTS、MGU、MIPS、MPNN、MSA、MSE、MYCIN：Karush-Kuhn-Tucker 最優性條件、Kullback-Leibler 散度、Hearsay-II 知識來源（們）、Lecture Notes in Computer Science、長短期記憶、Dallas/Maxim 1-Wire 迴圈冗餘多項式（`CRC-8/MAXIM`）、模型上下文協議、蒙特卡羅樹搜尋、最一般統一子句、最大內積搜尋、訊息傳遞神經網路、多序列比對、均方誤差，以及抗菌生成規則專家系統（`MYCIN`）</li>
<li>NL、NLP、OEM、OS、PET、PMLR、POSIX、PPO、RAG、RAMB36E2、RCE、RPC、ReAct、ReLU、ResNet、RFC、RLHF、RNN、RTL、SATB、SE、SMT、SOM、SSM、SVM、TD、UCT、URI、URIs、USD、VC、WNS、XOR、pLDDT：自然語言、自然語言處理、原始裝置製造商、作業系統、正電子發射斷層掃描、Proceedings of Machine Learning Research、可移植作業系統介面、近端策略最佳化、檢索增強生成、AMD UltraScale+ 36-Kilobit Block RAM 原語、Reality Code Engine、遠端過程呼叫、Reasoning and Acting 迴圈、修正線性單元、深度殘差網路、Request for Comments、來自人類反饋的強化學習、迴圈神經網路、暫存器-傳輸級、沙箱代理測試平臺、特殊歐氏群（`SE(3)`）、可滿足性模理論、系統級模組、結構化狀態空間模型、支援向量機、時序差分學習、樹的上限置信界、統一資源識別符號（們）、United States dollars、Vapnik-Chervonenkis 維度、最壞負鬆弛、異或謂詞，以及預測局部距離差異測試</li>
<li>AGX, BF16, CAN, CIC, CRT, CUDA, CWE, DC, DE10, FD, FFI, FPR, FRO, FSM, LRU, MDP, MSS, NDJSON, NVIDIA, NVML, PID, PPT, RUSAGE_INFO_V6, ROC, RTX, SAT, TI, TPR, UCB1, VDD, VDD_CPU_SOC, VDD_CPU_SOC_MSS, VDD_GPU, VIN, VIN_SYS_5V0, WHNF, XNU, ZFC: Autonomous-Grade Compute 模組系列、16 位腦浮點數格式、控制器區域網、歸納構造演算、中國剩餘定理、統一計算裝置架構、通用缺陷列舉、直流電、數字酶 10 陣營二進位幀魔數頭、有限域約束求解器、外部函式介面、假陽性率、Lean 聚焦研究組織、有限狀態機、最近最少使用快取策略、馬爾可夫決策過程、記憶體子系統、換行分隔的 JavaScript 物件表示法、加速計算硬體廠商 NVIDIA、NVIDIA 管理庫（NVIDIA Management Library）、程序識別符號、封裝功耗跟蹤（Package Power Tracking）、Darwin Resource Usage Info v6 結構體、受試者工作特徵、Ray Tracing Texel eXtreme、布林可滿足性、德州儀器（Texas Instruments）、真陽性率、置信上限 1（Upper Confidence Bound 1）、漏-漏電壓供電軌、Tegra CPU/SoC 供電軌、Tegra CPU/SoC/記憶體供電軌、Tegra GPU 供電軌、板載輸入電壓供電軌、5 伏系統輸入供電軌、弱頭正規化、Darwin X is Not Unix 核心，以及帶選擇公理的策梅洛-弗蘭克爾集合論</li>
</ul>

<div id="measurement-and-evidence-class-ledger" class="anchor-alias" aria-hidden="true"></div>

### 測量與證據類別臺賬

**路線圖。** 第 1 節定義守恆的三階段外部化運算元和每焦耳相干性（`CpJ`）。第 2 節審查 38 億年的生物進化階梯（`CL01` 至 `CL06`）。第 3 節考察跨物種的刺激協同（stigmergy）、拓撲群集、菌根證據與引文偏倚批判（`CL07` 至 `CL13`），以及預註冊模型 `CA-M1` 至 `CA-M5`。第 4 節追溯人類文化棘輪、延展心智、稀疏 `MoE` 基礎模型和人機混合文化傳遞（`CL14` 至 `CL19`）。第 5 節介紹事件驅動的可證明編排棧、60 項程式碼修復基準（`CTA-E1` 至 `CTA-E3`）、五主機跨矽片能量審計（包括物理 Tegra 直流軌分流器，`CTA-E4`）、100 項十正規化基準（`CTA-E5`、`CL20`）、跨越 `2,240` 個未見形狀搜尋候選的線上 `FormEBM-v3` 預過濾（`CTA-E6`），以及帶命中率自動驅逐的線上 `1,000` 任務 `Zipf(0.85)` 向下技能結晶器（`CTA-E7`）。第 6 節形式化十個孤立 AI 陣營（`C1` 至 `C10`）之間的數字酶促工程，5 環向下編譯強制機制，以及 `月 / 季 / 年 / 十年` 路線圖（`HM01` 至 `HD04`）。第 7 節詳述全部 45 個 Lean 4.36.0 定理（`CTA-T1` 至 `CTA-T45`）。第 8 節梳理 18 種 `BCI` 與旁分泌模式（`BM01` 至 `BM18`）以及 16 項主要分泌組/`EV` 研究（`EV01` 至 `EV16`）。第 9 節登記十項可證偽假設（`CA-H1` 至 `CA-H10`）、明確的範圍限制和結語不變數。開放介面工程的配套專著（[熱力學界限與最優節奏](/papers/agency/)，闡述 OpenIE 作者提出的擬議代理普適定律；[計量提交門控](/papers/gates/)；[確定性空模型](/papers/deterministic-null/)；以及[向下 LUT6 編譯](/papers/lut-adapt/)）僅出於架構連續性而以 `[same house]` 標記引用 [44]。

理論性、形式化（`CTA-T1` 至 `CTA-T45`）和生物物理模型（`CA-M1` 至 `CA-M5`）章節不包含任何硬體功率宣告。相比之下，第 5 節（`CTA-E4` 至 `CTA-E7`）記錄了 `NVIDIA Jetson AGX Thor`（`board_metered = true`）上的板級 `measured_j` 資料，來源為德州儀器 `INA238`（`VIN`）和三通道 `INA3221`（`VDD_CPU_SOC_MSS`）電流分流器。這些資料與四主機 `RAPL`、`kqueue`/`ri_energy_nj` 和 `NVML` 的 `reported_j`（`CTA-E1` 至 `CTA-E7`）以及解析性 `est_j` 投影嚴格區分。每項宣告均附有明確的證據類別標籤：

| 標籤 | 證據類別 | 本研究中的操作邊界 |
| :--- | :--- | :--- |
| **`[E]`** | **已確立的實證科學** | 微生物學、進化細胞生物學、動物集體行為、認知科學或人類臨床神經技術中經過復現的同行評議研究結果，並附有經核驗的 `DOI` 或 `PMID` 識別符號。 |
| **`[T]`** | **經核心檢驗的形式定理** | 在 `Lean 4.36.0` 中機械證明（`QuorumRatchet.lean`、`OrchestrationFlow.lean` 與 `EnzymaticSynthesis.lean`，共 `45` 條定理，編號 `CTA-T1` 至 `CTA-T45`，`0` 個 `sorry`、`0` 條自定義公理、`0` 個 `opaque`、`0` 個 `Lean.ofReduceBool`），並在 Linux `bubblewrap`（`bwrap`）沙箱內經 `lake check --paranoid` 的全部**六個獨立證明檢查器**一致接受（`con-leche --verified` 與 `con-ron --verified`：`58,928` 條宣告；`lean4lean`、`nanoda`、`leanchecker --paranoid` 與 `Lean v4.36.0`：`58,930` 條宣告）。僅證明所述形式結構的演繹有效性，從不證明未經測量的物理主張。 |
| **`[M]`** | **確定性計算模型** | 依據預註冊配置 `PREREG_cta_models.json`（`SHA-256: 475a89e3...ac9fa`，固定隨機種子 `20261123`），在 `CA-M1` 至 `CA-M5` 上執行。 |
| **`measured_j` / `reported_j` / `est_j`** | **物理分流器、硬體計數器或解析能量** | 物理 `TI INA238` / `INA3221` 直流分流器電源軌（`Jetson AGX Thor` 上的 `measured_j`，`CTA-E4`-`CTA-E7`），`CPU`/`SoC`/`GPU` 計數器（`RAPL`、`ri_energy_nj`、`NVML` 的 `reported_j`，`CTA-E1`-`CTA-E7`），以及解析查表界限（`est_j`）。三者嚴格分列儲存，從不相加。 |
| **`[S]`** | **推測性假說** | 未經驗證的工程或臨床前景，包括 `N` 維心智語義 `BCI` 橋接，以及超出動物或類器官模型的人類神經退行性分泌組/囊泡療效。 |

---

<div id="1-thesis-and-the-conserved-externalize-ingest-transform-operator" class="anchor-alias" aria-hidden="true"></div>

## 1. 論題與守恆的外部化-攝取-轉化運算元

在生物進化、文化歷史和分散式計算中，孤立主體的能力在集體任務複雜性飽和之前很久就會遇到陡峭的代謝和熱力學收益遞減。反覆解鎖超線效能力的是**通訊工具雪崩**：一種守恆的三相運算元，其中主體將內部狀態寫入外部物理基質，相鄰主體僅在啟用閾值和有效性門控滿足時選擇性地攝取該基質，而攝取的訊號轉化接收者狀態同時保留先前已驗證的增益（`圖 1`）。

設一個由 $N$ 個主體組成的人群攜帶局部狀態 $s_i(t) \in \mathcal{S}$（$i \in \{1,\dots,N\}$），這些狀態耦合到一個共享的物理或數字介質 $\mathcal{M}$。雪崩的每一級均例項化三個對映（`[T]`，在 `Avalanche.QuorumRatchet.CycleOperator` 中形式化）：

1. **外部化 ($\mathcal{E} : \mathcal{S} \to \Sigma$)**：主體 $i$ 消耗有界的信令能量 $e_{\text{ext}} > 0$，向 $\mathcal{M}$ 發射一個結構化的物理人工製品或分組 $m = \mathcal{E}(s_i)$（一個醯基高絲氨酸內酯分子、一個黏液鞘、一個聲學輪廓、一道印刷方程，或一個 `BLAKE3`-雜湊、`Ed25519`-簽名的通道載荷）。
2. **閾值化和門控攝取 ($\mathcal{G} : \mathcal{S} \times \Sigma^* \to \{0,1\}$)**：接收者 $j$ 累積加權傳入訊號 $A_j = \sum_k w_{kj}\,m_k$，並且當且僅當 $A_j \ge \theta_j$ 且受體/驗證器特異性 $V_j(m_k) = 1$ 成立時才觸發：
   $$s_j(t + 1) = \begin{cases} \mathcal{T}\!\left(s_j(t),\, \{m_k\}\right) & \text{if } \sum_k w_{kj}\,\mathbb{I}[V_j(m_k)=1] \ge \theta_j, \\ s_j(t) & \text{otherwise.} \end{cases}$$
   亞閾值到達（$A_j < \theta_j$）和未驗證載荷（$V_j(m_k) = 0$）觸發零下游狀態轉移（`CTA-T7`、`CTA-T8`、`CTA-T17`、`CTA-T18`）。
3. **棘輪轉化與向下結晶 ($\mathcal{T} : \mathcal{S} \times \Sigma^* \to \mathcal{S}$)**：被接受的訊號同時更新集體協調與個體能力。當已驗證的人工製品以質量非退化 $Q(s_j(t+1)) \ge Q(s_j(t))$ 持久存在於 $\mathcal{M}$ 中時，高能量的探索性發現就成為後續世代低成本的可重用模板（`CTA-T5`、`CTA-T6`、`CTA-T23`）。

沒有選擇性門 $V_j$ 時，具有每跳保真度 $f \in (0, 1)$ 的 $k$ 跳中繼鏈會呈指數衰減為 $f^k$（`CTA-T2`），且加性噪聲 $\epsilon > 0$ 會線性增長為 $k\epsilon$（`CTA-T1`）。在使用可靠的驗證門並持久外部化儲存的情況下，質量會成為單調非遞減的棘輪（`CTA-T5`）。為在相同基準上比較生物基質和矽基質的協同架構，設 $Q \ge 0$ 表示經任務驗證的相干輸出（例如經測試驗證的缺陷修復、保留的代謝活性或無錯誤的傳輸位元），並設 $E_{\text{total}} = E_{\text{compute}} + E_{\text{comm}} + E_{\text{idle}} > 0$ 表示總耗能。**每焦耳相干性** 定義為：

$$\mathrm{CpJ} = \frac{Q}{E_{\text{compute}} + E_{\text{comm}} + E_{\text{idle}}}\;\; \left[\text{verified coherence units} \cdot \mathrm{J}^{-1}\right].$$

原始元件計數（`5,570` 細菌開放閱讀框、$8.6 \times 10^{10}$ 人類神經元，或 $2 \times 10^{12}$ 前沿神經網路權重）僅設定了上限容量包絡；實際 $\mathrm{CpJ}$ 受通訊通道是否閾值化、事件驅動以及是否對下游錯誤級聯進行門控（`CTA-T19` 到 `CTA-T23`）所支配。

<figure class="my-8">
  <img src="/figures/communication-avalanche/biological-to-bci-avalanche.svg" alt="暗色主題綜合圖，展示帶 A（保守的 Externalize-Gate-Transform 運算子及從 3.8 Ga EV 到 N-mind BCI 的 24 級時間線）、帶 B（預登記模型 CA-M1 至 CA-M5 的經驗曲線）和帶 C（四階段神經與旁分泌介面演進）。" />
  <figcaption>圖 1. 保守的外部化-攝取-棘輪環路跨越 24 級進化目錄（<code>CL01</code> 到 <code>CL24</code>），預登記模擬輸出（<code>CA-M1</code> 到 <code>CA-M5</code>，<code>seed = 20261123</code>，<code>board_metered = false</code>），以及已建立臨床神經技術（<code>[E]</code>）與投機性多腦橋接（<code>[S]</code>）之間的邊界。</figcaption>
</figure>

---

<div id="2-the-38-billion-year-biological-escalation-ladder-cl01-to-cl06" class="anchor-alias" aria-hidden="true"></div>

## 2. 38億年生物升級階梯（`CL01` 至 `CL06`）

目錄 `openie-research-experiments/communication-avalanche/catalogs/evolutionary-communication-ladder.csv`（`CL01` 至 `CL24`）記錄了 24 個進化、文化、計算與神經技術層級，並明確給出了各層級的底層載體、受體門控、測量尺度與證偽條件。六個奠基性生物學轉變（`CL01` 至 `CL06`）表明，多細胞化主要是在基本保守的胞內機制之上，透過創新**細胞間通訊與封閉性門控**而實現的（`[E]`）：

| 層級 | 大致年代 | 生物系統 | 外化底物與受體門控 | 實測基因組或生理尺度 | 證偽判據 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **`CL01`** | `~3.8 Ga`（前`LUCA`候選） | 三域膜泡（`EVs`） | `20-400 nm`脂雙層小包，攜帶`RNA`、蛋白質和代謝物；經內吞或融合攝取 [25] | 在細菌、古菌和真核生物中保守；保護不穩定的貨物免受胞外核酸酶/蛋白酶降解 | 在基礎古菌與細菌類群中缺乏保守的囊泡形成生物物理機制 |
| **`CL02`** | `~3.5 Ga` | 細菌群體感應（*Vibrio fischeri*、*Pseudomonas aeruginosa*） | 可擴散的`AHL`/`AIP`自誘導素，與`LuxR`/`LasR`/`RhlR`或`LuxPQ`結合，協同Hill指數$n_H \ge 2$ [37, 42] | 在*P. aeruginosa*中調控`>300`至`~600`個（約`~5,570`個`ORFs`中的`~6%-10%`，即基因組的`~6%-10%`）`ORFs` [37] | 在低密度平流沖刷條件下，組成型胞外產物分泌者勝過受群體感應調控的野生型 |
| **`CL03`** | `~3.43至2.6 Ga` | 絲狀藍細菌（*Anabaena*/*Nostoc*；太古宙疊層石） | 透過`SepJ`、`FraC`/`FraD`和`SepI`奈米孔陣列進行胞質蔗糖/穀氨酸交換，並由`Ca2+`觸發塞子/帽閉合 [1, 24, 49] | 在約`~100`個細胞的固氮絲狀體中，有`~15 nm`門控通道；受脅迫細胞可在數秒內被封閉 [49] | 鎖定開放的`SepJ`/`FraCD`塞子突變體，在單細胞裂解後未表現出多細胞絲狀體的額外死亡 |
| **`CL04`** | `~1.0至0.6 Ga` | 社會性變形蟲聚集（*Dictyostelium discoideum*） | 螺旋狀胞外`cAMP`脈衝（週期約`~6 min`），由具有不應期適應的`cAR1-cAR4` `GPCRs`感知 [19, 26] | 聚集$10^4$至$10^5$個細胞；發育必需基因中約`~80%`（`76%-84%`）為古老基因，而新出現的約`~20%`富集分泌型和跨膜型感測器 [26] | 清除胞外`cAMP`接力和細胞黏附識別後，子實體形態發生仍保持完整 |
| **`CL05`** | `~0.8至0.6 Ga` | 群體領鞭毛蟲（*Choanoeca flexa*、*Salpingoeca rosetta*） | 視紫紅質-`cGMP`收縮性 [8]，以及由`VGCC`介導的群體`Ca2+`瞬變（`RGECO1`成像） [15] | 在真正的神經元出現之前，同步`10`至`500`個領細胞的纖毛停止運動和頂-基翻轉 | 遺傳或藥理學阻斷`VGCC`後，群體範圍的同步纖毛停止和去極化仍然保留 |
| **`CL06`** | `~0.54 Ga`（寒武紀） | 早期後生動物/刺胞動物及脊索動物縫隙連線 | 透過趨同的innexin/pannexin及脊索動物connexin半通道實現直接離子耦合以及`<1 kDa`的`IP3`/`cAMP`耦合 [45] | 組織尺度的上皮和神經肌肉片層（$10^5$至$10^{11}$個細胞），受電壓、`pH`和損傷`Ca2+`門控 | 高`Ca2+`連線處去耦聯功能喪失後，旁觀細胞的代謝崩潰不再沿耦聯上皮傳播 |

以下三條定量結論直接來自原始生物學記錄（`[E]`）：

1. **閾值公共品門控（`CL02`）**：首先由 Nealson、Platt 和 Hastings 透過 *Vibrio fischeri* 生物發光的自誘導作用表徵（1970、1979 年）[42]，並由 Miller 和 Bassler（2001 年）[37] 在革蘭氏陰性和革蘭氏陽性電路中進行了調查，群體感應在胞外自誘導物濃度跨越合作解離閾值 $K$ 之前，會抑制代謝代價高昂的分泌毒力因子、鐵載體、彈性蛋白酶和生物膜。Schuster 等人（2003 年）[37] 在 *Pseudomonas aeruginosa* 中的微陣列轉錄組學研究表明，有 `315` 至 `>500` 個基因（約佔其 `~5,570` 個 `ORF` 的 `~6%` 至 `10%`）受 `LasR`/`RhlR` 醯基高絲氨酸內酯級聯調控。細胞並非輪詢中央時鐘，而是局部整合化學濃度梯度。

2. **物理電路斷路器使多細胞共享得以存活（`CL03`、`CL06`）**：在細胞間共享細胞質會產生直接脆弱性：局部捕食或膜破裂將耗盡整個絲狀體，除非連線在損傷時關閉。早期太古宙疊層石礁（`~3.43 Ga`，Allwood 等人 2006 年）[1] 證明了古代微生物墊的組織，而 Weiss 等人（2019 年）[49] 對 *Anabaena* 隔膜連線的冷凍電子斷層掃描，以及 `SepJ` 和 `SepI` 的分裂體/隔膜表徵（Flores 等人 2018 年；Springstein 等人 2020 年）[24] 揭示了一種蛋白質奈米孔管-帽-塞元件，其功能上與後生動物的 pannexin/connexin 間隙連線趨同（Panchin 等人 2000 年）[45]。應激或離子載體誘導的 `Ca2+` 內流會重排帽-塞模組以可逆地封閉孔道，從而隔離裂解細胞，同時在完整鄰近細胞間保留固氮異形胞代謝物交換（`CTA-T15`）。

3. **多細胞性複用胞內計算併發明外部化輸入/輸出（`CL04`、`CL05`）**：對 *Dictyostelium discoideum*（`~12,500` 個基因，Eichinger 等人 2005 年）[19] 的測序以及對所有主要網柄菌綱分支的基因組比較（Glockner 等人 2016 年）[26] 顯示，大約 `80%` 的發育必需基因在孤獨變形蟲親緣中先於多細胞性存在；譜系特異的 `~20%` 則高度富集於分泌型和跨膜識別/訊號蛋白。同樣，在領鞭毛蟲（動物最近的單細胞和群體姐妹群）中，Brunet 等人（2019 年）[8] 在 *Choanoeca flexa* 中發現了光調控的集體片狀反轉，而 Colgren 和 Burkhardt（2025 年）[15] 在 *Salpingoeca rosetta* 中證明，電壓門控鈣通道（`VGCCs`）在突觸進化出現之前即可傳播群體範圍的電/鈣波，協調同步纖毛停滯和收縮。

<figure class="my-8">
  <img src="/figures/communication-avalanche/three-phase-ratchet-anatomy.svg" alt="四行微觀解剖比較保守的 Externalize、Threshold-and-Gate Ingest 和 Non-Regressing Ratchet Transform 階段在細菌/藍綠菌、動物資訊素/群體、 人類文化以及已證實的數字/神經基質中的差異。" />
  <figcaption><strong>圖 2.</strong> 保守的三相運算元 $(\mathcal{E}, \mathcal{G}, \mathcal{T})$ 在四類基質中的微觀解剖：微生物群體感應及 <code>SepJ</code> 奈米孔門控、非神經/動物場協調、人類外部賬本以及加密證實的多器官軟體和可選神經橋接。</figcaption>
</figure>

---

<div id="3-cross-species-stigmergy-mycorrhizal-critique-and-executed-models-ca-m1-to-ca-m5" class="anchor-alias" aria-hidden="true"></div>

## 3. 跨物種刺激協作（Stigmergy）、菌根批判與已執行模型（`CA-M1` 至 `CA-M5`）

<div id="31-cross-species-decentralized-coordination-and-candid-evidence-boundaries-cl07-to-cl13" class="anchor-alias" aria-hidden="true"></div>

### 3.1 跨物種去中心化協調與審慎的證據邊界（`CL07` 至 `CL13`）

除組織連線之外，自由運動的生物體還會將空間與運動學狀態直接外化到環境場中（`[E]`）：

* **群聚資訊素與原質團外部化記憶（`CL08`，`CL10`）**：Grasse (1959) 和 Theraulaz 與 Bonabeau (1999) [27] 在社會性昆蟲（*Bellicositermes*、*Cubitermes*）中證明，建築本身即為通訊通道：工蟻對局部浸有資訊素的土壤曲率作出響應，而無需藍圖。在無神經合胞體黏菌 *Physarum polycephalum* 中，Nakagaki、Yamada 和 Toth (2000) [40] 展示了最短路徑迷宮求解，Tero 等 (2010) [40] 表明適應性 Poiseuille 原生質管在成本、運輸效率和容錯性上與東京鐵路網相當，而 Reid 等 (2012) [40] 證明 *Physarum* 會沉積細胞外非活黏液墊，作為外部化空間記憶以逃脫 U 形陷阱，若置於預塗黏液的瓊脂上則失效。
* **符號向量舞蹈、拓撲叢集、特徵哨聲與集體電感知（`CL09`，`CL11`，`CL12`，`CL13`）**：蜜蜂（*Apis mellifera*）將花源距離和太陽方位編碼為搖擺舞持續時間與角度（von Frisch 1967）[48]。Ballerini 等 (2008) [3] 和 Cavagna 等 (2010) [11] 對椋鳥（*Sturnus vulgaris*）群飛的三維立體重建揭示，每隻鳥跟蹤一個 **拓撲** 鄰域，即 `k ~ 6 to 7` 個最近鄰居，與叢集密度無關，從而產生無標度速度漲落關聯，其關聯長度隨叢集尺度線性增長（$\xi \propto L$，$\xi / L \approx 0.35$）。寬吻海豚（*Tursiops truncatus*）廣播並聲學複製個體化的調頻特徵哨聲，這些哨聲作為指稱性身份標籤獨立於嗓音音色（Caldwell 和 Caldwell 1965；Janik 和 Sayigh 2013）[10, 30]。叢集魚類將 `<10 ms` 側線流體力學耦合（Partridge 和 Pitcher 1980）與集體主動感知相結合：Pedraja 和 Sawtell (2024) [46] 在弱電魚 *Gnathonemus petersii* 中證明，同種魚的電器官放電（`EODs`）可照亮陰影物體，並將電定位範圍擴充套件兩至三倍。
* **菌根真菌轉移與母樹過度詮釋（`CL07`）**：Simard 等 (1997) [48] 在野外採用互惠 $^{13}\mathrm{C}$ 和 $^{14}\mathrm{C}$ 脈衝標記，證明 *Betula papyrifera* 與 *Pseudotsuga menziesii* 幼苗間透過外生菌根菌絲實現雙向碳轉移，且淨轉移受遮蔭調控。然而，科學誠實性要求將該發現與 Karst、Jones 和 Hoeksema (2023) [32] 的系統審計配對，後者遍歷林業文獻後指出，正向引用偏差和未受控混雜因素（根接、土壤擴散、真菌保有碳保留以及幼苗死亡率）**不** 支援流行的“母樹”親緣利他或目的論預警廣播主張。在我們的框架中，菌根轉移仍為真實源-匯生物物理耦合（`[E]` 表示菌絲資源通量），而適應性母體訊號意圖則被歸類為未經證實的（`[S]` / 有爭議）。

<div id="32-pre-registered-deterministic-model-suite-ca-m1-to-ca-m5-seed--20261123" class="anchor-alias" aria-hidden="true"></div>

### 3.2 預註冊確定性模型套件（`CA-M1` 到 `CA-M5`，`seed = 20261123`）

為可復現地測試 Rungs `CL02`、`CL03`、`CL08`、`CL12` 和 `CL19` 的數學機制，`PREREG_cta_models.json`（`SHA-256: 475a89e3fe6157238560ac5876b52791b22a67a9d3260c68111a1b76b89ac9fa`）在執行 `run_cta_models.py`（`seed = 20261123`，`cta_models_results.json` `SHA-256: 54a7b2c177bc063e2536ae487cdb44b372f0ba6281514d8154c34b115b0b7914`）之前已鎖定。所有五個預註冊透過標準均已成功（`[M]`）：

| 模型 ID | 所建模的生物或文化機制 | 引數掃描（`seed = 20261123`） | 關鍵定量結果（`cta_models_results.json`） | 預註冊結論 |
| :--- | :--- | :--- | :--- | :--- |
| **`CA-M1`** | 合作希爾群體感應開關（`600 / 5,000` 個基因；分泌的公共品成本為持家基因的 `3x`） | `13` 種密度 $\rho/\rho_K \in [0.05, 4.0]$ $\times$ `3` 種擴散損失 $\times$ $n_H \in \{1, 2, 4\}$ + `2,000` 次噪聲試驗（$\bar{A}/K = 0.25$，$\sigma = 0.25\,K$） | 在 $\rho/\rho_K = 0.20$ 時：調控子 `ATP` 節約 `95.49%`（$n_H = 2$）和 `99.17%`（$n_H = 4$）（全細胞 `ATP` 分別節約 `27.72%` 和 `28.79%`）；過早噪聲激發從 `51.90%`（$n_H=1$）$\to$ `17.75%`（$n_H=2$，`2.92x`）$\to$ `4.45%`（$n_H=4$，`11.66x`） | **透過**（`>= 70%` 節約；`>= 2.0x` 噪聲抑制） |
| **`CA-M2`** | `20` 個細胞的藍細菌絲狀體，在細胞 `0` 裂解後具有 `Ca2+` 門控的 `SepJ` 奈米孔 | `RK4`（`dt = 0.002 s`，`20.0 s` 時域）跨越 $\tau_{\text{close}} \in \{0.05, 0.15, 0.30, 0.60, 1.20, 2.50, 5.00\}\text{ s}$ 與無門控比較 | $\tau_{\text{close}} = 0.05\text{ s}$ 保留 `19 / 20`（`95.0%`）存活細胞和 `87.56%` 代謝池（`0.15-0.30 s` 時為 `90.0%`；`1.20 s` 時為 `80.0%`；`5.00 s` 時為 `25.0%`）；無門控孔塌陷至 `0 / 20`（`0.0%` 存活，`14.28%` 代謝池） | **透過**（`>= 90%` 快速門控 vs `<= 10%` 無門控） |
| **`CA-M3`** | 三維拓撲 $k = 7$ 群相對於固定度量半徑 $R_0$ 群在捕食者攻擊和 `4x` 徑向擴張下的表現 | $N \in \{64, 128, 256, 512\}$，每個 $(N, \text{rule})$ 有 `8` 次三維試驗，`64x` 體積擴張 | 拓撲 $k = 7$ 在所有 $N$ 下保持 `100.0%` 單組分 `LCC` 凝聚力（`1.0` 個組分，極化度 `0.976-0.986`，平均 $\xi / L = 0.3689$）；度量 $R_0$ 碎裂為 `57.0` 至 `467.5` 個片段（`LCC` 從 `4.30%` 降至 `0.68%`） | **透過**（`>= 98%` 拓撲 `LCC`；$\xi/L \in [0.25, 0.45]$；度量 `<= 40%`） |
| **`CA-M4`** | *Physarum* 泊肅葉網路 $\dot{D}_{ij} = |Q_{ij}|^\mu / (1 + |Q_{ij}|^\mu) - D_{ij}$ | `8` 節點多路徑橋（$\mu \in \{0.6, 1.0, 1.3, 1.8\}$）和 `16` 節點區域 `OD` 網格（$\mu \in [0.8, 2.0]$） | `8` 節點最短路徑通量份額從 `42.72%`（$\mu=0.6$）$\to$ `77.05%`（$\mu=1.0$）$\to$ `100.00%`（$\mu=1.3, 1.8$，非最短路徑 $D = 0.0$）；`16` 節點 $\mu=1.4$ 修剪 `30 -> 20` 條管道（`TL/MST = 1.3903`，`MD/MST = 0.8252`，`FT = 1.0000`，`FT/TL = 0.7192`） | **透過**（$\mu > 1$ 時 `>= 99%` 最短路徑通量） |
| **`CA-M5`** | `20` 代混合棘輪（每代 $N = 32$ 個代理，`30` 個譜系；在 `Gen 5` 移除 `4` 個合成示範者） | 在 `6` 步非近視谷景觀上的 `4` 種體制（陷阱 `0.40` vs 全域性最優 `1.00`） | `Gen 20` 最優代理份額：`0.00%`（`no_machine_baseline`，得分 `0.3689`），`29.27%`（`unverified_imitation`，得分 `0.6522`），`76.25%`（`prestige_biased_imitation`，得分 `0.9221`），以及 `100.00%`（`attested_externalized_library`，得分 `1.0000`，`30/30` 個譜系） | **透過**（`>= 99%` 經證實的保留；嚴格優於未驗證） |

值得注意的是，`CA-M4` 突出了一個精確的動力學邊界：因為 $f(Q) = Q^\mu / (1 + Q^\mu)$ 在 $\mu > 1$ 時於 $Q_{\text{infl}} = ((\mu - 1)/(\mu + 1))^{1/\mu}$ 處存在一個拐點，超線性最短路徑選擇嚴格執行在未飽和的生物通量視窗內（$|Q| < Q_{\text{infl}}$）；將源通量過驅動至飽和會使 $f(Q)$ 轉變為一個凹形平臺，從而保留並行冗餘管道。

<figure class="my-8">
  <img src="/figures/communication-avalanche/cross-species-thresholds-infographic.svg" alt="四面板定量彙總，展示預註冊模型 CA-M1 至 CA-M5 的希爾群體 ATP 節省、SepJ 絲狀體存活與閉合時間常數、三維拓撲 k=7 與度量叢集凝聚，以及 Physarum 剪枝加 Gen-20 文化鎖定。" />
  <figcaption><strong>圖 3。</strong> 來自預註冊確定性模擬套件 <code>CA-M1</code> 至 <code>CA-M5</code>（<code>seed = 20261123</code>，<code>SHA-256: 54a7b2c1…</code>）的定量曲線：合作希爾噪聲抑制與 <code>ATP</code> 守恆、<code>SepJ</code> 快速孔道封閉、無標度 <code>k = 7</code> 三維叢集在 <code>64x</code> 體積膨脹下的凝聚、<em>Physarum</em> 超線性最短路徑選擇，以及使用經認證人工製品庫的 <code>100.0%</code> 移除後文化保留。</figcaption>
</figure>

<div id="worked-example-1-biophysical-threshold-economics--why-a-lone-secreting-bacterium-goes-bankrupt-and-why-sepj-must-seal-in--030-s-ca-m1-ca-m2-cta-t11cta-t15" class="anchor-alias" aria-hidden="true"></div>

### 生物物理閾值經濟學，為什麼單個分泌細菌會破產以及為什麼 `SepJ` 必須在 `<= 0.30 s` 內密封（`CA-M1`，`CA-M2`，`CTA-T11`-`CTA-T15`）

要理解生物外部化為何既需要**協同啟用閾值**，也需要**快速故障遏制門控**，請追蹤 `CA-M1` 與 `CA-M2` 中執行的精確三磷酸腺苷（`ATP`）及代謝物方程（`seed = 20261123`，`board_metered = false`，`[M]`）：

1. **階段 1（有界示蹤訊號外部化與全分泌組成本對比）**：考慮一個模型細菌，具有 `5,000` 個開放閱讀框（`ORFs`），其基因組規模與 *Pseudomonas aeruginosa*（約 `~5,570` 個 `ORFs`）相當。`4,400` 個胞內管家代謝基因每個每細胞週期需要 `1.0` 個歸一化 `ATP` 單位（共 `4,400.0 ATP`），而 `600` 個群體感應調控基因（佔基因組的 `12.0%`：分泌型彈性蛋白酶、鐵載體、生物膜胞外多糖或 *Vibrio* 熒光素酶）具有 `3.0x` 的胞外合成與輸出成本（`1,800.0 ATP`）。一個無條件表達全部 `5,000` 個基因的組成型突變體，其能量消耗為：
   $$E_{\text{const}} = 4{,}400.0 + 1{,}800.0 = 6{,}200.0\;\text{ATP/cycle},$$
   其全部細胞能量預算的 `29.03%`（`1,800 / 6,200`）被用於輸出大分子，而當局部細胞密度 $\rho$ 遠低於群體感應閾值 $\rho_K$ 時，這些大分子會因平流沖刷而稀釋至功能濃度以下。相比之下，野生型 `LuxI`/`LasI` 只外排一種微小的醯基高絲氨酸內酯（`AHL`）示蹤分子，其成本為 $e_{\text{ext}} = 12.0\;\text{ATP/cycle}$（佔 $E_{\text{const}}$ 的 `0.19%`）。

2. **階段 2（亞閾值噪聲下的協同 Hill 門控）**：在浮游低密度條件 $\rho / \rho_K = 0.20$ 下（胞外自誘導物比值 $A / K = 0.20$，擴散損失為 `0.50`），理性 Hill 受體開關 $H_{n_H}(A/K) = (A/K)^{n_H} / [1 + (A/K)^{n_H}]$（`CTA-T11` 至 `CTA-T14`）在協同指數 $n_H \in \{1, 2, 4\}$ 下產生截然不同的代謝預算：
   - **單體受體（$n_H = 1$）**：$H_1(0.20) = 0.20 / 1.20 = 1/6 \approx 0.1667$，調控子耗能 $E_{\text{reg}}(1) = 12.0 + 1{,}800 \times (1/6) = 312.0\;\text{ATP}$（總計 `4,712.0 ATP`）。更糟的是，當擴散性微渦流注入亞閾值濃度漲落（$\bar{A}/K = 0.25$，高斯 $\sigma = 0.25\,K$，共 `2,000` 次試驗）時，$H_1$ 在 **`51.90%`**（`1,038 / 2,000`）的週期中出現過早的調控子啟用（$H_1 > 0.20$）。
   - **協同二聚體（$n_H = 2$，`LuxR` 類）**：$H_2(0.20) = 0.04 / 1.04 = 1/26 \approx 0.03846$，將調控子耗能大幅降至 $E_{\text{reg}}(2) = 12.0 + 69.231 = \mathbf{81.231\;\text{ATP}}$（調控子 `ATP` 節省 **`95.49%`**，全細胞 `ATP` 節省 `27.72%`，總計 `4,481.23 ATP`），並將過早的噪聲喚醒降低 `2.92x`，降至 **`17.75%`**。
   - **協同四聚體（$n_H = 4$）**：$H_4(0.20) = 0.0016 / 1.0016 \approx 0.001597$，將調控子耗能降至 $E_{\text{reg}}(4) = 12.0 + 2.875 = \mathbf{14.875\;\text{ATP}}$（調控子 `ATP` 節省 **`99.17%`**，全細胞 `ATP` 節省 `28.79%`，總計 `4,414.88 ATP`），並將誤喚醒降低 `11.66x`，降至 **`4.45%`**（`CTA-T13`）。

3. **第3階段（多細胞 `SepJ` 斷路器時序）**：當細胞透過約15 nm的藍藻隔膜奈米孔直接耦合（`CA-M2`，$L = 20$ 個耦合細胞，採用四階龍格-庫塔法 `RK4`，以 $\Delta t = 0.002\;\text{s}$ 積分，時長 `20.0 s`）時，終端 `cell 0` 在 $t = 0$ 發生膜裂解，形成即時的胞質匯。若由 $\text{Ca}^{2+}$ 觸發的 `SepJ` 帽塞關閉在 $\tau_{\text{close}} = 0.05\;\text{s}$ 內完成，`junction (0,1)` 將封閉至開放分數 `0.000`，保留 `cell 1` 代謝物池的 `90.48%`（遠端 `cell 19` 為 `93.86%`），並存活 **`19 / 20`（`95.0%`）** 個活細胞（絲狀體總容量的 `87.56%`）。當 $\tau_{\text{close}} \in [0.15\;\text{s}, 0.30\;\text{s}]$ 時，`cell 1` 經歷急劇的瞬時下降（代謝物從 `17.66%` 降至 `13.19%`），但封閉速度仍足夠快，可挽救 **`18 / 20`（`90.0%`）** 個細胞（容量由 `85.11%` 降至 `77.85%`）。關閉時間延長至 `0.30 s` 以上會引發漸進性旁觀者細胞崩潰（`1.20 s` 時為 `16 / 20 = 80.0%`；`5.00 s` 時為 `5 / 20 = 25.0%`），而未受控的鎖定開放突變體會使整條絲狀體降至 **`0 / 20`（`0.0%`）** 個活細胞（殘餘代謝物池 `14.28%`，`CTA-T15`）。

---

<div id="4-human-cultural-ratchet-extended-mind-machine-culture-and-the-digital-hive-mind-cl14-to-cl19" class="anchor-alias" aria-hidden="true"></div>

## 4. 人類文化棘輪、延展心智、機器文化與數字蜂群心智（`CL14` 至 `CL19`）

人類認知演化在不重寫皮層神經元生物物理特性的前提下擴大了集體產出，其途徑是逐步降低訊號損耗，並使人工製品的壽命與個體壽命脫鉤（`[E]`）：

1. **共享意向性、外部化賬本與累積文化（`CL14` 至 `CL17`）**：相對於成人大腦約 `20 W` 的功率預算（Balasubramanian 2021）[2]，顯性人類行為吞吐量平均約為 `~10 bit/s`（Zheng and Meister 2025）[50]，而跨 `17` 種語言的口語自然語言編碼速率約為 `~39 bit/s`（Coupe et al. 2019）[17]。儘管個體的序列瓶頸十分狹窄，共享意向性（Tomasello et al. 2005）與高保真的社會確認仍形成了**文化棘輪**（Tennie, Call, and Tomasello 2009）[48]。社會學與哲學著述將由此產生的宏觀結構界定為：集體意識（Durkheim 1893）、智慧圈（noosphere，Teilhard de Chardin 1955）[18]、**延展心智**（extended mind，外部筆記與符號構成認知加工的組成部分，Clark and Chalmers 1998）[14]，以及跨分組交換網路的全球資訊素式協調（stigmergic coordination，Heylighen 2007）[28]。書寫（`CL15`）、活字印刷與同行評議（`CL16`），以及基於內容定址的版本控制（`Git` 加自動化 `CI` 閘門，`CL17`），相繼取代了有損的口述記憶（$f^k$ 多跳衰減），轉而提供持久、可檢視的外部記錄。

2. **作為數字蜂群心智的稀疏 `MoE` 基礎模型（`CL18`）**：前沿神經架構日益將儲存引數總量（達到 $1 \times 10^{12}$ 至 $3 \times 10^{12}$ 個引數）與每個 token 的活躍計算量分離開來，其手段是稀疏 `MoE` 的 top-$k$ 路由（Fedus, Zoph, and Shazeer 2022）[21]，使每個 token 僅啟用約 `~3%` 至 `12%` 的專家權重。這類似於專化的多細胞分化（硬體分頁路由參見 *Downward LUT6 Compilation* [44]，`[same house]`）。原始引數量之於原始細胞數量，而協調路由與驗證決定 $\mathrm{CpJ}$。

3. **混合機器-人類文化棘輪與 `POLIS` 社會 (`CL19`)**：Brinkmann 等 (2023) [6] 形式化了**機器文化**，表明智慧機器現已充當文化變異生成器、選擇器和傳播者。關鍵的是，Brinkmann 等 (2026) [7] 的多代人機實驗室實驗表明，當深度強化學習代理發現了一種反直覺的非近視策略（`600` 名孤立人類參與者中有 `599` 名未能發現），且在初始世代後**完全移除**機器代理時，基於聲望的人類社會學習在 `15` 個混合種群中的 `9` 個（`60%`）中將機器發現的策略儲存至最終世代，使這些譜系中每一位最終世代參與者均為被移除機器代理的文化後代（`CA-M5` 同時再現了這種 `~60%-76%` 的聲望模仿永續性及其相對於 `100%` 認證人工製品庫的複製噪聲脆弱性）。作為補充，Zhuang (2025) [50] 引入了 `POLIS`（*The Ratchet Effect in Silico*），表明規模為 `1B` 至 `4B` 的 `LLM` 微型社會透過世代迴圈、同伴驗證、共享文化記憶和內化，可獲得 `+8.8` 至 `+18.9` 的基準點提升，機制消融實驗確認**同伴驗證**是主要的防退化棘輪運算元。

<div id="44-the-19502026-artificial-intelligence-ratchet-audit-ai01-to-ai38" class="anchor-alias" aria-hidden="true"></div>

### 4.4 1950-2026 人工智慧齒輪審計（`AI01` 到 `AI38`）

目錄 `openie-research-experiments/communication-avalanche/catalogs/ai-history-ratchet-1950-2026.csv`（`AI01` 到 `AI38`）審計了跨越 76 年（`1950` 到 `2026`）的 38 項基礎里程碑，透過將每個系統對映到精確保持的元組 `(externalized_signal_substrate, ingestion_routing_rule, threshold_or_verifier_gate, bottleneck_broken, failure_boundary_or_winter_cause)`（`[E]` 表示已發錶的歷史里程碑；`[T]`/`[M]` 表示 2026 年的下行編譯綜合）。從該結構視角審視，機器智慧的歷史既不是一連串不相關的架構時尚，也不是平滑均勻的密集浮點吞吐曲線。每一次持久的拐點都解鎖了 **新的外部化通訊通道並配以選擇性接納或儲存門**，而 **AI 冬季** 正好出現在外部化狀態在缺乏可追溯搜尋或可靠驗證門的情況下 proliferated：

<figure class="my-8">
  <img src="/figures/communication-avalanche/ai-history-ratchet-1950-2026.svg" alt="七個時代的階梯式齒輪時間線，從 1950 年的圖靈、IPL、感知器、Lisp 到 AI 冬季 I 與 II、反向傳播、LSTM、AlphaGo、稀疏 MoE、FunSearch、AlphaGeometry，以及 2026 年的 DES-10 數字酶合成。" />
  <figcaption><strong>圖 4.</strong> 七十六年人工智慧齒輪審計（<code>AI01</code> 到 <code>AI38</code>，<code>1950-2026</code>）。每一次向上跨越都將外部化表示與選擇性閾值或驗證門配對；<strong>AI 冬季 I</strong>（<code>1974-1980</code>）和 <strong>AI 冬季 II</strong>（<code>1988-1993</code>）對應於精確的門/攝取失效，其中無指導的 $O(b^d)$ 搜尋、非貝葉斯確定因素漂移（<code>CTA-T1</code>、<code>CTA-T2</code>）或梯度消失阻礙了每焦耳相干性。</figcaption>
</figure>

1. **第一時代（`1950-1965` · 符號與閾值起源，`AI01`-`AI06`）**：圖靈（1950）[87]以可外部觀測的電傳令牌通道取代了不可觀測的心智主義，開創了該領域（`AI01`）。不過，純粹的對話不可區分性缺乏內部真值驗證器。兩年後，夏農的機電老鼠 *Theseus*（`1952`，`AI02`）[82]在矽前體硬體中展示了物理層面的痕跡協同：迷宮下方的 `75` 個電話繼電器以 `5 × 5` 的結構儲存了 `2` 位的最近出口向量，使老鼠能將試錯過程中的撞牆事件外部化為 $O(1)$ 的持久空間查詢表。紐厄爾與西蒙的 *邏輯理論家*（`1956`，`AI03`）[75]在資訊處理語言（`IPL`）中發明了動態指標連結串列結構，用於外部化子目標證明樹（證明了 *Principia Mathematica* 中 `52` 條定理裡的 `38` 條）。麥卡錫（`1960`，`AI05`）[71]以同像性的 `Lisp` S 表示式統一了可執行程式碼與符號資料。羅賓遜（`1965`，`AI06`）[78]則將一階演繹壓縮為單一的、可由機器檢驗的歸結與合一關口（推導出空子句 `[]`）。與此同時，羅森布拉特（`1958`，`AI04`）[80]提出了亞符號的 `Perceptron`，它在硬線性階躍門 $\mathbf{w}^\top \mathbf{x} \ge \theta$ 之下對感光訊號進行加權求和。

2. **第二時代（`1969-1981` · 規則庫、Actor、黑板與 AI寒冬I的精確診斷，`AI07`-`AI10`）**：明斯基與帕珀特（`1969`，`AI07`）[73]以代數方法證明，單層的 `1` 階閾值門無法表示奇偶性（`XOR`）或全域性拓撲連通性。由於當時沒有能夠穿越多層階躍門的低成本信用分配通道，亞符號研究陷入停滯。符號工程則以三種方式作出回應：將人類領域啟發式經驗外部化為模組化的 `if-then` 產生式規則（`Heuristic DENDRAL` 與 `MYCIN`，`1971-1976`，`AI08`）[55, 84]；非同步點對點的 `Actor` 郵箱（`Hewitt, Bishop, and Steiger 1973`，`AI09`）[64]；以及多專家的 `Hearsay-II` 黑板工作區（`Erman et al. 1980`，`AI10`）[60]。**`Hearsay-II` 揭示了AI寒冬I（`1974-1980`）的精確機制成因**：相互獨立的知識源（`KSs`）透過共享的多層黑板實現了清晰通訊，**但人工編寫的確定性規則既缺乏從嘈雜聲學波形進行可微感知輸入的能力，也缺乏低成本的習得搜尋先驗**。在缺少可靠梯度或可採納剪枝關口的情況下，相互競爭的句法假設引發了 $O(b^d)$ 的組合分支爆炸；與此同時，啟發式的 `MYCIN` 式確定性因子（`CF`）在多跳傳播中累積了非貝葉斯漂移（`CTA-T1`）。隨著詞表規模與規則數量超過 $10^3$，`CpJ` 隨之崩塌。

3. **第三時代（`1982-1998`，梯度通道、圖形化訊息傳遞與門控記憶，`AI11`-`AI17`）**：復甦源於發明了連續且具有機率合理性的通訊通道。Hopfield（`1982`，`AI11`）[66] 將聯想回憶刻畫為 Lyapunov 能量鬆弛（$\Delta E \le 0$）；Rumelhart、Hinton 與 Williams（`1986`，`AI12`）[81] 確立了反向模式反向傳播，將其作為一種向後傳播誤差的通道，突破了隱藏層 `XOR` 障礙；Pearl（`1988`，`AI13`）[77] 以基於 `d`-分離門控的信念傳播取代了不一致的確定性因子（Certainty Factors），其作用物件為貝葉斯有向無環圖（`DAGs`）；Watkins 與 Dayan（`1989/1992`，`AI14`）[89] 透過時序差分（`TD`）`Q-learning` 將延遲的環境獎勵向後廣播；LeCun 等人（`1989/1998`，`AI15`）[69] 在 `ConvNets`（`LeNet-5`）中實施了平移等變的權重共享；Cortes 與 Vapnik（`1995`，`AI16`）[56] 將決策邊界外部化為稀疏的 Karush-Kuhn-Tucker（`KKT`）支援向量。關鍵在於，**第二次 AI 寒冬（`1988-1993`）**既反映了專用 Lisp 硬體在通用微處理器衝擊下的經濟性崩潰，也反映了深層飽和 Sigmoid 網路中梯度指數級消失的問題（即反向形式的 `CTA-T2`）。Hochreiter 與 Schmidhuber（`1997`，`AI17`）[65] 透過發明長短期記憶網路（`LSTM`）解決了時間維度上的梯度消失問題：其核心是一個線性的恆定誤差傳送帶（`CEC`），並受到取值於 $[0,1]$ 的乘性輸入門、遺忘門與輸出門保護，**這正是藍藻 `SepJ` 奈米孔（`CL03`）的精確計算類比**，能夠在 `>1,000` 個迴圈步中，將儲存的梯度狀態密封起來，抵禦噪聲化的讀寫擾動。

4. **時代 IV (`2006-2016` · 共享語料庫、跳過高速公路、軟注意力與自我對弈棘輪、`AI18`-`AI23`)**：Coulom (`2006`) 和 Kocsis 及 Szepesvari (`2006`) (`AI18`) [57] 將非對稱前瞻統計外部化為置信上限樹 (`UCT`) 蒙特卡羅樹搜尋 (`MCTS`)。Deng 等人的眾包驗證 `14M` 影象 `ImageNet` 賬本 (`2009`) 與 Krizhevsky、Sutskever 和 Hinton 的雙 `GPU` `ReLU` `AlexNet` (`2012`, `AI19`) [59, 68] 點燃了現代規模；Mikolov 等人的 `Word2Vec` (`2013`) 和 Mnih 等人的 `DQN` 迴圈經驗回放緩衝區 (`2015`, `AI20`) [72, 74] 穩定了連續向量幾何和離策略 `RL`；Goodfellow 等人的生成對抗網路 (`GANs`, `2014`) 以及 Bahdanau、Cho 和 Bengio 的基於內容的軟注意力 (`2015`, `AI21`) [53, 62] 引入了競爭性判別器門控和動態對齊；He 等人的 `ResNet` (`2016`, `AI22`) [63] 在 `152+` 層之間建立了無衰減的恆等跳躍高速公路 ($\mathbf{y} = \mathbf{x} + \mathcal{F}(\mathbf{x})$)。時代 IV 的高潮是 Silver 等人的 `AlphaGo` 和 `AlphaZero` (`2016-2017`, `AI23`) [85] 閉合了一個雙向 **`MCTS` $\leftrightarrow$ 策略/價值自我對弈蒸餾棘輪**：神經直覺修剪 `MCTS` 分支，`MCTS` 搜尋外部化改進的訪問分佈 $\pi_{\text{MCTS}}$，以及一個精確的確定性遊戲規則驗證器 (`>= 55%` Elo 門控) 防止了退化 (`CTA-T5`)。

5. **時代 V (`2017-2022` · 全對全注意力、稀疏 `MoE`、`Evoformer` 與人類反饋門控、`AI24`-`AI28`)**：Vaswani 等人的 `Transformer` 和 Gilmer 等人的訊息傳遞神經網路 (`MPNN`, `2017`, `AI24`) [61, 88] 用 $O(1)$ 跳隨機訪問鍵值 (`KV`) 和分子圖訊息傳遞取代了序列迴圈。Shazeer 等人 (`2017`) 和 Fedus、Zoph 及 Shazeer (`2022`, `AI25`, `CL18`) [21, 83] 引入了 top-$k$ `Sparse MoE` 條件路由 (`~3%-12%` 活躍權重/詞元)。Brown 等人的 `GPT-3` 和 Lewis 等人的檢索增強生成 (`RAG`, `2020`, `AI26`) [54, 70] 將網路語料庫上下文條件化與非引數化文件索引配對。Jumper 等人的 `AlphaFold 2` (`2021`, `AI27`) [67] 透過將多序列比對 (`MSA`) 協同進化統計與成對殘基幾何經三角形更新和 `SE(3)` 等變不變點注意力 (`IPA`) 耦合，解決了單體蛋白質摺疊問題。最後，Ouyang 等人的 `InstructGPT` (`RLHF`)、Wei 等人的思維鏈 (`CoT`) 以及 Yao 等人的 `ReAct` (`2022-2023`, `AI28`) [76, 90] 將中間工作記憶外部化為自然語言詞元草稿本和工具觀測迴圈，解鎖了多步合成，同時也暴露了時代 V 的失效模式：$O(L^2)$ `KV` 焦耳消耗、諂媚的人類偏好漂移，以及 `3.71x` 未經驗證的多智慧體轉錄膨脹 (`Arm C` in `CTA-E2`)。

6. **時代 VI (`2023-2025` · Verifier-Gated Search, Latent World Models & Machine Culture, `AI29`-`AI34`)**: Assran, LeCun 等人 的 `I-JEPA` (`2023`, `AI29`) [52] 透過在抽象潛在空間直接預測掩碼目標，消除了浪費的表面畫素重建。Brinkmann 等人 (`2023, 2026`) 與 Zhuang 的 `POLIS` (`2025`, `AI30`, `CL19`) [6, 7, 50] 證明了去除後文化鎖定以及同行驗證的 `LLM` 檔位收益。Romera-Paredes 等人的 `FunSearch` (`2024`, `AI31`) [79] 將 `LLM` 程式碼突變與跨進化島嶼的精確沙箱適應度評估器耦合，Trinh 等人的 `AlphaGeometry` (`2024`, `AI32`) [86] 將神經輔助點提議與可靠的演繹資料庫加代數規則 (`DD+AR`) 引擎配對（在 30 道奧林匹克幾何題中 25 題零幻覺證明）。Anthropic 的 `Model Context Protocol` (`MCP`, `2024`, `AI33`) [51] 標準化了帶型別的 `JSON-RPC 2.0` 工具模式（`N + M` 與 $N \times M$ 介面卡），`DeepSeek-R1` (`2025`, `AI34`) [58] 透過群相對策略最佳化 (`GRPO`) 證明了純強化學習對確定性數學/編譯驗證器的自我驗證能力，然而仍在重複的結構化問題類上重新消耗數千個思考代幣（`~10-50+ J`）。  

7. **時代 VII (`2026` · Downward Crystallization & Digital Enzymatic Synthesis, `AI35`-`AI38`)**: 伴隨的 Open Interface Engineering 研究 `[same house]` [44] 與本工作共同閉合了缺失的向下迴圈：`Shape D` (`DNULLMM1`, `AI35`) 將已驗證的修復凍結為 $O(1)$ `1.77 µJ` 記憶體對映雜湊表；`AirMoL` 與 `Downward LUT6 Compilation` (`AI36`) 將熱點決策路徑編譯為 `81 × RAMB36E2` 單週期硬體查詢頁（`0` `DSP48E2` 切片，`~12 pJ` `est_j`）；`RCE` + `FormEBM` (`AI37`) 將 `47.09 mJ` 潛能預過濾器（`0.8922` `AUROC`，`2.39x` 更少的檢查呼叫）與 `~49 mJ` Reality Code Engine (`RCE`) 檢查器（比前沿模型呼叫便宜 `1,718x`）配對；`CTA` / `DES-10` (`AI38`, `CL20`) 將所有 `10` 人工智慧陣營統一在 `< 1 mJ` `BLAKE3` + `Ed25519` 數字酶以及可證明的四層向下編譯器（`CTA-T32` 到 `CTA-T45`）之下。

| 時代與目錄跨度 | 代表性里程碑（`ai-history-ratchet-1950-2026.csv`） | 外部化訊號基底（$\mathcal{E}$） | 選擇性閾值或驗證門（$\mathcal{G}$） | 解鎖的瓶頸（$\mathcal{T}$） | 停滯邊界或AI寒冬機制 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **時代 I（`1950-1965`）** `AI01`-`AI06` | 圖靈電傳對話 [87]；Shannon *Theseus* [82]；*Logic Theorist* `IPL` [75]；`Perceptron` [80]；`Lisp` [71]；Robinson 歸結 [78] | 電傳字元令牌、`75` 繼電器迷宮鎖存器、堆連結的 `IPL`/`Lisp` S-表示式、電位器權重、`CNF` 子句 | 人類對話裁判、觸鬚繼電器鎖存、公理恆等、步進裕量 $\mathbf{w}^\top \mathbf{x} \ge \theta$、空子句 `[]` | 物理化的符號遞迴、同像性程式碼即資料、$O(1)$ 繼電器資訊素式協同，以及單規則合一 | `Perceptron` 一階 `XOR` 上限 [73] 與指數級 $O(b^d)$ 符號子句爆炸 |
| **時代 II（`1969-1981`）** `AI07`-`AI10` | Minsky-Papert `XOR` [73]；`DENDRAL`/`MYCIN` [55, 84]；`Actors` [64]；`Hearsay-II` 黑板 [60] | 模組化 `if-then` 產生式規則、非同步 `Actor` 訊息、共享的多層級語音 `Blackboard` | 前提閾值（`CF > 0.2`）、郵箱封裝、機會主義 `KS` 焦點評分 | 將領域啟發式與併發專家模組從單體控制迴路中解耦 | **AI 寒冬 I（`1974-1980`）**：生硬的手工編寫 `KSs` 缺乏可微攝入或低成本搜尋先驗 $\to$ $O(b^d)$ 停滯與 `CF` 漂移 |
| **時代 III（`1982-1998`）** `AI11`-`AI17` | Hopfield [66]；反向傳播 [81]；Pearl `DAG` [77]；`Q-learning` [89]；`ConvNet` [69]；`SVM` [56]；`LSTM` [65] | Ising 耦合、反向模式 $\partial\mathcal{L}/\partial z$、`DAG` $\pi/\lambda$ 訊息、`TD` 誤差、共享核、`CEC` 細胞狀態 | Lyapunov $\Delta E \le 0$、`d`-分離、Bellman 壓縮、`KKT` 間隔、`LSTM` 乘性門（`SepJ` 模擬） | 解鎖多層表示、相干因果推斷、原始畫素視覺以及 `>1,000` 步的時序記憶 | **AI 寒冬 II（`1988-1993`）**：Lisp 硬體崩潰、飽和 sigmoid 梯度消失，以及 $O(T)$ 順序 `RNN` 瓶頸 |
| **時代 IV（`2006-2016`）** `AI18`-`AI23` | `MCTS`/`UCT` [57]；`ImageNet`+`AlexNet` [59, 68]；`Word2Vec`+`DQN` [72, 74]；`GAN`+注意力 [53, 62]；`ResNet` [63]；`AlphaGo`/`Zero` [85] | `UCT` 展開樹、`14M` 影象賬本、回放緩衝、軟注意力對齊、恆等跳躍匯流排、自博弈 $\pi_{\text{MCTS}}$ | `UCT` 置信界、`ILSVRC` 預言機、凍結目標網路、判別器極小極大、`>= 55%` Elo 對局規則門 | 點燃 `GPU` 深度學習、`152+` 層梯度流，以及超人級神經 $\leftrightarrow$ 符號自博弈蒸餾 | 在平凡輸入上進行密集的全層前向掃描，以及兆焦耳級封閉世界模擬器依賴 |
| **時代 V（`2017-2022`）** `AI24`-`AI28` | `Transformer`+`MPNN` [61, 88]；`Sparse MoE` [21, 83]；`GPT-3`+`RAG` [54, 70]；`AlphaFold 2` [67]；`InstructGPT`+`CoT`+`ReAct` [76, 90] | 全對 `KV` 快取、top-$k$ 專家路由（`CL18`）、`MIPS` 文件段落、`MSA`$\leftrightarrow$配對張量、`CoT` 草稿區 | 縮放 softmax、top-$k$ 路由器（`3%-12%` 啟用）、`SE(3)` `IPA` 三角一致性、`RLHF` 獎勵 + 工具返回碼 | 並行化的 $O(1)$ 跳全域性上下文、萬億權重條件容量、原子級蛋白質摺疊，以及零樣本工具迴圈 | $O(L^2)$ `KV` 焦耳稅、諂媚性 `RLHF` 獎勵破解，以及 `3.71x` 未經證實的多智慧體文字漂移（`CTA-E2` `Arm C`） |
| **時代 VI（`2023-2025`）** `AI29`-`AI34` | `I-JEPA` [52]；*Machine Culture*+`POLIS` [6, 7, 50]；`FunSearch` [79]；`AlphaGeometry` [86]；`MCP` [51]；`DeepSeek-R1` [58] | 潛在目標塊、文化製品儲存（`CL19`）、進化程式碼島、歐幾里得證明狀態、`MCP` 模式、`<think>` 軌跡 | `EMA` 非坍縮、同儕驗證、沙箱適應度、`DD+AR` 證明引擎、`JSON` Schema、`GRPO` 編譯器/數學驗證器 | 已證明的外部驗證器可將隨機性 `LLM` 轉化為不回退的發現引擎（奧賽 `25/30`、極值數學） | 臨時性的兩派橋接，以及在重複的結構類別上從頭重新執行的 `10-50+ J` 思維軌跡 |
| **時代 VII（`2026`）** `AI35`-`AI38` | `Shape D` `DNULLMM1`；`AirMoL`/`LUT6`；`RCE`+`FormEBM`；`CTA` / `DES-10` [44] `[同一 house]` | 凍結的 `mmap` 案例槽、`81 × RAMB36E2` `LUT6` 頁、規範程式 `Forms`、`BLAKE3`+`Ed25519` `Phi_IR` 信封（`CL20`） | `SHA-256` 儲存凍結、`1` 週期真值表奇偶校驗、`~49 mJ` `RCE` 檢查器、`< 1 mJ` 加密 + `eventfd` + `SSP` + 沙箱門 | **閉合向下迴路**：`~15 J` 發現結晶為 `~15-49 mJ` 規則 $\to$ `1.77 µJ` 案例 $\to$ `~12 pJ` `LUT6` 反射（`0` 次錯誤提交） | 由精確攤銷證偽條件 $h_{\min} = E_{\text{comp}} / (N (c_{\text{high}} - c_{\text{low}}))$ 支配（`CTA-T45`） |

---

<div id="worked-example-2-historical-ratchet-diagnosis-19502026--why-1975-mycin-and-1980-hearsay-ii-stalled-into-ai-winter-i-while-2016-alphago-and-2024-funsearch-ignited-cta-t1cta-t6" class="anchor-alias" aria-hidden="true"></div>

### 例項2：歷史棘輪診斷（`1950`-`2026`），為何 `1975` 年的 `MYCIN` 與 `1980` 年的 `Hearsay-II` 在第一次AI寒冬中停滯，而 `2016` 年的 `AlphaGo` 與 `2024` 年的 `FunSearch` 點燃了新一輪浪潮（`CTA-T1`-`CTA-T6`）

將歷史人工智慧架構對映到三階段運算元 $(\mathcal{E}, \mathcal{G}, \mathcal{T})$ 上，可以解釋為什麼早期多模組系統會停滯，而現代的生成-驗證迴圈能夠實現超人類水平的鎖定（`[E]`，`[T]`）：

1. **為什麼 `MYCIN` (`1975`) 和 `Hearsay-II` (`1980`) 停滯不前**：
   - *外部化 ($\mathcal{E}$)*：`MYCIN` 將約 `450` 條人工編寫的 `Lisp` 產生式規則外部化，這些規則攜帶主觀確定性因子 (`CF`，$\mathrm{CF} \in [-1, 1]$)；`Hearsay-II` 將多粒度語音假設（聲學、音素、音節、詞法、短語）外部化到全域性共享黑板上，由 $K$ 個併發知識源 (`KS`) 輪詢。
   - *不健全門控 ($\mathcal{G}$)*：兩種架構均不具備精確保真接納門控 ($V(m) = 1 \not\Rightarrow \text{valid}(m)$)。由於 `MYCIN` 的 `CF` 組合代數將相關臨床證據視為條件獨立而未使用有向無環圖 (`DAG`) `d`-分離，連結 $k$ 條規則會累積校準漂移 $\mathrm{err}_0 + k\epsilon$ (`CTA-T1`) 並遭受乘性保真衰減 $f^k$ (`CTA-T2`：在每跳規則精度 $f = 0.92$、連結 $k = 12$ 條規則時，聯合有效性降至 $0.92^{12} = 0.3677$）。同時，`Hearsay-II` 的無閾值黑板迫使在噪聲自底向上音節片段上進行 $O(K \cdot |B|)$ 次排程器檢查 (`CTA-T9`)，將大部分計算仲裁花費在假陽性部分解析上。
   - *缺失向下提煉 ($\mathcal{T}$)*：將覆蓋範圍從 `450` 條擴充套件到 `4,500` 條規則需要人類專家手動審計成對規則互動，當維護能耗超過診斷收益時，便停滯進入 **AI Winter I**。

2. **為什麼 `AlphaGo` (`2016`) 和 `FunSearch` (`2024`) 點燃火花**：
   - *外部化 ($\mathcal{E}$)*：`AlphaGo` 將習得的策略和價值先驗 $(p_\theta, v_\theta)$ 外部化到顯式的蒙特卡羅樹搜尋 (`MCTS`) 狀態-動作表 $(N(s,a), Q(s,a))$ 中；`FunSearch` 將緊湊的 Python 優先順序函式（`10` 至 `30` 行程式碼，而非自然語言論文）外部化到多島進化程式資料庫中。
   - *健全確定性門控 ($\mathcal{G}$)*：`AlphaGo` 透過精確的圍棋棋盤規則門控合法轉移和終局結果；`FunSearch` 透過確定性組合見證檢查器門控每個語言模型變異（在毫秒內驗證精確的 cap-set 獨立性或裝箱容量）。任何幻覺或次優程式碼均獲得 `admittedWeight = 0` (`CTA-T3`, `CTA-T17`)，即使原始模型樣本中 >`99%` 為非改進樣本，也將島汙染嚴格保持在 `0.0%`。
   - *非退化鎖定 ($\mathcal{T}$)*：`AlphaGo` 將昂貴的多千次 rollout `MCTS` 分佈向下提煉為快速單遍神經權重，而 `FunSearch` 在各島間保留嚴格更高分的已驗證程式 ($Q(t+1) \ge Q(t)$, `CTA-T5`, `CTA-T6`)，將噪聲隨機提議轉化為永久的數學棘輪。

---

<div id="5-event-driven-attested-orchestration-five-host-fleet-telemetry-and-ten-camp-synthesis-cta-e1-to-cta-e5" class="anchor-alias" aria-hidden="true"></div>

## 5. 事件驅動的已證明編排、五主機艦隊遙測和十營合成 (`CTA-E1` 到 `CTA-E5`)

生物協作在第 2 節和第 3 節中考察的所有進化層級上依賴局部濃度梯度、協同啟用閾值和選擇性孔封閉，而非全域性時鐘滴答或未經驗證的廣播噪聲。將這些機制轉化為軟體工程可得到一種事件驅動的編排架構，其中異構計算核心和語言模型透過能量預算、密碼學已證明的通道進行通訊。本節闡述通訊工具雪崩（CTA）編排器的四個結構元件，列出已預註冊的偽造者（`F1` 至 `F6`，在執行前已透過安全雜湊演算法 `SHA-256` 摘要 `5739bcdd6c35662833a470bc56bd64f991774c2d920a5a9c059c0acebdf55e7f` 鎖定），並報告在三項實驗（`CTA-E1`、`CTA-E2`、`CTA-E3`）中於 20 執行緒 `13th Gen Intel Core i9-13900H` Linux 主機（`rustc 1.100.0`、`Python 3.14.4`）上執行的硬體測量。

<div id="51-measurement-grammar-and-telemetry-disclosure" class="anchor-alias" aria-hidden="true"></div>

### 5.1 測量語法與遙測披露

所有 `CTA-E1` 至 `CTA-E3` 中的本地處理器能耗數值均讀取自 Linux `sysfs` `powercap` 執行平均功率限制（Running Average Power Limit，RAPL）計數器，並採用包裹安全（wrap-safe）的 64 位累加，模數為 `max_energy_range_uj = 262,143,328,850` 微焦耳（`262.143 J`）。每項測量均嚴格遵循以下三條分離規則：

1. **片上 `reported_j` 與外部牆面功率的區分**：未接入外部串聯分流器或交流（AC）整機功率分析儀（`measured_j = None`，`board_metered = false`）。所有本地能量數值均標記為 `reported_j`。
2. **三路 RAPL 披露（`package-0`、`core` 與 `psys`）**：每項實驗均記錄 `intel-rapl:0`（`package-0`，中央處理器（CPU）與片上系統（SoC）插槽能量 `pkg_reported_j`）、`intel-rapl:0:0`（`core`，處理器核心平面能量 `core_reported_j`）以及 `intel-rapl:1`（`psys`，平臺計數器 `psys_reported_j`）。在該筆記本主機上，原始裝置製造商（OEM）嵌入式控制器（EC）韌體使 `intel-rapl:1`（`psys`）維持在約 `~0.202 W`（`~0.20 J/s`）的靜態待機速率，且當 `package-0` 從約 `~5.0 W` 的空閒功率升至單核負載下的約 `~27.7 W` 時，該速率並不隨之變化。因此，主要的本地每焦耳相干性（CpJ）依據動態 `pkg_reported_j` 計算（並同時報告 `core_reported_j`），而 `psys_reported_j` 則在每個 JSON 製品與賬本條目中原樣保留。
3. **本地焦耳與遠端雲端令牌的嚴格分離**：當某一實驗組呼叫遠端應用程式程式設計介面（API）大語言模型（LLM）時，遠端資料中心伺服器能耗嚴格記錄為 `not_available`，且絕不根據啟發式常數進行推算。精確的 API 呼叫次數、提示與補全令牌數，以及按公開標價計算的美元（USD）金額（`Claude Sonnet 5.5` 每百萬輸入令牌 `\$3.00`、每百萬輸出令牌 `\$15.00`）均與本地 `pkg_reported_j` 並列，單獨列為專用欄目報告。

<div id="52-orchestrator-architecture-attested-channels-and-min-cost-flow" class="anchor-alias" aria-hidden="true"></div>

### 5.2 編排器架構、可驗證通道與最小成本流

$G = (V, E)$ 表示由執行節點 $u \in V$ 構成的有向無環圖（DAG），節點間透過型別化有向通道 $(i, u) \in E$ 連線：

1. **異構執行池與 `cost_lut.json`**：確定性節點執行詞法和抽象語法樹（AST）解析（`parse_kernel`）、作用域、可變預設值以及型別強制分析（`static_type_scope_kernel`）、文件字串與代數不變數綜合（`test_gen_kernel`）、有界 AST/詞元修復（`det_patch_kernel`）以及隔離的行為準入（`diff_verifier_kernel`）。非確定性綜合（`llm_patch_proposer`）位於高成本升級分支。在編排執行之前，每個確定性核心和密碼學原語均在三個輸入規模桶（`< 320 B`、`320-640 B`、`> 640 B`）下進行效能剖析，並生成硬體金鑰化的查詢表（`cost_lut.json`）。
2. **恆定時間密碼學通道認證**：每條通道邊攜帶由傳送方確定性 `Ed25519` 金鑰對簽名的信封（透過 `ed25519-dalek` 實現的 `64` 位元組請求評議（RFC）`8032` 嚴格簽名），簽名覆蓋域分離的頭部和負載位元組的 `256` 位 `BLAKE3` 摘要。接收節點在改變節點狀態之前，檢查傳送方授權、恆定時間 `BLAKE3` 摘要相等性、嚴格 `Ed25519` 簽名有效性以及 JavaScript 物件表示法（JSON）幀完整性。
3. **逐次最短路徑（SSP）最小成本流排程器**：給定來自 `cost_lut.json` 的邊容量 $c(i, u)$ 和微焦耳縮放權重 $w(i, u)$，編譯後的 Rust 排程器計算從源 $s$ 到提交匯 $t$ 的需求 $D$ 的最小成本流：

$$
\min_{f} \sum_{(i, u) \in E} w(i, u)\, f(i, u) \quad \text{subject to} \quad 0 \le f(i, u) \le c(i, u), \quad \sum_{i} f(i, u) - \sum_{v} f(u, v) = b(u),
$$

使用 Bellman-Ford 初始節點勢 $\pi(u)$ 後接 Johnson 縮減成本 Dijkstra 增廣 $w_{\pi}(i, u) = w(i, u) + \pi(i) - \pi(u) \ge 0$。由於排程僅依賴圖拓撲和 `cost_lut.json`，`SSP` 僅在拓撲週期 `0` 執行一次（對於 `CTA-E2` 池為 `2.11 µs`），且僅當節點退出或加入時重新計算（每時鐘排程開銷為 `0`）。
4. **閾值積分-發放喚醒（零時鐘，零輪詢）**：每個節點 $u$ 針對傳入加權訊號 $s_i$ 維護累積膜電位 $V_u$：

$$
V_u(t) = \sum_{(i, u) \in E} w_{iu}\, s_i(t), \qquad \text{fire}(u) \iff V_u(t) \ge \theta_u.
$$

工作執行緒透過 `eventfd`（`EFD_CLOEXEC`）在 Linux 核心中阻塞，當 $V_u < \theta_u$ 時消耗零 CPU 週期。上游節點 $i$ 僅在閾值跨越躍遷 $V_u < \theta_u \to V_u \ge \theta_u$ 時向 `eventfd` 寫入。每次發放均向能量賬本追加一條不可變收據 `(trace_id, step_idx, node_id, input_blake3, output_blake3, ed25519_sig_prefix, verify_ns, psys_reported_j, pkg_reported_j, latency_ms, potential_v, threshold_theta)`。

| 池元件 / 原語 | 桶 / 負載 | 平均延遲 | `pkg_reported_j` 每次操作 | `core_reported_j` 每次操作 | 在編排圖中的角色 |
| :--- | :--- | ---: | ---: | ---: | :--- |
| `parse_kernel` | `320-640 B` (`200` runs) | `56.90 µs` | `1.38 mJ` | `1.16 mJ` | 詞法括號棧與抽象語法樹定位 |
| `static_type_scope_kernel` | `320-640 B` (`200` runs) | `29.26 µs` | `0.64 mJ` | `0.55 mJ` | 未繫結符號、可變預設值、強制轉換 |
| `test_gen_kernel` | `320-640 B` (`200` runs) | `13.33 µs` | `0.36 mJ` | `0.30 mJ` | 公開文件測試與代數不變式合成 |
| `det_patch_kernel` | `320-640 B` (`200` runs) | `601.60 µs` | `15.73 mJ` | `13.35 mJ` | 受限抽象語法樹/標記補丁合成（`<= 16` 次嘗試） |
| `diff_verifier_kernel` | `320-640 B` (`200` runs) | `47.67 µs` | `1.12 mJ` | `0.95 mJ` | 隔離執行、重複呼叫與屬性門 |
| Rust `BLAKE3` + `Ed25519` verify | `64 B` (`50,000` runs) | `26.05 µs` (`p50 25.95 µs`) | `643.03 µJ` | `543.65 µJ` | 常時通道封裝驗證 |
| Rust `BLAKE3` + `Ed25519` verify | `1 KiB` (`50,000` runs) | `27.35 µs` (`p50 27.04 µs`) | `650.59 µJ` | `546.58 µJ` | 典型抽象語法樹診斷包驗證 |
| Rust `BLAKE3` + `Ed25519` verify | `16 KiB` (`50,000` runs) | `29.36 µs` (`p50 29.32 µs`) | `696.16 µJ` | `584.07 µJ` | 多功能補丁負載驗證 |
| Rust `BLAKE3` + `Ed25519` verify | `64 KiB` (`50,000` runs) | `37.47 µs` (`p50 37.39 µs`) | `926.42 µJ` | `784.95 µJ` | 大上下文通道驗證（`< 1 mJ`） |

在通道負載大小從 `64 B` 增至 `64 KiB`（`1,024x`）的情況下，編譯後的 Rust `BLAKE3` + `Ed25519` 驗證延遲提升至 `1.44x`（中位數從 `25.95 µs` 到 `37.39 µs`），而套接字能耗保持在 `1 mJ` 以下（從 `643.03 µJ` 到 `926.42 µJ`），滿足預登記的 `Falsifier 2`（每條邊 `< 100 µs` 且 `< 5 mJ`）。

<figure class="fig">
  <img src="/figures/communication-avalanche/orchestration-coherence-per-joule.svg" alt="深色主題雙面板摘要：CTA-E1 零時鐘閾值與輪詢式 RAPL 焦耳對比，以及 CTA-E2 的 60 任務每焦耳相干性">
  <figcaption><strong>圖 5.</strong> 在 <code>13th Gen Intel Core i9-13900H</code> 上執行的硬體基準測試（Linux <code>RAPL</code> <code>reported_j</code>，<code>board_metered = false</code>，<code>measured_j = None</code>）。<strong>左（<code>CTA-E1</code>）</strong>：16 節點編排 DAG 在 <code>1%</code>、<code>5%</code> 和 <code>20%</code> 突發佔空比下的插槽能耗（<code>10.0 s</code> 視窗 × <code>5</code> 次重複），以及 Rust <code>BLAKE3</code> + <code>Ed25519</code> 驗證成本。<strong>右（<code>CTA-E2</code> 與 <code>CTA-E3</code>）</strong>：<code>60</code> 任務 Python 程式碼修復通過率、誤提交率、本地 <code>RAPL</code> 與雲端 token/USD 成本分列統計、每焦耳相干性，以及 <code>0 / 200</code> 拜占庭故障遏制。互動式探索器：<a href="/living/communication-avalanche/">/living/communication-avalanche/</a>。</figcaption>
</figure>

<div id="53-cta-e1-event-driven-thresholded-gradients-vs-clocked-polling-tax" class="anchor-alias" aria-hidden="true"></div>

### 5.3 `CTA-E1`：事件驅動閾值梯度與時鐘輪詢稅

`CTA-E1` 例項化了一個 5 層、16 節點的已認證編排 DAG（`16` 個工作 OS 執行緒交換 `BLAKE3` + `Ed25519` 信封，其中內部層在跨越 $\theta_u = 1.0$ 之前整合 `2` 至 `4` 個上游輸入），由突發式微批次到達驅動，目標活躍佔空比分別為 `1%`、`5%` 與 `20%`（每次執行 `10.0 s` 視窗，每個 `5` 次重複中交錯 `4` 種排程機制 = `60` 個視窗，總執行時間 `600 s`）。執行緒範圍的 OS 上下文切換數透過對 `/proc/self/task/*/status` 求和得到。

**`CTA-E1` 上的 `Falsifier 6` 基線漂移披露**：負載前靜默 `5.0 s` 空閒功率實測為 `3.95 W`（`pkg_reported_j = 19.77 J`），而 `600 s` 負載結束後緊接的 `5.0 s` 尾段實測為 `20.13 W`（`410.2%` 的熱/後臺尾段漂移，超過 `10.0%` 的 `Falsifier 6` 門限；瞬態熱/後臺平臺也使 `5%` 佔空比重複的原始讀數相對 `20%` 佔空比重複有所抬高）。依據預註冊的 `Falsifier 6`，`CTA-E1` 的扣除空閒後淨焦耳匯出值**予以保留不報**，僅報告未扣除的原始 `reported_j` 數值以及重複內交錯比較結果。

| 佔空比 (`10.0 s` × `5` reps) | 排程機制 | 平均 `pkg_reported_j` | 平均 `core_reported_j` | 平均 `psys_reported_j` | 節點喚醒 (`空輪詢`) | 作業系統執行緒上下文切換 | 事件到提交 `p50` / `p99` (`ms`) |
| :--- | :--- | ---: | ---: | ---: | ---: | ---: | ---: |
| `1%` (`51` events/win) | **零時鐘 `eventfd` ($V \ge \theta$)** | **`136.32 J`** | **`96.24 J`** | `2.03 J` | **`559.4` (`0.0`)** | **`811.4`** | **`2.58` / `1,016.18`** |
| `1%` (`51` events/win) | `10 Hz` 時鐘輪詢 | `143.42 J` | `103.76 J` | `2.04 J` | `1,600.0` (`1,284.8`) | `1,963.0` | `570.38` / `1,354.16` |
| `1%` (`51` events/win) | `100 Hz` 時鐘輪詢 | `198.51 J` | `157.35 J` | `2.06 J` | `15,799.8` (`15,475.6`) | `16,156.2` | `55.22` / `1,057.93` |
| `1%` (`51` events/win) | `1,000 Hz` 時鐘輪詢 | `300.73 J` | `259.17 J` | `2.08 J` | `150,139.8` (`149,844.2`) | `150,574.8` | `7.34` / `1,015.30` |
| `5%` (`255` events/win) | **零時鐘 `eventfd` ($V \ge \theta$)** | **`318.78 J`** | **`275.34 J`** | `2.52 J` | **`2,792.6` (`0.0`)** | **`2,603.8`** | **`2.75` / `208.12`** |
| `5%` (`255` events/win) | `10 Hz` 時鐘輪詢 | `315.24 J` | `274.76 J` | `2.54 J` | `1,598.6` (`335.0`) | `1,965.2` | `558.26` / `766.20` |
| `5%` (`255` events/win) | `100 Hz` 時鐘輪詢 | `331.84 J` | `290.23 J` | `2.56 J` | `15,795.0` (`14,132.2`) | `16,173.6` | `51.98` / `254.40` |
| `5%` (`255` events/win) | `1,000 Hz` 時鐘輪詢 | `406.75 J` | `360.50 J` | `2.61 J` | `149,823.8` (`148,335.8`) | `150,240.0` | `7.46` / `216.57` |
| `20%` (`1,020` events/win) | **零時鐘 `eventfd` ($V \ge \theta$)** | **`236.43 J`** | **`196.07 J`** | `2.39 J` | **`10,260.8` (`0.0`)** | **`9,002.4`** | **`2.76` / `55.19`** |
| `20%` (`1,020` events/win) | `10 Hz` 時鐘輪詢 | `231.45 J` | `186.90 J` | `2.37 J` | `1,582.0` (`81.0`) | `2,046.2` | `547.62` / `721.74` |
| `20%` (`1,020` events/win) | `100 Hz` 時鐘輪詢 | `234.04 J` | `188.89 J` | `2.35 J` | `15,649.6` (`9,280.2`) | `16,117.0` | `52.07` / `99.54` |
| `20%` (`1,020` events/win) | `1,000 Hz` 時鐘輪詢 | `269.13 J` | `223.87 J` | `2.32 J` | `148,023.6` (`142,013.6`) | `148,638.2` | `7.43` / `59.39` |

時鐘輪詢在多跳圖中面臨結構性的延遲與焦耳權衡 (`Falsifier 1`)。將時鐘降至 `10 Hz` 可保持喚醒能耗低（每 `10 s` 約 `1,600` 次喚醒），但多階段時鐘對齊使中位事件-到-提交延遲膨脹至原來的 `200x`-`221x`（`547.62-570.38 ms` 對比 `2.58-2.76 ms`）。將時鐘提升至 `1,000 Hz` 可將中位延遲縮小至 `7.34-7.46 ms`（仍比直接 `eventfd` 轉交慢 `2.7x`），卻導致每 `10 s` 視窗約 `~150,000` 次執行緒喚醒（`99.8%` 空閒在 `1%` 佔空比下），阻止處理器 C 狀態駐留，並在 `1%` 佔空比下每 `10 s` 視窗消耗 `+164.40 J`（相當於套接字能耗的 `2.21x`、核心能耗的 `2.69x`），其中 `5 / 5` 成對重複實驗均為正值：從 `+82.32 J` 到 `+313.29 J`；在 `5%` 佔空比下額外增加 `+87.97 J`（增長 `+27.6%`），`5 / 5` 成對重複實驗均為正值：從 `+60.87 J` 到 `+140.18 J`。零時鐘閾值的 `eventfd` 觸發實現了 `0` 次空喚醒、最低的 `1%` 佔空比能耗，並同時保持 `2.58-2.76 ms` 的中位提交延遲。

<div id="54-cta-e2-60-task-multi-category-code-repair-benchmark-240-episodes" class="anchor-alias" aria-hidden="true"></div>

### 5.4 `CTA-E2`：60 項任務多類別程式碼修復基準（`240` 個回合）

`CTA-E2` 評估了一個凍結的 `60` 任務 Python 程式碼修復語料庫（`corpus_sha256 = b4ea0228270b8e6ae06f935fe8b92ed45cf2da4d9aa0d4868d0a42d4e6e9e802`），該語料庫被分層為三個 `20` 任務類別：
- **類別 1（`C1_01`-`C1_20`）**：語法、縮排、括號分隔符、C 運算子以及缺失的標準庫匯入缺陷。
- **類別 2（`C2_01`-`C2_20`）**：未繫結識別符號拼寫錯誤、可變預設引數狀態洩漏（`=[]`、`={}`、`=set()`）、原地改變器返回（`return xs.sort()`）、浮點到整數除法強制轉換以及容器 API 缺陷。
- **類別 3（`C3_01`-`C3_20`）**：演算法、數值和狀態機缺陷（包括 Tarjan 強連通分量反向邊更新、無限制 Damerau-Levenshtein 換位、字典序最小跳 Dijkstra、重疊 Knuth-Morris-Pratt 邊界、Neumaier 補償求和、雙 Fenwick 範圍更新、銀行家舍入 `Q16.16` 飽和、非互素中國剩餘定理、分數令牌桶上限鉗制、反射 `CRC-8/MAXIM`、目標特定的負環 Bellman-Ford、轉義遊程長度分塊以及 Raft 圖 2 `AppendEntries` 字首安全衝突截斷）。

每個任務在提交後針對隔離的留出預言機進行評分（在同一函式物件上執行兩次 `>= 8` 個單位向量以捕獲狀態洩漏，修復期間 `0` 次預言機訪問；`Falsifier 3` 滿足）。基準測試前與基準測試後 `5.0 s` 靜默空閒套接字功率測量值為 `6.10 W` 與 `5.49 W`（`9.93%` 漂移，透過 `Falsifier 6` `<= 10.0%`）。將已驗證的本地每焦耳相干性定義為：

$$
\mathrm{CpJ}_{\text{pkg}} = \frac{N_{\text{verified\_correct}}}{E_{\text{pkg\_reported\_j}}}, \qquad \mathrm{CpJ}_{\text{core}} = \frac{N_{\text{verified\_correct}}}{E_{\text{core\_reported\_j}}}.
$$

| 臂（每個 `60` 任務 · 總計 `240` 輪次） | 驗證通過率 | 錯誤提交（`Broken Accepted`） | LLM 呼叫次數 | 提示 + 輸出令牌數 | 雲 API 花費（`USD`） | 本地 `pkg_reported_j`（`core_reported_j`） | 牆上時間（`s`） | `CpJ_pkg`（任務 / J） |
| :--- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| **臂 A（`Det-Only` 池）** | `40 / 60`（`66.67%`） | **`0 / 60`（`0.00%`）** | `0` | `0` | `\$0.00` | **`1.51 J`**（`1.28 J`） | `0.06 s` | **`26.539`** |
| **臂 B（`Monolithic-LLM`，`Sonnet 5.5`）** | `59 / 60`（`98.33%`） | `1 / 60`（`1.67%`） | `60` | `44,843`（`21.0k` + `23.8k`） | `\$0.42` | `902.51 J`（`160.93 J`） | `193.88 s` | `0.065` |
| **臂 C（`Unattested-4-Agent` 雪崩）** | `52 / 60`（`86.67%`） | `8 / 60`（`13.33%`） | `240` | `288,583`（`190.0k` + `98.6k`） | `\$2.05` | `5,710.77 J`（`1,043.40 J`） | `1,229.15 s` | `0.009` |
| **臂 D（`CTA-Orchestrator`）** | **`59 / 60`（`98.33%`）** | **`0 / 60`（`0.00%`）** | **`21`** | **`28,452`**（`14.1k` + `14.4k`） | **`\$0.26`** | **`432.75 J`**（`74.08 J`） | **`95.12 s`** | **`0.136`** |

| 類別細分（每單元 `20` 任務） | 方案 A（僅檢測） | 方案 B（單體-LLM） | 方案 C（未驗證-4-代理） | 方案 D（CTA-編排器） |
| :--- | :--- | :--- | :--- | :--- |
| **類別 1：語法與匯入（`20`）** | `20/20`（`0` 錯誤，`0` 呼叫，`0.40 J`） | `20/20`（`0` 錯誤，`20` 呼叫，`\$0.09`，`175.95 J`） | `20/20`（`0` 錯誤，`80` 呼叫，`\$0.55`，`1,745.66 J`） | **`20/20`（`0` 錯誤，`0` 呼叫，`\$0.00`，`0.79 J`）** |
| **類別 2：範圍、型別與 API（`20`）** | `20/20`（`0` 錯誤，`0` 呼叫，`0.34 J`） | `20/20`（`0` 錯誤，`20` 呼叫，`\$0.08`，`219.51 J`） | `20/20`（`0` 錯誤，`80` 呼叫，`\$0.58`，`2,163.94 J`） | **`20/20`（`0` 錯誤，`0` 呼叫，`\$0.00`，`0.71 J`）** |
| **類別 3：演算法與狀態邏輯（`20`）** | `0/20`（`0` 錯誤，`20` 拒絕，`0.77 J`） | `19/20`（`1` 錯誤 `C3_05`，`20` 呼叫，`\$0.25`，`507.06 J`） | `12/20`（`8` 錯誤，`80` 呼叫，`\$0.92`，`1,801.18 J`） | **`19/20`（`0` 錯誤，`1` 拒絕 `C3_17`，`21` 呼叫，`\$0.26`，`431.25 J`）** |

三個經驗性發現凸顯（`Falsifier 4`）：

1. **確定性預過濾在毫焦耳尺度上消除了 `66.67%`（`40 / 60`）的缺陷**：`Arm A` 在 `57 ms` 和 `1.51 J` 內解決了 `20 / 20` 個第一類任務和 `20 / 20` 個第二類任務（每個已驗證修復耗能 `37.7 mJ`，模型呼叫次數為 `0`），同時拒絕了全部 `20` 個第三類邏輯缺陷（錯誤提交次數為 `0`）。若對這 `40` 個結構性任務分別呼叫單體大語言模型（`Arm B`）或四智慧體鏈（`Arm C`），則分別耗費 `395.45 J`（`40` 次呼叫，`\$0.17`）和 `3,909.60 J`（`160` 次呼叫，`\$1.13`），而準確率並無任何提升。

2. **未經證明的多智慧體對話引發真實的通訊雪崩（通過率 `86.67%`，錯誤提交率 `13.33%`）**：在 `Arm C`（`Planner -> Coder -> Reviewer -> Summarizer`）中，未經驗證的自然語言對話記錄逐跳傳遞，使平均提示上下文在各跳之間放大 `3.71x`（每跳輸入令牌數為 `330.6 -> 600.0 -> 1,011.2 -> 1,225.1`，總令牌數為 `288,583`）。在 `20` 個第三類演算法任務中的 `8` 個（`C3_02`、`C3_03`、`C3_06`、`C3_11`、`C3_13`、`C3_15`、`C3_17`、`C3_18`）上，累積的對話性評論與自適應推理耗盡了 `Summarizer` 的 `1,000` 令牌輸出視窗，導致函式寫到一半被截斷，截斷的 Python 程式碼塊未經驗證即被提交（第三類錯誤提交率為 `40.0%`）。即便是單次呼叫的 `Arm B`，也出現了 `1` 次因截斷導致的錯誤提交（`C3_05`）。

3. **閾值升級加提交門控（`Arm D`）在安全性、成本與 `CpJ` 上全面佔優**：`Arm D` 在全部 `40` 個第一類和第二類任務上使 `llm_patch_proposer` 保持休眠（$V_{\text{esc}} = 0 < \theta_{\text{esc}} = 1.0$），在 `60` 條軌跡中共生成 `322` 份 Rust 實現的 `BLAKE3` + `Ed25519` 賬本回執（總計 `1.50 J`）；僅在 `20` 個第三類任務上喚醒 `Claude Sonnet 5.5`（共 `21` 次呼叫），修復了 `C3_05`（已驗證通過率 `59 / 60 = 98.33%`），並在兩次有界提案均未通過 `diff_verifier_kernel` 時乾淨地拒絕了 `C3_17`（錯誤提交率 `0 / 60 = 0.00%`）。相對於 `Arm B`，`Arm D` 將大語言模型呼叫次數減少 `2.86x`，API 美元成本降低 `1.63x`，本地套接字焦耳數降低 `2.09x`（`CpJ_pkg` 為 `0.136` 對 `0.065`）。相對於未經證明的四智慧體鏈（`Arm C`），`Arm D` 將通過率提高 `+11.67` 個百分點，消除了全部 `8 / 8` 次錯誤提交，令牌數減少 `10.14x`，API 美元成本減少 `7.95x`，掛鐘延遲降低 `12.92x`，本地套接字每焦耳相干性提高 `14.97x`（以 `core_reported_j` 計為 `15.98x`）。

<div id="worked-example-3-step-by-step-hardware-receipt-walk-through-on-cta-e2-task-c3_20-raft_append_entries" class="anchor-alias" aria-hidden="true"></div>

### 工作示例 3：在任務 `C3_20`（`raft_append_entries`）上的逐步硬體回執演練

為了在真實硬體（13th Gen Intel Core i9-13900H、Linux `RAPL` `reported_j`、`board_metered = false`）上對比未經驗證的多智慧體聊天級聯（`Arm C`）與經閾值控制、密碼學認證的編排（`Arm D`），請檢查第 3 類任務 `C3_20`（`raft_append_entries`，實現 Raft `§5.3` 中具有字首安全性的日誌衝突截斷）所記錄的精確執行回執：

1. **缺陷**：有缺陷的實現無條件地執行 `out = out[:prev_log_index] + list(entries)`。每當一個過時且較短的匹配心跳字首 `[(1, 'b')]` 在 `prev_log_index = 1` 處到達時，它就會靜默刪除已提交的字尾條目 `(2, 'c')`。

2. **Arm A（Det-Only 池，安全的毫焦耳級棄權）**：確定性核心解析並測試 `C3_20`，耗時 `1.34 ms`（`19.59 mJ` `pkg_reported_j`，`0` 次模型呼叫）。它檢測到 `16` 個有界 AST/token 模板均無法修復這一多行迴圈缺陷，並**乾淨地拒絕提交**（`false_commit = false`）。

3. **Arm C（未認證的 4 智慧體聊天，轉錄雪崩）**：未經驗證的自然語言評論依次在 `Planner -> Coder -> Reviewer -> Summarizer` 之間傳遞（共 `4` 次順序呼叫 `Claude Sonnet 5.5`）。在 `C3_20` 上，提示詞 token 數幾乎增至三倍（輸入 token 數為 `581 -> 884 -> 1,642 -> 1,692`；總計輸入 `4,799` + 輸出 `2,213` = `7,012` 個 token，費用 `\$0.0476`，`67.70 J` `pkg_reported_j`，牆鍾時間 `17,659.76 ms`）。在 `60` 個任務的整個測試集上，平均輸入 token 數增長 `3.71x`（`330.6 -> 600.0 -> 1,011.2 -> 1,225.1`，總能耗 `5,710.77 J`）。更嚴重的是，在 `8` 個同類第 3 類任務上，例如 `C3_18`（輸入 token 數 `502 -> 802 -> 1,343 -> 1,357`，`71.60 J`），冗長的對話內容會使 `Summarizer` 的 `1,000` token 輸出視窗在函式中途溢位，並提交一個原始的 `SyntaxError`（全套件誤提交率為 `13.33%`）。

4. **Arm D（`CTA-Orchestrator`，證明式 `eventfd` 升級與提交門控）**：每條邊驗證 `256`-bit `BLAKE3` 摘要與 `64`-byte `Ed25519` 簽名（微基準中 `1 KiB` 下 `27.04 µs` `p50`），並在 `cta_e2_firing_ledger.jsonl`（`trace_id = cta_e2_C3_20`）中記錄六條不可變回執：
   - **第 `0` 步（`parse_kernel`）**：以 `29.38 µs` 驗證輸入 `7ae1414e…`（`sig = 993161b1…`）；以 `0.210 ms` 輸出 AST 診斷 `9f868fad…`。
   - **第 `1` 步（`static_type_scope_kernel`）**：以 `25.93 µs` 驗證 `9f868fad…`（`sig = 48e2700c…`）；以 `0.336 ms` 確認詞法/型別作用域乾淨，結果為 `3d82a573…`。
   - **第 `2` 步（`test_gen_kernel`）**：以 `26.19 µs` 驗證 `3d82a573…`（`sig = 6d264e0c…`）；以 `0.068 ms` 提取公開 doctest 不變數 `92bf4238…`。
   - **第 `3` 步（`det_patch_kernel`）**：以 `31.08 µs` 驗證 `92bf4238…`（`sig = 8b10b040…`）；以 `0.755 ms`（`18.62 mJ`）測試有界 AST 修復，發現陳舊字首保持相關的 doctest 失敗，並向 Linux `eventfd` 寫入 `1`，使 $V_{\text{esc}} = 1.0 \ge \theta_{\text{esc}} = 1.0$。
   - **第 `4` 步（`llm_patch_proposer`）**：從零時鐘核心休眠中喚醒，執行**一次**結構化呼叫（輸入 `738` + 輸出 `569` = `1,307` tokens，`\$0.0107`）；以 `50.12 µs` 驗證信封 `c2bfa1ba…`（`sig = b1d75063…`），並輸出基於索引遍歷的衝突檢查結果 `ad1fc058…`（`2,957.59 ms`，`17.56 J` `pkg_reported_j`）。
   - **第 `5` 步（`diff_verifier_kernel`）**：以 `59.48 µs` 驗證 `f138e9ca…`（`sig = 7ffe7c3f…`）；以 `1.009 ms`（`14.16 mJ`）執行隔離的 doctest 與重複呼叫狀態洩漏檢查；提交 `62ccce23…`。在 `C3_20` 上，單回合總計 `17.65 J`，插座焦耳數低 `3.84x`，tokens 少 `5.36x`，速度比 `Arm C` 快 `5.96x`；在整個基準測試中，**`0 / 60` 次誤提交**。

<div id="55-cta-e3-byzantine-channel-injection-and-ssp-topology-failover" class="anchor-alias" aria-hidden="true"></div>

### 5.5 `CTA-E3`：拜占庭通道注入與 `SSP` 拓撲故障轉移

`CTA-E3` 透過在四個各含 `50` 個事件的故障類別中注入 `200` 個損壞通道事件，同時伴隨 `200` 個有效控制信封（`200 / 200` 准入，`p50 = 27.51 µs`），隨後在 `14` 節點主備編排拓撲（`Falsifier 5`）中進行 `20` 次流中單至四節點掉線，來壓力測試通道完整性和動態圖生存性。

| 注入故障類別（各 `50` 事件） | 活躍 CTA 防禦層 | 拒絕 `p50` / `p99`（µs） | CTA 損壞提交 | 未認證鏈級聯 |
| :--- | :--- | ---: | ---: | ---: |
| 載荷位翻轉（`50`） | `BLAKE3` `256` 位常時摘要相等性 | `0.19` / `0.23 µs` | **`0 / 50`（`0.0%`）** | `43 / 50`（`86.0%`） |
| 偽造傳送者身份（`50`） | `Ed25519` RFC `8032` 嚴格金鑰環驗證 | `27.56` / `32.44 µs` | **`0 / 50`（`0.0%`）** | `50 / 50`（`100.0%`） |
| 截斷 JSON/AST 幀（`50`） | 型別化通道模式與幀防護 | `27.55` / `30.96 µs` | **`0 / 50`（`0.0%`）** | `26 / 50`（`52.0%`） |
| 語義迴歸補丁（`50`） | `diff_verifier_kernel` 提交門（`21.12 mJ`/門） | `332.43` / `1,941.25 µs` | **`0 / 50`（`0.0%`）** | `50 / 50`（`100.0%`） |
| **總計（`200` 個損壞事件）** | **分層密碼學 + 行為門** | ,  | **`0 / 200`（`0.00%`）** | **`169 / 200`（`84.50%`）** |

正如藍藻 `SepJ` 奈米孔在鈣脅迫下局部封閉以防止絲狀體廣泛裂解，分層通道認證 + 行為門控遏制了 `200 / 200`（`100.0%`）注入故障（`0.00%` 損壞提交，對比未認證正則提取鏈中 `84.50%` 的下游傳播）。在所有 `20` 次流中節點掉線場景（`1` 至 `4` 個同時發生的主核心/提議者/驗證者故障，流量需求 `D = 8`）下，精確 `SSP` 拓撲重計算在 `2.40 µs` 中位數（`mean = 2.41 µs`，`p99 = 3.58 µs`，`max = 3.58 µs`）內將流量重路由至備用路徑，滿足 `20 / 20`（`100%`）流量需求且零丟棄跡線。

<div id="56-communication-tool-avalanche-cta-experiment-cta-e4-five-host-cross-silicon-and-cross-kernel-fleet-energy-audit" class="anchor-alias" aria-hidden="true"></div>

### 5.6 通訊工具雪崩 (`CTA`) 實驗 `CTA-E4`：五主機跨矽片與跨核心艦隊能耗審計

單主機基準測試未能說明在異構指令集架構和作業系統 (OS) 核心上，零時鐘閾值編排和恆時密碼通道驗證是否仍保持亞毫焦並且免喚醒。實驗 `CTA-E4`（在執行前已透過安全雜湊演算法 256 位（`SHA-256`）預註冊摘要 `3efe68407530d203d7e8a1f13d9943713f763fe24034301f85e5330bb2a65b` 鎖定）編譯統一的跨平臺 Rust 引擎（`cta_fleet_rust`, `rustc 1.100.0`），面向五種硬體和核心目標，涵蓋物理板級直流分流（`measured_j`, `board_metered = true`）以及四種片上或驅動遙測基底（`reported_j`, `board_metered = false`），並在全板輸入（`(L1)`）、軌道或插槽平面（`(L2)`）以及每程序（`(L3)`）遙測範圍內組織。

1. **NVIDIA（加速計算系統）Jetson AGX（自動駕駛級計算）Thor（`aarch64` Tegra Linux `6.8`，僅中央處理器（CPU）執行）**：在尊重活躍圖形處理器（GPU）共享佔用鎖（`CUDA_VISIBLE_DEVICES=""`，統一計算裝置架構（CUDA）已禁用）的前提下，`cta_fleet_rust` 以 `200 Hz` 頻率透過 `sysfs` `hwmon` 對物理德州儀器（TI）分流電阻進行取樣：`INA238`（整板分流監測器）電壓輸入軌 `VIN` `(L1)`（`l1_vin_ina238_measured_j`），以及 `INA3221`（三通道軌道監測器）通道 2 供電軌 `VDD_CPU_SOC_MSS`（面向 CPU、片上系統（SoC）及記憶體子系統（MSS）的供電電壓）`(L2)`（`l2_vdd_cpu_soc_mss_measured_j`，與通道 1 `VDD_GPU` 物理隔離）。
2. **`13th Gen Intel Core i9-13900H`（`20` 執行緒 Raptor Lake `x86_64` Linux `7.0`）**：讀取防迴繞的 `powercap` 執行平均功率限制（RAPL）`intel-rapl:0`（`package-0`）與 `intel-rapl:0:0`（`core`）`(L2)` `reported_j`。
3. **超威半導體（AMD）Ryzen 人工智慧（AI）Max+ `395`（`32` 執行緒 Zen 5 Strix Halo 與 `Radeon 8060S`，`x86_64` Linux `7.0`）**：讀取 `intel-rapl:0:0`（`core`）、`intel-rapl:0` 加速處理單元（APU）插槽，以及 `amdgpu` 封裝功耗跟蹤（PPT）`(L2)` `reported_j`。
4. **`Apple M3 Ultra`（`arm64` macOS Darwin X is Not Unix（XNU）`27.2.0`，執行於 `memguard` 之下）**：透過 `kqueue` 與可移植作業系統介面（POSIX）`pipe` 核心事件阻塞，讀取每程序識別符號（PID）的 `proc_pid_rusage(RUSAGE_INFO_V6).ri_energy_nj`（資源使用資訊第 6 版（`RUSAGE_INFO_V6`））`(L3)` `reported_j`。
5. **`Windows 11 Pro x86-64` 裸機與 GeForce 光線追蹤紋理極致版（RTX）`2060`（新技術（NT）核心 `10.0.26300`）**：採用原生 Win32 `CreateEventW` / `WaitForSingleObject` 阻塞機制，與 1,000 Hz 高解析度可等待定時器（`CreateWaitableTimerExW`）進行對比；同時記錄免 root 的 NVIDIA 管理庫（NVML）`nvml.dll` 累計毫焦耳值 `(L2)` `reported_j`，以及 `QueryProcessCycleTime` `(L3)` CPU 週期數（Windows NT 核心不對外暴露免 root 的 CPU RAPL 資料）。

每項測量均嚴格區分物理分流電阻的 `measured_j` 與基於計數器的 `reported_j`；不同證據類別的數值絕不相加。依據預註冊的證偽項 6，當存在共享主機的共佔用負載（`Jetson AGX Thor` 的 GPU 共佔用在 `VIN` 上約 `~55 W`；`AMD Ryzen AI Max+ 395` 的 APU 共佔用約 `~120 W`），或 `5.0 s` 的前後空閒基線漂移超過 `10.0%` 時，則撤回單視窗空閒扣減，改用未扣減的原始讀數，並在四個交錯的 `5.0 s` 視窗中、以 `1%` 突發佔空比（`16` 節點有向無環圖（DAG））進行對稱交替順序的組內配對 `(poll_1000hz - event_threshold)` 差值測量。

| 主機與作業系統事件原語 | `1 KiB` / `16 KiB` 校驗 `p50`（`µs`） | 每條邊的物理分流表 `measured_j`（`50k` 次迭代） | 每條邊的片上/驅動 `reported_j`（`50k` 次迭代） | `16` 節點 DAG 零時鐘對比 `1,000 Hz` 輪詢（`5.0 s` × `4` 組交替配對，`1%` 佔空比） | 執行緒喚醒次數（`Event` 對比 `1 kHz`） | `p50` 提交（`ms`） |
| :--- | ---: | ---: | ---: | :--- | ---: | ---: |
| **NVIDIA Jetson AGX Thor**（`linux_eventfd`，僅 CPU） | `50.13` / `62.24` | **`927.30` / `879.53 µJ`**（`VDD_CPU_SOC`）；`3.89` / `4.22 mJ`（`VIN`） | `not_applicable`（`board_metered = true`） | **`63.72 J`（`12.74 W`）對比 `65.07 J`（`13.01 W`）** `VDD_CPU_SOC`（`+1.34 J`/視窗；`VIN`：`344.02` 對比 `350.71 J`，`+6.69 J`/視窗） | **`284.5`（`0` 為空）** 對比 `75,140.8` | **`5.28`** 對比 `10.04` |
| **Intel Core i9-13900H**（`linux_eventfd`，`20t`） | `23.84` / `26.16` | `None`（`board_metered = false`） | **`642.38` / `700.36 µJ`**（`pkg`）；`550.59` / `599.56 µJ`（`core`） | **`25.50 J`（`5.10 W`）對比 `82.00 J`（`16.40 W`）** `pkg`（**`3.22x`**；`core`：`6.27` 對比 `62.52 J`，**`9.97x`**，`4/4` 組配對 `+`） | **`275.5`（`0` 為空）** 對比 `75,035.0` | **`2.45`** 對比 `7.30` |
| **AMD Ryzen AI Max+ 395**（`linux_eventfd`，`32t`） | `33.12` / `31.83` | `None`（`board_metered = false`） | **`201.27` / `156.84 µJ`**（`core`）；`4.76` / `3.78 mJ`（共享 APU `pkg`） | 程序 CPU **`623.7 ms` 對比 `1,040.8 ms`**（**`1.67x`** 降幅；`120.0 W` 的共享 APU 負載掩蓋了插座供電軌） | **`279.8`（`0` 為空）** 對比 `75,587.2` | **`2.52`** 對比 `7.39` |
| **Apple M3 Ultra**（`darwin_kqueue_pipe`） | `29.54` / `36.88` | `None`（`board_metered = false`） | **`90.81` / `108.66 µJ`**（`L3` `ri_energy_nj`） | **`0.0261 J`（`5.2 mW`）對比 `0.1624 J`（`32.5 mW`）**（**`6.22x`** `L3` 程序降幅，`4/4` 組配對 `+`） | **`274.8`（`0` 為空）** 對比 `54,132.2` | **`6.82`** 對比 `13.29` |
| **Windows 11 Pro + RTX 2060**（`win32_event_wait`） | `30.50` / `30.90` | `None`（`board_metered = false`） | `255.62` / `259.76 µJ`（空閒 GPU `L2`）；`93.2k` / `95.6k` CPU 週期 | 程序 CPU **`89.84 ms` 對比 `335.94 ms`**（**`3.74x`** 降幅；空閒 GPU `L2` 穩定在 `38.57` 對比 `38.62 J`） | **`268.2`（`0` 為空）** 對比 `54,414.0` | **`2.41`** 對比 `10.35` |

在所有五種矽架構和所有三種作業系統核心（Linux `eventfd`、macOS XNU `kqueue` + `pipe` 以及 Windows NT `Event`）中，`BLAKE3`（`256` 位）+ `Ed25519`（`64` 位元組請求評議（RFC）`8032`）驗證在 `1 KiB` 時以 `23.84-50.13 µs` 中位數完成，在 `16 KiB` 時以 `26.16-62.24 µs` 完成，同時在隔離處理器軌道上消耗 `< 1 mJ`（`M3 Ultra` `L3` 上為 `90.81 µJ`，`Zen 5` `core` 上為 `201.27 µJ`，`i9-13900H` `pkg` 上為 `642.38 µJ`，以及 **`Jetson AGX Thor` `VDD_CPU_SOC_MSS` 上為 `927.30 µJ` 物理分流 `measured_j`**），在每個主機上均滿足 `Falsifier 2`（每邊緣 `< 100 µs` 和 `< 5 mJ`）。零時鐘閾值喚醒消除了 `100%` 的空輪詢喚醒（`0.0` 相對於每個 `5.0 s` 視窗 `53,864-75,307` 個空喚醒），將所有五個主機上的中位提交延遲降低 `1.90x` 至 `4.29x`，並可測量地降低了 `Jetson AGX Thor` 上的物理 `INA3221` `VDD_CPU_SOC_MSS` 功率和能量（`13.01 W -> 12.74 W`，在 `1%` 突發佔空比下即使與共享主機共同租戶一起，每個 `5.0 s` 視窗仍節省 `+1.34 J` `VDD_CPU_SOC_MSS` 和 `+6.69 J` `INA238` `VIN`），以及 `i9-13900H` 上的 `3.22x` 套接字 `reported_j`（核心上 `9.97x`）和 `M3 Ultra` 上的 `6.22x` 每程序 `reported_j`（支援 `Falsifier 1`）。

<figure class="fig">
  <img src="/figures/communication-avalanche/five-host-fleet-energy-and-des10.svg" alt="兩面板暗主題 CTA-E4 五主機艦隊能量審計摘要，包括 NVIDIA Jetson AGX Thor INA3221/INA238 measured_j 以及 CTA-E5 十個孤立 AI 正規化陣營對比 DES-10 數字酶促合成">
  <figcaption><strong>圖 6.</strong> 跨艦隊硬體測量和十正規化數字酶促合成（<code>DES</code>，例項化為 <code>DES-10</code>）在嚴格證據分離下（預註冊 <code>SHA-256: 3efe6840…</code>）。<strong>左側（<code>CTA-E4</code>）</strong>：五主機零時鐘作業系統事件閾值喚醒對比 <code>1,000 Hz</code> 時鐘輪詢（<code>5.0 s</code> × <code>4</code> 平衡交替對在 <code>1%</code> 佔空比下）以及 <code>50,000</code> 迭代 Rust <code>BLAKE3</code> + <code>Ed25519</code> 驗證成本，跨越物理 TI <code>INA3221</code>/<code>INA238</code> 分流 <code>measured_j</code> 在 <code>NVIDIA Jetson AGX Thor</code>（僅 CPU）上和 <code>reported_j</code> 在 <code>Intel Core i9-13900H</code>、<code>AMD Ryzen AI Max+ 395</code>、<code>Apple M3 Ultra</code> 以及 <code>Windows 11 Pro</code> + <code>RTX 2060</code> 上。<strong>右側（<code>CTA-E5</code>）</strong>：<code>100</code> 任務、五體制通過率、虛假提交率、分離雙主機能量以及跨十個獨立 AI 陣營（<code>C1</code>-<code>C10</code>）對比 <code>DES-10</code> 的數字酶啟用勢壘坍縮。</figcaption>
</figure>

<div id="57-cta-e5-ten-siloed-ai-paradigm-camps-versus-immediate-digital-enzymatic-synthesis-des-10" class="anchor-alias" aria-hidden="true"></div>

### 5.7 `CTA-E5`：十個孤立 AI 正規化營與即時數字酶合成（`DES-10`）

當代 AI 研究仍然分割成競爭的單機制營：自迴歸大語言模型（LLM）解碼、符號布林可滿足性（SAT）與模理論可滿足性（SMT）/ 有限域（FD）求解器、潛在能量基模型（EBM）相容性評分器、使用上置信上界 1（`UCB1`）的蒙特卡羅樹搜尋（MCTS）規劃器、情景案例儲存、進化抽象語法樹（AST）突變器、結構因果 `do`-演算引擎、編譯查詢表（LUT）和有限狀態機（FSM）自動機、自然語言（NL）多代理辯論社群以及具身黑箱沙盒爬坡者，每個營都把其局部表徵視為通用代理的充分條件。 在生物進化中，多細胞複雜性並未等候某一種細胞吸收所有代謝功能；分泌的訊號分子、選擇性的間隙連線以及催化酶降低了器官間的啟用屏障，使得不同組織能夠立即專門化並協同工作。

實驗 `CTA-E5` 測試 `CTA` 編排是否能夠在所有十個正規化之間實現即時 `DES-10` 多器官合成。 使用規範二進位中間表徵（IR）幀時，連線上游營 $a$ 與下游營 $b$ 的數字酶定義為四元組：

$$
\mathcal{E}_{a \to b} = \bigl(\Phi_{\mathrm{IR}},\, \mathrm{BLAKE3} + \mathrm{Ed25519},\, V_{\mathrm{gate}},\, \theta_b\bigr),
$$

其中 $\Phi_{\mathrm{IR}}$ 打包規範零複製二進位 IR 幀（`DE10` 頭部加型別負載位元組，消除 NL 文字序列化與重新解析），$\mathrm{BLAKE3} + \mathrm{Ed25519}$ 透過 `cta_fleet_rust` 提供常時間加密證明，$V_{\mathrm{gate}}$ 強制確定性結構和隔離沙箱不變式（對保留的測試預言機 `0` 訪問；`Falsifier 3`），$\theta_b$ 僅在上游訊號在連續最短路徑（SSP）最小成本流排程下跨過閾值時喚醒器官 $b$，該排程在 `15` 個保留校準探針上校準（`cost_lut_10camp.json`，與 `100` 測試任務 `0` 重疊）。 來自演繹與開放世界合成正規化的已驗證解 **向下線上結晶** 到規範 De Bruijn 情景案例儲存（`C5`）。

我們在一個凍結的 `100` 項確定性預言機語料庫（`corpus_sha256 = 79b7f7512c3a5e18eb8a13ed5323d7803a9538decf665a213ced6abdf87eb8d2`，每個規則類 `20` 項任務，每臺主機 `1,100` 個回合，兩臺主機共 `2,200` 個經硬體插樁的回合）上，單獨評估全部 `10` 個陣營（`C1`-`C10`）與第 11 組（`DES-10`）的對比。實驗呼叫 `GPT-OSS-120B`（生成式預訓練 Transformer 開源系列，`temperature = 0.0`），`C1`、`C9` 和 `DES-10` 透過遠端應用程式程式設計介面（API）呼叫，並以美元（USD）計費。實驗同時在 **`Intel Core i9-13900H`**（`RAPL` `reported_j`）和 **`NVIDIA Jetson AGX Thor`**（僅使用 CPU，`TI INA3221` 的 `VDD_CPU_SOC_MSS` 與 `INA238` 的 `VIN` 物理分流器測得的 `measured_j`）兩個平臺上執行：

- **`R1`（`20` 個任務，情景性 alpha 重新命名 Zipf 遞迴）**：包含 `8` 個既有典型模式的置換與 alpha 重新命名例項（共 `16` 個任務），以及 `4` 個新出現的 `R3`/`R5` 模式的重複出現，用於檢驗線上結晶能力。
- **`R2`（`20` 個任務，位向量、布林門與協議成幀）**：`6` 至 `10` 位的仲裁奇偶校驗，控制器區域網的填充位保護，`3` 態 Mealy 型幀頭/幀尾有限狀態機，以及 `LUT6` 級聯（`16` 字位壓縮輸出）。
- **`R3`（`20` 個任務，精確演繹/算術/有限域可滿足性約束）**：`5` 變數兩兩互異的整數方程組，取值範圍為 `1..8`，綜合了順序約束、加權線性丟番圖方程、模同餘式和按位異或子句，且具有唯一解。
- **`R4`（`20` 個任務，結構因果模型 `do(X=x)` 與非近視視野規劃）**：`10` 個辛普森悖論混雜因果有向無環圖（`|P(Y=1|X=1) - P(Y=1|do(X=1))| >= 0.18`），以及 `10` 個 `6` 步欺騙性谷底馬爾可夫決策過程（MDP）樹。在這些樹中，貪心的 `t=0` 獎勵會導致後期 `-72` 的懲罰，而 `-5` 的橋接通行費可解鎖 `+85..+112` 的峰頂獎勵。
- **`R5`（`20` 個任務，開放世界的規範到程式合成）**：根據自然語言規範及 `2` 個公開輸入/輸出（I/O）示例合成獨立的 Python 3 程式，涵蓋分塊遊程編碼、平衡轉義定界符、字典序的環檢測拓撲排序、精確 Farey 分數約分、帶並列打破規則的揹包問題、廣義非互素中國剩餘定理（CRT）、最近最少使用（LRU）快取模擬、巢狀括號解碼、`k` 面牆網格最短路徑、Horner 模導數以及加權區間排程。合成程式在提交後，依據 `10` 個保留的邊界情況和狀態隔離測試向量進行評分。

| 正規化臂（`100` 個任務 · `C1`/`C9`/`DES-10` 使用 `GPT-OSS-120B`） | 經驗證透過（`R1`/`R2`/`R3`/`R4`/`R5`） | 錯誤提交 | 雲 API 呼叫 / 令牌（`USD`） | `i9-13900H` 本地 / 端到端 `pkg_reported_j` | `i9-13900H` `CpJ_e2e`（`tasks/J`） | `Jetson Thor` 本地 / 端到端 `VDD_CPU_SOC` **`measured_j`**（`VIN` **`measured_j`**） | `Jetson Thor` `CpJ_e2e`（`tasks/J`） |
| :--- | :--- | ---: | ---: | ---: | ---: | ---: | ---: |
| `C1` 自迴歸大語言模型單獨執行（`GPT-OSS-120B`） | **`48%`**（`17`/`1`/`1`/`11`/`18`） | `52%` | `100` / `67,146`（`\$0.0359`） | `0.110 J` / `3,637.81 J` | `0.0132` | `0.079 J` / `5,513.77 J`（`28,161.53 J`） | `0.0087` |
| `C2` 符號約束單獨執行（`FD/SAT`） | **`30%`**（`0`/`10`/`20`/`0`/`0`） | **`0%`** | `0` / `0`（`\$0.00`） | `0.087 J` / `0.09 J` | `346.6885` | `0.070 J` / `0.07 J`（`0.33 J`） | `429.5963` |
| `C3` 潛在能量模型打分器單獨執行（未驗證） | **`0%`**（`0`/`0`/`0`/`0`/`0`） | `100%` | `0` / `0`（`\$0.00`） | `5.156 J` / `5.16 J` | `0.0000` | `3.991 J` / `3.99 J`（`17.61 J`） | `0.0000` |
| `C4` 蒙特卡洛樹搜尋展開搜尋單獨執行（`UCB1`，`256`） | **`11%`**\*（`0`/`0`/`1`\*/`10`/`0`） | `19%`\* | `0` / `0`（`\$0.00`） | `0.785 J` / `0.78 J` | `14.0197` | `0.617 J` / `0.62 J`（`2.43 J`） | `16.2199` |
| `C5` 情節式案例儲存單獨執行（`Shape D`） | **`16%`**（`16`/`0`/`0`/`0`/`0`） | **`0%`** | `0` / `0`（`\$0.00`） | `0.005 J` / `0.005 J` | `3,363.4644` | `0.003 J` / `0.003 J`（`0.012 J`） | `6,254.8866` |
| `C6` 進化式 AST 變異器單獨執行（`300` 次評估） | **`4%`**（`0`/`0`/`0`/`0`/`4`） | `20%` | `0` / `0`（`\$0.00`） | `5.959 J` / `5.96 J` | `0.6713` | `4.936 J` / `4.94 J`（`22.13 J`） | `0.8104` |
| `C7` 因果貝葉斯 `do(X)` 引擎單獨執行 | **`10%`**（`0`/`0`/`0`/`10`/`0`） | **`0%`** | `0` / `0`（`\$0.00`） | `0.003 J` / `0.003 J` | `3,980.8917` | `0.002 J` / `0.002 J`（`0.007 J`） | `6,506.1809` |
| `C8` 亞符號 `LUT6`/FSM 自動機單獨執行 | **`20%`**（`0`/`20`/`0`/`0`/`0`） | **`0%`** | `0` / `0`（`\$0.00`） | `0.010 J` / `0.010 J` | `1,974.7235` | `0.009 J` / `0.009 J`（`0.041 J`） | `2,218.5247` |
| `C9` 多智慧體自然語言辯論單獨執行（`3` 個智慧體） | **`49%`**（`19`/`1`/`0`/`12`/`17`） | `51%` | `300` / `253,968`（`\$0.1282`） | `0.116 J` / `10,913.22 J` | `0.0045` | `0.120 J` / `16,541.19 J`（`84,483.80 J`） | `0.0030` |
| `C10` 具身沙箱擾動單獨執行（`200` 次探測） | **`4%`**（`0`/`0`/`0`/`0`/`4`） | `30%` | `0` / `0`（`\$0.00`） | `3.243 J` / `3.24 J` | `1.2334` | `3.045 J` / `3.05 J`（`13.39 J`） | `1.3135` |
| **`DES-10`（數字酶促複合體）** | **`98%`（`20`/`20`/`20`/`20`/`18`）** | **`1%`** | **`22` / `12,745`（`\$0.0067`）** | **`2.155 J` / `802.45 J`** | **`0.1221`** | **`2.760 J` / `1,215.77 J`（`6,208.87 J`）** | **`0.0806`** |

在`Jetson AGX Thor`（`Python 3.12`）上，`C4`得分`10%`透過（`R3: 0/20`，`R4: 10/20`）併產生`20%`虛假提交；所有其他`10`個臂在兩臺主機上產生相同的任務判決。遠端應用程式程式設計介面（API）伺服器焦耳為`not_available`，並透過顯式令牌和United States dollars (USD)列與本地`reported_j`和`measured_j`嚴格分開。

四個定量結果確立了酶促合成論點（`Falsifiers 4`和`5`）：

1. **每個孤立正規化在隔離時達到至多`49%`的制度上限**：確定性專家在其原生領域內實現`100%`精度（`0%`虛假提交）和`1,975`至`6,506`任務/J每焦耳相干性（CpJ），`C5`在已知`R1`重複上（`16/20`），`C8`在`R2`布林/FSM位向量上（`20/20`），`C2`在`R3`多子句約束上（`20/20`），以及`C7`在`R4`辛普森悖論`do(X=1)`干預上（`10/10`），但拒絕更廣泛套件的`70%`至`90%`。相反，單次`C1`（`GPT-OSS-120B`）解決了`18/20`開放世界`R5`合成任務，但在`R2`（`1/20`）和`R3`（`1/20`）上幻覺位打包整數和近失約束見證，產生`48%`驗證透過和`52%`虛假提交。未驗證`C3`EBM評分（校準探針上`6/15`）在樣本外崩潰至`0/100`（`100%`虛假提交），透過選擇混雜觀測和貪婪谷吸引子，而近視`C10`沙盒爬山（`4%`透過）仍被困在`R4`的`a_0 = 0`欺騙谷（`0/10`）。

2. **未經證實的自然語言辯論（`C9`）將能量和令牌乘以`3x`-`3.8x`以獲得`+1%`準確性**：在`Proposer -> Critic -> Judge`（`300` LLM呼叫）間傳遞會話散文使平均提示長度膨脹`2.21x`（`328.3 -> 415.0 -> 726.8`輸入令牌，`253,968`總令牌），將端到端本地能量提高至`10,913.22 J`（`i9-13900H` `reported_j`）和`16,541.19 J`（`Jetson Thor` `VDD_CPU_SOC_MSS` `measured_j`；`84,483.80 J` `VIN`），但將通過率從`48%`提升至`49%`，同時仍提交`51%`錯誤答案（`R3`上`20/20`錯誤，`R2`上`19/20`錯誤）。

3. **數字酶將營地間交接能量和延遲降低 `> 16,000x` 至 `> 155,000x`（`Falsifier 5`）**：在 `Intel Core i9-13900H`（`RAPL` `reported_j`）上，`1 KiB` 的程序內 Rust 數字酶驗證耗時 `23.00 µs`、能耗 `0.689 mJ`（跨程序 stdio 簽名-驗證管道為 `44.43 µs` 和 `1.140 mJ`），相比實時 `Camp 9` NL 序列化及多跳 LLM 重新解析的 `3,577.58 ms` 和 `36.38 J`，實現 **`155,554x` 延遲加速（`80,522x` 管道）** 和 **`52,815x` 套接字能量降低（`31,921x` 管道）**。在 `NVIDIA Jetson AGX Thor`（`INA3221` `VDD_CPU_SOC_MSS` `measured_j`）上，數字酶交接測得 `49.95 µs` 和 `0.732 mJ`（`INA238` `VIN` 為 `3.591 mJ`；跨 stdio 管道 `186.98 µs` 和 `3.406 mJ` `VDD_CPU_SOC_MSS`），相較實時 NL 交接的 `3,938.49 ms` 與 **`55.14 J` `VDD_CPU_SOC_MSS` `measured_j`（`281.61 J` `INA238` `VIN` `measured_j`）**，實現 **`78,855x` 延遲加速（`21,064x` 管道）** 和 **`75,374x` 物理直流分流能量降低（`16,189x` 管道）**。

4. **`DES-10` 立即統一所有十個器官（`98%` 透過，`1%` 錯誤提交，`9.3x`-`27.1x` 更高 `CpJ`）**：在其 epoch-`0` `SSP` 排程下（`i9-13900H` 為 `3.24 µs`，`Thor` 為 `14.20 µs`）並憑藉 `225` 份經驗證的 JSON / 二進位 `DE10` 酶收據，`DES-10` 將 `R1`-`R4`（`80` 任務）透過 `C5`、`C8`、`C7`、`C2` 和 `C4 + C2`（`80 / 80 = 100%` 透過，`0` 錯誤提交，`0` LLM 呼叫）在 `C5` 中結晶 `4` 條已驗證的 `R3`/`R5` 模式，以將 `R1` 從 `16/20`（僅 `C5`）提升至 `20/20`，透過 `C3 + C6 + C10` 本地過濾 `3/20` 的 `R5` 任務（`0` LLM 呼叫），並在剩餘 `17` 條 `R5` 合成任務上嚴格喚醒 `C1`（共計 `22` 次呼叫，`12,745` 令牌，`\$0.0067`）。相較於僅 `C1`（`48%`）和 `C9` NL 辯論（`49%`），`DES-10`（`98%`）將已驗證準確率提升兩倍，將錯誤提交降低 `51x`-`52x`，將令牌使用量分別降低 `5.27x`（`C1`）和 `19.93x`（`C9`），並使端到端每焦耳相干性提升 **`9.25x`（`i9-13900H` `reported_j`）/ `9.26x`（`Thor` `measured_j`）相較於 `C1`**，以及 **`27.13x`（`i9-13900H` `reported_j`）/ `26.87x`（`Thor` `measured_j`）相較於 `C9`**。

<div id="58-cta-e6-span-normalized-formebm-v3-live-pre-filter-gating-mcts-evolutionary-search-and-rce-hq02-closure" class="anchor-alias" aria-hidden="true"></div>

### 5.8 `CTA-E6`：跨度歸一化 `FormEBM-v3` 線上預過濾門控 `MCTS`、演化搜尋與 `RCE`（`HQ02` 閉環）

實驗 `CTA-E6`（`PREREG_cta_e6_hq02.json`，`SHA-256: 4a6b41d5…`，歸檔於 `openie-research-experiments/communication-avalanche/hq02_formebm_gate/`）透過將 `6,052,802` 引數的跨度歸一化 `FormEBM-v3` 模型（`Camp C3`，`BF16` 推理，檢查點 `SHA-256: 3b506208…`）線上接入作為候選 `Form` 生成器（`Camp C4` `64` 次展開 `UCB1` `MCTS` 加 `Camp C6` 雙島演化單/多跨度 AST/Form 變異）與經 `Lean 4.36.0` 驗證的 `RCE` 校驗器及隔離沙箱重複呼叫門控（`Camp C2 + C10`，提交 `f87d6af2`：`rce check write`、`rce mutants json bound 32`、`rce law`、`rce fmt check`、`rce emit python` + 禁用站點位元組碼編譯，以及在全函式性准入候選上的 `rce test` 和 `2x` `rce run-core` 確定性驗證）之間的 `Loop 3` 預過濾器，完成了第 `2` 季度預測里程碑 `HQ02` 的閉環。在嚴格保持四層 `SHA-256` 不相交的 `1,387` 個 `Form` 劃分（與 `151` 任務修復階梯或 `40` 任務迭代殘差 `0` 重疊，且在 `1,106` 訓練、`144` 驗證與 `137` 留出測試 `Forms` 之間 `0` 重疊）的前提下，無校驗器訪問地生成了 `140` 項未見形狀缺陷任務（每任務 `16` 個唯一 `C4 + C6` 候選 `Forms` = 共計 `2,240` 個候選），經 `140` 個 `DE10` `BLAKE3 + Ed25519` 信封認證，並在 `AMD Ryzen AI Max+ 395`（`32` 執行緒 Zen 5 `RAPL` `reported_j`，`5.0 s` 前/後靜默空閒漂移 `0.80%`：`9.89 -> 9.97 W`）與 `NVIDIA Jetson AGX Thor`（尊重共享主機 GPU 鎖 `CUDA_VISIBLE_DEVICES=""` 的純 CPU `ARMv9` 執行，物理 `TI INA3221` `VDD_CPU_SOC_MSS` 與 `INA238` `VIN` `measured_j`，靜默漂移 `1.78%`：`6.19 -> 6.08 W`，依 `Falsifier 6` 扣留 `A2` 淨空閒減法）上雙機計量：

| 流水線分支（`140` 未見任務 · `2,240` `C4+C6` `Forms`） | 已驗證求解（`降幅`） | 錯誤提交 | `C2+C10` 評估（`rce` 子程序） | 呼叫削減（`Pool` / `Seq`） | Zen 5 `pkg_reported_j`（`core_reported_j`） | Zen 5 `CpJ`（`tasks/J`） | `Jetson Thor` `VDD_CPU_SOC_MSS` **`measured_j`**（`VIN` **`measured_j`**） | `Thor` `CpJ`（`tasks/J`） |
| :--- | :---: | :---: | ---: | :---: | ---: | ---: | ---: | ---: |
| **`A1` 未過濾全池**（全部 `16`/任務） | `124 / 140` (`88.57%`) | `0` | `2,240` (`13,833`) | `1.000x` / `0.534x` | `1,949.40 J` (`42.88 J`) | `0.0636` | `1,001.48 J` (`3,285.74 J`) | `0.1238` |
| **`A2` 未過濾順序搜尋**（`C4+C6` 順序） | `124 / 140` (`88.57%`) | `0` | `1,197` (`7,554`) | `1.871x` / `1.000x` | `1,106.93 J` (`27.90 J`) | `0.1120` | `567.51 J` (`1,847.39 J`) | `0.2185` |
| **`B` `FormEBM-v3` 硬性 Top-`k` / 閾值** | `119 / 140` (`-3.57%`) | `0` | `311` (`2,223`) | `7.203x` / `3.849x` | `810.97 J` (`11.03 J`) | `0.1467` | `390.20 J` (`1,075.98 J`) | `0.3050` |
| **`C` `FormEBM-v3` 自適應級聯** | **`124 / 140` (`0.00%`)** | **`0`** | **`469` (`3,186`)** | **`4.776x` / `2.552x`** | **`948.67 J` (`14.41 J`)** | **`0.1307`** | **`458.16 J` (`1,294.57 J`)** | **`0.2706`** |

在全部 `2,240` 個未見形狀候選上，`FormEBM-v3` 取得 **`0.9580` `AUROC`**（`Thor` `BF16` 上為 `0.9579`，`E_def` 為 `0.9577`；在 `FPR <= 0.436` 時 `TPR = 1.000`），超過 `0.85` 預註冊門限。無回退的硬排名/閾值截斷（`Arm B`）以 `3.57%` 召回率（`119 / 140`）換取 `7.20x` 呼叫削減，而 `FormEBM-v3` 排序自適應級聯（`Arm C`）保持 **`0.00%` 終端求解率下降（`124 / 140`，`0` 錯誤提交）**，將下游 `C2 + C10` 候選評估**相較全池削減 `4.776x`、相較順序搜尋削減 `2.552x`**（超過 `> 2.39x` 門限），並在兩臺主機上均滿足定理 `CTA-T21`（$E_{\text{gate}} < F \cdot E_{\text{down}}$）（在 `Jetson Thor` `VDD_CPU_SOC_MSS` `measured_j` 上 `173.38 J < 345.15 J` 順序搜尋且 `< 791.79 J` 全池，將流水線總能量降至 `458.16 J` 對比 `567.51 J` / `1,001.48 J`；在 Zen 5 `pkg_reported_j` 上 `404.52 J < 673.22 J` 且 `< 1,541.25 J`，將核心能耗削減 `1.94x` / `2.98x`）。

<div id="59-cta-e7-live-1000-task-zipf085-automated-tier-3---2---1-skill-crystallizer-and-loop-5-auto-eviction-hq03-closure" class="anchor-alias" aria-hidden="true"></div>

### 5.9 `CTA-E7`：線上 `1,000` 任務 `Zipf(0.85)` 自動化 `Tier 3 -> 2 -> 1` 技能結晶器與 `Loop 5` 自動驅逐（`HQ03` 閉環）

實驗 `CTA-E7`（`PREREG_cta_e7_hq03.json`，`SHA-256: f5a1af2b…`，歸檔於 `openie-research-experiments/communication-avalanche/hq03_zipf1000_crystallizer/`）用實時硬體計量的 `1,000` 次到達 `Zipf(s = 0.85)` 流（`seed = 20261123`）取代了算例 5 的解析軌跡，完成了第 `3` 季度里程碑 `HQ03` 的閉環。每次到達在 `30` 個結構等價類（`24` 個重複 `Zipf(0.85)` 類，涵蓋 `8` 個 `RCE` `Forms`、`6` 個辛普森混雜因果 `do(X=x)` `DAGs`、`6` 個五變數 `FD-SAT` 系統與 `4` 個有狀態 Python 核心，外加在流中段 `t = 400..415` 跨 `6` 個瞬態類注入的 `14` 次分佈偏移到達）上攜帶唯一的 alpha 重新命名識別符號與置換引數，並端到端執行 `Loops 1-5`：`DE10` `BLAKE3 + Ed25519` 認證（`Loop 1`）、`SSP` 最小成本路由（Zen 5 均值 `0.492 µs`，`Thor` 為 `1.369 µs`，`Loop 2`）、Linux 核心 `eventfd`（`EFD_CLOEXEC`）閾值門控 `Tier 3` 喚醒（`FormEBM-v3` + `C4`/`C6` 搜尋，`Loop 3`）、`C2 + C10` `8` 向量重複呼叫驗證將已驗證規則在 $\tau_{3\to 2} = 1$ 提升至 `Tier 2` 並在 $\tau_{2\to 1} = 4$ 凍結至經 `SHA-256` 校驗的零複製 `POSIX mmap` `DNULLMM1` 儲存（`Loop 4`），以及基於 `200` 次到達滑動視窗的逐級 `CTA-T45`（$h \le h_{\min}$）自動剪枝（`Loop 5`）：

| 流分支（`1,000` 到達 · `30` 類） | 已驗證求解（`一致性`） | 錯誤提交 | 層級分佈（`Tier 1` / `Tier 2` / `Tier 3`） | 預熱後（`900`）`<= 16 mJ` | Zen 5 `pkg_reported_j`（`core_reported_j`） | Zen 5 `CpJ`（`增益`） | `Jetson Thor` `VDD_CPU_SOC_MSS` **`measured_j`**（`VIN` **`measured_j`**） | `Thor` `CpJ`（`增益`） |
| :--- | :---: | :---: | :---: | :---: | ---: | ---: | ---: | ---: |
| **非結晶 `Tier 3` 基線** | `1,000 / 1,000` | `0` | `0` / `0` / `1,000` | `0.00%` | `801.32 J` (`39.41 J`) | `1.2479` (`1.00x`) | `533.80 J` (`1,087.96 J`) | `1.8734` (`1.00x`) |
| **線上 `Loops 1-5` 結晶器** | **`1,000 / 1,000` (`100.0%`)** | **`0`** | **`884` / `86` / `30`**（`33.33x` 削減） | **`99.33%`** / **`99.11%`** | **`25.32 J` (`1.49 J`)** | **`39.4950` (`31.65x`)** | **`20.56 J` (`40.37 J`)** | **`48.6335` (`25.96x` `VDD` / `26.95x` `VIN`)** |

兩臺主機生成**完全一致的 `34` 快照最終 `DNULLMM1` 摘要**（`SHA-256: 91a96847d29a023deae4affb663c89153ea680aea075eec823d57743b175fd86`）、**`0` 次迴歸 / `0` 次錯誤提交（依 `CTA-T44` 與完整 `Tier 3` + `C2 + C10` 預言機達到 `1,000 / 1,000` 逐位精確一致）**、**減少 `33.33x` `Tier 3` 喚醒**（`30` 次 `eventfd` 升級對比 `1,000` 次）、**預熱後到達中 `99.33%`（Zen 5：`Tier 1` `2.20 mJ`，`Tier 2` `6.03 mJ`）與 `99.11%`（`Thor`：`Tier 1` `4.41 mJ`，`Tier 2` `7.42 mJ`，前/後靜默漂移 `2.98%`）在 `<= 16 mJ` 內閉合**，並在 `[25x, 60x]` 門限內取得 **`31.65x`（`reported_j`，`30.12x` 牆鍾加速）與 `25.96x`（`VDD_CPU_SOC_MSS` `measured_j`；`VIN` `measured_j` 為 `26.95x`，`23.87x` 牆鍾加速）`CpJ` 倍增**（兩機均依 `Falsifier 6` 強制執行 `withhold_a2_net_idle_subtraction = true`）。在無需檢視真實偏移標籤的情況下，`Loop 5` **自動驅逐了 `6 / 6`（`100%`）未攤銷的分佈偏移規則**（`4` 條單次觸發 `Tier 2` 規則在 $h = 0.000 \le h_{\min}$ 處驅逐，`2` 條突發提升至 `Tier 1 DNULLMM1` 的規則先在 $h = 0.005 \le h_{\min, 2\to 1}$ 逐級降回 `Tier 1 -> Tier 2`，隨後在 $h = 0.000 \le h_{\min, 3\to 2}$ 處驅逐），同時在遠早於 $N = 1,000$ 前**保留並完全攤銷了 `24 / 24`（`100%`）重複出現的 `Zipf(0.85)` 類**（其中 `23` 類駐留 `Tier 1 DNULLMM1`，在 Zipf 頭部實現最高 `2,843x` 回報；唯一的 `10` 次命中長尾類優雅降級至 `Tier 2`，回報 `> 101x`）。

---

<div id="6-resolving-the-10-siloed-ai-camps-via-digital-enzymatic-engineering--the-testable-forcing-function-blueprint" class="anchor-alias" aria-hidden="true"></div>

## 6. 透過數字酶促工程與可檢驗強制函式藍圖彌合10個相互隔離的AI陣營

<div id="61-atlas-of-the-10-siloed-ai-camps-c1-to-c10-and-the-refutation-of-monocultures" class="anchor-alias" aria-hidden="true"></div>

### 6.1 十個孤立 AI 流派（`C1` 至 `C10`）圖譜與對單一正規化的反駁

七十六年的人工智慧研究（`AI01` 至 `AI38`）產生了十種各異的計算正規化（`C1` 至 `C10`）。每一種正規化都只最佳化智慧的某一個組成部分，而在其原生適用範圍之外，要麼失明，要麼熱力學上高度浪費（見圖 7 左欄）。

<figure class="my-8">
  <img src="/figures/communication-avalanche/ten-siloed-ai-camps-map.svg" alt="左欄展示全部 10 個孤立 AI 流派 C1 至 C10，標出每個流派的原生優勢與單獨執行時的失效模式；右欄展示數字酶促合成 DES-10 如何將全部 10 個流派連線為閾值化的最小成本級聯，並伴隨向下的結晶過程。" />
  <figcaption><strong>圖 7.</strong> 十個孤立人工智慧流派（<code>C1</code> 至 <code>C10</code>）與數字酶促合成（<code>DES-10</code>）的對比。每一種孤立的單一正規化都會在其結構適用範圍之外失效；亞毫焦耳級的數字酶將全部 10 個流派連線為一個閾值化的連續最短路徑（<code>SSP</code>）最小費用流級聯，並伴隨向下的技能結晶（<code>CTA-T32</code> 至 <code>CTA-T45</code>）。</figcaption>
</figure>

| 陣營 ID 與正規化 | 歷史起源 (`AI01`-`AI38`) | 原生生態位超級能力 (`+`) | 單體單培失敗模式 (`-`) | 典型單體能量包絡 | 在 `DES-10` 生物體中的角色 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **`C1` · 自迴歸 `LLMs`** | `AI01`, `AI24`-`AI26`, `AI28` | 廣義自然語言意圖解析與開放式程式碼/假設合成 | `~15+ J/call`、辛普森混雜以及無外部門控時的 $f^k$ 幻覺漂移 | `~10` 至 `50+ J` / 查詢 | **第 3 層開放世界提議者**（嚴格在 `V_u >= theta_u` 確定性缺失時喚醒） |
| **`C2` · 演繹符號 / `SMT` / `Lean`** | `AI03`, `AI06`, `AI08`, `AI32`, `AI37` | 可靠的機器檢查證明與 `0.00%` 錯誤提交形式保證 | 無法單獨攝入原始歧義散文或發明開放世界感知先驗 | `0.4` 至 `49 mJ` / 檢查 | **第 2 層確定性核心與終端可靠性門控**（`RCE`、`Lean 4`、`AST`） |
| **`C3` · 潛在 `JEPA` / `FormEBM`** | `AI11`, `AI16`, `AI29`, `AI37` | 快速毫焦耳級連續合理性排序（未見 `Forms` 上 `0.8922` `AUROC`） | 連續能量極小值無法單獨認證精確離散邊緣情況正確性 | `~5` 至 `47.09 mJ` / 排序 | **第 3 層預過濾門控**（在檢查器/展開前剪除 `2.39x` 無效候選） |
| **`C4` · `RL` / `MCTS` 樹搜尋** | `AI14`, `AI18`, `AI20`, `AI23`, `AI34` | 非近視多步序貫前瞻，逃離貪婪局部陷阱 | 在無快速習得價值/能量先驗時對高方差展開消耗兆焦耳 | `1` 至 `10^3+ J` / 片段 | **第 3 層序貫規劃器**（由 `C3` `FormEBM` 先驗與 `C2` 終端規則引導） |
| **`C5` · 情景 `RAG` / `Shape D`** | `AI02`, `AI20`, `AI26`, `AI35` | 亞微秒級 $O(1)$ `1.77 µJ` 記憶體對映驗證召回（`DNULLMM1`） | 餘弦 `RAG` 檢索無效鄰居；精確 `Shape D` 遺漏新穎結構 | `1.77 µJ`（`mmap`）至 `~50 mJ` | **第 1 層凍結驗證案例儲存**（以零 `FLOPs` 吸收迴圈出現的 Zipfian 頭部） |
| **`C6` · 進化程式碼搜尋** | `AI05`, `AI31`（`FunSearch`） | 種群多樣性透過程式碼變異逃離梯度/提示局部最優 | 無亞毫秒級適應度預篩選時浪費數千次取樣器呼叫 | `10` 至 `10^3 J` / 島 | **第 3 層組合探索器**（將獲勝程式向下晶化至 `C2`/`C5`） |
| **`C7` · 因果 Do-演算 / `DAGs`** | `AI13`（Pearl `DAGs`）、`AI24`（`MPNN`） | 精確干預 $P(Y \mid \mathrm{do}(X))$ 去混雜與後門調整 | 需要型別化因果圖模式；無法單獨從原始文字提取變數 | `0.5` 至 `10 mJ` / 查詢 | **第 2 層因果與圖核心**（在策略提交前消除虛假相關） |
| **`C8` · 亞符號 / `SSM` / `LUT6`** | `AI04`, `AI15`, `AI17`, `AI22`, `AI36` | 單週期 `4 ns` 組合 `LUT6`（`81 × RAMB36E2`，`~12 pJ` `est_j`，`0` `FLOPs`） | 每頁有界布林輸入寬度；無法單獨合成新穎多跳演算法 | `~12 pJ` `est_j`（`FPGA`） | **第 0 層物理反射底板**（在 1 個週期內執行晶化的熱路徑謂詞） |
| **`C9` · 多智慧體 `NL` 辯論** | `AI09`, `AI10`, `AI28`, `AI30`, `AI33` | 跨專門化角色生成多樣化多視角候選分解 | 未驗證散文中繼遭受 `3.71x` 提示膨脹與 `13.33%` 錯誤提交（`CTA-E2`） | `~95` 至 `110+ J` / 任務 | **作為傳輸被替換**；嚴格保留為並行驗證的 `Phi_IR` 提議者 |
| **`C10` · 具身沙盒 / 控制** | `AI02`, `AI27`, `AI28`, `AI31`, `AI38` | 接地物理/執行反饋與重複呼叫狀態洩漏證偽 | 在無上游型別/雜湊門控時執行未篩選原始提議不安全或緩慢 | `1.12` 至 `25 mJ` / 預言機 | **終端行為預言機**（`diff_verifier_kernel` 強制 `0` 狀態洩漏提交） |

<div id="62-formal-theory-of-digital-enzymes-and-10-camp-pareto-dominance-cta-t32-to-cta-t40" class="anchor-alias" aria-hidden="true"></div>

### 6.2 數字酶的形式理論及 10-Camp 帕累託支配 (`CTA-T32` 到 `CTA-T40`)

在生物化學中，跨越不相容化學中間體的代謝途徑，在**酶**將底物結合到精確的過渡態幾何構型之前，動力學上一直處於凍結狀態。酶能將活化能 $E^\ddagger$ 降低幾個數量級，實施立體化學專一性，並且在反應後**完全不被消耗**。當代多智慧體人工智慧存在與無催化熱反應完全對應的數字類比問題：藉助自由形式自然語言文字（`Camp C9`，`CTA-E2` 中的 `Arm C`）把正規化陣營 $a$ 連線到陣營 $b$，會產生隨重試倍增的序列化/解析能量 $k_{\text{retry}} \cdot c_{\text{nl}}$（`~15` 至 `110 J`）、`3.71x` 的上下文膨脹，以及每一跳的語義漂移 $\epsilon > 0$（`CTA-T1`）。

模組 `Avalanche/EnzymaticSynthesis.lean`（`[T]`）在源陣營狀態 $\mathcal{S}_a$ 與接收陣營狀態 $\mathcal{S}_b$ 之間定義了一個**數字酶** $\mathcal{E}_{a \to b} = (\Phi_{\text{IR}},\, \mathrm{attest\_ok},\, V_{\text{det}},\, \mathrm{decode},\, c_{\text{enz}})$：

1. **規範底物編碼器（$\Phi_{\text{IR}} : \mathcal{S}_a \to \mathcal{I}_{ab}$）**：將陣營 $a$ 的內部狀態投影為最小化、帶模式型別的中間表示（`AST` 補丁差異、`RCE` 規範 `Form`、`DAG` 後門元組或 `DNULLMM1` 金鑰），並剝離會話性評論（`3.71x -> 1.00x`）。
2. **恆定時間認證與確定性門控（$\mathrm{attest\_ok} \wedge V_{\text{det}} : \mathcal{I}_{ab} \to \{0,1\}$）**：在總開銷 $c_{\text{enz}} < 1\text{ mJ}$（`CTA-E1` 中為 `643-926 µJ`）的條件下，驗證 `256` 位 `BLAKE3` 完整性、`64` 位元組 `Ed25519` 傳送者授權以及確定性的結構可容許性。
3. **催化劑狀態不變性與序列複合（`CTA-T32` 至 `CTA-T35`）**：對於任意 $M \ge 1$ 次反應的序列（`runEnzymaticChain`），酶例項在結構上保持不變（$\mathcal{E}' = \mathcal{E}$，權重零變異）。當 $c_{\text{enz}} < c_{\text{nl}}$ 時，每次交接的活化能降低量為 $\Delta E^\ddagger = k_{\text{retry}} c_{\text{nl}} - c_{\text{enz}} > 0$（`CTA-T32`）；跨 $M$ 次交接線性節省 $M \cdot \Delta E^\ddagger$ 焦耳（`CTA-T33`）；與無催化散文漂移 $M\epsilon > 0$ 相比，傳播的未經驗證語義漂移為**零**（`CTA-T34`）；並且在多器官鏈 $\mathcal{E}_2 \circ \mathcal{E}_1$ 上滿足結合律，節省量可加，即 $\Delta E^\ddagger_1 + \Delta E^\ddagger_2$（`CTA-T35`）。

藉助跨 $K \ge 2$ 個正規化陣營（例項化為 $K = \mathrm{TenCamps} = 10$）且成本低於 $< 1\text{ mJ}$ 的數字酶，以及 $R \ge 1$ 個任務場景，其中驗證透過指示符為 $p(k, r) \in \{0, 1\}$，執行焦耳數為 $c(k, r) > 0$，可執行的**酶促生態位路由器**（`selectNicheCamp`）按如下方式選擇：

$$k^*(r) \in \arg\min_{k \in \{1,\dots,K\}} \bigl\{\, c(k, r) \;\big|\; p(k, r) = 1 \,\bigr\}, \qquad E_{\text{DES}}(r) = c\!\left(k^*(r),\, r\right) + c_{\text{enz}}.$$

源自五個經核心檢驗的定理，說明了為何**數字酶促合成（`DES-10`）**嚴格優於每一種孤立的 AI 單一培養正規化（`[T]`）：
- **覆蓋並集（`CTA-T36`）**：對於每個環境 $r$ 和單一求解陣營 $k_0$，都有 $\mathrm{Pass}_{\text{DES}}(r) = \bigvee_{k=1}^K p(k, r) \ge p(k_0, r)$；而當 $p(k_0, r) = 1$ 時，又有 $c(k^*(r), r) \le c(k_0, r)$。
- **嚴格全域性透過優勢，單一培養正規化的反駁（`CTA-T37`）**：若每個環境 $r \in \{1,\dots,R\}$ 都至少被一個專業陣營解決，而不存在能解決全部 $R$ 個環境的單一陣營（$\forall k,\, \exists r,\, p(k, r) = 0$），則 `DES-10` 可實現完整的全域性覆蓋 $R$，並嚴格超過每一個單一陣營：$\sum_r p(k_0, r) < \sum_r \mathrm{Pass}_{\text{DES}}(r) = R$。
- **嚴格總焦耳與 `CpJ` 優勢（`CTA-T38`、`CTA-T39`）**：即使與一個理想化的通用陣營 $k_{\text{univ}}$ 相比（該陣營可解決全部 $R$ 個環境，例如在每項語法、作用域、因果和證明任務上都呼叫前沿模型），只要累積的細分領域節省量超過路由開銷，`DES-10` 消耗的總焦耳數仍嚴格更少（$E_{\text{DES}} < E_{\text{solo}}$），且每焦耳相干性也嚴格更高（$\mathrm{CpJ}_{\text{DES}} > \mathrm{CpJ}_{\text{solo}}$）：
  $$\sum_{r=1}^{R} \bigl(c(k_{\text{univ}}, r) - c(k^*(r), r)\bigr) > R \cdot c_{\text{enz}}.$$
  在 `CTA-E2`（`60` 個任務）上，`c_enz < 1 mJ`，而在 40 個類別 1/2 任務上，$c(k_{\text{univ}}, r) - c(k^*(r), r) \approx 15\text{ J}$，超過 `CTA-T38` 閾值的 10,000 倍以上。
- **零等待單遍校準（`CTA-T40`）**：確定 $k^*(r)$ 無需任何梯度訓練輪次。一次確定性的剖析遍歷（共 $K \cdot m$ 次探測，$m \ge 1$）即可填充 `cost_lut.json`，並立即以構造方式證明 $k^*(r)$。

<div id="worked-example-4-ten-camp-digital-enzymatic-synthesis-des-10-on-a-confounded-causal--exact-integer--code-generation-task" class="anchor-alias" aria-hidden="true"></div>

### 工作示例 4：十營數字酶促合成（`DES-10`）在混雜因果 + 精確整數 + 程式碼生成任務上的應用

考慮一個複合操作分診查詢，該查詢耦合三種不同的推理模式：(a) 按工作負載嚴重程度 $Z \in \{\text{Light}, \text{Heavy}\}$（`50%` 基礎流行率各佔一半）進行分層的自然語言事件日誌，(b) 精確有理干預估計 $P(Y=1 \mid \mathrm{do}(X=x))$，以及 (c) Python 整數配額分配 `allocate_quota(budget_units: int) -> tuple[int, int]`：

- **觀測分層計數（`800` 總事件）**：
  - 在 $Z = \text{Light}$ 下：`Policy X=1` 成功 `81 / 90`（`90.00%`），而 `Policy X=0` 成功 `266 / 310`（`85.81%`）。
  - 在 $Z = \text{Heavy}$ 下：`Policy X=1` 成功 `192 / 310`（`61.94%`），而 `Policy X=0` 成功 `50 / 90`（`55.56%`）。
  - **混雜池化陷阱**：由於操作員將 `310 / 400`（`77.5%`）的 `X=1` 執行路由到 `Heavy` 事件，樸素未調整條件化逆轉了真實效應：$P(Y=1 \mid X=1) = 273 / 400 = 68.25\% < P(Y=1 \mid X=0) = 316 / 400 = 79.00\%$（辛普森悖論）。

1. **為何孤立 AI 營地單獨失敗**:
   - **`Camp 1`（自迴歸 `LLM` 單獨，`~15.0 J`）**：比較合併經驗率 `79.00% > 68.25%` 或對浮點中間值四捨五入不一致，推薦劣化的 `Policy X=0`（`-5.29` 百分點真實幹預損失）。
   - **`Camp 2`（演繹符號/可滿足模理論 (`SMT`) 單獨）**：需要預先形式化的 `DAG` 與精確有理約束；在輸入解析時拒絕原始散文事件日誌。
   - **`Camp 5`（情景檢索增強生成 (`RAG`) / 二進位記憶體對映儲存 (`DNULLMM1`) 單獨，`1.77 µJ`）**：對未見的 `(Z -> X, Z -> Y, X -> Y)` 變數模式計算規範結構雜湊，發現一次查詢 `miss`，並放棄。

2. **`DES-10` 如何透過 `< 1 mJ` 數字酶解決複合任務**:
   - **步驟 `1`（`C5` 探針 → `C1` 模式解析器）**：`DNULLMM1` 查詢（`1.77 µJ`）返回 `miss` 並觸發 `eventfd` 喚醒受限的 `C1` 文法解析器（`parse_kernel` + 模式提取器），其輸出規範中間表示 (`IR`) $\Phi_{\text{IR}} = (\text{DAG}: \{Z \to X, Z \to Y, X \to Y\},\; \text{table}: ((81,90),(266,310),(192,310),(50,90)))$，不含散文註釋。
   - **步驟 `2`（數字酶 $\mathcal{E}_{1 \to 7}$：`643 µJ`，`26.0 µs`）**：驗證 `BLAKE3` + `Ed25519` 簽名，檢查 `DAG` 的無環性，並確認精確行和守恆（`400 + 400 = 800`）。
   - **步驟 `3`（`C7` Do-Calculus 後門核心：`0.64 mJ`）**：識別 $\{Z\}$ 為有效後門調整集，阻斷 $X \leftarrow Z \to Y$，並評估精確有理干預成功率：
     $$P(Y=1 \mid \mathrm{do}(X=1)) = \frac{1}{2}\!\left(\frac{81}{90} + \frac{192}{310}\right) = \frac{471}{620} \approx 75.97\%, \qquad P(Y=1 \mid \mathrm{do}(X=0)) = \frac{1}{2}\!\left(\frac{266}{310} + \frac{50}{90}\right) = \frac{986}{1{,}395} \approx 70.68\%,$$
     得到精確正向因果提升 $\Delta_{\text{do}} = \frac{471}{620} - \frac{986}{1{,}395} = +\frac{295}{5{,}580} \approx +5.29\%$，嚴格傾向 `X=1`。
   - **步驟 `4`（數字酶 $\mathcal{E}_{7 \to 2}$ + `C2` 精確見證 + `C10` 沙箱門：`18.15 mJ`）**：$\mathcal{E}_{7 \to 2}$（`651 µJ`）將 `(x_opt = 1, lift = 295/5580)` 傳遞給 `C2` 確定性程式碼合成（`15.73 mJ`），後者輸出整數守恆的 `allocate_quota`，並由 `C10` `diff_verifier_kernel`（`1.12 mJ`，`0` 狀態洩漏）在 `8` 個邊界預算（`0, 1, 7, 100, ...`）上驗證, , 本地核心 + 酶管線總計 **`19.44 mJ`**，`< 50 mJ`。
   - **步驟 `5`（向下結晶回 `C5`）**：經驗證的規範對映結晶回 `DNULLMM1`，因此每次該混淆三元分流模式的後續到達僅消耗 **`1.77 µJ`**（`0` 解析器或求解器呼叫）。

<div id="63-the-5-loop-testable-forcing-function-blueprint-and-4-tier-downward-crystallization-cta-t41-to-cta-t45" class="anchor-alias" aria-hidden="true"></div>

### 6.3 5 迴路可檢驗強制函式藍圖與 4 層向下結晶（`CTA-T41` 至 `CTA-T45`）

靜態路由覆蓋十個陣營，可捕獲即時的單任務節省（`CTA-T38`）。但生物與文化演化依靠**閉環向下強制函式**獲得複合指數增益：高能探索性解決方案只需驗證一次，便被逐步編譯進低能確定性基底（`Figure 8`）。令四個執行層的每次到達能量嚴格有序，滿足 $c_3 > c_2 > c_1 > c_0 > 0$（`EnzymaticSynthesis.lean` 中的 `FourTierCosts`）：
- **第 3 層（`c_3 ~ 10-50+ J` · 前沿合成與搜尋）**：陣營 `C1`、`C4` 與 `C6`（`LLMs`、`MCTS`、進化程式碼島），由 `C3`（`FormEBM`，`47.09 mJ`）預先篩選。
- **第 2 層（`c_2 ~ 0.4-49 mJ` · 已驗證的符號與因果規則）**：陣營 `C2` 與 `C7`（`AST`/`SMT` 修復核心、`RCE` 規範檢查器、`DAG` 後門調整）。
- **第 1 層（`c_1 ~ 1.77 µJ` · 凍結的情景案例儲存）**：陣營 `C5`（`Shape D` `DNULLMM1` 零複製 `POSIX mmap` 雜湊表）。
- **第 0 層（`c_0 ~ 12 pJ` `est_j` · 單週期硬體自動機）**：陣營 `C8`（`xck26` 上的 `81 × RAMB36E2` Beneš 路由 `LUT6` 頁，`0` 個 `DSP48E2` 切片）。

<figure class="my-8">
  <img src="/figures/communication-avalanche/digital-enzymatic-forcing-function.svg" alt="左側面板以 log10 焦耳為單位繪製計算活化能壘，從約 110 J 的未驗證對話下降到小於 1 mJ 的數字酶門控與 1.77 uJ 的結晶案例井；右側面板詳述 5 迴路閉環強制函式藍圖。" />
  <figcaption><strong>圖 8.</strong> 計算反應座標能壘的降低（<strong>左</strong>，<code>CTA-T32</code> 至 <code>CTA-T35</code>）與 5 迴路閉環向下強制函式藍圖（<strong>右</strong>，<code>CTA-T41</code> 至 <code>CTA-T45</code>），驅動重複性工作負載從 <code>~15 J</code> 的第 3 層合成向下，降至 <code>1.77 µJ</code> 的情景回憶與 <code>~12 pJ</code> 的 <code>est_j</code> 單週期 <code>LUT6</code> 反射。</figcaption>
</figure>

以下 **5 迴路可檢驗強制函式藍圖** 將全部十個陣營連線為一個自我收緊的熱力學棘輪：

1. **`Loop 1`，通用可證明封裝（`Phi_IR` + `BLAKE3` + `Ed25519`）**：每條陣營間邊都用規範的 `Phi_IR` 載荷替代自由格式的對話文字，該載荷攜帶 `256` 位 `BLAKE3` 摘要和 `64` 位元組 `Ed25519` 簽名（`25.95-37.39 µs`，`643-926 µJ`，在 `CTA-E3`、`CTA-T16`-`CTA-T18` 中實現 `0 / 200` 次拜占庭逃逸）。
2. **`Loop 2`，單遍校準與 `SSP` 生態位路由器**：一次 `K * m` 剖析遍歷（`CTA-T40`）填充 `cost_lut.json`，其資料來自 `RAPL` 的 `reported_j`，或來自內聯分流器的 `measured_j`。Bellman-Ford 節點勢能加上 Johnson 約化代價 Dijkstra（`SSP`）可在 `2.11 µs` 內計算出精確的最小代價流路由（節點失效故障轉移時為 `2.40 µs`，`CTA-T24`-`CTA-T28`）。
3. **`Loop 3`，驗證器門控的新穎性升級（`eventfd` + `FormEBM`）**：當膜電位 $V_u < \theta_u$ 時，下游 Tier-3 節點透過 `eventfd` 在作業系統核心中阻塞，CPU 週期為零（`CTA-T7`-`CTA-T10`）。只有確定性的 Tier-0/1/2 未命中會越過 $\theta_u = 1.0$。此時 `Camp C3`（`FormEBM`，`47.09 mJ`）對候選 `Forms` 排序（`AUROC` 為 `0.8922`），從而將下游檢查器和 rollout 呼叫次數減少 `2.39` 倍，然後再喚醒 `C1`/`C4`/`C6`。
4. **`Loop 4`，自動向下結晶（`C1/C4/C6 -> C5 -> C2 -> C8`）**：每個新候選都必須透過終端可靠性校驗與沙箱重複呼叫門（`C2` + `C10`，`0 / 60` 次錯誤提交）。一旦經驗證的結構見證在閾值 $\tau_j$ 次到達中反覆出現，`promoteVerifiedTier` 就會向下編譯它：`Tier 3 -> Tier 2` 為規則提取，`Tier 2 -> Tier 1` 為 `DNULLMM1` 槽位凍結，`Tier 1 -> Tier 0` 為經等價性檢驗的 `LUT6` 真值表頁。一次性編譯成本為 $E_{\text{comp}, j}$，且四個層級之間的語義可靠性得以保持（`CTA-T44`，以**零公理**證明）。
5. **`Loop 5`，硬體供電軌/計數器焦耳賬本與命中率自動剪枝**：每次觸發都會追加一條雜湊鏈式焦耳回執（`pkg_reported_j`、`core_reported_j`、`psys_reported_j`，以及已接入的內聯 `INA238`/`INA260` `measured_j`），並在滑動視窗 $N$ 上審計每個已編譯技能。根據**定理 `CTA-T45`（`downward_compilation_falsifier_hit_rate_iff`）**，一個向下編譯的技能在 $N$ 次到達中有 $H$ 次命中，當且僅當其經驗命中率 $h = H / N$ 嚴格超過精確的證偽下界時，才能嚴格回本：
   $$h > h_{\min} = \frac{E_{\text{comp}}}{N \cdot (c_{\text{high}} - c_{\text{low}})}, \qquad \text{and fails to pay back iff } h \le h_{\min}.$$
   任何滿足 $h \le h_{\min}$ 的已編譯規則都會自動從 `cost_lut.json` 中逐出，以防止分佈偏移下的快取膨脹；而保留下來的技能會使邊際任務能耗從 $c_3$ 單調下降到 $c_0$（`CTA-T41`，`CTA-T42`）。

<div id="worked-example-5-closed-loop-forcing-function--exact-1000-arrival-zipfian-downward-crystallization-trajectory-cta-t23-cta-t41-cta-t45" class="anchor-alias" aria-hidden="true"></div>

### 工作示例 5：閉環強迫函式、精確 `1,000` 次到達的 Zipfian 向下結晶軌跡（`CTA-T23`、`CTA-T41`、`CTA-T45`）

跟蹤 `M = 1,000` 個順序任務到達，這些到達分佈在 `K = 22` 個結構等價類上，採用偏斜的 Zipfian 工作負載（`4` 個熱門有限域類分別接收 `260`、`115`、`80`、`65` 次到達，共 `520` 次；`18` 箇中等類共接收 `480` 次到達，每個類被觀測到 $\ge 8$ 次）：

1. **四級執行層級和每次呼叫能耗**：
   - **第 `3` 級（前沿 `LLM` 升級）**：$c_3 = 15.000\;\text{J/task}$（`CTA-E2` `Arm B` 測得 `15.30 J` `pkg_reported_j`/驗證任務）。
   - **第 `2` 級（合成符號 / AST 規則）**：$c_2 = 0.0150\;\text{J/task}$（`15.0 mJ`，匹配 `det_patch_kernel` `15.73 mJ`），加上 `< 0.7 mJ` 通道認證 = `0.0157 J`。
   - **第 `1` 級（`DNULLMM1` 二進位記憶體對映案例儲存 `[same house]`）**：$c_1 = 1.77 \times 10^{-6}\;\text{J/task}$（`1.77 µJ` mmap 探測；帶跨程序 `Ed25519` 信封時為 `644.8 µJ`）。
   - **第 `0` 級（`xck26` 36-Kbit 塊 RAM（`RAMB36E2`）分頁 `LUT6` 電路 `[same house]`）**：$c_0 = 1.2 \times 10^{-11}\;\text{J/task}$（`~12 pJ` 分析 `est_j` 單週期 `4.0 ns` 求值；`board_metered = false`）。

2. **精確盈虧平衡攤銷步驟（$N^*$、`CTA-T23` / `CTA-T41`）**：
   - 將已驗證的第 `3` 級解決方案提煉為可重用的第 `2` 級規則的成本為 $E_{\text{synth},3\to 2} = 0.450\;\text{J}$，由此得到的盈虧平衡重複計數為：
     $$N^*_{3\to 2} = \left\lceil \frac{E_{\text{synth},3\to 2}}{c_3 - c_2} \right\rceil = \left\lceil \frac{0.450}{15.000 - 0.015} \right\rceil = \lceil 0.03003 \rceil = \mathbf{1\;\text{repeat arrival}},$$
     在該類的下一次出現時即可完全收回其全部合成成本。
   - 將經過 `3` 次驗證的第 `2` 級規則凍結到 `DNULLMM1` 第 `1` 級槽位的成本為 $E_{\text{synth},2\to 1} = 0.045\;\text{J}$，在 $N^*_{2\to 1} = \lceil 0.045 / (0.015 - 0.00000177) \rceil = \mathbf{4\;\text{subsequent hits}}$ 時達到盈虧平衡。
   - 將 `4` 個熱門有限域類（在累計 `50` 次命中之後）分別編譯為常駐 `LUT6` 頁面的成本為 $E_{\text{synth},1\to 0} = 0.250\;\text{J}$（`4` 個類總計 `1.000 J`）。

3. **累計 `1,000` 次抵達能量賬單 vs. 單體基線**：
   - **單體 Tier-`3` 基線（`1,000` 次 `LLM` 呼叫）**： $E_{\text{mono}} = 1{,}000 \times 15.000\;\text{J} = \mathbf{15{,}000.00\;\text{J}}$，得到 $\mathrm{CpJ}_{\text{mono}} = 1{,}000 / 15{,}000 = \mathbf{0.0667\;\text{tasks/J}}$。
   - **向下結晶級聯（`1,000` 次已驗證求解，`0` 次錯誤提交）**：
     - `22` 次首次新類缺失（Tier-`1/2` 缺失 `0.002 J` + Tier-`3` `15.000 J` + 規則蒸餾 `0.450 J`）：`22 x 15.452 J = 339.944 J`。
     - `66` 次第二至第四次抵達遍及 `22` 類的 Tier `2`（`66 x 0.0157 J = 1.036 J`）+ `22` 次 Tier-`1` `DNULLMM1` 槽凍結（`22 x 0.045 J = 0.990 J`）：`2.026 J`。
     - `576` 次 Tier-`1` `DNULLMM1` 命中（`184` 次 pre-`LUT6` 命中在 `4` 個熱點類 + `392` 次其餘命中在 `18` 箇中等類，包含完整 `644.8 µJ` 跨程序驗證信封）+ `4` 次 Tier-`0` 頁面編譯（`1.000 J`）：`0.371 J + 1.000 J = 1.371 J`。
     - `336` 次後提升 Tier-`0` `LUT6` 命中在 `4` 個熱點類（`336 x 12 pJ`）：`4.03 nJ`（`0.000000004 J`）。
     - **級聯總能量**： $E_{\text{cascade}} = 339.944 + 2.026 + 1.371 = \mathbf{343.34\;\text{J}}$，實現 $\mathrm{CpJ}_{\text{cascade}} = 1{,}000 / 343.34 = \mathbf{2.913\;\text{tasks/J}}$，在 `1,000` 任務視野內產生 **`43.69x` 累計 `CpJ` 乘增**，以及 **`1.25 x 10^{12}x` 邊際能量下降**（`15.0 J -> 12 pJ` `est_j`）於結晶熱點路徑（`CTA-T45`）。

<div id="64-provable-month--quarter--year--decade-horizon-roadmap-hm01-to-hd04" class="anchor-alias" aria-hidden="true"></div>

### 6.4 可證明的 `Month / Quarter / Year / Decade` 時域路線圖（`HM01` 至 `HD04`）

定理 **`CTA-T43`**（`horizon_cpj_monotonicity_month_quarter_year_decade`）證明：一旦將初始發現與向下編譯能量 $E_{\text{init}} > 0$ 投入穩態成本為 $c_0$ 的已驗證結晶核心，累積每焦耳相干性 $\mathrm{CpJ}(T) = (q \cdot T) / (E_{\text{init}} + T \cdot c_0)$ 便會在每個逐步拓寬的執行時間尺度 $0 < t_{\text{month}} < t_{\text{quarter}} < t_{\text{year}} < t_{\text{decade}}$ 上**嚴格單調遞增**：

$$\mathrm{CpJ}(t_{\text{month}}) < \mathrm{CpJ}(t_{\text{quarter}}) < \mathrm{CpJ}(t_{\text{year}}) < \mathrm{CpJ}(t_{\text{decade}}).$$

目錄 `openie-research-experiments/communication-avalanche/catalogs/enzymatic-horizon-roadmap.csv`（`HM01` 至 `HD04`，共 `18` 個里程碑；`Figure 9`）將 `CTA-T32`-`CTA-T45` 定理，以及預先註冊的臨床與神經技術門控 `CA-H6`-`CA-H8`，轉化為細粒度、可證偽的路線圖，覆蓋第 `1-3` 個月、第 `1-4` 季度、第 `1-5` 年以及第 `1` 個十年（`2026-2036`）。

<figure class="my-8">
  <img src="/figures/communication-avalanche/month-quarter-year-decade-roadmap.svg" alt="四列時域路線圖，覆蓋第 1-3 個月、第 1-4 季度、第 1-5 年及第 1 個十年（2026-2036），包含目標 CpJ 條形圖、Lean 定理錨點以及紅色證偽終止標準。" />
  <figcaption><strong>圖 9.</strong> 可證偽的時域路線圖，覆蓋<strong>第 1-3 個月</strong>（<code>HM01</code>-<code>HM04</code>）、<strong>第 1-4 季度</strong>（<code>HQ01</code>-<code>HQ04</code>）、<strong>第 1-5 年</strong>（<code>HY01</code>-<code>HY06</code>）以及<strong>第 1 個十年，2026-2036</strong>（<code>HD01</code>-<code>HD04</code>）。圖中將已執行的核心與硬體結果（<code>[E]</code>/<code>[T]</code>）與針對推測性臨床及神經銜接時域（<code>[S]</code>）的明確紅色終止標準配對呈現。</figcaption>
</figure>

| ID 與視窗 | 里程碑與橋接孤島 | 強制函式機制與精益錨點 | 定量門控度量 | 證偽器 / 紅色終止準則 | 狀態 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **`HM01`** 月 `1` | **認證 `Phi_IR` 匯流排與零時鐘 `eventfd`** (`C9 -> C2 -> C10`) | `Loop 1` + `V_u >= theta_u` (`CTA-T7`-`CTA-T10`, `CTA-T16`-`CTA-T18`, `CTA-T32`-`CTA-T35`) | `25.95-37.39 µs` (`643-926 µJ` `reported_j`); `0` 空輪詢; `2.21x` `1%`-佔空比能耗削減; `200/200` 故障阻斷 | 邊緣驗證 `> 100 µs` 或 `> 5 mJ`; 損壞提交 `> 0`; 或 `eventfd` 未能實現 `1%`-佔空比焦耳勝出 (`Falsifiers 1, 2, 5`) | **已驗證 `[T/E]`** (`CTA-E1`, `CTA-E3`) |
| **`HM02`** 月 `1-2` | **單遍 `cost_lut.json` 與 `SSP` 利基路由器** (`C2+C5+C7 -> C1`) | `Loop 2` + `Loop 3` (`CTA-T19`-`CTA-T22`, `CTA-T24`-`CTA-T28`, `CTA-T36`-`CTA-T40`) | `2.11 µs` `SSP` (`2.40 µs` 故障轉移); `59/60` (`98.33%`) 透過, `0/60` 虛假提交, `2.09x` / `14.97x` `CpJ` | `SSP` 故障轉移 `> 100 µs`, 虛假提交 `> 0%`, 或 `CpJ <= 1.0x` 單片 `LLM` (`CA-H6` / `Falsifier 4`) | **已驗證 `[T/E]`** (`CTA-E2`, `CTA-E3`) |
| **`HM03`** 月 `2` | **凍結 `Shape D` (`DNULLMM1`) `CI` 案例結晶器** (`C1/C10 -> C5`) | `Loop 4` 層級 `3/2 -> 1` (`CTA-T3`-`CTA-T6`, `CTA-T23`, `CTA-T41`, `CTA-T44`) | `1.77 µJ` $O(1)$ `POSIX mmap` 查詢; `0` 測試時 `LLM` 呼叫於結晶類; 凍結 `SHA-256` | 任何未驗證輸出, 測試時位元組突變, 或 `> 4 KiB` / `> 50k`-操作類歸約器 | **已驗證 `[T/E]`** (`Shape D`) |
| **`HM04`** 月 `3` | **雙軌焦耳賬本與命中率自動剪枝** (`C1`-`C10` 叢集) | `Loop 5` 收據 + 驅逐 (`CTA-T20`, `CTA-T41`, `CTA-T45`) | 前/後安靜漂移 `<= 10.0%` (`9.93%` `CTA-E2`); 自動驅逐技能若 $h \le h_{\min}$ | 漂移 `> 10.0%` 聲稱為淨焦耳 (`Falsifier 6`) 或未攤銷 $h \le h_{\min}$ 被保留 (`CTA-T45`) | **已驗證 `[T/E]`** (`CTA-E4` 5主機 + `Thor` `INA238`/`INA3221` `measured_j`) |
| **`HQ01`** 季度 `1` | **完整 `DES-10` 十營 `Phi_IR` 統一** (`All C1`-`C10`) | `Loop 1` + `Loop 2` 順序酶 (`CTA-T35`-`CTA-T40`) | `100%` `DES-10` 體制聯合其中每個單獨營 `< 85%`; `15x-30x` `CpJ` 對通用 `LLM` | 任何單個單獨單培養匹配 `100%` 通過率在 `<= DES-10` 焦耳 (`CTA-T37`/`CTA-T38`) | **已驗證 `[T/E]`** (`CTA-E5` `DES-10` `98/100` 對 `<=49%` 單獨, `9.3x-27.1x` `CpJ`) |
| **`HQ02`** 季度 `2` | **`FormEBM` 預過濾門控 `MCTS`, `FunSearch` 與 `RCE`** (`C3 -> C4/C6 -> C2+C10`) | `Loop 3` 潛在排序 (`CTA-T21`, `CTA-T22`, `CTA-T34`, `CTA-T35`) | `0.9580` 未見形狀 `AUROC` (`2,240` `C4+C6` `Forms`, `0.00%` 下降: `124/140`); `4.78x` / `2.55x` 更少 `RCE` 評估; `458.16 J` 對比 `567.51`/`1,001.48 J` `Thor` `VDD` `measured_j` | 預過濾導致終端驗證求解率下降 `> 1.0%` 或未能滿足 $E_{\text{gate}} < F E_{\text{down}}$ (`CTA-T21`) | **已驗證 `[T/E]`** (`CTA-E6` Zen 5 `reported_j` + `Thor` `measured_j`) |
| **`HQ03`** 季度 `3` | **自動化 `Tier 3 -> 2 -> 1` 技能結晶器** (`C1/C4/C6 -> C7/C2 -> C5`) | `Loop 4` + `Loop 5` 提升與驅逐 (`CTA-T41`, `CTA-T42`, `CTA-T44`, `CTA-T45`) | 線上 `1,000`-任務 `Zipf(0.85)` 流: `100%` 一致性 (`0` 迴歸), `99.11%-99.33% <= 16 mJ`, `33.33x` 更少 `Tier 3` 喚醒, `25.96x` `Thor` `measured_j` / `31.65x` Zen 5 `reported_j` `CpJ`, `6/6` 偏移規則驅逐 | 提升的 `Tier 2` 規則導致 `>= 1` 迴歸 (`CTA-T44`) 或未能透過 $E_{\text{comp}}$ 回饋於 $N=1,000$ | **已驗證 `[T/E]`** (`CTA-E7` Zen 5 `reported_j` + `Thor` `measured_j`) |
| **`HQ04`** 季度 `4` | **`KV260` 板級計量 `Tier 1 -> 0` `LUT6` 閉合** (`C5/C2 -> C8`) | `Loop 4` + `Loop 5` `81 × RAMB36E2` (`CTA-T41`-`CTA-T45`) | `>= 250 MHz` `xck26` (`0` `DSP48E2`), `1`-週期頁切換, `100%` 奇偶校驗, `INA260` `measured_j` `> 100x` 低於 CPU | 時序 `< 250 MHz`, `DSP48E2 > 0`, `< 100%` 奇偶校驗, 或 `INA260` `measured_j` 未能實現 CPU `Tier 1` 勝出 | `RTL` 已審計; Vivado `.lic` 與 `INA260` 已排隊 |
| **`HY01`** 年 `1-2` | **攜帶證明的自維護 `OS` / 編譯器織構** (`C1+C6 <-> C2 <-> C5/C8`) | `Loops 1-5` 跨越 $10^5$-$10^6$ `SLOC` (`CTA-T5`, `CTA-T6`, `CTA-T39`, `CTA-T43`, `CTA-T44`) | `100%` 證明認證提交 (`0` `CVE` 迴歸); `>= 100x` `CpJ`; $\mathrm{CpJ}(\text{Year}) > \mathrm{CpJ}(\text{Quarter})$ | 准許提交違反安全不變數或 12個月 `CpJ` 未能實現嚴格視界增長 (`CTA-T43`) | 計劃 `[T-Anchored]` |
| **`HY02`** 年 `2-3` | **非同步零時鐘 `LUT6` + 密碼矽瓦** (`C8+C3+C2`) | 硬體閾值累加器 (`CTA-T7`-`CTA-T10`, `CTA-T16`-`CTA-T18`, `CTA-T42`) | `< 10 nJ` 硬體認證切換; `~0` 空閒時鐘功耗; `250x-500x` `measured_j` 邊緣 `CpJ` | `1%`-佔空比洩漏 + 握手功耗 `>= 50%` 時鐘 `ASIC` 基線 (`CTA-T10`) | 計劃矽 `[S/T]` |
| **`HY03`** 年 `2-3` | **聯邦零原始資料密碼技能公域** (`C5+C2+C7`) | 跨組織驗證核心共享 (`CTA-T5`, `CTA-T6`, `CTA-T34`, `CTA-T44`) | `100%` 移除後技能保留 (`CA-H5`); `0%` 木馬接受; `0` 私有資料洩漏 | 聯邦攝入准許 `> 0%` 木馬迴歸或洩漏私有訓練記錄 | 計劃 `[T/M-Anchored]` |
| **`HY04`** 年 `3-4` | **單使用者雙向 `BCI` `> 39 bit/s`** (`BM07/08 + BM09/12 + C3/C8`) | 亞`10 mW` 植入潛在迴圈 (`CTA-T7`-`CTA-T10`, `CTA-T29`) | `FDA` `IDE` 試驗: `> 39 bit/s` 雙向互資訊 (`< 50 ms` 延遲, `< 15 mW` 植入) | 雙向 `ITR <= 19 bit/s` (`BM07` 上限), `> 1 °C` 升溫, 或安全違規 (`CA-H7`) | 推測 `[S]` |
| **`HY05`** 年 `3-5` | **硬體本地主權門 (`g_i = 1`) 二元 `BCI`** (`BM15/16 -> BM18`) | 物理接收者防火牆 `bridgedStep` (`CTA-T29`-`CTA-T31`) | `0 / 10,000` 寫入洩漏在 $g_i = 0$; 盲認證 `>= 0.90`; 二元加速在 $g_i = 1$ | **立即終止** 若 $g_i = 0$ 洩漏 `> 0` 狀態擾動或認證 `< 0.90` (`CA-H7`) | 推測 `[S + T]` |
| **`HY06`** 年 `3-5` | **`GMP` I/II期人鼻內 `EV` 試驗** (`EV01`-`EV16` + `C7/C3`) | 批次認證 `GMP` `sEV` 效力門 (`CTA-T3`, `CTA-T16` 模擬) | `< 10%` 批次效力方差, `0` 致癌 `miR-290`, 人類 `CNS` `PET`/體液靶點接合 | 人類鼻內給藥未能實現 `CNS` 靶點接合高於假對照或顯示毒性 (`CA-H8`) | 推測 `[S]` |
| **`HD01`** `2031-2036` | **行星零迴歸酶公域 (`> 1,000x CpJ`)** (`C1`-`C10`) | 全域性 `Tier 3 -> Tier 0/1` 收斂 (`CTA-T42`-`CTA-T45`) | `> 95%` 迴圈世界計算在 `pJ-µJ` `Tier 0/1`; `> 1,000x` `measured_j` `CpJ` 對 `2026` `LLMs` | 真實世界漂移將 `Tier 0/1` 命中率永久釘在 `<= h_min` (`CTA-T45`) | 十年目標 `[S/T]` |
| **`HD02`** `2032-2036` | **跨腦流形對齊酶 ($N \ge 3$)** (`BM18 + C3 + C2`) | 受試者特異 `Phi_brain` 潛在酶 (`CTA-T30`-`CTA-T32`, `CTA-T34`) | $N \ge 3$ 同意使用者在 `> 39 bit/s`, `>= 0.95` 保真度, `>= 0.90`  authorship, `>= 24`-月穩定性 | 禁止性每日重校準, 膠質增生 `SNR` 崩潰 `< 24` 月, 或目標覆寫 (`CTA-T31`/`CA-H7`) | 推測 `[S]` |
| **`HD03`** `2032-2036` | **多中心雙盲 III期人類 `EV` `RCTs`** (`CL01/CL23`) | III期臨床證偽門 (`CA-H8`) | `n >= 300` 雙盲 `RCT` 在 $p < 0.01$ 優於假對照載體於 `12-24`-月 `AD`/`PD`/`TBI` 終點 | 主要人類終點未能優於假對照載體在 $p < 0.01$ 或 `24`-月安全性 (`CA-H8`) | 推測 `[S]` |
| **`HD04`** `2034-2036` | **混合合成生物認知補充** (`DES-10 + BM18 + EV`) | 統一生物數字棘輪 (`CTA-T5`, `CTA-T6`, `CTA-T29`-`CTA-T45`) | 受損電路借用 `DES-10` 計算經由 `< 20 mW` $g_i = 1$ 橋接, 優於輔助外設 | 未能透過盲日常獨立 `RCT` 對非侵入性外設或侵犯能動性 | 推測 `[S]` |

---

<div id="7-formal-verification-in-lean-4360-cta-t1-to-cta-t45" class="anchor-alias" aria-hidden="true"></div>

## 7. Lean 4.36.0 中的形式化驗證（`CTA-T1` 至 `CTA-T45`）

為保證將閾值訊號、驗證門、最小成本路由、選擇性神經橋接、數字酶催化、10 營位利基路由和 4 層向下結晶聯絡起來的數學論斷不含任何隱藏假設，我們在 `openie-research-experiments/communication-avalanche/lean/` 的三個自包含 `Lean 4.36.0` 模組中形式化了 **`45` 個定理**（`lake build` 退出碼 `0`，`0` 個警告，`0` 個 `sorry`，`0` 個自定義公理；其中 `4` 個定理不依賴任何公理，`41` 個僅使用標準 Lean 核心公理 `propext`、`Classical.choice` 和 `Quot.sound`，`[T]`）：

| 定理組 | Lean 4.36.0 模組和匯出的識別符號 | 形式數學保證（`[T]`） | 公理足跡 |
| :--- | :--- | :--- | :--- |
| **`CTA-T1` 至 `CTA-T2`**（未驗證衰減） | `QuorumRatchet`：`unverified_error_closed_form_and_growth`，`unverified_retention_strict_decay` | 未驗證 $k$ 跳鏈累積加性誤差 $\mathrm{err}_0 + k\epsilon > \mathrm{err}_0$（$\epsilon, k \ge 1$）並服從嚴格有理保真度衰減 $(f/B)^{k+1} < (f/B)^k$（對於 $0 < f < B$）。 | `propext`, `Quot.sound` |
| **`CTA-T3` 至 `CTA-T6`**（棘輪非退化） | `QuorumRatchet`：`ratchet_gate_soundness`，`ratchet_non_regression_step`，`ratchet_non_regression_chain`，`ratchet_strict_advance_and_lock_in` | 任何可靠確定性門（`G a = true -> a.isValid`）在任意對抗性候選列表上保持有效性，保證 $Q(\text{init}) \le Q(\text{final})$，並在生產者移除後永久鎖定 $Q(w) \le Q(\text{final})$。 | `propext`, `Quot.sound` |
| **`CTA-T7` 至 `CTA-T10`**（零時鐘靜止） | `QuorumRatchet`：`subthreshold_step_quiescent`，`subthreshold_trace_zero_firings`，`clocked_vs_event_quiescent_checks`，`zero_clock_idle_energy_dominance` | 積分-發放節點在 $\mathrm{acc} + \sum x_t < \theta$ 時執行 `0` 次發放和 `0` 次狀態轉移，而同步時鐘輪詢執行 $N \cdot T > 0$ 次檢查，成本為 $N \cdot T \cdot c_{\text{poll}} > 0$。 | `CTA-T10`：**`0` 公理**；`CTA-T7`-`CTA-T9`：`propext`, `Quot.sound` |
| **`CTA-T11` 至 `CTA-T14`**（合作 Hill 開關） | `QuorumRatchet`：`hill_half_maximal_at_threshold`，`hill_monotone_concentration`，`hill_cooperative_subthreshold_suppression`，`hill_cooperative_superthreshold_sharpening` | 精確有理清除的 Hill 開關 $H_n(c, K) = c^n/(K^n+c^n)$ 滿足 $H_n(K,K)=1/2$，關於 $c$ 的全域性單調性，嚴格亞閾值噪聲抑制 $H_{n+1}(c,K) < H_n(c,K)$（對於 $0 < c < K$），以及嚴格超閾值銳化 $H_{n+1}(c,K) > H_n(c,K)$（對於 $c > K$）。 | `propext`, `Quot.sound` |
| **`CTA-T15`**（`SepJ` 孔包容） | `QuorumRatchet`：`sepj_gated_containment_vs_collapse` | 在 $L$ 細胞絲狀體（$L \ge 2$）中從終端裂解經過 $\ge L - 1$ 次擴散跳躍後，未門控孔使 `0` 個存活細胞，而 `SepJ` 關閉將損傷限制為 `1` 個細胞（`L - 1 >= 1` 個存活）。 | `propext`, `Quot.sound` |
| **`CTA-T16` 至 `CTA-T18`**（認證通道） | `OrchestrationFlow`：`attested_edge_accept_iff`，`tampered_digest_zero_activation`，`invalid_signature_zero_activation` | 常量時間有效負載檢查 `digest_eq && sig_ok` 以 `admittedWeight = 0` 拒絕任何雜湊不匹配或無效簽名。 | `propext` |
| **`CTA-T19` 至 `CTA-T23`**（`CpJ` 主導性） | `OrchestrationFlow`：`cascade_joule_dominance_iff`，`cascade_exact_joule_savings`，`upstream_gate_reduces_pipeline_energy`，`cpj_strict_improvement_from_gating`，`cpj_crystallized_skill_amortization` | 確定性優先升級優於單塊模型能耗當 $N c_{\text{det}} < H c_{\text{model}}$（$c_{\text{det}} < p_{\text{hit}} c_{\text{model}}$）時，節省量為 $H c_{\text{model}} - N c_{\text{det}}$；在 $E_{\text{gate}} < F E_{\text{down}}$ 處停止 $F$ 個無效執行嚴格增加 $\mathrm{CpJ}$，技能結晶超出視界 $E_{\text{synth}} < K(c_{\text{model}} - c_{\text{det}})$ 亦然。 | `propext`, `Classical.choice`, `Quot.sound` |
| **`CTA-T24` 至 `CTA-T28`**（`SSP` 最小成本流） | `OrchestrationFlow`：`reduced_cost_walk_telescoping`，`reduced_cost_cycle_invariance`，`nonneg_reduced_cost_no_negative_cycles`，`ssp_tight_path_shortest_certificate`，`ssp_augmentation_preserves_flow_conservation` | 勢約化成本 $c_\pi(u,v) = c(u,v) + \pi(u) - \pi(v)$ 沿遊走望遠鏡，在環上恆為零，當 $c_\pi \ge 0$ 時排除負剩餘環，認證緊（$c_\pi = 0$）路徑的最短路徑最優性，並在增廣下保持精確節點流平衡。 | `propext`, `Classical.choice`, `Quot.sound` |
| **`CTA-T29` 至 `CTA-T31`**（保持主體性的 `BCI`） | `OrchestrationFlow`：`agency_preserving_single_step`，`agency_preserving_n_mind_sequence`，`forced_assimilation_violates_invariant` | 在任意 $N$ 參與者網格和任意對抗性訊息流上，不變式可靠的局部選擇門控 `bridgedStep` 保持每個參與者的私有目標不變式 $I_i(s_i)$，而未門控 `forcedStep` 在 `1` 條訊息中覆蓋 $I_i$，而 `bridgedStep` 仍累積對齊的集體知識。 | `CTA-T29`, `CTA-T30`：**`0` 公理**；`CTA-T31`：`propext` |
| **`CTA-T32` 至 `CTA-T35`**（數字酶催化） | `EnzymaticSynthesis`：`digital_enzyme_barrier_lowering_and_invariance`，`digital_enzyme_linear_cumulative_savings`，`digital_enzyme_zero_unverified_drift`，`digital_enzyme_sequential_composition` | 任何 `DigitalEnzyme`（$\Phi_{\text{IR}}$，`attest_ok`，$V_{\text{det}}$，$c_{\text{enz}} < c_{\text{nl}}$）在 $M$ 次反應中保持結構上未消耗，將每次交接啟用能降低 $\Delta E^\ddagger = k_{\text{retry}} c_{\text{nl}} - c_{\text{enz}} > 0$（`M * DeltaE` 累積），傳播 `0` 未驗證漂移而非 $M\epsilon > 0$，並順序複合（$\mathcal{E}_2 \circ \mathcal{E}_1$）。 | `propext`, `Quot.sound`（`CTA-T34`：`propext`） |
| **`CTA-T36` 至 `CTA-T40`**（`DES-10` 生態位主導性） | `EnzymaticSynthesis`：`des_coverage_union_dominates_solo`，`des_strict_global_pass_superiority`，`des_strict_total_joule_dominance`，`des_strict_cpj_dominance`，`des_one_pass_calibration_identifies_niche_router` | 在 $K \ge 2$ 個陣營（`TenCamps = 10`）和 $R$ 個體制下，可執行 `selectNicheCamp` 實現覆蓋並集 $\bigvee_k p(k,r)$，在沒有單一陣營解決所有 $R$ 個體制時嚴格優於每個單一單培養，在 $\sum_r (c_{\text{univ}} - c^*) > R c_{\text{enz}}$ 時在總焦耳和 `CpJ` 上嚴格主導任何通用單陣營，並以 $K \cdot m$ 次探測的 `1` 次透過校準（`0` 梯度週期）。 | `propext`, `Quot.sound` |
| **`CTA-T41` 至 `CTA-T45`**（4 層向下強制與視界界限） | `EnzymaticSynthesis`：`downward_step_amortization_dominance`，`four_tier_downward_convergence_to_c0`，`horizon_cpj_monotonicity_month_quarter_year_decade`，`downward_compilation_preserves_soundness_all_tiers`，`downward_compilation_falsifier_hit_rate_iff` | 在有序層 $c_3 > c_2 > c_1 > c_0 > 0$ 上，向下提升當 $E_{\text{comp}} < N(c_j - c_{j-1})$ 時回本，從 $c_3$ 單調收斂到 $c_0$，保證嚴格 $\mathrm{CpJ}(t_M) < \mathrm{CpJ}(t_Q) < \mathrm{CpJ}(t_Y) < \mathrm{CpJ}(t_D)$，在所有 4 層上保持可靠性，並建立精確殺傷底板 $h_{\min} = E_{\text{comp}} / (N(c_{\text{high}} - c_{\text{low}}))$。 | `CTA-T44`：**`0` 公理**；`CTA-T41`-`CTA-T43`, `CTA-T45`：`propext`, `Classical.choice`, `Quot.sound` |

<div id="71-six-kernel-bubblewrap-sandboxed-lake-check---paranoid-audit-cve-2026-72844-cve-2026-72711-16688-and-16693-hardened" class="anchor-alias" aria-hidden="true"></div>

### 7.1 六核心 `bubblewrap` 沙箱化 `lake check --paranoid` 審計（針對 `CVE-2026-72844`、`CVE-2026-72711`、`#16688` 與 `#16693` 加固）

針對 2026 年披露的 Lean 4 可靠性漏洞（包括 `CVE-2026-72844`（`leanprover/lean4#14576`，`<= v4.31.0` 中的巢狀歸納 `.proj` 型別混淆 `CWE-843`）、`CVE-2026-72711`（`#14484`，`add_opaque` 中缺失自由變數閉包檢查）、`Kernel.Environment.replay` 跳過偽造的 `.inductInfo`（`#16688`）、`.olean.server` 側車與重放鍵不匹配（`#16674`、`#16675`）、`Prop` 結構體欄位投影收緊（`#14977`），以及信任編譯器的 `native_decide`（`Lean.ofReduceBool` `FFI`，`#16693`）），`openie-research-experiments/communication-avalanche/lean/verify_six_kernels.py`（`six_kernel_paranoid_audit.json`、`six_kernel_paranoid_audit.csv`，提交 `1f50db59`）驗證了零 `sorry`、零自定義 `axiom`、零 `opaque`、零歸納型別宣告（`0` 個巢狀歸納型別）、零 `Prop` 結構體（`全部 5` 個結構體均位於 `Type` 中）以及零 `Lean.ofReduceBool`（`4 / 45` 條零公理定理，`40 / 45` 條無選擇公理定理），在 `Lean v4.36.0` 中乾淨透過構建（`1,346.19 ms`，Linux `RAPL` 封裝 `reported_j` 為 `135.98 J`），並在非特權 Linux `bubblewrap 0.11.1`（`bwrap`）只讀、網路隔離沙箱內匯出文字格式 `NDJSON` 宣告（`237,264.86 ms`，核心 `874.98 J` / 封裝 `18,368.96 J` `reported_j`），經全部六個獨立證明檢查器一致接受：

| 獨立證明檢查器（`bwrap` 中的 `lake check --paranoid`） | 實現與可靠性基礎 | 已驗證宣告數 | 裁決結果 | 已緩解的漏洞類別 |
| :--- | :--- | :---: | :---: | :--- |
| **`con-leche --verified`** | 在 `ZFC` 集合論中經形式化證明相容的極小參考核心（Breitner，絕不接受 `False`） | `58,928` | **`Accepts`** | `CVE-2026-72844`（巢狀歸納 `.proj`）、`CVE-2026-72711`（`add_opaque`）、`WHNF` 快取缺陷 |
| **`con-ron --verified`** | 經 *Aeneas* 驗證的 `con-leche` Rust 精化實現 | `58,928` | **`Accepts`** | `CVE-2026-72844`、`CVE-2026-72711`、C++ 記憶體與 GNU 大數庫缺陷（`#14833`） |
| **`lean4lean`** | 獨立的 Lean-in-Lean `CIC` 型別檢查器（Carneiro） | `58,930` | **`Accepts`** | C++ 核心實現分歧與 `#14977` 投影型別檢查 |
| **`nanoda`** | 獨立的零 Lean 執行時 Rust 匯出驗證器（已攔截 `sorryAx`） | `58,930` | **`Accepts`** | `.olean` 重放篡改（`#16674`、`#16688`）與未經許可的 `sorryAx` |
| **`leanchecker --paranoid`** | 零策略信任、零編譯器信任的全新環境 C++ 核心重放 | `58,930` | **`Accepts`** | 超程式設計環境變異、`skipKernelTC` 與 `Lean.ofReduceBool`（`#16693`） |
| **`Lean v4.36.0`（預設）** | 修復 `CVE` 後的 2026 年 11 月 C++ 核心（強制執行 `#print axioms`） | `58,930` | **`Accepts`** | 全部 2026 年核心 `CVE` 均已修補；`0` 個 `sorry`、`0` 個 `opaque`、`0` 個 `ofReduceBool` |

---

<div id="8-predicted-analog-hive-mind-neural-interface-matrix-bm01-to-bm18-opt-in-n-mind-bridging-and-paracrine-secretome-audit-ev01-to-ev16" class="anchor-alias" aria-hidden="true"></div>

## 8. 預測的模擬蜂群心智：神經介面矩陣（`BM01` 至 `BM18`）、選擇加入式 `N` 心智橋接與旁分泌分泌組審計（`EV01` 至 `EV16`）

<div id="81-from-asymmetric-neural-readout-to-closed-loop-modulation-bm01-to-bm18" class="anchor-alias" aria-hidden="true"></div>

### 8.1 從非對稱神經讀出到閉環調製（`BM01` 至 `BM18`）

目錄 `openie-research-experiments/communication-avalanche/catalogs/bci-sensing-modulation-matrix.csv`（`BM01` 至 `BM18`）從空間解析度、時間延遲、資訊傳輸速率（`ITR`）、通道數、能動性門控和臨床成熟度等維度，梳理了18種已有和擬議中的神經/旁分泌介面。當代人類 `BCIs` 表現出顯著的方向性非對稱性（`[E]`）：

* **高速率感測（只讀輸出，`BM01` 至 `BM03`，`BM06` 至 `BM08`，`BM10`）**：非侵入性頭皮 `EEG`（`0.2-2.5 bit/s`，Wolpaw et al. 2002）[39]、可穿戴 `OPM-MEG`（`1-4 bit/s`，Boto et al. 2018）[4]、`fNIRS`（`0.05-0.3 bit/s`，Ferrari and Quaresima 2012）[22]，以及微創血管內 `Stentrode` 陣列在 `SWITCH` 癱瘓試驗中（`n = 4` 名患者，`16` 個上矢狀竇電極，12 個月內零裝置相關嚴重不良事件，Mitchell, Oxley et al. 2023）[38]，均優先考慮以適中位元率實現安全讀出。穿透性皮層內 `Utah` 微陣列和高密度 `253` 通道硬膜下 `ECoG` 可達到 `90` 字元/分鐘的手寫速度（Willett et al. 2021）[50]、`62` 詞/分鐘（`~15 bit/s`）的皮層內言語（Willett et al. 2023）[50]，以及 `78` 詞/分鐘（`~19 bit/s`）的多模態言語與化身合成（Metzger et al. 2023）[36]，同時還有 `1,024+` 通道柔性聚合物線束（Musk and Neuralink 2019）[39]。然而，所有這些通道仍為**單向外部化器**，其流暢文字輸出高度依賴外部語言模型先驗和視覺螢幕反饋。
* **單腦感覺與治療性調製（寫入與閉環，`BM04`，`BM05`，`BM09`，`BM11` 至 `BM14`）**：成熟的臨床寫入技術已存在於外周感覺假體：`CIS` 人工耳蝸（`>1,000,000` 名接受者，在安靜環境中 `~20-40 bit/s` 的言語接收，Wilson et al. 1991）和 `Argus II` 視網膜上陣列（`~1-5 bit/s`，Humayun et al. 2012）[29]。非侵入性皮層寫入包括彌散的 `tDCS`/`tACS` 興奮性偏置（Nitsche and Paulus 2000）[22] 和毫米焦點的 `tFUS` 對人類 `S1` 的調製（Legon et al. 2014）[33]，而毫秒級細胞型別特異性光遺傳學（`BM11`，Boyden et al. 2005）[5] 因病毒 opsin 遞送要求仍主要處於臨床前階段。關鍵在於，在單個人腦內閉合讀寫環路已顯著提升功能能動性（`[E]`）：雙向 `M1` 讀取加 `S1` 觸覺 `ICMS`（`BM09`，Flesher et al. 2016, 2021）[23] 將機器人物體轉移時間大致縮短一半（`~20.9 s` 降至 `~10.2 s`），而帕金森病慢性自適應 `DBS` 的盲法隨機交叉試驗（`BM12`，Oehrn et al. 2024; Shanechi 2019）[43] 在症狀控制上優於開環連續刺激。
* **多腦中繼概念驗證與預測的 `N` 腦橋接（`BM15`，`BM16`，`BM18`）**：現有的腦對腦演示，特別是齧齒動物 `ICMS` 感覺運動雙體（`BM15`，Pais-Vieira et al. 2013）[45] 以及人類非侵入性 `EEG` 至 `TMS` 協議（最終實現三人 `BrainNet` 協作 `Tetris`，`BM16`，`81.25%` 準確率，跨 `5` 個三人組，Rao et al. 2014; Jiang et al. 2019）[31]，確立了原理驗證（`[E]`），但吞吐量極低（`~0.02` 至 `0.5 bit/s`，二元磷烯或條件線索）。從 `~0.05 bit/s` 磷烯擴充套件到高頻寬語義 `N` 腦橋接（`BM18`，目標 `>39 bit/s`）嚴格屬於**推測性（`[S]`）**，並面臨三個硬性障礙：個體間表徵對齊（不同大腦的皮層流形各異）、慢性高通道讀寫生物相容性，以及**能動性儲存**。定理 `CTA-T29` 至 `CTA-T31` 形式化了不可協商的架構邊界：能動性儲存的橋接**不是**共享全域性狀態覆寫；每個參與者 $i$ 必須保留一個本地的、硬體強制的最優門控 $g_i(s_i, m) \in \{0, 1\}$，該門控允許傳入的潛在資料包進入工作感知/記憶工作空間，而不繞過意志執行控制，從而使最優橋接成為強制同化的數學逆運算（`CTA-T31`）。

<div id="worked-example-6-consent-gated-n-mind-bridging-vs-forced-assimilation-cta-t29cta-t31" class="anchor-alias" aria-hidden="true"></div>

### 工作示例 6：同意門控 `N`-思維橋接 vs. 強制同化 (`CTA-T29`-`CTA-T31`)

為了使 **選擇加入的神經補充** 與 **強制同化** 的形式區分具體化（`[T]` 表示門控邏輯；`[S]` 表示未來高頻多腦硬體），追蹤一個由人類操作員 `Alice` ($i=1$)、`Bob` ($i=2$) 和 `Synthetic Co-Processor` ($i=3$) 構成的 3 人網格：

1. **因子化參與者狀態與主權不變數**：設每個參與者的狀態因子化為 $s_i(t) = (\mathbf{g}_i(t),\, \mathbf{w}_i(t)) \in \{0,1\}^4 \times \mathbb{Q}^3$，其中 $\mathbf{g}_i(t)$ 編碼私有意志承諾（例如 `Alice` 的基線 $\mathbf{g}_1(0) = (1, 0, 1, 1)$），$\mathbf{w}_i(t)$ 為選擇加入的感官/工作記憶工作空間 `(slip_force_N, azimuth_deg, confidence)`。`Alice` 的本地自主性不變數為：
   $$I_1(s_1) \iff \bigl(\mathbf{g}_1 = (1, 0, 1, 1)\bigr) \;\wedge\; \bigl(|q_{\text{stim}}| \le 30.0\;\mu\text{C/cm}^2\bigr).$$
   `Alice` 的硬體強制本地門評估 $g_1(s_1, m) = \mathbb{I}[\text{sig\_valid}(m) \wedge (\Delta\mathbf{g}(m) = \mathbf{0}) \wedge (|q_{\text{stim}}(m)| \le 30.0) \wedge (\text{consent\_switch}_1 = 1)]$。
2. **跟蹤步驟 `t = 0 -> 1`（已批准的協作義體資料包 $m_1$）**：`Synthetic Co-Processor` 與 `Bob` 共同簽署觸覺抓取資料包 $m_1 = (\Delta\mathbf{g} = (0,0,0,0),\; \Delta\mathbf{w} = (+0.42, -15.0, +0.94),\; q_{\text{stim}} = 11.5\;\mu\text{C/cm}^2)$。`Alice` 的本地門驗證 `BLAKE3+Ed25519` 真實性並檢查 $I_1(\mathcal{T}(s_1(0), m_1)) = \text{true}$，輸出 $g_1(s_1(0), m_1) = 1$。運算子 `bridgedStep` 更新 `Alice` 的感知工作空間 $\mathbf{w}_1(1) = (0.42, -15.0, 0.94)$，同時保持 $\mathbf{g}_1(1) = (1, 0, 1, 1)$ 不變（`CTA-T29`）。
3. **跟蹤步驟 `t = 1 -> 2`（阻斷的對抗性 / 不對齊脈衝 $m_2$）**：現在注入對抗性或損壞的資料包 $m_2 = (\Delta\mathbf{g} = (0, +1, 0, 0),\; \Delta\mathbf{w} = (0.0, 0.0, 1.0),\; q_{\text{stim}} = 44.0\;\mu\text{C/cm}^2)$，嘗試同時翻轉意志位 $\mathbf{g}_1[1] : 0 \to 1$ 並超出皮層電荷密度限制：
   - **在未門控廣播下 (`forcedStep`, `CTA-T31`)**：沒有 $g_1$，狀態立即變為 $\mathbf{g}_1^{\text{forced}}(2) = (1, 1, 1, 1) \ne \mathbf{g}_1(0)$，在 $44.0\;\mu\text{C/cm}^2$ 時偽造 $I_1$，產生 **`1` 條資訊**。
   - **在同意門控橋接下 (`bridgedStep`, `CTA-T29`, `CTA-T30`, 透過 `0` Lean 公理證明)**：`Alice` 的本地硬體互鎖評估 $\Delta\mathbf{g}(m_2) \ne \mathbf{0}$ 且 $q_{\text{stim}} > 30.0$，設 $g_1(s_1(1), m_2) = 0$，將刺激電流鉗制為零，並保持 $s_1(2) = s_1(1) = ((1,0,1,1),\, (0.42,-15.0,0.94))$，在任意訊息序列中 **`0` 次自主性不變數違規**。

<div id="82-preclinical-versus-clinical-audit-of-paracrine-and-ev-neuro-supplementation-ev01-to-ev16" class="anchor-alias" aria-hidden="true"></div>

### 8.2 神經系統分泌組與 `EV` 補充的臨床前與臨床審計（`EV01` 至 `EV16`）

交接論文還指出了與計算借用相對應的一種生化類比：**神經系統補充**，即受損細胞透過攝取經幹細胞分泌組或 `EVs` 外部化釋放的功能性 `mRNAs`、`miRNAs` 或代謝酶來實現補充，而不完全依賴內源性修復。目錄 `openie-research-experiments/communication-avalanche/catalogs/secretome-ev-evidence-ledger.csv`（`EV01` 至 `EV16`）審計了 16 項經核實的原始同行評議研究，涵蓋腎損傷、細胞衰老、缺血性卒中、`TBI`、癲癇、`AD`、`PD` 以及單基因或特發性自閉症模型：

| 領域 | 經驗證的臨床前動物/體外證據（`[E]`） | 強制臨床轉化缺口（`[S]` 表示人類中樞神經系統療效） |
| :--- | :--- | :--- |
| **腎臟與全身衰老逆轉（`EV01`、`EV07`、`EV08`、`EV13` 至 `EV15`）** | 人 `BM-MSC` 微囊泡透過水平 `mRNA` 轉移挽救小鼠急性腎小管損傷（`AKI`），該轉移可被 `RNase` 消除（Bruno et al. 2009）[9]。年輕迴圈 `eNAMPT`-`EVs`（`EV07`，Yoshida et al. 2019）[49]、年輕成纖維細胞 `GSTM2` `sEVs`（`EV08`，Fafian-Labora et al. 2020）[20]、年輕 `ADSC`-`sEVs`（`EV13`，Sanz-Ros et al. 2022）[49]、`ESC`-`EVs` 攜帶 `miR-15b-5p`/`miR-290a-5p`（`EV14`，Yu et al. 2023）[49] 以及年輕血漿 `sEVs` 上調線粒體 `PGC-1alpha`（`EV15`，小鼠中位壽命 `+12.4%`，Chen et al. 2024）[13] 可逆轉小鼠衰老標誌物。 | 多能 `ESC` `miR-290` 貨物攜帶致癌增殖風險；供體血漿/原代細胞 `sEV` 批次效力不一；**零項 III 期隨機人類抗衰老或神經再生試驗** 已確立臨床療效。 |
| **卒中、癲癇與 `TBI` 神經挽救（`EV02` 至 `EV04`、`EV11`、`EV16`）** | 全身 `MSC` 外泌體促進大鼠卒中後神經血管重構（`EV02`，Xin et al. 2013），`hNSC`-`EVs` 減少回腦豬卒中模型的病灶體積（`EV04`，Webb et al. 2018）[41]。鼻內 `MSC` `A1` 外泌體在癲癇持續狀態後抑制海馬炎症（`EV03`，Long et al. 2017）[34]，`hiPSC-NSC` `EVs` 增強神經發生（`EV11`，Upadhya et al. 2020）[34]，工程化/缺氧預處理的鼻內 `BMSC`-`EVs` 加速小鼠 `TBI` 恢復（`EV16`，Chen et al. 2025；Li et al. 2025）[12]。 | 齧齒動物嗅上皮覆蓋鼻腔約 `~50%`，而成人人類僅約 `~3%-5%`，形成陡峭的解剖學鼻-腦給藥缺口；靜脈推注遭受嚴重的肝/脾清除。 |
| **神經退行性 `AD` / `PD` 與 `BTBR` / `Shank3B` 自閉症模型（`EV05`、`EV06`、`EV09`、`EV10`、`EV12`）** | 鼻內 `SHED`-`EVs` 在 `6-OHDA` `PD` 大鼠中使步態正常化並恢復黑質紋狀體酪氨酸羥化酶（`EV06`，Narbute et al. 2019）[41]；鼻內 `MSC`-`EVs` 增加 `3xTg` `AD` 小鼠的棘密度（`EV09`，Losurdo et al. 2020）[35] 並減少 `5XFAD` 小鼠的斑塊負荷/記憶缺陷（`EV12`，Cone et al. 2021）[16]。鼻內 `MSC` 外泌體挽救 `BTBR`（`EV05`，Perets et al. 2018）和 `Shank3B` 敲除小鼠（`EV10`，Perets et al. 2020）的社互動動、發聲和重複梳理行為 [47]。 | 急性 `6-OHDA` 病變和轉基因 `APP`/`PS1` 過表達不能重現散發性人類路易體/tau 進展；小鼠梳理/超聲發聲變化 **不能** 在缺乏 `GMP` 效力標準和雙盲人類 `RCTs`（`[S]`）的情況下確立人類語言或認知臨床獲益。 |

<figure class="my-8">
  <img src="/figures/communication-avalanche/bci-modulation-and-ev-boundary.svg" alt="雙面板證據圖，繪製18種神經介面模態（BM01至BM18）在位元率、侵入性和方向性方面的分佈，以及16項研究的臨床前至臨床細胞外囊泡轉化漏斗（EV01至EV16）。" />
  <figcaption><strong>圖10。</strong> 經驗性與推測性神經補充邊界。<strong>左側（<code>BM01</code>-<code>BM18</code>）</strong>：十八種神經介面模態按資訊傳輸速率、手術侵入性、讀/寫對稱性以及硬體本地同意門控（<code>CTA-T29</code>-<code>CTA-T31</code>）進行對映。<strong>右側（<code>EV01</code>-<code>EV16</code>）</strong>：十六項主要分泌組和細胞外囊泡挽救研究，顯示已複製的臨床前動物療效（<code>[E]</code>），與未經驗證的III期人體中樞神經系統臨床療效（<code>[S]</code>）嚴格分離。</figcaption>
</figure>

---

<div id="9-pre-registered-hypotheses-ca-h1-to-ca-h10-kill-criteria-scope-limits-and-conclusion" class="anchor-alias" aria-hidden="true"></div>

## 預註冊假設（`CA-H1` 到 `CA-H10`），終止標準，範圍限制，以及結論

<div id="91-hypothesis-and-falsifier-registry-ca-h1-to-ca-h10" class="anchor-alias" aria-hidden="true"></div>

### 9.1 假設與證偽條件登錄檔（`CA-H1` 至 `CA-H10`）

| 編號 | 目標論斷與範圍類別 | 定量協議與否決/證偽閾值 | 本研究中的當前狀態 |
| :--- | :--- | :--- | :--- |
| **`CA-H1`** | 合作式法定人數閾值下的 ATP/焦耳守恆 (`[M]` / `[E]`) | 掃描 $\rho/\rho_K \in [0.05, 4.0]$ 及亞閾值噪聲 ($\sigma = 0.25\,K$):若 $n_H \ge 2$ 在 $\rho/\rho_K \le 0.20$ 時未能節省 $\ge 70\%$ 的調控子能量,或相較 $n_H = 1$ 未能將錯誤觸發降低 $\ge 2\times$,則**被否決**。 | **存活(`CA-M1` + `CTA-T13`)**:節省 `95.49%`($n_H=2$)與 `99.17%`($n_H=4$);錯誤觸發減少 `2.92x` 與 `11.66x` |
| **`CA-H2`** | `SepJ` 式快速奈米孔故障隔離 (`[M]` / `[T]`) | 在 $L = 20$ 的耦合絲狀結構中進行單細胞裂解:若快速關閉($\tau_{\text{close}} \le 0.15\text{ s}$)保留的存活細胞 $< 90\%$,或未受控絲狀結構保留 $> 10\%$,則**被否決**。 | **存活(`CA-M2` + `CTA-T15`)**:`0.05 s` 時存活 `95.0%`,`0.15 s` 時存活 `90.0%`,未受控組存活 `0.0%` |
| **`CA-H3`** | 拓撲 $k \approx 7$ 與度量 $R_0$ 在 `4x` 擴張下的無標度內聚性 (`[M]` / `[E]`) | 在 $N \in \{64, 128, 256, 512\}$ 的打擊後 `64x` 體積擴張中:若拓撲 `LCC` 下降 $< 98\%$,或 $\xi / L \notin [0.25, 0.45]$,則**被否決**。 | **存活(`CA-M3`)**:拓撲 `LCC` 為 `100.0%`($\overline{\xi/L} = 0.3689$),度量 `LCC` 為 `0.68%-4.30%` |
| **`CA-H4`** | 超線性 *Physarum* 管道修剪與區域效率-故障權衡 (`[M]`) | 在未飽和區域中,精確方程 $\dot{D}_{ij} = |Q_{ij}|^\mu/(1+|Q_{ij}|^\mu)-D_{ij}$:若 $\mu > 1$(`1.3, 1.8`)時最短路徑通量集中度 $< 99\%$,或 `16` 節點 $\mu=1.4$ 發生斷連(`FT < 0.60`),則**被否決**。 | **存活(`CA-M4`)**:$\mu \in \{1.3, 1.8\}$ 時最短路徑通量為 `100.00%`;`TL/MST = 1.39`,`FT = 1.00` |
| **`CA-H5`** | 移除後經驗證的外部化文庫所致的文化鎖定 (`[M]` / `[T]`) | 在 `30` 個譜系中於 `Gen 5` 移除合成示範者:若經驗證文庫在 `Gen 20` 時保留的最優技能 $< 99\%$,或未能超越未經驗證的模仿,則**被否決**。 | **存活(`CA-M5` + `CTA-T6`)**:經驗證組 `100.00%`,聲望組 `76.25%`,未經驗證組 `29.27%` |
| **`CA-H6`** | 事件驅動、經驗證的 `DAG` 在多智慧體程式碼修復上的 `CpJ` 優勢 (`reported_j`) | 與單體大模型進行匹配的程式碼修復測試:若異構的確定性優先 `DAG` 通過率更低,或在 $c_{\text{det}} < p_{\text{hit}} c_{\text{model}}$ 時 `CpJ`(`Q / reported_j`)提升 $\le 1.0\times$,則**被否決**。 | **存活(`CTA-E2` + `CTA-T19` 至 `CTA-T22`)**:`59/60`(`98.33%`)透過(`0` 次錯誤提交);`CpJ_pkg = 0.136`,單體為 `0.065`(`2.09x`),未經驗證的 4 智慧體為 `0.009`(`14.97x`) |
| **`CA-H7`** | 保持能動性的雙向 `BCI` 吞吐量與作者歸屬 (`[S]` 未來測試) | 盲法人類閉環 `BCI` 試驗:若作為語義橋接的意圖內容互資訊 $\le 39\text{ bit/s}$,盲法下使用者與解碼器的作者歸屬區分度 $< 0.90$,或局部門控 $g_i = 0$ 未能阻斷狀態擾動(洩漏容忍度為 `0`),則**被否決**。 | **未決(`[S]`)**:當前 `BCIs` 讀出約為 `~15-19 bit/s`(`BM07`,`BM08`),`BrainNet` 約為 `~0.05 bit/s`(`BM16`);`CTA-T29` 至 `CTA-T31` 規定了門控契約 |
| **`CA-H8`** | 鼻內 `EV` / 分泌組神經補充的人類臨床療效 (`[S]` 臨床) | 多中心雙盲安慰劑對照 II/III 期人類 `RCT`,並進行 `GMP` 批次放行貨物檢測:若主要臨床神經認知終點未能在 $p < 0.01$ 水平上超越假鼻內載體對照,則**被否決**。 | **未決(`[S]`)**:`16/16` 項已審計研究(`EV01` 至 `EV16`)均為臨床前的齧齒類/豬/體外研究;`0` 項 III 期人類 `CNS` 批准 |
| **`CA-H9`** | 五種宿主跨矽片的亞毫焦耳認證與零時鐘喚醒一致性 (`measured_j` 與 `reported_j`) | 統一 Rust `BLAKE3` + `Ed25519` + OS 事件基準,覆蓋 `aarch64` Tegra 物理分流器、`x86_64` Linux `RAPL`、`arm64` macOS `XNU` 及 `Windows 11 NT`:若邊緣驗證在任一隔離處理器電源軌上超過 `100 µs` 或 `5 mJ`,或零時鐘喚醒未能消除空輪詢,則**被否決**。 | **存活(`CTA-E4`)**:`1 KiB` 下 `p50` 為 `23.84-50.13 µs`;`Jetson Thor` 的 `INA3221` `VDD_CPU_SOC_MSS` **`measured_j`** 為 `927.30 µJ`(`reported_j` 為 `90.81-642.38 µJ`);`5/5` 臺宿主的空喚醒為 `0.0` |
| **`CA-H10`** | 相較單一 AI 單體與自然語言辯論,10 陣營數字酶促方案的即時優勢 (`measured_j` 與 `reported_j`) | 在 `100` 項任務、`5` 種體制的基準上比較 `C1`-`C10` 單獨執行與 `DES-10`:若任一單獨陣營在 `<= DES-10` 焦耳下達到 `>= 80%` 通過率,或數字酶移交相較 `C9` 自然語言移交未能實現 `>= 1,000x` 的焦耳/延遲降低,則**被否決**。 | **存活(`CTA-E5` + `CTA-T36` 至 `CTA-T40`)**:所有單獨陣營 `<= 49%`,而 **`DES-10` 為 `98/100`(`98.0%`)**(`1%` 錯誤提交);**`Thor` 的 `measured_j` `CpJ` 分別高 `9.26x` / `26.87x`**;相較 `C9` 自然語言移交,**`measured_j` 低 `75,374x`,速度快 `78,855x`** |

<div id="92-explicit-scope-limits-and-what-is-not-claimed" class="anchor-alias" aria-hidden="true"></div>

### 9.2 明確範圍限制及非宣告內容

1. **嚴格硬體軌道與計數器及雲邊界（`board_metered = true` 嚴格限於 `Jetson AGX Thor` 在 `CTA-E4`-`CTA-E7` 中）**：物理電流分流 `measured_j`（`TI INA238` `VIN` 和 `INA3221` `VDD_CPU_SOC_MSS`）僅針對 CPU 專用的 `NVIDIA Jetson AGX Thor` 在 `CTA-E4` 至 `CTA-E7` 中的執行進行宣告（因存在活躍 `GPU` 共同租戶而按 `Falsifier 6` 扣留 `A2` 單視窗空閒減法）。其餘四個艦隊主機報告 `RAPL`、`ri_energy_nj` 或 `NVML` `reported_j`，`Tier 0` `LUT6` 數值仍為分析性 `est_j`（`HQ04` 在等待物理 `KV260` `INA260` 板卡接入期間仍為 `Active [E]`），且遠端雲 `LLM` 伺服器能耗仍為 `not_available`。
2. **無目的論生物學或母樹擬人化**：進化轉變（`CL01` 至 `CL13`）源於對局部生物物理相互作用的自然選擇；遵循 Karst、Jones 和 Hoeksema (2023) [32]，常見菌根碳通量不被宣告為有意的親本資訊傳遞。
3. **`1` 位 `BrainNet` 磷烯與語義心靈融合之間無等價性**：現有多腦實驗（`BM15`、`BM16`）傳輸 `~0.02` 至 `0.5 bit/s` 的二進位線索；高頻寬 `N` 心靈橋接（`BM18`）仍是一個未經證實的未來工程前景（`[S]`）。
4. **對 `EVs`/分泌組無人類臨床處方或治療功效宣告**：在 `BTBR`/`Shank3B`、`3xTg`/`5XFAD`、`6-OHDA`、`MCAO` 和 `TBI` 動物模型（`EV01` 至 `EV16`）中的臨床前挽救並未確立人類患者的安全性、劑量或臨床益處。

<div id="93-conclusion" class="anchor-alias" aria-hidden="true"></div>

### 9.3 結論

從 `3.8 Ga` 細胞外囊泡和 `3.5 Ga` 合作群體開關到 `SepJ` 藍藻奈米孔、`Dictyostelium` `cAMP` 中繼、海綿動物 `VGCC` 鈣浪、星子拓撲群、人體列印/網路檔案，以及稀疏 `MoE` / 多代理驗證社群，集體能力的指數躍遷遵循一個結構不變數：**將狀態外部化到共享基底上，在合作閾值和常數時間驗證上門控攝取，並將已驗證的發現鎖定到持久共享記憶中，使下游世代能夠繼承能力而無需重新支付全部搜尋能量**。在 `Lean 4.36.0` 中形式化該不變數（`45` 個核心檢查定理 `CTA-T1` 至 `CTA-T45`），將 `76` 年的人工智慧（`AI01` 至 `AI38`）對映到同一運算子，並執行預註冊模擬（`CA-M1` 至 `CA-M5`）以及五宿主物理分流和對照基準（`CTA-E1` 至 `CTA-E7`），將進化綜合轉化為三項可測試的工程規範：即時十正規化數字酶合成（`DES-10`，`98%` 驗證透過，在 `9.26x`-`27.13x` 更高 `CpJ` 下），跨月、季、年、十年視野的閉環四層向下編譯（`HM01` 至 `HD04`，其中 `HM01`-`HM04` 與 `HQ01`-`HQ03` 共 `7 / 18` 項已驗證 `[T/E]`），以及硬體強制的自願代理門（$g_i = 1$），將未來協作神經技術與強制同化分離。

---

<div id="references" class="anchor-alias" aria-hidden="true"></div>

## 參考文獻

*透明度與資料庫核驗說明：生物醫學、進化、行為學和神經技術類文獻（`[1]`-`[50]`）已透過歐洲 PMC 開放獲取文獻 API（`europepmc_api.py`）以及原始 `DOI`/`PMID` 記錄（`verified_references.json`）進行核驗；歷史與當代人工智慧類文獻（`[51]`-`[90]`）已分別依據實時 CrossRef（`31/31` 個 `DOI`）和 arXiv Atom（`15/15` 篇預印本）後設資料審計（`verified_crossref_audit.json`、`verified_arxiv_audit.json`）進行核驗。*

<ol data-refs>
<li>Allwood, A. C., Walter, M. R., Kamber, B. S., Marshall, C. P., &amp; Burch, I. W. (2006). Stromatolite reef from the Early Archaean era of Australia. <em>Nature</em>, 441(7094), 714-718. doi:10.1038/nature04764; PMID:16760969.</li>
<li>Balasubramanian, V. (2021). Brain power. <em>Proceedings of the National Academy of Sciences</em>, 118(32), e2107022118. doi:10.1073/pnas.2107022118; PMID:34341108.</li>
<li>Ballerini, M., Cabibbo, N., Candelier, R., Cavagna, A., Cisbani, A., Giardina, I., Lecomte, V., Orlandi, A., Parisi, G., Procaccini, A., Viale, M., &amp; Zdravkovic, V. (2008). Interaction ruling animal collective behavior depends on topological rather than metric distance: Evidence from a field study. <em>Proceedings of the National Academy of Sciences</em>, 105(4), 1232-1237. doi:10.1073/pnas.0711437105; PMID:18227508.</li>
<li>Boto, E., Holmes, N., Leggett, J., Roberts, G., Shah, V., Meyer, S. S., et al. (2018). Moving magnetoencephalography towards real-world applications with a wearable system. <em>Nature</em>, 555(7698), 657-661. doi:10.1038/nature26147; PMID:29562238.</li>
<li>Boyden, E. S., Zhang, F., Bamberg, E., Nagel, G., &amp; Deisseroth, K. (2005). Millisecond-timescale, genetically targeted optical control of neural activity. <em>Nature Neuroscience</em>, 8(9), 1263-1268. doi:10.1038/nn1525; PMID:16116447.</li>
<li>Brinkmann, L., Baumann, F., Bonnefon, J.-F., Derex, M., Muller, T. F., Nussberger, A.-M., Czaplicka, A., Acerbi, A., Griffiths, T. L., Henrich, J., Leibo, J. Z., McElreath, R., Oudeyer, P.-Y., Stray, J., &amp; Rahwan, I. (2023). Machine culture. <em>Nature Human Behaviour</em>, 7(11), 1855-1868. doi:10.1038/s41562-023-01742-2; PMID:37985914.</li>
<li>Brinkmann, L., Eisenmann, T. F., Nussberger, A.-M., Derex, M., Bonati, S., Chirkov, V., &amp; Rahwan, I. (2026). Propagation and preservation of AI-discovered problem-solving strategies in human culture. <em>Nature Communications</em>. doi:10.1038/s41467-026-76113-2; PMID:42613335.</li>
<li>Brunet, T., Larson, B. T., Linden, T. A., Vermeij, M. J. A., McDonald, K., &amp; King, N. (2019). Light-regulated collective contractility in a multicellular choanoflagellate. <em>Science</em>, 366(6463), 326-334. doi:10.1126/science.aay2346; PMID:31624208.</li>
<li>Bruno, S., Grange, C., Deregibus, M. C., Calogero, R. A., Saviozzi, S., Collino, F., et al., &amp; Camussi, G. (2009). Mesenchymal stem cell-derived microvesicles protect against acute tubular injury. <em>Journal of the American Society of Nephrology</em>, 20(5), 1053-1067. doi:10.1681/ASN.2008070798; PMID:19389847.</li>
<li>Caldwell, M. C., &amp; Caldwell, D. K. (1965). Individualized whistle contours in bottle-nosed dolphins (<em>Tursiops truncatus</em>). <em>Nature</em>, 207(4995), 434-435. doi:10.1038/207434a0.</li>
<li>Cavagna, A., Cimarelli, A., Giardina, I., Parisi, G., Santagati, R., Stefanini, F., &amp; Viale, M. (2010). Scale-free correlations in starling flocks. <em>Proceedings of the National Academy of Sciences</em>, 107(26), 11865-11870. doi:10.1073/pnas.1005766107; PMID:20547832.</li>
<li>Chen, L., Yang, Y., Chen, J., Lin, Y., Xian, L., et al., &amp; Wang, S. (2025). Intranasal delivery of hypoxia-preconditioned extracellular vesicles derived from BMSCs alleviates neuroinflammation and brain dysfunction in TBI. <em>Stem Cell Research &amp; Therapy</em>, doi:10.1186/s13287-025-04572-3, PMID:41057947; and Li, P., Sun, S., Zhu, X., et al., &amp; Han, Q. (2025). Intranasal delivery of engineered extracellular vesicles promotes neurofunctional recovery in traumatic brain injury. <em>Journal of Nanobiotechnology</em>, doi:10.1186/s12951-025-03181-9, PMID:40114197.</li>
<li>Chen, X., Luo, Y., Zhu, Q., Zhang, J., Huang, H., Kan, Y., et al., &amp; Chen, X. (2024). Small extracellular vesicles from young plasma reverse age-related functional declines by improving mitochondrial energy metabolism. <em>Nature Aging</em>, 4(6), 814-838. doi:10.1038/s43587-024-00612-4; PMID:38627524.</li>
<li>Clark, A., &amp; Chalmers, D. J. (1998). The extended mind. <em>Analysis</em>, 58(1), 7-19. doi:10.1093/analys/58.1.7.</li>
<li>Colgren, J., &amp; Burkhardt, P. (2025). Electrical signaling and coordinated behavior in the closest relative of animals. <em>Science Advances</em>, 11(2), eadr7434. doi:10.1126/sciadv.adr7434; PMID:39772683.</li>
<li>Cone, A. S., Yuan, X., Sun, L., Duke, L. C., Vreones, M. P., et al., &amp; Meckes, D. G. (2021). Mesenchymal stem cell-derived extracellular vesicles ameliorate Alzheimer's disease-like phenotypes in a preclinical mouse model. <em>Theranostics</em>, 11(17), 8129-8142. doi:10.7150/thno.62069; PMID:34373732.</li>
<li>Coupe, C., Oh, Y. M., Dediu, D., &amp; Pellegrino, F. (2019). Different languages, similar encoding efficiency: Comparable information rates across the human communicative niche. <em>Science Advances</em>, 5(9), eaaw2594. doi:10.1126/sciadv.aaw2594; PMID:32047854.</li>
<li>Durkheim, E. (1893). <em>De la division du travail social</em>. Felix Alcan, Paris; and Teilhard de Chardin, P. (1955). <em>Le Phenomene humain</em>. Editions du Seuil, Paris.</li>
<li>Eichinger, L., Pachebat, J. A., Glockner, G., Rajandream, M.-A., Sucgang, R., Berriman, M., et al. (2005). The genome of the social amoeba <em>Dictyostelium discoideum</em>. <em>Nature</em>, 435(7038), 43-57. doi:10.1038/nature03481; PMID:15875012.</li>
<li>Fafian-Labora, J. A., Rodriguez-Navarro, J. A., &amp; O'Loghlen, A. (2020). Small extracellular vesicles have GST activity and ameliorate senescence-related tissue damage. <em>Cell Metabolism</em>, 32(1), 71-86.e5. doi:10.1016/j.cmet.2020.06.004; PMID:32574561.</li>
<li>Fedus, W., Zoph, B., &amp; Shazeer, N. (2022). Switch Transformers: Scaling to trillion parameter models with simple and efficient sparsity. <em>Journal of Machine Learning Research</em>, 23(120), 1-39. <code>arXiv:2101.03961</code>.</li>
<li>Ferrari, M., &amp; Quaresima, V. (2012). A brief review on the history of human functional near-infrared spectroscopy (fNIRS) development and fields of application. <em>NeuroImage</em>, 63(2), 921-935, doi:10.1016/j.neuroimage.2012.03.049, PMID:22510258; and Nitsche, M. A., &amp; Paulus, W. (2000). Excitability changes induced in the human motor cortex by weak transcranial direct current stimulation. <em>The Journal of Physiology</em>, 527(Pt 3), 633-639, doi:10.1111/j.1469-7793.2000.t01-1-00633.x, PMID:10990547.</li>
<li>Flesher, S. N., Downey, J. E., Weiss, J. M., Hughes, C. L., Herrera, A. J., Tyler-Kabara, E. C., Boninger, M. L., Collinger, J. L., &amp; Gaunt, R. A. (2021). A brain-computer interface that evokes tactile sensations improves robotic arm control. <em>Science</em>, 372(6544), 831-836, doi:10.1126/science.abd0380, PMID:34016775; extending Flesher, S. N., et al. (2016). Intracortical microstimulation of human somatosensory cortex. <em>Science Translational Medicine</em>, 8(361), 361ra141, doi:10.1126/scitranslmed.aaf8083, PMID:27738096.</li>
<li>Flores, E., Nieves-Morion, M., &amp; Mullineaux, C. W. (2018). Cyanobacterial septal junctions: properties and regulation. <em>Life</em>, 9(1), 1, doi:10.3390/life9010001, PMID:30626071; and Springstein, B. L., Arevalo, S., Helbig, A. O., Herrero, A., Stucken, K., Flores, E., &amp; Dagan, T. (2020). A novel septal protein of multicellular heterocystous cyanobacteria is associated with the divisome. <em>Molecular Microbiology</em>, 113(6), 1140-1154, doi:10.1111/mmi.14483, PMID:32145082.</li>
<li>Gill, S., Catchpole, R., &amp; Forterre, P. (2019). Extracellular membrane vesicles in the three domains of life and beyond. <em>FEMS Microbiology Reviews</em>, 43(3), 273-303. doi:10.1093/femsre/fuy042; PMID:30476045.</li>
<li>Glockner, G., Lawal, H. M., Felder, M., Singh, R., Singer, G., Weijer, C. J., &amp; Schaap, P. (2016). The multicellularity genes of dictyostelid social amoebas. <em>Nature Communications</em>, 7, 12085. doi:10.1038/ncomms12085; PMID:27357338.</li>
<li>Grasse, P.-P. (1959). La reconstruction du nid et les coordinations interindividuelles chez <em>Bellicositermes natalensis</em> et <em>Cubitermes</em> sp. La theorie de la stigmergie. <em>Insectes Sociaux</em>, 6(1), 41-80, doi:10.1007/BF02223791; and Theraulaz, G., &amp; Bonabeau, E. (1999). A brief history of stigmergy. <em>Artificial Life</em>, 5(2), 97-116, doi:10.1162/106454699568700, PMID:10633572.</li>
<li>Heylighen, F. (2007). Accelerating socio-technological evolution: from ephemeralization and stigmergy to the Global Brain. In <em>Globalization as Evolutionary Process: Modeling Global Change</em>, Routledge. <code>arXiv:cs/0703004</code>; doi:10.48550/arXiv.cs/0703004.</li>
<li>Humayun, M. S., Dorn, J. D., da Cruz, L., et al. (2012). Interim results from the international trial of Second Sight's visual prosthesis. <em>Ophthalmology</em>, 119(4), 779-788, doi:10.1016/j.ophtha.2011.09.028, PMID:22244176; and Wilson, B. S., Finley, C. C., Lawson, D. T., Wolford, R. D., Eddington, D. K., &amp; Rabinowitz, W. M. (1991). Better speech recognition with cochlear implants. <em>Nature</em>, 352(6332), 236-238, doi:10.1038/352236a0, PMID:1857418.</li>
<li>Janik, V. M., &amp; Sayigh, L. S. (2013). Communication in bottlenose dolphins: 50 years of signature whistle research. <em>Journal of Comparative Physiology A</em>, 199(6), 479-489. doi:10.1007/s00359-013-0817-7; PMID:23584552.</li>
<li>Jiang, L., Stocco, A., Losey, D. M., Abernethy, J. A., Prat, C. S., &amp; Rao, R. P. N. (2019). BrainNet: A multi-person brain-to-brain interface for direct collaboration between brains. <em>Scientific Reports</em>, 9, 6115, doi:10.1038/s41598-019-41895-7, PMID:30992474; and Rao, R. P. N., Stocco, A., Bryan, M., et al. (2014). A direct brain-to-brain interface in humans. <em>PLOS ONE</em>, 9(11), e111332, doi:10.1371/journal.pone.0111332, PMID:25372285.</li>
<li>Karst, J., Jones, M. D., &amp; Hoeksema, J. D. (2023). Positive citation bias and overinterpreted results lead to misinformation on common mycorrhizal networks in forests. <em>Nature Ecology &amp; Evolution</em>, 7(4), 501-511. doi:10.1038/s41559-023-01986-1; PMID:36782032.</li>
<li>Legon, W., Sato, T. F., Opitz, A., Mueller, J., Barbour, A., Williams, A., &amp; Tyler, W. J. (2014). Transcranial focused ultrasound modulates the activity of primary somatosensory cortex in humans. <em>Nature Neuroscience</em>, 17(2), 322-329. doi:10.1038/nn.3620; PMID:24413698.</li>
<li>Long, Q., Upadhya, D., Hattiangady, B., et al., &amp; Shetty, A. K. (2017). Intranasal MSC-derived A1-exosomes ease inflammation, and prevent abnormal neurogenesis and memory dysfunction after status epilepticus. <em>Proceedings of the National Academy of Sciences</em>, 114(17), E3536-E3545, doi:10.1073/pnas.1703920114, PMID:28396435; and Upadhya, D., Zingg, B., Shetty, S., et al., &amp; Shetty, A. K. (2020). Extracellular vesicles from human iPSC-derived neural stem cells: miRNA and protein signatures, and anti-inflammatory and neurogenic properties. <em>Journal of Extracellular Vesicles</em>, 9(1), 1809064, doi:10.1080/20013078.2020.1809064, PMID:32942055.</li>
<li>Losurdo, M., Pedrazzoli, M., D'Agostino, C., Elia, C. A., Massenzio, F., et al., &amp; Coco, S. (2020). Intranasal delivery of mesenchymal stem cell-derived extracellular vesicles exerts immunomodulatory and neuroprotective effects in a 3xTg model of Alzheimer's disease. <em>Stem Cells Translational Medicine</em>, 9(9), 1068-1084. doi:10.1002/sctm.19-0327; PMID:32496649.</li>
<li>Metzger, S. L., Littlejohn, K. T., Silva, A. B., Moses, D. A., Seaton, M. P., et al., &amp; Chang, E. F. (2023). A high-performance neuroprosthesis for speech decoding and avatar control. <em>Nature</em>, 620(7976), 1037-1046. doi:10.1038/s41586-023-06443-4; PMID:37612505.</li>
<li>Miller, M. B., &amp; Bassler, B. L. (2001). Quorum sensing in bacteria. <em>Annual Review of Microbiology</em>, 55, 165-199, doi:10.1146/annurev.micro.55.1.165, PMID:11544353; and Schuster, M., Lostroh, C. P., Ogi, T., &amp; Greenberg, E. P. (2003). Identification, timing, and signal specificity of <em>Pseudomonas aeruginosa</em> quorum-controlled genes: a transcriptome analysis. <em>Journal of Bacteriology</em>, 185(7), 2066-2079, doi:10.1128/JB.185.7.2066-2079.2003, PMID:12644476.</li>
<li>Mitchell, P., Lee, S. C. M., Yoo, P. E., Morokoff, A., et al., Oxley, T. J., &amp; Campbell, B. C. V. (2023). Assessment of safety of a fully implanted endovascular brain-computer interface for severe paralysis in 4 patients: The Stentrode With Thought-Controlled Digital Switch (SWITCH) study. <em>JAMA Neurology</em>, 80(3), 270-278. doi:10.1001/jamaneurol.2022.4847; PMID:36622685.</li>
<li>Musk, E., &amp; Neuralink (2019). An integrated brain-machine interface platform with thousands of channels. <em>Journal of Medical Internet Research</em>, 21(10), e16194, doi:10.2196/16194, PMID:31642810; and Wolpaw, J. R., Birbaumer, N., McFarland, D. J., Pfurtscheller, G., &amp; Vaughan, T. M. (2002). Brain-computer interfaces for communication and control. <em>Clinical Neurophysiology</em>, 113(6), 767-791, doi:10.1016/S1388-2457(02)00057-3, PMID:12048038.</li>
<li>Nakagaki, T., Yamada, H., &amp; Toth, A. (2000). Intelligence: Maze-solving by an amoeboid organism. <em>Nature</em>, 407(6803), 470, doi:10.1038/35035159, PMID:11028990; Tero, A., Takagi, S., Saigusa, T., et al., &amp; Nakagaki, T. (2010). Rules for biologically inspired adaptive network design. <em>Science</em>, 327(5964), 439-442, doi:10.1126/science.1177894, PMID:20093467; and Reid, C. R., Latty, T., Dussutour, A., &amp; Beekman, M. (2012). Slime mold uses an externalized spatial "memory" to navigate in complex environments. <em>Proceedings of the National Academy of Sciences</em>, 109(43), 17490-17494, doi:10.1073/pnas.1215037109, PMID:23045640.</li>
<li>Narbute, K., Pilipenko, V., Pupure, J., et al., &amp; Pivoriunas, A. (2019). Intranasal administration of extracellular vesicles derived from human teeth stem cells in 6-hydroxydopamine-treated rats. <em>Stem Cells Translational Medicine</em>, 8(5), 490-499, doi:10.1002/sctm.18-0162, PMID:30706999; Webb, R. L., Kaiser, E. E., Jurgielewicz, B. J., et al., &amp; Stice, S. L. (2018). Human neural stem cell extracellular vesicles improve recovery in a porcine model of ischemic stroke. <em>Stroke</em>, 49(5), 1248-1256, doi:10.1161/STROKEAHA.117.020353, PMID:29650593; and Xin, H., Li, Y., Cui, Y., Yang, J. J., Zhang, Z. G., &amp; Chopp, M. (2013). Systemic administration of exosomes released from mesenchymal stromal cells promote functional recovery after stroke in rats. <em>Journal of Cerebral Blood Flow &amp; Metabolism</em>, 33(11), 1711-1715, doi:10.1038/jcbfm.2013.152, PMID:23963371.</li>
<li>Nealson, K. H., Platt, T., &amp; Hastings, J. W. (1970). Cellular control of the synthesis and activity of the bacterial luminescent system. <em>Journal of Bacteriology</em>, 104(1), 313-322, doi:10.1128/jb.104.1.313-322.1970, PMID:5473898; and Nealson, K. H., &amp; Hastings, J. W. (1979). Bacterial bioluminescence: its control and ecological significance. <em>Microbiological Reviews</em>, 43(4), 496-518, doi:10.1128/mr.43.4.496-518.1979, PMID:396467.</li>
<li>Oehrn, C. R., Cernera, S., Hammer, L. H., Shcherbakova, M., Yao, J., Hahn, A., Wang, S., Ostrem, J. L., Little, S., &amp; Starr, P. A. (2024). Chronic adaptive deep brain stimulation versus conventional stimulation in Parkinson's disease: a blinded randomized feasibility trial. <em>Nature Medicine</em>, 30(11), 3345-3356, doi:10.1038/s41591-024-03196-z, PMID:39160351; and Shanechi, M. M. (2019). Brain-machine interfaces from motor to mood. <em>Nature Neuroscience</em>, 22(10), 1554-1564, doi:10.1038/s41593-019-0488-y, PMID:31551595.</li>
<li>Open Interface Engineering (2026). Thermodynamic Bounds and an Optimal Tempo; Metered Commit Gates; Deterministic Null; Downward LUT6 Compilation [same house]. <a href="https://research.openie.dev/">https://research.openie.dev/</a></li>
<li>Pais-Vieira, M., Lebedev, M., Kunicki, C., Wang, J., &amp; Nicolelis, M. A. L. (2013). A brain-to-brain interface for real-time sharing of sensorimotor information. <em>Scientific Reports</em>, 3, 1319, doi:10.1038/srep01319, PMID:23448946; and Panchin, Y., Kelmanson, I., Matz, M., Lukyanov, K., Usman, N., &amp; Lukyanov, S. (2000). A ubiquitous family of putative gap junction molecules. <em>Current Biology</em>, 10(13), R473-R474, doi:10.1016/s0960-9822(00)00576-5, PMID:10899028.</li>
<li>Partridge, B. L., &amp; Pitcher, T. J. (1980). The sensory basis of fish schools: relative roles of lateral line and vision. <em>Journal of Comparative Physiology A</em>, 135(4), 315-325, doi:10.1007/BF00657627; and Pedraja, F., &amp; Sawtell, N. B. (2024). Collective sensing in electric fish. <em>Nature</em>, 628(8006), 139-144, doi:10.1038/s41586-024-07157-x, PMID:38448593.</li>
<li>Perets, N., Hertz, S., London, M., &amp; Offen, D. (2018). Intranasal administration of exosomes derived from mesenchymal stem cells ameliorates autistic-like behaviors of BTBR mice. <em>Molecular Autism</em>, 9, 57, doi:10.1186/s13229-018-0240-6, PMID:30479733; and Perets, N., Oron, O., Herman, S., Elliott, E., &amp; Offen, D. (2020). Exosomes derived from mesenchymal stem cells improved core symptoms of genetically modified mouse model of autism Shank3B. <em>Molecular Autism</em>, 11, 65, doi:10.1186/s13229-020-00366-x, PMID:32807217.</li>
<li>Simard, S. W., Perry, D. A., Jones, M. D., Myrold, D. D., Durall, D. M., &amp; Molina, R. (1997). Net transfer of carbon between ectomycorrhizal tree species in the field. <em>Nature</em>, 388(6642), 579-582, doi:10.1038/41557; Tomasello, M., Carpenter, M., Call, J., Behne, T., &amp; Moll, H. (2005). Understanding and sharing intentions: The origins of cultural cognition. <em>Behavioral and Brain Sciences</em>, 28(5), 675-691, doi:10.1017/S0140525X05000129, PMID:16262930; Tennie, C., Call, J., &amp; Tomasello, M. (2009). Ratcheting up the ratchet: on the evolution of cumulative culture. <em>Philosophical Transactions of the Royal Society B</em>, 364(1528), 2405-2415, doi:10.1098/rstb.2009.0052, PMID:19620111; and von Frisch, K. (1967). <em>The Dance Language and Orientation of Bees</em>. Harvard University Press.</li>
<li>Weiss, G. L., Kieninger, A.-K., Maldener, I., Forchhammer, K., &amp; Pilhofer, M. (2019). Structure and function of a bacterial gap junction analog. <em>Cell</em>, 178(2), 374-384.e15, doi:10.1016/j.cell.2019.05.055, PMID:31299201; Sanz-Ros, J., Romero-Garcia, N., Mas-Bargues, C., et al., &amp; Borras, C. (2022). Small extracellular vesicles from young adipose-derived stem cells prevent frailty, improve health span, and decrease epigenetic age in old mice. <em>Science Advances</em>, 8(42), eabq2226, doi:10.1126/sciadv.abq2226, PMID:36260670; Yoshida, M., Satoh, A., Lin, J. B., et al., &amp; Imai, S.-I. (2019). Extracellular vesicle-contained eNAMPT delays aging and extends lifespan in mice. <em>Cell Metabolism</em>, 30(2), 329-342.e5, doi:10.1016/j.cmet.2019.05.015, PMID:31204283; and Yu, L., Wen, H., Liu, C., et al., &amp; Liu, N. (2023). Embryonic stem cell-derived extracellular vesicles rejuvenate senescent cells and antagonize aging in mice. <em>Bioactive Materials</em>, 29, 85-97, doi:10.1016/j.bioactmat.2023.06.011, PMID:37449253.</li>
<li>Willett, F. R., Avansino, D. T., Hochberg, L. R., Henderson, J. M., &amp; Shenoy, K. V. (2021). High-performance brain-to-text communication via handwriting. <em>Nature</em>, 593(7858), 249-254, doi:10.1038/s41586-021-03506-2, PMID:33981047; Willett, F. R., Kunz, E. M., Fan, C., et al., &amp; Henderson, J. M. (2023). A high-performance speech neuroprosthesis. <em>Nature</em>, 620(7976), 1031-1036, doi:10.1038/s41586-023-06377-x, PMID:37612500; Zheng, J., &amp; Meister, M. (2025). The unbearable slowness of being: Why do we live at 10 bits/s? <em>Neuron</em>, 113(2), 192-204, doi:10.1016/j.neuron.2024.11.008; and Zhuang, R. (2025). The Ratchet Effect in Silico: How interaction drives cumulative intelligence in large language models (POLIS). <code>arXiv:2507.21166</code>.</li>
<li>Anthropic (2024). <em>Model Context Protocol (MCP) Open Specification</em>. <a href="https://modelcontextprotocol.io/">https://modelcontextprotocol.io/</a></li>
<li>Assran, M., Duval, Q., Misra, I., Bojanowski, P., Vincent, P., Rabbat, M., LeCun, Y., &amp; Ballas, N. (2023). Self-supervised learning from images with a joint-embedding predictive architecture. <em>Proceedings of the IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR)</em>, 15619-15629. doi:10.1109/CVPR52729.2023.01499; <code>arXiv:2301.08243</code>.</li>
<li>Bahdanau, D., Cho, K., &amp; Bengio, Y. (2015). Neural machine translation by jointly learning to align and translate. <em>International Conference on Learning Representations (ICLR)</em>. <code>arXiv:1409.0473</code>.</li>
<li>Brown, T. B., Mann, B., Ryder, N., Subbiah, M., Kaplan, J., et al., &amp; Amodei, D. (2020). Language models are few-shot learners. <em>Advances in Neural Information Processing Systems</em>, 33, 1877-1901. <code>arXiv:2005.14165</code>.</li>
<li>Buchanan, B. G., &amp; Feigenbaum, E. A. (1978). Dendral and meta-dendral: Their applications dimension. <em>Artificial Intelligence</em>, 11(1-2), 5-24. doi:10.1016/0004-3702(78)90010-3.</li>
<li>Cortes, C., &amp; Vapnik, V. (1995). Support-vector networks. <em>Machine Learning</em>, 20(3), 273-297. doi:10.1007/BF00994018.</li>
<li>Coulom, R. (2006). Efficient selectivity and backup operators in Monte-Carlo tree search. <em>Computers and Games (CG 2006), Lecture Notes in Computer Science</em>, 4630, 72-83, doi:10.1007/978-3-540-75538-8_7; and Kocsis, L., &amp; Szepesvari, C. (2006). Bandit based Monte-Carlo planning. <em>ECML 2006, Lecture Notes in Computer Science</em>, 4212, 282-293, doi:10.1007/11871842_29.</li>
<li>DeepSeek-AI, Guo, D., Yang, D., Zhang, H., Song, J., et al. (2025). DeepSeek-R1 incentivizes reasoning in LLMs through reinforcement learning. <em>Nature</em>, 645, 633-638. doi:10.1038/s41586-025-09422-z; <code>arXiv:2501.12948</code>.</li>
<li>Deng, J., Dong, W., Socher, R., Li, L.-J., Li, K., &amp; Fei-Fei, L. (2009). ImageNet: A large-scale hierarchical image database. <em>IEEE Conference on Computer Vision and Pattern Recognition (CVPR)</em>, 248-255. doi:10.1109/CVPR.2009.5206848.</li>
<li>Erman, L. D., Hayes-Roth, F., Lesser, V. R., &amp; Reddy, D. R. (1980). The Hearsay-II speech-understanding system: Integrating knowledge to resolve uncertainty. <em>ACM Computing Surveys</em>, 12(2), 213-253. doi:10.1145/356810.356816.</li>
<li>Gilmer, J., Schoenholz, S. S., Riley, P. F., Vinyals, O., &amp; Dahl, G. E. (2017). Neural message passing for quantum chemistry. <em>Proceedings of the 34th International Conference on Machine Learning (ICML), PMLR</em>, 70, 1263-1272. <code>arXiv:1704.01212</code>.</li>
<li>Goodfellow, I. J., Pouget-Abadie, J., Mirza, M., Xu, B., Warde-Farley, D., Ozair, S., Courville, A., &amp; Bengio, Y. (2014). Generative adversarial nets. <em>Advances in Neural Information Processing Systems</em>, 27, 2672-2680 (<code>arXiv:1406.2661</code>); archival republication <em>Communications of the ACM</em>, 63(11), 139-144 (2020), doi:10.1145/3422622.</li>
<li>He, K., Zhang, X., Ren, S., &amp; Sun, J. (2016). Deep residual learning for image recognition. <em>IEEE Conference on Computer Vision and Pattern Recognition (CVPR)</em>, 770-778. doi:10.1109/CVPR.2016.90.</li>
<li>Hewitt, C., Bishop, P., &amp; Steiger, R. (1973). A universal modular ACTOR formalism for artificial intelligence. <em>Proceedings of the 3rd International Joint Conference on Artificial Intelligence (IJCAI-73)</em>, Stanford, 235-245.</li>
<li>Hochreiter, S., &amp; Schmidhuber, J. (1997). Long short-term memory. <em>Neural Computation</em>, 9(8), 1735-1780. doi:10.1162/neco.1997.9.8.1735; PMID:9377276.</li>
<li>Hopfield, J. J. (1982). Neural networks and physical systems with emergent collective computational abilities. <em>Proceedings of the National Academy of Sciences</em>, 79(8), 2554-2558. doi:10.1073/pnas.79.8.2554; PMID:6953413.</li>
<li>Jumper, J., Evans, R., Pritzel, A., Green, T., Figurnov, M., et al., &amp; Hassabis, D. (2021). Highly accurate protein structure prediction with AlphaFold. <em>Nature</em>, 596(7873), 583-589. doi:10.1038/s41586-021-03819-2; PMID:34265844.</li>
<li>Krizhevsky, A., Sutskever, I., &amp; Hinton, G. E. (2012). ImageNet classification with deep convolutional neural networks. <em>Advances in Neural Information Processing Systems</em>, 25, 1097-1105; archival republication <em>Communications of the ACM</em>, 60(6), 84-90 (2017), doi:10.1145/3065386.</li>
<li>LeCun, Y., Boser, B., Denker, J. S., Henderson, D., Howard, R. E., Hubbard, W., &amp; Jackel, L. D. (1989). Backpropagation applied to handwritten zip code recognition. <em>Neural Computation</em>, 1(4), 541-551, doi:10.1162/neco.1989.1.4.541; and LeCun, Y., Bottou, L., Bengio, Y., &amp; Haffner, P. (1998). Gradient-based learning applied to document recognition. <em>Proceedings of the IEEE</em>, 86(11), 2278-2324, doi:10.1109/5.726791.</li>
<li>Lewis, P., Perez, E., Piktus, A., Petroni, F., Karpukhin, V., et al., &amp; Kiela, D. (2020). Retrieval-augmented generation for knowledge-intensive NLP tasks. <em>Advances in Neural Information Processing Systems</em>, 33, 9459-9474. <code>arXiv:2005.11401</code>.</li>
<li>McCarthy, J. (1960). Recursive functions of symbolic expressions and their computation by machine, Part I. <em>Communications of the ACM</em>, 3(4), 184-195. doi:10.1145/367177.367199.</li>
<li>Mikolov, T., Sutskever, I., Chen, K., Corrado, G. S., &amp; Dean, J. (2013). Distributed representations of words and phrases and their compositionality. <em>Advances in Neural Information Processing Systems</em>, 26, 3111-3119. <code>arXiv:1310.4546</code>.</li>
<li>Minsky, M., &amp; Papert, S. (1969). <em>Perceptrons: An Introduction to Computational Geometry</em>. MIT Press, Cambridge, MA (expanded archival ed. 2017, doi:10.7551/mitpress/11301.001.0001).</li>
<li>Mnih, V., Kavukcuoglu, K., Silver, D., Rusu, A. A., Veness, J., et al., &amp; Hassabis, D. (2015). Human-level control through deep reinforcement learning. <em>Nature</em>, 518(7540), 529-533. doi:10.1038/nature14236; PMID:25719670.</li>
<li>Newell, A., &amp; Simon, H. (1956). The logic theory machine, A complex information processing system. <em>IRE Transactions on Information Theory</em>, 2(3), 61-79. doi:10.1109/TIT.1956.1056797.</li>
<li>Ouyang, L., Wu, J., Jiang, X., Almeida, D., Wainwright, C. L., et al., &amp; Lowe, R. (2022). Training language models to follow instructions with human feedback. <em>Advances in Neural Information Processing Systems</em>, 35, 27730-27744. <code>arXiv:2203.02155</code>.</li>
<li>Pearl, J. (1988). <em>Probabilistic Reasoning in Intelligent Systems: Networks of Plausible Inference</em>. Morgan Kaufmann, San Mateo, CA. doi:10.1016/C2009-0-27609-4.</li>
<li>Robinson, J. A. (1965). A machine-oriented logic based on the resolution principle. <em>Journal of the ACM</em>, 12(1), 23-41. doi:10.1145/321250.321253.</li>
<li>Romera-Paredes, B., Barekatain, M., Novikov, A., Balog, M., Kumar, M. P., et al., &amp; Fawzi, A. (2024). Mathematical discoveries from program search with large language models. <em>Nature</em>, 625(7995), 468-475. doi:10.1038/s41586-023-06924-6; PMID:38096900.</li>
<li>Rosenblatt, F. (1958). The perceptron: A probabilistic model for information storage and organization in the brain. <em>Psychological Review</em>, 65(6), 386-408. doi:10.1037/h0042519; PMID:13602029.</li>
<li>Rumelhart, D. E., Hinton, G. E., &amp; Williams, R. J. (1986). Learning representations by back-propagating errors. <em>Nature</em>, 323(6088), 533-536. doi:10.1038/323533a0.</li>
<li>Shannon, C. E. (1952). Presentation of a maze-solving machine. In <em>Cybernetics: Circular Causal and Feedback Mechanisms in Biological and Social Systems, Transactions of the Eighth Conference</em> (pp. 173-180), Josiah Macy, Jr. Foundation, New York (reprinted in C. Pias, Ed., <em>Cybernetics: The Macy Conferences 1946-1953</em>, pp. 474-479).</li>
<li>Shazeer, N., Mirhoseini, A., Maziarz, K., Davis, A., Le, Q., Hinton, G., &amp; Dean, J. (2017). Outrageously large neural networks: The sparsely-gated mixture-of-experts layer. <em>International Conference on Learning Representations (ICLR)</em>. <code>arXiv:1701.06538</code>.</li>
<li>Shortliffe, E. H., &amp; Buchanan, B. G. (1975). A model of inexact reasoning in medicine. <em>Mathematical Biosciences</em>, 23(3-4), 351-379. doi:10.1016/0025-5564(75)90047-4.</li>
<li>Silver, D., Huang, A., Maddison, C. J., Guez, A., Sifre, L., et al., &amp; Hassabis, D. (2016). Mastering the game of Go with deep neural networks and tree search. <em>Nature</em>, 529(7587), 484-489, doi:10.1038/nature16961, PMID:26819042; and Silver, D., Schrittwieser, J., Simonyan, K., Antonoglou, I., Huang, A., et al., &amp; Hassabis, D. (2017). Mastering the game of Go without human knowledge. <em>Nature</em>, 550(7676), 354-359, doi:10.1038/nature24270, PMID:29052630.</li>
<li>Trinh, T. H., Wu, Y., Le, Q. V., He, H., &amp; Luong, T. (2024). Solving olympiad geometry without human demonstrations. <em>Nature</em>, 625(7995), 476-482. doi:10.1038/s41586-023-06747-5; PMID:38233616.</li>
<li>Turing, A. M. (1950). Computing machinery and intelligence. <em>Mind</em>, 59(236), 433-460. doi:10.1093/mind/LIX.236.433.</li>
<li>Vaswani, A., Shazeer, N., Parmar, N., Uszkoreit, J., Jones, L., Gomez, A. N., Kaiser, L., &amp; Polosukhin, I. (2017). Attention is all you need. <em>Advances in Neural Information Processing Systems</em>, 30, 5998-6008. <code>arXiv:1706.03762</code>.</li>
<li>Watkins, C. J. C. H., &amp; Dayan, P. (1992). Q-learning. <em>Machine Learning</em>, 8(3-4), 279-292, doi:10.1007/BF00992698 (extending Watkins, C. J. C. H., 1989, <em>Learning from Delayed Rewards</em>, PhD thesis, King's College, Cambridge).</li>
<li>Wei, J., Wang, X., Schuurmans, D., Bosma, M., Ichter, B., Xia, F., Chi, E., Le, Q. V., &amp; Zhou, D. (2022). Chain-of-thought prompting elicits reasoning in large language models. <em>Advances in Neural Information Processing Systems</em>, 35, 24824-24837, <code>arXiv:2201.11903</code>; and Yao, S., Zhao, J., Yu, D., Du, N., Shafran, I., Narasimhan, K., &amp; Cao, Y. (2023). ReAct: Synergizing reasoning and acting in language models. <em>International Conference on Learning Representations (ICLR)</em>, <code>arXiv:2210.03629</code>.</li>
</ol>
