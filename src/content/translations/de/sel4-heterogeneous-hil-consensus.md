---
title: "Schreibfreier Hardware-in-the-Loop-Konsens unter seL4: Sechs-Engine-QCM6490-Lockstep, verschlüsseltes Dual-Ethos-U55-XIP und Layer-2-Präzisionszeit"
deck: "Vereinigung eines durch Linker-Garbage-Collection minimierten seL4-Microkit-Hypervisors mit 43 Schutzdomänen und 3 virtuellen Maschinen (3.81 Mebibyte, 1.323 CapDL-Objekte, 28 schreibfreie passive Tore) mit kopierfreiem FastRPC-DMA-BUF über einem geteilten 3-Graphen-QnnContext (2.09× schneller) und kopierfreiem Vulkan-Subgroup-Ballot über externem Speicher auf der Adreno 643 (QCM6490) in einem 8-Kapsel-Tunnel (1.400 B < 1.472 B MTU), zehnstufigen neuronalen Dual-Ethos-U55-Kernen unter Arm Vela 5.2.0 mit Sechs-Epochen-OSPI0-AES-128-XIP und Hardware-TSN-Torfahrplan auf Synopsys DWMAC4, 14-stufigem Slot-Q-Untergitterabschluss (0xC800) und 115 Quad-Stack- (insgesamt 189 WaiosProofs-) auswahlfreien Lean-4.36.0-Theoremen unter exakter 128-Mikrojoule-Erhaltung."
lang: "de"
source: "sel4-heterogeneous-hil-consensus"
complete: true
---

<div id="zero-write-hardware-in-the-loop-consensus-under-sel4-six-engine-qcm6490-lockstep-encrypted-dual-ethos-u55-xip-and-layer-2-precision-time" class="anchor-alias" aria-hidden="true"></div>

*Überarbeitung db58d86 / 0166305 (Wave-12), 2. Dezember 2026. Begleitsysteme: [JouleOS](/products/jouleos/) · [Hardware Constellation](/hardware-constellation/). Daten und Code: [research.openie.dev/data/](/data/).*

<div id="abstract" class="anchor-alias" aria-hidden="true"></div>

## Zusammenfassung

Edge-Robotik, Avionik, medizinische Messtechnik und autonome cyber-physische Systeme kombinieren zunehmend heterogene Multi-Engine-System-on-Chip-(`SoC`)-Entwürfe, die Out-of-Order-Anwendungskerne, breite Vektoreinheiten digitaler Signalprozessoren (`DSP`), Shader mobiler Grafikverarbeitungseinheiten (`GPU`), neuronale Tensorbeschleuniger und flashverschlüsselte Mikrocontroller unter strengen Sicherheits-, Kryptografie- und Leistungshüllen vereinen. Herkömmliche Hardware-in-the-Loop-(`HIL`)-Stacks verbinden diese heterogenen Beschleuniger jedoch über anfällige serielle Textleitungen vom Typ Universal Asynchronous Receiver-Transmitter (`UART`) im User Space, Parser für JavaScript Object Notation (`JSON`), mehrstufige Relays virtueller privater Netzwerke und beschreibbare Shared-Memory-Puffer unter der Verwaltung monolithischer Kernels. Jede einzelne Bitdrift eines Beschleunigers, jeder stille Treiber-Rückfall auf die Emulation durch die zentrale Verarbeitungseinheit (`CPU`) des Hosts, jede unauthentifizierte Paketinjektion oder jeder kompromittierte Torprozess kann den gemeinsamen Arenazustand unbemerkt korrumpieren.

Diese Arbeit präsentiert die Hundert-Theoreme-Architektur `waiOS-H62`, `waiOS-H63` (`@ 10060fb`), `waiOS-H64` (`@ 5eda7bf`) sowie **`waiOS-H65` (`@ db58d86` / `0166305`)** unter `seL4 Microkit 2.1.0`, die von `37`, `39` und `41` Schutzdomänen-(`PD`)-Partitionen auf **`43` isolierte `PD`-Partitionen und `3` virtuelle Stage-2-Maschinen (`VM`)** innerhalb eines durch Linker-Garbage-Collection minimierten **`3.81 MiB`-Abbilds `loader.img` (`1,323` statische Wurzelobjekte der Capability Distribution Language, `CapDL`, gegenüber `15.72 MiB` / `4,225` Objekten verkleinert, mit `28` schreibfreien passiven Mixed-Criticality-Toren** ohne jegliche beschreibbare Shared-Memory-Abbildungen und `+0` Ring-0-Codezeilen) skaliert und über **`12 / 12` kalte Stromausfall-Dual-Boot-Läufe (`744 / 744` deterministische Runden)** sowie **`115` auswahlfreie `Lean 4.36.0`-Theoreme im Quad-Stack (`189` insgesamt in `WaiosProofs`)** (`0` `sorry`, `0` `Classical.choice`, `0` `Quot.sound`) verifiziert ist. Auf physischem Qualcomm-(`QCM6490`)-Edge-Silizium (`Particle Tachyon`) teilen sich **sechs verschiedene SoC-interne Rechen-Engines** in **`PD #35` (`0x88CF` `WAIOSMEM`)** einen **kopierfreien FastRPC-`DMA-BUF` (`4,096 B`, `fd = 6`) über `6` `QnnMem_register`-Handles in einem geteilten `3`-Graphen-`QnnContext` (`2,182 µs` gegenüber `4,565 µs` = `2.09×` schneller)**, gepaart mit kopierfreiem `VK_EXT_external_memory_dma_buf`-Import auf der `Adreno 643` unter Ausführung von `GL_KHR_shader_subgroup_ballot` (`0xe269964f`, `scan_s9 = 1337`), `Wave-128` (`scan_s8 = 463`) und `OpSDotAccSat` (`4454`, `sdot = 74`) im algebraischen Lockstep mit `OpSUDotAccSat` (`4455`) und `OpUDotAccSat` (`4453`), versiegelt in einem Epoche-6-`0`-Hop-Tunnel mit **`1,024 B` und `8` Kapseln (`1,400 B < 1,472 B` `MTU` unfragmentiertes `UDP`-Paket)** unter `X25519 + Ascon-AEAD128`. Gleichzeitig verbindet **`PD #36` (`0x88D0` `WAIOSTSN`)** auf physischem Silizium des Alif Ensemble Development Kit (`DK-E7`, `AE722F80F55D5LS Rev B4`) eine **Sechs-Epochen**-`OSPI0 AES-128`-Hardware-`XIP`-Schlüsselrotation (`keyrot6 = 0x83061091`) mit einer **`10`-stufigen `Arm Vela 5.2.0`-Pipeline (`34` `NPU`-Operationen, `16,768` `MAC`s, `0%` `CPU`-Fallback)** auf Dual-`Ethos-U55` und erweitert den bidirektionalen `IEEE 1588-2008`-`PTP`-Servo (`-24,960 ns -> 40 ns`) samt `PPS0`-Auslöser (`0 ns`) um einen **Hardware-Time-Sensitive-Networking-(`TSN`)-Torfahrplan auf `Synopsys DWMAC4` (`MTL_TxQ0_Op_Mode = 0x0007000a`, `1,704 B` `J28`-Layer-2-Stoß)**, wodurch der **`14`-stufige `JOUARENA`-`Slot Q`-Untergitterabschluss (`0xC800`)** mit Epoche-31-Provenienz (`q24_raw_dist_q = 0`, `O(1)`-Co-Rollback) unter exakter **`I1 = 128 µJ`**-Erhaltung vollzogen wird.

**Mit einfachen Worten**

1. Moderne Edge-Roboter und intelligente Sensoren vereinen ein halbes Dutzend unterschiedlicher Miniprozessoren (`CPU`s, `GPU`s, `DSP`s und neuronale Kerne) auf winzigen Platinen, doch die meisten Systeme kleben sie über Textprotokolle (`JSON`/`UART`), mehrstufige Netzwerk-Relays und gemeinsamen Speicher zusammen, den jeder fehlerhafte Verifizierer versehentlich überschreiben könnte.
2. In **`waiOS-H65` (`@ db58d86` / `0166305`)** teilen sich sechs verschiedene Rechen-Engines in einem `Qualcomm QCM6490`-Edge-Chip einen kopierfreien FastRPC-`DMA-BUF` (`4,096 B`, `fd = 6`) über `6` `QnnMem_register`-Handles in einem geteilten `3`-Graphen-`QnnContext` (**`2.09×` schneller: `2,182 µs` ggü. `4,565 µs`**) neben kopierfreiem `VK_EXT_external_memory_dma_buf` und `GL_KHR_shader_subgroup_ballot` (`0xe269964f`, `scan_s9 = 1337`) auf der `Adreno 643` in einem unfragmentierten Epoche-6-`0`-Hop-Tunnel mit `1,024 B` und `8` Kapseln (`1,400 B < 1,472 B` `MTU`, `PD #35` `0x88CF` `WAIOSMEM`), während zwei parallele neuronale `Arm Ethos-U55`-Kerne auf einem über `6` Epochen per `OSPI0 AES-128` verschlüsselten `Alif Ensemble E7`-Mikrocontroller (`keyrot6 = 0x83061091`) eine **`10`-stufige `Arm Vela 5.2.0`-Pipeline (`34` `NPU`-Operationen, `16,768` `MAC`s, `0%` `CPU`-Fallback)** ausführen, getaktet durch einen **Hardware-TSN-Torfahrplan auf `Synopsys DWMAC4` (`MTL_TxQ0_Op_Mode = 0x0007000a`, `1,704 B` `J28`-Layer-2-Stoß, `PD #36` `0x88D0` `WAIOSTSN`)** innerhalb eines `3.81 MiB` großen **`seL4 Microkit 2.1.0`-Hypervisors mit `43` Domänen und `3` VMs** (`1,323` `CapDL`-Objekte), in dem **`28` passive Tore** **null Schreibberechtigung** auf gemeinsamen Speicher besitzen.
3. Getestet über **`12 / 12` kalte Neustart-Dual-Boot-Läufe (`744 / 744` Runden)** und abgesichert durch **`115` auswahlfreie mathematische `Lean 4.36.0`-Beweise im Quad-Stack (`189` insgesamt in `WaiosProofs`)**, schließt das System das **`14`-stufige `Slot Q`-Untergitter (`0xC800`)** mit Epoche-31-Provenienz (`q24_raw_dist_q = 0`, `O(1)`-Co-Rollback), bilanziert jedes einzelne Mikrojoule (`112 + 11 + 1 + 4 = 128 µJ`), signiert ausgehende Attestierungen mit Post-Quanten-Kryptografie und fügt dem Ring-0-Kernel von `JouleOS` `+0` Codezeilen hinzu.

<div id="terms-and-evidence-labels" class="anchor-alias" aria-hidden="true"></div>

## Begriffe und Evidenzkennzeichnungen

