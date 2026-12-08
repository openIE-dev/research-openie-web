---
title: "Computación agnóstica del conjunto de instrucciones más allá del duopolio de x86 y Arm: invariancia bit a bit en once arquitecturas a través del orden de bytes, la anchura de palabra y los tejidos vectoriales abiertos"
deck: "Examen de por qué la dependencia de bibliotecas matemáticas de fabricantes y los supuestos implícitos de C++ sobre punteros y orden de bytes sostienen el duopolio de arquitecturas del conjunto de instrucciones (ISA) de procesadores, y demostración de invariancia criptográfica de cero bits en la salida a través de once arquitecturas de 32 bits, 64 bits, little-endian y big-endian que abarcan la mitad inferior de un reloj de arena universal de la computación."
lang: "es"
source: "isa-agnostic-computing"
complete: true
---

<div id="isa-agnostic-computing-beyond-the-x86-and-arm-duopoly-eleven-architecture-bit-invariance-across-endianness-word-width-and-open-vector-fabrics" class="anchor-alias" aria-hidden="true"></div>

*Revisión e1f71e37, 1 de diciembre de 2026. Puentes interactivos: [Hardware Constellation](/hardware-constellation/) · [Language Constellation](/constellation/). Datos y código: [research.openie.dev/data/](/data/).*

> **Corregido el 8 de diciembre de 2026.** Una cifra de energía que este artículo da para `Apple M3 Ultra` es la estimación del sistema operativo de la energía de la unidad central de procesamiento (CPU) de un solo proceso y no abarca nada más. Las cifras que no se sostienen así están marcadas como retiradas.

<div id="abstract" class="anchor-alias" aria-hidden="true"></div>

## Resumen

Durante más de dos décadas, la computación de propósito general y acelerada se ha consolidado en torno a dos ecosistemas dominantes de arquitectura del conjunto de instrucciones (`ISA`): `x86_64` en estaciones de trabajo y servidores de Advanced Micro Devices (`AMD`) e `Intel`, y `AArch64` (`Arm`) en procesadores móviles, portátiles y nativos de la nube, junto con pilas de software de unidades de procesamiento gráfico (`GPU`) de un único fabricante. La sabiduría convencional atribuye exclusivamente a la madurez del silicio la lenta adopción de arquitecturas de estándar abierto (`RISC-V`, `OpenPOWER`, `OpenSPARC`), soberanas diseñadas desde cero (`LoongArch64`), de malla espacial de teselas (`Tensix`, `Maverick-2`, diseños de unidad de procesamiento de lenguaje (`LPU`) y motor a escala de oblea (`WSE`)) y de procesamiento en memoria sobre memoria dinámica de acceso aleatorio (`DRAM-PIM`). Sin embargo, auditar los entornos de ejecución en producción de aprendizaje automático, bases de datos y sistemas revela una causa estructural más aguda: **una barrera artificial de software creada por bibliotecas de fabricantes en punto flotante sin fijar (`CUDA`, `oneDNN`, `Accelerate`) y por supuestos implícitos de `C`/`C++` sobre anchuras de puntero de `64` bits y disposición de memoria little-endian (`LSB`)**. Siempre que poner en marcha un nuevo procesador exige portar millones de líneas de núcleos matemáticos ajustados en ensamblador y depurar derivas silenciosas de serialización o de reducción entre órdenes de bytes, el silicio aspirante queda excluido desde el Día 0 con independencia de su eficiencia física energética.

Este artículo examina las **cinco olas globales de hardware** que desafían el duopolio de `x86` y `Arm` en `2025-2026` y evalúa el entorno de ejecución determinista `waiOS` + `JouleDB` (`#![no_std]`, `#![forbid(unsafe_code)]`) a lo largo de una **prueba de binarios compilados en once arquitecturas** (`waiOS-H32`). Abarcando tres anfitriones físicos (`Apple M3 Ultra` `Mach-O 64b arm64`, `AMD Zen 5` en Executable and Linkable Format (`ELF`) `64b LSB x86-64` y `NVIDIA` (arquitectura `Blackwell`) `Jetson Thor` `ELF 64b LSB aarch64`) y ocho objetivos `ELF` compilados para `ISA` foráneas (RISC-V de `64` bits (`RV64`) que emite **`632` instrucciones nativas vectoriales y de manipulación de bits del Application Profile 2023 (`RVA23`) Vector Extension (`RVV`) `1.0` + `Zbb`**, `LoongArch64` con instrucción única y múltiples datos (`SIMD`) de `128` bits Loongson Extension (`LSX`), `OpenPOWER` little-endian (`LE`), `OpenPOWER` big-endian (`BE`), International Business Machines (`IBM`) `Z s390x BE` big-endian, Scalable Processor Architecture (`SPARC`) `V9 BE` big-endian, `x86 i686` de `32` bits y `Arm ARMv7` de `32` bits), cada objetivo sella **exactamente el mismo resumen raíz de Merkle de hash criptográfico de `256` bits (`BLAKE3`) y Algoritmo de Hash Seguro (`SHA-256`)**: `840d67d0abe05af8ed3e958e70508de0a59c858a6b2f2bfe8c32e2652d18956d` (`0` bits de deriva de salida en inferencia neuronal `Block64-QAT` `Q24`, decodificación en red de Gosset `E8`, contenedores Weight Synapse (`JSYN-v1`), recuperación asociativa `BinaryHV` de `10,000` dimensiones y firmas `Ed25519`). Situada debajo de [`/constellation/`](/constellation/) (`270` gramáticas superficiales verificadas proyectadas sobre `131` constructos universales en la parte superior), la invariancia de hardware en `11` `ISA` + `14` tejidos completa un **Reloj de Arena Universal de la Computación** en el que cualquier lenguaje de programación desciende de forma determinista sobre cualquier sustrato biestable o físico sin cautividad de fabricante.

**En palabras sencillas**

1. Los nuevos chips informáticos especializados y de código abierto (`RISC-V`, `OpenPOWER`, `LoongArch`, procesadores `DRAM` en memoria y matrices espaciales de flujo de datos) tienen dificultades para abrirse paso no solo porque diseñar chips sea difícil, sino porque el software dominante de inteligencia artificial (`AI`) y de sistemas presupone en secreto disposiciones de chip `Intel`/`AMD` o `Arm`, punteros de `64` bits, orden de bytes little-endian y bibliotecas matemáticas específicas de cada fabricante.
2. Al escribir el sustrato central de cómputo y base de datos (`waiOS` + `JouleDB`) en Rust `#![no_std]` seguro en memoria mediante entramado explícito de orden de bytes en cable y anillos algebraicos exactos (`Q24`, redes `E8`, hipervectores de `10,000` bits y `Ring R8`), cualquier chip capaz de sumar, desplazar, calcular OR exclusivo (`XOR`) y contar bits ejecuta toda la pila desde el Día 0 con cero adaptación manual en ensamblador.
3. Compilados y ejecutados en **once objetivos distintos de procesador** (cubriendo palabras de `32` y `64` bits, órdenes de bytes tanto little-endian como big-endian (`s390x`, `SPARC V9`, `OpenPOWER BE`) e instrucciones vectoriales abiertas `RISC-V RVA23`), los once objetivos producen **exactamente el mismo hash criptográfico de `256` bits (`840d67d0...956d`)**, detectando incluso un error oculto de punto flotante dentro de un antiguo emulador de mainframe mientras la tubería entera permaneció `100%` exacta.

<div id="terms-and-evidence-labels" class="anchor-alias" aria-hidden="true"></div>

## Términos y etiquetas de evidencia

