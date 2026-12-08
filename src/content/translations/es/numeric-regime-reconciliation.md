---
title: "Donde fracasan los dogmas antiflotante y proflotante: una disciplina numérica de cuatro regímenes, exactitud de teselas sistólicas y libros mayores de energía de Kulisch de 4.352 bits"
deck: "Corrección de nuestro propio diagnóstico de punto flotante en emulador de mainframe, aislamiento de las cuatro fuentes de deriva entre fabricantes debidas al compilador y a las reducciones, evaluación comparativa del cruce físico de residencia en caché entre tablas de búsqueda sub-bit y unidades de punto flotante en hardware, y unión de nueve anillos algebraicos exactos con superacumuladores de Kulisch de 4.352 bits."
lang: "es"
source: "numeric-regime-reconciliation"
complete: true
---

<div id="where-anti-float-and-pro-float-dogmas-fail-a-four-regime-numeric-discipline-systolic-tile-exactness-and-kulisch-4352-bit-energy-ledgers" class="anchor-alias" aria-hidden="true"></div>

*Revisión e1f71e37, 1 de diciembre de 2026. Puente interactivo: [/hardware-constellation/](/hardware-constellation/). Datos y código: [research.openie.dev/data/](/data/) · [Instruction-Set-Agnostic Computing](/papers/isa-agnostic-computing/).*

> **Corregido el 8 de diciembre de 2026.** Una cifra de energía que este artículo da para `Apple M3 Ultra` es la estimación del sistema operativo de la energía de la unidad central de procesamiento (CPU) de un solo proceso y no abarca nada más. Las cifras que no se sostienen así están marcadas como retiradas.

<div id="abstract" class="anchor-alias" aria-hidden="true"></div>

## Resumen

La ingeniería de sistemas y aprendizaje automático suele escindirse en dos dogmas numéricos opuestos. El *dogma proflotante* trata las bibliotecas sin fijar en punto flotante de 16 y 32 bits como opciones universales por defecto incluso cuando la inferencia de flujo único limitada por ancho de banda de memoria se atasca en transferencias de memoria dinámica de acceso aleatorio (`DRAM`) o cuando las reducciones paralelas no asociativas divergen silenciosamente entre fabricantes y corrompen libros mayores multiescala de energía. A la inversa, el *dogma antiflotante* extrapola a partir de la deriva de reducciones entre fabricantes la afirmación falsa de que la aritmética `binary32` (`f32`) y `binary64` (`f64`) del Estándar 754 del Institute of Electrical and Electronics Engineers (`IEEE-754`) es intrínsecamente no determinista u obsoleta frente a los enteros en punto fijo y las tablas de búsqueda ternarias en base 3.

Este artículo refuta ambos extremos desde la física de compuertas en silicio, la demostración formal constructiva y mediciones multiplataforma de potencia en hardware. Comenzamos con una autocorrección franca: un aparente colapso de `f32` (`3.76 × 10^-6`) observado en `s390x` big-endian durante nuestra prueba en once objetivos `waiOS-H32` no se debió a `IEEE-754`, sino a un defecto de solapamiento de registros vectoriales de 2020 en `qemu-s390x 5.1.0`, mientras que la totalidad de las `10 / 10` arquitecturas físicas y emuladas conformes produjeron el mismo valor `f32` de 16 dígitos `0.9999399566476458` con `0` unidades en el último lugar (`ULP`). A continuación, demostramos por qué el punto fijo `Q24` (`i64`) por sí solo fracasa a lo largo de `616` décadas de rango dinámico (anulando a cero `256 / 256` pequeñas actualizaciones de segundo momento de `AdamW` $g^2 \sim 10^{-15}$ y exigiendo `4,096` compuertas de bits de multiplicador de Wallace frente a `576` en `f32`), y trazamos el cruce exacto en hardware entre núcleos `Block64` de `0.461` bits por peso (`BPW`) con tabla de búsqueda de 6 bits (`LUT6`, `15.1` kilobytes) y la ejecución fijada en `f32` sobre unidades de punto flotante (`FPU`, `1.05` megabytes) con instrucción única y múltiples datos (`SIMD`): en `NVIDIA` (arquitectura `Blackwell`) `Jetson Thor` con caché de nivel 2 de `1` megabyte y `Batch = 1`, `LUT6` gana por **`1.22×` en velocidad** y **`1.18×` en `measured_j` por derivación de riel (`INA238`) de Texas Instruments (`TI`)**, mientras que siempre que los pesos caben en caché o `Batch = 64` amortiza las lecturas de memoria, la ejecución `[f32; 8]` verticalmente vectorizada en `FPU` `SIMD` supera a `LUT6` por **`1.66×-4.75×` en velocidad** y **`1.64×-4.65×` en julios** con `0` `ULP` de deriva entre arquitecturas (`BLAKE3 = 1407af321ff786af...`). Por último, establecemos la cota sin axioma de elección en `Lean 4.36.0` de exactitud para teselas sistólicas ($K_{\text{tile}} \le 512 \implies 8{,}258{,}048 < 2^{24}$), las transformaciones `Dot2` de `106` bits libres de multiplicación-acumulación fusionada (`FMA`), el superacumulador exacto `binary64` de `4,352` bits (`[u64; 68]`) de Ulf Kulisch que impide alucinaciones de `-1.0 J` por cancelación catastrófica, y un atlas algebraico de nueve anillos (`R0` a `R8`) más allá de la representación ternaria en base 3.

**En palabras sencillas**

1. Culpar a los números estándar `float` y `double` de que chips distintos den respuestas ligeramente diferentes confunde *los atajos del compilador y el orden de suma en paralelo* con el formato numérico en sí: cuando se fija el orden de suma, diez familias de procesadores completamente distintas producen exactamente la misma respuesta `f32` de 16 dígitos bit a bit (`0.9999399566476458`), y el único caso atípico que habíamos observado antes era un antiguo error de emulador que aquí corregimos abiertamente.
2. Ni las tablas de búsqueda sub-bit ni el hardware de punto flotante ganan en todas partes: las tablas compactas `LUT6` ganan cuando la caché local rápida de un chip es demasiado pequeña para alojar pesos `f32` en `Batch = 1` (`1.22×` más rápido y `1.18×` menos energía de derivación en placa sobre `Jetson Thor`), mientras que el hardware dedicado de punto flotante `f32` gana entre `1.66×` y `4.75×` siempre que los pesos caben en caché o se procesan `64` entradas conjuntamente, y mantiene vivos gradientes minúsculos de entrenamiento de `10^-15` donde el punto fijo `Q24` anula el `100%` de ellos a cero.
3. Al acotar las teselas de motores matriciales a `512` pasos (`8,258,048 < 16,777,216`, manteniendo cada suma de Tensor Core en punto flotante de `32` bits (`FP32`) como un entero exacto), vectorizar `f32` verticalmente a lo largo de lotes (`0` `ULP` de deriva), sumar recibos de energía en un registro exacto de Kulisch de `4,352` bits (`544` bytes, inmune a errores de cancelación de `-1.0 J` desde `10^-21 J` hasta `10^+120 J`) y emparejar nueve anillos algebraicos (`R0` a `R8`) con las unidades nativas de silicio, ningún hardware acelerador queda a oscuras.

<div id="terms-and-evidence-labels" class="anchor-alias" aria-hidden="true"></div>

## Términos y etiquetas de evidencia

