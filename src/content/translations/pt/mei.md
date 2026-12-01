---
title: "Metabolic Intelligence: Computação Nativa de Orçamento da Etiqueta ao Campus"
deck: "Inteligência computacional projetada para operar dentro de um orçamento fixo de energia, medida em uma etiqueta sensora de cadeia fria e modelada para um centro de dados seguidor da rede elétrica, com cada número rotulado pelo método que o obteve."
lang: "pt"
source: "mei"
complete: true
---

<div id="metabolic-intelligence-budget-native-compute-from-tag-to-campus" class="anchor-alias" aria-hidden="true"></div>

<div id="abstract" class="anchor-alias" aria-hidden="true"></div>

## Resumo

Metabolic Intelligence (inteligência metabólica), ou MEI, é uma inteligência computacional projetada para operar dentro de um orçamento fixo de energia. Este artigo define o conceito, relata resultados de verificação em emulador, folha de dados (datasheet) e projeto assistido por computador (CAD) para uma etiqueta sensora de cadeia fria, e relata um teste em nível de protocolo de um centro de dados que acompanha limites de potência da rede elétrica. Cada número traz o método que o produziu.

**Em palavras simples**

1. Dê a um computador um orçamento fixo de energia e projete-o para oferecer a melhor resposta possível dentro desse orçamento.
2. Uma minúscula etiqueta sensora que verifica o frescor de alimentos pode então funcionar por cerca de oito anos com uma bateria tipo moeda em temperatura ambiente, e sob queda de tensão na cadeia fria uma porta de orçamento assinada recusa sinalizadores de rádio rotineiros para que alertas críticos de segurança continuem passando.
3. Um centro de dados pode reduzir seu consumo de potência quando a rede elétrica solicita, pausando ou reduzindo o trabalho, sem fornecer respostas erradas.

<div id="1-introduction" class="anchor-alias" aria-hidden="true"></div>

## 1. Introdução

Um sistema de computação normalmente trata a energia como um custo reportado após o trabalho. Aqui a energia é uma condição declarada antes do trabalho: um orçamento $B$, em joules (J) para uma tarefa ou em watts (W) para uma carga sustentada. A questão de projeto é quais respostas podem ser obtidas dentro de $B$, e como obtê-las com a menor energia.

Três resultados estabelecidos definem o enquadramento.

- **Landauer (1961).** Apagar um bit à temperatura $T$ dissipa pelo menos $k_B T \ln 2$, com $k_B = 1.380649 \times 10^{-23}$ J/K. Em $T = 300$ K isso equivale a $2.87 \times 10^{-21}$ J.
- **Horowitz (2014).** Operações CMOS práticas custam muitas ordens de grandeza a mais: cerca de 0.9 pJ para uma adição de ponto flutuante de 32 bits e cerca de 640 pJ para uma leitura de DRAM de 32 bits em 45 nm. A movimentação de dados, e não a aritmética, domina.
- **Howard (1966).** O valor da informação (VoI) de uma observação é o ganho esperado no retorno de uma decisão ao realizá-la antes de decidir, menos o seu custo. Uma observação com VoI ≤ 0 não vale a pena ser feita.

Juntos, esses resultados indicam que a energia por resposta tem um piso físico muito abaixo da prática atual, que a maior parte dessa diferença provém da movimentação de dados e que uma observação ou computação só vale os seus joules quando pode alterar uma decisão.

O artigo estuda duas escalas.

| Escala | Unidade de orçamento | Controles | Resultado medido |
|---|---|---|---|
| Etiqueta sensora | µW sustentados; nJ a mJ por evento | Ciclo de trabalho do aquecedor, repouso da MCU, saída antecipada do classificador, porta de orçamento de rádio em duas fases | Vida útil da bateria; acurácia sob aprendizado sequencial; sobrevivência de alertas na cadeia fria |
| Centro de dados (100 MW, limitado pela rede) | Limite de importação em MW | Pausa, velocidade, escolha de modelo, esforço, bateria, descarte de carga | Minutos acima do limite; parcela de requisições interativas atendidas |

<div id="2-definitions" class="anchor-alias" aria-hidden="true"></div>

## 2. Definições

| Termo | Definição |
|---|---|
| Orçamento $B$ | A energia (J) ou potência (W) disponível para uma tarefa ou instalação, fixada antes do trabalho. |
| Utilidade $U(a)$ | Uma pontuação declarada da resposta $a$: acurácia, um teste de completude ou uma requisição atendida. |
| Predicado de completude $C(z)$ | Um teste explícito que mapeia um estado de tarefa $z$ para 0 ou 1. A tarefa está completa quando $C(z) = 1$. |
| Mecanismo de obtenção $m$ | Como uma entrada para uma decisão é adquirida: Consulta (ler um valor armazenado), Fórmula (avaliar uma forma fechada), Solucionador (executar uma busca ou otimizador), Modelo (executar um modelo aprendido), Palpite (usar uma distribuição a priori). |
| Classificador de ligação | Uma unidade de reconhecimento com um sítio de ligação (um molde sobre características de entrada), uma abundância (um peso aprendido), uma chave de contexto que controla quais unidades estão ativas, um expoente de Hill para resposta cooperativa e um custo contabilizado por verificação de ligação. As tabelas usam o rótulo curto "enzima". Uma variante em nível de bits não utiliza multiplicações. |
| Cronograma metabólico | Um ciclo de trabalho para sensoriamento e aquecimento que atende a um objetivo de monitoramento com potência média mínima. |
| Serviço seguidor da rede | Um programa de controle que recebe sinais da rede elétrica e aplica controles ordenados para que a importação da instalação permaneça abaixo do limite. |

**Classes de evidência.** Cada número neste artigo traz um destes rótulos.

