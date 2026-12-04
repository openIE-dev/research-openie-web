---
title: "RAID computacional para silício líquido: distribuição em sandboxes por capacidades, quóruns escalonados, álgebra linear codificada e seleção termodinâmica de esquemas em hardware heterogêneo"
deck: "Substituição da replicação quíntupla estática e da aquisição por tera-operações por segundo (TOPS) de pico por uma disciplina algébrica e termodinâmica de Matriz Redundante de Computação Independente (RAID computacional) para computadores heterogêneos sob propriedade do usuário: unindo sandboxes isolados por capacidades, execução ao vivo exata bit a bit entre três fabricantes em Apple Arm de 64 bits (ARM64), Advanced Micro Devices (AMD) Zen 5 e Intel x86_64, quóruns bizantinos escalonados, multiplicação matricial codificada de Reed-Solomon e Lagrange, verificação de Freivalds pós-compromisso com semente secreta e particionamento por programação linear com prazos."
source: "computational-raid-liquid-silicon"
lang: "pt"
complete: true
---

<div id="computational-raid-for-liquid-silicon-capability-sandboxed-striping-escalating-quorums-coded-linear-algebra-and-thermodynamic-scheme-selection-across-heterogeneous-hardware" class="anchor-alias" aria-hidden="true"></div>

