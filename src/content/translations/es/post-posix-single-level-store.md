---
title: "Almacenes de nivel único post-POSIX y micronúcleos de capacidades contenidas: cómo romper el impuesto de deserialización de flujos de bytes y los bucles de agentes con autoridad ambiental"
deck: "Diagnóstico de por qué los sistemas operativos heredados basados en flujos de bytes y las envolturas de agentes con shell ambiental desperdician órdenes de magnitud en latencia de deserialización y energía de silicio, y unión de capacidades de micronúcleo formalmente verificadas, almacenes de nivel único de copia cero, arenas atómicas ante fallos y reservas prospectivas de microjulios dentro de una base informática confiable de menos de 50.000 líneas."
lang: "es"
source: "post-posix-single-level-store"
complete: true
---

<div id="post-posix-single-level-stores-and-contained-capability-kernels-breaking-the-byte-stream-deserialization-tax-and-ambient-authority-agent-loops" class="anchor-alias" aria-hidden="true"></div>

*Revisión e1f71e37, 1 de diciembre de 2026. Sistemas complementarios: [JouleOS](/products/jouleos/) · [Liquid Silicon](/liquid-silicon/). Datos y código: [research.openie.dev/data/](/data/).*

> **Corregido el 8 de diciembre de 2026.** Una cifra de energía que este artículo da para `Apple M3 Ultra` es la estimación del sistema operativo de la energía de la unidad central de procesamiento (CPU) de un solo proceso y no abarca nada más. Las cifras que no se sostienen así están marcadas como retiradas.

<div id="abstract" class="anchor-alias" aria-hidden="true"></div>

## Resumen

Los sistemas operativos que se distribuyen en 2026 se dividen en dos categorías estructuralmente comprometidas. Los sistemas establecidos *Pasado-Pasado* (`Linux`, Windows New Technology (`NT`), el núcleo híbrido de macOS (`XNU`) y `Android`, arraigados en los supuestos de teletipos y discos magnéticos giratorios de `1970-2015`) fuerzan el estado estructurado y los pesos neuronales a atravesar sistemas de archivos virtuales (`VFS`) de flujos de bytes de la Portable Operating System Interface (`POSIX`), otorgan a todo proceso engendrado bajo un identificador de usuario (`UID`) autoridad ambiental sobre credenciales y sockets, incrustan entre `30M-60M` líneas de `C`/`C++` privilegiado dentro de su base informática confiable (`TCB`) y tratan la energía física como un detalle secundario no contabilizado. Las envolturas operativas de inteligencia artificial (`AI`) *Pasado-Presente* (`2023-2026`) dejan intactos estos cimientos de núcleo de los años setenta al tiempo que añaden nuevos riesgos: las distribuciones curadas para desarrolladores con modos de shell de agente sin contención entregan autoridad ambiental `POSIX` a modelos estocásticos en la nube, los planificadores de llamadas al sistema basados en grandes modelos de lenguaje (`LLM`) en espacio de usuario colapsan la distinción entre propuesta estocástica y ejecución determinista (`Proposer == Disposer`), y las envolturas en la nube sobre interfaces gráficas de usuario (`GUI`) queman vatios-hora de centros de datos haciendo clic sobre botones heredados con tasas de error compuestas a lo largo de múltiples pasos.

Este artículo audita tres décadas de investigación en sistemas operativos diseñados desde cero (`seL4`, `CertiKOS`, `Hubris`, `Asterinas`, `HarmonyOS Next`, `Fuchsia`, `Twizzler`, `Singularity`, `Barrelfish` y `Cinder` de Stanford), documenta con franqueza el fracaso de ingeniería de nuestro propio experimento inicial con un núcleo monolítico `Jamba-3B` en Ring 0 (`ai-os`, donde incrustar un modelo de `1.8` gigabytes dentro de Ring 0 desencadenó una explosión del montículo del núcleo de `1` a `14` megabytes y un teatro de seguridad basado en el rastreo de cadenas) y presenta la síntesis **Quad-Stack** de cuatro capas (`seL4 Microkit 2.1.0` + `JouleOS` + `waiOS` + `JouleDB`). En anfitriones físicos Advanced Micro Devices (`AMD`) `Zen 5` bajo Linux Running Average Power Limit (`RAPL`), `Apple M3 Ultra` bajo la Activity Monitor Unit (`AMU`) de `XNU`, y `NVIDIA` (arquitectura `Blackwell`) `Jetson Thor` bajo un monitor de derivación de riel de Texas Instruments (`TI`) (`INA238`) que mide potencia en corriente continua (`DC`), enlazar directamente en su lugar extensiones de versión 1 de copia cero (`ZC1`) de `41,824 B` del Almacén de Nivel Único (`SLS`) del Hardware-Invariant Operating Substrate (`WAIOS`) reduce la latencia en frío de carga de operadores de `85.34-111.73 µs` a **`2.92-5.07 ns` (aceleración de `22,029×-31,532×`, `0` bytes de montículo)**, mientras que sustituir la planificación `LLM` por enunciado por una cascada contenida por capacidades `PreClassifier -> Tier-A` de instrucción única y múltiples datos (`SIMD`) con tabla de búsqueda de 4 bits (`LUT4`) `-> Tier-B` gobernada por `CinderReserveBank` reduce la latencia en **`13.15×-15.69×`**, disminuye el `measured_j` físico de `TI INA238` en `Jetson Thor` en **`17.09×` (`9.466 J -> 0.554 J`)**, y añade **`+0` líneas de código** al núcleo `JouleOS` en Ring 0 de `28,001` líneas (techo de `TCB` `< 50,000` líneas).

**En palabras sencillas**

1. Las computadoras modernas siguen fingiendo que cada fragmento de conocimiento estructurado o memoria neuronal es un archivo de bytes en cinta de papel de los años setenta: para utilizar un diminuto operador de `42` kilobytes, el sistema operativo lee bytes de un disco virtual, los copia en la memoria de usuario y los desempaqueta en un montículo, tardando entre `85` y `112` microsegundos en lugar de entre `3` y `5` nanosegundos (`22,000×-31,500×` más lento).
2. Los recientes "sistemas operativos de `AI`" o bien dejan que los modelos en la nube corran sin freno por la terminal del usuario con pleno acceso a claves privadas y energía de batería, o bien despiertan una gigantesca red neuronal para planificar cada acción minúscula (`Proposer == Disposer`), desperdiciando entre `9×` y `17×` más energía física en el chip.
3. Al separar un diminuto micronúcleo verificado de capacidades (`seL4` + `JouleOS`, por debajo de `50,000` líneas) de un Almacén de Nivel Único de copia cero (`WAIOS-SLS-ZC1`), arenas persistentes atómicas ante fallos (`JOUARENA`) y cuentas bancarias estrictas de microjulios (`CinderReserveBank`), un agente ejecuta inferencia sin punto flotante en `20-29 µs` dentro de un dominio de protección de solo lectura aislado por hardware y se detiene de forma determinista en el instante exacto en que se agota su concesión de energía o capacidad.

<div id="terms-and-evidence-labels" class="anchor-alias" aria-hidden="true"></div>

## Términos y etiquetas de evidencia

