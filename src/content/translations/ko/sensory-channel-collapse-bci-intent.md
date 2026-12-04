---
title: "감각 채널 붕괴를 넘어서: 완전한 7×4 생물물리 입력 아틀라스, 지시 삼각형 정리, 그리고 액체 언어에서의 다중 채널 의도 표현"
deck: "7가지 물리 에너지 및 장 전달체와 4단계 인과 변환 깊이에 걸친 28셀 생체-실리콘 입력 공간을 도출하고, 현대 뇌-컴퓨터 인터페이스(BCI)에서 텍스트로의 파이프라인 전반에 걸친 평균 86.3% 용량 손실을 감사하며, 지시 삼각형 정리와 선택적 @joule 런타임 분리를 정식화하고, 64바이트 액체 언어 이진 와이어 포맷 버전 1(LIQB1) 프레임에서 120/120건의 다중 채널 의도 시험을 검증한다."
lang: "ko"
source: "sensory-channel-collapse-bci-intent"
complete: true
---

<div id="beyond-sensory-channel-collapse-a-complete-74-biophysical-input-atlas-the-referent-triangle-theorem-and-multi-channel-intent-in-liquid-language" class="anchor-alias" aria-hidden="true"></div>

<ul id="terms" class="sr-only" aria-label="정의된 두문자어 및 약어">
  <li>AAC: 보완대체의사소통 (Augmentative and Alternative Communication)</li>
  <li>ACh: 아세틸콜린 신경조절물질 (Acetylcholine)</li>
  <li>ACM: 미국컴퓨터학회 (Association for Computing Machinery)</li>
  <li>AI: 인공지능 (Artificial Intelligence)</li>
  <li>ALS: 근위축성 측삭경화증 (Amyotrophic Lateral Sclerosis)</li>
  <li>ASAP: 응용 특화 시스템·아키텍처·프로세서 학술대회 (Application-Specific Systems, Architectures and Processors)</li>
  <li>ASCII: 미국 정보 교환 표준 부호 (American Standard Code for Information Interchange)</li>
  <li>ASHA: 미국언어청각협회 (American Speech-Language-Hearing Association)</li>
  <li>BCG: 심탄도·기계적 심장 반동 감지 (Ballistocardiography)</li>
  <li>BCI: 뇌-컴퓨터 인터페이스 (Brain-Computer Interface)</li>
  <li>BLAKE3: 16바이트 LIQB1 인과 프레임 무결성에 사용되는 암호학적 해시 함수</li>
  <li>BMI: 뇌-기계 인터페이스 (Brain-Machine Interface)</li>
  <li>BOLD: 혈중 산소 농도 의존 자기공명 대비 (Blood-Oxygen-Level-Dependent)</li>
  <li>BPE: 바이트 쌍 인코딩 (Byte Pair Encoding)</li>
  <li>CACM: Communications of the ACM</li>
  <li>CER: 문자 오류율 (Character Error Rate)</li>
  <li>CMOS: 상보성 금속 산화막 반도체 (Complementary Metal-Oxide-Semiconductor)</li>
  <li>CO2: 이산화탄소 (Carbon Dioxide)</li>
  <li>CODATA: 국제과학위원회 데이터위원회 (Committee on Data of the International Science Council)</li>
  <li>CONFLICT: 모순허용 이중 레일 (1,1) 동시 긍정 및 반박 상태</li>
  <li>CPU: 중앙 처리 장치 (Central Processing Unit)</li>
  <li>CTRL: 신경근 제어 연구실 접두사 (CTRL-labs)</li>
  <li>DA: 도파민 신경조절물질 (Dopamine)</li>
  <li>DOF: 자유도 (Degrees of Freedom)</li>
  <li>DOI: 디지털 객체 식별자 (Digital Object Identifier)</li>
  <li>DVS: 비동기 이벤트 기반 동적 비전 센서 (Dynamic Vision Sensor)</li>
  <li>ECG: 심전도 (Electrocardiography)</li>
  <li>ECoG: 경막하 피질전도 기록 (Electrocorticography)</li>
  <li>EDA: 피부 전기 활동 (Electrodermal Activity)</li>
  <li>EEG: 뇌파 (Electroencephalography)</li>
  <li>EGG: 위전도·위장관 서파 기록 (Electrogastrography)</li>
  <li>EMG: 근전도 (Electromyography)</li>
  <li>EOG: 안전도·각막-망막 쌍극자 감지 (Electrooculography)</li>
  <li>ERN: 전두중심부 오류관련음전위 (Error-Related Negativity)</li>
  <li>FAIR: Fundamental AI Research</li>
  <li>FSCV: 고속 스캔 순환전압전류법 (Fast-Scan Cyclic Voltammetry)</li>
  <li>GEVI: 유전적 암호화 전압 지시약 (Genetically Encoded Voltage Indicator)</li>
  <li>GPT: 생성형 사전학습 트랜스포머 (Generative Pre-trained Transformer)</li>
  <li>HbO2: 산소화 헤모글로빈 (Oxygenated Hemoglobin)</li>
  <li>HbR: 탈산소화 헤모글로빈 (Deoxygenated Hemoglobin)</li>
  <li>HCI: 인간-컴퓨터 상호작용 (Human-Computer Interaction)</li>
  <li>HRV: 심박 변이도 (Heart Rate Variability)</li>
  <li>HTML: 하이퍼텍스트 마크업 언어 (HyperText Markup Language)</li>
  <li>IEEE: 국제전기전자공학자협회 (Institute of Electrical and Electronics Engineers)</li>
  <li>INF: IEEE-754 부동소수점 무한대 예외 상태</li>
  <li>JSON: 자바스크립트 객체 표기법 (JavaScript Object Notation)</li>
  <li>LC: 뇌간 노르아드레날린성 청반핵 (Locus Coeruleus)</li>
  <li>LFP: 국소 장 전위 (Local Field Potential)</li>
  <li>LIQB: 액체 언어 이진 매직 헤더 접두사</li>
  <li>LIQB1: 액체 언어 이진 와이어 포맷 버전 1 (64바이트 프레임)</li>
  <li>LLM: 대규모 언어 모델 (Large Language Model)</li>
  <li>LM: 언어 모델 (Language Model)</li>
  <li>LUT6: 6입력 룩업 테이블 (Six-input Lookup Table)</li>
  <li>MAE: 평균 절대 오차 (Mean Absolute Error)</li>
  <li>MAP: 2값 주석 모순허용 논리 (Paraconsistent Annotated Logic with Annotation of Two Values)</li>
  <li>MCG: 심자도 (Magnetocardiography)</li>
  <li>MEA: 미세전극 배열 (Microelectrode Array)</li>
  <li>MEG: 뇌자도 (Magnetoencephalography)</li>
  <li>MLP: 다층 퍼셉트론 신경망 (Multi-Layer Perceptron)</li>
  <li>MMG: 근음도·측면 근압 감지 (Mechanomyography)</li>
  <li>MUAP: 운동 단위 활동 전위 (Motor-Unit Action Potential)</li>
  <li>MUX: 멀티플렉서 (Multiplexer)</li>
  <li>NAN: 숫자가 아님(Not-a-Number)을 나타내는 IEEE-754 부동소수점 예외 상태</li>
  <li>NCL: 널 규약 논리(Null Convention Logic) 무클록 이중 레일 하드웨어 패밀리</li>
  <li>NE: 노르에피네프린 (Norepinephrine)</li>
  <li>NEJM: New England Journal of Medicine</li>
  <li>NULL: 이중 레일 (0,0) 증거 불충분 대기 스페이서</li>
  <li>NV: 다이아몬드 내 질소-공공 양자 스핀 결함 (Nitrogen-Vacancy)</li>
  <li>NWB: Neurodata Without Borders 표준 컨테이너 스키마</li>
  <li>OD: 광학 밀도 (Optical Density)</li>
  <li>OPM: 광펌핑 자력계 (Optically Pumped Magnetometer)</li>
  <li>P300: 약 300 ms 부근에서 나타나는 두정엽 양성 사건관련전위</li>
  <li>PASS: 사전 등록 반증 시험 통과 판정</li>
  <li>PNAS: 미국국립과학원회보 (Proceedings of the National Academy of Sciences)</li>
  <li>RAPL: Running Average Power Limit 온칩 에너지 카운터 인터페이스</li>
  <li>REFUTED: 이중 레일 (0,1) 부정적 거부권 또는 반박 상태</li>
  <li>REPLAY: 결정론적 비트 완전 검증 확인 접두사</li>
  <li>REST: Representational State Transfer</li>
  <li>RNN: 순환 신경망 (Recurrent Neural Network)</li>
  <li>ROI: 관심 영역 (Region of Interest)</li>
  <li>ROLE: 대수적 Kanerva 초차원 역할 벡터 접두사</li>
  <li>SCBI: 감각 채널 붕괴 및 BCI 의도 반증 시험군</li>
  <li>SCR: 피부 전도도 반응 (Skin Conductance Response)</li>
  <li>SHA: 안전 해시 알고리즘 (Secure Hash Algorithm)</li>
  <li>SI: 국제단위계 (International System of Units)</li>
  <li>SIGGRAPH: Special Interest Group on Computer Graphics and Interactive Techniques</li>
  <li>SONIC: 초음파 고대역폭 신경 인터페이스 아키텍처</li>
  <li>SQUID: 초전도 양자 간섭 소자 (Superconducting Quantum Interference Device)</li>
  <li>SSVEP: 항정상태 시각유발전위 (Steady-State Visually Evoked Potential)</li>
  <li>TH22: 2-of-2 널 규약 논리 히스테리시스 게이트</li>
  <li>TPAMI: IEEE Transactions on Pattern Analysis and Machine Intelligence</li>
  <li>TTS: 텍스트 음성 합성 (Text-to-Speech)</li>
  <li>UCB: 보편 부호화 기저 (Universal Coding Basis)</li>
  <li>ULEEN: 초저에너지 에지 무가중치 신경망 (Ultra Low-Energy Edge Weightless Neural Network)</li>
  <li>URL: 통합 자원 위치 지정자 (Uniform Resource Locator)</li>
  <li>US: 초음파 기계적 영상화 (Ultrasound)</li>
  <li>VOC: 휘발성 유기 화합물 (Volatile Organic Compound)</li>
  <li>VSA: 벡터 기호 아키텍처 (Vector Symbolic Architecture)</li>
  <li>WNN: 룩업 테이블을 사용하는 무가중치 신경망 (Weightless Neural Network)</li>
  <li>XOR: 배타적 논리합 가역 비트 단위 결합 연산자</li>
</ul>

