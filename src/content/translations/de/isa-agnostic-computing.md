---
title: "Befehlssatzunabhängiges Rechnen jenseits des x86- und Arm-Duopols: Bitinvarianz über elf Architekturen hinweg bei Byte-Reihenfolge, Wortbreite und offenen Vektor-Fabrics"
deck: "Untersuchung, warum die Abhängigkeit von herstellerspezifischen Mathematikbibliotheken sowie implizite C++-Annahmen über Zeigerbreiten und Byte-Reihenfolge das Duopol der Prozessor-Befehlssatzarchitekturen (ISA) aufrechterhalten, sowie Nachweis kryptografischer Null-Bit-Ausgabeinvarianz über elf 32-Bit-, 64-Bit-, Little-Endian- und Big-Endian-Architekturen hinweg, die die untere Hälfte einer universellen Rechen-Sanduhr aufspannen."
lang: "de"
source: "isa-agnostic-computing"
complete: true
---

<div id="isa-agnostic-computing-beyond-the-x86-and-arm-duopoly-eleven-architecture-bit-invariance-across-endianness-word-width-and-open-vector-fabrics" class="anchor-alias" aria-hidden="true"></div>

*Überarbeitung e1f71e37, 1. Dezember 2026. Interaktive Brücken: [Hardware Constellation](/hardware-constellation/) · [Language Constellation](/constellation/). Daten und Code: [research.openie.dev/data/](/data/).*

> **Korrigiert am 8. Dezember 2026.** Eine Energieangabe, die dieses Papier für `Apple M3 Ultra` macht, ist die Schätzung des Betriebssystems für die Energie der Zentraleinheit (CPU) eines einzelnen Prozesses und umfasst nichts anderes. Angaben, die so nicht gelten, sind als zurückgezogen markiert.

<div id="abstract" class="anchor-alias" aria-hidden="true"></div>

## Zusammenfassung

Seit über zwei Jahrzehnten hat sich das universelle und beschleunigte Rechnen um zwei dominierende Ökosysteme von Befehlssatzarchitekturen (`ISA`) konsolidiert: `x86_64` auf Workstations und Servern von Advanced Micro Devices (`AMD`) und `Intel` sowie `AArch64` (`Arm`) in Mobilgeräten, Laptops und Cloud-nativen Prozessoren, flankiert von herstellergebundenen Software-Stacks für Grafikverarbeitungseinheiten (`GPU`). Die gängige Meinung führt die schleppende Verbreitung offener Standards (`RISC-V`, `OpenPOWER`, `OpenSPARC`), von Grund auf neu entworfener souveräner Architekturen (`LoongArch64`), räumlicher Kachelnetze (`Tensix`, `Maverick-2`, Entwürfe mit Sprachverarbeitungseinheit (`LPU`) und Wafer-Scale Engine (`WSE`)) sowie von Processing-in-Memory-Architekturen in dynamischem Speicher mit wahlfreiem Zugriff (`DRAM-PIM`) allein auf die Reife des Siliziums zurück. Eine Prüfung produktiver Laufzeitumgebungen für maschinelles Lernen, Datenbanken und Systemsoftware legt jedoch eine präzisere strukturelle Ursache frei: **eine künstliche Softwarebarriere, geschaffen durch nicht fixierte Gleitkommabibliotheken einzelner Hersteller (`CUDA`, `oneDNN`, `Accelerate`) sowie implizite `C`/`C++`-Annahmen über `64`-Bit-Zeigerbreiten und ein Speicherlayout in Little-Endian-Reihenfolge (`LSB`)**. Wann immer die Inbetriebnahme eines neuen Prozessors das Portieren von Millionen Zeilen handoptimierter Assembler-Mathematik-Kernels und die Fehlersuche in stillschweigender Byte-Reihenfolge-Serialisierungs- oder Reduktionsdrift erfordert, bleibt Herausforderer-Silizium an Tag 0 ausgesperrt, ungeachtet seiner physikalischen Energieeffizienz.

Diese Arbeit gibt einen Überblick über die **fünf globalen Hardwarewellen**, die das Duopol von `x86` und `Arm` in den Jahren `2025-2026` herausfordern, und evaluiert die deterministische Laufzeitumgebung `waiOS` + `JouleDB` (`#![no_std]`, `#![forbid(unsafe_code)]`) über einen **kompilierten Elf-Architekturen-Binärprüflauf** (`waiOS-H32`). Über drei physische Hosts (`Apple M3 Ultra` `Mach-O 64b arm64`, `AMD Zen 5` im Executable and Linkable Format (`ELF`) `64b LSB x86-64` und `NVIDIA` (`Blackwell`-Architektur) `Jetson Thor` `ELF 64b LSB aarch64`) sowie acht für Fremd-`ISA`s kompilierte `ELF`-Ziele (`64`-Bit-RISC-V (`RV64`) mit Emission von **`632` nativen Vektor- und Bitmanipulationsbefehlen des Application Profile 2023 (`RVA23`) mit Vector Extension (`RVV`) `1.0` + `Zbb`**, `LoongArch64` mit `128`-Bit-Single-Instruction-Multiple-Data (`SIMD`) der Loongson Extension (`LSX`), Little-Endian-(`LE`)-`OpenPOWER`, Big-Endian-(`BE`)-`OpenPOWER`, Big-Endian-`Z s390x BE` von International Business Machines (`IBM`), Big-Endian-Scalable Processor Architecture (`SPARC`) `V9 BE`, `32`-Bit-`x86 i686` und `32`-Bit-`Arm ARMv7`) hinweg versiegelt jedes Ziel **exakt denselben kryptografischen `256`-Bit-Hash (`BLAKE3`) und Merkle-Wurzel-Digest nach Secure Hash Algorithm (`SHA-256`)**: `840d67d0abe05af8ed3e958e70508de0a59c858a6b2f2bfe8c32e2652d18956d` (`0` Bit Ausgabedrift über neuronale `Block64-QAT`-`Q24`-Inferenz, `E8`-Gosset-Gitterdecodierung, Weight-Synapse-(`JSYN-v1`)-Container, `10,000`-dimensionalen assoziativen `BinaryHV`-Abruf und `Ed25519`-Signaturen hinweg). Platziert unterhalb von [`/constellation/`](/constellation/) (`270` verifizierte Oberflächengrammatiken, oberhalb abgebildet auf `131` universelle Konstrukte), vollendet die Hardwareinvarianz über `11` `ISA`s + `14` Fabrics eine **universelle Rechen-Sanduhr**, in der sich jede Programmiersprache ohne Herstellerbindung deterministisch auf jedes bistabile oder physikalische Substrat absenken lässt.

**Mit einfachen Worten**

1. Neue quelloffene und spezialisierte Computerchips (`RISC-V`, `OpenPOWER`, `LoongArch`, In-Memory-`DRAM`-Prozessoren und räumliche Datenfluss-Arrays) setzen sich nicht nur deshalb schwer durch, weil Chipdesign anspruchsvoll ist, sondern weil gängige Software für künstliche Intelligenz (`AI`) und Systemtechnik insgeheim `Intel`-/`AMD`- oder `Arm`-Chiplayouts, `64`-Bit-Zeiger, Little-Endian-Byte-Reihenfolge und herstellerspezifische Mathematikbibliotheken voraussetzt.
2. Indem das zentrale Rechen- und Datenbanksubstrat (`waiOS` + `JouleDB`) in speichersicherem `#![no_std]`-Rust mit explizitem Wire-Endian-Framing und exakten algebraischen Ringen (`Q24`, `E8`-Gittern, `10,000`-Bit-Hypervektoren und `Ring R8`) geschrieben wird, führt jeder Chip, der addieren, schieben, Exklusiv-ODER (`XOR`) berechnen und Bits zählen kann, den gesamten Stack bereits an Tag 0 ohne jegliche maßgeschneiderte Assembler-Portierung aus.
3. Kompiliert und ausgeführt über **elf verschiedene Prozessorziele** hinweg, darunter `32`-Bit- und `64`-Bit-Wörter, sowohl Little-Endian- als auch Big-Endian-Byte-Reihenfolgen (`s390x`, `SPARC V9`, `OpenPOWER BE`) sowie offene `RISC-V RVA23`-Vektorbefehle, erzeugen alle elf Ziele **exakt denselben kryptografischen `256`-Bit-Hash (`840d67d0...956d`)** und decken dabei sogar einen verborgenen Gleitkommafehler in einem älteren Mainframe-Emulator auf, während die Ganzzahlpipeline zu `100%` exakt blieb.

<div id="terms-and-evidence-labels" class="anchor-alias" aria-hidden="true"></div>

## Begriffe und Evidenzkennzeichnungen