<ul id="terms">
<li>POSIX, VFS, UID, TCB, OS, IPC, ABI, API, GUI, HMI, UX, QML, CLI, BPE, ASCII, UTF, JSON, GGUF, FP6: Portable Operating System Interface, sistema de archivos virtual, identificador de usuario, base informática confiable (o bloque de control de hilos en el retipado de capacidades de `seL4`), sistema operativo, comunicación entre procesos, interfaz binaria de aplicaciones, interfaz de programación de aplicaciones, interfaz gráfica de usuario, interfaz humano-máquina, experiencia de usuario, Qt Modeling Language, interfaz de línea de comandos, codificación por pares de bytes, American Standard Code for Information Interchange, Formato de Transformación Unicode (`UTF-8`), JavaScript Object Notation, GPT-Generated Unified Format y objetivo móvil Fairphone 6 (`FP6`)</li>
<li>CPU, GPU, NPU, MCU, ISA, SIMD, FPU, AVX, NEON, RVV, DMA, IOMMU, ACPI, EAS, DMAR, DRHD, BDF, PASID: unidad central de procesamiento, unidad de procesamiento gráfico, unidad de procesamiento neuronal, unidad microcontroladora, arquitectura del conjunto de instrucciones, instrucción única y múltiples datos, unidad de punto flotante, Advanced Vector Extensions (`AVX-512`), Arm Advanced SIMD (`NEON`), extensión vectorial de RISC-V, acceso directo a memoria, unidad de gestión de memoria de entrada/salida, Advanced Configuration and Power Interface, Energy Aware Scheduling, tabla de reasignación de DMA, DMA Remapping Hardware Unit Definition, identificador PCI bus-dispositivo-función y Process Address Space Identifier</li>
<li>AI, LLM, AIOS, AAIOS, KV, OOM, LoC, LOC, OSTD, SIP, CRDT, CALM, RO, OOB, PIN: inteligencia artificial, gran modelo de lenguaje, LLM Agent Operating System (Mei et al.), Autonomous AI Operating System, caché de atención clave-valor, fallo por falta de memoria, líneas de código, Operating System Standard Library (`Framekernel` de Asterinas), Software-Isolated Process (`Singularity`), tipo de datos replicado libre de conflictos, Consistency As Logical Monotonicity, permiso de solo lectura, acceso a memoria fuera de cotas y Policy Invariant Number (`PIN 1..6`, que impone `Proposer != Disposer`)</li>
<li>SLS, WAIOS, ZC1, WSLSZC01, JOUARENA, JSYN, LUT, LUT4, BPW, HV, Q24: Almacén de Nivel Único (Single-Level Store), Hardware-Invariant Operating Substrate (`waiOS`), formato de extensión de copia cero v1 (`WAIOS-SLS-ZC1`, cabecera en cable `WSLSZC01`), arena persistente de capacidades atómica ante fallos, contenedor de sinapsis de pesos de `JouleDB` (`JSYN-v1`), tabla de búsqueda (`SIMD-LUT4`), bits por peso, hipervector (`BinaryHV`) y anillo en punto fijo con signo 40.24</li>
<li>PD, CDT, CNode, TCB, NVM, NIC, CI, SOSP, OSDI, ASPLOS, ATC, YOLO: dominio de protección, Árbol de Derivación de Capacidades (Capability Derivation Tree), tabla de nodos de capacidad, bloque de control de hilos (en objetos del núcleo `seL4`), memoria no volátil, controlador de interfaz de red, integración continua, Symposium on Operating Systems Principles, Operating Systems Design and Implementation, Architectural Support for Programming Languages and Operating Systems, Annual Technical Conference y ejecución de agentes con autoridad ambiental sin contención (modo de shell "You Only Look Once")</li>
<li>SMMU, VT: Unidad de Gestión de Memoria del Sistema de Arm (`SMMUv3`) y Virtualization Technology for Directed I/O (`VT-d`)</li>
<li>BLAKE3, SHA, XNU, AMU, RAPL, TI, INA238, DC, RAM, VRAM, DRAM, SRAM, NVMe, SLS-F1: hash criptográfico de 256 bits `BLAKE3`, Algoritmo de Hash Seguro (`SHA-256`), núcleo híbrido de macOS (`XNU`), contadores de energía Activity Monitor Unit de Apple, contadores de energía en chip Running Average Power Limit, Texas Instruments (monitor digital de potencia de precisión `INA238`), corriente continua, memoria de acceso aleatorio, RAM de vídeo, RAM dinámica, RAM estática, Non-Volatile Memory Express y prefijo de falsador del estudio de Almacén de Nivel Único (`SLS-F1` a `SLS-F6`)</li>
<li>AMD, NVIDIA, AGX, ARM64, IBM, AS, NT, NEXT, PDP, USER, SAP, VM, WRITE, FP16, BF16, KB, MB, GB: Advanced Micro Devices, computación acelerada de NVIDIA, familia de módulos Jetson `AGX`, arquitectura Arm de 64 bits, International Business Machines (`IBM AS/400` / `IBM i`), Windows `NT`, `HarmonyOS NEXT`, `PDP-11` de Digital Equipment Corporation, variable de entorno de cuenta POSIX `$USER`, suite empresarial de planificación de recursos (`SAP`), máquina virtual de Etapa 2, operación de escritura `DMA` (`DMA_WRITE`), punto flotante de 16 bits, Brain Floating Point 16, kilobyte, megabyte y gigabyte</li>
</ul>

Cada afirmación cuantitativa de este estudio lleva una etiqueta explícita de epistemología de fuente, y cada medición de energía pertenece a una de cuatro clases ortogonales de telemetría (`measured_j ⊥ reported_j ⊥ est_j ⊥ unmetered`) que jamás se suman entre fronteras de clase:

| Etiqueta | Alcance epistémico |
|---|---|
| **Proyección** (`Projection`) | Un escenario prospectivo condicionado a supuestos declarados de carga de trabajo o despliegue |
| **Declarado por la empresa** (`Company-reported`) | Una especificación de producto, cifra de recuento de líneas o métrica de rendimiento declarada por un fabricante o autor de distribución sin auditoría independiente |
| **Registrado** (`Filed`) | Una divulgación estatutaria en un expediente público regulatorio o de auditoría gubernamental |
| **Literatura / Reportado** (`Literature / Reported`) | Un sistema operativo de investigación revisado por pares o una medición de referencia reportada por autores externos (`SOSP`, `OSDI`, `ASPLOS`, `EuroSys`, `arXiv`) |
| **Medido** (`Measured`) | Un recuento determinista, traza de latencia o lectura de energía en hardware procedente de repositorios reproducibles de Open Interface Engineering (`waiOS`, `JouleOS`, `JouleDB`; `Signed Provenance · Self-Checked`), separando estrictamente `measured_j` (derivación externa de CC `TI INA238` en NVIDIA Jetson AGX Thor), `reported_j` (`Linux RAPL` en AMD Zen 5 y `XNU AMU` en Apple M3 Ultra), `est_j` (modelos analíticos de coste unitario) y `unmetered` (recuentos de líneas, recuentos de objetos `CapDL` y comprobaciones de convergencia `CALM` con `board_metered: false`) |

---

<div id="1-structural-diagnosis-of-past-past-and-past-present-operating-systems" class="anchor-alias" aria-hidden="true"></div>

## 1. Diagnóstico estructural de los sistemas operativos "Pasado-Pasado" y "Pasado-Presente"

<div id="11-five-silicon-strangling-abstractions-of-past-past-operating-systems-19702015" class="anchor-alias" aria-hidden="true"></div>

### 1.1 Cinco abstracciones que estrangulan el silicio en los sistemas operativos "Pasado-Pasado" (`1970-2015`)

Los sistemas operativos generalistas dominantes (`Linux`, `Windows NT`, `macOS/XNU` y `Android`) heredan cinco abstracciones fundacionales diseñadas para teletipos `PDP-11`, procesadores escalares de un solo núcleo y discos magnéticos de milisegundos:

1. **Todo es un archivo de flujo de bytes (impuesto de deserialización de `VFS`).** Los tensores estructurados, los esquemas de capacidades y los grafos de operadores no pueden vivir de forma nativa como objetos tipados de memoria persistente; deben aplanarse en archivos de bytes (`JSON`, `Protobuf`, `GGUF`), copiarse a través de `NVMe -> Kernel Page Cache -> User Buffer` y analizarse sintácticamente sobre montículos de `malloc`. Según se cuantifica en las Secciones 1 a 4, deserializar un único operador neuronal `Block64` de `41,824 B` (`256 × 1024`) cuesta entre `85.34-111.73 µs` en anfitriones modernos `Zen 5`, `M3 Ultra` y `Jetson Thor`, frente a **`2.92-5.07 ns`** en un Almacén de Nivel Único proyectado por capacidades, lo que supone un **impuesto de enlace en frío de `22,029×-31,532×`** (`Measured`).
2. **Autoridad ambiental (`UID == Root-of-User-World`).** Bajo el control de acceso discrecional estándar de `POSIX`, cada script hijo, gancho de instalación de paquetes o agente de programación lanzado bajo `$USER` hereda autoridad ambiental para leer claves de `~/.ssh`, tokens de API en la nube, bases de datos de sesiones del navegador y sockets de red salientes [1].
3. **Inflación monolítica privilegiada (`30M-60M` líneas de `C`/`C++` en la `TCB`).** Controladores de dispositivos, sistemas de archivos, pilas de red y multiplexores `ioctl` se ejecutan dentro de Ring 0 junto a entornos de ejecución de aceleradores en espacio de usuario de varios gigabytes provistos por fabricantes, dejando fuera de alcance la verificación formal de extremo a extremo.
4. **Ceguera termodinámica.** El consumo físico de energía queda oculto tras estados gruesos de potencia `ACPI` o asignaciones heurísticas de tareas `EAS`, en lugar de contabilizarse, subdividirse, conservarse y firmarse criptográficamente en microjulios enteros.
5. **Deriva numérica entre fabricantes.** Las reducciones en punto flotante planificadas por hilos sin fijar divergen silenciosamente entre anfitriones `AVX-512`, `NEON` y `RVV`, rompiendo la repetición de máquinas de estados y los recibos verificables de cómputo ([`/papers/numeric-regime-reconciliation/`](/papers/numeric-regime-reconciliation/)).

<div id="12-three-traps-of-past-present-agent-operating-wrappers-20232026" class="anchor-alias" aria-hidden="true"></div>

### 1.2 Tres trampas de las envolturas operativas de agentes "Pasado-Presente" (`2023-2026`)

Los recientes entornos operativos "centrados en IA" intentan modernizar los flujos de trabajo de desarrolladores o empresas dejando intacta la base `POSIX`, lo que genera tres modos de fallo diferenciados:

- **Trampa A · Envolturas opinadas de shell con autoridad ambiental (linaje `Omarchy v4 "Quattro"`).** Las distribuciones Linux curadas para desarrolladores como `Omarchy` (`Arch Linux + Hyprland + Quickshell + Limine/Snapper` [2]) eliminan con acierto la sobrecarga de configuración de escritorio, unifican los widgets del shell en un único proceso IPC `QML` y ofrecen reversiones por instantáneas `Btrfs`. Sin embargo, bajo el gestor de ventanas en mosaico permanece inalterado el núcleo monolítico `Linux` de más de `40M+` líneas, `systemd` y los sistemas de archivos `POSIX`, y su característico modo autónomo de agente (modo "`YOLO`") concede a `LLM` estocásticos en la nube autoridad ambiental de shell sin contención (`Proposer == Ambient POSIX Shell`), exponiendo credenciales del usuario, sockets de Docker y potencia ilimitada del anfitrión ante una sola inyección de instrucciones o un bucle desbocado de reintentos.
- **Trampa B · El `LLM` como planificador del núcleo (linaje `Rutgers AIOS` / `AAIOS`).** Capas operativas de agentes en espacio de usuario como `AIOS` (Mei et al. [3]) encolan "llamadas al sistema de LLM" (instantáneas de contexto, gestores de memoria, despacho de herramientas) en Python/Redis sobre `Linux`. Tratar a un generador estocástico en punto flotante de `7B-70B` vulnerable a inyección de instrucciones como despachador central del sistema incurre en **`Proposer == Disposer`**: desalojar cachés `KV` de varios gigabytes satura el ancho de banda de memoria, mientras que despertar un bucle autorregresivo de `24+` pasos para intenciones rutinarias gasta **entre `8.90×-17.09×` más julios de silicio** y presenta **una latencia entre `13.15×-15.69×` mayor** que una cascada de capacidades con prioridad determinista (`Measured`, evaluada en detalle más adelante).
- **Trampa C · Envolturas de escritorio en la nube que hacen clic en píxeles (agentes `GUI` de clase `Warmwind`).** Transmitir escritorios `Linux` en la nube donde modelos de visión y lenguaje hacen clic sobre botones heredados de `SAP` o del navegador compone exponencialmente el error por acción: incluso con una precisión del `95%` por clic individual, una rutina de `10` pasos se degrada hasta $0.95^{10} \approx 59.87\%$ de finalización (`Projection` a partir de pasos de Bernoulli independientes), mientras quema vatios-hora de `GPU` en la nube para simular el movimiento humano del ratón sobre aplicaciones `POSIX`.

<div id="13-four-structural-hypotheses-h1-to-h4" class="anchor-alias" aria-hidden="true"></div>

### 1.3 Cuatro hipótesis estructurales (`H1` a `H4`)

Formulamos y sometemos a prueba cuatro hipótesis en orden ascendente:

- **`H1` (hipótesis de enlace de copia cero en Almacén de Nivel Único):** sustituir la deserialización de flujos de bytes de `POSIX` por extensiones de capacidad `WAIOS-SLS-ZC1` selladas con `BLAKE3` y alineadas a `joule.shape` de `32` bytes elimina el `100%` de las reservas de pesos en el montículo (`0 B`) y acelera el enlace en frío de operadores en `> 20,000×` en anfitriones `x86_64` y `ARM64`.
- **`H2` (hipótesis de cascada contenida y corte prospectivo `Cinder`):** imponer `Proposer != Disposer` (`PIN 1..6`) mediante una cascada determinista de `0 pJ` `PreClassifier -> Tier-A SIMD-LUT4 -> Tier-B` dentro de subreservas prospectivas de microjulios de `CinderReserveBank` reduce la energía del flujo de intenciones en `> 8×-17×` respecto de la planificación `LLM` por llamada de `AIOS`, deteniendo los bucles desbocados de agentes en las fronteras exactas de paso (con `I1`/`I9` conservados).
- **`H3` (hipótesis de contención neuronal en dominio de protección `seL4` inferior a `1 MiB`):** dado que los operadores `SIMD-LUT4` de `0.461 BPW` con `#![no_std]` y `#![forbid(unsafe_code)]` se ejecutan en memoria entera fija sin `std` ni `malloc`, el enrutamiento neuronal real de `256 × 1024` cabe dentro de un dominio de protección de `1 MiB` en `seL4 Microkit 2.1.0` con guardas `DMA` de solo lectura en `IOMMU`, `IPC` autenticado por insignias y un `100%` de recuperación con borrado a cero del `CDT`, añadiendo `+0` líneas al núcleo en Ring 0.
- **`H4` (hipótesis de `JOUARENA` atómica ante fallos y convergencia de flota `CALM`):** ejecutar inferencia de copia cero directamente sobre segmentos transaccionales de `JOUARENA` (`I14`) sobrevive a reversiones por pérdida de alimentación a mitad de confirmación con `0` bits de deriva en `Q24`, mientras que la replicación de estado mediante semirretículos de supremo `CALM` converge en el `100%` de las permutaciones caóticas de difusión multianfitrión sin cerrojos globales y rechazando afirmaciones de energía no calibradas (`I17`).

![Diagrama arquitectónico y de evaluación comparativa en dos paneles. Panel izquierdo: canalización heredada de deserialización en frío de POSIX VFS (de NVMe a Kernel Page Cache, User Buffer y análisis en montículo, con una duración de 85,34 a 111,73 microsegundos) contrastada con el enlace de capacidad de Almacén de Nivel Único WAIOS-SLS-ZC1 (de 2,92 a 5,07 nanosegundos, entre 22.029x y 31.532x más rápido, 0 bytes de montículo). Panel derecho: latencias medidas de enlace en frío e inferencia SIMD-LUT4 de extremo a extremo en AMD Zen 5, Apple M3 Ultra y NVIDIA Jetson Thor sellando el mismo resumen BLAKE3 b46ddf6f...4cef98.](/figures/post-posix-single-level-store/posix-deserialization-tax.svg)

*Figura 1. Izquierda: eliminación de la canalización de deserialización de flujos de bytes de `POSIX` `VFS` mediante el enlace de capacidades de copia cero `WAIOS-SLS-ZC1`. Derecha: aceleraciones medidas de enlace en frío (`22,029×-31,532×`) y de carga en frío más inferencia (`4.28×-4.97×`) en `AMD Zen 5`, `Apple M3 Ultra` y `NVIDIA Jetson Thor` (`0` bits de paridad en `Q24`). Se proporciona una [copia en PNG](/figures/post-posix-single-level-store/posix-deserialization-tax.png).*

---

<div id="2-clean-slate-operating-system-landscape-audit-19952026" class="anchor-alias" aria-hidden="true"></div>

## 2. Auditoría panorámica de sistemas operativos diseñados desde cero (`1995-2026`)

Para situar con rigor la **Quad-Stack** (`seL4` + `JouleOS` + `waiOS` + `JouleDB`) dentro de la investigación en sistemas operativos, la Tabla 2 audita ocho linajes fundacionales de núcleos y almacenamiento (`Literature / Reported` y `Company-reported`):

| Linaje de sistemas operativos | Contribución arquitectónica principal | Brecha estructural para la computación autónoma post-POSIX | Síntesis arquitectónica de la Quad-Stack |
|---|---|---|---|
| **Micronúcleos de capacidades formalmente verificados**: `seL4` [4], `CertiKOS` [5], `Hubris` [6], `Genode` | Corrección funcional e integridad comprobadas por máquina (`seL4` `~10k` `LoC` en `C`), aislamiento estático de tareas `Microkit`/`Hubris`, capacidades explícitas de memoria `Untyped::retype` | Diseñados en torno a bucles estáticos de control embebidos en `C`/Rust; no ofrecen Almacén de Nivel Único nativo, reservas prospectivas de microjulios ni sustrato neuronal sub-bit multi-ISA | Conserva `seL4` `Microkit 2.1.0` + `TCB` de capacidades `JouleOS` `< 50k` `LoC` (`28,001` `LoC` en `x86_64`, `36,828` en `FP6`) montando `WAIOS-SLS-ZC1` y reservas `Cinder` en Ring 3 |
| **Framekernels `POSIX` en Rust seguro**: `Asterinas` (`OSTD`) [7], `Redox`, `Theseus` [8] | `Asterinas` aísla el Rust `unsafe` dentro de un pequeño framekernel `OSTD`; `Theseus` demuestra estado de copia cero intralingüístico gestionado por el compilador | `Asterinas` y `Redox` preservan la compatibilidad con `200+` llamadas al sistema `Linux`/`POSIX`, reimportando la sobrecarga de serialización de flujos de bytes de `VFS` | Emplea Rust con `#![forbid(unsafe_code)]` en todo el cómputo de Ring 3 (`waiOS`), sustituyendo las rutas críticas de `POSIX` `VFS` por vistas de capacidad `WAIOS-SLS-ZC1` de `2.92 ns` |
| **Micronúcleos comerciales de capacidades**: `Fuchsia` (`Zircon`) y `HarmonyOS NEXT` (`HongMeng`) [9] | Capacidades de objetos basadas en manejadores, canales de baja latencia y eliminación de entornos heredados `Linux`/`Android` (`HarmonyOS NEXT`, `Company-reported`) | Mantienen capas de adaptación de archivos `POSIX` `musl`/`fdio`, atan la ejecución neuronal a pilas propietarias de `NPU` de un único fabricante y no emiten recibos criptográficos de julios | Exactitud abierta bit a bit en `11` ISA (`H_proc = 0`) + recibos Merkle de energía en hardware con `BLAKE3`/`Ed25519`/`SHA-256` |
| **Almacenes de Nivel Único de copia cero**: `IBM AS/400` (`IBM i`), `Twizzler` [10], `Singularity` (`SIP`) [11] | `Twizzler` ofrece punteros persistentes invariantes sobre `NVM` sin serialización; `Singularity` demostró montículos tipados de intercambio con copia cero | Precedieron a los operadores neuronales sub-bit de `0.461 BPW`, la conservación de energía por derivación en hardware y los libros mayores distribuidos exactos de Kulisch | Combina segmentos atómicos ante fallos `JOUARENA` (`I14`) + `WAIOS-SLS-ZC1` (`joule.shape` `I16` de `32 B` + sello `BLAKE3`) para estado neuronal y relacional de copia cero |
| **Multinúcleos**: `Barrelfish` [12] | Trata una máquina heterogénea como una red distribuida de paso de mensajes entre núcleos independientes en lugar de coherencia de caché con cerrojos compartidos | Los protocolos explícitos de consenso exigían ajuste manual sin demostraciones de semirretículo `CALM` ni enrutamiento termodinámico | Empareja perfiles `CoordinateProfile` por locus al estilo `Barrelfish` con difusión `CALM` `JoinSemilattice` (`0` barreras) y compuertas de calibración `I17` |
| **Núcleos con contabilidad de energía**: `ECOSystem` [13] y `Cinder` de Stanford [14] | **Reservas** y **Grifos** (*Taps*) de primera clase en el núcleo (`subdivide`, consumo proporcional, recuperación por revocación) que acotan el consumo de batería móvil | Contadores locales de un solo dispositivo; carecían de agregación exacta de flota Kulisch de `4,352` bits, recibos criptográficos y reducción sub-bit en `Tier-A` | Unifica `EnergyAccount` retrospectiva `I1`, `CinderReserveBank` prospectivo (`I8` subdivisión + `I9` recuperación) y libros mayores Merkle de `JouleDB` con Kulisch de `4,352` bits |

