---
title: "RAID computacional para Liquid Silicon: distribuição em sandboxes isolados por capacidades, quóruns escalonados, álgebra linear codificada e seleção termodinâmica de esquemas em hardware heterogêneo"
deck: "Substituição da replicação quíntupla estática e da aquisição guiada por tera-operações por segundo (TOPS) de pico por uma disciplina algébrica e termodinâmica de RAID Computacional (Redundant Array of Independent Disks) para computadores heterogêneos próprios: unindo sandboxes isolados por capacidades, execução exata bit a bit ao vivo entre três fabricantes em Apple Arm de 64 bits (ARM64), Advanced Micro Devices (AMD) Zen 5 e Intel x86_64, quóruns bizantinos escalonados, multiplicação de matrizes codificada de Reed-Solomon e Lagrange, verificação pós-confirmação de Freivalds com semente secreta e particionamento por prazo via programação linear."
lang: "pt"
source: "computational-raid-liquid-silicon"
complete: true
---

<div id="computational-raid-for-liquid-silicon-capability-sandboxed-striping-escalating-quorums-coded-linear-algebra-and-thermodynamic-scheme-selection-across-heterogeneous-hardware" class="anchor-alias" aria-hidden="true"></div>

*{{revision}}. Estudos complementares da trilha Liquid: [Linguagem Líquida (Estudo #36)](/papers/liquid-language/) · [Arquitetura de Canais Sensoriais (Estudo #37)](/papers/sensory-channel-collapse-bci-intent/) · [Do Silício Virtual ao Liquid Silicon](/papers/liquid-silicon/). Recibos reproduzíveis: [/data/liquid-raid/manifest.json](/data/liquid-raid/manifest.json).*

<ul id="terms" class="sr-only" aria-label="Acrônimos e abreviações definidos">
  <li>ABI: Interface Binária de Aplicação (Application Binary Interface)</li>
  <li>ABFT: Tolerância a falhas baseada em algoritmos (Algorithm-Based Fault Tolerance)</li>
  <li>AI: Inteligência Artificial</li>
  <li>ALU: Unidade lógica e aritmética</li>
  <li>AMD: Advanced Micro Devices</li>
  <li>AMU: Contador de energia da Apple Activity Monitor Unit</li>
  <li>ANE: Apple Neural Engine</li>
  <li>API: Interface de programação de aplicações</li>
  <li>APU: Unidade de processamento acelerado (Accelerated Processing Unit)</li>
  <li>ARM64: Arquitetura de conjunto de instruções Arm de 64 bits</li>
  <li>ASIC: Circuito integrado de aplicação específica</li>
  <li>ASPLOS: Architectural Support for Programming Languages and Operating Systems</li>
  <li>AST: Árvore sintática abstrata</li>
  <li>AVX: Advanced Vector Extensions</li>
  <li>AVX2: Advanced Vector Extensions 2</li>
  <li>BCI: Interface Cérebro-Computador (Brain-Computer Interface)</li>
  <li>BF16: Representação de 16 bits Brain Floating Point</li>
  <li>BFT: Tolerância a falhas bizantinas (Byzantine Fault Tolerance)</li>
  <li>BLAKE3: Função criptográfica de resumo em árvore de 256 bits</li>
  <li>BOINC: Berkeley Open Infrastructure for Network Computing</li>
  <li>BOS: Token de início de sequência (Beginning-of-Sequence)</li>
  <li>BPE: Codificação por pares de bytes (Byte Pair Encoding)</li>
  <li>CALM: Consistência como monotonicidade lógica (Consistency As Logical Monotonicity)</li>
  <li>CAP: Descritor de capacidade</li>
  <li>CapDL: Linguagem de distribuição de capacidades do seL4 (Capability Distribution Language)</li>
  <li>CAS: Armazenamento endereçado por conteúdo (Content-Addressed Storage)</li>
  <li>CC: Coerente em cache</li>
  <li>ccNUMA: Acesso não uniforme à memória com coerência de cache</li>
  <li>CEGIS: Síntese indutiva guiada por contraexemplos (Counterexample-Guided Inductive Synthesis)</li>
  <li>CENTAUR: Acelerador compute-in-memory de precisão mista ultraeficiente apresentado na IEEE A-SSCC 2025</li>
  <li>CIM: Computação na memória (Compute-In-Memory)</li>
  <li>CLI: Interface de linha de comando</li>
  <li>CMOS: Semicondutor complementar de óxido metálico</li>
  <li>CODATA: Comitê de Dados do Conselho Científico Internacional</li>
  <li>CPU: Unidade central de processamento</li>
  <li>CRAID: Prefixo da família de falseadores de RAID Computacional</li>
  <li>CSPRNG: Gerador de números pseudoaleatórios criptograficamente seguro</li>
  <li>CXL: Compute Express Link</li>
  <li>DAC: Design Automation Conference</li>
  <li>DC: Corrente contínua</li>
  <li>DISC: International Symposium on Distributed Computing</li>
  <li>DMA: Acesso direto à memória (Direct Memory Access)</li>
  <li>DRAM: Memória dinâmica de acesso aleatório</li>
  <li>DSA: DeepSeek Sparse Attention</li>
  <li>DSM: Memória compartilhada distribuída (Distributed Shared Memory)</li>
  <li>ECC: Memória com código corretor de erros (Error-Correcting Code)</li>
  <li>EPFL: École Polytechnique Fédérale de Lausanne</li>
  <li>ETH: Eidgenössische Technische Hochschule Zürich</li>
  <li>FHE: Criptografia totalmente homomórfica (Fully Homomorphic Encryption)</li>
  <li>FLOPS: Operações de ponto flutuante por segundo</li>
  <li>FMA: Multiplicação e adição fundidas (Fused Multiply-Add)</li>
  <li>FP16: Ponto flutuante de 16 bits IEEE-754</li>
  <li>FP32: Ponto flutuante de 32 bits IEEE-754</li>
  <li>FPGA: Arranjo de portas programável em campo</li>
  <li>FTO: Fronteira de liberdade de operação em patentes e estado da técnica (Freedom-to-Operate)</li>
  <li>FUSE: Sistema de arquivos em espaço de usuário (Filesystem in Userspace)</li>
  <li>GB: Gigabyte</li>
  <li>GDSII: Formato de fotomáscara de wafer Graphic Data System II</li>
  <li>GEMM: Multiplicação geral de matrizes (General Matrix Multiplication)</li>
  <li>GF: Corpo de Galois (corpo primo finito)</li>
  <li>GGUF: Contêiner de modelo quantizado GPT-Generated Unified Format</li>
  <li>GPU: Unidade de processamento gráfico</li>
  <li>HBM: Memória de alta largura de banda (High Bandwidth Memory)</li>
  <li>HBM2: High Bandwidth Memory geração 2</li>
  <li>HBM2e: High Bandwidth Memory estendida geração 2</li>
  <li>HC1: Processador de inferência Llama com ROM de máscara dedicada da Taalas</li>
  <li>HPC: Computação de alto desempenho (High-Performance Computing)</li>
  <li>HTML: HyperText Markup Language</li>
  <li>HTP: Qualcomm Hexagon Tensor Processor</li>
  <li>HTTP: Hypertext Transfer Protocol</li>
  <li>HVX: Qualcomm Hexagon Vector Extensions</li>
  <li>IEEE: Instituto de Engenheiros Eletricistas e Eletrônicos</li>
  <li>INA238: Monitor digital de potência de precisão da Texas Instruments</li>
  <li>IO: Entrada e saída</li>
  <li>IOKit: Framework de drivers de dispositivos do kernel macOS</li>
  <li>IP: Internet Protocol</li>
  <li>IPC: Comunicação entre processos</li>
  <li>ISA: Arquitetura do conjunto de instruções</li>
  <li>JSON: JavaScript Object Notation</li>
  <li>KB: Kilobyte</li>
  <li>KLU: Solucionador direto esparso de circuitos Clark Kent LU</li>
  <li>KV: Cache de atenção chave-valor (Key-Value)</li>
  <li>LAN: Rede local</li>
  <li>LCC: Computação codificada de Lagrange (Lagrange Coded Computing)</li>
  <li>LIQB1: Formato binário de fio de 64 bytes da Linguagem Líquida versão 1</li>
  <li>LLM: Modelo de linguagem de grande porte</li>
  <li>LP: Programação linear</li>
  <li>LRAT: Formato de prova Linear Resolution Asymmetric Tautology</li>
  <li>LUT: Tabela de consulta (Lookup Table)</li>
  <li>LUT4: Tabela de consulta de quatro bits</li>
  <li>M3U: Apple M3 Ultra</li>
  <li>MAC: Operação de multiplicação e acumulação</li>
  <li>MB: Megabyte</li>
  <li>MCP: Model Context Protocol</li>
  <li>MDS: Código algébrico separável de distância máxima (Maximum Distance Separable)</li>
  <li>MEEK: Verificador heterogêneo de execução em nível de núcleo relatado na DAC 2025</li>
  <li>MICRO: IEEE/ACM International Symposium on Microarchitecture</li>
  <li>MLX: Framework de arranjos e aprendizado de máquina para Apple Silicon</li>
  <li>MMIO: Entrada e saída mapeadas em memória</li>
  <li>MOESI: Protocolo de coerência de cache Modified-Owned-Exclusive-Shared-Invalid</li>
  <li>MOSFET: Transistor de efeito de campo metal-óxido-semicondutor</li>
  <li>MOSIX: Multicomputer Operating System for UNIX</li>
  <li>MT: Execução multithread (Multi-Thread)</li>
  <li>NEON: Extensão arquitetural Arm Advanced SIMD</li>
  <li>NPU: Unidade de processamento neural</li>
  <li>NUMA: Acesso não uniforme à memória</li>
  <li>NVIDIA: Fabricante de computação acelerada NVIDIA Corporation</li>
  <li>OOM: Condição de aborto por esgotamento de memória (Out-of-Memory)</li>
  <li>OS: Sistema operacional</li>
  <li>OSDI: USENIX Symposium on Operating Systems Design and Implementation</li>
  <li>OSS: Software de código aberto (Open-Source Software)</li>
  <li>PASS: Verificação de falseador pré-registrado aprovada</li>
  <li>PD: Domínio de proteção do seL4 (Protection Domain)</li>
  <li>PID: Identificador de processo (Process Identifier)</li>
  <li>PMIC: Circuito integrado de gerenciamento de energia</li>
  <li>POSIX: Portable Operating System Interface</li>
  <li>QCM6490: Sistema-em-chip industrial Qualcomm Dragonwing</li>
  <li>QF: Livre de quantificadores (Quantifier-Free)</li>
  <li>QNN: Qualcomm Neural Network SDK</li>
  <li>QUIC: Protocolo de transporte criptografado multiplexado baseado em UDP</li>
  <li>RAID: Redundant Array of Independent Disks (generalizado aqui para RAID Computacional)</li>
  <li>RAIS: Redundant Array of Independent Servers (arquitetura de failover de armazenamento/servidores)</li>
  <li>RAM: Memória de acesso aleatório (Random-Access Memory)</li>
  <li>RAPL: Contador de energia em hardware Running Average Power Limit</li>
  <li>RDMA: Acesso direto remoto à memória (Remote Direct Memory Access)</li>
  <li>RISC: Computador com conjunto reduzido de instruções</li>
  <li>RMS: Raiz do valor quadrático médio (Root Mean Square)</li>
  <li>ROM: Memória somente de leitura (Read-Only Memory)</li>
  <li>RPC: Chamada remota de procedimento (Remote Procedure Call)</li>
  <li>RRNS: Sistema numérico residual redundante (Redundant Residue Number System)</li>
  <li>RUP: Propagação unitária reversa (Reverse Unit Propagation)</li>
  <li>RV32G: Conjunto de instruções RISC-V de uso geral de 32 bits</li>
  <li>SAT: Satisfatibilidade booleana</li>
  <li>SC26: International Conference for High Performance Computing, Networking, Storage, and Analysis 2026</li>
  <li>SDC: Corrupção silenciosa de dados (Silent Data Corruption)</li>
  <li>SGI: Silicon Graphics, Inc.</li>
  <li>SHA: Algoritmo de resumo seguro (Secure Hash Algorithm)</li>
  <li>SHM: Memória compartilhada (Shared Memory)</li>
  <li>SIGBUS: Sinal POSIX de falha de proteção por erro de barramento</li>
  <li>SIGSEGV: Sinal POSIX de falha de proteção por violação de segmentação</li>
  <li>SIMD: Single Instruction Multiple Data</li>
  <li>SLA: Acordo de nível de serviço (Service-Level Agreement)</li>
  <li>SLS: Armazenamento de nível único (Single-Level Store)</li>
  <li>SNN: Rede neural de pulsos (Spiking Neural Network)</li>
  <li>SNR: Relação sinal-ruído</li>
  <li>SPEF: Standard Parasitic Exchange Format</li>
  <li>SPICE: Simulation Program with Integrated Circuit Emphasis</li>
  <li>SRAM: Memória estática de acesso aleatório</li>
  <li>SSCC: IEEE Asian Solid-State Circuits Conference (A-SSCC)</li>
  <li>SSH: Protocolo Secure Shell</li>
  <li>SSI: Imagem única de sistema (Single System Image)</li>
  <li>SWIM: Scalable Weakly-consistent Infection-style Process Group Membership Protocol</li>
  <li>TB: Terabyte</li>
  <li>TB4: Interconexão Thunderbolt 4</li>
  <li>TB5: Interconexão Thunderbolt 5 (80/120 Gbps)</li>
  <li>TCP: Transmission Control Protocol</li>
  <li>TDP: Potência térmica de projeto (Thermal Design Power)</li>
  <li>TFLOPS: Tera-operações de ponto flutuante por segundo</li>
  <li>TI: Texas Instruments</li>
  <li>TOPS: Tera-operações por segundo</li>
  <li>UC: University of California</li>
  <li>UCB: Base de Codificação Universal (Universal Coding Basis)</li>
  <li>UIUC: University of Illinois Urbana-Champaign</li>
  <li>ULP: Unidade na última posição (Unit in the Last Place)</li>
  <li>UMA: Arquitetura de memória unificada (Unified Memory Architecture)</li>
  <li>UN: Organização das Nações Unidas</li>
  <li>UNIX: Linhagem de sistemas operacionais multiusuário dos Bell Labs</li>
  <li>USB: Universal Serial Bus</li>
  <li>USB4: Universal Serial Bus geração 4</li>
  <li>UTC: Tempo Universal Coordenado</li>
  <li>VFS: Sistema virtual de arquivos</li>
  <li>VM: Máquina virtual</li>
  <li>WAI: World-Agent Interface</li>
  <li>WAI2: World-Agent Interface versão 2</li>
  <li>WAIOS: Substrato operacional invariante ao hardware</li>
  <li>WAN: Rede de longa distância</li>
  <li>WASI: WebAssembly System Interface</li>
  <li>WASM: WebAssembly</li>
  <li>WGSL: WebGPU Shading Language</li>
  <li>WLIQKV01: Identificador mágico de quadro de fio para cache KV inteiro desagregado</li>
  <li>WPP: World Population Prospects</li>
  <li>XNU: Kernel híbrido do macOS</li>
  <li>ZC1: Formato de extensão sem cópia versão 1 (Zero-Copy)</li>
</ul>

<p class="font-mono text-xs text-brand-slate mb-6">
  Edições impressas para arquivo: <a href="/pdfs/computational-raid-liquid-silicon.pdf">HTML para PDF</a> · <a href="/pdfs/latex/computational-raid-liquid-silicon.pdf">PDF diagramado em LaTeX</a> (<a href="/pdfs/latex/computational-raid-liquid-silicon.tex">.tex</a>) · <a href="/tutorials/?lab=lab-25-ucb-v2-3-sensory-bci-raid-h66">Laboratório Guiado #25</a> · <a href="/replication/#ucb-v2-3-sensory-bci-computational-raid-h66">Kit de Replicação #27</a> · Recibo executável do crate <code>#![no_std]</code> <code>UCB v2.3.0 (@ 3514d91)</code>: <a href="/data/computational-raid-conformance.json">/data/computational-raid-conformance.json</a> (<code>6,203 B</code>, <code>SHA-256 766253fe...</code>, <code>BLAKE3 b8664825...</code>) · Recibos determinísticos e ao vivo entre fabricantes (<code>9 / 9</code> arquivos, verificados com SHA-256 via <code>--verify-replay</code>): <a href="/data/liquid-raid/manifest.json">/data/liquid-raid/manifest.json</a> (<code>sha256: 5f6b929907099915...</code>) · Resumos ao vivo de 3 fabricantes: <a href="/data/liquid-raid/live-cross-vendor-digests.json">/data/liquid-raid/live-cross-vendor-digests.json</a>
</p>

> **Princípio reitor: acesso à computação é o produto. Um fosso não é.** Entre os estimados **`8.301 bilhões`** de habitantes em meados de 2026 (`UN WPP 2024`), bilhões de laptops, desktops, estações de trabalho e módulos de borda capazes permanecem ociosos ou presos atrás de silos de software de fabricante único, enquanto datacenters centralizados racionam a inferência de fronteira atrás de gargalos de suprimento de hardware e especialização de `2.5 kW` por servidor. A Open Interface Engineering constrói o **RAID Computacional** para que o metal próprio permaneça incondicionalmente com quem o possui, sandboxes de capacidades com negação por padrão (domínios de proteção `seL4` e cápsulas `WASI`) sirvam como única unidade de escalonamento em vez de acesso root ao host, e a execução tolerante a falhas entre fabricantes rivais de chips custe **`1.006×` a `1.503×`** a energia de uma execução simples onde a verificação algébrica ou a paridade se aplicam, em vez da replicação bizantina por força bruta de **`5.000×`**.

---

<div id="abstract" class="anchor-alias" aria-hidden="true"></div>

## Resumo

Combinar computadores heterogêneos em um conjunto confiável e de alta vazão fracassou repetidamente em dois extremos opostos: kernels transparentes de Imagem Única de Sistema (`SSI`) entram em colapso quando faltas de página de granularidade fina ou ativações sistólicas cruzam interconexões locais `250×` a `14,124×` mais lentas que trilhas dentro do encapsulamento, enquanto a tolerância ingênua a falhas bizantinas (`BFT`) multiplica a energia de computação por `2f + 1` (`5.0×` em $f = 2$) e quebra por completo sob deriva de ponto flutuante de `1-4 ULP` entre fabricantes. Inversamente, a terceirização criptográfica (`FHE` e `zkML`) inflaciona a energia do provador em **$10^3\times$ a $10^5\times$**, tornando proibitiva a computação privada cotidiana.

Este estudo formaliza e valida empiricamente o **RAID Computacional para Liquid Silicon**: uma disciplina isolada por capacidades que mapeia conceitos clássicos de redundância em arranjos de armazenamento (`RAID 0`, `RAID 1`, `RAID 5`, `RAID 6`, `Scrub` em segundo plano e failover `Hot Spare`) sobre morfismos computacionais de inteiros exatos ($H_{\text{proc}} = 0$). Substituindo aproximações sintéticas `TDP × utilization` (atualização de telemetria da `Phase 0`) e cadeias fixas de teste (`"mill-core-step-canonical"`) por **execução física ao vivo em múltiplos fabricantes (`Phase 1`)** em três arquiteturas físicas de silício, a saber **`Apple M3 Ultra`** (`arm64` macOS, `IOReport` sem privilégio root via `macmon pipe`), **`AMD Ryzen AI Max+ 395`** (`x86_64` Linux, `RAPL` `energy_uj` + hwmon `amdgpu`) e **`Intel Core i9-13900H`** (`x86_64` Linux, `RAPL` `energy_uj`), todas as cinco cargas avaliadas (`W1` borboletas pitagóricas de Givens canônica `(3,4,5)` e sustentada de `8` ternas, `W2` `GEMM` `int8`/ternário `512×512`, `W3` `GEMM` em blocos na escala `4096` e `W4` decodificação autorregressiva de `64` tokens) emitem **resumos `SHA-256` e `BLAKE3` 100% idênticos** nos três fabricantes de chips enquanto invertem os vencedores energéticos em **`4.4×` a `6.0×`** conforme o formato da carga. Ao longo de **`10,000` ensaios determinísticos de injeção de falhas por hipótese (`H0` a `H4` mais Controle Negativo)**, quóruns escalonados `Compare-3 -> 3-of-5` (`H0`) reduzem a energia de `Always-5` em **`39.90%` homogêneo / `72.89%` ordenado por joules** (`0 / 10,000` falhas não detectadas); o `GEMM` codificado `MDS` de Reed-Solomon (`H1`) opera a **`0.301×` ($K=8, N=12$) e `0.400×` ($K=4, N=8$)** da energia do espelhamento quíntuplo (`0 / 10,000` corrupções bizantinas ou apagamentos perdidos); verificações pós-confirmação de Freivalds com semente secreta (`H2`) capturam **`10,000 / 10,000` (`100%`)** matrizes forjadas no espaço nulo que enganam o `ABFT` de Huang-Abraham de vetor fixo (`100%` de falsa aceitação) a **`1.0057×`** ($n = 4096$) da energia de execução única; o particionamento `LP` dimensionado por capacidades (`H3`) explica a desaceleração em `3` nós do `mac-ssi` de `40 -> 22 tok/s` sob capacidade folgada e economiza **`45.02%` de energia (`2.53×` menor tempo total)** contra divisão igual sob prazos rígidos; choques de `1.5×` em chip único (`H4`) obedecem ao limite exato do pool $1 + 0.5/N$ (**`+10.00%` em $N = 5$** vs. `+50.0%` em chip único, `100%` de invariância de resumo); e um compilador ordenado de políticas de `7` etapas encaminha **`10,000 / 10,000`** kernels ramificados de análise e confirmação estritamente para `parity_eligible = false`.

| Rótulo | Escopo epistêmico e telemétrico (`measured_j ⊥ reported_j ⊥ est_j ⊥ unmetered`) |
| :--- | :--- |
| **Medido (Frota ao Vivo)** | Execuções reproduzíveis da Open Interface Engineering com resumos criptográficos (`SHA-256` + `BLAKE3`). A telemetria de hardware neste estudo pertence estritamente a `reported_j` (`macOS` `IOReport` sem root via `macmon pipe` no `Apple M3 Ultra`; `Linux` `powercap` `intel-rapl:0/energy_uj` e hwmon `amdgpu` no `AMD Zen 5` e no `Intel Core i9-13900H`), jamais somada ou confundida com derivação DC externa `measured_j` (`TI INA238` no `Jetson Thor`), modelo `SPICE` `est_j` ou repetições de software `unmetered`. |
| **Literatura / Relatado** | Medições revisadas por pares de sistemas, tolerância a falhas ou circuitos relatadas por autores externos em suas próprias bancadas (`uBFT`, `Chop Chop`, `Contagion`, `HeteroMosaic`, `ParaVerser`, `MEEK`, `CENTAUR`, `Occamy`). |
| **Relatado pela empresa** | Especificações de silício, preços ou envelopes de rack divulgados pelos fabricantes (`Apple`, `AMD` / `Taalas`, `Marvell` / `Penguin Solutions`), sinalizando explicitamente alegações informais não verificadas onde as divulgações primárias as omitem. |
| **Projeção** | Limites analíticos de escalonamento condicionados a parâmetros explícitos (como ganho geracional do `Apple M6` ou denominadores demográficos de meados de 2026 da `UN WPP 2024`). |

---

<div id="1-ownership-capability-boundaries-and-forty-years-of-single-system-image-lessons" class="anchor-alias" aria-hidden="true"></div>

## 1. Propriedade, fronteiras de capacidades e quarenta anos de lições em imagem única de sistema

<div id="11-why-compute-access-beats-artificial-moatsand-how-private-data-changes-the-cost-equation" class="anchor-alias" aria-hidden="true"></div>

### 1.1 Por que o acesso à computação supera fossos artificiais, e como dados privados alteram a equação de custo

Tratar a orquestração computacional como uma camada proprietária de extração de renda repete o erro central do aprisionamento em nuvem: usuários entregam a custódia tanto de seu hardware quanto de seu contexto privado para alugar de volta endpoints em lote. Sob a arquitetura Liquid Silicon, **acesso à computação é o produto e um fosso não é**:

1. **O metal próprio permanece sob soberania local do proprietário.** Participar de um conjunto doméstico, laboratorial, empresarial ou cívico nunca transfere credenciais root nem visibilidade ambiente do sistema de arquivos `POSIX`. Cada participante retém revogação unilateral instantânea (`revoke_cdt_and_zeroize`).
2. **Sandboxes de capacidades com negação por padrão são a única unidade de escalonamento.** O trabalho chega exclusivamente na forma de morfismos limitados `LIQB1` de `64` bytes ([`/papers/liquid-language/`](/papers/liquid-language/)) ou `WAIOS-SLS-ZC1` ([`/papers/liquid-silicon/`](/papers/liquid-silicon/)) executados dentro de domínios de proteção `seL4` (`perms = "r"` nas extensões de entrada, zero soquetes de rede ambiente) ou cápsulas determinísticas `wasm32-wasip1`.
3. **Termodinâmica franca para dados privados (imposto criptográfico de `10^3×-10^5×` vs. `~1.01×` de verificação local).** Quando as entradas são públicas ou compartilhadas dentro da frota local confiável do proprietário (como Macs e estações Linux de um estúdio), o trabalho particiona-se livremente entre nós via paridade `MDS` ou quóruns escalonados. Quando as entradas contêm estado sensorial pessoal, clínico ou de `BCI` ([`/papers/sensory-channel-collapse-bci-intent/`](/papers/sensory-channel-collapse-bci-intent/)), terceirizar fragmentos brutos a nós externos não confiáveis vaza texto em claro, enquanto encapsular `GEMM` denso em Criptografia Totalmente Homomórfica (`FHE`) ou provas de conhecimento zero para aprendizado de máquina (`zkML`) inflaciona energia e latência em **$10^3\times$ a $10^5\times$** [1]. O RAID Computacional expõe essa fronteira abertamente em vez de escondê-la: cargas privadas permanecem no metal controlado pelo proprietário (usando pesos públicos ou Mill Cores públicos obtidos via `CAS`) e apoiam-se em verificação local `Scrub` de Freivalds a `~1.01×` ou isolamento por capacidades em enclave confiável, em vez de queimar `10,000×` joules de prova em pares não confiáveis.

<div id="12-historical-audit-nine-single-system-image-ssi-and-pool-architectures-19852026" class="anchor-alias" aria-hidden="true"></div>

### 1.2 Auditoria histórica: nove arquiteturas de imagem única de sistema (`SSI`) e pools (`1985-2026`)

Antes de projetar um pool distribuído de computação, cinquenta anos de história de sistemas operacionais precisam ser encarados com honestidade. Todo sistema que tentou fazer computadores separados fingirem compartilhar RAM uniforme em nanossegundos sobre cabos comuns bateu na mesma parede física; todo sistema que perdurou respeitou fronteiras explícitas de acoplamento:

| Sistema e era | Mecanismo arquitetural | Onde obteve êxito | Por que estagnou ou onde reside sua fronteira física |
| :--- | :--- | :--- | :--- |
| **`MOSIX`** (`1985-2018`) [2] | Migração transparente de processos UNIX/Linux no kernel (`fork` + balanceamento dinâmico de carga) | Processos em lote intensivos em CPU migravam de forma limpa em clusters universitários | Threads de memória compartilhada, regiões `mmap`, contextos de GPU e soquetes `IPC` ativos prendiam os processos ao nó de origem |
| **`Sprite`** (`UC Berkeley`, `1988`) [3] | Sistema de arquivos em rede compartilhado + despejo/migração de processos para estações ociosas | Aproveitou ciclos ociosos de estações com cache remoto rápido de arquivos | Toda chamada de sistema remota retornava à estação de origem, criando gargalos de coordenação sob cargas intensivas em E/S |
| **`Amoeba`** (`1990`) [4] | Microkernel + objetos criptográficos de capacidade + pool compartilhado de processadores em rack | Segurança limpa por capacidades (`port + rights + random check field`) e `RPC` rápido | Exigia abandonar aplicações `POSIX`; carecia de memória de acelerador sem cópia e de codificação algébrica de falhas |
| **`Plan 9`** (`Bell Labs`, `1990-1995`) [5] | Espaços de nomes por processo montando servidores remotos de `CPU`, armazenamento e dispositivos via `9P` | Sobreviveu conceitualmente nos namespaces do Linux e no `WASI` por manter explícita a distribuição | Nunca tentou particionamento sub-kernel de tensores, planejamento de conjunto de trabalho em GPU ou verificação bizantina de silício |
| **`Kerrighed` / `OpenSSI`** (`2001-2010`) [6] | Ilusão completa de kernel Linux único (`PID`s, `IPC`, `DSM` por falta de página em software) | Executava scripts multiprocesso não modificados como uma única máquina virtual | Colapsou sob a rotatividade de patches profundos no kernel Linux e pingue-pongue de faltas de página de `4 KB` (`false sharing`) via Ethernet |
| **`SGI Altix`** (`NUMAlink`, `2003-2011`) | Malha proprietária `ccNUMA` coerente em cache por hardware abrangendo centenas de soquetes | Leituras remotas de linha de cache em sub-microssegundos para códigos `HPC` de memória compartilhada | Custo extremo da malha proprietária e **zero contenção de falhas**: uma única falha irrecuperável de `ECC` ou kernel derrubava toda a `SSI` multirack |
| **`HTCondor`** (`1988-presente`) [7] | Casamento de capacidades ClassAd + checkpoint/migração de jobs inteiros em máquinas ociosas | `38` anos de longevidade em produção em laboratórios nacionais para jobs independentes grossos | Escalona jobs inteiros (`minutos-horas`), não inferência interativa sub-segundo nem blocos matriciais codificados |
| **`BOINC`** (`2004-presente`) [8] | Pool voluntário planetário com replicação redundante multi-host (`Compare-2/3`) | Validou o agrupamento de hardware doméstico não confiável em milhões de hosts | Restrito a tarefas embaraçosamente paralelas; discrepâncias em float IEEE-754 forçaram validadores difusos ad hoc (`homogeneous redundancy`) |
| **`mac-ssi`** (`OpenIE`, `2026`, `Measured`) | Despacho de processo inteiro `ssi run`; planejador Metal de fragmentos `ssi serve` (`75%-93%` `RAM`); `DSM` `MOESI` por `SIGBUS` `ssi-memory`; motor Metal de nó único `g52` | Pool de `4` Macs com `608 GB`; `120B-Q3` a **`40 tok/s` (`1` nó `M3 Ultra`)** e `22 tok/s` (`3` nós); `DSM` `MOESI` verificado em hardware a **`177 MB/s`**; velocidade de kernel `DSA` em nó único `g52` | Provou empiricamente que particionar em `3` nós um modelo de `66 GB` que cabe em `1` nó perde **`45%` de velocidade (`40 -> 22 tok/s`)**, e o `DSM` `TCP` de `177 MB/s` fica **`14,124×` abaixo** do `UltraFusion` de `2.5 TB/s` |

O veredito histórico é inequívoco: **o motor Metal de nó único `g52` do `mac-ssi` e o posicionamento grosso `ssi run` triunfam exatamente pela mesma razão física pela qual `Plan 9`, `HTCondor` e `BOINC` triunfaram, enquanto o particionamento ingênuo em pipeline de 3 nós de um modelo residente em 1 nó perde velocidade pela exata razão pela qual o `DSM` por falta de página do `Kerrighed` estagnou.** A física das interconexões proíbe tratar um cabo de `10 GB/s` como silício de `2,500 GB/s`.

---

<div id="2-computational-raid-matrix-granularity-boundaries-and-freedom-to-operate" class="anchor-alias" aria-hidden="true"></div>

## 2. Matriz de RAID computacional, fronteiras de granularidade e liberdade de operação

<div id="21-mapping-storage-raid-onto-exact-ring-computational-morphisms" class="anchor-alias" aria-hidden="true"></div>

### 2.1 Mapeamento do RAID de armazenamento sobre morfismos computacionais em anéis exatos

O RAID clássico de armazenamento (Patterson, Gibson e Katz, 1988 [9]) substituiu discos caros de mainframes por arranjos de unidades comuns governados por regras explícitas de distribuição em faixas (striping), espelhamento, paridade e verificação de integridade (scrubbing). Generalizar o RAID de blocos passivos de bytes para **morfismos computacionais** ativos $y = F(x)$ exige um pré-requisito fundacional estabelecido no Liquid Silicon ([`/papers/liquid-silicon/`](/papers/liquid-silicon/)): **anéis exatos inteiros ou racionais ($H_{\text{proc}} = 0$)** para que fabricantes independentes de silício emitam saídas idênticas bit a bit diante de entradas idênticas. Uma vez satisfeito $H_{\text{proc}} = 0$, emergem seis níveis distintos de **RAID Computacional** (`Figura 1`):

| Nível de RAID Computacional | Análogo em armazenamento | Mecanismo computacional sobre morfismos com $H_{\text{proc}} = 0$ | Tolerância bizantina / a retardatários | Energia nominal de computação vs. execução simples `1×` | Classe elegível de kernels |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **`RAID 0`** · *Particionamento `LP` por Capacidades* | Striping de blocos | Particiona blocos/lotes independentes $x_i$ via programa linear $\min \sum x_i (e_{\text{comp},i} + e_{\text{move},i})$ s.a. $x_i / r_i \le D$ | $f = 0$ (acelerador de prazo e transbordo de memória; pareado com `Scrub` ou `RAID 5`) | `1.00×` local; `1.05×` sob $D$ rígido (`45.0%` abaixo da divisão igual) | Blocos paralelos em dados, prefill em lote ou modelos acima do conjunto de trabalho de 1 host ($W_{\text{mem}} > M_1$) |
| **`RAID 1`** · *Quórum Escalonado* | Espelhamento de disco | `Compare-3` entre 3 fabricantes distintos; escalona para `3-of-5` (`resolve_bft_quorum_5`) apenas se houver divergência de resumo | Cura $f = 2$ falhas bizantinas arbitrárias/colusivas (pool `2f + 1 = 5`) | **`3.005×`** (corte de `39.9%` homo / **`72.9%` hétero** vs. `5.0×` `Always-5`) | **Universal** para todos os kernels determinísticos, incluindo parsers ramificados, portas `SAT`/`LRAT` e confirmações `seL4` |
| **`RAID 5`** · *Paridade Codificada `MDS`* | Faixas de paridade simples/múltipla | Codificação sistemática Reed-Solomon / Cauchy `MDS` em blocos de linhas $N = K + 2f$ sobre $\mathbb{F}_{2^{61}-1}$ [10, 11] + decodificação de Berlekamp-Welch [12] | Cura $f$ corrupções bizantinas desconhecidas **ou** $2f$ apagamentos por retardatários em `0` novas tentativas | **`1.503×`** ($K=8,N=12$) a **`2.002×`** ($K=4,N=8$) em $f = 2$ | Operadores lineares e bilineares (`GEMM` `int8` / ternário, convoluções, projeções `KV`; $\deg = 1$) |
| **`RAID 6`** · *Lagrange `LCC`* | Paridade polinomial dupla/generalizada | `Lagrange Coded Computing` [13] avaliando polinômio $F$ de grau $\deg$ em $N \ge (K-1)\deg + S + 2A + 1$ pontos | Cura simultaneamente $A$ adversários bizantinos **e** $S$ retardatários | **`2.750×`** em $K=4, \deg=2, A=2, S=0$ ($N = 11$) | Kernels polinomiais de grau limitado ($\deg = 2$ norma quadrática / formas bilineares; alterna para `RAID 1` em $\deg \ge 3$) |
| **`Scrub`** · *Freivalds com Semente Secreta* | Verificação de mídia em segundo plano | Um trabalhador calcula $C = AB$; o verificador checa $A(Br^{(t)}) \equiv Cr^{(t)} \pmod{2^{61}-1}$ para $2f+1$ sementes secretas pós-confirmação [14] | Captura **qualquer** matriz forjada com probabilidade $1 - (2^{61}-1)^{-(2f+1)}$, escalonando em caso de falha | **`1.0057×`** ($n = 4096$) a **`1.031×`** ($n = 512$) em $p_{\text{fault}} = 10^{-3}$ | Tarefas assimétricas pesadas em cálculo e baratas em verificação (`GEMM`, `SAT`->`LRAT`, síntese->cheque `CEGIS`) |
| **`Hot Spare`** · *Repetição `CAS` e Escudo* | Reconstrução em disco reserva | Extensões `WAIOS-SLS-ZC1` endereçadas por conteúdo `BLAKE3` (vínculo em `2.92 ns`) + substituição heterogênea no pool $1 + (\alpha - 1)/N$ | Failover instantâneo sem estado entre nós `ARM64` e `x86_64` | `0` computação em espera; escudo de variância da frota $1 + 0.5/N$ | Mill Cores sem estado/com checkpoint, habilidades `SLS` solidificadas e caches desagregados `WLIQKV01` |

![Figura 1: Taxonomia de RAID Computacional, multiplicadores de energia e granularidade de execução em quatro níveis](/figures/computational-raid/raid-compute-taxonomy-and-granularity.svg)

<div id="22-four-level-coupling-granularity-principle-instruction--kernel--function--program" class="anchor-alias" aria-hidden="true"></div>

### 2.2 Princípio de granularidade de acoplamento em quatro níveis (`Instruction / Kernel / Function / Program`)

Se uma primitiva de RAID Computacional vence ou regride é governado pela razão entre trabalho aritmético e transferência na interconexão ao longo de quatro granularidades físicas:

1. **Nível 1: Instrução / Linha de Cache / `DSM` por Falta de Página (`< 1 ns` de cálculo vs. `10-200 µs` de falta no fio):** Um `Apple M3 Ultra` move dados pelo interposer `UltraFusion` no encapsulamento a **`2,500 GB/s`** (`2.5 TB/s`). Um cabo direto `Thunderbolt 5` (`TB5`) entrega `80 Gbps` (**`10 GB/s` em cada sentido**, um **abismo de largura de banda de `250×`**), `USB4` (`30 Gbps`) entrega **`3.75 GB/s`** (abismo de `667×`), e o `DSM` `MOESI` por falta de página `SIGBUS` do `mac-ssi` sobre `IP`/`TCP` atinge **`177 MB/s`** (**`14,124×` abaixo do `UltraFusion`**). Consequentemente, a tolerância a falhas em nível de instrução pertence estritamente ao próprio chip via módulos `RRNS` de `6` canais $\{241, 247, 251, 253, 255, 256\}$ ([`/papers/liquid-silicon/`](/papers/liquid-silicon/)), jamais sobre soquetes de rede.
2. **Nível 2: Kernel Operador Grosso (Bloco `GEMM` `n >= 4096` ou Camada com Transbordo de Capacidade):** Um `GEMM` $n \times n$ realiza $2n^3$ operações sobre $3n^2$ bytes (intensidade aritmética $O(n)$). Particionar via `TB5` ou `USB4` perde velocidade e energia sempre que o modelo já cabe no conjunto de trabalho da GPU de um único host (`mac-ssi` `120B-Q3` `40 -> 22 tok/s`), mas vence de forma decisiva quando **a capacidade de memória transborda** ($W_{\text{mem}} > M_1$, como modelos de `400B-600B` sobre `608 GB`) ou um **prazo estrito de latência** ($D < W / r_1$) exige vazão paralela de blocos combinada com `Scrub` (`Freivalds`) ou `RAID 5` (paridade `MDS`).
3. **Nível 3: Função de Capacidade / Morfismo de Habilidade (Sandbox `LIQB1` / `WAIOS-SLS-ZC1`):** Morfismos autocontidos (entradas de `64 B` a `256 KB`, recibos `BLAKE3` de `32 B`) executados dentro de domínios de proteção `seL4` ou cápsulas `WASI` representam o **ponto ideal primário** para quóruns escalonados `RAID 1`, continuações especulativas $K = 4$ e repetição `Hot Spare` entre diferentes ISAs.
4. **Nível 4: Programa Inteiro / Unidade de Trabalho em Lote (`ssi run`, `HTCondor`, `BOINC`):** Zero barreiras de rede no meio da execução; posicionar o trabalho inteiro no host ocioso de menor energia incorre em sobrecarga de interconexão praticamente nula.

<div id="23-freedom-to-operate-fto-boundary-storageserver-rais-vs-algebraic-coded-compute" class="anchor-alias" aria-hidden="true"></div>

### 2.3 Fronteira de liberdade de operação (`FTO`): `RAIS` de armazenamento/servidores vs. computação algébrica codificada

Uma demarcação técnica e jurídica nítida separa a redundância de servidores de armazenamento e appliances do RAID Computacional algébrico:

- **Redundância de armazenamento e appliances de servidores virtuais (`RAIS`):** A patente concedida `US 12,710,880 B2` e a continuação `US 2026/0377069 A1` atribuídas à *Deeply Human Inc.* ("Redundant Array of Independent Servers") tratam da distribuição e reconstrução de **blocos de dados armazenados, volumes de estado de servidores virtuais e faixas de paridade de controladores de armazenamento** entre appliances de servidores conectados em rede como substituto de failover de hardware e armazenamento para o RAID em nível de disco.
- **RAID Computacional algébrico sobre morfismos em anéis exatos:** Nenhuma das primitivas deste estudo distribui volumes passivos de disco nem imagens de blocos de máquinas virtuais. Em vez disso, o RAID Computacional apoia-se diretamente em **ciência da computação matemática em domínio público há décadas**: verificação matricial probabilística por identidade polinomial (`Freivalds`, `1979` [14]), interpolação polinomial em corpos finitos e decodificação localizadora de erros (`Reed & Solomon`, `1960` [10]; `Berlekamp & Welch`, `1986` [12]), `ABFT` por somas de verificação matriciais (`Huang & Abraham`, `1984` [15]), álgebra linear distribuída codificada por MDS (`Lee et al.`, `2018` [11]), `Lagrange Coded Computing` (`Yu et al.`, `2019` [13]) e microkernels de capacidades formalmente verificados (`seL4`, `Klein et al.`, `2009` [16]). Operar sobre morfismos sem estado limitados por capacidades com verificação de recibos `BLAKE3` e escalonamento energético de Landauer ocupa um domínio matemático ortogonal e fundamentado na literatura anterior.

---

<div id="3-thermodynamic-selection-rule-crossover-inequalities-and-the-7-step-policy-compiler" class="anchor-alias" aria-hidden="true"></div>

## 3. Regra de seleção termodinâmica, desigualdades de cruzamento e o compilador de políticas de 7 etapas

<div id="31-landauer-multiple-objective-equations-12-and-three-exact-crossover-inequalities" class="anchor-alias" aria-hidden="true"></div>

### 3.1 Objetivo do Múltiplo de Landauer (`Equations 1-2`) e três desigualdades exatas de cruzamento

Para classificar esquemas de tolerância a falhas sem heurísticas arbitrárias, cada esquema candidato $s$ que satisfaz o contrato-alvo de falhas e retardatários $(f, S)$ e a fronteira de confidencialidade $\mathcal{C}$ é precificado por seu **Múltiplo de Landauer** adimensional $\Lambda_s$ em relação ao piso termodinâmico de confirmação de bit em temperatura ambiente (`300 K`) do `CODATA 2022` ($k_B T_{\text{amb}} \ln 2 = 2.870979\text{ zJ/bit}$) [17]:

$$
\Lambda_s = \frac{E_s}{B \cdot k_B T_{\text{amb}} \ln 2} \tag{1}
$$

em que $B$ denota o número de bits úteis de saída confirmados ao chamador e $E_s$ é a energia total esperada do esquema $s$ dentro de uma única classe homogênea de telemetria (`measured_j`, `reported_j` ou `est_j`). Entre os esquemas válidos $\mathcal{S}_{\text{valid}}(f, S, \mathcal{C})$ que atendem ao teto residual de falhas não detectadas $\varepsilon_{\text{accept}}$ e ao prazo de latência $D$, o esquema ótimo $s^*$ resolve:

$$
s^* = \arg\min_{s \in \mathcal{S}_{\text{valid}}(f, S, \mathcal{C})} \Lambda_s \quad \text{subject to} \quad P_{\text{undetected}}(s) \le \varepsilon_{\text{accept}}, \quad T_{\text{makespan}}(s) \le D \tag{2}
$$

A avaliação da Equação `(2)` produz **três desigualdades de cruzamento em forma fechada** (`/data/liquid-raid/policy-compiler-and-landauer.json`):

1. **Desigualdade 1: Verificar-Primeiro (`Scrub`) domina a Paridade Codificada (`RAID 5`) sempre que existe verificação assimétrica barata:**
   $$E_{\text{single}} + (2f + 1)E_{\text{verify}} + p_{\text{fault}} E_{\text{recover}} < \frac{K + 2f}{K} E_{\text{single}} + E_{\text{encode}} + p_{\text{fault}} E_{\text{decode}}$$
   Para um `GEMM` $n \times n$ em $n = 4096$, $f = 2$ e $p_{\text{fault}} = 10^{-3}$, $(2f+1) = 5$ verificações de Freivalds custam $\frac{15}{4096} E_{\text{single}} = 0.00366 E_{\text{single}}$ mais $0.002 E_{\text{single}}$ de recuperação esperada = **`1.0057×`**, superando o `MDS` $K = 8, N = 12$ (`1.503×`) em **`33.1%`** e o espelhamento estático quíntuplo (`5.000×`) em **`79.89%`**.
2. **Desigualdade 2: Paridade Codificada (`RAID 5` / `RAID 6` `LCC`) domina o Espelho Escalonado (`RAID 1`) quando a verificação exige reavaliação e o grau polinomial $\deg$ é pequeno:**
   $$\frac{(K - 1)\deg + S + 2f + 1}{K} E_{\text{single}} + E_{\text{codec}} < \Bigl(3 + 2\bigl(1 - (1 - p_{\text{fault}})^3\bigr)\Bigr) E_{\text{single}}$$
   Quando não existe verificador subcúbico (por exemplo, fluxos matriz-vetor ou blocos polinomiais multicamada nos quais checar a saída equivale à avaliação completa), o `MDS` linear ($\deg = 1, S = 0, f = 2 \implies (K+4)/K = 1.50\times\text{-}2.00\times$) e o `LCC` quadrático ($\deg = 2, K = 4, f = 2 \implies 11/4 = 2.75\times$) superam `Compare-3 -> 5` (`3.005×`), ao passo que polinômios cúbicos ou superiores ($\deg \ge 3 \implies 14/4 = 3.50\times > 3.005\times$) e ramificações não polinomiais cruzam para o **Espelho Escalonado `RAID 1`**.
3. **Desigualdade 3: O Particionamento `LP` por Capacidades (`RAID 0`) ativa-se unicamente em transbordo de capacidade ou prazos rígidos:**
   $$\text{Stripe to node } i > 1 \iff \bigl(W_{\text{mem}} > M_1\bigr) \;\lor\; \left(\frac{W}{r_1} > D\right), \quad x^* = \arg\min_{x \ge 0} \sum_{i=1}^{m} x_i (e_{\text{comp},i} + e_{\text{move},i}) \;\;\text{s.t.}\;\; \frac{x_i}{r_i} \le D,\; \sum_{i=1}^{m} x_i = W$$
   Como $\sum_i (x_i / W)(e_{\text{comp},i} + e_{\text{move},i}) \ge \min_i e_{\text{comp},i}$, distribuir através de enlaces remotos com $e_{\text{move},i} > 0$ **jamais** reduz a energia irrestrita quando o nó $1$ já detém o menor $e_{\text{comp},1}$ e cumpre o prazo $D$.

<div id="32-seven-step-ordered-policy-compiler-contract---energy---latency---supply" class="anchor-alias" aria-hidden="true"></div>

### 3.2 Compilador ordenado de políticas de sete etapas (`Contract -> Energy -> Latency -> Supply`)

O ambiente de execução compila cada descritor de kernel `.liq` ou `WAIOS-SLS-ZC1` por meio de um pipeline lexicográfico determinístico de `7` etapas que impõe ordem estrita de prioridade (**`1. Contract & Capabilities -> 2. Energy -> 3. Latency -> 4. Supply`**):

1. **Etapa 1 (`Contract / Capability Gate`):** Verifica limites explícitos de recursos `seL4` `CapDL` ou `WASI`; recusa autoridade `POSIX` ambiente de imediato (`admitted = false`).
2. **Etapa 2 (`Exact-Ring Determinism Gate`):** Verifica $H_{\text{proc}} = 0$. Kernels em ponto flutuante com deriva de associatividade em `ULP` não podem usar votação exata por hash entre fabricantes e são fixados à execução em arquitetura única ou limites intervalares ([`/papers/numeric-regime-reconciliation/`](/papers/numeric-regime-reconciliation/)).
3. **Etapa 3 (`Confidentiality Gate`):** Se as entradas portam etiquetas privadas ou sensíveis, proíbe o particionamento externo não confiável; seleciona `Scrub` local em metal próprio (`~1.01×`), salvo autorização explícita de orçamento `FHE`/`zkML` ($10^3\text{-}10^5\times$).
4. **Etapa 4 (`Algebraic Linearity & Parity-Eligibility Gate`):** Inspeciona a entropia de ramificação da AST e o grau polinomial. Qualquer desvio dependente de dados (`if`, saturação/clamp, fluxo de controle por tabela de consulta, fusão de tokenizador, passo `SAT`/`LRAT`) força **`parity_eligible = false`**, excluindo `RAID 5` e `RAID 6` incondicionalmente.
5. **Etapa 5 (`Landauer Energy Minimization`):** Entre todos os esquemas sobreviventes às Etapas 1-4, escolhe $s^*$ que minimiza $\Lambda_s$ (`Scrub` $<$ `MDS` $<$ `deg-2 LCC` $<$ `Escalating Compare-3->5` $<$ `Static Always-5`).
6. **Etapa 6 (`Deadline LP Striping`):** Resolve a Desigualdade 3 (`solve_capability_lp`), acordando nós remotos estritamente em ordem crescente de $e_{\text{comp},i} + e_{\text{move},i}$ apenas até fechar $D$ e $M_i$.
7. **Etapa 7 (`Multi-Vendor Supply & Hot-Spare Diversity`):** Atribui fabricantes distintos de silício (`Apple`, `AMD`, `Intel`, `NVIDIA`, `Qualcomm`) a posições independentes do quórum para que nenhuma errata microarquitetural correlacionada nem choque de oferta de um único chip comprometa o pool.

---

<div id="4-live-three-vendor-hardware-execution-phase-0-telemetry--phase-1-digests" class="anchor-alias" aria-hidden="true"></div>

## 4. Execução física ao vivo em três fabricantes (telemetria da `Phase 0` e resumos da `Phase 1`)

<div id="41-replacing-tdp--utilization-phase-0-and-fixture-strings-phase-1-on-live-fleet-metal" class="anchor-alias" aria-hidden="true"></div>

### 4.1 Substituição de `TDP × Utilization` (`Phase 0`) e cadeias fixas de teste (`Phase 1`) no metal real da frota

Estimativas preliminares anteriores de clusters frequentemente aproximavam a energia por `TDP × utilization` e testavam combinadores autônomos de quórum `#![no_std]` em `ucb-silicon` sobre cadeias determinísticas fixas (`"mill-core-step-canonical"`). Para fechar ambas as lacunas simultaneamente:

- **`Phase 0` (Telemetria de Contadores de Hardware sem Root):** Em `macOS arm64`, nosso arcabouço transmite telemetria de energia de hardware `IOReport` a cada `100 ms` sem privilégio root via `macmon pipe` (`chip_power`, `cpu_power`, `gpu_power`, `sys_power` -> `reported_j`). Em `Linux x86_64`, lê contadores exatos de microjoules do encapsulamento antes e depois da execução do kernel em `/sys/class/powercap/intel-rapl:0/energy_uj` ao lado de telemetria `amdgpu` de `25 ms` em `/sys/class/hwmon/*/power1_average` (`reported_j`), limpando todos os artefatos temporários de compilação em `/tmp` ao encerrar.
- **`Phase 1` (Execução ao Vivo `W1`-`W4` e Quórum em Três Fabricantes):** Em `2026-12-03 UTC`, kernels inteiros idênticos em C11 (`-O3`, `ARM64 NEON` nativo no `Apple clang 21.0.0` vs. `x86_64 AVX2` no `Ubuntu clang 21.1.8`) executaram ao vivo via `SSH` em três máquinas físicas de três fabricantes rivais de silício (`/data/liquid-raid/live-cross-vendor-digests.json`):
  1. **Fabricante 1 (`Apple`):** `Davids-Mac-Studio-M3-Ultra-256GB.local` (`Darwin 27.2.0 arm64`, **`Apple M3 Ultra`**, `256 GiB` `UMA`).
  2. **Fabricante 2 (`AMD`):** `framework-128gb-0001` (`Linux 7.0.0-44-generic x86_64`, **`AMD Ryzen AI Max+ 395 w/ Radeon 8060S`**, `128 GiB`).
  3. **Fabricante 3 (`Intel`):** `djc-asus-rog` (`Linux 7.0.0-43-generic x86_64`, **`13th Gen Intel Core i9-13900H`**).

| Carga ao vivo (`Phase 1`) | `Apple M3 Ultra` (`arm64` `IOReport` `reported_j`) | `AMD Ryzen AI Max+ 395` (`x86_64` `RAPL` `reported_j`) | `Intel Core i9-13900H` (`x86_64` `RAPL` `reported_j`) | Resumos `BLAKE3` e `SHA-256` idênticos ao vivo nos 3 fabricantes (`0` bits de deriva) |
| :--- | :--- | :--- | :--- | :--- |
| **`W1` Borboleta Canônica `(3,4,5)`** (`dim = 4096`, `12` camadas, `32 KB`) | **`0.027 ms`** (`0.0028 J` `reported_j`) | `0.095 ms` (`0.0888 J` `reported_j`) | `0.075 ms` (`0.1182 J` `reported_j`) | `BLAKE3`: `bd46d6925ab260c7...` · `SHA-256`: `e9a284015ea76a99...` (**3/3 + Python exato**) |
| **`W1` Borboleta Sustentada de `8` Ternas** (`dim = 4096`, `25,000` passagens encadeadas) | **`906.69 ms`** (**`99.31 J`**, `3.97 mJ/pass`) | `5,737.56 ms` (`331.15 J`, `13.25 mJ/pass`) | `5,509.07 ms` (`307.61 J`, `12.30 mJ/pass`) | `BLAKE3`: `8211a656f4e2e71d...` · `SHA-256`: `572ddcff86c5ac60...` (**3/3 exato**) |
| **`W2` `Int8 × Ternary GEMM`** (`n = 512`, `160` passagens, `1.05 MB`) | **`360.31 ms`** (**`37.65 J`**, **`0.235 J/GEMM`**) | `2,822.83 ms` (`224.79 J`, `1.405 J/GEMM`) | `3,092.31 ms` (`105.98 J`, `0.662 J/GEMM`) | `BLAKE3`: `b65079d3e187634f...` · `SHA-256`: `97727dd81e7eefdd...` (**3/3 exato**) |
| **`W3` `Int8 × Ternary GEMM` em Blocos** (bloco `512 × 4096 × 4096`, `2` passagens, `8.39 MB`) | **`391.41 ms`** (**`37.33 J`**, **`18.66 J/tile`**) | `2,129.22 ms` (`130.59 J`, `65.30 J/tile`) | `2,478.74 ms` (`109.73 J`, `54.86 J/tile`) | `BLAKE3`: `b607557df922a974...` · `SHA-256`: `f15262d9b22491bf...` (**3/3 exato**) |
| **`W4` Decodificação Mill-Core de `64` Tokens** (`d = 512`, `vocab = 4096`, `120` fluxos = `7,680` tok) | `8,981.39 ms` (`922.39 J`, `120.1 mJ/tok`) | `5,761.30 ms` (`363.51 J`, `47.3 mJ/tok`) | **`5,167.70 ms`** (**`209.30 J`**, **`27.3 mJ/tok`**) | `BLAKE3`: `18db1da15ca03b7f...` · `SHA-256`: `de87a83f8651ec3a...` (**3/3 exato**, tokens `[8,7,7,0,0,9,8,12...]`) |

Dois resultados empíricos destacam-se de imediato (`Figura 2`):

1. **Fechamento real de quórum de 3 fabricantes `3-of-4` ($f = 1$) e `3-of-5` ($f = 2$) (`10,000 / 10,000` ensaios):** Como `Apple`, `AMD` e `Intel` produzem independentemente resumos idênticos de `256` bits nas cinco cargas (e `W1` coincide pista por pista com uma referência independente em Python puro: `[497, 2661, -3975, 12552, -44752, -1273, -17272, 71496]`), alimentar esses três resumos físicos ao vivo diretamente em `resolve_bft_quorum_4` (`3` fabricantes ao vivo + `1` falha bizantina) e `resolve_bft_quorum_5` (`3` fabricantes ao vivo + `2` falhas bizantinas simultâneas colusivas ou independentes) cura **`10,000 / 10,000` (`100.0%`)** permutações aleatórias de posições enquanto recusa `100%` dos empates `2-of-4` e das violações de três falhas `2-of-5`.
2. **Prova ao vivo de que `TOPS` de pico fracassa entre formatos distintos de carga:** O `Apple M3 Ultra` domina cargas `GEMM` vetorizáveis em SIMD e borboletas de largura `4096` (`W1`-`W3`) por **`5.4×` a `7.8×` em velocidade real** e **`3.3×` a `6.0×` menor `reported_j`** (`0.235 J` vs. `1.405 J` em `W2`). Contudo, em `W4`, um laço autorregressivo estritamente serial em núcleo único limitado por divisão inteira truncada de `64` bits, núcleos `x86_64` de alto boost (`Intel Core i9-13900H` com **`209.30 J`** e `AMD Ryzen AI Max+ 395` com **`363.51 J`**) superam o `M3 Ultra` (`922.39 J`, onde manter acordado um encapsulamento `UMA` de `32` núcleos e `256 GB` para uma única thread escalar consome `~102.7 W` de potência do chip) por **`4.41×` e `2.54×` menor `reported_j`**. Somente tabelas vivas de `reported_j` / `measured_j` indexadas por carga, jamais `TOPS` de pico, encaminham tanto `W3` quanto `W4` ao seu verdadeiro mínimo energético.

![Figura 2: Recibos de identidade bit a bit em hardware ao vivo de três fabricantes e benchmarks de injeção de falhas H0-H4](/figures/computational-raid/live-cross-vendor-quorum-and-falsifiers.svg)

---

<div id="5-falsifiable-evaluation-h0h4-and-negative-control-10000-trials-each" class="anchor-alias" aria-hidden="true"></div>

## 5. Avaliação falseável: `H0`-`H4` e controle negativo (`10,000` ensaios cada)

Cada hipótese em `scripts/liquid-raid/run_computational_raid_experiments.py` (`master_seed = 20261203`, `10,000` ensaios por esquema, repetição determinística verificada via `--verify-replay`) submete à prova uma porta quantitativa concreta:

<div id="51-h0-escalating-mirror-compare-3---escalate-5-vs-always-5" class="anchor-alias" aria-hidden="true"></div>

### 5.1 `H0` Espelho escalonado (`Compare-3 -> Escalate-5` vs. `Always-5`)

Sob um modelo de ameaça bizantina $f = 2$ em um pool de `5` fabricantes, executar apenas `2` réplicas inicialmente é inseguro diante de conluio, pois dois nós bizantinos colusivos poderiam concordar em um resumo forjado. Executar **`3` nós de fabricantes independentes (`Compare-3`)** fecha essa brecha pelo princípio da casa dos pombos: se no máximo $f = 2$ nós no pool de `5` nós são defeituosos, quaisquer `3` nós unânimes contêm ao menos $3 - 2 = 1$ nó honesto, tornando exato o acordo unânime triplo sem falsa aceitação. Somente quando a Etapa 1 observa discordância o coordenador acorda os nós `4` e `5` para executar `resolve_bft_quorum_5` (`/data/liquid-raid/h0-escalating-mirror.json`):

- **`SDC` nominal ($p_{\text{fault}} = 10^{-3}$):** Escalona em `26 / 10,000` ensaios (`3.0052×` vs. `5.000×` em energia homogênea = **`39.90%` de redução**, superando a porta `>= 35%`; e **`72.89%` de redução em `reported_j`** [`1.196 J` vs. `4.413 J`] ao ordenar primeiro os `3` hosts de menor consumo em joules da frota), com **`0 / 10,000` falhas não detectadas**.
- **Ataques bizantinos hostis colusivos a `5%` com `f = 2` + $10^{-2}$ de falhas aleatórias:** Escalona em `765 / 10,000` ensaios, ainda economizando **`36.94%` de energia homogênea** e **`67.49%` heterogênea** com **`0 / 10,000` falhas não detectadas**. (Em pools sem conluio com $f = 1$, `Compare-2 -> Escalate-3` utiliza `2.0022` réplicas = **`49.95%` abaixo do `BFT` quádruplo** e `33.26%` abaixo de `Always-3`.)

<div id="52-h1-coded-parity-mds-coded-integerternary-gemm-over-mathbbf_261-1" class="anchor-alias" aria-hidden="true"></div>

### 5.2 `H1` Paridade codificada (`GEMM` inteiro/ternário codificado por `MDS` sobre $\mathbb{F}_{2^{61}-1}$)

Particionar ativações `int8` $A$ em $K$ blocos de linhas e avaliar fragmentos polinomiais $\tilde{A}_s = \sum_{m=0}^{K-1} A_m x_s^m \pmod{2^{61}-1}$ em $N = K + 2f$ trabalhadores ($f = 2$) permite que cada trabalhador calcule `1 / K` de um `GEMM`. No retorno, uma projeção aleatória fresca de colunas $r \in \mathbb{F}_{2^{61}-1}^{n}$ reduz as síndromes matriciais a uma palavra-código 1D de Reed-Solomon resolvida via localização de erros de Berlekamp-Welch (`berlekamp_welch_locate_2_errors`) seguida de interpolação exata de Lagrange (`/data/liquid-raid/h1-coded-matmul-mds.json`):

- **`K = 4, N = 8` ($f = 2$ bizantinos ou $2f = 4$ retardatários):** Custa **`2.0020×`** operações de um `GEMM` simples = **`0.4004×` da energia do espelhamento quíntuplo** (`59.96%` de economia, porta `<= 0.5×` aprovada), recuperando inteiros exatos com sinal em **`10,000 / 10,000`** ensaios bizantinos em posição desconhecida e de apagamento de `4` fragmentos (`0` corrupções não detectadas).
- **`K = 8, N = 12` ($f = 2$ bizantinos ou $2f = 4$ retardatários):** Custa **`1.5029×`** operações de um `GEMM` simples = **`0.3006×` da energia do espelhamento quíntuplo** (`69.94%` de economia), alcançando novamente **`10,000 / 10,000`** recuperações exatas bit a bit (`0` corrupções não detectadas).

<div id="53-h2-verify-first-secret-seed-freivalds-vs-forged-huangabraham-abft" class="anchor-alias" aria-hidden="true"></div>

### 5.3 `H2` Verificar-primeiro (`Secret-Seed Freivalds` vs. `Huang-Abraham ABFT` forjado)

O `ABFT` clássico de Huang-Abraham [15] verifica somas de linhas e colunas usando um **vetor de pesos fixo e publicamente conhecido** $\mathbf{1} = (1, \dots, 1)^T$. Ao longo de `10,000` ensaios adversariais (`/data/liquid-raid/h2-freivalds-verify-first.json`), um atacante injeta perturbações balanceadas em tabuleiro de xadrez $2 \times 2$ ($\Delta_{i_1,j_1} = +\delta, \Delta_{i_1,j_2} = -\delta, \Delta_{i_2,j_1} = -\delta, \Delta_{i_2,j_2} = +\delta$) contidas simultaneamente nos espaços nulos direito e esquerdo de $\mathbf{1}$:

- **`ABFT` de Huang-Abraham com vetor fixo:** Sofre **`10,000 / 10,000` (`100.0%`) falsas aceitações**, pois cada matriz corrompida passa silenciosamente pelas invariantes de soma de linhas e de colunas.
- **Freivalds pós-confirmação com semente secreta ($2f + 1 = 5$ verificações $\pmod{2^{61}-1}$):** Como $r^{(1)}, \dots, r^{(5)}$ são sorteados de um CSPRNG *depois* que o trabalhador confirma $C'$, o adversário tem probabilidade de sucesso de no máximo $(2^{61}-1)^{-5} = 1.53 \times 10^{-92}$. O método de Freivalds com semente secreta captura **`10,000 / 10,000` (`100.0%`)** matrizes forjadas (`0` falsas aceitações) a **`1.0057×`** da energia de execução única para $n = 4096$ (`18.768 J` vs. `18.663 J` no `M3 Ultra`, **`79.89%` abaixo de `Always-5`**) e **`1.0313×`** em $n = 512$ (porta `<< 1.2×`).

<div id="54-h3-capability-sized-lp-striping-vs-equal-split-and-mac-ssi-grounding" class="anchor-alias" aria-hidden="true"></div>

### 5.4 `H3` Particionamento `LP` dimensionado por capacidades vs. divisão igual e ancoragem no `mac-ssi`

Resolver o `LP` de capacidades sobre as taxas medidas da frota em `W3` (`Apple M3 Ultra` local via `UltraFusion` a `5.110 tiles/s`, `18.663 J/tile`; `Apple M5 Max` via `TB5` de `10 GB/s` a `3.450 tiles/s`, `21.820 J/tile` incluindo `0.42 J` de energia de movimentação `TB5`; `AMD Ryzen AI Max+ 395` via `USB4` de `30 Gbps` a `0.939 tiles/s`, `66.247 J/tile` incluindo `0.95 J` de energia de movimentação; `/data/liquid-raid/h3-lp-capability-striping.json`) demonstra ambas as metades da Desigualdade 3:

1. **Prazo folgado ($W = 100$ blocos, $D = 25.0\text{ s} \ge 19.57\text{ s}$):** O `LP` atribui **`100.0%` ao `M3 Ultra` e `0.0%` aos nós remotos** (`1,866.3 J`), explicando quantitativamente por que o `ssi serve` do `mac-ssi` caiu de **`40 tok/s` (`1` nó `M3 Ultra`)** para **`22 tok/s` (`3` nós `ggml-rpc`)** quando o `Super-120B-Q3` (`~66 GB`) já cabia dentro do conjunto de trabalho Metal de `~238 GB` de um único Studio de `256 GB`.
2. **Prazo rígido ($W = 100$ blocos, $D = 14.0\text{ s} < 19.57\text{ s}$):** A execução em nó único não consegue cumprir $D$. A divisão igual ingênua (`Equal-Split`, `33.33` blocos cada) trava atrás do nó mais lento (`35.49 s` de tempo total = **`2.818 tiles/s`**, violando o `SLA` de `14.0 s`!) enquanto consome `3,557.7 J`. O `LP` de capacidades atribui `71.54` blocos ao `M3 Ultra`, `28.46` blocos ao `M5 Max` (`TB5`) e `0.0` ao nó `USB4`, cumprindo exatamente $D = 14.0\text{ s}$ (**`7.143 tiles/s` = `2.535×` mais rápido que o limite mínimo da divisão igual**) a **`1,956.1 J` (`45.02%` de redução de energia**, e **`44.83%` de economia média** em `10,000` prazos rígidos aleatórios, muito acima da porta `> 15%`).

<div id="55-h4-15-single-chip-swap-shield-and-10000-trial-branchy-negative-control" class="anchor-alias" aria-hidden="true"></div>

### 5.5 `H4` Escudo de substituição de chip único de `1.5×` e controle negativo ramificado de `10,000` ensaios

- **`H4` (Escudo de Perturbação da Frota $1 + 0.5/N$, `/data/liquid-raid/h4-chip-swap-shield.json`):** Submeter `1` nó a uma aceleração geracional de `1.5×` ou a uma redução/substituição de oferta de `1/1.5×` (`0.667×`) faz oscilar uma arquitetura de chip único ($N = 1$) em **`+50.00%` / `-33.33%`** (oscilação `>= 30%`). Em um pool Liquid RAID de $N$ nós distribuído por capacidades, a capacidade da frota obedece a $1 + (\alpha - 1)/N$: **`+16.67%` / `-11.11%` em $N = 3$** e **`+10.00%` / `-6.67%` em $N = 5$**, com **`10,000 / 10,000` (`100.0%`) de invariância do resumo áureo `BLAKE3`**. Mesmo o ganho projetado do `Apple M6` de `~10%-12%` em `1T` e `~21%-27%` em `MT` sobre o `M5` desloca um pool de `5` nós em apenas `+4.2%-5.4%`, neutralizando o resgate de atualização de fabricante único.
- **Controle Negativo (`Branchy Kernel Parity Exclusion`):** Testando `10,000` kernels ramificados não lineares (`json_wai2_strict_parser`, `sel4_capdl_commit_gate`, `bpe_branch_tokenizer`, `rup_lrat_clause_checker`, `conditional_cinder_rollback`), a Etapa 4 do compilador de políticas define **`parity_eligible = false` em `10,000 / 10,000` (`100.0%`)** (`0` encaminhamentos incorretos), ao passo que forçar paridade linear $g(x_1 + x_2) \stackrel{?}{=} g(x_1) + g(x_2)$ sobre operadores ramificados por partes falha em **`10,000 / 10,000` (`100.0%`)** verificações algébricas.

![Figura 3: Seleção de esquema pelo Múltiplo de Landauer, compilador ordenado de políticas de 7 etapas e rubrica de aquisição pós-TOPS](/figures/computational-raid/landauer-policy-compiler-and-procurement.svg)

---

<div id="6-post-tops-hardware-procurement-rubric-and-2026-frontier-landscape" class="anchor-alias" aria-hidden="true"></div>

## 6. Rubrica de aquisição de hardware pós-TOPS e cenário de fronteira em 2026

<div id="61-replacing-peak-tops-with-a-five-axis-procurement-rubric" class="anchor-alias" aria-hidden="true"></div>

### 6.1 Substituição de `TOPS` de pico por uma rubrica de aquisição em cinco eixos

`TOPS` de pico omite residência em memória, abismos de interconexão, custo de verificação e potência ociosa do encapsulamento. O RAID Computacional substitui `TOPS` de pico por cinco coordenadas mensuráveis de aquisição (`Figura 3`):

1. **Joules Verificados por Tarefa ($J_{\text{verified}}$ por Classe de Carga):** Medir `measured_j` ou `reported_j` incluindo verificação Freivalds/MDS/quórum tanto em blocos densos (`W3`) quanto em controle serial (`W4`).
2. **Dólares por Gigabyte Útil de Conjunto de Trabalho do Acelerador (`$ / Working-Set GB`):** Como o `plan_shards` do `mac-ssi` provou em hardware, o Metal do macOS limita os conjuntos de trabalho úteis de buffers de GPU a `75%-93%` da `RAM` física menos a folga de `KV` e rascunho. A aquisição deve precificar **gigabytes úteis de conjunto de trabalho livres de `OOM`**, jamais a `RAM` nominal de etiqueta, e impor aritmética exata: um **`Apple M5 Ultra` Mac Studio com `512 GB` (`$22,299`, `Relatado pela empresa`)** iguala a memória bruta de **`8` Mac minis `M5 Pro` de `64 GB` (`8 × 64 GB = 512 GB`; ao passo que `5 × 64 GB = 320 GB`, não `512 GB`)**, evitando `7` abismos externos de largura de banda `TB5` de `250×` sempre que um modelo de `350B-450B` cabe em um único encapsulamento `UltraFusion` de `512 GB`!
3. **Razão de Largura de Banda Encapsulamento-Malha e Energia de Movimentação ($B_{\text{pkg}} / B_{\text{link}}, e_{\text{move}}$):** Contrastar `2.5 TB/s` do `UltraFusion` no encapsulamento contra `10 GB/s` de `TB5` direto (`hop_limit = 1` para `RDMA`, zero hubs) e pools ópticos de memória em escala de rack como o **pool fotônico de memória `CXL` de `16 TB` da `Marvell` / `Penguin Solutions` na `SC26`** (`Relatado pela empresa`).
4. **Telemetria sem Root e Vazão Inteira em Anéis Exatos:** Exigir trilhos acessíveis `IOReport`, `RAPL` ou `INA238` ao lado de pipelines rápidos `int8`/`int32`/`int64` livres da não associatividade de `FMA` em ponto flutuante.
5. **Independência de Falhas entre Fabricantes (`>= 3` Fabricantes Distintos de Silício):** Jamais preencher todas as posições de um quórum `RAID 1` ou `RAID 5` a partir de uma única fundição, microarquitetura ou backend de compilador.

<div id="62-situating-computational-raid-against-20242026-research-and-silicon-milestones" class="anchor-alias" aria-hidden="true"></div>

### 6.2 Situando o RAID Computacional perante marcos de pesquisa e silício de 2024-2026

| Benchmark / Sistema 2024-2026 | Métrica primária e classe de divulgação | Relação estrutural com o RAID Computacional |
| :--- | :--- | :--- |
| **`Taalas HC1` (aquisição de `$2.9B` pela `AMD`, 17 nov. 2026)** [18] | `53B` transistores, retículo de `815 mm²`, pesos `3/6-bit` em `ROM` de máscara, `2.5 kW/server` (`Relatado pela empresa`; cifras informais de `200 W/chip` seguem **não verificadas**) | Prova o limite físico da especialização sem busca (`~17,000 tok/s`), mas sacrifica **toda a fluidez** (qualquer edição de pesos exige novas máscaras de wafer); Liquid Mill Cores + `RAID` capturam especialização em tempo de execução no silício geral próprio |
| **`HeteroMosaic`** (`UIUC-ChenLab`, `MICRO 2026`) [19] | Modelagem arquitetural de limite superior para mosaicos heterogêneos de aceleradores (`Literatura / Relatado`) | Estabelece tetos teóricos de escalonamento heterogêneo em simulação; o RAID Computacional acrescenta resumos físicos ao vivo `H_proc = 0` entre fabricantes, penalidades de movimentação `TB5`/`USB4` e recuperação bizantina |
| **`EPFL uBFT`** (`ASPLOS 2023`) [20] e **`Chop Chop`** (`OSDI 2024`) [21] | `uBFT`: replicação BFT com latência de cauda `RDMA` de **`~10 µs`**; `Chop Chop`: ordenação BFT a **`43.6M msg/s`** com latência em lote de **`3.6 s`** (`Literatura / Relatado`) | Resolvem **consenso/ordenação de mensagens** em polos opostos de latência vs. vazão, mas ainda exigem que réplicas executem transições de estado `2f + 1` vezes; `RAID 5` (`MDS`) e `Scrub` (`Freivalds`) reduzem a *execução computacional* de `5×` para `1.006×-1.503×` |
| **`Contagion`** (`DISC 2019`) [22] | Acordo bizantino probabilístico sem líder em **`O(log N)`** amostras de mensagens sem travas globais determinísticas (`Literatura / Relatado`) | Complementa a disseminação em semirreticulado `CALM` ao escalonar a difusão de recibos `Compare-3 -> 5` para grandes pools de pares sem gargalos de coordenador |
| **`ParaVerser`** (`2025`) [23] e **`MEEK`** (`DAC 2025`) [24] | Verificação heterogênea de execução em nível de núcleo (`MEEK`) e verificação paralela diversa (`ParaVerser`) contra `SDC` no silício (`Literatura / Relatado`) | Capturam `SDC` dentro do chip via núcleos verificadores locais; o RAID Computacional eleva a verificação através de fabricantes independentes (`Apple + AMD + Intel`) e códigos algébricos `GF(2^{61}-1)` |
| **`CENTAUR`** (`IEEE A-SSCC 2025`) [25] e **`Occamy`** (`ETH Zürich`, `2024-2025`) [26] | `CENTAUR`: macro `CIM` de precisão mista de **`38.5 TFLOPS/W`**; `Occamy`: chiplet duplo com **`432` núcleos `RV32G`** + `HBM2e` (`Literatura / Relatado`) | Chiplets de próxima geração com $\Lambda_s$ ultrabaixo e muitos-núcleos abertos `RISC-V` encaixam-se diretamente nas Etapas 5 e 7 do compilador de políticas do RAID Computacional sem reescrever contratos `.liq` |

---

<div id="7-pre-registered-falsifiers-craid-f0craid-f6-and-reproducible-manifest" class="anchor-alias" aria-hidden="true"></div>

## 7. Falseadores pré-registrados (`CRAID-F0`-`CRAID-F6`) e manifesto reproduzível

Todos os `7` falseadores pré-registrados e os `9` artefatos JSON endereçados por conteúdo sob `/data/liquid-raid/` reproduzem-se de forma idêntica bit a bit via `python3 scripts/liquid-raid/run_computational_raid_experiments.py --verify-replay` (`REPLAY_OK: 9/9`, manifesto `sha256: 5f6b92990709991529d448eef14ecad70ec30d07d7e90f452b4d6d1f40c3dd52`), pareados diretamente com o módulo de crate `#![no_std]` `ucb-silicon::raid` em [`UCB v2.3.0 (@ 3514d91)`](/papers/universal-coding-basis/) ([`/data/computational-raid-conformance.json`](/data/computational-raid-conformance.json), `6,203 B`, `SHA-256 766253fe...`, `BLAKE3 b8664825...`: verificação matricial $O(n^2)$ `Freivalds Fp61` capturando contornos adversariais de soma fixa em `ABFT`, `LCC K = 4 / N = 8` curando todos os `28` pares de duas falhas, `resolve_bft_quorum_5` curando `2` falhas bizantinas, `10 / 10` alvos Liquid Silicon sem deriva de bits, piso criogênico de Carnot modelado `est_j` de `750 pJ` e partitura `.liq` executável `examples/04_raid_verify_first_gemm.liq` com ida e volta bijetiva `LIQB1` de `64 B`), com o [Laboratório Guiado #25 (`/tutorials/?lab=lab-25-ucb-v2-3-sensory-bci-raid-h66`)](/tutorials/?lab=lab-25-ucb-v2-3-sensory-bci-raid-h66) e com o [Kit de Replicação #27 (`/replication/#ucb-v2-3-sensory-bci-computational-raid-h66`)](/replication/#ucb-v2-3-sensory-bci-computational-raid-h66):

| ID do falseador | Hipótese e porta concreta de refutação | Resultado medido (`10,000` ensaios / hardware ao vivo) | Veredito |
| :--- | :--- | :--- | :--- |
| **`CRAID-F0`** | Execução ao vivo `W1`-`W4` em `Apple ARM64`, `AMD Zen 5` e `Intel x86_64` deve coincidir com `0` bits de deriva (`SHA-256` e `BLAKE3`) e curar `10,000 / 10,000` quóruns `3-of-4` e `3-of-5` | `5 / 5` cargas ao vivo exatas bit a bit nos `3` fabricantes + ref. Python; `10,000 / 10,000` curas `BFT`; `reported_j` de `IOReport` e `RAPL` capturados | `PASS` |
| **`CRAID-F1`** | `H0` `Compare-3 -> Escalate-5` deve cortar a energia de `Always-5` em `>= 35%` com `0 / 10,000` falhas não detectadas sob conluio $f \le 2$ | Redução **`39.90%` homogênea** e **`72.89%` ordenada por joules** ($p = 10^{-3}$); `36.94%` sob `5%` de conluio ativo; `0 / 10,000` perdidas | `PASS` |
| **`CRAID-F2`** | `H1` `GEMM` codificado `MDS` ($K=4,N=8$ e $K=8,N=12$) deve rodar a `<= 0.5×` da energia do espelho quíntuplo com `0 / 10,000` corrupções perdidas | **`0.4004×`** ($K=4,N=8$) e **`0.3006×`** ($K=8,N=12$) do espelho quíntuplo; **`0 / 10,000`** falhas bizantinas ou em `4` apagamentos | `PASS` |
| **`CRAID-F3`** | `H2` matrizes forjadas no espaço nulo devem enganar o `ABFT` fixo enquanto Freivalds com `2f+1` sementes secretas captura `10,000 / 10,000` a `< 1.2×` de energia | `ABFT` fixo: **`10,000 / 10,000` falsas aceitações (`100%`)**; Freivalds secreto: **`10,000 / 10,000` capturadas** a **`1.0057×`** ($n=4096$) / **`1.0313×`** ($n=512$) | `PASS` |
| **`CRAID-F4`** | `H3` `LP` de capacidades deve atribuir `0` faixas remotas sob $D$ folgado e superar divisão igual em `> 15%` de energia + maior vazão sob $D$ rígido | `0%` remoto sob $D$ folgado (diagnosticando `mac-ssi` `40 -> 22 tok/s`); **corte de `45.02%` em energia** (média `44.83%` em `10k`) e **`2.535×` de vazão** sobre divisão igual | `PASS` |
| **`CRAID-F5`** | `H4` troca de chip `1.5×` / `0.667×` deve oscilar $N=1$ em `>= 30%`, limitando $N=3, 5$ a $1 + (\alpha - 1)/N$ com `100%` de invariância de resumo | $N=1$: `+50.0% / -33.3%`; $N=3$: **`+16.67% / -11.11%`**; $N=5$: **`+10.00% / -6.67%`**; **`10,000 / 10,000` `BLAKE3` exatos** | `PASS` |
| **`CRAID-F6`** | Controle Negativo: compilador de `7` etapas deve encaminhar `10,000 / 10,000` kernels ramificados de análise/confirmação para `parity_eligible = false` | **`0 / 10,000` desvios incorretos** (`100%` `parity_eligible = false`); paridade linear forçada falhou em `10,000 / 10,000` verificações algébricas | `PASS` |

| Caminho do artefato (`/data/liquid-raid/`) | Tamanho (`B`) | Prefixo `SHA-256` | Conteúdo científico e de hardware |
| :--- | :--- | :--- | :--- |
| [`/data/liquid-raid/live-cross-vendor-digests.json`](/data/liquid-raid/live-cross-vendor-digests.json) | `16,285` | `25f9f065b9b77afc...` | Recibos de hardware ao vivo via `SSH` (`Apple M3 Ultra`, `AMD Ryzen AI Max+ 395`, `Intel Core i9-13900H`), `reported_j` de `IOReport`/`RAPL`, quóruns ao vivo `3-of-4` e `3-of-5` em `10,000` ensaios |
| [`/data/liquid-raid/h0-escalating-mirror.json`](/data/liquid-raid/h0-escalating-mirror.json) | `2,469` | `f3218a9a963ad503...` | `H0` `Compare-3 -> Escalate-5` vs. `Always-5` (`39.90%` homo / `72.89%` hétero de economia, `0 / 10,000` perdidas) |
| [`/data/liquid-raid/h1-coded-matmul-mds.json`](/data/liquid-raid/h1-coded-matmul-mds.json) | `1,633` | `a32a8c9c6f12880b...` | `H1` `GEMM` codificado `MDS` de Reed-Solomon sobre $\mathbb{F}_{2^{61}-1}$ (`0.3006×` e `0.4004×` de 5 vias, Berlekamp-Welch `10,000 / 10,000`) |
| [`/data/liquid-raid/h2-freivalds-verify-first.json`](/data/liquid-raid/h2-freivalds-verify-first.json) | `1,074` | `757719cf0f02eb46...` | `H2` `10,000` matrizes forjadas no espaço nulo (`100%` de falha do `ABFT` fixo vs. `100%` de captura por Freivalds secreto a `1.0057×`) |
| [`/data/liquid-raid/h3-lp-capability-striping.json`](/data/liquid-raid/h3-lp-capability-striping.json) | `2,946` | `57c59402349ee3cf...` | `H3` solucionador `LP` de capacidades, energia de movimentação `TB5`/`USB4`, diagnóstico `40 -> 22 tok/s` do `mac-ssi`, `10,000` ensaios de prazo rígido |
| [`/data/liquid-raid/h4-chip-swap-shield.json`](/data/liquid-raid/h4-chip-swap-shield.json) | `1,932` | `c84507a1f1d33120...` | `H4` varredura de perturbação de chip único `1.5×` e `1/1.5×` em $N = 1, 3, 5$ (`100%` de invariância do resumo áureo) |
| [`/data/liquid-raid/policy-compiler-and-landauer.json`](/data/liquid-raid/policy-compiler-and-landauer.json) | `3,214` | `48dc7747ca9b1227...` | Múltiplos de Landauer $\Lambda_s$ a `300 K`, `3` desigualdades de cruzamento, compilador de `7` etapas e Controle Negativo ramificado de `10,000` ensaios |
| [`/data/liquid-raid/falsifier-report-craid.json`](/data/liquid-raid/falsifier-report-craid.json) | `3,189` | `881454e59bdf442f...` | Livro-razão mestre de vereditos de verificação `CRAID-F0`-`CRAID-F6` (`7 / 7 PASS`) |
| [`/data/liquid-raid/manifest.json`](/data/liquid-raid/manifest.json) | - | `5f6b929907099915...` | Manifesto `SHA-256` e `BLAKE3` endereçado por conteúdo sobre todos os `8` artefatos de dados |

---

<div id="references" class="anchor-alias" aria-hidden="true"></div>

## Referências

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
  <li>Q. Yu, S. Li, N. Raviv, S. M. M. Kalan, M. Soltanolkotabi, and S. A. Avestimehr, "Lagrange coded computing: Optimal design for resiliency, security, and privacy," in <i>Proceedings of AISTATS</i>, PMLR vol. 89, pp. 1215-1225, 2019.</li>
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
</ol>
