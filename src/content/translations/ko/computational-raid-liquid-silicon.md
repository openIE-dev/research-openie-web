---
title: "액체 실리콘을 위한 연산 RAID: 이기종 하드웨어 전반의 권한 샌드박스 스트라이핑, 단계적 정족수, 부호화 선형대수, 및 열역학적 기법 선택"
deck: "정적 5중 복제와 피크 초당 테라 연산(TOPS) 중심 조달을 소유 이기종 컴퓨터를 위한 연산용 독립 디스크 중복 배열(RAID) 대수적·열역학적 규율로 대체하여, 권한 격리 샌드박스, Apple 64비트 Arm(ARM64)·AMD Zen 5·Intel x86_64 실기 전반의 비트 완전 일치 실행, 단계적 비잔틴 정족수, Reed-Solomon 및 Lagrange 부호화 행렬곱, 커밋 후 비밀 시드 Freivalds 검증, 그리고 선형계획법 마감시한 스트라이핑을 통합한다."
lang: "ko"
source: "computational-raid-liquid-silicon"
complete: true
---

<div id="computational-raid-for-liquid-silicon-capability-sandboxed-striping-escalating-quorums-coded-linear-algebra-and-thermodynamic-scheme-selection-across-heterogeneous-hardware" class="anchor-alias" aria-hidden="true"></div>