---

<div id="3-archaeological-post-mortem-of-ai-os-and-the-four-layer-quad-stack" class="anchor-alias" aria-hidden="true"></div>

## 3. Análisis post mortem arqueológico de `ai-os` y la Quad-Stack de cuatro capas

<div id="31-candid-lessons-from-ai-os-phase-1-ring-0-llm-failure-to-phase-2-sel4-pivot" class="anchor-alias" aria-hidden="true"></div>

### 3.1 Lecciones francas de `ai-os` (del fracaso del `LLM` en Ring 0 de `Phase 1` al giro hacia `seL4` en `Phase 2`)

Antes de llegar a la Quad-Stack (`waiOS-H37` y `waiOS-H38`), nuestro prototipo `ai-os` de enero-marzo de 2026 ejecutó dos experimentos arquitectónicos cuyos fracasos moldearon directamente el diseño definitivo (auditoría interna `Measured` de repositorios):

1. **`Phase 1` (núcleo monolítico `Jamba-3B` en Ring 0 de `ai-os`, fallido en `TCB` y seguridad):** `Phase 1` diagnosticó acertadamente que la copia `Disk -> VFS -> Heap -> VRAM` de `POSIX` era un derroche e intentó sustituir los árboles de carpetas por indexación semántica `NeuralFS` y superficies efímeras de intención. Sin embargo, incrustar un modelo `Jamba-Reasoning-3B` de `1.8 GB` (`Q4_K_M` `GGUF`), un tokenizador `BPE` y un intérprete `wasmi` *directamente dentro de Ring 0* provocó puntos calientes en el montículo del núcleo de `1 MB -> 14 MB` (presión de `OOM`), disparó el tamaño de la `TCB` privilegiada y redujo la seguridad (`virtio-hal/src/sky_compute.rs`) a rastrear búferes `*mut f32` sin procesar en busca de las subcadenas literales `ASCII` `"rm "` y `"kill"`, demostrando de forma palpable por qué un modelo estocástico o un filtro de cadenas dentro de Ring 0 no puede garantizar aislamiento.
2. **`Phase 2` (giro de `ai-os` hacia `seL4 Microkit 2.1.0`, estancado por el tamaño del modelo con `std`):** reconociendo la inflación de Ring 0, `Phase 2` viró hacia `seL4` (`sel4.elf`) + `Microkit 2.1.0` (`aios.system`), separando `root_task` (`priority = 254`) de `ai_engine` (`priority = 128`) sobre memoria física compartida (`0x10000000`), reserva mediante `Untyped::retype` de `BootInfo`, limpieza de marcos con `zero_and_free` y cotas `SkyTensor` de `IOMMU` `ACPI` `VT-d` `DMAR`/`DRHD`. No obstante, `ai_engine.c` quedó estancado devolviendo cadenas simuladas en `C` porque un `LLM` en punto flotante de `1.8 GB` más el entorno de ejecución `std` no cabían dentro de un dominio de protección `Microkit` de `1 MiB` con `#![no_std]`.

<div id="32-the-four-layer-quad-stack-resolution-0-ring-0-lines-added" class="anchor-alias" aria-hidden="true"></div>

### 3.2 La resolución mediante la Quad-Stack de cuatro capas (`+0` líneas añadidas en Ring 0)

La unión de `seL4` (`ai-os`), `JouleOS`, `waiOS` y `JouleDB` resuelve todas las carencias de `Phase 1` y `Phase 2`:

| Capa | Subsistema y repositorio | Responsabilidad arquitectónica e invariantes impuestos |
|---|---|---|
| **`Layer-0` · Aislamiento de hardware y `DMA`** | `seL4 Microkit 2.1.0` + `sel4_and_federated_mesh.rs` | Retipado por compañeros de `Sel4UntypedArena` (`CNode -> {TCB, Notification, SlsTensorExtent}`), limpieza recursiva `zero_and_free` del `CDT` (`74,816 B` verificados al `100%` en cero), cotas `DMA` de solo lectura `(bdf, pasid)` de `IommuSkyTensorTable` e `IPC` autenticado por insignias (llamadas sin insignia `0xDEAD` rechazadas) |
| **`Layer-1` · Micronúcleo de capacidades y energía** | `JouleOS` (`joule-os-sota`) [15] | `TCB` de capacidades `< 50,000` líneas (`28,001` `LoC` en `x86_64`, `36,828` `LoC` en `FP6`, **`+0` `LoC` añadidas a `joule-os-kernel`**), `EnergyAccount` entera `I1`, `CinderReserveBank` (subdivisión `I8` + recuperación por revocación `I9`), `JOUARENA` atómica ante fallos `I14`, `joule.shape` `I16` de `32 B` y `PIN 1..6` (`Proposer != Disposer`) |
| **`Layer-2` · Cómputo determinista sub-bit y de anillos** | `waiOS` (`hardware-invariance`) | `SIMD-LUT4` de `0.461 BPW` con `#![no_std]` y `#![forbid(unsafe_code)]` (extensión `Block64` de `256 × 1024` y `41,824 B` **que cabe holgadamente dentro del `PD` `Microkit` de `1 MiB` de `Layer-0`**), vistas de copia cero `WAIOS-SLS-ZC1`, `Dot2` en `Ring R8` y superacumuladores de Kulisch de `4,352` bits |
| **`Layer-3` · Persistencia semántica y Merkle** | `JouleDB` + `mesh-core` | `WeightDB` `JSYN-v1` + recuperación asociativa `BinaryHV` de `10,000` bits (materializando `NeuralFS` en Ring 3 con `0` bytes de montículo en Ring 0), árboles Merkle `SHA-256` de `LedgerEnergyReceipt` y convergencia de estado de flota mediante `JoinSemilattice` `CALM` |

Formalmente, la contabilidad prospectiva de `CinderReserveBank` impone dos ecuaciones de conservación en cada árbol de delegación de agentes. Cuando una reserva padre con saldo $B_0$ subdivide concesiones $g_1, \dots, g_m$ (`I8`: $\sum_{i=1}^{m} g_i \le B_0$) hacia dominios de protección de agentes no confiables que gastan $s_i \le g_i$ microjulios antes de la finalización, el corte o la revocación del `CDT` (`I9`), el saldo posterior a la recuperación $B_{\text{final}}$ satisface:

$$
B_{\text{final}} = \left(B_0 - \sum_{i=1}^{m} g_i\right) + \sum_{i=1}^{m} (g_i - s_i) = B_0 - \sum_{i=1}^{m} s_i \ge 0
$$

Una tormenta descontrolada de reintentos en modo "`YOLO`" no puede agotar la energía del sistema: en el instante en que la reserva hija $i$ alcanza $g_i - s_i = 0$, el grifo de capacidad se cierra de forma determinista en la frontera exacta de instrucción (`step 25 / 25` en nuestro banco de pruebas de estrés `Anti-YOLO`).

<div id="33-binary-layout-of-waios-sls-zc1-extents-and-i16-jouleshape-headers" class="anchor-alias" aria-hidden="true"></div>

### 3.3 Disposición binaria de las extensiones `WAIOS-SLS-ZC1` y las cabeceras `joule.shape` de `I16`

