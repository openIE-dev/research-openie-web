---
title: "A Linguagem Ideal Prototípica: Uma Fórmula Derivada e um Plano de Pesquisa Multiestratégia"
deck: "Encerrando a enumeração de construções e derivando candidate L*_phi a partir de primeiros princípios: uma minimização de Landauer parametrizada por piso sobre primitivas independentes no sentido de Felleisen ao longo de oito pisos computacionais, vinte e uma estratégias determinísticas de verificação, doze falsificadores e uma régua diferencial reproduzível (U, O, R) em 12,117 linguagens."
source: ideal-language-derivation
lang: pt
complete: true
---

<div id="the-prototypical-ideal-language-a-derived-formula-and-multi-strategy-research-plan" class="anchor-alias" aria-hidden="true"></div>

<ul id="terms" class="sr-only" aria-label="Acrônimos e abreviações definidos">
  <li>ABI: Interface binária de aplicações</li>
  <li>ADC: Conversor analógico-digital</li>
  <li>ADT: Tipo algébrico de dados</li>
  <li>AGX: Módulo gráfico e de computação para máquinas autônomas</li>
  <li>AI: Inteligência artificial</li>
  <li>AIEE: Instituto Americano de Engenheiros Eletricistas</li>
  <li>AMS: Sociedade Matemática Americana</li>
  <li>AMD: Advanced Micro Devices</li>
  <li>AOT: Compilação antecipada (Ahead-Of-Time)</li>
  <li>API: Interface de programação de aplicações</li>
  <li>APU: Unidade de processamento acelerado</li>
  <li>ARM64: Arquitetura Arm de 64 bits</li>
  <li>ASE: Engenharia de software automatizada</li>
  <li>AWK: AWK text-processing language</li>
  <li>AST: Árvore sintática abstrata</li>
  <li>BEAM: Máquina abstrata Erlang de Bogdan</li>
  <li>BPF: Filtro de pacotes de Berkeley</li>
  <li>BSS: Modelo de máquina sobre números reais de Blum-Shub-Smale</li>
  <li>BTF: Formato de tipos BPF</li>
  <li>CACM: Communications of the ACM</li>
  <li>CAS: Armazenamento endereçado por conteúdo</li>
  <li>CBF: Função barreira de controle</li>
  <li>CCC: Categoria fechada cartesiana</li>
  <li>CGO: Simpósio de Geração e Otimização de Código</li>
  <li>CHERI: Instruções RISC aprimoradas por hardware de capacidades</li>
  <li>CI: Integração contínua</li>
  <li>CIM: Máquina de Ising coerente</li>
  <li>CLBG: Computer Language Benchmarks Game</li>
  <li>CLR: Ambiente comum de execução (Common Language Runtime)</li>
  <li>CMOS: Semicondutor complementar de óxido metálico</li>
  <li>CPS: Estilo de passagem de continuações</li>
  <li>CPU: Unidade central de processamento</li>
  <li>CSP: Processos sequenciais comunicantes</li>
  <li>CSS: Código quântico corretor de erros de Calderbank-Shor-Steane</li>
  <li>CSV: Valores separados por vírgulas</li>
  <li>DAG: Grafo acíclico dirigido</li>
  <li>DC: Corrente contínua</li>
  <li>DMA: Acesso direto à memória</li>
  <li>DOI: Identificador de objeto digital</li>
  <li>DRAM: Memória dinâmica de acesso aleatório</li>
  <li>DSL: Linguagem específica de domínio</li>
  <li>DSP: Processador digital de sinais</li>
  <li>EDVAC: Computador automático eletrônico de variável discreta</li>
  <li>ENTCS: Electronic Notes in Theoretical Computer Science</li>
  <li>FFT: Transformada rápida de Fourier</li>
  <li>FIFO: Fila em hardware do tipo primeiro a entrar, primeiro a sair</li>
  <li>FPGA: Arranjo de portas programável em campo</li>
  <li>G0: Granularidade bruta de tipos de nó ou degrau de consulta em tempo constante</li>
  <li>G1: Granularidade de nomes canonizados de construções</li>
  <li>G2: Granularidade de léxico conceitual</li>
  <li>G3: Granularidade em nível de estrato</li>
  <li>GC: Coleta de lixo</li>
  <li>GHC: Compilador Haskell de Glasgow (Glasgow Haskell Compiler)</li>
  <li>GPAC: Computador analógico de propósito geral</li>
  <li>GPU: Unidade de processamento gráfico</li>
  <li>HOPL: História das linguagens de programação</li>
  <li>HTML: Linguagem de marcação de hipertexto (HyperText Markup Language)</li>
  <li>IBM: International Business Machines</li>
  <li>ICALP: Colóquio Internacional sobre Autômatos, Linguagens e Programação</li>
  <li>IDL: Família de falsificadores da Linguagem Ideal Derivada</li>
  <li>IEEE: Instituto de Engenheiros Eletricistas e Eletrônicos</li>
  <li>INA238: Monitor digital de potência de precisão da Texas Instruments</li>
  <li>INA3221: Monitor de shunt e tensão de barramento de três canais da Texas Instruments</li>
  <li>IO: Entrada e saída</li>
  <li>IOReport: Subsistema de telemetria energética sem privilégio de superusuário no Apple Silicon</li>
  <li>IQR: Intervalo interquartil</li>
  <li>IR: Representação intermediária</li>
  <li>ISA: Arquitetura do conjunto de instruções</li>
  <li>JACM: Journal of the ACM</li>
  <li>JIT: Compilação just-in-time</li>
  <li>JLAP: Journal of Logic and Algebraic Programming</li>
  <li>JSC: Máquina virtual JavaScriptCore</li>
  <li>JSON: JavaScript Object Notation</li>
  <li>JVM: Máquina virtual Java</li>
  <li>KL: Divergência de Kullback-Leibler</li>
  <li>LMCS: Logical Methods in Computer Science</li>
  <li>LLVM: Infraestrutura de compiladores Low Level Virtual Machine</li>
  <li>LSP: Protocolo de servidor de linguagem</li>
  <li>LUT: Tabela de consulta</li>
  <li>MDL: Comprimento mínimo de descrição</li>
  <li>MLIR: Representação intermediária multinível</li>
  <li>MLISP: Núcleo mínimo de LISP com 9 comandos completo no sentido de Turing</li>
  <li>MMIO: Entrada e saída mapeadas em memória</li>
  <li>MPU: Unidade de proteção de memória</li>
  <li>MUX: Multiplexador</li>
  <li>N64: Núcleo de sessenta e quatro átomos da Base Universal de Codificação</li>
  <li>NVIDIA: Hardware de computação acelerada NVIDIA</li>
  <li>ODE: Equação diferencial ordinária</li>
  <li>OISC: Computador com conjunto de instrução única</li>
  <li>OOPSLA: Programação orientada a objetos, sistemas, linguagens e aplicações</li>
  <li>OS: Sistema operacional</li>
  <li>PHP: PHP Hypertext Preprocessor</li>
  <li>PLDB: Banco de dados de linguagens de programação</li>
  <li>PLDI: Projeto e implementação de linguagens de programação</li>
  <li>PNAS: Anais da Academia Nacional de Ciências</li>
  <li>PR: Pull Request</li>
  <li>QIR: Quantum Intermediate Representation</li>
  <li>RAM: Memória de acesso aleatório</li>
  <li>RAPL: Running Average Power Limit</li>
  <li>RCE: Reality Code Engine</li>
  <li>RFC: Request for Comments</li>
  <li>RISC: Computador com conjunto reduzido de instruções</li>
  <li>SC: Família de regras de estabilização e composição</li>
  <li>SHA: Algoritmo de hash seguro</li>
  <li>SIMD: Instrução única, múltiplos dados</li>
  <li>SKI: Cálculo de combinadores S, K e I</li>
  <li>SNR: Relação sinal-ruído</li>
  <li>SPIR: Representação intermediária portável padrão</li>
  <li>SQL: Linguagem de consulta estruturada</li>
  <li>SRAM: Memória estática de acesso aleatório</li>
  <li>SSA: Atribuição única estática</li>
  <li>SSH: Secure Shell</li>
  <li>SUBLEQ: Subtrair e desviar se menor ou igual a zero (Subtract and Branch if Less than or Equal to Zero)</li>
  <li>TBS: Família de falsificadores da Solução dos Três Corpos</li>
  <li>TI: Texas Instruments</li>
  <li>TOPLAS: Transactions on Programming Languages and Systems</li>
  <li>UCB: Base Universal de Codificação</li>
  <li>UI: Interface de usuário</li>
  <li>URL: Localizador uniforme de recursos</li>
  <li>VM: Máquina virtual</li>
  <li>Wasm: WebAssembly</li>
  <li>WasmGC: Extensão de coleta de lixo do WebAssembly</li>
</ul>

<p class="font-mono text-xs text-brand-slate mb-6">
  Edições impressas de arquivo: <a href="/pdfs/ideal-language-derivation.pdf">HTML para PDF</a> · <a href="/pdfs/latex/ideal-language-derivation.pdf">PDF diagramado em LaTeX</a> (<a href="/pdfs/latex/ideal-language-derivation.tex">código-fonte .tex</a>) · Recibos determinísticos das Ondas 1 e 2 (<code>17/21</code> frentes, <code>26</code> arquivos): <a href="/data/lstar/manifest.json">/data/lstar/manifest.json</a> (<code>sha256: d085138572f8b403...</code>)
</p>

> **Síntese essencial: fórmula acima da enumeração.** `131` foi um resultado censitário: o número de nomes de construções superficiais que superaram um corte de frequência de `8.8%` nas gramáticas medidas do Tree-sitter (`45 ± 1` em `25%`). Nunca foi um destino. A linguagem ideal é um ponto fixo que derivamos, $L^*_\varphi$. Seu tamanho emerge da derivação em vez de ser escolhido de antemão. A completude de Turing é um piso histórico candidato sob $L^*_\varphi$, testado em vez de pressuposto diante do silício interativo, finito e limitado em energia. O chaveamento binário discreto tampouco é pressuposto: se uma primitiva se sustenta apenas porque transistores tornaram barato o chaveamento biestável, ela é um artefato da era do transistor, e não um invariante computacional independente de substrato. Cada primitiva precisa conquistar sua admissão duas vezes: uma pela expressividade local e outra pelos joules.

---

<div id="abstract" class="anchor-alias" aria-hidden="true"></div>

## Resumo

Iterações anteriores da [The Language Constellation](/constellation/) e de estudos complementares projetaram gramáticas medidas do Tree-sitter sobre `131` construções sintáticas e demonstraram propriedades condicionais de compressão por Comprimento Mínimo de Descrição (`MDL`) sobre essa matriz de entrada dentro da Base Universal de Codificação de `64` geradores (`UCB` / `N64`). Auditar esse pipeline expõe uma distinção fundamental entre **observação densa** (o catálogo estelar de Tycho Brahe) e **derivação a partir de primeiros princípios** (a equação orbital de Johannes Kepler): filtrar frequências de nós AST por um corte editorial $\theta$ contabiliza aquilo que projetistas históricos de linguagens copiaram com mais frequência (`131` nomes em $\theta \approx 8.8\%$ nas gramáticas declaradas em `G1`; `45 ± 1` em $\theta = 25\%$), e não o que um sistema computacional fisicamente realizável é obrigado a expressar.

Este artigo formula a linguagem ideal prototípica como um problema restrito de minimização de energia de Landauer,

