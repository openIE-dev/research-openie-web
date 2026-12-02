---
title: "La búsqueda de JouleOS"
deck: "Una revisión de cómo se componen hoy los sistemas operativos, los conjuntos de instrucciones y los entornos aislados para agentes, y de los requisitos que debe cumplir una máquina para planificar, medir y rechazar a un agente bajo un presupuesto de energía — junto con la materialización Horizonte H65 (@ db58d86) en seL4 Microkit 2.1.0 de 43 PD + 3 VM (3,81 MiB, 28 compuertas pasivas de cero escritura, 744/744 rondas tras reinicio en frío y 115 teoremas Quad-Stack / 189 totales en Lean 4.36.0)."
lang: "es"
source: "jouleos"
complete: true
---

<div id="the-search-for-jouleos" class="anchor-alias" aria-hidden="true"></div>

<div id="abstract" class="anchor-alias" aria-hidden="true"></div>

## Resumen

Este estudio revisa cómo se componen hoy los núcleos, los sistemas de construcción, los invitados y los conjuntos de instrucciones, muestra que ninguno de ellos convierte la energía en condición de la acción de un agente y enumera los requisitos verificables para una máquina que sí lo haga, cerrando en la Sección 15 con el estado medido de JouleOS hasta **Horizonte `H65` (`@ db58d86` / `0166305`)** (`seL4 Microkit 2.1.0` de `43` PD + `3` VM en `3.81 MiB`, `1,323` objetos CapDL, `28` compuertas pasivas de cero escritura, `744 / 744` rondas tras reinicio en frío en `12 / 12` arranques duales y `115` teoremas Quad-Stack / `189` totales en `WaiosProofs` sin axioma de elección en `Lean 4.36.0` bajo `I1 = 128 µJ`).

**En palabras sencillas**

1. Las computadoras actuales apilan muchas capas separadas, y los agentes de IA se añaden encima sin cambiar lo que hay debajo.
2. Ninguna de esas capas pregunta, antes de que un agente actúe, cuánta energía consumirá la acción ni si está permitida.
3. Una máquina construida para agentes debería medir la energía, asignar a cada agente un presupuesto estricto y rechazar cualquier acción que lo incumpla.

Las computadoras son hardware. El software es ingeniería aplicada escrita para ese hardware bajo restricciones.

---

<div id="1-what-this-study-is" class="anchor-alias" aria-hidden="true"></div>

## 1. Qué es este estudio

Este estudio da cuenta del tejido de cómputo existente y del software escrito para él. Los problemas de ese tejido y de ese software son la cuestión central. En la pila tal como se compone hoy no existe una máquina que planifique, mida y rechace a un agente bajo una ley. La necesidad que enuncian esos problemas apunta a una solución del tipo de JouleOS. Este estudio no es un documento de ese proyecto.

Es una revisión de cómo se compone hoy el cómputo seguro. Es una guía de diseño sobre lo que una máquina debe expresar si se pretende planificar, medir y rechazar a un agente bajo una ley. No es una clasificación de núcleos. No es un eslogan sobre informática ecológica.

La regla de ordenación empleada en todo el texto se enuncia una sola vez. Entre los sistemas que superan la prueba de corrección de una tarea, los sistemas se ordenan según la energía hasta la finalización, en julios. La latencia, los recuentos de tokens y las puntuaciones en bancos de pruebas no son la unidad que decide si una acción está permitida.

<div id="terms-used-here" class="anchor-alias" aria-hidden="true"></div>

### Términos utilizados aquí

La implementación de referencia en software es la ruta de software que somete a prueba una afirmación del estudio sin síntesis en placa ni medición de encapsulado. El valor de la información es la ganancia esperada en el rendimiento de una decisión por observar una magnitud antes de decidir (R. A. Howard, "Information Value Theory," IEEE Transactions on Systems Science and Cybernetics 2(1), 1966, doi:10.1109/TSSC.1966.300074). Cuando un enunciado descansa en un análisis inédito de los autores de OpenIE, el texto lo indica explícitamente. Se trata de una definición o de una lectura, no de una demostración por vía privada.

El orden didáctico y los seis contratos proceden del análisis inédito de la pila realizado por los autores de OpenIE, trazado antes de dar nombre a ningún destino. Cada ubicación de un sistema con nombre propio se apoya en la página pública del propio sistema, citada allí donde aparece.