¿Por qué la deserialización en `POSIX` cuesta entre `85-112 µs` para un tensor de `41,824 B` cuando el ancho de banda de la `DRAM` supera los `100-800 GB/s`? En un flujo de trabajo convencional `POSIX` + `GGUF` o `SafeTensors`, abrir un operador cruza la frontera usuario/núcleo (`openat`, `fstat`, `read` o `mmap` no alineado), analiza cabeceras `JSON` o clave-valor de longitud variable sobre mapas de cadenas reservados con `malloc`, valida dinámicamente los metadatos de forma y copia bloques empaquetados de pesos hacia búferes de montículo alineados a `64 B`.

`WAIOS-SLS-ZC1` elimina todos los pasos dinámicos de análisis sintáctico y copia imponiendo un contrato fijo de extensión de capacidad estáticamente alineado directamente dentro del Almacén de Nivel Único:

| Desplazamiento en bytes | Identificador de campo | Tamaño (`B`) | Invariante estructural impuesto en `ZeroCopyBlock64View::bind` |
|---|---|---|---|
| `0..8` | `magic` (`WSLSZC01`) | `8` | Etiqueta constante de `64` bits en formato de transmisión; cualquier discordancia de flujo de bytes o versión aborta en `O(1)` |
| `8..40` | `joule_shape` (`I16`) | `32` | Descriptor fijo `I16` de `JouleOS` que codifica filas (`256`), columnas (`1024`), recuento de `Block64`, escala global `Q24` y cota de ciclos/microjulios en el peor caso |
| `40..72` | `blake3_seal` | `32` | Resumen `BLAKE3` de `256` bits calculado sobre `joule_shape || payload`; verificado una sola vez al sellar o montar la arena |
| `72..41,824` | `block64_payload` | `41,752` | Índices de búsqueda `Block64` de `0.461 BPW` alineados a línea de caché de `64 B` + ganancias de fila/columna en `u8`; direccionados directamente en su lugar (`0` `B` de montículo) |

Dado que `ZeroCopyBlock64View<'a>` toma prestado `&'a [u8]` directamente de un marco de memoria compartida `seL4` de solo lectura o de un `Handle<PSlice<u8>>` duradero de `JOUARENA` bajo `#![forbid(unsafe_code)]`, el enlace comprueba la longitud del segmento, la alineación, la marca mágica y los metadatos del sello en **`2.92-5.07 ns`** (`~10-18` ciclos de reloj del procesador) sin invocar una sola llamada al sistema del núcleo ni un asignador de montículo.

<div id="34-capability-retyping-iommu-skytensor-guards-and-cdt-zero-scrubbing" class="anchor-alias" aria-hidden="true"></div>

### 3.4 Retipado de capacidades, guardas `SkyTensor` en `IOMMU` y borrado a cero del `CDT`

Para garantizar que los dominios de protección de agentes no confiables no puedan corromper extensiones `SLS` ni filtrar estado sensible entre sesiones, `Layer-0` (`sel4_and_federated_mesh.rs`) impone tres invariantes de capacidad respaldados por hardware:

1. **Retipado determinista por compañeros en `Sel4UntypedArena`.** En lugar de enlazar un asignador dinámico de montículo en el núcleo (`kmalloc`), una región física de memoria sin tipo $U_0$ de `1,048,576 B` (`1 MiB`) se divide de manera determinista en ranuras disjuntas de capacidad:

$$
U_0 \xrightarrow{\text{retype}} \mathcal{C}_{\text{root}} \oplus \mathcal{T}_{\text{ai}} \oplus \mathcal{N}_{\text{doorbell}} \oplus \mathcal{E}_{\text{SLS}}(\text{perms} = \text{RO},\; 41{,}824\text{ B}) \oplus \mathcal{S}_{\text{scratch}}(32{,}992\text{ B})
$$

2. **Aislamiento `DMA` `SkyTensor` en hardware mediante `IOMMU` `(bdf, pasid)`.** Cuando un acelerador (`GPU`, `NPU` o `NIC`) accede a una extensión `SLS`, `IommuSkyTensorTable` programa entradas de traducción `VT-d` / `SMMUv3` de segunda etapa indexadas por `(bdf, pasid)` de PCI estrictamente sobre el rango físico de páginas de solo lectura `[base, base + 41,824)`. Cualquier escritura indebida (`DMA_WRITE` sobre una concesión `RO`) o lectura fuera de cotas (`addr >= base + len`) provoca de inmediato un fallo en hardware antes de tocar la `DRAM` del anfitrión.
3. **Revocación recursiva del `CDT` y borrado físico a cero (`74,816 B`).** Cuando una sesión de agente termina o dispara su corte energético `Cinder`, revocar la capacidad `CNode` padre recorre recursivamente cada marco hijo en el Árbol de Derivación de Capacidades (`74,816 B` entre páginas de tensores y de trabajo), sobrescribe cada byte con `0x00`, verifica cero bytes residuales distintos de cero y fusiona los bloques compañeros de vuelta en $U_0$.

<div id="35-cross-repository-integration-matrix-waios--jouleos--jouledb" class="anchor-alias" aria-hidden="true"></div>

### 3.5 Matriz de integración entre repositorios (`waiOS` + `JouleOS` + `JouleDB`)

A diferencia de las propuestas conceptuales de sistemas operativos evaluadas únicamente en simuladores aislados, la Quad-Stack se ejecuta en tres espacios de trabajo de producción en Rust bajo verificación continua entre objetivos (`Measured`):

| Espacio de trabajo y módulo | Entornos de destino verificados | Primitiva clave exportada | Estado auditado de invariantes |
|---|---|---|---|
| **`JouleOS`** (`joule-energy`, `joule-os-engine-waios`, `joule-os-tcb`) | `x86_64`, `ARM64` (`Fairphone 6` `FP6`), metal desnudo `--no-default-features` | `CinderReserveBank`, `verify_and_reconcile_kulisch`, `WaiOsSlsRouterEngine` | Superan `15 / 15` compuertas de `joule-os-tcb` (`I10`/`I11`); **`28,001 / 50,000` `LoC` en Ring 0 (`+0` añadidas)** |
| **`waiOS`** (`waios-jouleos`, `cinder_and_zerocopy_sls`, `quadstack.rs`) | `Zen 5`, `M3 Ultra`, `Jetson Thor`, `x86_64-unknown-none`, `riscv64gc-unknown-none-elf` | `ZeroCopyBlock64View::bind`, `Sel4UntypedArena`, `IommuSkyTensorTable` | `#![no_std]` `#![forbid(unsafe_code)]`; paridad `Q24` de `0` bits (`b46ddf6f...4cef98`) |
| **`JouleDB`** (`joule-db-weights`, `joule-db-ledger`, `mesh-core`) | Clúster multinodo de borde `Linux` + `macOS` + `ARM64` | `forward_simd_lut4_q24`, `ingest_jouleos_receipts_into_ledger`, difusión `CALM` | Conservación Merkle de Kulisch de `4,352` bits + convergencia `CALM` `250 / 250` (`f4f89cf5...`) |

---

<div id="4-multi-host-empirical-evaluation-amd-zen-5-apple-m3-ultra-nvidia-jetson-thor" class="anchor-alias" aria-hidden="true"></div>

## 4. Evaluación empírica multianfitrión (`AMD Zen 5`, `Apple M3 Ultra`, `NVIDIA Jetson Thor`)

<div id="41-eliminating-the-posix-deserialization-tax-h1-verification" class="anchor-alias" aria-hidden="true"></div>

### 4.1 Eliminación del impuesto de deserialización de `POSIX` (verificación de `H1`)

Proyección directa de un operador `Block64` de `41,824 B` (`256 × 1024`) con cabecera `joule.shape` `I16` incrustada de `32 B` y sello `BLAKE3` de `256` bits mediante `ZeroCopyBlock64View::bind` (`WAIOS-SLS-ZC1`), comparada frente a la lectura de archivo y deserialización heredada de `POSIX` (`Measured`, `Signed Provenance · Self-Checked`):

| Anfitrión físico de silicio y arquitectura | Deserialización en frío heredada de `POSIX` | Enlace de copia cero `WAIOS-SLS-ZC1` | Aceleración de enlace en frío (`B` de montículo) | Carga en frío + inferencia `SIMD-LUT4` (`POSIX` $\to$ `SLS`) | Aceleración de extremo a extremo | Resumen `BLAKE3` `Q24` entre anfitriones |
|---|---|---|---|---|---|---|
| **`AMD Zen 5`** (`fw2`, `x86_64`) | `85.34 µs` | **`3.58 ns`** | **`23,852×`** (`0 B`) | `93.20 µs` $\to$ **`20.94 µs`** | **`4.45×`** | `b46ddf6f...4cef98` (**Exacto**) |
| **`Apple M3 Ultra`** (`build`, `ARM64`) | `91.98 µs` | **`2.92 ns`** | **`31,532×`** (`0 B`) | `100.86 µs` $\to$ **`20.30 µs`** | **`4.97×`** | `b46ddf6f...4cef98` (**Exacto**) |
| **`NVIDIA Jetson Thor`** (`thor`, `ARM64`) | `111.73 µs` | **`5.07 ns`** | **`22,029×`** (`0 B`) | `124.36 µs` $\to$ **`29.07 µs`** | **`4.28×`** | `b46ddf6f...4cef98` (**Exacto**) |

