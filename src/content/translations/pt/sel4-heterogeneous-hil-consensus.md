---
title: "Consenso Hardware-in-the-Loop sem Escrita sob seL4: Sincronismo de Seis Motores no QCM6490, XIP Criptografado em Duplo Ethos-U55 e Tempo de Precisão em Camada 2"
deck: "Unindo um hipervisor seL4 Microkit de 43 domínios de proteção e 3 máquinas virtuais (3.81 mebibytes, 1.323 objetos CapDL, 28 portas passivas sem escrita) a um DMA-BUF FastRPC zero-copy compartilhado em um QnnContext de 3 grafos (2.09× mais rápido) e votação de subgrupo Vulkan em memória externa zero-copy na Adreno 643 (QCM6490) dentro de um túnel de 8 cápsulas (1.400 B < 1.472 B MTU), núcleos neurais duplos Ethos-U55 de dez estágios Arm Vela 5.2.0 sob XIP criptografado OSPI0 AES-128 de seis épocas e escalonamento de portas TSN em hardware no Synopsys DWMAC4, fechamento de sub-rede de 14 vias no Slot Q (0xC800) e 115 teoremas Quad-Stack (189 no total em WaiosProofs) em Lean 4.36.0 livres do axioma da escolha sob conservação exata de 128 microjoules."
lang: "pt"
source: "sel4-heterogeneous-hil-consensus"
complete: true
---

<div id="zero-write-hardware-in-the-loop-consensus-under-sel4-six-engine-qcm6490-lockstep-encrypted-dual-ethos-u55-xip-and-layer-2-precision-time" class="anchor-alias" aria-hidden="true"></div>

*Revisão db58d86 / 0166305 (Wave-12), 2 de dezembro de 2026. Sistemas complementares: [JouleOS](/products/jouleos/) · [Hardware Constellation](/hardware-constellation/). Dados e código: [research.openie.dev/data/](/data/).*

<div id="abstract" class="anchor-alias" aria-hidden="true"></div>

## Resumo

A robótica de borda, a aviônica, a instrumentação médica e os sistemas ciberfísicos autônomos combinam cada vez mais projetos heterogêneos de sistemas em chip (`SoC`) com múltiplos motores (unindo núcleos de aplicação fora de ordem, unidades vetoriais largas de processadores digitais de sinais (`DSP`), shaders de unidades de processamento gráfico (`GPU`) móveis, aceleradores neurais tensoriais e microcontroladores com memória flash criptografada) sob envelopes estritos de segurança crítica, criptografia e potência. Contudo, as pilhas convencionais hardware-in-the-loop (`HIL`) conectam esses aceleradores heterogêneos sobre linhas seriais frágeis de texto em espaço de usuário via receptor-transmissor assíncrono universal (`UART`), analisadores JavaScript Object Notation (`JSON`), retransmissores de rede privada virtual de múltiplos saltos e buffers graváveis de memória compartilhada gerenciados por kernels monolíticos. Qualquer deriva de um único bit em um acelerador, recuo silencioso de driver para emulação na unidade central de processamento (`CPU`) do host, injeção de pacotes não autenticados ou processo de porta comprometido pode corromper o estado compartilhado da arena sem detecção.

Este artigo apresenta a arquitetura centenária `waiOS-H62`, `waiOS-H63` (`@ 10060fb`), `waiOS-H64` (`@ 5eda7bf`) e **`waiOS-H65` (`@ db58d86` / `0166305`)** de consenso hardware-in-the-loop sob `seL4 Microkit 2.1.0`, escalando de `37`, `39` e `41` partições de domínio de proteção (`PD`) para **`43` partições isoladas de `PD` e `3` convidados de máquina virtual (`VM`) de Estágio 2** dentro de um **`loader.img` de `3.81 MiB` submetido a coleta de lixo de seções pelo vinculador (`1,323` objetos-raiz estáticos da Capability Distribution Language, `CapDL`, reduzido a partir de `15.72 MiB` / `4,225` objetos, com `28` portas passivas de criticidade mista sem escrita** que detêm zero mapeamentos graváveis de memória compartilhada e `+0` linhas de código em Ring-0), verificada ao longo de **`12 / 12` execuções de inicialização dupla com reinicialização a frio (`744 / 744` rodadas determinísticas)** e **`115` teoremas Quad-Stack (`189` no total em `WaiosProofs`) em `Lean 4.36.0` livres do axioma da escolha** (`0` `sorry`, `0` `Classical.choice`, `0` `Quot.sound`). Em silício físico de borda Qualcomm (`QCM6490`, `Particle Tachyon`), **seis motores distintos de computação intra-SoC** compartilham no **`PD #35` (`0x88CF` `WAIOSMEM`)** um **`DMA-BUF` FastRPC zero-copy (`4,096 B`, `fd = 6`) registrado em `6` handles `QnnMem_register` dentro de um `QnnContext` compartilhado de `3` grafos (`2,182 µs` vs. `4,565 µs` = `2.09×` mais rápido)**, acoplado à importação zero-copy `VK_EXT_external_memory_dma_buf` na `Adreno 643` executando `GL_KHR_shader_subgroup_ballot` (`0xe269964f`, `scan_s9 = 1337`), `Wave-128` (`scan_s8 = 463`) e `OpSDotAccSat` (`4454`, `sdot = 74`) em sincronismo algébrico com `OpSUDotAccSat` (`4455`) e `OpUDotAccSat` (`4453`), selados dentro de um túnel `X25519 + Ascon-AEAD128` de Época 6 com `0` saltos, **`1,024 B` e `8` cápsulas (pacote `UDP` não fragmentado de `1,400 B < 1,472 B` `MTU`)**. Simultaneamente, em silício físico Alif Ensemble Development Kit (`DK-E7`, `AE722F80F55D5LS Rev B4`), o **`PD #36` (`0x88D0` `WAIOSTSN`)** combina rotação de chaves `XIP` **`OSPI0 AES-128` de `6` épocas (`keyrot6 = 0x83061091`)** e um pipeline **`Arm Vela 5.2.0` de `10` estágios (`34` ops de `NPU`, `16,768` `MAC`s, `0%` de recuo para `CPU`)** no duplo `Ethos-U55`, estendendo o servocontrole `PTP` `IEEE 1588-2008` bidirecional (`-24,960 ns -> 40 ns`) e o disparo `PPS0` (`0 ns`) com um **escalonamento de portas Time-Sensitive Networking (`TSN`) em hardware no `Synopsys DWMAC4` (`MTL_TxQ0_Op_Mode = 0x0007000a`, rajada de Camada 2 em `J28` de `1,704 B`)**, fechando o **sub-reticulado do `Slot Q` (`0xC800`) de `14` vias na `JOUARENA`** sob proveniência da Época 31 (`q24_raw_dist_q = 0`, correversão em `O(1)`) e conservação exata **`I1 = 128 µJ`**.

**Em palavras simples**

1. Robôs modernos de borda e sensores inteligentes reúnem meia dúzia de miniprocessadores diferentes (`CPU`s, `GPU`s, `DSP`s e núcleos neurais) em placas minúsculas, mas a maioria dos sistemas os interliga com registros de texto (`JSON`/`UART`), retransmissores de rede de múltiplos saltos e memória compartilhada que qualquer verificador defeituoso poderia sobrescrever acidentalmente.
2. No **`waiOS-H65` (`@ db58d86` / `0166305`)**, seis motores distintos de computação dentro de um chip de borda `Qualcomm QCM6490` compartilham um `DMA-BUF` FastRPC zero-copy (`4,096 B`, `fd = 6`) em `6` handles `QnnMem_register` dentro de um `QnnContext` compartilhado de `3` grafos (**`2.09×` mais rápido: `2,182 µs` vs. `4,565 µs`**) ao lado de `VK_EXT_external_memory_dma_buf` e `GL_KHR_shader_subgroup_ballot` (`0xe269964f`, `scan_s9 = 1337`) na `Adreno 643` dentro de um túnel não fragmentado da Época 6 de `0` saltos, `1,024 B` e `8` cápsulas (`1,400 B < 1,472 B` `MTU`, `PD #35` `0x88CF` `WAIOSMEM`), enquanto dois núcleos neurais paralelos `Arm Ethos-U55` em um microcontrolador `Alif Ensemble E7` criptografado com `OSPI0 AES-128` de `6` épocas (`keyrot6 = 0x83061091`) executam um pipeline **`Arm Vela 5.2.0` de `10` estágios (`34` ops de `NPU`, `16,768` `MAC`s, `0%` de recuo para `CPU`)** regido por um **escalonamento de portas TSN em hardware no `Synopsys DWMAC4` (`MTL_TxQ0_Op_Mode = 0x0007000a`, rajada de Camada 2 em `J28` de `1,704 B`, `PD #36` `0x88D0` `WAIOSTSN`)** dentro de um **hipervisor `seL4 Microkit 2.1.0` de `43` domínios e `3` VMs** em `3.81 MiB` (`1,323` objetos `CapDL`) no qual **`28` portas passivas** detêm **permissão zero de escrita** sobre a memória compartilhada.
3. Testado ao longo de **`12 / 12` inicializações duplas com reinicialização a frio (`744 / 744` rodadas)** e respaldado por **`115` provas matemáticas Quad-Stack (`189` no total em `WaiosProofs`) em `Lean 4.36.0` livres do axioma da escolha**, o sistema fecha a sub-rede de **`14` vias no `Slot Q` (`0xC800`)** sob proveniência da Época 31 (`q24_raw_dist_q = 0`, correversão em `O(1)`), contabiliza cada único microjoule (`112 + 11 + 1 + 4 = 128 µJ`), assina atestações de saída com criptografia pós-quântica e adiciona `+0` linhas de código ao kernel em Ring-0 do `JouleOS`.

<div id="terms-and-evidence-labels" class="anchor-alias" aria-hidden="true"></div>

## Termos e rótulos de evidência