*{{revision}}. 동반 액체 트랙 연구: [액체 언어 (연구 #36)](/papers/liquid-language/) · [감각 채널 아키텍처 (연구 #37)](/papers/sensory-channel-collapse-bci-intent/) · [가상 실리콘에서 액체 실리콘으로](/papers/liquid-silicon/). 재현 가능 영수증: [/data/liquid-raid/manifest.json](/data/liquid-raid/manifest.json).*

<ul id="terms" class="sr-only" aria-label="정의된 두문자어 및 약어">
  <li>ABI: 응용 프로그램 이진 인터페이스 (Application Binary Interface)</li>
  <li>ABFT: 알고리즘 기반 내결함성 (Algorithm-Based Fault Tolerance)</li>
  <li>AI: 인공지능 (Artificial Intelligence)</li>
  <li>ALU: 산술 논리 연산 장치 (Arithmetic Logic Unit)</li>
  <li>AMD: Advanced Micro Devices</li>
  <li>AMU: Apple Activity Monitor Unit 에너지 카운터</li>
  <li>ANE: Apple Neural Engine</li>
  <li>API: 응용 프로그래밍 인터페이스 (Application Programming Interface)</li>
  <li>APU: 가속 처리 장치 (Accelerated Processing Unit)</li>
  <li>ARM64: 64비트 Arm 명령어 집합 아키텍처</li>
  <li>ASIC: 주문형 반도체 (Application-Specific Integrated Circuit)</li>
  <li>ASPLOS: Architectural Support for Programming Languages and Operating Systems</li>
  <li>AST: 추상 구문 트리 (Abstract Syntax Tree)</li>
  <li>AVX: Advanced Vector Extensions</li>
  <li>AVX2: Advanced Vector Extensions 2</li>
  <li>BCI: 뇌-컴퓨터 인터페이스 (Brain-Computer Interface)</li>
  <li>BF16: Brain Floating Point 16비트 표현</li>
  <li>BFT: 비잔틴 내결함성 (Byzantine Fault Tolerance)</li>
  <li>BLAKE3: 256비트 암호학적 트리 해시 함수</li>
  <li>BOINC: Berkeley Open Infrastructure for Network Computing</li>
  <li>BOS: 시퀀스 시작 토큰 (Beginning-of-Sequence)</li>
  <li>BPE: 바이트 쌍 인코딩 (Byte Pair Encoding)</li>
  <li>CALM: 논리적 단조성으로서의 일관성 (Consistency As Logical Monotonicity)</li>
  <li>CAP: 권한 서술자 (Capability descriptor)</li>
  <li>CapDL: seL4 권한 배포 언어 (seL4 Capability Distribution Language)</li>
  <li>CAS: 내용 주소 지정 스토리지 (Content-Addressed Storage)</li>
  <li>CC: 캐시 일관성 (Cache-Coherent)</li>
  <li>ccNUMA: 캐시 일관성 불균일 메모리 접근 (Cache-Coherent Non-Uniform Memory Access)</li>
  <li>CEGIS: 반례 유도 귀납적 합성 (Counterexample-Guided Inductive Synthesis)</li>
  <li>CENTAUR: IEEE A-SSCC 2025에서 보고된 초고효율 혼합 정밀도 인메모리 연산 가속기</li>
  <li>CIM: 인메모리 연산 (Compute-In-Memory)</li>
  <li>CLI: 명령줄 인터페이스 (Command-Line Interface)</li>
  <li>CMOS: 상보성 금속 산화막 반도체 (Complementary Metal-Oxide-Semiconductor)</li>
  <li>CODATA: 국제과학위원회 데이터위원회 (Committee on Data of the International Science Council)</li>
  <li>CPU: 중앙 처리 장치 (Central Processing Unit)</li>
  <li>CRAID: 연산 RAID 반증 시험군 접두사</li>
  <li>CSPRNG: 암호학적으로 안전한 의사난수 생성기 (Cryptographically Secure Pseudorandom Number Generator)</li>
  <li>CXL: Compute Express Link</li>
  <li>DAC: 설계 자동화 학술대회 (Design Automation Conference)</li>
  <li>DC: 직류 (Direct Current)</li>
  <li>DISC: International Symposium on Distributed Computing</li>
  <li>DMA: 직접 메모리 접근 (Direct Memory Access)</li>
  <li>DRAM: 동적 랜덤 액세스 메모리 (Dynamic Random-Access Memory)</li>
  <li>DSA: DeepSeek Sparse Attention</li>
  <li>DSM: 분산 공유 메모리 (Distributed Shared Memory)</li>
  <li>ECC: 오류 정정 부호 메모리 (Error-Correcting Code memory)</li>
  <li>EPFL: 로잔 연방 공과대학교 (École Polytechnique Fédérale de Lausanne)</li>
  <li>ETH: 취리히 연방 공과대학교 (Eidgenössische Technische Hochschule Zürich)</li>
  <li>FHE: 완전 동형 암호 (Fully Homomorphic Encryption)</li>
  <li>FLOPS: 초당 부동소수점 연산 횟수 (Floating-Point Operations Per Second)</li>
  <li>FMA: 융합 곱셈-덧셈 (Fused Multiply-Add)</li>
  <li>FP16: 16비트 IEEE-754 부동소수점</li>
  <li>FP32: 32비트 IEEE-754 부동소수점</li>
  <li>FPGA: 현장 프로그래머블 게이트 어레이 (Field-Programmable Gate Array)</li>
  <li>FTO: 실시 자유권 (Freedom-to-Operate) 특허 및 선행 기술 경계</li>
  <li>FUSE: 사용자 공간 파일 시스템 (Filesystem in Userspace)</li>
  <li>GB: 기가바이트 (Gigabyte)</li>
  <li>GDSII: Graphic Data System II 웨이퍼 포토마스크 포맷</li>
  <li>GEMM: 일반 행렬 곱셈 (General Matrix Multiplication)</li>
  <li>GF: 갈루아 체·유한 소수체 (Galois Field)</li>
  <li>GGUF: GPT-Generated Unified Format 양자화 모델 컨테이너</li>
  <li>GPU: 그래픽 처리 장치 (Graphics Processing Unit)</li>
  <li>HBM: 고대역폭 메모리 (High Bandwidth Memory)</li>
  <li>HBM2: High Bandwidth Memory 2세대</li>
  <li>HBM2e: 확장 High Bandwidth Memory 2세대</li>
  <li>HC1: Taalas 하드와이어드 마스크 ROM Llama 추론 프로세서</li>
  <li>HPC: 고성능 컴퓨팅 (High-Performance Computing)</li>
  <li>HTML: 하이퍼텍스트 마크업 언어 (HyperText Markup Language)</li>
  <li>HTP: Qualcomm Hexagon Tensor Processor</li>
  <li>HTTP: 하이퍼텍스트 전송 프로토콜 (Hypertext Transfer Protocol)</li>
  <li>HVX: Qualcomm Hexagon Vector Extensions</li>
  <li>IEEE: 국제전기전자공학자협회 (Institute of Electrical and Electronics Engineers)</li>
  <li>INA238: Texas Instruments 고정밀 디지털 전력 모니터</li>
  <li>IO: 입출력 (Input/Output)</li>
  <li>IOKit: macOS 커널 장치 드라이버 프레임워크</li>
  <li>IP: 인터넷 프로토콜 (Internet Protocol)</li>
  <li>IPC: 프로세스 간 통신 (Inter-Process Communication)</li>
  <li>ISA: 명령어 집합 아키텍처 (Instruction Set Architecture)</li>
  <li>JSON: 자바스크립트 객체 표기법 (JavaScript Object Notation)</li>
  <li>KB: 킬로바이트 (Kilobyte)</li>
  <li>KLU: Clark Kent LU 희소 직접 회로 해법기</li>
  <li>KV: 키-값 어텐션 캐시 (Key-Value attention cache)</li>
  <li>LAN: 근거리 통신망 (Local-Area Network)</li>
  <li>LCC: 라그랑주 부호화 컴퓨팅 (Lagrange Coded Computing)</li>
  <li>LIQB1: 액체 언어 64바이트 이진 와이어 포맷 버전 1</li>
  <li>LLM: 대규모 언어 모델 (Large Language Model)</li>
  <li>LP: 선형 계획법 (Linear Programming)</li>
  <li>LRAT: 선형 분해 비대칭 항진식 증명 포맷 (Linear Resolution Asymmetric Tautology)</li>
  <li>LUT: 룩업 테이블 (Lookup Table)</li>
  <li>LUT4: 4비트 룩업 테이블</li>
  <li>M3U: Apple M3 Ultra</li>
  <li>MAC: 곱셈-누적 연산 (Multiply-Accumulate operation)</li>
  <li>MB: 메가바이트 (Megabyte)</li>
  <li>MCP: Model Context Protocol</li>
  <li>MDS: 최대 거리 분리 대수 부호 (Maximum Distance Separable)</li>
  <li>MEEK: DAC 2025에서 보고된 이기종 코어 수준 실행 검사기</li>
  <li>MICRO: IEEE/ACM International Symposium on Microarchitecture</li>
  <li>MLX: Apple Silicon 배열 및 기계학습 프레임워크</li>
  <li>MMIO: 메모리 매핑 입출력 (Memory-Mapped Input/Output)</li>
  <li>MOESI: Modified-Owned-Exclusive-Shared-Invalid 캐시 일관성 프로토콜</li>
  <li>MOSFET: 금속 산화막 반도체 전계효과 트랜지스터</li>
  <li>MOSIX: UNIX용 멀티컴퓨터 운영체제</li>
  <li>MT: 멀티스레드 (Multi-Thread)</li>
  <li>NEON: Arm Advanced SIMD 아키텍처 확장</li>
  <li>NPU: 신경망 처리 장치 (Neural Processing Unit)</li>
  <li>NUMA: 불균일 메모리 접근 (Non-Uniform Memory Access)</li>
  <li>NVIDIA: NVIDIA Corporation 가속 컴퓨팅 벤더</li>
  <li>OOM: 메모리 부족 중단 상태 (Out-of-Memory)</li>
  <li>OS: 운영체제 (Operating System)</li>
  <li>OSDI: USENIX Symposium on Operating Systems Design and Implementation</li>
  <li>OSS: 오픈소스 소프트웨어 (Open-Source Software)</li>
  <li>PASS: 사전 등록 반증 시험 통과 판정</li>
  <li>PD: seL4 보호 도메인 (seL4 Protection Domain)</li>
  <li>PID: 프로세스 식별자 (Process Identifier)</li>
  <li>PMIC: 전력 관리 집적 회로 (Power Management Integrated Circuit)</li>
  <li>POSIX: Portable Operating System Interface</li>
  <li>QCM6490: Qualcomm Dragonwing 산업용 시스템 온 칩</li>
  <li>QF: 양화사 없음 (Quantifier-Free)</li>
  <li>QNN: Qualcomm Neural Network SDK</li>
  <li>QUIC: UDP 기반 다중화 암호화 전송 프로토콜</li>
  <li>RAID: 독립 디스크의 중복 배열 (여기서는 연산 RAID로 일반화)</li>
  <li>RAIS: 독립 서버의 중복 배열 (스토리지/서버 장애 조치 아키텍처)</li>
  <li>RAM: 랜덤 액세스 메모리 (Random-Access Memory)</li>
  <li>RAPL: Running Average Power Limit 하드웨어 에너지 카운터</li>
  <li>RDMA: 원격 직접 메모리 접근 (Remote Direct Memory Access)</li>
  <li>RISC: 축소 명령어 집합 컴퓨터 (Reduced Instruction Set Computer)</li>
  <li>RMS: 제곱평균제곱근 (Root Mean Square)</li>
  <li>ROM: 읽기 전용 메모리 (Read-Only Memory)</li>
  <li>RPC: 원격 프로시저 호출 (Remote Procedure Call)</li>
  <li>RRNS: 중복 잉여 수 체계 (Redundant Residue Number System)</li>
  <li>RUP: 역단위 전파 (Reverse Unit Propagation)</li>
  <li>RV32G: 32비트 RISC-V 범용 명령어 집합</li>
  <li>SAT: 불 충족 가능성 문제 (Boolean Satisfiability)</li>
  <li>SC26: 국제 고성능 컴퓨팅·네트워킹·스토리지·분석 학술대회 2026</li>
  <li>SDC: 무음 데이터 손상 (Silent Data Corruption)</li>
  <li>SGI: Silicon Graphics, Inc.</li>
  <li>SHA: 안전 해시 알고리즘 (Secure Hash Algorithm)</li>
  <li>SHM: 공유 메모리 (Shared Memory)</li>
  <li>SIGBUS: POSIX 버스 오류 보호 위반 시그널</li>
  <li>SIGSEGV: POSIX 세그멘테이션 위반 결함 시그널</li>
  <li>SIMD: 단일 명령어 다중 데이터 (Single Instruction Multiple Data)</li>
  <li>SLA: 서비스 수준 협약 (Service-Level Agreement)</li>
  <li>SLS: 단일 수준 저장소 (Single-Level Store)</li>
  <li>SNN: 스파이킹 신경망 (Spiking Neural Network)</li>
  <li>SNR: 신호 대 잡음비 (Signal-to-Noise Ratio)</li>
  <li>SPEF: 표준 기생 교환 포맷 (Standard Parasitic Exchange Format)</li>
  <li>SPICE: Simulation Program with Integrated Circuit Emphasis</li>
  <li>SRAM: 정적 랜덤 액세스 메모리 (Static Random-Access Memory)</li>
  <li>SSCC: IEEE Asian Solid-State Circuits Conference (A-SSCC)</li>
  <li>SSH: Secure Shell 프로토콜</li>
  <li>SSI: 단일 시스템 이미지 (Single System Image)</li>
  <li>SWIM: Scalable Weakly-consistent Infection-style Process Group Membership Protocol</li>
  <li>TB: 테라바이트 (Terabyte)</li>
  <li>TB4: Thunderbolt 4 인터커넥트</li>
  <li>TB5: Thunderbolt 5 (80/120 Gbps) 인터커넥트</li>
  <li>TCP: Transmission Control Protocol</li>
  <li>TDP: 열 설계 전력 (Thermal Design Power)</li>
  <li>TFLOPS: 초당 1조 회 부동소수점 연산 (Tera Floating-Point Operations Per Second)</li>
  <li>TI: Texas Instruments</li>
  <li>TOPS: 초당 1조 회 연산 (Tera-Operations Per Second)</li>
  <li>UC: 캘리포니아 대학교 (University of California)</li>
  <li>UCB: 보편 부호화 기저 (Universal Coding Basis)</li>
  <li>UIUC: 일리노이 대학교 어배너-샴페인 (University of Illinois Urbana-Champaign)</li>
  <li>ULP: 최하위 자릿수 단위 (Unit in the Last Place)</li>
  <li>UMA: 통합 메모리 아키텍처 (Unified Memory Architecture)</li>
  <li>UN: 국제연합 (United Nations)</li>
  <li>UNIX: Bell Labs 다중 사용자 운영체제 계보</li>
  <li>USB: Universal Serial Bus</li>
  <li>USB4: Universal Serial Bus 4세대</li>
  <li>UTC: 협정 세계시 (Coordinated Universal Time)</li>
  <li>VFS: 가상 파일 시스템 (Virtual Filesystem)</li>
  <li>VM: 가상 머신 (Virtual Machine)</li>
  <li>WAI: World-Agent Interface</li>
  <li>WAI2: World-Agent Interface 버전 2</li>
  <li>WAIOS: 하드웨어 불변 운영 기질 (Hardware-Invariant Operating Substrate)</li>
  <li>WAN: 광역 통신망 (Wide-Area Network)</li>
  <li>WASI: WebAssembly System Interface</li>
  <li>WASM: WebAssembly</li>
  <li>WGSL: WebGPU Shading Language</li>
  <li>WLIQKV01: 분리형 정수 KV 캐시 와이어 프레임 매직</li>
  <li>WPP: 세계 인구 전망 (World Population Prospects)</li>
  <li>XNU: macOS 하이브리드 커널</li>
  <li>ZC1: 제로카피 버전 1 익스텐트 포맷</li>
</ul>

<p class="font-mono text-xs text-brand-slate mb-6">
  보존용 인쇄판: <a href="/pdfs/computational-raid-liquid-silicon.pdf">HTML-to-PDF</a> · 결정론적 및 실시간 교차 벤더 영수증 (<code>11 / 11</code>개 파일, <code>--verify-replay</code>를 통해 SHA-256 검증 완료): <a href="/data/liquid-raid/manifest.json">/data/liquid-raid/manifest.json</a> (<code>sha256: b2d976cf9ce3a85f...</code>) · 실시간 3벤더 다이제스트: <a href="/data/liquid-raid/live-cross-vendor-digests.json">/data/liquid-raid/live-cross-vendor-digests.json</a>
</p>

> **지도 원칙: 연산 접근성 자체가 제품이다. 해자가 아니다.** 2026년 중반 추산 **`83억 100만`** 명의 인류(`UN WPP 2024`)가 살아가는 가운데, 수십억 대의 유능한 노트북, 데스크톱, 워크스테이션, 에지 모듈이 유휴 상태로 방치되거나 단일 벤더 소프트웨어 사일로 뒤에 갇혀 있는 반면, 중앙 집중식 데이터센터는 하드웨어 공급 병목과 서버당 `2.5 kW` 특화 구성을 이유로 프론티어 추론을 배급하고 있다. Open Interface Engineering은 소유된 하드웨어가 무조건 소유자의 수중에 머물고, 호스트 루트 권한이 아니라 기본 거부(deny-by-default) 권한 샌드박스(`seL4` 보호 도메인 및 `WASI` 캡슐)가 유일한 스케줄링 단위가 되며, 대수적 검증이나 패리티가 적용되는 곳에서는 무차별적인 **`5.000×`** 비잔틴 복제 대신 단일 실행 에너지의 **`1.006×`에서 `1.503×`**만으로 경쟁 칩 제조사들 전반에서 내결함성 실행이 이루어지도록 **연산 RAID(Computational RAID)**를 구축한다.

---

<div id="abstract" class="anchor-alias" aria-hidden="true"></div>

## 초록

이기종 컴퓨터들을 신뢰할 수 있고 처리량이 높은 하나의 풀(pool)로 결합하려는 시도는 두 극단에서 반복적으로 실패했다. 투명한 단일 시스템 이미지(`SSI`) 커널은 세밀한 페이지 폴트나 시스톨릭 활성화가 온패키지 배선보다 `250×`에서 `14,124×` 느린 근거리 인터커넥트를 건너는 순간 붕괴하며, 소박한 비잔틴 내결함성(`BFT`)은 연산 에너지를 `2f + 1`배($f = 2$일 때 `5.0×`)로 증폭시킬 뿐 아니라 `1-4 ULP`의 벤더 간 부동소수점 드리프트 아래에서 완전히 파탄 난다. 반대로 암호학적 외주(`FHE` 및 `zkML`)는 증명기 에너지를 **$10^3\times$에서 $10^5\times$**까지 부풀려 일상적인 개인 연산을 감당할 수 없게 만든다.

본 연구는 **액체 실리콘을 위한 연산 RAID**를 정식화하고 실증적으로 검증한다. 이는 고전적인 스토리지 어레이 중복 개념(`RAID 0`, `RAID 1`, `RAID 5`, `RAID 6`, 백그라운드 `Scrub`, 그리고 `Hot Spare` 장애 조치)을 정확한 정수 연산 사상($H_{\text{proc}} = 0$) 위로 사상하는 권한 샌드박스 규율이다. 합성 `TDP × 사용률` 근사치(`Phase 0` 텔레메트리 업그레이드)와 픽스처 문자열(`"mill-core-step-canonical"`)을 **세 가지 물리 실리콘 아키텍처에 걸친 실시간 다중 벤더 하드웨어 실행(`Phase 1`)**, 즉 **`Apple M3 Ultra`**(`arm64` macOS, `macmon pipe`를 통한 무권한 `IOReport`), **`AMD Ryzen AI Max+ 395`**(`x86_64` Linux, `RAPL` `energy_uj` + `amdgpu` hwmon), 그리고 **`Intel Core i9-13900H`**(`x86_64` Linux, `RAPL` `energy_uj`)로 대체한 결과, 평가된 다섯 가지 워크로드(`W1` 정준 `(3,4,5)` 및 지속 `8`-삼중항 피타고라스 Givens 버터플라이, `W2` `512×512` `int8`/삼진 `GEMM`, `W3` `4096`-규모 타일형 `GEMM`, 그리고 `W4` `64`-토큰 자기회귀 디코딩) 모두가 세 칩 제조사 전체에서 **100% 동일한 `SHA-256` 및 `BLAKE3` 다이제스트**를 방출하는 동시에 워크로드 형태에 따라 에너지 승자가 **`4.4×`에서 `6.0×`** 역전되었다. 가설당 **`10,000`회의 결정론적 결함 주입 시험(`H0`부터 `H4` 및 음성 대조군)**에서 단계적 `Compare-3 -> 3-of-5` 정족수(`H0`)는 `Always-5` 에너지를 **동종 구성 `39.90%` / 줄(joule) 순 정렬 `72.89%`** 절감하고(`0 / 10,000` 미탐지 결함); Reed-Solomon `MDS` 부호화 `GEMM`(`H1`)은 `5`중 미러 에너지의 **`0.301×` ($K=8, N=12$) 및 `0.400×` ($K=4, N=8$)**로 동작하며(`0 / 10,000` 미탐지 비잔틴 또는 소실 손상); 커밋 후 비밀 시드 Freivalds 검사(`H2`)는 고정 벡터 Huang-Abraham `ABFT`를 속이는(`100%` 오수락) 영공간 위조 행렬을 단일 실행 에너지의 **`1.0057×`**($n = 4096$)만으로 **`10,000 / 10,000` (`100%`)** 포착하고; 권한 크기 기반 `LP` 스트라이핑(`H3`)은 여유 용량 아래에서 `mac-ssi`의 `40 -> 22 tok/s` `3`-노드 속도 저하를 설명하는 동시에 촉박한 마감시한 아래에서 균등 분할 대비 **`45.02%` 에너지 절감(`2.53×` 더 빠른 완료 시간)**을 달성하며; 단일 칩 `1.5×` 충격(`H4`)은 정확한 $1 + 0.5/N$ 풀 경계를 따르고(단일 칩 `+50.0%` 대비 $N = 5$에서 **`+10.00%`**, `100%` 다이제스트 불변성); `7`단계 순서형 정책 컴파일러는 **`10,000 / 10,000`**개의 분기 많은 파서/커밋 커널을 엄격하게 `parity_eligible = false`로 경로 지정한다.

| 레이블 | 인식론적 및 텔레메트리 범위 (`measured_j ⊥ reported_j ⊥ est_j ⊥ unmetered`) |
| :--- | :--- |
| **실측 (실시간 플리트)** | 암호학적 다이제스트(`SHA-256` + `BLAKE3`)를 동반한 재현 가능한 Open Interface Engineering 실행. 본 연구의 하드웨어 텔레메트리는 엄격하게 `reported_j`(`Apple M3 Ultra`의 `macmon pipe`를 통한 `macOS` 무권한 `IOReport`, `AMD Zen 5` 및 `Intel Core i9-13900H`의 `Linux` `powercap` `intel-rapl:0/energy_uj` 및 `amdgpu` hwmon)에 속하며, 외부 DC 션트 `measured_j`(`Jetson Thor`의 `TI INA238`), `SPICE` 모델 `est_j`, 또는 `unmetered` 소프트웨어 재현과 절대 합산되거나 혼동되지 않는다. |
| **문헌 / 보고치** | 외부 저자들이 각자의 테스트베드에서 보고한 동료 심사 시스템, 내결함성, 또는 회로 측정치(`uBFT`, `Chop Chop`, `Contagion`, `HeteroMosaic`, `ParaVerser`, `MEEK`, `CENTAUR`, `Occamy`). |
| **기업 공개치** | 벤더가 공개한 실리콘 사양, 가격, 또는 랙 전력 포락(`Apple`, `AMD` / `Taalas`, `Marvell` / `Penguin Solutions`). 일차 공개 자료에 누락된 미검증 비공식 주장은 명시적으로 표시한다. |
| **추정치** | 명시된 매개변수에 조건부로 산출된 해석적 스케일링 경계(`Apple M6` 세대 향상치 또는 `UN WPP 2024` 2026년 중반 인구 분모 등). |

---

<div id="1-ownership-capability-boundaries-and-forty-years-of-single-system-image-lessons" class="anchor-alias" aria-hidden="true"></div>

## 1. 소유권, 권한 경계, 그리고 단일 시스템 이미지 40년의 교훈

<div id="11-why-compute-access-beats-artificial-moatsand-how-private-data-changes-the-cost-equation" class="anchor-alias" aria-hidden="true"></div>

### 1.1 왜 연산 접근성이 인위적 해자를 이기는가, 그리고 개인 데이터가 비용 방정식을 어떻게 바꾸는가

연산 오케스트레이션을 독점적 지대 추구 계층으로 취급하는 것은 클라우드 종속의 핵심 오류를 되풀이하는 것이다. 사용자는 배치 엔드포인트를 되빌려 쓰기 위해 자신의 하드웨어와 개인 맥락 모두에 대한 통제권을 내주게 된다. 액체 실리콘 아키텍처 아래에서는 **연산 접근성 자체가 제품이며 해자는 제품이 아니다**.

1. **소유된 하드웨어는 현지 소유자의 주권 아래에 머문다.** 가정, 연구실, 기업, 또는 시민 풀에 참여하더라도 루트 자격 증명이나 주변적 `POSIX` 파일시스템 가시성이 절대 양도되지 않는다. 모든 참여자는 즉각적인 일방적 철회권(`revoke_cdt_and_zeroize`)을 유지한다.
2. **기본 거부(deny-by-default) 권한 샌드박스가 유일한 스케줄링 단위다.** 작업은 `seL4` 보호 도메인(입력 익스텐트에 대한 `perms = "r"`, 주변 네트워크 소켓 전무)이나 결정론적 `wasm32-wasip1` 캡슐 내부에서 실행되는 유계 `64`바이트 `LIQB1`([`/papers/liquid-language/`](/papers/liquid-language/)) 또는 `WAIOS-SLS-ZC1`([`/papers/liquid-silicon/`](/papers/liquid-silicon/)) 사상으로만 도착한다.
3. **솔직한 개인 데이터 열역학 (`10^3×-10^5×` 암호 세금 대 `~1.01×` 로컬 선검증).** 입력이 공개되어 있거나 소유자의 신뢰할 수 있는 로컬 플리트(예: 스튜디오의 Mac 및 Linux 워크스테이션) 내에서 공유될 때 작업은 `MDS` 패리티나 단계적 정족수를 통해 노드 간에 자유롭게 샤딩된다. 입력에 민감한 개인·임상 데이터나 `BCI` 감각 상태([`/papers/sensory-channel-collapse-bci-intent/`](/papers/sensory-channel-collapse-bci-intent/))가 포함된 경우, 신뢰할 수 없는 제3자 노드로 원시 샤드를 외주하면 평문이 유출되며, 밀집 `GEMM`을 완전 동형 암호(`FHE`)나 영지식 기계학습 증명(`zkML`)으로 감싸면 에너지와 지연 시간이 **$10^3\times$에서 $10^5\times$** 폭증한다 [1]. 연산 RAID는 이 경계를 숨기지 않고 분명히 밝힌다. 즉, 개인 워크로드는 소유자가 통제하는 하드웨어에 머물며(`CAS`를 통해 가져온 공개 가중치 또는 공개 밀-코어 사용), 신뢰할 수 없는 피어에서 `10,000×`의 증명기 줄을 태우는 대신 로컬 `~1.01×` Freivalds 스크러빙이나 신뢰 실행 환경 권한 격리에 의존한다.

<div id="12-historical-audit-nine-single-system-image-ssi-and-pool-architectures-19852026" class="anchor-alias" aria-hidden="true"></div>

### 1.2 역사적 감사: 아홉 개의 단일 시스템 이미지(`SSI`) 및 풀 아키텍처 (`1985-2026`)

분산 연산 풀을 설계하기 전에, 50년 운영체제 역사를 정직하게 직시해야 한다. 범용 케이블 너머로 서로 다른 컴퓨터들이 균일한 나노초 RAM을 공유하는 척하게 만들려던 모든 시스템은 똑같은 물리적 장벽에 부딪혔고, 살아남은 모든 시스템은 명시적인 결합 경계를 존중했다.

| 시스템 및 시대 | 아키텍처 메커니즘 | 성공한 지점 | 정체 이유 또는 물리적 경계의 위치 |
| :--- | :--- | :--- | :--- |
| **`MOSIX`** (`1985-2018`) [2] | 커널 수준의 투명한 UNIX/Linux 프로세스 이주 (`fork` + 동적 부하 분산) | 거친 CPU 위주 배치 프로세스들을 대학 클러스터 전반으로 깔끔하게 이주 | 공유 메모리 스레드, `mmap` 영역, GPU 컨텍스트, 활성 `IPC` 소켓이 프로세스를 홈 노드에 묶어 둠 |
| **`Sprite`** (`UC Berkeley`, `1988`) [3] | 공유 네트워크 파일시스템 + 유휴 데스크톱 워크스테이션으로의 프로세스 축출/이주 | 빠른 원격 파일 캐싱으로 유휴 워크스테이션 연산 사이클 회수 | 모든 원격 시스템 호출이 홈 워크스테이션으로 전달되어 I/O 집약 부하에서 조정자 병목 발생 |
| **`Amoeba`** (`1990`) [4] | 마이크로커널 + 암호학적 권한 객체 + 공유 랙 프로세서 풀 | 깔끔한 권한 보안 (`port + rights + random check field`)과 빠른 `RPC` | `POSIX` 응용 프로그램 포기를 요구했고 제로카피 가속기 메모리나 대수적 결함 부호화가 없었음 |
| **`Plan 9`** (`Bell Labs`, `1990-1995`) [5] | `9P` 너머 원격 `CPU`, 스토리지, 장치 서버를 마운트하는 프로세스별 네임스페이스 | 분산을 명시적으로 유지함으로써 Linux 네임스페이스와 `WASI`로 개념적 계승 | 서브커널 텐서 샤딩, GPU 워킹셋 계획, 또는 비잔틴 실리콘 검증을 시도하지 않음 |
| **`Kerrighed` / `OpenSSI`** (`2001-2010`) [6] | 완전한 단일 Linux 커널 환상 (`PID`, `IPC`, 소프트웨어 페이지 폴트 `DSM`) | 수정되지 않은 다중 프로세스 스크립트를 하나의 가상 머신처럼 실행 | 잦은 Linux 커널 패치 변동과 이더넷 너머 `4 KB` 페이지 폴트 핑퐁(`false sharing`)으로 붕괴 |
| **`SGI Altix`** (`NUMAlink`, `2003-2011`) | 수백 개 소켓을 잇는 독점 하드웨어 캐시 일관성 `ccNUMA` 패브릭 | `HPC` 공유 메모리 코드에 대해 1마이크로초 미만의 원격 캐시 라인 적재 | 극심한 독점 패브릭 비용과 **결함 격리 전무**: 복구 불가능한 단일 `ECC` 또는 커널 결함이 전체 다중 랙 `SSI`를 추락시킴 |
| **`HTCondor`** (`1988-현재`) [7] | ClassAd 권한 매칭 + 유휴 머신 전반의 전체 작업 체크포인트/이주 | 거친 독립 작업에서 국립연구소 전반에 걸친 `38`년 상용 장수 | 서브초 대화형 추론이나 부호화 행렬 타일이 아닌 전체 작업(`분-시간`)을 스케줄링 |
| **`BOINC`** (`2004-현재`) [8] | 중복 다중 호스트 복제(`Compare-2/3`)를 사용하는 행성 규모 자원봉사 풀 | 수백만 호스트 전반의 비신뢰 소비자 하드웨어 풀링 검증 | 단순 병렬 작업에 국한되었으며 IEEE-754 부동소수점 차이로 인해 모호한 임시 검증기(`homogeneous redundancy`)를 강제함 |
| **`mac-ssi`** (`OpenIE`, `2026`, `실측`) | `ssi run` 전체 프로세스 디스패치; `ssi serve` Metal 워킹셋 샤드 플래너(`75%-93%` `RAM`); `ssi-memory` `SIGBUS` `MOESI` `DSM`; `g52` 단일 노드 Metal 엔진 | `608 GB` `4`-Mac 풀; `120B-Q3` **`40 tok/s` (`1`-노드 `M3 Ultra`)** 및 `22 tok/s` (`3`-노드); `MOESI` `DSM` 하드웨어 검증 **`177 MB/s`**; `g52` `DSA` 단일 노드 커널 속도 | `1`개 노드에 들어가는 `66 GB` 모델을 `3`개 노드로 샤딩하면 **`45%` 속도 손실(`40 -> 22 tok/s`)**이 발생하고 `177 MB/s` `TCP` `DSM`은 `2.5 TB/s` `UltraFusion`보다 **`14,124×` 낮음**을 실증적으로 입증 |

역사적 판결은 명백하다. **`mac-ssi`의 `g52` 단일 노드 Metal 엔진과 `ssi run` 거친 배치가 성공하는 이유는 `Plan 9`, `HTCondor`, `BOINC`가 성공한 물리적 이유와 정확히 같고, 1-노드 상주 모델의 소박한 3-노드 파이프라인 샤딩이 속도를 잃는 이유는 `Kerrighed` 페이지 폴트 `DSM`이 멈춰 선 이유와 정확히 같다.** 인터커넥트 물리학은 `10 GB/s` 케이블을 `2,500 GB/s` 실리콘처럼 취급하는 것을 금지한다.

---

<div id="2-computational-raid-matrix-granularity-boundaries-and-freedom-to-operate" class="anchor-alias" aria-hidden="true"></div>

## 2. 연산 RAID 행렬, 입도 경계, 및 실시 자유권 (`FTO`)

<div id="21-mapping-storage-raid-onto-exact-ring-computational-morphisms" class="anchor-alias" aria-hidden="true"></div>

### 2.1 스토리지 RAID를 정확 환(Exact-Ring) 연산 사상으로 사상하기

고전적 스토리지 RAID(Patterson, Gibson, and Katz, 1988 [9])는 단일 고가 메인프레임 디스크를 명시적인 스트라이핑, 미러링, 패리티, 및 스크러빙 규칙이 지배하는 범용 드라이브 배열로 대체했다. RAID를 수동적인 바이트 블록에서 능동적인 **연산 사상** $y = F(x)$으로 일반화하려면 액체 실리콘([`/papers/liquid-silicon/`](/papers/liquid-silicon/))에서 확립된 하나의 기초 전제가 필요하다. 즉, 독립된 실리콘 벤더들이 동일한 입력에 대해 비트 단위로 동일한 출력을 내놓을 수 있도록 보장하는 **정확한 정수/유리수 환 ($H_{\text{proc}} = 0$)**이다. 일단 $H_{\text{proc}} = 0$이 성립하면 여섯 가지 **연산 RAID** 수준이 도출된다(`그림 1`).

| 연산 RAID 수준 | 스토리지 대응물 | $H_{\text{proc}} = 0$ 사상 위의 연산 메커니즘 | 비잔틴 / 낙오자 내성 | `1×` 단일 실행 대비 명목 연산 에너지 | 적격 커널 부류 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **`RAID 0`** · *권한 `LP` 스트라이프* | 블록 스트라이핑 | 선형계획 $\min \sum x_i (e_{\text{comp},i} + e_{\text{move},i})$ s.t. $x_i / r_i \le D$로 독립 타일/배치 $x_i$ 분할 | $f = 0$ (마감시한 및 메모리 초과 가속기; `Scrub` 또는 `RAID 5`와 결합) | 로컬 `1.00×`; 촉박한 $D$에서 `1.05×` (균등 분할 대비 `45.0%` 절감) | 데이터 병렬 타일, 배치 프리필, 또는 단일 호스트 워킹셋 초과 모델 ($W_{\text{mem}} > M_1$) |
| **`RAID 1`** · *단계적 정족수* | 디스크 미러링 | 서로 다른 3개 벤더에서 `Compare-3` 실행; 다이제스트 불일치 시에만 `3-of-5` (`resolve_bft_quorum_5`)로 상향 | $f = 2$ 임의/공모 비잔틴 결함 복구 (`2f + 1 = 5` 풀) | **`3.005×`** (`5.0×` `Always-5` 대비 동종 `39.9%` / **이기종 `72.9%`** 절감) | 분기 많은 파서, `SAT`/`LRAT` 게이트, `seL4` 커밋을 포함한 모든 결정론적 커널에 **보편적** |
| **`RAID 5`** · *`MDS` 부호화 패리티* | 단일/다중 패리티 스트라이프 | $\mathbb{F}_{2^{61}-1}$ 상의 체계적 Reed-Solomon / Cauchy `MDS` 행-블록 부호화 $N = K + 2f$ [10, 11] + Berlekamp-Welch 복호 [12] | `0`회 재시도로 $f$개 미지 비잔틴 손상 **또는** $2f$개 낙오자 소실 복구 | $f = 2$에서 **`1.503×`** ($K=8,N=12$) ~ **`2.002×`** ($K=4,N=8$) | 선형 및 쌍선형 연산자 (`int8` / 삼진 `GEMM`, 합성곱, `KV` 사영; $\deg = 1$) |
| **`RAID 6`** · *Lagrange `LCC`* | 이중/일반화 다항식 패리티 | $N \ge (K-1)\deg + S + 2A + 1$개 지점에서 차수 $\deg$ 다항식 $F$를 평가하는 `Lagrange Coded Computing` [13] | $A$명의 비잔틴 공격자 **및** $S$명의 낙오자를 동시 복구 | $K=4, \deg=2, A=2, S=0$ ($N = 11$)에서 **`2.750×`** | 유계 차수 다항식 커널 ($\deg = 2$ 이차 노름 / 쌍선형 형식; $\deg \ge 3$에서 `RAID 1`로 전환) |
| **`Scrub`** · *비밀 시드 Freivalds* | 백그라운드 매체 스크럽 | 단일 워커가 $C = AB$ 계산; 검증기가 $2f+1$개 커밋 후 비밀 시드에 대해 $A(Br^{(t)}) \equiv Cr^{(t)} \pmod{2^{61}-1}$ 확인 [14] | 확률 $1 - (2^{61}-1)^{-(2f+1)}$로 **모든** 위조 행렬 포착, 실패 시 상향 | $p_{\text{fault}} = 10^{-3}$에서 **`1.0057×`** ($n = 4096$) ~ **`1.031×`** ($n = 512$) | 비대칭적 연산 중·검증 경 작업 (`GEMM`, `SAT`->`LRAT`, 합성->`CEGIS` 증인 검사) |
| **`Hot Spare`** · *`CAS` 재현 및 방패* | 대기 예비 드라이브 재구축 | 내용 주소 지정 `BLAKE3` `WAIOS-SLS-ZC1` 익스텐트(`2.92 ns` 바인딩) + $1 + (\alpha - 1)/N$ 이기종 풀 대체 | `ARM64`와 `x86_64` 노드 간 즉각적 무상태 장애 조치 | 대기 연산 `0`; `1 + 0.5/N` 플리트 분산 방패 | 무상태/체크포인트화된 밀-코어, 고체화 `SLS` 스킬, 및 분리형 `WLIQKV01` 캐시 |

![그림 1: 연산 RAID 분류체계, 에너지 배수, 및 4단계 실행 입도](/figures/computational-raid/raid-compute-taxonomy-and-granularity.svg)

<div id="22-four-level-coupling-granularity-principle-instruction--kernel--function--program" class="anchor-alias" aria-hidden="true"></div>

### 2.2 4단계 결합 입도 원리 (`명령어 / 커널 / 함수 / 프로그램`)

연산 RAID 프리미티브가 이기느냐 퇴보하느냐는 네 가지 물리적 입도에 걸친 산술 작업량 대 인터커넥트 전송량 비율에 의해 지배된다.

1. **수준 1: 명령어 / 캐시 라인 / 페이지 폴트 `DSM` (`< 1 ns` 연산 대 `10-200 µs` 배선 폴트):** `Apple M3 Ultra`는 온패키지 `UltraFusion` 인터포저 전반에서 **`2,500 GB/s`** (`2.5 TB/s`) 속도로 데이터를 이동시킨다. 직접 `Thunderbolt 5`(`TB5`) 케이블은 `80 Gbps`(**양방향 각 `10 GB/s`**, 즉 **`250×` 대역폭 절벽**), `USB4`(`30 Gbps`)는 **`3.75 GB/s`**(`667×` 절벽), 그리고 `IP`/`TCP` 기반 `mac-ssi`의 `SIGBUS` `MOESI` 페이지 폴트 `DSM`은 **`177 MB/s`**(**`UltraFusion`보다 `14,124×` 낮음**)를 제공한다. 따라서 명령어 수준 내결함성은 네트워크 소켓 너머가 아니라 `6`-채널 `RRNS` 법 $\{241, 247, 251, 253, 255, 256\}$([`/papers/liquid-silicon/`](/papers/liquid-silicon/))을 통해 엄격히 온다이(on-die)에 속한다.
2. **수준 2: 거친 연산자 커널 (`n >= 4096` `GEMM` 타일 또는 용량 초과 계층):** $n \times n$ `GEMM`은 $3n^2$바이트 위에서 $2n^3$번의 연산을 수행한다($O(n)$ 산술 강도). 모델이 이미 단일 호스트의 GPU 워킹셋 내부에 들어갈 때는 `TB5`나 `USB4`를 통한 샤딩이 속도와 에너지를 잃지만(`mac-ssi` `120B-Q3` `40 -> 22 tok/s`), **메모리 용량이 넘치거나**($W_{\text{mem}} > M_1$, 예: `608 GB`에 걸친 `400B-600B` 모델) **촉박한 지연 마감시한**($D < W / r_1$)이 `Scrub`(`Freivalds`) 또는 `RAID 5`(`MDS` 패리티)와 짝지어진 병렬 타일 처리량을 요구할 때는 결정적으로 승리한다.
3. **수준 3: 권한 함수 / 스킬 사상 (`LIQB1` / `WAIOS-SLS-ZC1` 샌드박스):** `seL4` 보호 도메인이나 `WASI` 캡슐 내부에서 실행되는 독립적 사상(`64 B`부터 `256 KB` 입력, `32 B` `BLAKE3` 영수증)은 `RAID 1` 단계적 정족수, $K = 4$ 투기적 연속, 그리고 `Hot Spare` 교차 ISA 재현의 **핵심 스위트 스폿**을 이룬다.
4. **수준 4: 전체 프로그램 / 배치 작업 단위 (`ssi run`, `HTCondor`, `BOINC`):** 실행 도중 네트워크 장벽이 전무하며, 가장 에너지가 낮은 유휴 호스트로의 전체 작업 배치는 거의 제로에 가까운 인터커넥트 오버헤드를 수반한다.

<div id="23-freedom-to-operate-fto-boundary-storageserver-rais-vs-algebraic-coded-compute" class="anchor-alias" aria-hidden="true"></div>

### 2.3 실시 자유권 (`FTO`) 경계: 스토리지/서버 `RAIS` 대 대수적 부호화 연산

명확한 기술적·법적 경계가 스토리지/어플라이언스 서버 중복성과 대수적 연산 RAID를 구분한다.

- **스토리지 및 가상 서버 어플라이언스 중복성 (`RAIS`):** *Deeply Human Inc.*에 양도된 등록 특허 `US 12,710,880 B2`와 계속 출원 `US 2026/0377069 A1`("Redundant Array of Independent Servers")은 디스크 수준 RAID에 대한 하드웨어/스토리지 장애 조치 대체물로서 네트워크 연결 서버 어플라이언스 전반에 **저장된 데이터 블록, 가상 서버 상태 볼륨, 그리고 스토리지 컨트롤러 패리티 스트라이프**를 분산하고 재구성하는 내용을 다룬다.
- **정확 환 사상 위의 대수적 연산 RAID:** 본 연구의 어떠한 프리미티브도 수동적 디스크 볼륨이나 가상 머신 블록 이미지를 스트라이핑하지 않는다. 대신 연산 RAID는 **수십 년 된 퍼블릭 도메인 수학·컴퓨터과학** 위에 직접 서 있다: 무작위 다항식 항등식 행렬 검증(`Freivalds`, `1979` [14]), 유한체 다항식 보간 및 오류 위치 지정 복호(`Reed & Solomon`, `1960` [10]; `Berlekamp & Welch`, `1986` [12]), 행렬 체크섬 `ABFT`(`Huang & Abraham`, `1984` [15]), MDS 부호화 분산 선형대수(`Lee et al.`, `2018` [11]), `Lagrange Coded Computing`(`Yu et al.`, `2019` [13]), 그리고 정형 검증된 권한 마이크로커널(`seL4`, `Klein et al.`, `2009` [16]). `BLAKE3` 영수증 검증과 란다우어 에너지 스케줄링을 동반한 무상태 권한 유계 사상 위에서 동작하는 것은 선행 기술에 기반한 직교적 수학 영역을 차지한다.

---

<div id="3-thermodynamic-selection-rule-crossover-inequalities-and-the-7-step-policy-compiler" class="anchor-alias" aria-hidden="true"></div>

## 3. 열역학적 선택 규칙, 교차 부등식, 및 7단계 정책 컴파일러

<div id="31-landauer-multiple-objective-equations-12-and-three-exact-crossover-inequalities" class="anchor-alias" aria-hidden="true"></div>

### 3.1 란다우어 배수 목적함수 (`식 1-2`) 및 세 가지 정확한 교차 부등식

자의적인 휴리스틱 없이 내결함성 기법들의 순위를 매기기 위해, 목표 결함/낙오자 계약 $(f, S)$와 기밀성 경계 $\mathcal{C}$를 만족하는 모든 후보 기법 $s$는 `CODATA 2022` 실온(`300 K`) 열역학적 비트 커밋 하한($k_B T_{\text{amb}} \ln 2 = 2.870979\text{ zJ/bit}$) [17] 대비 무차원 **란다우어 배수** $\Lambda_s$로 가격을 매긴다.

$$
\Lambda_s = \frac{E_s}{B \cdot k_B T_{\text{amb}} \ln 2} \tag{1}
$$

여기서 $B$는 호출자에게 커밋되는 유효 출력 비트 수이고 $E_s$는 단일 동질 텔레메트리 부류(`measured_j`, `reported_j`, 또는 `est_j`) 내 기법 $s$의 총 기대 에너지다. 잔여 미탐지 결함 상한 $\varepsilon_{\text{accept}}$와 지연 마감시한 $D$를 충족하는 유효 기법 집합 $\mathcal{S}_{\text{valid}}(f, S, \mathcal{C})$ 가운데 최적 기법 $s^*$는 다음을 푼다.

$$
s^* = \arg\min_{s \in \mathcal{S}_{\text{valid}}(f, S, \mathcal{C})} \Lambda_s \quad \text{subject to} \quad P_{\text{undetected}}(s) \le \varepsilon_{\text{accept}}, \quad T_{\text{makespan}}(s) \le D \tag{2}
$$

식 `(2)`를 평가하면 **세 가지 폐쇄형 교차 부등식**(`/data/liquid-raid/policy-compiler-and-landauer.json`)이 도출된다.

1. **부등식 1: 저렴한 비대칭 검증이 존재할 때마다 선검증(`Scrub`)이 부호화 패리티(`RAID 5`)를 지배한다.**
   $$E_{\text{single}} + (2f + 1)E_{\text{verify}} + p_{\text{fault}} E_{\text{recover}} < \frac{K + 2f}{K} E_{\text{single}} + E_{\text{encode}} + p_{\text{fault}} E_{\text{decode}}$$
   $n = 4096$, $f = 2$, $p_{\text{fault}} = 10^{-3}$인 $n \times n$ `GEMM`에서 $(2f+1) = 5$회 Freivalds 검사는 $\frac{15}{4096} E_{\text{single}} = 0.00366 E_{\text{single}}$에 기대 복구 비용 $0.002 E_{\text{single}}$을 더한 **`1.0057×`**로, $K = 8, N = 12$ `MDS`(`1.503×`)를 **`33.1%`**, 정적 `5`중 미러링(`5.000×`)을 **`79.89%`** 앞선다.
2. **부등식 2: 검증에 재평가가 필요하고 다항식 차수 $\deg$가 작을 때 부호화 패리티(`RAID 5` / `RAID 6` `LCC`)가 단계적 미러(`RAID 1`)를 지배한다.**
   $$\frac{(K - 1)\deg + S + 2f + 1}{K} E_{\text{single}} + E_{\text{codec}} < \Bigl(3 + 2\bigl(1 - (1 - p_{\text{fault}})^3\bigr)\Bigr) E_{\text{single}}$$
   아삼차(sub-cubic) 이하 검증기가 없을 때(예: 출력 검사가 전체 평가와 동일한 행렬-벡터 스트림이나 다층 다항식 블록), 선형 `MDS`($\deg = 1, S = 0, f = 2 \implies (K+4)/K = 1.50\times\text{-}2.00\times$)와 이차 `LCC`($\deg = 2, K = 4, f = 2 \implies 11/4 = 2.75\times$)는 `Compare-3 -> 5`(`3.005×`)를 능가하는 반면, 삼차 이상 다항식($\deg \ge 3 \implies 14/4 = 3.50\times > 3.005\times$)과 비다항식 분기는 **`RAID 1` 단계적 미러**로 교차한다.
3. **부등식 3: 권한 `LP` 스트라이핑 (`RAID 0`)은 용량 초과 또는 촉박한 마감시한에서만 활성화된다.**
   $$\text{Stripe to node } i > 1 \iff \bigl(W_{\text{mem}} > M_1\bigr) \;\lor\; \left(\frac{W}{r_1} > D\right), \quad x^* = \arg\min_{x \ge 0} \sum_{i=1}^{m} x_i (e_{\text{comp},i} + e_{\text{move},i}) \;\;\text{s.t.}\;\; \frac{x_i}{r_i} \le D,\; \sum_{i=1}^{m} x_i = W$$
   $\sum_i (x_i / W)(e_{\text{comp},i} + e_{\text{move},i}) \ge \min_i e_{\text{comp},i}$이므로, 노드 $1$이 이미 최저 $e_{\text{comp},1}$을 보유하고 마감시한 $D$를 충족할 때 $e_{\text{move},i} > 0$인 원격 링크 너머로 스트라이핑하는 것은 비제약 에너지를 **결코** 낮추지 못한다.

<div id="32-seven-step-ordered-policy-compiler-contract---energy---latency---supply" class="anchor-alias" aria-hidden="true"></div>

### 3.2 7단계 순서형 정책 컴파일러 (`Contract -> Energy -> Latency -> Supply`)

런타임은 모든 `.liq` 또는 `WAIOS-SLS-ZC1` 커널 서술자를 엄격한 우선순위(**`1. 계약 및 권한 -> 2. 에너지 -> 3. 지연 시간 -> 4. 공급`**)를 강제하는 결정론적 `7`단계 사전식 파이프라인을 통해 컴파일한다.

1. **1단계 (`계약 / 권한 게이트`):** 명시적인 `seL4` `CapDL` 또는 `WASI` 자원 한계를 검증하고, 주변 `POSIX` 권한을 즉시 거부한다(`admitted = false`).
2. **2단계 (`정확 환 결정론 게이트`):** $H_{\text{proc}} = 0$을 확인한다. `ULP` 결합법칙 드리프트를 갖는 부동소수점 커널은 정확한 교차 벤더 해시 투표를 사용할 수 없으며 단일 아키텍처 실행 또는 구간 경계에 고정된다([`/papers/numeric-regime-reconciliation/`](/papers/numeric-regime-reconciliation/)).
3. **3단계 (`기밀성 게이트`):** 입력에 개인/민감 태그가 붙어 있으면 신뢰할 수 없는 외부 샤딩을 금지한다. 명시적인 `FHE`/`zkML` 예산($10^3\text{-}10^5\times$)이 승인되지 않는 한 로컬 소유 하드웨어 `Scrub`(`~1.01×`)을 선택한다.
4. **4단계 (`대수적 선형성 및 패리티 적격성 게이트`):** AST 분기 엔트로피와 다항식 차수를 검사한다. 모든 데이터 의존 분기(`if`, 클램프, 룩업 테이블 제어 흐름, 토크나이저 병합, `SAT`/`LRAT` 단계)는 **`parity_eligible = false`**를 강제하여 `RAID 5`와 `RAID 6`을 무조건 배제한다.
5. **5단계 (`란다우어 에너지 최소화`):** 1-4단계를 통과한 모든 기법 가운데 $\Lambda_s$를 최소화하는 $s^*$를 선택한다(`Scrub` $<$ `MDS` $<$ `deg-2 LCC` $<$ `단계적 Compare-3->5` $<$ `정적 Always-5`).
6. **6단계 (`마감시한 LP 스트라이핑`):** 부등식 3(`solve_capability_lp`)을 풀어 $D$와 $M_i$가 닫힐 때까지만 $e_{\text{comp},i} + e_{\text{move},i}$의 오름차순으로 원격 노드를 깨운다.
7. **7단계 (`다중 벤더 공급 및 핫스페어 다양성`):** 상관된 마이크로아키텍처 오류나 단일 칩 공급 충격이 풀을 훼손하지 않도록 독립 정족수 슬롯에 서로 다른 실리콘 벤더(`Apple`, `AMD`, `Intel`, `NVIDIA`, `Qualcomm`)를 배정한다.

---

<div id="4-live-three-vendor-hardware-execution-phase-0-telemetry--phase-1-digests" class="anchor-alias" aria-hidden="true"></div>

## 4. 실시간 3벤더 하드웨어 실행 (`Phase 0` 텔레메트리 및 `Phase 1` 다이제스트)

<div id="41-replacing-tdp--utilization-phase-0-and-fixture-strings-phase-1-on-live-fleet-metal" class="anchor-alias" aria-hidden="true"></div>

### 4.1 실시간 플리트 실기 위에서 `TDP × 사용률` (`Phase 0`)과 픽스처 문자열 (`Phase 1`) 대체하기

이전의 예비 클러스터 추정치는 종종 `TDP × 사용률`로 에너지를 근사했고, `ucb-silicon` 내 독립 `#![no_std]` 정족수 결합자를 결정론적 픽스처 문자열(`"mill-core-step-canonical"`) 위에서 시험했다. 이 두 간극을 동시에 해소하기 위해:

- **`Phase 0` (무권한 하드웨어 카운터 텔레메트리):** `macOS arm64`에서는 우리 하니스가 `macmon pipe`를 통해 `100 ms` `IOReport` 하드웨어 에너지 텔레메트리를 루트 권한 없이 스트리밍한다(`chip_power`, `cpu_power`, `gpu_power`, `sys_power` -> `reported_j`). `Linux x86_64`에서는 커널 실행 전후의 정확한 하드웨어 패키지 마이크로줄 카운터를 `/sys/class/powercap/intel-rapl:0/energy_uj`에서 읽는 동시에 `25 ms` `/sys/class/hwmon/*/power1_average` `amdgpu` 텔레메트리(`reported_j`)를 수집하고, 종료 시 `/tmp` 내의 모든 임시 컴파일 아티팩트를 정리한다.
- **`Phase 1` (실시간 3벤더 `W1`-`W4` 실행 및 정족수):** `2026-12-03 UTC`에 동일한 C11 정수 커널(`-O3`, `Apple clang 21.0.0`의 네이티브 `ARM64 NEON` 대 `Ubuntu clang 21.1.8`의 `x86_64 AVX2`)을 세 경쟁 실리콘 벤더의 물리 머신 세 대에서 `SSH` 너머로 실시간 실행했다(`/data/liquid-raid/live-cross-vendor-digests.json`).
  1. **벤더 1 (`Apple`):** `Mac-Studio-M3-Ultra-256GB.local` (`Darwin 27.2.0 arm64`, **`Apple M3 Ultra`**, `256 GiB` `UMA`).
  2. **벤더 2 (`AMD`):** `framework-128gb-0001` (`Linux 7.0.0-44-generic x86_64`, **`AMD Ryzen AI Max+ 395 w/ Radeon 8060S`**, `128 GiB`).
  3. **벤더 3 (`Intel`):** `djc-asus-rog` (`Linux 7.0.0-43-generic x86_64`, **`13th Gen Intel Core i9-13900H`**).

| 실시간 워크로드 (`Phase 1`) | `Apple M3 Ultra` (`arm64` `IOReport` `reported_j`) | `AMD Ryzen AI Max+ 395` (`x86_64` `RAPL` `reported_j`) | `Intel Core i9-13900H` (`x86_64` `RAPL` `reported_j`) | 실시간 3벤더 동일 `BLAKE3` & `SHA-256` (`0`-비트 드리프트) |
| :--- | :--- | :--- | :--- | :--- |
| **`W1` 정준 `(3,4,5)` 버터플라이** (`dim = 4096`, `12`층, `32 KB`) | **`0.027 ms`** (`0.0028 J` `reported_j`) | `0.095 ms` (`0.0888 J` `reported_j`) | `0.075 ms` (`0.1182 J` `reported_j`) | `BLAKE3`: `bd46d6925ab260c7...` · `SHA-256`: `e9a284015ea76a99...` (**3/3 + Python 정확 일치**) |
| **`W1` 지속 `8`-삼중항 버터플라이** (`dim = 4096`, `25,000` 연쇄 패스) | **`906.69 ms`** (**`99.31 J`**, `3.97 mJ/pass`) | `5,737.56 ms` (`331.15 J`, `13.25 mJ/pass`) | `5,509.07 ms` (`307.61 J`, `12.30 mJ/pass`) | `BLAKE3`: `8211a656f4e2e71d...` · `SHA-256`: `572ddcff86c5ac60...` (**3/3 정확 일치**) |
| **`W2` `Int8 × 삼진 GEMM`** (`n = 512`, `160` 패스, `1.05 MB`) | **`360.31 ms`** (**`37.65 J`**, **`0.235 J/GEMM`**) | `2,822.83 ms` (`224.79 J`, `1.405 J/GEMM`) | `3,092.31 ms` (`105.98 J`, `0.662 J/GEMM`) | `BLAKE3`: `b65079d3e187634f...` · `SHA-256`: `97727dd81e7eefdd...` (**3/3 정확 일치**) |
| **`W3` 타일형 `Int8 × 삼진 GEMM`** (`512 × 4096 × 4096` 타일, `2` 패스, `8.39 MB`) | **`391.41 ms`** (**`37.33 J`**, **`18.66 J/tile`**) | `2,129.22 ms` (`130.59 J`, `65.30 J/tile`) | `2,478.74 ms` (`109.73 J`, `54.86 J/tile`) | `BLAKE3`: `b607557df922a974...` · `SHA-256`: `f15262d9b22491bf...` (**3/3 정확 일치**) |
| **`W4` `64`-토큰 밀-코어 디코드** (`d = 512`, `vocab = 4096`, `120` 스트림 = `7,680` tok) | `8,981.39 ms` (`922.39 J`, `120.1 mJ/tok`) | `5,761.30 ms` (`363.51 J`, `47.3 mJ/tok`) | **`5,167.70 ms`** (**`209.30 J`**, **`27.3 mJ/tok`**) | `BLAKE3`: `18db1da15ca03b7f...` · `SHA-256`: `de87a83f8651ec3a...` (**3/3 정확 일치**, 토큰 `[8,7,7,0,0,9,8,12...]`) |

두 가지 실증 결과가 즉각 두드러진다(`그림 2`).

1. **실제 3벤더 `3-of-4` ($f = 1$) 및 `3-of-5` ($f = 2$) 정족수 폐쇄 (`10,000 / 10,000`회 시험):** `Apple`, `AMD`, `Intel`이 다섯 가지 워크로드 모두에서 독립적으로 동일한 `256`비트 다이제스트를 생성하기 때문에(게다가 `W1`은 독립된 순수 Python 참조 구현과 레인 단위로 일치한다: `[497, 2661, -3975, 12552, -44752, -1273, -17272, 71496]`), 이 세 실시간 물리 벤더 다이제스트를 `resolve_bft_quorum_4`(`3` 실시간 벤더 + `1` 비잔틴 결함)와 `resolve_bft_quorum_5`(`3` 실시간 벤더 + `2` 동시 공모 또는 독립 비잔틴 결함)에 직접 투입하면 무작위 슬롯 순열 **`10,000 / 10,000` (`100.0%`)**을 복구하는 동시에 `2-of-4` 분할 및 `2-of-5` 삼중 결함 침해의 `100%`를 거부한다.
2. **피크 `TOPS`가 워크로드 형태에 따라 실패한다는 실시간 증명:** `Apple M3 Ultra`는 SIMD 벡터화가 가능한 `GEMM` 및 `4096`-폭 버터플라이 워크로드(`W1`-`W3`)를 벽시계 속도에서 **`5.4×`-`7.8×`**, 더 낮은 `reported_j`에서 **`3.3×`-`6.0×`**(`W2`에서 `0.235 J` 대 `1.405 J`) 압도한다. 그러나 `64`비트 절사 정수 나눗셈이 병목인 엄격히 단일 코어 직렬 자기회귀 루프인 `W4`에서는 고부스트 `x86_64` 코어(`Intel Core i9-13900H` **`209.30 J`** 및 `AMD Ryzen AI Max+ 395` **`363.51 J`**)가 단일 스칼라 스레드를 위해 `32`코어 `256 GB` `UMA` 패키지를 깨워 두어 `~102.7 W` 칩 전력을 소모하는 `M3 Ultra`(`922.39 J`)를 **`4.41×` 및 `2.54×` 더 낮은 `reported_j`**로 앞선다. 오직 피크 `TOPS`가 아니라 워크로드별로 색인된 실시간 `reported_j` / `measured_j` 테이블만이 `W3`와 `W4` 모두를 진정한 에너지 최소점으로 안내한다.

![그림 2: 실시간 3벤더 하드웨어 비트 동일성 영수증 및 H0-H4 결함 주입 벤치마크](/figures/computational-raid/live-cross-vendor-quorum-and-falsifiers.svg)

---

<div id="5-falsifiable-evaluation-h0h4-and-negative-control-10000-trials-each" class="anchor-alias" aria-hidden="true"></div>

## 5. 반증 가능한 평가: `H0`-`H4` 및 음성 대조군 (각 `10,000`회 시험)

`scripts/liquid-raid/run_computational_raid_experiments.py`의 모든 가설(`master_seed = 20261203`, 기법당 `10,000`회 시험, `--verify-replay`로 결정론적 재현 검증 완료)은 구체적인 정량적 게이트를 시험한다.

<div id="51-h0-escalating-mirror-compare-3---escalate-5-vs-always-5" class="anchor-alias" aria-hidden="true"></div>

### 5.1 `H0` 단계적 미러 (`Compare-3 -> Escalate-5` 대 `Always-5`)

`5`-벤더 풀 위의 $f = 2$ 비잔틴 위협 모델에서 처음에 `2`개 복제본만 실행하는 것은 공모한 두 비잔틴 노드가 위조 다이제스트에 합의할 수 있으므로 공모에 취약하다. **`3`개의 독립 벤더 노드 (`Compare-3`)**를 실행하면 비둘기집 산술에 의해 그 허점이 닫힌다. 즉, `5`-노드 풀에서 최대 $f = 2$개 노드만 결함이라면 만장일치로 합의한 임의의 `3`개 노드에는 최소 $3 - 2 = 1$개의 정직한 노드가 포함되므로 `3`-자 만장일치 합의는 오수락 없이 정확하다. 오직 1단계에서 불일치가 관측될 때만 조정자가 노드 `4`와 `5`를 깨워 `resolve_bft_quorum_5`를 실행한다(`/data/liquid-raid/h0-escalating-mirror.json`).

- **정상 `SDC` ($p_{\text{fault}} = 10^{-3}$):** `26 / 10,000`회 시험에서 상향 조정되며(`Always-5` `5.000×` 대비 동종 에너지 `3.0052×` = **`39.90%` 절감**, `>= 35%` 게이트 통과; 가장 낮은 줄 순으로 `3`개 플리트 호스트를 먼저 배치하면 **`72.89%` `reported_j` 절감** [`1.196 J` 대 `4.413 J`]), 미탐지 결함은 **`0 / 10,000`**이다.
- **적대적 `5%` 공모 `f = 2` 비잔틴 공격 + $10^{-2}$ 무작위 결함:** `765 / 10,000`회 시험에서 상향 조정되지만 여전히 **동종 `36.94%`** 및 **이기종 `67.49%`** 에너지를 절감하며 미탐지 결함은 **`0 / 10,000`**이다. (비공모 $f = 1$ 풀에서는 `Compare-2 -> Escalate-3`가 `2.0022` 복제본을 사용하여 `4`-중 `BFT` 대비 **`49.95%`**, `Always-3` 대비 `33.26%`를 절감한다.)

<div id="52-h1-coded-parity-mds-coded-integerternary-gemm-over-mathbb-f_261-1" class="anchor-alias" aria-hidden="true"></div>
<div id="52-h1-coded-parity-mds-coded-integerternary-gemm-over-f261-1" class="anchor-alias" aria-hidden="true"></div>

### 5.2 `H1` 부호화 패리티 ($\mathbb{F}_{2^{61}-1}$ 상의 `MDS` 부호화 정수/삼진 `GEMM`)

`int8` 활성화 $A$를 $K$개 행-블록으로 분할하고 $N = K + 2f$명 워커($f = 2$) 전반에서 다항식 샤드 $\tilde{A}_s = \sum_{m=0}^{K-1} A_m x_s^m \pmod{2^{61}-1}$를 평가하면 모든 워커가 `GEMM`의 `1 / K`를 연산할 수 있다. 반환 시 새로운 무작위 열 사영 $r \in \mathbb{F}_{2^{61}-1}^{n}$이 행렬 신드롬을 1차원 Reed-Solomon 부호어로 축약하며, 이는 Berlekamp-Welch 오류 위치 지정(`berlekamp_welch_locate_2_errors`)과 그 뒤를 잇는 정확한 라그랑주 보간으로 해독된다(`/data/liquid-raid/h1-coded-matmul-mds.json`).

- **`K = 4, N = 8` ($f = 2$ 비잔틴 또는 $2f = 4$ 낙오자):** 단일 `GEMM` 연산의 **`2.0020×`** = **`5`-중 미러 에너지의 `0.4004×`**(`59.96%` 절감, `<= 0.5×` 게이트 통과) 비용으로 미지 위치 비잔틴 및 `4`-샤드 소실 시험 **`10,000 / 10,000`**건에서 정확한 부호 있는 정수를 복원한다(`0`건 미탐지 손상).
- **`K = 8, N = 12` ($f = 2$ 비잔틴 또는 $2f = 4$ 낙오자):** 단일 `GEMM` 연산의 **`1.5029×`** = **`5`-중 미러 에너지의 `0.3006×`**(`69.94%` 절감) 비용으로 역시 **`10,000 / 10,000`**건의 비트 완전 일치 복원을 달성한다(`0`건 미탐지 손상).

<div id="53-h2-verify-first-secret-seed-freivalds-vs-forged-huangabraham-abft" class="anchor-alias" aria-hidden="true"></div>

### 5.3 `H2` 선검증 (`비밀 시드 Freivalds` 대 위조된 `Huang-Abraham ABFT`)

고전적 Huang-Abraham `ABFT` [15]는 **고정되고 공개적으로 알려진 가중치 벡터** $\mathbf{1} = (1, \dots, 1)^T$를 사용하여 행 합과 열 합을 검사한다. `10,000`회의 적대적 시험(`/data/liquid-raid/h2-freivalds-verify-first.json`)에서 공격자는 $\mathbf{1}$의 우측 영공간과 좌측 영공간 모두에 놓이는 균형 잡힌 $2 \times 2$ 체커보드 섭동($\Delta_{i_1,j_1} = +\delta, \Delta_{i_1,j_2} = -\delta, \Delta_{i_2,j_1} = -\delta, \Delta_{i_2,j_2} = +\delta$)을 주입한다.

- **고정 벡터 Huang-Abraham `ABFT`:** **`10,000 / 10,000` (`100.0%`) 오수락**을 겪는다. 손상된 모든 행렬이 행-합 및 열-합 불변량을 조용히 통과한다.
- **커밋 후 비밀 시드 Freivalds ($2f + 1 = 5$회 검사 $\pmod{2^{61}-1}$):** 워커가 $C'$를 커밋한 *후*에 CSPRNG로부터 $r^{(1)}, \dots, r^{(5)}$를 추출하므로 공격자의 건전성 우회 확률은 기껏해야 $(2^{61}-1)^{-5} = 1.53 \times 10^{-92}$에 불과하다. 비밀 시드 Freivalds는 $n = 4096$에서 단일 실행 에너지의 **`1.0057×`**(`M3 Ultra`에서 `18.768 J` 대 `18.663 J`, **`Always-5` 대비 `79.89%` 절감**) 및 $n = 512$에서 **`1.0313×`**(`<< 1.2×` 게이트)만으로 위조 행렬 **`10,000 / 10,000` (`100.0%`)**을 포착한다(`0`건 오수락).

<div id="54-h3-capability-sized-lp-striping-vs-equal-split-and-mac-ssi-grounding" class="anchor-alias" aria-hidden="true"></div>

### 5.4 `H3` 권한 크기 기반 `LP` 스트라이핑 대 균등 분할 및 `mac-ssi` 실측 접지

실측 플리트 `W3` 속도(로컬 `UltraFusion` 호스트 `Apple M3 Ultra`: `5.110 tiles/s`, `18.663 J/tile`; `10 GB/s` `TB5` 경유 `Apple M5 Max`: `3.450 tiles/s`, `0.42 J` `TB5` 이동 에너지 포함 `21.820 J/tile`; `30 Gbps` `USB4` 경유 `AMD Ryzen AI Max+ 395`: `0.939 tiles/s`, `0.95 J` 이동 에너지 포함 `66.247 J/tile`; `/data/liquid-raid/h3-lp-capability-striping.json`) 전반에 걸쳐 권한 `LP`를 풀면 부등식 3의 양면이 모두 입증된다.

1. **여유 있는 마감시한 ($W = 100$ 타일, $D = 25.0\text{ s} \ge 19.57\text{ s}$):** `LP`는 **`M3 Ultra`에 `100.0%`, 원격 노드에 `0.0%`**를 배정한다(`1,866.3 J`). 이는 `Super-120B-Q3`(`~66 GB`)가 이미 `256 GB` Studio의 `~238 GB` Metal 워킹셋 안에 들어가 있었음에도 `mac-ssi` `ssi serve`가 **`40 tok/s` (`1`-노드 `M3 Ultra`)**에서 **`22 tok/s` (`3`-노드 `ggml-rpc`)**로 떨어진 이유를 정량적으로 설명한다.
2. **촉박한 마감시한 ($W = 100$ 타일, $D = 14.0\text{ s} < 19.57\text{ s}$):** 단일 노드 실행으로는 $D$를 맞출 수 없다. 소박한 `Equal-Split`(각 `33.33` 타일)은 가장 느린 노드 뒤에서 정체되어(`35.49 s` 완료 시간 = **`2.818 tiles/s`**, `14.0 s` `SLA` 위반!) `3,557.7 J`을 태운다. 권한 `LP`는 `M3 Ultra`에 `71.54` 타일, `M5 Max`(`TB5`)에 `28.46` 타일, `USB4` 노드에 `0.0`을 배정하여 **`1,956.1 J` (`45.02%` 에너지 절감**, 그리고 `10,000`회 무작위 촉박 마감시한 전반 평균 **`44.83%`** 절감으로 `> 15%` 게이트 크게 상회)로 $D = 14.0\text{ s}$를 정확히 충족한다(**`7.143 tiles/s` = 균등 분할 최소 경계 대비 `2.535×` 고속**).

<div id="55-h4-15-single-chip-swap-shield-and-10000-trial-branchy-negative-control" class="anchor-alias" aria-hidden="true"></div>

### 5.5 `H4` `1.5×` 단일 칩 교체 방패 및 `10,000`-시험 분기형 음성 대조군

- **`H4` (`1 + 0.5/N` 플리트 섭동 방패, `/data/liquid-raid/h4-chip-swap-shield.json`):** `1`개 노드에 `1.5×` 세대 가속 또는 `1/1.5×`(`0.667×`) 스로틀/공급 대체를 가하면 단일 칩 아키텍처($N = 1$)는 **`+50.00%` / `-33.33%`**(`>= 30%` 변동) 요동친다. $N$-노드 권한-스트라이핑 액체 RAID 풀 전반에서는 플리트 용량이 $1 + (\alpha - 1)/N$을 따르므로 **$N = 3$에서 `+16.67%` / `-11.11%`**, **$N = 5$에서 `+10.00%` / `-6.67%`**로 제한되며 **`10,000 / 10,000` (`100.0%`) 골든 `BLAKE3` 다이제스트 불변성**이 유지된다. `M5` 대비 `Apple M6`의 추정 향상(`1T` `~10%-12%` 및 `MT` `~21%-27%`)조차 `5`-노드 풀을 단 `+4.2%-5.4%`만 변화시켜 단일 벤더 업그레이드 인질극을 무력화한다.
- **음성 대조군 (`분기형 커널 패리티 배제`):** `10,000`개의 비선형 분기형 커널(`json_wai2_strict_parser`, `sel4_capdl_commit_gate`, `bpe_branch_tokenizer`, `rup_lrat_clause_checker`, `conditional_cinder_rollback`)을 시험하면 정책 컴파일러의 4단계가 **`10,000 / 10,000` (`100.0%`)**에 대해 **`parity_eligible = false`**를 설정하는 반면(`0`건 오라우팅), 구간별 분기 연산자에 선형 패리티 $g(x_1 + x_2) \stackrel{?}{=} g(x_1) + g(x_2)$를 강제하면 **`10,000 / 10,000` (`100.0%`)**의 대수 검사가 실패한다.
- **클린룸 명세 차분 검사 및 버스트 텔레메트리 에일리어싱 프로브:** 두 가지 구조적 반증 프로브로 제5절을 확장하면 런타임 투표가 포착할 수 있는 것과 포착할 수 없는 것이 모두 확인된다. (1) Knight & Leveson [28]에서 가져온 명세 수준 버그(`3,000`회 시험)가 주입된 독립 클린룸 Python/C89 참조 오라클(`Freivalds` + `K=4,N=8` `LCC` `2,000 / 2,000` 일치)은 런타임 `N=3` 투표가 공유 명세 공통 원인 버그(예: 경계 off-by-one 또는 묵시적 `i32` 클램프)를 **`3,000 / 3,000` (`100%`)** 놓치는 반면 `Spec ⊥ Impl` 차분 검증이 **`3,000 / 3,000` (`100%`)**을 포착함을 증명한다([`/data/liquid-raid/cleanroom-nversion-check.json`](/data/liquid-raid/cleanroom-nversion-check.json)); 그리고 (2) 버스트성 `2 ms` `120 W` / `18 ms` `15 W` 연산 구형파(`255.0 J` 실제 에너지)를 모의실험하면 `10-50 Hz` 폴링(`nvidia-smi` 방식, Yang, Adamek & Armour [29]; `MLPerf Power` [30]; `Hawkeye` [31]; `Gupta et al.` [32]; `Schöne et al.` [33])이 최대 **`370.59%`**의 에일리어싱 오차를 겪는 반면 적분형 `reported_j` 누산기는 **`0.0016%`** 이내, `10 kHz` 하드웨어 션트는 **`0.0%`** 이내를 유지함을 증명한다([`/data/liquid-raid/sampling-interval-aliasing-probe.json`](/data/liquid-raid/sampling-interval-aliasing-probe.json)).

![그림 3: 란다우어 배수 기법 선택, 7단계 순서형 정책 컴파일러, 및 탈-TOPS 조달 기준](/figures/computational-raid/landauer-policy-compiler-and-procurement.svg)

---

<div id="6-post-tops-hardware-procurement-rubric-and-2026-frontier-landscape" class="anchor-alias" aria-hidden="true"></div>

## 6. 탈-TOPS 하드웨어 조달 기준과 2026년 프론티어 지형

<div id="61-replacing-peak-tops-with-a-five-axis-procurement-rubric" class="anchor-alias" aria-hidden="true"></div>

### 6.1 피크 `TOPS`를 5축 조달 기준으로 대체하기

피크 `TOPS`는 메모리 상주성, 인터커넥트 절벽, 검증 비용, 그리고 유휴 패키지 전력을 누락한다. 연산 RAID는 피크 `TOPS`를 측정 가능한 다섯 가지 조달 좌표로 대체한다(`그림 3`).

1. **작업당 검증된 줄 (워크로드 부류별 $J_{\text{verified}}$):** 밀집 타일(`W3`)과 직렬 제어(`W4`) 모두에서 Freivalds/MDS/정족수 검증을 포함한 `measured_j` 또는 `reported_j`를 측정한다.
2. **가용 가속기 워킹셋 달러 (`$ / Working-Set GB`):** `mac-ssi`의 `plan_shards`가 하드웨어에서 입증했듯, macOS Metal은 가용 GPU 버퍼 워킹셋을 `KV` 및 스크래치 여유분을 제외한 물리 `RAM`의 `75%-93%`로 제한한다. 조달은 원시 표기 `RAM`이 아니라 **가용 비-`OOM` 워킹셋 기가바이트**로 가격을 매겨야 하며 정확한 산술을 강제해야 한다: **`512 GB` `Apple M5 Ultra` Mac Studio (`$22,299`, `기업 공개치`)**는 **`64 GB` `M5 Pro` Mac mini `8`대 (`8 × 64 GB = 512 GB`; 반면 `5 × 64 GB = 320 GB`이지 `512 GB`가 아님)**의 원시 메모리에 맞먹으면서도 `350B-450B` 모델이 하나의 `512 GB` `UltraFusion` 패키지 안에 들어갈 때마다 `7`개의 외부 `TB5` `250×` 대역폭 절벽을 피한다!
3. **패키지-대-패브릭 대역폭 비율 및 이동 에너지 ($B_{\text{pkg}} / B_{\text{link}}, e_{\text{move}}$):** 온패키지 `2.5 TB/s` `UltraFusion`을 `10 GB/s` 직접 `TB5`(`RDMA`용 `hop_limit = 1`, 허브 제로) 및 **`SC26` `Marvell` / `Penguin Solutions` `16 TB` 광자 `CXL` 메모리 풀**(`기업 공개치`) 같은 랙 규모 광학 메모리 풀과 대조한다.
4. **무권한 텔레메트리 및 정확 환 정수 처리량:** 부동소수점 `FMA` 비결합성에서 자유로운 고속 `int8`/`int32`/`int64` 파이프라인과 함께 접근 가능한 `IOReport`, `RAPL`, 또는 `INA238` 레일을 요구한다.
5. **교차 벤더 결함 독립성 (`>= 3`개 고유 실리콘 제조사):** `RAID 1`이나 `RAID 5` 정족수의 모든 슬롯을 단일 파운드리, 마이크로아키텍처, 또는 컴파일러 백엔드로 채워서는 안 된다.

<div id="62-situating-computational-raid-against-20242026-research-and-silicon-milestones" class="anchor-alias" aria-hidden="true"></div>

### 6.2 2024-2026년 연구 및 실리콘 이정표 대비 연산 RAID의 위치

| 2024-2026 벤치마크 / 시스템 | 주요 지표 및 공개 구분 | 연산 RAID와의 구조적 관계 |
| :--- | :--- | :--- |
| **`Taalas HC1` (`AMD` `$2.9B` 인수, 2026년 11월 17일)** [18] | `53B` 트랜지스터, `815 mm²` 레티클, 마스크 `ROM` `3/6`비트 가중치, `2.5 kW/server` (`기업 공개치`; 비공식 `200 W/chip` 수치는 **미검증**) | 제로-페치 특화의 물리적 한계(`~17,000 tok/s`)를 입증하지만 **모든 유동성을 희생함**(가중치를 수정하려면 새 웨이퍼 마스크 필요); 액체 밀-코어 + `RAID`는 소유 범용 실리콘 위에서 런타임 특화를 포착함 |
| **`HeteroMosaic`** (`UIUC-ChenLab`, `MICRO 2026`) [19] | 이기종 가속기 모자이크에 대한 아키텍처 상한 모델링 (`문헌 / 보고치`) | 시뮬레이션에서 이론적 이기종 스케줄링 상한을 확립함; 연산 RAID는 실시간 물리 `H_proc = 0` 교차 벤더 다이제스트, `TB5`/`USB4` 이동 페널티, 및 비잔틴 복구를 추가함 |
| **`EPFL uBFT`** (`ASPLOS 2023`) [20] & **`Chop Chop`** (`OSDI 2024`) [21] | `uBFT`: **`~10 µs`** `RDMA` 꼬리 지연 BFT 상태 기계 복제; `Chop Chop`: **`3.6 s`** 배치 지연에서 **`43.6M msg/s`** BFT 순서화 (`문헌 / 보고치`) | 지연 대 처리량의 양극단에서 **합의/메시지 순서화**를 해결하지만 여전히 복제본들이 상태 전이를 `2f + 1`회 실행해야 함; `RAID 5` (`MDS`)와 `Scrub` (`Freivalds`)는 *연산 실행*을 `5×`에서 `1.006×-1.503×`로 줄임 |
| **`Contagion`** (`DISC 2019`) [22] | 결정론적 전역 잠금 없이 **`O(log N)`** 메시지 표본으로 수행하는 리더 없는 확률적 비잔틴 합의 (`문헌 / 보고치`) | 조정자 병목 없이 대규모 피어 풀로 `Compare-3 -> 5` 영수증 가십을 확장할 때 `CALM` 반격자 전파를 보완함 |
| **`ParaVerser`** (`2025`) [23] & **`MEEK`** (`DAC 2025`) [24] | 실리콘 `SDC`에 대비한 다중 코어/이기종 코어 수준 실행 검사(`MEEK`) 및 병렬 다양 검증(`ParaVerser`) (`문헌 / 보고치`) | 로컬 검사기 코어를 통해 칩 내부 `SDC`를 포착함; 연산 RAID는 검사를 독립 칩 제조사들(`Apple + AMD + Intel`)과 대수적 `GF(2^{61}-1)` 부호로 끌어올림 |
| **`CENTAUR`** (`IEEE A-SSCC 2025`) [25] & **`Occamy`** (`ETH Zürich`, `2024-2025`) [26] | `CENTAUR`: **`38.5 TFLOPS/W`** 혼합 정밀도 `CIM` 매크로; `Occamy`: 이중 칩렛 **`432` `RV32G` 코어** + `HBM2e` (`문헌 / 보고치`) | 차세대 초저-$\Lambda_s$ 연산 칩렛과 개방형 `RISC-V` 매니코어가 `.liq` 계약을 재작성하지 않고도 연산 RAID 정책 컴파일러의 5단계와 7단계에 바로 연결됨 |

---

<div id="7-pre-registered-falsifiers-craid-f0craid-f6-and-reproducible-manifest" class="anchor-alias" aria-hidden="true"></div>

## 7. 사전 등록 반증 시험 (`CRAID-F0`-`CRAID-F6`) 및 재현 가능 매니페스트

`/data/liquid-raid/` 아래의 모든 `7`개 사전 등록 반증 시험과 `11`개 내용 주소 지정 JSON 아티팩트는 `python3 scripts/liquid-raid/run_computational_raid_experiments.py --verify-replay`를 통해 비트 단위로 동일하게 재현된다(`REPLAY_OK: 11/11`, 매니페스트 `sha256: b2d976cf9ce3a85f4e3456f76c1e3efc95311bbb6e9b22ebae5bde828e713041`).

| 반증 ID | 가설 및 구체적 반증 게이트 | 측정 결과 (`10,000`회 시험 / 실시간 하드웨어) | 판정 |
| :--- | :--- | :--- | :--- |
| **`CRAID-F0`** | `Apple ARM64`, `AMD Zen 5`, `Intel x86_64` 전반의 실시간 `W1`-`W4` 실행이 `0`-비트(`SHA-256` & `BLAKE3`)로 일치하고 `10,000 / 10,000` `3-of-4` 및 `3-of-5` 실시간 다이제스트 정족수를 복구해야 함 | `3`벤더 + Python 참조 간 `5 / 5` 실시간 워크로드 비트 완전 일치; `10,000 / 10,000` `BFT` 복구; `IOReport` & `RAPL` `reported_j` 수집 | `PASS` |
| **`CRAID-F1`** | `H0` `Compare-3 -> Escalate-5`는 $f \le 2$ 공모 하에서 미탐지 결함 `0 / 10,000`으로 `Always-5` 에너지를 `>= 35%` 절감해야 함 | **동종 `39.90%`** 및 **줄-정렬 `72.89%`** 절감 ($p = 10^{-3}$); `5%` 능동 공모 하 `36.94%`; 미탐지 `0 / 10,000` | `PASS` |
| **`CRAID-F2`** | `H1` `MDS` 부호화 `GEMM` ($K=4,N=8$ & $K=8,N=12$)는 미탐지 손상 `0 / 10,000`으로 `5`-중 미러 에너지의 `<= 0.5×`에서 실행되어야 함 | `5`-중 미러의 **`0.4004×`** ($K=4,N=8$) 및 **`0.3006×`** ($K=8,N=12$); 비잔틴 또는 `4`-소실 실패 **`0 / 10,000`** | `PASS` |
| **`CRAID-F3`** | `H2` 영공간 위조 행렬이 고정 벡터 `ABFT`를 속이는 반면 `2f+1` 비밀 시드 Freivalds는 `< 1.2×` 에너지로 `10,000 / 10,000`을 포착해야 함 | 고정 `ABFT`: **`10,000 / 10,000` 오수락 (`100%`)**; 비밀 Freivalds: **`10,000 / 10,000` 포착**, 에너지 **`1.0057×`** ($n=4096$) / **`1.0313×`** ($n=512$) | `PASS` |
| **`CRAID-F4`** | `H3` 권한 `LP`는 여유 $D$에서 원격 스트라이프 `0`을 배정하고 촉박 $D$에서 균등 분할 대비 `> 15%` 에너지 절감 + 더 높은 처리량을 달성해야 함 | 여유 $D$에서 원격 `0%` (`mac-ssi` `40 -> 22 tok/s` 진단); 균등 분할 대비 **`45.02%` 에너지 절감** (`10k`-스윕 평균 `44.83%`) & **`2.535×` 처리량** | `PASS` |
| **`CRAID-F5`** | `H4` `1.5×` / `0.667×` 칩 교체는 $N=1$을 `>= 30%` 요동치게 하는 반면 $N=3, 5$는 `100%` 다이제스트 불변성으로 $1 + (\alpha - 1)/N$에 묶어야 함 | $N=1$: `+50.0% / -33.3%`; $N=3$: **`+16.67% / -11.11%`**; $N=5$: **`+10.00% / -6.67%`**; **`10,000 / 10,000` 정확한 `BLAKE3`** | `PASS` |
| **`CRAID-F6`** | 음성 대조군: `7`단계 컴파일러가 `10,000 / 10,000`개의 분기형 파서/커밋 커널을 `parity_eligible = false`로 경로 지정해야 함 | **`0 / 10,000` 오라우팅** (`100%` `parity_eligible = false`); 강제 선형 패리티는 `10,000 / 10,000` 대수 검사 실패 | `PASS` |

| 아티팩트 경로 (`/data/liquid-raid/`) | 크기 (`B`) | `SHA-256` 접두사 | 과학적 및 하드웨어 내용 |
| :--- | :--- | :--- | :--- |
| [`/data/liquid-raid/live-cross-vendor-digests.json`](/data/liquid-raid/live-cross-vendor-digests.json) | `16,285` | `25f9f065b9b77afc...` | 실시간 `SSH` 하드웨어 영수증 (`Apple M3 Ultra`, `AMD Ryzen AI Max+ 395`, `Intel Core i9-13900H`), `IOReport`/`RAPL` `reported_j`, `10,000`-시험 `3-of-4` & `3-of-5` 실시간 다이제스트 정족수 |
| [`/data/liquid-raid/h0-escalating-mirror.json`](/data/liquid-raid/h0-escalating-mirror.json) | `2,469` | `f3218a9a963ad503...` | `H0` `Compare-3 -> Escalate-5` 대 `Always-5` (동종 `39.90%` / 이기종 `72.89%` 절감, `0 / 10,000` 미탐지) |
| [`/data/liquid-raid/h1-coded-matmul-mds.json`](/data/liquid-raid/h1-coded-matmul-mds.json) | `1,633` | `a32a8c9c6f12880b...` | $\mathbb{F}_{2^{61}-1}$ 상의 `H1` Reed-Solomon `MDS` 부호화 `GEMM` (`5`-중 대비 `0.3006×` & `0.4004×`, Berlekamp-Welch `10,000 / 10,000`) |
| [`/data/liquid-raid/h2-freivalds-verify-first.json`](/data/liquid-raid/h2-freivalds-verify-first.json) | `1,074` | `757719cf0f02eb46...` | `H2` `10,000`개 영공간 위조 행렬 (고정 `ABFT` `100%` 실패 대 비밀 시드 Freivalds `1.0057×`로 `100%` 포착) |
| [`/data/liquid-raid/h3-lp-capability-striping.json`](/data/liquid-raid/h3-lp-capability-striping.json) | `2,946` | `57c59402349ee3cf...` | `H3` 권한 `LP` 해법기, `TB5`/`USB4` 이동 에너지, `mac-ssi` `40 -> 22 tok/s` 진단, `10,000`회 촉박 마감시한 시험 |
| [`/data/liquid-raid/h4-chip-swap-shield.json`](/data/liquid-raid/h4-chip-swap-shield.json) | `1,932` | `c84507a1f1d33120...` | $N = 1, 3, 5$에 걸친 `H4` `1.5×` 및 `1/1.5×` 단일 칩 섭동 스윕 (`100%` 골든 다이제스트 불변성) |
| [`/data/liquid-raid/policy-compiler-and-landauer.json`](/data/liquid-raid/policy-compiler-and-landauer.json) | `3,214` | `48dc7747ca9b1227...` | `300 K` 란다우어 배수 $\Lambda_s$, `3`개 교차 부등식, `7`단계 컴파일러, 및 `10,000`-시험 분기형 음성 대조군 |
| [`/data/liquid-raid/cleanroom-nversion-check.json`](/data/liquid-raid/cleanroom-nversion-check.json) | - | 매니페스트에 등록됨 | `2,000`-시험 클린룸 오라클 검사 + `3,000`-시험 Knight & Leveson 공통 원인 `Spec ⊥ Impl` 증명 |
| [`/data/liquid-raid/sampling-interval-aliasing-probe.json`](/data/liquid-raid/sampling-interval-aliasing-probe.json) | - | 매니페스트에 등록됨 | `2 ms` `120 W` / `18 ms` `15 W` 에일리어싱 (거친 폴링 `370.59%` 대 적분 카운터 `0.0016%`) |
| [`/data/liquid-raid/falsifier-report-craid.json`](/data/liquid-raid/falsifier-report-craid.json) | `3,189` | `881454e59bdf442f...` | `CRAID-F0`-`CRAID-F6` 마스터 검증 판정 원장 (`7 / 7 PASS`) |
| [`/data/liquid-raid/manifest.json`](/data/liquid-raid/manifest.json) | - | `b2d976cf9ce3a85f...` | 전체 `10`개 데이터 아티팩트에 걸친 내용 주소 지정 `SHA-256` 및 `BLAKE3` 매니페스트 |

---

<div id="references" class="anchor-alias" aria-hidden="true"></div>

## 참고문헌

<ol data-refs="1">
  <li>C. Gentry, "Fully homomorphic encryption using ideal lattices," in <i>Proceedings of the 41st Annual ACM Symposium on Theory of Computing (STOC)</i>, pp. 169-178, 2009. doi:<a href="https://doi.org/10.1145/1536414.1536440">10.1145/1536414.1536440</a></li>
  <li>A. Barak and A. Shiloh, "A distributed load-balancing policy for a multicomputer," <i>Software: Practice and Experience</i>, vol. 15, no. 9, pp. 901-913, 1985. doi:<a href="https://doi.org/10.1002/spe.4380150905">10.1002/spe.4380150905</a></li>
  <li>J. K. Ousterhout, A. R. Cherenson, F. Douglis, M. N. Nelson, and B. B. Welch, "The Sprite network operating system," <i>IEEE Computer</i>, vol. 21, no. 2, pp. 23-36, 1988. doi:<a href="https://doi.org/10.1109/2.16">10.1109/2.16</a></li>
  <li>A. S. Tanenbaum, R. van Renesse, H. van Staveren, G. J. Sharp, and S. J. Mullender, "Experiences with the Amoeba distributed operating system," <i>Communications of the ACM</i>, vol. 33, no. 12, pp. 46-63, 1990. doi:<a href="https://doi.org/10.1145/96267.96281">10.1145/96267.96281</a></li>
  <li>R. Pike, D. Presotto, S. Dorward, B. Flandrena, K. Thompson, H. Trickey, and P. Winterbottom, "Plan 9 from Bell Labs," <i>Computing Systems</i>, vol. 8, no. 3, pp. 221-254, 1995.</li>
  <li>C. Morin, R. Lottiaux, G. Vallée, P. Gallard, G. Utard, R. Badrinath, and L. Rilling, "Kerrighed: A single system image cluster operating system for high performance computing," in <i>Euro-Par 2003 Parallel Processing</i>, Springer LNCS vol. 2790, pp. 1291-1294, 2003. doi:<a href="https://doi.org/10.1007/978-3-540-45209-6_175">10.1007/978-3-540-45209-6_175</a></li>
  <li>M. J. Litzkow, M. Livny, and M. W. Mutka, "Condor - A hunter of idle workstations," in <i>Proceedings of the 8th International Conference on Distributed Computing Systems (ICDCS)</i>, pp. 104-111, 1988. doi:<a href="https://doi.org/10.1109/DCS.1988.12507">10.1109/DCS.1988.12507</a></li>
  <li>D. P. Anderson, "BOINC: A system for public-resource computing and storage," in <i>Proceedings of the 5th IEEE/ACM International Workshop on Grid Computing</i>, pp. 4-10, 2004. doi:<a href="https://doi.org/10.1109/GRID.2004.14">10.1109/GRID.2004.14</a></li>
  <li>D. A. Patterson, G. Gibson, and R. H. Katz, "A case for redundant arrays of inexpensive disks (RAID)," in <i>Proceedings of ACM SIGMOD</i>, pp. 109-116, 1988. doi:<a href="https://doi.org/10.1145/50202.50214">10.1145/50202.50214</a></li>
  <li>I. S. Reed and G. Solomon, "Polynomial codes over certain finite fields," <i>Journal of the Society for Industrial and Applied Mathematics</i>, vol. 8, no. 2, pp. 300-304, 1960. doi:<a href="https://doi.org/10.1137/0108018">10.1137/0108018</a></li>
  <li>K. Lee, M. Lam, R. Pedarsani, D. Papailiopoulos, and K. Ramchandran, "Speeding up distributed machine learning using codes," <i>IEEE Transactions on Information Theory</i>, vol. 64, no. 3, pp. 1514-1529, 2018. doi:<a href="https://doi.org/10.1109/TIT.2017.2736066">10.1109/TIT.2017.2736066</a></li>
  <li>E. R. Berlekamp and L. R. Welch, "Error correction for algebraic block codes," U.S. Patent 4,633,470, Dec. 30, 1986 (expired into public domain).</li>
  <li>Q. Yu, S. Li, N. Raviv, S. M. M. Kalan, M. Soltanolkotabi, and S. A. Avestimehr, "Lagrange coded computing: Optimal design for resiliency, security, and privacy," in <i>Proceedings of AISTATS</i>, PMLR vol. 89, pp. 1215-1225, 2019. arXiv:<a href="https://arxiv.org/abs/1806.00939">1806.00939</a></li>
  <li>R. Freivalds, "Fast probabilistic algorithms," in <i>Mathematical Foundations of Computer Science (MFCS)</i>, Springer LNCS vol. 74, pp. 57-69, 1979. doi:<a href="https://doi.org/10.1007/3-540-09526-8_5">10.1007/3-540-09526-8_5</a></li>
  <li>K.-H. Huang and J. A. Abraham, "Algorithm-based fault tolerance for matrix operations," <i>IEEE Transactions on Computers</i>, vol. C-33, no. 6, pp. 518-528, 1984. doi:<a href="https://doi.org/10.1109/TC.1984.1676475">10.1109/TC.1984.1676475</a></li>
  <li>G. Klein et al., "seL4: Formal verification of an OS kernel," in <i>Proceedings of the ACM SIGOPS 22nd Symposium on Operating Systems Principles (SOSP)</i>, pp. 207-220, 2009. doi:<a href="https://doi.org/10.1145/1629575.1629596">10.1145/1629575.1629596</a></li>
  <li>R. Landauer, "Irreversibility and heat generation in the computing process," <i>IBM Journal of Research and Development</i>, vol. 5, no. 3, pp. 183-191, 1961. doi:<a href="https://doi.org/10.1147/rd.53.0183">10.1147/rd.53.0183</a></li>
  <li>Advanced Micro Devices (AMD) and Taalas Inc., "AMD acquisition of Taalas ($2.9B, Nov. 17, 2026) and HC1 53B-transistor 815 mm² mask-ROM 3/6-bit inference server disclosures (2.5 kW/server)," corporate and technical disclosures, 2025-2026.</li>
  <li>UIUC ChenLab, "HeteroMosaic: Upper-bound modeling and scheduling across heterogeneous accelerator mosaics," in <i>Proceedings of the 59th IEEE/ACM International Symposium on Microarchitecture (MICRO)</i>, 2026.</li>
  <li>M. K. Aguilera, R. Guerraoui, A. Murat, A. Xygkis, I. Zablotchi, et al., "uBFT: Microsecond-scale BFT using disaggregated memory," in <i>Proceedings of ACM ASPLOS</i>, vol. 2, pp. 862-877, 2023. doi:<a href="https://doi.org/10.1145/3575693.3575732">10.1145/3575693.3575732</a></li>
  <li>M. Chambon, R. Guerraoui, M. Pavlovic, and A. Xygkis, "Chop Chop: Byzantine atomic broadcast to the network limit," in <i>18th USENIX Symposium on Operating Systems Design and Implementation (OSDI)</i>, pp. 429-447, 2024.</li>
  <li>R. Guerraoui, P. Kuznetsov, M. Monti, M. Pavlovic, and D.-A. Seredinschi, "Scalable Byzantine reliable broadcast ( and Contagion probabilistic consensus)," in <i>33rd International Symposium on Distributed Computing (DISC)</i>, LIPIcs vol. 146, pp. 22:1-22:16, 2019. doi:<a href="https://doi.org/10.4230/LIPIcs.DISC.2019.22">10.4230/LIPIcs.DISC.2019.22</a></li>
  <li>ParaVerser Authors, "ParaVerser: Parallelized diverse verification for silent data corruption resilience," architecture and dependability technical report, 2025.</li>
  <li>MEEK Authors, "MEEK: Low-overhead heterogeneous core execution checking against silent data corruption," in <i>Proceedings of the 62nd ACM/IEEE Design Automation Conference (DAC)</i>, 2025.</li>
  <li>CENTAUR Authors, "CENTAUR: A 38.5-TFLOPS/W energy-efficient compute-in-memory accelerator," in <i>Proceedings of the IEEE Asian Solid-State Circuits Conference (A-SSCC)</i>, 2025.</li>
  <li>G. Paulin, P. Scheffler, T. Benz, M. Cavalcante, T. Fischer, M. Eggimann, Y. Zhang, N. Wistoff, L. Bertaccini, L. Colagrande, G. Ottavi, F. K. Gürkaynak, D. Rossi, and L. Benini, "Occamy: A 432-core 28.1-DP-GFLOP/s/W 83%-FPU-utilization dual-chiplet, dual-HBM2E RISC-V-based accelerator for stencil and sparse linear algebra Computations in 12-nm FinFET," <i>IEEE Journal of Solid-State Circuits</i>, vol. 60, no. 1, pp. 181-195, 2025. doi:<a href="https://doi.org/10.1109/JSSC.2024.3443235">10.1109/JSSC.2024.3443235</a></li>
  <li>United Nations Department of Economic and Social Affairs, Population Division, <i>World Population Prospects 2024 (WPP 2024)</i>, mid-2026 global population series (8.301 billion), 2024; Marvell Technology and Penguin Solutions, "16 TB optical CXL photonic memory pool demonstration," <i>Supercomputing (SC26)</i> disclosures, Nov. 2026.</li>
  <li>J. C. Knight and N. G. Leveson, "An experimental evaluation of the assumption of independence in multiversion programming," <i>IEEE Transactions on Software Engineering</i>, vol. SE-12, no. 1, pp. 96-109, 1986. doi:<a href="https://doi.org/10.1109/TSE.1986.6312924">10.1109/TSE.1986.6312924</a></li>
  <li>Z. Yang, K. Adamek, and W. Armour, "Part-time Power Measurements: nvidia-smi's Lack of Attention," <i>arXiv</i>:2312.02741, 2023. doi:<a href="https://doi.org/10.48550/arXiv.2312.02741">10.48550/arXiv.2312.02741</a></li>
  <li>A. Tschand et al., "MLPerf Power: Benchmarking the Energy Efficiency of Machine Learning Systems from Microwatts to Megawatts for Sustainable AI," <i>arXiv</i>:2410.12032, 2024. doi:<a href="https://doi.org/10.48550/arXiv.2410.12032">10.48550/arXiv.2410.12032</a></li>
  <li>E. Badash et al., "Hawkeye: Reproducing GPU-Level Non-Determinism," <i>arXiv</i>:2603.20421, 2026. doi:<a href="https://doi.org/10.48550/arXiv.2603.20421">10.48550/arXiv.2603.20421</a></li>
  <li>S. Gupta, J. Hellings, S. Rahnama, X. Yao, and M. Sadoghi, "Dissecting BFT Consensus: In Trusted Components we Trust!," <i>arXiv</i>:2202.01354, 2022. doi:<a href="https://doi.org/10.48550/arXiv.2202.01354">10.48550/arXiv.2202.01354</a></li>
  <li>R. Sch&ouml;ne, T. Ilsche, M. Bielert, F. Velten, M. Schmidl, and D. Hackenberg, "Energy Efficiency Aspects of the AMD Zen 2 Architecture," <i>arXiv</i>:2108.00808, 2021. doi:<a href="https://doi.org/10.48550/arXiv.2108.00808">10.48550/arXiv.2108.00808</a></li>
</ol>