<ul id="terms">
<li>ISA, CPU, GPU, NPU, TPU, LPU, RDU, DPU, QPU, SNN, MCU, FPGA, CGRA, ASIC, VLIW, OoO, IPC, ROB: arquitectura del conjunto de instrucciones, unidad central de procesamiento, unidad de procesamiento gráfico, unidad de procesamiento neuronal, unidad de procesamiento tensorial, unidad de procesamiento de lenguaje, unidad de flujo de datos reconfigurable, unidad de procesamiento de datos (o unidad de procesamiento en DRAM de `UPMEM` donde se indique), unidad de procesamiento cuántico, red neuronal de impulsos, unidad microcontroladora, matriz de puertas programables en campo, matriz reconfigurable de grano grueso, circuito integrado de aplicación específica, palabra de instrucción muy larga, ejecución fuera de orden, instrucciones por ciclo y búfer de reordenamiento</li>
<li>LSB, MSB, LE, BE, ELF, EABI5, ABI, IEEE, ULP, TCG, QEMU, BMC, NDA, OSS, OSL, ESA: byte menos significativo primero (little-endian), byte más significativo primero (big-endian), little-endian, big-endian, Executable and Linkable Format (`ELF32`, `ELF64`), Embedded Application Binary Interface versión 5, interfaz binaria de aplicaciones, Institute of Electrical and Electronics Engineers (`IEEE-754`), unidad en el último lugar, Tiny Code Generator, Quick Emulator, controlador de administración de placa base, acuerdo de confidencialidad, software de código abierto, Open Source Lab (Oregon State University) y Agencia Espacial Europea</li>
<li>RV64, RV64GC, RVA23, RVV, RVM, LA64, LSX, LASX, LBT, SW64, E2K, VSX, MMA, VIS, AVX, SSE, NEON, SVE2, SME2, AMX: RISC-V de 64 bits, perfil comprimido de propósito general de RISC-V, RISC-V Application Profile 2023 (`RVA23`), extensión vectorial de RISC-V (`RVV 1.0`), extensión matricial de RISC-V, LoongArch de 64 bits, extensiones SIMD de `128` y `256` bits de Loongson, Loongson Binary Translation, arquitectura Sunway de 64 bits, arquitectura VLIW Elbrus 2000, OpenPOWER Vector Scalar Extension, Matrix-Multiply Assist, SPARC Visual Instruction Set, Advanced Vector Extensions, Streaming SIMD Extensions, Arm Advanced SIMD, Scalable Vector Extension 2, Scalable Matrix Extension 2 y Advanced Matrix Extensions</li>
<li>PIM, DRAM, SRAM, MRAM, WRAM, HBM, DDR4, DIMM, PCIe, NoC, CFU, RTL, VHDL, ICA, TSU, TOPS: procesamiento en memoria, memoria dinámica de acceso aleatorio, memoria estática de acceso aleatorio, memoria magnetorresistiva de acceso aleatorio, RAM de trabajo (`UPMEM`), memoria de gran ancho de banda, DRAM síncrona Double Data Rate 4, módulo de memoria dual en línea, Peripheral Component Interconnect Express, red en chip, Custom Function Unit (extensión acoplada de núcleo en `FPGA`), nivel de transferencia de registros, VHSIC Hardware Description Language, Intelligent Compute Architecture (`NextSilicon`), Thermodynamic Sampling Unit (`Extropic`) y tera-operaciones por segundo</li>
<li>WAIOS, RCE, JSYN, LUT, LUT6, QAT, BPW, Q24, HV, R0, R1, R2, R3, R4, R5, R6, R7, R8, XOR, POPCNT: Hardware-Invariant Operating Substrate (`waiOS`), Reality Code Engine, formato Weight Synapse de `JouleDB` (`JSYN-v1`), tabla de búsqueda (`JouleBit-LUT6`), entrenamiento consciente de la cuantización (`Block64-QAT`), bits por peso, anillo en punto fijo con signo 40.24, hipervector (`BinaryHV`), anillos algebraicos/físicos canónicos de `waiOS` (`R0` a `R8`), OR exclusivo y recuento de población de bits</li>
<li>BLAKE3, SHA, XNU, AMU, RAPL, TI, INA238, DC, CUDA, LLVM, VLA, VLEN, SYCL, HIP, TVM, MLIR, CIRCT, IREE, EDA, FRAM, CRC, GF, FIPS, C, ISA-F1: hash criptográfico de 256 bits `BLAKE3`, Algoritmo de Hash Seguro (`SHA-256`), núcleo híbrido de macOS (`XNU`), contadores de energía Activity Monitor Unit de Apple, contadores de energía en chip Running Average Power Limit, Texas Instruments (monitor de potencia de riel de CC `INA238`), corriente continua, Compute Unified Device Architecture, infraestructura de compiladores Low Level Virtual Machine, agnóstico de la longitud vectorial, longitud en bits del registro vectorial en hardware (`VLEN`), capa de programación heterogénea en C++ de Khronos (`SYCL`), Heterogeneous-Compute Interface for Portability, Tensor Virtual Machine (`Apache TVM`), Multi-Level Intermediate Representation, Circuit IR Compilers and Tools, Intermediate Representation Execution Environment (`MLIR-IREE`), automatización de diseño electrónico, RAM ferroeléctrica, comprobación de redundancia cíclica, cuerpo de Galois (`GF(2^255 - 19)`), Federal Information Processing Standards (`FIPS 180-4`), lenguaje de programación C y prefijo de falsador del estudio agnóstico de `ISA` (`ISA-F1` a `ISA-F5`)</li>
<li>RV64IM, RV32IMAC, ARM64, SVE, TMUL, POWER, POWER10, SPARC, LEON, LEON4, GR740, CVA6, XCK26, KV260, XC7A100T, XC7A200T, QCM6490, DK, E7, EM, RV1, ROMA, ITX: perfiles de RISC-V de 64 y 32 bits (`RV64IM`, `RV32IMAC`), Arm de 64 bits (`ARM64`), Scalable Vector Extension, Tile Matrix Multiply (`Intel AMX TMUL`), arquitectura de servidor IBM `POWER` / `POWER10`, Scalable Processor Architecture (`SPARC V9`, procesadores endurecidos contra radiación `LEON` / `LEON4` / `GR740`), núcleo RISC-V de clase de aplicación `CVA6` de ETH Zürich, FPGAs Xilinx `Kria KV260` (`XCK26`) y `Artix-7` (`XC7A100T` / `XC7A200T`), Qualcomm `QCM6490`, Alif Ensemble `DK-E7`, servidor RISC-V sin sistema intermedio Scaleway `EM-RV1`, DeepComputing `DC-ROMA III` y factor de forma de placa base Mini-`ITX`</li>
<li>AMD, NVIDIA, AGX, IBM, SK, ETH, UCB, DARE, TT, ANT, WSE, AI, HPC, SDK, TCB, PD, DSP, HVX, WGSL, SPIR, PTX, DPC, BLAS, RNS, INT8, INT4, BF16, FP16, FP32, FMA, CMOS, DFF, PE, ZKP, TEE, KV, WLIQKV01, PMIC, GGUF, WASM, KB, MB, GB, TB: Advanced Micro Devices, computación acelerada de NVIDIA (`Jetson AGX`), International Business Machines, `SK Hynix`, Escuela Politécnica Federal de Zúrich (`ETH`), University of California Berkeley (etiqueta de máquina `UCB` en `ELF`), iniciativa European High-Performance Computing Digital Autonomy with RISC-V in Europe (`DARE`), Tenstorrent (`TT-Metalium`), procesadores fotónicos `Q.ANT`, Wafer-Scale Engine de Cerebras (`WSE-3`), inteligencia artificial, computación de alto rendimiento, kit de desarrollo de software, base informática confiable, dominio de protección de `seL4`, procesador digital de señales, Hexagon Vector Extensions, WebGPU Shading Language, Standard Portable Intermediate Representation (`SPIR-V`), Parallel Thread Execution, Data Parallel C++ (`DPC++`), Basic Linear Algebra Subprograms, sistema numérico de residuos, enteros de 8 y 4 bits, Brain Floating Point 16, punto flotante de 16 y 32 bits, multiplicación-acumulación fusionada, semiconductor complementario de óxido metálico, biestable tipo D, elemento de procesamiento (`liquid_silicon_pe`), prueba de conocimiento cero, entorno de ejecución confiable, caché de atención clave-valor, cabecera en cable de caché `KV` entera desagregada, circuito integrado de gestión de energía (`qcom_pmic`), GPT-Generated Unified Format, WebAssembly (`wasm32-wasip1`), kilobyte, megabyte, gigabyte y terabyte</li>
</ul>

Cada cifra cuantitativa de este estudio lleva una etiqueta explícita de epistemología de fuente, y cada objetivo de ejecución separa estrictamente las mediciones físicas de potencia en hardware respecto de la conformidad funcional en `ISA` foráneas (`measured_j ⊥ reported_j ⊥ est_j ⊥ unmetered`):

| Etiqueta | Alcance epistémico |
|---|---|
| **Proyección** (`Projection`) | Un escenario prospectivo de hoja de ruta condicionado a supuestos declarados de fabricación de silicio o adopción de estándares |
| **Declarado por la empresa** (`Company-reported`) | Una especificación de chip, frecuencia/recuento de núcleos o capacidad de SDK declarada por un fabricante de silicio o consorcio sin auditoría externa independiente |
| **Registrado** (`Filed`) | Una especificación ratificada o divulgación pública de subvención institucional (como `RISC-V International RVA23` o `EuroHPC DARE`) |
| **Literatura / Reportado** (`Literature / Reported`) | Un estudio revisado por pares de arquitectura de computadoras o compiladores reportado por investigadores externos |
| **Medido** (`Measured`) | Una inspección determinista de binario compilado (`llvm-objdump`, `readelf`), resumen criptográfico de Merkle `BLAKE3` / `SHA-256` o lectura física de energía en anfitrión procedente de artefactos reproducibles de Open Interface Engineering (`h32_alt_isa_revolution_gauntlet.rs`, `results/h32_alt_isa_revolution_proof.json`; `Signed Provenance · Self-Checked`). Los objetivos `ELF` de `ISA` foráneas ejecutados bajo emulación de usuario/sistema en `QEMU` llevan explícitamente la etiqueta **`unmetered`** (`board_metered: false`, evaluando la conformidad funcional de `ISA`/orden de bytes/anchura de palabra, jamás energía emulada), mientras que los anfitriones físicos `NVIDIA Jetson Thor` (`measured_j` de `TI INA238`), `AMD Zen 5` (`reported_j` de `Linux RAPL`) y `Apple M3 Ultra` (`reported_j` de `XNU AMU`) cuentan con telemetría de hardware calibrada |

---

<div id="1-deconstructing-the-artificial-software-barrier-protecting-the-x86-and-arm-duopoly" class="anchor-alias" aria-hidden="true"></div>

## 1. Deconstrucción de la barrera artificial de software que protege el duopolio de `x86` y `Arm`

<div id="11-three-hidden-assumptions-that-lock-modern-software-to-two-cpu-families" class="anchor-alias" aria-hidden="true"></div>

### 1.1 Tres supuestos ocultos que atan el software moderno a dos familias de `CPU`

¿Por qué los procesadores diseñados desde cero, incluidas las arquitecturas de estándar abierto respaldadas por nodos modernos de semiconductores, sufren sistemáticamente retrasos plurianuales de puesta en marcha de software en cargas de trabajo de inteligencia artificial (`AI`), bases de datos y sistemas? Inspeccionar las pilas dominantes en `C++` y `Python` (`PyTorch`, `TensorFlow`, `vLLM`, `llama.cpp`, RocksDB y middleware embebido) permite aislar tres antipatrones generalizados de software:

1. **Explosión combinatoria de núcleos de fabricante por `ISA` ($M \times N$ núcleos escritos a mano).** Las pilas dominantes de inferencia y álgebra lineal dependen de millones de líneas de intrínsecos en ensamblador específicos de cada arquitectura (`CUDA PTX`, `AVX-512`/`AMX` en `Intel oneDNN`, `NEON`/`SVE` en `Arm Compute Library`, `Apple Accelerate`). Dar soporte a $M$ variantes de cuantización u operadores a través de $N$ arquitecturas de procesador exige escribir y mantener $O(M \times N)$ motores traseros inseguros en ensamblador. Cualquier `ISA` aspirante que carezca de un equipo dedicado de 50 ingenieros de núcleos ejecuta bucles escalares de respaldo no optimizados a un nivel entre `10×-100×` inferior a la capacidad del silicio.
2. **Reinterpretación implícita de memoria little-endian (`LSB`) (riesgos de puntero con `reinterpret_cast`).** Los cargadores heredados de tensores en `C`/`C++` (`GGUF`, estructuras planas con `mmap`, rutas rápidas de `Protobuf`) convierten habitualmente punteros crudos de bytes de archivo o socket directamente en `uint32_t*`, `uint64_t*` o `float*`, dando por supuesta memoria anfitriona little-endian. En arquitecturas empresariales, de telecomunicaciones y aeroespaciales big-endian (`MSB`) (`IBM Z s390x`, `OpenPOWER BE`, `OpenSPARC V9 / LEON`), las conversiones de punteros ciegas al orden de bytes desordenan silenciosamente cada peso, longitud de cabecera y estado de hash.
3. **Anchura implícita de puntero de `64` bits (truncamiento `usize == 64` y deriva de hash).** Los sistemas que aplican funciones hash directamente a longitudes `usize` sin entramado canónico en `u64` (`to_le_bytes()`) o que presuponen arenas virtuales de `> 4 GiB` no logran compilar o producen resúmenes divergentes en objetivos embebidos, industriales y tolerantes a la radiación de `32` bits (`i686`, `ARMv7`, `RV32IMAC` y las `DPU` `DRAM` de `32` bits de `UPMEM`).

