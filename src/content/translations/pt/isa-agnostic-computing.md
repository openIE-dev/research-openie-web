---
title: "Computação Agnóstica à ISA Além do Duopólio x86 e Arm: Invariância Bit a Bit em Onze Arquiteturas entre Ordem de Bytes, Largura de Palavra e Malhas Vetoriais Abertas"
deck: "Examinando por que o aprisionamento em bibliotecas matemáticas de fabricantes e as premissas implícitas de C++ sobre ponteiros e ordem de bytes sustentam o duopólio de arquiteturas do conjunto de instruções (ISA) de processadores, e demonstrando invariância criptográfica de saída de zero bits em onze arquiteturas de 32 bits, 64 bits, little-endian e big-endian ao longo da metade inferior de uma ampulheta universal da computação."
lang: "pt"
source: "isa-agnostic-computing"
complete: true
---

<div id="isa-agnostic-computing-beyond-the-x86-and-arm-duopoly-eleven-architecture-bit-invariance-across-endianness-word-width-and-open-vector-fabrics" class="anchor-alias" aria-hidden="true"></div>

*Revisão e1f71e37, 1 de dezembro de 2026. Pontes interativas: [Hardware Constellation](/hardware-constellation/) · [Language Constellation](/constellation/). Dados e código: [research.openie.dev/data/](/data/).*

> **Corrigido em 8 de dezembro de 2026.** Um valor de energia que este artigo dá para `Apple M3 Ultra` é a estimativa do sistema operacional da energia da unidade central de processamento (CPU) de um único processo e não cobre mais nada. Os valores que não se sustentam assim estão marcados como retirados.

<div id="abstract" class="anchor-alias" aria-hidden="true"></div>

## Resumo

Por mais de duas décadas, a computação de propósito geral e acelerada consolidou-se em torno de dois ecossistemas dominantes de arquitetura do conjunto de instruções (`ISA`): `x86_64` em estações de trabalho e servidores Advanced Micro Devices (`AMD`) e `Intel`, e `AArch64` (`Arm`) em processadores móveis, de notebooks e nativos em nuvem, ao lado de pilhas de software de unidades de processamento gráfico (`GPU`) de fabricante único. A sabedoria convencional atribui a lenta adoção de arquiteturas de padrão aberto (`RISC-V`, `OpenPOWER`, `OpenSPARC`), soberanas concebidas do zero (`LoongArch64`), em malha espacial de blocos (`Tensix`, `Maverick-2`, projetos de unidade de processamento de linguagem (`LPU`) e motor em escala de wafer (`WSE`)) e de processamento em memória de acesso aleatório dinâmico (`DRAM-PIM`) unicamente à maturidade do silício. A auditoria de tempos de execução de produção em aprendizado de máquina, bancos de dados e sistemas revela uma causa estrutural mais aguda: **uma barreira artificial de software criada por bibliotecas de ponto flutuante não fixadas de fabricantes (`CUDA`, `oneDNN`, `Accelerate`) e por premissas implícitas em `C`/`C++` de largura de ponteiro de `64` bits e leiaute de memória little-endian (`LSB`)**. Sempre que habilitar um novo processador exige portar milhões de linhas de kernels matemáticos ajustados em assembly e depurar desvios silenciosos de serialização entre ordens de bytes ou de redução, o silício desafiante permanece bloqueado no Dia 0 independentemente de sua eficiência energética física.

Este artigo examina as **cinco ondas globais de hardware** que desafiam o duopólio `x86` e `Arm` em `2025-2026` e avalia o tempo de execução determinístico `waiOS` + `JouleDB` (`#![no_std]`, `#![forbid(unsafe_code)]`) ao longo de uma **bateria de binários compilados em onze arquiteturas** (`waiOS-H32`). Abrangendo três hosts físicos (`Apple M3 Ultra` `Mach-O 64b arm64`, `AMD Zen 5` Executable and Linkable Format (`ELF`) `64b LSB x86-64` e `NVIDIA` (arquitetura `Blackwell`) `Jetson Thor` `ELF 64b LSB aarch64`) e oito alvos `ELF` compilados para `ISA`s externas (`RISC-V` de `64` bits (`RV64`) emitindo **`632` instruções nativas de vetor e manipulação de bits do Application Profile 2023 (`RVA23`) Vector Extension (`RVV`) `1.0` + `Zbb`**, `LoongArch64` Loongson Extension (`LSX`) de instrução única e múltiplos dados (`SIMD`) de `128` bits, `OpenPOWER` little-endian (`LE`), `OpenPOWER` big-endian (`BE`), International Business Machines (`IBM`) `Z s390x BE` big-endian, Scalable Processor Architecture (`SPARC`) `V9 BE` big-endian, `x86 i686` de `32` bits e `Arm ARMv7` de `32` bits), cada alvo sela **exatamente o mesmo resumo de raiz de Merkle em hash criptográfico de `256` bits (`BLAKE3`) e Secure Hash Algorithm (`SHA-256`)**: `840d67d0abe05af8ed3e958e70508de0a59c858a6b2f2bfe8c32e2652d18956d` (`0` bits de deriva de saída através de inferência neural `Block64-QAT` `Q24`, decodificação de reticulado de Gosset `E8`, contêineres Weight Synapse (`JSYN-v1`), recuperação associativa `BinaryHV` de `10,000` dimensões e assinaturas `Ed25519`). Situada sob [`/constellation/`](/constellation/) (`270` gramáticas de superfície verificadas mapeadas em `131` construções universais acima), a invariância de hardware em `11` `ISA`s + `14` malhas completa uma **Ampulheta Universal da Computação** na qual qualquer linguagem de programação é rebaixada deterministicamente sobre qualquer substrato biestável ou físico sem aprisionamento a fabricantes.

**Em palavras simples**

1. Novos chips de computador de código aberto e especializados (`RISC-V`, `OpenPOWER`, `LoongArch`, processadores em memória `DRAM` e arranjos espaciais de fluxo de dados) enfrentam dificuldades para avançar não apenas porque projetar chips é difícil, mas porque o software dominante de inteligência artificial (`AI`) e de sistemas pressupõe silenciosamente leiautes de chips `Intel`/`AMD` ou `Arm`, ponteiros de `64` bits, ordem de bytes little-endian e bibliotecas matemáticas específicas de cada fabricante.
2. Ao escrever o substrato central de computação e banco de dados (`waiOS` + `JouleDB`) em Rust `#![no_std]` seguro em memória usando enquadramento explícito de ordem de bytes de rede e anéis algébricos exatos (`Q24`, reticulados `E8`, hipervetores de `10,000` bits e `Ring R8`), qualquer chip capaz de somar, deslocar bits, calcular OU exclusivo (`XOR`) e contar bits executa toda a pilha no Dia 0 com zero portabilidade manual em assembly.
3. Compilados e executados em **onze alvos distintos de processador**, cobrindo palavras de `32` bits e `64` bits, ordens de bytes tanto little-endian quanto big-endian (`s390x`, `SPARC V9`, `OpenPOWER BE`) e instruções vetoriais abertas `RISC-V RVA23`, todos os onze alvos produzem **exatamente o mesmo hash criptográfico de `256` bits (`840d67d0...956d`)**, chegando até a capturar um defeito oculto de ponto flutuante dentro de um emulador antigo de mainframe enquanto a cadeia de processamento inteira permaneceu `100%` exata.

<div id="terms-and-evidence-labels" class="anchor-alias" aria-hidden="true"></div>

## Termos e rótulos de evidência

