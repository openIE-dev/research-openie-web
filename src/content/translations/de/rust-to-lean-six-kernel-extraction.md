---
title: "Schließung der Vertrauenslücke zwischen Spezifikation und Binärdatei: Axiomfreie funktionale Rust-nach-Lean-Extraktion und Beweiswiedergabe über sechs Beweiskerne"
deck: "Behandlung der beiden verbleibenden Fehlermodi formaler Verifikation, nämlich menschlicher Übertragungsdrift vom Modell zum Code sowie blinder Flecken einzelner Prüfkerne oder verborgener Axiome, durch axiomfreie Rust-Extraktion mit Charon und Aeneas, gepaarte konstruktive Grenzwertzeugen und unabhängige Beweiswiedergabe in Lean 4.36.0 über sechs Beweiskerne."
lang: "de"
source: "rust-to-lean-six-kernel-extraction"
complete: true
---

<div id="closing-the-specification-to-binary-trust-gap-zero-axiom-rust-to-lean-functional-extraction-and-six-kernel-proof-replay" class="anchor-alias" aria-hidden="true"></div>

*Überarbeitung 478b769 / db58d86, 2. Dezember 2026. Begleitbrücke: [Software Automation Pipelines](/automation-pipelines/). Daten und Code: [research.openie.dev/data/](/data/) · [Replication Kits](/replication/).*

<div id="abstract" class="anchor-alias" aria-hidden="true"></div>

## Zusammenfassung

Maschinengeprüfte formale Beweise in interaktiven Theorembeweisern (`Lean 4`, `Rocq`/`Coq`, Isabelle Higher-Order Logic (`HOL`), `Agda`) schließen logische Deduktionsfehler relativ zu den angegebenen Definitionen aus; dennoch erleiden reale Hochsicherheitssysteme weiterhin subtile semantische Ausfälle über **zwei verbleibende Vertrauenslücken**: (i) *Übertragungsdrift vom Modell zur Implementierung*, wenn Ingenieurinnen und Ingenieure oder autoformalisierende Sprachmodelle ein idealisiertes mathematisches Modell in einem Beweisassistenten formulieren, während sie eine separate Implementierung in `Rust` oder `C` ausliefern, deren Ganzzahlumwandlungen fester Breite, Vorzeichenregeln bei der Modulorechnung oder Überlaufzweige von der idealisierten Spezifikation abweichen; sowie (ii) *blinde Flecken einzelner Prüfkerne und verborgener Axiome*, wenn sich ein Beweis stillschweigend auf unverifizierte externe `axiom`-Deklarationen, compilervertrauende Reflexion (`native_decide` / `Lean.ofReduceBool`), nichtkonstruktive klassische Auswahl (`Classical.choice`), inhaltsleere Vorbedingungen (`false -> P`) oder einen Implementierungsfehler in einem einzelnen Beweisprüfkern stützt.

Diese Arbeit stellt die Verifikationsarchitektur vor, die über `waiOS` (`waiOS-H27` und `waiOS-H28`, erweitert bis **`Horizon H65` (`waiOS-H65` bei `@ db58d86` / `0166305`)**), `lut-adapt` (`v4.0 @ ac0346b`), die Universal Coding Basis (**`UCB v1.2.0` bei `@ 478b769`, `17` Crates und `286` gemessene Tree-sitter-Grammatiken bei `100.0%` Named-Node-Projektion**, unter Einbindung von `ucb-cospan v1.1.0 @ a443296`, `ucb-fabric v1.2.0 @ 478b769` und `ucb-hourglass v1.0.0 @ ca77ed8`) und die Reality Code Engine (`RCE`) hinweg entwickelt wurde, um beide Vertrauenslücken gleichzeitig zu schließen. Erstens werden produktive `#![no_std]`- und `#![forbid(unsafe_code)]`-konforme Rust-Funktionen direkt aus der Mid-Level Intermediate Representation (`MIR`) von `rustc` über Inrias `Charon` in den Low-Level Borrow Calculus (`LLBC`) abgesenkt und durch `Aeneas -backend lean` in reine monadische `Lean 4`-Definitionen (`WaiosRingsVerify_Aeneas.lean`, Digest nach Secure Hash Algorithm `256` (`SHA-256`) `ee3c1d522d467b16ce8bd1666fafe411b2fb7f24d7075870010641038f7665c2`) übersetzt, die über alle `7` extrahierten Kernfunktionen hinweg **`0` externe `axiom`-Deklarationen** enthalten, ergänzt in **`ucb-hourglass v1.0.0` (`@ ca77ed8`)** und **`ucb-fabric v1.2.0` (`@ 478b769`)** durch **`6 / 6` axiomfrei aus `#![no_std]`-`LLBC`/`Form` extrahierte `Lean 4.36.0`-Kernels** sowie **`6 / 6` im Prüfkern verifizierte, axiom- und auswahlfreie `Lean 4.36.0`-Minimum-Description-Length-(`MDL`)-Optimalitätstheoreme über `17,920` Bit in `OpenIE.BasisOptimality`** (`0` `axiom`, `0` `sorry`, `0` Vektorabweichungen, mit dem Nachweis in [`/data/basis-optimality.lean`](/data/basis-optimality.lean), dass `mdl_n64_equals_17920` alle $N \in \{65..68\}$ mit nichtverschwindendem Leave-one-out-Residuum über sämtliche `64` Atome strikt schlägt, gepaart mit `#[kani::proof]`-Prüfgeschirren von `Kani` / C Bounded Model Checker (`CBMC`) in [`/data/basis-optimality-kani.rs`](/data/basis-optimality-kani.rs), `R-PROOF-EXPORT`), die Cleanrooms Extraktionslücke der unteren Sanduhrhälfte schließen, zusammen mit einem **exakten `4,352`-Bit-(`[u64; 68]`)-Kulisch-`binary64`-Superakkumulator nach Institute of Electrical and Electronics Engineers (`IEEE`) `754`**, einem `5`. souveränen WebGPU-Shading-Language-(`WGSL`)-Rechenziel (`80 / 80` Vektoren), `{32b, 64b} ×` Least-Significant-Byte-(`LSB`)- und Most-Significant-Byte-(`MSB`)-Fremdfunktionsschnittstellen-(`FFI`)-Fähigkeitsmembranen über `11` Befehlssatzarchitekturen (`ISA`s) (`T6-FfiSliceCap`), Absturzatomarität mit `0` zerrissenen Commits über `48` Schnitte im Single-Level Store (`SLS`) sowie `400 / 400` Gleitkomma-Parität mit `cleanroom/spec v1`. Zweitens wird jede mathematische Sicherheitsschranke unter einer **konstruktiven, auswahlfreien Disziplin** (`0` `sorry`, `0` `Classical.choice`, `0` `Quot.sound`, `0` `ofReduceBool`) durchgesetzt und **mit einem expliziten konstruktiven Versagens- bzw. Schärfezeugen** genau einen Schritt jenseits der Hardwaregrenze gepaart (Rundungszeuge bei `16,777,217` für Runden zur nächsten geraden Zahl in `binary32`; Einbruch der Hamming-Distanz redundanter Reste auf $d_H = 2$ bei `±1,890,071,541`; sowie zweispuriger Übersprech-Überlaufzeuge `-145,161 < -131,072` bei `9` Taps auf einem digitalen Signalprozessor-Slice von Xilinx (`DSP48E2`)), wodurch inhaltsleere Spezifikationen unmöglich werden. Drittens werden kompilierte Beweisumgebungen (`58,649` Deklarationen in `waiOS-H27`, skaliert auf **`189` auswahlfreie `WaiosProofs`-Theoreme in `Lean 4.36.0`**, bestehend aus **`115` Quad-Stack-`seL4`-Theoremen** bis **`Horizon H65`** (`43` Schutzdomänen, `28` passive schreibfreie Tore), **`20` auswahlfreien Liquid-Silicon-Phase-9-Theoremen** (`70 / 70` `lake build`-Jobs, gepaart mit **`6 / 6` symbolischen Rust-`MIR`-Prüfgeschirren in `Kani 0.68.0` (`CBMC 6.11.0`)** in `1.78 s`, erschöpfender Quantifier-Free-Bit-Vectors-(`QF_BV`)-Äquivalenz über **$2^{64}$ `.wasm`-Zustände** zur Widerlegung eines verborgenen `1`-aus-$2^{64}$-Zweigs in `17.4 ms` sowie Post-Layout-`GDSII + OpenRCX SPEF`-`ngspice 47`-Abnahme für `46,918` `MOSFET`s in `SkyWater 130nm`) und `54` Ring-/Attention-/Handlungsfähigkeits-/Plattform-Theoremen, zuzüglich **`12` axiomfreier `Lean 4.36.0`-Kernels und `MDL`-Theoreme aus `UCB v1.2.0`** und **`226` `lut-adapt`-Theoremen** neben `5,393` exportierten `RCE`-Theoremkonstanten) unabhängig voneinander in isolierten Sandboxen über **sechs verschiedene Beweisprüfer** hinweg nachgespielt (`Lean v4.36.0` im paranoiden Modus, `lean4lean`, `nanoda`, `con-leche --verified`, `con-ron --verified` und der Standard-Beweiskern von `Lean v4.36.0`). Angewendet auf multipliziererfreie `6`-Spalten-Blöcke von `JouleBit-LUT6` (`Theorem 19`) auf realen Layer-0-Gewichtsschichten von `ornith-1.0-9B`, erzielen die extrahierten und bewiesenen Kernels Beschleunigungen von `2.05×-2.47×` gegenüber Bitslice-Referenzen und **`3.55×-4.37×` niedrigere `reported_j`-Werte unter `Linux` Running Average Power Limit (`RAPL`)** als dichtes Brain Floating Point 16 (`BF16`), bei `0`-Bit-Drift über Hostgrenzen hinweg (kryptografischer `256`-Bit-Hash (`BLAKE3`) `7af8ecc1...b4ce`).

**Mit einfachen Worten**