<p class="font-mono text-xs text-brand-slate mb-6">
  대화형 시뮬레이터: <a href="/living/liquid-channels/">/living/liquid-channels/</a> · 결정론적 영수증 (<code>10 / 10</code>개 파일, <code>--verify-replay</code>로 SHA-256 검증 완료): <a href="/data/sensory-channels/manifest.json">/data/sensory-channels/manifest.json</a> (<code>sha256: 9fe1e5f9883d7e24...</code>) · 28셀 입력 아틀라스: <a href="/data/sensory-channels/theoretical-input-channel-atlas.json">/data/sensory-channels/theoretical-input-channel-atlas.json</a> · 검증된 인용 레지스트리 (<code>53</code>건의 DOI + <code>2</code>건의 아카이브 URL): <a href="/data/sensory-channels/citation-registry-verified.json">/data/sensory-channels/citation-registry-verified.json</a>
</p>

> **핵심 요지: 인간과 신경의 다중 채널 의도를 1차원 키보드 문자열로 붕괴시키는 일을 멈추어야 한다.** 현대의 거의 모든 `BCI`, 신경근 손목밴드, 그리고 다중모달 `AI` 파이프라인은 `3D` 시선과 지시 광선, 연속적인 손목 `sEMG` 운동 단위 스파이크 열, 피질 `ECoG`/`MEA` 역학, 그리고 `150 ms` 미만의 전두중심부 `ERN` 갈등 전위 같은 풍부한 시공간 생리 신호를 해독하고서도, 결국 이를 `1D` 문자열로 흘려보내고 있다(대표 `9`개 시스템에서 `72.5%-98.1%`의 용량 손실). 본 연구는 개별 기기를 임의로 나열하는 대신 **생체-실리콘 입력 채널의 완전한 `7 × 4 = 28`셀 물리·신경생물학 공간**을 도출하고, 의도가 **지시 삼각형** $\mathcal{I} = \Phi(c_{\text{sense}}, o \in \mathcal{S}_t, \mathcal{G}_t)$ 안에 존재함(따라서 목이 마를 때 닫힌 찬장을 가리키면 결정론적으로 `Retrieve(ceramic_cup, via=Open(cupboard))`로 해석되는 반면, 단순 명사만으로는 용기 경로나 표적 중 하나를 잃어버림)을 증명하며, 에너지 메타데이터(`@joule`)가 언어 게이트가 아닌 엄밀한 `Option<JouleEnvelope>`임을 확립하고, `64`바이트 `LIQB1` 프레임에서 `1D` 텍스트의 **`4 / 120` (`3.33%`)** 대비 **`120 / 120` (`100.0%`)**의 의도 복원을 검증한다.

---

<div id="abstract" class="anchor-alias" aria-hidden="true"></div>

## 초록

Bolt의 1980년 *"Put-That-There"* 미디어 룸 [1]과 영아의 전언어적 가리키기(pointing) [2]로부터 Oviatt의 다중모달 상호작용 원리 [3]에 이르기까지, 인간의 의사소통은 엔트로피가 낮은 물리적 제스처를 공유 공간 장면 $\mathcal{S}_t$와 화용론적 공통 기반 $\mathcal{G}_t$에 결합해 왔다 [4, 5]. 그럼에도 불구하고 손목 운동 단위 `sEMG` [17], 경막하 발화 `ECoG` [22, 23, 38], 피질내 `MEA` 필기·발화 디코더 [25, 26], 착용형 `OPM`-`MEG` 타이핑(`Brain2Qwerty`) [28, 30], `P300`+`LLM` 철자 입력기(`ChatBCI`) [39], 그리고 `fMRI` 의미 재구성 [32]을 포괄하는 현대의 신경 및 신경근 인터페이스는 일제히 **`1D` 텍스트 직렬화**로 종결된다. 다중 채널 생리 신호를 문자로 압축해 무너뜨리면 연속적인 파지 임피던스가 폐기되고 `0`-단어 공간 중의성 해소가 지워지며, 의식적인 언어 `"stop"` 명령보다 수백 밀리초 앞서 발화하는 자동적인 `80-150 ms` `ERN` 생물학적 오류 거부권 [20, 21] 역시 무시된다.

기기 목록과 `1D` 토큰 병목을 제1원리 물리적 토대로 대체하기 위해, 제1절에서는 **완전한 `7 × 4` 생체-실리콘 입력 채널 행렬**(`7`가지 물리 에너지·장 전달체 × `4`단계 인과 변환 깊이 = `34`개 양식에 걸쳐 채워진 `28 / 28` 생물물리 셀)을 도출하고 동반 연구 [액체 언어 (`/papers/liquid-language/`)](/papers/liquid-language/)의 핵심 의미 계층(`@root`, `@flux`, `@epist`, `@tempo`) 위로의 분할 불변 포화를 검증한다. 제2절에서는 모든 전달체에 걸친 공간 해상도, 지연 시간, 원시 생리 대역폭(`bits/s`), 그리고 침습도(`T0-ambient`부터 `T3-intracortical`까지)를 정량화한다 [6-37]. 제3절에서는 **감각 채널 붕괴**(대표 `9`개 시스템 평균 `86.26%` 용량 손실)를 감사하고, LeCun의 표상론적 비판 [43]과 `AAC` 임상 근거 [5, 44]를 종합하여 **지시 삼각형 정리**를 증명하고 **언어 대 런타임 분리 규칙**(`Option<JouleEnvelope>`)을 확립한다. 제4절에서는 `@sense`에서 `LIQB1` `64`바이트 와이어로의 하향 변환을 정의한다. 제5절에서는 네 가지 텍스트 붕괴 실패 모음에 걸쳐 결정론적 **`120`회 가리키기-맥락 + 다중 채널 벤치마크**를 평가한다(액체 언어 `120 / 120` 대 `1D` 텍스트 `4 / 120` 및 `LLM` 사전확률 텍스트 `35 / 120`). 제6절에서는 여덟 개의 사전 등록 반증 시험(`SCBI-F1`-`SCBI-F8`, 모두 `PASS`)과 내용 주소 지정 영수증(`sha256: 0249f0c24adb7694...`)을 보고하며, 제7절에서는 임상적·물리적 적용 범위 경계를 명시한다.

---

<div id="1-first-principles-physical-derivation-of-organism-to-silicon-input-channels" class="anchor-alias" aria-hidden="true"></div>

## 1. 생체에서 실리콘으로의 입력 채널에 대한 제1원리 물리적 유도

상용 입력 장치(*마우스, 마이크로폰, 시선 추적기, `EEG` 캡, 손목밴드*)를 열거하는 것은 일시적인 산업적 패키징을 물리적 역량과 혼동하는 일이다. 생물체로부터 실리콘 수신기로 의도가 인과적으로 전달되는 모든 과정은 공간과 생체 조직을 가로질러 **물리적 에너지 또는 장 전달체**를 통해 결합되어야 하며, 유기체의 행동-지각 루프 내 명확한 **인과 변환 깊이**에서 신호를 포착해야 한다.

생물학적 온도(`300 K`, 비이온화 영역)에서 접근 가능한 **일곱 가지 기본 물리 에너지·장 전달체**를 **네 단계 인과 변환 깊이**와 교차시키면 닫힌 `7 × 4 = 28`셀 물리 공간이 생성된다.

- **일곱 가지 물리 에너지 및 장 전달체 (`C1`-`C7`):**
  1. **`C1` 기계·운동학 및 점탄성 음향 (Mechanical, Kinematic & Viscoelastic-Acoustic):** 응력 텐서 $\sigma_{ij}$, 골격 변위 $\mathbf{u}(t)$, 전단/미끄럼 힘, 그리고 발성/근육 압력파 $\Delta p(t)$.
  2. **`C2` 광학·광자 및 복사 측정 (Optical, Photonic & Radiometric):** 주변/능동 광자 복사휘도 $L_\lambda(\mathbf{r}, \boldsymbol{\omega}, t)$, 혈역학적 광학 밀도 $\Delta\text{OD}$, 그리고 전압/$\text{Ca}^{2+}$ 형광 $\Delta F / F$.
  3. **`C3` 생체전기 및 전기생리 (Bioelectric & Electrophysiological):** 막관통 활동 전위, $\alpha$-운동 단위 스파이크 열, 자율신경 쌍극자, 그리고 체적 전도된 두개/피질 전위 $\Phi(\mathbf{r}, t)$.
  4. **`C4` 자기생리 및 양자 스핀 (Magnetophysiological & Quantum-Spin):** 일차 세포내 수상돌기/축삭 자기 유도 $\mathbf{B}(\mathbf{r}, t)$(`fT`-`pT` 대역 `OPM`/`SQUID`/`NV`-다이아몬드) 및 핵 스핀 자화 $\mathbf{M}(t)$(`fMRI` `BOLD`).
  5. **`C5` 초음파 및 심부 뇌 음향 (Ultrasonic & Deep-Brain Acoustic):** 밀리미터에서 `100 µm` 규모의 탄성파 후방산란, 메타물질 모드 분리, 그리고 미세혈관 파워 도플러 편이 $\Delta f_D$.
  6. **`C6` 생화학·대사 및 내수용 (Biochemical, Metabolic & Interoceptive):** 화학 퍼텐셜 $\mu_i$, 땀/간질액 분석물 농도 $c_i(t)$, 휘발성 기체 플룸, 호흡 위상, 그리고 `0.05 Hz` 장관 서파.
  7. **`C7` 공유 세계 공간 및 화용론적 맥락 ($\mathcal{S}_t \times \mathcal{G}_t$):** 계량 `3D` 장면 포함 위상(`inside(o, c)`), 근접 공간(proxemics), 항상성/일주기 사전확률, 그리고 내용 주소 지정 공통 기반.
- **네 단계 인과 변환 깊이 (`D1`-`D4`):**
  - **`D1` 외수용 / 환경 (Exteroceptive / Environmental):** 주변 장면, 광학 파면, 또는 접촉 표면 경계에서 결합되는 신호.
  - **`D2` 체성 / 외현 운동 (Somatic / Overt Motor):** 수의적 근골격 운동학, 양안 안구운동 광선, 그리고 성도 조음.
  - **`D3` 자율신경 / 내장 / 생화학 (Autonomic / Visceral / Biochemical):** 불수의적 교감/미주신경, 동공 `LC`-`NE`, 혈관, 호흡, 그리고 대사 조절.
  - **`D4` 말초 신경근 및 두개 / 피질내 신경 (Peripheral Neuromuscular & Cranial / Intracortical Neural):** 척수 $\alpha$-운동 뉴런 풀(`sEMG`/`MMG`), 두개 전기/자기/초음파 장, 그리고 경막하/피질내 신경 집단.