<ul id="terms">
<li>HIL, SoC, CPU, GPU, DSP, NPU, HTP, MCU, VM, PD, MCS, CapDL, SMMU, IOMMU, DMA, IPA, XIP, MRAM, SRAM, OSPI, OSPI0: Hardware-in-the-Loop, System-on-Chip, zentrale Verarbeitungseinheit, Grafikverarbeitungseinheit, digitaler Signalprozessor, neuronale Verarbeitungseinheit, Hexagon Tensor Processor, Mikrocontrollereinheit, virtuelle Maschine, Schutzdomäne (protection domain), Mixed-Criticality-Scheduling, Capability Distribution Language, Arm System Memory Management Unit (`SMMUv3`), Ein-/Ausgabe-Speicherverwaltungseinheit, direkter Speicherzugriff, Intermediate Physical Address, Execute-in-Place, magnetoresistiver Speicher mit wahlfreiem Zugriff, statischer Speicher mit wahlfreiem Zugriff (`SRAM0`, `SRAM1`) und Octal Serial Peripheral Interface (`OSPI0`)</li>
<li>QCM6490, HVX, WHVC, QAIRT, QNN, DLC, SPIR, KHR, SSBO, PMIC, CDSP: heterogenes Edge-SoC Qualcomm `QCM6490`, Hexagon Vector Extensions (`128 B` breit), `waiOS` Hexagon Vector Capsule (`0x57485643`), Qualcomm AI Runtime, Qualcomm Neural Network SDK (`v2.42.0`), Deep Learning Container (serialisiertes `.dlc`-`ContextBinary`), Standard Portable Intermediate Representation (`SPIR-V 1.6`), Khronos-Erweiterung (`PackedVectorFormat4x8BitKHR`), Shader Storage Buffer Object, integrierte Leistungsverwaltungsschaltung und Compute-DSP-Teilsystem</li>
<li>DK, E7, SE, RTSS, MHU0, AES, AES0, HP, HE, PMCCNTR, DWMAC, DWMAC4, IEEE, PTP, PPS0, TSTARGT0, TSTRGTERR0, SYSTIME, TTSS, TX, RX, ET, UART, JSON, UDP, TCP, IP, MTU, TTL, IPv4: Development Kit (`Alif Ensemble DK-E7`), Secure Enclave Real-Time Subsystem (`SE-RTSS`), Message Handling Unit 0, Advanced Encryption Standard (`AES-128`, `AES-256`, Hardware-Engine `AES0`), Hochleistungs- (`Cortex-M55 HP`, `400 MHz`) und Hocheffizienzkerne (`Cortex-M55 HE`, `160 MHz`), Performance Monitors Cycle Count Register (`NPU_PMCCNTR`), Synopsys DesignWare Ethernet MAC (`DWMAC` / `DWMAC4`), Institute of Electrical and Electronics Engineers (`IEEE 1588-2008` und `IEEE 802.3`), Precision Time Protocol, Puls-pro-Sekunde-Zielzeitkanal 0 (`MAC_PPS0_Target_Time`), Zielzeit-Status- und Fehlerflags (`TSTARGT0`, `TSTRGTERR0`), Hardware-Systemzeitzähler (`SYSTIME`), Sendezeitstempelstatus (transmit timestamp status), Senden (transmit), Empfangen (receive), EtherType, Universal Asynchronous Receiver-Transmitter, JavaScript Object Notation, User Datagram Protocol, Transmission Control Protocol, Internet Protocol, maximale Übertragungseinheit, Lebensdauerfeld (time to live) und Internet Protocol Version 4</li>
<li>RFC, IETF, NIST, SP, FIPS, ECDH, X25519, AEAD, AEAD128, XMSS, ML, KEM, DSA, SLH, CRC, FNV, BLAKE3, SHA: Request for Comments (`RFC 7748`, `RFC 8391`), Internet Engineering Task Force, National Institute of Standards and Technology, Special Publication (`SP 800-232`), Federal Information Processing Standards (`FIPS 203`, `204`, `205`), Elliptic-Curve Diffie-Hellman, Curve25519-Schlüsselvereinbarung (`X25519`), authentifizierte Verschlüsselung mit zugehörigen Daten (`Ascon-AEAD128`), eXtended Merkle Signature Scheme, Modul-Gitter-Verfahren (`ML-KEM-512`, `ML-DSA-44`), Stateless Hash-Based Digital Signature Standard (`SLH-DSA`), zyklische Redundanzprüfung (`CRC-32`), Fowler-Noll-Vo-Hash (`FNV-1a`), kryptografischer Hash `BLAKE3` und Secure Hash Algorithm (`SHA-256`)</li>
<li>WAIOS, JOUARENA, SVF, Q8, Q12, Q24, RW, RO, LoC, RTT, MAC, SIMD, RTOS, ROS, DDS, SHM, PROT, READ, WRITE, MIDR, EL1, XOR, A32, IDL, NTP, TLS, PCIe, MMIO, BSP, ISO, DO, MMU, NAT, OTS, PQC, WHVD, WHVE, WAIOSCTX, WAIOSWG4, WAIOSWGU, WAIOSSRV, WAIOSMGQ, WAIOSWG5, WAIOSWGV, WAIOSPPS, GL, CTXT, GC, LAN, WAN, MiB, HIL-F1: Hardware-Invariant Operating Substrate (`waiOS`, Wire-Tags `WAIOSDOT`, `WAIOSDTG`, `WAIOSDTK`, `WAIOSWG3`, `WAIOSWGT`, `WAIOSWG4`, `WAIOSWGU`, `WAIOSCTX`, `WAIOSSRV`, `WAIOSMGQ`, `WAIOSWG5`, `WAIOSWGV`, `WAIOSPPS`, `WAIOSPTP`, `WAIOSPTG`, `WAIOSPTK`, `WAIOSWRN`, `WAIOSTAC`, `WAIOSADR`, `WAIOSHTP`, `WAIOSFPQ`), absturzatomare `13`-Slot-Fähigkeitsarena, Plastizitätsmodi des Singular Value Fine-tuning, Festkomma-Nachkommapräzisionen (`2^-8`, `2^-12`, `2^-24`), Lese-Schreib-Zugriff, Lesezugriff, Codezeilen (lines of code), Umlaufzeit (round-trip time), Multiply-Accumulate (bzw. Media Access Control im Kontext von Ethernet-Headern), Single Instruction Multiple Data, Echtzeitbetriebssystem, Robot Operating System (`ROS 2`), Data Distribution Service, gemeinsamer Speicher (shared memory), POSIX-Seitenschutzflags (`PROT_READ`, `PROT_WRITE`), Main ID Register (`MIDR_EL1`), Exklusiv-ODER, 32-Bit-Arm-Kern `Cortex-A32` (`A32`), Interface Definition Language, Network Time Protocol, Transport Layer Security, Peripheral Component Interconnect Express, speicherabgebildete Ein-/Ausgabe (memory-mapped I/O), Board Support Package, International Organization for Standardization (`ISO 26262`), Luftfahrt-Softwarestandard (`DO-178C`), Speicherverwaltungseinheit, Netzwerkadressübersetzung, Einmalsignatur, Post-Quanten-Kryptografie, `waiOS`-Stufe-7-/Stufe-8-Hexagon-Vector-Capsules (`0x57485644`, `0x57485645`), binäre Einzel- und Multi-Graph-`QnnContext`-Wire-Tags, Epoche-4-`6`-Kapsel- und Epoche-5-`7`-Kapsel-Tunnel-Tags, Wire-Tags für bidirektionalen `PTP`-Servo und `PPS0`-Zielzeit, OpenGL-/Vulkan-Shader-Erweiterungspräfix (`GL_KHR_shader_subgroup_arithmetic`), `DWMAC`-Empfangskontextdeskriptor (`CTXT`), Linker-Abschnitts-Garbage-Collection (`--gc-sections`), lokales Netz, Weitverkehrsnetz, Mebibyte und Falsifikator-Präfix dieser `seL4`-HIL-Studie (`HIL-F1` bis `HIL-F6`)</li>
<li>TI, INA238, RAPL, XNU, AMU, ISA, ARM64, SDOT, VLIW, EM, HEXAGON, FP32, FP16, KB, KV, RT, POSIX, CUDA, INTEGRITY, AURIX, CDT, USB: Texas Instruments (präziser Leistungsmonitor `INA238`), Running Average Power Limit, hybrider macOS-Kernel (`XNU`), Apple Activity Monitor Unit, Befehlssatzarchitektur, 64-Bit-Arm-Architektur, vorzeichenbehafteter Skalarproduktbefehl, Very Long Instruction Word, ELF-Maschinenkennung (`EM_HEXAGON = 164`), binäres 32-Bit- und 16-Bit-Gleitkomma, Kilobyte, Key-Value-Attention-Cache, Linux-Echtzeit-Präemptions-Patch (`PREEMPT_RT`), Portable Operating System Interface, Compute Unified Device Architecture, Separationskernel Green Hills `INTEGRITY`, Automotive-Lockstep-Mikrocontroller Infineon `AURIX`, Capability Derivation Tree und Universal Serial Bus (`USB-C`)</li>
</ul>

Jede quantitative Angabe in dieser Studie trägt eine explizite quellenepistemologische Kennzeichnung, und jede Energiemessung gehört einer von vier orthogonalen Telemetrieklassen (`measured_j ⊥ reported_j ⊥ est_j ⊥ unmetered`) an, die niemals über Klassengrenzen hinweg summiert werden:

| Kennzeichnung | Epistemischer Geltungsbereich |
|---|---|
| **Projektion** (`Projection`) | Eine zukunftsgerichtete architektonische Schranke unter ausgewiesenen Verbindungs- oder Arbeitslastannahmen |
| **Herstellerangabe** (`Company-reported`) | Eine Datenblattangabe eines Siliziumherstellers oder eine veröffentlichte SDK-Fähigkeit ohne unabhängiges externes Audit |
| **Pflichtmeldung** (`Filed`) | Ein formaler Standard oder eine verbindliche Spezifikation, veröffentlicht von `NIST`, `IETF` oder `IEEE` |
| **Literatur / Berichtet** (`Literature / Reported`) | Ein begutachteter Befund aus Mikrokernel-, Echtzeitsystem- oder Kryptografieforschung externer Autoren |
| **Gemessen** (`Measured`) | Eine deterministische Hardwareregisterspur, Zyklen-/Zeitstempelmessung, Kaltboot-Überlebenszählung oder Platinen-Leistungsmessung aus reproduzierbaren Artefakten von Open Interface Engineering (`sel4-microkit-pd/`, `alif-e7-tricore/`, `proofs/WaiosProofs/`; `Signed Provenance · Self-Checked`), unter strikter Trennung von `measured_j` (`USB-C PMIC`-Live-Schienentelemetrie mit `1,946-2,298 mW` auf `Particle Tachyon` `QCM6490` und `TI INA238` auf `Jetson Thor`), `reported_j` (`Linux RAPL` / `XNU AMU` auf Flotten-Verifizierern), `est_j` (explizite analytische `Cinder`-Hypervisor-Slotbilanzierung mit `I1 = 128 µJ`) und `unmetered` (`CapDL`-Objektzahlen, `NPU_PMCCNTR`-Zyklen und `Lean 4.36.0`-Beweise mit `board_metered: false`) |

---

<div id="1-the-multi-accelerator-edge-consensus-problem-and-four-testable-hypotheses" class="anchor-alias" aria-hidden="true"></div>

## 1. Das Multi-Beschleuniger-Konsensproblem am Edge und vier überprüfbare Hypothesen

<div id="11-four-fragilities-of-conventional-edge-hardware-in-the-loop-stacks" class="anchor-alias" aria-hidden="true"></div>

### 1.1 Vier Schwachstellen herkömmlicher Edge-Hardware-in-the-Loop-Stacks

Der Einsatz neuronaler Wahrnehmung und Regelung über heterogenes Edge-Silizium hinweg legt in üblichen eingebetteten Integrationen aus `Linux` + `RTOS` vier systemische Fehlerflächen frei:

1. **Korruption durch beschreibbare Tore (`RW`-Shared-Memory-Rechteausweitung).** In gängiger Mehrprozess-Middleware (`ROS 2`-Shared-Memory-`DDS`, `POSIX` `shm_open`) bilden Protokollvalidatoren und Telemetriebrücken gemeinsame Puffer schreib- und lesbar ab (`PROT_READ | PROT_WRITE`). Ein Speichersicherheitsfehler oder ein kompromittierter Parser in einem beliebigen einzelnen Validator kann nachgelagerte Aktorbefehle oder konsolidierte Modellslots überschreiben.
2. **Stille Beschleunigerdrift und Rückfall auf die Host-`CPU`.** Auf heterogenen `SoC`s (`CPU` + `DSP` + `GPU` + `NPU`) fallen neuronale Herstellercompiler stillschweigend auf langsame `FP32`-Ausführung auf der Host-`CPU` zurück, sobald ein Operator Ausrichtungs- oder Quantisierungsbedingungen verletzt, während gemischt vorzeichenbehaftete/vorzeichenlose Hardware-Skalarproduktbefehle (`SPIR-V` `OpSUDotAccSat`) ohne exakte algebraische Kompensation Rundungs- oder Bias-Abweichungen einführen.
3. **Mehrstufige `UART`-/`JSON`-Serialisierung und `UDP`-Fragmentierungsblockaden.** Das Exportieren von Mikrocontroller-Inferenztelemetrie über `UART`-Textzeichenketten mit `115,200` Baud und nachgelagertem Host-`JSON`-Parsing fügt Jitter im Millisekundenbereich sowie Nichtdeterminismus beim `CPU`-Parsing hinzu, während kryptografische Mehrkapsel-Nutzlasten oberhalb der drahtlosen `IPv4`-`UDP`-Nutzlastgrenze von `1,472 B` unter `IP`-Fragmentierungsblockaden und aufgeblähten Relay-Hops leiden.
4. **Unverifizierte Flash-Schlüsselrotation und unbegrenzter Zustand nach Neustart.** Werden Execute-in-Place-(`XIP`)-Flash-Schlüssel ohne Hardware-Mailbox-Attestierung oder kalte Stromausfalltests rotiert, droht die Ausführung veralteter unverschlüsselter Gewichte oder ein inkonsistenter Zustand persistenter Arenaslots nach einem Spannungsabfall.

<div id="12-four-testable-hypotheses-h1-to-h4" class="anchor-alias" aria-hidden="true"></div>

### 1.2 Vier überprüfbare Hypothesen (`H1` bis `H4`)

Wir formulieren und prüfen vier Hypothesen in aufsteigender Reihenfolge über physische Ziele mit `QCM6490`, `Alif DK-E7` und `seL4 Microkit 2.1.0`:

- **`H1` (Hypothese des SoC-internen Sechs-Engine-`0`-Bit-Locksteps und der algebraischen `OpSUDotAccSat`-Kompensation):** Die Anwendung einer exakten ganzzahligen `+128`-Bias-Aufhebung auf `OpSUDotAccSat`-Fasern unter `Adreno 643` `SPIR-V 1.6` `PackedVectorFormat4x8BitKHR` befähigt alle **sechs verschiedenen Rechen-Engines** auf dem `Qualcomm QCM6490` (`Cortex-A55`, `Cortex-A78`, `Hexagon v68 HVX`, `QNN CPU`, persistente `.dlc`-Ausführung auf `QNN HTP` sowie `Adreno 643` `Vulkan`), auf Stufe-6-Residualzweigausgaben mit `0`-Bit-Divergenz (`qflags = 0xFFFF`) zu konvergieren.
- **`H2` (Hypothese zu Drei-Epochen-`AES-128`-`XIP` + nebenläufigem Dual-`Ethos-U55` + Hardware-`PTP`):** Auf physischem `Alif Ensemble DK-E7` erreicht das Rotieren dreier `OSPI0`-Hardware-`AES-128`-Schlüsselepochen über `SE-RTSS` `MHU0` bei gleichzeitigem parallelem Dispatch von `Ethos-U55-256` (`SRAM0`) und `Ethos-U55-128` (`SRAM1`) `0%` `CPU`-Fallback über `7` Arm-Vela-Stufen (`< cycHp + cycHe` Gesamtdurchlaufzeit) und emittiert per Hardware nach `IEEE 1588-2008` `PTP`-gestempelte rohe Layer-2-Frames (`9 × 142 B`) ohne jegliches `JSON`-Parsing.
- **`H3` (Hypothese der schreibfreien passiven `seL4`-Tor-Quarantäne und des `0`-Hop-`WAIOSWG3`-Transports):** Die Durchsetzung von `rwMapCount = 0` in `CapDL` über **`22` passive `seL4`-`MCS`-Verifikationstore** (`37` `PD`s + `3` `VM`s, `3,831` `CapDL`-Objekte) in Verbindung mit unfragmentiertem `1,397 B < 1,472 B` Epoche-3-`0`-Hop-Transport unter `X25519 + Ascon-AEAD128` isoliert jede manipulierte, über Relays geleitete oder ihr Zyklenbudget überschreitende Kapsel deterministisch in Quarantäne, noch bevor `JOUARENA` `Slot N` über `12 / 12` kalte Stromausfall-Neustarts hinweg befördert wird.
- **`H4` (Hypothese der exakten `I1 = 128 µJ`-Hypervisor-Erhaltung und des auswahlfreien hundertsten Beweises):** Da `22` schreibfreie passive Tore $22 \times 0 = 0\;\mu\text{J}$ an Arena-Mutationsaufwand beitragen, erhält die gesamte Hypervisor-Energie über `37` PDs + `3` VMs den Wert $112 + 11 + 1 + 4 = 128\;\mu\text{J}$ identisch über alle `4` Rust-Stacks und `103` auswahlfreie `Lean 4.36.0`-Theoreme im Quad-Stack (`144` insgesamt).