1. Selbst wenn ein Projekt mit „mathematischen Beweisen“ wirbt, gehen in der Praxis oft zwei Dinge schief: Menschen beweisen Sätze über eine vereinfachte mathematische Skizze, die nicht mit dem realen `Rust`- oder `C`-Code im Produktivbetrieb übereinstimmt (insbesondere bei Ganzzahlüberläufen und negativen Divisionsresten), oder ein Beweis schmuggelt stillschweigend unbewiesene Annahmen, inhaltsleere „Aus-Unmöglichem-folgt-alles“-Regeln oder einen Fehler in einem einzelnen Beweisprüfer ein.
2. Wir beseitigen manuelle Übertragungsdrift, indem wir den realen `#![no_std]`-Rust-Compiler-Zwischencode (`MIR`) über `Charon` und `Aeneas` mit **null unverifizierten Axiomen** automatisch nach `Lean 4` übersetzen, und wir verhindern inhaltsleere Theoreme, indem wir jeden positiven Hardwaresicherheitsbeweis mit einem konkreten Gegenbeispiel paaren, das exakt die Zahl (`16,777,217`, `1,890,071,541` oder Tap `9`) benennt, an der die Hardwareschranke tatsächlich bricht.
3. Schließlich wird jeder kompilierte Beweis (`58,649` Deklarationen) unabhängig von **sechs getrennten Beweiskernen** in unterschiedlichen Programmiersprachen (`Lean C++`, `Lean-in-Lean`, `Rust` und minimalen Verifizierern) geprüft, sodass kein einzelner Prüferfehler durchrutschen kann; dies verankert reale neuronale `9B`-Parameterschichten, die die `Zen 5`-`RAPL`-Chipenergie um `3.55×-4.37×` senken, bei `0`-Bit-Drift über Hosts von `Apple`, Advanced Micro Devices (`AMD`) und `NVIDIA` (`Blackwell`) hinweg.

<div id="terms-and-evidence-labels" class="anchor-alias" aria-hidden="true"></div>

## Begriffe und Evidenzkennzeichnungen

<ul id="terms">
<li>MIR, LLBC, AST, IR, SSA, SMT, VC, FFI, CLI, CI, TCB, LoC: Mid-Level Intermediate Representation (`rustc`), Low-Level Borrow Calculus (`Charon`), abstrakter Syntaxbaum, Zwischenrepräsentation, Static Single Assignment, Satisfiability Modulo Theories, Verifikationsbedingung, Fremdfunktionsschnittstelle, Befehlszeilenschnittstelle, Continuous Integration, vertrauenswürdige Rechenbasis (trusted computing base) und Codezeilen (lines of code)</li>
<li>HOL, RNE, ULP, CRT, RRNS, RNS, DSP, DSP48E2, SIMD, FWHT, FWHT8, KV, DC, MP, JpCT: Logik höherer Stufe (`Isabelle/HOL`), Runden zur nächsten geraden Zahl (round-to-nearest-even), Einheit an der letzten Stelle (unit in the last place), chinesischer Restsatz, redundantes Restklassensystem, Restklassensystem, digitaler Signalprozessor, $27 \times 18 \to 45$-Bit-Multiplizierer-Akkumulator-Slice in Xilinx UltraScale+ (`DSP48E2`), Single Instruction Multiple Data, schnelle Walsh-Hadamard-Transformation (`8`-Punkt-`FWHT8`), Key-Value-Attention-Cache, Gleichanteil bei Frequenz null (bzw. Gleichstromschiene im Shunt-Kontext), Marchenko-Pastur-Zufallsmatrix-Ranguntergrenze und Joules per Certified Transition (`JpCT`)</li>
<li>CPU, GPU, FPGA, ISA, BF16, FP32, INT8, BPW, LUT, LUT6, QKV, MLP, dB: zentrale Verarbeitungseinheit, Grafikverarbeitungseinheit, feldprogrammierbares Gate-Array, Befehlssatzarchitektur, Brain Floating Point 16, binäres 32-Bit-Gleitkomma, vorzeichenbehaftete 8-Bit-Ganzzahl, Bits pro Gewicht, Nachschlagetabelle (`JouleBit-LUT6`), Query-Key-Value-Attention-Projektion, mehrschichtiges Perzeptron und Dezibel-Signal-zu-Verzerrungs-Verhältnis</li>
<li>WAIOS, JOUARENA, RCE, SHA, BLAKE3, XNU, AMU, RAPL, TI, INA238, INA3221, LCF, SAT, CEGIS, CVC5, TLS, KEM, OS, SNR, WGSL, SI, WIT, WCET, ISO, TS, EU, ELF64, LSP, EXT: Hardware-Invariant Operating Substrate (`waiOS` und seine Fähigkeitsarena `JOUARENA`), Reality Code Engine, Secure Hash Algorithm (`SHA-256`), kryptografischer 256-Bit-Hash `BLAKE3`, hybrider macOS-Kernel (`XNU`), Energiezähler der Apple Activity Monitor Unit, On-Chip-Energiezähler Running Average Power Limit, Texas Instruments (Gleichstrom-Rail-Shunt-Monitore `INA238` und `INA3221`), Beweiskernarchitektur Logic for Computable Functions, boolesche Erfüllbarkeit, gegenbeispielgestützte induktive Synthese, Cooperating Validity Checker 5 (`CVC5`), Transport Layer Security, Schlüsselkapselungsmechanismus (`ML-KEM`), Betriebssystem, Signal-Rausch-Verhältnis, WebGPU Shading Language, Internationales Einheitensystem, WebAssembly Interface Types, ungünstigste Ausführungszeit (`1 kHz` `WCET`), Technische Spezifikation der Internationalen Organisation für Normung (`ISO/TS 15066`) und EU-Maschinenverordnung (`EU 2023/1230`), 64-Bit-Executable-and-Linkable-Format (`ELF64`), Language Server Protocol (Sub-`16 ms` `LSP`) und Falsifikator-Präfix dieser Studie zur Extraktion und Sechs-Kerne-Prüfung (`EXT-F1` bis `EXT-F5`)</li>
<li>AMD, NVIDIA, AGX, ARM64, RV64, KV260, QCM6490, QNN, HTP, OSPI0, AES, DWMAC4, TSN, QoS, DMA, BUF, ASIC, MOSFET, GDSII, SPEF, SPICE, KLU, SNN, HIL, LLM, HOL4, MIN, MAX, PASS, LoRA, RTL, PTP, PPS0, Q12, Q24, PD, VM, UCB, MDL, CBMC, QF, BV, AIG, CDCL, GAP, EXTRACT, GPUREAL, PARTITION, LSB, MSB, SLS, ZC1, GRP, IEEE, CAS, MCP, SDK, TPC, SF, OLTP, TPS, CDP, RW, ICFP, POPL, ITP, CAV, CPP: Advanced Micro Devices, beschleunigtes Rechnen von NVIDIA (`Jetson AGX`), 64-Bit-Arm (`ARM64`), 64-Bit-RISC-V (`RV64`), Xilinx-FPGA-Kit `Kria KV260`, Edge-SoC Qualcomm `QCM6490` (`QNN` `HTP V68`), Octal Serial Peripheral Interface (`OSPI0`), Advanced Encryption Standard (`AES-128`), Synopsys DesignWare Ethernet 4 (`DWMAC4`), Time-Sensitive Networking (`QoS`-Torfenster), Direct Memory Access Buffer (`DMA-BUF`), anwendungsspezifische integrierte Schaltung, Metall-Oxid-Halbleiter-Feldeffekttransistor, Graphic Data System II, Standard Parasitic Exchange Format (`OpenRCX SPEF`), Simulation Program with Integrated Circuit Emphasis (`ngspice 47` `KLU`), gepulstes neuronales Netz (`SynSense Xylo`), Hardware-in-the-Loop, großes Sprachmodell, Theorembeweiser Higher-Order Logic 4 (`HOL4`), minimale und maximale vorzeichenbehaftete Ganzzahlschranken (`I64::MIN`, `i64::MAX`), bestandenes Prüfkernurteil (`PASS`), Low-Rank Adaptation (`PlasticMillCoreOverlay`), Register-Transfer-Ebene (`Verilog-2005`), IEEE 1588-2008 Precision Time Protocol und Hardware-Impuls-pro-Sekunde-Zielzeittrigger 0 (`PPS0`), Nachkomma-Festkommapräzisionen (`2^-12`, `2^-24`), `seL4`-Schutzdomäne, virtuelle Stage-2-Maschine, Universal Coding Basis (`UCB v1.2.0 @ 478b769`, `17` Crates, `286` Tree-sitter-Grammatiken), Minimum Description Length (`17,920`-Bit-`OpenIE.BasisOptimality`), C Bounded Model Checker (`Kani 0.68.0` / `CBMC 6.11.0`), Quantifier-Free Bit-Vectors (`QF_BV`), And-Inverter-Graph (`AIG`), Conflict-Driven Clause Learning (`CDCL`), Lückenklassen der unteren Sanduhrhälfte von Cleanroom (`EXTRACT`, `GPUREAL`, `FFI`, `PARTITION`), Byte-Reihenfolge nach niedrigst- bzw. höchstwertigem Byte, Einstufenspeicher (`WAIOS-SLS-ZC1`), uniforme WebGPU-Workgroup-Regeln (`W-GRP-1..3`), Institute of Electrical and Electronics Engineers (`IEEE 754`), inhaltsadressierter Speicher (`JouleDB v0.36.0` `35`-Format-`CAS`), Model Context Protocol, Software-Entwicklungskit, Transaction Processing Performance Council (`TPC-H` `SF = 1.0` und `SF = 10.0`), Online Transaction Processing (`20.9k TPS`), Chrome DevTools Protocol (`398 / 398` `CDP`), Lese-Schreib-Berechtigung, International Conference on Functional Programming, Principles of Programming Languages, Interactive Theorem Proving, Computer Aided Verification und Certified Programs and Proofs</li>
</ul>

Jede quantitative Angabe in dieser Studie trägt eine explizite quellenepistemologische Kennzeichnung, und jede Energiemessung trennt orthogonale Telemetrieklassen strikt voneinander (`measured_j ⊥ reported_j ⊥ est_j ⊥ unmetered`):

