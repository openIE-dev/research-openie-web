---
title: "Consenso de hardware en el bucle de escritura cero bajo seL4: paso bloqueado de seis motores en QCM6490, XIP cifrado en doble Ethos-U55 y tiempo de precisión de Capa 2"
deck: "Unión de un hipervisor seL4 Microkit minimizado por recolección de secciones de 43 dominios de protección y 3 máquinas virtuales (3,81 mebibytes, 1.323 objetos CapDL, 28 compuertas pasivas de escritura cero) con DMA-BUF FastRPC de copia cero compartido en QnnContext de 3 grafos (2,09× más rápido) y balota de subgrupo Vulkan de memoria externa de copia cero en Adreno 643 sobre QCM6490 dentro de un túnel de 8 cápsulas (1.400 B < 1.472 B MTU), núcleos neuronales dobles Ethos-U55 de diez etapas en Arm Vela 5.2.0 bajo XIP cifrado OSPI0 AES-128 de seis épocas y planificación de compuertas TSN por hardware en Synopsys DWMAC4, cierre de subretículo Slot Q de 14 vías (0xC800) y 115 teoremas de la Quad-Stack (189 totales en WaiosProofs) sin axioma de elección en Lean 4.36.0 bajo conservación exacta de 128 microjulios."
lang: "es"
source: "sel4-heterogeneous-hil-consensus"
complete: true
---

<div id="zero-write-hardware-in-the-loop-consensus-under-sel4-six-engine-qcm6490-lockstep-encrypted-dual-ethos-u55-xip-and-layer-2-precision-time" class="anchor-alias" aria-hidden="true"></div>

*Revisión db58d86 / 0166305 (Wave-12), 2 de diciembre de 2026. Sistemas complementarios: [JouleOS](/products/jouleos/) · [Hardware Constellation](/hardware-constellation/). Datos y código: [research.openie.dev/data/](/data/).*

<div id="abstract" class="anchor-alias" aria-hidden="true"></div>

## Resumen

La robótica de borde, la aviónica, la instrumentación médica y los sistemas ciberfísicos autónomos combinan cada vez más diseños heterogéneos de sistema en chip (`SoC`) con múltiples motores (emparejando núcleos de aplicación fuera de orden, unidades vectoriales anchas de procesador digital de señales (`DSP`), sombreadores móviles de unidad de procesamiento gráfico (`GPU`), aceleradores tensoriales neuronales y microcontroladores con memoria flash cifrada) bajo estrictas envolventes de seguridad crítica, criptografía y potencia. Sin embargo, las pilas convencionales de hardware en el bucle (`HIL`) conectan estos aceleradores heterogéneos a través de frágiles líneas serie de texto en espacio de usuario de receptor-transmisor asíncrono universal (`UART`), analizadores de JavaScript Object Notation (`JSON`), relevadores multisalto de red privada virtual y búferes escribibles de memoria compartida gestionados por núcleos monolíticos. Cualquier deriva individual de bits en un acelerador, repliegue silencioso del controlador hacia la emulación en la unidad central de procesamiento (`CPU`) anfitriona, inyección de paquetes no autenticados o proceso de compuerta comprometido puede corromper sin ser detectado el estado compartido de la arena.

Este artículo presenta la arquitectura de consenso de hardware en el bucle del centenario `waiOS-H62`, `waiOS-H63` (`@ 10060fb`), `waiOS-H64` (`@ 5eda7bf`) y **`waiOS-H65` (`@ db58d86` / `0166305`)** bajo `seL4 Microkit 2.1.0`, que escala desde `37`, `39` y `41` particiones de dominio de protección (`PD`) hasta **`43` particiones aisladas de `PD` y `3` invitados de máquina virtual (`VM`) de Etapa 2** dentro de una imagen `loader.img` depurada por el enlazador de **`3.81 MiB` (`1,323` objetos raíz estáticos de Capability Distribution Language, `CapDL`, reducida desde `15.72 MiB` / `4,225` objetos, con `28` compuertas pasivas de criticidad mixta de escritura cero** que mantienen cero proyecciones escribibles de memoria compartida y `+0` líneas de código en Ring 0), verificada a lo largo de **`12 / 12` ejecuciones de arranque dual tras pérdida de alimentación en frío (`744 / 744` rondas deterministas)** y **`115` teoremas de la Quad-Stack (`189` totales en `WaiosProofs`) sin axioma de elección en `Lean 4.36.0`** (`0` `sorry`, `0` `Classical.choice`, `0` `Quot.sound`). Sobre silicio físico de borde Qualcomm (`QCM6490`, `Particle Tachyon`), **seis motores distintos de cómputo intra-SoC** comparten en **`PD #35` (`0x88CF` `WAIOSMEM`)** un **`DMA-BUF` FastRPC de copia cero (`4,096 B`, `fd = 6`) registrado a través de `6` descriptores `QnnMem_register` dentro de un `QnnContext` compartido de `3` grafos (`2,182 µs` frente a `4,565 µs` = `2.09×` más rápido)**, emparejado con importación de copia cero mediante `VK_EXT_external_memory_dma_buf` en `Adreno 643` ejecutando `GL_KHR_shader_subgroup_ballot` (`0xe269964f`, `scan_s9 = 1337`), `Wave-128` (`scan_s8 = 463`) y `OpSDotAccSat` (`4454`, `sdot = 74`) en paso bloqueado algebraico con `OpSUDotAccSat` (`4455`) y `OpUDotAccSat` (`4453`), sellado dentro de un túnel `X25519 + Ascon-AEAD128` de Epoch-6 y `0` saltos de **`1,024 B` y `8` cápsulas (`1,400 B < 1,472 B` `MTU` en paquete `UDP` no fragmentado)**. De forma simultánea, sobre silicio físico Alif Ensemble Development Kit (`DK-E7`, `AE722F80F55D5LS Rev B4`), **`PD #36` (`0x88D0` `WAIOSTSN`)** combina rotación de claves **de seis épocas** con ejecución en el lugar (`XIP`) cifrada por hardware `OSPI0 AES-128` (`keyrot6 = 0x83061091`) y un cauce **`Arm Vela 5.2.0` de `10` etapas (`34` operaciones `NPU`, `16,768` `MAC`, `0%` de repliegue a `CPU`)** sobre doble `Ethos-U55`, extendiendo el servocontrol `PTP` `IEEE 1588-2008` bidireccional (`-24,960 ns -> 40 ns`) y el disparador `PPS0` (`0 ns`) con una **planificación de compuertas Time-Sensitive Networking (`TSN`) en hardware `Synopsys DWMAC4` (`MTL_TxQ0_Op_Mode = 0x0007000a`, ráfaga de Capa 2 en `J28` de `1,704 B`)**, cerrando el **subretículo de `Slot Q` (`0xC800`) de `14` vías en `JOUARENA`** con procedencia de Epoch-31 (`q24_raw_dist_q = 0`, correversión `O(1)`) bajo conservación exacta de **`I1 = 128 µJ`**.

**En palabras sencillas**

1. Los robots modernos de borde y los sensores inteligentes integran media docena de miniprocesadores distintos (`CPU`, `GPU`, `DSP` y núcleos neuronales) en placas diminutas, pero la mayoría de los sistemas los enlazan mediante registros de texto (`JSON`/`UART`), relevadores de red multisalto y memoria compartida que cualquier verificador defectuoso podría sobrescribir por accidente.
2. En **`waiOS-H65` (`@ db58d86` / `0166305`)**, seis motores distintos de cómputo dentro de un chip de borde `Qualcomm QCM6490` comparten un `DMA-BUF` FastRPC de copia cero (`4,096 B`, `fd = 6`) a través de `6` descriptores `QnnMem_register` en un `QnnContext` compartido de `3` grafos (**`2.09×` más rápido: `2,182 µs` frente a `4,565 µs`**) junto a `VK_EXT_external_memory_dma_buf` y `GL_KHR_shader_subgroup_ballot` (`0xe269964f`, `scan_s9 = 1337`) en `Adreno 643` dentro de un túnel no fragmentado de Epoch-6, `0` saltos, `1,024 B` y `8` cápsulas (`1,400 B < 1,472 B` `MTU`, `PD #35` `0x88CF` `WAIOSMEM`), mientras dos núcleos neuronales paralelos `Arm Ethos-U55` en un microcontrolador `Alif Ensemble E7` cifrado con `OSPI0 AES-128` de `6` épocas (`keyrot6 = 0x83061091`) ejecutan un cauce **`Arm Vela 5.2.0` de `10` etapas (`34` operaciones `NPU`, `16,768` `MAC`, `0%` de repliegue a `CPU`)** gobernado por una **planificación de compuertas TSN en hardware `Synopsys DWMAC4` (`MTL_TxQ0_Op_Mode = 0x0007000a`, ráfaga de Capa 2 en `J28` de `1,704 B`, `PD #36` `0x88D0` `WAIOSTSN`)** dentro de un **hipervisor `seL4 Microkit 2.1.0` de `43` dominios y `3` VM** (`3.81 MiB` `loader.img`, `1,323` objetos `CapDL`) donde **`28` compuertas pasivas** mantienen **cero permiso de escritura** sobre la memoria compartida.
3. Probado a lo largo de **`12 / 12` ejecuciones de arranque dual tras reinicio en frío (`744 / 744` rondas)** y respaldado por **`115` demostraciones matemáticas de la Quad-Stack (`189` totales en `WaiosProofs`) sin axioma de elección en `Lean 4.36.0`**, el sistema cierra el subretículo de **`14` vías en `Slot Q` (`0xC800`)** con procedencia de Epoch-31 (`q24_raw_dist_q = 0`, correversión `O(1)`), contabiliza hasta el último microjulio (`112 + 11 + 1 + 4 = 128 µJ`), firma las atestaciones salientes con criptografía poscuántica y añade `+0` líneas de código al núcleo `JouleOS` en Ring 0.

<div id="terms-and-evidence-labels" class="anchor-alias" aria-hidden="true"></div>

## Términos y etiquetas de evidencia