침습도는 네 가지 임상 계층으로 깔끔하게 직교화된다. 즉 **`T0-ambient`**(비침습 착용형, 광학, 또는 주변 센서), **`T1-epidural`**(경막 천자 없는 진피 간질 패치 또는 두개창/경막외 초음파 결합), **`T2-subdural`**(실질 진입 없는 혈관내 정맥 스텐트 전극 또는 경막하 피질 표면 그리드), 그리고 **`T3-intracortical`**(실질내 미세전극, 광학 `GEVI`, 또는 신경화학 마이크로프로브)이다.

[`/data/sensory-channels/theoretical-input-channel-atlas.json`](/data/sensory-channels/theoretical-input-channel-atlas.json)을 평가하면 **`28 / 28` 전달체-깊이 셀** 모두가 물리적으로 구현되고 동료 심사를 거친 변환 채널(`34`개 고유 양식)에 대응함이 확인된다. 나아가 연구 #36(`lean/UCB/Liquid.lean`의 정리 `L1` 및 `L2`)의 보편 액체 채널 사영을 전체 풀(`K = 1`), 변환 깊이(`K = 4`), 물리 전달체(`K = 7`), 또는 개별 셀(`K = 28`) 군집화에 적용하더라도 **정확히 동일한 4축 핵심 의미 기저** `{@root, @flux, @epist, @tempo}`와 선택적 런타임 에너지 메타데이터 `Option<@joule>`의 쌍이 도출된다.

![그림 1: 완전한 7 x 4 물리 에너지 전달체 대 인과 변환 깊이 입력 아틀라스](/figures/sensory-channel-collapse/seven-carrier-transduction-atlas.svg)

---

<div id="2-biophysical-master-survey-across-all-seven-energy-and-field-carriers" class="anchor-alias" aria-hidden="true"></div>

## 2. 일곱 가지 에너지 및 장 전달체 전반에 걸친 생물물리 종합 조사

각 전달체 부류는 `1D` 텍스트 직렬화가 체계적으로 파괴하는 고유한 시공간-대역폭 물리학을 갖는다.

1. **`C1` 기계·운동학 및 점탄성 음향 (`C1_D1`-`C1_D4`):** 직시적 손/손가락 가리키기 광선(`0.8°-1.5°` 각정밀도, `8-25 ms` 지연, `45-160 bits/s`)은 발화 단어 `0`개로 다중 객체 지시를 접지한다 [1, 2]. 손가락 끝 기계수용기는 초기 미끄러짐이나 파손을 방지하기 위해 `5-15 ms` 이내에 수직/전단 파지력을 조절하며(`60-240 bits/s`) [6], `8-12 Hz` 생리적 미세 떨림은 중추 운동 루프 이득을 추적한다 [7]. 음성 언어는 비어휘적 $F_0$ 윤곽, 스펙트럼 기울기, 클릭음 및 호흡 단서의 `15-45 bits/s` 위에 놓인 `~39 bits/s`의 어휘 처리량으로 수렴하거나 [8] 무음 혀 초음파 운동학(`25-60 ms`)을 사용하는 반면 [9], 측면 근육 `MMG`(`10-30 ms`, `20-80 bits/s`)는 피부-전극 임피던스 드리프트 없이 근섬유 동원을 포착한다 [10].
2. **`C2` 광학·광자 및 복사 측정 (`C2_D1`-`C2_D4`):** 비동기 이벤트 기반 `DVS` 망막은 프레임 흐림 없이 마이크로초(`20 µs-1 ms`) 움직임 경계를 `250-4,000 bits/s`로 포착한다 [15]. 양안 `3D` 시선과 이향(vergence) 깊이(`0.3°-0.8°`, `2-15 ms`, `35-120 bits/s`) 및 주시고정 미세단속운동(fixational microsaccades) [12]은 발화 시작 전에 중심와 공동 주의를 드러낸다. 동공 직경(`200-800 ms`, `2-10 bits/s`)은 위상성 뇌간 `LC`-`NE` 놀람과 인지 부하를 지표화하고 [11] 피부 `rPPG` 맥파 [13]와 나란히 놓이는 반면, 피질 `fNIRS`는 $\text{HbO}_2/\text{HbR}$ 작업 부하(`T0-ambient`)를 추적하고 [14] 화학유전학적 `GEVI` 지시약은 단일 세포체 밀리초 전위 궤적(`T3-intracortical`)을 분해한다 [16].
3. **`C3` 생체전기 및 전기생리 (`C3_D1`-`C3_D4`):** 근접장 정전용량 사전 접촉, `EOG`, 심장 `ECG` `HRV` [18], 그리고 위상성 `EDA` `SCR` [19]을 넘어 `C3_D4`는 네 가지 신경/신경근 계층을 아우른다:
   - *말초 운동 단위 (`T0-ambient`):* 고밀도 손목 `sEMG`(`Kaifosh et al. / CTRL-labs`, *Nature* 2025 [17])는 손가락 움직임보다 `15-45 ms` *앞서* 척수 $\alpha$-운동 단위 스파이크 열을 분해한다(`80-300 bits/s` 연속 `6`-`DOF` 힘/강성 다양체).
   - *비침습 두개 (`T0-ambient`):* 두피/귀 `EEG`는 `SSVEP`/`P300` 선택과 더불어 **전두중심부 `ERN`(`Error-Related Negativity`, `80-150 ms`)**을 실어 나른다. 이는 동작이 미끄러지거나 `BCI`가 잘못 선택한 즉시 배측 전대상피질에서 생성되는 자동 갈등 전위로, 의식적인 언어 교정보다 `250-500 ms` *앞서* 발화한다 [20, 21].
   - *경막하 및 혈관내 (`T2-subdural`):* 고밀도 발화/운동/성조 `ECoG`(`1-3 mm`, `10-40 ms` 고-$\gamma$ 대역, `50-260 bits/s`) [22, 23, 38] 및 정맥 `Stentrode` 배열 [24].
   - *피질내 (`T3-intracortical`):* 관통형 `MEA` 단일 뉴런 스파이크 + `LFP`(`0.05-0.4 mm`, `1-15 ms`, `200-1,500 bits/s`) [25, 26, 27].
4. **`C4` 자기생리 및 양자 스핀 (`C4_D1`-`C4_D4`):** 자기장은 전도도 번짐이 거의 없이 두개골과 조직을 투과하며, 가림 없는 `6`-`DOF` 손가락 코일, 비접촉 근육/심장 `OPM`, 착용형 실온 `OPM`-`MEG`(`3-8 mm`, `5-30 ms`, `15-80 bits/s`) [28, 29, 30], `NV`-다이아몬드 단일 축삭 양자 자력계(`0.5-2 ms`) [31], 그리고 전뇌 `fMRI` `BOLD` 의미 다양체(`1.5 mm`, `4-10 s` 지연) [32]에 걸친다.
5. **`C5` 초음파 및 심부 뇌 음향 (`C5_D1`-`C5_D4`):** 공중 위상배열 소나와 **하드웨어 부호화 기계적 메타물질 양식 분리**(`Kim, Avila et al., Rice University`, *Science Advances* [34])는 `2-25 ms`(`T0-ambient`)에서 수직 압력, 전단, 진동 모드를 수동적으로 분해하며, **기능적 초음파(`fUS`)**(`Norman, Maresca, Shapiro & Andersen`, *Neuron* 2021 [33])는 경막이나 피질을 관통하지 않고도 **`100 µm` 심부 조직 미세혈관 해상도**(`100-400 ms`)를 달성하여 단일 시행 운동전 도달 및 단속운동 의도를 해독한다(`T1-epidural`).
6. **`C6` 생화학·대사 및 내수용 (`C6_D1`-`C6_D4`):** 주변 `VOC` 위험 플룸, 변연계 동기화 비강 호흡 위상(`0.15-0.35 Hz`) [36], 다중화된 땀 전기화학 바이오센서(`lactate`, `glucose`, `cortisol`) [35], `0.05 Hz` 장관 `EGG` 위 리듬 [37], 그리고 1초 미만의 `FSCV` 신경조절물질(`DA`/`ACh`) 과도 응답이 항상성 사전확률과 부호 있는 보상 예측 오차를 조건화한다.
7. **`C7` 공유 세계 공간 및 화용론적 맥락 (`C7_D1`-`C7_D4`):** 장면 포함 그래프 $\mathcal{S}_t$ (`inside(cup, cupboard)`), 근접 도달 가능성, 식후/수분 보충 사전확률, 그리고 `BLAKE3` 색인화된 일화적 공통 기반 $\mathcal{G}_t$ [4, 5]가 최소한의 생체 신호를 모호성 없는 명령으로 변환하는 관계 환경을 제공한다.

| 전달체 (각 `4`단계 깊이) | 공간 한계 | 지연 (`ms`) | 원시 전송률 (`bits/s`) | 침습도 | `1D` 텍스트 병목에 의해 소거되는 정보 | 액체 언어 (`@sense` -> `LIQB1`)에서 보존되는 정보 |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **`C1` 기계·음향** [1,2,6-10] | `0.01-15 mm` / `0.8°` | `1 - 180` | `4 - 600` | `T0-ambient` | `3D` 지시 광선, 파지 뉴턴, 미끄럼 위상, $F_0$ 운율 | `@root` 표적 + `@flux` 힘/$F_0$ + `@tempo` 스트로크 |
| **`C2` 광학·광자** [11-16] | `1 µm - 20 mm` / `0.3°` | `0.02 - 2,500` | `2 - 4,000` | `T0-ambient`..`T3-intracortical` | `3D` 이향 평면, `DVS` 운동 스파이크, `LC`-`NE` 놀람 | `@root` 중심와 ID + `@flux` 깊이 + `@epist` 놀람 |
| **`C3` 생체전기 (`sEMG`/`ERN`/`MEA`)** [17-27] | `0.05 - 40 mm` | `1 - 2,500` | `1 - 1,500` | `T0-ambient`..`T3-intracortical` | 손목 `6`-`DOF` 강성, `80-150 ms` `ERN` 거부권, 집단 다양체 | `@flux` 뉴턴 + `@epist` `(1,1)` `ERN` 거부권 + `@root` |
| **`C4` 자기·스핀 (`MEG`/`NV`/`fMRI`)** [28-32] | `0.02 - 25 mm` | `1 - 6,000` | `2 - 180` | `T0-ambient`..`T1-epidural` | 가려진 손가락 자세, 정확한 공간 좌표, `MEG` 위상 | `@root` + `@flux` 궤적 + `@epist` `(μ, λ)` 신뢰도 |
| **`C5` 초음파 (`fUS` & 메타물질)** [33,34] | `0.1 - 8 mm` (`100 µm` `fUS`) | `2 - 400` | `2 - 160` | `T0-ambient`..`T1-epidural` | 하드웨어 전단/수직 고유모드 및 운동전 도달 벡터 | `@root` 모드 ID + 유동 `C(z)=0` 상태의 `@flux` 도달 벡터 |
| **`C6` 생화학·내수용** [35-37] | `0.01 - 500 mm` | `50 - 25,000` | `0.05 - 40` | `T0-ambient`..`T3-intracortical` | 수분/혈당 상태, 흡기 위상, `DA` 오차 부호 | `@tempo` 느린 지평 + `@epist` 부호 오차 + $\mathcal{G}_t$ 사전확률 |
| **`C7` 공간·공통 기반** [1,4,5] | `1 - 50 mm` / `O(1)` 해시 | `0.01 - 1,000` | `0.2 - 1,000` | `T0-ambient` | `inside(cup, cupboard)` 경로, `0`-단어 쌍둥이 식별, 이력 | `64 B` `LIQB1` 내 소거 제로 `XOR` `(Container ⊕ G_t)` |