<ul id="terms">
<li>ISA, CPU, GPU, NPU, TPU, LPU, RDU, DPU, QPU, SNN, MCU, FPGA, CGRA, ASIC, VLIW, OoO, IPC, ROB: arquitetura do conjunto de instruções, unidade central de processamento, unidade de processamento gráfico, unidade de processamento neural, unidade de processamento tensorial, unidade de processamento de linguagem, unidade reconfigurável de fluxo de dados, unidade de processamento de dados (ou unidade de processamento em DRAM da `UPMEM` onde indicado), unidade de processamento quântico, rede neural de disparos, unidade microcontroladora, arranjo de portas programável em campo, arranjo reconfigurável de granularidade grossa, circuito integrado de aplicação específica, palavra de instrução muito longa, execução fora de ordem, instruções por ciclo e buffer de reordenação</li>
<li>LSB, MSB, LE, BE, ELF, EABI5, ABI, IEEE, ULP, TCG, QEMU, BMC, NDA, OSS, OSL, ESA: byte menos significativo primeiro (little-endian), byte mais significativo primeiro (big-endian), little-endian, big-endian, Executable and Linkable Format (`ELF32`, `ELF64`), Embedded Application Binary Interface versão 5, interface binária de aplicação, Institute of Electrical and Electronics Engineers (`IEEE-754`), unidade na última posição, Tiny Code Generator, Quick Emulator, controlador de gerenciamento da placa-base, acordo de confidencialidade, software de código aberto, Open Source Lab (Oregon State University) e Agência Espacial Europeia</li>
<li>RV64, RV64GC, RVA23, RVV, RVM, LA64, LSX, LASX, LBT, SW64, E2K, VSX, MMA, VIS, AVX, SSE, NEON, SVE2, SME2, AMX: RISC-V de 64 bits, perfil RISC-V comprimido de propósito geral, RISC-V Application Profile 2023 (`RVA23`), extensão vetorial RISC-V (`RVV 1.0`), extensão matricial RISC-V, LoongArch de 64 bits, extensões SIMD Loongson de `128` bits e `256` bits, Loongson Binary Translation, arquitetura Sunway de 64 bits, arquitetura VLIW Elbrus 2000, OpenPOWER Vector Scalar Extension, Matrix-Multiply Assist, SPARC Visual Instruction Set, Advanced Vector Extensions, Streaming SIMD Extensions, Arm Advanced SIMD, Scalable Vector Extension 2, Scalable Matrix Extension 2 e Advanced Matrix Extensions</li>
<li>PIM, DRAM, SRAM, MRAM, WRAM, HBM, DDR4, DIMM, PCIe, NoC, CFU, RTL, VHDL, ICA, TSU, TOPS: processamento em memória, memória dinâmica de acesso aleatório, memória estática de acesso aleatório, memória de acesso aleatório magnetorresistiva, working RAM (`UPMEM`), High Bandwidth Memory, DRAM síncrona Double Data Rate 4, módulo duplo de memória em linha, Peripheral Component Interconnect Express, rede em chip, Custom Function Unit (extensão estreitamente acoplada de núcleo em `FPGA`), nível de transferência entre registradores, VHSIC Hardware Description Language, Intelligent Compute Architecture (`NextSilicon`), Thermodynamic Sampling Unit (`Extropic`) e tera-operações por segundo</li>
<li>WAIOS, RCE, JSYN, LUT, LUT6, QAT, BPW, Q24, HV, R0, R1, R2, R3, R4, R5, R6, R7, R8, XOR, POPCNT: Hardware-Invariant Operating Substrate (`waiOS`), Reality Code Engine, formato Weight Synapse do `JouleDB` (`JSYN-v1`), tabela de consulta (`JouleBit-LUT6`), treinamento ciente de quantização (`Block64-QAT`), bits por peso, anel de ponto fixo 40.24 com sinal, hipervetor (`BinaryHV`), anéis algébricos/físicos canônicos do `waiOS` (`R0` a `R8`), OU exclusivo e contagem populacional de bits</li>
<li>BLAKE3, SHA, XNU, AMU, RAPL, TI, INA238, DC, CUDA, LLVM, VLA, VLEN, SYCL, HIP, TVM, MLIR, CIRCT, IREE, EDA, FRAM, CRC, GF, FIPS, C, ISA-F1: hash criptográfico `BLAKE3` de 256 bits, Secure Hash Algorithm (`SHA-256`), kernel híbrido do macOS (`XNU`), contadores de energia Apple Activity Monitor Unit, contadores de energia no chip Running Average Power Limit, Texas Instruments (monitor de potência de barramento CC `INA238`), corrente contínua, Compute Unified Device Architecture, infraestrutura de compiladores Low Level Virtual Machine, agnóstico ao comprimento vetorial, comprimento em bits do registrador vetorial de hardware (`VLEN`), camada Khronos de programação heterogênea em C++ (`SYCL`), Heterogeneous-Compute Interface for Portability, Tensor Virtual Machine (`Apache TVM`), Multi-Level Intermediate Representation, Circuit IR Compilers and Tools, Intermediate Representation Execution Environment (`MLIR-IREE`), automação de projeto eletrônico, RAM ferroelétrica, verificação cíclica de redundância, corpo de Galois (`GF(2^255 - 19)`), Federal Information Processing Standards (`FIPS 180-4`), linguagem de programação C e prefixo dos falsificadores do estudo agnóstico à `ISA` (`ISA-F1` a `ISA-F5`)</li>
<li>RV64IM, RV32IMAC, ARM64, SVE, TMUL, POWER, POWER10, SPARC, LEON, LEON4, GR740, CVA6, XCK26, KV260, XC7A100T, XC7A200T, QCM6490, DK, E7, EM, RV1, ROMA, ITX: perfis RISC-V de 64 bits e 32 bits (`RV64IM`, `RV32IMAC`), Arm de 64 bits (`ARM64`), Scalable Vector Extension, Tile Matrix Multiply (`Intel AMX TMUL`), arquitetura de servidores IBM `POWER` / `POWER10`, Scalable Processor Architecture (`SPARC V9`, `LEON` / `LEON4` / `GR740` tolerantes à radiação), núcleo RISC-V de classe de aplicação `CVA6` da ETH Zürich, FPGAs Xilinx `Kria KV260` (`XCK26`) e `Artix-7` (`XC7A100T` / `XC7A200T`), Qualcomm `QCM6490`, Alif Ensemble `DK-E7`, servidor RISC-V bare-metal Scaleway `EM-RV1`, DeepComputing `DC-ROMA III` e formato de placa-mãe Mini-`ITX`</li>
<li>AMD, NVIDIA, AGX, IBM, SK, ETH, UCB, DARE, TT, ANT, WSE, AI, HPC, SDK, TCB, PD, DSP, HVX, WGSL, SPIR, PTX, DPC, BLAS, RNS, INT8, INT4, BF16, FP16, FP32, FMA, CMOS, DFF, PE, ZKP, TEE, KV, WLIQKV01, PMIC, GGUF, WASM, KB, MB, GB, TB: Advanced Micro Devices, computação acelerada NVIDIA (`Jetson AGX`), International Business Machines, `SK Hynix`, Instituto Federal de Tecnologia de Zurique (`ETH`), University of California Berkeley (etiqueta de máquina `UCB` no `ELF`), European High-Performance Computing Digital Autonomy with RISC-V in Europe (`DARE`), Tenstorrent (`TT-Metalium`), processadores fotônicos `Q.ANT`, Cerebras Wafer-Scale Engine (`WSE-3`), inteligência artificial, computação de alto desempenho, kit de desenvolvimento de software, base computacional confiável, domínio de proteção do `seL4`, processador digital de sinais, Hexagon Vector Extensions, WebGPU Shading Language, Standard Portable Intermediate Representation (`SPIR-V`), Parallel Thread Execution, Data Parallel C++ (`DPC++`), Basic Linear Algebra Subprograms, sistema numérico residual, inteiros de 8 bits e 4 bits, Brain Floating Point 16, ponto flutuante de 16 bits e 32 bits, multiplicação-acumulação fundida, semicondutor complementar de óxido metálico, flip-flop tipo D, elemento de processamento (`liquid_silicon_pe`), prova de conhecimento zero, ambiente de execução confiável, cache de atenção chave-valor, cabeçalho de transporte de cache `KV` inteiro desagregado, circuito integrado de gerenciamento de energia (`qcom_pmic`), GPT-Generated Unified Format, WebAssembly (`wasm32-wasip1`), kilobyte, megabyte, gigabyte e terabyte</li>
</ul>

Cada valor quantitativo neste estudo traz um rótulo explícito de epistemologia da fonte, e cada alvo de execução separa estritamente as medições de potência em hardware físico da conformidade funcional em `ISA`s externas (`measured_j ⊥ reported_j ⊥ est_j ⊥ unmetered`):

| Rótulo | Escopo epistêmico |
|---|---|
| **Projeção** | Um cenário prospectivo de roteiro condicionado a premissas declaradas de tape-out de silício ou adoção de padrões |
| **Reportado por empresa** | Uma especificação de chip, contagem de frequência/núcleos ou capacidade de SDK declarada por um fabricante de silício ou consórcio sem auditoria externa independente |
| **Protocolado** | Uma especificação ratificada ou divulgação pública de fomento institucional (como `RISC-V International RVA23` ou `EuroHPC DARE`) |
| **Literatura / Reportado** | Um estudo revisado por pares em arquitetura de computadores ou compiladores reportado por pesquisadores externos |
| **Medido** | Uma inspeção determinística de binário compilado (`llvm-objdump`, `readelf`), resumo criptográfico de Merkle `BLAKE3` / `SHA-256` ou leitura de energia em host físico proveniente de artefatos reproduzíveis da Open Interface Engineering (`h32_alt_isa_revolution_gauntlet.rs`, `results/h32_alt_isa_revolution_proof.json`; `Signed Provenance · Self-Checked`). Alvos `ELF` de `ISA` externa executados sob emulação de usuário/sistema do `QEMU` recebem explicitamente o rótulo **`unmetered`** (`board_metered: false`, testando conformidade funcional de `ISA`/ordem de bytes/largura de palavra, jamais energia emulada), ao passo que os hosts físicos `NVIDIA Jetson Thor` (`measured_j` via `TI INA238`), `AMD Zen 5` (`reported_j` via `Linux RAPL`) e `Apple M3 Ultra` (`reported_j` via `XNU AMU`) trazem telemetria calibrada de hardware |

---

<div id="1-deconstructing-the-artificial-software-barrier-protecting-the-x86-and-arm-duopoly" class="anchor-alias" aria-hidden="true"></div>

## 1. Desconstruindo a barreira artificial de software que protege o duopólio `x86` e `Arm`

<div id="11-three-hidden-assumptions-that-lock-modern-software-to-two-cpu-families" class="anchor-alias" aria-hidden="true"></div>

### 1.1 Três premissas ocultas que prendem o software moderno a duas famílias de `CPU`

Por que processadores concebidos do zero, mesmo arquiteturas de padrão aberto apoiadas por nós modernos de semicondutores, enfrentam rotineiramente atrasos de vários anos na habilitação de software para cargas de trabalho de inteligência artificial (`AI`), bancos de dados e sistemas? Inspecionar as pilhas dominantes em `C++` e `Python` (`PyTorch`, `TensorFlow`, `vLLM`, `llama.cpp`, RocksDB e middlewares embarcados) isola três antipadrões generalizados de software:

1. **Explosão Combinatória de Kernels de Fabricante por `ISA` ($M \times N$ Kernels Escritos à Mão).** As pilhas convencionais de inferência e álgebra linear dependem de milhões de linhas de intrínsecos em assembly específicos de arquitetura (`CUDA PTX`, `Intel oneDNN` `AVX-512`/`AMX`, `Arm Compute Library` `NEON`/`SVE`, `Apple Accelerate`). Dar suporte a $M$ variantes de quantização/operador em $N$ arquiteturas de processadores exige escrever e manter $O(M \times N)$ backends inseguros em assembly. Qualquer `ISA` desafiante que não disponha de uma equipe dedicada de 50 engenheiros de kernels executa laços escalares de contingência não otimizados de `10×-100×` abaixo da capacidade do silício.
2. **Reinterpretação Implícita de Memória Little-Endian (`LSB`) (Riscos de Type Punning via `reinterpret_cast`).** Carregadores legados de tensores em `C`/`C++` (`GGUF`, estruturas planas via `mmap`, caminhos rápidos de `Protobuf`) convertem rotineiramente ponteiros brutos de bytes de arquivos ou soquetes diretamente em `uint32_t*`, `uint64_t*` ou `float*`, pressupondo memória de host little-endian. Em arquiteturas empresariais, de telecomunicações e aeroespaciais big-endian (`MSB`) (`IBM Z s390x`, `OpenPOWER BE`, `OpenSPARC V9 / LEON`), conversões de ponteiros cegas à ordem de bytes embaralham silenciosamente cada peso, comprimento de cabeçalho e estado de hash.
3. **Largura Implícita de Ponteiro de `64` Bits (Truncamento e Deriva de Hash por `usize == 64`).** Sistemas que aplicam hash diretamente sobre comprimentos `usize` sem enquadramento canônico em `u64` (`to_le_bytes()`) ou pressupõem arenas virtuais `> 4 GiB` falham na compilação ou produzem resumos divergentes em alvos embarcados, industriais e tolerantes à radiação de `32` bits (`i686`, `ARMv7`, `RV32IMAC`, `DPU`s de `DRAM` de `32` bits da `UPMEM`).

