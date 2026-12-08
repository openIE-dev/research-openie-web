---
title: "Armazenamentos de Nível Único Pós-POSIX e Kernels de Capacidades Contidas: Rompendo o Imposto de Desserialização de Fluxos de Bytes e os Laços de Agentes com Autoridade Ambiente"
deck: "Diagnosticando por que sistemas operacionais legados baseados em fluxos de bytes e invólucros de agentes em shell com autoridade ambiente desperdiçam ordens de grandeza em latência de desserialização e energia de silício, e unindo capacidades de microkernel formalmente verificadas, armazenamentos de nível único sem cópia, arenas atômicas contra falhas e reservas prospectivas em microjoules dentro de uma base computacional confiável com menos de 50 mil linhas."
lang: "pt"
source: "post-posix-single-level-store"
complete: true
---

<div id="post-posix-single-level-stores-and-contained-capability-kernels-breaking-the-byte-stream-deserialization-tax-and-ambient-authority-agent-loops" class="anchor-alias" aria-hidden="true"></div>

*Revisão e1f71e37, 1 de dezembro de 2026. Sistemas complementares: [JouleOS](/products/jouleos/) · [Liquid Silicon](/liquid-silicon/). Dados e código: [research.openie.dev/data/](/data/).*

> **Corrigido em 8 de dezembro de 2026.** Um valor de energia que este artigo dá para `Apple M3 Ultra` é a estimativa do sistema operacional da energia da unidade central de processamento (CPU) de um único processo e não cobre mais nada. Os valores que não se sustentam assim estão marcados como retirados.

<div id="abstract" class="anchor-alias" aria-hidden="true"></div>

## Resumo

Os sistemas operacionais distribuídos em 2026 dividem-se em duas categorias estruturalmente comprometidas. Os incumbentes *Passado-Passado* (`Linux`, Windows New Technology (`NT`), kernel híbrido do macOS (`XNU`) e `Android`, enraizados em premissas de teletipos e discos rotativos de `1970-2015`) forçam estados estruturados e pesos neurais através de sistemas de arquivos virtuais (`VFS`) de fluxo de bytes da Portable Operating System Interface (`POSIX`), concedem a todo processo criado sob um identificador de usuário (`UID`) autoridade ambiente sobre credenciais e soquetes, incorporam `30M-60M` de linhas de `C`/`C++` privilegiado dentro de sua base computacional confiável (`TCB`) e tratam a energia física como um detalhe posterior não contabilizado. Os invólucros operacionais de inteligência artificial (`AI`) *Passado-Presente* (`2023-2026`) mantêm intacta essa fundação de kernel dos anos 1970 enquanto acrescentam novos riscos: distribuições curadas para desenvolvedores com modos de shell de agente não contidos entregam a modelos estocásticos em nuvem autoridade `POSIX` ambiente, escalonadores de chamadas de sistema baseados em grandes modelos de linguagem (`LLM`) no espaço de usuário colapsam a distinção entre proposta estocástica e execução determinística (`Proposer == Disposer`), e invólucros em nuvem de interface gráfica do usuário (`GUI`) queimam watts-hora de centros de dados clicando em botões legados com taxas de erro compostas em múltiplos passos.

Este artigo audita três décadas de pesquisa em sistemas operacionais concebidos do zero (`seL4`, `CertiKOS`, `Hubris`, `Asterinas`, `HarmonyOS Next`, `Fuchsia`, `Twizzler`, `Singularity`, `Barrelfish` e Stanford `Cinder`), documenta com franqueza a falha de engenharia de nosso próprio experimento inicial de kernel monolítico `Jamba-3B` em Ring 0 (`ai-os`, no qual embutir um modelo de `1.8` gigabyte dentro do Ring 0 desencadeou uma explosão de heap de kernel de `1` para `14` megabytes e um teatro de segurança por varredura de strings) e apresenta a síntese **Quad-Stack** de quatro camadas (`seL4 Microkit 2.1.0` + `JouleOS` + `waiOS` + `JouleDB`). Em hardware físico Advanced Micro Devices (`AMD`) `Zen 5` sob Linux Running Average Power Limit (`RAPL`), `Apple M3 Ultra` sob `XNU` Activity Monitor Unit (`AMU`) e `NVIDIA` (arquitetura `Blackwell`) `Jetson Thor` sob um monitor de shunt de barramento Texas Instruments (`TI`) (`INA238`) medindo potência em corrente contínua (`DC`), vincular extensões de versão 1 sem cópia (`ZC1`) de `41,824 B` do Armazenamento de Nível Único (`SLS`) do Hardware-Invariant Operating Substrate (`WAIOS`) diretamente no local reduz a latência fria de carregamento de operador de `85.34-111.73 µs` para **`2.92-5.07 ns` (aceleração de `22,029×-31,532×`, `0` bytes de heap)**, ao passo que substituir o escalonamento por `LLM` a cada enunciado por uma cascata contida por capacidades `PreClassifier -> Tier-A` de instrução única e múltiplos dados (`SIMD`) com tabela de consulta de 4 bits (`LUT4`) `-> Tier-B` governada por `CinderReserveBank` reduz a latência em **`13.15×-15.69×`**, diminui o `measured_j` físico do `TI INA238` no `Jetson Thor` em **`17.09×` (`9.466 J -> 0.554 J`)** e acrescenta **`+0` linhas de código** ao kernel Ring-0 do `JouleOS` de `28,001` linhas (teto de `TCB` `< 50,000` linhas).

**Em palavras simples**

1. Os computadores modernos ainda fingem que cada fragmento de conhecimento estruturado ou memória neural é um arquivo de bytes em fita de papel dos anos 1970: para usar um minúsculo operador de `42` kilobytes, o sistema operacional lê bytes de um disco virtual, copia-os para a memória do usuário e os desempacota em um heap, levando de `85` a `112` microssegundos em vez de `3` a `5` nanossegundos (`22,000×-31,500×` mais lento).
2. Os recentes "sistemas operacionais de `AI`" ou deixam modelos em nuvem correrem soltos no terminal do usuário com acesso irrestrito a chaves privadas e à carga da bateria, ou despertam uma rede neural gigantesca para escalonar cada pequena ação (`Proposer == Disposer`), desperdiçando de `9×` a `17×` mais energia física do chip.
3. Ao separar um minúsculo microkernel de capacidades verificado (`seL4` + `JouleOS`, com menos de `50,000` linhas) de um Armazenamento de Nível Único sem cópia (`WAIOS-SLS-ZC1`), arenas persistentes atômicas contra falhas (`JOUARENA`) e contas bancárias estritas em microjoules (`CinderReserveBank`), um agente executa inferência sem ponto flutuante em `20-29 µs` dentro de um domínio de proteção somente leitura isolado por hardware e para deterministicamente no exato instante em que sua concessão de energia ou de capacidade se esgota.

<div id="terms-and-evidence-labels" class="anchor-alias" aria-hidden="true"></div>

## Termos e rótulos de evidência

<ul id="terms">
<li>POSIX, VFS, UID, TCB, OS, IPC, ABI, API, GUI, HMI, UX, QML, CLI, BPE, ASCII, UTF, JSON, GGUF, FP6: Portable Operating System Interface, sistema de arquivos virtual, identificador de usuário, base computacional confiável (ou bloco de controle de thread na retipagem de capacidades do `seL4`), sistema operacional, comunicação entre processos, interface binária de aplicação, interface de programação de aplicações, interface gráfica do usuário, interface homem-máquina, experiência do usuário, Qt Modeling Language, interface de linha de comando, codificação por pares de bytes, American Standard Code for Information Interchange, Unicode Transformation Format (`UTF-8`), JavaScript Object Notation, GPT-Generated Unified Format e alvo móvel Fairphone 6 (`FP6`)</li>
<li>CPU, GPU, NPU, MCU, ISA, SIMD, FPU, AVX, NEON, RVV, DMA, IOMMU, ACPI, EAS, DMAR, DRHD, BDF, PASID: unidade central de processamento, unidade de processamento gráfico, unidade de processamento neural, unidade microcontroladora, arquitetura do conjunto de instruções, instrução única e múltiplos dados, unidade de ponto flutuante, Advanced Vector Extensions (`AVX-512`), Arm Advanced SIMD (`NEON`), extensão vetorial RISC-V, acesso direto à memória, unidade de gerenciamento de memória de entrada e saída, Advanced Configuration and Power Interface, Energy Aware Scheduling, tabela DMA Remapping, DMA Remapping Hardware Unit Definition, identificador PCI barramento-dispositivo-função e Process Address Space Identifier</li>
<li>AI, LLM, AIOS, AAIOS, KV, OOM, LoC, LOC, OSTD, SIP, CRDT, CALM, RO, OOB, PIN: inteligência artificial, grande modelo de linguagem, LLM Agent Operating System (Mei et al.), Autonomous AI Operating System, cache de atenção chave-valor, falha por falta de memória, linhas de código, Operating System Standard Library (`Framekernel` do Asterinas), Software-Isolated Process (`Singularity`), tipo de dados replicado livre de conflitos, Consistency As Logical Monotonicity, permissão somente leitura, acesso à memória fora dos limites e Policy Invariant Number (`PIN 1..6`, impondo `Proposer != Disposer`)</li>
<li>SLS, WAIOS, ZC1, WSLSZC01, JOUARENA, JSYN, LUT, LUT4, BPW, HV, Q24: Armazenamento de Nível Único (Single-Level Store), Hardware-Invariant Operating Substrate (`waiOS`), formato de extensão sem cópia v1 (`WAIOS-SLS-ZC1`, cabeçalho binário `WSLSZC01`), arena persistente de capacidades atômica contra falhas, contêiner Weight Synapse do `JouleDB` (`JSYN-v1`), tabela de consulta (`SIMD-LUT4`), bits por peso, hipervetor (`BinaryHV`) e anel de ponto fixo 40.24 com sinal</li>
<li>PD, CDT, CNode, TCB, NVM, NIC, CI, SOSP, OSDI, ASPLOS, ATC, YOLO: domínio de proteção, Árvore de Derivação de Capacidades (Capability Derivation Tree), tabela de nós de capacidade, bloco de controle de thread (em objetos de kernel do `seL4`), memória não volátil, controlador de interface de rede, integração contínua, Symposium on Operating Systems Principles, Operating Systems Design and Implementation, Architectural Support for Programming Languages and Operating Systems, Annual Technical Conference e execução não contida de agente com autoridade ambiente (modo de shell "You Only Look Once")</li>
<li>SMMU, VT: Arm System Memory Management Unit (`SMMUv3`) e Virtualization Technology for Directed I/O (`VT-d`)</li>
<li>BLAKE3, SHA, XNU, AMU, RAPL, TI, INA238, DC, RAM, VRAM, DRAM, SRAM, NVMe, SLS-F1: hash criptográfico `BLAKE3` de 256 bits, Secure Hash Algorithm (`SHA-256`), kernel híbrido do macOS (`XNU`), contadores de energia Apple Activity Monitor Unit, contadores de energia no chip Running Average Power Limit, Texas Instruments (monitor digital de potência de precisão `INA238`), corrente contínua, memória de acesso aleatório, RAM de vídeo, RAM dinâmica, RAM estática, Non-Volatile Memory Express e prefixo dos falsificadores do estudo de Armazenamento de Nível Único (`SLS-F1` a `SLS-F6`)</li>
<li>AMD, NVIDIA, AGX, ARM64, IBM, AS, NT, NEXT, PDP, USER, SAP, VM, WRITE, FP16, BF16, KB, MB, GB: Advanced Micro Devices, computação acelerada NVIDIA, família de módulos Jetson `AGX`, arquitetura Arm de 64 bits, International Business Machines (`IBM AS/400` / `IBM i`), Windows `NT`, `HarmonyOS NEXT`, Digital Equipment Corporation `PDP-11`, variável de ambiente de conta POSIX `$USER`, suíte de planejamento de recursos empresariais (`SAP`), máquina virtual de Estágio 2, operação de escrita `DMA` (`DMA_WRITE`), ponto flutuante de 16 bits, Brain Floating Point 16, kilobyte, megabyte e gigabyte</li>
</ul>