<ul id="terms">
<li>ISA, CPU, GPU, NPU, TPU, LPU, RDU, DPU, QPU, SNN, MCU, FPGA, CGRA, ASIC, VLIW, OoO, IPC, ROB: Befehlssatzarchitektur, zentrale Verarbeitungseinheit, Grafikverarbeitungseinheit, neuronale Verarbeitungseinheit, Tensorverarbeitungseinheit, Sprachverarbeitungseinheit, rekonfigurierbare Datenflusseinheit, Datenverarbeitungseinheit (bzw. `UPMEM`-DRAM-Verarbeitungseinheit, wo vermerkt), Quantenverarbeitungseinheit, gepulstes neuronales Netz (spiking neural network), Mikrocontrollereinheit, feldprogrammierbares Gate-Array, grobgranulares rekonfigurierbares Array, anwendungsspezifische integrierte Schaltung, Very Long Instruction Word, Out-of-Order-Ausführung, Befehle pro Taktzyklus und Reorder-Puffer</li>
<li>LSB, MSB, LE, BE, ELF, EABI5, ABI, IEEE, ULP, TCG, QEMU, BMC, NDA, OSS, OSL, ESA: niedrigstwertiges Byte zuerst (Little-Endian), höchstwertiges Byte zuerst (Big-Endian), Little-Endian, Big-Endian, Executable and Linkable Format (`ELF32`, `ELF64`), Embedded Application Binary Interface Version 5, binäre Anwendungsschnittstelle, Institute of Electrical and Electronics Engineers (`IEEE-754`), Einheit an der letzten Stelle (unit in the last place), Tiny Code Generator, Quick Emulator, Baseboard Management Controller, Geheimhaltungsvereinbarung (non-disclosure agreement), quelloffene Software, Open Source Lab (Oregon State University) und Europäische Weltraumorganisation</li>
<li>RV64, RV64GC, RVA23, RVV, RVM, LA64, LSX, LASX, LBT, SW64, E2K, VSX, MMA, VIS, AVX, SSE, NEON, SVE2, SME2, AMX: 64-Bit-RISC-V, komprimiertes universelles RISC-V-Profil, RISC-V Application Profile 2023 (`RVA23`), RISC-V-Vektorerweiterung (`RVV 1.0`), RISC-V-Matrixerweiterung, 64-Bit-LoongArch, `128`-Bit- und `256`-Bit-SIMD-Erweiterungen von Loongson, Loongson Binary Translation, 64-Bit-Sunway-Architektur, VLIW-Architektur Elbrus 2000, OpenPOWER Vector Scalar Extension, Matrix-Multiply Assist, SPARC Visual Instruction Set, Advanced Vector Extensions, Streaming SIMD Extensions, Arm Advanced SIMD, Scalable Vector Extension 2, Scalable Matrix Extension 2 und Advanced Matrix Extensions</li>
<li>PIM, DRAM, SRAM, MRAM, WRAM, HBM, DDR4, DIMM, PCIe, NoC, CFU, RTL, VHDL, ICA, TSU, TOPS: Processing-in-Memory, dynamischer Speicher mit wahlfreiem Zugriff, statischer Speicher mit wahlfreiem Zugriff, magnetoresistiver Speicher mit wahlfreiem Zugriff, Arbeitsspeicher (`UPMEM`), High Bandwidth Memory, synchrones Double Data Rate 4 DRAM, Dual In-Line Memory Module, Peripheral Component Interconnect Express, Network-on-Chip, Custom Function Unit (eng gekoppelte `FPGA`-Kernerweiterung), Register-Transfer-Ebene, VHSIC Hardware Description Language, Intelligent Compute Architecture (`NextSilicon`), Thermodynamic Sampling Unit (`Extropic`) und Tera-Operationen pro Sekunde</li>
<li>WAIOS, RCE, JSYN, LUT, LUT6, QAT, BPW, Q24, HV, R0, R1, R2, R3, R4, R5, R6, R7, R8, XOR, POPCNT: Hardware-Invariant Operating Substrate (`waiOS`), Reality Code Engine, Gewichtssynapsen-Format von `JouleDB` (`JSYN-v1`), Nachschlagetabelle (`JouleBit-LUT6`), quantisierungsbewusstes Training (`Block64-QAT`), Bits pro Gewicht, vorzeichenbehafteter 40.24-Festkommaring, Hypervektor (`BinaryHV`), kanonische algebraische/physikalische Ringe von `waiOS` (`R0` bis `R8`), Exklusiv-ODER und Populationszählung</li>
<li>BLAKE3, SHA, XNU, AMU, RAPL, TI, INA238, DC, CUDA, LLVM, VLA, VLEN, SYCL, HIP, TVM, MLIR, CIRCT, IREE, EDA, FRAM, CRC, GF, FIPS, C, ISA-F1: kryptografischer 256-Bit-Hash `BLAKE3`, Secure Hash Algorithm (`SHA-256`), hybrider macOS-Kernel (`XNU`), Energiezähler der Apple Activity Monitor Unit, On-Chip-Energiezähler Running Average Power Limit, Texas Instruments (Gleichstromschienen-Leistungsmonitor `INA238`), Gleichstrom, Compute Unified Device Architecture, Compiler-Infrastruktur Low Level Virtual Machine, vektorlängenagnostisch, Hardware-Vektorregister-Bitlänge (`VLEN`), heterogene Khronos-C++-Programmierschicht (`SYCL`), Heterogeneous-Compute Interface for Portability, Tensor Virtual Machine (`Apache TVM`), Multi-Level Intermediate Representation, Circuit IR Compilers and Tools, Intermediate Representation Execution Environment (`MLIR-IREE`), Entwurfsautomatisierung elektronischer Systeme, ferroelektrisches RAM, zyklische Redundanzprüfung, Galois-Körper (`GF(2^255 - 19)`), Federal Information Processing Standards (`FIPS 180-4`), Programmiersprache C und Falsifikator-Präfix der Studie zum befehlssatzunabhängigen Rechnen (`ISA-F1` bis `ISA-F5`)</li>
<li>RV64IM, RV32IMAC, ARM64, SVE, TMUL, POWER, POWER10, SPARC, LEON, LEON4, GR740, CVA6, XCK26, KV260, XC7A100T, XC7A200T, QCM6490, DK, E7, EM, RV1, ROMA, ITX: 64-Bit- und 32-Bit-RISC-V-Profile (`RV64IM`, `RV32IMAC`), 64-Bit-Arm (`ARM64`), Scalable Vector Extension, Tile Matrix Multiply (`Intel AMX TMUL`), Serverarchitektur IBM `POWER` / `POWER10`, Scalable Processor Architecture (`SPARC V9`, strahlungsgehärtete Kerne `LEON` / `LEON4` / `GR740`), anwendungsklassiger RISC-V-Kern `CVA6` der ETH Zürich, Xilinx-FPGAs `Kria KV260` (`XCK26`) und `Artix-7` (`XC7A100T` / `XC7A200T`), Qualcomm `QCM6490`, Alif Ensemble `DK-E7`, Bare-Metal-RISC-V-Server Scaleway `EM-RV1`, DeepComputing `DC-ROMA III` und Mini-`ITX`-Mainboard-Formfaktor</li>
<li>AMD, NVIDIA, AGX, IBM, SK, ETH, UCB, DARE, TT, ANT, WSE, AI, HPC, SDK, TCB, PD, DSP, HVX, WGSL, SPIR, PTX, DPC, BLAS, RNS, INT8, INT4, BF16, FP16, FP32, FMA, CMOS, DFF, PE, ZKP, TEE, KV, WLIQKV01, PMIC, GGUF, WASM, KB, MB, GB, TB: Advanced Micro Devices, beschleunigtes Rechnen von NVIDIA (`Jetson AGX`), International Business Machines, `SK Hynix`, Eidgenössische Technische Hochschule Zürich (`ETH`), University of California Berkeley (`ELF`-Maschinenkennung `UCB`), European High-Performance Computing Digital Autonomy with RISC-V in Europe (`DARE`), Tenstorrent (`TT-Metalium`), photonische Prozessoren von `Q.ANT`, Cerebras Wafer-Scale Engine (`WSE-3`), künstliche Intelligenz, Hochleistungsrechnen, Software Development Kit, vertrauenswürdige Rechenbasis (trusted computing base), `seL4`-Schutzdomäne, digitaler Signalprozessor, Hexagon Vector Extensions, WebGPU Shading Language, Standard Portable Intermediate Representation (`SPIR-V`), Parallel Thread Execution, Data Parallel C++ (`DPC++`), Basic Linear Algebra Subprograms, Restklassensystem (residue number system), 8-Bit- und 4-Bit-Ganzzahlen, Brain Floating Point 16, 16-Bit- und 32-Bit-Gleitkomma, verschmolzene Multiplikation-Addition (fused multiply-accumulate), komplementärer Metall-Oxid-Halbleiter, D-Flipflop, Verarbeitungselement (`liquid_silicon_pe`), Zero-Knowledge-Beweis, vertrauenswürdige Ausführungsumgebung, Key-Value-Attention-Cache, Wire-Header für disaggregierten Ganzzahl-`KV`-Cache, integrierte Energiemanagementschaltung (`qcom_pmic`), GPT-Generated Unified Format, WebAssembly (`wasm32-wasip1`), Kilobyte, Megabyte, Gigabyte und Terabyte</li>
</ul>

Jede quantitative Angabe in dieser Studie trägt eine explizite quellenepistemologische Kennzeichnung, und jedes Ausführungsziel trennt physische Hardware-Leistungsmessungen strikt von funktionaler Fremd-`ISA`-Konformität (`measured_j ⊥ reported_j ⊥ est_j ⊥ unmetered`):

| Kennzeichnung | Epistemischer Geltungsbereich |
|---|---|
| **Projektion** (`Projection`) | Ein zukunftsgerichtetes Roadmap-Szenario unter ausgewiesenen Annahmen zu Silizium-Tape-outs oder Standardübernahmen |
| **Herstellerangabe** (`Company-reported`) | Eine Chipspezifikation, Takt-/Kernzahl oder SDK-Fähigkeit, die von einem Halbleiterhersteller oder Konsortium ohne unabhängiges externes Audit angegeben wird |
| **Pflichtmeldung** (`Filed`) | Eine ratifizierte Spezifikation oder öffentliche institutionelle Förderbekanntmachung (etwa `RISC-V International RVA23` oder `EuroHPC DARE`) |
| **Literatur / Berichtet** (`Literature / Reported`) | Eine begutachtete Studie aus Rechnerarchitektur oder Compilerbau externer Forschender |
| **Gemessen** (`Measured`) | Eine deterministische Inspektion kompilierter Binärdateien (`llvm-objdump`, `readelf`), ein kryptografischer `BLAKE3`- / `SHA-256`-Merkle-Digest oder eine physische Host-Energiemessung aus reproduzierbaren Artefakten von Open Interface Engineering (`h32_alt_isa_revolution_gauntlet.rs`, `results/h32_alt_isa_revolution_proof.json`; `Signed Provenance · Self-Checked`). Unter `QEMU`-Benutzer-/Systememulation ausgeführte Fremd-`ISA`-`ELF`-Ziele sind explizit als **`unmetered`** gekennzeichnet (`board_metered: false`; geprüft wird funktionale `ISA`-, Byte-Reihenfolge- und Wortbreitenkonformität, niemals emulierte Energie), während physische Systeme wie `NVIDIA Jetson Thor` (`TI INA238` `measured_j`), `AMD Zen 5` (`Linux RAPL` `reported_j`) und `Apple M3 Ultra` (`XNU AMU` `reported_j`) kalibrierte Hardware-Telemetrie tragen |

---

<div id="1-deconstructing-the-artificial-software-barrier-protecting-the-x86-and-arm-duopoly" class="anchor-alias" aria-hidden="true"></div>

## 1. Dekonstruktion der künstlichen Softwarebarriere zum Schutz des `x86`- und `Arm`-Duopols

<div id="11-three-hidden-assumptions-that-lock-modern-software-to-two-cpu-families" class="anchor-alias" aria-hidden="true"></div>

