---
title: "삼체 해법"
deck: "컴퓨팅 장애에 대한 인터페이스 진단을 공학적 처방으로 전환한다: 사람, 소프트웨어(부호화된 이론으로서의 언어), 그리고 제약하고 선택하는 주체로서의 하드웨어를 가로지르는 유향 순환을 언어 성좌(Language Constellation)와 주기적 스택(Periodic Stack)으로 측정하고, 줄(joule)과 란다우어 배수로 가격을 책정하며, 의도-언어 간극, 언어-패브릭 간극, 시장 선택 간극 전반에 걸쳐 닫는다."
lang: "ko"
source: "three-body-solution"
complete: true
---

<div id="the-three-body-solution" class="anchor-alias" aria-hidden="true"></div>

<ul id="terms" class="sr-only" aria-label="정의된 두문자어 및 약어">
  <li>AGI: 범용 인공지능 (Artificial General Intelligence)</li>
  <li>AGX: 자율 머신용 그래픽스 및 연산 모듈 (Autonomous Machines Graphics and Compute Module)</li>
  <li>AMI: American Microsystems, Inc.</li>
  <li>FORM: 기호 수식 처리 시스템 FORM (Symbolic Manipulation System FORM)</li>
  <li>GF180: GlobalFoundries 180나노미터 오픈 공정 노드</li>
  <li>GP: 정수론 계산기 GP (Gallery of Number Theory Calculator GP)</li>
  <li>IEEE: 국제전기전자공학회 (Institute of Electrical and Electronics Engineers)</li>
  <li>KB: 킬로바이트 (Kilobyte)</li>
  <li>NVIDIA: NVIDIA 가속 컴퓨팅 하드웨어</li>
  <li>PARI: PARI 정수론 컴퓨터 대수 시스템</li>
  <li>SG13G2: IHP 130나노미터 SiGe BiCMOS 오픈 공정 노드</li>
  <li>SKY130: SkyWater 130나노미터 오픈 CMOS 공정 노드</li>
  <li>API: 응용 프로그래밍 인터페이스 (Application Programming Interface)</li>
  <li>ASIC: 주문형 반도체 (Application-Specific Integrated Circuit)</li>
  <li>AST: 추상 구문 트리 (Abstract Syntax Tree)</li>
  <li>BLAKE3: BLAKE3 암호학적 해시 함수</li>
  <li>BLC: 이진 람다 대수 (Binary Lambda Calculus)</li>
  <li>BOND: BondWord 합성적 인터페이스 반증기 패밀리 (BondWord compositional interface falsifier family)</li>
  <li>C2: 정렬 기초 루프 변량 및 클록 아톰</li>
  <li>C4: 명시적 조기 실패(fast-fail) 가드 아톰</li>
  <li>C25: Texas Instruments TMS320C25 디지털 신호 처리기</li>
  <li>CAS: 비교-교환(Compare-And-Swap) 조율 및 콘텐츠 주소 지정 저장소(Content-Addressed Storage)</li>
  <li>CDC: 변경 데이터 캡처(Change-Data-Capture) 및 클록 도메인 교차(Clock-Domain Crossing)</li>
  <li>CI: 신뢰 구간 (Confidence Interval)</li>
  <li>CID: 콘텐츠 식별자 (Content Identifier)</li>
  <li>CLBG: Computer Language Benchmarks Game</li>
  <li>CMOS: 상보성 금속 산화막 반도체 (Complementary Metal-Oxide-Semiconductor)</li>
  <li>CPU: 중앙 처리 장치 (Central Processing Unit)</li>
  <li>DAG: 유향 비순환 그래프 (Directed Acyclic Graph)</li>
  <li>DBSP: 데이터베이스 스트림 프로세서 증분 뷰 유지보수 (Database Stream Processor incremental view maintenance)</li>
  <li>DC: 직류 (Direct Current)</li>
  <li>DFS: 깊이 우선 탐색 (Depth-First Search)</li>
  <li>DOI: 디지털 객체 식별자 (Digital Object Identifier)</li>
  <li>DRAM: 동적 랜덤 액세스 메모리 (Dynamic Random-Access Memory)</li>
  <li>DSP: 디지털 신호 처리 (Digital Signal Processing)</li>
  <li>E0: 권한(capability) 및 경계 가드 아톰</li>
  <li>E1: 입력 도메인 가드 아톰</li>
  <li>E2: 효과 포락선(effect envelope) 가드 아톰</li>
  <li>E3: 자원 할당량 가드 아톰</li>
  <li>E4: 격리 경계 가드 아톰</li>
  <li>E5: 비밀 정보 영점화(zeroization) 아톰</li>
  <li>E7: 증명(attestation) 가드 아톰</li>
  <li>EARS: Easy Approach to Requirements Syntax</li>
  <li>ECST: 유럽 음성 기술 학술대회 (European Conference on Speech Technology)</li>
  <li>EDN: Electrical Design News</li>
  <li>FFT: 고속 푸리에 변환 (Fast Fourier Transform)</li>
  <li>FNV: Fowler-Noll-Vo 해시</li>
  <li>FPGA: 현장 프로그래머블 게이트 어레이 (Field-Programmable Gate Array)</li>
  <li>G0: 원시 노드 유형 세분도 또는 상수 시간 룩업 단계</li>
  <li>G1: 정규화된 구문 구성소 이름 세분도</li>
  <li>G2: 개념 어휘집 세분도</li>
  <li>G3: 의미 계층 수준 세분도</li>
  <li>G4: 유계 검증 링 4</li>
  <li>GC: 가비지 컬렉션 (Garbage Collection)</li>
  <li>GEMM: 일반 행렬 곱셈 (General Matrix Multiply)</li>
  <li>GF: 구조적 필드 역할 시그니처 세분도</li>
  <li>HIL: 하드웨어 인 더 루프 (Hardware-in-the-Loop)</li>
  <li>HLDS: 고수준 자료구조 (High-Level Data Structure)</li>
  <li>HMI: 인간-기계 인터페이스 (Human-Machine Interface)</li>
  <li>I1: 풋프린트 준동형 불변식</li>
  <li>I2: 계층 국소 쓰기 불변식</li>
  <li>I3: 완전 중재 불변식</li>
  <li>I4: 증인(witness) 타입 지정 불변식</li>
  <li>I5: 정준 형식 유일성 불변식</li>
  <li>IC: 집적 회로 (Integrated Circuit)</li>
  <li>ILP: 정수 선형 계획법 (Integer Linear Programming)</li>
  <li>INA238: Texas Instruments INA238 정밀 전력 모니터</li>
  <li>INA260: Texas Instruments INA260 정밀 전류 및 전력 모니터</li>
  <li>INA3221: Texas Instruments INA3221 3채널 션트 모니터</li>
  <li>IPC: 사이클당 명령어 수 (Instructions Per Cycle)</li>
  <li>IR: 중간 표현 (Intermediate Representation)</li>
  <li>ISA: 명령어 집합 아키텍처 (Instruction Set Architecture)</li>
  <li>ISLE: 명령어 선택 및 로어링 표현식 (Instruction Selection and Lowering Expressions)</li>
  <li>JEPA: 결합 임베딩 예측 아키텍처 (Joint-Embedding Predictive Architecture)</li>
  <li>LLM: 대규모 언어 모델 (Large Language Model)</li>
  <li>LSP: Language Server Protocol</li>
  <li>LUT: 룩업 테이블 (Lookup Table)</li>
  <li>LUT6: 6입력 룩업 테이블 (Six-Input Lookup Table)</li>
  <li>M6: 출처 표기 에너지 영수증 아톰</li>
  <li>MCP: Model Context Protocol</li>
  <li>MCU: 마이크로컨트롤러 유닛 (Microcontroller Unit)</li>
  <li>MDL: 최소 기술 길이 (Minimum Description Length)</li>
  <li>MHz: 메가헤르츠 (Megahertz)</li>
  <li>MLIR: 다단계 중간 표현 (Multi-Level Intermediate Representation)</li>
  <li>N64: 64원소 최소 기저 핵 (64-Element Minimum Basis Nucleus)</li>
  <li>N90: 코퍼스 사용량의 90퍼센트를 포괄하는 구문 구성소 수</li>
  <li>N95: 코퍼스 사용량의 95퍼센트를 포괄하는 구문 구성소 수</li>
  <li>N99: 코퍼스 사용량의 99퍼센트를 포괄하는 구문 구성소 수</li>
  <li>NASA: 미국 항공우주국 (National Aeronautics and Space Administration)</li>
  <li>NBER: 전미경제연구소 (National Bureau of Economic Research)</li>
  <li>NEC: 일본전기주식회사 (Nippon Electric Company)</li>
  <li>OEIS: 온라인 정수열 사전 (On-Line Encyclopedia of Integer Sequences)</li>
  <li>OLTP: 온라인 트랜잭션 처리 (Online Transaction Processing)</li>
  <li>OOPSLA: Object-Oriented Programming, Systems, Languages, and Applications</li>
  <li>PACMPL: Proceedings of the ACM on Programming Languages</li>
  <li>PG18: PostgreSQL 18</li>
  <li>PL: 프로그래밍 언어 (Programming Language)</li>
  <li>PMIC: 전력 관리 집적 회로 (Power Management Integrated Circuit)</li>
  <li>QMA: Quantum Merlin-Arthur 복잡도 클래스</li>
  <li>R5: 데이터플로 및 스케줄 합성 잔여 축</li>
  <li>R7: 암호학적 프레이밍 및 다이제스트 아톰</li>
  <li>RAPL: Running Average Power Limit</li>
  <li>RCE: Reality Code Engine</li>
  <li>RFU: 잔여 패브릭 활용률 (Residual Fabric Utilization)</li>
  <li>RISC-V: 제5세대 축소 명령어 집합 컴퓨터 (Reduced Instruction Set Computer Five)</li>
  <li>S4: 유계 캐시 담지체(carrier) 아톰</li>
  <li>S5: 추가 전용 단조 로그 아톰</li>
  <li>S6: 내부 링 상태 담지체 아톰</li>
  <li>SDF: 동기식 데이터플로 (Synchronous Dataflow)</li>
  <li>SF: 스케일 팩터 (Scale Factor)</li>
  <li>SI: 국제단위계 (International System of Units)</li>
  <li>SKI: S, K, I 콤비네이터 대수</li>
  <li>SOS: 구조적 조작 의미론 (Structural Operational Semantics)</li>
  <li>SPRU011: Texas Instruments TMS320 패밀리 개발 지원 참조 가이드</li>
  <li>SQL: 구조화 질의어 (Structured Query Language)</li>
  <li>SRAM: 정적 랜덤 액세스 메모리 (Static Random-Access Memory)</li>
  <li>SURF: 간결 범위 필터 (Succinct Range Filter)</li>
  <li>SWE: 소프트웨어 공학 (Software Engineering)</li>
  <li>TBP: 삼체 문제 선행 논문 반증기 패밀리 (Three-Body Problem predecessor falsifier family)</li>
  <li>TBS: 삼체 해법 반증기 패밀리 (Three-Body Solution falsifier family)</li>
  <li>TI: Texas Instruments</li>
  <li>TLA: 행위 시제 논리 (Temporal Logic of Actions)</li>
  <li>TMS320: Texas Instruments TMS320 디지털 신호 처리기 패밀리</li>
  <li>TMS32010: 제1세대 상용 Texas Instruments TMS320 프로세서</li>
  <li>TMS32020: 제2세대 Texas Instruments TMS320 프로세서</li>
  <li>TMS320C25: CMOS Texas Instruments TMS320C25 프로세서</li>
  <li>TOPS: 초당 테라 연산 수 (Tera-Operations Per Second)</li>
  <li>TPC: Transaction Processing Performance Council</li>
  <li>TPS: 초당 트랜잭션 수 (Transactions Per Second)</li>
  <li>TS: TypeScript</li>
  <li>UCB: 보편 코딩 기저 (Universal Coding Basis)</li>
  <li>V2: 명시적 합 타입 배리언트 제거 아톰</li>
  <li>V7: 명시적 코덱 전단사 아톰</li>
  <li>VAULT16: 16뱅크 64킬로바이트 LUT6 SRAM 볼트</li>
  <li>VIN: 입력 전원 전압 레일 (Input supply voltage rail)</li>
  <li>WASM: WebAssembly</li>
  <li>WAT: WebAssembly 텍스트 형식 (WebAssembly Text format)</li>
  <li>WCET: 최악 실행 시간 (Worst-Case Execution Time)</li>
