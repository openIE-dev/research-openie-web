---
title: "Wo Anti-Gleitkomma- und Pro-Gleitkomma-Dogmen scheitern: Eine numerische Vier-Regime-Disziplin, Exaktheit systolischer Kacheln und 4.352-Bit-Energiehauptbücher nach Kulisch"
deck: "Korrektur unserer eigenen Gleitkomma-Diagnose im Mainframe-Emulator, Isolierung der vier Compiler- und Reduktionsursachen herstellerübergreifender Drift, Benchmarking des physischen Cache-Residenz-Umschlagpunkts zwischen Sub-Bit-Nachschlagetabellen und Hardware-Gleitkommaeinheiten sowie Vereinigung von neun exakten algebraischen Ringen mit 4.352-Bit-Kulisch-Superakkumulatoren."
lang: "de"
source: "numeric-regime-reconciliation"
complete: true
---

<div id="where-anti-float-and-pro-float-dogmas-fail-a-four-regime-numeric-discipline-systolic-tile-exactness-and-kulisch-4352-bit-energy-ledgers" class="anchor-alias" aria-hidden="true"></div>

*Überarbeitung e1f71e37, 1. Dezember 2026. Interaktive Brücke: [/hardware-constellation/](/hardware-constellation/). Daten und Code: [research.openie.dev/data/](/data/) · [Befehlssatzunabhängiges Rechnen](/papers/isa-agnostic-computing/).*

> **Korrigiert am 8. Dezember 2026.** Eine Energieangabe, die dieses Papier für `Apple M3 Ultra` macht, ist die Schätzung des Betriebssystems für die Energie der Zentraleinheit (CPU) eines einzelnen Prozesses und umfasst nichts anderes. Angaben, die so nicht gelten, sind als zurückgezogen markiert.

<div id="abstract" class="anchor-alias" aria-hidden="true"></div>

## Zusammenfassung

Systemtechnik und maschinelles Lernen spalten sich häufig in zwei entgegengesetzte numerische Dogmen. Das *Pro-Gleitkomma-Dogma* behandelt nicht fixierte 16-Bit- und 32-Bit-Gleitkommabibliotheken als universelle Voreinstellung, selbst dann, wenn speicherbandbreitenbegrenzte Einzelstrom-Inferenz an Transfers aus dynamischem Speicher mit wahlfreiem Zugriff (`DRAM`) ins Stocken gerät oder wenn nicht-assoziative parallele Reduktionen über Herstellergrenzen hinweg stillschweigend auseinanderlaufen und mehrskalige Energiehauptbücher verfälschen. Umgekehrt extrapoliert das *Anti-Gleitkomma-Dogma* aus herstellerübergreifender Reduktionsdrift die falsche Behauptung, die Arithmetik nach Standard 754 des Institute of Electrical and Electronics Engineers (`IEEE-754`) in `binary32` (`f32`) und `binary64` (`f64`) sei von Natur aus nichtdeterministisch oder gegenüber Festkomma-Ganzzahlen und ternären Nachschlagetabellen zur Basis 3 überholt.

Diese Arbeit widerlegt beide Extreme anhand der Gatterphysik im Silizium, konstruktiver formaler Beweise und plattformübergreifender Hardware-Leistungsmessungen. Wir beginnen mit einer offenen Selbstkorrektur: Ein scheinbarer `f32`-Zusammenbruch (`3.76 × 10^-6`), der während unseres elf Ziele umfassenden `waiOS-H32`-Prüflaufs auf Big-Endian-`s390x` beobachtet wurde, ging nicht auf `IEEE-754` zurück, sondern auf einen Vektorregister-Aliasing-Fehler in `qemu-s390x 5.1.0` aus dem Jahr 2020, während alle `10 / 10` normkonformen physischen und emulierten Architekturen bei `0` Einheiten an der letzten Stelle (`ULP`) exakt denselben 16-stelligen `f32`-Wert `0.9999399566476458` lieferten. Als Nächstes zeigen wir, warum Festkomma-`Q24` (`i64`) allein über `616` Dekaden Dynamikbereich hinweg scheitert (es setzt `256 / 256` kleine Zweitmoment-Aktualisierungen $g^2 \sim 10^{-15}$ in `AdamW` auf null und benötigt `4,096` Wallace-Multiplizierer-Bitgatter gegenüber `576` in `f32`), und vermessen den exakten Hardware-Umschlagpunkt zwischen `Block64`-6-Bit-Nachschlagetabellen-Kernels (`LUT6`, `15.1` Kilobyte) mit `0.461` Bits pro Gewicht (`BPW`) und fixierter Ausführung auf Single-Instruction-Multiple-Data-(`SIMD`)-Gleitkommaeinheiten (`FPU`, `1.05` Megabyte) in `f32`: Auf `NVIDIA` `Jetson Thor` (`Blackwell`-Architektur) mit `1` Megabyte Level-2-Cache gewinnt `LUT6` bei `Batch = 1` um **`1.22×` bei der Geschwindigkeit** und **`1.18×` beim `measured_j` des Schienen-Shunts (`INA238`) von Texas Instruments (`TI`)**, wohingegen vertikal vektorisierte `[f32; 8]`-`SIMD`-`FPU`-Ausführung immer dann, wenn die Gewichte in den Cache passen oder `Batch = 64` Speicherzugriffe amortisiert, `LUT6` um **`1.66×-4.75×` bei der Geschwindigkeit** und **`1.64×-4.65×` bei den Joule** bei `0` `ULP` architekturübergreifender Drift (`BLAKE3 = 1407af321ff786af...`) schlägt. Abschließend etablieren wir die auswahlfreie Exaktheitsschranke für systolische Kacheln in `Lean 4.36.0` ($K_{\text{tile}} \le 512 \implies 8{,}258{,}048 < 2^{24}$), `106`-Bit-`Dot2`-Transformationen ohne verschmolzene Multiplikation-Addition (`FMA`), Ulf Kulischs exakten `4,352`-Bit-(`binary64`)-Superakkumulator (`[u64; 68]`), der `-1.0 J`-Halluzinationen durch katastrophale Auslöschung verhindert, sowie einen algebraischen Neun-Ringe-Atlas (`R0` bis `R8`) jenseits ternärer Darstellung zur Basis 3.

**Mit einfachen Worten**

1. Standardmäßigen `float`- und `double`-Zahlen die Schuld dafür zu geben, dass verschiedene Chips leicht unterschiedliche Antworten liefern, verwechselt *Compiler-Abkürzungen und parallele Additionsreihenfolge* mit dem Zahlenformat selbst: Sobald die Additionsreihenfolge fixiert ist, liefern zehn völlig unterschiedliche Prozessorfamilien Bit für Bit exakt dieselbe 16-stellige `f32`-Antwort (`0.9999399566476458`), und der einzige Ausreißer, den wir zuvor sahen, war ein Fehler in einem alten Emulator, den wir hier offen korrigieren.
2. Weder Sub-Bit-Nachschlagetabellen noch Gleitkomma-Hardware gewinnen überall: Kompakte `LUT6`-Tabellen gewinnen, wenn der schnelle lokale Cache eines Chips bei `Batch = 1` zu klein für `f32`-Gewichte ist (`1.22×` schneller und `1.18×` geringere Platinen-Shunt-Energie auf `Jetson Thor`), während dedizierte `f32`-Gleitkomma-Hardware um `1.66×` bis `4.75×` gewinnt, sobald die Gewichte in den Cache passen oder `64` Eingaben gemeinsam verarbeitet werden, und zudem winzige Trainingsgradienten von `10^-15` am Leben hält, wo Festkomma-`Q24` `100%` davon auf null setzt.
3. Indem Matrix-Engine-Kacheln auf `512` Schritte begrenzt werden (`8,258,048 < 16,777,216`, sodass jede `32`-Bit-Gleitkomma-(`FP32`)-Tensor-Core-Summe eine exakte Ganzzahl bleibt), `f32` vertikal über Batches vektorisiert wird (`0` `ULP` Drift), Energiebelege in einem exakten `4,352`-Bit-Kulisch-Register summiert werden (`544` Bytes, immun gegen `-1.0 J`-Auslöschungsfehler von `10^-21 J` bis `10^+120 J`) und neun algebraische Ringe (`R0` bis `R8`) passenden nativen Siliziumeinheiten zugeordnet werden, bleibt keine Beschleuniger-Hardware ungenutzt.

<div id="terms-and-evidence-labels" class="anchor-alias" aria-hidden="true"></div>

## Begriffe und Evidenzkennzeichnungen