Cada afirmação quantitativa neste estudo traz um rótulo explícito de epistemologia da fonte, e cada medição de energia traz uma de quatro classes ortogonais de telemetria (`measured_j ⊥ reported_j ⊥ est_j ⊥ unmetered`) que nunca são somadas entre fronteiras de classe:

| Rótulo | Escopo epistêmico |
|---|---|
| **Projeção** | Um cenário prospectivo condicionado a premissas declaradas de carga de trabalho ou implantação |
| **Reportado por empresa** | Uma especificação de produto, contagem de linhas ou métrica de desempenho declarada por um fabricante ou autor de distribuição sem auditoria independente |
| **Protocolado** | Uma divulgação estatutária em registro público regulatório ou de auditoria governamental |
| **Literatura / Reportado** | Um sistema operacional de pesquisa revisado por pares ou medição de benchmark reportada por autores externos (`SOSP`, `OSDI`, `ASPLOS`, `EuroSys`, `arXiv`) |
| **Medido** | Uma contagem determinística, rastro de latência ou leitura de energia em hardware proveniente de repositórios reproduzíveis da Open Interface Engineering (`waiOS`, `JouleOS`, `JouleDB`; `Signed Provenance · Self-Checked`), separando estritamente `measured_j` (shunt externo CC `TI INA238` no NVIDIA Jetson AGX Thor), `reported_j` (`Linux RAPL` no AMD Zen 5 e `XNU AMU` no Apple M3 Ultra), `est_j` (modelos analíticos de custo unitário) e `unmetered` (contagens de linhas, contagens de objetos `CapDL` e verificações de convergência `CALM` com `board_metered: false`) |

---

<div id="1-structural-diagnosis-of-past-past-and-past-present-operating-systems" class="anchor-alias" aria-hidden="true"></div>

## 1. Diagnóstico estrutural dos sistemas operacionais "Passado-Passado" e "Passado-Presente"

<div id="11-five-silicon-strangling-abstractions-of-past-past-operating-systems-19702015" class="anchor-alias" aria-hidden="true"></div>

### 1.1 Cinco abstrações estranguladoras do silício nos sistemas operacionais "Passado-Passado" (`1970-2015`)

Os sistemas operacionais convencionais de propósito geral (`Linux`, `Windows NT`, `macOS/XNU` e `Android`) herdam cinco abstrações fundacionais projetadas para teletipos `PDP-11`, processadores escalares de núcleo único e discos magnéticos de milissegundos:

1. **Tudo-é-um-Arquivo-de-Fluxo-de-Bytes (Imposto de Desserialização do `VFS`).** Tensores estruturados, esquemas de capacidades e grafos de operadores não conseguem residir nativamente como objetos tipados de memória persistente; precisam ser achatados em arquivos de bytes (`JSON`, `Protobuf`, `GGUF`), copiados através de `NVMe -> Kernel Page Cache -> User Buffer` e analisados sobre heaps `malloc`. Conforme quantificado nas Seções 1 a 4, desserializar um único operador neural de `41,824 B` (`256 × 1024` `Block64`) custa `85.34-111.73 µs` em hosts modernos `Zen 5`, `M3 Ultra` e `Jetson Thor` contra **`2.92-5.07 ns`** em um Armazenamento de Nível Único mapeado por capacidades: um **imposto de vinculação a frio de `22,029×-31,532×`** (`Measured`).
2. **Autoridade Ambiente (`UID == Root-of-User-World`).** Sob o controle de acesso discricionário padrão do `POSIX`, todo script filho, gancho de instalação de pacote ou agente de programação iniciado sob `$USER` herda autoridade ambiente para ler chaves `~/.ssh`, tokens de API em nuvem, bancos de dados de sessão do navegador e soquetes de rede de saída [1].
3. **Inchaço Monolítico Privilegiado (`30M-60M` de Linhas de `TCB` em `C`/`C++`).** Drivers de dispositivo, sistemas de arquivos, pilhas de rede e multiplexadores `ioctl` executam dentro do Ring 0 ao lado de ambientes de execução de aceleradores de múltiplos gigabytes de fabricantes no espaço de usuário, colocando a verificação formal de ponta a ponta fora de alcance.
4. **Cegueira Termodinâmica.** O consumo físico de energia fica oculto atrás de estados grosseiros de energia `ACPI` ou alocação heurística de tarefas `EAS`, em vez de ser contabilizado, subdividido, conservado e assinado criptograficamente em microjoules inteiros.
5. **Deriva Numérica entre Fabricantes.** Reduções de ponto flutuante escalonadas por threads não fixadas divergem silenciosamente entre hosts `AVX-512`, `NEON` e `RVV`, quebrando a reprodução de máquinas de estados e os recibos de computação verificáveis ([`/papers/numeric-regime-reconciliation/`](/papers/numeric-regime-reconciliation/)).

<div id="12-three-traps-of-past-present-agent-operating-wrappers-20232026" class="anchor-alias" aria-hidden="true"></div>

### 1.2 Três armadilhas dos invólucros operacionais de agentes "Passado-Presente" (`2023-2026`)

Ambientes operacionais recentes "orientados primeiro para IA" tentam modernizar fluxos de trabalho de desenvolvedores ou corporativos deixando intocada a fundação `POSIX`, o que cria três modos distintos de falha:

- **Armadilha A · Invólucros Opinativos de Shell com Autoridade Ambiente (Linhagem `Omarchy v4 "Quattro"`).** Distribuições Linux curadas para desenvolvedores, como `Omarchy` (`Arch Linux + Hyprland + Quickshell + Limine/Snapper` [2]), eliminam acertadamente o inchaço de configuração de desktop, unificam widgets do shell em um único processo IPC `QML` e oferecem reversões por instantâneos `Btrfs`. Contudo, sob o gerenciador de janelas em mosaico permanecem inalterados o kernel monolítico `Linux` de `40M+` linhas, o `systemd` e os sistemas de arquivos `POSIX`; além disso, seu modo característico de agente autônomo ("modo `YOLO`") concede a `LLM`s estocásticos em nuvem autoridade ambiente não contida sobre o shell (`Proposer == Ambient POSIX Shell`), expondo credenciais do usuário, soquetes Docker e potência ilimitada do host a uma única injeção de prompt ou laço descontrolado de novas tentativas.
- **Armadilha B · LLM-como-Escalonador-de-Kernel (Linhagem `Rutgers AIOS` / `AAIOS`).** Camadas operacionais de agentes em espaço de usuário, como `AIOS` (Mei et al. [3]), enfileiram "syscalls de LLM" (captura de instantâneos de contexto, gerenciadores de memória, despacho de ferramentas) em Python/Redis sobre `Linux`. Tratar um gerador estocástico de ponto flutuante de `7B-70B` vulnerável a injeção de prompt como despachante central do sistema incorre em **`Proposer == Disposer`**: a preempção de caches `KV` de múltiplos gigabytes satura a largura de banda de memória, enquanto despertar um laço autorregressivo de `24+` passos em intenções rotineiras consome **`8.90×-17.09×` mais joules de silício** e **`13.15×-15.69×` maior latência** do que uma cascata de capacidades determinística em primeiro lugar (`Measured`, avaliada em detalhe abaixo).
- **Armadilha C · Invólucros de Desktop em Nuvem por Clique de Pixels (Agentes de `GUI` da Classe `Warmwind`).** Transmitir desktops `Linux` em nuvem nos quais modelos de visão-linguagem clicam em botões legados do `SAP` ou do navegador compõe exponencialmente o erro por ação: mesmo com `95%` de acurácia em clique único, uma rotina de `10` passos degrada para $0.95^{10} \approx 59.87\%$ de conclusão (`Projection` a partir de passos independentes de Bernoulli) enquanto queima watts-hora de `GPU` em nuvem para simular movimentos humanos de mouse sobre aplicações `POSIX`.

