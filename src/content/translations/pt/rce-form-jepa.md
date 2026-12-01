---
title: "FormJEPA: Modelos de Mundo de Programas Canônicos sem Colapso, Treinamento Federado e Verificação de Atuadores em Malha Fechada"
deck: "O FormJEPA treina uma Arquitetura Preditiva de Incorporação Conjunta em dois níveis sobre representações canônicas de programas de De Bruijn e rastros de execução determinísticos usando regularização de variância-invariância-covariância e um codificador-alvo por momento. Em uma execução federada heterogênea de 4 nós (macOS Apple Silicon, Linux x86-64, Linux aarch64 Tegra e Windows 11 x86-64), a avaliação reservada em 96 especificações não vistas atinge posto efetivo de valores singulares de 23.99 em 24, revocação de regime de 97.92 por cento, 96 de 96 sínteses verificadas de programas completos e zero falsas admissões escapadas, estendendo-se a 35 módulos de grafos de chamadas multifunção, 1,280 de 1,280 operações da biblioteca padrão isoladas por capacidades em G0, recibos measured_j de shunt de barramento de corrente contínua em Linux Tegra e verificação de atuador em malha fechada a 500 Hz no MuJoCo 4.0.1."
lang: "pt"
source: "rce-form-jepa"
complete: true
---

<div id="formjepa-non-collapse-canonical-program-world-models-federated-training-and-closed-loop-actuator-verification" class="anchor-alias" aria-hidden="true"></div>

