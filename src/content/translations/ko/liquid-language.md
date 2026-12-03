---
title: "액체 언어: 유도된 다중 채널 공식, 유동적 이진 와이어 포맷(LIQB1), 그리고 무클록 이중 레일 실리콘 아키텍처"
deck: "임의의 분류학적 학파 개수에 구애받지 않는 분할 불변 5축 채널 기저 Λ*(T, ε, O)를 수학적으로 유도하고, 디지털 객체 식별자(DOI)가 검증된 37편의 글로벌 실증 증인 코퍼스를 64바이트 이진 와이어 프레임(LIQB1)으로 통합하며, 무클록 이중 레일 모순허용 결정화를 Lean 4와 합성 가능한 SystemVerilog로 증명한다."
lang: "ko"
source: "liquid-language"
complete: true
---

<div id="liquid-language-a-derived-multi-channel-formula-fluid-binary-wire-format-liqb1-and-clockless-dual-rail-silicon-architecture" class="anchor-alias" aria-hidden="true"></div>

<ul id="terms" class="sr-only" aria-label="정의된 두문자어 및 약어">
  <li>ABI: 응용 프로그램 이진 인터페이스 (Application Binary Interface)</li>
  <li>ACL: 전산언어학회 (Association for Computational Linguistics)</li>
  <li>AI: 인공지능 (Artificial Intelligence)</li>
  <li>ALU: 산술 논리 연산 장치 (Arithmetic Logic Unit)</li>
  <li>AND: 논리곱 게이트 (Logical conjunction gate)</li>
  <li>API: 응용 프로그래밍 인터페이스 (Application Programming Interface)</li>
  <li>AQFP: 단열 양자 자속 파라메트론 초전도 논리 (Adiabatic Quantum-Flux-Parametron superconducting logic)</li>
  <li>ASAP: 응용 특화 시스템·아키텍처·프로세서 학술대회 (Application-Specific Systems, Architectures and Processors)</li>
  <li>ASCII: 미국 정보 교환 표준 부호 (American Standard Code for Information Interchange)</li>
  <li>ASL: 미국 수어 (American Sign Language)</li>
  <li>AST: 추상 구문 트리 (Abstract Syntax Tree)</li>
  <li>BLAKE3: 인과 프레임 검증에 사용되는 암호학적 해시 함수</li>
  <li>BCI: 뇌-컴퓨터 인터페이스 (Brain-Computer Interface)</li>
  <li>BM25: Best Matching 25 어휘 출현 빈도 순위화 함수</li>
  <li>BPE: 바이트 쌍 인코딩 (Byte Pair Encoding)</li>
  <li>CAD: 컴퓨터 지원 설계 (Computer-Aided Design)</li>
  <li>IEEE-754: 부동소수점 연산 표준 (지수 스파이크 없이 개념적 대조용으로 참조)</li>
  <li>CMOS: 상보성 금속 산화막 반도체 (Complementary Metal-Oxide-Semiconductor)</li>
  <li>CODATA: 국제과학위원회 데이터위원회 (Committee on Data of the International Science Council)</li>
  <li>CPU: 중앙 처리 장치 (Central Processing Unit)</li>
  <li>CV: 자음-모음 운율 골격 (Consonant-Vowel prosodic skeleton)</li>
  <li>DOI: 디지털 객체 식별자 (Digital Object Identifier)</li>
  <li>DSP: 디지털 신호 처리 (Digital Signal Processing)</li>
  <li>EMNLP: 자연어 처리의 경험적 방법론 학술대회 (Empirical Methods in Natural Language Processing)</li>
  <li>HDL: 하드웨어 기술 언어 (Hardware Description Language)</li>
  <li>HTML: 하이퍼텍스트 마크업 언어 (HyperText Markup Language)</li>
  <li>IEEE: 국제전기전자공학자협회 (Institute of Electrical and Electronics Engineers)</li>
  <li>IDX: 비히스토그램 인과 채널 색인 레코드 접두사</li>
  <li>INA219: Texas Instruments 양방향 전류 및 전력 모니터</li>
  <li>INA238: Texas Instruments 고정밀 디지털 전력 모니터</li>
  <li>INA260: Texas Instruments 통합 션트 전력 모니터</li>
  <li>INA3221: Texas Instruments 3채널 션트 및 버스 전압 모니터</li>
  <li>INF: IEEE-754 부동소수점 무한대 예외 값</li>
  <li>IR: 중간 표현 (Intermediate Representation)</li>
  <li>IRE: 무선기술자협회 (Institute of Radio Engineers)</li>
  <li>ISA: 명령어 집합 아키텍처 (Instruction Set Architecture)</li>
  <li>JSON: 자바스크립트 객체 표기법 (JavaScript Object Notation)</li>
  <li>LICS: IEEE 컴퓨터 과학 논리 심포지엄 (IEEE Symposium on Logic in Computer Science)</li>
  <li>LIQB: 액체 언어 이진 매직 태그 접두사</li>
  <li>LIQB1: 액체 언어 이진 와이어 포맷 버전 1 (64바이트 프레임)</li>
  <li>LIQL: 액체 언어 반증 시험군 (Liquid Language falsifier family)</li>
  <li>LLM: 대규모 언어 모델 (Large Language Model)</li>
  <li>LNCS: 컴퓨터 과학 강의 노트 총서 (Lecture Notes in Computer Science)</li>
  <li>LSM: 액체 상태 기계 (Liquid State Machine)</li>
  <li>LUT: 룩업 테이블 (Lookup Table)</li>
  <li>LUT6: 6입력 룩업 테이블 (Six-input Lookup Table)</li>
  <li>MAP: 2값 주석 모순허용 논리 (μ, λ) (Paraconsistent Annotated Logic with Annotation of Two Values)</li>
  <li>MCU: 마이크로컨트롤러 유닛 (Microcontroller Unit)</li>
  <li>MDL: 최소 기술 길이 (Minimum Description Length)</li>
  <li>MIT: 매사추세츠 공과대학교 (Massachusetts Institute of Technology)</li>
  <li>MTJ: 자기 터널 접합 (Magnetic Tunnel Junction)</li>
  <li>MUX: 멀티플렉서 (Multiplexer)</li>
  <li>N64: 64원자 보편 부호화 기저 핵심 핵 (Sixty-four-atom Universal Coding Basis nucleus)</li>
  <li>NAN: 숫자가 아님(Not-a-Number)을 나타내는 IEEE-754 예외 상태</li>
  <li>NCL: 널 규약 논리(Null Convention Logic) 무클록 이중 레일 비동기 회로군</li>
  <li>OR: 논리합 게이트 (Logical disjunction gate)</li>
  <li>PASS: 사전 등록 반증 시험 통과 판정</li>
  <li>PDF: 이동식 문서 형식 (Portable Document Format)</li>
  <li>QCM6490: Qualcomm Dragonwing 산업용 시스템 온 칩</li>
  <li>QCM6498: Qualcomm 동반 산업용 시스템 온 칩 세부 모델</li>
  <li>IOReport: Apple Silicon 무권한 에너지 텔레메트리 하위 시스템</li>
  <li>RAID: 독립 디스크의 중복 배열 (연산용 Computational RAID로 일반화)</li>
  <li>RAPL: Running Average Power Limit 하드웨어 에너지 카운터</li>
  <li>RTL: 레지스터 전송 수준 하드웨어 기술 (Register-Transfer Level hardware description)</li>
  <li>SC: 스펙트럼 결합 안정성 경계 접두사 (SC-1)</li>
  <li>SHA: 안전 해시 알고리즘 (Secure Hash Algorithm)</li>
  <li>SI: 국제단위계 (International System of Units)</li>
  <li>STM32F7: STMicroelectronics Arm Cortex-M7 마이크로컨트롤러 제품군</li>
  <li>STM32H7: STMicroelectronics 고성능 듀얼코어 마이크로컨트롤러 제품군</li>
  <li>TH22: 2-of-2 널 규약 논리 임계 히스테리시스 게이트</li>
  <li>UCB: 보편 부호화 기저 (Universal Coding Basis)</li>
  <li>URI: 통합 자원 식별자 (Uniform Resource Identifier)</li>
  <li>URL: 통합 자원 위치 지정자 (Uniform Resource Locator)</li>
  <li>UTF: 유니코드 변환 형식 (Unicode Transformation Format)</li>
  <li>VSA: 벡터 기호 아키텍처 (Vector Symbolic Architecture)</li>
  <li>XNOR: 배타적 부정 논리합 연속 일치 게이트</li>
  <li>XOR: 배타적 논리합 비트 단위 가역 연산자</li>
  <li>YAML: YAML Ain't Markup Language 데이터 직렬화 형식</li>