![Figura de arquitectura y energía de hardware en dos paneles. Panel izquierdo: arquitectura Quad-Stack de cuatro capas que une el aislamiento Untyped/IOMMU/CDT de seL4 Microkit 2.1.0 en Layer-0, el núcleo de capacidades JouleOS de menos de 50k líneas (+0 líneas en Ring 0) en Layer-1, waiOS SIMD-LUT4 de 0,461 BPW dentro de un PD de 1 MiB en Layer-2, y la malla de semirretículos JOUARENA + CALM de JouleDB en Layer-3. Panel derecho: colapso medido de energía y latencia de la cascada contenida por Cinder frente a la planificación LLM de 24 pasos por enunciado al estilo Rutgers AIOS en el measured_j de TI INA238 en Jetson Thor (17,09x menor, de 9,466 J a 0,554 J), el reported_j de XNU AMU en Apple M3 Ultra, energía de CPU de su proceso (15,47x) y el reported_j de Linux RAPL en AMD Zen 5 (8,90x).](/figures/post-posix-single-level-store/quadstack-cinder-containment.svg)

*Figura 2. Izquierda: arquitectura unificada Quad-Stack de cuatro capas (`+0` `LoC` en Ring 0 añadidas al núcleo `JouleOS` de `28,001` líneas). Derecha: reducción de energía en hardware y latencia de la cascada contenida por `Cinder` frente a la planificación `LLM` por enunciado de `AIOS` a lo largo de `128` intenciones, manteniendo el `measured_j` de `TI INA238` estrictamente separado del `reported_j` de `XNU AMU` y `Linux RAPL`. Se proporciona una [copia en PNG](/figures/post-posix-single-level-store/quadstack-cinder-containment.png).*

<div id="42-contained-cascade-vs-per-call-aios-scheduling--sel4-microkit-pd-execution-h2--h3" class="anchor-alias" aria-hidden="true"></div>

### 4.2 Cascada contenida frente a planificación `AIOS` por llamada y ejecución en `PD` de `seL4` `Microkit` (`H2` y `H3`)

En un flujo de `128` intenciones (`112` coincidencias deterministas de `PreClassifier` con `0 pJ` de sobrecarga neuronal, `16` escaladas ambiguas resueltas en una sola pasada `Tier-A` `ZeroCopyBlock64View` `SIMD-LUT4` y `8` extracciones generativas de ranuras en `Tier-B`) comparado con la planificación `LLM` de `24` pasos al estilo `AIOS` en cada enunciado (`Measured`):

| Anfitrión de silicio y clase de telemetría | Latencia por llamada de `AIOS` $\to$ Cascada contenida | Aceleración de latencia | Energía de `AIOS` $\to$ Cascada contenida | Reducción de julios en hardware | `SIMD-LUT4` aislado en `PD` de `seL4` (`1,000` llamadas) | `IOMMU` / `Badge` / limpieza de `CDT` de `74,816 B` |
|---|---|---|---|---|---|---|
| **`NVIDIA Jetson Thor`** (`TI INA238` **`measured_j`**) | `356.82 ms` $\to$ **`22.77 ms`** | **`15.67×`** | `9.466 J` $\to$ **`0.554 J`** | **`17.09×` menos `measured_j`** | **`29.25 µs/call`** (`659.2 µJ/call` `measured_j`) | `RO`+`OOB` bloqueados · `0xDEAD` bloqueado · `100%` en cero |
| **`Apple M3 Ultra`** (`XNU AMU` `reported_j`, energía de CPU de su proceso) | `248.65 ms` $\to$ **`15.84 ms`** | **`15.69×`** | `1.244 J` $\to$ **`0.080 J`** | **`15.47×` menos `reported_j`** | **`22.16 µs/call`** (energía retirada) | `RO`+`OOB` bloqueados · `0xDEAD` bloqueado · `100%` en cero |
| **`AMD Zen 5`** (`Linux RAPL` `reported_j`) | `276.89 ms` $\to$ **`21.06 ms`** | **`13.15×`** | `19.464 J` $\to$ **`2.188 J`** | **`8.90×` menos `reported_j`** | **`20.58 µs/call`** (`873.7 µJ/call` `reported_j`) | `RO`+`OOB` bloqueados · `0xDEAD` bloqueado · `100%` en cero |

Bajo inyección adversaria de reintentos infinitos (prueba `Anti-YOLO`), `CinderReserveBank` detuvo al agente rebelde de forma determinista en el paso `25 / 25` en los tres anfitriones con conservación exacta de microjulios `I1`/`I9`, mientras que `15 / 15` compuertas de `joule-os-tcb` (`I10`/`I11`) verificaron **`28,001 / 50,000` líneas en Ring 0** (`+0` líneas añadidas).

<div id="43-crash-atomic-jouarena-persistence-and-calm-250--250-fleet-convergence-h4" class="anchor-alias" aria-hidden="true"></div>

### 4.3 Persistencia atómica ante fallos de `JOUARENA` y convergencia de flota `CALM` `250 / 250` (`H4`)

1. **`JOUARENA` atómica ante fallos y de copia cero (`I14`):** confirmar extensiones `WAIOS-SLS-ZC1` mediante `Arena::transaction` (`Handle<PSlice<u8>>`), inyectar fallos simulados de pérdida de alimentación a mitad de transacción (reversión por registro de deshacer `ArenaError::Unpersisted`), remontar en frío mediante `Arena::mount` y ejecutar `infer_zero_copy_from_jouarena` directamente sobre segmentos duraderos de la arena requirió **`0` bloques `unsafe`** y produjo **`0` bits de deriva en `Q24`** (`Measured`).
2. **Convergencia caótica `CALM` `JoinSemilattice` y compuerta de calibración `I17`:** a lo largo de `250` permutaciones aleatorizadas de reordenamiento de paquetes con duplicación de difusión de `3×` por ronda entre `Zen 5`, `M3 Ultra`, `Jetson Thor` y un nodo `GPU` en la nube sin calibrar (`calibrated = false`), **`250 / 250` (`100.0%`) réplicas convergieron con `0` barreras** hacia el mismo resumen `BLAKE3` de clúster `f4f89cf57d4941721fc5209e358b3babef498d9c658c428d801a740ffc99212d`, rechazando de forma determinista el nodo no calibrado (`I17`) y seleccionando el nodo con la menor cifra de energía escrita en el ejemplo.

---

<div id="5-architectural-synthesis--six-axis-comparison-across-operating-system-paradigms" class="anchor-alias" aria-hidden="true"></div>

## 5. Síntesis arquitectónica: comparación en seis ejes entre paradigmas de sistemas operativos

<div id="51-formal-jouarena-crash-recovery-semantics-and-ephemeral-intent-surfaces" class="anchor-alias" aria-hidden="true"></div>

### 5.1 Semántica formal de recuperación ante fallos de `JOUARENA` y `Surface`s efímeras de intención

Para sustituir tanto la persistencia en archivos planos de `POSIX` como los abultados procesos de aplicaciones de escritorio sin sacrificar la durabilidad ante cortes eléctricos, `JOUARENA` (`I14`) modela la memoria persistente como una secuencia de estados de arena sellados por época y provistos de registro de deshacer $\mathcal{A}_e$. Toda transacción mutadora $T: \mathcal{A}_e \to \mathcal{A}_{e+1}$ prepara un registro de deshacer $U_e$ y un sello `BLAKE3` $h_{e+1}$ antes de conmutar la palabra atómica de confirmación de época:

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

Dado que las extensiones `WAIOS-SLS-ZC1` confirmadas dentro de $\mathcal{A}_e$ nunca se reescriben sobre sí mismas (las actualizaciones promueven una nueva ranura $e \to e + 1$ con reversión en $O(1)$ hacia la ranura consolidada de referencia), los dominios activos de protección `seL4` que leen segmentos `&'a [u8]` en la época $e$ requieren cero cerrojos de lectura-escritura y jamás observan escrituras desgarradas.

En la frontera de la interfaz humano-máquina (`HMI`), este Almacén de Nivel Único elimina la disyuntiva *Pasado-Presente* entre los shells opinados en mosaico para desarrolladores (`Omarchy`) y los bucles de agentes sin contención:

1. **`Surface`s efímeras de intención en lugar de procesos con autoridad ambiental.** En lugar de lanzar procesos persistentes de `Electron` o `POSIX` ejecutados con las credenciales de `$USER`, una solicitud interactiva materializa una `Surface` acotada por capacidades y vinculada estrictamente a los manejadores exactos de `JOUARENA` y al grifo de microjulios de `CinderReserveBank` autorizados para esa tarea.
2. **Separación estricta `Proposer != Disposer` (`PIN 1..6`).** Los modelos neuronales (`SIMD-LUT4` de `Tier-A` o extractores generativos de ranuras de `Tier-B`) solo pueden emitir acciones candidatas estructuradas; una compuerta `Disposer` determinista y sin modelo verifica las insignias de capacidad, las cotas de `IOMMU` y los saldos de microjulios antes de confirmar cualquier transición de estado externamente visible.
3. **Indexación local sin exfiltración.** La recuperación semántica sobre documentos del usuario y competencias de operadores se ejecuta en Ring 3 mediante la memoria asociativa `BinaryHV` de `10,000` bits de `JouleDB` (`0` bytes de montículo en Ring 0, `0` llamadas salientes a `API` en la nube), cumpliendo el objetivo original de diseño de `NeuralFS` en `ai-os` sin `OOM` en el núcleo ni exposición de credenciales.

