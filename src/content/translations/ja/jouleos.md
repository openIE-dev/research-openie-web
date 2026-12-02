---
title: "JouleOSの探求"
deck: "オペレーティングシステム、命令セット、およびエージェント・サンドボックスが今日どのように構成されているかを精査し、エネルギー予算のもとでエージェントをスケジュール・計量・拒否するために計算機が満たすべき要件を示すとともに、Horizon H65（@ db58d86）43-PD + 3-VM seL4 Microkit 2.1.0 実装（3.81 MiB、ゼロ書込みパッシブゲート28個、コールド再起動744/744ラウンド、選択公理フリー Lean 4.36.0 定理 Quad-Stack 115個 / 合計189個）を記録する。"
lang: "ja"
source: "jouleos"
complete: true
---

<div id="the-search-for-jouleos" class="anchor-alias" aria-hidden="true"></div>

<div id="abstract" class="anchor-alias" aria-hidden="true"></div>

## 要旨

本研究は、カーネル、ビルド、ゲスト、および命令セットが今日どのように構成されているかを精査し、それらのいずれもエネルギーをエージェントの行動の条件としていないことを示したうえで、それを実現する計算機が満たすべき検証可能な要件を列挙し、第15節にて **Horizon `H65`（`@ db58d86` / `0166305`）** までの JouleOS の実測到達点（`3.81 MiB` `43`-PD + `3`-VM `seL4 Microkit 2.1.0`、`1,323` CapDLオブジェクト、ゼロ書込みパッシブゲート `28` 個、`12 / 12` 回のデュアルブート実行にわたる `744 / 744` コールドリブート・ラウンド、および `I1 = 128 µJ` 下の選択公理フリー `Lean 4.36.0` 定理 Quad-Stack `115` 個 / `WaiosProofs` 合計 `189` 個）を記述する。

**平易な言葉で**

1. 今日のコンピュータは多くの独立した層を積み重ねており、AIエージェントはその下にあるものを変えないまま最上部に追加されている。
2. それらの層のいずれも、エージェントが行動する前に、その行動がどれだけのエネルギーを消費するか、あるいはそれが許可されているかを問わない。
3. エージェントのために構築された計算機は、エネルギーを測定し、各エージェントに厳格な予算を与え、それに違反するいかなる行動も拒否すべきである。

コンピュータとはハードウェアである。ソフトウェアとは、制約のもとでそのハードウェアのために書かれた応用工学である。

---

<div id="1-what-this-study-is" class="anchor-alias" aria-hidden="true"></div>

## 1. 本研究の位置づけ

本研究は、既存の計算ファブリックと、そのために書かれたソフトウェアについての記述である。そのファブリックとそのソフトウェアが抱える問題こそが核心である。法のもとでエージェントをスケジュールし、計量し、拒否する計算機は、今日構成されているままのスタック上には存在しない。それらの問題が突きつける必要性は、JouleOSの類に属する解決策である。ただし本研究は、そのプロジェクトの設計文書ではない。

本研究は、セキュアな計算が今日どのように構成されているかのレビューであり、エージェントを法のもとでスケジュールし、計量し、拒否するために計算機が語らなければならない契約についての設計指針である。カーネルの順位付けではなく、グリーン・コンピューティングに関するスローガンでもない。

本稿全体を通じて用いる順序付け規則をここで一度だけ述べておく。タスクの正当性テストに合格するシステムの間では、システムは完了までのエネルギー（ジュール単位）によって順序付けられる。レイテンシ、トークン数、およびベンチマーク・スコアは、ある行動が許可されるか否かを決定する単位ではない。

<div id="terms-used-here" class="anchor-alias" aria-hidden="true"></div>

### 本稿で用いる用語

ソフトウェア参照実装とは、ボード合成やパッケージ電力計測を伴わずに研究上の主張を検証するソフトウェア経路を指す。情報の価値とは、意思決定の前にある量を観測することによって得られる決定利得の期待増分である（R. A. Howard, "Information Value Theory," IEEE Transactions on Systems Science and Cybernetics 2(1), 1966, doi:10.1109/TSSC.1966.300074）。記述がOpenIE著者らの未公開分析に依拠する箇所では、本文中でその旨を明記する。それは定義または読解であり、非公開経路による証明ではない。

教育上の順序と6つの契約は、いかなる到達点の名も付けられる前に作成されたOpenIE著者らの未公開スタック分析に由来する。具体的な名称を持つあらゆるシステムの位置づけは、登場箇所で引用する各システム自身の公開ページに依拠している。