<ul id="terms">
<li>IEEE, ALU, FPU, CPU, GPU, TPU, LPU, NPU, DPU, QPU, MCU, FPGA, CGRA, ASIC, PIM: Institute of Electrical and Electronics Engineers (`IEEE-754`), arithmetisch-logische Einheit, Gleitkommaeinheit, zentrale Verarbeitungseinheit, Grafikverarbeitungseinheit, Tensorverarbeitungseinheit, Sprachverarbeitungseinheit, neuronale Verarbeitungseinheit, Datenverarbeitungseinheit, Quantenverarbeitungseinheit, Mikrocontrollereinheit, feldprogrammierbares Gate-Array, grobgranulares rekonfigurierbares Array, anwendungsspezifische integrierte Schaltung und Processing-in-Memory</li>
<li>ULP, RNE, FMA, FTZ, DAZ, NaN, DFP, BFP, OCP, MXFP, MXINT4, MXINT8, FP32, FP16, FP8, BF16, INT8, INT4, Q24: Einheit an der letzten Stelle (unit in the last place), Runden zur nächsten geraden Zahl (round-to-nearest-even), verschmolzene Multiplikation-Addition (fused multiply-accumulate), Flush-to-Zero, Denormals-Are-Zero, Not-a-Number, dezimales Gleitkomma, Block-Gleitkomma, Open Compute Project, Microscaling-Gleitkomma, 4-Bit- und 8-Bit-Microscaling-Ganzzahlen, binäres 32-Bit-, 16-Bit- und 8-Bit-Gleitkomma, Brain Floating Point 16, vorzeichenbehaftete 8-Bit- und 4-Bit-Ganzzahlen sowie vorzeichenbehafteter 40.24-Festkommaring</li>
<li>ISA, SIMD, AVX, SSE, NEON, SVE, SME, AMX, RVV, LSX, VSX, HVX, WMMA, MXU, DSP, DSP48E2, TCG: Befehlssatzarchitektur, Single Instruction Multiple Data, Advanced Vector Extensions (`AVX2`, `AVX-512`), Streaming SIMD Extensions, Arm Advanced SIMD, Scalable Vector Extension, Scalable Matrix Extension, Advanced Matrix Extensions, RISC-V-Vektorerweiterung, Loongson SIMD Extension, Vector Scalar Extension, Hexagon Vector Extensions, Wave Matrix Multiply-Accumulate, Matrix Multiply Unit (`TPU`), digitaler Signalprozessor, $27 \times 18$-Bit-Slice in Xilinx UltraScale+ (`DSP48E2`) und Tiny Code Generator (`QEMU`)</li>
<li>SRAM, DRAM, HBM, LLC, SLC, WRAM, MRAM, PCIe, WDM, TFLN, MZI, MEA: statischer Speicher mit wahlfreiem Zugriff, dynamischer Speicher mit wahlfreiem Zugriff, High Bandwidth Memory (`HBM3e`), Last-Level-Cache, System-Level-Cache, Arbeitsspeicher der Bankprozessoren (`UPMEM`), magnetoresistives RAM, Peripheral Component Interconnect Express, Wellenlängenmultiplexverfahren, Dünnschicht-Lithiumniobat, Mach-Zehnder-Interferometer und Mikroelektroden-Array</li>
<li>GEMM, BLAS, FFT, FWHT, NTT, RNS, RRNS, VQ, MSE, PoT, APoT, CSD, LNS, PGA, TTFS, XNOR, QUBO, ZKP, FHE, TFHE, EBM, SSM, RoPE, PDE, CAD, FEA, SQL: allgemeine Matrixmultiplikation, Basic Linear Algebra Subprograms, schnelle Fourier-Transformation, schnelle Walsh-Hadamard-Transformation, zahlentheoretische Transformation, Restklassensystem (residue number system), redundantes Restklassensystem, Vektorquantisierung, mittlerer quadratischer Fehler, Zweierpotenz, additive Zweierpotenz, kanonische vorzeichenbehaftete Zifferndarstellung, logarithmisches Zahlensystem, projektive geometrische Algebra, Time-to-First-Spike, Exklusiv-NICHT-ODER, quadratische unbeschränkte binäre Optimierung, Zero-Knowledge-Beweis, vollhomomorphe Verschlüsselung, Torus-FHE, energiebasierte Modelle, Zustandsraummodell, Rotary Position Embedding, partielle Differentialgleichung, rechnergestützter Entwurf, Finite-Elemente-Analyse und Structured Query Language</li>
<li>LUT, LUT6, LUT4, QAT, BPW, MAC, TOPS, HV, R0, R1, R2, R3, R4, R5, R6, R7, R8: Nachschlagetabelle (`SIMD-LUT4`, `JouleBit-LUT6`, `BenesLUT6`), quantisierungsbewusstes Training (`Block64-QAT`), Bits pro Gewicht, Multiply-Accumulate, Tera-Operationen pro Sekunde, Hypervektor (`BinaryHV`) und die neun kanonischen algebraischen/physikalischen Ringe von `waiOS` (`R0` bis `R8`)</li>
<li>WAIOS, JSYN, BLAKE3, SHA, XNU, AMU, RAPL, TI, INA238, DC, LE, BE, TF32, VPU, RDU, IMMA, BRAM, DPA, TCAM, DIMM, GPI2, CZ, LIF, TEE, CC, ZK, STARK, POPCNT, XOR, MMA, NUM: Hardware-Invariant Operating Substrate (`waiOS`), Gewichtssynapsen-Format von `JouleDB` (`JSYN-v1`), kryptografischer 256-Bit-Hash `BLAKE3`, Secure Hash Algorithm (`SHA-256`), hybrider macOS-Kernel (`XNU`), Energiezähler der Apple Activity Monitor Unit, On-Chip-Energiezähler Running Average Power Limit, Texas Instruments (Strom-/Leistungsmonitor `INA238`), Gleichstrom, Little-Endian, Big-Endian, TensorFloat-32 (`19`-Bit reduzierte Mantisse), Vektor-/Verifizierbare Verarbeitungseinheit, Reconfigurable Dataflow Unit, Integer Matrix Multiply-Accumulate, Block-RAM, Data-Path Accelerator, ternärer inhaltsadressierbarer Speicher, Dual In-Line Memory Module, Zwei-Qubit-/Ein-Qubit-Gatterprimitive für Ionenfallen (`GPI2`, `CZ`), Leaky Integrate-and-Fire (`CuBa-LIF`), vertrauenswürdige Ausführungsumgebung, Confidential Computing, Zero-Knowledge Scalable Transparent Argument of Knowledge (`ZK-STARK`), Populationszählung, Exklusiv-ODER, Matrix-Multiply Assist und Falsifikator-Präfix dieser Studie zur numerischen Versöhnung (`NUM-F1` bis `NUM-F6`)</li>
<li>AMD, NVIDIA, AGX, AWS, IBM, SK, IQM, RV64, RVA23, SVE2, VLIW, SIMT, CDNA, CDNA3, RDNA, XDNA, HMX, ANE, WSE, MN, RNGD, VU47P, XC7, OCTEON, CN101, CL1, ANT: Advanced Micro Devices, beschleunigtes Rechnen von NVIDIA, Modulfamilie Jetson `AGX`, Amazon Web Services (`Trainium`, `Nitro`), International Business Machines (`IBM Z`, `IBM Heron`), `SK Hynix`, supraleitende Quantenprozessoren von `IQM`, 64-Bit-RISC-V (`RVA23`-Profil), Scalable Vector Extension 2, Very Long Instruction Word, Single Instruction Multiple Threads, Rechen- und Grafikarchitekturen von AMD (`CDNA`, `CDNA3`, `RDNA`, `XDNA`), Hexagon Matrix Extensions, Apple Neural Engine, Cerebras Wafer-Scale Engine (`WSE-3`), Preferred Networks `MN-Core 2`, FuriosaAI `RNGD`, Xilinx `Virtex VU47P` und `Artix-7` (`XC7`), Marvell `OCTEON 10`, Normal Computing `CN101`, Cortical Labs `CL1` und photonische Prozessoren von `Q.ANT`</li>
<li>KB, MB, GB, TB, DDR4, GDDR6, UMA, CMOS, CUDA, WGSL, SPIR, INT32, PTQ1, LUT16, GMAC, SNN, TDX, SEV, SNP, CORE, MATH: Kilobyte, Megabyte, Gigabyte, Terabyte, Double Data Rate 4 DRAM, Graphics Double Data Rate 6 (`GDDR6-AiM`), Unified Memory Architecture, komplementärer Metall-Oxid-Halbleiter, Compute Unified Device Architecture, WebGPU Shading Language, Standard Portable Intermediate Representation (`SPIR-V`), vorzeichenbehaftete 32-Bit-Ganzzahl, 1-Bit-Post-Training-Quantisierung (`PTQ1_0`), palettierte Nachschlagetabelle mit 16 Einträgen, Giga-Multiply-Accumulates pro Sekunde, gepulstes neuronales Netz (spiking neural network), Intel Trust Domain Extensions, AMD Secure Encrypted Virtualization-Secure Nested Paging (`SEV-SNP`) und die korrekt gerundete Bibliothek `CORE-MATH`</li>
</ul>

Jede quantitative Angabe in dieser Arbeit trägt eine explizite quellenepistemologische Kennzeichnung, und jede Energieangabe gehört einer von vier orthogonalen Telemetrieklassen (`measured_j ⊥ reported_j ⊥ est_j ⊥ unmetered`) an, die niemals über Klassengrenzen hinweg summiert werden:

| Kennzeichnung | Epistemischer Geltungsbereich |
|---|---|
| **Projektion** (`Projection`) | Ein zukunftsgerichtetes Szenario oder eine analytische Skalierungsschranke unter ausgewiesenen Hardwareannahmen |
| **Herstellerangabe** (`Company-reported`) | Eine Siliziumspezifikation, Chipkapazität oder Durchsatzzahl eines Herstellers ohne unabhängiges externes Audit |
| **Pflichtmeldung** (`Filed`) | Eine geprüfte Offenlegung in einer öffentlichen Aufsichts- oder gesetzlichen Pflichtakte |
| **Literatur / Berichtet** (`Literature / Reported`) | Ein begutachteter Befund aus Numerik, Computerarithmetik oder Systemforschung externer Autoren |
| **Gemessen** (`Measured`) | Ein deterministisches numerisches Ergebnis, eine Zyklen-/Wanduhrzeitmessung oder eine Hardware-Leistungsmessung aus reproduzierbaren Artefakten von Open Interface Engineering (`crates/waios-rings`, `proofs/WaiosProofs/KulischExactFloat.lean`; `Signed Provenance · Self-Checked`), unter strikter Trennung von `measured_j` (externer physischer `TI INA238`-Gleichstromschienen-Shunt auf NVIDIA Jetson AGX Thor), `reported_j` (`XNU AMU` auf Apple M3 Ultra und `Linux RAPL` auf AMD Zen 5), `est_j` (analytische Gatter-/Bitmodelle) und `unmetered` (Bitexaktheit, `ULP`-Audits und `Lean 4.36.0`-Beweise mit `board_metered: false`) |

---

<div id="1-candid-self-correction-and-the-true-sources-of-ieee-754-drift" class="anchor-alias" aria-hidden="true"></div>

## 1. Offene Selbstkorrektur und die wahren Ursachen von `IEEE-754`-Drift

<div id="11-correcting-our-own-waios-h32-s390x-f32-diagnosis" class="anchor-alias" aria-hidden="true"></div>

### 1.1 Korrektur unserer eigenen `f32`-Diagnose für `s390x` in `waiOS-H32`

Während unserer elf Architekturen umfassenden Cross-Kompilierungsstudie `waiOS-H32` ([`/papers/isa-agnostic-computing/`](/papers/isa-agnostic-computing/)) lieferte die Auswertung eines deterministischen sequenziellen `f32`-Kosinusähnlichkeits-Kernels über `10` Architekturen hinweg (`Apple M3 Ultra`, `AMD Zen 5`, `NVIDIA Jetson Thor`, `RISC-V RV64`, `LoongArch64`, `OpenPOWER LE`, `OpenPOWER BE`, `OpenSPARC V9 BE`, `x86 i686` und `ARMv7`) den Wert `0.9999399566476458`, während `s390x-unknown-linux-gnu` den Wert `3.76 × 10^-6` zurückgab (`Measured` [1]). Diese Abweichung auf einem einzelnen Ziel ursprünglich „`IEEE-754`-Gleitkomma-Nichtdeterminismus“ zuzuschreiben, war **sachlich falsch**, und wir protokollieren hier die exakte Ursachenkorrektur:

1. **Vektor-Aliasing-Defekt im Emulator, nicht in `IEEE-754`-Silizium.** Eine Prüfung des Containers `ghcr.io/cross-rs/s390x-unknown-linux-gnu` isolierte `qemu-s390x version 5.1.0` (2020) in Kombination mit `gcc 5.4.0` (2016), dessen veraltete Registerübersetzung für `s390x`-`z/Vector` im Tiny Code Generator (`TCG`) obere und untere Vektor-Float-Lanes überlagerte. Physische Mainframes der Serie IBM Z (`z15`/`z16`/`z17`) implementieren striktes `IEEE-754` `binary32`/`binary64` neben hardwareseitigem dezimalem Gleitkomma (`DFP`) [2].
2. **Exakte `0`-`ULP`-Übereinstimmung über `10 / 10` normkonforme ISAs.** Über alle zehn konformen physischen und emulierten Ziele hinweg (über `32`-Bit- und `64`-Bit-Zeiger, Little-Endian- und Big-Endian-Byte-Reihenfolgen sowie sechs verschiedene `ISA`-Familien) erzeugte sequenzielle Rust-Arithmetik in `f32` und `f64` **exakt dasselbe 16-stellige Ergebnis `0.9999399566476458` (`0` `ULP` Drift)**.