<ul id="terms">
<li>IEEE, ALU, FPU, CPU, GPU, TPU, LPU, NPU, DPU, QPU, MCU, FPGA, CGRA, ASIC, PIM: Institute of Electrical and Electronics Engineers (`IEEE-754`), unidad aritmético-lógica, unidad de punto flotante, unidad central de procesamiento, unidad de procesamiento gráfico, unidad de procesamiento tensorial, unidad de procesamiento de lenguaje, unidad de procesamiento neuronal, unidad de procesamiento de datos, unidad de procesamiento cuántico, unidad microcontroladora, matriz de puertas programables en campo, matriz reconfigurable de grano grueso, circuito integrado de aplicación específica y procesamiento en memoria</li>
<li>ULP, RNE, FMA, FTZ, DAZ, NaN, DFP, BFP, OCP, MXFP, MXINT4, MXINT8, FP32, FP16, FP8, BF16, INT8, INT4, Q24: unidad en el último lugar, redondeo al par más cercano, multiplicación-acumulación fusionada, anulación a cero de subnormales (flush-to-zero), denormales como cero (denormals-are-zero), no es un número (not-a-number), punto flotante decimal, punto flotante por bloques, Open Compute Project, punto flotante de microescalado, enteros de microescalado de 4 y 8 bits, punto flotante binario de 32, 16 y 8 bits, Brain Floating Point 16, enteros con signo de 8 y 4 bits, y anillo en punto fijo con signo 40.24</li>
<li>ISA, SIMD, AVX, SSE, NEON, SVE, SME, AMX, RVV, LSX, VSX, HVX, WMMA, MXU, DSP, DSP48E2, TCG: arquitectura del conjunto de instrucciones, instrucción única y múltiples datos, Advanced Vector Extensions (`AVX2`, `AVX-512`), Streaming SIMD Extensions, Arm Advanced SIMD, Scalable Vector Extension, Scalable Matrix Extension, Advanced Matrix Extensions, extensión vectorial de RISC-V, Loongson SIMD Extension, Vector Scalar Extension, Hexagon Vector Extensions, Wave Matrix Multiply-Accumulate, Matrix Multiply Unit (`TPU`), procesador digital de señales, bloque $27 \times 18$ bits de Xilinx UltraScale+ (`DSP48E2`) y Tiny Code Generator (`QEMU`)</li>
<li>SRAM, DRAM, HBM, LLC, SLC, WRAM, MRAM, PCIe, WDM, TFLN, MZI, MEA: memoria estática de acceso aleatorio, memoria dinámica de acceso aleatorio, memoria de gran ancho de banda (`HBM3e`), caché de último nivel, caché a nivel de sistema, RAM de trabajo (`UPMEM`), RAM magnetorresistiva, Peripheral Component Interconnect Express, multiplexación por división de longitud de onda, niobato de litio en película delgada, interferómetro de Mach-Zehnder y matriz multielectrodo</li>
<li>GEMM, BLAS, FFT, FWHT, NTT, RNS, RRNS, VQ, MSE, PoT, APoT, CSD, LNS, PGA, TTFS, XNOR, QUBO, ZKP, FHE, TFHE, EBM, SSM, RoPE, PDE, CAD, FEA, SQL: multiplicación general de matrices, Basic Linear Algebra Subprograms, transformada rápida de Fourier, transformada rápida de Walsh-Hadamard, Transformada Teórico-Numérica, sistema numérico de residuos, sistema numérico redundante de residuos, cuantización vectorial, error cuadrático medio, potencia de dos, potencia aditiva de dos, dígito con signo canónico, sistema numérico logarítmico, álgebra geométrica proyectiva, tiempo hasta el primer disparo, NOR exclusivo, optimización binaria cuadrática sin restricciones, prueba de conocimiento cero, cifrado totalmente homomórfico, FHE sobre el toro, modelo basado en energía, modelo de espacio de estados, incrustación rotatoria de posición, ecuación en derivadas parciales, diseño asistido por computadora, análisis por elementos finitos y Structured Query Language</li>
<li>LUT, LUT4, LUT6, QAT, BPW, MAC, TOPS, HV, R0, R1, R2, R3, R4, R5, R6, R7, R8: tabla de búsqueda (`SIMD-LUT4`, `JouleBit-LUT6`, `BenesLUT6`), entrenamiento consciente de la cuantización (`Block64-QAT`), bits por peso, multiplicación-acumulación, billones de operaciones por segundo (tera-operaciones por segundo), hipervector (`BinaryHV`) y los nueve anillos algebraicos/físicos canónicos de `waiOS` (`R0` a `R8`)</li>
<li>WAIOS, JSYN, BLAKE3, SHA, XNU, AMU, RAPL, TI, INA238, DC, LE, BE, TF32, VPU, RDU, IMMA, BRAM, DPA, TCAM, DIMM, GPI2, CZ, LIF, TEE, CC, ZK, STARK, POPCNT, XOR, MMA, NUM: Hardware-Invariant Operating Substrate (`waiOS`), formato de sinapsis de pesos de `JouleDB` (`JSYN-v1`), hash criptográfico de 256 bits `BLAKE3`, Algoritmo de Hash Seguro (`SHA-256`), núcleo híbrido de macOS (`XNU`), contadores de energía Activity Monitor Unit de Apple, contadores de energía en chip Running Average Power Limit, Texas Instruments (monitor de corriente y potencia `INA238`), corriente continua, little-endian, big-endian, TensorFloat-32 (mantisa reducida de `19` bits), unidad de procesamiento vectorial/verificable, unidad de flujo de datos reconfigurable, multiplicación-acumulación matricial entera, RAM en bloque, acelerador de ruta de datos, memoria direccionable por contenido ternaria, módulo de memoria dual en línea, primitivas de puertas cuánticas de iones atrapados de uno y dos cúbits (`GPI2`, `CZ`), integración y disparo con fugas (`CuBa-LIF`), entorno de ejecución confiable, Confidential Computing, argumento escalable y transparente de conocimiento de conocimiento cero (`ZK-STARK`), recuento de población de bits, OR exclusivo, Matrix-Multiply Assist y prefijo de falsador de reconciliación numérica (`NUM-F1` a `NUM-F6`)</li>
<li>AMD, NVIDIA, AGX, AWS, IBM, SK, IQM, RV64, RVA23, SVE2, VLIW, SIMT, CDNA, CDNA3, RDNA, XDNA, HMX, ANE, WSE, MN, RNGD, VU47P, XC7, OCTEON, CN101, CL1, ANT: Advanced Micro Devices, computación acelerada de NVIDIA, familia de módulos Jetson `AGX`, Amazon Web Services (`Trainium`, `Nitro`), International Business Machines (`IBM Z`, `IBM Heron`), `SK Hynix`, procesadores cuánticos superconductores `IQM`, RISC-V de 64 bits (perfil `RVA23`), Scalable Vector Extension 2, palabra de instrucción muy larga, instrucción única y múltiples hilos, arquitecturas de cómputo y gráficos de AMD (`CDNA`, `CDNA3`, `RDNA`, `XDNA`), Hexagon Matrix Extensions, Apple Neural Engine, Wafer-Scale Engine de Cerebras (`WSE-3`), `MN-Core 2` de Preferred Networks, `RNGD` de FuriosaAI, `Virtex VU47P` y `Artix-7` (`XC7`) de Xilinx, `OCTEON 10` de Marvell, `CN101` de Normal Computing, `CL1` de Cortical Labs y procesadores fotónicos `Q.ANT`</li>
<li>KB, MB, GB, TB, DDR4, GDDR6, UMA, CMOS, CUDA, WGSL, SPIR, INT32, PTQ1, LUT16, GMAC, SNN, TDX, SEV, SNP, CORE, MATH: kilobyte, megabyte, gigabyte, terabyte, DRAM Double Data Rate 4, Graphics Double Data Rate 6 (`GDDR6-AiM`), arquitectura de memoria unificada, semiconductor complementario de óxido metálico, Compute Unified Device Architecture, WebGPU Shading Language, Standard Portable Intermediate Representation (`SPIR-V`), entero con signo de 32 bits, cuantización postentrenamiento de 1 bit (`PTQ1_0`), tabla de búsqueda paletizada de 16 entradas, miles de millones de multiplicaciones-acumulaciones por segundo, red neuronal de impulsos, Intel Trust Domain Extensions, AMD Secure Encrypted Virtualization-Secure Nested Paging (`SEV-SNP`) y la biblioteca correctamente redondeada `CORE-MATH`</li>
</ul>

Cada cifra cuantitativa de este artículo lleva una etiqueta explícita de epistemología de fuente, y cada cifra de energía pertenece a una de cuatro clases ortogonales de telemetría (`measured_j ⊥ reported_j ⊥ est_j ⊥ unmetered`) que jamás se suman entre fronteras de clase:

| Etiqueta | Alcance epistémico |
|---|---|
| **Proyección** (`Projection`) | Un escenario prospectivo o cota analítica de escalado condicionada a supuestos declarados de hardware |
| **Declarado por la empresa** (`Company-reported`) | Una especificación de silicio, capacidad de pastilla o cifra de rendimiento declarada por un fabricante sin auditoría externa independiente |
| **Registrado** (`Filed`) | Una divulgación auditada en un expediente público regulatorio o estatutario |
| **Literatura / Reportado** (`Literature / Reported`) | Un resultado revisado por pares de análisis numérico, aritmética computacional o sistemas reportado por autores externos |
| **Medido** (`Measured`) | Una salida numérica determinista, cronometraje de ciclos/tiempo real o lectura de potencia en hardware procedente de artefactos reproducibles de Open Interface Engineering (`crates/waios-rings`, `proofs/WaiosProofs/KulischExactFloat.lean`; `Signed Provenance · Self-Checked`), separando estrictamente `measured_j` (derivación física externa de riel de CC `TI INA238` en NVIDIA Jetson AGX Thor), `reported_j` (`XNU AMU` en Apple M3 Ultra y `Linux RAPL` en AMD Zen 5), `est_j` (modelos analíticos de compuertas/bits) y `unmetered` (exactitud bit a bit, auditorías de `ULP` y demostraciones en `Lean 4.36.0` con `board_metered: false`) |

---

<div id="1-candid-self-correction-and-the-true-sources-of-ieee-754-drift" class="anchor-alias" aria-hidden="true"></div>

## 1. Autocorrección franca y las verdaderas fuentes de deriva en `IEEE-754`

<div id="11-correcting-our-own-waios-h32-s390x-f32-diagnosis" class="anchor-alias" aria-hidden="true"></div>

### 1.1 Corrección de nuestro propio diagnóstico de `f32` en `s390x` de `waiOS-H32`

Durante nuestro estudio de compilación cruzada en once arquitecturas `waiOS-H32` ([`/papers/isa-agnostic-computing/`](/papers/isa-agnostic-computing/)), evaluar un núcleo secuencial determinista de similitud del coseno en `f32` produjo `0.9999399566476458` en `10` arquitecturas (`Apple M3 Ultra`, `AMD Zen 5`, `NVIDIA Jetson Thor`, `RISC-V RV64`, `LoongArch64`, `OpenPOWER LE`, `OpenPOWER BE`, `OpenSPARC V9 BE`, `x86 i686` y `ARMv7`), mientras que `s390x-unknown-linux-gnu` devolvió `3.76 × 10^-6` (`Measured` [1]). Atribuir inicialmente esa discrepancia en un único objetivo al "no determinismo del punto flotante `IEEE-754`" fue **factualmente erróneo**, y dejamos constancia aquí de la corrección exacta de su causa raíz:

1. **Defecto de solapamiento vectorial del emulador, no del silicio `IEEE-754`.** La auditoría del contenedor `ghcr.io/cross-rs/s390x-unknown-linux-gnu` aisló `qemu-s390x version 5.1.0` (2020) emparejado con `gcc 5.4.0` (2016), cuya antigua traducción de registros `z/Vector` de `s390x` en el Tiny Code Generator (`TCG`) solapaba los carriles vectoriales de punto flotante superiores e inferiores. Los mainframes físicos IBM Z (`z15`/`z16`/`z17`) implementan `IEEE-754` `binary32`/`binary64` estricto junto con punto flotante decimal (`DFP`) en hardware [2].
2. **Concordancia exacta de `0` `ULP` en las `10 / 10` ISA conformes.** En los diez objetivos físicos y emulados conformes, abarcando punteros de `32` y `64` bits, órdenes de bytes little-endian y big-endian y seis familias distintas de `ISA`, la aritmética secuencial `f32` y `f64` de Rust produjo **exactamente el mismo resultado de 16 dígitos `0.9999399566476458` (`0` `ULP` de deriva)**.

<div id="12-the-four-actual-degrees-of-freedom-above-the-scalar-alu" class="anchor-alias" aria-hidden="true"></div>

### 1.2 Los cuatro grados reales de libertad por encima de la `ALU` escalar

