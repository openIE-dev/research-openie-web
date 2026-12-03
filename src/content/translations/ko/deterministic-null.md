---
title: "결정론적 널(Deterministic Null): 신경망 및 에이전트 기판을 위한 사전 등록 대조 실험"
deck: "Rust, Go, Python, C++20, Julia에 걸쳐 구현되고 League of Entropy drand 무작위 라운드 이전에 OpenTimestamps 비트코인 캘린더 증명으로 잠긴 무모델 호출 64비트 정수 사례 루프(Shape D: 엄격한 N0 및 개발 분할 결정화 N1)를 exp-001, exp-002, 그리고 심사 완결 스위트 exp-003 전반에서 다중 벤더 클라우드(Anthropic, OpenAI, xAI, DeepSeek, Alibaba Qwen) 및 로컬 개방형 가중치 언어 모델과 비교한다. 온칩 Apple Silicon IOReport 및 커널 rusage 카운터는 reported_j로 기록되며, 외부 벽면 전력계나 전원 레일 줄 모니터는 연결되지 않았다(board_metered는 false; measured_j는 미설정)."
lang: "ko"
source: "deterministic-null"
complete: false
---

<div id="deterministic-null-a-pre-registered-control-experiment-for-neural-and-agentic-substrates" class="anchor-alias" aria-hidden="true"></div>

<div id="abstract" class="anchor-alias" aria-hidden="true"></div>

<div id="0-overview" class="anchor-alias" aria-hidden="true"></div>

## 0. 개요

에이전트형 인공지능에 대한 경험적 평가는 통상 하나의 확률적 언어 모델을 다른 확률적 언어 모델과 비교할 뿐, 의사결정 시점에 검증된 선행 사례의 명시적 저장소 위에서 동작하는 고정 정수 절차 대신 신경망 기판이 실제로 얼마나 필요한지는 측정하지 않은 채 남겨둔다. 본 연구는 그 누락된 대조군인 **결정론적 널**(Deterministic Null, `Shape D`)을 구축·동결·감사하고, 암호학적으로 사전 등록된 두 건의 확증 실험(`exp-001` 및 `exp-002` 전반의 비컨 이후 홀드아웃 인스턴스 `4,030`개), 다중 턴 저장소 버그 수리 연구(다중 파일 Python 저장소 `6`곳), 그리고 동반 심사 완결 스위트 `exp-003`(비-Anthropic 다중 벤더 클라우드 확장 평가, 유일해 `3-satisfiability` 논리식에 대한 확장 사고 및 다중 턴 해결, `0`회 호출 재생을 동반한 실제 상위 GitHub 결함 수리)에 걸쳐 여유폭 $\delta = 0.05$(`5.0`퍼센트포인트)에서 클래스별 귀무가설 $H_{0,k}: \Delta_k = p_{\text{model},k} - p_{\text{null},k} \le \delta$를 검정한다. 로컬 Apple M5 Max 에너지 카운터(`IOReport` 및 `proc_pid_rusage`)는 운영체제/온칩 `reported_j` 값으로 기록되며, 폐쇄형 모델 원격 서버 에너지는 엄격히 `not_available`로 기록되고, 하드웨어 전원 레일이나 벽면 콘센트 전력 모니터는 연결되지 않았다(`board_metered = false`, `measured_j = None`).

**쉬운 말로**

1. 대부분의 에이전트 벤치마크는 모델 A와 모델 B를 비교할 뿐, 검증된 선행 예제에 대한 무모델 조회 루프만으로 이미 얼마나 많은 과제가 해결되는지는 묻지 않는다.
2. 유계 대수, 형식 증명, 구조화 트랜잭션 계열에서 추출한 `2,840`개 인스턴스(`exp-001`, Track-A) 전반에서 동결된 정수 사례 테이블(의사결정 시점 모델 호출 `0`회)은 `10`개 클래스-계층 셀 중 `9`개에서 프런티어 클라우드 모델과 대등한 성능을 보이며, 색인되지 않은 자유 텍스트 고객 관용 표현 `12`종에서만 뒤처진다(`Claude Opus 5.5`가 `+36.40`퍼센트포인트 우위).
3. 외부 저자가 작성한 공개 벤치마크에서 추출한 고유 인스턴스 `1,190`개(`exp-002`, Track-B: Berkeley Function-Calling Leaderboard `v3`, Sierra `tau-bench` Retail, `BigCodeBench v0.1.3`, `SWE`(소프트웨어 공학)-bench Verified)와 `exp-003` 다중 벤더 평가(`Shape D` 대비 `OpenAI gpt-oss-120b` `+45.83`퍼센트포인트, `xAI Grok 4.20` `+44.17`퍼센트포인트), 그리고 실제 상위 GitHub 결함 커밋 `6`건(`Opus 5.5`가 `5/6`건을 패치 및 `pytest` 검증한 뒤 `5/6`건을 모델 호출 `0`회로 재생) 전반에서 신경망 합성은 미관측 키 질량이 높게 유지되는 모든 영역에서 큰 이득을 제공하는 반면, 유일해 `3-satisfiability` 논리식에서는 확장 사고(`49/50`)와 다중 턴 절 피드백(`50/50`)이 `1,024`토큰 절단 절벽을 해소하며(독립 실행형 충돌 주도 절 학습 솔버는 여전히 비용 0달러로 `50/50` 동률 달성), 온라인 결정화는 반복 유입되는 Zipf 분포 모델 호출 횟수와 에너지를 `3.59×` 절감한다.