<div id="12-the-four-actual-degrees-of-freedom-above-the-scalar-alu" class="anchor-alias" aria-hidden="true"></div>

### 1.2 Die vier tatsächlichen Freiheitsgrade oberhalb der skalaren `ALU`

Unter `IEEE-754` (Fassungen von `1985`, `2008` und `2019` [2]) sind skalares `+`, `-`, `*`, `/`, `sqrt` und `fma` **vollständig deterministische mathematische Funktionen**: Unter der Standardrundung zur nächsten geraden Zahl (`RNE`) muss jeder normkonforme Prozessor der Welt den eindeutig bestimmten darstellbaren Gleitkommawert zurückliefern, der dem unendlich genauen reellen Ergebnis am nächsten liegt (`<= 0.5 ULP`). Herstellerübergreifende Gleitkommaabweichungen entstehen *ausschließlich* durch vier nicht fixierte Software- und Scheduling-Entscheidungen oberhalb der skalaren `ALU`:

1. **Nicht-assoziative parallele und `SIMD`-Reduktionsbäume.** Wegen $\operatorname{fl}(\operatorname{fl}(a + b) + c) \neq \operatorname{fl}(a + \operatorname{fl}(b + c))$ koppeln horizontale `SIMD`-Reduktionen die Klammerung an die Registerbreite (`4` Lanes auf `NEON`/`SSE`, `8` auf `AVX2`, `16` auf `AVX-512`), während dynamische Multithread-Atomics die Summationsreihenfolge zwischen Läufen vertauschen.
2. **Implizite `FMA`-Kontraktion (`-ffp-contract=fast`).** `fma(a, b, c)` rundet einmal aus einem exakten Zwischenprodukt, während `a * b + c` zweimal rundet (erst `mul`, dann `add`) und nahe der Halbwertsstellen um bis zu `1 ULP` abweicht, wenn Compiler Ausdrücke opportunistisch zusammenziehen.
3. **Nicht standardisierte transzendente `libm`-Approximationen.** Anders als `+` und `*` schwankten elementare Funktionen (`exp`, `log`, `sin`, `cos`, `tanh`, `pow`) vor Einführung korrekt auf `0.5 ULP` gerundeter Bibliotheken wie `CORE-MATH` [3] historisch um `0.5-3.0 ULP` zwischen `glibc`, `musl`, `libSystem` und `ucrt`.
4. **Subnormale `FTZ`-/`DAZ`-Steuerbits und nicht-kanonische `NaN`-Nutzdaten.** Hardwareseitige Fast-Math-Modi, die subnormale Zahlen ($|x| < 2^{-126}$ in `f32`) auf null setzen, sowie unterschiedliche Vorzeichen- und Payload-Weitergabe stiller `NaN`-Werte zwischen `x86`, `Arm` und `RISC-V` verursachen ohne Kanonisierung bitweise Hash-Abweichungen.

<div id="13-four-testable-hypotheses-h1-to-h4" class="anchor-alias" aria-hidden="true"></div>

### 1.3 Vier prüfbare Hypothesen (`H1` bis `H4`)

Wir prüfen vier quantitative Hypothesen in aufsteigender Reihenfolge:

- **`H1` (Hypothese zu Dynamikbereich und Silizium-Multipliziererphysik):** Festkomma-`Q24` (`i64`) erleidet auf realistischen zweiten Momenten von `AdamW` ($g^2 \sim 10^{-15}$) einen Unterlauf von `100%` kleiner Gradienten und wendet zugleich `7.11×` mehr Partialprodukt-Multiplizierergatter auf als `f32` ($4{,}096$ gegenüber $576$); dies begründet, warum skalengetrennte Gleitkommadarstellungen physikalisch unverzichtbar bleiben.
- **`H2` (Hypothese zum Cache-Residenz- und Batch-Umschlagpunkt):** Weder `0.461 BPW` `LUT6` noch `f32`-`SIMD`-`FPU` dominiert universell: `LUT6` gewinnt bei Latenz und `measured_j`, wenn `f32`-Gewichte bei `Batch = 1` den kernlokalen Level-2-Cache sprengen, während vertikal vektorisierte `[f32; 8]`-`SIMD`-`FPU`-Ausführung um `1.66×-4.75×` gewinnt, sobald die Gewichte im Cache liegen oder `Batch >= 64` Speicherzugriffe amortisiert, und dabei `0` `ULP` ISA-übergreifende Drift erreicht.
- **`H3` (Hypothese exakter ganzzahliger systolischer `FP32`-Kacheln):** Die Begrenzung von `INT8 × INT8`-Akkumulationskacheln in systolischen Einheiten und Tensor Cores auf die Tiefe $K_{\text{tile}} \le 512$ hält jede Zwischensumme strikt unterhalb der exakten `24`-Bit-Ganzzahlgrenze von `IEEE-754` `binary32` ($8{,}258{,}048 < 2^{24} = 16{,}777{,}216$) und eliminiert Drift durch systolische Reduktionsreihenfolgen über GPUs und TPUs hinweg.
- **`H4` (Hypothese zum `4,352`-Bit-Kulisch-Hauptbuch und zu Ringen jenseits der Basis 3):** Die Akkumulation von `f64`-Energiebelegen in einem `4,352`-Bit-Kulisch-Superakkumulator (`[u64; 68]`) beseitigt katastrophale Auslöschung von $10^{-21}\text{ J}$ bis $10^{+120}\text{ J}$ unter strikter Assoziativität, während die Erweiterung über ternäre Darstellung zur Basis 3 hinaus auf neun algebraische Ringe (`R0` bis `R8`) `100%` der gehärteten `DSP`-, Tensor-Core-, `PIM`- und physikalischen Sampler-Siliziumeinheiten erschließt.

---

<div id="2-why-fixed-point-alone-fails--dynamic-range-multiplier-gate-physics-and-the-cache-crossover" class="anchor-alias" aria-hidden="true"></div>

## 2. Warum Festkomma allein scheitert: Dynamikbereich, Multiplizierer-Gatterphysik und der Cache-Umschlagpunkt

<div id="21-constant-relative-error-across-616-decades-vs-fixed-point-q24-collapse-h1" class="anchor-alias" aria-hidden="true"></div>

### 2.1 Konstanter relativer Fehler über `616` Dekaden gegenüber dem Kollaps von Festkomma-`Q24` (`H1`)

Vorzeichenbehaftetes `40.24`-Festkomma (`Q24` über `i64`) besitzt einen **konstanten absoluten Gitterabstand** $\Delta_{\text{abs}}(\text{Q24}) = 2^{-24} \approx 5.96046 \times 10^{-8}$ und einen Maximalbetrag $|x|_{\max} = 2^{39} - 2^{-24} \approx 5.49756 \times 10^{11}$. Schrumpft ein physikalisches oder Optimierungssignal um den Faktor $10^k$, verliert `Q24` genau $k$ Dezimalstellen relativer Genauigkeit, bis $|x| < 2^{-25} \approx 2.98 \times 10^{-8}$ identisch auf **`0`** abfällt. Umgekehrt bewahrt `IEEE-754`-`f64` (`1` Vorzeichen- + `11` Exponenten- + `52` explizite Mantissenbits) eine **konstante relative Präzision** $\varepsilon_{\text{mach}} = 2^{-53} \approx 1.11 \times 10^{-16}$ über **`616` Größenordnungen** hinweg (von $2.225 \times 10^{-308}$ normal bis $1.798 \times 10^{+308}$, subnormal erweitert bis $4.94 \times 10^{-324}$):

| Physikalische oder Machine-Learning-Größe | Wahrer Betrag | Ergebnis in Festkomma-`Q24` (`i64`) | `IEEE-754` `f32` (`binary32`) | `IEEE-754` `f64` (`binary64`) |
|---|---|---|---|---|
| **Landauer-Bitlöschung bei Raumtemperatur** ($k_B T \ln 2$) | $2.8709267 \times 10^{-21}\text{ J}$ | **`0` (`100%` Unterlauf)** | `2.8709266e-21` (`24b` exakt) | **`2.8709267e-21` (`53b` exakt)** |
| **Zweitmoment-Update in `AdamW`** $(1 - \beta_2)g^2$, $g = 10^{-6}$ | $1.0 \times 10^{-15}$ | **`0` (`256 / 256` Koord. tot)** | `1.0000000e-15` (`256 / 256` aktiv) | **`1.000000000000000e-15`** |
| **Planetares / mehrjähriges Flotten-Energiehauptbuch** | $1.0 \times 10^{+20}\text{ J}$ | **Überlauf über `i64::MAX` (`5.5e11`)** | `1.0e20` (`24b` exakt) | **`1.0e20` (`53b` exakt)** |

In `h33_float_double_reconciliation_bench.rs` (`Measured`) setzte die Auswertung von `256` realistischen kleinen Transformer-Gradienten $g \in [10^{-6}, 2.56 \times 10^{-4}]$ unter `AdamW` ($\beta_2 = 0.999 \implies \Delta v = 10^{-3} g^2 \in [10^{-15}, 6.55 \times 10^{-11}]$) **`256 / 256` (`100.0%`) der `Q24`-Updates auf null** und brachte damit die adaptive Vorkonditionierung zum Erliegen, während `f32` und `f64` `256 / 256` (`100.0%`) bewahrten.

Auf Transistorebene skalieren kombinatorische Wallace-/Dadda-Feldmultiplizierer quadratisch gemäß $O(W^2)$ mit der Mantissenbreite $W$ [4]:

$$
N_{\text{gates}}(\text{i64}) \propto 64^2 = 4{,}096, \quad N_{\text{gates}}(\text{f64}) \propto 53^2 = 2{,}809, \quad N_{\text{gates}}(\text{f32}) \propto 24^2 = 576, \quad N_{\text{gates}}(\text{BF16}) \propto 8^2 = 64
$$

Gleitkomma trennt die *Skala* (einen kostengünstigen `8`-Bit- oder `11`-Bit-Ganzzahl-Exponentenaddierer) von der *Präzision* ($24 \times 24 = 576$ Partialprodukt-Gatter in `f32`, **`7.11×` kleiner** als $64 \times 64$-Festkomma). Tatsächlich sind selbst schmalbandige ganzzahlige Neuronalformate (`OCP MXINT4`/`MXFP` [5], `PTQ1_0` und `Block64-QAT` in `waiOS`) im Kern **Block-Gleitkomma-Darstellungen (`BFP`)**: Gemeinsame Gruppenexponenten fangen stark randlastige Gewichtsausreißer (`kurtosis > 35`) ab, während innere Skalarprodukte schmal bleiben.

<div id="22-empirical-cache-residency-and-batch-crossover-lut6-vs-f32-simd-fpu-h2" class="anchor-alias" aria-hidden="true"></div>