<div id="13-four-structural-hypotheses-h1-to-h4" class="anchor-alias" aria-hidden="true"></div>

### 1.3 Quatro hipóteses estruturais (`H1` a `H4`)

Formulamos e testamos quatro hipóteses em ordem crescente:

- **`H1` (Hipótese de Vinculação sem Cópia em Armazenamento de Nível Único):** Substituir a desserialização de fluxos de bytes `POSIX` por extensões de capacidade `WAIOS-SLS-ZC1` seladas com `BLAKE3` e alinhadas em `32` bytes via `joule.shape` elimina `100%` das alocações de pesos em heap (`0 B`) e acelera a vinculação fria de operadores em `> 20,000×` em hosts `x86_64` e `ARM64`.
- **`H2` (Hipótese de Cascata Contida e Corte Prospectivo `Cinder`):** Impor `Proposer != Disposer` (`PIN 1..6`) por meio de uma cascata determinística de `0 pJ` `PreClassifier -> Tier-A SIMD-LUT4 -> Tier-B` dentro de sub-reservas prospectivas em microjoules do `CinderReserveBank` reduz a energia do fluxo de intenções em `> 8×-17×` em relação ao escalonamento por `LLM` por chamada do `AIOS`, interrompendo laços descontrolados de agentes nas fronteiras exatas de passo (`I1`/`I9` conservados).
- **`H3` (Hipótese de Contenção Neural em Domínio de Proteção `seL4` Abaixo de `1 MiB`):** Como operadores `SIMD-LUT4` de `0.461 BPW` em `#![no_std]` `#![forbid(unsafe_code)]` executam em memória inteira fixa sem `std` nem `malloc`, o roteamento neural real `256 × 1024` cabe dentro de um domínio de proteção `seL4 Microkit 2.1.0` de `1 MiB` com guardas `DMA` somente leitura via `IOMMU`, `IPC` autenticado por crachá (badge) e recuperação por limpeza integral com zeros na `CDT` em `100%`, acrescentando `+0` linhas ao kernel em Ring 0.
- **`H4` (Hipótese de `JOUARENA` Atômica contra Falhas e Convergência de Frota `CALM`):** Executar inferência sem cópia diretamente sobre fatias transacionais `JOUARENA` (`I14`) sobrevive a reversões por perda de energia no meio da confirmação com `0` bits de deriva em `Q24`, enquanto a replicação de estado em semirreticulado de junção `CALM` converge em `100%` das permutações caóticas de difusão epidêmica (gossip) entre múltiplos hosts sem travas globais, rejeitando alegações de energia não calibradas (`I17`).

![Diagrama arquitetural e de benchmark em dois painéis. Painel esquerdo: Pipeline legado de desserialização a frio do VFS POSIX (NVMe para Kernel Page Cache para User Buffer para análise em Heap levando de 85.34 a 111.73 microssegundos) contrastado com a vinculação por capacidade do Armazenamento de Nível Único WAIOS-SLS-ZC1 (2.92 a 5.07 nanossegundos, 22,029x a 31,532x mais rápido, 0 bytes de heap). Painel direito: Latências medidas de vinculação a frio e de inferência SIMD-LUT4 de ponta a ponta em AMD Zen 5, Apple M3 Ultra e NVIDIA Jetson Thor selando o resumo BLAKE3 idêntico b46ddf6f...4cef98.](/figures/post-posix-single-level-store/posix-deserialization-tax.svg)

*Figura 1. Esquerda: Eliminação do pipeline de desserialização de fluxos de bytes `VFS` `POSIX` por meio da vinculação por capacidade sem cópia `WAIOS-SLS-ZC1`. Direita: Acelerações medidas na vinculação a frio (`22,029×-31,532×`) e no carregamento a frio somado à inferência (`4.28×-4.97×`) em `AMD Zen 5`, `Apple M3 Ultra` e `NVIDIA Jetson Thor` (paridade de `0` bits em `Q24`). Uma [cópia em PNG](/figures/post-posix-single-level-store/posix-deserialization-tax.png) é fornecida.*

---

<div id="2-clean-slate-operating-system-landscape-audit-19952026" class="anchor-alias" aria-hidden="true"></div>

## 2. Auditoria do panorama de sistemas operacionais concebidos do zero (`1995-2026`)

Para situar rigorosamente a **Quad-Stack** (`seL4` + `JouleOS` + `waiOS` + `JouleDB`) na pesquisa em sistemas operacionais, a Tabela 2 audita oito linhagens fundacionais de kernels e armazenamento (`Literature / Reported` e `Company-reported`):

| Linhagem de sistema operacional | Principal contribuição arquitetural | Lacuna estrutural para a computação autônoma pós-POSIX | Síntese arquitetural da Quad-Stack |
|---|---|---|---|
| **Microkernels de capacidades formalmente verificados** (`seL4` [4], `CertiKOS` [5], `Hubris` [6], `Genode`) | Corretude funcional e integridade verificadas por máquina (`seL4` `~10k` `LoC` em `C`), isolamento estático de tarefas `Microkit`/`Hubris`, capacidades explícitas de memória via `Untyped::retype` | Projetados em torno de laços estáticos de controle embarcado em `C`/Rust; não fornecem Armazenamento de Nível Único nativo, reservas prospectivas em microjoules nem substrato neural sub-bit entre ISAs | Retém `seL4` `Microkit 2.1.0` + `TCB` de capacidades `JouleOS` `< 50k` `LoC` (`28,001` `LoC` em `x86_64`, `36,828` em `FP6`) enquanto monta `WAIOS-SLS-ZC1` e reservas `Cinder` no Ring 3 |
| **Framekernels `POSIX` em Rust seguro** (`Asterinas` (`OSTD`) [7], `Redox`, `Theseus` [8]) | O `Asterinas` isola Rust `unsafe` dentro de um pequeno framekernel `OSTD`; o `Theseus` demonstra estado sem cópia intralinguagem gerenciado pelo compilador | `Asterinas` e `Redox` preservam compatibilidade com `200+` syscalls `Linux`/`POSIX`, reimportando a sobrecarga de serialização por fluxos de bytes do `VFS` | Usa Rust `#![forbid(unsafe_code)]` em toda a computação no Ring 3 (`waiOS`) enquanto substitui caminhos críticos do `VFS` `POSIX` por visões de capacidade `WAIOS-SLS-ZC1` de `2.92 ns` |
| **Microkernels comerciais de capacidades** (`Fuchsia` (`Zircon`) e `HarmonyOS NEXT` (`HongMeng`) [9]) | Capacidades de objeto baseadas em descritores (handles), canais de baixa latência e remoção de tempos de execução legados `Linux`/`Android` (`HarmonyOS NEXT`, `Company-reported`) | Retêm camadas adaptadoras de arquivos `POSIX` `musl`/`fdio`, prendem a execução neural a pilhas proprietárias de `NPU` de fabricante único e não emitem recibos criptográficos de joules | Exatidão aberta bit a bit em `11` ISAs (`H_proc = 0`) + recibos de energia em hardware Merkle `BLAKE3`/`Ed25519`/`SHA-256` |
| **Armazenamentos de Nível Único sem cópia** (`IBM AS/400` (`IBM i`), `Twizzler` [10], `Singularity` (`SIP`s) [11]) | O `Twizzler` fornece ponteiros persistentes invariantes sobre `NVM` sem serialização; o `Singularity` demonstrou heaps tipados de troca sem cópia | Antecederam operadores neurais sub-bit de `0.461 BPW`, conservação de energia por shunt de hardware e livros-razão distribuídos exatos de Kulisch | Combina fatias atômicas contra falhas `JOUARENA` (`I14`) + `WAIOS-SLS-ZC1` (`I16` `joule.shape` de `32 B` + selo `BLAKE3`) para estado neural e relacional sem cópia |
| **Multikernels** (`Barrelfish` [12]) | Trata uma máquina heterogênea como uma rede distribuída de passagem de mensagens entre núcleos independentes em vez de coerência de cache por travas compartilhadas | Protocolos explícitos de consenso exigiam ajuste manual sem provas de semirreticulado `CALM` nem roteamento termodinâmico | Acopla `CoordinateProfile`s por lócus ao estilo `Barrelfish` com difusão epidêmica `JoinSemilattice` `CALM` (`0` barreiras) e portas de calibração `I17` |
| **Kernels de contabilização de energia** (`ECOSystem` [13] e Stanford `Cinder` [14]) | **Reservas** e **Torneiras (Taps)** de primeira classe no kernel (`subdivide`, consumo proporcional, recuperação por revogação) limitando a drenagem de bateria móvel | Apenas contadores locais de dispositivo único; careciam de agregação exata de frota de Kulisch de `4,352` bits, recibos criptográficos e rebaixamento sub-bit `Tier-A` | Unifica `EnergyAccount` retrospectiva `I1`, `CinderReserveBank` prospectivo (subdivisão `I8` + recuperação `I9`) e livros-razão Merkle `JouleDB` de Kulisch de `4,352` bits |

---

<div id="3-archaeological-post-mortem-of-ai-os-and-the-four-layer-quad-stack" class="anchor-alias" aria-hidden="true"></div>

## 3. Pós-morte arqueológico do `ai-os` e a Quad-Stack de quatro camadas

<div id="31-candid-lessons-from-ai-os-phase-1-ring-0-llm-failure-to-phase-2-sel4-pivot" class="anchor-alias" aria-hidden="true"></div>

### 3.1 Lições francas do `ai-os` (da falha do `LLM` em Ring-0 na `Phase 1` ao pivô para `seL4` na `Phase 2`)