<div id="52-six-axis-operating-system-comparison-matrix" class="anchor-alias" aria-hidden="true"></div>

### 5.2 Matriz de comparación de sistemas operativos en seis ejes

La Tabla 5.2 sintetiza las propiedades estructurales, de seguridad, almacenamiento, numéricas y termodinámicas de los cinco paradigmas de sistemas operativos auditados en las Secciones 1 a 4:

| Eje arquitectónico | 1 · `POSIX` monolítico heredado (`Linux`, `NT`, `XNU`) | 2 · Distribución de agentes con shell ambiental (`Omarchy v4` modo "`YOLO`") | 3 · Planificador `LLM` en espacio de usuario (`Rutgers AIOS` / nube `GUI`) | 4 · Framekernel `POSIX` en Rust seguro (`Asterinas` / `Redox`) | 5 · Quad-Stack post-`POSIX` (`seL4` + `JouleOS` + `waiOS` + `JouleDB`) |
|---|---|---|---|---|---|
| **`TCB` privilegiada en Ring 0** | `30M-60M` `LoC` en `C`/`C++` (`drivers`, `VFS`, `net` en Ring 0) | Núcleo `Linux` inalterado de `~40M` `LoC` + `systemd` debajo de `Hyprland` | Núcleo `Linux` inalterado de `~40M` `LoC` + demonio de usuario en Python/Redis | Pequeño núcleo `unsafe` `OSTD`, acoplado a `200+` llamadas al sistema `POSIX` | `seL4` formalmente verificado + **`28,001` `LoC` (`x86_64`) / `36,828` `LoC` (`FP6`)** (tope `I11` `< 50k`, **`+0` `LoC` añadidas en Ring 0**) |
| **Autoridad y contención de agentes** | `UID` ambiental (`$USER` lee `~/.ssh`, tokens, sockets) | `Proposer == Ambient POSIX Shell`; una sola inyección de instrucciones se adueña de `$USER` | `Proposer == Disposer`; un `LLM` vulnerable a inyección encola llamadas al sistema | Híbrido proceso/capacidades tras descriptores de archivo `POSIX` | `PD` de hardware `seL4` (`0` mapas compartidos escribibles en compuertas pasivas), `DMA` `RO` en `IOMMU`, guarda de insignia `0xDEAD`, borrado a cero de `74,816 B` en `CDT` |
| **Almacenamiento de operadores y estado** | `VFS` de flujos de bytes (`85.34-111.73 µs` de deserialización en frío, copia en montículo) | Instantáneas `Btrfs` + `Limine/Snapper` sobre archivos `POSIX` de flujos de bytes | Montículo de Python + serialización `JSON`/tensorial en Redis | Caché de páginas `VFS` de `POSIX` + análisis en montículo `std` de Rust | **`WAIOS-SLS-ZC1` (`2.92-5.07 ns` de enlace de copia cero, `22,029×-31,532×` más rápido, `0` `B` de montículo)** + `JOUARENA` atómica ante fallos (`I14`) |
| **Despacho de intenciones y latencia** | Lanzamiento manual de aplicaciones / scripts de shell | UX humana en mosaico + bucle de agente `CLI` en la nube (`100 ms-10 s`/turno) | `LLM` de `24` pasos por enunciado (`248.65-356.82 ms` en `128` intenciones) | Llamadas nativas al sistema en Rust (sin cascada integrada de intenciones) | `PreClassifier` de `0 pJ` $\to$ `SIMD-LUT4` `Tier-A` de `0.461 BPW` en `20-29 µs` $\to$ `Tier-B` (**`13.15×-15.69×` más rápido**: `15.84-22.77 ms`) |
| **Contabilidad y corte de energía** | Heurísticas gruesas `ACPI`/`EAS`; cero topes de julios por agente | Consumo ilimitado de CPU/batería/API del anfitrión en bucles desbocados de agentes | **`8.90×-17.09×` más julios de silicio** (`9.466 J` `measured_j` `INA238` en Thor) | Sin contabilizar (`0` reservas de julios en el núcleo) | `CinderReserveBank` prospectivo (corte exacto `I8`/`I9` en el paso `25/25`, **`0.554 J` `measured_j` `INA238` en Thor**) + libro mayor Merkle de Kulisch de `4,352` bits |
| **Determinismo entre arquitecturas ISA** | Deriva en punto flotante sin fijar entre `AVX-512`, `NEON` y `RVV` | No determinismo del modelo en la nube y de `libm` del anfitrión | Muestreo estocástico de tokens en GPU `FP16`/`BF16` | Semántica estándar de destino `f32`/`f64` en Rust | **Paridad de `0` bits en `Q24` y `Ring R8` (`b46ddf6f...4cef98`)** en `11` ISA + convergencia de flota `CALM` `250 / 250` con `0` barreras |

---

<div id="6-containment-under-prompt-injection-vs-linux-namespaces-cgroups-and-landlock" class="anchor-alias" aria-hidden="true"></div>

## 6. Contención frente a inyección de instrucciones frente a espacios de nombres de Linux, `cgroups` y `Landlock`

Una objeción frecuente en ingeniería de sistemas plantea si son necesarios los núcleos de capacidades post-`POSIX` y los Almacenes de Nivel Único cuando `Linux` ya ofrece espacios de nombres de usuario, `seccomp-bpf`, `Landlock` y `cgroups v2`. Evaluar ambos enfoques frente a modelos de amenazas de agentes autónomos aísla cuatro brechas concretas que los entornos aislados de `Linux` dejan abiertas (`Literature / Reported` y `Measured`):

<div id="61-four-structural-gaps-of-retrofitted-posix-sandboxes" class="anchor-alias" aria-hidden="true"></div>

### 6.1 Cuatro brechas estructurales de los entornos aislados `POSIX` adaptados a posteriori

1. **Acoplamiento de la superficie de ataque del núcleo (`seccomp` y espacios de nombres de usuario).** Los entornos de contenedores y los espacios de nombres de usuario sin privilegios comparten el núcleo monolítico `Linux` en Ring 0 de `~40M` líneas del anfitrión (`io_uring`, `netfilter`, `ebpf`, sistemas de archivos `VFS`), donde las vulnerabilidades de escalada de privilegios sortean reiteradamente los filtros en espacio de usuario. En cambio, `seL4` [4] aporta un núcleo de capacidades formalmente verificado (`~10k` `LoC` en `C`) emparejado con la capa de capacidades de `28,001` líneas de `JouleOS` (`+0` `LoC` de controladores o modelos en Ring 0).
2. **El impuesto de serialización permanece intacto.** Envolver un trabajador de inferencia en `Python` o `Rust` dentro de `Landlock` + `seccomp` sigue obligando a que cada carga en frío de un operador pase por el análisis de flujos de bytes de `POSIX` (`85.34-111.73 µs` frente a `2.92-5.07 ns` del enlace `WAIOS-SLS-ZC1`).
3. **Cuotas de tiempo de reloj de CPU frente a conservación física de microjulios.** `cpu.max` de `cgroups v2` en Linux regula intervalos de tiempo real sin distinguir un reposo escalar de bajo consumo frente a ráfagas de potencia máxima en `AVX-512` o de `DMA` hacia una `GPU` discreta (`10.36×` de divergencia en energía física de `DRAM` con recuentos idénticos de instrucciones [16]). `CinderReserveBank` (`I8`/`I9`) descuenta microjulios calibrados de hardware (`measured_j` de `TI INA238` o `reported_j` de `RAPL`/`AMU`) y revoca los grifos de capacidad en el agotamiento exacto del presupuesto.
4. **Remanencia física en `RAM` tras la sesión.** El `munmap` estándar de `POSIX` y la finalización de procesos devuelven las páginas al asignador de compañeros del núcleo sin verificación síncrona inmediata a cero sobre las ventanas `DMA` visibles para aceleradores, mientras que `revoke_cdt_and_zeroize` de `Sel4UntypedArena` limpia de forma determinista y verifica la totalidad de los `74,816 B` antes de fusionar bloques.

<div id="62-blast-radius-comparison-under-adversarial-agent-compromise" class="anchor-alias" aria-hidden="true"></div>

### 6.2 Comparación del radio de impacto ante el compromiso adversario de un agente

Supóngase que un documento externo no confiable o la salida de una herramienta inyecta instrucciones adversarias en un turno activo del agente. Sea $\mathcal{B}(\text{env})$ el radio de impacto en el peor caso sobre el estado, las credenciales y la energía alcanzable por el proponente comprometido:

$$
\mathcal{B}_{\text{YOLO}} = \bigl(\text{All } \$USER \text{ files/keys},\; \text{Unbounded socket egress},\; \text{Unbounded battery/API } J\bigr)
$$