### 2.2 Empirischer Cache-Residenz- und Batch-Umschlagpunkt (`LUT6` vs. `f32`-`SIMD`-`FPU`, `H2`)

Die Kompression einer `256 × 1024`-Projektion in `0.461 BPW` `Block64-QAT` `JouleBit-LUT6` verkleinert den Gewichtsspeicherbedarf um **`69.41×`** (`1,048,576 B` `f32` $\to$ `15,108 B` `LUT6`) und tauscht arithmetische `FMA`-Operationen gegen Tabellenvorberechnung plus `6`-Bit-Indexextraktion und Level-1-Cache-Gather über Ladeports ein. Das Benchmarking beider Kernels mit Hardware-Leistungstelemetrie über drei physische Hosts hinweg isoliert die exakte physikalische Grenze (`Measured`, `Signed Provenance · Self-Checked`):

| Silizium-Host, Cache-Hierarchie und Messgerät | Arbeitslast-Regime | `Block64` `LUT6` (`15.1 KB`) | Fixierte `[f32; 8]`-`SIMD`-`FPU` (`1.05 MB`) | Empirischer Sieger und physikalischer Mechanismus |
|---|---|---|---|---|
| **`NVIDIA Jetson Thor`** (`1 MB` L2-Cache/Kern, `TI INA238` **`measured_j`**) | **`Batch = 1`** | **`53.67 µs` · `1,677.4 µJ`** | `65.69 µs` · `1,978.4 µJ` | **`LUT6` gewinnt (`1.22×` Tempo, `1.18×` niedrigeres `measured_j`)**: `1.05 MB` `f32` sprengt `1 MB` L2-Cache |
| **`NVIDIA Jetson Thor`** (`TI INA238` **`measured_j`**) | **`Batch = 64`** | `53.13 µs/tok` · `1,430.7 µJ` | **`32.00 µs/tok` · `874.5 µJ`** | **`f32`-`FPU` gewinnt (`1.66×` Tempo, `1.64×` niedrigeres `measured_j`)**: Gewichte `64×` amortisiert |
| **`Apple M3 Ultra`** (`32 MB` P-Core-L2-Cache + `192 MB` `SLC`, `XNU AMU` `reported_j`) | **`Batch = 1`** *(L2-warm)* | `46.62 µs` · Energie zurückgezogen | **`30.10 µs`** · Energie zurückgezogen | **`f32`-`FPU` gewinnt (`1.55×` Tempo)**: `1.05 MB` passt in `32 MB` L2-Cache |
| **`Apple M3 Ultra`** (`XNU AMU` `reported_j`) | **`Batch = 64`** | `45.79 µs/tok` · Energie zurückgezogen | **`17.79 µs/tok`** · Energie zurückgezogen | **`f32`-`FPU` gewinnt (`2.57×` Tempo)**: vertikale `NEON`-`FPU`-Sättigung |
| **`AMD Zen 5`** (`1 MB` L2-Cache + `32 MB` L3-Cache, `Linux RAPL` `reported_j`) | **`Batch = 1`** *(L3-warm)* | `85.42 µs` · `9,049.4 µJ` | **`45.19 µs` · `4,501.1 µJ`** | **`f32`-`FPU` gewinnt (`1.89×` Tempo, `2.01×` niedrigeres `reported_j`)**: `512b`-`FPU` vs. skalares Gather |
| **`AMD Zen 5`** (`Linux RAPL` `reported_j`) | **`Batch = 64`** | `85.09 µs/tok` · `8,490.5 µJ` | **`17.91 µs/tok` · `1,825.9 µJ`** | **`f32`-`FPU` gewinnt (`4.75×` Tempo, `4.65×` niedrigeres `reported_j`)**: rechengebundene `FPU`-Dominanz |

![Zweigeteiltes Datendiagramm. Linkes Feld: Gemessener Latenz- und Joule-Umschlagpunkt zwischen 15.1 KB Block64 LUT6 und 1.05 MB vertikal vektorisierter f32-SIMD-FPU über NVIDIA Jetson Thor TI INA238 measured_j (LUT6 gewinnt 1.22x beim Tempo und 1.18x bei den Joule bei 1 MB L2-Überlauf und Batch=1; f32 gewinnt 1.66x bei Batch=64), Apple M3 Ultra XNU AMU reported_j und AMD Zen 5 Linux RAPL reported_j (f32 gewinnt bis zu 4.75x beim Tempo und 4.65x bei den Joule). Rechtes Feld: Die numerische Vier-Regime-Auswahldisziplin mit Zuordnung von bandbreitenbegrenztem Kalt-Decode (Regime I), rechengebundenem/cache-warmem Prefill (Regime II), mehrskaliger Optimierung und Physik (Regime III) sowie thermodynamischen 4,352-Bit-Kulisch-Hauptbüchern (Regime IV).](/figures/numeric-regime-reconciliation/four-regime-crossover.svg)

*Abbildung 1. Links: Hardwaregemessener Umschlagpunkt zwischen `0.461 BPW` `Block64` `LUT6` und vertikal vektorisierter `[f32; 8]`-`SIMD`-`FPU` über `Jetson Thor` (`TI INA238` `measured_j`), `M3 Ultra` (`XNU AMU` `reported_j`) und `Zen 5` (`Linux RAPL` `reported_j`). Rechts: Resultierende numerische Vier-Regime-Auswahldisziplin. Eine [PNG-Kopie](/figures/numeric-regime-reconciliation/four-regime-crossover.png) wird bereitgestellt.*

---

<div id="3-exact-systolic-fp32-tiles-k_tile--512-and-ring-r8-reproducible-ieee-754" class="anchor-alias" aria-hidden="true"></div>

## 3. Exakte systolische `FP32`-Kacheln (`K_tile <= 512`) und reproduzierbares `IEEE-754` in `Ring R8`

<div id="31-choice-free-proof-of-systolic--tensor-core-exactness-kulischexactfloatlean-h3" class="anchor-alias" aria-hidden="true"></div>

### 3.1 Auswahlfreier Beweis der Exaktheit systolischer Einheiten und Tensor Cores (`KulischExactFloat.lean`, `H3`)

Warum driften `GPU`-Tensor-Cores und systolische `TPU`-`MXU`-Arrays (`BF16 -> FP32`) zwischen Herstellern auseinander? Nicht wegen der Multiplikation, sondern ausschließlich dann, wenn ein `FP32`-Akkumulator $2^{24} = 16{,}777{,}216$ überschreitet, wo sich der Abstand auf dem Ganzzahlgitter von `ulp = 1` auf `ulp >= 2` aufweitet. Für beliebige ganzzahlkodierte Gewichte und Aktivierungen mit $|w_{ik}| \le 127$ und $|x_k| \le 127$ (`Ternary` $\subset$ `Pentary` $\subset$ `INT4` $\subset$ `MXINT8`) garantiert die Zerlegung der Reduktionstiefe $K$ in beschränkte Kacheln von $K_{\text{tile}} \le 512$:

$$
\left|\sum_{k=1}^{K_{\text{tile}}} w_{ik} x_k\right| \le 512 \times 127^2 = 512 \times 16{,}129 = 8{,}258{,}048 < 2^{23} < 2^{24} = 16{,}777{,}216
$$

In `proofs/WaiosProofs/KulischExactFloat.lean` (`Lean 4.36.0`, `0` `sorry`, `0` `Classical.choice`, `0` `ofReduceBool`, nachgespielt über `6 / 6` unabhängige Beweiskerne [6]) verankern vier Theoreme diese Schranke sowie ihre exakte Versagensgrenze:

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

1. `kulisch_int8_product_bound`: $\forall w, x \in [-127, 127],\; w \cdot x \in [-16{,}129, +16{,}129]$, bewiesen über vier nichtnegative binomische Ausdrücke $(127 \pm w)(127 \pm x) \ge 0$.
2. `kulisch_512_tile_step_and_significand_bound`: In jedem Schritt $k < 512$ gilt $|\text{acc} + p| \le 8{,}258{,}048 < 16{,}777{,}216$, sodass `binary32RneGrid (acc + p) = acc + p` gilt (`0` Rundungsfehler an jeder Stufe).
3. `kulisch_binary32_significand_tightness_witness`: Jede Ganzzahl $z \in [-16{,}777{,}216, +16{,}777{,}216]$ wird identisch auf `binary32` abgebildet, während bei $z = 2^{24} + 1 = 16{,}777{,}217$ (`ulp = 2`) unter `RNE` `binary32RneGrid 16777217 = 16777216 != 16777217` gilt.
4. `kulisch_systolic_tree_vs_sequential_invariance`: Innerhalb von Teilsummen aus $[-2{,}064{,}512, +2{,}064{,}512]$ ($4 \times 2{,}064{,}512 = 8{,}258{,}048 < 2^{24}$) werten sequenzielle Linksfaltung, balancierte binäre systolische Baumakkumulation und transponierte Multi-Worker-Reduktionen auf **exakt dasselbe `binary32`-Bitmuster (`0` `ULP` Drift)** aus.

Da $8{,}258{,}048$ unterhalb von $2^{23} = 8{,}388{,}608$ liegt und damit eine Sicherheitsreserve von `2.03×` unter $2^{24}$ bietet, bleiben selbst asymmetrische `INT8`-Codes ($[-128, +127]$, maximales Produkt $(-128)(-128) = 16{,}384$, $512 \times 16{,}384 = 8{,}388{,}608 = 2^{23} < 2^{24}$) in `FP32`-Tensor-Core- und `TPU`-`MXU`-Akkumulatoren über Silizium von `NVIDIA Blackwell`, `AMD CDNA`, `Apple AMX/Metal`, `Google Cloud TPU v4-v7`, `AWS Trainium` und `Groq LPU` hinweg zu `100%` exakt.

<div id="34-operational-decision-procedure-for-runtime-ring-dispatch" class="anchor-alias" aria-hidden="true"></div>

### 3.4 Operationelles Entscheidungsverfahren für die Ring-Auswahl zur Laufzeit

Zum Zeitpunkt der Operatorbindung wählt die `waiOS`-Laufzeitumgebung den optimalen deterministischen Ring ohne manuelle Abstimmung anhand von vier statischen `I16`-`joule.shape`-Prädikaten aus:

$$
\operatorname{SelectRing}(W, B, \kappa, \text{role}) = \begin{cases}
R_8 \text{ (`ExactF64Superaccumulator`)}, & \text{if } \text{role} = \text{Ledger} \lor \text{role} = \text{AllReduce}, \\
R_8 \text{ (`f64` + `Dot2`)}, & \text{if } \text{role} = \text{Optimizer} \lor \kappa > 10^6, \\
R_3 \text{ ($K_{\text{tile}} \le 512$ Systolic)} \lor R_8 \text{ (`[f32; 8]`)}, & \text{if } B \ge 16 \lor |W|_{\text{bytes}} \le C_{\text{L2, L3}}, \\
R_0 \text{ (`LUT6`)} \lor R_1 \text{ ($E_8$)} \lor R_2 \text{ (`APoT`)}, & \text{otherwise (`Batch = 1..4` cold `DRAM` / edge `SRAM`).}
\end{cases}
$$