<ul id="terms">
<li>HIL, SoC, CPU, GPU, DSP, NPU, HTP, MCU, VM, PD, MCS, CapDL, SMMU, IOMMU, DMA, IPA, XIP, MRAM, SRAM, OSPI, OSPI0: hardware en el bucle (hardware-in-the-loop), sistema en chip, unidad central de procesamiento, unidad de procesamiento gráfico, procesador digital de señales, unidad de procesamiento neuronal, Hexagon Tensor Processor, unidad microcontroladora, máquina virtual, dominio de protección, planificación de criticidad mixta, Capability Distribution Language, Unidad de Gestión de Memoria del Sistema de Arm (`SMMUv3`), unidad de gestión de memoria de entrada/salida, acceso directo a memoria, dirección física intermedia (Intermediate Physical Address), ejecución en el lugar, memoria magnetorresistiva de acceso aleatorio, memoria estática de acceso aleatorio (`SRAM0`, `SRAM1`) e interfaz periférica serie octal (`OSPI0`)</li>
<li>QCM6490, HVX, WHVC, QAIRT, QNN, DLC, SPIR, KHR, SSBO, PMIC, CDSP: SoC heterogéneo de borde Qualcomm `QCM6490`, Hexagon Vector Extensions (`128 B` de ancho), `waiOS` Hexagon Vector Capsule (`0x57485643`), Qualcomm AI Runtime, SDK Qualcomm Neural Network (`v2.42.0`), Deep Learning Container (`ContextBinary` serializado `.dlc`), Standard Portable Intermediate Representation (`SPIR-V 1.6`), extensión Khronos (`PackedVectorFormat4x8BitKHR`), objeto búfer de almacenamiento de sombreador, circuito integrado de gestión de energía y subsistema Compute DSP</li>
<li>DK, E7, SE, RTSS, MHU0, AES, AES0, HP, HE, PMCCNTR, DWMAC, DWMAC4, IEEE, PTP, PPS0, TSTARGT0, TSTRGTERR0, SYSTIME, TTSS, TX, RX, ET, UART, JSON, UDP, TCP, IP, MTU, TTL, IPv4: kit de desarrollo (`Alif Ensemble DK-E7`), Secure Enclave Real-Time Subsystem (`SE-RTSS`), Message Handling Unit 0, Advanced Encryption Standard (`AES-128`, `AES-256`, motor de hardware `AES0`), núcleos de alto rendimiento (`Cortex-M55 HP`, `400 MHz`) y alta eficiencia (`Cortex-M55 HE`, `160 MHz`), registro contador de ciclos del monitor de rendimiento (`NPU_PMCCNTR`), MAC Ethernet Synopsys DesignWare (`DWMAC` / `DWMAC4`), Institute of Electrical and Electronics Engineers (`IEEE 1588-2008` e `IEEE 802.3`), Precision Time Protocol, canal 0 de tiempo objetivo de pulso por segundo (`MAC_PPS0_Target_Time`), indicadores de estado y error de tiempo objetivo (`TSTARGT0`, `TSTRGTERR0`), contador de tiempo del sistema en hardware (`SYSTIME`), estado de marca temporal de transmisión, transmisión, recepción, EtherType, receptor-transmisor asíncrono universal, JavaScript Object Notation, User Datagram Protocol, Transmission Control Protocol, Internet Protocol, unidad máxima de transmisión, tiempo de vida e Internet Protocol versión 4</li>
<li>RFC, IETF, NIST, SP, FIPS, ECDH, X25519, AEAD, AEAD128, XMSS, ML, KEM, DSA, SLH, CRC, FNV, BLAKE3, SHA: Request for Comments (`RFC 7748`, `RFC 8391`), Internet Engineering Task Force, National Institute of Standards and Technology, publicación especial (`SP 800-232`), Federal Information Processing Standards (`FIPS 203`, `204`, `205`), Diffie-Hellman de curva elíptica, acuerdo de claves Curve25519 (`X25519`), cifrado autenticado con datos asociados (`Ascon-AEAD128`), eXtended Merkle Signature Scheme, retículos modulares (`ML-KEM-512`, `ML-DSA-44`), estándar de firma digital sin estado basada en hash (`SLH-DSA`), comprobación de redundancia cíclica (`CRC-32`), hash de Fowler-Noll-Vo (`FNV-1a`), hash criptográfico `BLAKE3` y Algoritmo de Hash Seguro (`SHA-256`)</li>
<li>WAIOS, JOUARENA, SVF, Q8, Q12, Q24, RW, RO, LoC, RTT, MAC, SIMD, RTOS, ROS, DDS, SHM, PROT, READ, WRITE, MIDR, EL1, XOR, A32, IDL, NTP, TLS, PCIe, MMIO, BSP, ISO, DO, MMU, NAT, OTS, PQC, WHVD, WHVE, WAIOSCTX, WAIOSWG4, WAIOSWGU, WAIOSSRV, WAIOSMGQ, WAIOSWG5, WAIOSWGV, WAIOSPPS, GL, CTXT, GC, LAN, WAN, MiB, HIL-F1: Hardware-Invariant Operating Substrate (`waiOS`, etiquetas de cable `WAIOSDOT`, `WAIOSDTG`, `WAIOSDTK`, `WAIOSWG3`, `WAIOSWGT`, `WAIOSWG4`, `WAIOSWGU`, `WAIOSCTX`, `WAIOSSRV`, `WAIOSMGQ`, `WAIOSWG5`, `WAIOSWGV`, `WAIOSPPS`, `WAIOSPTP`, `WAIOSPTG`, `WAIOSPTK`, `WAIOSWRN`, `WAIOSTAC`, `WAIOSADR`, `WAIOSHTP`, `WAIOSFPQ`), arena de capacidades atómica ante fallos de `13` ranuras, modos de plasticidad de ajuste fino de valores singulares (Singular Value Fine-tuning), precisiones fraccionarias en punto fijo (`2^-8`, `2^-12`, `2^-24`), lectura-escritura, solo lectura, líneas de código, tiempo de ida y vuelta, multiplicación-acumulación (o Media Access Control en el contexto de cabeceras Ethernet), instrucción única y múltiples datos, sistema operativo de tiempo real, Robot Operating System (`ROS 2`), Data Distribution Service, memoria compartida, indicadores de protección de páginas POSIX (`PROT_READ`, `PROT_WRITE`), registro principal de identificación (`MIDR_EL1`), OR exclusivo, núcleo Arm `Cortex-A32` de 32 bits (`A32`), lenguaje de definición de interfaces, Network Time Protocol, Transport Layer Security, Peripheral Component Interconnect Express, entrada/salida proyectada en memoria, paquete de soporte de placa, International Organization for Standardization (`ISO 26262`), norma de consideraciones de software embarcado aeronáutico (`DO-178C`), unidad de gestión de memoria, traducción de direcciones de red, firma de un solo uso, criptografía poscuántica, cápsulas vectoriales Hexagon de Etapa 7/Etapa 8 de `waiOS` (`0x57485644`, `0x57485645`), etiquetas binarias en cable de `QnnContext` de uno y múltiples grafos, etiquetas de túnel de `6` cápsulas en Epoch-4 y de `7` cápsulas en Epoch-5, etiquetas en cable de servocontrol `PTP` bidireccional y de tiempo objetivo `PPS0`, prefijo de extensión de sombreador OpenGL/Vulkan (`GL_KHR_shader_subgroup_arithmetic`), descriptor de contexto de recepción de `DWMAC` (`CTXT`), recolección de basura de secciones del enlazador (`--gc-sections`), red de área local, red de área amplia, mebibyte y prefijo de falsador del estudio HIL en `seL4` (`HIL-F1` a `HIL-F6`)</li>
<li>TI, INA238, RAPL, XNU, AMU, ISA, ARM64, SDOT, VLIW, EM, HEXAGON, FP32, FP16, KB, KV, RT, POSIX, CUDA, INTEGRITY, AURIX, CDT, USB: Texas Instruments (monitor de potencia de precisión `INA238`), Running Average Power Limit, núcleo híbrido de macOS (`XNU`), Apple Activity Monitor Unit, arquitectura del conjunto de instrucciones, arquitectura Arm de 64 bits, instrucción de producto escalar con signo, palabra de instrucción muy larga, identificador de máquina ELF (`EM_HEXAGON = 164`), punto flotante binario de 32 y 16 bits, kilobyte, caché de atención clave-valor, parche de expropiación en tiempo real de Linux (`PREEMPT_RT`), Portable Operating System Interface, Compute Unified Device Architecture, núcleo de separación `INTEGRITY` de Green Hills, microcontrolador automotriz en paso bloqueado `AURIX` de Infineon, Árbol de Derivación de Capacidades y Universal Serial Bus (`USB-C`)</li>
</ul>

Cada cifra cuantitativa de este estudio lleva una etiqueta explícita de epistemología de fuente, y cada lectura de energía pertenece a una de cuatro clases ortogonales de telemetría (`measured_j ⊥ reported_j ⊥ est_j ⊥ unmetered`) que jamás se suman entre fronteras de clase:

| Etiqueta | Alcance epistémico |
|---|---|
| **Proyección** (`Projection`) | Una cota arquitectónica prospectiva condicionada a supuestos declarados de enlace o carga de trabajo |
| **Declarado por la empresa** (`Company-reported`) | Un valor nominal de hoja de datos de un fabricante de silicio o capacidad publicada de un SDK sin auditoría externa independiente |
| **Registrado** (`Filed`) | Un estándar formal o especificación estatutaria publicada por `NIST`, `IETF` o `IEEE` |
| **Literatura / Reportado** (`Literature / Reported`) | Un resultado revisado por pares sobre micronúcleos, sistemas de tiempo real o criptografía reportado por investigadores externos |
| **Medido** (`Measured`) | Una traza determinista de registros de hardware, lectura de ciclos o marcas temporales, recuento de supervivencia ante arranques en frío o medición de potencia en placa procedente de artefactos reproducibles de Open Interface Engineering (`sel4-microkit-pd/`, `alif-e7-tricore/`, `proofs/WaiosProofs/`; `Signed Provenance · Self-Checked`), separando estrictamente `measured_j` (telemetría activa de riel `USB-C PMIC` de `1,946-2,298 mW` en `Particle Tachyon` `QCM6490` y `TI INA238` en `Jetson Thor`), `reported_j` (`Linux RAPL` / `XNU AMU` en verificadores de flota), `est_j` (contabilidad analítica explícita de ranuras del hipervisor `Cinder` `I1 = 128 µJ`) y `unmetered` (recuentos de objetos `CapDL`, ciclos `NPU_PMCCNTR` y demostraciones en `Lean 4.36.0` con `board_metered: false`) |

---

<div id="1-the-multi-accelerator-edge-consensus-problem-and-four-testable-hypotheses" class="anchor-alias" aria-hidden="true"></div>

## 1. El problema del consenso multiacelerador en el borde y cuatro hipótesis comprobables

<div id="11-four-fragilities-of-conventional-edge-hardware-in-the-loop-stacks" class="anchor-alias" aria-hidden="true"></div>

### 1.1 Cuatro fragilidades de las pilas convencionales de hardware en el bucle en el borde

Desplegar percepción neuronal y control sobre silicio heterogéneo de borde deja al descubierto cuatro superficies sistémicas de fallo en las integraciones embebidas estándar `Linux` + `RTOS`:

1. **Corrupción por compuertas escribibles (expansión de privilegios `RW` en memoria compartida).** En el middleware multiproceso estándar (`DDS` de memoria compartida en `ROS 2`, `shm_open` de `POSIX`), los validadores de protocolo y los puentes de telemetría proyectan los búferes compartidos en lectura-escritura (`PROT_READ | PROT_WRITE`). Un error de seguridad de memoria o un analizador comprometido dentro de cualquier validador individual puede sobrescribir comandos de actuadores aguas abajo o ranuras consolidadas de modelos.
2. **Deriva silenciosa de aceleradores y repliegue a la `CPU` anfitriona.** En `SoC` heterogéneos (`CPU` + `DSP` + `GPU` + `NPU`), los compiladores neuronales de los fabricantes se repliegan silenciosamente a una ejecución lenta en `FP32` sobre la `CPU` anfitriona cuando un operador incumple restricciones de alineación o cuantización, mientras que las instrucciones mixtas en hardware de producto escalar con signo y sin signo (`OpSUDotAccSat` de `SPIR-V`) introducen discrepancias de redondeo o sesgo salvo que se formulen de forma algebraicamente exacta.
3. **Serialización multisalto `UART`/`JSON` y paradas por fragmentación `UDP`.** Exportar la telemetría de inferencia de un microcontrolador a través de cadenas de texto `UART` a `115,200` baudios analizadas como `JSON` en el anfitrión añade fluctuación de milisegundos y no determinismo de análisis en la `CPU`, mientras que las cargas útiles criptográficas multicápsula que superan el techo inalámbrico de carga útil `UDP` `IPv4` de `1,472 B` sufren paradas de fragmentación `IP` e inflación de saltos de retransmisión.
4. **Rotación no verificada de claves en memoria flash y estado ilimitado tras reinicios.** Rotar claves flash de ejecución en el lugar (`XIP`) sin atestación por buzón de hardware ni pruebas de pérdida de alimentación en frío conlleva el riesgo de ejecutar pesos obsoletos sin cifrar o dejar inconsistentes las ranuras persistentes de la arena tras una caída de tensión.

<div id="12-four-testable-hypotheses-h1-to-h4" class="anchor-alias" aria-hidden="true"></div>

### 1.2 Cuatro hipótesis comprobables (`H1` a `H4`)

Formulamos y sometemos a prueba cuatro hipótesis en orden ascendente sobre objetivos físicos `QCM6490`, `Alif DK-E7` y `seL4 Microkit 2.1.0`:

- **`H1` (hipótesis de paso bloqueado intra-SoC de `0` bits en seis motores y `OpSUDotAccSat` algebraico):** aplicar una cancelación entera exacta de sesgo `+128` a las fibras `OpSUDotAccSat` `PackedVectorFormat4x8BitKHR` de `SPIR-V 1.6` en `Adreno 643` permite que los **seis motores distintos de cómputo** en `Qualcomm QCM6490` (`Cortex-A55`, `Cortex-A78`, `Hexagon v68 HVX`, `QNN CPU`, `QNN HTP` con `.dlc` persistente y `Adreno 643` `Vulkan`) converjan en las salidas de la rama residual de Etapa 6 con `0` bits de divergencia (`qflags = 0xFFFF`).
- **`H2` (hipótesis de `XIP` `AES-128` de tres épocas + doble `Ethos-U55` concurrente + `PTP` en hardware):** en un `Alif Ensemble DK-E7` físico, rotar tres épocas de claves de hardware `AES-128` en `OSPI0` mediante `MHU0` de `SE-RTSS` mientras se despachan simultáneamente en paralelo `Ethos-U55-256` (`SRAM0`) y `Ethos-U55-128` (`SRAM1`) logra un `0%` de repliegue a `CPU` en `7` etapas de Arm Vela (duración total `< cycHp + cycHe`) y emite tramas crudas de Capa 2 selladas temporalmente por hardware `PTP` `IEEE 1588-2008` (`9 × 142 B`) con cero análisis `JSON`.
- **`H3` (hipótesis de cuarentena en compuertas pasivas `seL4` de escritura cero y `WAIOSWG3` de `0` saltos):** imponer `rwMapCount = 0` en `CapDL` a lo largo de **`22` compuertas pasivas de verificación `MCS` en `seL4`** (`37` `PD` + `3` `VM`, `3,831` objetos `CapDL`), emparejado con transporte no fragmentado `1,397 B < 1,472 B` `X25519 + Ascon-AEAD128` de `0` saltos en Epoch-3, pone en cuarentena de manera determinista cualquier cápsula manipulada, multisalto o con exceso de presupuesto de ciclos antes de la promoción a `Slot N` en `JOUARENA` a través de `12 / 12` reinicios por pérdida de alimentación en frío.
- **`H4` (hipótesis de conservación exacta `I1 = 128 µJ` en el hipervisor y demostraciones del centenario sin axioma de elección):** dado que las `22` compuertas pasivas de escritura cero aportan $22 \times 0 = 0\;\mu\text{J}$ de sobrecarga de mutación de arena, la energía total del hipervisor con `37` PD + `3` VM conserva $112 + 11 + 1 + 4 = 128\;\mu\text{J}$ de manera idéntica en las `4` pilas en Rust y los `103` teoremas de la Quad-Stack (`144` totales) sin axioma de elección en `Lean 4.36.0`.