Antes de chegar à Quad-Stack (`waiOS-H37` e `waiOS-H38`), nosso protótipo `ai-os` de janeiro a março de 2026 executou dois experimentos arquiteturais cujas falhas moldaram diretamente o projeto final (auditoria interna de repositório `Measured`):

1. **`Phase 1` (Kernel Monolítico `Jamba-3B` em Ring-0 do `ai-os`, Falhou em `TCB` e Segurança):** A `Phase 1` diagnosticou corretamente a cópia `POSIX` `Disk -> VFS -> Heap -> VRAM` como um desperdício e tentou substituir árvores de pastas por indexação semântica `NeuralFS` e superfícies efêmeras de intenção. Entretanto, embutir um modelo `Jamba-Reasoning-3B` de `1.8 GB` (`Q4_K_M` `GGUF`), um tokenizador `BPE` e um interpretador `wasmi` *diretamente dentro do Ring 0* provocou pontos quentes no heap do kernel de `1 MB -> 14 MB` (pressão de `OOM`), explodiu a `TCB` privilegiada e reduziu a segurança (`virtio-hal/src/sky_compute.rs`) a varrer buffers brutos `*mut f32` em busca das substrings literais `ASCII` `"rm "` e `"kill"`, demonstrando concretamente por que um modelo estocástico ou filtro de strings dentro do Ring 0 não consegue impor isolamento.
2. **`Phase 2` (Pivô do `ai-os` para `seL4 Microkit 2.1.0`, Estagnou no Tamanho do Modelo com `std`):** Reconhecendo o inchaço no Ring 0, a `Phase 2` pivotou para `seL4` (`sel4.elf`) + `Microkit 2.1.0` (`aios.system`), separando `root_task` (`priority = 254`) de `ai_engine` (`priority = 128`) sobre memória física compartilhada (`0x10000000`), alocação `Untyped::retype` via `BootInfo`, limpeza de quadros `zero_and_free` e limites `SkyTensor` de `IOMMU` `ACPI` `VT-d` `DMAR`/`DRHD`. Ainda assim, `ai_engine.c` estagnou retornando strings simuladas em `C` porque um `LLM` de ponto flutuante de `1.8 GB` + tempo de execução `std` não cabia dentro de um domínio de proteção `Microkit` `#![no_std]` de `1 MiB`.

<div id="32-the-four-layer-quad-stack-resolution-0-ring-0-lines-added" class="anchor-alias" aria-hidden="true"></div>

### 3.2 A resolução Quad-Stack de quatro camadas (`+0` linhas adicionadas ao Ring-0)

Unir `seL4` (`ai-os`), `JouleOS`, `waiOS` e `JouleDB` resolve todas as lacunas da `Phase 1` e da `Phase 2`:

| Camada | Subsistema e repositório | Responsabilidade arquitetural e invariantes impostos |
|---|---|---|
| **`Layer-0` · Isolamento de Hardware e `DMA`** | `seL4 Microkit 2.1.0` + `sel4_and_federated_mesh.rs` | Retipagem buddy em `Sel4UntypedArena` (`CNode -> {TCB, Notification, SlsTensorExtent}`), limpeza recursiva `zero_and_free` na `CDT` (`74,816 B` verificados `100%` zerados), limites `DMA` somente leitura `(bdf, pasid)` em `IommuSkyTensorTable` e `IPC` autenticado por crachá (chamadas sem crachá `0xDEAD` rejeitadas) |
| **`Layer-1` · Microkernel de Capacidades e Energia** | `JouleOS` (`joule-os-sota`) [15] | `TCB` de capacidades com `< 50,000` linhas (`28,001` `LoC` em `x86_64`, `36,828` `LoC` em `FP6`, **`+0` `LoC` adicionadas ao `joule-os-kernel`**), `EnergyAccount` inteira `I1`, `CinderReserveBank` (subdivisão `I8` + recuperação por revogação `I9`), `JOUARENA` atômica contra falhas `I14`, `joule.shape` de `32 B` `I16` e `PIN 1..6` (`Proposer != Disposer`) |
| **`Layer-2` · Computação Determinística Sub-Bit e em Anéis** | `waiOS` (`hardware-invariance`) | `SIMD-LUT4` de `0.461 BPW` em `#![no_std]` `#![forbid(unsafe_code)]` (extensão `Block64` `256 × 1024` de `41,824 B` **cabendo com folga dentro do `PD` `Microkit` de `1 MiB` da `Layer-0`!**), visões sem cópia `WAIOS-SLS-ZC1`, `Dot2` no `Ring R8` e superacumuladores de Kulisch de `4,352` bits |
| **`Layer-3` · Persistência Semântica e de Merkle** | `JouleDB` + `mesh-core` | `WeightDB` `JSYN-v1` + recuperação associativa `BinaryHV` de `10,000` bits (realizando o `NeuralFS` no Ring 3 com `0` bytes de heap no Ring 0), árvores Merkle `SHA-256` de `LedgerEnergyReceipt` e convergência de estado da frota via `JoinSemilattice` `CALM` |

Formalmente, a contabilização prospectiva do `CinderReserveBank` impõe duas equações de conservação em toda árvore de delegação de agentes. Quando uma reserva-mãe com saldo $B_0$ subdivide concessões $g_1, \dots, g_m$ (`I8`: $\sum_{i=1}^{m} g_i \le B_0$) para domínios de proteção de agentes não confiáveis que despendem $s_i \le g_i$ microjoules antes da conclusão, do corte ou da revogação na `CDT` (`I9`), o saldo pós-recuperação $B_{\text{final}}$ satisfaz:

$$
B_{\text{final}} = \left(B_0 - \sum_{i=1}^{m} g_i\right) + \sum_{i=1}^{m} (g_i - s_i) = B_0 - \sum_{i=1}^{m} s_i \ge 0
$$

Uma tempestade não contida de novas tentativas em "modo `YOLO`" não consegue drenar a energia do sistema: no instante em que a reserva-filha $i$ atinge $g_i - s_i = 0$, a torneira de capacidade fecha-se deterministicamente na fronteira exata de instrução (`step 25 / 25` em nosso arcabouço de estresse `Anti-YOLO`).

<div id="33-binary-layout-of-waios-sls-zc1-extents-and-i16-jouleshape-headers" class="anchor-alias" aria-hidden="true"></div>

### 3.3 Leiaute binário das extensões `WAIOS-SLS-ZC1` e dos cabeçalhos `I16` `joule.shape`

Por que a desserialização `POSIX` custa `85-112 µs` para um tensor de `41,824 B` quando a largura de banda de `DRAM` supera `100-800 GB/s`? Em um fluxo de trabalho convencional `POSIX` + `GGUF` ou `SafeTensors`, abrir um operador atravessa a fronteira usuário/kernel (`openat`, `fstat`, `read` ou `mmap` desalinhado), analisa cabeçalhos `JSON` ou chave-valor de comprimento variável sobre mapas de strings alocados com `malloc`, valida dinamicamente metadados de formato e copia blocos compactados de pesos para buffers de heap alinhados em `64 B`.

O `WAIOS-SLS-ZC1` elimina todas as etapas dinâmicas de análise e cópia ao impor um contrato de extensão de capacidade fixo e estaticamente alinhado diretamente dentro do Armazenamento de Nível Único:

| Deslocamento em bytes | Identificador do campo | Tamanho (`B`) | Invariante estrutural imposto em `ZeroCopyBlock64View::bind` |
|---|---|---|---|
| `0..8` | `magic` (`WSLSZC01`) | `8` | Etiqueta binária constante de `64` bits; qualquer incompatibilidade de fluxo de bytes ou versão aborta em `O(1)` |
| `8..40` | `joule_shape` (`I16`) | `32` | Descritor fixo `I16` do `JouleOS` codificando linhas (`256`), colunas (`1024`), contagem de `Block64`, escala global `Q24` e limite de pior caso em ciclos/microjoules |
| `40..72` | `blake3_seal` | `32` | Resumo `BLAKE3` de `256` bits calculado sobre `joule_shape || payload`; verificado uma vez na selagem/montagem da arena |
| `72..41,824` | `block64_payload` | `41,752` | Índices de consulta `Block64` de `0.461 BPW` alinhados à linha de cache de `64 B` + ganhos `u8` de linha/coluna; endereçados diretamente no local (`0` `B` de heap) |

Como `ZeroCopyBlock64View<'a>` toma emprestado `&'a [u8]` diretamente de um quadro de memória compartilhada somente leitura do `seL4` ou de um `Handle<PSlice<u8>>` durável da `JOUARENA` sob `#![forbid(unsafe_code)]`, a vinculação verifica comprimento da fatia, alinhamento, magic e metadados do selo em **`2.92-5.07 ns`** (`~10-18` ciclos de clock do processador) sem invocar uma única syscall de kernel ou alocador de heap.

<div id="34-capability-retyping-iommu-skytensor-guards-and-cdt-zero-scrubbing" class="anchor-alias" aria-hidden="true"></div>

### 3.4 Retipagem de capacidades, guardas `SkyTensor` na `IOMMU` e limpeza com zeros na `CDT`

Para garantir que domínios de proteção de agentes não confiáveis não possam corromper extensões `SLS` nem vazar estado sensível entre sessões, a `Layer-0` (`sel4_and_federated_mesh.rs`) impõe três invariantes de capacidade apoiados em hardware:

1. **Retipagem buddy determinística em `Sel4UntypedArena`.** Em vez de vincular um alocador dinâmico de heap no kernel (`kmalloc`), uma região física de memória não tipada $U_0$ de `1,048,576 B` (`1 MiB`) divide-se deterministicamente em slots disjuntos de capacidade:

$$
U_0 \xrightarrow{\text{retype}} \mathcal{C}_{\text{root}} \oplus \mathcal{T}_{\text{ai}} \oplus \mathcal{N}_{\text{doorbell}} \oplus \mathcal{E}_{\text{SLS}}(\text{perms} = \text{RO},\; 41{,}824\text{ B}) \oplus \mathcal{S}_{\text{scratch}}(32{,}992\text{ B})
$$