<div id="32-ring-r8-waios_ringsieee754_repro--zero-drift-f32-gemm-dot2-and-4352-bit-kulisch-ledgers-h4" class="anchor-alias" aria-hidden="true"></div>

### 3.2 `Ring R8` (`waios_rings::ieee754_repro`): Driftfreie `f32`-GEMM, `Dot2` und `4,352`-Bit-Kulisch-Hauptbücher (`H4`)

Implementiert in `#![no_std]`- und `#![forbid(unsafe_code)]`-konformem Rust (`BLAKE3 = 1407af321ff786afd4562df441d7feed151ec516c8ac9f2984591ad739d47a93`), stellt `Ring R8` drei exakte bzw. reproduzierbare `IEEE-754`-Primitive bereit:

1. **Vertikal vektorisierte, kanonisch paarweise `[f32; 8]`-`GEMM` (`batched_pinned_f32_gemm`).** Herkömmliches `BLAS` vektorisiert *horizontal* entlang der Reduktionsachse $k$ und koppelt dadurch die Klammerung an die Lanebreite von `NEON` (`4`) gegenüber `AVX-512` (`16`). Stattdessen legt `Ring R8` einen kanonischen balancierten binären $k$-Baum fest (`PairwiseTreeAccF32`, `0` Heap-Bytes) und vektorisiert *vertikal über `8` Batch-Tokens* (`[f32; 8]`). Jede `SIMD`-Lane berechnet ein unabhängiges Token ohne horizontale Shuffles, stimmt mit dem Einzel-Token-Aufruf `pinned_pairwise_dot_f32` über alle `ISA`s hinweg auf **`0` `ULP`** überein und erreicht zugleich `17.79-17.91 µs/tok` auf `M3 Ultra` und `Zen 5`.
2. **`FMA`-freie fehlerfreie `106`-Bit-Transformationen (`Dot2`).** Mittels Veltkamp-Zerlegung ($c = (2^{27} + 1)a$), Dekkers `TwoProd` und Knuths `TwoSum` (`Dot2` nach Ogita, Rump und Oishi [7]) liefert `dot2_compensated_f64` eine Arbeitspräzision von `~106` Bit (`quad-double`) mit Register-`FPU`-Geschwindigkeit, *ohne vom Vorhandensein einer Hardware-`FMA` abzuhängen*, und gewinnt bei $((10^9 + 1)(10^9 - 1)) + 3.25 + 0.25 - ((10^9 + 1)(10^9 - 1))$ exakt `3.5` (`0` `ULP`) zurück, wo naives `f64` auf `0.0` kollabiert.
3. **Ulf Kulischs exakter `4,352`-Bit-(`binary64`)-Superakkumulator (`[u64; 68]`, `544 B`, `ExactF64Superaccumulator`) [8].** Man betrachte die Summation von fünf physikalischen Energiehauptbuch-Einträgen, die von kosmologischen bzw. Flottenreserven bis hinunter zu einer einzelnen Landauer-Bitlöschung reichen:

$$
S = \bigl[+10^{120},\; +1.0,\; +2.8709267 \times 10^{-21},\; -10^{120},\; -1.0\bigr]\text{ J} = +2.8709267 \times 10^{-21}\text{ J}
$$

Festkomma-`Q24` begrenzt asymmetrisch, löscht den Landauer-Term aus und gibt **`-5.96046 × 10^-8 J`** zurück (falsches Vorzeichen, um den Faktor $2 \times 10^{13}\times$ falsche Größenordnung). Naives `f64` von links nach rechts verschluckt $+1.0$ und $+2.87 \times 10^{-21}$ in $+10^{120}$, löscht $10^{120} - 10^{120} \to 0.0$ aus, addiert $-1.0$ und liefert **`-1.0 J` zurück, womit negative physikalische Joule halluziniert werden**. Da jedes endliche `f64` eine exakte dyadische rationale Zahl $(-1)^s \cdot m \cdot 2^e$ ($0 \le m < 2^{53}$, $-1074 \le e \le 971$) ist und jedes Produkt `f64 * f64` die Schranke $-2148 \le e_x + e_y \le 1942$ erfüllt, akkumuliert Kulischs festes Zweierkomplement-Register von `4,352` Bit (`544 B`, `8.5` Cachezeilen) **beliebig viele `f64`-Werte oder -Produkte in jeder Thread- oder Knotenpermutation ohne jegliche Zwischenrundung** und rundet erst beim Auslesen ein einziges Mal (`0.5 ULP` `RNE`: `+2.8709267e-21 J` über `100%` aller Permutationen).

<div id="33-bit-level-derivation-of-the-4352-bit-kulisch-register-and-fma-free-dot2" class="anchor-alias" aria-hidden="true"></div>

### 3.3 Herleitung des `4,352`-Bit-Kulisch-Registers auf Bitebene und `FMA`-freies `Dot2`

Um eine unabhängige Implementierung in `#![no_std]`-Laufzeitumgebungen unmittelbar nachvollziehbar zu machen, halten wir die exakte Bitgeometrie von `ExactF64Superaccumulator` (`crates/waios-rings/src/ieee754_repro.rs`) und `dot2_compensated_f64` fest:

1. **Exakte dyadische Produktspannweite (`4,196` Mantissenpositionen + Übertragsschutz).** Jeder normale oder subnormale endliche `IEEE-754`-`binary64`-Wert lässt sich eindeutig als $x = (-1)^s \cdot M \cdot 2^E$ mit $M \in [0, 2^{53} - 1] \cap \mathbb{Z}$ und $E \in [-1074, 971] \cap \mathbb{Z}$ schreiben (wobei $2^{-1074} = 2^{-1022 - 52}$ das kleinste subnormale Quant $\approx 4.94 \times 10^{-324}$ und $(2^{53}-1)\cdot 2^{971} \approx 1.79769 \times 10^{308}$ das größte endliche `f64` darstellt). Für jedes exakte Produkt $p = x \cdot y$ gilt:

$$
p = (-1)^{s_x \oplus s_y} (M_x M_y) \cdot 2^{E_x + E_y}, \qquad 0 \le M_x M_y < 2^{106}, \qquad -2148 \le E_x + E_y \le 1942
$$

Das niedrigstwertige Bit von $p$ liegt beim Gewicht $2^{-2148}$, während das höchstwertige Bit eines maximalen Produkts $(2^{53}-1)^2 \cdot 2^{1942} < 2^{2048}$ beim Gewicht $2^{2047}$ liegt, also über eine Spannweite von $2047 - (-2148) + 1 = 4{,}196$ Bitpositionen. Die Reservierung von `68` Zweierkomplement-`u64`-Wörtern (`68 × 64 = 4,352` Bit = `544 B`) verankert Bit `0` von Wort `0` bei $2^{-2148}$ und Bit `63` von Wort `67` bei $2^{+2203}$ (`156` vorzeichenbehaftete Übertrags-/Borgeschutzbits oberhalb von $2^{2047}$, was über $2^{155}$ maximale `f64 * f64`-Produktakkumulationen ohne Überlauf erlaubt). Da die Zweierkomplement-Ganzzahladdition `acc.merge(&peer_acc)` strikt assoziativ und kommutativ ist:

$$
\forall A, B, C \in \mathbb{Z}/2^{4352}\mathbb{Z}, \qquad (A \oplus B) \oplus C = A \oplus (B \oplus C), \qquad A \oplus B = B \oplus A
$$

erzeugen verteilte `LedgerEnergyReceipt`-Reduktionen in `JouleDB` über beliebige Thread-Zeitpläne oder Netzwerktopologien hinweg bitidentische `544 B`-Superakkumulatoren und bitidentische abschließende `0.5 ULP`-`RNE`-Auslesewerte.

2. **`FMA`-freie fehlerfreie `Dot2`-Transformationen (`~106`-Bit-Arbeitspräzision).** Wo `544 B` pro Skalar unnötig sind (etwa in geometrischen inneren `PDE`-/`CAD`-Schleifen in Regime III), zerlegt die Veltkamp-Spaltung jedes `53`-Bit-`f64` $a$ über $c = (2^{27} + 1) \otimes a$ in exakte obere `26`-Bit- und untere `27`-Bit-Hälften $(a_{\text{hi}}, a_{\text{lo}})$:

$$
a_{\text{hi}} = c \ominus (c \ominus a), \qquad a_{\text{lo}} = a \ominus a_{\text{hi}}, \qquad a = a_{\text{hi}} + a_{\text{lo}} \text{ (exact)}
$$

Dekkers `TwoProd` berechnet anschließend $(p, e) = \operatorname{TwoProd}(a, b)$ mit $p + e = a \cdot b$ **exakt in reinem `IEEE-754` mit `+`, `-`, `*` und null `FMA`-Befehlen**, was Drift durch unterschiedliche `FMA`-Verfügbarkeit zwischen `x86`, `Arm` und `wasm32` beseitigt und zugleich die effektive Mantissenpräzision von `53` Bit auf `106` Bit verdoppelt.

---

<div id="4-the-four-regime-numeric-discipline-and-the-nine-ring-atlas-r0-to-r8" class="anchor-alias" aria-hidden="true"></div>

## 4. Die numerische Vier-Regime-Disziplin und der Neun-Ringe-Atlas (`R0` bis `R8`)

<div id="41-four-regime-numeric-selection-discipline" class="anchor-alias" aria-hidden="true"></div>

### 4.1 Numerische Vier-Regime-Auswahldisziplin

| Numerisches Regime | Arbeitslast und physikalische Nebenbedingung | Kanonisches `waiOS`- / `JouleDB`-Substrat | Physikalischer Grund, warum konkurrierende Darstellungen unterliegen |
|---|---|---|---|
| **Regime I · Bandbreitenbegrenztes Kalt-Decode und Edge-`SRAM`** | `Batch = 1..4`-Decode oberhalb des `L2`-/`L3`-Caches (`> 32 MB`) oder kachellokales `SRAM` auf `MCU`/`FPGA`/`Tensix` | `Block64-QAT` `JouleBit-LUT6` / `SIMD-LUT4` (`Q24`-`i64`-Ring, `0.461-1.45 BPW`) | `f32` bewegt `69.41×` mehr `DRAM`-Bytes/Token; `LUT6` gewinnt `1.22×` beim Tempo / `1.18×` bei `measured_j` auf `Thor` mit `1 MB` L2-Überlauf |
| **Regime II · Rechengebundenes Prefill und Cache-warme Schichten** | `Batch >= 16-64`-Prefill, Batch-`SQL`-Scoring oder `<= 32 MB` große im Cache liegende Spezialistenschichten | Vertikal vektorisiertes `[f32; 8]` `PinnedPairwiseF32` (`Ring R8`) oder systolisches `R3` mit $K_{\text{tile}} \le 512$ | Dedizierte $24 \times 24$- / $8 \times 8$-Hardware-`FPU`s und Tensor Cores schlagen `LUT6`-Gather um `1.66×-4.75×` beim Tempo und `1.64×-4.65×` bei den J bei `H_proc = 0` |
| **Regime III · Mehrskalige Optimierung, Physik und Geometrie** | `AdamW`-Momente ($g^2 \sim 10^{-15}$), `RoPE`/Softmax, `PDE`/`CAD`/Robotik-Kinematik ($\kappa \le 10^{30}$) | `IEEE-754` `f32`/`f64` + `FMA`-freies `Dot2` (`~106`-Bit) + `CORE-MATH` `0.5 ULP` [3] | `Q24` setzt `256 / 256` kleine `AdamW`-Koordinaten auf `0`; `Dot2` liefert kompensierte `106`-Bit-Präzision ohne `FMA`-Drift |
| **Regime IV · Thermodynamische Hauptbücher und parallele Reduktionen** | `LedgerEnergyReceipt`-Summen in `JouleDB` ($10^{-21}\text{ J}$ bis $10^{+120}\text{ J}$), Merkle-Abrechnung, verteiltes All-Reduce | `ExactF64Superaccumulator` (`4,352`-Bit-`[u64; 68]`-Kulisch-Superakkumulator) | Naives `f64` halluziniert `-1.0 J` unter Auslöschung und schwankt mit der Thread-Reihenfolge; `Q24` läuft über; Kulisch ist zu `100%` assoziativ und auf `0.5 ULP` exakt |

