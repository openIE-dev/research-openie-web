---
title: "Reality Code Engine: 네이티브·검증·저에너지 프로그래밍을 위한 단일 무손실 형식(Form)"
deck: "프로그램을 상태 기계로 한 번 작성하면 다른 언어의 코드가 그로부터 생성되는 프로그래밍 시스템으로서, 사전에 고정된 프로토콜 및 반증기와 함께 그 명세, 참조 검사기 및 코드 생성기, Lean 증명, 그리고 등록된 프로그램 차원 측정을 제시한다."
lang: "ko"
source: "rce"
complete: false
---

<div id="the-reality-code-engine-one-lossless-form-for-native-verified-low-energy-programming" class="anchor-alias" aria-hidden="true"></div>

<div id="abstract" class="anchor-alias" aria-hidden="true"></div>

## 초록

본 논문은 프로그램을 형식(Form)이라 부르는 상태 기계로 한 번 작성하면 다른 언어의 코드가 그로부터 생성되는 시스템인 Reality Code Engine(RCE)을 기술한다. 언어의 문서화된 명세, 이를 구현하고 Rust, Python, JavaScript, Scala 코드를 방출하는 참조 검사기, 정리들에 대한 Lean 증명, 프로그램 차원에 관한 등록된 측정, 그리고 해법을 탐색·검사·재사용하는 엔진 설계를 제시한다. 아울러 주장들이 어떤 조건에서 반증될 수 있는지와 앞으로 수행할 측정 프로토콜을 명시한다.

**쉬운 말로**

1. 프로그램을 하나의 정밀한 형식(Form)으로 한 번만 작성하면, 컴퓨터가 그로부터 여러 언어로 동일한 프로그램을 생성한다.
2. 프로그램이 수행할 수 있는 모든 동작은 그 형식(Form) 안에 선언되며, 언어는 정의되지 않은 동작을 나중에 발견해 고치는 대신 모든 입력이 선언된 결과(상태를 전이시키는 스텝 또는 상태를 기존 그대로 유지하며 기록되는 보존 스텝)를 갖도록 요구한다.
3. 엔진 설계에서 검사를 통과한 수정 사항은 저장되어 재사용되므로, 동일한 문제에 시간이나 에너지를 두 번 소비하지 않는다.