### 1.1 Drei verborgene Annahmen, die moderne Software an zwei `CPU`-Familien ketten

Warum sind von Grund auf neu entworfene Prozessoren, selbst offene Standardarchitekturen auf modernen Halbleiterfertigungsstufen, bei Arbeitslasten aus künstlicher Intelligenz (`AI`), Datenbanken und Systemtechnik regelmäßig mehrjährigen Verzögerungen bei der Software-Inbetriebnahme ausgesetzt? Eine Inspektion gängiger `C++`- und `Python`-Stacks (`PyTorch`, `TensorFlow`, `vLLM`, `llama.cpp`, RocksDB und eingebetteter Middleware) isoliert drei allgegenwärtige Software-Antimuster:

1. **Kombinatorische Explosion herstellerspezifischer Kernels pro `ISA` ($M \times N$ handgeschriebene Kernels).** Gängige Stacks für Inferenz und lineare Algebra stützen sich auf Millionen Zeilen architekturspezifischer Assembler-Intrinsics (`CUDA PTX`, `Intel oneDNN` `AVX-512`/`AMX`, `Arm Compute Library` `NEON`/`SVE`, `Apple Accelerate`). Die Unterstützung von $M$ Quantisierungs- bzw. Operatorvarianten über $N$ Prozessorarchitekturen hinweg erfordert die Erstellung und Pflege von $O(M \times N)$ unsicheren Assembler-Backends. Jede Herausforderer-`ISA` ohne eigenes 50-köpfiges Kernel-Team führt unoptimierte skalare Rückfallschleifen aus, die um den Faktor `10×-100×` hinter der Leistungsfähigkeit des Siliziums zurückbleiben.
2. **Implizite Little-Endian-(`LSB`)-Speicherumdeutung (`reinterpret_cast`-Typumdeutungsrisiken).** Herkömmliche `C`/`C++`-Tensor-Loader (`GGUF`, flache `mmap`-Strukturen, `Protobuf`-Schnellpfade) wandeln rohe Datei- oder Socket-Bytezeiger regelmäßig direkt in `uint32_t*`, `uint64_t*` oder `float*` um und setzen dabei Little-Endian-Hostspeicher voraus. Auf Big-Endian-(`MSB`)-Architekturen in Unternehmen, Telekommunikation und Luft- und Raumfahrt (`IBM Z s390x`, `OpenPOWER BE`, `OpenSPARC V9 / LEON`) bringen gegenüber der Byte-Reihenfolge blinde Zeigerumwandlungen stillschweigend jedes Gewicht, jede Headerlänge und jeden Hash-Zustand durcheinander.
3. **Implizite `64`-Bit-Zeigerbreite (`usize == 64`-Abschneidung und Hash-Drift).** Systeme, die `usize`-Längen ohne kanonisches `u64`-Framing (`to_le_bytes()`) direkt hashen oder virtuelle Arenen von `> 4 GiB` voraussetzen, lassen sich auf eingebetteten, industriellen und strahlungstoleranten `32`-Bit-Zielen (`i686`, `ARMv7`, `RV32IMAC`, `32`-Bit-`DRAM`-`DPU`s von `UPMEM`) nicht kompilieren oder erzeugen abweichende Digests.

<div id="12-three-testable-hypotheses-h1-to-h3" class="anchor-alias" aria-hidden="true"></div>

### 1.2 Drei überprüfbare Hypothesen (`H1` bis `H3`)

Wir formulieren und prüfen drei Hypothesen in aufsteigender Reihenfolge:

- **`H1` (Hypothese der driftfreien Elf-Architekturen-Invarianz):** Die Formulierung von neuronaler Inferenz (`Block64-QAT` `Q24`), optimalen Kugelpackungs-Gitterquantisierern (`E8`), assoziativen Hypervektoren (`10,000`-Bit-`BinaryHV`), Gewichtscontainern (`JSYN-v1`) und kryptografischen Merkle-Belegen in `#![no_std]`- und `#![forbid(unsafe_code)]`-konformem Rust über explizitem kanonischem Little-Endian-Wire-Framing liefert **identische `256`-Bit-`BLAKE3`- und `SHA-256`-Merkle-Digests (`0` Bit Drift)** über `11` kompilierte Architekturen hinweg, die `32`-Bit- und `64`-Bit-Wörter sowie `LSB`- und `MSB`-Byte-Reihenfolgen umfassen.
- **`H2` (Hypothese der offenen Vektor-Autovektorisierung ohne Intrinsics):** Da die inneren Schleifen von `waiOS` (`JouleBit-LUT6`, `Block64`, `BinaryHV` `XOR + POPCNT`) aus reinen datenparallelen Ganzzahl-Slice-Faltungen ohne Zeiger-Aliasing bestehen (`&[u64]`- / `&[u8]`-Borrow-Disziplin), senkt `rustc`/`LLVM` *exakt denselben portablen Rust-Quelltext* automatisch in **`632` native Vektor- und Bitmanipulationsbefehle für `RISC-V RVA23` (`RVV 1.0` + `Zbb`)** sowie `128`-Bit-`SIMD`-Befehle für `LoongArch64` `LSX` mit `0` zielspezifischen `unsafe`-Intrinsics ab.
- **`H3` (Hypothese der universellen Rechen-Sanduhr):** Die Kopplung von [`/constellation/`](/constellation/) (`270` verifizierte Oberflächensprach-Grammatiken $\to$ `131` Konstrukte) oberhalb kanonischer deterministischer `Form`-Objekte und der Ringe `R0` bis `R8` mit [`/hardware-constellation/`](/hardware-constellation/) (`11` `CPU`-`ISA`s + `14` Beschleunigerfamilien) unterhalb reduziert eine $O(L \times F)$-Portierungsmatrix aus Sprachen mal Hardware auf $O(L + F)$ lineare Projektionen.

---

<div id="2-five-wave-global-taxonomy-of-architectures-beyond-x86-and-arm-20252026" class="anchor-alias" aria-hidden="true"></div>

## 2. Globale Fünf-Wellen-Taxonomie der Architekturen jenseits von `x86` und `Arm` (`2025-2026`)

Ein Überblick über das weltweite Prozessordesign über offene Standards, souveräne Programme, Startups für räumliches Rechnen, Speicherhersteller und rekonfigurierbare Logik hinweg zeigt fünf klar unterscheidbare Architekturwellen (`Literature / Reported`, `Filed` und `Company-reported`):

| Globale Welle | Repräsentative `ISA`s, Chips und Organisationen (`2025-2026`) | Vektor-, Matrix- und Speicherprimitive | Reife der Rust- / `Linux`-Toolchain und offene Grenze |
|---|---|---|---|
| **Welle 1 · Offene lizenzgebührenfreie Universal-`CPU`-`ISA`s** | **`RISC-V RVA23`** [1] (`DeepComputing`-Mainboards für Framework 13, `SpacemiT K3`, `Tenstorrent Ascalon` `8`-fach `OoO`, `AheadComputing`, `Ventana Veyron V2`, `OpenXiangShan Kunminghu-v3` [2], `EuroHPC DARE`); **`OpenPOWER v3.1`** [3] (`IBM POWER10/11`, `Raptor Talos II`/`Blackbird` mit Blob-freiem Open-`BMC`, `Microwatt`); **`OpenSPARC V9 / LEON4 / NOEL-V`** (Weltraumsilizium `GR740` von `Frontgrade Gaisler`) und **`J-Core`** (`SuperH`) | `RVA23` schreibt **`RVV 1.0`** (`128-1024b`), **`Zbb`** (`cpop`) und **`Zvbb`** (`vcpop.v`) verbindlich vor; `OpenPOWER` bietet `128b` `VSX` + kerninternes **`MMA`** (`INT8`/`INT4`/`BF16`); `SPARC VIS` | Offizielles Rust Tier-2 (`riscv64gc`, `powerpc64le`, `powerpc64`, `sparc64`). `RVA23`-Silizium (`2025-2026`) schließt die Vektorlücke älterer Vor-`RVA23`-Platinen; `OpenPOWER` überzeugt bei eigentümerprüfbaren Servern (`OSU OSL`), hat aber keine Laptop-Formfaktoren; `LEON` zielt auf strahlungsgehärtete `ESA`-Avionik |
| **Welle 2 · Souveräne Clean-Sheet-`CPU`-`ISA`s** | **`LoongArch64` (`LA64`)** [4] (`Loongson 3A6000`, Desktop-Chip `3B6600`, Server-Chip `3C6000` mit `16-64c`, SoC `2K3000`); **`SW64`** (`SW26010-Pro` `384`-Kern-Scratchpad-HPC); **`Elbrus E2K`** (explizites `VLIW` mit `25` Op./Zyklus) | `LoongArch` **`LSX`** (`128b` `SIMD`, `vpcnt`) + **`LASX`** (`256b` `SIMD`) + `LBT`; `SW64` `512b` `SIMD` + Kern-Scratchpads | **`loongarch64-unknown-linux-gnu` ist offizielles Rust Tier-2** (`Linux 5.19+`, Upstream-`LLVM`, kommerzielle Platinen für `~\$260-\$420` ohne `NDA`); dagegen bleiben `SW64` und `E2K` durch geschlossene regionale Compiler-Forks eingeschränkt |
| **Welle 3 · Räumliche, Kachelnetz- und Laufzeit-Datenfluss-`ISA`s** | **Tenstorrent `Tensix`** (`Wormhole n150/n300`, `Blackhole`, offenes `TT-Metalium` [5]); **NextSilicon `Maverick-2`** (`5 nm` `ICA`); **Groq `LPU`** [6]; **Cerebras `WSE-3`**; **SambaNova `RDU`**; **Mill Computing** Belt-`ISA` | Beseitigt `40%-60%` `OoO`-Siliziumsteuer für Registerumbenennung/`ROB`/Kohärenz: `Tensix` vereint `5` kleine `RISC-V`-Kerne + `1.5 MB` `SRAM` + `2D`-`NoC` pro Kachel; `LPU`/`WSE-3` streamen deterministisch `230 MB-44 GB` `SRAM` | Ideale Passung für `Block64`-Kacheln von `waiOS` mit `0.461-1.45 BPW`, die zu `100%` in das kacheleigene `SRAM` passen, bei `0` externem `DRAM`-Verkehr |
| **Welle 4 · Processing-in-Memory (`PIM`) und `R7`-Orakel** | **`UPMEM` `DRAM-PIM`** [7] (`2,560` unabhängige mehrfädige `32`-Bit-`RISC`-`DPU`s innerhalb von `DDR4`-`DIMM`s, `64 KB` `WRAM`/Kern, `> 2 TB/s` interne Bandbreite); `SK Hynix AiM` / `Samsung HBM-PIM`; `SynSense Xylo`, `Loihi 2`, `Extropic TSU`, `Q.ANT`, `IonQ`/`QuEra` | Upstream-`LLVM` `dpu-upmem-dpurte-clang` kompiliert `#![no_std]`-Code direkt auf `2,560` Speicherbank-Kerne; physikalische Sampler schlagen `R7`-Kandidaten vor | `UPMEM` beseitigt den CPU-Speicherbus-Engpass bei `10,000`-dimensionalem `BinaryHV` `XOR + POPCNT` in `JouleDB` sowie übertragsfreiem `R4`-`RNS`; physikalische `R7`-Sampler rasten über Ganzzahl-Tore auf `H_res = 0` ein |
| **Welle 5 · Offene `FPGA`-Soft-Cores + maßgeschneiderte `CFU`s** | **`VexRiscv` / `NaxRiscv`** [8], **ETH Zürich `CVA6`**, **`Microwatt` `OpenPOWER`**, synthetisiert auf ausgelieferten Platinen `AMD Kria KV260` (`XCK26`) und `Artix-7` (`XC7A100T` / `XC7A200T`) | Eng gekoppelte `RISC-V` Custom Function Units (`CFU`s), die `JouleBit-LUT6` / `BenesLUT6` in `1` Taktzyklus ausführen | `0` Kosten für eigene `ASIC`-Tape-outs; die offene Toolchain `Yosys + nextpnr` (`openXC7`) macht proprietäre `EDA`-Lizenzserver überflüssig |