<div id="42-why-radix-3-ternary-alone-leaves-80-of-silicon-dark--and-the-r0-to-r8-atlas" class="anchor-alias" aria-hidden="true"></div>

### 4.2 Warum ternäre Arithmetik zur Basis 3 allein `80%+` des Siliziums dunkel lässt, und der Atlas von `R0` bis `R8`

Das klassische Lehrbuchargument für ternäre Arithmetik minimiert die Basisökonomie $E(r, N) = r \cdot \lceil \log_r N \rceil$ bei $r = e \approx 2.718 \implies 3$ [9]. Auf realem physikalischem Silizium scheitert diese Herleitung an vier unabhängigen Annahmen: (i) `CMOS`-`SRAM`, `DRAM` und Busse sind physikalisch bistabil ($r_{\text{phys}} = 2$), sodass $\log_2 3 \approx 1.585$ Bit/Trit entweder `20.8%` der `2`-Bit-Zustände verschwendet oder Divisions-Entpacken mit `5` Trits pro Byte (`243 / 256`) verlangt; (ii) Einheitsbeträge $\{-1, 0, +1\}$ bieten null gruppeninternen Dynamikbereich für stark randlastige Kanäle; (iii) kartesische Hyperwürfel $\{-1, 0, +1\}^d$ erleiden in hohen Dimensionen Formungs- und Packungsverluste gegenüber Viazovskas optimalen Kugelpackungen $E_8$ in 8D und dem Leech-Gitter $\Lambda_{24}$ in 24D [10, 11]; und (iv) die Synthese multipliziererfreier ternärer Logik auf einem `AMD Kria KV260` (`XCK26`) ließ **`1,248 / 1,248` (`100%`) gehärtete $27 \times 18$-Bit-`DSP48E2`-Multiplizierer ungenutzt**, ebenso wie skalares ternäres Entpacken `80%+` der Chipfläche auf `TPU`-`MXU`s und `GPU`-Tensor-Cores brachliegen lässt.

![Zweigeteiltes technisches Diagramm. Linkes Feld: Bit-Spannweite des 4,352-Bit-Kulisch-Superakkumulators für binary64 (68 x u64 = 544 B) von 2^-2148 bis 2^+2203, der [+10^120, +1.0, +2.87e-21, -10^120, -1.0] J exakt auf +2.8709267e-21 J auflöst, wo Q24 -5.96e-8 J und naives f64 -1.0 J liefert, daneben die exakte FP32-Ganzzahlgrenze K_tile <= 512 (8,258,048 < 16,777,216 gegenüber dem RNE-Zeugen 16,777,217). Rechtes Feld: Der algebraische Neun-Ringe-Atlas R0 bis R8 mit Zuordnung von Boolescher LUT6, E8-/Leech-Gittern, dyadischem PoT/CSD, systolischen Pentär-/MXINT8-Kacheln, übertragsfreiem RNS/NTT, Tropical/AdderNet, ganzzahliger Clifford-PGA, physikalischem Propose-and-Certify R7 und reproduzierbarem IEEE-754 R8 auf alle 14 globalen Beschleunigerfamilien.](/figures/numeric-regime-reconciliation/kulisch-and-r0-r8-rings.svg)

*Abbildung 2. Links: Spannweite des exakten `4,352`-Bit-Kulisch-`binary64`-Superakkumulators gegenüber der `-1.0 J`-Auslöschung in naivem `f64` sowie die Tensor-Core-Ganzzahlexaktheitsgrenze $K_{\text{tile}} \le 512$ (`8,258,048 < 2^24`). Rechts: Algebraischer Neun-Ringe-Atlas (`R0` bis `R8`) zur Beseitigung ungenutzten Siliziums über `14` globale Compute-Fabric-Familien ([`/hardware-constellation/`](/hardware-constellation/)). Eine [PNG-Kopie](/figures/numeric-regime-reconciliation/kulisch-and-r0-r8-rings.png) wird bereitgestellt.*

Um keinerlei Hardware brachliegen zu lassen, bildet `waiOS` neun algebraische und physikalische Ringe (`R0` bis `R8`) auf genau die nativen Ausführungseinheiten von `14` globalen Compute-Fabric-Familien ab:

| Ring-ID | Algebraische Struktur und Darstellung | Effektive Dichte | Wo er skalares Ternär $\{-1, 0, +1\}$ übertrifft | Primäre native Siliziumziele |
|---|---|---|---|---|
| **`R0`** | Boolesche Sub-Bit-Logik / `BenesLUT6` ($\mathbb{F}_2^k \to \mathbb{F}_2$) | `0.0-0.5 BPW` | `0` Laufzeit-`MAC`s; kompiliert auskristallisierte Fähigkeiten direkt in `64`-Bit-`LUT`-Wahrheitstabellen oder `P4`-Match-Action-Stufen | `FPGA`s (`XCK26`, `VU47P`, `XC7`, `iCE40`), `CGRA`s, `Pensando`-`P4`-`DPU`s |
| **`R1`** | $E_8$-Gosset- und Leech-$\Lambda_{24}$-Gitter-`VQ` ($D_8^+$, `QuIP#`/`QTip` [11]) | `1.5-2.0 BPW` | Optimale Kugelpackung in 8D/24D [10]; niedrigerer Quantisierungs-`MSE` bei `< 2 BPW` über exakte Paritätsoperation `XOR + add` | Bandbreitenbegrenztes Decode auf `CPU`s, `GPU`s, `LPU`s, `UPMEM` `DRAM-PIM`, `UMA` |
| **`R2`** | Dyadisches `PoT`, `APoT` / `CSD` ($\pm 2^{-a} \pm 2^{-b}$) und `LNS` | `2.0-4.0 BPW` | Multipliziererfreies `shift + add` *mit* `48-96 dB` Ausreißer-Dynamikbereich und `100%` Basis-2-Codedichte (`0` Basis-3-Entpacken) | `DSP`-freie `FPGA`s, Bare-Metal-`Cortex-M`-/`RISC-V`-`MCU`s, `SSM`-/Attention-Ausreißer |
| **`R3`** | Balanciertes Pentär $\{-2..+2\}$ / `MXINT4` / `MXINT8` ($K_{\text{tile}} \le 512$) | `2.32-8.0 BPW` | Aktiviert `100%` der gehärteten Tensor Cores, `TPU`-`MXU`s, `DSP48E2`s (`2× INT8` SIMD), `XDNA 2` und `Hexagon HVX` bei `H_proc = 0` | `TPU v4-v7`, `Blackwell`/`CDNA`, `Trainium`, `Groq LPU`, `Cerebras WSE-3`, `XCK26` |
| **`R4`** | Übertragsfreies `RNS` ($\prod \mathbb{Z}/m_i\mathbb{Z}$), `RRNS` und Restkörper-`NTT` ($\mathbb{Z}_p$) | Exakt modular | `100%` übertragsfreie parallele `O(1)`-`LUT`-Kanäle; `1`-Pass-Heilung kosmischer Strahlungsfehler (`RRNS`); exakte $O(N\log N)$-`SSM`/`FHE`/`ZKP` | `LUT6`-`FPGA`s, `UPMEM`-`PIM`, photonische `WDM`-`NPU`s, `Fabric`-`VPU`s, Raumfahrt-Silizium |
| **`R5`** | Tropischer Halbring $(\mathbb{Z}, \max, +)$ und $L_1$-`AdderNet` ($-\|W - X\|_1$) | Exakt `i8`/`i16` | `0` Multiplikationen dank `ReLU`-tropischer Isomorphie; löst Viterbi/Routing in einem Komparatorbaum-Durchlauf | `BlueField`-/`Pensando`-`DPU`s, `Hailo`-/`Ethos-U55`-Edge-`NPU`s, `FPGA`-Bäume |
| **`R6`** | Ganzzahlige Clifford-`PGA` $\mathcal{G}(3,0,1)$ und Lipschitz-Quaternionen $\mathbb{H}_{\mathbb{Z}}$ | Exakter Rotor | Exakte $SE(3)$-Starrkörper-Äquivarianz mit `4×-9×` weniger Parametern als $3 \times 3$-Matrizen und `0` Drift | Verkörperte Robotik, `MuJoCo`-Zwillinge, `CAD`/`FEA`, biomolekulare Geometrie |
| **`R7`** | Physikalisches Propose-and-Certify ($\mathcal{O}_{\text{phys}} \to C(z^*) \in \{0,1\}$) | `1` Spike/`p-bit`/Qubit | Macht verrauschte Quanten-, photonische (`TFLN`/`MZI`), neuromorphe (`TTFS`), `p-bit`- oder Organoid-Sampler (`MEA`) über exakte ganzzahlige Residuen-/Zeugentore zu `H_res = 0`-Engines | `IonQ`-/`IBM`-/`QuEra`-/`D-Wave`-`QPU`s, `Q.ANT`, `Loihi 2`/`Xylo`, `Extropic`, `FinalSpark` |
| **`R8`** | Reproduzierbares und exaktes `IEEE-754` (`[f32; 8]` paarweise, `Dot2`, `4,352b` Kulisch) | `32-4,352 b` | `616` Dekaden relative Präzision, `1.66×-4.75×` Cache-warmer/gebatchter `FPU`-Sieg, `0` `ULP` Drift, assoziative exakte Joule-Hauptbücher | Alle `IEEE-754`-`CPU`-`SIMD`-Einheiten (`AVX-512`, `NEON`, `SVE2`, `RVV`, `VSX`, `LSX`) und `GPU`-`FPU`s |

---

<div id="5-eliminating-stranded-silicon-across-all-14-global-compute-fabric-families" class="anchor-alias" aria-hidden="true"></div>

