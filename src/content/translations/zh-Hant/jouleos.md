---
title: "尋找 JouleOS"
deck: "對當今作業系統、指令集與智慧體沙箱組合方式的綜述，以及一臺機器若要在能量預算下排程、計量並拒絕智慧體行動所必須滿足的各項要求——並附 Horizon H65（@ db58d86）43-PD + 3-VM seL4 Microkit 2.1.0 實證落地（3.81 MiB、28 道零寫入被動門檻、744/744 輪冷重啟驗證及 115 條 Quad-Stack / 189 條總計 Lean 4.36.0 定理）。"
lang: "zh-Hant"
source: "jouleos"
complete: true
---

<div id="the-search-for-jouleos" class="anchor-alias" aria-hidden="true"></div>

<div id="abstract" class="anchor-alias" aria-hidden="true"></div>

## 摘要

本研究綜述了當今核心、構建系統、客戶機與指令集的組合方式，指出它們無一將能量作為智慧體行動的前置條件，並列出了能夠實現這一目標的機器所必須滿足的可核驗要求，最後在第 15 節記述了 JouleOS 直至 **Horizon `H65`（`@ db58d86` / `0166305`）**的實測工程狀態（`3.81 MiB` `43`-PD + `3`-VM `seL4 Microkit 2.1.0`、`1,323` 個 CapDL 物件、`28` 道零寫入被動門檻、橫跨 `12 / 12` 次雙板引導執行的 `744 / 744` 輪冷重啟驗證，以及 `I1 = 128 µJ` 下 `115` 條 Quad-Stack / `WaiosProofs` 總計 `189` 條無選擇公理 `Lean 4.36.0` 定理）。

**通俗闡釋**

1. 當今的計算機堆疊了許多彼此分離的層級，而 AI 智慧體只是被直接疊加在頂層，並未改變底層結構。
2. 在智慧體採取行動之前，沒有任何一個層級會詢問該行動將消耗多少能量，或者該行動是否被允許執行。
3. 專為智慧體構建的機器應當測量能量，為每個智慧體分配嚴格的預算，並拒絕任何突破該預算的行為。

計算機是硬體。軟體是在約束條件下針對該硬體編寫的應用工程。

---

<div id="1-what-this-study-is" class="anchor-alias" aria-hidden="true"></div>

## 1. 本研究的定位

本研究是對現有計算基底（compute fabric）及其上所編寫軟體的系統梳理。該基底與軟體所暴露出的問題正是本文的核心所在。按照當今技術棧的組合方式，一臺能夠依據法則對智慧體進行排程、計量與拒絕的機器並不存在。這些問題所指明的需求，正是 JouleOS 這一類解決方案。但本研究並非該專案的工程文件。

本文是對當今安全計算如何組合而成的綜述，也是一份設計指南，闡明如果要在法則之下對智慧體進行排程、計量與拒絕，機器必須遵循何種契約與規範。本文不是對各類核心的排名，也不是關於綠色計算的口號。

全文貫穿的排序準則在此明確宣告一次：在透過某項任務正確性測試的各個系統之中，系統按完成任務所需的能量（以焦耳計）進行排序。延遲、詞元計數與基準測試得分均不是決定某項行動是否被允許的度量單位。

<div id="terms-used-here" class="anchor-alias" aria-hidden="true"></div>

### 本文使用的術語

軟體參考實現（software reference implementation）是指在不進行板級綜合或封裝能量計量的前提下，用於檢驗研究主張的軟體路徑。資訊價值（value of information）是指在做出決策之前透過觀測某個量所帶來的決策收益期望增益（R. A. Howard, "Information Value Theory," IEEE Transactions on Systems Science and Cybernetics 2(1), 1966, doi:10.1109/TSSC.1966.300074）。凡陳述依據 OpenIE 作者尚未發表的分析之處，正文均予明確說明；這類內容屬於定義或解讀，而非依賴私有路徑的證明。

教學順序與六項契約源自 OpenIE 作者在命名任何目標系統之前對技術棧所作的未發表分析。每一個具名系統的歸類位置均依據該系統自身的公開頁面，並在出現處註明出處。

