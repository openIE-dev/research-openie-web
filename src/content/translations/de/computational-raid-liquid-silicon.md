---
title: "Computational RAID für Liquid Silicon: Capability-isolierte Streifenbildung, eskalierende Quoren, codierte lineare Algebra und thermodynamische Verfahrenswahl auf heterogener Hardware"
deck: "Ablösung statischer Fünffach-Replikation und der Beschaffung nach Spitzen-Tera-Operationen pro Sekunde (TOPS) durch eine algebraische und thermodynamische Disziplin eines Computational Redundant Array of Independent Disks (RAID) für im Eigentum befindliche heterogene Rechner: Vereinigung capability-isolierter Sandboxes, bitgenauer Live-Ausführung über drei Hersteller hinweg zwischen Apple 64-Bit Arm (ARM64), Advanced Micro Devices (AMD) Zen 5 und Intel x86_64, eskalierender byzantinischer Quoren, Reed-Solomon- und Lagrange-codierter Matrixmultiplikation, Post-Commit-Freivalds-Verifikation mit geheimer Zufallssaat sowie Frist-Striping durch lineare Programmierung."
source: computational-raid-liquid-silicon
lang: de
complete: true
---

<div id="computational-raid-for-liquid-silicon-capability-sandboxed-striping-escalating-quorums-coded-linear-algebra-and-thermodynamic-scheme-selection-across-heterogeneous-hardware" class="anchor-alias" aria-hidden="true"></div>