<div id="12-three-testable-hypotheses-h1-to-h3" class="anchor-alias" aria-hidden="true"></div>

### 1.2 Tres hipótesis contrastables (`H1` a `H3`)

Formulamos y contrastamos tres hipótesis en orden ascendente:

- **`H1` (hipótesis de invariancia con cero deriva en once arquitecturas):** expresar la inferencia neuronal (`Block64-QAT` `Q24`), los cuantizadores en red de empaquetamiento óptimo de esferas (`E8`), los hipervectores asociativos (`BinaryHV` de `10,000` bits), los contenedores de pesos (`JSYN-v1`) y los recibos criptográficos de Merkle en Rust `#![no_std]` `#![forbid(unsafe_code)]` sobre un entramado explícito y canónico en cable little-endian produce **resúmenes de Merkle `BLAKE3` y `SHA-256` de `256` bits idénticos (`0` bits de deriva)** a lo largo de `11` arquitecturas compiladas que abarcan palabras de `32` y `64` bits y órdenes de bytes `LSB` y `MSB`.
- **`H2` (hipótesis de autovectorización vectorial abierta sin intrínsecos):** dado que los bucles internos de `waiOS` (`JouleBit-LUT6`, `Block64`, `BinaryHV` con `XOR + POPCNT`) consisten en plegados enteros puros paralelos en datos sobre porciones libres de solapamiento de punteros (disciplina de préstamo `&[u64]` / `&[u8]`), `rustc`/`LLVM` desciende automáticamente *exactamente el mismo código fuente portable en Rust* hacia **`632` instrucciones nativas vectoriales y de manipulación de bits `RISC-V RVA23` (`RVV 1.0` + `Zbb`)** e instrucciones `SIMD` `LSX` de `128` bits en `LoongArch64` con `0` intrínsecos `unsafe` específicos del objetivo.
- **`H3` (hipótesis del reloj de arena universal de la computación):** emparejar [`/constellation/`](/constellation/) (`270` gramáticas verificadas de lenguajes superficiales $\to$ `131` constructos) por encima de `Formas` deterministas canónicas y los anillos `R0` a `R8` con [`/hardware-constellation/`](/hardware-constellation/) (`11` `ISA` de `CPU` + `14` familias de aceleradores) por debajo reduce una matriz de adaptación de lenguaje por hardware de $O(L \times F)$ a proyecciones lineales de $O(L + F)$.

---

<div id="2-five-wave-global-taxonomy-of-architectures-beyond-x86-and-arm-20252026" class="anchor-alias" aria-hidden="true"></div>

## 2. Taxonomía global en cinco olas de arquitecturas más allá de `x86` y `Arm` (`2025-2026`)

El examen del diseño global de procesadores en estándares abiertos, programas soberanos, empresas emergentes espaciales, fabricantes de memoria y lógica reconfigurable revela cinco olas arquitectónicas bien diferenciadas (`Literature / Reported`, `Filed` y `Company-reported`):

| Ola global | `ISA`, chips y organizaciones representativas (`2025-2026`) | Primitivas vectoriales, matriciales y de memoria | Madurez de cadena de herramientas en Rust / `Linux` y límite franco |
|---|---|---|---|
| **Ola 1 · `ISA` abiertas de `CPU` de propósito general libres de regalías** | **`RISC-V RVA23`** [1] (placas base `DeepComputing` para Framework 13, `SpacemiT K3`, `Tenstorrent Ascalon` `OoO` de anchura `8`, `AheadComputing`, `Ventana Veyron V2`, `OpenXiangShan Kunminghu-v3` [2], `EuroHPC DARE`); **`OpenPOWER v3.1`** [3] (`IBM POWER10/11`, `Raptor Talos II`/`Blackbird` con `BMC` abierto sin blobs binarios, `Microwatt`); **`OpenSPARC V9 / LEON4 / NOEL-V`** (silicio espacial `GR740` de `Frontgrade Gaisler`) y **`J-Core`** (`SuperH`) | `RVA23` exige **`RVV 1.0`** (`128-1024b`), **`Zbb`** (`cpop`), **`Zvbb`** (`vcpop.v`); `OpenPOWER` aporta `VSX` de `128b` + **`MMA`** en núcleo (`INT8`/`INT4`/`BF16`); `SPARC VIS` | Nivel oficial Tier-2 en Rust (`riscv64gc`, `powerpc64le`, `powerpc64`, `sparc64`). El silicio `RVA23` (`2025-2026`) cierra la brecha vectorial de las placas previas a `RVA23`; `OpenPOWER` sobresale en servidores auditables por el propietario (`OSU OSL`), aunque carece de factores de forma portátiles; `LEON` apunta a aviónica endurecida contra radiación de la `ESA` |
| **Ola 2 · `ISA` soberanas de `CPU` diseñadas desde cero** | **`LoongArch64` (`LA64`)** [4] (`Loongson 3A6000`, escritorio `3B6600`, servidor `3C6000` de `16-64c`, SoC `2K3000`); **`SW64`** (HPC con memoria rápida local `SW26010-Pro` de `384` núcleos); **`Elbrus E2K`** (`VLIW` explícito de `25` op/ciclo) | `LoongArch` **`LSX`** (`SIMD` de `128b`, `vpcnt`) + **`LASX`** (`SIMD` de `256b`) + `LBT`; `SW64` `SIMD` de `512b` + memorias locales por núcleo | **`loongarch64-unknown-linux-gnu` es Tier-2 oficial en Rust** (`Linux 5.19+`, `LLVM` principal, placas comerciales a `~\$260-\$420` sin `NDA`); en cambio, `SW64` y `E2K` siguen restringidas por bifurcaciones regionales cerradas de compiladores |
| **Ola 3 · `ISA` espaciales, de malla de teselas y flujo de datos en tiempo de ejecución** | **Tenstorrent `Tensix`** (`Wormhole n150/n300`, `Blackhole`, `TT-Metalium` abierto [5]); **NextSilicon `Maverick-2`** (`ICA` en `5 nm`); **Groq `LPU`** [6]; **Cerebras `WSE-3`**; **SambaNova `RDU`**; **Mill Computing** Belt `ISA` | Elimina el impuesto de silicio del `40%-60%` en renombrado de registros/`ROB`/coherencia de `OoO`: `Tensix` integra `5` pequeños núcleos `RISC-V` + `1.5 MB` de `SRAM` + `NoC` `2D` por tesela; `LPU`/`WSE-3` transmiten `230 MB-44 GB` de `SRAM` de forma determinista | Encaje ideal para teselas `Block64` de `0.461-1.45 BPW` de `waiOS`, que caben al `100%` en la `SRAM` de cada tesela con `0` tráfico externo de `DRAM` |
| **Ola 4 · Procesamiento en memoria (`PIM`) y oráculos `R7`** | **`UPMEM` `DRAM-PIM`** [7] (`2,560` `DPU` `RISC` multihilo independientes de `32` bits dentro de módulos `DIMM` `DDR4`, `64 KB` de `WRAM`/núcleo, `> 2 TB/s` de ancho de banda interno); `SK Hynix AiM` / `Samsung HBM-PIM`; `SynSense Xylo`, `Loihi 2`, `Extropic TSU`, `Q.ANT`, `IonQ`/`QuEra` | El compilador principal `LLVM` `dpu-upmem-dpurte-clang` compila código `#![no_std]` directamente en `2,560` núcleos de bancos de memoria; los muestreadores físicos proponen candidatos `R7` | `UPMEM` elimina el cuello de botella del bus de memoria de la CPU en `BinaryHV` `XOR + POPCNT` de `10,000` dimensiones de `JouleDB` y en `RNS` sin acarreo `R4`; los muestreadores físicos `R7` se fijan en `H_res = 0` mediante compuertas enteras |
| **Ola 5 · Núcleos blandos abiertos en `FPGA` + `CFU` personalizadas** | **`VexRiscv` / `NaxRiscv`** [8], **`CVA6` de ETH Zürich**, **`Microwatt` `OpenPOWER`** sintetizados sobre placas comerciales `AMD Kria KV260` (`XCK26`) y `Artix-7` (`XC7A100T` / `XC7A200T`) | Unidades de función personalizada (`CFU`) de `RISC-V` estrechamente acopladas que ejecutan `JouleBit-LUT6` / `BenesLUT6` en `1` ciclo de reloj | Coste `0` de fabricación de `ASIC` a medida; la cadena de herramientas abierta `Yosys + nextpnr` (`openXC7`) elimina los servidores propietarios de licencias `EDA` |

---

<div id="3-the-eleven-architecture-compiled-binary-gauntlet-waios-h32" class="anchor-alias" aria-hidden="true"></div>

## 3. La prueba de binarios compilados en once arquitecturas (`waiOS-H32`)

<div id="31-cross-endian-lsbmsb-cross-word-width-3264-bit-and-multi-isa-verification-h1--h2" class="anchor-alias" aria-hidden="true"></div>

### 3.1 Verificación entre órdenes de bytes (`LSB`/`MSB`), anchuras de palabra (`32`/`64` bits) y múltiples `ISA` (`H1` y `H2`)

Para contrastar `H1` y `H2` sin parches `#cfg` en el código fuente ni tolerancias específicas por objetivo, la carga de trabajo única `#![no_std]` `#![forbid(unsafe_code)]` `h32_alt_isa_revolution_gauntlet.rs` se compiló en binarios nativos `Mach-O` y estáticos `Linux` `ELF32`/`ELF64` a través de **once objetivos distintos de arquitectura** (`3` anfitriones físicos de silicio en laboratorio + `8` objetivos de `ISA` foráneas) y se ejecutó de extremo a extremo (`Measured`, sellado en `results/h32_alt_isa_revolution_proof.json`):