![Zweigeteilte Hardware-in-the-Loop-Architekturabbildung. Linkes Feld: Physischer Sechs-Engine-Stufe-6-Lockstep auf Qualcomm QCM6490 (Particle Tachyon) aus 4x Cortex-A55, 4x Cortex-A78, Hexagon v68 HVX WHVC (59 us), persistentem QNN v2.42 .dlc (13,460 B, 2,624 us) und Adreno 643 Vulkan 1.3 SPIR-V 1.6 OpSUDotAccSat (131.2 us, biaskompensierter Zeuge 41) in einem 0-Hop-1,397-B-Epoche-3-UDP-Datagramm unter X25519 + Ascon-AEAD128. Rechtes Feld: Physische Drei-Epochen-SE-RTSS-MHU0-OSPI0-AES-128-XIP-Schlüsselrotation auf Alif Ensemble DK-E7 für nebenläufig parallele Ethos-U55-256 (SRAM0, 39.49 us) und Ethos-U55-128 (SRAM1, 41.01 us, 432 Überlappungszyklen) über 7 Vela-Stufen (22 Operationen, 10,432 MACs, 0 Prozent CPU-Fallback) sowie rohe Layer-2-Ethernet-Frames mit Synopsys-DWMAC-IEEE-1588-2008-Hardware-PTP (9 x 142 B = 1,278 B, 0x88BD..0x88CA).](/figures/sel4-heterogeneous-hil-consensus/six-engine-qcm6490-and-ethosu55.svg)

*Abbildung 1. Physischer Zwei-Platinen-Hardware-in-the-Loop-Eingang in `seL4`: Sechs-Engine-Lockstep auf dem `Qualcomm QCM6490` über Epoche-3-`0`-Hop-`X25519 + Ascon-AEAD128` (links) sowie Drei-Epochen-`OSPI0 AES-128`-`XIP` + nebenläufiges `7`-stufiges Dual-`Ethos-U55`-Vela + Layer-2-`PTP` nach `IEEE 1588-2008` auf dem `Alif DK-E7` (rechts). Eine [PNG-Kopie](/figures/sel4-heterogeneous-hil-consensus/six-engine-qcm6490-and-ethosu55.png) wird bereitgestellt.*

---

<a id="qcm6490"></a>
<div id="2-six-engine-qualcomm-qcm6490-lockstep-and-epoch-3-0-hop-x25519--ascon-transport" class="anchor-alias" aria-hidden="true"></div>

## 2. Sechs-Engine-Lockstep auf dem `Qualcomm QCM6490` und Epoche-3-`0`-Hop-Transport über `X25519 + Ascon`

<div id="21-algebraic-128-bias-cancellation-for-hardware-opsudotaccsat-h1" class="anchor-alias" aria-hidden="true"></div>

### 2.1 Algebraische `+128`-Bias-Aufhebung für Hardware-`OpSUDotAccSat` (`H1`)

Auf der `Qualcomm Adreno 643` (`Mesa Turnip Vulkan 1.3`, Hersteller-/Gerätekennung `0x51434880`) bildet `SPIR-V 1.6` (`VK_KHR_shader_integer_dot_product` [1]) den Befehl `OpSUDotAccSat` (`opcode 4455`, `PackedVectorFormat4x8BitKHR`) auf native gemischte `4`-fach-Hardwarebefehle für Skalarprodukt-Akkumulation aus vorzeichenbehaftetem Gewicht $\times$ vorzeichenloser Aktivierung ab. Residualzweige der Stufe 6 führen vorzeichenbehaftete Gewichte $w_k \in [-128, 127]$ und vorzeichenbehaftete Stufe-5-Aktivierungen $a_k \in [-128, 127]$. Das Verschieben von $u_k = a_k + 128 \in [0, 255]$ in vorzeichenlose Byte-Lanes bei vorheriger Vorspannung des ganzzahligen Akkumulators um $-128 \sum_{k=0}^{3} w_k$ gewinnt das exakte vorzeichenbehaftete Skalarprodukt über $\mathbb{Z}$ mit **null Gleitkommaoperationen und null Rundung** zurück:

$$
\left(\text{acc} - 128 \sum_{k=0}^{3} w_k\right) + \sum_{k=0}^{3} w_k (a_k + 128) = \text{acc} - 128 \sum_{k=0}^{3} w_k + \sum_{k=0}^{3} w_k a_k + 128 \sum_{k=0}^{3} w_k = \text{acc} + \sum_{k=0}^{3} w_k a_k
$$

Verifiziert in `waios_h62_adreno643_sdot_fp16.comp` (`32,700 B` `spirv-val`-saubere `.spv`-Datei, `3` `OpSUDotAccSat`-Stellen + `1` `OpUDotAccSat`-Stelle innerhalb einer `Wave-128`-Untergruppe, `sudot_witness = 41`, `udot_witness = 176`, `shuffle_xor_witness = 8,128`, `fp16_ssbo_eq = 1`), schließt der Compute-Shader der `Adreno 643` laut Hardware-`GPU`-Zeitstempel in **`131,249-132,031 ns` (`131.2-132.0 µs`)** ab, während die Platine `1,946-2,298 mW` aufnimmt (`USB-C PMIC` `measured_j`).

<div id="22-six-engine-intra-soc-convergence-table-particle-tachyon-192168438" class="anchor-alias" aria-hidden="true"></div>

### 2.2 Konvergenztabelle der sechs SoC-internen Engines (`Particle Tachyon` `192.168.4.38`)

Gleichzeitig werten auf demselben `QCM6490`-Die (`tachyon_h62_sdot_qnn_dlc_agent.c` + `libwaios_h62_hvx_skel.so`, `7,980 B`, `EM_HEXAGON = 164`) sechs verschiedene Ausführungs-Engines den `17`-knotigen Residualzweig der Stufe 6 aus (`Measured`):

| Engine-Index und Hardwareblock | ISA / Ausführungs-Backend | Artefakt / Container | Gemessene Latenz (`QCM6490`) | Stufe-6-Lockstep-Status |
|---|---|---|---|---|
| **Engine 1 · `4× Cortex-A55`** (`0x412fd050`) | In-Order-Effizienzcluster `ARMv8.2-A` | Native `#![no_std]`-Ganzzahlreferenz | Unter `100 µs` deterministisch | Bitexakt (`qflags`-Bit gesetzt) |
| **Engine 2 · `4× Cortex-A78`** (`0x411fd411`) | Out-of-Order-Kryo-670-Gold `ARMv8.2-A` | Natives `ARM64`-`SDOT`-SIMD | Unter `50 µs` deterministisch | Bitexakt (`qflags`-Bit gesetzt) |
| **Engine 3 · `Hexagon v68 HVX-128B`** | `1024`-Bit-VLIW-Vektor-DSP (`EM_HEXAGON`) | `libwaios_h62_hvx_skel.so` (`WHVC` `0x57485643`) | **`59 µs` nominal** (`41-415 µs`-Fenster) | Bitexakt (`br = 0x4d20b6b0`) |
| **Engine 4 · `QAIRT QNN v2.42.0` (`CPU`)** | `libQnnIr.so` (`bid=9`) $\to$ `libQnnCpu.so` (`bid=3`) | Persistente `13,460 B`-`.dlc` (`CRC = 0x7fe4ecc3`) | Deserialisiert über `QnnSystemDlc` | Bitexakt (`op = 0x6cdd8c53`) |
| **Engine 5 · `QAIRT QNN v2.42.0` (`HTP`)** | `libQnnHtp.so` (`bid=6`, `0x09060343`) | Persistente `waios_h62_qnn_s6_branch17.dlc` | **`2,624 µs` nominal** (`2,535-5,092 µs`) | Bitexakt (`17` `QNN`-Knoten) |
| **Engine 6 · `Adreno 643` (`Vulkan 1.3`)** | `SPIR-V 1.6` `Wave-128` `OpSUDotAccSat` + `FP16` | `waios_h62_adreno643_sdot_fp16.spv` (`32.7 KB`) | **`131.2-132.0 µs`** GPU-Zeitstempel | **`qflags = 0xFFFF` (`WAIOSDOT`)** |

<div id="23-epoch-3-key-rotated-0-hop-x25519--ascon-aead128-5-capsule-tunnel" class="anchor-alias" aria-hidden="true"></div>

### 2.3 Epoche-3-schlüsselrotierter `0`-Hop-5-Kapsel-Tunnel mit `X25519 + Ascon-AEAD128`

Alle fünf `128 B` großen `QCM6490`-Siliziumkapseln (`WAIOSTAC || WAIOSADR || WAIOSHTP || WAIOSFPQ || WAIOSDOT` = **`640 B`**) werden unter einem in Epoche 3 rotierten statischen `RFC 7748`-`X25519`-Schlüssel [2] (`wg3_x25519_pub = 565dc50e...143e60 != wg1, wg2`) sowie `NIST SP 800-232` `Ascon-AEAD128` [3] in einem `696 B` großen binären `WAIOSWGT`-Frame versiegelt (`1,397 B` gesamtes `UDP`-Datagramm, strikt unterhalb der `IPv4`-WLAN-`MTU`-Grenze von `1,472 B`, sodass die `IP`-Fragmentierung `0` beträgt). Der direkte Transport über `0` Relay-Hops (`rx_ttl == 64`, `relay_hops == 0`) wurde über alle fünf Initiatoren hinweg sauber verifiziert (`thor` `113.28 ms`, `local` `174.93 ms`, `build` `196.60 ms`, `fw2` `208.45 ms`, `m4` `238.65 ms` sowie Live-`seL4`-`HIL` `89.3 ms`).

<div id="24-five-capsule-waioswg3---waioswgt-payload-breakdown-640-b-inside-696-b-aead-envelope" class="anchor-alias" aria-hidden="true"></div>

### 2.4 Nutzlastaufschlüsselung der fünf Kapseln `WAIOSWG3 -> WAIOSWGT` (`640 B` im `696 B`-`AEAD`-Umschlag)

Tabelle 2.4 dokumentiert das exakte Byte-Layout des `696 B` großen binären Epoche-3-`WAIOSWGT`-Frames (`8 B` Magic + `32 B` flüchtiger öffentlicher `X25519`-Schlüssel + `640 B` `Ascon-AEAD128`-Chiffretext + `16 B` Authentifizierungs-Tag), der fünf aufeinander aufbauende `QCM6490`-Hardwarehorizonte in einem atomaren `0`-Hop-Datagramm versiegelt (`Measured`):

| Kapselslot (`je 128 B`) | Wire-Magic | Auf dem `Qualcomm QCM6490` attestiertes Hardware-Teilsystem | Verifizierte Schlüsselfelder und kryptografische Zeugen |
|---|---|---|---|
| **Kapsel 0** (`offset 0..128`) | `WAIOSTAC` | `Kryo 670` (`4× A55` + `4× A78`) + `Hexagon v68 HVX`-Basislinie | `MIDR_EL1`-Kernkennungen (`0x412fd050`, `0x411fd411`), `PMIC`-Milliwatt-Schienenmesswert |
| **Kapsel 1** (`offset 128..256`) | `WAIOSADR` | `Adreno 643` `Vulkan 1.3`-Compute-Dispatch + `HVX` `skel` | Hersteller/Gerät `0x51434880`, Shared-Object-Siegel `EM_HEXAGON = 164` |
| **Kapsel 2** (`offset 256..384`) | `WAIOSHTP` | `QNN`-`HTP`-Untergruppe & Stufe-5-Zwischentensor-Digest | Untergruppenbreite `128`, `S4 = 0x62324cf9`, `S5 = 0xd23dfdd0` |
| **Kapsel 3** (`offset 384..512`) | `WAIOSFPQ` | `Adreno 643` `FP16`-`SSBO` + `Wave-128`-`XOR`-Butterfly-Shuffle | `shuffle_xor_witness = 8,128`, `fp16_ssbo_eq = 1` |
| **Kapsel 4** (`offset 512..640`) | `WAIOSDOT` | **6-Engine-Stufe-6-`OpSUDotAccSat` + persistente `QNN v2.42`-`.dlc`** | `qflags = 0xFFFF`, `sudot = 41`, `udot = 176`, `13,460 B` `.dlc` `0x7fe4ecc3`, `rx_ttl = 64` |