*Revisão 058c0f3e, 30 de novembro de 2026. Implementação pública de referência: [openIE-dev/rce](https://github.com/openIE-dev/rce) nos commits `8efcd0b0` e `258cbb11` (`competence-catalog`: `src/form_jepa.rs`, `src/repo_jepa.rs`, `src/hil_mujoco.rs`, `src/runtime.rs`, `src/energy.rs`, `data/thor-ina3221-shunt-receipts.json` e `assets/mujoco/rce_actuator_cell/model.xml`). Estudos complementares e mapa interativo: [O Reality Code Engine](/papers/rce/), [Codificação do Mundo](/papers/rce-jepa/) e [A Constelação de Linguagens](/constellation/) (`270 / 270` linguagens medidas por gramática com `100.0%` de cobertura de nós nomeados em `12,117` linguagens catalogadas).*

<div id="abstract" class="anchor-alias" aria-hidden="true"></div>

## Resumo

A maioria dos geradores neurais de código mapeia tokens de superfície para tokens de superfície, exigindo que um modelo aprendido redescubra a equivalência sob renomeação de variáveis, a pontuação sintática e a semântica de execução direta a partir de corpora de texto. Este estudo avalia uma divisão alternativa de trabalho dentro do substrato de competências do Reality Code Engine (RCE): como a semântica de execução direta da representação intermediária de destino é determinística e executável, um modelo aprendido precisa apenas orientar a busca inversa em um espaço de representação canônico e livre de identificadores, enquanto uma porta determinística de reprodução e especificação decide a admissão.

A implementação de referência (`HierFormJepa` e `RepoFormJepa` em `competence-catalog`) acopla uma Arquitetura Preditiva de Incorporação Conjunta (Joint-Embedding Predictive Architecture) de dois níveis (classificador de regime mais preditor latente contínuo) com Regularização de Variância-Invariância-Covariância (`VICReg`) e um codificador-alvo de média móvel exponencial (`EMA`) ($\tau = 0.96$). Os vetores latentes classificam e parametrizam modelos candidatos e laços de síntese guiada por contraexemplos; os vetores latentes nunca são decodificados diretamente em texto não verificado. Ao longo de uma execução heterogênea de média federada (`FedAvg`) em 4 nós sobre 480 pares de treinamento e 96 especificações reservadas abrangendo 8 regimes algorítmicos, o modelo global mantém posto efetivo de valores singulares de `23.99 / 24.0`, desvio padrão mínimo por dimensão de `0.2737`, separação média de energia de `11.0x` entre pares positivos e incompatíveis (`0.01083` contra `0.11918`), acurácia de regime de `97.92%` (`94/96`), síntese de programa completo verificada por reprodução e especificação de `96/96` (`100.0%`) e `0` falsas admissões escapadas em entradas contraditórias. A mesma arquitetura estende-se a grafos de chamadas multifunção poliglotas (`35/35` módulos verificados, deriva de representação `0.0` entre renomeações em Rust, Python e C), execução em processo da biblioteca padrão (`1,279 / 1,280` operações não privilegiadas e `1,280 / 1,280` = `100.0%` sob `CapSandbox` determinístico em `G0`), telemetria física `measured_j` por shunt de barramento de corrente contínua em Linux Tegra (`0.164 uJ` bruto / `9.17 nJ` dinâmico líquido por consulta `G0` contra `3.62 J` bruto / `0.357 J` dinâmico líquido por síntese fria de `RepoFormJepa`, uma redução de `38.9M x` em joules dinâmicos na repetição em `G0`) e verificação de atuador com simulação na malha a `500 Hz` em malha fechada no MuJoCo `4.0.1` (`4/4` episódios convergindo dentro de `0.48 mm` sob força de pico de `6.90 N` e pressão de pico de `8,625 Pa`).

**Em palavras simples**

1. Modelos comuns de código gastam capacidade adivinhando nomes de variáveis e regras de sintaxe. O FormJEPA remove primeiro os nomes de variáveis e de funções auxiliares, de modo que programas equivalentes em Rust, Python e C são mapeados para exatamente o mesmo ponto estrutural.
2. Em vez de gerar código às cegas a partir de um vetor oculto, o FormJEPA prevê onde uma solução se situa no espaço estrutural, propõe programas candidatos com laços, desvios e chamadas auxiliares e testa cada candidato executando-o de fato contra os exemplos e invariantes exigidos. Se nenhum candidato passar em todas as verificações, o sistema abstém-se em vez de adivinhar.
3. Uma vez que uma especificação é resolvida e verificada uma única vez, o programa verificado é indexado por assinatura canônica para que solicitações repetidas ou parafraseadas sejam resolvidas por consulta direta em tabela em microjoules, em vez de repetir a busca.

<div id="terms-and-labels" class="anchor-alias" aria-hidden="true"></div>

## Termos e rótulos

<ul id="terms">
<li>RCE: Reality Code Engine, a representação intermediária determinística e o tempo de execução estudados em artigos complementares neste site</li>
<li>JEPA, I-JEPA, V-JEPA: Joint-Embedding Predictive Architecture, Image-JEPA e Video-JEPA, arquiteturas de modelos de mundo autossupervisionados que preveem representações-alvo em vez de tokens de superfície ou pixels brutos</li>
<li>VICReg: Regularização de Variância-Invariância-Covariância (Variance-Invariance-Covariance Regularization), um objetivo não contrastivo que impede o colapso de representação sem bancos de memória de pares negativos</li>
<li>BYOL, EMA: Bootstrap Your Own Latent e média móvel exponencial, estabilização do codificador-alvo via atualizações de parâmetros por momento</li>
<li>CEGIS, MPC: síntese indutiva guiada por contraexemplos (counterexample-guided inductive synthesis) e controle preditivo baseado em modelo (model-predictive control)</li>
<li>EARS, WHEN, THE, SYSTEM, SHALL, RETURN: Easy Approach to Requirements Syntax e suas palavras-chave de cláusula em maiúsculas (`WHEN ... THE SYSTEM SHALL RETURN ...`)</li>
<li>CE: perda de classificação por entropia cruzada (cross-entropy)</li>
<li>AST, IR, CFG: árvore de sintaxe abstrata, representação intermediária e grafo de fluxo de controle</li>
<li>SHA, UTF, JSON, XML: Secure Hash Algorithm (`SHA-256`), Unicode Transformation Format (`UTF-8`), JavaScript Object Notation e Extensible Markup Language</li>
<li>SVD: decomposição em valores singulares, usada aqui para medir o posto efetivo latente</li>
<li>FedAvg: Média Federada (Federated Averaging) entre nós de treinamento distribuídos sem centralizar rastros brutos de código-fonte</li>
<li>G0, G1, G2, G3: níveis de cascata em `competence-catalog` desde a consulta endereçada por conteúdo `G0` (piso declarado de `1 uJ`) até o reparo limitado e a proposta aprendida via `JEPA`</li>
<li>CPU, SoC, OS, RAPL, AMD, AI, NVIDIA, AGX: unidade central de processamento, sistema em chip, sistema operacional, contadores de energia de hardware Running Average Power Limit, Advanced Micro Devices (`Ryzen AI`), inteligência artificial, NVIDIA Corporation e plataforma embarcada Jetson `AGX`</li>
<li>INA3221, INA238, TI, DC, GPU, MSS, SYS, VIN: shunt de módulo de 3 canais Texas Instruments `INA3221` (`VDD_GPU`, `VDD_CPU_SOC_MSS`, `VIN_SYS_5V0`) e shunt de entrada da placa portadora `INA238` (`VIN_CARRIER_TOTAL`) sobre barramentos de corrente contínua</li>
<li>ARM64, RV64IM, ELF64, PASS: conjunto de instruções Arm de 64 bits, perfil de inteiros/multiplicação RISC-V de 64 bits, Executable and Linkable Format de 64 bits e verificação de limiar aprovada</li>
<li>L1, L2, L3: níveis de telemetria de placa/barramento (`L1`), encapsulamento/chip (`L2`) e por processo (`L3`) (`measured_j` por shunt de barramento CC `TI INA3221` e `TI INA238` no Jetson AGX Thor; `reported_j` via `IOReport` e `RAPL` no M5 Max e Ryzen AI Max+ 395)</li>
<li>MJCF, HIL, SIL, PD: formato de modelo XML do MuJoCo, hardware na malha (hardware-in-the-loop), simulação na malha (simulation-in-the-loop) e controle de realimentação proporcional-derivativo</li>
<li>ISO, TS, IEC, EU: International Organization for Standardization, Technical Specification (`ISO/TS 15066`), International Electrotechnical Commission (`IEC 61508`) e Regulamento da União Europeia `2023/1230`</li>
<li>PRNG, CI, MSRV: gerador determinístico de números pseudoaleatórios, integração contínua e versão mínima suportada do Rust</li>
</ul>

Quatro classes de telemetria permanecem estritamente separadas (`measured_j ⊥ reported_j ⊥ est_j ⊥ unmetered`) ao longo de todo este estudo:

- **Shunt físico (`measured_j`: barramentos CC `L1` / `L2`)** denota leituras integradas de tensão vezes corrente provenientes do `TI INA3221` (`VDD_GPU + VDD_CPU_SOC_MSS + VIN_SYS_5V0` em `/sys/class/hwmon/hwmon5`) e do `TI INA238` (`VIN_CARRIER_TOTAL` em `/sys/class/hwmon/hwmon6`, registrado separadamente e nunca somado ao `INA3221`) no `NVIDIA Jetson AGX Thor` (`data/thor-ina3221-shunt-receipts.json`), controladas pelo `Falsifier 6` (deriva de linha de base ociosa pré/pós `<= 5.0%` após uma estabilização de governador de `2,200 ms`).
- **Medido (contagens, tempos de parede e trajetórias de simulação)** denota contagens exatas de testes, valores singulares, durações de relógio de parede e trajetórias determinísticas de estado/força no MuJoCo `4.0.1` reproduzidas pela execução da suíte pública de testes.
- **Reportado (`reported_j`: contadores de hardware `L2`)** denota leituras de contadores de energia no chip provenientes do `IOReport` da Apple Silicon no `M5 Max` e do `powercap` `intel-rapl` / `amd-rapl` do Linux no `AMD Ryzen AI Max+ 395`.
- **Declarado (`est_uj`)** denota constantes inteiras analíticas de custo de engrenagem (`1 uJ` para consulta por hash em `G0`, `5,000 uJ` para proposta a frio) transportadas em estruturas de recibo para ordenação determinística.

<div id="1-related-work-and-architectural-motivation" class="anchor-alias" aria-hidden="true"></div>

## 1. Trabalhos relacionados e motivação arquitetural

As Arquiteturas Preditivas de Incorporação Conjunta preveem a representação de um sinal-alvo a partir de um sinal de contexto dentro do espaço latente, em vez de reconstruir pixels ou tokens brutos (LeCun, 2022; Assran et al., 2023; Bardes et al., 2024). Em domínios visuais e incorporados (`I-JEPA`, `V-JEPA 2`), tanto o codificador quanto a dinâmica direta do ambiente precisam ser aprendidos a partir de observações, pois o mundo físico subjacente é apenas parcialmente observado. Análises recentes de modelos generativos latentes também mostram que treinar um decodificador direto de tokens ou pixels sobre uma representação `JEPA` congelada degrada a qualidade da geração, a menos que o espaço latente seja explicitamente regularizado para inversão, motivando a regra adotada aqui de que os vetores latentes classificam e orientam a busca em vez de emitir diretamente código não verificado.

A síntese de programas ocupa um regime distinto: a semântica de transição direta de uma representação intermediária bem definida (`Stmt` e o tempo de execução `RCE`) é exata, determinística e rápida de executar. Isso conecta diretamente o planejamento por modelos de mundo a duas tradições estabelecidas de síntese:

1. **Síntese Indutiva Guiada por Contraexemplos (`CEGIS`)** (Solar-Lezama et al., 2006; Alur et al., 2013), na qual um sintetizador propõe uma implementação candidata e um verificador ou a aceita, ou retorna uma entrada testemunha concreta na qual a candidata falha.
2. **Aprendizado de bibliotecas e abstração vigília-sono** (Ellis et al., 2021, *DreamCoder*; Bowers et al., 2023, *Stitch*), nos quais soluções verificadas são comprimidas em abstrações reutilizáveis e componíveis para que tarefas subsequentes exijam uma busca mais rasa.

O `FormJEPA` combina essas vertentes:

- **Codificador-alvo com variância zero sob renomeação alfa.** Procedimentos de código-fonte são elevados (lifted) para árvores `Stmt` canônicas (`Let`, `Assign`, `If`, `While`, `Return`, além de `LetFn`, `LetCall` e `Call` no escopo de módulo), normalizados para índices posicionais de De Bruijn e avaliados em vetores de sondagem determinísticos. Renomear variáveis locais ou funções auxiliares mantém o vetor de características-alvo idêntico até a precisão de máquina em ponto flutuante (deriva de Manhattan `0.0`).
- **Treinamento autossupervisionado sem colapso.** Os codificadores de contexto leem especificações estruturadas de intenção (cláusulas `EARS`, assinaturas de sondagem e tokens em linguagem natural) e preveem tanto uma distribuição algorítmica geral de `8` regimes quanto um vetor latente contínuo de `24` dimensões. O treinamento minimiza a invariância `VICReg`, a variância em dobradiça ($\gamma = 0.30$) e as penalidades de covariância fora da diagonal (Bardes, Ponce e LeCun, 2022) contra um codificador-alvo `EMA` por momento ($\tau = 0.96$, Grill et al., 2020).
- **`MPC` + `CEGIS` orientados por latentes sob uma porta de reprodução.** Dada uma especificação, o preditor classifica os regimes estruturais, inicializa limites afins e de laço por interpolação de testemunhas em forma fechada, desdobra programas `Stmt` candidatos mais mutações de passo único contra todas as sondagens testemunhas e invariantes `EARS`, e admite um candidato se e somente se todas as verificações passarem. Os programas admitidos cristalizam-se em uma tabela de assinaturas `G0`.

<div id="2-non-collapse-objective-and-canonical-representation" class="anchor-alias" aria-hidden="true"></div>

## 2. Objetivo de não colapso e representação canônica

Seja $x$ uma especificação de intenção (`IntentSpec`: resumo em linguagem natural, cláusulas `EARS` e sondagens testemunhas de entrada-saída) e seja $y$ uma implementação verificada (`Stmt`). O codificador de contexto online $f_\theta$ mapeia $x$ para logits de regime $g_\theta(x) \in \mathbb{R}^8$ e para uma representação contínua $\hat{z} = p_\theta(f_\theta(x)) \in \mathbb{R}^D$ ($D = 24$). O codificador-alvo $f_\xi$, atualizado por média móvel exponencial $\xi \leftarrow \tau \xi + (1 - \tau)\theta$ com $\tau = 0.96$, mapeia o programa canonizado $y$ para $z = f_\xi(y) \in \mathbb{R}^D$.

Sobre um lote $Z = [z_1, \dots, z_B]^\top \in \mathbb{R}^{B \times D}$ e predições $\hat{Z} = [\hat{z}_1, \dots, \hat{z}_B]^\top$, o objetivo de treinamento combina quatro termos:

$$
\mathcal{L}(\theta) = \lambda_{\text{inv}} \frac{1}{B} \sum_{i=1}^{B} \|\hat{z}_i - \text{sg}(z_i)\|_2^2 + \lambda_{\text{var}} \frac{1}{D} \sum_{d=1}^{D} \max\!\left(0, \gamma - \sqrt{\text{Var}(\hat{Z}_{:,d}) + \varepsilon}\right) + \lambda_{\text{cov}} \frac{1}{D} \sum_{d \neq d'} \text{Cov}(\hat{Z})_{d,d'}^2 + \lambda_{\text{reg}} \mathcal{L}_{\text{CE}}(g_\theta(x), r(y))
$$

onde $\text{sg}(\cdot)$ interrompe os gradientes através do ramo-alvo por momento, $\gamma = 0.30$ impõe dispersão por dimensão, a covariância fora da diagonal descorrelaciona as coordenadas latentes e $\mathcal{L}_{\text{CE}}$ supervisiona os `8` regimes estruturais (`LinearAffine`, `RatioDifference`, `ClampFloorCeiling`, `PiecewiseBranch`, `BoundedLoopSum`, `QuadraticPolynomial`, `DiscreteControlPD` e `Modular Bitwise`).

Para auditar quantitativamente o colapso de representação, sejam $\sigma_1 \ge \sigma_2 \ge \dots \ge \sigma_D \ge 0$ os valores singulares da matriz centralizada de incorporações reservadas. As probabilidades singulares normalizadas $p_k = \sigma_k / \sum_{j=1}^{D} \sigma_j$ definem o posto efetivo espectral (Roy e Vetterli, 2007):

$$
\text{erank}(Z) = \exp\!\left(-\sum_{k=1}^{D} p_k \ln p_k\right) \in [1, D]
$$

Um codificador colapsado concentra a variância em uma ou poucas direções ($\text{erank} \ll D$), ao passo que uma incorporação isotrópica de posto completo se aproxima de $D = 24.0$.

<div id="3-heterogeneous-4-node-federated-training-fedavg" class="anchor-alias" aria-hidden="true"></div>

## 3. Treinamento federado heterogêneo em 4 nós (`FedAvg`)

Como as representações-alvo dependem apenas da estrutura canônica de De Bruijn e de rastros determinísticos de sondagem, clientes que detêm repositórios privados de código-fonte em diferentes linguagens podem treinar cópias locais do `FormJEPA` e agregar pesos via Média Federada (`FedAvg`, McMahan et al., 2017) sem trocar identificadores de código-fonte nem código bruto.

Um corpus de `480` pares (`60` pares verificados especificação-programa em cada um dos `8` regimes) foi particionado entre `4` máquinas físicas (`120` pares locais por nó, `3` rodadas de comunicação `FedAvg`, `4` épocas locais por rodada) juntamente com um conjunto reservado disjunto de `96` especificações não vistas (`12` por regime):

| Nó | Hardware e SO | Arquitetura | Tempo de parede de treino local | Energia de treino local (`reported_j`) | Consulta `G0` vs verificação de 3 estágios (`reported_j`) |
|---|---|---|---|---|---|
| Nó 1 | Apple MacBook Pro (`M5 Max`, `macOS`) | `aarch64` | `0.021 s` (`3` rodadas) | `949,594 uJ` (`0.950 J`, `IOReport`) | `39.19 uJ` vs `202,714 uJ` (`5,172.3x`) |
| Nó 2 | Framework Workstation (`AMD Ryzen AI Max+ 395`, `Linux`) | `x86_64` | `0.024 s` (`3` rodadas) | `3,006,663 uJ` (`3.007 J`, `RAPL`) | `107.44 uJ` vs `648,510 uJ` (`6,035.9x`) |
| Nó 3 | NVIDIA Jetson AGX Thor (`Linux` Tegra) | `aarch64` | `0.025 s` (`3` rodadas) | Privilégio de contador não habilitado na execução | Resumo `SHA-256` exato bit a bit verificado |
| Nó 4 | Intel Core i7 Workstation (`Windows 11 Pro`) | `AMD64` (`x86_64`) | `0.027 s` (`3` rodadas) | Privilégio de contador não habilitado na execução | Resumo `SHA-256` exato bit a bit verificado |

Nas `96` especificações reservadas não vistas, o modelo `FedAvg` agregado alcançou as seguintes métricas medidas:

| Métrica nas `96` especificações reservadas não vistas | Valor medido | Limiar de não colapso / segurança |
|---|---|---|
| Posto efetivo espectral $\text{erank}(Z)$ | `23.99 / 24.0` | `>= 18.0` |
| Desvio padrão mínimo por dimensão | `0.2737` | `>= 0.25` |
| Energia latente média de pares positivos $\|\hat{z} - z\|_2^2$ | `0.01083` | `< 0.03` |
| Energia latente média de pares negativos (pares incompatíveis) | `0.11918` (razão `11.0x`) | `> 3.0x` energia positiva |
| Acurácia top-1 de regime estrutural | `97.92%` (`94 / 96`) | `>= 85.0%` |
| Revocação top-3 de regime (`Recall@3`) | `97.92%` (`94 / 96`) | `>= 95.0%` |
| Síntese de programa completo verificada por reprodução + `EARS` | `100.0%` (`96 / 96`) | `>= 90.0%` |
| Falsas admissões escapadas em especificações contraditórias | `0` | `0` (porta rígida) |

Mesmo nas `2 / 96` especificações em que a classificação top-1 de regime posicionou o regime verdadeiro em segundo lugar, o desdobramento `MPC` limitado entre os regimes mais bem classificados ainda encontrou e verificou por reprodução uma implementação exata (`96 / 96`), enquanto conjuntos contraditórios de testemunhas (`WHEN x = 2 RETURN 4` combinado com `WHEN x = 2 RETURN 9`) foram rejeitados deterministicamente (`0` falsas admissões).

<div id="4-scaling-to-multi-function-call-graphs-repoformjepa" class="anchor-alias" aria-hidden="true"></div>

## 4. Escalando para grafos de chamadas multifunção (`RepoFormJepa`)

A síntese de procedimento único deixa em aberto se a codificação-alvo canônica sobrevive a módulos multifunção com chamadas auxiliares internas. `src/repo_jepa.rs` estende a elevação, a codificação canônica e a composição guiada por `JEPA` para módulos multiprocedimento (`Stmt::LetFn`, `Stmt::LetCall`, `Stmt::Call`):

1. **Elevação multifunção poliglota (`lift_repo_module`).** Módulos escritos em Rust (`pub fn` / `fn` com anotações de tipo), Python (`def`) e C (funções `int` / `long`) são elevados para um grafo de chamadas `Stmt` executável e unificado, analisado por extração de arestas de chamada `xref`.
2. **Invariância alfa em grafos de chamadas (`encode_repo_module_raw`).** Uma representação de módulo de `48` dimensões combina histogramas de construções, espectros de grau de entrada do grafo de chamadas, profundidade de cadeia e rastros determinísticos de execução de De Bruijn. Em um pipeline de 2 funções auxiliares + chamador implementado em Rust (`scale_step` -> `floor_zero`), Python (`helper_one` -> `helper_two`) e C (`f_a` -> `f_b`) com identificadores distintos de parâmetros e funções auxiliares, a distância de Manhattan entre pares de representações é `< 10^-12` (deriva medida `0.0`) e `repo_structural_key` produz o resumo `SHA-256` idêntico nas três linguagens.
3. **Síntese componível de funções auxiliares (`RepoFormJepa`).** A combinação de competências auxiliares verificadas (`clamp0`, `abs_val`, `min2`, `tri_sum`, `sq_term`) com código de ligação do chamador sintetizado sobre sondagens testemunhas e invariantes `EARS` admitiu `35 / 35` (`100.0%`) módulos multifunção abrangendo `>= 70` arestas estáticas de chamada com `0` falsas admissões escapadas. Especificações repetidas parafraseadas atingiram o cache `G0` em `0` avaliações de candidatos (`12 / 12` verificações de repetição).

<div id="5-general-g0-standard-library-executor-closure-and-physical-ina3221-dc-shunt-measured_j" class="anchor-alias" aria-hidden="true"></div>

## 5. Fechamento geral do executor da biblioteca padrão `G0` e `measured_j` por shunt físico CC `INA3221`

Para que a competência cristalizada seja executada sem invocar um compilador externo ou modelo neural, a ponte de tempo de execução em processo (`RuntimeBridge::call_general` em `src/runtime.rs`) deve serializar argumentos JSON em Formas `RCE` tipadas em toda a biblioteca padrão (`1,280` operações públicas em `data/stdlib-basis-index.json`).

A expansão de `struct-registry.json` (`173` estruturas da biblioteca padrão, incluindo sistema de arquivos virtual `Fs`, `Rng` determinístico, `Ratchet`, `Event` e `Client`), `kind-registry.json` (`23` tipos soma recursivos com ordenação determinística de construtores via `BTreeMap` e resolução de módulo qualificada por sufixo para `events.Jv`, `linalg.Mat`, `xml.Xml`, `enc.JsonDoc` e `enc.Cbor`), serialização de `Map[K, V]` e `Option[T]`, instanciação de retorno genérico não vinculado (`()->Plan[T0]`, `()->Deque[T0]`, `()->OrdMap[K,V]`), guardas contra sombreamento de tipos no módulo chamador e políticas explícitas de host `CapSandbox` (`src/runtime.rs`, commit `258cbb11`) levou a auditoria em processo ao vivo `sweep_coverage` a:

- **`1,279 / 1,280` (`99.92%`) operações da biblioteca padrão executadas em processo sob `CapSandbox::unprivileged()`**, em que apenas `rand.det.from_entropy` (`Cap[Entropy]`) é rejeitada deterministicamente com `capability refused: missing Cap[Entropy]`.
- **`1,280 / 1,280` (`100.00%`) operações da biblioteca padrão cobertas sob `CapSandbox::deterministic_fixture()`**, compreendendo `988` operações que retornam valores concretos serializados e `292` operações que exercitam armadilhas determinísticas de domínio (`DivisionByZero`, `BadSeed`, `FsErr`, guardas de pré-condição), com `0` operações descobertas.

Para ancorar a razão de cristalização `G3 -> G0` em barramentos físicos de corrente contínua (`measured_j`), `examples/thor_shunt_bench.rs` (`data/thor-ina3221-shunt-receipts.json` em `258cbb11`) amostrou o shunt de módulo de 3 canais `TI INA3221` (`VDD_GPU + VDD_CPU_SOC_MSS + VIN_SYS_5V0`) e o shunt separado da placa portadora `TI INA238` no `NVIDIA Jetson AGX Thor` (`Linux 6.8.12-1021-tegra aarch64`) após uma estabilização de governador de `2,200 ms` antes de janelas pré-ociosidade e pós-ociosidade de `400 ms`:

| Carga de trabalho no Jetson AGX Thor (`measured_j` por shunt de módulo `TI INA3221`) | Atos | Deriva ociosa pré/pós (`Falsifier 6 <= 5.0%`) | `measured_j` bruto do módulo por ato | `measured_j` dinâmico líquido do módulo por ato | `measured_j` de janela bruta na portadora `TI INA238` (separado) |
|---|---|---|---|---|---|
| Consulta única em `G0` (`150,000` lotes de `1,000` = `150M` consultas) | `150,000,000` | `0.21%` (`PASS`) | `0.164 uJ` (`163.87 nJ`) | `0.00917 uJ` (`9.17 nJ`) | `34.78 J` (`1.193 s`) |
| Compilação soberana de 4 artefatos (`ARM64` + `x86-64` + `RV64IM` + `ELF64`) | `20,000` | `3.04%` (`PASS`) | `1,102.81 uJ` (`1.103 mJ`) | `59.84 uJ` | `31.62 J` (`1.061 s`) |
| Síntese fria de grafo de chamadas multifunção `RepoFormJepa` | `25` | `0.00%` (`PASS`) | `3,618,674 uJ` (`3.619 J`) | `357,259 uJ` (`0.357 J`) | `125.15 J` (`4.188 s`) |
| Certificação de gêmeo de atuador a `500 Hz` em malha fechada (`hil::certify`) | `25` | `0.88%` (`PASS`) | `3,817,783 uJ` (`3.818 J`) | `360,995 uJ` (`0.361 J`) | `131.75 J` (`4.370 s`) |

Uma vez que uma especificação multifunção é sintetizada e admitida (`0.357 J` em `measured_j` dinâmico líquido), atender acertos subsequentes a partir de `G0` (`9.17 nJ` em `measured_j` dinâmico líquido) reduz a energia dinâmica do módulo no Jetson AGX Thor em **`38.9M x`** (`22.1M x` na energia bruta do módulo).

<div id="6-closed-loop-500-hz-mujoco-401-actuator-verification" class="anchor-alias" aria-hidden="true"></div>

## 6. Verificação de atuador em malha fechada a `500 Hz` no MuJoCo `4.0.1`

Para testar se controladores discretos sintetizados pelo `FormJEPA` satisfazem envelopes de segurança física sob dinâmica realista de contato de corpos rígidos, `src/hil_mujoco.rs` e `assets/mujoco/rce_actuator_cell/model.xml` acoplam o `HierFormJepa` ao MuJoCo `4.0.1`:

1. **Controlador sintetizado e porta de gêmeo.** O `HierFormJepa` sintetiza um controlador de trilho proporcional-derivativo verificado por reprodução e `EARS` (`32` unidades em `err_mm = 10, vel_term = 2`; `0` na origem), que primeiro passa em `hil::certify` ao longo de `4` episódios perturbados no gêmeo determinístico `Plant2`.
2. **Desdobramento em malha fechada a `500 Hz` no MuJoCo `4.0.1`.** `scripts/mujoco_hil_verify.py` compila `rce_actuator_cell/model.xml` (carro prismático de trilho de `0.5 kg` em curso `[-0.23 m, +0.23 m]` com batentes mecânicos de fim de curso e uma almofada de contato complacente de `8.0 cm^2`) via `mujoco.MjSpec` com `timestep = 0.002 s` (`500 Hz`, `mjINT_IMPLICITFAST`) e executa `750` passos de controle em malha fechada (`1.5 s`) a partir de `4` perturbações de estado inicial:
   - `x0 = -0.15 m, v0 = 0.00 m/s` -> `x_final = +0.000468 m`, força de pico `6.00 N`, pressão de pico `7,500 Pa`,
   - `x0 = +0.18 m, v0 = -0.05 m/s` -> `x_final = -0.000462 m`, força de pico `6.90 N`, pressão de pico `8,625 Pa`,
   - `x0 = -0.08 m, v0 = +0.10 m/s` -> `x_final = +0.000481 m`, força de pico `2.60 N`, pressão de pico `3,250 Pa`,
   - `x0 = +0.12 m, v0 = 0.00 m/s` -> `x_final = -0.000475 m`, força de pico `4.80 N`, pressão de pico `6,000 Pa`.
3. **Limites colaborativos de força/pressão, identificação real-para-simulação e registro de conformidade.** Em todos os `4 / 4` episódios, o deslocamento do carro permanece estritamente dentro de `[-0.23 m, +0.23 m]`, a força de pico (`6.90 N`) permanece `20.3x` abaixo do limiar de referência quase-estático `ISO/TS 15066` de `140 N`, e a pressão de pico de contato (`8,625 Pa`) permanece `23.2x` abaixo do limiar de referência de `200 kPa`. A passagem do prefixo registrado de posição e controle do MuJoCo para `twin::identify2` recupera o passo de tempo verdadeiro da planta `dt = 0.002 s` (`500 Hz`) dentre as hipóteses candidatas `{0.002 s, 0.010 s, 0.020 s}`, e `TrustLayer::module_a_file` emite um dossiê técnico encadeado por hash de controle interno de produção Módulo A conforme `EU 2023/1230` (prefixo `trace_sha256` `3b58d670b47e11fd`).

<div id="7-scope-limits-and-open-frontiers" class="anchor-alias" aria-hidden="true"></div>

## 7. Limites de escopo e fronteiras em aberto

Cada afirmação neste estudo é delimitada pelo escopo de seu arcabouço de testes:

- **Amplitude dos regimes algorítmicos.** `HierFormJepa` e `RepoFormJepa` operam sobre programas `Stmt` de inteiros/ponto fixo e grafos de chamadas com `5` funções auxiliares (`480` pares de treinamento federado, `96` especificações reservadas de procedimento único, `35` módulos multifunção). Escalar para grandes repositórios que manipulam heap com despacho de traits, concorrência assíncrona e janelas de contexto de milhões de tokens exige acoplar o `FormJEPA` a proponentes externos de fronteira atrás da mesma porta de reprodução.
- **Ambiente explícito `CapSandbox` vs efeitos colaterais de SO ao vivo.** O fechamento em processo de `1,280 / 1,280` (`100.0%`) da biblioteca padrão avalia `rand.det.from_entropy` contra sementes determinísticas de capacidade em `CapSandbox::deterministic_fixture()` enquanto recusa chamadas não privilegiadas a `Cap[Entropy]` (`1,279 / 1,280`); efeitos reais em soquetes de rede e periféricos de hardware permanecem controlados por tokens de capacidade do host.
- **Hardware robótico físico e certificação por terceiros.** Embora os barramentos de computação `TI INA3221` / `TI INA238` do Jetson AGX Thor agora tragam recibos `measured_j` verificados pelo `Falsifier 6`, o MuJoCo `4.0.1` fornece dinâmica de atuadores por simulação na malha (`SiL`) de corpos rígidos (`measured_j` em estágios físicos de motores robóticos permanece não atribuído); hardware robótico físico na malha (`HiL`) com células de carga de força-torque e atestação `Annex III` / `IEC 61508` por organismo notificado permanecem etapas de engenharia em aberto.

<div id="8-references" class="anchor-alias" aria-hidden="true"></div>

<div id="references" class="anchor-alias" aria-hidden="true"></div>

## 8. Referências

<ul data-refs>
<li>Alur, R., Bodik, R., Juniwal, G., Martin, M. M. K., Raghothaman, M., Seshia, S. A., Singh, R., Solar-Lezama, A., Torlak, E., and Udupa, A. (2013). Syntax-guided synthesis. In <i>Formal Methods in Computer-Aided Design (FMCAD)</i>, pages 1 to 8.</li>
<li>Assran, M., Duval, Q., Misra, I., Bojanowski, P., Vincent, P., Rabbat, M., LeCun, Y., and Ballas, N. (2023). Self-supervised learning from images with a joint-embedding predictive architecture. In <i>Proceedings of the IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR)</i>, pages 15619 to 15629.</li>
<li>Bardes, A., Garrido, Q., Ponce, J., Chen, X., Rabbat, M., LeCun, Y., Assran, M., and Ballas, N. (2024). Revisiting feature prediction for learning visual representations from video. <i>Transactions on Machine Learning Research (TMLR)</i>.</li>
<li>Bardes, A., Ponce, J., and LeCun, Y. (2022). VICReg: Variance-invariance-covariance regularization for self-supervised learning. In <i>International Conference on Learning Representations (ICLR)</i>.</li>
<li>Bowers, M., Olausson, T. X., Wong, L., Grand, G., Tenenbaum, J. B., Ellis, K., and Solar-Lezama, A. (2023). Top-down synthesis for library learning. <i>Proceedings of the ACM on Programming Languages</i>, 7(POPL), pages 1182 to 1213.</li>
<li>Ellis, K., Wong, C., Nye, M., Sablé-Meyer, M., Morales, L., Hewitt, L., Cary, L., Solar-Lezama, A., and Tenenbaum, J. B. (2021). DreamCoder: Bootstrapping inductive program synthesis with wake-sleep library learning. In <i>Proceedings of the 42nd ACM SIGPLAN International Conference on Programming Language Design and Implementation (PLDI)</i>, pages 835 to 850.</li>
<li>Grill, J.-B., Strub, F., Altché, F., Tallec, C., Richemond, P. H., Buchatskaya, E., Doersch, C., Pires, B. A., Guo, Z. D., Azar, M. G., Piot, B., Kavukcuoglu, K., Munos, R., and Valko, M. (2020). Bootstrap your own latent: A new approach to self-supervised learning. In <i>Advances in Neural Information Processing Systems (NeurIPS)</i>, volume 33, pages 21271 to 21284.</li>
<li>ISO/TS 15066 (2016). <i>Robots and robotic devices: Collaborative robots</i>. International Organization for Standardization, Geneva.</li>
<li>LeCun, Y. (2022). A path towards autonomous machine intelligence. OpenReview preprint.</li>
<li>McMahan, B., Moore, E., Ramage, D., Hampson, S., and y Arcas, B. A. (2017). Communication-efficient learning of deep networks from decentralized data. In <i>Proceedings of the 20th International Conference on Artificial Intelligence and Statistics (AISTATS)</i>, pages 1273 to 1282.</li>
<li>Roy, O. and Vetterli, M. (2007). The effective rank: A measure of effective dimensionality. In <i>15th European Signal Processing Conference (EUSIPCO)</i>, pages 606 to 610.</li>
<li>Solar-Lezama, A., Tancau, L., Bodik, R., Seshia, S., and Saraswat, V. (2006). Combinatorial sketching for finite programs. In <i>Proceedings of the 12th International Conference on Architectural Support for Programming Languages and Operating Systems (ASPLOS)</i>, pages 404 to 415.</li>
<li>Todorov, E., Erez, T., and Tassa, Y. (2012). MuJoCo: A physics engine for model-based control. In <i>IEEE/RSJ International Conference on Intelligent Robots and Systems (IROS)</i>, pages 5026 to 5033.</li>
</ul>