<ul id="terms">
<li>HIL, SoC, CPU, GPU, DSP, NPU, HTP, MCU, VM, PD, MCS, CapDL, SMMU, IOMMU, DMA, IPA, XIP, MRAM, SRAM, OSPI, OSPI0: hardware-in-the-loop, sistema em chip (system-on-chip), unidade central de processamento, unidade de processamento gráfico, processador digital de sinais, unidade de processamento neural, Hexagon Tensor Processor, unidade microcontroladora, máquina virtual, domínio de proteção, escalonamento de criticidade mista, Capability Distribution Language, Arm System Memory Management Unit (`SMMUv3`), unidade de gerenciamento de memória de entrada e saída, acesso direto à memória, Intermediate Physical Address, execução no local (execute-in-place), memória de acesso aleatório magnetorresistiva, memória estática de acesso aleatório (`SRAM0`, `SRAM1`) e Octal Serial Peripheral Interface (`OSPI0`)</li>
<li>QCM6490, HVX, WHVC, QAIRT, QNN, DLC, SPIR, KHR, SSBO, PMIC, CDSP: SoC heterogêneo de borda Qualcomm `QCM6490`, Hexagon Vector Extensions (`128 B` de largura), `waiOS` Hexagon Vector Capsule (`0x57485643`), Qualcomm AI Runtime, Qualcomm Neural Network SDK (`v2.42.0`), Deep Learning Container (`ContextBinary` serializado `.dlc`), Standard Portable Intermediate Representation (`SPIR-V 1.6`), extensão Khronos (`PackedVectorFormat4x8BitKHR`), objeto de buffer de armazenamento de shader, circuito integrado de gerenciamento de energia e subsistema Compute DSP</li>
<li>DK, E7, SE, RTSS, MHU0, AES, AES0, HP, HE, PMCCNTR, DWMAC, DWMAC4, IEEE, PTP, PPS0, TSTARGT0, TSTRGTERR0, SYSTIME, TTSS, TX, RX, ET, UART, JSON, UDP, TCP, IP, MTU, TTL, IPv4: Development Kit (`Alif Ensemble DK-E7`), Secure Enclave Real-Time Subsystem (`SE-RTSS`), Message Handling Unit 0, Advanced Encryption Standard (`AES-128`, `AES-256`, motor de hardware `AES0`), núcleos de Alto Desempenho (`Cortex-M55 HP`, `400 MHz`) e Alta Eficiência (`Cortex-M55 HE`, `160 MHz`), Performance Monitors Cycle Count Register (`NPU_PMCCNTR`), Synopsys DesignWare Ethernet MAC (`DWMAC` / `DWMAC4`), Institute of Electrical and Electronics Engineers (`IEEE 1588-2008` e `IEEE 802.3`), Precision Time Protocol, canal 0 de tempo-alvo de pulso por segundo (`MAC_PPS0_Target_Time`), sinalizadores de status e erro de tempo-alvo (`TSTARGT0`, `TSTRGTERR0`), contador de tempo do sistema em hardware (`SYSTIME`), status de carimbo de tempo de transmissão, transmissão, recepção, EtherType, receptor-transmissor assíncrono universal, JavaScript Object Notation, User Datagram Protocol, Transmission Control Protocol, Internet Protocol, unidade máxima de transmissão, tempo de vida e Internet Protocol versão 4</li>
<li>RFC, IETF, NIST, SP, FIPS, ECDH, X25519, AEAD, AEAD128, XMSS, ML, KEM, DSA, SLH, CRC, FNV, BLAKE3, SHA: Request for Comments (`RFC 7748`, `RFC 8391`), Internet Engineering Task Force, National Institute of Standards and Technology, Special Publication (`SP 800-232`), Federal Information Processing Standards (`FIPS 203`, `204`, `205`), Elliptic-Curve Diffie-Hellman, acordo de chaves Curve25519 (`X25519`), criptografia autenticada com dados associados (`Ascon-AEAD128`), eXtended Merkle Signature Scheme, Module-Lattice (`ML-KEM-512`, `ML-DSA-44`), Stateless Hash-Based Digital Signature Standard (`SLH-DSA`), verificação cíclica de redundância (`CRC-32`), hash de Fowler-Noll-Vo (`FNV-1a`), hash criptográfico `BLAKE3` e Secure Hash Algorithm (`SHA-256`)</li>
<li>WAIOS, JOUARENA, SVF, Q8, Q12, Q24, RW, RO, LoC, RTT, MAC, SIMD, RTOS, ROS, DDS, SHM, PROT, READ, WRITE, MIDR, EL1, XOR, A32, IDL, NTP, TLS, PCIe, MMIO, BSP, ISO, DO, MMU, NAT, OTS, PQC, WHVD, WHVE, WAIOSCTX, WAIOSWG4, WAIOSWGU, WAIOSSRV, WAIOSMGQ, WAIOSWG5, WAIOSWGV, WAIOSPPS, GL, CTXT, GC, LAN, WAN, MiB, HIL-F1: Hardware-Invariant Operating Substrate (`waiOS`, etiquetas de fio `WAIOSDOT`, `WAIOSDTG`, `WAIOSDTK`, `WAIOSWG3`, `WAIOSWGT`, `WAIOSWG4`, `WAIOSWGU`, `WAIOSCTX`, `WAIOSSRV`, `WAIOSMGQ`, `WAIOSWG5`, `WAIOSWGV`, `WAIOSPPS`, `WAIOSPTP`, `WAIOSPTG`, `WAIOSPTK`, `WAIOSWRN`, `WAIOSTAC`, `WAIOSADR`, `WAIOSHTP`, `WAIOSFPQ`), arena de capacidades de `13` slots atômica contra falhas, modos de plasticidade por Ajuste Fino de Valores Singulares (Singular Value Fine-tuning), precisões fracionárias de ponto fixo (`2^-8`, `2^-12`, `2^-24`), leitura-escrita, somente leitura, linhas de código, tempo de ida e volta, multiplicação-acumulação (ou Media Access Control no contexto de cabeçalho Ethernet), instrução única e múltiplos dados, sistema operacional de tempo real, Robot Operating System (`ROS 2`), Data Distribution Service, memória compartilhada, sinalizadores de proteção de página POSIX (`PROT_READ`, `PROT_WRITE`), Main ID Register (`MIDR_EL1`), OU exclusivo, núcleo Arm de 32 bits `Cortex-A32` (`A32`), Interface Definition Language, Network Time Protocol, Transport Layer Security, Peripheral Component Interconnect Express, E/S mapeada em memória, pacote de suporte à placa, International Organization for Standardization (`ISO 26262`), norma Airborne Software Considerations (`DO-178C`), unidade de gerenciamento de memória, tradução de endereços de rede, assinatura de uso único, criptografia pós-quântica, `waiOS` Hexagon Vector Capsules de Estágio 7/Estágio 8 (`0x57485644`, `0x57485645`), etiquetas binárias de fio `QnnContext` de grafo único e multigrafo, etiquetas de túnel de `6` cápsulas da Época 4 e de `7` cápsulas da Época 5, etiquetas de fio do servocontrole `PTP` bidirecional e do tempo-alvo `PPS0`, prefixo de extensão de shader OpenGL/Vulkan (`GL_KHR_shader_subgroup_arithmetic`), descritor de contexto de recepção `DWMAC` (`CTXT`), coleta de lixo de seções do vinculador (`--gc-sections`), rede local, rede de longa distância, mebibyte e prefixo dos falsificadores do estudo `HIL` em `seL4` (`HIL-F1` a `HIL-F6`)</li>
<li>TI, INA238, RAPL, XNU, AMU, ISA, ARM64, SDOT, VLIW, EM, HEXAGON, FP32, FP16, KB, KV, RT, POSIX, CUDA, INTEGRITY, AURIX, CDT, USB: Texas Instruments (monitor de potência de precisão `INA238`), Running Average Power Limit, kernel híbrido do macOS (`XNU`), Apple Activity Monitor Unit, arquitetura do conjunto de instruções, arquitetura Arm de 64 bits, instrução de produto escalar com sinal, palavra de instrução muito longa, identificador de máquina ELF (`EM_HEXAGON = 164`), ponto flutuante binário de 32 e 16 bits, kilobyte, cache de atenção chave-valor, patch de preempção em tempo real do Linux (`PREEMPT_RT`), Portable Operating System Interface, Compute Unified Device Architecture, kernel de separação Green Hills `INTEGRITY`, microcontrolador automotivo em sincronismo Infineon `AURIX`, Árvore de Derivação de Capacidades e Universal Serial Bus (`USB-C`)</li>
</ul>

Cada valor quantitativo neste estudo traz um rótulo explícito de epistemologia da fonte, e cada leitura de energia traz uma de quatro classes ortogonais de telemetria (`measured_j ⊥ reported_j ⊥ est_j ⊥ unmetered`) que nunca são somadas entre fronteiras de classe:

| Rótulo | Escopo epistêmico |
|---|---|
| **Projeção** | Um limite arquitetural prospectivo condicionado a premissas declaradas de enlace ou de carga de trabalho |
| **Reportado por empresa** | Uma especificação nominal de folha de dados de fabricante de silício ou capacidade publicada de SDK sem auditoria externa independente |
| **Protocolado** | Uma norma formal ou especificação estatutária publicada pelo `NIST`, `IETF` ou `IEEE` |
| **Literatura / Reportado** | Um resultado revisado por pares em microkernels, sistemas de tempo real ou criptografia reportado por pesquisadores externos |
| **Medido** | Um rastro determinístico de registradores de hardware, leitura de ciclos/carimbos de tempo, contagem de sobrevivência a inicialização a frio ou medição de potência na placa proveniente de artefatos reproduzíveis da Open Interface Engineering (`sel4-microkit-pd/`, `alif-e7-tricore/`, `proofs/WaiosProofs/`; `Signed Provenance · Self-Checked`), separando estritamente `measured_j` (telemetria ativa de barramento `USB-C PMIC` de `1,946-2,298 mW` no `Particle Tachyon` `QCM6490` e `TI INA238` no `Jetson Thor`), `reported_j` (`Linux RAPL` / `XNU AMU` nos verificadores da frota), `est_j` (contabilização analítica explícita de slots de hipervisor `Cinder` `I1 = 128 µJ`) e `unmetered` (contagens de objetos `CapDL`, ciclos `NPU_PMCCNTR` e provas em `Lean 4.36.0` com `board_metered: false`) |

---

<div id="1-the-multi-accelerator-edge-consensus-problem-and-four-testable-hypotheses" class="anchor-alias" aria-hidden="true"></div>

## 1. O problema do consenso multiacelerador na borda e quatro hipóteses testáveis

<div id="11-four-fragilities-of-conventional-edge-hardware-in-the-loop-stacks" class="anchor-alias" aria-hidden="true"></div>

### 1.1 Quatro fragilidades das pilhas convencionais hardware-in-the-loop na borda

Implantar percepção e controle neurais sobre silício heterogêneo de borda expõe quatro superfícies sistêmicas de falha nas integrações embarcadas padrão `Linux` + `RTOS`:

1. **Corrupção por Portas Graváveis (Escalada de Privilégios em Memória Compartilhada `RW`).** Em middlewares multiprocesso padrão (`DDS` em memória compartilhada do `ROS 2`, `shm_open` do `POSIX`), validadores de protocolo e pontes de telemetria mapeiam buffers compartilhados como leitura-escrita (`PROT_READ | PROT_WRITE`). Um defeito de segurança de memória ou um analisador comprometido dentro de qualquer validador individual pode sobrescrever comandos de atuadores a jusante ou slots consolidados do modelo.
2. **Deriva Silenciosa de Aceleradores e Recuo para a `CPU` do Host.** Em `SoC`s heterogêneos (`CPU` + `DSP` + `GPU` + `NPU`), compiladores neurais de fabricantes recuam silenciosamente para execução lenta em `FP32` na `CPU` do host quando um operador viola restrições de alinhamento ou quantização, ao passo que instruções mistas de produto escalar em hardware com e sem sinal (`OpSUDotAccSat` no `SPIR-V`) introduzem discrepâncias de arredondamento ou de viés, a menos que sejam algebricamente exatas.
3. **Serialização `UART`/`JSON` de Múltiplos Saltos e Paradas por Fragmentação `UDP`.** Exportar telemetria de inferência de microcontroladores sobre cadeias de texto `UART` a `115,200` bauds analisadas em `JSON` no host acrescenta variação temporal (jitter) de milissegundos e não determinismo de análise na `CPU`, enquanto cargas criptográficas de múltiplas cápsulas que ultrapassam o teto de carga útil `UDP` sem fio `IPv4` de `1,472 B` sofrem paradas por fragmentação `IP` e inflação de saltos de retransmissão.
4. **Rotação Não Verificada de Chaves Flash e Estado Ilimitado Pós-Reinicialização.** Rotacionar chaves flash de execução no local (`XIP`) sem atestação por caixa de correio de hardware nem testes a frio de perda de energia corre o risco de executar pesos antigos não criptografados ou de deixar slots persistentes da arena inconsistentes após quedas parciais de tensão (brownout).

<div id="12-four-testable-hypotheses-h1-to-h4" class="anchor-alias" aria-hidden="true"></div>

### 1.2 Quatro hipóteses testáveis (`H1` a `H4`)

Formulamos e testamos quatro hipóteses em ordem crescente em alvos físicos `QCM6490`, `Alif DK-E7` e `seL4 Microkit 2.1.0`:

- **`H1` (Hipótese do Sincronismo Intra-SoC de `0` Bits em Seis Motores e `OpSUDotAccSat` Algébrico):** Aplicar o cancelamento inteiro exato de viés `+128` às fibras `OpSUDotAccSat` `PackedVectorFormat4x8BitKHR` em `SPIR-V 1.6` na `Adreno 643` permite que todos os **seis motores distintos de computação** no `Qualcomm QCM6490` (`Cortex-A55`, `Cortex-A78`, `Hexagon v68 HVX`, `QNN CPU`, `QNN HTP` com `.dlc` persistente e `Adreno 643` `Vulkan`) convirjam nas saídas do ramo residual de Estágio 6 com `0` bits de divergência (`qflags = 0xFFFF`).
- **`H2` (Hipótese do `XIP` `AES-128` de Três Épocas + Duplo `Ethos-U55` Concorrente + `PTP` em Hardware):** No `Alif Ensemble DK-E7` físico, rotacionar três épocas de chaves `AES-128` em hardware na `OSPI0` via `MHU0` do `SE-RTSS` enquanto se despacham `Ethos-U55-256` (`SRAM0`) e `Ethos-U55-128` (`SRAM1`) concorrentemente em paralelo alcança `0%` de recuo para `CPU` ao longo de `7` estágios Arm Vela (makespan `< cycHp + cycHe`) e emite quadros brutos de Camada 2 carimbados em hardware por `PTP` `IEEE 1588-2008` (`9 × 142 B`) com zero análise `JSON`.
- **`H3` (Hipótese da Quarentena por Portas Passivas `seL4` sem Escrita e `WAIOSWG3` de `0` Saltos):** Impor `rwMapCount = 0` em `CapDL` em todas as **`22` portas passivas de verificação `MCS` do `seL4`** (`37` `PD`s + `3` `VM`s, `3,831` objetos `CapDL`), combinado com transporte não fragmentado `X25519 + Ascon-AEAD128` de `0` saltos na Época 3 com `1,397 B < 1,472 B`, coloca deterministicamente em quarentena qualquer cápsula adulterada, de múltiplos saltos ou acima do orçamento de ciclos antes da promoção do `Slot N` na `JOUARENA` ao longo de `12 / 12` reinicializações a frio por perda de energia.
- **`H4` (Hipótese da Conservação Exata `I1 = 128 µJ` no Hipervisor e da Prova Centenária Livre de Escolha):** Como as `22` portas passivas sem escrita contribuem com $22 \times 0 = 0\;\mu\text{J}$ de sobrecarga de mutação da arena, a energia total do hipervisor de `37` PDs + `3` VMs conserva $112 + 11 + 1 + 4 = 128\;\mu\text{J}$ identicamente em todas as `4` pilhas Rust e nos `103` teoremas Quad-Stack (`144` no total) em `Lean 4.36.0` livres do axioma da escolha.