| Rótulo | Significado | O que pode sustentar |
|---|---|---|
| protocolo real | Mensagens trocadas com um servidor ou broker real | Interoperabilidade, não watts |
| medido em emulador | Contagens de instruções do binário compilado executado sob um emulador | Custo relativo, não joules na placa |
| folha de dados | Tabelas elétricas do fabricante | Entradas para um modelo de cronograma |
| verificado em CAD | Automação programática de projeto eletrônico, verificação de regras de projeto, geometria sólida e simulação eletrotérmica | Prontidão para fabricação e redução de capacidade modelada, não `measured_j` de bancada |
| contador de host (`reported_j`) | Variação do registrador de energia de encapsulamento (Linux Running Average Power Limit, RAPL) na estação de trabalho de construção CAD | Relato de computação do host no pipeline de construção, não joules na placa da etiqueta |
| modelo de kernel medido | Vazão de kernels de GPU medidos combinada com potência publicada | Estimativas de energia por resposta com faixas |
| consultado | Medianas publicadas (por exemplo, tokens atendidos por segundo) | Linhas de base |
| cálculo | Álgebra a partir de entradas declaradas | Consequências das entradas |
| modelo de planta | Um simulador do comportamento elétrico e térmico da instalação | Comparações de cenários sob premissas declaradas |

Nenhum valor neste artigo é leitura de um medidor externo de energia em uma etiqueta fabricada ou em um rack de GPUs. O sinalizador de página `board_metered` é falso (`false`), e `measured_j` permanece ausente (`null`) em todo o texto.

<div id="3-the-obtain-cost-jmq" class="anchor-alias" aria-hidden="true"></div>

## 3. O custo de obtenção $J(m \mid q)$

Uma decisão $y$ depende de uma grandeza de entrada $q$. O mecanismo $m$ obtém $q$ com energia $E_m$ (J), um desvio padrão $\sigma_m$ em unidades relativas, uma taxa de envelhecimento $\kappa_q$ (variância relativa por segundo) e uma idade $t$ (s). Seja $S_q = \partial \ln y / \partial \ln q$ a elasticidade da decisão em relação à entrada, e seja $\lambda$ (J) a energia em jogo na decisão. Em segunda ordem, a perda esperada decorrente de um erro de entrada de variância relativa $v$ é $\tfrac{1}{2}\lambda S_q^2 v$. O custo de obtenção é a energia somada a essa perda:

$$
J(m \mid q) = E_m + \tfrac{1}{2}\,\lambda\, S_q^2\, \mathrm{var}_m(t), \qquad \mathrm{var}_m(t) = (\sigma_m^2 + \kappa_q t)\,(1 + 3 p_m),
$$

e o mecanismo escolhido é $m^* = \arg\min_m J(m \mid q)$. O fator $(1 + 3p_m)$ infla a variância pela probabilidade $p_m$ de que o mecanismo seja aplicado fora de sua faixa de validade; o coeficiente 3 é uma escolha de modelagem, declarada como tal. $S_q$ é calculado por diferenças centrais sobre a função de decisão, e não assumido.

**Lema A (dominância).** Se $m_1$ e $m_2$ obtêm o mesmo $q$ com $E_{m_1} < E_{m_2}$ e $\mathrm{var}_{m_1} \le \mathrm{var}_{m_2}$, então $J(m_1 \mid q) < J(m_2 \mid q)$ para todo $\lambda, S_q \ge 0$. *Demonstração:* ambos os termos são fracamente menores para $m_1$, sendo o primeiro estritamente menor. Assim, uma consulta em tabela supera um cálculo do mesmo valor, e uma forma fechada supera um modelo aprendido do mesmo valor.

**Lema B (precisão a adquirir).** Igualando o termo de perda a um custo excedente tolerado $\varepsilon$ (J), obtém-se $\tfrac{1}{2}\lambda S_q^2 \sigma^2 = \varepsilon$, logo $\sigma^* = \sqrt{2\varepsilon / (\lambda S_q^2)}$. Uma precisão mais fina que $\sigma^*$ custa energia sem reduzir a perda abaixo de $\varepsilon$.

**Lema C (intervalo de atualização).** Considerando apenas o envelhecimento, a perda cresce como $\tfrac{1}{2}\lambda S_q^2 \kappa_q t$ (J). Atualizar quando essa perda iguala o custo $E$ de uma nova leitura fornece $t^* = 2E / (\lambda S_q^2 \kappa_q)$ (s). O intervalo de amostragem de um sensor e o tempo de vida de um cache são a mesma grandeza em diferentes valores de $\lambda$.

O estimador de $J$ deve ele próprio ser barato: é avaliado por Consulta ou Fórmula com um teto fixo de energia e, quando o teto é atingido, utiliza-se o mecanismo padrão.

<div id="4-sensor-tag" class="anchor-alias" aria-hidden="true"></div>

## 4. Etiqueta sensora

<div id="41-classifier-cost" class="anchor-alias" aria-hidden="true"></div>

### 4.1 Custo do classificador

Contagens de instruções por decisão em um Arm Cortex-M4 com 12 características de entrada (medido em emulador):

| Classificador | Instruções por decisão |
|---|---|
| Classificadores de ligação com índice de família e saída antecipada | 1,723 |
| Perceptron multicamadas (MLP) int8 | 2,451 |
| Classificadores de ligação, primeira versão sem saída antecipada | 6,948 |

**Energia por decisão (cálculo).** A folha de dados do STM32U3 indica 15.5 µA/MHz a 3.3 V, de modo que um ciclo de clock custa $15.5 \times 10^{-6}\,\text{A} \times 3.3\,\text{V} / 10^6\,\text{Hz} = 51$ pJ. A cerca de uma instrução por ciclo, 1,723 instruções custam aproximadamente $1{,}800 \times 51\,\text{pJ} \approx 92$ nJ.

<div id="42-accuracy" class="anchor-alias" aria-hidden="true"></div>

### 4.2 Acurácia