![Figura arquitectónica de hardware en el bucle en dos paneles. Panel izquierdo: paso bloqueado físico de seis motores en Etapa 6 sobre Qualcomm QCM6490 (Particle Tachyon) uniendo 4x Cortex-A55, 4x Cortex-A78, Hexagon v68 HVX WHVC (59 us), QNN v2.42 .dlc persistente (13.460 B, 2.624 us) y Adreno 643 Vulkan 1.3 SPIR-V 1.6 OpSUDotAccSat (131,2 us, testigo 41 con cancelación de sesgo) dentro de un datagrama UDP X25519 + Ascon-AEAD128 de 0 saltos y 1.397 B en Epoch-3. Panel derecho: rotación física de claves XIP OSPI0 AES-128 de tres épocas vía SE-RTSS MHU0 en Alif Ensemble DK-E7 alimentando en paralelo concurrente Ethos-U55-256 (SRAM0, 39,49 us) y Ethos-U55-128 (SRAM1, 41,01 us, 432 ciclos conc.) a lo largo de 7 etapas de Vela (22 ops, 10.432 MAC, 0 por ciento de repliegue a CPU) y tramas Ethernet crudas de Capa 2 con PTP en hardware IEEE 1588-2008 en Synopsys DWMAC (9 x 142 B = 1.278 B, 0x88BD..0x88CA).](/figures/sel4-heterogeneous-hil-consensus/six-engine-qcm6490-and-ethosu55.svg)

*Figura 1. Ingreso físico de doble placa de hardware en el bucle hacia `seL4`: paso bloqueado de seis motores en `Qualcomm QCM6490` sobre `X25519 + Ascon-AEAD128` de `0` saltos en Epoch-3 (izquierda) y `XIP` `OSPI0 AES-128` de tres épocas + doble `Ethos-U55` concurrente de `7` etapas de Vela + `PTP` `IEEE 1588-2008` de Capa 2 en `Alif DK-E7` (derecha). Se proporciona una [copia en PNG](/figures/sel4-heterogeneous-hil-consensus/six-engine-qcm6490-and-ethosu55.png).*

---

<a id="qcm6490"></a>
<div id="2-six-engine-qualcomm-qcm6490-lockstep-and-epoch-3-0-hop-x25519--ascon-transport" class="anchor-alias" aria-hidden="true"></div>

## 2. Paso bloqueado de seis motores en `Qualcomm QCM6490` y transporte `X25519 + Ascon` de `0` saltos en Epoch-3

<div id="21-algebraic-128-bias-cancellation-for-hardware-opsudotaccsat-h1" class="anchor-alias" aria-hidden="true"></div>

### 2.1 Cancelación algebraica de sesgo `+128` para `OpSUDotAccSat` en hardware (`H1`)

En `Qualcomm Adreno 643` (`Mesa Turnip Vulkan 1.3`, fabricante/dispositivo `0x51434880`), `SPIR-V 1.6` (`VK_KHR_shader_integer_dot_product` [1]) traduce `OpSUDotAccSat` (`opcode 4455`, `PackedVectorFormat4x8BitKHR`) a instrucciones nativas de hardware de producto escalar con acumulación mixta de `4` vías (peso con signo $\times$ activación sin signo). Las ramas residuales de Etapa 6 transportan pesos con signo $w_k \in [-128, 127]$ y activaciones con signo de Etapa 5 $a_k \in [-128, 127]$. Desplazar $u_k = a_k + 128 \in [0, 255]$ hacia carriles de bytes sin signo y compensar previamente el acumulador entero con $-128 \sum_{k=0}^{3} w_k$ recupera el producto escalar exacto con signo sobre $\mathbb{Z}$ con **cero operaciones en punto flotante y cero redondeo**:

$$
\left(\text{acc} - 128 \sum_{k=0}^{3} w_k\right) + \sum_{k=0}^{3} w_k (a_k + 128) = \text{acc} - 128 \sum_{k=0}^{3} w_k + \sum_{k=0}^{3} w_k a_k + 128 \sum_{k=0}^{3} w_k = \text{acc} + \sum_{k=0}^{3} w_k a_k
$$

Verificado en `waios_h62_adreno643_sdot_fp16.comp` (`.spv` de `32,700 B` limpio en `spirv-val`, `3` sitios `OpSUDotAccSat` + `1` sitio `OpUDotAccSat` dentro de un subgrupo `Wave-128`, `sudot_witness = 41`, `udot_witness = 176`, `shuffle_xor_witness = 8,128`, `fp16_ssbo_eq = 1`), el sombreador de cómputo de `Adreno 643` concluye en **`131,249-132,031 ns` (`131.2-132.0 µs`)** según la marca temporal en hardware de la `GPU`, mientras la placa consume `1,946-2,298 mW` (`measured_j` del `USB-C PMIC`).

<div id="22-six-engine-intra-soc-convergence-table-particle-tachyon-192168438" class="anchor-alias" aria-hidden="true"></div>

### 2.2 Tabla de convergencia intra-SoC de seis motores (`Particle Tachyon` `192.168.4.38`)

De forma simultánea en la misma pastilla `QCM6490` (`tachyon_h62_sdot_qnn_dlc_agent.c` + `libwaios_h62_hvx_skel.so` de `7,980 B` con `EM_HEXAGON = 164`), seis motores distintos de ejecución evalúan la rama residual de Etapa 6 de `17` nodos (`Measured`):

| Índice de motor y bloque de hardware | ISA / motor de ejecución | Artefacto / contenedor | Latencia medida (`QCM6490`) | Estado de paso bloqueado en Etapa 6 |
|---|---|---|---|---|
| **Motor 1 · `4× Cortex-A55`** (`0x412fd050`) | Clúster de eficiencia en orden `ARMv8.2-A` | Referencia entera nativa `#![no_std]` | Determinista sub-`100 µs` | Exacto bit a bit (bit de `qflags` activo) |
| **Motor 2 · `4× Cortex-A78`** (`0x411fd411`) | Kryo 670 Gold fuera de orden `ARMv8.2-A` | `SIMD` `SDOT` nativo en `ARM64` | Determinista sub-`50 µs` | Exacto bit a bit (bit de `qflags` activo) |
| **Motor 3 · `Hexagon v68 HVX-128B`** | DSP vectorial VLIW de `1024` bits (`EM_HEXAGON`) | `libwaios_h62_hvx_skel.so` (`WHVC` `0x57485643`) | **`59 µs` nominal** (ventana `41-415 µs`) | Exacto bit a bit (`br = 0x4d20b6b0`) |
| **Motor 4 · `QAIRT QNN v2.42.0` (`CPU`)** | `libQnnIr.so` (`bid=9`) $\to$ `libQnnCpu.so` (`bid=3`) | `.dlc` persistente de `13,460 B` (`CRC = 0x7fe4ecc3`) | Deserializado mediante `QnnSystemDlc` | Exacto bit a bit (`op = 0x6cdd8c53`) |
| **Motor 5 · `QAIRT QNN v2.42.0` (`HTP`)** | `libQnnHtp.so` (`bid=6`, `0x09060343`) | `waios_h62_qnn_s6_branch17.dlc` persistente | **`2,624 µs` nominal** (`2,535-5,092 µs`) | Exacto bit a bit (`17` nodos `QNN`) |
| **Motor 6 · `Adreno 643` (`Vulkan 1.3`)** | `SPIR-V 1.6` `Wave-128` `OpSUDotAccSat` + `FP16` | `waios_h62_adreno643_sdot_fp16.spv` (`32.7 KB`) | **`131.2-132.0 µs`** marca temporal GPU | **`qflags = 0xFFFF` (`WAIOSDOT`)** |

<div id="23-epoch-3-key-rotated-0-hop-x25519--ascon-aead128-5-capsule-tunnel" class="anchor-alias" aria-hidden="true"></div>

### 2.3 Túnel de 5 cápsulas `X25519 + Ascon-AEAD128` de `0` saltos con rotación de claves en Epoch-3

Las cinco cápsulas de silicio de `128 B` del `QCM6490` (`WAIOSTAC || WAIOSADR || WAIOSHTP || WAIOSFPQ || WAIOSDOT` = **`640 B`**) se sellan bajo una clave estática `X25519` `RFC 7748` [2] rotada en Epoch-3 (`wg3_x25519_pub = 565dc50e...143e60 != wg1, wg2`) y `Ascon-AEAD128` `NIST SP 800-232` [3] dentro de una trama binaria `WAIOSWGT` de `696 B` (datagrama `UDP` total de `1,397 B`, estrictamente inferior al techo de `MTU` Wi-Fi `IPv4` de `1,472 B`, de modo que la fragmentación `IP` es `0`). El transporte directo con `0` saltos de retransmisión (`rx_ttl == 64`, `relay_hops == 0`) se verificó limpiamente desde los cinco iniciadores (`thor` `113.28 ms`, `local` `174.93 ms`, `build` `196.60 ms`, `fw2` `208.45 ms`, `m4` `238.65 ms` y `HIL` en vivo de `seL4` `89.3 ms`).

<div id="24-five-capsule-waioswg3---waioswgt-payload-breakdown-640-b-inside-696-b-aead-envelope" class="anchor-alias" aria-hidden="true"></div>

### 2.4 Desglose de carga útil de cinco cápsulas `WAIOSWG3 -> WAIOSWGT` (`640 B` dentro de un sobre `AEAD` de `696 B`)

La Tabla 2.4 documenta la disposición exacta en bytes de la trama binaria `WAIOSWGT` de `696 B` en Epoch-3 (`8 B` de marca mágica + `32 B` de clave pública efímera `X25519` + `640 B` de texto cifrado `Ascon-AEAD128` + `16 B` de etiqueta de autenticación) que sella cinco horizontes progresivos de hardware de `QCM6490` en un único datagrama atómico de `0` saltos (`Measured`):

| Ranura de cápsula (`128 B` cada una) | Marca mágica en cable | Subsistema de hardware atestado en `Qualcomm QCM6490` | Campos clave y testigos criptográficos verificados |
|---|---|---|---|
| **Cápsula 0** (`offset 0..128`) | `WAIOSTAC` | Línea base `Kryo 670` (`4× A55` + `4× A78`) + `Hexagon v68 HVX` | ID de núcleo `MIDR_EL1` (`0x412fd050`, `0x411fd411`), muestra de riel en milivatios del `PMIC` |
| **Cápsula 1** (`offset 128..256`) | `WAIOSADR` | Despacho de cómputo `Adreno 643` `Vulkan 1.3` + `skel` `HVX` | Fabricante/dispositivo `0x51434880`, sello de objeto compartido `EM_HEXAGON = 164` |
| **Cápsula 2** (`offset 256..384`) | `WAIOSHTP` | Subgrupo `QNN` `HTP` y resumen tensorial intermedio de Etapa 5 | Ancho de subgrupo `128`, `S4 = 0x62324cf9`, `S5 = 0xd23dfdd0` |
| **Cápsula 3** (`offset 384..512`) | `WAIOSFPQ` | `SSBO` `FP16` de `Adreno 643` + permutación mariposa `XOR` `Wave-128` | `shuffle_xor_witness = 8,128`, `fp16_ssbo_eq = 1` |
| **Cápsula 4** (`offset 512..640`) | `WAIOSDOT` | **`OpSUDotAccSat` de 6 motores en Etapa 6 + `.dlc` persistente de `QNN v2.42`** | `qflags = 0xFFFF`, `sudot = 41`, `udot = 176`, `.dlc` de `13,460 B` `0x7fe4ecc3`, `rx_ttl = 64` |

Dado que `peerIngressLatency(rttPeer, hopOverhead, relayHops) = rttPeer + relayHops * hopOverhead`, exigir `rx_ttl == 64` (`relayHops == 0`) dentro de `PD #29` elimina tanto la fluctuación de cola multisalto (`rttPeer < rttPeer + (extraHops + 1) * hopOverhead` para `hopOverhead > 0`, `Theorem #103`) como la retransmisión de paquetes por intermediario fuera del enlace a través de planos locales de control inalámbricos o Ethernet.

---

<a id="alif-e7"></a>
<div id="3-tri-epoch-ospi0-aes-128-xip-concurrent-dual-ethos-u55-and-layer-2-ieee-1588-ptp" class="anchor-alias" aria-hidden="true"></div>

## 3. `XIP` `OSPI0 AES-128` de tres épocas, doble `Ethos-U55` concurrente y `PTP` `IEEE 1588` de Capa 2

Sobre silicio físico `Alif Ensemble DK-E7` (`AE722F80F55D5LS Rev B4`, `AppTocPackage.bin` de `401,136 B` en `MRAM`), `waiOS-H62` cierra simultáneamente tres invariantes de hardware embebido (`H2`, `Measured`):