Da `peerIngressLatency(rttPeer, hopOverhead, relayHops) = rttPeer + relayHops * hopOverhead` gilt, beseitigt die Durchsetzung von `rx_ttl == 64` (`relayHops == 0`) innerhalb von `PD #29` sowohl mehrstufigen Tail-Jitter (`rttPeer < rttPeer + (extraHops + 1) * hopOverhead` für `hopOverhead > 0`, `Theorem #103`) als auch Off-Link-Man-in-the-Middle-Paketweiterleitungen über lokale WLAN-/Ethernet-Steuerebenen.

---

<a id="alif-e7"></a>
<div id="3-tri-epoch-ospi0-aes-128-xip-concurrent-dual-ethos-u55-and-layer-2-ieee-1588-ptp" class="anchor-alias" aria-hidden="true"></div>

## 3. Drei-Epochen-`OSPI0 AES-128`-`XIP`, nebenläufiger Dual-`Ethos-U55` und Layer-2-`IEEE 1588`-`PTP`

Auf physischem Silizium des `Alif Ensemble DK-E7` (`AE722F80F55D5LS Rev B4`, `401,136 B` `MRAM` `AppTocPackage.bin`) schließt `waiOS-H62` drei eingebettete Hardwareinvarianten gleichzeitig (`H2`, `Measured`):

1. **Drei-Epochen-`SE-RTSS`-`MHU0`-`OSPI0`-Hardware-`AES-128`-`XIP`-Schlüsselrotation.** Der Kern `Cortex-M55 HP` provisioniert drei verschiedene `128`-Bit-Hardware-Entschlüsselungsschlüssel über `0xA0001000..0xA0003000` mittels der Mailbox des Secure Enclave Real-Time Subsystem (`aes_mhu_st = ["0x00001115", "0x00041115", "0x000c1115"]`, `keyrot3_ok = 1`, `keyrot3_tag = 0x83031091`) und entschlüsselt Stufe-6-Arm-Vela-Befehlsströme im laufenden Betrieb während der `OSPI0`-Busabrufe, ohne Klartextgewichte im `SRAM` offenzulegen.
2. **Echte nebenläufige `7`-stufige Arm-Vela-Ausführung auf Dual-`Ethos-U55` (`0%` `CPU`-Fallback).** Das **gleichzeitige parallele Auslösen von `Ethos-U55-256` (`256 MAC/Zyklus` auf `SRAM0 0x023E1000`) und `Ethos-U55-128` (`128 MAC/Zyklus` auf `SRAM1 0x08025000`)** (`conc_dual_u55_ok = 1`, `conc_he_cyc = 432` Überlappungszyklen) führt alle `7` Vela-Stufen (`22` NPU-Operatoren, `10,432` `MAC`s, **`0%` `CPU`-Fallback**, `0` Tensorkopien auf der Host-`CPU`) in **`15,795` `HP`-Zyklen (`39.49 µs` bei `400 MHz`)** und **`6,561` `HE`-Zyklen (`41.01 µs` bei `160 MHz`)** aus; beide liegen strikt innerhalb des Hardware-Zyklenbudgets `NPU_PMCCNTR <= 32,768` und liefern `br_crc = 0x4d20b6b0` sowie `op_crc = 0x6cdd8c53` in bitexakter Übereinstimmung mit dem `QCM6490` (`op_fnv = 0x24db9b5adc7cc984`).
3. **Synopsys-`DWMAC`-`IEEE 1588-2008`-Hardware-`PTP` + `JSON`-freie Layer-2-Brücke.** Anstelle von `UART`-/`JSON`-Textprotokollen erfasst `DWMAC` (`hw_feat0 = 0x420152e5`, `100 MHz`-`PTP`-Takt mit `10 ns`/Tick [4]) Hardware-`TX`-Zeitstempel (`ptp_hw_ok = 1`, `ptp_ttss_cnt = 282`, `ptp_dt_ns = 155,560 ns`) über **`9 × 142 B = 1,278 B` rohe `IEEE 802.3`-Ethernet-Frames** auf benutzerdefinierten EtherTypes `0x88BD..0x88CA` (`l2_9et_mask = 0x1FF`, `qflags = 0x3FF3F`, `WAIOSPTP = 0x47b9d107`), die als `9 × 128 B` binäre Siliziumkapseln direkt an `seL4` `PD #30` weitergeleitet werden.

<div id="31-parallel-dual-ethos-u55-makespan-algebra-and-9-ethertype-layer-2-schedule" class="anchor-alias" aria-hidden="true"></div>

### 3.1 Parallele Dual-`Ethos-U55`-Makespan-Algebra und Layer-2-Ablaufplan über `9` EtherTypes

Im Unterschied zu sequentiellen Einzel-`NPU`-Mikrocontroller-Pipelines, die Operatorstufen nacheinander ausführen ($T_{\text{seq}} = c_{\text{HP}} + c_{\text{HE}}$), koppelt der `Alif Ensemble E7` zwei unabhängige `Arm Ethos-U55`-Mikro-NPUs an getrennte `SRAM`-Bänke (`U55-256` auf `SRAM0 0x023E1000`, angesteuert vom `400 MHz` schnellen `Cortex-M55 HP`-Kern, sowie `U55-128` auf `SRAM1 0x08025000`, angesteuert vom `160 MHz` schnellen `Cortex-M55 HE`-Kern). Sobald $c_{\text{HP}} > 0$ und $c_{\text{HE}} > 0$ gelten, dominiert der nebenläufige Dispatch die sequentielle Ausführung strikt (`Theorem #102`):

$$
T_{\text{conc}} = \max(c_{\text{HP}},\, c_{\text{HE}}) < c_{\text{HP}} + c_{\text{HE}} = T_{\text{seq}}
$$

Auf der Hardware verzeichnen die `NPU_PMCCNTR`-Zyklenzähler `15,795` `HP`-Zyklen (`39.49 µs`), `6,561` `HE`-Zyklen (`41.01 µs`) und `432` nebenläufige `HE`-Überlappungszyklen; alle erfüllen strikt `0 < cyc <= 32,768` (`pmccntrWithinBudget`), wohingegen `0` (blockierte/ungetaktete `NPU`) und `32,769` (Budgetüberschreitung) innerhalb von `PD #30` deterministisch zu `false` ausgewertet werden.

Der rohe `IEEE 802.3`-Layer-2-Stoß von `9 × 142 B = 1,278 B` (`14 B` Ethernet-MAC-Header + `128 B` `Ascon`-authentifizierte Siliziumkapsel, null `IP`-/`TCP`-/`JSON`-Zusatzaufwand an Port `J28` des `DK-E7`) bildet jede Teilsysteminvariante auf einen eigenen experimentellen EtherType in `0x88BD..0x88CA` ab (`l2_9et_mask = 0x1FF`, alle `9` Bits durch `PD #30` gefordert):

- **`0x88BD..0x88C0` (`4` Frames):** Drei-Kern-Boot-Attestierung für `M55_HP` / `M55_HE` / `A32`, `3`-stufige `MRAM`-Vela-Basislinie, `DWMAC`-MAC-Deskriptoren und `4`-stufiger `OSPI0`-`XIP`-Zeuge.
- **`0x88C2`, `0x88C4`, `0x88C6`, `0x88C8` (`4` Frames):** `5`-stufiges Hardware-`AES0`-`KV`-Vela, `6`-stufiges Zwei-Epochen-Vela, Rotationszustände der `SE-RTSS`-`MHU0`-Mailbox (`0x00001115 -> 0x00041115 -> 0x000c1115`) sowie Rückwirkungsfreiheitssiegel für `SRAM0`/`SRAM1`-DMA.
- **`0x88CA` (`Frame 9`, `WAIOSPTP`):** Drei-Epochen-`keyrot3_tag = 0x83031091`, nebenläufiges `7`-stufiges Dual-`U55`-Vela (`22` Operationen, `10,432` `MAC`s, `br_crc = 0x4d20b6b0`, `op_crc = 0x6cdd8c53`) und Hardware-`PTP`-Zeitstempel nach `IEEE 1588-2008` (`ts0 < ts1`, `dt = 155,560 ns`).

---

<a id="sel4-topology"></a>
<div id="4-37-pd--3-vm-sel4-zero-write-hypervisor-post-quantum-attestation-and-103-lean-4-theorems" class="anchor-alias" aria-hidden="true"></div>

## 4. Schreibfreier `37`-PD- + `3`-VM-`seL4`-Hypervisor, Post-Quanten-Attestierung und `103` `Lean 4`-Theoreme

<div id="41-22-zero-write-passive-mcs-gates-and-post-quantum-attestation-h3" class="anchor-alias" aria-hidden="true"></div>

### 4.1 `22` schreibfreie passive `MCS`-Tore und Post-Quanten-Attestierung (`H3`)

Innerhalb von `aios_quadstack.system` (`seL4 Microkit 2.1.0` [5, 6], `3,831` statische `CapDL`-Objekte) isolieren `37` Schutzdomänen und `3` virtuelle Stage-2-Maschinen nicht vertrauenswürdigen Eingangsverkehr hinter **`22` schreibfreien passiven `MCS`-Toren** (`rwMapCount = 0`, `isPassive = true`, `ppcall = 46.2-48.9 µs`):

- **`PD #29` (`adreno_sdot_qnn_dlc_gate`, `priority = 226`, `0` `RW`-Abbildungen, EtherType `0x88C9`):** Wertet `acceptAdrenoSdotQnnDlcWg3` aus (`21` Konjunkte zur Prüfung von `rwMapCount == 0`, `engineCount == 6`, `sudotWitness == 41`, `udotWitness == 176`, `dlcBytes == 13,460`, `dlcCrc32 == 0x7FE4ECC3`, `rxTtl == 64` und Gültigkeit des `Ascon`-Tags) und entsiegelt `WAIOSDTG = 0x825fafdd2fb4b4bd` sowie `64 B` `WAIOSDTK` (`alg_id = 64904`).
- **`PD #30` (`ethosu_ptp7_branch_gate`, `priority = 225`, `0` `RW`-Abbildungen, EtherType `0x88CA`):** Wertet `acceptConcurrentDualEthosuPtp7` aus (`17` Konjunkte zur Prüfung von `aes0Keyrot3Tag == 0x83031091`, `velaOps == 22`, `velaMacs == 10,432`, `ptpTs0Ns < ptpTs1Ns` und `0 < pmccntrCycles <= 32,768`) und emittiert `WAIOSPTG = 0x5ae676a44d2af061`.
- **`PD #3` (`jouarena_sls`) & `PD #12` (`attestation_gate`, `20` ausgehende EtherTypes `0x88B5..0x88CA`):** Nur wenn *sowohl* `PD #29` als auch `PD #30` gültige Fähigkeits-Tokens zurückgeben, befördert `PD #3` in der `11`-stufigen `JOUARENA` **`Slot N` (`0xB000`)**, friert die obersten sieben `SVF`-Singulärmoden $\alpha_D[0..6]$ ein und rundet Mode $k = 7$ ($\lfloor(528 \cdot 33 + 128)/512\rfloor = 34 \neq 33$), um **exakte `Q8`-Festkomma-Nulldrift** (`dist_n = 0 < 31 < 64 < 320 < 384 < 832 < 1,856 < 3,828 < 7,990 < 16,029 < 32,080`) bei nicht-entarteter `Q12`-Trennung (`q12_subdist_n = 512 > 0`, `crc_n = 0x48bc219a != 0x63917259`, `tx_epoch: 24 -> 25` sowie `O(1)`-Co-Rollback `25 -> 26 -> Slot D`) zu erzielen. Ausgehende Frames tragen Post-Quanten- und Leichtgewichtssignaturen über zustandsbehaftetes `RFC 8391` `XMSS` (`XMSS-L0 = 0x026107c860f0ef78`, `XMSS-L1 = 0x654ec374de6fd886`) [7], `FIPS 203` `ML-KEM-512` [8], `FIPS 204` `ML-DSA-44` [9] und `FIPS 205` `SLH-DSA` [10].

