---
title: "Onde Falham os Dogmas Anti-Float e Pró-Float: Uma Disciplina Numérica de Quatro Regimes, Exatidão de Blocos Sistólicos e Livros-Razão de Energia de Kulisch de 4,352 Bits"
deck: "Corrigindo nosso próprio diagnóstico sobre ponto flutuante em emulador de mainframe, isolando as quatro fontes de compilador e redução responsáveis pela deriva entre fabricantes, avaliando em benchmark o cruzamento físico de residência em cache entre tabelas de consulta sub-bit e unidades de ponto flutuante em hardware, e unindo nove anéis algébricos exatos a superacumuladores de Kulisch de 4,352 bits."
lang: "pt"
source: "numeric-regime-reconciliation"
complete: true
---

<div id="where-anti-float-and-pro-float-dogmas-fail-a-four-regime-numeric-discipline-systolic-tile-exactness-and-kulisch-4352-bit-energy-ledgers" class="anchor-alias" aria-hidden="true"></div>

*Revisão e1f71e37, 1 de dezembro de 2026. Ponte interativa: [/hardware-constellation/](/hardware-constellation/). Dados e código: [research.openie.dev/data/](/data/) · [Computação Agnóstica ao Conjunto de Instruções](/papers/isa-agnostic-computing/).*

> **Corrigido em 8 de dezembro de 2026.** Um valor de energia que este artigo dá para `Apple M3 Ultra` é a estimativa do sistema operacional da energia da unidade central de processamento (CPU) de um único processo e não cobre mais nada. Os valores que não se sustentam assim estão marcados como retirados.

<div id="abstract" class="anchor-alias" aria-hidden="true"></div>

## Resumo

A engenharia de sistemas e de aprendizado de máquina divide-se com frequência em dois dogmas numéricos opostos. O *dogma pró-float* trata bibliotecas não fixadas de ponto flutuante de 16 e 32 bits como padrões universais mesmo quando a inferência de fluxo único limitada por largura de banda de memória estagna em transferências de memória dinâmica de acesso aleatório (`DRAM`), ou quando reduções paralelas não associativas divergem silenciosamente entre fabricantes e corrompem livros-razão multiescala de energia. Inversamente, o *dogma anti-float* extrapola a partir da deriva de reduções entre fabricantes para a falsa alegação de que a aritmética `binary32` (`f32`) e `binary64` (`f64`) do Padrão 754 do Institute of Electrical and Electronics Engineers (`IEEE-754`) é intrinsecamente não determinística ou obsoleta perante inteiros de ponto fixo e tabelas de consulta ternárias de base 3.

Este artigo refuta ambos os extremos com base na física de portas lógicas em silício, em provas formais construtivas e em medições de potência de hardware em múltiplas plataformas. Começamos com uma autocorreção franca: um aparente colapso de `f32` (`3.76 × 10^-6`) observado em `s390x` big-endian durante nossa bateria de onze alvos `waiOS-H32` teve origem não no `IEEE-754`, mas em um defeito de sobreposição (aliasing) de registradores vetoriais no `qemu-s390x 5.1.0` de 2020, enquanto todas as `10 / 10` arquiteturas físicas e emuladas conformes produziram o valor `f32` idêntico de 16 dígitos `0.9999399566476458` com `0` unidades na última posição (`ULP`). Em seguida, demonstramos por que o ponto fixo `Q24` (`i64`) isoladamente falha ao longo de `616` décadas de faixa dinâmica (zerando por underflow `256 / 256` pequenas atualizações de segundo momento do `AdamW` $g^2 \sim 10^{-15}$ e exigindo `4,096` portas de bits de multiplicador de Wallace contra `576` em `f32`), e mapeamos o cruzamento exato em hardware entre kernels de tabela de consulta de 6 bits (`LUT6`, `15.1` kilobytes) `Block64` de `0.461` bits por peso (`BPW`) e a execução fixada `f32` de instrução única e múltiplos dados (`SIMD`) em unidade de ponto flutuante (`FPU`, `1.05` megabytes): no `NVIDIA` (arquitetura `Blackwell`) `Jetson Thor` com cache de Nível 2 de `1` megabyte em `Batch = 1`, `LUT6` vence por **`1.22×` em velocidade** e **`1.18×` em `measured_j` por shunt de barramento Texas Instruments (`TI`) (`INA238`)**, ao passo que sempre que os pesos cabem em cache ou `Batch = 64` amortiza as buscas em memória, a execução `SIMD` `FPU` `[f32; 8]` verticalmente vetorizada supera `LUT6` por **`1.66×-4.75×` em velocidade** e **`1.64×-4.65×` em joules** com `0` `ULP` de deriva entre arquiteturas (`BLAKE3 = 1407af321ff786af...`). Por fim, estabelecemos o limite de exatidão de blocos sistólicos em `Lean 4.36.0` livre do axioma da escolha ($K_{\text{tile}} \le 512 \implies 8{,}258{,}048 < 2^{24}$), transformações `Dot2` de `106` bits livres de multiplicação-acumulação fundida (`FMA`), o superacumulador exato `binary64` de `4,352` bits (`[u64; 68]`) de Ulf Kulisch que impede alucinações de `-1.0 J` por cancelamento catastrófico, e um atlas algébrico de nove anéis (`R0` a `R8`) além do ternário de base 3.

**Em palavras simples**

1. Culpar os números padrão `float` e `double` pelo fato de chips diferentes entregarem respostas ligeiramente distintas confunde *atalhos de compilador e ordem de adição paralela* com o próprio formato numérico: quando a ordem de adição é fixada, dez famílias de processadores completamente diferentes produzem exatamente a mesma resposta `f32` de 16 dígitos bit a bit (`0.9999399566476458`), e a única discrepância que havíamos observado antes provinha de um bug antigo de emulador, que corrigimos abertamente aqui.
2. Nem tabelas de consulta sub-bit nem hardware de ponto flutuante vencem em todos os casos: tabelas compactas `LUT6` vencem quando o cache local rápido de um chip é pequeno demais para conter pesos `f32` em `Batch = 1` (`1.22×` mais rápido e `1.18×` menor energia por shunt na placa no `Jetson Thor`), ao passo que hardware dedicado `f32` de ponto flutuante vence por `1.66×` a `4.75×` sempre que os pesos cabem em cache ou `64` entradas são processadas conjuntamente, mantendo vivos minúsculos gradientes de treinamento de `10^-15` nos quais o ponto fixo `Q24` zera `100%` deles.
3. Ao limitar blocos de motores matriciais a `512` passos (`8,258,048 < 16,777,216`, mantendo cada soma de Tensor Core em ponto flutuante de `32` bits (`FP32`) como um inteiro exato), vetorizar `f32` verticalmente entre lotes (`0` `ULP` de deriva), somar recibos de energia em um registrador exato de Kulisch de `4,352` bits (`544` bytes, imune a erros de cancelamento de `-1.0 J` entre `10^-21 J` e `10^+120 J`) e associar nove anéis algébricos (`R0` a `R8`) às unidades nativas de silício, nenhum hardware acelerador permanece ocioso no escuro.

<div id="terms-and-evidence-labels" class="anchor-alias" aria-hidden="true"></div>

## Termos e rótulos de evidência