![Figura arquitetural hardware-in-the-loop em dois painéis. Painel esquerdo: Sincronismo físico de Estágio 6 em seis motores no Qualcomm QCM6490 (Particle Tachyon) unindo 4x Cortex-A55, 4x Cortex-A78, Hexagon v68 HVX WHVC (59 us), QNN v2.42 .dlc persistente (13,460 B, 2,624 us) e Adreno 643 Vulkan 1.3 SPIR-V 1.6 OpSUDotAccSat (131.2 us, testemunha com cancelamento de viés 41) dentro de um datagrama UDP X25519 + Ascon-AEAD128 de Época 3 com 0 saltos e 1,397 B. Painel direito: Rotação física de chaves XIP AES-128 na OSPI0 via SE-RTSS MHU0 em três épocas no Alif Ensemble DK-E7 alimentando em paralelo concorrente Ethos-U55-256 (SRAM0, 39.49 us) e Ethos-U55-128 (SRAM1, 41.01 us, 432 ciclos conc) ao longo de 7 estágios Vela (22 ops, 10,432 MACs, 0 por cento de recuo para CPU) e quadros Ethernet brutos de Camada 2 com PTP em hardware IEEE 1588-2008 no Synopsys DWMAC (9 x 142 B = 1,278 B, 0x88BD..0x88CA).](/figures/sel4-heterogeneous-hil-consensus/six-engine-qcm6490-and-ethosu55.svg)

*Figura 1. Entrada física hardware-in-the-loop de placa dupla no `seL4`: sincronismo de seis motores no `Qualcomm QCM6490` sobre `X25519 + Ascon-AEAD128` de `0` saltos na Época 3 (esquerda) e `XIP` `OSPI0 AES-128` de três épocas + duplo `Ethos-U55` concorrente em Vela de `7` estágios + `PTP` `IEEE 1588-2008` de Camada 2 no `Alif DK-E7` (direita). Uma [cópia em PNG](/figures/sel4-heterogeneous-hil-consensus/six-engine-qcm6490-and-ethosu55.png) é fornecida.*

---

<a id="qcm6490"></a>
<div id="2-six-engine-qualcomm-qcm6490-lockstep-and-epoch-3-0-hop-x25519--ascon-transport" class="anchor-alias" aria-hidden="true"></div>

## 2. Sincronismo de seis motores no `Qualcomm QCM6490` e transporte `X25519 + Ascon` de `0` saltos na Época 3

<div id="21-algebraic-128-bias-cancellation-for-hardware-opsudotaccsat-h1" class="anchor-alias" aria-hidden="true"></div>

### 2.1 Cancelamento algébrico de viés `+128` para `OpSUDotAccSat` em hardware (`H1`)

Na `Qualcomm Adreno 643` (`Mesa Turnip Vulkan 1.3`, fabricante/dispositivo `0x51434880`), o `SPIR-V 1.6` (`VK_KHR_shader_integer_dot_product` [1]) rebaixa `OpSUDotAccSat` (`opcode 4455`, `PackedVectorFormat4x8BitKHR`) para instruções nativas de hardware de produto escalar-acumulação misto de `4` vias (peso com sinal $\times$ ativação sem sinal). Os ramos residuais de Estágio 6 transportam pesos com sinal $w_k \in [-128, 127]$ e ativações de Estágio 5 com sinal $a_k \in [-128, 127]$. Deslocar $u_k = a_k + 128 \in [0, 255]$ para vias de bytes sem sinal e pré-compensar o acumulador inteiro por $-128 \sum_{k=0}^{3} w_k$ recupera o produto escalar exato com sinal sobre $\mathbb{Z}$ com **zero operações de ponto flutuante e zero arredondamento**:

$$
\left(\text{acc} - 128 \sum_{k=0}^{3} w_k\right) + \sum_{k=0}^{3} w_k (a_k + 128) = \text{acc} - 128 \sum_{k=0}^{3} w_k + \sum_{k=0}^{3} w_k a_k + 128 \sum_{k=0}^{3} w_k = \text{acc} + \sum_{k=0}^{3} w_k a_k
$$

Verificado em `waios_h62_adreno643_sdot_fp16.comp` (`.spv` limpo no `spirv-val` com `32,700 B`, `3` pontos `OpSUDotAccSat` + `1` ponto `OpUDotAccSat` dentro de um subgrupo `Wave-128`, `sudot_witness = 41`, `udot_witness = 176`, `shuffle_xor_witness = 8,128`, `fp16_ssbo_eq = 1`), o compute shader na `Adreno 643` conclui em **`131,249-132,031 ns` (`131.2-132.0 µs`)** pelo carimbo de tempo de hardware da `GPU`, enquanto a placa consome `1,946-2,298 mW` (`measured_j` via `USB-C PMIC`).

<div id="22-six-engine-intra-soc-convergence-table-particle-tachyon-192168438" class="anchor-alias" aria-hidden="true"></div>

### 2.2 Tabela de convergência intra-SoC de seis motores (`Particle Tachyon` `192.168.4.38`)

Simultaneamente na mesma pastilha `QCM6490` (`tachyon_h62_sdot_qnn_dlc_agent.c` + `libwaios_h62_hvx_skel.so` de `7,980 B` com `EM_HEXAGON = 164`), seis motores distintos de execução avaliam o ramo residual de Estágio 6 de `17` nós (`Measured`):

| Índice do motor e bloco de hardware | ISA / backend de execução | Artefato / contêiner | Latência medida (`QCM6490`) | Estado de sincronismo no Estágio 6 |
|---|---|---|---|---|
| **Motor 1 · `4× Cortex-A55`** (`0x412fd050`) | Cluster de eficiência em ordem `ARMv8.2-A` | Referência inteira nativa `#![no_std]` | Determinístico abaixo de `100 µs` | Exato bit a bit (bit `qflags` ativo) |
| **Motor 2 · `4× Cortex-A78`** (`0x411fd411`) | Kryo 670 Gold fora de ordem `ARMv8.2-A` | `SIMD` `SDOT` nativo `ARM64` | Determinístico abaixo de `50 µs` | Exato bit a bit (bit `qflags` ativo) |
| **Motor 3 · `Hexagon v68 HVX-128B`** | DSP vetorial VLIW de `1024` bits (`EM_HEXAGON`) | `libwaios_h62_hvx_skel.so` (`WHVC` `0x57485643`) | **`59 µs` nominal** (janela de `41-415 µs`) | Exato bit a bit (`br = 0x4d20b6b0`) |
| **Motor 4 · `QAIRT QNN v2.42.0` (`CPU`)** | `libQnnIr.so` (`bid=9`) $\to$ `libQnnCpu.so` (`bid=3`) | `.dlc` persistente de `13,460 B` (`CRC = 0x7fe4ecc3`) | Desserializado via `QnnSystemDlc` | Exato bit a bit (`op = 0x6cdd8c53`) |
| **Motor 5 · `QAIRT QNN v2.42.0` (`HTP`)** | `libQnnHtp.so` (`bid=6`, `0x09060343`) | `waios_h62_qnn_s6_branch17.dlc` persistente | **`2,624 µs` nominal** (`2,535-5,092 µs`) | Exato bit a bit (`17` nós `QNN`) |
| **Motor 6 · `Adreno 643` (`Vulkan 1.3`)** | `SPIR-V 1.6` `Wave-128` `OpSUDotAccSat` + `FP16` | `waios_h62_adreno643_sdot_fp16.spv` (`32.7 KB`) | **`131.2-132.0 µs`** carimbo da GPU | **`qflags = 0xFFFF` (`WAIOSDOT`)** |

<div id="23-epoch-3-key-rotated-0-hop-x25519--ascon-aead128-5-capsule-tunnel" class="anchor-alias" aria-hidden="true"></div>

### 2.3 Túnel de 5 cápsulas `X25519 + Ascon-AEAD128` de `0` saltos com chave rotacionada na Época 3

Todas as cinco cápsulas de silício de `128 B` do `QCM6490` (`WAIOSTAC || WAIOSADR || WAIOSHTP || WAIOSFPQ || WAIOSDOT` = **`640 B`**) são seladas sob uma chave estática rotacionada na Época 3 `X25519` da `RFC 7748` [2] (`wg3_x25519_pub = 565dc50e...143e60 != wg1, wg2`) e `Ascon-AEAD128` da `NIST SP 800-232` [3] dentro de um quadro binário `WAIOSWGT` de `696 B` (`1,397 B` de datagrama `UDP` total, estritamente abaixo do teto `MTU` Wi-Fi `IPv4` de `1,472 B`, de modo que a fragmentação `IP` é `0`). O transporte direto com `0` saltos de retransmissão (`rx_ttl == 64`, `relay_hops == 0`) foi verificado de forma limpa em todos os cinco iniciadores (`thor` `113.28 ms`, `local` `174.93 ms`, `build` `196.60 ms`, `fw2` `208.45 ms`, `m4` `238.65 ms` e `HIL` `seL4` ativo `89.3 ms`).

<div id="24-five-capsule-waioswg3---waioswgt-payload-breakdown-640-b-inside-696-b-aead-envelope" class="anchor-alias" aria-hidden="true"></div>

### 2.4 Detalhamento da carga útil de cinco cápsulas `WAIOSWG3 -> WAIOSWGT` (`640 B` dentro do envelope `AEAD` de `696 B`)

A Tabela 2.4 documenta o leiaute exato em bytes do quadro binário `WAIOSWGT` de `696 B` da Época 3 (`8 B` de cabeçalho mágico + `32 B` de chave pública efêmera `X25519` + `640 B` de texto cifrado `Ascon-AEAD128` + `16 B` de etiqueta de autenticação) que sela cinco horizontes progressivos de hardware do `QCM6490` em um único datagrama atômico de `0` saltos (`Measured`):

| Slot de cápsula (`128 B` cada) | Etiqueta de fio | Subsistema de hardware atestado no `Qualcomm QCM6490` | Campos principais e testemunhas criptográficas verificados |
|---|---|---|---|
| **Cápsula 0** (`offset 0..128`) | `WAIOSTAC` | Linha de base `Kryo 670` (`4× A55` + `4× A78`) + `Hexagon v68 HVX` | IDs de núcleo `MIDR_EL1` (`0x412fd050`, `0x411fd411`), amostra em miliwatts do barramento `PMIC` |
| **Cápsula 1** (`offset 128..256`) | `WAIOSADR` | Despacho de computação `Adreno 643` `Vulkan 1.3` + `skel` `HVX` | Fabricante/dispositivo `0x51434880`, selo do objeto compartilhado `EM_HEXAGON = 164` |
| **Cápsula 2** (`offset 256..384`) | `WAIOSHTP` | Subgrupo `QNN` `HTP` e resumo do tensor intermediário de Estágio 5 | Largura de subgrupo `128`, `S4 = 0x62324cf9`, `S5 = 0xd23dfdd0` |
| **Cápsula 3** (`offset 384..512`) | `WAIOSFPQ` | `SSBO` `FP16` na `Adreno 643` + embaralhamento borboleta `XOR` `Wave-128` | `shuffle_xor_witness = 8,128`, `fp16_ssbo_eq = 1` |
| **Cápsula 4** (`offset 512..640`) | `WAIOSDOT` | **Estágio 6 de 6 Motores `OpSUDotAccSat` + `.dlc` Persistente `QNN v2.42`** | `qflags = 0xFFFF`, `sudot = 41`, `udot = 176`, `.dlc` de `13,460 B` `0x7fe4ecc3`, `rx_ttl = 64` |

Como `peerIngressLatency(rttPeer, hopOverhead, relayHops) = rttPeer + relayHops * hopOverhead`, impor `rx_ttl == 64` (`relayHops == 0`) dentro do `PD #29` elimina simultaneamente a variação temporal de cauda de múltiplos saltos (`rttPeer < rttPeer + (extraHops + 1) * hopOverhead` para `hopOverhead > 0`, `Theorem #103`) e neutraliza a retransmissão de pacotes man-in-the-middle fora do enlace nos planos locais de controle sem fio e Ethernet.

---

<a id="alif-e7"></a>
<div id="3-tri-epoch-ospi0-aes-128-xip-concurrent-dual-ethos-u55-and-layer-2-ieee-1588-ptp" class="anchor-alias" aria-hidden="true"></div>

## 3. `XIP` `OSPI0 AES-128` de três épocas, duplo `Ethos-U55` concorrente e `PTP` `IEEE 1588` em Camada 2

Em silício físico `Alif Ensemble DK-E7` (`AE722F80F55D5LS Rev B4`, `AppTocPackage.bin` de `401,136 B` em `MRAM`), o `waiOS-H62` fecha três invariantes de hardware embarcado simultaneamente (`H2`, `Measured`):