Bajo `IEEE-754` (revisiones de `1985`, `2008` y `2019` [2]), las operaciones escalares `+`, `-`, `*`, `/`, `sqrt` y `fma` son **funciones matemáticas completamente deterministas**: bajo el redondeo predeterminado al par más cercano (`RNE`), todo procesador conforme del planeta debe devolver el único valor representable en punto flotante más cercano al resultado real infinitamente preciso (`<= 0.5 ULP`). La divergencia en punto flotante entre fabricantes surge *exclusivamente* de cuatro decisiones sin fijar de software y planificación situadas por encima de la `ALU` escalar:

1. **Árboles de reducción paralelos y `SIMD` no asociativos.** Dado que $\operatorname{fl}(\operatorname{fl}(a + b) + c) \neq \operatorname{fl}(a + \operatorname{fl}(b + c))$, las reducciones `SIMD` horizontales atan el agrupamiento de paréntesis a la anchura del registro (`4` carriles en `NEON`/`SSE`, `8` en `AVX2`, `16` en `AVX-512`), mientras que las operaciones atómicas dinámicas multihilo permutan el orden de suma entre ejecuciones.
2. **Contracción implícita de `FMA` (`-ffp-contract=fast`).** `fma(a, b, c)` redondea una sola vez a partir de un producto intermedio exacto, mientras que `a * b + c` redondea dos veces (`mul` y luego `add`), divergiendo en hasta `1 ULP` cerca de puntos medios cuando los compiladores contraen expresiones de forma oportunista.
3. **Aproximaciones trascendentales no estandarizadas en `libm`.** A diferencia de `+` y `*`, las funciones elementales (`exp`, `log`, `sin`, `cos`, `tanh`, `pow`) variaban históricamente entre `0.5-3.0 ULP` a través de `glibc`, `musl`, `libSystem` y `ucrt` antes de la aparición de bibliotecas correctamente redondeadas a `0.5 ULP` como `CORE-MATH` [3].
4. **Bits de control subnormales `FTZ`/`DAZ` y cargas útiles `NaN` no canónicas.** Los modos rápidos de hardware que anulan subnormales ($|x| < 2^{-126}$ en `f32`) a cero y las diferencias entre `x86`, `Arm` y `RISC-V` en la propagación del signo y carga útil de `NaN` silenciosos provocan divergencias bit a bit en los resúmenes hash salvo que se canonicen.

<div id="13-four-testable-hypotheses-h1-to-h4" class="anchor-alias" aria-hidden="true"></div>

### 1.3 Cuatro hipótesis contrastables (`H1` a `H4`)

Contrastamos cuatro hipótesis cuantitativas en orden ascendente:

- **`H1` (hipótesis de rango dinámico y física de multiplicadores en silicio):** el punto fijo `Q24` (`i64`) sufre un `100%` de subdesbordamiento de gradientes pequeños sobre segundos momentos realistas de `AdamW` ($g^2 \sim 10^{-15}$) al tiempo que emplea `7.11×` más compuertas de productos parciales de multiplicador que `f32` ($4{,}096$ frente a $576$), estableciendo por qué las representaciones en punto flotante con escala separada siguen siendo físicamente indispensables.
- **`H2` (hipótesis de residencia en caché y cruce por tamaño de lote):** ni `LUT6` de `0.461 BPW` ni la `FPU` `SIMD` `f32` dominan universalmente: `LUT6` gana en latencia y `measured_j` cuando los pesos `f32` desbordan la caché de nivel 2 por núcleo en `Batch = 1`, mientras que la `FPU` `SIMD` `[f32; 8]` verticalmente vectorizada gana por `1.66×-4.75×` cuando los pesos residen en caché o `Batch >= 64` amortiza las lecturas de memoria, logrando además `0` `ULP` de deriva entre ISA.
- **`H3` (hipótesis de tesela entera exacta en `FP32` sistólico):** acotar las teselas sistólicas o de Tensor Core `INT8 × INT8` a una profundidad $K_{\text{tile}} \le 512$ mantiene cada suma intermedia estrictamente por debajo del techo entero exacto de `24` bits de `IEEE-754` `binary32` ($8{,}258{,}048 < 2^{24} = 16{,}777{,}216$), eliminando la deriva por orden de reducción sistólica entre GPU y TPU.
- **`H4` (hipótesis del libro mayor de Kulisch de `4,352` bits y de anillos más allá del ternario):** acumular recibos de energía `f64` dentro de un superacumulador de Kulisch de `4,352` bits (`[u64; 68]`) elimina la cancelación catastrófica desde $10^{-21}\text{ J}$ hasta $10^{+120}\text{ J}$ con asociatividad estricta, mientras que expandirse más allá de la representación ternaria en base 3 a lo largo de nueve anillos algebraicos (`R0` a `R8`) desbloquea el `100%` del silicio endurecido de `DSP`, Tensor Core, `PIM` y muestreadores físicos.

---

<div id="2-why-fixed-point-alone-fails--dynamic-range-multiplier-gate-physics-and-the-cache-crossover" class="anchor-alias" aria-hidden="true"></div>

## 2. Por qué el punto fijo por sí solo fracasa: rango dinámico, física de compuertas de multiplicadores y el cruce de caché

<div id="21-constant-relative-error-across-616-decades-vs-fixed-point-q24-collapse-h1" class="anchor-alias" aria-hidden="true"></div>

### 2.1 Error relativo constante a lo largo de `616` décadas frente al colapso del punto fijo `Q24` (`H1`)

El punto fijo con signo `40.24` (`Q24` sobre `i64`) tiene un **espaciado absoluto constante** $\Delta_{\text{abs}}(\text{Q24}) = 2^{-24} \approx 5.96046 \times 10^{-8}$ y una magnitud máxima $|x|_{\max} = 2^{39} - 2^{-24} \approx 5.49756 \times 10^{11}$. Cada vez que una señal física o de optimización disminuye en un factor $10^k$, `Q24` pierde $k$ dígitos decimales de precisión relativa hasta que $|x| < 2^{-25} \approx 2.98 \times 10^{-8}$ se anula idénticamente a **`0`**. A la inversa, `IEEE-754` `f64` (`1` bit de signo + `11` de exponente + `52` bits explícitos de significando) mantiene una **precisión relativa constante** $\varepsilon_{\text{mach}} = 2^{-53} \approx 1.11 \times 10^{-16}$ a lo largo de **`616` órdenes de magnitud** (desde $2.225 \times 10^{-308}$ normal hasta $1.798 \times 10^{+308}$, extendiéndose hasta $4.94 \times 10^{-324}$ en subnormales):

| Magnitud física o de aprendizaje automático | Magnitud verdadera | Resultado en punto fijo `Q24` (`i64`) | `IEEE-754` `f32` (`binary32`) | `IEEE-754` `f64` (`binary64`) |
|---|---|---|---|---|
| **Borrado de un bit de Landauer a temperatura ambiente** ($k_B T \ln 2$) | $2.8709267 \times 10^{-21}\text{ J}$ | **`0` (`100%` de subdesbordamiento)** | `2.8709266e-21` (`24b` exactos) | **`2.8709267e-21` (`53b` exactos)** |
| **Actualización de segundo momento de `AdamW`** $(1 - \beta_2)g^2$, $g = 10^{-6}$ | $1.0 \times 10^{-15}$ | **`0` (`256 / 256` coords muertas)** | `1.0000000e-15` (`256 / 256` vivas) | **`1.000000000000000e-15`** |
| **Libro mayor planetario / multianual de energía de flota** | $1.0 \times 10^{+20}\text{ J}$ | **Desborda `i64::MAX` (`5.5e11`)** | `1.0e20` (`24b` exactos) | **`1.0e20` (`53b` exactos)** |

En `h33_float_double_reconciliation_bench.rs` (`Measured`), evaluar `256` gradientes pequeños y realistas de transformador $g \in [10^{-6}, 2.56 \times 10^{-4}]$ bajo `AdamW` ($\beta_2 = 0.999 \implies \Delta v = 10^{-3} g^2 \in [10^{-15}, 6.55 \times 10^{-11}]$) anuló **`256 / 256` (`100.0%`) de las actualizaciones en `Q24` a cero**, paralizando el preacondicionamiento adaptativo, mientras que `f32` y `f64` preservaron `256 / 256` (`100.0%`).

A nivel de transistores, los multiplicadores combinacionales en matriz de Wallace/Dadda escalan cuadráticamente como $O(W^2)$ con la anchura de significando $W$ [4]:

$$
N_{\text{gates}}(\text{i64}) \propto 64^2 = 4{,}096, \quad N_{\text{gates}}(\text{f64}) \propto 53^2 = 2{,}809, \quad N_{\text{gates}}(\text{f32}) \propto 24^2 = 576, \quad N_{\text{gates}}(\text{BF16}) \propto 8^2 = 64
$$

El punto flotante separa la *escala* (un económico sumador entero de exponentes de `8` u `11` bits) de la *precisión* ($24 \times 24 = 576$ compuertas de productos parciales en `f32`, **`7.11×` menor** que el punto fijo de $64 \times 64$). De hecho, incluso los formatos neuronales de enteros estrechos (`OCP MXINT4`/`MXFP` [5], `PTQ1_0` y `Block64-QAT` de `waiOS`) son internamente representaciones en **punto flotante por bloques (`BFP`)**: los exponentes compartidos por grupo absorben valores atípicos de pesos de cola pesada (`kurtosis > 35`) mientras los productos escalares internos permanecen estrechos.

<div id="22-empirical-cache-residency-and-batch-crossover-lut6-vs-f32-simd-fpu-h2" class="anchor-alias" aria-hidden="true"></div>

### 2.2 Residencia empírica en caché y cruce por tamaño de lote (`LUT6` frente a `FPU` `SIMD` `f32`, `H2`)

Comprimir una proyección de `256 × 1024` en `Block64-QAT` `JouleBit-LUT6` de `0.461 BPW` reduce la huella de pesos en **`69.41×`** (`1,048,576 B` en `f32` $\to$ `15,108 B` en `LUT6`), intercambiando operaciones aritméticas `FMA` por el precálculo de tablas más la extracción de índices de `6` bits y lecturas dispersas en puertos de carga de caché de nivel 1. Evaluar ambos núcleos con telemetría de energía en hardware sobre tres anfitriones físicos aísla la frontera física exacta (`Measured`, `Signed Provenance · Self-Checked`):