*{{revision}}. Begleitstudien des Liquid-Pfads: [Flüssige Sprache (Studie #36)](/papers/liquid-language/) · [Architektur sensorischer Kanäle (Studie #37)](/papers/sensory-channel-collapse-bci-intent/) · [Von virtuellem Silizium zu Liquid Silicon](/papers/liquid-silicon/). Reproduzierbare Belege: [/data/liquid-raid/manifest.json](/data/liquid-raid/manifest.json).*

<ul id="terms" class="sr-only" aria-label="Definierte Akronyme und Abkürzungen">
  <li>ABI: Anwendungsbinärschnittstelle (Application Binary Interface)</li>
  <li>ABFT: Algorithmusbasierte Fehlertoleranz (Algorithm-Based Fault Tolerance)</li>
  <li>AI: Künstliche Intelligenz</li>
  <li>ALU: Arithmetisch-logische Einheit</li>
  <li>AMD: Advanced Micro Devices</li>
  <li>AMU: Energiezähler Apple Activity Monitor Unit</li>
  <li>ANE: Apple Neural Engine</li>
  <li>API: Programmierschnittstelle (Application Programming Interface)</li>
  <li>APU: Beschleunigte Verarbeitungseinheit (Accelerated Processing Unit)</li>
  <li>ARM64: 64-Bit-Arm-Befehlssatzarchitektur</li>
  <li>ASIC: Anwendungsspezifische integrierte Schaltung</li>
  <li>ASPLOS: Architectural Support for Programming Languages and Operating Systems</li>
  <li>AST: Abstrakter Syntaxbaum</li>
  <li>AVX: Erweiterte Vektorbefehle (Advanced Vector Extensions)</li>
  <li>AVX2: Erweiterte Vektorbefehle 2</li>
  <li>BCI: Gehirn-Computer-Schnittstelle</li>
  <li>BF16: 16-Bit-Gleitkommadarstellung Brain Floating Point</li>
  <li>BFT: Byzantinische Fehlertoleranz</li>
  <li>BLAKE3: Kryptographische 256-Bit-Baum-Hashfunktion</li>
  <li>BOINC: Berkeley Open Infrastructure for Network Computing</li>
  <li>BOS: Sequenzanfangs-Token (Beginning-of-Sequence)</li>
  <li>BPE: Byte-Pair-Encoding</li>
  <li>CALM: Consistency As Logical Monotonicity</li>
  <li>CAP: Capability-Deskriptor</li>
  <li>CapDL: seL4 Capability Distribution Language</li>
  <li>CAS: Inhaltsadressierter Speicher (Content-Addressed Storage)</li>
  <li>CC: Cache-kohärent</li>
  <li>ccNUMA: Cache-kohärenter nicht-uniformer Speicherzugriff</li>
  <li>CEGIS: Gegenbeispielgeführte induktive Synthese</li>
  <li>CENTAUR: Hocheffizienter Mixed-Precision-Compute-in-Memory-Beschleuniger (IEEE A-SSCC 2025)</li>
  <li>CIM: Rechnen im Speicher (Compute-In-Memory)</li>
  <li>CLI: Befehlszeilenschnittstelle</li>
  <li>CMOS: Komplementärer Metall-Oxid-Halbleiter</li>
  <li>CODATA: Ausschuss für wissenschaftliche und technische Daten</li>
  <li>CPU: Zentrale Recheneinheit</li>
  <li>CRAID: Präfix der Falsifikatorfamilie Computational RAID</li>
  <li>CSPRNG: Kryptographisch sicherer Pseudozufallszahlengenerator</li>
  <li>CXL: Compute Express Link</li>
  <li>DAC: Design Automation Conference</li>
  <li>DC: Gleichstrom</li>
  <li>DISC: International Symposium on Distributed Computing</li>
  <li>DMA: Direkter Speicherzugriff</li>
  <li>DRAM: Dynamischer Speicher mit wahlfreiem Zugriff</li>
  <li>DSA: DeepSeek Sparse Attention</li>
  <li>DSM: Verteilter gemeinsamer Speicher (Distributed Shared Memory)</li>
  <li>ECC: Speicher mit Fehlerkorrekturcode</li>
  <li>EPFL: École Polytechnique Fédérale de Lausanne</li>
  <li>ETH: Eidgenössische Technische Hochschule Zürich</li>
  <li>FHE: Vollhomomorphe Verschlüsselung</li>
  <li>FLOPS: Gleitkommaoperationen pro Sekunde</li>
  <li>FMA: Fusioniertes Multiplizieren-Addieren</li>
  <li>FP16: 16-Bit-IEEE-754-Gleitkommazahl</li>
  <li>FP32: 32-Bit-IEEE-754-Gleitkommazahl</li>
  <li>FPGA: Feldprogrammierbares Gate-Array</li>
  <li>FTO: Handlungsfreiheitsgrenze (Freedom-to-Operate) bei Patenten und Stand der Technik</li>
  <li>FUSE: Dateisystem im Benutzerraum</li>
  <li>GB: Gigabyte</li>
  <li>GDSII: Wafer-Fotolithografiemaskenformat Graphic Data System II</li>
  <li>GEMM: Allgemeine Matrixmultiplikation</li>
  <li>GF: Galoiskörper (endlicher Primkörper)</li>
  <li>GGUF: Quantisierter Modellcontainer im GPT-Generated Unified Format</li>
  <li>GPU: Grafikverarbeitungseinheit</li>
  <li>HBM: Speicher mit hoher Bandbreite (High Bandwidth Memory)</li>
  <li>HBM2: High Bandwidth Memory Generation 2</li>
  <li>HBM2e: Erweiterter High Bandwidth Memory Generation 2</li>
  <li>HC1: Hartverdrahteter Masken-ROM-Llama-Inferenzprozessor von Taalas</li>
  <li>HPC: Hochleistungsrechnen</li>
  <li>HTML: HyperText Markup Language</li>
  <li>HTP: Qualcomm Hexagon Tensor Processor</li>
  <li>HTTP: Hypertext Transfer Protocol</li>
  <li>HVX: Qualcomm Hexagon Vector Extensions</li>
  <li>IEEE: Institute of Electrical and Electronics Engineers</li>
  <li>INA238: Präzisions-Digitalleistungsmonitor von Texas Instruments</li>
  <li>IO: Ein-/Ausgabe</li>
  <li>IOKit: macOS-Kernel-Treiberframework</li>
  <li>IP: Internet Protocol</li>
  <li>IPC: Interprozesskommunikation</li>
  <li>ISA: Befehlssatzarchitektur</li>
  <li>JSON: JavaScript Object Notation</li>
  <li>KB: Kilobyte</li>
  <li>KLU: Dünnbesetzter direkter Schaltkreislöser Clark Kent LU</li>
  <li>KV: Schlüssel-Wert-Attention-Cache</li>
  <li>LAN: Lokales Netz</li>
  <li>LCC: Lagrange Coded Computing</li>
  <li>LIQB1: 64-Byte-Binärübertragungsformat der Flüssigen Sprache Version 1</li>
  <li>LLM: Großes Sprachmodell</li>
  <li>LP: Lineare Programmierung</li>
  <li>LRAT: Beweisformat Linear Resolution Asymmetric Tautology</li>
  <li>LUT: Nachschlagetabelle</li>
  <li>LUT4: Vier-Bit-Nachschlagetabelle</li>
  <li>M3U: Apple M3 Ultra</li>
  <li>MAC: Multiply-Accumulate-Operation</li>
  <li>MB: Megabyte</li>
  <li>MCP: Model Context Protocol</li>
  <li>MDS: Algebraischer Code mit maximalem Abstand (Maximum Distance Separable)</li>
  <li>MEEK: Heterogener Kernebenen-Ausführungsprüfer (DAC 2025)</li>
  <li>MICRO: IEEE/ACM International Symposium on Microarchitecture</li>
  <li>MLX: Array- und Machine-Learning-Framework für Apple Silicon</li>
  <li>MMIO: Speicherabgebildete Ein-/Ausgabe</li>
  <li>MOESI: Cache-Kohärenzprotokoll Modified-Owned-Exclusive-Shared-Invalid</li>
  <li>MOSFET: Metall-Oxid-Halbleiter-Feldeffekttransistor</li>
  <li>MOSIX: Multicomputer Operating System for UNIX</li>
  <li>MT: Multi-Thread</li>
  <li>NEON: Arm-Advanced-SIMD-Architekturerweiterung</li>
  <li>NPU: Neuronale Verarbeitungseinheit</li>
  <li>NUMA: Nicht-uniformer Speicherzugriff</li>
  <li>NVIDIA: Anbieter für beschleunigtes Rechnen NVIDIA Corporation</li>
  <li>OOM: Abbruchbedingung wegen Speichermangels (Out-of-Memory)</li>
  <li>OS: Betriebssystem</li>
  <li>OSDI: USENIX Symposium on Operating Systems Design and Implementation</li>
  <li>OSS: Open-Source-Software</li>
  <li>PASS: Vorregistrierte Falsifikatorprüfung bestanden</li>
  <li>PD: seL4-Schutzdomäne</li>
  <li>PID: Prozesskennung</li>
  <li>PMIC: Integrierte Leistungsverwaltungsschaltung</li>
  <li>POSIX: Portable Operating System Interface</li>
  <li>QCM6490: Industrielles System-on-Chip Qualcomm Dragonwing</li>
  <li>QF: Quantorenfrei (Quantifier-Free)</li>
  <li>QNN: Qualcomm Neural Network SDK</li>
  <li>QUIC: UDP-basiertes gemultiplextes verschlüsseltes Transportprotokoll</li>
  <li>RAID: Redundant Array of Independent Disks (hier verallgemeinert auf Computational RAID)</li>
  <li>RAIS: Redundant Array of Independent Servers (Speicher-/Server-Failover-Architektur)</li>
  <li>RAM: Speicher mit wahlfreiem Zugriff</li>
  <li>RAPL: Hardware-Energiezähler Running Average Power Limit</li>
  <li>RDMA: Direkter Fernspeicherzugriff</li>
  <li>RISC: Rechner mit reduziertem Befehlssatz</li>
  <li>RMS: Quadratischer Mittelwert (Root Mean Square)</li>
  <li>ROM: Festwertspeicher</li>
  <li>RPC: Remote Procedure Call</li>
  <li>RRNS: Redundantes Restklassensystem</li>
  <li>RUP: Reverse Unit Propagation</li>
  <li>RV32G: Allzweck-32-Bit-RISC-V-Befehlssatz</li>
  <li>SAT: Boolesche Erfüllbarkeit</li>
  <li>SC26: International Conference for High Performance Computing, Networking, Storage, and Analysis 2026</li>
  <li>SDC: Stille Datenkorruption (Silent Data Corruption)</li>
  <li>SGI: Silicon Graphics, Inc.</li>
  <li>SHA: Secure Hash Algorithm</li>
  <li>SHM: Gemeinsamer Speicher (Shared Memory)</li>
  <li>SIGBUS: POSIX-Signal für Busfehler-Schutzverletzung</li>
  <li>SIGSEGV: POSIX-Signal für Segmentierungsverletzung</li>
  <li>SIMD: Single Instruction Multiple Data</li>
  <li>SLA: Service-Level-Agreement</li>
  <li>SLS: Einstufenspeicher (Single-Level Store)</li>
  <li>SNN: Gepulstes neuronales Netz</li>
  <li>SNR: Signal-Rausch-Verhältnis</li>
  <li>SPEF: Standard Parasitic Exchange Format</li>
  <li>SPICE: Simulation Program with Integrated Circuit Emphasis</li>
  <li>SRAM: Statischer Speicher mit wahlfreiem Zugriff</li>
  <li>SSCC: IEEE Asian Solid-State Circuits Conference (A-SSCC)</li>
  <li>SSH: Secure-Shell-Protokoll</li>
  <li>SSI: Einzelnes Systemabbild (Single System Image)</li>
  <li>SWIM: Scalable Weakly-consistent Infection-style Process Group Membership Protocol</li>
  <li>TB: Terabyte</li>
  <li>TB4: Thunderbolt-4-Verbindung</li>
  <li>TB5: Thunderbolt-5-Verbindung (80/120 Gbps)</li>
  <li>TCP: Transmission Control Protocol</li>
  <li>TDP: Thermische Verlustleistung (Thermal Design Power)</li>
  <li>TFLOPS: Tera-Gleitkommaoperationen pro Sekunde</li>
  <li>TI: Texas Instruments</li>
  <li>TOPS: Tera-Operationen pro Sekunde</li>
  <li>UC: University of California</li>
  <li>UCB: Universelle Kodierungsbasis</li>
  <li>UIUC: University of Illinois Urbana-Champaign</li>
  <li>ULP: Einheit an der letzten Stelle</li>
  <li>UMA: Einheitliche Speicherarchitektur (Unified Memory Architecture)</li>
  <li>UN: Vereinte Nationen</li>
  <li>UNIX: Mehrbenutzer-Betriebssystemlinie der Bell Labs</li>
  <li>USB: Universal Serial Bus</li>
  <li>USB4: Universal Serial Bus Generation 4</li>
  <li>UTC: Koordinierte Weltzeit</li>
  <li>VFS: Virtuelles Dateisystem</li>
  <li>VM: Virtuelle Maschine</li>
  <li>WAI: World-Agent Interface</li>
  <li>WAI2: World-Agent Interface Version 2</li>
  <li>WAIOS: Hardware-invariantes Betriebssubstrat</li>
  <li>WAN: Weitverkehrsnetz</li>
  <li>WASI: WebAssembly System Interface</li>
  <li>WASM: WebAssembly</li>
  <li>WGSL: WebGPU Shading Language</li>
  <li>WLIQKV01: Frame-Signatur für disaggregierten ganzzahligen KV-Cache</li>
  <li>WPP: World Population Prospects</li>
  <li>XNU: Hybrider macOS-Kernel</li>
  <li>ZC1: Kopierfreies Extent-Format Version 1</li>
</ul>

<p class="font-mono text-xs text-brand-slate mb-6">
  Archiv-Druckausgabe: <a href="/pdfs/computational-raid-liquid-silicon.pdf">HTML-zu-PDF</a> · Deterministische &amp; Live-Belege über mehrere Hersteller (<code>11 / 11</code> Dateien, SHA-256-verifiziert über <code>--verify-replay</code>): <a href="/data/liquid-raid/manifest.json">/data/liquid-raid/manifest.json</a> (<code>sha256: b2d976cf9ce3a85f...</code>) · Live-3-Hersteller-Digests: <a href="/data/liquid-raid/live-cross-vendor-digests.json">/data/liquid-raid/live-cross-vendor-digests.json</a>
</p>

> **Leitprinzip: Rechenzugang ist das Produkt. Ein Burggraben ist es nicht.** Bei schätzungsweise **`8.301 Milliarden`** Menschen Mitte 2026 (`UN WPP 2024`) liegen Milliarden leistungsfähiger Laptops, Desktops, Workstations und Edge-Module brach oder sind hinter Software-Silos einzelner Anbieter eingesperrt, während zentrale Rechenzentren Frontier-Inferenz hinter Hardware-Lieferengpässen und Spezialisierung mit `2.5 kW` pro Server rationieren. Open Interface Engineering baut **Computational RAID**, damit im Eigentum stehende Hardware bedingungslos bei ihrem Eigentümer bleibt, standardmäßig abweisende Capability-Sandboxes (`seL4`-Schutzdomänen und `WASI`-Kapseln) statt Host-Root-Rechten als einzige Planungseinheit dienen und fehlertolerante Ausführung über konkurrierende Chiphersteller hinweg **`1.006×` bis `1.503×`** der Energie eines Einzellaufs kostet, wo algebraische Verifikation oder Parität greift, statt **`5.000×`** durch byzantinische Brute-Force-Replikation.

---

<div id="abstract" class="anchor-alias" aria-hidden="true"></div>

## Zusammenfassung

Die Vereinigung heterogener Computer zu einem verlässlichen Pool hohen Durchsatzes ist wiederholt an zwei entgegengesetzten Extremen gescheitert: Transparente Single-System-Image-Kernel (`SSI`) brechen zusammen, sobald feingranulare Seitenfehler oder systolische Aktivierungen lokale Verbindungen passieren, die `250×` bis `14,124×` langsamer sind als Leitungen auf dem Package, während naive byzantinische Fehlertoleranz (`BFT`) die Rechenenergie mit `2f + 1` vervielfacht (`5.0×` bei $f = 2$) und unter `1-4 ULP` Gleitkommadrift zwischen Herstellern vollständig versagt. Umgekehrt bläht kryptographische Auslagerung (`FHE` und `zkML`) die Prover-Energie um **$10^3\times$ bis $10^5\times$** auf und macht alltägliches privates Rechnen unbezahlbar.

Diese Studie formalisiert und validiert empirisch **Computational RAID für Liquid Silicon**: eine capability-isolierte Disziplin, die klassische Redundanzkonzepte von Speicherarrays (`RAID 0`, `RAID 1`, `RAID 5`, `RAID 6`, Hintergrund-`Scrub` und `Hot Spare`-Failover) auf exakte ganzzahlige Berechnungsmorphismen ($H_{\text{proc}} = 0$) abbildet. Durch den Ersatz synthetischer `TDP × Auslastung`-Näherungen (Telemetrie-Upgrade `Phase 0`) und fester Teststrings (`"mill-core-step-canonical"`) durch **Live-Ausführung auf Multi-Hersteller-Hardware (`Phase 1`)** über drei physische Siliziumarchitekturen hinweg (**`Apple M3 Ultra`** unter `arm64` macOS mit wurzellosem `IOReport` über `macmon pipe`, **`AMD Ryzen AI Max+ 395`** unter `x86_64` Linux mit `RAPL` `energy_uj` + `amdgpu` hwmon sowie **`Intel Core i9-13900H`** unter `x86_64` Linux mit `RAPL` `energy_uj`) geben alle fünf evaluierten Workloads (`W1` kanonischer `(3,4,5)`- und anhaltender `8`-Tripel-Pythagoras-Givens-Butterfly, `W2` `512×512` `int8`/ternäre `GEMM`, `W3` gekachelte `GEMM` im Maßstab `4096` und `W4` autoregressives `64`-Token-Decoding) über alle drei Chiphersteller hinweg **`100%` identische `SHA-256`- und `BLAKE3`-Digests** aus, während sich die Energiegewinner über Workload-Formen hinweg um **`4.4×` bis `6.0×`** umkehren. Über je **`10,000` deterministische Fehlerinjektionsläufe pro Hypothese (`H0` bis `H4` sowie Negativkontrolle)** hinweg senken eskalierende `Compare-3 -> 3-of-5`-Quoren (`H0`) die `Always-5`-Energie um **`39.90%` homogen / `72.89%` joule-sortiert** (`0 / 10,000` übersehene Fehler); Reed-Solomon-`MDS`-codierte `GEMM` (`H1`) läuft bei **`0.301×` ($K=8, N=12$) und `0.400×` ($K=4, N=8$)** der Energie einer Fünffach-Spiegelung (`0 / 10,000` übersehene byzantinische oder Löschungs-Korruptionen); Post-Commit-Freivalds-Prüfungen mit geheimer Saat (`H2`) fangen **`10,000 / 10,000` (`100%`)** im Nullraum gefälschter Matrizen ab, die festvektorbasiertes Huang-Abraham-`ABFT` täuschen (`100%` falsche Akzeptanz), bei **`1.0057×`** ($n = 4096$) Einzellaufenergie; capability-dimensioniertes `LP`-Striping (`H3`) erklärt die `3`-Knoten-Verlangsamung von `mac-ssi` (`40 -> 22 tok/s`) bei lockerer Kapazität und spart **`45.02%` Energie (`2.53×` schnellere Gesamtlaufzeit)** gegenüber Gleichverteilung bei knappen Fristen; Einzelchip-`1.5×`-Schocks (`H4`) folgen der exakten Pool-Schranke $1 + 0.5/N$ (**`+10.00%` bei $N = 5$** vs. `+50.0%` Einzelchip, `100%` Digest-Invarianz); und ein `7`-stufiger geordneter Policy-Compiler lenkt **`10,000 / 10,000`** verzweigte Parser-/Commit-Kernels strikt auf `parity_eligible = false`.

| Kennzeichnung | Epistemischer und telemetrischer Geltungsbereich (`measured_j ⊥ reported_j ⊥ est_j ⊥ unmetered`) |
| :--- | :--- |
| **Gemessen (Live-Flotte)** (`Measured (Live Fleet)`) | Reproduzierbare Ausführungen von Open Interface Engineering mit kryptographischen Prüfsummen (`SHA-256` + `BLAKE3`). Hardwaretelemetrie in dieser Studie gehört strikt zu `reported_j` (`macOS` wurzelloses `IOReport` über `macmon pipe` auf `Apple M3 Ultra`; `Linux` `powercap` `intel-rapl:0/energy_uj` und `amdgpu` hwmon auf `AMD Zen 5` und `Intel Core i9-13900H`), niemals summiert oder vermengt mit externem DC-Shunt-`measured_j` (`TI INA238` auf `Jetson Thor`), `SPICE`-Modell-`est_j` oder `unmetered` Software-Replays. |
| **Literatur / Berichtet** (`Literature / Reported`) | Begutachtete System-, Fehlertoleranz- oder Schaltungsmessungen externer Autoren auf deren eigenen Prüfständen (`uBFT`, `Chop Chop`, `Contagion`, `HeteroMosaic`, `ParaVerser`, `MEEK`, `CENTAUR`, `Occamy`). |
| **Herstellerangabe** (`Company-reported`) | Von Anbietern offengelegte Siliziumspezifikationen, Preise oder Rack-Hüllkurven (`Apple`, `AMD` / `Taalas`, `Marvell` / `Penguin Solutions`), wobei unverifizierte informelle Angaben explizit markiert werden, wo Primärquellen fehlen. |
| **Projektion** (`Projection`) | Analytische Skalierungsschranken unter ausgewiesenen Parametern (etwa Generationssprung von `Apple M6` oder demographische Nenner Mitte 2026 aus `UN WPP 2024`). |

---

<div id="1-ownership-capability-boundaries-and-forty-years-of-single-system-image-lessons" class="anchor-alias" aria-hidden="true"></div>

## 1. Eigentum, Capability-Grenzen und vierzig Jahre Lehren aus Single-System-Image-Architekturen

<div id="11-why-compute-access-beats-artificial-moatsand-how-private-data-changes-the-cost-equation" class="anchor-alias" aria-hidden="true"></div>

### 1.1 Warum Rechenzugang künstliche Burggräben schlägt, und wie private Daten die Kostengleichung verändern

Rechenorchestrierung als proprietäre Rentenabschöpfungsschicht zu behandeln, wiederholt den Kernfehler des Cloud-Lock-ins: Nutzer geben die Kontrolle über ihre Hardware wie auch ihren privaten Kontext auf, um Batch-Endpunkte zurückzumieten. In der Liquid-Silicon-Architektur ist **Rechenzugang das Produkt und kein Burggraben**:

1. **Im Eigentum stehende Hardware bleibt unter lokaler Eigentümersouveränität.** Die Teilnahme an einem Haushalts-, Labor-, Unternehmens- oder Bürgerpool überträgt niemals Root-Zugangsdaten oder umgebende `POSIX`-Dateisystemsichtbarkeit. Jeder Teilnehmer behält jederzeit das einseitige Widerrufsrecht (`revoke_cdt_and_zeroize`).
2. **Standardmäßig abweisende Capability-Sandboxes sind die einzige Planungseinheit.** Arbeit trifft ausschließlich als begrenzte `64`-Byte-`LIQB1`- ([`/papers/liquid-language/`](/papers/liquid-language/)) oder `WAIOS-SLS-ZC1`-Morphismen ([`/papers/liquid-silicon/`](/papers/liquid-silicon/)) ein, die in `seL4`-Schutzdomänen (`perms = "r"` auf Eingabe-Extents, null umgebende Netzwerk-Sockets) oder deterministischen `wasm32-wasip1`-Kapseln laufen.
3. **Offene Thermodynamik privater Daten (`10^3×-10^5×` Kryptographiesteuer vs. `~1.01×` lokales Verify-First).** Sind Eingaben öffentlich oder innerhalb der vertrauenswürdigen lokalen Flotte eines Eigentümers geteilt (etwa Macs und Linux-Workstations eines Studios), wird Arbeit frei per `MDS`-Parität oder eskalierenden Quoren über Knoten geschichtet. Enthalten Eingaben sensible persönliche, klinische oder sensorische `BCI`-Zustände ([`/papers/sensory-channel-collapse-bci-intent/`](/papers/sensory-channel-collapse-bci-intent/)), gibt das Auslagern roher Shards an nicht vertrauenswürdige Drittknoten Klartext preis, während das Einkapseln dichter `GEMM` in vollhomomorphe Verschlüsselung (`FHE`) oder Zero-Knowledge-ML-Beweise (`zkML`) Energie und Latenz um **$10^3\times$ bis $10^5\times$** aufbläht [1]. Computational RAID benennt diese Grenze offen, statt sie zu verbergen: Private Workloads verbleiben auf eigentümergeführter Hardware (unter Nutzung öffentlicher Gewichte oder über `CAS` bezogener öffentlicher Mill Cores) und stützen sich auf lokales `~1.01×`-Freivalds-Scrubbing oder Trusted-Enclave-Capability-Isolation, statt `10,000×` Prover-Joules auf nicht vertrauenswürdigen Peers zu verbrennen.

<div id="12-historical-audit-nine-single-system-image-ssi-and-pool-architectures-19852026" class="anchor-alias" aria-hidden="true"></div>

### 1.2 Historisches Audit: Neun Single-System-Image- (`SSI`) und Pool-Architekturen (`1985-2026`)

Vor dem Entwurf eines verteilten Rechenpools müssen fünfzig Jahre Betriebssystemgeschichte ehrlich bilanziert werden. Jedes System, das versuchte, getrennte Rechner über Standardleitungen einheitliches Nanosekunden-RAM vortäuschen zu lassen, prallte gegen dieselbe physikalische Wand; jedes System, das Bestand hatte, respektierte explizite Kopplungsgrenzen:

| System & Epoche | Architektonischer Mechanismus | Wo es erfolgreich war | Warum es stockte oder wo seine physikalische Grenze liegt |
| :--- | :--- | :--- | :--- |
| **`MOSIX`** (`1985-2018`) [2] | Kernel-transparente UNIX/Linux-Prozessmigration (`fork` + dynamischer Lastausgleich) | Grobe CPU-gebundene Batch-Prozesse migrierten sauber über Universitätscluster | Shared-Memory-Threads, `mmap`-Regionen, GPU-Kontexte und aktive `IPC`-Sockets banden Prozesse an ihren Heimatknoten |
| **`Sprite`** (`UC Berkeley`, `1988`) [3] | Gemeinsames Netzwerkdateisystem + Prozessverdrängung/-migration auf freie Desktop-Workstations | Erntete ungenutzte Workstation-Zyklen mit schnellem Fern-Dateicaching | Jeder entfernte Systemaufruf wurde an die Heimat-Workstation zurückgeleitet, was bei I/O-intensiven Lasten Koordinationsengpässe erzeugte |
| **`Amoeba`** (`1990`) [4] | Mikrokernel + kryptographische Capability-Objekte + gemeinsamer Rack-Prozessorpool | Saubere Capability-Sicherheit (`Port + Rechte + zufälliges Prüffeld`) und schnelles `RPC` | Erforderte die Aufgabe von `POSIX`-Anwendungen; fehlte kopierfreier Beschleunigerspeicher oder algebraische Fehlercodierung |
| **`Plan 9`** (`Bell Labs`, `1990-1995`) [5] | Pro-Prozess-Namensräume, die entfernte `CPU`-, Speicher- und Geräteserver über `9P` einhängen | Überlebte konzeptionell in Linux-Namensräumen und `WASI` durch explizite Verteilung | Versuchte nie Sub-Kernel-Tensor-Sharding, GPU-Working-Set-Planung oder byzantinische Siliziumverifikation |
| **`Kerrighed` / `OpenSSI`** (`2001-2010`) [6] | Vollständige Illusion eines einzigen Linux-Kernels (`PID`s, `IPC`, Software-Seitenfehler-`DSM`) | Führte unmodifizierte Multiprozess-Skripte als eine virtuelle Maschine aus | Kollabierte unter tiefgreifenden Linux-Kernel-Patch-Änderungen und `4 KB`-Seitenfehler-Ping-Pong (`false sharing`) über Ethernet |
| **`SGI Altix`** (`NUMAlink`, `2003-2011`) | Proprietäre hardware-cachekohärente `ccNUMA`-Fabric über Hunderte von Sockeln | Sub-Mikrosekunden-Zugriffe auf entfernte Cache-Zeilen für `HPC`-Shared-Memory-Codes | Extreme Kosten der proprietären Fabric und **null Fehlerisolation**: ein einziger unbehebbarer `ECC`- oder Kernel-Fehler riss das gesamte Multi-Rack-`SSI` nieder |
| **`HTCondor`** (`1988-heute`) [7] | ClassAd-Capability-Vermittlung + Gesamtjob-Checkpointing/Migration auf freie Maschinen | `38`-jährige Produktionslebensdauer in Nationallaboren für grobe unabhängige Jobs | Plant ganze Jobs (`Minuten-Stunden`), keine interaktive Subsekunden-Inferenz oder codierte Matrixkacheln |
| **`BOINC`** (`2004-heute`) [8] | Planetarer Freiwilligen-Pool mit redundanter Multi-Host-Replikation (`Compare-2/3`) | Validierte das Bündeln nicht vertrauenswürdiger Verbraucherhardware über Millionen Hosts | Beschränkt auf embarrassingly parallel Tasks; IEEE-754-Gleitkommaabweichungen erzwangen unscharfe Ad-hoc-Validatoren (`homogeneous redundancy`) |
| **`mac-ssi`** (`OpenIE`, `2026`, `Measured`) | `ssi run` Gesamtprozess-Versand; `ssi serve` Metal-Working-Set-Shard-Planer (`75%-93%` `RAM`); `ssi-memory` `SIGBUS` `MOESI` `DSM`; `g52` Einzelknoten-Metal-Engine | `608 GB` `4`-Mac-Pool; `120B-Q3` bei **`40 tok/s` (`1`-Knoten `M3 Ultra`)** & `22 tok/s` (`3`-Knoten); `MOESI` `DSM` hardwareverifiziert bei **`177 MB/s`**; `g52` `DSA`-Einzelknoten-Kernelgeschwindigkeit | Bewies empirisch, dass das Zerlegen eines `66 GB`-Modells, das in `1` Knoten passt, über `3` Knoten **`45%` Geschwindigkeit verliert (`40 -> 22 tok/s`)**, und `177 MB/s` `TCP`-`DSM` **`14,124×` unter** `2.5 TB/s` `UltraFusion` liegt |

Das historische Urteil ist eindeutig: **`mac-ssi`s Einzelknoten-Metal-Engine `g52` und grobe `ssi run`-Platzierung sind aus exakt demselben physikalischen Grund erfolgreich wie `Plan 9`, `HTCondor` und `BOINC`, während naives `3`-Knoten-Pipeline-Sharding eines `1`-Knoten-residenten Modells aus exakt demselben Grund Tempo verliert, aus dem `Kerrighed`s Seitenfehler-`DSM` festfuhr.** Die Physik der Verbindungen verbietet es, ein `10 GB/s`-Kabel wie `2,500 GB/s`-Silizium zu behandeln.

---

<div id="2-computational-raid-matrix-granularity-boundaries-and-freedom-to-operate" class="anchor-alias" aria-hidden="true"></div>

## 2. Computational-RAID-Matrix, Granularitätsgrenzen und Handlungsfreiheit (FTO)

<div id="21-mapping-storage-raid-onto-exact-ring-computational-morphisms" class="anchor-alias" aria-hidden="true"></div>

### 2.1 Abbildung von Speicher-RAID auf berechenbare Morphismen über exakten Ringen

Klassisches Speicher-RAID (Patterson, Gibson und Katz, 1988 [9]) ersetzte einzelne teure Großrechner-Platten durch Arrays handelsüblicher Laufwerke unter expliziten Regeln für Striping, Spiegelung, Parität und Scrubbing. Die Verallgemeinerung von RAID von passiven Byteblöcken auf aktive **Berechnungsmorphismen** $y = F(x)$ erfordert eine grundlegende Voraussetzung aus Liquid Silicon ([`/papers/liquid-silicon/`](/papers/liquid-silicon/)): **exakte Ganzzahl-/Rationalringe ($H_{\text{proc}} = 0$)**, sodass unabhängige Siliziumhersteller bei identischen Eingaben bitidentische Ausgaben liefern. Sobald $H_{\text{proc}} = 0$ gilt, entstehen sechs eigenständige **Computational-RAID**-Stufen (`Abbildung 1`):

| Computational-RAID-Stufe | Speicher-Analogon | Rechenmechanismus über $H_{\text{proc}} = 0$-Morphismen | Byzantinische / Nachzügler-Toleranz | Nominelle Rechenenergie vs. `1×`-Einzellauf | Zulässige Kernelklasse |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **`RAID 0`** · *Capability-`LP`-Stripe* | Block-Striping | Unabhängige Kacheln/Batches $x_i$ per linearem Programm $\min \sum x_i (e_{\text{comp},i} + e_{\text{move},i})$ u. d. N. $x_i / r_i \le D$ aufteilen | $f = 0$ (Frist- & Speicherüberlauf-Beschleuniger; mit `Scrub` oder `RAID 5` paaren) | `1.00×` lokal; `1.05×` bei engem $D$ (`45.0%` unter Gleichverteilung) | Datenparallele Kacheln, Batch-Prefill oder Modelle größer als das Working-Set eines Hosts ($W_{\text{mem}} > M_1$) |
| **`RAID 1`** · *Eskalierendes Quorum* | Plattenspiegelung | `Compare-3` über 3 verschiedene Hersteller; Eskalation auf `3-of-5` (`resolve_bft_quorum_5`) nur bei Digest-Abweichung | Heilt $f = 2$ beliebige oder kolludierende byzantinische Fehler (`2f + 1 = 5`-Pool) | **`3.005×`** (`39.9%` homo / **`72.9%` hetero** Ersparnis vs. `5.0×` `Always-5`) | **Universell** über alle deterministischen Kernels einschließlich verzweigter Parser, `SAT`/`LRAT`-Gates und `seL4`-Commits |
| **`RAID 5`** · *`MDS`-codierte Parität* | Einfach-/Mehrfach-Paritätsstreifen | Systematische Reed-Solomon-/Cauchy-`MDS`-Zeilenblockcodierung $N = K + 2f$ über $\mathbb{F}_{2^{61}-1}$ [10, 11] + Berlekamp-Welch-Decodierung [12] | Heilt $f$ unbekannte byzantinische Korruptionen **oder** $2f$ Nachzügler-Auslöschungen mit `0` Wiederholungen | **`1.503×`** ($K=8,N=12$) bis **`2.002×`** ($K=4,N=8$) bei $f = 2$ | Lineare und bilineare Operatoren (`int8`- / ternäre `GEMM`, Faltungen, `KV`-Projektionen; $\deg = 1$) |
| **`RAID 6`** · *Lagrange-`LCC`* | Duale / verallgemeinerte Polynomparität | `Lagrange Coded Computing` [13], Auswertung eines Polynoms vom Grad $\deg$ $F$ an $N \ge (K-1)\deg + S + 2A + 1$ Punkten | Heilt gleichzeitig $A$ byzantinische Angreifer **und** $S$ Nachzügler | **`2.750×`** bei $K=4, \deg=2, A=2, S=0$ ($N = 11$) | Polynomiale Kernels beschränkten Grades ($\deg = 2$ quadratische Norm / Bilinearformen; Wechsel zu `RAID 1` bei $\deg \ge 3$) |
| **`Scrub`** · *Freivalds mit geheimer Saat* | Hintergrund-Medienprüfung | Ein Worker berechnet $C = AB$; Verifizierer prüft $A(Br^{(t)}) \equiv Cr^{(t)} \pmod{2^{61}-1}$ für $2f+1$ geheime Post-Commit-Saaten [14] | Fängt **jede** gefälschte Matrix mit Wahrscheinlichkeit $1 - (2^{61}-1)^{-(2f+1)}$ ab, Eskalation bei Fehlschlag | **`1.0057×`** ($n = 4096$) bis **`1.031×`** ($n = 512$) bei $p_{\text{fault}} = 10^{-3}$ | Asymmetrische rechenintensive, prüfgünstige Aufgaben (`GEMM`, `SAT`->`LRAT`, Synthese->`CEGIS`-Zeugenprüfung) |
| **`Hot Spare`** · *`CAS`-Replay & Schild* | Ersatzlaufwerk-Wiederaufbau | Inhaltsadressierte `BLAKE3`-`WAIOS-SLS-ZC1`-Extents (`2.92 ns`-Bindung) + heterogene Poolsubstitution $1 + (\alpha - 1)/N$ | Sofortiges zustandsloses Failover zwischen `ARM64`- und `x86_64`-Knoten | `0` Standby-Rechenlast; $1 + 0.5/N$ Flotten-Varianzschild | Zustandslose oder per Checkpoint gesicherte Mill Cores, verfestigte `SLS`-Skills und disaggregierte `WLIQKV01`-Caches |

![Abbildung 1: Taxonomie des Computational RAID, Energiemultiplikatoren und vierstufige Ausführungsgranularität](/figures/computational-raid/raid-compute-taxonomy-and-granularity.svg)

<div id="22-four-level-coupling-granularity-principle-instruction--kernel--function--program" class="anchor-alias" aria-hidden="true"></div>

### 2.2 Vierstufiges Kopplungsgranularitätsprinzip (`Instruction / Kernel / Function / Program`)

Ob ein Computational-RAID-Primitiv gewinnt oder verliert, wird durch das Verhältnis von arithmetischer Arbeit zu Verbindungstransfer über vier physikalische Granularitäten bestimmt:

1. **Ebene 1: Instruktion / Cache-Zeile / Seitenfehler-`DSM` (`< 1 ns` Berechnung vs. `10-200 µs` Leitungsfehler):** Ein `Apple M3 Ultra` bewegt Daten über seinen On-Package-`UltraFusion`-Interposer mit **`2,500 GB/s`** (`2.5 TB/s`). Ein direktes `Thunderbolt-5`-Kabel (`TB5`) liefert `80 Gbps` (**`10 GB/s` pro Richtung**, ein **`250×`-Bandbreitenabfall**), `USB4` (`30 Gbps`) liefert **`3.75 GB/s`** (`667×`-Abfall), und `mac-ssi`s `SIGBUS`-`MOESI`-Seitenfehler-`DSM` über `IP`/`TCP` erreicht **`177 MB/s`** (**`14,124×` unter `UltraFusion`**). Folglich gehört Fehlertoleranz auf Instruktionsebene strikt auf den Die via `6`-Kanal-`RRNS`-Moduli $\{241, 247, 251, 253, 255, 256\}$ ([`/papers/liquid-silicon/`](/papers/liquid-silicon/)), niemals auf Netzwerk-Sockets.
2. **Ebene 2: Grober Operator-Kernel (`n >= 4096` `GEMM`-Kachel oder Kapazitätsüberlauf-Schicht):** Eine $n \times n$-`GEMM` führt $2n^3$ Operationen über $3n^2$ Bytes aus ($O(n)$ arithmetische Intensität). Sharding über `TB5` oder `USB4` verliert Geschwindigkeit und Energie, sobald das Modell bereits in das GPU-Working-Set eines Hosts passt (`mac-ssi` `120B-Q3` `40 -> 22 tok/s`), gewinnt aber entscheidend, wenn entweder **Speicherkapazität überläuft** ($W_{\text{mem}} > M_1$, etwa `400B-600B`-Modelle über `608 GB`) oder eine **knappe Latenzfrist** ($D < W / r_1$) parallelen Kacheldurchsatz kombiniert mit `Scrub` (`Freivalds`) oder `RAID 5` (`MDS`-Parität) verlangt.
3. **Ebene 3: Capability-Funktion / Skill-Morphismus (`LIQB1`- / `WAIOS-SLS-ZC1`-Sandbox):** Eigenständige Morphismen (`64 B` bis `256 KB` Eingaben, `32 B` `BLAKE3`-Belege) innerhalb von `seL4`-Schutzdomänen oder `WASI`-Kapseln bilden den **primären Optimalbereich** für eskalierende `RAID 1`-Quoren, spekulative $K = 4$-Fortsetzungen und `Hot Spare`-ISA-übergreifendes Replay.
4. **Ebene 4: Ganzes Programm / Batch-Arbeitspaket (`ssi run`, `HTCondor`, `BOINC`):** Null Netzwerkbarrieren während der Ausführung; die Platzierung ganzer Jobs auf dem energieärmsten freien Host verursacht nahezu null Verbindungs-Overhead.

<div id="23-freedom-to-operate-fto-boundary-storageserver-rais-vs-algebraic-coded-compute" class="anchor-alias" aria-hidden="true"></div>

### 2.3 Freedom-to-Operate- (`FTO`) Grenze: Speicher-/Server-`RAIS` vs. algebraisch codiertes Rechnen

Eine klare technische und rechtliche Abgrenzung trennt Speicher-/Appliance-Serverredundanz von algebraischem Computational RAID:

- **Speicher- und virtuelle Server-Appliance-Redundanz (`RAIS`):** Das erteilte Patent `US 12,710,880 B2` sowie die Fortsetzung `US 2026/0377069 A1`, übertragen an *Deeply Human Inc.* („Redundant Array of Independent Servers“), behandeln das Verteilen und Rekonstruieren **gespeicherter Datenblöcke, virtueller Server-Zustandsvolumes und Speichercontroller-Paritätsstreifen** über vernetzte Server-Appliances als Hardware-/Speicher-Failover-Ersatz für festplattenbasiertes RAID.
- **Algebraisches Computational RAID auf Exaktring-Morphismen:** Keines der Primitive in dieser Studie verteilt passive Plattenvolumes oder VM-Blockabbilder in Streifen. Stattdessen stützt sich Computational RAID direkt auf **jahrzehntealte gemeinfreie mathematische Informatik**: randomisierte polynomiale Matrixidentitätsprüfung (`Freivalds`, `1979` [14]), endliche-Körper-Polynominterpolation und Fehlerlokalisierungsdecodierung (`Reed & Solomon`, `1960` [10]; `Berlekamp & Welch`, `1986` [12]), Matrix-Prüfsummen-`ABFT` (`Huang & Abraham`, `1984` [15]), MDS-codierte verteilte lineare Algebra (`Lee et al.`, `2018` [11]), `Lagrange Coded Computing` (`Yu et al.`, `2019` [13]) sowie formal verifizierte Capability-Mikrokernel (`seL4`, `Klein et al.`, `2009` [16]). Der Betrieb über zustandslosen capability-begrenzten Morphismen mit `BLAKE3`-Belegprüfung und Landauer-Energieplanung besetzt eine orthogonale, im Stand der Technik verankerte mathematische Domäne.

---

<div id="3-thermodynamic-selection-rule-crossover-inequalities-and-the-7-step-policy-compiler" class="anchor-alias" aria-hidden="true"></div>

## 3. Thermodynamische Auswahlregel, Übergangsungleichungen und der 7-stufige Policy-Compiler

<div id="31-landauer-multiple-objective-equations-12-and-three-exact-crossover-inequalities" class="anchor-alias" aria-hidden="true"></div>

### 3.1 Landauer-Multiplikator-Zielfunktion (`Gleichungen 1-2`) und drei exakte Übergangsungleichungen

Um Fehlertoleranzverfahren ohne willkürliche Heuristiken zu ordnen, wird jedes Kandidatenverfahren $s$, das den Zielvertrag für Fehler/Nachzügler $(f, S)$ und die Vertraulichkeitsgrenze $\mathcal{C}$ erfüllt, mit seinem dimensionslosen **Landauer-Multiplikator** $\Lambda_s$ relativ zur `CODATA 2022`-Raumtemperatur- (`300 K`) Bit-Commit-Untergrenze ($k_B T_{\text{amb}} \ln 2 = 2.870979\text{ zJ/bit}$) [17] bewertet:

$$
\Lambda_s = \frac{E_s}{B \cdot k_B T_{\text{amb}} \ln 2} \tag{1}
$$

wobei $B$ die Anzahl an den Aufrufer festgeschriebener nutzbarer Ausgabebits und $E_s$ die erwartete Gesamtenergie des Verfahrens $s$ innerhalb einer einzigen homogenen Telemetrieklasse (`measured_j`, `reported_j` oder `est_j`) bezeichnet. Unter den gültigen Verfahren $\mathcal{S}_{\text{valid}}(f, S, \mathcal{C})$, die die Restobergrenze unbemerkter Fehler $\varepsilon_{\text{accept}}$ und die Latenzfrist $D$ einhalten, löst das optimale Verfahren $s^*$:

$$
s^* = \arg\min_{s \in \mathcal{S}_{\text{valid}}(f, S, \mathcal{C})} \Lambda_s \quad \text{subject to} \quad P_{\text{undetected}}(s) \le \varepsilon_{\text{accept}}, \quad T_{\text{makespan}}(s) \le D \tag{2}
$$

Die Auswertung von Gleichung `(2)` ergibt **drei geschlossene Übergangsungleichungen** (`/data/liquid-raid/policy-compiler-and-landauer.json`):

1. **Ungleichung 1: Verify-First (`Scrub`) dominiert codierte Parität (`RAID 5`), sobald eine günstige asymmetrische Prüfung existiert:**
   $$E_{\text{single}} + (2f + 1)E_{\text{verify}} + p_{\text{fault}} E_{\text{recover}} < \frac{K + 2f}{K} E_{\text{single}} + E_{\text{encode}} + p_{\text{fault}} E_{\text{decode}}$$
   Für eine $n \times n$-`GEMM` bei $n = 4096$, $f = 2$ und $p_{\text{fault}} = 10^{-3}$ kosten $(2f+1) = 5$ Freivalds-Prüfungen $\frac{15}{4096} E_{\text{single}} = 0.00366 E_{\text{single}}$ zuzüglich $0.002 E_{\text{single}}$ erwarteter Wiederherstellung = **`1.0057×`** und schlagen damit $K = 8, N = 12$ `MDS` (`1.503×`) um **`33.1%`** sowie statische `5`-fach-Spiegelung (`5.000×`) um **`79.89%`**.
2. **Ungleichung 2: Codierte Parität (`RAID 5` / `RAID 6` `LCC`) dominiert eskalierende Spiegelung (`RAID 1`), wenn Verifikation Neuauswertung erfordert und der Polynomgrad $\deg$ klein ist:**
   $$\frac{(K - 1)\deg + S + 2f + 1}{K} E_{\text{single}} + E_{\text{codec}} < \Bigl(3 + 2\bigl(1 - (1 - p_{\text{fault}})^3\bigr)\Bigr) E_{\text{single}}$$
   Existiert kein subkubischer Verifizierer (etwa bei Matrix-Vektor-Strömen oder mehrschichtigen Polynomblöcken, bei denen die Ausgabekontrolle voller Auswertung entspricht), schlagen lineares `MDS` ($\deg = 1, S = 0, f = 2 \implies (K+4)/K = 1.50\times\text{--}2.00\times$) und quadratisches `LCC` ($\deg = 2, K = 4, f = 2 \implies 11/4 = 2.75\times$) `Compare-3 -> 5` (`3.005×`), während kubische oder höhere Polynome ($\deg \ge 3 \implies 14/4 = 3.50\times > 3.005\times$) sowie nicht-polynomiale Verzweigungen zur **eskalierenden `RAID 1`-Spiegelung** wechseln.
3. **Ungleichung 3: Capability-`LP`-Striping (`RAID 0`) greift ausschließlich bei Kapazitätsüberlauf oder knappen Fristen:**
   $$\text{Stripe to node } i > 1 \iff \bigl(W_{\text{mem}} > M_1\bigr) \;\lor\; \left(\frac{W}{r_1} > D\right), \quad x^* = \arg\min_{x \ge 0} \sum_{i=1}^{m} x_i (e_{\text{comp},i} + e_{\text{move},i}) \;\;\text{s.t.}\;\; \frac{x_i}{r_i} \le D,\; \sum_{i=1}^{m} x_i = W$$
   Da $\sum_i (x_i / W)(e_{\text{comp},i} + e_{\text{move},i}) \ge \min_i e_{\text{comp},i}$, senkt Striping über entfernte Links mit $e_{\text{move},i} > 0$ die unbeschränkte Energie **niemals**, wenn Knoten $1$ bereits das niedrigste $e_{\text{comp},1}$ aufweist und Frist $D$ einhält.

<div id="32-seven-step-ordered-policy-compiler-contract---energy---latency---supply" class="anchor-alias" aria-hidden="true"></div>

### 3.2 Siebenstufiger geordneter Policy-Compiler (`Contract -> Energy -> Latency -> Supply`)

Die Laufzeit übersetzt jeden `.liq`- oder `WAIOS-SLS-ZC1`-Kerneldeskriptor über eine deterministische `7`-stufige lexikographische Pipeline mit strikter Prioritätsordnung (**`1. Vertrag & Capabilities -> 2. Energie -> 3. Latenz -> 4. Versorgung`**):

1. **Schritt 1 (`Vertrags- / Capability-Gate`):** Explizite `seL4`-`CapDL`- oder `WASI`-Ressourcenschranken prüfen; umgebende `POSIX`-Autorität sofort abweisen (`admitted = false`).
2. **Schritt 2 (`Exaktring-Determinismus-Gate`):** $H_{\text{proc}} = 0$ prüfen. Gleitkomma-Kernels mit `ULP`-Assoziativitätsdrift können keine exakte herstellerübergreifende Hash-Abstimmung nutzen und werden an Einzelarchitektur-Ausführung oder Intervallschranken gebunden ([`/papers/numeric-regime-reconciliation/`](/papers/numeric-regime-reconciliation/)).
3. **Schritt 3 (`Vertraulichkeits-Gate`):** Tragen Eingaben private/sensible Kennzeichnungen, wird nicht vertrauenswürdiges externes Sharding untersagt; lokales `Scrub` auf eigener Hardware (`~1.01×`) wird gewählt, sofern kein explizites `FHE`/`zkML`-Budget ($10^3\text{--}10^5\times$) autorisiert ist.
4. **Schritt 4 (`Algebraische Linearität & Paritäts-Eignungs-Gate`):** AST-Verzweigungsentropie und Polynomgrad inspizieren. Jede datenabhängige Verzweigung (`if`, Clamp, Lookup-Table-Kontrollfluss, Tokenizer-Merge, `SAT`/`LRAT`-Schritt) erzwingt **`parity_eligible = false`** und schließt `RAID 5` sowie `RAID 6` bedingungslos aus.
5. **Schritt 5 (`Landauer-Energieminimierung`):** Unter allen Verfahren, die Schritte 1-4 passieren, wird $s^*$ mit minimalem $\Lambda_s$ gewählt (`Scrub` $<$ `MDS` $<$ `deg-2 LCC` $<$ `Escalating Compare-3->5` $<$ `Static Always-5`).
6. **Schritt 6 (`Frist-LP-Striping`):** Ungleichung 3 (`solve_capability_lp`) lösen und entfernte Knoten strikt in aufsteigender Reihenfolge von $e_{\text{comp},i} + e_{\text{move},i}$ nur so lange zuschalten, bis $D$ und $M_i$ erfüllt sind.
7. **Schritt 7 (`Multi-Hersteller-Versorgung & Hot-Spare-Diversität`):** Getrennte Siliziumhersteller (`Apple`, `AMD`, `Intel`, `NVIDIA`, `Qualcomm`) unabhängigen Quorum-Slots zuweisen, sodass kein korreliertes mikroarchitektonisches Erratum und kein Einzelchip-Lieferengpass den Pool gefährdet.

---

<div id="4-live-three-vendor-hardware-execution-phase-0-telemetry--phase-1-digests" class="anchor-alias" aria-hidden="true"></div>

## 4. Live-Ausführung auf Hardware dreier Hersteller (`Phase 0`-Telemetrie & `Phase 1`-Digests)

<div id="41-replacing-tdp--utilization-phase-0-and-fixture-strings-phase-1-on-live-fleet-metal" class="anchor-alias" aria-hidden="true"></div>

### 4.1 Ersatz von `TDP × Auslastung` (`Phase 0`) und Teststrings (`Phase 1`) auf realer Flottenhardware

Frühere vorläufige Cluster-Schätzungen näherten Energie oft über `TDP × Auslastung` an und testeten eigenständige `#![no_std]`-Quorum-Kombinatoren in `ucb-silicon` auf deterministischen Teststrings (`"mill-core-step-canonical"`). Um beide Lücken gleichzeitig zu schließen:

- **`Phase 0` (Wurzellose Hardwarezähler-Telemetrie):** Unter `macOS arm64` streamt unser Harness `100 ms` `IOReport`-Hardware-Energietelemetrie ohne Root-Rechte über `macmon pipe` (`chip_power`, `cpu_power`, `gpu_power`, `sys_power` -> `reported_j`). Unter `Linux x86_64` liest es vor und nach Kernelausführung exakte Paket-Mikrojoule-Hardwarezähler aus `/sys/class/powercap/intel-rapl:0/energy_uj` zusammen mit `25 ms` `/sys/class/hwmon/*/power1_average` `amdgpu`-Telemetrie (`reported_j`) und bereinigt alle temporären Kompilationsartefakte in `/tmp` beim Beenden.
- **`Phase 1` (Live-Ausführung `W1`-`W4` über drei Hersteller & Quorum):** Am `2026-12-03 UTC` liefen identische C11-Ganzzahl-Kernels (`-O3`, natives `ARM64 NEON` mit `Apple clang 21.0.0` vs. `x86_64 AVX2` mit `Ubuntu clang 21.1.8`) live per `SSH` über drei physische Rechner dreier konkurrierender Siliziumhersteller (`/data/liquid-raid/live-cross-vendor-digests.json`):
  1. **Hersteller 1 (`Apple`):** `Mac-Studio-M3-Ultra-256GB.local` (`Darwin 27.2.0 arm64`, **`Apple M3 Ultra`**, `256 GiB` `UMA`).
  2. **Hersteller 2 (`AMD`):** `framework-128gb-0001` (`Linux 7.0.0-44-generic x86_64`, **`AMD Ryzen AI Max+ 395 w/ Radeon 8060S`**, `128 GiB`).
  3. **Hersteller 3 (`Intel`):** `djc-asus-rog` (`Linux 7.0.0-43-generic x86_64`, **`13th Gen Intel Core i9-13900H`**).

| Live-Workload (`Phase 1`) | `Apple M3 Ultra` (`arm64` `IOReport` `reported_j`) | `AMD Ryzen AI Max+ 395` (`x86_64` `RAPL` `reported_j`) | `Intel Core i9-13900H` (`x86_64` `RAPL` `reported_j`) | Live-3-Hersteller identisches `BLAKE3` & `SHA-256` (`0`-Bit-Drift) |
| :--- | :--- | :--- | :--- | :--- |
| **`W1` Kanonischer `(3,4,5)`-Butterfly** (`dim = 4096`, `12` Schichten, `32 KB`) | **`0.027 ms`** (`0.0028 J` `reported_j`) | `0.095 ms` (`0.0888 J` `reported_j`) | `0.075 ms` (`0.1182 J` `reported_j`) | `BLAKE3`: `bd46d6925ab260c7...` · `SHA-256`: `e9a284015ea76a99...` (**3/3 + Python exakt**) |
| **`W1` Anhaltender `8`-Tripel-Butterfly** (`dim = 4096`, `25,000` verkettete Läufe) | **`906.69 ms`** (**`99.31 J`**, `3.97 mJ/Lauf`) | `5,737.56 ms` (`331.15 J`, `13.25 mJ/Lauf`) | `5,509.07 ms` (`307.61 J`, `12.30 mJ/Lauf`) | `BLAKE3`: `8211a656f4e2e71d...` · `SHA-256`: `572ddcff86c5ac60...` (**3/3 exakt**) |
| **`W2` `Int8 × Ternary GEMM`** (`n = 512`, `160` Läufe, `1.05 MB`) | **`360.31 ms`** (**`37.65 J`**, **`0.235 J/GEMM`**) | `2,822.83 ms` (`224.79 J`, `1.405 J/GEMM`) | `3,092.31 ms` (`105.98 J`, `0.662 J/GEMM`) | `BLAKE3`: `b65079d3e187634f...` · `SHA-256`: `97727dd81e7eefdd...` (**3/3 exakt**) |
| **`W3` Gekachelte `Int8 × Ternary GEMM`** (`512 × 4096 × 4096`-Kachel, `2` Läufe, `8.39 MB`) | **`391.41 ms`** (**`37.33 J`**, **`18.66 J/Kachel`**) | `2,129.22 ms` (`130.59 J`, `65.30 J/Kachel`) | `2,478.74 ms` (`109.73 J`, `54.86 J/Kachel`) | `BLAKE3`: `b607557df922a974...` · `SHA-256`: `f15262d9b22491bf...` (**3/3 exakt**) |
| **`W4` `64`-Token-Mill-Core-Decode** (`d = 512`, `vocab = 4096`, `120` Ströme = `7,680` tok) | `8,981.39 ms` (`922.39 J`, `120.1 mJ/tok`) | `5,761.30 ms` (`363.51 J`, `47.3 mJ/tok`) | **`5,167.70 ms`** (**`209.30 J`**, **`27.3 mJ/tok`**) | `BLAKE3`: `18db1da15ca03b7f...` · `SHA-256`: `de87a83f8651ec3a...` (**3/3 exakt**, Tokens `[8,7,7,0,0,9,8,12...]`) |

Zwei empirische Ergebnisse treten unmittelbar hervor (`Abbildung 2`):

1. **Echter 3-Hersteller-`3-of-4`- ($f = 1$) und `3-of-5`-Quorum-Abschluss ($f = 2$, `10,000 / 10,000` Versuche):** Da `Apple`, `AMD` und `Intel` unabhängig identische `256`-Bit-Digests über alle fünf Workloads erzeugen (und `W1` Spur für Spur mit einer unabhängigen reinen Python-Referenz übereinstimmt: `[497, 2661, -3975, 12552, -44752, -1273, -17272, 71496]`), heilt die direkte Einspeisung dieser drei physischen Live-Hersteller-Digests in `resolve_bft_quorum_4` (`3` Live-Hersteller + `1` byzantinischer Fehler) und `resolve_bft_quorum_5` (`3` Live-Hersteller + `2` gleichzeitige kolludierende oder unabhängige byzantinische Fehler) **`10,000 / 10,000` (`100.0%`)** zufälliger Slot-Permutationen, während `100%` aller `2-of-4`-Spaltungen und `2-of-5`-Dreifehlerbrüche abgewiesen werden.
2. **Live-Beweis, dass Peak-`TOPS` über Workload-Formen hinweg versagen:** `Apple M3 Ultra` dominiert `SIMD`-vektorisierbare `GEMM`- und `4096`-breite Butterfly-Workloads (`W1`-`W3`) mit **`5.4×` bis `7.8×` höherer Echtzeitgeschwindigkeit** und **`3.3×` bis `6.0×` niedrigerem `reported_j`** (`0.235 J` vs. `1.405 J` bei `W2`). Doch bei `W4`, einer strikt einkernigen seriellen autoregressiven Schleife, die durch `64`-Bit-abschneidende Ganzzahldivision begrenzt ist, schlagen hoch taktende `x86_64`-Kerne (`Intel Core i9-13900H` bei **`209.30 J`** und `AMD Ryzen AI Max+ 395` bei **`363.51 J`**) den `M3 Ultra` (`922.39 J`, wo das Wachhalten eines `32`-Kern-`256 GB`-`UMA`-Packages für einen einzigen skalaren Thread `~102.7 W` Chipleistung verbraucht) um **`4.41×` und `2.54×` weniger `reported_j`**. Nur live nach Workload-Form indizierte `reported_j`-/ `measured_j`-Tabellen (niemals Peak-`TOPS`) lenken sowohl `W3` als auch `W4` zu ihrem wahren Energieminimum.

![Abbildung 2: Live-Bitidentitätsbelege über drei Hersteller und H0-H4-Fehlerinjektionsbenchmarks](/figures/computational-raid/live-cross-vendor-quorum-and-falsifiers.svg)

---

<div id="5-falsifiable-evaluation-h0h4-and-negative-control-10000-trials-each" class="anchor-alias" aria-hidden="true"></div>

## 5. Falsifizierbare Evaluation: `H0`-`H4` und Negativkontrolle (`10,000` Versuche je Hypothese)

Jede Hypothese in `scripts/liquid-raid/run_computational_raid_experiments.py` (`master_seed = 20261203`, `10,000` Versuche pro Verfahren, deterministisches Replay verifiziert über `--verify-replay`) prüft ein konkretes quantitatives Kriterium:

<div id="51-h0-escalating-mirror-compare-3---escalate-5-vs-always-5" class="anchor-alias" aria-hidden="true"></div>

### 5.1 `H0` Eskalierende Spiegelung (`Compare-3 -> Escalate-5` vs. `Always-5`)

Unter einem byzantinischen Bedrohungsmodell mit $f = 2$ über einen `5`-Hersteller-Pool ist der Start mit nur `2` Replikaten unsicher gegen Kollusion, da sich zwei kolludierende byzantinische Knoten auf einen gefälschten Digest einigen könnten. Das Ausführen von **`3` unabhängigen Herstellerknoten (`Compare-3`)** schließt diese Lücke nach dem Schubfachprinzip: Sind höchstens $f = 2$ Knoten im `5`-Knoten-Pool fehlerhaft, enthält jede einstimmige Dreiergruppe mindestens $3 - 2 = 1$ ehrlichen Knoten, sodass `3`-fach einstimmige Übereinstimmung ohne falsche Akzeptanz exakt ist. Nur wenn Stufe 1 Uneinigkeit feststellt, weckt der Koordinator Knoten `4` und `5` zur Ausführung von `resolve_bft_quorum_5` (`/data/liquid-raid/h0-escalating-mirror.json`):

- **Nominelle `SDC` ($p_{\text{fault}} = 10^{-3}$):** Eskaliert in `26 / 10,000` Versuchen (`3.0052×` vs. `5.000×` homogene Energie = **`39.90%` Reduktion**, übertrifft das `>= 35%`-Gate; und **`72.89%` `reported_j`-Reduktion** [`1.196 J` vs. `4.413 J`] bei Sortierung der `3` joule-sparsamsten Flottenhosts zuerst), bei **`0 / 10,000` unentdeckten Fehlern**.
- **Feindliche `5%` kolludierende `f = 2` byzantinische Angriffe + $10^{-2}$ Zufallsfehler:** Eskaliert in `765 / 10,000` Versuchen und spart immer noch **`36.94%` homogene** sowie **`67.49%` heterogene** Energie bei **`0 / 10,000` unentdeckten Fehlern**. (In nicht-kolludierenden Pools mit $f = 1$ benötigt `Compare-2 -> Escalate-3` `2.0022` Replikate = **`49.95%` unter `4`-fach-`BFT`** und `33.26%` unter `Always-3`.)

<div id="52-h1-coded-parity-mds-coded-integerternary-gemm-over-f_261-1" class="anchor-alias" aria-hidden="true"></div>

### 5.2 `H1` Codierte Parität (`MDS`-codierte Ganzzahl-/ternäre `GEMM` über $\mathbb{F}_{2^{61}-1}$)

Das Aufteilen von `int8`-Aktivierungen $A$ in $K$ Zeilenblöcke und Auswerten polynomialer Shards $\tilde{A}_s = \sum_{m=0}^{K-1} A_m x_s^m \pmod{2^{61}-1}$ auf $N = K + 2f$ Workern ($f = 2$) lässt jeden Worker `1 / K` einer `GEMM` berechnen. Bei Rückkehr kollabiert eine frische zufällige Spaltenprojektion $r \in \mathbb{F}_{2^{61}-1}^{n}$ die Matrixsyndrome in ein 1D-Reed-Solomon-Codewort, das mittels Berlekamp-Welch-Fehlerlokalisierung (`berlekamp_welch_locate_2_errors`) gefolgt von exakter Lagrange-Interpolation gelöst wird (`/data/liquid-raid/h1-coded-matmul-mds.json`):

- **`K = 4, N = 8` ($f = 2$ byzantinisch oder $2f = 4$ Nachzügler):** Kostet **`2.0020×`** Einzel-`GEMM`-Operationen = **`0.4004×` der Energie einer `5`-fach-Spiegelung** (`59.96%` Ersparnis, `<= 0.5×`-Gate bestanden) und rekonstruiert exakte vorzeichenbehaftete Ganzzahlen in **`10,000 / 10,000`** byzantinischen Versuchen unbekannter Position sowie `4`-Shard-Auslöschungsversuchen (`0` unentdeckte Korruptionen).
- **`K = 8, N = 12` ($f = 2$ byzantinisch oder $2f = 4$ Nachzügler):** Kostet **`1.5029×`** Einzel-`GEMM`-Operationen = **`0.3006×` der Energie einer `5`-fach-Spiegelung** (`69.94%` Ersparnis) und erreicht erneut **`10,000 / 10,000`** bitgenaue Rekonstruktionen (`0` unentdeckte Korruptionen).

<div id="53-h2-verify-first-secret-seed-freivalds-vs-forged-huangabraham-abft" class="anchor-alias" aria-hidden="true"></div>

### 5.3 `H2` Verify-First (`Freivalds mit geheimer Saat` vs. gefälschtes `Huang-Abraham-ABFT`)

Klassisches Huang-Abraham-`ABFT` [15] prüft Zeilen- und Spaltensummen mit einem **festen, öffentlich bekannten Gewichtsvektor** $\mathbf{1} = (1, \dots, 1)^T$. Über `10,000` adversarielle Versuche (`/data/liquid-raid/h2-freivalds-verify-first.json`) injiziert ein Angreifer balancierte $2 \times 2$-Schachbrettstörungen ($\Delta_{i_1,j_1} = +\delta, \Delta_{i_1,j_2} = -\delta, \Delta_{i_2,j_1} = -\delta, \Delta_{i_2,j_2} = +\delta$), die sowohl im Rechts- als auch im Linksnullraum von $\mathbf{1}$ liegen:

- **Festvektor-Huang-Abraham-`ABFT`:** Erleidet **`10,000 / 10,000` (`100.0%`) falsche Akzeptanzen**: Jede einzelne korrumpierte Matrix passiert sowohl Zeilen- als auch Spaltensummen-Invarianten stillschweigend.
- **Post-Commit-Freivalds mit geheimer Saat ($2f + 1 = 5$ Prüfungen $\pmod{2^{61}-1}$):** Da $r^{(1)}, \dots, r^{(5)}$ aus einem CSPRNG gezogen werden, *nachdem* der Worker $C'$ festgeschrieben hat, beträgt die Täuschungswahrscheinlichkeit des Angreifers höchstens $(2^{61}-1)^{-5} = 1.53 \times 10^{-92}$. Freivalds mit geheimer Saat fängt **`10,000 / 10,000` (`100.0%`)** gefälschte Matrizen ab (`0` falsche Akzeptanzen) bei **`1.0057×`** Einzellaufenergie für $n = 4096$ (`18.768 J` vs. `18.663 J` auf `M3 Ultra`, **`79.89%` unter `Always-5`**) und **`1.0313×`** bei $n = 512$ (`<< 1.2×`-Gate).

<div id="54-h3-capability-sized-lp-striping-vs-equal-split-and-mac-ssi-grounding" class="anchor-alias" aria-hidden="true"></div>

### 5.4 `H3` Capability-dimensioniertes `LP`-Striping vs. Gleichverteilung und `mac-ssi`-Erdung

Das Lösen des Capability-`LP` über gemessene Flotten-`W3`-Raten (`Apple M3 Ultra` lokaler `UltraFusion`-Host bei `5.110 Kacheln/s`, `18.663 J/Kachel`; `Apple M5 Max` über `10 GB/s` `TB5` bei `3.450 Kacheln/s`, `21.820 J/Kachel` inklusive `0.42 J` `TB5`-Bewegungsenergie; `AMD Ryzen AI Max+ 395` über `30 Gbps` `USB4` bei `0.939 Kacheln/s`, `66.247 J/Kachel` inklusive `0.95 J` Bewegungsenergie; `/data/liquid-raid/h3-lp-capability-striping.json`) belegt beide Hälften von Ungleichung 3:

1. **Lockere Frist ($W = 100$ Kacheln, $D = 25.0\text{ s} \ge 19.57\text{ s}$):** Das `LP` weist **`100.0%` dem `M3 Ultra` und `0.0%` entfernten Knoten** zu (`1,866.3 J`) und erklärt quantitativ, warum `mac-ssi` `ssi serve` von **`40 tok/s` (`1`-Knoten `M3 Ultra`)** auf **`22 tok/s` (`3`-Knoten `ggml-rpc`)** fiel, obwohl `Super-120B-Q3` (`~66 GB`) bereits in das `~238 GB`-Metal-Working-Set eines einzigen `256 GB`-Studio passte.
2. **Knappe Frist ($W = 100$ Kacheln, $D = 14.0\text{ s} < 19.57\text{ s}$):** Einzelknoten-Ausführung kann $D$ nicht einhalten. Naives `Equal-Split` (je `33.33` Kacheln) bleibt hinter dem langsamsten Knoten stecken (`35.49 s` Gesamtlaufzeit = **`2.818 Kacheln/s`**, verfehlt das `14.0 s`-`SLA`!) und verbraucht `3,557.7 J`. Capability-`LP` weist `71.54` Kacheln dem `M3 Ultra`, `28.46` Kacheln dem `M5 Max` (`TB5`) und `0.0` dem `USB4`-Knoten zu, erfüllt $D = 14.0\text{ s}$ exakt (**`7.143 Kacheln/s` = `2.535×` schneller als die Equal-Split-Minimalschranke**) bei **`1,956.1 J` (`45.02%` Energiereduktion**, und **`44.83%` mittlere Ersparnis** über `10,000` zufällige knappe Fristen, deutlich über dem `> 15%`-Gate).

<div id="55-h4-15-single-chip-swap-shield-and-10000-trial-branchy-negative-control" class="anchor-alias" aria-hidden="true"></div>

### 5.5 `H4` `1.5×`-Einzelchip-Tauschschild und `10,000`-Versuche-Negativkontrolle mit Verzweigungen

- **`H4` (`1 + 0.5/N`-Flottenstörungsschild, `/data/liquid-raid/h4-chip-swap-shield.json`):** Ein `1.5×`-Generationssprung oder eine `1/1.5×`-Drosselung/`0.667×`-Versorgungssubstitution an `1` Knoten schwenkt eine Einzelchip-Architektur ($N = 1$) um **`+50.00%` / `-33.33%`** (`>= 30%`-Ausschlag). Über einen $N$-Knoten-capability-gestripten Liquid-RAID-Pool folgt die Flottenkapazität $1 + (\alpha - 1)/N$: **`+16.67%` / `-11.11%` bei $N = 3$** und **`+10.00%` / `-6.67%` bei $N = 5$**, bei **`10,000 / 10,000` (`100.0%`) goldener `BLAKE3`-Digest-Invarianz**. Selbst `Apple M6`s projizierter `~10%-12%` `1T`- und `~21%-27%` `MT`-Zuwachs gegenüber `M5` verschiebt einen `5`-Knoten-Pool um lediglich `+4.2%-5.4%` und neutralisiert Einzelanbieter-Upgradezwang.
- **Negativkontrolle (`Paritätsausschluss für verzweigte Kernels`):** Beim Testen von `10,000` nichtlinearen verzweigten Kernels (`json_wai2_strict_parser`, `sel4_capdl_commit_gate`, `bpe_branch_tokenizer`, `rup_lrat_clause_checker`, `conditional_cinder_rollback`) setzt Schritt 4 des Policy-Compilers **`parity_eligible = false` bei `10,000 / 10,000` (`100.0%`)** (`0` Fehlleitungen), während das Erzwingen linearer Parität $g(x_1 + x_2) \stackrel{?}{=} g(x_1) + g(x_2)$ auf stückweise verzweigenden Operatoren in **`10,000 / 10,000` (`100.0%`)** algebraischen Prüfungen scheitert.
- **Clean-Room-Spezifikations-Differentialprüfung & Bursty-Telemetrie-Aliasing-Sonde:** Die Erweiterung von Abschnitt 5 um zwei strukturelle Falsifikationssonden bestätigt sowohl, was Laufzeit-Voting abfängt, als auch, was es nicht abfangen kann: (1) Ein unabhängiger Clean-Room-Python/C89-Referenzorakel-Abgleich (`2,000 / 2,000` `Freivalds`- + `K=4,N=8`-`LCC`-Treffer) gekoppelt mit injizierten Spezifikationsfehlern nach Knight & Leveson [28] (`3,000` Versuche) beweist, dass Laufzeit-`N=3`-Voting **`3,000 / 3,000` (`100%`)** geteilte Spezifikations-Common-Mode-Fehler übersieht (etwa Off-by-One-Grenzen oder stille `i32`-Clamps), während `Spec ⊥ Impl`-Differentialverifikation **`3,000 / 3,000` (`100%`)** abfängt ([`/data/liquid-raid/cleanroom-nversion-check.json`](/data/liquid-raid/cleanroom-nversion-check.json)); und (2) die Simulation einer impulsartigen `2 ms` `120 W` / `18 ms` `15 W` Rechen-Rechteckwelle (`255.0 J` wahre Energie) beweist, dass `10-50 Hz`-Polling (`nvidia-smi`-Stil, Yang, Adamek & Armour [29]; `MLPerf Power` [30]; `Hawkeye` [31]; `Gupta et al.` [32]; `Schöne et al.` [33]) bis zu **`370.59%` Aliasing-Fehler** erleidet, während integrale `reported_j`-Akkumulatoren innerhalb von **`0.0016%`** und `10 kHz`-Hardware-Shunts innerhalb von **`0.0%`** bleiben ([`/data/liquid-raid/sampling-interval-aliasing-probe.json`](/data/liquid-raid/sampling-interval-aliasing-probe.json)).

![Abbildung 3: Verfahrenswahl per Landauer-Multiplikator, siebenstufiger geordneter Policy-Compiler und Post-TOPS-Beschaffungsraster](/figures/computational-raid/landauer-policy-compiler-and-procurement.svg)

---

<div id="6-post-tops-hardware-procurement-rubric-and-2026-frontier-landscape" class="anchor-alias" aria-hidden="true"></div>

## 6. Post-TOPS-Hardwarebeschaffungsraster und Frontier-Landschaft 2026

<div id="61-replacing-peak-tops-with-a-five-axis-procurement-rubric" class="anchor-alias" aria-hidden="true"></div>

### 6.1 Ersatz von Peak-`TOPS` durch ein Fünf-Achsen-Beschaffungsraster

Peak-`TOPS` lässt Speicherresidenz, Verbindungsabbrüche, Verifikationskosten und Leerlauf-Package-Leistung außer Acht. Computational RAID ersetzt Peak-`TOPS` durch fünf messbare Beschaffungskoordinaten (`Abbildung 3`):

1. **Verifizierte Joules pro Aufgabe ($J_{\text{verified}}$ nach Workload-Klasse):** Messung von `measured_j` oder `reported_j` einschließlich Freivalds-/MDS-/Quorum-Verifikation sowohl auf dichten Kacheln (`W3`) als auch auf serieller Steuerung (`W4`).
2. **Nutzbare Beschleuniger-Working-Set-Dollar (`$ / Working-Set GB`):** Wie `mac-ssi`s `plan_shards` auf Hardware zeigte, deckelt macOS Metal nutzbare GPU-Puffer-Working-Sets auf `75%-93%` des physischen `RAM` abzüglich `KV`- und Scratch-Reserve. Die Beschaffung muss **nutzbare `OOM`-freie Working-Set-Gigabytes** bepreisen, niemals bloßes Aufkleber-`RAM`, und exakte Arithmetik durchsetzen: Ein **`Apple M5 Ultra` Mac Studio mit `512 GB` (`$22,299`, `Company-reported`)** entspricht dem Rohspeicher von **`8` `64 GB` `M5 Pro` Mac minis (`8 × 64 GB = 512 GB`; während `5 × 64 GB = 320 GB` ist, nicht `512 GB`)**, vermeidet dabei jedoch `7` externe `TB5`-`250×`-Bandbreitenabbrüche, sobald ein `350B-450B`-Modell in ein einziges `512 GB`-`UltraFusion`-Package passt!
3. **Package-zu-Fabric-Bandbreitenverhältnis & Bewegungsenergie ($B_{\text{pkg}} / B_{\text{link}}, e_{\text{move}}$):** Gegenüberstellung von `2.5 TB/s` On-Package-`UltraFusion` gegenüber `10 GB/s` direktem `TB5` (`hop_limit = 1` für `RDMA`, null Hubs) und optischen Speicherpools im Rack-Maßstab wie dem **`SC26` `Marvell` / `Penguin Solutions` `16 TB` photonischen `CXL`-Speicherpool** (`Company-reported`).
4. **Wurzellose Telemetrie & Exaktring-Ganzzahldurchsatz:** Anforderung zugänglicher `IOReport`-, `RAPL`- oder `INA238`-Schienen neben schnellen `int8`/`int32`/`int64`-Pipelines frei von Gleitkomma-`FMA`-Nichtassoziativität.
5. **Herstellerübergreifende Fehlerunabhängigkeit (`>= 3` verschiedene Siliziumhersteller):** Niemals alle Slots eines `RAID 1`- oder `RAID 5`-Quorums aus derselben Foundry, Mikroarchitektur oder demselben Compiler-Backend besetzen.

<div id="62-situating-computational-raid-against-20242026-research-and-silicon-milestones" class="anchor-alias" aria-hidden="true"></div>

### 6.2 Einordnung von Computational RAID gegenüber Forschungs- und Silizium-Meilensteinen 2024-2026

| Benchmark / System 2024-2026 | Primäre Kennzahl & Offenlegungsklasse | Strukturelle Beziehung zu Computational RAID |
| :--- | :--- | :--- |
| **`Taalas HC1` (`AMD` `$2.9B`-Übernahme, 17. Nov. 2026)** [18] | `53B` Transistoren, `815 mm²` Reticle, Masken-`ROM` `3/6-Bit`-Gewichte, `2.5 kW/Server` (`Company-reported`; informelle `200 W/Chip`-Zahlen bleiben **unverifiziert**) | Zeigt die physikalische Grenze der Null-Fetch-Spezialisierung (`~17,000 tok/s`), opfert aber **jede Fluidität** (jede Gewichtsänderung erfordert neue Wafermasken); Liquid Mill Cores + `RAID` erfassen Laufzeitspezialisierung auf im Eigentum befindlichem Allzweck-Silizium |
| **`HeteroMosaic`** (`UIUC-ChenLab`, `MICRO 2026`) [19] | Architektonische Obergrenzen-Modellierung heterogener Beschleunigermosaike (`Literature / Reported`) | Etabliert theoretische heterogene Planungsobergrenzen in Simulation; Computational RAID ergänzt physische `H_proc = 0`-Live-Digests über Hersteller, `TB5`/`USB4`-Bewegungsstrafen und byzantinische Heilung |
| **`EPFL uBFT`** (`ASPLOS 2023`) [20] & **`Chop Chop`** (`OSDI 2024`) [21] | `uBFT`: **`~10 µs`** `RDMA`-Tail-Latenz für BFT-Zustandsmaschinenreplikation; `Chop Chop`: **`43.6M msg/s`** BFT-Ordnung bei **`3.6 s`** Batch-Latenz (`Literature / Reported`) | Lösen **Konsens/Nachrichtenordnung** an entgegengesetzten Latenz-vs.-Durchsatz-Polen, verlangen aber weiterhin `2f + 1`-fache Zustandsübergangsausführung durch Replikate; `RAID 5` (`MDS`) und `Scrub` (`Freivalds`) senken *Rechenausführung* von `5×` auf `1.006×-1.503×` |
| **`Contagion`** (`DISC 2019`) [22] | Führerlose probabilistische byzantinische Einigung in **`O(log N)`** Nachrichtenstichproben ohne deterministische globale Sperren (`Literature / Reported`) | Ergänzt `CALM`-Halbverband-Verbreitung bei der Skalierung von `Compare-3 -> 5`-Beleg-Gossip auf große Peer-Pools ohne Koordinatorengpass |
| **`ParaVerser`** (`2025`) [23] & **`MEEK`** (`DAC 2025`) [24] | Mehrkern-/heterogene Kernebenen-Ausführungsprüfung (`MEEK`) und parallele diverse Verifikation (`ParaVerser`) gegen Silizium-`SDC` (`Literature / Reported`) | Fangen Intra-Chip-`SDC` über lokale Prüferkerne ab; Computational RAID hebt die Prüfung auf unabhängige Chiphersteller (`Apple + AMD + Intel`) und algebraische `GF(2^{61}-1)`-Codes |
| **`CENTAUR`** (`IEEE A-SSCC 2025`) [25] & **`Occamy`** (`ETH Zürich`, `2024-2025`) [26] | `CENTAUR`: **`38.5 TFLOPS/W`** Mixed-Precision-`CIM`-Makro; `Occamy`: Dual-Chiplet **`432` `RV32G`-Kerne** + `HBM2e` (`Literature / Reported`) | Rechen-Chiplets der nächsten Generation mit extrem niedrigem $\Lambda_s$ und offene `RISC-V`-Manycores fügen sich direkt in Schritt 5 und Schritt 7 des Computational-RAID-Policy-Compilers ein, ohne `.liq`-Verträge umzuschreiben |

---

<div id="7-pre-registered-falsifiers-craid-f0craid-f6-and-reproducible-manifest" class="anchor-alias" aria-hidden="true"></div>

## 7. Vorregistrierte Falsifikatoren (`CRAID-F0`-`CRAID-F6`) und reproduzierbares Manifest

Alle `7` vorregistrierten Falsifikatoren und `11` inhaltsadressierten JSON-Artefakte unter `/data/liquid-raid/` reproduzieren sich bitidentisch über `python3 scripts/liquid-raid/run_computational_raid_experiments.py --verify-replay` (`REPLAY_OK: 11/11`, Manifest `sha256: b2d976cf9ce3a85f4e3456f76c1e3efc95311bbb6e9b22ebae5bde828e713041`):

| Falsifikator-ID | Hypothese & konkretes Widerlegungs-Gate | Gemessenes Ergebnis (`10,000` Versuche / Live-Hardware) | Urteil |
| :--- | :--- | :--- | :--- |
| **`CRAID-F0`** | Live-Ausführung `W1`-`W4` über `Apple ARM64`, `AMD Zen 5` und `Intel x86_64` muss auf `0`-Bit (`SHA-256` & `BLAKE3`) übereinstimmen und `10,000 / 10,000` `3-of-4`- sowie `3-of-5`-Live-Digest-Quoren heilen | `5 / 5` Live-Workloads bitgenau über `3` Hersteller + Python-Ref.; `10,000 / 10,000` `BFT`-Heilungen; `IOReport` & `RAPL` `reported_j` erfasst | `PASS` |
| **`CRAID-F1`** | `H0` `Compare-3 -> Escalate-5` muss `Always-5`-Energie um `>= 35%` senken mit `0 / 10,000` unentdeckten Fehlern unter Kollusion $f \le 2$ | **`39.90%` homogen** & **`72.89%` joule-sortiert** Reduktion ($p = 10^{-3}$); `36.94%` unter `5%` aktiver Kollusion; `0 / 10,000` übersehen | `PASS` |
| **`CRAID-F2`** | `H1` `MDS`-codierte `GEMM` ($K=4,N=8$ & $K=8,N=12$) muss bei `<= 0.5×` der `5`-fach-Spiegelungsenergie laufen mit `0 / 10,000` übersehenen Korruptionen | **`0.4004×`** ($K=4,N=8$) und **`0.3006×`** ($K=8,N=12$) der `5`-fach-Spiegelung; **`0 / 10,000`** byzantinische oder `4`-Auslöschungs-Fehlschläge | `PASS` |
| **`CRAID-F3`** | `H2` nullraumgefälschte Matrizen müssen festvektorbasiertes `ABFT` täuschen, während `2f+1`-Freivalds mit geheimer Saat `10,000 / 10,000` bei `< 1.2×` Energie abfängt | Festes `ABFT`: **`10,000 / 10,000` falsche Akzeptanzen (`100%`)**; Geheimes Freivalds: **`10,000 / 10,000` abgefangen** bei **`1.0057×`** ($n=4096$) / **`1.0313×`** ($n=512$) | `PASS` |
| **`CRAID-F4`** | `H3` Capability-`LP` muss unter lockerem $D$ `0` entfernte Stripes zuweisen und Equal-Split unter knappem $D$ um `> 15%` Energie + höheren Durchsatz schlagen | `0%` entfernt unter lockerem $D$ (erklärt `mac-ssi` `40 -> 22 tok/s`); **`45.02%` Energieeinsparung** (`44.83%` `10k`-Sweep-Mittel) & **`2.535×` Durchsatz** gegenüber Equal-Split | `PASS` |
| **`CRAID-F5`** | `H4` `1.5×` / `0.667×`-Chip-Tausch muss $N=1$ um `>= 30%` schwenken und zugleich $N=3, 5$ auf $1 + (\alpha - 1)/N$ bei `100%` Digest-Invarianz begrenzen | $N=1$: `+50.0% / -33.3%`; $N=3$: **`+16.67% / -11.11%`**; $N=5$: **`+10.00% / -6.67%`**; **`10,000 / 10,000` exaktes `BLAKE3`** | `PASS` |
| **`CRAID-F6`** | Negativkontrolle: `7`-Stufen-Compiler muss `10,000 / 10,000` verzweigte Parser-/Commit-Kernels auf `parity_eligible = false` routen | **`0 / 10,000` Fehlleitungen** (`100%` `parity_eligible = false`); erzwungene lineare Parität scheiterte in `10,000 / 10,000` algebraischen Prüfungen | `PASS` |

| Artefaktpfad (`/data/liquid-raid/`) | Größe (`B`) | `SHA-256`-Präfix | Wissenschaftliche & Hardware-Inhalte |
| :--- | :--- | :--- | :--- |
| [`/data/liquid-raid/live-cross-vendor-digests.json`](/data/liquid-raid/live-cross-vendor-digests.json) | `16,285` | `25f9f065b9b77afc...` | Live-`SSH`-Hardwarebelege (`Apple M3 Ultra`, `AMD Ryzen AI Max+ 395`, `Intel Core i9-13900H`), `IOReport`/`RAPL` `reported_j`, `10,000`-Versuche-`3-of-4`- & `3-of-5`-Live-Digest-Quoren |
| [`/data/liquid-raid/h0-escalating-mirror.json`](/data/liquid-raid/h0-escalating-mirror.json) | `2,469` | `f3218a9a963ad503...` | `H0` `Compare-3 -> Escalate-5` vs. `Always-5` (`39.90%` homo / `72.89%` hetero Ersparnis, `0 / 10,000` übersehen) |
| [`/data/liquid-raid/h1-coded-matmul-mds.json`](/data/liquid-raid/h1-coded-matmul-mds.json) | `1,633` | `a32a8c9c6f12880b...` | `H1` Reed-Solomon-`MDS`-codierte `GEMM` über $\mathbb{F}_{2^{61}-1}$ (`0.3006×` & `0.4004×` von `5`-fach, Berlekamp-Welch `10,000 / 10,000`) |
| [`/data/liquid-raid/h2-freivalds-verify-first.json`](/data/liquid-raid/h2-freivalds-verify-first.json) | `1,074` | `757719cf0f02eb46...` | `H2` `10,000` nullraumgefälschte Matrizen (`100%` Versagen von festem `ABFT` vs. `100%` Treffer durch Freivalds mit geheimer Saat bei `1.0057×`) |
| [`/data/liquid-raid/h3-lp-capability-striping.json`](/data/liquid-raid/h3-lp-capability-striping.json) | `2,946` | `57c59402349ee3cf...` | `H3` Capability-`LP`-Löser, `TB5`/`USB4`-Bewegungsenergie, `mac-ssi` `40 -> 22 tok/s`-Diagnose, `10,000` Engfrist-Versuche |
| [`/data/liquid-raid/h4-chip-swap-shield.json`](/data/liquid-raid/h4-chip-swap-shield.json) | `1,932` | `c84507a1f1d33120...` | `H4` `1.5×`- und `1/1.5×`-Einzelchip-Störungs-Sweep über $N = 1, 3, 5$ (`100%` goldene Digest-Invarianz) |
| [`/data/liquid-raid/policy-compiler-and-landauer.json`](/data/liquid-raid/policy-compiler-and-landauer.json) | `3,214` | `48dc7747ca9b1227...` | `300 K`-Landauer-Multiplikatoren $\Lambda_s$, `3` Übergangsungleichungen, `7`-Stufen-Compiler und `10,000`-Versuche-Negativkontrolle mit Verzweigungen |
| [`/data/liquid-raid/cleanroom-nversion-check.json`](/data/liquid-raid/cleanroom-nversion-check.json) | - | Im Manifest registriert | `2,000`-Versuche-Clean-Room-Orakelprüfung + `3,000`-Versuche-Knight-&-Leveson-Common-Mode-`Spec ⊥ Impl`-Beweis |
| [`/data/liquid-raid/sampling-interval-aliasing-probe.json`](/data/liquid-raid/sampling-interval-aliasing-probe.json) | - | Im Manifest registriert | `2 ms` `120 W` / `18 ms` `15 W`-Aliasing (`370.59%` grobes Polling vs. `0.0016%` Integralzähler) |
| [`/data/liquid-raid/falsifier-report-craid.json`](/data/liquid-raid/falsifier-report-craid.json) | `3,189` | `881454e59bdf442f...` | Master-Verifikationsurteil-Buch `CRAID-F0`-`CRAID-F6` (`7 / 7 PASS`) |
| [`/data/liquid-raid/manifest.json`](/data/liquid-raid/manifest.json) | - | `b2d976cf9ce3a85f...` | Inhaltsadressiertes `SHA-256`- und `BLAKE3`-Manifest über alle `10` Datenartefakte |

---

<div id="references" class="anchor-alias" aria-hidden="true"></div>

## Literatur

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
