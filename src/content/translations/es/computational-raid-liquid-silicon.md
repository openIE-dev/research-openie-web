---
title: "RAID computacional para Silicio Líquido: creación de bandas en entornos aislados por capacidades, quórums escalonados, álgebra lineal codificada y selección termodinámica de esquemas en hardware heterogéneo"
deck: "Sustitución de la replicación estática quíntuple y la adquisición guiada por teraoperaciones por segundo (TOPS) pico mediante una disciplina algebraica y termodinámica de Matriz Redundante de Discos Independientes (RAID) Computacional para computadoras heterogéneas en propiedad: unificando entornos aislados por capacidades, ejecución en vivo exacta bit a bit entre tres fabricantes sobre Apple Arm de 64 bits (ARM64), Advanced Micro Devices (AMD) Zen 5 e Intel x86_64, quórums bizantinos escalonados, multiplicación matricial codificada de Reed-Solomon y Lagrange, verificación Freivalds poscompromiso con semilla secreta y creación de bandas por programación lineal sujeta a plazos."
source: computational-raid-liquid-silicon
lang: es
complete: true
---

<div id="computational-raid-for-liquid-silicon-capability-sandboxed-striping-escalating-quorums-coded-linear-algebra-and-thermodynamic-scheme-selection-across-heterogeneous-hardware" class="anchor-alias" aria-hidden="true"></div>