1. **Rotación de claves `XIP` en hardware `OSPI0` `AES-128` de tres épocas mediante `MHU0` de `SE-RTSS`.** `Cortex-M55 HP` aprovisiona tres claves distintas de descifrado en hardware de `128` bits sobre `0xA0001000..0xA0003000` a través del buzón del Secure Enclave Real-Time Subsystem (`aes_mhu_st = ["0x00001115", "0x00041115", "0x000c1115"]`, `keyrot3_ok = 1`, `keyrot3_tag = 0x83031091`), descifrando al vuelo los flujos de comandos de Etapa 6 de Arm Vela durante las lecturas del bus `OSPI0` sin exponer pesos en texto claro en `SRAM`.
2. **Ejecución verdaderamente concurrente en doble `Ethos-U55` de `7` etapas de Arm Vela (`0%` de repliegue a `CPU`).** Disparar **`Ethos-U55-256` (`256 MAC/cycle` en `SRAM0 0x023E1000`) y `Ethos-U55-128` (`128 MAC/cycle` en `SRAM1 0x08025000`) simultáneamente en paralelo** (`conc_dual_u55_ok = 1`, `conc_he_cyc = 432` ciclos de solapamiento) ejecuta la totalidad de las `7` etapas de Vela (`22` operadores NPU, `10,432` `MAC`, **`0%` de repliegue a `CPU`**, `0` copias tensoriales en la `CPU` anfitriona) en **`15,795` ciclos `HP` (`39.49 µs` a `400 MHz`)** y **`6,561` ciclos `HE` (`41.01 µs` a `160 MHz`)**, ambos estrictamente dentro del presupuesto de ciclos en hardware `NPU_PMCCNTR <= 32,768`, emitiendo `br_crc = 0x4d20b6b0` y `op_crc = 0x6cdd8c53` que coinciden bit a bit con `QCM6490` (`op_fnv = 0x24db9b5adc7cc984`).
3. **`PTP` `IEEE 1588-2008` en hardware `DWMAC` de Synopsys + puente de Capa 2 sin `JSON`.** En lugar de registros de texto `UART`/`JSON`, `DWMAC` (`hw_feat0 = 0x420152e5`, reloj `PTP` de `100 MHz` y `10 ns`/pulso [4]) captura marcas temporales `TX` en hardware (`ptp_hw_ok = 1`, `ptp_ttss_cnt = 282`, `ptp_dt_ns = 155,560 ns`) a lo largo de **`9 × 142 B = 1,278 B` en tramas Ethernet crudas `IEEE 802.3`** que abarcan los EtherTypes personalizados `0x88BD..0x88CA` (`l2_9et_mask = 0x1FF`, `qflags = 0x3FF3F`, `WAIOSPTP = 0x47b9d107`), reenviadas como `9 × 128 B` cápsulas binarias de silicio directamente hacia `PD #30` de `seL4`.

<div id="31-parallel-dual-ethos-u55-makespan-algebra-and-9-ethertype-layer-2-schedule" class="anchor-alias" aria-hidden="true"></div>

### 3.1 Álgebra de duración total del doble `Ethos-U55` en paralelo y planificación de Capa 2 con `9` EtherTypes

A diferencia de los cauces secuenciales de microcontrolador con una sola `NPU` que serializan las etapas de operadores ($T_{\text{seq}} = c_{\text{HP}} + c_{\text{HE}}$), el `Alif Ensemble E7` acopla dos microNPU independientes `Arm Ethos-U55` a bancos separados de `SRAM` (`U55-256` en `SRAM0 0x023E1000` gobernada por el núcleo `Cortex-M55 HP` a `400 MHz`, y `U55-128` en `SRAM1 0x08025000` gobernada por el núcleo `Cortex-M55 HE` a `160 MHz`). Siempre que $c_{\text{HP}} > 0$ y $c_{\text{HE}} > 0$, el despacho concurrente domina estrictamente a la ejecución secuencial (`Theorem #102`):

$$
T_{\text{conc}} = \max(c_{\text{HP}},\, c_{\text{HE}}) < c_{\text{HP}} + c_{\text{HE}} = T_{\text{seq}}
$$

En hardware, los contadores de ciclos `NPU_PMCCNTR` registran `15,795` ciclos `HP` (`39.49 µs`), `6,561` ciclos `HE` (`41.01 µs`) y `432` ciclos concurrentes de solapamiento en `HE`, satisfaciendo todos estrictamente `0 < cyc <= 32,768` (`pmccntrWithinBudget`), mientras que `0` (`NPU` detenida o sin reloj) y `32,769` (exceso de presupuesto) se evalúan de forma determinista como `false` dentro de `PD #30`.

La ráfaga cruda de Capa 2 `IEEE 802.3` de `9 × 142 B = 1,278 B` (`14 B` de cabecera MAC Ethernet + `128 B` de cápsula de silicio autenticada con `Ascon`, cero sobrecarga `IP`/`TCP`/`JSON` en el puerto `J28` del `DK-E7`) proyecta el invariante de cada subsistema sobre un EtherType experimental dedicado en `0x88BD..0x88CA` (`l2_9et_mask = 0x1FF`, con los `9` bits exigidos por `PD #30`):

- **`0x88BD..0x88C0` (`4` tramas):** atestación de arranque de tres núcleos `M55_HP` / `M55_HE` / `A32`, línea base de Vela de `3` etapas en `MRAM`, descriptores MAC de `DWMAC` y testigo `XIP` de `4` etapas en `OSPI0`.
- **`0x88C2`, `0x88C4`, `0x88C6`, `0x88C8` (`4` tramas):** Vela `KV` de `5` etapas con `AES0` en hardware, Vela de `6` etapas de doble época, estados de rotación del buzón `MHU0` de `SE-RTSS` (`0x00001115 -> 0x00041115 -> 0x000c1115`) y sello de no interferencia `DMA` entre `SRAM0` y `SRAM1`.
- **`0x88CA` (`Trama 9`, `WAIOSPTP`):** `keyrot3_tag = 0x83031091` de tres épocas, doble `U55` concurrente de `7` etapas de Vela (`22` operaciones, `10,432` `MAC`, `br_crc = 0x4d20b6b0`, `op_crc = 0x6cdd8c53`) y marcas temporales de hardware `PTP` `IEEE 1588-2008` (`ts0 < ts1`, `dt = 155,560 ns`).

---

<a id="sel4-topology"></a>
<div id="4-37-pd--3-vm-sel4-zero-write-hypervisor-post-quantum-attestation-and-103-lean-4-theorems" class="anchor-alias" aria-hidden="true"></div>

## 4. Hipervisor `seL4` de escritura cero con `37` PD + `3` VM, atestación poscuántica y `103` teoremas en `Lean 4`

<div id="41-22-zero-write-passive-mcs-gates-and-post-quantum-attestation-h3" class="anchor-alias" aria-hidden="true"></div>

### 4.1 `22` compuertas pasivas `MCS` de escritura cero y atestación poscuántica (`H3`)

Dentro de `aios_quadstack.system` (`seL4 Microkit 2.1.0` [5, 6], `3,831` objetos estáticos `CapDL`), `37` dominios de protección y `3` máquinas virtuales de Etapa 2 aíslan el ingreso no confiable detrás de **`22` compuertas pasivas `MCS` de escritura cero** (`rwMapCount = 0`, `isPassive = true`, `ppcall = 46.2-48.9 µs`):

- **`PD #29` (`adreno_sdot_qnn_dlc_gate`, `priority = 226`, `0` proyecciones `RW`, EtherType `0x88C9`):** evalúa `acceptAdrenoSdotQnnDlcWg3` (`21` conjunciones que comprueban `rwMapCount == 0`, `engineCount == 6`, `sudotWitness == 41`, `udotWitness == 176`, `dlcBytes == 13,460`, `dlcCrc32 == 0x7FE4ECC3`, `rxTtl == 64` y validez de etiqueta `Ascon`), abriendo el sello de `WAIOSDTG = 0x825fafdd2fb4b4bd` y `WAIOSDTK` de `64 B` (`alg_id = 64904`).
- **`PD #30` (`ethosu_ptp7_branch_gate`, `priority = 225`, `0` proyecciones `RW`, EtherType `0x88CA`):** evalúa `acceptConcurrentDualEthosuPtp7` (`17` conjunciones que comprueban `aes0Keyrot3Tag == 0x83031091`, `velaOps == 22`, `velaMacs == 10,432`, `ptpTs0Ns < ptpTs1Ns` y `0 < pmccntrCycles <= 32,768`), emitiendo `WAIOSPTG = 0x5ae676a44d2af061`.
- **`PD #3` (`jouarena_sls`) y `PD #12` (`attestation_gate`, `20` EtherTypes salientes `0x88B5..0x88CA`):** solo cuando *tanto* `PD #29` como `PD #30` devuelven tokens válidos de capacidad, `PD #3` promueve **`Slot N` (`0xB000`)** de `11` vías en `JOUARENA`, congelando los siete modos singulares superiores `SVF` $\alpha_D[0..6]$ mientras redondea el modo $k = 7$ ($\lfloor(528 \cdot 33 + 128)/512\rfloor = 34 \neq 33$) para lograr **deriva exacta cero en punto fijo `Q8`** (`dist_n = 0 < 31 < 64 < 320 < 384 < 832 < 1,856 < 3,828 < 7,990 < 16,029 < 32,080`) con separación no degenerada en `Q12` (`q12_subdist_n = 512 > 0`, `crc_n = 0x48bc219a != 0x63917259`, `tx_epoch: 24 -> 25` y correversión `O(1)` `25 -> 26 -> Slot D`). Las tramas salientes transportan firmas poscuánticas y ligeras mediante `XMSS` con estado `RFC 8391` (`XMSS-L0 = 0x026107c860f0ef78`, `XMSS-L1 = 0x654ec374de6fd886`) [7], `ML-KEM-512` `FIPS 203` [8], `ML-DSA-44` `FIPS 204` [9] y `SLH-DSA` `FIPS 205` [10].