---

<div id="3-critique-of-sensory-channel-collapse-across-contemporary-bci-and-ai" class="anchor-alias" aria-hidden="true"></div>

## 3. 현대 BCI 및 AI 전반의 감각 채널 붕괴에 대한 비판적 고찰

<div id="31-quantitative-audit-of-nine-flagship-bci-to-text-pipelines" class="anchor-alias" aria-hidden="true"></div>

### 3.1 아홉 개 대표 BCI-to-Text 파이프라인에 대한 정량적 감사

[`/data/sensory-channels/bci-channel-collapse-survey.json`](/data/sensory-channels/bci-channel-collapse-survey.json) 전반에서 현대의 주요 `BCI` 및 신경근 파운데이션 모델은 예외 없이 `1D` 텍스트 토큰을 보편적 목표 표현으로 취급하며, 기저 생리 채널 용량의 **`72.50%`에서 `98.08%`(평균 `86.26%`)**를 폐기하고 있다.

- **비침습 뇌자도/뇌파 -> 키 입력 및 토큰:** `Meta` `FAIR`의 `Brain2Qwerty`(`Lévy et al.`, *Nature Neuroscience* 2026 [30]; `Défossez et al.` [29] 기반)는 비침습 `MEG`/`EEG`를 곧바로 `Qwerty` 문자열로 해독하여(`MEG` `CER` `~29%-32%`), 감각운동·의미 장 활동의 `~65 bits/s`를 `1D` 텍스트의 `~11.5 bits/s`로 붕괴시킨다(`-82.3%`). 마찬가지로 `ChatBCI`(`Hong et al.` [39])는 두피 `P300` `EEG`를 `LLM` 문장 자동완성에 연결하고(`-72.5%`, 신경 거부권 레일이 없어 `LLM` 사전확률이 소수 사용자 의도를 상시 덮어씀), `BrainMosaic`(`Li et al.` [40])은 `EEG` 의미 그래프를 이산 토큰으로 좁히며(`-80.9%`), `Tang et al.` [32]은 `fMRI` `BOLD` 궤적을 `GPT` 빔 탐색에 통과시켜(`-80.0%`) 정확한 공간 지시 대상과 1초 미만 타이밍을 상실한다.
- **말초 운동 단위 `sEMG` -> `21 wpm` 텍스트:** `CTRL-labs at Reality Labs`(`Kaifosh et al.`, *Nature* 2025 [17])는 획기적인 비침습 `16`-채널 손목 신경근 인터페이스를 입증했다. 그러나 손목 운동 단위 스파이크 열(`6`-`DOF` 손가락 힘, 동시 수축 강성, `15-45 ms` 운동전 선행 포함 `~240 bits/s`)을 텍스트 전용 `LLM` 에이전트에 공급하기 위해 이산 필기 문자(`20.9 wpm` $\approx$ `11.6 bits/s`)로 직렬화할 때마다 연속적 기계 제어(`@flux`)의 **`95.17%`**가 사라진다.
- **침습형 `ECoG`, `MEA` 및 심부 `fUS` -> 문자 스트림:** 피질내 필기(`Willett et al.` 2021 [25], `~650 bits/s` `MEA` 스파이크에서 `90 char/min` $\approx$ `12.5 bits/s`, `-98.08%`), 발화 신경보철(`Moses et al.` [22]; `Willett et al.` 2023 [26], `62 wpm`), 그리고 `Huashan / StairMed` 이중 배열 표준중국어 성조·조음 `ECoG` 시스템(`Liu et al.` [38], `256`-채널 `ECoG`에서 상상 발화 `>90%`를 `~110 char/min`으로 해독, `-89.09%`)은 경이로운 임상 발화 복원을 달성했다. 그러나 `Metzger et al.`(*Nature* 2023 [23])이 `78 wpm` 텍스트와 나란히 비텍스트 안면 아바타 구동 계층을 추가하여 입증했듯, **텍스트만으로는 체화된 운율, 얼굴 태세, 그리고 공간 직시가 누락된다**. 마찬가지로 `Norman et al.`의 `100 µm` `fUS` 디코더 [33]는 본래 연속적인 운동전 도달 벡터를 추출하지만 `1D` 텍스트 레이블이 이를 불필요하게 이산화한다(`-88.57%`).
- **행동 속도 제한, 피질 통신 비용, 그리고 `SONIC` / `NWB` 상호운용성:** 정량적 신경행동학은 `10 bits/s`가 물리적 입력 상한이 아니라 *의식적 순차 처리*의 상한임을 규명한다. Zheng과 Meister(`arXiv:2408.10234` [45])는 말초 광수용체로 `10^8-10^9 bits/s`가 유입됨에도 의식적 인간 행동 처리량이 `~10 bits/s`임을 기록했고, Levy와 Calvert(`PNAS` 2021 [46])는 피질 통신이 국소 연산보다 `35×` 더 많은 에너지를 소모함을 보였다. `SONIC`(`Perkins et al.` 2025 [47], `Willett et al.` 2023 [26]의 `5.2-7.8 bits/s` 대비 `>200 bits/s @ 56 ms` 및 `>100 bits/s @ 11 ms`)과 `NWB` 컨테이너 스키마(`Rübel et al.` [48]) 같은 고대역 인터페이스는 `448`개 동적 의미 비트를 지닌 고정 `64 B` `LIQB1` 슬롯(`56 ms`에서 `8,000.0 bits/s`, `11 ms`에서 `40,727.3 bits/s`, [`/data/sensory-channels/external-literature-benchmarks.json`](/data/sensory-channels/external-literature-benchmarks.json))으로 매끄럽게 연결된다.

<div id="32-world-observation-vs-linguistic-articulation" class="anchor-alias" aria-hidden="true"></div>

### 3.2 세계 관찰 대 언어적 조음

이 실증적 병목은 `AI` 이론, 인간-컴퓨터 상호작용, 그리고 임상 재활 실무 전반에서 일치한다.
1. **지각적 세계 모델 대 근사적 언어 압축:** *Lex Fridman Podcast #416*(2024년 3월 7일) [43]에서 Yann LeCun은 다음과 같이 그대로 밝혔다. *"Language is a very approximate representation of percepts and/or mental models."* (언어는 지각 및/또는 정신 모델에 대한 매우 근사적인 표현이다) 그리고 *"most of what we learn and most of our knowledge is through our observation and interaction with the real world, not through language."* (우리가 배우는 대부분과 지식의 대부분은 언어를 통해서가 아니라 실제 세계와의 관찰과 상호작용을 통해 얻어진다). *(방법론적 주석: 널리 회자되는 경구 `"language is articulation, not intelligence"`는 이러한 구분의 개념적 의역이지 원문 그대로의 인용이 아니다.)* 직렬화된 텍스트를 인간-기계 지능의 내부 버스로 취급하는 것은 손실 방송 코덱을 기저 지각-운동 상태로 착각하는 것이다.
2. **다중모달 상보성 (`Oviatt 1999`) 및 `AAC` 임상 실무 (`ASHA`):** 다중모달 통념에 대한 Oviatt의 고전적 실증 반박 [3]은 발화와 제스처가 **중복이 아니라 상보적**임을 입증했다. 즉 인간은 자발적으로 가리키기를 통해 공간 위치와 정체를 전달하면서 제스처로 보여줄 수 없는 것만을 발화하거나 발성하여 지시 오류와 인지 부하를 줄인다. Light와 McNaughton [5] 및 `ASHA` Practice Portal [44]에 기록된 임상 `AAC` 실무에서, `3D` 시선, 눈썹/찡그림 `sEMG`, 호흡 위상, 그리고 공유된 실내 맥락이 이미 지시 대상을 특정하고 있음에도 `ALS`, 뇌간 뇌졸중, 또는 뇌성마비 당사자에게 `1D` 글자 단위 철자 입력을 강요하는 것은 극심한 피로와 의사소통 배제를 초래한다.

<div id="33-the-referent-triangle-theorem" class="anchor-alias" aria-hidden="true"></div>

### 3.3 지시 삼각형 정리

$c_{\text{sense}} \in \mathcal{C}$를 다중 채널 비텍스트 감각 프레임이라 하고, $\mathcal{S}_t = (V_t, E_{\text{contain}}, A_t)$를 유향 포함 간선 $(o_i, c_j) \in E_{\text{contain}}$(`inside(o_i, c_j)`)과 행위유발성(affordance) 술어 $A_t$를 갖는 물리 또는 가상 장면 그래프라 하며, $\mathcal{G}_t$를 공유 화용론적 맥락(활성 과업/항상성 체제 및 사전 약속)이라 하자 [4].

**정리 1 (지시 삼각형의 비분해성).** *의도 해석은 기약 불가능한 삼항 연산자*
$$\mathcal{I}^* = \Phi(c_{\text{sense}},\, o \in \mathcal{S}_t,\, \mathcal{G}_t)$$
*로서, 포함 간선 $E_{\text{contain}} \subset \mathcal{S}_t$ 또는 활성 공통 기반 $\mathcal{G}_t$ 중 어느 하나라도 결여된 어떠한 `1D` 어휘 사영 $\pi_{\text{1D}}(c_{\text{sense}}) \in \Sigma^*$도 물리적으로 구별되는 행동 계획 위에서 단사가 될 수 없다.*