*{{revision}}. Estudios complementarios de la línea Líquida: [Lenguaje Líquido (Estudio #36)](/papers/liquid-language/) · [Arquitectura del Canal Sensorial (Estudio #37)](/papers/sensory-channel-collapse-bci-intent/) · [Del silicio virtual al Silicio Líquido](/papers/liquid-silicon/). Recibos reproducibles: [/data/liquid-raid/manifest.json](/data/liquid-raid/manifest.json).*

<ul id="terms" class="sr-only" aria-label="Acrónimos y abreviaturas definidos">
  <li>ABI: Interfaz binaria de aplicación (Application Binary Interface)</li>
  <li>ABFT: Tolerancia a fallos basada en algoritmos (Algorithm-Based Fault Tolerance)</li>
  <li>AI: Inteligencia artificial</li>
  <li>ALU: Unidad aritmético-lógica</li>
  <li>AMD: Advanced Micro Devices</li>
  <li>AMU: Contador de energía Apple Activity Monitor Unit</li>
  <li>ANE: Apple Neural Engine</li>
  <li>API: Interfaz de programación de aplicaciones</li>
  <li>APU: Unidad de procesamiento acelerado (Accelerated Processing Unit)</li>
  <li>ARM64: Arquitectura del conjunto de instrucciones Arm de 64 bits</li>
  <li>ASIC: Circuito integrado de aplicación específica</li>
  <li>ASPLOS: Architectural Support for Programming Languages and Operating Systems</li>
  <li>AST: Árbol de sintaxis abstracta</li>
  <li>AVX: Advanced Vector Extensions</li>
  <li>AVX2: Advanced Vector Extensions 2</li>
  <li>BCI: Interfaz cerebro-computadora</li>
  <li>BF16: Representación Brain Floating Point de 16 bits</li>
  <li>BFT: Tolerancia a fallos bizantinos (Byzantine Fault Tolerance)</li>
  <li>BLAKE3: Función criptográfica de resumen en árbol de 256 bits</li>
  <li>BOINC: Berkeley Open Infrastructure for Network Computing</li>
  <li>BOS: Token de inicio de secuencia (Beginning-of-Sequence)</li>
  <li>BPE: Codificación por pares de bytes (Byte Pair Encoding)</li>
  <li>CALM: Consistencia como monotonicidad lógica (Consistency As Logical Monotonicity)</li>
  <li>CAP: Descriptor de capacidad</li>
  <li>CapDL: Lenguaje de distribución de capacidades de seL4 (Capability Distribution Language)</li>
  <li>CAS: Almacenamiento direccionado por contenido (Content-Addressed Storage)</li>
  <li>CC: Coherente en caché (Cache-Coherent)</li>
  <li>ccNUMA: Acceso no uniforme a memoria con coherencia de caché</li>
  <li>CEGIS: Síntesis inductiva guiada por contraejemplos (Counterexample-Guided Inductive Synthesis)</li>
  <li>CENTAUR: Acelerador ultraeficiente de cómputo en memoria de precisión mixta presentado en IEEE A-SSCC 2025</li>
  <li>CIM: Cómputo en memoria (Compute-In-Memory)</li>
  <li>CLI: Interfaz de línea de comandos</li>
  <li>CMOS: Semiconductor complementario de óxido metálico</li>
  <li>CODATA: Comité de Datos del Consejo Científico Internacional</li>
  <li>CPU: Unidad central de procesamiento</li>
  <li>CRAID: Prefijo de la familia de falsadores de RAID Computacional</li>
  <li>CSPRNG: Generador criptográficamente seguro de números pseudoaleatorios</li>
  <li>CXL: Compute Express Link</li>
  <li>DAC: Design Automation Conference</li>
  <li>DC: Corriente continua (Direct Current)</li>
  <li>DISC: International Symposium on Distributed Computing</li>
  <li>DMA: Acceso directo a memoria (Direct Memory Access)</li>
  <li>DRAM: Memoria dinámica de acceso aleatorio</li>
  <li>DSA: DeepSeek Sparse Attention</li>
  <li>DSM: Memoria compartida distribuida (Distributed Shared Memory)</li>
  <li>ECC: Memoria con código corrector de errores (Error-Correcting Code)</li>
  <li>EPFL: École Polytechnique Fédérale de Lausanne</li>
  <li>ETH: Eidgenössische Technische Hochschule Zürich</li>
  <li>FHE: Cifrado totalmente homomórfico (Fully Homomorphic Encryption)</li>
  <li>FLOPS: Operaciones en coma flotante por segundo</li>
  <li>FMA: Multiplicación-acumulación fusionada (Fused Multiply-Add)</li>
  <li>FP16: Coma flotante IEEE-754 de 16 bits</li>
  <li>FP32: Coma flotante IEEE-754 de 32 bits</li>
  <li>FPGA: Matriz de puertas programables en campo</li>
  <li>FTO: Frontera de libertad de operación (Freedom-to-Operate) frente a patentes y estado de la técnica</li>
  <li>FUSE: Sistema de archivos en espacio de usuario (Filesystem in Userspace)</li>
  <li>GB: Gigabyte</li>
  <li>GDSII: Formato de fotomáscara de oblea Graphic Data System II</li>
  <li>GEMM: Multiplicación general de matrices (General Matrix Multiplication)</li>
  <li>GF: Cuerpo de Galois (cuerpo finito primo)</li>
  <li>GGUF: Contenedor cuantizado de modelos GPT-Generated Unified Format</li>
  <li>GPU: Unidad de procesamiento gráfico</li>
  <li>HBM: Memoria de alto ancho de banda (High Bandwidth Memory)</li>
  <li>HBM2: Memoria de alto ancho de banda de segunda generación</li>
  <li>HBM2e: Memoria extendida de alto ancho de banda de segunda generación</li>
  <li>HC1: Procesador de inferencia Llama cableado en ROM de máscara de Taalas</li>
  <li>HPC: Computación de alto rendimiento (High-Performance Computing)</li>
  <li>HTML: Lenguaje de marcado de hipertexto</li>
  <li>HTP: Procesador tensorial Qualcomm Hexagon (Hexagon Tensor Processor)</li>
  <li>HTTP: Protocolo de transferencia de hipertexto</li>
  <li>HVX: Qualcomm Hexagon Vector Extensions</li>
  <li>IEEE: Instituto de Ingenieros Eléctricos y Electrónicos</li>
  <li>INA238: Monitor digital de potencia de precisión de Texas Instruments</li>
  <li>IO: Entrada/Salida (Input/Output)</li>
  <li>IOKit: Marco de controladores de dispositivos del núcleo de macOS</li>
  <li>IP: Protocolo de Internet</li>
  <li>IPC: Comunicación entre procesos (Inter-Process Communication)</li>
  <li>ISA: Arquitectura del conjunto de instrucciones</li>
  <li>JSON: JavaScript Object Notation</li>
  <li>KB: Kilobyte</li>
  <li>KLU: Solucionador directo disperso de circuitos Clark Kent LU</li>
  <li>KV: Caché de atención clave-valor (Key-Value)</li>
  <li>LAN: Red de área local</li>
  <li>LCC: Cómputo codificado de Lagrange (Lagrange Coded Computing)</li>
  <li>LIQB1: Formato binario de transmisión de 64 bytes de Lenguaje Líquido versión 1</li>
  <li>LLM: Modelo de lenguaje de gran escala</li>
  <li>LP: Programación lineal (Linear Programming)</li>
  <li>LRAT: Formato de prueba Linear Resolution Asymmetric Tautology</li>
  <li>LUT: Tabla de búsqueda</li>
  <li>LUT4: Tabla de búsqueda de cuatro bits</li>
  <li>M3U: Apple M3 Ultra</li>
  <li>MAC: Operación de multiplicación-acumulación</li>
  <li>MB: Megabyte</li>
  <li>MCP: Model Context Protocol</li>
  <li>MDS: Código algebraico separable de distancia máxima (Maximum Distance Separable)</li>
  <li>MEEK: Verificador de ejecución heterogéneo a nivel de núcleo presentado en DAC 2025</li>
  <li>MICRO: IEEE/ACM International Symposium on Microarchitecture</li>
  <li>MLX: Marco de matrices y aprendizaje automático para Apple Silicon</li>
  <li>MMIO: Entrada/Salida mapeada en memoria</li>
  <li>MOESI: Protocolo de coherencia de caché Modified-Owned-Exclusive-Shared-Invalid</li>
  <li>MOSFET: Transistor de efecto de campo metal-óxido-semiconductor</li>
  <li>MOSIX: Multicomputer Operating System for UNIX</li>
  <li>MT: Multihilo (Multi-Thread)</li>
  <li>NEON: Extensión de arquitectura Arm Advanced SIMD</li>
  <li>NPU: Unidad de procesamiento neuronal</li>
  <li>NUMA: Acceso no uniforme a memoria</li>
  <li>NVIDIA: Proveedor de computación acelerada NVIDIA Corporation</li>
  <li>OOM: Condición de aborto por falta de memoria (Out-of-Memory)</li>
  <li>OS: Sistema operativo</li>
  <li>OSDI: USENIX Symposium on Operating Systems Design and Implementation</li>
  <li>OSS: Software de código abierto (Open-Source Software)</li>
  <li>PASS: Verificación de falsador prerregistrado superada</li>
  <li>PD: Dominio de protección de seL4 (Protection Domain)</li>
  <li>PID: Identificador de proceso</li>
  <li>PMIC: Circuito integrado de gestión de potencia</li>
  <li>POSIX: Interfaz portátil de sistema operativo</li>
  <li>QCM6490: Sistema en chip industrial Qualcomm Dragonwing</li>
  <li>QF: Libre de cuantificadores (Quantifier-Free)</li>
  <li>QNN: SDK Qualcomm Neural Network</li>
  <li>QUIC: Protocolo de transporte cifrado multiplexado basado en UDP</li>
  <li>RAID: Matriz redundante de discos independientes (generalizada aquí a RAID Computacional)</li>
  <li>RAIS: Matriz redundante de servidores independientes (arquitectura de conmutación por error de almacenamiento/servidor)</li>
  <li>RAM: Memoria de acceso aleatorio</li>
  <li>RAPL: Contador de energía en hardware Running Average Power Limit</li>
  <li>RDMA: Acceso directo a memoria remota (Remote Direct Memory Access)</li>
  <li>RISC: Computadora con conjunto reducido de instrucciones</li>
  <li>RMS: Raíz cuadrática media (Root Mean Square)</li>
  <li>ROM: Memoria de solo lectura</li>
  <li>RPC: Llamada a procedimiento remoto</li>
  <li>RRNS: Sistema redundante de numeración por residuos (Redundant Residue Number System)</li>
  <li>RUP: Propagación unitaria inversa (Reverse Unit Propagation)</li>
  <li>RV32G: Conjunto de instrucciones RISC-V de propósito general de 32 bits</li>
  <li>SAT: Satisfacibilidad booleana</li>
  <li>SC26: International Conference for High Performance Computing, Networking, Storage, and Analysis 2026</li>
  <li>SDC: Corrupción silenciosa de datos (Silent Data Corruption)</li>
  <li>SGI: Silicon Graphics, Inc.</li>
  <li>SHA: Algoritmo de resumen seguro</li>
  <li>SHM: Memoria compartida (Shared Memory)</li>
  <li>SIGBUS: Señal POSIX de fallo de protección por error de bus</li>
  <li>SIGSEGV: Señal POSIX de fallo por violación de segmento</li>
  <li>SIMD: Una sola instrucción, múltiples datos</li>
  <li>SLA: Acuerdo de nivel de servicio (Service-Level Agreement)</li>
  <li>SLS: Almacén de nivel único (Single-Level Store)</li>
  <li>SNN: Red neuronal de impulsos (Spiking Neural Network)</li>
  <li>SNR: Relación señal-ruido</li>
  <li>SPEF: Standard Parasitic Exchange Format</li>
  <li>SPICE: Simulation Program with Integrated Circuit Emphasis</li>
  <li>SRAM: Memoria estática de acceso aleatorio</li>
  <li>SSCC: IEEE Asian Solid-State Circuits Conference (A-SSCC)</li>
  <li>SSH: Protocolo Secure Shell</li>
  <li>SSI: Imagen única de sistema (Single System Image)</li>
  <li>SWIM: Protocolo escalable débilmente consistente de pertenencia a grupos de procesos por difusión</li>
  <li>TB: Terabyte</li>
  <li>TB4: Interconexión Thunderbolt 4</li>
  <li>TB5: Interconexión Thunderbolt 5 (80/120 Gbps)</li>
  <li>TCP: Protocolo de control de transmisión</li>
  <li>TDP: Potencia de diseño térmico (Thermal Design Power)</li>
  <li>TFLOPS: Teraoperaciones en coma flotante por segundo</li>
  <li>TI: Texas Instruments</li>
  <li>TOPS: Teraoperaciones por segundo</li>
  <li>UC: Universidad de California</li>
  <li>UCB: Base Universal de Codificación</li>
  <li>UIUC: Universidad de Illinois en Urbana-Champaign</li>
  <li>ULP: Unidad en la última posición (Unit in the Last Place)</li>
  <li>UMA: Arquitectura de memoria unificada (Unified Memory Architecture)</li>
  <li>UN: Naciones Unidas</li>
  <li>UNIX: Linaje del sistema operativo multiusuario de Bell Labs</li>
  <li>USB: Bus serie universal</li>
  <li>USB4: Bus serie universal de cuarta generación</li>
  <li>UTC: Tiempo universal coordinado</li>
  <li>VFS: Sistema de archivos virtual</li>
  <li>VM: Máquina virtual</li>
  <li>WAI: Interfaz Mundo-Agente (World-Agent Interface)</li>
  <li>WAI2: Interfaz Mundo-Agente versión 2</li>
  <li>WAIOS: Sustrato operativo invariante al hardware</li>
  <li>WAN: Red de área amplia</li>
  <li>WASI: Interfaz de sistema WebAssembly (WebAssembly System Interface)</li>
  <li>WASM: WebAssembly</li>
  <li>WGSL: WebGPU Shading Language</li>
  <li>WLIQKV01: Cabecera mágica de trama binaria desagregada entera de caché KV</li>
  <li>WPP: World Population Prospects</li>
  <li>XNU: Núcleo híbrido de macOS</li>
  <li>ZC1: Formato de extensión de copia cero versión 1</li>
</ul>

<p class="font-mono text-xs text-brand-slate mb-6">
  Ediciones impresas de archivo: <a href="/pdfs/computational-raid-liquid-silicon.pdf">HTML a PDF</a> · <a href="/pdfs/latex/computational-raid-liquid-silicon.pdf">PDF LaTeX maquetado</a> (<a href="/pdfs/latex/computational-raid-liquid-silicon.tex">.tex</a>) · <a href="/tutorials/?lab=lab-25-ucb-v2-3-sensory-bci-raid-h66">Laboratorio guiado #25</a> · <a href="/replication/#ucb-v2-3-sensory-bci-computational-raid-h66">Kit de replicación #27</a> · Recibo ejecutable del crate <code>#![no_std]</code> <code>UCB v2.3.0 (@ 3514d91)</code>: <a href="/data/computational-raid-conformance.json">/data/computational-raid-conformance.json</a> (<code>6,203 B</code>, <code>SHA-256 766253fe...</code>, <code>BLAKE3 b8664825...</code>) · Recibos deterministas y en vivo entre fabricantes (<code>9 / 9</code> archivos, verificados con SHA-256 mediante <code>--verify-replay</code>): <a href="/data/liquid-raid/manifest.json">/data/liquid-raid/manifest.json</a> (<code>sha256: 5f6b929907099915...</code>) · Resúmenes en vivo de 3 fabricantes: <a href="/data/liquid-raid/live-cross-vendor-digests.json">/data/liquid-raid/live-cross-vendor-digests.json</a>
</p>

> **Principio rector: el acceso al cómputo es el producto. Un foso defensivo no lo es.** En una población mundial estimada en **`8.301 mil millones`** de personas a mediados de 2026 (`UN WPP 2024`), miles de millones de portátiles, equipos de escritorio, estaciones de trabajo y módulos de borde capaces permanecen inactivos o encerrados tras silos de software de un solo fabricante mientras los centros de datos centralizados racionan la inferencia de frontera detrás de cuellos de botella de suministro de hardware y especialización de `2.5 kW` por servidor. Open Interface Engineering construye **RAID Computacional** para que el metal en propiedad permanezca incondicionalmente en manos de su propietario, los entornos aislados por capacidades con denegación por defecto (dominios de protección `seL4` y cápsulas `WASI`) sirvan como única unidad de planificación en lugar del acceso root al anfitrión, y la ejecución tolerante a fallos entre fabricantes rivales de chips cueste entre **`1.006×` y `1.503×`** la energía de una sola ejecución allí donde aplican la verificación algebraica o la paridad, en lugar de **`5.000×`** por replicación bizantina de fuerza bruta.

---

<div id="abstract" class="anchor-alias" aria-hidden="true"></div>

## Resumen

Combinar computadoras heterogéneas en un conjunto fiable y de alto caudal ha fracasado repetidamente en dos extremos opuestos: los núcleos transparentes de Imagen Única de Sistema (`SSI`) colapsan cuando fallos de página de grano fino o activaciones sistólicas cruzan interconexiones de área local entre `250×` y `14,124×` más lentas que las pistas dentro del encapsulado, mientras que la tolerancia a fallos bizantinos (`BFT`) ingenua multiplica la energía de cómputo por `2f + 1` (`5.0×` en $f = 2$) y se rompe por completo bajo una deriva de coma flotante entre fabricantes de `1-4 ULP`. En sentido inverso, la externalización criptográfica (`FHE` y `zkML`) infla la energía del probador entre **$10^3\times$ y $10^5\times$**, dejando el cómputo privado cotidiano fuera de alcance económico.

Este estudio formaliza y valida empíricamente **RAID Computacional para Silicio Líquido**: una disciplina en entornos aislados por capacidades que proyecta los conceptos clásicos de redundancia de matrices de almacenamiento (`RAID 0`, `RAID 1`, `RAID 5`, `RAID 6`, `Scrub` en segundo plano y conmutación `Hot Spare`) sobre morfismos computacionales en anillos enteros exactos ($H_{\text{proc}} = 0$). Sustituyendo aproximaciones sintéticas `TDP × utilization` (actualización de telemetría de `Phase 0`) y cadenas de prueba estáticas (`"mill-core-step-canonical"`) por **ejecución en vivo sobre hardware multifabricante (`Phase 1`)** a través de tres arquitecturas físicas de silicio: **`Apple M3 Ultra`** (`arm64` macOS, `IOReport` sin privilegios root mediante `macmon pipe`), **`AMD Ryzen AI Max+ 395`** (`x86_64` Linux, `RAPL` `energy_uj` + hwmon `amdgpu`) e **`Intel Core i9-13900H`** (`x86_64` Linux, `RAPL` `energy_uj`), las cinco cargas evaluadas (`W1` mariposas pitagóricas de Givens canónica `(3,4,5)` y sostenida de `8` ternas, `W2` `GEMM` `int8`/ternario `512×512`, `W3` `GEMM` teselado a escala `4096` y `W4` decodificación autorregresiva de `64` tokens) emiten **resúmenes `SHA-256` y `BLAKE3` 100% idénticos** en los tres fabricantes de chips al tiempo que invierten el ganador energético entre **`4.4×` y `6.0×`** según la forma de la carga de trabajo. A lo largo de **`10,000` ensayos deterministas con inyección de fallos por hipótesis (`H0` a `H4` más Control Negativo)**, los quórums escalonados `Compare-3 -> 3-of-5` (`H0`) reducen la energía de `Always-5` en **`39.90%` homogéneo / `72.89%` ordenado por julios** (`0 / 10,000` fallos no detectados); el `GEMM` codificado Reed-Solomon `MDS` (`H1`) se ejecuta al **`0.301×` ($K=8, N=12$) y `0.400×` ($K=4, N=8$)** de la energía del espejo quíntuple (`0 / 10,000` corrupciones bizantinas o por borrado omitidas); las comprobaciones Freivalds poscompromiso con semilla secreta (`H2`) atrapan **`10,000 / 10,000` (`100%`)** matrices falsificadas en el espacio nulo que engañan al `ABFT` de vector fijo de Huang-Abraham (`100%` de falsas aceptaciones) a **`1.0057×`** ($n = 4096$) de la energía de ejecución única; la creación de bandas `LP` dimensionada por capacidades (`H3`) explica la caída de `mac-ssi` de `40 -> 22 tok/s` en `3` nodos bajo capacidad holgada y ahorra **`45.02%` de energía (`2.53×` menor tiempo total)** frente al reparto equitativo bajo plazos estrictos; los choques de `1.5×` en un solo chip (`H4`) obedecen la cota exacta del grupo $1 + 0.5/N$ (**`+10.00%` en $N = 5$** frente a `+50.0%` en chip único, `100%` de invarianza de resúmenes); y un compilador ordenado de políticas de `7` pasos enruta **`10,000 / 10,000`** núcleos ramificados de análisis sintáctico y confirmación estrictamente hacia `parity_eligible = false`.

| Etiqueta | Alcance epistémico y de telemetría (`measured_j ⊥ reported_j ⊥ est_j ⊥ unmetered`) |
| :--- | :--- |
| **Medido (Flota en vivo)** | Ejecuciones reproducibles de Open Interface Engineering con resúmenes criptográficos (`SHA-256` + `BLAKE3`). La telemetría de hardware de este estudio pertenece estrictamente a `reported_j` (`IOReport` sin root en `macOS` mediante `macmon pipe` en `Apple M3 Ultra`; `powercap` `intel-rapl:0/energy_uj` y hwmon `amdgpu` en `Linux` sobre `AMD Zen 5` e `Intel Core i9-13900H`), sin sumarse ni mezclarse jamás con `measured_j` de derivación externa DC (`TI INA238` en `Jetson Thor`), `est_j` de modelos `SPICE` ni reproducciones de software `unmetered`. |
| **Literatura / Reportado** | Mediciones revisadas por pares de sistemas, tolerancia a fallos o circuitos reportadas por autores externos en sus propios bancos de pruebas (`uBFT`, `Chop Chop`, `Contagion`, `HeteroMosaic`, `ParaVerser`, `MEEK`, `CENTAUR`, `Occamy`). |
| **Reportado por la empresa** | Especificaciones de silicio, precios o envolventes de bastidor divulgados por fabricantes (`Apple`, `AMD` / `Taalas`, `Marvell` / `Penguin Solutions`), señalando explícitamente afirmaciones informales no verificadas cuando las divulgaciones primarias las omiten. |
| **Proyección** | Cotas analíticas de escalado condicionadas a parámetros declarados (como la mejora generacional de `Apple M6` o los denominadores demográficos de mediados de 2026 en `UN WPP 2024`). |

---

<div id="1-ownership-capability-boundaries-and-forty-years-of-single-system-image-lessons" class="anchor-alias" aria-hidden="true"></div>

## 1. Propiedad, fronteras de capacidades y cuarenta años de lecciones en imagen única de sistema

<div id="11-why-compute-access-beats-artificial-moatsand-how-private-data-changes-the-cost-equation" class="anchor-alias" aria-hidden="true"></div>

### 1.1 Por qué el acceso al cómputo supera a los fosos artificiales, y cómo los datos privados cambian la ecuación de costos

Tratar la orquestación de cómputo como una capa propietaria de extracción de rentas repite el error central del cautiverio en la nube: los usuarios ceden la custodia tanto de su hardware como de su contexto privado para volver a alquilar puntos finales por lotes. Bajo la arquitectura de Silicio Líquido, **el acceso al cómputo es el producto y un foso defensivo no lo es**:

1. **El metal en propiedad permanece bajo soberanía local de su dueño.** La participación en un grupo doméstico, de laboratorio, empresarial o cívico jamás transfiere credenciales root ni visibilidad ambiental del sistema de archivos `POSIX`. Todo participante conserva revocación unilateral instantánea (`revoke_cdt_and_zeroize`).
2. **Los entornos aislados por capacidades con denegación por defecto constituyen la única unidad de planificación.** El trabajo llega únicamente como morfismos acotados `LIQB1` de `64` bytes ([`/papers/liquid-language/`](/papers/liquid-language/)) o `WAIOS-SLS-ZC1` ([`/papers/liquid-silicon/`](/papers/liquid-silicon/)) que se ejecutan dentro de dominios de protección `seL4` (`perms = "r"` sobre extensiones de entrada, cero sockets de red ambientales) o cápsulas deterministas `wasm32-wasip1`.
3. **Termodinámica transparente de los datos privados (impuesto criptográfico de `10^3×-10^5×` frente a verificación local primero a `~1.01×`).** Cuando las entradas son públicas o compartidas dentro de la flota local de confianza del propietario (como los equipos Mac y estaciones Linux de un estudio), el trabajo se fragmenta libremente entre nodos mediante paridad `MDS` o quórums escalonados. Cuando las entradas contienen estado personal sensible, clínico o sensorial `BCI` ([`/papers/sensory-channel-collapse-bci-intent/`](/papers/sensory-channel-collapse-bci-intent/)), externalizar fragmentos en claro a nodos externos no confiables filtra texto plano, mientras que envolver un `GEMM` denso dentro de Cifrado Totalmente Homomórfico (`FHE`) o pruebas de aprendizaje automático de conocimiento cero (`zkML`) infla la energía y la latencia entre **$10^3\times$ y $10^5\times$** [1]. RAID Computacional enuncia esta frontera con total claridad en lugar de ocultarla: las cargas privadas permanecen en el metal controlado por su propietario (usando pesos públicos o Mill Cores públicos obtenidos por `CAS`) y se apoyan en verificación local Freivalds de `~1.01×` o aislamiento por capacidades en enclave confiable en lugar de quemar `10,000×` julios de probador en pares no confiables.

<div id="12-historical-audit-nine-single-system-image-ssi-and-pool-architectures-19852026" class="anchor-alias" aria-hidden="true"></div>

### 1.2 Auditoría histórica: nueve arquitecturas de imagen única de sistema (`SSI`) y agrupación (`1985-2026`)

Antes de diseñar un grupo de cómputo distribuido, es preciso afrontar con honestidad cincuenta años de historia de los sistemas operativos. Todo sistema que intentó hacer fingir a computadoras separadas que compartían RAM uniforme a escala de nanosegundos sobre cables convencionales chocó contra el mismo muro físico; todo sistema que perduró respetó fronteras explícitas de acoplamiento:

| Sistema y época | Mecanismo arquitectónico | Dónde tuvo éxito | Por qué se estancó o dónde reside su frontera física |
| :--- | :--- | :--- | :--- |
| **`MOSIX`** (`1985-2018`) [2] | Migración transparente de procesos UNIX/Linux a nivel de núcleo (`fork` + balanceo dinámico de carga) | Procesos por lotes intensivos en CPU de grano grueso migraban limpiamente en clústeres universitarios | Hilos con memoria compartida, regiones `mmap`, contextos GPU y sockets `IPC` activos anclaban los procesos a su nodo origen |
| **`Sprite`** (`UC Berkeley`, `1988`) [3] | Sistema de archivos en red compartido + desalojo/migración de procesos hacia estaciones de escritorio inactivas | Aprovechó ciclos ociosos de estaciones con caché remota rápida de archivos | Toda llamada al sistema remota se reenviaba a la estación de origen, creando cuellos de botella de coordinación bajo cargas intensivas en E/S |
| **`Amoeba`** (`1990`) [4] | Micronúcleo + objetos criptográficos de capacidad + grupo compartido de procesadores en bastidor | Seguridad limpia por capacidades (`port + rights + random check field`) y `RPC` rápido | Exigía abandonar aplicaciones `POSIX`; carecía de memoria de acelerador sin copia o codificación algebraica de fallos |
| **`Plan 9`** (`Bell Labs`, `1990-1995`) [5] | Espacios de nombres por proceso que montan servidores remotos de `CPU`, almacenamiento y dispositivos sobre `9P` | Perduró conceptualmente en los espacios de nombres de Linux y en `WASI` al mantener explícita la distribución | Nunca abordó el particionado subnúcleo de tensores, la planificación del conjunto de trabajo en GPU ni la verificación bizantina de silicio |
| **`Kerrighed` / `OpenSSI`** (`2001-2010`) [6] | Ilusión completa de un único núcleo Linux (`PID`s, `IPC`, `DSM` por fallos de página en software) | Ejecutó guiones multiproceso sin modificar como una sola máquina virtual | Colapsó bajo la rotación constante de parches profundos del núcleo Linux y el rebote de fallos de página de `4 KB` (`false sharing`) sobre Ethernet |
| **`SGI Altix`** (`NUMAlink`, `2003-2011`) | Tejido propietario en hardware `ccNUMA` coherente en caché a lo largo de cientos de zócalos | Cargas remotas de línea de caché por debajo del microsegundo para códigos `HPC` de memoria compartida | Costo extremo del tejido propietario y **cero contención de fallos**: un solo fallo irrecuperable de `ECC` o de núcleo abatía toda la `SSI` multibastidor |
| **`HTCondor`** (`1988-presente`) [7] | Emparejamiento de capacidades ClassAd + puntos de control y migración de trabajos completos en máquinas ociosas | `38` años de longevidad en producción en laboratorios nacionales sobre trabajos independientes de grano grueso | Planifica trabajos completos (`minutos-horas`), no inferencia interactiva subsegundo ni teselas matriciales codificadas |
| **`BOINC`** (`2004-presente`) [8] | Grupo voluntario planetario mediante replicación redundante multianfitrión (`Compare-2/3`) | Validó la agrupación de hardware doméstico no confiable en millones de anfitriones | Restringido a tareas masivamente paralelas; las discrepancias de flotantes IEEE-754 forzaron validadores difusos ad hoc (`homogeneous redundancy`) |
| **`mac-ssi`** (`OpenIE`, `2026`, `Medido`) | Despacho de procesos completos `ssi run`; planificador de fragmentos de conjunto de trabajo Metal `ssi serve` (`75%-93%` `RAM`); `DSM` `MOESI` `SIGBUS` `ssi-memory`; motor Metal de nodo único `g52` | Grupo de `4` Mac con `608 GB`; `120B-Q3` a **`40 tok/s` (`1` nodo `M3 Ultra`)** y `22 tok/s` (`3` nodos); `DSM` `MOESI` verificado en hardware a **`177 MB/s`**; velocidad de núcleo `DSA` `g52` en nodo único | Demostró empíricamente que fragmentar en `3` nodos un modelo de `66 GB` que cabe en `1` nodo pierde **`45%` de velocidad (`40 -> 22 tok/s`)**, y que `DSM` `TCP` a `177 MB/s` queda **`14,124×` por debajo** de `UltraFusion` a `2.5 TB/s` |

El veredicto histórico es inequívoco: **el motor Metal de nodo único `g52` de `mac-ssi` y la colocación de grano grueso `ssi run` triunfan exactamente por la misma razón física por la que triunfaron `Plan 9`, `HTCondor` y `BOINC`, mientras que el particionado ingenuo en tubería de 3 nodos de un modelo residente en 1 nodo pierde velocidad por la misma razón exacta por la que se estancó la `DSM` por fallos de página de `Kerrighed`.** La física de las interconexiones prohíbe tratar un cable de `10 GB/s` como silicio de `2,500 GB/s`.

---

<div id="2-computational-raid-matrix-granularity-boundaries-and-freedom-to-operate" class="anchor-alias" aria-hidden="true"></div>

## 2. Matriz de RAID computacional, fronteras de granularidad y libertad de operación

<div id="21-mapping-storage-raid-onto-exact-ring-computational-morphisms" class="anchor-alias" aria-hidden="true"></div>

### 2.1 Proyección del RAID de almacenamiento sobre morfismos computacionales en anillos exactos

El RAID clásico de almacenamiento (Patterson, Gibson y Katz, 1988 [9]) sustituyó costosos discos únicos de mainframe por matrices de unidades convencionales regidas por reglas explícitas de creación de bandas, espejado, paridad y barrido de verificación. Generalizar el RAID desde bloques pasivos de bytes hacia **morfismos computacionales** activos $y = F(x)$ exige un requisito fundacional establecido en Silicio Líquido ([`/papers/liquid-silicon/`](/papers/liquid-silicon/)): **anillos enteros o racionales exactos ($H_{\text{proc}} = 0$)** para que fabricantes independientes de silicio emitan salidas idénticas bit a bit ante entradas idénticas. Una vez que se cumple $H_{\text{proc}} = 0$, emergen seis niveles distintos de **RAID Computacional** (`Figura 1`):

| Nivel de RAID Computacional | Análogo de almacenamiento | Mecanismo de cómputo sobre morfismos $H_{\text{proc}} = 0$ | Tolerancia bizantina / a rezagados | Energía nominal de cómputo frente a `1×` ejecución única | Clase de núcleo elegible |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **`RAID 0`** · *Banda `LP` por capacidades* | Creación de bandas de bloques | Particionar teselas/lotes independientes $x_i$ vía programa lineal $\min \sum x_i (e_{\text{comp},i} + e_{\text{move},i})$ s.a. $x_i / r_i \le D$ | $f = 0$ (acelerador de plazos y desborde de memoria; combinar con `Scrub` o `RAID 5`) | `1.00×` local; `1.05×` bajo $D$ estricto (`45.0%` bajo reparto igual) | Teselas paralelas en datos, prellenado por lotes o modelos que superan el conjunto de trabajo de un anfitrión ($W_{\text{mem}} > M_1$) |
| **`RAID 1`** · *Quórum escalonado* | Espejado de discos | `Compare-3` entre 3 fabricantes distintos; escalar a `3-of-5` (`resolve_bft_quorum_5`) solo si discrepan los resúmenes | Repara $f = 2$ fallos bizantinos arbitrarios o en colusión (grupo `2f + 1 = 5`) | **`3.005×`** (recorte de `39.9%` homo / **`72.9%` hetero** frente a `5.0×` `Always-5`) | **Universal** para todo núcleo determinista, incluidos analizadores ramificados, compuertas `SAT`/`LRAT` y confirmaciones `seL4` |
| **`RAID 5`** · *Paridad codificada `MDS`* | Bandas de paridad simple/múltiple | Codificación sistemática por bloques de filas Reed-Solomon / Cauchy `MDS` $N = K + 2f$ sobre $\mathbb{F}_{2^{61}-1}$ [10, 11] + decodificación de Berlekamp-Welch [12] | Repara $f$ corrupciones bizantinas desconocidas **o** $2f$ borrados por rezagados en `0` reintentos | **`1.503×`** ($K=8,N=12$) a **`2.002×`** ($K=4,N=8$) en $f = 2$ | Operadores lineales y bilineales (`GEMM` `int8` / ternario, convoluciones, proyecciones `KV`; $\deg = 1$) |
| **`RAID 6`** · *`LCC` de Lagrange* | Paridad polinómica dual/generalizada | `Lagrange Coded Computing` [13] evaluando función polinómica de grado $\deg$ $F$ en $N \ge (K-1)\deg + S + 2A + 1$ puntos | Repara simultáneamente $A$ adversarios bizantinos **y** $S$ rezagados | **`2.750×`** en $K=4, \deg=2, A=2, S=0$ ($N = 11$) | Núcleos polinómicos de grado acotado ($\deg = 2$ norma cuadrática / formas bilineales; pasa a `RAID 1` en $\deg \ge 3$) |
| **`Scrub`** · *Freivalds con semilla secreta* | Barrido de medios en segundo plano | Un trabajador calcula $C = AB$; el verificador comprueba $A(Br^{(t)}) \equiv Cr^{(t)} \pmod{2^{61}-1}$ con $2f+1$ semillas secretas poscompromiso [14] | Detecta **cualquier** matriz falsificada con probabilidad $1 - (2^{61}-1)^{-(2f+1)}$, escalando si falla | **`1.0057×`** ($n = 4096$) a **`1.031×`** ($n = 512$) en $p_{\text{fault}} = 10^{-3}$ | Tareas asimétricas costosas en cómputo y baratas de verificar (`GEMM`, `SAT`->`LRAT`, verificación de testigos síntesis->`CEGIS`) |
| **`Hot Spare`** · *Reproducción `CAS` y escudo* | Reconstrucción en unidad de reserva | Extensiones `BLAKE3` direccionadas por contenido `WAIOS-SLS-ZC1` (`2.92 ns` de enlace) + sustitución heterogénea $1 + (\alpha - 1)/N$ | Conmutación instantánea sin estado entre nodos `ARM64` y `x86_64` | `0` cómputo en espera; escudo de varianza de flota `1 + 0.5/N` | Mill Cores sin estado o con punto de control, habilidades `SLS` solidificadas y cachés desagregadas `WLIQKV01` |

![Figura 1: Taxonomía de RAID Computacional, multiplicadores de energía y cuatro niveles de granularidad de ejecución](/figures/computational-raid/raid-compute-taxonomy-and-granularity.svg)

<div id="22-four-level-coupling-granularity-principle-instruction--kernel--function--program" class="anchor-alias" aria-hidden="true"></div>

### 2.2 Principio de granularidad de acoplamiento en cuatro niveles (`Instruction / Kernel / Function / Program`)

El que una primitiva de RAID Computacional gane o retroceda está gobernado por la razón entre trabajo aritmético y transferencia por interconexión a lo largo de cuatro granularidades físicas:

1. **Nivel 1: Instrucción / Línea de caché / `DSM` por fallos de página (`< 1 ns` de cómputo frente a `10-200 µs` de fallo en cable):** Un `Apple M3 Ultra` mueve datos a través de su interpositor en encapsulado `UltraFusion` a **`2,500 GB/s`** (`2.5 TB/s`). Un cable directo `Thunderbolt 5` (`TB5`) entrega `80 Gbps` (**`10 GB/s` por sentido**, un **precipicio de ancho de banda de `250×`**), `USB4` (`30 Gbps`) entrega **`3.75 GB/s`** (precipicio de `667×`), y la `DSM` de fallos de página `SIGBUS` `MOESI` de `mac-ssi` sobre `IP`/`TCP` alcanza **`177 MB/s`** (**`14,124×` por debajo de `UltraFusion`**). En consecuencia, la tolerancia a fallos a nivel de instrucción pertenece estrictamente al interior del dado mediante módulos `RRNS` de `6` canales $\{241, 247, 251, 253, 255, 256\}$ ([`/papers/liquid-silicon/`](/papers/liquid-silicon/)), jamás sobre sockets de red.
2. **Nivel 2: Núcleo de operador de grano grueso (tesela `GEMM` `n >= 4096` o capa con desborde de capacidad):** Un `GEMM` de $n \times n$ ejecuta $2n^3$ operaciones sobre $3n^2$ bytes (intensidad aritmética $O(n)$). Fragmentar a través de `TB5` o `USB4` pierde velocidad y energía siempre que el modelo ya quepa dentro del conjunto de trabajo GPU de un solo anfitrión (`mac-ssi` `120B-Q3` `40 -> 22 tok/s`), pero gana de manera decisiva cuando o bien **desborda la capacidad de memoria** ($W_{\text{mem}} > M_1$, como modelos de `400B-600B` repartidos en `608 GB`) o bien un **plazo estricto de latencia** ($D < W / r_1$) exige caudal paralelo de teselas combinado con `Scrub` (`Freivalds`) o `RAID 5` (paridad `MDS`).
3. **Nivel 3: Función de capacidad / Morfismo de habilidad (entorno aislado `LIQB1` / `WAIOS-SLS-ZC1`):** Los morfismos autocontenidos (`64 B` a `256 KB` de entrada, recibos `BLAKE3` de `32 B`) que se ejecutan en dominios de protección `seL4` o cápsulas `WASI` representan el **punto óptimo principal** para los quórums escalonados `RAID 1`, las continuaciones especulativas $K = 4$ y la reproducción entre `ISA` en `Hot Spare`.
4. **Nivel 4: Programa completo / Unidad de trabajo por lotes (`ssi run`, `HTCondor`, `BOINC`):** Cero barreras de red a mitad de ejecución; colocar el trabajo completo en el anfitrión inactivo de menor energía incurre en una sobrecarga de interconexión prácticamente nula.

<div id="23-freedom-to-operate-fto-boundary-storageserver-rais-vs-algebraic-coded-compute" class="anchor-alias" aria-hidden="true"></div>

### 2.3 Frontera de libertad de operación (`FTO`): `RAIS` de almacenamiento/servidor frente a cómputo algebraico codificado

Una demarcación técnica y jurídica nítida separa la redundancia de dispositivos de almacenamiento y servidores respecto del RAID Computacional algebraico:

- **Redundancia de dispositivos de almacenamiento y servidores virtuales (`RAIS`):** La patente concedida `US 12,710,880 B2` y su continuación `US 2026/0377069 A1`, asignadas a *Deeply Human Inc.* ("Redundant Array of Independent Servers"), abordan la distribución y reconstrucción de **bloques de datos almacenados, volúmenes de estado de servidores virtuales y bandas de paridad de controladores de almacenamiento** a través de dispositivos servidores conectados en red como sustituto de conmutación por error de hardware/almacenamiento frente al RAID a nivel de disco.
- **RAID Computacional algebraico sobre morfismos en anillos exactos:** Ninguna de las primitivas de este estudio divide en bandas volúmenes pasivos de disco ni imágenes de bloques de máquinas virtuales. Por el contrario, RAID Computacional descansa directamente sobre **ciencias de la computación matemáticas de dominio público con décadas de antigüedad**: verificación aleatoria de identidades polinómicas matriciales (`Freivalds`, `1979` [14]), interpolación polinómica en cuerpos finitos y decodificación por localizador de errores (`Reed & Solomon`, `1960` [10]; `Berlekamp & Welch`, `1986` [12]), `ABFT` por sumas de comprobación matriciales (`Huang & Abraham`, `1984` [15]), álgebra lineal distribuida codificada `MDS` (`Lee et al.`, `2018` [11]), `Lagrange Coded Computing` (`Yu et al.`, `2019` [13]) y micronúcleos de capacidades formalmente verificados (`seL4`, `Klein et al.`, `2009` [16]). Operar sobre morfismos sin estado acotados por capacidades con verificación de recibos `BLAKE3` y planificación energética de Landauer ocupa un dominio matemático ortogonal respaldado por el estado de la técnica anterior.

---

<div id="3-thermodynamic-selection-rule-crossover-inequalities-and-the-7-step-policy-compiler" class="anchor-alias" aria-hidden="true"></div>

## 3. Regla termodinámica de selección, desigualdades de cruce y el compilador de políticas de 7 pasos

<div id="31-landauer-multiple-objective-equations-12-and-three-exact-crossover-inequalities" class="anchor-alias" aria-hidden="true"></div>

### 3.1 Objetivo del múltiplo de Landauer (`Equations 1-2`) y tres desigualdades exactas de cruce

Para clasificar esquemas de tolerancia a fallos sin heurísticas arbitrarias, cada esquema candidato $s$ que satisface el contrato objetivo de fallos y rezagados $(f, S)$ y la frontera de confidencialidad $\mathcal{C}$ se valora mediante su **Múltiplo de Landauer** adimensional $\Lambda_s$ relativo al piso termodinámico de compromiso de bits `CODATA 2022` a temperatura ambiente (`300 K`, $k_B T_{\text{amb}} \ln 2 = 2.870979\text{ zJ/bit}$) [17]:

$$
\Lambda_s = \frac{E_s}{B \cdot k_B T_{\text{amb}} \ln 2} \tag{1}
$$

donde $B$ denota el número de bits útiles de salida confirmados al invocador y $E_s$ es la energía total esperada del esquema $s$ dentro de una única clase homogénea de telemetría (`measured_j`, `reported_j` o `est_j`). Entre los esquemas válidos $\mathcal{S}_{\text{valid}}(f, S, \mathcal{C})$ que cumplen el techo residual de fallos no detectados $\varepsilon_{\text{accept}}$ y el plazo de latencia $D$, el esquema óptimo $s^*$ resuelve:

$$
s^* = \arg\min_{s \in \mathcal{S}_{\text{valid}}(f, S, \mathcal{C})} \Lambda_s \quad \text{subject to} \quad P_{\text{undetected}}(s) \le \varepsilon_{\text{accept}}, \quad T_{\text{makespan}}(s) \le D \tag{2}
$$

Evaluar la Ecuación `(2)` produce **tres desigualdades de cruce en forma cerrada** (`/data/liquid-raid/policy-compiler-and-landauer.json`):

1. **Desigualdad 1: Verificar Primero (`Scrub`) domina a la Paridad Codificada (`RAID 5`) siempre que exista verificación asimétrica barata:**
   $$E_{\text{single}} + (2f + 1)E_{\text{verify}} + p_{\text{fault}} E_{\text{recover}} < \frac{K + 2f}{K} E_{\text{single}} + E_{\text{encode}} + p_{\text{fault}} E_{\text{decode}}$$
   Para un `GEMM` de $n \times n$ con $n = 4096$, $f = 2$ y $p_{\text{fault}} = 10^{-3}$, $(2f+1) = 5$ comprobaciones de Freivalds cuestan $\frac{15}{4096} E_{\text{single}} = 0.00366 E_{\text{single}}$ más $0.002 E_{\text{single}}$ de recuperación esperada = **`1.0057×`**, superando a `MDS` con $K = 8, N = 12$ (`1.503×`) en **`33.1%`** y al espejado estático quíntuple (`5.000×`) en **`79.89%`**.
2. **Desigualdad 2: La Paridad Codificada (`RAID 5` / `RAID 6` `LCC`) domina al Espejo Escalonado (`RAID 1`) cuando la verificación exige reevaluación y el grado polinómico $\deg$ es pequeño:**
   $$\frac{(K - 1)\deg + S + 2f + 1}{K} E_{\text{single}} + E_{\text{codec}} < \Bigl(3 + 2\bigl(1 - (1 - p_{\text{fault}})^3\bigr)\Bigr) E_{\text{single}}$$
   Cuando no existe un verificador subcúbico (por ejemplo, flujos matriz-vector o bloques polinómicos multicapa donde verificar la salida equivale a la evaluación completa), `MDS` lineal ($\deg = 1, S = 0, f = 2 \implies (K+4)/K = 1.50\times\text{-}2.00\times$) y `LCC` cuadrático ($\deg = 2, K = 4, f = 2 \implies 11/4 = 2.75\times$) superan a `Compare-3 -> 5` (`3.005×`), mientras que los polinomios cúbicos o superiores ($\deg \ge 3 \implies 14/4 = 3.50\times > 3.005\times$) y las ramas no polinómicas cruzan hacia el **Espejo Escalonado `RAID 1`**.
3. **Desigualdad 3: La creación de bandas `LP` por capacidades (`RAID 0`) se activa únicamente ante desborde de capacidad o plazos estrictos:**
   $$\text{Stripe to node } i > 1 \iff \bigl(W_{\text{mem}} > M_1\bigr) \;\lor\; \left(\frac{W}{r_1} > D\right), \quad x^* = \arg\min_{x \ge 0} \sum_{i=1}^{m} x_i (e_{\text{comp},i} + e_{\text{move},i}) \;\;\text{s.t.}\;\; \frac{x_i}{r_i} \le D,\; \sum_{i=1}^{m} x_i = W$$
   Dado que $\sum_i (x_i / W)(e_{\text{comp},i} + e_{\text{move},i}) \ge \min_i e_{\text{comp},i}$, dividir en bandas a través de enlaces remotos con $e_{\text{move},i} > 0$ **jamás** reduce la energía sin restricciones cuando el nodo $1$ ya posee el menor $e_{\text{comp},1}$ y cumple el plazo $D$.

<div id="32-seven-step-ordered-policy-compiler-contract---energy---latency---supply" class="anchor-alias" aria-hidden="true"></div>

### 3.2 Compilador ordenado de políticas de siete pasos (`Contract -> Energy -> Latency -> Supply`)

El entorno de ejecución compila cada descriptor de núcleo `.liq` o `WAIOS-SLS-ZC1` mediante una tubería lexicográfica determinista de `7` pasos que impone un orden estricto de prioridades (**`1. Contract & Capabilities -> 2. Energy -> 3. Latency -> 4. Supply`**):

1. **Paso 1 (`Compuerta de contrato / capacidades`):** Verificar cotas explícitas de recursos `seL4` `CapDL` o `WASI`; rechazar de inmediato toda autoridad ambiental `POSIX` (`admitted = false`).
2. **Paso 2 (`Compuerta de determinismo en anillo exacto`):** Comprobar $H_{\text{proc}} = 0$. Los núcleos en coma flotante con deriva de asociatividad `ULP` no pueden emplear votación exacta de resúmenes entre fabricantes y se fijan a ejecución en una sola arquitectura o cotas por intervalos ([`/papers/numeric-regime-reconciliation/`](/papers/numeric-regime-reconciliation/)).
3. **Paso 3 (`Compuerta de confidencialidad`):** Si las entradas portan etiquetas privadas o sensibles, prohibir el fragmentado externo no confiable; seleccionar `Scrub` local en metal propio (`~1.01×`) salvo autorización explícita de un presupuesto `FHE`/`zkML` ($10^3\text{-}10^5\times$).
4. **Paso 4 (`Compuerta de linealidad algebraica y elegibilidad de paridad`):** Inspeccionar la entropía de ramificación del AST y el grado polinómico. Cualquier rama dependiente de los datos (`if`, saturación, flujo de control por tabla de búsqueda, fusión de tokenizador, paso `SAT`/`LRAT`) fuerza **`parity_eligible = false`**, excluyendo `RAID 5` y `RAID 6` de manera incondicional.
5. **Paso 5 (`Minimización energética de Landauer`):** Entre todos los esquemas que superan los Pasos 1-4, elegir $s^*$ que minimice $\Lambda_s$ (`Scrub` $<$ `MDS` $<$ `deg-2 LCC` $<$ `Escalating Compare-3->5` $<$ `Static Always-5`).
6. **Paso 6 (`Creación de bandas LP por plazo`):** Resolver la Desigualdad 3 (`solve_capability_lp`), despertando nodos remotos estrictamente en orden ascendente de $e_{\text{comp},i} + e_{\text{move},i}$ solo hasta satisfacer $D$ y $M_i$.
7. **Paso 7 (`Diversidad multifabricante de suministro y reserva activa`):** Asignar fabricantes de silicio distintos (`Apple`, `AMD`, `Intel`, `NVIDIA`, `Qualcomm`) a ranuras independientes del quórum de modo que ninguna errata microarquitectónica correlacionada ni choque de suministro en un solo chip comprometa al grupo.

---

<div id="4-live-three-vendor-hardware-execution-phase-0-telemetry--phase-1-digests" class="anchor-alias" aria-hidden="true"></div>

## 4. Ejecución en vivo sobre hardware de tres fabricantes (telemetría de `Phase 0` y resúmenes de `Phase 1`)

<div id="41-replacing-tdp--utilization-phase-0-and-fixture-strings-phase-1-on-live-fleet-metal" class="anchor-alias" aria-hidden="true"></div>

### 4.1 Sustitución de `TDP × Utilization` (`Phase 0`) y cadenas de prueba (`Phase 1`) en metal real de la flota

Las estimaciones preliminares previas de clúster solían aproximar la energía mediante `TDP × utilization` y probaban combinadores independientes de quórum `#![no_std]` en `ucb-silicon` sobre cadenas deterministas de prueba (`"mill-core-step-canonical"`). Para cerrar ambas brechas simultáneamente:

- **`Phase 0` (Telemetría de contadores de hardware sin privilegios root):** En `macOS arm64`, nuestro arnés transmite cada `100 ms` telemetría de energía en hardware `IOReport` sin privilegios root mediante `macmon pipe` (`chip_power`, `cpu_power`, `gpu_power`, `sys_power` -> `reported_j`). En `Linux x86_64`, lee los contadores exactos de microjulios del encapsulado antes y después de la ejecución del núcleo desde `/sys/class/powercap/intel-rapl:0/energy_uj` junto con telemetría `amdgpu` cada `25 ms` en `/sys/class/hwmon/*/power1_average` (`reported_j`), limpiando todos los artefactos temporales de compilación en `/tmp` al finalizar.
- **`Phase 1` (Ejecución en vivo `W1`-`W4` y quórum en tres fabricantes):** El `2026-12-03 UTC`, núcleos enteros idénticos en C11 (`-O3`, `ARM64 NEON` nativo en `Apple clang 21.0.0` frente a `x86_64 AVX2` en `Ubuntu clang 21.1.8`) se ejecutaron en vivo por `SSH` en tres máquinas físicas de tres fabricantes rivales de silicio (`/data/liquid-raid/live-cross-vendor-digests.json`):
  1. **Fabricante 1 (`Apple`):** `Davids-Mac-Studio-M3-Ultra-256GB.local` (`Darwin 27.2.0 arm64`, **`Apple M3 Ultra`**, `256 GiB` `UMA`).
  2. **Fabricante 2 (`AMD`):** `framework-128gb-0001` (`Linux 7.0.0-44-generic x86_64`, **`AMD Ryzen AI Max+ 395 w/ Radeon 8060S`**, `128 GiB`).
  3. **Fabricante 3 (`Intel`):** `djc-asus-rog` (`Linux 7.0.0-43-generic x86_64`, **`13th Gen Intel Core i9-13900H`**).

| Carga de trabajo en vivo (`Phase 1`) | `Apple M3 Ultra` (`arm64` `IOReport` `reported_j`) | `AMD Ryzen AI Max+ 395` (`x86_64` `RAPL` `reported_j`) | `Intel Core i9-13900H` (`x86_64` `RAPL` `reported_j`) | `BLAKE3` y `SHA-256` idénticos en vivo en 3 fabricantes (`0` bits de deriva) |
| :--- | :--- | :--- | :--- | :--- |
| **`W1` Mariposa canónica `(3,4,5)`** (`dim = 4096`, `12` capas, `32 KB`) | **`0.027 ms`** (`0.0028 J` `reported_j`) | `0.095 ms` (`0.0888 J` `reported_j`) | `0.075 ms` (`0.1182 J` `reported_j`) | `BLAKE3`: `bd46d6925ab260c7...` · `SHA-256`: `e9a284015ea76a99...` (**3/3 + Python exacto**) |
| **`W1` Mariposa sostenida de `8` ternas** (`dim = 4096`, `25,000` pasadas encadenadas) | **`906.69 ms`** (**`99.31 J`**, `3.97 mJ/pass`) | `5,737.56 ms` (`331.15 J`, `13.25 mJ/pass`) | `5,509.07 ms` (`307.61 J`, `12.30 mJ/pass`) | `BLAKE3`: `8211a656f4e2e71d...` · `SHA-256`: `572ddcff86c5ac60...` (**3/3 exacto**) |
| **`W2` `Int8 × Ternary GEMM`** (`n = 512`, `160` pasadas, `1.05 MB`) | **`360.31 ms`** (**`37.65 J`**, **`0.235 J/GEMM`**) | `2,822.83 ms` (`224.79 J`, `1.405 J/GEMM`) | `3,092.31 ms` (`105.98 J`, `0.662 J/GEMM`) | `BLAKE3`: `b65079d3e187634f...` · `SHA-256`: `97727dd81e7eefdd...` (**3/3 exacto**) |
| **`W3` `Int8 × Ternary GEMM` teselado** (tesela `512 × 4096 × 4096`, `2` pasadas, `8.39 MB`) | **`391.41 ms`** (**`37.33 J`**, **`18.66 J/tile`**) | `2,129.22 ms` (`130.59 J`, `65.30 J/tile`) | `2,478.74 ms` (`109.73 J`, `54.86 J/tile`) | `BLAKE3`: `b607557df922a974...` · `SHA-256`: `f15262d9b22491bf...` (**3/3 exacto**) |
| **`W4` Decodificación Mill-Core de `64` tokens** (`d = 512`, `vocab = 4096`, `120` flujos = `7,680` tok) | `8,981.39 ms` (`922.39 J`, `120.1 mJ/tok`) | `5,761.30 ms` (`363.51 J`, `47.3 mJ/tok`) | **`5,167.70 ms`** (**`209.30 J`**, **`27.3 mJ/tok`**) | `BLAKE3`: `18db1da15ca03b7f...` · `SHA-256`: `de87a83f8651ec3a...` (**3/3 exacto**, tokens `[8,7,7,0,0,9,8,12...]`) |

Dos resultados empíricos destacan de inmediato (`Figura 2`):

1. **Cierre real en 3 fabricantes de quórums `3-of-4` ($f = 1$) y `3-of-5` ($f = 2$) (`10,000 / 10,000` ensayos):** Puesto que `Apple`, `AMD` e `Intel` producen de manera independiente resúmenes idénticos de `256` bits en las cinco cargas de trabajo (y `W1` coincide carril por carril con una referencia independiente en Python puro: `[497, 2661, -3975, 12552, -44752, -1273, -17272, 71496]`), introducir directamente esos tres resúmenes físicos en vivo en `resolve_bft_quorum_4` (`3` fabricantes en vivo + `1` fallo bizantino) y `resolve_bft_quorum_5` (`3` fabricantes en vivo + `2` fallos bizantinos simultáneos independientes o en colusión) repara **`10,000 / 10,000` (`100.0%`)** permutaciones aleatorias de ranuras al tiempo que rechaza el `100%` de los empates `2-of-4` y de las roturas de tres fallos `2-of-5`.
2. **Demostración en vivo de que los `TOPS` pico fracasan entre formas de carga:** `Apple M3 Ultra` domina las cargas vectorizables por SIMD de `GEMM` y mariposa de ancho `4096` (`W1`-`W3`) con una ventaja de **`5.4×` a `7.8×` en tiempo real** y de **`3.3×` a `6.0×` menos `reported_j`** (`0.235 J` frente a `1.405 J` en `W2`). Sin embargo, en `W4`, un bucle autorregresivo estrictamente serie en un solo núcleo limitado por división entera truncada de `64` bits, los núcleos `x86_64` de alta frecuencia turbo (`Intel Core i9-13900H` con **`209.30 J`** y `AMD Ryzen AI Max+ 395` con **`363.51 J`**) superan a `M3 Ultra` (`922.39 J`, donde mantener despierto un encapsulado `UMA` de `32` núcleos y `256 GB` para un solo hilo escalar consume `~102.7 W` de potencia de chip) con **`4.41×` y `2.54×` menos `reported_j`**. Únicamente las tablas en vivo de `reported_j` / `measured_j` indexadas por carga de trabajo, y jamás los `TOPS` pico, dirigen tanto `W3` como `W4` hacia su verdadero mínimo energético.

![Figura 2: Recibos en vivo de identidad bit a bit en hardware de tres fabricantes y bancos de pruebas H0-H4 con inyección de fallos](/figures/computational-raid/live-cross-vendor-quorum-and-falsifiers.svg)

---

<div id="5-falsifiable-evaluation-h0h4-and-negative-control-10000-trials-each" class="anchor-alias" aria-hidden="true"></div>

## 5. Evaluación falsable: `H0`-`H4` y control negativo (`10,000` ensayos cada uno)

Cada hipótesis en `scripts/liquid-raid/run_computational_raid_experiments.py` (`master_seed = 20261203`, `10,000` ensayos por esquema, reproducción determinista verificada mediante `--verify-replay`) somete a prueba una compuerta cuantitativa concreta:

<div id="51-h0-escalating-mirror-compare-3---escalate-5-vs-always-5" class="anchor-alias" aria-hidden="true"></div>

### 5.1 `H0` Espejo escalonado (`Compare-3 -> Escalate-5` frente a `Always-5`)

Bajo un modelo de amenaza bizantina $f = 2$ en un grupo de `5` fabricantes, ejecutar inicialmente solo `2` réplicas es inseguro frente a la colusión porque dos nodos bizantinos coludidos podrían coincidir en un resumen falsificado. Ejecutar **`3` nodos de fabricantes independientes (`Compare-3`)** cierra ese resquicio por aritmética del palomar: si a lo sumo $f = 2$ nodos del grupo de `5` están dañados, cualesquiera `3` nodos unánimes contienen al menos $3 - 2 = 1$ nodo honesto, haciendo que el acuerdo unánime de `3` vías sea exacto sin falsa aceptación. Únicamente cuando la Etapa 1 observa discrepancia despierta el coordinador a los nodos `4` y `5` para ejecutar `resolve_bft_quorum_5` (`/data/liquid-raid/h0-escalating-mirror.json`):

- **`SDC` nominal ($p_{\text{fault}} = 10^{-3}$):** Escala en `26 / 10,000` ensayos (`3.0052×` frente a `5.000×` de energía homogénea = **`39.90%` de reducción**, superando la compuerta de `>= 35%`; y **`72.89%` de reducción en `reported_j`** [`1.196 J` frente a `4.413 J`] al ordenar primero los `3` anfitriones de menor consumo en julios de la flota), con **`0 / 10,000` fallos no detectados**.
- **Ataques hostiles bizantinos coludidos `f = 2` al `5%` + fallos aleatorios $10^{-2}$:** Escala en `765 / 10,000` ensayos, ahorrando aún **`36.94%` de energía homogénea** y **`67.49%` heterogénea** con **`0 / 10,000` fallos no detectados**. (En grupos sin colusión con $f = 1$, `Compare-2 -> Escalate-3` utiliza `2.0022` réplicas = **`49.95%` por debajo de `BFT` de `4` vías** y `33.26%` por debajo de `Always-3`).

<div id="52-h1-coded-parity-mds-coded-integerternary-gemm-over-mathbbf_261-1" class="anchor-alias" aria-hidden="true"></div>

### 5.2 `H1` Paridad codificada (`GEMM` entero/ternario codificado `MDS` sobre $\mathbb{F}_{2^{61}-1}$)

Particionar las activaciones `int8` $A$ en $K$ bloques de filas y evaluar fragmentos polinómicos $\tilde{A}_s = \sum_{m=0}^{K-1} A_m x_s^m \pmod{2^{61}-1}$ a través de $N = K + 2f$ trabajadores ($f = 2$) permite que cada trabajador calcule `1 / K` de un `GEMM`. Al retorno, una proyección aleatoria fresca de columnas $r \in \mathbb{F}_{2^{61}-1}^{n}$ colapsa los síndromes matriciales en una palabra código Reed-Solomon 1D resuelta mediante localización de errores de Berlekamp-Welch (`berlekamp_welch_locate_2_errors`) seguida de interpolación exacta de Lagrange (`/data/liquid-raid/h1-coded-matmul-mds.json`):

- **`K = 4, N = 8` ($f = 2$ bizantinos o $2f = 4$ rezagados):** Cuesta **`2.0020×`** operaciones de un `GEMM` único = **`0.4004×` de la energía del espejo quíntuple** (`59.96%` de ahorro, compuerta `<= 0.5×` superada), recuperando enteros con signo exactos en **`10,000 / 10,000`** ensayos bizantinos en ubicación desconocida y de borrado de `4` fragmentos (`0` corrupciones no detectadas).
- **`K = 8, N = 12` ($f = 2$ bizantinos o $2f = 4$ rezagados):** Cuesta **`1.5029×`** operaciones de un `GEMM` único = **`0.3006×` de la energía del espejo quíntuple** (`69.94%` de ahorro), logrando de nuevo **`10,000 / 10,000`** recuperaciones exactas bit a bit (`0` corrupciones no detectadas).

<div id="53-h2-verify-first-secret-seed-freivalds-vs-forged-huangabraham-abft" class="anchor-alias" aria-hidden="true"></div>

### 5.3 `H2` Verificar primero (`Secret-Seed Freivalds` frente a `Huang-Abraham ABFT` falsificado)

El `ABFT` clásico de Huang-Abraham [15] comprueba sumas de filas y columnas empleando un **vector de pesos fijo y públicamente conocido** $\mathbf{1} = (1, \dots, 1)^T$. A lo largo de `10,000` ensayos adversarios (`/data/liquid-raid/h2-freivalds-verify-first.json`), un atacante inyecta perturbaciones equilibradas en tablero de ajedrez de $2 \times 2$ ($\Delta_{i_1,j_1} = +\delta, \Delta_{i_1,j_2} = -\delta, \Delta_{i_2,j_1} = -\delta, \Delta_{i_2,j_2} = +\delta$) contenidas tanto en el espacio nulo derecho como en el izquierdo de $\mathbf{1}$:

- **`ABFT` de vector fijo de Huang-Abraham:** Sufre **`10,000 / 10,000` (`100.0%`) falsas aceptaciones**: absolutamente todas las matrices corrompidas superan en silencio tanto el invariante de suma de filas como el de suma de columnas.
- **Freivalds poscompromiso con semilla secreta ($2f + 1 = 5$ comprobaciones $\pmod{2^{61}-1}$):** Dado que $r^{(1)}, \dots, r^{(5)}$ se extraen de un CSPRNG *después* de que el trabajador compromete $C'$, el adversario tiene una probabilidad de engaño de a lo sumo $(2^{61}-1)^{-5} = 1.53 \times 10^{-92}$. Freivalds con semilla secreta detecta **`10,000 / 10,000` (`100.0%`)** matrices falsificadas (`0` falsas aceptaciones) a **`1.0057×`** de la energía de ejecución única para $n = 4096$ (`18.768 J` frente a `18.663 J` en `M3 Ultra`, **`79.89%` por debajo de `Always-5`**) y **`1.0313×`** en $n = 512$ (`<< 1.2×` de la compuerta).

<div id="54-h3-capability-sized-lp-striping-vs-equal-split-and-mac-ssi-grounding" class="anchor-alias" aria-hidden="true"></div>

### 5.4 `H3` Creación de bandas `LP` dimensionada por capacidades frente a reparto equitativo y fundamentación en `mac-ssi`

Resolver el `LP` de capacidades sobre las tasas medidas de `W3` en la flota (anfitrión local `Apple M3 Ultra` con `UltraFusion` a `5.110 tiles/s`, `18.663 J/tile`; `Apple M5 Max` sobre `TB5` de `10 GB/s` a `3.450 tiles/s`, `21.820 J/tile` incluyendo `0.42 J` de energía de traslado `TB5`; `AMD Ryzen AI Max+ 395` sobre `USB4` de `30 Gbps` a `0.939 tiles/s`, `66.247 J/tile` incluyendo `0.95 J` de energía de traslado; `/data/liquid-raid/h3-lp-capability-striping.json`) demuestra ambas mitades de la Desigualdad 3:

1. **Plazo holgado ($W = 100$ teselas, $D = 25.0\text{ s} \ge 19.57\text{ s}$):** El `LP` asigna **`100.0%` a `M3 Ultra` y `0.0%` a nodos remotos** (`1,866.3 J`), explicando cuantitativamente por qué `ssi serve` en `mac-ssi` cayó de **`40 tok/s` (`1` nodo `M3 Ultra`)** a **`22 tok/s` (`3` nodos `ggml-rpc`)** cuando `Super-120B-Q3` (`~66 GB`) ya cabía dentro del conjunto de trabajo Metal de `~238 GB` de un Studio de `256 GB`.
2. **Plazo estricto ($W = 100$ teselas, $D = 14.0\text{ s} < 19.57\text{ s}$):** La ejecución en un solo nodo no puede cumplir $D$. El reparto equitativo ingenuo `Equal-Split` (`33.33` teselas cada uno) se atasca detrás del nodo más lento (`35.49 s` de duración total = **`2.818 tiles/s`**, incumpliendo el `SLA` de `14.0 s`) mientras consume `3,557.7 J`. El `LP` por capacidades asigna `71.54` teselas a `M3 Ultra`, `28.46` teselas a `M5 Max` (`TB5`) y `0.0` al nodo `USB4`, cumpliendo exactamente $D = 14.0\text{ s}$ (**`7.143 tiles/s` = `2.535×` más rápido que la cota mínima del reparto equitativo**) con **`1,956.1 J` (`45.02%` de reducción de energía**, y **`44.83%` de ahorro medio** en `10,000` plazos estrictos aleatorizados, muy por encima de la compuerta de `> 15%`).

<div id="55-h4-15-single-chip-swap-shield-and-10000-trial-branchy-negative-control" class="anchor-alias" aria-hidden="true"></div>

### 5.5 `H4` Escudo ante sustitución de chip único de `1.5×` y control negativo ramificado de `10,000` ensayos

- **`H4` (Escudo de perturbación de flota `1 + 0.5/N`, `/data/liquid-raid/h4-chip-swap-shield.json`):** Someter `1` nodo a una aceleración generacional de `1.5×` o a una limitación/sustitución de suministro de `1/1.5×` (`0.667×`) desplaza una arquitectura de chip único ($N = 1$) en **`+50.00%` / `-33.33%`** (oscilación `>= 30%`). En un grupo Liquid RAID de $N$ nodos con bandas dimensionadas por capacidades, la capacidad de la flota obedece $1 + (\alpha - 1)/N$: **`+16.67%` / `-11.11%` en $N = 3$** y **`+10.00%` / `-6.67%` en $N = 5$**, con **`10,000 / 10,000` (`100.0%`) de invarianza respecto al resumen dorado `BLAKE3`**. Incluso la mejora proyectada para `Apple M6` de `~10%-12%` en `1T` y `~21%-27%` en `MT` sobre `M5` desplaza un grupo de `5` nodos en apenas `+4.2%-5.4%`, neutralizando el rescate forzoso de actualización de un solo fabricante.
- **Control negativo (`Exclusión de paridad para núcleos ramificados`):** Al evaluar `10,000` núcleos ramificados no lineales (`json_wai2_strict_parser`, `sel4_capdl_commit_gate`, `bpe_branch_tokenizer`, `rup_lrat_clause_checker`, `conditional_cinder_rollback`), el Paso 4 del compilador de políticas fija **`parity_eligible = false` en `10,000 / 10,000` (`100.0%`)** (`0` desvíos erróneos), mientras que forzar la paridad lineal $g(x_1 + x_2) \stackrel{?}{=} g(x_1) + g(x_2)$ sobre operadores ramificados a trozos falla en **`10,000 / 10,000` (`100.0%`)** comprobaciones algebraicas.

![Figura 3: Selección de esquemas por múltiplo de Landauer, compilador ordenado de políticas de 7 pasos y rúbrica de adquisición post-TOPS](/figures/computational-raid/landauer-policy-compiler-and-procurement.svg)

---

<div id="6-post-tops-hardware-procurement-rubric-and-2026-frontier-landscape" class="anchor-alias" aria-hidden="true"></div>

## 6. Rúbrica de adquisición de hardware post-TOPS y panorama de frontera 2026

<div id="61-replacing-peak-tops-with-a-five-axis-procurement-rubric" class="anchor-alias" aria-hidden="true"></div>

### 6.1 Sustitución de los `TOPS` pico por una rúbrica de adquisición de cinco ejes

Los `TOPS` pico omiten la residencia en memoria, los precipicios de interconexión, el costo de verificación y el consumo en reposo del encapsulado. RAID Computacional reemplaza los `TOPS` pico por cinco coordenadas medibles de adquisición (`Figura 3`):

1. **Julios verificados por tarea ($J_{\text{verified}}$ por clase de carga):** Medir `measured_j` o `reported_j` incluyendo la verificación Freivalds/MDS/quórum tanto en teselas densas (`W3`) como en control serie (`W4`).
2. **Dólares por gigabyte utilizable de conjunto de trabajo en acelerador (`$ / Working-Set GB`):** Tal como demostró en hardware `plan_shards` de `mac-ssi`, Metal en macOS limita el conjunto de trabajo utilizable de búferes GPU al `75%-93%` de la `RAM` física menos el margen de `KV` y memoria temporal. La adquisición debe valorar los **gigabytes utilizables sin `OOM` del conjunto de trabajo**, jamás la `RAM` nominal de etiqueta, e imponer aritmética exacta: un **Mac Studio `Apple M5 Ultra` con `512 GB` (`$22,299`, `Reportado por la empresa`)** iguala la memoria bruta de **`8` Mac mini `M5 Pro` de `64 GB` (`8 × 64 GB = 512 GB`; mientras que `5 × 64 GB = 320 GB`, no `512 GB`)**, evitando además `7` precipicios externos de ancho de banda `TB5` de `250×` siempre que un modelo de `350B-450B` cabe dentro de un único encapsulado `UltraFusion` de `512 GB`.
3. **Razón de ancho de banda encapsulado-tejido y energía de traslado ($B_{\text{pkg}} / B_{\text{link}}, e_{\text{move}}$):** Contrastar `2.5 TB/s` en encapsulado `UltraFusion` frente a `10 GB/s` en `TB5` directo (`hop_limit = 1` para `RDMA`, cero concentradores) y frente a grupos ópticos de memoria a escala de bastidor como el **grupo fotónico de memoria `CXL` de `16 TB` de `Marvell` / `Penguin Solutions` en `SC26`** (`Reportado por la empresa`).
4. **Telemetría sin privilegios root y caudal entero en anillos exactos:** Exigir rieles accesibles `IOReport`, `RAPL` o `INA238` junto con tuberías rápidas `int8`/`int32`/`int64` libres de no asociatividad `FMA` en coma flotante.
5. **Independencia de fallos entre fabricantes (`>= 3` fabricantes de silicio distintos):** No poblar jamás todas las ranuras de un quórum `RAID 1` o `RAID 5` con una misma fundición, microarquitectura o compilador.

<div id="62-situating-computational-raid-against-20242026-research-and-silicon-milestones" class="anchor-alias" aria-hidden="true"></div>

### 6.2 Posicionamiento de RAID computacional frente a los hitos de investigación y silicio de 2024-2026

| Referencia / Sistema 2024-2026 | Métrica principal y clase de divulgación | Relación estructural con RAID Computacional |
| :--- | :--- | :--- |
| **`Taalas HC1` (adquisición de `$2.9B` por `AMD`, 17 nov. 2026)** [18] | `53B` transistores, retícula de `815 mm²`, pesos `3/6-bit` en `ROM` de máscara, `2.5 kW/server` (`Reportado por la empresa`; las cifras informales de `200 W/chip` siguen **sin verificar**) | Demuestra el límite físico de especialización sin búsqueda de pesos (`~17,000 tok/s`), pero sacrifica **toda fluidez** (cualquier cambio de pesos exige nuevas máscaras de oblea); los Liquid Mill Cores + `RAID` capturan especialización en tiempo de ejecución sobre silicio generalista propio |
| **`HeteroMosaic`** (`UIUC-ChenLab`, `MICRO 2026`) [19] | Modelado de cotas superiores arquitectónicas en mosaicos de aceleradores heterogéneos (`Literatura / Reportado`) | Establece techos teóricos de planificación heterogénea en simulación; RAID Computacional aporta resúmenes físicos en vivo `H_proc = 0` entre fabricantes, penalizaciones de traslado `TB5`/`USB4` y recuperación bizantina |
| **`EPFL uBFT`** (`ASPLOS 2023`) [20] y **`Chop Chop`** (`OSDI 2024`) [21] | `uBFT`: replicación BFT de máquinas de estados con latencia de cola `RDMA` de **`~10 µs`**; `Chop Chop`: ordenación BFT de **`43.6M msg/s`** con latencia de lote de **`3.6 s`** (`Literatura / Reportado`) | Resuelven **consenso y ordenación de mensajes** en polos opuestos de latencia frente a caudal, pero siguen exigiendo que las réplicas ejecuten las transiciones `2f + 1` veces; `RAID 5` (`MDS`) y `Scrub` (`Freivalds`) reducen la *ejecución de cómputo* de `5×` a `1.006×-1.503×` |
| **`Contagion`** (`DISC 2019`) [22] | Acuerdo bizantino probabilístico sin líder en **`O(log N)`** muestras de mensajes sin bloqueos deterministas globales (`Literatura / Reportado`) | Complementa la difusión en semirretículo `CALM` al escalar el intercambio de recibos `Compare-3 -> 5` a grandes grupos de pares sin cuellos de botella de coordinador |
| **`ParaVerser`** (`2025`) [23] y **`MEEK`** (`DAC 2025`) [24] | Comprobación de ejecución heterogénea/multinúcleo a nivel de núcleo (`MEEK`) y verificación diversa paralela (`ParaVerser`) frente a `SDC` de silicio (`Literatura / Reportado`) | Detectan `SDC` dentro del chip mediante núcleos verificadores locales; RAID Computacional eleva la verificación a través de fabricantes independientes (`Apple + AMD + Intel`) y códigos algebraicos `GF(2^{61}-1)` |
| **`CENTAUR`** (`IEEE A-SSCC 2025`) [25] y **`Occamy`** (`ETH Zürich`, `2024-2025`) [26] | `CENTAUR`: macro `CIM` de precisión mixta a **`38.5 TFLOPS/W`**; `Occamy`: doble chiplet con **`432` núcleos `RV32G`** + `HBM2e` (`Literatura / Reportado`) | Los chiplets de próxima generación con $\Lambda_s$ ultrabajo y muchos núcleos abiertos `RISC-V` se integran directamente en los Pasos 5 y 7 del compilador de políticas de RAID Computacional sin reescribir contratos `.liq` |

---

<div id="7-pre-registered-falsifiers-craid-f0craid-f6-and-reproducible-manifest" class="anchor-alias" aria-hidden="true"></div>

## 7. Falsadores prerregistrados (`CRAID-F0`-`CRAID-F6`) y manifiesto reproducible

Los `7` falsadores prerregistrados y los `9` artefactos JSON direccionados por contenido bajo `/data/liquid-raid/` se reproducen de forma idéntica bit a bit mediante `python3 scripts/liquid-raid/run_computational_raid_experiments.py --verify-replay` (`REPLAY_OK: 9/9`, manifiesto `sha256: 5f6b92990709991529d448eef14ecad70ec30d07d7e90f452b4d6d1f40c3dd52`), emparejados directamente con el módulo `#![no_std]` `ucb-silicon::raid` en [`UCB v2.3.0 (@ 3514d91)`](/papers/universal-coding-basis/) ([`/data/computational-raid-conformance.json`](/data/computational-raid-conformance.json), `6,203 B`, `SHA-256 766253fe...`, `BLAKE3 b8664825...`: comprobación matricial $O(n^2)$ `Freivalds Fp61` que detecta la evasión adversaria de sumas fijas `ABFT`, `LCC K = 4 / N = 8` que repara los `28` pares de doble fallo, `resolve_bft_quorum_5` que repara `2` fallos bizantinos, `10 / 10` destinos de Silicio Líquido con cero deriva de bits, piso criogénico de Carnot modelado `est_j` de `750 pJ` y partitura ejecutable `.liq` `examples/04_raid_verify_first_gemm.liq` con ida y vuelta biyectiva `LIQB1` de `64 B`), el [Laboratorio guiado #25 (`/tutorials/?lab=lab-25-ucb-v2-3-sensory-bci-raid-h66`)](/tutorials/?lab=lab-25-ucb-v2-3-sensory-bci-raid-h66) y el [Kit de replicación #27 (`/replication/#ucb-v2-3-sensory-bci-computational-raid-h66`)](/replication/#ucb-v2-3-sensory-bci-computational-raid-h66):

| ID de falsador | Hipótesis y compuerta concreta de refutación | Resultado medido (`10,000` ensayos / hardware en vivo) | Veredicto |
| :--- | :--- | :--- | :--- |
| **`CRAID-F0`** | La ejecución en vivo de `W1`-`W4` en `Apple ARM64`, `AMD Zen 5` e `Intel x86_64` debe coincidir con `0` bits (`SHA-256` y `BLAKE3`) y reparar `10,000 / 10,000` quórums en vivo `3-of-4` y `3-of-5` | `5 / 5` cargas en vivo exactas bit a bit en `3` fabricantes + ref. Python; `10,000 / 10,000` reparaciones `BFT`; `reported_j` capturado en `IOReport` y `RAPL` | `PASS` |
| **`CRAID-F1`** | `H0` `Compare-3 -> Escalate-5` debe reducir la energía de `Always-5` en `>= 35%` con `0 / 10,000` fallos no detectados bajo colusión $f \le 2$ | Reducción **`39.90%` homogénea** y **`72.89%` ordenada por julios** ($p = 10^{-3}$); `36.94%` bajo `5%` de colusión activa; `0 / 10,000` omitidos | `PASS` |
| **`CRAID-F2`** | `H1` `GEMM` codificado `MDS` ($K=4,N=8$ y $K=8,N=12$) debe ejecutarse a `<= 0.5×` de la energía del espejo quíntuple con `0 / 10,000` corrupciones omitidas | **`0.4004×`** ($K=4,N=8$) y **`0.3006×`** ($K=8,N=12$) del espejo quíntuple; **`0 / 10,000`** fallos bizantinos o de `4` borrados | `PASS` |
| **`CRAID-F3`** | `H2` las matrices falsificadas en espacio nulo deben engañar al `ABFT` de vector fijo mientras Freivalds con `2f+1` semillas secretas atrapa `10,000 / 10,000` a `< 1.2×` de energía | `ABFT` fijo: **`10,000 / 10,000` falsas aceptaciones (`100%`)**; Freivalds secreto: **`10,000 / 10,000` detectadas** a **`1.0057×`** ($n=4096$) / **`1.0313×`** ($n=512$) | `PASS` |
| **`CRAID-F4`** | `H3` el `LP` por capacidades debe asignar `0` bandas remotas bajo $D$ holgado y superar al reparto equitativo en `> 15%` de energía + mayor caudal bajo $D$ estricto | `0%` remoto bajo $D$ holgado (diagnosticando `mac-ssi` `40 -> 22 tok/s`); **`45.02%` menos energía** (`44.83%` media en `10k`) y **`2.535×` más caudal** | `PASS` |
| **`CRAID-F5`** | `H4` el cambio de chip `1.5×` / `0.667×` debe oscilar $N=1$ en `>= 30%` acotando $N=3, 5$ a $1 + (\alpha - 1)/N$ con `100%` de invarianza de resumen | $N=1$: `+50.0% / -33.3%`; $N=3$: **`+16.67% / -11.11%`**; $N=5$: **`+10.00% / -6.67%`**; **`10,000 / 10,000` `BLAKE3` exactos** | `PASS` |
| **`CRAID-F6`** | Control negativo: el compilador de `7` pasos debe enrutar `10,000 / 10,000` núcleos ramificados de análisis/confirmación hacia `parity_eligible = false` | **`0 / 10,000` desvíos erróneos** (`100%` `parity_eligible = false`); la paridad lineal forzada falló `10,000 / 10,000` pruebas algebraicas | `PASS` |

| Ruta del artefacto (`/data/liquid-raid/`) | Tamaño (`B`) | Prefijo `SHA-256` | Contenido científico y de hardware |
| :--- | :--- | :--- | :--- |
| [`/data/liquid-raid/live-cross-vendor-digests.json`](/data/liquid-raid/live-cross-vendor-digests.json) | `16,285` | `25f9f065b9b77afc...` | Recibos de hardware en vivo por `SSH` (`Apple M3 Ultra`, `AMD Ryzen AI Max+ 395`, `Intel Core i9-13900H`), `reported_j` de `IOReport`/`RAPL`, quórums en vivo `3-of-4` y `3-of-5` sobre `10,000` ensayos |
| [`/data/liquid-raid/h0-escalating-mirror.json`](/data/liquid-raid/h0-escalating-mirror.json) | `2,469` | `f3218a9a963ad503...` | `H0` `Compare-3 -> Escalate-5` frente a `Always-5` (`39.90%` homo / `72.89%` hetero de ahorro, `0 / 10,000` omitidos) |
| [`/data/liquid-raid/h1-coded-matmul-mds.json`](/data/liquid-raid/h1-coded-matmul-mds.json) | `1,633` | `a32a8c9c6f12880b...` | `H1` `GEMM` codificado Reed-Solomon `MDS` sobre $\mathbb{F}_{2^{61}-1}$ (`0.3006×` y `0.4004×` frente a `5` vías, Berlekamp-Welch `10,000 / 10,000`) |
| [`/data/liquid-raid/h2-freivalds-verify-first.json`](/data/liquid-raid/h2-freivalds-verify-first.json) | `1,074` | `757719cf0f02eb46...` | `H2` `10,000` matrices falsificadas en espacio nulo (`100%` fallo de `ABFT` fijo frente a `100%` detección Freivalds con semilla secreta a `1.0057×`) |
| [`/data/liquid-raid/h3-lp-capability-striping.json`](/data/liquid-raid/h3-lp-capability-striping.json) | `2,946` | `57c59402349ee3cf...` | `H3` solucionador `LP` por capacidades, energía de traslado `TB5`/`USB4`, diagnóstico `mac-ssi` `40 -> 22 tok/s`, `10,000` ensayos con plazo estricto |
| [`/data/liquid-raid/h4-chip-swap-shield.json`](/data/liquid-raid/h4-chip-swap-shield.json) | `1,932` | `c84507a1f1d33120...` | `H4` barrido de perturbación de chip único `1.5×` y `1/1.5×` para $N = 1, 3, 5$ (`100%` invarianza de resumen dorado) |
| [`/data/liquid-raid/policy-compiler-and-landauer.json`](/data/liquid-raid/policy-compiler-and-landauer.json) | `3,214` | `48dc7747ca9b1227...` | Múltiplos de Landauer $\Lambda_s$ a `300 K`, `3` desigualdades de cruce, compilador de `7` pasos y Control Negativo ramificado de `10,000` ensayos |
| [`/data/liquid-raid/falsifier-report-craid.json`](/data/liquid-raid/falsifier-report-craid.json) | `3,189` | `881454e59bdf442f...` | Libro mayor maestro de veredictos `CRAID-F0`-`CRAID-F6` (`7 / 7 PASS`) |
| [`/data/liquid-raid/manifest.json`](/data/liquid-raid/manifest.json) | - | `5f6b929907099915...` | Manifiesto direccionado por contenido `SHA-256` y `BLAKE3` sobre los `8` artefactos de datos |

---

<div id="references" class="anchor-alias" aria-hidden="true"></div>

## Referencias

<ol data-refs="1">
  <li>C. Gentry, "Fully homomorphic encryption using ideal lattices," in <i>Proceedings of the 41st Annual ACM Symposium on Theory of Computing (STOC)</i>, pp. 169-178, 2009. doi:<a href="https://doi.org/10.1145/1536414.1536440">10.1145/1536414.1536440</a></li>
  <li>A. Barak and A. Shiloh, "A distributed load-balancing policy for a multicomputer," <i>Software: Practice and Experience</i>, vol. 15, no. 9, pp. 901-913, 1985. doi:<a href="https://doi.org/10.1002/spe.4380150905">10.1002/spe.4380150905</a></li>
  <li>J. K. Ousterhout, A. R. Cherenson, F. Douglis, M. N. Nelson, and B. B. Welch, "The Sprite network operating system," <i>IEEE Computer</i>, vol. 21, no. 2, pp. 23-36, 1988. doi:<a href="https://doi.org/10.1109/2.16">10.1109/2.16</a></li>
  <li>A. S. Tanenbaum, R. van Renesse, H. van Staveren, G. J. Sharp, and S. J. Mullender, "Experiences with the Amoeba distributed operating system," <i>Communications of the ACM</i>, vol. 33, no. 12, pp. 46-63, 1990. doi:<a href="https://doi.org/10.1145/96267.96281">10.1145/96267.96281</a></li>
  <li>R. Pike, D. Presotto, S. Dorward, B. Flandrena, K. Thompson, H. Trickey, and P. Winterbottom, "Plan 9 from Bell Labs," <i>Computing Systems</i>, vol. 8, no. 3, pp. 221-254, 1995.</li>
  <li>C. Morin, R. Lottiaux, G. Vallée, P. Gallard, G. Utard, R. Badrinath, and L. Rilling, "Kerrighed: A single system image cluster operating system for high performance computing," in <i>Euro-Par 2003 Parallel Processing</i>, Springer LNCS vol. 2790, pp. 1291-1294, 2003. doi:<a href="https://doi.org/10.1007/978-3-540-45209-6_175">10.1007/978-3-540-45209-6_175</a></li>
  <li>M. J. Litzkow, M. Livny, and M. W. Mutka, "Condor - A hunter of idle workstations," in <i>Proceedings of the 8th International Conference on Distributed Computing Systems (ICDCS)</i>, pp. 104-111, 1988. doi:<a href="https://doi.org/10.1109/DCS.1988.12507">10.1109/DCS.1988.12507</a></li>
  <li>D. P. Anderson, "BOINC: A system for public-resource computing and storage," in <i>Proceedings of the 5th IEEE/ACM International Workshop on Grid Computing</i>, pp. 4-10, 2004. doi:<a href="https://doi.org/10.1109/GRID.2004.14">10.1109/GRID.2004.14</a></li>
  <li>D. A. Patterson, G. Gibson, and R. H. Katz, "A case for redundant arrays of inexpensive disks (RAID)," in <i>Proceedings of ACM SIGMOD</i>, pp. 109-116, 1988. doi:<a href="https://doi.org/10.1145/50202.50214">10.1145/50202.50214</a></li>
  <li>I. S. Reed and G. Solomon, "Polynomial codes over certain finite fields," <i>Journal of the Society for Industrial and Applied Mathematics</i>, vol. 8, no. 2, pp. 300-304, 1960. doi:<a href="https://doi.org/10.1137/0108018">10.1137/0108018</a></li>
  <li>K. Lee, M. Lam, R. Pedarsani, D. Papailiopoulos, and K. Ramchandran, "Speeding up distributed machine learning using codes," <i>IEEE Transactions on Information Theory</i>, vol. 64, no. 3, pp. 1514-1529, 2018. doi:<a href="https://doi.org/10.1109/TIT.2017.2736066">10.1109/TIT.2017.2736066</a></li>
  <li>E. R. Berlekamp and L. R. Welch, "Error correction for algebraic block codes," U.S. Patent 4,633,470, Dec. 30, 1986 (expired into public domain).</li>
  <li>Q. Yu, S. Li, N. Raviv, S. M. M. Kalan, M. Soltanolkotabi, and S. A. Avestimehr, "Lagrange coded computing: Optimal design for resiliency, security, and privacy," in <i>Proceedings of AISTATS</i>, PMLR vol. 89, pp. 1215-1225, 2019.</li>
  <li>R. Freivalds, "Fast probabilistic algorithms," in <i>Mathematical Foundations of Computer Science (MFCS)</i>, Springer LNCS vol. 74, pp. 57-69, 1979. doi:<a href="https://doi.org/10.1007/3-540-09526-8_5">10.1007/3-540-09526-8_5</a></li>
  <li>K.-H. Huang and J. A. Abraham, "Algorithm-based fault tolerance for matrix operations," <i>IEEE Transactions on Computers</i>, vol. C-33, no. 6, pp. 518-528, 1984. doi:<a href="https://doi.org/10.1109/TC.1984.1676475">10.1109/TC.1984.1676475</a></li>
  <li>G. Klein et al., "seL4: Formal verification of an OS kernel," in <i>Proceedings of the ACM SIGOPS 22nd Symposium on Operating Systems Principles (SOSP)</i>, pp. 207-220, 2009. doi:<a href="https://doi.org/10.1145/1629575.1629596">10.1145/1629575.1629596</a></li>
  <li>R. Landauer, "Irreversibility and heat generation in the computing process," <i>IBM Journal of Research and Development</i>, vol. 5, no. 3, pp. 183-191, 1961. doi:<a href="https://doi.org/10.1147/rd.53.0183">10.1147/rd.53.0183</a></li>
  <li>Advanced Micro Devices (AMD) and Taalas Inc., "AMD acquisition of Taalas ($2.9B, Nov. 17, 2026) and HC1 53B-transistor 815 mm² mask-ROM 3/6-bit inference server disclosures (2.5 kW/server)," corporate and technical disclosures, 2025-2026.</li>
  <li>UIUC ChenLab, "HeteroMosaic: Upper-bound modeling and scheduling across heterogeneous accelerator mosaics," in <i>Proceedings of the 59th IEEE/ACM International Symposium on Microarchitecture (MICRO)</i>, 2026.</li>
  <li>M. K. Aguilera, R. Guerraoui, A. Murat, A. Xygkis, I. Zablotchi, et al., "uBFT: Microsecond-scale BFT using disaggregated memory," in <i>Proceedings of ACM ASPLOS</i>, vol. 2, pp. 862-877, 2023. doi:<a href="https://doi.org/10.1145/3575693.3575732">10.1145/3575693.3575732</a></li>
  <li>M. Chambon, R. Guerraoui, M. Pavlovic, and A. Xygkis, "Chop Chop: Byzantine atomic broadcast to the network limit," in <i>18th USENIX Symposium on Operating Systems Design and Implementation (OSDI)</i>, pp. 429-447, 2024.</li>
  <li>R. Guerraoui, P. Kuznetsov, M. Monti, M. Pavlovic, and D.-A. Seredinschi, "Scalable Byzantine reliable broadcast ( and Contagion probabilistic consensus)," in <i>33rd International Symposium on Distributed Computing (DISC)</i>, LIPIcs vol. 146, pp. 22:1-22:16, 2019. doi:<a href="https://doi.org/10.4230/LIPIcs.DISC.2019.22">10.4230/LIPIcs.DISC.2019.22</a></li>
  <li>ParaVerser Authors, "ParaVerser: Parallelized diverse verification for silent data corruption resilience," architecture and dependability technical report, 2025.</li>
  <li>MEEK Authors, "MEEK: Low-overhead heterogeneous core execution checking against silent data corruption," in <i>Proceedings of the 62nd ACM/IEEE Design Automation Conference (DAC)</i>, 2025.</li>
  <li>CENTAUR Authors, "CENTAUR: A 38.5-TFLOPS/W energy-efficient compute-in-memory accelerator," in <i>Proceedings of the IEEE Asian Solid-State Circuits Conference (A-SSCC)</i>, 2025.</li>
  <li>G. Paulin, P. Scheffler, T. Benz, M. Cavalcante, T. Fischer, M. Eggimann, Y. Zhang, N. Wistoff, L. Bertaccini, L. Colagrande, G. Ottavi, F. K. Gürkaynak, D. Rossi, and L. Benini, "Occamy: A 432-core 28.1-DP-GFLOP/s/W 83%-FPU-utilization dual-chiplet, dual-HBM2E RISC-V-based accelerator for stencil and sparse linear algebra Computations in 12-nm FinFET," <i>IEEE Journal of Solid-State Circuits</i>, vol. 60, no. 1, pp. 181-195, 2025. doi:<a href="https://doi.org/10.1109/JSSC.2024.3443235">10.1109/JSSC.2024.3443235</a></li>
  <li>United Nations Department of Economic and Social Affairs, Population Division, <i>World Population Prospects 2024 (WPP 2024)</i>, mid-2026 global population series (8.301 billion), 2024; Marvell Technology and Penguin Solutions, "16 TB optical CXL photonic memory pool demonstration," <i>Supercomputing (SC26)</i> disclosures, Nov. 2026.</li>
</ol>