*{{revision}}. Estudos complementares da série Líquida: [Linguagem Líquida (Estudo #36)](/papers/liquid-language/) · [Arquitetura de Canais Sensoriais (Estudo #37)](/papers/sensory-channel-collapse-bci-intent/) · [Do Silício Virtual ao Liquid Silicon](/papers/liquid-silicon/). Recibos reproduzíveis: [/data/liquid-raid/manifest.json](/data/liquid-raid/manifest.json).*

<ul id="terms" class="sr-only" aria-label="Acrônimos e abreviações definidos">
  <li>ABI: Interface Binária de Aplicação (Application Binary Interface)</li>
  <li>ABFT: Tolerância a Falhas Baseada em Algoritmos (Algorithm-Based Fault Tolerance)</li>
  <li>AI: Inteligência Artificial</li>
  <li>ALU: Unidade Lógica e Aritmética</li>
  <li>AMD: Advanced Micro Devices</li>
  <li>AMU: Contador de energia Activity Monitor Unit da Apple</li>
  <li>ANE: Apple Neural Engine</li>
  <li>API: Interface de Programação de Aplicações</li>
  <li>APU: Unidade de Processamento Acelerado</li>
  <li>ARM64: Arquitetura de Conjunto de Instruções Arm de 64 bits</li>
  <li>ASIC: Circuito Integrado de Aplicação Específica</li>
  <li>ASPLOS: Architectural Support for Programming Languages and Operating Systems</li>
  <li>AST: Árvore Sintática Abstrata</li>
  <li>AVX: Extensões Vetoriais Avançadas (Advanced Vector Extensions)</li>
  <li>AVX2: Extensões Vetoriais Avançadas 2 (Advanced Vector Extensions 2)</li>
  <li>BCI: Interface Cérebro-Computador (Brain-Computer Interface)</li>
  <li>BF16: Representação em ponto flutuante Brain Floating Point de 16 bits</li>
  <li>BFT: Tolerância a Falhas Bizantinas (Byzantine Fault Tolerance)</li>
  <li>BLAKE3: Função criptográfica de resumo em árvore de 256 bits</li>
  <li>BOINC: Berkeley Open Infrastructure for Network Computing</li>
  <li>BOS: Token de início de sequência (Beginning-of-Sequence)</li>
  <li>BPE: Codificação por pares de bytes (Byte Pair Encoding)</li>
  <li>CALM: Consistência como Monotonicidade Lógica (Consistency As Logical Monotonicity)</li>
  <li>CAP: Descritor de capacidade</li>
  <li>CapDL: Linguagem de distribuição de capacidades do seL4</li>
  <li>CAS: Armazenamento endereçado por conteúdo (Content-Addressed Storage)</li>
  <li>CC: Coerente em cache</li>
  <li>ccNUMA: Acesso à memória não uniforme coerente em cache</li>
  <li>CEGIS: Síntese Indutiva Guiada por Contraexemplos</li>
  <li>CENTAUR: Acelerador de computação em memória de precisão mista ultraeficiente relatado no IEEE A-SSCC 2025</li>
  <li>CIM: Computação em memória (Compute-In-Memory)</li>
  <li>CLI: Interface de linha de comando</li>
  <li>CMOS: Semicondutor complementar de óxido metálico</li>
  <li>CODATA: Comitê de Dados do Conselho Científico Internacional</li>
  <li>CPU: Unidade central de processamento</li>
  <li>CRAID: Prefixo da família de falseadores de RAID computacional</li>
  <li>CSPRNG: Gerador de números pseudoaleatórios criptograficamente seguro</li>
  <li>CXL: Compute Express Link</li>
  <li>DAC: Design Automation Conference</li>
  <li>DC: Corrente contínua</li>
  <li>DISC: International Symposium on Distributed Computing</li>
  <li>DMA: Acesso direto à memória</li>
  <li>DRAM: Memória dinâmica de acesso aleatório</li>
  <li>DSA: Atenção esparsa DeepSeek (DeepSeek Sparse Attention)</li>
  <li>DSM: Memória compartilhada distribuída</li>
  <li>ECC: Memória com código de correção de erros</li>
  <li>EPFL: Escola Politécnica Federal de Lausana</li>
  <li>ETH: Escola Politécnica Federal de Zurique</li>
  <li>FHE: Criptografia totalmente homomórfica</li>
  <li>FLOPS: Operações de ponto flutuante por segundo</li>
  <li>FMA: Multiplicação-adição fundida</li>
  <li>FP16: Ponto flutuante IEEE-754 de 16 bits</li>
  <li>FP32: Ponto flutuante IEEE-754 de 32 bits</li>
  <li>FPGA: Arranjo de portas programáveis em campo</li>
  <li>FTO: Fronteira de liberdade de operação de patentes e estado da técnica</li>
  <li>FUSE: Sistema de arquivos em espaço de usuário</li>
  <li>GB: Gigabyte</li>
  <li>GDSII: Formato de fotomáscara de wafer Graphic Data System II</li>
  <li>GEMM: Multiplicação geral de matrizes</li>
  <li>GF: Corpo de Galois (corpo finito primo)</li>
  <li>GGUF: Contêiner de modelo quantizado GPT-Generated Unified Format</li>
  <li>GPU: Unidade de processamento gráfico</li>
  <li>HBM: Memória de alta largura de banda</li>
  <li>HBM2: Memória de alta largura de banda geração 2</li>
  <li>HBM2e: Memória de alta largura de banda estendida geração 2</li>
  <li>HC1: Processador de inferência Llama com máscara ROM cabeada da Taalas</li>
  <li>HPC: Computação de alto desempenho</li>
  <li>HTML: Linguagem de marcação de hipertexto</li>
  <li>HTTP: Protocolo de transferência de hipertexto</li>
  <li>HTP: Processador tensorial Qualcomm Hexagon</li>
  <li>HVX: Extensões vetoriais Qualcomm Hexagon</li>
  <li>IEEE: Instituto de Engenheiros Eletricistas e Eletrônicos</li>
  <li>INA238: Monitor digital de potência de precisão da Texas Instruments</li>
  <li>IO: Entrada/Saída</li>
  <li>IOKit: Framework de drivers de dispositivo do kernel do macOS</li>
  <li>IP: Protocolo de Internet</li>
  <li>IPC: Comunicação entre processos</li>
  <li>ISA: Arquitetura do conjunto de instruções</li>
  <li>JSON: JavaScript Object Notation</li>
  <li>KB: Kilobyte</li>
  <li>KLU: Solucionador direto esparso de circuitos Clark Kent LU</li>
  <li>KV: Cache de atenção chave-valor (Key-Value)</li>
  <li>LAN: Rede local</li>
  <li>LCC: Computação Codificada de Lagrange (Lagrange Coded Computing)</li>
  <li>LIQB1: Formato binário de fio de 64 bytes da Linguagem Líquida versão 1</li>
  <li>LLM: Modelo de linguagem de grande porte</li>
  <li>LP: Programação linear (Linear Programming)</li>
  <li>LRAT: Formato de prova de tautologia assimétrica de resolução linear</li>
  <li>LUT: Tabela de busca</li>
  <li>LUT4: Tabela de busca de quatro entradas</li>
  <li>M3U: Apple M3 Ultra</li>
  <li>MAC: Operação de multiplicação-acumulação</li>
  <li>MB: Megabyte</li>
  <li>MCP: Protocolo de contexto de modelo (Model Context Protocol)</li>
  <li>MDS: Código algébrico separável à distância máxima (Maximum Distance Separable)</li>
  <li>MEEK: Verificador heterogêneo de execução em nível de núcleo relatado no DAC 2025</li>
  <li>MICRO: IEEE/ACM International Symposium on Microarchitecture</li>
  <li>MLX: Framework de arrays e aprendizado de máquina da Apple Silicon</li>
  <li>MMIO: Entrada/saída mapeada em memória</li>
  <li>MOESI: Protocolo de coerência de cache Modified-Owned-Exclusive-Shared-Invalid</li>
  <li>MOSFET: Transistor de efeito de campo metal-óxido-semicondutor</li>
  <li>MOSIX: Sistema operacional multicomputador para UNIX</li>
  <li>MT: Multithread</li>
  <li>NEON: Extensão de arquitetura SIMD avançada da Arm</li>
  <li>NPU: Unidade de processamento neural</li>
  <li>NUMA: Acesso à memória não uniforme</li>
  <li>NVIDIA: Fornecedor de computação acelerada NVIDIA Corporation</li>
  <li>OOM: Condição de aborto por falta de memória</li>
  <li>OS: Sistema operacional</li>
  <li>OSDI: USENIX Symposium on Operating Systems Design and Implementation</li>
  <li>OSS: Software de código aberto</li>
  <li>PASS: Verificação de falseador pré-registrado aprovada</li>
  <li>PD: Domínio de proteção do seL4</li>
  <li>PID: Identificador de processo</li>
  <li>PMIC: Circuito integrado de gerenciamento de energia</li>
  <li>POSIX: Interface portátil de sistema operacional</li>
  <li>QCM6490: Sistema em chip industrial Qualcomm Dragonwing</li>
  <li>QF: Livre de quantificadores</li>
  <li>QNN: SDK de rede neural da Qualcomm</li>
  <li>QUIC: Protocolo de transporte criptografado multiplexado baseado em UDP</li>
  <li>RAID: Matriz Redundante de Discos Independentes (generalizado aqui para RAID computacional)</li>
  <li>RAIS: Matriz Redundante de Servidores Independentes (arquitetura de failover de armazenamento/servidor)</li>
  <li>RAM: Memória de acesso aleatório</li>
  <li>RAPL: Contador de energia em hardware Running Average Power Limit</li>
  <li>RDMA: Acesso direto à memória remoto</li>
  <li>RISC: Computador com conjunto de instruções reduzido</li>
  <li>RMS: Raiz quadrática média</li>
  <li>ROM: Memória somente leitura</li>
  <li>RPC: Chamada de procedimento remoto</li>
  <li>RRNS: Sistema numérico residual redundante</li>
  <li>RUP: Propagação unitária reversa (Reverse Unit Propagation)</li>
  <li>RV32G: Conjunto de instruções de propósito geral RISC-V de 32 bits</li>
  <li>SAT: Satisfatibilidade booleana</li>
  <li>SC26: Conferência Internacional de Computação de Alto Desempenho, Redes, Armazenamento e Análise 2026</li>
  <li>SDC: Corrupção silenciosa de dados</li>
  <li>SGI: Silicon Graphics, Inc.</li>
  <li>SHA: Algoritmo de resumo seguro</li>
  <li>SHM: Memória compartilhada</li>
  <li>SIGBUS: Sinal POSIX de falha de proteção por erro de barramento</li>
  <li>SIGSEGV: Sinal POSIX de falha por violação de segmento</li>
  <li>SIMD: Única instrução, múltiplos dados</li>
  <li>SLA: Acordo de nível de serviço</li>
  <li>SLS: Armazenamento de nível único (Single-Level Store)</li>
  <li>SNN: Rede neural de disparos</li>
  <li>SNR: Relação sinal-ruído</li>
  <li>SPEF: Formato padrão de troca de parasitas</li>
  <li>SPICE: Programa de simulação com ênfase em circuitos integrados</li>
  <li>SRAM: Memória estática de acesso aleatório</li>
  <li>SSCC: IEEE Asian Solid-State Circuits Conference (A-SSCC)</li>
  <li>SSH: Protocolo Secure Shell</li>
  <li>SSI: Imagem única de sistema (Single System Image)</li>
  <li>SWIM: Protocolo de associação a grupos de processos fracamente consistente e escalável por infecção</li>
  <li>TB: Terabyte</li>
  <li>TB4: Interconexão Thunderbolt 4</li>
  <li>TB5: Interconexão Thunderbolt 5 (80/120 Gbps)</li>
  <li>TCP: Protocolo de controle de transmissão</li>
  <li>TDP: Potência térmica de projeto</li>
  <li>TFLOPS: Tera-operações de ponto flutuante por segundo</li>
  <li>TI: Texas Instruments</li>
  <li>TOPS: Tera-operações por segundo</li>
  <li>UC: Universidade da Califórnia</li>
  <li>UCB: Base Universal de Codificação</li>
  <li>UIUC: Universidade de Illinois Urbana-Champaign</li>
  <li>ULP: Unidade no último lugar (Unit in the Last Place)</li>
  <li>UMA: Arquitetura de memória unificada</li>
  <li>UN: Organização das Nações Unidas</li>
  <li>UNIX: Linhagem de sistema operacional multiusuário da Bell Labs</li>
  <li>USB: Barramento serial universal</li>
  <li>USB4: Barramento serial universal geração 4</li>
  <li>UTC: Tempo universal coordenado</li>
  <li>VFS: Sistema de arquivos virtual</li>
  <li>VM: Máquina virtual</li>
  <li>WAI: Interface Mundo-Agente (World-Agent Interface)</li>
  <li>WAI2: Interface Mundo-Agente versão 2</li>
  <li>WAIOS: Substrato operacional invariante ao hardware</li>
  <li>WAN: Rede de longa distância</li>
  <li>WASI: Interface de sistema WebAssembly</li>
  <li>WASM: WebAssembly</li>
  <li>WGSL: Linguagem de sombreamento WebGPU</li>
  <li>WLIQKV01: Magia de quadro de fio de cache KV inteiro desagregado</li>
  <li>WPP: Perspectivas da População Mundial (World Population Prospects)</li>
  <li>XNU: Kernel híbrido do macOS</li>
  <li>ZC1: Formato de extensão sem cópia versão 1</li>
</ul>

<p class="font-mono text-xs text-brand-slate mb-6">
  Edição impressa de arquivo: <a href="/pdfs/computational-raid-liquid-silicon.pdf">HTML para PDF</a> · Recibos determinísticos e entre fabricantes ao vivo (<code>11 / 11</code> arquivos, verificados com SHA-256 via <code>--verify-replay</code>): <a href="/data/liquid-raid/manifest.json">/data/liquid-raid/manifest.json</a> (<code>sha256: b2d976cf9ce3a85f...</code>) · Resumos ao vivo de 3 fabricantes: <a href="/data/liquid-raid/live-cross-vendor-digests.json">/data/liquid-raid/live-cross-vendor-digests.json</a>
</p>

> **Princípio orientador: o acesso à computação é o produto. Um fosso não é.** Entre uma população estimada em **`8.301 bilhões`** de pessoas em meados de 2026 (`UN WPP 2024`), bilhões de laptops, desktops, estações de trabalho e módulos de borda capazes permanecem ociosos ou trancados atrás de silos de software de um único fornecedor enquanto datacenters centralizados racionam a inferência de fronteira por gargalos de fornecimento de hardware e especialização de `2.5 kW` por servidor. A Open Interface Engineering constrói o **RAID computacional** para que o metal sob propriedade permaneça incondicionalmente com quem o possui, sandboxes de capacidades com negação por padrão (domínios de proteção `seL4` e cápsulas `WASI`) sirvam como única unidade de escalonamento em vez de acesso root ao host, e a execução tolerante a falhas entre fabricantes de chips rivais custe **`1.006×` a `1.503×`** a energia de uma execução única onde se aplicam verificação algébrica ou paridade, em vez de **`5.000×`** de replicação bizantina por força bruta.

---

<div id="abstract" class="anchor-alias" aria-hidden="true"></div>

## Resumo

Combinar computadores heterogêneos em um conjunto confiável e de alta vazão tem falhado repetidamente em dois extremos opostos: kernels transparentes de Imagem Única de Sistema (`SSI`) colapsam quando falhas de página de grão fino ou ativações sistólicas atravessam interconexões de rede local `250×` a `14,124×` mais lentas que os fios no pacote, enquanto a tolerância ingênua a falhas bizantinas (`BFT`) multiplica a energia computacional por `2f + 1` (`5.0×` em $f = 2$) e quebra por completo sob deriva de ponto flutuante de `1-4 ULP` entre fabricantes. Inversamente, a terceirização criptográfica (`FHE` e `zkML`) infla a energia do provador de **$10^3\times$ a $10^5\times$**, tornando a computação privada cotidiana financeiramente inviável.

Este estudo formaliza e valida empiricamente o **RAID computacional para Silício Líquido**: uma disciplina isolada por capacidades que mapeia conceitos clássicos de arranjos de armazenamento redundante (`RAID 0`, `RAID 1`, `RAID 5`, `RAID 6`, `Scrub` em segundo plano e failover `Hot Spare`) em morfismos computacionais sobre anéis inteiros exatos ($H_{\text{proc}} = 0$). Substituindo aproximações sintéticas de `TDP × utilização` (atualização de telemetria `Fase 0`) e strings de teste (`"mill-core-step-canonical"`) por **execução ao vivo em hardware multifabricante (`Fase 1`)** em três arquiteturas físicas de silicio (**`Apple M3 Ultra`** em `arm64` macOS com `IOReport` sem root via `macmon pipe`, **`AMD Ryzen AI Max+ 395`** em `x86_64` Linux com `RAPL` `energy_uj` + `amdgpu` hwmon, e **`Intel Core i9-13900H`** em `x86_64` Linux com `RAPL` `energy_uj`), todas as cinco cargas avaliadas (`W1` borboletas de Givens pitagóricas canônica `(3,4,5)` e sustentada de `8` ternas, `W2` `GEMM` `int8`/ternária `512×512`, `W3` `GEMM` em blocos na escala `4096`, e `W4` decodificação autorregressiva de `64` tokens) emitem **resumos `SHA-256` e `BLAKE3` 100% idênticos** nos três fabricantes de chips enquanto invertem os vencedores energéticos por **`4.4×` a `6.0×`** conforme o formato da carga. Em **`10,000` ensaios determinísticos com injeção de falhas por hipótese (`H0` a `H4` mais Controle Negativo)**, quóruns escalonados `Compare-3 -> 3-of-5` (`H0`) cortam a energia de `Always-5` em **`39.90%` homogêneo / `72.89%` ordenado por joules** (`0 / 10,000` falhas perdidas); `GEMM` codificada `MDS` de Reed-Solomon (`H1`) executa a **`0.301×` ($K=8, N=12$) e `0.400×` ($K=4, N=8$)** da energia do espelho de `5` vias (`0 / 10,000` corrupções bizantinas ou apagamentos perdidos); verificações de Freivalds com semente secreta pós-compromisso (`H2`) capturam **`10,000 / 10,000` (`100%`)** matrizes forjadas no espaço nulo que enganam o `ABFT` de Huang-Abraham de vetor fixo (`100%` de falsa aceitação) a **`1.0057×`** ($n = 4096$) da energia de execução única; o particionamento por programação linear dimensionado por capacidades (`H3`) explica a desaceleração de `40 -> 22 tok/s` em `3` nós do `mac-ssi` sob capacidade folgada e economiza **`45.02%` de energia (`2.53×` menor makespan)** frente à divisão igualitária sob prazos rígidos; choques de `1.5×` em um único chip (`H4`) obedecem ao limite exato de pool $1 + 0.5/N$ (**`+10.00%` em $N = 5$** vs. `+50.0%` em chip único, `100%` de invariância de resumo); e um compilador de políticas ordenado de `7` etapas roteia **`10,000 / 10,000`** kernels ramificados de parser/confirmação estritamente para `parity_eligible = false`.

| Rótulo | Escopo epistêmico e de telemetria (`measured_j ⊥ reported_j ⊥ est_j ⊥ unmetered`) |
| :--- | :--- |
| **Medido (Frota ao vivo)** | Execuções reproduzíveis da Open Interface Engineering com resumos criptográficos (`SHA-256` + `BLAKE3`). A telemetria de hardware neste estudo pertence estritamente a `reported_j` (`IOReport` sem root via `macmon pipe` no `macOS` em `Apple M3 Ultra`; `powercap` do `Linux` `intel-rapl:0/energy_uj` e `amdgpu` hwmon em `AMD Zen 5` e `Intel Core i9-13900H`), nunca somada nem confundida com shunt DC externo `measured_j` (`TI INA238` no `Jetson Thor`), modelo `SPICE` `est_j` ou replays em software `unmetered`. |
| **Literatura / Reportado** | Medições revisadas por pares de sistemas, tolerância a fallos ou circuitos relatadas por autores externos em suas próprias bancadas (`uBFT`, `Chop Chop`, `Contagion`, `HeteroMosaic`, `ParaVerser`, `MEEK`, `CENTAUR`, `Occamy`). |
| **Reportado por empresa** | Especificações de silício, preços ou envelopes de rack divulgados pelos fabricantes (`Apple`, `AMD` / `Taalas`, `Marvell` / `Penguin Solutions`), sinalizando explicitamente alegações informais não verificadas quando as divulgações primárias as omitem. |
| **Projeção** | Limites analíticos de escala condicionados a parâmetros declarados (como ganho geracional do `Apple M6` ou denominadores demográficos de meados de 2026 da `UN WPP 2024`). |

---

<div id="1-ownership-capability-boundaries-and-forty-years-of-single-system-image-lessons" class="anchor-alias" aria-hidden="true"></div>

## 1. Propriedade, fronteiras de capacidade e quarenta anos de lições de Imagem Única de Sistema

<div id="11-why-compute-access-beats-artificial-moatsand-how-private-data-changes-the-cost-equation" class="anchor-alias" aria-hidden="true"></div>

### 1.1 Por que o acesso à computação supera fossos artificiais e como dados privados mudam a equação de custos

Tratar a orquestração de computação como uma camada proprietária de extração de renda repete o erro central do aprisionamento na nuvem: usuários entregam a custódia tanto de seu hardware quanto de seu contexto privado para alugar de volta endpoints em lote. Sob a arquitetura de Silício Líquido, **o acesso à computação é o produto e um fosso não é**:

1. **O metal sob propriedade permanece sob soberania do proprietário local.** Participar de um pool doméstico, de laboratório, empresarial ou cívico nunca transfere credenciais root nem visibilidade ambiente do sistema de arquivos `POSIX`. Cada participante retém revogação unilateral instantânea (`revoke_cdt_and_zeroize`).
2. **Sandboxes de capacidades com negação por padrão são a única unidade de escalonamento.** O trabalho chega apenas como morfismos limitados `LIQB1` de `64` bytes ([`/papers/liquid-language/`](/papers/liquid-language/)) ou `WAIOS-SLS-ZC1` ([`/papers/liquid-silicon/`](/papers/liquid-silicon/)) executando dentro de domínios de proteção `seL4` (`perms = "r"` em extensões de entrada, zero sockets de rede ambientes) ou cápsulas determinísticas `wasm32-wasip1`.
3. **Termodinâmica franca de dados privados (imposto criptográfico de $10^3\times$-$10^5\times$ vs. verificação prévia local de `~1.01×`).** Quando as entradas são públicas ou compartilhadas dentro da frota local confiável de um proprietário (como os Macs e estações Linux de um estúdio), o trabalho se distribui livremente entre nós via paridade `MDS` ou quóruns escalonados. Quando as entradas contêm estado pessoal, clínico ou sensorial `BCI` sensível ([`/papers/sensory-channel-collapse-bci-intent/`](/papers/sensory-channel-collapse-bci-intent/)), terceirizar fragmentos em claro para nós terceiros não confiáveis vaza texto plano, ao passo que envolver `GEMM` densas em Criptografia Totalmente Homomórfica (`FHE`) ou provas de aprendizado de máquina de conhecimento zero (`zkML`) infla energia e latência em **$10^3\times$ a $10^5\times$** [1]. O RAID computacional declara essa fronteira abertamente em vez de escondê-la: cargas privadas permanecem em metal controlado pelo proprietário (usando pesos públicos ou Mill Cores públicos buscados via `CAS`) e contam com limpeza local de Freivalds de `~1.01×` ou isolamento de capacidades em enclave confiável em vez de queimar `10,000×` joules de provador em pares não confiáveis.

<div id="12-historical-audit-nine-single-system-image-ssi-and-pool-architectures-19852026" class="anchor-alias" aria-hidden="true"></div>

### 1.2 Auditoria histórica: nove arquiteturas de Imagem Única de Sistema (`SSI`) e pools (`1985-2026`)

Antes de projetar um pool distribuído de computação, cinquenta anos de história de sistemas operacionais precisam ser confrontados com honestidade. Todo sistema que tentou fazer computadores separados fingirem compartilhar RAM uniforme em nanossegundos sobre cabos comerciais bateu na mesma parede física; todo sistema que perdurou respeitou fronteiras explícitas de acoplamento:

| Sistema e era | Mecanismo arquitetural | Onde teve sucesso | Por que estagnou ou onde reside sua fronteira física |
| :--- | :--- | :--- | :--- |
| **`MOSIX`** (`1985-2018`) [2] | Migração transparente de processos UNIX/Linux em nível de kernel (`fork` + balanceamento dinâmico de carga) | Processos em lote grossos ligados a CPU migravam de forma limpa entre clusters universitários | Threads de memória compartilhada, regiões `mmap`, contextos de GPU e sockets `IPC` ativos fixavam processos ao nó de origem |
| **`Sprite`** (`UC Berkeley`, `1988`) [3] | Sistema de arquivos em rede compartilhado + despejo/migração de processos para estações ociosas | Colheu ciclos ociosos de estações de trabalho com cache rápido de arquivos remotos | Toda chamada de sistema remota era encaminhada de volta à estação de origem, criando gargalos de coordenador sob cargas intensas de I/O |
| **`Amoeba`** (`1990`) [4] | Microkernel + objetos de capacidade criptográfica + pool compartilhado de processadores em rack | Segurança limpa por capacidades (`port + rights + random check field`) e `RPC` rápido | Exigia abandonar aplicações `POSIX`; carecia de memória de aceleradores sem cópia ou codificação algébrica de falhas |
| **`Plan 9`** (`Bell Labs`, `1990-1995`) [5] | Namespaces por processo montando servidores remotos de `CPU`, armazenamento e dispositivos sobre `9P` | Sobreviveu conceitualmente em namespaces Linux e `WASI` ao manter a distribuição explícita | Nunca tentou fatiamento subkernel de tensores, planejamento de conjunto de trabalho em GPU ou verificação bizantina de silício |
| **`Kerrighed` / `OpenSSI`** (`2001-2010`) [6] | Ilusão completa de um único kernel Linux (`PID`s, `IPC`, `DSM` por falha de página em software) | Executou scripts multiprocesso não modificados como uma máquina virtual | Colapsou sob rotatividade profunda de patches do kernel Linux e ping-pong de falhas de página de `4 KB` (`false sharing`) sobre Ethernet |
| **`SGI Altix`** (`NUMAlink`, `2003-2011`) | Malha proprietária `ccNUMA` coerente em cache em hardware abrangendo centenas de soquetes | Cargas remotas de linha de cache em submicrossegundos para códigos `HPC` de memória compartilhada | Custo extremo da malha proprietária e **zero contenção de falhas**: uma única falha irrecuperável de `ECC` ou kernel derrubava todo o `SSI` multirack |
| **`HTCondor`** (`1988-presente`) [7] | Casamento por capacidades ClassAd + checkpoint/migração de trabalho completo em máquinas ociosas | `38` anos de longevidade em produção em laboratórios nacionais em trabalhos independentes grossos | Escalona trabalhos inteiros (`minutos-horas`), não inferência interativa em subsegundo nem blocos matriciais codificados |
| **`BOINC`** (`2004-presente`) [8] | Pool voluntário planetário usando replicação redundante multi-host (`Compare-2/3`) | Validou a agregação de hardware de consumo não confiável em milhões de hosts | Restrito a tarefas embaraçosamente paralelas; discrepâncias em ponto flutuante IEEE-754 forçaram validadores ad hoc difusos (`homogeneous redundancy`) |
| **`mac-ssi`** (`OpenIE`, `2026`, `Medido`) | Despacho de processo completo `ssi run`; planejador de fragmentos de conjunto de trabalho Metal `ssi serve` (`75%-93%` `RAM`); `DSM` `MOESI` via `SIGBUS` `ssi-memory`; motor Metal de nó único `g52` | Pool de `4` Macs com `608 GB`; `120B-Q3` a **`40 tok/s` (`1` nó `M3 Ultra`)** e `22 tok/s` (`3` nós); `DSM` `MOESI` verificada em hardware a **`177 MB/s`**; velocidade de kernel em nó único `g52` `DSA` | Provou empiricamente que fragmentar um modelo de `66 GB` que cabe dentro de `1` nó entre `3` nós perde **`45%` de velocidade (`40 -> 22 tok/s`)**, e `DSM` `TCP` a `177 MB/s` fica **`14,124×` abaixo** dos `2.5 TB/s` do `UltraFusion` |

O veredito histórico é inequívoco: **o motor Metal de nó único `g52` do `mac-ssi` e a alocação grossa `ssi run` vencem exatamente pela mesma razão física pela qual `Plan 9`, `HTCondor` e `BOINC` venceram, enquanto o fatiamento ingênuo em pipeline de 3 nós de um modelo residente em 1 nó perde velocidade exatamente pela mesma razão pela qual a `DSM` por falha de página do `Kerrighed` estagnou.** A física de interconexões proíbe tratar um cabo de `10 GB/s` como silício de `2,500 GB/s`.

---

<div id="2-computational-raid-matrix-granularity-boundaries-and-freedom-to-operate" class="anchor-alias" aria-hidden="true"></div>

## 2. Matriz de RAID computacional, fronteiras de granularidade e liberdade de operação

<div id="21-mapping-storage-raid-onto-exact-ring-computational-morphisms" class="anchor-alias" aria-hidden="true"></div>

### 2.1 Mapeando o RAID de armazenamento em morfismos computacionais de anel exato

O RAID clássico de armazenamento (Patterson, Gibson e Katz, 1988 [9]) substituiu discos únicos caros de mainframe por matrizes de unidades comerciais regidas por regras explícitas de distribuição em faixas, espelhamento, paridade e varredura (`scrubbing`). Generalizar o RAID de blocos passivos de bytes para **morfismos computacionais** ativos $y = F(x)$ requer um pré-requisito fundacional estabelecido em Liquid Silicon ([`/papers/liquid-silicon/`](/papers/liquid-silicon/)): **anéis inteiros/racionais exatos ($H_{\text{proc}} = 0$)** para que fabricantes independentes de silício emitam saídas idênticas bit a bit em entradas idênticas. Uma vez que $H_{\text{proc}} = 0$ vale, emergem seis níveis distintos de **RAID computacional** (`Figura 1`):

| Nível de RAID computacional | Análogo de armazenamento | Mecanismo computacional sobre morfismos $H_{\text{proc}} = 0$ | Tolerância bizantina / a retardatários | Energia nominal de computação vs. `1×` execução única | Classe de kernel elegível |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **`RAID 0`** · *Faixa `LP` por capacidades* | Distribuição por blocos | Particionar blocos/lotes independentes $x_i$ via programa linear $\min \sum x_i (e_{\text{comp},i} + e_{\text{move},i})$ s.t. $x_i / r_i \le D$ | $f = 0$ (acelerador de prazo e transbordo de memória; parear com `Scrub` ou `RAID 5`) | `1.00×` local; `1.05×` sob $D$ rígido (`45.0%` abaixo da divisão igualitária) | Blocos paralelos em dados, prefill em lote ou modelos excedendo o conjunto de trabalho de um único host ($W_{\text{mem}} > M_1$) |
| **`RAID 1`** · *Quórum escalonado* | Espelhamento de disco | `Compare-3` entre 3 fabricantes distintos; escalar para `3-of-5` (`resolve_bft_quorum_5`) apenas em divergência de resumo | Cura $f = 2$ falhas bizantinas arbitrárias/colusivas (pool $2f + 1 = 5$) | **`3.005×`** (`39.9%` homo / **`72.9%` hetero** de corte vs. `5.0×` `Always-5`) | **Universal** em todos os kernels determinísticos, incluindo parsers ramificados, portas `SAT`/`LRAT` e confirmações `seL4` |
| **`RAID 5`** · *Paridade codificada `MDS`* | Faixas de paridade única/múltipla | Codificação sistemática `MDS` de blocos de linhas Reed-Solomon / Cauchy $N = K + 2f$ sobre $\mathbb{F}_{2^{61}-1}$ [10, 11] + decodificação Berlekamp-Welch [12] | Cura $f$ corrupções bizantinas desconhecidas **ou** $2f$ apagamentos de retardatários em `0` tentativas extras | **`1.503×`** ($K=8,N=12$) a **`2.002×`** ($K=4,N=8$) em $f = 2$ | Operadores lineares e bilineares (`GEMM` `int8` / ternária, convoluções, projeções `KV`; $\deg = 1$) |
| **`RAID 6`** · *`LCC` de Lagrange* | Paridade polinomial dupla/generalizada | `Lagrange Coded Computing` [13] avaliando polinômio $F$ de grau $\deg$ em $N \ge (K-1)\deg + S + 2A + 1$ pontos | Cura $A$ adversários bizantinos **e** $S$ retardatários simultaneamente | **`2.750×`** em $K=4, \deg=2, A=2, S=0$ ($N = 11$) | Kernels polinomiais de grau limitado (norma quadrática $\deg = 2$ / formas bilineares; alterna para `RAID 1` em $\deg \ge 3$) |
| **`Scrub`** · *Freivalds com semente secreta* | Varredura de mídia em segundo plano | Um trabalhador calcula $C = AB$; verificador checa $A(Br^{(t)}) \equiv Cr^{(t)} \pmod{2^{61}-1}$ para $2f+1$ sementes secretas pós-compromisso [14] | Captura **qualquer** matriz forjada com probabilidade $1 - (2^{61}-1)^{-(2f+1)}$, escalando em falha | **`1.0057×`** ($n = 4096$) a **`1.031×`** ($n = 512$) a $p_{\text{fault}} = 10^{-3}$ | Tarefas assimétricas pesadas em computação e baratas em verificação (`GEMM`, `SAT`->`LRAT`, síntese->checagem de testemunha `CEGIS`) |
| **`Hot Spare`** · *Replay `CAS` e escudo* | Reconstrução por disco reserva | Extensões `BLAKE3` `WAIOS-SLS-ZC1` endereçadas por conteúdo (vínculo `2.92 ns`) + substituição heterogênea $1 + (\alpha - 1)/N$ | Failover instantâneo sem estado entre nós `ARM64` e `x86_64` | `0` computação em espera; escudo de variância da frota $1 + 0.5/N$ | Mill Cores sem estado/com checkpoint, habilidades `SLS` solidificadas e caches `WLIQKV01` desagregados |

![Figura 1: Taxonomia de RAID computacional, multiplicadores de energia e quatro níveis de granularidade de execução](/figures/computational-raid/raid-compute-taxonomy-and-granularity.svg)

<div id="22-four-level-coupling-granularity-principle-instruction--kernel--function--program" class="anchor-alias" aria-hidden="true"></div>

### 2.2 Princípio de granularidade de acoplamento em quatro níveis (`Instrução / Kernel / Função / Programa`)

Se uma primitiva de RAID computacional vence ou regride é regido pela razão entre trabalho aritmético e transferência por interconexão em quatro granularidades físicas:

1. **Nível 1: Instrução / Linha de cache / `DSM` por falha de página (`< 1 ns` de computação vs. `10-200 µs` de falha em cabo):** Um `Apple M3 Ultra` move dados pelo seu interposer no pacote `UltraFusion` a **`2,500 GB/s`** (`2.5 TB/s`). Um cabo direto `Thunderbolt 5` (`TB5`) entrega `80 Gbps` (**`10 GB/s` em cada direção**, um **penhasco de largura de banda de `250×`**), `USB4` (`30 Gbps`) entrega **`3.75 GB/s`** (penhasco de `667×`), e a `DSM` por falha de página `SIGBUS` `MOESI` do `mac-ssi` sobre `IP`/`TCP` alcança **`177 MB/s`** (**`14,124×` abaixo do `UltraFusion`**). Consequentemente, a tolerância a falhas em nível de instrução pertence estritamente ao silício via módulos `RRNS` de `6` canais $\{241, 247, 251, 253, 255, 256\}$ ([`/papers/liquid-silicon/`](/papers/liquid-silicon/)), nunca sobre sockets de rede.
2. **Nível 2: Kernel operador grosso (`n >= 4096` bloco `GEMM` ou camada de transbordo de capacidade):** Uma `GEMM` $n \times n$ executa $2n^3$ operações sobre $3n^2$ bytes ($O(n)$ de intensidade aritmética). Distribuir sobre `TB5` ou `USB4` perde velocidade e energia sempre que o modelo já cabe no conjunto de trabalho da GPU de um host (`mac-ssi` `120B-Q3` `40 -> 22 tok/s`), mas vence decisivamente quando ou **a capacidade de memória transborda** ($W_{\text{mem}} > M_1$, como modelos `400B-600B` em `608 GB`) ou um **prazo rígido de latência** ($D < W / r_1$) exige vazão paralela de blocos pareada com `Scrub` (`Freivalds`) ou `RAID 5` (paridade `MDS`).
3. **Nível 3: Função de capacidade / Morfismo de habilidade (`Sandbox LIQB1 / WAIOS-SLS-ZC1`):** Morfismos autocontidos (entradas de `64 B` a `256 KB`, recibos `BLAKE3` de `32 B`) executando dentro de domínios de proteção `seL4` ou cápsulas `WASI` representam o **ponto ideal primário** para quóruns escalonados `RAID 1`, continuações especulativas $K = 4$ e replay `Hot Spare` entre ISAs.
4. **Nível 4: Programa inteiro / Unidade de trabalho em lote (`ssi run`, `HTCondor`, `BOINC`):** Zero barreiras de rede no meio da execução; a alocação de trabalho inteiro no host ocioso de menor energia incorre em sobrecarga de interconexão quase nula.

<div id="23-freedom-to-operate-fto-boundary-storageserver-rais-vs-algebraic-coded-compute" class="anchor-alias" aria-hidden="true"></div>

### 2.3 Fronteira de Liberdade de Operação (`FTO`): `RAIS` de armazenamento/servidor vs. computação algébrica codificada

Uma demarcação técnica e jurídica clara separa a redundância de aparelhos de armazenamento/servidor do RAID computacional algébrico:

- **Redundância de armazenamento e aparelhos de servidor virtual (`RAIS`):** A patente concedida `US 12,710,880 B2` e a continuação `US 2026/0377069 A1` atribuídas à *Deeply Human Inc.* ("Redundant Array of Independent Servers") tratam da distribuição e reconstrução de **blocos de dados armazenados, volumes de estado de servidores virtuais e faixas de paridade de controlador de armazenamento** entre servidores em rede como substituto de failover de hardware/armazenamento para RAID em nível de disco.
- **RAID computacional algébrico sobre morfismos de anel exato:** Nenhuma das primitivas neste estudo distribui volumes passivos de disco nem imagens de bloco de máquinas virtuais. Em vez disso, o RAID computacional apoia-se diretamente em **ciência da computação matemática de domínio público com décadas de existência**: verificação aleatorizada de identidade polinomial de matrizes (`Freivalds`, `1979` [14]), interpolação polinomial em corpos finitos e decodificação de localizadores de erros (`Reed & Solomon`, `1960` [10]; `Berlekamp & Welch`, `1986` [12]), soma de verificação matricial `ABFT` (`Huang & Abraham`, `1984` [15]), álgebra linear distribuída codificada `MDS` (`Lee et al.`, `2018` [11]), `Lagrange Coded Computing` (`Yu et al.`, `2019` [13]) e microkernels de capacidades formalmente verificados (`seL4`, `Klein et al.`, `2009` [16]). Operar sobre morfismos sem estado limitados por capacidades com verificação de recibos `BLAKE3` e escalonamento energético de Landauer ocupa um domínio matemático ortogonal fundamentado no estado da técnica anterior.

---

<div id="3-thermodynamic-selection-rule-crossover-inequalities-and-the-7-step-policy-compiler" class="anchor-alias" aria-hidden="true"></div>

## 3. Regra de seleção termodinâmica, desigualdades de cruzamento e o compilador de políticas de 7 etapas

<div id="31-landauer-multiple-objective-equations-12-and-three-exact-crossover-inequalities" class="anchor-alias" aria-hidden="true"></div>

### 3.1 Objetivo de Múltiplo de Landauer (`Equações 1-2`) e três desigualdades exatas de cruzamento

Para ranquear esquemas de tolerância a falhas sem heurísticas arbitrárias, todo esquema candidato $s$ que satisfaz o contrato-alvo de falhas/retardatários $(f, S)$ e a fronteira de confidencialidade $\mathcal{C}$ é precificado por seu **Múltiplo de Landauer** adimensional $\Lambda_s$ relativo ao piso termodinâmico de compromisso de bit à temperatura ambiente `CODATA 2022` (`300 K`) ($k_B T_{\text{amb}} \ln 2 = 2.870979\text{ zJ/bit}$) [17]:

$$
\Lambda_s = \frac{E_s}{B \cdot k_B T_{\text{amb}} \ln 2} \tag{1}
$$

onde $B$ denota o número de bits úteis de saída confirmados ao chamador e $E_s$ é a energia total esperada do esquema $s$ dentro de uma única classe homogênea de telemetria (`measured_j`, `reported_j` ou `est_j`). Entre os esquemas válidos $\mathcal{S}_{\text{valid}}(f, S, \mathcal{C})$ que atendem ao teto residual de falhas não detectadas $\varepsilon_{\text{accept}}$ e ao prazo de latência $D$, o esquema ótimo $s^*$ resolve:

$$
s^* = \arg\min_{s \in \mathcal{S}_{\text{valid}}(f, S, \mathcal{C})} \Lambda_s \quad \text{subject to} \quad P_{\text{undetected}}(s) \le \varepsilon_{\text{accept}}, \quad T_{\text{makespan}}(s) \le D \tag{2}
$$

Avaliar a Equação `(2)` produz **três desigualdades fechadas de cruzamento** (`/data/liquid-raid/policy-compiler-and-landauer.json`):

1. **Desigualdade 1: Verificar Primeiro (`Scrub`) domina Paridade Codificada (`RAID 5`) sempre que existe verificação assimétrica barata:**
   $$E_{\text{single}} + (2f + 1)E_{\text{verify}} + p_{\text{fault}} E_{\text{recover}} < \frac{K + 2f}{K} E_{\text{single}} + E_{\text{encode}} + p_{\text{fault}} E_{\text{decode}}$$
   Para `GEMM` $n \times n$ em $n = 4096$, $f = 2$ e $p_{\text{fault}} = 10^{-3}$, $(2f+1) = 5$ checagens de Freivalds custam $\frac{15}{4096} E_{\text{single}} = 0.00366 E_{\text{single}}$ mais $0.002 E_{\text{single}}$ de recuperação esperada = **`1.0057×`**, vencendo `MDS` $K = 8, N = 12$ (`1.503×`) por **`33.1%`** e espelhamento estático de `5` vias (`5.000×`) por **`79.89%`**.
2. **Desigualdade 2: Paridade Codificada (`RAID 5` / `RAID 6` `LCC`) domina Espelho Escalonado (`RAID 1`) quando a verificação exige reavaliação e o grau polinomial $\deg$ é pequeno:**
   $$\frac{(K - 1)\deg + S + 2f + 1}{K} E_{\text{single}} + E_{\text{codec}} < \Bigl(3 + 2\bigl(1 - (1 - p_{\text{fault}})^3\bigr)\Bigr) E_{\text{single}}$$
   Quando nenhum verificador subcúbico existe (por exemplo, fluxos matriz-vetor ou blocos polinomiais multicamadas em que checar a saída equivale à avaliação completa), `MDS` linear ($\deg = 1, S = 0, f = 2 \implies (K+4)/K = 1.50\times\text{-}2.00\times$) e `LCC` quadrático ($\deg = 2, K = 4, f = 2 \implies 11/4 = 2.75\times$) superam `Compare-3 -> 5` (`3.005×`), ao passo que polinômios cúbicos ou superiores ($\deg \ge 3 \implies 14/4 = 3.50\times > 3.005\times$) e desvios não polinomiais cruzam para **`RAID 1` Espelho Escalonado**.
3. **Desigualdade 3: Distribuição `LP` por Capacidades (`RAID 0`) ativa-se unicamente em transbordo de capacidade ou prazos rígidos:**
   $$\text{Stripe to node } i > 1 \iff \bigl(W_{\text{mem}} > M_1\bigr) \;\lor\; \left(\frac{W}{r_1} > D\right), \quad x^* = \arg\min_{x \ge 0} \sum_{i=1}^{m} x_i (e_{\text{comp},i} + e_{\text{move},i}) \;\;\text{s.t.}\;\; \frac{x_i}{r_i} \le D,\; \sum_{i=1}^{m} x_i = W$$
   Como $\sum_i (x_i / W)(e_{\text{comp},i} + e_{\text{move},i}) \ge \min_i e_{\text{comp},i}$, distribuir em enlaces remotos com $e_{\text{move},i} > 0$ **nunca** reduz a energia irrestrita quando o nó $1$ já detém o menor $e_{\text{comp},1}$ e cumpre o prazo $D$.

<div id="32-seven-step-ordered-policy-compiler-contract---energy---latency---supply" class="anchor-alias" aria-hidden="true"></div>

### 3.2 Compilador ordenado de políticas em sete etapas (`Contrato -> Energia -> Latência -> Suprimento`)

O runtime compila cada descritor de kernel `.liq` ou `WAIOS-SLS-ZC1` através de um pipeline lexicográfico determinístico de `7` etapas impondo ordem estrita de prioridade (**`1. Contrato e Capacidades -> 2. Energia -> 3. Latência -> 4. Suprimento`**):

1. **Etapa 1 (`Porta de Contrato / Capacidade`):** Verificar limites explícitos de recursos `seL4` `CapDL` ou `WASI`; recusar imediatamente autoridade ambiente `POSIX` (`admitted = false`).
2. **Etapa 2 (`Porta de Determinismo de Anel Exato`):** Verificar $H_{\text{proc}} = 0$. Kernels de ponto flutuante com deriva de associatividade `ULP` não podem usar votação exata de resumo entre fabricantes e são fixados em execução de arquitetura única ou intervalos ([`/papers/numeric-regime-reconciliation/`](/papers/numeric-regime-reconciliation/)).
3. **Etapa 3 (`Porta de Confidencialidade`):** Se as entradas portam rótulos privados/sensíveis, proibir distribuição externa não confiável; selecionar `Scrub` local em metal sob propriedade (`~1.01×`), a menos que um orçamento explícito de `FHE`/`zkML` ($10^3\text{-}10^5\times$) seja autorizado.
4. **Etapa 4 (`Porta de Linearidade Algébrica e Elegibilidade de Paridade`):** Inspecionar a entropia de desvios da AST e o grau polinomial. Qualquer desvio dependente de dados (`if`, clamp, fluxo de controle por tabela de busca, fusão de tokenizador, passo `SAT`/`LRAT`) força **`parity_eligible = false`**, excluindo `RAID 5` e `RAID 6` incondicionalmente.
5. **Etapa 5 (`Minimização de Energia de Landauer`):** Entre todos os esquemas sobreviventes às Etapas 1-4, escolher $s^*$ minimizando $\Lambda_s$ (`Scrub` $<$ `MDS` $<$ `LCC deg-2` $<$ `Compare-3->5 escalonado` $<$ `Always-5 estático`).
6. **Etapa 6 (`Distribuição LP por Prazo`):** Resolver a Desigualdade 3 (`solve_capability_lp`), acordando nós remotos estritamente em ordem ascendente de $e_{\text{comp},i} + e_{\text{move},i}$ apenas até que $D$ e $M_i$ fechem.
7. **Etapa 7 (`Diversidade de Suprimento Multifabricante e Reserva Quente`):** Atribuir fabricantes de silício distintos (`Apple`, `AMD`, `Intel`, `NVIDIA`, `Qualcomm`) a slots independentes de quórum para que nenhuma errata microarquitetural correlacionada ou choque de suprimento de um único chip comprometa o pool.

---

<div id="4-live-three-vendor-hardware-execution-phase-0-telemetry--phase-1-digests" class="anchor-alias" aria-hidden="true"></div>

## 4. Execução ao vivo em hardware de três fabricantes (Telemetria `Fase 0` e Resumos `Fase 1`)

<div id="41-replacing-tdp--utilization-phase-0-and-fixture-strings-phase-1-on-live-fleet-metal" class="anchor-alias" aria-hidden="true"></div>

### 4.1 Substituindo `TDP × Utilização` (`Fase 0`) e strings de teste (`Fase 1`) no metal da frota ao vivo

Estimativas preliminares anteriores de cluster frequentemente aproximavam energia via `TDP × utilização` e testavam combinadores `#![no_std]` autônomos de quórum no `ucb-silicon` em strings determinísticas de bancada (`"mill-core-step-canonical"`). Para fechar ambas as lacunas simultaneamente:

- **`Fase 0` (Telemetria de contadores de hardware sem root):** No `macOS arm64`, nosso harness transmite telemetria de energia de hardware `IOReport` a `100 ms` sem privilégios root via `macmon pipe` (`chip_power`, `cpu_power`, `gpu_power`, `sys_power` -> `reported_j`). No `Linux x86_64`, lê contadores exatos de microjoules de pacote de hardware antes e depois da execução do kernel a partir de `/sys/class/powercap/intel-rapl:0/energy_uj` junto com telemetria `amdgpu` `/sys/class/hwmon/*/power1_average` a `25 ms` (`reported_j`), limpando todos os artefatos temporários de compilação em `/tmp` ao sair.
- **`Fase 1` (Execução ao vivo `W1`-`W4` de três fabricantes e quórum):** Em `2026-12-03 UTC`, kernels inteiros C11 idênticos (`-O3`, `ARM64 NEON` nativo no `Apple clang 21.0.0` vs. `x86_64 AVX2` no `Ubuntu clang 21.1.8`) executaram ao vivo via `SSH` em três máquinas físicas de três fabricantes de silicio rivais (`/data/liquid-raid/live-cross-vendor-digests.json`):
  1. **Fabricante 1 (`Apple`):** `Mac-Studio-M3-Ultra-256GB.local` (`Darwin 27.2.0 arm64`, **`Apple M3 Ultra`**, `256 GiB` `UMA`).
  2. **Fabricante 2 (`AMD`):** `framework-128gb-0001` (`Linux 7.0.0-44-generic x86_64`, **`AMD Ryzen AI Max+ 395 w/ Radeon 8060S`**, `128 GiB`).
  3. **Fabricante 3 (`Intel`):** `djc-asus-rog` (`Linux 7.0.0-43-generic x86_64`, **`13th Gen Intel Core i9-13900H`**).

| Carga ao vivo (`Fase 1`) | `Apple M3 Ultra` (`arm64` `IOReport` `reported_j`) | `AMD Ryzen AI Max+ 395` (`x86_64` `RAPL` `reported_j`) | `Intel Core i9-13900H` (`x86_64` `RAPL` `reported_j`) | Resumos idênticos ao vivo em 3 fabricantes `BLAKE3` e `SHA-256` (`0` bits de deriva) |
| :--- | :--- | :--- | :--- | :--- |
| **`W1` Borboleta canônica `(3,4,5)`** (`dim = 4096`, `12` camadas, `32 KB`) | **`0.027 ms`** (`0.0028 J` `reported_j`) | `0.095 ms` (`0.0888 J` `reported_j`) | `0.075 ms` (`0.1182 J` `reported_j`) | `BLAKE3`: `bd46d6925ab260c7...` · `SHA-256`: `e9a284015ea76a99...` (**3/3 + Python exato**) |
| **`W1` Borboleta sustentada de `8` ternas** (`dim = 4096`, `25,000` passagens encadeadas) | **`906.69 ms`** (**`99.31 J`**, `3.97 mJ/passagem`) | `5,737.56 ms` (`331.15 J`, `13.25 mJ/passagem`) | `5,509.07 ms` (`307.61 J`, `12.30 mJ/passagem`) | `BLAKE3`: `8211a656f4e2e71d...` · `SHA-256`: `572ddcff86c5ac60...` (**3/3 exato**) |
| **`W2` `GEMM Int8 × Ternária`** (`n = 512`, `160` passagens, `1.05 MB`) | **`360.31 ms`** (**`37.65 J`**, **`0.235 J/GEMM`**) | `2,822.83 ms` (`224.79 J`, `1.405 J/GEMM`) | `3,092.31 ms` (`105.98 J`, `0.662 J/GEMM`) | `BLAKE3`: `b65079d3e187634f...` · `SHA-256`: `97727dd81e7eefdd...` (**3/3 exato**) |
| **`W3` `GEMM Int8 × Ternária` em blocos** (`512 × 4096 × 4096` bloco, `2` passagens, `8.39 MB`) | **`391.41 ms`** (**`37.33 J`**, **`18.66 J/bloco`**) | `2,129.22 ms` (`130.59 J`, `65.30 J/bloco`) | `2,478.74 ms` (`109.73 J`, `54.86 J/bloco`) | `BLAKE3`: `b607557df922a974...` · `SHA-256`: `f15262d9b22491bf...` (**3/3 exato**) |
| **`W4` Decodificação Mill-Core de `64` tokens** (`d = 512`, `vocab = 4096`, `120` fluxos = `7,680` tok) | `8,981.39 ms` (`922.39 J`, `120.1 mJ/tok`) | `5,761.30 ms` (`363.51 J`, `47.3 mJ/tok`) | **`5,167.70 ms`** (**`209.30 J`**, **`27.3 mJ/tok`**) | `BLAKE3`: `18db1da15ca03b7f...` · `SHA-256`: `de87a83f8651ec3a...` (**3/3 exato**, tokens `[8,7,7,0,0,9,8,12...]`) |

Dois resultados empíricos sobressaem imediatamente (`Figura 2`):

1. **Fechamento real de quórum `3-of-4` ($f = 1$) e `3-of-5` ($f = 2$) entre 3 fabricantes (`10,000 / 10,000` ensaios):** Como `Apple`, `AMD` e `Intel` produzem independentemente resumos idênticos de `256` bits em todas as cinco cargas (e `W1` coincide faixa a faixa com uma referência independente em Python puro: `[497, 2661, -3975, 12552, -44752, -1273, -17272, 71496]`), alimentar esses três resumos físicos ao vivo de fabricantes diretamente em `resolve_bft_quorum_4` (`3` fabricantes ao vivo + `1` falha bizantina) e `resolve_bft_quorum_5` (`3` fabricantes ao vivo + `2` falhas bizantinas simultâneas colusivas ou independentes) cura **`10,000 / 10,000` (`100.0%`)** permutações aleatórias de slots enquanto recusa `100%` das divisões `2-of-4` e violações de três falhas `2-of-5`.
2. **Prova ao vivo de que `TOPS` de pico falha entre formatos de carga:** `Apple M3 Ultra` domina cargas `GEMM` vetorizáveis em `SIMD` e borboletas de largura `4096` (`W1`-`W3`) por **`5.4×` a `7.8×` em velocidade de relógio** e **`3.3×` a `6.0×` menor `reported_j`** (`0.235 J` vs. `1.405 J` em `W2`). Contudo, em `W4` (um laço autorregressivo estritamente single-core serial limitado por divisão inteira truncante de `64` bits), núcleos `x86_64` de alto boost (`Intel Core i9-13900H` a **`209.30 J`** e `AMD Ryzen AI Max+ 395` a **`363.51 J`**) vencem o `M3 Ultra` (`922.39 J`, em que manter um pacote `UMA` de `32` núcleos e `256 GB` acordado para uma única thread escalar consome `~102.7 W` de potência de chip) por **`4.41×` e `2.54×` menor `reported_j`**. Somente tabelas ao vivo de `reported_j` / `measured_j` indexadas por carga, nunca `TOPS` de pico, roteiam tanto `W3` quanto `W4` para o seu verdadeiro mínimo energético.

![Figura 2: Recibos de identidade bit a bit em hardware ao vivo de três fabricantes e benchmarks de injeção de falhas H0-H4](/figures/computational-raid/live-cross-vendor-quorum-and-falsifiers.svg)

---

<div id="5-falsifiable-evaluation-h0h4-and-negative-control-10000-trials-each" class="anchor-alias" aria-hidden="true"></div>

## 5. Avaliação falseável: `H0`-`H4` e Controle Negativo (`10,000` ensaios cada)

Cada hipótese em `scripts/liquid-raid/run_computational_raid_experiments.py` (`master_seed = 20261203`, `10,000` ensaios por esquema, replay determinístico verificado via `--verify-replay`) testa uma porta quantitativa concreta:

<div id="51-h0-escalating-mirror-compare-3---escalate-5-vs-always-5" class="anchor-alias" aria-hidden="true"></div>

### 5.1 `H0` Espelho Escalonado (`Compare-3 -> Escalate-5` vs. `Always-5`)

Sob um modelo de ameaça bizantina $f = 2$ em um pool de `5` fabricantes, executar apenas `2` réplicas inicialmente é inseguro contra colusão porque dois nós bizantinos coludidos poderiam concordar em um resumo forjado. Executar **`3` nós de fabricantes independentes (`Compare-3`)** fecha essa brecha por aritmética da casa dos pombos: se no máximo $f = 2$ nós no pool de `5` estão defeituosos, quaisquer `3` nós unânimes contêm pelo menos $3 - 2 = 1$ nó honesto, tornando o acordo unânime de `3` vias exato sem falsa aceitação. Apenas quando o Estágio 1 observa discordância o coordenador acorda os nós `4` e `5` para executar `resolve_bft_quorum_5` (`/data/liquid-raid/h0-escalating-mirror.json`):

- **`SDC` nominal ($p_{\text{fault}} = 10^{-3}$):** Escala em `26 / 10,000` ensaios (`3.0052×` vs. `5.000×` energia homogênea = **`39.90%` de redução**, superando a porta `>= 35%`; e **`72.89%` de redução em `reported_j`** [`1.196 J` vs. `4.413 J`] ao ordenar primeiro os `3` hosts da frota com menor consumo em joules), com **`0 / 10,000` falhas não detectadas**.
- **Ataques bizantinos colusivos hostis $f = 2$ de `5%` + falhas aleatórias $10^{-2}$:** Escala em `765 / 10,000` ensaios, ainda economizando **`36.94%` homogêneo** e **`67.49%` heterogêneo** de energia com **`0 / 10,000` falhas não detectadas**. (Em pools não colusivos $f = 1$, `Compare-2 -> Escalate-3` usa `2.0022` réplicas = **`49.95%` abaixo de `BFT` de `4` vias** e `33.26%` abaixo de `Always-3`.)

<div id="52-h1-coded-parity-mds-coded-integerternary-gemm-over-mathbbf_261-1" class="anchor-alias" aria-hidden="true"></div>

### 5.2 `H1` Paridade Codificada (`GEMM` inteira/ternária codificada `MDS` sobre $\mathbb{F}_{2^{61}-1}$)

Particionar ativações `int8` $A$ em $K$ blocos de linhas e avaliar fragmentos polinomiais $\tilde{A}_s = \sum_{m=0}^{K-1} A_m x_s^m \pmod{2^{61}-1}$ em $N = K + 2f$ trabalhadores ($f = 2$) permite que cada trabalhador compute `1 / K` de uma `GEMM`. No retorno, uma projeção aleatória fresca de coluna $r \in \mathbb{F}_{2^{61}-1}^{n}$ colapsa síndromes matriciais em uma palavra-código Reed-Solomon 1D resolvida via localização de erros de Berlekamp-Welch (`berlekamp_welch_locate_2_errors`) seguida de interpolação exata de Lagrange (`/data/liquid-raid/h1-coded-matmul-mds.json`):

- **`K = 4, N = 8` ($f = 2$ bizantinos ou $2f = 4$ retardatários):** Custa **`2.0020×`** ops de uma única `GEMM` = **`0.4004×` da energia do espelho de `5` vias** (`59.96%` de economia, porta `<= 0.5×` aprovada), recuperando inteiros com sinal exatos em **`10,000 / 10,000`** ensaios bizantinos de localização desconhecida e de apagamento de `4` fragmentos (`0` corrupções não detectadas).
- **`K = 8, N = 12` ($f = 2$ bizantinos ou $2f = 4$ retardatários):** Custa **`1.5029×`** ops de uma única `GEMM` = **`0.3006×` da energia do espelho de `5` vias** (`69.94%` de economia), atingindo novamente **`10,000 / 10,000`** recuperações exatas bit a bit (`0` corrupções não detectadas).

<div id="53-h2-verify-first-secret-seed-freivalds-vs-forged-huangabraham-abft" class="anchor-alias" aria-hidden="true"></div>

### 5.3 `H2` Verificar Primeiro (`Freivalds com semente secreta` vs. `ABFT de Huang-Abraham` forjado)

O `ABFT` clássico de Huang-Abraham [15] verifica somas de linhas e colunas usando um **vetor de pesos fixo e publicamente conhecido** $\mathbf{1} = (1, \dots, 1)^T$. Em `10,000` ensaios adversariais (`/data/liquid-raid/h2-freivalds-verify-first.json`), um atacante injeta perturbações em tabuleiro de xadrez $2 \times 2$ balanceadas ($\Delta_{i_1,j_1} = +\delta, \Delta_{i_1,j_2} = -\delta, \Delta_{i_2,j_1} = -\delta, \Delta_{i_2,j_2} = +\delta$) situadas dentro dos espaços nulos direito e esquerdo de $\mathbf{1}$:

- **`ABFT` de Huang-Abraham com vetor fixo:** Sofre **`10,000 / 10,000` (`100.0%`) falsas aceitações**: toda matriz corrompida passa silenciosamente por ambos os invariantes de soma por linha e coluna.
- **Freivalds com semente secreta pós-compromisso ($2f + 1 = 5$ verificações $\pmod{2^{61}-1}$):** Como $r^{(1)}, \dots, r^{(5)}$ são sorteados de um CSPRNG *após* o trabalhador comprometer $C'$, o adversário tem probabilidade de solidez no máximo $(2^{61}-1)^{-5} = 1.53 \times 10^{-92}$. Freivalds com semente secreta captura **`10,000 / 10,000` (`100.0%`)** das matrizes forjadas (`0` falsas aceitações) a **`1.0057×`** da energia de execução única para $n = 4096$ (`18.768 J` vs. `18.663 J` no `M3 Ultra`, **`79.89%` abaixo de `Always-5`**) e **`1.0313×`** em $n = 512$ (`<< 1.2×` porta).

<div id="54-h3-capability-sized-lp-striping-vs-equal-split-and-mac-ssi-grounding" class="anchor-alias" aria-hidden="true"></div>

### 5.4 `H3` Distribuição `LP` dimensionada por capacidades vs. divisão igualitária e ancoragem no `mac-ssi`

Resolver o `LP` de capacidades sobre taxas medidas `W3` da frota (`Apple M3 Ultra` host local `UltraFusion` a `5.110 blocos/s`, `18.663 J/bloco`; `Apple M5 Max` sobre `TB5` de `10 GB/s` a `3.450 blocos/s`, `21.820 J/bloco` incluindo `0.42 J` de energia de movimentação `TB5`; `AMD Ryzen AI Max+ 395` sobre `USB4` de `30 Gbps` a `0.939 blocos/s`, `66.247 J/bloco` incluindo `0.95 J` de energia de movimentação; `/data/liquid-raid/h3-lp-capability-striping.json`) demonstra ambas as metades da Desigualdade 3:

1. **Prazo folgado ($W = 100$ blocos, $D = 25.0\text{ s} \ge 19.57\text{ s}$):** O `LP` atribui **`100.0%` ao `M3 Ultra` e `0.0%` a nós remotos** (`1,866.3 J`), explicando quantitativamente por que o `ssi serve` do `mac-ssi` caiu de **`40 tok/s` (`1` nó `M3 Ultra`)** para **`22 tok/s` (`3` nós `ggml-rpc`)** quando `Super-120B-Q3` (`~66 GB`) já cabia dentro do conjunto de trabalho Metal de `~238 GB` de um único Studio de `256 GB`.
2. **Prazo rígido ($W = 100$ blocos, $D = 14.0\text{ s} < 19.57\text{ s}$):** A execução em nó único não consegue cumprir $D$. A divisão ingênua `Equal-Split` (`33.33` blocos cada) trava atrás do nó mais lento (`35.49 s` de makespan = **`2.818 blocos/s`**, perdendo o `SLA` de `14.0 s`!) enquanto queima `3,557.7 J`. O `LP` por capacidades atribui `71.54` blocos ao `M3 Ultra`, `28.46` blocos ao `M5 Max` (`TB5`) e `0.0` ao nó `USB4`, cumprindo $D = 14.0\text{ s}$ exatamente (**`7.143 blocos/s` = `2.535×` mais rápido que o limite mínimo da divisão igualitária**) a **`1,956.1 J` (`45.02%` de redução energética**, e **`44.83%` de economia média** em `10,000` prazos rígidos aleatorizados, bem acima da porta `> 15%`).

<div id="55-h4-15-single-chip-swap-shield-and-10000-trial-branchy-negative-control" class="anchor-alias" aria-hidden="true"></div>

### 5.5 `H4` Escudo de troca de chip único `1.5×` e Controle Negativo ramificado de `10,000` ensaios

- **`H4` (Escudo de perturbação da frota `1 + 0.5/N`, `/data/liquid-raid/h4-chip-swap-shield.json`):** Submeter `1` nó a uma aceleração geracional de `1.5×` ou substituição por estrangulamento/suprimento de `1/1.5×` (`0.667×`) faz oscilar uma arquitetura de chip único ($N = 1$) em **`+50.00%` / `-33.33%`** (oscilação `>= 30%`). Em um pool Liquid RAID de $N$ nós distribuído por capacidades, a capacidade da frota obedece a $1 + (\alpha - 1)/N$: **`+16.67%` / `-11.11%` em $N = 3$** e **`+10.00%` / `-6.67%` em $N = 5$**, com **`10,000 / 10,000` (`100.0%`) de invariância exata do resumo `BLAKE3` dourado**. Mesmo o ganho projetado do `Apple M6` de `~10%-12%` `1T` e `~21%-27%` `MT` sobre `M5` desloca um pool de `5` nós em apenas `+4.2%-5.4%`, neutralizando o resgate por atualização de um único fornecedor.
- **Controle Negativo (`Exclusão de paridade de kernels ramificados`):** Testando `10,000` kernels ramificados não lineales (`json_wai2_strict_parser`, `sel4_capdl_commit_gate`, `bpe_branch_tokenizer`, `rup_lrat_clause_checker`, `conditional_cinder_rollback`), a Etapa 4 do compilador de políticas define **`parity_eligible = false` em `10,000 / 10,000` (`100.0%`)** (`0` roteamentos errados), enquanto forçar paridade linear $g(x_1 + x_2) \stackrel{?}{=} g(x_1) + g(x_2)$ sobre operadores com ramificação por partes falha **`10,000 / 10,000` (`100.0%`)** checagens algébricas.
- **Checagem diferencial de especificação em sala limpa e sonda de aliasing de telemetria em rajadas:** Estender a Seção 5 com duas sondas estruturais de falseamento confirma tanto o que a votação em tempo de execução captura quanto o que ela não consegue capturar: (1) um oráculo independente de referência em sala limpa em Python/C89 (`2,000 / 2,000` correspondências `Freivalds` + `LCC` `K=4,N=8`) pareado com bugs injetados em nível de especificação de Knight e Leveson [28] (`3,000` ensaios) prova que a votação em runtime `N=3` perde **`3,000 / 3,000` (`100%`)** bugs de modo comum de especificação compartilhada (por exemplo, limites deslocados por um ou clamps silenciosos `i32`), enquanto a verificação diferencial `Spec ⊥ Impl` captura **`3,000 / 3,000` (`100%`)** ([`/data/liquid-raid/cleanroom-nversion-check.json`](/data/liquid-raid/cleanroom-nversion-check.json)); e (2) simular uma onda quadrada de computação em rajadas de `2 ms` `120 W` / `18 ms` `15 W` (`255.0 J` de energia verdadeira) prova que o polling a `10-50 Hz` (estilo `nvidia-smi`, Yang, Adamek & Armour [29]; `MLPerf Power` [30]; `Hawkeye` [31]; `Gupta et al.` [32]; `Schöne et al.` [33]) sofre até **`370.59%` de erro de aliasing**, ao passo que acumuladores integrais `reported_j` permanecem dentro de **`0.0016%`** e shunts de hardware a `10 kHz` dentro de **`0.0%`** ([`/data/liquid-raid/sampling-interval-aliasing-probe.json`](/data/liquid-raid/sampling-interval-aliasing-probe.json)).

![Figura 3: Seleção de esquemas por Múltiplo de Landauer, compilador ordenado de políticas de 7 etapas e rubrica de aquisição pós-TOPS](/figures/computational-raid/landauer-policy-compiler-and-procurement.svg)

---

<div id="6-post-tops-hardware-procurement-rubric-and-2026-frontier-landscape" class="anchor-alias" aria-hidden="true"></div>

## 6. Rubrica de aquisição de hardware pós-TOPS e panorama de fronteira em 2026

<div id="61-replacing-peak-tops-with-a-five-axis-procurement-rubric" class="anchor-alias" aria-hidden="true"></div>

### 6.1 Substituindo `TOPS` de pico por uma rubrica de aquisição de cinco eixos

`TOPS` de pico omite residência em memória, penhascos de interconexão, custo de verificação e potência ociosa do pacote. O RAID computacional substitui `TOPS` de pico por cinco coordenadas mensuráveis de aquisição (`Figura 3`):

1. **Joules verificados por tarefa ($J_{\text{verified}}$ por classe de carga):** Medir `measured_j` ou `reported_j` incluindo verificação Freivalds/MDS/quórum tanto em blocos densos (`W3`) quanto em controle serial (`W4`).
2. **Dólares por conjunto de trabalho utilizável do acelerador (`$ / Working-Set GB`):** Como `plan_shards` do `mac-ssi` provou em hardware, o macOS Metal limita conjuntos de trabalho utilizáveis de buffer de GPU a `75%-93%` da `RAM` física menos margem de `KV` e scratch. A aquisição deve precificar **gigabytes utilizáveis sem `OOM`**, nunca `RAM` nominal de etiqueta, e impor aritmética exata: um **`Apple M5 Ultra` Mac Studio com `512 GB` (`$22,299`, `Reportado por empresa`)** iguala a memória bruta de **`8` Mac minis `M5 Pro` de `64 GB` (`8 × 64 GB = 512 GB`; ao passo que `5 × 64 GB = 320 GB`, não `512 GB`)**, evitando ainda `7` penhascos externos `TB5` de `250×` de largura de banda sempre que um modelo `350B-450B` couber dentro de um único pacote `UltraFusion` de `512 GB`!
3. **Razão de largura de banda pacote-para-malha e energia de movimentação ($B_{\text{pkg}} / B_{\text{link}}, e_{\text{move}}$):** Contrastar `2.5 TB/s` no pacote do `UltraFusion` contra `10 GB/s` em `TB5` direto (`hop_limit = 1` para `RDMA`, zero hubs) e pools ópticos de memória em escala de rack como o **pool fotônico de memória `CXL` de `16 TB` da `Marvell` / `Penguin Solutions` no `SC26`** (`Reportado por empresa`).
4. **Telemetria sem root e vazão inteira em anel exato:** Exigir trilhos acessíveis `IOReport`, `RAPL` ou `INA238` ao lado de pipelines rápidos `int8`/`int32`/`int64` livres de não associatividade `FMA` em ponto flutuante.
5. **Independência de falhas entre fabricantes (`>= 3` fabricantes distintos de silício):** Nunca preencher todos os slots de um quórum `RAID 1` ou `RAID 5` a partir de uma única fundição, microarquitetura ou backend de compilador.

<div id="62-situating-computational-raid-against-20242026-research-and-silicon-milestones" class="anchor-alias" aria-hidden="true"></div>

### 6.2 Situando o RAID computacional diante dos marcos de pesquisa e silício de 2024-2026

| Benchmark / Sistema 2024-2026 | Métrica primária e classe de divulgação | Relação estrutural com o RAID computacional |
| :--- | :--- | :--- |
| **`Taalas HC1` (aquisição pela `AMD` por `$2.9B`, 17 nov 2026)** [18] | `53B` transistores, retículo `815 mm²`, pesos máscara-`ROM` de `3/6` bits, `2.5 kW/servidor` (`Reportado por empresa`; números informais de `200 W/chip` permanecem **não verificados**) | Prova o limite físico da especialização sem busca de pesos (`~17,000 tok/s`), mas sacrifica **toda fluidez** (qualquer edição de peso exige novas máscaras de wafer); Liquid Mill Cores + `RAID` capturam especialização em tempo de execução sobre silício de propósito geral sob propriedade do usuário |
| **`HeteroMosaic`** (`UIUC-ChenLab`, `MICRO 2026`) [19] | Modelagem arquitetural de limite superior de mosaicos heterogêneos de aceleradores (`Literatura / Reportado`) | Estabelece tetos teóricos de escalonamento heterogêneo em simulação; o RAID computacional acrescenta resumos físicos ao vivo $H_{\text{proc}} = 0$ entre fabricantes, penalidades de movimentação `TB5`/`USB4` e recuperação bizantina |
| **`EPFL uBFT`** (`ASPLOS 2023`) [20] e **`Chop Chop`** (`OSDI 2024`) [21] | `uBFT`: replicação de máquina de estados BFT com latência de cauda `RDMA` de **`~10 µs`**; `Chop Chop`: ordenação atômica BFT de **`43.6M msg/s`** a **`3.6 s`** de latência de lote (`Literatura / Reportado`) | Resolvem **consenso/ordenação de mensagens** em polos opostos de latência vs. vazão, mas ainda exigem que réplicas executem transições de estado `2f + 1` vezes; `RAID 5` (`MDS`) e `Scrub` (`Freivalds`) reduzem a *execução computacional* de `5×` para `1.006×-1.503×` |
| **`Contagion`** (`DISC 2019`) [22] | Acordo bizantino probabilístico sem líder em **`O(log N)`** amostras de mensagens sem travas globais determinísticas (`Literatura / Reportado`) | Complementa a disseminação em semirreticulado `CALM` ao escalar o gossip de recibos `Compare-3 -> 5` para grandes pools de pares sem gargalos de coordenador |
| **`ParaVerser`** (`2025`) [23] e **`MEEK`** (`DAC 2025`) [24] | Checagem de execução multinúcleo/heterogênea em nível de núcleo (`MEEK`) e verificação diversa paralela (`ParaVerser`) contra `SDC` de silício (`Literatura / Reportado`) | Capturam `SDC` intrachip via núcleos verificadores locais; o RAID computacional eleva a verificação através de fabricantes de chips independentes (`Apple + AMD + Intel`) e códigos algébricos `GF(2^{61}-1)` |
| **`CENTAUR`** (`IEEE A-SSCC 2025`) [25] e **`Occamy`** (`ETH Zürich`, `2024-2025`) [26] | `CENTAUR`: macro `CIM` de precisão mista de **`38.5 TFLOPS/W`**; `Occamy`: **`432` núcleos `RV32G`** de chiplet duplo + `HBM2e` (`Literatura / Reportado`) | Chiplets de computação de $\Lambda_s$ ultrabaixo de próxima geração e manycores abertos `RISC-V` encaixam-se diretamente nas Etapas 5 e 7 do compilador de políticas do RAID computacional sem reescrever contratos `.liq` |

---

<div id="7-pre-registered-falsifiers-craid-f0craid-f6-and-reproducible-manifest" class="anchor-alias" aria-hidden="true"></div>

## 7. Falseadores pré-registrados (`CRAID-F0`-`CRAID-F6`) e manifesto reproduzível

Todos os `7` falseadores pré-registrados e `11` artefatos JSON endereçados por conteúdo sob `/data/liquid-raid/` reproduzem-se de forma idêntica bit a bit via `python3 scripts/liquid-raid/run_computational_raid_experiments.py --verify-replay` (`REPLAY_OK: 11/11`, manifesto `sha256: b2d976cf9ce3a85f4e3456f76c1e3efc95311bbb6e9b22ebae5bde828e713041`):

| ID do falseador | Hipótese e porta concreta de refutação | Resultado medido (`10,000` ensaios / Hardware ao vivo) | Veredito |
| :--- | :--- | :--- | :--- |
| **`CRAID-F0`** | A execução ao vivo `W1`-`W4` em `Apple ARM64`, `AMD Zen 5` e `Intel x86_64` deve coincidir em `0` bits (`SHA-256` e `BLAKE3`) e curar `10,000 / 10,000` quóruns `3-of-4` e `3-of-5` de resumos ao vivo | `5 / 5` cargas ao vivo exatas bit a bit em `3` fabricantes + ref Python; `10,000 / 10,000` curas `BFT`; `reported_j` de `IOReport` e `RAPL` capturado | `PASS` |
| **`CRAID-F1`** | `H0` `Compare-3 -> Escalate-5` deve cortar a energia de `Always-5` em `>= 35%` com `0 / 10,000` falhas não detectadas sob colusão $f \le 2$ | Redução de **`39.90%` homogêneo** e **`72.89%` ordenado por joules** ($p = 10^{-3}$); `36.94%` sob colusão ativa de `5%`; `0 / 10,000` perdidos | `PASS` |
| **`CRAID-F2`** | `H1` `GEMM` codificada `MDS` ($K=4,N=8$ e $K=8,N=12$) deve executar a `<= 0.5×` da energia do espelho de `5` vias com `0 / 10,000` corrupções perdidas | **`0.4004×`** ($K=4,N=8$) e **`0.3006×`** ($K=8,N=12$) do espelho de `5` vias; **`0 / 10,000`** falhas bizantinas ou de `4` apagamentos | `PASS` |
| **`CRAID-F3`** | `H2` matrizes forjadas no espaço nulo devem enganar `ABFT` de vetor fixo enquanto Freivalds com semente secreta $2f+1$ captura `10,000 / 10,000` a `< 1.2×` de energia | `ABFT` fixo: **`10,000 / 10,000` falsas aceitações (`100%`)**; Freivalds secreto: **`10,000 / 10,000` capturadas** a **`1.0057×`** ($n=4096$) / **`1.0313×`** ($n=512$) | `PASS` |
| **`CRAID-F4`** | `H3` `LP` por capacidades deve atribuir `0` faixas remotas sob $D$ folgado e vencer divisão igualitária por `> 15%` de energia + maior vazão sob $D$ rígido | `0%` remoto sob $D$ folgado (diagnosticando `mac-ssi` `40 -> 22 tok/s`); **`45.02%` corte de energia** (`44.83%` média na varredura `10k`) e **`2.535×` vazão** sobre divisão igualitária | `PASS` |
| **`CRAID-F5`** | `H4` troca de chip `1.5×` / `0.667×` deve oscilar $N=1$ em `>= 30%` enquanto limita $N=3, 5$ a $1 + (\alpha - 1)/N$ com `100%` de invariância de resumo | $N=1$: `+50.0% / -33.3%`; $N=3$: **`+16.67% / -11.11%`**; $N=5$: **`+10.00% / -6.67%`**; **`10,000 / 10,000` `BLAKE3` exato** | `PASS` |
| **`CRAID-F6`** | Controle Negativo: compilador de `7` etapas deve rotear `10,000 / 10,000` kernels ramificados de parser/confirmação para `parity_eligible = false` | **`0 / 10,000` roteamentos errados** (`100%` `parity_eligible = false`); paridade linear forçada falhou `10,000 / 10,000` checagens algébricas | `PASS` |

| Caminho do artefato (`/data/liquid-raid/`) | Tamanho (`B`) | Prefijo `SHA-256` | Conteúdos científicos e de hardware |
| :--- | :--- | :--- | :--- |
| [`/data/liquid-raid/live-cross-vendor-digests.json`](/data/liquid-raid/live-cross-vendor-digests.json) | `16,285` | `25f9f065b9b77afc...` | Recibos de hardware ao vivo via `SSH` (`Apple M3 Ultra`, `AMD Ryzen AI Max+ 395`, `Intel Core i9-13900H`), `reported_j` `IOReport`/`RAPL`, quóruns `3-of-4` e `3-of-5` de `10,000` ensaios |
| [`/data/liquid-raid/h0-escalating-mirror.json`](/data/liquid-raid/h0-escalating-mirror.json) | `2,469` | `f3218a9a963ad503...` | `H0` `Compare-3 -> Escalate-5` vs. `Always-5` (`39.90%` economia homo / `72.89%` hetero, `0 / 10,000` perdidos) |
| [`/data/liquid-raid/h1-coded-matmul-mds.json`](/data/liquid-raid/h1-coded-matmul-mds.json) | `1,633` | `a32a8c9c6f12880b...` | `H1` `GEMM` codificada `MDS` de Reed-Solomon sobre $\mathbb{F}_{2^{61}-1}$ (`0.3006×` e `0.4004×` de `5` vias, Berlekamp-Welch `10,000 / 10,000`) |
| [`/data/liquid-raid/h2-freivalds-verify-first.json`](/data/liquid-raid/h2-freivalds-verify-first.json) | `1,074` | `757719cf0f02eb46...` | `H2` `10,000` matrizes forjadas no espaço nulo (`100%` falha `ABFT` fixo vs. `100%` captura Freivalds com semente secreta a `1.0057×`) |
| [`/data/liquid-raid/h3-lp-capability-striping.json`](/data/liquid-raid/h3-lp-capability-striping.json) | `2,946` | `57c59402349ee3cf...` | `H3` solucionador `LP` de capacidades, energia de movimentação `TB5`/`USB4`, diagnóstico `mac-ssi` `40 -> 22 tok/s`, `10,000` ensaios com prazo rígido |
| [`/data/liquid-raid/h4-chip-swap-shield.json`](/data/liquid-raid/h4-chip-swap-shield.json) | `1,932` | `c84507a1f1d33120...` | `H4` varredura de perturbação de chip único `1.5×` e `1/1.5×` em $N = 1, 3, 5$ (`100%` invariância de resumo dourado) |
| [`/data/liquid-raid/policy-compiler-and-landauer.json`](/data/liquid-raid/policy-compiler-and-landauer.json) | `3,214` | `48dc7747ca9b1227...` | Múltiplos de Landauer a `300 K` $\Lambda_s$, `3` desigualdades de cruzamento, compilador de `7` etapas e Controle Negativo ramificado de `10,000` ensaios |
| [`/data/liquid-raid/cleanroom-nversion-check.json`](/data/liquid-raid/cleanroom-nversion-check.json) | - | Registrado no manifesto | Checagem oráculo em sala limpa de `2,000` ensaios + prova `Spec ⊥ Impl` de modo comum Knight & Leveson de `3,000` ensaios |
| [`/data/liquid-raid/sampling-interval-aliasing-probe.json`](/data/liquid-raid/sampling-interval-aliasing-probe.json) | - | Registrado no manifesto | Aliasing `2 ms` `120 W` / `18 ms` `15 W` (`370.59%` polling grosso vs. `0.0016%` contador integral) |
| [`/data/liquid-raid/falsifier-report-craid.json`](/data/liquid-raid/falsifier-report-craid.json) | `3,189` | `881454e59bdf442f...` | Livro-razão mestre de vereditos de verificação `CRAID-F0`-`CRAID-F6` (`7 / 7 PASS`) |
| [`/data/liquid-raid/manifest.json`](/data/liquid-raid/manifest.json) | - | `b2d976cf9ce3a85f...` | Manifesto endereçado por conteúdo `SHA-256` e `BLAKE3` em todos os `10` artefatos de dados |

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
  <li>M. J. Litzkow, M. Livny, and M. W. Mutka, "Condor-A hunter of idle workstations," in <i>Proceedings of the 8th International Conference on Distributed Computing Systems (ICDCS)</i>, pp. 104-111, 1988. doi:<a href="https://doi.org/10.1109/DCS.1988.12507">10.1109/DCS.1988.12507</a></li>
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