2. **Isolamento `DMA` `SkyTensor` `(bdf, pasid)` em hardware na `IOMMU`.** Quando um acelerador (`GPU`, `NPU` ou `NIC`) acessa uma extensão `SLS`, `IommuSkyTensorTable` programa entradas de tradução de segundo estágio `VT-d` / `SMMUv3` indexadas pelo par PCI `(bdf, pasid)` estritamente sobre o intervalo de páginas físicas somente leitura `[base, base + 41,824)`. Qualquer escrita indevida (`DMA_WRITE` em uma concessão `RO`) ou leitura fora dos limites (`addr >= base + len`) gera falha imediata em hardware antes de tocar a `DRAM` do host.
3. **Revogação recursiva na `CDT` e limpeza física com zeros (`74,816 B`).** Quando uma sessão de agente termina ou aciona seu corte de energia `Cinder`, revogar sua capacidade `CNode` mãe percorre recursivamente cada quadro-filho na Árvore de Derivação de Capacidades (`74,816 B` entre páginas de tensor e de rascunho), sobrescreve cada byte com `0x00`, verifica a ausência total de bytes residuais não nulos e reagrupa os blocos buddy de volta em $U_0$.

<div id="35-cross-repository-integration-matrix-waios--jouleos--jouledb" class="anchor-alias" aria-hidden="true"></div>

### 3.5 Matriz de integração entre repositórios (`waiOS` + `JouleOS` + `JouleDB`)

Diferentemente de propostas conceituais de sistemas operacionais avaliadas apenas em simuladores isolados, a Quad-Stack é executada em três espaços de trabalho Rust de produção sob verificação contínua entre alvos (`Measured`):

| Espaço de trabalho e módulo | Ambientes-alvo verificados | Principal primitiva exportada | Estado auditado dos invariantes |
|---|---|---|---|
| **`JouleOS`** (`joule-energy`, `joule-os-engine-waios`, `joule-os-tcb`) | `x86_64`, `ARM64` (`Fairphone 6` `FP6`), bare-metal com `--no-default-features` | `CinderReserveBank`, `verify_and_reconcile_kulisch`, `WaiOsSlsRouterEngine` | `15 / 15` portas `joule-os-tcb` (`I10`/`I11`) aprovadas; **`28,001 / 50,000` `LoC` em Ring-0 (`+0` adicionadas)** |
| **`waiOS`** (`waios-jouleos`, `cinder_and_zerocopy_sls`, `quadstack.rs`) | `Zen 5`, `M3 Ultra`, `Jetson Thor`, `x86_64-unknown-none`, `riscv64gc-unknown-none-elf` | `ZeroCopyBlock64View::bind`, `Sel4UntypedArena`, `IommuSkyTensorTable` | `#![no_std]` `#![forbid(unsafe_code)]`; paridade de `0` bits em `Q24` (`b46ddf6f...4cef98`) |
| **`JouleDB`** (`joule-db-weights`, `joule-db-ledger`, `mesh-core`) | Cluster de borda multinó `Linux` + `macOS` + `ARM64` | `forward_simd_lut4_q24`, `ingest_jouleos_receipts_into_ledger`, difusão epidêmica `CALM` | Conservação Merkle de Kulisch de `4,352` bits + convergência `CALM` `250 / 250` (`f4f89cf5...`) |

---

<div id="4-multi-host-empirical-evaluation-amd-zen-5-apple-m3-ultra-nvidia-jetson-thor" class="anchor-alias" aria-hidden="true"></div>

## 4. Avaliação empírica em múltiplos hosts (`AMD Zen 5`, `Apple M3 Ultra`, `NVIDIA Jetson Thor`)

<div id="41-eliminating-the-posix-deserialization-tax-h1-verification" class="anchor-alias" aria-hidden="true"></div>

### 4.1 Eliminando o imposto de desserialização `POSIX` (verificação de `H1`)

Mapeando diretamente um operador de `41,824 B` (`256 × 1024` `Block64`) com um cabeçalho `I16` `joule.shape` embutido de `32 B` e selo `BLAKE3` de `256` bits via `ZeroCopyBlock64View::bind` (`WAIOS-SLS-ZC1`) em comparação com a leitura de arquivo + desserialização legada do `POSIX` (`Measured`, `Signed Provenance · Self-Checked`):

| Host físico de silício e arquitetura | Desserialização a frio legada `POSIX` | Vinculação sem cópia `WAIOS-SLS-ZC1` | Aceleração na vinculação a frio (`Heap B`) | Carregamento a frio + inferência `SIMD-LUT4` (`POSIX` $\to$ `SLS`) | Aceleração de ponta a ponta | Resumo `BLAKE3` `Q24` entre hosts |
|---|---|---|---|---|---|---|
| **`AMD Zen 5`** (`fw2`, `x86_64`) | `85.34 µs` | **`3.58 ns`** | **`23,852×`** (`0 B`) | `93.20 µs` $\to$ **`20.94 µs`** | **`4.45×`** | `b46ddf6f...4cef98` (**Exato**) |
| **`Apple M3 Ultra`** (`build`, `ARM64`) | `91.98 µs` | **`2.92 ns`** | **`31,532×`** (`0 B`) | `100.86 µs` $\to$ **`20.30 µs`** | **`4.97×`** | `b46ddf6f...4cef98` (**Exato**) |
| **`NVIDIA Jetson Thor`** (`thor`, `ARM64`) | `111.73 µs` | **`5.07 ns`** | **`22,029×`** (`0 B`) | `124.36 µs` $\to$ **`29.07 µs`** | **`4.28×`** | `b46ddf6f...4cef98` (**Exato**) |

![Figura de arquitetura e energia em hardware em dois painéis. Painel esquerdo: Arquitetura Quad-Stack de quatro camadas unindo o isolamento Untyped/IOMMU/CDT do seL4 Microkit 2.1.0 na Layer-0, o kernel de capacidades JouleOS com menos de 50 mil LoC (+0 LoC em Ring-0) na Layer-1, o SIMD-LUT4 de 0.461 BPW do waiOS dentro de um PD de 1 MiB na Layer-2 e a malha de semirreticulado CALM + JOUARENA do JouleDB na Layer-3. Painel direito: Redução medida de energia e latência da cascata contida por Cinder em comparação com o escalonamento LLM de 24 passos por enunciado ao estilo Rutgers AIOS no Jetson Thor TI INA238 measured_j (17.09x menor, de 9.466 J para 0.554 J), Apple M3 Ultra XNU AMU reported_j, energia de CPU do seu processo (15.47x) e AMD Zen 5 Linux RAPL reported_j (8.90x).](/figures/post-posix-single-level-store/quadstack-cinder-containment.svg)

*Figura 2. Esquerda: Arquitetura Quad-Stack unificada de quatro camadas (`+0` `LoC` em Ring-0 adicionadas ao kernel `JouleOS` de `28,001` linhas). Direita: Redução de energia em hardware e de latência da cascata contida por `Cinder` em comparação com o escalonamento `LLM` por enunciado do `AIOS` ao longo de `128` intenções, mantendo `measured_j` do `TI INA238` estritamente separado de `reported_j` do `XNU AMU` e do `Linux RAPL`. Uma [cópia em PNG](/figures/post-posix-single-level-store/quadstack-cinder-containment.png) é fornecida.*

<div id="42-contained-cascade-vs-per-call-aios-scheduling--sel4-microkit-pd-execution-h2--h3" class="anchor-alias" aria-hidden="true"></div>

### 4.2 Cascata contida vs. escalonamento `AIOS` por chamada e execução em `PD` `Microkit` do `seL4` (`H2` e `H3`)

Ao longo de um fluxo de `128` intenções (`112` correspondências determinísticas no `PreClassifier` com `0 pJ` de sobrecarga neural, `16` escalonamentos ambíguos resolvidos em passagem única `SIMD-LUT4` `ZeroCopyBlock64View` no `Tier-A` e `8` extrações generativas de slots no `Tier-B`) comparado ao escalonamento `LLM` de `24` passos ao estilo `AIOS` em cada enunciado (`Measured`):

| Host de silício e classe de telemetria | Latência por chamada `AIOS` $\to$ Cascata contida | Aceleração de latência | Energia `AIOS` $\to$ Cascata contida | Redução de joules em hardware | `SIMD-LUT4` isolado em `PD` `seL4` (`1,000` chamadas) | Limpeza `IOMMU` / `Badge` / `CDT` de `74,816 B` |
|---|---|---|---|---|---|---|
| **`NVIDIA Jetson Thor`** (`TI INA238` **`measured_j`**) | `356.82 ms` $\to$ **`22.77 ms`** | **`15.67×`** | `9.466 J` $\to$ **`0.554 J`** | **`17.09×` menor `measured_j`** | **`29.25 µs/chamada`** (`659.2 µJ/chamada` `measured_j`) | `RO`+`OOB` bloqueados · `0xDEAD` bloqueado · `100%` zerado |
| **`Apple M3 Ultra`** (`XNU AMU` `reported_j`, energia de CPU do seu processo) | `248.65 ms` $\to$ **`15.84 ms`** | **`15.69×`** | `1.244 J` $\to$ **`0.080 J`** | **`15.47×` menor `reported_j`** | **`22.16 µs/chamada`** (energia retirada) | `RO`+`OOB` bloqueados · `0xDEAD` bloqueado · `100%` zerado |
| **`AMD Zen 5`** (`Linux RAPL` `reported_j`) | `276.89 ms` $\to$ **`21.06 ms`** | **`13.15×`** | `19.464 J` $\to$ **`2.188 J`** | **`8.90×` menor `reported_j`** | **`20.58 µs/chamada`** (`873.7 µJ/chamada` `reported_j`) | `RO`+`OOB` bloqueados · `0xDEAD` bloqueado · `100%` zerado |

