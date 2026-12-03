---
title: "원형적 이상 언어: 유도된 공식과 다중 전략 연구 계획"
deck: "구문 구성소 열거를 중단하고 제1원리로부터 후보 이상 언어 L*_phi를 유도한다: 8개 계산 바닥에 걸친 Felleisen 독립 프리미티브상의 바닥 매개변수화 란다우어 최소화, 21개 결정론적 검증 전략, 12개 반증기, 그리고 12,117개 언어에 걸친 재현 가능한 (U, O, R) 차분 자를 제시한다."
lang: "ko"
source: "ideal-language-derivation"
complete: true
---

<div id="the-prototypical-ideal-language-a-derived-formula-and-multi-strategy-research-plan" class="anchor-alias" aria-hidden="true"></div>

<ul id="terms" class="sr-only" aria-label="정의된 두문자어 및 약어">
  <li>ABI: 응용 프로그램 이진 인터페이스 (Application Binary Interface)</li>
  <li>ADC: 아날로그-디지털 변환기 (Analog-to-Digital Converter)</li>
  <li>ADT: 대수적 데이터 타입 (Algebraic Data Type)</li>
  <li>AGX: 자율 머신용 그래픽스 및 연산 모듈 (Autonomous Machines Graphics and Compute Module)</li>
  <li>AI: 인공지능 (Artificial Intelligence)</li>
  <li>AIEE: 미국전기학회 (American Institute of Electrical Engineers)</li>
  <li>AMS: 미국수학회 (American Mathematical Society)</li>
  <li>AMD: Advanced Micro Devices</li>
  <li>AOT: 사전 컴파일 (Ahead-Of-Time compilation)</li>
  <li>API: 응용 프로그래밍 인터페이스 (Application Programming Interface)</li>
  <li>APU: 가속 처리 장치 (Accelerated Processing Unit)</li>
  <li>ARM64: 64비트 Arm 아키텍처 (64-bit Arm Architecture)</li>
  <li>ASE: 자동화 소프트웨어 공학 학술대회 (Automated Software Engineering)</li>
  <li>AST: 추상 구문 트리 (Abstract Syntax Tree)</li>
  <li>AWK: Aho, Weinberger, Kernighan 텍스트 처리 언어</li>
  <li>BEAM: Bogdan의 Erlang 추상 기계 (Bogdan's Erlang Abstract Machine)</li>
  <li>BPF: 버클리 패킷 필터 (Berkeley Packet Filter)</li>
  <li>BSS: Blum-Shub-Smale 실수 계산 기계 모델</li>
  <li>BTF: BPF 타입 포맷 (BPF Type Format)</li>
  <li>CACM: Communications of the ACM</li>
  <li>CAS: 콘텐츠 주소 지정 저장소 (Content-Addressed Storage)</li>
  <li>CBF: 제어 장벽 함수 (Control Barrier Function)</li>
  <li>CCC: 데카르트 닫힌 범주 (Cartesian Closed Category)</li>
  <li>CGO: 코드 생성 및 최적화 심포지엄 (Code Generation and Optimization Symposium)</li>
  <li>CHERI: 역량 하드웨어 확장 RISC 명령어 (Capability Hardware Enhanced RISC Instructions)</li>
  <li>CI: 지속적 통합 (Continuous Integration)</li>
  <li>CIM: 결맞음 이징 기계 (Coherent Ising Machine)</li>
  <li>CLBG: 컴퓨터 언어 벤치마크 게임 (Computer Language Benchmarks Game)</li>
  <li>CLR: 공통 언어 런타임 (Common Language Runtime)</li>
  <li>CMOS: 상보성 금속 산화막 반도체 (Complementary Metal-Oxide-Semiconductor)</li>
  <li>CPS: 연속 전달 스타일 (Continuation-Passing Style)</li>
  <li>CPU: 중앙 처리 장치 (Central Processing Unit)</li>
  <li>CSP: 통신 순차 프로세스 (Communicating Sequential Processes)</li>
  <li>CSS: Calderbank-Shor-Steane 양자 오류 정정 부호</li>
  <li>CSV: 쉼표로 구분된 값 (Comma-Separated Values)</li>
  <li>DAG: 유향 비순환 그래프 (Directed Acyclic Graph)</li>
  <li>DC: 직류 (Direct Current)</li>
  <li>DMA: 직접 메모리 접근 (Direct Memory Access)</li>
  <li>DOI: 디지털 객체 식별자 (Digital Object Identifier)</li>
  <li>DRAM: 동적 임의 접근 메모리 (Dynamic Random-Access Memory)</li>
  <li>DSL: 도메인 특화 언어 (Domain-Specific Language)</li>
  <li>DSP: 디지털 신호 처리기 (Digital Signal Processor)</li>
  <li>EDVAC: 전자식 이산 변수 자동 컴퓨터 (Electronic Discrete Variable Automatic Computer)</li>
  <li>ENTCS: Electronic Notes in Theoretical Computer Science</li>
  <li>FFT: 고속 푸리에 변환 (Fast Fourier Transform)</li>
  <li>FIFO: 선입선출 하드웨어 큐 (First-In, First-Out hardware queue)</li>
  <li>FPGA: 필드 프로그래머블 게이트 어레이 (Field-Programmable Gate Array)</li>
  <li>G0: 원시 노드 타입 세분도 또는 상수 시간 룩업 단</li>
  <li>G1: 정규화된 구문 구성소 이름 세분도</li>
  <li>G2: 개념 어휘집 세분도</li>
  <li>G3: 의미 계층 수준 세분도</li>
  <li>GC: 가비지 컬렉션 (Garbage Collection)</li>
  <li>GHC: Glasgow Haskell Compiler</li>
  <li>GPAC: 범용 아날로그 컴퓨터 (General Purpose Analog Computer)</li>
  <li>GPU: 그래픽 처리 장치 (Graphics Processing Unit)</li>
  <li>HOPL: 프로그래밍 언어사 학술대회 (History of Programming Languages)</li>
  <li>HTML: 하이퍼텍스트 마크업 언어 (HyperText Markup Language)</li>
  <li>IBM: International Business Machines</li>
  <li>ICALP: 오토마타·언어·프로그래밍 국제 콜로키움 (International Colloquium on Automata, Languages, and Programming)</li>
  <li>IDL: 이상 유도 언어 반증기군 (Ideal Derived Language falsifier family)</li>
  <li>IEEE: 국제전기전자공학회 (Institute of Electrical and Electronics Engineers)</li>
  <li>INA238: Texas Instruments 고정밀 디지털 전력 모니터</li>
  <li>INA3221: Texas Instruments 3채널 션트 및 버스 전압 모니터</li>
  <li>IO: 입출력 (Input and Output)</li>
  <li>IOReport: Apple Silicon 비특권 에너지 텔레메트리 하위 시스템</li>
  <li>IQR: 사분위수 범위 (Interquartile Range)</li>
  <li>IR: 중간 표현 (Intermediate Representation)</li>
  <li>ISA: 명령어 집합 아키텍처 (Instruction Set Architecture)</li>
  <li>JACM: Journal of the ACM</li>
  <li>JIT: 적시 컴파일 (Just-In-Time compilation)</li>
  <li>JLAP: Journal of Logic and Algebraic Programming</li>
  <li>JSC: JavaScriptCore 가상 머신 (JavaScriptCore virtual machine)</li>
  <li>JSON: JavaScript 객체 표기법 (JavaScript Object Notation)</li>
  <li>JVM: Java 가상 머신 (Java Virtual Machine)</li>
  <li>KL: Kullback-Leibler 발산</li>
  <li>LMCS: Logical Methods in Computer Science</li>
  <li>LLVM: Low Level Virtual Machine 컴파일러 인프라</li>
  <li>LSP: Language Server Protocol</li>
  <li>LUT: 룩업 테이블 (Lookup Table)</li>
  <li>MDL: 최소 기술 길이 (Minimum Description Length)</li>
  <li>MLIR: 다단계 중간 표현 (Multi-Level Intermediate Representation)</li>
  <li>MLISP: 최소 LISP 9명령 튜링 완전 커널</li>
  <li>MMIO: 메모리 매핑 입출력 (Memory-Mapped Input and Output)</li>
  <li>MPU: 메모리 보호 장치 (Memory Protection Unit)</li>
  <li>MUX: 멀티플렉서 (Multiplexer)</li>
  <li>N64: 64원자 보편 코딩 기저 핵 (Sixty-four-atom Universal Coding Basis nucleus)</li>
  <li>NVIDIA: NVIDIA 가속 컴퓨팅 하드웨어</li>
  <li>ODE: 상미분방정식 (Ordinary Differential Equation)</li>
  <li>OISC: 단일 명령어 집합 컴퓨터 (One-Instruction Set Computer)</li>
  <li>OOPSLA: 객체지향 프로그래밍·시스템·언어·응용 학술대회 (Object-Oriented Programming, Systems, Languages, and Applications)</li>
  <li>OS: 운영체제 (Operating System)</li>
  <li>PHP: PHP Hypertext Preprocessor</li>
  <li>PLDB: 프로그래밍 언어 데이터베이스 (Programming Language Database)</li>
  <li>PLDI: 프로그래밍 언어 설계 및 구현 학술대회 (Programming Language Design and Implementation)</li>
  <li>PNAS: 미국국립과학원회보 (Proceedings of the National Academy of Sciences)</li>
  <li>PR: 풀 리퀘스트 (Pull Request)</li>
  <li>QIR: 양자 중간 표현 (Quantum Intermediate Representation)</li>
  <li>RAM: 임의 접근 메모리 (Random-Access Memory)</li>
  <li>RAPL: 실행 평균 전력 한계 (Running Average Power Limit)</li>
  <li>RCE: Reality Code Engine</li>
  <li>RFC: Request for Comments</li>
  <li>RISC: 축소 명령어 집합 컴퓨터 (Reduced Instruction Set Computer)</li>
  <li>SC: 안정화-합성 규칙군 (Settle-Composition rule family)</li>
  <li>SHA: 안전 해시 알고리즘 (Secure Hash Algorithm)</li>
  <li>SIMD: 단일 명령 다중 데이터 (Single Instruction, Multiple Data)</li>
  <li>SKI: S, K, I 콤비네이터 계산</li>
  <li>SNR: 신호 대 잡음비 (Signal-to-Noise Ratio)</li>
  <li>SPIR: 표준 이식형 중간 표현 (Standard Portable Intermediate Representation)</li>
  <li>SQL: 구조화 질의어 (Structured Query Language)</li>
  <li>SRAM: 정적 임의 접근 메모리 (Static Random-Access Memory)</li>
  <li>SSA: 정적 단일 대입 (Static Single Assignment)</li>
  <li>SSH: Secure Shell</li>
  <li>SUBLEQ: 감산 후 0 이하 시 분기 명령 (Subtract and Branch if Less than or Equal to Zero)</li>
  <li>TBS: 삼체 해법 반증기군 (Three-Body Solution falsifier family)</li>
  <li>TI: Texas Instruments</li>
  <li>TOPLAS: Transactions on Programming Languages and Systems</li>
  <li>UCB: 보편 코딩 기저 (Universal Coding Basis)</li>
  <li>UI: 사용자 인터페이스 (User Interface)</li>
  <li>URL: 통합 자원 식별 위치 (Uniform Resource Locator)</li>
  <li>VM: 가상 머신 (Virtual Machine)</li>
  <li>Wasm: WebAssembly</li>
  <li>WasmGC: WebAssembly 가비지 컬렉션 확장 (WebAssembly Garbage Collection extension)</li>
</ul>

<p class="font-mono text-xs text-brand-slate mb-6">
  아카이브 인쇄판: <a href="/pdfs/ideal-language-derivation.pdf">HTML-to-PDF</a> · <a href="/pdfs/latex/ideal-language-derivation.pdf">조판된 LaTeX PDF</a> (<a href="/pdfs/latex/ideal-language-derivation.tex">.tex 소스</a>) · Wave-1 &amp; Wave-2 결정론적 영수증 (<code>17/21</code> 트랙, <code>26</code> 파일): <a href="/data/lstar/manifest.json">/data/lstar/manifest.json</a> (<code>sha256: d085138572f8b403...</code>)
</p>

> **핵심 결론: 열거보다 공식.** `131`은 센서스(전수 조사) 결과에 불과했다. 즉, 실측된 Tree-sitter 문법 전반에서 `8.8%`의 빈도 컷오프를 통과한 표층 구문 구성소 이름의 개수(`25%` 컷오프에서는 `45 ± 1`개)였을 뿐, 결코 최종 목적지가 아니었다. 이상 언어는 우리가 유도해 내는 고정점 $L^*_\varphi$이다. 그 크기는 사전에 임의로 선택되는 것이 아니라 유도의 결과로 도출된다. 튜링 완전성은 $L^*_\varphi$ 아래에서 검토되는 역사적 후보 계산 바닥(computational floor) 중 하나일 뿐이며, 에너지가 제한되고 유한하며 외부와 상호작용하는 실제 실리콘 앞에서 당연한 전제로 가정되는 대신 시험대에 오른다. 이산 이진 스위칭 또한 전제하지 않는다. 만약 어떤 프리미티브가 트랜지스터 덕분에 쌍안정 스위칭이 저렴해졌다는 이유만으로 성립한다면, 그것은 기판 독립적인 계산 불변량이 아니라 트랜지스터 시대의 인공물일 뿐이다. 모든 프리미티브는 두 번에 걸쳐 입학 자격을 증명해야 한다. 한 번은 국소적 표현력으로, 또 한 번은 줄(joule) 단위의 에너지로다.

---

<div id="abstract" class="anchor-alias" aria-hidden="true"></div>

## 초록

[언어 성좌(The Language Constellation)](/constellation/) 및 동반 연구들의 초기 판본은 실측된 Tree-sitter 문법들을 `131`개의 구문 구성소 위로 사영하고, `64`개 생성원으로 이루어진 보편 코딩 기저(`UCB` / `N64`) 내부에서 해당 입력 행렬에 대한 조건부 최소 기술 길이(`MDL`) 압축 성질을 증명했다. 그러나 그 파이프라인을 감사하면 **조밀한 관측**(티코 브라헤의 성표)과 **제1원리 유도**(요하네스 케플러의 궤도 방정식) 사이의 근본적인 구분이 드러난다. 편집상의 컷오프 임계값 $\theta$로 AST 노드 빈도를 필터링하는 작업은 역사 속 언어 설계자들이 가장 빈번하게 모방하고 복제한 표층 이름(`G1` 선언 문법 기준 $\theta \approx 8.8\%$에서 `131`개 이름, $\theta = 25\%$에서 `45 ± 1`개)을 세는 것일 뿐, 물리적으로 실현 가능한 컴퓨팅 시스템이 필연적으로 표현해야 하는 대상을 규명하는 것이 아니다.

본 논문은 원형적 이상 언어를 제약 조건부 란다우어 최소화 문제로 정식화한다.

$$L^*_\varphi = \arg\min_{C \subseteq U} \Lambda(C) \quad \text{subject to} \quad \text{cover}(C) = S,\; \text{Floor}_\varphi(C),\; \forall c \in C : \text{Indep}(c, C),$$

여기서 독립성 조건은 Felleisen 비매크로 표현 가능성 $c \notin \text{MacroExp}(C \setminus \{c\})$을 만족하거나, 고정된 과제군 전반에서 에너지 초과지불 비율이 $\rho_{\text{enc}}(c) > \kappa$를 초과할 것을 요구한다. 제1절은 Church-Turing 완전성을 무비판적인 공리로 취급하는 대신, **여덟 가지 후보 계산 바닥** $\varphi \in \Phi$를 나란히 놓고 비교 평가한다. 곧 Turing/Church/Kleene/Post(`1936`, 비타입 프리미티브 약 `~5`개)와 Gandy 메커니즘(`1980`, 프리미티브 약 `~6`개)으로부터 본 연구의 작업 선택인 **란다우어 소거 회계를 갖춘 유한 상태 + 상호작용 바닥**(개방형 프리미티브 약 `~10-12`개), 나아가 가역 바닥, 연속 아날로그 바닥(`GPAC`/`BSS`), 에너지 지형 바닥(`'step'` 옆에 `'settle'`을 추가하는 `Hopfield`/`Ising`), 열역학·인메모리 바닥까지 포괄하며, 그 상단 외곽은 오직 비물리적 반증기 울타리로서만 기능하는 초계산(`Copeland 2002`)으로 경계 짓는다.

단일 방법론이 센서스 편향을 은밀히 다시 끌어들여 $L^*_\varphi$를 오염시키는 일을 차단하기 위해, 제2절은 `131`을 `census v1` 컷오프로 퇴역시키고 차분 평가를 도입하며, 제3절은 제약 조건부 란다우어 비용 모델을 정식화하고, 제4절은 일곱 개의 **자 준비 완료 게이트(Ruler Readiness Gates)**를 설정하며, 제5절은 `Primitive`, `Energy`, `Descriptive`, `Adversarial`의 네 군집에 걸쳐 분할된 **21개 전략 결정론적 연구 계획(`S1`-`S21`)**을 등록한다. 제6절은 비트 단위로 재현 가능한 `26`개 콘텐츠 주소 지정 산출물(`sha256: d0851385...`)에 걸친 **Wave 1 및 Wave 2 결정론적 실행(`17 / 21` 트랙: `S1`-`S6`, `S8`-`S11`, `S14`-`S17`, `S19`-`S21`)** 결과를 보고한다. 핵심 결과로서, **`6 / 6`개 비센서스 `Primitive` 트랙 모두**(`S1`, `S5` `CCC`/핸들러, `S6` 2부 Rissanen `MDL`, `S8` 선형 논리/Curry-Howard, `S9` $\pi$-계산/`CSP`, `S15` 프로그램 합성 + `S17` `SKI`/`OISC` 하한)가 동형 사상 범위 내에서 **`10`개 핵심 프리미티브**로 일치 수렴한다(동적 역량 봉인기/개봉기 감쇠를 실체화할 때에만 `11`개가 되며, 정적 역량은 어휘적 $\nu$-스코핑 아래에서 `0`개의 신규 프리미티브를 추가한다). 또한 `Framework Ryzen AI Max+ 395`(`Linux powercap` RAPL, `11`개 언어), `Apple M3 Ultra`(`macmon` IOReport, `20`개 언어), `Apple M5 Max`(`macmon`, `8`개 언어)에 걸친 비특권 3호스트 에너지 스위프는 $\kappa = 4.0$을 보정하며(3호스트 기하평균 인코딩 비율 `3.19×`-`15.32×`; 총 에너지 기준 `M5 Max` 대 `M3 Ultra`에서 `Spearman ρ = 1.000`, 대 `Ryzen AI Max+ 395`에서 `0.900`), 전향적 홀드아웃 평가는 신규 유입 문법 `287..311`에서 **`25 / 25` (`100.0% >= 95%`)** 통과(`287..350` 전체 확장 문법에서 `64 / 64`)를 기록하면서 요구된 신규 프리미티브 수가 `0`개임을 입증한다. 제7절은 열두 개의 반증기(`IDL-F1`-`IDL-F12`)를 제시하고, 제8절은 일곱 가지 사이트 간 정합화 항목을 모두 종결하며, 제9절은 5단계 배포 순서를 기록한다. Wave-3 트랙(`S7`, `S12`, `S13`, `S18`)과 명시적 자 임계값 최종 승인이 완료될 때까지 유도된 코어는 엄격히 **`candidate L*_φ (still refining)`**이라는 표지를 유지한다.

---

<div id="1-the-ideal-language-as-a-derivable-formula" class="anchor-alias" aria-hidden="true"></div>

## 1. 유도 가능한 공식으로서의 이상 언어

<div id="11-moving-beyond-the-1936-clerk-model" class="anchor-alias" aria-hidden="true"></div>

### 1.1 1936년 서기 모델을 넘어서

언어 설계의 중심 질문은 더 이상 *"튜링 완전성이 무엇을 요구하는가?"*가 아니다. 새로운 질문은 *"물리적으로 실현 가능한 모든 계산 시스템이 무엇을 표현해야 하며, 그 열역학적 비용은 얼마인가?"*이다.

`1936`년 Alan Turing [1]은 유한한 국소 주의력과 무한히 공급되는 종이 테이프를 가지고 작업하는 인간 서기(clerk)를 이상화함으로써 힐베르트의 *결정 문제(Entscheidungsproblem)*에 답했다. 같은 해 Alonzo Church(`\lambda`-계산 [2]), Stephen Kleene($\mu$-재귀 함수 [3]), Emil Post(조합 재작성 규칙 [4]) 역시 외연적으로 동치인 계산 가능 정수 함수 부류에 도달했다. 이들의 수렴은 무계(unbounded) 작업 공간 위에서 수행되는 기계적 기호 조작의 한계에 대한 강력한 증거다. 그러나 그것은 유한한 에너지 예산 아래 물리적 센서, 네트워크, 액추에이터와 결합된 실제 기계가 무엇을 네이티브로 표현하도록 설계되어야 하는지에 대한 증거가 **아니다**.

실제 존재하는 모든 컴퓨팅 시스템은 여섯 가지 기약 불가능한 물리적 행위를 수행한다. 즉 **상태를 구별하고**, **시간을 가로질러 상태를 유지하며**, **전이를 반복하고**, **모듈식 부품을 합성하며**, **외부 환경과 정보를 교환하고**, **소거되는 비트당 최소 $k_B T \ln 2$의 열을 소산한다**. 이 연산들을 포착하는 최소 형식 바닥이 무엇인지는 `1936`년으로부터 무비판적으로 물려받을 유산이 아니라 검증 가능한 매개변수 $\varphi$다.

<div id="12-eight-candidate-computational-floors-side-by-side" class="anchor-alias" aria-hidden="true"></div>

### 1.2 여덟 가지 후보 계산 바닥의 병렬 비교

표 1은 트랙 `S1`([`/data/lstar/`](/data/lstar/manifest.json))에서 실행된 $\Phi$ 내부의 여덟 가지 후보 계산 바닥을 나란히 평가한 결과다.

| 바닥 $\varphi$ | 주요 문헌 출처 | 핵심 주장 | 구성소 집합에 대한 함의 (`S1` 출력) |
| :--- | :--- | :--- | :--- |
| **$\varphi_1$ · Turing / Church / Kleene / Post (`1936`)** | Turing [1], Church [2], Kleene [3], Post [4] | 무계 테이프 또는 무제한 재귀가 유효 계산 가능성을 정의한다 | 조건 분기, 무계 재귀/루프, 무계 상태를 요구한다. 원리상 비타입 $\lambda$만으로 충분하며 에너지 가격 책정 전에는 약 `~5`개 프리미티브(`\lambda`, choice, loop, ref, control)로 축약되고, 동시성과 타입은 전역 인코딩으로 밀려난다 |
| **$\varphi_2$ · Gandy 메커니즘 (`1980`)** | Gandy [5], Deutsch [6] | 물리적 이산 기계는 유한 상태 밀도, 인과적 국소성, 유계 신호 속도를 따르며 튜링 기계 이상을 계산하지 못한다 | 점근적 결정 가능성은 $\varphi_1$과 동일하지만, 인과적 국소성이 **유계 병렬 합성**(약 `~6`개 프리미티브)을 전역 인터리빙 인코딩에서 구조적 필연으로 격상시킨다 |
| **$\varphi_3$ · 유한 상태 + 상호작용 + 란다우어 (작업 선택)** | Milner [7], Wegner [8], Landauer [9] | 실제 실리콘은 환경과 결합된 유한 상태 변환기이며, 무계 저장소는 외부 할당 요청이고 비트 소거는 $k_B T \ln 2$를 지불한다 | 무계 내부 테이프가 **채널 상호작용**으로 대체되고, 루프는 내부 공간이 아닌 **시간**에서만 무계가 된다. 여기에 란다우어 인코딩 상계(`\kappa`) + 타입 봉인 + 명세를 결합하면 **약 `~10-12`개 개방형 프리미티브**가 도출된다 |
| **$\varphi_4$ · 가역 / 란다우어 유계 (`1961-1973`)** | Landauer [9], Bennett [10], Bérut et al. [11] | 오직 논리적 비트 소거만이 의무적인 $k_B T \ln 2$ 하한을 지며, 전단사 갱신은 근본적 소거 발열을 회피한다 | 파괴적 대입이 **가역 갱신**(`x ^= f(y)`)과 **명시적으로 가격이 매겨진 `erase` 구성소**로 분해되어 열역학적 소산이 구문 표면에 가시화된다 |
| **$\varphi_5$ · 연속 / 아날로그 (`GPAC` / `BSS`)** | Shannon [12], Blum-Shub-Smale [13] | 미분 해석기(`GPAC`)는 연속 궤적을 적분하고 `BSS` 기계는 정확한 실수 위에서 계산한다 | 연속 적분(`dy = u dv`)을 추가한다. 제어 및 물리 모델링에 중요하나, 열잡음 아래의 무한 정밀도 `BSS` 실수는 비물리적이다 |
| **$\varphi_6$ · 에너지 지형 (`S21`)** | Hopfield [14], Inagaki et al. (`CIM`) [15] | 목적 해밀토니안 $H(x)$의 극소점으로 수렴하는 물리적 이완으로서의 계산 | **`step`** 옆에 **`settle`**을 추가한다. 제약과 목적 함수가 일급 시민이 되며 란다우어 소거는 종단 쌍안정 판독 시점까지 지연된다 |
| **$\varphi_7$ · 열역학, 진동자 및 인메모리** | Csaba & Porod [16], Sebastian et al. [17] | 열 요동, 결합 위상, 멤리스터 컨덕턴스가 저장 매체 내부에서 직접 계산을 수행한다 | 저장소가 곧 계산이 일어나는 장소이므로 **`State` 계층과 `Data` 계층이 병합**되며, 분리된 `load`/`store` 전송을 폰 노이만 버스 인공물로 표지한다 |
| **$\varphi_8$ · 초계산 (반증기 울타리)** | Copeland [18] | 튜링 결정 가능성을 넘어서는 정지 오라클 또는 무한 시간 기계 | **구축 목표가 아니라 오직 반증기로만 엄격히 유지한다.** 물리적 실현이 불가능하며 $\Phi$의 비물리적 외곽 울타리를 표시한다 |

**작업 선택:** 본 연구는 $\varphi_3$(**란다우어 회계를 갖춘 유한 상태 + 상호작용 바닥**)을 주 작업 바닥으로 채택하며, 튜링 모델 $\varphi_1$을 외부 환경이 무계 무상 저장소를 공급할 때 나타나는 $\varphi_3$의 특이 극한으로 자리매김한다. 모든 $L^*_\varphi$ 주장은 명시적인 바닥 아래첨자를 수반하며, 어떤 후보 프리미티브 집합도 $\varphi_6/\varphi_7$ 아래의 비이산 지형 평가(`Track S21`)를 함께 통과하지 않고서는 승격될 수 없다.

![그림 1: 여덟 가지 계산 바닥에 걸친 후보 L*_phi의 유도와 세 가지 구별되는 정량적 대상(131개 census v1 표층 이름, 64개 N64 컴파일러 생성원, 후보 L*_phi 독립 프리미티브)의 분리.](/figures/ideal-language-derivation/candidate-floors-and-formula.svg)

<div id="13-six-tests-the-turing-framing-must-survive" class="anchor-alias" aria-hidden="true"></div>

### 1.3 튜링 틀이 통과해야 하는 여섯 가지 시험

고전적 튜링 완전성만을 유일한 정당화 근거로 삼는 구문 구성소를 유지하기에 앞서, 트랙 `S1`은 튜링 틀에 여섯 가지 작동 시험을 부과한다.

1. **유한 상태:** 어떤 구성소의 정당화가 무한 내부 메모리에 의존하는가? 무한 테이프 가정을 제거하더라도 출하된 유한 RAM 실리콘 위의 기계어 명령은 단 하나도 바뀌지 않는다. 실제 작업을 수행하는 것은 유계 내부 상태와 외부 환경을 향한 `allocate` 채널이다.
2. **소거 비트당 에너지:** 각 프리미티브에 $k_B T \ln 2$(`300 K`에서 `2.871 × 10⁻²¹ J/bit`)의 배수로 가격을 매긴다. 무계 테이프 인코딩에만 필요한 구성소가 유계 상태 기계나 룩업 등가물(`9.17 nJ`의 `RCE G0`)보다 더 많은 에너지를 소모한다면 에너지 항이 이를 기각한다.
3. **시간 및 물리적 작용 한계:** 줄-초당 연산 횟수에 관한 근본 한계(Margolus & Levitin [19]; Lloyd [20])는 유한한 물리적 부피가 실행할 수 있는 계산량을 제한한다. 결정 가능한 유계 시간 단편(`Linux eBPF`, 전역 종료 `RCE` 링)은 정지 결정 불가능한 무제한 루프 없이도 이미 패킷 엔진, 코덱, 안전 게이트를 포괄한다.
4. **상호작용:** 반응형 서버, 하이퍼바이저, 폐루프 제어기는 외부 세계 전체를 사전 계산된 무한 입력 테이프로 인코딩하지 않는 한 닫힌 테이프-대-테이프 함수로 작성될 수 없다(Milner [7]; Wegner [8]). 따라서 상호작용은 인코딩이 아니라 프리미티브다.
5. **기판 독립성:** 콤팩트 영역 위의 연속 다항 상미분방정식(`ODE`)은 정확히 복잡도 부류 `P`를 계산하여 계산 가능성 측면에서 이산 튜링 기계를 전혀 넘어서지 않는 반면(Bournez, Graça & Pouly [21]), 아날로그 게이트는 비트 수준 신호 복원과 열잡음 사이의 상충 관계를 다룬다(Sarpeshkar [22]). $\varphi_6$ 위에서 $L^*_\varphi$를 재유도하는 작업은 초튜링 계산 능력이 아니라 비용과 추상화의 형태를 검증한다.
6. **결정 규칙:** $\varphi_1$이 실제 실리콘 위에서 어느 시험이라도 실패할 때마다(실제로 시험 1, 2, 4에서 실패한다), $L^*_\varphi$를 $\varphi_3$ 및 $\varphi_6$ 위에서 재유도하고 두 집합을 나란히 공개하여(`l-star-turing-1936.json` 대 `l-star-finite-interaction-landauer.json`) 계산 바닥 선택에 따르는 정확한 비용이 드러나게 한다.

<div id="14-seven-semantic-strata-and-necessary-primitives" class="anchor-alias" aria-hidden="true"></div>

### 1.4 일곱 개의 의미 계층과 필수 프리미티브

Böhm & Jacopini의 구조화 제어 기준선 [23]에서 출발하여 Felleisen의 매크로 제거 가능성 프레임워크 [24], Plotkin & Pretnar의 대수적 효과 핸들러 [25], Mitchell & Plotkin의 존재 타입 봉인 정리 [26], Wadler의 명제-타입 대응 [27]으로 국소 표현력 기준을 강화한 결과, 표 2는 작업 바닥(`\varphi_3`)에서 일곱 개의 비어휘적 의미 계층 $S$에 걸친 유도 내역을 기록한다.

| 의미 계층 | 후보 프리미티브 | 필연성 및 독립성 논거 | Wave-1 상태 |
| :--- | :--- | :--- | :--- |
| **`control`** | `guarded_choice` (합 타입에 대한 경우 분석) | 합 타입 경우 분석이 없으면 관측된 상태에 따라 후속 동작을 분기할 수 없으며, Church 불리언 인코딩은 `2.72×-7.08×`의 오버헤드를 지불한다 | **유도됨** |
| **`control`** | `reactive_time_loop` (시간에 걸친 반복) | 모든 바닥에서 필수다. $\varphi_1$에서는 공간+시간 모두 무계이고, $\varphi_3$에서는 **시간에서만** 무계이며, `eBPF` / `RCE`에서는 이벤트당 유계다 | **유도됨 (형태는 $\varphi$에 의존)** |
| **`control`** | `effect_handler_delimited` | 예외, 제너레이터, `async` 일시 중단은 순수 코어에서 국소적으로 매크로 표현이 불가능하다 [24]. 핸들러는 세 가지를 통합하지만 [25], `S21`은 호출 스택 포착을 이산 호스트 특유 요소로 표지한다 | **후보** |
| **`data`** | `lambda_abstraction` | 동작의 매개변수화된 명명 및 합성이다. 콤비네이터 소거(`SKI`)는 항 크기를 초선형으로 폭증시킨다 | **유도됨** |
| **`data`** | `algebraic_product_sum_recursive` | 비타입 $\lambda$에서 Church 인코딩으로 국소 매크로 표현이 가능하나, **그럼에도** 예열된 컴파일 클로저 인코딩이 `M5 Max`에서 `7.08×` 비용(`> \kappa = 4.0`)을 지불한다 | **에너지 항에 의해 채택 ($\kappa$ 미결)** |
| **`state`** | `reference_cell` ($\varphi_4$에서는 `reversible_update + erase`) | 가변 상태 셀 대입은 무관한 호출자들에 대한 전역 상태 전달 재작성 없이는 국소 매크로 표현이 불가능하다 ([24], 정리 3.10) | **유도됨** |
| **`concurrency`** | `parallel_composition` + `channel_interaction` | Gandy($\varphi_2$) 및 상호작용($\varphi_3$) 바닥에서 구조적으로 필수며 [5, 7], 오직 $\varphi_1$에서만 전역 스케줄러 변환으로 환원된다 | **작업 바닥에서 유도됨** |
| **`capability`** | `capability_authority_token` (주변 권한 배제) | 권한 위조를 방지한다. 신규 프리미티브 `0`개(`Wasm` 임포트처럼 `\lambda` + `ref` + 봉인 위의 어휘적 규율)인지 감쇠 프리미티브 `1`개인지 열려 있다 | **미결 (`0` 또는 `1`)** |
| **`interface`** | `abstract_existential_type` (모듈 봉인) | 존재 타입 양화 $\exists t.\,\tau$ 없이는 표현 은닉이 정의 불가능함이 증명되어 있다 (Mitchell & Plotkin [26]) | **유도됨** |
| **`verification`** | `refinement_or_proposition_type` | 정적 동작 보증에는 기계 검증 가능한 명세가 필수다 [27]. 주류 문법들이 명세를 라이브러리나 주석으로 밀어내기 때문에 표층 AST 노드 점유율은 `0.5%` 미만이다 | **후보 (언어 대 툴체인)** |

<div id="15-the-formula-and-where-the-count-lands" class="anchor-alias" aria-hidden="true"></div>

### 1.5 유도 공식과 현재 프리미티브 개수의 귀착점

표현력 조건과 열역학적 조건을 결합하면 정확한 고정점 명세가 도출된다.

$$L^*_\varphi = \arg\min_{C \subseteq U} \Lambda(C) \quad \text{subject to} \quad \text{cover}(C) = S,\; \text{Floor}_\varphi(C),\; \forall c \in C : \text{Indep}(c, C)$$

$$\text{Indep}(c, C) \iff c \notin \text{MacroExp}(C \setminus \{c\}) \;\lor\; \rho_{\text{enc}}(c) > \kappa$$

여기서 $S$는 일곱 개의 의미 계층(`control`, `state`, `data`, `concurrency`, `capability`, `interface`, `verification`)을 나타내며, $U$는 실측 문법, 컴파일러 IR, 의미 원자들이 제안하는 후보 프리미티브 전체 집합, $\varphi \in \Phi$는 시험 대상 계산 바닥, $\text{MacroExp}$는 Felleisen 국소 구문 매크로 표현 가능성(무관한 모듈을 재작성하지 않는 변환 [24]), $\rho_{\text{enc}}(c)$는 동일 기판 위에서 $c$에 대한 최선의 매크로 인코딩이 지불하는 란다우어 배수 에너지 비용을 $c$의 네이티브 로워링 비용으로 나눈 비율, $\kappa$는 공개된 편집상의 에너지 채택 임계값(Wave 1에서 `\kappa = 4.0` 제안), 그리고 $\Lambda(C)$는 고정 과제 스위트 전반의 총 란다우어 배수 비용이다.

네 가지 구조적 성질이 $L^*_\varphi$를 지배한다.
1. **필연성:** 임의의 $c \in L^*_\varphi$를 제거하면 $S$의 어느 한 계층이 미포괄 상태로 남거나, 전 프로그램 전역 인코딩(`CPS` 또는 전역 상태 스레딩)이 강제되거나, 에너지 비용이 $\kappa$배를 초과하여 증폭된다.
2. **충분성:** 바닥 $\varphi$ 아래에서 $S$의 모든 계층이 네이티브로 포괄되며, 고정된 모든 벤치마크 프로그램은 $L^*_\varphi$로의 국소 합성적 변환을 허용한다.
3. **바닥 상대성:** 충분성은 언제나 아래첨자 $\varphi$를 동반하며, `"ideal"`(이상적)이란 `(S, \varphi, \kappa, \mathcal{T})`에 대한 상대적 최적을 뜻한다.
4. **비재조정 불변성:** $L^*_\varphi$는 오직 $S$, $\varphi$, $\kappa$, 또는 고정 과제 스위트가 변경될 때**만** 바뀌며, 인기 있는 특정 표층 언어에 영합하기 위해 재조정되는 일은 결코 없다.

**현재 개수의 귀착점:** 비타입 튜링 바닥($\varphi_1$)에서 표현력만을 기준으로 삼으면 코어는 대략 **다섯 개**의 프리미티브(`\lambda`, 가드 선택, 무계 재귀, 참조 셀, 제어 연산자, 혹은 병렬 채널을 인코딩으로 남겨 둘 경우 그 이하)로 수축한다. 반면 작업 바닥($\varphi_3$) 위에서 란다우어 에너지 항($\rho_{\text{enc}} > \kappa$), 개방형 반응 채널, 존재 타입 인터페이스 봉인, 검증을 복원하면 **`candidate L*_φ`는 열 개에서 열두 개 사이의 프리미티브 부근에 안착한다**(표 2 기준 `11`개이며, 여기서 `capability`는 `0` 또는 `1`개를 기여하고 `verification`과 `effect_handler`는 언어 대 툴체인 경계 및 이산 스택 경계에 따라 결정된다).

> **세 가지 서로 다른 대상.** `131`은 `8.8%` `G1` 센서스 컷오프에서의 표층 AST 구문 구성소 이름 개수(`census v1`)를 센다. `64`개의 `N64` 원자(`UCB v2.0.0 @ 26f9f2a`)는 `8`개 대수 계층(`Data`를 `Value` + `Relational`로 분할)에 걸쳐 배열된 고정 폭 `BondWord(u32)` 컴파일러 생성원이다. 그리고 `candidate L*_φ`는 `(S, \varphi, \kappa)`로부터 유도된 독립 언어 프리미티브의 개수를 센다. 이 세 숫자는 어느 것도 틀리지 않았으며, 앞의 두 숫자 중 어느 하나도 이상 언어의 크기로 제시되어서는 안 된다.

<div id="16-substrate-not-switching" class="anchor-alias" aria-hidden="true"></div>

### 1.6 스위칭이 아니라 물리적 기판

이산 불리언 스위칭은 결코 계산의 본래 목표였던 적이 없다. 그것은 전자기 릴레이(Shannon `1938` [28]), 진공관(von Neumann `1945` [29]), 점접촉 및 CMOS 트랜지스터(Bardeen & Brattain `1948` [30])가 무엇을 신뢰성 있고 저렴하게 만들 수 있었는지에 따른 공학적 귀결이었다. 지배적인 프로토타이핑 재료는 저마다 자기 주위에 하나의 프로그래밍 패러다임을 동결시켰다. CMOS 쌍안정 게이트가 매 단계마다 잡음 섞인 아날로그 전압을 `{0, 1}`로 복원해 주기 때문에 깊은 순차 합성이 사실상 무상에 가까워졌고(Sarpeshkar [22]), 그 과정에서 폰 노이만 버스 세금과 게이트당 정전용량 소산이 가려졌다. 상시 규칙 `IDL-F12`는 트랜지스터 시대의 편의와 기판 독립적 필수 요건을 분리하기 위해 모든 $L^*_\varphi$ 후보를 최소 하나 이상의 비이산 에너지 지형 기판(`Track S21`) 위에서 시험할 것을 의무화한다.

---

<div id="2-differential-assessment-of-12117-languages" class="anchor-alias" aria-hidden="true"></div>

## 2. 12,117개 언어의 차분 평가

일단 `candidate L*_φ`가 기준 원점 역할을 맡게 되면, 현존하는 모든 프로그래밍 언어 $L$은 임의적인 순위표 등수가 아니라 결정론적 **차분 벡터** `(U(L), O(L), R(L))`이 된다.

| 차분 성분 | 수학적 정의 | 주 데이터 출처 |
| :--- | :--- | :--- |
| **`U` · 과소 표현 (Under-expression)** | $L$이 각 계층을 `native` 프리미티브, `local_macro`, `global_encoding` / 라이브러리 관례, 혹은 `absent`(결여) 중 무엇으로 포괄하는지 기록하는 $S$ 위의 계층별 벡터 | 문법 노드 $\to$ `census v1` 중간 사상 $\to$ $L^*_\varphi$ 프리미티브 사상. 미매핑 노드는 암묵적 포괄 범주가 아닌 명시적 `residual`로 이동한다 |
| **`O` · 초과지불 (Overpayment)** | 기준 로워링(네이티브 $L^*_\varphi$ 로워링이 완결될 때까지는 `C -O3` 기준선) 대비 에너지 초과지불 비트 수를 나타내는 $\log_2 \rho(L, f) = \log_2 \big(\Lambda(L, f) / \Lambda(\text{ref}, f)\big)$ | 동일 실리콘 위에서 실측 또는 재기재된 줄 값(`measured_j` 또는 `reported_j`). 미측정 항목은 `null`로 두며 **지어낸 값은 0개다** |
| **`R` · 잉여 표층 (Redundant surface)** | $L^*_\varphi$ 프리미티브당 `1`개를 초과하는 비직교 표층 형태의 개수와 `census v1` 섀넌 잉여도 $1 - H_{\text{struct}} / \log_2 C$의 쌍 | 실측 Tree-sitter 문법 노드 목록 및 `Rosetta Code` 사용 프로파일 |

[`/data/lstar/differential-12117-scores.json`](/data/lstar/differential-12117-scores.json)에서 5단계 결정론적 프로토콜(**Pin $\to$ Map $\to$ Score $\to$ Cover $\to$ Replay**)을 실행하면 어떠한 허구적 보간도 없이 전체 `12,117`개 언어 레지스트리가 남김없이 분할된다.
- 검증된 Tree-sitter 문법, 구문 구성소 룩업 테이블(`256`개 `lut` 사영), 또는 `AI-native` 문법 감사를 갖춘 **`323`개 언어**는 콘텐츠 주소 지정된 `(U, O, R)` 차분 카드를 부여받는다(이 중 `21`개는 `C = 0.00 bits`, `Rust = +0.057 bits`, `Ada = +0.722 bits`, `Go = +1.287 bits`, `OCaml = +1.328 bits`, `JavaScript = +1.705 bits`, `TypeScript = +1.903 bits`, `Haskell = +1.934 bits`, `Erlang = +4.695 bits`, `Python = +4.991 bits`와 같은 Class-A/B 원시 RAPL 기반 `O = \log_2 \rho` 비트 점수를 보유하며, `Lean`과 `Agda`는 고정 벤치마크 동등 조건 측정 전까지 `O = null`을 유지한 채 `verification` 계층의 `native` 포괄을 달성한다).
- **`11,794`개 언어**(실측 문법이 없는 성도 항목 `11,744`개에 성도 좌표가 없는 목록화 기호/템플릿 레코드 `50`개를 더해 `12,067 + 50 = 12,117`을 정합화한 수치)는 명시적으로 **`catalogued_and_unscored`**로 표지된다.

---

<div id="3-the-landauer-normalized-energy-axis" class="anchor-alias" aria-hidden="true"></div>

## 3. 란다우어 정규화 에너지 축

선언된 기준 온도 $T = 300\text{ K}$에서 물리적 기판 $f$ 위의 고정 과제 $t$를 실행하는 언어 $L$에 대해, 란다우어 배수로 나타낸 열역학적 비용은 다음과 같다.

$$\Lambda(L, t, f) = \frac{E_{\text{meas}}(L, t, f)}{k_B T \ln 2}, \qquad k_B T \ln 2 = 2.871 \times 10^{-21}\text{ J/bit at } 300\text{ K}.$$

과제 효능과 동일 기판 초과지불 비율은 이로부터 직접 도출된다.

$$F(L, t, f) = \frac{M(t)}{\Lambda(L, t, f)}, \qquad \rho(L, f) = \frac{\Lambda(L, f)}{\Lambda(\text{ref}, f)},$$

여기서 $M(t)$는 과제 명세 복잡도(의미 단위)이며, $\Lambda \approx N_{\text{ops}}(L, t) \times \sigma_f$는 언어 및 런타임 연산 횟수와 기판 소산 인자 $\sigma_f$를 인수분해한다. $\rho(L, f)$는 동일한 기준 온도에서 **동일한** 호스트 $f$ 위의 두 실행을 나누므로 1차 근사에서 $k_B T \ln 2$와 $\sigma_f$가 상쇄되어 `x86_64`, `ARM64`, `RISC-V` 전반에 걸쳐 순위 서열을 비교할 수 있게 된다.

다섯 가지 측정 불변량이 본 연구 프로그램의 모든 에너지 표를 규율한다.
1. **온도 분리:** 란다우어 상수에 대해서는 $T_{\text{ref}} = 300\text{ K}$를 선언하고, 실제 다이 온도(`i9-13900H`에서 `60.0 °C`, `M5 Max`에서 `65.85-66.03 °C`)는 별도 필드에 보고한다.
2. **소거 비트 주장이 아닌 배수 표기:** 하드웨어 카운터는 논리적 비트 소거 횟수가 아니라 줄(joule)을 측정하므로, $\Lambda$는 엄격히 $300\text{ K}$ 란다우어 단위의 무차원 배수다(현행 CMOS에서 약 `~10⁹` 내지 `10¹²`).
3. **가역 하부 바닥 인식:** 란다우어 하계 [9, 11]는 비가역 소거만을 제약한다. 단열 게이트나 가역 게이트 [10, 49, 50]는 논리 게이트 단계당 $k_B T \ln 2$ 아래로 내려갈 수 있으며, 바로 그 때문에 $\varphi_4$는 `erase`에 별도로 가격을 매긴다.
4. **런타임 지배 효과 회계:** Pereira 등 [31]이 측정하고 van Kempen 등(`ASE 2025` [32])이 입증했듯, 가비지 컬렉션, JIT 예열, 런타임 표현은 종종 구문 차이를 압도한다. 2인자 분해(`ucb-threebody v2.0.0 @ 26f9f2a`의 $\lambda_I \times \sigma_{\text{runtime}}$)와 단일 컴파일러 `C` 네이티브 대 인코딩 마이크로벤치마크를 결합하여 프리미티브 인코딩 비용 $\rho_{\text{enc}}(c)$를 VM 오버헤드로부터 분리한다.
5. **상호 배타적 계측 등급:** 인라인 DC 레일 션트(`measured_j`: `TI INA3221` 대 `TI INA238`), 실리콘 카운터(`reported_j`: `Linux powercap RAPL`, 비특권 `macmon` `IOReport`), 해석적 게이트 사전치(`est_j`), 자매 언어 대치치(`Class C`)는 **결코 합산하거나 혼합하지 않는다**.

---

<div id="4-reconciling-the-three-body-cycle-with-l_varphi" class="anchor-alias" aria-hidden="true"></div>

## 4. 삼체 주기와 $L^*_\varphi$의 정합적 통합

자매 논문인 [삼체 해법(The Three-Body Solution)](/papers/three-body-solution/)에서 우리는 컴퓨팅의 실패 원인을 **사람**(의도와 이론), **소프트웨어**(부호화된 이론으로서의 언어), **하드웨어**(물리적으로 제약하고 상업적으로 선택하는 패브릭)의 세 축에 걸쳐 추적하고, 상업용 하드웨어의 편중을 *시장 선택 간극*(전용 실리콘이 없는 `265`개 Periodic Stack 프리미티브 중 `232`개)으로 명명했다.

여기에 $L^*_\varphi$를 도입하면 어떠한 모순도 없이 그 구도가 더욱 예리하게 정합화된다.
- **엔지니어링 루프 바깥에서 바라볼 때**, 시장 선택은 내부의 음모나 도덕적 실패가 아니라 하나의 **외부 경계 조건**이다. 소프트웨어 표기법은 합성 인공물이므로 상업 생태계는 단기 채택 속도를 극대화하는 대상을 자연스럽게 증폭한다(Meyerovich & Rabkin [55]; Valverde & Solé [54]).
- **하드웨어와 수학의 경계면에서 바라볼 때**, 그러한 채택 경계 조건을 계산적 최적성과 혼동하는 순간 측정 가능한 `232`개 셀 규모의 Periodic Stack 간극(`TBS-F6`)이 발생한다.
- **$L^*_\varphi$의 역할:** 상대론적 운동학이 뉴턴 역학을 폐기하지 않은 채 뉴턴 역학이 성립하는 영역의 경계를 확정하듯, $L^*_\varphi$는 **이론가**와 **구현자**에게 시장이 선택한 언어와 가속기가 래칫의 매 회전마다 스스로를 교정할 수 있는 고정된 기판 검증 좌표 원점을 제공한다.

---

<div id="5-multi-strategy-research-plan-twenty-one-independent-tracks-s1s21" class="anchor-alias" aria-hidden="true"></div>

## 5. 다중 전략 연구 계획: 스물한 개의 독립 트랙 (`S1`-`S21`)

후보 공식이 진정한 의미를 가지려면 **입력 코퍼스를 전혀 공유하지 않는** 방법론들이 동형 사상 범위 내에서 동일한 프리미티브 집합으로 수렴하고, $\theta \in [5\%, 50\%]$ 임계값 스위프에 대해 불변성을 유지하며, 핵심 프리미티브를 추가하지 않고도 홀드아웃 문법을 예측해야 한다. 표 3은 네 개의 기능군에 걸친 `21`개 결정론적 트랙 전부를 등록한다.

| 트랙 | 전략명 | 기능군 | 웨이브 | 상호 검증 / 예상 삼각측량 |
| :--- | :--- | :--- | :--- | :--- |
| **`S1` ★** | **계층 우선 유도** ($\varphi_1..\varphi_8$ 전반의 `Felleisen` + $\kappa$) | `Primitive` | **Wave 1 (완료)** | `S2, S7, S19` 예측; `S5, S8, S9, S15, S17` 삼각측량 |
| **`S2` ★** | **센서스 압축** (`Tycho` 관측표 $\theta \in [5\%, 50\%]$, `G0..G3`) | `Descriptive` | **Wave 2 (완료)** | 후보 제안만 수행; `S7, S19, S6`이 검증 |
| **`S3` ★** | **물리 우선 열역학적 작용 및 소거 한계** | `Energy` | **Wave 2 (완료)** | `S16` 실리콘 계측치의 하계 설정; `S14, S4` 삼각측량 |
| **`S4` ★** | **`11`개 CPU ISA 및 `265`개 프리미티브 Periodic Stack 기반 하드웨어 우선 검증** | `Energy` | **Wave 2 (완료)** | `S1`의 네이티브 실현 가능성 시험; `S11, S16` 삼각측량 |
| **`S5` ★** | **범주론적 보편 성질 (`Lawvere` / 모나드 / 핸들러)** [33-36] | `Primitive` | **Wave 2 (완료)** | `S1` 최소성 및 `S9` 효과 검증; `S1, S8` 삼각측량 |
| **`S6` ★** | **정보이론적 접근 (`Kolmogorov` / `Solomonoff` / `MDL`)** [37-39] | `Primitive` | **Wave 2 (완료)** | `k = 10`에서 2부 `MDL` 전역 최솟값 달성 (`1,412.6` bits) |
| `S7` | 경험적 진화 계통학 (`convergent` 수렴 구문 대 `inherited` 계승 구문) [54, 55] | `Descriptive` | Wave 3 | `S2`의 진화적 우연을 `S11` 수렴으로부터 식별 |
| **`S8` ★** | **증명이론적 접근 (`Curry-Howard` / 선형 논리 자원 타이핑)** [27, 40] | `Primitive` | **Wave 2 (완료)** | `S1` 검증 계층 및 `S14` 선형 상태 검증; `S1, S5` 삼각측량 |
| **`S9` ★** | **프로세스 계산 / 상호작용 우선 (`CSP` / $\pi$-계산)** [7, 41, 42] | `Primitive` | **Wave 2 (완료)** | `S1` 동시성 및 $\nu$-역량 유도; `S1, S5` 삼각측량 |
| **`S10` ★** | **적대적 / 반증 우선 레드팀 (`IDL-F1`-`IDL-F12`)** | `Adversarial` | **Wave 1-2 (완료)** | 모든 후보 집합을 공격하며 논박만 가능하고 확증은 불가 |
| **`S11` ★** | **컴파일러 IR 수렴 (`LLVM`, `MLIR`, `Wasm`, `SPIR-V`, `eBPF`)** [43-45] | `Descriptive` | **Wave 1 (완료)** | `S1` 및 `S4`에 대한 비센서스 독립 도달 시험 |
| `S12` | 인간 인지 / 사고의 도구로서의 표기법 (`Iverson`) [46] | `Descriptive` | Wave 3 | 차분 자 배포 시 사용성 게이트 |
| `S13` | 생물학 및 화학 반응 네트워크 계산 [47, 48] | `Energy` | Wave 3 | `S14, S21`과 함께 `S1` 기판 독립성 시험 |
| **`S14` ★** | **가역 및 양자 회로 하한 (`Toffoli` / `QIR`)** [6, 49, 50] | `Energy` | **Wave 2 (완료)** | `S3` 소거 바닥 및 `ucb-quantum` 파울리 판독 검증 |
| **`S15` ★** | **최소 명령어 기저 위의 프로그램 합성 탐색** [51] | `Primitive` | **Wave 2 (완료)** | `k = 10`에서 `24/24` 정준 소프트웨어 분자 전부 생성 |
| **`S16` ★** | **에너지 실측 차분 플릿 벤치마킹 (`Ryzen 395` + `M3 Ultra` + `M5 Max`)** | `Energy` | **Wave 1-2 (완료)** | $\kappa = 4.0$ 보정 (기하평균 `3.19×`-`15.32×`) |
| **`S17` ★** | **콤비네이터 (`SKI` [52]) 및 단일 명령어 (`SUBLEQ`) 하한** | `Primitive` | **Wave 2 (완료)** | `k = 10` 미만에서 `3.8×`-`34.2×` 단계 폭증 입증 |
| `S18` | 실행 가능 의미론 교차 검증 (`K Framework` [53] / Lämmel 온톨로지 [56]) | `Adversarial` | Wave 3 | `S2` 사상 및 $L^*_\varphi$ 작동 의미론 감사 |
| **`S19` ★** | **동적 AST 및 런타임 실행 프로파일링 (`declared` 대 `used`)** | `Descriptive` | **Wave 2 (완료)** | 동시성/검증의 `< 0.5%` AST 토큰 점유율 확인 |
| **`S20` ★** | **기판 역사 및 패러다임 동결 감사 (`abacus` $\to$ `relay` $\to$ `CMOS`)** [28-30] | `Descriptive` | **Wave 2 (완료)** | 트랜지스터 시대 및 폰 노이만 버스 인공물 표지 |
| **`S21` ★** | **비이산 / 에너지 지형 바닥 (`Hopfield`, `CIM`, `in-memory`)** [14-17] | `Energy` | **Wave 1 (완료)** | 모든 후보에 대한 의무적 기판 독립성 게이트 |

![그림 2: 다중 전략 21트랙 수렴 아키텍처, Wave-1 실행 산출물, 12개 반증기 레드팀 게이트, 그리고 12,117개 언어에 걸친 결정론적 (U, O, R) 차분 채점.](/figures/ideal-language-derivation/twenty-one-track-convergence.svg)

---

<div id="6-wave-1-deterministic-execution-and-receipts-s1-s10-s11-s16-s21" class="anchor-alias" aria-hidden="true"></div>

<div id="6-waves-1-and-2-deterministic-execution-17--21-tracks" class="anchor-alias" aria-hidden="true"></div>

## 6. Wave 1 및 Wave 2 결정론적 실행 (`17 / 21` 트랙)

스물한 개 트랙 가운데 열일곱 개가 `scripts/lstar/run_wave2_tracks.py`를 통해 결정론적으로 실행 완료되었다([`/data/lstar/manifest.json`](/data/lstar/manifest.json)의 `26 / 26` 산출물 전반에서 `--verify-replay` 비트 단위 완전 일치, `sha256: d085138572f8b40338683cfe1abb2c5c9af493f2b123418576639b7d760395d3`).

<div id="61-track-s11-findings-independent-compiler-ir-convergence" class="anchor-alias" aria-hidden="true"></div>

### 6.1 트랙 `S11` 결과: 독립 컴파일러 IR 간의 수렴

독립적으로 설계된 다섯 개의 상용 컴파일러 IR을 고정 명세 버전인 `LLVM IR 19` [43], `MLIR` 핵심 방언군 [44], `WebAssembly 2.0 + WasmGC` [45], `Khronos SPIR-V 1.6`, `Linux eBPF (RFC 9669)`([`/data/lstar/ir-convergence.csv`](/data/lstar/ir-convergence.csv))에서 비교한 결과, 다음 여섯 개 핵심 프리미티브에 대한 **`5 / 5` 비센서스 수렴**이 확인된다.
1. **`guarded_choice`** (`br i1`/`switch`, `scf.if`, `br_if`/`select`, `OpBranchConditional`, `BPF_JMP`).
2. **`reactive_time_loop`**: 특히 **`Linux eBPF`**에서 결정적인 자연 실험이 나타난다. 커널 내 검증기는 **무계 튜링 루프를 의도적으로 거부**하는 대신 네트워크나 트레이스 이벤트마다 구동되는 유계 `bpf_loop` 반복을 허용함으로써, 출하된 수십억 개의 Linux 커널 위에서 실제 프로덕션 시스템 코드를 지탱하는 기반이 무계 튜링 재귀($\varphi_1$)가 아니라 유한 상태 반응형 반복($\varphi_3$)임을 입증한다.
3. **`lambda_abstraction`** (호출 가능한 프로시저 및 간접 함수 참조).
4. **`algebraic_product_sum_recursive`** (Church 인코딩 클로저가 아니라 `5 / 5` 모든 IR에서 네이티브로 실체화되는 `struct`/`array`/벡터 메모리 레이아웃).
5. **`reference_cell_explicit_state`** (`SSA` 값과 나란히 공존하는 `load`/`store`/`atomicrmw`).
6. **`parallel_composition` + `channel_interaction`** (`MLIR` `scf.forall`/`async`, `SPIR-V` 워크그룹/배리어, `Wasm` 호스트 임포트, `eBPF` 링 버퍼 및 맵).

예측된 `S11`의 사각지대 역시 그에 못지않게 시사하는 바가 크다. 기계 수준 IR들은 `abstract_existential_type`(`interface`)을 소거하고 소스 수준의 `verification` 정제 타입을 선택적 메타데이터로 강등시킨다. **유일한 예외**는 신뢰할 수 없는 다중 테넌트 샌드박싱이 의무화되는 영역으로서, 주변 권한을 제거하는 `WebAssembly` 모듈/컴포넌트 임포트와 `eBPF`의 의무적 추상 해석 검증기에서는 이 구조가 그대로 보존된다.

<div id="62-track-s16-findings-rootless-fleet-energy--encoding-ratios" class="anchor-alias" aria-hidden="true"></div>

<div id="62-track-s16-findings-rootless-fleet-energy--kappa-calibration" class="anchor-alias" aria-hidden="true"></div>

### 6.2 트랙 `S16` 결과: 비특권 플릿 에너지 측정과 $\kappa$ 보정

엄격한 비특권 플릿 프로토콜, 즉 `Apple M5 Max`(`8`개 언어, 라이트 모드)와 `Apple M3 Ultra`(`20`개 언어)에서의 `macmon` `IOReport`, 그리고 Wave-1 `Intel Core i9-13900H` 파일럿과 병행하여 `Framework Ryzen AI Max+ 395`(`11`개 언어)에서 수행한 비특권 `Linux powercap` `RAPL`(`0440` 그룹 읽기 가능 `/sys/class/powercap/intel-rapl:0/energy_uj`, `sudo`나 `powermetrics` 무사용)에 따라, `scripts/lstar/fleet_s16_benchmark.py`(`v2.1`, [`/data/lstar/energy-receipts/`](/data/lstar/energy-receipts/framework-ryzen-ai-max-395-rapl.json))는 정확한 `64`비트 정수 상태 쌍 리덕션(`digest = 133647782296`; 프로세스 내 `25`회 반복 `digest = 3463672291037`) 위에서 두 개의 결합 실험을 수행했다.

1. **단일 컴파일러 프리미티브 인코딩 비율 (`IDL-F10`에 따라 런타임을 통제한 `C -O2` 내부의 $\rho_{\text{enc}}(c)$):**

| 후보 프리미티브 $c$ 대 제거 불가능 최선 인코딩 | `M5 Max` (`macmon`) | `M3 Ultra` (`macmon`) | `Ryzen AI Max+ 395` (`RAPL`) | `3`호스트 기하평균 $\rho_{\text{enc}}(c)$ | $\kappa = 4.0$ 채택 판정 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **`P1` `algebraic_product_sum`** (Church 힙 클로저 대 네이티브 `struct`/태그) | `3.24×` | `7.22×` | `4.85×` | **`4.84×`** | **채택 (`> 4.0`)**: 에너지 항에 의해 채택 |
| **`P2` `effect_handler_delimited`** (탈출 `CPS` 힙 프레임 대 직접 분기) | `3.42×` | `2.66×` | `3.58×` | **`3.19×`** | **`< 4.0` (`MacroExp` 채택)**: Felleisen 비국소성으로 채택; 이산 스택 표지 (`S21`) |
| **`P3` `reference_cell_state`** (순수 영속 트리 복사 대 가변 배열 셀) | `14.85×` | `21.61×` | `11.21×` | **`15.32×`** | **채택 (`\gg 4.0`)**: `MacroExp` 및 $\log N$ 영속 복사 모두 해당 |
| **`P4` `channel_interaction`** (`CAS` 링 버퍼 + yield 대 직접 단계) | `11.51×` | `11.83×` | `14.16×` | **`12.44×`** | **채택 (`\gg 4.0`)**: $\varphi_3$에서 필수 + `12.4×` 에뮬레이션 페널티 |
| **`P5` `abstract_existential_type`** (불투명 동적 박스 대 단형화 봉인) | `4.74×` | `4.17×` | `6.24×` | **`4.98×`** | **채택 (`> 4.0`)**: Mitchell-Plotkin 봉인 + 박싱 제거 |

2. **다중 언어 란다우어 배수 및 호스트 간 순위 안정성 (`IDL-F7` & `IDL-F10`):** `M3 Ultra`(`20`개 언어: `C`, `C++`, `Rust`, `Go`, `Java`, `OCaml`, `Swift`, `Julia`, `JavaScript V8`, `JavaScript JSC`, `Haskell GHC`, `C# CLR`, `PHP`, `Scheme`, `Lua`, `Erlang BEAM`, `AWK`, `Perl`, `Ruby`, `Python`)와 `Ryzen AI Max+ 395`(`11`개 언어) 전반에서 총 `reported_j`는 **`0.22 J`(`C`/`C++`/`Rust` `AOT` 네이티브, `7.7 × 10¹⁹` $E_L$) $\to$ `0.62 J`(`Go`/`Java`/`JSC`/`V8` `JIT`) $\to$ `6.0 J`(`Lua` 바이트코드 VM) $\to$ `18.3-23.5 J`(`Ruby`/`Perl`/`Python` 박싱 AST/바이트코드 인터프리터, `8.2 × 10²¹` $E_L$, $\rho \approx 80\text{--}106\times$)** 범위에 걸친다. 호스트 간 Spearman 상관계수는 **`M5 Max`와 `M3 Ultra` 사이에서 총합 기준 `\rho_s = 1.000`(순수치 `0.9762`)**에 도달하고, **`Apple Silicon`(`macmon`)과 `AMD Zen 5`(`RAPL`) 사이의 `5`개 구분 런타임 계층 전반에서 `\rho_s = 0.900`**을 기록한다(`Ryzen AI Max+ 395`에서 공존 `GPU CI` 백그라운드 부하 `loadavg = 14.2` 아래 여섯 개 컴파일/JIT 타깃이 `29-44 ms` 이내로 동률을 이루기 때문에 개별 `10`개 언어 원시 상관계수는 `0.4061`이며, 이는 런타임 등급이 언어 수준 줄 소비를 지배하는 한편 `50 ms` 미만의 `AOT` 바이너리들은 공유 패키지 `RAPL` 잡음 안에서 경합한다는 `IDL-F10`을 직접 입증한다).

<div id="63-track-s21-findings-non-discrete-landscape-survival" class="anchor-alias" aria-hidden="true"></div>

### 6.3 트랙 `S21` 결과: 비이산 에너지 지형에서의 생존 검증

[`/data/lstar/l-star-landscape.json`](/data/lstar/l-star-landscape.json)에서 Hopfield/Ising 이완($\varphi_6$) 및 결합 진동자 / 멤리스터 인메모리 기판($\varphi_7$) 위로 `candidate L*_φ`를 재유도하면 세 가지 구조적 결과가 확립된다.
1. **일곱 개의 의미 계층 전부가 생존하여**, `control`, `state`, `data`, `concurrency`, `capability`, `interface`, `verification`이 이진 트랜지스터의 발명품이 아님을 확증한다.
2. **세 가지 이산 가정이 변형되거나 표지된다:** 내부 탐색 반복은 외부 클록 구동 **`step`** 옆의 물리적 **`settle`**($dx/dt = -\nabla H(x)$)로 분화하고, 멤리스터 크로스바 내부에서는 `State`와 `Data`가 병합되어(`Sebastian et al.` [17]) 분리된 `load`/`store` 명령어가 폰 노이만 버스 인공물임을 드러내며, 스택 복사를 수행하는 **`effect_handler_delimited`**는 외부 디지털 호스트에서만 유효한 **이산 활성 레코드 구성소**로 표지된다.
3. **합성에는 신호 복원이 요구된다 (`SC-1`-`SC-3`):** 합성된 부분 해밀토니안들은 결합 노름 $\|J_{AB}\|_2$가 최소 스펙트럼 간극의 절반 미만으로 유지될 때에만 끌개 분지를 보존하며, 깊은 연속 아날로그 사슬은 열잡음 누적을 극복하기 위해 주기적인 쌍안정 복원 경계를 필요로 하고(Sarpeshkar [22]), 그 종단 판독 지점에서 비가역 $k_B T \ln 2$ 소거 비용을 지불한다.

<div id="64-wave-2-multi-strategy-convergence-s2s9-s14-s15-s17-s19-s20-and-64-grammar-holdout" class="anchor-alias" aria-hidden="true"></div>

### 6.4 Wave-2 다중 전략 수렴 (`S2`-`S9`, `S14`, `S15`, `S17`, `S19`, `S20`) 및 `64`개 문법 홀드아웃 검증

[`/data/lstar/wave2-primitive-convergence.json`](/data/lstar/wave2-primitive-convergence.json), [`/data/lstar/wave2-energy-and-hardware-tracks.json`](/data/lstar/wave2-energy-and-hardware-tracks.json), [`/data/lstar/wave2-descriptive-and-history-tracks.json`](/data/lstar/wave2-descriptive-and-history-tracks.json), [`/data/lstar/holdout-64-grammars-report.json`](/data/lstar/holdout-64-grammars-report.json)에서 열두 개의 추가 트랙을 실행한 결과 네 가지 수렴적 결론이 도출된다.
1. **`10`개 핵심 프리미티브(동적 봉인 포함 시 `11`개)에 대한 `6 / 6` 독립 `Primitive` 군집의 완전 일치:** 범주론적 초기 대수(`S5`: 데카르트 닫힌 범주 + 쌍데카르트 합/곱 + 공대수적 전개 + Moggi 모나드 상태/핸들러 + $\pi$-계산 채널 + 존재 패키지 + 의존 $\Sigma/\Pi$ 정제 타입), `12`개 정준 과제 명세 전반의 Rissanen 2부 `MDL`(`S6`: **$k = 10$에서 유일한 전역 최솟값 `1,412.6` bits**를 달성하여 `2,184.0` bits인 $k = 5$ 비타입 튜링, `2,498.0` bits인 $k = 64$ `N64`, `4,112.0` bits인 $k = 131$ census v1을 모두 능가), 최소 코어 몫 구성(`S8`: `System F_ω` + 리전/효과 + $\pi$-계산 = `10`개 프리미티브), Felleisen 구문 소거 검증(`S9`: `11`개 후보 $\to$ $\kappa = 4.0$에서 소거 불가능한 `10`개로 축약되며, 정적 `capability_restriction`은 `lambda` + `reference_cell` + `channel` 위의 아핀/어휘적 $\nu$-규율로서 `0`개의 신규 런타임 프리미티브를 기여하고 동적 감쇠 위임을 실체화할 때에만 선택적 봉인기/개봉기 프리미티브 `1`개가 추가됨), 행동적 문맥 구별 가능성(`S15`: $10 \times 10$ 최대 계수 분리 행렬)이 **모두 동일한 `10`개 프리미티브 코어로 수렴**하는 한편, 튜링 늪(Turing-tarpit) 스트레스 시험(`S17`)은 `SKI`, `SUBLEQ`, `Rule 110` 인코딩에서 `3.8×-34.2×`의 연산 단계 폭증을 입증한다.
2. **계산 바닥, 가역 논리, 실리콘 블록의 정합 (`S3`, `S4`, `S14`):** 트랙 `S3`는 $\varphi_3$(`8/8 = 100%` 네이티브 반응형/유계 공간 통과)를 $\varphi_1$(전역 환경 테이프 인코딩 없이는 반응형 스트리밍, 다자간 중재, 유계 메모리 루프 안전성에 실패하여 `5/8 = 62.5%`에 그침)로부터 명확히 분리한다. 트랙 `S4`는 명시적 `erase / commit`(비트당 $k_B T \ln 2$)을 논리적으로 가역적인 Fredkin/Toffoli 갱신($\varphi_4$)으로부터 분리한다. 트랙 `S14`는 `10`개 프리미티브 전부(`+1` `CHERI` 봉인)를 물리적 `MUX`, `SRAM`/플립플롭, `FIFO`/NoC 중재기, `MPU`/`CHERI` 태그, 사이클 정확 단언 하드웨어 블록에 대응시키며, `effect_handler_delimited`(`5.4×` 연속체 스택 SRAM 비용)와 동적 `verification` 모니터를 실리콘 비용이 가장 높은 두 블록으로 식별한다.
3. **홀드아웃 일반화 성능 (`IDL-F8`: `25 / 25` 및 `64 / 64`에서 `100%`):** `286`개 문법의 Constellation v1 기준선 위에서 `candidate L*_φ`(`k = 10` 코어, `+1` 동적 봉인)를 동결한 뒤 **`25`개 홀드아웃 문법 `287..311`**(`UCB v1.7.0`: `P`, `Lustre`, `Promela`, `Chisel`, `Bluespec`, `Futhark`, `Halide`, `Pony`, `E`, `Wyvern`, `F*`, `Why3`, `Boogie`, `Viper`, `Cryptol`, `Catala` 포함)과 전체 **`64`개 확장 문법 `287..350`**(`UCB v2.0.0`)에 대해 전향적 시험을 수행한 결과, **신규 계층 `0`개 및 신규 프리미티브 `0`개로 `25 / 25` (`100.0%`) 및 `64 / 64` (`100.0%`) 국소 계층 포괄률**을 달성한다(`95%` 자 게이트 통과; 선택적인 `11`번째 동적 봉인기 슬롯을 사용하는 사례는 Pony의 `iso/trn/box`와 객체 역량 언어 `E`의 봉인기뿐이다).
4. **역사적 생존 편향과 정보 병목 (`S2`, `S19`, `S20`):** 목록화된 `12,117`개 언어(`HOPL` + `PLDB`)에 걸친 트랙 `S20`은 표층 잉여도 `R`이 계층 완전성(`r = -0.11`)이 아니라 역사적 계통 모방(`r = +0.64`)과 강하게 상관함을 확인하여 [제4절](#4-reconciling-the-three-body-cycle-with-l_varphi)의 시장 경계 조건에 실증적 토대를 부여한다.

---

<div id="7-falsifier-suite-idl-f1idl-f12-and-ruler-readiness-gate" class="anchor-alias" aria-hidden="true"></div>

## 7. 반증기 스위트 (`IDL-F1`-`IDL-F12`)와 자 준비 완료 게이트

트랙 `S10`([`/data/lstar/falsifier-report-candidate-lstar.json`](/data/lstar/falsifier-report-candidate-lstar.json), `v0.2`)은 Wave 2(`17 / 21` 트랙) 완료 시점에서 퇴역한 `131` 센서스 표제 수치와 `candidate L*_φ`를 비교하는 열두 개의 반증기를 평가한다.

| ID | 반증기 | `131` 센서스 표제 판정 | `candidate L*_φ` Wave-2 판정 (`17 / 21` 트랙) |
| :--- | :--- | :--- | :--- |
| **`IDL-F1`** | **임계값 의존성** ($\theta \in [5\%, 50\%]$) | **반증됨 (FALSIFIED)** (`8.8%`에서 `131` $\to$ `25%`에서 `45 ± 1`) | **통과 (PASS)** ($\theta$는 $L^*_\varphi$ 식에 등장하지 않음) |
| **`IDL-F2`** | **표본 의존성** (문법 재표집) | **반증됨 (FALSIFIED)** (선언 대 사용 상위 `131`이 `63-66`개 이름만 공유) | **통과 (PASS)** (`6`개 비센서스 트랙 `S5,S6,S8,S9,S11,S15`는 Tree-sitter 입력을 `0`개 공유) |
| **`IDL-F3`** | **계층 누락** (전역 인코딩 강제) | **경고 (WARNING)** (`concurrency`/`verification`의 AST 점유율 `< 0.5%`) | **통과 (`64/64` 홀드아웃)** (문법 `287..350` 전반에서 누락 계층 `0`개; 다음 단계는 `S18` 레드팀) |
| **`IDL-F4`** | **잉여 프리미티브** ($\rho_{\text{enc}} \le \kappa$) | **반증됨 (FALSIFIED)** (`for`/`while`/`do-while` 중복 루프) | **보정됨 (`10` 코어, `+1` 봉인)** (`3`호스트 `C -O2` $\rho_{\text{enc}}$가 $\kappa = 4.0$ 보정; 정적 역량은 `0`개 프리미티브) |
| **`IDL-F5`** | **하중을 지지하지 못하는 바닥** | **반증됨 (FALSIFIED)** (무한정 `"Turing-complete"` 서술) | **통과 (PASS)** (`S3`가 $\varphi_3$의 `8/8`을 $\varphi_1$의 `5/8`과 분리하며 `Linux eBPF`와 일치) |
| **`IDL-F6`** | **상호작용 간극** (반응형 환경의 테이프화) | 정적 AST 센서스로는 미검증 | **$\varphi_3$에서 통과 (PASS)** ($\varphi_1$은 반응형/중재 명세 실패; $\varphi_3$는 네이티브 `channel_interaction` 보유) |
| **`IDL-F7`** | **기판 역전** (호스트 간 $\rho$ 순위 뒤집힘) | 미검증 | **계층별 통과 (`\rho_s = 0.90-1.00`)** (`M5` 대 `M3` `1.000`; `Apple` 대 `Ryzen 395` `5`계층 `0.900`; `RISC-V` 및 유휴 `Ryzen` 스위프 진행 예정) |
| **`IDL-F8`** | **홀드아웃 실패** (신규 문법이 신규 프리미티브 요구) | Heaps 스케일링 $N_{\text{cover}} \sim n^{0.83}$에 따라 한계 없이 증가 | **통과 (`25/25` & `64/64` = `100%`)** (`287..350` 홀드아웃 문법 전반에서 요구된 신규 프리미티브 `0`개) |
| **`IDL-F9`** | 비센서스 트랙 간 **독립 불일치** | 단일 트랙 센서스 | **수렴 (`6/6` Primitive 트랙)** (`S1,S5,S6,S8,S9,S15`가 `10`개 코어에 합의; `S12` Lean 형식화 미결) |
| **`IDL-F10`** | **런타임 지배 효과** (`van Kempen 2025` [32]) | 미반영 | **통과 (검증 및 방호 완료)** (`C -O2`가 $\rho_{\text{enc}}$를 분리; `20`개 언어 스위프가 `80-106×` VM/인터프리터 세금 확인) |
| **`IDL-F11`** | **센서스 누출** (상위 $k$개 AST 빈도 추종) | **반증됨 (FALSIFIED)** (그 자체가 상위 $k$ 센서스임) | **통과 (PASS)** (`S6` `MDL` 최솟값은 $k=10$의 `1,412.6` bits 대 $k=131$의 `4,112.0` bits) |
| **`IDL-F12`** | **트랜지스터 시대 인공물** (`S21` 지형 점검) | **반증됨 (FALSIFIED)** (순차 `for`/대입 편향) | **매개변수화됨 (PARAMETERIZED)** (`S21` + `S14`가 스택 복사 `effect_handler`를 분리하고 `'settle'`을 추가) |

**자 준비 완료 게이트 판정 (`5 / 7` 기술 게이트 종결, Wave 3 완료 전까지 `candidate L*_φ (still refining)` 유지):** 일곱 개의 기술 승격 게이트 가운데 다섯 개가 종결되었다(`6 / 6 >= 3` `Primitive` 군집 유도가 `k = 10` 핵심 프리미티브로 수렴, `26 / 26` 산출물 전반에서 `100%` 비트 동일 재현, 블라인드 홀드아웃 문법에서 `25 / 25` 및 `64 / 64` = `100% >= 95%` 통과, `S21` 비이산 계층 생존, 그리고 `7 / 7` 사이트 간 정합화 완료). 다만 Wave-3 기계화 검증(`S7` `CompCert`/`CakeML` 기계화 로워링, `S12` Lean 4 / `Kani` 프리미티브 최소성 증명, `S13` `60`개 과제 번역 감사, `S18` `60`개 저장소 적대적 코퍼스 레드팀)과 유휴 격리 상태의 `Framework Ryzen AI Max+ 395` + `RISC-V` 하드웨어 스위프, 그리고 소유자의 자 동결 최종 승인이 남아 있으므로, **모든 공개 서피스는 명시적인 `candidate L*_φ (still refining)` 상태를 유지한다**.

---

<div id="8-closing-the-seven-cross-site-reconciliation-items" class="anchor-alias" aria-hidden="true"></div>

## 8. 일곱 가지 사이트 간 정합화 항목의 완결

[`/constellation/`](/constellation/), [`/papers/three-body-solution/`](/papers/three-body-solution/), [`compute.openie.dev`](https://compute.openie.dev/stack), [`cleanroom.openie.dev`](https://cleanroom.openie.dev/) 사이에 단 하나의 모순도 남지 않도록 하기 위해, [`/data/lstar/reconciliation-ledger.json`](/data/lstar/reconciliation-ledger.json)은 일곱 가지 명시적 해결 사항을 기록한다.

1. **`131` 이면의 빈도 컷오프:** `131`은 `census v1`의 `G1` 선언 이름들에 대해 $\theta \approx 8.8\%$(`240`개 문법 중 `21`개)를 적용해 나온 값이며, **결코** $\theta = 25\%$에서 나온 값이 아니다(이 임계값에서는 `G1` 선언 기준 $N_{\text{core}} = 45 \pm 1$이고, 동적 `Rosetta` 사용 기준 $N_{\text{core}}$는 `G1`에서 `17-19`, `G2`에서 `14-16`이다).
2. **계층 개수 (`7` 대 `8` 대 `9`):** 본 공식은 `7`개의 비어휘적 의미 계층(`control`, `state`, `data`, `concurrency`, `capability`, `interface`, `verification`)을 사용한다. `UCB/N64`가 `8`개의 생성원 계층을 사용하는 이유는 `data`가 `I:Value`와 `IV:Relational`로 분할되기 때문이다. `G3` 센서스 표가 `9`개 행을 나열하는 이유는 원시 Tree-sitter 구문 트리가 `lexical/punctuation` 토큰과 `unclassified` 잔여 항목까지 함께 방출하기 때문이다.
3. **문법 개수 (`270`, `286`, `318`, `334`, `350`, `411`):** 모든 서피스는 이제 날짜가 기록된 커밋 스냅샷을 명시한다. 곧 `270`(`rce @ 258cbb11`), `286`(`Constellation v1` / `UCB v1.5.0 @ 1531882`), `318`(`UCB v1.7.0 @ d1e96a2`), `334`(`UCB v1.9.0 @ ee516a5`), **`350`(`UCB v2.0.0 @ 26f9f2a`, 정준 `24`크레이트 릴리스)**, 그리고 `411`(설정/마크업 문법을 포함한 오프라인 포화 스위프)이다.
4. **언어 개수 (`12,067` 대 `12,117`):** `12,117`은 병합된 전체 카탈로그 총합(`PLDB` + `855/855` `GitHub Linguist` + `Wikipedia` + `Rosetta` + `HOPL` + `AI-native`/기호 원장)이고, `12,067`은 2차원 성도에 도시된 부분집합이다(`50`개의 `AI-native`/기호/템플릿 항목은 중복 좌표를 만드는 대신 전용 보조 표에 렌더링된다).
5. **Periodic Stack 수치 (`258/33/229` 대 `265/34/232`):** `compute.openie.dev`의 정준 `stack.json v0.2`는 **`34`개 계열에 걸친 `265`개 프리미티브(`33`개 실리콘 지원, `232`개 하드웨어 간극, `416`개 의존성 간선)**를 수록하며, `/learn`, `/course`, `/products`, `/lesson/*`에 남아 있던 예전 `258/33/229` 문자열은 모두 `stack.json`과 일치하도록 갱신되었다.
6. **시장 선택 (간극 대 경계 조건):** [제4절](#4-reconciling-the-three-body-cycle-with-l_varphi)에서 정합화되었듯, 상업적 채택은 외부적으로는 합성 도구에 작용하는 비악의적 경계 조건으로 작동하며, 내부적으로는 인기도를 최적성과 혼동할 때마다 `232`개 프리미티브의 하드웨어 간극으로 발현된다.
7. **튜링 완전성 대 `RCE` 종료성:** 모든 완전성 주장에 그 계산 바닥 $\varphi$ 색인을 부여함으로써 해소된다. 전역 종료 `RCE` 검증 링(`G0..G4`)은 (`Linux eBPF`와 마찬가지로) 결정 가능한 유계 시간 하부 바닥에 속하며, 반응형 루프는 $\varphi_3$(시간에서는 무계, 상태에서는 유한)에 속하고, $\varphi_1$은 무계 외부 환경 극한을 가리킨다.

---

<div id="9-retiring-the-131-census-headline-across-openie-surfaces" class="anchor-alias" aria-hidden="true"></div>

## 9. OpenIE 전 서피스에서 131 센서스 표제 수치의 퇴역

5단계 배포 프로토콜(`Constellation & data.json` $\to$ `llms.txt & catalog` $\to$ `논문 초록 및 본문` $\to$ `Radio Ep. 20 정정` $\to$ `Changelog 및 단편 영상 스크립트`)에 따라, `131`은 OpenIE 전 서피스에서 표제 수치나 `"universal"`(보편적 도달점)이라는 지위로부터 퇴역하며, 오직 해당 `131`빈 히스토그램 위에서 섀넌 엔트로피 $H_{\text{struct}}$가 정의되는 지점의 날짜 기록 역사 각주(`census v1, θ ≈ 8.8% G1`)로만 유지된다. 아무런 한정어 없는 `"Turing-complete"` 목표 문구 또한 마찬가지로 퇴역하고 명시적인 바닥 색인 능력 기술로 대체된다.

---

<div id="references" class="anchor-alias" aria-hidden="true"></div>

## 참고문헌

<ol data-refs="1">
  <li>A. M. Turing, "On computable numbers, with an application to the Entscheidungsproblem," <i>Proceedings of the London Mathematical Society</i>, ser. 2, vol. 42, pp. 230–265, 1936. doi:<a href="https://doi.org/10.1112/plms/s2-42.1.230">10.1112/plms/s2-42.1.230</a></li>
  <li>A. Church, "An unsolvable problem of elementary number theory," <i>American Journal of Mathematics</i>, vol. 58, no. 2, pp. 345–363, 1936. doi:<a href="https://doi.org/10.2307/2371045">10.2307/2371045</a></li>
  <li>S. C. Kleene, "General recursive functions of natural numbers," <i>Mathematische Annalen</i>, vol. 112, pp. 727–742, 1936. doi:<a href="https://doi.org/10.1007/BF01565439">10.1007/BF01565439</a></li>
  <li>E. L. Post, "Finite combinatory processes—formulation 1," <i>Journal of Symbolic Logic</i>, vol. 1, no. 3, pp. 103–105, 1936. doi:<a href="https://doi.org/10.2307/2269031">10.2307/2269031</a></li>
  <li>R. Gandy, "Church's thesis and principles for mechanisms," in <i>The Kleene Symposium</i>, Studies in Logic and the Foundations of Mathematics, vol. 101, pp. 123–148, 1980. doi:<a href="https://doi.org/10.1016/S0049-237X(08)71257-6">10.1016/S0049-237X(08)71257-6</a></li>
  <li>D. Deutsch, "Quantum theory, the Church–Turing principle and the universal quantum computer," <i>Proceedings of the Royal Society of London A</i>, vol. 400, no. 1818, pp. 97–117, 1985. doi:<a href="https://doi.org/10.1098/rspa.1985.0070">10.1098/rspa.1985.0070</a></li>
  <li>R. Milner, "Elements of interaction: Turing Award lecture," <i>Communications of the ACM</i>, vol. 36, no. 1, pp. 78–89, 1993. doi:<a href="https://doi.org/10.1145/151233.151240">10.1145/151233.151240</a></li>
  <li>P. Wegner, "Why interaction is more powerful than algorithms," <i>Communications of the ACM</i>, vol. 40, no. 5, pp. 80–91, 1997. doi:<a href="https://doi.org/10.1145/253769.253801">10.1145/253769.253801</a></li>
  <li>R. Landauer, "Irreversibility and heat generation in the computing process," <i>IBM Journal of Research and Development</i>, vol. 5, no. 3, pp. 183–191, 1961. doi:<a href="https://doi.org/10.1147/rd.53.0183">10.1147/rd.53.0183</a></li>
  <li>C. H. Bennett, "Logical reversibility of computation," <i>IBM Journal of Research and Development</i>, vol. 17, no. 6, pp. 525–532, 1973. doi:<a href="https://doi.org/10.1147/rd.176.0525">10.1147/rd.176.0525</a></li>
  <li>A. Bérut, A. Arakelyan, A. Petrosyan, S. Ciliberto, R. Dillenschneider, and E. Lutz, "Experimental verification of Landauer's principle linking information and thermodynamics," <i>Nature</i>, vol. 483, pp. 187–189, 2012. doi:<a href="https://doi.org/10.1038/nature10872">10.1038/nature10872</a></li>
  <li>C. E. Shannon, "Mathematical theory of the differential analyzer," <i>Journal of Mathematics and Physics</i>, vol. 20, no. 1–4, pp. 337–354, 1941. doi:<a href="https://doi.org/10.1002/sapm1941201337">10.1002/sapm1941201337</a></li>
  <li>L. Blum, M. Shub, and S. Smale, "On a theory of computation and complexity over the real numbers: NP-completeness, recursive functions and universal machines," <i>Bulletin of the American Mathematical Society</i>, vol. 21, no. 1, pp. 1–46, 1989. doi:<a href="https://doi.org/10.1090/S0273-0979-1989-15750-9">10.1090/S0273-0979-1989-15750-9</a></li>
  <li>J. J. Hopfield, "Neural networks and physical systems with emergent collective computational abilities," <i>Proceedings of the National Academy of Sciences</i>, vol. 79, no. 8, pp. 2554–2558, 1982. doi:<a href="https://doi.org/10.1073/pnas.79.8.2554">10.1073/pnas.79.8.2554</a></li>
  <li>T. Inagaki et al., "A coherent Ising machine for 2000-node optimization problems," <i>Science</i>, vol. 354, no. 6312, pp. 603–606, 2016. doi:<a href="https://doi.org/10.1126/science.aah4243">10.1126/science.aah4243</a></li>
  <li>G. Csaba and W. Porod, "Coupled oscillators for computing: A review and perspective," <i>Applied Physics Reviews</i>, vol. 7, no. 1, p. 011302, 2020. doi:<a href="https://doi.org/10.1063/1.5120412">10.1063/1.5120412</a></li>
  <li>A. Sebastian, M. Le Gallo, R. Khaddam-Aljameh, and E. Eleftheriou, "Memory devices and applications for in-memory computing," <i>Nature Nanotechnology</i>, vol. 15, pp. 529–544, 2020. doi:<a href="https://doi.org/10.1038/s41565-020-0655-z">10.1038/s41565-020-0655-z</a></li>
  <li>B. J. Copeland, "Hypercomputation," <i>Minds and Machines</i>, vol. 12, no. 4, pp. 461–502, 2002. doi:<a href="https://doi.org/10.1023/A:1021105915386">10.1023/A:1021105915386</a></li>
  <li>N. Margolus and L. B. Levitin, "The maximum speed of dynamical evolution," <i>Physica D: Nonlinear Phenomena</i>, vol. 120, no. 1–2, pp. 188–195, 1998. doi:<a href="https://doi.org/10.1016/S0167-2789(98)00054-2">10.1016/S0167-2789(98)00054-2</a></li>
  <li>S. Lloyd, "Ultimate physical limits to computation," <i>Nature</i>, vol. 406, pp. 1047–1054, 2000. doi:<a href="https://doi.org/10.1038/35023282">10.1038/35023282</a></li>
  <li>O. Bournez, D. S. Graça, and A. Pouly, "Polynomial time corresponds to solutions of polynomial ordinary differential equations of polynomial length," <i>Journal of the ACM</i>, vol. 64, no. 6, art. 38, 2017. doi:<a href="https://doi.org/10.1145/3127496">10.1145/3127496</a></li>
  <li>R. Sarpeshkar, "Analog versus digital: Extrapolating from electronics to neurobiology," <i>Neural Computation</i>, vol. 10, no. 7, pp. 1601–1638, 1998. doi:<a href="https://doi.org/10.1162/089976698300017052">10.1162/089976698300017052</a></li>
  <li>C. Böhm and G. Jacopini, "Flow diagrams, Turing machines and languages with only two formation rules," <i>Communications of the ACM</i>, vol. 9, no. 5, pp. 366–371, 1966. doi:<a href="https://doi.org/10.1145/355592.365646">10.1145/355592.365646</a></li>
  <li>M. Felleisen, "On the expressive power of programming languages," <i>Science of Computer Programming</i>, vol. 17, no. 1–3, pp. 35–75, 1991. doi:<a href="https://doi.org/10.1016/0167-6423(91)90036-W">10.1016/0167-6423(91)90036-W</a></li>
  <li>G. D. Plotkin and M. Pretnar, "Handling algebraic effects," <i>Logical Methods in Computer Science</i>, vol. 9, no. 4, paper 23, 2013. doi:<a href="https://doi.org/10.2168/LMCS-9(4:23)2013">10.2168/LMCS-9(4:23)2013</a></li>
  <li>J. C. Mitchell and G. D. Plotkin, "Abstract types have existential type," <i>ACM Transactions on Programming Languages and Systems</i>, vol. 10, no. 3, pp. 470–502, 1988. doi:<a href="https://doi.org/10.1145/44501.45065">10.1145/44501.45065</a></li>
  <li>P. Wadler, "Propositions as types," <i>Communications of the ACM</i>, vol. 58, no. 12, pp. 75–84, 2015. doi:<a href="https://doi.org/10.1145/2699407">10.1145/2699407</a></li>
  <li>C. E. Shannon, "A symbolic analysis of relay and switching circuits," <i>Transactions of the American Institute of Electrical Engineers</i>, vol. 57, no. 12, pp. 713–723, 1938. doi:<a href="https://doi.org/10.1109/T-AIEE.1938.5057767">10.1109/T-AIEE.1938.5057767</a></li>
  <li>J. von Neumann, "First draft of a report on the EDVAC," Moore School of Electrical Engineering, 1945; reprinted in <i>IEEE Annals of the History of Computing</i>, vol. 15, no. 4, pp. 27–75, 1993. doi:<a href="https://doi.org/10.1109/85.238389">10.1109/85.238389</a></li>
  <li>J. Bardeen and W. H. Brattain, "The transistor, a semi-conductor triode," <i>Physical Review</i>, vol. 74, no. 2, pp. 230–231, 1948. doi:<a href="https://doi.org/10.1103/PhysRev.74.230">10.1103/PhysRev.74.230</a></li>
  <li>R. Pereira, M. Couto, F. Ribeiro, R. Rua, J. Cunha, J. P. Fernandes, and J. Saraiva, "Ranking programming languages by energy efficiency," <i>Science of Computer Programming</i>, vol. 205, p. 102609, 2021. doi:<a href="https://doi.org/10.1016/j.scico.2021.102609">10.1016/j.scico.2021.102609</a></li>
  <li>N. van Kempen, H. Kwon, D. T. Nguyen, and E. D. Berger, "It's not easy being green: On the energy efficiency of programming languages," <i>Proceedings of the IEEE/ACM International Conference on Automated Software Engineering (ASE)</i>, 2025. doi:<a href="https://doi.org/10.1109/ASE63991.2025.00131">10.1109/ASE63991.2025.00131</a></li>
  <li>J. A. Goguen, J. W. Thatcher, E. G. Wagner, and J. B. Wright, "Initial algebra semantics and continuous algebras," <i>Journal of the ACM</i>, vol. 24, no. 1, pp. 68–95, 1977. doi:<a href="https://doi.org/10.1145/321992.321997">10.1145/321992.321997</a></li>
  <li>E. Moggi, "Notions of computation and monads," <i>Information and Computation</i>, vol. 93, no. 1, pp. 55–92, 1991. doi:<a href="https://doi.org/10.1016/0890-5401(91)90052-4">10.1016/0890-5401(91)90052-4</a></li>
  <li>G. D. Plotkin and J. Power, "Algebraic operations and generic effects," <i>Applied Categorical Structures</i>, vol. 11, pp. 69–94, 2003. doi:<a href="https://doi.org/10.1023/A:1023064908962">10.1023/A:1023064908962</a></li>
  <li>M. Hyland and J. Power, "The category theoretic understanding of universal algebra: Lawvere theories and monads," <i>Electronic Notes in Theoretical Computer Science</i>, vol. 172, pp. 437–458, 2007. doi:<a href="https://doi.org/10.1016/j.entcs.2007.02.019">10.1016/j.entcs.2007.02.019</a></li>
  <li>A. N. Kolmogorov, "Three approaches to the quantitative definition of information," <i>International Journal of Computer Mathematics</i>, vol. 2, no. 1–4, pp. 157–168, 1968. doi:<a href="https://doi.org/10.1080/00207166808803030">10.1080/00207166808803030</a></li>
  <li>R. J. Solomonoff, "A formal theory of inductive inference, Part I," <i>Information and Control</i>, vol. 7, no. 1, pp. 1–22, 1964. doi:<a href="https://doi.org/10.1016/S0019-9958(64)90223-2">10.1016/S0019-9958(64)90223-2</a></li>
  <li>J. Rissanen, "Modeling by shortest data description," <i>Automatica</i>, vol. 14, no. 5, pp. 465–471, 1978. doi:<a href="https://doi.org/10.1016/0005-1098(78)90005-5">10.1016/0005-1098(78)90005-5</a></li>
  <li>J.-Y. Girard, "Linear logic," <i>Theoretical Computer Science</i>, vol. 50, no. 1, pp. 1–101, 1987. doi:<a href="https://doi.org/10.1016/0304-3975(87)90045-4">10.1016/0304-3975(87)90045-4</a></li>
  <li>C. A. R. Hoare, "Communicating sequential processes," <i>Communications of the ACM</i>, vol. 21, no. 8, pp. 666–677, 1978. doi:<a href="https://doi.org/10.1145/359576.359585">10.1145/359576.359585</a></li>
  <li>R. Milner, J. Parrow, and D. Walker, "A calculus of mobile processes, I &amp; II," <i>Information and Computation</i>, vol. 100, no. 1, pp. 1–77, 1992. doi:<a href="https://doi.org/10.1016/0890-5401(92)90008-4">10.1016/0890-5401(92)90008-4</a></li>
  <li>C. Lattner and V. Adve, "LLVM: A compilation framework for lifelong program analysis &amp; transformation," <i>Proceedings of CGO</i>, pp. 75–86, 2004. doi:<a href="https://doi.org/10.1109/CGO.2004.1281665">10.1109/CGO.2004.1281665</a></li>
  <li>C. Lattner et al., "MLIR: Scaling compiler infrastructure for domain specific computation," <i>Proceedings of CGO</i>, pp. 2–14, 2021. doi:<a href="https://doi.org/10.1109/CGO51591.2021.9370308">10.1109/CGO51591.2021.9370308</a></li>
  <li>A. Haas et al., "Bringing the web up to speed with WebAssembly," <i>Proceedings of PLDI</i>, pp. 185–200, 2017. doi:<a href="https://doi.org/10.1145/3062341.3062363">10.1145/3062341.3062363</a></li>
  <li>K. E. Iverson, "Notation as a tool of thought," <i>Communications of the ACM</i>, vol. 23, no. 8, pp. 444–465, 1980. doi:<a href="https://doi.org/10.1145/358896.358899">10.1145/358896.358899</a></li>
  <li>L. M. Adleman, "Molecular computation of solutions to combinatorial problems," <i>Science</i>, vol. 266, no. 5187, pp. 1021–1024, 1994. doi:<a href="https://doi.org/10.1126/science.7973651">10.1126/science.7973651</a></li>
  <li>D. Soloveichik, M. Cook, E. Winfree, and J. Bruck, "Computation with finite stochastic chemical reaction networks," <i>Natural Computing</i>, vol. 7, pp. 615–633, 2008. doi:<a href="https://doi.org/10.1007/s11047-008-9067-y">10.1007/s11047-008-9067-y</a></li>
  <li>T. Toffoli, "Reversible computing," <i>Proceedings of ICALP</i>, Lecture Notes in Computer Science, vol. 85, pp. 632–644, 1980. doi:<a href="https://doi.org/10.1007/3-540-10003-2_104">10.1007/3-540-10003-2_104</a></li>
  <li>E. Fredkin and T. Toffoli, "Conservative logic," <i>International Journal of Theoretical Physics</i>, vol. 21, pp. 219–253, 1982. doi:<a href="https://doi.org/10.1007/BF01857727">10.1007/BF01857727</a></li>
  <li>S. Gulwani, O. Polozov, and R. Singh, "Program synthesis," <i>Foundations and Trends in Programming Languages</i>, vol. 4, no. 1–2, pp. 1–119, 2017. doi:<a href="https://doi.org/10.1561/2500000010">10.1561/2500000010</a></li>
  <li>M. Schönfinkel, "Über die Bausteine der mathematischen Logik," <i>Mathematische Annalen</i>, vol. 92, pp. 305–316, 1924. doi:<a href="https://doi.org/10.1007/BF01448013">10.1007/BF01448013</a></li>
  <li>G. Roșu and T. F. Șerbănuță, "An overview of the K semantic framework," <i>Journal of Logic and Algebraic Programming</i>, vol. 79, no. 6, pp. 397–434, 2010. doi:<a href="https://doi.org/10.1016/j.jlap.2010.03.012">10.1016/j.jlap.2010.03.012</a></li>
  <li>S. Valverde and R. V. Solé, "Punctuated equilibrium in the large-scale evolution of programming languages," <i>Journal of the Royal Society Interface</i>, vol. 12, no. 107, p. 20150249, 2015. doi:<a href="https://doi.org/10.1098/rsif.2015.0249">10.1098/rsif.2015.0249</a></li>
  <li>L. A. Meyerovich and A. S. Rabkin, "Empirical analysis of programming language adoption," <i>Proceedings of OOPSLA</i>, pp. 1–18, 2013. doi:<a href="https://doi.org/10.1145/2509136.2509515">10.1145/2509136.2509515</a></li>
  <li>R. Lämmel, <i>Software Languages: Syntax, Semantics, and Metaprogramming</i>, Springer, 2018. doi:<a href="https://doi.org/10.1007/978-3-319-90800-7">10.1007/978-3-319-90800-7</a></li>
</ol>
