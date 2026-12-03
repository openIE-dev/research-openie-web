---
title: "Computational RAID für Liquid Silicon: Capability-isolierte Streifenbildung, eskalierende Quoren, codierte lineare Algebra und thermodynamische Verfahrenswahl auf heterogener Hardware"
deck: "Ablösung statischer Fünffach-Replikation und einer Beschaffung nach Spitzen-Tera-Operationen-pro-Sekunde (TOPS) durch eine algebraische und thermodynamische Computational-RAID-Disziplin (Redundant Array of Independent Disks) für im eigenen Eigentum stehende heterogene Rechner: Vereinigung capability-isolierter Sandboxes, bitgenauer Live-Ausführung über drei Hersteller auf Apple 64-Bit-Arm (ARM64), Advanced Micro Devices (AMD) Zen 5 und Intel x86_64, eskalierender byzantinischer Quoren, Reed-Solomon- und Lagrange-codierter Matrixmultiplikation, Post-Commit-Freivalds-Verifikation mit geheimer Zufallssaat sowie Termin-Striping mittels linearer Programmierung."
lang: "de"
source: "computational-raid-liquid-silicon"
complete: true
---

<div id="computational-raid-for-liquid-silicon-capability-sandboxed-striping-escalating-quorums-coded-linear-algebra-and-thermodynamic-scheme-selection-across-heterogeneous-hardware" class="anchor-alias" aria-hidden="true"></div>