| Anfitrión de silicio, jerarquía de caché y medidor | Régimen de carga | `Block64` `LUT6` (`15.1 KB`) | `FPU` `SIMD` `[f32; 8]` fijada (`1.05 MB`) | Ganador empírico y mecanismo físico |
|---|---|---|---|---|
| **`NVIDIA Jetson Thor`** (`1 MB` de caché L2/núcleo, `TI INA238` **`measured_j`**) | **`Batch = 1`** | **`53.67 µs` · `1,677.4 µJ`** | `65.69 µs` · `1,978.4 µJ` | **Gana `LUT6` (`1.22×` velocidad, `1.18×` menos `measured_j`)**: `1.05 MB` en `f32` desborda la caché L2 de `1 MB` |
| **`NVIDIA Jetson Thor`** (`TI INA238` **`measured_j`**) | **`Batch = 64`** | `53.13 µs/tok` · `1,430.7 µJ` | **`32.00 µs/tok` · `874.5 µJ`** | **Gana `FPU` `f32` (`1.66×` velocidad, `1.64×` menos `measured_j`)**: pesos amortizados `64×` |
| **`Apple M3 Ultra`** (`32 MB` de caché L2 en núcleos P + `192 MB` de `SLC`, `XNU AMU` `reported_j`) | **`Batch = 1`** *(caliente en L2)* | `46.62 µs` · energía retirada | **`30.10 µs`** · energía retirada | **Gana `FPU` `f32` (`1.55×` velocidad)**: `1.05 MB` cabe dentro de la caché L2 de `32 MB` |
| **`Apple M3 Ultra`** (`XNU AMU` `reported_j`) | **`Batch = 64`** | `45.79 µs/tok` · energía retirada | **`17.79 µs/tok`** · energía retirada | **Gana `FPU` `f32` (`2.57×` velocidad)**: saturación vertical de `FPU` `NEON` |
| **`AMD Zen 5`** (`1 MB` de caché L2 + `32 MB` de caché L3, `Linux RAPL` `reported_j`) | **`Batch = 1`** *(caliente en L3)* | `85.42 µs` · `9,049.4 µJ` | **`45.19 µs` · `4,501.1 µJ`** | **Gana `FPU` `f32` (`1.89×` velocidad, `2.01×` menos `reported_j`)**: `FPU` de `512b` frente a lectura dispersa escalar |
| **`AMD Zen 5`** (`Linux RAPL` `reported_j`) | **`Batch = 64`** | `85.09 µs/tok` · `8,490.5 µJ` | **`17.91 µs/tok` · `1,825.9 µJ`** | **Gana `FPU` `f32` (`4.75×` velocidad, `4.65×` menos `reported_j`)**: dominio de `FPU` limitado por cómputo |

![Figura de datos en dos paneles. Panel izquierdo: cruce medido de latencia y julios entre Block64 LUT6 de 15,1 KB y FPU SIMD f32 verticalmente vectorizada de 1,05 MB en el measured_j de TI INA238 en NVIDIA Jetson Thor (LUT6 gana por 1,22x en velocidad y 1,18x en julios con desbordamiento de L2 de 1 MB en Batch=1; f32 gana por 1,66x en Batch=64), el reported_j de XNU AMU en Apple M3 Ultra y el reported_j de Linux RAPL en AMD Zen 5 (f32 gana hasta por 4,75x en velocidad y 4,65x en julios). Panel derecho: la Disciplina de Selección Numérica en Cuatro Regímenes que proyecta la decodificación en frío limitada por ancho de banda (Régimen I), el prellenado limitado por cómputo o caliente en caché (Régimen II), la optimización y física multiescala (Régimen III) y los libros mayores termodinámicos de Kulisch de 4.352 bits (Régimen IV).](/figures/numeric-regime-reconciliation/four-regime-crossover.svg)

*Figura 1. Izquierda: cruce medido en hardware entre `Block64` `LUT6` de `0.461 BPW` y la `FPU` `SIMD` `[f32; 8]` verticalmente vectorizada en `Jetson Thor` (`measured_j` de `TI INA238`), `M3 Ultra` (`reported_j` de `XNU AMU`) y `Zen 5` (`reported_j` de `Linux RAPL`). Derecha: Disciplina de Selección Numérica en Cuatro Regímenes resultante. Se proporciona una [copia en PNG](/figures/numeric-regime-reconciliation/four-regime-crossover.png).*

---

<div id="3-exact-systolic-fp32-tiles-k_tile--512-and-ring-r8-reproducible-ieee-754" class="anchor-alias" aria-hidden="true"></div>

## 3. Teselas sistólicas `FP32` exactas (`K_tile <= 512`) y `IEEE-754` reproducible en `Ring R8`

<div id="31-choice-free-proof-of-systolic--tensor-core-exactness-kulischexactfloatlean-h3" class="anchor-alias" aria-hidden="true"></div>

### 3.1 Demostración sin axioma de elección de la exactitud sistólica / de Tensor Core (`KulischExactFloat.lean`, `H3`)

¿Por qué presentan deriva entre fabricantes los Tensor Cores de `GPU` y las matrices sistólicas `MXU` de `TPU` (`BF16 -> FP32`)? No por la multiplicación, sino únicamente cuando un acumulador `FP32` supera $2^{24} = 16{,}777{,}216$, punto en el que el espaciado de la rejilla entera se ensancha de `ulp = 1` a `ulp >= 2`. Para cualesquiera pesos y activaciones codificados como enteros y acotados por $|w_{ik}| \le 127$ y $|x_k| \le 127$ (`Ternary` $\subset$ `Pentary` $\subset$ `INT4` $\subset$ `MXINT8`), particionar la profundidad de reducción $K$ en teselas acotadas de $K_{\text{tile}} \le 512$ garantiza:

$$
\left|\sum_{k=1}^{K_{\text{tile}}} w_{ik} x_k\right| \le 512 \times 127^2 = 512 \times 16{,}129 = 8{,}258{,}048 < 2^{23} < 2^{24} = 16{,}777{,}216
$$

En `proofs/WaiosProofs/KulischExactFloat.lean` (`Lean 4.36.0`, `0` `sorry`, `0` `Classical.choice`, `0` `ofReduceBool`, repetido sobre `6 / 6` núcleos independientes de prueba [6]), cuatro teoremas fijan esta cota y su frontera exacta de fallo:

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

1. `kulisch_int8_product_bound`: $\forall w, x \in [-127, 127],\; w \cdot x \in [-16{,}129, +16{,}129]$, demostrado mediante cuatro cuadrados binomiales no negativos $(127 \pm w)(127 \pm x) \ge 0$.
2. `kulisch_512_tile_step_and_significand_bound`: en cada paso $k < 512$, $|\text{acc} + p| \le 8{,}258{,}048 < 16{,}777{,}216$, de modo que `binary32RneGrid (acc + p) = acc + p` (`0` error de redondeo en cada toma).
3. `kulisch_binary32_significand_tightness_witness`: todo entero $z \in [-16{,}777{,}216, +16{,}777{,}216]$ se proyecta idénticamente sobre `binary32`, mientras que en $z = 2^{24} + 1 = 16{,}777{,}217$ (`ulp = 2`), `binary32RneGrid 16777217 = 16777216 != 16777217` bajo `RNE`.
4. `kulisch_systolic_tree_vs_sequential_invariance`: dentro de subtotales en $[-2{,}064{,}512, +2{,}064{,}512]$ ($4 \times 2{,}064{,}512 = 8{,}258{,}048 < 2^{24}$), la acumulación secuencial por plegado izquierdo, la acumulación sistólica en árbol binario equilibrado y las reducciones transpuestas de múltiples trabajadores evalúan exactamente al **mismo patrón de bits `binary32` (`0` `ULP` de deriva)**.

Dado que $8{,}258{,}048$ se sitúa por debajo de $2^{23} = 8{,}388{,}608$ con un margen de holgura de `2.03×` respecto de $2^{24}$, incluso los códigos `INT8` asimétricos ($[-128, +127]$, cuyo producto en el peor caso es $(-128)(-128) = 16{,}384$, con $512 \times 16{,}384 = 8{,}388{,}608 = 2^{23} < 2^{24}$) permanecen `100%` exactos dentro de los acumuladores `FP32` de Tensor Cores y `MXU` de `TPU` en el silicio `NVIDIA Blackwell`, `AMD CDNA`, `Apple AMX/Metal`, `Google Cloud TPU v4-v7`, `AWS Trainium` y `Groq LPU`.

<div id="34-operational-decision-procedure-for-runtime-ring-dispatch" class="anchor-alias" aria-hidden="true"></div>

### 3.4 Procedimiento operativo de decisión para el despacho de anillos en tiempo de ejecución

En el momento de enlazar un operador, el entorno de ejecución de `waiOS` selecciona el anillo determinista óptimo sin ajuste humano evaluando cuatro predicados estáticos `joule.shape` de `I16`:

$$
\operatorname{SelectRing}(W, B, \kappa, \text{role}) = \begin{cases}
R_8 \text{ (`ExactF64Superaccumulator`)}, & \text{if } \text{role} = \text{Ledger} \lor \text{role} = \text{AllReduce}, \\
R_8 \text{ (`f64` + `Dot2`)}, & \text{if } \text{role} = \text{Optimizer} \lor \kappa > 10^6, \\
R_3 \text{ ($K_{\text{tile}} \le 512$ Systolic)} \lor R_8 \text{ (`[f32; 8]`)}, & \text{if } B \ge 16 \lor |W|_{\text{bytes}} \le C_{\text{L2, L3}}, \\
R_0 \text{ (`LUT6`)} \lor R_1 \text{ ($E_8$)} \lor R_2 \text{ (`APoT`)}, & \text{otherwise (`Batch = 1..4` cold `DRAM` / edge `SRAM`).}
\end{cases}
$$