---

<div id="3-the-eleven-architecture-compiled-binary-gauntlet-waios-h32" class="anchor-alias" aria-hidden="true"></div>

## 3. Der kompilierte Elf-Architekturen-Binärprüflauf (`waiOS-H32`)

<div id="31-cross-endian-lsbmsb-cross-word-width-3264-bit-and-multi-isa-verification-h1--h2" class="anchor-alias" aria-hidden="true"></div>

### 3.1 Verifikation über Byte-Reihenfolgen (`LSB`/`MSB`), Wortbreiten (`32`/`64`-Bit) und mehrere `ISA`s hinweg (`H1` und `H2`)

Um `H1` und `H2` ohne quelltextseitige `#cfg`-Behelfslösungen oder zielspezifische Toleranzen zu prüfen, wurde die einzelne `#![no_std]`- und `#![forbid(unsafe_code)]`-konforme Arbeitslast `h32_alt_isa_revolution_gauntlet.rs` in native `Mach-O`- sowie statische `Linux`-`ELF32`/`ELF64`-Binärdateien für **elf verschiedene Architekturziele** (`3` physische Silizium-Labor-Hosts + `8` Fremd-`ISA`-Ziele) kompiliert und Ende-zu-Ende ausgeführt (`Measured`, versiegelt in `results/h32_alt_isa_revolution_proof.json`):

![Elf-Architekturen-Matrixdiagramm mit kompiliertem Binärformat, ISA-Familie, 32-Bit- gegenüber 64-Bit-Wortbreite, Little-Endian-LSB- gegenüber Big-Endian-MSB-Byte-Reihenfolge, Vektor- und Bitmanipulationsprofil einschließlich 632 nativer RISC-V-RVA23-Befehle mit RVV 1.0 + Zbb, sequenziellem f32-Kosinus-Audit (Isolierung des TCG-Fehlers in QEMU 5.1.0 s390x gegenüber 10/10 exakten 0.999940) sowie 11/11 bitidentischem 256-Bit-BLAKE3- und SHA-256-Merkle-Digest 840d67d0abe05af8ed3e958e70508de0a59c858a6b2f2bfe8c32e2652d18956d, unter expliziter Trennung physischer measured_j/reported_j-Werte von unmetered-Fremdzielen.](/figures/isa-agnostic-computing/eleven-isa-endian-matrix.svg)

*Abbildung 1. Invarianzmatrix der kompilierten `Mach-O`- / `ELF`-Binärdateien über elf Architekturen (`waiOS-H32`). Jedes `32`-Bit-, `64`-Bit-, Little-Endian-(`LSB`)- und Big-Endian-(`MSB`)-Ziel versiegelt denselben `256`-Bit-`BLAKE3`- + `SHA-256`-Merkle-Digest `840d67d0...52d18956d` (`0` Bit Ausgabedrift). Fremde `QEMU`-Ziele tragen `unmetered`-Konformitätskennzeichnungen und sind strikt von der Hardware-Telemetrie physischer Hosts getrennt. Eine [PNG-Kopie](/figures/isa-agnostic-computing/eleven-isa-endian-matrix.png) wird bereitgestellt.*

| Ziel-Nr. und Binärformat | `ISA`-Familie | Wort / Endian | Vektor- und Bitmanipulationsprofil | Telemetriebereich | `f32`-Kosinus-Audit | `Q24` + `E8` + `BinaryHV` + Merkle-`BLAKE3` |
|---|---|---|---|---|---|---|
| **1 · `Apple M3 Ultra`** (`Mach-O 64b arm64`) | Arm `AArch64` | `64b` · `LSB` | `aarch64_neon_asimd` | Physisch (`XNU AMU` `reported_j`) | `0.9999399566476458` | **`840d67d0...52d18956d`** |
| **2 · `AMD Zen 5`** (`ELF 64b LSB x86-64`) | `x86_64` | `64b` · `LSB` | `x86_64_avx2_sse42` (`AVX-512`-Host) | Physisch (`Linux RAPL` `reported_j`) | `0.9999399566476458` | **`840d67d0...52d18956d`** |
| **3 · `NVIDIA Jetson Thor`** (`ELF 64b LSB aarch64`) | Arm `AArch64` | `64b` · `LSB` | `aarch64_neon_asimd` | Physisch (`TI INA238` **`measured_j`**) | `0.9999399566476458` | **`840d67d0...52d18956d`** |
| **4 · `RISC-V 64`** (`ELF 64b LSB UCB RISC-V`) | **`RISC-V` (`RV64`)** | `64b` · `LSB` | `RV64GC` + **`632` `RVA23` `RVV 1.0`+`Zbb`-Op.** | Konformität (`unmetered`) | `0.9999399566476458` | **`840d67d0...52d18956d`** |
| **5 · `LoongArch64`** (`ELF 64b LSB LoongArch`) | **`LoongArch` (`LA64`)** | `64b` · `LSB` | `loongarch64_lsx128` (`128b` `LSX` `SIMD`) | Konformität (`unmetered`) | `0.9999399566476458` | **`840d67d0...52d18956d`** |
| **6 · `OpenPOWER LE`** (`ELF 64b LSB PowerPC64`) | **`OpenPOWER` (`v3.1`)** | `64b` · `LSB` | `openpower_ppc64le_vsx` | Konformität (`unmetered`) | `0.9999399566476458` | **`840d67d0...52d18956d`** |
| **7 · `OpenPOWER BE`** (`ELF 64b MSB PowerPC64`) | **`OpenPOWER` (`v3.1`)** | `64b` · **`MSB`** | `openpower_ppc64_be_vsx` | Konformität (`unmetered`) | `0.9999399566476458` | **`840d67d0...52d18956d`** |
| **8 · `IBM Z s390x BE`** (`ELF 64b MSB IBM S/390`) | **`IBM Z` (`z/Arch`)** | `64b` · **`MSB`** | `s390x_zvector_be` | Konformität (`unmetered`) | `0.00000376` *(`QEMU 5.1`-`TCG`-Fehler)* | **`840d67d0...52d18956d`** *(exakt!)* |
| **9 · `OpenSPARC V9 BE`** (`ELF 64b MSB SPARC V9`) | **`OpenSPARC` / `LEON`** | `64b` · **`MSB`** | `sparc64_v9_vis_be` | Konformität (`unmetered`) | `0.9999399566476458` | **`840d67d0...52d18956d`** |
| **10 · `x86 i686 32-Bit`** (`ELF 32b LSB 80386`) | `x86` (`32`-Bit) | **`32b`** · `LSB` | `i686_sse2_32b` | Konformität (`unmetered`) | `0.9999399566476458` | **`840d67d0...52d18956d`** |
| **11 · `Arm ARMv7 32-Bit`** (`ELF 32b LSB EABI5`) | `ARMv7` (`32`-Bit) | **`32b`** · `LSB` | `armv7_vfp_32b` | Konformität (`unmetered`) | `0.9999399566476458` | **`840d67d0...52d18956d`** |

<div id="32-three-empirical-findings-from-the-eleven-target-gauntlet" class="anchor-alias" aria-hidden="true"></div>

### 3.2 Drei empirische Befunde aus dem Elf-Ziele-Prüflauf

1. **Kanonische Wire-Endian-Disziplin über drei Big-Endian-(`MSB`)- und zwei `32`-Bit-Ziele hinweg.** Jedes ganzzahlige `Q24`-`Block64-QAT`-Skalarprodukt (`cos_ppm = 999,911`), jede `8`-dimensionale $E_8$-Gosset-Gitterdecodierung, jede `JSYN-v1`-Gewichtsserialisierung, jeder assoziative `10,000`-Bit-`BinaryHV`-Abruf, jede `Ed25519`-Signatur und jede `SHA-256`-`MerkleTree`-Wurzel konvergierte auf `840d67d0abe05af8ed3e958e70508de0a59c858a6b2f2bfe8c32e2652d18956d` (`11 / 11` exakt). Formal bezeichne $\operatorname{enc}_{\text{LE}}: \mathbb{Z}/2^{64}\mathbb{Z} \to \{0, \dots, 255\}^8$ die kanonische Little-Endian-Byte-Projektion (`u64::to_le_bytes`) und $\operatorname{dec}_{\text{LE}}$ (`u64::from_le_bytes`) ihre exakte Linksinverse über sowohl `LSB`-Lade-/Speicherpfade (Identitätsbewegung) als auch `MSB`-Pfade (einzelner Hardwarebefehl `bswap` / `rev`):

$$
\forall \text{ISA} \in \{1, \dots, 11\},\; \forall w \in \mathbb{Z}/2^{64}\mathbb{Z}, \qquad \operatorname{dec}_{\text{LE}}^{\text{ISA}}\!\bigl(\operatorname{enc}_{\text{LE}}^{\text{ISA}}(w)\bigr) = w
$$

