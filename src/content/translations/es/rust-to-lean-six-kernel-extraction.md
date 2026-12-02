---
title: "Cómo cerrar la brecha de confianza entre la especificación y el binario: extracción funcional de Rust a Lean con cero axiomas y reproducción de pruebas en seis núcleos"
deck: "Tratamiento de los dos modos residuales de fallo de la verificación formal, la deriva de transcripción humana del modelo al código y los puntos ciegos de un único comprobador o de axiomas ocultos, mediante la extracción de Rust con Charon/Aeneas y cero axiomas, testigos constructivos emparejados de frontera y la reproducción independiente de pruebas de Lean 4.36.0 en seis núcleos."
lang: "es"
source: "rust-to-lean-six-kernel-extraction"
complete: true
---

<div id="closing-the-specification-to-binary-trust-gap-zero-axiom-rust-to-lean-functional-extraction-and-six-kernel-proof-replay" class="anchor-alias" aria-hidden="true"></div>

*Revisión 478b769 / db58d86, 2 de diciembre de 2026. Puente complementario: [Software Automation Pipelines](/automation-pipelines/). Datos y código: [research.openie.dev/data/](/data/) · [Replication Kits](/replication/).*

<div id="abstract" class="anchor-alias" aria-hidden="true"></div>

## Resumen

Las demostraciones formales comprobadas por máquina en asistentes interactivos de teoremas (`Lean 4`, `Rocq`/`Coq`, Isabelle Higher-Order Logic (`HOL`), `Agda`) eliminan los errores de deducción lógica con respecto a las definiciones declaradas; sin embargo, los sistemas reales de alta garantía siguen sufriendo sutiles fallos semánticos a través de **dos brechas residuales de confianza**: (i) *la deriva de transcripción del modelo a la implementación*, cuando ingenieros o modelos de lenguaje autoformalizadores escriben un modelo matemático idealizado en un asistente de pruebas mientras despliegan por separado una implementación en `Rust` o `C` cuyas conversiones de enteros de anchura fija, reglas de signo del módulo o ramas de desbordamiento divergen de la especificación idealizada; y (ii) *los puntos ciegos de un único comprobador y de axiomas ocultos*, cuando una demostración se apoya silenciosamente en declaraciones externas no verificadas `axiom`, reflexión que confía en el compilador (`native_decide` / `Lean.ofReduceBool`), elección clásica no constructiva (`Classical.choice`), precondiciones vacuas (`false -> P`) o un defecto de implementación en un único núcleo verificador de pruebas.

Este artículo presenta la arquitectura de verificación desarrollada en `waiOS` (`waiOS-H27` y `waiOS-H28`, extendida hasta **`Horizon H65` (`waiOS-H65` en `@ db58d86` / `0166305`)**), `lut-adapt` (`v4.0 @ ac0346b`), la Base Universal de Codificación (**`UCB v1.2.0` en `@ 478b769`, `17` crates y `286` gramáticas Tree-sitter medidas con `100.0%` de proyección de nodos con nombre**, que incorpora `ucb-cospan v1.1.0 @ a443296`, `ucb-fabric v1.2.0 @ 478b769` y `ucb-hourglass v1.0.0 @ ca77ed8`) y el Reality Code Engine (`RCE`) para cerrar ambas brechas de confianza simultáneamente. En primer lugar, las funciones de producción en Rust `#![no_std]` `#![forbid(unsafe_code)]` se descienden directamente desde la Mid-Level Intermediate Representation (`MIR`) de `rustc` mediante `Charon` de Inria hacia el Low-Level Borrow Calculus (`LLBC`) y son traducidas por `Aeneas -backend lean` a definiciones monádicas puras de `Lean 4` (`WaiosRingsVerify_Aeneas.lean`, con resumen del Algoritmo de Hash Seguro `256` (`SHA-256`) `ee3c1d522d467b16ce8bd1666fafe411b2fb7f24d7075870010641038f7665c2`) que contienen **`0` declaraciones externas `axiom`** en la totalidad de las `7` funciones centrales extraídas, complementadas en **`ucb-hourglass v1.0.0` (`@ ca77ed8`)** y **`ucb-fabric v1.2.0` (`@ 478b769`)** por **`6 / 6` núcleos `#![no_std]` de `LLBC`/`Form` extraídos hacia `Lean 4.36.0` con cero axiomas** más **`6 / 6` teoremas de optimalidad de Longitud Mínima de Descripción (`MDL`) de `17,920` bits `OpenIE.BasisOptimality` en `Lean 4.36.0` verificados por el núcleo, con cero axiomas y sin axioma de elección** (`0` `axiom`, `0` `sorry`, `0` discrepancias de vectores, que demuestran que `mdl_n64_equals_17920` supera estrictamente a $N \in \{65..68\}$ con residuo no nulo de exclusión individual en los `64` átomos en [`/data/basis-optimality.lean`](/data/basis-optimality.lean), emparejados con arneses `#[kani::proof]` de `Kani` / C Bounded Model Checker (`CBMC`) en [`/data/basis-optimality-kani.rs`](/data/basis-optimality-kani.rs), `R-PROOF-EXPORT`) que cierran la brecha de extracción de cintura inferior de Cleanroom junto a un **superacumulador exacto de Kulisch de `4,352` bits (`[u64; 68]`) para `binary64` de Institute of Electrical and Electronics Engineers (`IEEE`) `754`**, un `5`.º destino soberano de cómputo en WebGPU Shading Language (`WGSL`, `80 / 80` vectores), membranas de capacidad (`T6-FfiSliceCap`) en interfaz de funciones foráneas (`FFI`) sobre `11` arquitecturas del conjunto de instrucciones (`ISA`) `{32b, 64b} ×` byte menos significativo (`LSB`) y byte más significativo (`MSB`), atomicidad ante fallos de Almacén de Nivel Único (`SLS`) con `0` confirmaciones desgarradas en `48` cortes y paridad flotante en `400 / 400` vectores de `cleanroom/spec v1`. En segundo lugar, cada cota matemática de seguridad se impone bajo una **disciplina constructiva sin axioma de elección** (`0` `sorry`, `0` `Classical.choice`, `0` `Quot.sound`, `0` `ofReduceBool`) y **se empareja con un testigo constructivo explícito de fallo y ajuste exacto** situado un paso más allá de la frontera del hardware (testigo de redondeo al par más cercano de `binary32` en `16,777,217`; colapso de distancia de Hamming en residuos redundantes $d_H = 2$ en `±1,890,071,541`; y testigo de desbordamiento por diafonía de doble carril en bloques procesadores digitales de señales (`DSP48E2`) de Xilinx con `9` tomas `-145,161 < -131,072`), haciendo imposibles las especificaciones vacuas. En tercer lugar, los entornos compilados de demostración (`58,649` declaraciones en `waiOS-H27`, escalando hasta **`189` teoremas sin axioma de elección de `WaiosProofs` en `Lean 4.36.0`**, integrados por **`115` teoremas de Quad-Stack `seL4`** hasta **`Horizon H65`** (`43` dominios de protección, `28` compuertas pasivas de escritura cero), **`20` teoremas sin axioma de elección de Liquid Silicon Fase 9** (`70 / 70` tareas de `lake build`, emparejados con **`6 / 6` arneses simbólicos de `MIR` en Rust con `Kani 0.68.0` (`CBMC 6.11.0`)** en `1.78 s`, equivalencia exhaustiva de vectores de bits libres de cuantificadores (`QF_BV`) en `.wasm` sobre **$2^{64}$ estados** que refuta una rama oculta de `1` entre $2^{64}$ en `17.4 ms`, y cierre post-trazado `GDSII + OpenRCX SPEF` con `ngspice 47` de `46,918` `MOSFET` en `SkyWater 130nm`) y `54` teoremas de anillos/atención/agencia/plataforma, más **`12` núcleos y teoremas `MDL` con cero axiomas en `Lean 4.36.0` de `UCB v1.2.0`** y **`226` teoremas de `lut-adapt`** junto a `5,393` constantes exportadas de teoremas de `RCE`) se reproducen de forma independiente dentro de entornos aislados a través de **seis verificadores distintos de pruebas** (núcleo paranoico de `Lean v4.36.0`, `lean4lean`, `nanoda`, `con-leche --verified`, `con-ron --verified` y núcleo predeterminado de `Lean v4.36.0`). Aplicados a losas de `6` columnas sin multiplicación `JouleBit-LUT6` (`Theorem 19`) sobre porciones reales de pesos de la Capa 0 de `ornith-1.0-9B`, los núcleos extraídos y demostrados alcanzan aceleraciones de `2.05×-2.47×` frente a las líneas base por planos de bits y entre **`3.55×-4.37×` menos `reported_j` de `Linux` Running Average Power Limit (`RAPL`)** que el punto flotante denso Brain Floating Point 16 (`BF16`), con `0` bits de deriva entre anfitriones (resumen de hash criptográfico de `256` bits (`BLAKE3`) `7af8ecc1...b4ce`).

**En palabras sencillas**

1. Incluso cuando un proyecto presume de contar con "demostraciones matemáticas", en la práctica suelen fallar dos cosas: las personas demuestran teoremas sobre un boceto matemático simplificado que no coincide con el código real en `Rust` o `C` ejecutado en producción (sobre todo en torno al desbordamiento de enteros y a los restos negativos), o bien una demostración introduce sigilosamente supuestos no probados, reglas vacuas del tipo "si ocurre lo imposible, vale cualquier cosa" o un error dentro de un único verificador de pruebas.
2. Eliminamos la deriva por transcripción manual traduciendo automáticamente el código intermedio real del compilador Rust `#![no_std]` (`MIR`) a `Lean 4` mediante `Charon` y `Aeneas` con **cero axiomas no verificados**, e impedimos los teoremas vacuos emparejando cada demostración positiva de seguridad de hardware con un contraejemplo concreto que exhibe el número exacto (`16,777,217`, `1,890,071,541` o la toma `9`) en el que la cota física se rompe genuinamente.
3. Por último, cada demostración compilada (`58,649` declaraciones) es comprobada de forma independiente por **seis núcleos separados de prueba** escritos en distintos lenguajes (`Lean C++`, `Lean-en-Lean`, `Rust` y verificadores mínimos) de modo que ningún error de un solo verificador pueda colarse, anclando capas neuronales reales de `9B` parámetros que reducen la energía en chip `RAPL` de `Zen 5` entre `3.55×-4.37×` con `0` bits de deriva entre anfitriones `Apple`, Advanced Micro Devices (`AMD`) y `NVIDIA` (`Blackwell`).