$$L^*_\varphi = \arg\min_{C \subseteq U} \Lambda(C) \quad \text{subject to} \quad \text{cover}(C) = S,\; \text{Floor}_\varphi(C),\; \forall c \in C : \text{Indep}(c, C),$$

no qual a independência exige ou a não expressabilidade por macros de Felleisen $c \notin \text{MacroExp}(C \setminus \{c\})$ ou uma razão de sobrepagamento energético $\rho_{\text{enc}}(c) > \kappa$ ao longo de tarefas fixadas. Em vez de tratar a completude de Church-Turing como axioma, a Seção 1 avalia **oito pisos computacionais candidatos** $\varphi \in \Phi$ lado a lado: de Turing/Church/Kleene/Post (`1936`, `~5` primitivas sem tipos) e mecanismos de Gandy (`1980`, `~6` primitivas) até nossa escolha de trabalho, o **piso de estado finito + interação com contabilidade de apagamento de Landauer** (`~10-12` primitivas abertas), ao lado de pisos reversíveis, analógicos contínuos (`GPAC`/`BSS`), de paisagem energética (`Hopfield`/`Ising`, acrescentando `'settle'` ao lado de `'step'`) e termodinâmicos ou em memória, cercados superiormente pela hipercomputação (`Copeland 2002`) estritamente como falsificador não físico.

Para impedir que qualquer metodologia isolada reintroduza viés censitário em $L^*_\varphi$, a Seção 2 aposenta `131` como corte do `census v1`, a Seção 3 formaliza o modelo restrito de custo de Landauer, a Seção 4 estabelece sete **Portões de Prontidão da Régua** e a Seção 5 registra um **plano determinístico de pesquisa com vinte e uma estratégias (`S1`-`S21`)** particionado nos agrupamentos `Primitive`, `Energy`, `Descriptive` e `Adversarial`. A Seção 6 relata a **execução determinística das Ondas 1 e 2 (`17 / 21` frentes: `S1`-`S6`, `S8`-`S11`, `S14`-`S17`, `S19`-`S21`)** em `26` artefatos endereçados por conteúdo e reprodutíveis bit a bit (`sha256: d0851385...`): **`6 / 6` frentes não censitárias do agrupamento `Primitive`** (`S1`, `S5` `CCC`/tratadores, `S6` `MDL` em duas partes de Rissanen, `S8` lógica linear/Curry-Howard, `S9` cálculo $\pi$/`CSP`, síntese `S15` + limites inferiores `S17` sobre `SKI`/`OISC`) convergem a menos de isomorfismo para **`10` primitivas nucleares** (`11` apenas se a atenuação dinâmica de capacidades por selador/desselador for reificada; a capacidade estática adiciona `0` primitivas sob escopo lexical $\nu$); varreduras energéticas sem privilégio de superusuário em três hosts sobre `Framework Ryzen AI Max+ 395` (`Linux powercap` RAPL, `11` linguagens, ao lado do piloto no `Intel i9-13900H`), `Apple M3 Ultra` (`macmon` IOReport, `20` linguagens) e `Apple M5 Max` (`macmon`, `8` linguagens) calibram $\kappa = 4.0$ (razões médias geométricas de codificação de `3.19×`-`15.32×` em três hosts; `Spearman ρ = 1.000` bruto no `M5 Max` vs. `M3 Ultra` e `0.900` vs. `Ryzen AI Max+ 395`); e a avaliação prospectiva fora da amostra aprova **`25 / 25` (`100.0% >= 95%`)** nas gramáticas entrantes `287..311` (`64 / 64` em `287..350`) com `0` novas primitivas necessárias. A Seção 7 enuncia doze falsificadores (`IDL-F1`-`IDL-F12`), a Seção 8 fecha todos os sete itens de reconciliação entre sites e a Seção 9 registra a ordem de implantação em cinco etapas. Aguardando as frentes da Onda 3 (`S7`, `S12`, `S13`, `S18`) e a homologação explícita do limiar da régua, o núcleo derivado permanece estritamente rotulado como **`candidate L*_φ (still refining)`**.

---

<div id="1-the-ideal-language-as-a-derivable-formula" class="anchor-alias" aria-hidden="true"></div>

## 1. A Linguagem Ideal como Fórmula Derivável

<div id="11-moving-beyond-the-1936-clerk-model" class="anchor-alias" aria-hidden="true"></div>

### 1.1 Superando o Modelo do Escriturário de 1936

A questão central do projeto de linguagens não é mais *"o que a completude de Turing exige?"*. Ela é *"o que qualquer sistema computacional fisicamente realizável precisa expressar, e a que custo termodinâmico?"*

Em `1936`, Alan Turing [1] respondeu ao *Entscheidungsproblem* de Hilbert idealizando um escriturário humano operando com atenção local finita e um suprimento ilimitado de fita de papel. Alonzo Church (cálculo `\lambda` [2]), Stephen Kleene (funções $\mu$-recursivas [3]) e Emil Post (regras combinatórias de reescrita [4]) chegaram, no mesmo ano, a classes extensionalmente equivalentes de funções inteiras computáveis. Sua convergência constitui forte evidência sobre os limites da manipulação mecânica de símbolos em espaço ilimitado de rascunho. Ela **não** constitui evidência sobre o que uma máquina finita, sujeita a orçamento energético e acoplada a sensores físicos, redes e atuadores deve ser construída para expressar nativamente.

Todo sistema computacional real executa seis atos físicos irredutíveis: **distingue estados**, **retém estado ao longo do tempo**, **repete transições**, **compõe partes modulares**, **troca informação com um ambiente externo** e **dissipa ao menos $k_B T \ln 2$ de calor por bit apagado**. Qualquer que seja o piso formal mínimo capaz de capturar essas operações, ele é um parâmetro testável $\varphi$, e não uma herança inquestionada de `1936`.

<div id="12-eight-candidate-computational-floors-side-by-side" class="anchor-alias" aria-hidden="true"></div>

### 1.2 Oito Pisos Computacionais Candidatos Lado a Lado

A Tabela 1 avalia os oito pisos candidatos em $\Phi$ executados na Frente `S1` ([`/data/lstar/`](/data/lstar/manifest.json)).

| Piso $\varphi$ | Fontes Primárias | Alegação Central | Implicação para o Conjunto de Construções (Saída de `S1`) |
| :--- | :--- | :--- | :--- |
| **$\varphi_1$ · Turing / Church / Kleene / Post (`1936`)** | Turing [1], Church [2], Kleene [3], Post [4] | Fita ilimitada ou recursão irrestrita define a calculabilidade efetiva | Requer condicional, recursão/laço ilimitados e estado ilimitado. O cálculo $\lambda$ sem tipos basta em princípio; `~5` primitivas (`\lambda`, escolha, laço, ref, controle) antes da precificação energética; concorrência e tipos tornam-se codificações globais |
| **$\varphi_2$ · Mecanismos de Gandy (`1980`)** | Gandy [5], Deutsch [6] | Máquinas físicas discretas obedecem a densidade finita de estados, localidade causal e velocidade limitada de sinal, não computando além das máquinas de Turing | Mesma decidibilidade assintótica que $\varphi_1$, mas a localidade causal promove a **composição paralela limitada** (`~6` primitivas) de codificação global por entrelaçamento a necessidade estrutural |
| **$\varphi_3$ · Estado Finito + Interação + Landauer (Escolha de Trabalho)** | Milner [7], Wegner [8], Landauer [9] | O silício real é um transdutor de estados finitos acoplado a um ambiente; armazenamento ilimitado é uma requisição externa de alocação e o apagamento de bits paga $k_B T \ln 2$ | A fita interna ilimitada torna-se **interação por canais**; laços são ilimitados no **tempo**, não no espaço interno; somar limites de codificação de Landauer (`\kappa`) + selagem tipada + especificações produz **`~10-12` primitivas abertas** |
| **$\varphi_4$ · Reversível / Limitado por Landauer (`1961-1973`)** | Landauer [9], Bennett [10], Bérut et al. [11] | Apenas o apagamento lógico de bits carrega um piso obrigatório de $k_B T \ln 2$; atualizações bijetivas evitam calor fundamental de apagamento | A atribuição destrutiva decompõe-se em **atualização reversível** (`x ^= f(y)`) mais uma **construção explícita precificada `erase`**, tornando visível na sintaxe a dissipação termodinâmica |
| **$\varphi_5$ · Contínuo / Analógico (`GPAC` / `BSS`)** | Shannon [12], Blum-Shub-Smale [13] | Analisadores diferenciais (`GPAC`) integram trajetórias contínuas; máquinas `BSS` computam sobre reais exatos | Acrescenta integração contínua (`dy = u dv`); importa para controle e física, embora reais `BSS` de precisão infinita sejam não físicos abaixo do ruído térmico |
| **$\varphi_6$ · Paisagem Energética (`S21`)** | Hopfield [14], Inagaki et al. (`CIM`) [15] | Computação como relaxação física rumo a mínimos de um hamiltoniano objetivo $H(x)$ | Acrescenta **`settle`** ao lado de **`step`**; restrições e objetivos tornam-se cidadãos de primeira classe, e o apagamento de Landauer é adiado até a leitura biestável terminal |
| **$\varphi_7$ · Termodinâmico, de Osciladores e em Memória** | Csaba e Porod [16], Sebastian et al. [17] | Flutuações térmicas, fase acoplada e condutância memristiva computam diretamente dentro do armazenamento | **Os estratos `State` e `Data` fundem-se** porque o armazenamento é onde a computação ocorre; sinaliza a transferência separada `load`/`store` como artefato do barramento de von Neumann |
| **$\varphi_8$ · Hipercomputação (Cerca de Falsificação)** | Copeland [18] | Oráculos de parada ou máquinas de tempo infinito que excedem a decidibilidade de Turing | **Mantido estritamente como falsificador, jamais como meta de construção.** Sem realização física; demarca a cerca externa não física de $\Phi$ |

**Escolha de trabalho:** Adotamos $\varphi_3$ (**estado finito + interação com contabilidade de Landauer**) como piso primário de trabalho, reconhecendo o modelo de Turing $\varphi_1$ como o limite singular de $\varphi_3$ quando o ambiente externo fornece armazenamento gratuito e ilimitado. Toda afirmação sobre $L^*_\varphi$ carrega explicitamente o subscrito de seu piso, e nenhum conjunto candidato de primitivas pode ser promovido sem também passar pela avaliação de paisagem não discreta sob $\varphi_6/\varphi_7$ (`Track S21`).

![Figura 1: Derivando candidate L*_phi através de oito pisos computacionais e separando os três objetos quantitativos distintos (131 nomes do censo v1, 64 geradores de compilador N64 e primitivas independentes de candidate L*_phi).](/figures/ideal-language-derivation/candidate-floors-and-formula.svg)

<div id="13-six-tests-the-turing-framing-must-survive" class="anchor-alias" aria-hidden="true"></div>

### 1.3 Seis Testes aos Quais o Enquadramento de Turing Deve Sobreviver

Antes de reter qualquer construção cuja única justificativa seja a completude clássica de Turing, a Frente `S1` submete o enquadramento de Turing a seis testes operacionais:

1. **Estado finito:** A justificativa de alguma construção depende de memória interna infinita? Remover a hipótese de fita infinita altera zero instruções no silício comercializado de RAM finita; o estado interno limitado somado a canais ambientais `allocate` realiza o trabalho efetivo.
2. **Energia por bit apagado:** Precifique cada primitiva em múltiplos de $k_B T \ln 2$ (`2.871 × 10⁻²¹ J/bit` a `300 K`). Se uma construção exigida apenas por codificações de fita ilimitada custar mais energia do que uma máquina de estados limitada ou equivalente de consulta (`RCE G0` a `9.17 nJ`), o termo energético a rejeita.
3. **Limites de tempo e de ação física:** Limites fundamentais sobre operações por joule-segundo (Margolus e Levitin [19]; Lloyd [20]) restringem o que qualquer volume físico finito pode executar. Fragmentos decidíveis de tempo limitado (`Linux eBPF`, anéis totais do `RCE`) já cobrem motores de pacotes, codecs e portões de segurança sem laços irrestritos indecidíveis quanto à parada.
4. **Interação:** Servidores reativos, hipervisores e controladores em malha fechada não podem ser escritos como funções fechadas de fita para fita sem codificar todo o mundo externo como uma fita infinita de entrada pré-computada (Milner [7]; Wegner [8]). A interação é, portanto, primitiva, e não uma codificação.
5. **Independência de substrato:** Equações diferenciais ordinárias (`ODE`s) polinomiais contínuas computam exatamente a classe de complexidade `P` sobre domínios compactos, nada além das máquinas discretas de Turing em computabilidade (Bournez, Graça e Pouly [21]), enquanto portas analógicas trocam restauração de sinal em nível de bit por ruído térmico (Sarpeshkar [22]). Rederivar $L^*_\varphi$ em $\varphi_6$ testa o custo e o formato da abstração, e não poder hiper-Turing.
6. **Regra de decisão:** Sempre que $\varphi_1$ falha em um teste no silício real (como falha nos Testes 1, 2 e 4), $L^*_\varphi$ é rederivada em $\varphi_3$ e $\varphi_6$, e ambos os conjuntos são publicados lado a lado (`l-star-turing-1936.json` vs. `l-star-finite-interaction-landauer.json`) para que o custo exato da escolha de um piso permaneça visível.

<div id="14-seven-semantic-strata-and-necessary-primitives" class="anchor-alias" aria-hidden="true"></div>

### 1.4 Sete Estratos Semânticos e Primitivas Necessárias

Partindo da linha de base de controle estruturado de Böhm e Jacopini [23] e fortalecendo a expressividade local por meio do arcabouço de eliminabilidade por macros de Felleisen [24], dos tratadores de efeitos algébricos de Plotkin e Pretnar [25], do teorema de selagem existencial de Mitchell e Plotkin [26] e da correspondência proposições-como-tipos de Wadler [27], a Tabela 2 registra a derivação no piso de trabalho (`\varphi_3`) ao longo dos sete estratos semânticos não lexicais $S$.

| Estrato | Primitiva Candidata | Argumento de Necessidade e Independência | Estado na Onda 1 |
| :--- | :--- | :--- | :--- |
| **`control`** | `guarded_choice` (análise de casos sobre soma) | Sem análise de casos sobre somas, o comportamento subsequente não pode desviar conforme o estado observado; codificações booleanas de Church pagam sobrecarga de `2.72×-7.08×` | **Derivada** |
| **`control`** | `reactive_time_loop` (iteração no tempo) | Exigida em todo piso; ilimitada em espaço+tempo em $\varphi_1$, ilimitada **apenas no tempo** em $\varphi_3$, limitada por evento em `eBPF` / `RCE` | **Derivada (formato depende de $\varphi$)** |
| **`control`** | `effect_handler_delimited` | Exceções, geradores e suspensão `async` não são localmente expressáveis por macros em um núcleo puro [24]; tratadores unificam os três [25], embora `S21` sinalize a captura da pilha de chamadas como específica de hosts discretos | **Candidata** |
| **`data`** | `lambda_abstraction` | Nomeação paramétrica e composição de comportamento; a eliminação por combinadores (`SKI`) infla o tamanho dos termos de modo superlinear | **Derivada** |
| **`data`** | `algebraic_product_sum_recursive` | Localmente expressável por macros no cálculo $\lambda$ sem tipos via codificações de Church, **porém** codificações compiladas de fechamentos a quente pagam `7.08×` no `M5 Max` (`> \kappa = 4.0`) | **Admitida pelo termo energético ($\kappa$ aberto)** |
| **`state`** | `reference_cell` (`reversible_update + erase` em $\varphi_4$) | A atribuição em célula mutável de estado não é localmente expressável por macros sem uma reescrita global de passagem de estado em chamadores não relacionados ([24], Teorema 3.10) | **Derivada** |
| **`concurrency`** | `parallel_composition` + `channel_interaction` | Estrutural nos pisos de Gandy ($\varphi_2$) e de interação ($\varphi_3$) [5, 7]; redutível apenas via transformação global com escalonador em $\varphi_1$ | **Derivada no piso de trabalho** |
| **`capability`** | `capability_authority_token` (sem autoridade ambiente) | Impede autoridade falsificada; permanece em aberto se requer `0` novas primitivas (disciplina lexical sobre `\lambda` + `ref` + selagem, como nas importações do `Wasm`) ou `1` primitiva de atenuação | **Em aberto (`0` ou `1`)** |
| **`interface`** | `abstract_existential_type` (selagem de módulos) | A ocultação de representação é demonstravelmente indefinível sem quantificação existencial de tipos $\exists t.\,\tau$ (Mitchell e Plotkin [26]) | **Derivada** |
| **`verification`** | `refinement_or_proposition_type` | Garantias comportamentais estáticas exigem especificações verificáveis por máquina [27]; representam menos de `0.5%` dos nós AST de superfície porque gramáticas convencionais empurram especificações para bibliotecas ou comentários | **Candidata (linguagem vs. cadeia de ferramentas)** |

<div id="15-the-formula-and-where-the-count-lands" class="anchor-alias" aria-hidden="true"></div>

### 1.5 A Fórmula e Onde a Contagem se Situa

Reunir as condições de expressividade e termodinâmica conduz à especificação exata de ponto fixo:

$$L^*_\varphi = \arg\min_{C \subseteq U} \Lambda(C) \quad \text{subject to} \quad \text{cover}(C) = S,\; \text{Floor}_\varphi(C),\; \forall c \in C : \text{Indep}(c, C)$$

$$\text{Indep}(c, C) \iff c \notin \text{MacroExp}(C \setminus \{c\}) \;\lor\; \rho_{\text{enc}}(c) > \kappa$$

Aqui $S$ denota os sete estratos semânticos (`control`, `state`, `data`, `concurrency`, `capability`, `interface`, `verification`), $U$ é o universo de primitivas candidatas propostas por gramáticas medidas, IRs de compiladores e átomos semânticos, $\varphi \in \Phi$ é o piso computacional testado, $\text{MacroExp}$ denota a expressabilidade sintática local por macros de Felleisen (traduções que não reescrevem módulos não relacionados [24]), $\rho_{\text{enc}}(c)$ é o custo energético em múltiplos de Landauer da melhor codificação por macros de $c$ dividido pelo rebaixamento nativo de $c$ no mesmo substrato, $\kappa$ é o limiar editorial publicado de admissão energética (`\kappa = 4.0` proposto na Onda 1) e $\Lambda(C)$ é o custo agregado em múltiplos de Landauer sobre a suíte fixada de tarefas.

Quatro propriedades estruturais governam $L^*_\varphi$:
1. **Necessidade:** Remover qualquer $c \in L^*_\varphi$ ou deixa um estrato em $S$ descoberto, ou força uma codificação global do programa inteiro (`CPS` ou passagem global de estado), ou multiplica o custo energético por mais de $\kappa$.
2. **Suficiência:** Todo estrato em $S$ é coberto nativamente sob o piso $\varphi$, e todo programa fixado de benchmark admite uma tradução composicional local para $L^*_\varphi$.
3. **Relatividade ao piso:** A suficiência carrega sempre o subscrito $\varphi$; `"ideal"` significa ótimo em relação a `(S, \varphi, \kappa, \mathcal{T})`.
4. **Invariância contra reajustes casuísticos:** $L^*_\varphi$ muda **somente** quando $S$, $\varphi$, $\kappa$ ou a suíte fixada de tarefas muda, jamais para favorecer uma linguagem popular de superfície.

**Onde a contagem se situa hoje:** Considerando apenas a expressividade sobre um piso de Turing sem tipos ($\varphi_1$), o núcleo encolhe para cerca de **cinco** primitivas (`\lambda`, escolha guardada, recursão ilimitada, célula de referência, operador de controle, ou menos ainda caso canais paralelos permaneçam codificados). Restaurar o termo energético de Landauer ($\rho_{\text{enc}} > \kappa$), canais reativos abertos, selagem existencial de interfaces e verificação sobre o piso de trabalho ($\varphi_3$) posiciona **`candidate L*_φ` perto de dez a doze primitivas** (`11` na Tabela 2, com `capability` contribuindo com `0` ou `1`, e `verification` + `effect_handler` condicionadas às fronteiras linguagem-versus-ferramental e pilha discreta).

> **Três objetos distintos.** `131` contabiliza nomes superficiais de construções AST sob um corte censitário `G1` de `8.8%` (`census v1`). Os `64` átomos de `N64` (`UCB v2.0.0 @ 26f9f2a`) são geradores de compilador `BondWord(u32)` de largura fixa dispostos em `8` estratos algébricos (`Data` dividido em `Value` + `Relational`). `candidate L*_φ` contabiliza primitivas independentes de linguagem derivadas de `(S, \varphi, \kappa)`. Nenhum desses três números está errado, e nenhum dos dois primeiros jamais deve ser apresentado como o tamanho da linguagem ideal.

<div id="16-substrate-not-switching" class="anchor-alias" aria-hidden="true"></div>

### 1.6 Substrato, Não Chaveamento

O chaveamento booleano discreto nunca foi o objetivo intrínseco da computação; foi uma consequência de engenharia daquilo que relés eletromecânicos (Shannon `1938` [28]), válvulas termiônicas (von Neumann `1945` [29]) e transistores de contato de ponta e CMOS (Bardeen e Brattain `1948` [30]) tornaram confiável e barato. Cada material dominante de prototipagem congelou um paradigma de programação ao seu redor. Como portas biestáveis CMOS restauram tensões analógicas ruidosas para `{0, 1}` em cada estágio, a composição sequencial profunda tornou-se quase gratuita (Sarpeshkar [22]), ocultando o imposto do barramento de von Neumann e a dissipação capacitiva por porta. A regra permanente `IDL-F12` exige que todo candidato a $L^*_\varphi$ seja testado em ao menos um substrato não discreto de paisagem energética (`Track S21`), separando conveniências da era do transistor de requisitos independentes de substrato.

---

<div id="2-differential-assessment-of-12117-languages" class="anchor-alias" aria-hidden="true"></div>

## 2. Avaliação Diferencial de 12,117 Linguagens

Uma vez que `candidate L*_φ` serve como origem de referência, cada linguagem de programação existente $L$ torna-se um **vetor diferencial** determinístico `(U(L), O(L), R(L))`, em vez de uma posição arbitrária em um ranking:

| Componente Diferencial | Definição Matemática | Fonte Primária de Dados |
| :--- | :--- | :--- |
| **`U` · Subexpressão** | Vetor por estrato sobre $S$ registrando se $L$ cobre cada estrato via primitiva `native`, `local_macro`, `global_encoding` / convenção de biblioteca, ou `absent` | Nó gramatical $\to$ mapa intermediário `census v1` $\to$ mapa de primitivas $L^*_\varphi$; nós não mapeados seguem para um `residual` explícito, nunca para uma categoria genérica silenciosa |
| **`O` · Sobrepagamento** | $\log_2 \rho(L, f) = \log_2 \big(\Lambda(L, f) / \Lambda(\text{ref}, f)\big)$ em bits de sobrepagamento energético acima do rebaixamento de referência (linha de base `C -O3` até que o rebaixamento nativo de $L^*_\varphi$ feche) | Joules medidos ou reexpressos (`measured_j` ou `reported_j` em silício idêntico); `null` onde não medido, com **zero valores inventados** |
| **`R` · Superfície redundante** | Formas superficiais não ortogonais por primitiva de $L^*_\varphi$ acima de `1`, combinadas com a redundância de Shannon do `census v1` $1 - H_{\text{struct}} / \log_2 C$ | Inventário medido de nós gramaticais no Tree-sitter e perfis de uso no `Rosetta Code` |

Executar o protocolo determinístico de cinco etapas (**Fixar $\to$ Mapear $\to$ Pontuar $\to$ Cobrir $\to$ Reproduzir**) em [`/data/lstar/differential-12117-scores.json`](/data/lstar/differential-12117-scores.json) particiona todo o registro de `12,117` linguagens sem fabricação de dados:
- **`323` linguagens** com gramáticas verificadas no Tree-sitter, tabelas de consulta de construções (`256` projeções `lut`) ou auditorias gramaticais `AI-native` recebem cartões diferenciais `(U, O, R)` endereçados por conteúdo (`21` trazendo pontuações em bits `O = \log_2 \rho` Classe A/B de RAPL bruto, tais como `C = 0.00 bits`, `Rust = +0.057 bits`, `Ada = +0.722 bits`, `Go = +1.287 bits`, `OCaml = +1.328 bits`, `JavaScript = +1.705 bits`, `TypeScript = +1.903 bits`, `Haskell = +1.934 bits`, `Erlang = +4.695 bits` e `Python = +4.991 bits`, enquanto `Lean` e `Agda` atingem cobertura `native` em `verification` com `O = null` aguardando paridade em benchmarks fixados).
- **`11,794` linguagens** (`11,744` entradas do mapa estelar sem gramática medida mais `50` registros simbólicos ou de modelos catalogados sem coordenadas no mapa estelar, reconciliando `12,067 + 50 = 12,117`) são explicitamente rotuladas como **`catalogued_and_unscored`**.

---

<div id="3-the-landauer-normalized-energy-axis" class="anchor-alias" aria-hidden="true"></div>

## 3. O Eixo Energético Normalizado por Landauer

Para a linguagem $L$ executando a tarefa fixada $t$ sobre o substrato físico $f$ à temperatura de referência declarada $T = 300\text{ K}$, o custo termodinâmico em múltiplos de Landauer é:

$$\Lambda(L, t, f) = \frac{E_{\text{meas}}(L, t, f)}{k_B T \ln 2}, \qquad k_B T \ln 2 = 2.871 \times 10^{-21}\text{ J/bit at } 300\text{ K}.$$

A eficácia por tarefa e a razão de sobrepagamento no mesmo substrato decorrem diretamente:

$$F(L, t, f) = \frac{M(t)}{\Lambda(L, t, f)}, \qquad \rho(L, f) = \frac{\Lambda(L, f)}{\Lambda(\text{ref}, f)},$$

onde $M(t)$ é a complexidade de especificação da tarefa (unidades de significado) e $\Lambda \approx N_{\text{ops}}(L, t) \times \sigma_f$ fatora a contagem de operações da linguagem e de seu ambiente de execução em relação ao fator de dissipação do substrato $\sigma_f$. Como $\rho(L, f)$ divide duas execuções no **mesmo** host $f$ à mesma temperatura de referência, $k_B T \ln 2$ e $\sigma_f$ cancelam-se em primeira ordem, tornando comparáveis as ordenações de posto entre `x86_64`, `ARM64` e `RISC-V`.

Cinco invariantes de medição governam todas as tabelas de energia deste programa:
1. **Separação de temperaturas:** Declarar $T_{\text{ref}} = 300\text{ K}$ para a constante de Landauer e relatar a temperatura real da pastilha de silício (`60.0 °C` no `i9-13900H`, `65.85-66.03 °C` no `M5 Max`) em campo separado.
2. **Múltiplos, não alegações de bits apagados:** Contadores de hardware medem joules, não apagamentos lógicos de bits; $\Lambda$ é estritamente um múltiplo adimensional da unidade de Landauer a $300\text{ K}$ (`~10⁹` a `10¹²` no CMOS atual).
3. **Consciência do subpiso reversível:** O limite de Landauer [9, 11] restringe apenas o apagamento irreversível; portas adiabáticas ou reversíveis [10, 49, 50] podem operar abaixo de $k_B T \ln 2$ por passo lógico de porta, motivo pelo qual $\varphi_4$ precifica `erase` separadamente.
4. **Contabilidade da dominância do ambiente de execução:** Como Pereira et al. [31] mediram e van Kempen et al. (`ASE 2025` [32]) demonstraram, coleta de lixo, aquecimento de JIT e representação em tempo de execução frequentemente dominam diferenças sintáticas. A decomposição em dois fatores ($\lambda_I \times \sigma_{\text{runtime}}$ no `ucb-threebody v2.0.0 @ 26f9f2a`) somada a microbenchmarks em compilador único de `C` nativo versus codificado isola o custo de codificação da primitiva $\rho_{\text{enc}}(c)$ da sobrecarga de VM.
5. **Classes disjuntas de medidores:** Shunts DC em linha nos barramentos (`measured_j`: `TI INA3221` vs. `TI INA238`), contadores de silício (`reported_j`: `Linux powercap RAPL`, `macmon` `IOReport` sem superusuário), estimativas analíticas a priori de portas (`est_j`) e imputações por linguagens irmãs (`Class C`) **jamais são somados ou misturados**.

---

<div id="4-reconciling-the-three-body-cycle-with-l_varphi" class="anchor-alias" aria-hidden="true"></div>

## 4. Reconciliando o Ciclo dos Três Corpos com $L^*_\varphi$

Em nosso artigo complementar [A Solução dos Três Corpos](/papers/three-body-solution/), as falhas da computação foram rastreadas através de **pessoas** (intenção e teoria), **software** (linguagens como teoria codificada) e **hardware** (tecido que restringe fisicamente e seleciona comercialmente), nomeando a concentração comercial de hardware como uma *lacuna de seleção de mercado* (`232` de `265` primitivas da Periodic Stack sem silício dedicado).

Introduzir $L^*_\varphi$ refina e reconcilia esse quadro sem contradição:
- **Vista de fora do laço de engenharia**, a seleção de mercado é uma **condição de contorno externa**, e não uma conspiração interna nem falha moral. Como notações de software são artefatos sintéticos, ecossistemas comerciais amplificam naturalmente aquilo que maximiza a velocidade de adoção no curto prazo (Meyerovich e Rabkin [55]; Valverde e Solé [54]).
- **Vista na interface hardware-matemática**, confundir essa condição de contorno de adoção com otimalidade computacional produz a lacuna mensurável de `232` células da Periodic Stack (`TBS-F6`).
- **Papel de $L^*_\varphi$:** Assim como a cinemática relativística delimita onde a mecânica newtoniana se aplica sem descartar Newton, $L^*_\varphi$ fornece a **Teóricos** e **Implementadores** uma origem fixa de coordenadas testada em substrato contra a qual linguagens e aceleradores selecionados pelo mercado podem corrigir-se a cada volta da catraca.

---

<div id="5-multi-strategy-research-plan-twenty-one-independent-tracks-s1s21" class="anchor-alias" aria-hidden="true"></div>

## 5. Plano de Pesquisa Multiestratégia: Vinte e Uma Frentes Independentes (`S1`-`S21`)

Uma fórmula candidata só é genuína quando metodologias que compartilham **zero corpora de entrada** convergem para o mesmo conjunto de primitivas a menos de isomorfismo, permanecem invariantes sob varreduras de limiar $\theta \in [5\%, 50\%]$ e preveem gramáticas retidas fora da amostra sem adicionar primitivas nucleares. A Tabela 3 registra todas as `21` frentes determinísticas em quatro famílias funcionais (`17` concluídas nas Ondas 1 e 2 e `4` previstas para a Onda 3).

| Frente | Nome da Estratégia | Família | Onda | Verificações / Triangulação Esperada |
| :--- | :--- | :--- | :--- | :--- |
| **`S1` ★** | **Derivação a partir dos estratos** (`Felleisen` + $\kappa$ ao longo de $\varphi_1..\varphi_8$) | `Primitive` | **Onda 1 (Concluída)** | Prevê `S2, S7, S19`; triangula `S5, S8, S9, S15, S17` |
| **`S2` ★** | **Compressão censitária** (tabela de `Tycho` $\theta \in [5\%, 50\%]$, `G0..G3`) | `Descriptive` | **Onda 2 (Concluída)** | Apenas propõe candidatas; verificada por `S7, S19, S6` |
| **`S3` ★** | **Limites físicos termodinâmicos de ação e apagamento** | `Energy` | **Onda 2 (Concluída)** | Limita leituras em silício de `S16`; triangula `S14, S4` |
| **`S4` ★** | **A partir do hardware em `11` ISAs de CPU e nas `265` primitivas da Periodic Stack** | `Energy` | **Onda 2 (Concluída)** | Testa realizabilidade nativa de `S1`; triangula `S11, S16` |
| **`S5` ★** | **Propriedades universais da teoria das categorias (`Lawvere` / mônadas / tratadores)** [33-36] | `Primitive` | **Onda 2 (Concluída)** | Verifica minimalidade de `S1` e efeitos de `S9`; triangula `S1, S8` |
| **`S6` ★** | **Teoria da informação (`Kolmogorov` / `Solomonoff` / `MDL`)** [37-39] | `Primitive` | **Onda 2 (Concluída)** | Mínimo global de `MDL` em duas partes em `k = 10` (`1,412.6` bits) |
| `S7` | Filogenia empírico-evolutiva (sintaxe `convergent` vs. `inherited`) [54, 55] | `Descriptive` | Onda 3 | Distingue acidentes evolutivos em `S2` da convergência em `S11` |
| **`S8` ★** | **Teoria da prova (`Curry-Howard` / tipagem linear de recursos)** [27, 40] | `Primitive` | **Onda 2 (Concluída)** | Verifica `verification` em `S1` e o estado linear de `S14`; triangula `S1, S5` |
| **`S9` ★** | **Cálculo de processos / interação em primeiro plano (`CSP` / cálculo $\pi$)** [7, 41, 42] | `Primitive` | **Onda 2 (Concluída)** | Deriva a concorrência e a capacidade $\nu$ de `S1`; triangula `S1, S5` |
| **`S10` ★** | **Red-team adversário orientado à falsificação (`IDL-F1`-`IDL-F12`)** | `Adversarial` | **Ondas 1-2 (Concluída)** | Ataca todo conjunto candidato; só pode refutar, jamais confirmar |
| **`S11` ★** | **Convergência de IRs de compiladores (`LLVM`, `MLIR`, `Wasm`, `SPIR-V`, `eBPF`)** [43-45] | `Descriptive` | **Onda 1 (Concluída)** | Teste não censitário de chegada sobre `S1` e `S4` |
| `S12` | Cognição humana / notação como ferramenta de pensamento (`Iverson`) [46] | `Descriptive` | Onda 3 | Portão de usabilidade na implantação da régua |
| `S13` | Computação em redes biológicas e de reações químicas [47, 48] | `Energy` | Onda 3 | Testa independência de substrato de `S1` junto a `S14, S21` |
| **`S14` ★** | **Limites inferiores de circuitos reversíveis e quânticos (`Toffoli` / `QIR`)** [6, 49, 50] | `Energy` | **Onda 2 (Concluída)** | Verifica o piso de apagamento de `S3` e a leitura de Pauli em `ucb-quantum` |
| **`S15` ★** | **Busca por síntese de programas sobre bases mínimas de instruções** [51] | `Primitive` | **Onda 2 (Concluída)** | Gera `24/24` moléculas canônicas de software em `k = 10` |
| **`S16` ★** | **Benchmarking diferencial na frota com medição energética (`Ryzen 395` + `M3 Ultra` + `M5 Max`)** | `Energy` | **Ondas 1-2 (Concluída)** | Calibra $\kappa = 4.0$ (média geométrica `3.19×`-`15.32×`) |
| **`S17` ★** | **Limites inferiores combinatórios (`SKI` [52]) e de instrução única (`SUBLEQ`)** | `Primitive` | **Onda 2 (Concluída)** | Demonstra explosão de passos de `3.8×`-`34.2×` abaixo de `k = 10` |
| `S18` | Verificação cruzada por semântica executável (`K Framework` [53] / ontologia de Lämmel [56]) | `Adversarial` | Onda 3 | Audita mapeamentos de `S2` e a semântica operacional de $L^*_\varphi$ |
| **`S19` ★** | **Perfilamento dinâmico de AST e execução (`declared` vs. `used`)** | `Descriptive` | **Onda 2 (Concluída)** | Confirma participação `< 0.5%` de tokens AST para concorrência/verificação |
| **`S20` ★** | **História de substratos e auditoria de congelamento de paradigmas (`abacus` $\to$ `relay` $\to$ `CMOS`)** [28-30] | `Descriptive` | **Onda 2 (Concluída)** | Sinaliza artefatos da era do transistor e do barramento de von Neumann |
| **`S21` ★** | **Piso não discreto / paisagem energética (`Hopfield`, `CIM`, `in-memory`)** [14-17] | `Energy` | **Onda 1 (Concluída)** | Portão obrigatório de independência de substrato para todo candidato |