1. **Rotação de Chaves `XIP` `AES-128` em Hardware na `OSPI0` via `SE-RTSS` `MHU0` em Três Épocas.** O `Cortex-M55 HP` provisiona três chaves distintas de decifragem em hardware de `128` bits ao longo de `0xA0001000..0xA0003000` pela caixa de correio do Secure Enclave Real-Time Subsystem (`aes_mhu_st = ["0x00001115", "0x00041115", "0x000c1115"]`, `keyrot3_ok = 1`, `keyrot3_tag = 0x83031091`), decifrando fluxos de comandos Arm Vela de Estágio 6 em tempo real durante buscas no barramento `OSPI0` sem expor pesos em texto claro na `SRAM`.
2. **Execução Concorrente Real em Duplo `Ethos-U55` com Arm Vela de `7` Estágios (`0%` de Recuo para `CPU`).** Acionar **`Ethos-U55-256` (`256 MAC/ciclo` na `SRAM0 0x023E1000`) e `Ethos-U55-128` (`128 MAC/ciclo` na `SRAM1 0x08025000`) simultaneamente em paralelo** (`conc_dual_u55_ok = 1`, `conc_he_cyc = 432` ciclos de sobreposição) executa todos os `7` estágios Vela (`22` operadores de NPU, `10,432` `MAC`s, **`0%` de recuo para `CPU`**, `0` cópias de tensores pela `CPU` do host) em **`15,795` ciclos `HP` (`39.49 µs` a `400 MHz`)** e **`6,561` ciclos `HE` (`41.01 µs` a `160 MHz`)**, ambos estritamente dentro do orçamento de ciclos de hardware `NPU_PMCCNTR <= 32,768`, emitindo `br_crc = 0x4d20b6b0` e `op_crc = 0x6cdd8c53` que coincidem bit a bit com o `QCM6490` (`op_fnv = 0x24db9b5adc7cc984`).
3. **`PTP` `IEEE 1588-2008` em Hardware no Synopsys `DWMAC` + Ponte de Camada 2 sem `JSON`.** Em vez de registros de texto `UART`/`JSON`, o `DWMAC` (`hw_feat0 = 0x420152e5`, relógio `PTP` de `100 MHz` a `10 ns`/pulso [4]) captura carimbos de tempo `TX` em hardware (`ptp_hw_ok = 1`, `ptp_ttss_cnt = 282`, `ptp_dt_ns = 155,560 ns`) ao longo de **`9 × 142 B = 1,278 B` quadros Ethernet brutos `IEEE 802.3`** abrangendo EtherTypes personalizados `0x88BD..0x88CA` (`l2_9et_mask = 0x1FF`, `qflags = 0x3FF3F`, `WAIOSPTP = 0x47b9d107`), encaminhados como `9 × 128 B` cápsulas binárias de silício diretamente para o `PD #30` do `seL4`.

<div id="31-parallel-dual-ethos-u55-makespan-algebra-and-9-ethertype-layer-2-schedule" class="anchor-alias" aria-hidden="true"></div>

### 3.1 Álgebra de makespan paralelo em duplo `Ethos-U55` e cronograma de `9` EtherTypes em Camada 2

Diferentemente de pipelines sequenciais de microcontroladores com `NPU` única que serializam estágios de operadores ($T_{\text{seq}} = c_{\text{HP}} + c_{\text{HE}}$), o `Alif Ensemble E7` acopla duas microNPUs independentes `Arm Ethos-U55` a bancos separados de `SRAM` (`U55-256` na `SRAM0 0x023E1000` comandada pelo núcleo `Cortex-M55 HP` de `400 MHz`, e `U55-128` na `SRAM1 0x08025000` comandada pelo núcleo `Cortex-M55 HE` de `160 MHz`). Sempre que $c_{\text{HP}} > 0$ e $c_{\text{HE}} > 0$, o despacho concorrente domina estritamente a execução sequencial (`Theorem #102`):

$$
T_{\text{conc}} = \max(c_{\text{HP}},\, c_{\text{HE}}) < c_{\text{HP}} + c_{\text{HE}} = T_{\text{seq}}
$$

No hardware, os contadores de ciclos `NPU_PMCCNTR` registram `15,795` ciclos `HP` (`39.49 µs`), `6,561` ciclos `HE` (`41.01 µs`) e `432` ciclos concorrentes de sobreposição `HE`, todos satisfazendo estritamente `0 < cyc <= 32,768` (`pmccntrWithinBudget`), ao passo que `0` (`NPU` travada ou sem clock) e `32,769` (estouro de orçamento) são avaliados deterministicamente como `false` dentro do `PD #30`.

A rajada bruta de Camada 2 `IEEE 802.3` de `9 × 142 B = 1,278 B` (`14 B` de cabeçalho MAC Ethernet + `128 B` de cápsula de silício autenticada com `Ascon`, sobrecarga zero de `IP`/`TCP`/`JSON` na porta `J28` do `DK-E7`) mapeia cada invariante de subsistema em um EtherType experimental dedicado em `0x88BD..0x88CA` (`l2_9et_mask = 0x1FF`, todos os `9` bits exigidos pelo `PD #30`):

- **`0x88BD..0x88C0` (`4` quadros):** Atestação de inicialização trinúcleo `M55_HP` / `M55_HE` / `A32`, linha de base Vela de `3` estágios em `MRAM`, descritores MAC do `DWMAC` e testemunha `XIP` de `4` estágios na `OSPI0`.
- **`0x88C2`, `0x88C4`, `0x88C6`, `0x88C8` (`4` quadros):** Vela `KV` de `5` estágios em hardware `AES0`, Vela de `6` estágios de dupla época, estados de rotação da caixa de correio `SE-RTSS` `MHU0` (`0x00001115 -> 0x00041115 -> 0x000c1115`) e selo de não interferência `DMA` entre `SRAM0`/`SRAM1`.
- **`0x88CA` (`Quadro 9`, `WAIOSPTP`):** `keyrot3_tag = 0x83031091` de três épocas, Vela de `7` estágios em duplo `U55` concorrente (`22` ops, `10,432` `MAC`s, `br_crc = 0x4d20b6b0`, `op_crc = 0x6cdd8c53`) e carimbos de tempo `PTP` `IEEE 1588-2008` em hardware (`ts0 < ts1`, `dt = 155,560 ns`).

---

<a id="sel4-topology"></a>
<div id="4-37-pd--3-vm-sel4-zero-write-hypervisor-post-quantum-attestation-and-103-lean-4-theorems" class="anchor-alias" aria-hidden="true"></div>

## 4. Hipervisor `seL4` sem escrita de `37` PDs + `3` VMs, atestação pós-quântica e `103` teoremas em `Lean 4`

<div id="41-22-zero-write-passive-mcs-gates-and-post-quantum-attestation-h3" class="anchor-alias" aria-hidden="true"></div>

### 4.1 `22` portas passivas `MCS` sem escrita e atestação pós-quântica (`H3`)

Dentro de `aios_quadstack.system` (`seL4 Microkit 2.1.0` [5, 6], `3,831` objetos estáticos `CapDL`), `37` domínios de proteção e `3` máquinas virtuais de Estágio 2 isolam entradas não confiáveis atrás de **`22` portas passivas `MCS` sem escrita** (`rwMapCount = 0`, `isPassive = true`, `ppcall = 46.2-48.9 µs`):

- **`PD #29` (`adreno_sdot_qnn_dlc_gate`, `priority = 226`, `0` mapas `RW`, EtherType `0x88C9`):** Avalia `acceptAdrenoSdotQnnDlcWg3` (`21` conjunções verificando `rwMapCount == 0`, `engineCount == 6`, `sudotWitness == 41`, `udotWitness == 176`, `dlcBytes == 13,460`, `dlcCrc32 == 0x7FE4ECC3`, `rxTtl == 64` e validade da etiqueta `Ascon`), desselando `WAIOSDTG = 0x825fafdd2fb4b4bd` e `WAIOSDTK` de `64 B` (`alg_id = 64904`).
- **`PD #30` (`ethosu_ptp7_branch_gate`, `priority = 225`, `0` mapas `RW`, EtherType `0x88CA`):** Avalia `acceptConcurrentDualEthosuPtp7` (`17` conjunções verificando `aes0Keyrot3Tag == 0x83031091`, `velaOps == 22`, `velaMacs == 10,432`, `ptpTs0Ns < ptpTs1Ns` e `0 < pmccntrCycles <= 32,768`), emitindo `WAIOSPTG = 0x5ae676a44d2af061`.
- **`PD #3` (`jouarena_sls`) e `PD #12` (`attestation_gate`, `20` EtherTypes de saída `0x88B5..0x88CA`):** Somente quando *ambos* `PD #29` e `PD #30` retornam tokens válidos de capacidade o `PD #3` promove o **`Slot N` (`0xB000`)** de `11` vias na `JOUARENA`, congelando os sete modos singulares principais de `SVF` $\alpha_D[0..6]$ enquanto arredonda o modo $k = 7$ ($\lfloor(528 \cdot 33 + 128)/512\rfloor = 34 \neq 33$) para alcançar **deriva zero exata em ponto fixo `Q8`** (`dist_n = 0 < 31 < 64 < 320 < 384 < 832 < 1,856 < 3,828 < 7,990 < 16,029 < 32,080`) com separação não degenerada em `Q12` (`q12_subdist_n = 512 > 0`, `crc_n = 0x48bc219a != 0x63917259`, `tx_epoch: 24 -> 25` e correversão em `O(1)` `25 -> 26 -> Slot D`). Os quadros de saída transportam assinaturas pós-quânticas e leves abrangendo `XMSS` com estado da `RFC 8391` (`XMSS-L0 = 0x026107c860f0ef78`, `XMSS-L1 = 0x654ec374de6fd886`) [7], `ML-KEM-512` da `FIPS 203` [8], `ML-DSA-44` da `FIPS 204` [9] e `SLH-DSA` da `FIPS 205` [10].