2. **Fehlerisolierende Stärke exakter Ganzzahlringe (Aufdeckung des `QEMU 5.1.0`-Fehlers auf `s390x`).** Auf Big-Endian-`s390x` unter `qemu-s390x 5.1.0` verfälschte Vektorregister-Aliasing im `TCG` die diagnostische `f32`-Kosinusprüfung (`3.76 × 10^-6` gegenüber `0.9999399566476458` auf allen `10` anderen `ISA`s; analysiert in [`/papers/numeric-regime-reconciliation/`](/papers/numeric-regime-reconciliation/)), während die rein ganzzahlige `waiOS`- + `JouleDB`-Pipeline innerhalb *exakt derselben `s390x`-Binärdatei* vollständig immun blieb und den exakten `256`-Bit-Flottendigest `840d67d0...52d18956d` ausgab.
3. **`unsafe`-freie native `RISC-V RVA23`-Vektorcodegenerierung (`RVV 1.0` + `Zbb`, `632` Befehle).** Die Disassemblierung des mit `-C target-feature=+v,+zbb` kompilierten `#![no_std]`- und `#![forbid(unsafe_code)]`-konformen `riscv64gc-unknown-none-elf`-Builds (`crates/waios-jouledb/src/alt_isa.rs`) bestätigte **`632` native `RVV 1.0`-Vektor- und `Zbb`-Bitmanipulationsbefehle** (`vsetivli zero, 8, e64, m4, ta, ma`, `vle64.v v8, (a0)`, `vxor.vv`, `cpop`), die automatisch aus sicherem portablem Rust ohne einen einzigen Inline-Assembler-Block emittiert wurden.

<div id="33-assembly-level-lowering-across-rv64-rva23-loongarch64-lsx-and-big-endian-msb-targets" class="anchor-alias" aria-hidden="true"></div>

### 3.3 Absenkung auf Assemblerebene über `RV64 RVA23`, `LoongArch64 LSX` und Big-Endian-`MSB`-Ziele hinweg

Um nachzuvollziehen, warum `#![forbid(unsafe_code)]`-Rust auf aufkommenden offenen und souveränen `ISA`s ohne architekturspezifische Intrinsics eine hohe Vektorauslastung erzielt, betrachten wir die drei heißen inneren Kernels in `h32_alt_isa_revolution_gauntlet.rs`:

1. **Assoziativer `10,000`-Bit-`BinaryHV`-Hamming-Abruf (`[u64; 157]` `XOR + POPCNT`):**
   Geschrieben in portablem Rust als Iterator-Zip-Faltung über feste `[u64; 157]`-Blöcke (`a.iter().zip(b.iter()).map(|(&x, &y)| (x ^ y).count_ones()).sum::<u32>()`), erkennt `LLVM` sowohl die aliasingfreien Slice-Schranken als auch die Semantik der Hardware-Populationszählung:
   - Auf **`RISC-V RVA23` (`+v,+zbb`)** konfiguriert `rustc` `64`-Bit-Vektorgruppen nach `RVV 1.0` (`vsetivli zero, 8, e64, m4, ta, ma`), streamt zusammenhängende `u64`-Wörter über `vle64.v`, berechnet bitweise Differenzen über `vxor.vv` und ruft native `Zbb`-`cpop`- bzw. Vektor-Populationsreduktionen auf, was einen Großteil der **`632` emittierten `RVV 1.0`- + `Zbb`-Befehle** ausmacht.
   - Auf **`LoongArch64` (`loongarch64-unknown-linux-gnu`)** senkt `LLVM` dieselbe Schleife in `128`-Bit-`LSX`-Vektorladebefehle (`vld`), `vxor.v` und `vpcnt.d` (`64`-Bit-Lane-Populationszählung) ab, ohne ein einziges `loongarch64`-`#cfg`-Attribut.
   - Auf **Big-Endian-`IBM Z s390x` und `OpenPOWER BE`** kompiliert kanonisches `u64::from_le_bytes` zu einem einzigen byteumkehrenden Hardware-Ladebefehl (`lrvg` auf `s390x`, `ldbrx` auf `PowerISA`), woraufhin `XOR` und `POPCNT` (`popcnt` / `cntpopd`) auf Registerebene unter Bitpermutation algebraisch invariant sind!

2. **Kanonische `Q24`-`Block64-QAT`-Akkumulation (exakter `i64`- / `i128`-Ring):**
   Im Gegensatz zu horizontalen Gleitkomma-`SIMD`-Reduktionen (`vfadd`-Bäumen, deren Rundung zwischen `128b` `LSX`, `256b` `LASX`, `512b` `AVX-512` und längenvariablem `VLEN`-`RVV` variiert) ist die ganzzahlige `Q24`-Addition in $\mathbb{Z}/2^{64}\mathbb{Z}$ und $\mathbb{Z}/2^{128}\mathbb{Z}$ **strikt assoziativ und kommutativ**:

$$
\forall x_1, \dots, x_K \in \mathbb{Z}, \quad \left|\sum_{k=1}^{K} x_k\right| < 2^{63} \implies \operatorname{Reduce}_{\text{RVV}(VLEN=128)}(x) = \operatorname{Reduce}_{\text{RVV}(VLEN=1024)}(x) = \operatorname{Reduce}_{\text{s390x-BE}}(x)
$$

   Vektorlängenagnostische (`VLA`) Architekturen wie `RISC-V RVV 1.0` (`VLEN = 128..1024`) und `Arm SVE2` (`128..2048`) können daher die Hardwarebreite ihrer Vektorregister über Chipgenerationen hinweg dynamisch verändern, ohne ein einziges Ausgabebit zu ändern!

3. **`E8`-Gosset-Gitterdecodierung ($D_8^+ = D_8 \cup (D_8 + \frac{1}{2}\mathbf{1})$):**
   Die Decodierung eines `8`-dimensionalen $E_8$-Gittercodeworts nutzt ausschließlich `8`-Byte-Paritätsprüfungen (Geradzahligkeit der `XOR`-Summe) und exakte halbzahlig verschobene Gitteroperationen (verdoppeltes `i32`-Gitter) und wird auf Zwei-Register-Paaren von `32`-Bit-`ARMv7`/`i686` ebenso identisch ausgeführt wie auf breiten Registern von `64`-Bit-`RV64`/`LA64`/`OpenPOWER` (`cos_ppm = 999,911` über alle `11 / 11` Ziele hinweg).

<div id="34-canonical-wire-framing-primitives-and-disassembled-rva23-vector-loop" class="anchor-alias" aria-hidden="true"></div>

### 3.4 Kanonische Wire-Framing-Primitive und disassemblierte `RVA23`-Vektorschleife

Jeder `ISA`-übergreifende Fehler, auf den wir in externen `C++`-Tensor-Laufzeitumgebungen gestoßen sind oder den wir dort geprüft haben, ließ sich auf implizite Speicherumwandlungen in Host-Byte-Reihenfolge oder auf die Serialisierung zeigerbreiter Ganzzahlen zurückführen. In `crates/waios-jouledb/src/alt_isa.rs` machen drei `#![no_std]`- und `#![forbid(unsafe_code)]`-Regeln die Byte-Reihenfolge des Hosts und die `usize`-Breite für höhere Schichten unsichtbar:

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

Eine Inspektion mittels `llvm-objdump -d --mattr=+v,+zbb` am kompilierten `riscv64gc-unknown-none-elf`-Artefakt zeigt, wie `LLVM` diese sicheren Rust-Schleifen direkt in hardwaregeplante `RVA23`-Vektorgruppenbefehle überführt:

```text
  # Disassembly excerpt from waios-jouledb (riscv64gc +v,+zbb, 632 vector/bitmanip ops total)
vsetivli  zero, 8, e64, m4, ta, ma   # Configure 4-register group of 64-bit elements
vle64.v   v8, (a0)                   # Unit-stride vector load of BinaryHV / Block64 words
vle64.v   v12, (a1)                  # Unit-stride vector load of query hypervector words
vxor.vv   v8, v8, v12                # Parallel 512-bit / VLEN-agnostic bitwise XOR
cpop      a4, a3                     # Zbb hardware scalar/tail population count
```

<div id="35-subsystem-by-subsystem-breakdown-of-the-sealed-840d67d052d18956d-digest" class="anchor-alias" aria-hidden="true"></div>

### 3.5 Aufschlüsselung des versiegelten Digests `840d67d0...52d18956d` nach Subsystemen

Anstatt eine triviale skalare Prüfsumme zu testen, verkettet die `256`-Bit-`BLAKE3`- + `SHA-256`-Merkle-Wurzel `840d67d0abe05af8ed3e958e70508de0a59c858a6b2f2bfe8c32e2652d18956d` sechs unterschiedliche numerische, geometrische, datenbanktechnische und kryptografische Stufen sequenziell miteinander, sodass bereits eine **`1`-Bit-Abweichung in irgendeiner Stufe lawinenartig das abschließende Siegel verändert**:

| Prüflaufstufe | Mathematische / Datenstrukturoperation | Über `11` Ziele beanspruchte Wort- und Byte-Risiken | Beobachtetes zielübergreifendes Ergebnis |
|---|---|---|---|
| **Stufe 1 · `Block64-QAT` `Q24`** | `256 × 1024`-Sub-Bit-Nachschlageprojektion in vorzeichenbehaftetem `40.24` (`i64`/`i128`) | Vorzeichenerweiterung über `32b`- (`i686`, `ARMv7`) gegenüber `64b`-Registern; `u8`-Verstärkungsverschiebungen | `cos_ppm = 999,911` (`11 / 11` bitexakt) |
| **Stufe 2 · `E8`-Gosset-Gitter** | `8D`-$D_8^+$-Nebenklassen-Paritätsprüfungs-Codebuchdecodierung (`XOR` + halbzahlige Verschiebung) | Rundung vorzeichenbehafteter Rechtsverschiebungen und `MSB`- gegenüber `LSB`-Byte-Lane-Indizierung | `0` Bit Abweichung (`11 / 11` bitexakt) |
| **Stufe 3 · `JSYN-v1`-Container** | Binäre Gewichtscontainer-Kodierung, Header-`CRC`/Digest-Prüfung und kopierfreies erneutes Parsen | Auf `u64::to_le_bytes` normierte `usize`-Längenfelder (`32b` gegenüber `64b`) | Identische Wire-Bytes (`11 / 11` bitexakt) |
| **Stufe 4 · `10,000`-D `BinaryHV`** | Assoziatives `[u64; 157]`-Bündeln, zyklische Permutationsverschiebung und Hamming-Top-$k$ | Wortübergreifende Bitrotation und `MSB`-Register-`POPCNT`-Invarianz | Identische Ränge und Distanzen (`11 / 11`) |
| **Stufe 5 · `Ed25519`-Signatur** | Deterministische Curve25519-(`GF(2^255 - 19)`)-Skalar-Punkt-Multiplikation (`5`×`51`b- / `10`×`26`b-Limbs) | Übertragsfortpflanzung bei `32b × 32b -> 64b` gegenüber `64b × 64b -> 128b` | Identische `64 B`-Signatur (`11 / 11`) |
| **Stufe 6 · `SHA-256`-Merkle + `BLAKE3`** | Mehrblättrige `JouleDB`-`MerkleTree`-Faltung + `256`-Bit-`BLAKE3`-Chunk-Kompression | Big-Endian-`SHA-256`-`u32`-Wörter gegenüber Little-Endian-`BLAKE3`-`u32`-Wörtern in einer Binärdatei! | **`840d67d0...52d18956d` (`11 / 11`)** |