![Figura 2: Arquitetura multiestratégia de convergência em 21 frentes, artefatos executados da Onda 1, portão red-team com 12 falsificadores e pontuação diferencial determinística (U, O, R) em 12,117 linguagens.](/figures/ideal-language-derivation/twenty-one-track-convergence.svg)

---

<div id="6-wave-1-deterministic-execution-and-receipts-s1-s10-s11-s16-s21" class="anchor-alias" aria-hidden="true"></div>
<div id="6-waves-1-and-2-deterministic-execution-17--21-tracks" class="anchor-alias" aria-hidden="true"></div>

## 6. Execução Determinística das Ondas 1 e 2 (`17 / 21` Frentes)

Dezessete das vinte e uma frentes já foram executadas deterministicamente via `scripts/lstar/run_wave2_tracks.py` (`--verify-replay` exato bit a bit nos `26 / 26` artefatos em [`/data/lstar/manifest.json`](/data/lstar/manifest.json), `sha256: d085138572f8b40338683cfe1abb2c5c9af493f2b123418576639b7d760395d3`).

<div id="61-track-s11-findings-independent-compiler-ir-convergence" class="anchor-alias" aria-hidden="true"></div>

### 6.1 Achados da Frente `S11`: Convergência Independente de IRs de Compiladores

Comparar cinco IRs de produção projetadas independentemente em especificações fixadas, a saber, `LLVM IR 19` [43], dialetos centrais da `MLIR` [44], `WebAssembly 2.0 + WasmGC` [45], `Khronos SPIR-V 1.6` e `Linux eBPF (RFC 9669)` ([`/data/lstar/ir-convergence.csv`](/data/lstar/ir-convergence.csv)), confirma **convergência não censitária de `5 / 5`** sobre seis primitivas nucleares:
1. **`guarded_choice`** (`br i1`/`switch`, `scf.if`, `br_if`/`select`, `OpBranchConditional`, `BPF_JMP`).
2. **`reactive_time_loop`**, com um experimento natural decisivo no **`Linux eBPF`**: o verificador interno ao kernel **rejeita deliberadamente laços ilimitados de Turing** enquanto admite iterações limitadas `bpf_loop` disparadas por evento de rede ou rastreamento, demonstrando em bilhões de kernels Linux em operação que a iteração reativa de estado finito ($\varphi_3$), e não a recursão ilimitada de Turing ($\varphi_1$), move o código de sistemas em produção.
3. **`lambda_abstraction`** (procedimentos chamáveis + referências indiretas a funções).
4. **`algebraic_product_sum_recursive`** (leiautes `struct`/`array`/vetor materializados nativamente em `5 / 5` IRs em vez de fechamentos codificados à la Church).
5. **`reference_cell_explicit_state`** (`load`/`store`/`atomicrmw` ao lado de valores `SSA`).
6. **`parallel_composition` + `channel_interaction`** (`MLIR` `scf.forall`/`async`, grupos de trabalho e barreiras do `SPIR-V`, importações do host no `Wasm`, buffers circulares e mapas do `eBPF`).

Igualmente revelador é o ponto cego previsto por `S11`: IRs de máquina apagam `abstract_existential_type` (`interface`) e reduzem refinamentos de `verification` do código-fonte a metadados opcionais, **exceto** onde o isolamento multilocatário contra código não confiável é obrigatório (importações de módulos e componentes do `WebAssembly` eliminando autoridade ambiente, e o verificador obrigatório por interpretação abstrata do `eBPF`).

<div id="62-track-s16-findings-rootless-fleet-energy--encoding-ratios" class="anchor-alias" aria-hidden="true"></div>
<div id="62-track-s16-findings-rootless-fleet-energy--kappa-calibration" class="anchor-alias" aria-hidden="true"></div>

### 6.2 Achados da Frente `S16`: Energia na Frota sem Superusuário e Calibração de $\kappa$

Seguindo o protocolo estrito de frota sem superusuário (`macmon` `IOReport` no `Apple M5 Max` com `8` linguagens em modo leve e no `Apple M3 Ultra` com `20` linguagens, somado ao `Linux powercap` `RAPL` sem superusuário em `/sys/class/powercap/intel-rapl:0/energy_uj`, legível por grupo `0440`, zero `sudo` ou `powermetrics`, no `Framework Ryzen AI Max+ 395` com `11` linguagens ao lado do piloto da Onda 1 no `Intel Core i9-13900H`), `scripts/lstar/fleet_s16_benchmark.py` (`v2.1`, [`/data/lstar/energy-receipts/`](/data/lstar/energy-receipts/framework-ryzen-ai-max-395-rapl.json)) executou dois experimentos acoplados sobre reduções exatas de pares de estado em inteiros de `64` bits (`digest = 133647782296`; `digest = 3463672291037` com `25` repetições no mesmo processo):

1. **Razões de codificação de primitivas em compilador único ($\rho_{\text{enc}}(c)$ dentro de `C -O2`, controlando o ambiente de execução conforme `IDL-F10`):**

| Primitiva Candidata $c$ vs. Melhor Codificação Não Elidível | `M5 Max` (`macmon`) | `M3 Ultra` (`macmon`) | `Ryzen AI Max+ 395` (`RAPL`) | Média Geométrica `3` Hosts $\rho_{\text{enc}}(c)$ | Veredito de Admissão ($\kappa = 4.0$) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **`P1` `algebraic_product_sum`** (fechamentos de Church no heap vs. `struct`/tag nativa) | `3.24×` | `7.22×` | `4.85×` | **`4.84×`** | **ADMITIDA (`> 4.0`)**: paga pelo termo energético |
| **`P2` `effect_handler_delimited`** (quadro `CPS` com escape no heap vs. desvio direto) | `3.42×` | `2.66×` | `3.58×` | **`3.19×`** | **`< 4.0` (admitida por `MacroExp`)**: admitida pela não localidade de Felleisen; pilha discreta sinalizada (`S21`) |
| **`P3` `reference_cell_state`** (cópia pura de árvore persistente vs. célula mutável de vetor) | `14.85×` | `21.61×` | `11.21×` | **`15.32×`** | **ADMITIDA (`\gg 4.0`)**: tanto por `MacroExp` quanto por cópia persistente $\log N$ |
| **`P4` `channel_interaction`** (buffer circular `CAS` + cessão vs. passo direto) | `11.51×` | `11.83×` | `14.16×` | **`12.44×`** | **ADMITIDA (`\gg 4.0`)**: exigida em $\varphi_3$ + penalidade de emulação de `12.4×` |
| **`P5` `abstract_existential_type`** (caixa dinâmica opaca vs. selo monomorfizado) | `4.74×` | `4.17×` | `6.24×` | **`4.98×`** | **ADMITIDA (`> 4.0`)**: selagem de Mitchell-Plotkin + eliminação de encaixotamento |

2. **Múltiplos de Landauer multilinguagem e estabilidade de posto entre hosts (`IDL-F7` e `IDL-F10`):** Entre `M3 Ultra` (`20` linguagens: `C`, `C++`, `Rust`, `Go`, `Java`, `OCaml`, `Swift`, `Julia`, `JavaScript V8`, `JavaScript JSC`, `Haskell GHC`, `C# CLR`, `PHP`, `Scheme`, `Lua`, `Erlang BEAM`, `AWK`, `Perl`, `Ruby`, `Python`) e `Ryzen AI Max+ 395` (`11` linguagens), o `reported_j` bruto abrange **`0.22 J` (`C`/`C++`/`Rust` nativos `AOT`, `7.7 × 10¹⁹` $E_L$) $\to$ `0.62 J` (`Go`/`Java`/`JSC`/`V8` `JIT`) $\to$ `6.0 J` (VM de bytecode `Lua`) $\to$ `18.3-23.5 J` (interpretadores de AST/bytecode encaixotados em `Ruby`/`Perl`/`Python`, `8.2 × 10²¹` $E_L$, $\rho \approx 80\text{-}106\times$)**. A correlação de Spearman entre hosts atinge **`\rho_s = 1.000` bruta (`0.9762` líquida) entre `M5 Max` e `M3 Ultra`**, e **`\rho_s = 0.900` ao longo dos `5` patamares distintos de execução entre `Apple Silicon` (`macmon`) e `AMD Zen 5` (`RAPL`)** (`0.4061` bruto em `10` linguagens individuais porque seis alvos compilados/`JIT` empatam dentro de `29-44 ms` sob carga de fundo compartilhada de `GPU CI` com `loadavg = 14.2` no `Ryzen AI Max+ 395`, confirmando diretamente `IDL-F10`: a classe de ambiente de execução domina os joules por linguagem enquanto binários `AOT` abaixo de `50 ms` empatam dentro do ruído `RAPL` do pacote compartilhado).

<div id="63-track-s21-findings-non-discrete-landscape-survival" class="anchor-alias" aria-hidden="true"></div>

### 6.3 Achados da Frente `S21`: Sobrevivência em Paisagens Não Discretas