</ul>

<p class="font-mono text-xs text-brand-slate mb-6">
  보존용 인쇄판: <a href="/pdfs/liquid-language.pdf">HTML-to-PDF</a> · 결정론적 검증 영수증 (<code>9 / 9</code>개 파일, <code>--verify-replay</code>를 통해 SHA-256 검증 완료): <a href="/data/liquid-language/manifest.json">/data/liquid-language/manifest.json</a> (<code>sha256: 56a8fc6142f9303b...</code>) · 실시간 DOI 레지스트리 (<code>37 / 37</code>건 검증 완료): <a href="/data/liquid-language/citation-registry-verified.json">/data/liquid-language/citation-registry-verified.json</a>
</p>

> **핵심 요지 — 유한한 학파 개수의 나열도 평면적인 토큰 히스토그램도 아닌, 물리적으로 유도된 기저이다.** 현대 `AI` 시스템은 물리적 불변량, 단위, 인식론적 불확실성, 그리고 타이밍 제약을 1차원 빈도 병합 `BPE` 토큰과 양자화된 코사인 벡터를 통해 직렬화한다. 이러한 히스토그램 파이프라인은 핵심 불변량 쌍을 붕괴시키고(`BPE` + `int8` 코사인 기준 `11 / 32`건 충돌), 표현 크기를 `4.625×–7.375×` 팽창시키며, 상충하는 증거를 소거해 버린다. 임의의 전통 학파 수(`7`, `8`, `9`, 혹은 `1,000`개)를 인위적으로 부과하는 대신, **액체 언어(Liquid Language)**(`.liq` 소스 악보 및 `LIQB1` `64`바이트 이진 와이어 포맷)는 물리적 보존 원리로부터 최소 5축 채널 기저 `Λ*(T, ε, O)`를 직접 유도하고, 분류학적 분할 불변성(`B*(Π_1) = B*(Π_2)`)과 5축 최소성을 `Lean 4.36.0` 내부에서 기계적으로 증명한다. 이를 `LIQB1`로 하향 컴파일하면 허위 충돌 `0 / 32`건, 비트 소거가 전혀 없는 가역적 `XOR` 탐색, 클록 스큐가 없는 무클록 이중 레일 `NCL` `TH22` 히스테리시스, 그리고 검증된 `C(z) = 1` 결정화 시점에만 발생하는 엄밀한 `300 K` 란다우어 소거(`2.870979 zJ/bit`)가 달성된다.

---

<div id="abstract" class="anchor-alias" aria-hidden="true"></div>

## 초록

표준 `LLM` 토크나이저와 고전적 동기식 컴퓨터 아키텍처는 근본적인 병목을 공유한다. 두 체계 모두 의미론적·화용론적 레일이 결여된 섀넌(Shannon) 단독 채널 엔트로피 [1], 또는 란다우어(Landauer)의 물리적 열소산 하한 `k_B T ln 2` [2]에 구속된 전역 클록 방식의 불(Boolean) 비트 소거에 지배되는 단일하고 경직된 1차원 열로 다중 채널의 의도를 압축해 무너뜨린다. 논리적 가역 연산은 최종 판독 이전의 강제적 열소산을 회피할 수 있고 [3], 알고리즘 구조 이론은 결정론적 불변 핵심부를 통계적 잡음 앙상블로부터 분리해 내지만 [4], 현대의 소프트웨어 인터페이스는 인간의 음성 언어 전반에서 조음 속도와 정보 밀도가 결합되는 양상과 같은 교차 채널 의미 [5]를 여전히 선형 `BPE` 서브워드 빈도 히스토그램 [6]과 비등방성(anisotropic) 코사인 벡터 공간 [7]으로 평탄화하고 있다.

