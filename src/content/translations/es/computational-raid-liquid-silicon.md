---
title: "RAID computacional para silicio líquido: fragmentación en sandboxes por capacidades, quórums escalonados, álgebra lineal codificada y selección termodinámica de esquemas en hardware heterogéneo"
deck: "Sustitución de la replicación estática quíntuple y la adquisición por tera-operaciones por segundo (TOPS) pico por una disciplina algebraica y termodinámica de Matriz Redundante de Cómputo Independiente (RAID computacional) para computadoras heterogéneas en propiedad: integrando sandboxes aislados por capacidades, ejecución en vivo bit a bit entre tres fabricantes en Apple Arm de 64 bits (ARM64), Advanced Micro Devices (AMD) Zen 5 e Intel x86_64, quórums bizantinos escalonados, multiplicación matricial codificada de Reed-Solomon y Lagrange, verificación Freivalds poscompromiso con semilla secreta y fragmentación por programación lineal bajo plazos."
source: "computational-raid-liquid-silicon"
lang: "es"
complete: true
---

<div id="computational-raid-for-liquid-silicon-capability-sandboxed-striping-escalating-quorums-coded-linear-algebra-and-thermodynamic-scheme-selection-across-heterogeneous-hardware" class="anchor-alias" aria-hidden="true"></div>

