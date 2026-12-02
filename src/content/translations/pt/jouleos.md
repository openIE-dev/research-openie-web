---
title: "A Busca pelo JouleOS"
deck: "Uma revisão de como sistemas operacionais, conjuntos de instruções e sandboxes de agentes são compostos hoje, e os requisitos que uma máquina deve cumprir para escalonar, medir e recusar um agente sob um orçamento de energia — acompanhada da instanciação Horizon H65 (@ db58d86) em seL4 Microkit 2.1.0 de 43-PD + 3-VM (3.81 MiB, 28 portas passivas sem escrita, 744/744 rodadas após reinicialização a frio e 115 teoremas Quad-Stack / 189 totais em Lean 4.36.0)."
lang: "pt"
source: "jouleos"
complete: true
---

<div id="the-search-for-jouleos" class="anchor-alias" aria-hidden="true"></div>

<div id="abstract" class="anchor-alias" aria-hidden="true"></div>

## Resumo

Este estudo revisa como kernels, sistemas de construção, convidados e conjuntos de instruções são compostos hoje, mostra que nenhum deles torna a energia uma condição para a ação de um agente e lista requisitos verificáveis para uma máquina que o faça, concluindo na Seção 15 com o estado medido do JouleOS até o **Horizon `H65` (`@ db58d86` / `0166305`)** (`seL4 Microkit 2.1.0` de `43`-PD + `3`-VM em `3.81 MiB`, `1,323` objetos CapDL, `28` portas passivas sem escrita, `744 / 744` rodadas após reinicialização a frio em `12 / 12` execuções de inicialização dupla e `115` teoremas Quad-Stack / `189` totais em `WaiosProofs` livres do axioma da escolha em `Lean 4.36.0` sob `I1 = 128 µJ`).

**Em palavras simples**

1. Os computadores de hoje empilham muitas camadas separadas, e agentes de IA são adicionados no topo sem alterar o que está por baixo.
2. Nenhuma dessas camadas pergunta, antes que um agente aja, quanta energia a ação consumirá ou se ela é permitida.
3. Uma máquina construída para agentes deve medir a energia, atribuir a cada agente um orçamento estrito e recusar qualquer ação que o viole.

Computadores são hardware. Software é engenharia aplicada escrita para esse hardware sob restrições.

---

<div id="1-what-this-study-is" class="anchor-alias" aria-hidden="true"></div>

## 1. O que é este estudo

Este estudo é o relato da malha de computação existente e do software escrito para ela. Os problemas dessa malha e desse software constituem o ponto central. Uma máquina que escalone, meça e recuse um agente sob lei não existe na pilha tal como ela é composta hoje. A necessidade enunciada por esses problemas é uma solução da espécie do JouleOS. Este estudo não é um documento desse projeto.

Trata-se de uma revisão de como a computação segura é composta hoje. É um guia de projeto sobre o que uma máquina deve enunciar caso se pretenda que um agente seja escalonado, medido e recusado sob lei. Não é uma classificação de kernels. Não é um lema sobre computação verde.

A regra de ordenação empregada ao longo de todo o texto é declarada uma única vez. Entre sistemas que passam no teste de corretude de uma tarefa, os sistemas são ordenados pela energia até a conclusão, em joules. Latência, contagens de tokens e pontuações em benchmarks não são a unidade que decide se uma ação é permitida.

<div id="terms-used-here" class="anchor-alias" aria-hidden="true"></div>

### Termos usados aqui

A implementação de referência em software é o caminho de software que testa uma afirmação do estudo sem síntese em placa ou medição de encapsulamento. O valor da informação é o ganho esperado no retorno de uma decisão ao observar uma grandeza antes de decidir (R. A. Howard, "Information Value Theory," IEEE Transactions on Systems Science and Cybernetics 2(1), 1966, doi:10.1109/TSSC.1966.300074). Quando uma afirmação se apoia na análise não publicada dos autores da OpenIE, o texto o declara explicitamente. Trata-se de uma definição ou de uma leitura, não de prova por caminho privado.

A ordem didática e os seis contratos provêm da análise não publicada da pilha feita pelos autores da OpenIE, traçada antes de qualquer destino receber nome. Cada posicionamento de um sistema nomeado apoia-se na própria página pública desse sistema, citada onde aparece.