<div id="terms-and-evidence-labels" class="anchor-alias" aria-hidden="true"></div>

## Términos y etiquetas de evidencia

<ul id="terms">
<li>MIR, LLBC, AST, IR, SSA, SMT, VC, FFI, CLI, CI, TCB, LoC: Mid-Level Intermediate Representation (`rustc`), Low-Level Borrow Calculus (`Charon`), árbol de sintaxis abstracta, representación intermedia, asignación única estática, satisfacibilidad módulo teorías, condición de verificación, interfaz de funciones foráneas, interfaz de línea de comandos, integración continua, base informática confiable y líneas de código</li>
<li>HOL, RNE, ULP, CRT, RRNS, RNS, DSP, DSP48E2, SIMD, FWHT, FWHT8, KV, DC, MP, JpCT: lógica de orden superior (`Isabelle/HOL`), redondeo al par más cercano, unidad en el último lugar, Teorema Chino del Resto, sistema numérico redundante de residuos, sistema numérico de residuos, procesador digital de señales, bloque multiplicador-acumulador de $27 \times 18 \to 45$ bits de Xilinx UltraScale+ (`DSP48E2`), instrucción única y múltiples datos, transformada rápida de Walsh-Hadamard (`FWHT8` de `8` puntos), caché de atención clave-valor, componente de frecuencia cero en corriente continua (o riel de corriente continua en contexto de derivación), suelo de rango de matrices aleatorias de Marchenko-Pastur y Julios por Transición Certificada (`JpCT`)</li>
<li>CPU, GPU, FPGA, ISA, BF16, FP32, INT8, BPW, LUT, LUT6, QKV, MLP, dB: unidad central de procesamiento, unidad de procesamiento gráfico, matriz de puertas programables en campo, arquitectura del conjunto de instrucciones, Brain Floating Point 16, punto flotante binario de 32 bits, entero con signo de 8 bits, bits por peso, tabla de búsqueda (`JouleBit-LUT6`), proyección de atención consulta-clave-valor, perceptrón multicapa y relación señal-distorsión en decibelios</li>
<li>WAIOS, JOUARENA, RCE, SHA, BLAKE3, XNU, AMU, RAPL, TI, INA238, INA3221, LCF, SAT, CEGIS, CVC5, TLS, KEM, OS, SNR, WGSL, SI, WIT, WCET, ISO, TS, EU, ELF64, LSP, EXT: Hardware-Invariant Operating Substrate (`waiOS` y su arena de capacidades `JOUARENA`), Reality Code Engine, Algoritmo de Hash Seguro (`SHA-256`), hash criptográfico de 256 bits `BLAKE3`, núcleo híbrido de macOS (`XNU`), contadores de energía Activity Monitor Unit de Apple, contadores de energía en chip Running Average Power Limit, Texas Instruments (monitores de derivación de riel de CC `INA238` e `INA3221`), arquitectura de núcleo de pruebas Logic for Computable Functions, satisfacibilidad booleana, síntesis inductiva guiada por contraejemplos, Cooperating Validity Checker 5 (`CVC5`), Transport Layer Security, mecanismo de encapsulación de claves (`ML-KEM`), sistema operativo, relación señal-ruido, WebGPU Shading Language, Sistema Internacional de Unidades, WebAssembly Interface Types, tiempo de ejecución en el peor caso (`WCET` de `1 kHz`), especificación técnica de la Organización Internacional de Normalización (`ISO/TS 15066`) y Reglamento de Máquinas de la Unión Europea (`EU 2023/1230`), formato ejecutable y enlazable de 64 bits (`ELF64`), Language Server Protocol (`LSP` por debajo de `16 ms`) y prefijo de falsador del estudio de Extracción y Seis Núcleos (`EXT-F1` a `EXT-F5`)</li>
<li>AMD, NVIDIA, AGX, ARM64, RV64, KV260, QCM6490, QNN, HTP, OSPI0, AES, DWMAC4, TSN, QoS, DMA, BUF, ASIC, MOSFET, GDSII, SPEF, SPICE, KLU, SNN, HIL, LLM, HOL4, MIN, MAX, PASS, LoRA, RTL, PTP, PPS0, Q12, Q24, PD, VM, UCB, MDL, CBMC, QF, BV, AIG, CDCL, GAP, EXTRACT, GPUREAL, PARTITION, LSB, MSB, SLS, ZC1, GRP, IEEE, CAS, MCP, SDK, TPC, SF, OLTP, TPS, CDP, RW, ICFP, POPL, ITP, CAV, CPP: Advanced Micro Devices, computación acelerada de NVIDIA (`Jetson AGX`), Arm de 64 bits (`ARM64`), RISC-V de 64 bits (`RV64`), kit FPGA Xilinx `Kria KV260`, SoC de borde Qualcomm `QCM6490` (`QNN` `HTP V68`), interfaz periférica serie octal (`OSPI0`), Advanced Encryption Standard (`AES-128`), Synopsys DesignWare Ethernet 4 (`DWMAC4`), redes sensibles al tiempo (ventana de compuerta `QoS`), búfer de acceso directo a memoria (`DMA-BUF`), circuito integrado de aplicación específica, transistor de efecto de campo metal-óxido-semiconductor, Graphic Data System II, Standard Parasitic Exchange Format (`OpenRCX SPEF`), Simulation Program with Integrated Circuit Emphasis (`ngspice 47` `KLU`), red neuronal de impulsos (`SynSense Xylo`), hardware en el bucle, gran modelo de lenguaje, demostrador de teoremas Higher-Order Logic 4 (`HOL4`), cotas mínima y máxima de enteros con signo (`I64::MIN`, `i64::MAX`), veredicto aprobatorio de núcleo, adaptación de bajo rango (`PlasticMillCoreOverlay`), nivel de transferencia de registros (`Verilog-2005`), IEEE 1588-2008 Precision Time Protocol y tiempo objetivo 0 de pulso por segundo (`PPS0`), precisiones fraccionarias en punto fijo (`2^-12`, `2^-24`), dominio de protección de `seL4`, máquina virtual de Etapa 2, Base Universal de Codificación (`UCB v1.2.0 @ 478b769`, `17` crates, `286` gramáticas Tree-sitter), Longitud Mínima de Descripción (`OpenIE.BasisOptimality` de `17,920` bits), C Bounded Model Checker (`Kani 0.68.0` / `CBMC 6.11.0`), vectores de bits libres de cuantificadores (`QF_BV`), grafo Y-inversor (`AIG`), aprendizaje de cláusulas dirigido por conflictos (`CDCL`), clases de brechas de cintura inferior de Cleanroom (`EXTRACT`, `GPUREAL`, `FFI`, `PARTITION`), orden de bytes menos/más significativo, Almacén de Nivel Único (`WAIOS-SLS-ZC1`), reglas uniformes de grupo de trabajo de WebGPU (`W-GRP-1..3`), Institute of Electrical and Electronics Engineers (`IEEE 754`), almacenamiento direccionado por contenido (`JouleDB v0.36.0` `CAS` de `35` formatos), Model Context Protocol, kit de desarrollo de software, Transaction Processing Performance Council (`TPC-H` `SF = 1.0` y `SF = 10.0`), procesamiento de transacciones en línea (`20.9k TPS`), Chrome DevTools Protocol (`398 / 398` `CDP`), permiso de lectura-escritura, International Conference on Functional Programming, Principles of Programming Languages, Interactive Theorem Proving, Computer Aided Verification y Certified Programs and Proofs</li>
</ul>

Cada cifra cuantitativa de este estudio lleva una etiqueta explícita de epistemología de fuente, y cada lectura de energía separa estrictamente las clases ortogonales de telemetría (`measured_j ⊥ reported_j ⊥ est_j ⊥ unmetered`):

| Etiqueta | Alcance epistémico |
|---|---|
| **Proyección** (`Projection`) | Una estimación prospectiva de escalado condicionada a supuestos declarados sobre la base de código o las bibliotecas de pruebas |
| **Declarado por la empresa** (`Company-reported`) | Una especificación de herramienta de terceros o calificación de hardware de fabricante declarada sin auditoría externa independiente |
| **Registrado** (`Filed`) | Una especificación estatutaria o de un organismo de estandarización |
| **Literatura / Reportado** (`Literature / Reported`) | Un resultado revisado por pares sobre métodos formales, compiladores o demostración de teoremas reportado por autores externos (`ICFP`, `POPL`, `ITP`, `CAV`, `CPP`) |
| **Medido** (`Measured`) | Un recuento determinista de declaraciones, resumen criptográfico de archivo, tiempo real de reproducción en núcleos o lectura de potencia en hardware procedente de artefactos reproducibles de Open Interface Engineering (`proofs/WaiosRingsVerify_Aeneas.lean`, `proofs/WaiosProofs/`, `results/h27_lean4_six_kernel_and_aeneas_proof.json`, `results/h28_real_9b_jpct_and_compiled_agency_benchmark.json`; `Signed Provenance · Self-Checked`), separando estrictamente `measured_j` (`TI INA238` en NVIDIA Jetson AGX Thor), `reported_j` (`Linux RAPL` en AMD Zen 5 y `XNU AMU` en Apple M3 Ultra), `est_j` (modelos analíticos) y `unmetered` (recuentos de verificación de declaraciones/núcleos en `Lean 4.36.0` con `board_metered: false`) |

---

<div id="1-anatomy-of-the-two-residual-formal-verification-failure-modes" class="anchor-alias" aria-hidden="true"></div>

## 1. Anatomía de los dos modos residuales de fallo en la verificación formal

<div id="11-failure-mode-1--model-to-implementation-transcription-drift" class="anchor-alias" aria-hidden="true"></div>

### 1.1 Modo de fallo 1: deriva de transcripción del modelo a la implementación