*{{revision}}. Estudios complementarios de la serie Líquida: [Lenguaje Líquido (Estudio #36)](/papers/liquid-language/) · [Arquitectura de Canales Sensoriales (Estudio #37)](/papers/sensory-channel-collapse-bci-intent/) · [Del silicio virtual a Liquid Silicon](/papers/liquid-silicon/). Recibos reproducibles: [/data/liquid-raid/manifest.json](/data/liquid-raid/manifest.json).*

<ul id="terms" class="sr-only" aria-label="Acrónimos y abreviaturas definidos">
  <li>ABI: Interfaz binaria de aplicación (Application Binary Interface)</li>
  <li>ABFT: Tolerancia a fallos basada en algoritmos (Algorithm-Based Fault Tolerance)</li>
  <li>AI: Inteligencia Artificial</li>
  <li>ALU: Unidad aritmético-lógica</li>
  <li>AMD: Advanced Micro Devices</li>
  <li>AMU: Contador de energía Activity Monitor Unit de Apple</li>
  <li>ANE: Apple Neural Engine</li>
  <li>API: Interfaz de programación de aplicaciones</li>
  <li>APU: Unidad de procesamiento acelerado</li>
  <li>ARM64: Arquitectura del conjunto de instrucciones Arm de 64 bits</li>
  <li>ASIC: Circuito integrado de aplicación específica</li>
  <li>ASPLOS: Architectural Support for Programming Languages and Operating Systems</li>
  <li>AST: Árbol de sintaxis abstracta</li>
  <li>AVX: Extensiones vectoriales avanzadas (Advanced Vector Extensions)</li>
  <li>AVX2: Extensiones vectoriales avanzadas 2 (Advanced Vector Extensions 2)</li>
  <li>BCI: Interfaz Cerebro-Computadora (Brain-Computer Interface)</li>
  <li>BF16: Representación en coma flotante Brain Floating Point de 16 bits</li>
  <li>BFT: Tolerancia a fallos bizantinos (Byzantine Fault Tolerance)</li>
  <li>BLAKE3: Función criptográfica de resumen en árbol de 256 bits</li>
  <li>BOINC: Berkeley Open Infrastructure for Network Computing</li>
  <li>BOS: Token de inicio de secuencia (Beginning-of-Sequence)</li>
  <li>BPE: Codificación por pares de bytes (Byte Pair Encoding)</li>
  <li>CALM: Consistencia como monotonicidad lógica (Consistency As Logical Monotonicity)</li>
  <li>CAP: Descriptor de capacidad</li>
  <li>CapDL: Lenguaje de distribución de capacidades de seL4</li>
  <li>CAS: Almacenamiento direccionado por contenido (Content-Addressed Storage)</li>
  <li>CC: Coherente en caché</li>
  <li>ccNUMA: Acceso a memoria no uniforme coherente en caché</li>
  <li>CEGIS: Síntesis inductiva guiada por contraejemplos</li>
  <li>CENTAUR: Acelerador de cómputo en memoria de precisión mixta ultraeficiente reportado en IEEE A-SSCC 2025</li>
  <li>CIM: Cómputo en memoria (Compute-In-Memory)</li>
  <li>CLI: Interfaz de línea de comandos</li>
  <li>CMOS: Semiconductor complementario de óxido metálico</li>
  <li>CODATA: Comité de Datos del Consejo Científico Internacional</li>
  <li>CPU: Unidad central de procesamiento</li>
  <li>CRAID: Prefijo de la familia de falsadores de RAID computacional</li>
  <li>CSPRNG: Generador de números pseudoaleatorios criptográficamente seguro</li>
  <li>CXL: Compute Express Link</li>
  <li>DAC: Design Automation Conference</li>
  <li>DC: Corriente continua</li>
  <li>DISC: International Symposium on Distributed Computing</li>
  <li>DMA: Acceso directo a memoria</li>
  <li>DRAM: Memoria dinámica de acceso aleatorio</li>
  <li>DSA: Atención dispersa DeepSeek (DeepSeek Sparse Attention)</li>
  <li>DSM: Memoria compartida distribuida</li>
  <li>ECC: Memoria con código de corrección de errores</li>
  <li>EPFL: Escuela Politécnica Federal de Lausana</li>
  <li>ETH: Escuela Politécnica Federal de Zúrich</li>
  <li>FHE: Cifrado completamente homomórfico</li>
  <li>FLOPS: Operaciones en coma flotante por segundo</li>
  <li>FMA: Multiplicación-suma fusionada</li>
  <li>FP16: Coma flotante IEEE-754 de 16 bits</li>
  <li>FP32: Coma flotante IEEE-754 de 32 bits</li>
  <li>FPGA: Matriz de puertas programables en campo</li>
  <li>FTO: Frontera de libertad de operación de patentes y estado de la técnica</li>
  <li>FUSE: Sistema de archivos en espacio de usuario</li>
  <li>GB: Gigabyte</li>
  <li>GDSII: Formato de fotomáscara de oblea Graphic Data System II</li>
  <li>GEMM: Multiplicación general de matrices</li>
  <li>GF: Campo de Galois (campo finito primo)</li>
  <li>GGUF: Contenedor de modelo cuantizado GPT-Generated Unified Format</li>
  <li>GPU: Unidad de procesamiento gráfico</li>
  <li>HBM: Memoria de alto ancho de banda</li>
  <li>HBM2: Memoria de alto ancho de banda generación 2</li>
  <li>HBM2e: Memoria de alto ancho de banda extendida generación 2</li>
  <li>HC1: Procesador de inferencia Llama de máscara ROM cableada de Taalas</li>
  <li>HPC: Cómputo de alto rendimiento</li>
  <li>HTML: Lenguaje de marcado de hipertexto</li>
  <li>HTTP: Protocolo de transferencia de hipertexto</li>
  <li>HTP: Procesador tensorial Qualcomm Hexagon</li>
  <li>HVX: Extensiones vectoriales Qualcomm Hexagon</li>
  <li>IEEE: Instituto de Ingenieros Eléctricos y Electrónicos</li>
  <li>INA238: Monitor digital de potencia de precisión de Texas Instruments</li>
  <li>IO: Entrada/Salida</li>
  <li>IOKit: Marco de controladores de dispositivos del kernel de macOS</li>
  <li>IP: Protocolo de Internet</li>
  <li>IPC: Comunicación entre procesos</li>
  <li>ISA: Arquitectura del conjunto de instrucciones</li>
  <li>JSON: JavaScript Object Notation</li>
  <li>KB: Kilobyte</li>
  <li>KLU: Solucionador directo disperso de circuitos Clark Kent LU</li>
  <li>KV: Caché de atención clave-valor (Key-Value)</li>
  <li>LAN: Red de área local</li>
  <li>LCC: Cómputo codificado de Lagrange (Lagrange Coded Computing)</li>
  <li>LIQB1: Formato binario fluido de 64 bytes de Lenguaje Líquido versión 1</li>
  <li>LLM: Modelo de lenguaje de gran escala</li>
  <li>LP: Programación lineal (Linear Programming)</li>
  <li>LRAT: Formato de prueba de tautología asimétrica de resolución lineal</li>
  <li>LUT: Tabla de búsqueda</li>
  <li>LUT4: Tabla de búsqueda de cuatro entradas</li>
  <li>M3U: Apple M3 Ultra</li>
  <li>MAC: Operación de multiplicación-acumulación</li>
  <li>MB: Megabyte</li>
  <li>MCP: Protocolo de contexto de modelo (Model Context Protocol)</li>
  <li>MDS: Código algebraico separable a distancia máxima (Maximum Distance Separable)</li>
  <li>MEEK: Verificador heterogéneo de ejecución a nivel de núcleo reportado en DAC 2025</li>
  <li>MICRO: IEEE/ACM International Symposium on Microarchitecture</li>
  <li>MLX: Marco de arreglos y aprendizaje automático de Apple Silicon</li>
  <li>MMIO: Entrada/salida mapeada en memoria</li>
  <li>MOESI: Protocolo de coherencia de caché Modified-Owned-Exclusive-Shared-Invalid</li>
  <li>MOSFET: Transistor de efecto de campo metal-óxido-semiconductor</li>
  <li>MOSIX: Sistema operativo multicomputadora para UNIX</li>
  <li>MT: Multihilo</li>
  <li>NEON: Extensión de arquitectura SIMD avanzada de Arm</li>
  <li>NPU: Unidad de procesamiento neuronal</li>
  <li>NUMA: Acceso a memoria no uniforme</li>
  <li>NVIDIA: Proveedor de cómputo acelerado NVIDIA Corporation</li>
  <li>OOM: Condición de aborto por falta de memoria</li>
  <li>OS: Sistema operativo</li>
  <li>OSDI: USENIX Symposium on Operating Systems Design and Implementation</li>
  <li>OSS: Software de código abierto</li>
  <li>PASS: Verificación de falsador prerregistrado superada</li>
  <li>PD: Dominio de protección de seL4</li>
  <li>PID: Identificador de proceso</li>
  <li>PMIC: Circuito integrado de gestión de energía</li>
  <li>POSIX: Interfaz portátil de sistema operativo</li>
  <li>QCM6490: Sistema en chip industrial Qualcomm Dragonwing</li>
  <li>QF: Libre de cuantificadores</li>
  <li>QNN: SDK de red neuronal de Qualcomm</li>
  <li>QUIC: Protocolo de transporte cifrado multiplexado basado en UDP</li>
  <li>RAID: Matriz redundante de discos independientes (generalizado aquí a RAID computacional)</li>
  <li>RAIS: Matriz redundante de servidores independientes (arquitectura de conmutación por fallo de almacenamiento/servidor)</li>
  <li>RAM: Memoria de acceso aleatorio</li>
  <li>RAPL: Contador de energía en hardware Running Average Power Limit</li>
  <li>RDMA: Acceso directo a memoria remoto</li>
  <li>RISC: Computadora con conjunto de instrucciones reducido</li>
  <li>RMS: Raíz cuadrática media</li>
  <li>ROM: Memoria de solo lectura</li>
  <li>RPC: Llamada a procedimiento remoto</li>
  <li>RRNS: Sistema de numeración residual redundante</li>
  <li>RUP: Propagación unitaria inversa (Reverse Unit Propagation)</li>
  <li>RV32G: Conjunto de instrucciones de propósito general RISC-V de 32 bits</li>
  <li>SAT: Satisfacibilidad booleana</li>
  <li>SC26: Conferencia Internacional de Cómputo de Alto Rendimiento, Redes, Almacenamiento y Análisis 2026</li>
  <li>SDC: Corrupción silenciosa de datos</li>
  <li>SGI: Silicon Graphics, Inc.</li>
  <li>SHA: Algoritmo de resumen seguro</li>
  <li>SHM: Memoria compartida</li>
  <li>SIGBUS: Señal POSIX de fallo de protección por error de bus</li>
  <li>SIGSEGV: Señal POSIX de fallo por violación de segmento</li>
  <li>SIMD: Una sola instrucción, múltiples datos</li>
  <li>SLA: Acuerdo de nivel de servicio</li>
  <li>SLS: Almacén de nivel único (Single-Level Store)</li>
  <li>SNN: Red neuronal de espigas</li>
  <li>SNR: Relación señal-ruido</li>
  <li>SPEF: Formato estándar de intercambio de parásitos</li>
  <li>SPICE: Programa de simulación con énfasis en circuitos integrados</li>
  <li>SRAM: Memoria estática de acceso aleatorio</li>
  <li>SSCC: IEEE Asian Solid-State Circuits Conference (A-SSCC)</li>
  <li>SSH: Protocolo Secure Shell</li>
  <li>SSI: Imagen única de sistema (Single System Image)</li>
  <li>SWIM: Protocolo de pertenencia a grupos de procesos débilmente consistente y escalable tipo infección</li>
  <li>TB: Terabyte</li>
  <li>TB4: Interconexión Thunderbolt 4</li>
  <li>TB5: Interconexión Thunderbolt 5 (80/120 Gbps)</li>
  <li>TCP: Protocolo de control de transmisión</li>
  <li>TDP: Potencia de diseño térmico</li>
  <li>TFLOPS: Tera-operaciones en coma flotante por segundo</li>
  <li>TI: Texas Instruments</li>
  <li>TOPS: Tera-operaciones por segundo</li>
  <li>UC: Universidad de California</li>
  <li>UCB: Base Universal de Codificación</li>
  <li>UIUC: Universidad de Illinois Urbana-Champaign</li>
  <li>ULP: Unidad en el último lugar (Unit in the Last Place)</li>
  <li>UMA: Arquitectura de memoria unificada</li>
  <li>UN: Naciones Unidas</li>
  <li>UNIX: Linaje del sistema operativo multiusuario de Bell Labs</li>
  <li>USB: Bus serie universal</li>
  <li>USB4: Bus serie universal generación 4</li>
  <li>UTC: Tiempo universal coordinado</li>
  <li>VFS: Sistema de archivos virtual</li>
  <li>VM: Máquina virtual</li>
  <li>WAI: Interfaz Mundo-Agente (World-Agent Interface)</li>
  <li>WAI2: Interfaz Mundo-Agente versión 2</li>
  <li>WAIOS: Sustrato operativo invariante al hardware</li>
  <li>WAN: Red de área amplia</li>
  <li>WASI: Interfaz de sistema WebAssembly</li>
  <li>WASM: WebAssembly</li>
  <li>WGSL: Lenguaje de sombreado WebGPU</li>
  <li>WLIQKV01: Magia de trama de transmisión de caché KV entera desagregada</li>
  <li>WPP: Perspectivas de la Población Mundial (World Population Prospects)</li>
  <li>XNU: Núcleo híbrido de macOS</li>
  <li>ZC1: Formato de extensión de copia cero versión 1</li>
</ul>

<p class="font-mono text-xs text-brand-slate mb-6">
  Edición impresa de archivo: <a href="/pdfs/computational-raid-liquid-silicon.pdf">HTML a PDF</a> · Recibos deterministas y entre fabricantes en vivo (<code>11 / 11</code> archivos, verificados con SHA-256 mediante <code>--verify-replay</code>): <a href="/data/liquid-raid/manifest.json">/data/liquid-raid/manifest.json</a> (<code>sha256: b2d976cf9ce3a85f...</code>) · Resúmenes en vivo de 3 fabricantes: <a href="/data/liquid-raid/live-cross-vendor-digests.json">/data/liquid-raid/live-cross-vendor-digests.json</a>
</p>

> **Principio rector: el acceso al cómputo es el producto. Un foso no lo es.** Entre una población estimada de **`8.301 miles de millones`** de personas a mediados de 2026 (`UN WPP 2024`), miles de millones de portátiles, computadoras de escritorio, estaciones de trabajo y módulos de borde capaces permanecen ociosos o encerrados tras silos de software de un solo fabricante mientras los centros de datos centralizados racionan la inferencia de frontera tras cuellos de botella de suministro de hardware y especialización de `2.5 kW` por servidor. Open Interface Engineering construye **RAID computacional** para que el metal en propiedad permanezca incondicionalmente con quien lo posee, los sandboxes de capacidades con denegación por defecto (dominios de protección `seL4` y cápsulas `WASI`) sirvan como única unidad de planificación en lugar del acceso root al anfitrión, y la ejecución tolerante a fallos entre fabricantes de chips rivales cueste de **`1.006×` a `1.503×`** la energía de una sola ejecución donde aplican verificación algebraica o paridad, en lugar de **`5.000×`** de replicación bizantina por fuerza bruta.

---

<div id="abstract" class="anchor-alias" aria-hidden="true"></div>

## Resumen

Combinar computadoras heterogéneas en un grupo confiable y de alto caudal ha fracasado repetidamente en dos extremos opuestos: los núcleos transparentes de Imagen Única de Sistema (`SSI`) colapsan cuando fallos de página de grano fino o activaciones sistólicas cruzan interconexiones de área local `250×` a `14,124×` más lentas que los cables en paquete, mientras que la tolerancia ingenua a fallos bizantinos (`BFT`) multiplica la energía de cómputo por `2f + 1` (`5.0×` en $f = 2$) y se rompe por completo bajo deriva en coma flotante de `1-4 ULP` entre fabricantes. A la inversa, la externalización criptográfica (`FHE` y `zkML`) infla la energía del probador entre **$10^3\times$ y $10^5\times$**, dejando la computación privada cotidiana fuera de alcance económico.

Este estudio formaliza y valida empíricamente el **RAID computacional para Silicio Líquido**: una disciplina aislada por capacidades que mapea los conceptos clásicos de matrices de almacenamiento redundante (`RAID 0`, `RAID 1`, `RAID 5`, `RAID 6`, `Scrub` en segundo plano y conmutación por fallo `Hot Spare`) sobre morfismos computacionales en anillos enteros exactos ($H_{\text{proc}} = 0$). Al reemplazar aproximaciones sintéticas de `TDP × utilización` (actualización de telemetría `Fase 0`) y cadenas fijas (`"mill-core-step-canonical"`) por **ejecución en vivo en hardware multifabricante (`Fase 1`)** sobre tres arquitecturas físicas de silicio (**`Apple M3 Ultra`** en `arm64` macOS con `IOReport` sin privilegios root vía `macmon pipe`, **`AMD Ryzen AI Max+ 395`** en `x86_64` Linux con `RAPL` `energy_uj` + `amdgpu` hwmon, e **`Intel Core i9-13900H`** en `x86_64` Linux con `RAPL` `energy_uj`), las cinco cargas evaluadas (`W1` mariposas de Givens pitagóricas canónica `(3,4,5)` y sostenida de `8` ternas, `W2` `GEMM` `int8`/ternaria `512×512`, `W3` `GEMM` en teselas a escala `4096`, y `W4` decodificación autorregresiva de `64` tokens) emiten **resúmenes `SHA-256` y `BLAKE3` 100% idénticos** en los tres fabricantes de chips mientras invierten a los ganadores energéticos entre **`4.4×` y `6.0×`** según la forma de la carga. En **`10,000` ensayos deterministas con inyección de fallos por hipótesis (`H0` a `H4` más Control Negativo)**, los quórums escalonados `Compare-3 -> 3-of-5` (`H0`) reducen la energía de `Always-5` en **`39.90%` homogéneo / `72.89%` ordenado por julios** (`0 / 10,000` fallos omitidos); la `GEMM` codificada `MDS` de Reed-Solomon (`H1`) opera a **`0.301×` ($K=8, N=12$) y `0.400×` ($K=4, N=8$)** de la energía del espejo de `5` vías (`0 / 10,000` corrupciones bizantinas o borrados omitidos); las comprobaciones de Freivalds con semilla secreta poscompromiso (`H2`) capturan **`10,000 / 10,000` (`100%`)** matrices falsificadas en espacio nulo que engañan al `ABFT` de Huang-Abraham de vector fijo (`100%` de falsa aceptación) a **`1.0057×`** ($n = 4096$) la energía de una sola ejecución; la fragmentación por programación lineal dimensionada por capacidades (`H3`) explica la caída de `40 -> 22 tok/s` en `3` nodos de `mac-ssi` bajo capacidad holgada y ahorra **`45.02%` de energía (`2.53×` menor makespan)** frente al reparto equitativo bajo plazos estrictos; los choques de `1.5×` en un solo chip (`H4`) obedecen la cota exacta de grupo $1 + 0.5/N$ (**`+10.00%` en $N = 5$** frente a `+50.0%` en chip único, con `100%` de invarianza de resumen); y un compilador de políticas ordenado en `7` pasos dirige **`10,000 / 10,000`** núcleos ramificados de analizador/compromiso estrictamente a `parity_eligible = false`.

| Etiqueta | Alcance epistémico y de telemetría (`measured_j ⊥ reported_j ⊥ est_j ⊥ unmetered`) |
| :--- | :--- |
| **Medido (Flota en vivo)** | Ejecuciones reproducibles de Open Interface Engineering con resúmenes criptográficos (`SHA-256` + `BLAKE3`). La telemetría de hardware en este estudio pertenece estrictamente a `reported_j` (`IOReport` sin root vía `macmon pipe` en `macOS` sobre `Apple M3 Ultra`; `powercap` de `Linux` `intel-rapl:0/energy_uj` y `amdgpu` hwmon en `AMD Zen 5` e `Intel Core i9-13900H`), nunca sumada ni confundida con derivación DC externa `measured_j` (`TI INA238` en `Jetson Thor`), modelo `SPICE` `est_j` ni reproducciones de software `unmetered`. |
| **Literatura / Reportado** | Mediciones revisadas por pares de sistemas, tolerancia a fallos o circuitos reportadas por autores externos en sus propios bancos de pruebas (`uBFT`, `Chop Chop`, `Contagion`, `HeteroMosaic`, `ParaVerser`, `MEEK`, `CENTAUR`, `Occamy`). |
| **Reportado por empresa** | Especificaciones de silicio, precios o envolventes de bastidor divulgados por fabricantes (`Apple`, `AMD` / `Taalas`, `Marvell` / `Penguin Solutions`), señalando explícitamente las cifras informales no verificadas cuando las divulgaciones primarias las omiten. |
| **Proyección** | Cotas analíticas de escalado condicionadas a parámetros declarados (como la mejora generacional de `Apple M6` o los denominadores demográficos de mediados de 2026 de `UN WPP 2024`). |

---

<div id="1-ownership-capability-boundaries-and-forty-years-of-single-system-image-lessons" class="anchor-alias" aria-hidden="true"></div>

## 1. Propiedad, fronteras de capacidad y cuarenta años de lecciones de Imagen Única de Sistema

<div id="11-why-compute-access-beats-artificial-moatsand-how-private-data-changes-the-cost-equation" class="anchor-alias" aria-hidden="true"></div>

### 1.1 Por qué el acceso al cómputo supera a los fosos artificiales y cómo los datos privados cambian la ecuación de costes

Tratar la orquestación de cómputo como una capa propietaria de extracción de rentas repite el error central del cautiverio en la nube: los usuarios ceden la custodia tanto de su hardware como de su contexto privado para volver a alquilar puntos finales por lotes. Bajo la arquitectura de Silicio Líquido, **el acceso al cómputo es el producto y un foso no lo es**:

1. **El metal en propiedad permanece bajo soberanía del propietario local.** Participar en un grupo doméstico, de laboratorio, empresarial o cívico jamás transfiere credenciales root ni visibilidad ambiental del sistema de archivos `POSIX`. Cada participante conserva revocación unilateral instantánea (`revoke_cdt_and_zeroize`).
2. **Los sandboxes de capacidades con denegación por defecto son la única unidad de planificación.** El trabajo llega únicamente como morfismos acotados `LIQB1` de `64` bytes ([`/papers/liquid-language/`](/papers/liquid-language/)) o `WAIOS-SLS-ZC1` ([`/papers/liquid-silicon/`](/papers/liquid-silicon/)) que se ejecutan dentro de dominios de protección `seL4` (`perms = "r"` sobre extensiones de entrada, cero sockets de red ambientales) o cápsulas deterministas `wasm32-wasip1`.
3. **Termodinámica franca de los datos privados (impuesto criptográfico de $10^3\times$-$10^5\times$ frente a verificación previa local de `~1.01×`).** Cuando las entradas son públicas o compartidas dentro de la flota local de confianza de un propietario (como los Mac y estaciones Linux de un estudio), el trabajo se fragmenta libremente entre nodos mediante paridad `MDS` o quórums escalonados. Cuando las entradas contienen estado personal, clínico o sensorial `BCI` sensible ([`/papers/sensory-channel-collapse-bci-intent/`](/papers/sensory-channel-collapse-bci-intent/)), externalizar fragmentos en claro hacia nodos terceros no confiables filtra texto plano, mientras que envolver `GEMM` densas dentro de cifrado completamente homomórfico (`FHE`) o pruebas de aprendizaje automático de conocimiento cero (`zkML`) infla la energía y la latencia entre **$10^3\times$ y $10^5\times$** [1]. El RAID computacional enuncia esta frontera con claridad en lugar de ocultarla: las cargas privadas permanecen en metal controlado por el propietario (usando pesos públicos o Mill Cores públicos obtenidos vía `CAS`) y se apoyan en limpieza local de Freivalds de `~1.01×` o aislamiento de capacidades en enclave de confianza en lugar de quemar `10,000×` julios de probador en pares no confiables.

<div id="12-historical-audit-nine-single-system-image-ssi-and-pool-architectures-19852026" class="anchor-alias" aria-hidden="true"></div>

### 1.2 Auditoría histórica: nueve arquitecturas de Imagen Única de Sistema (`SSI`) y grupos de cómputo (`1985-2026`)

Antes de diseñar un grupo de cómputo distribuido, deben afrontarse con honestidad cincuenta años de historia de los sistemas operativos. Todo sistema que intentó hacer que computadoras separadas fingieran compartir RAM uniforme de nanosegundos sobre cables comerciales chocó contra el mismo muro físico; todo sistema que perduró respetó fronteras explícitas de acoplamiento:

| Sistema y época | Mecanismo arquitectónico | Dónde tuvo éxito | Por qué se estancó o dónde yace su frontera física |
| :--- | :--- | :--- | :--- |
| **`MOSIX`** (`1985-2018`) [2] | Migración transparente de procesos UNIX/Linux a nivel de núcleo (`fork` + balanceo dinámico de carga) | Procesos por lotes gruesos ligados a CPU migraban limpiamente en clústeres universitarios | Hilos de memoria compartida, regiones `mmap`, contextos de GPU y sockets `IPC` activos anclaban los procesos a su nodo origen |
| **`Sprite`** (`UC Berkeley`, `1988`) [3] | Sistema de archivos de red compartido + desalojo/migración de procesos hacia estaciones de trabajo ociosas | Cosechó ciclos ociosos de estaciones con caché rápida de archivos remotos | Cada llamada al sistema remota se reenviaba de vuelta a la estación origen, creando cuellos de botella de coordinador bajo cargas intensivas en I/O |
| **`Amoeba`** (`1990`) [4] | Micronúcleo + objetos de capacidad criptográfica + grupo compartido de procesadores en bastidor | Seguridad limpia por capacidades (`port + rights + random check field`) y `RPC` rápida | Exigía abandonar aplicaciones `POSIX`; carecía de memoria de aceleradores de copia cero o codificación algebraica de fallos |
| **`Plan 9`** (`Bell Labs`, `1990-1995`) [5] | Espacios de nombres por proceso que montan servidores remotos de `CPU`, almacenamiento y dispositivos sobre `9P` | Sobrevivió conceptualmente en espacios de nombres de Linux y `WASI` al mantener explícita la distribución | Nunca intentó fragmentación subnúcleo de tensores, planificación de conjunto de trabajo GPU ni verificación bizantina de silicio |
| **`Kerrighed` / `OpenSSI`** (`2001-2010`) [6] | Ilusión completa de un único kernel Linux (`PID`s, `IPC`, `DSM` por fallo de página en software) | Ejecutaba guiones multiproceso sin modificar como una sola máquina virtual | Colapsó bajo el desgaste de parches profundos del kernel Linux y el rebote de fallos de página de `4 KB` (`false sharing`) sobre Ethernet |
| **`SGI Altix`** (`NUMAlink`, `2003-2011`) | Tejido propietario `ccNUMA` coherente en caché en hardware a través de cientos de zócalos | Cargas remotas de línea de caché submicrosegundo para códigos `HPC` de memoria compartida | Coste extremo de tejido propietario y **cero contención de fallos**: un único fallo `ECC` o de kernel irrecuperable derribaba todo el `SSI` multibastidor |
| **`HTCondor`** (`1988-presente`) [7] | Emparejamiento por capacidades ClassAd + punto de control/migración de trabajo completo en máquinas ociosas | `38` años de longevidad en producción en laboratorios nacionales sobre trabajos independientes gruesos | Planifica trabajos completos (`minutos-horas`), no inferencia interactiva subsegundo ni teselas matriciales codificadas |
| **`BOINC`** (`2004-presente`) [8] | Grupo voluntario planetario con replicación multianfitrión redundante (`Compare-2/3`) | Validó la agregación de hardware de consumo no confiable entre millones de anfitriones | Restringido a tareas vergonzosamente paralelas; discrepancias en coma flotante IEEE-754 forzaron validadores ad hoc difusos (`homogeneous redundancy`) |
| **`mac-ssi`** (`OpenIE`, `2026`, `Medido`) | Despacho de proceso completo `ssi run`; planificador de fragmentos de conjunto de trabajo Metal `ssi serve` (`75%-93%` `RAM`); `DSM` `MOESI` por `SIGBUS` `ssi-memory`; motor Metal mononodo `g52` | Grupo de `4` Mac de `608 GB`; `120B-Q3` a **`40 tok/s` (`1` nodo `M3 Ultra`)** y `22 tok/s` (`3` nodos); `DSM` `MOESI` verificada en hardware a **`177 MB/s`**; velocidad de núcleo mononodo `g52` `DSA` | Demostró empíricamente que fragmentar un modelo de `66 GB` que cabe dentro de `1` nodo entre `3` nodos pierde **`45%` de velocidad (`40 -> 22 tok/s`)**, y la `DSM` `TCP` a `177 MB/s` queda **`14,124×` por debajo** de `2.5 TB/s` de `UltraFusion` |

El veredicto histórico es inequívoco: **el motor Metal mononodo `g52` de `mac-ssi` y la colocación gruesa `ssi run` triunfan exactamente por la misma razón física por la que triunfaron `Plan 9`, `HTCondor` y `BOINC`, mientras que la fragmentación en tubería ingenua de 3 nodos de un modelo residente en 1 nodo pierde velocidad exactamente por la misma razón por la que se estancó la `DSM` por fallo de página de `Kerrighed`.** La física de interconexiones prohíbe tratar un cable de `10 GB/s` como silicio de `2,500 GB/s`.

---

<div id="2-computational-raid-matrix-granularity-boundaries-and-freedom-to-operate" class="anchor-alias" aria-hidden="true"></div>

## 2. Matriz de RAID computacional, fronteras de granularidad y libertad de operación

<div id="21-mapping-storage-raid-onto-exact-ring-computational-morphisms" class="anchor-alias" aria-hidden="true"></div>

### 2.1 Mapeo del RAID de almacenamiento sobre morfismos computacionales en anillos exactos

El RAID clásico de almacenamiento (Patterson, Gibson y Katz, 1988 [9]) sustituyó discos únicos costosos de mainframe por matrices de unidades comerciales gobernadas por reglas explícitas de fragmentación, espejado, paridad y limpieza (`scrubbing`). Generalizar el RAID desde bloques pasivos de bytes hasta **morfismos computacionales** activos $y = F(x)$ exige un prerrequisito fundacional establecido en Liquid Silicon ([`/papers/liquid-silicon/`](/papers/liquid-silicon/)): **anillos enteros/racionales exactos ($H_{\text{proc}} = 0$)** para que fabricantes de silicio independientes emitan salidas idénticas bit a bit ante entradas idénticas. Una vez que $H_{\text{proc}} = 0$ se cumple, emergen seis niveles distintos de **RAID computacional** (`Figura 1`):

| Nivel de RAID computacional | Análogo de almacenamiento | Mecanismo de cómputo sobre morfismos $H_{\text{proc}} = 0$ | Tolerancia a bizantinos / rezagados | Energía nominal de cómputo frente a `1×` ejecución única | Clase de núcleos elegible |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **`RAID 0`** · *Banda `LP` por capacidades* | Fragmentación en bloques | Particionar teselas/lotes independientes $x_i$ mediante programa lineal $\min \sum x_i (e_{\text{comp},i} + e_{\text{move},i})$ s.t. $x_i / r_i \le D$ | $f = 0$ (acelerador por plazo y desbordamiento de memoria; emparejar con `Scrub` o `RAID 5`) | `1.00×` local; `1.05×` bajo $D$ estricto (`45.0%` por debajo del reparto equitativo) | Teselas paralelas en datos, prellenado por lotes o modelos que exceden el conjunto de trabajo de un solo anfitrión ($W_{\text{mem}} > M_1$) |
| **`RAID 1`** · *Quórum escalonado* | Espejado de discos | `Compare-3` entre 3 fabricantes distintos; escalar a `3-of-5` (`resolve_bft_quorum_5`) solo ante discordancia de resumen | Repara $f = 2$ fallos bizantinos arbitrarios/colusorios (grupo $2f + 1 = 5$) | **`3.005×`** (recorte de `39.9%` homogéneo / **`72.9%` heterogéneo** frente a `5.0×` `Always-5`) | **Universal** en todos los núcleos deterministas, incluidos analizadores ramificados, compuertas `SAT`/`LRAT` y compromisos `seL4` |
| **`RAID 5`** · *Paridad codificada `MDS`* | Bandas de paridad única/múltiple | Codificación sistemática `MDS` de bloques de filas Reed-Solomon / Cauchy $N = K + 2f$ sobre $\mathbb{F}_{2^{61}-1}$ [10, 11] + decodificación Berlekamp-Welch [12] | Repara $f$ corrupciones bizantinas desconocidas **o** $2f$ borrados de rezagados en `0` reintentos | **`1.503×`** ($K=8,N=12$) a **`2.002×`** ($K=4,N=8$) con $f = 2$ | Operadores lineales y bilineales (`GEMM` `int8` / ternaria, convoluciones, proyecciones `KV`; $\deg = 1$) |
| **`RAID 6`** · *`LCC` de Lagrange* | Paridad polinómica dual/generalizada | `Lagrange Coded Computing` [13] evaluando un polinomio $F$ de grado $\deg$ en $N \ge (K-1)\deg + S + 2A + 1$ puntos | Repara $A$ adversarios bizantinos **y** $S$ rezagados simultáneamente | **`2.750×`** en $K=4, \deg=2, A=2, S=0$ ($N = 11$) | Núcleos polinómicos de grado acotado (norma cuadrática $\deg = 2$ / formas bilineales; cambia a `RAID 1` en $\deg \ge 3$) |
| **`Scrub`** · *Freivalds con semilla secreta* | Limpieza de medios en segundo plano | Un trabajador calcula $C = AB$; el verificador comprueba $A(Br^{(t)}) \equiv Cr^{(t)} \pmod{2^{61}-1}$ para $2f+1$ semillas secretas poscompromiso [14] | Captura **cualquier** matriz falsificada con probabilidad $1 - (2^{61}-1)^{-(2f+1)}$, escalando en caso de fallo | **`1.0057×`** ($n = 4096$) a **`1.031×`** ($n = 512$) a $p_{\text{fault}} = 10^{-3}$ | Tareas asimétricas pesadas en cómputo y baratas en verificación (`GEMM`, `SAT`->`LRAT`, síntesis->comprobación de testigo `CEGIS`) |
| **`Hot Spare`** · *Reproducción `CAS` y escudo* | Reconstrucción con disco de reserva | Extensiones `BLAKE3` `WAIOS-SLS-ZC1` direccionadas por contenido (enlace `2.92 ns`) + sustitución heterogénea $1 + (\alpha - 1)/N$ | Conmutación sin estado instantánea entre nodos `ARM64` y `x86_64` | `0` cómputo en espera; escudo de varianza de flota $1 + 0.5/N$ | Mill Cores sin estado/con punto de control, habilidades `SLS` solidificadas y cachés `WLIQKV01` desagregadas |

![Figura 1: Taxonomía de RAID computacional, multiplicadores de energía y cuatro niveles de granularidad de ejecución](/figures/computational-raid/raid-compute-taxonomy-and-granularity.svg)

<div id="22-four-level-coupling-granularity-principle-instruction--kernel--function--program" class="anchor-alias" aria-hidden="true"></div>

### 2.2 Principio de granularidad de acoplamiento en cuatro niveles (`Instrucción / Núcleo / Función / Programa`)

Que una primitiva de RAID computacional gane o retroceda viene gobernado por la razón entre trabajo aritmético y transferencia por interconexión en cuatro granularidades físicas:

1. **Nivel 1: Instrucción / Línea de caché / `DSM` por fallo de página (`< 1 ns` de cómputo frente a `10-200 µs` de fallo por cable):** Un `Apple M3 Ultra` mueve datos a través de su interposer en paquete `UltraFusion` a **`2,500 GB/s`** (`2.5 TB/s`). Un cable directo `Thunderbolt 5` (`TB5`) entrega `80 Gbps` (**`10 GB/s` en cada sentido**, un **abismo de ancho de banda de `250×`**), `USB4` (`30 Gbps`) entrega **`3.75 GB/s`** (abismo de `667×`), y la `DSM` por fallo de página `SIGBUS` `MOESI` de `mac-ssi` sobre `IP`/`TCP` alcanza **`177 MB/s`** (**`14,124×` por debajo de `UltraFusion`**). En consecuencia, la tolerancia a fallos a nivel de instrucción pertenece estrictamente en dado mediante módulos `RRNS` de `6` canales $\{241, 247, 251, 253, 255, 256\}$ ([`/papers/liquid-silicon/`](/papers/liquid-silicon/)), nunca sobre sockets de red.
2. **Nivel 2: Núcleo de operador grueso (`n >= 4096` tesela `GEMM` o capa con desbordamiento de capacidad):** Una `GEMM` $n \times n$ realiza $2n^3$ operaciones sobre $3n^2$ bytes ($O(n)$ de intensidad aritmética). Fragmentar sobre `TB5` o `USB4` pierde velocidad y energía siempre que el modelo ya quepa en el conjunto de trabajo GPU de un anfitrión (`mac-ssi` `120B-Q3` `40 -> 22 tok/s`), pero gana decisivamente cuando o bien **la capacidad de memoria desborda** ($W_{\text{mem}} > M_1$, como modelos `400B-600B` en `608 GB`) o bien un **plazo estricto de latencia** ($D < W / r_1$) exige caudal paralelo de teselas emparejado con `Scrub` (`Freivalds`) o `RAID 5` (`MDS` paridad).
3. **Nivel 3: Función de capacidad / Morfismo de habilidad (`Sandbox LIQB1 / WAIOS-SLS-ZC1`):** Morfismos autocontenidos (entradas de `64 B` a `256 KB`, recibos `BLAKE3` de `32 B`) ejecutados dentro de dominios de protección `seL4` o cápsulas `WASI` representan el **punto óptimo primario** para quórums escalonados `RAID 1`, continuaciones especulativas $K = 4$ y reproducción `Hot Spare` entre ISAs.
4. **Nivel 4: Programa completo / Unidad de trabajo por lotes (`ssi run`, `HTCondor`, `BOINC`):** Cero barreras de red a mitad de ejecución; la colocación de trabajo completo en el anfitrión ocioso de menor energía incurre en una sobrecarga de interconexión casi nula.

<div id="23-freedom-to-operate-fto-boundary-storageserver-rais-vs-algebraic-coded-compute" class="anchor-alias" aria-hidden="true"></div>

### 2.3 Frontera de Libertad de Operación (`FTO`): `RAIS` de almacenamiento/servidor frente a cómputo algebraico codificado

Una demarcación técnica y legal nítida separa la redundancia de servidores de almacenamiento/dispositivo del RAID computacional algebraico:

- **Redundancia de almacenamiento y dispositivos de servidores virtuales (`RAIS`):** La patente concedida `US 12,710,880 B2` y su continuación `US 2026/0377069 A1` asignadas a *Deeply Human Inc.* ("Redundant Array of Independent Servers") abordan la distribución y reconstrucción de **bloques de datos almacenados, volúmenes de estado de servidores virtuales y bandas de paridad de controlador de almacenamiento** entre servidores conectados en red como sustituto de conmutación por fallo de hardware/almacenamiento para RAID a nivel de disco.
- **RAID computacional algebraico sobre morfismos de anillo exacto:** Ninguna de las primitivas de este estudio fragmenta volúmenes pasivos de disco ni imágenes de bloques de máquinas virtuales. En su lugar, el RAID computacional descansa directamente sobre **ciencia de la computación matemática de dominio público con décadas de antigüedad**: verificación aleatoria de identidad polinómica de matrices (`Freivalds`, `1979` [14]), interpolación polinómica en cuerpos finitos y decodificación de localizadores de errores (`Reed & Solomon`, `1960` [10]; `Berlekamp & Welch`, `1986` [12]), suma de comprobación matricial `ABFT` (`Huang & Abraham`, `1984` [15]), álgebra lineal distribuida codificada `MDS` (`Lee et al.`, `2018` [11]), `Lagrange Coded Computing` (`Yu et al.`, `2019` [13]) y micronúcleos de capacidades formalmente verificados (`seL4`, `Klein et al.`, `2009` [16]). Operar sobre morfismos sin estado acotados por capacidades con verificación de recibos `BLAKE3` y planificación energética de Landauer ocupa un dominio matemático ortogonal fundamentado en el estado de la técnica previo.

---

<div id="3-thermodynamic-selection-rule-crossover-inequalities-and-the-7-step-policy-compiler" class="anchor-alias" aria-hidden="true"></div>

## 3. Regla de selección termodinámica, desigualdades de cruce y el compilador de políticas de 7 pasos

<div id="31-landauer-multiple-objective-equations-12-and-three-exact-crossover-inequalities" class="anchor-alias" aria-hidden="true"></div>

### 3.1 Objetivo de Múltiplo de Landauer (`Ecuaciones 1-2`) y tres desigualdades exactas de cruce

Para ordenar esquemas de tolerancia a fallos sin heurísticas arbitrarias, cada esquema candidato $s$ que satisface el contrato objetivo de fallos/rezagados $(f, S)$ y la frontera de confidencialidad $\mathcal{C}$ se tasa por su **Múltiplo de Landauer** adimensional $\Lambda_s$ relativo al piso termodinámico de compromiso de bit a temperatura ambiente `CODATA 2022` (`300 K`) ($k_B T_{\text{amb}} \ln 2 = 2.870979\text{ zJ/bit}$) [17]:

$$
\Lambda_s = \frac{E_s}{B \cdot k_B T_{\text{amb}} \ln 2} \tag{1}
$$

donde $B$ denota el número de bits útiles de salida comprometidos hacia el llamador y $E_s$ es la energía total esperada del esquema $s$ dentro de una única clase homogénea de telemetría (`measured_j`, `reported_j` o `est_j`). Entre los esquemas válidos $\mathcal{S}_{\text{valid}}(f, S, \mathcal{C})$ que cumplen el techo residual de fallos no detectados $\varepsilon_{\text{accept}}$ y el plazo de latencia $D$, el esquema óptimo $s^*$ resuelve:

$$
s^* = \arg\min_{s \in \mathcal{S}_{\text{valid}}(f, S, \mathcal{C})} \Lambda_s \quad \text{subject to} \quad P_{\text{undetected}}(s) \le \varepsilon_{\text{accept}}, \quad T_{\text{makespan}}(s) \le D \tag{2}
$$

Al evaluar la Ecuación `(2)` se obtienen **tres desigualdades cerradas de cruce** (`/data/liquid-raid/policy-compiler-and-landauer.json`):

1. **Desigualdad 1: Verificar primero (`Scrub`) domina a la Paridad Codificada (`RAID 5`) siempre que exista verificación asimétrica barata:**
   $$E_{\text{single}} + (2f + 1)E_{\text{verify}} + p_{\text{fault}} E_{\text{recover}} < \frac{K + 2f}{K} E_{\text{single}} + E_{\text{encode}} + p_{\text{fault}} E_{\text{decode}}$$
   Para `GEMM` $n \times n$ en $n = 4096$, $f = 2$ y $p_{\text{fault}} = 10^{-3}$, $(2f+1) = 5$ comprobaciones de Freivalds cuestan $\frac{15}{4096} E_{\text{single}} = 0.00366 E_{\text{single}}$ más $0.002 E_{\text{single}}$ de recuperación esperada = **`1.0057×`**, superando al `MDS` $K = 8, N = 12$ (`1.503×`) en un **`33.1%`** y al espejado estático de `5` vías (`5.000×`) en un **`79.89%`**.
2. **Desigualdad 2: La Paridad Codificada (`RAID 5` / `RAID 6` `LCC`) domina al Espejo Escalonado (`RAID 1`) cuando la verificación exige reevaluación y el grado polinómico $\deg$ es pequeño:**
   $$\frac{(K - 1)\deg + S + 2f + 1}{K} E_{\text{single}} + E_{\text{codec}} < \Bigl(3 + 2\bigl(1 - (1 - p_{\text{fault}})^3\bigr)\Bigr) E_{\text{single}}$$
   Cuando no existe verificador subcúbico (por ejemplo, flujos matriz-vector o bloques polinómicos multicapa donde comprobar la salida equivale a la evaluación completa), `MDS` lineal ($\deg = 1, S = 0, f = 2 \implies (K+4)/K = 1.50\times\text{-}2.00\times$) y `LCC` cuadrático ($\deg = 2, K = 4, f = 2 \implies 11/4 = 2.75\times$) superan a `Compare-3 -> 5` (`3.005×`), mientras que polinomios cúbicos o superiores ($\deg \ge 3 \implies 14/4 = 3.50\times > 3.005\times$) y ramas no polinómicas cruzan hacia **`RAID 1` Espejo Escalonado**.
3. **Desigualdad 3: La Fragmentación `LP` por Capacidades (`RAID 0`) se activa únicamente ante desbordamiento de capacidad o plazos estrictos:**
   $$\text{Stripe to node } i > 1 \iff \bigl(W_{\text{mem}} > M_1\bigr) \;\lor\; \left(\frac{W}{r_1} > D\right), \quad x^* = \arg\min_{x \ge 0} \sum_{i=1}^{m} x_i (e_{\text{comp},i} + e_{\text{move},i}) \;\;\text{s.t.}\;\; \frac{x_i}{r_i} \le D,\; \sum_{i=1}^{m} x_i = W$$
   Dado que $\sum_i (x_i / W)(e_{\text{comp},i} + e_{\text{move},i}) \ge \min_i e_{\text{comp},i}$, fragmentar a través de enlaces remotos con $e_{\text{move},i} > 0$ **nunca** reduce la energía no restringida cuando el nodo $1$ ya posee el menor $e_{\text{comp},1}$ y cumple el plazo $D$.

<div id="32-seven-step-ordered-policy-compiler-contract---energy---latency---supply" class="anchor-alias" aria-hidden="true"></div>

### 3.2 Compilador ordenado de políticas en siete pasos (`Contrato -> Energía -> Latencia -> Suministro`)

El entorno de ejecución compila cada descriptor de núcleo `.liq` o `WAIOS-SLS-ZC1` mediante una canalización lexicográfica determinista de `7` pasos que impone un orden estricto de prioridad (**`1. Contrato y Capacidades -> 2. Energía -> 3. Latencia -> 4. Suministro`**):

1. **Paso 1 (`Compuerta de Contrato / Capacidad`):** Verificar cotas explícitas de recursos `seL4` `CapDL` o `WASI`; rechazar de inmediato autoridad ambiental `POSIX` (`admitted = false`).
2. **Paso 2 (`Compuerta de Determinismo de Anillo Exacto`):** Comprobar $H_{\text{proc}} = 0$. Los núcleos en coma flotante con deriva de asociatividad `ULP` no pueden usar votación exacta de resúmenes entre fabricantes y se fijan a ejecución en arquitectura única o cotas de intervalo ([`/papers/numeric-regime-reconciliation/`](/papers/numeric-regime-reconciliation/)).
3. **Paso 3 (`Compuerta de Confidencialidad`):** Si las entradas portan etiquetas privadas/sensibles, prohibir fragmentación externa no confiable; seleccionar `Scrub` local en metal en propiedad (`~1.01×`) salvo que se autorice un presupuesto explícito de `FHE`/`zkML` ($10^3\text{-}10^5\times$).
4. **Paso 4 (`Compuerta de Linealidad Algebraica y Elegibilidad de Paridad`):** Inspeccionar la entropía de ramificación del AST y el grado polinómico. Cualquier bifurcación dependiente de datos (`if`, acotación, flujo de control por tabla de búsqueda, fusión de tokenizador, paso `SAT`/`LRAT`) fuerza **`parity_eligible = false`**, excluyendo incondicionalmente `RAID 5` y `RAID 6`.
5. **Paso 5 (`Minimización de Energía de Landauer`):** Entre todos los esquemas que sobreviven a los Pasos 1-4, elegir $s^*$ minimizando $\Lambda_s$ (`Scrub` $<$ `MDS` $<$ `LCC deg-2` $<$ `Compare-3->5 escalonado` $<$ `Always-5 estático`).
6. **Paso 6 (`Fragmentación LP por Plazo`):** Resolver la Desigualdad 3 (`solve_capability_lp`), despertando nodos remotos estrictamente en orden ascendente de $e_{\text{comp},i} + e_{\text{move},i}$ solo hasta cerrar $D$ y $M_i$.
7. **Paso 7 (`Diversidad de Suministro Multifabricante y Reserva en Caliente`):** Asignar fabricantes de silicio distintos (`Apple`, `AMD`, `Intel`, `NVIDIA`, `Qualcomm`) a ranuras independientes de quórum para que ninguna errata microarquitectónica correlacionada ni choque de suministro de un solo chip comprometa el grupo.

---

<div id="4-live-three-vendor-hardware-execution-phase-0-telemetry--phase-1-digests" class="anchor-alias" aria-hidden="true"></div>

## 4. Ejecución en vivo en hardware de tres fabricantes (Telemetría `Fase 0` y Resúmenes `Fase 1`)

<div id="41-replacing-tdp--utilization-phase-0-and-fixture-strings-phase-1-on-live-fleet-metal" class="anchor-alias" aria-hidden="true"></div>

### 4.1 Sustitución de `TDP × Utilización` (`Fase 0`) y cadenas fijas (`Fase 1`) en metal de flota en vivo

Estimaciones preliminares anteriores de clúster solían aproximar la energía mediante `TDP × utilización` y probaban combinadores independientes `#![no_std]` de quórum en `ucb-silicon` sobre cadenas deterministas de banco de pruebas (`"mill-core-step-canonical"`). Para cerrar ambas brechas simultáneamente:

- **`Fase 0` (Telemetría de contadores hardware sin root):** En `macOS arm64`, nuestro arnés transmite telemetría energética hardware `IOReport` cada `100 ms` sin privilegios root mediante `macmon pipe` (`chip_power`, `cpu_power`, `gpu_power`, `sys_power` -> `reported_j`). En `Linux x86_64`, lee contadores exactos de microjulios de paquete hardware antes y después de la ejecución del núcleo desde `/sys/class/powercap/intel-rapl:0/energy_uj` junto con telemetría `amdgpu` `/sys/class/hwmon/*/power1_average` cada `25 ms` (`reported_j`), limpiando todos los artefactos temporales de compilación en `/tmp` al salir.
- **`Fase 1` (Ejecución en vivo `W1`-`W4` en tres fabricantes y quórum):** El `2026-12-03 UTC`, núcleos enteros idénticos en C11 (`-O3`, `ARM64 NEON` nativo en `Apple clang 21.0.0` frente a `x86_64 AVX2` en `Ubuntu clang 21.1.8`) se ejecutaron en vivo por `SSH` en tres máquinas físicas de tres fabricantes de silicio rivales (`/data/liquid-raid/live-cross-vendor-digests.json`):
  1. **Fabricante 1 (`Apple`):** `Mac-Studio-M3-Ultra-256GB.local` (`Darwin 27.2.0 arm64`, **`Apple M3 Ultra`**, `256 GiB` `UMA`).
  2. **Fabricante 2 (`AMD`):** `framework-128gb-0001` (`Linux 7.0.0-44-generic x86_64`, **`AMD Ryzen AI Max+ 395 w/ Radeon 8060S`**, `128 GiB`).
  3. **Fabricante 3 (`Intel`):** `djc-asus-rog` (`Linux 7.0.0-43-generic x86_64`, **`13th Gen Intel Core i9-13900H`**).

| Carga en vivo (`Fase 1`) | `Apple M3 Ultra` (`arm64` `IOReport` `reported_j`) | `AMD Ryzen AI Max+ 395` (`x86_64` `RAPL` `reported_j`) | `Intel Core i9-13900H` (`x86_64` `RAPL` `reported_j`) | Resúmenes idénticos en vivo en 3 fabricantes `BLAKE3` y `SHA-256` (`0` bits de deriva) |
| :--- | :--- | :--- | :--- | :--- |
| **`W1` Mariposa canónica `(3,4,5)`** (`dim = 4096`, `12` capas, `32 KB`) | **`0.027 ms`** (`0.0028 J` `reported_j`) | `0.095 ms` (`0.0888 J` `reported_j`) | `0.075 ms` (`0.1182 J` `reported_j`) | `BLAKE3`: `bd46d6925ab260c7...` · `SHA-256`: `e9a284015ea76a99...` (**3/3 + Python exacto**) |
| **`W1` Mariposa sostenida de `8` ternas** (`dim = 4096`, `25,000` pasadas encadenadas) | **`906.69 ms`** (**`99.31 J`**, `3.97 mJ/pasada`) | `5,737.56 ms` (`331.15 J`, `13.25 mJ/pasada`) | `5,509.07 ms` (`307.61 J`, `12.30 mJ/pasada`) | `BLAKE3`: `8211a656f4e2e71d...` · `SHA-256`: `572ddcff86c5ac60...` (**3/3 exacto**) |
| **`W2` `GEMM Int8 × Ternaria`** (`n = 512`, `160` pasadas, `1.05 MB`) | **`360.31 ms`** (**`37.65 J`**, **`0.235 J/GEMM`**) | `2,822.83 ms` (`224.79 J`, `1.405 J/GEMM`) | `3,092.31 ms` (`105.98 J`, `0.662 J/GEMM`) | `BLAKE3`: `b65079d3e187634f...` · `SHA-256`: `97727dd81e7eefdd...` (**3/3 exacto**) |
| **`W3` `GEMM Int8 × Ternaria` en teselas** (`512 × 4096 × 4096` tesela, `2` pasadas, `8.39 MB`) | **`391.41 ms`** (**`37.33 J`**, **`18.66 J/tesela`**) | `2,129.22 ms` (`130.59 J`, `65.30 J/tesela`) | `2,478.74 ms` (`109.73 J`, `54.86 J/tesela`) | `BLAKE3`: `b607557df922a974...` · `SHA-256`: `f15262d9b22491bf...` (**3/3 exacto**) |
| **`W4` Decodificación Mill-Core de `64` tokens** (`d = 512`, `vocab = 4096`, `120` flujos = `7,680` tok) | `8,981.39 ms` (`922.39 J`, `120.1 mJ/tok`) | `5,761.30 ms` (`363.51 J`, `47.3 mJ/tok`) | **`5,167.70 ms`** (**`209.30 J`**, **`27.3 mJ/tok`**) | `BLAKE3`: `18db1da15ca03b7f...` · `SHA-256`: `de87a83f8651ec3a...` (**3/3 exacto**, tokens `[8,7,7,0,0,9,8,12...]`) |

Dos resultados empíricos destacan de inmediato (`Figura 2`):

1. **Cierre real de quórum `3-of-4` ($f = 1$) y `3-of-5` ($f = 2$) entre 3 fabricantes (`10,000 / 10,000` ensayos):** Dado que `Apple`, `AMD` e `Intel` producen independientemente resúmenes idénticos de `256` bits en las cinco cargas (y `W1` coincide carril por carril con una referencia independiente en Python puro: `[497, 2661, -3975, 12552, -44752, -1273, -17272, 71496]`), alimentar esos tres resúmenes físicos de fabricantes en vivo directamente a `resolve_bft_quorum_4` (`3` fabricantes en vivo + `1` fallo bizantino) y `resolve_bft_quorum_5` (`3` fabricantes en vivo + `2` fallos bizantinos simultáneos colusorios o independientes) repara **`10,000 / 10,000` (`100.0%`)** de permutaciones aleatorias de ranura mientras rechaza el `100%` de las divisiones `2-of-4` y brechas de tres fallos `2-of-5`.
2. **Prueba en vivo de que `TOPS` pico fracasa entre formas de carga:** `Apple M3 Ultra` domina las cargas `GEMM` vectorizables en `SIMD` y mariposas de ancho `4096` (`W1`-`W3`) por **`5.4×` a `7.8×` en velocidad de reloj** y **`3.3×` a `6.0×` menor `reported_j`** (`0.235 J` frente a `1.405 J` en `W2`). Sin embargo, en `W4` (un bucle autorregresivo estrictamente mononúcleo y serial limitado por división entera truncante de `64` bits), los núcleos `x86_64` de alto turbo (`Intel Core i9-13900H` con **`209.30 J`** y `AMD Ryzen AI Max+ 395` con **`363.51 J`**) superan al `M3 Ultra` (`922.39 J`, donde mantener despierto un paquete `UMA` de `32` núcleos y `256 GB` para un solo hilo escalar consume `~102.7 W` de potencia de chip) por **`4.41×` y `2.54×` menor `reported_j`**. Únicamente tablas en vivo de `reported_j` / `measured_j` indexadas por carga, nunca `TOPS` pico, dirigen tanto `W3` como `W4` hacia su verdadero mínimo energético.

![Figura 2: Recibos de identidad bit a bit en hardware en vivo de tres fabricantes y benchmarks de inyección de fallos H0-H4](/figures/computational-raid/live-cross-vendor-quorum-and-falsifiers.svg)

---

<div id="5-falsifiable-evaluation-h0h4-and-negative-control-10000-trials-each" class="anchor-alias" aria-hidden="true"></div>

## 5. Evaluación falsable: `H0`-`H4` y Control Negativo (`10,000` ensayos cada uno)

Cada hipótesis en `scripts/liquid-raid/run_computational_raid_experiments.py` (`master_seed = 20261203`, `10,000` ensayos por esquema, reproducción determinista verificada vía `--verify-replay`) somete a prueba una compuerta cuantitativa concreta:

<div id="51-h0-escalating-mirror-compare-3---escalate-5-vs-always-5" class="anchor-alias" aria-hidden="true"></div>

### 5.1 `H0` Espejo Escalonado (`Compare-3 -> Escalate-5` frente a `Always-5`)

Bajo un modelo de amenaza bizantina $f = 2$ en un grupo de `5` fabricantes, ejecutar inicialmente solo `2` réplicas es inseguro frente a colusión porque dos nodos bizantinos coludidos podrían acordar un resumen falsificado. Ejecutar **`3` nodos de fabricantes independientes (`Compare-3`)** cierra esa brecha por aritmética del palomar: si como máximo $f = 2$ nodos del grupo de `5` son defectuosos, cualesquiera `3` nodos unánimes contienen al menos $3 - 2 = 1$ nodo honesto, haciendo que el acuerdo unánime de `3` vías sea exacto sin falsa aceptación. Solo cuando la Etapa 1 observa desacuerdo despierta el coordinador a los nodos `4` y `5` para ejecutar `resolve_bft_quorum_5` (`/data/liquid-raid/h0-escalating-mirror.json`):

- **`SDC` nominal ($p_{\text{fault}} = 10^{-3}$):** Escala en `26 / 10,000` ensayos (`3.0052×` frente a `5.000×` energía homogénea = **`39.90%` de reducción**, superando la compuerta `>= 35%`; y **`72.89%` de reducción en `reported_j`** [`1.196 J` frente a `4.413 J`] al ordenar primero los `3` anfitriones de la flota con menos julios), con **`0 / 10,000` fallos no detectados**.
- **Ataques bizantinos colusorios hostiles $f = 2$ del `5%` + fallos aleatorios $10^{-2}$:** Escala en `765 / 10,000` ensayos, ahorrando aún **`36.94%` en homogéneo** y **`67.49%` en heterogéneo** de energía con **`0 / 10,000` fallos no detectados**. (En grupos no colusorios $f = 1$, `Compare-2 -> Escalate-3` usa `2.0022` réplicas = **`49.95%` por debajo de `BFT` de `4` vías** y `33.26%` por debajo de `Always-3`.)

<div id="52-h1-coded-parity-mds-coded-integerternary-gemm-over-mathbbf_261-1" class="anchor-alias" aria-hidden="true"></div>

### 5.2 `H1` Paridad Codificada (`GEMM` entera/ternaria codificada `MDS` sobre $\mathbb{F}_{2^{61}-1}$)

Particionar las activaciones `int8` $A$ en $K$ bloques de filas y evaluar fragmentos polinómicos $\tilde{A}_s = \sum_{m=0}^{K-1} A_m x_s^m \pmod{2^{61}-1}$ en $N = K + 2f$ trabajadores ($f = 2$) permite que cada trabajador calcule `1 / K` de una `GEMM`. Al retorno, una proyección aleatoria fresca de columna $r \in \mathbb{F}_{2^{61}-1}^{n}$ colapsa los síndromes matriciales en una palabra código de Reed-Solomon 1D resuelta mediante localización de errores de Berlekamp-Welch (`berlekamp_welch_locate_2_errors`) seguida de interpolación exacta de Lagrange (`/data/liquid-raid/h1-coded-matmul-mds.json`):

- **`K = 4, N = 8` ($f = 2$ bizantinos o $2f = 4$ rezagados):** Cuesta **`2.0020×`** operaciones de una sola `GEMM` = **`0.4004×` de la energía del espejo de `5` vías** (`59.96%` de ahorro, compuerta `<= 0.5×` superada), recuperando enteros con signo exactos en **`10,000 / 10,000`** ensayos bizantinos de ubicación desconocida y de borrado de `4` fragmentos (`0` corrupciones no detectadas).
- **`K = 8, N = 12` ($f = 2$ bizantinos o $2f = 4$ rezagados):** Cuesta **`1.5029×`** operaciones de una sola `GEMM` = **`0.3006×` de la energía del espejo de `5` vías** (`69.94%` de ahorro), logrando nuevamente **`10,000 / 10,000`** recuperaciones exactas bit a bit (`0` corrupciones no detectadas).

<div id="53-h2-verify-first-secret-seed-freivalds-vs-forged-huangabraham-abft" class="anchor-alias" aria-hidden="true"></div>

### 5.3 `H2` Verificar Primero (`Freivalds con semilla secreta` frente a `ABFT de Huang-Abraham` falsificado)

El `ABFT` clásico de Huang-Abraham [15] comprueba sumas de filas y columnas usando un **vector de pesos fijo y públicamente conocido** $\mathbf{1} = (1, \dots, 1)^T$. En `10,000` ensayos adversarios (`/data/liquid-raid/h2-freivalds-verify-first.json`), un atacante inyecta perturbaciones en tablero de ajedrez $2 \times 2$ balanceadas ($\Delta_{i_1,j_1} = +\delta, \Delta_{i_1,j_2} = -\delta, \Delta_{i_2,j_1} = -\delta, \Delta_{i_2,j_2} = +\delta$) situadas dentro de los espacios nulos derecho e izquierdo de $\mathbf{1}$:

- **`ABFT` de Huang-Abraham con vector fijo:** Sufre **`10,000 / 10,000` (`100.0%`) falsas aceptaciones**: cada una de las matrices corruptas pasa silenciosamente ambos invariantes de suma por filas y por columnas.
- **Freivalds con semilla secreta poscompromiso ($2f + 1 = 5$ comprobaciones $\pmod{2^{61}-1}$):** Dado que $r^{(1)}, \dots, r^{(5)}$ se extraen de un CSPRNG *después* de que el trabajador comprometa $C'$, el adversario tiene probabilidad de solidez como máximo $(2^{61}-1)^{-5} = 1.53 \times 10^{-92}$. Freivalds con semilla secreta captura **`10,000 / 10,000` (`100.0%`)** de las matrices falsificadas (`0` falsas aceptaciones) a **`1.0057×`** la energía de una sola ejecución para $n = 4096$ (`18.768 J` frente a `18.663 J` en `M3 Ultra`, **`79.89%` por debajo de `Always-5`**) y **`1.0313×`** en $n = 512$ (`<< 1.2×` compuerta).

<div id="54-h3-capability-sized-lp-striping-vs-equal-split-and-mac-ssi-grounding" class="anchor-alias" aria-hidden="true"></div>

### 5.4 `H3` Fragmentación `LP` dimensionada por capacidades frente a reparto equitativo y anclaje en `mac-ssi`

Resolver el `LP` de capacidades sobre las tasas medidas `W3` de la flota (`Apple M3 Ultra` anfitrión local `UltraFusion` a `5.110 teselas/s`, `18.663 J/tesela`; `Apple M5 Max` sobre `TB5` de `10 GB/s` a `3.450 teselas/s`, `21.820 J/tesela` incluyendo `0.42 J` de energía de movimiento `TB5`; `AMD Ryzen AI Max+ 395` sobre `USB4` de `30 Gbps` a `0.939 teselas/s`, `66.247 J/tesela` incluyendo `0.95 J` de energía de movimiento; `/data/liquid-raid/h3-lp-capability-striping.json`) demuestra ambas mitades de la Desigualdad 3:

1. **Plazo holgado ($W = 100$ teselas, $D = 25.0\text{ s} \ge 19.57\text{ s}$):** El `LP` asigna **`100.0%` a `M3 Ultra` y `0.0%` a nodos remotos** (`1,866.3 J`), explicando cuantitativamente por qué `ssi serve` de `mac-ssi` cayó de **`40 tok/s` (`1` nodo `M3 Ultra`)** a **`22 tok/s` (`3` nodos `ggml-rpc`)** cuando `Super-120B-Q3` (`~66 GB`) ya cabía dentro del conjunto de trabajo Metal de `~238 GB` de un único Studio de `256 GB`.
2. **Plazo estricto ($W = 100$ teselas, $D = 14.0\text{ s} < 19.57\text{ s}$):** La ejecución en un solo nodo no puede cumplir $D$. El reparto ingenuo `Equal-Split` (`33.33` teselas cada uno) se atasca tras el nodo más lento (`35.49 s` de makespan = **`2.818 teselas/s`**, ¡incumpliendo el `SLA` de `14.0 s`!) mientras quema `3,557.7 J`. El `LP` por capacidades asigna `71.54` teselas a `M3 Ultra`, `28.46` teselas a `M5 Max` (`TB5`) y `0.0` al nodo `USB4`, cumpliendo $D = 14.0\text{ s}$ exactamente (**`7.143 teselas/s` = `2.535×` más rápido que la cota mínima del reparto equitativo**) a **`1,956.1 J` (`45.02%` de reducción energética**, y **`44.83%` de ahorro medio** en `10,000` plazos estrictos aleatorizados, muy por encima de la compuerta `> 15%`).

<div id="55-h4-15-single-chip-swap-shield-and-10000-trial-branchy-negative-control" class="anchor-alias" aria-hidden="true"></div>

### 5.5 `H4` Escudo de intercambio de un solo chip `1.5×` y Control Negativo ramificado de `10,000` ensayos

- **`H4` (Escudo de perturbación de flota `1 + 0.5/N`, `/data/liquid-raid/h4-chip-swap-shield.json`):** Someter `1` nodo a una aceleración generacional de `1.5×` o a una sustitución de estrangulamiento/suministro de `1/1.5×` (`0.667×`) hace oscilar una arquitectura de chip único ($N = 1$) en **`+50.00%` / `-33.33%`** (oscilación `>= 30%`). En un grupo Liquid RAID de $N$ nodos fragmentado por capacidades, la capacidad de la flota obedece $1 + (\alpha - 1)/N$: **`+16.67%` / `-11.11%` en $N = 3$** y **`+10.00%` / `-6.67%` en $N = 5$**, con **`10,000 / 10,000` (`100.0%`) de invarianza exacta del resumen `BLAKE3` dorado**. Incluso la mejora proyectada de `Apple M6` de `~10%-12%` `1T` y `~21%-27%` `MT` sobre `M5` desplaza un grupo de `5` nodos apenas un `+4.2%-5.4%`, neutralizando el rescate por actualización de un solo fabricante.
- **Control Negativo (`Exclusión de paridad de núcleos ramificados`):** Al probar `10,000` núcleos ramificados no lineales (`json_wai2_strict_parser`, `sel4_capdl_commit_gate`, `bpe_branch_tokenizer`, `rup_lrat_clause_checker`, `conditional_cinder_rollback`), el Paso 4 del compilador de políticas fija **`parity_eligible = false` en `10,000 / 10,000` (`100.0%`)** (`0` enrutamientos erróneos), mientras que forzar paridad lineal $g(x_1 + x_2) \stackrel{?}{=} g(x_1) + g(x_2)$ sobre operadores con bifurcación por tramos falla **`10,000 / 10,000` (`100.0%`)** comprobaciones algebraicas.
- **Comprobación diferencial de especificación en sala limpia y sonda de aliasing de telemetría a ráfagas:** Extender la Sección 5 con dos sondas de falsación estructurales confirma tanto lo que la votación en tiempo de ejecución captura como lo que no puede capturar: (1) un oráculo independiente de referencia en sala limpia en Python/C89 (`2,000 / 2,000` coincidencias `Freivalds` + `LCC` `K=4,N=8`) emparejado con errores inyectados a nivel de especificación de Knight y Leveson [28] (`3,000` ensayos) demuestra que la votación en tiempo de ejecución `N=3` omite **`3,000 / 3,000` (`100%`)** errores de modo común de especificación compartida (p. ej., fronteras desplazadas en uno o acotaciones silenciosas `i32`), mientras que la verificación diferencial `Spec ⊥ Impl` captura **`3,000 / 3,000` (`100%`)** ([`/data/liquid-raid/cleanroom-nversion-check.json`](/data/liquid-raid/cleanroom-nversion-check.json)); y (2) simular una onda cuadrada de cómputo a ráfagas de `2 ms` `120 W` / `18 ms` `15 W` (`255.0 J` de energía verdadera) demuestra que el muestreo a `10-50 Hz` (estilo `nvidia-smi`, Yang, Adamek & Armour [29]; `MLPerf Power` [30]; `Hawkeye` [31]; `Gupta et al.` [32]; `Schöne et al.` [33]) sufre hasta **`370.59%` de error de aliasing**, mientras que los acumuladores integrales `reported_j` permanecen dentro del **`0.0016%`** y las derivaciones hardware a `10 kHz` dentro del **`0.0%`** ([`/data/liquid-raid/sampling-interval-aliasing-probe.json`](/data/liquid-raid/sampling-interval-aliasing-probe.json)).

![Figura 3: Selección de esquemas por Múltiplo de Landauer, compilador ordenado de políticas de 7 pasos y rúbrica de adquisición post-TOPS](/figures/computational-raid/landauer-policy-compiler-and-procurement.svg)

---

<div id="6-post-tops-hardware-procurement-rubric-and-2026-frontier-landscape" class="anchor-alias" aria-hidden="true"></div>

## 6. Rúbrica de adquisición de hardware post-TOPS y panorama de frontera en 2026

<div id="61-replacing-peak-tops-with-a-five-axis-procurement-rubric" class="anchor-alias" aria-hidden="true"></div>

### 6.1 Sustitución de `TOPS` pico por una rúbrica de adquisición de cinco ejes

`TOPS` pico omite la residencia en memoria, los abismos de interconexión, el coste de verificación y la potencia de paquete en reposo. El RAID computacional sustituye `TOPS` pico por cinco coordenadas de adquisición medibles (`Figura 3`):

1. **Julios verificados por tarea ($J_{\text{verified}}$ por clase de carga):** Medir `measured_j` o `reported_j` incluyendo la verificación Freivalds/MDS/quórum tanto en teselas densas (`W3`) como en control serial (`W4`).
2. **Dólares por conjunto de trabajo utilizable del acelerador (`$ / Working-Set GB`):** Como demostró en hardware `plan_shards` de `mac-ssi`, macOS Metal limita los conjuntos de trabajo utilizables de búfer GPU al `75%-93%` de la `RAM` física menos el margen de `KV` y espacio temporal. La adquisición debe tasar **gigabytes utilizables sin `OOM`**, nunca `RAM` nominal de etiqueta, y hacer cumplir aritmética exacta: un **`Apple M5 Ultra` Mac Studio con `512 GB` (`$22,299`, `Reportado por empresa`)** iguala la memoria bruta de **`8` Mac mini `M5 Pro` de `64 GB` (`8 × 64 GB = 512 GB`; mientras que `5 × 64 GB = 320 GB`, no `512 GB`)**, ¡evitando a la vez `7` abismos externos `TB5` de `250×` de ancho de banda siempre que un modelo `350B-450B` quepa dentro de un único paquete `UltraFusion` de `512 GB`!
3. **Razón de ancho de banda paquete-a-tejido y energía de movimiento ($B_{\text{pkg}} / B_{\text{link}}, e_{\text{move}}$):** Contrastar los `2.5 TB/s` en paquete de `UltraFusion` frente a los `10 GB/s` de `TB5` directo (`hop_limit = 1` para `RDMA`, cero concentradores) y fondos ópticos de memoria a escala de bastidor como el **fondo fotónico de memoria `CXL` de `16 TB` de `Marvell` / `Penguin Solutions` en `SC26`** (`Reportado por empresa`).
4. **Telemetría sin root y caudal entero en anillo exacto:** Exigir rieles accesibles `IOReport`, `RAPL` o `INA238` junto a tuberías rápidas `int8`/`int32`/`int64` libres de no asociatividad `FMA` en coma flotante.
5. **Independencia de fallos entre fabricantes (`>= 3` fabricantes distintos de silicio):** Nunca poblar todas las ranuras de un quórum `RAID 1` o `RAID 5` desde una sola fundición, microarquitectura o dorsal de compilador.

<div id="62-situating-computational-raid-against-20242026-research-and-silicon-milestones" class="anchor-alias" aria-hidden="true"></div>

### 6.2 Ubicación del RAID computacional frente a los hitos de investigación y silicio de 2024-2026

| Benchmark / Sistema 2024-2026 | Métrica primaria y clase de divulgación | Relación estructural con el RAID computacional |
| :--- | :--- | :--- |
| **`Taalas HC1` (adquisición de `AMD` por `$2.9B`, 17 nov 2026)** [18] | `53B` transistores, retícula `815 mm²`, pesos máscara-`ROM` de `3/6` bits, `2.5 kW/servidor` (`Reportado por empresa`; cifras informales de `200 W/chip` permanecen **sin verificar**) | Prueba el límite físico de la especialización sin captación de pesos (`~17,000 tok/s`), pero sacrifica **toda fluidez** (cualquier cambio de peso exige nuevas máscaras de oblea); Liquid Mill Cores + `RAID` capturan especialización en tiempo de ejecución sobre silicio de propósito general en propiedad |
| **`HeteroMosaic`** (`UIUC-ChenLab`, `MICRO 2026`) [19] | Modelado de cota superior arquitectónica de mosaicos heterogéneos de aceleradores (`Literatura / Reportado`) | Establece techos teóricos de planificación heterogénea en simulación; RAID computacional añade resúmenes físicos en vivo $H_{\text{proc}} = 0$ entre fabricantes, penalizaciones de movimiento `TB5`/`USB4` y recuperación bizantina |
| **`EPFL uBFT`** (`ASPLOS 2023`) [20] y **`Chop Chop`** (`OSDI 2024`) [21] | `uBFT`: replicación de máquina de estados BFT con latencia de cola `RDMA` de **`~10 µs`**; `Chop Chop`: ordenamiento atómico BFT de **`43.6M msg/s`** a **`3.6 s`** de latencia de lote (`Literatura / Reportado`) | Resuelven **consenso/ordenamiento de mensajes** en polos opuestos de latencia frente a caudal, pero siguen exigiendo que las réplicas ejecuten transiciones de estado `2f + 1` veces; `RAID 5` (`MDS`) y `Scrub` (`Freivalds`) recortan la *ejecución de cómputo* de `5×` a `1.006×-1.503×` |
| **`Contagion`** (`DISC 2019`) [22] | Acuerdo bizantino probabilístico sin líder en **`O(log N)`** muestras de mensajes sin bloqueos globales deterministas (`Literatura / Reportado`) | Complementa la diseminación en semiretículo `CALM` al escalar el cotilleo de recibos `Compare-3 -> 5` hacia grandes grupos de pares sin cuellos de botella de coordinador |
| **`ParaVerser`** (`2025`) [23] y **`MEEK`** (`DAC 2025`) [24] | Comprobación de ejecución multinúcleo/heterogénea a nivel de núcleo (`MEEK`) y verificación diversa paralela (`ParaVerser`) frente a `SDC` de silicio (`Literatura / Reportado`) | Capturan `SDC` intrachip mediante núcleos verificadores locales; RAID computacional eleva la comprobación a fabricantes independientes (`Apple + AMD + Intel`) y códigos algebraicos `GF(2^{61}-1)` |
| **`CENTAUR`** (`IEEE A-SSCC 2025`) [25] y **`Occamy`** (`ETH Zürich`, `2024-2025`) [26] | `CENTAUR`: macro `CIM` de precisión mixta de **`38.5 TFLOPS/W`**; `Occamy`: **`432` núcleos `RV32G`** de doble chiplet + `HBM2e` (`Literatura / Reportado`) | Los chiplets de cómputo de $\Lambda_s$ ultrabajo de próxima generación y los muchos-núcleos abiertos `RISC-V` encajan directamente en los Pasos 5 y 7 del compilador de políticas de RAID computacional sin reescribir contratos `.liq` |

---

<div id="7-pre-registered-falsifiers-craid-f0craid-f6-and-reproducible-manifest" class="anchor-alias" aria-hidden="true"></div>

## 7. Falsadores prerregistrados (`CRAID-F0`-`CRAID-F6`) y manifiesto reproducible

Los `7` falsadores prerregistrados y `11` artefactos JSON direccionados por contenido bajo `/data/liquid-raid/` se reproducen de forma idéntica bit a bit mediante `python3 scripts/liquid-raid/run_computational_raid_experiments.py --verify-replay` (`REPLAY_OK: 11/11`, manifiesto `sha256: b2d976cf9ce3a85f4e3456f76c1e3efc95311bbb6e9b22ebae5bde828e713041`):

| ID de falsador | Hipótesis y compuerta concreta de refutación | Resultado medido (`10,000` ensayos / Hardware en vivo) | Veredicto |
| :--- | :--- | :--- | :--- |
| **`CRAID-F0`** | La ejecución en vivo `W1`-`W4` en `Apple ARM64`, `AMD Zen 5` e `Intel x86_64` debe coincidir a `0` bits (`SHA-256` y `BLAKE3`) y reparar `10,000 / 10,000` quórums `3-of-4` y `3-of-5` de resúmenes en vivo | `5 / 5` cargas en vivo exactas bit a bit en `3` fabricantes + ref Python; `10,000 / 10,000` reparaciones `BFT`; `reported_j` de `IOReport` y `RAPL` capturado | `PASS` |
| **`CRAID-F1`** | `H0` `Compare-3 -> Escalate-5` debe recortar la energía de `Always-5` en `>= 35%` con `0 / 10,000` fallos no detectados bajo colusión $f \le 2$ | Reducción de **`39.90%` homogéneo** y **`72.89%` ordenado por julios** ($p = 10^{-3}$); `36.94%` bajo colusión activa del `5%`; `0 / 10,000` omitidos | `PASS` |
| **`CRAID-F2`** | `H1` `GEMM` codificada `MDS` ($K=4,N=8$ y $K=8,N=12$) debe ejecutarse a `<= 0.5×` de la energía del espejo de `5` vías con `0 / 10,000` corrupciones omitidas | **`0.4004×`** ($K=4,N=8$) y **`0.3006×`** ($K=8,N=12$) del espejo de `5` vías; **`0 / 10,000`** fallos bizantinos o de `4` borrados | `PASS` |
| **`CRAID-F3`** | `H2` las matrices falsificadas en espacio nulo deben engañar al `ABFT` de vector fijo mientras Freivalds con semilla secreta $2f+1$ captura `10,000 / 10,000` a `< 1.2×` de energía | `ABFT` fijo: **`10,000 / 10,000` falsas aceptaciones (`100%`)**; Freivalds secreto: **`10,000 / 10,000` capturadas** a **`1.0057×`** ($n=4096$) / **`1.0313×`** ($n=512$) | `PASS` |
| **`CRAID-F4`** | `H3` el `LP` por capacidades debe asignar `0` bandas remotas bajo $D$ holgado y superar al reparto equitativo en `> 15%` de energía + mayor caudal bajo $D$ estricto | `0%` remoto bajo $D$ holgado (diagnosticando `mac-ssi` `40 -> 22 tok/s`); **`45.02%` recorte energético** (`44.83%` media en barrido `10k`) y **`2.535×` caudal** frente a reparto equitativo | `PASS` |
| **`CRAID-F5`** | `H4` el intercambio de chip `1.5×` / `0.667×` debe oscilar $N=1$ en `>= 30%` mientras acota $N=3, 5$ a $1 + (\alpha - 1)/N$ con `100%` de invarianza de resumen | $N=1$: `+50.0% / -33.3%`; $N=3$: **`+16.67% / -11.11%`**; $N=5$: **`+10.00% / -6.67%`**; **`10,000 / 10,000` `BLAKE3` exacto** | `PASS` |
| **`CRAID-F6`** | Control Negativo: el compilador de `7` pasos debe dirigir `10,000 / 10,000` núcleos ramificados de analizador/compromiso a `parity_eligible = false` | **`0 / 10,000` enrutamientos erróneos** (`100%` `parity_eligible = false`); la paridad lineal forzada falló `10,000 / 10,000` comprobaciones algebraicas | `PASS` |

| Ruta del artefacto (`/data/liquid-raid/`) | Tamaño (`B`) | Prefijo `SHA-256` | Contenidos científicos y de hardware |
| :--- | :--- | :--- | :--- |
| [`/data/liquid-raid/live-cross-vendor-digests.json`](/data/liquid-raid/live-cross-vendor-digests.json) | `16,285` | `25f9f065b9b77afc...` | Recibos hardware en vivo por `SSH` (`Apple M3 Ultra`, `AMD Ryzen AI Max+ 395`, `Intel Core i9-13900H`), `reported_j` `IOReport`/`RAPL`, quórums `3-of-4` y `3-of-5` en `10,000` ensayos |
| [`/data/liquid-raid/h0-escalating-mirror.json`](/data/liquid-raid/h0-escalating-mirror.json) | `2,469` | `f3218a9a963ad503...` | `H0` `Compare-3 -> Escalate-5` frente a `Always-5` (`39.90%` ahorro homogéneo / `72.89%` heterogéneo, `0 / 10,000` omitidos) |
| [`/data/liquid-raid/h1-coded-matmul-mds.json`](/data/liquid-raid/h1-coded-matmul-mds.json) | `1,633` | `a32a8c9c6f12880b...` | `H1` `GEMM` codificada `MDS` de Reed-Solomon sobre $\mathbb{F}_{2^{61}-1}$ (`0.3006×` y `0.4004×` de `5` vías, Berlekamp-Welch `10,000 / 10,000`) |
| [`/data/liquid-raid/h2-freivalds-verify-first.json`](/data/liquid-raid/h2-freivalds-verify-first.json) | `1,074` | `757719cf0f02eb46...` | `H2` `10,000` matrices falsificadas en espacio nulo (`100%` fallo `ABFT` fijo frente a `100%` captura Freivalds con semilla secreta a `1.0057×`) |
| [`/data/liquid-raid/h3-lp-capability-striping.json`](/data/liquid-raid/h3-lp-capability-striping.json) | `2,946` | `57c59402349ee3cf...` | `H3` solucionador `LP` de capacidades, energía de movimiento `TB5`/`USB4`, diagnóstico `mac-ssi` `40 -> 22 tok/s`, `10,000` ensayos con plazo estricto |
| [`/data/liquid-raid/h4-chip-swap-shield.json`](/data/liquid-raid/h4-chip-swap-shield.json) | `1,932` | `c84507a1f1d33120...` | `H4` barrido de perturbación de un solo chip `1.5×` y `1/1.5×` en $N = 1, 3, 5$ (`100%` invarianza de resumen dorado) |
| [`/data/liquid-raid/policy-compiler-and-landauer.json`](/data/liquid-raid/policy-compiler-and-landauer.json) | `3,214` | `48dc7747ca9b1227...` | Múltiplos de Landauer a `300 K` $\Lambda_s$, `3` desigualdades de cruce, compilador de `7` pasos y Control Negativo ramificado de `10,000` ensayos |
| [`/data/liquid-raid/cleanroom-nversion-check.json`](/data/liquid-raid/cleanroom-nversion-check.json) | - | Registrado en el manifiesto | Verificación oráculo en sala limpia de `2,000` ensayos + prueba `Spec ⊥ Impl` de modo común Knight & Leveson de `3,000` ensayos |
| [`/data/liquid-raid/sampling-interval-aliasing-probe.json`](/data/liquid-raid/sampling-interval-aliasing-probe.json) | - | Registrado en el manifiesto | Aliasing `2 ms` `120 W` / `18 ms` `15 W` (`370.59%` muestreo grueso frente a `0.0016%` contador integral) |
| [`/data/liquid-raid/falsifier-report-craid.json`](/data/liquid-raid/falsifier-report-craid.json) | `3,189` | `881454e59bdf442f...` | Libro mayor maestro de veredictos de verificación `CRAID-F0`-`CRAID-F6` (`7 / 7 PASS`) |
| [`/data/liquid-raid/manifest.json`](/data/liquid-raid/manifest.json) | - | `b2d976cf9ce3a85f...` | Manifiesto direccionado por contenido `SHA-256` y `BLAKE3` sobre los `10` artefactos de datos |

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
  <li>M. J. Litzkow, M. Livny, and M. W. Mutka, "Condor-A hunter of idle workstations," in <i>Proceedings of the 8th International Conference on Distributed Computing Systems (ICDCS)</i>, pp. 104-111, 1988. doi:<a href="https://doi.org/10.1109/DCS.1988.12507">10.1109/DCS.1988.12507</a></li>
  <li>D. P. Anderson, "BOINC: A system for public-resource computing and storage," in <i>Proceedings of the 5th IEEE/ACM International Workshop on Grid Computing</i>, pp. 4-10, 2004. doi:<a href="https://doi.org/10.1109/GRID.2004.14">10.1109/GRID.2004.14</a></li>
  <li>D. A. Patterson, G. Gibson, and R. H. Katz, "A case for redundant arrays of inexpensive disks (RAID)," in <i>Proceedings of ACM SIGMOD</i>, pp. 109-116, 1988. doi:<a href="https://doi.org/10.1145/50202.50214">10.1145/50202.50214</a></li>
  <li>I. S. Reed and G. Solomon, "Polynomial codes over certain finite fields," <i>Journal of the Society for Industrial and Applied Mathematics</i>, vol. 8, no. 2, pp. 300-304, 1960. doi:<a href="https://doi.org/10.1137/0108018">10.1137/0108018</a></li>
  <li>K. Lee, M. Lam, R. Pedarsani, D. Papailiopoulos, and K. Ramchandran, "Speeding up distributed machine learning using codes," <i>IEEE Transactions on Information Theory</i>, vol. 64, no. 3, pp. 1514-1529, 2018. doi:<a href="https://doi.org/10.1109/TIT.2017.2736066">10.1109/TIT.2017.2736066</a></li>
  <li>E. R. Berlekamp and L. R. Welch, "Error correction for algebraic block codes," U.S. Patent 4,633,470, Dec. 30, 1986 (expired into public domain).</li>
  <li>Q. Yu, S. Li, N. Raviv, S. M. M. Kalan, M. Soltanolkotabi, and S. A. Avestimehr, "Lagrange coded computing: Optimal design for resiliency, security, and privacy," in <i>Proceedings of AISTATS</i>, PMLR vol. 89, pp. 1215-1225, 2019. arXiv:<a href="https://arxiv.org/abs/1806.00939">1806.00939</a></li>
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
  <li>J. C. Knight and N. G. Leveson, "An experimental evaluation of the assumption of independence in multiversion programming," <i>IEEE Transactions on Software Engineering</i>, vol. SE-12, no. 1, pp. 96-109, 1986. doi:<a href="https://doi.org/10.1109/TSE.1986.6312924">10.1109/TSE.1986.6312924</a></li>
  <li>Z. Yang, K. Adamek, and W. Armour, "Part-time Power Measurements: nvidia-smi's Lack of Attention," <i>arXiv</i>:2312.02741, 2023. doi:<a href="https://doi.org/10.48550/arXiv.2312.02741">10.48550/arXiv.2312.02741</a></li>
  <li>A. Tschand et al., "MLPerf Power: Benchmarking the Energy Efficiency of Machine Learning Systems from Microwatts to Megawatts for Sustainable AI," <i>arXiv</i>:2410.12032, 2024. doi:<a href="https://doi.org/10.48550/arXiv.2410.12032">10.48550/arXiv.2410.12032</a></li>
  <li>E. Badash et al., "Hawkeye: Reproducing GPU-Level Non-Determinism," <i>arXiv</i>:2603.20421, 2026. doi:<a href="https://doi.org/10.48550/arXiv.2603.20421">10.48550/arXiv.2603.20421</a></li>
  <li>S. Gupta, J. Hellings, S. Rahnama, X. Yao, and M. Sadoghi, "Dissecting BFT Consensus: In Trusted Components we Trust!," <i>arXiv</i>:2202.01354, 2022. doi:<a href="https://doi.org/10.48550/arXiv.2202.01354">10.48550/arXiv.2202.01354</a></li>
  <li>R. Sch&ouml;ne, T. Ilsche, M. Bielert, F. Velten, M. Schmidl, and D. Hackenberg, "Energy Efficiency Aspects of the AMD Zen 2 Architecture," <i>arXiv</i>:2108.00808, 2021. doi:<a href="https://doi.org/10.48550/arXiv.2108.00808">10.48550/arXiv.2108.00808</a></li>
</ol>