<div id="12-three-testable-hypotheses-h1-to-h3" class="anchor-alias" aria-hidden="true"></div>

### 1.2 Três hipóteses testáveis (`H1` a `H3`)

Formulamos e testamos três hipóteses em ordem crescente:

- **`H1` (Hipótese de Invariância com Deriva Zero em Onze Arquiteturas):** Expressar inferência neural (`Block64-QAT` `Q24`), quantizadores ótimos em reticulado de empacotamento esférico (`E8`), hipervetores associativos (`BinaryHV` de `10,000` bits), contêineres de pesos (`JSYN-v1`) e recibos criptográficos de Merkle em Rust `#![no_std]` `#![forbid(unsafe_code)]` sobre enquadramento binário canônico explícito em little-endian produz **resumos de Merkle `BLAKE3` e `SHA-256` de `256` bits idênticos (`0` bits de deriva)** em `11` arquiteturas compiladas abrangendo palavras de `32` bits e `64` bits e ordens de bytes `LSB` e `MSB`.
- **`H2` (Hipótese de Autovetorização Vetorial Aberta com Zero Intrínsecos):** Como os laços internos do `waiOS` (`JouleBit-LUT6`, `Block64`, `BinaryHV` `XOR + POPCNT`) consistem em dobras puras paralelismo-de-dados sobre fatias inteiras livres de sobreposição (aliasing) de ponteiros (disciplina de empréstimo `&[u64]` / `&[u8]`), o `rustc`/`LLVM` rebaixa automaticamente *exatamente o mesmo código-fonte portável em Rust* em **`632` instruções nativas vetoriais e de manipulação de bits `RISC-V RVA23` (`RVV 1.0` + `Zbb`)** e instruções `SIMD` de `128` bits `LoongArch64` `LSX` com `0` intrínsecos `unsafe` específicos de alvo.
- **`H3` (Hipótese da Ampulheta Universal da Computação):** Parear [`/constellation/`](/constellation/) (`270` gramáticas verificadas de linguagens de superfície $\to$ `131` construções) acima de Formas (`Form`s) determinísticas canônicas e dos anéis `R0` a `R8` com [`/hardware-constellation/`](/hardware-constellation/) (`11` `ISA`s de `CPU` + `14` famílias de aceleradores) abaixo reduz uma matriz de portabilidade linguagem-por-hardware de $O(L \times F)$ para projeções lineares $O(L + F)$.

---

<div id="2-five-wave-global-taxonomy-of-architectures-beyond-x86-and-arm-20252026" class="anchor-alias" aria-hidden="true"></div>

## 2. Taxonomia global em cinco ondas de arquiteturas além de `x86` e `Arm` (`2025-2026`)

O levantamento do projeto global de processadores entre padrões abertos, programas soberanos, startups espaciais, fabricantes de memória e lógica reconfigurável revela cinco ondas arquiteturais distintas (`Literature / Reported`, `Filed` e `Company-reported`):

| Onda global | `ISA`s, chips e organizações representativos (`2025-2026`) | Primitivas vetoriais, matriciais e de memória | Maturidade da cadeia de ferramentas Rust / `Linux` e fronteira franca |
|---|---|---|---|
| **Onda 1 · `ISA`s Abertas de `CPU` de Propósito Geral Livres de Royalties** | **`RISC-V RVA23`** [1] (placas-mãe `DeepComputing` Framework 13, `SpacemiT K3`, `Tenstorrent Ascalon` `OoO` de `8` vias, `AheadComputing`, `Ventana Veyron V2`, `OpenXiangShan Kunminghu-v3` [2], `EuroHPC DARE`); **`OpenPOWER v3.1`** [3] (`IBM POWER10/11`, `Raptor Talos II`/`Blackbird` com `BMC` aberto livre de blobs, `Microwatt`); **`OpenSPARC V9 / LEON4 / NOEL-V`** (silício espacial `Frontgrade Gaisler` `GR740`) e **`J-Core`** (`SuperH`) | O `RVA23` torna obrigatórios **`RVV 1.0`** (`128-1024b`), **`Zbb`** (`cpop`), **`Zvbb`** (`vcpop.v`); o `OpenPOWER` fornece `VSX` de `128b` + **`MMA`** no núcleo (`INT8`/`INT4`/`BF16`); `SPARC VIS` | Tier-2 oficial em Rust (`riscv64gc`, `powerpc64le`, `powerpc64`, `sparc64`). O silício `RVA23` (`2025-2026`) fecha a lacuna vetorial das placas pré-`RVA23`; o `OpenPOWER` destaca-se em servidores auditáveis pelo proprietário (`OSU OSL`), embora careça de formatos de notebook; o `LEON` atende à aviônica tolerante à radiação da `ESA` |
| **Onda 2 · `ISA`s Soberanas de `CPU` Concebidas do Zero** | **`LoongArch64` (`LA64`)** [4] (`Loongson 3A6000`, desktop `3B6600`, servidor `3C6000` de `16-64c`, SoC `2K3000`); **`SW64`** (`SW26010-Pro` HPC de `384` núcleos com scratchpad); **`Elbrus E2K`** (`VLIW` explícito de `25` op/ciclo) | `LoongArch` **`LSX`** (`SIMD` de `128b`, `vpcnt`) + **`LASX`** (`SIMD` de `256b`) + `LBT`; `SW64` `SIMD` de `512b` + scratchpads de núcleo | **`loongarch64-unknown-linux-gnu` é Tier-2 oficial em Rust** (`Linux 5.19+`, `LLVM` principal, placas comerciais a `~\$260-\$420` sem `NDA`); em contraste, `SW64` e `E2K` permanecem restritos por bifurcações regionais fechadas de compiladores |
| **Onda 3 · `ISA`s Espaciais, em Malha de Blocos e de Fluxo de Dados em Tempo de Execução** | **Tenstorrent `Tensix`** (`Wormhole n150/n300`, `Blackhole`, `TT-Metalium` aberto [5]); **NextSilicon `Maverick-2`** (`ICA` de `5 nm`); **Groq `LPU`** [6]; **Cerebras `WSE-3`**; **SambaNova `RDU`**; **Mill Computing** Belt `ISA` | Elimina o imposto de silício de `40%-60%` de renomeação de registradores/`ROB`/coerência em `OoO`: o `Tensix` integra `5` mininúcleos `RISC-V` + `1.5 MB` de `SRAM` + `NoC` `2D` por bloco; `LPU`/`WSE-3` transmitem deterministicamente `230 MB-44 GB` de `SRAM` | Ajuste ideal para blocos `Block64` de `0.461-1.45 BPW` do `waiOS` cabendo `100%` dentro da `SRAM` local do bloco com `0` tráfego externo de `DRAM` |
| **Onda 4 · Processamento em Memória (`PIM`) e Oráculos `R7`** | **`UPMEM` `DRAM-PIM`** [7] (`2,560` `DPU`s `RISC` multithread independentes de `32` bits dentro de `DIMM`s `DDR4`, `64 KB` de `WRAM`/núcleo, largura de banda interna `> 2 TB/s`); `SK Hynix AiM` / `Samsung HBM-PIM`; `SynSense Xylo`, `Loihi 2`, `Extropic TSU`, `Q.ANT`, `IonQ`/`QuEra` | O `dpu-upmem-dpurte-clang` no `LLVM` principal compila código `#![no_std]` diretamente para `2,560` núcleos de bancos de memória; amostradores físicos propõem candidatos `R7` | A `UPMEM` elimina o gargalo do barramento de memória da CPU em `XOR + POPCNT` de `BinaryHV` `10,000`-D do `JouleDB` e `RNS` `R4` sem transporte; amostradores físicos `R7` travam em `H_res = 0` por meio de portas inteiras |
| **Onda 5 · Soft-Cores Abertos em `FPGA` + `CFU`s Personalizadas** | **`VexRiscv` / `NaxRiscv`** [8], **ETH Zürich `CVA6`**, **`Microwatt` `OpenPOWER`** sintetizados em placas comerciais `AMD Kria KV260` (`XCK26`) e `Artix-7` (`XC7A100T` / `XC7A200T`) | Custom Function Units (`CFU`s) `RISC-V` estreitamente acopladas executando `JouleBit-LUT6` / `BenesLUT6` em `1` ciclo de clock | Custo `0` de tape-out de `ASIC` personalizado; a cadeia de ferramentas aberta `Yosys + nextpnr` (`openXC7`) elimina servidores proprietários de licenças de `EDA` |

---

<div id="3-the-eleven-architecture-compiled-binary-gauntlet-waios-h32" class="anchor-alias" aria-hidden="true"></div>

## 3. A bateria de binários compilados em onze arquiteturas (`waiOS-H32`)

<div id="31-cross-endian-lsbmsb-cross-word-width-3264-bit-and-multi-isa-verification-h1--h2" class="anchor-alias" aria-hidden="true"></div>

### 3.1 Verificação entre ordens de bytes (`LSB`/`MSB`), entre larguras de palavra (`32`/`64` bits) e em múltiplas `ISA`s (`H1` e `H2`)

Para testar `H1` e `H2` sem contornos `#cfg` em nível de código-fonte nem tolerâncias específicas por alvo, a carga de trabalho única `#![no_std]` `#![forbid(unsafe_code)]` `h32_alt_isa_revolution_gauntlet.rs` foi compilada em binários nativos `Mach-O` e binários estáticos `Linux` `ELF32`/`ELF64` através de **onze alvos distintos de arquitetura** (`3` hosts físicos de silício em laboratório + `8` alvos de `ISA` externa) e executada de ponta a ponta (`Measured`, selada em `results/h32_alt_isa_revolution_proof.json`):