![Figura de matriz de once arquitecturas que muestra el formato del binario compilado, la familia de ISA, la anchura de palabra de 32 bits frente a 64 bits, el orden de bytes little-endian LSB frente a big-endian MSB, el perfil vectorial y de manipulación de bits incluyendo 632 instrucciones nativas RISC-V RVA23 RVV 1.0 + Zbb, la auditoría secuencial del coseno en f32 (aislando el error TCG de QEMU 5.1.0 en s390x frente al resultado exacto 0.999940 en 10/10 objetivos) y el resumen de Merkle BLAKE3 + SHA-256 de 256 bits idéntico bit a bit en 11/11 objetivos 840d67d0abe05af8ed3e958e70508de0a59c858a6b2f2bfe8c32e2652d18956d, con separación explícita entre measured_j/reported_j físicos y unmetered en objetivos foráneos.](/figures/isa-agnostic-computing/eleven-isa-endian-matrix.svg)

*Figura 1. Matriz de invariancia de binarios compilados `Mach-O` / `ELF` en once arquitecturas (`waiOS-H32`). Todos los objetivos de `32` bits, `64` bits, little-endian (`LSB`) y big-endian (`MSB`) sellan el mismo resumen de Merkle `BLAKE3` + `SHA-256` de `256` bits `840d67d0...52d18956d` (`0` bits de deriva de salida). Los objetivos foráneos en `QEMU` llevan etiquetas de conformidad `unmetered`, estrictamente separadas de la telemetría de hardware en anfitriones físicos. Se proporciona una [copia en PNG](/figures/isa-agnostic-computing/eleven-isa-endian-matrix.png).*

| Objetivo n.º y formato binario | Familia de `ISA` | Palabra / orden | Perfil vectorial y de manipulación de bits | Alcance de telemetría | Auditoría coseno `f32` | `Q24` + `E8` + `BinaryHV` + Merkle `BLAKE3` |
|---|---|---|---|---|---|---|
| **1 · `Apple M3 Ultra`** (`Mach-O 64b arm64`) | Arm `AArch64` | `64b` · `LSB` | `aarch64_neon_asimd` | Físico (`XNU AMU` `reported_j`) | `0.9999399566476458` | **`840d67d0...52d18956d`** |
| **2 · `AMD Zen 5`** (`ELF 64b LSB x86-64`) | `x86_64` | `64b` · `LSB` | `x86_64_avx2_sse42` (anfitrión `AVX-512`) | Físico (`Linux RAPL` `reported_j`) | `0.9999399566476458` | **`840d67d0...52d18956d`** |
| **3 · `NVIDIA Jetson Thor`** (`ELF 64b LSB aarch64`) | Arm `AArch64` | `64b` · `LSB` | `aarch64_neon_asimd` | Físico (`TI INA238` **`measured_j`**) | `0.9999399566476458` | **`840d67d0...52d18956d`** |
| **4 · `RISC-V 64`** (`ELF 64b LSB UCB RISC-V`) | **`RISC-V` (`RV64`)** | `64b` · `LSB` | `RV64GC` + **`632` op `RVA23` `RVV 1.0`+`Zbb`** | Conformidad (`unmetered`) | `0.9999399566476458` | **`840d67d0...52d18956d`** |
| **5 · `LoongArch64`** (`ELF 64b LSB LoongArch`) | **`LoongArch` (`LA64`)** | `64b` · `LSB` | `loongarch64_lsx128` (`SIMD` `LSX` de `128b`) | Conformidad (`unmetered`) | `0.9999399566476458` | **`840d67d0...52d18956d`** |
| **6 · `OpenPOWER LE`** (`ELF 64b LSB PowerPC64`) | **`OpenPOWER` (`v3.1`)** | `64b` · `LSB` | `openpower_ppc64le_vsx` | Conformidad (`unmetered`) | `0.9999399566476458` | **`840d67d0...52d18956d`** |
| **7 · `OpenPOWER BE`** (`ELF 64b MSB PowerPC64`) | **`OpenPOWER` (`v3.1`)** | `64b` · **`MSB`** | `openpower_ppc64_be_vsx` | Conformidad (`unmetered`) | `0.9999399566476458` | **`840d67d0...52d18956d`** |
| **8 · `IBM Z s390x BE`** (`ELF 64b MSB IBM S/390`) | **`IBM Z` (`z/Arch`)** | `64b` · **`MSB`** | `s390x_zvector_be` | Conformidad (`unmetered`) | `0.00000376` *(error `TCG` de `QEMU 5.1`)* | **`840d67d0...52d18956d`** *(¡exacto!)* |
| **9 · `OpenSPARC V9 BE`** (`ELF 64b MSB SPARC V9`) | **`OpenSPARC` / `LEON`** | `64b` · **`MSB`** | `sparc64_v9_vis_be` | Conformidad (`unmetered`) | `0.9999399566476458` | **`840d67d0...52d18956d`** |
| **10 · `x86 i686 32-Bit`** (`ELF 32b LSB 80386`) | `x86` (`32` bits) | **`32b`** · `LSB` | `i686_sse2_32b` | Conformidad (`unmetered`) | `0.9999399566476458` | **`840d67d0...52d18956d`** |
| **11 · `Arm ARMv7 32-Bit`** (`ELF 32b LSB EABI5`) | `ARMv7` (`32` bits) | **`32b`** · `LSB` | `armv7_vfp_32b` | Conformidad (`unmetered`) | `0.9999399566476458` | **`840d67d0...52d18956d`** |

<div id="32-three-empirical-findings-from-the-eleven-target-gauntlet" class="anchor-alias" aria-hidden="true"></div>

### 3.2 Tres hallazgos empíricos de la prueba en once objetivos

1. **Disciplina canónica de orden de bytes en cable a través de tres objetivos big-endian (`MSB`) y dos de `32` bits.** Cada producto escalar entero `Q24` `Block64-QAT` (`cos_ppm = 999,911`), decodificación en red de Gosset $E_8$ de `8` dimensiones, serialización de pesos `JSYN-v1`, recuperación asociativa `BinaryHV` de `10,000` bits, firma `Ed25519` y raíz `MerkleTree` `SHA-256` convergió en `840d67d0abe05af8ed3e958e70508de0a59c858a6b2f2bfe8c32e2652d18956d` (`11 / 11` exactos). Formalmente, sea $\operatorname{enc}_{\text{LE}}: \mathbb{Z}/2^{64}\mathbb{Z} \to \{0, \dots, 255\}^8$ la proyección canónica de bytes little-endian (`u64::to_le_bytes`) y sea $\operatorname{dec}_{\text{LE}}$ (`u64::from_le_bytes`) su inversa izquierda exacta a través de las rutas de carga y almacenamiento tanto `LSB` (movimiento identidad) como `MSB` (una única instrucción de hardware `bswap` / `rev`):

$$
\forall \text{ISA} \in \{1, \dots, 11\},\; \forall w \in \mathbb{Z}/2^{64}\mathbb{Z}, \qquad \operatorname{dec}_{\text{LE}}^{\text{ISA}}\!\bigl(\operatorname{enc}_{\text{LE}}^{\text{ISA}}(w)\bigr) = w
$$

2. **Poder de aislamiento de fallos de los anillos enteros exactos (detección de `QEMU 5.1.0` en `s390x`).** En `s390x` big-endian bajo `qemu-s390x 5.1.0`, el solapamiento de registros vectoriales en `TCG` corrompió la comprobación diagnóstica del coseno en `f32` (`3.76 × 10^-6` frente a `0.9999399566476458` en las otras `10` `ISA`; analizado en [`/papers/numeric-regime-reconciliation/`](/papers/numeric-regime-reconciliation/)), mientras que la tubería puramente entera `waiOS` + `JouleDB` ejecutada dentro de *exactamente el mismo binario `s390x`* permaneció completamente inmune y emitió el resumen exacto de flota de `256` bits `840d67d0...52d18956d`.
3. **Generación de código vectorial nativo `RISC-V RVA23` (`RVV 1.0` + `Zbb`) sin `unsafe` (`632` instrucciones).** El desensamblado de la compilación `#![no_std]` `#![forbid(unsafe_code)]` para `riscv64gc-unknown-none-elf` generada con `-C target-feature=+v,+zbb` (`crates/waios-jouledb/src/alt_isa.rs`) confirmó **`632` instrucciones nativas vectoriales `RVV 1.0` y de manipulación de bits `Zbb`** (`vsetivli zero, 8, e64, m4, ta, ma`, `vle64.v v8, (a0)`, `vxor.vv`, `cpop`) emitidas automáticamente a partir de código Rust seguro y portable sin un solo bloque de ensamblador en línea.

<div id="33-assembly-level-lowering-across-rv64-rva23-loongarch64-lsx-and-big-endian-msb-targets" class="anchor-alias" aria-hidden="true"></div>

### 3.3 Descenso a nivel de ensamblador en objetivos `RV64 RVA23`, `LoongArch64 LSX` y big-endian `MSB`

Para comprender por qué Rust con `#![forbid(unsafe_code)]` alcanza un alto aprovechamiento vectorial en `ISA` abiertas y soberanas emergentes sin intrínsecos específicos de arquitectura, examinemos los tres núcleos internos críticos dentro de `h32_alt_isa_revolution_gauntlet.rs`:

1. **Recuperación asociativa de Hamming `BinaryHV` de `10,000` bits (`[u64; 157]` `XOR + POPCNT`):**
   Escrito en Rust portable como un plegado de iteradores emparejados sobre bloques fijos `[u64; 157]` (`a.iter().zip(b.iter()).map(|(&x, &y)| (x ^ y).count_ones()).sum::<u32>()`), `LLVM` reconoce tanto las cotas de porción libres de solapamiento como la semántica de recuento de población en hardware:
   - En **`RISC-V RVA23` (`+v,+zbb`)**, `rustc` configura grupos vectoriales `RVV 1.0` de `64` bits (`vsetivli zero, 8, e64, m4, ta, ma`), transmite palabras contiguas `u64` mediante `vle64.v`, calcula diferencias bit a bit mediante `vxor.vv` e invoca reducciones nativas `Zbb` `cpop` / de población vectorial, aportando una fracción sustancial de las **`632` instrucciones emitidas `RVV 1.0` + `Zbb`**.
   - En **`LoongArch64` (`loongarch64-unknown-linux-gnu`)**, `LLVM` desciende exactamente el mismo bucle a cargas vectoriales `LSX` de `128` bits (`vld`), `vxor.v` y `vpcnt.d` (recuento de población por carril de `64` bits) sin un solo atributo `#cfg` para `loongarch64`.
   - En **`IBM Z s390x` y `OpenPOWER BE` big-endian**, la primitiva canónica `u64::from_le_bytes` compila en una única carga en hardware con inversión de bytes (`lrvg` en `s390x`, `ldbrx` en `PowerISA`), tras lo cual las operaciones `XOR` y `POPCNT` (`popcnt` / `cntpopd`) a nivel de registro son algebraicamente invariantes frente a cualquier permutación de bits.