## 5. Beseitigung ungenutzten Siliziums über alle `14` globalen Compute-Fabric-Familien

Ein zentrales technisches Versagen von Einzelformat-Laufzeitumgebungen (seien es reine `CUDA`-`BF16`-Frameworks oder reine ternäre CPU-Nachschlage-Laufzeitumgebungen) ist *ungenutztes Silizium* (stranded silicon): bezahlte Hardware-Multipliziererspalten, systolische Arrays, Vektoreinheiten oder In-Memory-Bankprozessoren bleiben untätig. Tabelle 5 ordnet die neun `waiOS`-Ringe (`R0` bis `R8`) allen **`14` globalen Compute-Fabric-Familien** zu, die in [`/hardware-constellation/`](/hardware-constellation/) katalogisiert sind (`Measured`-Laborstatus sowie Architekturspezifikationen unter `Company-reported` und `Literature / Reported`):

| Globale Fabric-Familie | Repräsentative Silizium-Ökosysteme | Nativer Hardware-Datenpfad | Zugewiesene `waiOS`-Ringe und Invarianzvertrag |
|---|---|---|---|
| **1 · Systolische Hyperscaler-`TPU`s und Tensor-`ASIC`s** | Google Cloud `TPU v4-v7`, `Coral Edge TPU`, AWS `Trainium`/`Inferentia2`, Azure `Maia`, Huawei `Ascend` | Systolische `128×128`- / `256×256`-`BF16 -> FP32`- und `INT8 -> INT32`-`MXU`s | **`R3`** ($K_{\text{tile}} \le 512$ exakte Ganzzahl-in-`FP32`-`MXU`, `H_proc = 0`) + **`R8`** (`VPU`-Reduktionen) |
| **2 · Deterministische `SRAM`-`LPU`s, Wafer- und Datenfluss-`ASIC`s** | Groq `LPU` (`230 MB` `SRAM`), Cerebras `WSE-3` (`44 GB` `SRAM`), SambaNova `RDU`, Tenstorrent `Tensix`, `MN-Core 2`, Furiosa `RNGD`, `Maverick-2` | Compilergeplante `VLIW`-Ströme, `900k` räumliche Wafer-Kerne, `5`-RISC-V- + `1.5 MB`-`SRAM`-`Tensix`-Kacheln | **`R1`** (`E8`-`VQ` im Kachel-`SRAM`), **`R3`** (`INT8`-/`MXFP`-Exaktkachel), **`R4`** (`RNS` pro Kachel) |
| **3 · `GPU`-`SIMT`- und Matrixkachel-Fabrics** | NVIDIA `Blackwell` (`sm_110` `Jetson Thor`, `B200`), AMD `CDNA3/4` und `RDNA 3.5` (`Radeon 8060S`), Apple `Metal 4`, Intel `Xe`/`Gaudi`, Qualcomm `Adreno 643` | `IMMA`- / `WMMA`- / `simdgroup_matrix`-Tensor-Cores + `WGSL`-Workgroup-`SRAM` + `SPIR-V` `OpSUDotAccSat` | **`R3`** ($K_{\text{tile}} \le 512$ Tensor Core), **`R0`/`R2`** (Workgroup-`SRAM`-Butterfly), **`R8`** (`[f32; 8]` und `Dot2`) |
| **4 · Räumliche Client- und Edge-`NPU`s** | AMD `XDNA 2` (`AIE-ML v2`), Qualcomm `Hexagon v68-v79` (`HVX`+`HMX`), Apple `ANE`, `Hailo-8/10H` | `2D`-`VLIW`-Kachelgitter, `1024b` `HVX` (`103 GMAC/s` `Measured`), palettierte `LUT16`-Graph-Engines | **`R3`** (`INT8 -> INT32` exaktes Shift-Runden), **`R1`** (`lut16` palettiert), **`R5`** (räumliche $L_1$-Norm auf `Hailo`) |
| **5 · `FPGA`s, `CGRA`s und räumliche Logik** | AMD `Kria XCK26` (`117k` `LUT6` + `1,248` `DSP48E2`), `Virtex VU47P` (`9,024` `DSP48E2`), `Artix-7`, `Versal`, Intel `Agilex 7`, Lattice `iCE40`, Efficient `E1` | `6`-Eingangs-`LUT`-Fabric + gehärtete $27 \times 18 \to 45$-Bit-`DSP48E2`-Spalten + `BRAM`/`UltraRAM` | **`R0`** (`BenesLUT6` im `LUT`-Fabric) **gleichzeitig mit `R3`** (`2× INT8`-Zweikanalpackung auf allen `1,248` `DSP48E2`s!) |
| **6 · In-Network-`DPU`s und Enklaven** | NVIDIA `BlueField-3/4` (`256`-Thread-`RISC-V`-`DPA`), AMD `Pensando` (`P4` `TCAM`+`SRAM`), Marvell `OCTEON 10`, AWS `Nitro` | `400-800 Gbps`-Paket-Match-Action-Pipelines bei Leitungsrate und Hardware-Enklaven | **`R0`** (`BenesLUT6` `1:1` in `P4`-Match-Action-Tabellen kompiliert) + **`R5`** (tropisches Leitungsraten-Routing) |
| **7 · Processing-in-Memory (`PIM`)** | `UPMEM` `DRAM-PIM` (`2,560` `32b`-`RISC`-`DPU`s in `DDR4`-`DIMM`s, `> 2 TB/s`), SK Hynix `GDDR6-AiM`, Samsung `HBM-PIM` | Multipliziererfreie `RISC`-Bankprozessoren (`64 KB` `WRAM`/Bank) und `MAC`s auf Bankebene | **`R0`/`R1`/`R4`** (übertragsfreies `RNS` + `10,000`-Bit-`BinaryHV`-`XOR+POPCNT` direkt in `DRAM`-Bänken) |
| **8 · Quantenverarbeitungseinheiten (`QPU`s)** | Ionenfallen (`IonQ`, `Quantinuum`), supraleitend (`IBM Heron`, `IQM`, `Rigetti`), Neutralatome (`QuEra`, `Pasqal`), photonisch (`Quandela`), `D-Wave` | Natives Quanten-Sampling über `GPI2`/`CZ`/Rydberg-Blockade/`QUBO` | **`R7`** (Quantenvorschlag $z^* \to$ exaktes ganzzahliges digitales Zeugentor $C(z^*) = 1$, `H_res = 0`) |
| **9 · Klassische photonische Tensor- und `NTT`-Engines** | `Q.ANT LENA` (analoge photonische `TFLN`-`NPU`), Lightmatter `MZI`, optische `NTT` `Etile` von Optalysys | Nichtlineare optische Wellenmischung, $SU(N)$-Clements-`MZI`-Gitter, optische Fourier-/`NTT`-Verarbeitung | **`R7`** (optischer Vorschlag + digitales iteratives Residuum $r = b - A\hat{x}$) und **`R4`** (`WDM` `1` Modul/Wellenlänge) |
| **10 · Ereignisgesteuertes neuromorphes Silizium** | SynSense `Xylo Audio 3`, Intel `Loihi 2` (`Hala Point`), `SpiNNaker2`, BrainChip `Akida` | Synchrone ganzzahlige `CuBa-LIF`-Kerne (`Xylo`) und asynchrone Gitter abgestufter Spikes | **`R3`** (`100%` deterministisches ganzzahliges `SNN` auf `Xylo`) und **`R7`** (`TTFS`-Spike-Vorschlag + digitales Tor) |
| **11 · Thermodynamisches `p-bit`-Silizium** | Extropic `X-0`/`Z-1` (thermisches `p-bit`-Rauschen), Normal Computing `CN101` | Sub-Threshold-Boltzmann-/Gibbs-Relaxation bei $k_B T$ und Ornstein-Uhlenbeck-Diffusion | **`R7`** (Femtojoule-Gibbs-Stichprobenvorschlag hinter exaktem ganzzahligem Energie-/Nebenbedingungstor) |
| **12 · Vertrauliche `TEE`- und `ZKP`-/`FHE`-`VPU`s** | Intel `TDX`, AMD `SEV-SNP`, NVIDIA `CC`, Fabric `VPU`, Cornami `TruStream`, Ingonyama | Hardware-Speicherverschlüsselung + `Goldilocks`-/`BabyBear`-/`Mersenne31`-`NTT` und `TFHE` | **`R4`** (Primkörper-`NTT` für `ZK-STARK`-Beweise) und **`R0`** (`BenesLUT6` $\equiv$ programmierbares `TFHE`-Bootstrapping) |
| **13 · Biocomputing- / Wetware-Plattformen** | FinalSpark `Neuroplatform`, Cortical Labs `CL1` | Lebende kortikale Organoide / Nervenzellkulturen auf `CMOS`-`MEA`s | **`R7`** (biologischer Spike-Zug-Reservoirvorschlag strikt hinter digitalem Tor `C(z^*) = 1` isoliert) |
| **14 · Globale `CPU`-Vektor-`ISA`s und `MCU`s** | `x86_64` (`AMX`/`AVX-512`), `ARMv9` (`SME2`/`SVE2`), `RISC-V` (`RVA23` `RVV`), `s390x`, `OpenPOWER` (`MMA`), `LoongArch64`, `Cortex-M55` + `Ethos-U55` | `128-1024b`-Vektor-/Matrixregister und deterministische `SRAM`-/`MRAM`-`MCU`s | **`R0`-`R6` + `R8`** (bitexakt über `11` Ziele `840d67d0...` und `Ring R8` `1407af32...`, `0` `ULP`) |

<div id="51-end-to-end-multi-regime-forward-backward-and-ledger-execution-flow" class="anchor-alias" aria-hidden="true"></div>

### 5.1 Durchgängiger Multi-Regime-Ausführungsfluss für Vorwärtslauf, Rückwärtslauf und Hauptbuchabrechnung

In einem realen autonomen System mit gemischter Arbeitslast (das kontinuierliches Prompt-Prefill, autoregressives Einzelbenutzer-Token-Decode, fortlaufende Online-Gewichtsaktualisierungen und kryptografische Energieabrechnung kombiniert) führt das Erzwingen eines einzigen Zahlenformats über alle vier Phasen hinweg zu gravierenden Einbußen bei Latenz, Energie oder numerischer Stabilität. Unter der numerischen Vier-Regime-Auswahldisziplin wechselt ein einzelner Zyklus aus Vorwärtslauf, Rückwärtslauf und Abrechnung nahtlos zwischen den Darstellungen, ohne jemals die herstellerübergreifende bitweise Reproduzierbarkeit einzubüßen:

1. **Prefill-Phase (`Batch = 64`, Regime II $\to$ `Ring R8` / `R3`):** Eingehende Kontextblöcke laufen auf vertikal vektorisierten `[f32; 8]`-`SIMD`-`FPU`-Bäumen (`17.79-32.00 µs/tok`, `1.66×-4.75×` schneller als `LUT6`) oder systolischen `INT8 -> FP32`-Tensor-Cores mit $K_{\text{tile}} \le 512$ (`8,258,048 < 2^24`, `0` Rundungsfehler).
2. **Decode-Phase (`Batch = 1`, kaltes `DRAM` / `1 MB` L2-Überlauf, Regime I $\to$ `R0`/`R1`/`Q24`):** Die autoregressive Einzel-Token-Generierung schaltet auf um `69.41×` komprimiertes `Block64-QAT` `JouleBit-LUT6` (`15,108 B` gegenüber `1,048,576 B` in `f32`) oder `E8`-Gitter-Codebücher um und vermeidet dadurch Wartezeiten auf `DRAM`-Bandbreite (`1.22×` schneller und `1.18×` niedrigeres `TI INA238`-`measured_j` auf `Jetson Thor`).
3. **Optimierungs- und kinematische Rückkopplungsphase (Regime III $\to$ `Ring R8` `f32`/`f64` + `Dot2`):** Zurückpropagierte kleine Gradienten ($g \in [10^{-6}, 10^{-4}]$) aktualisieren `AdamW`-Momente $v_t = \beta_2 v_{t-1} + (1 - \beta_2)g_t^2 \sim 10^{-15}$ in `IEEE-754` `f32`/`f64` (`256 / 256` Koordinaten erhalten gegenüber `0 / 256` in `Q24`), während schlecht konditionierte geometrische Residuen über `FMA`-freies `106`-Bit-`Dot2` berechnet werden.
4. **Thermodynamische Hauptbuch-Abrechnungsphase (Regime IV $\to$ `ExactF64Superaccumulator`):** Hardware-Energiemesswerte aus jeder Phase (strikt getrennt nach Telemetrieklasse `measured_j` gegenüber `reported_j` gegenüber `est_j`) werden in klassenspezifische `4,352`-Bit-Kulisch-Superakkumulatoren (`[u64; 68]`, `sum_receipt_joules_exact_kulisch`) gefaltet und garantieren exakte Übereinstimmung der Merkle-Wurzeln auf `0.5 ULP` über beliebige verteilte Worker-Permutationen hinweg.

<div id="52-summary-comparison-against-ideological-single-format-stacks" class="anchor-alias" aria-hidden="true"></div>

### 5.2 Zusammenfassender Vergleich mit ideologischen Einzelformat-Stacks

| Bewertungskriterium | Reiner nicht fixierter `FP16`-/`BF16`-`BLAS`-Stack | Reiner Festkomma-`Q24`- + skalarer Ternär-Stack | Versöhnter Vier-Regime- + Neun-Ringe-Stack (`R0`-`R8`) in `waiOS` |
|---|---|---|---|
| **ISA-übergreifende `f32`-/`f64`-`ULP`-Drift** | `1-10+ ULP` Drift zwischen `AVX-512`, `NEON` und Thread-Zeitplänen | Vermeidet `f32`, indem Hardware-`FPU`s vollständig verboten werden | **`0` `ULP` Drift (`1407af32...`)** über `10 / 10` konforme `ISA`s mittels vertikaler `[f32; 8]`-Bäume und `Dot2` |
| **Überleben kleiner Gradienten in `AdamW` ($g = 10^{-6}$)** | `0%` in unskaliertem `FP16` (`< 6e-8`); `100%` in `FP32`-Mastergewichten | **`0 / 256` (`100%` Unterlauf auf `0` in `Q24`)** | **`256 / 256` (`100%` aktiv)** in Regime III (`f32`/`f64`) |
| **Effizienz bei `Batch = 1` und `1 MB`-Cache-Überlauf (`Thor`)** | Sprengt `1 MB` Level-2-Cache (`65.69 µs`, `1,978.4 µJ` `INA238` `measured_j`) | **`53.67 µs`, `1,677.4 µJ` `INA238` `measured_j` (`1.22×`- / `1.18×`-Sieg)** | Routet automatisch auf Regime I `Block64` `LUT6` (`1,677.4 µJ` `measured_j`) |
| **`Batch = 64` / Cache-warmes Prefill (`Zen 5`)** | Schnell (`~18 µs/tok`), aber nichtdeterministisches horizontales `SIMD` | Langsam (`85.09 µs/tok`, `8,490.5 µJ` `RAPL` `reported_j`) | **`17.91 µs/tok`, `1,825.9 µJ` `RAPL` `reported_j` (`4.75×`- / `4.65×`-Sieg)** bei `0` `ULP` |
| **Nutzung gehärteter `DSP48E2`-Einheiten und Tensor Cores** | Nutzt Tensor Cores mit nicht-assoziativer `FP32`-Drift (`K > 512`) | **`0 / 1,248` (`0%`) `DSP48E2`s genutzt** (`100%` Silizium brachliegend) | **`100%` `DSP48E2` (`2× INT8`) und Tensor Cores (`K_tile <= 512`)** bei `H_proc = 0` |
| **Mehrskaliges Joule-Hauptbuch (`10^-21` bis `10^+120 J`)** | Halluziniert **`-1.0 J`** unter katastrophaler Auslöschung | Begrenzt/unterläuft (`-5.96e-8 J`, falsches Vorzeichen und falsche Skala) | **Exakt `+2.8709267e-21 J`** (`0.5 ULP` `RNE`, zu `100%` assoziativer `544 B`-Kulisch) |

---

<div id="6-falsification-criteria-and-open-engineering-boundaries" class="anchor-alias" aria-hidden="true"></div>

## 6. Falsifikationskriterien und offene Ingenieurgrenzen

Jede mathematische und mikroarchitektonische Aussage in dieser Studie ist mit einem konkreten Widerlegungstest (`NUM-F1` bis `NUM-F6`) und expliziten offenen Grenzen verknüpft:

| Falsifikator-ID | Geprüfte Aussage | Konkrete Widerlegungsbedingung | Aktueller empirischer Stand und offene Grenze |
|---|---|---|---|
| **`NUM-F1`** · *Physische `Ring R8`-Parität auf IBM Z `s390x`* | Unsere `f32`-Abweichung auf `s390x` in `waiOS-H32` (`3.76e-6`) war ein `TCG`-Fehler in `qemu-s390x 5.1.0`, und physisches `z15`-/`z16`-/`z17`-Silizium stimmt Bit für Bit mit `0.9999399566476458` und `Ring R8` `1407af32...` überein | Die Ausführung von `h33_float_double_reconciliation_bench` auf nativer IBM-`LinuxONE`-Hardware (`z16`/`z17`) erzeugt eine Abweichung von `>= 1 ULP` gegenüber den `10` anderen `ISA`s | Emulator-`TCG`-Fehler isoliert; Ganzzahl-Digest `840d67d0...` auf `s390x` bereits bestätigt; nativer `LinuxONE`-Hardwarebeleg für `Ring R8` ist eingeplant |
| **`NUM-F2`** · *Verschiebung des Cache-Umschlagpunkts zwischen `LUT6` und `f32`* | `LUT6` schlägt die `f32`-`FPU` auf der CPU nur dann, wenn `f32`-Gewichte bei kleinem Batch (`Batch = 1..4`) den lokalen Cache sprengen | Auf einem aus kaltem `DRAM` streamenden `7B-70B`-Modell (`4-140 GB` >> `192 MB` `SLC`) schlägt `f32` bei `Batch = 1` `Block64` `LUT6` in Latenz oder Joule | Umschlagpunkt auf der Einzelprojektionsskala von `1.05 MB` verifiziert (`Thor` `1 MB` L2-Überlauf gegenüber `M3 Ultra` `32 MB` L2-warm); vollständige mehrschichtige `INA238`-Umschlagkurven für `70B` sind noch offen |
| **`NUM-F3`** · *Subnormalen- und `BF16`-Eingangswächter für systolisches $K_{\text{tile}} \le 512$* | Systolische `INT8`-in-`BF16 -> FP32`-Kacheln bleiben über alle internen Baumreihenfolgen hinweg exakt (`0` Rundung), solange $|w|, |x| \le 127$ und $K_{\text{tile}} \le 512$ gilt | Irgendein Hersteller-Tensor-Core oder eine `TPU`-`MXU` schneidet `FP32`-Zwischenmantissen unter `24` Bit ab (z. B. undokumentierte `TF32`-artige `19`-Bit-Akkumulatorkürzung) | Exaktheit des `24`-Bit-`FP32`-Akkumulators in `KulischExactFloat.lean` bewiesen; Hardware-Selbsttest zur Laufzeit injiziert beim Start den Zeugen `16,777,216` vs. `16,777,217`, um Modi mit verkürzter Mantisse zu erkennen |
| **`NUM-F4`** · *Überlaufhülle des `4,352`-Bit-Kulisch-Registers* | `ExactF64Superaccumulator` (`[u64; 68]`) akkumuliert Millionen endlicher `f64`-Werte oder -Produkte mit `0` Zwischenrundung | Eine Summe aus $> 2^{55}$ maximalen `f64`-Termen ($\pm 1.798 \times 10^{308}$) überläuft die `57` Übertragsschutzbits oberhalb von $2^{2147}$ | `[u64; 68]` bietet `4,352 - 4,291 = 61` obere Schutz-/Vorzeichenbits (`> 10^18` maximale `10^308`-Additionen vor Übertragsüberlauf); nicht-endliche `NaN`-/`Inf`-Eingaben werden explizit markiert und zurückgewiesen |
| **`NUM-F5`** · *Integration transzendenter Funktionen aus `CORE-MATH`* | Die bitweise `ISA`-übergreifende Reproduzierbarkeit in `Ring R8` erstreckt sich von rationalen/Skalarprodukt-Kernels (`+`, `-`, `*`, `/`, `sqrt`, `Dot2`) auf transzendente Funktionen in `Softmax`/`RoPE` | Der direkte Aufruf von plattformeigenem `std` `f32::exp` oder `f32::sin` führt `0.5-2.0 ULP` Drift zwischen `glibc` und `libSystem` ein | Die rationalen, GEMM-, `Dot2`- und Kulisch-Primitive in `Ring R8` nutzen null plattformseitige `libm`-Aufrufe; vollständige `#![no_std]`-Polynomportierungen von `CORE-MATH` auf `0.5 ULP` für `exp`/`sincos` befinden sich in der Integration |
| **`NUM-F6`** · *Ablehnungsraten-Mehraufwand physikalischer Sampler in `R7`* | `R7` Propose-and-Certify verwandelt verrauschte Quanten-/Photonik-/Thermodynamik-Hardware über die digitale Prüfung $C(z^*) = 1$ in `H_res = 0`-Engines | Treibt physikalisches Geräterauschen die Annahmewahrscheinlichkeit $\Pr[C(z^*) = 1] \to 0$, verbrauchen wiederholte Vorschläge mehr Energie als direktes digitales Lösen in `R0`-`R4` | Durch `Cinder`-Mikrojoule-Obergrenzen beschränkt: Scheitern `R7`-Orakelvorschläge innerhalb des Budgets an $C(z^*) = 1$, fällt die Ausführung deterministisch auf exaktes digitales `R3`/`R4` zurück |

---

<div id="references" class="anchor-alias" aria-hidden="true"></div>

## Literatur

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