En los flujos convencionales de trabajo con métodos formales, un ingeniero escribe un sistema ejecutable en `Rust` o `C` ($P_{\text{exec}}$) y redacta aparte a mano un modelo de especificación en `Lean 4` o `Rocq` ($M_{\text{ideal}}$), demostrando $M_{\text{ideal}} \vdash \Phi$. Cada vez que el autor humano (o un modelo de lenguaje autoformalizador [1]) abstrae las palabras de máquina `i32`/`i64`/`u8` como enteros matemáticos no acotados $\mathbb{Z}$ o traduce el módulo euclídeo (`Int.emod`, siempre no negativo) en lugar del resto truncante de `Rust` (`%`, negativo cuando el dividendo es negativo), $M_{\text{ideal}} \vdash \Phi$ se cumple en `Lean` mientras $P_{\text{exec}}$ entra silenciosamente en pánico, se desborda circularmente o corrompe carriles en el silicio.

Considérese la extracción compensada por préstamo de doble carril `INT8` con signo en `DSP48E2` (`dsp48e2_pack_and_extract_dual_i8` en `WaiosRingsVerify_Aeneas.lean`): en `Rust`, `shifted % 262144_i64` arroja un resto *negativo* `r0 < 0` siempre que `p48 + 131072 < 0`, lo que exige una rama explícita `if r0 < 0 { r0 + 262144 } else { r0 }` antes de restar `131072`. Un modelo en `Lean` escrito a mano que utilice `Nat` o `Int.emod` euclídeo borra por completo esa rama, dejando sin verificar precisamente las líneas más propensas a errores de `Rust`.

<div id="12-failure-mode-2--single-kernel-bugs-compiler-trusting-reflection-and-vacuous-specs" class="anchor-alias" aria-hidden="true"></div>

### 1.2 Modo de fallo 2: errores de un único núcleo, reflexión que confía en el compilador y especificaciones vacuas

Incluso cuando un archivo de `Lean 4` compila sin ninguna advertencia visible, cuatro riesgos de corrección lógica pueden vaciar el valor de garantía de `lake build`:

1. **Contrabando de `axiom` no verificados o de `sorry`.** Un módulo auxiliar importado que declare `axiom hardware_safe : ...` o deje un `sorry` incompleto introduce `sorryAx` en el entorno de declaraciones.
2. **Uso de `native_decide` que confía en el compilador (`Lean.ofReduceBool`).** Invocar `by native_decide` compila código `Lean` a código máquina/`C` nativo, lo ejecuta fuera del núcleo lógico e inyecta un axioma de confianza (`Lean.ofReduceBool`) que afirma que la ejecución no verificada del compilador y de la CPU devolvió `true`, expandiendo la `TCB` de la demostración desde un núcleo lógico de `~6k` líneas hasta la totalidad del compilador de `Lean`, la cadena de herramientas de `C` y el `OS` anfitrión.
3. **Precondiciones vacuas (manipulación de `Spec`).** Según se cuantifica en el `Kit #8` de Open Interface Engineering ([`/papers/software-automation-pipelines/`](/papers/software-automation-pipelines/)), la redacción de especificaciones con contexto compartido admite `199 / 200` (`99.50%`) mutantes defectuosos cuando las precondiciones son contradictorias o las aserciones son tautológicas [1]. En las demostraciones aritméticas de hardware, una hipótesis excesivamente estrecha o contradictoria $H(x) \equiv \bot$ hace que $\forall x, H(x) \to P(x)$ sea trivialmente demostrable sin poner jamás a prueba la frontera real.
4. **Defectos de implementación en un único verificador.** Los asistentes interactivos de teoremas son complejos sistemas de software en `C++` o autoalojados; los errores históricos de corrección en polimorfismo de universos, reducción de proyecciones `let` o axiomas de cociente motivan reproducir los grafos exportados de declaraciones a través de verificadores mínimos de pruebas *independientes* [2, 3].

<div id="13-four-testable-hypotheses-h1-to-h4" class="anchor-alias" aria-hidden="true"></div>

### 1.3 Cuatro hipótesis contrastables (`H1` a `H4`)

Formulamos y contrastamos cuatro hipótesis en orden ascendente:

- **`H1` (hipótesis de extracción funcional `Charon` + `Aeneas` con cero axiomas):** compilar paquetes Rust `#![no_std]` `#![forbid(unsafe_code)]` a través de `rustc` `MIR` $\to$ `Charon` `LLBC` $\to$ `Aeneas -backend lean` produce funciones monádicas puras `Result` en `Lean 4` con **`0` declaraciones externas `axiom`**, preservando de forma exacta las comprobaciones de desbordamiento `Std.I32`/`Std.I64`/`Std.U32`/`Std.U8` de Rust y las ramas del módulo truncante.
- **`H2` (hipótesis de disciplina constructiva de demostración sin axioma de elección):** todos los teoremas aritméticos, de corrección de errores, de empaquetamiento en hardware, de teselado de atención y de tablas de búsqueda de `WaiosProofs` pueden demostrarse constructivamente en `Lean 4.36.0` con **`0` `sorry`, `0` `Classical.choice`, `0` `Quot.sound` y `0` `ofReduceBool` (`native_decide`)**.
- **`H3` (hipótesis de no vacuidad mediante testigos emparejados de ajuste exacto y desbordamiento):** emparejar cada cota positiva de seguridad ($K \le K_{\max} \implies \text{Safe}$) con un testigo constructivo en $K_{\max} + 1$ ($K_{\max} + 1 \implies \neg\text{Safe}$) demuestra matemáticamente tanto la no vacuidad de la especificación como la optimalidad (ajuste exacto) del parámetro físico de hardware.
- **`H4` (hipótesis de reproducción independiente en seis núcleos y beneficio físico de `JouleBit-LUT6`):** reproducir el entorno compilado de `58,649` declaraciones a través de **seis verificadores independientes de pruebas** alcanza una aceptación unánime de `6 / 6` en `< 4 minutos`, mientras que la losa extraída y demostrada `JouleBit-LUT6` de `6` columnas sin multiplicación reduce el `reported_j` de `RAPL` sobre la Capa 0 real de `ornith-1.0-9B` entre `3.55×-4.37×` con `0` bits de deriva entre anfitriones.