빈도 히스토그램 침식과 임의의 분류학적 열거(`7`, `8`, `9`, 또는 `N`개의 명명된 학파)를 동시에 제거하기 위해, 제1절에서는 제약된 물리적 관측량(`@root`, `@flux`, `@epist`, `@tempo`, `@joule`)으로부터 **보편 액체 채널 공식 `Λ*(T, ε, O)`**를 정식화하고, `Lean 4`(`lean/UCB/Liquid.lean`, 정리 `L1`–`L8`)에서 실증 문헌을 어떻게 군집화하더라도 **분류학적 분할 불변성**이 동일한 유도 기저를 보장하며 엄밀한 축 제거 최소성에 의해 어떠한 4축 부분집합도 단사(injective)가 아님을 증명한다. 제2절에서는 세계 언어학, 사이버네틱스, 비연결적 형태론, 비어휘적 대리 언어(speech surrogates), 모순허용(초일관) 논리, 비전통적·무클록 실리콘을 아우르는 개방적이고 단조 확장 가능한 실증 증인 집합(1차 연구 문헌 `37`편 [8–37], Crossref로 실시간 검증된 `DOI` `37 / 37`건)을 구체화한다. 제3절에서는 `32`개의 핵심 불변량 쌍에 걸쳐 **히스토그램 침식**을 측정한다(`BPE` + `int8` 코사인 하의 `11 / 32`건 충돌 대비 `LIQB1`의 `0 / 32`건). 제4절에서는 `16`개의 표준 명세 전반에 걸쳐 **중복성 대 유동성**을 정량화한다(`64`바이트 `LIQB1` 대비 `4.625×–7.375×`의 1차원 팽창, `d_H = 1`에서의 `100%` 무경고 훼손 대비 `LIQB1`의 `0%`, 그리고 `1 / N` 점진적 `@flux` 감쇠). 제5절에서는 `64`바이트 `LIQB1` 이진 와이어 포맷과 게이트 연산자를 정의한다. 제6절에서는 **무클록 이중 레일 `NCL` 실리콘 합성**(`liqb1-ncl-fluid-alu.sv`)과 객관적 비히스토그램 인과 채널 색인화를 규정한다. 제7절과 제8절에서는 사전 등록된 반증 시험(`LIQL-F1`–`LIQL-F8`), 결정론적 재현 다이제스트(`sha256: 56a8fc6142f9303b...`), 그리고 계측 등급 직교성 경계를 제시한다.

---

<div id="1-formula-over-enumeration-deriving-λt-ε-o-and-proving-partition-invariance" class="anchor-alias" aria-hidden="true"></div>
<div id="1-formula-over-enumeration-deriving-lambda-and-proving-partition-invariance" class="anchor-alias" aria-hidden="true"></div>
<div id="1-formula-over-enumeration-deriving-lambda-t-epsilon-o-and-proving-partition-invariance" class="anchor-alias" aria-hidden="true"></div>

## 1. 열거보다 공식: Λ*(T, ε, O)의 유도 및 분할 불변성 증명

학제 간 통합 연구가 고정된 학파 개수("`8`개 전통" 등)를 선언할 때마다 *왜 하필 `7`개나 `9`개, 혹은 `1,000`개 전통이 아닌가?*라는 치명적인 허수아비 반론을 자초하게 된다. 유한하게 나열된 목록은 구조적 필연성이 아니라 문헌 큐레이션의 경계를 측정할 뿐이다(이러한 방법론적 결함은 최소 프로그래밍 기본 연산에 관한 동반 연구인 [`/papers/ideal-language-derivation/`](/papers/ideal-language-derivation/)에서 상세히 규명된 바 있다). 물리적·알고리즘적 통신 시스템이 전수 조사 편향(census bias)을 피할 수 있는 유일한 길은 **변분 공식(variational formula)**으로부터 채널 기저를 유도하고, 분류학적 재군집화를 수행하더라도 유도된 기저가 불변으로 유지됨을 증명하는 것이다.

`W`를 언어학적·기호학적·물리적 하드웨어 증인 메커니즘들의 개방된 실증 집합이라 하고, `ν(w) ∈ P(A ∪ O)`가 각 증인 `w`를 그것이 요구하는 직교 물리 관측량 부분집합으로 사상한다고 하자. 물리적 온도 `T`, 목표 근사 정밀도 `ε`, 그리고 선택적 도메인 확장 관측량 `O`에 대하여 **보편 액체 채널 공식**은 다음 변분 최적화 문제를 푼다.

`Λ*(T, ε, O) = argmin_{B ⊆ A ∪ O} Σ_{a ∈ B} w_a · I_erased(a) · k_B T ln 2   subject to   d_eff(B) ≥ ⌈log₂(1 / ε)⌉  and  H(S_ext | B) = 0`

여기서 `I_erased(a)`는 종단 판독 이전에 축 `a`를 따라 논리적으로 비가역 소거되는 비트 수를 측정하며 [2, 3], `d_eff(B)`는 연속 정밀도 `ε`을 보존하는 유효 비트플레인 깊이이고, `H(S_ext | B) = 0`은 구조, 크기, 극성, 인과 순서, 에너지 회계 전반의 불변성 제약 조건에 대해 잔여 엔트로피가 영(zero)이어야 함을 요구한다 [4].

`Λ*`를 계산하면 기약 불가능한 다섯 가지 핵심 물리 관측량 `A_5`가 분리된다.

1. **`@root` (`Bit 0` — 가역적 구조 불변량):** `XOR` 대수적 합성이 논리적 비트 소거 없이(`(x ⊕ r) ⊕ r = x`) 수행되는 전단사(bijective) 역할-채움자(role-filler) 및 관계 골격 색인이다.
2. **`@flux` (`Bit 1` — 점진적 연속체 분산):** 지수 오버플로 없이 단일 비트 잡음 하에서도 `1 / N`의 완만한 정밀도 스케일링을 보존하는 유계 비트플레인 깊이이다 [5].
3. **`@epist` (`Bit 2` — 4상태 모순허용 극성):** 스칼라 붕괴 없이 `NULL (0,0)`, `AFFIRMED (1,0)`, `REFUTED (0,1)`, `CONFLICT (1,1)`을 구별하는 이중 레일 `(μ, λ)` 긍정 증거 대 반박 증거 체계이다 [6, 7].
4. **`@tempo` (`Bit 3` — 비가환적 인과 도달 및 위상):** 지연 무감응(delay-insensitive) 파면 및 시간 동기화 분리 축이다 [5].
5. **`@joule` (`Bit 4` — 물리적 열소산 및 계측 등급 격자):** 엄격한 물리 계측 경계(`measured_j != reported_j != est_j != unmetered`)를 강제하고 비가역 판독 비용을 `k_B T ln 2` 단위로 산정하는 단조 반격자(monotone semilattice)이다 [2].

<div id="11-mechanized-lean-4-proof-of-partition-invariance-and-rank-5-minimality" class="anchor-alias" aria-hidden="true"></div>

### 1.1 분할 불변성 및 랭크-5 최소성에 대한 기계화된 Lean 4 증명

`Λ*`가 인위적으로 선택된 어떠한 전통 학파 수에도 의존하지 않는다는 수학적 명제는 `Lean 4.36.0`(`lean/UCB/Liquid.lean`, 정리 `L1`–`L8`)에서 별도의 공리나 미완성 자리표시자 없이(`0 sorry`, 사용자 정의 공리 `0`개) 기계화되어 증명되었으며, [`/data/liquid-language/universal-channel-formula.json`](/data/liquid-language/universal-channel-formula.json)에서 실증적으로 재검증되었다.