| Teste | Resultado | Evidência |
|---|---|---|
| Mesmas características simuladas, 3 sementes | Classificadores de ligação 82.9 / 86.9 / 88.7%; MLP 82.2 / 78.0 / 87.4% | Protocolo real sobre características simuladas |
| Fim de vida (dias 90 a 180) com características invariantes à deriva | LDA 94.9%, MLP 93.4%, classificadores de ligação 90.0% (80.8% sem essas características), máquina de Tsetlin 89.1% | Simulação |
| SmellNet, 50 alimentos aprendidos em 5 grupos, sem revisitar grupos anteriores | Classificadores de ligação 77.7%; MLP sem repetição ou regularização 18.4% | Conjunto de dados público |
| SmellNet entre dias | MLP 85.5%; classificadores de ligação 79.8% (o mesmo no Cortex-M4) | Conjunto de dados público |

Os 18.4% do MLP representam o piso de esquecimento catastrófico, não uma linha de base de aprendizado contínuo. A comparação justa executa consolidação elástica de pesos (Kirkpatrick et al., 2017), repetição de experiências com um pequeno buffer (Rolnick et al., 2019) e iCaRL (Rebuffi et al., 2017) sob o mesmo orçamento de memória e energia, avaliados quanto à acurácia retida e à energia por inferência segundo as regras do MLPerf Tiny (Banbury et al., 2021). Essa comparação está especificada e ainda não foi executada. No SmellNet entre dias, o MLP é mais acurado. Características invariantes à deriva acrescentam de 9 a 11 pontos de acurácia em fim de vida aos classificadores de ligação, classificadores de ligação em nível de bits e máquinas de Tsetlin. Um conjunto de dados de deterioração de frango (Anwar e Anwar, 2025) foi utilizado internamente; por não possuir licença para publicação, nenhum resultado dele aparece aqui.

<div id="43-power-budget-and-battery-life" class="anchor-alias" aria-hidden="true"></div>

### 4.3 Orçamento de potência e vida útil da bateria

Uma leitura de um sensor de gás de óxido metálico custa de 0.5 a 27 mJ dependendo do componente (folhas de dados). O cronograma realiza cerca de 9.6 leituras por dia.

| Termo | Potência média | Evidência |
|---|---|---|
| Aquecedor (Bosch BME690) | 3.0 µW | Folha de dados e modelo de cronograma |
| Repouso da MCU (ST STM32U3) | 6.9 µW | Folha de dados |
| Total | 9.9 µW | Soma |
| Mesma etiqueta com repouso do Nordic nRF54L15 | 5.1 µW | Folha de dados |

**Verificação do termo do aquecedor.** $3.0\,\mu\text{W} \times 86{,}400\,\text{s/day} / 9.6\,\text{readings/day} = 27$ mJ por leitura, o extremo superior da faixa da folha de dados. A classificação a 92 nJ × 9.6 por dia tem média de $1.0 \times 10^{-11}$ W, desprezível. Nesse cronograma, a corrente de repouso, e não o aquecimento ou a classificação, constitui o maior termo, de modo que a MCU é escolhida pela corrente de repouso.

**Vida útil da bateria (cálculo).** Uma célula CR2032 armazena cerca de 235 mAh até 2.0 V a 21 °C em 3.0 V nominais (folha de dados da Energizer), logo $0.235\,\text{A·h} \times 3600\,\text{s/h} \times 3.0\,\text{V} = 2.54$ kJ. A etiqueta consome $9.9 \times 10^{-6}\,\text{W} \times 3.156 \times 10^7\,\text{s/yr} = 312$ J por ano, de modo que a vida útil é $2540 / 312 = 8.1$ anos sem autodescarga e cerca de 7.5 anos com 1% de autodescarga ao ano. Células tipo moeda de lítio entregam menos carga abaixo de 21 °C; a Seção 4.4 modela essa queda eletrotérmica em $-20\text{ °C}$, $+4\text{ °C}$ e $+25\text{ °C}$ e controla as transmissões de rádio em função dela, enquanto a descarga física em bancada sob temperatura de cadeia fria permanece uma medição ainda por realizar. A média de 3.0 µW do aquecedor implica um ciclo de trabalho muito baixo para um sensor que drena miliwatts quando ligado. Verificar se a resposta de sensoriamento se mantém nesse ciclo de trabalho também é uma medição ainda por realizar.

<div id="44-reference-hardware-cold-chain-derating-and-cryptographic-budget-receipts" class="anchor-alias" aria-hidden="true"></div>

### 4.4 Hardware de referência, redução de capacidade na cadeia fria e recibos criptográficos de orçamento

Para verificar que a arquitetura da etiqueta fecha elétrica e mecanicamente e sob o aumento de impedância da célula tipo moeda em baixa temperatura, este estudo gera programaticamente um pacote aberto de referência (`MEI-JCP-Tag-v1`) por meio do `openie-cad` (`cad-eda`, `cad-router`, `cad-kernel`, `cad-sim`, `cad-mfg`, `cad-interop` e `cad-joules`) acoplado ao Joule Context Protocol (`JCP`, especificação preliminar `JCR-1`) e ao reticulado de proveniência System-and-Task-Boundary Input/Output (`SATB-IO`) (`jcp-satb-cad-spine`). A placa é um pacote de fabricação exportado, ainda não montado fisicamente em bancada (`board_metered: false`, `measured_j: null`).

![Leiaute de PCB roteada de 2 camadas da MEI-JCP-Tag-v1](/figures/mei/mei-jcp-tag-pcb.svg)

**Placa de circuito impresso (PCB) de 2 camadas e invólucro 3D (`cad-verified`).** A placa `MEI-JCP-Tag-v1` mede $32.0\text{ mm} \times 24.0\text{ mm}$ em FR-4 de 2 camadas de 1.6 mm (trilhas de sinal de `0.18 mm`, vias passantes metalizadas de `0.30 mm / 0.56 mm`). Dez componentes realizam o sensoriamento, a contabilização em linha de barramento e o laço de armazenamento de recibos encadeados por hash:

1. `U1` (`STM32WBA52CGU`): microcontrolador de ultrabaixa potência e porta de rádio Bluetooth Low Energy de longo alcance em `F.Cu`.
2. `U2` (`INA238AIDR`) + `R_SHUNT` (`100 mΩ`, `0.1%`, `25 ppm/°C`): monitor de shunt de 16 bits via circuito interintegrado (`I2C`) sobre a alimentação bruta da `CR2032` (`VBAT_RAW` para `VDD_SYS`) com pino de alerta de hardware `JCP_ALERT`.
3. `U3` (`MB85RS256B`): memória de acesso aleatório ferroelétrica (`FRAM`) de 256 kilobits via interface periférica serial (`SPI`) que armazena o anel de recibos `JCR-1` encadeados por hash através de quedas parciais de tensão (brownouts).
4. `RT1` + `R_BIAS` (divisor com termistor de coeficiente de temperatura negativo, `NTC`, de `10 kΩ`), `C1` (`100 nF`), `C2` (`1 µF`), `J1` (conector de 5 pinos de depuração por fio serial e receptor-transmissor assíncrono universal para despejo de recibos) e `BT1` (suporte `Keystone 3034` para `CR2032` em `B.Cu`).

O `cad-router` decompõe todas as 14 redes em 32 conexões de Steiner e roteia 100.0% (`135` segmentos de cobre totalizando `280.23 mm`, `14` vias). A Verificação de Regras de Projeto (`DRC`) e a certificação do `cad-eda` passam com **0 erros e 0 avisos (`CERTIFIED`)**, verificadas em ida e volta por importação/exportação `.kicad_pcb` juntamente com arquivos Gerber RS-274X, Excellon `.drl`, lista de materiais (`bom.csv`) e posicionamento de componentes (`cpl.csv`). No `cad-kernel`, o invólucro ventilado de encaixe rápido (`36.0 mm × 28.0 mm × 7.5 mm` na carcaça principal, extensão total em X de `41.5 mm` com olhal de fixação de cordão de `Ø4.0 mm`, fenda de fluxo de ar convectivo sobre `RT1` e quatro espaçadores internos) é avaliado como um sólido fechado de Representação por Fronteira (`B-Rep`) orientado para fora com volume de `2,702.12 mm³` (`2.837 g` em acrilonitrila butadieno estireno, `ABS`), exportado para ISO-10303 `STEP` (`174,694 B`) e `STL` binário (`852` triângulos).

**Eletroquímica da `CR2032` na cadeia fria e porta `JCP` de duas fases em `10,000` despertares (`cad-verified`, `est_j`).** A avaliação de `cad-sim::battery` em um modelo calibrado de `CR2032` (`3.0 V`, `225 mAh` = `2,430 J` nominais, $R_{\text{int}}(50\%\text{ SOC}, 25\text{ °C}) = 12.0\ \Omega$, expoente de Peukert $1.12$) quantifica por que etiquetas de cadeia fria falham quando rajadas rotineiras de rádio não têm orçamento controlado:

| $T$ ambiente | $R_{\text{int}}$ a 50% SOC (`cad-sim`) | Tensão nos terminais em TX de 12 mA (50% SOC) | Energia utilizável até 2.00 V a 12 mA (`est_j`) | Sinalizadores rotineiros em `10,000` despertares (`permitidos / recusados`) | Alertas críticos de segurança (`permitidos / tentativas`) | Recibos `JCR-1` verificados |
|---|---|---|---|---|---|---|
| $+25\text{ °C}$ | $12.00\ \Omega$ | $2.669\text{ V}$ (queda de $144.0\text{ mV}$) | $2{,}193.12\text{ J}$ ($90.25\%$) | $500 / 0$ | $40 / 40$ ($100.0\%$) | $1{,}080$ |
| $+4\text{ °C}$ | $25.72\ \Omega$ | $2.504\text{ V}$ (queda de $308.7\text{ mV}$) | $2{,}059.23\text{ J}$ ($84.74\%$) | $430 / 70$ | $40 / 40$ ($100.0\%$) | $1{,}010$ |
| $-20\text{ °C}$ | $71.78\ \Omega$ | $1.951\text{ V}$ (queda de $861.3\text{ mV}$) | $0.00\text{ J}$ (pulso sem buffer $< 2.00\text{ V}$) | $10 / 490$ | $40 / 40$ ($100.0\%$) | $590$ |

Em $-20\text{ °C}$, o crescimento de impedância de Arrhenius eleva $R_{\text{int}}$ em quase seis vezes ($71.78\ \Omega$ a 50% de estado de carga), puxando uma rajada de rádio sem buffer de $12\text{ mA}$ para $1.951\text{ V}$ (abaixo do limiar de queda de tensão de $2.00\text{ V}$). O particionamento da concessão de missão via `jcp_grant::shard` em uma concessão-filha atenuada para sinalizadores rotineiros e uma concessão-filha isolada de $35\text{ mJ}$ para excursões de segurança (aplicada antes de cada transmissão via `jcp_runtime::Runtime::hold_chained` e liquidada em seguida via `settle_chained`) recusa deterministicamente $490$ de $500$ sinalizadores rotineiros não essenciais sob redução de capacidade a $-20\text{ °C}$, preservando ao mesmo tempo **40 de 40 (100.0%)** alertas críticos de segurança por excursão térmica ao longo de todos os $10{,}000$ despertares. Todas as execuções passam na verificação Ed25519 `COSE_Sign1` (`jcp_receipt::verify_log`) e na reconstrução de livro-razão pós-falha (`jcp_receipt::replay_ledger`).

![Reticulado unificado de proveniência SATB-IO, openie-cad e JCP JCR-1 e espinha dorsal de recibos](/figures/mei/jcp-satb-cad-spine.svg)