![Diagrama de tubería de verificación de extremo a extremo. Carril superior: código fuente de producción en Rust #![no_std] #![forbid(unsafe_code)] (7 funciones centrales de waios_rings_verify) compilado por rustc a MIR, descendido por Charon de Inria a LLBC y traducido por Aeneas -backend lean a WaiosRingsVerify_Aeneas.lean (SHA-256 ee3c1d522d..., 0 axiomas externos, aritmética comprobada exacta Std.I64/U32/U8). Carril central: cinco módulos de prueba en Lean 4.36.0 sin axioma de elección (20 teoremas en H27 que escalan a 144 declaraciones de waiOS, 218 de lut-adapt y 5.393 de RCE; 0 sorry, 0 Classical.choice, 0 Quot.sound, 0 ofReduceBool). Carril inferior: reproducción independiente de las 58.649 declaraciones dentro de entornos aislados a través de los 6 núcleos de prueba (Lean 4.36.0 paranoico, lean4lean, nanoda, con-leche --verified, con-ron --verified y Lean predeterminado), sellando h27_lean4_six_kernel_and_aeneas_proof.json.](/figures/rust-to-lean-six-kernel-extraction/charon-aeneas-pipeline.svg)

*Figura 1. Tubería de extracción funcional `rustc MIR -> Charon LLBC -> Aeneas` con cero axiomas emparejada con demostraciones sin axioma de elección en `Lean 4.36.0` y reproducción independiente de declaraciones en `6` núcleos (`58,649` declaraciones, `0` `sorry`, `0` `ofReduceBool`). Se proporciona una [copia en PNG](/figures/rust-to-lean-six-kernel-extraction/charon-aeneas-pipeline.png).*

---

<div id="2-survey-of-rust-formal-verification-lineages-and-zero-axiom-charonaeneas-extraction" class="anchor-alias" aria-hidden="true"></div>

## 2. Panorama de linajes de verificación formal de Rust y extracción `Charon`/`Aeneas` con cero axiomas

<div id="21-comparing-rust-verification-approaches-verus-kani-creusot-hacspec-aeneas" class="anchor-alias" aria-hidden="true"></div>

### 2.1 Comparación de enfoques de verificación en Rust (`Verus`, `Kani`, `Creusot`, `hacspec`, `Aeneas`)

Durante los últimos cinco años, cinco grandes cadenas de herramientas han abordado la verificación formal de Rust seguro (`Literature / Reported`):

| Linaje de verificación en Rust | Mecanismo central y resolutor/demostrador trasero | Fortaleza | Límite para demostraciones aritméticas fundacionales en `6` núcleos |
|---|---|---|---|
| **Comprobación acotada de modelos**: `Kani` (`CBMC`) [4] | Traduce `MIR` a fórmulas `SAT`/`SMT` de vectores de bits con desenrollado acotado de bucles | Detección exacta bit a bit de pánicos y desbordamientos sin anotaciones sobre entradas acotadas | Desenrollado acotado; no produce ningún término fundacional de asistente de pruebas reproducible en `6` núcleos de `Lean` |
| **Rust deductivo respaldado por `SMT`**: `Verus` [5], `Prusti`, `Creusot` (`Why3`) [6] | Anotaciones fantasma dentro de Rust descendidas a condiciones de verificación `SMT` para `Z3` / `CVC5` | Alta velocidad de desarrollo sobre invariantes de sistemas (demostraciones de SO y almacenamiento en `Verus`) | Confía en el resolutor `SMT` (`~300k+` `LoC` en `C++`) salvo que las pruebas `SMT` se reconstruyan dentro de un núcleo `LCF` o de teoría de tipos |
| **Transpiladores de subconjunto**: `hacspec` / `hax` [7] | Traduce un subconjunto criptográfico restringido de Rust a `F*`, `Rocq`, `ProVerif` o `Lean` | Probado a fondo en primitivas criptográficas de `TLS` / `ML-KEM` (`libcrux`) | Las referencias mutables generales que devuelven préstamos requieren funcionalización completa mediante cálculo de préstamos |
| **Extracción funcional mediante cálculo de préstamos**: **`Charon` + `Aeneas`** de Inria (Ho y Protzenko [8]) | `Charon` extrae el `MIR` completo de `rustc` hacia `LLBC`; `Aeneas` traduce tiempos de vida de préstamos mediante funciones simbólicas hacia atrás a **funciones puras de `Lean 4` / `HOL4` / `F*`** | Opera sobre **Rust seguro sin modificar** (`#![no_std]`), preservando cada `CheckedAdd`/`CheckedMul`/`Rem` de anchura fija en `Lean 4` monádico puro | Ajuste ideal: las definiciones emitidas en `Lean 4` conllevan `0` confianza en `SMT` y se reproducen directamente dentro de `6` núcleos independientes de `Lean` |

<div id="22-all-seven-zero-axiom-extracted-rust-functions-waiosringsverify_aeneaslean-h1" class="anchor-alias" aria-hidden="true"></div>

### 2.2 Las siete funciones de Rust extraídas con cero axiomas (`WaiosRingsVerify_Aeneas.lean`, `H1`)

La compilación de `crates/waios-rings-verify/src/lib.rs` (`#![no_std]`, `#![forbid(unsafe_code)]`) a través de `Charon` (`MIR -> LLBC`) y `Aeneas -backend lean` generó `proofs/WaiosRingsVerify_Aeneas.lean` (`189` líneas, `SHA-256: ee3c1d522d467b16ce8bd1666fafe411b2fb7f24d7075870010641038f7665c2`, **`0` declaraciones externas `axiom`**, `Measured`):

| Definición extraída en `Lean 4` dentro de `waios_rings_verify` | Firma monádica exacta de `Aeneas` (enteros de máquina `Std`) | Comportamientos de Rust a nivel de máquina preservados fielmente en `Lean 4` |
|---|---|---|
| `1 · kulisch_safe_tile_bound_ok` | `Std.U32 → Result Bool` | Multiplicación comprobada `k * 16129#u32` (trampa de desbordamiento en `u32`) y `< 16777216#u32` (compuerta de significando `2^24`) |
| `2 · dsp48e2_pack_and_extract_dual_i8` | `Std.I32 → Std.I32 → Std.I32 → Result (Std.I32 × Std.I32)` | Conversiones `I32 -> I64`, `* 262144#i64`, sesgo de préstamo `+ 131072#i64`, **rama truncante de resto negativo `% 262144#i64` (`if r0 < 0#i64`)**, `/ 262144#i64` y conversiones reductoras `I64 -> I32` |
| `3 · rrns_encode_6` | `Std.U32 → Result (Std.U8 × Std.U8 × Std.U8 × Std.U8 × Std.U8 × Std.U8)` | Seis reducciones modulares comprobadas (`% 251, 253, 255, 256, 241, 247`) y comprobaciones reductoras `UScalar.cast` de `U32 -> U8` |
| `4 · rrns_hamming_dist_6` | `(6 × Std.U8) → (6 × Std.U8) → Result Std.U8` | Seis ramas de igualdad de bytes más cinco sumas secuenciales comprobadas en `Std.U8` (`d0 + d1 + ... + d5`) |
| `5 · fwht2_butterfly_pair` | `Std.I32 → Std.I32 → Result (Std.I32 × Std.I32)` | Cotas explícitas de guarda `[-1_000_000, +1_000_000]` que impiden el desbordamiento con signo en `i32` sobre la suma y resta `a + b` y `a - b` |
| `6 · antisym40_mirror_code` | `Std.U8 → Std.U8 → Std.U8 → Std.U8 → Result (Std.U8 × Std.U8)` | Validación de trits en base 3 (`u_i < 3#u8`), evaluación comprobada en `U8` de `u0 + 3*u1 + 9*u2 + 27*u3` y espejo antisimétrico `80#u8 - c` |
| `7 · waios_authority_gate_seal` | `Std.U64 → Std.U64 → Bool → Result Bool` | Igualdad exacta de resúmenes de `64` bits (`candidate_digest = ref_digest`) condicionada conjuntivamente a la admisión de firma |

<div id="23-concrete-mir---llbc---lean-4-inspection-waiosringsverify_aeneaslean" class="anchor-alias" aria-hidden="true"></div>

### 2.3 Inspección concreta de `MIR -> LLBC -> Lean 4` (`WaiosRingsVerify_Aeneas.lean`)

Inspeccionar literalmente el código de `Lean 4` generado por `Aeneas` (`WaiosRingsVerify_Aeneas.lean`, líneas `35-68` y `153-176`) ilustra por qué la extracción funcional automatizada detecta sutilezas de implementación que los modelos matemáticos escritos a mano pasan por alto:

```lean
/-- [waios_rings_verify::dsp48e2_pack_and_extract_dual_i8]: Source: 'src/lib.rs', lines 15:0-28:1 -/
def dsp48e2_pack_and_extract_dual_i8
  (w0 : Std.I32) (w1 : Std.I32) (x : Std.I32) : Result (Std.I32 × Std.I32) := do
  if w0 >= (-127)#i32 then
    if w0 <= 127#i32 then
      if w1 >= (-127)#i32 then
        if w1 <= 127#i32 then
          if x >= (-127)#i32 then
            if x <= 127#i32 then
              let i ← lift (IScalar.cast .I64 w0)
              let i1 ← i * 262144#i64
              let i2 ← lift (IScalar.cast .I64 w1)
              let a_packed ← i1 + i2
              let i3 ← lift (IScalar.cast .I64 x)
              let p48 ← a_packed * i3
              let shifted ← p48 + 131072#i64
              let r0 ← shifted % 262144#i64
              let rem_shifted ← if r0 < 0#i64 then r0 + 262144#i64 else ok r0
              let lane1 ← rem_shifted - 131072#i64
              let i4 ← shifted - rem_shifted
              let lane0 ← i4 / 262144#i64
              let i5 ← lift (IScalar.cast .I32 lane0)
              let i6 ← lift (IScalar.cast .I32 lane1)
              ok (i5, i6)
            else ok (0#i32, 0#i32) ...
```

Cada enlace monádico (`←`) dentro de `Result` obliga al demostrador a establecer la **ausencia de pánicos y desbordamientos** a lo largo de `14` operaciones secuenciales de máquina:
1. Las seis ramas de guarda de entrada `[-127, +127]` en `Std.I32` deben dominar `i * 262144#i64` de modo que ni `a_packed` ni `p48 + 131072#i64` puedan desbordar jamás `Std.I64`.
2. `shifted % 262144#i64` preserva el resto truncante con signo de `Rust` (`r0 ∈ (-262144, +262144)`), verificando explícitamente que `if r0 < 0#i64 then r0 + 262144#i64 else ok r0` aterrice dentro de `[0, 262143]` y que `(shifted - rem_shifted) / 262144#i64` divida exactamente sin trampas de división por cero ni de `I64::MIN / -1`.
3. Por último, `IScalar.cast .I32 lane0` e `IScalar.cast .I32 lane1` verifican que reducir de vuelta desde los acumuladores `DSP48E2` en hardware de `64` bits hacia registros de salida de `32` bits jamás trunque los bits superiores.

De forma análoga, en `antisym40_mirror_code(u0, u1, u2, u3 : Std.U8)` (líneas `153-176`), `Aeneas` verifica que siempre que $u_0, u_1, u_2, u_3 < 3\text{\#u8}$, el polinomio en base 3 sobre `Std.U8` $c = u_0 + 3u_1 + 9u_2 + 27u_3 \le 80$ jamás desborda `255#u8` y la resta de espejo antisimétrico `80#u8 - c` jamás sufre subdesbordamiento sin signo por debajo de `0#u8`, aprovechando $3^4 = 81 = 2 \times 40 + 1$ para que `40` entradas de tabla de búsqueda cubran los `81` estados de `4` trits mediante negación de signo.

---

<a id="tightness"></a>
<div id="3-constructive-choice-free-proofs-and-paired-boundary-witnesses-h2--h3" class="anchor-alias" aria-hidden="true"></div>

## 3. Demostraciones constructivas sin axioma de elección y testigos emparejados de frontera (`H2` y `H3`)

A lo largo de los cinco módulos fundacionales de `WaiosProofs` (`20` teoremas centrales en `waiOS-H27`, extendidos hasta **`189` teoremas totales de `WaiosProofs`** repartidos en `115` teoremas de Quad-Stack `seL4` hasta `Horizon H65` (`waiOS-H65 @ db58d86 / 0166305`), `20` teoremas sin axioma de elección de Liquid Silicon Fase 9 en `70 / 70` tareas de `lake build` + `6 / 6` arneses simbólicos `MIR` de Rust en `Kani 0.68.0` / `CBMC 6.11.0`, y `54` teoremas de anillos/atención/agencia/plataforma, más `6` núcleos `LLBC`/`Form` extraídos con cero axiomas de `ucb-hourglass v1.0.0` y `6` teoremas `MDL` de `17,920` bits `OpenIE.BasisOptimality` con cero axiomas de `ucb-fabric v1.2.0`), cada invariante de seguridad se demuestra sin `Classical.choice`, `Quot.sound`, `sorry` ni `ofReduceBool`, y se empareja con un testigo constructivo explícito de frontera que demuestra que relajar la cota de hardware en **`+1` unidad** provoca un fallo matemático genuino:

![Diagrama en tres filas de ajuste constructivo emparejado. Fila 1 (KulischExactFloat.lean): la zona segura K_tile <= 512 mantiene |sum w_k x_k| <= 8.258.048 < 2^24 = 16.777.216 (ulp = 1, 0 error de redondeo en órdenes secuencial, de árbol sistólico y permutados entre trabajadores), emparejada con el testigo de ajuste exacto z = 16.777.217 = 2^24 + 1 que se redondea a 16.777.216 != 16.777.217 bajo RNE. Fila 2 (RrnsFaultHealing.lean): la zona segura [-1.890.071.540, +1.890.071.540] sobre los 6 módulos {241, 247, 251, 253, 255, 256} impone una distancia mínima de Hamming d_H >= 3 (100 por ciento de curación ante fallos de 1 canal por rayos cósmicos), emparejada con el testigo de frontera del horizonte x = +1.890.071.541 frente a y = -1.890.071.540 que colapsa a d_H = 2. Fila 3 (Dsp48e2DualSimd.lean): la zona segura de <= 8 tomas INT8xINT8 empaquetadas en DSP48E2 de 27x18->45b mantiene |sub1| <= 129.032 < 131.072 = 2^17 (0 diafonía entre carriles mediante sesgo +2^17), emparejada con el testigo extremal de 9 tomas (w1 = -127, x = 127) que desborda sub1 = -145.161 < -131.072 y corrompe el carril superior lane0.](/figures/rust-to-lean-six-kernel-extraction/tightness-boundary-witnesses.svg)

*Figura 2. Teoremas constructivos positivos de seguridad emparejados con testigos exactos de fallo a `+1` paso en `KulischExactFloat.lean`, `RrnsFaultHealing.lean` y `Dsp48e2DualSimd.lean`, eliminando las especificaciones vacuas y demostrando el ajuste exacto de los parámetros de hardware. Se proporciona una [copia en PNG](/figures/rust-to-lean-six-kernel-extraction/tightness-boundary-witnesses.png).*

<div id="31-three-paired-hardware-safety--failure-boundary-derivations" class="anchor-alias" aria-hidden="true"></div>

### 3.1 Tres derivaciones emparejadas de seguridad en hardware y frontera de fallo

1. **Módulo 1 · `KulischExactFloat.lean` (`Theorems 1-4`, techo de significando `FP32` sistólico):**
   - *Teorema positivo de seguridad:* Para cualesquiera $w_k, x_k \in [-127, +127]$ y profundidad de tesela $K \le 512$, se verifica $|w_k x_k| \le 16{,}129$ y $\left|\sum_{k=1}^{K} w_k x_k\right| \le 512 \times 16{,}129 = 8{,}258{,}048 < 2^{24} = 16{,}777{,}216$, lo que garantiza `binary32RneGrid(acc) = acc` (`0` error de redondeo en órdenes secuenciales, de árbol sistólico y permutados entre trabajadores).
   - *Testigo constructivo de ajuste exacto:* En $z = 2^{24} + 1 = 16{,}777{,}217$ dentro de la octava $[2^{24}, 2^{25})$ donde `ulp = 2`, se cumple `binary32RneGrid 16777217 = 16777216 != 16777217`.

2. **Módulo 2 · `RrnsFaultHealing.lean` (`Theorems 5-8`, curación de fallos por rayos cósmicos en seis canales):**
   - *Teorema positivo de seguridad:* Sobre los módulos $\mathcal{M} = \{241, 247, 251, 253, 255, 256\}$, los $\binom{6}{2} = 15$ pares portan certificados explícitos pequeños en `Nat` de coprimalidad de Bézout $a u = b v + 1$ con $u, v \le 127$. Encadenar la divisibilidad constructiva de Gauss-Euclides (`euclid_dvd_pos` / `euclid_dvd_neg`) a través de los cuatro módulos menores $M_{\min,4} = 241 \times 247 \times 251 \times 253 = 3{,}780{,}143{,}081$ demuestra que, para cualesquiera enteros distintos $x \neq y$ en $[-1{,}890{,}071{,}540,\; +1{,}890{,}071{,}540]$ ($|x - y| \le 3{,}780{,}143{,}080 < M_{\min,4}$), a lo sumo `3` residuos pueden coincidir; por consiguiente, la distancia de Hamming del código satisface $d_H(x, y) \ge 6 - 3 = 3$, garantizando bolas disjuntas de radio `1` frente a fallos simples ($\lfloor(d_H - 1)/2\rfloor = 1$).
   - *Testigo constructivo de ajuste exacto:* Avanzar **`+1` entero más allá del horizonte simétrico** hasta $x = +1{,}890{,}071{,}541$ e $y = -1{,}890{,}071{,}540$ produce $x - y = 3{,}780{,}143{,}081 = 241 \times 247 \times 251 \times 253$, haciendo que los cuatro canales menores colisionen simultáneamente y colapsando la distancia de código a **`rrnsHamming6 x y = 2`** (se pierde la decodificación única ante `1` fallo).

3. **Módulo 3 · `Dsp48e2DualSimd.lean` (`Theorems 9-12`, empaquetamiento dual `INT8` en `DSP` de $27 \times 18$ bits en `FPGA`):**
   - *Teorema positivo de seguridad:* Empaquetar dos pesos con signo $(w_0, w_1) \in [-127, 127]^2$ en el puerto de `27` bits $A = w_0 \cdot 2^{18} + w_1$ y multiplicar por la activación compartida $x \in [-127, 127]$ en el puerto de `18` bits aprovecha la bilinealidad exacta:

$$
P_{48} = \sum_{t=1}^{T} (w_{0,t} \cdot 2^{18} + w_{1,t})\,x_t = \left(\sum_{t=1}^{T} w_{0,t} x_t\right) 2^{18} + \underbrace{\sum_{t=1}^{T} w_{1,t} x_t}_{\text{sub}_1}
$$

   Para $T = 8$ tomas, $|\text{sub}_1| \le 8 \times 16{,}129 = 129{,}032 < 2^{17} = 131{,}072$, de modo que la extracción compensada por préstamo $\operatorname{extractLane0}(P_{48}) = (P_{48} + 2^{17}) \div 2^{18}$ y $\operatorname{extractLane1}(P_{48}) = \operatorname{sext}_{18}(P_{48} \bmod 2^{18})$ recupera ambos carriles con **`0` diafonía**, encendiendo los `1,248` bloques `DSP48E2` en `Kria KV260` al doble (`2×`) de caudal.
   - *Testigo constructivo de ajuste exacto:* Con **`T = 9` tomas** y $w_{1,t} = -127, x_t = +127$, se obtiene $\text{sub}_1 = -9 \times 16{,}129 = -145{,}161 < -131{,}072$, desbordando el carril inferior con signo de `18` bits y corrompiendo `extractLane0` en `-1` (`Theorem 12`, demostrando que `8` tomas es el máximo físico exacto de subtesela).

4. **Módulos 4 y 5 · `FlashAttentionAndTraining.lean` (`Theorems 13-16`) y `LittleBit2AndCompiledAgency.lean` (`Theorems 17-20`):** Demuestran la asociatividad de fusión de teselas en línea de FlashAttention en Base 2 de `256` bits, la compresión de paginación de caché `KV` en red `E8` `256 : 36 = 64 / 9 = 7.111×`, la conservación de componente `DC` con realimentación de error $\Sigma\Delta$, la invariancia de AllReduce entre `4` trabajadores, la isometría del producto escalar `FWHT8` (`0` multiplicaciones en tiempo de ejecución), el colapso de cabezas de copia (`8`) frente a la ortogonalidad de Hadamard (`0`), la exactitud de la losa sin multiplicación de `6` columnas `JouleBit-LUT6` (suelo de `0.119 BPW`) y la dominancia de amortización en `JpCT` para `N >= 2`.

<div id="32-constructive-gausseuclid-proof-structure-without-classicalchoice-rrnsfaulthealinglean" class="anchor-alias" aria-hidden="true"></div>

### 3.2 Estructura constructiva de prueba de Gauss-Euclides sin `Classical.choice` (`RrnsFaultHealing.lean`)

¿Por qué las demostraciones estándar de teoría de números en `Mathlib` arrastran con tanta frecuencia `Classical.choice` y `Quot.sound` hacia su huella axiomática? La localización general de anillos, los isomorfismos de grupos cociente ($\mathbb{Z}/m_1 m_2\mathbb{Z} \cong \mathbb{Z}/m_1\mathbb{Z} \times \mathbb{Z}/m_2\mathbb{Z}$) y la existencia no constructiva de combinaciones lineales del máximo común divisor recurren habitualmente a tipos cociente o a la decidibilidad clásica mediante `by classical`.

En `WaiosProofs/RrnsFaultHealing.lean` y `Dsp48e2DualSimd.lean`, evitamos todo axioma de cociente y de elección suministrando testigos explícitos pequeños y positivos en `Nat` de Bézout (`u, v <= 127`) y encadenando la divisibilidad constructiva directamente sobre `Nat` e `Int`:

```lean
/-- Constructive Gauss-Euclid lemma (`a * u = b * v + 1`, `a * x = b * y -> ∃ z, x = b * z`)
    proved with 0 Classical.choice, 0 Quot.sound, and 0 ofReduceBool. -/
theorem euclid_dvd_pos (a b x y u v : Nat)
    (h_bez : a * u = b * v + 1)
    (h_eq  : a * x = b * y) :
    ∃ z : Nat, x = b * z := by
  refine ⟨u * y - v * x, ?_⟩
  -- Explicit witness `z := u * y - v * x` computed directly from Bézout coefficients!
  ...

/-- Borrow-compensated DSP48E2 dual-lane extraction (`0` lane crosstalk on `[-131072, +131071]`). -/
def sext18 (r : Int) : Int :=
  if decide (r < 131072) then r else r - 262144

def extractLane0 (p48 : Int) : Int := (p48 + 131072) / 262144
def extractLane1 (p48 : Int) : Int := sext18 (p48 % 262144)

theorem dsp48e2_borrow_compensated_extractor_exact
    (sub0 sub1 : Int) (h_lo : -131072 ≤ sub1) (h_hi : sub1 < 131072) :
    let p48 := sub0 * 262144 + sub1
    extractLane0 p48 = sub0 ∧ extractLane1 p48 = sub1
```

Construir el testigo explícito `z := u * y - v * x` en `euclid_dvd_pos` aporta dos ventajas directas: (i) el término resultante de prueba se reduce por recursión estructural pura en todos los verificadores externos independientes (`con-leche --verified`, `con-ron --verified`, `nanoda` y `lean4lean`) sin requerir esquemas axiomáticos clásicos, y (ii) cada demostración existencial funciona a la vez como un algoritmo ejecutable $O(1)$ de decodificación de síndromes para la recuperación ante fallos en hardware.

<div id="33-summary-table-of-all-20-foundational-waios-h27-theorems-and-axiom-audits" class="anchor-alias" aria-hidden="true"></div>

### 3.3 Tabla resumen de los `20` teoremas fundacionales de `waiOS-H27` y auditorías de axiomas

| Módulo de prueba (`WaiosProofs/`) | ID de teoremas | Invariante positivo de seguridad demostrado | Testigo emparejado de ajuste / frontera a `+1` paso | Recuento de elección / `ofReduceBool` |
|---|---|---|---|---|
| `1 · KulischExactFloat.lean` | `1`-`4` | `INT8×INT8 ∈ [-16129, +16129]`; $K \le 512 \implies |\text{acc}| \le 8{,}258{,}048 < 2^{24}$; `seq = tree = perm` | $z = 16{,}777{,}217 = 2^{24}+1 \mapsto 16{,}777{,}216 \neq z$ (pérdida `RNE`) | `0` elección · `0` `ofReduceBool` |
| `2 · RrnsFaultHealing.lean` | `5`-`8` | `15` pares de Bézout ($\le 127$); `CRT` de Gauss-Euclides; $d_H \ge 3$ en $[-1{,}890{,}071{,}540, +1{,}890{,}071{,}540]$ | $x = +1{,}890{,}071{,}541,\; y = -1{,}890{,}071{,}540 \implies d_H = 2$ | `0` elección · `0` `ofReduceBool` |
| `3 · Dsp48e2DualSimd.lean` | `9`-`12` | Extractor con préstamo $+2^{17}$; bilinealidad $27 \times 18 \to 45$b; `8` tomas $|\text{sub}_1| \le 129{,}032 < 2^{17}$ | Extremal de `9` tomas $(w_1 = -127, x = 127) \implies -145{,}161 < -131{,}072$ | `0` elección · `0` `ofReduceBool` |
| `4 · FlashAttentionAndTraining.lean` | `13`-`16` | Asociatividad de fusión en línea de FlashAttention en Base 2 de `256` bits; `E8` `64/9 = 7.111×` `KV`; `DC` $\Sigma\Delta$; AllReduce de `4` trabajadores | Deriva ingenua de desplazamiento por máximo de bloque sin reescalado exacto de `256` bits | `0` elección · `0` `ofReduceBool` |
| `5 · LittleBit2AndCompiledAgency.lean` | `17`-`20` | Isometría de producto escalar `FWHT8`; Hadamard `0` frente a cabeza de copia `8`; losa de `6` col `JouleBit-LUT6`; ganancia `JpCT` para $N \ge 2$ | Colapso de rango de cabeza de copia (pico coherente `8`) sin rotación `FWHT8` | `0` elección · `0` `ofReduceBool` |

---

<div id="4-six-kernel-independent-proof-replay-and-real-ornith-10-9b-hardware-payoff-h4" class="anchor-alias" aria-hidden="true"></div>

## 4. Reproducción independiente de pruebas en seis núcleos y beneficio real de hardware sobre `ornith-1.0-9B` (`H4`)

<div id="41-six-kernel-verification-matrix-58649-declarations-in-2349-s" class="anchor-alias" aria-hidden="true"></div>

### 4.1 Matriz de verificación en seis núcleos (`58,649` declaraciones en `234.9 s`)

Exportando el entorno completo de declaraciones de `WaiosProofs` + `WaiosRingsVerify_Aeneas` (`58,649` declaraciones totales de núcleo) y reproduciendo cada nivel de universo, regla inductiva y reducción definicional dentro de entornos aislados (`scripts/verify_waios_lean_and_aeneas.py`, `Measured` [9]):

| Verificador independiente de pruebas | Lenguaje de implementación y linaje | Banderas de verificación y comprobaciones de corrección impuestas | Declaraciones verificadas (`waiOS-H27`) | Veredicto |
|---|---|---|---|---|
| **1 · Núcleo paranoico de `Lean v4.36.0`** | Núcleo de referencia en `C++` | `lake check --paranoid` (recomprobación completa de tipos del entorno) | `58,649` | **`PASS` (`0` `sorry`)** |
| **2 · `lean4lean`** (Carneiro [2]) | Núcleo autoformalizado en `Lean 4` | Especificación independiente de teoría de tipos que verifica el grafo `.olean` exportado | `58,649` | **`PASS` (`0` `sorry`)** |
| **3 · `nanoda`** [3] | Verificador independiente en `Rust` | Analizador/reductor autónomo en Rust que prohíbe explícitamente `sorryAx` y `ofReduceBool` | Grafo completo | **`PASS` (`0` `sorryAx`)** |
| **4 · `con-leche --verified`** | Verificador externo mínimo verificado | Lista blanca estricta de axiomas (`[]` o `[propext]` únicamente; marca `Classical.choice`) | `58,647` | **`PASS` (`0` elección)** |
| **5 · `con-ron --verified`** | Segundo verificador mínimo independiente | Motor disjunto de reducción/conversión que comprueba cada constante | `58,647` | **`PASS` (`0` elección)** |
| **6 · Núcleo predeterminado de `Lean v4.36.0`** | Reconstrucción limpia desde cero en `C++` | Reconstrucción limpia + fijación `SHA-256` de `WaiosRingsVerify_Aeneas` | `58,649` | **`PASS` (`234.9 s` en total)** |

Esta misma disciplina de seis núcleos escala a todo el patrimonio de pruebas de Open Interface Engineering: **`189` teoremas sin axioma de elección de `WaiosProofs` en `Lean 4.36.0`**, integrados por **`115` teoremas de Quad-Stack `seL4`** hasta **`Horizon H65`** (`waiOS-H65` en `@ db58d86` / `0166305`, que demuestran en `PD #35` el `DMA-BUF` FastRPC de copia cero de `4,096 B` en `QCM6490` sobre `6` descriptores `QnnMem_register` en un `QnnContext` compartido de `3` grafos a `2,182 µs` = `2.09×` más rápido + votación de subgrupo en `Adreno 643`, en `PD #36` el `OSPI0 AES-128` de `6` épocas en `Alif E7` + `Arm Vela 5.2.0` de `10` etapas + ventana `TSN` `QoS` por hardware en `Synopsys DWMAC4`, el cierre triortogonal `JOUARENA` `Slot Q` `0xC800` de `14` vías y la conservación de `3.81 MiB` y `128 µJ` sobre `43` PD + `3` VM a través de `28` compuertas de escritura cero en [`/papers/sel4-heterogeneous-hil-consensus/`](/papers/sel4-heterogeneous-hil-consensus/)), más **`20` teoremas sin axioma de elección de Liquid Silicon Fase 9** (`70 / 70` tareas de `lake build`, `0` `sorry`, `0` `Classical.choice`, emparejados con **`6 / 6` arneses simbólicos de `MIR` en Rust con `Kani 0.68.0` (`CBMC 6.11.0`)** en `1.78 s`, equivalencia formal exhaustiva `.wasm` `QF_BV` Miter `AIG` + `CDCL` `SAT` sobre **$2^{64}$ estados** que refuta `x = 734,921,107` en `17.4 ms`, quórum `resolve_bft_quorum_5` de `3` sobre `5` que repara `2` corrupciones bizantinas simultáneas entre `5` fabricantes de silicio, compilación `CEGIS` de inglés a `SLS` con `Bonsai-1.7B` y cierre analógico post-trazado `GDSII + OpenRCX SPEF` con `ngspice 47` `SPICE` de chip completo con `46,918` `MOSFET` en `SkyWater 130nm` en [`/papers/liquid-silicon/`](/papers/liquid-silicon/)) y `54` teoremas de anillos/atención/agencia/plataforma, junto con **`226` teoremas de `lut-adapt v4.0`** (`@ ac0346b` [10]), **`5,393` constantes exportadas de teoremas de `RCE`** (`1,264` declaraciones fuente dentro de contenedores Linux `bubblewrap` [1]) y la **`Base Universal de Codificación (UCB) v1.2.0` (`@ 478b769`, `17` crates, `286` gramáticas Tree-sitter medidas con `100.0%` de proyección de nodos con nombre, incorporando `ucb-cospan v1.1.0 @ a443296`, `ucb-fabric v1.2.0 @ 478b769` y `ucb-hourglass v1.0.0 @ ca77ed8`, [`/papers/universal-coding-basis/`](/papers/universal-coding-basis/))**, que cierra la totalidad de las **`4` clases abiertas `GAP` de cintura inferior** en las `182` filas de `failure-classes.csv` de Cleanroom además de los contratos de cospanes y el plano `R1`–`R5` de tejido e IA física: (1) `EXTRACT` y `R-PROOF-EXPORT`: `6 / 6` núcleos `#![no_std]` de `LLBC`/`Form` $\to$ `Lean 4.36.0` extraídos con cero axiomas más **`6 / 6` teoremas `OpenIE.BasisOptimality` en `Lean 4.36.0` verificados por el núcleo, con cero axiomas y sin axioma de elección** (que demuestran que `mdl_n64_equals_17920` supera estrictamente a $N \in \{65..68\}$ con residuo no nulo de exclusión individual en los `64` átomos, [`/data/basis-optimality.lean`](/data/basis-optimality.lean)) emparejados con **`2 / 2` arneses `#[kani::proof]` de `Kani`** ([`/data/basis-optimality-kani.rs`](/data/basis-optimality-kani.rs), `R-PROOF-EXPORT`); (2) `GPUREAL`: un superacumulador exacto de Kulisch de `4,352` bits (`[u64; 68]`) para `binary64` de `IEEE 754` (`1` salida idéntica bit a bit `0.25` en `6` permutaciones con cancelación frente a `3` salidas desviadas en `f64`) más un `5`.º destino soberano de cómputo `WebGPU WGSL` (`80 / 80` vectores + `W-GRP-1..3`); (3) `FFI` y **`ucb-cospan v1.1.0`**: paridad canónica en cable en `11` `ISA` `{32b, 64b} × {LSB, MSB}` + membrana `T6-FfiSliceCap` + cospanes dimensionales, de escala y de rango `SI` de `7` bases (que atrapan `lbf·s -> N·s` de Mars Climate Orbiter y el desbordamiento de Ariane 5), `4/4` combinadores de cable `Vest`, `4/4` descriptores lineales `WIT` y `JouleContract v0.8.0` sobre `22` estados degradados; y (4) `PARTITION` y **`ucb-fabric v1.2.0`**: atomicidad ante fallos `Cinder` `WAIOS-SLS-ZC1` con `0` confirmaciones desgarradas en `48` cortes + conservación pasiva de `seL4` con cero `RW` (`128 µJ`) + el Plano de Tejido e IA Física `R1`–`R5` (compuerta de marcha `WCET` a `1 kHz`, certificación de celda robótica `ISO/TS 15066` y `EU 2023/1230`, `4` recibos `measured_j` por derivación de riel (`Rail-Shunt`) `TI INA3221 != TI INA238` en `Jetson Thor`: `9.17 nJ` en `G0`, `59.84 µJ/act` en compilación `ELF64` de `3` `ISA`, `357.26 mJ/act` en `RepoFormJepa` y `360.99 mJ/act` en certificación `HIL` a `500 Hz`, esclusa de reproducción `HierFormJepa` en `Q16.16` y `LSP` en tiempo de edición por debajo de `16 ms`), emparejado con `400 / 400` vectores flotantes `canon_json` de `cleanroom/spec v1`, `JouleDB v0.36.0` (`CAS` de `35` formatos, `DenseBranch` `1.52 s` en `TPC-H SF = 10` / `479.1 ms` en `SF = 1`, `20.9k TPS` en `OLTP`, `116` herramientas `MCP`) y `Commons Scholar v86` (`v0.60.0`, `13` `SDK` `v0.60.0`, `398 / 398` `CDP`).

<div id="42-empirical-payoff-of-theorem-19-joulebit-lut6-on-real-ornith-10-9b-slices-waios-h28" class="anchor-alias" aria-hidden="true"></div>

### 4.2 Beneficio empírico de `Theorem 19` (`JouleBit-LUT6`) sobre porciones reales de `ornith-1.0-9B` (`waiOS-H28`)

Para verificar que la aritmética extraída con cero axiomas y comprobada en `6` núcleos se traduce en ahorros reales de energía en silicio, y para informar con franqueza dónde el truncamiento extremo sub-bit de Walsh choca contra los límites de matrices aleatorias, evaluamos la losa sin multiplicación de `6` columnas `JouleBit-LUT6` (`compiled_agency.rs`) sobre un operador localizado multicabeza (`kurtosis = 211.41`) y cuatro proyecciones reales de pesos de la Capa 0 de `ornith-1.0-9B` (`256 × 1024`) a través de **`Apple M3 Ultra` (`XNU AMU`), `AMD Zen 5` (`Linux RAPL`) y `NVIDIA Jetson Thor` (`TI INA238`)** (`Measured`, con idéntico `BLAKE3 = 7af8ecc1fc587af67db1a575519cc8869f1b760ad4f5d5d7f102f2d42f62b4ce`):

| Proyección (`256 × 1024`) | Curtosis de pesos | `SNR` de `MultiRing` (`~2.2 BPW`) | Walsh `LittleBit-2` (`0.476 BPW`) | Latencia en `Zen 5`: planos de bits $\to$ `LUT6` | Aceleración `LUT6` (`M3U` / `Zen5` / `Thor`) | `reported_j` de `RAPL` en `Zen 5` (`Dense BF16` $\to$ `LUT6`) |
|---|---|---|---|---|---|---|
| `canonical_localized_multihead` | `211.41` | `16.02 dB` (`4.251 BPW`) | **`49.34 dB`** (`+9.12 dB` Walsh) | `72.71` $\to$ **`29.38 µs`** | `2.33×` / **`2.47×`** / `2.23×` | `3,921` $\to$ **`897 µJ/op` (reducción de `4.37×`)** |
| `ornith_9b.in_proj_qkv` | `3.45` | **`10.11 dB`** (`2.197 BPW`) | `1.48 dB` *(toca suelo de rango `MP`)* | `69.03` $\to$ **`29.48 µs`** | `2.15×` / **`2.34×`** / `2.05×` | `2,755` $\to$ **`665 µJ/op` (reducción de `4.14×`)** |
| `ornith_9b.out_proj` | `5.29` | **`10.97 dB`** (`2.517 BPW`) | `1.28 dB` *(toca suelo de rango `MP`)* | `69.34` $\to$ **`29.41 µs`** | `2.31×` / **`2.36×`** / `2.07×` | `2,746` $\to$ **`773 µJ/op` (reducción de `3.55×`)** |
| `ornith_9b.mlp.gate_proj` | `3.56` | **`10.21 dB`** (`2.187 BPW`) | `1.18 dB` *(toca suelo de rango `MP`)* | `69.49` $\to$ **`29.44 µs`** | `2.26×` / **`2.36×`** / `2.07×` | `2,720` $\to$ **`760 µJ/op` (reducción de `3.58×`)** |
| `ornith_9b.mlp.down_proj` | `3.20` | **`10.21 dB`** (`2.239 BPW`) | `1.18 dB` *(toca suelo de rango `MP`)* | `68.87` $\to$ **`29.42 µs`** | `2.24×` / **`2.34×`** / `2.05×` | `2,803` $\to$ **`662 µJ/op` (reducción de `4.23×`)** |

Obsérvese la franca lección empírica de la columna 4: la codificación espectral ultradispersa de Walsh `LittleBit-2` de `0.119-0.476 BPW` sobresale en cabezas localizadas de alta curtosis (`49.34 dB` con `kurtosis = 211.41`), pero colapsa hasta `1.18-1.48 dB` en pesos preentrenados densos de `9B` de baja curtosis (`3.20-5.29`) cuyo espectro singular sigue la distribución volumétrica de Marchenko-Pastur (`MP`), mientras que `MultiRing` de `~2.2 BPW` + `JouleBit-LUT6` preserva `10.11-10.97 dB` al tiempo que reduce el `reported_j` de `RAPL` en `Zen 5` entre **`3.55×-4.23×`** sobre porciones reales de `9B`.

<div id="43-reproducible-single-command-six-kernel-verification-protocol" class="anchor-alias" aria-hidden="true"></div>

### 4.3 Protocolo reproducible en un solo comando de verificación en seis núcleos

Para garantizar que auditores externos puedan reproducir tanto la comprobación de cero axiomas de `Charon`/`Aeneas` como los seis núcleos independientes de prueba de `Lean 4.36.0` sin ensamblaje manual de entornos, `scripts/verify_waios_lean_and_aeneas.py` ejecuta cuatro etapas deterministas y emite un libro mayor JSON sellado criptográficamente (`results/h27_lean4_six_kernel_and_aeneas_proof.json`):

```sh
  # 1. Verify exact SHA-256 of Aeneas-extracted Lean module & assert 0 external `axiom` lines:
shasum -a 256 proofs/WaiosRingsVerify_Aeneas.lean
  # -> ee3c1d522d467b16ce8bd1666fafe411b2fb7f24d7075870010641038f7665c2 (0 external axioms)

  # 2. Clean-build all WaiosProofs modules under Lean v4.36.0 & audit `#print axioms`:
cd proofs && lake build WaiosProofs

  # 3. Replay all 58,649+ declarations across all 6 independent paranoid proof kernels:
python3 scripts/verify_waios_lean_and_aeneas.py --out results/h27_lean4_six_kernel_and_aeneas_proof.json

  # 4. Run 3-host JouleBit-LUT6 & real ornith-1.0-9B JpCT hardware benchmark:
cargo run --release -p waios-rings --example h28_real_9b_jpct_and_deterministic_null_bench
```

---

<div id="5-role-in-gate-first-spec--impl-software-factories-automation-pipelines" class="anchor-alias" aria-hidden="true"></div>

## 5. Función en las fábricas de software `Spec ⊥ Impl` orientadas por compuertas (`/automation-pipelines/`)

En [*Pipelines for Computer Automation of Software Development and Maintenance*](/papers/software-automation-pipelines/) ([`/automation-pipelines/`](/automation-pipelines/)) [1], el estudio de las tuberías de autoformalización del tipo "LLM como formalizador" puso de manifiesto un sutil talón de Aquiles: aunque el núcleo de un asistente de pruebas bloquea las alucinaciones en las *demostraciones* (corrección de `Impl`), un modelo neuronal sin restricciones que traduzca requisitos a `Lean 4` aún puede emitir *especificaciones vacuas* (`false -> P`, ramas de casos límite omitidas o modelos idealizados en `Int` divorciados de los tipos máquina de `Rust`).

Combinar los cuatro mecanismos establecidos en este artículo cierra ese resquicio de autoformalización dentro de fábricas desatendidas de software:

$$
\text{Admit}(P_{\text{Rust}}, \Phi_{\text{Spec}}, W_{\text{Boundary}}) \iff \begin{cases}
\text{1. } \operatorname{Aeneas}(\operatorname{Charon}(P_{\text{Rust}})) = P_{\text{Lean}} \quad (\text{`0` external axioms}), \\
\text{2. } \forall k \in \{1..6\},\; \operatorname{Kernel}_k \vdash (P_{\text{Lean}} \models \Phi_{\text{Spec}}) \quad (\text{`0` choice / `ofReduceBool`}), \\
\text{3. } \forall k \in \{1..6\},\; \operatorname{Kernel}_k \vdash \neg\Phi_{\text{Spec}}(W_{\text{Boundary}}) \quad (\text{non-vacuous `+1` witness}), \\
\text{4. } \operatorname{MutantKill}(P_{\text{Rust}}, \text{Tests}_{\perp}) = 100.0\% \quad (\text{`Spec` $\perp$ `Impl` AST gate}).
\end{cases}
$$

| Modo de fallo de verificación en programación autónoma | Cómo fracasan las pilas ingenuas `LLM` + pruebas unitarias o `LLM` + un solo demostrador | Cómo lo cierra `Charon`/`Aeneas` + Testigos Emparejados + Reproducción en `6` Núcleos |
|---|---|---|
| **1 · Manipulación con pruebas débiles en contexto compartido** | `199 / 200` (`99.50%`) mutantes defectuosos de `AST` superan pruebas ingenuas autoescritas (`Kit #8` Brazo A [1]) | Compuerta `Spec ⊥ Impl` con aislamiento de contexto y `100%` de eliminación de mutantes de `AST` (`0 / 200` y `0 / 800` fugas) |
| **2 · El modelo manual en `Lean` deriva respecto del código `Rust`** | El modelo en `Lean` usa `Nat`/`Int.emod` no acotados; `Rust` entra en pánico o corrompe restos negativos con `%` | `Charon` + `Aeneas` extrae el `MIR` real de `Rust` `#![no_std]` (`%` y conversiones en `Std.I32`/`I64`/`U8`) con `0` axiomas |
| **3 · El teorema autoformalizado en `Lean` es vacuamente cierto** | Hipótesis contradictorias (`h : x < 0 ∧ x > 5`) demuestran cualquier cosa (`0` `sorry`) | Demostración positiva obligatoria de seguridad emparejada con testigo constructivo de fallo a `+1` paso (`16,777,217`; `1,890,071,541`; `9` tomas) |
| **4 · Evasión mediante `native_decide` o defecto de un único núcleo** | `Lean.ofReduceBool` confía en el compilador `C`; un único verificador sufre un error de reducción | `6 / 6` núcleos independientes (`Lean paranoid`, `lean4lean`, `nanoda`, `con-leche`, `con-ron`, `Lean default`) prohíben `sorryAx` y `ofReduceBool` |

En toda la base de código de Open Interface Engineering, esta disciplina multinúcleo gobierna hoy **`5,393` constantes de teoremas de `RCE`**, **`226` teoremas de `lut-adapt`**, **`12` núcleos y teoremas `MDL` `OpenIE.BasisOptimality` con cero axiomas en `Lean 4.36.0` de `UCB v1.2.0`** (más `2` arneses `Kani` de `ucb-fabric`) y **`189` teoremas de `WaiosProofs` (`115` de Quad-Stack + `20` de Liquid Silicon + `54` centrales y de plataforma, más `6 / 6` arneses simbólicos de `MIR` en Rust con `Kani 0.68.0` / `CBMC 6.11.0` y equivalencia `QF_BV` en `.wasm` sobre $2^{64}$ estados)**, demostrando que la verificación fundacional, sin axioma de elección y en seis núcleos resulta práctica a escala multirrepositorio.

---

<div id="6-falsification-criteria-and-open-engineering-boundaries" class="anchor-alias" aria-hidden="true"></div>

## 6. Criterios de falsación y fronteras abiertas de ingeniería

Cada afirmación sobre extracción formal y verificación multinúcleo de este estudio se empareja con una condición explícita de refutación (`EXT-F1` a `EXT-F5`) y una declaración honesta de las fronteras residuales de confianza:

| ID de falsador | Afirmación sometida a prueba | Condición concreta de refutación | Estado empírico actual y frontera abierta |
|---|---|---|---|
| **`EXT-F1`** · *Fidelidad de traducción de `Charon` + `Aeneas`* | `WaiosRingsVerify_Aeneas.lean` (`0` axiomas externos) captura fielmente la semántica de `crates/waios-rings-verify/src/lib.rs` | Un defecto en el descenso `MIR -> LLBC` de `Charon` o en el modelo entero `Std` de `Aeneas` produce una definición en `Lean` que diverge de la ejecución compilada con `rustc` ante cualquier entrada concreta | Contrastado mediante pruebas diferenciales aleatorias de propiedades entre el código Rust nativo compilado y la evaluación en `Lean` sobre entradas de frontera; `Charon`/`Aeneas` en sí mismo aún no está autoverificado en `Lean` (objetivo activo de investigación aguas arriba [8]) |
| **`EXT-F2`** · *Brecha del motor trasero `MIR` a código máquina (`LLVM`)* | Demostrar las definiciones en `Lean` extraídas desde `MIR` elimina errores de código fuente y modelo, pero el motor trasero `LLVM` de `rustc` aún desciende `MIR` a instrucciones máquina | Un pase de optimización de `LLVM` compila defectuosamente el `MIR` seguro de Rust `#![no_std]` en código máquina defectuoso para `x86_64`/`ARM64`/`RV64` | Mitigado mediante la ejecución diferencial `BLAKE3` en `11` `ISA` ([`/papers/isa-agnostic-computing/`](/papers/isa-agnostic-computing/)), la equivalencia formal exhaustiva `.wasm` `QF_BV` Miter `AIG` + `CDCL` `SAT` sobre $2^{64}$ estados y la compilación directa de `RCE` con cero `LLVM` (`4` `ISA`); la validación completa de traducción a nivel binario (al estilo `AsmRefine` de `seL4` [11]) para `rustc` permanece abierta |
| **`EXT-F3`** · *Alcance de la extracción con `Aeneas`, `ucb-hourglass` y `ucb-fabric` en todo el espacio de trabajo* | `7` funciones centrales de anillos, empaquetamiento y compuertas (`WaiosRingsVerify_Aeneas.lean`), `6 / 6` núcleos `#![no_std]` de `ucb-hourglass v1.0.0` (`@ ca77ed8`) y `6 / 6` teoremas `OpenIE.BasisOptimality` de `ucb-fabric v1.2.0` (`@ 478b769`) se verifican mecánicamente en `Lean 4.36.0` con cero axiomas (junto con `6 / 6` arneses simbólicos `MIR` de Liquid Silicon en `Kani 0.68.0` / `CBMC 6.11.0`), mientras que máquinas de estados mayores de sistemas `seL4` / `WGSL` / `RTL` (`189` teoremas de `WaiosProofs`: `115` de Quad-Stack + `20` de Liquid Silicon + `54` centrales y de plataforma) utilizan modelos relacionales en `Lean` emparejados con pruebas de conformidad en `Rust` | Afirmar que el `100%` de las líneas en sombreadores `WGSL` de GPU, adaptadores `C` de Microkit y redes asíncronas se extraen hoy con `Aeneas` | Acotado explícitamente: `Charon`/`Aeneas`, `ucb-hourglass`, `ucb-fabric` y `Kani 0.68.0` cubren Rust seguro puro `#![no_std]` (`0` `axiom`, `0` `sorry`); los sombreadores de cómputo `WGSL` (`80 / 80` vectores `W-GRP-1..3` + `liquid_butterfly.wgsl`), `Verilog-2005` / `GDSII + OpenRCX SPEF` post-trazado de chip completo con `46,918` `MOSFET` en `SkyWater 130nm` (`256 / 256` terminales `SPICE` `ngspice 47` `KLU` + `SMT` $2^{32}$ + `eqy`), `.wasm` ($2^{64}$ `QF_BV`) y los adaptadores `C` de Microkit se verifican mediante sincronía exacta `BLAKE3` de `0` bits en `14` objetivos / `HIL` + predicados cápsula en `Lean` |
| **`EXT-F4`** · *Superficie frontal compartida en los seis núcleos* | Reproducir los grafos exportados `.olean` / de declaraciones en `6` núcleos independientes elimina errores de comprobador de tipos y reductor en un único núcleo | Un defecto en la serialización de exportación `.olean` antes de que los `6` verificadores lean el entorno omite o altera el enunciado de un teorema | Mitigado al inspeccionar directamente las firmas legibles de teoremas en `WaiosProofs/*.lean` junto con el analizador independiente de texto/exportación de `nanoda` y bloqueos de manifiesto `SHA-256` |
| **`EXT-F5`** · *Techo espectral sub-bit de Marchenko-Pastur* | `JouleBit-LUT6` acelera losas binarias de `6` columnas entre `2.05×-2.47×`, mientras que la codificación de Walsh de `0.12-0.48 BPW` solo triunfa en operadores estructurados o de alta curtosis | Aplicar directamente el truncamiento de Walsh `LittleBit-2` de `0.119 BPW` a matrices `MLP` preentrenadas densas con `kurtosis ~ 3.2` sin entrenamiento `MultiRing` / `Block64-QAT` degrada la `SNR` a `< 1.5 dB` | Documentado con franqueza en la Tabla 4.2 (`1.18-1.48 dB` en `ornith-1.0-9B` frente a `10.11-10.97 dB` con `MultiRing`); el despliegue por debajo de `0.5 BPW` requiere entrenamiento `Block64-QAT` o bóvedas cristalizadas de habilidades en `R0` [10] |

---

<div id="references" class="anchor-alias" aria-hidden="true"></div>

## Referencias

<ol data-refs>
<li>Open Interface Engineering, "Pipelines for Computer Automation of Software Development and Maintenance (`Kit #8` `Spec ⊥ Impl` Mutant Gate & 5,393 Six-Kernel Lean Constants)," 2026. <a href="/papers/software-automation-pipelines/">/papers/software-automation-pipelines/</a></li>
<li>M. Carneiro, "Lean4Lean: Towards a verified typechecker for Lean, in Lean," 2024. arXiv:2403.14064. https://arxiv.org/abs/2403.14064</li>
<li>Nanoda Project and independent Lean 4 external kernel verifiers (`nanoda_lib`, `con-leche`, and `con-ron` standalone declaration-graph typecheckers barring `sorryAx` and compiler reflection), 2023-2026. https://github.com/ammkrn/nanoda_lib</li>
<li>A. VanHattum, D. Schwartz-Narbonne, N. Chong, and A. Sampson, "Verifying dynamic trait objects in Rust (`Kani` Rust Verifier)," in <i>44th International Conference on Software Engineering: Software Engineering in Practice (ICSE-SEIP)</i>, pp. 321-330, 2022. https://model-checking.github.io/kani/</li>
<li>A. Lattuada, T. Hance, C. Cho, M. Brun, I. Subasinghe, Y. Zhou, J. Howell, B. Parno, and C. Hawblitzel, "Verus: Verifying Rust programs using linear ghost types," <i>Proceedings of the ACM on Programming Languages</i> 7(OOPSLA1), Article 85, 2023. doi:10.1145/3586037</li>
<li>X. Denis, J.-H. Jourdan, and C. Marché, "Creusot: A foundry for the deductive verification of Rust programs," in <i>24th International Conference on Formal Engineering Methods (ICFEM)</i>, pp. 90-105, 2022.</li>
<li>D. Merigoux, N. Kulatova, and K. Bhargavan, "Hacspec / hax: Succinct, executable, verifiable specifications for high-assurance Rust cryptography," Inria &amp; Cryspen technical reports, 2021-2025. https://hacspec.org</li>
<li>S. Ho and J. Protzenko, "Aeneas: Rust verification by functional translation (with the Charon MIR-to-LLBC extractor)," <i>Proceedings of the ACM on Programming Languages</i> 6(ICFP), Article 116, pp. 711-741, 2022. doi:10.1145/3547647</li>
<li>Open Interface Engineering, "Horizons waiOS-H27 &amp; waiOS-H28: Six-Kernel Choice-Free Lean 4.36.0 Suite, Zero-Axiom Charon/Aeneas Extraction, and JouleBit-LUT6 Real ornith-1.0-9B Evaluation," commit <code>59e855a</code>, 2026. <a href="/data/">/data/</a></li>
<li>Open Interface Engineering, "Downward LUT6 Compilation in a Mixture of Limits Cascade (`226` Six-Kernel Lean 4.36.0 Theorems &amp; `1,592` Four-Repo Declarations at `ac0346b`)," <code>openIE-dev/lut-adapt-ai</code>, 2026. <a href="/papers/lut-adapt/">/papers/lut-adapt/</a></li>
<li>T. Sewell, M. Myreen, and G. Klein, "Translation validation for a verified OS kernel," in <i>Proceedings of the 34th ACM SIGPLAN Conference on Programming Language Design and Implementation (PLDI)</i>, pp. 471-482, 2013. doi:10.1145/2491956.2462183</li>
</ol>