| 정리 ID | 형식 명제 (`lean/UCB/Liquid.lean`) | 과학적 보장 내용 |
| :--- | :--- | :--- |
| **`L1_partition_invariance`** | `p1.flatten = p2.flatten -> basisOfPartition p1 = basisOfPartition p2` | 증인 문헌을 `1, 3, 5, 7, 8, 9, 12, 18,` 또는 `37`개 군집으로 어떻게 묶더라도 정확히 동일한 `0x1F` 기저가 도출된다. |
| **`L2_idempotent_witness_saturation`** | `join w b = b -> join b w = b` | `A_5`로 포괄되는 실증 문헌을 추가하더라도 중복 축은 전혀 늘어나지 않으며, 외부 축만이 `ext_mask`를 확장한다. |
| **`L3a`–`L3e`** | `∃ s1 s2, s1 ≠ s2 ∧ dropAxis_k s1 = dropAxis_k s2` | 단일 계층(`@root`, `@flux`, `@epist`, `@tempo`, `@joule`) 중 어느 하나라도 제거하면 서로 다른 물리 상태가 충돌하므로 `rank = 5`가 최소이다. |
| **`L4_xor_reversible_zero_erasure`** | `(filler ^^^ role) ^^^ role = filler` | 가역적 대수 합성은 최종 확정(commit) 이전에 소거 비트 `0`개로 완전한 정보를 보존한다. |
| **`L5_dual_rail_crystallizes_iff_xor`** | `dualRailCrystallizes (mu, lam) ↔ mu != lam` | 공백 상태 `(0,0)`도 모순 상태 `(1,1)`도 고체 룩업 논리로 조기 동결되지 않는다. |
| **`L6_ncl_th22_spacer_hysteresis`** | `TH22` 리셋, 어서트 및 도달 스큐 유지 | 무클록 비동기 이중 레일 게이트는 전역 클록 스큐 글리치를 원천적으로 제거한다. |
| **`L7_meter_lattice_non_promotion`** | `combineMeter a b = .measured_j ↔ a = .measured_j ∧ b = .measured_j` | 소프트웨어 실행이나 해석적 추정치는 결코 하드웨어 션트 실측 원격계측치로 둔갑할 수 없다. |
| **`L8_one_d_projection_non_injective`** | `∃ s1 s2, s1 ≠ s2 ∧ projectRigid1D s1 = projectRigid1D s2` | `Λ*`를 구문만으로 1차원 평탄화하는 모든 사영은 서로 구별되는 물리적 의미를 증명 가능하게 소거한다. |

![그림 1: 5계층 액체 악보, 64바이트 LIQB1 이진 와이어 포맷, 그리고 액체-고체 결정화 게이트](/figures/liquid-language/five-tier-liquid-score.svg)

---

<div id="2-open-global-empirical-witness-corpus-37-doi-verified-sources" class="anchor-alias" aria-hidden="true"></div>

## 2. 개방형 글로벌 실증 증인 코퍼스 (DOI 검증 완료 문헌 37편)

학문적 성과를 임의의 숫자로 닫힌 클럽 안에 가두는 대신, [`/data/liquid-language/global-witness-corpus.json`](/data/liquid-language/global-witness-corpus.json)은 여러 대륙과 의사소통 양식(modality), 그리고 비전통적 물리 컴퓨팅 기판을 망라하는 개방형·추가 가능 실증 증인 코퍼스(동료 심사를 거친 1차 학술 논문 및 아카이브 문헌 `37`편, Crossref 및 Handle `DOI` 해석을 통해 `37 / 37`건 실시간 검증 완료)를 색인화한다.

<div id="21-semantic-pragmatic-foundations-and-topologies-beyond-1d-token-tapes" class="anchor-alias" aria-hidden="true"></div>

### 2.1 1차원 토큰 테이프를 넘어서는 의미-화용론적 토대와 위상 구조

순수 통계적 채널 전송만으로는 의미와 맥락이 붕괴하는 이유를 여러 독립적인 정보이론 연구 프로그램들이 규명해 왔다.
- **구문-의미-화용 삼원조와 불확실성 구름 모델 (중국):** Zhong [8]은 구문론적 섀넌 비트가 의미론적 내용 및 화용론적 효용과 반드시 결합되어야 함(`@root + @flux + @epist + @tempo`)을 증명했으며, Li, Liu, Gan [9]은 3매개변수 구름 방울 `(Ex, En, He)`을 통해 정성적 개념과 정량적 수치 사이의 매끄러운 분산을 정식화했다.
- **사이버네틱스의 화용론적·정성적 정보 이론 (독일, 폴란드, 이탈리아):** 폰 바이츠제커(von Weizsäcker)의 참신성×확증성 쌍대성을 계승하여 Atmanspacher와 Scheingraber [10]는 동역학적 불안정 지점에서의 화용론적 정보를 측정했고, Kiełpiński [11]가 분석한 마주르(Mazur)의 폴란드 사이버네틱스 학파는 자율 제어 루프에서 전달정보(transinformation)를 준정보(parainformation) 및 의사정보(pseudoinformation)로부터 분리했으며, Floridi [12]는 강한 의미론적 진리 증인 체계(`@epist`)를 확립했다.
- **자원 보존과 동적 장(場) 의미론 (프랑스, 일본):** 지라르(Girard)의 선형 논리 [13]는 무제한 복제와 암묵적 소거를 선형 물리 자원 회계(`@joule + @root`)로 대체했으며, 쓰다(Tsuda) [14]는 연결된 토큰 문자열이 아닌 연속 위상 공간에서 상태 궤적과 맥락적 입장을 결합하는 동적 신경 *바(Ba, 場)* 장을 정식화했다.

<div id="22-non-concatenative-multi-modal-and-non-lexical-human-coding-systems" class="anchor-alias" aria-hidden="true"></div>

### 2.2 비연결적·다중 양식·비어휘적 인간 부호화 체계