$$
\mathcal{B}_{\text{QuadStack}}(g_i) = \bigl(\text{Read-only } \mathcal{E}_{\text{SLS}},\; 0 \text{ writable shared maps},\; 0 \text{ unbadged IPC},\; \Delta E \le g_i\;\mu\text{J}\bigr)
$$

| Vector de amenaza inyectado en el contexto del agente | Resultado en modo "`YOLO`" ambiental de `POSIX` | Contenedor `Linux` adaptado (`seccomp` + `cgroups`) | Quad-Stack post-`POSIX` (`seL4` + `JouleOS` + `waiOS`) |
|---|---|---|---|
| **1 · Exfiltrar `~/.ssh` o credenciales en la nube** | Tiene éxito de inmediato bajo el `UID` de `$USER` | Solo se bloquea si los montajes de enlace omiten secretos del espacio de trabajo | Inalcanzable: el `PD` posee `0` capacidades ambientales de `VFS` o de red |
| **2 · Corromper pesos compartidos del modelo en memoria** | Sobrescribe archivos de usuario o `mmap` escribibles | Se bloquea si el montaje es de solo lectura; el `VFS` del núcleo anfitrión queda expuesto | Fallo en hardware: `SLS` proyectado como `RO` en `CapDL` + guarda `DMA` `RO` en `IOMMU` |
| **3 · Suplantar canal `IPC` de núcleo par / libro mayor** | Se permiten escrituras en sockets locales bajo `$USER` | Requiere un demonio de tokens por socket | Rechazado por el núcleo: `IPC` sin insignia `0xDEAD` descartado en hardware/núcleo |
| **4 · Tormenta energética de reintentos infinitos de herramientas/razonamiento** | Agota la batería del portátil o el presupuesto de tokens en la nube | `cpu.max` frena la tasa temporal; la potencia de `GPU` queda sin tope | Se detiene en el paso `25 / 25` (`g_i = 0`); `I1`/`I9` conservados al `1 µJ` |
| **5 · Espionaje de residuos de `RAM` entre inquilinos** | Riesgos por reutilización del montículo o puesta a cero diferida de páginas | `init_on_free` del núcleo es opcional (coste en `perf`) | Limpieza síncrona a cero de `74,816 B` del `CDT` (`100%` verificado `0x00`) |

<div id="63-multi-device-sovereign-state-replication-without-cloud-brokers" class="anchor-alias" aria-hidden="true"></div>

### 6.3 Replicación soberana de estado multidispositivo sin intermediarios en la nube

En las envolturas operativas *Pasado-Presente*, sincronizar la memoria de un agente entre una estación de trabajo de desarrollo, un controlador robótico de borde y un teléfono móvil suele encaminar instantáneas serializadas en `JSON` o bases de datos vectoriales a través de intermediarios centralizados multiinquilino en la nube, reintroduciendo tanto la latencia de deserialización como la salida de credenciales. Bajo la Quad-Stack, dado que cada extensión `WAIOS-SLS-ZC1` es inmutable y autoautenticable mediante su sello `BLAKE3` incrustado de `256` bits (`offset 40..72`), los dispositivos pares sincronizan el estado directamente por canales cifrados punto a punto:

1. **Transferencia diferencial direccionada por contenido.** Los pares intercambian resúmenes `BLAKE3` de `32 B` de las tablas de ranuras activas de `JOUARENA`; las extensiones que ya residen en el dispositivo receptor se enlazan en `2.92-5.07 ns` con cero transferencia de red.
2. **Fusión de metadatos `CALM` sin barreras.** Los índices monótonos de competencias, las memorias asociativas `BinaryHV` y los perfiles de energía calibrados según `I17` se fusionan localmente en cualquier orden de llegada mediante `JoinSemilattice::join`, haciendo converger `250 / 250` planificaciones probadas de difusión multianfitrión hacia `f4f89cf57d4941721fc5209e358b3babef498d9c658c428d801a740ffc99212d` sin coordinador en la nube.
3. **Reconciliación exacta de energía distribuida.** Los lotes de `LedgerEnergyReceipt` entre dispositivos se pliegan en un superacumulador de Kulisch de `4,352` bits (`verify_and_reconcile_kulisch`) antes de confirmar una raíz Merkle `SHA-256` en `JouleDB`, preservando la exactitud asociativa a través de libros mayores heterogéneos de `TI INA238` (`measured_j`) y `RAPL`/`AMU` (`reported_j`) sin sumar jamás clases distintas de telemetría.

---

<div id="7-falsification-criteria-and-open-engineering-boundaries" class="anchor-alias" aria-hidden="true"></div>

## 7. Criterios de falsación y fronteras abiertas de ingeniería

Cada afirmación arquitectónica se empareja con una prueba concreta de refutación (`SLS-F1` a `SLS-F6`) y límites abiertos explícitos:

| ID de falsador | Afirmación sometida a prueba | Condición concreta de refutación | Estado empírico actual y frontera abierta |
|---|---|---|---|
| **`SLS-F1`** · *Compuerta de alineación e integridad de copia cero* | `ZeroCopyBlock64View::bind` enlaza segmentos `WAIOS-SLS-ZC1` en `< 10 ns` con `0` reservas de montículo y rechaza extensiones corruptas o desalineadas | Cualquier puntero desalineado, segmento truncado, cabecera `joule.shape` `I16` manipulada o discordancia de `BLAKE3` logra enlazarse o provoca comportamiento indefinido | Cotas de segmento verificadas con `#![forbid(unsafe_code)]` + comprobación `BLAKE3` (`2.92-5.07 ns` de enlace en caliente tras la verificación inicial del sello; el barrido criptográfico en frío escala como $O(|E|)$ en el primer fallo de página) |
| **`SLS-F2`** · *Frontera de compatibilidad con `POSIX` heredado* | Los compiladores y herramientas `POSIX` existentes no adaptados (`git`, `clang`, `rustc`) siguen esperando archivos de flujos de bytes | Ejecutar cadenas de herramientas de desarrollo `POSIX` no adaptadas sin capa de compatibilidad falla cuando `VFS` está ausente | Gestionado explícitamente alojando el espacio de usuario heredado de `Linux` dentro de máquinas virtuales `seL4` de Etapa 2 (`3` `VM` aisladas en [`/papers/sel4-heterogeneous-hil-consensus/`](/papers/sel4-heterogeneous-hil-consensus/)) mientras los agentes nativos emplean `WAIOS-SLS-ZC1` |
| **`SLS-F3`** · *Solidez de las reservas prospectivas `Cinder`* | `CinderReserveBank` (`I8`/`I9`) impide que cualquier agente hijo supere su tope delegado de microjulios y conserva `I1` con exactitud tras la revocación | Cualquier subdivisión concurrente, subdesbordamiento o revocación del `CDT` filtra o contabiliza dos veces `>= 1 µJ`, o permite la ejecución más allá del paso `25 / 25` | Verificado en pruebas de propiedades en Rust y demostraciones sin axioma de elección en `Lean 4.36.0` (`0` `sorry`); la latencia física de interrupción en hardware añade un deslizamiento acotado de instrucciones tras el umbral (`~1-5 µs`) descontado contra una reserva de guarda |
| **`SLS-F4`** · *Exhaustividad de enrutamiento de `PreClassifier`* | La cascada de `0 pJ` `PreClassifier -> Tier-A -> Tier-B` preserva la precisión semántica de la tarea reduciendo los julios en `8.90×-17.09×` | Formulaciones adversarias ambiguas en lenguaje natural quedan falsamente atrapadas en `PreClassifier` o `Tier-A` en lugar de escalar a `Tier-B` | La abstención por umbral de confianza escala las entradas inciertas a `Tier-B`; calibrar los umbrales de abstención en diálogos abiertos multiturno sigue siendo una frontera activa de evaluación |
| **`SLS-F5`** · *Techo de recuento de líneas de la `TCB` (`I11`)* | Incorporar contención neuronal, `SLS`, `JOUARENA` y libros mayores de Kulisch jamás empuja `joule-os-kernel` por encima de `50,000` `LoC` | Cualquier confirmación de funcionalidades eleva `joule-os-kernel` en Ring 0 por encima de `50,000` `LoC` o introduce código `unsafe` en los crates `waios-*` de Ring 3 | Superan `15 / 15` compuertas de CI de `joule-os-tcb` con `28,001` `LoC` (`x86_64`) y `36,828` `LoC` (`Fairphone 6`), con `+0` líneas añadidas en Ring 0 |
| **`SLS-F6`** · *Coordinación de transacciones no monótonas* | La convergencia `JoinSemilattice` `CALM` (`0` barreras) se aplica estrictamente a actualizaciones monótonas de estado | Aplicar directamente difusión `CALM` sin barreras a operaciones no monótonas (como decrementos exclusivos de inventario o revocación de claves) provoca anomalías de cerebro dividido | Impuesto por el teorema `CALM` [17]: el estado monótono de telemetría y enrutamiento usa semirretículos de `0` barreras (`250 / 250` convergidos), mientras que las promociones o reversiones no monótonas de ranuras avanzan una barrera explícita de época (`tx_epoch`) |

---

<div id="references" class="anchor-alias" aria-hidden="true"></div>

## Referencias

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