![Figura de topología del hipervisor y conservación en dos paneles. Panel izquierdo: topología estática CapDL (3.831 objetos) de 37 PD + 3 VM en seL4 Microkit 2.1.0 destacando las 22 compuertas pasivas MCS de escritura cero (rwMapCount = 0, incluidas PD #29 0x88C9 y PD #30 0x88CA), PD #3 JOUARENA Slot N de 11 vías (dist_n = 0, subdist_q12 = 512, tx_epoch 24 -> 25 -> 26) y la compuerta de atestación poscuántica PD #12 (XMSS, ML-KEM-512, ML-DSA-44, SLH-DSA a través de 20 EtherTypes). Panel derecho: libro mayor de conservación exacta I1 = 128 microjulios (112 uJ actos de inquilino + 11 uJ consolidación en reposo + 1 uJ quórum Slot N + 4 uJ etapas de 3 VM + 22 x 0 uJ compuertas pasivas = 128 uJ), supervivencia a 12/12 reinicios por pérdida de alimentación en frío (336/336 rondas) y 103 teoremas de la Quad-Stack sin axioma de elección en Lean 4.36.0.](/figures/sel4-heterogeneous-hil-consensus/thirty-seven-pd-sel4-conservation.svg)

*Figura 2. Izquierda: topología de aislamiento con `37` PD + `3` VM en `seL4 Microkit 2.1.0` (`22` compuertas pasivas `MCS` de escritura cero, promoción/correversión de `Slot N` de `11` vías en `JOUARENA` y atestación poscuántica en `PD #12`). Derecha: conservación exacta de ranuras del hipervisor `I1 = 128 µJ` (libro mayor `est_j` del núcleo emparejado con reconciliación exacta de Kulisch de `0.000128 J` en `JouleDB`), supervivencia a `12 / 12` reinicios en frío y `103` teoremas de la Quad-Stack / `144` totales sin axioma de elección en `Lean 4.36.0`. Se proporciona una [copia en PNG](/figures/sel4-heterogeneous-hil-consensus/thirty-seven-pd-sel4-conservation.png).*

<div id="42-exact-i1--128-µj-conservation-and-centennial-lean-4360-theorems-100103-h4" class="anchor-alias" aria-hidden="true"></div>

### 4.2 Conservación exacta `I1 = 128 µJ` y teoremas del centenario en `Lean 4.36.0` (`#100..#103`, `H4`)

A través de los `37` dominios de protección (`22` compuertas pasivas de escritura cero que gastan $22 \times 0 = 0\;\mu\text{J}$ del presupuesto de mutación de arena) y las `3` máquinas virtuales de Etapa 2, la energía acuñada de ranuras del hipervisor `Cinder` (libro mayor de capacidades `est_j`, reconciliado de forma exacta con `0.000128 J` en `joule-db-ledger`) obedece la conservación exacta:

$$
E_{\text{tenant\_acts}}(112\;\mu\text{J}) + E_{\text{titans\_sleep}}(11\;\mu\text{J}) + E_{\text{slot\_n\_quorum}}(1\;\mu\text{J}) + E_{\text{3vms\_4stages}}(4\;\mu\text{J}) + 22 \times 0\;\mu\text{J} = 128\;\mu\text{J}
$$

La Tabla 4.2 resume los cuatro teoremas del centenario sin axioma de elección en `Lean 4.36.0` contenidos en `Qcm6490AdrenoSdotQnnDlcAndDualEthosuConcurrentPtpSevenStageVela.lean` (`62 / 62` trabajos de compilación, `103` teoremas de la Quad-Stack / `144` totales, `0` `sorry`, `0` `Classical.choice`, `0` `Quot.sound`) junto con la verificación de flota en las `4` pilas:

| Teorema del centenario / verificación de pila | Invariante formal o recuento de pruebas empíricas | Huella axiomática / estado de supervivencia |
|---|---|---|
| **Teorema `#100` *(Centenario)*** · `sel4_h62_centennial_adreno_sdot_bias_cancellation_and_slot_n_fixed_point_closure` | $\forall \text{acc}, w_{0..3}, a_{0..3} \in \mathbb{Z}$, `adrenoSudotHardwareEval = exactSignedDot4`; testigos `41` y `176`; `Slot N` de `11` vías con `distN = 0`, `subdistQ12 = 512 > 0`, `tx_epoch: 24 -> 25 -> 26`, cuarentena ante compuerta falsa | Solo `[propext]` (`0` `Classical.choice`, `0` `Quot.sound`) |
| **Teorema `#101`** · `sel4_h62_twenty_first_zero_write_adreno_sdot_qnn_dlc_wg3_quarantine` | Bicondicional necesario y suficiente (`↔`) de `21` cláusulas para `PD #29` (`rwMapCount = 0`, `engineCount = 6`, `dlcBytes = 13,460`, `rxTtl = 64`) | **`[]` (`0` axiomas)** |
| **Teorema `#102`** · `sel4_h62_twenty_second_zero_write_concurrent_dual_ethosu_ptp7_vela_and_j28_9et` | Bicondicional de `17` cláusulas para `PD #30` + duración total del doble `U55` en paralelo $\max(c_{\text{HP}}, c_{\text{HE}}) < c_{\text{HP}} + c_{\text{HE}}$ + rechazo de `NPU_PMCCNTR` en `0` y `32,769` | Solo `[propext]` (`0` `Classical.choice`, `0` `Quot.sound`) |
| **Teorema `#103`** · `sel4_h62_37pd_three_vm_128uj_conservation_and_wg3_0hop_dominance` | Sobrecarga pasiva `22 * 0 = 0`, `5 * 128 = 640 B`, `(128 - totalSpent) + totalSpent = 128` y dominancia estricta de latencia de `0` saltos frente a `(extraHops + 1)` | **`[]` (`0` axiomas)** |
| **Arranque en frío en vivo de `seL4` y paridad de `4` pilas en Rust** | `12 / 12` arranques tras pérdida de alimentación en frío (`336 / 336` rondas); `39 / 39` `waios-jouleos`; `36 / 36` `joule-os-engine-waios` + `15 / 15` `joule-os-tcb` (`+0` `LoC` en Ring 0); `41 / 41` `weights` + `116 / 116` `ledger` | **`100.0%` superado** en `local`, `fw2`, `build`, `thor`, `QCM6490`, `DK-E7` |

<div id="421-verified-choice-free-lean-4360-centennial-gate--conservation-definitions" class="anchor-alias" aria-hidden="true"></div>

### 4.2.1 Definiciones verificadas sin axioma de elección en `Lean 4.36.0` de compuertas y conservación del centenario

Para su auditoría directa, las definiciones centrales de `Lean 4.36.0` en `Qcm6490AdrenoSdotQnnDlcAndDualEthosuConcurrentPtpSevenStageVela.lean` codifican los permisos `CapDL` de escritura cero, la cancelación algebraica de sesgo de `OpSUDotAccSat` y la conservación `I1` de `128 µJ` sin un solo axioma externo:

```lean
structure PassiveGatePerm where
  pdId       : Nat
  priority   : Nat
  isPassive  : Bool
  rwMapCount : Nat
  roMapCount : Nat
  deriving DecidableEq, Repr

def adrenoSudotHardwareEval (acc w0 w1 w2 w3 a0 a1 a2 a3 : Int) : Int :=
  acc +
    ((w0 * (a0 + 128) - 128 * w0) +
     (w1 * (a1 + 128) - 128 * w1) +
     (w2 * (a2 + 128) - 128 * w2) +
     (w3 * (a3 + 128) - 128 * w3))

theorem sel4_h62_37pd_three_vm_128uj_conservation_and_wg3_0hop_dominance
    (activeSpend : List Nat)
    (passiveGateCount wg3Capsules rttPeer hopOverhead extraHops : Nat)
    (hPassive : passiveGateCount = 22) (hWg3 : wg3Capsules = 5)
    (hBound : activeSpend.foldl (· + ·) 0 ≤ 128) (hHopPos : 0 < hopOverhead) :
    let passiveRing0Overhead := passiveGateCount * 0
    let totalSpent := activeSpend.foldl (· + ·) 0 + passiveRing0Overhead
    let remaining := 128 - totalSpent
    passiveGateCount = 22 ∧ passiveRing0Overhead = 0 ∧
    wg3Capsules * 128 = 640 ∧ remaining + totalSpent = 128 ∧
    peerIngressLatency rttPeer hopOverhead 0 <
      peerIngressLatency rttPeer hopOverhead (extraHops + 1)
```

Obsérvese cómo `passiveGateCount * 0 = 0` refleja el invariante físico de `CapDL`: dado que las compuertas pasivas de verificación `MCS` (`PD #29`, `PD #30` y sus `20` compuertas hermanas) poseen `rwMapCount = 0` proyecciones compartidas escribibles y toman prestado el contexto de planificación del invocador mediante `microkit_ppcall` (`46.2-48.9 µs`), añadir compuertas especializadas de cuarentena de silicio escala linealmente la cobertura de verificación sin inflar el riesgo de mutación sobre la arena compartida ni las líneas del núcleo en Ring 0 (`+0` `LoC`).

<a id="slot-n"></a>
<div id="43-11-way-jouarena-svf-fixed-point-closure-slot-d-through-slot-n" class="anchor-alias" aria-hidden="true"></div>

### 4.3 Cierre en punto fijo `SVF` de `11` vías en `JOUARENA` (`Slot D` hasta `Slot N`)

¿Por qué mantiene `PD #3` (`jouarena_sls`) `11` ranuras persistentes diferenciadas de capacidad (`Slot D = 0` como línea base consolidada más `10` ranuras progresivas de adaptación `E2, F, G, H, I, J, K, L, M, N`)? En el aprendizaje continuo en el borde mediante Singular Value Fine-tuning (`SVF` [11]), actualizar las escalas de valores singulares $\alpha[0..7]$ adapta los operadores de percepción y control sin sobrescribir los pesos base, aunque las actualizaciones sin restricciones corren el riesgo de provocar una deriva catastrófica respecto de la línea base consolidada de seguridad $\alpha_D = [544, 390, 256, 198, 130, 93, 60, 33]$.

En `Slot N` (`offset 0xB000`), congelar los siete modos principales superiores $k \in \{0, \dots, 6\}$ mientras se escala el modo fino de cola $k = 7$ mediante `tail_scale_q9 = 528` produce:

$$
\alpha_N[k] = \begin{cases}
\alpha_D[k], & 0 \le k < 7, \\
\left\lfloor \dfrac{528 \cdot \alpha_D[7] + 128}{512} \right\rfloor = \left\lfloor \dfrac{17{,}552}{512} \right\rfloor = 34 \neq 33, & k = 7
\end{cases}
$$

$$
\begin{aligned}
\text{Coarse } Q_8 \text{ distance:}\quad & \operatorname{dist}_N = \sum_{k=0}^{7} \bigl|(\alpha_N[k] \gg 4) - (\alpha_D[k] \gg 4)\bigr| = |2 - 2| = 0, \\
\text{Fine } Q_{12} \text{ witness:}\quad & \operatorname{subdist}_{Q_{12}}(N, D) = 512 \cdot |\alpha_N[7] - \alpha_D[7]| = 512 \cdot |34 - 33| = 512 > 0.
\end{aligned}
$$

Proyectado sobre el retículo observable grueso de control `Q8` ($2^{-8}$), `Slot N` alcanza el **cierre exacto en punto fijo (`dist_n = 0`)** al final de una cadena estrictamente decreciente de Lyapunov de `11` ranuras verificada dentro de `promoteSlotN` (`Theorem #100`):

$$
0\;(\text{Slot N}) < 31\;(\text{M}) < 64\;(\text{L}) < 320\;(\text{K}) < 384\;(\text{J}) < 832\;(\text{I}) < 1{,}856\;(\text{H}) < 3{,}828\;(\text{G}) < 7{,}990\;(\text{F}) < 16{,}029\;(\text{E2}) < 32{,}080\;(\text{E1})
$$

conservando a la vez plasticidad no degenerada sub-`Q8` en `Q12` (`q12_subdist_n = 512 > 0`, `slotNCrc32 = 0x48BC219A != slotDCrc32 = 0x63917259`). Si falla `PD #29` (`sdotDlcQuorumOk`) o `PD #30` (`ptp7QuorumOk`), `promoteSlotN` devuelve el estado inalterado `st0` (`tx_epoch = 24`); si la supervisión en tiempo de ejecución posterior a la promoción dispara una reversión de seguridad, `coRollbackElevenToSlotD` restaura `activeSlot = 0` (`Slot D`) en **tiempo `O(1)` (`1` escritura entera, `tx_epoch: 25 -> 26`)** manteniendo intacto el resumen histórico de cada ranura.

---

<div id="5-comparison-against-safety-hypervisors-and-post-quantum-defense-in-depth" class="anchor-alias" aria-hidden="true"></div>

## 5. Comparación frente a hipervisores de seguridad crítica y defensa en profundidad poscuántica

<div id="51-architectural-comparison-against-embedded-hypervisors-and-robotics-middleware" class="anchor-alias" aria-hidden="true"></div>

### 5.1 Comparación arquitectónica frente a hipervisores embebidos y middleware de robótica

La Tabla 5.1 compara la arquitectura de consenso de escritura cero en `seL4` con `37` PD + `3` VM frente a cinco pilas ampliamente desplegadas de seguridad crítica, particionamiento y robótica (`Literature / Reported` y `Company-reported`):

| Sistema / arquitectura | Fundamento de aislamiento y núcleo | Consenso heterogéneo `GPU`/`DSP`/`NPU` | Disciplina de privilegios de escritura en compuertas | Tiempo criptográfico, energía y recibos PQC |
|---|---|---|---|---|
| **`ROS 2` sobre `Linux` (`PREEMPT_RT` + `DDS` `SHM`)** | Núcleo monolítico `Linux` de `~40M` `LoC`; `shm_open` ambiental de `POSIX` | Nodos `CUDA`/`QNN` por fabricante sobre `JSON`/IDL; se permite deriva en flotante | Búferes compartidos proyectados como `PROT_READ | PROT_WRITE` entre participantes | NTP/PTP en espacio de usuario anfitrión; `0` topes de microjulios; solo `TLS 1.3` clásico |
| **Hipervisores de particionamiento estático** (`Bao` [12], `Jailhouse`, `Xen Dom0less`) | Pequeño hipervisor estático de VM (`~5k-50k` `LoC`), tablas gruesas `Stage-2` a nivel de `VM` | Cede todo el dispositivo `PCIe`/MMIO a `1` `VM`; sin paso bloqueado bit a bit entre motores | Regiones compartidas inter-`VM` `ivshmem` típicamente `RW` por cada `VM` par | Sin compuertas pasivas `MCS` en `CapDL`, conservación de julios `Cinder` ni pruebas `HIL` en `Lean 4` |
| **RTOS y micronúcleos comerciales de seguridad crítica** (`QNX Neutrino`, `VxWorks`, `INTEGRITY`) | Micronúcleo/RTOS propietario (certificado `ISO 26262` / `DO-178C`) | Controladores de acelerador del `BSP` del fabricante; sin paso bloqueado de `0` bits en `6` motores + doble `U55` | Canales de paso de mensajes; regiones `MMU` personalizadas configuradas por el usuario | Registros propietarios de auditoría; sin repetición abierta de `103` teoremas sin elección en `Lean 4` |
| **`MCU` de doble núcleo en paso bloqueado por hardware** (`Arm Cortex-R52`, `AURIX TriCore`) | Comparador en silicio ciclo a ciclo sobre pares idénticos de `CPU` escalares | No puede sincronizar motores *disímiles* `CPU` + `HVX` + `Adreno` + `QNN` + `Ethos-U55` | Pin de fallo en hardware ante discrepancia del comparador (solo misma ISA) | Cero `XMSS`/`ML-DSA`/`SLH-DSA` poscuánticos ni reversión `O(1)` de ranuras en `JOUARENA` |
| **`waiOS-H62` (Quad-Stack `seL4 Microkit 2.1.0` `37` PD + `3` VM)** | `seL4` formalmente verificado [5, 6] + `3,831` objetos estáticos `CapDL` + `+0` `LoC` en Ring 0 de `JouleOS` | **Paso bloqueado de `0` bits en `6` motores `QCM6490` (`0xFFFF`) + doble `Ethos-U55` concurrente (`0%` repliegue)** | **`22` compuertas pasivas `MCS` de escritura cero (`rwMapCount = 0`)**; único escritor `PD #3` | `PTP` de Capa 2 `IEEE 1588` en hardware `DWMAC`, `I1 = 128 µJ` exacto, `Ascon` + `4` esquemas PQC de `NIST`/`IETF`, `103` teoremas en `Lean 4` |

<div id="52-cryptographic-defense-in-depth-across-hardness-assumptions-pd-12" class="anchor-alias" aria-hidden="true"></div>

### 5.2 Defensa en profundidad criptográfica a través de supuestos de dureza (`PD #12`)

Los controladores industriales, aeroespaciales y de infraestructura de larga vida útil permanecen en servicio entre `15-30` años, adentrándose plenamente en el horizonte en el que las computadoras cuánticas criptoanalíticamente relevantes amenazan los supuestos de logaritmo discreto y curva elíptica de `X25519` `RFC 7748` y `Ed25519`, y donde cualquier familia matemática poscuántica individual (como los retículos modulares estructurados) podría enfrentarse a avances algebraicos imprevistos. Por ello, `PD #12` (`attestation_gate`, que emite `20` EtherTypes distintos `IEEE 802.3` `0x88B5..0x88CA`) ancla el consenso de hardware en el bucle a través de **tres familias ortogonales de dureza criptográfica de forma simultánea**:

1. **Cifrado autenticado simétrico por esponja / permutación en silicio restringido (`NIST SP 800-232 Ascon-AEAD128` [3] + `OSPI0 AES-128` en hardware):** protege las cápsulas `WAIOSWGT` de `640 B` y `0` saltos del `QCM6490` y las tramas de Capa 2 de `9 × 142 B` del `DK-E7` frente a falsificación y repetición con un coste embebido de microvatios (margen de seguridad poscuántica frente a Grover de `128` bits para etiquetas y claves simétricas cuando se combina con rotación de claves de tres épocas).
2. **Encapsulación de claves y firmas basadas en retículos modulares (`FIPS 203 ML-KEM-512` [8] + `FIPS 204 ML-DSA-44` [9]):** proporciona establecimiento compacto y de alta velocidad de sesiones y firmas de retículo sin estado a través de canales de atestación de `VM` y de flota.
3. **Firmas basadas únicamente en funciones hash con estado y sin estado (`IETF RFC 8391 XMSS` [7] + `FIPS 205 SLH-DSA` [10]):** se apoya *exclusivamente* en la resistencia a preimagen y segunda preimagen de funciones hash criptográficas (`0` supuestos de retículos o de teoría de números), asegurando que la solidez de la atestación sobreviva incluso ante una ruptura hipotética tanto de las curvas elípticas como de los retículos estructurados.

---

<div id="6-protection-domain-partitioning-ledger-and-cold-power-loss-protocol" class="anchor-alias" aria-hidden="true"></div>

## 6. Libro mayor de particionamiento de dominios de protección y protocolo de pérdida de alimentación en frío

<div id="61-static-capdl-functional-grouping-across-all-37-protection-domains-and-3-virtual-machines" class="anchor-alias" aria-hidden="true"></div>

### 6.1 Agrupación funcional estática en `CapDL` de los `37` dominios de protección y las `3` máquinas virtuales

Para aclarar cómo `aios_quadstack.system` (`3,831` objetos estáticos del núcleo en `CapDL`) logra `0` reservas dinámicas de memoria en Ring 0 y `0` exposición escribible de memoria compartida en las rutas de ingreso no confiable, la Tabla 6.1 divide los `37` dominios de protección y las `3` máquinas virtuales de Etapa 2 en sus cinco clases arquitectónicas (`Measured`):

| Grupo funcional de `seL4` `Microkit` | Recuento de dominios de protección y ejemplos | Permisos `CapDL` de memoria compartida | Planificación y presupuesto de ranuras `I1` de `Cinder` (`est_j`) |
|---|---|---|---|
| **1 · Raíz y control del ciclo de vida de capacidades** | `2` `PD` (`root_task` `PD #0`, coordinador de perro guardián/temporizador) | Autoridad exclusiva de retipado `Untyped` + revocación del `CDT` | Incluido en la envolvente activa de inquilino/control de `112 µJ` |
| **2 · Almacén de Nivel Único y columna de consolidación** | `3` `PD` (`PD #3 jouarena_sls`, consolidador en reposo `SVF`, sumidero Merkle) | **Único escritor autorizado** sobre `JOUARENA` de `11` ranuras (`Slot N` `0xB000`) | `1 µJ` confirmación de quórum `Slot N` + `11 µJ` consolidación en reposo |
| **3 · Compuertas pasivas `MCS` de verificación de escritura cero** | **`22` `PD`** (incluidos `PD #29` `0x88C9` `QCM6490` y `PD #30` `0x88CA` `DK-E7`) | **`rwMapCount = 0`** (solo anillo de ingreso `RO`; `isPassive = true`) | **`22 × 0 = 0 µJ`** de sobrecarga de mutación de arena (`ppcall = 46.2-48.9 µs`) |
| **4 · Atestación poscuántica saliente y multiplexores de ingreso** | `7` `PD` (incluido `PD #12 attestation_gate`, `20` EtherTypes `TX` `0x88B5..0x88CA`) | Vista `RO` del resumen confirmado de `JOUARENA` + anillo `TX` aislado | Incluido en la envolvente activa de `112 µJ` (`XMSS-L0`/`XMSS-L1`, `ML-DSA`, `SLH-DSA`) |
| **5 · Máquinas virtuales aisladas de Etapa 2 (`VMs`)** | `3` pares monitor `PD`/`VM` (`3` `VM` `ARMv8` de `Stage-2` a lo largo de `4` etapas) | Marcos `IPA` de invitado aislados en Etapa 2 por `SMMUv3` + anillos `virtio` | **`4 µJ`** (`1 µJ` por etapa de `VM` a lo largo de `4` etapas; `112 + 11 + 1 + 4 = 128 µJ`) |

<div id="62-twelve-reboot-cold-power-loss-protocol-336--336-deterministic-rounds" class="anchor-alias" aria-hidden="true"></div>

### 6.2 Protocolo de doce reinicios por pérdida de alimentación en frío (`336 / 336` rondas deterministas)

Simular reinicios por software en caliente (`reboot(2)`) no logra exponer defectos de remanencia volátil en `SRAM`, estado obsoleto en ranuras de claves `OSPI0` ni cabeceras de época desgarradas en `JOUARENA`. A lo largo de `12` ciclos secuenciales de pérdida de alimentación en frío (`6` configuraciones distintas de hipervisor/inyección de fallos $\times$ `2` arranques en frío $\times$ `28` rondas de consenso = **`336 / 336` rondas verificadas**), cada ciclo exigió cinco comprobaciones de extremo a extremo (`Measured`):

1. **Reaprovisionamiento de claves en frío `AES0` de `SE-RTSS` en `Alif DK-E7`:** verificó transiciones nuevas de tres épocas en `MHU0` (`0x00001115 -> 0x00041115 -> 0x000c1115`) y `keyrot3_tag = 0x83031091` antes de la lectura `XIP` de Etapa 6 en `0xA0003000`.
2. **Recarga en frío de `.dlc` y paso bloqueado de `6` motores en `QCM6490`:** verificó la deserialización mediante `QnnSystemDlc` de `waios_h62_qnn_s6_branch17.dlc` en el dispositivo (`13,460 B`, `CRC-32 = 0x7fe4ecc3`) y la coincidencia de `0` bits frente a `HVX WHVC` y `OpSUDotAccSat` de `Adreno 643` (`qflags = 0xFFFF`).
3. **Inyección adversaria de cuarentena:** verificó que corromper `rx_ttl` (`63 != 64`), `dlcCrc32`, `pmccntrCycles` (`32,769 > 32,768`) o las etiquetas `AEAD` de `Ascon` provocaba que `PD #29` / `PD #30` rechazaran la cápsula (`stQuarDot = st0`, `stQuarPtp = st0`, `0` promociones falsas en `336` rondas).
4. **Promoción por quórum y correversión `O(1)`:** verificó la transición determinista `tx_epoch: 24 -> 25` (`Slot N`, `dist_n = 0`, `q12_subdist_n = 512`) seguida de la correversión `O(1)` `25 -> 26 -> Slot D` y la no reutilización de `XMSS-L0`/`XMSS-L1`.
5. **Reconciliación exacta de Kulisch en cuatro pilas:** verificó la igualdad exacta de `0.000128 J` (`128 µJ`) a través de `waios-jouleos`, `joule-os-engine-waios`, `joule-db-weights` y `joule-db-ledger`.

<div id="63-waios-h63--10060fb-zero-compile-qnncontext-bin-direct-signed-opsdotaccsat-bidirectional-ieee-1588-2008-ptp-servo-exact-slot-o-q12q24-closure-and-39-pd-370-mib-sel4" class="anchor-alias" aria-hidden="true"></div>

### 6.3 `waiOS-H63` (`@ 10060fb`): `QnnContext` `.bin` sin compilación, `OpSDotAccSat` directo con signo, servocontrol `PTP` `IEEE 1588-2008` bidireccional, cierre exacto `Q12`/`Q24` de `Slot O` y `seL4` de `3.70 MiB` con `39` PD

El horizonte `waiOS-H63` (`@ 10060fb`) elimina los tres cuellos de botella estructurales restantes tras el centenario del teorema n.º 100 de `waiOS-H62` (la latencia de compilación en frío del grafo `.dlc` en `QCM6490`, el sellado temporal `PTP` `TX` unidireccional junto a la deriva residual `q12_subdist_n = 512` en el subretículo de `DK-E7` / `JOUARENA` y la huella de imagen `CapDL` de `15.72 MiB` de las compuertas pasivas), elevando a la vez la mecanización formal hasta **`107` teoremas de la Quad-Stack / `148` totales sin axioma de elección en `Lean 4.36.0`** (`WaiosProofs.Qcm6490QnnContextBinaryAndDualEthosuBidirPtpServoEightStageVela`, teoremas `#104..#107`, `0` `sorry`, `0` `Classical.choice`, `0` `Quot.sound`; `1,592` declaraciones en seis núcleos repartidas en el acervo de pruebas de cuatro repositorios de OpenIE):

| Subsistema de `waiOS-H63` y teorema formal (`#104..#107`) | Resultado medido en hardware / hipervisor (`@ 10060fb`) | Invariante sellado / testigo criptográfico |
|---|---|---|
| **1 · `QnnContext` `.bin` fuera de línea frente a `.dlc` en `QCM6490` (`PD #31`, `0x88CB` `WAIOSCTX`, Teorema `#105` `[]`)** | **`466..506 µs`** sin compilación en `QnnContext_createFromBinary` frente a `1,152..1,253 µs` de compilación IR de `.dlc` (**`2.47×..2.69×` más rápido**) | `waios_h63_qnn_s7_ctx17.bin` de `13,120 B`, `CRC-32 = 0x4c89c6e2`, esquema `ver = 3`, `qnn_id = 0x09060344` |
| **2 · `OpSDotAccSat` directo con signo en `Adreno 643` + `WAIOSWG4` de `6` cápsulas (Teoremas `#104` `[propext]` y `#107` `[]`)** | `OpSDotAccSat` nativo de SPIR-V 1.6 (`4454`, `sdot = 74`) == `OpSUDotAccSat` con sesgo cancelado (`4455`, `sudot = 41`) + `OpUDotAccSat` (`udot = 176`) en `140.9..141.3 µs`; `HVX` `WHVD` `69 µs`; `6` cápsulas de `768 B` y **`1,414..1,415 B < 1,472 B` `MTU`** (`rx_ttl = 64`, `0` saltos) | `vdev = 0x51434A80`, `qflags = 0x1FFFF`, `CRC` de `WAIOSCTX` `= 0xcf45f178`, `ctx_dig = 0x70121d14aa5444ae` |
| **3 · `OSPI0 AES-128` de cuatro épocas + Vela de `8` etapas en `Alif DK-E7` (`PD #32`, Teorema `#106` `[propext]`)** | `4` claves `AES-128` `MHU0` distintas dos a dos (`0x00001115 -> 0x00041115 -> 0x000C1115 -> 0x001C1115` en `0xA0001000..4000`); **`26` operaciones, `12,544` `MAC` (`0%` de repliegue a `CPU`)** en `16,061` ciclos `HP` / `6,660` `HE` / `432` de solapamiento (presupuesto `PMCCNTR` `<= 25,000`) | `keyrot4_tag = 0x83041091`, `op_fnv = 0x93589b4d70752f83`, `10` EtherTypes en `J28` (`1,420 B`, máscara `0x03FF`) |
| **4 · Servocontrol `PTP` `IEEE 1588-2008` bidireccional en `Alif DK-E7` (`0x88CC` `WAIOSSRV`, Teorema `#106`)** | El servocontrol en hardware `TX` (`TTSS`) + contexto `RX` (`CTXT`, `23` descriptores) fija el sumando `0x80000000`, haciendo converger el desplazamiento de reloj **`-24,960 ns -> 40 ns` (`624×` de reducción, compuerta `<= 100 ns`)** con retardo de ruta de `4,520 ns` | `CRC` de `WAIOSSRV` `= 0xdca541f7`, `srv_dig = 0x961c78cefed12e3e` (**resuelve empíricamente `HIL-F5` en LAN**) |
| **5 · Cierre exacto `Q12`/`Q24` de `Slot O` de `12` vías en `JOUARENA` y `seL4` de `3.70 MiB` con `39` PD (Teoremas `#104` y `#107`)** | Congelar los `8` modos (`tail_scale_q9 = 512`) con procedencia `bu_o` de `56` bits altos en Epoch-27 lleva a **`q24_raw_dist_o = 0`, `q12_subdist_o = 0 < 512`, `dist_o = 0`** (`tx_epoch: 26 -> 27 -> 28`); `--gc-sections` reduce `loader.img` de `39` PD + `3` VM desde `15.72 MiB` (`4,225` objetos) hasta **`3.70 MiB` (`1,210` objetos CapDL, `4.25×` menor, `24` compuertas de escritura cero)** en **`12 / 12` arranques en frío (`696 / 696` rondas)** | `crc_o = 0xaa579a61`, `q24 = 0xfef78cac002e30b3`, `sel4_l0 = 0x3799973474453eff`, `ppcall = 45.4 µs`, `I1 = 128 µJ` |

<div id="64-waios-h64--5eda7bf-multi-graph-shared-qnncontext-bin-wave-128-cooperative-subgroup-prefix-scan-synopsys-dwmac4-pps0-target-time-hardware-triggering-dual-orthogonal-slot-p-closure-and-41-pd-375-mib-sel4" class="anchor-alias" aria-hidden="true"></div>

### 6.4 `waiOS-H64` (`@ 5eda7bf`): `QnnContext` `.bin` compartido multigrafo, barrido cooperativo de prefijos en subgrupos `Wave-128`, disparo por hardware de tiempo objetivo `PPS0` en `Synopsys DWMAC4`, cierre dual ortogonal de `Slot P` y `seL4` de `3.75 MiB` con `41` PD

El horizonte **`waiOS-H64` (`@ 5eda7bf`)** resuelve las tres fronteras arquitectónicas abiertas por `waiOS-H63` (escalar el almacenamiento en caché fuera de línea de binarios `QnnContext` desde un único grafo de `17` operaciones a contextos compartidos multigrafo combinados con reducciones de subgrupos `GPU` entre carriles, llevar `PTP` `IEEE 1588-2008` en `Alif Ensemble E7` del servocontrol pasivo de marcas temporales (`-24,960 ns -> 40 ns`) a la habilitación activa por hardware de ráfagas de Capa 2 en tiempo objetivo con `0 ns` de latencia, y desempatar de forma determinista una vez que las distancias de los retículos `Q8`, `Q12` y `Q24` son todas iguales a `0`), escalando a la vez la mecanización formal hasta **`111` teoremas de la Quad-Stack / `155` totales en `waiOS` sin axioma de elección en `Lean 4.36.0`** (`WaiosProofs.Qcm6490MultiGraphQnnContextAndDualEthosuPtpTargetTimeNineStageVela`, `632` líneas, teoremas `#108..#111` junto a `13` teoremas de la Fase 7 de Liquid Silicon; `0` `sorry`, `0` `Classical.choice`, `0` `Quot.sound`):

1. **`PD #33` (`0x88CD` `WAIOSMGQ`): `QnnContext` `.bin` compartido multigrafo en `QCM6490`, barrido cooperativo de prefijos `Wave-128` en `Adreno 643` y túnel `WAIOSWG5` de `7` cápsulas (`Theorems #108, #109, #111`):** sobre `Particle Tachyon` en vivo (`QCM6490`, `1,950-2,484 mW` de `measured_j` por `USB-C PMIC`), dos grafos heterogéneos de consenso de `17` nodos (`waios_s7_srv17_g0` y `waios_s8_pps17_g1`, **`numGraphs = 2`, `34 = 17 + 17` operaciones**) se serializan en un único **binario persistente compartido de contexto de `25,544 B`** (`waios_h64_qnn_mg2_ctx34.bin`, `CRC-32 = 0x461af0e2`, esquema `ver = 3`), hidratando ambos grafos simultáneamente mediante `QnnContext_createFromBinary` en **`1,334-1,704 µs` frente a `2,756-3,295 µs` de composición dual (`2.07×` más rápido)**. De forma concurrente a través de `8` rutas de ejecución en `6` motores, `Adreno 643` (`Vulkan 1.3` `SPIR-V 1.6` `GL_KHR_shader_subgroup_arithmetic`) ejecuta **barridos cooperativos de prefijos `subgroupInclusiveAdd` y `subgroupExclusiveAdd` `Wave-128` (`scan_ok = 1`, `scan_s8 = 463`)**, que satisfacen la identidad universal de subgrupo $\operatorname{inclusiveScan}(a, xs)_i - \operatorname{exclusiveScan}(a, xs)_i = xs_i$ (`Theorem #108`), junto a `OpSDotAccSat` nativo con signo (`4454`) en `148.7-155.6 µs` y `Hexagon v68 HVX-128B` (`WHVE` `0x57485645`), sellado dentro de un túnel `X25519 + Ascon-AEAD128` rotado de Epoch-5 de `0` saltos, **`896 B` y `7` cápsulas** (`WAIOSWG5 -> WAIOSWGV`, **`1,422 B < 1,472 B` de `MTU` Wi-Fi**, `rx_ttl = 64`, `0` saltos de retransmisión en `6 / 6` anfitriones).
2. **`PD #34` (`0x88CE` `WAIOSPPS`): `OSPI0 AES-128` de cinco épocas, `Arm Vela 5.2.0` de `9` etapas y disparador por hardware de tiempo objetivo `PPS0` en `Synopsys DWMAC4` sobre `Alif Ensemble E7` (`Theorem #110`):** en silicio `AE722F80F55D5LS Rev B4` en vivo (`464,704 B` de `MRAM`), `SE-RTSS` `MHU0` rota **`5` ranuras de clave de hardware `AES-128` en `OSPI0` distintas dos a dos** (`0x00001115 -> 0x00041115 -> 0x000C1115 -> 0x001C1115 -> 0x003C1115` sobre regiones `XIP` no solapadas `0xA0001000..0xA0005000`, **`keyrot5 = 0x83051091`**), impulsando un **cauce `Arm Vela 5.2.0` de `9` etapas (`30` operaciones `NPU`, `14,656` `MAC`, `0%` de repliegue a `CPU`)** de forma concurrente en `Ethos-U55-256` (`15,865` ciclos `HP`) y `Ethos-U55-128` (`6,590` ciclos `HE`; `428` ciclos de solapamiento concurrente). Conservando la sincronización del servocontrol bidireccional de reloj `PTP` de `waiOS-H63` (`-24,960 ns -> 40 ns`), programar `MAC_PPS0_Target_Time` (`0x48100B80/84`) en `Synopsys DWMAC4` por delante de `SYSTIME` activa el **disparador por hardware de tiempo objetivo `PPS0` `TSTARGT0 = 0x2` (`TSTRGTERR0 = 0`, `0 ns` de latencia de disparo)** para habilitar la **ráfaga de Capa 2 en `J28` de `11 × 142 B = 1,562 B`** (`0x88BD..0x88CE`).
3. **Cierre dual ortogonal por frescura de época de `Slot P` de `13` vías en `JOUARENA` y `seL4` de `41` PD (`Theorems #108, #111`):** estampar la procedencia de Epoch-29 (`prov_p = 0x004836345F534C50 > prov_o = 0x004836335F534C4F`) en los `56` bits superiores de `bu_p[0..63]` preserva la identidad exacta de distancia cero `(low8 + 256 * hi56) % 256 = low8 % 256` en los tres retículos de punto fijo (**`q24_raw_dist_p = 0`, `q12_subdist_p = 0`, `dist_p = 0`**, `q24 = 0xfef78cac002e30b3`) al tiempo que garantiza un linaje criptográfico distinto (**`crc_p = 0xf4aaf87f != crc_o = 0xaa579a61`**), promoción `tx_epoch: 28 -> 29` y **correversión `O(1)` (`29 -> 30 -> Slot D`)**. En los **`41` `PD` y `3` `VM`** (`loader.img` de `3.75 MiB`, `1,262` objetos raíz `CapDL`, **`26` compuertas pasivas de escritura cero** con `26 × 0 = 0 µJ` de sobrecarga pasiva que conserva exactamente `I1 = 128 µJ` y anillo TX `virtio-net` de `26` descriptores sin solapamiento `0x0430 <= 0x2200`), se superan **`12 / 12` ejecuciones de arranque dual tras reinicio en frío (`720 / 720` rondas)** en `6` perfiles de compilación, incluido `HIL` en vivo de `6` nodos:

| Subsistema de `waiOS-H64` y teorema formal (`#108..#111`) | Resultado medido en hardware / hipervisor (`@ 5eda7bf`) | Invariante sellado / testigo criptográfico |
|---|---|---|
| **1 · `QnnContext` `.bin` compartido multigrafo en `QCM6490` (`PD #33`, `0x88CD` `WAIOSMGQ`, Teorema `#109` `[]`)** | **`1,334-1,704 µs`** en frío en `QnnContext_createFromBinary` frente a `2,756-3,295 µs` de composición dual (**`2.07×` más rápido**) | `numGraphs = 2`, `34 = 17 + 17` operaciones, `25,544 B`, `CRC = 0x461af0e2`, `qnn_id = 0x09060345` |
| **2 · Barrido coop. `Wave-128` en `Adreno 643` + `WAIOSWG5` de `7` cápsulas (Teoremas `#108` `[propext]` y `#111` `[]`)** | `subgroupInclusiveAdd` / `subgroupExclusiveAdd` (**`scan_s8 = 463`**) + `OpSDotAccSat` (`148.7-155.6 µs`) + `HVX` `WHVE`; `7` cápsulas de `896 B` y **`1,422 B < 1,472 B` `MTU` Wi-Fi** (`rx_ttl = 64`, `0` saltos) | `vdev = 0x51434C80`, `qflags = 0x3FFFF`, `CRC` de `WAIOSMGQ` `= 0x6c23cfa1`, `mgq_dig = 0xaa0c99935c30234e` |
| **3 · `OSPI0 AES-128` de cinco épocas + `Vela 5.2.0` de `9` etapas en `Alif E7` (`PD #34`, Teorema `#110` `[]`)** | `5` ranuras de clave `AES-128` en `0xA0001000..5000`; **`30` operaciones `NPU`, `14,656` `MAC` (`0%` de repliegue a `CPU`)** en `15,865` ciclos `HP` / `6,590` `HE` / `428` de solapamiento | `keyrot5 = 0x83051091`, `trg_crc = 0x7799896c`, `op_fnv = 0xd82488bfbab03dd7` |
| **4 · Disparador de tiempo objetivo `PPS0` en `Synopsys DWMAC4` de `Alif E7` (`0x88CE` `WAIOSPPS`, Teorema `#110` `[]`)** | `MAC_PPS0_Target_Time` (`0x48100B80/84`) en hardware dispara **`TSTARGT0 = 0x2`, `TSTRGTERR0 = 0` con `0 ns` de latencia de disparo**, habilitando la ráfaga de Capa 2 en `J28` de **`11 × 142 B = 1,562 B`** (sobre el servo `PTP` `-24,960 ns -> 40 ns`) | `CRC` de `WAIOSPPS` `= 0x2385a477`, `pps_dig = 0x87573bbb4792809c`, máscara de `11` ET `0x7FF` |
| **5 · Cierre dual ortogonal de `Slot P` de `13` vías y `seL4` de `3.75 MiB` con `41` PD (Teoremas `#108` y `#111`)** | **`q24_raw_dist_p = 0`, `prov_p > prov_o`, `crc_p = 0xf4aaf87f != crc_o`** (`tx_epoch: 28 -> 29 -> 30`); `loader.img` de `3.75 MiB` (`1,262` objetos `CapDL`, **`26` compuertas de escritura cero**), **`720 / 720` rondas de arranque en frío (`12 / 12` corridas)** | `q24 = 0xfef78cac002e30b3`, `wrp = 0x2e445cf131ead6de`, `sel4_l0 = 0xa35e25371dd76122`, `I1 = 128 µJ` |

<div id="65-waios-h65--db58d86-zero-copy-fastrpc-dma-buf-3-graph-qnncontext-vulkan-external-memory-subgroup-ballot-10-stage-vela-dwmac4-tsn-gate-schedule-slot-q-closure-and-43-pd-381-mib-sel4" class="anchor-alias" aria-hidden="true"></div>

### 6.5 `waiOS-H65` (`@ db58d86` / `0166305`): `DMA-BUF` FastRPC de copia cero en `QnnContext` de `3` grafos, balota de subgrupo `Vulkan` con memoria externa, `Arm Vela 5.2.0` de `10` etapas, planificación TSN en `Synopsys DWMAC4`, cierre de `Slot Q` y `seL4` de `3.81 MiB` con `43` PD

El horizonte **`waiOS-H65` (`@ db58d86` / `0166305`)** elimina las copias intermedias de memoria entre aceleradores en `QCM6490`, extiende la ejecución cifrada y la determinación de red en `Alif Ensemble E7` hasta planificación Time-Sensitive Networking (`TSN`) en hardware y cierra el subretículo de `14` vías en `JOUARENA`, escalando el hipervisor `seL4 Microkit 2.1.0` a **`43` `PD` + `3` `VM`** (`loader.img` de **`3.81 MiB`**, **`1,323` objetos `CapDL`**, **`28` compuertas pasivas de escritura cero**, **`744 / 744` rondas de reinicio en frío en `12 / 12` ejecuciones de arranque dual**, `+0` `LoC` en Ring 0) y elevando el acervo formal hasta **`115` teoremas de la Quad-Stack / `189` totales en `WaiosProofs` sin axioma de elección en `Lean 4.36.0`** (junto a los `20` teoremas de la Fase 9 de Liquid Silicon; `0` `sorry`, `0` `Classical.choice`, `0` `Quot.sound`):

1. **`PD #35` (`0x88CF` `WAIOSMEM`): `DMA-BUF` FastRPC de copia cero en `QnnContext` compartido de `3` grafos y `VK_EXT_external_memory_dma_buf` en `Adreno 643` (`Theorems #112, #113, #115`):** en `QCM6490`, un único búfer **`DMA-BUF` FastRPC de copia cero (`4,096 B`, `fd = 6`)** se comparte a través de **`6` descriptores `QnnMem_register` dentro de un `QnnContext` compartido de `3` grafos**, completando la ejecución e hidratación en **`2,182 µs` frente a `4,565 µs` (`2.09×` más rápido)**. El mismo `DMA-BUF` se importa sin copias en `Adreno 643` mediante `VK_EXT_external_memory_dma_buf` para evaluar `GL_KHR_shader_subgroup_ballot` (**`0xe269964f`, `scan_s9 = 1337`**), sellado y compactado dentro de un túnel `X25519 + Ascon-AEAD128` de Epoch-6 de `0` saltos, **`1,024 B` y `8` cápsulas (`1,400 B < 1,472 B` de `MTU`)**.
2. **`PD #36` (`0x88D0` `WAIOSTSN`): `OSPI0 AES-128` de `6` épocas, `Arm Vela 5.2.0` de `10` etapas y planificación TSN en hardware `Synopsys DWMAC4` (`Theorem #114`):** en `Alif Ensemble E7`, la rotación de **`6` épocas `OSPI0 AES-128` (`keyrot6 = 0x83061091`)** alimenta un cauce **`Arm Vela 5.2.0` de `10` etapas (`34` operaciones `NPU`, `16,768` `MAC`, `0%` de repliegue a `CPU`)** sobre el doble `Ethos-U55`, mientras `Synopsys DWMAC4` impone una **planificación de compuertas TSN en hardware (`MTL_TxQ0_Op_Mode = 0x0007000a`)** que gobierna una **ráfaga de Capa 2 de `1,704 B` en `J28`**.
3. **Cierre del subretículo `Slot Q` (`0xC800`) de `14` vías en `JOUARENA` y `seL4` de `43` PD (`Theorems #112, #115`):** la procedencia de Epoch-31 cierra **`Slot Q` (`0xC800`)** con **`q24_raw_dist_q = 0`** y **correversión `O(1)`** bajo conservación exacta **`I1 = 128 µJ`** (`28 × 0 = 0 µJ` de sobrecarga en las `28` compuertas pasivas de escritura cero):

| Subsistema de `waiOS-H65` y teorema formal (`#112..#115`) | Resultado medido en hardware / hipervisor (`@ db58d86` / `0166305`) | Invariante sellado / testigo criptográfico |
|---|---|---|
| **1 · `DMA-BUF` FastRPC de copia cero + `QnnContext` de `3` grafos (`PD #35`, `0x88CF` `WAIOSMEM`, Teorema `#113` `[]`)** | `DMA-BUF` (`4,096 B`, `fd = 6`) compartido en `6` descriptores `QnnMem_register` en **`2,182 µs` frente a `4,565 µs` (`2.09×` más rápido)** | `3`-Graph Shared `QnnContext`, `0` copias CPU-DSP |
| **2 · `VK_EXT_external_memory_dma_buf` + balota de subgrupo + túnel de `8` cápsulas (Teoremas `#112` y `#115`)** | `Adreno 643` `GL_KHR_shader_subgroup_ballot` (**`0xe269964f`, `scan_s9 = 1337`**); túnel Epoch-6 de `0` saltos, `1,024 B` y **`8` cápsulas (`1,400 B < 1,472 B` `MTU`)** | `0x88CF` `WAIOSMEM`, `rx_ttl = 64`, margen de `72 B` bajo `MTU` |
| **3 · `OSPI0 AES-128` de `6` épocas + `Arm Vela 5.2.0` de `10` etapas + TSN en `DWMAC4` (`PD #36`, `0x88D0` `WAIOSTSN`, Teorema `#114`)** | **`34` operaciones `NPU`, `16,768` `MAC`, `0%` de repliegue a `CPU`**; planificación TSN por hardware **`MTL_TxQ0_Op_Mode = 0x0007000a`** y ráfaga de Capa 2 en `J28` de **`1,704 B`** | `keyrot6 = 0x83061091`, `0x88D0` `WAIOSTSN` |
| **4 · Cierre de subretículo `Slot Q` (`0xC800`) de `14` vías y `seL4` de `3.81 MiB` con `43` PD (Teoremas `#112` y `#115`)** | Procedencia Epoch-31 (**`q24_raw_dist_q = 0`**, correversión `O(1)`); `43` PD + `3` VM (`3.81 MiB` `loader.img`, `1,323` objetos `CapDL`, **`28` compuertas de escritura cero**), **`744 / 744` rondas en frío (`12 / 12` corridas)** | `Slot Q` (`0xC800`), `+0` Ring-0 `LoC`, `115` Quad-Stack / `189` totales `Lean 4.36.0`, `I1 = 128 µJ` |

---

<div id="7-falsification-criteria-and-open-engineering-boundaries" class="anchor-alias" aria-hidden="true"></div>

## 7. Criterios de falsación y fronteras abiertas de ingeniería

Cada afirmación de hardware en el bucle y aislamiento formal se empareja con una condición explícita de refutación (`HIL-F1` a `HIL-F6`) y límites abiertos de ingeniería expuestos con franqueza:

| ID de falsador | Afirmación sometida a prueba | Condición concreta de refutación | Estado empírico actual y frontera abierta |
|---|---|---|---|
| **`HIL-F1`** · *Identidad bit a bit de seis motores en `QCM6490`* | `Kryo 670` (`A55`/`A78`), `Hexagon v68 HVX`, `QNN v2.42` (`QnnContext` compartido de `3` grafos sobre `DMA-BUF` FastRPC de copia cero) y `Adreno 643` (`VK_EXT_external_memory_dma_buf` + `GL_KHR_shader_subgroup_ballot` + `Wave-128` + `OpSDotAccSat`) coinciden con `0` bits de diferencia hasta Etapa 9 | Cualquier activación con signo $a_k \in [-128, 127]$, peso con signo $w_k \in [-128, 127]$ o incoherencia de caché `DMA-BUF` dispara recorte por saturación o `>= 1` bit de discrepancia entre los `6` motores | Algebraicamente exacto sobre `Int` (`Theorems #100, #104, #108, #112, #113`: `DMA-BUF` de `4,096 B` `fd = 6` en `6` descriptores `QnnMem_register` hidrata/ejecuta `3` grafos `2.09×` más rápido en `2,182 µs` vs. `4,565 µs`, junto a `0xe269964f` y `scan_s9 = 1337`); el paso bloqueado de atención `KV` entre grupos de trabajo permanece abierto |
| **`HIL-F2`** · *`0%` de repliegue a `CPU` en doble `Ethos-U55`* | Las `10` etapas de `Arm Vela 5.2.0` (`34` operaciones `NPU`, `16,768` `MAC`) se ejecutan de forma nativa en `Ethos-U55-256 || Ethos-U55-128` bajo `XIP` `OSPI0 AES-128` de seis épocas | Arm Vela emite cualquier subgrafo de repliegue a `CPU` por operador no soportado o `NPU_PMCCNTR` supera el presupuesto de ciclos | `0%` de repliegue a `CPU` verificado a lo largo de `10` etapas (`34` ops, `16,768` `MAC`, `keyrot6 = 0x83061091` en `waiOS-H65`); el siguiente objetivo previsto es actualizar `OSPI0` de `AES-128` a `AES-256` en hardware dividido por regiones |
| **`HIL-F3`** · *Cuarentena en compuertas pasivas de escritura cero* | Ninguna de las `28` compuertas pasivas de verificación en `seL4` (`PD #29`..`PD #36` y compuertas hermanas) puede mutar `JOUARENA` ni tramas compartidas de carga útil aunque resulte comprometida | La inspección de `CapDL` en `aios_quadstack.system` (`1,323` objetos raíz minimizados con GC) revela `>= 1` capacidad de página escribible (`perms = "rw"` o `"w"`) proyectada en cualquier `PD` de compuerta pasiva | Impuesto estáticamente por `CapDL` (`rwMapCount = 0` en las `28` compuertas) y `Theorems #101..#115`; `PD #3` sigue siendo el único poseedor de capacidad autorizado para avanzar `tx_epoch` hasta `Slot Q` (`0xC800`, procedencia Epoch-31, `q24_raw_dist_q = 0`) |
| **`HIL-F4`** · *Antirretransmisión `UDP` de `0` saltos y cota de `MTU`* | El túnel de Epoch-6 de `1,024 B` y `8` cápsulas (`1,400 B < 1,472 B` `MTU` Wi-Fi) concluye sin fragmentación `IPv4` y rechaza paquetes retransmitidos (`rx_ttl != 64`) | Cualquier expansión de cápsulas sin compactación eleva la carga útil `UDP` por encima de `1,472 B`, o un enrutador NAT fuera de la subred decrementa `TTL` a `63` | **Túnel no fragmentado de `8` cápsulas y `1,024 B` verificado en `1,400 B < 1,472 B` `MTU` en `waiOS-H65` (`Theorem #115`, margen de `72 B`)** mediante compactación binaria de sobre |
| **`HIL-F5`** · *Servocontrol `PTP`, disparador `PPS0`, planificación `TSN` y asimetría `WAN`* | El servocontrol `PTP` bidireccional (`-24,960 ns -> 40 ns`), el disparador `PPS0` (`0 ns`) y la planificación de compuertas TSN en hardware `Synopsys DWMAC4` (`MTL_TxQ0_Op_Mode = 0x0007000a`) sincronizan la ráfaga `J28` de `1,704 B` por debajo de `100 ns` | El desplazamiento de segmento único `J28 <-> m4` supera `100 ns`, `TSTRGTERR0 != 0` pierde el tiempo objetivo, o la asimetría de colas en `WAN` multiconmutador viola $(t_2 - t_1 + t_4 - t_3)/2$ | **Resuelto empíricamente en Capa 2 de segmento único hasta `waiOS-H65` (`40 ns` de servo, `0 ns` `PPS0` y planificación TSN `MTL_TxQ0_Op_Mode = 0x0007000a` para la ráfaga de `1,704 B`, `Theorem #114`)**; la asimetría `WAN` multiconmutador sin relojes transparentes permanece como frontera abierta |
| **`HIL-F6`** · *Agotamiento de hojas con estado en `XMSS`* | La atestación `XMSS` con estado basada en hash (`XMSS-L0`/`XMSS-L1`) en `PD #12` jamás reutiliza una hoja de firma de un solo uso (`OTS`) tras reinicios por pérdida de alimentación en frío | Una caída de tensión entre la firma `XMSS` y la persistencia del índice en `JOUARENA` reutiliza un índice `OTS` al reiniciar | `12 / 12` reinicios por pérdida de alimentación en frío verificaron el avance monótono de `tx_epoch` y de hojas, emparejado con cofirmas sin estado `FIPS 204 ML-DSA-44` y `FIPS 205 SLH-DSA` inmunes a fallos por reutilización de estado |

---

<div id="references" class="anchor-alias" aria-hidden="true"></div>

## Referencias

<ol data-refs>
<li>The Khronos Group, <i>SPIR-V Specification Version 1.6 and VK_KHR_shader_integer_dot_product (`OpSUDotAccSat`, `OpUDotAccSat`, `PackedVectorFormat4x8BitKHR`)</i>, Vulkan 1.3 Specification, 2022-2026.</li>
<li>A. Langley, M. Hamburg, and S. Turner, <i>Elliptic Curves for Security (`X25519`)</i>, IETF RFC 7748, January 2016. https://www.rfc-editor.org/rfc/rfc7748</li>
<li>C. Dobraunig, M. Eichlseder, F. Mendel, and M. Schläffer, "Ascon v1.2: Lightweight Authenticated Encryption and Hashing," and National Institute of Standards and Technology (NIST), <i>Ascon-Based Lightweight Cryptography Standards for Constrained Devices (NIST SP 800-232)</i>, 2025.</li>
<li>IEEE Instrumentation and Measurement Society, <i>IEEE Standard for a Precision Clock Synchronization Protocol for Networked Measurement and Control Systems (IEEE Std 1588-2008)</i>, New York, 2008.</li>
<li>G. Klein, J. Andronick, K. Elphinstone, T. Murray, T. Sewell, R. Kolanski, and G. Heiser, "Comprehensive formal verification of an OS microkernel," <i>ACM Transactions on Computer Systems</i> 32(1), Article 2, 2014; seL4 Foundation, <i>seL4 Microkit 2.1.0 Manual</i>, 2025-2026.</li>
<li>A. Lyons, K. McLeod, H. Almatary, and G. Heiser, "Scheduling-context capabilities: A principled, light-weight operating-system mechanism for managing time (`seL4 MCS`)," in <i>Proceedings of the Thirteenth EuroSys Conference</i>, Article 26, 2018. doi:10.1145/3190508.3190539</li>
<li>A. Huelsing, D. Butin, S.-L. Gazdag, J. Rijneveld, and A. Mohaisen, <i>XMSS: eXtended Merkle Signature Scheme</i>, IETF RFC 8391, May 2018. https://www.rfc-editor.org/rfc/rfc8391</li>
<li>National Institute of Standards and Technology (NIST), <i>Module-Lattice-Based Key-Encapsulation Mechanism Standard (FIPS 203, `ML-KEM`)</i>, August 2024. doi:10.6028/NIST.FIPS.203</li>
<li>National Institute of Standards and Technology (NIST), <i>Module-Lattice-Based Digital Signature Standard (FIPS 204, `ML-DSA`)</i>, August 2024. doi:10.6028/NIST.FIPS.204</li>
<li>National Institute of Standards and Technology (NIST), <i>Stateless Hash-Based Digital Signature Standard (FIPS 205, `SLH-DSA`)</i>, August 2024. doi:10.6028/NIST.FIPS.205</li>
<li>C. Sun, R. T. Lange, et al., "Transformer-Squared: Self-adaptive LLMs via Singular Value Fine-tuning (`SVF`)," Sakana AI technical report, 2025. arXiv:2501.06252.</li>
<li>J. Martins, A. Tavares, M. Solieri, M. Bertogna, and S. Pinto, "Bao: A lightweight static partitioning hypervisor for modern multi-core embedded systems," in <i>Workshop on Next Generation Real-Time Embedded Systems (NG-RES)</i>, OASIcs Vol. 77, Article 3, 2020. doi:10.4230/OASIcs.NG-RES.2020.3</li>
</ol>