**Semirreticulado de encontro de proveniência e contabilização no pipeline de construção (`reported_j` vs `est_j`).** Ao longo da construção de 7 estágios do `openie-cad` em uma estação de trabalho Linux de 32 núcleos (tempo de parede de `6.93 s`), `jcp-satb-cad-spine` impõe um semirreticulado monótono de encontro sobre `280 × 280 = 78,400` pares testados `(fronteira SATB × atribuição × mecanismo)` (`0` promoções silenciosas de proveniência ou cobertura de barramento), o Falsificador 6 do `SATB` (deriva de linha de base ociosa pré/pós `> 5.00%` omite `satb_derived_marginal_uj` do núcleo assinado em Representação Binária Concisa de Objetos determinística canônica, `det-CBOR`, preservando `satb_raw_counter_uj`), e o Passo 7 do `SATB` (`|sum(phases) - window| <= 1 µJ`, resíduo observado de `0 µJ`). O `RAPL` do host Linux (`package-0`) registrou `380.20 J` (`reported_j`, `HwShunt` `Partial` opaco do fabricante) ao lado de `242.07 J` de `est_j` analítico (`45.15 J` de estimativa de energia incorporada nos materiais FR-4 + ABS, `14.50 J` de estimativa em lote de montagem em superfície e `182.42 J` de estimativa analítica de computação), selados em `8` recibos `JCR-1` verificados (`head = d5b3827b...01b2cd`), enquanto o `measured_j` físico da etiqueta permanece `null`.

<div id="5-data-center-energy-per-answer" class="anchor-alias" aria-hidden="true"></div>

## 5. Energia por resposta no centro de dados

**Método.** Energia por resposta (Wh) = tokens de saída × potência por GPU (kW) ÷ tokens de saída por segundo por GPU ÷ 3600. A vazão provém do NVIDIA AI Configurator 0.12.0 (kernels de GPU medidos, SGLang, NVFP4). A potência por GPU é a vazão publicada por chip dividida pela vazão publicada por MW (InferenceX): GB300 2.12 kW, B300 1.90 kW, B200 1.71 kW, Vera Rubin 3.30 kW, MI355X 2.09 kW. As velocidades atendidas por usuário são medianas da Artificial Analysis: DeepSeek V4 Pro 79 tokens/s, V4 Flash 125, Qwen3-VL 48.5.

| Carga de trabalho (GB300) | Energia por resposta | Evidência |
|---|---|---|
| Chat, DeepSeek V4 Pro (2k tokens de entrada, 500 de saída) | 0.32 Wh a 50 tokens/s/usuário; 0.92 a 79; 4.57 a 159 | Modelo de kernel medido |
| O mesmo, estimativa fundida | 0.20 Wh (percentil 10 a 90 de 0.04 a 0.68) | Modelo e consultado |
| Chat, V4 Flash | 49 mWh a 50 tokens/s/usuário; 180 mWh a 159 | Modelo de kernel medido |
| Turno de agente, V4 Flash (32k de entrada, 28k em cache, 1k de saída) | 0.16 Wh a 96 tokens/s/usuário | Modelo de kernel medido |
| Clipe de vídeo, 8 s em 720p (Wan 2.2) | 390 Wh | Modelo |

A energia por resposta cresce acentuadamente com a velocidade por usuário porque uma maior velocidade por usuário reduz o lote que cada GPU atende. Ajustar a velocidade do fluxo à velocidade de leitura humana eleva o trabalho por MW em uma estimativa de 1.92× na GB300 (faixa de 1.19 a 2.93) e de 2.0× na Vera Rubin (faixa de 1.2 a 3.4). Encaminhar a maior parte do chat para o modelo menor somado ao ajuste de velocidade resulta em uma estimativa de 2.3 a 4.4×. A decodificação especulativa com comprimento médio de aceitação modelado de 2.8 reduz a energia por token de saída em cerca de 1.55×, após o que o ajuste de velocidade acrescenta apenas de 1.4 a 1.8×. Estas são estimativas com faixas; a medição que mais as estreitaria é um dia de energia medida em um conjunto de GPUs.

<div id="6-grid-following-data-center" class="anchor-alias" aria-hidden="true"></div>

## 6. Centro de dados seguidor da rede elétrica

<div id="61-controls-and-their-order" class="anchor-alias" aria-hidden="true"></div>

### 6.1 Controles e sua ordem

Quando a rede solicita um corte, atua-se sobre o trabalho adiável em uma ordem fixa: pausar trabalho adiável, reduzir a velocidade por usuário, encaminhar para um modelo menor, reduzir o esforço de raciocínio, descarregar a bateria, descartar carga. Trabalho interativo e certificado é executado até a conclusão ou recusado; não é degradado. Um contrato declara invariantes (por exemplo, `never_lower_precision`, `max_deferral`), e o descarte de carga só é utilizado fora deles. Encaminhar para um modelo menor altera qual modelo responde ao trabalho adiável; não se assume que isso seja isento de perda de qualidade (o V4 Flash fica atrás do V4 Pro em cerca de 1.5 ponto no GPQA).

<div id="62-system" class="anchor-alias" aria-hidden="true"></div>

### 6.2 Sistema

- **Entrada da rede:** um cliente OpenADR 3.1 (OAuth2, sondagem periódica, relatórios de demanda) testado contra o servidor de código aberto openleadr-rs. Protocolo real.
- **Retaguarda:** um cliente DSX Flex sobre MQTT com CloudEvents e assinaturas JWS ES256, testado contra um broker e esquemas reais. Protocolo real.
- **Controles:** orçamentos de potência de GPU no planejador Dynamo, um gateway que limita requisições em voo e define níveis de encaminhamento, esforço e velocidade, pausa de trabalhos, repouso de nós via Redfish, conversor de bateria.
- **Aprendizado:** curvas de velocidade por conjunto de recursos por mínimos quadrados recursivos; uma correção de viés no modelo de potência (aprendeu +5 MW em um dia quente).
- **Planta:** um modelo de uma instalação GB300 de 100 MW. Modelo de planta.