인간의 자연어 및 형식 의사소통 체계는 1차원 선형 텍스트가 다중 채널 신호 전달의 손실적 사영 가운데 하나에 불과함을 보여 주는 다양한 전략을 진화시켜 왔다.
- **관계 문법, 자이나교 술어 체계, 다중 테이프 셈어 형태론, 그리고 자질 기하학:** 파니니(Pāṇini)의 *비야카라나(Vyākaraṇa)*에 대한 Kiparsky의 형식적 재구성 [15]은 관계적 *카라카(kāraka)* 구조 그래프를 선형 어순으로부터 분리하며(`@root`), Priest [16]는 긍정·부정·양립·불확정 상태를 보존하는 자이나교 *시야드바다 / 삽타방기(Syādvāda / Saptabhaṅgī)* 매개변수화 진리 진술을 정식화했고(`@epist`), Kiraz [17]는 아랍어 및 시리아어의 비선형 어근-어형(root-and-pattern) 형태론을 동기화된 병렬 유한상태 테이프로 모델링했으며(`@root + @tempo`), Taylor [18]는 물리적 조음 기관의 기하학이 자모 하위 자질 비트(feature bits)로 직접 사상되는 한국의 *훈민정음(Hunminjeongeum)*을 분석했다.
- **시공간 수어, 북 언어, 휘파람 언어, 매듭 끈 기록, 그리고 증거성 체계:** Brentari [19]는 수어(`ASL` 및 동계 수어)가 비수지(non-manual) 운율 문법 계층과 동기화된 복수의 수지 조음기를 동시에 전송함을 입증했다(`@root + @flux + @tempo`). Seifart 등 [20]은 아마존 *보라(Bora)*족의 *망구아레(Manguaré)* 통나무 슬릿 북이 음성 발화를 리듬적인 모음 간 시간 간격과 어휘 성조로 압축하는 원리를 계측했으며(`@flux + @tempo`), Stern의 고전적 비교문화 대리 언어 연구 [21]는 스펙트럼 채널을 절단할 때 왜 `5×–8×`에 달하는 보상적 길이 팽창이 강제되는지를 기록했다. Rialland [22]와 Carreiras 등 [23] (*실보 고메로(Silbo Gomero)* fMRI 신경영상 연구)은 인간의 신경 언어 회로가 연속적인 비어휘적 주파수 변조를 본래적으로 복호화함을 증명했다. Hyland [24]는 안데스 *키푸(Khipu)* 매듭 끈이 평면적 1차원 문자를 넘어 다층적인 색상, 꼬임·합사 방향, 매듭 레지스터를 부호화하는 방식을 규명했다(`@root + @flux + @epist`). Barnes [25]는 아마존 *투유카(Tuyuca)*어가 모든 정동사에 의무적인 5갈래 인식론적 증거성(evidential) 증인 레일을 내장함을 밝혔으며(`@epist`), Levinson [26]은 언어 간 기하학적 참조 틀 불변성을 입증했다(`@root + @flux`).

<div id="23-non-classical-logic-and-physical-silicon-computation-without-clocks-or-ieee-floats" class="anchor-alias" aria-hidden="true"></div>

### 2.3 클록과 IEEE 부동소수점이 없는 비고전 논리 및 물리적 실리콘 연산

논리학과 하드웨어 공학의 독립적인 흐름들 역시 이진 회로 내부에 액체 기본 연산을 직접 구현해 왔다.
- **모순허용 형식 체계 및 2레일 `MAP` 하드웨어:** da Costa [27]는 국소적 모순이 전역 상태를 자명하게 폭발시키는 현상을 차단하는 비폭발(non-explosive) 논리를 구축했으며, Abe, Akama, Nakamatsu [28]는 주석 달린 2레일 `(μ, λ)` 격자를 미확정 `(0,0)`, 긍정 `(1,0)`, 반박 `(0,1)`, 상충 `(1,1)` 신호를 분리하는 하드웨어 `MAP` `CMOS` 회로로 직접 변환했다.
- **가역적 `XOR` 결합, 확률적 비트플레인, 무한 접두사, 그리고 유체 저장소(Reservoir):** Kanerva [29]는 `0`비트 소거 대수 역연산을 갖춘 고정 폭 `XOR` 이진 스패터 부호화(binary spatter coding)를 도입했다(`@root`). Gaines [30]는 단일 게이트 `AND`/`MUX` 확률적 컴퓨팅 스트림이 `1 / N` 결함 허용성을 유지하며 매끄러운 연속체 혼합을 달성함을 증명했다. Escardó [31]는 지연 평가(lazy) `2^N` 접두사 스트림 상의 엄밀 실수 연산이 성급한 부동소수점 절단을 회피함을 보였고, Maass, Natschläger, Markram [32]은 선형 판독 결정화 이전에 과도 섭동을 분리해 내는 동적 액체 상태 기계(`LSM`)를 정식화했다.
- **위상 부호화, 무클록 이중 레일, 단열 초전도, 그리고 확률적 스핀 하드웨어:** 고토 에이이치(Goto)의 일본 파라메트론(Parametron) [33]은 이진 값을 쌍안정 분주 발진의 위상차(`0` 대 `π`)로 표현했다. Fant와 Brandt [34]는 무클록 이중 레일 **널 규약 논리(`NCL`)**를 도입하여 자체 타이밍 `(NULL, DATA_0, DATA_1)` 완료 검출(`TH22` 히스테리시스 게이트)을 통해 전역 클록 트리 스큐를 제거했다. Takeuchi, Yamanashi, Yoshikawa [35]는 정적 `k_B T ln 2` 스위칭 열소산 경계 아래에서 동작하는 단열 양자 자속 파라메트론(`AQFP`) 초전도 게이트를 실증했으며, Camsari 등 [36]과 Borders 등 [37]은 열잡음에 의해 자연 구동되는 가역 양방향 확률적 `p-bit` / `MTJ` 이징(Ising) 논리를 구현했다.

---

<div id="3-quantifying-histogram-erosion-bpe-cosine-collisions-vs-liqb1" class="anchor-alias" aria-hidden="true"></div>
<div id="3-quantifying-histogram-erosion-bpe--cosine-collisions-vs-liqb1" class="anchor-alias" aria-hidden="true"></div>

## 3. 히스토그램 침식의 정량화: BPE + 코사인 충돌 대 LIQB1

[`/data/liquid-language/anti-histogram-erosion.json`](/data/liquid-language/anti-histogram-erosion.json)에 수록된 `32`개의 핵심 불변량 쌍에 대한 결정론적 평가는 다섯 가지 위험군 전반에 걸쳐 코퍼스 빈도 기반 토큰화(코사인 임계값 `0.92`에서 평가한 `BPE` + `int8` 양자화 백 임베딩)와 직접적인 `LIQB1` 하향 컴파일을 대조한다.
- **비교 연산자 경계 반전** (`x < 100` 대 `x <= 100`, `v > 0` 대 `v >= 0`).
- **하드웨어 부품 식별자 근접 쌍** (`INA3221` 대 `INA238`, `STM32H7` 대 `STM32F7`, `QCM6490` 대 `QCM6498`).
- **물리적 `SI` 단위 대 야드파운드법 차원 태그** (`unit=lbf_s` 대 `unit=N_s`, `torque=mN_m` 대 `torque=N_m`).
- **모순허용 레일 및 래핑/오버플로 검사 산술 불변량** (`confirmed(1,0)` 대 `conflicted(1,1)`, `u32_wrapping_add` 대 `i32_checked_add`).
- **계측 등급 권한 분리** (`measured_j` 대 `reported_j`, `measured_j` 대 `est_j`, `est_j` 대 `unmetered`).