<ul id="terms">
<li>IEEE, ALU, FPU, CPU, GPU, TPU, LPU, NPU, DPU, QPU, MCU, FPGA, CGRA, ASIC, PIM: Institute of Electrical and Electronics Engineers (`IEEE-754`), unidade lógica e aritmética, unidade de ponto flutuante, unidade central de processamento, unidade de processamento gráfico, unidade de processamento tensorial, unidade de processamento de linguagem, unidade de processamento neural, unidade de processamento de dados, unidade de processamento quântico, unidade microcontroladora, arranjo de portas programável em campo, arranjo reconfigurável de granularidade grossa, circuito integrado de aplicação específica e processamento em memória</li>
<li>ULP, RNE, FMA, FTZ, DAZ, NaN, DFP, BFP, OCP, MXFP, MXINT4, MXINT8, FP32, FP16, FP8, BF16, INT8, INT4, Q24: unidade na última posição, arredondamento para o par mais próximo, multiplicação-acumulação fundida, zeramento de subnormais na saída (flush-to-zero), subnormais tratados como zero na entrada (denormals-are-zero), não é um número, ponto flutuante decimal, ponto flutuante em bloco, Open Compute Project, Microscaling Floating-Point, inteiros de microescala de 4 e 8 bits, ponto flutuante binário de 32, 16 e 8 bits, Brain Floating Point 16, inteiros com sinal de 8 e 4 bits e anel de ponto fixo 40.24 com sinal</li>
<li>ISA, SIMD, AVX, SSE, NEON, SVE, SME, AMX, RVV, LSX, VSX, HVX, WMMA, MXU, DSP, DSP48E2, TCG: arquitetura do conjunto de instruções, instrução única e múltiplos dados, Advanced Vector Extensions (`AVX2`, `AVX-512`), Streaming SIMD Extensions, Arm Advanced SIMD, Scalable Vector Extension, Scalable Matrix Extension, Advanced Matrix Extensions, extensão vetorial RISC-V, Loongson SIMD Extension, Vector Scalar Extension, Hexagon Vector Extensions, Wave Matrix Multiply-Accumulate, Matrix Multiply Unit (`TPU`), processador digital de sinais, fatia Xilinx UltraScale+ de $27 \times 18$ bits (`DSP48E2`) e Tiny Code Generator (`QEMU`)</li>
<li>SRAM, DRAM, HBM, LLC, SLC, WRAM, MRAM, PCIe, WDM, TFLN, MZI, MEA: memória estática de acesso aleatório, memória dinâmica de acesso aleatório, High Bandwidth Memory (`HBM3e`), cache de último nível, cache em nível de sistema, working RAM (`UPMEM`), RAM magnetorresistiva, Peripheral Component Interconnect Express, multiplexação por divisão de comprimento de onda, niobato de lítio em filme fino, interferômetro de Mach-Zehnder e arranjo de múltiplos eletrodos</li>
<li>GEMM, BLAS, FFT, FWHT, NTT, RNS, RRNS, VQ, MSE, PoT, APoT, CSD, LNS, PGA, TTFS, XNOR, QUBO, ZKP, FHE, TFHE, EBM, SSM, RoPE, PDE, CAD, FEA, SQL: multiplicação geral de matrizes, Basic Linear Algebra Subprograms, transformada rápida de Fourier, transformada rápida de Walsh-Hadamard, Transformada Teórico-Numérica, sistema numérico residual, sistema numérico residual redundante, quantização vetorial, erro quadrático médio, potência de dois, potência de dois aditiva, dígito assinado canônico, sistema numérico logarítmico, álgebra geométrica projetiva, tempo até o primeiro disparo (time-to-first-spike), NOR exclusivo, otimização binária quadrática irrestrita, prova de conhecimento zero, criptografia totalmente homomórfica, FHE sobre o toro, modelo baseado em energia, modelo de espaço de estados, incorporação posicional rotacional, equação diferencial parcial, projeto assistido por computador, análise de elementos finitos e Structured Query Language</li>
<li>LUT, LUT4, LUT6, QAT, BPW, MAC, TOPS, HV, R0, R1, R2, R3, R4, R5, R6, R7, R8: tabela de consulta (`SIMD-LUT4`, `JouleBit-LUT6`, `BenesLUT6`), treinamento ciente de quantização (`Block64-QAT`), bits por peso, multiplicação-acumulação, tera-operações por segundo, hipervetor (`BinaryHV`) e os nove anéis algébricos/físicos canônicos do `waiOS` (`R0` a `R8`)</li>
<li>WAIOS, JSYN, BLAKE3, SHA, XNU, AMU, RAPL, TI, INA238, DC, LE, BE, TF32, VPU, RDU, IMMA, BRAM, DPA, TCAM, DIMM, GPI2, CZ, LIF, TEE, CC, ZK, STARK, POPCNT, XOR, MMA, NUM: Hardware-Invariant Operating Substrate (`waiOS`), formato Weight Synapse do `JouleDB` (`JSYN-v1`), hash criptográfico `BLAKE3` de 256 bits, Secure Hash Algorithm (`SHA-256`), kernel híbrido do macOS (`XNU`), contadores de energia Apple Activity Monitor Unit, contadores de energia no chip Running Average Power Limit, Texas Instruments (monitor de corrente/potência `INA238`), corrente contínua, little-endian, big-endian, TensorFloat-32 (mantissa reduzida de `19` bits), Vector/Verifiable Processing Unit, Reconfigurable Dataflow Unit, Integer Matrix Multiply-Accumulate, block RAM, Data-Path Accelerator, memória endereçável por conteúdo ternária, módulo duplo de memória em linha, primitivas de portas de íons aprisionados de dois qubits/um qubit (`GPI2`, `CZ`), integração e disparo com vazamento (`CuBa-LIF`), ambiente de execução confiável, Confidential Computing, Scalable Transparent Argument of Knowledge de conhecimento zero (`ZK-STARK`), contagem populacional de bits, OU exclusivo, Matrix-Multiply Assist e prefixo dos falsificadores de Reconciliação Numérica (`NUM-F1` a `NUM-F6`)</li>
<li>AMD, NVIDIA, AGX, AWS, IBM, SK, IQM, RV64, RVA23, SVE2, VLIW, SIMT, CDNA, CDNA3, RDNA, XDNA, HMX, ANE, WSE, MN, RNGD, VU47P, XC7, OCTEON, CN101, CL1, ANT: Advanced Micro Devices, computação acelerada NVIDIA, família de módulos Jetson `AGX`, Amazon Web Services (`Trainium`, `Nitro`), International Business Machines (`IBM Z`, `IBM Heron`), `SK Hynix`, processadores quânticos supercondutores `IQM`, RISC-V de 64 bits (perfil `RVA23`), Scalable Vector Extension 2, palavra de instrução muito longa, instrução única e múltiplas threads, arquiteturas de computação/gráficos da AMD (`CDNA`, `CDNA3`, `RDNA`, `XDNA`), Hexagon Matrix Extensions, Apple Neural Engine, Cerebras Wafer-Scale Engine (`WSE-3`), Preferred Networks `MN-Core 2`, FuriosaAI `RNGD`, Xilinx `Virtex VU47P` e `Artix-7` (`XC7`), Marvell `OCTEON 10`, Normal Computing `CN101`, Cortical Labs `CL1` e processadores fotônicos `Q.ANT`</li>
<li>KB, MB, GB, TB, DDR4, GDDR6, UMA, CMOS, CUDA, WGSL, SPIR, INT32, PTQ1, LUT16, GMAC, SNN, TDX, SEV, SNP, CORE, MATH: kilobyte, megabyte, gigabyte, terabyte, Double Data Rate 4 DRAM, Graphics Double Data Rate 6 (`GDDR6-AiM`), arquitetura de memória unificada, semicondutor complementar de óxido metálico, Compute Unified Device Architecture, WebGPU Shading Language, Standard Portable Intermediate Representation (`SPIR-V`), inteiro com sinal de 32 bits, quantização pós-treinamento de 1 bit (`PTQ1_0`), tabela de consulta paletizada de 16 entradas, giga-multiplicações-acumulações por segundo, rede neural de disparos (spiking neural network), Intel Trust Domain Extensions, AMD Secure Encrypted Virtualization-Secure Nested Paging (`SEV-SNP`) e a biblioteca corretamente arredondada `CORE-MATH`</li>
</ul>

Cada valor quantitativo neste artigo traz um rótulo explícito de epistemologia da fonte, e cada valor de energia traz uma de quatro classes ortogonais de telemetria (`measured_j ⊥ reported_j ⊥ est_j ⊥ unmetered`) que nunca são somadas entre fronteiras de classe:

| Rótulo | Escopo epistêmico |
|---|---|
| **Projeção** | Um cenário prospectivo ou limite analítico de escala condicionado a premissas declaradas de hardware |
| **Reportado por empresa** | Uma especificação de silício, capacidade de pastilha ou métrica de vazão declarada por um fabricante sem auditoria externa independente |
| **Protocolado** | Uma divulgação auditada em registro público regulatório ou estatutário |
| **Literatura / Reportado** | Um resultado revisado por pares em análise numérica, aritmética computacional ou sistemas reportado por autores externos |
| **Medido** | Uma saída numérica determinística, medição de ciclos/tempo de parede ou leitura de potência em hardware proveniente de artefatos reproduzíveis da Open Interface Engineering (`crates/waios-rings`, `proofs/WaiosProofs/KulischExactFloat.lean`; `Signed Provenance · Self-Checked`), separando estritamente `measured_j` (shunt externo físico de barramento CC `TI INA238` no NVIDIA Jetson AGX Thor), `reported_j` (`XNU AMU` no Apple M3 Ultra e `Linux RAPL` no AMD Zen 5), `est_j` (modelos analíticos de portas/bits) e `unmetered` (exatidão bit a bit, auditorias de `ULP` e provas em `Lean 4.36.0` com `board_metered: false`) |

---

<div id="1-candid-self-correction-and-the-true-sources-of-ieee-754-drift" class="anchor-alias" aria-hidden="true"></div>

## 1. Autocorreção franca e as verdadeiras fontes da deriva em `IEEE-754`

<div id="11-correcting-our-own-waios-h32-s390x-f32-diagnosis" class="anchor-alias" aria-hidden="true"></div>

### 1.1 Corrigindo nosso próprio diagnóstico `f32` em `s390x` no `waiOS-H32`

Durante nosso estudo de compilação cruzada em onze arquiteturas `waiOS-H32` ([`/papers/isa-agnostic-computing/`](/papers/isa-agnostic-computing/)), avaliar um kernel sequencial determinístico de similaridade por cosseno em `f32` produziu `0.9999399566476458` em `10` arquiteturas (`Apple M3 Ultra`, `AMD Zen 5`, `NVIDIA Jetson Thor`, `RISC-V RV64`, `LoongArch64`, `OpenPOWER LE`, `OpenPOWER BE`, `OpenSPARC V9 BE`, `x86 i686` e `ARMv7`), ao passo que `s390x-unknown-linux-gnu` retornou `3.76 × 10^-6` (`Measured` [1]). Atribuir inicialmente aquela discrepância de alvo único ao "não determinismo de ponto flutuante `IEEE-754`" estava **factualmente errado**, e registramos aqui a correção exata de causa raiz:

1. **Defeito de sobreposição vetorial no emulador, não no silício `IEEE-754`.** A auditoria do contêiner `ghcr.io/cross-rs/s390x-unknown-linux-gnu` isolou o `qemu-s390x version 5.1.0` (2020) combinado com `gcc 5.4.0` (2016), cuja tradução legada de registradores `z/Vector` `s390x` no Tiny Code Generator (`TCG`) sobrepunha as vias superiores e inferiores de ponto flutuante vetorial. Os mainframes físicos IBM Z (`z15`/`z16`/`z17`) implementam `IEEE-754` `binary32`/`binary64` estrito ao lado de ponto flutuante decimal (`DFP`) em hardware [2].
2. **Concordância exata de `0` `ULP` nas `10 / 10` ISAs conformes.** Em todos os dez alvos físicos e emulados conformes, abrangendo ponteiros de `32` e `64` bits, ordens de bytes little-endian e big-endian e seis famílias distintas de `ISA`, a aritmética sequencial `f32` e `f64` em Rust produziu **exatamente o mesmo resultado de 16 dígitos `0.9999399566476458` (deriva de `0` `ULP`)**.

<div id="12-the-four-actual-degrees-of-freedom-above-the-scalar-alu" class="anchor-alias" aria-hidden="true"></div>

### 1.2 Os quatro graus reais de liberdade acima da `ALU` escalar

Sob o `IEEE-754` (revisões de `1985`, `2008` e `2019` [2]), as operações escalares `+`, `-`, `*`, `/`, `sqrt` e `fma` são **funções matemáticas completamente determinísticas**: sob o arredondamento padrão para o par mais próximo (`RNE`), todo processador conforme na Terra deve retornar o único valor representável em ponto flutuante mais próximo do resultado real infinitamente preciso (`<= 0.5 ULP`). A divergência de ponto flutuante entre fabricantes decorre *exclusivamente* de quatro escolhas não fixadas de software e escalonamento acima da `ALU` escalar:

1. **Árvores não associativas de redução paralela e `SIMD`.** Como $\operatorname{fl}(\operatorname{fl}(a + b) + c) \neq \operatorname{fl}(a + \operatorname{fl}(b + c))$, reduções `SIMD` horizontais atrelam a parentetização à largura do registrador (`4` vias em `NEON`/`SSE`, `8` em `AVX2`, `16` em `AVX-512`), enquanto operações atômicas dinâmicas multithread permutam a ordem de soma entre execuções.
2. **Contração implícita de `FMA` (`-ffp-contract=fast`).** `fma(a, b, c)` arredonda uma única vez a partir de um produto intermediário exato, enquanto `a * b + c` arredonda duas vezes (`mul` e depois `add`), divergindo em até `1 ULP` próximo a fronteiras de ponto médio quando compiladores contraem expressões de modo oportunista.
3. **Aproximações não padronizadas de funções transcendentais na `libm`.** Diferentemente de `+` e `*`, funções elementares (`exp`, `log`, `sin`, `cos`, `tanh`, `pow`) variaram historicamente de `0.5-3.0 ULP` entre `glibc`, `musl`, `libSystem` e `ucrt` antes do surgimento de bibliotecas corretamente arredondadas a `0.5 ULP` como a `CORE-MATH` [3].
4. **Bits de controle subnormal `FTZ`/`DAZ` e cargas úteis (payloads) `NaN` não canônicas.** Modos de matemática rápida em hardware que zeram subnormais ($|x| < 2^{-126}$ em `f32`) e diferenças na propagação de sinal/carga útil de `NaN` silencioso entre `x86`, `Arm` e `RISC-V` provocam divergência de hash bit a bit a menos que sejam canonizados.

<div id="13-four-testable-hypotheses-h1-to-h4" class="anchor-alias" aria-hidden="true"></div>

### 1.3 Quatro hipóteses testáveis (`H1` a `H4`)

Testamos quatro hipóteses quantitativas em ordem crescente:

- **`H1` (Hipótese de Faixa Dinâmica e Física de Multiplicadores em Silício):** O ponto fixo `Q24` (`i64`) sofre `100%` de underflow de pequenos gradientes em segundos momentos realistas do `AdamW` ($g^2 \sim 10^{-15}$) enquanto gasta `7.11×` mais portas de produtos parciais em multiplicadores do que `f32` ($4{,}096$ vs. $576$), estabelecendo por que representações de ponto flutuante com separação de escala permanecem fisicamente indispensáveis.
- **`H2` (Hipótese de Cruzamento por Residência em Cache e Tamanho de Lote):** Nem `LUT6` de `0.461 BPW` nem `SIMD` `FPU` `f32` domina universalmente: `LUT6` vence em latência e `measured_j` quando pesos `f32` transbordam o cache de Nível 2 por núcleo em `Batch = 1`, ao passo que `SIMD` `FPU` `[f32; 8]` verticalmente vetorizado vence por `1.66×-4.75×` quando os pesos residem em cache ou `Batch >= 64` amortiza as buscas em memória, alcançando ao mesmo tempo `0` `ULP` de deriva entre ISAs.
- **`H3` (Hipótese de Blocos Sistólicos `FP32` de Inteiros Exatos):** Limitar blocos sistólicos/Tensor Core de acumulação `INT8 × INT8` à profundidade $K_{\text{tile}} \le 512$ mantém cada soma intermediária estritamente abaixo do teto de inteiros exatos de `24` bits do `IEEE-754` `binary32` ($8{,}258{,}048 < 2^{24} = 16{,}777{,}216$), eliminando a deriva de ordem de redução sistólica entre GPUs e TPUs.
- **`H4` (Hipótese do Livro-Razão de Kulisch de `4,352` Bits e dos Anéis Além do Ternário):** Acumular recibos de energia `f64` dentro de um superacumulador de Kulisch de `4,352` bits (`[u64; 68]`) elimina o cancelamento catastrófico entre $10^{-21}\text{ J}$ e $10^{+120}\text{ J}$ com associatividade estrita, enquanto expandir além do ternário de base 3 ao longo de nove anéis algébricos (`R0` a `R8`) destrava `100%` do silício dedicado de `DSP`, Tensor Core, `PIM` e amostradores físicos.

---

<div id="2-why-fixed-point-alone-fails--dynamic-range-multiplier-gate-physics-and-the-cache-crossover" class="anchor-alias" aria-hidden="true"></div>

## 2. Por que o ponto fixo isolado falha: faixa dinâmica, física de portas de multiplicadores e o cruzamento de cache

<div id="21-constant-relative-error-across-616-decades-vs-fixed-point-q24-collapse-h1" class="anchor-alias" aria-hidden="true"></div>

### 2.1 Erro relativo constante ao longo de `616` décadas vs. colapso do ponto fixo `Q24` (`H1`)

O ponto fixo `40.24` com sinal (`Q24` sobre `i64`) possui **espaçamento absoluto constante** $\Delta_{\text{abs}}(\text{Q24}) = 2^{-24} \approx 5.96046 \times 10^{-8}$ e magnitude máxima $|x|_{\max} = 2^{39} - 2^{-24} \approx 5.49756 \times 10^{11}$. Sempre que um sinal físico ou de otimização encolhe por $10^k$, o `Q24` perde $k$ dígitos decimais de acurácia relativa até que $|x| < 2^{-25} \approx 2.98 \times 10^{-8}$ colapse identicamente para **`0`**. Inversamente, o `f64` do `IEEE-754` (`1` bit de sinal + `11` de expoente + `52` bits explícitos de significando) mantém **precisão relativa constante** $\varepsilon_{\text{mach}} = 2^{-53} \approx 1.11 \times 10^{-16}$ ao longo de **`616` ordens de grandeza** (de $2.225 \times 10^{-308}$ normal até $1.798 \times 10^{+308}$, estendendo-se a $4.94 \times 10^{-324}$ subnormal):

| Grandeza física ou de aprendizado de máquina | Magnitude verdadeira | Resultado em ponto fixo `Q24` (`i64`) | `IEEE-754` `f32` (`binary32`) | `IEEE-754` `f64` (`binary64`) |
|---|---|---|---|---|
| **Apagamento de bit de Landauer em temperatura ambiente** ($k_B T \ln 2$) | $2.8709267 \times 10^{-21}\text{ J}$ | **`0` (`100%` underflow)** | `2.8709266e-21` (`24b` exato) | **`2.8709267e-21` (`53b` exato)** |
| **Atualização de segundo momento do `AdamW`** $(1 - \beta_2)g^2$, $g = 10^{-6}$ | $1.0 \times 10^{-15}$ | **`0` (`256 / 256` coords mortas)** | `1.0000000e-15` (`256 / 256` vivas) | **`1.000000000000000e-15`** |
| **Livro-razão planetário / plurianual de energia de frota** | $1.0 \times 10^{+20}\text{ J}$ | **Estoura `i64::MAX` (`5.5e11`)** | `1.0e20` (`24b` exato) | **`1.0e20` (`53b` exato)** |

Em `h33_float_double_reconciliation_bench.rs` (`Measured`), avaliar `256` gradientes pequenos realistas de transformador $g \in [10^{-6}, 2.56 \times 10^{-4}]$ sob `AdamW` ($\beta_2 = 0.999 \implies \Delta v = 10^{-3} g^2 \in [10^{-15}, 6.55 \times 10^{-11}]$) zerou **`256 / 256` (`100.0%`) das atualizações em `Q24`**, paralisando o pré-condicionamento adaptativo, enquanto `f32` e `f64` preservaram `256 / 256` (`100.0%`).

Em nível de transistores, multiplicadores combinacionais em arranjo de Wallace/Dadda escalam quadraticamente como $O(W^2)$ na largura do significando $W$ [4]:

$$
N_{\text{gates}}(\text{i64}) \propto 64^2 = 4{,}096, \quad N_{\text{gates}}(\text{f64}) \propto 53^2 = 2{,}809, \quad N_{\text{gates}}(\text{f32}) \propto 24^2 = 576, \quad N_{\text{gates}}(\text{BF16}) \propto 8^2 = 64
$$

O ponto flutuante separa a *escala* (um somador inteiro barato de expoente de `8` ou `11` bits) da *precisão* ($24 \times 24 = 576$ portas de produtos parciais em `f32`, **`7.11×` menor** que o ponto fixo $64 \times 64$). Com efeito, até mesmo formatos neurais de inteiros estreitos (`OCP MXINT4`/`MXFP` [5], `PTQ1_0` e `Block64-QAT` do `waiOS`) são representações de **ponto flutuante em bloco (`BFP`)** sob o capô: expoentes compartilhados por grupo absorvem valores discrepantes de pesos de cauda pesada (`kurtosis > 35`) enquanto os produtos escalares internos permanecem estreitos.

<div id="22-empirical-cache-residency-and-batch-crossover-lut6-vs-f32-simd-fpu-h2" class="anchor-alias" aria-hidden="true"></div>

### 2.2 Residência empírica em cache e cruzamento de lote (`LUT6` vs. `SIMD` `FPU` `f32`, `H2`)

Comprimir uma projeção `256 × 1024` em `JouleBit-LUT6` `Block64-QAT` de `0.461 BPW` reduz a pegada de pesos em **`69.41×`** (`1,048,576 B` em `f32` $\to$ `15,108 B` em `LUT6`), trocando operações aritméticas `FMA` por pré-computação de tabela somada à extração de índices de `6` bits e coletas nas portas de carga do cache de Nível 1. A avaliação em benchmark de ambos os kernels com telemetria de potência de hardware em três hosts físicos isola a fronteira física exata (`Measured`, `Signed Provenance · Self-Checked`):

| Host de silício, hierarquia de cache e medidor | Regime de carga | `Block64` `LUT6` (`15.1 KB`) | `[f32; 8]` `SIMD` `FPU` fixado (`1.05 MB`) | Vencedor empírico e mecanismo físico |
|---|---|---|---|---|
| **`NVIDIA Jetson Thor`** (`1 MB` de cache L2/núcleo, `TI INA238` **`measured_j`**) | **`Batch = 1`** | **`53.67 µs` · `1,677.4 µJ`** | `65.69 µs` · `1,978.4 µJ` | **`LUT6` vence (`1.22×` em velocidade, `1.18×` menor `measured_j`)**: `1.05 MB` em `f32` transborda o cache L2 de `1 MB` |
| **`NVIDIA Jetson Thor`** (`TI INA238` **`measured_j`**) | **`Batch = 64`** | `53.13 µs/tok` · `1,430.7 µJ` | **`32.00 µs/tok` · `874.5 µJ`** | **`FPU` `f32` vence (`1.66×` em velocidade, `1.64×` menor `measured_j`)**: pesos amortizados `64×` |
| **`Apple M3 Ultra`** (`32 MB` de cache L2 em núcleo P + `192 MB` `SLC`, `XNU AMU` `reported_j`) | **`Batch = 1`** *(quente em L2)* | `46.62 µs` · energia retirada | **`30.10 µs`** · energia retirada | **`FPU` `f32` vence (`1.55×` em velocidade)**: `1.05 MB` cabe dentro do cache L2 de `32 MB` |
| **`Apple M3 Ultra`** (`XNU AMU` `reported_j`) | **`Batch = 64`** | `45.79 µs/tok` · energia retirada | **`17.79 µs/tok`** · energia retirada | **`FPU` `f32` vence (`2.57×` em velocidade)**: saturação vertical da `FPU` `NEON` |
| **`AMD Zen 5`** (`1 MB` de cache L2 + `32 MB` de cache L3, `Linux RAPL` `reported_j`) | **`Batch = 1`** *(quente em L3)* | `85.42 µs` · `9,049.4 µJ` | **`45.19 µs` · `4,501.1 µJ`** | **`FPU` `f32` vence (`1.89×` em velocidade, `2.01×` menor `reported_j`)**: `FPU` de `512b` vs. coleta escalar |
| **`AMD Zen 5`** (`Linux RAPL` `reported_j`) | **`Batch = 64`** | `85.09 µs/tok` · `8,490.5 µJ` | **`17.91 µs/tok` · `1,825.9 µJ`** | **`FPU` `f32` vence (`4.75×` em velocidade, `4.65×` menor `reported_j`)**: dominância da `FPU` limitada por computação |