<div id="63-results" class="anchor-alias" aria-hidden="true"></div>

### 6.3 Resultados

| Cenário | Minutos acima do limite | Interativo atendido | Observação |
|---|---|---|---|
| A a C: corte de 60/70%, com aviso prévio, pré-alimentação ou sem aviso | 0 | 100% | O aviso prévio economiza principalmente bateria |
| D: corte de 90/95%, instalação rápida (159 tokens/s/usuário) | 0 | 100% | Todo o chat de conhecimento reencaminhado; esforço baixo |
| E: corte de 90/95% sem repouso de nós | 96 | 1% | Apenas as GPUs ociosas já excedem o limite de 10 MW |
| L a M: velocidades consultadas, cortes de 60/70% e 90/95% | 0 | 100% / 52.6% | Velocidade já baixa não pode ser reduzida ainda mais |
| N: sem aviso, sem bateria, resposta em 10 min | 7.5 | 99.8% | Abaixo do limite em 225 s |
| O: corte de 60% por 10 h | 0 | 100% | Prazos mantidos |
| P: novo limite a cada 5 min por 3 h | 0 | 98.8% | |
| Q: rampa de recuperação limitada a 2 MW/min | 0 | 100% | Subida máxima de 2.9 MW/min contra 29 a 47 sem limite |
| R: corte de 90% por 10 h | 0 | 13% | Prazos de vídeo têm prioridade por política |

Em todas as execuções nenhuma chamada de controle falhou, o servidor aceitou todos os relatórios OpenADR e nenhuma mensagem DSX foi rejeitada. Com o repouso de nós disponível, o tempo acima do limite foi zero em todos os cenários. O custo de manter o limite é medido como disponibilidade: a parcela interativa atendida cai para 52.6%, 13% e 1% nos cenários M, R e E. O trabalho recusado e o trabalho adiado são contabilizados, não ocultados.

**Lema D (o repouso é necessário em cortes profundos).** Se a importação em ociosidade $P_{\text{idle}}$ excede o limite $P_{\text{cap}}$, nenhuma combinação de controles de velocidade, encaminhamento ou esforço que mantenha os nós energizados atende ao limite, pois esses controles atuam apenas sobre a potência acima da ociosidade. O Cenário E é a instância disso: limite de cerca de 10 MW, importação em ociosidade acima dele, 96 minutos acima do limite.

<div id="64-the-stop-rule" class="anchor-alias" aria-hidden="true"></div>

### 6.4 A regra de parada

Quando $C(z) = 1$ e trabalho adicional tem VoI ≤ 0, mais energia não compra nada em relação ao objetivo declarado. O sistema aplica essa parada em quatro pontos: não executar um modelo quando Consulta ou Fórmula fecha a entrada; não transmitir mais rápido do que um humano lê quando o consumidor é um humano; pausar ou descartar carga quando o limite de importação restringe a operação, na ordem da menor perda de serviço por MW; omitir um pulso do aquecedor quando a mudança esperada na leitura está abaixo do limiar e o orçamento de bateria restringe a operação.

<div id="7-related-work" class="anchor-alias" aria-hidden="true"></div>

## 7. Trabalhos relacionados

**Modelos baseados em energia e associativos.** Hopfield (1982) formulou a memória associativa como descida em uma energia. Krotov e Hopfield (2016) elevaram a capacidade com energias de ordem superior (Dense Associative Memory). Ramsauer et al. (2020) mostraram que a atenção softmax é uma atualização moderna de Hopfield. Hoover et al. (2023) construíram camadas de atenção que minimizam uma energia de tokens, e Gladstone et al. (2025) treinaram transformadores que preveem minimizando uma energia aprendida. Bodnia e Hanin (2026) descrevem um modelo de raciocínio pontuado por uma energia sobre rastros. Em todos esses trabalhos, a "energia" é um objetivo escalar, e não joules.

**Modelos de mundo latentes.** LeCun (2022) propôs arquiteturas preditivas de incorporação conjunta. O V-JEPA 2-AC (Assran et al., 2025) planeja um braço robótico a partir de metas em imagem após amplo pré-treinamento em vídeo mais menos de 62 horas de vídeo robótico. A propriedade de ausência de pré-treinamento dos classificadores de ligação na Seção 4 aplica-se apenas àquele caminho; modelos de mundo latentes dependem de amplo pré-treinamento.

**Modelos eficientes de sequência.** Mamba (Gu e Dao, 2023) e Mamba-2 (Dao e Gu, 2024) escalam linearmente no comprimento da sequência com estado de tamanho constante.

**Classificadores de borda.** Máquinas de Tsetlin (Granmo, 2018) aprendem cláusulas proposicionais; um acelerador totalmente digital de 65 nm atinge 8.6 nJ por quadro MNIST (Tunheim et al., 2025). A computação hiperdimensional (Kanerva, 2009) computa sobre vetores aleatórios de alta dimensão.

**Substratos.** O Hala Point da Intel possui 1,152 processadores Loihi 2 e um máximo declarado de 2,600 W (Intel, 2024). Chen et al. (2025) executaram o ALBERT em um chip analógico de computação em memória de 14 nm. Ahmed et al. (2025) executaram ResNet, BERT e um agente de Atari em um processador fotônico. Nenhum valor publicado de energia para sensoriamento neuromórfico de gases foi encontrado.

**Atendimento ciente de energia.** PEARL, OmniRouter (2025) e o encaminhamento ciente de energia de modelos de raciocínio (2026) escolhem qual modelo de linguagem responde. O NVIDIA Dynamo 1.5 adiciona escalonamento ciente de potência, e o DSX Flex (Emerald AI, 2026) oferece flexibilidade da instalação à rede elétrica. O custo de obtenção da Seção 3 difere por escolher entre mecanismos sem modelo antes que qualquer modelo seja executado.