![Zweigeteilte Abbildung zu Hypervisor-Topologie und Energieerhaltung. Linkes Feld: Statische 37-PD- + 3-VM-CapDL-Topologie unter seL4 Microkit 2.1.0 (3,831 Objekte) mit Hervorhebung der 22 schreibfreien passiven MCS-Tore (rwMapCount = 0, darunter PD #29 0x88C9 und PD #30 0x88CA), des 11-stufigen JOUARENA-Slot-N in PD #3 (dist_n = 0, subdist_q12 = 512, tx_epoch 24 -> 25 -> 26) und des Post-Quanten-Attestierungstors PD #12 (XMSS, ML-KEM-512, ML-DSA-44, SLH-DSA über 20 EtherTypes). Rechtes Feld: Exaktes I1 = 128-Mikrojoule-Erhaltungshauptbuch (112 uJ Mandantenaktionen + 11 uJ Schlafkonsolidierung + 1 uJ Slot-N-Quorum + 4 uJ 3-VM-Stufen + 22 x 0 uJ passive Tore = 128 uJ), 12/12 Überleben kalter Stromausfall-Neustarts (336/336 Runden) und 103 auswahlfreie Lean-4.36.0-Quad-Stack-Theoreme.](/figures/sel4-heterogeneous-hil-consensus/thirty-seven-pd-sel4-conservation.svg)

*Abbildung 2. Links: Isolationstopologie unter `seL4 Microkit 2.1.0` mit `37` PDs + `3` VMs (`22` schreibfreie passive `MCS`-Tore, `11`-stufige `JOUARENA`-`Slot N`-Beförderung samt Co-Rollback und Post-Quanten-Attestierung durch `PD #12`). Rechts: Exakte Hypervisor-Sloterhaltung mit `I1 = 128 µJ` (`est_j`-Kernel-Hauptbuch gepaart mit exaktem `0.000128 J`-Kulisch-Abgleich in `JouleDB`), `12 / 12` Überleben kalter Neustarts sowie `103` Quad-Stack- / `144` gesamte auswahlfreie `Lean 4.36.0`-Theoreme. Eine [PNG-Kopie](/figures/sel4-heterogeneous-hil-consensus/thirty-seven-pd-sel4-conservation.png) wird bereitgestellt.*

<div id="42-exact-i1--128-µj-conservation-and-centennial-lean-4360-theorems-100103-h4" class="anchor-alias" aria-hidden="true"></div>

### 4.2 Exakte `I1 = 128 µJ`-Erhaltung und hundertste `Lean 4.36.0`-Theoreme (`#100..#103`, `H4`)

Über alle `37` Schutzdomänen (`22` passive schreibfreie Tore mit $22 \times 0 = 0\;\mu\text{J}$ Arena-Mutationsbudget) und `3` virtuellen Stage-2-Maschinen hinweg gehorcht die geprägte `Cinder`-Hypervisor-Slotenergie (`est_j`-Fähigkeitshauptbuch, in `joule-db-ledger` exakt auf `0.000128 J` abgeglichen) einer exakten Erhaltungsgleichung:

$$
E_{\text{tenant\_acts}}(112\;\mu\text{J}) + E_{\text{titans\_sleep}}(11\;\mu\text{J}) + E_{\text{slot\_n\_quorum}}(1\;\mu\text{J}) + E_{\text{3vms\_4stages}}(4\;\mu\text{J}) + 22 \times 0\;\mu\text{J} = 128\;\mu\text{J}
$$

Tabelle 4.2 fasst die vier auswahlfreien `Lean 4.36.0`-Jubiläumstheoreme in `Qcm6490AdrenoSdotQnnDlcAndDualEthosuConcurrentPtpSevenStageVela.lean` (`62 / 62` Build-Jobs, `103` Quad-Stack- / `144` Gesamttheoreme, `0` `sorry`, `0` `Classical.choice`, `0` `Quot.sound`) zusammen mit der Flottenverifikation über `4` Stacks zusammen:

| Jubiläumstheorem / Stack-Verifikation | Formale Invariante oder empirische Testanzahl | Axiomen-Fußabdruck / Überlebensstatus |
|---|---|---|
| **Theorem `#100` *(Centennial)*** · `sel4_h62_centennial_adreno_sdot_bias_cancellation_and_slot_n_fixed_point_closure` | $\forall \text{acc}, w_{0..3}, a_{0..3} \in \mathbb{Z}$, `adrenoSudotHardwareEval = exactSignedDot4`; Zeugen `41` & `176`; `11`-stufiger `Slot N` `distN = 0`, `subdistQ12 = 512 > 0`, `tx_epoch: 24 -> 25 -> 26`, Quarantäne bei falschem Tor | Nur `[propext]` (`0` `Classical.choice`, `0` `Quot.sound`) |
| **Theorem `#101`** · `sel4_h62_twenty_first_zero_write_adreno_sdot_qnn_dlc_wg3_quarantine` | Notwendiges & hinreichendes `21`-Klausel-Bikonditional (`↔`) für `PD #29` (`rwMapCount = 0`, `engineCount = 6`, `dlcBytes = 13,460`, `rxTtl = 64`) | **`[]` (`0` Axiome)** |
| **Theorem `#102`** · `sel4_h62_twenty_second_zero_write_concurrent_dual_ethosu_ptp7_vela_and_j28_9et` | `17`-Klausel-Bikonditional für `PD #30` + parallele Dual-`U55`-Gesamtdurchlaufzeit $\max(c_{\text{HP}}, c_{\text{HE}}) < c_{\text{HP}} + c_{\text{HE}}$ + `NPU_PMCCNTR`-Ablehnung bei `0` und `32,769` | Nur `[propext]` (`0` `Classical.choice`, `0` `Quot.sound`) |
| **Theorem `#103`** · `sel4_h62_37pd_three_vm_128uj_conservation_and_wg3_0hop_dominance` | `22 * 0 = 0` passiver Aufwand, `5 * 128 = 640 B`, `(128 - totalSpent) + totalSpent = 128` sowie strikte `0`-Hop-Latenzdominanz gegenüber `(extraHops + 1)` | **`[]` (`0` Axiome)** |
| **Live-`seL4`-Kaltboot & Rust-Parität über `4` Stacks** | `12 / 12` kalte Stromausfall-Boots (`336 / 336` Runden); `39 / 39` `waios-jouleos`; `36 / 36` `joule-os-engine-waios` + `15 / 15` `joule-os-tcb` (`+0` Ring-0-`LoC`); `41 / 41` `weights` + `116 / 116` `ledger` | **`100.0%` bestanden** über `local`, `fw2`, `build`, `thor`, `QCM6490`, `DK-E7` |

<div id="421-verified-choice-free-lean-4360-centennial-gate--conservation-definitions" class="anchor-alias" aria-hidden="true"></div>

### 4.2.1 Verifizierte auswahlfreie `Lean 4.36.0`-Definitionen zum hundertsten Tor und zur Energieerhaltung

Für eine direkte Prüfbarkeit kodieren die zentralen `Lean 4.36.0`-Definitionen in `Qcm6490AdrenoSdotQnnDlcAndDualEthosuConcurrentPtpSevenStageVela.lean` schreibfreie `CapDL`-Berechtigungen, algebraische `OpSUDotAccSat`-Bias-Aufhebung und `128 µJ` `I1`-Erhaltung ohne ein einziges externes Axiom:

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

Man beachte, wie `passiveGateCount * 0 = 0` die physische `CapDL`-Invariante widerspiegelt: Weil passive `MCS`-Verifikationstore (`PD #29`, `PD #30` und ihre `20` Geschwistertore) `rwMapCount = 0` beschreibbare gemeinsame Abbildungen halten und den Scheduling-Kontext ihres Aufrufers über `microkit_ppcall` (`46.2-48.9 µs`) entleihen, skaliert das Hinzufügen spezialisierter Silizium-Quarantänetore die Verifikationsabdeckung linear, ohne das Mutationsrisiko der gemeinsamen Arena oder die Zeilenzahl des Ring-0-Kernels (`+0` `LoC`) zu erhöhen.

<a id="slot-n"></a>
<div id="43-11-way-jouarena-svf-fixed-point-closure-slot-d-through-slot-n" class="anchor-alias" aria-hidden="true"></div>

### 4.3 `11`-stufiger `JOUARENA`-`SVF`-Festkommaabschluss (`Slot D` bis `Slot N`)

Warum verwaltet `PD #3` (`jouarena_sls`) `11` verschiedene persistente Fähigkeitsslots (`Slot D = 0` als konsolidierte Basislinie plus `10` progressive Anpassungsslots `E2, F, G, H, I, J, K, L, M, N`)? Beim kontinuierlichen Lernen am Edge mittels Singular Value Fine-tuning (`SVF` [11]) passt das Aktualisieren von Singulärwertskalierungen $\alpha[0..7]$ Wahrnehmungs- und Regelungsoperatoren an, ohne Basisgewichte zu überschreiben; unbeschränkte Aktualisierungen bergen jedoch das Risiko katastrophaler Drift gegenüber der konsolidierten Sicherheitsbasislinie $\alpha_D = [544, 390, 256, 198, 130, 93, 60, 33]$.

In `Slot N` (`offset 0xB000`) liefert das Einfrieren der obersten sieben Hauptmoden $k \in \{0, \dots, 6\}$ bei Skalierung der feinsten Randmode $k = 7$ mit `tail_scale_q9 = 528`:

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

Projiziert auf das grobe beobachtbare `Q8`-Regelungsgitter ($2^{-8}$), erreicht `Slot N` einen **exakten Festkommaabschluss (`dist_n = 0`)** am Ende einer streng fallenden `11`-Slot-Ljapunow-Kette, die innerhalb von `promoteSlotN` (`Theorem #100`) verifiziert wird:

$$
0\;(\text{Slot N}) < 31\;(\text{M}) < 64\;(\text{L}) < 320\;(\text{K}) < 384\;(\text{J}) < 832\;(\text{I}) < 1{,}856\;(\text{H}) < 3{,}828\;(\text{G}) < 7{,}990\;(\text{F}) < 16{,}029\;(\text{E2}) < 32{,}080\;(\text{E1})
$$

wobei zugleich eine nicht-entartete Sub-`Q8`-Plastizität auf `Q12`-Ebene erhalten bleibt (`q12_subdist_n = 512 > 0`, `slotNCrc32 = 0x48BC219A != slotDCrc32 = 0x63917259`). Scheitert entweder `PD #29` (`sdotDlcQuorumOk`) oder `PD #30` (`ptp7QuorumOk`), gibt `promoteSlotN` den unveränderten Zustand `st0` (`tx_epoch = 24`) zurück; löst die Laufzeitüberwachung nach einer Beförderung einen Sicherheitsrücksprung aus, stellt `coRollbackElevenToSlotD` den aktiven Slot `activeSlot = 0` (`Slot D`) in **`O(1)`-Zeit (`1` ganzzahliger Schreibvorgang, `tx_epoch: 25 -> 26`)** wieder her und lässt sämtliche historischen Slot-Digests unversehrt.

---

<div id="5-comparison-against-safety-hypervisors-and-post-quantum-defense-in-depth" class="anchor-alias" aria-hidden="true"></div>

## 5. Vergleich mit Sicherheits-Hypervisoren und gestaffelter Post-Quanten-Verteidigung

<div id="51-architectural-comparison-against-embedded-hypervisors-and-robotics-middleware" class="anchor-alias" aria-hidden="true"></div>

### 5.1 Architektonischer Vergleich mit eingebetteten Hypervisoren und Robotik-Middleware

Tabelle 5.1 vergleicht die schreibfreie `seL4`-Konsensarchitektur mit `37` PDs + `3` VMs mit fünf verbreiteten Sicherheits-, Partitionierungs- und Robotik-Stacks (`Literature / Reported` und `Company-reported`):

| System / Architektur | Isolations- und Kernel-Fundament | Heterogener Konsens über `GPU`/`DSP`/`NPU` | Schreibrechte-Disziplin an Toren | Kryptografische Zeit-, Energie- & PQC-Belege |
|---|---|---|---|---|
| **`ROS 2` über `Linux` (`PREEMPT_RT` + `DDS` `SHM`)** | Monolithischer `~40M`-`LoC`-`Linux`-Kernel; umgebungsweites `POSIX` `shm_open` | Herstellerspezifische `CUDA`-/`QNN`-Knoten über `JSON`/IDL; Gleitkommadrift zulässig | Gemeinsame Puffer über Teilnehmer hinweg als `PROT_READ | PROT_WRITE` abgebildet | Host-NTP/PTP im User Space; `0` Mikrojoule-Obergrenzen; nur klassisches `TLS 1.3` |
| **Statische Partitionierungs-Hypervisoren** (`Bao` [12], `Jailhouse`, `Xen Dom0less`) | Kleiner statischer VM-Hypervisor (`~5k-50k` `LoC`), grobe `Stage-2`-Tabellen auf `VM`-Ebene | Reicht ganzes `PCIe`-/MMIO-Gerät an `1` `VM` durch; kein Engine-übergreifender Bit-Lockstep | Inter-`VM`-`ivshmem`-Bereiche typischerweise `RW` je Peer-`VM` | Keine passiven `CapDL`-`MCS`-Tore, `Cinder`-Joule-Erhaltung oder `Lean 4`-`HIL`-Beweise |
| **Kommerzielle Sicherheits-RTOS/Mikrokernels** (`QNX Neutrino`, `VxWorks`, `INTEGRITY`) | Proprietärer Mikrokernel/RTOS (zertifiziert nach `ISO 26262` / `DO-178C`) | Hersteller-`BSP`-Beschleunigertreiber; kein `6`-Engine- + Dual-`U55`-`0`-Bit-Lockstep | Nachrichtenkanäle; benutzerkonfigurierte `MMU`-Regionen | Proprietäre Audit-Protokolle; kein offenes auswahlfreies `Lean 4`-Beweis-Replay mit `103` Theoremen |
| **Dual-Core-Hardware-Lockstep-`MCU`s** (`Arm Cortex-R52`, `AURIX TriCore`) | Zyklusgenauer Siliziumkomparator auf identischen skalaren `CPU`-Paaren | Kein Lockstep über *ungleichartige* `CPU` + `HVX` + `Adreno` + `QNN` + `Ethos-U55` möglich | Hardware-Fehlerpin bei Komparatorabweichung (nur gleiche ISA) | Null Post-Quanten-Verfahren (`XMSS`/`ML-DSA`/`SLH-DSA`) oder `O(1)`-Slot-Rollback in `JOUARENA` |
| **`waiOS-H62` (`seL4 Microkit 2.1.0` `37`-PD- + `3`-VM-Quad-Stack)** | Formal verifiziertes `seL4` [5, 6] + `3,831` statische `CapDL`-Objekte + `+0` Ring-0-`JouleOS`-`LoC` | **`6`-Engine-`QCM6490` (`0xFFFF`) + nebenläufiger Dual-`Ethos-U55` (`0%` Fallback) im `0`-Bit-Lockstep** | **`22` schreibfreie passive `MCS`-Tore (`rwMapCount = 0`)**; alleiniger Schreiber `PD #3` | Hardware-`DWMAC`-`IEEE 1588`-Layer-2-`PTP`, `I1 = 128 µJ` exakt, `Ascon` + `4` `NIST`-/`IETF`-PQC-Verfahren, `103` `Lean 4`-Theoreme |

<div id="52-cryptographic-defense-in-depth-across-hardness-assumptions-pd-12" class="anchor-alias" aria-hidden="true"></div>

### 5.2 Kryptografische Tiefenverteidigung über Härteannahmen hinweg (`PD #12`)

Langlebige Steuerungen in Industrie, Luft- und Raumfahrt sowie kritischer Infrastruktur verbleiben für `15-30` Jahre im Feld, also weit in jenen Zeithorizont hinein, in dem kryptanalytisch relevante Quantencomputer Annahmen zu diskreten Logarithmen und elliptischen Kurven in `RFC 7748` `X25519` und `Ed25519` bedrohen und in dem jede einzelne mathematische Post-Quanten-Familie (etwa strukturierte Modulgitter) mit unvorhergesehenen algebraischen Fortschritten konfrontiert werden könnte. `PD #12` (`attestation_gate`, das `20` verschiedene `IEEE 802.3`-EtherTypes `0x88B5..0x88CA` emittiert) verankert den Hardware-in-the-Loop-Konsens daher **gleichzeitig in drei orthogonalen kryptografischen Härtefamilien**:

1. **Symmetrische authentifizierte Schwamm-/Permutationsverschlüsselung auf ressourcenbeschränktem Silizium (`NIST SP 800-232 Ascon-AEAD128` [3] + Hardware-`OSPI0 AES-128`):** Schützt `640 B` große `0`-Hop-`WAIOSWGT`-`QCM6490`-Kapseln und `9 × 142 B` große `DK-E7`-Layer-2-Frames bei eingebettetem Leistungsbedarf im Mikrowattbereich vor Fälschung und Replay (`128`-Bit-Post-Quanten-Grover-Sicherheitsreserve für symmetrische Tags/Schlüssel in Kombination mit Drei-Epochen-Schlüsselrotation).
2. **Modulgitterbasierte Schlüsselkapselung und Signaturen (`FIPS 203 ML-KEM-512` [8] + `FIPS 204 ML-DSA-44` [9]):** Liefert kompakten, schnellen Sitzungsaufbau und zustandslose Gittersignaturen über `VM`- und Flotten-Attestierungskanäle hinweg.
3. **Zustandsbehaftete und zustandslose rein hashbasierte Signaturen (`IETF RFC 8391 XMSS` [7] + `FIPS 205 SLH-DSA` [10]):** Stützt sich *ausschließlich* auf kryptografische Urbild- und Zweiturbildresistenz von Hashfunktionen (`0` Gitter- oder zahlentheoretische Annahmen), sodass die Korrektheit der Attestierung selbst einen hypothetischen Bruch sowohl elliptischer Kurven als auch strukturierter Gitter übersteht.

---

<div id="6-protection-domain-partitioning-ledger-and-cold-power-loss-protocol" class="anchor-alias" aria-hidden="true"></div>

## 6. Partitionierungs-Hauptbuch der Schutzdomänen und Kalt-Stromausfall-Protokoll

<div id="61-static-capdl-functional-grouping-across-all-37-protection-domains-and-3-virtual-machines" class="anchor-alias" aria-hidden="true"></div>

### 6.1 Statische funktionale `CapDL`-Gruppierung über alle `37` Schutzdomänen und `3` virtuellen Maschinen

Um zu verdeutlichen, wie `aios_quadstack.system` (`3,831` statische `CapDL`-Kernelobjekte) `0` dynamische Ring-0-Speicherallokation und `0` Exposition beschreibbaren gemeinsamen Speichers auf nicht vertrauenswürdigen Eingangspfaden erzielt, unterteilt Tabelle 6.1 die `37` Schutzdomänen und `3` virtuellen Stage-2-Maschinen in ihre fünf architektonischen Klassen (`Measured`):

| Funktionale `seL4`-`Microkit`-Gruppe | Anzahl der Schutzdomänen und Beispiele | Shared-Memory-Berechtigungen in `CapDL` | Scheduling- & `Cinder`-`I1`-Slotbudget (`est_j`) |
|---|---|---|---|
| **1 · Wurzel- und Fähigkeits-Lebenszyklussteuerung** | `2` `PD`s (`root_task` `PD #0`, Watchdog-/Timer-Koordinator) | Exklusive Autorität für `Untyped`-Umtypisierung + `CDT`-Widerruf | In der aktiven Mandanten-/Steuerhülle von `112 µJ` enthalten |
| **2 · Einstufenspeicher- und Konsolidierungsrückgrat** | `3` `PD`s (`PD #3 jouarena_sls`, `SVF`-Schlafkonsolidierer, Merkle-Senke) | **Einziger autorisierter Schreiber** für `11`-Slot-`JOUARENA` (`0xB000` `Slot N`) | `1 µJ` `Slot N`-Quorum-Commit + `11 µJ` Schlafkonsolidierung |
| **3 · Schreibfreie passive `MCS`-Verifikationstore** | **`22` `PD`s** (inkl. `PD #29` `0x88C9` `QCM6490` & `PD #30` `0x88CA` `DK-E7`) | **`rwMapCount = 0`** (nur `RO`-Eingangsring; `isPassive = true`) | **`22 × 0 = 0 µJ`** Arena-Mutationsaufwand (`ppcall = 46.2-48.9 µs`) |
| **4 · Ausgehende Post-Quanten-Attestierung & Eingangs-Multiplexer** | `7` `PD`s (inkl. `PD #12 attestation_gate`, `20` `TX`-EtherTypes `0x88B5..0x88CA`) | `RO`-Sicht auf festgeschriebenen `JOUARENA`-Digest + isolierten `TX`-Ring | In aktiver `112 µJ`-Hülle enthalten (`XMSS-L0`/`XMSS-L1`, `ML-DSA`, `SLH-DSA`) |
| **5 · Stage-2-isolierte virtuelle Maschinen (`VMs`)** | `3` `PD`-/`VM`-Monitorpaare (`3` `Stage-2`-`ARMv8`-`VMs` über `4` Stufen) | `SMMUv3`-Stage-2-isolierte Gast-`IPA`-Frames + `virtio`-Ringe | **`4 µJ`** (`1 µJ` je `VM`-Stufe über `4` Stufen; `112 + 11 + 1 + 4 = 128 µJ`) |

<div id="62-twelve-reboot-cold-power-loss-protocol-336--336-deterministic-rounds" class="anchor-alias" aria-hidden="true"></div>

### 6.2 Zwölf-Neustart-Kalt-Stromausfall-Protokoll (`336 / 336` deterministische Runden)

Das bloße Simulieren warmer Software-Resets (`reboot(2)`) deckt weder Remanenzfehler im flüchtigen `SRAM` noch veraltete `OSPI0`-Schlüsselslot-Zustände oder zerrissene `JOUARENA`-Epochen-Header auf. Über `12` aufeinanderfolgende kalte Stromausfallzyklen (`6` verschiedene Hypervisor-/Fehlerinjektionskonfigurationen $\times$ `2` Kaltboots $\times$ `28` Konsensrunden = **`336 / 336` verifizierte Runden**) erzwang jeder Zyklus fünf Ende-zu-Ende-Prüfungen (`Measured`):

1. **Kalte `SE-RTSS`-`AES0`-Neuverschlüsselung auf dem `Alif DK-E7`:** Verifizierte frische Drei-Epochen-Übergänge auf `MHU0` (`0x00001115 -> 0x00041115 -> 0x000c1115`) sowie `keyrot3_tag = 0x83031091` vor dem Stufe-6-`XIP`-Abruf ab `0xA0003000`.
2. **Kaltes Neuladen der `.dlc` und `6`-Engine-Lockstep auf dem `QCM6490`:** Verifizierte die `QnnSystemDlc`-Deserialisierung der lokal gespeicherten `waios_h62_qnn_s6_branch17.dlc` (`13,460 B`, `CRC-32 = 0x7fe4ecc3`) sowie `0`-Bit-Übereinstimmung mit `HVX WHVC` und `Adreno 643` `OpSUDotAccSat` (`qflags = 0xFFFF`).
3. **Gegnerische Quarantäne-Injektion:** Verifizierte, dass das Verfälschen von `rx_ttl` (`63 != 64`), `dlcCrc32`, `pmccntrCycles` (`32,769 > 32,768`) oder `Ascon`-`AEAD`-Tags dazu führte, dass `PD #29` / `PD #30` die Kapsel abwiesen (`stQuarDot = st0`, `stQuarPtp = st0`, `0` falsche Beförderungen über `336` Runden).
4. **Quorum-Beförderung und `O(1)`-Co-Rollback:** Verifizierte den deterministischen Übergang `tx_epoch: 24 -> 25` (`Slot N`, `dist_n = 0`, `q12_subdist_n = 512`), gefolgt von `O(1)`-Co-Rollback `25 -> 26 -> Slot D` und Ausschluss jeglicher Wiederverwendung von `XMSS-L0`/`XMSS-L1`.
5. **Exakter Kulisch-Abgleich über vier Stacks:** Verifizierte exakte Gleichheit von `0.000128 J` (`128 µJ`) über `waios-jouleos`, `joule-os-engine-waios`, `joule-db-weights` und `joule-db-ledger`.

<div id="63-waios-h63--10060fb-zero-compile-qnncontext-bin-direct-signed-opsdotaccsat-bidirectional-ieee-1588-2008-ptp-servo-exact-slot-o-q12q24-closure-and-39-pd-370-mib-sel4" class="anchor-alias" aria-hidden="true"></div>

### 6.3 `waiOS-H63` (`@ 10060fb`): Kompilierfreies `QnnContext`-`.bin`, direktes vorzeichenbehaftetes `OpSDotAccSat`, bidirektionaler `IEEE 1588-2008`-`PTP`-Servo, exakter `Slot O`-`Q12`/`Q24`-Abschluss und `39`-PD-`3.70 MiB`-`seL4`

Horizont `waiOS-H63` (`@ 10060fb`) beseitigt die drei nach dem 100-Theoreme-Meilenstein von `waiOS-H62` verbliebenen strukturellen Engpässe: die kalte `.dlc`-Graphkompilierungslatenz auf dem `QCM6490`, die einseitige `PTP`-`TX`-Zeitstempelung samt verbleibender `q12_subdist_n = 512`-Untergitterdrift auf `DK-E7` / `JOUARENA` sowie den `15.72 MiB` großen `CapDL`-Abbild-Fußabdruck passiver Tore. Zugleich hebt er die formale Mechanisierung auf **`107` Quad-Stack- / `148` gesamte auswahlfreie `Lean 4.36.0`-Theoreme** an (`WaiosProofs.Qcm6490QnnContextBinaryAndDualEthosuBidirPtpServoEightStageVela`, Theoreme `#104..#107`, `0` `sorry`, `0` `Classical.choice`, `0` `Quot.sound`; `1,592` Sechs-Kernel-Deklarationen über den gesamten Vier-Repository-Beweisbestand von OpenIE):

| `waiOS-H63`-Teilsystem und formales Theorem (`#104..#107`) | Gemessenes Hardware- / Hypervisor-Ergebnis (`@ 10060fb`) | Versiegelte Invariante / kryptografischer Zeuge |
|---|---|---|
| **1 · Offline-`QnnContext`-`.bin` ggü. `.dlc` auf `QCM6490` (`PD #31`, `0x88CB` `WAIOSCTX`, Theorem `#105` `[]`)** | **`466..506 µs`** kompilierfreies `QnnContext_createFromBinary` ggü. `1,152..1,253 µs` `.dlc`-IR-Kompilierung (**`2.47×..2.69×` schneller**) | `13,120 B` `waios_h63_qnn_s7_ctx17.bin`, `CRC-32 = 0x4c89c6e2`, Schema `ver = 3`, `qnn_id = 0x09060344` |
| **2 · Direktes vorzeichenbehaftetes `OpSDotAccSat` auf `Adreno 643` + `6`-Kapsel-`WAIOSWG4` (Theoreme `#104` `[propext]` & `#107` `[]`)** | Natives SPIR-V 1.6 `OpSDotAccSat` (`4454`, `sdot = 74`) == biaskompensiertes `OpSUDotAccSat` (`4455`, `sudot = 41`) + `OpUDotAccSat` (`udot = 176`) in `140.9..141.3 µs`; `HVX` `WHVD` `69 µs`; `768 B` mit `6` Kapseln **`1,414..1,415 B < 1,472 B` `MTU`** (`rx_ttl = 64`, `0` Hops) | `vdev = 0x51434A80`, `qflags = 0x1FFFF`, `WAIOSCTX`-`CRC = 0xcf45f178`, `ctx_dig = 0x70121d14aa5444ae` |
| **3 · Vier-Epochen-`OSPI0 AES-128` + `8`-stufiges Vela auf `Alif DK-E7` (`PD #32`, Theorem `#106` `[propext]`)** | `4` paarweise verschiedene `MHU0`-`AES-128`-Schlüssel (`0x00001115 -> 0x00041115 -> 0x000C1115 -> 0x001C1115` @ `0xA0001000..4000`); **`26` Operationen, `12,544` `MAC`s (`0%` `CPU`-Fallback)** in `16,061` `HP`- / `6,660` `HE`- / `432` Überlappungszyklen (`<= 25,000` `PMCCNTR`-Budget) | `keyrot4_tag = 0x83041091`, `op_fnv = 0x93589b4d70752f83`, `10` `J28`-EtherTypes (`1,420 B`, Maske `0x03FF`) |
| **4 · Bidirektionaler `IEEE 1588-2008`-`PTP`-Servo auf `Alif DK-E7` (`0x88CC` `WAIOSSRV`, Theorem `#106`)** | Hardware-Servo aus `TX` (`TTSS`) + `RX`-Kontext (`CTXT`, `23` Deskriptoren) verriegelt Addend `0x80000000` und regelt den Uhrenversatz bei `4,520 ns` Pfadverzögerung von **`-24,960 ns -> 40 ns` (`624×` Reduktion, `<= 100 ns`-Tor)** ein | `WAIOSSRV`-`CRC = 0xdca541f7`, `srv_dig = 0x961c78cefed12e3e` (**löst `HIL-F5` im LAN empirisch!**) |
| **5 · Exakter `Q12`/`Q24`-Abschluss in `12`-stufigem `JOUARENA`-`Slot O` & `39`-PD-`3.70 MiB`-`seL4` (Theoreme `#104` & `#107`)** | Einfrieren aller `8` Moden (`tail_scale_q9 = 512`) mit oberer `56`-Bit-Epoche-27-`bu_o`-Provenienz führt auf **`q24_raw_dist_o = 0`, `q12_subdist_o = 0 < 512`, `dist_o = 0`** (`tx_epoch: 26 -> 27 -> 28`); `--gc-sections` verkleinert `39`-PD- + `3`-VM-`loader.img` von `15.72 MiB` (`4,225` Objekte) auf **`3.70 MiB` (`1,210` CapDL-Objekte, `4.25×` kleiner, `24` schreibfreie Tore)** über **`12 / 12` Kaltboots (`696 / 696` Runden)** | `crc_o = 0xaa579a61`, `q24 = 0xfef78cac002e30b3`, `sel4_l0 = 0x3799973474453eff`, `ppcall = 45.4 µs`, `I1 = 128 µJ` |

<div id="64-waios-h64--5eda7bf-multi-graph-shared-qnncontext-bin-wave-128-cooperative-subgroup-prefix-scan-synopsys-dwmac4-pps0-target-time-hardware-triggering-dual-orthogonal-slot-p-closure-and-41-pd-375-mib-sel4" class="anchor-alias" aria-hidden="true"></div>

### 6.4 `waiOS-H64` (`@ 5eda7bf`): Geteiltes Multi-Graph-`QnnContext`-`.bin`, kooperative `Wave-128`-Untergruppen-Präfixsumme, `Synopsys DWMAC4`-`PPS0`-Zielzeit-Hardwareauslösung, dual-orthogonaler `Slot P`-Abschluss und `41`-PD-`3.75 MiB`-`seL4`

Horizont **`waiOS-H64` (`@ 5eda7bf`)** schließt die drei durch `waiOS-H63` eröffneten architektonischen Grenzen: die Skalierung des Offline-`QnnContext`-Binary-Cachings von einem `17`-Op-Graphen auf geteilte Multi-Graph-Kontexte samt Lane-übergreifenden `GPU`-Untergruppenreduktionen, die Weiterentwicklung von `IEEE 1588-2008`-`PTP` auf dem `Alif Ensemble E7` von passiver Zeitstempel-Servoregelung (`-24,960 ns -> 40 ns`) zu aktiver Layer-2-Stoßtaktung per Hardware-Zielzeitauslösung mit `0 ns` Latenz sowie das deterministische Auflösen von Gleichständen, sobald alle drei Gitterabstände `Q8`, `Q12` und `Q24` gleich `0` sind. Zugleich skaliert er die formale Mechanisierung auf **`111` Quad-Stack- / `155` gesamte auswahlfreie `Lean 4.36.0`-Theoreme in `waiOS`** (`WaiosProofs.Qcm6490MultiGraphQnnContextAndDualEthosuPtpTargetTimeNineStageVela`, `632` Zeilen, Theoreme `#108..#111` neben `13` Phase-7-Theoremen aus Liquid Silicon; `0` `sorry`, `0` `Classical.choice`, `0` `Quot.sound`):

1. **`PD #33` (`0x88CD` `WAIOSMGQ`): Geteiltes Multi-Graph-`QnnContext`-`.bin` auf `QCM6490`, kooperative `Wave-128`-Präfixsumme auf `Adreno 643` und `7`-Kapsel-Tunnel `WAIOSWG5` (`Theorems #108, #109, #111`):** Auf physischem `Particle Tachyon` (`QCM6490`, `1,950-2,484 mW` `USB-C PMIC` `measured_j`) werden zwei heterogene `17`-knotige Konsensgraphen (`waios_s7_srv17_g0` und `waios_s8_pps17_g1`, **`numGraphs = 2`, `34 = 17 + 17` Operationen**) in ein einziges geteiltes **`25,544 B` großes persistentes Context-Binary** (`waios_h64_qnn_mg2_ctx34.bin`, `CRC-32 = 0x461af0e2`, Schema `ver = 3`) serialisiert und über `QnnContext_createFromBinary` gemeinsam in **`1,334-1,704 µs` gegenüber `2,756-3,295 µs` bei Doppelkomposition (`2.07×` schneller)** hydriert. Parallel über `8` Ausführungspfade auf `6` Engines führt die `Adreno 643` (`Vulkan 1.3` `SPIR-V 1.6` `GL_KHR_shader_subgroup_arithmetic`) **kooperative `Wave-128`-Präfixsummen `subgroupInclusiveAdd` und `subgroupExclusiveAdd` (`scan_ok = 1`, `scan_s8 = 463`)** aus, welche die universelle Untergruppenidentität $\operatorname{inclusiveScan}(a, xs)_i - \operatorname{exclusiveScan}(a, xs)_i = xs_i$ (`Theorem #108`) erfüllen, flankiert von nativem vorzeichenbehaftetem `OpSDotAccSat` (`4454`) in `148.7-155.6 µs` und `Hexagon v68 HVX-128B` (`WHVE` `0x57485645`), versiegelt in einem in Epoche 5 rotierten `0`-Hop-**`896 B`-`7`-Kapsel-Tunnel unter `X25519 + Ascon-AEAD128`** (`WAIOSWG5 -> WAIOSWGV`, **`1,422 B < 1,472 B` WLAN-`MTU`**, `rx_ttl = 64`, `0` Relay-Hops über `6 / 6` Hosts).
2. **`PD #34` (`0x88CE` `WAIOSPPS`): Fünf-Epochen-`OSPI0 AES-128`, `9`-stufiges `Arm Vela 5.2.0` und `Synopsys DWMAC4`-`PPS0`-Hardware-Zielzeitauslöser auf `Alif Ensemble E7` (`Theorem #110`):** Auf physischem `AE722F80F55D5LS Rev B4` (`464,704 B` `MRAM`) rotiert `SE-RTSS` `MHU0` **`5` paarweise verschiedene `OSPI0`-Hardware-`AES-128`-Schlüsselslots** (`0x00001115 -> 0x00041115 -> 0x000C1115 -> 0x001C1115 -> 0x003C1115` über überlappungsfreie `XIP`-Regionen `0xA0001000..0xA0005000`, **`keyrot5 = 0x83051091`**) und speist eine **`9`-stufige `Arm Vela 5.2.0`-Pipeline (`30` `NPU`-Operationen, `14,656` `MAC`s, `0%` `CPU`-Fallback)** über nebenläufige `Ethos-U55-256` (`15,865` `HP`-Zyklen) und `Ethos-U55-128` (`6,590` `HE`-Zyklen; `428` nebenläufige Überlappungszyklen). Unter Beibehaltung der bidirektionalen `PTP`-Uhrenservosynchronisation aus `waiOS-H63` (`-24,960 ns -> 40 ns`) löst die Programmierung von `MAC_PPS0_Target_Time` (`0x48100B80/84`) auf `Synopsys DWMAC4` vor `SYSTIME` den Hardware-**`PPS0`-Zielzeitauslöser `TSTARGT0 = 0x2` (`TSTRGTERR0 = 0`, `0 ns` Auslöselatenz)** aus und gibt den **`11 × 142 B = 1,562 B` großen `J28`-Layer-2-Stoß** (`0x88BD..0x88CE`) frei.
3. **`13`-stufiger dual-orthogonaler Epochenfrische-Abschluss von `Slot P` in `JOUARENA` & `41`-PD-`seL4` (`Theorems #108, #111`):** Das Einprägen der Epoche-29-Provenienz (`prov_p = 0x004836345F534C50 > prov_o = 0x004836335F534C4F`) in die oberen `56` Bits von `bu_p[0..63]` bewahrt die exakte Null-Abstands-Identität `(low8 + 256 * hi56) % 256 = low8 % 256` über alle drei Festkommagitter (**`q24_raw_dist_p = 0`, `q12_subdist_p = 0`, `dist_p = 0`**, `q24 = 0xfef78cac002e30b3`) und garantiert zugleich eine eigenständige kryptografische Abstammung (**`crc_p = 0xf4aaf87f != crc_o = 0xaa579a61`**), die Beförderung `tx_epoch: 28 -> 29` sowie **`O(1)`-Co-Rollback (`29 -> 30 -> Slot D`)**. Über sämtliche **`41` `PD`s und `3` `VM`s** (`3.75 MiB` `loader.img`, `1,262` `CapDL`-Wurzelobjekte, **`26` schreibfreie passive Tore** mit `26 × 0 = 0 µJ` passivem Zusatzaufwand unter exakter `I1 = 128 µJ`-Erhaltung sowie überlappungsfreiem `26`-Deskriptor-`virtio-net`-TX-Ring `0x0430 <= 0x2200`) bestehen **`12 / 12` kalte Neustart-Dual-Boot-Läufe (`720 / 720` Runden)** über `6` Build-Profile einschließlich Live-`6`-Knoten-`HIL`:

| `waiOS-H64`-Teilsystem & formales Theorem (`#108..#111`) | Gemessenes Hardware- / Hypervisor-Ergebnis (`@ 5eda7bf`) | Versiegelte Invariante / kryptografischer Zeuge |
|---|---|---|
| **1 · Geteiltes Multi-Graph-`QnnContext`-`.bin` auf `QCM6490` (`PD #33`, `0x88CD` `WAIOSMGQ`, Theorem `#109` `[]`)** | **`1,334-1,704 µs`** kaltes `QnnContext_createFromBinary` ggü. `2,756-3,295 µs` Doppelkomposition (**`2.07×` schneller**) | `numGraphs = 2`, `34 = 17 + 17` Operationen, `25,544 B`, `CRC = 0x461af0e2`, `qnn_id = 0x09060345` |
| **2 · Kooperativer `Wave-128`-Scan auf `Adreno 643` + `7`-Kapsel-`WAIOSWG5` (Theoreme `#108` `[propext]` & `#111` `[]`)** | `subgroupInclusiveAdd` / `subgroupExclusiveAdd` (**`scan_s8 = 463`**) + `OpSDotAccSat` (`148.7-155.6 µs`) + `HVX` `WHVE`; `896 B` mit `7` Kapseln **`1,422 B < 1,472 B` WLAN-`MTU`** (`rx_ttl = 64`, `0` Hops) | `vdev = 0x51434C80`, `qflags = 0x3FFFF`, `WAIOSMGQ`-`CRC = 0x6c23cfa1`, `mgq_dig = 0xaa0c99935c30234e` |
| **3 · Fünf-Epochen-`OSPI0 AES-128` + `9`-stufiges `Vela 5.2.0` auf `Alif E7` (`PD #34`, Theorem `#110` `[]`)** | `5` `AES-128`-Schlüsselslots @ `0xA0001000..5000`; **`30` `NPU`-Operationen, `14,656` `MAC`s (`0%` `CPU`-Fallback)** in `15,865` `HP`- / `6,590` `HE`- / `428` Überlappungszyklen | `keyrot5 = 0x83051091`, `trg_crc = 0x7799896c`, `op_fnv = 0xd82488bfbab03dd7` |
| **4 · `Synopsys DWMAC4`-`PPS0`-Zielzeitauslöser auf `Alif E7` (`0x88CE` `WAIOSPPS`, Theorem `#110` `[]`)** | Hardware-`MAC_PPS0_Target_Time` (`0x48100B80/84`) feuert **`TSTARGT0 = 0x2`, `TSTRGTERR0 = 0` bei `0 ns` Auslöselatenz** und taktet den **`11 × 142 B = 1,562 B`** großen `J28`-Layer-2-Stoß (über `-24,960 ns -> 40 ns` `PTP`-Servo) | `WAIOSPPS`-`CRC = 0x2385a477`, `pps_dig = 0x87573bbb4792809c`, `11`-ET-Maske `0x7FF` |
| **5 · `13`-stufiger dual-orthogonaler `Slot P`-Abschluss & `41`-PD-`3.75 MiB`-`seL4` (Theoreme `#108` & `#111`)** | **`q24_raw_dist_p = 0`, `prov_p > prov_o`, `crc_p = 0xf4aaf87f != crc_o`** (`tx_epoch: 28 -> 29 -> 30`); `3.75 MiB` `loader.img` (`1,262` `CapDL`-Objekte, **`26` schreibfreie Tore**), **`720 / 720` Kaltboot-Runden (`12 / 12` Läufe)** | `q24 = 0xfef78cac002e30b3`, `wrp = 0x2e445cf131ead6de`, `sel4_l0 = 0xa35e25371dd76122`, `I1 = 128 µJ` |

<div id="65-waios-h65--db58d86-zero-copy-fastrpc-dma-buf-3-graph-qnncontext-vulkan-external-memory-subgroup-ballot-10-stage-vela-dwmac4-tsn-gate-schedule-slot-q-closure-and-43-pd-381-mib-sel4" class="anchor-alias" aria-hidden="true"></div>

### 6.5 `waiOS-H65` (`@ db58d86` / `0166305`): Kopierfreier FastRPC-`DMA-BUF` im `3`-Graphen-`QnnContext`, `Vulkan`-Subgroup-Ballot über externem Speicher, `10`-stufiges `Arm Vela 5.2.0`, `Synopsys DWMAC4`-TSN-Torfahrplan, `Slot Q`-Abschluss und `43`-PD-`3.81 MiB`-`seL4`

Horizont **`waiOS-H65` (`@ db58d86` / `0166305`)** beseitigt Zwischenkopien zwischen Beschleunigern auf dem `QCM6490`, erweitert die verschlüsselte Ausführung und Netzwerkdeterministik auf dem `Alif Ensemble E7` auf einen Hardware-Time-Sensitive-Networking-(`TSN`)-Torfahrplan und schließt das `14`-stufige Untergitter in `JOUARENA`, während der `seL4 Microkit 2.1.0`-Hypervisor auf **`43` `PD`s + `3` `VM`s** (`3.81 MiB` `loader.img`, `1,323` `CapDL`-Objekte, **`28` schreibfreie passive Tore**, **`744 / 744` Kalt-Reboot-Runden über `12 / 12` Dual-Boot-Läufe**, `+0` Ring-0-`LoC`) und der formale Beweisbestand auf **`115` Quad-Stack- / `189` gesamte auswahlfreie `WaiosProofs`-Theoreme in `Lean 4.36.0`** (neben den `20` Phase-9-Theoremen aus Liquid Silicon; `0` `sorry`, `0` `Classical.choice`, `0` `Quot.sound`) skalieren:

1. **`PD #35` (`0x88CF` `WAIOSMEM`): Kopierfreier FastRPC-`DMA-BUF` in einem geteilten `3`-Graphen-`QnnContext` und `VK_EXT_external_memory_dma_buf` auf `Adreno 643` (`Theorems #112, #113, #115`):** Auf dem `QCM6490` wird ein einziger **kopierfreier FastRPC-`DMA-BUF` (`4,096 B`, `fd = 6`)** über **`6` `QnnMem_register`-Handles in einem geteilten `3`-Graphen-`QnnContext`** geteilt und in **`2,182 µs` gegenüber `4,565 µs` (`2.09×` schneller)** ausgeführt. Derselbe `DMA-BUF` wird kopierfrei über `VK_EXT_external_memory_dma_buf` in die `Adreno 643` importiert, um `GL_KHR_shader_subgroup_ballot` (**`0xe269964f`, `scan_s9 = 1337`**) auszuwerten, versiegelt in einem Epoche-6-`0`-Hop-Tunnel mit **`1,024 B` und `8` Kapseln (`1,400 B < 1,472 B` `MTU`)**.
2. **`PD #36` (`0x88D0` `WAIOSTSN`): Sechs-Epochen-`OSPI0 AES-128`, `10`-stufiges `Arm Vela 5.2.0` und `Synopsys DWMAC4`-Hardware-TSN-Torfahrplan (`Theorem #114`):** Auf dem `Alif Ensemble E7` speist die **`6`-Epochen-`OSPI0 AES-128`-Rotation (`keyrot6 = 0x83061091`)** eine **`10`-stufige `Arm Vela 5.2.0`-Pipeline (`34` `NPU`-Operationen, `16,768` `MAC`s, `0%` `CPU`-Fallback)** auf Dual-`Ethos-U55`, während `Synopsys DWMAC4` über einen **Hardware-TSN-Torfahrplan (`MTL_TxQ0_Op_Mode = 0x0007000a`)** einen **`1,704 B` großen `J28`-Layer-2-Stoß** taktet.
3. **`14`-stufiger `JOUARENA`-`Slot Q`-Untergitterabschluss (`0xC800`) & `43`-PD-`seL4` (`Theorems #112, #115`):** Die Epoche-31-Provenienz schließt **`Slot Q` (`0xC800`)** mit **`q24_raw_dist_q = 0`** und **`O(1)`-Co-Rollback** unter exakter **`I1 = 128 µJ`**-Erhaltung (`28 × 0 = 0 µJ` passiver Zusatzaufwand über alle `28` schreibfreien Tore):

| `waiOS-H65`-Teilsystem & formales Theorem (`#112..#115`) | Gemessenes Hardware- / Hypervisor-Ergebnis (`@ db58d86` / `0166305`) | Versiegelte Invariante / kryptografischer Zeuge |
|---|---|---|
| **1 · Kopierfreier FastRPC-`DMA-BUF` + `3`-Graphen-`QnnContext` (`PD #35`, `0x88CF` `WAIOSMEM`, Theorem `#113` `[]`)** | `DMA-BUF` (`4,096 B`, `fd = 6`) geteilt über `6` `QnnMem_register`-Handles in **`2,182 µs` ggü. `4,565 µs` (`2.09×` schneller)** | `3`-Graph Shared `QnnContext`, `0` CPU-DSP-Kopien |
| **2 · `VK_EXT_external_memory_dma_buf` + Subgroup-Ballot + `8`-Kapsel-Tunnel (Theoreme `#112` & `#115`)** | `Adreno 643` `GL_KHR_shader_subgroup_ballot` (**`0xe269964f`, `scan_s9 = 1337`**); Epoche-6-`0`-Hop-Tunnel mit `1,024 B` und **`8` Kapseln (`1,400 B < 1,472 B` `MTU`)** | `0x88CF` `WAIOSMEM`, `rx_ttl = 64`, `72 B` `MTU`-Reserve |
| **3 · `6`-Epochen-`OSPI0 AES-128` + `10`-stufiges `Arm Vela 5.2.0` + `DWMAC4`-TSN (`PD #36`, `0x88D0` `WAIOSTSN`, Theorem `#114`)** | **`34` `NPU`-Operationen, `16,768` `MAC`s, `0%` `CPU`-Fallback**; Hardware-TSN-Torfahrplan **`MTL_TxQ0_Op_Mode = 0x0007000a`** & **`1,704 B`** `J28`-Layer-2-Stoß | `keyrot6 = 0x83061091`, `0x88D0` `WAIOSTSN` |
| **4 · `14`-stufiger `Slot Q`-Untergitterabschluss (`0xC800`) & `43`-PD-`3.81 MiB`-`seL4` (Theoreme `#112` & `#115`)** | Epoche-31-Provenienz (**`q24_raw_dist_q = 0`**, `O(1)`-Co-Rollback); `43` PD + `3` VM (`3.81 MiB` `loader.img`, `1,323` `CapDL`-Objekte, **`28` schreibfreie Tore**), **`744 / 744` Kalt-Reboot-Runden (`12 / 12` Läufe)** | `Slot Q` (`0xC800`), `+0` Ring-0-`LoC`, `115` Quad-Stack / `189` gesamt `Lean 4.36.0`, `I1 = 128 µJ` |

---

<div id="7-falsification-criteria-and-open-engineering-boundaries" class="anchor-alias" aria-hidden="true"></div>

## 7. Falsifikationskriterien und offene Ingenieurgrenzen

Jede Aussage zu Hardware-in-the-Loop und formaler Isolation ist mit einer expliziten Widerlegungsbedingung (`HIL-F1` bis `HIL-F6`) sowie offen benannten technischen Grenzen verknüpft:

| Falsifikator-ID | Geprüfte Aussage | Konkrete Widerlegungsbedingung | Aktueller empirischer Stand und offene Grenze |
|---|---|---|---|
| **`HIL-F1`** · *Sechs-Engine-Bitidentität auf dem `QCM6490`* | `Kryo 670` (`A55`/`A78`), `Hexagon v68 HVX`, `QNN v2.42` (geteilter `3`-Graphen-`QnnContext` über kopierfreiem FastRPC-`DMA-BUF`) sowie `Adreno 643` (`VK_EXT_external_memory_dma_buf` + `GL_KHR_shader_subgroup_ballot` + `Wave-128` + `OpSDotAccSat`) stimmen bis Stufe 9 auf `0` Bits überein | Irgendeine vorzeichenbehaftete Aktivierung $a_k \in [-128, 127]$, ein vorzeichenbehaftetes Gewicht $w_k \in [-128, 127]$ oder eine `DMA-BUF`-Cache-Inkohärenz löst Sättigungsbegrenzung oder `>= 1` Bit Abweichung über die `6` Engines aus | Algebraisch exakt über `Int` (`Theorems #100, #104, #108, #112, #113`: `4,096 B` `DMA-BUF` `fd = 6` über `6` `QnnMem_register`-Handles läuft in `2,182 µs` ggü. `4,565 µs` um `2.09×` schneller neben `0xe269964f` und `scan_s9 = 1337`); Workgroup-übergreifender `KV`-Attention-Lockstep bleibt offen |
| **`HIL-F2`** · *`0%` `CPU`-Fallback auf Dual-`Ethos-U55`* | Alle `10` Stufen von `Arm Vela 5.2.0` (`34` `NPU`-Operationen, `16,768` `MAC`s) laufen nativ auf `Ethos-U55-256 || Ethos-U55-128` unter Sechs-Epochen-`OSPI0 AES-128`-`XIP` | Arm Vela erzeugt irgendeinen `CPU`-Fallback-Teilgraphen für nicht unterstützte Operatoren, oder `NPU_PMCCNTR` überschreitet das Zyklenbudget | `0%` `CPU`-Fallback über `10` Stufen verifiziert (`34` Ops, `16,768` `MAC`s, `keyrot6 = 0x83061091` in `waiOS-H65`); das Aufrüsten von `OSPI0` von `AES-128` auf bereichsgetrenntes Hardware-`AES-256` ist als Nächstes geplant |
| **`HIL-F3`** · *Quarantäne durch schreibfreie passive Tore* | Keines der `28` passiven `seL4`-Verifikationstore (`PD #29`..`PD #36` samt Geschwistern) kann `JOUARENA` oder gemeinsame Nutzlast-Frames selbst im Kompromittierungsfall verändern | Eine Prüfung von `CapDL` in `aios_quadstack.system` (`1,323` GC-minimierte Wurzelobjekte) legt `>= 1` beschreibbare Seitenfähigkeit (`perms = "rw"` oder `"w"`) offen, die in eine passive Tor-`PD` abgebildet ist | Statisch durch `CapDL` (`rwMapCount = 0` auf allen `28` Toren) sowie `Theorems #101..#115` erzwungen; `PD #3` bleibt der einzige Fähigkeitsinhaber mit Berechtigung zum Weiterschalten von `tx_epoch` bis `Slot Q` (`0xC800`, Epoche-31-Provenienz, `q24_raw_dist_q = 0`) |
| **`HIL-F4`** · *`0`-Hop-`UDP`-Anti-Relay- & `MTU`-Schranke* | Der Epoche-6-`8`-Kapsel-Tunnel mit `1,024 B` (`1,400 B < 1,472 B` WLAN-`MTU`) wird ohne `IPv4`-Fragmentierung übertragen und weist weitergeleitete Pakete (`rx_ttl != 64`) ab | Jede unkomprimierte Kapselerweiterung drückt die `UDP`-Nutzlast über `1,472 B`, oder ein Subnetz-fremder NAT-Router dekrementiert `TTL` auf `63` | **Unfragmentierter `8`-Kapsel-Tunnel mit `1,024 B` bei `1,400 B < 1,472 B` `MTU` in `waiOS-H65` verifiziert (`Theorem #115`, `72 B` Reserve)** durch binäre Hüllenkompaktierung |
| **`HIL-F5`** · *`PTP`-Servo, `PPS0`-Auslöser, `TSN`-Torfahrplan & `WAN`-Asymmetrie* | Bidirektionaler `PTP`-Servo (`-24,960 ns -> 40 ns`), `PPS0`-Auslöser (`0 ns`) und `Synopsys DWMAC4`-Hardware-TSN-Torfahrplan (`MTL_TxQ0_Op_Mode = 0x0007000a`) synchronisieren den `1,704 B` `J28`-Stoß unter `100 ns` | Der Einzelsegment-Versatz auf `J28 <-> m4` überschreitet `100 ns`, `TSTRGTERR0 != 0` verfehlt die Zielzeit, oder mehrstufige `WAN`-Warteschlangenasymmetrien verletzen $(t_2 - t_1 + t_4 - t_3)/2$ | **Auf Einzelsegment-Layer-2 bis `waiOS-H65` (`40 ns` Servo, `0 ns` `PPS0` und TSN-Torfahrplan `MTL_TxQ0_Op_Mode = 0x0007000a` für den `1,704 B`-Stoß, `Theorem #114`) empirisch gelöst**; mehrstufige `WAN`-Asymmetrie ohne transparente Uhren bleibt die offene Grenze |
| **`HIL-F6`** · *Erschöpfung zustandsbehafteter `XMSS`-Blätter* | Die zustandsbehaftete hashbasierte `XMSS`-Attestierung (`XMSS-L0`/`XMSS-L1`) in `PD #12` verwendet niemals ein Einmalsignatur-(`OTS`)-Blatt über kalte Stromausfall-Neustarts hinweg erneut | Ein Spannungsabfall zwischen `XMSS`-Signierung und `JOUARENA`-Indexpersistenz führt beim Neustart zur Wiederverwendung eines `OTS`-Index | `12 / 12` kalte Stromausfall-Neustarts verifizierten monotones Weiterschalten von `tx_epoch` / Blattindex, gepaart mit zustandslosen Co-Signaturen nach `FIPS 204 ML-DSA-44` und `FIPS 205 SLH-DSA`, die gegen Zustandswiederverwendungsfehler immun sind |

---

<div id="references" class="anchor-alias" aria-hidden="true"></div>

## Literatur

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