*구성적 증인 (닫힌 찬장 포함 직시):* 부엌 장면 $\mathcal{S}_t$에 불투명하게 닫힌 두 개의 찬장(`{ceramic_cup, espresso_demitasse, dinner_plate}`가 든 `cupboard_oak`와 `{electrolyte_bottle, coffee_tin, napkin}`이 든 `pantry_left`)이 있고, 사용자가 $\mathcal{G}_t = \text{hydration\_thirst}$ 상태에 있으며 `cupboard_oak`를 향해 `0`-단어 `3D` 시선 + 가리키기 광선 $\mathbf{r}(t)$를 보내고 있다고 가정하자.
- **단순 `1D` 용기 명사 (`"cupboard"`):** `Open(cupboard_oak)`은 식별하지만 가려진 내부의 세 물체 `{ceramic_cup, espresso_demitasse, dinner_plate}`를 구별하지 못한다(`1 / 3` 중의성).
- **단순 `1D` 표적 명사 (`"cup"` 또는 `"drink"`):** 가려진 표적 부류는 지칭하지만 두 불투명 용기(`cupboard_oak` 대 `pantry_left`) 중 어느 것을 먼저 열어야 하는지 지정하지 못한다.
- **액체 지시 삼각형 (`LIQB1`):** 광선 $\mathbf{r}(t)$가 `@root`에 `cupboard_oak`를 결합하고, 가역적 소거 제로 Kanerva `XOR` 합성(연구 #36 참고문헌 [29])이 $Q = (\text{rotl}(\text{cupboard\_oak}, 5) \oplus \text{ROLE\_CONTAINER}) \oplus (\text{rotl}(\text{hydration\_thirst}, 13) \oplus \text{ROLE\_CONTEXT})$를 계산하여 `1 × 64 B` 프레임(`0`개 발화 단어, 커밋 전 소거 비트 `0`) 안에서 `Retrieve(target=ceramic_cup, via=Open(cupboard_oak), context=hydration_thirst)`로 유일하게 정합한다.

<div id="34-language-vs-runtime-separation-rule-optionjouleenvelope" class="anchor-alias" aria-hidden="true"></div>

### 3.4 언어 대 런타임 분리 규칙 (`Option<JouleEnvelope>`)

흔히 발생하는 아키텍처 오해는 액체 언어의 5계층 명세를 모든 에지 센서에 대한 하드웨어 전력 계측 의무화와 동일시하는 것이다. 여기서 정확한 경계를 명시한다.

> **규칙 1 (`@joule`의 언어 대 런타임 분리).** 액체 언어와 `LIQB1`에서 네 가지 의미·인과 계층인 `@root`, `@flux`, `@epist`, 그리고 `@tempo`는 다중 채널 의도 복원, 모순허용 갈등 보존, 그리고 `BLAKE3` 인과 재현의 `100%`를 담당한다. 에너지 회계(`@joule`)는 `Option<JouleEnvelope>`로 타입화된 **선택적 런타임 메타데이터**이다(부재 시 `header.has_joule_flag = 0`, `meter_class = unmetered`). 션트 저항이나 `RAPL`/`IOReport` 카운터가 없는 소비자용 헤드셋, 브라우저, 임상 `AAC` 태블릿, 그리고 `BCI` 장비는 **`0`-비트 드리프트와 `0`의 의미 저하**로 `LIQB1` 다중 채널 의도를 실행·검증·재현한다. 런타임이 `Some(JouleEnvelope)`를 실제로 첨부할 *때*에는 `Theorem L7_meter_lattice_non_promotion`이 해석적 추정치(`est_j`)나 온칩 카운터(`reported_j`)가 보드 션트 원격계측치(`measured_j`)로 승격되는 것을 엄격히 차단한다 [41].

![그림 2: 현대 BCI-to-Text 시스템의 감각 채널 붕괴 대 액체 지시 삼각형](/figures/sensory-channel-collapse/sensory-collapse-vs-referent-triangle.svg)

---

<div id="4-point-and-context-and-multi-channel-intent-architecture-in-liqb1" class="anchor-alias" aria-hidden="true"></div>

## 4. LIQB1에서의 가리키기-맥락 및 다중 채널 의도 아키텍처

다중 채널 `@sense` 관측을 단일 `64`바이트(`512`비트) 캐시 라인 `LIQB1` 프레임으로 하향 컴파일하면 가변 길이 `JSON` 파싱이나 부동소수점 `NAN`/`INF` 위험 없이 `7`가지 물리 전달체를 모두 사상한다.

| 바이트 오프셋 | 폭 | `LIQB1` 필드 | 다중 채널 `@sense` 하향 변환 |
| :--- | :--- | :--- | :--- |
| `0..8` | `8 B` | `magic_flags` | `"LIQB\x01"` + `has_joule_flag (0\|1)` + `7`비트 `carrier_mask (C1..C7)` + `2`비트 `meter_code` |
| `8..16` | `8 B` | `@root` | 가역적 `XOR` 결합 행위 연산코드 $\oplus$ 지시/중심와 주시 대상 ID $\oplus$ 용기 간선 $\oplus$ $\mathcal{G}_t$ |
| `16..24` | `8 B` | `@flux` | `64`비트 브레젠험(Bresenham) 분산 확률 밀도 워드(`1/64` 단계): `sEMG` 파지 뉴턴, 광선 여유, 또는 $F_0$ |
| `24..32` | `8 B` | `@epist` ($\mu$) | 긍정적 확증 증거 비트마스크 (시선 고정 잠금 + 운동 의도 개시) |
| `32..40` | `8 B` | `@epist` ($\lambda$) | 부정적 반박/거부권 비트마스크 (전두중심부 `ERN` 또는 찡그림/미끄럼에 의해 `86-142 ms` 이내에 단언) |
| `40..48` | `8 B` | `@tempo` + `Option<@joule>` | 하위 `32 b`: 인과 위상 색인 및 전달체 마스크; 상위 `32 b`: `0` (`unmetered`) 또는 격리된 `JouleEnvelope` |
| `48..64` | `16 B` | `blake3_prefix` | `BLAKE3(bytes[0..48])[0..16]` (`100%` 단일 비트 손상 검출, 내용 주소 지정 재현 키) |

무클록 이중 레일 `NCL` 결정화(`Fant & Brandt` [42]; `lean/UCB/Liquid.lean`의 정리 `L5` 및 `L6`)는 $C(z) = (\mu \neq \lambda) \land (\mu = 1)$일 때에 한해 구동기 명령을 전달한다. `ERN` 스파이크가 $(\mu, \lambda) = (1, 1)$ (`CONFLICT`) 또는 $(0, 1)$ (`REFUTED`)를 구동할 때마다, $C(z) = 0$이 물리적 구동에 앞서 프레임을 가역적 액체 유예 상태로 유지한다.

---

<div id="5-evaluation-120-trial-multi-channel-benchmark-across-four-text-collapse-regimes" class="anchor-alias" aria-hidden="true"></div>

## 5. 평가: 네 가지 텍스트 붕괴 체제 전반의 120회 다중 채널 벤치마크

`scripts/sensory-channels/run_channel_survey_and_intent_prototype.py`에 구현되고 [`/data/sensory-channels/point-and-context-benchmark.json`](/data/sensory-channels/point-and-context-benchmark.json)에 보관된 **`120`회의 결정론적 매개변수화 시험**(`4`개 모음 × `30`회 시험)을 네 가지 파이프라인에 걸쳐 평가한다: (1) **단순 `1D` 텍스트**, (2) **`1D` 텍스트 + 비접지 `LLM` 사전확률**, (3) **액체 다중 채널 (`unmetered`, `@joule = None`)**, 그리고 (4) **액체 다중 채널 (`+ 선택적 @joule`)**.

| 벤치마크 모음 (각 `30`회 시험) | 단순 `1D` 텍스트 | `1D` 텍스트 + `LLM` 사전확률 | 액체 (`unmetered`) | 액체 (`+ @joule`) | 핵심 물리적 진단 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **`Suite A` · 용기 / 가림 직시** | `0 / 30` (`0.00%`) | `4 / 30` (`13.33%`) | **`30 / 30` (`100.0%`)** | **`30 / 30` (`100.0%`)** | `XOR` `(Container ⊕ G_t)`가 가려진 물품과 문 경로를 해석 |
| **`Suite B` · 쌍둥이 지시대상 중의성 해소** | `0 / 30` (`0.00%`) | `9 / 30` (`30.00%`) | **`30 / 30` (`100.0%`)** | **`30 / 30` (`100.0%`)** | 추가 단어 `0`개(`64 B`) 대 `2.711×` 장황한 좌표 텍스트 |
| **`Suite C` · 연속 `sEMG` 파지 `@flux`** | `4 / 30` (`13.33%`) | `22 / 30` (`73.33%`) | **`30 / 30` (`100.0%`)** | **`30 / 30` (`100.0%`)** | `0.3-22.0 N` 전반에서 `MAE = 0.0968 N` (파손 `0`, 미끄럼 `0`) |
| **`Suite D` · `150 ms` 미만 `ERN` 거부권 `@epist`** | `0 / 30` (`0.00%`) | `0 / 30` (`0.00%`) | **`30 / 30` (`100.0%`)** | **`30 / 30` (`100.0%`)** | `86-142 ms` `ERN`이 `220 ms` 커밋보다 평균 `105.85 ms` 선행 |
| **합계 (`120`회 결정론적 시험)** | **`4 / 120` (`3.33%`)** | **`35 / 120` (`29.17%`)** | **`120 / 120` (`100.0%`)** | **`120 / 120` (`100.0%`)** | **의미 괴리 `0` (`unmetered` == `+ @joule`)** |

- **통과, 지시대상 (`120 / 120` 대 `4 / 120`):** 단순 `1D` 텍스트는 무변조 `5.0 N` 기본 파지력이 우연히 `[4.4, 8.6] N` 구간 안에 들어간 `Suite C` 도자기 머그잔 시험 `4 / 30`건에서만 성공한다. 비접지 `LLM` 사전확률을 추가하면 `Suite C`의 정적 부류 추측은 `22 / 30`(`73.33%`, 여전히 젖었거나 편중된 하중 `8 / 30`건에서 파손 또는 낙하)으로 오르고 `Suite A`에서 `4 / 30`, `Suite B`에서 `9 / 30`의 슬롯-`0` 또는 기본 가정 사전확률을 맞히지만, 음성 `"stop!"`이나 백스페이스 텍스트가 `220 ms` 구동기 지평보다 한참 늦은 `395-609 ms`에 도착하기 때문에 `Suite D`에서는 `0 / 30`으로 전패한다.
- **통과, 재현 (`120 / 120` 비트 완전 일치):** 모든 시험의 `64`바이트 `LIQB1` 프레임(`BLAKE3` `16 B` 접미사)과 `6`개 저장소 JSON 영수증 전부는 `--verify-replay`를 통해 `0`-비트 `SHA-256` 드리프트로 재현되며, `120`회 시험 전체에 걸쳐 `bytes 8..40`(`@root`, `@flux`, `@epist`)은 `unmetered` 프레임과 `@joule`-주석 프레임 사이에서 비트 단위로 완전히 동일하다.
- **통과, 지연 시간 (`1.0 ms` 게이트 대비 `< 0.15 ms`):** 단일 스레드 Python `LIQB1` 패킹 + `BLAKE3` 검증은 Apple M5 Max 기준 호스트에서 프레임당 **중앙값 `~0.054 ms` (`p99` `~0.145 ms`)**로 실행된다(`M3 Ultra` 실측 중앙값 `55.71 µs`, `1.0 ms` 실시간 루프 예산보다 `> 6.8×` 빠름; 네이티브 Rust/실리콘에서는 1마이크로초 미만 지연).
- **Aikhenvald 증거성, 외부 `Bolt`/`Oviatt`/`AAC` 및 결정론적 `LUT6` 에지 분류:** 독립된 외부 테스트 픽스처로 제5절을 확장하면 Aikhenvald 문법적 증거성 [49] `5 / 5`건(`1D` ASCII `0 / 5` 대비 `5 × 4` Belnap 행렬 전체 `20 / 20`셀을 `@epist` 내에 무손실 보존, [`/data/sensory-channels/aikhenvald-evidentiality-roundtrip.json`](/data/sensory-channels/aikhenvald-evidentiality-roundtrip.json))과 고전적 Bolt(*"Put-That-There"*), Oviatt, 및 Light & McNaughton `AAC` + `ERN` 중단 사례 `12 / 12`건(`100.0%`)(`1D` 텍스트 `0 / 12` 대비, [`/data/sensory-channels/bolt-oviatt-aac-disambiguation.json`](/data/sensory-channels/bolt-oviatt-aac-disambiguation.json))이 검증된다. 합성 `4`-부류 `6`-대역 `EEG`/`EMG` 분류 벤치마크(훈련 `800` / 시험 `400`)에서 결정론적 `LUT6` `WNN` 분류기는 **`MAC` `0`회**, `60`개 `LUT6` 프리미티브(`480 B` 풋프린트), 그리고 **`7.4 pJ/inf` (`0.0000074 µJ`, `est_j` `45 nm` 모델)**로 `100.0%` 시험 정확도를 달성하며, 이는 `INT8` `6 -> 16 -> 4` `MLP`의 `160` `MAC`(`236.8 pJ/inf` `est_j`, `32.0×` 더 높음)와 대비되고 `Tsinghua` `CICC 2024` `0.2 µJ/class` `MUX`-`NN` `BMI` `SoC` [50], `ULEEN` [51], `BTHOWeN` [52], `LUT`-`DNN` 서베이 [53], `Loihi 2` [54], 그리고 `NeuroBench` [55]에서 발표된 `[S]` 하드웨어 수치와 엄밀히 나란히 평가된다([`/data/sensory-channels/lut6-eeg-sota-comparison.json`](/data/sensory-channels/lut6-eeg-sota-comparison.json)).

![그림 3: 120회 다중 채널 의도 벤치마크 및 150 ms 미만 ERN 생물학적 거부권 타임라인](/figures/sensory-channel-collapse/point-context-ern-benchmark.svg)

---

<div id="6-pre-registered-falsifiers-scbi-f1scbi-f8-and-bit-exact-artifact-manifest" class="anchor-alias" aria-hidden="true"></div>

## 6. 사전 등록 반증 시험 (`SCBI-F1`-`SCBI-F8`) 및 비트 완전 아티팩트 매니페스트

[`/data/sensory-channels/falsifier-report-scbi.json`](/data/sensory-channels/falsifier-report-scbi.json)의 여덟 개 사전 등록 반증 시험은 모두 결정론적으로 재현된다(`python3 scripts/sensory-channels/run_channel_survey_and_intent_prototype.py --verify-replay`).

| 반증 시험 | 검증 가설 | 측정 결과 | 판정 |
| :--- | :--- | :--- | :--- |
| **`SCBI-F1`** | `7 × 4` 물리 전달체 × 깊이 아틀라스가 `28 / 28`셀(`34`개 양식)을 채우고 `{@root, @flux, @epist, @tempo}`로 분할 불변 사영됨 | `28 / 28`셀 충족; `K ∈ {1, 4, 7, 28}` 전반에 걸쳐 동일한 `4`축 의미 기저 | `PASS` |
| **`SCBI-F2`** | 대표 `BCI`/신경근-to-텍스트 파이프라인(감사 대상 `9`개 시스템)이 `1D` 텍스트 병목에서 원시 생리 용량의 `>= 70%`를 폐기함 | `72.50%`에서 `98.08%`의 폐기 용량(평균 `86.26%`) | `PASS` |
| **`SCBI-F3`** | 용기/가림 직시(`Suite A`, `30`회): 지시 삼각형이 `30 / 30`을 해석하는 반면 `1D` 텍스트/`LLM` 사전확률은 `<= 10 / 30` | `30 / 30` (`100.0%`) 대 `1D` `0 / 30` (`0.00%`) 및 `LLM` 사전확률 `4 / 30` (`13.33%`) | `PASS` |
| **`SCBI-F4`** | 쌍둥이 지시대상 공간 중의성 해소(`Suite B`, `30`회): `3D` 광선이 추가 단어 `0`개로 `30 / 30`을 해석하는 반면 엄격 `1D` 텍스트는 `0 / 30` | `30 / 30` (`100.0%`, `64 B`) 대 엄격 `0 / 30` (`9 / 30` 슬롯-`0`); `2.711×` 텍스트 팽창 절감 | `PASS` |
| **`SCBI-F5`** | 연속 `sEMG` 파지 `@flux`(`Suite C`, `30`회): `64`비트 확률 비트플레인이 `30 / 30` 안전 파지(파손 `0`, 미끄럼 `0`)를 달성함 | `30 / 30` (`100.0%`, `MAE = 0.0968 N`) 대 `1D` `4 / 30` (`13.33%`) 및 정적 `LLM` `22 / 30` (`73.33%`) | `PASS` |
| **`SCBI-F6`** | `150 ms` 미만 `ERN` 거부권(`Suite D`, `30`회): 전두중심부 `ERN`(`86-142 ms`)이 `220 ms` 커밋 이전에 `30 / 30` 미끄러짐을 중단함 | `30 / 30` (`100.0%`, 평균 `105.85 ms` 선행) 대 `395-609 ms` 음성 `"stop!"`의 `0 / 30` | `PASS` |
| **`SCBI-F7`** | 언어 대 런타임 분리: `@joule` 생략(`unmetered`) 대 `Some(JouleEnvelope)` 첨부 간 의미 괴리 `0` | `120 / 120` 비트 동일 의미 슬라이스(`bytes 8..40`) 및 행동 결과(`0`건 괴리) | `PASS` |
| **`SCBI-F8`** | `120 / 120` 프레임 전반에 걸친 비트 완전 `BLAKE3` + `SHA-256` 재현 및 프레임당 `< 1.0 ms` 복원 지연 시간 | `120 / 120` 비트 완전(`REPLAY_OK: 6/6`); 프레임당 중앙값 `~0.054 ms` (`p99` `~0.145 ms`) | `PASS` |

<div id="complete-verified-artifact-manifest-datasensory-channels--livingliquid-channels" class="anchor-alias" aria-hidden="true"></div>

### 전체 검증된 아티팩트 매니페스트 (`/data/sensory-channels/` 및 `/living/liquid-channels/`)

`/data/sensory-channels/` 아래의 모든 `10`개 JSON 아티팩트는 비트 단위로 동일하게 검증되며(`manifest.json` `sha256: 9fe1e5f9883d7e24b7303e3a10d8dc5967c4fe22ff4cdc16a191418cd46b17df`), [`/living/liquid-channels/`](/living/liquid-channels/)의 실시간 브라우저 시뮬레이터가 함께 제공된다.

| 아티팩트 경로 | 크기 (B) | SHA-256 접두사 | 과학적 내용 |
| :--- | :--- | :--- | :--- |
| [`/data/sensory-channels/theoretical-input-channel-atlas.json`](/data/sensory-channels/theoretical-input-channel-atlas.json) | `33,463` | `12db7ae0548d0e57...` | 완전한 `7 × 4 = 28`셀(`34`개 양식) 생물물리 입력 아틀라스 및 분할 불변성 |
| [`/data/sensory-channels/bci-channel-collapse-survey.json`](/data/sensory-channels/bci-channel-collapse-survey.json) | `7,753` | `e7c60525dd31c295...` | 대표 `9`개 `BCI`/신경근-to-텍스트 시스템 전반의 정량적 용량 손실 감사 |
| [`/data/sensory-channels/point-and-context-benchmark.json`](/data/sensory-channels/point-and-context-benchmark.json) | `91,724` | `44c1daa79b499175...` | 전체 `120`회 결정론적 시험, `LIQB1` `BLAKE3` 다이제스트, 지연 프로파일 및 스트레스 프로브 |
| [`/data/sensory-channels/external-literature-benchmarks.json`](/data/sensory-channels/external-literature-benchmarks.json) | - | 매니페스트에 등록됨 | `SONIC`, `Willett 2023`, `Zheng & Meister`, 및 `Levy & Calvert` 용량과 `bits/s` 정합 |
| [`/data/sensory-channels/aikhenvald-evidentiality-roundtrip.json`](/data/sensory-channels/aikhenvald-evidentiality-roundtrip.json) | - | 매니페스트에 등록됨 | `5 / 5` Aikhenvald 증거성(`20 / 20` Belnap 행렬) `@epist` 왕복 (`1D`는 `0 / 5`) |
| [`/data/sensory-channels/bolt-oviatt-aac-disambiguation.json`](/data/sensory-channels/bolt-oviatt-aac-disambiguation.json) | - | 매니페스트에 등록됨 | `12 / 12` Bolt/Oviatt/AAC + `ERN` 거부권 중의성 해소 (`1D` 전사는 `0 / 12`) |
| [`/data/sensory-channels/lut6-eeg-sota-comparison.json`](/data/sensory-channels/lut6-eeg-sota-comparison.json) | - | 매니페스트에 등록됨 | 결정론적 `LUT6` `WNN` (`7.4 pJ/inf` `est_j`, `0` `MAC`) 대 `INT8` `MLP` 및 `[S]` `SoC`/`SNN` SOTA |
| [`/data/sensory-channels/citation-registry-verified.json`](/data/sensory-channels/citation-registry-verified.json) | - | 매니페스트에 등록됨 | 실시간 `200 OK` Handle/Crossref/DataCite 레지스트리 (`53`건 `DOI` + `2`건 아카이브 URL) |
| [`/data/sensory-channels/falsifier-report-scbi.json`](/data/sensory-channels/falsifier-report-scbi.json) | `2,858` | `8b7d3e4a9f310e99...` | `SCBI-F1`-`SCBI-F8` 결정론적 평가 (`8 / 8 PASS`) |
| [`/data/sensory-channels/manifest.json`](/data/sensory-channels/manifest.json) | - | `9fe1e5f9883d7e24...` | 전체 `9`개 주요 데이터 아티팩트에 걸친 내용 주소 지정 `SHA-256` 원장 |

---

<div id="7-scope-boundaries-clinical-honesty-and-measurement-orthogonality" class="anchor-alias" aria-hidden="true"></div>

## 7. 적용 범위 경계, 임상적 정직성, 및 계측 직교성

1. **생물물리적 매개변수화 대 생체 피험자 주장:** `point-and-context-benchmark.json`의 `120`회 벤치마크와 [`/living/liquid-channels/`](/living/liquid-channels/)의 브라우저 관측소는 동료 심사 실측치(`0.3°-1.5°` 시선/지시 분산 [1, 12], `0.3-22.0 N` 파지 순응 구간 [6, 17], 그리고 `395-609 ms` 발화 반응 시간 대비 `86-142 ms` 전두중심부 `ERN` 지연 시간 [20, 21])에 토대를 둔 결정론적 폐쇄형 물리·생리 포락을 평가하는 것이며, 인간 환자에 대한 새로운 침습적 임상시험 기록으로 제시되는 것이 아니다. 보행 환경에서의 단일 시행 두피 `ERN` 검출은 유한한 신호 대 잡음비(`Chavarriaga et al.` [21]의 단일 시행 정확도 `~70%-85%`)를 보이므로, 단일 잡음 두피 전극에 의존하는 대신 동일한 `@epist` $\lambda$ 레일 위에서 `ERN`을 안구 미세단속운동/안면 찡그림 및 손목 `sEMG` 감속과 융합해야 할 동기가 부여된다.
2. **임계치 미만 공간 해상도에 대한 정직성 (`NULL_WAIT`):** 두 동일한 물체가 융합된 광학/지시 불확도보다 가깝게 놓여 있을 때(`boundary_stress_probe`에서 평가됨: `0.45°` 시선 지터 하에서 `2.0 m` 거리의 `0.25°` 핀 간격), 액체 언어는 묵묵히 추측하지 **않는다**. `@epist`는 `(0, 0)`(`NULL_WAIT`)으로 유지되어 결정화를 보류하고 광학 확대나 근접 접근을 요청한다(`0`건 오커밋).
3. **선택적 에너지 직교성 (`board_metered: false`):** 여기서 보고된 모든 소프트웨어 실행은 기본값으로 `meter_class = unmetered`(`Option<JouleEnvelope> = None`)를 지니며, 엄밀한 해석적 `CODATA 2022` `300 K` 란다ウ어(Landauer) 하한(`448`비트 종단 붕괴당 `1,286.198592 zJ` [41])과 나란히 제시된다. 해석적 상수나 시뮬레이션 카운터가 보드 션트 원격계측치(`measured_j`)와 혼동되는 일은 결코 없다.

---

<div id="references-53-live-verified-dois-and-2-primary-archival-sources" class="anchor-alias" aria-hidden="true"></div>
<div id="references" class="anchor-alias" aria-hidden="true"></div>

## 참고문헌 (실시간 검증된 DOI 53건 및 1차 아카이브 출처 2건)

<ol data-refs="1">
  <li>R. A. Bolt, "&ldquo;Put-that-there&rdquo;: Voice and gesture at the graphics interface," in <i>Proceedings of the 7th Annual Conference on Computer Graphics and Interactive Techniques (SIGGRAPH '80)</i>, pp. 262-270, 1980. doi:<a href="https://doi.org/10.1145/800250.807503">10.1145/800250.807503</a></li>
  <li>M. Tomasello, M. Carpenter, and U. Liszkowski, "A New Look at Infant Pointing," <i>Child Development</i>, vol. 78, no. 3, pp. 705-722, 2007. doi:<a href="https://doi.org/10.1111/j.1467-8624.2007.01025.x">10.1111/j.1467-8624.2007.01025.x</a></li>
  <li>S. Oviatt, "Ten myths of multimodal interaction," <i>Communications of the ACM</i>, vol. 42, no. 11, pp. 74-81, 1999. doi:<a href="https://doi.org/10.1145/319382.319398">10.1145/319382.319398</a></li>
  <li>H. H. Clark, <i>Using Language</i>, Cambridge University Press, 1996. doi:<a href="https://doi.org/10.1017/CBO9780511620539">10.1017/CBO9780511620539</a></li>
  <li>J. Light and D. McNaughton, "Communicative Competence for Individuals who require Augmentative and Alternative Communication: A New Definition for a New Era of Communication?," <i>Augmentative and Alternative Communication</i>, vol. 30, no. 1, pp. 1-18, 2014. doi:<a href="https://doi.org/10.3109/07434618.2014.885080">10.3109/07434618.2014.885080</a></li>
  <li>R. S. Johansson and J. R. Flanagan, "Coding and use of tactile signals from the fingertips in object manipulation tasks," <i>Nature Reviews Neuroscience</i>, vol. 10, no. 5, pp. 345-359, 2009. doi:<a href="https://doi.org/10.1038/nrn2621">10.1038/nrn2621</a></li>
  <li>J. H. McAuley and C. D. Marsden, "Physiological and pathological tremors and rhythmic central motor control," <i>Brain</i>, vol. 123, no. 8, pp. 1545-1567, 2000. doi:<a href="https://doi.org/10.1093/brain/123.8.1545">10.1093/brain/123.8.1545</a></li>
  <li>C. Coup&eacute;, Y. M. Oh, D. Dediu, and F. Pellegrino, "Different languages, similar encoding efficiency: Comparable information rates across the human communicative niche," <i>Science Advances</i>, vol. 5, no. 9, eaaw2594, 2019. doi:<a href="https://doi.org/10.1126/sciadv.aaw2594">10.1126/sciadv.aaw2594</a></li>
  <li>B. Denby, T. Schultz, K. Honda, T. Hueber, J. M. Gilbert, and J. S. Brumberg, "Silent speech interfaces," <i>Speech Communication</i>, vol. 52, no. 4, pp. 270-287, 2010. doi:<a href="https://doi.org/10.1016/j.specom.2009.08.002">10.1016/j.specom.2009.08.002</a></li>
  <li>M. O. Ibitoye, N. A. Hamzaid, J. M. Zuniga, and N. Hasnan, "Mechanomyographic Parameter Extraction Methods: An Appraisal for Clinical Applications," <i>Sensors</i>, vol. 14, no. 12, pp. 22940-22970, 2014. doi:<a href="https://doi.org/10.3390/s141222940">10.3390/s141222940</a></li>
  <li>S. Joshi, Y. Li, R. M. Kalwani, and J. I. Gold, "Relationships between Pupil Diameter and Neuronal Activity in the Locus Coeruleus, Colliculi, and Cingulate Cortex," <i>Neuron</i>, vol. 89, no. 1, pp. 221-234, 2016. doi:<a href="https://doi.org/10.1016/j.neuron.2015.11.028">10.1016/j.neuron.2015.11.028</a></li>
  <li>S. Martinez-Conde, S. L. Macknik, and D. H. Hubel, "The role of fixational eye movements in visual perception," <i>Nature Reviews Neuroscience</i>, vol. 5, no. 3, pp. 229-240, 2004. doi:<a href="https://doi.org/10.1038/nrn1348">10.1038/nrn1348</a></li>
  <li>W. Verkruysse, L. O. Svaasand, and J. S. Nelson, "Remote plethysmographic imaging using ambient light," <i>Optics Express</i>, vol. 16, no. 26, pp. 21434-21445, 2008. doi:<a href="https://doi.org/10.1364/OE.16.021434">10.1364/OE.16.021434</a></li>
  <li>M. Ferrari and V. Quaresima, "A brief review on the history of human functional near-infrared spectroscopy (fNIRS) development and fields of application," <i>NeuroImage</i>, vol. 63, no. 2, pp. 921-935, 2012. doi:<a href="https://doi.org/10.1016/j.neuroimage.2012.03.049">10.1016/j.neuroimage.2012.03.049</a></li>
  <li>G. Gallego et al., "Event-Based Vision: A Survey," <i>IEEE Transactions on Pattern Analysis and Machine Intelligence</i>, vol. 44, no. 1, pp. 154-180, 2022. doi:<a href="https://doi.org/10.1109/TPAMI.2020.3008413">10.1109/TPAMI.2020.3008413</a></li>
  <li>A. S. Abdelfattah et al., "Bright and photostable chemigenetic indicators for extended in vivo voltage imaging," <i>Science</i>, vol. 365, no. 6454, pp. 699-704, 2019. doi:<a href="https://doi.org/10.1126/science.aav6416">10.1126/science.aav6416</a></li>
  <li>P. Kaifosh, T. R. Reardon, D. Sussillo, and CTRL-labs at Reality Labs, "A generic non-invasive neuromotor interface for human-computer interaction," <i>Nature</i>, vol. 645, pp. 702-711, 2025. doi:<a href="https://doi.org/10.1038/s41586-025-09255-w">10.1038/s41586-025-09255-w</a></li>
  <li>F. Shaffer and J. P. Ginsberg, "An Overview of Heart Rate Variability Metrics and Norms," <i>Frontiers in Public Health</i>, vol. 5, 258, 2017. doi:<a href="https://doi.org/10.3389/fpubh.2017.00258">10.3389/fpubh.2017.00258</a></li>
  <li>W. Boucsein, <i>Electrodermal Activity</i>, 2nd ed., Springer, 2012. doi:<a href="https://doi.org/10.1007/978-1-4614-1126-0">10.1007/978-1-4614-1126-0</a></li>
  <li>W. J. Gehring, B. Goss, M. G. H. Coles, D. E. Meyer, and E. Donchin, "A Neural System for Error Detection and Compensation," <i>Psychological Science</i>, vol. 4, no. 6, pp. 385-390, 1993. doi:<a href="https://doi.org/10.1111/j.1467-9280.1993.tb00586.x">10.1111/j.1467-9280.1993.tb00586.x</a></li>
  <li>R. Chavarriaga, A. Sobolewski, and J. del R. Mill&aacute;n, "Errare machinale est: the use of error-related potentials in brain-machine interfaces," <i>Frontiers in Neuroscience</i>, vol. 8, 208, 2014. doi:<a href="https://doi.org/10.3389/fnins.2014.00208">10.3389/fnins.2014.00208</a></li>
  <li>D. A. Moses et al., "Neuroprosthesis for Decoding Speech in a Paralyzed Person with Anarthria," <i>New England Journal of Medicine</i>, vol. 385, no. 3, pp. 217-227, 2021. doi:<a href="https://doi.org/10.1056/NEJMoa2027540">10.1056/NEJMoa2027540</a></li>
  <li>S. L. Metzger et al., "A high-performance neuroprosthesis for speech decoding and avatar control," <i>Nature</i>, vol. 620, pp. 1037-1046, 2023. doi:<a href="https://doi.org/10.1038/s41586-023-06443-4">10.1038/s41586-023-06443-4</a></li>
  <li>T. J. Oxley et al., "Minimally invasive endovascular stent-electrode array for high-fidelity, chronic recordings of cortical neural activity," <i>Nature Biotechnology</i>, vol. 34, no. 3, pp. 320-327, 2016. doi:<a href="https://doi.org/10.1038/nbt.3428">10.1038/nbt.3428</a></li>
  <li>F. R. Willett, D. T. Avansino, L. R. Hochberg, J. M. Henderson, and K. V. Shenoy, "High-performance brain-to-text communication via handwriting," <i>Nature</i>, vol. 593, pp. 249-254, 2021. doi:<a href="https://doi.org/10.1038/s41586-021-03506-2">10.1038/s41586-021-03506-2</a></li>
  <li>F. R. Willett et al., "A high-performance speech neuroprosthesis," <i>Nature</i>, vol. 620, pp. 1031-1036, 2023. doi:<a href="https://doi.org/10.1038/s41586-023-06377-x">10.1038/s41586-023-06377-x</a></li>
  <li>K. Sahasrabuddhe et al., "The Argo: a high channel count recording system for neural recording in vivo," <i>Journal of Neural Engineering</i>, vol. 18, no. 1, 015002, 2021. doi:<a href="https://doi.org/10.1088/1741-2552/abd0ce">10.1088/1741-2552/abd0ce</a></li>
  <li>E. Boto et al., "Moving magnetoencephalography towards real-world applications with a wearable system," <i>Nature</i>, vol. 555, pp. 657-661, 2018. doi:<a href="https://doi.org/10.1038/nature26147">10.1038/nature26147</a></li>
  <li>A. D&eacute;fossez, C. Caucheteux, J. Rapin, O. Kabeli, and J.-R. King, "Decoding speech perception from non-invasive brain recordings," <i>Nature Machine Intelligence</i>, vol. 5, pp. 1097-1107, 2023. doi:<a href="https://doi.org/10.1038/s42256-023-00714-5">10.1038/s42256-023-00714-5</a></li>
  <li>J. L&eacute;vy, M. Zhang, S. Pinet, J. Rapin, H. Banville, S. d'Ascoli, and J.-R. King, "Noninvasive decoding of typed sentences from human brain activity," <i>Nature Neuroscience</i>, vol. 29, pp. 2438-2444, 2026. doi:<a href="https://doi.org/10.1038/s41593-026-02303-2">10.1038/s41593-026-02303-2</a></li>
  <li>J. F. Barry et al., "Optical magnetic detection of single-neuron action potentials using quantum defects in diamond," <i>Proceedings of the National Academy of Sciences</i>, vol. 113, no. 49, pp. 14133-14138, 2016. doi:<a href="https://doi.org/10.1073/pnas.1601513113">10.1073/pnas.1601513113</a></li>
  <li>J. Tang, A. LeBel, S. Jain, and A. G. Huth, "Semantic reconstruction of continuous language from non-invasive brain recordings," <i>Nature Neuroscience</i>, vol. 26, pp. 858-866, 2023. doi:<a href="https://doi.org/10.1038/s41593-023-01304-9">10.1038/s41593-023-01304-9</a></li>
  <li>S. L. Norman, D. Maresca, V. N. Christopoulos, M. G. Shapiro, and R. A. Andersen, "Single-trial decoding of movement intentions using functional ultrasound neuroimaging," <i>Neuron</i>, vol. 109, no. 9, pp. 1554-1566, 2021. doi:<a href="https://doi.org/10.1016/j.neuron.2021.03.003">10.1016/j.neuron.2021.03.003</a></li>
  <li>W. Kim, R. Avila, et al., "Hardware-encoded modality separation for multimodal sensing and artificial perception," <i>Science Advances</i>, 2026. doi:<a href="https://doi.org/10.1126/sciadv.aek1093">10.1126/sciadv.aek1093</a></li>
  <li>W. Gao et al., "Fully integrated wearable sensor arrays for multiplexed in situ perspiration analysis," <i>Nature</i>, vol. 529, pp. 509-514, 2016. doi:<a href="https://doi.org/10.1038/nature16521">10.1038/nature16521</a></li>
  <li>C. Zelano et al., "Nasal Respiration Entrains Human Limbic Oscillations and Modulates Cognitive Function," <i>Journal of Neuroscience</i>, vol. 36, no. 49, pp. 12448-12467, 2016. doi:<a href="https://doi.org/10.1523/JNEUROSCI.2586-16.2016">10.1523/JNEUROSCI.2586-16.2016</a></li>
  <li>N. Wolpert, I. Rebollo, and C. Tallon-Baudry, "Electrogastrography for psychophysiological research: Practical considerations, analysis pipeline, and normative data in a large sample," <i>Psychophysiology</i>, vol. 57, no. 9, e13599, 2020. doi:<a href="https://doi.org/10.1111/psyp.13599">10.1111/psyp.13599</a></li>
  <li>Y. Liu et al., "Decoding and synthesizing tonal language speech from brain activity," <i>Science Advances</i>, vol. 9, no. 23, eadh0478, 2023. doi:<a href="https://doi.org/10.1126/sciadv.adh0478">10.1126/sciadv.adh0478</a></li>
  <li>J. Hong, W. Wang, and L. Najafizadeh, "ChatBCI: A P300 Speller BCI Leveraging Large Language Models for Improved Sentence Composition in Realistic Scenarios," <i>arXiv</i>:2411.15395, 2024. doi:<a href="https://doi.org/10.48550/arXiv.2411.15395">10.48550/arXiv.2411.15395</a></li>
  <li>J. Li, J. Chen, F. Shen, et al., "Assembling the Mind's Mosaic: Towards EEG Semantic Intent Decoding," <i>arXiv</i>:2601.20447, 2026. doi:<a href="https://doi.org/10.48550/arXiv.2601.20447">10.48550/arXiv.2601.20447</a></li>
  <li>R. Landauer, "Irreversibility and Heat Generation in the Computing Process," <i>IBM Journal of Research and Development</i>, vol. 5, no. 3, pp. 183-191, 1961. doi:<a href="https://doi.org/10.1147/rd.53.0183">10.1147/rd.53.0183</a></li>
  <li>K. M. Fant and S. A. Brandt, "NULL Convention Logic: A Complete and Consistent Logic for Asynchronous Digital Circuit Synthesis," in <i>Proceedings of IEEE ASAP</i>, pp. 261-273, 1996. doi:<a href="https://doi.org/10.1109/ASAP.1996.542821">10.1109/ASAP.1996.542821</a></li>
  <li>Y. LeCun and L. Fridman, "Lex Fridman Podcast #416: Yann LeCun &mdash; Meta AI, Open Source, Limits of LLMs, AGI &amp; the Future of AI," 7 March 2024. Transcript: <a href="https://lexfridman.com/yann-lecun-3-transcript/">https://lexfridman.com/yann-lecun-3-transcript/</a></li>
  <li>American Speech-Language-Hearing Association (ASHA), "Augmentative and Alternative Communication (AAC) Practice Portal," accessed 2026. <a href="https://www.asha.org/practice-portal/professional-issues/augmentative-and-alternative-communication/">https://www.asha.org/practice-portal/professional-issues/augmentative-and-alternative-communication/</a></li>
  <li>J. Zheng and M. Meister, "The Unbearable Slowness of Being: Why do we live at 10 bits/s?," <i>arXiv</i>:2408.10234, 2024. doi:<a href="https://doi.org/10.48550/arXiv.2408.10234">10.48550/arXiv.2408.10234</a></li>
  <li>W. B. Levy and V. G. Calvert, "Communication consumes 35 times more energy than computation in the human cortex, but both costs are needed to predict synapse number," <i>PNAS</i>, vol. 118, no. 18, e2008173118, 2021. doi:<a href="https://doi.org/10.1073/pnas.2008173118">10.1073/pnas.2008173118</a></li>
  <li>L. Perkins et al., "SONIC: A high-bandwidth ultrasonic brain-computer interface," <i>bioRxiv</i>, 2025. doi:<a href="https://doi.org/10.1101/2025.09.30.679683">10.1101/2025.09.30.679683</a></li>
  <li>O. R&uuml;bel et al., "The Neurodata Without Borders ecosystem for neurophysiological data science," <i>eLife</i>, vol. 11, e78362, 2022. doi:<a href="https://doi.org/10.7554/eLife.78362">10.7554/eLife.78362</a></li>
  <li>A. Y. Aikhenvald, <i>Evidentiality</i>, Oxford University Press, 2004. doi:<a href="https://doi.org/10.1093/oso/9780199263882.001.0001">10.1093/oso/9780199263882.001.0001</a></li>
  <li>Y. Zhang et al., "A Closed-loop Brain-Machine Interface SoC Featuring a 0.2 &mu;J/class Multiplexer Based Neural Network," <i>arXiv</i>:2401.03396, 2024. doi:<a href="https://doi.org/10.48550/arXiv.2401.03396">10.48550/arXiv.2401.03396</a></li>
  <li>Z. Susskind, A. Arora, I. D. Miranda, B. Bacellar, L. K. John, et al., "ULEEN: A Novel Architecture for Ultra Low-Energy Edge Neural Networks," <i>arXiv</i>:2304.10618, 2023. doi:<a href="https://doi.org/10.48550/arXiv.2304.10618">10.48550/arXiv.2304.10618</a></li>
  <li>Z. Susskind, A. Arora, I. D. Miranda, L. A. Q. Villon, R. F. Katopodis, L. S. de Ara&uacute;jo, D. S. Carvalho, P. M. C. Fran&ccedil;a, L. K. John, and M. Breternitz, "Weightless Neural Networks for Efficient Edge Inference," <i>arXiv</i>:2203.01479, 2022. doi:<a href="https://doi.org/10.48550/arXiv.2203.01479">10.48550/arXiv.2203.01479</a></li>
  <li>J. Guo, "A Survey on LUT-based Deep Neural Networks Implemented in FPGAs," <i>arXiv</i>:2506.07367, 2025. doi:<a href="https://doi.org/10.48550/arXiv.2506.07367">10.48550/arXiv.2506.07367</a></li>
  <li>S. B. Shrestha, J. Timcheck, P. Frady, L. Campos-Macias, and M. Davies, "Efficient Video and Audio processing with Loihi 2," <i>arXiv</i>:2310.03251, 2023. doi:<a href="https://doi.org/10.48550/arXiv.2310.03251">10.48550/arXiv.2310.03251</a></li>
  <li>J. Yik et al., "The neurobench framework for benchmarking neuromorphic computing algorithms and systems," <i>Nature Communications</i>, vol. 16, 1545, 2025. doi:<a href="https://doi.org/10.1038/s41467-025-56739-4">10.1038/s41467-025-56739-4</a></li>
</ol>