**Preço e energia.** O preço monetário de uma capacidade fixa de inferência caiu acentuadamente (Epoch AI, 2025). Uma queda de preço não reduz a energia física por operação, que Landauer e Horowitz limitam por baixo.

<div id="8-limits" class="anchor-alias" aria-hidden="true"></div>

## 8. Limites

- Nenhum valor provém de um medidor externo de energia em uma etiqueta fisicamente montada ou em um conjunto de GPUs (`board_metered: false`, `measured_j: null`). A potência em regime permanente da etiqueta provém de folha de dados somada a modelo de cronograma; as contagens de instruções são medidas em emulador; a PCB de 2 camadas `MEI-JCP-Tag-v1`, o invólucro 3D e as curvas de impedância da célula tipo moeda em `-20 °C / +4 °C / +25 °C` são exportações de fabricação verificadas em CAD e simulações eletroquímicas (`est_j`), com os contadores `RAPL` de construção no host Linux mantidos estritamente em `reported_j`; a potência do centro de dados é um modelo de planta acionado por protocolos reais.
- Embora a Seção 4.4 modele a queda de impedância de Arrhenius na `CR2032` e verifique em simulação a recusa de rádio `JCP` em `10,000` despertares diante dela, a descarga física em câmara climática de placas `MEI-JCP-Tag-v1` montadas e a resposta do sensor de gás no ciclo de trabalho de aquecedor declarado permanecem medições de bancada ainda por realizar.
- A comparação de aprendizado sequencial utiliza um MLP sem métodos de aprendizado contínuo; a comparação justa está especificada e não foi executada.
- Os valores de energia por resposta são estimativas com faixas do percentil 10 ao 90.
- Nenhuma afirmação é feita quanto à economia de água ou quanto à equivalência com uma instalação sem limite de potência atendendo à mesma carga de trabalho.

<div id="9-conclusion" class="anchor-alias" aria-hidden="true"></div>

## 9. Conclusão

Declarar a energia como um orçamento antes do trabalho transforma diversas escolhas de projeto em cálculos: qual mecanismo obtém uma entrada (Seção 3), com que frequência um sensor amostra (Lema C), quais transmissões de rádio uma etiqueta de cadeia fria admite quando a impedância da célula em baixa temperatura aumenta (Seção 4.4) e quais controles uma instalação aplica sob um limite da rede elétrica (Seção 6). Na etiqueta, o cronograma em temperatura ambiente proporciona cerca de 8 anos em uma célula tipo moeda a 9.9 µW, e o pacote de referência `MEI-JCP-Tag-v1` limpo no DRC (PCB de 2 camadas de `32 mm × 24 mm` + invólucro ventilado de `36 mm × 28 mm × 7.5 mm` + anel de recibos Ed25519 `JCR-1`) verifica em simulação que o particionamento em duas fases `hold` / `settle` preserva 100% dos alertas críticos de segurança por excursão térmica quando a queda de tensão a $-20\text{ °C}$ obriga a recusar sinalizadores rotineiros. Na instalação, controles aplicados em ordem fixa mantiveram a importação abaixo do limite em todos os cenários modelados com repouso de nós, a um custo medido em serviço interativo. As próximas medições exigem um medidor externo de energia: shunts em placas `MEI-JCP-Tag-v1` montadas dentro de uma câmara fria e um dia de energia em um conjunto de GPUs.

<div id="91-november-2026-horizon-h56-hypervisor-alif-dk-e7-quorum-and-post-quantum-receipt-spine--d744028---87b3a52---90fa086" class="anchor-alias" aria-hidden="true"></div>

### 9.1 Hipervisor Horizon `H56` de novembro de 2026, quórum Alif DK-E7 e espinha dorsal pós-quântica de recibos (`@ d744028` / `@ 87b3a52` / `@ 90fa086`)

Marcos de sistemas complementares em [A Busca pelo JouleOS](/products/jouleos/) (`joule-os-sota @ d744028`, `hardware-invariance @ 87b3a52`, `joule-os-tristack @ 90fa086`) e [`open-standards`](/standards/) estendem a espinha dorsal de recibos `JCP` e `JCR-1` utilizada na Seção 4.4:

- **Hipervisor `seL4` Horizon `H56` e quórum ao vivo no Alif Ensemble DK-E7**: Isola `netd`, `signer` e `intentd` em um hipervisor `seL4` de `26-PD` + `3-VM` (`0` linhas de código em Ring-0 de driver/JSON/TLS/Ed25519) sobre `VirtIO 1.2` (`Split` + `Packed` + `IN_ORDER` + `RING_RESET` + `MultiPort`), acoplado a quórum ao vivo em hardware no complexo de 4 CPUs **Alif Ensemble DK-E7**, microNPUs duplas `Ethos-U55` Vela (`CONV+POOL+ADD`) e Ethernet bidirecional `J28 DWMAC`.
- **Portas criptográficas pós-quânticas, `55` provas em Lean `4.36.0` e `JCR-1 v1.2`**: Adiciona portas `FIPS 203 ML-KEM-512`, `ML-DSA-44`, `SLH-DSA-SHA3-128` e `NIST SP 800-232 Ascon` ao lado de `55` teoremas verificados pelo kernel do Lean `4.36.0`, enquanto `open-standards` formaliza as cláusulas `JCP` `C17`, `C21`, `C25` e `C36` (fluxos duráveis de aceitação de emendas, débito exato `u64` de suborçamento marcado, piso de período de atualização de contador de `RAPL 10 ms` e `NVML 100 ms` onde intervalos menores recebem grau `Est` e nunca `HwShunt`, selagem `S2` de combustível WebAssembly e violação de energia em microVM, e atenuação de concessão `DPoP` + `RFC 9396/8693`), recibos compostos híbridos `ML-DSA + Ed25519` do `JCR-1 v1.2` (`213` vereditos entre linguagens) e respaldo contrafactual de citações do `JouleClaw` com registros de segurança de Merkle do Anexo III do Regulamento de Máquinas da UE (`board_metered: false` e `measured_j: null` permanecem inalterados para a `MEI-JCP-Tag-v1` até os testes físicos de shunt em câmara fria).