![Figura de dados em dois painéis. Painel esquerdo: Cruzamento medido de latência e joules entre Block64 LUT6 de 15.1 KB e SIMD FPU f32 verticalmente vetorizado de 1.05 MB em NVIDIA Jetson Thor TI INA238 measured_j (LUT6 vence por 1.22x em velocidade e 1.18x em joules no transbordo de L2 de 1 MB em Batch=1; f32 vence por 1.66x em Batch=64), Apple M3 Ultra XNU AMU reported_j e AMD Zen 5 Linux RAPL reported_j (f32 vence por até 4.75x em velocidade e 4.65x em joules). Painel direito: A Disciplina de Seleção Numérica de Quatro Regimes mapeando decodificação fria limitada por largura de banda (Regime I), pré-preenchimento quente em cache/limitado por computação (Regime II), otimização e física multiescala (Regime III) e livros-razão termodinâmicos de Kulisch de 4,352 bits (Regime IV).](/figures/numeric-regime-reconciliation/four-regime-crossover.svg)

*Figura 1. Esquerda: Cruzamento medido em hardware entre `Block64` `LUT6` de `0.461 BPW` e `SIMD` `FPU` `[f32; 8]` verticalmente vetorizado no `Jetson Thor` (`measured_j` via `TI INA238`), `M3 Ultra` (`reported_j` via `XNU AMU`) e `Zen 5` (`reported_j` via `Linux RAPL`). Direita: Disciplina resultante de Seleção Numérica de Quatro Regimes. Uma [cópia em PNG](/figures/numeric-regime-reconciliation/four-regime-crossover.png) é fornecida.*

---

<div id="3-exact-systolic-fp32-tiles-k_tile--512-and-ring-r8-reproducible-ieee-754" class="anchor-alias" aria-hidden="true"></div>

## 3. Blocos sistólicos `FP32` exatos (`K_tile <= 512`) e `IEEE-754` reproduzível no `Ring R8`

<div id="31-choice-free-proof-of-systolic--tensor-core-exactness-kulischexactfloatlean-h3" class="anchor-alias" aria-hidden="true"></div>

### 3.1 Prova livre do axioma da escolha para a exatidão sistólica / Tensor Core (`KulischExactFloat.lean`, `H3`)

Por que os Tensor Cores de `GPU` e os arranjos sistólicos `MXU` de `TPU` (`BF16 -> FP32`) divergem entre fabricantes? Não pela multiplicação, mas unicamente quando um acumulador `FP32` ultrapassa $2^{24} = 16{,}777{,}216$, ponto em que o espaçamento da grade inteira se alarga de `ulp = 1` para `ulp >= 2`. Para quaisquer pesos e ativações codificados como inteiros e limitados por $|w_{ik}| \le 127$ e $|x_k| \le 127$ (`Ternary` $\subset$ `Pentary` $\subset$ `INT4` $\subset$ `MXINT8`), particionar a profundidade de redução $K$ em blocos limitados de $K_{\text{tile}} \le 512$ garante:

$$
\left|\sum_{k=1}^{K_{\text{tile}}} w_{ik} x_k\right| \le 512 \times 127^2 = 512 \times 16{,}129 = 8{,}258{,}048 < 2^{23} < 2^{24} = 16{,}777{,}216
$$

Em `proofs/WaiosProofs/KulischExactFloat.lean` (`Lean 4.36.0`, `0` `sorry`, `0` `Classical.choice`, `0` `ofReduceBool`, reproduzido em `6 / 6` kernels independentes de prova [6]), quatro teoremas fixam esse limite e sua fronteira exata de falha:

```lean
def binary32RneGrid (z : Int) : Int :=
  if decide (-16777216 ≤ z ∧ z ≤ 16777216) then z else (z / 2) * 2

theorem kulisch_512_tile_step_and_significand_bound
    (k : Nat) (acc p : Int) (hk : k < 512)
    (hacc_lo : -16129 * (k : Int) ≤ acc) (hacc_hi : acc ≤ 16129 * (k : Int))
    (hp_lo : -16129 ≤ p) (hp_hi : p ≤ 16129) :
    -8258048 ≤ acc + p ∧ acc + p ≤ 8258048 ∧ binary32RneGrid (acc + p) = acc + p

theorem kulisch_binary32_significand_tightness_witness
    (z : Int) (hz_lo : -16777216 ≤ z) (hz_hi : z ≤ 16777216) :
    binary32RneGrid z = z ∧
    binary32RneGrid 16777217 = 16777216 ∧
    binary32RneGrid 16777217 ≠ 16777217
```

1. `kulisch_int8_product_bound`: $\forall w, x \in [-127, 127],\; w \cdot x \in [-16{,}129, +16{,}129]$, demonstrado por meio de quatro quadrados binomiais não negativos $(127 \pm w)(127 \pm x) \ge 0$.
2. `kulisch_512_tile_step_and_significand_bound`: Em cada passo $k < 512$, $|\text{acc} + p| \le 8{,}258{,}048 < 16{,}777{,}216$, logo `binary32RneGrid (acc + p) = acc + p` (`0` erro de arredondamento em cada derivação).
3. `kulisch_binary32_significand_tightness_witness`: Todo inteiro $z \in [-16{,}777{,}216, +16{,}777{,}216]$ projeta-se identicamente em `binary32`, ao passo que em $z = 2^{24} + 1 = 16{,}777{,}217$ (`ulp = 2`), `binary32RneGrid 16777217 = 16777216 != 16777217` sob `RNE`.
4. `kulisch_systolic_tree_vs_sequential_invariance`: Dentro de subsomas em $[-2{,}064{,}512, +2{,}064{,}512]$ ($4 \times 2{,}064{,}512 = 8{,}258{,}048 < 2^{24}$), a acumulação sequencial por dobra à esquerda, a acumulação sistólica em árvore binária balanceada e as reduções transpostas entre múltiplos trabalhadores avaliam-se para o **mesmo padrão de bits `binary32` (deriva de `0` `ULP`)**.

Como $8{,}258{,}048$ situa-se abaixo de $2^{23} = 8{,}388{,}608$ com uma margem de folga de `2.03×` abaixo de $2^{24}$, até mesmo códigos `INT8` assimétricos ($[-128, +127]$, produto de pior caso $(-128)(-128) = 16{,}384$, $512 \times 16{,}384 = 8{,}388{,}608 = 2^{23} < 2^{24}$) permanecem `100%` exatos dentro de acumuladores `FP32` de Tensor Core e `MXU` de `TPU` no silício `NVIDIA Blackwell`, `AMD CDNA`, `Apple AMX/Metal`, `Google Cloud TPU v4-v7`, `AWS Trainium` e `Groq LPU`.

<div id="34-operational-decision-procedure-for-runtime-ring-dispatch" class="anchor-alias" aria-hidden="true"></div>

### 3.4 Procedimento operacional de decisão para despacho de anéis em tempo de execução

No momento da vinculação do operador, o tempo de execução do `waiOS` seleciona o anel determinístico ótimo sem ajuste humano avaliando quatro predicados estáticos de `I16` `joule.shape`:

$$
\operatorname{SelectRing}(W, B, \kappa, \text{role}) = \begin{cases}
R_8 \text{ (`ExactF64Superaccumulator`)}, & \text{if } \text{role} = \text{Ledger} \lor \text{role} = \text{AllReduce}, \\
R_8 \text{ (`f64` + `Dot2`)}, & \text{if } \text{role} = \text{Optimizer} \lor \kappa > 10^6, \\
R_3 \text{ ($K_{\text{tile}} \le 512$ Systolic)} \lor R_8 \text{ (`[f32; 8]`)}, & \text{if } B \ge 16 \lor |W|_{\text{bytes}} \le C_{\text{L2, L3}}, \\
R_0 \text{ (`LUT6`)} \lor R_1 \text{ ($E_8$)} \lor R_2 \text{ (`APoT`)}, & \text{otherwise (`Batch = 1..4` cold `DRAM` / edge `SRAM`).}
\end{cases}
$$

<div id="32-ring-r8-waios_ringsieee754_repro--zero-drift-f32-gemm-dot2-and-4352-bit-kulisch-ledgers-h4" class="anchor-alias" aria-hidden="true"></div>

### 3.2 `Ring R8` (`waios_rings::ieee754_repro`): `GEMM` `f32` com deriva zero, `Dot2` e livros-razão de Kulisch de `4,352` bits (`H4`)

Implementado em Rust `#![no_std]` `#![forbid(unsafe_code)]` (`BLAKE3 = 1407af321ff786afd4562df441d7feed151ec516c8ac9f2984591ad739d47a93`), o `Ring R8` fornece três primitivas `IEEE-754` exatas/reproduzíveis:

1. **`GEMM` `[f32; 8]` canônico por pares verticalmente vetorizado (`batched_pinned_f32_gemm`).** Bibliotecas `BLAS` convencionais vetorizam *horizontalmente* ao longo do eixo de redução $k$, acoplando a parentetização à largura de vias do `NEON` (`4`) vs. `AVX-512` (`16`). Em vez disso, o `Ring R8` fixa uma árvore binária balanceada canônica em $k$ (`PairwiseTreeAccF32`, `0` bytes de heap) e vetoriza *verticalmente ao longo de `8` tokens do lote* (`[f32; 8]`). Cada via `SIMD` computa um token independente com zero permutações horizontais, coincidindo com `pinned_pairwise_dot_f32` de token único até **`0` `ULP`** em todas as `ISA`s enquanto atinge `17.79-17.91 µs/tok` no `M3 Ultra` e no `Zen 5`.
2. **Transformações livres de erro de `106` bits sem `FMA` (`Dot2`).** Usando a divisão de Veltkamp ($c = (2^{27} + 1)a$), `TwoProd` de Dekker e `TwoSum` de Knuth (`Dot2` de Ogita, Rump e Oishi [7]), `dot2_compensated_f64` entrega `~106` bits (`quad-double`) de precisão de trabalho em velocidade de registrador `FPU` *sem depender da presença de `FMA` em hardware*, recuperando o valor exato `3.5` (`0` `ULP`) em $((10^9 + 1)(10^9 - 1)) + 3.25 + 0.25 - ((10^9 + 1)(10^9 - 1))$, onde o `f64` ingênuo colapsa para `0.0`.
3. **Superacumulador `binary64` exato de `4,352` bits (`[u64; 68]`, `544 B`) de Ulf Kulisch (`ExactF64Superaccumulator`) [8].** Considere somar cinco entradas físicas de livro-razão de energia que vão de reservas cosmológicas/de frota até um único apagamento de bit de Landauer:

$$
S = \bigl[+10^{120},\; +1.0,\; +2.8709267 \times 10^{-21},\; -10^{120},\; -1.0\bigr]\text{ J} = +2.8709267 \times 10^{-21}\text{ J}
$$

O ponto fixo `Q24` satura assimetricamente e zera o termo de Landauer, retornando **`-5.96046 × 10^-8 J`** (sinal errado, magnitude errada em $2 \times 10^{13}\times$). O `f64` ingênuo da esquerda para a direita absorve $+1.0$ e $+2.87 \times 10^{-21}$ em $+10^{120}$, cancela $10^{120} - 10^{120} \to 0.0$ e soma $-1.0$, retornando **`-1.0 J`, alucinando joules físicos negativos**. Como todo `f64` finito é um racional diádico exato $(-1)^s \cdot m \cdot 2^e$ ($0 \le m < 2^{53}$, $-1074 \le e \le 971$) e todo produto `f64 * f64` satisfaz $-2148 \le e_x + e_y \le 1942$, o registrador fixo em complemento de dois de `4,352` bits (`544 B`, `8.5` linhas de cache) de Kulisch acumula **qualquer quantidade de valores ou produtos `f64` em qualquer permutação de threads/nós com zero arredondamento intermediário**, arredondando uma única vez (`0.5 ULP` `RNE`) na leitura final (`+2.8709267e-21 J` em `100%` das permutações).

<div id="33-bit-level-derivation-of-the-4352-bit-kulisch-register-and-fma-free-dot2" class="anchor-alias" aria-hidden="true"></div>

### 3.3 Derivação em nível de bits do registrador de Kulisch de `4,352` bits e do `Dot2` sem `FMA`

Para tornar direta a implementação independente em tempos de execução `#![no_std]`, registramos a geometria exata de bits de `ExactF64Superaccumulator` (`crates/waios-rings/src/ieee754_repro.rs`) e de `dot2_compensated_f64`:

1. **Extensão exata do produto diádico (`4,196` posições de significando + guarda de transporte).** Todo valor finito normal ou subnormal `binary64` do `IEEE-754` escreve-se de forma única como $x = (-1)^s \cdot M \cdot 2^E$, onde $M \in [0, 2^{53} - 1] \cap \mathbb{Z}$ e $E \in [-1074, 971] \cap \mathbb{Z}$ (com $2^{-1074} = 2^{-1022 - 52}$ representando o menor quantum subnormal $\approx 4.94 \times 10^{-324}$ e $(2^{53}-1)\cdot 2^{971} \approx 1.79769 \times 10^{308}$ o maior `f64` finito). Para qualquer produto exato $p = x \cdot y$:

$$
p = (-1)^{s_x \oplus s_y} (M_x M_y) \cdot 2^{E_x + E_y}, \qquad 0 \le M_x M_y < 2^{106}, \qquad -2148 \le E_x + E_y \le 1942
$$

O bit menos significativo de $p$ situa-se no peso $2^{-2148}$, enquanto o bit mais significativo de um produto máximo $(2^{53}-1)^2 \cdot 2^{1942} < 2^{2048}$ situa-se no peso $2^{2047}$: uma extensão de $2047 - (-2148) + 1 = 4{,}196$ posições de bits. Alocar `68` palavras `u64` em complemento de dois (`68 × 64 = 4,352` bits = `544 B`) ancora o bit `0` da palavra `0` em $2^{-2148}$ e o bit `63` da palavra `67` em $2^{+2203}$ (`156` bits assinados de guarda de transporte/empréstimo acima de $2^{2047}$, permitindo mais de $2^{155}$ acumulações de produtos máximos `f64 * f64` sem estouro). Como a adição inteira em complemento de dois `acc.merge(&peer_acc)` é estritamente associativa e comutativa:

$$
\forall A, B, C \in \mathbb{Z}/2^{4352}\mathbb{Z}, \qquad (A \oplus B) \oplus C = A \oplus (B \oplus C), \qquad A \oplus B = B \oplus A
$$

reduções distribuídas de `LedgerEnergyReceipt` no `JouleDB` através de cronogramas arbitrários de threads ou topologias de rede produzem superacumuladores de `544 B` idênticos bit a bit e leituras finais `0.5 ULP` `RNE` idênticas bit a bit.

2. **Transformações livres de erro `Dot2` sem `FMA` (`~106` bits de precisão de trabalho).** Onde `544 B` por escalar é desnecessário (como em laços internos geométricos de `PDE`/`CAD` no Regime III), a divisão de Veltkamp particiona qualquer `f64` de `53` bits $a$ em metades alta de `26` bits e baixa de `27` bits exatas $(a_{\text{hi}}, a_{\text{lo}})$ usando $c = (2^{27} + 1) \otimes a$:

$$
a_{\text{hi}} = c \ominus (c \ominus a), \qquad a_{\text{lo}} = a \ominus a_{\text{hi}}, \qquad a = a_{\text{hi}} + a_{\text{lo}} \text{ (exact)}
$$

O `TwoProd` de Dekker computa então $(p, e) = \operatorname{TwoProd}(a, b)$ satisfazendo $p + e = a \cdot b$ **exatamente em `+`, `-`, `*` puros do `IEEE-754` com zero instruções `FMA`**, eliminando a deriva de disponibilidade de `FMA` entre `x86`, `Arm` e `wasm32` enquanto duplica a precisão efetiva de mantissa de `53` bits para `106` bits.

---

<div id="4-the-four-regime-numeric-discipline-and-the-nine-ring-atlas-r0-to-r8" class="anchor-alias" aria-hidden="true"></div>

## 4. A disciplina numérica de quatro regimes e o atlas de nove anéis (`R0` a `R8`)

<div id="41-four-regime-numeric-selection-discipline" class="anchor-alias" aria-hidden="true"></div>

### 4.1 Disciplina de seleção numérica de quatro regimes

| Regime numérico | Carga de trabalho e restrição física | Substrato canônico `waiOS` / `JouleDB` | Razão física pela qual representações rivais perdem |
|---|---|---|---|
| **Regime I · Decodificação Fria Limitada por Largura de Banda e `SRAM` de Borda** | Decodificação em `Batch = 1..4` excedendo o cache `L2`/`L3` (`> 32 MB`), ou `SRAM` em bloco de `MCU`/`FPGA`/`Tensix` | `Block64-QAT` `JouleBit-LUT6` / `SIMD-LUT4` (anel `Q24` `i64`, `0.461-1.45 BPW`) | `f32` movimenta `69.41×` mais bytes de `DRAM`/token; `LUT6` vence por `1.22×` em velocidade / `1.18×` em `measured_j` no transbordo de L2 de `1 MB` do `Thor` |
| **Regime II · Pré-Preenchimento Limitado por Computação e Camadas Quentes em Cache** | Pré-preenchimento em `Batch >= 16-64`, pontuação `SQL` em lote ou camadas especialistas residentes em cache `<= 32 MB` | `[f32; 8]` `PinnedPairwiseF32` verticalmente vetorizado (`Ring R8`) ou sistólico `R3` com $K_{\text{tile}} \le 512$ | `FPU`s de hardware dedicadas $24 \times 24$ / $8 \times 8$ e Tensor Cores superam a coleta `LUT6` em `1.66×-4.75×` em velocidade e `1.64×-4.65×` em J com `H_proc = 0` |
| **Regime III · Otimização Multiescala, Física e Geometria** | Momentos do `AdamW` ($g^2 \sim 10^{-15}$), `RoPE`/softmax, `PDE`/`CAD`/cinemática robótica ($\kappa \le 10^{30}$) | `IEEE-754` `f32`/`f64` + `Dot2` sem `FMA` (`~106` bits) + `CORE-MATH` a `0.5 ULP` [3] | `Q24` zera `256 / 256` coordenadas pequenas do `AdamW` para `0`; `Dot2` fornece precisão compensada de `106` bits sem deriva de `FMA` |
| **Regime IV · Livros-Razão Termodinâmicos e Reduções Paralelas** | Somas `LedgerEnergyReceipt` no `JouleDB` ($10^{-21}\text{ J}$ a $10^{+120}\text{ J}$), liquidação de Merkle, all-reduce distribuído | `ExactF64Superaccumulator` (superacumulador de Kulisch `[u64; 68]` de `4,352` bits) | `f64` ingênuo alucina `-1.0 J` sob cancelamento e varia conforme a ordem das threads; `Q24` estoura; Kulisch é `100%` associativo e exato a `0.5 ULP` |

<div id="42-why-radix-3-ternary-alone-leaves-80-of-silicon-dark--and-the-r0-to-r8-atlas" class="anchor-alias" aria-hidden="true"></div>

### 4.2 Por que o ternário de base 3 isoladamente deixa `80%+` do silício no escuro, e o atlas de `R0` a `R8`