2. **Acumulación canónica `Q24` `Block64-QAT` (anillo exacto `i64` / `i128`):**
   A diferencia de las reducciones horizontales `SIMD` en punto flotante (árboles `vfadd` cuyo redondeo varía entre `LSX` de `128b`, `LASX` de `256b`, `AVX-512` de `512b` y `RVV` de longitud variable `VLEN`), la suma entera `Q24` en $\mathbb{Z}/2^{64}\mathbb{Z}$ y $\mathbb{Z}/2^{128}\mathbb{Z}$ es **estrictamente asociativa y conmutativa**:

$$
\forall x_1, \dots, x_K \in \mathbb{Z}, \quad \left|\sum_{k=1}^{K} x_k\right| < 2^{63} \implies \operatorname{Reduce}_{\text{RVV}(VLEN=128)}(x) = \operatorname{Reduce}_{\text{RVV}(VLEN=1024)}(x) = \operatorname{Reduce}_{\text{s390x-BE}}(x)
$$

   Por consiguiente, las arquitecturas agnósticas de la longitud vectorial (`VLA`), tales como `RISC-V RVV 1.0` (`VLEN = 128..1024`) y `Arm SVE2` (`128..2048`), pueden cambiar dinámicamente la anchura física de sus registros vectoriales de una generación de chips a otra sin alterar un solo bit de salida.

3. **Decodificación en red de Gosset `E8` ($D_8^+ = D_8 \cup (D_8 + \frac{1}{2}\mathbf{1})$):**
   La decodificación de una palabra código de `8` dimensiones en la red $E_8$ emplea únicamente comprobaciones de paridad de `8` bytes (paridad de suma `XOR`) y desplazamientos exactos de semienteros (rejilla duplicada en `i32`), ejecutándose de manera idéntica sobre pares de dos registros en `ARMv7`/`i686` de `32` bits y sobre registros anchos en `RV64`/`LA64`/`OpenPOWER` de `64` bits (`cos_ppm = 999,911` en los `11 / 11` objetivos).

<div id="34-canonical-wire-framing-primitives-and-disassembled-rva23-vector-loop" class="anchor-alias" aria-hidden="true"></div>

### 3.4 Primitivas canónicas de entramado en cable y bucle vectorial `RVA23` desensamblado

Todos los errores entre `ISA` que encontramos o auditamos en entornos externos de tensores en `C++` se remontaban a conversiones implícitas de memoria en el orden de bytes del anfitrión o a la serialización de enteros del tamaño de un puntero. En `crates/waios-jouledb/src/alt_isa.rs`, tres reglas `#![no_std]` `#![forbid(unsafe_code)]` vuelven invisibles para las capas superiores tanto el orden de bytes del anfitrión como la anchura de `usize`:

```rust
#![no_std]
#![forbid(unsafe_code)]

/// Canonical little-endian u64 word loader: compiles to 1 load on LSB,
/// and 1 hardware byte-reverse load (`lrvg` on s390x, `ldbrx` on PowerISA) on MSB.
#[inline(always)]
pub fn read_u64_le_exact(buf: &[u8], offset: usize) -> Option<u64> {
    let slice = buf.get(offset..offset.checked_add(8)?)?;
    let bytes: [u8; 8] = [
        slice[0], slice[1], slice[2], slice[3],
        slice[4], slice[5], slice[6], slice[7],
    ];
    Some(u64::from_le_bytes(bytes))
}

/// 10,000-bit BinaryHV Hamming distance: autovectorizes to RVV 1.0 + Zbb (`cpop`),
/// LoongArch64 LSX (`vpcnt.d`), AVX-512 (`vpopcntq`), and NEON (`cnt`) with 0 unsafe.
pub fn binary_hv_hamming_10k(a: &[u64; 157], b: &[u64; 157]) -> u32 {
    let mut dist: u32 = 0;
    let mut i: usize = 0;
    while i < 157 {
        dist += (a[i] ^ b[i]).count_ones();
        i += 1;
    }
    dist
}
```

La inspección con `llvm-objdump -d --mattr=+v,+zbb` sobre el artefacto compilado `riscv64gc-unknown-none-elf` muestra cómo `LLVM` transforma directamente esos bucles seguros en Rust en instrucciones `RVA23` de grupos vectoriales planificadas en hardware:

```text
  # Disassembly excerpt from waios-jouledb (riscv64gc +v,+zbb, 632 vector/bitmanip ops total)
vsetivli  zero, 8, e64, m4, ta, ma   # Configure 4-register group of 64-bit elements
vle64.v   v8, (a0)                   # Unit-stride vector load of BinaryHV / Block64 words
vle64.v   v12, (a1)                  # Unit-stride vector load of query hypervector words
vxor.vv   v8, v8, v12                # Parallel 512-bit / VLEN-agnostic bitwise XOR
cpop      a4, a3                     # Zbb hardware scalar/tail population count
```

<div id="35-subsystem-by-subsystem-breakdown-of-the-sealed-840d67d052d18956d-digest" class="anchor-alias" aria-hidden="true"></div>

### 3.5 Desglose subsistema por subsistema del resumen sellado `840d67d0...52d18956d`

En lugar de verificar una suma de comprobación escalar trivial, la raíz de Merkle `BLAKE3` + `SHA-256` de `256` bits `840d67d0abe05af8ed3e958e70508de0a59c858a6b2f2bfe8c32e2652d18956d` encadena secuencialmente seis etapas distintas (numéricas, geométricas, de base de datos y criptográficas) de modo que **una discrepancia de `1` bit en cualquier etapa se propaga en cascada por todo el sello final**:

| Etapa de la prueba | Operación matemática / de estructura de datos | Riesgos de palabra / byte sometidos a tensión en los `11` objetivos | Resultado observado entre objetivos |
|---|---|---|---|
| **Etapa 1 · `Block64-QAT` `Q24`** | Proyección por búsqueda sub-bit de `256 × 1024` en punto fijo con signo `40.24` (`i64`/`i128`) | Extensión de signo entre registros de `32b` (`i686`, `ARMv7`) y `64b`; desplazamientos de ganancia `u8` | `cos_ppm = 999,911` (`11 / 11` exacto bit a bit) |
| **Etapa 2 · Red de Gosset `E8`** | Decodificación de libro de códigos por paridad de coclases $D_8^+$ en `8D` (`XOR` + desplazamiento semientero) | Redondeo en desplazamiento aritmético a la derecha e indexación de carriles de bytes `MSB` frente a `LSB` | `0` bits de divergencia (`11 / 11` exacto bit a bit) |
| **Etapa 3 · Contenedor `JSYN-v1`** | Codificación binaria de contenedor de pesos, verificación `CRC`/resumen de cabecera y relectura de copia cero | Campos de longitud `usize` (`32b` frente a `64b`) normalizados con `u64::to_le_bytes` | Bytes en cable idénticos (`11 / 11` exacto bit a bit) |
| **Etapa 4 · `BinaryHV` de `10,000`-D** | Agrupamiento asociativo `[u64; 157]`, desplazamiento por permutación cíclica y top-$k$ de Hamming | Rotación de bits entre palabras e invariancia de `POPCNT` en registros `MSB` | Rangos y distancias idénticos (`11 / 11`) |
| **Etapa 5 · Firma `Ed25519`** | Multiplicación determinista escalar-punto en Curve25519 (`GF(2^255 - 19)`) (extremidades de `5`×`51`b / `10`×`26`b) | Propagación de acarreo entre extremidades `32b × 32b -> 64b` frente a `64b × 64b -> 128b` | Firma idéntica de `64 B` (`11 / 11`) |
| **Etapa 6 · Merkle `SHA-256` + `BLAKE3`** | Plegado `MerkleTree` multihoja de `JouleDB` + compresión por bloques `BLAKE3` de `256` bits | Palabras `u32` big-endian de `SHA-256` frente a palabras `u32` little-endian de `BLAKE3` en un mismo binario | **`840d67d0...52d18956d` (`11 / 11`)** |

Obsérvese la tensión cruzada deliberada de orden de bytes en la Etapa 6: `SHA-256` es de forma nativa un algoritmo de palabras de `32` bits *big-endian* (`FIPS 180-4`), mientras que `BLAKE3` es de forma nativa un algoritmo de palabras de `32` bits *little-endian*. Ejecutar ambos dentro de un mismo binario a través de `8` arquitecturas little-endian y `3` arquitecturas big-endian (`OpenPOWER BE`, `s390x BE`, `OpenSPARC V9 BE`) confirma la corrección simétrica del orden de bytes en ambas direcciones.

---

<div id="4-the-universal-computing-hourglass--uniting-constellation-and-hardware-constellation" class="anchor-alias" aria-hidden="true"></div>

## 4. El Reloj de Arena Universal de la Computación: unión de `/constellation/` y `/hardware-constellation/`

![Diagrama del Reloj de Arena Universal de la Computación. Cono superior: 12.117 lenguajes humanos de programación catalogados y 270 frontales verificados por gramática (COBOL, Fortran, C, C++, Rust, Python, TypeScript, Lean, Verilog) en /constellation/ elevados a 131 constructos universales. Cintura estrecha determinista: Forma canónica de máquina de estados de RCE P = (S, E, delta, D, lambda) + anillos algebraicos exactos R0 a R8 de waiOS + extensiones de copia cero WAIOS-SLS-ZC1 (H_proc = 0, recibos BLAKE3 + COSE_Sign1). Cono inferior: 11 objetivos verificados de ISA/orden de bytes/anchura de palabra de CPU (x86_64, AArch64, RV64 RVA23, LoongArch64, OpenPOWER LE/BE, s390x BE, SPARC V9 BE, i686, ARMv7) y 14 familias globales de aceleradores (TPU, LPU/WSE-3/Tensix, GPU, NPU, FPGA, DPU, UPMEM PIM, QPU, fotónicos, neuromórficos, termodinámicos, ZKP/TEE, biocomputación y MCU sin sistema operativo) en /hardware-constellation/.](/figures/isa-agnostic-computing/fourteen-fabric-hourglass.svg)