![Figura da matriz de onze arquiteturas mostrando o formato binário compilado, família de ISA, largura de palavra de 32 bits vs 64 bits, ordem de bytes little-endian LSB vs big-endian MSB, perfil vetorial e de manipulação de bits incluindo 632 instruções nativas RISC-V RVA23 RVV 1.0 + Zbb, auditoria sequencial de cosseno em f32 (isolando o defeito TCG do QEMU 5.1.0 em s390x contra 10/10 exatos em 0.999940) e o resumo de Merkle BLAKE3 + SHA-256 de 256 bits idêntico bit a bit em 11/11 alvos 840d67d0abe05af8ed3e958e70508de0a59c858a6b2f2bfe8c32e2652d18956d, com separação explícita entre measured_j/reported_j físicos e unmetered nos alvos externos.](/figures/isa-agnostic-computing/eleven-isa-endian-matrix.svg)

*Figura 1. Matriz de invariância `Mach-O` / `ELF` compilada em onze arquiteturas (`waiOS-H32`). Cada alvo de `32` bits, `64` bits, little-endian (`LSB`) e big-endian (`MSB`) sela o idêntico resumo de Merkle `BLAKE3` + `SHA-256` de `256` bits `840d67d0...52d18956d` (`0` bits de deriva de saída). Alvos externos sob `QEMU` recebem rótulos de conformidade `unmetered`, estritamente separados da telemetria de hardware dos hosts físicos. Uma [cópia em PNG](/figures/isa-agnostic-computing/eleven-isa-endian-matrix.png) é fornecida.*

| Alvo # e formato binário | Família de `ISA` | Palavra / endian | Perfil vetorial e de manipulação de bits | Escopo de telemetria | Auditoria de cosseno `f32` | `Q24` + `E8` + `BinaryHV` + Merkle `BLAKE3` |
|---|---|---|---|---|---|---|
| **1 · `Apple M3 Ultra`** (`Mach-O 64b arm64`) | Arm `AArch64` | `64b` · `LSB` | `aarch64_neon_asimd` | Físico (`XNU AMU` `reported_j`) | `0.9999399566476458` | **`840d67d0...52d18956d`** |
| **2 · `AMD Zen 5`** (`ELF 64b LSB x86-64`) | `x86_64` | `64b` · `LSB` | `x86_64_avx2_sse42` (host `AVX-512`) | Físico (`Linux RAPL` `reported_j`) | `0.9999399566476458` | **`840d67d0...52d18956d`** |
| **3 · `NVIDIA Jetson Thor`** (`ELF 64b LSB aarch64`) | Arm `AArch64` | `64b` · `LSB` | `aarch64_neon_asimd` | Físico (`TI INA238` **`measured_j`**) | `0.9999399566476458` | **`840d67d0...52d18956d`** |
| **4 · `RISC-V 64`** (`ELF 64b LSB UCB RISC-V`) | **`RISC-V` (`RV64`)** | `64b` · `LSB` | `RV64GC` + **`632` ops `RVA23` `RVV 1.0`+`Zbb`** | Conformidade (`unmetered`) | `0.9999399566476458` | **`840d67d0...52d18956d`** |
| **5 · `LoongArch64`** (`ELF 64b LSB LoongArch`) | **`LoongArch` (`LA64`)** | `64b` · `LSB` | `loongarch64_lsx128` (`SIMD` `LSX` de `128b`) | Conformidade (`unmetered`) | `0.9999399566476458` | **`840d67d0...52d18956d`** |
| **6 · `OpenPOWER LE`** (`ELF 64b LSB PowerPC64`) | **`OpenPOWER` (`v3.1`)** | `64b` · `LSB` | `openpower_ppc64le_vsx` | Conformidade (`unmetered`) | `0.9999399566476458` | **`840d67d0...52d18956d`** |
| **7 · `OpenPOWER BE`** (`ELF 64b MSB PowerPC64`) | **`OpenPOWER` (`v3.1`)** | `64b` · **`MSB`** | `openpower_ppc64_be_vsx` | Conformidade (`unmetered`) | `0.9999399566476458` | **`840d67d0...52d18956d`** |
| **8 · `IBM Z s390x BE`** (`ELF 64b MSB IBM S/390`) | **`IBM Z` (`z/Arch`)** | `64b` · **`MSB`** | `s390x_zvector_be` | Conformidade (`unmetered`) | `0.00000376` *(defeito `TCG` do `QEMU 5.1`)* | **`840d67d0...52d18956d`** *(exato!)* |
| **9 · `OpenSPARC V9 BE`** (`ELF 64b MSB SPARC V9`) | **`OpenSPARC` / `LEON`** | `64b` · **`MSB`** | `sparc64_v9_vis_be` | Conformidade (`unmetered`) | `0.9999399566476458` | **`840d67d0...52d18956d`** |
| **10 · `x86 i686 32-Bit`** (`ELF 32b LSB 80386`) | `x86` (`32` bits) | **`32b`** · `LSB` | `i686_sse2_32b` | Conformidade (`unmetered`) | `0.9999399566476458` | **`840d67d0...52d18956d`** |
| **11 · `Arm ARMv7 32-Bit`** (`ELF 32b LSB EABI5`) | `ARMv7` (`32` bits) | **`32b`** · `LSB` | `armv7_vfp_32b` | Conformidade (`unmetered`) | `0.9999399566476458` | **`840d67d0...52d18956d`** |

<div id="32-three-empirical-findings-from-the-eleven-target-gauntlet" class="anchor-alias" aria-hidden="true"></div>

### 3.2 Três achados empíricos da bateria de onze alvos

1. **Disciplina Canônica de Ordem de Bytes de Rede em Três Alvos Big-Endian (`MSB`) e Dois de `32` Bits.** Cada produto escalar inteiro `Q24` `Block64-QAT` (`cos_ppm = 999,911`), decodificação de reticulado de Gosset $E_8$ de `8` dimensões, serialização de pesos `JSYN-v1`, recuperação associativa `BinaryHV` de `10,000` bits, assinatura `Ed25519` e raiz de `MerkleTree` `SHA-256` convergiu para `840d67d0abe05af8ed3e958e70508de0a59c858a6b2f2bfe8c32e2652d18956d` (`11 / 11` exatos). Formalmente, seja $\operatorname{enc}_{\text{LE}}: \mathbb{Z}/2^{64}\mathbb{Z} \to \{0, \dots, 255\}^8$ a projeção canônica de bytes em little-endian (`u64::to_le_bytes`) e $\operatorname{dec}_{\text{LE}}$ (`u64::from_le_bytes`) sua inversa exata à esquerda ao longo dos caminhos de carga/armazenamento tanto em `LSB` (movimentação identidade) quanto em `MSB` (instrução única de hardware `bswap` / `rev`):

$$
\forall \text{ISA} \in \{1, \dots, 11\},\; \forall w \in \mathbb{Z}/2^{64}\mathbb{Z}, \qquad \operatorname{dec}_{\text{LE}}^{\text{ISA}}\!\bigl(\operatorname{enc}_{\text{LE}}^{\text{ISA}}(w)\bigr) = w
$$

2. **Poder de Isolamento de Falhas dos Anéis Inteiros Exatos (Captura do Defeito no `QEMU 5.1.0` em `s390x`).** No `s390x` Big-Endian sob `qemu-s390x 5.1.0`, a sobreposição (aliasing) de registradores vetoriais no `TCG` corrompeu a verificação diagnóstica de cosseno em `f32` (`3.76 × 10^-6` contra `0.9999399566476458` em todas as outras `10` `ISA`s; analisada em [`/papers/numeric-regime-reconciliation/`](/papers/numeric-regime-reconciliation/)), enquanto a cadeia puramente inteira do `waiOS` + `JouleDB` executada dentro *exatamente do mesmo binário `s390x`* permaneceu completamente imune e emitiu o resumo exato de `256` bits da frota `840d67d0...52d18956d`.
3. **Geração Nativa de Código Vetorial `RISC-V RVA23` (`RVV 1.0` + `Zbb`) com Zero `unsafe` (`632` Instruções).** A desmontagem da compilação `#![no_std]` `#![forbid(unsafe_code)]` em `riscv64gc-unknown-none-elf` construída com `-C target-feature=+v,+zbb` (`crates/waios-jouledb/src/alt_isa.rs`) confirmou **`632` instruções nativas vetoriais `RVV 1.0` e de manipulação de bits `Zbb`** (`vsetivli zero, 8, e64, m4, ta, ma`, `vle64.v v8, (a0)`, `vxor.vv`, `cpop`) emitidas automaticamente a partir de Rust portável seguro sem um único bloco de assembly inline.

<div id="33-assembly-level-lowering-across-rv64-rva23-loongarch64-lsx-and-big-endian-msb-targets" class="anchor-alias" aria-hidden="true"></div>

### 3.3 Rebaixamento em nível de assembly em alvos `RV64 RVA23`, `LoongArch64 LSX` e big-endian `MSB`

Para compreender por que Rust `#![forbid(unsafe_code)]` alcança alta utilização vetorial em `ISA`s abertas e soberanas emergentes sem intrínsecos específicos de arquitetura, considere os três kernels internos críticos dentro de `h32_alt_isa_revolution_gauntlet.rs`:

1. **Recuperação Associativa de Hamming `BinaryHV` de `10,000` Bits (`[u64; 157]` `XOR + POPCNT`):**
   Escrito em Rust portável como uma dobra de iterador emparelhada sobre blocos fixos `[u64; 157]` (`a.iter().zip(b.iter()).map(|(&x, &y)| (x ^ y).count_ones()).sum::<u32>()`), o `LLVM` reconhece tanto os limites de fatia sem sobreposição quanto a semântica de contagem populacional em hardware:
   - No **`RISC-V RVA23` (`+v,+zbb`)**, o `rustc` configura grupos vetoriais de `64` bits do `RVV 1.0` (`vsetivli zero, 8, e64, m4, ta, ma`), transmite palavras `u64` contíguas via `vle64.v`, calcula diferenças bit a bit via `vxor.vv` e invoca reduções nativas `cpop` da extensão `Zbb` / contagem populacional vetorial, respondendo por grande parte das **`632` instruções `RVV 1.0` + `Zbb` emitidas**.
   - No **`LoongArch64` (`loongarch64-unknown-linux-gnu`)**, o `LLVM` rebaixa o laço idêntico em cargas vetoriais `LSX` de `128` bits (`vld`), `vxor.v` e `vpcnt.d` (contagem populacional por via de `64` bits) sem um único atributo `#cfg` para `loongarch64`.
   - Em **`IBM Z s390x` e `OpenPOWER BE` Big-Endian**, o `u64::from_le_bytes` canônico compila para uma única carga de hardware com inversão de bytes (`lrvg` no `s390x`, `ldbrx` no `PowerISA`), após a qual `XOR` e `POPCNT` em nível de registrador (`popcnt` / `cntpopd`) são algebricamente invariantes sob permutação de bits!