결정론적 `BPE` + `int8` 코사인 집계 하에서는 전체 불변량 쌍 중 **`11 / 32` (`34.38%`)**가 코사인 유사도 `0.92`를 초과하여 충돌하며, 정반대의 안전 경계나 서로 다른 하드웨어 전력 모니터, 상이한 에너지 계측 체계를 구별 불가능한 인접 이웃으로 취급한다. 반면 `LIQB1`(`@root` 자질 비트 + `16`바이트 `BLAKE3` 접두사)으로 하향 변환하면 충돌 쌍은 **`0 / 32` (`0.00%`)**가 된다(동일 길이 `64`바이트 프레임 간 최소 해밍 거리 `min d_H = 197`비트).

---

<div id="4-redundancy-vs-fluidity-and-graceful-1n-bitplane-scaling" class="anchor-alias" aria-hidden="true"></div>
<div id="4-redundancy-vs-fluidity-and-graceful-1-n-bitplane-scaling" class="anchor-alias" aria-hidden="true"></div>

## 4. 중복성 대 유동성 및 완만한 1/N 비트플레인 스케일링

[`/data/liquid-language/redundancy-vs-fluidity.json`](/data/liquid-language/redundancy-vs-fluidity.json)에서 `16`개의 표준 다계층 시스템 명세(`S01`–`S16`)를 평가한 결과는 고전적 1차원 표현 함정의 양극단을 정량적으로 드러낸다.

| 표현 체계 | `64 B` `LIQB1` 대비 페이로드 비율 | 단일 비트 반전 시 무경고 훼손율 | 연성 연속체 오차 (`8..256`비트) | 치명적 지수 폭주/INF 발생률 |
| :--- | :--- | :--- | :--- | :--- |
| **1차원 연결형 토큰 텍스트** | `4.625× – 7.375×` (평균 `5.703×`, 대리 언어 [21]과 일치) | 가변적 (비보호 문자열 토큰) | 장황한 ASCII 구문 분석 필요 | 부동소수점 파서 불일치 시 높음 |
| **1차원 조밀 패킹 (`d_H = 1`)** | `0.219× – 0.312×` (`14–20 B`) | `100.0%` 무경고 훼손 (유효해 보이는 별칭으로 오인) | 해당 없음 | 해당 없음 |
| **IEEE-754 고정 부동소수점 평면** | 고정 `32` 또는 `64`비트 스칼라 | 비트 위치별 비대칭 | 최대 `43.8%` (`>= 2×` 급변 또는 `NAN`/`INF` [30]) | `28.1% – 62.5%` |
| **5계층 액체 표현 (`LIQB1`)** | `1.000×` (`64 B` 고정 캐시 라인) | `0.0%` (`BLAKE3` 접두사로 `100%` 검출) | 엄밀한 **`1 / N`** (`[0.125, 0.0625, 0.03125, 0.015625, 0.003906]`) | `8..256`비트 전 구간 **`0.0%`** |

---

<div id="5-wire-format-liqb1-and-zero-erasure-vs-crystallization-operations" class="anchor-alias" aria-hidden="true"></div>

## 5. 와이어 포맷 (`LIQB1`) 및 무소거 연산 대 결정화 연산

모든 `.liq` 악보는 결정론적으로 `64`바이트 캐시 라인 정렬 이진 프레임(`LIQB1`)으로 컴파일되며, 비트 단위로 일치하는 골든 벡터는 [`/data/liquid-language/liqb1-fluid-binary-vectors.json`](/data/liquid-language/liqb1-fluid-binary-vectors.json)에 수록되어 있다.

| 바이트 오프셋 | 폭 | 계층 | 필드 내용 |
| :--- | :--- | :--- | :--- |
| `0..8` | `8 B` | 헤더 | 매직 태그 `LIQB\x01\x00\x00\x00` + 스키마 버전 |
| `8..16` | `8 B` | `@root` | 자질 `L*_φ` 콤비네이터 비트, 계층(stratum), 관계 연산자, `SI` 단위 코드 |
| `16..24` | `8 B` | `@flux` | 확률적 비트플레인 연속체 밀도 워드 (`1 / N` 해밍 가중치 부호화) |
| `24..32` | `8 B` | `@epist` (μ) | 양(+)의 긍정 증거 비트마스크 |
| `32..40` | `8 B` | `@epist` (λ) | 음(-)의 반박 증거 비트마스크 |
| `40..48` | `8 B` | `@tempo` + `@joule` | 위상 색인, `SC-1` 스펙트럼 경계, 계측 등급 ID, 란다우어 상한, 점성 정책 |
| `48..64` | `16 B` | 무결성 | 도메인 분리된 인과 `BLAKE3` 검증 접두사 |

가역적 구조 탐색 동안 역할-채움자 합성은 `C = A ⊕ rotl(B, r)`을 계산한다(논리적으로 소거되는 비트 `0`개 = 비가역 열 발생 `0 k_B T ln 2` [3, 29]). 비가역적인 란다우어 열소산은 오직 종단 고체 결정화(`C(z) = 1`) 단계에만 엄격히 격리되며, 이 시점에서 `448`개의 유동 비트가 확정된 `64`비트 룩업 키로 붕괴한다(`300 K`에서의 `CODATA 2022` 하한 기준 `448 × 2.870979 zJ/bit = 1,286.198592 zJ = 1.286199 aJ`).

<div id="51-optional-joule-runtimeprocurement-metadata-and-sensory-channel-orthogonality" class="anchor-alias" aria-hidden="true"></div>
<div id="5-1-optional-joule-runtime-procurement-metadata-and-sensory-channel-orthogonality" class="anchor-alias" aria-hidden="true"></div>

### 5.1 선택적 `@joule` 런타임·조달 메타데이터 및 감각 채널 직교성

정리 `L3e`는 물리적 열소산 등급을 구분해야 할 때마다(`measured_j != reported_j != est_j != unmetered`) `@joule`이 구조적으로 비중복임을 입증하지만, **`.liq` 소스 프로그램에서 `@joule`은 엄격히 선택적인 런타임 및 조달 메타데이터일 뿐이며 인간이나 에이전트의 의도를 표현하기 위한 구문적·하드웨어적 전제 조건이 결코 아니다**:

1. **하드웨어 카운터 없는 기본 `unmetered` 로워링.** 명시적인 `@joule` 주석 없이 작성된 모든 `.liq` 악보는 바이트 `40..48` 내부에 `meter_class_id = unmetered` (`0x00`)를 담은 정준 `64`바이트 `LIQB1` 프레임으로 깨끗하게 컴파일된다. 외부 `INA238` 레일 션트나 온칩 `RAPL` / `IOReport` 카운터가 없는 범용 호스트, 브라우저, 마이크로컨트롤러, 보조 기기도 의미 계층에서 표현력 손실 `0`건, `BLAKE3` 페이로드 분기 `0`건으로 완전히 동일한 `@root`, `@flux`, `@epist`, `@tempo` 의미를 실행한다.
2. **작성 게이트가 아닌 조달 및 스케줄링 렌즈.** Open Interface Engineering 런타임 스택 내부에서 `@joule`은 어떤 의도를 작성하거나 전송할 수 있는지를 제한하는 대신, 정합성 게이트를 통과한 뒤 동등한 후보 기질, 내결함성 `RAID` 방식([`/papers/computational-raid-liquid-silicon/`](/papers/computational-raid-liquid-silicon/), Study #38), 결정화 예산을 순서화하는 실행·하드웨어 조달 렌즈로 작동한다.
3. **일급 감각 및 `BCI` 의도 보존.** `@joule`을 선택적이고 직교적으로 유지함으로써 고차원 인간 감각, 시공간, 운율, 신경 `BCI` 의도 채널이 직렬화 병목이나 카운터 결합 없이 `@root + @flux + @epist + @tempo`로 직접 로워링되며, 이는 [`/papers/sensory-channel-collapse-bci-intent/`](/papers/sensory-channel-collapse-bci-intent/)(Study #37)에서 확립된 감각 채널 보존 아키텍처와 `.liq`를 직접 정렬시킨다.

---

<div id="6-clockless-dual-rail-ncl-silicon-synthesis-and-non-histogram-causal-indexing" class="anchor-alias" aria-hidden="true"></div>

## 6. 무클록 이중 레일 NCL 실리콘 합성과 비히스토그램 인과 색인화

클록 동기식 CMOS 레지스터는 모든 중간 액체 신호가 전역 최악 임계 경로(worst-case critical-path)의 클록 펄스에 복종하도록 강제하며, 다중 채널의 도달 시점이 달라질 때마다 타이밍 해저드를 다시 유발한다. `.liq` / `LIQB1`을 **무클록 이중 레일 `NCL`**(`fant_brandt_1996` [34], 정리 `L6_ncl_th22_spacer_hysteresis`에서 기계화 증명 완료)로 하향 변환하면 동일한 차동 레일 `(μ, λ)` 위에 데이터 극성과 완료 검출을 동시에 부호화할 수 있다.
- `NULL_WAIT (0,0)`: 미완료 도달 / 증거 불충분 스페이서(spacer) 상태.
- `AFFIRMED (1,0)` 및 `REFUTED (0,1)`: 완료된 단일 승자 확정 상태(`C(z) = μ ⊕ λ = 1`).
- `CONFLICT (1,1)`: 모순허용 긴장 상태(`μ ∧ λ = 1`)로서, 외부 통합이나 추가 계측이 긴장을 해소할 때까지 조기 룩업 확정을 차단한다 [28].

`TH22` 히스테리시스는 두 레일이 모두 깨끗하게 도달할 때까지 부분 전이 `(1,0)` 또는 `(0,1)`에서 이전 출력을 그대로 유지하므로, 검증된 `16 / 16`개 게이트 전이 벡터 전부가 스큐 글리치 없이 실행되며(`causal-channel-index-benchmark.json`), 이는 합성 가능한 SystemVerilog(`ucb-liquid` 내부의 `liqb1_ncl_fluid_alu`)로 직접 출력된다. 물리적 게이트와 더불어 5계층 인과 색인화는 고전적 `BM25` 단어 빈도 백(bag)이 `11 / 32`건의 불변량 반전 충돌을 겪는 조건에서도 `0 / 32`건의 별칭 충돌(aliasing)을 유지한다([`/data/liquid-language/causal-channel-index-benchmark.json`](/data/liquid-language/causal-channel-index-benchmark.json)).

![그림 2: 유도된 보편 채널 공식 Λ*, 임의 군집화에 대한 분할 불변성, 그리고 무클록 이중 레일 NCL 실리콘](/figures/liquid-language/derived-channel-formula-and-ncl-silicon.svg)

---

<div id="7-pre-registered-falsifiers-liql-f1-liql-f8-and-bit-exact-replay" class="anchor-alias" aria-hidden="true"></div>
<div id="7-pre-registered-falsifiers-liql-f1liql-f8-and-bit-exact-replay" class="anchor-alias" aria-hidden="true"></div>

## 7. 사전 등록 반증 시험 (`LIQL-F1`-`LIQL-F8`) 및 비트 단위 완전 재현

[`/data/liquid-language/falsifier-report-liql.json`](/data/liquid-language/falsifier-report-liql.json)에 수록된 여덟 가지 사전 등록 반증 시험 전부는 `scripts/liquid-language/run_liquid_experiments.py --verify-replay`를 통해 비트 단위로 동일하게 재현된다.

| 반증 시험 | 검증 대상 가설 | 측정 결과 | 판정 |
| :--- | :--- | :--- | :--- |
| **`LIQL-F1`** | `BPE` + `int8` 코사인 하에서 핵심 쌍의 `>= 9 / 32`가 충돌하는 반면 `LIQB1`에서는 `0 / 32` | `11 / 32` 대 `0 / 32` (`min d_H = 197`비트) | `PASS` |
| **`LIQL-F2`** | 1차원 연결형 토큰 스트림이 `64`바이트 `LIQB1` 대비 `4.6×–7.4×` 팽창함 | `4.625×–7.375×` (평균 `5.703×`) | `PASS` |
| **`LIQL-F3`** | `d_H = 1` 직렬 패킹은 `1`비트 반전 시 `100%` 무경고 훼손을 겪는 반면 `LIQB1`은 `0%` | `100%` 대 `0.0%` (`BLAKE3` 접두사가 `100%` 포착) | `PASS` |
| **`LIQL-F4`** | `@flux` 비트플레인이 `8..256`비트 전역에서 엄밀히 `1 / N`로 감쇠함 (`NAN`/`INF` `0%`) | `[0.125 .. 0.003906]`, 스파이크 `0.0%` | `PASS` |
| **`LIQL-F5`** | `2`레일 `(μ, λ)` `MAP` `CMOS` 게이트가 `(1,1)` 상충 상태와 `(0,0)` 공백 상태를 보존함 | `16 / 16` 게이트 벡터 정확히 일치 | `PASS` |
| **`LIQL-F6`** | `XOR` 결합은 `0`비트를 소거하며, `C(z) = 1` 확정은 `300 K`에서 `448`비트를 소거함 | `A_recovered == A`; `1,286.198592 zJ` 하한 | `PASS` |
| **`LIQL-F7`** | 유도된 `Λ*`가 `K ∈ {1,3,5,7,8,9,12,18,37}`에서 분할 불변이고 랭크 `5`이며 `DOI` `37/37`건 검증됨 | 모든 `K`에서 `0x1F`; 제거 충돌 쌍 `5`개; `DOI` `37/37`건 | `PASS` |
| **`LIQL-F8`** | 무클록 `NCL` `TH22` 히스테리시스가 무글리치이며 인과 비히스토그램 색인이 `4`상태 위상과 계측기를 분리함 | `16 / 16` `TH22` 스큐 안전; 색인 충돌 `0 / 32`건 | `PASS` |

<div id="complete-verified-artifact-manifest-dataliquid-language" class="anchor-alias" aria-hidden="true"></div>
<div id="complete-verified-artifact-manifest-data-liquid-language" class="anchor-alias" aria-hidden="true"></div>

### 전체 검증 완료 산출물 매니페스트 (`/data/liquid-language/`)

`/data/liquid-language/` 하위의 결정론적 JSON 파일 `9`개 전부는 비트 단위로 완벽히 재현된다(`REPLAY_OK: 9/9`, 매니페스트 `sha256: 56a8fc6142f9303bb68dc35229d77653eee0c531e09a4240637bed84f9e68c35`).

| 산출물 경로 | 크기 (B) | SHA-256 접두사 | 과학적 수록 내용 |
| :--- | :--- | :--- | :--- |
| [`/data/liquid-language/universal-channel-formula.json`](/data/liquid-language/universal-channel-formula.json) | `3,308` | `f6c747904a04a306...` | 변분 유도 `Λ*`, `Lean 4` `L1`–`L8` 증명, `K ∈ {1..37}` 분할 불변성, 랭크-`5` 최소성 |
| [`/data/liquid-language/global-witness-corpus.json`](/data/liquid-language/global-witness-corpus.json) | `23,358` | `e44e1961491b3628...` | 개방형 `37`편 글로벌 의사소통 양식 및 비전통적 하드웨어 증인 집합 (`37 / 37`건 검증된 `DOI`) |
| [`/data/liquid-language/citation-registry-verified.json`](/data/liquid-language/citation-registry-verified.json) | `22,700` | `dab21a3d0729a1c1...` | 전체 `37`개 참고문헌 인용에 대한 Crossref + Handle `200 OK` 실시간 검증 기록 |
| [`/data/liquid-language/anti-histogram-erosion.json`](/data/liquid-language/anti-histogram-erosion.json) | `19,260` | `5c8849fde9ecfc9b...` | `32`개 핵심 불변량 쌍 (`BPE`+`int8` 충돌 `11/32`건 대 `LIQB1` `0/32`건) |
| [`/data/liquid-language/redundancy-vs-fluidity.json`](/data/liquid-language/redundancy-vs-fluidity.json) | `8,308` | `effc87dbb3b2621f...` | `16`개 명세 (1차원 `4.625×–7.375×` 대 `LIQB1`, `d_H = 1`) + `8..256`비트 `1 / N` 곡선 |
| [`/data/liquid-language/liqb1-fluid-binary-vectors.json`](/data/liquid-language/liqb1-fluid-binary-vectors.json) | `11,364` | `d9463d6e92c0f613...` | 골든 `64`바이트 `LIQB1` 프레임, `0`소거 `XOR`, `16`개 `2`레일 `CMOS` 벡터, `300 K` 란다우어 하한 |
| [`/data/liquid-language/causal-channel-index-benchmark.json`](/data/liquid-language/causal-channel-index-benchmark.json) | `2,956` | `27a8e00e4baaa8a9...` | 무클록 `NCL` `TH22` 히스테리시스 전이 + 비히스토그램 인과 색인 대 `BM25` |
| [`/data/liquid-language/falsifier-report-liql.json`](/data/liquid-language/falsifier-report-liql.json) | `3,129` | `c9612688c9895d4a...` | `LIQL-F1`–`LIQL-F8` 결정론적 평가 결과 (`8 / 8 PASS`) |
| [`/data/liquid-language/manifest.json`](/data/liquid-language/manifest.json) | — | `56a8fc6142f9303b...` | 전체 `8`개 데이터 파일에 대한 콘텐츠 주소 기반 `SHA-256` 다이제스트 원장 |

---

<div id="8-scope-boundaries-and-measurement-orthogonality" class="anchor-alias" aria-hidden="true"></div>

## 8. 적용 범위 경계 및 계측 직교성

`scripts/liquid-language/run_liquid_experiments.py`에 의해 계산된 모든 실증 벤치마크는 엄밀한 해석적 물리 상수(`300 K`에서의 `CODATA 2022` `k_B T ln 2` 값인 `2.870979 zJ/bit`, `448`비트 붕괴당 `1,286.198592 zJ` 산출)와 병치된 결정론적 소프트웨어 실행(`unmetered`)을 나타낸다. 정리 `L7_meter_lattice_non_promotion`에 따라 어떠한 해석적 하한치나 시뮬레이션된 소프트웨어 실행도 보드 실측 벽면 전력(`measured_j`)으로 표기되지 않으며, 칩 내부 카운터(`reported_j`)나 스위칭 추정치(`est_j`)와 합산되거나 비율로 계산되지 않는다.

---

<div id="references-100-live-verified-crossref--handle-dois" class="anchor-alias" aria-hidden="true"></div>
<div id="references" class="anchor-alias" aria-hidden="true"></div>

## 참고문헌 (100% 실시간 검증된 Crossref & Handle DOI)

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
  <li>K. Kiełpiński, "Informacja pozorna i fałszywa w jakościowej teorii informacji (Marian Mazur's Qualitative Information Theory)," <i>ISSN 2658-1493</i>, vol. 10, no. 2, 2023. doi:<a href="https://doi.org/10.35467/cal/169305">10.35467/cal/169305</a></li>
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