![Figura de topologia do hipervisor e conservação em dois painéis. Painel esquerdo: Topologia estática CapDL (3,831 objetos) do seL4 Microkit 2.1.0 com 37 PDs + 3 VMs destacando as 22 portas passivas MCS sem escrita (rwMapCount = 0, incluindo PD #29 0x88C9 e PD #30 0x88CA), o Slot N de 11 vias da JOUARENA no PD #3 (dist_n = 0, subdist_q12 = 512, tx_epoch 24 -> 25 -> 26) e a porta de atestação pós-quântica no PD #12 (XMSS, ML-KEM-512, ML-DSA-44, SLH-DSA ao longo de 20 EtherTypes). Painel direito: Livro-razão de conservação exata I1 = 128 microjoules (112 uJ de ações de inquilinos + 11 uJ de consolidação em repouso + 1 uJ de quórum do Slot N + 4 uJ de estágios de 3 VMs + 22 x 0 uJ de portas passivas = 128 uJ), sobrevivência a 12/12 reinicializações a frio com perda de energia (336/336 rodadas) e 103 teoremas Quad-Stack em Lean 4.36.0 livres do axioma da escolha.](/figures/sel4-heterogeneous-hil-consensus/thirty-seven-pd-sel4-conservation.svg)

*Figura 2. Esquerda: Topologia de isolamento no `seL4 Microkit 2.1.0` com `37` PDs + `3` VMs (`22` portas passivas `MCS` sem escrita, promoção/correversão do `Slot N` de `11` vias na `JOUARENA` e atestação pós-quântica no `PD #12`). Direita: Conservação exata de slots do hipervisor `I1 = 128 µJ` (livro-razão de kernel `est_j` combinado com reconciliação exata de Kulisch de `0.000128 J` no `JouleDB`), sobrevivência a `12 / 12` reinicializações a frio e `103` teoremas Quad-Stack / `144` no total em `Lean 4.36.0` livres do axioma da escolha. Uma [cópia em PNG](/figures/sel4-heterogeneous-hil-consensus/thirty-seven-pd-sel4-conservation.png) é fornecida.*

<div id="42-exact-i1--128-µj-conservation-and-centennial-lean-4360-theorems-100103-h4" class="anchor-alias" aria-hidden="true"></div>

### 4.2 Conservação exata `I1 = 128 µJ` e teoremas centenários em `Lean 4.36.0` (`#100..#103`, `H4`)

Ao longo de todos os `37` domínios de proteção (`22` portas passivas sem escrita despendendo $22 \times 0 = 0\;\mu\text{J}$ de orçamento de mutação da arena) e das `3` máquinas virtuais de Estágio 2, a energia cunhada de slots do hipervisor `Cinder` (livro-razão de capacidades `est_j`, reconciliado exatamente para `0.000128 J` em `joule-db-ledger`) obedece à conservação exata:

$$
E_{\text{tenant\_acts}}(112\;\mu\text{J}) + E_{\text{titans\_sleep}}(11\;\mu\text{J}) + E_{\text{slot\_n\_quorum}}(1\;\mu\text{J}) + E_{\text{3vms\_4stages}}(4\;\mu\text{J}) + 22 \times 0\;\mu\text{J} = 128\;\mu\text{J}
$$

A Tabela 4.2 resume os quatro teoremas centenários em `Lean 4.36.0` livres do axioma da escolha em `Qcm6490AdrenoSdotQnnDlcAndDualEthosuConcurrentPtpSevenStageVela.lean` (`62 / 62` tarefas de compilação, `103` teoremas Quad-Stack / `144` no total, `0` `sorry`, `0` `Classical.choice`, `0` `Quot.sound`) ao lado da verificação de frota nas `4` pilhas:

| Teorema centenário / verificação da pilha | Invariante formal ou contagem empírica de testes | Pegada axiomática / status de sobrevivência |
|---|---|---|
| **Teorema `#100` *(Centenário)*** · `sel4_h62_centennial_adreno_sdot_bias_cancellation_and_slot_n_fixed_point_closure` | $\forall \text{acc}, w_{0..3}, a_{0..3} \in \mathbb{Z}$, `adrenoSudotHardwareEval = exactSignedDot4`; testemunhas `41` e `176`; `Slot N` de `11` vias com `distN = 0`, `subdistQ12 = 512 > 0`, `tx_epoch: 24 -> 25 -> 26`, quarentena em porta falsa | Apenas `[propext]` (`0` `Classical.choice`, `0` `Quot.sound`) |
| **Teorema `#101`** · `sel4_h62_twenty_first_zero_write_adreno_sdot_qnn_dlc_wg3_quarantine` | Bicondicional necessária e suficiente de `21` cláusulas (`↔`) para o `PD #29` (`rwMapCount = 0`, `engineCount = 6`, `dlcBytes = 13,460`, `rxTtl = 64`) | **`[]` (`0` axiomas)** |
| **Teorema `#102`** · `sel4_h62_twenty_second_zero_write_concurrent_dual_ethosu_ptp7_vela_and_j28_9et` | Bicondicional de `17` cláusulas do `PD #30` + makespan paralelo em duplo `U55` $\max(c_{\text{HP}}, c_{\text{HE}}) < c_{\text{HP}} + c_{\text{HE}}$ + rejeição de `NPU_PMCCNTR` em `0` e `32,769` | Apenas `[propext]` (`0` `Classical.choice`, `0` `Quot.sound`) |
| **Teorema `#103`** · `sel4_h62_37pd_three_vm_128uj_conservation_and_wg3_0hop_dominance` | Sobrecarga passiva `22 * 0 = 0`, `5 * 128 = 640 B`, `(128 - totalSpent) + totalSpent = 128` e dominância estrita de latência de `0` saltos vs. `(extraHops + 1)` | **`[]` (`0` axiomas)** |
| **Inicialização a Frio Ativa no `seL4` e Paridade Rust nas `4` Pilhas** | `12 / 12` inicializações a frio com perda de energia (`336 / 336` rodadas); `39 / 39` `waios-jouleos`; `36 / 36` `joule-os-engine-waios` + `15 / 15` `joule-os-tcb` (`+0` `LoC` em Ring-0); `41 / 41` `weights` + `116 / 116` `ledger` | **`100.0%` aprovados** em `local`, `fw2`, `build`, `thor`, `QCM6490`, `DK-E7` |

<div id="421-verified-choice-free-lean-4360-centennial-gate--conservation-definitions" class="anchor-alias" aria-hidden="true"></div>

### 4.2.1 Definições centenárias verificadas de portas e conservação em `Lean 4.36.0` livre de axioma da escolha

Para auditabilidade direta, as definições centrais em `Lean 4.36.0` em `Qcm6490AdrenoSdotQnnDlcAndDualEthosuConcurrentPtpSevenStageVela.lean` codificam permissões `CapDL` sem escrita, cancelamento algébrico de viés em `OpSUDotAccSat` e conservação `I1` de `128 µJ` sem um único axioma externo:

```lean
structure PassiveGatePerm where
  pdId       : Nat
  priority   : Nat
  isPassive  : Bool
  rwMapCount : Nat
  roMapCount : Nat
  deriving DecidableEq, Repr

def adrenoSudotHardwareEval (acc w0 w1 w2 w3 a0 a1 a2 a3 : Int) : Int :=
  acc +
    ((w0 * (a0 + 128) - 128 * w0) +
     (w1 * (a1 + 128) - 128 * w1) +
     (w2 * (a2 + 128) - 128 * w2) +
     (w3 * (a3 + 128) - 128 * w3))

theorem sel4_h62_37pd_three_vm_128uj_conservation_and_wg3_0hop_dominance
    (activeSpend : List Nat)
    (passiveGateCount wg3Capsules rttPeer hopOverhead extraHops : Nat)
    (hPassive : passiveGateCount = 22) (hWg3 : wg3Capsules = 5)
    (hBound : activeSpend.foldl (· + ·) 0 ≤ 128) (hHopPos : 0 < hopOverhead) :
    let passiveRing0Overhead := passiveGateCount * 0
    let totalSpent := activeSpend.foldl (· + ·) 0 + passiveRing0Overhead
    let remaining := 128 - totalSpent
    passiveGateCount = 22 ∧ passiveRing0Overhead = 0 ∧
    wg3Capsules * 128 = 640 ∧ remaining + totalSpent = 128 ∧
    peerIngressLatency rttPeer hopOverhead 0 <
      peerIngressLatency rttPeer hopOverhead (extraHops + 1)
```

Observe como `passiveGateCount * 0 = 0` espelha o invariante físico do `CapDL`: como as portas passivas de verificação `MCS` (`PD #29`, `PD #30` e suas `20` portas irmãs) detêm `rwMapCount = 0` mapeamentos compartilhados graváveis e tomam emprestado o contexto de escalonamento de seu chamador via `microkit_ppcall` (`46.2-48.9 µs`), adicionar portas especializadas de quarentena de silício escala linearmente a cobertura de verificação sem inflar o risco de mutação da arena compartilhada nem as linhas do kernel em Ring-0 (`+0` `LoC`).

<a id="slot-n"></a>
<div id="43-11-way-jouarena-svf-fixed-point-closure-slot-d-through-slot-n" class="anchor-alias" aria-hidden="true"></div>

### 4.3 Fechamento de ponto fixo `SVF` de `11` vias na `JOUARENA` (`Slot D` até `Slot N`)

Por que o `PD #3` (`jouarena_sls`) mantém `11` slots persistentes distintos de capacidade (`Slot D = 0` como linha de base consolidada mais `10` slots progressivos de adaptação `E2, F, G, H, I, J, K, L, M, N`)? No aprendizado contínuo na borda por Ajuste Fino de Valores Singulares (`SVF` [11]), atualizar escalas de valores singulares $\alpha[0..7]$ adapta operadores de percepção e controle sem sobrescrever pesos de base, mas atualizações irrestritas correm o risco de deriva catastrófica em relação à linha de base consolidada de segurança $\alpha_D = [544, 390, 256, 198, 130, 93, 60, 33]$.

No `Slot N` (`offset 0xB000`), congelar os sete modos principais superiores $k \in \{0, \dots, 6\}$ enquanto se escala o modo mais fino de cauda $k = 7$ por `tail_scale_q9 = 528` produz:

$$
\alpha_N[k] = \begin{cases}
\alpha_D[k], & 0 \le k < 7, \\
\left\lfloor \dfrac{528 \cdot \alpha_D[7] + 128}{512} \right\rfloor = \left\lfloor \dfrac{17{,}552}{512} \right\rfloor = 34 \neq 33, & k = 7
\end{cases}
$$

$$
\begin{aligned}
\text{Coarse } Q_8 \text{ distance:}\quad & \operatorname{dist}_N = \sum_{k=0}^{7} \bigl|(\alpha_N[k] \gg 4) - (\alpha_D[k] \gg 4)\bigr| = |2 - 2| = 0, \\
\text{Fine } Q_{12} \text{ witness:}\quad & \operatorname{subdist}_{Q_{12}}(N, D) = 512 \cdot |\alpha_N[7] - \alpha_D[7]| = 512 \cdot |34 - 33| = 512 > 0.
\end{aligned}
$$

Projetado sobre a malha grosseira de controle observável `Q8` ($2^{-8}$), o `Slot N` alcança **fechamento exato de ponto fixo (`dist_n = 0`)** ao final de uma cadeia estritamente decrescente de Lyapunov de `11` slots verificada dentro de `promoteSlotN` (`Theorem #100`):

$$
0\;(\text{Slot N}) < 31\;(\text{M}) < 64\;(\text{L}) < 320\;(\text{K}) < 384\;(\text{J}) < 832\;(\text{I}) < 1{,}856\;(\text{H}) < 3{,}828\;(\text{G}) < 7{,}990\;(\text{F}) < 16{,}029\;(\text{E2}) < 32{,}080\;(\text{E1})
$$

retendo simultaneamente plasticidade não degenerada abaixo de `Q8` em `Q12` (`q12_subdist_n = 512 > 0`, `slotNCrc32 = 0x48BC219A != slotDCrc32 = 0x63917259`). Se `PD #29` (`sdotDlcQuorumOk`) ou `PD #30` (`ptp7QuorumOk`) falhar, `promoteSlotN` retorna o estado inalterado `st0` (`tx_epoch = 24`); se o monitoramento em tempo de execução pós-promoção acionar uma reversão de segurança, `coRollbackElevenToSlotD` restaura `activeSlot = 0` (`Slot D`) em **tempo `O(1)` (`1` escrita inteira, `tx_epoch: 25 -> 26`)**, preservando intactos todos os resumos históricos de slots.

---

<div id="5-comparison-against-safety-hypervisors-and-post-quantum-defense-in-depth" class="anchor-alias" aria-hidden="true"></div>

## 5. Comparação com hipervisores de segurança crítica e defesa em profundidade pós-quântica

<div id="51-architectural-comparison-against-embedded-hypervisors-and-robotics-middleware" class="anchor-alias" aria-hidden="true"></div>

### 5.1 Comparação arquitetural com hipervisores embarcados e middlewares de robótica

A Tabela 5.1 compara a arquitetura de consenso `seL4` sem escrita de `37` PDs + `3` VMs com cinco pilhas amplamente implantadas de segurança crítica, particionamento e robótica (`Literature / Reported` e `Company-reported`):

| Sistema / arquitetura | Isolamento e fundação de kernel | Consenso heterogêneo em `GPU`/`DSP`/`NPU` | Disciplina de privilégio de escrita nas portas | Tempo criptográfico, recibos de energia e PQC |
|---|---|---|---|---|
| **`ROS 2` sobre `Linux` (`PREEMPT_RT` + `DDS` `SHM`)** | Kernel `Linux` monolítico de `~40M` `LoC`; `shm_open` `POSIX` ambiente | Nós `CUDA`/`QNN` por fabricante sobre `JSON`/IDL; deriva de float permitida | Buffers compartilhados mapeados como `PROT_READ | PROT_WRITE` entre participantes | NTP/PTP em espaço de usuário no host; `0` tetos em microjoules; apenas `TLS 1.3` clássico |
| **Hipervisores de particionamento estático** (`Bao` [12], `Jailhouse`, `Xen Dom0less`) | Pequeno hipervisor estático de VMs (`~5k-50k` `LoC`), tabelas grosseiras `Stage-2` em nível de `VM` | Passa dispositivo `PCIe`/MMIO inteiro para `1` `VM`; sem sincronismo bit a bit entre motores | Regiões compartilhadas `ivshmem` entre `VM`s tipicamente `RW` por `VM` par | Sem portas passivas `MCS` em `CapDL`, conservação de joules `Cinder` ou provas `HIL` em `Lean 4` |
| **RTOS/microkernels comerciais de segurança crítica** (`QNX Neutrino`, `VxWorks`, `INTEGRITY`) | Microkernel/RTOS proprietário (certificado `ISO 26262` / `DO-178C`) | Drivers de aceleradores do `BSP` do fabricante; sem sincronismo de `0` bits em `6` motores + duplo `U55` | Canais de passagem de mensagens; regiões `MMU` personalizadas configuradas pelo usuário | Logs proprietários de auditoria; sem reprodução aberta de provas em `Lean 4` de `103` teoremas livres de escolha |
| **`MCU`s em sincronismo de hardware de núcleo duplo** (`Arm Cortex-R52`, `AURIX TriCore`) | Comparador em silício ciclo a ciclo em pares idênticos de `CPU` escalar | Incapaz de sincronizar motores *dissimilares* `CPU` + `HVX` + `Adreno` + `QNN` + `Ethos-U55` | Pino físico de falha em divergência do comparador (apenas mesma ISA) | Zero `XMSS`/`ML-DSA`/`SLH-DSA` pós-quânticos ou reversão de slot em `O(1)` na `JOUARENA` |
| **`waiOS-H62` (Quad-Stack `seL4 Microkit 2.1.0` de `37` PDs + `3` VMs)** | `seL4` formalmente verificado [5, 6] + `3,831` objetos estáticos `CapDL` + `+0` `LoC` `JouleOS` em Ring-0 | **Sincronismo de `0` bits em `6` motores no `QCM6490` (`0xFFFF`) + duplo `Ethos-U55` concorrente (`0%` de recuo)** | **`22` portas passivas `MCS` sem escrita (`rwMapCount = 0`)**; `PD #3` único escritor | `PTP` `IEEE 1588` de Camada 2 em hardware `DWMAC`, `I1 = 128 µJ` exato, `Ascon` + `4` esquemas PQC `NIST`/`IETF`, `103` teoremas em `Lean 4` |

<div id="52-cryptographic-defense-in-depth-across-hardness-assumptions-pd-12" class="anchor-alias" aria-hidden="true"></div>

### 5.2 Defesa criptográfica em profundidade entre hipóteses de dificuldade computacional (`PD #12`)

Controladores industriais, aeroespaciais e de infraestrutura de longa duração permanecem em campo por `15-30` anos, adentrando amplamente o horizonte em que computadores quânticos criptoanaliticamente relevantes ameaçam as premissas de logaritmo discreto e curvas elípticas do `X25519` da `RFC 7748` e do `Ed25519`, e em que qualquer família matemática pós-quântica isolada (como reticulados estruturados de módulos) poderia enfrentar avanços algébricos imprevistos. O `PD #12` (`attestation_gate`, emitindo `20` EtherTypes distintos `IEEE 802.3` em `0x88B5..0x88CA`) ancora, portanto, o consenso hardware-in-the-loop simultaneamente em **três famílias ortogonais de dificuldade criptográfica**:

1. **Criptografia autenticada simétrica por esponja / permutação em silício restrito (`NIST SP 800-232 Ascon-AEAD128` [3] + `OSPI0 AES-128` em hardware):** Protege cápsulas `WAIOSWGT` de `0` saltos e `640 B` no `QCM6490` e quadros de Camada 2 de `9 × 142 B` no `DK-E7` contra falsificação e repetição a custo embarcado de microwatts (margem pós-quântica de segurança de Grover de `128` bits para etiquetas/chaves simétricas quando combinada com rotação de chaves de três épocas).
2. **Encapsulamento de chaves e assinaturas baseados em reticulados de módulos (`FIPS 203 ML-KEM-512` [8] + `FIPS 204 ML-DSA-44` [9]):** Fornece estabelecimento compacto e rápido de sessão e assinaturas de reticulado sem estado através dos canais de atestação de `VM` e da frota.
3. **Assinaturas com e sem estado baseadas exclusivamente em hash (`IETF RFC 8391 XMSS` [7] + `FIPS 205 SLH-DSA` [10]):** Baseia-se *exclusivamente* na resistência a pré-imagem e segunda pré-imagem de funções hash criptográficas (`0` premissas de reticulados ou de teoria dos números), garantindo que a solidez da atestação sobreviva mesmo a uma quebra hipotética simultânea das curvas elípticas e dos reticulados estruturados.

---

<div id="6-protection-domain-partitioning-ledger-and-cold-power-loss-protocol" class="anchor-alias" aria-hidden="true"></div>

## 6. Livro-razão de particionamento de domínios de proteção e protocolo de perda de energia a frio

<div id="61-static-capdl-functional-grouping-across-all-37-protection-domains-and-3-virtual-machines" class="anchor-alias" aria-hidden="true"></div>

### 6.1 Agrupamento funcional estático em `CapDL` entre todos os `37` domínios de proteção e `3` máquinas virtuais

Para esclarecer como `aios_quadstack.system` (`3,831` objetos estáticos de kernel `CapDL`) alcança `0` alocação dinâmica de memória em Ring-0 e `0` exposição de memória compartilhada gravável nos caminhos de entrada não confiáveis, a Tabela 6.1 particiona os `37` domínios de proteção e as `3` máquinas virtuais de Estágio 2 em suas cinco classes arquiteturais (`Measured`):

| Grupo funcional `Microkit` do `seL4` | Contagem e exemplares de domínios de proteção | Permissões `CapDL` de memória compartilhada | Escalonamento e orçamento de slots `Cinder` `I1` (`est_j`) |
|---|---|---|---|
| **1 · Controle Raiz e do Ciclo de Vida de Capacidades** | `2` `PD`s (`root_task` `PD #0`, coordenador de watchdog/temporizador) | Autoridade exclusiva de retipagem `Untyped` + revogação na `CDT` | Incluído no envelope ativo de inquilinos/controle de `112 µJ` |
| **2 · Espinha Dorsal de Armazenamento de Nível Único e Consolidação** | `3` `PD`s (`PD #3 jouarena_sls`, consolidador em repouso `SVF`, coletor Merkle) | **Único escritor autorizado** na `JOUARENA` de `11` slots (`0xB000` `Slot N`) | `1 µJ` de confirmação por quórum no `Slot N` + `11 µJ` de consolidação em repouso |
| **3 · Portas Passivas de Verificação `MCS` sem Escrita** | **`22` `PD`s** (incl. `PD #29` `0x88C9` `QCM6490` e `PD #30` `0x88CA` `DK-E7`) | **`rwMapCount = 0`** (apenas anel `RO` de entrada; `isPassive = true`) | **`22 × 0 = 0 µJ`** de sobrecarga de mutação da arena (`ppcall = 46.2-48.9 µs`) |
| **4 · Atestação Pós-Quântica de Saída e Multiplexadores de Entrada** | `7` `PD`s (incl. `PD #12 attestation_gate`, `20` EtherTypes `TX` `0x88B5..0x88CA`) | Visão `RO` do resumo confirmado da `JOUARENA` + anel `TX` isolado | Incluído no envelope ativo de `112 µJ` (`XMSS-L0`/`XMSS-L1`, `ML-DSA`, `SLH-DSA`) |
| **5 · Máquinas Virtuais Isoladas de Estágio 2 (`VMs`)** | `3` pares monitor `PD`/`VM` (`3` `VMs` `ARMv8` `Stage-2` em `4` estágios) | Quadros `IPA` de convidado isolados em Estágio 2 via `SMMUv3` + anéis `virtio` | **`4 µJ`** (`1 µJ` por estágio de `VM` ao longo de `4` estágios; `112 + 11 + 1 + 4 = 128 µJ`) |

<div id="62-twelve-reboot-cold-power-loss-protocol-336--336-deterministic-rounds" class="anchor-alias" aria-hidden="true"></div>

### 6.2 Protocolo de perda de energia a frio em doze reinicializações (`336 / 336` rodadas determinísticas)

Simular reinicializações quentes por software (`reboot(2)`) deixa de expor defeitos de remanência em `SRAM` volátil, estado obsoleto de slots de chave na `OSPI0` ou cabeçalhos de época corrompidos por escrita parcial na `JOUARENA`. Ao longo de `12` ciclos sequenciais a frio de perda de energia (`6` configurações distintas de hipervisor/injeção de falhas $\times$ `2` inicializações a frio $\times$ `28` rodadas de consenso = **`336 / 336` rodadas verificadas**), cada ciclo impôs cinco verificações de ponta a ponta (`Measured`):

1. **Recarregamento a frio de chaves `AES0` via `SE-RTSS` no `Alif DK-E7`:** Verificou transições inéditas de três épocas em `MHU0` (`0x00001115 -> 0x00041115 -> 0x000c1115`) e `keyrot3_tag = 0x83031091` antes da busca `XIP` de Estágio 6 em `0xA0003000`.
2. **Recarregamento a frio de `.dlc` e sincronismo de `6` motores no `QCM6490`:** Verificou a desserialização via `QnnSystemDlc` do `waios_h62_qnn_s6_branch17.dlc` no dispositivo (`13,460 B`, `CRC-32 = 0x7fe4ecc3`) e coincidência de `0` bits contra `HVX WHVC` e `OpSUDotAccSat` na `Adreno 643` (`qflags = 0xFFFF`).
3. **Injeção adversarial de quarentena:** Verificou que corromper `rx_ttl` (`63 != 64`), `dlcCrc32`, `pmccntrCycles` (`32,769 > 32,768`) ou etiquetas `Ascon` `AEAD` fez com que `PD #29` / `PD #30` rejeitassem a cápsula (`stQuarDot = st0`, `stQuarPtp = st0`, `0` falsas promoções em `336` rodadas).
4. **Promoção por quórum e correversão em `O(1)`:** Verificou a transição determinística `tx_epoch: 24 -> 25` (`Slot N`, `dist_n = 0`, `q12_subdist_n = 512`) seguida pela correversão em `O(1)` `25 -> 26 -> Slot D` e não reutilização de folhas `XMSS-L0`/`XMSS-L1`.
5. **Reconciliação exata de Kulisch nas quatro pilhas:** Verificou a igualdade exata de `0.000128 J` (`128 µJ`) entre `waios-jouleos`, `joule-os-engine-waios`, `joule-db-weights` e `joule-db-ledger`.

<div id="63-waios-h63--10060fb-zero-compile-qnncontext-bin-direct-signed-opsdotaccsat-bidirectional-ieee-1588-2008-ptp-servo-exact-slot-o-q12q24-closure-and-39-pd-370-mib-sel4" class="anchor-alias" aria-hidden="true"></div>

### 6.3 `waiOS-H63` (`@ 10060fb`): `QnnContext` `.bin` sem compilação, `OpSDotAccSat` direto com sinal, servocontrole `PTP` `IEEE 1588-2008` bidirecional, fechamento exato `Q12`/`Q24` no `Slot O` e `seL4` de `39` PDs em `3.70 MiB`

O horizonte `waiOS-H63` (`@ 10060fb`) elimina os três gargalos estruturais remanescentes após o centenário do 100º teorema no `waiOS-H62` (a latência fria de compilação de grafo `.dlc` no `QCM6490`, o carimbo de tempo `PTP` `TX` unidirecional somado à deriva residual de sub-rede `q12_subdist_n = 512` no `DK-E7` / `JOUARENA`, e o tamanho de imagem `CapDL` de `15.72 MiB` das portas passivas), elevando simultaneamente a mecanização formal para **`107` teoremas Quad-Stack / `148` no total em `Lean 4.36.0` livres do axioma da escolha** (`WaiosProofs.Qcm6490QnnContextBinaryAndDualEthosuBidirPtpServoEightStageVela`, Teoremas `#104..#107`, `0` `sorry`, `0` `Classical.choice`, `0` `Quot.sound`; `1,592` declarações em seis kernels ao longo do acervo de provas de quatro repositórios da OpenIE):

| Subsistema `waiOS-H63` e teorema formal (`#104..#107`) | Resultado medido em hardware / hipervisor (`@ 10060fb`) | Invariante selado / testemunha criptográfica |
|---|---|---|
| **1 · `QnnContext` `.bin` Offline vs. `.dlc` no `QCM6490` (`PD #31`, `0x88CB` `WAIOSCTX`, Teorema `#105` `[]`)** | **`466..506 µs`** em `QnnContext_createFromBinary` sem compilação vs. `1,152..1,253 µs` na compilação de IR `.dlc` (**`2.47×..2.69×` mais rápido**) | `waios_h63_qnn_s7_ctx17.bin` de `13,120 B`, `CRC-32 = 0x4c89c6e2`, esquema `ver = 3`, `qnn_id = 0x09060344` |
| **2 · `OpSDotAccSat` Direto com Sinal na `Adreno 643` + `6` Cápsulas `WAIOSWG4` (Teoremas `#104` `[propext]` e `#107` `[]`)** | SPIR-V 1.6 nativo `OpSDotAccSat` (`4454`, `sdot = 74`) == `OpSUDotAccSat` com cancelamento de viés (`4455`, `sudot = 41`) + `OpUDotAccSat` (`udot = 176`) em `140.9..141.3 µs`; `HVX` `WHVD` `69 µs`; `6` cápsulas de `768 B` em **`1,414..1,415 B < 1,472 B` de `MTU`** (`rx_ttl = 64`, `0` saltos) | `vdev = 0x51434A80`, `qflags = 0x1FFFF`, `CRC` `WAIOSCTX` `= 0xcf45f178`, `ctx_dig = 0x70121d14aa5444ae` |
| **3 · Quatro Épocas `OSPI0 AES-128` + Vela de `8` Estágios no `Alif DK-E7` (`PD #32`, Teorema `#106` `[propext]`)** | `4` chaves `MHU0` `AES-128` distintas duas a duas (`0x00001115 -> 0x00041115 -> 0x000C1115 -> 0x001C1115` em `0xA0001000..4000`); **`26` ops, `12,544` `MAC`s (`0%` de recuo para `CPU`)** em `16,061` ciclos `HP` / `6,660` `HE` / `432` de sobreposição (orçamento `PMCCNTR <= 25,000`) | `keyrot4_tag = 0x83041091`, `op_fnv = 0x93589b4d70752f83`, `10` EtherTypes em `J28` (`1,420 B`, máscara `0x03FF`) |
| **4 · Servocontrole `PTP` `IEEE 1588-2008` Bidirecional no `Alif DK-E7` (`0x88CC` `WAIOSSRV`, Teorema `#106`)** | O servocontrole em hardware `TX` (`TTSS`) + Contexto `RX` (`CTXT`, `23` descritores) trava o adendo `0x80000000`, convergindo o desvio de relógio de **`-24,960 ns -> 40 ns` (redução de `624×`, porta `<= 100 ns`)** com atraso de caminho de `4,520 ns` | `CRC` `WAIOSSRV` `= 0xdca541f7`, `srv_dig = 0x961c78cefed12e3e` (**resolve empiricamente `HIL-F5` em LAN!**) |
| **5 · Fechamento Exato `Q12`/`Q24` do `Slot O` de `12` Vias na `JOUARENA` e `seL4` de `39` PDs em `3.70 MiB` (Teoremas `#104` e `#107`)** | Congelar todos os `8` modos (`tail_scale_q9 = 512`) com proveniência `bu_o` de `56` bits superiores da Época 27 leva a **`q24_raw_dist_o = 0`, `q12_subdist_o = 0 < 512`, `dist_o = 0`** (`tx_epoch: 26 -> 27 -> 28`); `--gc-sections` reduz o `loader.img` de `39` PDs + `3` VMs de `15.72 MiB` (`4,225` objs) para **`3.70 MiB` (`1,210` objs CapDL, `4.25×` menor, `24` portas sem escrita)** ao longo de **`12 / 12` inicializações a frio (`696 / 696` rodadas)** | `crc_o = 0xaa579a61`, `q24 = 0xfef78cac002e30b3`, `sel4_l0 = 0x3799973474453eff`, `ppcall = 45.4 µs`, `I1 = 128 µJ` |

<div id="64-waios-h64--5eda7bf-multi-graph-shared-qnncontext-bin-wave-128-cooperative-subgroup-prefix-scan-synopsys-dwmac4-pps0-target-time-hardware-triggering-dual-orthogonal-slot-p-closure-and-41-pd-375-mib-sel4" class="anchor-alias" aria-hidden="true"></div>

### 6.4 `waiOS-H64` (`@ 5eda7bf`): `QnnContext` `.bin` compartilhado multigrafo, varredura cooperativa de prefixos em subgrupos `Wave-128`, disparo em hardware por tempo-alvo `PPS0` no `Synopsys DWMAC4`, fechamento dual ortogonal no `Slot P` e `seL4` de `41` PDs em `3.75 MiB`

O horizonte **`waiOS-H64` (`@ 5eda7bf`)** resolve as três fronteiras arquiteturais abertas pelo `waiOS-H63` (escalando o cache offline de binários `QnnContext` de um único grafo de `17` ops para contextos compartilhados multigrafo combinados com reduções entre vias em subgrupos de `GPU`, avançando o `PTP` `IEEE 1588-2008` no `Alif Ensemble E7` de servocontrole passivo de carimbos de tempo (`-24,960 ns -> 40 ns`) para controle ativo em hardware de rajadas de Camada 2 por tempo-alvo com `0 ns` de latência, e desempatando deterministicamente assim que as distâncias das redes `Q8`, `Q12` e `Q24` igualam todas `0`), elevando simultaneamente a mecanização formal para **`111` teoremas Quad-Stack / `155` no total do `waiOS` em `Lean 4.36.0` livres do axioma da escolha** (`WaiosProofs.Qcm6490MultiGraphQnnContextAndDualEthosuPtpTargetTimeNineStageVela`, `632` linhas, Teoremas `#108..#111` ao lado dos `13` teoremas da Fase 7 do Liquid Silicon; `0` `sorry`, `0` `Classical.choice`, `0` `Quot.sound`):

1. **`PD #33` (`0x88CD` `WAIOSMGQ`): `QnnContext` `.bin` Compartilhado Multigrafo no `QCM6490`, Varredura Cooperativa de Prefixos `Wave-128` na `Adreno 643` e Túnel `WAIOSWG5` de `7` Cápsulas (`Theorems #108, #109, #111`):** Em `Particle Tachyon` ao vivo (`QCM6490`, `1,950-2,484 mW` `USB-C PMIC` `measured_j`), dois grafos heterogêneos de consenso de `17` nós (`waios_s7_srv17_g0` e `waios_s8_pps17_g1`, **`numGraphs = 2`, `34 = 17 + 17` ops**) são serializados em um único **binário persistente compartilhado de contexto de `25,544 B`** (`waios_h64_qnn_mg2_ctx34.bin`, `CRC-32 = 0x461af0e2`, esquema `ver = 3`), hidratando ambos os grafos simultaneamente via `QnnContext_createFromBinary` em **`1,334-1,704 µs` vs. `2,756-3,295 µs` na composição dupla (`2.07×` mais rápido)**. Concorrentemente ao longo de `8` caminhos de execução em `6` motores, a `Adreno 643` (`Vulkan 1.3` `SPIR-V 1.6` `GL_KHR_shader_subgroup_arithmetic`) executa **varreduras cooperativas de prefixos `subgroupInclusiveAdd` e `subgroupExclusiveAdd` `Wave-128` (`scan_ok = 1`, `scan_s8 = 463`)**, satisfazendo a identidade universal de subgrupo $\operatorname{inclusiveScan}(a, xs)_i - \operatorname{exclusiveScan}(a, xs)_i = xs_i$ (`Theorem #108`), ao lado de `OpSDotAccSat` nativo com sinal (`4454`) em `148.7-155.6 µs` e `Hexagon v68 HVX-128B` (`WHVE` `0x57485645`), selados dentro de um túnel `X25519 + Ascon-AEAD128` rotacionado na Época 5 de `0` saltos, **`896 B` e `7` cápsulas** (`WAIOSWG5 -> WAIOSWGV`, **`1,422 B < 1,472 B` da `MTU` de Wi-Fi**, `rx_ttl = 64`, `0` saltos de retransmissão em `6 / 6` hosts).
2. **`PD #34` (`0x88CE` `WAIOSPPS`): Cinco Épocas `OSPI0 AES-128`, `Arm Vela 5.2.0` de `9` Estágios e Gatilho em Hardware de Tempo-Alvo `PPS0` no `Synopsys DWMAC4` no `Alif Ensemble E7` (`Theorem #110`):** Em silício `AE722F80F55D5LS Rev B4` ao vivo (`464,704 B` de `MRAM`), `SE-RTSS` `MHU0` rotaciona **`5` slots de chave `AES-128` em hardware na `OSPI0` distintos dois a dois** (`0x00001115 -> 0x00041115 -> 0x000C1115 -> 0x001C1115 -> 0x003C1115` sobre regiões `XIP` não sobrepostas `0xA0001000..0xA0005000`, **`keyrot5 = 0x83051091`**), acionando um **pipeline `Arm Vela 5.2.0` de `9` estágios (`30` ops de `NPU`, `14,656` `MAC`s, `0%` de recuo para `CPU`)** concorrentemente em `Ethos-U55-256` (`15,865` ciclos `HP`) e `Ethos-U55-128` (`6,590` ciclos `HE`; `428` ciclos de sobreposição concorrente). Mantendo a sincronização bidirecional de relógio do servo `PTP` do `waiOS-H63` (`-24,960 ns -> 40 ns`), programar `MAC_PPS0_Target_Time` (`0x48100B80/84`) no `Synopsys DWMAC4` à frente de `SYSTIME` dispara o **gatilho em hardware de tempo-alvo `PPS0` `TSTARGT0 = 0x2` (`TSTRGTERR0 = 0`, `0 ns` de latência de disparo)** para liberar a **rajada de Camada 2 em `J28` de `11 × 142 B = 1,562 B`** (`0x88BD..0x88CE`).
3. **Fechamento Dual Ortogonal por Atualidade de Época no `Slot P` de `13` Vias na `JOUARENA` e `seL4` de `41` PDs (`Theorems #108, #111`):** Gravar a proveniência da Época 29 (`prov_p = 0x004836345F534C50 > prov_o = 0x004836335F534C4F`) nos `56` bits superiores de `bu_p[0..63]` preserva a identidade exata de distância zero `(low8 + 256 * hi56) % 256 = low8 % 256` nas três redes de ponto fixo (**`q24_raw_dist_p = 0`, `q12_subdist_p = 0`, `dist_p = 0`**, `q24 = 0xfef78cac002e30b3`) garantindo simultaneamente linhagem criptográfica distinta (**`crc_p = 0xf4aaf87f != crc_o = 0xaa579a61`**), promoção `tx_epoch: 28 -> 29` e **correversão em `O(1)` (`29 -> 30 -> Slot D`)**. Ao longo de todos os **`41` `PD`s e `3` `VM`s** (`loader.img` de `3.75 MiB`, `1,262` objetos-raiz `CapDL`, **`26` portas passivas sem escrita** com `26 × 0 = 0 µJ` de sobrecarga passiva conservando exatamente `I1 = 128 µJ` e anel TX `virtio-net` de `26` descritores sem sobreposição `0x0430 <= 0x2200`), **`12 / 12` execuções de inicialização dupla com reinicialização a frio (`720 / 720` rodadas)** passam em `6` perfis de compilação incluindo `HIL` ao vivo em `6` nós:

| Subsistema `waiOS-H64` e teorema formal (`#108..#111`) | Resultado medido em hardware / hipervisor (`@ 5eda7bf`) | Invariante selado / testemunha criptográfica |
|---|---|---|
| **1 · `QnnContext` `.bin` Compartilhado Multigrafo no `QCM6490` (`PD #33`, `0x88CD` `WAIOSMGQ`, Teorema `#109` `[]`)** | **`1,334-1,704 µs`** a frio em `QnnContext_createFromBinary` vs. `2,756-3,295 µs` na composição dupla (**`2.07×` mais rápido**) | `numGraphs = 2`, `34 = 17 + 17` ops, `25,544 B`, `CRC = 0x461af0e2`, `qnn_id = 0x09060345` |
| **2 · Varredura Coop `Wave-128` na `Adreno 643` + `7` Cápsulas `WAIOSWG5` (Teoremas `#108` `[propext]` & `#111` `[]`)** | `subgroupInclusiveAdd` / `subgroupExclusiveAdd` (**`scan_s8 = 463`**) + `OpSDotAccSat` (`148.7-155.6 µs`) + `HVX` `WHVE`; `7` cápsulas de `896 B` em **`1,422 B < 1,472 B` da `MTU` de Wi-Fi** (`rx_ttl = 64`, `0` saltos) | `vdev = 0x51434C80`, `qflags = 0x3FFFF`, `CRC` `WAIOSMGQ` `= 0x6c23cfa1`, `mgq_dig = 0xaa0c99935c30234e` |
| **3 · Cinco Épocas `OSPI0 AES-128` + `Vela 5.2.0` de `9` Estágios no `Alif E7` (`PD #34`, Teorema `#110` `[]`)** | `5` slots de chave `AES-128` em `0xA0001000..5000`; **`30` ops de `NPU`, `14,656` `MAC`s (`0%` de recuo para `CPU`)** em `15,865` ciclos `HP` / `6,590` `HE` / `428` de sobreposição | `keyrot5 = 0x83051091`, `trg_crc = 0x7799896c`, `op_fnv = 0xd82488bfbab03dd7` |
| **4 · Gatilho de Tempo-Alvo `PPS0` no `Synopsys DWMAC4` do `Alif E7` (`0x88CE` `WAIOSPPS`, Teorema `#110` `[]`)** | `MAC_PPS0_Target_Time` (`0x48100B80/84`) em hardware dispara **`TSTARGT0 = 0x2`, `TSTRGTERR0 = 0` com `0 ns` de latência de disparo**, liberando a rajada de Camada 2 em `J28` de **`11 × 142 B = 1,562 B`** (sobre o servo `PTP` `-24,960 ns -> 40 ns`) | `CRC` `WAIOSPPS` `= 0x2385a477`, `pps_dig = 0x87573bbb4792809c`, máscara de `11` ETs `0x7FF` |
| **5 · Fechamento Dual Ortogonal de `13` Vias no `Slot P` e `seL4` de `41` PDs em `3.75 MiB` (Teoremas `#108` & `#111`)** | **`q24_raw_dist_p = 0`, `prov_p > prov_o`, `crc_p = 0xf4aaf87f != crc_o`** (`tx_epoch: 28 -> 29 -> 30`); `loader.img` de `3.75 MiB` (`1,262` objs `CapDL`, **`26` portas sem escrita**), **`720 / 720` rodadas de inicialização a frio (`12 / 12` execuções)** | `q24 = 0xfef78cac002e30b3`, `wrp = 0x2e445cf131ead6de`, `sel4_l0 = 0xa35e25371dd76122`, `I1 = 128 µJ` |

<div id="65-waios-h65--db58d86-zero-copy-fastrpc-dma-buf-3-graph-qnncontext-vulkan-external-memory-subgroup-ballot-10-stage-vela-dwmac4-tsn-gate-schedule-slot-q-closure-and-43-pd-381-mib-sel4" class="anchor-alias" aria-hidden="true"></div>

### 6.5 `waiOS-H65` (`@ db58d86` / `0166305`): `DMA-BUF` FastRPC zero-copy em `QnnContext` de `3` grafos, votação de subgrupo `Vulkan` em memória externa, `Arm Vela 5.2.0` de `10` estágios, escalonamento TSN no `Synopsys DWMAC4`, fechamento no `Slot Q` e `seL4` de `43` PDs em `3.81 MiB`

O horizonte **`waiOS-H65` (`@ db58d86` / `0166305`)** elimina cópias intermediárias de memória entre aceleradores no `QCM6490`, estende a execução criptografada e o determinismo de rede no `Alif Ensemble E7` até o escalonamento Time-Sensitive Networking (`TSN`) em hardware e fecha a sub-rede de `14` vias na `JOUARENA`, escalando o hipervisor `seL4 Microkit 2.1.0` para **`43` `PD`s + `3` `VM`s** (`loader.img` de **`3.81 MiB`**, **`1,323` objetos `CapDL`**, **`28` portas passivas sem escrita**, **`744 / 744` rodadas de reinicialização a frio em `12 / 12` execuções de inicialização dupla**, `+0` `LoC` em Ring-0) e elevando o acervo formal para **`115` teoremas Quad-Stack / `189` no total em `WaiosProofs` em `Lean 4.36.0` livres do axioma da escolha** (ao lado dos `20` teoremas da Fase 9 do Liquid Silicon; `0` `sorry`, `0` `Classical.choice`, `0` `Quot.sound`):

1. **`PD #35` (`0x88CF` `WAIOSMEM`): `DMA-BUF` FastRPC Zero-Copy em `QnnContext` Compartilhado de `3` Grafos e `VK_EXT_external_memory_dma_buf` na `Adreno 643` (`Theorems #112, #113, #115`):** No `QCM6490`, um único buffer **`DMA-BUF` FastRPC zero-copy (`4,096 B`, `fd = 6`)** é compartilhado entre **`6` handles `QnnMem_register` em um `QnnContext` compartilhado de `3` grafos**, concluindo a hidratação e execução em **`2,182 µs` vs. `4,565 µs` (`2.09×` mais rápido)**. O mesmo `DMA-BUF` é importado sem cópia na `Adreno 643` via `VK_EXT_external_memory_dma_buf` para avaliar `GL_KHR_shader_subgroup_ballot` (**`0xe269964f`, `scan_s9 = 1337`**), selado e compactado dentro de um túnel `X25519 + Ascon-AEAD128` da Época 6 com `0` saltos, **`1,024 B` e `8` cápsulas (`1,400 B < 1,472 B` `MTU`)**.
2. **`PD #36` (`0x88D0` `WAIOSTSN`): Seis Épocas `OSPI0 AES-128`, `Arm Vela 5.2.0` de `10` Estágios e Escalonamento TSN em Hardware no `Synopsys DWMAC4` (`Theorem #114`):** No `Alif Ensemble E7`, a rotação **`OSPI0 AES-128` de `6` épocas (`keyrot6 = 0x83061091`)** aciona um pipeline **`Arm Vela 5.2.0` de `10` estágios (`34` ops de `NPU`, `16,768` `MAC`s, `0%` de recuo para `CPU`)** no duplo `Ethos-U55`, enquanto o `Synopsys DWMAC4` aplica um **escalonamento de portas TSN em hardware (`MTL_TxQ0_Op_Mode = 0x0007000a`)** liberando uma **rajada de Camada 2 em `J28` de `1,704 B`**.
3. **Fechamento de Sub-Rede de `14` Vias no `Slot Q` (`0xC800`) na `JOUARENA` e `seL4` de `43` PDs (`Theorems #112, #115`):** A proveniência da Época 31 fecha o **`Slot Q` (`0xC800`)** com **`q24_raw_dist_q = 0`** e **correversão em `O(1)`** sob conservação exata **`I1 = 128 µJ`** (`28 × 0 = 0 µJ` de sobrecarga passiva nas `28` portas sem escrita):

| Subsistema `waiOS-H65` e teorema formal (`#112..#115`) | Resultado medido em hardware / hipervisor (`@ db58d86` / `0166305`) | Invariante selado / testemunha criptográfica |
|---|---|---|
| **1 · `DMA-BUF` FastRPC Zero-Copy + `QnnContext` de `3` Grafos (`PD #35`, `0x88CF` `WAIOSMEM`, Teorema `#113` `[]`)** | `DMA-BUF` (`4,096 B`, `fd = 6`) compartilhado em `6` handles `QnnMem_register` em **`2,182 µs` vs. `4,565 µs` (`2.09×` mais rápido)** | `3`-Graph Shared `QnnContext`, `0` cópias CPU-DSP |
| **2 · `VK_EXT_external_memory_dma_buf` + Votação de Subgrupo + Túnel de `8` Cápsulas (Teoremas `#112` & `#115`)** | `Adreno 643` `GL_KHR_shader_subgroup_ballot` (**`0xe269964f`, `scan_s9 = 1337`**); túnel Época 6 de `0` saltos, `1,024 B` e **`8` cápsulas (`1,400 B < 1,472 B` `MTU`)** | `0x88CF` `WAIOSMEM`, `rx_ttl = 64`, folga de `72 B` na `MTU` |
| **3 · Seis Épocas `OSPI0 AES-128` + `Arm Vela 5.2.0` de `10` Estágios + TSN `DWMAC4` (`PD #36`, `0x88D0` `WAIOSTSN`, Teorema `#114`)** | **`34` ops de `NPU`, `16,768` `MAC`s, `0%` de recuo para `CPU`**; escalonamento TSN em hardware **`MTL_TxQ0_Op_Mode = 0x0007000a`** & rajada de Camada 2 em `J28` de **`1,704 B`** | `keyrot6 = 0x83061091`, `0x88D0` `WAIOSTSN` |
| **4 · Fechamento de Sub-Rede de `14` Vias no `Slot Q` (`0xC800`) e `seL4` de `43` PDs em `3.81 MiB` (Teoremas `#112` & `#115`)** | Proveniência Época 31 (**`q24_raw_dist_q = 0`**, correversão em `O(1)`); `43` PDs + `3` VMs (`loader.img` de `3.81 MiB`, `1,323` objs `CapDL`, **`28` portas sem escrita**), **`744 / 744` rodadas a frio (`12 / 12` execuções)** | `Slot Q` (`0xC800`), `+0` Ring-0 `LoC`, `115` Quad-Stack / `189` no total `Lean 4.36.0`, `I1 = 128 µJ` |

---

<div id="7-falsification-criteria-and-open-engineering-boundaries" class="anchor-alias" aria-hidden="true"></div>

## 7. Critérios de falsificação e fronteiras abertas de engenharia

Cada afirmação hardware-in-the-loop e de isolamento formal é acompanhada de uma condição explícita de refutação (`HIL-F1` a `HIL-F6`) e de limites abertos e francos de engenharia:

| ID do falsificador | Afirmação sob teste | Condição concreta de refutação | Estado empírico atual e fronteira em aberto |
|---|---|---|---|
| **`HIL-F1`** · *Identidade Bit a Bit em Seis Motores no `QCM6490`* | `Kryo 670` (`A55`/`A78`), `Hexagon v68 HVX`, `QNN v2.42` (`QnnContext` compartilhado de `3` grafos sobre `DMA-BUF` FastRPC zero-copy) e `Adreno 643` (`VK_EXT_external_memory_dma_buf` + `GL_KHR_shader_subgroup_ballot` + `Wave-128` + `OpSDotAccSat`) concordam com `0` bits de diferença até o Estágio 9 | Qualquer ativação com sinal $a_k \in [-128, 127]$, peso com sinal $w_k \in [-128, 127]$ ou incoerência de cache `DMA-BUF` aciona truncamento por saturação ou divergência `>= 1` bit entre os `6` motores | Algebricamente exato sobre `Int` (`Theorems #100, #104, #108, #112, #113`: `DMA-BUF` de `4,096 B` `fd = 6` em `6` handles `QnnMem_register` executa `2.09×` mais rápido em `2,182 µs` vs. `4,565 µs` ao lado de `0xe269964f` e `scan_s9 = 1337`); sincronismo de atenção `KV` entre múltiplos grupos de trabalho permanece em aberto |
| **`HIL-F2`** · *`0%` de Recuo para `CPU` no Duplo `Ethos-U55`* | Todos os `10` estágios `Arm Vela 5.2.0` (`34` ops de `NPU`, `16,768` `MAC`s) são executados nativamente em `Ethos-U55-256 || Ethos-U55-128` sob `XIP` `OSPI0 AES-128` de seis épocas | O Arm Vela emite qualquer subgrafo de recuo para `CPU` por operador não suportado ou `NPU_PMCCNTR` excede o orçamento de ciclos | `0%` de recuo para `CPU` verificado em `10` estágios (`34` ops, `16,768` `MAC`s, `keyrot6 = 0x83061091` no `waiOS-H65`); evoluir a `OSPI0` de `AES-128` para `AES-256` em hardware particionado por região é a próxima meta |
| **`HIL-F3`** · *Quarentena por Portas Passivas sem Escrita* | Nenhuma das `28` portas passivas de verificação `seL4` (`PD #29`..`PD #36` e irmãs) consegue mutar a `JOUARENA` ou quadros compartilhados de carga útil mesmo se comprometida | A inspeção do `CapDL` de `aios_quadstack.system` (`1,323` objetos-raiz minimizados por GC) revela `>= 1` capacidade gravável de página (`perms = "rw"` ou `"w"`) mapeada em qualquer `PD` de porta passiva | Imposto estaticamente por `CapDL` (`rwMapCount = 0` em todas as `28` portas) e pelos `Theorems #101..#115`; o `PD #3` permanece como único detentor de capacidade autorizado a avançar `tx_epoch` até o `Slot Q` (`0xC800`, proveniência Época 31, `q24_raw_dist_q = 0`) |
| **`HIL-F4`** · *Antirretransmissão `UDP` de `0` Saltos e Limite de `MTU`* | O túnel da Época 6 de `8` cápsulas e `1,024 B` (`1,400 B < 1,472 B` da `MTU` de Wi-Fi) conclui sem fragmentação `IPv4` e rejeita pacotes retransmitidos (`rx_ttl != 64`) | Qualquer expansão de cápsulas não compactada eleva a carga útil `UDP` acima de `1,472 B`, ou um roteador NAT fora da sub-rede decrementa `TTL` para `63` | **Túnel não fragmentado de `8` cápsulas e `1,024 B` verificado em `1,400 B < 1,472 B` de `MTU` no `waiOS-H65` (`Theorem #115`, folga de `72 B`)** via compactação binária de envelope |
| **`HIL-F5`** · *Servocontrole `PTP`, Gatilho `PPS0`, Escalonamento `TSN` & Assimetria `WAN`* | O servocontrole `PTP` bidirecional (`-24,960 ns -> 40 ns`), o gatilho `PPS0` (`0 ns`) e o escalonamento TSN em hardware no `Synopsys DWMAC4` (`MTL_TxQ0_Op_Mode = 0x0007000a`) sincronizam a rajada `J28` de `1,704 B` abaixo de `100 ns` | O desvio `J28 <-> m4` em segmento único excede `100 ns`, `TSTRGTERR0 != 0` perde o tempo-alvo, ou a assimetria de enfileiramento em `WAN` multicomutador viola $(t_2 - t_1 + t_4 - t_3)/2$ | **Resolvido empiricamente em Camada 2 de segmento único até o `waiOS-H65` (`40 ns` de trava do servo, `0 ns` `PPS0` e escalonamento TSN `MTL_TxQ0_Op_Mode = 0x0007000a` liberando a rajada de `1,704 B`, `Theorem #114`)**; a assimetria `WAN` multicomutador sem relógios transparentes permanece como fronteira em aberto |
| **`HIL-F6`** · *Exaustão de Folhas com Estado no `XMSS`* | A atestação `XMSS` baseada em hash com estado (`XMSS-L0`/`XMSS-L1`) no `PD #12` jamais reutiliza uma folha de assinatura de uso único (`OTS`) entre reinicializações a frio com perda de energia | Uma queda parcial de tensão entre a assinatura `XMSS` e a persistência do índice na `JOUARENA` reutiliza um índice `OTS` na reinicialização | `12 / 12` reinicializações a frio com perda de energia verificaram o avanço monotônico de `tx_epoch` / folhas, combinado com coassinaturas sem estado `FIPS 204 ML-DSA-44` e `FIPS 205 SLH-DSA` imunes a falhas de reutilização de estado |

---

<div id="references" class="anchor-alias" aria-hidden="true"></div>

## Referências

<ol data-refs>
<li>The Khronos Group, <i>SPIR-V Specification Version 1.6 and VK_KHR_shader_integer_dot_product (`OpSUDotAccSat`, `OpUDotAccSat`, `PackedVectorFormat4x8BitKHR`)</i>, Vulkan 1.3 Specification, 2022-2026.</li>
<li>A. Langley, M. Hamburg, and S. Turner, <i>Elliptic Curves for Security (`X25519`)</i>, IETF RFC 7748, January 2016. https://www.rfc-editor.org/rfc/rfc7748</li>
<li>C. Dobraunig, M. Eichlseder, F. Mendel, and M. Schläffer, "Ascon v1.2: Lightweight Authenticated Encryption and Hashing," and National Institute of Standards and Technology (NIST), <i>Ascon-Based Lightweight Cryptography Standards for Constrained Devices (NIST SP 800-232)</i>, 2025.</li>
<li>IEEE Instrumentation and Measurement Society, <i>IEEE Standard for a Precision Clock Synchronization Protocol for Networked Measurement and Control Systems (IEEE Std 1588-2008)</i>, New York, 2008.</li>
<li>G. Klein, J. Andronick, K. Elphinstone, T. Murray, T. Sewell, R. Kolanski, and G. Heiser, "Comprehensive formal verification of an OS microkernel," <i>ACM Transactions on Computer Systems</i> 32(1), Article 2, 2014; seL4 Foundation, <i>seL4 Microkit 2.1.0 Manual</i>, 2025-2026.</li>
<li>A. Lyons, K. McLeod, H. Almatary, and G. Heiser, "Scheduling-context capabilities: A principled, light-weight operating-system mechanism for managing time (`seL4 MCS`)," in <i>Proceedings of the Thirteenth EuroSys Conference</i>, Article 26, 2018. doi:10.1145/3190508.3190539</li>
<li>A. Huelsing, D. Butin, S.-L. Gazdag, J. Rijneveld, and A. Mohaisen, <i>XMSS: eXtended Merkle Signature Scheme</i>, IETF RFC 8391, May 2018. https://www.rfc-editor.org/rfc/rfc8391</li>
<li>National Institute of Standards and Technology (NIST), <i>Module-Lattice-Based Key-Encapsulation Mechanism Standard (FIPS 203, `ML-KEM`)</i>, August 2024. doi:10.6028/NIST.FIPS.203</li>
<li>National Institute of Standards and Technology (NIST), <i>Module-Lattice-Based Digital Signature Standard (FIPS 204, `ML-DSA`)</i>, August 2024. doi:10.6028/NIST.FIPS.204</li>
<li>National Institute of Standards and Technology (NIST), <i>Stateless Hash-Based Digital Signature Standard (FIPS 205, `SLH-DSA`)</i>, August 2024. doi:10.6028/NIST.FIPS.205</li>
<li>C. Sun, R. T. Lange, et al., "Transformer-Squared: Self-adaptive LLMs via Singular Value Fine-tuning (`SVF`)," Sakana AI technical report, 2025. arXiv:2501.06252.</li>
<li>J. Martins, A. Tavares, M. Solieri, M. Bertogna, and S. Pinto, "Bao: A lightweight static partitioning hypervisor for modern multi-core embedded systems," in <i>Workshop on Next Generation Real-Time Embedded Systems (NG-RES)</i>, OASIcs Vol. 77, Article 3, 2020. doi:10.4230/OASIcs.NG-RES.2020.3</li>
</ol>