2. **Acumulação Canônica `Q24` `Block64-QAT` (Anel Exato `i64` / `i128`):**
   Diferentemente das reduções horizontais `SIMD` em ponto flutuante (árvores `vfadd` cujo arredondamento varia entre `LSX` de `128b`, `LASX` de `256b`, `AVX-512` de `512b` e `RVV` de comprimento variável `VLEN`), a adição inteira `Q24` em $\mathbb{Z}/2^{64}\mathbb{Z}$ e $\mathbb{Z}/2^{128}\mathbb{Z}$ é **estritamente associativa e comutativa**:

$$
\forall x_1, \dots, x_K \in \mathbb{Z}, \quad \left|\sum_{k=1}^{K} x_k\right| < 2^{63} \implies \operatorname{Reduce}_{\text{RVV}(VLEN=128)}(x) = \operatorname{Reduce}_{\text{RVV}(VLEN=1024)}(x) = \operatorname{Reduce}_{\text{s390x-BE}}(x)
$$

   Arquiteturas agnósticas ao comprimento vetorial (`VLA`), como `RISC-V RVV 1.0` (`VLEN = 128..1024`) e `Arm SVE2` (`128..2048`), podem portanto alterar dinamicamente a largura do registrador vetorial de hardware entre gerações de chips sem modificar um único bit de saída!

3. **Decodificação do Reticulado de Gosset `E8` ($D_8^+ = D_8 \cup (D_8 + \frac{1}{2}\mathbf{1})$):**
   A decodificação de uma palavra-código do reticulado $E_8$ de `8` dimensões utiliza apenas verificações de paridade de `8` bytes (paridade da soma `XOR`) e deslocamentos exatos de meio-inteiro (grade duplicada em `i32`), executando de forma idêntica em pares de dois registradores em `ARMv7`/`i686` de `32` bits e em registradores largos de `64` bits em `RV64`/`LA64`/`OpenPOWER` (`cos_ppm = 999,911` em todos os `11 / 11` alvos).

<div id="34-canonical-wire-framing-primitives-and-disassembled-rva23-vector-loop" class="anchor-alias" aria-hidden="true"></div>

### 3.4 Primitivas canônicas de enquadramento binário e laço vetorial `RVA23` desmontado

Todo defeito entre `ISA`s que encontramos ou auditamos em tempos de execução externos de tensores em `C++` remontava a conversões implícitas de memória na ordem de bytes do host ou à serialização de inteiros dimensionados pelo ponteiro. Em `crates/waios-jouledb/src/alt_isa.rs`, três regras `#![no_std]` `#![forbid(unsafe_code)]` tornam a ordem de bytes do host e a largura de `usize` invisíveis para as camadas superiores:

```rust
#![no_std]
#![forbid(unsafe_code)]

/// Canonical little-endian u64 word loader: compiles to 1 load on LSB,
/// and 1 hardware byte-reverse load (`lrvg` on s390x, `ldbrx` on PowerISA) on MSB.
#[inline(always)]
pub fn read_u64_le_exact(buf: &[u8], offset: usize) -> Option<u64> {
    let slice = buf.get(offset..offset.checked_add(8)?)?;
    let bytes: [u8; 8] = [
        slice[0], slice[1], slice[2], slice[3],
        slice[4], slice[5], slice[6], slice[7],
    ];
    Some(u64::from_le_bytes(bytes))
}

/// 10,000-bit BinaryHV Hamming distance: autovectorizes to RVV 1.0 + Zbb (`cpop`),
/// LoongArch64 LSX (`vpcnt.d`), AVX-512 (`vpopcntq`), and NEON (`cnt`) with 0 unsafe.
pub fn binary_hv_hamming_10k(a: &[u64; 157], b: &[u64; 157]) -> u32 {
    let mut dist: u32 = 0;
    let mut i: usize = 0;
    while i < 157 {
        dist += (a[i] ^ b[i]).count_ones();
        i += 1;
    }
    dist
}
```

A inspeção de `llvm-objdump -d --mattr=+v,+zbb` sobre o artefato compilado `riscv64gc-unknown-none-elf` mostra o `LLVM` transformando esses laços seguros em Rust diretamente em instruções de grupos vetoriais `RVA23` escalonadas em hardware:

```text
  # Disassembly excerpt from waios-jouledb (riscv64gc +v,+zbb, 632 vector/bitmanip ops total)
vsetivli  zero, 8, e64, m4, ta, ma   # Configure 4-register group of 64-bit elements
vle64.v   v8, (a0)                   # Unit-stride vector load of BinaryHV / Block64 words
vle64.v   v12, (a1)                  # Unit-stride vector load of query hypervector words
vxor.vv   v8, v8, v12                # Parallel 512-bit / VLEN-agnostic bitwise XOR
cpop      a4, a3                     # Zbb hardware scalar/tail population count
```

<div id="35-subsystem-by-subsystem-breakdown-of-the-sealed-840d67d052d18956d-digest" class="anchor-alias" aria-hidden="true"></div>

### 3.5 Decomposição subsistema por subsistema do resumo selado `840d67d0...52d18956d`

Em vez de testar uma soma de verificação escalar trivial, a raiz de Merkle `BLAKE3` + `SHA-256` de `256` bits `840d67d0abe05af8ed3e958e70508de0a59c858a6b2f2bfe8c32e2652d18956d` encadeia sequencialmente seis estágios numéricos, geométricos, de banco de dados e criptográficos distintos, de modo que uma **discrepância de `1` bit em qualquer estágio se propaga em cascata até o selo final**:

| Estágio da bateria | Operação matemática / de estrutura de dados | Riscos de palavra / bytes exercitados nos `11` alvos | Resultado observado entre alvos |
|---|---|---|---|
| **Estágio 1 · `Block64-QAT` `Q24`** | Projeção por consulta sub-bit `256 × 1024` em ponto fixo `40.24` com sinal (`i64`/`i128`) | Extensão de sinal entre registradores de `32b` (`i686`, `ARMv7`) vs. `64b`; deslocamentos de ganho em `u8` | `cos_ppm = 999,911` (`11 / 11` exato bit a bit) |
| **Estágio 2 · Reticulado de Gosset `E8`** | Decodificação de livro de códigos de classes laterais $D_8^+$ em `8D` por verificação de paridade (`XOR` + deslocamento de meio-inteiro) | Arredondamento de deslocamento à direita com sinal e indexação de vias de bytes `MSB` vs. `LSB` | `0` divergência de bits (`11 / 11` exato bit a bit) |
| **Estágio 3 · Contêiner `JSYN-v1`** | Codificação de contêiner binário de pesos, verificação de `CRC`/resumo de cabeçalho e reanálise sem cópia | Campos de comprimento `usize` (`32b` vs. `64b`) normalizados para `u64::to_le_bytes` | Bytes de rede idênticos (`11 / 11` exato bit a bit) |
| **Estágio 4 · `BinaryHV` `10,000`-D** | Agrupamento associativo `[u64; 157]`, deslocamento por permutação cíclica e top-$k$ de Hamming | Rotação de bits entre palavras e invariância de `POPCNT` em registradores `MSB` | Postos e distâncias idênticos (`11 / 11`) |
| **Estágio 5 · Assinatura `Ed25519`** | Multiplicação determinística escalar-ponto na Curve25519 (`GF(2^255 - 19)`) (membros de `5`×`51`b / `10`×`26`b) | Propagação de transporte entre membros `32b × 32b -> 64b` vs. `64b × 64b -> 128b` | Assinatura de `64 B` idêntica (`11 / 11`) |
| **Estágio 6 · Merkle `SHA-256` + `BLAKE3`** | Dobra de `MerkleTree` multifolha do `JouleDB` + compressão de blocos `BLAKE3` de `256` bits | Palavras `u32` big-endian do `SHA-256` vs. palavras `u32` little-endian do `BLAKE3` em um mesmo binário! | **`840d67d0...52d18956d` (`11 / 11`)** |

Observe o estresse cruzado deliberado de ordem de bytes no Estágio 6: o `SHA-256` é nativamente um algoritmo de palavras de `32` bits *big-endian* (`FIPS 180-4`), ao passo que o `BLAKE3` é nativamente um algoritmo de palavras de `32` bits *little-endian*. Executar ambos dentro do mesmo binário através de `8` arquiteturas little-endian e `3` arquiteturas big-endian (`OpenPOWER BE`, `s390x BE`, `OpenSPARC V9 BE`) confirma a correção simétrica de ordem de bytes em ambas as direções.

---

<div id="4-the-universal-computing-hourglass--uniting-constellation-and-hardware-constellation" class="anchor-alias" aria-hidden="true"></div>

## 4. A Ampulheta Universal da Computação: unindo `/constellation/` e `/hardware-constellation/`

![Diagrama da Ampulheta Universal da Computação. Cone superior: 12,117 linguagens humanas de programação catalogadas e 270 front-ends verificados por gramática (COBOL, Fortran, C, C++, Rust, Python, TypeScript, Lean, Verilog) em /constellation/ realizando elevação para 131 construções universais. Cintura determinística estreita: Forma Canônica de Máquina de Estados do RCE P = (S, E, delta, D, lambda) + anéis algébricos exatos R0 a R8 do waiOS + extensões sem cópia WAIOS-SLS-ZC1 (H_proc = 0, recibos BLAKE3 + COSE_Sign1). Cone inferior: 11 alvos verificados de ISA/ordem de bytes/largura de palavra de CPU (x86_64, AArch64, RV64 RVA23, LoongArch64, OpenPOWER LE/BE, s390x BE, SPARC V9 BE, i686, ARMv7) e 14 famílias globais de aceleradores (TPUs, LPUs/WSE-3/Tensix, GPUs, NPUs, FPGAs, DPUs, UPMEM PIM, QPUs, Fotônicos, Neuromórficos, Termodinâmicos, ZKP/TEE, Wetware, MCUs Bare-Metal) em /hardware-constellation/.](/figures/isa-agnostic-computing/fourteen-fabric-hourglass.svg)