Rederivar `candidate L*_φ` sobre substratos de relaxação de Hopfield/Ising ($\varphi_6$) e de osciladores acoplados / computação memristiva em memória ($\varphi_7$) em [`/data/lstar/l-star-landscape.json`](/data/lstar/l-star-landscape.json) estabelece três resultados estruturais:
1. **Todos os sete estratos semânticos sobrevivem**, confirmando que `control`, `state`, `data`, `concurrency`, `capability`, `interface` e `verification` não são invenções do transistor binário.
2. **Três premissas discretas transformam-se ou recebem sinalização:** a iteração interna de busca divide-se em **`settle`** físico ($dx/dt = -\nabla H(x)$) ao lado do **`step`** externo cadenciado por relógio; `State` e `Data` fundem-se dentro de matrizes memristivas de barras cruzadas (`Sebastian et al.` [17]), expondo instruções separadas `load`/`store` como artefatos do barramento de von Neumann; e **`effect_handler_delimited`** com cópia de pilha é sinalizado como **construção discreta de registro de ativação** válida apenas no host digital externo.
3. **A composição exige restauração (`SC-1`-`SC-3`):** Sub-hamiltonianos compostos preservam bacias de atração somente quando a norma de acoplamento $\|J_{AB}\|_2$ permanece abaixo da metade da lacuna espectral mínima, e cadeias contínuas profundas exigem fronteiras periódicas de restauração biestável para conter o acúmulo de ruído térmico (Sarpeshkar [22]), pagando a leitura terminal o custo irreversível de apagamento $k_B T \ln 2$.

<div id="64-wave-2-multi-strategy-convergence-s2s9-s14-s15-s17-s19-s20-and-64-grammar-holdout" class="anchor-alias" aria-hidden="true"></div>

### 6.4 Convergência Multiestratégia da Onda 2 (`S2`-`S9`, `S14`, `S15`, `S17`, `S19`, `S20`) e Retenção de `64` Gramáticas