Bemerkenswert ist die gezielte Gegenprüfung der Byte-Reihenfolge in Stufe 6: `SHA-256` ist von Haus aus ein *Big-Endian*-Algorithmus auf `32`-Bit-Wörtern (`FIPS 180-4`), wohingegen `BLAKE3` von Haus aus ein *Little-Endian*-Algorithmus auf `32`-Bit-Wörtern ist. Die gemeinsame Ausführung beider Algorithmen innerhalb derselben Binärdatei über `8` Little-Endian- und `3` Big-Endian-Architekturen (`OpenPOWER BE`, `s390x BE`, `OpenSPARC V9 BE`) hinweg bestätigt die symmetrische Korrektheit der Byte-Reihenfolge in beide Richtungen.

---

<div id="4-the-universal-computing-hourglass--uniting-constellation-and-hardware-constellation" class="anchor-alias" aria-hidden="true"></div>

## 4. Die universelle Rechen-Sanduhr: Vereinigung von `/constellation/` und `/hardware-constellation/`

![Diagramm der universellen Rechen-Sanduhr. Oberer Kegel: 12.117 katalogisierte menschliche Programmiersprachen und 270 grammatikverifizierte Frontends (COBOL, Fortran, C, C++, Rust, Python, TypeScript, Lean, Verilog) in /constellation/, die in 131 universelle Konstrukte gehoben werden. Schmale deterministische Taille: Kanonische RCE-Zustandsautomaten-Form P = (S, E, delta, D, lambda) + exakte algebraische Ringe R0 bis R8 von waiOS + kopierfreie WAIOS-SLS-ZC1-Extents (H_proc = 0, BLAKE3- + COSE_Sign1-Belege). Unterer Kegel: 11 verifizierte CPU-Ziele über ISA, Byte-Reihenfolge und Wortbreite (x86_64, AArch64, RV64 RVA23, LoongArch64, OpenPOWER LE/BE, s390x BE, SPARC V9 BE, i686, ARMv7) sowie 14 globale Beschleunigerfamilien (TPUs, LPUs/WSE-3/Tensix, GPUs, NPUs, FPGAs, DPUs, UPMEM PIM, QPUs, photonisch, neuromorph, thermodynamisch, ZKP/TEE, Wetware, Bare-Metal-MCUs) in /hardware-constellation/.](/figures/isa-agnostic-computing/fourteen-fabric-hourglass.svg)

*Abbildung 2. Die universelle Rechen-Sanduhr (`O(L + F)`-Komplexität gegenüber paarweiser `O(L × F)`-Portierung): `270` verifizierte Oberflächengrammatiken über `12,117` katalogisierte Sprachen ([`/constellation/`](/constellation/)) konvergieren an der Taille auf kanonische deterministische `Form`-Objekte und die Ringe `R0` bis `R8` und projizieren anschließend bitidentisch auf `11` `CPU`-`ISA`-Ziele und `14` globale Rechen-Fabric-Familien ([`/hardware-constellation/`](/hardware-constellation/)). Eine [PNG-Kopie](/figures/isa-agnostic-computing/fourteen-fabric-hourglass.png) wird bereitgestellt.*

<div id="41-collapsing-the-olf-porting-matrix-to-olf-h3" class="anchor-alias" aria-hidden="true"></div>

### 4.1 Reduktion der $O(L \times F)$-Portierungsmatrix auf $O(L + F)$ (`H3`)

In herkömmlichen Software-Ökosystemen erfordert die Unterstützung von $L$ Programmiersprachen über $F$ Hardwarearchitekturen und Beschleuniger hinweg $O(L \times F)$ Compiler-Backends, Laufzeitbindungen und numerische Validierungssuiten; dies erklärt, warum ältere Unternehmenssprachen (`COBOL`, `Fortran`, `Ada`) auf alternden Mainframes festsitzen, während neues Silizium (`RISC-V RVA23`, `Tensix`, `UPMEM` `PIM`, `LoongArch64`) jahrelang auf Funktionsgleichheit bei KI-Frameworks wartet.

Die Vereinigung von [The Language Constellation](/constellation/) [9] mit [The Hardware Constellation](/hardware-constellation/) schafft eine präzise Sanduhr-Taille:

$$
\underbrace{L = 270 \text{ Measured Grammars}}_{\text{Surface Projections (`12,117` catalogued)}} \;\xrightarrow{\;\text{Lift}\;}\; \underbrace{P = (S, E, \delta, D, \lambda) \;\otimes\; \text{Rings } R_0\text{..}R_8}_{\text{Deterministic Waist (`131` constructs, } H_{\text{proc}} = 0\text{)}} \;\xrightarrow{\;\text{Lower}\;}\; \underbrace{11 \text{ CPU ISAs} \;\cup\; 14 \text{ Fabric Families}}_{\text{Physical Execution (`840d67d0...` exact)}}
$$

| Sanduhr-Schicht | Umfang und verifizierter Maßstab | Determinismus- und Souveränitätseigenschaft |
|---|---|---|
| **Oberer Kegel · Oberflächensprachen** ([`/constellation/`](/constellation/) und [`/papers/universal-coding-basis/`](/papers/universal-coding-basis/)) | `12,117` katalogisierte Sprachen (`855 / 855` aktiver Linguist-Abschluss); **`270` grammatikvermessene Frontends** mit `100.0%` Abdeckung benannter Knoten (`Rust`, `Python`, `C`, `COBOL`, `Fortran`, `Verilog`, `Lean`) + `48` entsilote Sprachen | Entfernt `1.75×-4.15×` Oberflächen-Syntaxzucker in `131` universelle Konstrukte und `64` orthogonale `N64`-Basisgeneratoren (`24 / 24` zurückgehaltene polyglotte Rosetta-Code-Prüffälle mit `0` Fehltreffern [9]) |
| **Schmale Taille · Kanonische `Form` und Ringe** | `RCE`- / `ucb-form v0.9.0`-Zustandsautomaten-`Form` $P = (S, E, \delta, D, \lambda)$ + `waiOS`-Ringe `R0` bis `R8` + `WAIOS-SLS-ZC1`-Fähigkeitsextents | `5,393` `RCE`- + **`148` `waiOS`- (`107` Quad-Stack + `10` Liquid Silicon)** + **`226` `lut-adapt`- (`1,592` Sechs-Kernel-Deklarationen)** Theoreme in `Lean 4.36.0`; `#![no_std]` `#![forbid(unsafe_code)]`; `0` Hersteller-`BLAS`/`CUDA`-Abhängigkeiten |
| **Unterer Kegel · Offene `ISA`s, `7` Liquid-Substrate und globale Fabrics** ([`/hardware-constellation/`](/hardware-constellation/) und [`/papers/liquid-silicon/`](/papers/liquid-silicon/)) | **`11` kompilierte `CPU`-Ziele über `ISA`, Byte-Reihenfolge und Wortbreite** (`840d67d0...`), **Ganzzahlkonformität von `lut-adapt v4.0` über `36` Fabrics**, **`7` bitexakte Liquid-Silicon-Substrate** (`4` GPU-/CPU-Hersteller + `seL4` + `WASM` + `Verilog-2005`-`RTL`) und **`14` Beschleunigerfamilien** | Bitexakte Ausführung ab Tag 0 (`H_proc = 0` auf `R0` bis `R6`, `R8`; `H_res = 0` auf physikalischen `R7`-Samplern) mit strikter Telemetrietrennung `measured_j ⊥ reported_j ⊥ unmetered` |

<div id="42-practical-hardware-diversity--sovereign-supply-chains-aerospace-and-edge-longevity" class="anchor-alias" aria-hidden="true"></div>

### 4.2 Praktische Hardwarevielfalt: Souveräne Lieferketten, Luft- und Raumfahrt sowie Edge-Langlebigkeit

Die Entkopplung von Softwarekorrektheit und Ausführungsleistung von `x86_64`, `Arm` und `CUDA` erschließt unmittelbar drei technische Fähigkeiten:

1. **Herstellerübergreifende Lieferkettenresilienz.** Wenn Waferkontingente, Exportlizenzen oder Herstellerpreise eine `CPU`- oder `GPU`-Familie beeinträchtigen, kompilieren identische `WAIOS-SLS-ZC1`-Extents und `#![no_std]`-Crates binnen Sekunden neu für `RISC-V RVA23`, `LoongArch64`, `OpenPOWER` oder `FPGA`-Soft-Cores, ohne dass Modellausgaben neu validiert oder Datenbankindizes neu aufgebaut werden müssen (`BLAKE3` `840d67d0...` bleibt invariant).
2. **Heterogene byzantinische Abstimmung über `ISA`-Grenzen hinweg.** Sicherheitskritische Avionik (`LEON4` `SPARC V9 BE`), Automobiltechnik (`ARMv8`/`RISC-V`) und Finanzabwicklung (`s390x` `BE` + `x86_64` `LE`) können identische Arbeitslasten gleichzeitig über *vollständig unabhängige Siliziumentwürfe, Halbleiterwerke, Wortbreiten und Byte-Reihenfolgen* hinweg ausführen und mittels `0`-Bit-`BLAKE3`-Abgleich Hardware-Trojaner, Fehlkompilierungen oder Emulatorfehler erkennen (genau wie an `qemu-s390x 5.1.0` demonstriert).
3. **Dreißigjährige Binär- und Zustandsarchivierung.** Da `WAIOS-SLS-ZC1` und `JSYN-v1` bytegenaue Little-Endian-Wire-Layouts unabhängig von Host-Zeigergröße oder `libm`-Version festlegen, lassen sich heute archivierte Operatoren Jahrzehnte später auf künftigen `64`-Bit-, `128`-Bit- oder räumlichen Prozessoren identisch wiederausführen.