スケジュール、法、コミット、および隔離ラダーを定める標準群は、transaction.science上の公開ドラフト仕様である：[eoc.transaction.science](https://eoc.transaction.science/)、[jcp.transaction.science](https://jcp.transaction.science/)、[joulecontract.transaction.science](https://joulecontract.transaction.science/)、および [sandbox.transaction.science](https://sandbox.transaction.science/)。JouleOSの名は、諸問題が要求する回答がその種の解決策である箇所においてのみ挙げられる。

---

<div id="2-the-view-that-assumes-the-floor-is-fixed" class="anchor-alias" aria-hidden="true"></div>

## 2. 土台が固定されていると前提する見方

多くのプロジェクトは、下にある層が固定されていると前提したままエージェント安全性の問題に対する見方を構築する。カーネルはそのままである。プロセスモデルもそのままである。インストール経路もそのままである。エージェントがラップされ、そのラッパーが製品となる。資料にすでに現れている2つの具体例がこの類型を示している。

<div id="21-nvidia-openshell-on-top-of-an-existing-agent" class="anchor-alias" aria-hidden="true"></div>

### 2.1 既存エージェントの上に載るNVIDIA OpenShell

2026年9月28日、NVIDIAはOpen Agent Safety Platformを発表した。OpenShellはそのプラットフォームにおけるオープンソースのセキュア・ランタイムである。公開されている技術ブログおよび投資家向けリリースには、サンドボックス、エージェント・ワークロード外部のスーパバイザ、ポリシー制御、ならびにBlueFieldデータ処理装置上で実行可能なSentryと呼ばれるオプションの帯域外ウォッチドッグが記述されている。エージェントは子プロセスのままである。ホスト・オペレーティングシステムとその特権的な法が依然として土台（フロア）を成している。OpenShellは中央処理装置上で動作するエージェントに境界を設定する。BlueFieldハードウェアが存在する場合、Sentryが別のシリコン・ドメインから監視と隔離を追加する。OpenShellはそのハードウェアなしでも動作可能である。共通する機構は明白である。すなわち、安全性は既存のエージェント・スタックの上に重ねられたランタイムであり、計算機の法の書き換えではない。

この位置づけの出典：NVIDIA Technical Blog, "Add Runtime Controls to AI Agents with NVIDIA OpenShell," 2026年9月28日 (https://developer.nvidia.com/blog/add-runtime-controls-to-ai-agents-with-nvidia-openshell/)；2026年9月28日付NVIDIA投資家向けプレスリリース (https://investor.nvidia.com/news/press-release-details/2026/NVIDIA-Launches-Open-Agent-Safety-Platform-to-Secure-Agents-From-Testing-to-Deployment/default.aspx)；ゲートウェイ、スーパバイザ、およびサンドボックスが制御と強制をどのように分割するかに関するNVIDIA OpenShellドキュメント (https://docs.nvidia.com/openshell/dev/about/how-it-works)。

<div id="22-openhuman-a-rust-harness-whose-core-stays-on-the-host" class="anchor-alias" aria-hidden="true"></div>

### 2.2 OpenHuman：コアがホスト上に留まるRust製ハーネス

OpenHumanはGPL-3.0でライセンスされたRustコアを持つオープンソースのエージェント・ハーネスであり、そのREADMEでは初期ベータ版と記述されている (https://github.com/tinyhumansai/openhuman)。同一のコアがデスクトップアプリ、ブラウザUI、ターミナルクライアント、および組込み可能なライブラリを駆動する。同READMEにおける密度の数値は、プロジェクト自身のフリート計測およびコールドスタート時間計測から得られたメモリ測定値である。

ここで重要となる共通機構は、同プロジェクト自身のプルリクエストおよびセキュリティ文書に記されたサンドボックス設計である。サンドボックス・バックエンドにはNone、Local、およびDockerの名が付けられている。LocalはLinuxではLandlock、macOSではSeatbelt、WindowsではAppContainerを使用し、ホストがジェイルを提供しない環境では文書化されたno-opフォールバックをとる。Docker経路が選択された場合には、強化された既定設定の一時コンテナを実行する。ReadOnlyは実行強制においてはNoneに帰着し、ジェイルを追加しない。git、install、docker管理、およびプロセス操作などの特権昇格ツールは、ジェイルを出てホスト経路上で実行されるよう定義されている。コアは常にホスト上で動作する。エージェントは、ハーネスがツール実行を閉じ込めると選択した箇所においてのみ閉じ込められる。ホスト・カーネルとプロセスモデルが依然として土台である。

出典：OpenHuman README (https://raw.githubusercontent.com/tinyhumansai/openhuman/main/README.md)；サンドボックス・バックエンドおよび昇格経路を記述したOpenHumanプルリクエスト3261 (https://github.com/tinyhumansai/openhuman/pull/3261)；OpenHumanセキュリティ・アーキテクチャ・ページ (https://tinyhumans.gitbook.io/openhuman/developing/architecture/security)。

<div id="23-the-class-not-the-brand" class="anchor-alias" aria-hidden="true"></div>

### 2.3 ブランドではなく類型

OpenShellとOpenHumanがこの類型の唯一の構成員なのではない。それらは名前を挙げた2つの実例である。共通する機構は同一である。すなわち、エージェントの下にある特権ソフトウェアを決着済みのものとして扱ったまま、エージェント安全性の見方が構築されているのである。Mixture of Limits（限界の混合）は、その決着の傍らに置かれた単なるスーパバイザにとどまることはできない。Metabolic Intelligence（代謝知能）は、同じインストール経路の背後にある単なる安価なモデルにとどまることはできない。土台そのものが精査の対象に含まれなければならない。

---

<div id="3-the-teaching-line-silicon-to-human-interface" class="anchor-alias" aria-hidden="true"></div>

## 3. 教育上の階層列：シリコンからヒューマンインターフェースまで

いかなる製品名を挙げるよりも前に、まず階層列を示す。OpenIEの著者らはこれを教育スタック（teaching stack）と呼ぶ。これは製品の悉皆調査ではなく、教育上の順序である。下から上へ次の通りである。

1. シリコン（Silicon）
2. チップ（Chip）
3. ボード（Board）
4. ファームウェア（Firmware）
5. 命令セット（Instruction set）
6. ハードウェア抽象化（Hardware abstraction）
7. オペレーティングシステム（Operating system）
8. コンパイラおよびランタイム（Compiler and runtime）
9. プログラム（Programs）
10. ヒューマンインターフェース（Human interface）

シリコンは材料である。チップは部品としてのその回路である。ボードは電源、クロック、メモリ、およびコネクタを備えたチップである。これら3つがコンピュータそのものである。それらはプログラムが存在するか否かにかかわらず存在する。

ファームウェアは、そのボードのために最初に書かれるソフトウェアである。ボードを起動し、ボード上のデバイスと対話する。それは応用工学であり、シリコンの層ではない。

命令セットは、チップが提供する契約である。チップが実行する演算と、レジスタ、メモリ、およびトラップに関する規則を定める。アセンブリはその契約の傍らに位置する。それはチップの演算を直接名指しするテキストである。ホストコンピュータでは通常コンパイラがそれを出力する。マイクロコントローラでは、そこがソフトウェア製品の終着点となることも少なくない。この教育上の階層列は、アセンブリのために11番目の番号付きの段を新設しない。アセンブリは命令セットの傍らに置かれる。

ハードウェア抽象化は、ボードやチップの差異をその上のソフトウェアから隠蔽するソフトウェアである。ベンダの文書すべてが、それをオペレーティングシステムの下の独立した段に置いているわけではない。Microsoftのドライバ文書は、ハードウェア抽象化層をWindowsの内部に配置している。CMSISやSTM32CubeF4 HALのようなベンダHALはライブラリであり、オペレーティングシステムではない。教育上の階層列はOpenIEのスタック分析の順序を保つが、後述する基本契約ではハードウェア抽象化を7つ目の種類のものへと昇格させることを拒否する。

この階層列におけるオペレーティングシステムとは、他のプログラムのためにコンピュータを管理するソフトウェアである。この段は単一の役割（ジョブ）ではない。区別は知名度によってではなく、役割によってなされる。

コンパイラは人間が書いたテキストをある契約向けの命令へと変換する。ランタイムはプログラムの実行中にプログラムに寄り添う。いずれもハードウェア契約に対する応用工学であり、コンピュータそのものではない。

プログラムは実際の処理作業である。エージェントはプログラムであり、この段を占める。それは新しい種類の物質ではなく、オペレーティングシステムでもない。

ヒューマンインターフェースは、人間がその作業と出会う場所であり、画面、キーボード、ポインタ、音声経路、あるいはシリアルコンソールである。教育上の階層列は人間で終わる。エージェント、センサ、および他の機械はそのコンピュータの実在するクライアントであるが、人間の上にある段ではない。それらは別のスタックであるか、あるスタックのゲストである。

10段の順序の出典：OpenIE著者らの未公開スタック分析、第2節、第3節、および第7節。具体的な名称を持つシステムはそれぞれの公開ページに従って配置されている。

---

<div id="4-where-the-teaching-line-already-splits" class="anchor-alias" aria-hidden="true"></div>

## 4. 教育上の階層列がすでに分岐している箇所

この列は1本のラダーのように見えるが、実態調査の段階ですでに3つの方向へ分岐している。

<div id="41-host-computer-and-microcontroller" class="anchor-alias" aria-hidden="true"></div>

### 4.1 ホストコンピュータとマイクロコントローラ

マイクロコントローラは多くの場合、ホスト・オペレーティングシステムの手前で止まる。その誠実な終着点は、ファームウェアとアセンブリのみであるか、あるいはホスト製品ではない小規模なリアルタイム・カーネルである。FreeRTOSとZephyrはその領域向けのカーネルである。seL4自身のFAQページは、seL4の資源管理は仮想メモリに基づいているため、完全なメモリ管理ユニット（MMU）なしでseL4を使用することはほとんど意味をなさないと述べている。異なる機械、異なる終着点、しかし1つの教育上の階層列である。

<div id="42-assembly-and-the-compiler" class="anchor-alias" aria-hidden="true"></div>

### 4.2 アセンブリとコンパイラ

アセンブリとコンパイラは、1つの段に対する2つの呼び名ではない。マイクロコントローラの系統では、コンパイラはホスト上で実行され、その出力がボードへロードされることが多かった。ホストの系統では、コンパイラとランタイムは命令セットのはるか上にある独立した段を成す。Yoctoの導入文書は、ビルド側から同じ分岐を記録している。すなわち、ビルドホストが異なるハードウェア向けのイメージを生成するのである。コンパイラの段と命令セットの段は、しばしば異なる計算機上に存在する。

<div id="43-firmware-hardware-abstraction-and-the-operating-system" class="anchor-alias" aria-hidden="true"></div>

### 4.3 ファームウェア、ハードウェア抽象化、およびオペレーティングシステム

ファームウェアは特定のボードを起動する。ハードウェア抽象化は差異を隠蔽する。オペレーティングシステムは他のプログラムのためにコンピュータを管理する。1つの製品がこれら3つすべてを含むことはあり得る。しかしそれらを混同して1つに潰してしまうことこそ、未完成である10の部屋があたかも完成しているかのように見えてしまう原因である。

出典：OpenIE著者らの未公開スタック分析、第3節。具体的な名称を持つシステムはそれぞれの公開ページに従って配置されている。

---

<div id="5-operating-systems-are-not-one-thing" class="anchor-alias" aria-hidden="true"></div>

## 5. オペレーティングシステムは単一のものではない

教育スタックにおいて「オペレーティングシステム」と名付けられた段には、同じ役割を共有しないソフトウェアが集められている。役割によって整理せよ。順位付けをしてはならない。国や研究所によって分類してはならない。

<div id="51-kernel" class="anchor-alias" aria-hidden="true"></div>

### 5.1 カーネル

カーネルとは、ハードウェアの特権的権限をもって実行され、他のソフトウェアのために資源を管理するソフトウェアである。seL4のFAQページはその定義を用いており、カーネルコードとはハードウェアの特権モードで実行されるコードであるとしている。

Linuxはカーネルである。カーネルソースに同梱されたREADMEは、LinuxカーネルがあらゆるLinuxオペレーティングシステムの中核であると述べ、ディストリビューション保守者の役割をカーネルの役割から切り離している。XNUはカーネルである。AppleのXNU READMEは、macOSおよびiOSで使用されるDarwinの内部にXNUを位置づけている。macOSは人間が起動するオペレーティングシステムであり、XNUは製品全体ではない。Windowsカーネルは、Microsoftのドライバ文書がハードウェア抽象化層の上にある「オペレーティングシステムの残りの部分」と語る際の特権的中核である。本研究では同ページ上の名称を用いる。

<div id="52-distribution" class="anchor-alias" aria-hidden="true"></div>

### 5.2 ディストリビューション

ディストリビューションとはパッケージ化されたシステムであり、カーネルに加えて、起動可能な製品を構成するライブラリ、プログラム、およびポリシーから成る。PokyはYocto Projectの参照ディストリビューションである。同プロジェクトは、Pokyは製品レベルのディストリビューションではなく出発点であると述べている。

<div id="53-build-system" class="anchor-alias" aria-hidden="true"></div>

### 5.3 ビルドシステム

Yocto Projectは、組込み製品向けのカスタムLinuxベース・システムを作成するためのビルドシステムである。BitBakeはそのタスクエンジンである。Yoctoはカーネルではない。Yoctoがビルドするイメージ内部のカーネルはLinuxである。Yoctoをオペレーティングシステムと呼ぶことは、ビルドをそれがビルドする対象へと潰してしまう誤りである。Buildrootはクロスコンパイルによって組込みLinuxシステムを生成するもう1つのツールであり、westはZephyrのメタツールである。いずれも、それがビルドを支援するカーネルそのものではない。

<div id="54-middleware" class="anchor-alias" aria-hidden="true"></div>

### 5.4 ミドルウェア

Robot Operating System 2（ROS 2）はミドルウェアである。ROS 2のドキュメントは自らの言葉で、その名称にもかかわらずROSは伝統的な意味でのオペレーティングシステムではないと述べている。それはロボット工学アプリケーションを構築するためのツールおよびライブラリの集合である。ノードは単一プロセス内、異なるプロセス内、あるいは異なる計算機上に配置され得る。ROS 2はUbuntu、Windows、またはmacOSの上に載る。ROSディストリビューションとは、そのミドルウェアのパッケージ化された集合であり、Linuxディストリビューションでもカーネルでもない。

<div id="55-hypervisor" class="anchor-alias" aria-hidden="true"></div>

### 5.5 ハイパーバイザ

ハイパーバイザは、1台の計算機上で他のオペレーティングシステムをゲストとして実行する。XenはType-1ハイパーバイザである。KVMはLinuxがカーネルモジュールとしてハイパーバイザの役割を果たすものである。bhyveはFreeBSDベースシステム内のハイパーバイザである。Hyper-VはMicrosoftのType-1ハイパーバイザである。JailhouseはLinuxの傍らでパーティション分割を行う。ACRNは組込みデバイス向けのType-1参照ハイパーバイザである。seL4はLinuxをゲストとしてホストできる。ハイパーバイザはゲストではない。

<div id="56-verified-kernel-and-separation-kernel" class="anchor-alias" aria-hidden="true"></div>

### 5.6 検証済みカーネルと分離カーネル

seL4は機械検査済みの証明を備えたマイクロカーネルである。Trustworthy Systemsは2009年に完了した機能的正当性証明について記述している。MuenはSPARK 2014で記述されたIntel x86/64向けの分離カーネルである。ProvenCoreはそのベンダページにおいて形式検証済みマイクロカーネルと題されている。これらは証明またはパーティションを備えた計算機の法であり、Linuxとの人気投票ではない。

<div id="57-real-time-kernel" class="anchor-alias" aria-hidden="true"></div>

### 5.7 リアルタイム・カーネル

FreeRTOS、Zephyr、RTEMS、Apache NuttX、Eclipse ThreadX、Tock、Hubris、RIOT、Apache Mynewt、Contiki-NG、VxWorks、QNX、INTEGRITY、およびembOSは、実態調査においてリアルタイムおよび組込み領域に配置される。Mbed OSにはサポート終了の注記が付される。Armの組織ページはMbedが2026年7月に終了（サンセット）したと明記している。ベアメタルは制御方式であり、オペレーティングシステムではない。

<div id="58-teaching-kernel-and-research-kernel" class="anchor-alias" aria-hidden="true"></div>

### 5.8 教育用カーネルと研究用カーネル

xv6、Pintos、Nachos、およびOS/161は教育用カーネルである。Exokernelの諸研究、Singularity、Barrelfish、およびCertiKOSなどの研究システムは研究室の問いに答えるものである。それらは人間が読めるように、あるいは研究室がある解答を検証できるように書かれた計算機の法である。人間が製品として購入するホストではなく、新しい種類の契約でもない。

<div id="59-library-operating-system-and-unikernel" class="anchor-alias" aria-hidden="true"></div>

### 5.9 ライブラリ・オペレーティングシステムとユニカーネル

MirageOSはライブラリからユニカーネルを構築し、ハイパーバイザの下で実行する。UnikraftとIncludeOSもまたライブラリおよびユニカーネルの経路である。アプリケーションとオペレーティングシステムの機能が1つのゲストイメージへとリンクされる。構成図において、ゲストは自前のシリコンを持たない。

<div id="510-other-host-operating-systems-by-job" class="anchor-alias" aria-hidden="true"></div>

### 5.10 役割別のその他のホスト・オペレーティングシステム

FreeBSD、NetBSD、OpenBSD、DragonFly BSD、illumos（コアであり下流ディストリビューションを持つ）、Redox、Zircon上のFuchsia、OpenHarmony（カーネル抽象化層の背後にLinuxまたはLiteOSを持つ）、SerenityOS、Haiku、MINIX 3、HelenOS、GNU Hurd、MenuetOS、KolibriOS、およびToaruOSは、実態調査が取得ページから配置したホストまたはホストコア・システムである。これらは計算機の法、あるいはその法を取り巻く完全なシステムの代替選択肢であり、本稿では順位付けを行わない。

<div id="511-what-not-to-collapse" class="anchor-alias" aria-hidden="true"></div>

### 5.11 混同してはならないこと

Linuxはカーネルである。Linuxディストリビューションはそのカーネルの周囲にパッケージ化されたシステムである。Yoctoはそのようなシステムをビルドするものであり、それ自体はカーネルではない。Pokyはそのビルド内部の参照ディストリビューションである。ROS 2はホスト上のミドルウェアである。WindowsとmacOSは人間が起動するオペレーティングシステムである。XNUはmacOSが使用するカーネルである。seL4はゲストをホストすることもできる検証済みマイクロカーネルである。Xenはハイパーバイザである。FreeRTOSとZephyrは小型計算機向けのカーネルである。教育用カーネルは教育用カーネルである。MirageOSはユニカーネルとして構築されるライブラリ・オペレーティングシステムである。

「オペレーティングシステム」と口にしてこれらすべてを同時に意味する者は、多くの異なる役割に対してたった1つの段を使っているのである。

出典：OpenIE著者らの未公開スタック分析、第4節、第8節、第9節、第10節、および第11節。具体的な名称を持つシステムはそれぞれの公開ページに従って配置されている。

<div id="512-three-names-that-stay-unresolved" class="anchor-alias" aria-hidden="true"></div>

### 5.12 未解決のまま残す3つの名称

商用HarmonyOSは2つの記述の間に留まる。OpenHarmonyの概要は、同プロジェクトがカーネル抽象化層の背後にLinuxまたはLiteOSを用いるマルチカーネル設計を採用していると述べている。一方、実態調査のために取得したHuaweiのコンシューマ向けドキュメントページはDocumentと題されたシェルのみを返し、カーネルに関する文を含んでいなかった。商用製品についてはいかなるカーネルも明言されていない。

WeensyOSは未解決のままとする。実態調査において講義URLは404を返し、2026年の講義ホームページにはその記載がない。カーネルを推測することはしない。

Taosも未解決のままとする。取得したいずれのページにもそれが何であるかの記述はなかった。カーネルを推測することはしない。

---

<div id="6-instruction-sets-are-contracts-that-move" class="anchor-alias" aria-hidden="true"></div>

## 6. 命令セットは移動する契約である

命令セットとは契約である。チップは演算、レジスタ、およびメモリとトラップに関する規則を約束する。ソフトウェアはその約束に対して書かれる。その約束は自然定数ではなく、ベンダは改訂版を公開する。

拡張はファミリを内側から成長させる。たとえばIntel AVX-512はIntelアーキテクチャ命令セットの拡張である。ベースは分岐する。RISC-VはRV32およびRV64を含む批准済みベースと拡張を公開している。製品ラインはチップを変更する。Appleは2020年にRosettaを変換層としてAppleシリコンへの移行を発表し、その後のAppleのページはその変換層がいつまで維持されるかを限定している。アクセラレータは独自のメモリを持つ第2のコンピュータである。PTXおよびNVIDIAのツールがダンプするSASS形式は、その第2のコンピュータの命令契約であり、ホスト契約の傍らにある7つ目の種類の何かではない。CHERIは既存の命令セットをアーキテクチャ上のケイパビリティで拡張するものであり、MIPS、RISC-V、またはArmを消し去る代替ベースではない。

変換（トランスレーション）は契約と契約の間に位置する。Rosetta、QEMUのTiny Code Generator、box64、およびFEXがその層である。変換によって2つの契約が同一になるわけではない。WebAssemblyはスタックベースの仮想マシン向けのバイナリ命令形式であり、チップの命令セットではない。WASIはWebAssemblyへコンパイルされたソフトウェア向けのシステムインターフェースであり、オペレーティングシステムではない。

出典：OpenIE著者らの未公開スタック分析、第5節、第8節、および第11節。具体的な名称を持つシステムはそれぞれの公開ページに従って配置されている。

---

<div id="7-what-the-ai-install-path-treats-as-fixed" class="anchor-alias" aria-hidden="true"></div>

## 7. AIインストール経路が固定されたものとして扱う対象

最初に手渡されるCUDAやPyTorchのインストール文書は、開発ホスト、CUDA向けの認定Linux経路、モデルプログラム用のPython、および重い処理が送られる先としてのグラフィックスプロセッサを先頭に掲げる。同じ文書にはすでに複数の命令セット・ファミリと複数のホストが列挙されているものの、固定されているのはその出発点である。先頭の推奨経路に従う者はLinuxホスト、Python、およびNVIDIAグラフィックスプロセッサへとたどり着き、コンピュータの残りの部分は議論から姿を消す。

その出発点をこれまでの節と対置してみよ。マイクロコントローラの系列もコンピュータである。seL4はLinuxをゲストとしてホストできるカーネルである。ROS 2はミドルウェアである。教育用カーネルは作られ続けている。命令セットは改訂され続けている。AIのインストールガイドは、ツールチェーンを動かすという目的のためにそれらの事実がすでに決着済みと宣言された地点から始まるのである。

出典：OpenIE著者らの未公開スタック分析、第6節。具体的な名称を持つシステムはそれぞれの公開ページに従って配置されている。

---

<div id="8-the-constellation-by-job" class="anchor-alias" aria-hidden="true"></div>

## 8. 役割別のコンステレーション

実態調査では、別系統のアプローチ、学術・研究系、別の視角、および未整理の項目を、役割ごとにグループ化したマップとして描いた。その方法論こそが要点である。

すでに分離された役割には以下が含まれる：ホスト・オペレーティングシステム、カーネル、リアルタイム・カーネル、検証済みカーネルまたは分離カーネル、ハイパーバイザ、ユニカーネルまたはライブラリ・オペレーティングシステム、命令セット契約、アクセラレータ契約、変換層、ビルドシステム、ディストリビューション、ミドルウェア、ハードウェア抽象化ライブラリ、教育用カーネル、研究用カーネル、ヒューマンサーフェス。

知名度は根拠にならない。ある名称が登場するのは、プロジェクトページ、ベンダページ、大学ページ、または標準規格ページが応答し、その役割を明言したからである。国や研究所によって整理すれば、本研究が拒否する恣意的な地理区分を捏造することになる。配置に対する批判は共通の機構を名指しする。すなわち、誤った役割ラベル、ビルドとカーネルの混同、ミドルウェアをオペレーティングシステムと呼ぶこと、ゲストがあたかもシリコンを所有しているかのように描くことである。

出典：OpenIE著者らの未公開スタック分析、第8節から第11節。具体的な名称を持つシステムはそれぞれの公開ページに従って配置されている。

---

<div id="9-the-handful-of-contracts" class="anchor-alias" aria-hidden="true"></div>

## 9. 少数の基本契約

各研究所がどの契約を語るかを述べる代わりに新しい名称ばかりを出荷すると、あのような膨大なカタログが出来上がる。本研究に照らして検証すると、役割は6つに還元される。それ以上ではない。ミドルウェア、ハードウェア抽象化、ファームウェア、およびディストリビューションは7つ目の契約ではない。

<div id="91-the-instruction-contract" class="anchor-alias" aria-hidden="true"></div>

### 9.1 命令契約

チップは演算、レジスタ、およびメモリとトラップに関する規則を約束する。拡張やベンダ独自の追加はその契約の改訂である。アクセラレータの公開された機械インターフェースは、第2のコンピュータの命令契約である。

<div id="92-the-machines-law" class="anchor-alias" aria-hidden="true"></div>

### 9.2 計算機の法

これは何が実行を許され、何がコミットを許されるかを定めるものである。カーネルとはハードウェアの特権モードにおけるその法である。リアルタイム・カーネルはより小さな計算機上の同じ法である。分離カーネルおよび検証済みカーネルは、パーティションまたは証明を備えた同じ法である。Linux、XNU、Windowsカーネル、FreeRTOS、Zephyr、seL4、ならびに前述のリアルタイム系および分離系の各名称は、この法の代替選択肢である。それらは6つの異なる契約ではなく、順位付けでもない。

<div id="93-the-build-that-produces-an-image" class="anchor-alias" aria-hidden="true"></div>

### 9.3 イメージを生成するビルド

Yoctoはシステムをビルドするものであり、その内部にあるカーネルではない。Pokyはそのビルド内部の参照ディストリビューションである。コンパイラは人間が書いたテキストをある契約向けの命令へと変換するが、それはしばしば実際に命令を実行する計算機とは別の計算機上で行われる。ビルドはどのイメージが存在するかを定める。イメージ内部のカーネルが計算機の法である。この2つを混同することが、Yoctoをオペレーティングシステムと呼ぶ誤りを生む。

<div id="94-the-guest-that-has-no-silicon-of-its-own" class="anchor-alias" aria-hidden="true"></div>

### 9.4 自前のシリコンを持たないゲスト

ゲストは自らが所有しない計算機上で動作する。Xenはゲストを実行する。seL4はLinuxをホストできる。ユニカーネルはライブラリからリンクされたゲストイメージである。教育上のラダーには、名前が与えられるまでこの系列を置く場所がない。ゲストとはプログラムをそこへ変換できる対象の契約であり、チップではない。

<div id="95-the-translation-layer" class="anchor-alias" aria-hidden="true"></div>

### 9.5 変換層

プログラムがある契約向けに書かれ、計算機が別の契約を提供する場合、両者の間にソフトウェアが介在する。Rosetta、QEMUのトランスレータ、box64、およびFEXがその層である。PTXからCUDAツールがダンプするGPU形式への段階も同様である。変換それ自体は命令セットではない。

<div id="96-the-human-surface" class="anchor-alias" aria-hidden="true"></div>

### 9.6 ヒューマンサーフェス

教育上の階層列は、人間が作業と出会う場所で終わる。それは人間との契約であり、プログラムとの契約ではない。エージェントはヒューマンサーフェスではない。

<div id="97-what-does-not-fit-as-a-seventh" class="anchor-alias" aria-hidden="true"></div>

### 9.7 7つ目の契約にはならないもの

ミドルウェアはプログラム間の対話である。ROS 2はオペレーティングシステムの上に載る。ハードウェア抽象化は、Windowsの文書においてはオペレーティングシステムの内部に位置し、CMSISやベンダHALはライブラリである。ファームウェアは特定のボード上の最初のソフトウェアである。ディストリビューションはビルドと法のパッケージングである。これらのいずれも、チップをそこへ変換する7つ目の契約ではない。

出典：OpenIE著者らの未公開収束分析。

---

<div id="10-the-agent-under-those-contracts" class="anchor-alias" aria-hidden="true"></div>

## 10. それらの契約下にあるエージェント

エージェントはプログラムである。それはゲストであり、自らが書いたのではない法のもとで、自らが所有しないハードウェア上で動作する。新しい段を与えられることはない。エージェントが他のプログラム、センサ、および機械に対して行う呼び出しは単一の階層列から外へ出るが、人間の上に新たな層を作り出すわけではない。

スケジュールとは、何が実行を許されるかを決定する計算機の法である。メータとは、計算機から読み取られ情報源ごとにラベル付けされた、実行に要するエネルギーである。拒否とは、認証されていない行動を退ける同じ法である。本レビューにおける検証済みカーネルは、拒否が証明であり得ることの証拠である（第5.6節）。

エネルギー予算とは、ハードウェアが費やすことのできるエネルギーである。最良の回答とは、その内部に収まり、かつ正当性テストに合格する回答である。より劣った回答が、より少ないエネルギーしか費やさなかったことによって正当化されることはない。

<div id="11-the-standards-that-speak-the-schedule-the-law-the-commit-and-the-ladder" class="anchor-alias" aria-hidden="true"></div>

## 11. スケジュール、法、コミット、およびラダーを記述する標準群

これらを語らない安全性スキーマは、固定された土台の上に貼られたもう1枚のパッチに過ぎない。略称を用いる前にまず各名称を正式に示す。

<div id="111-energy-oriented-computing-is-the-schedule" class="anchor-alias" aria-hidden="true"></div>

### 11.1 Energy-Oriented Computingはスケジュールである

Energy-Oriented Computing（初出時は正式名称で表記し、この説明以降でのみEOCと略記する）はスケジュールである。同ページのソースは、state-construct（状態構築）、retrieve（検索）、refine（洗練）、check（検査）の4段階パイプラインを定めている。作業は型付けされ、根拠付けられ、実行され、検証される。大規模言語モデルは複数あるrefine演算子の1つに過ぎず、最も後段に順序付けられ、より安価ないかなる手段も検査を通過する回答を生成できなかった場合にのみ到達する。スケジュールはトークンではない。仕様の追補は非目標としてトークン経済を明記しており、EOCはトークンを単位として価格付け、課金、あるいは推論を行わない。

出典：[eoc.transaction.science](https://eoc.transaction.science/)、パイプラインおよび仕様ページ。

<div id="112-the-joule-context-protocol-is-the-law" class="anchor-alias" aria-hidden="true"></div>

### 11.2 Joule Context Protocolは法である

Joule Context Protocol（この文以降でのみJCPと略記する）は、エージェント的行動のための法である。Grant（権限付与証）は、1つの署名付きオブジェクトの内部で主体（subject）をケイパビリティとジュール予算に束縛する。子のGrantは権限を狭めることしかできない。すなわち、より少ないケイパビリティ、より少ない予算、より早い有効期限、および累積する制約条件（caveats）である。ツール出力はデータであり、決して命令ではない。認可はモデルの外部にあるランタイムによって決定される。すべての決定は署名付きのJCR-1レシートとして封印される。支払うことのできないケイパビリティは拒否される。権限を持たない支出も拒否される。モデルの外部で行われ、レシートに封印される単一の検査である。

本プログラムのために構築されたソフトウェア参照基盤（`jcp-satb-cad-spine`：`jcp-schema`、`jcp-grant`、`jcp-runtime`、`jcp-receipt`、`jcp-energy`、`jcp-efficiency`、および適合性スイートにわたり合格した `310` 件のRustテスト）では、すべての決定が `BLAKE3-256` コンテンツ識別子で連鎖したEd25519 `COSE_Sign1` エンベロープ内部の、整数および文字列のみの正準決定的Concise Binary Object Representation（`det-CBOR`：浮動小数点数、真偽値、およびnullを禁止）として符号化される。2相強制（作動前に `held_uj` を予約する `Runtime::hold` と、その後に `settles` を記録する `Runtime::settle`）がクラッシュ安全な先行書き込み（write-ahead）永続性を保証する。すなわち、`jcp_receipt::verify_log` および `jcp_receipt::replay_ledger` は再起動を跨いで同一のGrant残高を再構築する一方、`Trust::Data` ツール汚染フレーム（`untrusted-control`）、失効済みGrant（`revoked`）、予算超過呼び出し（`budget-exceeded`）、および二重精算（`already-resolved`）を拒否する。

出典：[jcp.transaction.science](https://jcp.transaction.science/) および `jcp-satb-cad-spine` 参照ワークスペース。

<div id="113-joulecontract-is-the-commit" class="anchor-alias" aria-hidden="true"></div>

### 11.3 JouleContractはコミットである

JouleContractはコミットである。Transaction Scienceのページソースは、中核オブジェクトを事前条件（precondition）、事後条件（postcondition）、不変条件（invariant）、フレーム（frame）、およびジュール上限（joule ceiling）として定めている。フレームとは宣言された変更可能範囲（mutable footprint）であり、その状態遷移が触れ得るすべての対象を指す。その外部にあるものはすべて暗黙のうちに不変である。バージョン0.3.0のドラフト仕様テキストは、中核オブジェクトの節において事前条件、事後条件、不変条件、およびジュール上限を4つの義務として定め、機能安全、エネルギー管理、およびAIガバナンスの諸規範を1つのレシートへと継承している。上限とは、宣言されたベースラインに対するエネルギー性能指標である。出自タグ（provenance tags）があらゆるジュール数値に付随する。推定器（Estimator）や未計上（unaccounted）の区分が実測ジュール（measured joules）へと昇格させられることはない。

出典：[joulecontract.transaction.science](https://joulecontract.transaction.science/)。バージョン0.3.0のドラフト本文はまだ公開されていない。

<div id="114-the-sandbox-standard-is-the-s0-to-s7-ladder" class="anchor-alias" aria-hidden="true"></div>

### 11.4 サンドボックス標準はS0からS7までのラダーである

Transaction Scienceのサンドボックス・ページは、S0からS7までの隔離ラダーを定義している：Bare、Capability、Sandbox、Partition、Unikernel、MicroVM、Confidential、Sovereignである。規則は、作業を満たす最も低い段を選ぶことである。上位段へのエスカレーションは非常口であって入口ではない。実行単位が触れるあらゆる資源は明示的に付与される。すべての実行は、測定値にHwShunt、ModelBased、またはEstimatorのタグが付された署名付きエネルギー・レシートを発行する。アテステーション（証明言明）は、どのイメージが、どのティアで、どのGrantのもとで、どのハードウェア上で、どれだけのコストで実行されたかを述べる。ConfidentialおよびSovereignの段では、ハードウェア・アテステーションと監査チェーンのリンクがその言明に加わる。

出典：[sandbox.transaction.science](https://sandbox.transaction.science/)。

<div id="115-why-a-patch-that-omits-these-is-still-a-patch" class="anchor-alias" aria-hidden="true"></div>

### 11.5 これらを欠いたパッチが依然としてパッチに過ぎない理由

OpenShellは、EOCのスケジュール、JCPの計量付きGrant、JouleContractのコミット条項、あるいは誠実なメータタグを備えたS0からS7のラダーを語ることなく、サンドボックス化、監視、ポリシー証明、およびBlueField Sentryの追加を行うことができる。OpenHumanは、実行に要するエネルギーを拒否条件とすることなく、ツールをジェイルに閉じ込め、特権昇格操作をホスト上に残すことができる。それらは固定された土台の上のパッチ（patch-on-fixed-floor）に共通する機構である。それらは有用な工学ではあるが、本研究が歩みを進めている到達点ではない。

**オペレーティングシステムの資源としてのエネルギーは新しいものではない。** ECOSystemはエネルギーを第一級の資源とし、各タスクにcurrentcyと呼ばれる単位を割り当て、currentcyが尽きたタスクを停止させた（Zeng, Ellis, Lebeck and Vahdat, ASPLOS 2002, DOI:[10.1145/605397.605411](https://doi.org/10.1145/605397.605411)）。Cinderはすべての主体にタップ（taps）から供給されるエネルギー準備金（reserve）を与え、ケイパビリティのように準備金を委譲・細分化できるようにした（Roy et al., EuroSys 2011, DOI:[10.1145/1966445.1966459](https://doi.org/10.1145/1966445.1966459)）。Odysseyはバッテリ目標を達成するためにアプリケーションデータの忠実度を引き下げた（Flinn and Satyanarayanan, SOSP 1999, DOI:[10.1145/319151.319155](https://doi.org/10.1145/319151.319155)）。EnerJは近似部分をより安価なハードウェア上で実行できるようデータを厳密型または近似型として型付けした（Sampson et al., PLDI 2011, DOI:[10.1145/1993498.1993518](https://doi.org/10.1145/1993498.1993518)）。BarrosoとHölzleは、行われた仕事に比例してサーバが電力を消費することを求めた（*Computer* 40(12), 2007, DOI:[10.1109/MC.2007.443](https://doi.org/10.1109/MC.2007.443)）。Linuxはプロセッサのエネルギーモデルによってタスクを配置し（Energy Aware Scheduling, [kernel docs](https://docs.kernel.org/scheduler/sched-energy.html)）、powercapフレームワークを通じて電力上限を課す。これらのいずれもエネルギーを予算化または削減する。しかしそれらのいずれも、計量されたジュール限界のもとで認証された結果をコミットの条件とはしていない。ECOSystemとCinderは予算が尽きたときにタスクを停止する。JouleContractは証明書が失敗するか上限を超える場合にコミットを拒否し、その拒否をレシートに封印する。プログラムの外部で決定される、正当性ゲートとジュール上限のこの対こそが、上記の標準群が付け加えるものである。

---

<div id="12-what-the-problems-require" class="anchor-alias" aria-hidden="true"></div>

## 12. 諸問題が要求するもの

第2節から第11節で見てきた諸問題は、帰するところ1つの問題である。土台が固定されていると前提されている。エージェントがラップされている。実行に要するエネルギーが拒否条件になっていない。ケイパビリティが暗黙の環境権限（ambient）になっている。メータが測定値として扱われた推定器であるか、あるいはそもそも存在しない。命令契約、計算機の法、ビルド、ゲスト、変換、およびヒューマンサーフェスが別々の製品となっており、単一の意図を共有していない。

それらの問題が要求するのは、JouleOSのような解決策である。ハードウェア、ランタイム、言語、およびサーフェスが1つの成果物を成す。単一の意図ストリームが、ランタイムが測定した座標（coordinate）の上へとロワリング（lowering）される。WebAssemblyランタイムが観測されるオペレーティングシステムであり、ベアメタル・カーネルは法がネイティブに動作する座標である。JouleOSはその種の開発プロジェクトである。

<div id="121-what-the-readme-says-it-is" class="anchor-alias" aria-hidden="true"></div>

### 12.1 READMEが述べる姿

JouleOSはそのREADMEにおいて、コモディティ・ハードウェア上で実現されたUnified Design Architectureランタイムとして記述されている。その基本命題において、ハードウェア、ランタイム、言語、およびサーフェスは協調設計された1つの成果物である。同プロジェクトはシリコンを自社所有しないため、ランタイムは自らが置かれた場所を測定し、それに応じてロワリングを行う。すなわち、起動時に制御ベクトルに対して特殊化される単一の意図中間表現（intent intermediate representation）である。

ソースツリーはRustで書かれている。信頼計算基盤（TCB）は、THEOREMに記載された行数上限のもとにある `joule-os-kernel` クレートである。事前（AOT）インタプリタは信頼計算基盤の内部に同梱される。Craneliftを介した実行時（JIT）コンパイルは、その基盤の外部にある兄弟クレートである。Craneliftは標準ライブラリを必要とするため、構成上ベアメタルの `no_std` カーネルへリンクすることができない。そのリンク拒否こそが構造的証明であり、ポリシーの覚書ではない。ただしそれはリンカによる分離の証明であって、カーネルの機械検査済み証明ではない。seL4の証明は仕様に対するカーネルCコードの機能的正当性を対象としており（Klein et al., SOSP 2009, DOI:[10.1145/1629575.1629596](https://doi.org/10.1145/1629575.1629596)）、エネルギーについては何も述べていない。今日、ジュールに関する証明を備えたカーネルは存在しない。

出典：[jos.transaction.science](https://jos.transaction.science/) およびJouleOSプロジェクト文書（README、アーキテクチャノート、カーネル定理ノート）。ソースツリーは公開されておらず、ここでの記述はプロジェクト側の主張である。

<div id="122-single-level-store" class="anchor-alias" aria-hidden="true"></div>

### 12.2 単一レベルストア

メモリ内のバイト列がそのまま永続バイト列である。永続化経路としてのシリアライズおよびデシリアライズの段階は存在しない。サーフェス、サーフェス内容、意図履歴、およびケイパビリティ台帳は、安定したオブジェクト識別子をキーとするマップド・アリーナ内に常駐する。すべての変更は変更単位のトランザクションとアンドゥログで包まれており、命令境界での電源喪失時にはロールバックされるかコミットされるかのいずれかとなる。READMEは系譜としてTwizzlerおよびCorundumを挙げ、スライス3で移行が完了したと述べている。

<div id="123-cascade-under-energy-oriented-computing" class="anchor-alias" aria-hidden="true"></div>

### 12.3 Energy-Oriented Computingのもとでのカスケード

EOCバージョン0.2に従い、洗練（refine）ファミリのカスケードが最も安価なものから順にコスト順で並べられる。READMEはLawfulを約1マイクロジュール、LlmInLoopを約5ミリジュールに位置づけ、その中間に複数のファミリを置いている。ディスパッチャは条件を満たし得る最も安価なファミリを選択する。検査（check）は決定的であり、スキーマ検証、制約評価、および出自検証から成る。判定者としての大規模言語モデル（LLM-as-judge）は存在しない。プロジェクト自身のREADMEは、すべてをLLMで処理するコーパスに対して仕事あたりジュール比が約10万分の1に低下すると主張している。この数値はJouleOSのREADMEによる**プロジェクト主張**であり、本研究の測定値ではない。本研究はその比率に対する方法論、ベースライン・ワークロード、ハードウェア、あるいはタスク複雑性の正規化を提供するものではない。ソフトウェア参照経路においては、推定値は `measured_j` ではない。

ランタイムはメータなしでも作業量に上限を課すことができる。Wasmtimeの燃料（fuel）は実行されたWebAssembly命令数を数え、燃料が尽きた時点でトラップする（[Wasmtime docs](https://docs.wasmtime.dev/examples-interrupting-wasm.html)）。燃料は命令数であり、ジュールではない。1単位の燃料が要するエネルギーは、メモリトラフィック、動作周波数、および実行されるファブリックによって大きく異なり得る。ジュール上限にはメータ、あるいは推定値であると明記された推定器が必要である。

<div id="124-capability-ledger" class="anchor-alias" aria-hidden="true"></div>

### 12.4 ケイパビリティ台帳

ケイパビリティは構成上偽造不可能である。カーネルの台帳のみが型付きケイパビリティを発行する。委譲は共通部分（intersection）をとる操作であり、失効は世代番号によって構成的に行われる。THEOREMが公理と不変条件を定め、適合性スイートがそれを強制する。8つの型付きケイパビリティ・クラスがI/O経路をゲート制御する。権限は暗黙の環境権限ではない。

<div id="125-energy-oracle-with-provenance" class="anchor-alias" aria-hidden="true"></div>

### 12.5 出自付きエネルギー・オラクル

エネルギー・オラクルは、プラットフォームがカウンタを公開している箇所ではそれを読み取る。Mクラス・ハードウェア上のAppleシリコン・プロセスエネルギー・インターフェース、Linux上のRAPL、それ以外の環境では推定器である。ヘッドアップ・ディスプレイはその情報源にタグを付す。推定器タグは実測ジュールではない。RAPL自体も一部のプロセッサにおいては部分的にモデル値である。Schöneらは、AMD Zen 2上のRAPLが実測ではなくモデル化されており、オペランド値の影響を取り逃すため総エネルギーの最適化には不向きであると判定している（arXiv:[2108.00808](https://arxiv.org/abs/2108.00808)）。したがってRAPLの読取り値は出自タグ内にプロセッサ・ファミリを保持する。仕事あたりジュールの作業クラス（work classes）はクラスごとに定義され、クラスを跨いで合算されることはない。その非代替性（non-fungibility）は同プロジェクトのノートにおける不変条件である。

その分離を実行可能コード内で形式化するため、`jcp-satb-cad-spine` およびその `openie-cad` ブリッジ（`cad-joules::jcp_satb_bridge`）は、System-and-Task-Boundary Input/Output（`SATB-IO`）束（`L0..L4` 境界 × `A1, A2, B, C, D, P, N` 帰属規律）を `JCP` `JCR-1` のエネルギー段に対応付けている。すなわち、`A1..B` を伴う `L0..L2` のインライン物理レールシャントは `HwShunt`（`Whole` または `Partial`、`measured_j`）へ写像され、ベンダ不透明なSoCカウンタ（`IOReport`、`RAPL`、`NVML`、`ri_energy_nj`）はベンダ不透明な `HwShunt`（`reported_j`：決して暗黙に `measured_j` へ昇格されない）へ写像され、`C` 利用率配分（`Kepler` CPUシェア）は `ModelBased`（`reported_j`）へ、`D` 解析モデルは `Estimator`（`est_j`）へ、そして未証明の `L4` APIは `NotAvailable` へと写像される。全 `280 × 280 = 78,400` 通りの状態対にわたる網羅的プロパティテストにより、交わり（meet）演算子が出自やレール網羅範囲を決して不正に格上げしないこと（`Whole ∧ Partial = Partial`）が検証されており、さらに `SATB` Falsifier 6（アイドル・ベースライン・ドリフト `<= 5.00%`）はホストの背景ドリフトが `500` ベーシスポイントを超えた際に必ず `derived_marginal_uj` を破棄し、`SATB` Step 7は `1 µJ` 以内の逐次フェーズ保存則を検査する。マイクロコントローラの段（第4.1節）においては、姉妹オープンハードウェア・パッケージである `MEI-JCP-Tag-v1`（[Metabolic Intelligence](/products/mei/)、第4.4節）が、DRCクリア済みの `32 mm × 24 mm` 2層PCB（物理的なベンチ実装が行われるまでは `board_metered: false`）上に `100 mΩ` `INA238` シャントと `256-Kb` SPI `FRAM` `JCR-1` レシートリングを組み合わせ、シミュレーションによる `10,000` 回のコールドチェーン起動にわたり、連鎖型 `hold` / `settle` シャーディングが `-20 °C` での `CR2032` 電圧降下時に非必須の無線バーストを拒否しつつ、安全上重要な逸脱警報を100%保全することを検証している。

<div id="126-unified-design-architecture-and-the-runtime-that-is-seen" class="anchor-alias" aria-hidden="true"></div>

### 12.6 Unified Design Architectureと観測されるランタイム

Unified Design Architectureは単一の成果物を指す名称である。ハードウェア、ランタイム、言語、およびサーフェスが一体として設計される。ランタイムは起動時に自らの座標を測定し、単一の意図ストリームをその座標上へとロワリングする。制御ベクトルは4つの軸を持つ：アドレス空間の所有権、ケイパビリティ強制、永続化の直接性、およびディスパッチ到達範囲である。ブラウザは永続的な名前空間を持たず、堅固なケイパビリティの壁を持つ。ホスト上のプロセスは別の名前空間の内部に位置する。ベアメタルはアドレス空間を所有し、自らのケイパビリティ規律を構築する。

上で定義したWebAssemblyは、スタックベースの仮想マシン向けのバイナリ命令形式であり、チップの命令セットではない。WebAssemblyランタイムこそが観測されるオペレーティングシステムである。同一のモジュールが、ホスト座標、ベアメタル座標、およびブラウザ内で同一の意味論を持つ。仮想マシンやコンテナは座標であり、それぞれが境界を提供する。WebAssemblyランタイムは、その境界上へとロワリングされたオペレーティングシステムである。もしその座標が保証を履行できない場合、意図は拒否される。

ベアメタル・カーネルは法がネイティブに動作する座標である。信頼計算基盤はホスト標準ライブラリなしでリンクされ、実行時（JIT）コンパイラはその基盤の外部に留まる。カーネルは第2の製品ではない。ファブリックとは他の計算機群のことであり、観測される成果物は単一のモジュール、単一のレシート、そして単一の拒否である。

出典：[jos.transaction.science](https://jos.transaction.science/) およびUnified Design Architecture、ロワリング、ならびにWebAssemblyランタイム・クレートに関するJouleOSプロジェクト文書。ソースツリーは公開されていない。

---

<div id="13-design-guide-what-to-require" class="anchor-alias" aria-hidden="true"></div>

## 13. 設計指針：何を要件とすべきか

設計指針は読者が検査可能な要件で締めくくられるべきであり、特定ブランドへの選好で終わるべきではない。

1. 製品名の前にまず役割（ジョブ）を名指しすること。カーネル、ビルド、ミドルウェア、ハイパーバイザ、ゲスト、変換、ヒューマンサーフェスである。
2. Yoctoはビルドシステム、ROS 2はミドルウェア、seL4は検証済みマイクロカーネル、Linux・XNU・Windowsカーネルはカーネル、アセンブリは命令セットの傍らにあるものとして区別を保つこと。
3. 商用HarmonyOS、WeensyOS、およびTaosについては、一次資料のページがカーネルを明言するまで未解決のまま残すこと。
4. エージェントを計算機の法のもとにあるゲストプログラムとして扱い、人間の上にある新しい段として扱わないこと。
5. トークンではなく、state（状態構築）、retrieve（検索）、refine（洗練）、check（検査）から成るスケジュールを要件とすること：Energy-Oriented Computing。
6. ケイパビリティをジュール予算に束縛し、委譲時に権限を狭め、ツール出力をデータとして扱い、モデルの外部で検査し、JCR-1レシートを封印する法を要件とすること：Joule Context Protocol。
7. 事前条件、事後条件、不変条件、フレーム、およびジュール上限を備えたコミットを要件とすること：JouleContract。
8. 作業を満たす最も低いS0からS7の段を、Grant、HwShunt・ModelBased・Estimatorのメータタグ、およびアテステーションとともに要件とすること：サンドボックス標準。
9. スケジュール、メータ、および拒否が計算機それ自体の上で実行され、すべてのエネルギー読取り値がその情報源を明記することを要件とすること。
10. 測定された座標ごとにロワリングされる単一の意図ストリーム、観測されるオペレーティングシステムとしてのWebAssemblyランタイム、および法がネイティブに動作する座標としてのベアメタル・カーネルを要件とすること。

---

<div id="14-claim-ledger" class="anchor-alias" aria-hidden="true"></div>

## 14. 主張台帳

種別：定義（本稿が用いる概念区分）、出典付き事実（公開ページまたはファイルに記載されている事実）、プロジェクト主張（対象プロジェクト自身の数値またはステータス）、OpenIE分析（OpenIE著者らの未公開スタック分析または収束分析で述べられている内容）。

| 主張 | 種別 | 出典 |
| --- | --- | --- |
| コンピュータとはハードウェアである。ソフトウェアとは制約のもとでの応用工学である。 | 定義 | OpenIEによる定義 |
| 教育上の順序：シリコン、チップ、ボード、ファームウェア、命令セット、ハードウェア抽象化、オペレーティングシステム、コンパイラおよびランタイム、プログラム、ヒューマンインターフェース。 | 定義 | スタック分析 §2 |
| アセンブリは11番目の番号付きの段ではなく、命令セットの傍らに位置する。 | 定義 | スタック分析 §2 |
| Yoctoはビルドシステムであり、そのイメージ内部のカーネルはLinuxである。 | OpenIE分析 | スタック分析 §4 |
| ROS 2はミドルウェアであり、オペレーティングシステムではない。 | OpenIE分析 | スタック分析 §4 |
| seL4は検証済みマイクロカーネルであり、カーネルコードとは特権モードのコードである。 | OpenIE分析 | スタック分析 §4 |
| Linux、XNU、およびWindowsカーネルはカーネルである（WindowsはMicrosoftのドライバ文書上の名称に従う）。 | OpenIE分析 | スタック分析 §4 |
| 6つの契約：命令、計算機の法、ビルド、ゲスト、変換、ヒューマンサーフェス。ミドルウェア、HAL、ファームウェア、ディストリビューションは7つ目の契約ではない。 | OpenIE分析 | 収束分析 |
| 商用HarmonyOSのカーネル、WeensyOS、およびTaosは未解決のまま残る。 | OpenIE分析 | スタック分析 §11；収束分析 §4 |
| NVIDIA Open Agent Safety Platform / OpenShellが2026年9月28日に発表；サンドボックス、スーパバイザ、ポリシー、オプションのBlueField Sentry。 | 出典付き事実 | https://developer.nvidia.com/blog/add-runtime-controls-to-ai-agents-with-nvidia-openshell/ ; https://investor.nvidia.com/news/press-release-details/2026/NVIDIA-Launches-Open-Agent-Safety-Platform-to-Secure-Agents-From-Testing-to-Deployment/default.aspx |
| OpenHumanはRust製、GPL-3.0、初期ベータ版；コアはホスト上；サンドボックス・バックエンドはNone / Local / Docker；ReadOnlyはジェイル強制においてNoneに帰着；昇格ツールはジェイルを出る；READMEの密度数値はメモリ測定値。 | 出典付き事実 / プロジェクト主張 | https://github.com/tinyhumansai/openhuman ; https://github.com/tinyhumansai/openhuman/pull/3261 |
| EOCパイプラインはstate-construct、retrieve、refine、checkであり、トークンではない。 | 出典付き事実 | [eoc.transaction.science](https://eoc.transaction.science/) |
| JCPのGrantはケイパビリティをジュール予算に束縛；子のGrantは権限を縮小；ツール出力はデータ；モデル外部での検査；JCR-1レシート。 | 出典付き事実 | [jcp.transaction.science](https://jcp.transaction.science/) |
| JouleContractのコミット・オブジェクトは事前条件、事後条件、不変条件、フレーム、ジュール上限を含む（ページソース）；v0.3ドラフト本文は§3で事前条件、事後条件、不変条件、上限を規定。 | 出典付き事実 | [joulecontract.transaction.science](https://joulecontract.transaction.science/)；v0.3.0ドラフト本文は未公開 |
| サンドボックス・ラダーS0からS7；条件を満たす最低段；HwShunt / ModelBased / Estimatorのメータタグ；アテステーション。 | 出典付き事実 | [sandbox.transaction.science](https://sandbox.transaction.science/) |
| JouleOS：単一レベルストア、EOCカスケード、ケイパビリティ台帳、出自付きエネルギー・オラクル、Rust、小規模TCB、AOTはTCB内・JITはTCB外、ベアメタル対ホスト型。 | プロジェクト主張 / 出典付き事実 | [jos.transaction.science](https://jos.transaction.science/)；プロジェクト文書（ツリー非公開） |
| OS資源としてのエネルギー：ECOSystemのcurrentcy、Cinderのreserveとtap、Odysseyの忠実度制御、EnerJの近似型、エネルギー比例性、Linux EAS。いずれもジュール限界下の認証結果でコミットをゲート制御しない。 | 出典付き事実 / 読解 | 第11.5節の各DOI |
| Wasmtimeの燃料は命令数を数えジュールではない。AMD Zen上のRAPLはモデル値である。seL4の証明は機能的正当性でありエネルギーではない。 | 出典付き事実 | 第12.1節、第12.3節、第12.5節 |
| JouleOS READMEにおけるLawful ~1 µJ、LlmInLoop ~5 mJ、コーパス上でのLLM全面使用比 ~10^5×。 | プロジェクト主張（READMEのみ；本研究の測定値ではない） | [jos.transaction.science](https://jos.transaction.science/)；プロジェクトREADME |
| Unified Design Architectureは測定された座標ごとにロワリングされる単一の成果物である。WebAssemblyランタイムが観測されるサーフェスである。仮想マシンやコンテナは座標である。ベアメタル・カーネルは法がネイティブに動作する場所であり第2の製品ではない。 | 定義 / ツリーの設計読解 | プロジェクト文書（ツリー非公開） |
| `jcp-satb-cad-spine` は `SATB-IO`（`L0..L4 × A1..N`）を `JCP` の各段へ写像し（`78,400` 通りの交わり対、暗黙の格上げ `0` 件）、`Falsifier 6`（ドリフト `<= 5.00%`）および `Step 7`（合計誤差 `<= 1 µJ`）を強制し、`310` 件の合格RustテストにわたりEd25519 `JCR-1` チェーンを検証する。 | 出典付き事実（ソフトウェア参照テスト） | 第11.2節、第12.5節；`jcp-satb-cad-spine` バンドル |
| `MEI-JCP-Tag-v1`（`32 mm × 24 mm` 2層PCB、DRC違反 `0` 件、`INA238` + `FRAM`、`36 × 28 × 7.5 mm` B-Rep筐体）は、`hold` / `settle` シャーディングにより `10,000` 回の `-20 °C` 起動シミュレーションにわたり重要警報 `40 / 40` 件を保全する；`board_metered: false`、`measured_j: null`。 | 出典付き事実（CAD + シミュレーション・パッケージ） | 第12.5節；[Metabolic Intelligence](/products/mei/) §4.4 |
| Horizon `H56`（`joule-os-sota @ d744028`、`hardware-invariance @ 87b3a52`、`joule-os-tristack @ 90fa086`）：`26-PD` + `3-VM` `seL4` ハイパーバイザ（Ring-0のドライバ/JSON/TLS/Ed25519コード行数 `0` 行：`netd`、`signer`、`intentd` をRing 3へ配置）、ライブAlif Ensemble DK-E7 4-CPU + デュアル `Ethos-U55` Vela（`CONV+POOL+ADD`）+ 双方向 `J28 DWMAC` ハードウェア・クォーラム、`VirtIO 1.2`（`Split` + `Packed` + `IN_ORDER` + `RING_RESET` + `MultiPort`）、耐量子 `FIPS 203 ML-KEM-512` / `ML-DSA-44` / `SLH-DSA-SHA3-128` / `NIST SP 800-232 Ascon` ゲート、およびカーネル検査済みLean `4.36.0` 定理 `55` 個。 | 出典付き事実（公開参照コミット） | 第15.1節；`openIE-dev/joule-os-sota`、`hardware-invariance`、`joule-os-tristack` |
| Horizon `H63`（`hardware-invariance @ 10060fb`、[`/papers/sel4-heterogeneous-hil-consensus/`](/papers/sel4-heterogeneous-hil-consensus/)）：`39-PD` + `3-VM` GC最小化 `seL4 Microkit 2.1.0`（`3.70 MiB` `loader.img`、`1,210` 個のCapDLルートオブジェクト、`24` 個のゼロ書込みパッシブMCSゲート、`12/12` 回のコールドリブート = `696/696` ラウンド）、`Qualcomm QCM6490` ゼロコンパイル `13,120 B` `QnnContext` `.bin`（`466..506 µs` 対 `.dlc` の `1,152..1,253 µs`、`2.47x..2.69x` 高速）+ 直接署名付き `Adreno 643` `OpSDotAccSat`（`4454`）+ `0` ホップ `6` カプセル `WAIOSWG4`、`Alif Ensemble E7` 4エポック `OSPI0 AES-128` + `8` 段Vela（`26` 演算、`12,544` MAC）+ 双方向 `IEEE 1588-2008` `PTP` サーボ（`-24,960 ns -> 40 ns`、`624x` 収束、経路遅延 `4,520 ns`）、`Slot O` 厳密 `Q12`/`Q24` 閉包（`q24_raw_dist_o = 0`、`q12_subdist_o = 0`）、および選択公理フリー `Lean 4.36.0` 定理（Quad-Stack `107` 個 / 合計 `148` 個、`I1 = 128 µJ`）。 | 出典付き事実（公開参照コミット） | 第15.2節；[`/papers/sel4-heterogeneous-hil-consensus/`](/papers/sel4-heterogeneous-hil-consensus/) |
| Horizon `H64`（`hardware-invariance @ 5eda7bf`、[`/papers/sel4-heterogeneous-hil-consensus/`](/papers/sel4-heterogeneous-hil-consensus/)）：`41-PD` + `3-VM` GC最小化 `seL4 Microkit 2.1.0`（`3.75 MiB` `loader.img`、`1,262` 個のCapDLルートオブジェクト、`26` 個のゼロ書込みパッシブMCSゲート、`12/12` 回のコールド・デュアルブート実行 = `720/720` ラウンド）、`PD #33`（`0x88CD` `WAIOSMGQ`）`QCM6490` マルチグラフ共有 `QnnContext` `.bin`（`numGraphs = 2`、`34 = 17 + 17` 演算、`25,544 B`、CRC `0x461af0e2`、`1,334-1,704 µs` 対 `2,756-3,295 µs` = `2.07×` 高速）+ `Adreno 643` `Wave-128` 協調サブグループ・プレフィックススキャン（`scan_s8 = 463`）+ `OpSDotAccSat` + `0` ホップ `896 B` `7` カプセル `WAIOSWG5`（`1,422 B < 1,472 B` Wi-Fi MTU）、`PD #34`（`0x88CE` `WAIOSPPS`）`Alif Ensemble E7` 5エポック `OSPI0 AES-128`（`5` 鍵スロット、`keyrot5 = 0x83051091`）+ `9` 段 `Arm Vela 5.2.0`（`30` NPU演算、`14,656` MAC、CPUフォールバック `0%`）+ `11 × 142 B = 1,562 B` `J28` バーストをゲート制御する `Synopsys DWMAC4` `IEEE 1588-2008` `PPS0` ハードウェア目標時刻トリガ（発火レイテンシ `0 ns`、`TSTARGT0 = 0x2`、`TSTRGTERR0 = 0`）、`13` ウェイ `JOUARENA` `Slot P` 双直交エポック鮮度閉包（`q24_raw_dist_p = 0`、`prov_p > prov_o`、`crc_p = 0xf4aaf87f != crc_o`、`O(1)` 協調ロールバック）、および選択公理フリー `Lean 4.36.0` 定理（Quad-Stack `111` 個 / 合計 `155` 個、`I1 = 128 µJ`）。 | 出典付き事実（公開参照コミット） | 第15.3節；[`/papers/sel4-heterogeneous-hil-consensus/`](/papers/sel4-heterogeneous-hil-consensus/) |
| Horizon `H65`（`hardware-invariance @ db58d86` / `0166305`、[`/papers/sel4-heterogeneous-hil-consensus/`](/papers/sel4-heterogeneous-hil-consensus/)）：`43-PD` + `3-VM` GC最小化 `seL4 Microkit 2.1.0`（`3.81 MiB` `loader.img`、`1,323` 個のCapDLオブジェクト、`28` 個のゼロ書込みパッシブゲート、`12/12` デュアルブート実行にわたる `744 / 744` コールドリブート・ラウンド、`+0` Ring-0 LoC）、`PD #35`（`0x88CF` `WAIOSMEM`）`QCM6490` ゼロコピー FastRPC `DMA-BUF`（`4,096 B`、`fd = 6`）を `3` グラフ共有 `QnnContext` 内の `6` 個の `QnnMem_register` ハンドル間で共有（`2,182 µs` 対 `4,565 µs` = `2.09×` 高速）+ ゼロコピー `VK_EXT_external_memory_dma_buf` `Adreno 643` `GL_KHR_shader_subgroup_ballot`（`0xe269964f`、`scan_s9 = 1337`）を Epoch-6 `0` ホップ `1,024 B` `8` カプセル・トンネル（`1,400 B < 1,472 B` MTU）内に封印、`PD #36`（`0x88D0` `WAIOSTSN`）`Alif Ensemble E7` 6エポック `OSPI0 AES-128`（`keyrot6 = 0x83061091`）+ `10` 段 `Arm Vela 5.2.0`（`34` NPU演算、`16,768` MAC、CPUフォールバック `0%`）+ `Synopsys DWMAC4` ハードウェアTSNゲート・スケジュール（`MTL_TxQ0_Op_Mode = 0x0007000a`、`1,704 B` `J28` レイヤ2バースト）、`I1 = 128 µJ` 下の `14` ウェイ `JOUARENA` `Slot Q`（`0xC800`）部分格子閉包（Epoch-31 来歴、`q24_raw_dist_q = 0`、`O(1)` 協調ロールバック）、および選択公理フリー `Lean 4.36.0` 定理（Quad-Stack `115` 個 / `WaiosProofs` 合計 `189` 個）。 | 出典付き事実（公開参照コミット） | 第15.4節；[`/papers/sel4-heterogeneous-hil-consensus/`](/papers/sel4-heterogeneous-hil-consensus/) |
| `open-standards`（`JCP` `C17`、`C21`、`C25`、`C36`；`JCR-1 v1.2`）：永続的修正受諾ストリーム、汚染サブ予算の厳密 `u64` 引落し、`RAPL 10 ms` / `NVML 100 ms` カウンタ更新周期下限（それより短い区間は `HwShunt` ではなく `Est` と格付け）、`S2` Wasm燃料およびマイクロVMエネルギー違反封印、`DPoP` + `RFC 9396/8693` 権限減衰、ハイブリッド `ML-DSA + Ed25519` 複合レシート（言語横断判定 `213` 件）、ならびに `JouleClaw` 反事実引用裏付けおよびEU機械規則Annex IIIマークル安全ログ。 | 出典付き事実（オープン標準スイート） | [/standards/](/standards/)；第15.1節 |

---

<div id="15-jouleos" class="anchor-alias" aria-hidden="true"></div>

## 15. JouleOS

JouleOSは、第13節の要件を満たすためにOpenIEの著者らによって構築された1つの設計である。ここではそれらの要件の裏付け証拠としてではなく、研究対象として記述する。ハードウェア、ランタイム、言語、およびサーフェスが1つの成果物を成す。その構成の名称がUnified Design Architectureである。

ランタイムは自らが占める座標を測定し、単一の意図ストリームをその座標上へとロワリングする。座標とはブラウザ、ホスト上のプロセス、仮想マシン、コンテナ、またはベアメタルである。WebAssemblyはスタックベースの仮想マシン向けのバイナリ命令形式であり、チップの命令セットではない。WebAssemblyランタイムが観測されるオペレーティングシステムである。同一のモジュールがあらゆる座標上で同一の意味論を持つ。もしその座標がケイパビリティまたはエネルギー保証を履行できない場合、意図は拒否される。

計算機の法はケイパビリティ台帳である。カーネルのみが型付きケイパビリティを発行する。委譲は付与された権限を狭め、失効は世代番号によって行われる。権限は暗黙の環境権限ではない。

永続化は単一レベルストアである。メモリ内のバイト列がそのまま永続バイト列であり、各変更は命令境界においてコミットされるかロールバックされる。

スケジュールはEnergy-Oriented Computingである。洗練（refine）ファミリは最も安価なものから順に実行される。検査は決定的であり、大規模言語モデルは判定者ではない。プロジェクトはLawfulを約1マイクロジュール、LlmInLoopを約5ミリジュールと記載している。

メータはプラットフォームが公開するカウンタを読み取り、その情報源を明記する。Appleシリコンではプロセスエネルギー・インターフェースであり、LinuxではRAPLである。それ以外の環境では情報源は推定器であり、推定器は実測ジュールではない。作業クラスを跨いだ合算は行われない。

ベアメタル・カーネルは、この法がネイティブに動作する座標である。その信頼計算基盤は小規模であり、ホスト標準ライブラリなしでリンクされる。実行時（JIT）コンパイルはその基盤の外部に留まる。他のすべての座標上でも同一のランタイムが実行される。カーネルは第2の製品ではない。

<div id="151-november-2026-horizon-h56-hypervisor-alif-dk-e7-quorum-and-post-quantum-receipt-spine--d744028---87b3a52---90fa086" class="anchor-alias" aria-hidden="true"></div>

### 15.1 2026年11月の到達点：Horizon `H56` ハイパーバイザ、Alif DK-E7 クォーラム、および耐量子レシート基盤（`@ d744028` / `@ 87b3a52` / `@ 90fa086`）

`joule-os-sota @ d744028`、`hardware-invariance @ 87b3a52`、`joule-os-tristack @ 90fa086`、および [`open-standards`](/standards/) にわたる3つの公開エンジニアリング・マイルストーンは、ハイパーバイザ、組込みNPU/Ethernetシリコン、耐量子暗号、および機械検査済み証明にわたり第13節の要件を具現化している。

- **`26-PD` + `3-VM` `seL4` ハイパーバイザ（`joule-os-sota @ d744028`）**：Horizon `H56` は、**Ring-0のドライバ、JSON、TLS、またはEd25519コード行数 `0` 行**のまま `26` 個の `seL4` 保護ドメインと `3` 個の隔離された仮想マシンにわたり実行を分割し、`netd`、`signer`、および `intentd` を **`VirtIO 1.2`**（`Split` + `Packed` + `IN_ORDER` + `RING_RESET` + `MultiPort`）リングで接続された非特権Ring-3保護ドメインへと完全に移行している。
- **ライブAlif Ensemble DK-E7ハードウェア・クォーラム（`hardware-invariance @ 87b3a52`、`joule-os-tristack @ 90fa086`）**：**Alif Ensemble DK-E7** の4-CPU複合体（`Cortex-A32` + デュアル `Cortex-M55`）、Velaコンパイル済み（`CONV+POOL+ADD`）演算子を実行するデュアル **`Ethos-U55`** マイクロNPU、および双方向 **`J28 DWMAC`** Ethernetフレームにわたり、実機上のヘテロジニアス・クォーラムを実行する。
- **耐量子暗号ゲートおよび `55` 個のLean `4.36.0` 定理**：受諾およびレシート境界において `FIPS 203 ML-KEM-512` 鍵カプセル化、`ML-DSA-44` およびステートレス・ハッシュベース `SLH-DSA-SHA3-128` 署名、ならびに `NIST SP 800-232 Ascon` 認証付き暗号を強制し、**カーネル検査済みのLean `4.36.0` 定理 `55` 個**を伴っている。
- **`open-standards` `JCP` および `JCR-1 v1.2` 整合**：`JCP` 条項 `C17`、`C21`、`C25`、および `C36`（永続的修正受諾ストリーム、汚染サブ予算の厳密 `u64` 引落し、それより短い区間を `HwShunt` ではなく `Est` と格付けする `RAPL 10 ms` および `NVML 100 ms` のカウンタ更新周期下限、`S2` WebAssembly燃料およびマイクロVMエネルギー違反封印、ならびに `DPoP` + `RFC 9396/8693` 権限減衰）、`JCR-1 v1.2` ハイブリッド `ML-DSA + Ed25519` 複合レシート（言語横断判定 `213` 件）、およびEU機械規則Annex IIIマークル安全ログを備えた `JouleClaw` 反事実引用裏付けを強制している。

<div id="152-december-2026-horizon-h63-39-pd-370-mib-gc-minimized-sel4-zero-compile-qnncontext-bin-and-bidirectional-ieee-1588-2008-ptp-servo--10060fb" class="anchor-alias" aria-hidden="true"></div>

### 15.2 2026年12月の到達点 Horizon `H63`：`39`-PD `3.70 MiB` GC最小化 `seL4`、ゼロコンパイル `QnnContext` `.bin`、および双方向 `IEEE 1588-2008` `PTP` サーボ（`@ 10060fb`）

Horizon `H56`（`26` 保護ドメイン）およびHorizon `H62`（`37` 保護ドメイン）から前進し、**Horizon `H63`**（`hardware-invariance @ 10060fb`、詳細は [`/papers/sel4-heterogeneous-hil-consensus/`](/papers/sel4-heterogeneous-hil-consensus/)）は、`joule-os-kernel` のRing-0ベースへの追加コード行数を **`+0` 行**に保ったまま、Quad-Stackハイパーバイザを **`39` 個の `seL4 Microkit 2.1.0` 保護ドメインおよび `3` 個のStage-2仮想マシン**へと拡張している。

- **`3.70 MiB` GC最小化 `seL4` イメージおよび `24` 個のゼロ書込みパッシブゲート**：全 `39` 個の保護ドメインを `--gc-sections -u microkit_name -u microkit_passive` でリンクすることにより、`loader.img` を `15.72 MiB`（静的CapDLオブジェクト `4,225` 個）から `4.25×` 縮小して **`3.70 MiB`（静的CapDLルートオブジェクト `1,210` 個、`ppcall = 45.4 µs`）**とし、厳密な `I1 = 128 µJ`（`112 + 11 + 1 + 4 = 128 µJ`）保存則のもと、**`12 / 12` 回のコールド電源喪失リブート（`696 / 696` 決定的ラウンド）**にわたり、信頼されないエッジハードウェア入力を**書込み可能な共有メモリマッピングを一切持たない（`rwMapCount = 0`）`24` 個のパッシブMCS検証ゲート**の背後に隔離する。
- **`Qualcomm QCM6490` ゼロコンパイル `QnnContext` `.bin` および直接署名付き `OpSDotAccSat`**：永続的な `13,120 B` のオフライン `QnnContext` バイナリ（`0x88CB` `WAIOSCTX`、`CRC-32 = 0x4c89c6e2`）を `.dlc` IRコンパイルの `1,152..1,253 µs` に対して **`466..506 µs`**（**`2.47×..2.69×` 高速**）でコールド・ハイドレートし、SoC内の6つのエンジン（`Adreno 643` ネイティブSPIR-V 1.6 `OpSDotAccSat` `4454` `sdot = 74` を含む）を非断片化 `0` ホップ `768 B` `6` カプセル `X25519 + Ascon-AEAD128` データグラム（`WAIOSWG4 -> WAIOSWGU`、`1,414..1,415 B < 1,472 B` Wi-Fi MTU）の内部に固定する。
- **`Alif Ensemble E7` 双方向 `IEEE 1588-2008` `PTP` サーボおよび `Slot O` 閉包**：4エポック `SE-RTSS` `OSPI0 AES-128` 鍵ローテーション（`keyrot4_tag = 0x83041091`）および並行 `8` 段Velaデュアル `Ethos-U55` 実行（`26` 演算、`12,544` MAC、CPUフォールバック `0%`）を、**双方向 `Synopsys DWMAC` ハードウェアTX（`TTSS`）+ RX（`CTXT`、`23` ディスクリプタ）`PTP` サーボ**（`0x88CC` `WAIOSSRV`）と組み合わせることで、クロックオフセットを **`-24,960 ns` から `40 ns`（`624×` 収束、経路遅延 `4,520 ns`）**へとロックし、`12` ウェイ `JOUARENA` の **`Slot O` を `Q24`、`Q12`、および `Q8` 距離が厳密にゼロの状態**（`q24_raw_dist_o = 0`、`q12_subdist_o = 0`）で昇格させる。これらは**Quad-Stack `107` 個 / 合計 `148` 個の選択公理フリー `Lean 4.36.0` 定理**（OpenIEの4リポジトリにわたる6カーネル検証済み宣言 `1,592` 個）によって裏付けられている。

<div id="153-december-2026-horizon-h64-41-pd-375-mib-sel4-multi-graph-shared-qnncontext-bin--wave-128-scan-and-synopsys-dwmac4-pps0-target-time-hardware-triggering--5eda7bf" class="anchor-alias" aria-hidden="true"></div>

### 15.3 2026年12月の到達点 Horizon `H64`：`41`-PD `3.75 MiB` `seL4`、マルチグラフ共有 `QnnContext` `.bin` + `Wave-128` スキャン、および `Synopsys DWMAC4` `PPS0` 目標時刻ハードウェア・トリガリング（`@ 5eda7bf`）

Horizon `H63`（`39` 保護ドメイン）から直接前進し、**Horizon `H64`**（`hardware-invariance @ 5eda7bf`、詳細は [`/papers/sel4-heterogeneous-hil-consensus/`](/papers/sel4-heterogeneous-hil-consensus/)）は、Ring-0の `joule-os-kernel` への追加コード行数を `+0` 行に保ったまま、Quad-Stack隔離基盤を **`41` 個の `seL4 Microkit 2.1.0` 保護ドメインおよび `3` 個のStage-2仮想マシン**（`3.75 MiB` `loader.img`、静的CapDLルートオブジェクト `1,262` 個、`rwMapCount = 0` の**ゼロ書込みパッシブ検証ゲート `26` 個**、**`12 / 12` 回のデュアルブート実行にわたる `720 / 720` コールドリブート・ラウンド**）へと拡張している。

- **`PD #33`（`0x88CD` `WAIOSMGQ`）：`QCM6490` マルチグラフ共有 `QnnContext` `.bin` および `Wave-128` 協調スキャン**：共有 `25,544 B` のマルチグラフ `QnnContext` バイナリ（`numGraphs = 2`、`34 = 17 + 17` 演算、CRC `0x461af0e2`）を2グラフ個別構成の `2,756-3,295 µs` に対して **`1,334-1,704 µs`（`2.07×` 高速）**でハイドレートし、`Adreno 643` の `Wave-128` 協調サブグループ・プレフィックススキャン（`scan_s8 = 463`）、ネイティブ符号付き `OpSDotAccSat`、およびEpoch-5 `0` ホップ **`896 B` `7` カプセル `WAIOSWG5` トンネル（`1,422 B < 1,472 B` Wi-Fi MTU）**と並行動作させる。
- **`PD #34`（`0x88CE` `WAIOSPPS`）：`Alif Ensemble E7` 5エポック `AES-128` + `9` 段 `Arm Vela 5.2.0` + `PPS0` 目標時刻トリガ**：`5` 個の `OSPI0 AES-128` ハードウェア鍵スロット（`keyrot5 = 0x83051091`）をローテーションし、並行するデュアル `Ethos-U55` コア上で `30` 個のNPU演算（`14,656` MAC、CPUフォールバック `0%`）を実行するとともに、`H63` の双方向 `PTP` サーボ（`-24,960 ns -> 40 ns`）を、`11 × 142 B = 1,562 B` の `J28` レイヤ2バーストをゲート制御するアクティブな **`Synopsys DWMAC4` `IEEE 1588-2008` `PPS0` ハードウェア目標時刻トリガ（発火レイテンシ `0 ns`、`TSTARGT0 = 0x2`、`TSTRGTERR0 = 0`）**と組み合わせる。
- **`13` ウェイ `JOUARENA` `Slot P` 双直交エポック鮮度閉包および `155` 個の選択公理フリー `Lean 4.36.0` 定理**：上位 `56` ビットのエポック鮮度（`prov_p > prov_o`、`crc_p = 0xf4aaf87f != crc_o`）によってゼロ距離固定小数点の同点（`q24_raw_dist_p = 0`、`q12_subdist_p = 0`、`dist_p = 0`）を解消し、`O(1)` 協調ロールバック（`tx_epoch: 28 -> 29 -> 30`）および **Quad-Stack `111` 個 / 合計 `155` 個の `waiOS` 選択公理フリー `Lean 4.36.0` 定理**にわたる厳密な `I1 = 128 µJ` 保存を達成する。

<div id="154-december-2026-horizon-h65-43-pd-381-mib-sel4-zero-copy-fastrpc-dma-buf--vulkan-subgroup-ballot-10-stage-vela--dwmac4-tsn-gate-schedule-and-slot-q-closure--db58d86" class="anchor-alias" aria-hidden="true"></div>

### 15.4 2026年12月の到達点 Horizon `H65`：`43`-PD `3.81 MiB` `seL4`、ゼロコピー FastRPC `DMA-BUF` + `Vulkan` サブグループ・バロット、`10` 段 `Arm Vela 5.2.0` + `Synopsys DWMAC4` TSN ゲート・スケジュール、および `Slot Q` 閉包（`@ db58d86` / `0166305`）

Horizon `H64`（`41` 保護ドメイン）からさらに前進し、**Horizon `H65`**（`hardware-invariance @ db58d86` / `0166305`、詳細は [`/papers/sel4-heterogeneous-hil-consensus/`](/papers/sel4-heterogeneous-hil-consensus/)）は、Quad-Stackハイパーバイザを **`43` 個の `seL4 Microkit 2.1.0` 保護ドメインおよび `3` 個の仮想マシン**（**`3.81 MiB` `loader.img`**、**`1,323` 個の `CapDL` オブジェクト**、**ゼロ書込みパッシブゲート `28` 個**、**`12 / 12` 回のデュアルブート実行にわたる `744 / 744` コールドリブート・ラウンド**、Ring-0追加 `+0` 行、ならびに**選択公理フリー `Lean 4.36.0` 定理 Quad-Stack `115` 個 / `WaiosProofs` 合計 `189` 個**）へと拡張する。

- **`PD #35`（`0x88CF` `WAIOSMEM`）：`QCM6490` ゼロコピー FastRPC `DMA-BUF` および `VK_EXT_external_memory_dma_buf`**：ゼロコピー FastRPC `DMA-BUF`（`4,096 B`、`fd = 6`）を `3` グラフ共有 `QnnContext` 内の `6` 個の `QnnMem_register` ハンドル間で共有し（**`4,565 µs` に対し `2,182 µs` = `2.09×` 高速**）、ゼロコピー `VK_EXT_external_memory_dma_buf` を介した `Adreno 643` `GL_KHR_shader_subgroup_ballot`（`0xe269964f`、`scan_s9 = 1337`）とともに Epoch-6 `0` ホップ `1,024 B` `8` カプセル・トンネル（`1,400 B < 1,472 B` MTU）内に封印する。
- **`PD #36`（`0x88D0` `WAIOSTSN`）：6エポック `OSPI0 AES-128` + `10` 段 `Arm Vela 5.2.0` + `Synopsys DWMAC4` TSN ゲート・スケジュール**：`Alif Ensemble E7` 上の `6` エポック `OSPI0 AES-128` 鍵ローテーション（`keyrot6 = 0x83061091`）および **`10` 段 `Arm Vela 5.2.0`（`34` NPU演算、`16,768` MAC、CPUフォールバック `0%`）** を、`Synopsys DWMAC4` ハードウェアTSNゲート・スケジュール（`MTL_TxQ0_Op_Mode = 0x0007000a`、`1,704 B` `J28` レイヤ2バースト）と結合する。
- **`14` ウェイ `JOUARENA` `Slot Q`（`0xC800`）部分格子閉包**：厳密な `I1 = 128 µJ` 保存のもとで Epoch-31 来歴（`q24_raw_dist_q = 0`、`O(1)` 協調ロールバック）を閉じる。
