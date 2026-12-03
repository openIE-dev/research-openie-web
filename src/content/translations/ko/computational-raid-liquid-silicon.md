---
title: "리퀴드 실리콘을 위한 연산 RAID: 이기종 소유 하드웨어 전반의 권한 샌드박스 스트라이핑, 단계적 정족수, 부호화 선형대수 및 열역학적 기법 선택"
deck: "정적 5중 복제와 피크 TOPS 중심 조달을 대체하여 Apple ARM64, AMD Zen 5, Intel x86_64 실기에서의 비트 단위 완전 일치 실행, 3-에서-5 단계적 비잔틴 정족수, Lagrange 부호화 행렬곱, 커밋 후 비밀 시드 Freivalds 검증 및 선형계획법 마감시한 스트라이핑을 정립한다."
lang: "ko"
source: "computational-raid-liquid-silicon"
complete: false
---

<div id="abstract" class="anchor-alias" aria-hidden="true"></div>

## 초록

하드웨어는 소유자에게 그대로 남고, 권한으로 격리된 `.liq` / `LIQB1` 샌드박스가 스케줄링 단위가 된다 (*연산 접근성 자체가 제품이며 해자는 제품이 아니다*). 경쟁하는 3개 실리콘 제조사 (`Apple M3 Ultra`, `AMD Ryzen AI Max+ 395`, `Intel Core i9-13900H`, 모두 `reported_j`)에서 5가지 결정론적 워크로드 (`W1`~`W4`)를 실시간 실행하여 3사 모두 `100%` 비트 단위로 일치하는 `SHA-256` 및 `BLAKE3` 다이제스트를 검증하고 워크로드 형태에 따라 에너지 우위가 역전됨을 입증했다.

가설당 `10,000`회 결함 주입 시험 (`7 / 7 PASS`)과 `ucb-silicon` v2.3.0의 `#![no_std]` 7단계 정책 컴파일러를 통해 단계적 `3-to-5` 정족수는 이기종 에너지를 `72.89%` 절감하고 (`H0`), `F_{2^61-1}` 상의 부호화 `GEMM`은 5중 복제 대비 `0.3006x`~`0.4004x` 에너지로 `28 / 28`개 2사 비잔틴 결함 쌍을 모두 복구하며 (`H1`), 커밋 후 비밀 시드 `Freivalds` 검증은 `1.0057x` 에너지로 `10,000 / 10,000`건의 위조 `ABFT` 공격을 포착하고 (`H2`), `LP` 스트라이핑은 촉박한 마감 시간 아래 균등 분할 대비 `45.02%` 에너지 절감과 `2.535x` 처리량 향상을 달성한다 (`H3`; 영수증 [/data/liquid-raid/manifest.json](/data/liquid-raid/manifest.json)).