<div id="32-ring-r8-waios_ringsieee754_repro--zero-drift-f32-gemm-dot2-and-4352-bit-kulisch-ledgers-h4" class="anchor-alias" aria-hidden="true"></div>

### 3.2 `Ring R8` (`waios_rings::ieee754_repro`): `GEMM` `f32` sin deriva, `Dot2` y libros mayores de Kulisch de `4,352` bits (`H4`)

Implementado en Rust con `#![no_std]` y `#![forbid(unsafe_code)]` (`BLAKE3 = 1407af321ff786afd4562df441d7feed151ec516c8ac9f2984591ad739d47a93`), `Ring R8` proporciona tres primitivas `IEEE-754` exactas y reproducibles:

1. **`GEMM` `[f32; 8]` por pares canónica y verticalmente vectorizada (`batched_pinned_f32_gemm`).** Las bibliotecas `BLAS` convencionales vectorizan *horizontalmente* a lo largo del eje de reducción $k$, acoplando el agrupamiento de paréntesis a la anchura de carril de `NEON` (`4`) frente a `AVX-512` (`16`). En su lugar, `Ring R8` fija un árbol binario equilibrado canónico en $k$ (`PairwiseTreeAccF32`, `0` bytes de montículo) y vectoriza *verticalmente a través de `8` tokens del lote* (`[f32; 8]`). Cada carril `SIMD` calcula un token independiente con cero permutaciones horizontales, coincidiendo con `pinned_pairwise_dot_f32` de un solo token hasta **`0` `ULP`** en todas las `ISA` y alcanzando `17.79-17.91 µs/tok` en `M3 Ultra` y `Zen 5`.
2. **Transformaciones libres de error de `106` bits sin `FMA` (`Dot2`).** Mediante la partición de Veltkamp ($c = (2^{27} + 1)a$), `TwoProd` de Dekker y `TwoSum` de Knuth (`Dot2` de Ogita, Rump y Oishi [7]), `dot2_compensated_f64` ofrece `~106` bits (`quad-double`) de precisión de trabajo a velocidad de registros `FPU` *sin depender de la presencia de `FMA` en hardware*, recuperando el valor exacto `3.5` (`0` `ULP`) en $((10^9 + 1)(10^9 - 1)) + 3.25 + 0.25 - ((10^9 + 1)(10^9 - 1))$, donde el `f64` ingenuo colapsa a `0.0`.
3. **Superacumulador exacto `binary64` de `4,352` bits (`[u64; 68]`, `544 B`) de Ulf Kulisch (`ExactF64Superaccumulator`) [8].** Considérese la suma de cinco asientos físicos del libro mayor de energía que abarcan desde reservas cosmológicas o de flota hasta el borrado de un único bit de Landauer:

$$
S = \bigl[+10^{120},\; +1.0,\; +2.8709267 \times 10^{-21},\; -10^{120},\; -1.0\bigr]\text{ J} = +2.8709267 \times 10^{-21}\text{ J}
$$

El punto fijo `Q24` satura de forma asimétrica y anula el término de Landauer, devolviendo **`-5.96046 × 10^-8 J`** (signo erróneo y magnitud errónea por un factor de $2 \times 10^{13}\times$). El `f64` ingenuo de izquierda a derecha absorbe $+1.0$ y $+2.87 \times 10^{-21}$ dentro de $+10^{120}$, cancela $10^{120} - 10^{120} \to 0.0$ y suma $-1.0$, devolviendo **`-1.0 J`, es decir, alucinando julios físicos negativos**. Dado que todo `f64` finito es un racional diádico exacto $(-1)^s \cdot m \cdot 2^e$ ($0 \le m < 2^{53}$, $-1074 \le e \le 971$) y todo producto `f64 * f64` cumple $-2148 \le e_x + e_y \le 1942$, el registro fijo en complemento a dos de `4,352` bits (`544 B`, `8.5` líneas de caché) de Kulisch acumula **cualquier cantidad de valores o productos `f64` en cualquier permutación de hilos o nodos con cero redondeo intermedio**, redondeando una sola vez (`0.5 ULP` `RNE`) al leer el resultado (`+2.8709267e-21 J` en el `100%` de las permutaciones).

<div id="33-bit-level-derivation-of-the-4352-bit-kulisch-register-and-fma-free-dot2" class="anchor-alias" aria-hidden="true"></div>

### 3.3 Derivación a nivel de bits del registro de Kulisch de `4,352` bits y de `Dot2` sin `FMA`

Para facilitar una implementación independiente directa en entornos `#![no_std]`, dejamos constancia de la geometría exacta de bits de `ExactF64Superaccumulator` (`crates/waios-rings/src/ieee754_repro.rs`) y `dot2_compensated_f64`:

1. **Extensión exacta del producto diádico (`4,196` posiciones de significando más guarda de acarreo).** Todo valor finito normal o subnormal `IEEE-754` `binary64` se escribe de manera única como $x = (-1)^s \cdot M \cdot 2^E$, donde $M \in [0, 2^{53} - 1] \cap \mathbb{Z}$ y $E \in [-1074, 971] \cap \mathbb{Z}$ (representando $2^{-1074} = 2^{-1022 - 52}$ el menor cuanto subnormal $\approx 4.94 \times 10^{-324}$ y $(2^{53}-1)\cdot 2^{971} \approx 1.79769 \times 10^{308}$ el mayor `f64` finito). Para cualquier producto exacto $p = x \cdot y$:

$$
p = (-1)^{s_x \oplus s_y} (M_x M_y) \cdot 2^{E_x + E_y}, \qquad 0 \le M_x M_y < 2^{106}, \qquad -2148 \le E_x + E_y \le 1942
$$

El bit menos significativo de $p$ se sitúa en el peso $2^{-2148}$, mientras que el bit más significativo de un producto máximo $(2^{53}-1)^2 \cdot 2^{1942} < 2^{2048}$ se sitúa en el peso $2^{2047}$, lo que abarca $2047 - (-2148) + 1 = 4{,}196$ posiciones de bit. Reservar `68` palabras `u64` en complemento a dos (`68 × 64 = 4,352` bits = `544 B`) ancla el bit `0` de la palabra `0` en $2^{-2148}$ y el bit `63` de la palabra `67` en $2^{+2203}$ (`156` bits con signo de guarda de acarreo/préstamo por encima de $2^{2047}$, lo que permite más de $2^{155}$ acumulaciones de productos máximos `f64 * f64` sin desbordamiento). Puesto que la suma entera en complemento a dos `acc.merge(&peer_acc)` es estrictamente asociativa y conmutativa:

$$
\forall A, B, C \in \mathbb{Z}/2^{4352}\mathbb{Z}, \qquad (A \oplus B) \oplus C = A \oplus (B \oplus C), \qquad A \oplus B = B \oplus A
$$

las reducciones distribuidas de `LedgerEnergyReceipt` en `JouleDB` bajo planificaciones arbitrarias de hilos o topologías de red producen superacumuladores idénticos bit a bit de `544 B` y lecturas finales `RNE` de `0.5 ULP` idénticas bit a bit.

2. **Transformaciones libres de error `Dot2` sin `FMA` (`~106` bits de precisión de trabajo).** Allí donde `544 B` por escalar resultan innecesarios (como en bucles internos geométricos de `PDE`/`CAD` en el Régimen III), la partición de Veltkamp divide cualquier `f64` $a$ de `53` bits en mitades alta de `26` bits y baja de `27` bits exactas $(a_{\text{hi}}, a_{\text{lo}})$ empleando $c = (2^{27} + 1) \otimes a$:

$$
a_{\text{hi}} = c \ominus (c \ominus a), \qquad a_{\text{lo}} = a \ominus a_{\text{hi}}, \qquad a = a_{\text{hi}} + a_{\text{lo}} \text{ (exact)}
$$

`TwoProd` de Dekker calcula entonces $(p, e) = \operatorname{TwoProd}(a, b)$ satisfaciendo $p + e = a \cdot b$ **exactamente con operaciones puras `+`, `-`, `*` de `IEEE-754` y cero instrucciones `FMA`**, eliminando la deriva por disponibilidad de `FMA` entre `x86`, `Arm` y `wasm32` al tiempo que duplica la precisión efectiva de mantisa de `53` a `106` bits.

---

<div id="4-the-four-regime-numeric-discipline-and-the-nine-ring-atlas-r0-to-r8" class="anchor-alias" aria-hidden="true"></div>

## 4. La disciplina numérica de cuatro regímenes y el atlas de nueve anillos (`R0` a `R8`)

<div id="41-four-regime-numeric-selection-discipline" class="anchor-alias" aria-hidden="true"></div>

### 4.1 Disciplina de selección numérica en cuatro regímenes

| Régimen numérico | Carga de trabajo y restricción física | Sustrato canónico de `waiOS` / `JouleDB` | Motivo físico por el que pierden las representaciones rivales |
|---|---|---|---|
| **Régimen I · Decodificación en frío limitada por ancho de banda y `SRAM` de borde** | Decodificación `Batch = 1..4` que excede la caché `L2`/`L3` (`> 32 MB`), o `SRAM` en tesela de `MCU`/`FPGA`/`Tensix` | `Block64-QAT` `JouleBit-LUT6` / `SIMD-LUT4` (anillo `Q24` `i64`, `0.461-1.45 BPW`) | `f32` mueve `69.41×` más bytes de `DRAM`/token; `LUT6` gana `1.22×` en velocidad / `1.18×` en `measured_j` con desbordamiento de L2 de `1 MB` en `Thor` |
| **Régimen II · Prellenado limitado por cómputo y capas calientes en caché** | Prellenado `Batch >= 16-64`, puntuación `SQL` por lotes o capas especialistas residentes en caché `<= 32 MB` | `PinnedPairwiseF32` `[f32; 8]` verticalmente vectorizado (`Ring R8`) o `R3` sistólico con $K_{\text{tile}} \le 512$ | Las `FPU` dedicadas en hardware $24 \times 24$ / $8 \times 8$ y los Tensor Cores superan la lectura dispersa `LUT6` en `1.66×-4.75×` de velocidad y `1.64×-4.65×` de J con `H_proc = 0` |
| **Régimen III · Optimización multiescala, física y geometría** | Momentos de `AdamW` ($g^2 \sim 10^{-15}$), `RoPE`/softmax, cinemática robótica/`PDE`/`CAD` ($\kappa \le 10^{30}$) | `IEEE-754` `f32`/`f64` + `Dot2` sin `FMA` (`~106` bits) + `CORE-MATH` a `0.5 ULP` [3] | `Q24` anula `256 / 256` coordenadas pequeñas de `AdamW` a `0`; `Dot2` aporta precisión compensada de `106` bits sin deriva de `FMA` |
| **Régimen IV · Libros mayores termodinámicos y reducciones paralelas** | Sumas de `LedgerEnergyReceipt` en `JouleDB` ($10^{-21}\text{ J}$ a $10^{+120}\text{ J}$), liquidación Merkle, all-reduce distribuido | `ExactF64Superaccumulator` (superacumulador de Kulisch `[u64; 68]` de `4,352` bits) | El `f64` ingenuo alucina `-1.0 J` bajo cancelación y varía con el orden de hilos; `Q24` desborda; Kulisch es `100%` asociativo y exacto a `0.5 ULP` |