Sob injeção adversarial de novas tentativas infinitas (teste `Anti-YOLO`), o `CinderReserveBank` deteve deterministicamente o agente descontrolado no passo `25 / 25` em todos os três hosts com conservação exata de microjoules `I1`/`I9`, enquanto `15 / 15` portas `joule-os-tcb` (`I10`/`I11`) verificaram **`28,001 / 50,000` linhas em Ring-0** (`+0` linhas adicionadas).

<div id="43-crash-atomic-jouarena-persistence-and-calm-250--250-fleet-convergence-h4" class="anchor-alias" aria-hidden="true"></div>

### 4.3 Persistência atômica contra falhas na `JOUARENA` e convergência de frota `CALM` `250 / 250` (`H4`)

1. **`JOUARENA` sem cópia e atômica contra falhas (`I14`):** Confirmar extensões `WAIOS-SLS-ZC1` via `Arena::transaction` (`Handle<PSlice<u8>>`), injetar falhas simuladas de perda de energia no meio da transação (reversão por log de desfazer `ArenaError::Unpersisted`), remontar a frio via `Arena::mount` e executar `infer_zero_copy_from_jouarena` diretamente sobre fatias duráveis da arena exigiu **`0` blocos `unsafe`** e produziu **`0` bits de deriva em `Q24`** (`Measured`).
2. **Convergência caótica `JoinSemilattice` `CALM` e porta de calibração `I17`:** Em `250` permutações aleatórias de reordenação de pacotes com duplicação de difusão epidêmica `3×` por rodada abrangendo `Zen 5`, `M3 Ultra`, `Jetson Thor` e um nó de `GPU` em nuvem não calibrado (`calibrated = false`), **`250 / 250` (`100.0%`) réplicas convergiram com `0` barreiras** para o resumo `BLAKE3` de cluster idêntico `f4f89cf57d4941721fc5209e358b3babef498d9c658c428d801a740ffc99212d`, rejeitando deterministicamente o nó não calibrado (`I17`) e selecionando o nó com o menor valor de energia escrito no exemplo.

---

<div id="5-architectural-synthesis--six-axis-comparison-across-operating-system-paradigms" class="anchor-alias" aria-hidden="true"></div>

## 5. Síntese arquitetural: comparação em seis eixos entre paradigmas de sistemas operacionais

<div id="51-formal-jouarena-crash-recovery-semantics-and-ephemeral-intent-surfaces" class="anchor-alias" aria-hidden="true"></div>

### 5.1 Semântica formal de recuperação pós-falha da `JOUARENA` e `Surface`s efêmeras de intenção

Para substituir tanto a persistência em arquivos planos do `POSIX` quanto processos inchados de aplicações de desktop sem sacrificar a durabilidade diante de quedas de energia, a `JOUARENA` (`I14`) modela a memória persistente como uma sequência de estados de arena carimbados por época e registrados em log de desfazer $\mathcal{A}_e$. Cada transação mutante $T: \mathcal{A}_e \to \mathcal{A}_{e+1}$ prepara um registro de desfazer $U_e$ e um selo `BLAKE3` $h_{e+1}$ antes de alternar a palavra atômica de confirmação de época:

$$
\operatorname{Recover}(\mathcal{A}_{\text{raw}}) = \begin{cases}
\mathcal{A}_{e+1}, & \text{if } \text{commit\_epoch} = e + 1 \land \operatorname{BLAKE3}(\mathcal{A}_{e+1}) = h_{e+1}, \\
\operatorname{ApplyUndo}(\mathcal{A}_{\text{raw}}, U_e) = \mathcal{A}_e, & \text{otherwise (`ArenaError::Unpersisted`).}
\end{cases}
$$

```rust
// Zero-copy capability bind over durable JOUARENA or seL4 RO shared memory (#![forbid(unsafe_code)])
pub fn bind<'a>(sls_extent: &'a [u8]) -> Result<ZeroCopyBlock64View<'a>, SlsBindError> {
    if sls_extent.len() < 72 || &sls_extent[0..8] != b"WSLSZC01" {
        return Err(SlsBindError::InvalidMagicOrLength);
    }
    let shape = JouleShapeHeader::decode_le(&sls_extent[8..40])?;
    let expected_seal = &sls_extent[40..72];
    Ok(ZeroCopyBlock64View { shape, expected_seal, payload: &sls_extent[72..] })
}
```

Como as extensões `WAIOS-SLS-ZC1` confirmadas dentro de $\mathcal{A}_e$ nunca são reescritas no local (atualizações promovem um novo slot $e \to e + 1$ com reversão $O(1)$ para o slot consolidado de base), domínios de proteção `seL4` ativos que leem fatias `&'a [u8]` na época $e$ não exigem nenhuma trava de leitura-escrita e jamais observam escritas parciais (torn writes).

Na fronteira da interface homem-máquina (`HMI`), esse Armazenamento de Nível Único elimina o dilema *Passado-Presente* entre shells opinativos em mosaico para desenvolvedores (`Omarchy`) e laços não contidos de agentes:

1. **`Surface`s Efêmeras de Intenção em vez de Processos com Autoridade Ambiente.** Em vez de iniciar processos persistentes `Electron` ou `POSIX` executando com credenciais `$USER`, uma requisição interativa materializa uma `Surface` delimitada por capacidades e vinculada estritamente aos descritores exatos da `JOUARENA` e à torneira em microjoules do `CinderReserveBank` autorizados para aquela tarefa.
2. **`Proposer != Disposer` Estrito (`PIN 1..6`).** Modelos neurais (`SIMD-LUT4` no `Tier-A` ou extratores generativos de slots no `Tier-B`) podem emitir apenas ações candidatas estruturadas; uma porta `Disposer` determinística e sem modelo verifica crachás de capacidade, limites da `IOMMU` e saldos em microjoules antes que qualquer transição de estado externamente visível seja confirmada.
3. **Indexação Local em Primeiro Lugar com Exfiltração Zero.** A recuperação semântica sobre documentos do usuário e competências de operadores roda no Ring 3 por meio da memória associativa `BinaryHV` de `10,000` bits do `JouleDB` (`0` bytes de heap no Ring 0, `0` chamadas de saída para `API`s em nuvem), cumprindo a meta original de projeto do `NeuralFS` no `ai-os` sem `OOM` no kernel nem exposição de credenciais.

<div id="52-six-axis-operating-system-comparison-matrix" class="anchor-alias" aria-hidden="true"></div>

### 5.2 Matriz de comparação de sistemas operacionais em seis eixos

A Tabela 5.2 sintetiza as propriedades estruturais, de segurança, de armazenamento, numéricas e termodinâmicas dos cinco paradigmas de sistemas operacionais auditados ao longo das Seções 1 a 4:

| Eixo arquitetural | 1 · `POSIX` Monolítico Legado (`Linux`, `NT`, `XNU`) | 2 · Distro de Agente em Shell Ambiente (`Omarchy v4` "Modo `YOLO`") | 3 · Escalonador `LLM` em Espaço de Usuário (`Rutgers AIOS` / Nuvem `GUI`) | 4 · Framekernel `POSIX` em Rust Seguro (`Asterinas` / `Redox`) | 5 · Quad-Stack Pós-`POSIX` (`seL4` + `JouleOS` + `waiOS` + `JouleDB`) |
|---|---|---|---|---|---|
| **`TCB` Privilegiada em Ring-0** | `30M-60M` `LoC` em `C`/`C++` (`drivers`, `VFS`, `net` no Ring 0) | Kernel `Linux` inalterado de `~40M` `LoC` + `systemd` sob `Hyprland` | Kernel `Linux` inalterado de `~40M` `LoC` + daemon de usuário em Python/Redis | Pequeno núcleo `unsafe` `OSTD`, acoplado a `200+` syscalls `POSIX` | `seL4` formalmente verificado + **`28,001` `LoC` (`x86_64`) / `36,828` `LoC` (`FP6`)** (teto `I11` `< 50k`, **`+0` `LoC` adicionadas ao Ring-0**) |
| **Autoridade e Contenção de Agentes** | `UID` ambiente (`$USER` lê `~/.ssh`, tokens, soquetes) | `Proposer == Ambient POSIX Shell`; uma única injeção de prompt domina `$USER` | `Proposer == Disposer`; `LLM` vulnerável a injeção de prompt enfileira syscalls | Híbrido de processos/capacidades atrás de descritores de arquivo `POSIX` | `PD`s `seL4` em hardware (`0` mapas compartilhados graváveis em portas passivas), `DMA` `RO` na `IOMMU`, guarda de crachá `0xDEAD`, limpeza com zeros na `CDT` de `74,816 B` |
| **Armazenamento de Operadores e Estado** | `VFS` de fluxo de bytes (`85.34-111.73 µs` de desserialização a frio, cópia em heap) | Instantâneos `Btrfs` + `Limine/Snapper` sobre arquivos `POSIX` de fluxo de bytes | Heap Python + serialização `JSON`/tensores no Redis | Cache de páginas `VFS` `POSIX` + análise em heap `std` do Rust | **`WAIOS-SLS-ZC1` (`2.92-5.07 ns` de vinculação sem cópia, `22,029×-31,532×` mais rápido, `0` `B` de heap)** + `JOUARENA` atômica contra falhas (`I14`) |
| **Despacho de Intenções e Latência** | Inicialização manual de apps / scripts de shell | UX humana em mosaico + laço de agente `CLI` em nuvem (`100 ms-10 s`/turno) | `LLM` de `24` passos por enunciado (`248.65-356.82 ms` em `128` intenções) | Syscalls nativas em Rust (sem cascata integrada de intenções) | `PreClassifier` de `0 pJ` $\to$ `SIMD-LUT4` `Tier-A` de `0.461 BPW` em `20-29 µs` $\to$ `Tier-B` (**`13.15×-15.69×` mais rápido**: `15.84-22.77 ms`) |
| **Contabilização e Corte de Energia** | Heurísticas grosseiras `ACPI`/`EAS`; zero limites de joules por agente | Queima ilimitada de CPU/bateria/API do host em laços descontrolados de agentes | **`8.90×-17.09×` mais joules de silício** (`9.466 J` `measured_j` no `INA238` do Thor) | Não contabilizado (`0` reservas de joules no kernel) | `CinderReserveBank` prospectivo (corte exato `I8`/`I9` no passo `25/25`, **`0.554 J` `measured_j` no `INA238` do Thor**) + livro-razão Merkle de Kulisch de `4,352` bits |
| **Determinismo entre ISAs** | Deriva de ponto flutuante não fixada entre `AVX-512`, `NEON`, `RVV` | Não determinismo de modelos em nuvem e da `libm` do host | Amostragem estocástica de tokens `FP16`/`BF16` em GPU | Semântica padrão de alvo `f32`/`f64` do Rust | **Paridade de `0` bits em `Q24` e `Ring R8` (`b46ddf6f...4cef98`)** em `11` ISAs + convergência de frota `CALM` `250 / 250` com `0` barreiras |