*Figura 2. El Reloj de Arena Universal de la Computación (complejidad `O(L + F)` frente a adaptación por pares `O(L × F)`): `270` gramáticas superficiales verificadas entre `12,117` lenguajes catalogados ([`/constellation/`](/constellation/)) convergen en `Formas` deterministas canónicas y anillos `R0` a `R8` en la cintura, y luego se proyectan de manera idéntica bit a bit sobre `11` objetivos de `ISA` de `CPU` y `14` familias globales de tejidos de cómputo ([`/hardware-constellation/`](/hardware-constellation/)). Se proporciona una [copia en PNG](/figures/isa-agnostic-computing/fourteen-fabric-hourglass.png).*

<div id="41-collapsing-the-olf-porting-matrix-to-olf-h3" class="anchor-alias" aria-hidden="true"></div>

### 4.1 Colapso de la matriz de adaptación $O(L \times F)$ a $O(L + F)$ (`H3`)

En los ecosistemas convencionales de software, dar soporte a $L$ lenguajes de programación a través de $F$ arquitecturas de hardware y aceleradores exige $O(L \times F)$ motores traseros de compilador, enlaces de tiempo de ejecución y bancos de validación numérica, lo que explica por qué los lenguajes empresariales heredados (`COBOL`, `Fortran`, `Ada`) permanecen varados en mainframes envejecidos mientras el nuevo silicio (`RISC-V RVA23`, `Tensix`, `UPMEM` `PIM`, `LoongArch64`) aguarda durante años la paridad en marcos de `AI`.

Unir [The Language Constellation](/constellation/) [9] con [The Hardware Constellation](/hardware-constellation/) establece una cintura limpia de reloj de arena:

$$
\underbrace{L = 270 \text{ Measured Grammars}}_{\text{Surface Projections (`12,117` catalogued)}} \;\xrightarrow{\;\text{Lift}\;}\; \underbrace{P = (S, E, \delta, D, \lambda) \;\otimes\; \text{Rings } R_0\text{..}R_8}_{\text{Deterministic Waist (`131` constructs, } H_{\text{proc}} = 0\text{)}} \;\xrightarrow{\;\text{Lower}\;}\; \underbrace{11 \text{ CPU ISAs} \;\cup\; 14 \text{ Fabric Families}}_{\text{Physical Execution (`840d67d0...` exact)}}
$$

| Capa del reloj de arena | Alcance y escala verificada | Propiedad de determinismo y soberanía |
|---|---|---|
| **Cono superior · Lenguajes superficiales** ([`/constellation/`](/constellation/) y [`/papers/universal-coding-basis/`](/papers/universal-coding-basis/)) | `12,117` lenguajes catalogados (`855 / 855` de clausura activa en Linguist); **`270` frontales medidos por gramática** con `100.0%` de cobertura de nodos con nombre (`Rust`, `Python`, `C`, `COBOL`, `Fortran`, `Verilog`, `Lean`) + `48` lenguajes desaislados | Despoja entre `1.75×-4.15×` de azúcar sintáctico superficial hacia `131` constructos universales y `64` generadores ortogonales de base `N64` (`24 / 24` en el conjunto reservado políglota de Rosetta Code con `0` falsos positivos [9]) |
| **Cintura estrecha · `Forma` canónica y anillos** | `Forma` de máquina de estados $P = (S, E, \delta, D, \lambda)$ de `RCE` / `ucb-form v0.9.0` + anillos `R0` a `R8` de `waiOS` + extensiones de capacidades `WAIOS-SLS-ZC1` | `5,393` teoremas de `RCE` + **`148` de `waiOS` (`107` de Quad-Stack + `10` de Liquid Silicon)** + **`226` de `lut-adapt` (`1,592` declaraciones en seis núcleos)** en `Lean 4.36.0`; `#![no_std]` `#![forbid(unsafe_code)]`; `0` dependencias de `BLAS`/`CUDA` de fabricantes |
| **Cono inferior · `ISA` abiertas, `7` sustratos líquidos y tejidos globales** ([`/hardware-constellation/`](/hardware-constellation/) y [`/papers/liquid-silicon/`](/papers/liquid-silicon/)) | **`11` objetivos compilados de `ISA`/orden de bytes/anchura de `CPU`** (`840d67d0...`), **conformidad entera de `lut-adapt v4.0` en `36` tejidos**, **`7` sustratos exactos bit a bit de Liquid Silicon** (`4` fabricantes de GPU/CPU + `seL4` + `WASM` + `RTL` en `Verilog-2005`) y **`14` familias de aceleradores** | Ejecución exacta bit a bit desde el Día 0 (`H_proc = 0` en `R0` a `R6` y `R8`; `H_res = 0` en muestreadores físicos `R7`) con telemetría estricta `measured_j ⊥ reported_j ⊥ unmetered` |

<div id="42-practical-hardware-diversity--sovereign-supply-chains-aerospace-and-edge-longevity" class="anchor-alias" aria-hidden="true"></div>

### 4.2 Diversidad práctica de hardware: cadenas de suministro soberanas, sector aeroespacial y longevidad en el borde

Desacoplar la corrección y el rendimiento del software respecto de `x86_64`, `Arm` y `CUDA` desbloquea de inmediato tres capacidades de ingeniería:

1. **Resiliencia multifabricante en la cadena de suministro.** Si la asignación de obleas, las licencias de exportación o la fijación de precios de un proveedor interrumpen una familia de `CPU` o `GPU`, exactamente las mismas extensiones `WAIOS-SLS-ZC1` y paquetes `#![no_std]` se recompilan en cuestión de segundos para `RISC-V RVA23`, `LoongArch64`, `OpenPOWER` o núcleos blandos en `FPGA` sin necesidad de revalidar salidas de modelos ni reescribir índices de bases de datos (`BLAKE3` `840d67d0...` invariante).
2. **Votación heterogénea `Byzantine` entre `ISA`.** La aviónica crítica para la seguridad (`LEON4` `SPARC V9 BE`), la automoción (`ARMv8`/`RISC-V`) y la liquidación financiera (`s390x` `BE` + `x86_64` `LE`) pueden ejecutar cargas de trabajo idénticas de forma simultánea sobre *diseños de silicio, fundiciones, anchuras de palabra y órdenes de bytes completamente independientes*, empleando la comparación `BLAKE3` de `0` bits para detectar troyanos de hardware, compilaciones defectuosas o errores de emulador (exactamente como se demostró en `qemu-s390x 5.1.0`).
3. **Archivado de binarios y estado a treinta años.** Dado que `WAIOS-SLS-ZC1` y `JSYN-v1` especifican disposiciones little-endian exactas en cable con independencia del tamaño de puntero del anfitrión o de la versión de `libm`, los operadores archivados hoy se reproducen de forma idéntica décadas después en futuros procesadores de `64` bits, `128` bits o espaciales.

<div id="43-dual-lowering-paths--portable-llvm-autovectorization-and-zero-llvm-sovereign-emission" class="anchor-alias" aria-hidden="true"></div>

### 4.3 Rutas duales de descenso: autovectorización portable con `LLVM` y emisión soberana con cero `LLVM`

Dentro del Reloj de Arena Universal de la Computación, el descenso desde la cintura determinista hacia las `ISA` objetivo admite dos modos complementarios de compilación según el modelo de amenazas y la novedad del hardware:

```text
Canonical Form P = (S, E, δ, D, λ) ⊗ Exact Rings R0..R8
  ├── Path A (Throughput & Broad Tier-2 Reach):
  │     #![no_std] #![forbid(unsafe_code)] Rust ──► rustc / LLVM
  │     ──► 11 CPU ISAs (incl. 632 RVA23 RVV+Zbb ops, LoongArch LSX, s390x BE, SPARC V9 BE)
  │     ──► 4-Vendor WGSL / SPIR-V 1.6 GPUs + Hexagon HVX + Vela Ethos-U55
  │
  └── Path B (Zero-Compiler-Trust Sovereign Emission):
        openIE-dev/rce Direct Machine-Code Backend (0 LLVM LoC)
        ──► Native x86_64, AArch64, Static Linux RV64IM ELF64 (20/20 byte-exact), and wasm32
        ──► MLIR / CIRCT + openXC7 (Yosys + nextpnr-xilinx) License-Free FPGA Gateware
```

Ejecutar la Ruta A y la Ruta B de forma diferencial frente al mismo oráculo `BLAKE3` de `256` bits proporciona verificabilidad mutua de compiladores: la Ruta A desbloquea de inmediato extensiones vectoriales y matriciales en `11` objetivos de `CPU` y `14` familias de aceleradores, mientras que la Ruta B (`0` líneas de código de `LLVM` en la ruta confiable de construcción) verifica que ningún pase aguas arriba del motor trasero de `LLVM` altere silenciosamente la semántica del programa en despliegues críticos sobre `x86_64`, `AArch64`, `RV64IM`, `wasm32` o `FPGA` con `LUT6`.

<div id="44-extending-cross-isa-invariance-to-seven-bit-exact-substrates-verilog-2005-pe-and-disaggregated-qwen3-8b-kv-teleportation" class="anchor-alias" aria-hidden="true"></div>

### 4.4 Extensión de la invariancia entre `ISA` a siete sustratos exactos bit a bit (`PE` en `Verilog-2005`) y teletransportación desagregada de `KV` en `Qwen3-8B`

En la Fase 6 del estudio complementario [Liquid Silicon](/papers/liquid-silicon/) (`waios-liquid`), la invariancia entre arquitecturas se extiende más allá de las `CPU` con búsqueda de instrucciones, los sombreadores de `GPU`, los dominios de protección sobre hierro desnudo de `seL4 Microkit 2.1.0` y `wasm32-wasip1` (`c8a89b2d3cca8f9a...`) hacia un **séptimo sustrato exacto bit a bit (lógica `CMOS` sintetizada a nivel de puertas)** y hacia la desagregación en vivo de LLM entre distintos fabricantes (`Measured`):