規定排程方案、執行法則、提交契約與隔離階梯的各項標準，均為釋出於 transaction.science 的公開規範草案：[eoc.transaction.science](https://eoc.transaction.science/)、[jcp.transaction.science](https://jcp.transaction.science/)、[joulecontract.transaction.science](https://joulecontract.transaction.science/) 以及 [sandbox.transaction.science](https://sandbox.transaction.science/)。凡問題本身要求此類解決方案之處，文中均點明 JouleOS。

---

<div id="2-the-view-that-assumes-the-floor-is-fixed" class="anchor-alias" aria-hidden="true"></div>

## 2. 假定底層固定不變的視角

許多專案在審視智慧體安全問題時，都預設其下方的層級是固定不變的。核心保持原樣，程序模型保持原樣，安裝路徑也保持原樣。智慧體被包裹起來，而這層包裹物本身就成了產品。源材料中已有的兩個具體案例清晰展示了這一類別的共性。

<div id="21-nvidia-openshell-on-top-of-an-existing-agent" class="anchor-alias" aria-hidden="true"></div>

### 2.1 疊加在現有智慧體之上的 NVIDIA OpenShell

2026 年 9 月 28 日，NVIDIA 釋出了開放智慧體安全平臺（Open Agent Safety Platform）。OpenShell 是該平臺中的開源安全執行時。公開技術部落格與投資者新聞稿描述了一個沙箱、一個位於智慧體工作負載外部的監督器（supervisor）、若干策略控制機制，以及一個名為 Sentry 的可選帶外看門狗（watchdog），後者可執行在 BlueField 資料處理器（DPU）上。在這一架構下，智慧體依然是一個子程序；宿主機作業系統及其特權法則依然是底層地板。OpenShell 為執行在中央處理器上的智慧體劃定邊界；當配備 BlueField 硬體時，Sentry 從獨立的矽域增加監控與隔離檢疫能力，而沒有該硬體時 OpenShell 同樣可以執行。其共性機制十分清楚：安全被實現為疊加在現有智慧體棧之上的執行時層，而非對機器法則的重寫。

該歸類的資料來源：NVIDIA 技術部落格，"Add Runtime Controls to AI Agents with NVIDIA OpenShell"，2026 年 9 月 28 日（https://developer.nvidia.com/blog/add-runtime-controls-to-ai-agents-with-nvidia-openshell/）；NVIDIA 2026 年 9 月 28 日投資者新聞稿（https://investor.nvidia.com/news/press-release-details/2026/NVIDIA-Launches-Open-Agent-Safety-Platform-to-Secure-Agents-From-Testing-to-Deployment/default.aspx）；关于网关、监督器与沙箱如何划分控制与强制执行的 NVIDIA OpenShell 文件（https://docs.nvidia.com/openshell/dev/about/how-it-works）。

<div id="22-openhuman-a-rust-harness-whose-core-stays-on-the-host" class="anchor-alias" aria-hidden="true"></div>

### 2.2 OpenHuman：核心駐留於宿主機的 Rust 執行框架

OpenHuman 是一個採用 Rust 核心的開源智慧體執行框架（agent harness），以 GPL-3.0 許可證釋出，其 README 將其描述為早期測試版（early beta，https://github.com/tinyhumansai/openhuman）。同一个核心可驱动桌面应用、浏览器用户界面、终端客户端以及可嵌入库。该 README 中的密度資料來自專案自身的叢集掃描記憶體測量與冷啟動計時。

該專案自身的拉取請求（pull request）與安全文件中所呈現的沙箱設計，正是此處關鍵的共性機制。其沙箱後端被命名為 None、Local 與 Docker。Local 在 Linux 上使用 Landlock，在 macOS 上使用 Seatbelt，在 Windows 上使用 AppContainer；若宿主機不提供隔離牢籠（jail），則會回退到文件明確記載的空操作（no-op）。當選用 Docker 路徑時，系統以加固預設配置執行臨時容器。在執行強制層面，ReadOnly 解析為 None：它並不會增加隔離牢籠。諸如 git、install、docker 管理以及程序操作等提權工具被定義為脫離隔離牢籠並在宿主機路徑上直接執行。框架核心始終執行在宿主機上，只有當執行框架選擇限制某項工具執行時，智慧體才會受到約束。宿主機核心與程序模型依然是底層地板。

資料來源：OpenHuman README（https://raw.githubusercontent.com/tinyhumansai/openhuman/main/README.md）；描述沙箱后端与提权路径的 OpenHuman 第 3261 號拉取請求（https://github.com/tinyhumansai/openhuman/pull/3261）；OpenHuman 安全架構頁面（https://tinyhumans.gitbook.io/openhuman/developing/architecture/security）。

<div id="23-the-class-not-the-brand" class="anchor-alias" aria-hidden="true"></div>

### 2.3 關注類別而非品牌

OpenShell 與 OpenHuman 並非這一類別僅有的成員，它們只是兩個具名例項。其共性機制如出一轍：在將智慧體下方的特權軟體視為既定事實的前提下構建智慧體安全方案。Mixture of Limits（極限混合）絕不能只是站在這套既定底座旁邊的監督器；Metabolic Intelligence（代謝智慧）也絕不能只是掛在同一條安裝路徑背後的廉價模型。底層地板本身必須納入審視範圍。

---

<div id="3-the-teaching-line-silicon-to-human-interface" class="anchor-alias" aria-hidden="true"></div>

## 3. 教學主線：從矽片到人機介面

在提及任何產品名稱之前，先釐清這條主線。OpenIE 作者稱之為教學棧（teaching stack）。它是一種教學順序，而非產品普查名錄。自下而上依次為：

1. 矽材料（Silicon）
2. 晶片（Chip）
3. 電路板（Board）
4. 韌體（Firmware）
5. 指令集（Instruction set）
6. 硬體抽象（Hardware abstraction）
7. 作業系統（Operating system）
8. 編譯器與執行時（Compiler and runtime）
9. 程式（Programs）
10. 人機介面（Human interface）

矽是物理材料。晶片是由矽製成的電路器件。電路板則是配備了電源、時鐘、記憶體與聯結器的晶片載體。這三者共同構成了計算機本身；無論是否存在任何程式，它們都客觀存在。

韌體是為特定電路板編寫的第一層軟體，負責喚醒電路板並與板載裝置通訊。它是應用工程，而不是矽片自身的某個物理層。

指令集是晶片對外提供的契約，規定了晶片將執行的操作以及關於暫存器、記憶體與陷入（trap）的規則。組合語言（assembly）位於該契約身旁，是用文字直接點明晶片操作的表示形式。在宿主計算機上，彙編通常由編譯器發出；而在微控制器上，軟體產品往往到此為止。教學主線並未替彙編憑空捏造第十一個編號層級；彙編就坐落在指令集身旁。

硬體抽象是向其上層軟體遮蔽電路板與晶片差異的軟體。各家廠商文件並非都把它放在作業系統正下方一個懸空的獨立層級上：Microsoft 的驅動程式文件將硬體抽象層置於 Windows 內部；CMSIS 以及諸如 STM32CubeF4 HAL 之類的廠商硬體抽象層本質上是庫，而非作業系統。教學主線保留了 OpenIE 棧分析中的排列順序，而後文歸納契約時則拒絕將硬體抽象拔高為第七類獨立契約。

在這條主線上，作業系統是為其他程式管理計算機的軟體。這一級並非單一職責；應當按職責（job）加以區分，而不是按知名度劃分。

編譯器將人類編寫的文字轉化為面向特定契約的指令；執行時則在程式執行期間伴隨其左右。二者都是針對硬體契約的應用工程，而非計算機本身。

程式是具體的工作負載。智慧體就是一個程式，它佔據的正是這一級；它既不是一種新型物質，也不是一個作業系統。

人機介面是人與工作成果交匯的地方：螢幕、鍵盤、指標裝置、語音通道或串列埠控制檯。教學主線在人這裡畫上句號。智慧體、感測器與其他機器固然是該計算機的真實客戶端，但它們並不是位於人之上的更高層級，而是另外的技術棧，或者是當前棧中的客戶機（guest）。

十級順序來源：OpenIE 作者未發表的技術棧分析第 2、3、7 節。具名系統均依據其各自的公開頁面歸位。

---

<div id="4-where-the-teaching-line-already-splits" class="anchor-alias" aria-hidden="true"></div>

## 4. 教學主線已然分叉之處

這條主線看似是一架單線階梯，但在實際工程考察中它早已在三個地方發生分叉。

<div id="41-host-computer-and-microcontroller" class="anchor-alias" aria-hidden="true"></div>

### 4.1 宿主計算機與微控制器

微控制器往往在到達宿主作業系統之前就已經止步。它坦誠的終點要麼只有韌體與彙編，要麼是一個並非宿主產品的小型實時核心。FreeRTOS 與 Zephyr 正是面向這一領域的核心。seL4 自身的常見問題頁面指出，在沒有完整記憶體管理單元（MMU）的硬體上使用 seL4 幾乎沒有意義，因為它的資源管理建立在虛擬記憶體之上。不同的機器有不同的終點，但仍處於同一條教學主線上。

<div id="42-assembly-and-the-compiler" class="anchor-alias" aria-hidden="true"></div>

### 4.2 彙編與編譯器

彙編與編譯器並不是同一級的兩個名稱。在微控制器分支上，編譯器通常執行在另一臺宿主機上，其編譯產物隨後被燒錄或載入到目標電路板上；而在宿主機分支上，編譯器與執行時本身就是遠高於指令集的一個獨立層級。Yocto 的入門文件從構建側記錄了同樣的分離：構建宿主機為異構目標硬體生成系統映象。編譯器所在的一級與指令集所在的一級往往位於不同的物理機器之上。

<div id="43-firmware-hardware-abstraction-and-the-operating-system" class="anchor-alias" aria-hidden="true"></div>

### 4.3 韌體、硬體抽象與作業系統

韌體喚醒特定電路板；硬體抽象遮蔽底層差異；作業系統為其他程式管理整臺計算機。同一個軟體產品可能同時包含這三部分。把它們混為一談，正是讓人誤以為這十個房間已經齊備完工的根源，而實際上遠非如此。

資料來源：OpenIE 作者未發表的技術棧分析第 3 節。具名系統均依據其各自的公開頁面歸位。

---

<div id="5-operating-systems-are-not-one-thing" class="anchor-alias" aria-hidden="true"></div>

## 5. 作業系統並非單一事物

教學棧中名為“作業系統”的那一級，彙集了職責並不相同的各類軟體。應當按職責加以組織，不作高下排名，也不按國家或實驗室歸類。

<div id="51-kernel" class="anchor-alias" aria-hidden="true"></div>

### 5.1 核心

核心是以硬體特權許可權執行、併為其他軟體管理資源的軟體。seL4 的常見問題頁面採用了這一定義：核心程式碼即執行在硬體特權模式下的程式碼。

Linux 是一個核心。隨核心原始碼釋出的 README 指出，Linux 核心是任何 Linux 作業系統的核心，並將發行版維護者的職責與核心本身的職責區分開來。XNU 是一個核心；Apple 的 XNU README 將其置於 Darwin 內部，供 macOS 與 iOS 使用。macOS 是使用者啟動的完整作業系統，而 XNU 並不是整個產品。Windows 核心則是 Microsoft 驅動程式文件在談及硬體抽象層之上“作業系統其餘部分”時所指的特權核心；本研究沿用該頁面上的稱謂。

<div id="52-distribution" class="anchor-alias" aria-hidden="true"></div>

### 5.2 發行版

發行版（distribution）是打包好的完整系統：由核心加上構成可啟動產品的各類庫、程式與策略共同組成。Poky 是 Yocto Project 的參考發行版；該專案明確指出 Poky 並非產品級發行版，而是一個起點。

<div id="53-build-system" class="anchor-alias" aria-hidden="true"></div>

### 5.3 構建系統

Yocto Project 是用於為嵌入式產品定製基於 Linux 系統的構建系統，其中 BitBake 是任務執行引擎。Yocto 不是核心；它所構建映象內部的核心是 Linux。將 Yocto 稱為作業系統，就是把構建工具與它所構建的產物混為一談了。Buildroot 是另一款透過交叉編譯生成嵌入式 Linux 系統的工具，而 west 則是 Zephyr 的元工具（meta-tool）；它們都不是各自協助構建的那個核心。

<div id="54-middleware" class="anchor-alias" aria-hidden="true"></div>

### 5.4 中介軟體

Robot Operating System 2（ROS 2）是中介軟體。ROS 2 官方文件用自己的話明確寫道：儘管名字裡帶有“作業系統”，但 ROS 在傳統意義上並不是作業系統，而是一套用於構建機器人應用程式的庫與工具集。節點可以位於同一程序、不同程序甚至不同機器之上；ROS 2 執行在 Ubuntu、Windows 或 macOS 之上。一個 ROS 發行版只是這套中介軟體的打包集合，既不是 Linux 發行版，也不是核心。

<div id="55-hypervisor" class="anchor-alias" aria-hidden="true"></div>

### 5.5 虛擬機器監控器

虛擬機器監控器（hypervisor）在同一臺物理機器上將其它作業系統作為客戶機來執行。Xen 是 1 型（type-1）虛擬機器監控器；KVM 是 Linux 以核心模組形式承擔虛擬機器監控器職責的實現；bhyve 是 FreeBSD 基礎系統中的虛擬機器監控器；Hyper-V 是 Microsoft 的 1 型虛擬機器監控器；Jailhouse 在 Linux 一旁實施硬體分割槽；ACRN 是面向嵌入式裝置的 1 型參考虛擬機器監控器；seL4 同樣可以將 Linux 作為客戶機承載。虛擬機器監控器本身並不是客戶機。

<div id="56-verified-kernel-and-separation-kernel" class="anchor-alias" aria-hidden="true"></div>

### 5.6 形式化驗證核心與分離核心

seL4 是帶有機器檢查證明（machine-checked proof）的微核心，Trustworthy Systems 記錄了其於 2009 年完成的功能正確性證明。Muen 是採用 SPARK 2014 編寫、面向 Intel x86/64 的分離核心（separation kernel）。ProvenCore 在其廠商頁面上被稱為形式化驗證微核心。它們都是帶有數學證明或嚴格分割槽的機器法則，而不是與 Linux 比拼流行度的競品。

<div id="57-real-time-kernel" class="anchor-alias" aria-hidden="true"></div>

### 5.7 實時核心

在本研究的梳理中，FreeRTOS、Zephyr、RTEMS、Apache NuttX、Eclipse ThreadX、Tock、Hubris、RIOT、Apache Mynewt、Contiki-NG、VxWorks、QNX、INTEGRITY 與 embOS 均歸入實時與嵌入式核心領域。Mbed OS 附帶生命週期終止說明歸入此類：Arm 的組織頁面宣告 Mbed 已於 2026 年 7 月停止維護（sunsetted）。裸機（bare metal）仍然是一種控制方案，而非作業系統。

<div id="58-teaching-kernel-and-research-kernel" class="anchor-alias" aria-hidden="true"></div>

### 5.8 教學核心與研究核心

xv6、Pintos、Nachos 與 OS/161 是教學核心。諸如 Exokernel 系列工作、Singularity、Barrelfish 與 CertiKOS 等研究系統則旨在回答實驗室中的科學問題。它們是為了讓人能夠通讀、或讓實驗室能夠檢驗某項假設而編寫的機器法則；它們既不是普通使用者作為商業產品購買的宿主系統，也不是一種新型契約。

<div id="59-library-operating-system-and-unikernel" class="anchor-alias" aria-hidden="true"></div>

### 5.9 庫作業系統與單核心

MirageOS 利用軟體庫構造單核心（unikernel），並將其置於虛擬機器監控器之下執行；Unikraft 與 IncludeOS 則是另外的庫作業系統與單核心技術路徑。應用程式與作業系統功能被連結進同一個客戶機映象之中。在架構圖裡，這類客戶機並不直接擁有屬於它自己的物理矽片。

<div id="510-other-host-operating-systems-by-job" class="anchor-alias" aria-hidden="true"></div>

### 5.10 按職責歸類的其他宿主作業系統

FreeBSD、NetBSD、OpenBSD、DragonFly BSD、illumos（核心及其下游發行版）、Redox、執行於 Zircon 之上的 Fuchsia、OpenHarmony（在核心抽象層背後採用 Linux 或 LiteOS）、SerenityOS、Haiku、MINIX 3、HelenOS、GNU Hurd、MenuetOS、KolibriOS 與 ToaruOS，均是工作研究依據抓取到的公開頁面所歸位的宿主系統或宿主核心系統。它們是機器法則的不同替代實現，或是圍繞該法則構建的完整系統；本文不對它們作高下排名。

<div id="511-what-not-to-collapse" class="anchor-alias" aria-hidden="true"></div>

### 5.11 不可混為一談的界限

Linux 是核心；Linux 發行版是圍繞該核心打包而成的系統；Yocto 構建此類系統，但其自身並非核心；Poky 是該構建體系內的參考發行版；ROS 2 是位於宿主機之上的中介軟體；Windows 與 macOS 是使用者啟動的作業系統，XNU 是 macOS 所使用的核心；seL4 是亦可承載客戶機的形式化驗證微核心；Xen 是虛擬機器監控器；FreeRTOS 與 Zephyr 是面向小型機器的核心；教學核心就是教學核心；MirageOS 是構建為單核心的庫作業系統。

任何人如果在說“作業系統”時把上述所有事物一鍋端地混為一談，就是在用同一個層級去指代截然不同的多種職責。

資料來源：OpenIE 作者未發表的技術棧分析第 4、8、9、10、11 節。具名系統均依據其各自的公開頁面歸位。

<div id="512-three-names-that-stay-unresolved" class="anchor-alias" aria-hidden="true"></div>

### 5.12 保持未決的三個名稱

商用 HarmonyOS 停留在兩份宣告之間：OpenHarmony 的概覽頁面稱該專案在核心抽象層背後採用多核心設計（Linux 或 LiteOS）；而工作研究抓取到的華為消費者業務文件頁面僅返回了一個標題為 Document 的外殼，沒有任何說明其核心的句子。因此，商用產品的具體核心在此不做斷言。

WeensyOS 保持未決：工作研究訪問的課程網址返回了 404，而 2026 年課程主頁並未提及該名稱。本文不對其核心作猜測。

Taos 保持未決：抓取到的公開頁面均未說明其性質。本文不對其核心作猜測。

---

<div id="6-instruction-sets-are-contracts-that-move" class="anchor-alias" aria-hidden="true"></div>

## 6. 指令集是不斷演進的契約

指令集是一份契約：晶片承諾提供哪些操作、哪些暫存器，以及關於記憶體與陷入的規則；軟體則針對這一承諾來編寫。然而這份承諾並非自然常數，各家廠商會不斷髮布修訂版本。

擴充套件指令集從家族內部生長：Intel AVX-512 是 Intel 架構指令集的擴充套件。基礎指令集也會分化：RISC-V 釋出了包括 RV32 與 RV64 在內的已批准基礎指令集與擴充套件規範。產品線會更換晶片：Apple 於 2020 年宣佈向 Apple Silicon 遷移，以 Rosetta 作為翻譯層，並在後續頁面中限定了該翻譯層的保留期限。加速器則是擁有自身獨立記憶體的“第二臺計算機”：PTX 以及 NVIDIA 工具鏈匯出的 SASS 形式，都是這第二臺計算機的指令契約，而不是並列在宿主契約之外的第七類事物。CHERI 用架構級能力（architectural capabilities）擴充套件現有指令集，它並非抹去 MIPS、RISC-V 或 Arm 的替代性基礎指令集。

翻譯層位於不同契約之間：Rosetta、QEMU 的微型程式碼生成器（Tiny Code Generator）、box64 與 FEX 都屬於這一層。翻譯並不會讓兩份契約變成同一份契約。WebAssembly 是面向基於棧的虛擬機器的二進位指令格式，而非物理晶片的指令集；WASI 是面向編譯為 WebAssembly 的軟體的系統介面，而非作業系統。

資料來源：OpenIE 作者未發表的技術棧分析第 5、8、11 節。具名系統均依據其各自的公開頁面歸位。

---

<div id="7-what-the-ai-install-path-treats-as-fixed" class="anchor-alias" aria-hidden="true"></div>

## 7. AI 安裝路徑將什麼視為既定前提

開發者最先拿到的 CUDA 與 PyTorch 安裝文件，開篇便預設了一條主導路徑：一臺開發宿主機、一條經過認證支援 CUDA 的 Linux 路徑、用 Python 編寫模型程式，以及把繁重計算交給圖形處理器（GPU）。儘管同一份文件其實已經列出了不止一個指令集家族和不止一種宿主系統，但真正被固定下來的是“起點”：順著預設引導路徑走下去的人最終都會落腳在 Linux 宿主機、Python 與 NVIDIA 圖形處理器上，而計算機的其餘一切自此退出了討論。

不妨將這一預設起點與前文各節對照審視：微控制器那一列本身就是計算機；seL4 是可以將 Linux 作為客戶機承載的核心；ROS 2 是中介軟體；教學核心仍在不斷編寫；指令集仍在持續修訂。而 AI 安裝指南恰恰是在為了跑通工具鏈而宣佈上述一切事實均已“塵埃落定”之後，才開始它的敘述。

資料來源：OpenIE 作者未發表的技術棧分析第 6 節。具名系統均依據其各自的公開頁面歸位。

---

<div id="8-the-constellation-by-job" class="anchor-alias" aria-hidden="true"></div>

## 8. 按職責劃分的系統星圖

工作研究將其他技術路線、學術與研究系統、另一視角審視以及遺留未決項繪製成按職責分組的圖譜。這套分類方法本身就是核心要點。

目前已明確區分的職責包括：宿主作業系統、核心、實時核心、形式化驗證核心或分離核心、虛擬機器監控器、單核心或庫作業系統、指令集契約、加速器契約、翻譯層、構建系統、發行版、中介軟體、硬體抽象庫、教學核心、研究核心，以及人機表面（human surface）。

名氣不是分類依據。一個名稱之所以出現在圖譜中，是因為某個專案頁面、廠商頁面、高校頁面或標準頁面給出了響應並明確陳述了其職責。按國家或實驗室組織分類，只會人為製造出本研究拒絕採納的地域劃分。對某項歸類的批評同樣直指共性機制：職責標籤貼錯、將構建工具混同於核心、把中介軟體稱為作業系統，或者把客戶機畫得彷彿直接擁有物理矽片。

資料來源：OpenIE 作者未發表的技術棧分析第 8 至 11 節。具名系統均依據其各自的公開頁面歸位。

---

<div id="9-the-handful-of-contracts" class="anchor-alias" aria-hidden="true"></div>

## 9. 屈指可數的六項契約

當每個實驗室都各自釋出一個新名字、卻不明說自己究竟遵循哪一項契約時，呈現出來的就是一長串令人眼花繚亂的名錄。經本研究檢驗，所有這些職責最終可收斂為六項契約，不多不少。中介軟體、硬體抽象、韌體與發行版均不構成第七項契約。

<div id="91-the-instruction-contract" class="anchor-alias" aria-hidden="true"></div>

### 9.1 指令契約

晶片承諾操作、暫存器以及記憶體與陷入規則。各類擴充套件與廠商新增特性都是對該契約的修訂。加速器公開發布的機器介面，則是第二臺計算機的指令契約。

<div id="92-the-machines-law" class="anchor-alias" aria-hidden="true"></div>

### 9.2 機器的法則

它規定什麼可以執行、什麼可以提交。核心就是硬體特權模式下的這項法則；實時核心是小型機器上的同一項法則；分離核心與形式化驗證核心則是帶有分割槽或數學證明的同一項法則。Linux、XNU、Windows 核心、FreeRTOS、Zephyr、seL4 以及後文列舉的各類實時核心與分離核心名稱，都是這項法則的不同替代實現，而非六種不同契約，更不是排名先後。

<div id="93-the-build-that-produces-an-image" class="anchor-alias" aria-hidden="true"></div>

### 9.3 生成映象的構建契約

Yocto 構建系統，但它並非系統內部的核心；Poky 是該構建體系內的參考發行版。編譯器將人類編寫的文字轉化為面向特定契約的指令，且編譯過程往往發生在與實際執行目標不同的另一臺計算機上。構建契約決定了哪一個映象得以生成，而映象內部的核心才是機器的法則。把這兩者混為一談，就會犯下將 Yocto 稱為作業系統的錯誤。

<div id="94-the-guest-that-has-no-silicon-of-its-own" class="anchor-alias" aria-hidden="true"></div>

### 9.4 不擁有專屬矽片的客戶機契約

客戶機執行在並不歸它所有的機器之上。Xen 執行客戶機；seL4 可以承載 Linux；單核心是由各類庫連結而成的客戶機映象。在明確命名這一契約之前，單線教學階梯甚至找不到安放這一列的位置。客戶機是一項你可以把程式翻譯過去的契約，但它不是一顆物理晶片。

<div id="95-the-translation-layer" class="anchor-alias" aria-hidden="true"></div>

### 9.5 翻譯層契約

當程式針對某一項契約編寫，而物理機器提供的是另一項契約時，軟體便介於二者之間充當橋樑。Rosetta、QEMU 的翻譯器、box64 與 FEX 屬於這一層；從 PTX 到 CUDA 工具鏈所匯出的 GPU 機器碼形式這一步同樣屬於這一層。翻譯層本身並不是指令集。

<div id="96-the-human-surface" class="anchor-alias" aria-hidden="true"></div>

### 9.6 人機表面契約

教學主線在人與工作交匯之處抵達終點。這是一項與人締結的契約，而非與程式締結的契約。智慧體不是人機表面。

<div id="97-what-does-not-fit-as-a-seventh" class="anchor-alias" aria-hidden="true"></div>

### 9.7 為何其餘各項不構成第七項契約

中介軟體是程式之間的對話機制，例如 ROS 2 坐落在作業系統之上；硬體抽象在 Windows 文件中位於作業系統內部，而 CMSIS 與各廠商 HAL 則是軟體庫；韌體是特定電路板上的第一層軟體；發行版是對構建產物與機器法則的打包封裝。它們當中沒有任何一項是能夠用來對晶片進行翻譯對映的第七項契約。

資料來源：OpenIE 作者未發表的收斂性分析。

---

<div id="10-the-agent-under-those-contracts" class="anchor-alias" aria-hidden="true"></div>

## 10. 處於上述契約之下的智慧體

智慧體是一個程式。它是一名客戶機：執行在並非由它書寫的法則之下，駐留在並非歸它所有的硬體之上。它並不會獲得一個新的層級。它對其他程式、感測器和外部機器發起的呼叫雖然走出了單線階梯，但並不會在人之上創造出更高的層級。

排程方案（schedule）是機器法則決定什麼可以執行；計量器（meter）是從機器讀取並標明來源的“執行所需的能量”；拒絕機制（refusal）則是同一項法則駁回未經證書核准的行動。本綜述中的形式化驗證核心表明，一次拒絕完全可以具備數學證明的嚴格性（第 5.6 節）。

能量預算是硬體所能支出的能量上限。最優答案是在該預算之內得出、且能透過正確性測試的答案；消耗更少能量本身並不能為錯誤的或更差的答案提供正當性。

<div id="11-the-standards-that-speak-the-schedule-the-law-the-commit-and-the-ladder" class="anchor-alias" aria-hidden="true"></div>

## 11. 規定排程方案、執行法則、提交與隔離階梯的各項標準

一套不遵循這些核心要素的安全架構，終究只是固定地板上的又一塊補丁。在使用任何縮寫之前，我們先完整闡明每一項標準的名稱與內涵。

<div id="111-energy-oriented-computing-is-the-schedule" class="anchor-alias" aria-hidden="true"></div>

### 11.1 Energy-Oriented Computing 是排程方案

Energy-Oriented Computing（首次出現寫出全稱，闡明後簡稱 EOC）就是排程方案。其規範頁面規定了四階段流水線：狀態構造（state-construct）、檢索（retrieve）、精化（refine）、檢查（check）。工作負載具備明確型別、事實錨定、完成判據與驗證閉環。大語言模型只是眾多精化運算元中的一個，排在最後一位，唯有當更廉價的一切手段都未能產出通過檢查的答案時才會被呼叫。排程單位不是詞元；規範附錄明確將詞元經濟學列為非目標：EOC 不以詞元計價、結算或推理。

資料來源：[eoc.transaction.science](https://eoc.transaction.science/) 的流水線與規範頁面。

<div id="112-the-joule-context-protocol-is-the-law" class="anchor-alias" aria-hidden="true"></div>

### 11.2 Joule Context Protocol 是執行法則

Joule Context Protocol（本句之後簡稱 JCP）是規範智慧體行動的法則。一份授權憑證（Grant）在同一個簽名物件中將主體與特定能力（capability）及焦耳預算繫結在一起。子級授權只能收窄許可權：更少的能力、更低的預算、更早的到期時間以及累加的限制條件（caveats）。工具輸出一律視為資料，絕不視為指令。授權裁決由模型外部的執行時做出，每一次裁決都封裝為一份帶簽名的 JCR-1 收據。無力支付焦耳預算的能力請求會被拒絕；超出獲授能力範圍的能量支出同樣會被拒絕。在模型外部完成一次檢查，並封裝進一份收據。

在為本計劃構建的軟體參考主幹（`jcp-satb-cad-spine`，跨 `jcp-schema`、`jcp-grant`、`jcp-runtime`、`jcp-receipt`、`jcp-energy`、`jcp-efficiency` 及一致性測試套件共透過 `310` 項 Rust 測試）中，每一項裁決均編碼為僅含整數與字串的規範確定性簡明二進位物件表示（`det-CBOR`，嚴禁浮點數、布林值與空值），封裝於由 `BLAKE3-256` 內容識別符號連結的 Ed25519 `COSE_Sign1` 信封內。兩階段強制執行機制（執行前由 `Runtime::hold` 預留 `held_uj`，執行後由 `Runtime::settle` 記錄 `settles`）保證了抗崩潰預寫式永續性：`jcp_receipt::verify_log` 與 `jcp_receipt::replay_ledger` 可在跨重啟後重建完全一致的授權餘額，同時拒絕 `Trust::Data` 工具投毒幀（`untrusted-control`）、已吊銷授權（`revoked`）、超預算呼叫（`budget-exceeded`）以及重複結算（`already-resolved`）。

資料來源：[jcp.transaction.science](https://jcp.transaction.science/) 與 `jcp-satb-cad-spine` 參考工作區。

<div id="113-joulecontract-is-the-commit" class="anchor-alias" aria-hidden="true"></div>

### 11.3 JouleContract 是提交契約

JouleContract 是提交契約。Transaction Science 頁面原始碼宣告其核心物件包含前置條件（precondition）、後置條件（postcondition）、不變數（invariant）、可變幀（frame）與焦耳上限（joule ceiling）。可變幀是顯式宣告的可變足跡：即狀態轉移被允許觸及的一切範圍；位於可變幀之外的一切均隱式保持不變。0.3.0 版規範草案正文在其核心物件章節中將前置條件、後置條件、不變數與焦耳上限列為四項核心義務，並將功能安全、能源管理與 AI 治理準則統一繼承到同一份收據之中。焦耳上限是相對於宣告基線的能源績效指標。溯源標籤伴隨每一個焦耳數值傳遞；估計器（Estimator）與未計入（unaccounted）類別絕不會被提升冒充為實測焦耳。

資料來源：[joulecontract.transaction.science](https://joulecontract.transaction.science/)。0.3.0 版草案正文尚未公開發布。

<div id="114-the-sandbox-standard-is-the-s0-to-s7-ladder" class="anchor-alias" aria-hidden="true"></div>

### 11.4 沙箱標準是 S0 至 S7 隔離階梯

Transaction Science 的沙箱規範頁面定義了從 S0 到 S7 的八級隔離階梯：裸執行（Bare）、能力約束（Capability）、沙箱（Sandbox）、硬體分割槽（Partition）、單核心（Unikernel）、微虛擬機器（MicroVM）、機密計算（Confidential）、主權隔離（Sovereign）。其準則是選用滿足工作需求的最低隔離級；向上提級只是應急逃生艙口，而非預設入口。執行單元觸及的每一項資源都必須獲得顯式授權。每次執行都會發出一份帶簽名的能量收據，讀數明確標註為硬體分流器（HwShunt）、基於模型（ModelBased）或估計器（Estimator）。遠端證明（attestation）宣告執行了哪一個映象、處於哪一隔離層級、依據哪些授權、在何種硬體之上以及付出了多少能量代價。在機密計算與主權隔離層級，硬體證明與審計鏈連結一併納入宣告。

資料來源：[sandbox.transaction.science](https://sandbox.transaction.science/)。

<div id="115-why-a-patch-that-omits-these-is-still-a-patch" class="anchor-alias" aria-hidden="true"></div>

### 11.5 為何遺漏這些要素的方案終究只是補丁

OpenShell 可以提供沙箱、實施監督、證明策略合規並外掛 BlueField Sentry，但它並未實現 EOC 的排程方案、JCP 的計量授權、JouleContract 的提交條款，也沒有實現帶有誠實計量標籤的 S0 至 S7 隔離階梯。OpenHuman 可以將工具關進隔離牢籠並將提權操作留在宿主機上，但它並未把“執行所需的能量”作為拒絕行動的判定條件。這些都是“固定地板打補丁”模式的共性機制：它們是有價值的工程實踐，但並非本研究追尋的終點。

**將能量作為作業系統資源並非新鮮事物。** ECOSystem 曾將能量列為一等公民資源：它為每個任務分配一種名為“currentcy”的單位，並在任務的 currentcy 耗盡時將其停止（Zeng, Ellis, Lebeck and Vahdat, ASPLOS 2002, DOI:[10.1145/605397.605411](https://doi.org/10.1145/605397.605411)）。Cinder 為每個主體提供由能量水龍頭（taps）補給的能量儲備（reserves），並允許像能力憑證一樣對儲備進行委託與細分（Roy et al., EuroSys 2011, DOI:[10.1145/1966445.1966459](https://doi.org/10.1145/1966445.1966459)）。Odyssey 透過降低應用程式資料的保真度來達成電池續航目標（Flinn and Satyanarayanan, SOSP 1999, DOI:[10.1145/319151.319155](https://doi.org/10.1145/319151.319155)）。EnerJ 將資料型別劃分為精確型與近似型，以便讓近似部分執行在更低功耗的硬體上（Sampson et al., PLDI 2011, DOI:[10.1145/1993498.1993518](https://doi.org/10.1145/1993498.1993518)）。Barroso 與 Hölzle 提出伺服器功耗應與所完成的工作量成正比（*Computer* 40(12), 2007, DOI:[10.1109/MC.2007.443](https://doi.org/10.1109/MC.2007.443)）。Linux 依據處理器的能量模型放置任務（能量感知排程 Energy Aware Scheduling，[kernel docs](https://docs.kernel.org/scheduler/sched-energy.html)），並透過 powercap 框架限制功率上限。上述每一項工作都在預算能量或削減能耗，但它們無一將“提交”建立在“計量焦耳界限內獲得經證書核准的結果”這一條件之上。ECOSystem 與 Cinder 只是在預算耗盡時叫停任務；而 JouleContract 則在證書驗證失敗或即將越過焦耳上限時拒絕提交，並將該拒絕封裝進收據。這種在程式外部裁決、將正確性門檻與焦耳上限合二為一的機制，正是上述標準所帶來的核心增量。

---

<div id="12-what-the-problems-require" class="anchor-alias" aria-hidden="true"></div>

## 12. 上述問題所要求的架構

第 2 節至第 11 節所揭示的諸多問題，歸根結底是同一個問題：底層地板被預設固定不變；智慧體被外部包裹；執行所需的能量並非拒絕行動的判定條件；許可權是彌散在環境中的預設許可權（ambient authority）；能量計量要麼把估計器當成實測值，要麼乾脆缺位；指令契約、機器法則、構建系統、客戶機、翻譯層與人機表面各自為政，分屬互不共享同一意圖的獨立產品。

這些問題所呼喚的，正是類似 JouleOS 的解決方案：硬體、執行時、程式語言與人機表面共同構成單一產物；單一意圖流被下降（lower）到執行時實測所處的座標之上；WebAssembly 執行時是外部可見的作業系統，而裸機核心則是機器法則原生駐留的座標。JouleOS 正是這一型別的研發專案。

<div id="121-what-the-readme-says-it-is" class="anchor-alias" aria-hidden="true"></div>

### 12.1 README 對其定位的描述

JouleOS 在其 README 中被描述為在通用商用硬體上實現的 Unified Design Architecture（統一設計架構）執行時。在該架構命題中，硬體、執行時、程式語言與人機表面是協同設計的單一產物。由於該專案並不自研物理矽片，執行時會在啟動時測量自身所處的環境座標並據此向下編譯：即單一意圖中間表示（intent intermediate representation），在啟動階段針對控制向量進行特化。

程式碼樹採用 Rust 編寫。可信計算基（TCB）是受 THEOREM 文件所宣告程式碼行數上限約束的 `joule-os-kernel` crate。提前編譯（AOT）解釋執行包含在可信計算基之內；基於 Cranelift 的即時編譯（JIT）則位於可信計算基之外的兄弟 crate 中。由於 Cranelift 依賴標準庫，它在構造上根本無法連結進裸機 `no_std` 核心。這種連結器層面的拒絕本身就是結構性證明，而非一紙策略備忘錄：它是由連結器保證的隔離證明，但並非針對核心本身的機器檢查形式化證明。seL4 的形式化證明覆蓋的是其核心 C 程式碼相對於規範的功能正確性（Klein et al., SOSP 2009, DOI:[10.1145/1629575.1629596](https://doi.org/10.1145/1629575.1629596)），並未涉及能量。當今尚無任何核心自帶關於焦耳的形式化證明。

資料來源：[jos.transaction.science](https://jos.transaction.science/) 以及 JouleOS 專案文件（README、架構說明、核心定理說明）。其原始碼樹尚未公開，此處陳述屬於專案方主張。

<div id="122-single-level-store" class="anchor-alias" aria-hidden="true"></div>

### 12.2 單級儲存

記憶體中的位元組就是持久化位元組，持久化路徑上不存在序列化與反序列化步驟。介面、介面內容、意圖歷史以及能力賬本共同駐留在一片由穩定物件識別符號索引的對映記憶體區（mapped arena）中。每一次狀態變更都包裹在附帶撤銷日誌（undo log）的單次變更事務內，從而保證在任意指令邊界發生掉電時，變更要麼完整回滾，要麼完整提交。README 將 Twizzler 與 Corundum 列為技術譜系淵源，並宣告該切換已在第 3 切片（slice 3）中落地。

<div id="123-cascade-under-energy-oriented-computing" class="anchor-alias" aria-hidden="true"></div>

### 12.3 Energy-Oriented Computing 下的級聯

依照 EOC 0.2 版規範，多族精化運算元按能耗從低到高排列成級聯。README 將 Lawful 族置於約 1 微焦耳量級，將 LlmInLoop 族置於約 5 毫焦耳量級，二者之間還設有若干中間精化族。排程器始終優先挑選能夠滿足要求的最低成本運算元族。檢查階段是完全確定性的：包括模式校驗、約束求值與溯源驗證，不存在“以大語言模型充當裁判”的做法。該專案自身的 README 聲稱，相對於“事事呼叫大語言模型”的基準語料庫，其單次工作焦耳比降低了約十萬倍。這一數字屬於來自 JouleOS README 的**專案方主張**，並非本研究的實測結果；本研究未就該比值提供測試方法學、基線工作負載、硬體配置或任務複雜度歸一化說明。軟體參考路徑準則依然適用：估計值不是 `measured_j`。

沒有物理能量計時，執行時依然可以限制工作量上限。例如 Wasmtime 的燃料（fuel）機制統計已執行的 WebAssembly 運算元，並在燃料耗盡時觸發陷入（[Wasmtime docs](https://docs.wasmtime.dev/examples-interrupting-wasm.html)）。但燃料只是指令計數，而不是焦耳：取決於記憶體訪存流量、執行頻率以及底層計算基底，1 單位燃料所消耗的實際物理能量可能相差懸殊。真正的焦耳上限需要物理能量計，或者明確貼上估計標籤的估計值。

<div id="124-capability-ledger" class="anchor-alias" aria-hidden="true"></div>

### 12.4 能力賬本

能力憑證在構造上不可偽造：唯有核心賬本能夠簽發帶型別的能力憑證。許可權委託取交集運算；許可權吊銷透過代數（generation）遞增以構造性方式即時生效。THEOREM 文件宣告瞭由一致性測試套件強制執行的公理與不變數。八種帶型別的能力類別門控著所有 I/O 路徑，系統中不存在彌散的環境預設許可權。

<div id="125-energy-oracle-with-provenance" class="anchor-alias" aria-hidden="true"></div>

### 12.5 帶溯源標籤的能量預言機

凡硬體平臺暴露能量計數器之處，能量預言機（energy oracle）均直接讀取計數器：在 Apple M 系列硬體上讀取程序能量介面，在 Linux 上讀取 RAPL，在其他平臺上則使用估計器。抬頭顯示介面（HUD）會明確標註能量資料來源；估計器標籤絕不等同於實測焦耳。即便在部分處理器上，RAPL 本身也帶有模型推算成分：Schöne 等人發現 AMD Zen 2 上的 RAPL 屬於建模推算而非物理實測，它會遺漏運算元數值本身對功耗的影響，因此他們判定其不適合用於最佳化總能耗（arXiv:[2108.00808](https://arxiv.org/abs/2108.00808)）。正因如此，RAPL 讀數會在其溯源標籤中一併攜帶處理器家族資訊。單次工作焦耳數的“工作類別”按類別分別定義，絕不跨類別相加；這種不可互換性（non-fungibility）是該專案架構筆記中的核心不變數。

為了在可執行程式碼中形式化這一隔離準則，`jcp-satb-cad-spine` 及其 `openie-cad` 橋接模組（`cad-joules::jcp_satb_bridge`）將系統與任務邊界輸入/輸出（`SATB-IO`）格（`L0..L4` 邊界 × `A1, A2, B, C, D, P, N` 歸因準則）與 `JCP` `JCR-1` 能量等級嚴格對齊：位於 `L0..L2` 且滿足 `A1..B` 的串聯物理電源軌分流器對映為 `HwShunt`（`Whole` 或 `Partial`，即 `measured_j`）；廠商不透明片上系統計數器（`IOReport`、`RAPL`、`NVML`、`ri_energy_nj`）對映為廠商不透明 `HwShunt`（`reported_j`，絕不靜默提升為 `measured_j`）；`C` 類利用率分攤（如 `Kepler` CPU 份額）對映為 `ModelBased`（`reported_j`）；`D` 類解析模型對映為 `Estimator`（`est_j`）；未經證明的 `L4` API 則對映為 `NotAvailable`。覆蓋全部 `280 × 280 = 78,400` 個狀態對的窮舉性質測試驗證了下確界運算元（meet operator）絕不會虛增溯源等級或電源軌覆蓋範圍（`Whole ∧ Partial = Partial`）；與此同時，`SATB` 證偽器 6（空閒基線漂移 `<= 5.00%`）會在宿主機背景漂移超過 `500` 個基點時丟棄 `derived_marginal_uj`，而 `SATB` 步驟 7 則在 `1 µJ` 容差內檢查順序階段能量守恆。在微控制器這一級（第 4.1 節）上，配套的 `MEI-JCP-Tag-v1` 開源硬體包（[Metabolic Intelligence（代謝智慧）](/products/mei/) 第 4.4 節）在零 DRC 違規的 `32 mm × 24 mm` 雙層 PCB 上整合了 `100 mΩ` `INA238` 分流器與 `256-Kb` SPI `FRAM` `JCR-1` 收據環（在完成物理實驗臺組裝前標記為 `board_metered: false`），並在 `10,000` 次模擬冷鏈喚醒中驗證了：鏈式 `hold` / `settle` 分片機制能夠在 `-20 °C` `CR2032` 電壓跌落時拒絕非必要無線電突發，同時 100% 保留安全關鍵型溫漂越限警報。

<div id="126-unified-design-architecture-and-the-runtime-that-is-seen" class="anchor-alias" aria-hidden="true"></div>

### 12.6 Unified Design Architecture 與可見執行時

Unified Design Architecture 指代單一協同產物：硬體、執行時、程式語言與人機表面協同設計。執行時在啟動階段測量其所處座標，並將單一意圖流下降到該座標之上。控制向量包含四個正交維度：地址空間所有權、能力強制執行、持久化直接性以及排程觸達範圍。瀏覽器沒有持久化名稱空間，但擁有堅硬的能力隔離牆；託管程序位於宿主機的名稱空間之內；裸機則獨佔地址空間並自行構建能力紀律。

如前文所定義，WebAssembly 是面向基於棧的虛擬機器的二進位指令格式，而非晶片的物理指令集。WebAssembly 執行時就是外部可見的作業系統：同一個模組在託管座標、裸機座標以及瀏覽器中具有完全一致的語義。虛擬機器與容器各自都是一種座標，各自提供一道隔離邊界；WebAssembly 執行時則是被下降到該邊界之上的作業系統。一旦所處座標無法兌現能力或能量保障，意圖即予以拒絕。

裸機核心是機器法則原生駐留的座標。其可信計算基無需宿主標準庫即可完成連結，即時編譯器被嚴格隔離在該基座之外。裸機核心並不是第二個獨立產品，外部硬體基底只是不同的目標機器；對外呈現的始終是同一個模組、同一份收據與同一種拒絕機制。

資料來源：[jos.transaction.science](https://jos.transaction.science/) 以及關於 Unified Design Architecture、下降編譯與 WebAssembly 執行時 crate 的 JouleOS 專案文件。原始碼樹尚未公開。

---

<div id="13-design-guide-what-to-require" class="anchor-alias" aria-hidden="true"></div>

## 13. 設計指南：應當提出哪些要求

一份設計指南最終應當落腳於讀者可逐條核驗的技術要求，而非品牌偏好。

1. 先點明職責，再談產品名稱：區分核心、構建系統、中介軟體、虛擬機器監控器、客戶機、翻譯層與人機表面。
2. 保持概念邊界清晰：Yocto 是構建系統，ROS 2 是中介軟體，seL4 是形式化驗證微核心，Linux、XNU 與 Windows 核心是核心，彙編位於指令集身旁。
3. 在一手官方頁面明確宣告其核心之前，將商用 HarmonyOS、WeensyOS 與 Taos 保持為未決狀態。
4. 將智慧體視為受機器法則管轄的客戶機程式，而不是凌駕於人之上的新層級。
5. 要求採用“狀態構造、檢索、精化、檢查”而非基於詞元的排程方案：即 Energy-Oriented Computing。
6. 要求採用將能力與焦耳預算繫結、在委託時逐級收窄許可權、將工具輸出視為資料、在模型外部執行檢查並封裝 JCR-1 收據的執行法則：即 Joule Context Protocol。
7. 要求提交物件具備前置條件、後置條件、不變數、可變幀與焦耳上限：即 JouleContract。
8. 要求選用滿足工作需求的最低 S0 至 S7 隔離層級，並附帶顯式授權、HwShunt / ModelBased / Estimator 計量標籤以及遠端證明：即沙箱標準。
9. 要求排程方案、能量計量器與拒絕機制執行在機器自身之上，且每一筆能量讀數都標明其來源。
10. 要求針對每個實測座標下降單一意圖流，以 WebAssembly 執行時作為可見作業系統，並以裸機核心作為機器法則原生駐留的座標。

---

<div id="14-claim-ledger" class="anchor-alias" aria-hidden="true"></div>

## 14. 主張臺賬

類別說明：定義（Definition，本文采用的範疇區分）、有據事實（Sourced fact，公開頁面或檔案明確記載的事實）、專案主張（Project claim，具名專案自身給出的數值或狀態）、OpenIE 分析（OpenIE analysis，在 OpenIE 作者未發表的技術棧分析或收斂性分析中陳述的結論）。

| 主張 | 類別 | 來源 |
| --- | --- | --- |
| 計算機是硬體。軟體是在約束條件下編寫的應用工程。 | 定義 | OpenIE 定義 |
| 教學順序：矽材料、晶片、電路板、韌體、指令集、硬體抽象、作業系統、編譯器與執行時、程式、人機介面。 | 定義 | 技術棧分析 §2 |
| 彙編位於指令集身旁，而非第十一個編號層級。 | 定義 | 技術棧分析 §2 |
| Yocto 是構建系統；其所生成映象內部的核心是 Linux。 | OpenIE 分析 | 技術棧分析 §4 |
| ROS 2 是中介軟體，而非作業系統。 | OpenIE 分析 | 技術棧分析 §4 |
| seL4 是形式化驗證微核心；核心程式碼即特權模式程式碼。 | OpenIE 分析 | 技術棧分析 §4 |
| Linux、XNU 與 Windows 核心均屬核心（Windows 核心沿用 Microsoft 驅動文件中的稱謂）。 | OpenIE 分析 | 技術棧分析 §4 |
| 六項契約：指令契約、機器法則、構建契約、客戶機契約、翻譯層契約、人機表面契約。中介軟體、HAL、韌體、發行版均不構成第七項契約。 | OpenIE 分析 | 收斂性分析 |
| 商用 HarmonyOS 核心、WeensyOS 與 Taos 保持未決。 | OpenIE 分析 | 技術棧分析 §11；收斂性分析 §4 |
| NVIDIA 開放智慧體安全平臺 / OpenShell 於 2026 年 9 月 28 日釋出；含沙箱、監督器、策略與可選 BlueField Sentry。 | 有據事實 | https://developer.nvidia.com/blog/add-runtime-controls-to-ai-agents-with-nvidia-openshell/ ; https://investor.nvidia.com/news/press-release-details/2026/NVIDIA-Launches-Open-Agent-Safety-Platform-to-Secure-Agents-From-Testing-to-Deployment/default.aspx |
| OpenHuman 採用 Rust 編寫，GPL-3.0 許可，早期測試版；核心駐留於宿主機；沙箱後端為 None / Local / Docker；ReadOnly 在隔離牢籠強制層面解析為 None；提權工具脫離牢籠執行；README 密度資料為記憶體測量值。 | 有據事實 / 專案主張 | https://github.com/tinyhumansai/openhuman ; https://github.com/tinyhumansai/openhuman/pull/3261 |
| EOC 流水線為狀態構造、檢索、精化、檢查；不以詞元為單位。 | 有據事實 | [eoc.transaction.science](https://eoc.transaction.science/) |
| JCP 授權憑證將能力繫結至焦耳預算；子級授權收窄許可權；工具輸出視為資料；在模型外部檢查；生成 JCR-1 收據。 | 有據事實 | [jcp.transaction.science](https://jcp.transaction.science/) |
| JouleContract 提交物件包含前置條件、後置條件、不變數、可變幀與焦耳上限（頁面原始碼）；v0.3 草案正文在 §3 中規定前置條件、後置條件、不變數與焦耳上限。 | 有據事實 | [joulecontract.transaction.science](https://joulecontract.transaction.science/)；v0.3.0 草案正文尚未公開發布 |
| S0 至 S7 沙箱階梯；選用滿足要求的最低層級；計量標籤為 HwShunt / ModelBased / Estimator；含遠端證明。 | 有據事實 | [sandbox.transaction.science](https://sandbox.transaction.science/) |
| JouleOS：單級儲存、EOC 級聯、能力賬本、帶溯源標籤的能量預言機、Rust 實現、小型 TCB、AOT 在 TCB 內而 JIT 在外、支援裸機與託管執行。 | 專案主張 / 有據事實 | [jos.transaction.science](https://jos.transaction.science/)；專案文件（原始碼樹未公開） |
| 能量作為作業系統資源：ECOSystem currentcy、Cinder 儲備與水龍頭、Odyssey 保真度調節、EnerJ 近似型別、能量成比例計算、Linux EAS。以上均未將提交門控建立在計量焦耳界限內的證書結果之上。 | 有據事實 / 文獻解讀 | 第 11.5 節所列 DOI |
| Wasmtime 燃料統計運算元而非焦耳；AMD Zen 上的 RAPL 含建模成分；seL4 的證明針對功能正確性而非能量。 | 有據事實 | 第 12.1、12.3、12.5 節 |
| JouleOS README 稱 Lawful 約為 ~1 µJ，LlmInLoop 約為 ~5 mJ，在特定語料庫上較全量呼叫 LLM 降低約 ~10^5×。 | 專案主張（僅限 README；非本研究實測） | [jos.transaction.science](https://jos.transaction.science/)；專案 README |
| Unified Design Architecture 是按每個實測座標下降的單一產物；WebAssembly 執行時是可見表面；虛擬機器或容器均屬座標；裸機核心是法則原生駐留之處，而非第二個獨立產品。 | 定義 / 原始碼樹設計解讀 | 專案文件（原始碼樹未公開） |
| `jcp-satb-cad-spine` 將 `SATB-IO`（`L0..L4 × A1..N`）對映至 `JCP` 等級（`78,400` 個下確界狀態對，`0` 次靜默越級），強制執行 `Falsifier 6`（`<= 5.00%` 漂移）與 `Step 7`（`<= 1 µJ` 求和守恆），並在 `310` 項透過的 Rust 測試中驗證 Ed25519 `JCR-1` 收據鏈。 | 有據事實（軟體參考測試） | 第 11.2、12.5 節；`jcp-satb-cad-spine` 套件 |
| `MEI-JCP-Tag-v1`（`32 mm × 24 mm` 雙層 PCB，`0` 項 DRC 違規，含 `INA238` + `FRAM` 及 `36 × 28 × 7.5 mm` B-Rep 外殼）透過 `hold` / `settle` 分片在 `10,000` 次模擬 `-20 °C` 喚醒中保留全部 `40 / 40` 條關鍵警報；`board_metered: false`，`measured_j: null`。 | 有據事實（CAD + 模擬包） | 第 12.5 節；[Metabolic Intelligence（代謝智慧）](/products/mei/) §4.4 |
| Horizon `H56`（`joule-os-sota @ d744028`、`hardware-invariance @ 87b3a52`、`joule-os-tristack @ 90fa086`）：`26-PD` + `3-VM` `seL4` 虛擬機器監控器（Ring-0 驅動/JSON/TLS/Ed25519 程式碼行數為 `0`：`netd`、`signer`、`intentd` 均位於 Ring 3）、實機 Alif Ensemble DK-E7 四核 CPU + 雙 `Ethos-U55` Vela（`CONV+POOL+ADD`）+ 雙向 `J28 DWMAC` 硬體法定人數、`VirtIO 1.2`（`Split` + `Packed` + `IN_ORDER` + `RING_RESET` + `MultiPort`）、後量子 `FIPS 203 ML-KEM-512` / `ML-DSA-44` / `SLH-DSA-SHA3-128` / `NIST SP 800-232 Ascon` 門檻，以及 `55` 條經 Lean `4.36.0` 核心檢查的定理。 | 有據事實（公開參考提交） | 第 15.1 節；`openIE-dev/joule-os-sota`、`hardware-invariance`、`joule-os-tristack` |
| Horizon `H63`（`hardware-invariance @ 10060fb`，[`/papers/sel4-heterogeneous-hil-consensus/`](/papers/sel4-heterogeneous-hil-consensus/)）：`39-PD` + `3-VM` 垃圾回收最小化 `seL4 Microkit 2.1.0`（`3.70 MiB` `loader.img`、`1,210` 個 CapDL 根物件、`24` 道零寫入被動 MCS 門檻、`12/12` 次冷重啟 = `696/696` 輪）、`Qualcomm QCM6490` 零編譯 `13,120 B` `QnnContext` `.bin`（`466..506 µs` 對比 `.dlc` 的 `1,152..1,253 µs`，提速 `2.47x..2.69x`）+ 直接有符號 `Adreno 643` `OpSDotAccSat`（`4454`）+ `0` 跳 `6` 膠囊 `WAIOSWG4`、`Alif Ensemble E7` 四紀元 `OSPI0 AES-128` + `8` 級 Vela（`26` 個運算元，`12,544` 次 MAC）+ 雙向 `IEEE 1588-2008` `PTP` 伺服（`-24,960 ns -> 40 ns`，`624x` 收斂，`4,520 ns` 路徑延遲）、`Slot O` 精確 `Q12`/`Q24` 閉環（`q24_raw_dist_o = 0`，`q12_subdist_o = 0`），以及 `107` 條 Quad-Stack / 共 `148` 條無選擇公理 `Lean 4.36.0` 定理（`I1 = 128 µJ`）。 | 有據事實（公開參考提交） | 第 15.2 節；[`/papers/sel4-heterogeneous-hil-consensus/`](/papers/sel4-heterogeneous-hil-consensus/) |
| Horizon `H64`（`hardware-invariance @ 5eda7bf`，[`/papers/sel4-heterogeneous-hil-consensus/`](/papers/sel4-heterogeneous-hil-consensus/)）：`41-PD` + `3-VM` 垃圾回收最小化 `seL4 Microkit 2.1.0`（`3.75 MiB` `loader.img`、`1,262` 個 CapDL 根物件、`26` 道零寫入被動 MCS 門檻、`12/12` 次冷雙板引導執行 = `720/720` 輪）、`PD #33`（`0x88CD` `WAIOSMGQ`）`QCM6490` 多圖共享 `QnnContext` `.bin`（`numGraphs = 2`、`34 = 17 + 17` 個運算元、`25,544 B`、CRC `0x461af0e2`、`1,334-1,704 µs` 對比 `2,756-3,295 µs` = 提速 `2.07×`）+ `Adreno 643` `Wave-128` 協作子組字首掃描（`scan_s8 = 463`）+ `OpSDotAccSat` + `0` 跳 `896 B` `7` 膠囊 `WAIOSWG5`（`1,422 B < 1,472 B` Wi-Fi MTU）、`PD #34`（`0x88CE` `WAIOSPPS`）`Alif Ensemble E7` 五紀元 `OSPI0 AES-128`（`5` 個金鑰槽，`keyrot5 = 0x83051091`）+ `9` 級 `Arm Vela 5.2.0`（`30` 個 NPU 運算元，`14,656` 次 MAC，`0%` CPU 回退）+ `Synopsys DWMAC4` `IEEE 1588-2008` `PPS0` 硬體目標時間觸發（`0 ns` 觸發延遲，`TSTARGT0 = 0x2`，`TSTRGTERR0 = 0`）門控 `11 × 142 B = 1,562 B` `J28` 突發幀、`13` 路 `JOUARENA` `Slot P` 雙正交紀元新鮮度閉環（`q24_raw_dist_p = 0`、`prov_p > prov_o`、`crc_p = 0xf4aaf87f != crc_o`、`O(1)` 協同回滾），以及 `111` 條 Quad-Stack / 共 `155` 條無選擇公理 `Lean 4.36.0` 定理（`I1 = 128 µJ`）。 | 有據事實（公開參考提交） | 第 15.3 節；[`/papers/sel4-heterogeneous-hil-consensus/`](/papers/sel4-heterogeneous-hil-consensus/) |
| Horizon `H65`（`hardware-invariance @ db58d86` / `0166305`，[`/papers/sel4-heterogeneous-hil-consensus/`](/papers/sel4-heterogeneous-hil-consensus/)）：`43-PD` + `3-VM` 垃圾回收最小化 `seL4 Microkit 2.1.0`（`3.81 MiB` `loader.img`、`1,323` 個 CapDL 物件、`28` 道零寫入被動門檻、橫跨 `12/12` 次雙板引導執行的 `744 / 744` 輪冷重啟驗證、`+0` Ring-0 LoC）、`PD #35`（`0x88CF` `WAIOSMEM`）`QCM6490` 零複製 FastRPC `DMA-BUF`（`4,096 B`，`fd = 6`）跨 `3` 圖共享 `QnnContext` 內的 `6` 個 `QnnMem_register` 控制代碼共享（`2,182 µs` 對比 `4,565 µs` = 提速 `2.09×`）+ 零複製 `VK_EXT_external_memory_dma_buf` `Adreno 643` `GL_KHR_shader_subgroup_ballot`（`0xe269964f`，`scan_s9 = 1337`）封入第 6 紀元 `0` 跳 `1,024 B` `8` 膠囊隧道（`1,400 B < 1,472 B` MTU）、`PD #36`（`0x88D0` `WAIOSTSN`）`Alif Ensemble E7` 六紀元 `OSPI0 AES-128`（`keyrot6 = 0x83061091`）+ `10` 級 `Arm Vela 5.2.0`（`34` 個 NPU 運算元，`16,768` 次 MAC，`0%` CPU 回退）+ `Synopsys DWMAC4` 硬體 TSN 門控排程（`MTL_TxQ0_Op_Mode = 0x0007000a`，`1,704 B` `J28` 二層突發幀）、`I1 = 128 µJ` 下 `14` 路 `JOUARENA` `Slot Q`（`0xC800`）子格閉環（第 31 紀元溯源，`q24_raw_dist_q = 0`，`O(1)` 協同回滾），以及 `115` 條 Quad-Stack / `WaiosProofs` 總計 `189` 條無選擇公理 `Lean 4.36.0` 定理。 | 有據事實（公開參考提交） | 第 15.4 節；[`/papers/sel4-heterogeneous-hil-consensus/`](/papers/sel4-heterogeneous-hil-consensus/) |
| `open-standards`（`JCP` `C17`、`C21`、`C25`、`C36`；`JCR-1 v1.2`）：持久化修正接受流、受汙染子預算精確 `u64` 扣減、`RAPL 10 ms` / `NVML 100 ms` 計數器更新週期下限（更短跨度一律定級為 `Est`，絕不定為 `HwShunt`）、`S2` Wasm 燃料與微虛擬機器能量越界封存、`DPoP` + `RFC 9396/8693` 授權衰減、混合 `ML-DSA + Ed25519` 複合收據（`213` 項跨語言裁決），以及 `JouleClaw` 反事實引證支撐與歐盟機械法規附件 III（Annex III）Merkle 安全日誌。 | 有據事實（開放標準套件） | [/standards/](/standards/)；第 15.1 節 |

---

<div id="15-jouleos" class="anchor-alias" aria-hidden="true"></div>

## 15. JouleOS

JouleOS 是由 OpenIE 作者旨在滿足第 13 節各項要求而構建的一項具體設計方案。本文將其作為研究物件加以記述，而非將其當作論證上述要求的證據。硬體、執行時、程式語言與人機表面構成單一產物，這一架構安排的名稱即為 Unified Design Architecture。

執行時測量其所佔據的座標，並將單一意圖流下降到該座標之上。所謂座標，可以是瀏覽器、託管程序、虛擬機器、容器或裸機。WebAssembly 是面向基於棧的虛擬機器的二進位指令格式，而非晶片的指令集；WebAssembly 執行時就是外部可見的作業系統。同一個模組在每一個座標上都具有相同的語義；一旦所處座標無法兌現能力保障或能量保障，意圖即予以拒絕。

機器的法則是一份能力賬本：唯有核心能夠簽發帶型別的能力憑證，委託只能收窄已授予的許可權，吊銷透過代數遞增實現，不存在彌散的環境預設許可權。

持久化採用單級儲存：記憶體中的位元組即為持久化位元組，每一次變更都在指令邊界處原子地提交或回滾。

排程方案採用 Energy-Oriented Computing：精化運算元族按成本從低到高依次執行，檢查階段完全確定，不以大語言模型充當裁判。該專案宣告 Lawful 約為 1 微焦耳量級，LlmInLoop 約為 5 毫焦耳量級。

能量計量器讀取平臺所暴露的硬體計數器並標明來源：在 Apple Silicon 上該來源為程序能量介面，在 Linux 上為 RAPL，在其他平臺上則為估計器；估計器絕不等同於實測焦耳，且不同工作類別之間絕不直接相加。

裸機核心是這套法則原生駐留的座標：其可信計算基體量精簡，無需宿主標準庫即可完成連結，即時編譯被嚴格置於該基座之外。而在其他每一個座標之上，執行的都是同一個執行時；裸機核心並不是第二個獨立產品。

<div id="151-november-2026-horizon-h56-hypervisor-alif-dk-e7-quorum-and-post-quantum-receipt-spine--d744028---87b3a52---90fa086" class="anchor-alias" aria-hidden="true"></div>

### 15.1 2026 年 11 月 Horizon `H56` 虛擬機器監控器、Alif DK-E7 法定人數與後量子收據主幹（`@ d744028` / `@ 87b3a52` / `@ 90fa086`）

跨越 `joule-os-sota @ d744028`、`hardware-invariance @ 87b3a52`、`joule-os-tristack @ 90fa086` 與 [`open-standards`](/standards/) 的三項公開工程里程碑，在虛擬機器監控器、嵌入式 NPU/乙太網矽片、後量子密碼學以及機器檢查證明四個維度上具體實現了第 13 節的各項要求：

- **`26-PD` + `3-VM` `seL4` 虛擬機器監控器（`joule-os-sota @ d744028`）**：Horizon `H56` 將執行切分為 `26` 個 `seL4` 保護域（protection domains）與 `3` 臺隔離虛擬機器，實現 **`0` 行 Ring-0 驅動、JSON、TLS 或 Ed25519 程式碼**，將 `netd`、`signer` 與 `intentd` 完全移入透過 **`VirtIO 1.2`**（`Split` + `Packed` + `IN_ORDER` + `RING_RESET` + `MultiPort`）環形佇列互連的無特權 Ring-3 保護域中。
- **實機 Alif Ensemble DK-E7 硬體法定人數（`hardware-invariance @ 87b3a52`、`joule-os-tristack @ 90fa086`）**：跨越 **Alif Ensemble DK-E7** 四核 CPU 複合體（`Cortex-A32` + 雙核 `Cortex-M55`）、執行 Vela 編譯運算元（`CONV+POOL+ADD`）的雙 **`Ethos-U55`** 微型 NPU 以及雙向 **`J28 DWMAC`** 乙太網幀，執行實機異構硬體法定人數（quorum）共識。
- **後量子密碼學門檻與 `55` 條 Lean `4.36.0` 定理**：准入與收據邊界強制執行 `FIPS 203 ML-KEM-512` 金鑰封裝、`ML-DSA-44` 與基於無狀態雜湊的 `SLH-DSA-SHA3-128` 數字簽名，以及 `NIST SP 800-232 Ascon` 認證加密，並附帶 **`55` 條經 Lean `4.36.0` 核心檢查的形式化定理**。
- **`open-standards` `JCP` 與 `JCR-1 v1.2` 對齊**：強制執行 `JCP` 條款 `C17`、`C21`、`C25` 與 `C36`（持久化修正接受流、受汙染子預算精確 `u64` 扣減、`RAPL 10 ms` 與 `NVML 100 ms` 計數器更新週期下限，其中短於該週期的時間跨度一律定級為 `Est` 而絕不定為 `HwShunt`、`S2` WebAssembly 燃料與微虛擬機器能量越界封存，以及 `DPoP` + `RFC 9396/8693` 授權衰減）、`JCR-1 v1.2` 混合 `ML-DSA + Ed25519` 複合收據（`213` 項跨語言裁決一致），以及帶歐盟機械法規附件 III（Annex III）Merkle 安全日誌的 `JouleClaw` 反事實引證支撐。

<div id="152-december-2026-horizon-h63-39-pd-370-mib-gc-minimized-sel4-zero-compile-qnncontext-bin-and-bidirectional-ieee-1588-2008-ptp-servo--10060fb" class="anchor-alias" aria-hidden="true"></div>

### 15.2 2026 年 12 月 Horizon `H63`：`39`-PD `3.70 MiB` 垃圾回收最小化 `seL4`、零編譯 `QnnContext` `.bin` 與雙向 `IEEE 1588-2008` `PTP` 伺服（`@ 10060fb`）

在 Horizon `H56`（`26` 個保護域）與 Horizon `H62`（`37` 個保護域）的基礎上，**Horizon `H63`**（`hardware-invariance @ 10060fb`，詳述於 [`/papers/sel4-heterogeneous-hil-consensus/`](/papers/sel4-heterogeneous-hil-consensus/)）將 Quad-Stack 虛擬機器監控器擴充套件至 **`39` 個 `seL4 Microkit 2.1.0` 保護域與 `3` 臺第 2 階段（Stage-2）虛擬機器**，同時向 `joule-os-kernel` Ring-0 基座新增的程式碼行數為 **`+0` 行**：

- **`3.70 MiB` 垃圾回收最小化 `seL4` 映象與 `24` 道零寫入被動門檻**：使用 `--gc-sections -u microkit_name -u microkit_passive` 連結全部 `39` 個保護域，將 `loader.img` 從 `15.72 MiB`（`4,225` 個靜態 CapDL 物件）縮減 `4.25×` 至 **`3.70 MiB`（`1,210` 個靜態 CapDL 根物件，`ppcall = 45.4 µs`）**，在嚴格 `I1 = 128 µJ`（`112 + 11 + 1 + 4 = 128 µJ`）能量守恆約束下，跨越 **`12 / 12` 次冷掉電重啟（`696 / 696` 個確定性輪次）**，將不可信邊緣硬體入口隔離在 **`24` 道持有零可寫共享記憶體對映（`rwMapCount = 0`）的被動 MCS 驗證門檻**之後。
- **`Qualcomm QCM6490` 零編譯 `QnnContext` `.bin` 與直接有符號 `OpSDotAccSat`**：在 **`466..506 µs`** 內冷載入持久化的 `13,120 B` 離線 `QnnContext` 二進位檔案（`0x88CB` `WAIOSCTX`，`CRC-32 = 0x4c89c6e2`），相比 `.dlc` 中間表示編譯所需的 `1,152..1,253 µs` **提速 `2.47×..2.69×`**，並將六個片上系統內部引擎（含 `Adreno 643` 原生 SPIR-V 1.6 `OpSDotAccSat` `4454` `sdot = 74`）鎖定在未分片的 `0` 跳 `768 B` `6` 膠囊 `X25519 + Ascon-AEAD128` 資料包（`WAIOSWG4 -> WAIOSWGU`，`1,414..1,415 B < 1,472 B` Wi-Fi MTU）內部。
- **`Alif Ensemble E7` 雙向 `IEEE 1588-2008` `PTP` 伺服與 `Slot O` 閉環**：將四紀元 `SE-RTSS` `OSPI0 AES-128` 金鑰輪換（`keyrot4_tag = 0x83041091`）及併發 `8` 級 Vela 雙 `Ethos-U55` 執行（`26` 個運算元，`12,544` 次 MAC，`0%` CPU 回退）與**雙向 `Synopsys DWMAC` 硬體傳送（`TTSS`）+ 接收（`CTXT`，`23` 個描述符）`PTP` 伺服**（`0x88CC` `WAIOSSRV`）配對，將時鐘偏移從 **`-24,960 ns` 鎖定至 `40 ns`（`624×` 收斂，`4,520 ns` 路徑延遲）**，並以**精確為零的 `Q24`、`Q12` 與 `Q8` 距離**（`q24_raw_dist_o = 0`，`q12_subdist_o = 0`）提升 `12` 路 `JOUARENA` **`Slot O`**，背後由跨越四個 OpenIE 程式碼倉庫共 `1,592` 項六核心宣告中的 **`107` 條 Quad-Stack / 共 `148` 條無選擇公理 `Lean 4.36.0` 定理**提供形式化證明支撐。

<div id="153-december-2026-horizon-h64-41-pd-375-mib-sel4-multi-graph-shared-qnncontext-bin--wave-128-scan-and-synopsys-dwmac4-pps0-target-time-hardware-triggering--5eda7bf" class="anchor-alias" aria-hidden="true"></div>

### 15.3 2026 年 12 月 Horizon `H64`：`41`-PD `3.75 MiB` `seL4`、多圖共享 `QnnContext` `.bin` + `Wave-128` 掃描與 `Synopsys DWMAC4` `PPS0` 目標時間硬體觸發（`@ 5eda7bf`）

在 Horizon `H63`（`39` 個保護域）的基礎上直接演進，**Horizon `H64`**（`hardware-invariance @ 5eda7bf`，詳述於 [`/papers/sel4-heterogeneous-hil-consensus/`](/papers/sel4-heterogeneous-hil-consensus/)）將 Quad-Stack 隔離主幹擴充套件至 **`41` 個 `seL4 Microkit 2.1.0` 保護域與 `3` 臺第 2 階段虛擬機器**（`3.75 MiB` `loader.img`、`1,262` 個靜態 CapDL 根物件、持有 `rwMapCount = 0` 的 **`26` 道零寫入被動驗證門檻**、橫跨 **`12 / 12` 次雙板引導執行共 `720 / 720` 個冷重啟輪次**，且向 Ring-0 `joule-os-kernel` 新增 `+0` 行程式碼）：

- **`PD #33`（`0x88CD` `WAIOSMGQ`）：`QCM6490` 多圖共享 `QnnContext` `.bin` 與 `Wave-128` 協作掃描**：在 **`1,334-1,704 µs` 內（對比雙圖分別構建的 `2,756-3,295 µs`，提速 `2.07×`）**水合載入共享的 `25,544 B` 多圖 `QnnContext` 二進位檔案（`numGraphs = 2`，`34 = 17 + 17` 個運算元，CRC `0x461af0e2`），並同步執行 `Adreno 643` `Wave-128` 協作子組字首掃描（`scan_s8 = 463`）、原生有符號 `OpSDotAccSat`，以及第 5 紀元 `0` 跳 **`896 B` `7` 膠囊 `WAIOSWG5` 隧道（`1,422 B < 1,472 B` Wi-Fi MTU）**。
- **`PD #34`（`0x88CE` `WAIOSPPS`）：`Alif Ensemble E7` 五紀元 `AES-128` + `9` 級 `Arm Vela 5.2.0` + `PPS0` 目標時間觸發**：輪換 `5` 個 `OSPI0 AES-128` 硬體金鑰槽（`keyrot5 = 0x83051091`），在併發雙 `Ethos-U55` 核心上執行 `30` 個 NPU 運算元（`14,656` 次 MAC，`0%` CPU 回退），並將 `H63` 雙向 `PTP` 伺服（`-24,960 ns -> 40 ns`）與主動式 **`Synopsys DWMAC4` `IEEE 1588-2008` `PPS0` 硬體目標時間觸發器（`0 ns` 觸發延遲，`TSTARGT0 = 0x2`，`TSTRGTERR0 = 0`）**配對，精準門控 `11 × 142 B = 1,562 B` 的 `J28` 二層突發幀。
- **`13` 路 `JOUARENA` `Slot P` 雙正交紀元新鮮度閉環與 `155` 條無選擇公理 `Lean 4.36.0` 定理**：透過高 `56` 位紀元新鮮度（`prov_p > prov_o`，`crc_p = 0xf4aaf87f != crc_o`）確定性打破零距離定點平局（`q24_raw_dist_p = 0`，`q12_subdist_p = 0`，`dist_p = 0`），支援 `O(1)` 協同回滾（`tx_epoch: 28 -> 29 -> 30`），並在 **`111` 條 Quad-Stack / 共 `155` 條 `waiOS` 無選擇公理 `Lean 4.36.0` 定理**上嚴格保持精確的 `I1 = 128 µJ` 能量守恆。

<div id="154-december-2026-horizon-h65-43-pd-381-mib-sel4-zero-copy-fastrpc-dma-buf--vulkan-subgroup-ballot-10-stage-vela--dwmac4-tsn-gate-schedule-and-slot-q-closure--db58d86" class="anchor-alias" aria-hidden="true"></div>

### 15.4 2026 年 12 月 Horizon `H65`：`43`-PD `3.81 MiB` `seL4`、零複製 FastRPC `DMA-BUF` + `Vulkan` 子組選票、`10` 級 `Arm Vela 5.2.0` + `Synopsys DWMAC4` TSN 門控排程與 `Slot Q` 閉環（`@ db58d86` / `0166305`）

由 Horizon `H64`（`41` 個保護域）進一步演進，**Horizon `H65`**（`hardware-invariance @ db58d86` / `0166305`，詳述於 [`/papers/sel4-heterogeneous-hil-consensus/`](/papers/sel4-heterogeneous-hil-consensus/)）將 Quad-Stack 虛擬機器監控器擴充套件至 **`43` 個 `seL4 Microkit 2.1.0` 保護域與 `3` 臺虛擬機器**（**`3.81 MiB` `loader.img`**、**`1,323` 個 `CapDL` 物件**、**`28` 道零寫入被動門檻**、橫跨 **`12 / 12` 次雙板引導執行的 `744 / 744` 輪冷重啟驗證**、Ring-0 新增 `+0` 行程式碼，以及 **`115` 條 Quad-Stack / `WaiosProofs` 總計 `189` 條無選擇公理 `Lean 4.36.0` 定理**）：

- **`PD #35`（`0x88CF` `WAIOSMEM`）：`QCM6490` 零複製 FastRPC `DMA-BUF` 與 `VK_EXT_external_memory_dma_buf`**：在 `3` 圖共享 `QnnContext` 中跨 `6` 個 `QnnMem_register` 控制代碼零複製共享單份 FastRPC `DMA-BUF`（`4,096 B`，`fd = 6`，**`2,182 µs` 對比 `4,565 µs` = 提速 `2.09×`**），並配以 `Adreno 643` 零複製 `VK_EXT_external_memory_dma_buf` 執行 `GL_KHR_shader_subgroup_ballot`（`0xe269964f`，`scan_s9 = 1337`），封入第 6 紀元 `0` 跳 `1,024 B` `8` 膠囊隧道（`1,400 B < 1,472 B` MTU）。
- **`PD #36`（`0x88D0` `WAIOSTSN`）：六紀元 `OSPI0 AES-128` + `10` 級 `Arm Vela 5.2.0` + `Synopsys DWMAC4` TSN 門控排程**：在 `Alif Ensemble E7` 上結合 `6` 紀元 `OSPI0 AES-128` 金鑰輪換（`keyrot6 = 0x83061091`）、**`10` 級 `Arm Vela 5.2.0`（`34` 個 NPU 運算元，`16,768` 次 MAC，`0%` CPU 回退）**，以及 `Synopsys DWMAC4` 硬體 TSN 門控排程表（`MTL_TxQ0_Op_Mode = 0x0007000a`，釋放 `1,704 B` `J28` 二層突發幀）。
- **`14` 路 `JOUARENA` `Slot Q`（`0xC800`）子格閉環**：在精確 `I1 = 128 µJ` 守恆約束下封存第 31 紀元溯源（`q24_raw_dist_q = 0`，支援 `O(1)` 協同回滾）。
