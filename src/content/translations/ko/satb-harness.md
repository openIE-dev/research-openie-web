---
title: "포화 벤치마크(Satiation Benchmark): 참조 하니스, 어댑터, 그리고 원격 측정 귀속"
deck: "고정된 순차 Rust 참조 하니스(Lane B), 단일 프록시 강제 어댑터 브리지(Shape D, M, H, I), 12항목 적합성 검증 스위트(C1~C12), 그리고 5수준 비루트(rootless) 원격 측정 귀속 엔진(L0~L4와 레이블 A1~N의 교차 구조)을 제시한다. 다섯 가지 하드웨어 아키타입에 걸쳐 실증적으로 검증되었다: Apple M5 Max(arm64 macOS IOReport 및 proc_pid_rusage reported_j), Tegra aarch64 Jetson Thor(물리적 전체 보드 및 3채널 레일 분리 전류 션트 measured_j), Framework Desktop Strix Halo(x86-64 Linux 0440 root:energy 그룹 격리 패키지 에너지 reported_j 및 그래픽 패키지 전력 추적), Intel Core i9-13900H Raptor Lake(x86-64 Linux 플랫폼 L1 및 패키지 0 L2 reported_j), 그리고 Windows 11 상의 Intel Core i7-1165G7 Tiger Lake + GeForce 2060(x86-64 빌드 26300 비루트 누적 외장 그래픽 L2 reported_j, Win32 Job Object 및 사이클 회계, 프로세서 패키지 Label N). 원시 measured_j, reported_j, L4 논리 채널은 엄격히 분리되어 결코 합산되지 않으며, 공유 호스트에서 동거 워크로드가 함께 실행되었으므로(dedicated_host는 false) 반증기 6(Falsifier 6)에 따라 A2 순 배치 귀속은 보류된다."
lang: "ko"
source: "satb-harness"
complete: false
---

<div id="satiation-benchmark-reference-harness-adapters-and-telemetry-attribution" class="anchor-alias" aria-hidden="true"></div>

<div id="abstract" class="anchor-alias" aria-hidden="true"></div>

<div id="0-overview" class="anchor-alias" aria-hidden="true"></div>

## 0. 개요

두 에이전트 평가가 서로 다른 과제 완수율이나 서로 다른 에너지 수치를 보고할 때, 그 격차는 모델 자체보다는 모델을 감싼 래퍼 방식과 호스트 카운터의 귀속 방식에서 비롯되는 경우가 흔하다. 주변 하니스만 변경해도 `Terminal-Bench 2`에서 `Gemini 2.5 Pro`의 과제 해결률이 `17`퍼센트포인트나 변동했으며, 표류한 유휴 기준선을 차감하거나 공유 실리콘 전원 레일을 프로세서 시간 비율로 분할하면 에너지 귀속이 `30%` 이상 왜곡될 수 있다.

본 연구는 **포화 벤치마크**(Satiation Benchmark, `SATB`) 평가 계약을 명세하고 실증적으로 검증한다: 하나의 고정된 순차 Rust 참조 하니스(**`Lane B`**), 무모델 대조군·원시 모델 엔드포인트·외부 명령줄 하니스·공개 벤치마크 솔버를 위한 하나의 프록시 격리 어댑터 브리지(**`Shapes D, M, H, and I`**), 5블록 피시험 시스템(`SUT`) 암호화 지문, 12개의 필수 적합성 검사, 그리고 5수준 비루트(rootless) 원격 측정 엔진으로 구성된다. 설계를 미측정 상태로 남겨두는 대신, 본 연구는 폐쇄형 클라우드 서버 에너지(`not_available`)와 나란히 `macOS`, `Linux`, `Windows 11`을 아우르는 **다섯 가지 하드웨어 아키타입** 전반에서 실물 적합성 및 반증기 벤치마크를 실행한다: `Apple M5 Max` 워크스테이션(`128`기가바이트 통합 메모리, `macOS 27.2.1`, 온칩 `IOReport` 및 커널 `proc_pid_rusage` `reported_j`), Tegra `aarch64` 개발자 키트(`Jetson Thor`, `Linux 6.8.12-1021-tegra`, 물리적 Texas Instruments 전체 보드 및 3채널 레일 분리 전류 션트 `measured_j`), `Framework` Desktop `Strix Halo` 워크스테이션(`Ryzen Max+ 395`, `Linux 7.0.0-43-generic x86-64`, `0440 root:energy` 그룹 격리 패키지 에너지 `reported_j` 및 `amdgpu` 패키지 전력 추적), `Raptor Lake` 워크스테이션(`Intel Core i9-13900H`, `Linux 7.0.0-43-generic x86-64`, 플랫폼 및 패키지 에너지 `reported_j`), 그리고 베어메탈 `Windows 11` 워크스테이션(`Intel Core i7-1165G7` 및 `GeForce 2060`, `Windows 11` 빌드 `26300` `x86-64`, 비루트 누적 외장 그래픽 `reported_j`, Win32 Job Object 격리, 비특권 프로세서 패키지 에너지는 엄격히 `not_available`로 표기).

**쉬운 말로**

1. 에이전트의 프롬프트 루프, 문맥 절삭 규칙, 도구 샌드박스는 기반 모델을 교체하는 것만큼이나 벤치마크 점수를 크게 흔들 수 있으므로, `Lane B`는 해당 래퍼를 결정론적 Rust로 완전히 고정하고 `Lane O`는 외부 래퍼가 단일 감사 프록시 플러그를 통과하도록 강제한다.
2. 에너지 채널은 실제 물리적 경계(전체 벽면 콘센트, 보드 입력, 칩 패키지, 운영체제 프로세스 추정치, 또는 논리적 토큰 원장)에서 원시 값 그대로 기록되며, 레이블 없는 단일 숫자로 혼합되거나 서로 다른 증거 등급(`measured_j` 대 `reported_j` 대 `est_j`) 간에 합산되거나 플릿 지속가능성 평균치로 사후 대체되지 않는다.
3. 다섯 가지 실리콘 및 운영체제 플랫폼(`macOS`, `Linux`, `Windows 11`) 전반의 실물 시험을 통해 정확한 `Shape D` 백만 레코드 메모리 매핑(`15027705736`) 및 `C9` 재생(`149,747 B`, 줄바꿈·바이트 차이 `0`건) 결정론, `0.87–9.54 ms` 커널 프로세스 트리 정리(`Windows 11`의 Win32 Job Object 기준 `2.46 ms`), 3개 벤더 전반의 클라우드 `temperature = 0` 비결정론, 하드웨어 센서 샘플링 주기 상한(`94–97 Hz`에서의 `24.3–45.4 µs` Linux 카운터 읽기 대 `64.6 Hz`에서의 `1.17 ms` Windows 프로세스 내부 그래픽 카운터 읽기 대 `Jetson Thor` 상 `66.6 Hz`에서의 `2.95 ms` 직렬 버스 션트 읽기 대 `~8 Hz` `macmon` `IOReport`), 순차적 연산+스토리지 구간을 프로세서 시간으로 분할할 때 발생하는 `32.59%–89.88%` 오차(`Falsifier 3`), 그리고 `Falsifier 6` 공유 호스트 표류 게이트 통제(`dedicated_host = false`)와 병행된 물리적 그래픽 대 프로세서 션트 레일 분리를 검증한다.