O argumento clássico de livros-texto a favor da aritmética ternária minimiza a economia de base $E(r, N) = r \cdot \lceil \log_r N \rceil$ em $r = e \approx 2.718 \implies 3$ [9]. Em silício físico real, essa derivação falha em quatro premissas independentes: (i) `SRAM`, `DRAM` e barramentos `CMOS` são fisicamente biestáveis ($r_{\text{phys}} = 2$), de modo que $\log_2 3 \approx 1.585$ bits/trit ou desperdiça `20.8%` dos estados de `2` bits, ou exige desempacotamento por divisão de `5` trits/byte (`243 / 256`); (ii) magnitudes unitárias $\{-1, 0, +1\}$ têm faixa dinâmica intragrupo nula para canais de cauda pesada; (iii) hipercubos cartesianos $\{-1, 0, +1\}^d$ sofrem perda de conformação/empacotamento em alta dimensão em relação aos empacotamentos esféricos ótimos 8D $E_8$ e 24D de Leech $\Lambda_{24}$ de Viazovska [10, 11]; e (iv) sintetizar aritmética ternária sem multiplicadores em uma `AMD Kria KV260` (`XCK26`) deixou **`1,248 / 1,248` (`100%`) multiplicadores dedicados `DSP48E2` de $27 \times 18$ bits no escuro**, assim como o desempacotamento ternário escalar deixa ociosa `80%+` da área de pastilha em `MXU`s de `TPU` e Tensor Cores de `GPU`.

![Diagrama técnico em dois painéis. Painel esquerdo: Extensão de bits do superacumulador binary64 de Kulisch de 4,352 bits (68 x u64 = 544 B) de 2^-2148 a 2^+2203 resolvendo [+10^120, +1.0, +2.87e-21, -10^120, -1.0] J para o valor exato +2.8709267e-21 J onde Q24 retorna -5.96e-8 J e f64 ingênuo retorna -1.0 J, ao lado do teto de inteiros exatos FP32 K_tile <= 512 (8,258,048 < 16,777,216 vs testemunha RNE 16,777,217). Painel direito: O atlas algébrico de nove anéis de R0 a R8 mapeando LUT6 booleana, reticulados E8/Leech, PoT/CSD diádicos, blocos sistólicos Pentary/MXINT8, RNS/NTT livres de transporte, Tropical/AdderNet, PGA de Clifford inteira, Propor-e-Certificar físico R7 e IEEE-754 reproduzível R8 sobre todas as 14 famílias globais de aceleradores.](/figures/numeric-regime-reconciliation/kulisch-and-r0-r8-rings.svg)

*Figura 2. Esquerda: Extensão do superacumulador exato `binary64` de Kulisch de `4,352` bits vs. cancelamento `-1.0 J` em `f64` ingênuo e o teto de exatidão inteira de Tensor Core $K_{\text{tile}} \le 512$ (`8,258,048 < 2^24`). Direita: Atlas algébrico de nove anéis (`R0` a `R8`) eliminando o silício ocioso em `14` famílias globais de malhas de computação ([`/hardware-constellation/`](/hardware-constellation/)). Uma [cópia em PNG](/figures/numeric-regime-reconciliation/kulisch-and-r0-r8-rings.png) é fornecida.*

Para não deixar nenhum hardware ocioso, o `waiOS` mapeia nove anéis algébricos e físicos (`R0` a `R8`) diretamente nas unidades nativas exatas de execução de `14` famílias globais de malhas de computação:

| ID do anel | Estrutura algébrica e representação | Densidade efetiva | Onde supera o ternário escalar $\{-1, 0, +1\}$ | Principais alvos nativos de silício |
|---|---|---|---|---|
| **`R0`** | Lógica booleana sub-bit / `BenesLUT6` ($\mathbb{F}_2^k \to \mathbb{F}_2$) | `0.0-0.5 BPW` | `0` `MAC`s em tempo de execução; compila habilidades cristalizadas diretamente em tabelas-verdade `LUT` de `64` bits ou estágios correspondência-ação `P4` | `FPGA`s (`XCK26`, `VU47P`, `XC7`, `iCE40`), `CGRA`s, `DPU`s `P4` `Pensando` |
| **`R1`** | `VQ` em reticulados $E_8$ de Gosset e Leech $\Lambda_{24}$ ($D_8^+$, `QuIP#`/`QTip` [11]) | `1.5-2.0 BPW` | Empacotamento esférico ótimo 8D/24D [10]; menor `MSE` de quantização em `< 2 BPW` via paridade exata `XOR + add` | Decodificação limitada por largura de banda em `CPU`s, `GPU`s, `LPU`s, `DRAM-PIM` `UPMEM`, `UMA` |
| **`R2`** | `PoT`, `APoT` / `CSD` diádicos ($\pm 2^{-a} \pm 2^{-b}$) e `LNS` | `2.0-4.0 BPW` | `shift + add` sem multiplicadores *com* faixa dinâmica de valores discrepantes de `48-96 dB` e `100%` de densidade de código em base 2 (`0` desempacotamento em base 3) | `FPGA`s sem `DSP`, `MCU`s bare-metal `Cortex-M`/`RISC-V`, valores discrepantes de `SSM`/atenção |
| **`R3`** | Pentário balanceado $\{-2..+2\}$ / `MXINT4` / `MXINT8` ($K_{\text{tile}} \le 512$) | `2.32-8.0 BPW` | Ativa `100%` dos Tensor Cores dedicados, `MXU`s de `TPU`, `DSP48E2`s (`2× INT8` SIMD), `XDNA 2` e `Hexagon HVX` com `H_proc = 0` | `TPU v4-v7`, `Blackwell`/`CDNA`, `Trainium`, `Groq LPU`, `Cerebras WSE-3`, `XCK26` |
| **`R4`** | `RNS` livre de transporte ($\prod \mathbb{Z}/m_i\mathbb{Z}$), `RRNS` e `NTT` em corpos finitos ($\mathbb{Z}_p$) | Modular exato | Canais `LUT` paralelos `O(1)` `100%` livres de transporte; autorrecuperação de raios cósmicos em `1` passagem (`RRNS`); `SSM`/`FHE`/`ZKP` exatos em $O(N\log N)$ | `FPGA`s `LUT6`, `PIM` `UPMEM`, `NPU`s fotônicas `WDM`, `VPU`s `Fabric`, silício espacial |
| **`R5`** | Semianel tropical $(\mathbb{Z}, \max, +)$ e `AdderNet` $L_1$ ($-\|W - X\|_1$) | `i8`/`i16` exato | `0` multiplicações por isomorfismo tropical de `ReLU`; resolve Viterbi/roteamento em uma única passagem de árvore de comparadores | `DPU`s `BlueField`/`Pensando`, `NPU`s de borda `Hailo`/`Ethos-U55`, árvores em `FPGA` |
| **`R6`** | `PGA` de Clifford inteira $\mathcal{G}(3,0,1)$ e quatérnios de Lipschitz $\mathbb{H}_{\mathbb{Z}}$ | Rotor exato | Equivariância exata de corpo rígido em $SE(3)$ com `4×-9×` menos parâmetros que matrizes $3 \times 3$ e `0` deriva | Robótica incorporada, gêmeos `MuJoCo`, `CAD`/`FEA`, geometria biomolecular |
| **`R7`** | Propor-e-Certificar Físico ($\mathcal{O}_{\text{phys}} \to C(z^*) \in \{0,1\}$) | `1` disparo/`p-bit`/qubit | Transforma amostradores ruidosos quânticos, fotônicos (`TFLN`/`MZI`), neuromórficos (`TTFS`), `p-bit` ou de organoides (`MEA`) em motores `H_res = 0` por meio de portas inteiras exatas de resíduo/testemunha | `QPU`s `IonQ`/`IBM`/`QuEra`/`D-Wave`, `Q.ANT`, `Loihi 2`/`Xylo`, `Extropic`, `FinalSpark` |
| **`R8`** | `IEEE-754` reproduzível e exato (`[f32; 8]` por pares, `Dot2`, Kulisch de `4,352b`) | `32-4,352 b` | Precisão relativa em `616` décadas, ganho de `1.66×-4.75×` na `FPU` quente em cache/em lote, `0` `ULP` de deriva, livros-razão de joules associativos e exatos | Todos os `SIMD` de `CPU` `IEEE-754` (`AVX-512`, `NEON`, `SVE2`, `RVV`, `VSX`, `LSX`) e `FPU`s de `GPU` |

---

<div id="5-eliminating-stranded-silicon-across-all-14-global-compute-fabric-families" class="anchor-alias" aria-hidden="true"></div>

## 5. Eliminando o silício ocioso em todas as `14` famílias globais de malhas de computação

Uma falha central de engenharia dos tempos de execução de formato único, sejam frameworks `BF16` exclusivos para `CUDA` ou tempos de execução de consulta ternária exclusivos para CPU, é o *silício ocioso* (stranded silicon): deixar ociosos colunas pagas de multiplicadores em hardware, arranjos sistólicos, motores vetoriais ou processadores de bancos em memória. A Tabela 5 mapeia os nove anéis do `waiOS` (`R0` a `R8`) em todas as **`14` famílias globais de malhas de computação** catalogadas em [`/hardware-constellation/`](/hardware-constellation/) (estado `Measured` em laboratório e especificações arquiteturais `Company-reported` / `Literature / Reported`):