| Kennzeichnung | Epistemischer Geltungsbereich |
|---|---|
| **Projektion** (`Projection`) | Eine zukunftsgerichtete Skalierungsschätzung unter ausgewiesenen Annahmen zu Codebasis oder Beweisbibliotheken |
| **Herstellerangabe** (`Company-reported`) | Eine Werkzeugspezifikation Dritter oder eine Hardwareangabe eines Herstellers ohne unabhängiges externes Audit |
| **Pflichtmeldung** (`Filed`) | Eine gesetzliche Vorgabe oder Spezifikation eines Normungsgremiums |
| **Literatur / Berichtet** (`Literature / Reported`) | Ein begutachtetes Ergebnis aus formalen Methoden, Compilerbau oder Theorembeweisen externer Autoren (`ICFP`, `POPL`, `ITP`, `CAV`, `CPP`) |
| **Gemessen** (`Measured`) | Eine deterministische Deklarationszählung, ein kryptografischer Dateidigest, eine Wanduhrzeit bei der Beweiskern-Wiedergabe oder eine Hardware-Leistungsmessung aus reproduzierbaren Artefakten von Open Interface Engineering (`proofs/WaiosRingsVerify_Aeneas.lean`, `proofs/WaiosProofs/`, `results/h27_lean4_six_kernel_and_aeneas_proof.json`, `results/h28_real_9b_jpct_and_compiled_agency_benchmark.json`; `Signed Provenance · Self-Checked`), unter strikter Trennung von `measured_j` (`TI INA238` auf NVIDIA Jetson AGX Thor), `reported_j` (`Linux RAPL` auf AMD Zen 5 und `XNU AMU` auf Apple M3 Ultra), `est_j` (analytische Modelle) und `unmetered` (`Lean 4.36.0`-Deklarations- und Beweiskern-Verifikationszahlen mit `board_metered: false`) |

---

<div id="1-anatomy-of-the-two-residual-formal-verification-failure-modes" class="anchor-alias" aria-hidden="true"></div>

## 1. Anatomie der beiden verbleibenden Fehlermodi formaler Verifikation

<div id="11-failure-mode-1--model-to-implementation-transcription-drift" class="anchor-alias" aria-hidden="true"></div>

### 1.1 Fehlermodus 1: Übertragungsdrift vom Modell zur Implementierung

In herkömmlichen Arbeitsabläufen formaler Methoden schreibt eine Ingenieurin oder ein Ingenieur ein ausführbares System in `Rust` oder `C` ($P_{\text{exec}}$) und verfasst separat von Hand ein Spezifikationsmodell in `Lean 4` oder `Rocq` ($M_{\text{ideal}}$), um $M_{\text{ideal}} \vdash \Phi$ zu beweisen. Wann immer die menschliche Autorin bzw. der menschliche Autor (oder ein autoformalisierendes Sprachmodell [1]) Maschinenwörter vom Typ `i32`/`i64`/`u8` zu unbeschränkten mathematischen Ganzzahlen $\mathbb{Z}$ abstrahiert oder euklidische Modulorechnung (`Int.emod`, stets nichtnegativ) anstelle des abschneidenden Divisionsrests von `Rust` (`%`, negativ bei negativen Dividenden!) einsetzt, gilt in `Lean` zwar $M_{\text{ideal}} \vdash \Phi$, während $P_{\text{exec}}$ im Silizium stillschweigend abbricht, überläuft oder Spuren verfälscht.

Man betrachte die borgekompensierte zweispurige Extraktion vorzeichenbehafteter `INT8`-Werte auf `DSP48E2` (`dsp48e2_pack_and_extract_dual_i8` in `WaiosRingsVerify_Aeneas.lean`): In `Rust` liefert `shifted % 262144_i64` immer dann einen *negativen* Rest `r0 < 0`, wenn `p48 + 131072 < 0` gilt, was vor dem Subtrahieren von `131072` eine explizite Fallunterscheidung `if r0 < 0 { r0 + 262144 } else { r0 }` erzwingt. Ein handgeschriebenes `Lean`-Modell auf Basis von `Nat` oder euklidischem `Int.emod` tilgt genau diesen Zweig vollständig und lässt damit ausgerechnet die fehleranfälligsten Zeilen des `Rust`-Codes unverifiziert.

<div id="12-failure-mode-2--single-kernel-bugs-compiler-trusting-reflection-and-vacuous-specs" class="anchor-alias" aria-hidden="true"></div>

### 1.2 Fehlermodus 2: Einzelkernfehler, compilervertrauende Reflexion und inhaltsleere Spezifikationen

Selbst wenn eine `Lean 4`-Datei ohne sichtbare Warnungen kompiliert, können vier Korrektheitsrisiken den Zusicherungswert von `lake build` aushöhlen:

1. **Einschmuggeln unverifizierter `axiom`-Deklarationen oder `sorry`-Platzhalter.** Ein importiertes Hilfsmodul, das `axiom hardware_safe : ...` deklariert oder ein unvollständiges `sorry` stehen lässt, erzeugt `sorryAx` in der Deklarationsumgebung.
2. **Compilervertrauendes `native_decide` (`Lean.ofReduceBool`).** Der Einsatz von `by native_decide` kompiliert `Lean`-Code in nativen `C`-/Maschinencode, führt ihn außerhalb des logischen Beweiskerns aus und schleust ein Vertrauensaxiom (`Lean.ofReduceBool`) ein, das behauptet, die unverifizierte Compiler-/CPU-Ausführung habe `true` geliefert; dies bläht die Beweis-`TCB` von einem `~6k` Zeilen großen logischen Kern auf den gesamten `Lean`-Compiler, die `C`-Toolchain und das Host-`OS` auf!
3. **Inhaltsleere Vorbedingungen (`Spec`-Gaming).** Wie in Open Interface Engineering `Kit #8` ([`/papers/software-automation-pipelines/`](/papers/software-automation-pipelines/)) quantifiziert wurde, lässt das Schreiben von Spezifikationen im geteilten Kontext `199 / 200` (`99.50%`) fehlerhafte Mutanten durch, sobald Vorbedingungen widersprüchlich oder Zusicherungen tautologisch sind [1]. In arithmetischen Hardwarebeweisen macht eine zu enge oder widersprüchliche Hypothese $H(x) \equiv \bot$ die Aussage $\forall x, H(x) \to P(x)$ trivial beweisbar, ohne die tatsächliche Grenze überhaupt zu prüfen.
4. **Implementierungsfehler in einem einzelnen Prüfkern.** Interaktive Theorembeweiser sind komplexe `C++`- oder selbstgehostete Softwaresysteme; historische Korrektheitsfehler bei Universenpolymorphismus, `let`-Projektionsreduktion oder Quotientenaxiomen motivieren dazu, exportierte Deklarationsgraphen über *unabhängige* minimale Beweisprüfer hinweg nachzuspielen [2, 3].

<div id="13-four-testable-hypotheses-h1-to-h4" class="anchor-alias" aria-hidden="true"></div>

### 1.3 Vier überprüfbare Hypothesen (`H1` bis `H4`)

Wir formulieren und prüfen vier Hypothesen in aufsteigender Reihenfolge:

- **`H1` (Hypothese der axiomfreien funktionalen Extraktion mit `Charon` + `Aeneas`):** Die Kompilierung `#![no_std]`- und `#![forbid(unsafe_code)]`-konformer Rust-Crates über `rustc` `MIR` $\to$ `Charon` `LLBC` $\to$ `Aeneas -backend lean` erzeugt reine monadische `Result`-Funktionen in `Lean 4` mit **`0` externen `axiom`-Deklarationen** und bewahrt dabei exakt sämtliche Überlaufprüfungen auf `Std.I32`/`Std.I64`/`Std.U32`/`Std.U8` sowie abschneidende Modulozweige aus Rust.
- **`H2` (Hypothese der auswahlfreien konstruktiven Beweisdisziplin):** Alle Sätze zu Arithmetik, Fehlerkorrektur, Hardwarepackung, Attention-Kachelung und Nachschlagetabellen in `WaiosProofs` lassen sich in `Lean 4.36.0` konstruktiv mit **`0` `sorry`, `0` `Classical.choice`, `0` `Quot.sound` und `0` `ofReduceBool` (`native_decide`)** beweisen.
- **`H3` (Hypothese der Nichtleere durch gepaarte Schärfe- und Überlaufzeugen):** Die Paarung jeder positiven Sicherheitsschranke ($K \le K_{\max} \implies \text{Safe}$) mit einem konstruktiven Zeugen bei $K_{\max} + 1$ ($K_{\max} + 1 \implies \neg\text{Safe}$) beweist mathematisch sowohl die Nichtleere der Spezifikation als auch die Optimalität (Schärfe) des Hardwareparameters.
- **`H4` (Hypothese der unabhängigen Sechs-Kerne-Wiedergabe und des physikalischen Gewinns von `JouleBit-LUT6`):** Das Nachspielen der kompilierten Umgebung aus `58,649` Deklarationen über **sechs unabhängige Beweisprüfer** erzielt in `< 4 Minuten` eine einstimmige Annahme von `6 / 6`, während der extrahierte und bewiesene multipliziererfreie `6`-Spalten-Block von `JouleBit-LUT6` die `RAPL`-`reported_j`-Energie realer `ornith-1.0-9B`-Layer-0-Projektionen um `3.55×-4.37×` bei `0`-Bit-Drift über Hostgrenzen hinweg senkt.