<div id="appendix-a-notation" class="anchor-alias" aria-hidden="true"></div>

## Apêndice A. Notação

| Símbolo | Significado | Unidade |
|---|---|---|
| $B$ | Orçamento de energia ou potência | J ou W |
| $C(z)$ | Predicado de completude | 0 ou 1 |
| $q$, $y$ | Grandeza de entrada e decisão | |
| $m$ | Mecanismo de obtenção | |
| $E_m$ | Energia do mecanismo $m$ | J |
| $S_q$ | Elasticidade $\partial \ln y / \partial \ln q$ | adimensional |
| $\lambda$ | Energia em jogo | J |
| $\sigma_m$ | Desvio padrão do valor obtido | relativo |
| $\kappa_q$ | Taxa de envelhecimento | variância relativa por s |
| $t$ | Idade do valor | s |
| $p_m$ | Probabilidade de uso fora da faixa válida | |
| $J(m \mid q)$ | Custo de obtenção | J |
| $P_{\text{cap}}$, $P_{\text{idle}}$ | Limite da rede e importação em ociosidade | W |

<div id="references" class="anchor-alias" aria-hidden="true"></div>

## Referências

Ahmed, S. R., et al. (2025). Universal photonic artificial intelligence acceleration. *Nature*. https://doi.org/10.1038/s41586-025-08854-x

Assran, M., et al. (2025). V-JEPA 2: Self-Supervised Video Models Enable Understanding, Prediction and Planning. arXiv:2506.09985.

Banbury, C., et al. (2021). MLPerf Tiny Benchmark. arXiv:2106.07597.

Bodnia, E., and Hanin, B. (2026). Energy-Based Models for Reasoning, LLMs for the Interface. https://logicalintelligence.com/blog/energy-based-models-for-reasoning

Bosch Sensortec BME690; Renesas ZMOD4410; Sensirion SGP41; ST STM32U3; ST STM32WBA52; Nordic nRF54L15; Texas Instruments INA238; Fujitsu MB85RS256B. Product datasheets, 2026.

Chen, A., et al. (2025). Demonstration of transformer-based ALBERT model on a 14nm analog AI inference chip. *Nature Communications*. https://doi.org/10.1038/s41467-025-63794-4

Dao, T., and Gu, A. (2024). Transformers are SSMs: Generalized Models and Efficient Algorithms Through Structured State Space Duality. arXiv:2405.21060.

Emerald AI (2026). DSX Flex deployment with NVIDIA and Silicon Valley Power. https://www.emeraldai.co/blog/nvidia-dsx-pilot-framework

Energizer. CR2032 product datasheet. https://data.energizer.com/pdfs/cr2032.pdf

Epoch AI (2025). LLM inference prices. https://epoch.ai/data-insights

Gladstone, A., et al. (2025). Energy-Based Transformers are Scalable Learners and Thinkers. arXiv:2507.02092.

Granmo, O.-C. (2018). The Tsetlin Machine. arXiv:1804.01508.

Gu, A., and Dao, T. (2023). Mamba: Linear-Time Sequence Modeling with Selective State Spaces. arXiv:2312.00752.

Hoover, B., et al. (2023). Energy Transformer. NeurIPS. arXiv:2302.07253.

Hopfield, J. J. (1982). Neural networks and physical systems with emergent collective computational abilities. *PNAS* 79(8):2554-2558.

Horowitz, M. (2014). Computing's energy problem (and what we can do about it). ISSCC, 10-14.

Howard, R. A. (1966). Information Value Theory. *IEEE Transactions on Systems Science and Cybernetics* 2(1):22-26.

InferenceX (2026). Vera Rubin NVL72 agentic inference. https://inferencex.semianalysis.com/blog/vera-rubin-nvl72-agentic-inference

Intel (2024). Hala Point neuromorphic system. https://newsroom.intel.com/artificial-intelligence/intel-builds-worlds-largest-neuromorphic-system-to-enable-more-sustainable-ai

Kanerva, P. (2009). Hyperdimensional Computing. *Cognitive Computation* 1:139-159.

Kirkpatrick, J., et al. (2017). Overcoming catastrophic forgetting in neural networks. *PNAS* 114(13):3521-3526.

Krotov, D., and Hopfield, J. J. (2016). Dense Associative Memory for Pattern Recognition. arXiv:1606.01164.

Landauer, R. (1961). Irreversibility and Heat Generation in the Computing Process. *IBM Journal of Research and Development* 5(3):183-191.

LeCun, Y. (2022). A Path Towards Autonomous Machine Intelligence, version 0.9.2. https://openreview.net/pdf?id=BZ5a1r-kVsf

NVIDIA (2026). Dynamo 1.5 documentation. https://docs.nvidia.com/dynamo

OmniRouter (2025). arXiv:2502.20576.

OpenADR Alliance. OpenADR 3.1 specification; openleadr-rs reference server.

Ramsauer, H., et al. (2020). Hopfield Networks is All You Need. arXiv:2008.02217.

Rebuffi, S.-A., et al. (2017). iCaRL: Incremental Classifier and Representation Learning. CVPR.

Rolnick, D., et al. (2019). Experience Replay for Continual Learning. NeurIPS. arXiv:1811.11682.

Transaction Science (2026). Joule Context Protocol (`JCP` / `JCR-1`) draft specification. https://jcp.transaction.science/

Tunheim, S. A., et al. (2025). An All-digital 65-nm Tsetlin Machine Image Classification Accelerator with 8.6 nJ per MNIST Frame. arXiv:2501.19347.