| Família global de malha | Ecossistemas representativos de silício | Caminho de dados nativo em hardware | Anel(is) `waiOS` atribuído(s) e contrato de invariância |
|---|---|---|---|
| **1 · `TPU`s Sistólicas de Hiperescala e `ASIC`s Tensoriais** | Google Cloud `TPU v4-v7`, `Coral Edge TPU`, AWS `Trainium`/`Inferentia2`, Azure `Maia`, Huawei `Ascend` | `MXU`s sistólicas `128×128` / `256×256` `BF16 -> FP32` e `INT8 -> INT32` | **`R3`** (`MXU` de inteiros exatos em `FP32` com $K_{\text{tile}} \le 512$, `H_proc = 0`) + **`R8`** (reduções em `VPU`) |
| **2 · `LPU`s `SRAM` Determinísticas, `ASIC`s em Wafer e Fluxo de Dados** | Groq `LPU` (`230 MB` `SRAM`), Cerebras `WSE-3` (`44 GB` `SRAM`), SambaNova `RDU`, Tenstorrent `Tensix`, `MN-Core 2`, Furiosa `RNGD`, `Maverick-2` | Fluxos `VLIW` escalonados pelo compilador, `900k` núcleos espaciais em wafer, blocos `Tensix` de `5` RISC-V + `1.5 MB` `SRAM` | **`R1`** (`VQ` `E8` na `SRAM` do bloco), **`R3`** (bloco exato `INT8`/`MXFP`), **`R4`** (`RNS` por bloco) |
| **3 · Malhas `SIMT` e de Blocos Matriciais em `GPU`** | NVIDIA `Blackwell` (`sm_110` `Jetson Thor`, `B200`), AMD `CDNA3/4` e `RDNA 3.5` (`Radeon 8060S`), Apple `Metal 4`, Intel `Xe`/`Gaudi`, Qualcomm `Adreno 643` | Tensor Cores `IMMA` / `WMMA` / `simdgroup_matrix` + `SRAM` de grupo de trabalho `WGSL` + `SPIR-V` `OpSUDotAccSat` | **`R3`** (Tensor Core com $K_{\text{tile}} \le 512$), **`R0`/`R2`** (borboleta em `SRAM` de grupo de trabalho), **`R8`** (`[f32; 8]` e `Dot2`) |
| **4 · `NPU`s Espaciais de Cliente e Borda** | AMD `XDNA 2` (`AIE-ML v2`), Qualcomm `Hexagon v68-v79` (`HVX`+`HMX`), Apple `ANE`, `Hailo-8/10H` | Malhas de blocos `VLIW` `2D`, `HVX` de `1024b` (`103 GMAC/s` `Measured`), motores de grafos paletizados `LUT16` | **`R3`** (deslocamento-arredondamento exato `INT8 -> INT32`), **`R1`** (`lut16` paletizado), **`R5`** (norma $L_1$ espacial na `Hailo`) |
| **5 · `FPGA`s, `CGRA`s e Lógica Espacial** | AMD `Kria XCK26` (`117k` `LUT6` + `1,248` `DSP48E2`), `Virtex VU47P` (`9,024` `DSP48E2`), `Artix-7`, `Versal`, Intel `Agilex 7`, Lattice `iCE40`, Efficient `E1` | Malha `LUT` de `6` entradas + colunas dedicadas `DSP48E2` de $27 \times 18 \to 45$ bits + `BRAM`/`UltraRAM` | **`R0`** (`BenesLUT6` na malha `LUT`) **simultaneamente com `R3`** (empacotamento de via dupla `2× INT8` em todos os `1,248` `DSP48E2`s!) |
| **6 · `DPU`s em Rede e Enclaves** | NVIDIA `BlueField-3/4` (`DPA` `RISC-V` de `256` threads), AMD `Pensando` (`P4` `TCAM`+`SRAM`), Marvell `OCTEON 10`, AWS `Nitro` | Pipelines de correspondência-ação de pacotes em taxa de linha de `400-800 Gbps` e enclaves em hardware | **`R0`** (`BenesLUT6` compilado `1:1` para tabelas correspondência-ação `P4`) + **`R5`** (roteamento tropical em taxa de linha) |
| **7 · Processamento em Memória (`PIM`)** | `UPMEM` `DRAM-PIM` (`2,560` `DPU`s `RISC` de `32b` dentro de `DIMM`s `DDR4`, `> 2 TB/s`), SK Hynix `GDDR6-AiM`, Samsung `HBM-PIM` | Processadores de banco `RISC` sem multiplicador (`64 KB` `WRAM`/banco) e `MAC`s em nível de banco | **`R0`/`R1`/`R4`** (`RNS` livre de transporte + `BinaryHV` de `10,000` bits via `XOR+POPCNT` dentro dos bancos de `DRAM`) |
| **8 · Unidades de Processamento Quântico (`QPU`s)** | Íons aprisionados (`IonQ`, `Quantinuum`), supercondutores (`IBM Heron`, `IQM`, `Rigetti`), átomos neutros (`QuEra`, `Pasqal`), fotônicos (`Quandela`), `D-Wave` | Amostragem quântica nativa `GPI2`/`CZ`/bloqueio de Rydberg/`QUBO` | **`R7`** (proposta quântica $z^* \to$ porta digital inteira exata de testemunha $C(z^*) = 1$, `H_res = 0`) |
| **9 · Motores Fotônicos Clássicos Tensoriais e `NTT`** | `Q.ANT LENA` (`NPU` fotônica analógica em `TFLN`), `MZI` da Lightmatter, `NTT` óptica `Etile` da Optalysys | Mistura não linear de ondas ópticas, malhas `MZI` de Clements em $SU(N)$, Fourier/`NTT` óptica | **`R7`** (proposta óptica + resíduo iterativo digital $r = b - A\hat{x}$) e **`R4`** (`WDM` com `1` módulo/comprimento de onda) |
| **10 · Silício Neuromórfico Orientado a Eventos** | SynSense `Xylo Audio 3`, Intel `Loihi 2` (`Hala Point`), `SpiNNaker2`, BrainChip `Akida` | Núcleos síncronos inteiros `CuBa-LIF` (`Xylo`) e malhas assíncronas de disparos graduados | **`R3`** (`SNN` inteira `100%` determinística na `Xylo`) e **`R7`** (proposta de disparo `TTFS` + porta digital) |
| **11 · Silício Termodinâmico `p-bit`** | Extropic `X-0`/`Z-1` (ruído térmico de `p-bit`), Normal Computing `CN101` | Relaxação sub-limiar de Boltzmann/Gibbs em $k_B T$ e difusão de Ornstein-Uhlenbeck | **`R7`** (proposta de amostra de Gibbs em femtojoules controlada por verificação inteira exata de energia/restrição) |
| **12 · `TEE` Confidenciais e `VPU`s de `ZKP`/`FHE`** | Intel `TDX`, AMD `SEV-SNP`, NVIDIA `CC`, Fabric `VPU`, Cornami `TruStream`, Ingonyama | Criptografia de memória em hardware + `NTT` `Goldilocks`/`BabyBear`/`Mersenne31` e `TFHE` | **`R4`** (provas `ZK-STARK` via `NTT` em corpos primos) e **`R0`** (`BenesLUT6` $\equiv$ bootstrap programável de `TFHE`) |
| **13 · Plataformas de Biocomputação / Wetware** | FinalSpark `Neuroplatform`, Cortical Labs `CL1` | Organoides corticais vivos / culturas neurais sobre `MEA`s `CMOS` | **`R7`** (proposta de reservatório de trens de disparos biológicos estritamente colocada em quarentena atrás de `C(z^*) = 1` digital) |
| **14 · `ISA`s Vetoriais Globais de `CPU` e `MCU`s** | `x86_64` (`AMX`/`AVX-512`), `ARMv9` (`SME2`/`SVE2`), `RISC-V` (`RVA23` `RVV`), `s390x`, `OpenPOWER` (`MMA`), `LoongArch64`, `Cortex-M55` + `Ethos-U55` | Registradores vetoriais/matriciais de `128-1024b` e `MCU`s determinísticas em `SRAM`/`MRAM` | **`R0`-`R6` + `R8`** (exatidão bit a bit em `11` alvos `840d67d0...` e `Ring R8` `1407af32...`, `0` `ULP`) |

<div id="51-end-to-end-multi-regime-forward-backward-and-ledger-execution-flow" class="anchor-alias" aria-hidden="true"></div>

### 5.1 Fluxo de execução multirregime de ponta a ponta para propagação direta, retropropagação e livro-razão

Em um sistema autônomo real com carga de trabalho mista, combinando pré-preenchimento contínuo de prompts, decodificação autorregressiva de tokens para usuário único, atualizações online contínuas de pesos e liquidação criptográfica de energia, forçar um único formato numérico em todas as quatro fases impõe severas penalidades de latência, energia ou estabilidade numérica. Sob a Disciplina de Seleção Numérica de Quatro Regimes, um único ciclo de propagação direta, retropropagação e liquidação transita com limpeza entre representações sem jamais perder a reprodutibilidade bit a bit entre fabricantes:

1. **Fase de Pré-Preenchimento (`Batch = 64`, Regime II $\to$ `Ring R8` / `R3`):** Blocos de contexto de entrada executam em árvores `SIMD` `FPU` `[f32; 8]` verticalmente vetorizadas (`17.79-32.00 µs/tok`, `1.66×-4.75×` mais rápido que `LUT6`) ou em Tensor Cores sistólicos `INT8 -> FP32` com $K_{\text{tile}} \le 512$ (`8,258,048 < 2^24`, `0` erro de arredondamento).
2. **Fase de Decodificação (`Batch = 1` em `DRAM` fria / transbordo de L2 de `1 MB`, Regime I $\to$ `R0`/`R1`/`Q24`):** A geração autorregressiva de token único comuta para `JouleBit-LUT6` `Block64-QAT` comprimido em `69.41×` (`15,108 B` vs. `1,048,576 B` em `f32`) ou livros de código em reticulado `E8`, evitando estagnações de largura de banda de `DRAM` (`1.22×` mais rápido e `1.18×` menor `measured_j` via `TI INA238` no `Jetson Thor`).
3. **Fase de Otimização e Realimentação Cinemática (Regime III $\to$ `Ring R8` `f32`/`f64` + `Dot2`):** Pequenos gradientes retropropagados ($g \in [10^{-6}, 10^{-4}]$) atualizam os momentos do `AdamW` $v_t = \beta_2 v_{t-1} + (1 - \beta_2)g_t^2 \sim 10^{-15}$ em `f32`/`f64` do `IEEE-754` (`256 / 256` coordenadas preservadas vs. `0 / 256` em `Q24`), enquanto resíduos geométricos de alto número de condicionamento executam via `Dot2` de `106` bits sem `FMA`.
4. **Fase de Liquidação do Livro-Razão Termodinâmico (Regime IV $\to$ `ExactF64Superaccumulator`):** Leituras de energia em hardware de cada fase, estritamente segregadas por classe de telemetria (`measured_j` vs. `reported_j` vs. `est_j`), são reduzidas em superacumuladores de Kulisch `[u64; 68]` de `4,352` bits específicos de cada classe (`sum_receipt_joules_exact_kulisch`), garantindo concordância exata da raiz de Merkle a `0.5 ULP` em permutações arbitrárias de trabalhadores distribuídos.

<div id="52-summary-comparison-against-ideological-single-format-stacks" class="anchor-alias" aria-hidden="true"></div>

### 5.2 Comparação resumida contra pilhas ideológicas de formato único