*Figura 2. A Ampulheta Universal da Computação (complexidade `O(L + F)` vs. portabilidade par a par `O(L × F)`): `270` gramáticas de superfície verificadas dentre `12,117` linguagens catalogadas ([`/constellation/`](/constellation/)) convergem sobre Formas (`Form`s) determinísticas canônicas e os anéis `R0` a `R8` na cintura, projetando-se em seguida de modo idêntico bit a bit sobre `11` alvos de `ISA` de `CPU` e `14` famílias globais de malhas computacionais ([`/hardware-constellation/`](/hardware-constellation/)). Uma [cópia em PNG](/figures/isa-agnostic-computing/fourteen-fabric-hourglass.png) é fornecida.*

<div id="41-collapsing-the-olf-porting-matrix-to-olf-h3" class="anchor-alias" aria-hidden="true"></div>

### 4.1 Colapsando a matriz de portabilidade $O(L \times F)$ em $O(L + F)$ (`H3`)

Nos ecossistemas convencionais de software, oferecer suporte a $L$ linguagens de programação em $F$ arquiteturas de hardware e aceleradores exige $O(L \times F)$ backends de compilador, vinculações de tempo de execução e suítes de validação numérica, explicando por que linguagens empresariais legadas (`COBOL`, `Fortran`, `Ada`) permanecem isoladas em mainframes envelhecidos enquanto o novo silício (`RISC-V RVA23`, `Tensix`, `UPMEM` `PIM`, `LoongArch64`) aguarda anos até atingir paridade nos arcabouços de IA.

Unir [The Language Constellation](/constellation/) [9] a [The Hardware Constellation](/hardware-constellation/) estabelece uma cintura limpa de ampulheta:

$$
\underbrace{L = 270 \text{ Measured Grammars}}_{\text{Surface Projections (`12,117` catalogued)}} \;\xrightarrow{\;\text{Lift}\;}\; \underbrace{P = (S, E, \delta, D, \lambda) \;\otimes\; \text{Rings } R_0\text{..}R_8}_{\text{Deterministic Waist (`131` constructs, } H_{\text{proc}} = 0\text{)}} \;\xrightarrow{\;\text{Lower}\;}\; \underbrace{11 \text{ CPU ISAs} \;\cup\; 14 \text{ Fabric Families}}_{\text{Physical Execution (`840d67d0...` exact)}}
$$

| Camada da ampulheta | Escopo e escala verificada | Propriedade de determinismo e soberania |
|---|---|---|
| **Cone Superior · Linguagens de Superfície** ([`/constellation/`](/constellation/) e [`/papers/universal-coding-basis/`](/papers/universal-coding-basis/)) | `12,117` linguagens catalogadas (`855 / 855` de fechamento ativo do Linguist); **`270` front-ends medidos por gramática** com `100.0%` de cobertura de nós nomeados (`Rust`, `Python`, `C`, `COBOL`, `Fortran`, `Verilog`, `Lean`) + `48` linguagens desisoladas | Remove `1.75×-4.15×` de açúcar sintático de superfície em `131` construções universais e `64` geradores ortogonais de base `N64` (conjunto reservado poliglota `24 / 24` do Rosetta Code com `0` falsos acertos [9]) |
| **Cintura Estreita · Forma (`Form`) Canônica e Anéis** | Forma (`Form`) de máquina de estados `RCE` / `ucb-form v0.9.0` $P = (S, E, \delta, D, \lambda)$ + anéis `R0` a `R8` do `waiOS` + extensões de capacidades `WAIOS-SLS-ZC1` | `5,393` teoremas `RCE` + **`148` `waiOS` (`107` Quad-Stack + `10` Liquid Silicon)** + **`226` `lut-adapt` (`1,592` declarações em seis kernels)** em `Lean 4.36.0`; `#![no_std]` `#![forbid(unsafe_code)]`; `0` dependências de `BLAS`/`CUDA` de fabricantes |
| **Cone Inferior · `ISA`s Abertas, `7` Substratos Líquidos e Malhas Globais** ([`/hardware-constellation/`](/hardware-constellation/) e [`/papers/liquid-silicon/`](/papers/liquid-silicon/)) | **`11` alvos compilados de `ISA`/endian/largura de `CPU`** (`840d67d0...`), **conformidade inteira `lut-adapt v4.0` em `36` malhas**, **`7` substratos Liquid Silicon exatos bit a bit** (`4` fabricantes de GPU/CPU + `seL4` + `WASM` + `RTL` `Verilog-2005`) e **`14` famílias de aceleradores** | Execução exata bit a bit desde o Dia 0 (`H_proc = 0` em `R0` a `R6`, `R8`; `H_res = 0` em amostradores físicos `R7`) com telemetria estrita `measured_j ⊥ reported_j ⊥ unmetered` |

<div id="42-practical-hardware-diversity--sovereign-supply-chains-aerospace-and-edge-longevity" class="anchor-alias" aria-hidden="true"></div>

### 4.2 Diversidade prática de hardware: cadeias soberanas de suprimentos, setor aeroespacial e longevidade na borda

Desacoplar a correção e o desempenho de software de `x86_64`, `Arm` e `CUDA` destrava três capacidades imediatas de engenharia:

1. **Resiliência da cadeia de suprimentos multifabricante.** Se a alocação de wafers, o licenciamento de exportação ou a precificação de fabricantes interromper uma família de `CPU` ou `GPU`, extensões `WAIOS-SLS-ZC1` e crates `#![no_std]` idênticos recompilam em segundos para `RISC-V RVA23`, `LoongArch64`, `OpenPOWER` ou soft-cores em `FPGA` sem necessidade de revalidar saídas de modelos nem reescrever índices de bancos de dados (`BLAKE3` `840d67d0...` invariante).
2. **Votação heterogênea `Byzantine` entre `ISA`s.** Sistemas críticos de segurança na aviônica (`LEON4` `SPARC V9 BE`), no setor automotivo (`ARMv8`/`RISC-V`) e na liquidação financeira (`s390x` `BE` + `x86_64` `LE`) podem executar cargas de trabalho idênticas simultaneamente sobre *projetos de silício, fundições, larguras de palavra e ordens de bytes completamente independentes*, usando comparação `BLAKE3` de `0` bits para capturar cavalos de Troia em hardware, compilações defeituosas de compiladores ou defeitos de emuladores (exatamente como demonstrado no `qemu-s390x 5.1.0`).
3. **Arquivamento de binários e estados por trinta anos.** Como `WAIOS-SLS-ZC1` e `JSYN-v1` especificam leiautes little-endian exatos no formato binário independentemente do tamanho de ponteiro do host ou da versão da `libm`, operadores arquivados hoje reproduzem-se identicamente em futuros processadores de `64` bits, `128` bits ou espaciais décadas mais tarde.

<div id="43-dual-lowering-paths--portable-llvm-autovectorization-and-zero-llvm-sovereign-emission" class="anchor-alias" aria-hidden="true"></div>

### 4.3 Caminhos duplos de rebaixamento: autovetorização portável via `LLVM` e emissão soberana com zero `LLVM`

No interior da Ampulheta Universal da Computação, o rebaixamento a partir da cintura determinística sobre as `ISA`s de destino suporta dois modos complementares de compilação conforme o modelo de ameaça e o grau de novidade do hardware:

```text
Canonical Form P = (S, E, δ, D, λ) ⊗ Exact Rings R0..R8
  ├── Path A (Throughput & Broad Tier-2 Reach):
  │     #![no_std] #![forbid(unsafe_code)] Rust ──► rustc / LLVM
  │     ──► 11 CPU ISAs (incl. 632 RVA23 RVV+Zbb ops, LoongArch LSX, s390x BE, SPARC V9 BE)
  │     ──► 4-Vendor WGSL / SPIR-V 1.6 GPUs + Hexagon HVX + Vela Ethos-U55
  │
  └── Path B (Zero-Compiler-Trust Sovereign Emission):
        openIE-dev/rce Direct Machine-Code Backend (0 LLVM LoC)
        ──► Native x86_64, AArch64, Static Linux RV64IM ELF64 (20/20 byte-exact), and wasm32
        ──► MLIR / CIRCT + openXC7 (Yosys + nextpnr-xilinx) License-Free FPGA Gateware
```

Executar o Caminho A e o Caminho B de forma diferencial contra o mesmo oráculo `BLAKE3` de `256` bits proporciona verificabilidade mútua entre compiladores: o Caminho A destrava imediatamente extensões vetoriais e matriciais em `11` alvos de `CPU` e `14` famílias de aceleradores, enquanto o Caminho B (`0` linhas de código de `LLVM` no caminho confiável de construção) verifica que nenhum passo de backend do `LLVM` principal altera silenciosamente a semântica do programa em implantações críticas em `x86_64`, `AArch64`, `RV64IM`, `wasm32` ou `FPGA` `LUT6`.

<div id="44-extending-cross-isa-invariance-to-seven-bit-exact-substrates-verilog-2005-pe-and-disaggregated-qwen3-8b-kv-teleportation" class="anchor-alias" aria-hidden="true"></div>

### 4.4 Estendendo a invariância entre `ISA`s para sete substratos exatos bit a bit (`PE` em `Verilog-2005`) e teletransporte desagregado de `KV` no `Qwen3-8B`

Na Fase 6 do estudo complementar [Liquid Silicon](/papers/liquid-silicon/) (`waios-liquid`), a invariância entre arquiteturas estende-se além de `CPU`s buscadoras de instruções, shaders de `GPU`, domínios de proteção bare-metal do `seL4 Microkit 2.1.0` e `wasm32-wasip1` (`c8a89b2d3cca8f9a...`) até alcançar um **sétimo substrato exato bit a bit (lógica `CMOS` sintetizada em nível de portas)** e a desagregação ao vivo de LLMs entre fabricantes (`Measured`):