---

<div id="6-containment-under-prompt-injection-vs-linux-namespaces-cgroups-and-landlock" class="anchor-alias" aria-hidden="true"></div>

## 6. Contenção sob injeção de prompt vs. namespaces do Linux, `cgroups` e `Landlock`

Uma objeção frequente em sistemas questiona se kernels de capacidades pós-`POSIX` e Armazenamentos de Nível Único são necessários quando o `Linux` já oferece namespaces de usuário, `seccomp-bpf`, `Landlock` e `cgroups v2`. Avaliar ambas as abordagens contra modelos de ameaça de agentes autônomos isola quatro lacunas concretas que os sandboxes do `Linux` deixam em aberto (`Literature / Reported` e `Measured`):

<div id="61-four-structural-gaps-of-retrofitted-posix-sandboxes" class="anchor-alias" aria-hidden="true"></div>

### 6.1 Quatro lacunas estruturais dos sandboxes `POSIX` adaptados

1. **Acoplamento da Superfície de Ataque do Kernel (`seccomp` e Namespaces de Usuário).** Tempos de execução de contêineres e namespaces de usuário não privilegiados compartilham o kernel monolítico `Linux` em Ring 0 de `~40M` linhas do host (`io_uring`, `netfilter`, `ebpf`, sistemas de arquivos `VFS`), onde vulnerabilidades de escalonamento de privilégios repetidamente contornam filtros no espaço de usuário. Em contraste, o `seL4` [4] fornece um kernel de capacidades formalmente verificado (`~10k` `LoC` em `C`) acoplado à camada de capacidades de `28,001` linhas do `JouleOS` (`+0` `LoC` de driver/modelo no Ring 0).
2. **O Imposto de Serialização Permanece Intocado.** Envolver um trabalhador de inferência em `Python` ou `Rust` dentro de `Landlock` + `seccomp` continua forçando cada carregamento a frio de operador através da análise de fluxos de bytes `POSIX` (`85.34-111.73 µs` vs. vinculação `WAIOS-SLS-ZC1` de `2.92-5.07 ns`).
3. **Cotas de CPU por Relógio de Parede vs. Conservação Física de Microjoules.** O `cpu.max` do `cgroups v2` no Linux estrangula fatias de tempo de relógio de parede sem distinguir repouso escalar de baixa potência de rajadas `AVX-512` em potência máxima ou transferências `DMA` em `GPU` discreta (divergência física de energia em `DRAM` de `10.36×` para contagens idênticas de instruções [16]). O `CinderReserveBank` (`I8`/`I9`) debita microjoules calibrados de hardware (`measured_j` via `TI INA238` ou `reported_j` via `RAPL`/`AMU`) e revoga torneiras de capacidade no exato esgotamento do orçamento.
4. **Remanência Física em `RAM` Pós-Sessão.** O `munmap` padrão do `POSIX` e o encerramento de processos devolvem páginas ao alocador buddy do kernel sem verificação imediata e síncrona de zeramento nas janelas `DMA` visíveis por aceleradores, ao passo que `revoke_cdt_and_zeroize` em `Sel4UntypedArena` limpa deterministicamente e verifica todos os `74,816 B` antes do reagrupamento de blocos.

<div id="62-blast-radius-comparison-under-adversarial-agent-compromise" class="anchor-alias" aria-hidden="true"></div>

### 6.2 Comparação do raio de impacto sob comprometimento adversarial do agente

Suponha que um documento externo não confiável ou uma saída de ferramenta injete instruções adversariais em um turno ativo do agente. Seja $\mathcal{B}(\text{env})$ o raio de impacto de pior caso sobre estado, credenciais e energia alcançável pelo proponente comprometido:

$$
\mathcal{B}_{\text{YOLO}} = \bigl(\text{All } \$USER \text{ files/keys},\; \text{Unbounded socket egress},\; \text{Unbounded battery/API } J\bigr)
$$

$$
\mathcal{B}_{\text{QuadStack}}(g_i) = \bigl(\text{Read-only } \mathcal{E}_{\text{SLS}},\; 0 \text{ writable shared maps},\; 0 \text{ unbadged IPC},\; \Delta E \le g_i\;\mu\text{J}\bigr)
$$

| Vetor de ameaça injetado no contexto do agente | Resultado no "Modo `YOLO`" `POSIX` ambiente | Contêiner `Linux` adaptado (`seccomp` + `cgroups`) | Quad-Stack Pós-`POSIX` (`seL4` + `JouleOS` + `waiOS`) |
|---|---|---|---|
| **1 · Exfiltrar `~/.ssh` ou credenciais em nuvem** | Tem êxito imediatamente sob o `UID` `$USER` | Bloqueado apenas se montagens bind omitirem segredos do espaço de trabalho | Inalcançável: o `PD` detém `0` capacidades ambientes de `VFS` ou de rede |
| **2 · Corromper pesos compartilhados do modelo na memória** | Sobrescreve arquivos/mmap graváveis do usuário | Bloqueado se a montagem for somente leitura; `VFS` do kernel do host exposto | Falha de hardware: `SLS` mapeado como `RO` em `CapDL` + guarda `DMA` `RO` na `IOMMU` |
| **3 · Falsificar canal `IPC` de kernel par / livro-razão** | Escritas em soquetes locais permitidas sob `$USER` | Requer daemon de token por soquete | Rejeitado pelo kernel: `IPC` sem crachá `0xDEAD` descartado em hardware/kernel |
| **4 · Tempestade de potência por novas tentativas infinitas de ferramenta/raciocínio** | Drena a bateria do laptop ou o orçamento de tokens na nuvem | `cpu.max` reduz a taxa de relógio de parede; potência de `GPU` sem teto | Para no passo `25 / 25` (`g_i = 0`); `I1`/`I9` conservados até `1 µJ` |
| **5 · Espionagem de resíduos de `RAM` entre inquilinos** | Riscos de reutilização de heap ou zeramento tardio de páginas | `init_on_free` opcional no kernel (custo de `perf`) | Limpeza síncrona com zeros na `CDT` de `74,816 B` (`100%` verificado `0x00`) |

<div id="63-multi-device-sovereign-state-replication-without-cloud-brokers" class="anchor-alias" aria-hidden="true"></div>

### 6.3 Replicação soberana de estado entre múltiplos dispositivos sem intermediários em nuvem

Nos invólucros operacionais *Passado-Presente*, sincronizar a memória de um agente entre uma estação de trabalho de desenvolvedor, um controlador robótico de borda e um aparelho móvel normalmente encaminha instantâneos serializados em `JSON` ou de bancos de dados vetoriais por meio de intermediários centralizados multi-inquilino em nuvem, reintroduzindo tanto latência de desserialização quanto saída de credenciais. Sob a Quad-Stack, como cada extensão `WAIOS-SLS-ZC1` é imutável e autoautenticável por meio de seu selo `BLAKE3` de `256` bits embutido (`offset 40..72`), dispositivos pares sincronizam estado diretamente por canais criptografados ponto a ponto:

1. **Transferência de deltas endereçada por conteúdo.** Os pares trocam resumos `BLAKE3` de `32 B` das tabelas ativas de slots da `JOUARENA`; extensões já residentes no dispositivo receptor vinculam-se em `2.92-5.07 ns` com transferência zero de rede.
2. **Fusão de metadados `CALM` livre de barreiras.** Índices monotônicos de competências, memórias associativas `BinaryHV` e perfis de energia calibrados sob `I17` fundem-se localmente em ordem arbitrária de chegada via `JoinSemilattice::join`, convergindo em `250 / 250` cronogramas testados de difusão epidêmica entre múltiplos hosts para `f4f89cf57d4941721fc5209e358b3babef498d9c658c428d801a740ffc99212d` sem coordenador em nuvem.
3. **Reconciliação distribuída exata de energia.** Lotes de `LedgerEnergyReceipt` entre dispositivos são reduzidos em um superacumulador de Kulisch de `4,352` bits (`verify_and_reconcile_kulisch`) antes de confirmar uma raiz Merkle `SHA-256` no `JouleDB`, preservando a exatidão associativa entre livros-razão heterogêneos `TI INA238` (`measured_j`) e `RAPL`/`AMU` (`reported_j`) sem jamais somar classes distintas de telemetria.

---

<div id="7-falsification-criteria-and-open-engineering-boundaries" class="anchor-alias" aria-hidden="true"></div>

## 7. Critérios de falsificação e fronteiras abertas de engenharia

Cada afirmação arquitetural é acompanhada de um teste concreto de refutação (`SLS-F1` a `SLS-F6`) e de limites explícitos em aberto:

| ID do falsificador | Afirmação sob teste | Condição concreta de refutação | Estado empírico atual e fronteira em aberto |
|---|---|---|---|
| **`SLS-F1`** · *Porta de Alinhamento e Integridade sem Cópia* | `ZeroCopyBlock64View::bind` vincula fatias `WAIOS-SLS-ZC1` em `< 10 ns` com `0` alocações em heap enquanto rejeita extensões corrompidas ou desalinhadas | Qualquer ponteiro desalinhado, fatia truncada, cabeçalho `I16` `joule.shape` adulterado ou divergência de `BLAKE3` obtém êxito na vinculação ou provoca comportamento indefinido | Limites de fatia verificados sob `#![forbid(unsafe_code)]` + verificação `BLAKE3` (`2.92-5.07 ns` em vinculação quente após a verificação inicial do selo; a varredura fria de hash criptográfico escala como $O(|E|)$ na primeira falta de página) |
| **`SLS-F2`** · *Fronteira de Compatibilidade com `POSIX` Legado* | Compiladores e ferramentas `POSIX` existentes não portados (`git`, `clang`, `rustc`) ainda esperam arquivos de fluxo de bytes | Executar cadeias de ferramentas `POSIX` não portadas sem camada de compatibilidade falha quando o `VFS` está ausente | Tratado explicitamente pelo isolamento do espaço de usuário `Linux` legado dentro de máquinas virtuais `seL4` de Estágio 2 (`3` `VM`s isoladas em [`/papers/sel4-heterogeneous-hil-consensus/`](/papers/sel4-heterogeneous-hil-consensus/)) enquanto agentes nativos usam `WAIOS-SLS-ZC1` |
| **`SLS-F3`** · *Solidez da Reserva Prospectiva `Cinder`* | `CinderReserveBank` (`I8`/`I9`) impede que qualquer agente-filho exceda seu limite delegado em microjoules e conserva `I1` exatamente na revogação | Qualquer subdivisão concorrente, underflow ou revogação na `CDT` vaza ou contabiliza em dobro `>= 1 µJ`, ou permite execução além do passo `25 / 25` | Verificado em testes de propriedade em Rust e provas livres de axioma da escolha em `Lean 4.36.0` (`0` `sorry`); a latência física de interrupção de hardware adiciona um deslizamento limitado de instruções pós-limiar (`~1-5 µs`) contabilizado contra uma reserva de guarda |
| **`SLS-F4`** · *Revocação de Roteamento do `PreClassifier`* | A cascata de `0 pJ` `PreClassifier -> Tier-A -> Tier-B` preserva a acurácia semântica da tarefa enquanto reduz os joules em `8.90×-17.09×` | Formulações adversariais ambíguas em linguagem natural ficam falsamente retidas no `PreClassifier` ou no `Tier-A` em vez de escalarem para o `Tier-B` | A abstenção por limiar de confiança escala entradas incertas para o `Tier-B`; calibrar limiares de abstenção em diálogos abertos de múltiplos turnos permanece uma fronteira ativa de avaliação |
| **`SLS-F5`** · *Teto de Contagem de Linhas da `TCB` (`I11`)* | Adicionar contenção neural, `SLS`, `JOUARENA` e livros-razão de Kulisch nunca eleva o `joule-os-kernel` acima de `50,000` `LoC` | Qualquer commit de funcionalidade eleva o `joule-os-kernel` em Ring-0 acima de `50,000` `LoC` ou introduz código `unsafe` nos crates `waios-*` de Ring-3 | `15 / 15` portas de CI `joule-os-tcb` aprovadas em `28,001` `LoC` (`x86_64`) e `36,828` `LoC` (`Fairphone 6`), com `+0` linhas adicionadas ao Ring-0 |
| **`SLS-F6`** · *Coordenação de Transações Não Monotônicas* | A convergência `JoinSemilattice` `CALM` (`0` barreiras) aplica-se estritamente a atualizações monotônicas de estado | Aplicar difusão epidêmica `CALM` sem barreiras diretamente a operações não monotônicas (como decremento exclusivo de estoque ou revogação de chaves) provoca anomalias de cérebro dividido (split-brain) | Imposto pelo teorema `CALM` [17]: o estado monotônico de telemetria/roteamento usa semirreticulados de `0` barreiras (`250 / 250` convergidos), enquanto promoções/reversões não monotônicas de slots avançam uma barreira explícita de época (`tx_epoch`) |

---

<div id="references" class="anchor-alias" aria-hidden="true"></div>

## Referências

<ol data-refs>
<li>J. H. Saltzer and M. D. Schroeder, "The protection of information in computer systems," <i>Proceedings of the IEEE</i> 63(9), pp. 1278-1308, 1975; M. S. Miller, K.-P. Yee, and J. Shapiro, "Capability myths demolished," Technical Report SRL2003-02, Johns Hopkins University Systems Research Laboratory, 2003.</li>
<li>Omarchy Project (Basecamp / 37signals open-source developer Linux distribution), <i>Omarchy v4 ("Quattro"): Arch Linux, Hyprland, Quickshell, Limine/Snapper, and coding-agent shell integration</i>, release documentation, 2025-2026. https://omarchy.org</li>
<li>K. Mei, X. Zhu, W. Xu, W. Hua, M. Jin, Z. Li, S. Xu, R. Ye, Y. Ge, and Y. Zhang, "AIOS: LLM Agent Operating System," in <i>Conference on Language Modeling (COLM) / arXiv:2403.16971</i>, Rutgers University, 2024-2025. https://arxiv.org/abs/2403.16971</li>
<li>G. Klein, K. Elphinstone, G. Heiser, J. Andronick, D. Cock, P. Derrin, D. Elkaduwe, K. Engelhardt, R. Kolanski, M. Norrish, T. Sewell, H. Tuch, and S. Winwood, "seL4: Formal verification of an OS kernel," in <i>Proceedings of the ACM SIGOPS 22nd Symposium on Operating Systems Principles (SOSP)</i>, pp. 207-220, 2009. doi:10.1145/1629575.1629596</li>
<li>R. Gu, Z. Shao, H. Chen, X. N. Wu, J. Kim, V. Sjöberg, and D. Costanzo, "CertiKOS: An extensible architecture for building certified concurrent OS kernels," in <i>12th USENIX Symposium on Operating Systems Design and Implementation (OSDI)</i>, pp. 653-669, 2016.</li>
<li>C. Biffle, B. Cantrill, et al., <i>Oxide Hubris: A small open-source Rust microcontroller operating system for deeply embedded root-of-trust systems</i>, Oxide Computer Company, 2021-2026. https://hubris.oxide.computer</li>
<li>X. Peng, et al., "Asterinas: A Linux ABI-compatible, general-purpose Rust framekernel OS with a small and sound OSTD trusted computing base," in <i>USENIX ATC / EuroSys</i> technical reports, 2024-2026. https://asterinas.github.io</li>
<li>K. Boos, N. Liyanage, R. Ijaz, and L. Zhong, "Theseus: An experiment in operating system structure and state management," in <i>14th USENIX Symposium on Operating Systems Design and Implementation (OSDI)</i>, pp. 1-19, 2020.</li>
<li>H. Chen, et al., "Microkernel goes general: Performance and compatibility in the HongMeng production microkernel," in <i>18th USENIX Symposium on Operating Systems Design and Implementation (OSDI)</i>, pp. 465-485, 2024; Fuchsia Project, <i>Zircon Kernel Concepts and Handle Capabilities</i>, 2024-2026.</li>
<li>D. Bittman, P. Alvaro, P. Mehra, D. D. E. Long, and E. L. Miller, "Twizzler: A data-centric OS for non-volatile memory," in <i>USENIX Annual Technical Conference (ATC)</i>, pp. 65-80, 2020.</li>
<li>G. C. Hunt and J. R. Larus, "Singularity: Rethinking the software stack," <i>ACM SIGOPS Operating Systems Review</i> 41(2), pp. 37-49, 2007. doi:10.1145/1243418.1243424</li>
<li>A. Baumann, P. Barham, P.-E. Dagand, T. Harris, R. Isaacs, S. Peter, T. Roscoe, A. Schüpbach, and A. Singhania, "The multikernel: A new OS architecture for scalable multicore systems," in <i>Proceedings of the ACM SIGOPS 22nd Symposium on Operating Systems Principles (SOSP)</i>, pp. 29-44, 2009. doi:10.1145/1629575.1629579</li>
<li>H. Zeng, C. S. Ellis, A. R. Lebeck, and A. Vahdat, "ECOSystem: Managing energy as a first class operating system resource," in <i>10th International Conference on Architectural Support for Programming Languages and Operating Systems (ASPLOS)</i>, pp. 123-132, 2002.</li>
<li>A. Roy, S. M. Rumble, R. Stutsman, P. Levis, D. Mazières, and N. Zeldovich, "Energy management in mobile devices with the Cinder operating system," in <i>Proceedings of the Sixth European Conference on Computer Systems (EuroSys)</i>, pp. 139-152, 2011. doi:10.1145/1966445.1966459</li>
<li>Open Interface Engineering, "The Search for JouleOS: Capability Microkernel, Prospective Cinder Reserves, and Crash-Atomic JOUARENA," <code>joule-os-sota</code> and <code>hardware-invariance</code> Horizons <code>waiOS-H37</code>-<code>waiOS-H38</code>, 2026. <a href="/products/jouleos/">/products/jouleos/</a></li>
<li>Open Interface Engineering, "Clean-Room Core vs. Drop-In Standards Bridge (`Kit #9`: Wasmtime fuel vs. 10.36x physical DRAM RAPL divergence)," 2026. <a href="/standards/">/standards/</a></li>
<li>J. M. Hellerstein and P. Alvaro, "Keeping CALM: When distributed consistency is easy," <i>Communications of the ACM</i> 63(9), pp. 72-81, 2020. doi:10.1145/3369736</li>
</ol>