![Diagramm der Ende-zu-Ende-Verifikationspipeline. Obere Spur: Produktiver #![no_std]- und #![forbid(unsafe_code)]-Rust-Quelltext (7 Kernfunktionen in waios_rings_verify), durch rustc nach MIR kompiliert, durch Inria Charon nach LLBC abgesenkt und durch Aeneas -backend lean nach WaiosRingsVerify_Aeneas.lean übersetzt (SHA-256 ee3c1d522d..., 0 externe Axiome, exakte geprüfte Arithmetik auf Std.I64/U32/U8). Mittlere Spur: Fünf auswahlfreie Lean-4.36.0-Beweismodule (20 Theoreme in H27, skaliert auf 144 waiOS-, 218 lut-adapt- und 5.393 RCE-Deklarationen; 0 sorry, 0 Classical.choice, 0 Quot.sound, 0 ofReduceBool). Untere Spur: Unabhängige Wiedergabe aller 58.649 Deklarationen in isolierten Sandboxen über alle 6 Beweiskerne (Lean 4.36.0 paranoid, lean4lean, nanoda, con-leche --verified, con-ron --verified und Lean-Standardkern) zur Versiegelung von h27_lean4_six_kernel_and_aeneas_proof.json.](/figures/rust-to-lean-six-kernel-extraction/charon-aeneas-pipeline.svg)

*Abbildung 1. Axiomfreie funktionale Extraktionspipeline `rustc MIR -> Charon LLBC -> Aeneas`, gekoppelt mit auswahlfreien `Lean 4.36.0`-Beweisen und unabhängiger Deklarationswiedergabe über `6` Beweiskerne (`58,649` Deklarationen, `0` `sorry`, `0` `ofReduceBool`). Eine [PNG-Kopie](/figures/rust-to-lean-six-kernel-extraction/charon-aeneas-pipeline.png) wird bereitgestellt.*

---

<div id="2-survey-of-rust-formal-verification-lineages-and-zero-axiom-charonaeneas-extraction" class="anchor-alias" aria-hidden="true"></div>

## 2. Überblick über Entwicklungslinien der formalen Rust-Verifikation und axiomfreie `Charon`/`Aeneas`-Extraktion

<div id="21-comparing-rust-verification-approaches-verus-kani-creusot-hacspec-aeneas" class="anchor-alias" aria-hidden="true"></div>

### 2.1 Vergleich von Ansätzen zur Rust-Verifikation (`Verus`, `Kani`, `Creusot`, `hacspec`, `Aeneas`)

In den vergangenen fünf Jahren haben fünf große Toolchains die formale Verifikation von sicherem Rust vorangetrieben (`Literature / Reported`):

| Entwicklungslinie der Rust-Verifikation | Kernmechanismus und Backend-Solver/-Beweiser | Stärke | Grenze für fundamentale arithmetische Beweise über `6` Beweiskerne |
|---|---|---|---|
| **Beschränktes Model Checking**: `Kani` (`CBMC`) [4] | Übersetzt `MIR` mit beschränkter Schleifenabrollung in Bitvektor-`SAT`/`SMT`-Formeln | Annotationsfreie bitexakte Suche nach Panics und Überläufen auf beschränkten Eingaben | Beschränkte Abrollung; erzeugt keinen fundamentalen Beweisassistenten-Term, der über `6` `Lean`-Beweiskerne nachspielbar wäre |
| **`SMT`-gestütztes deduktives Rust**: `Verus` [5], `Prusti`, `Creusot` (`Why3`) [6] | Ghost-Annotationen in Rust werden auf `Z3`- / `CVC5`-`SMT`-Verifikationsbedingungen abgesenkt | Hohe Entwicklungsgeschwindigkeit bei Systeminvarianten (`Verus`-Beweise für Betriebssysteme und Speicher) | Vertraut dem `SMT`-Solver (`~300k+` `LoC` `C++`), sofern `SMT`-Beweise nicht innerhalb eines `LCF`-/Typtheorie-Kerns rekonstruiert werden |
| **Teilmengen-Transpiler**: `hacspec` / `hax` [7] | Übersetzt eine eingeschränkte kryptografische Rust-Teilmenge nach `F*`, `Rocq`, `ProVerif` oder `Lean` | Praxiserprobt an kryptografischen Primitiven für `TLS` / `ML-KEM` (`libcrux`) | Allgemeine veränderliche Referenzen mit Borrow-Rückgabe erfordern eine vollständige Funktionalisierung über den Borrow-Kalkül |
| **Funktionale Extraktion über den Borrow-Kalkül**: Inria **`Charon` + `Aeneas`** (Ho und Protzenko [8]) | `Charon` extrahiert vollständiges `rustc`-`MIR` nach `LLBC`; `Aeneas` übersetzt Borrow-Lebensdauern über symbolische Rückwärtsfunktionen in **reine Funktionen in `Lean 4` / `HOL4` / `F*`** | Arbeitet auf **unverändertem sicherem Rust** (`#![no_std]`) und bewahrt jedes `CheckedAdd`/`CheckedMul`/`Rem` fester Breite in reinem monadischem `Lean 4` | Ideale Passung: Emittierte `Lean 4`-Definitionen erfordern `0` `SMT`-Vertrauen und lassen sich direkt in `6` unabhängigen `Lean`-Beweiskernen nachspielen! |

<div id="22-all-seven-zero-axiom-extracted-rust-functions-waiosringsverify_aeneaslean-h1" class="anchor-alias" aria-hidden="true"></div>

### 2.2 Alle sieben axiomfrei extrahierten Rust-Funktionen (`WaiosRingsVerify_Aeneas.lean`, `H1`)

Die Kompilierung von `crates/waios-rings-verify/src/lib.rs` (`#![no_std]`, `#![forbid(unsafe_code)]`) durch `Charon` (`MIR -> LLBC`) und `Aeneas -backend lean` erzeugte `proofs/WaiosRingsVerify_Aeneas.lean` (`189` Zeilen, `SHA-256: ee3c1d522d467b16ce8bd1666fafe411b2fb7f24d7075870010641038f7665c2`, **`0` externe `axiom`-Deklarationen**, `Measured`):

| Extrahierte `Lean 4`-Definition in `waios_rings_verify` | Exakte monadische `Aeneas`-Signatur (`Std`-Maschinenganzzahlen) | In `Lean 4` originalgetreu bewahrtes maschinennahes Rust-Verhalten |
|---|---|---|
| `1 · kulisch_safe_tile_bound_ok` | `Std.U32 → Result Bool` | Geprüftes `k * 16129#u32` (`u32`-Überlauffalle) und `< 16777216#u32` (`2^24`-Mantissen-Tor) |
| `2 · dsp48e2_pack_and_extract_dual_i8` | `Std.I32 → Std.I32 → Std.I32 → Result (Std.I32 × Std.I32)` | `I32 -> I64`-Umwandlungen, `* 262144#i64`, Borge-Bias `+ 131072#i64`, **abschneidender Zweig für negative Divisionsreste bei `% 262144#i64` (`if r0 < 0#i64`)**, `/ 262144#i64` sowie verengende `I64 -> I32`-Umwandlungen |
| `3 · rrns_encode_6` | `Std.U32 → Result (Std.U8 × Std.U8 × Std.U8 × Std.U8 × Std.U8 × Std.U8)` | Sechs geprüfte Moduloreduktionen (`% 251, 253, 255, 256, 241, 247`) und verengende `UScalar.cast`-Prüfungen `U32 -> U8` |
| `4 · rrns_hamming_dist_6` | `(6 × Std.U8) → (6 × Std.U8) → Result Std.U8` | Sechs Byte-Gleichheitszweige plus fünf sequenzielle geprüfte `Std.U8`-Additionen (`d0 + d1 + ... + d5`) |
| `5 · fwht2_butterfly_pair` | `Std.I32 → Std.I32 → Result (Std.I32 × Std.I32)` | Explizite Wächter-Schranken `[-1_000_000, +1_000_000]`, die vorzeichenbehaftete `i32`-Additions-/Subtraktionsüberläufe bei `a + b` und `a - b` ausschließen |
| `6 · antisym40_mirror_code` | `Std.U8 → Std.U8 → Std.U8 → Std.U8 → Result (Std.U8 × Std.U8)` | Basis-3-Trit-Validierung (`u_i < 3#u8`), geprüfte `U8`-Auswertung von `u0 + 3*u1 + 9*u2 + 27*u3` und antisymmetrische Spiegelung `80#u8 - c` |
| `7 · waios_authority_gate_seal` | `Std.U64 → Std.U64 → Bool → Result Bool` | Durch exakte `64`-Bit-Digest-Gleichheit (`candidate_digest = ref_digest`) per Tor gesteuerte konjunktive Signaturzulassung |

<div id="23-concrete-mir---llbc---lean-4-inspection-waiosringsverify_aeneaslean" class="anchor-alias" aria-hidden="true"></div>

### 2.3 Konkrete Inspektion von `MIR -> LLBC -> Lean 4` (`WaiosRingsVerify_Aeneas.lean`)

Ein Blick in den unveränderten, von `Aeneas` erzeugten `Lean 4`-Code (`WaiosRingsVerify_Aeneas.lean`, Zeilen 35-68 und 153-176) verdeutlicht, warum die automatisierte funktionale Extraktion Implementierungsfeinheiten erfasst, die handgeschriebenen mathematischen Modellen entgehen:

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

Jede monadische Bindung (`←`) innerhalb von `Result` verpflichtet den Beweiser dazu, die **Abwesenheit von Panics und Überläufen** über `14` aufeinanderfolgende Maschinenoperationen hinweg nachzuweisen:
1. Alle sechs Eingabewächter-Zweige `[-127, +127]` auf `Std.I32` müssen `i * 262144#i64` dominieren, sodass weder `a_packed` noch `p48 + 131072#i64` jemals in `Std.I64` überlaufen kann.
2. `shifted % 262144#i64` bewahrt den abschneidenden vorzeichenbehafteten Divisionsrest von `Rust` (`r0 ∈ (-262144, +262144)`) und verifiziert explizit, dass `if r0 < 0#i64 then r0 + 262144#i64 else ok r0` in `[0, 262143]` landet und dass `(shifted - rem_shifted) / 262144#i64` restlos ohne Division durch null oder `I64::MIN / -1`-Fallen teilt.
3. Schließlich verifizieren `IScalar.cast .I32 lane0` und `IScalar.cast .I32 lane1`, dass die Verengung zurück von den `64`-Bit-Hardware-`DSP48E2`-Akkumulatoren in `32`-Bit-Ausgaberegister niemals höhere Bits abschneidet.

Ebenso verifiziert `Aeneas` in `antisym40_mirror_code(u0, u1, u2, u3 : Std.U8)` (Zeilen `153-176`), dass unter $u_0, u_1, u_2, u_3 < 3\text{\#u8}$ das `Std.U8`-Polynom zur Basis 3 $c = u_0 + 3u_1 + 9u_2 + 27u_3 \le 80$ niemals `255#u8` überschreitet und die antisymmetrische Spiegelsubtraktion `80#u8 - c` niemals das vorzeichenlose `0#u8` unterschreitet; genutzt wird dabei $3^4 = 81 = 2 \times 40 + 1$, sodass `40` Nachschlageeinträge über Vorzeichennegation sämtliche `81` Zustände aus `4` Trits abdecken!

---

<a id="tightness"></a>
<div id="3-constructive-choice-free-proofs-and-paired-boundary-witnesses-h2--h3" class="anchor-alias" aria-hidden="true"></div>

## 3. Konstruktive auswahlfreie Beweise und gepaarte Grenzwertzeugen (`H2` und `H3`)

Über die fünf grundlegenden Module von `WaiosProofs` hinweg (`20` Kerntheoreme in `waiOS-H27`, erweitert auf **`189` `WaiosProofs`-Theoreme insgesamt** über `115` Quad-Stack-`seL4`-Theoreme bis `Horizon H65` (`waiOS-H65 @ db58d86 / 0166305`), `20` auswahlfreie Liquid-Silicon-Phase-9-Theoreme über `70 / 70` `lake build`-Jobs + `6 / 6` symbolische Rust-`MIR`-Prüfgeschirre in `Kani 0.68.0` / `CBMC 6.11.0`, und `54` Ring-/Attention-/Handlungsfähigkeits-/Plattform-Theoreme, zuzüglich `6` axiomfrei aus `LLBC`/`Form` extrahierter Kernels in `ucb-hourglass v1.0.0` und `6` axiomfreier `17,920`-Bit-`MDL`-Theoreme `OpenIE.BasisOptimality` in `ucb-fabric v1.2.0`) wird jede Sicherheitsinvariante ohne `Classical.choice`, `Quot.sound`, `sorry` oder `ofReduceBool` bewiesen und mit einem expliziten konstruktiven Grenzwertzeugen gepaart, der nachweist, dass eine Lockerung der Hardwareschranke um **`+1` Einheit** ein echtes mathematisches Versagen auslöst:

![Dreizeiliges Diagramm gepaarter konstruktiver Schärfezeugen. Zeile 1 (KulischExactFloat.lean): Die Sicherheitszone K_tile <= 512 hält |sum w_k x_k| <= 8.258.048 < 2^24 = 16.777.216 (ulp = 1, 0 Rundungsfehler über sequenzielle, systolische Baum- und permutierte Worker-Reihenfolgen), gepaart mit dem Schärfezeugen z = 16.777.217 = 2^24 + 1, der unter RNE auf 16.777.216 != 16.777.217 rundet. Zeile 2 (RrnsFaultHealing.lean): Die Sicherheitszone [-1.890.071.540, +1.890.071.540] über 6 Moduln {241, 247, 251, 253, 255, 256} erzwingt eine minimale Hamming-Distanz d_H >= 3 (100 Prozent Heilung von 1-Kanal-Höhenstrahlungsfehlern), gepaart mit dem Horizont-Grenzwertzeugen x = +1.890.071.541 gegenüber y = -1.890.071.540, bei dem die Distanz auf d_H = 2 einbricht. Zeile 3 (Dsp48e2DualSimd.lean): Die Sicherheitszone mit <= 8 in 27x18->45b DSP48E2 gepackten INT8xINT8-Taps hält |sub1| <= 129.032 < 131.072 = 2^17 (0 Spurübersprechen dank +2^17-Bias), gepaart mit dem extremalen 9-Tap-Zeugen (w1 = -127, x = 127), der sub1 = -145.161 < -131.072 überlaufen lässt und die obere Spur lane0 verfälscht.](/figures/rust-to-lean-six-kernel-extraction/tightness-boundary-witnesses.svg)

*Abbildung 2. Gepaarte konstruktive Sicherheitstheoreme und exakte `+1`-Schritt-Versagenszeugen über `KulischExactFloat.lean`, `RrnsFaultHealing.lean` und `Dsp48e2DualSimd.lean` hinweg; dies schließt inhaltsleere Spezifikationen aus und beweist zugleich die Schärfe der Hardwareparameter. Eine [PNG-Kopie](/figures/rust-to-lean-six-kernel-extraction/tightness-boundary-witnesses.png) wird bereitgestellt.*

<div id="31-three-paired-hardware-safety--failure-boundary-derivations" class="anchor-alias" aria-hidden="true"></div>

### 3.1 Drei gepaarte Herleitungen von Hardwaresicherheit und Versagensgrenze

1. **Modul 1 · `KulischExactFloat.lean` (`Theorems 1-4`, systolische `FP32`-Mantissenobergrenze):**
   - *Positives Sicherheitstheorem:* Für alle $w_k, x_k \in [-127, +127]$ und Kacheltiefen $K \le 512$ gilt $|w_k x_k| \le 16{,}129$ sowie $\left|\sum_{k=1}^{K} w_k x_k\right| \le 512 \times 16{,}129 = 8{,}258{,}048 < 2^{24} = 16{,}777{,}216$, was `binary32RneGrid(acc) = acc` garantiert (`0` Rundungsfehler über sequenzielle, systolische Baum- und permutierte Worker-Reihenfolgen hinweg).
   - *Konstruktiver Schärfezeuge:* Bei $z = 2^{24} + 1 = 16{,}777{,}217$ in der Oktave $[2^{24}, 2^{25})$, in der `ulp = 2` ist, gilt `binary32RneGrid 16777217 = 16777216 != 16777217`.

2. **Modul 2 · `RrnsFaultHealing.lean` (`Theorems 5-8`, Sechs-Kanal-Fehlerheilung gegen Höhenstrahlung):**
   - *Positives Sicherheitstheorem:* Über den Moduln $\mathcal{M} = \{241, 247, 251, 253, 255, 256\}$ besitzen alle $\binom{6}{2} = 15$ Paare explizite kleine `Nat`-Bézout-Teilerfremdheitszertifikate $a u = b v + 1$ mit $u, v \le 127$. Die Verkettung konstruktiver Gauß-Euklid-Teilbarkeit (`euclid_dvd_pos` / `euclid_dvd_neg`) über die vier kleinsten Moduln $M_{\min,4} = 241 \times 247 \times 251 \times 253 = 3{,}780{,}143{,}081$ beweist, dass für alle verschiedenen $x \neq y$ in $[-1{,}890{,}071{,}540,\; +1{,}890{,}071{,}540]$ ($|x - y| \le 3{,}780{,}143{,}080 < M_{\min,4}$) höchstens `3` Reste übereinstimmen können; damit erfüllt die Code-Hamming-Distanz $d_H(x, y) \ge 6 - 3 = 3$, was disjunkte Einzelfehlerkugeln vom Radius `1` garantiert ($\lfloor(d_H - 1)/2\rfloor = 1$).
   - *Konstruktiver Schärfezeuge:* Geht man **`+1` Ganzzahl über den symmetrischen Horizont hinaus** zu $x = +1{,}890{,}071{,}541$ und $y = -1{,}890{,}071{,}540$, so ergibt sich $x - y = 3{,}780{,}143{,}081 = 241 \times 247 \times 251 \times 253$, wodurch alle vier kleinsten Kanäle gleichzeitig kollidieren und die Codedistanz auf **`rrnsHamming6 x y = 2`** einbricht (eindeutige `1`-Fehler-Decodierung geht verloren!).

3. **Modul 3 · `Dsp48e2DualSimd.lean` (`Theorems 9-12`, duale `INT8`-Packung auf $27 \times 18$-Bit-`FPGA`-`DSP`s):**
   - *Positives Sicherheitstheorem:* Das Packen zweier vorzeichenbehafteter Gewichte $(w_0, w_1) \in [-127, 127]^2$ in den `27`-Bit-Port $A = w_0 \cdot 2^{18} + w_1$ und die Multiplikation mit einer gemeinsamen Aktivierung $x \in [-127, 127]$ am `18`-Bit-Port nutzen die exakte Bilinearität aus:

$$
P_{48} = \sum_{t=1}^{T} (w_{0,t} \cdot 2^{18} + w_{1,t})\,x_t = \left(\sum_{t=1}^{T} w_{0,t} x_t\right) 2^{18} + \underbrace{\sum_{t=1}^{T} w_{1,t} x_t}_{\text{sub}_1}
$$

   Für $T = 8$ Taps gilt $|\text{sub}_1| \le 8 \times 16{,}129 = 129{,}032 < 2^{17} = 131{,}072$, sodass die borgekompensierte Extraktion $\operatorname{extractLane0}(P_{48}) = (P_{48} + 2^{17}) \div 2^{18}$ und $\operatorname{extractLane1}(P_{48}) = \operatorname{sext}_{18}(P_{48} \bmod 2^{18})$ beide Spuren mit **`0` Übersprechen** zurückgewinnt und sämtliche `1,248` `DSP48E2`-Slices auf `Kria KV260` bei `2×` Durchsatz auslastet.
   - *Konstruktiver Schärfezeuge:* Bei **`T = 9` Taps** mit $w_{1,t} = -127, x_t = +127$ folgt $\text{sub}_1 = -9 \times 16{,}129 = -145{,}161 < -131{,}072$, was die vorzeichenbehaftete untere `18`-Bit-Spur überlaufen lässt und `extractLane0` um `-1` verfälscht (`Theorem 12`, womit bewiesen ist, dass `8` Taps das exakte physikalische Teilkachel-Maximum bilden!).

4. **Module 4 und 5 · `FlashAttentionAndTraining.lean` (`Theorems 13-16`) und `LittleBit2AndCompiledAgency.lean` (`Theorems 17-20`):** Beweisen die Kachelverschmelzungs-Assoziativität von `256`-Bit-Online-Basis-2-FlashAttention, die `E8`-`KV`-Cache-Seitenkompression von `256 : 36 = 64 / 9 = 7.111×`, die `DC`-Erhaltung der $\Sigma\Delta$-Fehlerrückkopplung, die `4`-Worker-AllReduce-Invarianz, die Skalarprodukt-Isometrie von `FWHT8` (`0` Multiplikationen zur Laufzeit), den Copy-Head-Kollaps (`8`) gegenüber der Hadamard-Orthogonalität (`0`), die Exaktheit des multipliziererfreien `6`-Spalten-Blocks von `JouleBit-LUT6` (`0.119 BPW`-Untergrenze) sowie die `JpCT`-Amortisationsdominanz ab `N >= 2`.

<div id="32-constructive-gausseuclid-proof-structure-without-classicalchoice-rrnsfaulthealinglean" class="anchor-alias" aria-hidden="true"></div>

### 3.2 Konstruktive Gauß-Euklid-Beweisstruktur ohne `Classical.choice` (`RrnsFaultHealing.lean`)

Warum ziehen Standardbibliotheksbeweise der Zahlentheorie in `Mathlib` regelmäßig `Classical.choice` und `Quot.sound` in ihren Axiom-Fußabdruck hinein? Allgemeine Ringlokalisierung, Quotientengruppen-Isomorphismen ($\mathbb{Z}/m_1 m_2\mathbb{Z} \cong \mathbb{Z}/m_1\mathbb{Z} \times \mathbb{Z}/m_2\mathbb{Z}$) und nichtkonstruktive Existenzaussagen über Linearkombinationen des größten gemeinsamen Teilers greifen standardmäßig auf Quotiententypen oder klassische Entscheidbarkeit via `by classical` zurück.

In `WaiosProofs/RrnsFaultHealing.lean` und `Dsp48e2DualSimd.lean` vermeiden wir jedes Quotienten- und Auswahlaxiom, indem wir explizite kleine positive `Nat`-Bézout-Zeugen (`u, v <= 127`) angeben und konstruktive Teilbarkeit direkt über `Nat` und `Int` verketten:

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

Die Konstruktion des expliziten Zeugen `z := u * y - v * x` in `euclid_dvd_pos` bringt zwei unmittelbare Vorteile: (i) der resultierende Beweisterm reduziert über reine strukturelle Rekursion in jedem unabhängigen externen Prüfer (`con-leche --verified`, `con-ron --verified`, `nanoda` und `lean4lean`), ohne klassische Axiomenschemata zu benötigen, und (ii) jeder Existenzbeweis dient zugleich als ausführbarer $O(1)$-Syndrom-Decodieralgorithmus für die Hardware-Fehlerwiederherstellung!

<div id="33-summary-table-of-all-20-foundational-waios-h27-theorems-and-axiom-audits" class="anchor-alias" aria-hidden="true"></div>

### 3.3 Übersichtstabelle aller `20` grundlegenden `waiOS-H27`-Theoreme und Axiom-Audits

| Beweismodul (`WaiosProofs/`) | Theorem-IDs | Bewiesene positive Sicherheitsinvariante | Gepaarter `+1`-Schritt-Schärfe- / Grenzwertzeuge | Anzahl Auswahl / `ofReduceBool` |
|---|---|---|---|---|
| `1 · KulischExactFloat.lean` | `1`-`4` | `INT8×INT8 ∈ [-16129, +16129]`; $K \le 512 \implies |\text{acc}| \le 8{,}258{,}048 < 2^{24}$; `seq = tree = perm` | $z = 16{,}777{,}217 = 2^{24}+1 \mapsto 16{,}777{,}216 \neq z$ (`RNE`-Verlust) | `0` Auswahl · `0` `ofReduceBool` |
| `2 · RrnsFaultHealing.lean` | `5`-`8` | `15` Bézout-Paare ($\le 127$); Gauß-Euklid-`CRT`; $d_H \ge 3$ auf $[-1{,}890{,}071{,}540, +1{,}890{,}071{,}540]$ | $x = +1{,}890{,}071{,}541,\; y = -1{,}890{,}071{,}540 \implies d_H = 2$ | `0` Auswahl · `0` `ofReduceBool` |
| `3 · Dsp48e2DualSimd.lean` | `9`-`12` | $+2^{17}$-Borge-Extraktor; $27 \times 18 \to 45$b-Bilinearität; `8`-Tap $|\text{sub}_1| \le 129{,}032 < 2^{17}$ | Extremaler `9`-Tap-Fall $(w_1 = -127, x = 127) \implies -145{,}161 < -131{,}072$ | `0` Auswahl · `0` `ofReduceBool` |
| `4 · FlashAttentionAndTraining.lean` | `13`-`16` | `256`-Bit-Basis-2-Online-FlashAttention-Verschmelzungsassoziativität; `E8` `64/9 = 7.111×` `KV`; $\Sigma\Delta$-`DC`; `4`-Worker-AllReduce | Unverschmolzene naive Blockmaximum-Verschiebungsdrift ohne exakte `256`-Bit-Neuskalierung | `0` Auswahl · `0` `ofReduceBool` |
| `5 · LittleBit2AndCompiledAgency.lean` | `17`-`20` | `FWHT8`-Skalarprodukt-Isometrie; Hadamard `0` vs. Copy-Head `8`; `JouleBit-LUT6` `6`-Spalten-Block; `JpCT`-Gewinn ab $N \ge 2$ | Copy-Head-Rangkollaps (kohärente Spitze `8`) ohne `FWHT8`-Rotation | `0` Auswahl · `0` `ofReduceBool` |

---

<div id="4-six-kernel-independent-proof-replay-and-real-ornith-10-9b-hardware-payoff-h4" class="anchor-alias" aria-hidden="true"></div>

## 4. Unabhängige Beweiswiedergabe über sechs Beweiskerne und realer Hardwaregewinn auf `ornith-1.0-9B` (`H4`)

<div id="41-six-kernel-verification-matrix-58649-declarations-in-2349-s" class="anchor-alias" aria-hidden="true"></div>

### 4.1 Sechs-Kerne-Verifikationsmatrix (`58,649` Deklarationen in `234.9 s`)

Export der vollständigen Deklarationsumgebung von `WaiosProofs` + `WaiosRingsVerify_Aeneas` (`58,649` Kerndeklarationen insgesamt) und unabhängiges Nachspielen jeder Universenstufe, jedes induktiven Schemas und jeder definitorischen Reduktion innerhalb isolierter Sandboxen (`scripts/verify_waios_lean_and_aeneas.py`, `Measured` [9]):

| Unabhängiger Beweisprüfer | Implementierungssprache und Herkunft | Durchgesetzte Verifikations-Flags und Korrektheitsprüfungen | Verifizierte Deklarationen (`waiOS-H27`) | Urteil |
|---|---|---|---|---|
| **1 · Paranoid-Beweiskern von `Lean v4.36.0`** | `C++`-Referenzkern | `lake check --paranoid` (vollständige erneute Typprüfung der Umgebung) | `58,649` | **`PASS` (`0` `sorry`)** |
| **2 · `lean4lean`** (Carneiro [2]) | In `Lean 4` selbstformalisierter Beweiskern | Unabhängige Typtheorie-Spezifikation zur Prüfung des exportierten `.olean`-Graphen | `58,649` | **`PASS` (`0` `sorry`)** |
| **3 · `nanoda`** [3] | Unabhängiger `Rust`-Prüfer | Eigenständiger Rust-Parser/-Reduzierer mit expliziter Sperre gegen `sorryAx` und `ofReduceBool` | Vollständiger Graph | **`PASS` (`0` `sorryAx`)** |
| **4 · `con-leche --verified`** | Minimaler verifizierter externer Prüfer | Strikte Axiom-Positivliste (nur `[]` oder `[propext]`; `Classical.choice` wird markiert) | `58,647` | **`PASS` (`0` Auswahl)** |
| **5 · `con-ron --verified`** | Zweiter unabhängiger Minimalprüfer | Disjunkte Reduktions- und Konversions-Engine zur Prüfung jeder Konstanten | `58,647` | **`PASS` (`0` Auswahl)** |
| **6 · Standard-Beweiskern von `Lean v4.36.0`** | Frischer sauberer `C++`-Build | Clean-Room-Neubau + `SHA-256`-Sperre auf `WaiosRingsVerify_Aeneas` | `58,649` | **`PASS` (`234.9 s` gesamt)** |

Genau diese Sechs-Kerne-Disziplin skaliert über den gesamten Beweisbestand von Open Interface Engineering hinweg: **`189` auswahlfreie `WaiosProofs`-Theoreme in `Lean 4.36.0`**, bestehend aus **`115` Quad-Stack-`seL4`-Theoremen** bis **`Horizon H65`** (`waiOS-H65` bei `@ db58d86` / `0166305`, mit Nachweis für `PD #35` auf `QCM6490` von kopierfreiem `4,096 B`-FastRPC-`DMA-BUF` über `6` `QnnMem_register`-Handles in einem geteilten `3`-Graphen-`QnnContext` bei `2,182 µs` = `2.09×` schneller + `Adreno 643`-Subgroup-Ballot, für `PD #36` auf `Alif E7` von `6`-Epochen-`OSPI0 AES-128` + `10`-stufigem `Arm Vela 5.2.0` + Hardware-`TSN`-`QoS`-Torfenster auf `Synopsys DWMAC4`, tri-orthogonalem `14`-Wege-`JOUARENA`-`Slot Q`-`0xC800`-Abschluss sowie `43`-PD- + `3`-VM-Erhaltung über `3.81 MiB` und `128 µJ` über `28` schreibfreie Tore in [`/papers/sel4-heterogeneous-hil-consensus/`](/papers/sel4-heterogeneous-hil-consensus/)) plus **`20` auswahlfreien Liquid-Silicon-Phase-9-Theoremen** (`70 / 70` `lake build`-Jobs, `0` `sorry`, `0` `Classical.choice`, gepaart mit **`6 / 6` symbolischen Rust-`MIR`-Prüfgeschirren in `Kani 0.68.0` (`CBMC 6.11.0`)** in `1.78 s`, erschöpfender formaler `.wasm`-`QF_BV`-Miter-`AIG`- + `CDCL`-`SAT`-Äquivalenz über **$2^{64}$ Zustände** zur Widerlegung von `x = 734,921,107` in `17.4 ms`, `3`-aus-`5`-Quorum `resolve_bft_quorum_5` zur Heilung von `2` gleichzeitigen byzantinischen Verfälschungen über `5` Siliziumhersteller, `Bonsai-1.7B`-`CEGIS`-Englisch-nach-`SLS`-Kompilierung sowie Post-Layout-`GDSII + OpenRCX SPEF`-`ngspice 47`-`SPICE`-Abnahme des Vollchips mit `46,918` `MOSFET`s in `SkyWater 130nm` in [`/papers/liquid-silicon/`](/papers/liquid-silicon/)) und `54` Ring-/Attention-/Handlungsfähigkeits-/Plattform-Theoremen, neben **`226` `lut-adapt v4.0`-Theoremen** (`@ ac0346b` [10]), **`5,393` exportierten `RCE`-Theoremkonstanten** (`1,264` Quelldeklarationen innerhalb von Linux-`bubblewrap`-Containern [1]) sowie **`Universal Coding Basis (UCB) v1.2.0` (`@ 478b769`, `17` Crates, `286` gemessene Tree-sitter-Grammatiken bei `100.0%` Named-Node-Projektion, unter Einbindung von `ucb-cospan v1.1.0 @ a443296`, `ucb-fabric v1.2.0 @ 478b769` und `ucb-hourglass v1.0.0 @ ca77ed8`, [`/papers/universal-coding-basis/`](/papers/universal-coding-basis/))**, das sämtliche **`4` offenen `GAP`-Klassen der unteren Sanduhrhälfte** in Cleanrooms `182`-zeiliger `failure-classes.csv` zuzüglich Cospan-Verträgen und der `R1`–`R5`-Fabric- & Physical-AI-Ebene schließt: (1) `EXTRACT` und `R-PROOF-EXPORT`: `6 / 6` axiomfrei aus `#![no_std]`-`LLBC`/`Form` nach `Lean 4.36.0` extrahierte Kernels plus **`6 / 6` im Prüfkern verifizierte, axiom- und auswahlfreie `Lean 4.36.0`-Theoreme `OpenIE.BasisOptimality`** (mit dem Beweis in [`/data/basis-optimality.lean`](/data/basis-optimality.lean), dass `mdl_n64_equals_17920` alle $N \in \{65..68\}$ mit nichtverschwindendem Leave-one-out-Residuum über alle `64` Atome strikt schlägt), gepaart mit **`2 / 2` `Kani`-`#[kani::proof]`-Prüfgeschirren** ([`/data/basis-optimality-kani.rs`](/data/basis-optimality-kani.rs), `R-PROOF-EXPORT`); (2) `GPUREAL`: ein exakter `4,352`-Bit-(`[u64; 68]`)-Kulisch-`IEEE 754`-`binary64`-Superakkumulator (`1` bitidentische Ausgabe `0.25` über `6` Auslöschungspermutationen gegenüber `3` gedrifteten `f64`-Ausgaben) plus ein `5`. souveränes `WebGPU WGSL`-Rechenziel (`80 / 80` Vektoren + `W-GRP-1..3`); (3) `FFI` und **`ucb-cospan v1.1.0`**: kanonische Drahtparität über `11` `ISA`s und `{32b, 64b} × {LSB, MSB}` + `T6-FfiSliceCap`-Membran + `7`-Basis-`SI`-Dimensions-, Skalen- und Wertebereichs-Cospans (die den Mars-Climate-Orbiter-Fehler `lbf·s -> N·s` und den Ariane-5-Überlauf abfangen), `4/4` `Vest`-Drahtkombinatoren, `4/4` lineare `WIT`-Handles sowie `JouleContract v0.8.0` über `22` herabgestufte Zustände; sowie (4) `PARTITION` und **`ucb-fabric v1.2.0`**: Absturzatomarität mit `0` zerrissenen Commits über `48` Schnitte in `Cinder` `WAIOS-SLS-ZC1` + passive `RW`-freie `seL4`-Erhaltung (`128 µJ`) + die `R1`–`R5`-Fabric- & Physical-AI-Ebene (`1 kHz` `WCET`-Gangtor, Roboterzellen-Zertifizierung nach `ISO/TS 15066` und `EU 2023/1230`, `4` `Jetson Thor`-`TI INA3221 != TI INA238`-`Rail-Shunt`-`measured_j`-Nachweise: `9.17 nJ` in `G0`, `59.84 µJ/act` für `3`-`ISA`-`ELF64`-Kompilierung, `357.26 mJ/act` für `RepoFormJepa` und `360.99 mJ/act` für `500 Hz`-`HIL`-Zertifizierung, `Q16.16`-`HierFormJepa`-Wiedergabeschleuse sowie Sub-`16 ms`-Editierzeit-`LSP`), gepaart mit `400 / 400` `cleanroom/spec v1`-`canon_json`-Gleitkommavektoren, `JouleDB v0.36.0` (`35`-Format-`CAS`, `DenseBranch` `1.52 s` bei `TPC-H SF = 10` / `479.1 ms` bei `SF = 1`, `20.9k TPS` `OLTP`, `116` `MCP`-Werkzeuge) und `Commons Scholar v86` (`v0.60.0`, `13` `v0.60.0`-`SDK`s, `398 / 398` `CDP`).

<div id="42-empirical-payoff-of-theorem-19-joulebit-lut6-on-real-ornith-10-9b-slices-waios-h28" class="anchor-alias" aria-hidden="true"></div>

### 4.2 Empirischer Gewinn von `Theorem 19` (`JouleBit-LUT6`) auf realen `ornith-1.0-9B`-Schichten (`waiOS-H28`)

Um zu überprüfen, dass sich axiomfrei extrahierte und über `6` Beweiskerne geprüfte Arithmetik in reale Energieeinsparungen im Silizium übersetzt, und um ebenso offen zu berichten, wo extreme Sub-Bit-Walsh-Abschneidung an Zufallsmatrix-Schranken stößt, haben wir den multipliziererfreien `6`-Spalten-Block von `JouleBit-LUT6` (`compiled_agency.rs`) über einen lokalisierten Multi-Head-Operator (`kurtosis = 211.41`) sowie vier reale Layer-0-Gewichtsprojektionen (`256 × 1024`) von `ornith-1.0-9B` auf **`Apple M3 Ultra` (`XNU AMU`), `AMD Zen 5` (`Linux RAPL`) und `NVIDIA Jetson Thor` (`TI INA238`)** evaluiert (`Measured`, identischer Digest `BLAKE3 = 7af8ecc1fc587af67db1a575519cc8869f1b760ad4f5d5d7f102f2d42f62b4ce`):

| Projektion (`256 × 1024`) | Gewichtskurtosis | `MultiRing` (`~2.2 BPW`) `SNR` | `LittleBit-2` Walsh (`0.476 BPW`) | `Zen 5`-Latenz Bitslice $\to$ `LUT6` | `LUT6`-Beschleunigung (`M3U` / `Zen5` / `Thor`) | `Zen 5` `RAPL` `reported_j` (`Dense BF16` $\to$ `LUT6`) |
|---|---|---|---|---|---|---|
| `canonical_localized_multihead` | `211.41` | `16.02 dB` (`4.251 BPW`) | **`49.34 dB`** (`+9.12 dB` Walsh) | `72.71` $\to$ **`29.38 µs`** | `2.33×` / **`2.47×`** / `2.23×` | `3,921` $\to$ **`897 µJ/op` (`4.37×` Reduktion)** |
| `ornith_9b.in_proj_qkv` | `3.45` | **`10.11 dB`** (`2.197 BPW`) | `1.48 dB` *(trifft `MP`-Ranguntergrenze!)* | `69.03` $\to$ **`29.48 µs`** | `2.15×` / **`2.34×`** / `2.05×` | `2,755` $\to$ **`665 µJ/op` (`4.14×` Reduktion)** |
| `ornith_9b.out_proj` | `5.29` | **`10.97 dB`** (`2.517 BPW`) | `1.28 dB` *(trifft `MP`-Ranguntergrenze!)* | `69.34` $\to$ **`29.41 µs`** | `2.31×` / **`2.36×`** / `2.07×` | `2,746` $\to$ **`773 µJ/op` (`3.55×` Reduktion)** |
| `ornith_9b.mlp.gate_proj` | `3.56` | **`10.21 dB`** (`2.187 BPW`) | `1.18 dB` *(trifft `MP`-Ranguntergrenze!)* | `69.49` $\to$ **`29.44 µs`** | `2.26×` / **`2.36×`** / `2.07×` | `2,720` $\to$ **`760 µJ/op` (`3.58×` Reduktion)** |
| `ornith_9b.mlp.down_proj` | `3.20` | **`10.21 dB`** (`2.239 BPW`) | `1.18 dB` *(trifft `MP`-Ranguntergrenze!)* | `68.87` $\to$ **`29.42 µs`** | `2.24×` / **`2.34×`** / `2.05×` | `2,803` $\to$ **`662 µJ/op` (`4.23×` Reduktion)** |

Beachtenswert ist die offene empirische Erkenntnis in Spalte 4: Extrem dünnbesetzte spektrale `LittleBit-2`-Walsh-Kodierung mit `0.119-0.476 BPW` glänzt auf lokalisierten Köpfen hoher Kurtosis (`49.34 dB` bei `kurtosis = 211.41`), bricht jedoch auf dichten vortrainierten `9B`-Gewichten niedriger Kurtosis (`3.20-5.29`), deren Singulärwertspektrum der Marchenko-Pastur-(`MP`)-Bulk-Verteilung folgt, auf `1.18-1.48 dB` ein; demgegenüber bewahrt `MultiRing` + `JouleBit-LUT6` bei `~2.2 BPW` ein Signal-Rausch-Verhältnis von `10.11-10.97 dB` und senkt zugleich das `Zen 5`-`RAPL`-`reported_j` auf realen `9B`-Schichten um **`3.55×-4.23×`**.

<div id="43-reproducible-single-command-six-kernel-verification-protocol" class="anchor-alias" aria-hidden="true"></div>

### 4.3 Reproduzierbares Ein-Befehl-Verifikationsprotokoll über sechs Beweiskerne

Damit externe Prüfende sowohl die axiomfreie `Charon`/`Aeneas`-Prüfung als auch alle sechs unabhängigen `Lean 4.36.0`-Beweiskerne ohne manuelle Umgebungszusammenstellung nachspielen können, führt `scripts/verify_waios_lean_and_aeneas.py` vier deterministische Stufen aus und gibt ein kryptografisch gehashtes JSON-Hauptbuch aus (`results/h27_lean4_six_kernel_and_aeneas_proof.json`):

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

## 5. Rolle in torzentrierten `Spec ⊥ Impl`-Softwarefabriken (`/automation-pipelines/`)

In [*Pipelines for Computer Automation of Software Development and Maintenance*](/papers/software-automation-pipelines/) ([`/automation-pipelines/`](/automation-pipelines/)) [1] legte die Untersuchung von Autoformalisierungs-Pipelines nach dem Muster „LLM als Formalisierer“ eine subtile Achillesferse offen: Während der Beweiskern eines Beweisassistenten *Beweis*-Halluzinationen (`Impl`-Korrektheit) blockiert, kann ein uneingeschränktes neuronales Modell, das Anforderungen nach `Lean 4` übersetzt, weiterhin *inhaltsleere Spezifikationen* emittieren (`false -> P`, ausgelassene Randfallzweige oder idealisierte `Int`-Modelle ohne Bezug zu den Maschinentypen von `Rust`).

Die Kombination der vier in dieser Arbeit etablierten Mechanismen schließt genau dieses Autoformalisierungs-Schlupfloch in unbeaufsichtigten Softwarefabriken:

$$
\text{Admit}(P_{\text{Rust}}, \Phi_{\text{Spec}}, W_{\text{Boundary}}) \iff \begin{cases}
\text{1. } \operatorname{Aeneas}(\operatorname{Charon}(P_{\text{Rust}})) = P_{\text{Lean}} \quad (\text{`0` external axioms}), \\
\text{2. } \forall k \in \{1..6\},\; \operatorname{Kernel}_k \vdash (P_{\text{Lean}} \models \Phi_{\text{Spec}}) \quad (\text{`0` choice / `ofReduceBool`}), \\
\text{3. } \forall k \in \{1..6\},\; \operatorname{Kernel}_k \vdash \neg\Phi_{\text{Spec}}(W_{\text{Boundary}}) \quad (\text{non-vacuous `+1` witness}), \\
\text{4. } \operatorname{MutantKill}(P_{\text{Rust}}, \text{Tests}_{\perp}) = 100.0\% \quad (\text{`Spec` $\perp$ `Impl` AST gate}).
\end{cases}
$$

| Verifikations-Fehlermodus beim autonomen Programmieren | Wie naive Stacks aus `LLM` + Unit-Tests oder `LLM` + Einzelbeweiser scheitern | Wie `Charon`/`Aeneas` + gepaarte Zeugen + `6`-Kerne-Wiedergabe die Lücke schließen |
|---|---|---|
| **1 · Ausnutzen schwacher Tests im geteilten Kontext** | `199 / 200` (`99.50%`) fehlerhafte `AST`-Mutanten bestehen naiv selbstgeschriebene Tests (`Kit #8` Arm A [1]) | Kontextisoliertes `Spec ⊥ Impl` `100%` `AST`-Mutant-Kill-Tor (`0 / 200` und `0 / 800` Durchschlüpfer) |
| **2 · Handgeschriebenes `Lean`-Modell driftet vom `Rust`-Code weg** | `Lean`-Modell nutzt unbeschränktes `Nat`/`Int.emod`; `Rust` bricht ab oder verfälscht negative `%`-Reste | `Charon` + `Aeneas` extrahiert reales `#![no_std]`-`Rust`-`MIR` (`%` und Umwandlungen auf `Std.I32`/`I64`/`U8`) mit `0` Axiomen |
| **3 · Autoformalisiertes `Lean`-Theorem ist inhaltsleer wahr** | Widersprüchliche Hypothesen (`h : x < 0 ∧ x > 5`) beweisen Beliebiges (`0` `sorry`) | Verbindliche Paarung aus positivem Sicherheitsbeweis + konstruktivem `+1`-Schritt-Versagenszeugen (`16,777,217`; `1,890,071,541`; `9` Taps) |
| **4 · Umgehung durch `native_decide` oder Einzelkernfehler** | `Lean.ofReduceBool` vertraut dem `C`-Compiler; ein einzelner Prüfer enthält einen Reduktionsfehler | `6 / 6` unabhängige Beweiskerne (`Lean paranoid`, `lean4lean`, `nanoda`, `con-leche`, `con-ron`, `Lean default`) sperren `sorryAx` und `ofReduceBool` |

Über die gesamte Codebasis von Open Interface Engineering hinweg regelt diese Mehrkern-Disziplin inzwischen **`5,393` `RCE`-Theoremkonstanten**, **`226` `lut-adapt`-Theoreme**, **`12` axiomfreie `Lean 4.36.0`-Kernels und `OpenIE.BasisOptimality`-`MDL`-Theoreme in `UCB v1.2.0`** (zuzüglich `2` `ucb-fabric`-`Kani`-Prüfgeschirren) und **`189` `WaiosProofs`-Theoreme (`115` Quad-Stack + `20` Liquid Silicon + `54` Kern/Plattform, zuzüglich `6 / 6` symbolischer Rust-`MIR`-Prüfgeschirre in `Kani 0.68.0` / `CBMC 6.11.0` und `.wasm`-`QF_BV`-Äquivalenz über $2^{64}$ Zustände)** und belegt damit, dass fundamentale, auswahlfreie Verifikation über sechs Beweiskerne im Maßstab mehrerer Repositories praxistauglich ist.

---

<div id="6-falsification-criteria-and-open-engineering-boundaries" class="anchor-alias" aria-hidden="true"></div>

## 6. Falsifikationskriterien und offene technische Grenzen

Jede Aussage zur formalen Extraktion und Mehrkern-Prüfung in dieser Studie ist mit einer expliziten Widerlegungsbedingung (`EXT-F1` bis `EXT-F5`) und einer ehrlichen Benennung der verbleibenden Vertrauensgrenzen versehen:

| Falsifikator-ID | Geprüfte Aussage | Konkrete Widerlegungsbedingung | Aktueller empirischer Status und offene Grenze |
|---|---|---|---|
| **`EXT-F1`** · *Übersetzungstreue von `Charon` + `Aeneas`* | `WaiosRingsVerify_Aeneas.lean` (`0` externe Axiome) erfasst die Semantik von `crates/waios-rings-verify/src/lib.rs` originalgetreu | Ein Fehler in der `MIR -> LLBC`-Absenkung von `Charon` oder im `Std`-Ganzzahlmodell von `Aeneas` erzeugt eine `Lean`-Definition, die bei irgendeiner konkreten Eingabe von der kompilierten `rustc`-Ausführung abweicht | Gegengeprüft durch differenzielles Property-Fuzzing zwischen kompiliertem nativem Rust und `Lean`-Auswertung auf Grenzeingaben; `Charon`/`Aeneas` selbst ist noch nicht in `Lean` selbstverifiziert (ein aktives Upstream-Forschungsziel [8]) |
| **`EXT-F2`** · *Backend-Lücke zwischen `MIR` und Maschinencode (`LLVM`)* | Der Beweis über aus `MIR` extrahierte `Lean`-Definitionen schließt Quell- und Modellfehler aus, doch das `LLVM`-Backend von `rustc` senkt `MIR` weiterhin in Maschinenbefehle ab | Ein `LLVM`-Optimierungspass kompiliert sicheres `#![no_std]`-Rust-`MIR` fehlerhaft in defekten `x86_64`-/`ARM64`-/`RV64`-Maschinencode | Abgemildert durch differenzielle `BLAKE3`-Ausführung über `11` `ISA`s ([`/papers/isa-agnostic-computing/`](/papers/isa-agnostic-computing/)), erschöpfende formale `.wasm`-`QF_BV`-Miter-`AIG`- + `CDCL`-`SAT`-Äquivalenz über $2^{64}$ Zustände und `LLVM`-freie Direktkompilierung in `RCE` (`4` `ISA`s); eine vollständige Übersetzungsvalidierung auf Binärebene (im Stil von `seL4` `AsmRefine` [11]) für `rustc` bleibt offen |
| **`EXT-F3`** · *Abdeckung der `Aeneas`-, `ucb-hourglass`- und `ucb-fabric`-Extraktion über den gesamten Workspace* | `7` zentrale Ring-, Packungs- und Tor-Funktionen (`WaiosRingsVerify_Aeneas.lean`), `6 / 6` `#![no_std]`-Kernels aus `ucb-hourglass v1.0.0` (`@ ca77ed8`) und `6 / 6` `OpenIE.BasisOptimality`-Theoreme aus `ucb-fabric v1.2.0` (`@ 478b769`) werden mechanisch in axiomfreiem `Lean 4.36.0` verifiziert (zusammen mit `6 / 6` symbolischen Liquid-Silicon-`MIR`-Prüfgeschirren in `Kani 0.68.0` / `CBMC 6.11.0`), während größere `seL4`- / `WGSL`- / `RTL`-Systemzustandsautomaten (`189` `WaiosProofs`-Theoreme: `115` Quad-Stack + `20` Liquid Silicon + `54` Kern/Plattform) relationale `Lean`-Modelle zusammen mit `Rust`-Konformitätstests nutzen | Die Behauptung, `100%` aller Zeilen über GPU-`WGSL`-Shader, `C`-Microkit-Shims und asynchrone Netzwerkkomponenten seien heute bereits per `Aeneas` extrahiert | Explizit abgegrenzt: `Charon`/`Aeneas`, `ucb-hourglass`, `ucb-fabric` und `Kani 0.68.0` decken reines `#![no_std]`-Safe-Rust (`0` `axiom`, `0` `sorry`) ab; `WGSL`-Compute-Shader (`80 / 80` `W-GRP-1..3`-Vektoren + `liquid_butterfly.wgsl`), `Verilog-2005` / Post-Layout-Vollchip-`GDSII + OpenRCX SPEF` mit `46,918` `MOSFET`s in `SkyWater 130nm` (`256 / 256` `ngspice 47`-`KLU`-`SPICE`-Pads + $2^{32}$-`SMT` + `eqy`), `.wasm` ($2^{64}$ `QF_BV`) und `C`-Microkit-Shims werden über `14`-Ziel- / `HIL`-`0`-Bit-`BLAKE3`-Gleichlauf + `Lean`-Kapselprädikate verifiziert |
| **`EXT-F4`** · *Gemeinsame Frontend-Fläche der sechs Beweiskerne* | Das Nachspielen exportierter `.olean`- / Deklarationsgraphen über `6` unabhängige Beweiskerne eliminiert Typprüfer- und Reduziererfehler einzelner Kerne | Ein Fehler bei der `.olean`-Exportserialisierung, bevor die `6` Prüfer die Umgebung einlesen, verwirft oder verändert eine Theoremaussage | Abgemildert durch direkte Inspektion menschenlesbarer Theoremsignaturen in `WaiosProofs/*.lean` neben dem unabhängigen Text-/Export-Parser von `nanoda` sowie `SHA-256`-Manifestsperren |
| **`EXT-F5`** · *Spektrale Marchenko-Pastur-Obergrenze im Sub-Bit-Bereich* | `JouleBit-LUT6` beschleunigt binäre `6`-Spalten-Blöcke um `2.05×-2.47×`, während Walsh-Kodierung mit `0.12-0.48 BPW` nur auf strukturierten Operatoren bzw. Operatoren hoher Kurtosis gelingt | Die direkte Anwendung einer `0.119 BPW`-`LittleBit-2`-Walsh-Abschneidung auf dichte vortrainierte `MLP`-Matrizen mit `kurtosis ~ 3.2` ohne `MultiRing`- / `Block64-QAT`-Training drückt das `SNR` auf `< 1.5 dB` | In Abschnitt 4.2 offen dokumentiert (`ornith-1.0-9B` `1.18-1.48 dB` gegenüber `MultiRing` `10.11-10.97 dB`); ein Einsatz unterhalb von `0.5 BPW` erfordert `Block64-QAT`-Training oder kristallisierte `R0`-Fähigkeitstresore [10] |

---

<div id="references" class="anchor-alias" aria-hidden="true"></div>

## Literatur

<ol data-refs>
<li>Open Interface Engineering, "Pipelines for Computer Automation of Software Development and Maintenance (`Kit #8` `Spec ⊥ Impl` Mutant Gate &amp; 5,393 Six-Kernel Lean Constants)," 2026. <a href="/papers/software-automation-pipelines/">/papers/software-automation-pipelines/</a></li>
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