<div id="42-why-radix-3-ternary-alone-leaves-80-of-silicon-dark--and-the-r0-to-r8-atlas" class="anchor-alias" aria-hidden="true"></div>

### 4.2 Por qué la base ternaria 3 por sí sola deja a oscuras más del `80%+` del silicio, y el atlas `R0` a `R8`

El argumento clásico de libro de texto en favor de la aritmética ternaria minimiza la economía de base $E(r, N) = r \cdot \lceil \log_r N \rceil$ en $r = e \approx 2.718 \implies 3$ [9]. En silicio físico real, esa derivación incumple cuatro supuestos independientes: (i) la `SRAM`, la `DRAM` y los buses `CMOS` son físicamente biestables ($r_{\text{phys}} = 2$), de modo que $\log_2 3 \approx 1.585$ bits/trit o bien desperdicia el `20.8%` de los estados de `2` bits o bien exige desempaquetado por división de `5` trits/byte (`243 / 256`); (ii) la magnitud unitaria $\{-1, 0, +1\}$ carece por completo de rango dinámico intragrupo para canales de cola pesada; (iii) los hipercubos cartesianos $\{-1, 0, +1\}^d$ sufren pérdidas de conformación y empaquetamiento en alta dimensión frente a los empaquetamientos esféricos óptimos $E_8$ en 8D y de Leech $\Lambda_{24}$ en 24D de Viazovska [10, 11]; y (iv) sintetizar lógica ternaria sin multiplicadores sobre una `AMD Kria KV260` (`XCK26`) dejó **a oscuras `1,248 / 1,248` (`100%`) multiplicadores endurecidos `DSP48E2` de $27 \times 18$ bits**, del mismo modo que el desempaquetado ternario escalar deja varado más del `80%+` del área de pastilla en las `MXU` de `TPU` y los Tensor Cores de `GPU`.

![Diagrama técnico en dos paneles. Panel izquierdo: extensión de bits del superacumulador binary64 de Kulisch de 4.352 bits (68 x u64 = 544 B) desde 2^-2148 hasta 2^+2203, resolviendo [+10^120, +1.0, +2.87e-21, -10^120, -1.0] J al valor exacto +2.8709267e-21 J allí donde Q24 devuelve -5.96e-8 J y el f64 ingenuo devuelve -1.0 J, junto al techo entero exacto FP32 para K_tile <= 512 (8.258.048 < 16.777.216 frente al testigo RNE 16.777.217). Panel derecho: el atlas algebraico de nueve anillos R0 a R8 que proyecta lógica booleana LUT6, retículos E8/Leech, PoT/CSD diádicos, teselas sistólicas pentarias/MXINT8, RNS/NTT sin acarreo, Tropical/AdderNet, PGA entera de Clifford, propuesta y certificación física R7 e IEEE-754 reproducible R8 sobre las 14 familias globales de aceleradores.](/figures/numeric-regime-reconciliation/kulisch-and-r0-r8-rings.svg)

*Figura 2. Izquierda: extensión exacta de `4,352` bits del superacumulador `binary64` de Kulisch frente a la cancelación de `-1.0 J` en `f64` ingenuo y el techo de exactitud entera de Tensor Core $K_{\text{tile}} \le 512$ (`8,258,048 < 2^24`). Derecha: atlas algebraico de nueve anillos (`R0` a `R8`) que elimina el silicio varado en `14` familias globales de tejidos de cómputo ([`/hardware-constellation/`](/hardware-constellation/)). Se proporciona una [copia en PNG](/figures/numeric-regime-reconciliation/kulisch-and-r0-r8-rings.png).*

Para no dejar ningún hardware varado, `waiOS` proyecta nueve anillos algebraicos y físicos (`R0` a `R8`) sobre las unidades nativas exactas de ejecución de `14` familias globales de tejidos de cómputo:

| ID de anillo | Estructura algebraica y representación | Densidad efectiva | Dónde supera al ternario escalar $\{-1, 0, +1\}$ | Objetivos principales de silicio nativo |
|---|---|---|---|---|
| **`R0`** | Lógica booleana sub-bit / `BenesLUT6` ($\mathbb{F}_2^k \to \mathbb{F}_2$) | `0.0-0.5 BPW` | `0` `MAC` en tiempo de ejecución; compila competencias cristalizadas directamente en tablas de verdad `LUT` de `64` bits o etapas coincidencia-acción `P4` | `FPGA` (`XCK26`, `VU47P`, `XC7`, `iCE40`), `CGRA`, `DPU` `P4` `Pensando` |
| **`R1`** | `VQ` en retículo $E_8$ de Gosset y $\Lambda_{24}$ de Leech ($D_8^+$, `QuIP#`/`QTip` [11]) | `1.5-2.0 BPW` | Empaquetamiento esférico óptimo en 8D/24D [10]; menor `MSE` de cuantización a `< 2 BPW` mediante paridad exacta `XOR + add` | Decodificación limitada por ancho de banda en `CPU`, `GPU`, `LPU`, `DRAM-PIM` `UPMEM`, `UMA` |
| **`R2`** | `PoT` diádica, `APoT` / `CSD` ($\pm 2^{-a} \pm 2^{-b}$) y `LNS` | `2.0-4.0 BPW` | `shift + add` sin multiplicadores *con* `48-96 dB` de rango dinámico para valores atípicos y `100%` de densidad de código en base 2 (`0` desempaquetado en base 3) | `FPGA` sin `DSP`, `MCU` `Cortex-M`/`RISC-V` en metal desnudo, valores atípicos de `SSM`/atención |
| **`R3`** | Pentario equilibrado $\{-2..+2\}$ / `MXINT4` / `MXINT8` ($K_{\text{tile}} \le 512$) | `2.32-8.0 BPW` | Enciende el `100%` de los Tensor Cores endurecidos, `MXU` de `TPU`, `DSP48E2` (`2× INT8` SIMD), `XDNA 2` y `Hexagon HVX` con `H_proc = 0` | `TPU v4-v7`, `Blackwell`/`CDNA`, `Trainium`, `Groq LPU`, `Cerebras WSE-3`, `XCK26` |
| **`R4`** | `RNS` sin acarreo ($\prod \mathbb{Z}/m_i\mathbb{Z}$), `RRNS` y `NTT` en cuerpos finitos ($\mathbb{Z}_p$) | Modular exacto | Canales `LUT` paralelos `O(1)` `100%` libres de acarreo; autorreparación en `1` pasada frente a rayos cósmicos (`RRNS`); `SSM`/`FHE`/`ZKP` exactos en $O(N\log N)$ | `FPGA` `LUT6`, `PIM` `UPMEM`, `NPU` fotónicas `WDM`, `VPU` `Fabric`, silicio espacial |
| **`R5`** | Semianillo tropical $(\mathbb{Z}, \max, +)$ y `AdderNet` $L_1$ ($-\|W - X\|_1$) | Exacto `i8`/`i16` | `0` multiplicaciones por isomorfismo `ReLU`-tropical; resuelve Viterbi y enrutamiento en una pasada de árbol comparador | `DPU` `BlueField`/`Pensando`, `NPU` de borde `Hailo`/`Ethos-U55`, árboles en `FPGA` |
| **`R6`** | `PGA` entera de Clifford $\mathcal{G}(3,0,1)$ y cuaterniones de Lipschitz $\mathbb{H}_{\mathbb{Z}}$ | Rotor exacto | Equivarianza exacta de cuerpo rígido en $SE(3)$ con `4×-9×` menos parámetros que matrices $3 \times 3$ y `0` deriva | Robótica corporizada, gemelos `MuJoCo`, `CAD`/`FEA`, geometría biomolecular |
| **`R7`** | Propuesta y certificación física ($\mathcal{O}_{\text{phys}} \to C(z^*) \in \{0,1\}$) | `1` pulso/`p-bit`/cúbit | Convierte muestreadores ruidosos cuánticos, fotónicos (`TFLN`/`MZI`), neuromórficos (`TTFS`), `p-bit` u organoides (`MEA`) en motores `H_res = 0` mediante compuertas digitales exactas de residuo o testigo entero | `QPU` `IonQ`/`IBM`/`QuEra`/`D-Wave`, `Q.ANT`, `Loihi 2`/`Xylo`, `Extropic`, `FinalSpark` |
| **`R8`** | `IEEE-754` reproducible y exacto (`[f32; 8]` por pares, `Dot2`, Kulisch `4,352b`) | `32-4,352 b` | Precisión relativa en `616` décadas, ventaja de `FPU` de `1.66×-4.75×` caliente en caché o por lotes, `0` `ULP` de deriva, libros mayores asociativos exactos de julios | Todas las `CPU` `SIMD` `IEEE-754` (`AVX-512`, `NEON`, `SVE2`, `RVV`, `VSX`, `LSX`) y `FPU` de `GPU` |

---

<div id="5-eliminating-stranded-silicon-across-all-14-global-compute-fabric-families" class="anchor-alias" aria-hidden="true"></div>

## 5. Eliminación del silicio varado en las `14` familias globales de tejidos de cómputo