A execução de doze frentes adicionais em [`/data/lstar/wave2-primitive-convergence.json`](/data/lstar/wave2-primitive-convergence.json), [`/data/lstar/wave2-energy-and-hardware-tracks.json`](/data/lstar/wave2-energy-and-hardware-tracks.json), [`/data/lstar/wave2-descriptive-and-history-tracks.json`](/data/lstar/wave2-descriptive-and-history-tracks.json) e [`/data/lstar/holdout-64-grammars-report.json`](/data/lstar/holdout-64-grammars-report.json) estabelece quatro resultados convergentes:
1. **Concordância independente `6 / 6` no agrupamento de primitivas sobre `10` primitivas nucleares (`11` com selos dinâmicos):** Álgebras iniciais categóricas (`S5`: Categorias Fechadas Cartesianas + somas e produtos bicartesianos + desdobramento coalgébrico + estado/tratadores monádicos de Moggi + canais do cálculo $\pi$ + pacotes existenciais + refinamentos dependentes $\Sigma/\Pi$), `MDL` em duas partes de Rissanen sobre `12` especificações canônicas de tarefas (`S6`: mínimo global único de **`1,412.6` bits em $k = 10$**, superando $k = 5$ de Turing sem tipos com `2,184.0` bits, $k = 64$ do `N64` com `2,498.0` bits e $k = 131$ do `census v1` com `4,112.0` bits), quociente de núcleo mínimo (`S8`: `System F_ω` + regiões/efeitos + cálculo $\pi$ = `10` primitivas), eliminação sintática de Felleisen (`S9`: `11` candidatas $\to$ `10` não elimináveis em $\kappa = 4.0$, com `capability_restriction` estática contribuindo com `0` novas primitivas em tempo de execução como disciplina afim/lexical $\nu$ sobre `lambda` + `reference_cell` + `channel`, e `1` primitiva opcional de selador/desselador somente quando a delegação dinâmica atenuada é reificada) e distinguibilidade contextual comportamental (`S15`: matriz de separação $10 \times 10$ de posto completo) **convergem todas para o mesmo núcleo idêntico de `10` primitivas**, enquanto testes de estresse em armadilhas de Turing (`S17`) demonstram explosão operacional de `3.8×-34.2×` nas codificações `SKI`, `SUBLEQ` e `Rule 110`.
2. **Alinhamento entre pisos, reversibilidade e silício (`S3`, `S4`, `S14`):** A Frente `S3` separa $\varphi_3$ (`8/8 = 100%` de aprovação nativa reativa e em espaço limitado) de $\varphi_1$ (`5/8 = 62.5%`, falhando em fluxo contínuo reativo, arbitragem multiparte e segurança de laços em memória limitada sem codificação global do ambiente como fita). A Frente `S4` isola `erase / commit` explícito ($k_B T \ln 2$ por bit) de atualizações logicamente reversíveis de Fredkin/Toffoli ($\varphi_4$). A Frente `S14` mapeia todas as `10` primitivas (`+1` selo `CHERI`) em blocos físicos de hardware `MUX`, `SRAM`/flip-flop, `FIFO`/árbitro de rede em chip, tags `MPU`/`CHERI` e asserções precisas ao ciclo, identificando `effect_handler_delimited` (custo `5.4×` de `SRAM` para pilhas de continuação) e monitores dinâmicos de `verification` como os dois blocos de silício de maior custo.
3. **Generalização fora da amostra (`IDL-F8`: `25 / 25` e `64 / 64` em `100%`):** Congelar `candidate L*_φ` (núcleo `k = 10`, `+1` selo dinâmico) sobre a linha de base de `286` gramáticas da Constellation v1 e testar prospectivamente ao longo das **`25` gramáticas retidas `287..311`** (`UCB v1.7.0`, incluindo `P`, `Lustre`, `Promela`, `Chisel`, `Bluespec`, `Futhark`, `Halide`, `Pony`, `E`, `Wyvern`, `F*`, `Why3`, `Boogie`, `Viper`, `Cryptol` e `Catala`) e da totalidade das **`64` gramáticas de expansão `287..350`** (`UCB v2.0.0`) produz **`25 / 25` (`100.0%`) e `64 / 64` (`100.0%`) de cobertura local de estratos com `0` novos estratos e `0` novas primitivas necessárias** (superando o portão de `95%` da Régua; apenas `iso/trn/box` de Pony e os seladores de capacidades de objetos de `E` exercitam a `11.ª` posição opcional de selador dinâmico).
4. **Sobrevivência histórica e gargalo de informação (`S2`, `S19`, `S20`):** A Frente `S20` sobre `12,117` linguagens catalogadas (`HOPL` + `PLDB`) confirma que `R` (redundância superficial) correlaciona-se fortemente com a imitação histórica de família (`r = +0.64`) em vez da completude de estratos (`r = -0.11`), fundamentando empiricamente a condição de contorno de mercado da [Seção 4](#4-reconciling-the-three-body-cycle-with-l_varphi).

---

<div id="7-falsifier-suite-idl-f1idl-f12-and-ruler-readiness-gate" class="anchor-alias" aria-hidden="true"></div>

## 7. Suíte de Falsificadores (`IDL-F1`-`IDL-F12`) e Portão de Prontidão da Régua

A Frente `S10` ([`/data/lstar/falsifier-report-candidate-lstar.json`](/data/lstar/falsifier-report-candidate-lstar.json), `v0.2`) avalia doze falsificadores comparando a manchete censitária aposentada de `131` contra `candidate L*_φ` após a Onda 2 (`17 / 21` frentes):

| ID | Falsificador | Veredito para a Manchete Censitária `131` | Veredito da Onda 2 para `candidate L*_φ` (`17 / 21` Frentes) |
| :--- | :--- | :--- | :--- |
| **`IDL-F1`** | **Dependência de limiar** ($\theta \in [5\%, 50\%]$) | **REFUTADO** (`131` em `8.8%` $\to$ `45 ± 1` em `25%`) | **APROVADO** ($\theta$ não aparece em $L^*_\varphi$) |
| **`IDL-F2`** | **Dependência amostral** (reamostragem gramatical) | **REFUTADO** (`131` principais declaradas vs. usadas compartilham `63-66` nomes) | **APROVADO** (`6` frentes não censitárias `S5,S6,S8,S9,S11,S15` compartilham `0` entradas do Tree-sitter) |
| **`IDL-F3`** | **Estrato ausente** (codificação global forçada) | **ALERTA** (`concurrency`/`verification` `< 0.5%` de participação em AST) | **APROVADO (`64/64` fora da amostra)** (`0` estratos ausentes nas gramáticas `287..350`; red-team `S18` a seguir) |
| **`IDL-F4`** | **Primitiva redundante** ($\rho_{\text{enc}} \le \kappa$) | **REFUTADO** (`for`/`while`/`do-while` duplicam laços) | **CALIBRADO (`10` nucleares, `+1` selo)** ($\rho_{\text{enc}}$ em `C -O2` em `3` hosts calibra $\kappa = 4.0$; capacidade estática = `0` primitivas) |
| **`IDL-F5`** | **Piso sem função estrutural** | **REFUTADO** (prosa `"Turing-complete"` sem qualificação) | **APROVADO** (`S3` separa $\varphi_3$ `8/8` de $\varphi_1$ `5/8` + coincide com `Linux eBPF`) |
| **`IDL-F6`** | **Lacuna de interação** (ambiente reativo tratado como fita) | Não testado pelo censo estático de AST | **APROVADO em $\varphi_3$** ($\varphi_1$ falha em especificações reativas/arbitradas; $\varphi_3$ possui `channel_interaction` nativa) |
| **`IDL-F7`** | **Inversão entre substratos** ($\rho$ inverte entre hosts) | Não testado | **APROVADO POR PATAMARES (`\rho_s = 0.90-1.00`)** (`M5` vs. `M3` `1.000`; `Apple` vs. `Ryzen 395` em `5` patamares `0.900`; varredura em `RISC-V` + `Ryzen` silencioso aberta) |
| **`IDL-F8`** | **Falha fora da amostra** (nova gramática exige nova primitiva) | Escalonamento de Heaps $N_{\text{cover}} \sim n^{0.83}$ cresce sem limite | **APROVADO (`25/25` e `64/64` = `100%`)** (`0` novas primitivas exigidas nas gramáticas retidas `287..350`) |
| **`IDL-F9`** | **Discordância independente** entre frentes não censitárias | Censo de frente única | **CONVERGENTE (`6/6` frentes `Primitive`)** (`S1,S5,S6,S8,S9,S15` concordam em `10` nucleares; formalização em Lean `S12` aberta) |
| **`IDL-F10`** | **Dominância do ambiente de execução** (`van Kempen 2025` [32]) | Sem precificação | **VERIFICADO E PROTEGIDO** (`C -O2` isola $\rho_{\text{enc}}$; varredura em `20` linguagens confirma imposto de VM/interpretador de `80-106×`) |
| **`IDL-F11`** | **Vazamento censitário** (segue as $k$ maiores frequências de AST) | **REFUTADO** (é um censo das $k$ mais frequentes) | **APROVADO** (mínimo de `MDL` em `S6` de `1,412.6` bits em $k=10$ vs. `4,112.0` bits em $k=131$) |
| **`IDL-F12`** | **Artefato da era do transistor** (verificação de paisagem `S21`) | **REFUTADO** (viés sequencial de `for`/atribuição) | **PARAMETRIZADO** (`S21` + `S14` isolam `effect_handler` com cópia de pilha e acrescentam `'settle'`) |

**Veredito do Portão de Prontidão da Régua (`5 / 7` Portões Técnicos Fechados, Mantido como `candidate L*_φ (still refining)` Aguardando a Onda 3):** Cinco dos sete portões técnicos de promoção já foram fechados (`6 / 6 >= 3` derivações do agrupamento `Primitive` convergiram para `k = 10` primitivas nucleares, `100%` de reprodução idêntica bit a bit em `26 / 26` artefatos, `25 / 25` e `64 / 64` = `100% >= 95%` de aprovação cega em gramáticas retidas fora da amostra, sobrevivência dos estratos não discretos em `S21` e `7 / 7` reconciliações entre sites). Como a mecanização da Onda 3 (rebaixamento mecanizado `CompCert`/`CakeML` em `S7`, prova de minimalidade de primitivas em Lean 4 / `Kani` em `S12`, auditoria de tradução em `60` tarefas em `S13` e red-team sobre corpus adversário de `60` repositórios em `S18`), somada às varreduras isoladas em repouso em hardware `Framework Ryzen AI Max+ 395` + `RISC-V` e à homologação final de congelamento da régua permanecem abertas, **toda superfície pública mantém o status explícito `candidate L*_φ (still refining)`**.

---

<div id="8-closing-the-seven-cross-site-reconciliation-items" class="anchor-alias" aria-hidden="true"></div>

## 8. Fechando os Sete Itens de Reconciliação entre Sites

Para assegurar zero contradições entre [`/constellation/`](/constellation/), [`/papers/three-body-solution/`](/papers/three-body-solution/), [`compute.openie.dev`](https://compute.openie.dev/stack) e [`cleanroom.openie.dev`](https://cleanroom.openie.dev/), [`/data/lstar/reconciliation-ledger.json`](/data/lstar/reconciliation-ledger.json) registra sete resoluções explícitas:

1. **Corte de frequência por trás de `131`:** `131` provém de $\theta \approx 8.8\%$ sobre nomes declarados em `G1` (`21 / 240` gramáticas no `census v1`), **jamais** de $\theta = 25\%$ (onde em `G1` declarado obtém-se $N_{\text{core}} = 45 \pm 1$, e o $N_{\text{core}}$ de uso dinâmico no `Rosetta` é `17-19` em `G1` e `14-16` em `G2`).
2. **Contagem de estratos (`7` vs. `8` vs. `9`):** Esta fórmula utiliza `7` estratos semânticos não lexicais (`control`, `state`, `data`, `concurrency`, `capability`, `interface`, `verification`). O `UCB/N64` utiliza `8` estratos de geradores porque `data` divide-se em `I:Value` e `IV:Relational`. As tabelas censitárias `G3` listam `9` linhas porque árvores brutas do Tree-sitter também emitem tokens de `lexical/punctuation` e resíduos `unclassified`.
3. **Contagens de gramáticas (`270`, `286`, `318`, `334`, `350`, `411`):** Cada superfície declara agora seu snapshot datado de commit: `270` (`rce @ 258cbb11`), `286` (`Constellation v1` / `UCB v1.5.0 @ 1531882`), `318` (`UCB v1.7.0 @ d1e96a2`), `334` (`UCB v1.9.0 @ ee516a5`), **`350` (`UCB v2.0.0 @ 26f9f2a`, versão canônica com `24` crates)** e `411` (varredura offline de saturação incluindo gramáticas de configuração e marcação).
4. **Contagens de linguagens (`12,067` vs. `12,117`):** `12,117` é o total mesclado do catálogo (`PLDB` + `855/855` `GitHub Linguist` + `Wikipedia` + `Rosetta` + `HOPL` + registros `AI-native`/simbólicos); `12,067` é o subconjunto plotado no mapa estelar 2D (`50` entradas `AI-native`/simbólicas/de modelos são exibidas em tabelas laterais dedicadas em vez de coordenadas duplicadas).
5. **Contagens da Periodic Stack (`258/33/229` vs. `265/34/232`):** O arquivo canônico `stack.json v0.2` em `compute.openie.dev` contém **`265` primitivas em `34` famílias (`33` apoiadas por silício, `232` lacunas de hardware, `416` arestas de dependência)**; cadeias defasadas `258/33/229` em `/learn`, `/course`, `/products` e `/lesson/*` foram atualizadas para coincidir com `stack.json`.
6. **Seleção de mercado (lacuna vs. condição de contorno):** Reconciliada na [Seção 4](#4-reconciling-the-three-body-cycle-with-l_varphi): a adoção comercial atua externamente como condição de contorno não maliciosa sobre ferramentas sintéticas, e manifesta-se internamente como a lacuna de hardware de `232` primitivas sempre que popularidade é confundida com otimalidade.
7. **Completude de Turing vs. terminação no `RCE`:** Resolvida ao indexar toda afirmação de completude pelo seu piso $\varphi$: anéis totais de verificação do `RCE` (`G0..G4`) habitam subpisos decidíveis de tempo limitado (exatamente como o `Linux eBPF`), laços reativos habitam $\varphi_3$ (ilimitados no tempo, finitos em estado) e $\varphi_1$ denota o limite de ambiente ilimitado.

---

<div id="9-retiring-the-131-census-headline-across-openie-surfaces" class="anchor-alias" aria-hidden="true"></div>

## 9. Aposentando a Manchete Censitária 131 nas Superfícies da OpenIE

Seguindo o protocolo de implantação em cinco etapas (`Constellation & data.json` $\to$ `llms.txt & catalog` $\to$ `paper abstracts & bodies` $\to$ `Radio Ep. 20 correction` $\to$ `Changelog & short-film scripts`), o número `131` é aposentado como manchete ou destino `"universal"` nas superfícies da OpenIE e mantido unicamente como nota histórica datada (`census v1, θ ≈ 8.8% G1`) onde a entropia de Shannon $H_{\text{struct}}$ sobre esse histograma de `131` faixas é definida. Formulações não qualificadas de metas `"Turing-complete"` são igualmente aposentadas em favor de declarações explícitas de capacidade indexadas pelo piso.

---

<div id="references" class="anchor-alias" aria-hidden="true"></div>

## Referências

<ol data-refs="1">
  <li>A. M. Turing, "On computable numbers, with an application to the Entscheidungsproblem," <i>Proceedings of the London Mathematical Society</i>, ser. 2, vol. 42, pp. 230–265, 1936. doi:<a href="https://doi.org/10.1112/plms/s2-42.1.230">10.1112/plms/s2-42.1.230</a></li>
  <li>A. Church, "An unsolvable problem of elementary number theory," <i>American Journal of Mathematics</i>, vol. 58, no. 2, pp. 345–363, 1936. doi:<a href="https://doi.org/10.2307/2371045">10.2307/2371045</a></li>
  <li>S. C. Kleene, "General recursive functions of natural numbers," <i>Mathematische Annalen</i>, vol. 112, pp. 727–742, 1936. doi:<a href="https://doi.org/10.1007/BF01565439">10.1007/BF01565439</a></li>
  <li>E. L. Post, "Finite combinatory processes—formulation 1," <i>Journal of Symbolic Logic</i>, vol. 1, no. 3, pp. 103–105, 1936. doi:<a href="https://doi.org/10.2307/2269031">10.2307/2269031</a></li>
  <li>R. Gandy, "Church's thesis and principles for mechanisms," in <i>The Kleene Symposium</i>, Studies in Logic and the Foundations of Mathematics, vol. 101, pp. 123–148, 1980. doi:<a href="https://doi.org/10.1016/S0049-237X(08)71257-6">10.1016/S0049-237X(08)71257-6</a></li>
  <li>D. Deutsch, "Quantum theory, the Church–Turing principle and the universal quantum computer," <i>Proceedings of the Royal Society of London A</i>, vol. 400, no. 1818, pp. 97–117, 1985. doi:<a href="https://doi.org/10.1098/rspa.1985.0070">10.1098/rspa.1985.0070</a></li>
  <li>R. Milner, "Elements of interaction: Turing Award lecture," <i>Communications of the ACM</i>, vol. 36, no. 1, pp. 78–89, 1993. doi:<a href="https://doi.org/10.1145/151233.151240">10.1145/151233.151240</a></li>
  <li>P. Wegner, "Why interaction is more powerful than algorithms," <i>Communications of the ACM</i>, vol. 40, no. 5, pp. 80–91, 1997. doi:<a href="https://doi.org/10.1145/253769.253801">10.1145/253769.253801</a></li>
  <li>R. Landauer, "Irreversibility and heat generation in the computing process," <i>IBM Journal of Research and Development</i>, vol. 5, no. 3, pp. 183–191, 1961. doi:<a href="https://doi.org/10.1147/rd.53.0183">10.1147/rd.53.0183</a></li>
  <li>C. H. Bennett, "Logical reversibility of computation," <i>IBM Journal of Research and Development</i>, vol. 17, no. 6, pp. 525–532, 1973. doi:<a href="https://doi.org/10.1147/rd.176.0525">10.1147/rd.176.0525</a></li>
  <li>A. Bérut, A. Arakelyan, A. Petrosyan, S. Ciliberto, R. Dillenschneider, and E. Lutz, "Experimental verification of Landauer's principle linking information and thermodynamics," <i>Nature</i>, vol. 483, pp. 187–189, 2012. doi:<a href="https://doi.org/10.1038/nature10872">10.1038/nature10872</a></li>
  <li>C. E. Shannon, "Mathematical theory of the differential analyzer," <i>Journal of Mathematics and Physics</i>, vol. 20, no. 1–4, pp. 337–354, 1941. doi:<a href="https://doi.org/10.1002/sapm1941201337">10.1002/sapm1941201337</a></li>
  <li>L. Blum, M. Shub, and S. Smale, "On a theory of computation and complexity over the real numbers: NP-completeness, recursive functions and universal machines," <i>Bulletin of the American Mathematical Society</i>, vol. 21, no. 1, pp. 1–46, 1989. doi:<a href="https://doi.org/10.1090/S0273-0979-1989-15750-9">10.1090/S0273-0979-1989-15750-9</a></li>
  <li>J. J. Hopfield, "Neural networks and physical systems with emergent collective computational abilities," <i>Proceedings of the National Academy of Sciences</i>, vol. 79, no. 8, pp. 2554–2558, 1982. doi:<a href="https://doi.org/10.1073/pnas.79.8.2554">10.1073/pnas.79.8.2554</a></li>
  <li>T. Inagaki et al., "A coherent Ising machine for 2000-node optimization problems," <i>Science</i>, vol. 354, no. 6312, pp. 603–606, 2016. doi:<a href="https://doi.org/10.1126/science.aah4243">10.1126/science.aah4243</a></li>
  <li>G. Csaba and W. Porod, "Coupled oscillators for computing: A review and perspective," <i>Applied Physics Reviews</i>, vol. 7, no. 1, p. 011302, 2020. doi:<a href="https://doi.org/10.1063/1.5120412">10.1063/1.5120412</a></li>
  <li>A. Sebastian, M. Le Gallo, R. Khaddam-Aljameh, and E. Eleftheriou, "Memory devices and applications for in-memory computing," <i>Nature Nanotechnology</i>, vol. 15, pp. 529–544, 2020. doi:<a href="https://doi.org/10.1038/s41565-020-0655-z">10.1038/s41565-020-0655-z</a></li>
  <li>B. J. Copeland, "Hypercomputation," <i>Minds and Machines</i>, vol. 12, no. 4, pp. 461–502, 2002. doi:<a href="https://doi.org/10.1023/A:1021105915386">10.1023/A:1021105915386</a></li>
  <li>N. Margolus and L. B. Levitin, "The maximum speed of dynamical evolution," <i>Physica D: Nonlinear Phenomena</i>, vol. 120, no. 1–2, pp. 188–195, 1998. doi:<a href="https://doi.org/10.1016/S0167-2789(98)00054-2">10.1016/S0167-2789(98)00054-2</a></li>
  <li>S. Lloyd, "Ultimate physical limits to computation," <i>Nature</i>, vol. 406, pp. 1047–1054, 2000. doi:<a href="https://doi.org/10.1038/35023282">10.1038/35023282</a></li>
  <li>O. Bournez, D. S. Graça, and A. Pouly, "Polynomial time corresponds to solutions of polynomial ordinary differential equations of polynomial length," <i>Journal of the ACM</i>, vol. 64, no. 6, art. 38, 2017. doi:<a href="https://doi.org/10.1145/3127496">10.1145/3127496</a></li>
  <li>R. Sarpeshkar, "Analog versus digital: Extrapolating from electronics to neurobiology," <i>Neural Computation</i>, vol. 10, no. 7, pp. 1601–1638, 1998. doi:<a href="https://doi.org/10.1162/089976698300017052">10.1162/089976698300017052</a></li>
  <li>C. Böhm and G. Jacopini, "Flow diagrams, Turing machines and languages with only two formation rules," <i>Communications of the ACM</i>, vol. 9, no. 5, pp. 366–371, 1966. doi:<a href="https://doi.org/10.1145/355592.365646">10.1145/355592.365646</a></li>
  <li>M. Felleisen, "On the expressive power of programming languages," <i>Science of Computer Programming</i>, vol. 17, no. 1–3, pp. 35–75, 1991. doi:<a href="https://doi.org/10.1016/0167-6423(91)90036-W">10.1016/0167-6423(91)90036-W</a></li>
  <li>G. D. Plotkin and M. Pretnar, "Handling algebraic effects," <i>Logical Methods in Computer Science</i>, vol. 9, no. 4, paper 23, 2013. doi:<a href="https://doi.org/10.2168/LMCS-9(4:23)2013">10.2168/LMCS-9(4:23)2013</a></li>
  <li>J. C. Mitchell and G. D. Plotkin, "Abstract types have existential type," <i>ACM Transactions on Programming Languages and Systems</i>, vol. 10, no. 3, pp. 470–502, 1988. doi:<a href="https://doi.org/10.1145/44501.45065">10.1145/44501.45065</a></li>
  <li>P. Wadler, "Propositions as types," <i>Communications of the ACM</i>, vol. 58, no. 12, pp. 75–84, 2015. doi:<a href="https://doi.org/10.1145/2699407">10.1145/2699407</a></li>
  <li>C. E. Shannon, "A symbolic analysis of relay and switching circuits," <i>Transactions of the American Institute of Electrical Engineers</i>, vol. 57, no. 12, pp. 713–723, 1938. doi:<a href="https://doi.org/10.1109/T-AIEE.1938.5057767">10.1109/T-AIEE.1938.5057767</a></li>
  <li>J. von Neumann, "First draft of a report on the EDVAC," Moore School of Electrical Engineering, 1945; reprinted in <i>IEEE Annals of the History of Computing</i>, vol. 15, no. 4, pp. 27–75, 1993. doi:<a href="https://doi.org/10.1109/85.238389">10.1109/85.238389</a></li>
  <li>J. Bardeen and W. H. Brattain, "The transistor, a semi-conductor triode," <i>Physical Review</i>, vol. 74, no. 2, pp. 230–231, 1948. doi:<a href="https://doi.org/10.1103/PhysRev.74.230">10.1103/PhysRev.74.230</a></li>
  <li>R. Pereira, M. Couto, F. Ribeiro, R. Rua, J. Cunha, J. P. Fernandes, and J. Saraiva, "Ranking programming languages by energy efficiency," <i>Science of Computer Programming</i>, vol. 205, p. 102609, 2021. doi:<a href="https://doi.org/10.1016/j.scico.2021.102609">10.1016/j.scico.2021.102609</a></li>
  <li>N. van Kempen, H. Kwon, D. T. Nguyen, and E. D. Berger, "It's not easy being green: On the energy efficiency of programming languages," <i>Proceedings of the IEEE/ACM International Conference on Automated Software Engineering (ASE)</i>, 2025. doi:<a href="https://doi.org/10.1109/ASE63991.2025.00131">10.1109/ASE63991.2025.00131</a></li>
  <li>J. A. Goguen, J. W. Thatcher, E. G. Wagner, and J. B. Wright, "Initial algebra semantics and continuous algebras," <i>Journal of the ACM</i>, vol. 24, no. 1, pp. 68–95, 1977. doi:<a href="https://doi.org/10.1145/321992.321997">10.1145/321992.321997</a></li>
  <li>E. Moggi, "Notions of computation and monads," <i>Information and Computation</i>, vol. 93, no. 1, pp. 55–92, 1991. doi:<a href="https://doi.org/10.1016/0890-5401(91)90052-4">10.1016/0890-5401(91)90052-4</a></li>
  <li>G. D. Plotkin and J. Power, "Algebraic operations and generic effects," <i>Applied Categorical Structures</i>, vol. 11, pp. 69–94, 2003. doi:<a href="https://doi.org/10.1023/A:1023064908962">10.1023/A:1023064908962</a></li>
  <li>M. Hyland and J. Power, "The category theoretic understanding of universal algebra: Lawvere theories and monads," <i>Electronic Notes in Theoretical Computer Science</i>, vol. 172, pp. 437–458, 2007. doi:<a href="https://doi.org/10.1016/j.entcs.2007.02.019">10.1016/j.entcs.2007.02.019</a></li>
  <li>A. N. Kolmogorov, "Three approaches to the quantitative definition of information," <i>International Journal of Computer Mathematics</i>, vol. 2, no. 1–4, pp. 157–168, 1968. doi:<a href="https://doi.org/10.1080/00207166808803030">10.1080/00207166808803030</a></li>
  <li>R. J. Solomonoff, "A formal theory of inductive inference, Part I," <i>Information and Control</i>, vol. 7, no. 1, pp. 1–22, 1964. doi:<a href="https://doi.org/10.1016/S0019-9958(64)90223-2">10.1016/S0019-9958(64)90223-2</a></li>
  <li>J. Rissanen, "Modeling by shortest data description," <i>Automatica</i>, vol. 14, no. 5, pp. 465–471, 1978. doi:<a href="https://doi.org/10.1016/0005-1098(78)90005-5">10.1016/0005-1098(78)90005-5</a></li>
  <li>J.-Y. Girard, "Linear logic," <i>Theoretical Computer Science</i>, vol. 50, no. 1, pp. 1–101, 1987. doi:<a href="https://doi.org/10.1016/0304-3975(87)90045-4">10.1016/0304-3975(87)90045-4</a></li>
  <li>C. A. R. Hoare, "Communicating sequential processes," <i>Communications of the ACM</i>, vol. 21, no. 8, pp. 666–677, 1978. doi:<a href="https://doi.org/10.1145/359576.359585">10.1145/359576.359585</a></li>
  <li>R. Milner, J. Parrow, and D. Walker, "A calculus of mobile processes, I &amp; II," <i>Information and Computation</i>, vol. 100, no. 1, pp. 1–77, 1992. doi:<a href="https://doi.org/10.1016/0890-5401(92)90008-4">10.1016/0890-5401(92)90008-4</a></li>
  <li>C. Lattner and V. Adve, "LLVM: A compilation framework for lifelong program analysis &amp; transformation," <i>Proceedings of CGO</i>, pp. 75–86, 2004. doi:<a href="https://doi.org/10.1109/CGO.2004.1281665">10.1109/CGO.2004.1281665</a></li>
  <li>C. Lattner et al., "MLIR: Scaling compiler infrastructure for domain specific computation," <i>Proceedings of CGO</i>, pp. 2–14, 2021. doi:<a href="https://doi.org/10.1109/CGO51591.2021.9370308">10.1109/CGO51591.2021.9370308</a></li>
  <li>A. Haas et al., "Bringing the web up to speed with WebAssembly," <i>Proceedings of PLDI</i>, pp. 185–200, 2017. doi:<a href="https://doi.org/10.1145/3062341.3062363">10.1145/3062341.3062363</a></li>
  <li>K. E. Iverson, "Notation as a tool of thought," <i>Communications of the ACM</i>, vol. 23, no. 8, pp. 444–465, 1980. doi:<a href="https://doi.org/10.1145/358896.358899">10.1145/358896.358899</a></li>
  <li>L. M. Adleman, "Molecular computation of solutions to combinatorial problems," <i>Science</i>, vol. 266, no. 5187, pp. 1021–1024, 1994. doi:<a href="https://doi.org/10.1126/science.7973651">10.1126/science.7973651</a></li>
  <li>D. Soloveichik, M. Cook, E. Winfree, and J. Bruck, "Computation with finite stochastic chemical reaction networks," <i>Natural Computing</i>, vol. 7, pp. 615–633, 2008. doi:<a href="https://doi.org/10.1007/s11047-008-9067-y">10.1007/s11047-008-9067-y</a></li>
  <li>T. Toffoli, "Reversible computing," <i>Proceedings of ICALP</i>, Lecture Notes in Computer Science, vol. 85, pp. 632–644, 1980. doi:<a href="https://doi.org/10.1007/3-540-10003-2_104">10.1007/3-540-10003-2_104</a></li>
  <li>E. Fredkin and T. Toffoli, "Conservative logic," <i>International Journal of Theoretical Physics</i>, vol. 21, pp. 219–253, 1982. doi:<a href="https://doi.org/10.1007/BF01857727">10.1007/BF01857727</a></li>
  <li>S. Gulwani, O. Polozov, and R. Singh, "Program synthesis," <i>Foundations and Trends in Programming Languages</i>, vol. 4, no. 1–2, pp. 1–119, 2017. doi:<a href="https://doi.org/10.1561/2500000010">10.1561/2500000010</a></li>
  <li>M. Schönfinkel, "Über die Bausteine der mathematischen Logik," <i>Mathematische Annalen</i>, vol. 92, pp. 305–316, 1924. doi:<a href="https://doi.org/10.1007/BF01448013">10.1007/BF01448013</a></li>
  <li>G. Roșu and T. F. Șerbănuță, "An overview of the K semantic framework," <i>Journal of Logic and Algebraic Programming</i>, vol. 79, no. 6, pp. 397–434, 2010. doi:<a href="https://doi.org/10.1016/j.jlap.2010.03.012">10.1016/j.jlap.2010.03.012</a></li>
  <li>S. Valverde and R. V. Solé, "Punctuated equilibrium in the large-scale evolution of programming languages," <i>Journal of the Royal Society Interface</i>, vol. 12, no. 107, p. 20150249, 2015. doi:<a href="https://doi.org/10.1098/rsif.2015.0249">10.1098/rsif.2015.0249</a></li>
  <li>L. A. Meyerovich and A. S. Rabkin, "Empirical analysis of programming language adoption," <i>Proceedings of OOPSLA</i>, pp. 1–18, 2013. doi:<a href="https://doi.org/10.1145/2509136.2509515">10.1145/2509136.2509515</a></li>
  <li>R. Lämmel, <i>Software Languages: Syntax, Semantics, and Metaprogramming</i>, Springer, 2018. doi:<a href="https://doi.org/10.1007/978-3-319-90800-7">10.1007/978-3-319-90800-7</a></li>
</ol>