</ul>

*{{revision}}. [『AGI의 추구가 컴퓨팅의 삼체 문제를 해결한다』](/papers/three-body/)의 후속 논문. 동반 구현: [보편 코딩 기저 (`UCB v2.0.0 @ 26f9f2a`)](/papers/universal-coding-basis/) · [연구 #35 (`candidate L*_φ`)](/papers/ideal-language-derivation/) · [가이드 실습 #23](/tutorials/?lab=lab-23-ucb-v2-0-threebody-arrive-lstar) · [재현 키트 #25](/replication/#ucb-v2-0-threebody-arrive-lstar) · [Commons Scholar `v93` (`/threebody`)](https://scholar.askdavidc.ai/threebody).*

<div id="abstract" class="anchor-alias" aria-hidden="true"></div>

## 초록

선행 논문 [*『AGI의 추구가 컴퓨팅의 삼체 문제를 해결한다』*](/papers/three-body/) [1]은 컴퓨팅 장애의 근원을 역할들 사이의 검증되지 않은 인계(handoff)에서 찾았다. 본 논문은 그 진단을 공학적 처방으로 전환한다. 컴퓨팅은 정적인 적층 스택이 아니라 유향 순환(directed cycle)이다. 즉, 이론이 제안하고, 언어가 부호화하며, 하드웨어가 제약하고 선택하여, 살아남은 것과 실리콘이 구현을 거부한 것을 개정된 이론으로 되돌려 보낸다. 하드웨어는 수동적인 바닥이 아니라 고유한 물리적 제약과 상업적 유인을 지닌 능동적 주체(agent)이다. 이 처방에서 삼체를 이루는 세 주체는 **사람**(의도와 도메인 모델), **소프트웨어**(부호화된 이론으로서의 언어), 그리고 **하드웨어**(제약하고 선택하는 연산 패브릭)이다. 이들 사이의 세 인터페이스에는 각각 하나씩 총 세 가지 실패 모드가 자리한다. 바로 **의도-언어 간극**, **언어-패브릭 간극**, 그리고 벤더들이 이미 고객 기반을 확보한 프리미티브 텐서의 얇은 단면(오늘날에는 딥러닝용 밀집 행렬 곱셈)에만 자본을 집중하는 반면 열역학적으로 더 우월한 프리미티브들은 미구현 상태로 방치하는 **시장 선택 간극**이다. 배타적인 장벽으로 작동하지 않으면서 이 순환을 측정하는 두 가지 개방형 계측기가 존재한다. 하나는 [언어 성좌(Language Constellation)](/constellation/)(목록화된 `12,117`개 언어에 걸친 `411`개의 정규화 문법을 바탕으로, 검증 중인 $N = 64$ 직교 생성자 핵 위에서 빈도 임계값 함수 $N_{\text{core}}(\theta, \gamma, \mathcal{S})$를 통해 핵심 구문 구성소 집합을 도출하는 도구)이고, 다른 하나는 [주기적 스택(Periodic Stack)](https://compute.openie.dev/stack)(`34`개 대수적 패밀리에 걸친 `265`개의 기약 연산 프리미티브 중 `33`개 셀만이 출하된 전용 실리콘을 보유하고 나머지 `232`개는 미구현 하드웨어 간극으로 남아 있는 체계)이다. 표현력, 란다우어 정규화 효능(efficacy), 중복성은 진입을 가로막는 게이트가 아니라 진단용 계측기로 작동한다. 연산 가능한 하드웨어에서 프리미티브의 완전성을 확보하는 일은 구조적 해자(moat)를 형성한다. 즉, 남아 있는 `232`개의 간극을 닫는 주체가 완료까지 소요되는 줄(joule) 기준으로 하류 연산 경쟁에서 승리한다. 사전 등록된 여섯 개의 반증기(`TBS-F1`부터 `TBS-F6`까지)와 네 가지 미해결 이론적 질문이 모든 주장의 경계를 엄격히 확정한다.

**쉬운 설명**

1. 첫 번째 삼체 논문은 대형 컴퓨터 장애가 *어디에서* 시작되는지, 곧 팀과 계층 사이의 문서화되지 않은 추측에서 비롯됨을 보였다. 후속편인 본 논문은 그 루프를 고치기 위해 *무엇을 구축해야 하는지*를 제시한다.
2. 컴퓨터 칩은 중립적인 배경 배관이 아니다. 칩 제조사는 당장 대량으로 팔리는 것—현재로서는 신경망을 위한 행렬 연산—을 만들고, `265`개의 기본 연산 구성 블록 중 `232`개는 전용 하드웨어 없이 남겨 둔다. 이렇게 실리콘으로 구현된 대상이 그다음에 소프트웨어와 연구자들이 시도할 수 있는 범위를 제한한다.
3. Language Constellation으로 언어를 측정하고, 주기적 스택(Periodic Stack)으로 누락된 칩 연산을 지도화하며, 모든 인계 지점을 자동으로 검증하고, 작업 비용을 줄(J)과 란다우어 단위로 책정하면 루프가 한 바퀴 돌 때마다 유격이 더욱 단단히 조여진다. 그리고 누락된 구성 블록을 위한 하드웨어를 구축하는 주체가 에너지와 속도 모두에서 승리한다.

<div id="1-from-diagnosis-to-prescription" class="anchor-alias" aria-hidden="true"></div>

## 1. 진단에서 처방으로

선행 연구 [1]은 구조적 진단을 확립했다. 내부적으로는 일관된 참여자들—이론가, 제작자, 사용자—이 검증되지 않은 경계를 넘어 명세, 바이너리, 운영 피드백을 주고받을 때, 단위나 수치 포락선(numeric envelope) 혹은 명령어 계약에서의 작은 불일치가 이를 소비하는 모든 상위 계층으로 전파된다는 것이다(Mars Climate Orbiter [2]; Ariane 5 Flight 501 [3]; Hyrum의 관찰 [4]; 새는 추상화 [5]; 요구사항-도메인 간극 [6]). 조직 구조의 미러링 [7], 정보 은닉 설계 규칙 [8], 그리고 라그랑주의 공전 삼체 평형해 [9, 10]를 바탕으로, 선행 논문은 모든 경계 술어(boundary predicate)를 검증함으로써 수정 작업을 해당 오류가 발생한 계층 내부에 가둘 수 있음을 입증했다([`/papers/three-body/`](/papers/three-body/), 명제 1~5).

그러나 기저의 연산 기판 자체가 움직이고 있을 때, 진단만으로는 엔지니어링 조직에 무엇을 구축해야 하는지 알려주지 못한다. 컴퓨팅을 세 개의 쌓아 올린 계층으로만 취급하면 루프를 닫는 귀환 간선(return edge)이 누락된다. 실제로 컴퓨팅은 다음과 같은 **유향 순환**으로 작동한다.

$$\text{Theory proposes} \;\longrightarrow\; \text{Language encodes} \;\longrightarrow\; \text{Hardware constrains-and-selects} \;\longrightarrow\; \text{Revised theory.}$$

하드웨어는 소프트웨어 아래에서 수동적으로 대기하는 고정된 바닥이 아니다. 물리적 한계와 상업적 자본 배분이라는 두 경로를 통해, 실리콘은 어떤 추상화가 저렴하게 실행되고 어떤 추상화가 기아 상태에 놓일지를 선택한다. 이는 Hooker가 *하드웨어 복권*(hardware lottery) [11]이라 명명한 메커니즘이다. 이러한 선택 결과는 이론가들이 다음에 무엇을 제안할지로 곧장 되먹임된다. 선행 연구 [1]의 라그랑주 위치 유지(station-keeping) 비유를 유지하자면, 동적 안정성은 공유되고 지속적으로 검증되는 프레임 안에서 유지되는 세 주체 모두의 관계에 속한다. [2절](#2-the-three-bodies-redefined), [3절](#3-the-directed-cycle-and-the-ratchet), [4절](#4-three-failure-modes-one-per-interface), [5절](#5-the-constellation-as-the-map), [6절](#6-expressiveness-efficacy-and-redundancy-as-measuring-tools), [7절](#7-hardware-as-an-agent-constrains-and-selects), [8절](#8-closing-all-three-gaps-completeness-as-a-moat), [9절](#9-conclusion), 그리고 [10절](#10-open-questions-and-falsifiers)에 걸쳐 전개되는 처방은 실리콘과 수학 사이의 시장 선택 간선을 포함하여 이 순환의 세 간선을 모두 닫는다.

![사람, 소프트웨어(부호화된 이론으로서의 언어), 하드웨어(제약하고 선택하는 패브릭)를 가로지르는 유향 순환으로서의 컴퓨팅 다이어그램. 의도-언어 간극, 언어-패브릭 간극, 시장 선택 간극과 더불어 Language Constellation, 주기적 스택(Periodic Stack), 출처 표기 줄(joule) 영수증에 의해 구동되는 중앙의 위치 유지 래칫을 보여준다.](/figures/three-body-solution/directed-cycle-ratchet.svg)

*그림 1. 유향 순환이자 위치 유지 래칫으로서의 삼체 해법. 사람은 의도와 형식 모델을 제안하고, 소프트웨어는 이론을 구조화된 언어 사영으로 부호화하며, 하드웨어는 물리적으로 제약하고 상업적으로 선택하여 살아남은 실행과 누락 셀 거부 응답을 되돌려 보내 이론을 개정하게 한다. 빨간색 점선 상자는 세 가지 인터페이스 실패 모드를 나타내며, 중앙 프레임은 측정 계측기들을 나타낸다.*

<div id="2-the-three-bodies-redefined" class="anchor-alias" aria-hidden="true"></div>

## 2. 재정의된 삼체

조직적 실패 분석에서 실제로 구축 가능한 계측기로 나아가기 위해, 우리는 연산을 담지하는 구체적인 산출물을 중심으로 삼체를 재정의한다. 곧 **사람**, **소프트웨어**(부호화된 이론으로서의 언어), 그리고 **하드웨어**(제약하고 선택하는 연산 패브릭)이다. 선행 논문의 역할 기반 삼체(*이론가*, *제작자*, *사용자* [1])와의 대응 관계는 정확히 그 대응이 **일대일이 아닌** 지점에서 핵심적인 통찰을 제공한다.

| 이 처방에서 재정의된 주체 | 핵심 산출물 및 주체성 | 선행 논문의 *이론가 / 제작자 / 사용자* [1]와의 관계 | 일대일 대응이 성립하지 않는 지점 |
|---|---|---|---|
| **1. 사람 (People)** | 도메인 의도, 수학적 모델, 안전 포락선, 과업 목표를 보유한 인간 및 에이전트 주체 | *이론가*(모델 창안)와 *사용자*(과업 발의 및 현장 결과 관측) 양쪽에 걸침 | 한 명의 인간이나 자율 에이전트가 몇 분 사이에도 모델 명세 작성과 그 출력 소비를 일상적으로 오간다. 형식적 부호화 이전 단계에서 의도는 이곳에 거주한다 |
| **2. 소프트웨어 (부호화된 이론으로서의 언어)** | 형식 문법, 타입/이펙트 대수, 정준 중간 형식, 로어링 컴파일러 | *이론가*의 수학을 소프트웨어 *제작자*가 구축·유지보수하는 실행 가능한 표기법으로 부호화함 | 프로그래밍 언어는 순수한 인간의 산문도 아니고 벌거벗은 실리콘도 아니다. 이는 고엔트로피 의도에서 결정론적 상태 전이로 이어지는 통신 채널 [12] 역할을 수행하는 ‘동결된 이론(Frozen Theory)’이다 |
| **3. 하드웨어 (제약하고 선택하는 패브릭)** | 트랜지스터, 클록, 메모리 계층 구조, 특수 목적 데이터패스, 벤더 제품 로드맵 | 실리콘 *제작자*가 구축하고, *사용자*가 물리적 포락선 아래에서 운용하며, *이론가*의 연구 의제를 형성함 [11] | 선행 논문은 하드웨어를 “명시화해야 할 인터페이스들의 집합”으로 간략히 다루었다. 본고에서 하드웨어는 열역학적 하한과 벤더의 선택을 통해 나머지 두 주체를 능동적으로 걸러내는 완전한 제3의 주체이다 |

[그림 1](#1-from-diagnosis-to-prescription)의 각 유향 간선은 작동상의 인터페이스이다.

1. **의도 $\to$ 언어 (`People` $\to$ `Software`):** 도메인 요구사항, 물리 단위, 불변식이 부호화 가능한 문법과 의미 핵으로 사영된다.
2. **언어 $\to$ 패브릭 (`Software` $\to$ `Hardware`):** 구조화된 항(term)들이 명령어 집합, 메모리 순서화, 또는 재구성 가능 논리 계약을 거쳐 물리적 스위치 위로 로어링된다.
3. **패브릭 $\to$ 이론 (`Hardware` $\to$ `People`):** 실리콘이 저렴하게 실행하는 것과 구현을 거부하거나 감당할 수 없는 비용을 매기는 것이 경험적 비용 신호로서 인간 및 기계 이론가에게 되돌아가며, 어떤 알고리즘이 실현 가능해 보이는지를 재편한다 [11].

<div id="3-the-directed-cycle-and-the-ratchet" class="anchor-alias" aria-hidden="true"></div>

## 3. 유향 순환과 래칫

순환의 $k$번째 패스에서의 컴퓨팅 생태계 상태를 $s_k = (\mathcal{A}_k, \mathcal{G}_k, \mathcal{C}_k)$라 표기하자. 여기서 $\mathcal{A}_k$는 세 간선에 걸친 인터페이스 가정들의 집합이고, $\mathcal{G}_k \subseteq \{1, \dots, 265\}$는 검증된 하드웨어나 상수 시간 룩업 패브릭으로 구현된 기약 연산 프리미티브들의 부분집합이며, $\mathcal{C}_k$는 출처 표기 에너지 영수증을 갖춘 콘텐츠 주소 지정 방식의 검증된 소프트웨어 분자 카탈로그이다.

패스 $k \to k+1$에서 이론은 후보 추상화를 제안하고, 언어는 이를 구조화된 항으로 부호화하며, 하드웨어는 복합 생존 필터

$$\Phi_{\text{hw}} = \Phi_{\text{phys}} \cap \Phi_{\text{mkt}},$$

를 적용한다. 여기서 $\Phi_{\text{phys}}$는 물리적 보존 법칙, 타이밍 클로저(timing closure), 그리고 란다우어 소거 한계(온도 $T$에서 비가역적으로 소거되는 비트당 $E_L = k_B T \ln 2$ [13, 14])를 강제하는 반면, $\Phi_{\text{mkt}}$는 벤더가 어떤 데이터패스를 테이프아웃하여 출하하기로 선택하는지를 반영한다. 계측되지 않은 채 방치될 경우, $\Phi_{\text{mkt}}$는 기존 주류 하드웨어가 해당 프리미티브에 대한 네이티브 지원을 결여하고 있다는 이유만으로 수학적으로 타당하고 에너지 소모가 낮은 설계들을 소리 없이 폐기해 버린다.

세 인터페이스가 모두 계측되면, 각 패스는 [`/papers/communication-avalanche/`](/papers/communication-avalanche/) [15]에서 분석된 비퇴행 정족수 래칫(non-regression quorum ratchet)과 유사한 **단조 위치 유지 래칫(monotone station-keeping ratchet)** $\mathcal{R}(s_k) = s_{k+1}$로 작동한다.

**정의 1 (래칫의 1회전).** 고정된 과업 벤치마크 $\mathcal{T}$ 위에서 순환 전이 $s_k \to s_{k+1}$이 다음 세 가지 측정 가능한 조건을 동시에 만족할 때, 이는 래칫을 한 단계 조이는 1회전을 이룬다.

1. **미검증 가정의 감소:** 검증되지 않은 인터페이스 술어의 비율 $u(s_k) = |\mathcal{A}_k^{\text{unexamined}}| / |\mathcal{A}_k|$가 감소하며($u(s_{k+1}) \le u(s_k)$), 이전에 검증된 정준 분자들과 뮤턴트 사멸 인증서들은 결코 퇴행하지 않는다($\mathcal{C}_k^{\text{verified}} \subseteq \mathcal{C}_{k+1}^{\text{verified}}$).
2. **프리미티브 완전성의 증대:** 기판 인벤토리 전반에서 점유 및 검증된 프리미티브 셀의 수가 줄어들지 않으며($|\mathcal{G}_{k+1}| \ge |\mathcal{G}_k|$), 새로 닫힌 간극 셀들이 명시적으로 등록된다.
3. **완료까지 소요되는 줄(J)의 감소:** 동일한 정합성과 동일한 텔레메트리 등급(동일 레일 상의 `measured_j`는 오직 `measured_j`와만 비교하고, `reported_j`는 오직 `reported_j`와만 비교함) 아래에서, 과업 $t \in \mathcal{T}$의 완료 에너지 $J_{k+1}(t) \le J_k(t)$가 성립하며 적어도 하나의 과업 또는 인터페이스에서 강한 부등호가 성립한다.

**전역 단계 형식에서 튜링 완전성으로의 점근.** 래칫이 *튜링 완전성을 향해* 조여진다고 진술할 때 미묘한 이론적 긴장이 발생한다. Reality Code Engine([`/papers/rce/`](/papers/rce/) [16])에서 정준 `Form` $P = (S, E, \delta, D, \lambda)$는 전역적(total)이고 정지하는 단일 단계 전이 $\delta : S \times E \to S$를 요구하며, 동치성과 경계 술어의 결정 가능성을 유지하기 위해 가드 없는 발산을 의도적으로 전혀 허용하지 않는다. 본 논문에서 “튜링 완전성을 향해 래칫을 조인다”는 것은 단일 단계 내부에 검증되지 않은 비정지성을 다시 도입하지 않으면서도 유계 물리 예산 $J_{\max} < \infty$를 갖는 모든 계산 가능 궤적을 실현할 수 있도록, 임의의 유계 지평 $B \in \mathbb{N}$에 걸친 **연료 색인(fuel-indexed) 전역·재현 검증 단계 전이 및 하드웨어 프리미티브 패밀리를 단조 확장**(`C2` 명시적 클록/연료 변량)하여 표현력과 기판의 간극을 닫아 나가는 것을 뜻한다. 무한 예산 극한에서 연료 색인 전역성과 비유계 튜링 보편성이 어떻게 연결되는지는 [10절](#10-open-questions-and-falsifiers)에서 명시적인 미해결 질문으로 다룬다.

<div id="4-three-failure-modes-one-per-interface" class="anchor-alias" aria-hidden="true"></div>

## 4. 인터페이스마다 하나씩 존재하는 세 가지 실패 모드

결합된 개방 매개변수(변화하는 환경, 진화하는 워크로드, 이동하는 하드웨어 타깃)와 폐쇄 매개변수(동결된 바이너리 계약, 내장된 단위 규약, 경직된 실리콘 마스크)는 삼체 루프를 취약하게 만든다. 다양한 환경과 역량 수준 전반에 걸친 작동상의 폭으로 정의되는 범용 인공지능(AGI) [17, 18]을 추구하려면 세 주체 모두에서 동시에 일반성을 확보해야 하므로, 검증되지 않은 모든 불일치와의 충돌이 필연적으로 발생한다([`/papers/three-body/`](/papers/three-body/), 명제 4 [1]). 드러난 각 불일치를 기계가 평가할 수 있는 술어로 기술하면 [그림 1](#1-from-diagnosis-to-prescription)의 각 간선마다 하나씩 총 세 가지 고유한 실패 모드가 분리된다.

<div id="41-intent-language-gap-people--software" class="anchor-alias" aria-hidden="true"></div>

### 4.1 의도-언어 간극 (사람 $\leftrightarrow$ 소프트웨어)

**의도-언어 간극**은 인간이나 에이전트 주체가 물리적·수학적 도메인에서 의도한 바와 선택된 프로그래밍 언어가 명시적으로 표현하고 검사하는 바 사이에 놓인 문서화되지 않은 가정들로 이루어진다. 이는 선행 논문의 이론가-제작자 실패와 사용자-이론가 실패를 하나로 통합하며, 생략된 물리 단위(Mars Climate Orbiter에서의 `lbf·s` 대 `N·s` [2]), 진술되지 않은 환경 불변식 [6], 그리고 **라이브러리 내부에 은닉된 의미론**을 포괄한다. `240`개의 프로그래밍 언어 문법과 `37`개 언어 사용 코퍼스에 걸친 실증 분석([5절](#5-the-constellation-as-the-map))에 따르면, 동시성과 검증은 구조적 구문 노드의 `< 0.5%`(각각 `0.06%–0.10%` 및 `0.14%–0.50%`)만을 차지한다. 주류 언어들이 이를 타입이 지정되지 않은 라이브러리 호출(`spawn`, `lock`, `assert`) 내부에 묻어 두기 때문이다. 표면 구문 분석기 눈에는 평범한 함수 호출로 보이는 동안 동시성이나 안전성 의무는 말없이 경계를 넘어간다.

<div id="42-language-fabric-gap-software--hardware" class="anchor-alias" aria-hidden="true"></div>

### 4.2 언어-패브릭 간극 (소프트웨어 $\leftrightarrow$ 하드웨어)

**언어-패브릭 간극**은 언어의 추상 실행 계약과 타깃 컴파일러 및 실리콘 패브릭이 실제로 수행하는 동작 사이에 존재하는 문서화되지 않은 가정들로 구성된다. 여기에는 비행 궤적 포락선을 넘어서는 무경고 정수 오버플로(Ariane 5 [3]), 명령어 집합 계약 개정 및 변환 계층의 일몰(RISC-V 확장 프로파일 [19]; 바이너리 변환 수명주기 [1]), 스레드 스케줄에 따라 결합법칙이 깨지는 부동소수점 리덕션, 그리고 **비준동형 사영 드리프트(non-homomorphic projection drift)** 가 포함된다. 다계층 정준 소프트웨어 분자를 레거시 표면 코드로 사영한 뒤 구조를 보존하는 포트-앤-이펙트 테이블 대신 휴리스틱 키워드 매처로 다시 리프팅할 경우, 허위 권한 비트가 생겨나고 선언된 불변식이 탈락한다(준동형 tree-sitter 리프팅 도입 이전의 단순 연결 프로브에서는 정밀 풋프린트 왕복 일치가 `0 / 24`였다). 이 간선을 닫으려면 합성적 포트-앤-이펙트 타입 검사와 더불어 *Arrival* [20]에서 검증된 Cranelift AArch64 경로 `10,807`개에 대해 입증된 것과 같은 권위 있는 ISA 로어링 검증이 모두 필요하다.

<div id="43-market-selection-gap-hardware--mathematics" class="anchor-alias" aria-hidden="true"></div>

### 4.3 시장 선택 간극 (하드웨어 $\leftrightarrow$ 수학)

**시장 선택 간극**은 하드웨어에서 수학 이론으로 되돌아가는 귀환 간선 위에 자리하며, 선행 논문에서는 명명하지 않았던 세 번째 실패 모드이다. 실리콘 벤더들은 수학적 프리미티브 텐서를 균일하게 표집하지 않는다. 그들은 마스크 예산, 패키징, 컴파일러 인력을 이미 대규모 상업적 수요가 검증된 좁은 단면에 집중 배분한다. 오늘날 그 단면은 자기회귀 신경망 워크로드를 위한 밀집 저정밀도 행렬 곱셈(`GEMM`)이다.

`265`개 연산으로 이루어진 주기적 스택(Periodic Stack)의 나머지 `232`개 프리미티브 셀—가역 순열, 정밀 Kulisch 슈퍼누산기(superaccumulator), 콘텐츠 주소 지정 `LUT6` 라우팅 뱅크, 격자/부분순서집합 결합(join), 유계 권한 태그, 결정론적 데이터플로 배리어—은 열역학적 하한이 0비트 소거에 수렴하는 경우조차 범용 상용 실리콘에서 미구현 상태로 남아 있다. 그러면 연구자들은 새로운 이론을 `GEMM`에 최적화된 GPU 위에서 벤치마킹하고, 하드웨어 가속을 받지 못한 구조적 알고리즘의 체감 실행 속도가 느린 것을 관측한 뒤, 확률적 밀집 행렬 모델이 정밀 기호 연산이나 룩업 정식화보다 수학적으로 우월하다고 그릇되게 결론짓는다 [11]. 시장에서의 인기가 근본적인 계산 최적성으로 위장하는 것이다.

<div id="5-the-constellation-as-the-map" class="anchor-alias" aria-hidden="true"></div>

## 5. 지도로서의 Language Constellation

`인간의 의도 → 부호화 가능한 언어 → 연산 가능한 패브릭`으로 이어지는 경로를 지도화하려면 일화적인 언어 옹호론이 아니라 실증적 지도학이 필요하다. [Language Constellation](/constellation/)은 육각형 포트와 검증된 어댑터 [21] 뒤에 격리된 다섯 가지 명시적 구성요소—`12,117`개 언어 카탈로그, 정규화된 Tree-sitter 및 컴파일러 오라클(`HLDS`) 문법 측정치, 분석 렌즈, 3축 의미 다양체, 결정론적 재현 영수증—를 사용해 그 지도를 제공한다.

<div id="51-core-vocabulary-as-a-derivation-function-not-a-dogma" class="anchor-alias" aria-hidden="true"></div>

### 5.1 교조가 아닌 도출 함수로서의 핵심 어휘

우리의 문법 간 압축 연구(초기에는 일반 프로그래밍 언어 `n = 240`개를 포함해 명명된 OpenIE 항목 `270`개 중 `263`개를 포괄하는 중복 제거 고유 문법 `411`개로 출발했으며, 이후 `ucb-arrive v1.9.0 @ ee516a5`가 추가 전용 `prev_cid` 도착 원장에서 누락되어 있던 Constellation 이름 `7`개—`Austral`, `Ezhil`, `Nadeshiko`, `Alusus`, `PARI/GP`, `FORM`, `Cadabra`—를 모두 닫아 `270 / 270`을 달성했고, `ucb-threebody v2.0.0 @ 26f9f2a`가 [`/data/threebody-v2-0-conformance.json`](/data/threebody-v2-0-conformance.json) 및 [`/data/ucb-v2-0-manifest.json`](/data/ucb-v2-0-manifest.json)에서 `#![no_std]` 측정 문법을 **`24`개의 `#![no_std]` `#![forbid(unsafe_code)]` 크레이트에 걸쳐 `SemanticGenerator` 잔여분 `0`개인 `350`개 문법**으로 확장함)가 밝혀낸 핵심 방법론적 발견은 **전체 포괄 표면 어휘는 발산하는 반면 빈도 임계값 핵심 어휘는 포화한다**는 사실이다.

$$N_{\text{core}}(\theta, \gamma, \mathcal{S}) = \bigl|\{\, c \;:\; \text{df}_{\mathcal{S}}(c) \ge \theta \,\}\bigr|, \qquad N_{\text{cover}}(t, \gamma, n) \approx K_\gamma \cdot n^\beta \quad (\beta \approx 0.79\text{--}0.87).$$

여기서 $\mathcal{S}$는 문법 표본이고, $\gamma \in \{\text{G0}, \text{G1}, \text{GF}, \text{G2}, \text{G3}\}$는 정규화 세분도이며, $\text{df}_{\mathcal{S}}(c)$는 문서 빈도(구문 구성소 $c$를 선언하는 문법의 비율)이다.

| 세분도 $\gamma$ | 전체 합집합 $V$ (`n = 240`개 PL) | 준선형 지수 $\beta$ | $\text{df} \ge 50\%$ | $\text{df} \ge 25\%$ (`20`회 추출 안정성) | $\text{df} \ge 10\%$ | `95%` 평균 포괄 수 | 2부 MDL 무릎점 |
|---|---|---|---|---|---|---|---|
| `G0` 원시 노드 유형 | `14,815` | `0.81` | `3` | `23` | `102` | `10,534` | `1,599` |
| `G1` 정규화 이름 | `11,506` | `0.79` | `18` | `45 ± 1` | `123` | `7,692` | `939` |
| `GF` 필드 역할 시그니처 | `5,262` | `0.80` | `19` | `44 ± 1` | `70` | `3,433` | `432` |
| `G2` 개념 + 개방 잔여분 | `3,731` | `0.80` | `24` | `36 ± 0` | `48` | `2,048` | `282` |
| `G3` 의미 계층 | `9` | `0.00` | `7` | `9` | `9` | `9` | `9` |

원시 또는 정규화된 표면 구문 구성소의 `65%`에서 `78%`는 단 하나의 문법에만 등장한다. 버킷 통합 없이 `100%` 표면 포괄률을 요구하면 새로운 문법이 도착할 때마다 $n^\beta$로 커지는 이동 표적이 만들어지는 반면, $N_{\text{core}}(\theta, \gamma, \mathcal{S})$는 $n \approx 25$ 무렵에 평탄화된다. 이 도출 함수 아래에서 **`131`은 공리가 아니다**. 이는 `G1` 선언 이름에서 $\theta \approx 8.8\%$ (`240`개 문법 중 `21`개)로 $N_{\text{core}}$를 경험적으로 평가한 값이며, 동시에 *Rosetta Code* (`RosettaCodeData @ 1d475861` [22])와 고정된 오픈소스 저장소 `60`개에 걸쳐 파싱된 `37`개 언어의 `99%` 통합 개념 사용 포괄 수(`G2` 기준 $N_{99} = 120\text{--}137$)와도 일치한다. 여기서 중앙값 단일 언어는 전체 AST 노드의 `90%`를 불과 `25–26`개의 구문 구성소(통합 개념 기준 `28–29`개)에 소비하며, 선언 기준 상위 `131`개와 사용 빈도 기준 상위 `131`개가 공유하는 이름은 `63–66`개뿐이다. [연구 #35 (`/papers/ideal-language-derivation/`)](/papers/ideal-language-derivation/)는 중간 표면 매핑 테이블로만 엄격히 유지되는 `census v1`의 `131`개 표면 이름을 `64`개의 `N64` `BondWord(u32)` 컴파일러 생성자 및 바닥 색인(floor-indexed) 도출 코어인 **`candidate L*_φ`**(`개수 미정`)로부터 분리함으로써 이러한 계층화를 명시화한다.

<div id="52-the-64-atom-nucleus-port-and-effect-bonding-and-honest-residuals" class="anchor-alias" aria-hidden="true"></div>

### 5.2 64-아톰 핵, 포트-앤-이펙트 결합, 그리고 정직한 잔여분

표면 구문 아래에는 **보편 코딩 기저**(`UCB v2.0.0 @ 26f9f2a` / `N64`)([`/papers/universal-coding-basis/`](/papers/universal-coding-basis/) [23])가 자리한다. 이는 컴퓨터 과학의 `8`개 계층(`Value`, `Control`, `State`, `Relational`, `Concurrency`, `Capability`, `Interface`, `Verification`)에 걸쳐 조직된 `64`개의 직교 의미 생성자로서, **`24`개의 `#![no_std]` `#![forbid(unsafe_code)]` 크레이트**(`ucb-dreaming v1.7.0 @ d1e96a2`, `v1.8.0 @ 37af56b`, `ucb-arrive v1.9.0 @ ee516a5`, `ucb-threebody v2.0.0 @ 26f9f2a`)와 **`350`개의 측정 문법** 전반에서 `24`개의 정준 소프트웨어 분자에 의해 남김없이 생성된다(사장된 아톰 `0`개). `131`개 구문 구성소 표면 코어(`census v1`)와 `64`-아톰 의미 핵은 모두 불가침의 상수가 아니라 **검증 중인 작업 가설**(`TBS-F4`)로서 엄격히 제시된다.

두 가지 구조적 안전장치가 이 지도의 정직성을 유지한다.

1. **의미론적 존재론 상대성에 대한 응답 (Turner & Eden).** Turner와 Eden [24, 25]은 집합론적 표시 의미론을 채택하느냐 구성적 타입 이론 의미론을 채택하느냐에 따라 프로그래밍 언어의 존재론(ontology)이 달라짐을 보였다. `N64` 핵은 작은 단계(small-step) 상태 전이 [26]와 네 가지 합성 결합—순차 `;`, Bernstein 서로소 병렬 $\otimes$ [27], 단일 소유자 융합 담지체 $\&$, 검증 증인 $\langle g \rangle$—위에서 각 아톰 $a \in \{0, \dots, 63\}$에 구체적인 `32`비트 조작적 **인터페이스 워드** $\iota(a) = \langle \sigma, \text{in}, \text{out}, \text{rd}, \text{wr}, \text{ext}\rangle$(`11`개 소트 `Unit..Any` 위에서 `64`개 워드 전부를 `256 B`에 패킹하는 `BondWord(u32)`)로 타입을 부여하고, 조합적 열거 없이 $O(|\text{term}|)$ 마스크 연산으로 판정함으로써 이 모호성을 해결한다. 이는 무공리(zero-axiom) Lean `4.36.0` 모듈 `4`개(`Bond`, `BondCert`, `Arrive`, `Necessity`), `144 / 144`(`100.0% >= 95%`, Clopper–Pearson `0.0206`) `BOND-F3` 결합 뮤턴트 사멸, 그리고 `6`개 언어에 걸친 `144 / 144` `Landed(m, L)` 왕복 수용 영수증(`BOND-F5`, [`/data/bonding-arrive-v1-9-conformance.json`](/data/bonding-arrive-v1-9-conformance.json))에 의해 뒷받침된다.
2. **진입 장벽 없는 측정.** Language Constellation은 **측정할 뿐, 새로 도착하는 언어를 결코 거부하거나 검열하지 않는다**. 추가 전용 도착 파이프라인(`ucb-arrive v1.9.0 @ ee516a5`)에서 가역 구문-항 변환 테이블에 매핑되지 않는 모든 문법 노드 유형은 동어반복적인 `100%` 포괄률을 꾸며내는 포괄적 기타 버킷으로 은밀히 접혀 들어가는 대신, **명시적으로 공개되는 잔여 집합(residual set)** 에 기록된다. 완전성이란 본질적인 어떤 것도 소리 없이 버려지지 않았음을 뜻한다.

<div id="6-expressiveness-efficacy-and-redundancy-as-measuring-tools" class="anchor-alias" aria-hidden="true"></div>

## 6. 측정 도구로서의 표현력, 효능, 중복성

언어 비교를 부족주의적 논쟁이나 배타적 게이트로 다루는 대신, 삼체 해법은 언어 $L$, 과업 $t$, 연산 패브릭 $f$ 위에 세 가지 정량적 좌표를 정의한다.

<div id="61-expressiveness-elf-capped-by-shipped-silicon" class="anchor-alias" aria-hidden="true"></div>

### 6.1 표현력 $E(L, f)$: 출하된 실리콘에 의한 상한

언어 수준에서 계층 균형 표현력 $E(L) \in [0, 1]$은 어휘 외 일곱 개 의미 계층(`control`, `state`, `data`, `concurrency`, `capability`, `interface`, `verification`) 전반에 걸쳐 선언된 개념($D_L$)과 실제로 활발히 사용된 개념($U_L$, 노드 점유율 $\ge 10^{-4}$)의 평균 포괄률을 측정한다.

$$E(L) = \frac{1}{7} \sum_{s=1}^{7} \frac{|(D_L \cup U_L) \cap K_s|}{|K_s|}.$$

결정적으로, **실현된 시스템 표현력**은 언어와 패브릭의 결합 함수이다.

$$E(L, f) = \frac{1}{7} \sum_{s=1}^{7} \frac{|(D_L \cup U_L) \cap \text{Native}(f) \cap K_s|}{|K_s|},$$

여기서 $\text{Native}(f)$는 소프트웨어 에뮬레이션 트랩 없이 패브릭 $f$가 직접 지원하는 프리미티브들의 부분집합이다. 벤더의 시장 선택([4.3절](#43-market-selection-gap-hardware--mathematics))은 $\text{Native}(f)$를 축소시킨다. 설령 어떤 언어가 정밀 구간 누산기, 권한 태그 포인터, 혹은 세밀한 결정론적 배리어를 깔끔하게 표현하더라도, 실현된 표현력 $E(L, f)$는 물리학이 허용하는 한계뿐 아니라 실리콘 벤더가 실제로 출하한 하드웨어에 의해 상한이 씌워진다.

<div id="62-efficacy-flf-landauer-multiples-per-unit-of-meaning" class="anchor-alias" aria-hidden="true"></div>

### 6.2 효능 $F(L, f)$: 의미 단위당 란다우어 배수

선행 연구 [1]의 명제 5(*정합성은 전제 조건이며, 통과한 후보들의 순서는 줄(joule)이 정한다*)를 언어로 확장하려면 CMOS 리소그래피 공정이 미세화될 때마다 낡아버리지 않는 분모가 필요하다. Landauer [13] 및 Bérut 등의 실험적 검증 [14] (최근의 비평형 피드백 열수조 [28] 및 실리콘 DRAM 소거 한계 연구 [29]와 더불어)을 따라, 우리는 열수조 온도 $T$에서의 무차원 **란다우어 배수**로 에너지를 표현한다.

$$\Lambda(L, t, f) = \frac{E_{\text{meas}}(L, t, f)}{k_B T \ln 2}, \qquad E_L(300\text{ K}) = 2.870979 \times 10^{-21}\text{ J/bit},$$

그리고 이를 과업 명세 $t$의 대체 불가능한 **의미 단위** $M(t)$(정준 구문 구성소 수 또는 요구 출력 정보량 $I(t)$)당 값으로 정규화한다. $\Lambda(L, t, f) = N_{\text{ops}}(L, t) \cdot \sigma_f$로 분해하면 언어/툴체인 작업량 $N_{\text{ops}}$를 기판 인자 $\sigma_f = J_{\text{op}}(f) / E_L$로부터 분리할 수 있다. 공통 기판 $f$ 위에서 C 기준선 대비 상대 효능은 $F(L, f) = 1 / \rho(L, f)$이며, 여기서 $\rho(L, f) = \Lambda(L, f) / \Lambda(\text{C}, f)$이다.

Pereira 등 [30]의 `40`개 언어 Computer Language Benchmarks Game(`CLBG`) 코호트(`Haswell i5-4460` `RAPL` CPU + DRAM)에 명시적 편집 렌즈 $E(L) \ge 0.50 \land \rho(L, f) \le 4.0$($F \ge 0.25$)을 적용하면 뚜렷한 분리력과 함께 투명하게 밝혀야 할 집계 민감도가 동시에 드러난다.

- **스위트 총합 테이블 (`Pereira 2021` 표 4 산술 에너지 합, `selected21`):** **`21`개 언어**를 선택한다. 직접 측정된 `14`개 언어(과업당 $2.02 \times 10^{22}$ $E_L$로 $\rho = 1.00$인 `C`, `Rust` $1.03$, `C++` $1.34$, `Ada` $1.70$, `Java` $1.98$, `Pascal` $2.14$, `Common Lisp` $2.27$, `OCaml` $2.40$, `Fortran` $2.52$, `Swift` $2.79$, `Haskell` $3.10$, `C#` $3.14$, `Go` $3.23$, `Dart` $3.83$)에 더해 `needs_measurement` 플래그가 지정된 잠정 포함 `7`개 언어(`D`, `Nim`, `Scala`, `Kotlin`, `Zig`, `Clojure`, `Julia`)가 포함되며, `F#`($4.13$), `JavaScript`($4.45$), `Racket`($7.91$), `TypeScript`($21.50$), `PHP`($29.30$), `Erlang`($42.23$), `Ruby`($69.91$), `Python`($75.88$), `Perl`($79.58$)은 기준 아래로 밀려난다.
- **원시 로그 기하평균 민감도 (`ucb-threebody`의 `selected23`, [`/data/landauer-v3-40.jsonl`](/data/landauer-v3-40.jsonl)) [31]:** 원시 `greensoftwarelab/Energy-Languages @ 1356528` 과업별 `RAPL` 로그(`6–10`개 과업, 단일 중량 벤치마크가 전체를 지배하지 않도록 카운터 랩 제외) 위에서 Fleming–Wallace 기하평균을 재계산하면 **`23`개 언어**(`selected23`)가 선택된다. `F#`($4.13 \to 2.67$), `JavaScript`($4.45 \to 3.26$), `TypeScript`(`6`개 과업에 걸쳐 $21.50 \to 3.74$)가 $\rho = 4.0$ 아래로 진입하는 반면 `Dart`는 $4.48$로 이동하며, `Haskell`, `JavaScript`, `TypeScript`, `Dart`는 단일 과업 제외(leave-one-task-out) 경계선 위에 놓인다.
- **런타임 및 툴체인 단서 조항:** van Kempen 등 [32]이 통제된 재분석에서 보여주듯, 언어 간 에너지 차이는 고립된 구문 라벨 자체보다 런타임, 메모리 트래픽, 구현 선택을 크게 추종한다. 따라서 근연 언어로부터 대치(imputation)된 수치를 직접 `RAPL` 측정치나 DC 션트 실측치와 결코 혼합해서는 안 된다.

<div id="63-redundancy-rl-shannon-and-kolmogorov-proxies" class="anchor-alias" aria-hidden="true"></div>

### 6.3 중복성 $R(L)$: 섀넌 및 콜모고로프 대리 지표

세 번째 좌표는 의미적 구분을 더하지 않은 채 구문적 설탕(syntactic sugar) [33, 34]만 추가하는 표면 다양성을 측정한다.

1. **측정된 섀넌 구조적 중복성 [12]:** Language Constellation의 측정 문법들에서 점유 구문 구성소 수가 $C(L)$이고 구문 구성소 사용 엔트로피가 $H(L) = -\sum_c p_c \log_2 p_c$일 때, 표면 중복성은 $R_{\text{Shannon}}(L) = 1 - H(L) / \log_2 C(L)$이다.
2. **제안하는 콜모고로프식 알고리즘적 중복성:** AST 노드 라벨 위의 섀넌 엔트로피만으로는 열 가지 서로 다른 루프 키워드가 하나의 동일한 상태 기계로 컴파일되는지 식별할 수 없으므로, 우리는 알고리즘적 동반 지표 $R_K(L; P) = 1 - K(\text{Form}(P)) / |P_L|$을 제안하고 이를 곧바로 다음과 같은 **계산 가능한 대리 지표(computable proxy)** 로 조작화한다.

$$\widehat{R}_K(L; P) = 1 - \frac{\bigl|\text{zstd}\bigl(\text{canon\_dag}(\text{lift}_L(P))\bigr)\bigr|}{\bigl|\text{zstd}(\text{norm\_ast}_L(P))\bigr|},$$

이는 대응되는 Rosetta 과업 코퍼스 위에서 압축된 정준 `BondWord` DAG 바이트 수와 압축된 정규화 표면 AST 바이트 수를 비교한다(`TBS-F3`). 세 좌표—$E$, $F$, $R$—는 모두 상충 관계를 명확히 파악하기 위한 계측기일 뿐, 사영 결과가 검증된 핵 위로 깔끔하게 안착하는 한 인간 경계면에서 고중복성 표기나 동적 타입 표기를 사용하는 것 자체를 금지하는 장벽이 결코 아니다.

<div id="7-hardware-as-an-agent-constrains-and-selects" class="anchor-alias" aria-hidden="true"></div>

## 7. 주체로서의 하드웨어: 제약하고 선택한다

하드웨어는 중립적인 모래도 아니고 단순한 구현 세부사항도 아니다. 모든 상용 칩 패밀리는 어떤 연산이 전용 배선을 부여받을 자격이 있고 어떤 연산이 범용 코어 위에서 `100×–10,000×`에 달하는 명령어 인출, 레지스터 파일, DRAM 트래픽 세금을 치러야 하는지에 관한 하나의 테제를 체현한다. 딥러닝 `GEMM`이 벤처 자본과 하이퍼스케일러 설비투자를 지배할 때, 실리콘 로드맵은 밀집 저정밀도 곱셈-누산(MAC) 배열만을 더욱 깊게 파고들면서 계산 기저의 나머지 영역을 기아 상태로 몰아넣는다.

<div id="71-verified-historical-precedent-dedicated-fft-silicon" class="anchor-alias" aria-hidden="true"></div>

### 7.1 검증된 역사적 선례: 전용 FFT 실리콘

근본적인 수학적 변환이 범용 소프트웨어 루프에서 전용 아키텍처로 옮겨갈 때 무슨 일이 벌어지는지는 컴퓨팅 역사가 이미 기록하고 있다. 검증된 1차 문헌의 실행 시간 수치에만 엄격히 기초하면 다음과 같다.

| 플랫폼 및 실행 체제 | 32점 복소 `FFT` | 64점 복소 `FFT` | 128점 복소 `FFT` | 256점 복소 `FFT` | 256점 기준 대 `8088` / `68010` 가속 배율 | 1차 출처 |
|---|---|---|---|---|---|---|
| **Intel `8088` @ `4.77 MHz`** (컴파일된 C, 범용 마이크로프로세서) | — | — | `190 ms` | **`440 ms`** | `1.0×` / `0.25×` | Angus & Whitaker `1987`, p. `1145` [35] |
| **Motorola `68010` @ `10 MHz`** (컴파일된 C, 범용 마이크로프로세서) | — | — | `50 ms` | **`110 ms`** | `4.0×` / `1.0×` | Angus & Whitaker `1987`, p. `1145` [35] |
| **TI `TMS32010` @ `20 MHz`** (단일 칩 `DSP`, 수작업 어셈블리) | **`272 µs`** (*EDN* `1982` [36]) | **`555 µs`** | `7 ms` | **`16 ms`** | **`27.5×`** / **`6.9×`** | TI `SPRU011` `1986`, Table `2-3` [37]; [35] |
| **TI `TMS320C25`** (`CMOS` 단일 칩 `DSP`, 기수-2 루프 / 기수-4) | — | **`217 µs`** | — | **`3.44 ms`** (`1.5 ms` 기수-4) | **`127.9×`** / **`32.0×`** (`293×` 기수-4) | TI `SPRU011` `1986`, Table `2-3`, p. `2-13` [37] |

중간 규모의 복소 푸리에 변환을 초기 `TMS320` 디지털 신호 처리기로 옮기자, 실행 지연시간은 범용 마이크로프로세서에서의 수백 밀리초 수준에서 `256`점 프레임 기준 한 자릿수 밀리초(`440 ms` 및 `110 ms`에서 `16 ms` 및 `3.44 ms`로—**`27.5×`에서 `127.9×`에 이르는 단축**)로, 그리고 `32`점 및 `64`점 프레임에서는 **수백 마이크로초**(`272 µs` [36]; `555 µs` 및 `217 µs` [37])로 붕괴하듯 줄어들었으며, 이는 하류 응용에서 실시간 음성 부호화, 소나, 모뎀, 의료 영상을 단숨에 열어젖혔다.

**방법론적 단서 조항:** Angus와 Whitaker [35]의 `8088` 및 `68010` 시간 수치는 `1987`년 당시 컴파일된 C 프로그램을 측정한 것인 반면, `SPRU011` [37]과 Cushman [36]의 `TMS320` 수치는 수작업 어셈블리 루틴에 대한 제조사 벤치마크이다. 따라서 각 비율은 고립된 순수 트랜지스터 물리학이 아니라 **플랫폼과 그 관용적 툴체인의 결합체**를 비교한다. 그 단서를 있는 그대로 명시하더라도 구조적 교훈은 흔들리지 않는다. 기약 프리미티브를 위한 네이티브 데이터패스는 하류에서 어떤 응용이 물리적으로 실현 가능한지 자체를 바꾸어 놓는다.

![8088, 68010, TMS32010, TMS320C25에 걸친 검증된 역사적 256점 복소 FFT 실행 시간과 34개 패밀리 265개 기약 프리미티브로 구성된 주기적 스택(Periodic Stack) 인벤토리(출하된 실리콘을 보유한 33개 셀 대 미구현 하드웨어 간극 232개)를 비교하는 2패널 다이어그램.](/figures/three-body-solution/market-selection-stack-gaps.svg)

*그림 2. 왼쪽: 알고리즘이 전용 데이터패스 실리콘을 확보할 때 나타나는 `27.5×–127.9×` 플랫폼+코드 지연시간 붕괴를 보여주는 검증된 1차 `FFT` 실행 시간([35, 36, 37]). 오른쪽: 시장 선택 간극을 드러내는 정준 주기적 스택(Periodic Stack) 인벤토리(`34`개 대수적 패밀리에 걸친 `265`개 프리미티브: 점유된 실리콘 `33`개 셀 대 미구현 간극 `232`개).*

<div id="72-the-periodic-stack-and-provenance-labeled-energy-observability" class="anchor-alias" aria-hidden="true"></div>

### 7.2 주기적 스택과 출처 표기 에너지 관측 가능성

오늘날의 `GEMM` 중심 시장이 무엇을 남겨 두고 있는지 확인하기 위해, [주기적 스택(Periodic Stack)](https://compute.openie.dev/stack)(정준 기준일 `2026-04-08`)은 여섯 가지 대수적·열역학적 좌표를 따라 연산 작용들을 분류한다.

- **`34`개 대수적 패밀리**로 조직된 **`265`개의 기약 프리미티브**;
- **출하된 전용 실리콘을 보유한 `33`개 셀(`12.5%`)**: 밀집 선형대수, 표준 정수/IEEE 부동소수점 산술, 암호학적 해시, 패킷 프레이밍 주변에 고도로 밀집되어 있음;
- **`232`개의 명시적 하드웨어 간극(`87.5%`)**: 좌표 공간에서 미구현 셀이 점유된 이웃 셀 바로 옆에 자리하는 곳마다 멘델레예프식 빈 셀 예측을 뒷받침함.

모든 기판 비교의 토대에는 **엄격한 에너지 출처(provenance) 규율**이 놓인다. 생태계 내의 모든 수치는 상호 호환되지 않는 네 가지 태그 중 하나를 반드시 동반한다. 곧 `measured_j`(`TI INA3221`, `TI INA238`, `TI INA260` 같은 외부 물리 DC 레일 션트 실측치로, 서로 다른 션트 IC 간에는 절대 합산하지 않음), `reported_j`(온칩 `RAPL` 또는 `IOReport` 카운터), `est_j`(해석적 게이트/정전용량 모델 또는 몬테카를로 모델), 또는 `unmetered`(형식 증명 및 구문 수 집계)이다. 예를 들어 최근 `2026`년의 초전도 소용돌이(vortex) 메모리 연구 [38]은 연속 구동 소산을 $k_B T \ln 2$ 미만으로 실측하면서도 비트 소거 일은 수치 시뮬레이션(`150 kHz`에서 란다우어 하한의 `~5×`)으로부터 도출한다. 우리의 원장에서 이 값은 결코 `measured_j`가 아닌 *모델링 추정치*(`est_j`)로만 엄격히 기재된다. 반복 등장하는 구문 구성소가 검증된 정준 테이블이나 회로 형식을 허용하는 모든 지점에서, 결정론적 룩업([`/papers/rce-form-jepa/`](/papers/rce-form-jepa/) [39]에서 순 동적 `TI INA3221` `measured_j` `9.17 nJ`; [`/papers/formulaic-mastery-dreaming/`](/papers/formulaic-mastery-dreaming/) [40]에서 `VIN` `TI INA238` `measured_j` `28.98 nJ`)은 확률적 토큰 생성을 7자릿수(천만 배) 이상 압도하며, 생성적 추론을 오직 미지의 새로운 잔여 과업에만 엄격히 유보시킨다.

<div id="8-closing-all-three-gaps-completeness-as-a-moat" class="anchor-alias" aria-hidden="true"></div>

## 8. 세 간극의 동시 봉합: 해자로서의 완전성

두 가지 공학 원칙이 본 처방을 지배한다. 하나는 **열거보다 공식(formula over enumeration)**(매 호출마다 토큰을 재표집하는 대신 정준 불변식을 단 한 번 발견·검증한 뒤 $O(1)$로 실행하거나 룩업함 [40, 41])이고, 다른 하나는 **최소주의(minimalism)**(소리 없는 의미 손실 없이 대상 도메인을 생성하는 타입 지정 합성이 가능한 최소 직교 기저를 유지함 [23])이다.

[그림 1](#1-from-diagnosis-to-prescription)의 세 간선을 모두 닫기 위해 각 실패 모드마다 구체적인 기계 검증을 짝지운다.

1. **의도 $\leftrightarrow$ 언어 봉합:** 문맥 격리된 `EARS` 명세(`Spec` $\perp$ `Impl`)를 `7`개 기본 `SI` 차원 및 스케일 포락선 코스팬(`ucb-cospan`, 링크 시점에 단위 불일치를 포착) 및 `512 / 512` 의미적 AST 뮤턴트 사멸 도가니(crucible)와 결합하는 한편, `ucb-arrive`로 매핑되지 않은 모든 구문 구성소를 명시적 잔여 원장에 기록한다.
2. **언어 $\leftrightarrow$ 패브릭 봉합:** 합성적 `BondWord(u32)` 포트-앤-이펙트 검사(`I1` 풋프린트 준동형, `I2` 계층 국소 쓰기, `I3` 가드 지배 완전 중재, `I4` 증인 타입 지정, `I5` `BLAKE3` 정준 형식 유일성)를 5부 구성 사영 영수증 `Landed(m, L)`—계층 정밀 왕복 리프팅 $\pi_\sigma(\text{lift}_L(\text{project}_L(m))) = \pi_\sigma(\text{fp}(m))$, `CID` 일치, 언어 $L$ 내 결합 뮤턴트 사멸, `10`회 이름 변경 알파 불변성, 그리고 `M6` 에너지 출처 태그를 요구함—과 결합한다.
3. **하드웨어 $\leftrightarrow$ 수학 봉합 (경쟁적 해자로서의 완전성):** 주기적 스택(Periodic Stack)은 시장 선택 간극을 가시화한다. **상업적 인기는 기저의 완전성이 아니다**. 우리는 본 논문의 핵심 전략적 주장이자 검증 가능한 예측을 다음과 같이 천명한다. *FPGA 오버레이(`VAULT16` `LUT6` 뱅크 [41]), 오픈 파운드리 ASIC 매크로(포스트 레이아웃 `SkyWater 130 nm`까지 `14`개 타깃에 걸친 `Liquid Silicon` [42]), 결정론적 스케줄링 패브릭 전반에 걸쳐, 누락된 프리미티브 셀들을 검증 가능하고 에너지 소모가 적은 연산 가능 하드웨어로 구현하는 주체가 완료까지 소요되는 줄(J)과 하류 지연시간에서 범용 컴퓨팅 경쟁을 제패한다*. 패브릭은 이미 팔리고 있는 단일 커널의 피크 `TOPS`가 아니라, 닫힌 주기적 스택 간극 셀의 수와 검증된 완료 줄(J)을 기준으로 순위가 매겨져야 한다.

<div id="81-one-worked-turn-of-the-ratchet-on-existing-receipts" class="anchor-alias" aria-hidden="true"></div>

### 8.1 기존 영수증 위에서 실증한 래칫의 1회전

미래의 가상 수치를 지어내지 않고 정의 1을 실증하기 위해, 우리는 [`/papers/rce-form-jepa/`](/papers/rce-form-jepa/) [39], [`/papers/residual-fabric-utilization/`](/papers/residual-fabric-utilization/) [43], [`/papers/lut-adapt/`](/papers/lut-adapt/) [41]에 걸친 기존 감사 완료 산출물들을 사용하여 완결된 래칫 1회전을 추적한다.

- **패스 진입 ($s_k$):** 입력 명세가 미지의 잔여 과업으로 도착한다(NVIDIA Jetson AGX Thor의 `TI INA3221` 물리 DC 레일 션트 위에서의 콜드 `RepoFormJepa` 합성: **순 동적 `measured_j` `0.357 J`**, 총 `3.619 J`; 또는 `R5` 위의 `167.77M`개 원소 `8`-스레드 데이터플로 스케줄의 경우, `LLM` 기준선 스케줄은 `5.705×` 더 높은 `TI INA238` `measured_j`를 소모하는 한편 더 높은 점수를 받은 후보 스케줄 네 개는 공유 메모리 경쟁이나 뱅크 충돌 위험을 내포함 [43]).
- **3-인터페이스 검증:** (i) *의도–언어:* 후보 프로그램들은 식별자가 제거된 De Bruijn `Form`(Rust, Python, C 전반에서 알파 이름 변경 드리프트 `0.0`)으로 박리되어 `EARS` 입출력 프로브에 대해 검증된다. (ii) *언어–패브릭:* `ucb-fabric` R1–R5 정적 분석기가 실행 전에 위험을 내포한 고득점 스케줄 `4 / 4`개를 모두 거부한다 [43]. (iii) *하드웨어–수학:* 살아남은 검증 산출물은 `BLAKE3`로 콘텐츠 주소가 지정되어 자기회귀 토큰 공간에 머무르지 않고 상수 시간 `G0` / `VAULT16` `LUT6` `SRAM` 슬롯으로 로어링된다 [39, 41].
- **패스 퇴장 ($s_{k+1}$):** 승인 경로 위의 미검증 인터페이스 위험이 `0`으로 떨어지고(`4 / 4` 경쟁/충돌 후보 거부), 주기적 스택의 룩업/라우팅 셀이 직접 구동되며(`VAULT16` `64.00 KB` `Beneš-LUT6` `SRAM` 볼트가 결정화된 섭동 `1,464 / 1,464`개를 재현 [41]), 동일한 Jetson AGX Thor `TI INA3221` 레일에서의 반복 실행 에너지는 **순 동적 `measured_j` 기준 `0.357 J`에서 `9.17 nJ`로 하락**한다(총 `0.164 µJ`—동일 계측기 위에서 **`38.9M×` 동적 `measured_j` 절감**을 달성하며, 이때 `TI INA3221`, `TI INA238` `12.226 J` 스케줄 `measured_j`, 호스트 `RAPL` `reported_j`, 해석적 `est_j`는 엄격히 비혼합 상태로 유지됨). 이후의 모든 호출자는 이 검증된 영수증을 $O(1)$에 상속받는다. 여섯 개 반증기 전부(`TBS-F1..TBS-F6`), Felleisen [34] 매크로 표현 가능성 커널 계층화, 그리고 `selected21`/`selected23` Landauer `v3` 테이블은 `ucb-threebody`(`UCB v2.0.0 @ 26f9f2a`, [`/data/threebody-v2-0-conformance.json`](/data/threebody-v2-0-conformance.json), [가이드 실습 #23](/tutorials/?lab=lab-23-ucb-v2-0-threebody-arrive-lstar), [재현 키트 #25](/replication/#ucb-v2-0-threebody-arrive-lstar))에서 결정론적으로 실행되며, `Commons Scholar v93`(`v0.67.0 @ 3ac6b9b`, `78`개 Model Context Protocol(`MCP`) 도구, [`https://scholar.askdavidc.ai/threebody`](https://scholar.askdavidc.ai/threebody)), `JouleDB v0.40.0`(`@ 0ecbd2c`, `132`개 `MCP` 도구, `67`-포맷 `CAS`, 간결 범위 필터(`SURF` / `SuRF`), `FastLanes-1024`, `3`-테이블 `CDC` `DBSP`, `298.9 ms` `TPC`-H `SF = 1.0` 및 `1.34×` `SF = 10.0`, `20.9k TPS`에서의 `8 / 8` `PG18` `OLTP`), `MathGround v82.0.0`(`@ 741afa4`, `HMI` `10.6`, `512`개 `MCP` 도구, `1,032`개 필러, `356`개 웨이브, `81`개 게이트, `570`개 6-커널 Lean `4.36.0` 증명), 그리고 `Wateringhole v0.91.0`(`@ 320bea83`, `221`개 도구, `204`개 `MCP` 도구, `102`개 앱) 전반에 실시간으로 공개되어 있다.

<div id="9-conclusion" class="anchor-alias" aria-hidden="true"></div>

## 9. 결론

컴퓨팅의 세 주체—사람, 부호화된 이론으로서의 소프트웨어, 그리고 제약하고 선택하는 주체로서의 하드웨어—는 그들 사이의 모든 인터페이스가 명시적이고 기계 검증되며 출처 표기 줄(J) 단위로 가격이 책정될 때에만 안정된 배치를 유지한다. 이 요건은 실리콘과 수학 사이의 **시장 선택 간극**에도 정면으로 적용된다. 그곳에서는 인기 있는 단일 커널에 대한 벤더들의 집중이 `265`개 연산 프리미티브 중 `232`개를 미구현 상태로 남겨 두며 이론이 다음에 무엇을 시도할지를 조용히 편향시킨다. 기존 주류인 `GEMM` 단면만을 더 깊게 파는 대신 이러한 간극들을 닫는 것이야말로 효율적인 범용 지능을 향한 물리적 강제 함수(forcing function)이다. [Language Constellation](/constellation/)과 [주기적 스택(Periodic Stack)](https://compute.openie.dev/stack)은 순환이 한 바퀴 돌 때마다 얼마나 닫혔고 앞으로 구축해야 할 영역이 얼마나 열려 있는지를 보여주는 개방형 계측기를 제공한다.

<div id="10-open-questions-and-falsifiers" class="anchor-alias" aria-hidden="true"></div>

## 10. 미해결 질문과 반증기

여섯 개의 반증기는 모두 이를 시험하기 위해 설계된 실험 실행에 앞서 사전 고정되어 있다.

| ID | 사전 등록된 관측 사건 | 성립 시 기각되는 주장 |
|---|---|---|
| **TBS-F1** | 고정된 다체 워크로드에 대한 연속 패스 전반에서, 출처가 일치된 완료 줄(J) $J_k$도 미검증 인터페이스 가정 비율 $u(s_k)$도 감소하지 않는다 | [3절](#3-the-directed-cycle-and-the-ratchet)의 래칫 조임 모델 |
| **TBS-F2** | 결합 언어-패브릭 표현력 $E(L, f)$가 하류 결함 및 에너지 결과에 대해 자명한 기준선(원시 구문 구성소 수 $C(L)$ 단독)보다 나은 언어 순서화를 보여주지 못한다 | 진단 계측기로서의 [6.1절](#61-expressiveness-elf-capped-by-shipped-silicon) 표현력 지표 |
| **TBS-F3** | 섀넌 중복성 $R_{\text{Shannon}}(L)$도 압축 정준 DAG 대리 지표 $\widehat{R}_K(L; P)$도 원시 표면-구문 비율 $N/C$를 넘어 언어를 변별하지 못한다 | [6.3절](#63-redundancy-rl-shannon-and-kolmogorov-proxies)의 중복성 좌표 및 콜모고로프 대리 지표 |
| **TBS-F4** | 측정된 프로덕션 프로그램이 요구하는 의미 프리미티브가 소리 없는 의미 손실 없이는 `131`-구문 표면 코어 위에 표현되거나 `64`-아톰 `BondWord` 핵 위에 타입 지정될 수 없다 (`BOND-F1` / `BOND-F5`) | [5절](#5-the-constellation-as-the-map)에 진술된 현재의 `131`-구문 / `64`-아톰 기저 가설 (측정 프레임워크의 폐기가 아니라 기저의 개정을 요구함) |
| **TBS-F5** | 각 주체가 내부적으로 일관된 상태에서 다체 컴퓨팅 루프의 실증적 장애 감사를 수행했을 때, 세 인터페이스(`intent-language`, `language-fabric`, `market-selection`) 중 어디에도 귀속시킬 수 없는 체계적 장애가 발견된다 | [2절](#2-the-three-bodies-redefined) 및 [4절](#4-three-failure-modes-one-per-interface)의 삼체 인터페이스 설명 체계 |
| **TBS-F6** | 동일한 실리콘 면적/전력 예산 아래에서 주기적 스택(Periodic Stack)의 `232`개 간극 셀 중 더 큰 비율을 구현한 연산 패브릭이 밀집 행렬 곱셈만을 심화한 패브릭 대비 완료 줄(`measured_j`)이나 하류 응용 지연시간에서 측정 가능한 우위를 전혀 보이지 못한다 | [7절](#7-hardware-as-an-agent-constrains-and-selects) 및 [8절](#8-closing-all-three-gaps-completeness-as-a-moat)의 해자로서의 완전성 주장 및 처방 |

지속적인 탐구를 위해 네 가지 근본적인 미해결 질문이 이 반증기들과 함께 제시된다.

1. **전역 단계 형식 대 바닥 색인 완전성 ([연구 #35](/papers/ideal-language-derivation/)에서 다룸).** 정준 `RCE` `Form`은 모든 전이에서 정지성을 강제하며 비유계 내부 테이프 능력을 추가하지 않는 반면, 고전적 문헌은 흔히 표현력을 `1936`년 튜링 완전성($\varphi_1$)과 혼동한다. 완전성을 그 계산 바닥(computational floor) $\varphi$로 명시적으로 색인하면 그 긴장이 해소된다. 전역 `RCE` 검증 링(`G0..G4`)과 `Linux eBPF`는 유계 시간 결정 가능 하위 바닥에 거주하고, 개방형 이벤트 루프는 유한 상태 + 상호작용 바닥($\varphi_3$, 시간상으로는 비유계이나 내부 상태는 유한함)에 거주하며, 시장 선택은 `candidate L*_φ`에 대해 보정되는 비악의적 외부 채택 경계 조건으로 작용한다.
2. **소프트웨어 주체의 세분도.** `소프트웨어 = 부호화된 이론으로서의 언어`는 단일하고 깔끔한 주체인가, 아니면 실증적 실패 모드들이 결국 *선언적 언어 명세*와 *최적화 로어링 컴파일러*를 분리하는 사체(four-body) 체계로의 분할을 강제하는가?
3. **대치(imputation) 없이 직접 계산 가능한 $E(L, f)$ 및 $F(L, f)$.** 라이브러리에 은닉된 동시성/검증(구문 노드의 `< 0.5%`)과 벤치마크 간 툴체인 분산 [32]이 주어졌을 때, 대치된 행을 단 하나도 두지 않고 `240`개 프로그래밍 언어 전체에 걸쳐 $E(L, f)$와 란다우어 정규화 $F(L, f)$를 직접 계산 가능하게 만드는 최소한의 호출 해석 정적 분석 및 비특권(rootless) 하드웨어 카운터 프로토콜(물리 DC 션트와 짝지은 `perf` 명령어 계측)은 무엇인가?
4. **간극 봉합을 위한 벤더 유인 메커니즘.** 어떤 개방형 공시 제도, 벤치마크 조달 규칙, 또는 다중 프로젝트 실리콘 셔틀 경제학(`SKY130`, `SG13G2`, `GF180`, 또는 재구성 가능 `LUT6` 오버레이)이 하드웨어 벤더로 하여금 밀집 `GEMM` 타일을 한 세대 더 테이프아웃하는 것보다 `Periodic Stack` 간극 셀을 닫는 편이 상업적으로 더 저렴해지게 만드는가?

<div id="references" class="anchor-alias" aria-hidden="true"></div>

## 참고문헌

<ol data-refs>
<li>Open Interface Engineering, "The Pursuit of AGI Resolves the Three-Body Problem in Computing," 2026. <a href="/papers/three-body/">/papers/three-body/</a></li>
<li>Mars Climate Orbiter Mishap Investigation Board, <i>Phase I Report</i>, National Aeronautics and Space Administration, November 1999. <a href="https://llis.nasa.gov/llis_lib/pdf/1009464main1_0641-mr.pdf">https://llis.nasa.gov/llis_lib/pdf/1009464main1_0641-mr.pdf</a></li>
<li>J.-L. Lions et al., <i>Ariane 5: Flight 501 Failure, Report by the Inquiry Board</i>, Paris, 19 July 1996. <a href="https://esamultimedia.esa.int/docs/esa-x-1819eng.pdf">https://esamultimedia.esa.int/docs/esa-x-1819eng.pdf</a></li>
<li>H. Wright, "Hyrum's Law," in T. Winters, T. Manshreck, and H. Wright (eds.), <i>Software Engineering at Google</i>, O'Reilly, 2020, ch. 1 and ch. 8. <a href="https://www.hyrumslaw.com/">https://www.hyrumslaw.com/</a></li>
<li>J. Spolsky, "The Law of Leaky Abstractions," <i>Joel on Software</i>, 11 November 2002. <a href="https://www.joelonsoftware.com/2002/11/11/the-law-of-leaky-abstractions/">https://www.joelonsoftware.com/2002/11/11/the-law-of-leaky-abstractions/</a></li>
<li>P. Zave and M. Jackson, "Four dark corners of requirements engineering," <i>ACM Transactions on Software Engineering and Methodology</i> 6(1), pp. 1–30, 1997. doi:<a href="https://doi.org/10.1145/237432.237434">10.1145/237432.237434</a></li>
<li>M. E. Conway, "How do committees invent?," <i>Datamation</i> 14(4), pp. 28–31, April 1968.</li>
<li>D. L. Parnas, "On the criteria to be used in decomposing systems into modules," <i>Communications of the ACM</i> 15(12), pp. 1053–1058, 1972. doi:<a href="https://doi.org/10.1145/361598.361623">10.1145/361598.361623</a></li>
<li>H. Poincaré, "Sur le problème des trois corps et les équations de la dynamique," <i>Acta Mathematica</i> 13, pp. 1–270, 1890.</li>
<li>J. Barrow-Green, <i>Poincaré and the Three Body Problem</i>, History of Mathematics, vol. 11, American Mathematical Society, 1997.</li>
<li>S. Hooker, "The hardware lottery," <i>Communications of the ACM</i> 64(12), pp. 58–65, 2021. doi:<a href="https://doi.org/10.1145/3467017">10.1145/3467017</a></li>
<li>C. E. Shannon, "A mathematical theory of communication," <i>Bell System Technical Journal</i> 27(3), pp. 379–423 and 27(4), pp. 623–656, 1948. doi:<a href="https://doi.org/10.1002/j.1538-7305.1948.tb01338.x">10.1002/j.1538-7305.1948.tb01338.x</a></li>
<li>R. Landauer, "Irreversibility and heat generation in the computing process," <i>IBM Journal of Research and Development</i> 5(3), pp. 183–191, 1961. doi:<a href="https://doi.org/10.1147/rd.53.0183">10.1147/rd.53.0183</a></li>
<li>A. Bérut, A. Arakelyan, A. Petrosyan, S. Ciliberto, R. Dillenschneider, and E. Lutz, "Experimental verification of Landauer's principle linking information and thermodynamics," <i>Nature</i> 483, pp. 187–189, 2012. doi:<a href="https://doi.org/10.1038/nature10872">10.1038/nature10872</a></li>
<li>Open Interface Engineering, "The Communication Tool Avalanche: Biophysical Thresholds, Attested Multi-Agent Orchestration, and Physical Shunt Telemetry," 2026 (45 Lean 4.36.0 theorems in <code>openie-research-experiments/communication-avalanche/{QuorumRatchet,OrchestrationFlow,EnzymaticSynthesis}.lean</code>). <a href="/papers/communication-avalanche/">/papers/communication-avalanche/</a></li>
<li>Open Interface Engineering, "Reality Code Engine (RCE): Deterministic Total Step Forms and Verified Replay," 2026. <a href="/papers/rce/">/papers/rce/</a></li>
<li>S. Legg and M. Hutter, "Universal intelligence: A definition of machine intelligence," <i>Minds and Machines</i> 17(4), pp. 391–444, 2007. doi:<a href="https://doi.org/10.1007/s11023-007-9079-x">10.1007/s11023-007-9079-x</a></li>
<li>M. R. Morris et al., "Position: Levels of AGI for operationalizing progress on the path to AGI," <i>Proceedings of the 41st International Conference on Machine Learning</i>, PMLR 235, 2024. <a href="https://arxiv.org/abs/2311.02462">https://arxiv.org/abs/2311.02462</a></li>
<li>RISC-V International, <i>The RISC-V Instruction Set Manual, Volume I: Unprivileged Architecture</i>, ratified specification, 2024. <a href="https://riscv.org/technical/specifications/">https://riscv.org/technical/specifications/</a></li>
<li>M. McLoughlin, A. Sheng, C. Fallin, B. Parno, F. Brown, and A. VanHattum, "Scaling instruction-selection verification against authoritative ISA semantics," <i>Proceedings of the ACM on Programming Languages</i> 9(OOPSLA2), Article 418, pp. 4064–4090, 2025. doi:<a href="https://doi.org/10.1145/3764383">10.1145/3764383</a></li>
<li>A. Cockburn, "Hexagonal architecture," Alistair Cockburn practitioner article, 2005. <a href="https://alistair.cockburn.us/hexagonal-architecture/">https://alistair.cockburn.us/hexagonal-architecture/</a></li>
<li>S. Nanz and C. A. Furia, "A comparative study of programming languages in Rosetta Code," <i>Proceedings of the 37th International Conference on Software Engineering (ICSE)</i>, pp. 778–788, 2015. <a href="https://arxiv.org/abs/1409.0252">https://arxiv.org/abs/1409.0252</a></li>
<li>Open Interface Engineering, "The Universal Coding Basis: An Orthogonal 64-Element Computational Nucleus and Deterministic Design Gate for Software Automation (<code>UCB v2.0.0 @ 26f9f2a</code>, <code>24</code> <code>#![no_std]</code> crates, <code>350</code> measured grammars, <code>ucb-arrive</code> <code>BondWord(u32)</code>, and <code>ucb-threebody</code> <code>selected23</code>)," 2026. <a href="/papers/universal-coding-basis/">/papers/universal-coding-basis/</a> · <a href="/papers/ideal-language-derivation/">/papers/ideal-language-derivation/</a> · <a href="/tutorials/?lab=lab-23-ucb-v2-0-threebody-arrive-lstar">Guided Lab #23</a> · <a href="/replication/#ucb-v2-0-threebody-arrive-lstar">Replication Kit #25</a> · <a href="https://scholar.askdavidc.ai/threebody">https://scholar.askdavidc.ai/threebody</a></li>
<li>R. Turner and A. H. Eden, "Towards a programming language ontology," in G. Dodig-Crnkovic and S. Stuart (eds.), <i>Computation, Information, Cognition: The Nexus and the Liminal</i>, Cambridge Scholars Publishing, pp. 147–159, 2007. <a href="https://eden-study.org/pubs/2007ontology/">https://eden-study.org/pubs/2007ontology/</a></li>
<li>A. H. Eden and R. Turner, "Problems in the ontology of computer programs," <i>Applied Ontology</i> 2(1), pp. 13–36, 2007. doi:<a href="https://doi.org/10.3233/APO-2007-026">10.3233/APO-2007-026</a></li>
<li>G. D. Plotkin, "A structural approach to operational semantics," <i>The Journal of Logic and Algebraic Programming</i> 60–61, pp. 17–139, 2004 (original Aarhus technical report DAIMI FN-19, 1981). doi:<a href="https://doi.org/10.1016/j.jlap.2004.05.001">10.1016/j.jlap.2004.05.001</a></li>
<li>A. J. Bernstein, "Analysis of programs for parallel processing," <i>IEEE Transactions on Electronic Computers</i> EC-15(5), pp. 757–763, 1966. doi:<a href="https://doi.org/10.1109/PGEC.1966.264565">10.1109/PGEC.1966.264565</a></li>
<li>S. Dago and L. Bellon, "Shifting erasure cost below the Landauer bound with a demon-biased thermal bath," <i>Physical Review Letters</i> 137(14), 147101, 2026. doi:<a href="https://doi.org/10.1103/rw6w-bskc">10.1103/rw6w-bskc</a></li>
<li>T. Shimizu, K. Chida, G. Yamahata, and K. Nishiguchi, "Thermodynamic constraints in dynamic random-access memory cells: Experimental verification of energy efficiency limits in information erasure," <i>Physical Review Letters</i> 136(11), 117103, 2026. doi:<a href="https://doi.org/10.1103/1sgm-dhys">10.1103/1sgm-dhys</a></li>
<li>R. Pereira, M. Couto, F. Ribeiro, R. Rua, J. Cunha, J. P. Fernandes, and J. Saraiva, "Ranking programming languages by energy efficiency," <i>Science of Computer Programming</i> 205, 102609, 2021. doi:<a href="https://doi.org/10.1016/j.scico.2021.102609">10.1016/j.scico.2021.102609</a></li>
<li>P. J. Fleming and J. J. Wallace, "How not to lie with statistics: The correct way to summarize benchmark results," <i>Communications of the ACM</i> 29(3), pp. 218–221, 1986. doi:<a href="https://doi.org/10.1145/5666.5673">10.1145/5666.5673</a></li>
<li>N. van Kempen, H. Kwon, D. T. Nguyen, and E. D. Berger, "It's not easy being green: On the energy efficiency of programming languages," <i>Proceedings of the IEEE/ACM International Conference on Automated Software Engineering (ASE)</i>, 2025. doi:<a href="https://doi.org/10.1109/ASE63991.2025.00131">10.1109/ASE63991.2025.00131</a></li>
<li>C. Böhm and G. Jacopini, "Flow diagrams, Turing machines and languages with only two formation rules," <i>Communications of the ACM</i> 9(5), pp. 366–371, 1966. doi:<a href="https://doi.org/10.1145/355592.365646">10.1145/355592.365646</a></li>
<li>M. Felleisen, "On the expressive power of programming languages," <i>Science of Computer Programming</i> 17(1–3), pp. 35–75, 1991. doi:<a href="https://doi.org/10.1016/0167-6423(91)90036-W">10.1016/0167-6423(91)90036-W</a></li>
<li>J. A. S. Angus and M. T. Whitaker, "Parameter extraction using the Winograd Fourier transform," <i>Proceedings of the European Conference on Speech Technology (ECST)</i>, Edinburgh, pp. 1144–1147, 1987. doi:<a href="https://doi.org/10.21437/ECST.1987-59">10.21437/ECST.1987-59</a></li>
<li>R. H. Cushman, "EDN product showcase: ICs and semiconductors," <i>EDN</i>, 16 July 1982 (online publisher reprint; print page unverified). <a href="https://www.edn.com/edn-product-showcase-ics-and-semiconductors/">https://www.edn.com/edn-product-showcase-ics-and-semiconductors/</a></li>
<li>Texas Instruments, <i>TMS320 Family Development Support Reference Guide (SPRU011)</i>, Table 2-3, p. 2-13, 1986. <a href="https://bitsavers.org/components/ti/TMS320xx/tools/TI_TMS320_Development_Support_Reference_Guide_1986.pdf">https://bitsavers.org/components/ti/TMS320xx/tools/TI_TMS320_Development_Support_Reference_Guide_1986.pdf</a></li>
<li>N. Fridman, I. Keren, A. Noah, Y. Zur, M. E. Huber, N. Katz, R. Willa, H. Steinberg, and Y. Anahory, "Approaching Landauer's limit in a single superconducting vortex memory bit," <i>Nature Communications</i> 17, 11101, 2026. doi:<a href="https://doi.org/10.1038/s41467-026-77988-x">10.1038/s41467-026-77988-x</a></li>
<li>Open Interface Engineering, "FormJEPA: Non-Collapse Canonical Program World Models, Federated Training, and Closed-Loop Actuator Verification," 2026. <a href="/papers/rce-form-jepa/">/papers/rce-form-jepa/</a></li>
<li>Open Interface Engineering, "Formulaic Mastery and Code + Simulation Dreaming: Why a World Model Is Still Not a Formula," 2026. <a href="/papers/formulaic-mastery-dreaming/">/papers/formulaic-mastery-dreaming/</a></li>
<li>Open Interface Engineering, "Downward Compilation of Admitted Intelligence into Lookup Tables and Reconfigurable Logic (lut-adapt)," 2026. <a href="/papers/lut-adapt/">/papers/lut-adapt/</a></li>
<li>Open Interface Engineering, "Liquid Silicon: Bit-Exact Portable Hardware Lowering Across Open Foundries and Reconfigurable Fabrics," 2026. <a href="/papers/liquid-silicon/">/papers/liquid-silicon/</a></li>
<li>Open Interface Engineering, "After the Language-to-Machine Mapping Closes: Residual Fabric Utilization, Gear-Leakage Accounting, and Workload Break-Even Falsifiers," 2026. <a href="/papers/residual-fabric-utilization/">/papers/residual-fabric-utilization/</a></li>
</ol>
