---
title: "AGI의 추구가 컴퓨팅의 삼체 문제를 해결한다"
deck: "컴퓨팅 시스템은 명세하는 사람, 구축하는 사람, 사용하는 사람 사이의 인계 지점에서 가장 자주 실패한다. 모든 인계 지점에서 모든 가정을 검사하면 한곳에서 이루어진 수정이 그 자리에 머무는 스택이 얻어진다."
lang: "ko"
source: "three-body"
complete: false
---

<div id="the-pursuit-of-agi-resolves-the-three-body-problem-in-computing" class="anchor-alias" aria-hidden="true"></div>

<div id="abstract" class="anchor-alias" aria-hidden="true"></div>

## 초록

대규모 공학 실패는 한 집단이 다른 집단에 작업을 넘기면서 어떤 가정을 끝내 적어 두지 않는 지점에서 시작되는 경우가 많다. 본 논문은 그러한 인계(handoff)들을 정의하고, 이를 검사하는 것이 언제 시스템을 안정화하는지 밝히며, 이 주장을 반증할 수 있는 시험들을 제시한다.

**쉬운 말로**

1. 대형 컴퓨터 장애의 대부분은 팀이나 부품의 내부가 아니라 서로 작업을 넘겨주는 인계 지점에서 발생한다.
2. 원인은 대개 숫자가 어떤 단위를 쓰는지처럼 아무도 적어 두지 않은 추측이다.
3. 그러한 추측을 모두 명시적으로 기록하고 기계가 검사하게 하면, 한곳에서 이루어진 수정은 그대로 유지되며 그 위의 어떤 계층도 깨뜨리지 않는다.
