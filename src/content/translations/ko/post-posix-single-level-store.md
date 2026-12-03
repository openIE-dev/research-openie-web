---
title: "탈-POSIX 단일 수준 저장소와 격리 역량 커널: 바이트 스트림 역직렬화 비용과 상시 권한 에이전트 루프의 타파"
deck: "레거시 바이트 스트림 운영체제와 상시 권한 셸 에이전트 래퍼가 역직렬화 지연 시간과 실리콘 에너지를 수 자릿수나 낭비하는 원인을 진단하고, 정형 검증된 마이크로커널 역량, 제로카피 단일 수준 저장소, 크래시 원자적 아레나, 전향적 마이크로줄 준비금을 5만 줄 미만의 신뢰 컴퓨팅 기저(TCB) 안으로 통합한다."
lang: "ko"
source: "post-posix-single-level-store"
complete: false
---

<div id="post-posix-single-level-stores-and-contained-capability-kernels-breaking-the-byte-stream-deserialization-tax-and-ambient-authority-agent-loops" class="anchor-alias" aria-hidden="true"></div>

<div id="abstract" class="anchor-alias" aria-hidden="true"></div>

## 초록

2026년에 출하되는 운영체제는 구조적으로 타협된 두 가지 범주로 나뉜다. *과거-과거(Past-Past)* 기존 주류 운영체제(`1970–2015`년 전신타자기와 회전식 디스크 가정에 뿌리를 둔 `Linux`, Windows New Technology(`NT`), macOS 하이브리드 커널(`XNU`), `Android`)는 구조화된 상태와 신경망 가중치를 이식형 운영체제 인터페이스(`POSIX`) 바이트 스트림 가상 파일시스템(`VFS`)으로 강제 통과시키고, 사용자 식별자(`UID`) 아래 생성된 모든 프로세스에 자격 증명과 소켓에 대한 상시 권한(ambient authority)을 부여하며, 신뢰 컴퓨팅 기저(`TCB`) 내부에 `30M–60M`줄의 특권 `C`/`C++` 코드를 내장하고, 물리적 에너지를 계측되지 않는 사후 문제로 취급한다. *과거-현재(Past-Present)* 인공지능(`AI`) 운영체제 래퍼(`2023–2026`년)는 이러한 1970년대 커널 토대를 그대로 둔 채 새로운 위험을 덧붙인다: 격리되지 않은 에이전트 셸 모드를 갖춘 개발자 배포판은 확률적 클라우드 모델에 상시 `POSIX` 권한을 넘겨주고, 사용자 공간 대규모 언어 모델(`LLM`) 시스템 콜 스케줄러는 확률적 제안과 결정론적 실행 사이의 구분을 붕괴시키며(`Proposer == Disposer`), 클라우드 그래픽 사용자 인터페이스(`GUI`) 래퍼는 다단계 누적 오류율 속에서 레거시 버튼을 클릭하느라 데이터센터 와트시를 소모한다.

본 논문은 30년에 걸친 클린슬레이트 운영체제 연구(`seL4`, `CertiKOS`, `Hubris`, `Asterinas`, `HarmonyOS Next`, `Fuchsia`, `Twizzler`, `Singularity`, `Barrelfish`, Stanford `Cinder`)를 감사하고, 본 연구진의 초기 모놀리식 Ring-0 `Jamba-3B` 커널 실험(`ai-os`, `1.8`기가바이트 모델을 Ring 0 내부에 내장했다가 `1`~`14`메가바이트 커널 힙 폭증과 문자열 스캔 수준의 형식적 보안에 직면한 사례)의 공학적 실패를 솔직하게 기록하며, 4계층 **Quad-Stack** 통합 아키텍처(`seL4 Microkit 2.1.0` + `JouleOS` + `waiOS` + `JouleDB`)를 제시한다. Linux 실행 평균 전력 제한(`RAPL`) 하의 실물 Advanced Micro Devices(`AMD`) `Zen 5`, `XNU` 활성 모니터 유닛(`AMU`) 하의 `Apple M3 Ultra`, 그리고 직류(`DC`) 전력을 계측하는 Texas Instruments(`TI`) 레일 션트 모니터(`INA238`) 하의 `NVIDIA`(`Blackwell` 아키텍처) `Jetson Thor` 전반에서, `41,824 B` 하드웨어 불변 운영 기판(`WAIOS`) 단일 수준 저장소(`SLS`) 제로카피 버전 1(`ZC1`) 익스텐트를 제자리에서 직접 바인딩하면 콜드 연산자 적재 지연 시간이 `85.34–111.73 µs`에서 **`2.92–5.07 ns` 수준**(`22,029×–31,532×` 가속, 힙 바이트 `0`개)으로 단축되며, 발화당 `LLM` 스케줄링을 `CinderReserveBank`가 통제하는 역량 격리형 `PreClassifier -> Tier-A` 단일 명령 다중 데이터(`SIMD`) 4비트 룩업 테이블(`LUT4`) `-> Tier-B` 캐스케이드로 대체하면 지연 시간이 **`13.15×–15.69×` 단축**되고 `Jetson Thor` 상의 물리적 `TI INA238` `measured_j`가 **`17.09×` 절감**(`9.466 J -> 0.554 J`)되면서도 `28,001`줄 규모의 `JouleOS` Ring-0 커널(`< 50,000`줄 `TCB` 상한)에는 **`+0`줄의 코드**만 추가된다.

**쉬운 말로**

1. 현대 컴퓨터는 여전히 모든 구조화된 지식이나 신경망 메모리를 1970년대 종이 테이프 바이트 파일처럼 취급한다: 단 `42`킬로바이트짜리 작은 연산자 하나를 쓰기 위해서도 운영체제는 가상 디스크에서 바이트를 읽고 사용자 메모리로 복사한 뒤 힙에 풀어놓으며, 그 과정에서 `3`~`5`나노초면 충분할 일에 `85`~`112`마이크로초(`22,000×–31,500×` 더 느림)를 허비한다.
2. 최근의 "`AI` 운영체제"들은 클라우드 모델이 개인 키와 배터리 전력에 완전히 접근할 수 있는 사용자 터미널에서 무제한으로 실행되도록 방치하거나, 아주 작은 동작 하나를 스케줄링할 때마다 거대 신경망을 깨워(`Proposer == Disposer`) 물리적 칩 에너지를 `9×`~`17×` 더 낭비한다.
3. 작고 정형 검증된 역량 마이크로커널(`seL4` + `JouleOS`, `50,000`줄 미만)을 제로카피 단일 수준 저장소(`WAIOS-SLS-ZC1`), 크래시 원자적 영속 아레나(`JOUARENA`), 엄격한 마이크로줄 은행 계좌(`CinderReserveBank`)와 분리함으로써, 에이전트는 읽기 전용 하드웨어 격리 보호 도메인 내부에서 `20–29 µs` 무부동소수점 추론을 실행하고 에너지나 역량 부여분이 소진되는 즉시 결정론적으로 정지한다.