Los estándares que nombran la planificación, la ley, la confirmación y la escalera de aislamiento son especificaciones públicas en borrador alojadas en transaction.science: [eoc.transaction.science](https://eoc.transaction.science/), [jcp.transaction.science](https://jcp.transaction.science/), [joulecontract.transaction.science](https://joulecontract.transaction.science/) y [sandbox.transaction.science](https://sandbox.transaction.science/). Se menciona JouleOS allí donde una solución de esa índole constituye la respuesta que exigen los problemas.

---

<div id="2-the-view-that-assumes-the-floor-is-fixed" class="anchor-alias" aria-hidden="true"></div>

## 2. La visión que da por sentado que el suelo es fijo

Muchos proyectos formulan una visión del problema de la seguridad de los agentes dando por sentado que la capa subyacente es fija. El núcleo se mantiene. El modelo de procesos se mantiene. La ruta de instalación se mantiene. Se envuelve al agente. Esa envoltura es el producto. Dos casos concretos presentes ya en el material de referencia ilustran la clase.

<div id="21-nvidia-openshell-on-top-of-an-existing-agent" class="anchor-alias" aria-hidden="true"></div>

### 2.1 NVIDIA OpenShell sobre un agente existente

El 28 de septiembre de 2026, NVIDIA anunció la Open Agent Safety Platform. OpenShell es el entorno de ejecución seguro de código abierto dentro de esa plataforma. El blog técnico público y el comunicado para inversores describen un entorno aislado (sandbox), un supervisor externo a la carga de trabajo del agente, controles de políticas y un vigilante opcional fuera de banda llamado Sentry que puede ejecutarse en unidades de procesamiento de datos BlueField. El agente sigue siendo un proceso hijo. El sistema operativo anfitrión y su ley privilegiada siguen siendo el suelo. OpenShell fija límites para agentes que se ejecutan en procesadores centrales. Sentry añade monitorización y cuarentena desde un dominio de silicio separado cuando hay hardware BlueField presente. OpenShell puede ejecutarse sin ese hardware. El mecanismo común es claro: la seguridad es un entorno de ejecución superpuesto a una pila de agentes ya existente, no una reescritura de la ley de la máquina.

Fuentes de esta ubicación: Blog técnico de NVIDIA, "Add Runtime Controls to AI Agents with NVIDIA OpenShell," 28 de septiembre de 2026 (https://developer.nvidia.com/blog/add-runtime-controls-to-ai-agents-with-nvidia-openshell/); comunicado de prensa para inversores de NVIDIA fechado el 28 de septiembre de 2026 (https://investor.nvidia.com/news/press-release-details/2026/NVIDIA-Launches-Open-Agent-Safety-Platform-to-Secure-Agents-From-Testing-to-Deployment/default.aspx); documentación de NVIDIA OpenShell sobre cómo la pasarela, el supervisor y el entorno aislado dividen el control y la aplicación (https://docs.nvidia.com/openshell/dev/about/how-it-works).

<div id="22-openhuman-a-rust-harness-whose-core-stays-on-the-host" class="anchor-alias" aria-hidden="true"></div>

### 2.2 OpenHuman: un arnés en Rust cuyo núcleo permanece en el anfitrión

OpenHuman es un arnés de agentes de código abierto con un núcleo en Rust, publicado bajo licencia GPL-3.0 y descrito en su README como beta temprana (https://github.com/tinyhumansai/openhuman). El mismo núcleo ejecuta una aplicación de escritorio, una interfaz de navegador, un cliente de terminal y una biblioteca integrable. Las cifras de densidad de ese README son mediciones de memoria procedentes de barridos de flota y tiempos de arranque en frío del propio proyecto.

El diseño del entorno aislado en las solicitudes de extracción (pull requests) y en la documentación de seguridad del propio proyecto muestra el mecanismo común que aquí importa. Los motores de aislamiento reciben los nombres `None`, `Local` y `Docker`. `Local` utiliza Landlock en Linux, Seatbelt en macOS o AppContainer en Windows, con un respaldo documentado sin efecto (no-op) allí donde el anfitrión no ofrece jaula. `Docker` ejecuta contenedores efímeros con valores predeterminados endurecidos cuando se selecciona esa vía. `ReadOnly` se resuelve como `None` a efectos de aislamiento de ejecución: no añade una jaula. Las herramientas con privilegios elevados, tales como `git`, instalación, gestión de `docker` y operaciones sobre procesos, están definidas para salir de la jaula y ejecutarse en la ruta del anfitrión. El núcleo se ejecuta siempre en el anfitrión. El agente queda confinado allí donde el arnés decide confinar la ejecución de herramientas. El núcleo anfitrión y el modelo de procesos siguen siendo el suelo.

Fuentes: README de OpenHuman (https://raw.githubusercontent.com/tinyhumansai/openhuman/main/README.md); solicitud de extracción 3261 de OpenHuman que describe los motores de aislamiento y la ruta elevada (https://github.com/tinyhumansai/openhuman/pull/3261); página de arquitectura de seguridad de OpenHuman (https://tinyhumans.gitbook.io/openhuman/developing/architecture/security).

<div id="23-the-class-not-the-brand" class="anchor-alias" aria-hidden="true"></div>

### 2.3 La clase, no la marca

OpenShell y OpenHuman no son los únicos miembros de la clase. Son dos instancias con nombre propio. El mecanismo común es idéntico. Se construye una visión de la seguridad de los agentes tratando como asunto resuelto el software privilegiado que yace bajo el agente. Mixture of Limits (mezcla de límites) no puede reducirse a un supervisor situado junto a ese acuerdo previo. Metabolic Intelligence (inteligencia metabólica) no puede reducirse a un modelo más barato detrás de la misma ruta de instalación. El suelo tiene que formar parte de la revisión.

---

<div id="3-the-teaching-line-silicon-to-human-interface" class="anchor-alias" aria-hidden="true"></div>

## 3. La línea didáctica: del silicio a la interfaz humana

Antes de cualquier nombre de producto, conviene enseñar la línea. Los autores de OpenIE la llaman la pila didáctica. Es un orden didáctico, no un censo de productos. De abajo arriba:

1. Silicio
2. Chip
3. Placa
4. Firmware
5. Conjunto de instrucciones
6. Abstracción de hardware
7. Sistema operativo
8. Compilador y entorno de ejecución
9. Programas
10. Interfaz humana

El silicio es el material. El chip es ese circuito convertido en componente. La placa es el chip junto con alimentación, relojes, memoria y conectores. Esos tres elementos constituyen la computadora. Existen haya o no programa alguno presente.

El firmware es el primer software escrito para esa placa. Pone en marcha la placa y se comunica con los dispositivos montados en ella. Es ingeniería aplicada. No es una capa del silicio.

El conjunto de instrucciones es el contrato que ofrece el chip. Nombra las operaciones que el chip ejecutará y las reglas relativas a registros, memoria y trampas (traps). El lenguaje ensamblador se sitúa al lado de ese contrato. Es texto que nombra directamente las operaciones del chip. En una computadora anfitriona suele emitirlo un compilador. En un microcontrolador es a menudo donde termina el producto de software. La línea didáctica no inventa un undécimo peldaño numerado para el ensamblador. El ensamblador se sitúa al lado del conjunto de instrucciones.

La abstracción de hardware es software que oculta las diferencias de placa y de chip al software situado por encima. Los documentos de los fabricantes no siempre la colocan en un peldaño independiente bajo el sistema operativo. La documentación de controladores de Microsoft sitúa una capa de abstracción de hardware dentro de Windows. CMSIS y una HAL de fabricante como STM32CubeF4 HAL son bibliotecas, no sistemas operativos. La línea didáctica conserva el orden del análisis de la pila de OpenIE. Los contratos posteriores se niegan a ascender la abstracción de hardware a una séptima clase de entidad.

Un sistema operativo, en esta línea, es software que gestiona la computadora para otros programas. Ese peldaño no corresponde a una sola función. La separación se hace por función, no por fama.

Un compilador transforma el texto de una persona en instrucciones para un contrato. Un entorno de ejecución acompaña al programa mientras se ejecuta. Ambos son ingeniería aplicada para un contrato de hardware. No son la computadora.

Los programas son el trabajo. Un agente es un programa. Ocupa este peldaño. No es una nueva clase de materia ni un sistema operativo.

La interfaz humana es el punto donde una persona se encuentra con ese trabajo: una pantalla, un teclado, un puntero, un canal de voz o una consola serie. La línea didáctica termina en una persona. Los agentes, los sensores y otras máquinas son clientes reales de esa computadora. No son peldaños por encima de la persona. Son otras pilas, o invitados de una pila.

Fuente del orden de diez peldaños: el análisis inédito de la pila de los autores de OpenIE, secciones 2, 3 y 7. Los sistemas con nombre propio se ubican según sus propias páginas públicas.

---

<div id="4-where-the-teaching-line-already-splits" class="anchor-alias" aria-hidden="true"></div>

## 4. Donde la línea didáctica ya se bifurca

La línea parece una sola escalera. Sin embargo, ya se bifurca de tres maneras en el estudio de trabajo.

<div id="41-host-computer-and-microcontroller" class="anchor-alias" aria-hidden="true"></div>

### 4.1 Computadora anfitriona y microcontrolador

Un microcontrolador suele detenerse antes de llegar a un sistema operativo anfitrión. Sus paradas honestas son el firmware y el ensamblador por sí solos, o un pequeño núcleo de tiempo real que no es un producto anfitrión. FreeRTOS y Zephyr son núcleos para esa región. La propia página de preguntas frecuentes de seL4 señala que usar seL4 sin una unidad completa de gestión de memoria tiene poco sentido, porque su gestión de recursos se basa en memoria virtual. Máquinas distintas. Paradas distintas. Una sola línea didáctica.

<div id="42-assembly-and-the-compiler" class="anchor-alias" aria-hidden="true"></div>

### 4.2 El lenguaje ensamblador y el compilador

El ensamblador y el compilador no son dos nombres para un mismo peldaño. En la línea del microcontrolador, el compilador suele haberse ejecutado en un anfitrión cuya salida se cargó después en la placa. En la línea del anfitrión, el compilador y el entorno de ejecución constituyen su propio peldaño muy por encima del conjunto de instrucciones. La introducción de Yocto documenta la misma separación desde el lado de la construcción: un anfitrión de construcción produce una imagen destinada a otro hardware. El peldaño del compilador y el peldaño del conjunto de instrucciones residen a menudo en máquinas distintas.

<div id="43-firmware-hardware-abstraction-and-the-operating-system" class="anchor-alias" aria-hidden="true"></div>

### 4.3 Firmware, abstracción de hardware y sistema operativo

El firmware pone en marcha una placa concreta. La abstracción de hardware oculta diferencias. Un sistema operativo gestiona la computadora para otros programas. Un solo producto puede contener los tres. Colapsarlos es el modo en que las diez estancias parecen terminadas cuando no lo están.

Fuente: el análisis inédito de la pila de los autores de OpenIE, sección 3. Los sistemas con nombre propio se ubican según sus propias páginas públicas.

---

<div id="5-operating-systems-are-not-one-thing" class="anchor-alias" aria-hidden="true"></div>

## 5. Los sistemas operativos no son una sola cosa

El peldaño de la pila didáctica llamado "sistema operativo" reúne software que no comparte una misma función. Conviene organizar por función, sin clasificar jerárquicamente ni ordenar por país o laboratorio.

<div id="51-kernel" class="anchor-alias" aria-hidden="true"></div>

### 5.1 Núcleo

Un núcleo (kernel) es software que se ejecuta con la autoridad privilegiada del hardware y gestiona recursos para el resto del software. La página de preguntas frecuentes de seL4 emplea esa definición: el código del núcleo es código que se ejecuta en el modo privilegiado del hardware.

Linux es un núcleo. El README distribuido con el código fuente del núcleo afirma que el núcleo Linux es el corazón de cualquier sistema operativo Linux y separa el trabajo de quien mantiene una distribución del trabajo del núcleo. XNU es un núcleo. El README de XNU de Apple lo sitúa dentro de Darwin para su uso en macOS e iOS. macOS es el sistema operativo que una persona arranca. XNU no es el producto completo. El núcleo de Windows es el centro privilegiado del que habla la documentación de controladores de Microsoft cuando menciona "el resto del sistema operativo" por encima de la capa de abstracción de hardware. Este estudio utiliza el nombre que figura en esa página.

<div id="52-distribution" class="anchor-alias" aria-hidden="true"></div>

### 5.2 Distribución

Una distribución es un sistema empaquetado: un núcleo más las bibliotecas, los programas y las políticas que conforman un producto arrancable. Poky es la distribución de referencia del Yocto Project. El propio proyecto advierte que Poky no es una distribución de nivel de producto, sino un punto de partida.

<div id="53-build-system" class="anchor-alias" aria-hidden="true"></div>

### 5.3 Sistema de construcción

El Yocto Project es un sistema de construcción para elaborar un sistema personalizado basado en Linux destinado a un producto embebido. BitBake es su motor de tareas. Yocto no es un núcleo. El núcleo dentro de una imagen construida con él es Linux. Llamar sistema operativo a Yocto colapsa la construcción con aquello que construye. Buildroot es otra herramienta que genera un sistema Linux embebido mediante compilación cruzada. `west` es la metaherramienta de Zephyr. Ninguna de ellas es el núcleo que ayuda a construir.

<div id="54-middleware" class="anchor-alias" aria-hidden="true"></div>

### 5.4 Middleware

Robot Operating System 2 es middleware. La documentación de ROS 2 afirma, con sus propias palabras, que pese al nombre ROS no es un sistema operativo en el sentido tradicional. Es un conjunto de herramientas y bibliotecas para desarrollar aplicaciones robóticas. Los nodos pueden residir en un solo proceso, en procesos distintos o en máquinas distintas. ROS 2 se apoya sobre Ubuntu, Windows o macOS. Una distribución de ROS es un conjunto empaquetado de ese middleware. No es una distribución de Linux ni un núcleo.

<div id="55-hypervisor" class="anchor-alias" aria-hidden="true"></div>

### 5.5 Hipervisor

Un hipervisor ejecuta otros sistemas operativos como invitados en una misma máquina. Xen es un hipervisor de tipo 1. KVM es Linux desempeñando la función de hipervisor como módulo del núcleo. bhyve es el hipervisor integrado en el sistema base de FreeBSD. Hyper-V es el hipervisor de tipo 1 de Microsoft. Jailhouse particiona junto a Linux. ACRN es un hipervisor de referencia de tipo 1 para dispositivos embebidos. seL4 puede alojar Linux como invitado. El hipervisor no es el invitado.

<div id="56-verified-kernel-and-separation-kernel" class="anchor-alias" aria-hidden="true"></div>

### 5.6 Núcleo verificado y núcleo de separación

seL4 es un micronúcleo con una demostración comprobada por máquina. Trustworthy Systems describe la demostración de corrección funcional completada en 2009. Muen es un núcleo de separación para Intel x86/64 escrito en SPARK 2014. ProvenCore lleva por título el de micronúcleo formalmente verificado en la página de su fabricante. Estos sistemas representan la ley de la máquina acompañada de una demostración o de una partición. No son un concurso de popularidad frente a Linux.

<div id="57-real-time-kernel" class="anchor-alias" aria-hidden="true"></div>

### 5.7 Núcleo de tiempo real

FreeRTOS, Zephyr, RTEMS, Apache NuttX, Eclipse ThreadX, Tock, Hubris, RIOT, Apache Mynewt, Contiki-NG, VxWorks, QNX, INTEGRITY y embOS quedan situados por el estudio de trabajo en la región de tiempo real y sistemas embebidos. Mbed OS se incluye con una nota de fin de ciclo de vida: la página de organización de Arm indica que Mbed se retiró en julio de 2026. La ejecución sobre metal desnudo (bare metal) sigue siendo un esquema de control, no un sistema operativo.

<div id="58-teaching-kernel-and-research-kernel" class="anchor-alias" aria-hidden="true"></div>

### 5.8 Núcleo docente y núcleo de investigación

xv6, Pintos, Nachos y OS/161 son núcleos docentes. Sistemas de investigación como los trabajos sobre Exokernel, Singularity, Barrelfish y CertiKOS responden preguntas de laboratorio. Son la ley de la máquina escrita para que una persona pueda leerla o para que un laboratorio ponga a prueba una respuesta. No son el sistema anfitrión que una persona adquiere como producto ni constituyen un nuevo tipo de contrato.

<div id="59-library-operating-system-and-unikernel" class="anchor-alias" aria-hidden="true"></div>

### 5.9 Sistema operativo biblioteca y unikernel

MirageOS construye unikernels a partir de bibliotecas y los ejecuta bajo un hipervisor. Unikraft e IncludeOS son otras vías de sistemas operativos biblioteca y unikernels. La aplicación y las funciones del sistema operativo se enlazan en una única imagen invitada. El invitado carece de silicio propio en el esquema.

<div id="510-other-host-operating-systems-by-job" class="anchor-alias" aria-hidden="true"></div>

### 5.10 Otros sistemas operativos anfitriones, por función

FreeBSD, NetBSD, OpenBSD, DragonFly BSD, illumos (núcleo base, con distribuciones derivadas), Redox, Fuchsia sobre Zircon, OpenHarmony (Linux o LiteOS detrás de una capa de abstracción de núcleo), SerenityOS, Haiku, MINIX 3, HelenOS, GNU Hurd, MenuetOS, KolibriOS y ToaruOS son sistemas anfitriones o de núcleo anfitrión que el estudio de trabajo ubicó a partir de las páginas consultadas. Son alternativas de la ley de la máquina o de un sistema completo en torno a esa ley. Aquí no se ordenan jerárquicamente.

<div id="511-what-not-to-collapse" class="anchor-alias" aria-hidden="true"></div>

### 5.11 Qué no se debe colapsar

Linux es un núcleo. Una distribución de Linux es un sistema empaquetado alrededor de ese núcleo. Yocto construye tales sistemas y no es en sí mismo el núcleo. Poky es la distribución de referencia dentro de esa construcción. ROS 2 es middleware sobre un anfitrión. Windows y macOS son sistemas operativos que una persona arranca. XNU es el núcleo que utiliza macOS. seL4 es un micronúcleo verificado que también puede alojar invitados. Xen es un hipervisor. FreeRTOS y Zephyr son núcleos para máquinas pequeñas. Los núcleos docentes son núcleos docentes. MirageOS es un sistema operativo biblioteca construido como unikernel.

Quien dice "el sistema operativo" refiriéndose a todos ellos a la vez está utilizando un solo peldaño para muchas funciones distintas.

Fuente: el análisis inédito de la pila de los autores de OpenIE, secciones 4, 8, 9, 10 y 11. Los sistemas con nombre propio se ubican según sus propias páginas públicas.

<div id="512-three-names-that-stay-unresolved" class="anchor-alias" aria-hidden="true"></div>

### 5.12 Tres nombres que permanecen sin resolver

El HarmonyOS comercial permanece entre dos afirmaciones. La descripción general de OpenHarmony indica que el proyecto emplea un diseño multinúcleo, Linux o LiteOS, detrás de una capa de abstracción de núcleo. Las páginas de documentación de consumo de Huawei consultadas para el estudio de trabajo devolvieron un contenedor titulado Document sin ninguna frase sobre el núcleo. No se declara ningún núcleo para el producto comercial.

WeensyOS permanece sin resolver. Las direcciones URL del curso devolvieron un error 404 durante el estudio de trabajo. La página principal del curso de 2026 no lo menciona. No se conjetura ningún núcleo.

Taos permanece sin resolver. Ninguna página consultada indicó qué es. No se conjetura ningún núcleo.

---

<div id="6-instruction-sets-are-contracts-that-move" class="anchor-alias" aria-hidden="true"></div>

## 6. Los conjuntos de instrucciones son contratos que se mueven

Un conjunto de instrucciones es un contrato. El chip promete operaciones, registros y las reglas para la memoria y las trampas. El software se escribe frente a esa promesa. La promesa no es una constante natural. Los fabricantes publican revisiones.

Las extensiones hacen crecer una familia desde dentro: Intel AVX-512 es una extensión del conjunto de instrucciones de la arquitectura Intel. Las bases se dividen: RISC-V publica bases y extensiones ratificadas, incluidas RV32 y RV64. Las líneas de productos cambian de chip: Apple anunció la transición a Apple silicon en 2020, con Rosetta como traducción, y páginas posteriores de Apple acotan cuánto tiempo permanecerá esa traducción. Los aceleradores son segundas computadoras con su propia memoria. PTX y la forma SASS que vuelcan las herramientas de NVIDIA son contratos de instrucciones de esa segunda computadora, no una séptima clase de entidad junto al contrato del anfitrión. CHERI amplía conjuntos de instrucciones existentes con capacidades arquitectónicas. No es una base sustitutiva que borre MIPS, RISC-V o Arm.

La traducción se sitúa entre contratos. Rosetta, el Tiny Code Generator de QEMU, box64 y FEX constituyen esa capa. La traducción no convierte dos contratos en el mismo. WebAssembly es un formato de instrucciones binarias para una máquina virtual basada en pila. No es el conjunto de instrucciones de un chip. WASI es una interfaz de sistema para software compilado a WebAssembly. No es un sistema operativo.

Fuente: el análisis inédito de la pila de los autores de OpenIE, secciones 5, 8 y 11. Los sistemas con nombre propio se ubican según sus propias páginas públicas.

---

<div id="7-what-the-ai-install-path-treats-as-fixed" class="anchor-alias" aria-hidden="true"></div>

## 7. Lo que la ruta de instalación de IA trata como fijo

Los documentos de instalación de CUDA y PyTorch que recibe en primer lugar una persona encabezan el recorrido con un anfitrión de desarrollo, una ruta de Linux homologada para CUDA, Python para el programa del modelo y un procesador gráfico como destino del trabajo pesado. Esos mismos documentos ya enumeran más de una familia de conjuntos de instrucciones y más de un anfitrión. Lo fijo es el punto de partida. Quien sigue la ruta principal desemboca en un anfitrión Linux, Python y un procesador gráfico NVIDIA, y el resto de la computadora desaparece de la conversación.

Contrástese ese punto de partida con las secciones anteriores. La columna del microcontrolador es una computadora. seL4 es un núcleo capaz de alojar Linux como invitado. ROS 2 es middleware. Se siguen escribiendo núcleos docentes. Se siguen revisando los conjuntos de instrucciones. La guía de instalación de IA comienza una vez que esos hechos se han declarado cerrados con el fin de poner en marcha una cadena de herramientas.

Fuente: el análisis inédito de la pila de los autores de OpenIE, sección 6. Los sistemas con nombre propio se ubican según sus propias páginas públicas.

---

<div id="8-the-constellation-by-job" class="anchor-alias" aria-hidden="true"></div>

## 8. La constelación por función

El estudio de trabajo trazó los otros caminos, el ámbito académico y de investigación, otra mirada y los cabos sueltos como mapas agrupados por función. El método es lo esencial.

Entre las funciones ya separadas figuran: sistema operativo anfitrión, núcleo, núcleo de tiempo real, núcleo verificado o de separación, hipervisor, unikernel o sistema operativo biblioteca, contrato de conjunto de instrucciones, contrato de acelerador, capa de traducción, sistema de construcción, distribución, middleware, biblioteca de abstracción de hardware, núcleo docente, núcleo de investigación y superficie humana.

La fama no es una fuente. Un nombre aparece porque una página de proyecto, una página de fabricante, una página universitaria o una página de estándares respondió e indicó su función. Organizar por país o por laboratorio inventaría una geografía que este estudio rechaza. Las críticas a una ubicación señalan mecanismos comunes: etiqueta funcional errónea, construcción colapsada con el núcleo, middleware llamado sistema operativo o invitado dibujado como si poseyera silicio propio.

Fuente: el análisis inédito de la pila de los autores de OpenIE, secciones 8 a 11. Los sistemas con nombre propio se ubican según sus propias páginas públicas.

---

<div id="9-the-handful-of-contracts" class="anchor-alias" aria-hidden="true"></div>

## 9. El puñado de contratos

El catálogo refleja lo que ocurre cuando cada laboratorio publica un nombre en vez de indicar qué contrato habla. Contrastadas con el estudio, las funciones se reducen a seis. Ni una más. El middleware, la abstracción de hardware, el firmware y una distribución no constituyen un séptimo contrato.

<div id="91-the-instruction-contract" class="anchor-alias" aria-hidden="true"></div>

### 9.1 El contrato de instrucciones

El chip promete operaciones, registros y las reglas relativas a memoria y trampas. Las extensiones y los añadidos de fabricante son revisiones de ese contrato. La interfaz de máquina publicada de un acelerador es el contrato de instrucciones de una segunda computadora.

<div id="92-the-machines-law" class="anchor-alias" aria-hidden="true"></div>

### 9.2 La ley de la máquina

Esto establece qué puede ejecutarse y qué puede confirmarse. Un núcleo es esa ley en el modo privilegiado del hardware. Un núcleo de tiempo real es la misma ley en una máquina más pequeña. Un núcleo de separación y un núcleo verificado son la misma ley dotada de una partición o de una demostración. Linux, XNU, el núcleo de Windows, FreeRTOS, Zephyr, seL4 y los demás nombres posteriores de tiempo real y separación son alternativas de esta ley. No son seis contratos ni una clasificación jerárquica.

<div id="93-the-build-that-produces-an-image" class="anchor-alias" aria-hidden="true"></div>

### 9.3 La construcción que produce una imagen

Yocto construye un sistema y no es el núcleo que va dentro de él. Poky es una distribución de referencia dentro de esa construcción. Un compilador transforma el texto de una persona en instrucciones para un contrato, a menudo en una computadora distinta de aquella que las ejecutará. La construcción determina qué imagen existe. El núcleo dentro de la imagen es la ley de la máquina. Colapsar ambos elementos es el error que lleva a llamar sistema operativo a Yocto.

<div id="94-the-guest-that-has-no-silicon-of-its-own" class="anchor-alias" aria-hidden="true"></div>

### 9.4 El invitado que carece de silicio propio

Un invitado se ejecuta en una máquina que no le pertenece. Xen ejecuta invitados. seL4 puede alojar Linux. Un unikernel es una imagen invitada enlazada a partir de bibliotecas. La escalera didáctica no tiene dónde colocar esta columna hasta que se la nombra. El invitado es un contrato al que se puede traducir un programa. No es un chip.

<div id="95-the-translation-layer" class="anchor-alias" aria-hidden="true"></div>

### 9.5 La capa de traducción

Cuando un programa se escribió para un contrato y la máquina ofrece otro, se interpone software entre ambos. Rosetta, el traductor de QEMU, box64 y FEX conforman esa capa. También lo es el paso de PTX a la representación de GPU que vuelcan las herramientas de CUDA. La traducción no es en sí misma un conjunto de instrucciones.

<div id="96-the-human-surface" class="anchor-alias" aria-hidden="true"></div>

### 9.6 La superficie humana

La línea didáctica concluye allí donde una persona se encuentra con el trabajo. Ese es un contrato con una persona. No es un contrato con un programa. Un agente no es la superficie humana.

<div id="97-what-does-not-fit-as-a-seventh" class="anchor-alias" aria-hidden="true"></div>

### 9.7 Lo que no encaja como séptimo contrato

El middleware es una conversación entre programas. ROS 2 descansa sobre un sistema operativo. La abstracción de hardware, en los documentos de Windows, reside dentro del sistema operativo; CMSIS y las HAL de fabricante son bibliotecas. El firmware es el primer software de una placa concreta. Una distribución es un empaquetado de la construcción y de la ley. Ninguno de estos elementos es un séptimo contrato al que se traduzca un chip.

Fuente: el análisis inédito de convergencia de los autores de OpenIE.

---

<div id="10-the-agent-under-those-contracts" class="anchor-alias" aria-hidden="true"></div>

## 10. El agente bajo esos contratos

Un agente es un programa. Es un invitado: se ejecuta bajo una ley que no redacta, sobre un hardware que no posee. No recibe un peldaño nuevo. Las llamadas que realiza a otros programas, sensores y máquinas salen de la línea única, pero no crean una capa por encima de la persona.

La planificación es la ley de la máquina decidiendo qué puede ejecutarse. El medidor es la energía para ejecutar, leída de la máquina y etiquetada según su fuente. El rechazo es esa misma ley denegando una acción que no está certificada. Un núcleo verificado en esta revisión constituye evidencia de que un rechazo puede ser una demostración (Sección 5.6).

El presupuesto de energía es la energía que el hardware puede gastar. La mejor respuesta es la que cabe dentro de él y supera la prueba de corrección. Una respuesta peor no queda justificada por haber gastado menos.

<div id="11-the-standards-that-speak-the-schedule-the-law-the-commit-and-the-ladder" class="anchor-alias" aria-hidden="true"></div>

## 11. Los estándares que expresan la planificación, la ley, la confirmación y la escalera

Un esquema de seguridad que no exprese estos cuatro elementos no es más que otro parche sobre un suelo fijo. Conviene presentar cada nombre completo antes de emplear cualquier abreviatura.

<div id="111-energy-oriented-computing-is-the-schedule" class="anchor-alias" aria-hidden="true"></div>

### 11.1 Energy-Oriented Computing es la planificación

Energy-Oriented Computing (computación orientada a la energía), escrito íntegramente en su primer uso y abreviado como EOC solo después de esa presentación, es la planificación. El código fuente de su página establece una canalización de cuatro etapas: construcción de estado (state-construct), recuperación (retrieve), refinamiento (refine) y comprobación (check). El trabajo está tipado, fundamentado, terminado y validado. Un modelo extenso de lenguaje es un operador de refinamiento más entre varios, ordenado en último lugar, al que solo se llega cuando nada más barato ha producido una respuesta que supere la comprobación. La planificación no se mide en tokens. El anexo de la especificación declara objetivos excluidos entre los que figura la economía de tokens: EOC no denomina, factura ni razona en tokens.

Fuente: [eoc.transaction.science](https://eoc.transaction.science/), páginas de canalización y especificación.

<div id="112-the-joule-context-protocol-is-the-law" class="anchor-alias" aria-hidden="true"></div>

### 11.2 El Joule Context Protocol es la ley

El Joule Context Protocol (protocolo de contexto de julios), abreviado como JCP únicamente a partir de esta frase, es la ley para la acción agéntica. Una concesión (`Grant`) vincula a un sujeto con una capacidad y con un presupuesto en julios dentro de un único objeto firmado. Las concesiones hijas solo restringen: menos capacidad, menos presupuesto, vencimiento más próximo y restricciones acumuladas. La salida de una herramienta es dato, nunca instrucción. La autorización la decide el entorno de ejecución fuera del modelo. Cada decisión se sella como un recibo firmado JCR-1. Una capacidad que no se puede pagar se deniega. Un gasto para el que no se tiene capacidad se deniega. Una sola comprobación, realizada fuera del modelo y sellada en un recibo.

En la columna vertebral de referencia en software construida para este programa (`jcp-satb-cad-spine`, con `310` pruebas aprobadas en Rust repartidas entre `jcp-schema`, `jcp-grant`, `jcp-runtime`, `jcp-receipt`, `jcp-energy`, `jcp-efficiency` y la batería de conformidad), cada decisión se codifica como Representación Binaria Concisa de Objetos determinista y canónica de enteros y cadenas (`det-CBOR`, que prohíbe números en punto flotante, booleanos y nulos) dentro de un sobre Ed25519 `COSE_Sign1` encadenado mediante identificadores de contenido `BLAKE3-256`. La aplicación en dos fases (`Runtime::hold`, que reserva `held_uj` antes de la actuación, seguida de `Runtime::settle`, que registra `settles` después) garantiza durabilidad de escritura anticipada tolerante a fallos: `jcp_receipt::verify_log` y `jcp_receipt::replay_ledger` reconstruyen saldos de concesiones idénticos tras reinicios, al tiempo que rechazan tramas de envenenamiento de herramientas `Trust::Data` (`untrusted-control`), concesiones revocadas (`revoked`), llamadas que exceden el presupuesto (`budget-exceeded`) y liquidaciones duplicadas (`already-resolved`).

Fuente: [jcp.transaction.science](https://jcp.transaction.science/) y el espacio de trabajo de referencia `jcp-satb-cad-spine`.

<div id="113-joulecontract-is-the-commit" class="anchor-alias" aria-hidden="true"></div>

### 11.3 JouleContract es la confirmación

JouleContract es la confirmación. El código fuente de la página de Transaction Science enuncia el objeto central como precondición, poscondición, invariante, marco (frame) y techo de julios. El marco es la huella mutable declarada: todo aquello que la transición puede tocar. Todo lo que queda fuera de él es implícitamente invariante. El borrador de la especificación en su versión 0.3.0 establece precondición, poscondición, invariante y techo de julios como las cuatro obligaciones de su sección sobre el objeto central, y reúne en un solo recibo cánones de seguridad funcional, gestión energética y gobernanza de IA. El techo es un indicador de desempeño energético frente a una línea base declarada. Las etiquetas de procedencia acompañan a cada cifra en julios. Las categorías de estimador y de energía no contabilizada nunca se ascienden a julios medidos.

Fuente: [joulecontract.transaction.science](https://joulecontract.transaction.science/). El texto en borrador de la versión 0.3.0 aún no se ha publicado.

<div id="114-the-sandbox-standard-is-the-s0-to-s7-ladder" class="anchor-alias" aria-hidden="true"></div>

### 11.4 El estándar de entorno aislado es la escalera de S0 a S7

La página de entornos aislados de Transaction Science define una escalera de aislamiento de S0 a S7: `Bare`, `Capability`, `Sandbox`, `Partition`, `Unikernel`, `MicroVM`, `Confidential`, `Sovereign`. La regla exige elegir el peldaño más bajo que satisfaga el trabajo. El escalamiento es la vía de escape, no el punto de entrada. Cada recurso que toca una unidad se concede de forma explícita. Cada ejecución emite un recibo de energía firmado cuyas lecturas llevan la etiqueta `HwShunt`, `ModelBased` o `Estimator`. La atestación declara qué imagen se ejecutó, en qué nivel, bajo qué concesiones, sobre qué hardware y con qué coste. En los peldaños confidencial y soberano se incorporan al enunciado la atestación por hardware y los enlaces de la cadena de auditoría.

Fuente: [sandbox.transaction.science](https://sandbox.transaction.science/).

<div id="115-why-a-patch-that-omits-these-is-still-a-patch" class="anchor-alias" aria-hidden="true"></div>

### 11.5 Por qué un parche que omite estos elementos sigue siendo un parche

OpenShell puede aislar en un entorno seguro, supervisar, acreditar políticas y añadir BlueField Sentry sin expresar la planificación de EOC, la concesión medida de JCP, las cláusulas de confirmación de JouleContract ni la escalera de S0 a S7 con etiquetas honestas de medición. OpenHuman puede enjaular herramientas y dejar las operaciones con privilegios elevados en el anfitrión sin convertir la energía para ejecutar en condición de rechazo. Esos son mecanismos comunes del parche sobre suelo fijo. Constituyen ingeniería útil, pero no son el destino hacia el que camina este estudio.

**Tratar la energía como recurso del sistema operativo no es nuevo.** ECOSystem convirtió la energía en un recurso de primera clase: asignaba una unidad llamada currentcy a cada tarea y detenía cualquier tarea cuya currentcy se agotaba (Zeng, Ellis, Lebeck y Vahdat, ASPLOS 2002, DOI:[10.1145/605397.605411](https://doi.org/10.1145/605397.605411)). Cinder otorgó a cada entidad principal una reserva de energía alimentada por grifos (taps) y permitió delegar y subdividir las reservas igual que capacidades (Roy et al., EuroSys 2011, DOI:[10.1145/1966445.1966459](https://doi.org/10.1145/1966445.1966459)). Odyssey redujo la fidelidad de los datos de una aplicación para cumplir una meta de batería (Flinn y Satyanarayanan, SOSP 1999, DOI:[10.1145/319151.319155](https://doi.org/10.1145/319151.319155)). EnerJ tipó los datos como precisos o aproximados para que la parte aproximada pudiera ejecutarse en hardware más económico (Sampson et al., PLDI 2011, DOI:[10.1145/1993498.1993518](https://doi.org/10.1145/1993498.1993518)). Barroso y Hölzle pidieron que los servidores consumieran potencia en proporción al trabajo realizado (*Computer* 40(12), 2007, DOI:[10.1109/MC.2007.443](https://doi.org/10.1109/MC.2007.443)). Linux ubica tareas mediante un modelo energético del procesador (Energy Aware Scheduling, [kernel docs](https://docs.kernel.org/scheduler/sched-energy.html)) y limita la potencia mediante el marco `powercap`. Cada uno de estos sistemas presupuesta o reduce la energía, pero ninguno condiciona una confirmación a un resultado certificado bajo una cota medida en julios. ECOSystem y Cinder detienen una tarea cuando se agota su presupuesto. JouleContract rechaza la confirmación cuando falla el certificado o cuando se rebasaría el techo, y sella el rechazo en un recibo. Ese emparejamiento entre compuerta de corrección y techo de julios, decidido fuera del programa, es lo que aportan los estándares anteriores.

---

<div id="12-what-the-problems-require" class="anchor-alias" aria-hidden="true"></div>

## 12. Lo que exigen los problemas

Los problemas expuestos en las secciones 2 a 11 son un único problema. Se da por sentado que el suelo es fijo. Se envuelve al agente. La energía para ejecutar no es la condición de rechazo. La capacidad es ambiental. El medidor es un estimador tratado como si fuera una medición, o sencillamente no existe. El contrato de instrucciones, la ley de la máquina, la construcción, el invitado, la traducción y la superficie humana son productos separados que no comparten una única intención.

Una solución del tipo de JouleOS es lo que exigen esos problemas. Hardware, entorno de ejecución, lenguaje y superficie conforman un solo artefacto. Un único flujo de intención se desciende sobre la coordenada medida por el entorno de ejecución. El entorno de ejecución de WebAssembly es el sistema operativo visible. El núcleo sobre metal desnudo es la coordenada donde la ley es nativa. JouleOS es un proyecto de desarrollo de esa clase.

<div id="121-what-the-readme-says-it-is" class="anchor-alias" aria-hidden="true"></div>

### 12.1 Lo que dice su README que es

JouleOS se describe en su README como el entorno de ejecución de Unified Design Architecture materializado sobre hardware convencional. En esa tesis, hardware, entorno de ejecución, lenguaje y superficie constituyen un único artefacto codiseñado. Como el proyecto no es propietario del silicio, el entorno de ejecución mide dónde se encuentra y realiza el descenso en consecuencia: una única representación intermedia de intención, especializada durante el arranque frente a un vector de control.

El árbol está escrito en Rust. La base de cómputo confiable (TCB) es el crate `joule-os-kernel`, sujeto a un techo declarado de líneas de código en THEOREM. La interpretación anticipada (ahead-of-time) se incluye dentro de la base de cómputo confiable. La compilación justo a tiempo (just-in-time) mediante Cranelift reside en un crate hermano fuera de esa base. Cranelift requiere la biblioteca estándar, de modo que por construcción no puede enlazarse dentro del núcleo `no_std` sobre metal desnudo. Ese rechazo de enlace constituye la prueba estructural, no un memorando de políticas. Es una prueba de separación impuesta por el enlazador; no es una demostración comprobada por máquina del núcleo. La demostración de seL4 cubre la corrección funcional del código en C del núcleo respecto de su especificación (Klein et al., SOSP 2009, DOI:[10.1145/1629575.1629596](https://doi.org/10.1145/1629575.1629596)), pero no dice nada acerca de la energía. Ningún núcleo actual incorpora una demostración sobre julios.

Fuente: [jos.transaction.science](https://jos.transaction.science/) y la documentación del proyecto JouleOS (README, notas de arquitectura, notas sobre teoremas del núcleo). El árbol de código fuente no es público. Los enunciados recogidos aquí son afirmaciones del proyecto.

<div id="122-single-level-store" class="anchor-alias" aria-hidden="true"></div>

### 12.2 Almacén de un solo nivel

Los bytes en memoria son los bytes duraderos. No existe un paso de serialización y deserialización como ruta de durabilidad. Las superficies, el contenido de las superficies, el historial de intenciones y el libro mayor de capacidades viven en una arena proyectada en memoria e indexada mediante identificadores de objeto estables. Cada mutación queda envuelta en una transacción por mutación con un registro de deshacer (undo log), de manera que una pérdida de alimentación en una frontera de instrucción o bien revierte el cambio o bien lo confirma. El README cita a Twizzler y Corundum como linaje e indica que la transición se completó en el corte 3 (slice 3).

<div id="123-cascade-under-energy-oriented-computing" class="anchor-alias" aria-hidden="true"></div>

### 12.3 Cascada bajo Energy-Oriented Computing

Una cascada de familias de refinamiento se ordena por coste, empezando por la más barata, conforme a la versión 0.2 de EOC. El README sitúa a `Lawful` cerca de un microjulio y a `LlmInLoop` cerca de cinco milijulios, con familias intermedias entre ambas. El despachador elige la familia más barata capaz de satisfacer la tarea. La comprobación es determinista: validación de esquema, evaluación de restricciones y verificación de procedencia. No hay ningún modelo extenso de lenguaje actuando como juez. El propio README del proyecto afirma una proporción de julios por unidad de trabajo aproximadamente cien mil veces menor frente a un corpus resuelto íntegramente con LLM. Esa cifra es una **afirmación del proyecto** extraída del README de JouleOS; no es una medición de este estudio. Este estudio no aporta metodología, carga de trabajo de referencia, hardware ni normalización por complejidad de tarea para dicha proporción. En la ruta de referencia en software, las estimaciones no son `measured_j`.

Un entorno de ejecución puede acotar el trabajo sin disponer de un medidor. El combustible (`fuel`) de Wasmtime cuenta las operaciones ejecutadas en WebAssembly y dispara una trampa cuando dicho combustible se agota ([Wasmtime docs](https://docs.wasmtime.dev/examples-interrupting-wasm.html)). El combustible es un recuento de instrucciones, no julios. Una misma unidad de combustible puede costar cantidades de energía muy dispares según el tráfico de memoria, la frecuencia y el tejido sobre el que se ejecute. Un techo de julios necesita un medidor, o bien una estimación etiquetada como tal.

<div id="124-capability-ledger" class="anchor-alias" aria-hidden="true"></div>

### 12.4 Libro mayor de capacidades

Las capacidades son infalsificables por construcción. Únicamente el libro mayor del núcleo emite una capacidad tipada. La delegación opera por intersección. La revocación es constructiva mediante número de generación. THEOREM enuncia los axiomas e invariantes que hace cumplir la batería de conformidad. Ocho clases tipadas de capacidad protegen mediante compuertas las rutas de entrada/salida. La autoridad no es ambiental.

<div id="125-energy-oracle-with-provenance" class="anchor-alias" aria-hidden="true"></div>

### 12.5 Oráculo de energía con procedencia

El oráculo de energía lee allí donde la plataforma expone un contador: las interfaces de energía por proceso de Apple silicon en hardware de clase M, RAPL en Linux y un estimador en los demás entornos. El panel informativo etiqueta la fuente. Las etiquetas de estimador no son julios medidos. El propio RAPL es en parte un modelo en algunos procesadores. Schöne y sus colaboradores hallaron que RAPL en AMD Zen 2 está modelado y no medido, omite el efecto de los valores de los operandos y resulta inadecuado para optimizar la energía total (arXiv:[2108.00808](https://arxiv.org/abs/2108.00808)). Por ello, toda lectura de RAPL incorpora su familia de procesadores en la etiqueta de procedencia. Las clases de trabajo para calcular julios por trabajo se definen por clase y nunca se suman entre clases distintas. Esa no fungibilidad constituye un invariante en las notas del proyecto.

Para formalizar esa separación en código ejecutable, `jcp-satb-cad-spine` y su puente `openie-cad` (`cad-joules::jcp_satb_bridge`) alinean el retículo de Entrada/Salida de Frontera de Sistema y Tarea (`SATB-IO`, fronteras `L0..L4` × disciplinas de atribución `A1, A2, B, C, D, P, N`) con los peldaños de energía `JCR-1` de `JCP`: las derivaciones físicas en línea sobre rieles en `L0..L2` con `A1..B` se proyectan sobre `HwShunt` (`Whole` o `Partial`, `measured_j`); los contadores opacos del fabricante en el SoC (`IOReport`, `RAPL`, `NVML`, `ri_energy_nj`) se proyectan sobre `HwShunt` opaco del fabricante (`reported_j`, sin ascender jamás de forma silenciosa a `measured_j`); las cuotas de utilización `C` (cuota de CPU de `Kepler`) se proyectan sobre `ModelBased` (`reported_j`); los modelos analíticos `D` se proyectan sobre `Estimator` (`est_j`); y las API `L4` no atestiguadas se proyectan sobre `NotAvailable`. Pruebas exhaustivas de propiedades sobre los `280 × 280 = 78,400` pares de estados verifican que el operador ínfimo (meet) nunca mejora la procedencia ni la cobertura de riel (`Whole ∧ Partial = Partial`), mientras que el Falsador 6 de `SATB` (deriva de línea base en reposo `<= 5.00%`) descarta `derived_marginal_uj` siempre que la deriva de fondo del anfitrión supera `500` puntos básicos y el Paso 7 de `SATB` comprueba la conservación secuencial de fases dentro de `1 µJ`. En el peldaño del microcontrolador (Sección 4.1), el paquete complementario de hardware abierto `MEI-JCP-Tag-v1` ([Metabolic Intelligence](/products/mei/), Sección 4.4) combina una derivación `INA238` de `100 mΩ` y un anillo de recibos `JCR-1` en `FRAM` SPI de `256-Kb` sobre una PCB de 2 capas de `32 mm × 24 mm` limpia de errores DRC (`board_metered: false` hasta su ensamblaje físico en banco), verificando a lo largo de `10,000` despertares simulados de cadena de frío que la fragmentación encadenada `hold` / `settle` rechaza las ráfagas de radio no esenciales bajo la caída de tensión de una celda `CR2032` a `-20 °C`, al tiempo que preserva el 100% de las alertas críticas de seguridad por excursión térmica.

<div id="126-unified-design-architecture-and-the-runtime-that-is-seen" class="anchor-alias" aria-hidden="true"></div>

### 12.6 Unified Design Architecture y el entorno de ejecución visible

Unified Design Architecture da nombre a un único artefacto. Hardware, entorno de ejecución, lenguaje y superficie se diseñan conjuntamente. El entorno de ejecución mide su coordenada durante el arranque y desciende un único flujo de intención sobre esa coordenada. El vector de control consta de cuatro ejes: propiedad del espacio de direcciones, aplicación de capacidades, inmediatez de la persistencia y alcance de despacho. Un navegador carece de espacio de nombres persistente e impone un muro rígido de capacidades. Un proceso alojado reside dentro de otro espacio de nombres. El metal desnudo posee el espacio de direcciones y construye su propia disciplina de capacidades.

WebAssembly, definido anteriormente, es un formato de instrucciones binarias para una máquina virtual basada en pila. No es el conjunto de instrucciones de un chip. El entorno de ejecución de WebAssembly es el sistema operativo visible. Un mismo módulo posee idéntica semántica en una coordenada alojada, en una coordenada sobre metal desnudo y en el navegador. Una máquina virtual y un contenedor son coordenadas; cada cual aporta una frontera. El entorno de ejecución de WebAssembly es el sistema operativo descendido sobre esa frontera. Si la coordenada no puede cumplir la garantía, la intención se rechaza.

El núcleo sobre metal desnudo es la coordenada donde la ley es nativa. La base de cómputo confiable se enlaza sin la biblioteca estándar del anfitrión. El compilador justo a tiempo permanece fuera de esa base. El núcleo no es un segundo producto. El tejido lo forman otras máquinas. El artefacto visible es un módulo, un recibo y un rechazo.

Fuente: [jos.transaction.science](https://jos.transaction.science/) y la documentación del proyecto JouleOS sobre Unified Design Architecture, el descenso a coordenadas y el crate del entorno de ejecución de WebAssembly. El árbol de código fuente no es público.

---

<div id="13-design-guide-what-to-require" class="anchor-alias" aria-hidden="true"></div>

## 13. Guía de diseño: qué exigir

Una guía de diseño concluye con requisitos que quien lee puede comprobar, no con una preferencia de marca.

1. Nombrar la función antes que el producto: núcleo, construcción, middleware, hipervisor, invitado, traducción, superficie humana.
2. Mantener a Yocto como sistema de construcción, a ROS 2 como middleware, a seL4 como micronúcleo verificado, a Linux, XNU y el núcleo de Windows como núcleos, y al ensamblador junto al conjunto de instrucciones.
3. Dejar el HarmonyOS comercial, WeensyOS y Taos sin resolver hasta que una fuente primaria declare cuál es su núcleo.
4. Tratar al agente como un programa invitado bajo la ley de la máquina, no como un peldaño nuevo por encima de la persona.
5. Exigir una planificación basada en construir estado, recuperar, refinar y comprobar, no en tokens: Energy-Oriented Computing.
6. Exigir una ley que vincule la capacidad con un presupuesto en julios, restrinja al delegar, trate la salida de herramientas como datos, compruebe fuera del modelo y selle recibos JCR-1: el Joule Context Protocol.
7. Exigir una confirmación con precondición, poscondición, invariante, marco y techo de julios: JouleContract.
8. Exigir el peldaño más bajo de S0 a S7 que satisfaga la tarea, con concesiones, etiquetas de medición `HwShunt`, `ModelBased` o `Estimator`, y atestación: el estándar de entorno aislado.
9. Exigir que la planificación, el medidor y el rechazo se ejecuten en la propia máquina, y que toda lectura de energía declare su fuente.
10. Exigir un único flujo de intención descendido por coordenada medida, el entorno de ejecución de WebAssembly como el sistema operativo visible y el núcleo sobre metal desnudo como la coordenada donde la ley es nativa.

---

<div id="14-claim-ledger" class="anchor-alias" aria-hidden="true"></div>

## 14. Libro mayor de afirmaciones

Clases: Definición (distinciones que emplea este texto), Hecho documentado (una página o archivo público lo afirma), Afirmación del proyecto (cifra o estado declarado por el propio proyecto nombrado), Análisis de OpenIE (expuesto en el análisis inédito de la pila o de convergencia de los autores de OpenIE).

| Afirmación | Clase | Fuente |
| --- | --- | --- |
| Las computadoras son hardware. El software es ingeniería aplicada bajo restricciones. | Definición | Definición de OpenIE |
| Orden didáctico: silicio, chip, placa, firmware, conjunto de instrucciones, abstracción de hardware, sistema operativo, compilador y entorno de ejecución, programas, interfaz humana. | Definición | Análisis de la pila §2 |
| El ensamblador se sitúa al lado del conjunto de instrucciones, no como un undécimo peldaño numerado. | Definición | Análisis de la pila §2 |
| Yocto es un sistema de construcción; el núcleo dentro de sus imágenes es Linux. | Análisis de OpenIE | Análisis de la pila §4 |
| ROS 2 es middleware, no un sistema operativo. | Análisis de OpenIE | Análisis de la pila §4 |
| seL4 es un micronúcleo verificado; el código del núcleo es código en modo privilegiado. | Análisis de OpenIE | Análisis de la pila §4 |
| Linux, XNU y el núcleo de Windows son núcleos (Windows nombrado según la documentación de controladores de Microsoft). | Análisis de OpenIE | Análisis de la pila §4 |
| Seis contratos: instrucción, ley de la máquina, construcción, invitado, traducción y superficie humana. Middleware, HAL, firmware y distribución no constituyen un séptimo. | Análisis de OpenIE | Análisis de convergencia |
| El núcleo del HarmonyOS comercial, WeensyOS y Taos permanecen sin resolver. | Análisis de OpenIE | Análisis de la pila §11; análisis de convergencia §4 |
| NVIDIA Open Agent Safety Platform / OpenShell anunciado el 28 de septiembre de 2026; entorno aislado, supervisor, políticas y BlueField Sentry opcional. | Hecho documentado | https://developer.nvidia.com/blog/add-runtime-controls-to-ai-agents-with-nvidia-openshell/ ; https://investor.nvidia.com/news/press-release-details/2026/NVIDIA-Launches-Open-Agent-Safety-Platform-to-Secure-Agents-From-Testing-to-Deployment/default.aspx |
| OpenHuman está escrito en Rust, bajo GPL-3.0, en beta temprana; núcleo en el anfitrión; motores de aislamiento `None` / `Local` / `Docker`; `ReadOnly` se resuelve como `None` para aislamiento de jaula; las herramientas elevadas salen de la jaula; las cifras de densidad del README son mediciones de memoria. | Hecho documentado / Afirmación del proyecto | https://github.com/tinyhumansai/openhuman ; https://github.com/tinyhumansai/openhuman/pull/3261 |
| La canalización de EOC es construir estado, recuperar, refinar y comprobar; no tokens. | Hecho documentado | [eoc.transaction.science](https://eoc.transaction.science/) |
| La concesión `Grant` de JCP vincula capacidad con presupuesto en julios; las concesiones hijas restringen; la salida de herramientas es dato; comprobación fuera del modelo; recibos JCR-1. | Hecho documentado | [jcp.transaction.science](https://jcp.transaction.science/) |
| El objeto de confirmación de JouleContract incluye precondición, poscondición, invariante, marco y techo de julios (código fuente de la página); el borrador v0.3 declara precondición, poscondición, invariante y techo en §3. | Hecho documentado | [joulecontract.transaction.science](https://joulecontract.transaction.science/); borrador v0.3.0 inédito |
| Escalera de aislamiento S0 a S7; peldaño más bajo que satisfaga la tarea; etiquetas de medición `HwShunt` / `ModelBased` / `Estimator`; atestación. | Hecho documentado | [sandbox.transaction.science](https://sandbox.transaction.science/) |
| JouleOS: almacén de un solo nivel, cascada EOC, libro mayor de capacidades, oráculo de energía con procedencia, Rust, TCB reducida, AOT dentro de la TCB y JIT fuera, metal desnudo frente a alojado. | Afirmación del proyecto / Hecho documentado | [jos.transaction.science](https://jos.transaction.science/); documentación del proyecto (árbol no público) |
| La energía como recurso del SO: currentcy en ECOSystem, reservas y grifos en Cinder, fidelidad en Odyssey, tipos aproximados en EnerJ, proporcionalidad energética, EAS de Linux. Ninguno condiciona la confirmación a un resultado certificado bajo una cota en julios. | Hecho documentado / lectura | DOI en la Sección 11.5 |
| El combustible de Wasmtime cuenta operaciones, no julios. RAPL en AMD Zen está modelado. La demostración de seL4 cubre corrección funcional, no energía. | Hecho documentado | Secciones 12.1, 12.3, 12.5 |
| README de JouleOS: `Lawful` ~1 µJ, `LlmInLoop` ~5 mJ, ~10^5× frente a LLM para todo en un corpus. | Afirmación del proyecto (solo README; no es medición de este estudio) | [jos.transaction.science](https://jos.transaction.science/); README del proyecto |
| Unified Design Architecture es un único artefacto descendido por coordenada medida. El entorno de ejecución de WebAssembly es la superficie visible. Una máquina virtual o un contenedor es una coordenada. El núcleo sobre metal desnudo es donde la ley es nativa, no un segundo producto. | Definición / lectura de diseño del árbol | Documentación del proyecto (árbol no público) |
| `jcp-satb-cad-spine` proyecta `SATB-IO` (`L0..L4 × A1..N`) sobre peldaños de `JCP` (`78,400` pares de ínfimo, `0` ascensos silenciosos), aplica el `Falsifier 6` (deriva `<= 5.00%`) y el `Step 7` (suma `<= 1 µJ`), y verifica cadenas Ed25519 `JCR-1` en `310` pruebas aprobadas en Rust. | Hecho documentado (prueba de referencia en software) | Secciones 11.2, 12.5; paquete `jcp-satb-cad-spine` |
| `MEI-JCP-Tag-v1` (PCB de 2 capas de `32 mm × 24 mm`, `0` violaciones DRC, `INA238` + `FRAM`, carcasa B-Rep de `36 × 28 × 7.5 mm`) preserva `40 / 40` alertas críticas en `10,000` despertares simulados a `-20 °C` mediante fragmentación `hold` / `settle`; `board_metered: false`, `measured_j: null`. | Hecho documentado (paquete CAD + simulación) | Sección 12.5; [Metabolic Intelligence](/products/mei/) §4.4 |
| Horizonte `H56` (`joule-os-sota @ d744028`, `hardware-invariance @ 87b3a52`, `joule-os-tristack @ 90fa086`): hipervisor `seL4` de `26-PD` + `3-VM` (`0` líneas de código en Ring 0 para controladores/JSON/TLS/Ed25519: `netd`, `signer` e `intentd` en Ring 3), quórum de hardware en vivo sobre Alif Ensemble DK-E7 de 4 CPU + doble `Ethos-U55` Vela (`CONV+POOL+ADD`) + `J28 DWMAC` bidireccional, `VirtIO 1.2` (`Split` + `Packed` + `IN_ORDER` + `RING_RESET` + `MultiPort`), compuertas poscuánticas `FIPS 203 ML-KEM-512` / `ML-DSA-44` / `SLH-DSA-SHA3-128` / `NIST SP 800-232 Ascon` y `55` teoremas comprobados por el núcleo de Lean `4.36.0`. | Hecho documentado (confirmaciones públicas de referencia) | Sección 15.1; `openIE-dev/joule-os-sota`, `hardware-invariance`, `joule-os-tristack` |
| Horizonte `H63` (`hardware-invariance @ 10060fb`, [`/papers/sel4-heterogeneous-hil-consensus/`](/papers/sel4-heterogeneous-hil-consensus/)): `seL4 Microkit 2.1.0` minimizado con GC de `39-PD` + `3-VM` (`loader.img` de `3.70 MiB`, `1,210` objetos raíz CapDL, `24` compuertas MCS pasivas de cero escritura, `12/12` reinicios en frío = `696/696` rondas), `QnnContext` `.bin` de `13,120 B` sin compilación en `Qualcomm QCM6490` (`466..506 µs` frente a `1,152..1,253 µs` en `.dlc`, `2.47x..2.69x` más rápido) + `OpSDotAccSat` (`4454`) con signo directo en `Adreno 643` + `WAIOSWG4` de `6` cápsulas y `0` saltos, `OSPI0 AES-128` de cuatro épocas en `Alif Ensemble E7` + Vela de `8` etapas (`26` ops, `12,544` MAC) + servo `PTP` `IEEE 1588-2008` bidireccional (`-24,960 ns -> 40 ns`, convergencia `624x`, retardo de ruta de `4,520 ns`), cierre exacto `Q12`/`Q24` en `Slot O` (`q24_raw_dist_o = 0`, `q12_subdist_o = 0`) y `107` teoremas Quad-Stack / `148` teoremas totales sin axioma de elección en `Lean 4.36.0` (`I1 = 128 µJ`). | Hecho documentado (confirmación pública de referencia) | Sección 15.2; [`/papers/sel4-heterogeneous-hil-consensus/`](/papers/sel4-heterogeneous-hil-consensus/) |
| Horizonte `H64` (`hardware-invariance @ 5eda7bf`, [`/papers/sel4-heterogeneous-hil-consensus/`](/papers/sel4-heterogeneous-hil-consensus/)): `seL4 Microkit 2.1.0` minimizado con GC de `41-PD` + `3-VM` (`loader.img` de `3.75 MiB`, `1,262` objetos raíz CapDL, `26` compuertas MCS pasivas de cero escritura, `12/12` corridas de arranque dual en frío = `720/720` rondas), `PD #33` (`0x88CD` `WAIOSMGQ`) con `QnnContext` `.bin` compartido multigrafo en `QCM6490` (`numGraphs = 2`, `34 = 17 + 17` ops, `25,544 B`, CRC `0x461af0e2`, `1,334-1,704 µs` frente a `2,756-3,295 µs` = `2.07×` más rápido) + barrido cooperativo de prefijos en subgrupos `Wave-128` (`scan_s8 = 463`) + `OpSDotAccSat` en `Adreno 643` + túnel `WAIOSWG5` de `7` cápsulas, `896 B` y `0` saltos (`1,422 B < 1,472 B` de MTU Wi-Fi), `PD #34` (`0x88CE` `WAIOSPPS`) con `OSPI0 AES-128` de cinco épocas en `Alif Ensemble E7` (`5` ranuras de clave, `keyrot5 = 0x83051091`) + `Arm Vela 5.2.0` de `9` etapas (`30` ops NPU, `14,656` MAC, `0%` de respaldo en CPU) + disparador por hardware de tiempo objetivo `PPS0` `IEEE 1588-2008` en `Synopsys DWMAC4` (`0 ns` de latencia de disparo, `TSTARGT0 = 0x2`, `TSTRGTERR0 = 0`) habilitando una ráfaga en `J28` de `11 × 142 B = 1,562 B`, cierre dual ortogonal por frescura de época en `Slot P` de `13` vías en `JOUARENA` (`q24_raw_dist_p = 0`, `prov_p > prov_o`, `crc_p = 0xf4aaf87f != crc_o`, correversión `O(1)`) y `111` teoremas Quad-Stack / `155` teoremas totales sin axioma de elección en `Lean 4.36.0` (`I1 = 128 µJ`). | Hecho documentado (confirmación pública de referencia) | Sección 15.3; [`/papers/sel4-heterogeneous-hil-consensus/`](/papers/sel4-heterogeneous-hil-consensus/) |
| Horizonte `H65` (`hardware-invariance @ db58d86` / `0166305`, [`/papers/sel4-heterogeneous-hil-consensus/`](/papers/sel4-heterogeneous-hil-consensus/)): `seL4 Microkit 2.1.0` minimizado con GC de `43-PD` + `3-VM` (`loader.img` de `3.81 MiB`, `1,323` objetos CapDL, `28` compuertas pasivas de cero escritura, `744 / 744` rondas tras reinicio en frío en `12/12` corridas de arranque dual, `+0` líneas de código en Ring 0), `PD #35` (`0x88CF` `WAIOSMEM`) con `DMA-BUF` FastRPC de copia cero (`4,096 B`, `fd = 6`) en `QCM6490` compartido a través de `6` descriptores `QnnMem_register` en un `QnnContext` compartido de `3` grafos (`2,182 µs` frente a `4,565 µs` = `2.09×` más rápido) + `VK_EXT_external_memory_dma_buf` de copia cero en `Adreno 643` con `GL_KHR_shader_subgroup_ballot` (`0xe269964f`, `scan_s9 = 1337`) dentro de un túnel de Epoch-6 de `0` saltos, `1,024 B` y `8` cápsulas (`1,400 B < 1,472 B` MTU), `PD #36` (`0x88D0` `WAIOSTSN`) con `OSPI0 AES-128` de `6` épocas en `Alif Ensemble E7` (`keyrot6 = 0x83061091`) + `Arm Vela 5.2.0` de `10` etapas (`34` ops NPU, `16,768` MAC, `0%` de respaldo en CPU) + planificación de compuertas TSN por hardware en `Synopsys DWMAC4` (`MTL_TxQ0_Op_Mode = 0x0007000a`, ráfaga de Capa 2 en `J28` de `1,704 B`), cierre del subretículo `Slot Q` (`0xC800`) de `14` vías en `JOUARENA` (procedencia Epoch-31, `q24_raw_dist_q = 0`, correversión `O(1)`) bajo `I1 = 128 µJ` y `115` teoremas Quad-Stack / `189` totales en `WaiosProofs` sin axioma de elección en `Lean 4.36.0`. | Hecho documentado (confirmación pública de referencia) | Sección 15.4; [`/papers/sel4-heterogeneous-hil-consensus/`](/papers/sel4-heterogeneous-hil-consensus/) |
| `open-standards` (`JCP` `C17`, `C21`, `C25`, `C36`; `JCR-1 v1.2`): flujos duraderos de aceptación de enmiendas, cargo exacto en `u64` de subpresupuestos contaminados, suelo de período de actualización de contadores de `RAPL 10 ms` / `NVML 100 ms` (los intervalos más cortos se califican como `Est`, nunca como `HwShunt`), sellado `S2` de combustible Wasm e incumplimientos de energía en microVM, atenuación de concesiones `DPoP` + `RFC 9396/8693`, recibos compuestos híbridos `ML-DSA + Ed25519` (`213` veredictos entre lenguajes) y respaldo contrafactual de citas `JouleClaw` con registro de seguridad Merkle del Anexo III del Reglamento de Máquinas de la UE. | Hecho documentado (conjunto de estándares abiertos) | [/standards/](/standards/); Sección 15.1 |

---

<div id="15-jouleos" class="anchor-alias" aria-hidden="true"></div>

## 15. JouleOS

JouleOS es un diseño, obra de los autores de OpenIE, concebido para satisfacer los requisitos de la Sección 13. Se describe aquí como objeto de estudio, no como evidencia a favor de dichos requisitos. Hardware, entorno de ejecución, lenguaje y superficie conforman un solo artefacto. El nombre de esa disposición es Unified Design Architecture.

El entorno de ejecución mide la coordenada que ocupa y desciende un único flujo de intención sobre esa coordenada. Una coordenada puede ser un navegador, un proceso alojado, una máquina virtual, un contenedor o metal desnudo. WebAssembly es un formato de instrucciones binarias para una máquina virtual basada en pila; no es el conjunto de instrucciones de un chip. El entorno de ejecución de WebAssembly es el sistema operativo visible. Un mismo módulo posee la misma semántica en cada coordenada. Si la coordenada no puede cumplir la capacidad o la garantía energética, la intención se rechaza.

La ley de la máquina es un libro mayor de capacidades. Solo el núcleo emite una capacidad tipada. La delegación restringe lo concedido. La revocación se realiza por número de generación. La autoridad no es ambiental.

La persistencia es un almacén de un solo nivel. Los bytes en memoria son los bytes duraderos. Cada mutación se confirma o se revierte en una frontera de instrucción.

La planificación es Energy-Oriented Computing. Las familias de refinamiento se ejecutan empezando por la más barata. La comprobación es determinista. Ningún modelo extenso de lenguaje actúa como juez. El proyecto sitúa a `Lawful` cerca de un microjulio y a `LlmInLoop` cerca de cinco milijulios.

El medidor lee el contador que expone la plataforma y declara la fuente. En Apple silicon esa fuente es la interfaz de energía por proceso. En Linux es RAPL. En los demás entornos la fuente es un estimador, y un estimador no es un julio medido. Las clases de trabajo no se suman entre sí.

El núcleo sobre metal desnudo es la coordenada donde esta ley es nativa. Su base de cómputo confiable es reducida y se enlaza sin la biblioteca estándar del anfitrión. La compilación justo a tiempo permanece fuera de esa base. En cualquier otra coordenada se ejecuta ese mismo entorno de ejecución. El núcleo no es un segundo producto.

<div id="151-november-2026-horizon-h56-hypervisor-alif-dk-e7-quorum-and-post-quantum-receipt-spine--d744028---87b3a52---90fa086" class="anchor-alias" aria-hidden="true"></div>

### 15.1 Noviembre de 2026: hipervisor Horizonte `H56`, quórum en Alif DK-E7 y columna vertebral poscuántica de recibos (`@ d744028` / `@ 87b3a52` / `@ 90fa086`)

Tres hitos públicos de ingeniería repartidos entre `joule-os-sota @ d744028`, `hardware-invariance @ 87b3a52`, `joule-os-tristack @ 90fa086` y [`open-standards`](/standards/) materializan los requisitos de la Sección 13 en el hipervisor, el silicio embebido de NPU y Ethernet, la criptografía poscuántica y las demostraciones comprobadas por máquina:

- **Hipervisor `seL4` de `26-PD` + `3-VM` (`joule-os-sota @ d744028`)**: Horizonte `H56` particiona la ejecución en `26` dominios de protección de `seL4` y `3` máquinas virtuales aisladas con **`0` líneas de código en Ring 0 para controladores, JSON, TLS o Ed25519**, trasladando `netd`, `signer` e `intentd` por completo a dominios de protección sin privilegios en Ring 3 conectados mediante anillos **`VirtIO 1.2`** (`Split` + `Packed` + `IN_ORDER` + `RING_RESET` + `MultiPort`).
- **Quórum de hardware en vivo sobre Alif Ensemble DK-E7 (`hardware-invariance @ 87b3a52`, `joule-os-tristack @ 90fa086`)**: ejecuta quórum heterogéneo en vivo sobre el complejo de 4 CPU **Alif Ensemble DK-E7** (`Cortex-A32` + doble `Cortex-M55`), dos microNPU **`Ethos-U55`** que ejecutan operadores compilados con Vela (`CONV+POOL+ADD`) y tramas Ethernet bidireccionales **`J28 DWMAC`**.
- **Compuertas criptográficas poscuánticas y `55` teoremas en Lean `4.36.0`**: las fronteras de admisión y de recibos imponen encapsulación de claves `FIPS 203 ML-KEM-512`, firmas `ML-DSA-44` y firmas basadas en hash sin estado `SLH-DSA-SHA3-128`, además de cifrado autenticado `NIST SP 800-232 Ascon`, todo ello acompañado de **`55` teoremas comprobados por el núcleo de Lean `4.36.0`**.
- **Alineación con `JCP` y `JCR-1 v1.2` en `open-standards`**: hace cumplir las cláusulas `C17`, `C21`, `C25` y `C36` de `JCP` (flujos duraderos de aceptación de enmiendas, cargo exacto en `u64` de subpresupuestos contaminados, suelo de período de actualización de contadores de `RAPL 10 ms` y `NVML 100 ms` donde los intervalos más cortos se califican como `Est` y nunca como `HwShunt`, sellado `S2` de combustible WebAssembly e incumplimientos de energía en microVM, y atenuación de concesiones mediante `DPoP` + `RFC 9396/8693`), recibos compuestos híbridos `ML-DSA + Ed25519` de `JCR-1 v1.2` (`213` veredictos entre lenguajes) y respaldo contrafactual de citas `JouleClaw` con registros de seguridad Merkle del Anexo III del Reglamento de Máquinas de la UE.

<div id="152-december-2026-horizon-h63-39-pd-370-mib-gc-minimized-sel4-zero-compile-qnncontext-bin-and-bidirectional-ieee-1588-2008-ptp-servo--10060fb" class="anchor-alias" aria-hidden="true"></div>

### 15.2 Diciembre de 2026, Horizonte `H63`: `seL4` minimizado con GC de `39` PD y `3.70 MiB`, `QnnContext` `.bin` sin compilación y servo `PTP` `IEEE 1588-2008` bidireccional (`@ 10060fb`)

Avanzando desde Horizonte `H56` (`26` dominios de protección) y Horizonte `H62` (`37` dominios de protección), **Horizonte `H63`** (`hardware-invariance @ 10060fb`, detallado en [`/papers/sel4-heterogeneous-hil-consensus/`](/papers/sel4-heterogeneous-hil-consensus/)) escala el hipervisor Quad-Stack hasta **`39` dominios de protección de `seL4 Microkit 2.1.0` y `3` máquinas virtuales de Etapa 2**, añadiendo **`+0` líneas de código** a la base en Ring 0 de `joule-os-kernel`:

- **Imagen `seL4` de `3.70 MiB` minimizada con GC y `24` compuertas pasivas de cero escritura**: enlazar los `39` dominios de protección con `--gc-sections -u microkit_name -u microkit_passive` reduce `loader.img` `4.25×`, pasando de `15.72 MiB` (`4,225` objetos estáticos CapDL) a **`3.70 MiB` (`1,210` objetos raíz estáticos CapDL, `ppcall = 45.4 µs`)**, y aísla la entrada de hardware de borde no confiable detrás de **`24` compuertas pasivas de verificación MCS con cero proyecciones de memoria compartida escribibles (`rwMapCount = 0`)** a lo largo de **`12 / 12` reinicios en frío por corte de energía (`696 / 696` rondas deterministas)** bajo conservación exacta `I1 = 128 µJ` (`112 + 11 + 1 + 4 = 128 µJ`).
- **`QnnContext` `.bin` sin compilación en `Qualcomm QCM6490` y `OpSDotAccSat` con signo directo**: hidrata en frío un binario persistente fuera de línea `QnnContext` de `13,120 B` (`0x88CB` `WAIOSCTX`, `CRC-32 = 0x4c89c6e2`) en **`466..506 µs`** frente a los `1,152..1,253 µs` de la compilación IR `.dlc` (**`2.47×..2.69×` más rápido**), fijando seis motores internos del SoC (incluido `OpSDotAccSat` `4454` `sdot = 74` nativo en SPIR-V 1.6 de `Adreno 643`) dentro de un datagrama no fragmentado `X25519 + Ascon-AEAD128` de `768 B`, `6` cápsulas y `0` saltos (`WAIOSWG4 -> WAIOSWGU`, `1,414..1,415 B < 1,472 B` de MTU Wi-Fi).
- **Servo `PTP` `IEEE 1588-2008` bidireccional en `Alif Ensemble E7` y cierre de `Slot O`**: combina rotación de claves `OSPI0 AES-128` de cuatro épocas en `SE-RTSS` (`keyrot4_tag = 0x83041091`) y ejecución concurrente de `8` etapas compilada con Vela en doble `Ethos-U55` (`26` ops, `12,544` MAC, `0%` de respaldo en CPU) con un **servo `PTP` bidireccional por hardware `Synopsys DWMAC` de TX (`TTSS`) + RX (`CTXT`, `23` descriptores)** (`0x88CC` `WAIOSSRV`) que reduce el desfase de reloj de **`-24,960 ns` a `40 ns` (convergencia `624×`, retardo de ruta de `4,520 ns`)** y promueve el **`Slot O`** de `12` vías en `JOUARENA` **con distancia exacta cero en `Q24`, `Q12` y `Q8`** (`q24_raw_dist_o = 0`, `q12_subdist_o = 0`), respaldado por **`107` teoremas Quad-Stack / `148` teoremas totales sin axioma de elección en `Lean 4.36.0`** (`1,592` declaraciones comprobadas por seis núcleos en cuatro repositorios de OpenIE).

<div id="153-december-2026-horizon-h64-41-pd-375-mib-sel4-multi-graph-shared-qnncontext-bin--wave-128-scan-and-synopsys-dwmac4-pps0-target-time-hardware-triggering--5eda7bf" class="anchor-alias" aria-hidden="true"></div>

### 15.3 Diciembre de 2026, Horizonte `H64`: `seL4` de `41` PD y `3.75 MiB`, `QnnContext` `.bin` compartido multigrafo + barrido `Wave-128` y disparo por hardware de tiempo objetivo `PPS0` en `Synopsys DWMAC4` (`@ 5eda7bf`)

Avanzando directamente desde Horizonte `H63` (`39` dominios de protección), **Horizonte `H64`** (`hardware-invariance @ 5eda7bf`, detallado en [`/papers/sel4-heterogeneous-hil-consensus/`](/papers/sel4-heterogeneous-hil-consensus/)) expande la columna de aislamiento Quad-Stack hasta **`41` dominios de protección de `seL4 Microkit 2.1.0` y `3` máquinas virtuales de Etapa 2** (`loader.img` de `3.75 MiB`, `1,262` objetos raíz estáticos CapDL, **`26` compuertas pasivas de verificación de cero escritura** con `rwMapCount = 0`, **`720 / 720` rondas tras reinicio en frío en `12 / 12` corridas de arranque dual** y `+0` líneas añadidas a `joule-os-kernel` en Ring 0):

- **`PD #33` (`0x88CD` `WAIOSMGQ`): `QnnContext` `.bin` compartido multigrafo y barrido cooperativo `Wave-128` en `QCM6490`**: hidrata un binario compartido multigrafo `QnnContext` de `25,544 B` (`numGraphs = 2`, `34 = 17 + 17` ops, CRC `0x461af0e2`) en **`1,334-1,704 µs` frente a `2,756-3,295 µs` de composición dual (`2.07×` más rápido)** junto a barrido cooperativo de prefijos en subgrupos `Wave-128` (`scan_s8 = 463`), `OpSDotAccSat` nativo con signo en `Adreno 643` y un **túnel `WAIOSWG5` de `896 B`, `7` cápsulas y `0` saltos en Epoch-5 (`1,422 B < 1,472 B` de MTU Wi-Fi)**.
- **`PD #34` (`0x88CE` `WAIOSPPS`): `AES-128` de cinco épocas + `Arm Vela 5.2.0` de `9` etapas + disparador de tiempo objetivo `PPS0` en `Alif Ensemble E7`**: rota `5` ranuras de clave de hardware `OSPI0 AES-128` (`keyrot5 = 0x83051091`), ejecuta `30` ops NPU (`14,656` MAC, `0%` de respaldo en CPU) en doble núcleo `Ethos-U55` concurrente y empareja el servo `PTP` bidireccional de `H63` (`-24,960 ns -> 40 ns`) con un **disparador activo por hardware de tiempo objetivo `PPS0` `IEEE 1588-2008` en `Synopsys DWMAC4` (`0 ns` de latencia de disparo, `TSTARGT0 = 0x2`, `TSTRGTERR0 = 0`)** que habilita una ráfaga de Capa 2 en `J28` de `11 × 142 B = 1,562 B`.
- **Cierre dual ortogonal por frescura de época en `Slot P` de `13` vías en `JOUARENA` y `155` teoremas sin axioma de elección en `Lean 4.36.0`**: desempata distancias exactas cero en punto fijo (`q24_raw_dist_p = 0`, `q12_subdist_p = 0`, `dist_p = 0`) mediante frescura de época en los `56` bits altos (`prov_p > prov_o`, `crc_p = 0xf4aaf87f != crc_o`) con correversión `O(1)` (`tx_epoch: 28 -> 29 -> 30`) y conservación exacta `I1 = 128 µJ` a través de **`111` teoremas Quad-Stack / `155` teoremas totales de `waiOS` sin axioma de elección en `Lean 4.36.0`**.

<div id="154-december-2026-horizon-h65-43-pd-381-mib-sel4-zero-copy-fastrpc-dma-buf--vulkan-subgroup-ballot-10-stage-vela--dwmac4-tsn-gate-schedule-and-slot-q-closure--db58d86" class="anchor-alias" aria-hidden="true"></div>

### 15.4 Diciembre de 2026, Horizonte `H65`: `seL4` de `43` PD y `3.81 MiB`, `DMA-BUF` FastRPC de copia cero + balota de subgrupo `Vulkan`, `Arm Vela 5.2.0` de `10` etapas + planificación TSN en `Synopsys DWMAC4` y cierre de `Slot Q` (`@ db58d86` / `0166305`)

Avanzando desde Horizonte `H64` (`41` dominios de protección), **Horizonte `H65`** (`hardware-invariance @ db58d86` / `0166305`, detallado en [`/papers/sel4-heterogeneous-hil-consensus/`](/papers/sel4-heterogeneous-hil-consensus/)) escala el hipervisor Quad-Stack hasta **`43` dominios de protección y `3` máquinas virtuales en `seL4 Microkit 2.1.0`** (`loader.img` de **`3.81 MiB`**, **`1,323` objetos `CapDL`**, **`28` compuertas pasivas de cero escritura**, **`744 / 744` rondas tras reinicio en frío en `12 / 12` corridas de arranque dual**, `+0` líneas añadidas en Ring 0 y **`115` teoremas Quad-Stack / `189` teoremas totales en `WaiosProofs` sin axioma de elección en `Lean 4.36.0`**):

- **`PD #35` (`0x88CF` `WAIOSMEM`): `DMA-BUF` FastRPC de copia cero y `VK_EXT_external_memory_dma_buf` en `QCM6490`**: comparte un `DMA-BUF` FastRPC de copia cero (`4,096 B`, `fd = 6`) a través de `6` descriptores `QnnMem_register` en un `QnnContext` compartido de `3` grafos (**`2,182 µs` frente a `4,565 µs` = `2.09×` más rápido**) junto a importación de copia cero `VK_EXT_external_memory_dma_buf` en `Adreno 643` ejecutando `GL_KHR_shader_subgroup_ballot` (`0xe269964f`, `scan_s9 = 1337`), sellado dentro de un túnel de Epoch-6 de `0` saltos, `1,024 B` y `8` cápsulas (`1,400 B < 1,472 B` de MTU).
- **`PD #36` (`0x88D0` `WAIOSTSN`): `OSPI0 AES-128` de `6` épocas + `Arm Vela 5.2.0` de `10` etapas + planificación TSN en `Synopsys DWMAC4`**: combina rotación de `6` épocas `OSPI0 AES-128` (`keyrot6 = 0x83061091`) y `Arm Vela 5.2.0` de **`10` etapas (`34` ops NPU, `16,768` MAC, `0%` de respaldo en CPU)** en `Alif Ensemble E7` con una planificación de compuertas TSN por hardware en `Synopsys DWMAC4` (`MTL_TxQ0_Op_Mode = 0x0007000a`, ráfaga de Capa 2 en `J28` de `1,704 B`).
- **Cierre del subretículo `Slot Q` (`0xC800`) de `14` vías en `JOUARENA`**: sella la procedencia de Epoch-31 (`q24_raw_dist_q = 0`, correversión `O(1)`) bajo conservación exacta `I1 = 128 µJ`.