<div id="43-dual-lowering-paths--portable-llvm-autovectorization-and-zero-llvm-sovereign-emission" class="anchor-alias" aria-hidden="true"></div>

### 4.3 Duale Absenkungspfade: Portable `LLVM`-Autovektorisierung und `LLVM`-freie souveräne Codeemission

Innerhalb der universellen Rechen-Sanduhr unterstützt die Absenkung von der deterministischen Taille auf Ziel-`ISA`s je nach Bedrohungsmodell und Neuartigkeit der Hardware zwei komplementäre Kompilierungsmodi:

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

Die differenzielle Ausführung von Pfad A und Pfad B gegen dasselbe `256`-Bit-`BLAKE3`-Orakel sorgt für wechselseitige Überprüfbarkeit der Compiler: Pfad A erschließt sofort Vektor- und Matrixerweiterungen über `11` `CPU`-Ziele und `14` Beschleunigerfamilien hinweg, während Pfad B (`0` `LLVM`-Codezeilen im vertrauenswürdigen Build-Pfad) verifiziert, dass kein Upstream-`LLVM`-Backend-Pass die Programmsemantik auf kritischen `x86_64`-, `AArch64`-, `RV64IM`-, `wasm32`- oder `LUT6`-`FPGA`-Systemen stillschweigend verändert.

<div id="44-extending-cross-isa-invariance-to-seven-bit-exact-substrates-verilog-2005-pe-and-disaggregated-qwen3-8b-kv-teleportation" class="anchor-alias" aria-hidden="true"></div>

### 4.4 Erweiterung der `ISA`-übergreifenden Invarianz auf sieben bitexakte Substrate (`Verilog-2005`-`PE`) und disaggregierte `Qwen3-8B`-`KV`-Teleportation

In Phase 6 der begleitenden Studie [Liquid Silicon](/papers/liquid-silicon/) (`waios-liquid`) reicht die architekturübergreifende Invarianz über befehlsabrufende `CPU`s, `GPU`-Shader, Bare-Metal-Schutzdomänen unter `seL4 Microkit 2.1.0` und `wasm32-wasip1` (`c8a89b2d3cca8f9a...`) hinaus auf ein **siebtes bitexaktes Substrat, nämlich synthetisierte `CMOS`-Logik auf Gatterebene**, sowie auf eine herstellerübergreifende Live-Disaggregation großer Sprachmodelle (`Measured`):

1. **Siebtes Substrat (`Verilog-2005` `liquid_silicon_pe`):** Die direkte Absenkung verfestigter ternärer Matrizen und `4`-stufiger exakter pythagoreischer Givens-Butterfly-Rotationen in ein multipliziererfreies (`0` `DSP` / `0` `FP16`), gepipelinetes `Verilog-2005`-Verarbeitungselement von `15,833 B` (`5` Zyklen Latenz, Initiierungsintervall `II = 1`, `RTL`-`BLAKE3` `c7829ef8bbf164a8...`) erreicht unter `Icarus Verilog` **`512 / 512` zyklengenaue, bitexakte Lane-Parität** (`32` Vektoren, `b46fa3c15ffebac5832d2f38...`) und synthetisiert über `Yosys` zu **`81,431` `CMOS`-Zellen, `2,011` `DFF`-Flipflops und `84,622` Leitungsbits** (Energie zurückgezogen).
2. **Disaggregierte herstellerübergreifende `Qwen3-8B`-`KV`-Teleportation von Prefill $\to$ Decode:** Die Ausführung eines `16`-Token-Prefills über `4` verfestigte `Qwen3-8B-Q4_K_M.gguf`-Schichten auf **`Apple M3 Ultra` (`ARM64` `macOS`)**, die Teleportation von `133,473 B` (ganzzahliger `WLIQKV01`-`KV`-Cache + verfestigte Extents) und das entfernte Decodieren von `8` Tokens auf **`AMD Zen 5` (`x86_64` `Linux`: `169.2 µs/tok`, `5,910 tok/s`, `710.8 mJ` `RAPL` `reported_j`)** oder **`Qualcomm QCM6490` (`ARM64` `2.89 W` Edge: `713.3 µs/tok`, `1,402 tok/s`, `22.4 mJ` `qcom_pmic` `measured_j` = `31.74×` niedrigere Decode-Joule)** erzeugt **exakt denselben `256`-Bit-`BLAKE3`-`KV`- und Token-Digest** `3e59fcdab5a466a837ed1237dfeda3c015789e79f8b67f2bf6b1c8e3e876641b`; dies belegt, dass rechenintensives Prompt-Prefill und sparsames Edge-Token-Decode frei über `x86_64`- und `ARM64`-Chiphersteller hinweg aufgeteilt werden können, ohne Gleitkomma-`KV`-Drift auszulösen.

---

<div id="5-comparison-against-cross-platform-compiler-stacks-and-global-replication-paths" class="anchor-alias" aria-hidden="true"></div>

## 5. Vergleich mit plattformübergreifenden Compiler-Stacks und globalen Replikationspfaden

<div id="51-five-axis-comparison-against-cuda-sycloneapi-openclvulkan-and-tvmiree" class="anchor-alias" aria-hidden="true"></div>

### 5.1 Fünf-Achsen-Vergleich mit `CUDA`, `SYCL`/`oneAPI`, `OpenCL`/`Vulkan` und `TVM`/`IREE`

Bestehende Portabilitätsschichten lösen zwar die *Codeausführung* über mehrere Beschleuniger hinweg, lassen jedoch herstellerübergreifenden bitweisen Determinismus (`H_proc = 0`), Parität auf Big-Endian- und `32`-Bit-CPUs sowie Bare-Metal-Sicherheit unter `#![no_std]` ungelöst (`Literature / Reported` und `Measured`):

| Portabilitäts-Stack | Unterstützter `CPU`- und Beschleunigerumfang | Herstellerübergreifende bitweise Ausgabeidentität (`H_proc = 0`) | Big-Endian-(`MSB`)- und `32`-Bit-Unterstützung | Laufzeit-`TCB` und `#![no_std]`-Bare-Metal-Tauglichkeit |
|---|---|---|---|---|
| **`CUDA` + `cuDNN` / `TensorRT`** | Einzelhersteller (ausschließlich `NVIDIA`-GPUs) | Driftet über GPU-Generationen (`Hopper` gegenüber `Blackwell`) unter Workspace-Autotuning | Keine (nur `64b`-`LSB`-Hosts auf `x86_64`/`ARM64`) | Geschlossene `C++`-Laufzeitumgebung im Multi-`GB`-Bereich + proprietärer Kerneltreiber |
| **`SYCL` / Intel `oneAPI` / `HIP`** | `Intel`-, `AMD`- und partielle `NVIDIA`-Backends | Gleitkommareduktionen variieren mit Subgruppen-/Wavefront-Größe (`32` gegenüber `64`) | Fokus auf `64b`-`LSB`-Hosts | Große `LLVM`/`DPC++`-Host-Laufzeitumgebung mit `std` |
| **`OpenCL` / Rohes `Vulkan` (`FP16`/`FP32`)** | Breite Desktop- und Mobil-Reichweite für `GPU`/`DSP` | Nicht fixierte `FP16`/`FP32`-`FMA` und Workgroup-Atomics weichen um `1-10+ ULP` ab | Annahmen über Little-Endian-Puffer weit verbreitet | Erfordert Hosttreiber; nur sicher bei Beschränkung auf exaktes Ganzzahl-`WGSL`/`SPIR-V` (`waiOS`-Pfad!) |
| **`Apache TVM` / `MLIR-IREE`** [10] | Multi-Backend-Tensor-Compiler (`CPU`, `GPU`, `Vulkan`, `Metal`, `MCU` `microTVM`) | Optimiert Durchsatz (`autotvm`) und erlaubt ablaufplanabhängige Gleitkommarundung | Vorwiegend `LSB` `32b`/`64b`; Big-Endian-`s390x`/`SPARC` selten per `BLAKE3`-Tor geprüft | C-Laufzeit von `IREE` ist kompakt (`~50 KB`), bietet aber weder `0`-Bit-Merkle-Belege über `11` `ISA`s noch `Cinder`-Joule |
| **`waiOS` + `JouleDB` + `RCE`-Sanduhr** | **`11` `CPU`-`ISA`s (`32/64b`, `LSB/MSB`) + `14` Fabric-Familien (`4`-Hersteller-`GPU`, `NPU`, `FPGA`, `PIM`, `QPU`)** | **`0`-Bit-`BLAKE3`-Identität (`840d67d0...` `11/11` `CPU`; `75c803d6...` `4/4` `GPU`)** | **`3 / 3` Big-Endian (`s390x`, `POWER BE`, `SPARC V9`) + `2 / 2` `32b` exakt** | **`#![no_std]` `#![forbid(unsafe_code)]`**; startet kalt in `seL4`-`PD` und auf `Cortex-M55` |

<div id="52-reproducible-physical-silicon-replication-pathways-beyond-local-lab-hosts" class="anchor-alias" aria-hidden="true"></div>

### 5.2 Reproduzierbare Replikationspfade auf physischem Silizium jenseits lokaler Labor-Hosts

Damit externe Forschende unsere `3` physischen Labor-Hosts (`Apple M3 Ultra`, `AMD Zen 5`, `NVIDIA Jetson Thor`, ergänzt durch `Qualcomm QCM6490` und `Alif DK-E7`) ohne hohe Investitionshürden auf physische Nicht-`x86`-/Nicht-`Arm`-Platinen ausweiten können, dokumentiert die folgende Übersicht verifizierte Fernzugriffs- und Open-Hardware-Testumgebungen passend zu den fremden `ELF`-Zielen aus Abschnitt 3.1:

| Alternative `ISA` / Fabric-Familie | Zugängliche physische Silizium-Testumgebung (`2025-2026`) | Verifikationsbefehl und erwartetes `BLAKE3`-Siegel |
|---|---|---|
| **`RISC-V 64` (`RV64GC` / `RVA23`)** | Scaleway `EM-RV1` Bare-Metal-`RISC-V` (`fr-par-2`), `DeepComputing` Framework `DC-ROMA III`, `SpacemiT K1/K3` | `cargo run --release --example h32_alt_isa_revolution_gauntlet` $\to$ `840d67d0...52d18956d` |
| **`OpenPOWER v3.1` (`ppc64le` / `ppc64`)** | Kostenlose `IBM POWER10`-Community-VMs des Oregon State University Open Source Lab (`OSU OSL`) und `Raptor Talos II` | Native `POWER10`-`VSX`/`MMA`-Ausführung $\to$ `840d67d0...52d18956d` |
| **`IBM Z s390x` Big-Endian (`MSB`)** | `IBM LinuxONE Community Cloud` (`z16`- / `z17`-`s390x`-Linux-Instanzen) | Bestätigt Ganzzahlsiegel `840d67d0...52d18956d` + natives `0`-`ULP`-`f32` auf `z16` (`NUM-F1`) |
| **`LoongArch64` (`LA64` `LSX`/`LASX`)** | Handelsübliche `Loongson 3A6000`- / `2K3000`-Mini-ITX-Platinen (`Debian`/`Arch` `loongarch64`) | Native `128b`-`LSX`-Ausführung $\to$ `840d67d0...52d18956d` |
| **Räumliches `Tensix` und `UPMEM` `DRAM-PIM`** | Koyeb Serverless `Tenstorrent Wormhole n300s` (`TT-Metalium`) und `UPMEM`-Cloud-Server mit `2,560` DPUs in `DDR4` | Kachelinterne `1.5 MB`-`SRAM`-`Block64`-Ausführung und `BinaryHV`-`XOR+POPCNT` im `DRAM` |
| **Offene `FPGA`-Soft-Cores (`VexRiscv` + `CFU`)** | `AMD Kria KV260` (`XCK26`) und `Artix-7` (lizenzfreie `openXC7`-Toolchain) | Hardware-`LUT6` + `1,248 × DSP48E2` (`R0` + `R3` bitexakt) |

<div id="53-five-rule-engineering-checklist-for-endian--and-word-width-invariant-systems" class="anchor-alias" aria-hidden="true"></div>

### 5.3 Fünf-Regeln-Checkliste für Systeme mit Byte-Reihenfolge- und Wortbreiteninvarianz

Fasst man die Inbetriebnahme über elf Architekturen in `waiOS-H32` zu einer wiederverwendbaren Ingenieurdisziplin zusammen, ergeben sich fünf konkrete Regeln, die Portierungsfehler an Tag 0 auf unbekannten `ISA`s beseitigen:

1. **Rohe Strukturzeiger-Umwandlungen verbieten (`#![forbid(unsafe_code)]` + explizites `from_le_bytes` / `to_le_bytes`).** Jeder persistente oder Wire-Header (`WAIOS-SLS-ZC1`, `JSYN-v1`) decodiert Wörter fester Breite über kanonische Little-Endian-Byte-Arrays; dies kompiliert auf `LSB`-Zielen zu einem kostenfreien Ladebefehl und auf `MSB`-Zielen (`s390x`, `OpenPOWER BE`, `SPARC V9`) zu einem einzigen Hardwarebefehl zur Byteumkehrung.
2. **Niemals `usize` oder `isize` direkt in kryptografische Hashes oder Binärframes einspeisen.** Alle Slice-Längen und Offsets werden auf explizites `u64` (`(len as u64).to_le_bytes()`) normiert, sodass `32`-Bit-Ziele (`i686`, `ARMv7`, `RV32IMAC`, `UPMEM`) und `64`-Bit-Ziele identische Merkle-Digests ausgeben.
3. **Innere Reduktionen assoziativ oder mit explizit fixiertem Baum halten.** Es werden exakte Ganzzahlringe (`R0` bis `R6`, `Q24`, `4,352`-Bit-Kulisch) oder vertikal vektorisiertes `Ring R8` (paarweise `[f32; 8]`-Bäume) eingesetzt, damit unterschiedliche Hardware-Vektorbreiten (`128b` `LSX`/`NEON` gegenüber `512b` `AVX-512` gegenüber `VLA` `RVV 1.0`) niemals die Rundungsreihenfolge vertauschen.
4. **Datenparallele Schleifen über Slice-Borrows statt über Hersteller-Intrinsics formulieren.** Sichere Schleifen über Blöcke fester Größe (`&[u64; 157]`, `&[u8; 64]`) ermöglichen es `LLVM`, native `RVV 1.0`- + `Zbb`- (`632` Op.) sowie `LoongArch LSX`-Befehle automatisch und ohne `#cfg`-Assembler-Altlasten zu emittieren.
5. **Funktionale `QEMU`-Konformität (`unmetered`) strikt von physischer Schienentelemetrie (`measured_j` / `reported_j`) trennen.** Emulierte Befehlszahlen dürfen niemals zu synthetischen Energieaussagen hochgerechnet werden.

---

<div id="6-falsification-criteria-and-open-engineering-boundaries" class="anchor-alias" aria-hidden="true"></div>

## 6. Falsifikationskriterien und offene technische Grenzen

Jede `ISA`-übergreifende Aussage in dieser Studie ist mit einer expliziten Widerlegungsbedingung (`ISA-F1` bis `ISA-F5`) und einer offenen Abgrenzung zwischen funktionaler Emulation und physischer Siliziummessung verknüpft:

| Falsifikator-ID | Geprüfte Aussage | Konkrete Widerlegungsbedingung | Aktueller empirischer Status und offene Grenze |
|---|---|---|---|
| **`ISA-F1`** · *Physische Fremdsilizium-Parität vs. `QEMU`-Konformität* | Physische Platinen für `RISC-V RVA23`, `LoongArch 3A6000`, `IBM POWER10`, `IBM Z z16` und `LEON4 SPARC V9` geben exakt denselben Digest `840d67d0...52d18956d` aus, der bei `QEMU`-ELF-Binärdateien beobachtet wurde | Die Ausführung der kompilierten `ELF`-Binärdatei auf nativem physischem Silizium für eines der `8` nichtlokalen `ISA`-Ziele weicht um `>= 1` Bit von `840d67d0...` ab | `3` physische Hosts (`M3 Ultra`, `Zen 5`, `Jetson Thor` + `QCM6490` und `Alif DK-E7` in Begleitstudien) auf realem Silizium verifiziert; physische Läufe auf Bare-Metal-`Scaleway EM-RV1` (`RISC-V`), `OSU OpenPOWER` (`POWER10`), `IBM LinuxONE` (`s390x`) und `Loongson 3A6000`-Platinen bilden die aktive Hardware-Warteschlange |
| **`ISA-F2`** · *Strikte `unmetered`-Ehrlichkeit bei Konformitätsläufen* | Fremd-`ISA`-`QEMU`-Läufe weisen niemals erfundene oder hochgerechnete Joule-Zahlen aus | Ein beliebiger Hauptbucheintrag ordnet einem im User- oder Systemmodus emulierten `QEMU`-Ziel `measured_j` oder `reported_j` statt `unmetered` (`board_metered: false`) zu | In `results/h32_alt_isa_revolution_proof.json` und Abschnitt 3.1 strikt durchgesetzt: ausschließlich physische Hosts mit `TI INA238`-, `RAPL`- oder `XNU AMU`-Sensoren geben Energiewerte aus |
| **`ISA-F3`** · *Autovektorisierungsleistung vs. handoptimierte Matrixeinheiten* | Portables `#![forbid(unsafe_code)]`-Rust autovektorisiert sauber auf `RVV 1.0` (`632` Op.) und `LSX` (`128b`), doch Outer-Product-Matrixkacheln (`AMX`, `SME2`, `POWER10 MMA`) erfordern explizite Kachelabsenkung | Die Annahme, skalare/vektorielle `LLVM`-Autovektorisierung spreche 2D-Matrixregister-Erweiterungen (`Intel AMX` `TMUL`, `Arm SME2`, `POWER10 MMA`) automatisch ohne Backend-Intrinsics oder `MLIR`-Absenkung an | Offen eingegrenzt: `LLVM` autovektorisiert 1D-`SIMD` (`AVX-512`, `NEON`, `RVV 1.0`, `LSX`, `VSX`), während 2D-Matrixkachelregister dedizierte, fähigkeitsgesteuerte `Ring R3`-Backend-Emitter benötigen |
| **`ISA-F4`** · *Adressgrenze von `16`-Bit- und Sub-`32`-Bit-`MCU`s* | Die `#![no_std]`-Kernringe von `waiOS` kompilieren sauber hinab bis `32`-Bit-`ARMv7`, `i686`, `RV32IMAC` und `Cortex-M55` | Das Ausrollen vollständiger `41,824 B` großer `Block64`-Extents auf winzige `16`-Bit-`MSP430`-Chips (`2-8 KB` `FRAM`) sprengt ohne Mikrokachel-Streaming den Adressraum | `32`-Bit- und `64`-Bit-Ziele bestehen unverändert; `8`/`16`-Bit-`MCU`s unter `16 KB` erfordern `R0`-`BenesLUT6`-Mikrotresore (`<= 4 KB`) |
| **`ISA-F5`** · *`LLVM`-Backend-Fehlerfläche auf Nischenzielen* | Der `ISA`-übergreifende `BLAKE3`-Abgleich fängt Fehlkompilierungen in seltener genutzten `LLVM`-Backends (`sparc64`, `powerpc64` `BE`, `loongarch64`) ab | Ein Befehlsauswahlfehler in einem Tier-2-/Tier-3-`LLVM`-Backend verändert stillschweigend den Kontrollfluss bei ungetesteten Eingaben außerhalb der Prüflaufsuite | Abgemildert durch die Kopplung der differenziellen Ausführung über `11` Ziele mit `LLVM`-freier souveräner Kompilierung (Direktemitter für `4` `ISA`s in `openIE-dev/rce` [11]) sowie funktionaler `Charon`/`Aeneas`-Extraktion nach `Lean 4` ([`/papers/rust-to-lean-six-kernel-extraction/`](/papers/rust-to-lean-six-kernel-extraction/)) |

---

<div id="references" class="anchor-alias" aria-hidden="true"></div>

## Literatur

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