Un fallo central de ingeniería en los entornos de formato único, ya sean marcos `BF16` exclusivos para `CUDA` o entornos ternarios de búsqueda exclusivos para CPU, es el *silicio varado*: dejar inactivas columnas pagadas de multiplicadores en hardware, matrices sistólicas, motores vectoriales o procesadores de bancos en memoria. La Tabla 5 proyecta los nueve anillos de `waiOS` (`R0` a `R8`) sobre la totalidad de las **`14` familias globales de tejidos de cómputo** catalogadas en [`/hardware-constellation/`](/hardware-constellation/) (estado de laboratorio `Measured` y especificaciones arquitectónicas `Company-reported` / `Literature / Reported`):

| Familia global de tejidos | Ecosistemas representativos de silicio | Ruta nativa de datos en hardware | Anillo(s) de `waiOS` asignados y contrato de invarianza |
|---|---|---|---|
| **1 · `TPU` sistólicas de hiperescala y `ASIC` tensoriales** | Google Cloud `TPU v4-v7`, `Coral Edge TPU`, AWS `Trainium`/`Inferentia2`, Azure `Maia`, Huawei `Ascend` | `MXU` sistólicas `128×128` / `256×256` `BF16 -> FP32` e `INT8 -> INT32` | **`R3`** (entero exacto en `MXU` `FP32` con $K_{\text{tile}} \le 512$, `H_proc = 0`) + **`R8`** (reducciones `VPU`) |
| **2 · `LPU` deterministas en `SRAM`, `ASIC` de oblea y flujo de datos** | Groq `LPU` (`230 MB` `SRAM`), Cerebras `WSE-3` (`44 GB` `SRAM`), SambaNova `RDU`, Tenstorrent `Tensix`, `MN-Core 2`, Furiosa `RNGD`, `Maverick-2` | Flujos `VLIW` planificados por compilador, `900k` núcleos espaciales en oblea, teselas `Tensix` de `5` RISC-V + `1.5 MB` de `SRAM` | **`R1`** (`VQ` `E8` en `SRAM` de tesela), **`R3`** (tesela exacta `INT8`/`MXFP`), **`R4`** (`RNS` por tesela) |
| **3 · Tejidos `GPU` `SIMT` y de teselas matriciales** | NVIDIA `Blackwell` (`sm_110` `Jetson Thor`, `B200`), AMD `CDNA3/4` y `RDNA 3.5` (`Radeon 8060S`), Apple `Metal 4`, Intel `Xe`/`Gaudi`, Qualcomm `Adreno 643` | Tensor Cores `IMMA` / `WMMA` / `simdgroup_matrix` + `SRAM` de grupo de trabajo `WGSL` + `SPIR-V` `OpSUDotAccSat` | **`R3`** (Tensor Core con $K_{\text{tile}} \le 512$), **`R0`/`R2`** (mariposa en `SRAM` de grupo), **`R8`** (`[f32; 8]` y `Dot2`) |
| **4 · `NPU` espaciales de cliente y borde** | AMD `XDNA 2` (`AIE-ML v2`), Qualcomm `Hexagon v68-v79` (`HVX`+`HMX`), Apple `ANE`, `Hailo-8/10H` | Mallas `2D` de teselas `VLIW`, `HVX` de `1024b` (`103 GMAC/s` `Measured`), motores de grafos `LUT16` paletizados | **`R3`** (`INT8 -> INT32` con desplazamiento y redondeo exactos), **`R1`** (`lut16` paletizado), **`R5`** (norma espacial $L_1$ en `Hailo`) |
| **5 · `FPGA`, `CGRA` y lógica espacial** | AMD `Kria XCK26` (`117k` `LUT6` + `1,248` `DSP48E2`), `Virtex VU47P` (`9,024` `DSP48E2`), `Artix-7`, `Versal`, Intel `Agilex 7`, Lattice `iCE40`, Efficient `E1` | Tejido `LUT` de `6` entradas + columnas endurecidas `DSP48E2` de $27 \times 18 \to 45$ bits + `BRAM`/`UltraRAM` | **`R0`** (`BenesLUT6` en tejido `LUT`) **simultáneamente con `R3`** (empaquetado de doble carril `2× INT8` en la totalidad de los `1,248` `DSP48E2`) |
| **6 · `DPU` en red y enclaves** | NVIDIA `BlueField-3/4` (`DPA` `RISC-V` de `256` hilos), AMD `Pensando` (`P4` `TCAM`+`SRAM`), Marvell `OCTEON 10`, AWS `Nitro` | Canalizaciones de paquetes coincidencia-acción a velocidad de línea de `400-800 Gbps` y enclaves en hardware | **`R0`** (`BenesLUT6` compilado `1:1` a tablas coincidencia-acción `P4`) + **`R5`** (enrutamiento tropical a velocidad de línea) |
| **7 · Procesamiento en memoria (`PIM`)** | `DRAM-PIM` `UPMEM` (`2,560` `DPU` `RISC` de `32b` dentro de módulos `DIMM` `DDR4`, `> 2 TB/s`), SK Hynix `GDDR6-AiM`, Samsung `HBM-PIM` | Procesadores `RISC` de banco sin multiplicadores (`64 KB` `WRAM`/banco) y `MAC` a nivel de banco | **`R0`/`R1`/`R4`** (`RNS` sin acarreo + `BinaryHV` de `10,000` bits con `XOR+POPCNT` dentro de bancos `DRAM`) |
| **8 · Unidades de procesamiento cuántico (`QPU`)** | Iones atrapados (`IonQ`, `Quantinuum`), superconductores (`IBM Heron`, `IQM`, `Rigetti`), átomos neutros (`QuEra`, `Pasqal`), fotónicas (`Quandela`), `D-Wave` | Muestreo cuántico nativo con `GPI2`/`CZ`/bloqueo de Rydberg/`QUBO` | **`R7`** (propuesta cuántica $z^* \to$ compuerta digital exacta de testigo entero $C(z^*) = 1$, `H_res = 0`) |
| **9 · Motores fotónicos clásicos tensoriales y `NTT`** | `Q.ANT LENA` (`NPU` fotónica analógica `TFLN`), `MZI` de Lightmatter, `NTT` óptica `Etile` de Optalysys | Mezcla no lineal de ondas ópticas, mallas `MZI` de Clements en $SU(N)$, Fourier/`NTT` óptica | **`R7`** (propuesta óptica + residuo iterativo digital $r = b - A\hat{x}$) y **`R4`** (`1` módulo/longitud de onda en `WDM`) |
| **10 · Silicio neuromórfico guiado por eventos** | SynSense `Xylo Audio 3`, Intel `Loihi 2` (`Hala Point`), `SpiNNaker2`, BrainChip `Akida` | Núcleos síncronos enteros `CuBa-LIF` (`Xylo`) y mallas asíncronas de impulsos graduados | **`R3`** (`SNN` entera `100%` determinista en `Xylo`) y **`R7`** (propuesta de impulso `TTFS` + compuerta digital) |
| **11 · Silicio termodinámico `p-bit`** | Extropic `X-0`/`Z-1` (ruido térmico `p-bit`), Normal Computing `CN101` | Relajación subumbral $k_B T$ de Boltzmann/Gibbs y difusión de Ornstein-Uhlenbeck | **`R7`** (propuesta de muestra de Gibbs en femtojulios condicionada por comprobación entera exacta de energía/restricciones) |
| **12 · `TEE` confidenciales y `VPU` de `ZKP`/`FHE`** | Intel `TDX`, AMD `SEV-SNP`, NVIDIA `CC`, Fabric `VPU`, Cornami `TruStream`, Ingonyama | Cifrado de memoria en hardware + `NTT` sobre `Goldilocks`/`BabyBear`/`Mersenne31` y `TFHE` | **`R4`** (pruebas `ZK-STARK` con `NTT` en cuerpos primos) y **`R0`** (`BenesLUT6` $\equiv$ arranque programable de `TFHE`) |
| **13 · Plataformas de biocomputación / wetware** | FinalSpark `Neuroplatform`, Cortical Labs `CL1` | Organoides corticales vivos / cultivos neuronales sobre matrices `MEA` `CMOS` | **`R7`** (propuesta de reservorio biológico de trenes de impulsos estrictamente aislada tras la compuerta digital `C(z^*) = 1`) |
| **14 · `ISA` vectoriales globales de `CPU` y `MCU`** | `x86_64` (`AMX`/`AVX-512`), `ARMv9` (`SME2`/`SVE2`), `RISC-V` (`RVA23` `RVV`), `s390x`, `OpenPOWER` (`MMA`), `LoongArch64`, `Cortex-M55` + `Ethos-U55` | Registros vectoriales/matriciales de `128-1024b` y `MCU` deterministas con `SRAM`/`MRAM` | **`R0`-`R6` + `R8`** (exactitud bit a bit en `11` objetivos `840d67d0...` y `Ring R8` `1407af32...`, `0` `ULP`) |

<div id="51-end-to-end-multi-regime-forward-backward-and-ledger-execution-flow" class="anchor-alias" aria-hidden="true"></div>

### 5.1 Flujo de ejecución multirrégimen de extremo a extremo: paso hacia adelante, retropropagación y libro mayor

En un sistema autónomo real de carga mixta, que combina prellenado continuo de instrucciones, decodificación autorregresiva de tokens para un usuario individual, actualizaciones continuas de pesos en línea y liquidación criptográfica de energía, forzar un único formato numérico en las cuatro fases acarrea severas penalizaciones de latencia, energía o estabilidad numérica. Bajo la Disciplina de Selección Numérica en Cuatro Regímenes, un único ciclo de avance, retropropagación y liquidación transita limpiamente entre representaciones sin perder jamás la reproducibilidad bit a bit entre fabricantes:

1. **Fase de prellenado (`Batch = 64`, Régimen II $\to$ `Ring R8` / `R3`):** los bloques entrantes de contexto se ejecutan en árboles `FPU` `SIMD` `[f32; 8]` verticalmente vectorizados (`17.79-32.00 µs/tok`, `1.66×-4.75×` más rápidos que `LUT6`) o en Tensor Cores sistólicos `INT8 -> FP32` con $K_{\text{tile}} \le 512$ (`8,258,048 < 2^24`, `0` error de redondeo).
2. **Fase de decodificación (`Batch = 1` en `DRAM` fría / desbordamiento de L2 de `1 MB`, Régimen I $\to$ `R0`/`R1`/`Q24`):** la generación autorregresiva de un solo token conmuta hacia `Block64-QAT` `JouleBit-LUT6` comprimido `69.41×` (`15,108 B` frente a `1,048,576 B` en `f32`) o libros de códigos en retículo `E8`, evitando atascos de ancho de banda en `DRAM` (`1.22×` más rápido y `1.18×` menos `measured_j` de `TI INA238` en `Jetson Thor`).
3. **Fase de optimización y realimentación cinemática (Régimen III $\to$ `Ring R8` `f32`/`f64` + `Dot2`):** los gradientes pequeños retropropagados ($g \in [10^{-6}, 10^{-4}]$) actualizan los momentos de `AdamW` $v_t = \beta_2 v_{t-1} + (1 - \beta_2)g_t^2 \sim 10^{-15}$ en `IEEE-754` `f32`/`f64` (`256 / 256` coordenadas preservadas frente a `0 / 256` en `Q24`), mientras que los residuos geométricos con alto número de condición se ejecutan mediante `Dot2` de `106` bits sin `FMA`.
4. **Fase de liquidación del libro mayor termodinámico (Régimen IV $\to$ `ExactF64Superaccumulator`):** las lecturas de energía en hardware de cada fase, estrictamente segregadas por clase de telemetría (`measured_j` frente a `reported_j` frente a `est_j`), se pliegan en superacumuladores de Kulisch `[u64; 68]` de `4,352` bits específicos de cada clase (`sum_receipt_joules_exact_kulisch`), garantizando concordancia exacta a `0.5 ULP` en la raíz Merkle bajo permutaciones arbitrarias de trabajadores distribuidos.

<div id="52-summary-comparison-against-ideological-single-format-stacks" class="anchor-alias" aria-hidden="true"></div>

### 5.2 Comparación resumida frente a pilas ideológicas de formato único

| Criterio de evaluación | Pila `BLAS` sin fijar pura en `FP16`/`BF16` | Pila pura en punto fijo `Q24` + ternario escalar | Pila reconciliada `waiOS` de cuatro regímenes + nueve anillos (`R0`-`R8`) |
|---|---|---|---|
| **Deriva `ULP` de `f32`/`f64` entre ISA** | `1-10+ ULP` de deriva entre `AVX-512`, `NEON` y planificaciones de hilos | Evita `f32` prohibiendo por completo las `FPU` de hardware | **`0` `ULP` de deriva (`1407af32...`)** en `10 / 10` `ISA` conformes mediante árboles verticales `[f32; 8]` y `Dot2` |
| **Supervivencia de gradientes pequeños en `AdamW` ($g = 10^{-6}$)** | `0%` en `FP16` sin escalar (`< 6e-8`); `100%` en pesos maestros `FP32` | **`0 / 256` (`100%` de subdesbordamiento a `0` en `Q24`)** | **`256 / 256` (`100%` vivos)** en `f32`/`f64` del Régimen III |
| **Eficiencia en `Batch = 1` con desbordamiento de caché de `1 MB` (`Thor`)** | Desborda la caché de nivel 2 de `1 MB` (`65.69 µs`, `1,978.4 µJ` `measured_j` `INA238`) | **`53.67 µs`, `1,677.4 µJ` `measured_j` `INA238` (ventaja de `1.22×` / `1.18×`)** | Enruta automáticamente a `Block64` `LUT6` del Régimen I (`1,677.4 µJ` `measured_j`) |
| **Prellenado `Batch = 64` / caliente en caché (`Zen 5`)** | Rápido (`~18 µs/tok`), `SIMD` horizontal no determinista | Lento (`85.09 µs/tok`, `8,490.5 µJ` `reported_j` `RAPL`) | **`17.91 µs/tok`, `1,825.9 µJ` `reported_j` `RAPL` (ventaja de `4.75×` / `4.65×`)** con `0` `ULP` |
| **Utilización de `DSP48E2` endurecidos / Tensor Cores** | Usa Tensor Cores con deriva `FP32` no asociativa (`K > 512`) | **`0 / 1,248` (`0%`) `DSP48E2` utilizados** (`100%` de silicio varado) | **`100%` de `DSP48E2` (`2× INT8`) y Tensor Cores (`K_tile <= 512`)** con `H_proc = 0` |
| **Libro mayor multiescala de julios (`10^-21` a `10^+120 J`)** | Alucina **`-1.0 J`** bajo cancelación catastrófica | Satura/subdesborda (`-5.96e-8 J`, signo y escala erróneos) | **Exacto `+2.8709267e-21 J`** (`0.5 ULP` `RNE`, Kulisch `544 B` `100%` asociativo) |

---

<div id="6-falsification-criteria-and-open-engineering-boundaries" class="anchor-alias" aria-hidden="true"></div>

## 6. Criterios de falsación y fronteras abiertas de ingeniería

Cada afirmación matemática y microarquitectónica de este estudio se empareja con una prueba concreta de refutación (`NUM-F1` a `NUM-F6`) y fronteras abiertas explícitas:

| ID de falsador | Afirmación sometida a prueba | Condición concreta de refutación | Estado empírico actual y frontera abierta |
|---|---|---|---|
| **`NUM-F1`** · *Paridad física `Ring R8` en IBM Z `s390x`* | Nuestra discrepancia de `f32` en `s390x` de `waiOS-H32` (`3.76e-6`) fue un error `TCG` de `qemu-s390x 5.1.0`, y el silicio físico `z15`/`z16`/`z17` coincide bit a bit con `0.9999399566476458` y `Ring R8` `1407af32...` | Ejecutar `h33_float_double_reconciliation_bench` sobre hardware nativo IBM `LinuxONE` (`z16`/`z17`) produce una divergencia `>= 1 ULP` respecto de las otras `10` `ISA` | Error `TCG` de emulador aislado; el resumen entero `840d67d0...` ya coincidió en `s390x`; el recibo nativo de `Ring R8` sobre hardware `LinuxONE` está programado |
| **`NUM-F2`** · *Desplazamiento del cruce de caché `LUT6` frente a `f32`* | `LUT6` supera a la `FPU` `f32` en CPU únicamente cuando los pesos `f32` desbordan la caché local con tamaño de lote bajo (`Batch = 1..4`) | En un modelo `7B-70B` transmitido en frío desde `DRAM` (`4-140 GB` >> `192 MB` `SLC`) con `Batch = 1`, `f32` supera a `Block64` `LUT6` en latencia o julios | Cruce verificado a la escala de una sola proyección de `1.05 MB` (desbordamiento de L2 de `1 MB` en `Thor` frente a L2 caliente de `32 MB` en `M3 Ultra`); las curvas completas de cruce `INA238` multicapa en `70B` permanecen abiertas |
| **`NUM-F3`** · *Guarda de entradas subnormales / `BF16` en teselas sistólicas $K_{\text{tile}} \le 512$* | Las teselas sistólicas `INT8`-en-`BF16 -> FP32` permanecen exactas (`0` redondeo) bajo cualquier orden interno de árbol cuando $|w|, |x| \le 127$ y $K_{\text{tile}} \le 512$ | Cualquier Tensor Core de fabricante o `MXU` de `TPU` trunca significandos intermedios `FP32` por debajo de `24` bits (por ejemplo, un truncamiento no documentado de acumulador de `19` bits similar a `TF32`) | Exactitud del acumulador `FP32` de `24` bits demostrada en `KulischExactFloat.lean`; la autoprueba de arranque en hardware inyecta el testigo `16,777,216` frente a `16,777,217` para detectar modos de mantisa reducida |
| **`NUM-F4`** · *Envolvente de desbordamiento de Kulisch de `4,352` bits* | `ExactF64Superaccumulator` (`[u64; 68]`) acumula millones de valores o productos finitos `f64` con `0` redondeo intermedio | Una suma de $> 2^{55}$ términos máximos `f64` ($\pm 1.798 \times 10^{308}$) desborda los `57` bits de guarda de acarreo por encima de $2^{2147}$ | `[u64; 68]` ofrece `4,352 - 4,291 = 61` bits altos de guarda/signo (`> 10^18` adiciones máximas de `10^308` antes de desbordar el acarreo); las entradas no finitas `NaN`/`Inf` se marcan y rechazan explícitamente |
| **`NUM-F5`** · *Integración trascendental de `CORE-MATH`* | La reproducibilidad bit a bit entre `ISA` de `Ring R8` se extiende desde núcleos racionales y de producto escalar (`+`, `-`, `*`, `/`, `sqrt`, `Dot2`) hasta funciones trascendentales de `Softmax`/`RoPE` | Llamar directamente a `f32::exp` o `f32::sin` de `std` de la plataforma introduce una deriva de `0.5-2.0 ULP` entre `glibc` y `libSystem` | Las primitivas racionales/GEMM/`Dot2`/Kulisch de `Ring R8` emplean cero llamadas a `libm` de plataforma; las adaptaciones polinómicas `#![no_std]` a `0.5 ULP` de `CORE-MATH` para `exp`/`sincos` están en integración |
| **`NUM-F6`** · *Sobrecoste por tasa de rechazo en muestreadores físicos `R7`* | La propuesta y certificación `R7` convierte hardware ruidoso cuántico/fotónico/termodinámico en motores `H_res = 0` mediante la comprobación digital $C(z^*) = 1$ | Cuando el ruido del dispositivo físico lleva la probabilidad de aceptación $\Pr[C(z^*) = 1] \to 0$, las propuestas repetidas gastan más energía que la resolución digital directa `R0`-`R4` | Acotado por topes de microjulios `Cinder`: si las propuestas del oráculo `R7` incumplen $C(z^*) = 1$ dentro del presupuesto, la ejecución retrocede de forma determinista hacia `R3`/`R4` digitales exactos |

---

<div id="references" class="anchor-alias" aria-hidden="true"></div>

## Referencias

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