| Critério de avaliação | Pilha `BLAS` Não Fixada Pura em `FP16`/`BF16` | Pilha Pura de Ponto Fixo `Q24` + Ternário Escalar | Pilha Reconciliada `waiOS` de Quatro Regimes + Nove Anéis (`R0`-`R8`) |
|---|---|---|---|
| **Deriva de `ULP` em `f32`/`f64` entre ISAs** | Deriva de `1-10+ ULP` entre `AVX-512` vs. `NEON` vs. cronogramas de threads | Evita `f32` proibindo completamente as `FPU`s de hardware | **Deriva de `0` `ULP` (`1407af32...`)** nas `10 / 10` `ISA`s conformes via árvores verticais `[f32; 8]` e `Dot2` |
| **Sobrevivência de Pequenos Gradientes no `AdamW` ($g = 10^{-6}$)** | `0%` em `FP16` sem escala (`< 6e-8`); `100%` em pesos mestres `FP32` | **`0 / 256` (`100%` de underflow para `0` em `Q24`)** | **`256 / 256` (`100%` vivos)** em `f32`/`f64` no Regime III |
| **Eficiência sob Transbordo de Cache de `1 MB` em `Batch = 1` (`Thor`)** | Transborda o cache de Nível 2 de `1 MB` (`65.69 µs`, `1,978.4 µJ` `measured_j` no `INA238`) | **`53.67 µs`, `1,677.4 µJ` `measured_j` no `INA238` (ganho de `1.22×` / `1.18×`)** | Encaminha automaticamente para `Block64` `LUT6` no Regime I (`1,677.4 µJ` `measured_j`) |
| **Pré-Preenchimento Quente em Cache / `Batch = 64` (`Zen 5`)** | Rápido (`~18 µs/tok`), `SIMD` horizontal não determinístico | Lento (`85.09 µs/tok`, `8,490.5 µJ` `reported_j` no `RAPL`) | **`17.91 µs/tok`, `1,825.9 µJ` `reported_j` no `RAPL` (ganho de `4.75×` / `4.65×`)** com `0` `ULP` |
| **Utilização de `DSP48E2` Dedicados / Tensor Cores** | Usa Tensor Cores com deriva `FP32` não associativa (`K > 512`) | **`0 / 1,248` (`0%`) `DSP48E2`s usados** (`100%` do silício ocioso) | **`100%` dos `DSP48E2` (`2× INT8`) e Tensor Cores (`K_tile <= 512`)** com `H_proc = 0` |
| **Livro-Razão Multiescala de Joules (`10^-21` a `10^+120 J`)** | Alucina **`-1.0 J`** sob cancelamento catastrófico | Satura/sofre underflow (`-5.96e-8 J`, sinal e escala errados) | **`+2.8709267e-21 J` exato** (`0.5 ULP` `RNE`, Kulisch de `544 B` `100%` associativo) |

---

<div id="6-falsification-criteria-and-open-engineering-boundaries" class="anchor-alias" aria-hidden="true"></div>

## 6. Critérios de falsificação e fronteiras abertas de engenharia

Cada afirmação matemática e microarquitetural neste estudo é acompanhada de um teste concreto de refutação (`NUM-F1` a `NUM-F6`) e de fronteiras explícitas em aberto:

| ID do falsificador | Afirmação sob teste | Condição concreta de refutação | Estado empírico atual e fronteira em aberto |
|---|---|---|---|
| **`NUM-F1`** · *Paridade `Ring R8` em IBM Z `s390x` Físico* | Nossa discrepância `f32` em `s390x` no `waiOS-H32` (`3.76e-6`) deveu-se a um bug de `TCG` no `qemu-s390x 5.1.0`, e o silício físico `z15`/`z16`/`z17` coincide bit a bit com `0.9999399566476458` e com `1407af32...` do `Ring R8` | Executar `h33_float_double_reconciliation_bench` em hardware nativo IBM `LinuxONE` (`z16`/`z17`) produz divergência `>= 1 ULP` em relação às outras `10` `ISA`s | Bug de `TCG` no emulador isolado; resumo inteiro `840d67d0...` já coincidiu em `s390x`; recibo `Ring R8` em hardware nativo `LinuxONE` está programado |
| **`NUM-F2`** · *Deslocamento do Cruzamento de Cache `LUT6` vs. `f32`* | `LUT6` supera a `FPU` `f32` em CPU apenas quando os pesos `f32` transbordam o cache local em lotes baixos (`Batch = 1..4`) | Em um modelo frio de `7B-70B` transmitido da `DRAM` (`4-140 GB` >> `192 MB` `SLC`) em `Batch = 1`, `f32` supera `Block64` `LUT6` em latência ou joules | Cruzamento verificado na escala de projeção única de `1.05 MB` (transbordo de L2 de `1 MB` no `Thor` vs. L2 quente de `32 MB` no `M3 Ultra`); curvas completas de cruzamento `INA238` multicamada em `70B` permanecem abertas |
| **`NUM-F3`** · *Guarda Subnormal / Entrada `BF16` Sistólica $K_{\text{tile}} \le 512$* | Blocos sistólicos `INT8`-em-`BF16 -> FP32` permanecem exatos (`0` arredondamento) em todas as ordens internas de árvore quando $|w|, |x| \le 127$ e $K_{\text{tile}} \le 512$ | Qualquer Tensor Core ou `MXU` de `TPU` de fabricante trunca significandos intermediários `FP32` abaixo de `24` bits (por exemplo, truncamento não documentado de acumulador de `19` bits semelhante ao `TF32`) | Exatidão do acumulador `FP32` de `24` bits provada em `KulischExactFloat.lean`; o autoteste de inicialização em hardware injeta a testemunha `16,777,216` vs. `16,777,217` para detectar modos de mantissa reduzida |
| **`NUM-F4`** · *Envelope de Estouro de Kulisch de `4,352` Bits* | `ExactF64Superaccumulator` (`[u64; 68]`) acumula milhões de valores ou produtos finitos `f64` com `0` arredondamento intermediário | Uma soma de $> 2^{55}$ termos máximos `f64` ($\pm 1.798 \times 10^{308}$) estoura os `57` bits de guarda de transporte acima de $2^{2147}$ | `[u64; 68]` fornece `4,352 - 4,291 = 61` bits superiores de guarda/sinal (`> 10^18` adições máximas de `10^308` antes de estouro de transporte); entradas não finitas `NaN`/`Inf` são explicitamente sinalizadas e rejeitadas |
| **`NUM-F5`** · *Integração Transcendental `CORE-MATH`* | A reprodutibilidade bit a bit entre `ISA`s no `Ring R8` estende-se de kernels racionais/produto escalar (`+`, `-`, `*`, `/`, `sqrt`, `Dot2`) às funções transcendentais de `Softmax`/`RoPE` | Chamar `f32::exp` ou `f32::sin` da `std` da plataforma diretamente introduz deriva de `0.5-2.0 ULP` entre `glibc` vs. `libSystem` | As primitivas racionais/GEMM/`Dot2`/Kulisch do `Ring R8` usam zero chamadas à `libm` da plataforma; portas polinomiais `CORE-MATH` completas em `#![no_std]` a `0.5 ULP` para `exp`/`sincos` estão em integração |
| **`NUM-F6`** · *Sobrecarga por Taxa de Rejeição de Amostrador Físico em `R7`* | O Propor-e-Certificar `R7` transforma hardware ruidoso quântico/fotônico/termodinâmico em motores `H_res = 0` via verificação digital $C(z^*) = 1$ | Quando o ruído físico do dispositivo leva a probabilidade de aceitação $\Pr[C(z^*) = 1] \to 0$, propostas repetidas gastam mais energia do que a resolução digital direta em `R0`-`R4` | Limitado por tetos em microjoules do `Cinder`: se propostas do oráculo `R7` falharem em $C(z^*) = 1$ dentro do orçamento, a execução recua deterministicamente para o cálculo digital exato em `R3`/`R4` |

---

<div id="references" class="anchor-alias" aria-hidden="true"></div>

## Referências

<ol data-refs>
<li>Open Interface Engineering, "Where Anti-Float Dogma Fails: Reconciling waiOS and JouleDB with the IEEE-754 Float and Double Ecosystems," <code>hardware-invariance</code> Horizon <code>waiOS-H33</code> (<code>crates/waios-rings/src/ieee754_repro.rs</code>), 2026. <a href="/hardware-constellation/">/hardware-constellation/</a></li>
<li>IEEE Computer Society, <i>IEEE Standard for Floating-Point Arithmetic (IEEE Std 754-2019)</i>, New York, July 2019. doi:10.1109/IEEESTD.2019.8766229</li>
<li>A. Sibidanov, P. Zimmermann, and S. Glondu, "The CORE-MATH project," in <i>29th IEEE Symposium on Computer Arithmetic (ARITH)</i>, pp. 26-34, 2022. arXiv:2202.04177.</li>
<li>C. S. Wallace, "A suggestion for a fast multiplier," <i>IEEE Transactions on Electronic Computers</i> EC-13(1), pp. 14-17, 1964; L. Dadda, "Some schemes for parallel multipliers," <i>Alta Frequenza</i> 34, pp. 349-356, 1965.</li>
<li>B. D. Rouhani, R. Zhao, A. More, M. Hall, A. Khodamoradi, S. Deng, D. Choudhary, M. Cornea, E. Dellinger, K. Denolf, et al., "Microscaling data formats for deep learning," Open Compute Project (OCP) specification and <i>arXiv:2310.10537</i>, 2023.</li>
<li>Open Interface Engineering, "Closing the Specification-to-Binary Trust Gap: Zero-Axiom Rust-to-Lean Functional Extraction and Six-Kernel Proof Replay," <code>proofs/WaiosProofs/KulischExactFloat.lean</code>, 2026. <a href="/papers/rust-to-lean-six-kernel-extraction/">/papers/rust-to-lean-six-kernel-extraction/</a></li>
<li>T. Ogita, S. M. Rump, and S. Oishi, "Accurate sum and dot product," <i>SIAM Journal on Scientific Computing</i> 26(6), pp. 1955-1988, 2005. doi:10.1137/030601818</li>
<li>U. W. Kulisch, <i>Computer Arithmetic and Validity: Theory, Implementation, and Applications</i>, 2nd ed., De Gruyter, Berlin, 2013; U. Kulisch and V. Snyder, "The exact dot product as basic tool for long interval arithmetic," <i>Computing</i> 91(3), pp. 307-313, 2011.</li>
<li>B. Hayes, "Third base," <i>American Scientist</i> 89(6), pp. 490-494, 2001.</li>
<li>M. S. Viazovska, "The sphere packing problem in dimension 8," <i>Annals of Mathematics</i> 185(3), pp. 991-1015, 2017; H. Cohn, A. Kumar, S. D. Miller, D. Radchenko, and M. Viazovska, "The sphere packing problem in dimension 24," <i>Annals of Mathematics</i> 185(3), pp. 1017-1033, 2017.</li>
<li>A. Tseng, J. Chee, Q. Sun, V. Kuleshov, and C. De Sa, "QuIP#: Even better LLM quantization with Hadamard incoherence and lattice codebooks," in <i>Proceedings of the 41st International Conference on Machine Learning (ICML)</i>, 2024. arXiv:2402.04396.</li>
</ol>