Os padrões que dão nome ao cronograma, à lei, à confirmação e à escada de isolamento são especificações públicas em rascunho em transaction.science: [eoc.transaction.science](https://eoc.transaction.science/), [jcp.transaction.science](https://jcp.transaction.science/), [joulecontract.transaction.science](https://joulecontract.transaction.science/) e [sandbox.transaction.science](https://sandbox.transaction.science/). O JouleOS é nomeado onde uma solução dessa natureza constitui a resposta exigida pelos problemas.

---

<div id="2-the-view-that-assumes-the-floor-is-fixed" class="anchor-alias" aria-hidden="true"></div>

## 2. A visão que pressupõe que o piso é fixo

Muitos projetos formulam uma visão sobre o problema da segurança de agentes pressupondo que uma camada subjacente é fixa. O kernel permanece. O modelo de processos permanece. O caminho de instalação permanece. O agente é encapsulado. O invólucro é o produto. Dois casos concretos já presentes no material de origem ilustram essa classe.

<div id="21-nvidia-openshell-on-top-of-an-existing-agent" class="anchor-alias" aria-hidden="true"></div>

### 2.1 NVIDIA OpenShell sobre um agente existente

Em 28 de setembro de 2026, a NVIDIA anunciou a Open Agent Safety Platform. O OpenShell é o tempo de execução seguro de código aberto dessa plataforma. O blog técnico público e o comunicado a investidores descrevem uma sandbox, um supervisor externo à carga de trabalho do agente, controles de política e um monitor opcional fora de banda chamado Sentry que pode executar em unidades de processamento de dados BlueField. O agente permanece um processo filho. O sistema operacional host e sua lei privilegiada permanecem sendo o piso. O OpenShell define fronteiras para agentes executados em processadores centrais. O Sentry adiciona monitoramento e quarentena a partir de um domínio de silício separado quando há hardware BlueField presente. O OpenShell pode executar sem esse hardware. O mecanismo comum é claro: a segurança é um tempo de execução sobreposto a uma pilha de agentes existente, não uma reescrita da lei da máquina.

Fontes para este posicionamento: NVIDIA Technical Blog, "Add Runtime Controls to AI Agents with NVIDIA OpenShell," 28 de setembro de 2026 (https://developer.nvidia.com/blog/add-runtime-controls-to-ai-agents-with-nvidia-openshell/); comunicado de imprensa a investidores da NVIDIA datado de 28 de setembro de 2026 (https://investor.nvidia.com/news/press-release-details/2026/NVIDIA-Launches-Open-Agent-Safety-Platform-to-Secure-Agents-From-Testing-to-Deployment/default.aspx); documentação do NVIDIA OpenShell sobre como gateway, supervisor e sandbox dividem controle e imposição (https://docs.nvidia.com/openshell/dev/about/how-it-works).

<div id="22-openhuman-a-rust-harness-whose-core-stays-on-the-host" class="anchor-alias" aria-hidden="true"></div>

### 2.2 OpenHuman: um arcabouço em Rust cujo núcleo permanece no host

O OpenHuman é um arcabouço de agentes de código aberto com núcleo em Rust, licenciado sob GPL-3.0 e descrito em seu README como beta inicial (https://github.com/tinyhumansai/openhuman). O mesmo núcleo executa um aplicativo de desktop, uma interface de navegador, um cliente de terminal e uma biblioteca incorporável. Os números de densidade presentes nesse README são medições de memória oriundas das próprias varreduras de frota e medições de partida a frio do projeto.

O projeto de sandbox descrito nos próprios pull requests e documentos de segurança do projeto é o mecanismo comum que importa aqui. Os backends de sandbox chamam-se None, Local e Docker. O modo Local usa Landlock no Linux, Seatbelt no macOS ou AppContainer no Windows, com um fallback documentado sem efeito onde o host não fornece jaula. O modo Docker executa contêineres efêmeros com padrões endurecidos quando esse caminho é selecionado. ReadOnly resolve para None na imposição de execução: não adiciona uma jaula. Ferramentas elevadas como git, install, gerenciamento de docker e operações de processos são definidas para sair da jaula e executar no caminho do host. O núcleo sempre executa no host. O agente só é confinado onde o arcabouço opta por confinar a execução de ferramentas. O kernel do host e seu modelo de processos permanecem sendo o piso.

Fontes: README do OpenHuman (https://raw.githubusercontent.com/tinyhumansai/openhuman/main/README.md); pull request 3261 do OpenHuman descrevendo backends de sandbox e o caminho elevado (https://github.com/tinyhumansai/openhuman/pull/3261); página de arquitetura de segurança do OpenHuman (https://tinyhumans.gitbook.io/openhuman/developing/architecture/security).

<div id="23-the-class-not-the-brand" class="anchor-alias" aria-hidden="true"></div>

### 2.3 A classe, não a marca

OpenShell e OpenHuman não são os únicos membros dessa classe. São duas instâncias nomeadas. O mecanismo comum é o mesmo. Constrói-se uma visão de segurança de agentes tratando o software privilegiado sob o agente como algo já encerrado. Mixture of Limits (mistura de limites) não pode ser apenas um supervisor ao lado desse arranjo encerrado. Metabolic Intelligence (inteligência metabólica) não pode ser apenas um modelo mais barato atrás do mesmo caminho de instalação. O piso precisa fazer parte da revisão.

---

<div id="3-the-teaching-line-silicon-to-human-interface" class="anchor-alias" aria-hidden="true"></div>

## 3. A linha didática: do silício à interface humana

Antes de qualquer nome de produto, ensine-se a linha. Os autores da OpenIE chamam-na de pilha didática. É uma ordem de ensino, não um censo de produtos. De baixo para cima:

1. Silício
2. Chip
3. Placa
4. Firmware
5. Conjunto de instruções
6. Abstração de hardware
7. Sistema operacional
8. Compilador e tempo de execução
9. Programas
10. Interface humana

O silício é o material. O chip é esse circuito enquanto peça. A placa é o chip com alimentação, relógios, memória e conectores. Esses três formam o computador. Eles existem esteja ou não presente qualquer programa.

O firmware é o primeiro software escrito para essa placa. Ele inicializa a placa e conversa com os dispositivos nela montados. É engenharia aplicada. Não é uma camada do silício.

O conjunto de instruções é o contrato que o chip oferece. Ele nomeia as operações que o chip executará e as regras para registradores, memória e interrupções (traps). O assembly situa-se ao lado desse contrato. É texto que nomeia diretamente as operações do chip. Em um computador host, um compilador costuma emiti-lo. Em um microcontrolador, muitas vezes é onde o produto de software termina. A linha didática não inventa um décimo primeiro degrau numerado para o assembly. O assembly fica ao lado do conjunto de instruções.

A abstração de hardware é software que oculta diferenças de placa e de chip em relação ao software acima dele. Os documentos de fabricantes nem sempre a colocam em um degrau isolado sob o sistema operacional. A documentação de drivers da Microsoft posiciona uma camada de abstração de hardware dentro do Windows. O CMSIS e uma HAL de fabricante como a STM32CubeF4 HAL são bibliotecas, não sistemas operacionais. A linha didática preserva a ordem da análise de pilha da OpenIE. Os contratos posteriores recusam promover a abstração de hardware a uma sétima espécie de coisa.

Um sistema operacional, nessa linha, é software que gerencia o computador para outros programas. Esse degrau não corresponde a uma única função. A separação dá-se por função, não por fama.

Um compilador transforma o texto de uma pessoa em instruções para um contrato. Um tempo de execução permanece com o programa enquanto ele executa. Ambos são engenharia aplicada voltada a um contrato de hardware. Eles não são o computador.

Os programas são o trabalho. Um agente é um programa. Ele ocupa este degrau. Não é um novo tipo de matéria nem um sistema operacional.

A interface humana é onde uma pessoa encontra esse trabalho: uma tela, um teclado, um ponteiro, um canal de voz ou um console serial. A linha didática termina em uma pessoa. Agentes, sensores e outras máquinas são clientes reais desse computador. Não são degraus acima da pessoa. São outras pilhas, ou convidados de uma pilha.

Fonte para a ordem de dez degraus: análise não publicada da pilha pelos autores da OpenIE, seções 2, 3 e 7. Os sistemas nomeados são posicionados segundo suas próprias páginas públicas.

---

<div id="4-where-the-teaching-line-already-splits" class="anchor-alias" aria-hidden="true"></div>

## 4. Onde a linha didática já se divide

A linha parece uma única escada. No estudo de trabalho, porém, ela já se divide de três maneiras.

<div id="41-host-computer-and-microcontroller" class="anchor-alias" aria-hidden="true"></div>

### 4.1 Computador host e microcontrolador

Um microcontrolador frequentemente para antes de um sistema operacional de host. Suas paradas honestas são apenas firmware e assembly, ou um pequeno kernel de tempo real que não constitui um produto de host. FreeRTOS e Zephyr são kernels para essa região. A própria página de perguntas frequentes do seL4 afirma que usar o seL4 sem uma unidade completa de gerenciamento de memória faz pouco sentido, pois seu gerenciamento de recursos baseia-se em memória virtual. Máquinas diferentes. Paradas diferentes. Uma única linha didática.

<div id="42-assembly-and-the-compiler" class="anchor-alias" aria-hidden="true"></div>

### 4.2 Assembly e o compilador

Assembly e compilador não são dois nomes para um mesmo degrau. Na linha dos microcontroladores, o compilador muitas vezes executou em um host e sua saída foi carregada na placa. Na linha do host, o compilador e o tempo de execução formam seu próprio degrau muito acima do conjunto de instruções. A introdução do Yocto documenta essa mesma divisão pelo lado da construção: um host de construção produz uma imagem para outro hardware. O degrau do compilador e o degrau do conjunto de instruções frequentemente residem em máquinas distintas.

<div id="43-firmware-hardware-abstraction-and-the-operating-system" class="anchor-alias" aria-hidden="true"></div>

### 4.3 Firmware, abstração de hardware e o sistema operacional

O firmware inicializa uma placa específica. A abstração de hardware oculta diferenças. Um sistema operacional gerencia o computador para outros programas. Um único produto pode conter os três. Colapsá-los é o modo pelo qual as dez salas parecem concluídas quando não estão.

Fonte: análise não publicada da pilha pelos autores da OpenIE, seção 3. Os sistemas nomeados são posicionados segundo suas próprias páginas públicas.

---

<div id="5-operating-systems-are-not-one-thing" class="anchor-alias" aria-hidden="true"></div>

## 5. Sistemas operacionais não são uma única coisa

O degrau da pilha didática chamado "sistema operacional" reúne softwares que não compartilham a mesma função. Organize por função. Não classifique em ranking. Não ordene por país ou laboratório.

<div id="51-kernel" class="anchor-alias" aria-hidden="true"></div>

### 5.1 Kernel

Um kernel é software que executa com a autoridade privilegiada do hardware e gerencia recursos para outros softwares. A página de perguntas do seL4 emprega essa definição: código de kernel é código executado no modo privilegiado do hardware.

Linux é um kernel. O README distribuído com o código-fonte do kernel afirma que o kernel Linux é o núcleo de qualquer sistema operacional Linux e separa a função do mantenedor de distribuição da função do kernel. XNU é um kernel. O README do XNU da Apple o posiciona dentro do Darwin para uso no macOS e no iOS. O macOS é o sistema operacional que uma pessoa inicializa. O XNU não é o produto inteiro. O kernel do Windows é o núcleo privilegiado ao qual a documentação de drivers da Microsoft se refere quando fala de "o restante do sistema operacional" acima da camada de abstração de hardware. Este estudo utiliza o nome presente naquela página.

<div id="52-distribution" class="anchor-alias" aria-hidden="true"></div>

### 5.2 Distribuição

Uma distribuição é um sistema empacotado: um kernel somado às bibliotecas, aos programas e às políticas que compõem um produto inicializável. Poky é a distribuição de referência do Yocto Project. O próprio projeto afirma que o Poky não é uma distribuição em nível de produto. É um ponto de partida.

<div id="53-build-system" class="anchor-alias" aria-hidden="true"></div>

### 5.3 Sistema de construção

O Yocto Project é um sistema de construção destinado a gerar um sistema personalizado baseado em Linux para um produto embarcado. O BitBake é o motor de tarefas. O Yocto não é um kernel. O kernel dentro de uma imagem construída por ele é o Linux. Chamar o Yocto de sistema operacional colapsa a construção naquilo que ela constrói. O Buildroot é outra ferramenta que gera um sistema Linux embarcado por compilação cruzada. O west é a meta-ferramenta do Zephyr. Nenhum deles é o kernel que ajuda a construir.

<div id="54-middleware" class="anchor-alias" aria-hidden="true"></div>

### 5.4 Middleware

O Robot Operating System 2 é middleware. A documentação do ROS 2 afirma, em suas próprias palavras, que apesar do nome o ROS não é um sistema operacional no sentido tradicional. É um conjunto de ferramentas e bibliotecas para construir aplicações robóticas. Os nós podem residir em um único processo, em processos diferentes ou em máquinas diferentes. O ROS 2 executa sobre Ubuntu, Windows ou macOS. Uma distribuição ROS é um conjunto empacotado desse middleware. Não é uma distribuição Linux nem um kernel.

<div id="55-hypervisor" class="anchor-alias" aria-hidden="true"></div>

### 5.5 Hipervisor

Um hipervisor executa outros sistemas operacionais como convidados em uma mesma máquina. Xen é um hipervisor tipo 1. KVM é o Linux exercendo a função de hipervisor como módulo de kernel. bhyve é o hipervisor no sistema base do FreeBSD. Hyper-V é o hipervisor tipo 1 da Microsoft. Jailhouse particiona recursos ao lado do Linux. ACRN é um hipervisor de referência tipo 1 para dispositivos embarcados. O seL4 pode hospedar o Linux como convidado. O hipervisor não é o convidado.

<div id="56-verified-kernel-and-separation-kernel" class="anchor-alias" aria-hidden="true"></div>

### 5.6 Kernel verificado e kernel de separação

O seL4 é um microkernel com prova verificada por máquina. O grupo Trustworthy Systems descreve a prova de corretude funcional concluída em 2009. Muen é um kernel de separação para Intel x86/64 escrito em SPARK 2014. ProvenCore é intitulado microkernel formalmente verificado na página de seu fabricante. Esses sistemas são a lei da máquina acompanhada de uma prova ou de uma partição. Não são um concurso de popularidade contra o Linux.

<div id="57-real-time-kernel" class="anchor-alias" aria-hidden="true"></div>

### 5.7 Kernel de tempo real

FreeRTOS, Zephyr, RTEMS, Apache NuttX, Eclipse ThreadX, Tock, Hubris, RIOT, Apache Mynewt, Contiki-NG, VxWorks, QNX, INTEGRITY e embOS são posicionados pelo estudo de trabalho na região de tempo real e sistemas embarcados. O Mbed OS é posicionado com uma nota de fim de vida: a página organizacional da Arm informa que o Mbed foi descontinuado em julho de 2026. Bare metal permanece um esquema de controle, não um sistema operacional.

<div id="58-teaching-kernel-and-research-kernel" class="anchor-alias" aria-hidden="true"></div>

### 5.8 Kernel didático e kernel de pesquisa

xv6, Pintos, Nachos e OS/161 são kernels didáticos. Sistemas de pesquisa como o trabalho em Exokernel, Singularity, Barrelfish e CertiKOS respondem a questões de laboratório. Eles são a lei da máquina escrita para que uma pessoa possa lê-la ou para que um laboratório possa testar uma resposta. Não são o host que uma pessoa compra como produto, nem constituem um novo tipo de contrato.

<div id="59-library-operating-system-and-unikernel" class="anchor-alias" aria-hidden="true"></div>

### 5.9 Sistema operacional em biblioteca e unikernel

O MirageOS constrói unikernels a partir de bibliotecas e os executa sob um hipervisor. Unikraft e IncludeOS são outros caminhos de biblioteca e unikernel. As funções da aplicação e do sistema operacional são vinculadas em uma única imagem convidada. O convidado não possui silício próprio no desenho.

<div id="510-other-host-operating-systems-by-job" class="anchor-alias" aria-hidden="true"></div>

### 5.10 Outros sistemas operacionais de host, por função

FreeBSD, NetBSD, OpenBSD, DragonFly BSD, illumos (núcleo, com distribuições derivadas), Redox, Fuchsia sobre Zircon, OpenHarmony (Linux ou LiteOS atrás de uma camada de abstração de kernel), SerenityOS, Haiku, MINIX 3, HelenOS, GNU Hurd, MenuetOS, KolibriOS e ToaruOS são sistemas de host ou núcleos de host posicionados pelo estudo de trabalho a partir de páginas consultadas. São alternativas da lei da máquina ou de um sistema completo em torno dessa lei. Não são classificados em ranking aqui.

<div id="511-what-not-to-collapse" class="anchor-alias" aria-hidden="true"></div>

### 5.11 O que não colapsar

Linux é um kernel. Uma distribuição Linux é um sistema empacotado em torno desse kernel. O Yocto constrói tais sistemas e não é, ele próprio, o kernel. O Poky é a distribuição de referência dentro dessa construção. O ROS 2 é middleware sobre um host. Windows e macOS são sistemas operacionais que uma pessoa inicializa. XNU é o kernel utilizado pelo macOS. O seL4 é um microkernel verificado que também pode hospedar convidados. Xen é um hipervisor. FreeRTOS e Zephyr são kernels para máquinas pequenas. Kernels didáticos são kernels didáticos. O MirageOS é um sistema operacional em biblioteca construído como unikernel.

Quem diz "o sistema operacional" querendo referir-se a todos esses itens ao mesmo tempo está usando um único degrau para muitas funções distintas.

Fonte: análise não publicada da pilha pelos autores da OpenIE, seções 4, 8, 9, 10 e 11. Os sistemas nomeados são posicionados segundo suas próprias páginas públicas.

<div id="512-three-names-that-stay-unresolved" class="anchor-alias" aria-hidden="true"></div>

### 5.12 Três nomes que permanecem sem resolução

O HarmonyOS comercial permanece entre duas declarações. A visão geral do OpenHarmony afirma que o projeto utiliza uma arquitetura multikernel, Linux ou LiteOS, atrás de uma camada de abstração de kernel. As páginas de documentação de consumo da Huawei consultadas para o estudo de trabalho retornaram um invólucro intitulado Document sem nenhuma frase sobre o kernel. Nenhum kernel é declarado para o produto comercial.

O WeensyOS permanece sem resolução. Os URLs de cursos retornaram 404 no estudo de trabalho. A página inicial do curso de 2026 não o menciona. Nenhum kernel é presumido por palpite.

O Taos permanece sem resolução. Nenhuma página consultada informou o que ele é. Nenhum kernel é presumido por palpite.

---

<div id="6-instruction-sets-are-contracts-that-move" class="anchor-alias" aria-hidden="true"></div>

## 6. Conjuntos de instruções são contratos que se movem

Um conjunto de instruções é um contrato. O chip promete operações, registradores e as regras para memória e interrupções. O software é escrito com base nessa promessa. A promessa não é uma constante da natureza. Os fabricantes publicam revisões.

Extensões ampliam uma família por dentro: o Intel AVX-512 é uma extensão do conjunto de instruções da arquitetura Intel. Bases se ramificam: o RISC-V publica bases e extensões ratificadas, incluindo RV32 e RV64. Linhas de produtos trocam de chips: a Apple anunciou a transição para Apple silicon em 2020, com o Rosetta como camada de tradução, e páginas posteriores da Apple limitam por quanto tempo essa tradução permanece disponível. Aceleradores são segundos computadores com memória própria. O PTX e a forma SASS despejada pelas ferramentas da NVIDIA são contratos de instruções desse segundo computador, não uma sétima espécie de coisa ao lado do contrato do host. O CHERI estende conjuntos de instruções existentes com capacidades arquiteturais. Não é uma base substituta que apague MIPS, RISC-V ou Arm.

A tradução situa-se entre contratos. Rosetta, o Tiny Code Generator do QEMU, box64 e FEX compõem essa camada. A tradução não torna dois contratos iguais. O WebAssembly é um formato binário de instruções para uma máquina virtual baseada em pilha. Não é o conjunto de instruções de um chip. O WASI é uma interface de sistema para software compilado para WebAssembly. Não é um sistema operacional.

Fonte: análise não publicada da pilha pelos autores da OpenIE, seções 5, 8 e 11. Os sistemas nomeados são posicionados segundo suas próprias páginas públicas.

---

<div id="7-what-the-ai-install-path-treats-as-fixed" class="anchor-alias" aria-hidden="true"></div>

## 7. O que o caminho de instalação de IA trata como fixo

Os documentos de instalação do CUDA e do PyTorch entregues primeiro a um desenvolvedor começam com um host de desenvolvimento, um caminho Linux qualificado para CUDA, Python para o programa do modelo e um processador gráfico como o local para onde vai o trabalho pesado. Esses mesmos documentos já listam mais de uma família de conjuntos de instruções e mais de um host. O elemento fixo é o ponto de partida. Quem segue o caminho principal chega a um host Linux, Python e um processador gráfico NVIDIA, e o restante do computador sai da conversa.

Coloque-se esse ponto de partida diante das seções anteriores. A coluna dos microcontroladores é um computador. O seL4 é um kernel capaz de hospedar o Linux como convidado. O ROS 2 é middleware. Kernels didáticos continuam sendo criados. Conjuntos de instruções continuam sendo revisados. O guia de instalação de IA começa depois que esses fatos foram declarados encerrados para fins de colocar uma cadeia de ferramentas em funcionamento.

Fonte: análise não publicada da pilha pelos autores da OpenIE, seção 6. Os sistemas nomeados são posicionados segundo suas próprias páginas públicas.

---

<div id="8-the-constellation-by-job" class="anchor-alias" aria-hidden="true"></div>

## 8. A constelação por função

O estudo de trabalho traçou os outros caminhos, a academia e a pesquisa, um novo olhar e as pontas soltas como mapas agrupados por função. O método é o ponto central.

As funções já separadas incluem: sistema operacional de host, kernel, kernel de tempo real, kernel verificado ou de separação, hipervisor, unikernel ou sistema operacional em biblioteca, contrato de conjunto de instruções, contrato de acelerador, camada de tradução, sistema de construção, distribuição, middleware, biblioteca de abstração de hardware, kernel didático, kernel de pesquisa e superfície humana.

Fama não é fonte. Um nome aparece porque uma página de projeto, página de fabricante, página universitária ou página de padrões respondeu e declarou sua função. Organizar por país ou laboratório inventaria uma geografia que este estudo recusa. As críticas a um posicionamento apontam mecanismos comuns: rótulo incorreto de função, construção colapsada em kernel, middleware chamado de sistema operacional, convidado desenhado como se possuísse silício próprio.

Fonte: análise não publicada da pilha pelos autores da OpenIE, seções 8 a 11. Os sistemas nomeados são posicionados segundo suas próprias páginas públicas.

---

<div id="9-the-handful-of-contracts" class="anchor-alias" aria-hidden="true"></div>

## 9. O punhado de contratos

O catálogo é a aparência que surge quando cada laboratório lança um nome em vez de declarar qual contrato fala. Testadas contra o estudo, as funções reduzem-se a seis. Não mais. Middleware, abstração de hardware, firmware e distribuição não constituem um sétimo contrato.

<div id="91-the-instruction-contract" class="anchor-alias" aria-hidden="true"></div>

### 9.1 O contrato de instruções

O chip promete operações, registradores e as regras para memória e interrupções. Extensões e adições de fabricantes são revisões desse contrato. A interface de máquina publicada de um acelerador é um contrato de instruções de um segundo computador.

<div id="92-the-machines-law" class="anchor-alias" aria-hidden="true"></div>

### 9.2 A lei da máquina

Isto define o que pode executar e o que pode confirmar. Um kernel é essa lei no modo privilegiado do hardware. Um kernel de tempo real é a mesma lei em uma máquina menor. Um kernel de separação e um kernel verificado são a mesma lei acompanhada de uma partição ou de uma prova. Linux, XNU, o kernel do Windows, FreeRTOS, Zephyr, seL4 e os demais nomes de tempo real e separação são alternativas dessa lei. Não são seis contratos distintos nem um ranking.

<div id="93-the-build-that-produces-an-image" class="anchor-alias" aria-hidden="true"></div>

### 9.3 A construção que produz uma imagem

O Yocto constrói um sistema e não é o kernel contido nele. O Poky é uma distribuição de referência dentro dessa construção. Um compilador converte o texto de uma pessoa em instruções para um contrato, muitas vezes em um computador diferente daquele que irá executá-las. A construção determina qual imagem existe. O kernel na imagem é a lei da máquina. Colapsar esses dois elementos é o erro que chama o Yocto de sistema operacional.

<div id="94-the-guest-that-has-no-silicon-of-its-own" class="anchor-alias" aria-hidden="true"></div>

### 9.4 O convidado que não possui silício próprio

Um convidado executa em uma máquina que não lhe pertence. O Xen executa convidados. O seL4 pode hospedar o Linux. Um unikernel é uma imagem convidada vinculada a partir de bibliotecas. A escada didática não tem onde acomodar essa coluna até que ela receba nome. O convidado é um contrato para o qual se pode traduzir um programa. Ele não é um chip.

<div id="95-the-translation-layer" class="anchor-alias" aria-hidden="true"></div>

### 9.5 A camada de tradução

Quando um programa foi escrito para um contrato e a máquina oferece outro, há software entre eles. Rosetta, o tradutor do QEMU, box64 e FEX compõem essa camada. Também faz parte dela a etapa do PTX para a forma de GPU despejada pelas ferramentas CUDA. A tradução não é, ela própria, um conjunto de instruções.

<div id="96-the-human-surface" class="anchor-alias" aria-hidden="true"></div>

### 9.6 A superfície humana

A linha didática termina onde uma pessoa encontra o trabalho. Trata-se de um contrato com uma pessoa. Não é um contrato com um programa. Um agente não é a superfície humana.

<div id="97-what-does-not-fit-as-a-seventh" class="anchor-alias" aria-hidden="true"></div>

### 9.7 O que não cabe como um sétimo

Middleware é uma conversa entre programas. O ROS 2 apoia-se sobre um sistema operacional. A abstração de hardware, nos documentos do Windows, fica dentro do sistema operacional; o CMSIS e as HALs de fabricantes são bibliotecas. O firmware é o primeiro software em uma placa específica. Uma distribuição é um empacotamento da construção e da lei. Nenhum desses itens é um sétimo contrato no qual se traduza um chip.

Fonte: análise de convergência não publicada dos autores da OpenIE.

---

<div id="10-the-agent-under-those-contracts" class="anchor-alias" aria-hidden="true"></div>

## 10. O agente sob esses contratos

Um agente é um programa. Ele é um convidado: executa sob uma lei que não escreve, em um hardware que não possui. Ele não ganha um novo degrau. As chamadas que faz a outros programas, sensores e máquinas saem da linha única. Elas não criam uma camada acima da pessoa.

O cronograma é a lei da máquina decidindo o que pode executar. O medidor é a energia para executar, lida da máquina e rotulada pela fonte. A recusa é essa mesma lei declinando uma ação que não está certificada. Um kernel verificado na revisão é evidência de que uma recusa pode constituir uma prova (Seção 5.6).

O orçamento de energia é a energia que o hardware pode gastar. A melhor resposta é aquela que cabe dentro dele e passa no teste de corretude. Uma resposta pior não se justifica por ter gasto menos.

<div id="11-the-standards-that-speak-the-schedule-the-law-the-commit-and-the-ladder" class="anchor-alias" aria-hidden="true"></div>

## 11. Os padrões que enunciam o cronograma, a lei, a confirmação e a escada

Um esquema de segurança que não enuncie estes padrões é apenas mais um remendo sobre um piso fixo. Ensine-se cada nome por extenso antes de qualquer forma abreviada.

<div id="111-energy-oriented-computing-is-the-schedule" class="anchor-alias" aria-hidden="true"></div>

### 11.1 Energy-Oriented Computing é o cronograma

Energy-Oriented Computing, escrita por extenso no primeiro uso e abreviada como EOC somente após essa explicação, é o cronograma. O código-fonte da página define um pipeline de quatro estágios: construção de estado (state-construct), recuperação (retrieve), refinamento (refine) e verificação (check). O trabalho é tipado, fundamentado, realizado e validado. Um grande modelo de linguagem é um operador de refinamento entre vários, ordenado por último e acionado apenas quando nenhum método mais barato produziu uma resposta que sobreviva à verificação. O cronograma não é medido em tokens. O adendo da especificação declara não objetivos que incluem a economia de tokens: a EOC não denomina, não fatura nem raciocina em tokens.

Fonte: [eoc.transaction.science](https://eoc.transaction.science/), páginas do pipeline e da especificação.

<div id="112-the-joule-context-protocol-is-the-law" class="anchor-alias" aria-hidden="true"></div>

### 11.2 O Joule Context Protocol é a lei

O Joule Context Protocol, abreviado como JCP somente após esta frase, é a lei para a ação agêntica. Uma concessão (`Grant`) vincula um sujeito a uma capacidade e a um orçamento em joules em um único objeto assinado. Concessões filhas apenas estreitam: menos capacidade, menor orçamento, expiração mais próxima e ressalvas acumuladas. A saída de ferramentas é dado, nunca instrução. A autorização é decidida pelo tempo de execução fora do modelo. Cada decisão é selada como um recibo JCR-1 assinado. Uma capacidade pela qual não se pode pagar é negada. Um gasto para o qual não se tem capacidade é negado. Uma única verificação, feita fora do modelo e selada em um recibo.

Na espinha dorsal de referência em software construída para este programa (`jcp-satb-cad-spine`, `310` testes aprovados em Rust distribuídos entre `jcp-schema`, `jcp-grant`, `jcp-runtime`, `jcp-receipt`, `jcp-energy`, `jcp-efficiency` e a suíte de conformidade), cada decisão é codificada em Concise Binary Object Representation determinística canônica de inteiros e strings (`det-CBOR`, proibindo números de ponto flutuante, booleanos e nulos) dentro de um envelope Ed25519 `COSE_Sign1` encadeado por identificadores de conteúdo `BLAKE3-256`. A imposição em duas fases (`Runtime::hold` reservando `held_uj` antes da atuação, seguida de `Runtime::settle` registrando `settles` depois) garante durabilidade tolerante a falhas com registro prévio (write-ahead): `jcp_receipt::verify_log` e `jcp_receipt::replay_ledger` reconstroem saldos idênticos de concessões após reinicializações, ao mesmo tempo em que recusam quadros de envenenamento de ferramentas `Trust::Data` (`untrusted-control`), concessões revogadas (`revoked`), chamadas acima do orçamento (`budget-exceeded`) e liquidações duplicadas (`already-resolved`).

Fonte: [jcp.transaction.science](https://jcp.transaction.science/) e o espaço de trabalho de referência `jcp-satb-cad-spine`.

<div id="113-joulecontract-is-the-commit" class="anchor-alias" aria-hidden="true"></div>

### 11.3 JouleContract é a confirmação

JouleContract é a confirmação. O código-fonte da página da Transaction Science define o objeto central como pré-condição, pós-condição, invariante, quadro (frame) e teto em joules. O quadro é a pegada mutável declarada: tudo aquilo em que a transição pode tocar. Tudo o que está fora dele é implicitamente invariante. O texto da especificação em rascunho na versão 0.3.0 declara pré-condição, pós-condição, invariante e teto em joules como as quatro obrigações em sua seção de objeto central, reunindo cânones de segurança funcional, gestão de energia e governança de IA em um único recibo. O teto é um indicador de desempenho energético diante de uma linha de base declarada. Etiquetas de proveniência acompanham cada valor em joules. Categorias de estimador e não contabilizadas jamais são promovidas a joules medidos.

Fonte: [joulecontract.transaction.science](https://joulecontract.transaction.science/). O texto em rascunho da versão 0.3.0 ainda não foi publicado.

<div id="114-the-sandbox-standard-is-the-s0-to-s7-ladder" class="anchor-alias" aria-hidden="true"></div>

### 11.4 O padrão de sandbox é a escada de S0 a S7

A página de sandbox da Transaction Science define uma escada de isolamento de S0 a S7: Bare, Capability, Sandbox, Partition, Unikernel, MicroVM, Confidential e Sovereign. A regra é empregar o degrau mais baixo que satisfaça o trabalho. O escalonamento vertical é a saída de emergência, não a porta de entrada. Cada recurso tocado por uma unidade é explicitamente concedido. Cada execução emite um recibo de energia assinado com leituras rotuladas como HwShunt, ModelBased ou Estimator. A atestação declara qual imagem executou, em qual nível, sob quais concessões, em qual hardware e a qual custo. Nos degraus confidencial e soberano, a atestação de hardware e os elos da cadeia de auditoria passam a integrar a declaração.

Fonte: [sandbox.transaction.science](https://sandbox.transaction.science/).

<div id="115-why-a-patch-that-omits-these-is-still-a-patch" class="anchor-alias" aria-hidden="true"></div>

### 11.5 Por que um remendo que omite esses padrões continua sendo um remendo

O OpenShell pode isolar em sandbox, supervisionar, comprovar políticas e adicionar o BlueField Sentry sem enunciar o cronograma da EOC, a concessão medida do JCP, as cláusulas de confirmação do JouleContract ou a escada de S0 a S7 com rótulos honestos de medição. O OpenHuman pode confinar ferramentas em jaulas e deixar operações elevadas no host sem tornar a energia para executar a condição de recusa. Esses são mecanismos comuns de remendo sobre piso fixo. Constituem engenharia útil. Não são o destino para o qual este estudo caminha.

**A energia como recurso do sistema operacional não é novidade.** O ECOSystem tornou a energia um recurso de primeira classe: alocava uma unidade chamada currentcy a cada tarefa e interrompia qualquer tarefa cuja currentcy se esgotasse (Zeng, Ellis, Lebeck e Vahdat, ASPLOS 2002, DOI:[10.1145/605397.605411](https://doi.org/10.1145/605397.605411)). O Cinder atribuía a cada principal uma reserva de energia alimentada por derivações (taps) e permitia delegar e subdividir reservas tal como capacidades (Roy et al., EuroSys 2011, DOI:[10.1145/1966445.1966459](https://doi.org/10.1145/1966445.1966459)). O Odyssey reduzia a fidelidade dos dados de uma aplicação para cumprir uma meta de bateria (Flinn e Satyanarayanan, SOSP 1999, DOI:[10.1145/319151.319155](https://doi.org/10.1145/319151.319155)). O EnerJ tipava dados como precisos ou aproximados para que a parte aproximada pudesse executar em hardware mais econômico (Sampson et al., PLDI 2011, DOI:[10.1145/1993498.1993518](https://doi.org/10.1145/1993498.1993518)). Barroso e Hölzle propuseram que servidores consumissem potência em proporção ao trabalho realizado (*Computer* 40(12), 2007, DOI:[10.1109/MC.2007.443](https://doi.org/10.1109/MC.2007.443)). O Linux posiciona tarefas segundo um modelo energético do processador (Energy Aware Scheduling, [documentação do kernel](https://docs.kernel.org/scheduler/sched-energy.html)) e limita a potência por meio do arcabouço powercap. Cada um desses sistemas orça ou reduz energia. Nenhum deles torna uma confirmação condicional a um resultado certificado sob um limite medido em joules. ECOSystem e Cinder interrompem uma tarefa quando seu orçamento acaba. O JouleContract recusa a confirmação quando o certificado falha ou quando o teto seria ultrapassado, e sela a recusa em um recibo. Essa conjugação entre porta de corretude e teto em joules, decidida fora do programa, é o que os padrões acima acrescentam.

---

<div id="12-what-the-problems-require" class="anchor-alias" aria-hidden="true"></div>

## 12. O que os problemas exigem

Os problemas descritos nas seções 2 a 11 são um único problema. Pressupõe-se que o piso seja fixo. O agente é encapsulado. A energia para executar não é a condição de recusa. A capacidade é ambiente. O medidor é um estimador tratado como medição, ou simplesmente inexiste. O contrato de instruções, a lei da máquina, a construção, o convidado, a tradução e a superfície humana são produtos separados que não compartilham uma única intenção.

Uma solução como o JouleOS é o que esses problemas exigem. Hardware, tempo de execução, linguagem e superfície constituem um único artefato. Um único fluxo de intenção é rebaixado (lowered) sobre a coordenada medida pelo tempo de execução. O tempo de execução WebAssembly é o sistema operacional que é visto. O kernel bare-metal é a coordenada onde a lei é nativa. O JouleOS é um projeto em desenvolvimento dessa espécie.

<div id="121-what-the-readme-says-it-is" class="anchor-alias" aria-hidden="true"></div>

### 12.1 O que o README diz que ele é

O JouleOS é descrito em seu README como o tempo de execução da Unified Design Architecture realizado em hardware convencional. Na tese do projeto, hardware, tempo de execução, linguagem e superfície formam um único artefato coprojétado. O projeto não detém o silício; por isso, o tempo de execução mede onde está e realiza o rebaixamento correspondente: uma única representação intermediária de intenção, especializada na inicialização diante de um vetor de controle.

A árvore de código é escrita em Rust. A base computacional confiável (TCB) é o crate `joule-os-kernel`, sujeito a um teto explícito de linhas de código declarado em THEOREM. A interpretação antecipada (ahead-of-time) integra a base computacional confiável. A compilação just-in-time via Cranelift reside em um crate irmão fora dessa base. O Cranelift exige a biblioteca padrão, de modo que, por construção, não pode ser vinculado ao kernel bare-metal `no_std`. Essa recusa de vinculação é a prova estrutural, não um memorando de política. É uma prova de separação imposta pelo vinculador (linker). Não é uma prova do kernel verificada por máquina. A prova do seL4 cobre a corretude funcional do código C do kernel perante sua especificação (Klein et al., SOSP 2009, DOI:[10.1145/1629575.1629596](https://doi.org/10.1145/1629575.1629596)). Ela nada diz sobre energia. Nenhum kernel atual traz uma prova sobre joules.

Fonte: [jos.transaction.science](https://jos.transaction.science/) e a documentação do projeto JouleOS (README, notas de arquitetura, notas de teoremas do kernel). A árvore de código-fonte não é pública. As afirmações aqui apresentadas são afirmações do projeto.

<div id="122-single-level-store" class="anchor-alias" aria-hidden="true"></div>

### 12.2 Armazenamento de nível único

Os bytes em memória são os bytes duráveis. Não há etapa de serialização e desserialização como caminho durável. Superfícies, conteúdo de superfície, histórico de intenções e o livro-razão de capacidades vivem em uma arena mapeada indexada por identificadores estáveis de objetos. Cada mutação é envolvida em uma transação por mutação com log de desfazer (undo log), de modo que uma perda de energia na fronteira de uma instrução ou reverte ou confirma a operação. O README cita Twizzler e Corundum como linhagem e informa que a transição entrou na fatia 3 (slice 3).

<div id="123-cascade-under-energy-oriented-computing" class="anchor-alias" aria-hidden="true"></div>

### 12.3 Cascata sob Energy-Oriented Computing

Uma cascata de famílias de refinamento é ordenada por custo, da mais barata primeiro, conforme a versão 0.2 da EOC. O README situa Lawful próximo de um microjoule e LlmInLoop próximo de cinco milijoules, com famílias intermediárias entre ambas. O despachante escolhe a família mais barata capaz de satisfazer a solicitação. A verificação é determinística: esquema, avaliação de restrições e verificação de proveniência. Não há grande modelo de linguagem atuando como juiz. O próprio README do projeto afirma uma razão de joules por unidade de trabalho aproximadamente cem mil vezes menor em comparação a um corpus resolvido inteiramente com LLMs. Esse número é uma **afirmação do projeto** extraída do README do JouleOS. Não é uma medição deste estudo. Este estudo não fornece metodologia, carga de trabalho de referência, hardware ou normalização de complexidade de tarefa para essa razão. Caminho de referência em software: estimativas não são `measured_j`.

Um tempo de execução pode limitar o trabalho sem um medidor físico. O mecanismo de combustível (fuel) do Wasmtime conta operações WebAssembly executadas e gera uma interrupção quando o combustível se esgota ([documentação do Wasmtime](https://docs.wasmtime.dev/examples-interrupting-wasm.html)). Combustível é contagem de instruções. Não são joules. Uma única unidade de combustível pode custar quantidades de energia muito distintas conforme o tráfego de memória, a frequência e a malha em que executa. Um teto em joules requer um medidor, ou uma estimativa explicitamente rotulada como tal.

<div id="124-capability-ledger" class="anchor-alias" aria-hidden="true"></div>

### 12.4 Livro-razão de capacidades

As capacidades são infalsificáveis por construção. Somente o livro-razão do kernel emite uma capacidade tipada. A delegação opera por interseção. A revogação é construtiva por geração. O documento THEOREM enuncia axiomas e invariantes impostos pela suíte de conformidade. Oito classes tipadas de capacidade controlam os caminhos de E/S. A autoridade não é ambiente.

<div id="125-energy-oracle-with-provenance" class="anchor-alias" aria-hidden="true"></div>

### 12.5 Oráculo de energia com proveniência

O oráculo de energia lê onde a plataforma expõe um contador: interfaces de energia por processo do Apple silicon em hardware da classe M, RAPL no Linux e um estimador nos demais ambientes. O painel de visualização rotula a fonte. Rótulos de estimador não são joules medidos. O próprio RAPL é parcialmente modelado em alguns processadores. Schöne e colegas constataram que o RAPL no AMD Zen 2 é modelado, e não medido: ele ignora o efeito dos valores dos operandos, razão pela qual os autores o julgam inadequado para otimizar a energia total (arXiv:[2108.00808](https://arxiv.org/abs/2108.00808)). Por isso, uma leitura de RAPL carrega a família do processador na etiqueta de proveniência. As classes de trabalho para joules por trabalho são definidas por classe e jamais são somadas entre classes distintas. Essa não fungibilidade é um invariante nas notas do projeto.

Para formalizar essa separação em código executável, `jcp-satb-cad-spine` e sua ponte `openie-cad` (`cad-joules::jcp_satb_bridge`) alinham o reticulado System-and-Task-Boundary Input/Output (`SATB-IO`) (fronteiras `L0..L4` × disciplinas de atribuição `A1, A2, B, C, D, P, N`) com os degraus de energia `JCR-1` do `JCP`: shunts físicos em linha nos barramentos em `L0..L2` com `A1..B` mapeiam para `HwShunt` (`Whole` ou `Partial`, `measured_j`); contadores opacos de SoC de fabricantes (`IOReport`, `RAPL`, `NVML`, `ri_energy_nj`) mapeiam para `HwShunt` opaco de fabricante (`reported_j`, nunca promovido silenciosamente a `measured_j`); parcelas de utilização `C` (parcela de CPU `Kepler`) mapeiam para `ModelBased` (`reported_j`); modelos analíticos `D` mapeiam para `Estimator` (`est_j`); e APIs `L4` não atestadas mapeiam para `NotAvailable`. Testes exaustivos de propriedades sobre todos os `280 × 280 = 78,400` pares de estados verificam que o operador de ínfimo (meet) nunca promove a proveniência nem a cobertura de barramento (`Whole ∧ Partial = Partial`), enquanto o Falsificador 6 do `SATB` (`<= 5.00%` de deriva da linha de base em ociosidade) descarta `derived_marginal_uj` sempre que a deriva de fundo do host excede `500` pontos-base e a Etapa 7 do `SATB` verifica a conservação sequencial de fases dentro de `1 µJ`. No degrau dos microcontroladores (Seção 4.1), o pacote complementar de hardware aberto `MEI-JCP-Tag-v1` ([Metabolic Intelligence](/products/mei/), Seção 4.4) combina um shunt `INA238` de `100 mΩ` e um anel de recibos `JCR-1` em `FRAM` SPI de `256-Kb` sobre uma PCB de 2 camadas limpa no DRC de `32 mm × 24 mm` (`board_metered: false` até a montagem física de bancada), verificando ao longo de `10,000` despertares simulados na cadeia fria que o particionamento encadeado `hold` / `settle` recusa rajadas não essenciais de rádio sob queda de tensão da célula `CR2032` a `-20 °C`, preservando 100% dos alertas críticos de segurança por excursão térmica.

<div id="126-unified-design-architecture-and-the-runtime-that-is-seen" class="anchor-alias" aria-hidden="true"></div>

### 12.6 Unified Design Architecture e o tempo de execução que é visto

A Unified Design Architecture dá nome a um único artefato. Hardware, tempo de execução, linguagem e superfície são projetados conjuntamente. O tempo de execução mede sua coordenada na inicialização e rebaixa um único fluxo de intenção sobre essa coordenada. O vetor de controle possui quatro eixos: posse do espaço de endereçamento, imposição de capacidades, diretude de persistência e alcance de despacho. Um navegador não possui espaço de nomes persistente e impõe uma barreira rígida de capacidades. Um processo hospedado reside em outro espaço de nomes. O bare metal detém o espaço de endereçamento e constrói sua própria disciplina de capacidades.

O WebAssembly, definido anteriormente, é um formato binário de instruções para uma máquina virtual baseada em pilha. Não é o conjunto de instruções de um chip. O tempo de execução WebAssembly é o sistema operacional que é visto. O mesmo módulo preserva a mesma semântica em uma coordenada hospedada, em uma coordenada bare-metal e no navegador. Uma máquina virtual e um contêiner são coordenadas. Cada qual fornece uma fronteira. O tempo de execução WebAssembly é o sistema operacional rebaixado sobre essa fronteira. Se a coordenada não puder honrar a garantia, a intenção recusa.

O kernel bare-metal é a coordenada onde a lei é nativa. A base computacional confiável é vinculada sem a biblioteca padrão do host. O compilador just-in-time permanece fora dessa base. O kernel não é um segundo produto. A malha é formada por outras máquinas. O artefato visto é um único módulo, um único recibo e uma única recusa.

Fonte: [jos.transaction.science](https://jos.transaction.science/) e a documentação do projeto JouleOS sobre Unified Design Architecture, rebaixamento e o crate do tempo de execução WebAssembly. A árvore de código-fonte não é pública.

---

<div id="13-design-guide-what-to-require" class="anchor-alias" aria-hidden="true"></div>

## 13. Guia de projeto: o que exigir

Um guia de projeto termina em requisitos que o leitor pode verificar, não em preferência por marca.

1. Nomeie a função antes do produto. Kernel, construção, middleware, hipervisor, convidado, tradução, superfície humana.
2. Mantenha o Yocto como sistema de construção, o ROS 2 como middleware, o seL4 como microkernel verificado, o Linux, o XNU e o kernel do Windows como kernels, e o assembly ao lado do conjunto de instruções.
3. Deixe o HarmonyOS comercial, o WeensyOS e o Taos sem resolução até que uma fonte primária declare qual é o kernel.
4. Trate o agente como um programa convidado sob a lei da máquina, não como um novo degrau acima da pessoa.
5. Exija um cronograma composto por construção de estado, recuperação, refinamento e verificação, e não por tokens: Energy-Oriented Computing.
6. Exija uma lei que vincule capacidade a um orçamento em joules, estreite na delegação, trate a saída de ferramentas como dado, verifique fora do modelo e sele recibos JCR-1: o Joule Context Protocol.
7. Exija uma confirmação com pré-condição, pós-condição, invariante, quadro e teto em joules: JouleContract.
8. Exija o degrau mais baixo de S0 a S7 que satisfaça o trabalho, com concessões, rótulos de medição HwShunt, ModelBased ou Estimator, e atestação: o padrão de sandbox.
9. Exija que o cronograma, o medidor e a recusa executem na própria máquina, e que toda leitura de energia nomeie sua fonte.
10. Exija um único fluxo de intenção rebaixado por coordenada medida, o tempo de execução WebAssembly como o sistema operacional que é visto e o kernel bare-metal como a coordenada onde a lei é nativa.

---

<div id="14-claim-ledger" class="anchor-alias" aria-hidden="true"></div>

## 14. Livro-razão de afirmações

Categorias: Definição (distinções empregadas neste texto), Fato com fonte (uma página ou arquivo o afirma), Afirmação do projeto (número ou estado declarado pelo próprio projeto nomeado), Análise OpenIE (enunciada na análise não publicada de pilha ou de convergência dos autores da OpenIE).

| Afirmação | Categoria | Fonte |
| --- | --- | --- |
| Computadores são hardware. Software é engenharia aplicada sob restrições. | Definição | Definição OpenIE |
| Ordem didática: silício, chip, placa, firmware, conjunto de instruções, abstração de hardware, sistema operacional, compilador e tempo de execução, programas, interface humana. | Definição | Análise de pilha §2 |
| O assembly fica ao lado do conjunto de instruções, não como um décimo primeiro degrau numerado. | Definição | Análise de pilha §2 |
| O Yocto é um sistema de construção; o kernel dentro de suas imagens é o Linux. | Análise OpenIE | Análise de pilha §4 |
| O ROS 2 é middleware, não um sistema operacional. | Análise OpenIE | Análise de pilha §4 |
| O seL4 é um microkernel verificado; código de kernel é código em modo privilegiado. | Análise OpenIE | Análise de pilha §4 |
| Linux, XNU e o kernel do Windows são kernels (Windows nomeado conforme a documentação de drivers da Microsoft). | Análise OpenIE | Análise de pilha §4 |
| Seis contratos: instruções, lei da máquina, construção, convidado, tradução, superfície humana. Middleware, HAL, firmware e distribuição não constituem um sétimo. | Análise OpenIE | Análise de convergência |
| O kernel do HarmonyOS comercial, o WeensyOS e o Taos permanecem sem resolução. | Análise OpenIE | Análise de pilha §11; análise de convergência §4 |
| NVIDIA Open Agent Safety Platform / OpenShell anunciada em 28 de setembro de 2026; sandbox, supervisor, política e BlueField Sentry opcional. | Fato com fonte | https://developer.nvidia.com/blog/add-runtime-controls-to-ai-agents-with-nvidia-openshell/ ; https://investor.nvidia.com/news/press-release-details/2026/NVIDIA-Launches-Open-Agent-Safety-Platform-to-Secure-Agents-From-Testing-to-Deployment/default.aspx |
| OpenHuman é escrito em Rust, GPL-3.0, beta inicial; núcleo no host; backends de sandbox None / Local / Docker; ReadOnly resolve para None na imposição de jaula; ferramentas elevadas saem da jaula; números de densidade do README referem-se a memória. | Fato com fonte / Afirmação do projeto | https://github.com/tinyhumansai/openhuman ; https://github.com/tinyhumansai/openhuman/pull/3261 |
| O pipeline da EOC é construção de estado, recuperação, refinamento e verificação; não tokens. | Fato com fonte | [eoc.transaction.science](https://eoc.transaction.science/) |
| Concessão JCP vincula capacidade a orçamento em joules; concessões filhas estreitam; saída de ferramenta é dado; verificação fora do modelo; recibos JCR-1. | Fato com fonte | [jcp.transaction.science](https://jcp.transaction.science/) |
| O objeto de confirmação do JouleContract inclui pré-condição, pós-condição, invariante, quadro e teto em joules (código-fonte da página); rascunho v0.3 declara pré, pós, invariante e teto na §3. | Fato com fonte | [joulecontract.transaction.science](https://joulecontract.transaction.science/); texto em rascunho v0.3.0 não publicado |
| Escada de sandbox de S0 a S7; degrau mais baixo que satisfaça; rótulos de medição HwShunt / ModelBased / Estimator; atestação. | Fato com fonte | [sandbox.transaction.science](https://sandbox.transaction.science/) |
| JouleOS: armazenamento de nível único, cascata EOC, livro-razão de capacidades, oráculo de energia com proveniência, Rust, TCB pequena, AOT na TCB e JIT fora, bare-metal vs. hospedado. | Afirmação do projeto / Fato com fonte | [jos.transaction.science](https://jos.transaction.science/); documentação do projeto (árvore não pública) |
| Energia como recurso de SO: currentcy do ECOSystem, reservas e derivações do Cinder, fidelidade do Odyssey, tipos aproximados do EnerJ, proporcionalidade energética, Linux EAS. Nenhum condiciona uma confirmação a um resultado certificado sob um limite em joules. | Fato com fonte / leitura | DOIs na Seção 11.5 |
| Combustível do Wasmtime conta operações, não joules. O RAPL no AMD Zen é modelado. A prova do seL4 é de corretude funcional, não de energia. | Fato com fonte | Seções 12.1, 12.3, 12.5 |
| README do JouleOS: Lawful ~1 µJ, LlmInLoop ~5 mJ, ~10^5× vs. tudo-LLM em um corpus. | Afirmação do projeto (apenas README; não é medição deste estudo) | [jos.transaction.science](https://jos.transaction.science/); README do projeto |
| A Unified Design Architecture é um único artefato rebaixado por coordenada medida. O tempo de execução WebAssembly é a superfície que é vista. Uma máquina virtual ou um contêiner é uma coordenada. O kernel bare-metal é onde a lei é nativa, não um segundo produto. | Definição / leitura de projeto da árvore | Documentação do projeto (árvore não pública) |
| `jcp-satb-cad-spine` mapeia `SATB-IO` (`L0..L4 × A1..N`) para degraus `JCP` (`78,400` pares de ínfimo, `0` promoções silenciosas), impõe o `Falsifier 6` (`<= 5.00%` de deriva) e a `Step 7` (`<= 1 µJ` na soma) e verifica cadeias Ed25519 `JCR-1` ao longo de `310` testes aprovados em Rust. | Fato com fonte (teste de referência em software) | Seções 11.2, 12.5; pacote `jcp-satb-cad-spine` |
| `MEI-JCP-Tag-v1` (PCB de 2 camadas de `32 mm × 24 mm`, `0` violações de DRC, `INA238` + `FRAM`, invólucro B-Rep de `36 × 28 × 7.5 mm`) preserva `40 / 40` alertas críticos ao longo de `10,000` despertares simulados a `-20 °C` via particionamento `hold` / `settle`; `board_metered: false`, `measured_j: null`. | Fato com fonte (pacote CAD + simulação) | Seção 12.5; [Metabolic Intelligence](/products/mei/) §4.4 |
| Horizon `H56` (`joule-os-sota @ d744028`, `hardware-invariance @ 87b3a52`, `joule-os-tristack @ 90fa086`): hipervisor `seL4` de `26-PD` + `3-VM` (`0` linhas de código em Ring-0 de driver/JSON/TLS/Ed25519: `netd`, `signer` e `intentd` em Ring 3), quórum ao vivo em hardware no Alif Ensemble DK-E7 de 4 CPUs + microNPUs duplas `Ethos-U55` Vela (`CONV+POOL+ADD`) + `J28 DWMAC` bidirecional, `VirtIO 1.2` (`Split` + `Packed` + `IN_ORDER` + `RING_RESET` + `MultiPort`), portas pós-quânticas `FIPS 203 ML-KEM-512` / `ML-DSA-44` / `SLH-DSA-SHA3-128` / `NIST SP 800-232 Ascon` e `55` teoremas verificados pelo kernel do Lean `4.36.0`. | Fato com fonte (commits públicos de referência) | Seção 15.1; `openIE-dev/joule-os-sota`, `hardware-invariance`, `joule-os-tristack` |
| Horizon `H63` (`hardware-invariance @ 10060fb`, [`/papers/sel4-heterogeneous-hil-consensus/`](/papers/sel4-heterogeneous-hil-consensus/)): `seL4 Microkit 2.1.0` de `39-PD` + `3-VM` minimizado por GC (`loader.img` de `3.70 MiB`, `1,210` objetos raiz CapDL, `24` portas MCS passivas sem escrita, `12/12` reinicializações a frio = `696/696` rodadas), `QnnContext` `.bin` de `13,120 B` sem compilação no `Qualcomm QCM6490` (`466..506 µs` vs. `1,152..1,253 µs` em `.dlc`, `2.47x..2.69x` mais rápido) + `OpSDotAccSat` (`4454`) assinado direto na `Adreno 643` + `WAIOSWG4` de `6` cápsulas e `0` saltos, `OSPI0 AES-128` de quatro épocas no `Alif Ensemble E7` + Vela de `8` estágios (`26` ops, `12,544` MACs) + servo `PTP` `IEEE 1588-2008` bidirecional (`-24,960 ns -> 40 ns`, convergência de `624x`, atraso de caminho de `4,520 ns`), fechamento exato `Q12`/`Q24` no `Slot O` (`q24_raw_dist_o = 0`, `q12_subdist_o = 0`) e `107` teoremas Quad-Stack / `148` totais livres do axioma da escolha em `Lean 4.36.0` (`I1 = 128 µJ`). | Fato com fonte (commit público de referência) | Seção 15.2; [`/papers/sel4-heterogeneous-hil-consensus/`](/papers/sel4-heterogeneous-hil-consensus/) |
| Horizon `H64` (`hardware-invariance @ 5eda7bf`, [`/papers/sel4-heterogeneous-hil-consensus/`](/papers/sel4-heterogeneous-hil-consensus/)): `seL4 Microkit 2.1.0` de `41-PD` + `3-VM` minimizado por GC (`loader.img` de `3.75 MiB`, `1,262` objetos raiz CapDL, `26` portas MCS passivas sem escrita, `12/12` execuções de inicialização dupla a frio = `720/720` rodadas), `PD #33` (`0x88CD` `WAIOSMGQ`) com `QnnContext` `.bin` compartilhado multigrafo no `QCM6490` (`numGraphs = 2`, `34 = 17 + 17` ops, `25,544 B`, CRC `0x461af0e2`, `1,334-1,704 µs` vs. `2,756-3,295 µs` = `2.07×` mais rápido) + varredura cooperativa de prefixos em subgrupos `Wave-128` (`scan_s8 = 463`) + `OpSDotAccSat` na `Adreno 643` + túnel `WAIOSWG5` de `7` cápsulas, `896 B` e `0` saltos (`1,422 B < 1,472 B` da MTU de Wi-Fi), `PD #34` (`0x88CE` `WAIOSPPS`) com `OSPI0 AES-128` de cinco épocas no `Alif Ensemble E7` (`5` slots de chave, `keyrot5 = 0x83051091`) + `Arm Vela 5.2.0` de `9` estágios (`30` ops de NPU, `14,656` MACs, `0%` de fallback para CPU) + gatilho em hardware de tempo-alvo `PPS0` `IEEE 1588-2008` no `Synopsys DWMAC4` (`0 ns` de latência de disparo, `TSTARGT0 = 0x2`, `TSTRGTERR0 = 0`) liberando rajada em `J28` de `11 × 142 B = 1,562 B`, fechamento dual ortogonal por atualidade de época no `Slot P` de `13` vias na `JOUARENA` (`q24_raw_dist_p = 0`, `prov_p > prov_o`, `crc_p = 0xf4aaf87f != crc_o`, correversão em `O(1)`) e `111` teoremas Quad-Stack / `155` totais livres do axioma da escolha em `Lean 4.36.0` (`I1 = 128 µJ`). | Fato com fonte (commit público de referência) | Seção 15.3; [`/papers/sel4-heterogeneous-hil-consensus/`](/papers/sel4-heterogeneous-hil-consensus/) |
| Horizon `H65` (`hardware-invariance @ db58d86` / `0166305`, [`/papers/sel4-heterogeneous-hil-consensus/`](/papers/sel4-heterogeneous-hil-consensus/)): `seL4 Microkit 2.1.0` de `43-PD` + `3-VM` minimizado por GC (`loader.img` de `3.81 MiB`, `1,323` objetos CapDL, `28` portas passivas sem escrita, `744 / 744` rodadas após reinicialização a frio em `12/12` execuções de inicialização dupla, `+0` linhas em Ring-0), `PD #35` (`0x88CF` `WAIOSMEM`) com `DMA-BUF` FastRPC zero-copy (`4,096 B`, `fd = 6`) no `QCM6490` compartilhado em `6` handles `QnnMem_register` dentro de um `QnnContext` compartilhado de `3` grafos (`2,182 µs` vs. `4,565 µs` = `2.09×` mais rápido) + `VK_EXT_external_memory_dma_buf` zero-copy na `Adreno 643` executando `GL_KHR_shader_subgroup_ballot` (`0xe269964f`, `scan_s9 = 1337`) dentro de um túnel da Época 6 de `0` saltos, `1,024 B` e `8` cápsulas (`1,400 B < 1,472 B` MTU), `PD #36` (`0x88D0` `WAIOSTSN`) com `OSPI0 AES-128` de `6` épocas no `Alif Ensemble E7` (`keyrot6 = 0x83061091`) + `Arm Vela 5.2.0` de `10` estágios (`34` ops de NPU, `16,768` MACs, `0%` de fallback para CPU) + escalonamento de portas TSN em hardware no `Synopsys DWMAC4` (`MTL_TxQ0_Op_Mode = 0x0007000a`, rajada de Camada 2 em `J28` de `1,704 B`), fechamento de sub-rede de `14` vias no `Slot Q` (`0xC800`) na `JOUARENA` (proveniência Época 31, `q24_raw_dist_q = 0`, correversão em `O(1)`) sob `I1 = 128 µJ` e `115` teoremas Quad-Stack / `189` totais em `WaiosProofs` livres do axioma da escolha em `Lean 4.36.0`. | Fato com fonte (commit público de referência) | Seção 15.4; [`/papers/sel4-heterogeneous-hil-consensus/`](/papers/sel4-heterogeneous-hil-consensus/) |
| `open-standards` (`JCP` `C17`, `C21`, `C25`, `C36`; `JCR-1 v1.2`): fluxos duráveis de aceitação de emendas, débito exato `u64` de suborçamento marcado, piso de período de atualização de contador de `RAPL 10 ms` / `NVML 100 ms` (intervalos menores classificados como `Est`, nunca `HwShunt`), selagem `S2` de combustível Wasm e violação de energia em microVM, atenuação de concessão `DPoP` + `RFC 9396/8693`, recibos compostos híbridos `ML-DSA + Ed25519` (`213` vereditos entre linguagens) e respaldo contrafactual de citações do `JouleClaw` com registro de segurança de Merkle do Anexo III do Regulamento de Máquinas da UE. | Fato com fonte (suíte de padrões abertos) | [/standards/](/standards/); Seção 15.1 |

---

<div id="15-jouleos" class="anchor-alias" aria-hidden="true"></div>

## 15. JouleOS

O JouleOS é um projeto específico, concebido pelos autores da OpenIE para atender aos requisitos da Seção 13. Ele é descrito aqui como objeto de estudo, não como evidência em favor desses requisitos. Hardware, tempo de execução, linguagem e superfície constituem um único artefato. O nome desse arranjo é Unified Design Architecture.

O tempo de execução mede a coordenada que ocupa e rebaixa um único fluxo de intenção sobre essa coordenada. Uma coordenada pode ser um navegador, um processo hospedado, uma máquina virtual, um contêiner ou bare metal. O WebAssembly é um formato binário de instruções para uma máquina virtual baseada em pilha. Não é o conjunto de instruções de um chip. O tempo de execução WebAssembly é o sistema operacional que é visto. O mesmo módulo possui a mesma semântica em todas as coordenadas. Se a coordenada não puder honrar a capacidade ou a garantia energética, a intenção recusa.

A lei da máquina é um livro-razão de capacidades. Somente o kernel emite uma capacidade tipada. A delegação estreita o que foi concedido. A revogação ocorre por geração. A autoridade não é ambiente.

A persistência é um armazenamento de nível único. Os bytes em memória são os bytes duráveis. Cada mutação confirma ou reverte na fronteira de uma instrução.

O cronograma é a Energy-Oriented Computing. As famílias de refinamento executam da mais barata para a mais cara. A verificação é determinística. Um grande modelo de linguagem não é o juiz. O projeto situa Lawful próximo de um microjoule e LlmInLoop próximo de cinco milijoules.

O medidor lê o contador exposto pela plataforma e nomeia sua fonte. No Apple silicon, essa fonte é a interface de energia por processo. No Linux, é o RAPL. Nos demais ambientes, a fonte é um estimador, e um estimador não equivale a um joule medido. Classes distintas de trabalho não são somadas entre si.

O kernel bare-metal é a coordenada onde essa lei é nativa. Sua base computacional confiável é pequena e vinculada sem a biblioteca padrão do host. A compilação just-in-time permanece fora dessa base. Em todas as outras coordenadas, o que executa é esse mesmo tempo de execução. O kernel não é um segundo produto.

<div id="151-november-2026-horizon-h56-hypervisor-alif-dk-e7-quorum-and-post-quantum-receipt-spine--d744028---87b3a52---90fa086" class="anchor-alias" aria-hidden="true"></div>

### 15.1 Hipervisor Horizon `H56` de novembro de 2026, quórum Alif DK-E7 e espinha dorsal pós-quântica de recibos (`@ d744028` / `@ 87b3a52` / `@ 90fa086`)

Três marcos públicos de engenharia distribuídos entre `joule-os-sota @ d744028`, `hardware-invariance @ 87b3a52`, `joule-os-tristack @ 90fa086` e [`open-standards`](/standards/) instanciam os requisitos da Seção 13 em hipervisor, silício embarcado NPU/Ethernet, criptografia pós-quântica e provas verificadas por máquina:

- **Hipervisor `seL4` de `26-PD` + `3-VM` (`joule-os-sota @ d744028`)**: O Horizon `H56` particiona a execução em `26` domínios de proteção `seL4` e `3` máquinas virtuais isoladas com **`0` linhas de código de driver, JSON, TLS ou Ed25519 em Ring-0**, movendo `netd`, `signer` e `intentd` integralmente para domínios de proteção não privilegiados em Ring-3 conectados por anéis **`VirtIO 1.2`** (`Split` + `Packed` + `IN_ORDER` + `RING_RESET` + `MultiPort`).
- **Quórum ao vivo em hardware no Alif Ensemble DK-E7 (`hardware-invariance @ 87b3a52`, `joule-os-tristack @ 90fa086`)**: Executa quórum heterogêneo ao vivo no complexo de 4 CPUs do **Alif Ensemble DK-E7** (`Cortex-A32` + duplo `Cortex-M55`), microNPUs duplas **`Ethos-U55`** executando operadores compilados via Vela (`CONV+POOL+ADD`) e quadros Ethernet **`J28 DWMAC`** bidirecionais.
- **Portas criptográficas pós-quânticas e `55` teoremas em Lean `4.36.0`**: As fronteiras de admissão e de recibos impõem encapsulamento de chaves `FIPS 203 ML-KEM-512`, assinaturas `ML-DSA-44` e baseadas em hash sem estado `SLH-DSA-SHA3-128`, além de criptografia autenticada `NIST SP 800-232 Ascon`, acompanhadas por **`55` teoremas verificados pelo kernel do Lean `4.36.0`**.
- **Alinhamento com `JCP` e `JCR-1 v1.2` em `open-standards`**: Impõe as cláusulas `JCP` `C17`, `C21`, `C25` e `C36` (fluxos duráveis de aceitação de emendas, débito exato `u64` de suborçamento marcado, piso de período de atualização de contador de `RAPL 10 ms` e `NVML 100 ms` onde intervalos menores recebem grau `Est` e nunca `HwShunt`, selagem `S2` de combustível WebAssembly e violação de energia em microVM, e atenuação de concessão `DPoP` + `RFC 9396/8693`), recibos compostos híbridos `ML-DSA + Ed25519` do `JCR-1 v1.2` (`213` vereditos entre linguagens) e respaldo contrafactual de citações do `JouleClaw` com registros de segurança de Merkle do Anexo III do Regulamento de Máquinas da UE.

<div id="152-december-2026-horizon-h63-39-pd-370-mib-gc-minimized-sel4-zero-compile-qnncontext-bin-and-bidirectional-ieee-1588-2008-ptp-servo--10060fb" class="anchor-alias" aria-hidden="true"></div>

### 15.2 Horizon `H63` de dezembro de 2026: `seL4` de `39`-PD minimizado por GC em `3.70 MiB`, `QnnContext` `.bin` sem compilação e servo `PTP` `IEEE 1588-2008` bidirecional (`@ 10060fb`)

Avançando a partir do Horizon `H56` (`26` domínios de proteção) e do Horizon `H62` (`37` domínios de proteção), o **Horizon `H63`** (`hardware-invariance @ 10060fb`, detalhado em [`/papers/sel4-heterogeneous-hil-consensus/`](/papers/sel4-heterogeneous-hil-consensus/)) escala o hipervisor Quad-Stack para **`39` domínios de proteção `seL4 Microkit 2.1.0` e `3` máquinas virtuais Stage-2**, adicionando **`+0` linhas de código** à base Ring-0 do `joule-os-kernel`:

- **Imagem `seL4` de `3.70 MiB` minimizada por GC e `24` portas passivas sem escrita**: A vinculação de todos os `39` domínios de proteção com `--gc-sections -u microkit_name -u microkit_passive` reduz o `loader.img` em `4.25×`, de `15.72 MiB` (`4,225` objetos CapDL estáticos) para **`3.70 MiB` (`1,210` objetos raiz CapDL estáticos, `ppcall = 45.4 µs`)**, isolando o ingresso de hardware de borda não confiável atrás de **`24` portas de verificação MCS passivas sem nenhum mapeamento gravável de memória compartilhada (`rwMapCount = 0`)** ao longo de **`12 / 12` reinicializações a frio por perda de energia (`696 / 696` rodadas determinísticas)** sob conservação exata `I1 = 128 µJ` (`112 + 11 + 1 + 4 = 128 µJ`).
- **`QnnContext` `.bin` sem compilação no `Qualcomm QCM6490` e `OpSDotAccSat` assinado direto**: Hidrata a frio um binário `QnnContext` offline persistente de `13,120 B` (`0x88CB` `WAIOSCTX`, `CRC-32 = 0x4c89c6e2`) em **`466..506 µs`** contra `1,152..1,253 µs` da compilação de IR `.dlc` (**`2.47×..2.69×` mais rápido**), travando seis motores intra-SoC (incluindo `OpSDotAccSat` `4454` `sdot = 74` nativo em SPIR-V 1.6 na `Adreno 643`) dentro de um datagrama `X25519 + Ascon-AEAD128` não fragmentado de `768 B`, `6` cápsulas e `0` saltos (`WAIOSWG4 -> WAIOSWGU`, `1,414..1,415 B < 1,472 B` da MTU de Wi-Fi).
- **Servo `PTP` `IEEE 1588-2008` bidirecional no `Alif Ensemble E7` e fechamento do `Slot O`**: Combina rotação de chaves `OSPI0 AES-128` de quatro épocas no `SE-RTSS` (`keyrot4_tag = 0x83041091`) e execução concorrente Vela de `8` estágios nas duas `Ethos-U55` (`26` ops, `12,544` MACs, `0%` de fallback para CPU) com um **servo `PTP` bidirecional em hardware `Synopsys DWMAC` de TX (`TTSS`) + RX (`CTXT`, `23` descritores)** (`0x88CC` `WAIOSSRV`) que trava o desvio de relógio de **`-24,960 ns` para `40 ns` (convergência de `624×`, atraso de caminho de `4,520 ns`)** e promove o **`Slot O`** `JOUARENA` de `12` vias com **distância zero exata em `Q24`, `Q12` e `Q8`** (`q24_raw_dist_o = 0`, `q12_subdist_o = 0`), respaldado por **`107` teoremas Quad-Stack / `148` teoremas totais livres do axioma da escolha em `Lean 4.36.0`** (`1,592` declarações em seis kernels distribuídas por quatro repositórios da OpenIE).

<div id="153-december-2026-horizon-h64-41-pd-375-mib-sel4-multi-graph-shared-qnncontext-bin--wave-128-scan-and-synopsys-dwmac4-pps0-target-time-hardware-triggering--5eda7bf" class="anchor-alias" aria-hidden="true"></div>

### 15.3 Horizon `H64` de dezembro de 2026: `seL4` de `41`-PD em `3.75 MiB`, `QnnContext` `.bin` compartilhado multigrafo + varredura `Wave-128` e disparo em hardware por tempo-alvo `PPS0` no `Synopsys DWMAC4` (`@ 5eda7bf`)

Avançando diretamente a partir do Horizon `H63` (`39` domínios de proteção), o **Horizon `H64`** (`hardware-invariance @ 5eda7bf`, detalhado em [`/papers/sel4-heterogeneous-hil-consensus/`](/papers/sel4-heterogeneous-hil-consensus/)) expande a espinha dorsal de isolamento Quad-Stack para **`41` domínios de proteção `seL4 Microkit 2.1.0` e `3` máquinas virtuais Stage-2** (`loader.img` de `3.75 MiB`, `1,262` objetos raiz CapDL estáticos, **`26` portas de verificação passivas sem escrita** com `rwMapCount = 0`, **`720 / 720` rodadas após reinicialização a frio em `12 / 12` execuções de inicialização dupla** e `+0` linhas adicionadas ao `joule-os-kernel` em Ring-0):

- **`PD #33` (`0x88CD` `WAIOSMGQ`): `QnnContext` `.bin` compartilhado multigrafo e varredura cooperativa `Wave-128` no `QCM6490`**: Hidrata um binário compartilhado multigrafo `QnnContext` de `25,544 B` (`numGraphs = 2`, `34 = 17 + 17` ops, CRC `0x461af0e2`) em **`1,334-1,704 µs` vs. `2,756-3,295 µs` na composição dupla (`2.07×` mais rápido)** ao lado da varredura cooperativa de prefixos em subgrupos `Wave-128` (`scan_s8 = 463`), de `OpSDotAccSat` nativo com sinal na `Adreno 643` e de um **túnel `WAIOSWG5` de `896 B`, `7` cápsulas e `0` saltos na Época 5 (`1,422 B < 1,472 B` da MTU de Wi-Fi)**.
- **`PD #34` (`0x88CE` `WAIOSPPS`): Cinco épocas `AES-128` + `Arm Vela 5.2.0` de `9` estágios + gatilho de tempo-alvo `PPS0` no `Alif Ensemble E7`**: Rotaciona `5` slots de chave em hardware `OSPI0 AES-128` (`keyrot5 = 0x83051091`), executa `30` ops de NPU (`14,656` MACs, `0%` de fallback para CPU) nos dois núcleos `Ethos-U55` concorrentes e combina o servo `PTP` bidirecional do `H63` (`-24,960 ns -> 40 ns`) com um **gatilho ativo em hardware de tempo-alvo `PPS0` `IEEE 1588-2008` no `Synopsys DWMAC4` (`0 ns` de latência de disparo, `TSTARGT0 = 0x2`, `TSTRGTERR0 = 0`)** liberando uma rajada de Camada 2 em `J28` de `11 × 142 B = 1,562 B`.
- **Fechamento dual ortogonal por atualidade de época no `Slot P` de `13` vias na `JOUARENA` e `155` teoremas livres do axioma da escolha em `Lean 4.36.0`**: Desempata distâncias zero exatas em ponto fixo (`q24_raw_dist_p = 0`, `q12_subdist_p = 0`, `dist_p = 0`) via atualidade de época nos `56` bits superiores (`prov_p > prov_o`, `crc_p = 0xf4aaf87f != crc_o`) com correversão em `O(1)` (`tx_epoch: 28 -> 29 -> 30`) e conservação exata `I1 = 128 µJ` ao longo de **`111` teoremas Quad-Stack / `155` teoremas totais do `waiOS` livres do axioma da escolha em `Lean 4.36.0`**.

<div id="154-december-2026-horizon-h65-43-pd-381-mib-sel4-zero-copy-fastrpc-dma-buf--vulkan-subgroup-ballot-10-stage-vela--dwmac4-tsn-gate-schedule-and-slot-q-closure--db58d86" class="anchor-alias" aria-hidden="true"></div>

### 15.4 Horizon `H65` de dezembro de 2026: `seL4` de `43`-PD em `3.81 MiB`, `DMA-BUF` FastRPC zero-copy + votação de subgrupo `Vulkan`, `Arm Vela 5.2.0` de `10` estágios + escalonamento TSN no `Synopsys DWMAC4` e fechamento no `Slot Q` (`@ db58d86` / `0166305`)

Avançando a partir do Horizon `H64` (`41` domínios de proteção), o **Horizon `H65`** (`hardware-invariance @ db58d86` / `0166305`, detalhado em [`/papers/sel4-heterogeneous-hil-consensus/`](/papers/sel4-heterogeneous-hil-consensus/)) escala o hipervisor Quad-Stack para **`43` domínios de proteção e `3` máquinas virtuais sob `seL4 Microkit 2.1.0`** (`loader.img` de **`3.81 MiB`**, **`1,323` objetos `CapDL`**, **`28` portas passivas sem escrita**, **`744 / 744` rodadas após reinicialização a frio em `12 / 12` execuções de inicialização dupla**, `+0` linhas adicionadas em Ring-0 e **`115` teoremas Quad-Stack / `189` totais em `WaiosProofs` livres do axioma da escolha em `Lean 4.36.0`**):

- **`PD #35` (`0x88CF` `WAIOSMEM`): `DMA-BUF` FastRPC zero-copy e `VK_EXT_external_memory_dma_buf` no `QCM6490`**: Compartilha um `DMA-BUF` FastRPC zero-copy (`4,096 B`, `fd = 6`) em `6` handles `QnnMem_register` dentro de um `QnnContext` compartilhado de `3` grafos (**`2,182 µs` vs. `4,565 µs` = `2.09×` mais rápido**) acoplado à importação zero-copy `VK_EXT_external_memory_dma_buf` na `Adreno 643` executando `GL_KHR_shader_subgroup_ballot` (`0xe269964f`, `scan_s9 = 1337`), selado dentro de um túnel da Época 6 de `0` saltos, `1,024 B` e `8` cápsulas (`1,400 B < 1,472 B` MTU).
- **`PD #36` (`0x88D0` `WAIOSTSN`): Seis épocas `OSPI0 AES-128` + `Arm Vela 5.2.0` de `10` estágios + escalonamento TSN no `Synopsys DWMAC4`**: Combina rotação `OSPI0 AES-128` de `6` épocas (`keyrot6 = 0x83061091`) e **`Arm Vela 5.2.0` de `10` estágios (`34` ops de NPU, `16,768` MACs, `0%` de fallback para CPU)** no `Alif Ensemble E7` com um escalonamento de portas TSN em hardware no `Synopsys DWMAC4` (`MTL_TxQ0_Op_Mode = 0x0007000a`, rajada de Camada 2 em `J28` de `1,704 B`).
- **Fechamento da sub-rede `Slot Q` (`0xC800`) de `14` vias na `JOUARENA`**: Sela a proveniência da Época 31 (`q24_raw_dist_q = 0`, correversão em `O(1)`) sob conservação exata `I1 = 128 µJ`.