*{{revision}}. Begleitstudien der Liquid-Reihe: [Flüssige Sprache (Studie #36)](/papers/liquid-language/) · [Sensorische Kanalarchitektur (Studie #37)](/papers/sensory-channel-collapse-bci-intent/) · [Von virtuellem Silizium zu Liquid Silicon](/papers/liquid-silicon/). Reproduzierbare Belege: [/data/liquid-raid/manifest.json](/data/liquid-raid/manifest.json).*

<ul id="terms" class="sr-only" aria-label="Definierte Akronyme und Abkürzungen">
  <li>ABI: Anwendungsbinärschnittstelle (Application Binary Interface)</li>
  <li>ABFT: Algorithmusbasierte Fehlertoleranz (Algorithm-Based Fault Tolerance)</li>
  <li>AI: Künstliche Intelligenz</li>
  <li>ALU: Arithmetisch-logische Einheit</li>
  <li>AMD: Advanced Micro Devices</li>
  <li>AMU: Energiezähler der Apple Activity Monitor Unit</li>
  <li>ANE: Apple Neural Engine</li>
  <li>API: Anwendungsprogrammierschnittstelle</li>
  <li>APU: Beschleunigte Verarbeitungseinheit (Accelerated Processing Unit)</li>
  <li>ARM64: 64-Bit-Arm-Befehlssatzarchitektur</li>
  <li>ASIC: Anwendungsspezifische integrierte Schaltung</li>
  <li>ASPLOS: Architectural Support for Programming Languages and Operating Systems</li>
  <li>AST: Abstrakter Syntaxbaum</li>
  <li>AVX: Advanced Vector Extensions</li>
  <li>AVX2: Advanced Vector Extensions 2</li>
  <li>BCI: Gehirn-Computer-Schnittstelle (Brain-Computer Interface)</li>
  <li>BF16: 16-Bit-Darstellung Brain Floating Point</li>
  <li>BFT: Byzantinische Fehlertoleranz (Byzantine Fault Tolerance)</li>
  <li>BLAKE3: Kryptographische 256-Bit-Baum-Hashfunktion</li>
  <li>BOINC: Berkeley Open Infrastructure for Network Computing</li>
  <li>BOS: Sequenzanfangs-Token (Beginning-of-Sequence)</li>
  <li>BPE: Byte-Pair-Encoding</li>
  <li>CALM: Konsistenz als logische Monotonie (Consistency As Logical Monotonicity)</li>
  <li>CAP: Capability-Deskriptor</li>
  <li>CapDL: seL4 Capability Distribution Language</li>
  <li>CAS: Inhaltsadressierter Speicher (Content-Addressed Storage)</li>
  <li>CC: Cache-kohärent</li>
  <li>ccNUMA: Cache-kohärenter nicht-uniformer Speicherzugriff</li>
  <li>CEGIS: Gegenbeispielgestützte induktive Synthese (Counterexample-Guided Inductive Synthesis)</li>
  <li>CENTAUR: Auf der IEEE A-SSCC 2025 vorgestellter hocheffizienter Mixed-Precision-Compute-in-Memory-Beschleuniger</li>
  <li>CIM: Rechnen im Speicher (Compute-In-Memory)</li>
  <li>CLI: Befehlszeilenschnittstelle</li>
  <li>CMOS: Komplementärer Metall-Oxid-Halbleiter</li>
  <li>CODATA: Ausschuss für Daten des Internationalen Wissenschaftsrats</li>
  <li>CPU: Zentrale Verarbeitungseinheit</li>
  <li>CRAID: Präfix der Falsifikatorfamilie für Computational RAID</li>
  <li>CSPRNG: Kryptographisch sicherer Pseudozufallszahlengenerator</li>
  <li>CXL: Compute Express Link</li>
  <li>DAC: Design Automation Conference</li>
  <li>DC: Gleichstrom</li>
  <li>DISC: International Symposium on Distributed Computing</li>
  <li>DMA: Direkter Speicherzugriff (Direct Memory Access)</li>
  <li>DRAM: Dynamischer Speicher mit wahlfreiem Zugriff</li>
  <li>DSA: DeepSeek Sparse Attention</li>
  <li>DSM: Verteilter gemeinsamer Speicher (Distributed Shared Memory)</li>
  <li>ECC: Fehlerkorrigierender Speichercode (Error-Correcting Code)</li>
  <li>EPFL: École Polytechnique Fédérale de Lausanne</li>
  <li>ETH: Eidgenössische Technische Hochschule Zürich</li>
  <li>FHE: Vollständig homomorphe Verschlüsselung (Fully Homomorphic Encryption)</li>
  <li>FLOPS: Gleitkommaoperationen pro Sekunde</li>
  <li>FMA: Verschmolzene Multiplikations-Additions-Operation (Fused Multiply-Add)</li>
  <li>FP16: 16-Bit-Gleitkommadarstellung nach IEEE-754</li>
  <li>FP32: 32-Bit-Gleitkommadarstellung nach IEEE-754</li>
  <li>FPGA: Feldprogrammierbares Gate-Array</li>
  <li>FTO: Patent- und Stand-der-Technik-Grenze der Handlungsfreiheit (Freedom-to-Operate)</li>
  <li>FUSE: Dateisystem im Benutzerraum (Filesystem in Userspace)</li>
  <li>GB: Gigabyte</li>
  <li>GDSII: Wafer-Fotolithografiemaskenformat Graphic Data System II</li>
  <li>GEMM: Allgemeine Matrixmultiplikation (General Matrix Multiplication)</li>
  <li>GF: Galois-Körper (endlicher Primkörper)</li>
  <li>GGUF: Quantisiertes Modellcontainerformat GPT-Generated Unified Format</li>
  <li>GPU: Grafikverarbeitungseinheit</li>
  <li>HBM: Speicher mit hoher Bandbreite (High Bandwidth Memory)</li>
  <li>HBM2: High Bandwidth Memory Generation 2</li>
  <li>HBM2e: Erweiterter High Bandwidth Memory Generation 2</li>
  <li>HC1: Festverdrahteter Masken-ROM-Llama-Inferenzprozessor von Taalas</li>
  <li>HPC: Hochleistungsrechnen (High-Performance Computing)</li>
  <li>HTML: HyperText Markup Language</li>
  <li>HTP: Qualcomm Hexagon Tensor Processor</li>
  <li>HTTP: Hypertext Transfer Protocol</li>
  <li>HVX: Qualcomm Hexagon Vector Extensions</li>
  <li>IEEE: Institute of Electrical and Electronics Engineers</li>
  <li>INA238: Digitaler Präzisions-Leistungsmonitor von Texas Instruments</li>
  <li>IO: Ein-/Ausgabe</li>
  <li>IOKit: Gerätetreiber-Framework des macOS-Kernels</li>
  <li>IP: Internet Protocol</li>
  <li>IPC: Interprozesskommunikation</li>
  <li>ISA: Befehlssatzarchitektur</li>
  <li>JSON: JavaScript Object Notation</li>
  <li>KB: Kilobyte</li>
  <li>KLU: Direkter dünnbesetzter Schaltungslöser Clark Kent LU</li>
  <li>KV: Schlüssel-Wert-Aufmerksamkeitscache (Key-Value)</li>
  <li>LAN: Lokales Netzwerk</li>
  <li>LCC: Lagrange Coded Computing</li>
  <li>LIQB1: Binäres 64-Byte-Übertragungsformat der Flüssigen Sprache Version 1</li>
  <li>LLM: Großes Sprachmodell</li>
  <li>LP: Lineare Programmierung</li>
  <li>LRAT: Beweisformat Linear Resolution Asymmetric Tautology</li>
  <li>LUT: Nachschlagetabelle (Lookup Table)</li>
  <li>LUT4: Vier-Bit-Nachschlagetabelle</li>
  <li>M3U: Apple M3 Ultra</li>
  <li>MAC: Multiplikations-Akkumulations-Operation</li>
  <li>MB: Megabyte</li>
  <li>MCP: Model Context Protocol</li>
  <li>MDS: Maximaldistanz-separierbarer algebraischer Code (Maximum Distance Separable)</li>
  <li>MEEK: Auf der DAC 2025 vorgestellter heterogener Ausführungsprüfer auf Kernebene</li>
  <li>MICRO: IEEE/ACM International Symposium on Microarchitecture</li>
  <li>MLX: Array- und Machine-Learning-Framework für Apple Silicon</li>
  <li>MMIO: Speicherabgebildete Ein-/Ausgabe</li>
  <li>MOESI: Cache-Kohärenzprotokoll Modified-Owned-Exclusive-Shared-Invalid</li>
  <li>MOSFET: Metall-Oxid-Halbleiter-Feldeffekttransistor</li>
  <li>MOSIX: Multicomputer Operating System for UNIX</li>
  <li>MT: Mehrthread-Ausführung (Multi-Thread)</li>
  <li>NEON: Arm-Architekturerweiterung Advanced SIMD</li>
  <li>NPU: Neuronale Verarbeitungseinheit</li>
  <li>NUMA: Nicht-uniformer Speicherzugriff</li>
  <li>NVIDIA: Beschleunigter Rechenhardware-Hersteller NVIDIA Corporation</li>
  <li>OOM: Abbruchbedingung bei Speichermangel (Out-of-Memory)</li>
  <li>OS: Betriebssystem</li>
  <li>OSDI: USENIX Symposium on Operating Systems Design and Implementation</li>
  <li>OSS: Quelloffene Software (Open-Source Software)</li>
  <li>PASS: Vorregistrierter Falsifikator-Test bestanden</li>
  <li>PD: seL4-Schutzdomäne (Protection Domain)</li>
  <li>PID: Prozesskennung (Process Identifier)</li>
  <li>PMIC: Integrierte Leistungsverwaltungsschaltung</li>
  <li>POSIX: Portable Operating System Interface</li>
  <li>QCM6490: Industrielles Qualcomm-Dragonwing-System-on-Chip</li>
  <li>QF: Quantorenfrei (Quantifier-Free)</li>
  <li>QNN: Qualcomm Neural Network SDK</li>
  <li>QUIC: UDP-basiertes gemultiplextes verschlüsseltes Transportprotokoll</li>
  <li>RAID: Redundant Array of Independent Disks (hier verallgemeinert zu Computational RAID)</li>
  <li>RAIS: Redundant Array of Independent Servers (Speicher-/Server-Failover-Architektur)</li>
  <li>RAM: Direktzugriffsspeicher (Random-Access Memory)</li>
  <li>RAPL: Hardware-Energiezähler Running Average Power Limit</li>
  <li>RDMA: Direkter Fernspeicherzugriff (Remote Direct Memory Access)</li>
  <li>RISC: Rechner mit reduziertem Befehlssatz</li>
  <li>RMS: Quadratischer Mittelwert (Root Mean Square)</li>
  <li>ROM: Festwertspeicher (Read-Only Memory)</li>
  <li>RPC: Fernprozeduraufruf (Remote Procedure Call)</li>
  <li>RRNS: Redundantes Restklassenzahlensystem (Redundant Residue Number System)</li>
  <li>RUP: Reverse Unit Propagation</li>
  <li>RV32G: Allgemeine 32-Bit-RISC-V-Befehlssatzarchitektur</li>
  <li>SAT: Boolesches Erfüllbarkeitsproblem</li>
  <li>SC26: International Conference for High Performance Computing, Networking, Storage, and Analysis 2026</li>
  <li>SDC: Stille Datenkorruption (Silent Data Corruption)</li>
  <li>SGI: Silicon Graphics, Inc.</li>
  <li>SHA: Secure Hash Algorithm</li>
  <li>SHM: Gemeinsamer Speicher (Shared Memory)</li>
  <li>SIGBUS: POSIX-Schutzfehlersignal bei Busfehler</li>
  <li>SIGSEGV: POSIX-Schutzfehlersignal bei Zugriffsverletzung</li>
  <li>SIMD: Single Instruction Multiple Data</li>
  <li>SLA: Dienstgütevereinbarung (Service-Level Agreement)</li>
  <li>SLS: Einstufenspeicher (Single-Level Store)</li>
  <li>SNN: Gepulstes neuronales Netz (Spiking Neural Network)</li>
  <li>SNR: Signal-Rausch-Verhältnis</li>
  <li>SPEF: Standard Parasitic Exchange Format</li>
  <li>SPICE: Simulation Program with Integrated Circuit Emphasis</li>
  <li>SRAM: Statischer Speicher mit wahlfreiem Zugriff</li>
  <li>SSCC: IEEE Asian Solid-State Circuits Conference (A-SSCC)</li>
  <li>SSH: Secure-Shell-Protokoll</li>
  <li>SSI: Einzel-Systemabbild (Single System Image)</li>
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
  <li>UCB: Universelle Kodierungsbasis (Universal Coding Basis)</li>
  <li>UIUC: University of Illinois Urbana-Champaign</li>
  <li>ULP: Einheit an der letzten Stelle (Unit in the Last Place)</li>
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
  <li>WAIOS: Hardwareinvariantes Betriebssubstrat</li>
  <li>WAN: Weitverkehrsnetz</li>
  <li>WASI: WebAssembly System Interface</li>
  <li>WASM: WebAssembly</li>
  <li>WGSL: WebGPU Shading Language</li>
  <li>WLIQKV01: Magische Rahmenkennung für disaggregierten ganzzahligen KV-Cache</li>
  <li>WPP: World Population Prospects</li>
  <li>XNU: Hybrider macOS-Kernel</li>
  <li>ZC1: Kopierfreies Extent-Format Version 1 (Zero-Copy)</li>
</ul>

<p class="font-mono text-xs text-brand-slate mb-6">
  Archiv-Druckausgaben: <a href="/pdfs/computational-raid-liquid-silicon.pdf">HTML-zu-PDF</a> · <a href="/pdfs/latex/computational-raid-liquid-silicon.pdf">Gesetztes LaTeX-PDF</a> (<a href="/pdfs/latex/computational-raid-liquid-silicon.tex">.tex</a>) · <a href="/tutorials/?lab=lab-25-ucb-v2-3-sensory-bci-raid-h66">Geführtes Labor #25</a> · <a href="/replication/#ucb-v2-3-sensory-bci-computational-raid-h66">Replikationspaket #27</a> · Ausführbarer <code>UCB v2.3.0 (@ 3514d91)</code>-<code>#![no_std]</code>-Crate-Beleg: <a href="/data/computational-raid-conformance.json">/data/computational-raid-conformance.json</a> (<code>6,203 B</code>, <code>SHA-256 766253fe...</code>, <code>BLAKE3 b8664825...</code>) · Deterministische &amp; Live-Herstellerbelege (<code>9 / 9</code> Dateien, SHA-256-verifiziert über <code>--verify-replay</code>): <a href="/data/liquid-raid/manifest.json">/data/liquid-raid/manifest.json</a> (<code>sha256: 5f6b929907099915...</code>) · Live-3-Hersteller-Prüfsummen: <a href="/data/liquid-raid/live-cross-vendor-digests.json">/data/liquid-raid/live-cross-vendor-digests.json</a>
</p>

> **Leitprinzip: Rechenzugang ist das Produkt. Ein Burggraben ist es nicht.** Unter geschätzten **`8.301 Milliarden`** Menschen zur Jahresmitte 2026 (`UN WPP 2024`) stehen Milliarden leistungsfähiger Laptops, Desktops, Workstations und Edge-Module ungenutzt herum oder sind hinter herstellergebundenen Softwaresilos eingesperrt, während zentrale Rechenzentren Frontier-Inferenz hinter Hardware-Lieferengpässen und `2.5 kW`-Spezialservern rationieren. Open Interface Engineering entwickelt **Computational RAID**, damit eigene Hardware bedingungslos in der Verfügungshoheit ihrer Eigentümer verbleibt, standardmäßig sperrende Capability-Sandboxes (`seL4`-Schutzdomänen und `WASI`-Kapseln) statt Host-Root-Zugriff die einzige Planungseinheit bilden und fehlertolerante Ausführung über konkurrierende Chiphersteller hinweg dort, wo algebraische Verifikation oder Parität greift, lediglich das **`1.006×`- bis `1.503×`-Fache** der Einzellauf-Energie kostet statt der **`5.000×`-fachen** Brute-Force-Replikation klassischer byzantinischer Verfahren.

---

<div id="abstract" class="anchor-alias" aria-hidden="true"></div>

## Zusammenfassung

Die Bündelung heterogener Computer zu einem verlässlichen Hochdurchsatz-Pool ist wiederholt an zwei entgegengesetzten Extremen gescheitert: Transparente Single-System-Image-Kernels (`SSI`) brechen ein, sobald feingranulare Seitenfehler oder systolische Aktivierungen lokale Netzwerkverbindungen überqueren, die um den Faktor `250×` bis `14,124×` langsamer sind als On-Package-Leitungen, während naive byzantinische Fehlertoleranz (`BFT`) die Rechenenergie mit `2f + 1` multipliziert (`5.0×` bei $f = 2$) und an herstellerübergreifender Gleitkommadrift von `1-4 ULP` vollständig zerbricht. Umgekehrt bläht kryptographisches Outsourcing (`FHE` und `zkML`) die Beweiserenergie um den Faktor **$10^3\times$ bis $10^5\times$** auf und macht alltägliches privates Rechnen unerschwinglich.

Diese Studie formalisiert und validiert empirisch **Computational RAID für Liquid Silicon**: eine capability-isolierte Disziplin, die klassische Redundanzkonzepte von Speicher-Arrays (`RAID 0`, `RAID 1`, `RAID 5`, `RAID 6`, Hintergrund-`Scrub` und `Hot Spare`-Failover) auf exakt-ganzzahlige Berechnungs-Morphismen ($H_{\text{proc}} = 0$) überträgt. Indem synthetische Näherungen der Form `TDP × utilization` (`Phase 0`-Telemetrie-Upgrade) sowie statische Testzeichenketten (`"mill-core-step-canonical"`) durch **reale Mehrhersteller-Hardwareausführung (`Phase 1`)** über drei physische Siliziumarchitekturen ersetzt werden, nämlich **`Apple M3 Ultra`** (`arm64` macOS, root-freies `IOReport` über `macmon pipe`), **`AMD Ryzen AI Max+ 395`** (`x86_64` Linux, `RAPL` `energy_uj` + `amdgpu`-hwmon) und **`Intel Core i9-13900H`** (`x86_64` Linux, `RAPL` `energy_uj`), liefern alle fünf evaluierten Arbeitslasten (`W1` kanonische `(3,4,5)`- und dauerhafte `8`-Tripel-Pythagoras-Givens-Butterflies, `W2` `512×512` `int8`-/ternäres `GEMM`, `W3` gekacheltes `GEMM` der Skala `4096` sowie `W4` autoregressives `64`-Token-Decode) über alle drei Chiphersteller hinweg zu **100% identische `SHA-256`- und `BLAKE3`-Prüfsummen**, während die Energiesieger je nach Lastform um den Faktor **`4.4×` bis `6.0×`** wechseln. Über **`10,000` deterministische Fehlerinjektionsversuche je Hypothese (`H0` bis `H4` zuzüglich Negativkontrolle)** senken eskalierende `Compare-3 -> 3-of-5`-Quoren (`H0`) die `Always-5`-Energie um **`39.90%` homogen / `72.89%` Joule-sortiert** (`0 / 10,000` unentdeckte Fehler); Reed-Solomon-`MDS`-codiertes `GEMM` (`H1`) läuft bei **`0.301×` ($K=8, N=12$) und `0.400×` ($K=4, N=8$)** der Fünffach-Spiegelenergie (`0 / 10,000` übersehene byzantinische Korruptionen oder Auslöschungen); Post-Commit-Freivalds-Prüfungen mit geheimer Saat (`H2`) erkennen **`10,000 / 10,000` (`100%`)** im Nullraum gefälschte Matrizen, die Huang-Abraham-`ABFT` mit festem Gewichtsvektor täuschen (`100%` Fehlannahme), bei **`1.0057×`** ($n = 4096$) Einzellauf-Energie; fähigkeitsbemessenes `LP`-Striping (`H3`) erklärt die `3`-Knoten-Verlangsamung von `mac-ssi` von `40 -> 22 tok/s` bei lockerer Kapazität und spart unter engen Fristen **`45.02%` Energie (`2.53×` kürzere Gesamtdauer)** gegenüber Gleichaufteilung; Einzelchip-Schocks um `1.5×` (`H4`) gehorchen exakt der Pool-Schranke $1 + 0.5/N$ (**`+10.00%` bei $N = 5$** vs. `+50.0%` Einzelchip, `100%` Prüfsummeninvarianz); und ein `7`-stufiger geordneter Richtlinien-Compiler leitet **`10,000 / 10,000`** verzweigte Parser-/Commit-Kernels strikt auf `parity_eligible = false`.

| Kennzeichnung | Epistemischer und telemetrischer Geltungsbereich (`measured_j ⊥ reported_j ⊥ est_j ⊥ unmetered`) |
| :--- | :--- |
| **Gemessen (Live-Flotte)** | Reproduzierbare Ausführungen von Open Interface Engineering mit kryptographischen Prüfsummen (`SHA-256` + `BLAKE3`). Die Hardware-Telemetrie dieser Studie gehört strikt zu `reported_j` (`macOS` root-freies `IOReport` über `macmon pipe` auf `Apple M3 Ultra`; `Linux` `powercap` `intel-rapl:0/energy_uj` und `amdgpu`-hwmon auf `AMD Zen 5` sowie `Intel Core i9-13900H`) und wird niemals mit externem Gleichstrom-Shunt-`measured_j` (`TI INA238` auf `Jetson Thor`), `SPICE`-Modell-`est_j` oder `unmetered`-Software-Replays summiert oder vermischt. |
| **Literatur / Berichtet** | Begutachtete System-, Fehlertoleranz- oder Schaltungsmessungen externer Forschungsgruppen auf deren eigenen Prüfständen (`uBFT`, `Chop Chop`, `Contagion`, `HeteroMosaic`, `ParaVerser`, `MEEK`, `CENTAUR`, `Occamy`). |
| **Herstellerangabe** | Von Anbietern offengelegte Siliziumspezifikationen, Preise oder Rack-Hüllkurven (`Apple`, `AMD` / `Taalas`, `Marvell` / `Penguin Solutions`), wobei unbestätigte informelle Angaben ausdrücklich gekennzeichnet werden, sofern Primärquellen sie auslassen. |
| **Projektion** | Analytische Skalierungsschranken unter explizit genannten Parametern (etwa Generationsgewinn für `Apple M6` oder demographische Nenner zur Jahresmitte 2026 nach `UN WPP 2024`). |

---

<div id="1-ownership-capability-boundaries-and-forty-years-of-single-system-image-lessons" class="anchor-alias" aria-hidden="true"></div>

## 1. Eigentum, Capability-Grenzen und vierzig Jahre Lehren aus Single-System-Image-Architekturen

<div id="11-why-compute-access-beats-artificial-moatsand-how-private-data-changes-the-cost-equation" class="anchor-alias" aria-hidden="true"></div>

### 1.1 Warum Rechenzugang künstliche Burggräben schlägt, und wie private Daten die Kostengleichung verändern

Wer Rechenorchestrierung als proprietäre Abschöpfungsschicht behandelt, wiederholt den Grundfehler des Cloud-Lock-ins: Nutzende geben sowohl die Hoheit über ihre Hardware als auch ihren privaten Kontext ab, um Batch-Endpunkte zurückzumieten. Unter der Architektur von Liquid Silicon gilt: **Rechenzugang ist das Produkt, ein Burggraben ist es nicht**:

1. **Eigene Hardware bleibt unter lokaler Eigentümersouveränität.** Die Teilnahme an einem Haushalts-, Labor-, Unternehmens- oder Kommunalpool überträgt niemals Root-Zugangsdaten oder pauschale `POSIX`-Dateisystemsichtbarkeit. Jede teilnehmende Instanz behält den sofortigen einseitigen Widerruf (`revoke_cdt_and_zeroize`).
2. **Standardmäßig sperrende Capability-Sandboxes bilden die einzige Planungseinheit.** Arbeit trifft ausschließlich in Form beschränkter `64`-Byte-`LIQB1`- ([`/papers/liquid-language/`](/papers/liquid-language/)) oder `WAIOS-SLS-ZC1`-Morphismen ([`/papers/liquid-silicon/`](/papers/liquid-silicon/)) ein, die innerhalb von `seL4`-Schutzdomänen (`perms = "r"` auf Eingabe-Extents, null ungebundene Netzwerk-Sockets) oder deterministischen `wasm32-wasip1`-Kapseln ausgeführt werden.
3. **Offene Thermodynamik privater Daten (`10^3×-10^5×` Kryptosteuer vs. `~1.01×` lokales Zuerst-Verifizieren).** Sind Eingaben öffentlich oder innerhalb einer vertrauenswürdigen eigenen Flotte geteilt (etwa Macs und Linux-Workstations eines Studios), lässt sich Arbeit über `MDS`-Parität oder eskalierende Quoren frei auf Knoten verteilen. Enthalten Eingaben jedoch sensible persönliche, klinische oder `BCI`-Sensordaten ([`/papers/sensory-channel-collapse-bci-intent/`](/papers/sensory-channel-collapse-bci-intent/)), so gibt das Auslagern roher Shards an nicht vertrauenswürdige Drittknoten Klartext preis, während das Einbetten dichter `GEMM`-Operationen in vollständig homomorphe Verschlüsselung (`FHE`) oder Zero-Knowledge-Beweise für maschinelles Lernen (`zkML`) Energie und Latenz um **$10^3\times$ bis $10^5\times$** [1] aufbläht. Computational RAID benennt diese Grenze offen, statt sie zu verschleiern: Private Arbeitslasten verbleiben auf eigentümerkontrollierter Hardware (unter Nutzung öffentlicher Gewichte oder über `CAS` bezogener öffentlicher Mill Cores) und stützen sich auf lokales Freivalds-Scrubbing bei `~1.01×` oder Enklaven-Capability-Isolation, anstatt `10,000×` Beweiser-Joule auf fremden Knoten zu verbrennen.

<div id="12-historical-audit-nine-single-system-image-ssi-and-pool-architectures-19852026" class="anchor-alias" aria-hidden="true"></div>

### 1.2 Historische Prüfung: Neun Single-System-Image-(`SSI`-) und Pool-Architekturen (`1985-2026`)

Vor dem Entwurf eines verteilten Rechenpools müssen fünfzig Jahre Betriebssystemgeschichte nüchtern bilanziert werden. Jedes System, das getrennte Computer über Standardkabel so tun ließ, als teilten sie sich einheitlichen Nanosekunden-RAM, prallte an dieselbe physikalische Wand; jedes System, das Bestand hatte, respektierte explizite Kopplungsgrenzen:

| System & Ära | Architektonischer Mechanismus | Wo es erfolgreich war | Warum es ins Stocken geriet bzw. wo seine physikalische Grenze liegt |
| :--- | :--- | :--- | :--- |
| **`MOSIX`** (`1985-2018`) [2] | Kernelbasierte transparente UNIX-/Linux-Prozessmigration (`fork` + dynamischer Lastausgleich) | Grobgranulare CPU-gebundene Batch-Prozesse migrierten sauber über Universitätscluster | Shared-Memory-Threads, `mmap`-Bereiche, GPU-Kontexte und aktive `IPC`-Sockets fesselten Prozesse an ihren Heimatknoten |
| **`Sprite`** (`UC Berkeley`, `1988`) [3] | Gemeinsames Netzwerkdateisystem + Prozessverdrängung/-migration auf ungenutzte Workstations | Nutzte freie Workstation-Zyklen mit schnellem entferntem Datei-Caching | Jeder entfernte Systemaufruf lief zur Heimat-Workstation zurück und erzeugte Koordinator-Engpässe unter I/O-Last |
| **`Amoeba`** (`1990`) [4] | Mikrokernel + kryptographische Capability-Objekte + gemeinsamer Rack-Prozessorpool | Saubere Capability-Sicherheit (`port + rights + random check field`) und schnelles `RPC` | Erforderte die Aufgabe von `POSIX`-Anwendungen; besaß weder kopierfreien Beschleunigerspeicher noch algebraische Fehlercodierung |
| **`Plan 9`** (`Bell Labs`, `1990-1995`) [5] | Prozessbezogene Namensräume zur Einbindung entfernter `CPU`-, Speicher- und Geräteserver über `9P` | Lebte konzeptionell in Linux-Namespaces und `WASI` fort, weil Verteilung explizit blieb | Versuchte niemals Sub-Kernel-Tensor-Sharding, GPU-Working-Set-Planung oder byzantinische Siliziumverifikation |
| **`Kerrighed` / `OpenSSI`** (`2001-2010`) [6] | Vollständige Einzel-Linux-Kernel-Illusion (`PID`s, `IPC`, Software-Seitenfehler-`DSM`) | Führte unveränderte Mehrprozess-Skripte wie auf einer einzigen virtuellen Maschine aus | Brach unter tiefgreifendem Linux-Kernel-Patch-Aufwand und `4 KB`-Seitenfehler-Ping-Pong (`false sharing`) über Ethernet zusammen |
| **`SGI Altix`** (`NUMAlink`, `2003-2011`) | Proprietäres hardware-cachekohärentes `ccNUMA`-Fabric über Hunderte Sockel | Sub-Mikrosekunden-Cachezeilen-Zugriffe aus der Ferne für `HPC`-Shared-Memory-Code | Extremer Preis des Spezial-Fabrics und **null Fehlereindämmung**: ein einziger nicht behebbarer `ECC`- oder Kernelfehler riss das gesamte Multi-Rack-`SSI` mit |
| **`HTCondor`** (`1988-heute`) [7] | ClassAd-Capability-Vermittlung + Gesamtjob-Checkpointing/-Migration über freie Rechner | `38` Jahre produktive Langlebigkeit in Forschungslaboren für grobe unabhängige Jobs | Plant ganze Jobs (`Minuten-Stunden`), keine interaktive Subsekunden-Inferenz oder codierte Matrixkacheln |
| **`BOINC`** (`2004-heute`) [8] | Planetarer Freiwilligen-Pool mit redundanter Mehrhost-Replikation (`Compare-2/3`) | Bestätigte das Bündeln nicht vertrauenswürdiger Consumer-Hardware über Millionen Hosts | Beschränkt auf trivial parallele Aufgaben; IEEE-754-Gleitkommaabweichungen erzwangen unscharfe Ad-hoc-Prüfer (`homogeneous redundancy`) |
| **`mac-ssi`** (`OpenIE`, `2026`, `Measured`) | `ssi run` Gesamtprozess-Dispatch; `ssi serve` Metal-Working-Set-Shard-Planer (`75%-93%` `RAM`); `ssi-memory` `SIGBUS`-`MOESI`-`DSM`; `g52` Einzelknoten-Metal-Engine | `608 GB`-Pool aus `4` Macs; `120B-Q3` mit **`40 tok/s` (`1`-Knoten `M3 Ultra`)** & `22 tok/s` (`3`-Knoten); `MOESI`-`DSM` hardwareverifiziert bei **`177 MB/s`**; schnelle `g52`-`DSA`-Einzelknoten-Kernels | Bewies empirisch, dass das Aufteilen eines in `1` Knoten passenden `66 GB`-Modells über `3` Knoten **`45%` Geschwindigkeit kostet (`40 -> 22 tok/s`)**, und `177 MB/s` `TCP`-`DSM` um **`14,124×` unter** `2.5 TB/s` `UltraFusion` liegt |

Das historische Urteil ist eindeutig: **Die Einzelknoten-Metal-Engine `g52` von `mac-ssi` und die grobgranulare Platzierung via `ssi run` gelingen aus exakt demselben physikalischen Grund wie `Plan 9`, `HTCondor` und `BOINC`, während naives 3-Knoten-Pipeline-Sharding eines auf einem Einzelknoten residenten Modells aus genau demselben Grund Geschwindigkeit verliert, aus dem das Seitenfehler-`DSM` von `Kerrighed` scheiterte.** Die Verbindungsphysik verbietet es, ein `10 GB/s`-Kabel wie `2,500 GB/s`-Silizium zu behandeln.

---

<div id="2-computational-raid-matrix-granularity-boundaries-and-freedom-to-operate" class="anchor-alias" aria-hidden="true"></div>

## 2. Computational-RAID-Matrix, Granularitätsgrenzen und Handlungsfreiheit (Freedom to Operate)

<div id="21-mapping-storage-raid-onto-exact-ring-computational-morphisms" class="anchor-alias" aria-hidden="true"></div>

### 2.1 Abbildung von Speicher-RAID auf Berechnungs-Morphismen über exakten Ringen

Klassisches Speicher-RAID (Patterson, Gibson und Katz, 1988 [9]) ersetzte einzelne teure Großrechner-Platten durch Verbünde günstiger Laufwerke mit expliziten Regeln für Striping, Spiegelung, Parität und Hintergrundprüfung (Scrubbing). Die Verallgemeinerung von RAID von passiven Byte-Blöcken auf aktive **Berechnungs-Morphismen** $y = F(x)$ erfordert eine grundlegende Voraussetzung aus Liquid Silicon ([`/papers/liquid-silicon/`](/papers/liquid-silicon/)): **exakte Ganzzahl- und Rationalringe ($H_{\text{proc}} = 0$)**, damit unabhängige Siliziumhersteller bei identischen Eingaben bitidentische Ausgaben erzeugen. Sobald $H_{\text{proc}} = 0$ gilt, entstehen sechs klar abgegrenzte **Computational-RAID**-Stufen (`Abbildung 1`):

| Computational-RAID-Stufe | Speicher-Analogon | Rechenmechanismus über Morphismen mit $H_{\text{proc}} = 0$ | Byzantinische / Nachzügler-Toleranz | Nominale Rechenenergie vs. `1×`-Einzellauf | Zulässige Kernelklasse |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **`RAID 0`** · *Capability-`LP`-Striping* | Block-Striping | Aufteilung unabhängiger Kacheln/Batches $x_i$ über lineares Programm $\min \sum x_i (e_{\text{comp},i} + e_{\text{move},i})$ unter $x_i / r_i \le D$ | $f = 0$ (Frist- & Speicherüberlauf-Beschleuniger; kombiniert mit `Scrub` oder `RAID 5`) | `1.00×` lokal; `1.05×` bei engem $D$ (`45.0%` unter Gleichaufteilung) | Datenparallele Kacheln, Batch-Prefill oder Modelle oberhalb des Einzelhost-Working-Sets ($W_{\text{mem}} > M_1$) |
| **`RAID 1`** · *Eskalierendes Quorum* | Plattenspiegelung | `Compare-3` über 3 verschiedene Hersteller; Eskalation auf `3-of-5` (`resolve_bft_quorum_5`) nur bei Prüfsummenabweichung | Heilt $f = 2$ beliebige/kolludierende byzantinische Fehler (`2f + 1 = 5`-Pool) | **`3.005×`** (`39.9%` homo / **`72.9%` hetero** Ersparnis vs. `5.0×` `Always-5`) | **Universell** für alle deterministischen Kernels einschließlich verzweigter Parser, `SAT`-/`LRAT`-Tore und `seL4`-Commits |
| **`RAID 5`** · *`MDS`-codierte Parität* | Einzel-/Mehrparitäts-Stripes | Systematische Reed-Solomon- / Cauchy-`MDS`-Zeilenblockcodierung $N = K + 2f$ über $\mathbb{F}_{2^{61}-1}$ [10, 11] + Berlekamp-Welch-Dekodierung [12] | Heilt $f$ unbekannte byzantinische Korruptionen **oder** $2f$ Nachzügler-Auslöschungen in `0` Wiederholungen | **`1.503×`** ($K=8,N=12$) bis **`2.002×`** ($K=4,N=8$) bei $f = 2$ | Lineare und bilineare Operatoren (`int8`- / ternäres `GEMM`, Faltungen, `KV`-Projektionen; $\deg = 1$) |
| **`RAID 6`** · *Lagrange `LCC`* | Duale/allgemeine Polynomparität | `Lagrange Coded Computing` [13] durch Auswertung eines Polynoms $F$ vom Grad $\deg$ an $N \ge (K-1)\deg + S + 2A + 1$ Stützstellen | Heilt gleichzeitig $A$ byzantinische Angreifer **und** $S$ Nachzügler | **`2.750×`** bei $K=4, \deg=2, A=2, S=0$ ($N = 11$) | Polynomkernels beschränkten Grades ($\deg = 2$ quadratische Norm / Bilinearformen; Wechsel auf `RAID 1` ab $\deg \ge 3$) |
| **`Scrub`** · *Geheimsaat-Freivalds* | Hintergrund-Medienprüfung | Einzelner Worker berechnet $C = AB$; Verifizierer prüft $A(Br^{(t)}) \equiv Cr^{(t)} \pmod{2^{61}-1}$ für $2f+1$ geheime Post-Commit-Saaten [14] | Erkennt **jede** gefälschte Matrix mit Wahrscheinlichkeit $1 - (2^{61}-1)^{-(2f+1)}$ und eskaliert bei Fehlschlag | **`1.0057×`** ($n = 4096$) bis **`1.031×`** ($n = 512$) bei $p_{\text{fault}} = 10^{-3}$ | Asymmetrische rechenintensive, aber billig prüfbare Aufgaben (`GEMM`, `SAT`->`LRAT`, Synthese->`CEGIS`-Zeugenprüfung) |
| **`Hot Spare`** · *`CAS`-Replay & Schutzschild* | Standby-Ersatzlaufwerk | Inhaltsadressierte `BLAKE3`-`WAIOS-SLS-ZC1`-Extents (`2.92 ns` Bindung) + heterogene Pool-Substitution mit $1 + (\alpha - 1)/N$ | Sofortiges zustandsfreies Failover über `ARM64`- und `x86_64`-Knoten hinweg | `0` Standby-Rechenleistung; Flottenvarianz-Schild $1 + 0.5/N$ | Zustandslose/gecheckpointete Mill Cores, verfestigte `SLS`-Skills und disaggregierte `WLIQKV01`-Caches |

![Abbildung 1: Taxonomie von Computational RAID, Energiemultiplikatoren und vierstufige Ausführungsgranularität](/figures/computational-raid/raid-compute-taxonomy-and-granularity.svg)

<div id="22-four-level-coupling-granularity-principle-instruction--kernel--function--program" class="anchor-alias" aria-hidden="true"></div>

### 2.2 Vierstufiges Kopplungsgranularitätsprinzip (`Instruction / Kernel / Function / Program`)

Ob ein Computational-RAID-Primitiv gewinnt oder verliert, bestimmt das Verhältnis von arithmetischer Arbeit zu Verbindungsdatentransfer über vier physikalische Granularitätsstufen:

1. **Stufe 1: Instruktion / Cache-Zeile / Seitenfehler-`DSM` (`< 1 ns` Rechnen vs. `10-200 µs` Leitungsfehler):** Ein `Apple M3 Ultra` bewegt Daten über seinen On-Package-Interposer `UltraFusion` mit **`2,500 GB/s`** (`2.5 TB/s`). Ein direktes `Thunderbolt 5`-Kabel (`TB5`) liefert `80 Gbps` (**`10 GB/s` je Richtung**, eine **`250×`-Bandbreitenklippe**), `USB4` (`30 Gbps`) erreicht **`3.75 GB/s`** (`667×`-Klippe), und das `SIGBUS`-`MOESI`-Seitenfehler-`DSM` von `mac-ssi` über `IP`/`TCP` erzielt **`177 MB/s`** (**`14,124×` unterhalb von `UltraFusion`**). Folglich gehört Fehlertoleranz auf Instruktionsebene strikt auf den Chip selbst mittels `6`-kanaliger `RRNS`-Moduli $\{241, 247, 251, 253, 255, 256\}$ ([`/papers/liquid-silicon/`](/papers/liquid-silicon/)), niemals über Netzwerk-Sockets.
2. **Stufe 2: Grober Operator-Kernel (`n >= 4096` `GEMM`-Kachel oder Kapazitätsüberlauf-Schicht):** Ein $n \times n$-`GEMM` führt $2n^3$ Operationen auf $3n^2$ Bytes aus (arithmetische Intensität $O(n)$). Sharding über `TB5` oder `USB4` verliert Geschwindigkeit und Energie immer dann, wenn das Modell bereits in das GPU-Working-Set eines einzelnen Hosts passt (`mac-ssi` `120B-Q3` `40 -> 22 tok/s`), gewinnt jedoch klar, sobald entweder **Speicherkapazität überläuft** ($W_{\text{mem}} > M_1$, etwa `400B-600B`-Modelle über `608 GB`) oder eine **enge Latenzfrist** ($D < W / r_1$) parallelen Kacheldurchsatz in Kombination mit `Scrub` (`Freivalds`) oder `RAID 5` (`MDS`-Parität) verlangt.
3. **Stufe 3: Capability-Funktion / Skill-Morphismus (`LIQB1`- / `WAIOS-SLS-ZC1`-Sandbox):** In sich geschlossene Morphismen (`64 B` bis `256 KB` Eingaben, `32 B` `BLAKE3`-Belege), die in `seL4`-Schutzdomänen oder `WASI`-Kapseln laufen, bilden den **primären Idealbereich** für eskalierende `RAID 1`-Quoren, spekulative Fortsetzungen mit $K = 4$ und ISA-übergreifendes `Hot Spare`-Replay.
4. **Stufe 4: Ganzes Programm / Batch-Arbeitseinheit (`ssi run`, `HTCondor`, `BOINC`):** Null Netzwerkbarrieren während der Ausführung; die Gesamtjob-Platzierung auf den freien Host mit minimaler Energie verursacht nahezu null Verbindungskosten.

<div id="23-freedom-to-operate-fto-boundary-storageserver-rais-vs-algebraic-coded-compute" class="anchor-alias" aria-hidden="true"></div>

### 2.3 Grenze der Handlungsfreiheit (`FTO`): Speicher-/Server-`RAIS` vs. algebraisch codierte Berechnung

Eine klare technische und rechtliche Abgrenzung trennt Speicher- und Appliance-Server-Redundanz von algebraischem Computational RAID:

- **Speicher- und Virtuelle-Server-Appliance-Redundanz (`RAIS`):** Das erteilte Patent `US 12,710,880 B2` und die Fortführungsanmeldung `US 2026/0377069 A1` von *Deeply Human Inc.* ("Redundant Array of Independent Servers") betreffen das Verteilen und Rekonstruieren **gespeicherter Datenblöcke, Zustands-Volumes virtueller Server und Speichercontroller-Paritätsstreifen** über netzwerkgebundene Server-Appliances als Hardware-/Speicher-Failover-Ersatz für Laufwerks-RAID.
- **Algebraisches Computational RAID auf Morphismen über exakten Ringen:** Keines der Primitive dieser Studie verteilt passive Festplatten-Volumes oder Blockabbilder virtueller Maschinen. Stattdessen beruht Computational RAID unmittelbar auf **jahrzehntealter gemeinfreier mathematischer Informatik**: randomisierter Polynomidentitäts-Matrixverifikation (`Freivalds`, `1979` [14]), Polynominterpolation über endlichen Körpern und Fehlerlokalisierungs-Dekodierung (`Reed & Solomon`, `1960` [10]; `Berlekamp & Welch`, `1986` [12]), Matrixprüfsummen-`ABFT` (`Huang & Abraham`, `1984` [15]), MDS-codierter verteilter linearer Algebra (`Lee et al.`, `2018` [11]), `Lagrange Coded Computing` (`Yu et al.`, `2019` [13]) sowie formal verifizierten Capability-Mikrokernels (`seL4`, `Klein et al.`, `2009` [16]). Die Ausführung über zustandslose, capability-begrenzte Morphismen mit `BLAKE3`-Belegprüfung und Landauer-Energieplanung besetzt einen orthogonalen, im Stand der Technik verankerten mathematischen Raum.

---

<div id="3-thermodynamic-selection-rule-crossover-inequalities-and-the-7-step-policy-compiler" class="anchor-alias" aria-hidden="true"></div>

## 3. Thermodynamische Auswahlregel, Kreuzungsungleichungen und der 7-stufige Richtlinien-Compiler

<div id="31-landauer-multiple-objective-equations-12-and-three-exact-crossover-inequalities" class="anchor-alias" aria-hidden="true"></div>

### 3.1 Zielfunktion des Landauer-Vielfachen (`Equations 1-2`) und drei exakte Kreuzungsungleichungen

Um Fehlertoleranzverfahren ohne willkürliche Heuristiken zu ordnen, wird jedes Kandidatenverfahren $s$, das den geforderten Fehler-/Nachzüglervertrag $(f, S)$ sowie die Vertraulichkeitsgrenze $\mathcal{C}$ erfüllt, über sein dimensionsloses **Landauer-Vielfaches** $\Lambda_s$ relativ zur thermodynamischen Bit-Festlegungsschranke nach `CODATA 2022` bei Raumtemperatur (`300 K`, $k_B T_{\text{amb}} \ln 2 = 2.870979\text{ zJ/bit}$) [17] bewertet:

$$
\Lambda_s = \frac{E_s}{B \cdot k_B T_{\text{amb}} \ln 2} \tag{1}
$$

wobei $B$ die Anzahl nützlicher, an den Aufrufer festgeschriebener Ausgabebits bezeichnet und $E_s$ die gesamte erwartete Energie des Verfahrens $s$ innerhalb einer einzigen homogenen Telemetrieklasse (`measured_j`, `reported_j` oder `est_j`) angibt. Unter allen zulässigen Verfahren $\mathcal{S}_{\text{valid}}(f, S, \mathcal{C})$, welche die Obergrenze unentdeckter Restfehler $\varepsilon_{\text{accept}}$ und die Latenzfrist $D$ einhalten, löst das optimale Verfahren $s^*$:

$$
s^* = \arg\min_{s \in \mathcal{S}_{\text{valid}}(f, S, \mathcal{C})} \Lambda_s \quad \text{subject to} \quad P_{\text{undetected}}(s) \le \varepsilon_{\text{accept}}, \quad T_{\text{makespan}}(s) \le D \tag{2}
$$

Die Auswertung von Gleichung `(2)` liefert **drei geschlossene Kreuzungsungleichungen** (`/data/liquid-raid/policy-compiler-and-landauer.json`):

1. **Ungleichung 1: Zuerst-Verifizieren (`Scrub`) dominiert codierte Parität (`RAID 5`), sobald eine günstige asymmetrische Verifikation existiert:**
   $$E_{\text{single}} + (2f + 1)E_{\text{verify}} + p_{\text{fault}} E_{\text{recover}} < \frac{K + 2f}{K} E_{\text{single}} + E_{\text{encode}} + p_{\text{fault}} E_{\text{decode}}$$
   Für ein $n \times n$-`GEMM` bei $n = 4096$, $f = 2$ und $p_{\text{fault}} = 10^{-3}$ kosten $(2f+1) = 5$ Freivalds-Prüfungen $\frac{15}{4096} E_{\text{single}} = 0.00366 E_{\text{single}}$ zuzüglich $0.002 E_{\text{single}}$ erwarteter Wiederherstellung = **`1.0057×`** und schlagen damit `MDS` mit $K = 8, N = 12$ (`1.503×`) um **`33.1%`** sowie statische Fünffach-Spiegelung (`5.000×`) um **`79.89%`**.
2. **Ungleichung 2: Codierte Parität (`RAID 5` / `RAID 6` `LCC`) dominiert den eskalierenden Spiegel (`RAID 1`), wenn Verifikation eine Neuauswertung verlangt und der Polynomgrad $\deg$ klein ist:**
   $$\frac{(K - 1)\deg + S + 2f + 1}{K} E_{\text{single}} + E_{\text{codec}} < \Bigl(3 + 2\bigl(1 - (1 - p_{\text{fault}})^3\bigr)\Bigr) E_{\text{single}}$$
   Existiert kein subkubischer Verifizierer (etwa bei Matrix-Vektor-Strömen oder mehrschichtigen Polynomblöcken, bei denen die Ausgabeprüfung einer Vollauswertung entspricht), so schlagen lineares `MDS` ($\deg = 1, S = 0, f = 2 \implies (K+4)/K = 1.50\times\text{-}2.00\times$) und quadratisches `LCC` ($\deg = 2, K = 4, f = 2 \implies 11/4 = 2.75\times$) das Verfahren `Compare-3 -> 5` (`3.005×`), während kubische oder höhere Polynome ($\deg \ge 3 \implies 14/4 = 3.50\times > 3.005\times$) sowie nicht-polynomielle Verzweigungen auf den **eskalierenden Spiegel `RAID 1`** übergehen.
3. **Ungleichung 3: Capability-`LP`-Striping (`RAID 0`) wird ausschließlich bei Kapazitätsüberlauf oder engen Fristen aktiviert:**
   $$\text{Stripe to node } i > 1 \iff \bigl(W_{\text{mem}} > M_1\bigr) \;\lor\; \left(\frac{W}{r_1} > D\right), \quad x^* = \arg\min_{x \ge 0} \sum_{i=1}^{m} x_i (e_{\text{comp},i} + e_{\text{move},i}) \;\;\text{s.t.}\;\; \frac{x_i}{r_i} \le D,\; \sum_{i=1}^{m} x_i = W$$
   Da $\sum_i (x_i / W)(e_{\text{comp},i} + e_{\text{move},i}) \ge \min_i e_{\text{comp},i}$ gilt, senkt Striping über entfernte Verbindungen mit $e_{\text{move},i} > 0$ **niemals** die unbeschränkte Gesamtenergie, solange Knoten $1$ bereits das niedrigste $e_{\text{comp},1}$ besitzt und die Frist $D$ einhält.

<div id="32-seven-step-ordered-policy-compiler-contract---energy---latency---supply" class="anchor-alias" aria-hidden="true"></div>

### 3.2 Siebenstufiger geordneter Richtlinien-Compiler (`Contract -> Energy -> Latency -> Supply`)

Die Laufzeitumgebung übersetzt jeden `.liq`- oder `WAIOS-SLS-ZC1`-Kernel-Deskriptor über eine deterministische `7`-stufige lexikographische Pipeline mit strikter Prioritätsordnung (**`1. Contract & Capabilities -> 2. Energy -> 3. Latency -> 4. Supply`**):

1. **Stufe 1 (`Contract / Capability Gate`):** Prüfe explizite `seL4`-`CapDL`- oder `WASI`-Ressourcenschranken; weise pauschale `POSIX`-Autorität sofort ab (`admitted = false`).
2. **Stufe 2 (`Exact-Ring Determinism Gate`):** Prüfe $H_{\text{proc}} = 0$. Gleitkomma-Kernels mit `ULP`-Assoziativitätsdrift können keine exakte herstellerübergreifende Hash-Abstimmung nutzen und werden auf Einzelarchitektur-Ausführung oder Intervallschranken festgelegt ([`/papers/numeric-regime-reconciliation/`](/papers/numeric-regime-reconciliation/)).
3. **Stufe 3 (`Confidentiality Gate`):** Tragen Eingaben private oder sensible Markierungen, verbiete externes Sharding auf nicht vertrauenswürdige Knoten; wähle lokales `Scrub` auf eigener Hardware (`~1.01×`), sofern kein explizites `FHE`-/`zkML`-Budget ($10^3\text{-}10^5\times$) freigegeben wurde.
4. **Stufe 4 (`Algebraic Linearity & Parity-Eligibility Gate`):** Analysiere Verzweigungsentropie des AST und Polynomgrad. Jede datenabhängige Verzweigung (`if`, Begrenzung/Clamp, Nachschlagetabellen-Kontrollfluss, Tokenizer-Merge, `SAT`-/`LRAT`-Schritt) erzwingt **`parity_eligible = false`** und schließt `RAID 5` sowie `RAID 6` bedingungslos aus.
5. **Stufe 5 (`Landauer Energy Minimization`):** Wähle unter allen nach den Stufen 1-4 verbliebenen Verfahren jenes $s^*$, das $\Lambda_s$ minimiert (`Scrub` $<$ `MDS` $<$ `deg-2 LCC` $<$ `Escalating Compare-3->5` $<$ `Static Always-5`).
6. **Stufe 6 (`Deadline LP Striping`):** Löse Ungleichung 3 (`solve_capability_lp`) und wecke entfernte Knoten streng in aufsteigender Reihenfolge von $e_{\text{comp},i} + e_{\text{move},i}$ nur so weit, bis $D$ und $M_i$ erfüllt sind.
7. **Stufe 7 (`Multi-Vendor Supply & Hot-Spare Diversity`):** Weise unabhängigen Quorum-Plätzen verschiedene Siliziumhersteller (`Apple`, `AMD`, `Intel`, `NVIDIA`, `Qualcomm`) zu, sodass kein korrelierter Mikroarchitektur-Erratum-Fehler und kein Einzelchip-Lieferengpass den Pool gefährdet.

---

<div id="4-live-three-vendor-hardware-execution-phase-0-telemetry--phase-1-digests" class="anchor-alias" aria-hidden="true"></div>

## 4. Live-Hardwareausführung über drei Hersteller (`Phase 0`-Telemetrie & `Phase 1`-Prüfsummen)

<div id="41-replacing-tdp--utilization-phase-0-and-fixture-strings-phase-1-on-live-fleet-metal" class="anchor-alias" aria-hidden="true"></div>

### 4.1 Ablösung von `TDP × Utilization` (`Phase 0`) und Fixture-Zeichenketten (`Phase 1`) auf realer Flotten-Hardware

Frühere vorläufige Clusterschätzungen näherten Energie oft über `TDP × utilization` an und prüften eigenständige `#![no_std]`-Quorum-Kombinatoren in `ucb-silicon` an deterministischen Fixture-Zeichenketten (`"mill-core-step-canonical"`). Um beide Lücken gleichzeitig zu schließen:

- **`Phase 0` (Root-freie Hardwarezähler-Telemetrie):** Auf `macOS arm64` streamt unser Messrahmen alle `100 ms` root-frei Hardware-Energietelemetrie aus `IOReport` über `macmon pipe` (`chip_power`, `cpu_power`, `gpu_power`, `sys_power` -> `reported_j`). Auf `Linux x86_64` liest er vor und nach der Kernelausführung exakte Hardware-Package-Mikrojoulezähler aus `/sys/class/powercap/intel-rapl:0/energy_uj` zusammen mit `25 ms` `/sys/class/hwmon/*/power1_average`-`amdgpu`-Telemetrie (`reported_j`) aus und räumt beim Beenden sämtliche temporären Kompilierungsartefakte in `/tmp` auf.
- **`Phase 1` (Live-Ausführung von `W1`-`W4` & Quorum über drei Hersteller):** Am `2026-12-03 UTC` liefen identische ganzzahlige C11-Kernels (`-O3`, natives `ARM64 NEON` unter `Apple clang 21.0.0` gegenüber `x86_64 AVX2` unter `Ubuntu clang 21.1.8`) live über `SSH` auf drei physischen Rechnern dreier konkurrierender Siliziumhersteller (`/data/liquid-raid/live-cross-vendor-digests.json`):
  1. **Hersteller 1 (`Apple`):** `Davids-Mac-Studio-M3-Ultra-256GB.local` (`Darwin 27.2.0 arm64`, **`Apple M3 Ultra`**, `256 GiB` `UMA`).
  2. **Hersteller 2 (`AMD`):** `framework-128gb-0001` (`Linux 7.0.0-44-generic x86_64`, **`AMD Ryzen AI Max+ 395 w/ Radeon 8060S`**, `128 GiB`).
  3. **Hersteller 3 (`Intel`):** `djc-asus-rog` (`Linux 7.0.0-43-generic x86_64`, **`13th Gen Intel Core i9-13900H`**).

| Live-Arbeitslast (`Phase 1`) | `Apple M3 Ultra` (`arm64` `IOReport` `reported_j`) | `AMD Ryzen AI Max+ 395` (`x86_64` `RAPL` `reported_j`) | `Intel Core i9-13900H` (`x86_64` `RAPL` `reported_j`) | Identische Live-3-Hersteller-`BLAKE3`- & `SHA-256`-Prüfsummen (`0`-Bit-Drift) |
| :--- | :--- | :--- | :--- | :--- |
| **`W1` Kanonischer `(3,4,5)`-Butterfly** (`dim = 4096`, `12` Schichten, `32 KB`) | **`0.027 ms`** (`0.0028 J` `reported_j`) | `0.095 ms` (`0.0888 J` `reported_j`) | `0.075 ms` (`0.1182 J` `reported_j`) | `BLAKE3`: `bd46d6925ab260c7...` · `SHA-256`: `e9a284015ea76a99...` (**3/3 + Python exakt**) |
| **`W1` Dauerhafter `8`-Tripel-Butterfly** (`dim = 4096`, `25,000` verkettete Durchläufe) | **`906.69 ms`** (**`99.31 J`**, `3.97 mJ/pass`) | `5,737.56 ms` (`331.15 J`, `13.25 mJ/pass`) | `5,509.07 ms` (`307.61 J`, `12.30 mJ/pass`) | `BLAKE3`: `8211a656f4e2e71d...` · `SHA-256`: `572ddcff86c5ac60...` (**3/3 exakt**) |
| **`W2` `Int8 × Ternary GEMM`** (`n = 512`, `160` Durchläufe, `1.05 MB`) | **`360.31 ms`** (**`37.65 J`**, **`0.235 J/GEMM`**) | `2,822.83 ms` (`224.79 J`, `1.405 J/GEMM`) | `3,092.31 ms` (`105.98 J`, `0.662 J/GEMM`) | `BLAKE3`: `b65079d3e187634f...` · `SHA-256`: `97727dd81e7eefdd...` (**3/3 exakt**) |
| **`W3` Gekacheltes `Int8 × Ternary GEMM`** (`512 × 4096 × 4096`-Kachel, `2` Durchläufe, `8.39 MB`) | **`391.41 ms`** (**`37.33 J`**, **`18.66 J/tile`**) | `2,129.22 ms` (`130.59 J`, `65.30 J/tile`) | `2,478.74 ms` (`109.73 J`, `54.86 J/tile`) | `BLAKE3`: `b607557df922a974...` · `SHA-256`: `f15262d9b22491bf...` (**3/3 exakt**) |
| **`W4` `64`-Token-Mill-Core-Decode** (`d = 512`, `vocab = 4096`, `120` Ströme = `7,680` tok) | `8,981.39 ms` (`922.39 J`, `120.1 mJ/tok`) | `5,761.30 ms` (`363.51 J`, `47.3 mJ/tok`) | **`5,167.70 ms`** (**`209.30 J`**, **`27.3 mJ/tok`**) | `BLAKE3`: `18db1da15ca03b7f...` · `SHA-256`: `de87a83f8651ec3a...` (**3/3 exakt**, Tokens `[8,7,7,0,0,9,8,12...]`) |

Zwei empirische Befunde stechen unmittelbar hervor (`Abbildung 2`):

1. **Realer 3-Hersteller-Quorum-Abschluss für `3-of-4` ($f = 1$) und `3-of-5` ($f = 2$) (`10,000 / 10,000` Versuche):** Da `Apple`, `AMD` und `Intel` über alle fünf Arbeitslasten hinweg unabhängig identische `256`-Bit-Prüfsummen erzeugen (und `W1` Spur für Spur mit einer unabhängigen reinen Python-Referenz übereinstimmt: `[497, 2661, -3975, 12552, -44752, -1273, -17272, 71496]`), heilt die direkte Übergabe dieser drei physischen Hersteller-Prüfsummen an `resolve_bft_quorum_4` (`3` Live-Hersteller + `1` byzantinischer Fehler) sowie `resolve_bft_quorum_5` (`3` Live-Hersteller + `2` gleichzeitige kolludierende oder unabhängige byzantinische Fehler) **`10,000 / 10,000` (`100.0%`)** zufällige Platzpermutationen und lehnt `100%` aller `2-of-4`-Pattsituationen sowie `2-of-5`-Dreifachfehler-Einbrüche ab.
2. **Live-Beweis, dass Spitzen-`TOPS` über wechselnde Lastformen versagt:** Der `Apple M3 Ultra` dominiert SIMD-vektorisierbare `GEMM`- und `4096`-breite Butterfly-Arbeitslasten (`W1`-`W3`) mit **`5.4×` bis `7.8×` höherer Echtzeitgeschwindigkeit** und **`3.3×` bis `6.0×` niedrigerem `reported_j`** (`0.235 J` gegenüber `1.405 J` bei `W2`). Auf `W4` hingegen, einer strikt seriellen Einzelkern-Autoregressionsschleife mit Engpass in der abschneidenden `64`-Bit-Ganzzahldivision, schlagen hoch taktende `x86_64`-Kerne (`Intel Core i9-13900H` mit **`209.30 J`** und `AMD Ryzen AI Max+ 395` mit **`363.51 J`**) den `M3 Ultra` (`922.39 J`, auf dem das Wachhalten eines `32`-Kern-`256 GB`-`UMA`-Packages für einen einzigen skalaren Thread `~102.7 W` Chipleistung verbraucht) um **`4.41×` bzw. `2.54×` niedrigeres `reported_j`**. Nur lastindizierte `reported_j`- / `measured_j`-Live-Tabellen, niemals Spitzen-`TOPS`, lenken sowohl `W3` als auch `W4` zu ihrem wahren Energieminimum.

![Abbildung 2: Live-Hardware-Bitidentitätsbelege über drei Hersteller und Fehlerinjektions-Benchmarks H0-H4](/figures/computational-raid/live-cross-vendor-quorum-and-falsifiers.svg)

---

<div id="5-falsifiable-evaluation-h0h4-and-negative-control-10000-trials-each" class="anchor-alias" aria-hidden="true"></div>

## 5. Falsifizierbare Auswertung: `H0`-`H4` und Negativkontrolle (jeweils `10,000` Versuche)

Jede Hypothese in `scripts/liquid-raid/run_computational_raid_experiments.py` (`master_seed = 20261203`, `10,000` Versuche je Verfahren, deterministisches Replay geprüft über `--verify-replay`) testet ein konkretes quantitatives Prüftor:

<div id="51-h0-escalating-mirror-compare-3---escalate-5-vs-always-5" class="anchor-alias" aria-hidden="true"></div>

### 5.1 `H0` Eskalierender Spiegel (`Compare-3 -> Escalate-5` vs. `Always-5`)

Unter einem byzantinischen Fehlermodell mit $f = 2$ über einen `5`-Hersteller-Pool ist es gegenüber Kollusion unsicher, anfangs nur `2` Replikate auszuführen, da sich zwei kolludierende byzantinische Knoten auf eine gefälschte Prüfsumme einigen könnten. Die Ausführung auf **`3` unabhängigen Herstellerknoten (`Compare-3`)** schließt diese Lücke per Schubfachprinzip: Sind höchstens $f = 2$ Knoten im `5`-Knoten-Pool fehlerhaft, so enthält jede einstimmige `3`-er-Gruppe mindestens $3 - 2 = 1$ ehrlichen Knoten, womit eine einstimmige Dreier-Übereinstimmung exakt und frei von Fehlannahmen ist. Nur wenn Stufe 1 eine Abweichung feststellt, weckt der Koordinator die Knoten `4` und `5`, um `resolve_bft_quorum_5` auszuführen (`/data/liquid-raid/h0-escalating-mirror.json`):

- **Nominale `SDC` ($p_{\text{fault}} = 10^{-3}$):** Eskaliert in `26 / 10,000` Versuchen (`3.0052×` vs. `5.000×` homogene Energie = **`39.90%` Reduktion**, oberhalb der Schranke `>= 35%`; sowie **`72.89%` `reported_j`-Reduktion** [`1.196 J` vs. `4.413 J`], wenn die `3` Flottenhosts mit den niedrigsten Joule-Werten zuerst gereiht werden), bei **`0 / 10,000` unentdeckten Fehlern**.
- **Feindliche `5%` kolludierende byzantinische Angriffe mit `f = 2` + $10^{-2}$ Zufallsfehler:** Eskaliert in `765 / 10,000` Versuchen und spart weiterhin **`36.94%` homogene** sowie **`67.49%` heterogene** Energie bei **`0 / 10,000` unentdeckten Fehlern**. (In kollusionsfreien Pools mit $f = 1$ benötigt `Compare-2 -> Escalate-3` im Mittel `2.0022` Replikate = **`49.95%` unter `4`-fach-`BFT`** und `33.26%` unter `Always-3`.)

<div id="52-h1-coded-parity-mds-coded-integerternary-gemm-over-mathbbf_261-1" class="anchor-alias" aria-hidden="true"></div>

### 5.2 `H1` Codierte Parität (`MDS`-codiertes Ganzzahl-/Ternär-`GEMM` über $\mathbb{F}_{2^{61}-1}$)

Das Zerlegen von `int8`-Aktivierungen $A$ in $K$ Zeilenblöcke und Auswerten polynomieller Shards $\tilde{A}_s = \sum_{m=0}^{K-1} A_m x_s^m \pmod{2^{61}-1}$ über $N = K + 2f$ Worker ($f = 2$) erlaubt jedem Worker, genau `1 / K` eines `GEMM` zu berechnen. Nach Rückkehr faltet eine frische zufällige Spaltenprojektion $r \in \mathbb{F}_{2^{61}-1}^{n}$ die Matrixsyndrome auf ein eindimensionales Reed-Solomon-Codewort zusammen, das über Berlekamp-Welch-Fehlerlokalisierung (`berlekamp_welch_locate_2_errors`) und anschließende exakte Lagrange-Interpolation gelöst wird (`/data/liquid-raid/h1-coded-matmul-mds.json`):

- **`K = 4, N = 8` ($f = 2$ byzantinische Fehler oder $2f = 4$ Nachzügler):** Kostet **`2.0020×`** Einzel-`GEMM`-Operationen = **`0.4004×` der Fünffach-Spiegelenergie** (`59.96%` Ersparnis, Tor `<= 0.5×` bestanden) und stellt exakte vorzeichenbehaftete Ganzzahlen in **`10,000 / 10,000`** Versuchen mit byzantinischen Fehlern an unbekannten Positionen sowie `4`-Shard-Auslöschungen wieder her (`0` unentdeckte Korruptionen).
- **`K = 8, N = 12` ($f = 2$ byzantinische Fehler oder $2f = 4$ Nachzügler):** Kostet **`1.5029×`** Einzel-`GEMM`-Operationen = **`0.3006×` der Fünffach-Spiegelenergie** (`69.94%` Ersparnis) und erreicht ebenfalls **`10,000 / 10,000`** bitgenaue Wiederherstellungen (`0` unentdeckte Korruptionen).

<div id="53-h2-verify-first-secret-seed-freivalds-vs-forged-huangabraham-abft" class="anchor-alias" aria-hidden="true"></div>

### 5.3 `H2` Zuerst-Verifizieren (`Secret-Seed Freivalds` vs. gefälschtes `Huang-Abraham ABFT`)

Klassisches Huang-Abraham-`ABFT` [15] prüft Zeilen- und Spaltensummen mit einem **festen, öffentlich bekannten Gewichtsvektor** $\mathbf{1} = (1, \dots, 1)^T$. Über `10,000` adversarische Versuche (`/data/liquid-raid/h2-freivalds-verify-first.json`) injiziert ein Angreifer balancierte $2 \times 2$-Schachbrettstörungen ($\Delta_{i_1,j_1} = +\delta, \Delta_{i_1,j_2} = -\delta, \Delta_{i_2,j_1} = -\delta, \Delta_{i_2,j_2} = +\delta$), die zugleich im Rechts- und im Linksnullraum von $\mathbf{1}$ liegen:

- **Huang-Abraham-`ABFT` mit festem Vektor:** Erleidet **`10,000 / 10,000` (`100.0%`) Fehlannahmen**; jede einzelne korrumpierte Matrix passiert sowohl Zeilen- als auch Spaltensummen-Invarianten unbemerkt.
- **Post-Commit-Freivalds mit geheimer Saat ($2f + 1 = 5$ Prüfungen $\pmod{2^{61}-1}$):** Da $r^{(1)}, \dots, r^{(5)}$ erst *nach* dem Commit von $C'$ durch den Worker aus einem CSPRNG gezogen werden, beträgt die Täuschungswahrscheinlichkeit höchstens $(2^{61}-1)^{-5} = 1.53 \times 10^{-92}$. Geheimsaat-Freivalds erkennt **`10,000 / 10,000` (`100.0%`)** gefälschte Matrizen (`0` Fehlannahmen) bei **`1.0057×`** Einzellauf-Energie für $n = 4096$ (`18.768 J` vs. `18.663 J` auf `M3 Ultra`, **`79.89%` unter `Always-5`**) und **`1.0313×`** bei $n = 512$ (`<< 1.2×`-Tor).

<div id="54-h3-capability-sized-lp-striping-vs-equal-split-and-mac-ssi-grounding" class="anchor-alias" aria-hidden="true"></div>

### 5.4 `H3` Fähigkeitsbemessenes `LP`-Striping vs. Gleichaufteilung und `mac-ssi`-Verankerung

Das Lösen des Capability-`LP` über gemessene Flottenraten für `W3` (`Apple M3 Ultra` lokal über `UltraFusion` mit `5.110 tiles/s`, `18.663 J/tile`; `Apple M5 Max` über `10 GB/s` `TB5` mit `3.450 tiles/s`, `21.820 J/tile` inklusive `0.42 J` `TB5`-Transportenergie; `AMD Ryzen AI Max+ 395` über `30 Gbps` `USB4` mit `0.939 tiles/s`, `66.247 J/tile` inklusive `0.95 J` Transportenergie; `/data/liquid-raid/h3-lp-capability-striping.json`) belegt beide Hälften von Ungleichung 3:

1. **Lockere Frist ($W = 100$ Kacheln, $D = 25.0\text{ s} \ge 19.57\text{ s}$):** Das `LP` weist **`100.0%` dem `M3 Ultra` und `0.0%` entfernten Knoten zu** (`1,866.3 J`) und erklärt damit quantitativ, warum `ssi serve` in `mac-ssi` von **`40 tok/s` (`1`-Knoten `M3 Ultra`)** auf **`22 tok/s` (`3`-Knoten `ggml-rpc`)** fiel, obwohl `Super-120B-Q3` (`~66 GB`) bereits vollständig in das `~238 GB` große Metal-Working-Set eines einzelnen `256 GB`-Studios passte.
2. **Enge Frist ($W = 100$ Kacheln, $D = 14.0\text{ s} < 19.57\text{ s}$):** Einzelknoten-Ausführung kann $D$ nicht einhalten. Naive Gleichaufteilung (`Equal-Split`, je `33.33` Kacheln) staut sich hinter dem langsamsten Knoten (`35.49 s` Gesamtdauer = **`2.818 tiles/s`**, verfehlt das `14.0 s`-`SLA`!) und verbraucht dabei `3,557.7 J`. Das Capability-`LP` weist `71.54` Kacheln dem `M3 Ultra`, `28.46` Kacheln dem `M5 Max` (`TB5`) und `0.0` dem `USB4`-Knoten zu, trifft $D = 14.0\text{ s}$ exakt (**`7.143 tiles/s` = `2.535×` schneller als die Untergrenze der Gleichaufteilung**) bei **`1,956.1 J` (`45.02%` Energiereduktion** sowie **`44.83%` mittlerer Ersparnis** über `10,000` randomisierte enge Fristen, weit oberhalb des `> 15%`-Tors).

<div id="55-h4-15-single-chip-swap-shield-and-10000-trial-branchy-negative-control" class="anchor-alias" aria-hidden="true"></div>

### 5.5 `H4` `1.5×`-Einzelchip-Austauschschutzschild und verzweigte Negativkontrolle über `10,000` Versuche

- **`H4` (Flottenstörungsschild $1 + 0.5/N$, `/data/liquid-raid/h4-chip-swap-shield.json`):** Unterwirft man `1` Knoten einem `1.5×`-Generationssprung oder einer `1/1.5×`-(`0.667×`-)Drosselung bzw. Ersatzlieferung, schwankt eine Einzelchip-Architektur ($N = 1$) um **`+50.00%` / `-33.33%`** (`>= 30%` Ausschlag). Über einen fähigkeitsgestripten $N$-Knoten-Liquid-RAID-Pool folgt die Flottenkapazität exakt $1 + (\alpha - 1)/N$: **`+16.67%` / `-11.11%` bei $N = 3$** und **`+10.00%` / `-6.67%` bei $N = 5$**, bei **`10,000 / 10,000` (`100.0%`) Invarianz der goldenen `BLAKE3`-Prüfsumme**. Selbst der für `Apple M6` projizierte Zuwachs von `~10%-12%` (`1T`) und `~21%-27%` (`MT`) gegenüber `M5` verschiebt einen `5`-Knoten-Pool lediglich um `+4.2%-5.4%` und neutralisiert damit den Upgrade-Zwang einzelner Anbieter.
- **Negativkontrolle (`Branchy Kernel Parity Exclusion`):** Beim Testen von `10,000` nichtlinearen verzweigten Kernels (`json_wai2_strict_parser`, `sel4_capdl_commit_gate`, `bpe_branch_tokenizer`, `rup_lrat_clause_checker`, `conditional_cinder_rollback`) setzt Stufe 4 des Richtlinien-Compilers **`parity_eligible = false` in `10,000 / 10,000` (`100.0%`) Fällen** (`0` Fehlleitungen), wohingegen das Erzwingen linearer Parität $g(x_1 + x_2) \stackrel{?}{=} g(x_1) + g(x_2)$ auf stückweise verzweigenden Operatoren **`10,000 / 10,000` (`100.0%`)** algebraische Prüfungen verfehlt.

![Abbildung 3: Verfahrenswahl nach Landauer-Vielfachem, geordneter 7-stufiger Richtlinien-Compiler und Post-TOPS-Beschaffungsrubrik](/figures/computational-raid/landauer-policy-compiler-and-procurement.svg)

---

<div id="6-post-tops-hardware-procurement-rubric-and-2026-frontier-landscape" class="anchor-alias" aria-hidden="true"></div>

## 6. Post-TOPS-Hardwarebeschaffungsrubrik und Frontier-Landschaft 2026

<div id="61-replacing-peak-tops-with-a-five-axis-procurement-rubric" class="anchor-alias" aria-hidden="true"></div>

### 6.1 Ablösung von Spitzen-`TOPS` durch eine fünfachsige Beschaffungsrubrik

Spitzen-`TOPS` verschweigt Speicherresidenz, Verbindungsklippen, Verifikationsaufwand und Leerlauf-Packageleistung. Computational RAID ersetzt Spitzen-`TOPS` durch fünf messbare Beschaffungskoordinaten (`Abbildung 3`):

1. **Verifizierte Joule pro Aufgabe ($J_{\text{verified}}$ nach Lastklasse):** Miss `measured_j` oder `reported_j` einschließlich Freivalds-/MDS-/Quorum-Verifikation sowohl auf dichten Kacheln (`W3`) als auch bei serieller Steuerung (`W4`).
2. **Nutzbare Beschleuniger-Working-Set-Dollar (`$ / Working-Set GB`):** Wie `plan_shards` in `mac-ssi` auf realer Hardware nachwies, begrenzt macOS Metal nutzbare GPU-Puffer-Working-Sets auf `75%-93%` des physischen `RAM` abzüglich `KV`- und Scratch-Reserve. Die Beschaffung muss **nutzbare `OOM`-freie Working-Set-Gigabyte** bepreisen, niemals bloßen Nenn-`RAM`, und exakte Arithmetik wahren: Ein **`Apple M5 Ultra` Mac Studio mit `512 GB` (`$22,299`, `Herstellerangabe`)** entspricht dem Rohspeicher von **`8` `64 GB` `M5 Pro` Mac minis (`8 × 64 GB = 512 GB`; während `5 × 64 GB = 320 GB` ergibt, nicht `512 GB`)** und vermeidet zugleich `7` externe `250×`-Bandbreitenklippen über `TB5`, sobald ein `350B-450B`-Modell in ein einziges `512 GB`-`UltraFusion`-Package passt!
3. **Package-zu-Fabric-Bandbreitenverhältnis & Transportenergie ($B_{\text{pkg}} / B_{\text{link}}, e_{\text{move}}$):** Stelle `2.5 TB/s` On-Package-`UltraFusion` sowohl direktem `10 GB/s`-`TB5` (`hop_limit = 1` für `RDMA`, null Hubs) als auch optischen Speicherpools im Rack-Maßstab gegenüber, etwa dem auf der **`SC26` von `Marvell` / `Penguin Solutions` gezeigten photonischen `16 TB`-`CXL`-Speicherpool** (`Herstellerangabe`).
4. **Root-freie Telemetrie & Ganzzahldurchsatz über exakten Ringen:** Fordere zugängliche `IOReport`-, `RAPL`- oder `INA238`-Schienen neben schnellen `int8`-/`int32`-/`int64`-Pipelines ohne Nicht-Assoziativität von Gleitkomma-`FMA`.
5. **Herstellerübergreifende Fehlerunabhängigkeit (`>= 3` verschiedene Siliziumhersteller):** Besetze niemals sämtliche Plätze eines `RAID 1`- oder `RAID 5`-Quorums aus einer einzigen Foundry, Mikroarchitektur oder Compiler-Codegenerierung.

<div id="62-situating-computational-raid-against-20242026-research-and-silicon-milestones" class="anchor-alias" aria-hidden="true"></div>

### 6.2 Einordnung von Computational RAID gegenüber Forschungs- und Siliziummeilensteinen 2024-2026

| Benchmark / System 2024-2026 | Primäre Kennzahl & Offenlegungsklasse | Strukturelles Verhältnis zu Computational RAID |
| :--- | :--- | :--- |
| **`Taalas HC1` (`AMD`-Übernahme für `$2.9B`, 17. Nov. 2026)** [18] | `53B` Transistoren, `815 mm²` Retikel, Masken-`ROM`-`3/6-bit`-Gewichte, `2.5 kW/server` (`Herstellerangabe`; informelle Angaben von `200 W/chip` sind **unbestätigt**) | Belegt die physikalische Grenze abruffreier Spezialisierung (`~17,000 tok/s`), opfert jedoch **jegliche Fluidität** (jede Gewichtsänderung erfordert neue Wafermasken); Liquid Mill Cores + `RAID` realisieren Laufzeitspezialisierung auf eigener universeller Hardware |
| **`HeteroMosaic`** (`UIUC-ChenLab`, `MICRO 2026`) [19] | Architektonische Obergrenzenmodellierung heterogener Beschleuniger-Mosaike (`Literatur / Berichtet`) | Etabliert theoretische Planungsobergrenzen in der Simulation; Computational RAID ergänzt physische herstellerübergreifende Live-Prüfsummen mit `H_proc = 0`, `TB5`-/`USB4`-Transportkosten und byzantinische Heilung |
| **`EPFL uBFT`** (`ASPLOS 2023`) [20] & **`Chop Chop`** (`OSDI 2024`) [21] | `uBFT`: **`~10 µs`** `RDMA`-Tail-Latenz bei BFT-Zustandsmaschinenreplikation; `Chop Chop`: **`43.6M msg/s`** BFT-Ordnung bei **`3.6 s`** Batch-Latenz (`Literatur / Berichtet`) | Lösen **Konsens/Nachrichtenordnung** an entgegengesetzten Latenz-Durchsatz-Polen, verlangen aber weiterhin `2f + 1`-fache Zustandsausführung; `RAID 5` (`MDS`) und `Scrub` (`Freivalds`) senken die *Rechenausführung* von `5×` auf `1.006×-1.503×` |
| **`Contagion`** (`DISC 2019`) [22] | Führerlose probabilistische byzantinische Einigung in **`O(log N)`** Nachrichtenstichproben ohne globale Sperren (`Literatur / Berichtet`) | Ergänzt die `CALM`-Halbverbandsverbreitung beim Skalieren von `Compare-3 -> 5`-Beleg-Gossip auf große Peer-Pools ohne Koordinator-Engpass |
| **`ParaVerser`** (`2025`) [23] & **`MEEK`** (`DAC 2025`) [24] | Mehrkern-/heterogene Ausführungsprüfung auf Kernebene (`MEEK`) und parallele diverse Verifikation (`ParaVerser`) gegen Silizium-`SDC` (`Literatur / Berichtet`) | Fangen chipinterne `SDC` über lokale Prüferkerne ab; Computational RAID hebt die Prüfung über unabhängige Chiphersteller (`Apple + AMD + Intel`) und algebraische `GF(2^{61}-1)`-Codes |
| **`CENTAUR`** (`IEEE A-SSCC 2025`) [25] & **`Occamy`** (`ETH Zürich`, `2024-2025`) [26] | `CENTAUR`: **`38.5 TFLOPS/W`** Mixed-Precision-`CIM`-Makro; `Occamy`: Dual-Chiplet mit **`432` `RV32G`-Kernen** + `HBM2e` (`Literatur / Berichtet`) | Kommende Rechen-Chiplets mit extrem niedrigem $\Lambda_s$ und offene `RISC-V`-Vielkernsysteme fügen sich ohne Änderung von `.liq`-Verträgen direkt in Stufe 5 und Stufe 7 des Richtlinien-Compilers ein |

---

<div id="7-pre-registered-falsifiers-craid-f0craid-f6-and-reproducible-manifest" class="anchor-alias" aria-hidden="true"></div>

## 7. Vorregistrierte Falsifikatoren (`CRAID-F0`-`CRAID-F6`) und reproduzierbares Manifest

Alle `7` vorregistrierten Falsifikatoren und `9` inhaltsadressierten JSON-Artefakte unter `/data/liquid-raid/` reproduzieren sich bitidentisch über `python3 scripts/liquid-raid/run_computational_raid_experiments.py --verify-replay` (`REPLAY_OK: 9/9`, Manifest `sha256: 5f6b92990709991529d448eef14ecad70ec30d07d7e90f452b4d6d1f40c3dd52`), direkt gekoppelt mit dem `#![no_std]`-Crate-Modul `ucb-silicon::raid` in [`UCB v2.3.0 (@ 3514d91)`](/papers/universal-coding-basis/) ([`/data/computational-raid-conformance.json`](/data/computational-raid-conformance.json), `6,203 B`, `SHA-256 766253fe...`, `BLAKE3 b8664825...`: `Freivalds Fp61`-$O(n^2)$-Matrixprüfung zur Erkennung adversarischer Umgehungen fester `ABFT`-Prüfsummen, `LCC K = 4 / N = 8` zur Heilung aller `28` Zweifach-Fehlerpaare, `resolve_bft_quorum_5` zur Heilung von `2` byzantinischen Fehlern, `10 / 10` Null-Bit-Ziele von Liquid Silicon, modellierte `est_j`-Carnot-Kryountergrenze von `750 pJ` sowie ausführbare `.liq`-Partitur `examples/04_raid_verify_first_gemm.liq` mit bijektiver `64 B`-`LIQB1`-Rundreise), [Geführtem Labor #25 (`/tutorials/?lab=lab-25-ucb-v2-3-sensory-bci-raid-h66`)](/tutorials/?lab=lab-25-ucb-v2-3-sensory-bci-raid-h66) und [Replikationspaket #27 (`/replication/#ucb-v2-3-sensory-bci-computational-raid-h66`)](/replication/#ucb-v2-3-sensory-bci-computational-raid-h66):

| Falsifikator-ID | Hypothese & konkretes Widerlegungstor | Gemessenes Ergebnis (`10,000` Versuche / Live-Hardware) | Urteil |
| :--- | :--- | :--- | :--- |
| **`CRAID-F0`** | Live-Ausführung `W1`-`W4` über `Apple ARM64`, `AMD Zen 5` und `Intel x86_64` muss auf `0` Bit übereinstimmen (`SHA-256` & `BLAKE3`) und `10,000 / 10,000` `3-of-4`- sowie `3-of-5`-Live-Quoren heilen | `5 / 5` Live-Arbeitslasten bitgenau über `3` Hersteller + Python-Referenz; `10,000 / 10,000` `BFT`-Heilungen; `IOReport`- & `RAPL`-`reported_j` erfasst | `PASS` |
| **`CRAID-F1`** | `H0` `Compare-3 -> Escalate-5` muss `Always-5`-Energie um `>= 35%` bei `0 / 10,000` unentdeckten Fehlern unter Kollusion mit $f \le 2$ senken | **`39.90%` homogene** & **`72.89%` Joule-sortierte** Reduktion ($p = 10^{-3}$); `36.94%` unter `5%` aktiver Kollusion; `0 / 10,000` übersehen | `PASS` |
| **`CRAID-F2`** | `H1` `MDS`-codiertes `GEMM` ($K=4,N=8$ & $K=8,N=12$) muss bei `<= 0.5×` der Fünffach-Spiegelenergie mit `0 / 10,000` übersehenen Korruptionen laufen | **`0.4004×`** ($K=4,N=8$) und **`0.3006×`** ($K=8,N=12$) des Fünffach-Spiegels; **`0 / 10,000`** byzantinische oder `4`-Auslöschungs-Fehlschläge | `PASS` |
| **`CRAID-F3`** | `H2` im Nullraum gefälschte Matrizen müssen festes `ABFT` täuschen, während `2f+1`-Geheimsaat-Freivalds `10,000 / 10,000` bei `< 1.2×` Energie erkennt | Festes `ABFT`: **`10,000 / 10,000` Fehlannahmen (`100%`)**; Geheimsaat-Freivalds: **`10,000 / 10,000` erkannt** bei **`1.0057×`** ($n=4096$) / **`1.0313×`** ($n=512$) | `PASS` |
| **`CRAID-F4`** | `H3` Capability-`LP` muss bei lockerem $D$ `0` entfernte Stripes zuweisen und bei engem $D$ Gleichaufteilung um `> 15%` Energie + höheren Durchsatz schlagen | `0%` entfernt bei lockerem $D$ (Diagnose für `mac-ssi` `40 -> 22 tok/s`); **`45.02%` Energieersparnis** (`44.83%` Mittel über `10k`-Sweep) & **`2.535×` Durchsatz** ggü. Gleichaufteilung | `PASS` |
| **`CRAID-F5`** | `H4` `1.5×`- / `0.667×`-Chipwechsel muss $N=1$ um `>= 30%` auslenken, aber $N=3, 5$ auf $1 + (\alpha - 1)/N$ bei `100%` Prüfsummeninvarianz begrenzen | $N=1$: `+50.0% / -33.3%`; $N=3$: **`+16.67% / -11.11%`**; $N=5$: **`+10.00% / -6.67%`**; **`10,000 / 10,000` exaktes `BLAKE3`** | `PASS` |
| **`CRAID-F6`** | Negativkontrolle: `7`-stufiger Compiler muss `10,000 / 10,000` verzweigte Parser-/Commit-Kernels auf `parity_eligible = false` leiten | **`0 / 10,000` Fehlleitungen** (`100%` `parity_eligible = false`); erzwungene lineare Parität verfehlte `10,000 / 10,000` algebraische Prüfungen | `PASS` |

| Artefaktpfad (`/data/liquid-raid/`) | Größe (`B`) | `SHA-256`-Präfix | Wissenschaftlicher & Hardware-Inhalt |
| :--- | :--- | :--- | :--- |
| [`/data/liquid-raid/live-cross-vendor-digests.json`](/data/liquid-raid/live-cross-vendor-digests.json) | `16,285` | `25f9f065b9b77afc...` | Live-`SSH`-Hardwarebelege (`Apple M3 Ultra`, `AMD Ryzen AI Max+ 395`, `Intel Core i9-13900H`), `IOReport`-/`RAPL`-`reported_j`, `3-of-4`- & `3-of-5`-Live-Quoren über `10,000` Versuche |
| [`/data/liquid-raid/h0-escalating-mirror.json`](/data/liquid-raid/h0-escalating-mirror.json) | `2,469` | `f3218a9a963ad503...` | `H0` `Compare-3 -> Escalate-5` vs. `Always-5` (`39.90%` homo / `72.89%` hetero Ersparnis, `0 / 10,000` übersehen) |
| [`/data/liquid-raid/h1-coded-matmul-mds.json`](/data/liquid-raid/h1-coded-matmul-mds.json) | `1,633` | `a32a8c9c6f12880b...` | `H1` Reed-Solomon-`MDS`-codiertes `GEMM` über $\mathbb{F}_{2^{61}-1}$ (`0.3006×` & `0.4004×` von Fünffach, Berlekamp-Welch `10,000 / 10,000`) |
| [`/data/liquid-raid/h2-freivalds-verify-first.json`](/data/liquid-raid/h2-freivalds-verify-first.json) | `1,074` | `757719cf0f02eb46...` | `H2` `10,000` im Nullraum gefälschte Matrizen (`100%` Versagen festen `ABFT`s vs. `100%` Geheimsaat-Freivalds-Erkennung bei `1.0057×`) |
| [`/data/liquid-raid/h3-lp-capability-striping.json`](/data/liquid-raid/h3-lp-capability-striping.json) | `2,946` | `57c59402349ee3cf...` | `H3` Capability-`LP`-Löser, `TB5`-/`USB4`-Transportenergie, `mac-ssi`-Diagnose `40 -> 22 tok/s`, `10,000` Versuche unter engen Fristen |
| [`/data/liquid-raid/h4-chip-swap-shield.json`](/data/liquid-raid/h4-chip-swap-shield.json) | `1,932` | `c84507a1f1d33120...` | `H4` `1.5×`- und `1/1.5×`-Einzelchip-Störungsreihe über $N = 1, 3, 5$ (`100%` Invarianz der goldenen Prüfsumme) |
| [`/data/liquid-raid/policy-compiler-and-landauer.json`](/data/liquid-raid/policy-compiler-and-landauer.json) | `3,214` | `48dc7747ca9b1227...` | `300 K`-Landauer-Vielfache $\Lambda_s$, `3` Kreuzungsungleichungen, `7`-stufiger Compiler und verzweigte Negativkontrolle über `10,000` Versuche |
| [`/data/liquid-raid/falsifier-report-craid.json`](/data/liquid-raid/falsifier-report-craid.json) | `3,189` | `881454e59bdf442f...` | Master-Verifikationsbuch `CRAID-F0`-`CRAID-F6` (`7 / 7 PASS`) |
| [`/data/liquid-raid/manifest.json`](/data/liquid-raid/manifest.json) | - | `5f6b929907099915...` | Inhaltsadressiertes `SHA-256`- und `BLAKE3`-Manifest über alle `8` Datenartefakte |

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
  <li>Q. Yu, S. Li, N. Raviv, S. M. M. Kalan, M. Soltanolkotabi, and S. A. Avestimehr, "Lagrange coded computing: Optimal design for resiliency, security, and privacy," in <i>Proceedings of AISTATS</i>, PMLR vol. 89, pp. 1215-1225, 2019.</li>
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
</ol>