1. **7º Substrato (`Verilog-2005` `liquid_silicon_pe`):** O rebaixamento de matrizes ternárias solidificadas e rotações borboleta de Givens pitagóricas exatas de `4` estágios diretamente em um elemento de processamento pipeline em `Verilog-2005` de `15,833 B` livre de multiplicadores (`0` `DSP` / `0` `FP16`, latência de `5` ciclos, intervalo de iniciação `II = 1`, `BLAKE3` do `RTL` `c7829ef8bbf164a8...`) atinge **paridade de vias exata bit a bit e precisa ao ciclo em `512 / 512` vias** sob `Icarus Verilog` (`32` vetores, `b46fa3c15ffebac5832d2f38...`) e sintetiza via `Yosys` em **`81,431` células `CMOS`, `2,011` flip-flops `DFF` e `84,622` bits de trilhas** (energia retirada).
2. **Teletransporte Desagregado de `KV` entre Fabricantes no Pré-Preenchimento $\to$ Decodificação do `Qwen3-8B`:** Executar o pré-preenchimento de `16` tokens sobre `4` camadas solidificadas de `Qwen3-8B-Q4_K_M.gguf` no **`Apple M3 Ultra` (`ARM64` `macOS`)**, teletransportar `133,473 B` (cache `KV` inteiro `WLIQKV01` + extensões solidificadas) e decodificar `8` tokens remotamente no **`AMD Zen 5` (`x86_64` `Linux`: `169.2 µs/tok`, `5,910 tok/s`, `710.8 mJ` `reported_j` via `RAPL`)** ou no **`Qualcomm QCM6490` (borda `ARM64` de `2.89 W`: `713.3 µs/tok`, `1,402 tok/s`, `22.4 mJ` `measured_j` via `qcom_pmic` = `31.74×` menos joules na decodificação)** produz o **idêntico resumo `BLAKE3` de `256` bits de `KV` e tokens** `3e59fcdab5a466a837ed1237dfeda3c015789e79f8b67f2bf6b1c8e3e876641b`, demonstrando que o pré-preenchimento de prompt intensivo em computação e a decodificação de tokens de baixa potência na borda podem dividir-se livremente entre fabricantes de chips `x86_64` e `ARM64` sem deriva de ponto flutuante no cache `KV`.

---

<div id="5-comparison-against-cross-platform-compiler-stacks-and-global-replication-paths" class="anchor-alias" aria-hidden="true"></div>

## 5. Comparação com pilhas de compiladores multiplataforma e caminhos globais de replicação

<div id="51-five-axis-comparison-against-cuda-sycloneapi-openclvulkan-and-tvmiree" class="anchor-alias" aria-hidden="true"></div>

### 5.1 Comparação em cinco eixos com `CUDA`, `SYCL`/`oneAPI`, `OpenCL`/`Vulkan` e `TVM`/`IREE`

As camadas de portabilidade existentes resolvem a *execução de código* em múltiplos aceleradores, mas deixam sem solução o determinismo bit a bit entre fabricantes (`H_proc = 0`), a paridade em CPUs big-endian/de `32` bits e a segurança bare-metal `#![no_std]` (`Literature / Reported` e `Measured`):

| Pilha de portabilidade | Escopo suportado de `CPU` e aceleradores | Identidade de saída bit a bit entre fabricantes (`H_proc = 0`) | Suporte a big-endian (`MSB`) e `32` bits | `TCB` de tempo de execução e viabilidade bare-metal `#![no_std]` |
|---|---|---|---|---|
| **`CUDA` + `cuDNN` / `TensorRT`** | Fabricante único (apenas GPUs `NVIDIA`) | Sofre deriva entre gerações de GPU (`Hopper` vs. `Blackwell`) sob autoajuste de espaço de trabalho | Nenhum (apenas host `x86_64`/`ARM64` `LSB` de `64b`) | Tempo de execução fechado em `C++` de múltiplos `GB` + driver proprietário de kernel |
| **`SYCL` / Intel `oneAPI` / `HIP`** | Backends `Intel`, `AMD` e parcial para `NVIDIA` | Reduções em ponto flutuante variam conforme o tamanho de subgrupo/wavefront (`32` vs. `64`) | Foco em host `LSB` de `64b` | Amplo tempo de execução de host `LLVM`/`DPC++` com `std` |
| **`OpenCL` / `Vulkan` Puro (`FP16`/`FP32`)** | Amplo alcance em `GPU`/`DSP` de desktop e dispositivos móveis | `FMA` `FP16`/`FP32` não fixado e operações atômicas de grupo de trabalho divergem em `1-10+ ULP` | Premissas little-endian em buffers são comuns | Exige driver no host; seguro apenas quando restrito a `WGSL`/`SPIR-V` inteiros exatos (caminho do `waiOS`!) |
| **`Apache TVM` / `MLIR-IREE`** [10] | Compilador de tensores multibackend (`CPU`, `GPU`, `Vulkan`, `Metal`, `MCU` `microTVM`) | Otimiza vazão (`autotvm`), permitindo arredondamento em ponto flutuante dependente do escalonamento | Principalmente `LSB` de `32b`/`64b`; `s390x`/`SPARC` big-endian raramente verificados por porta `BLAKE3` | O tempo de execução em C do `IREE` é compacto (`~50 KB`), mas carece de recibos de Merkle de `0` bits em `11` `ISA`s e joules do `Cinder` |
| **Ampulheta `waiOS` + `JouleDB` + `RCE`** | **`11` `ISA`s de `CPU` (`32/64b`, `LSB/MSB`) + `14` famílias de malhas (`GPU` de `4` fabricantes, `NPU`, `FPGA`, `PIM`, `QPU`)** | **Identidade `BLAKE3` de `0` bits (`840d67d0...` em `11/11` `CPU`s; `75c803d6...` em `4/4` `GPU`s)** | **`3 / 3` Big-Endian (`s390x`, `POWER BE`, `SPARC V9`) + `2 / 2` de `32b` exatos** | **`#![no_std]` `#![forbid(unsafe_code)]`**; inicializa a frio em `PD` do `seL4` e no `Cortex-M55` |

<div id="52-reproducible-physical-silicon-replication-pathways-beyond-local-lab-hosts" class="anchor-alias" aria-hidden="true"></div>

### 5.2 Caminhos reproduzíveis de replicação em silício físico além dos hosts locais de laboratório

Para permitir que pesquisadores externos estendam nossos `3` hosts físicos de laboratório (`Apple M3 Ultra`, `AMD Zen 5`, `NVIDIA Jetson Thor`, além de `Qualcomm QCM6490` e `Alif DK-E7`) para placas físicas não `x86`/não `Arm` sem barreiras de investimento de capital, a Tabela 5.2 documenta bancadas de teste remotas e de hardware aberto verificadas correspondentes aos alvos `ELF` externos da Tabela 3.1:

| Família alternativa de `ISA` / malha | Bancada acessível de silício físico (`2025-2026`) | Comando de verificação e selo `BLAKE3` esperado |
|---|---|---|
| **`RISC-V 64` (`RV64GC` / `RVA23`)** | `RISC-V` bare-metal Scaleway `EM-RV1` (`fr-par-2`), `DeepComputing` Framework `DC-ROMA III`, `SpacemiT K1/K3` | `cargo run --release --example h32_alt_isa_revolution_gauntlet` $\to$ `840d67d0...52d18956d` |
| **`OpenPOWER v3.1` (`ppc64le` / `ppc64`)** | VMs comunitárias gratuitas `IBM POWER10` do Oregon State University Open Source Lab (`OSU OSL`) e `Raptor Talos II` | Execução nativa `VSX`/`MMA` no `POWER10` $\to$ `840d67d0...52d18956d` |
| **`IBM Z s390x` Big-Endian (`MSB`)** | `IBM LinuxONE Community Cloud` (instâncias Linux `s390x` em `z16` / `z17`) | Confirma o selo inteiro `840d67d0...52d18956d` + `f32` nativo de `0` `ULP` no `z16` (`NUM-F1`) |
| **`LoongArch64` (`LA64` `LSX`/`LASX`)** | Placas Mini-ITX comerciais `Loongson 3A6000` / `2K3000` (`Debian`/`Arch` `loongarch64`) | Execução nativa `LSX` de `128b` $\to$ `840d67d0...52d18956d` |
| **`Tensix` Espacial e `UPMEM` `DRAM-PIM`** | Koyeb Serverless `Tenstorrent Wormhole n300s` (`TT-Metalium`) e servidores `UPMEM` Cloud `DDR4` de `2,560` DPUs | `Block64` em `SRAM` local de `1.5 MB` e `BinaryHV` `XOR+POPCNT` dentro da `DRAM` |
| **Soft-Cores Abertos em `FPGA` (`VexRiscv` + `CFU`)** | `AMD Kria KV260` (`XCK26`) e `Artix-7` (cadeia de ferramentas `openXC7` livre de licenças) | `LUT6` em hardware + `1,248 × DSP48E2` (`R0` + `R3` exato bit a bit) |

<div id="53-five-rule-engineering-checklist-for-endian--and-word-width-invariant-systems" class="anchor-alias" aria-hidden="true"></div>

### 5.3 Lista de verificação de engenharia em cinco regras para sistemas invariantes à ordem de bytes e à largura de palavra

Destilar a habilitação em onze arquiteturas do `waiOS-H32` em uma disciplina reutilizável de engenharia resulta em cinco regras concretas que eliminam falhas de portabilidade no Dia 0 em `ISA`s desconhecidas:

1. **Proibir conversões brutas de ponteiros de estruturas (`#![forbid(unsafe_code)]` + `from_le_bytes` / `to_le_bytes` explícitos).** Cada cabeçalho persistente ou de rede (`WAIOS-SLS-ZC1`, `JSYN-v1`) decodifica palavras de largura fixa por meio de arranjos canônicos de bytes em little-endian, compilando para uma carga de custo zero em alvos `LSB` e uma única instrução de hardware de inversão de bytes em alvos `MSB` (`s390x`, `OpenPOWER BE`, `SPARC V9`).
2. **Nunca alimentar `usize` ou `isize` diretamente em hashes criptográficos ou quadros binários.** Normalize todos os comprimentos de fatias e deslocamentos para `u64` explícito (`(len as u64).to_le_bytes()`) para que alvos de `32` bits (`i686`, `ARMv7`, `RV32IMAC`, `UPMEM`) e de `64` bits emitam resumos de Merkle idênticos.
3. **Manter reduções internas associativas ou explicitamente fixadas em árvore.** Utilize anéis inteiros exatos (`R0` a `R6`, `Q24`, Kulisch de `4,352` bits) ou o `Ring R8` verticalmente vetorizado (árvores em pares `[f32; 8]`) de modo que larguras variáveis de vetores em hardware (`LSX`/`NEON` de `128b` vs. `AVX-512` de `512b` vs. `RVV 1.0` `VLA`) jamais permutem a ordem de arredondamento.
4. **Expressar laços paralelismo-de-dados sobre empréstimos de fatias em vez de intrínsecos de fabricantes.** Laços seguros em blocos fixos (`&[u64; 157]`, `&[u8; 64]`) permitem ao `LLVM` emitir instruções nativas `RVV 1.0` + `Zbb` (`632` ops) e `LoongArch LSX` automaticamente, sem dívida técnica de assembly condicional via `#cfg`.
5. **Segregar a conformidade funcional em `QEMU` (`unmetered`) da telemetria em barramentos físicos (`measured_j` / `reported_j`).** Nunca extrapolar contagens de instruções emuladas em alegações sintéticas de potência.

---

<div id="6-falsification-criteria-and-open-engineering-boundaries" class="anchor-alias" aria-hidden="true"></div>

## 6. Critérios de falsificação e fronteiras abertas de engenharia

Cada afirmação entre `ISA`s neste estudo é acompanhada de uma condição explícita de refutação (`ISA-F1` a `ISA-F5`) e de uma distinção franca entre emulação funcional e medição em silício físico:

| ID do falsificador | Afirmação sob teste | Condição concreta de refutação | Estado empírico atual e fronteira em aberto |
|---|---|---|---|
| **`ISA-F1`** · *Paridade em Silício Externo Físico vs. Conformidade em `QEMU`* | Placas físicas `RISC-V RVA23`, `LoongArch 3A6000`, `IBM POWER10`, `IBM Z z16` e `LEON4 SPARC V9` emitem o resumo exato `840d67d0...52d18956d` observado nos binários ELF sob `QEMU` | Executar o binário `ELF` compilado em silício físico nativo para qualquer um dos `8` alvos não locais de `ISA` diverge em `>= 1` bit de `840d67d0...` | `3` hosts físicos (`M3 Ultra`, `Zen 5`, `Jetson Thor` + `QCM6490` e `Alif DK-E7` em estudos complementares) verificados em silício real; execuções em placas físicas bare-metal `Scaleway EM-RV1` (`RISC-V`), `OSU OpenPOWER` (`POWER10`), `IBM LinuxONE` (`s390x`) e `Loongson 3A6000` compõem a fila ativa de validação em hardware |
| **`ISA-F2`** · *Honestidade Estrita de Conformidade `unmetered`* | Execuções de `ISA` externa sob `QEMU` jamais reportam valores fabricados ou extrapolados em joules | Qualquer entrada de livro-razão atribui `measured_j` ou `reported_j` a um alvo `QEMU` em modo de usuário ou de sistema em vez de `unmetered` (`board_metered: false`) | Estritamente imposto em `results/h32_alt_isa_revolution_proof.json` e na Tabela 3.1: somente hosts físicos dotados de sensores `TI INA238`, `RAPL` ou `XNU AMU` emitem valores de energia |
| **`ISA-F3`** · *Desempenho de Autovetorização vs. Unidades Matriciais Ajustadas à Mão* | O Rust portável `#![forbid(unsafe_code)]` autovetoriza de forma limpa para `RVV 1.0` (`632` ops) e `LSX` (`128b`), mas blocos matriciais de produto externo (`AMX`, `SME2`, `POWER10 MMA`) requerem rebaixamento explícito em blocos | Supor que a autovetorização escalar/vetorial do `LLVM` atinja automaticamente extensões de registradores matriciais 2D (`Intel AMX` `TMUL`, `Arm SME2`, `POWER10 MMA`) sem intrínsecos de backend do compilador ou rebaixamento via `MLIR` | Francamente delimitado: o `LLVM` autovetoriza `SIMD` 1D (`AVX-512`, `NEON`, `RVV 1.0`, `LSX`, `VSX`), ao passo que registradores de blocos matriciais 2D exigem emissores dedicados de backend `Ring R3` protegidos por capacidades |
| **`ISA-F4`** · *Teto de Endereçamento em `MCU`s de `16` Bits e Sub-`32` Bits* | Os anéis centrais `#![no_std]` do `waiOS` compilam de forma limpa até `ARMv7`, `i686`, `RV32IMAC` e `Cortex-M55` de `32` bits | Implantar extensões completas `Block64` de `41,824 B` em microcontroladores ultracompactos `MSP430` de `16` bits (`2-8 KB` de `FRAM`) transborda o espaço de endereçamento sem transmissão em microblocos | Alvos de `32` bits e `64` bits passam sem modificação; `MCU`s de `8`/`16` bits com menos de `16 KB` requerem microcofres `BenesLUT6` em `R0` (`<= 4 KB`) |
| **`ISA-F5`** · *Superfície de Defeitos em Backends do `LLVM` para Alvos de Nicho* | A comparação `BLAKE3` entre `ISA`s captura erros de compilação em backends menos exercitados do `LLVM` (`sparc64`, `powerpc64` `BE`, `loongarch64`) | Um defeito de seleção de instruções do `LLVM` em um backend Tier-2/Tier-3 altera silenciosamente o fluxo de controle em entradas não testadas fora da suíte da bateria | Mitigado pela combinação da execução diferencial em `11` alvos com a compilação soberana com zero `LLVM` (emissor direto `openIE-dev/rce` para `4` `ISA`s [11]) e a extração funcional `Charon`/`Aeneas` para `Lean 4` ([`/papers/rust-to-lean-six-kernel-extraction/`](/papers/rust-to-lean-six-kernel-extraction/)) |

---

<div id="references" class="anchor-alias" aria-hidden="true"></div>

## Referências

<ol data-refs>
<li>RISC-V International, <i>RISC-V RVA23 Profile Specification (`RVA23U64` and `RVA23S64`, mandating `RVV 1.0` Vector and `Zbb`/`Zvbb` Bit-Manipulation Extensions)</i>, Ratified Standard, October 2024. https://riscv.org/specifications/ratified/</li>
<li>Y. Xu, Z. Yu, D. Tang, G. Chen, L. Chen, L. Gou, Y. Jin, Q. Li, X. Li, Z. Li, et al., "Towards developing high performance RISC-V processors using agile methodology (`XiangShan` / `Kunminghu`)," in <i>55th IEEE/ACM International Symposium on Microarchitecture (MICRO)</i>, pp. 1178-1199, 2022, and <i>Kunminghu-v3</i> open RTL releases, Beijing Institute of Open Source Chip, 2025-2026.</li>
<li>OpenPOWER Foundation and IBM Corporation, <i>Power ISA Version 3.1C (`VSX` and Matrix-Multiply Assist `MMA` Architecture)</i>, 2024-2025. https://openpowerfoundation.org/specifications/isa/</li>
<li>Loongson Technology Corporation, <i>LoongArch Reference Manual Volume 1: Basic Architecture (`LA64`, `LSX` 128-bit and `LASX` 256-bit Vector Extensions)</i>, and Rust `loongarch64-unknown-linux-gnu` Tier-2 platform documentation, 2023-2026.</li>
<li>Tenstorrent Inc., <i>TT-Metalium Low-Level Programming Model and Tensix Tile Architecture (`Wormhole` and `Blackhole`)</i>, open-source documentation, 2024-2026. https://github.com/tenstorrent/tt-metal</li>
<li>D. Abts, J. Ross, J. Sparling, M. Wong-VanHaren, M. Baker, T. Hawkins, A. Bell, J. Thompson, T. Kahsai, G. Kimmell, et al., "Think fast: A tensor streaming processor (`TSP` / `Groq LPU`) for accelerating deep learning workloads," in <i>47th ACM/IEEE Annual International Symposium on Computer Architecture (ISCA)</i>, pp. 145-158, 2020. doi:10.1109/ISCA45697.2020.00023</li>
<li>J. Gómez-Luna, I. El Hajj, I. Fernandez, C. Giannoula, G. F. Oliveira, and O. Mutlu, "Benchmarking a new paradigm: Experimental analysis and characterization of a real processing-in-memory system (`UPMEM DRAM-PIM`)," <i>IEEE Access</i> 10, pp. 52565-52608, 2022. doi:10.1109/ACCESS.2022.3174101</li>
<li>C. Papon, "VexRiscv and NaxRiscv: Open-source SpinalHDL RISC-V processors with Custom Function Unit (`CFU`) extensions," SpinalHDL open-source hardware repository, 2018-2026. https://github.com/SpinalHDL/VexRiscv</li>
<li>Open Interface Engineering, "The Language Constellation: 12,117 Catalogued Languages and 270 Measured Tree-Sitter Grammars Across 131 Universal Constructs," <code>openIE-dev/rce</code> commit <code>258cbb11</code>, 2026. <a href="/constellation/">/constellation/</a></li>
<li>T. Chen, T. Moreau, Z. Jiang, L. Zheng, E. Yan, H. Shen, M. Cowan, L. Wang, Y. Hu, L. Ceze, C. Guestrin, and A. Krishnamurthy, "TVM: An automated end-to-end optimizing compiler for deep learning," in <i>13th USENIX Symposium on Operating Systems Design and Implementation (OSDI)</i>, pp. 578-594, 2018; The IREE Authors, <i>MLIR-IREE Compiler and Runtime</i>, 2020-2026.</li>
<li>Open Interface Engineering, "Pipelines for Computer Automation of Software Development and Maintenance (Sovereign Zero-LLVM 4-ISA Backend)," 2026. <a href="/papers/software-automation-pipelines/">/papers/software-automation-pipelines/</a></li>
</ol>