1. **Séptimo sustrato (`liquid_silicon_pe` en `Verilog-2005`):** descender matrices ternarias solidificadas y rotaciones mariposa de Givens pitagóricas exactas de `4` etapas directamente hacia un elemento de procesamiento segmentado en `Verilog-2005` de `15,833 B` libre de multiplicadores (`0` `DSP` / `0` `FP16`, latencia de `5` ciclos, intervalo de iniciación `II = 1`, `BLAKE3` de `RTL` `c7829ef8bbf164a8...`) alcanza una **paridad de carriles exacta bit a bit y precisa al ciclo de `512 / 512`** bajo `Icarus Verilog` (`32` vectores, `b46fa3c15ffebac5832d2f38...`) y se sintetiza mediante `Yosys` en **`81,431` celdas `CMOS`, `2,011` biestables `DFF` y `84,622` bits de cableado** (energía retirada).
2. **Teletransportación desagregada entre fabricantes de caché `KV` de prellenado $\to$ decodificación en `Qwen3-8B`:** ejecutar un prellenado de `16` tokens sobre `4` capas solidificadas de `Qwen3-8B-Q4_K_M.gguf` en **`Apple M3 Ultra` (`ARM64` `macOS`)**, teletransportar `133,473 B` (caché `KV` entera `WLIQKV01` + extensiones solidificadas) y decodificar `8` tokens de forma remota en **`AMD Zen 5` (`x86_64` `Linux`: `169.2 µs/tok`, `5,910 tok/s`, `710.8 mJ` en `reported_j` de `RAPL`)** o en **`Qualcomm QCM6490` (borde `ARM64` de `2.89 W`: `713.3 µs/tok`, `1,402 tok/s`, `22.4 mJ` en `measured_j` de `qcom_pmic` = `31.74×` menos julios de decodificación)** produce **exactamente el mismo resumen `BLAKE3` de `256` bits de caché `KV` y de tokens** `3e59fcdab5a466a837ed1237dfeda3c015789e79f8b67f2bf6b1c8e3e876641b`, demostrando que el prellenado intensivo en cómputo y la decodificación de bajo consumo en el borde pueden repartirse libremente entre fabricantes de chips `x86_64` y `ARM64` sin deriva de punto flotante en la caché `KV`.

---

<div id="5-comparison-against-cross-platform-compiler-stacks-and-global-replication-paths" class="anchor-alias" aria-hidden="true"></div>

## 5. Comparación frente a pilas de compiladores multiplataforma y vías globales de replicación

<div id="51-five-axis-comparison-against-cuda-sycloneapi-openclvulkan-and-tvmiree" class="anchor-alias" aria-hidden="true"></div>

### 5.1 Comparación en cinco ejes frente a `CUDA`, `SYCL`/`oneAPI`, `OpenCL`/`Vulkan` y `TVM`/`IREE`

Las capas existentes de portabilidad resuelven la *ejecución de código* a través de múltiples aceleradores, pero dejan sin resolver el determinismo bit a bit entre fabricantes (`H_proc = 0`), la paridad en CPU big-endian y de `32` bits y la seguridad `#![no_std]` sobre hierro desnudo (`Literature / Reported` y `Measured`):

| Pila de portabilidad | Alcance soportado de `CPU` y aceleradores | Identidad de salida bit a bit entre fabricantes (`H_proc = 0`) | Soporte big-endian (`MSB`) y de `32` bits | `TCB` en ejecución y viabilidad `#![no_std]` en hierro desnudo |
|---|---|---|---|---|
| **`CUDA` + `cuDNN` / `TensorRT`** | Un solo fabricante (únicamente GPUs `NVIDIA`) | Deriva entre generaciones de GPU (`Hopper` frente a `Blackwell`) bajo autoajuste de espacio de trabajo | Ninguno (solo anfitrión `x86_64`/`ARM64` `LSB` de `64b`) | Entorno cerrado en `C++` de varios `GB` + controlador propietario de núcleo |
| **`SYCL` / Intel `oneAPI` / `HIP`** | Motores para `Intel`, `AMD` y soporte parcial para `NVIDIA` | Las reducciones en punto flotante varían según el tamaño de subgrupo/frente de onda (`32` frente a `64`) | Enfoque en anfitriones `LSB` de `64b` | Gran entorno anfitrión `std` de `LLVM`/`DPC++` |
| **`OpenCL` / `Vulkan` crudo (`FP16`/`FP32`)** | Amplio alcance en `GPU`/`DSP` de escritorio y móviles | Las `FMA` `FP16`/`FP32` sin fijar y operaciones atómicas de grupo divergen en `1-10+ ULP` | Supuestos frecuentes de búferes little-endian | Requiere controlador anfitrión; seguro únicamente al restringirse a `WGSL`/`SPIR-V` entero exacto (ruta de `waiOS`) |
| **`Apache TVM` / `MLIR-IREE`** [10] | Compilador tensorial multimotor (`CPU`, `GPU`, `Vulkan`, `Metal`, `MCU` `microTVM`) | Optimiza el caudal (`autotvm`), permitiendo redondeos flotantes dependientes de la planificación | Principalmente `LSB` de `32b`/`64b`; `s390x`/`SPARC` big-endian rara vez validados por compuerta `BLAKE3` | El entorno en C de `IREE` es compacto (`~50 KB`), pero carece de recibos de Merkle de `0` bits en `11` `ISA` y julios `Cinder` |
| **Reloj de Arena `waiOS` + `JouleDB` + `RCE`** | **`11` `ISA` de `CPU` (`32/64b`, `LSB/MSB`) + `14` familias de tejidos (`GPU` de `4` fabricantes, `NPU`, `FPGA`, `PIM`, `QPU`)** | **Identidad `BLAKE3` de `0` bits (`840d67d0...` en `11/11` `CPU`; `75c803d6...` en `4/4` `GPU`)** | **`3 / 3` big-endian (`s390x`, `POWER BE`, `SPARC V9`) + `2 / 2` de `32b` exactos** | **`#![no_std]` `#![forbid(unsafe_code)]`**; arranca en frío en `PD` de `seL4` y en `Cortex-M55` |

<div id="52-reproducible-physical-silicon-replication-pathways-beyond-local-lab-hosts" class="anchor-alias" aria-hidden="true"></div>

### 5.2 Vías reproducibles de replicación en silicio físico más allá de los anfitriones locales de laboratorio

Para permitir que investigadores externos extiendan nuestros `3` anfitriones físicos de laboratorio (`Apple M3 Ultra`, `AMD Zen 5`, `NVIDIA Jetson Thor`, además de `Qualcomm QCM6490` y `Alif DK-E7`) hacia placas físicas no `x86` y no `Arm` sin barreras de gasto de capital, la Tabla 5.2 documenta bancos de pruebas remotos y de hardware abierto verificados que corresponden a los objetivos foráneos `ELF` de la Tabla 3.1:

| Familia alternativa de `ISA` / tejido | Banco de pruebas accesible de silicio físico (`2025-2026`) | Comando de verificación y sello `BLAKE3` esperado |
|---|---|---|
| **`RISC-V 64` (`RV64GC` / `RVA23`)** | Scaleway `EM-RV1` `RISC-V` en hierro desnudo (`fr-par-2`), `DeepComputing` Framework `DC-ROMA III`, `SpacemiT K1/K3` | `cargo run --release --example h32_alt_isa_revolution_gauntlet` $\to$ `840d67d0...52d18956d` |
| **`OpenPOWER v3.1` (`ppc64le` / `ppc64`)** | Máquinas virtuales comunitarias gratuitas `IBM POWER10` del Oregon State University Open Source Lab (`OSU OSL`) y `Raptor Talos II` | Ejecución nativa `VSX`/`MMA` en `POWER10` $\to$ `840d67d0...52d18956d` |
| **`IBM Z s390x` big-endian (`MSB`)** | `IBM LinuxONE Community Cloud` (instancias Linux `s390x` sobre `z16` / `z17`) | Confirma el sello entero `840d67d0...52d18956d` + `f32` nativo de `0` `ULP` en `z16` (`NUM-F1`) |
| **`LoongArch64` (`LA64` `LSX`/`LASX`)** | Placas comerciales Mini-ITX `Loongson 3A6000` / `2K3000` (`Debian`/`Arch` `loongarch64`) | Ejecución nativa `LSX` de `128b` $\to$ `840d67d0...52d18956d` |
| **`Tensix` espacial y `UPMEM` `DRAM-PIM`** | Koyeb Serverless `Tenstorrent Wormhole n300s` (`TT-Metalium`) y servidores `DDR4` de `2,560` DPU en `UPMEM` Cloud | `Block64` en `1.5 MB` de `SRAM` por tesela y `BinaryHV` `XOR+POPCNT` dentro de `DRAM` |
| **Núcleos blandos abiertos en `FPGA` (`VexRiscv` + `CFU`)** | `AMD Kria KV260` (`XCK26`) y `Artix-7` (cadena abierta `openXC7` sin licencias) | `LUT6` en hardware + `1,248 × DSP48E2` (`R0` + `R3` exactos bit a bit) |

<div id="53-five-rule-engineering-checklist-for-endian--and-word-width-invariant-systems" class="anchor-alias" aria-hidden="true"></div>

### 5.3 Lista de verificación de ingeniería en cinco reglas para sistemas invariantes al orden de bytes y a la anchura de palabra

Destilar la puesta en marcha en once arquitecturas `waiOS-H32` en una disciplina reutilizable de ingeniería arroja cinco reglas concretas que eliminan los fallos de adaptación desde el Día 0 en `ISA` desconocidas:

1. **Prohibir las conversiones crudas de punteros a estructuras (`#![forbid(unsafe_code)]` + `from_le_bytes` / `to_le_bytes` explícitos).** Toda cabecera persistente o en cable (`WAIOS-SLS-ZC1`, `JSYN-v1`) decodifica palabras de anchura fija mediante matrices canónicas de bytes little-endian, compilando en una carga de coste cero en objetivos `LSB` y en una única instrucción de inversión de bytes en hardware en objetivos `MSB` (`s390x`, `OpenPOWER BE`, `SPARC V9`).
2. **No introducir jamás `usize` ni `isize` directamente en hashes criptográficos o tramas binarias.** Normalizar todas las longitudes de porciones y desplazamientos a `u64` explícitos (`(len as u64).to_le_bytes()`) para que los objetivos de `32` bits (`i686`, `ARMv7`, `RV32IMAC`, `UPMEM`) y los de `64` bits emitan resúmenes de Merkle idénticos.
3. **Mantener las reducciones internas asociativas o explícitamente fijadas en árbol.** Utilizar anillos enteros exactos (`R0` a `R6`, `Q24`, Kulisch de `4,352` bits) o `Ring R8` verticalmente vectorizado (árboles por pares `[f32; 8]`) de modo que las distintas anchuras de registros vectoriales en hardware (`LSX`/`NEON` de `128b` frente a `AVX-512` de `512b` frente a `RVV 1.0` `VLA`) no permuten jamás el orden de redondeo.
4. **Expresar los bucles paralelos en datos sobre préstamos de porciones en lugar de intrínsecos de fabricante.** Los bucles seguros sobre bloques fijos (`&[u64; 157]`, `&[u8; 64]`) permiten que `LLVM` emita automáticamente instrucciones nativas `RVV 1.0` + `Zbb` (`632` op) y `LoongArch LSX` sin deuda de ensamblador con `#cfg`.
5. **Segregar la conformidad funcional en `QEMU` (`unmetered`) respecto de la telemetría física en riel (`measured_j` / `reported_j`).** No extrapolar jamás recuentos de instrucciones emuladas para formular afirmaciones sintéticas de potencia.

---

<div id="6-falsification-criteria-and-open-engineering-boundaries" class="anchor-alias" aria-hidden="true"></div>

## 6. Criterios de falsación y fronteras abiertas de ingeniería

Cada afirmación entre `ISA` de este estudio se empareja con una condición explícita de refutación (`ISA-F1` a `ISA-F5`) y una distinción franca entre emulación funcional y medición en silicio físico:

| ID de falsador | Afirmación sometida a prueba | Condición concreta de refutación | Estado empírico actual y frontera abierta |
|---|---|---|---|
| **`ISA-F1`** · *Paridad en silicio foráneo físico frente a conformidad en `QEMU`* | Las placas físicas `RISC-V RVA23`, `LoongArch 3A6000`, `IBM POWER10`, `IBM Z z16` y `LEON4 SPARC V9` emiten exactamente el resumen `840d67d0...52d18956d` observado en los binarios ELF bajo `QEMU` | La ejecución del binario `ELF` compilado sobre silicio físico nativo para cualquiera de los `8` objetivos de `ISA` no locales diverge en `>= 1` bit respecto de `840d67d0...` | `3` anfitriones físicos (`M3 Ultra`, `Zen 5`, `Jetson Thor` + `QCM6490` y `Alif DK-E7` en estudios complementarios) verificados en silicio real; las ejecuciones sobre placas físicas en hierro desnudo `Scaleway EM-RV1` (`RISC-V`), `OSU OpenPOWER` (`POWER10`), `IBM LinuxONE` (`s390x`) y `Loongson 3A6000` constituyen la cola activa de siembra en hardware |
| **`ISA-F2`** · *Honestidad estricta de conformidad `unmetered`* | Las ejecuciones de `ISA` foráneas en `QEMU` jamás declaran cifras fabricadas ni extrapoladas de julios | Cualquier entrada del libro mayor atribuye `measured_j` o `reported_j` a un objetivo `QEMU` en modo usuario o modo sistema en lugar de `unmetered` (`board_metered: false`) | Aplicado estrictamente en `results/h32_alt_isa_revolution_proof.json` y en la Tabla 3.1: solo los anfitriones físicos dotados de sensores `TI INA238`, `RAPL` o `XNU AMU` emiten valores de energía |
| **`ISA-F3`** · *Rendimiento de autovectorización frente a unidades matriciales ajustadas a mano* | El código Rust portable `#![forbid(unsafe_code)]` se autovectoriza limpiamente hacia `RVV 1.0` (`632` op) y `LSX` (`128b`), pero las teselas matriciales de producto exterior (`AMX`, `SME2`, `POWER10 MMA`) requieren descenso explícito por teselas | Suponer que la autovectorización escalar/vectorial de `LLVM` aprovecha automáticamente extensiones bidimensionales de registros matriciales (`Intel AMX` `TMUL`, `Arm SME2`, `POWER10 MMA`) sin intrínsecos de motor trasero ni descenso por `MLIR` | Acotado con franqueza: `LLVM` autovectoriza `SIMD` unidimensional (`AVX-512`, `NEON`, `RVV 1.0`, `LSX`, `VSX`), mientras que los registros bidimensionales de teselas matriciales requieren emisores dedicados de motor trasero `Ring R3` gobernados por capacidades |
| **`ISA-F4`** · *Techo de direccionamiento en `MCU` de `16` bits y sub-`32` bits* | Los anillos centrales `#![no_std]` de `waiOS` compilan limpiamente hasta objetivos de `32` bits `ARMv7`, `i686`, `RV32IMAC` y `Cortex-M55` | Desplegar extensiones `Block64` completas de `41,824 B` sobre `MCU` diminutas de `16` bits como `MSP430` (`2-8 KB` de `FRAM`) desborda el espacio de direcciones sin transmisión por microteselas | Los objetivos de `32` y `64` bits pasan sin modificaciones; las `MCU` de `8`/`16` bits con menos de `16 KB` requieren microbóvedas `BenesLUT6` en `R0` (`<= 4 KB`) |
| **`ISA-F5`** · *Superficie de errores de motores traseros `LLVM` en objetivos de nicho* | La comparación `BLAKE3` entre `ISA` detecta compilaciones defectuosas en motores traseros de `LLVM` menos ejercitados (`sparc64`, `powerpc64` `BE`, `loongarch64`) | Un defecto de selección de instrucciones de `LLVM` en un motor trasero Tier-2/Tier-3 altera silenciosamente el flujo de control ante entradas no ensayadas fuera de la batería de pruebas | Mitigado al emparejar la ejecución diferencial en `11` objetivos con la compilación soberana sin `LLVM` (emisor directo para `4` `ISA` de `openIE-dev/rce` [11]) y la extracción funcional a `Lean 4` mediante `Charon`/`Aeneas` ([`/papers/rust-to-lean-six-kernel-extraction/`](/papers/rust-to-lean-six-kernel-extraction/)) |

---

<div id="references" class="anchor-alias" aria-hidden="true"></div>

## Referencias

<ol data-refs>
<li>RISC-V International, <i>RISC-V RVA23 Profile Specification (`RVA23U64` and `RVA23S64`, mandating `RVV 1.0` Vector and `Zbb`/`Zvbb` Bit-Manipulation Extensions)</i>, Ratified Standard, October 2024. https://riscv.org/specifications/ratified/</li>
<li>Y. Xu, Z. Yu, D. Tang, G. Chen, L. Chen, L. Gou, Y. Jin, Q. Li, X. Li, Z. Li, et al., "Towards developing high performance RISC-V processors using agile methodology (`XiangShan` / `Kunminghu`)," in <i>55th IEEE/ACM International Symposium on Microarchitecture (MICRO)</i>, pp. 1178-1199, 2022, and <i>Kunminghu-v3</i> open RTL releases, Beijing Institute of Open Source Chip, 2025-2026.</li>
<li>OpenPOWER Foundation and IBM Corporation, <i>Power ISA Version 3.1C (`VSX` and Matrix-Multiply Assist `MMA` Architecture)</i>, 2024-2025. https://openpowerfoundation.org/specifications/isa/</li>
<li>Loongson Technology Corporation, <i>LoongArch Reference Manual Volume 1: Basic Architecture (`LA64`, `LSX` 128-bit and `LASX` 256-bit Vector Extensions)</i>, and Rust `loongarch64-unknown-linux-gnu` Tier-2 platform documentation, 2023-2026.</li>
<li>Tenstorrent Inc., <i>TT-Metalium Low-Level Programming Model and Tensix Tile Architecture (`Wormhole` and `Blackhole`)</i>, open-source documentation, 2024-2026. https://github.com/tenstorrent/tt-metal</li>
<li>D. Abts, J. Ross, J. Sparling, M. Wong-VanHaren, M. Baker, T. Hawkins, A. Bell, J. Thompson, T. Kahsai, G. Kimmell, et al., "Think fast: A tensor streaming processor (`TSP` / `Groq LPU`) for accelerating deep learning workloads," in <i>47th ACM/IEEE Annual International Symposium on Computer Architecture (ISCA)</i>, pp. 145-158, 2020. doi:10.1109/ISCA45697.2020.00023</li>
<li>J. Gómez-Luna, I. El Hajj, I. Fernandez, C. Giannoula, G. F. Oliveira, and O. Mutlu, "Benchmarking a new paradigm: Experimental analysis and characterization of a real processing-in-memory system (`UPMEM DRAM-PIM`)," <i>IEEE Access</i> 10, pp. 52565-52608, 2022. doi:10.1109/ACCESS.2022.3174101</li>
<li>C. Papon, "VexRiscv and NaxRiscv: Open-source SpinalHDL RISC-V processors with Custom Function Unit (`CFU`) extensions," SpinalHDL open-source hardware repository, 2018-2026. https://github.com/SpinalHDL/VexRiscv</li>
<li>Open Interface Engineering, "The Language Constellation: 12,117 Catalogued Languages and 270 Measured Tree-Sitter Grammars Across 131 Universal Constructs," <code>openIE-dev/rce</code> commit <code>258cbb11</code>, 2026. <a href="/constellation/">/constellation/</a></li>
<li>T. Chen, T. Moreau, Z. Jiang, L. Zheng, E. Yan, H. Shen, M. Cowan, L. Wang, Y. Hu, L. Ceze, C. Guestrin, and A. Krishnamurthy, "TVM: An automated end-to-end optimizing compiler for deep learning," in <i>13th USENIX Symposium on Operating Systems Design and Implementation (OSDI)</i>, pp. 578-594, 2018; The IREE Authors, <i>MLIR-IREE Compiler and Runtime</i>, 2020-2026.</li>
<li>Open Interface Engineering, "Pipelines for Computer Automation of Software Development and Maintenance (Sovereign Zero-LLVM 4-ISA Backend)," 2026. <a href="/papers/software-automation-pipelines/">/papers/software-automation-pipelines/</a></li>
</ol>
