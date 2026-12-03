---
title: "\"AI\"는 인간의 글을 읽는다: 기계 속도에서의 자연어 인코딩과 그 에너지 비용"
deck: "진행 중인 연구. 기계들이 서로 주고받는 데이터의 상당수가 왜 사람이 읽기 위한 형식으로 작성되는지, 그것이 34개 구문 분석 및 토크나이즈 워크로드 전반에서 바이트, 토큰, 시간, 그리고 프로세스별 Apple Silicon 커널 rusage 에너지(reported_j) 측면에서 얼마만큼의 비용을 치르게 하는지 측정하며, 외부 벽면 전력계 에너지(measured_j)가 왜 아직 미해결 과제로 남아 있는지 설명한다."
lang: "ko"
source: "ai-reads-human"
complete: false
---

<div id="ai-reads-human-human-language-encoding-at-machine-speed-and-the-energy-cost" class="anchor-alias" aria-hidden="true"></div>

<div id="abstract" class="anchor-alias" aria-hidden="true"></div>

## 초록

소프트웨어 에이전트들은 JSON, YAML, Markdown, XML, CSV처럼 사람이 읽기 쉽게 만든 형식으로 서로 데이터를 주고받는다. 본 연구는 이로 인해 발생하는 추가 작업을 임피던스 세금(impedance tax)이라 명명하고 단위를 부여해 정의한 뒤, 시드가 고정된 20,000건 레코드 코퍼스에서 세 가지 요소, 즉 구문 분석 시간, 5개 공개 토크나이저에 걸친 토큰 수, 그리고 34개 구문 분석 및 `tiktoken` 워크로드 전체에 걸친 이중 채널 Apple M5 Max 운영체제·온칩 `reported_j` 카운터(5c절)를 측정한다. 사용 중인 두 대의 노트북에서 격리 없이 전체 칩 단위로 수행한 초기 시도(5b절)에서는 구문 분석 비용을 백그라운드 공존 작업의 표류와 분리할 수 없었으나, macOS 커널의 프로세스별 `proc_pid_rusage(RUSAGE_INFO_V6).ri_energy_nj`(`L3`, 표지 `D`)를 이용해 각 워크로드를 전용 워커 하위 프로세스 안에 격리하자 고정 바이너리(`struct.iter_unpack`)의 `280.4 nJ/record`부터 표준 라이브러리 JSON의 `2,212.1 nJ/record`(`7.89×`), C `libyaml`의 `69,922.1 nJ/record`(`249.4×`), 순수 Python YAML의 `575,799.3 nJ/record`(`2,053.8×`)까지 `2,053.8×`에 달하는 구문 분석 에너지 격차가 분해되었으며, 압축 JSON에 대한 `cl100k_base` 토크나이징(`27,679.2 nJ/record`, 고정 바이너리 대비 `98.7×`)이 `json.loads()` 자체보다 `12.5×` 많은 온칩 `reported_j`를 소비함이 드러났다. 동시에 전체 칩 `IOReport`(`L2`, 표지 `A2`)는 공유 호스트 측정 구간 `170`개 중 `109`개에서 반증기 6(사전·사후 유휴 기준선 표류 `> 5.0%`)을 작동시켜, 왜 활성 호스트에서 비격리 패키지 차감 방식이 실패하는지를 확증하였다. 외부 인라인 전력 프로브나 벽면 전력계는 연결되지 않았으며(`measured_j = None`, `board_metered = false`), GPU 모델 프리필·디코드 줄(J) 측정은 계획 단계(M4)로 남아 있다.

**쉬운 말로**

1. 컴퓨터와 사람은 흔히 똑같은 문자 형식을 사용한다. 그 형식은 사람이 읽기에는 편하지만, 컴퓨터가 다시 읽어 들이려면 추가 작업을 해야 한다.
2. 20,000건 레코드 시험 코퍼스에서 고정 바이너리(`struct.iter_unpack`)를 읽는 데는 Apple M5 Max 프로세스별 커널 `ri_energy_nj`(`reported_j`) 기준 `280.4 nJ/record`가 들었으나, Python 내장 JSON 리더는 `2,212 nJ/record`(`7.89×`), C 가속 YAML은 `69,922 nJ/record`(`249.4×`), 순수 Python YAML은 `575,799 nJ/record`(`2,053.8×`)가 들었다.
3. AI 모델에 넣기 위해 압축 JSON을 `tiktoken`(`cl100k_base`)으로 토크나이징하는 데만 언어 모델이 행렬 곱셈을 단 한 번 수행하기도 전에 `27,679 nJ/record`(CSV 토크나이징의 `1.69×`, `json.loads()` 구문 분석 자체의 `12.5×`)가 소비되었다. 본 페이지의 모든 에너지 수치는 커널·온칩 `reported_j` 카운터(`measured_j = None`, `board_metered = false`)이며, GPU 모델 프리필·디코드 에너지와 외부 하드웨어 전력 프로브 측정은 아직 계획 단계에 있다.

> **상태: 진행 중인 연구이며 계속 확장될 예정이다.** *계획됨(Planned)*으로 표시된 절(GPU 프리필·디코드 카운터 M4, 자연어 코퍼스 M6, 교차 언어 C/Rust 파서 M8 등)은 아직 수행되지 않았다. 본 페이지의 모든 수치는 `/living/ai-reads-human/` 아래에서 내려받을 수 있는 파일들로부터 재계산된다. 온칩 에너지 카운터는 엄격히 `reported_j`이다(`measured_j = None`, `board_metered = false`).
