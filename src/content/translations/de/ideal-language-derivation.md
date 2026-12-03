---
title: "Die prototypische Idealsprache: Eine hergeleitete Formel und ein mehrstrategischer Forschungsplan"
deck: "Abkehr von der Konstruktaufzählung und Herleitung des Kandidaten L*_phi aus ersten Prinzipien: eine bodenparametrisierte Landauer-Minimierung über Felleisen-unabhängigen Primitiven hinweg über acht Rechenböden, einundzwanzig deterministische Verifikationsstrategien, zwölf Falsifikatoren und ein reproduzierbares differentielles (U, O, R)-Maß über 12,117 Sprachen."
source: ideal-language-derivation
lang: de
complete: true
---

<div id="the-prototypical-ideal-language-a-derived-formula-and-multi-strategy-research-plan" class="anchor-alias" aria-hidden="true"></div>

<ul id="terms" class="sr-only" aria-label="Definierte Akronyme und Abkürzungen">
  <li>ABI: Binäre Anwendungsschnittstelle (Application Binary Interface)</li>
  <li>ADC: Analog-Digital-Umsetzer</li>
  <li>ADT: Algebraischer Datentyp</li>
  <li>AGX: Grafik- und Rechenmodul für autonome Maschinen</li>
  <li>AI: Künstliche Intelligenz</li>
  <li>AIEE: American Institute of Electrical Engineers</li>
  <li>AMS: American Mathematical Society</li>
  <li>AMD: Advanced Micro Devices</li>
  <li>AOT: Vorabkompilierung (Ahead-Of-Time)</li>
  <li>API: Anwendungsprogrammierschnittstelle</li>
  <li>APU: Beschleunigte Verarbeitungseinheit (Accelerated Processing Unit)</li>
  <li>ARM64: 64-Bit-Arm-Architektur</li>
  <li>ASE: Konferenz Automated Software Engineering</li>
  <li>AWK: AWK text-processing language</li>
  <li>AST: Abstrakter Syntaxbaum</li>
  <li>BEAM: Bogdans abstrakte Erlang-Maschine</li>
  <li>BPF: Berkeley-Paketfilter (Berkeley Packet Filter)</li>
  <li>BSS: Reellwertiges Maschinenmodell von Blum-Shub-Smale</li>
  <li>BTF: BPF-Typformat (BPF Type Format)</li>
  <li>CACM: Communications of the ACM</li>
  <li>CAS: Inhaltsadressierter Speicher (Content-Addressed Storage)</li>
  <li>CBF: Kontrollbarrierefunktion</li>
  <li>CCC: Kartesisch abgeschlossene Kategorie (Cartesian Closed Category)</li>
  <li>CGO: Symposium Code Generation and Optimization</li>
  <li>CHERI: Durch Hardware-Fähigkeiten erweiterte RISC-Instruktionen</li>
  <li>CI: Kontinuierliche Integration (Continuous Integration)</li>
  <li>CIM: Kohärente Ising-Maschine</li>
  <li>CLBG: Computer Language Benchmarks Game</li>
  <li>CLR: Gemeinsame Sprachlaufzeitumgebung (Common Language Runtime)</li>
  <li>CMOS: Komplementärer Metall-Oxid-Halbleiter</li>
  <li>CPS: Fortsetzungsübergabestil (Continuation-Passing Style)</li>
  <li>CPU: Zentrale Verarbeitungseinheit</li>
  <li>CSP: Kommunizierende sequentielle Prozesse (Communicating Sequential Processes)</li>
  <li>CSS: Quantenfehlerkorrigierender Calderbank-Shor-Steane-Code</li>
  <li>CSV: Kommagetrennte Werte</li>
  <li>DAG: Gerichteter azyklischer Graph</li>
  <li>DC: Gleichstrom</li>
  <li>DMA: Direkter Speicherzugriff (Direct Memory Access)</li>
  <li>DOI: Digitaler Objektbezeichner (Digital Object Identifier)</li>
  <li>DRAM: Dynamischer Speicher mit wahlfreiem Zugriff</li>
  <li>DSL: Domänenspezifische Sprache</li>
  <li>DSP: Digitaler Signalprozessor</li>
  <li>EDVAC: Electronic Discrete Variable Automatic Computer</li>
  <li>ENTCS: Electronic Notes in Theoretical Computer Science</li>
  <li>FFT: Schnelle Fourier-Transformation</li>
  <li>FIFO: Hardware-Warteschlange nach dem Prinzip First-In, First-Out</li>
  <li>FPGA: Feldprogrammierbares Gate-Array</li>
  <li>G0: Granularität roher Knotentypen oder Nachschlagestufe in konstanter Zeit</li>
  <li>G1: Granularität kanonisierter Konstruktnamen</li>
  <li>G2: Granularität des Konzeptlexikons</li>
  <li>G3: Granularität auf Schichtebene</li>
  <li>GC: Automatische Speicherbereinigung (Garbage Collection)</li>
  <li>GHC: Glasgow Haskell Compiler</li>
  <li>GPAC: Universeller Analogrechner (General Purpose Analog Computer)</li>
  <li>GPU: Grafikverarbeitungseinheit</li>
  <li>HOPL: Konferenz History of Programming Languages</li>
  <li>HTML: HyperText Markup Language</li>
  <li>IBM: International Business Machines</li>
  <li>ICALP: Internationales Kolloquium Automata, Languages, and Programming</li>
  <li>IDL: Falsifikatorenfamilie zur hergeleiteten Idealsprache (Ideal Derived Language)</li>
  <li>IEEE: Institute of Electrical and Electronics Engineers</li>
  <li>INA238: Digitaler Präzisions-Leistungsmonitor von Texas Instruments</li>
  <li>INA3221: Dreikanal-Shunt- und Busspannungsmonitor von Texas Instruments</li>
  <li>IO: Ein- und Ausgabe</li>
  <li>IOReport: Root-freies Energietelemetrie-Subsystem auf Apple Silicon</li>
  <li>IQR: Interquartilsabstand</li>
  <li>IR: Zwischenrepräsentation (Intermediate Representation)</li>
  <li>ISA: Befehlssatzarchitektur</li>
  <li>JACM: Journal of the ACM</li>
  <li>JIT: Bedarfszeitkompilierung (Just-In-Time)</li>
  <li>JLAP: Journal of Logic and Algebraic Programming</li>
  <li>JSC: Virtuelle Maschine JavaScriptCore</li>
  <li>JSON: JavaScript Object Notation</li>
  <li>JVM: Virtuelle Java-Maschine</li>
  <li>KL: Kullback-Leibler-Divergenz</li>
  <li>LMCS: Logical Methods in Computer Science</li>
  <li>LLVM: Compiler-Infrastruktur Low Level Virtual Machine</li>
  <li>LSP: Sprachserver-Protokoll (Language Server Protocol)</li>
  <li>LUT: Nachschlagetabelle</li>
  <li>MDL: Minimale Beschreibungslänge</li>
  <li>MLIR: Mehrstufige Zwischenrepräsentation (Multi-Level Intermediate Representation)</li>
  <li>MLISP: Turing-vollständiger Minimal-LISP-Kern mit 9 Befehlen</li>
  <li>MMIO: Speicherabgebildete Ein- und Ausgabe</li>
  <li>MPU: Speicherschutzeinheit (Memory Protection Unit)</li>
  <li>MUX: Multiplexer</li>
  <li>N64: Vierundsechzig-Atome-Kern der Universal Coding Basis</li>
  <li>NVIDIA: Beschleunigte Rechenhardware von NVIDIA</li>
  <li>ODE: Gewöhnliche Differentialgleichung</li>
  <li>OISC: Ein-Befehlssatz-Rechner (One-Instruction Set Computer)</li>
  <li>OOPSLA: Konferenz Object-Oriented Programming, Systems, Languages, and Applications</li>
  <li>OS: Betriebssystem</li>
  <li>PHP: PHP Hypertext Preprocessor</li>
  <li>PLDB: Programmiersprachendatenbank (Programming Language Database)</li>
  <li>PLDI: Konferenz Programming Language Design and Implementation</li>
  <li>PNAS: Proceedings of the National Academy of Sciences</li>
  <li>PR: Pull Request</li>
  <li>QIR: Quantum Intermediate Representation</li>
  <li>RAM: Speicher mit wahlfreiem Zugriff</li>
  <li>RAPL: Running Average Power Limit</li>
  <li>RCE: Reality Code Engine</li>
  <li>RFC: Request for Comments</li>
  <li>RISC: Rechner mit reduziertem Befehlssatz (Reduced Instruction Set Computer)</li>
  <li>SC: Regelfamilie der Relaxationskomposition (Settle-Composition)</li>
  <li>SHA: Sicherer Hash-Algorithmus (Secure Hash Algorithm)</li>
  <li>SIMD: Einzelbefehl auf Mehrfachdaten (Single Instruction, Multiple Data)</li>
  <li>SKI: Kombinatorkalkül über S, K und I</li>
  <li>SNR: Signal-Rausch-Verhältnis</li>
  <li>SPIR: Portabler Standard-Zwischencode (Standard Portable Intermediate Representation)</li>
  <li>SQL: Strukturierte Abfragesprache (Structured Query Language)</li>
  <li>SRAM: Statischer Speicher mit wahlfreiem Zugriff</li>
  <li>SSA: Statische Einzelzuweisungsform (Static Single Assignment)</li>
  <li>SSH: Secure Shell</li>
  <li>SUBLEQ: Subtrahieren und verzweigen falls kleiner oder gleich null (Subtract and Branch if Less than or Equal to Zero)</li>
  <li>TBS: Falsifikatorenfamilie zur Dreikörperlösung</li>
  <li>TI: Texas Instruments</li>
  <li>TOPLAS: Transactions on Programming Languages and Systems</li>
  <li>UCB: Universal Coding Basis</li>
  <li>UI: Benutzeroberfläche</li>
  <li>URL: Einheitlicher Ressourcenzeiger (Uniform Resource Locator)</li>
  <li>VM: Virtuelle Maschine</li>
  <li>Wasm: WebAssembly</li>
  <li>WasmGC: Speicherbereinigungserweiterung für WebAssembly</li>
</ul>

<p class="font-mono text-xs text-brand-slate mb-6">
  Archiv-Druckausgaben: <a href="/pdfs/ideal-language-derivation.pdf">HTML-zu-PDF</a> · <a href="/pdfs/latex/ideal-language-derivation.pdf">Gesetztes LaTeX-PDF</a> (<a href="/pdfs/latex/ideal-language-derivation.tex">.tex-Quelle</a>) · Deterministische Belege der Wellen 1 und 2 (<code>17/21</code> Pfade, <code>26</code> Dateien): <a href="/data/lstar/manifest.json">/data/lstar/manifest.json</a> (<code>sha256: d085138572f8b403...</code>)
</p>

> **Kernaussage: Formel vor Aufzählung.** `131` war ein Zensusergebnis: die Anzahl jener Oberflächen-Konstruktnamen, die über vermessene Tree-sitter-Grammatiken hinweg eine Häufigkeitsschwelle von `8.8%` überschritten (`45 ± 1` bei `25%`). Ein Zielpunkt war diese Zahl nie. Die Idealsprache ist ein Fixpunkt, den wir herleiten, $L^*_\varphi$. Ihr Umfang ergibt sich aus der Herleitung, statt vorab festgelegt zu werden. Turing-Vollständigkeit ist ein historischer Kandidatenboden unter $L^*_\varphi$, der gegen energiebeschränktes, endliches, interaktives Silizium geprüft statt vorausgesetzt wird. Diskretes binäres Schalten wird ebenso wenig vorausgesetzt: Gilt ein Primitiv nur deshalb, weil Transistoren bistabiles Schalten billig gemacht haben, handelt es sich um ein Artefakt der Transistorära statt um eine substratunabhängige Recheninvariante. Jedes Primitiv muss sich seine Aufnahme zweimal verdienen: einmal durch lokale Ausdruckskraft und einmal durch Joule.

---

<div id="abstract" class="anchor-alias" aria-hidden="true"></div>

## Zusammenfassung

Frühere Ausbaustufen von [Der Sprachkonstellation](/constellation/) und Begleitstudien projizierten vermessene Tree-sitter-Grammatiken auf `131` syntaktische Konstrukte und wiesen über dieser Eingabematrix bedingte Kompressionseigenschaften minimaler Beschreibungslänge (`MDL`) innerhalb der `64` Generatoren umfassenden Universal Coding Basis (`UCB` / `N64`) nach. Eine Prüfung dieser Pipeline legt eine grundlegende Unterscheidung zwischen **dichter Beobachtung** (Tycho Brahes Sternkatalog) und **Herleitung aus ersten Prinzipien** (Johannes Keplers Bahngleichung) offen: Das Filtern von AST-Knotenhäufigkeiten über einen redaktionellen Schwellenwert $\theta$ zählt, was historische Sprachentwerfer am häufigsten voneinander übernommen haben (`131` Namen bei $\theta \approx 8.8\%$ auf deklarierten `G1`-Grammatiken; `45 ± 1` bei $\theta = 25\%$), nicht aber das, was ein physikalisch realisierbares Rechensystem notwendigerweise ausdrücken muss.

Diese Arbeit formuliert die prototypische Idealsprache als nebenbedingtes Minimierungsproblem der Landauer-Energie,

$$L^*_\varphi = \arg\min_{C \subseteq U} \Lambda(C) \quad \text{subject to} \quad \text{cover}(C) = S,\; \text{Floor}_\varphi(C),\; \forall c \in C : \text{Indep}(c, C),$$

wobei Unabhängigkeit entweder lokale Nicht-Makro-Ausdrückbarkeit nach Felleisen $c \notin \text{MacroExp}(C \setminus \{c\})$ oder ein Energie-Mehrkostenverhältnis $\rho_{\text{enc}}(c) > \kappa$ über fixierten Aufgaben verlangt. Statt Church-Turing-Vollständigkeit als Axiom zu behandeln, bewertet Abschnitt 1 **acht Kandidaten-Rechenböden** $\varphi \in \Phi$ nebeneinander: von Turing/Church/Kleene/Post (`1936`, `~5` untypisierte Primitive) und Gandy-Mechanismen (`1980`, `~6` Primitive) bis zu unserer Arbeitswahl, dem **Endlicher-Zustand-plus-Interaktion-Boden mit Landauer-Löschbilanzierung** (`~10-12` offene Primitive), flankiert von reversiblen, kontinuierlich-analogen (`GPAC`/`BSS`), Energielandschafts- (`Hopfield`/`Ising` mit `'settle'` neben `'step'`) sowie thermodynamischen/In-Memory-Böden und nach oben abgegrenzt durch Hyperberechnung (`Copeland 2002`) strikt als unphysikalischen Falsifikator.

Damit keine einzelne Methodik Zensusverzerrungen unbemerkt zurück in $L^*_\varphi$ einschleust, mustert Abschnitt 2 `131` als Schwelle aus `census v1` aus, Abschnitt 3 formalisiert das nebenbedingte Landauer-Kostenmodell, Abschnitt 4 setzt sieben **Maßstabs-Reifegradtore** (*Ruler Readiness Gates*), und Abschnitt 5 registriert einen **deterministischen Forschungsplan mit einundzwanzig Strategien (`S1` bis `S21`)**, aufgeteilt auf die Gruppen `Primitive`, `Energy`, `Descriptive` und `Adversarial`. Abschnitt 6 berichtet über die **deterministische Ausführung der Wellen 1 und 2 (`17 / 21` Pfade: `S1`-`S6`, `S8`-`S11`, `S14`-`S17`, `S19`-`S21`)** über `26` bitreproduzierbare, inhaltsadressierte Artefakte (`sha256: d0851385...`): **`6 / 6` zensusfreie `Primitive`-Pfade** (`S1`, `S5` `CCC`/Handler, `S6` zweiteilige Rissanen-`MDL`, `S8` lineare Logik/Curry-Howard, `S9` $\pi$-Kalkül/`CSP`, `S15`-Synthese + `S17` untere `SKI`-/`OISC`-Schranken) konvergieren bis auf Isomorphie auf **`10` Kernprimitive** (`11` nur dann, wenn dynamische Fähigkeitsabschwächung über Versiegeler/Entsiegeler reifiziert wird; statische Fähigkeiten fügen unter lexikalischer $\nu$-Bindung `0` Primitive hinzu); root-freie Drei-Host-Energieläufe über `Framework Ryzen AI Max+ 395` (`Linux powercap` RAPL, `11` Sprachen, flankiert vom Pilotlauf auf `Intel i9-13900H`), `Apple M3 Ultra` (`macmon` IOReport, `20` Sprachen) und `Apple M5 Max` (`macmon`, `8` Sprachen) kalibrieren $\kappa = 4.0$ (geometrische Drei-Host-Codierungsverhältnisse von `3.19×`-`15.32×`; `Spearman ρ = 1.000` brutto auf `M5 Max` ggü. `M3 Ultra` und `0.900` ggü. `Ryzen AI Max+ 395`); und die prospektive Holdout-Prüfung besteht mit **`25 / 25` (`100.0% >= 95%`)** auf den neu hinzukommenden Grammatiken `287..311` (`64 / 64` über `287..350`) bei `0` zusätzlich benötigten Primitiven. Abschnitt 7 formuliert zwölf Falsifikatoren (`IDL-F1` bis `IDL-F12`), Abschnitt 8 schließt alle sieben standortübergreifenden Abgleichpunkte ab, und Abschnitt 9 hält die fünfstufige Ausrollreihenfolge fest. Bis zum Abschluss der Pfade der Welle 3 (`S7`, `S12`, `S13`, `S18`) und der expliziten Freigabe der Maßstabsschwelle bleibt der hergeleitete Kern strikt als **`candidate L*_φ (still refining)`** gekennzeichnet.

---

<div id="1-the-ideal-language-as-a-derivable-formula" class="anchor-alias" aria-hidden="true"></div>

## 1. Die Idealsprache als herleitbare Formel

<div id="11-moving-beyond-the-1936-clerk-model" class="anchor-alias" aria-hidden="true"></div>

### 1.1 Jenseits des Schreibermodells von 1936

Die Leitfrage des Sprachentwurfs lautet nicht mehr: *„Was verlangt die Turing-Vollständigkeit?“* Sie lautet: *„Was muss jedes physikalisch realisierbare Rechensystem ausdrücken, und zu welchen thermodynamischen Kosten?“*

Im Jahr `1936` beantwortete Alan Turing [1] Hilberts *Entscheidungsproblem*, indem er einen menschlichen Schreiber mit endlicher lokaler Aufmerksamkeit und einem unbegrenzten Vorrat an Papierband idealisierte. Alonzo Church (`\lambda`-Kalkül [2]), Stephen Kleene ($\mu$-rekursive Funktionen [3]) und Emil Post (kombinatorische Ersetzungsregeln [4]) gelangten im selben Jahr zu extensional äquivalenten Klassen berechenbarer ganzzahliger Funktionen. Ihre Konvergenz ist ein starker Beleg für die Grenzen mechanischer Symbolmanipulation über unbeschränktem Notizspeicher. Sie ist **kein** Beleg dafür, was eine endliche, energiebudgetierte Maschine, gekoppelt an physische Sensoren, Netzwerke und Aktoren, von Haus aus nativ ausdrücken sollte.

Jedes reale Rechensystem vollzieht sechs irreduzible physikalische Akte: Es **unterscheidet Zustände**, **bewahrt Zustand über die Zeit**, **wiederholt Übergänge**, **komponiert modulare Teile**, **tauscht Information mit einer äußeren Umgebung aus** und **dissipiert mindestens $k_B T \ln 2$ an Wärme pro gelöschtem Bit**. Welcher minimale formale Boden diese Operationen einfängt, ist ein überprüfbarer Parameter $\varphi$, kein unhinterfragtes Erbe aus dem Jahr `1936`.

<div id="12-eight-candidate-computational-floors-side-by-side" class="anchor-alias" aria-hidden="true"></div>

### 1.2 Acht Kandidaten-Rechenböden im direkten Vergleich

Tabelle 1 bewertet die acht in Pfad `S1` ausgeführten Kandidatenböden aus $\Phi$ ([`/data/lstar/`](/data/lstar/manifest.json)).

| Boden $\varphi$ | Primärquellen | Kernaussage | Auswirkung auf die Konstruktmenge (`S1`-Ausgabe) |
| :--- | :--- | :--- | :--- |
| **$\varphi_1$ · Turing / Church / Kleene / Post (`1936`)** | Turing [1], Church [2], Kleene [3], Post [4] | Unbeschränktes Band oder uneingeschränkte Rekursion definiert effektive Berechenbarkeit | Benötigt Fallunterscheidung, unbeschränkte Rekursion/Schleife und unbeschränkten Zustand. Untypisiertes $\lambda$ allein genügt im Prinzip; `~5` Primitive (`\lambda`, Auswahl, Schleife, Ref, Kontrolle) vor Energiebepreisung; Nebenläufigkeit und Typen werden zu globalen Codierungen |
| **$\varphi_2$ · Gandy-Mechanismen (`1980`)** | Gandy [5], Deutsch [6] | Physische diskrete Maschinen gehorchen endlicher Zustandsdichte, kausaler Lokalität und endlicher Signalgeschwindigkeit und berechnen nicht mehr als Turingmaschinen | Gleiche asymptotische Entscheidbarkeit wie $\varphi_1$, doch kausale Lokalität erhebt **beschränkte parallele Komposition** (`~6` Primitive) von einer globalen Verschränkungscodierung zur strukturellen Notwendigkeit |
| **$\varphi_3$ · Endlicher Zustand + Interaktion + Landauer (Arbeitswahl)** | Milner [7], Wegner [8], Landauer [9] | Reales Silizium ist ein endlicher Transduktor in Kopplung mit einer Umgebung; unbeschränkter Speicher ist eine externe Allokationsanfrage, und Bit-Löschung zahlt $k_B T \ln 2$ | Unbeschränktes internes Band wird zu **Kanalinteraktion**; Schleifen sind in der **Zeit** unbeschränkt, nicht im internen Raum; Hinzunahme von Landauer-Codierungsschranken (`\kappa`) + typisierter Versiegelung + Spezifikationen ergibt **`~10-12` offene Primitive** |
| **$\varphi_4$ · Reversibel / Landauer-beschränkt (`1961-1973`)** | Landauer [9], Bennett [10], Bérut et al. [11] | Nur logisches Bit-Löschen trägt eine zwingende Untergrenze von $k_B T \ln 2$; bijektive Aktualisierungen vermeiden fundamentale Löschwärme | Destruktive Zuweisung zerfällt in **reversible Aktualisierung** (`x ^= f(y)`) plus ein **explizit bepreistes `erase`-Konstrukt**, wodurch thermodynamische Dissipation in der Syntax sichtbar wird |
| **$\varphi_5$ · Kontinuierlich / Analog (`GPAC` / `BSS`)** | Shannon [12], Blum-Shub-Smale [13] | Differentialanalysatoren (`GPAC`) integrieren stetige Trajektorien; `BSS`-Maschinen rechnen über exakten reellen Zahlen | Ergänzt stetige Integration (`dy = u dv`); bedeutsam für Regelung und Physik, obgleich `BSS`-Reellzahlen unendlicher Präzision unterhalb des thermischen Rauschens unphysikalisch sind |
| **$\varphi_6$ · Energielandschaft (`S21`)** | Hopfield [14], Inagaki et al. (`CIM`) [15] | Berechnung als physikalische Relaxation in Minima eines Ziel-Hamiltonoperators $H(x)$ | Ergänzt **`settle`** neben **`step`**; Nebenbedingungen und Zielfunktionen werden erstklassig, und Landauer-Löschung wird bis zum abschließenden bistabilen Auslesen aufgeschoben |
| **$\varphi_7$ · Thermodynamisch, Oszillator &amp; In-Memory** | Csaba &amp; Porod [16], Sebastian et al. [17] | Thermische Fluktuationen, gekoppelte Phase und memristive Leitfähigkeit rechnen unmittelbar im Speicher | **Die Schichten `State` und `Data` verschmelzen**, weil der Speicher selbst der Ort des Rechnens ist; kennzeichnet getrennten `load`/`store`-Transfer als Artefakt des von-Neumann-Busses |
| **$\varphi_8$ · Hyperberechnung (Falsifikator-Zaun)** | Copeland [18] | Halte-Orakel oder Maschinen unendlicher Laufzeit jenseits der Turing-Entscheidbarkeit | **Strikt als Falsifikator geführt, niemals als Bauziel.** Keine physikalische Realisierung; markiert den unphysikalischen Außenzaun von $\Phi$ |

**Arbeitswahl:** Wir wählen $\varphi_3$ (**endlicher Zustand + Interaktion mit Landauer-Bilanzierung**) als primären Arbeitsboden und begreifen Turings Modell $\varphi_1$ als singulären Grenzfall von $\varphi_3$, sobald die äußere Umgebung unbeschränkten kostenlosen Speicher bereitstellt. Jede Aussage über $L^*_\varphi$ trägt ihren expliziten Bodenindex, und keine Kandidatenmenge von Primitiven darf hochgestuft werden, ohne zugleich die Prüfung auf nicht-diskreten Energielandschaften unter $\varphi_6/\varphi_7$ (`Track S21`) zu bestehen.

![Abbildung 1: Herleitung des Kandidaten L*_phi über acht Rechenböden hinweg und Trennung der drei verschiedenen quantitativen Objekte (131 Namen aus census v1, 64 N64-Compiler-Generatoren und unabhängige Primitive von candidate L*_phi).](/figures/ideal-language-derivation/candidate-floors-and-formula.svg)

<div id="13-six-tests-the-turing-framing-must-survive" class="anchor-alias" aria-hidden="true"></div>

### 1.3 Sechs Prüfungen, die der Turing-Rahmen bestehen muss

Bevor irgendein Konstrukt beibehalten wird, dessen einzige Rechtfertigung die klassische Turing-Vollständigkeit ist, unterzieht Pfad `S1` den Turing-Rahmen sechs operativen Prüfungen:

1. **Endlicher Zustand:** Hängt die Rechtfertigung eines Konstrukts von unendlichem internem Speicher ab? Das Streichen der Annahme eines unendlichen Bandes ändert auf ausgeliefertem Silizium mit endlichem RAM null Instruktionen; beschränkter interner Zustand plus umgebungsseitige `allocate`-Kanäle leisten die tatsächliche Arbeit.
2. **Energie pro gelöschtem Bit:** Bepreise jedes Primitiv in Vielfachen von $k_B T \ln 2$ (`2.871 × 10⁻²¹ J/bit` bei `300 K`). Kostet ein nur für Codierungen mit unbeschränktem Band benötigtes Konstrukt mehr Energie als ein beschränkter Zustandsautomat oder ein Nachschlage-Äquivalent (`RCE G0` bei `9.17 nJ`), verwirft es der Energieterm.
3. **Schranken für Zeit und physikalische Wirkung:** Fundamentale Grenzen für Operationen pro Joule-Sekunde (Margolus &amp; Levitin [19]; Lloyd [20]) beschränken, was jedes endliche physikalische Volumen ausführen kann. Entscheidbare zeitbeschränkte Fragmente (`Linux eBPF`, totale `RCE`-Ringe) decken Paket-Engines, Codecs und Sicherheitstore bereits heute ohne uneingeschränkte, halte-unentscheidbare Schleifen ab.
4. **Interaktion:** Reaktive Server, Hypervisoren und geschlossene Regelkreise lassen sich nicht als abgeschlossene Band-zu-Band-Funktionen schreiben, ohne die gesamte Außenwelt vorab als unendliches Eingabeband zu codieren (Milner [7]; Wegner [8]). Interaktion ist folglich primitiv und keine bloße Codierung.
5. **Substratunabhängigkeit:** Stetige polynomiale gewöhnliche Differentialgleichungen (`ODE`s) berechnen über kompakten Gebieten exakt die Komplexitätsklasse `P`, also berechenbarkeitstheoretisch nichts jenseits diskreter Turingmaschinen (Bournez, Graça &amp; Pouly [21]), während analoge Gatter bitlevel-genaue Signalrestauration gegen thermisches Rauschen abwägen (Sarpeshkar [22]). Die Neuherleitung von $L^*_\varphi$ auf $\varphi_6$ prüft daher Kosten und Abstraktionsgestalt statt Hyper-Turing-Mächtigkeit.
6. **Entscheidungsregel:** Wann immer $\varphi_1$ auf realem Silizium an einer Prüfung scheitert (wie es an den Prüfungen 1, 2 und 4 scheitert), wird $L^*_\varphi$ auf $\varphi_3$ und $\varphi_6$ neu hergeleitet, und beide Mengen werden nebeneinander veröffentlicht (`l-star-turing-1936.json` ggü. `l-star-finite-interaction-landauer.json`), damit der genaue Preis der Bodenwahl sichtbar bleibt.

<div id="14-seven-semantic-strata-and-necessary-primitives" class="anchor-alias" aria-hidden="true"></div>

### 1.4 Sieben semantische Schichten und notwendige Primitive

Ausgehend von Böhm und Jacopinis Basislinie strukturierter Steuerung [23] und unter Verschärfung der lokalen Ausdruckskraft mittels Felleisens Rahmen der Makro-Eliminierbarkeit [24], Plotkin und Pretnars algebraischer Effekthandler [25], Mitchell und Plotkins Satz über existenzielle Versiegelung [26] sowie Wadlers Korrespondenz von Aussagen und Typen [27] hält Tabelle 2 die Herleitung auf dem Arbeitsboden (`\varphi_3`) über die sieben nicht-lexikalischen semantischen Schichten $S$ fest.

| Schicht | Kandidaten-Primitiv | Notwendigkeits- &amp; Unabhängigkeitsargument | Status Welle 1 |
| :--- | :--- | :--- | :--- |
| **`control`** | `guarded_choice` (Fallunterscheidung auf Summen) | Ohne Fallanalyse auf Summen kann nachfolgendes Verhalten nicht anhand des beobachteten Zustands verzweigen; Church-Boolesche Codierungen zahlen `2.72×-7.08×` Aufschlag | **Hergeleitet** |
| **`control`** | `reactive_time_loop` (Iteration über die Zeit) | Auf jedem Boden erforderlich; unbeschränkt in Raum+Zeit auf $\varphi_1$, unbeschränkt **nur in der Zeit** auf $\varphi_3$, pro Ereignis beschränkt in `eBPF` / `RCE` | **Hergeleitet (Gestalt hängt von $\varphi$ ab)** |
| **`control`** | `effect_handler_delimited` | Ausnahmen, Generatoren und `async`-Suspendierung sind in einem reinen Kern nicht lokal makro-ausdrückbar [24]; Handler vereinen alle drei [25], wobei `S21` das Erfassen des Aufrufstapels als spezifisch für diskrete Hosts kennzeichnet | **Kandidat** |
| **`data`** | `lambda_abstraction` | Parametrische Benennung und Komposition von Verhalten; Kombinatorelimination (`SKI`) bläht die Termgröße superlinear auf | **Hergeleitet** |
| **`data`** | `algebraic_product_sum_recursive` | In untypisiertem $\lambda$ über Church-Codierungen lokal makro-ausdrückbar, **aber** warm kompilierte Closure-Codierungen zahlen auf `M5 Max` das `7.08×`-Fache (`> \kappa = 4.0`) | **Durch Energieterm aufgenommen ($\kappa$ offen)** |
| **`state`** | `reference_cell` (`reversible_update + erase` auf $\varphi_4$) | Zuweisung an veränderliche Zustandszellen ist ohne globales zustandsdurchreichendes Umschreiben unbeteiligter Aufrufer nicht lokal makro-ausdrückbar ([24], Satz 3.10) | **Hergeleitet** |
| **`concurrency`** | `parallel_composition` + `channel_interaction` | Strukturell auf Gandy- ($\varphi_2$) und Interaktionsböden ($\varphi_3$) [5, 7]; auf $\varphi_1$ nur über globale Scheduler-Transformation reduzierbar | **Auf Arbeitsboden hergeleitet** |
| **`capability`** | `capability_authority_token` (keine Umgebungsautorität) | Verhindert gefälschte Autorität; offen, ob `0` neue Primitive (lexikalische Disziplin über `\lambda` + `ref` + Versiegelung wie bei `Wasm`-Importen) oder `1` Abschwächungsprimitiv | **Offen (`0` oder `1`)** |
| **`interface`** | `abstract_existential_type` (Modulversiegelung) | Repräsentationskapselung ist ohne existenzielle Typquantifizierung $\exists t.\,\tau$ nachweislich undefinierbar (Mitchell &amp; Plotkin [26]) | **Hergeleitet** |
| **`verification`** | `refinement_or_proposition_type` | Statische Verhaltensgarantien verlangen maschinell prüfbare Spezifikationen [27]; unter `0.5%` der Oberflächen-AST-Knoten, da gängige Grammatiken Spezifikationen in Bibliotheken/Kommentare abschieben | **Kandidat (Sprache ggü. Toolchain)** |

<div id="15-the-formula-and-where-the-count-lands" class="anchor-alias" aria-hidden="true"></div>

### 1.5 Die Formel und wo die Anzahl heute landet

Fasst man die Bedingungen für Ausdruckskraft und Thermodynamik zusammen, ergibt sich die exakte Fixpunktspezifikation:

$$L^*_\varphi = \arg\min_{C \subseteq U} \Lambda(C) \quad \text{subject to} \quad \text{cover}(C) = S,\; \text{Floor}_\varphi(C),\; \forall c \in C : \text{Indep}(c, C)$$

$$\text{Indep}(c, C) \iff c \notin \text{MacroExp}(C \setminus \{c\}) \;\lor\; \rho_{\text{enc}}(c) > \kappa$$

Hierbei bezeichnet $S$ die sieben semantischen Schichten (`control`, `state`, `data`, `concurrency`, `capability`, `interface`, `verification`), $U$ das Universum der von vermessenen Grammatiken, Compiler-IRs und semantischen Atomen vorgeschlagenen Kandidatenprimitive, $\varphi \in \Phi$ den geprüften Rechenboden, $\text{MacroExp}$ Felleisens lokale syntaktische Makro-Ausdrückbarkeit (Übersetzungen, die unbeteiligte Module unangetastet lassen [24]), $\rho_{\text{enc}}(c)$ die Energiekosten der besten Makrocodierung von $c$ in Landauer-Vielfachen geteilt durch die native Absenkung von $c$ auf demselben Substrat, $\kappa$ die veröffentlichte redaktionelle Energiezulassungsschwelle (`\kappa = 4.0` vorgeschlagen in Welle 1) und $\Lambda(C)$ die aggregierten Kosten in Landauer-Vielfachen über die fixierte Aufgabensuite.

Vier strukturelle Eigenschaften bestimmen $L^*_\varphi$:
1. **Notwendigkeit:** Das Entfernen irgendeines $c \in L^*_\varphi$ lässt entweder eine Schicht in $S$ unabgedeckt, erzwingt eine globale Ganzprogramm-Codierung (`CPS` oder globales Durchreichen des Zustands) oder vervielfacht die Energiekosten um mehr als $\kappa$.
2. **Hinreichendheit:** Jede Schicht in $S$ wird unter Boden $\varphi$ nativ abgedeckt, und jedes fixierte Benchmark-Programm besitzt eine lokale kompositionelle Übersetzung nach $L^*_\varphi$.
3. **Bodenrelativität:** Hinreichendheit trägt stets den Index $\varphi$; „ideal“ heißt optimal relativ zu `(S, \varphi, \kappa, \mathcal{T})`.
4. **Nachstellfreie Invarianz:** $L^*_\varphi$ ändert sich **ausschließlich** dann, wenn sich $S$, $\varphi$, $\kappa$ oder die fixierte Aufgabensuite ändern, niemals um einer populären Oberflächensprache zu schmeicheln.

**Wo die Anzahl heute landet:** Allein unter Ausdruckskraft auf einem untypisierten Turing-Boden ($\varphi_1$) schrumpft der Kern auf rund **fünf** Primitive (`\lambda`, bewachte Auswahl, unbeschränkte Rekursion, Referenzzelle, Kontrolloperator, oder noch weniger, falls parallele Kanäle codiert bleiben). Nimmt man den Landauer-Energieterm ($\rho_{\text{enc}} > \kappa$), offene reaktive Kanäle, existenzielle Schnittstellenversiegelung und Verifikation auf dem Arbeitsboden ($\varphi_3$) wieder hinzu, landet **`candidate L*_φ` bei etwa zehn bis zwölf Primitiven** (`11` in Tabelle 2, wobei `capability` `0` oder `1` beiträgt und `verification` + `effect_handler` von den Grenzen zwischen Sprache und Toolchain sowie vom diskreten Aufrufstapel abhängen).

> **Drei verschiedene Objekte.** `131` zählt Oberflächen-AST-Konstruktnamen bei einer `G1`-Zensusschwelle von `8.8%` (`census v1`). Die `64` `N64`-Atome (`UCB v2.0.0 @ 26f9f2a`) sind `BondWord(u32)`-Compiler-Generatoren fester Breite, angeordnet über `8` algebraische Schichten (`Data` aufgeteilt in `Value` + `Relational`). `candidate L*_φ` zählt unabhängige Sprachprimitive, hergeleitet aus `(S, \varphi, \kappa)`. Keine dieser drei Zahlen ist falsch, und keine der ersten beiden darf jemals als Umfang der Idealsprache ausgegeben werden.

<div id="16-substrate-not-switching" class="anchor-alias" aria-hidden="true"></div>

### 1.6 Substrat statt Schalten

Diskretes Boolesches Schalten war niemals der innere Zweck des Rechnens; es war eine ingenieurtechnische Folge dessen, was elektromechanische Relais (Shannon `1938` [28]), Elektronenröhren (von Neumann `1945` [29]) sowie Spitzenkontakt- und CMOS-Transistoren (Bardeen &amp; Brattain `1948` [30]) zuverlässig und preiswert machten. Jedes dominierende Prototypenmaterial fror ein Programmierparadigma um sich herum ein. Da bistabile CMOS-Gatter verrauschte Analogspannungen auf jeder Stufe wieder auf `{0, 1}` ziehen, wurde tiefe sequentielle Komposition nahezu kostenlos (Sarpeshkar [22]) und verdeckte die von-Neumann-Bussteuer sowie die kapazitive Verlustleistung pro Gatter. Die ständige Prüfvorschrift `IDL-F12` verlangt, dass jeder $L^*_\varphi$-Kandidat auf mindestens einem nicht-diskreten Energielandschafts-Substrat (`Track S21`) getestet wird, damit Bequemlichkeiten der Transistorära von substratunabhängigen Erfordernissen getrennt werden.

---

<div id="2-differential-assessment-of-12117-languages" class="anchor-alias" aria-hidden="true"></div>

## 2. Differentielle Bewertung von 12,117 Sprachen

Sobald `candidate L*_φ` als Referenzursprung dient, wird jede bestehende Programmiersprache $L$ zu einem deterministischen **Deltavektor** `(U(L), O(L), R(L))` statt zu einem willkürlichen Ranglistenplatz:

| Deltakomponente | Mathematische Definition | Primäre Datenquelle |
| :--- | :--- | :--- |
| **`U` · Unterausdruck** | Schichtweiser Vektor über $S$, der festhält, ob $L$ jede Schicht über ein Primitiv vom Typ `native`, `local_macro`, `global_encoding` / Bibliothekskonvention oder `absent` abdeckt | Grammatikknoten $\to$ `census v1`-Zwischenabbildung $\to$ $L^*_\varphi$-Primitivabbildung; nicht abgebildete Knoten gehen in ein explizites `residual`, niemals in einen stillen Sammeltopf |
| **`O` · Mehrkosten** | $\log_2 \rho(L, f) = \log_2 \big(\Lambda(L, f) / \Lambda(\text{ref}, f)\big)$ in Bits energetischer Mehrkosten oberhalb der Referenzabsenkung (`C -O3`-Basislinie, bis die native $L^*_\varphi$-Absenkung geschlossen ist) | Gemessene/neu ausgewiesene Joule (`measured_j` oder `reported_j` auf identischem Silizium); `null` wo unvermessen, also **null erfundene Werte** |
| **`R` · Redundante Oberfläche** | Nicht-orthogonale Oberflächenformen pro $L^*_\varphi$-Primitiv über `1` hinaus, gepaart mit der `census v1`-Shannon-Redundanz $1 - H_{\text{struct}} / \log_2 C$ | Vermessenes Tree-sitter-Grammatikknoteninventar und Nutzungsprofile aus `Rosetta Code` |

Die Ausführung des fünfstufigen deterministischen Protokolls (**Fixieren $\to$ Abbilden $\to$ Bewerten $\to$ Abdecken $\to$ Nachspielen**) in [`/data/lstar/differential-12117-scores.json`](/data/lstar/differential-12117-scores.json) zerlegt das gesamte Register aus `12,117` Sprachen ohne jede freie Erfindung:
- **`323` Sprachen** mit verifizierten Tree-sitter-Grammatiken, Konstrukt-Nachschlagetabellen (`256` `lut`-Projektionen) oder `AI-native`-Grammatikprüfungen erhalten inhaltsadressierte `(U, O, R)`-Deltakarten (`21` davon mit Klasse-A/B-Roh-RAPL-Bitwerten `O = \log_2 \rho`, etwa `C = 0.00 bits`, `Rust = +0.057 bits`, `Ada = +0.722 bits`, `Go = +1.287 bits`, `OCaml = +1.328 bits`, `JavaScript = +1.705 bits`, `TypeScript = +1.903 bits`, `Haskell = +1.934 bits`, `Erlang = +4.695 bits` und `Python = +4.991 bits`, während `Lean` und `Agda` eine `native` Abdeckung von `verification` bei `O = null` vorbehaltlich fixierter Benchmark-Parität erreichen).
- **`11,794` Sprachen** (`11,744` Sternkarteneinträge ohne vermessene Grammatik zuzüglich `50` katalogisierter symbolischer/Vorlagen-Einträge ohne Sternkartenkoordinaten, womit `12,067 + 50 = 12,117` abgeglichen sind) werden explizit als **`catalogued_and_unscored`** ausgewiesen.

---

<div id="3-the-landauer-normalized-energy-axis" class="anchor-alias" aria-hidden="true"></div>

## 3. Die Landauer-normierte Energieachse

Für eine Sprache $L$, die eine fixierte Aufgabe $t$ auf einem physischen Substrat $f$ bei deklarierter Referenztemperatur $T = 300\text{ K}$ ausführt, lauten die thermodynamischen Kosten in Landauer-Vielfachen:

$$\Lambda(L, t, f) = \frac{E_{\text{meas}}(L, t, f)}{k_B T \ln 2}, \qquad k_B T \ln 2 = 2.871 \times 10^{-21}\text{ J/bit at } 300\text{ K}.$$

Aufgabenwirksamkeit und das Mehrkostenverhältnis auf gleichem Substrat folgen unmittelbar:

$$F(L, t, f) = \frac{M(t)}{\Lambda(L, t, f)}, \qquad \rho(L, f) = \frac{\Lambda(L, f)}{\Lambda(\text{ref}, f)},$$

wobei $M(t)$ die Komplexität der Aufgabenspezifikation (in Bedeutungseinheiten) bezeichnet und $\Lambda \approx N_{\text{ops}}(L, t) \times \sigma_f$ die Operationsanzahl von Sprache und Laufzeitumgebung vom Substrat-Dissipationsfaktor $\sigma_f$ trennt. Da $\rho(L, f)$ zwei Läufe auf **demselben** Host $f$ bei identischer Referenztemperatur durcheinander teilt, kürzen sich $k_B T \ln 2$ und $\sigma_f$ in erster Ordnung heraus, wodurch Rangordnungen über `x86_64`, `ARM64` und `RISC-V` hinweg vergleichbar werden.

Fünf Messinvarianten gelten für jede Energietabelle in diesem Forschungsprogramm:
1. **Temperaturtrennung:** Deklariere $T_{\text{ref}} = 300\text{ K}$ für die Landauer-Konstante und weise die tatsächliche Chiptemperatur (`60.0 °C` auf `i9-13900H`, `65.85-66.03 °C` auf `M5 Max`) in einem separaten Feld aus.
2. **Vielfache statt Aussagen über gelöschte Bits:** Hardwarezähler messen Joule, keine logischen Bit-Löschungen; $\Lambda$ ist strikt ein dimensionsloses Vielfaches der Landauer-Einheit bei $300\text{ K}$ (`~10⁹` bis `10¹²` auf heutigem CMOS).
3. **Bewusstsein für den reversiblen Unterboden:** Landauers Schranke [9, 11] begrenzt ausschließlich irreversibles Löschen; adiabatische oder reversible Gatter [10, 49, 50] können pro logischem Gatterschritt unter $k_B T \ln 2$ fallen, weshalb $\varphi_4$ `erase` gesondert bepreist.
4. **Bilanzierung der Laufzeitdominanz:** Wie Pereira et al. [31] gemessen und van Kempen et al. (`ASE 2025` [32]) nachgewiesen haben, überlagern Speicherbereinigung, JIT-Aufwärmphasen und Laufzeitrepräsentation häufig reine Syntaxunterschiede. Eine Zweifaktorzerlegung ($\lambda_I \times \sigma_{\text{runtime}}$ in `ucb-threebody v2.0.0 @ 26f9f2a`) zusammen mit Einzelcompiler-Mikrobenchmarks in `C` (nativ gegenüber codiert) isoliert die Primitiv-Codierungskosten $\rho_{\text{enc}}(c)$ vom VM-Aufwand.
5. **Disjunkte Messgeräteklassen:** Inline-Gleichstrom-Schienen-Shunts (`measured_j`: `TI INA3221` ggü. `TI INA238`), Siliziumzähler (`reported_j`: `Linux powercap RAPL`, root-freies `macmon` `IOReport`), analytische Gatter-Priors (`est_j`) und Nachbarschaftsimputationen (`Class C`) werden **niemals addiert oder vermischt**.

---

<div id="4-reconciling-the-three-body-cycle-with-l_varphi" class="anchor-alias" aria-hidden="true"></div>

## 4. Zusammenführung des Dreikörperzyklus mit $L^*_\varphi$

In unserer Begleitarbeit [Die Dreikörperlösung](/papers/three-body-solution/) wurden Fehlfunktionen des Computing über **Menschen** (Absicht und Theorie), **Software** (Sprachen als codierte Theorie) und **Hardware** (Fabric, die physikalisch beschränkt und kommerziell selektiert) zurückverfolgt und die kommerzielle Hardwarekonzentration als *Marktselektions-Lücke* benannt (`232` von `265` Primitiven des Periodischen Stacks ohne dediziertes Silizium).

Die Einführung von $L^*_\varphi$ schärft und vereint dieses Bild widerspruchsfrei:
- **Von außerhalb der Ingenieurschleife betrachtet** ist Marktselektion eine **äußere Randbedingung**, keine interne Verschwörung und kein moralisches Versagen. Da Softwarenotationen künstliche Artefakte sind, verstärken kommerzielle Ökosysteme naturgemäß alles, was die kurzfristige Adoptionsgeschwindigkeit maximiert (Meyerovich &amp; Rabkin [55]; Valverde &amp; Solé [54]).
- **An der Schnittstelle zwischen Hardware und Mathematik betrachtet** erzeugt die Verwechslung dieser Adoptions-Randbedingung mit rechnerischer Optimalität die messbare `232`-Zellen-Lücke im Periodischen Stack (`TBS-F6`).
- **Rolle von $L^*_\varphi$:** Ebenso wie die relativistische Kinematik absteckt, wo die newtonsche Mechanik gilt, ohne Newton zu verwerfen, liefert $L^*_\varphi$ **Theoretikern** und **Implementierern** einen festen, substratgeprüften Koordinatenursprung, an dem sich marktselektierte Sprachen und Beschleuniger mit jeder Drehung der Sperrklinke korrigieren können.

---

<div id="5-multi-strategy-research-plan-twenty-one-independent-tracks-s1s21" class="anchor-alias" aria-hidden="true"></div>

## 5. Mehrstrategischer Forschungsplan: Einundzwanzig unabhängige Pfade (`S1` bis `S21`)

Eine Kandidatenformel ist nur dann belastbar, wenn Methodiken, die **null gemeinsame Eingabekorpora** teilen, bis auf Isomorphie zur selben Primitivenmenge konvergieren, über Schwellendurchläufe $\theta \in [5\%, 50\%]$ invariant bleiben und zurückgehaltene Grammatiken vorhersagen, ohne neue Kernprimitive hinzuzufügen. Tabelle 3 verzeichnet sämtliche `21` deterministischen Pfade über vier funktionale Familien (`17` erledigt in den Wellen 1 und 2 sowie `4` vorgesehen für Welle 3).

| Pfad | Strategiename | Familie | Welle | Prüfungen / erwartete Triangulation |
| :--- | :--- | :--- | :--- | :--- |
| **`S1` ★** | **Schichtbasierte Herleitung zuerst** (`Felleisen` + $\kappa$ über $\varphi_1..\varphi_8$) | `Primitive` | **Welle 1 (Erledigt)** | Sagt `S2, S7, S19` voraus; trianguliert `S5, S8, S9, S15, S17` |
| **`S2` ★** | **Zensuskompression** (`Tycho`-Tabelle $\theta \in [5\%, 50\%]$, `G0..G3`) | `Descriptive` | **Welle 2 (Erledigt)** | Schlägt lediglich Kandidaten vor; geprüft durch `S7, S19, S6` |
| **`S3` ★** | **Physikbasierte thermodynamische Wirkungs- &amp; Löschschranken** | `Energy` | **Welle 2 (Erledigt)** | Begrenzt Siliziummesswerte aus `S16`; trianguliert `S14, S4` |
| **`S4` ★** | **Hardware zuerst über `11` CPU-ISAs &amp; die `265` Primitive des Periodischen Stacks** | `Energy` | **Welle 2 (Erledigt)** | Prüft native Realisierbarkeit von `S1`; trianguliert `S11, S16` |
| **`S5` ★** | **Kategorientheoretische universelle Eigenschaften (`Lawvere` / Monaden / Handler)** [33-36] | `Primitive` | **Welle 2 (Erledigt)** | Prüft Minimalität von `S1` &amp; Effekte in `S9`; trianguliert `S1, S8` |
| **`S6` ★** | **Informationstheoretisch (`Kolmogorov` / `Solomonoff` / `MDL`)** [37-39] | `Primitive` | **Welle 2 (Erledigt)** | Globales zweiteiliges `MDL`-Minimum bei `k = 10` (`1,412.6` Bits) |
| `S7` | Empirisch-evolutionäre Phylogenie (`convergent` ggü. `inherited` in der Syntax) [54, 55] | `Descriptive` | Welle 3 | Trennt historische Zufälle in `S2` von echter Konvergenz in `S11` |
| **`S8` ★** | **Beweistheoretisch (`Curry-Howard` / lineare Logik zur Ressourcentypisierung)** [27, 40] | `Primitive` | **Welle 2 (Erledigt)** | Prüft Verifikation in `S1` &amp; linearen Zustand in `S14`; trianguliert `S1, S5` |
| **`S9` ★** | **Prozesskalkül / Interaktion zuerst (`CSP` / $\pi$-Kalkül)** [7, 41, 42] | `Primitive` | **Welle 2 (Erledigt)** | Leitet Nebenläufigkeit &amp; $\nu$-Fähigkeit in `S1` her; trianguliert `S1, S5` |
| **`S10` ★** | **Adversarielles / falsifikationsgetriebenes Red-Team (`IDL-F1`-`IDL-F12`)** | `Adversarial` | **Welle 1-2 (Erledigt)** | Greift jede Kandidatenmenge an; kann nur widerlegen, niemals bestätigen |
| **`S11` ★** | **Compiler-IR-Konvergenz (`LLVM`, `MLIR`, `Wasm`, `SPIR-V`, `eBPF`)** [43-45] | `Descriptive` | **Welle 1 (Erledigt)** | Zensusfreie Ankunftsprüfung für `S1` &amp; `S4` |
| `S12` | Menschliche Kognition / Notation als Denkwerkzeug (`Iverson`) [46] | `Descriptive` | Welle 3 | Benutzbarkeitstor für den Einsatz des Maßstabs |
| `S13` | Rechnen in biologischen &amp; chemischen Reaktionsnetzwerken [47, 48] | `Energy` | Welle 3 | Prüft Substratunabhängigkeit von `S1` gemeinsam mit `S14, S21` |
| **`S14` ★** | **Untere Schranken reversibler &amp; quantenmechanischer Schaltkreise (`Toffoli` / `QIR`)** [6, 49, 50] | `Energy` | **Welle 2 (Erledigt)** | Prüft Löschboden aus `S3` und Pauli-Auslesung in `ucb-quantum` |
| **`S15` ★** | **Programmsynthese-Suche über minimalen Instruktionsbasen** [51] | `Primitive` | **Welle 2 (Erledigt)** | Spannt bei `k = 10` alle `24/24` kanonischen Software-Moleküle auf |
| **`S16` ★** | **Energievermessenes differentielles Flotten-Benchmarking (`Ryzen 395` + `M3 Ultra` + `M5 Max`)** | `Energy` | **Welle 1-2 (Erledigt)** | Kalibriert $\kappa = 4.0$ (geometrisches Mittel `3.19×`-`15.32×`) |
| **`S17` ★** | **Untere Schranken für Kombinatorik (`SKI` [52]) &amp; Ein-Befehl-Kerne (`SUBLEQ`)** | `Primitive` | **Welle 2 (Erledigt)** | Belegt `3.8×`-`34.2×` Schrittaufblähung unterhalb von `k = 10` |
| `S18` | Gegenprüfung mit ausführbarer Semantik (`K Framework` [53] / Lämmel-Ontologie [56]) | `Adversarial` | Welle 3 | Prüft Abbildungen aus `S2` und operationelle Semantik von $L^*_\varphi$ |
| **`S19` ★** | **Dynamisches AST- &amp; Laufzeit-Profiling (`declared` ggü. `used`)** | `Descriptive` | **Welle 2 (Erledigt)** | Bestätigt `< 0.5%` AST-Tokenanteil für Nebenläufigkeit/Verifikation |
| **`S20` ★** | **Substratgeschichte &amp; Audit eingefrorener Paradigmen (`abacus` $\to$ `relay` $\to$ `CMOS`)** [28-30] | `Descriptive` | **Welle 2 (Erledigt)** | Markiert Artefakte der Transistorära und des von-Neumann-Busses |
| **`S21` ★** | **Nicht-diskreter / Energielandschafts-Boden (`Hopfield`, `CIM`, `in-memory`)** [14-17] | `Energy` | **Welle 1 (Erledigt)** | Verpflichtendes Substratunabhängigkeitstor für jeden Kandidaten |

![Abbildung 2: Mehrstrategische Konvergenzarchitektur über 21 Pfade, ausgeführte Artefakte der Welle 1, Red-Team-Tor mit 12 Falsifikatoren und deterministische differentielle (U, O, R)-Bewertung über 12,117 Sprachen.](/figures/ideal-language-derivation/twenty-one-track-convergence.svg)

---

<div id="6-wave-1-deterministic-execution-and-receipts-s1-s10-s11-s16-s21" class="anchor-alias" aria-hidden="true"></div>
<div id="6-waves-1-and-2-deterministic-execution-17--21-tracks" class="anchor-alias" aria-hidden="true"></div>

## 6. Deterministische Ausführung der Wellen 1 und 2 (`17 / 21` Pfade)

Siebzehn der einundzwanzig Pfade wurden nun deterministisch über `scripts/lstar/run_wave2_tracks.py` ausgeführt (`--verify-replay` bitexakt über alle `26 / 26` Artefakte in [`/data/lstar/manifest.json`](/data/lstar/manifest.json), `sha256: d085138572f8b40338683cfe1abb2c5c9af493f2b123418576639b7d760395d3`).

<div id="61-track-s11-findings-independent-compiler-ir-convergence" class="anchor-alias" aria-hidden="true"></div>

### 6.1 Befunde aus Pfad `S11`: Unabhängige Konvergenz von Compiler-IRs

Der Vergleich von fünf unabhängig entwickelten produktiven Zwischenrepräsentationen bei fixierten Spezifikationen (`LLVM IR 19` [43], `MLIR`-Kerndialekte [44], `WebAssembly 2.0 + WasmGC` [45], `Khronos SPIR-V 1.6` und `Linux eBPF (RFC 9669)` in [`/data/lstar/ir-convergence.csv`](/data/lstar/ir-convergence.csv)) bestätigt eine **zensusfreie `5 / 5`-Konvergenz** auf sechs Kernprimitive:
1. **`guarded_choice`** (`br i1`/`switch`, `scf.if`, `br_if`/`select`, `OpBranchConditional`, `BPF_JMP`).
2. **`reactive_time_loop`**, mit einem ausschlaggebenden natürlichen Experiment in **`Linux eBPF`**: Der Kernel-interne Verifikator **weist unbeschränkte Turing-Schleifen bewusst zurück**, lässt aber beschränkte `bpf_loop`-Iterationen zu, die pro Netzwerk- oder Trace-Ereignis ausgelöst werden, und belegt damit auf Milliarden ausgelieferter Linux-Kernels, dass endliche reaktive Iteration ($\varphi_3$) statt unbeschränkter Turing-Rekursion ($\varphi_1$) produktiven Systemcode trägt.
3. **`lambda_abstraction`** (aufrufbare Prozeduren + indirekte Funktionsreferenzen).
4. **`algebraic_product_sum_recursive`** (`struct`-/`array`-/Vektor-Layouts in `5 / 5` IRs nativ materialisiert statt als Church-codierte Closures).
5. **`reference_cell_explicit_state`** (`load`/`store`/`atomicrmw` neben `SSA`-Werten).
6. **`parallel_composition` + `channel_interaction`** (`MLIR` `scf.forall`/`async`, `SPIR-V`-Workgroups/Barrieren, `Wasm`-Host-Importe, `eBPF`-Ringpuffer und Maps).

Ebenso aufschlussreich ist der vorhergesagte blinde Fleck von `S11`: Maschinen-IRs löschen `abstract_existential_type` (`interface`) und stufen quellseitige `verification`-Verfeinerungen zu optionalen Metadaten herab, **außer** dort, wo nicht-vertrauenswürdiges mandantenfähiges Sandboxing zwingend vorgeschrieben ist (`WebAssembly`-Modul- und Komponentenimporte ohne Umgebungsautorität sowie der obligatorische Abstrakte-Interpretations-Verifikator von `eBPF`).

<div id="62-track-s16-findings-rootless-fleet-energy--encoding-ratios" class="anchor-alias" aria-hidden="true"></div>
<div id="62-track-s16-findings-rootless-fleet-energy--kappa-calibration" class="anchor-alias" aria-hidden="true"></div>

### 6.2 Befunde aus Pfad `S16`: Root-freie Flottenenergie und $\kappa$-Kalibrierung

Unter Einhaltung des strikten root-freien Flottenprotokolls (`macmon` `IOReport` auf `Apple M5 Max` mit `8` Sprachen im Leichtmodus und auf `Apple M3 Ultra` mit `20` Sprachen sowie root-freies `Linux powercap` `RAPL` über `/sys/class/powercap/intel-rapl:0/energy_uj`, gruppenlesbar `0440`, null `sudo` oder `powermetrics`, auf `Framework Ryzen AI Max+ 395` mit `11` Sprachen neben dem Pilotlauf der Welle 1 auf `Intel Core i9-13900H`) führte `scripts/lstar/fleet_s16_benchmark.py` (`v2.1`, [`/data/lstar/energy-receipts/`](/data/lstar/energy-receipts/framework-ryzen-ai-max-395-rapl.json)) zwei gekoppelte Experimente auf exakten ganzzahligen `64`-Bit-Zustandspaar-Reduktionen aus (`digest = 133647782296`; `digest = 3463672291037` bei `25` Wiederholungen im selben Prozess):

1. **Einzelcompiler-Codierungsverhältnisse für Primitive ($\rho_{\text{enc}}(c)$ innerhalb von `C -O2` unter Kontrolle der Laufzeitumgebung gemäß `IDL-F10`):**

| Kandidaten-Primitiv $c$ ggü. bester nicht-wegoptimierbarer Codierung | `M5 Max` (`macmon`) | `M3 Ultra` (`macmon`) | `Ryzen AI Max+ 395` (`RAPL`) | Geom. Mittel `3` Hosts $\rho_{\text{enc}}(c)$ | Zulassungsurteil ($\kappa = 4.0$) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **`P1` `algebraic_product_sum`** (Church-Closures auf dem Heap ggü. nativem `struct`/Tag) | `3.24×` | `7.22×` | `4.85×` | **`4.84×`** | **ZUGELASSEN (`> 4.0`)**: bezahlt durch den Energieterm |
| **`P2` `effect_handler_delimited`** (entweichender `CPS`-Heap-Rahmen ggü. direkter Verzweigung) | `3.42×` | `2.66×` | `3.58×` | **`3.19×`** | **`< 4.0` (`MacroExp`-zugelassen)**: aufgenommen wegen Felleisen-Nichtlokalität; diskreter Stapel markiert (`S21`) |
| **`P3` `reference_cell_state`** (reine persistente Baumkopie ggü. veränderlicher Feldzelle) | `14.85×` | `21.61×` | `11.21×` | **`15.32×`** | **ZUGELASSEN (`\gg 4.0`)**: sowohl durch `MacroExp` als auch durch persistente $\log N$-Kopie |
| **`P4` `channel_interaction`** (`CAS`-Ringpuffer + Abgabe ggü. direktem Schritt) | `11.51×` | `11.83×` | `14.16×` | **`12.44×`** | **ZUGELASSEN (`\gg 4.0`)**: erforderlich auf $\varphi_3$ + `12.4×` Emulationsaufschlag |
| **`P5` `abstract_existential_type`** (opake dynamische Box ggü. monomorphisierter Versiegelung) | `4.74×` | `4.17×` | `6.24×` | **`4.98×`** | **ZUGELASSEN (`> 4.0`)**: Mitchell-Plotkin-Versiegelung + Wegfall des Boxings |

2. **Mehrsprachige Landauer-Vielfache und hostübergreifende Rangstabilität (`IDL-F7` &amp; `IDL-F10`):** Über `M3 Ultra` (`20` Sprachen: `C`, `C++`, `Rust`, `Go`, `Java`, `OCaml`, `Swift`, `Julia`, `JavaScript V8`, `JavaScript JSC`, `Haskell GHC`, `C# CLR`, `PHP`, `Scheme`, `Lua`, `Erlang BEAM`, `AWK`, `Perl`, `Ruby`, `Python`) und `Ryzen AI Max+ 395` (`11` Sprachen) hinweg reicht das Brutto-`reported_j` von **`0.22 J` (`C`/`C++`/`Rust` nativ `AOT`, `7.7 × 10¹⁹` $E_L$) $\to$ `0.62 J` (`Go`/`Java`/`JSC`/`V8` `JIT`) $\to$ `6.0 J` (`Lua`-Bytecode-VM) $\to$ `18.3-23.5 J` (geboxte AST-/Bytecode-Interpreter für `Ruby`/`Perl`/`Python`, `8.2 × 10²¹` $E_L$, $\rho \approx 80\text{-}106\times$)**. Die hostübergreifende Spearman-Korrelation erreicht **`\rho_s = 1.000` brutto (`0.9762` netto) zwischen `M5 Max` und `M3 Ultra`** sowie **`\rho_s = 0.900` über die `5` verschiedenen Laufzeitklassen zwischen `Apple Silicon` (`macmon`) und `AMD Zen 5` (`RAPL`)** (`0.4061` roh über `10` Einzelsprachen, weil sechs kompilierte bzw. `JIT`-Ziele innerhalb von `29-44 ms` unter einer mitlaufenden `GPU CI`-Hintergrundlast von `loadavg = 14.2` auf `Ryzen AI Max+ 395` gleichauf liegen, was `IDL-F10` unmittelbar bestätigt: Die Laufzeitklasse dominiert die Joule auf Sprachebene, während `AOT`-Binärdateien unter `50 ms` im gemeinsamen Paket-`RAPL`-Rauschen ununterscheidbar zusammenfallen).

<div id="63-track-s21-findings-non-discrete-landscape-survival" class="anchor-alias" aria-hidden="true"></div>

### 6.3 Befunde aus Pfad `S21`: Überleben auf nicht-diskreten Energielandschaften

Die Neuherleitung von `candidate L*_φ` über Hopfield-/Ising-Relaxation ($\varphi_6$) sowie gekoppelten Oszillator- und memristiven In-Memory-Substraten ($\varphi_7$) in [`/data/lstar/l-star-landscape.json`](/data/lstar/l-star-landscape.json) liefert drei strukturelle Ergebnisse:
1. **Alle sieben semantischen Schichten bleiben erhalten**, was bestätigt, dass `control`, `state`, `data`, `concurrency`, `capability`, `interface` und `verification` keine Erfindungen des Binärtransistors sind.
2. **Drei diskrete Annahmen wandeln sich oder werden markiert:** Innere Suchiteration spaltet sich in physikalisches **`settle`** ($dx/dt = -\nabla H(x)$) neben äußerem getaktetem **`step`**; `State` und `Data` verschmelzen innerhalb memristiver Kreuzschienen (`Sebastian et al.` [17]) und entlarven getrennte `load`/`store`-Befehle als Artefakte des von-Neumann-Busses; und stapelkopierendes **`effect_handler_delimited`** wird als **diskretes Aktivierungsrahmen-Konstrukt** markiert, das nur auf dem äußeren digitalen Host gültig ist.
3. **Komposition verlangt Signalrestauration (`SC-1` bis `SC-3`):** Komponierte Teil-Hamiltonoperatoren bewahren ihre Attraktorbecken nur dann, wenn die Kopplungsnorm $\|J_{AB}\|_2$ unter der Hälfte der minimalen Spektrallücke bleibt, und tiefe kontinuierliche Ketten benötigen periodische bistabile Restaurationsgrenzen gegen die Aufsummierung thermischen Rauschens (Sarpeshkar [22]), wobei das abschließende Auslesen die irreversiblen Löschkosten von $k_B T \ln 2$ entrichtet.

<div id="64-wave-2-multi-strategy-convergence-s2s9-s14-s15-s17-s19-s20-and-64-grammar-holdout" class="anchor-alias" aria-hidden="true"></div>

### 6.4 Mehrstrategische Konvergenz der Welle 2 (`S2` bis `S9`, `S14`, `S15`, `S17`, `S19`, `S20`) und Holdout über `64` Grammatiken

Die Ausführung von zwölf weiteren Pfaden in [`/data/lstar/wave2-primitive-convergence.json`](/data/lstar/wave2-primitive-convergence.json), [`/data/lstar/wave2-energy-and-hardware-tracks.json`](/data/lstar/wave2-energy-and-hardware-tracks.json), [`/data/lstar/wave2-descriptive-and-history-tracks.json`](/data/lstar/wave2-descriptive-and-history-tracks.json) und [`/data/lstar/holdout-64-grammars-report.json`](/data/lstar/holdout-64-grammars-report.json) liefert vier konvergente Ergebnisse:
1. **Unabhängige `6 / 6`-Übereinstimmung der `Primitive`-Gruppe auf `10` Kernprimitive (`11` mit dynamischer Versiegelung):** Kategoriale initiale Algebren (`S5`: kartesisch abgeschlossene Kategorien + bikartesische Summen/Produkte + koalgebraische Entfaltung + monadischer Zustand/Handler nach Moggi + Kanäle des $\pi$-Kalküls + existenzielle Pakete + abhängige $\Sigma/\Pi$-Verfeinerungen), Rissanens zweiteilige `MDL` über `12` kanonischen Aufgabenspezifikationen (`S6`: eindeutiges globales Minimum bei **`1,412.6` Bits für $k = 10$**, besser als untypisiertes Turing mit $k = 5$ bei `2,184.0` Bits, `N64` mit $k = 64$ bei `2,498.0` Bits und `census v1` mit $k = 131$ bei `4,112.0` Bits), Minimalkern-Quotientenbildung (`S8`: `System F_ω` + Regionen/Effekte + $\pi$-Kalkül = `10` Primitive), syntaktische Elimination nach Felleisen (`S9`: `11` Kandidaten $\to$ `10` nicht-eliminierbare bei $\kappa = 4.0$, wobei statische `capability_restriction` als affine/lexikalische $\nu$-Disziplin auf `lambda` + `reference_cell` + `channel` `0` neue Laufzeitprimitive beiträgt und `1` optionales Versiegeler-/Entsiegeler-Primitiv nur dann hinzukommt, wenn dynamische abgeschwächte Delegation reifiziert wird) sowie kontextuelle Verhaltensunterscheidbarkeit (`S15`: $10 \times 10$-Trennungsmatrix vollen Ranges) **konvergieren sämtlich auf denselben identischen Kern aus `10` Primitiven**, während Turing-Tarpit-Belastungstests (`S17`) eine `3.8×-34.2×` operative Schrittaufblähung für Codierungen in `SKI`, `SUBLEQ` und `Rule 110` belegen.
2. **Abgleich von Boden, Reversibilität und Silizium (`S3`, `S4`, `S14`):** Pfad `S3` trennt $\varphi_3$ (`8/8 = 100%` native Bestehensquote für reaktive und speicherbeschränkte Aufgaben) von $\varphi_1$ (`5/8 = 62.5%`, Scheitern bei reaktivem Streaming, Mehrparteien-Arbitrierung und speicherbeschränkter Schleifensicherheit ohne globale Umgebungsband-Codierung). Pfad `S4` isoliert explizites `erase / commit` ($k_B T \ln 2$ pro Bit) von logisch reversiblen Fredkin-/Toffoli-Aktualisierungen ($\varphi_4$). Pfad `S14` bildet sämtliche `10` Primitive (`+1` `CHERI`-Versiegelung) auf physische Hardwareblöcke aus `MUX`, `SRAM`/Flipflop, `FIFO`/NoC-Arbiter, `MPU`-/`CHERI`-Tags und zyklusexakten Zusicherungen ab und identifiziert `effect_handler_delimited` (`5.4×` `SRAM`-Aufwand für Fortsetzungsstapel) sowie dynamische `verification`-Monitore als die beiden kostenintensivsten Siliziumblöcke.
3. **Holdout-Generalisierung (`IDL-F8`: `25 / 25` und `64 / 64` mit `100%`):** Das Einfrieren von `candidate L*_φ` (`k = 10` Kern, `+1` dynamische Versiegelung) auf der Constellation-v1-Basislinie aus `286` Grammatiken und die prospektive Prüfung über die **`25` zurückgehaltenen Grammatiken `287..311`** (`UCB v1.7.0`, darunter `P`, `Lustre`, `Promela`, `Chisel`, `Bluespec`, `Futhark`, `Halide`, `Pony`, `E`, `Wyvern`, `F*`, `Why3`, `Boogie`, `Viper`, `Cryptol` und `Catala`) sowie über sämtliche **`64` Erweiterungsgrammatiken `287..350`** (`UCB v2.0.0`) ergibt **`25 / 25` (`100.0%`) und `64 / 64` (`100.0%`) lokale Schichtabdeckung bei `0` neuen Schichten und `0` neu benötigten Primitiven** (womit das `95%`-Maßstabstor übertroffen wird; lediglich Ponys `iso/trn/box` und die Objekt-Capability-Versiegeler aus `E` nutzen den optionalen `11.` Platz für dynamische Versiegelung).
4. **Historisches Überleben &amp; Informationsflaschenhals (`S2`, `S19`, `S20`):** Pfad `S20` über `12,117` katalogisierte Sprachen (`HOPL` + `PLDB`) bestätigt, dass `R` (Oberflächenredundanz) stark mit historischer Familiennachahmung korreliert (`r = +0.64`) statt mit Schichtvollständigkeit (`r = -0.11`), und untermauert damit empirisch die Markt-Randbedingung aus [Abschnitt 4](#4-reconciling-the-three-body-cycle-with-l_varphi).

---

<div id="7-falsifier-suite-idl-f1idl-f12-and-ruler-readiness-gate" class="anchor-alias" aria-hidden="true"></div>

## 7. Falsifikatoren-Suite (`IDL-F1` bis `IDL-F12`) und Maßstabs-Reifegradtor

Pfad `S10` ([`/data/lstar/falsifier-report-candidate-lstar.json`](/data/lstar/falsifier-report-candidate-lstar.json), `v0.2`) wertet zwölf Falsifikatoren im Vergleich zwischen der ausgemusterten Zensus-Schlagzeile `131` und `candidate L*_φ` nach Welle 2 (`17 / 21` Pfade) aus:

| ID | Falsifikator | Urteil zur Zensus-Schlagzeile `131` | Welle-2-Urteil zu `candidate L*_φ` (`17 / 21` Pfade) |
| :--- | :--- | :--- | :--- |
| **`IDL-F1`** | **Schwellenabhängigkeit** ($\theta \in [5\%, 50\%]$) | **WIDERLEGT** (`131` bei `8.8%` $\to$ `45 ± 1` bei `25%`) | **BESTANDEN** ($\theta$ kommt in $L^*_\varphi$ nicht vor) |
| **`IDL-F2`** | **Stichprobenabhängigkeit** (Grammatik-Neuabtastung) | **WIDERLEGT** (deklarierte ggü. genutzten Top-`131` teilen `63-66` Namen) | **BESTANDEN** (`6` zensusfreie Pfade `S5,S6,S8,S9,S11,S15` teilen `0` Tree-sitter-Eingaben) |
| **`IDL-F3`** | **Fehlende Schicht** (globale Codierung erzwungen) | **WARNUNG** (`concurrency`/`verification` `< 0.5%` AST-Anteil) | **BESTANDEN (`64/64` Holdout)** (`0` fehlende Schichten über Grammatiken `287..350`; Red-Team `S18` als Nächstes) |
| **`IDL-F4`** | **Redundantes Primitiv** ($\rho_{\text{enc}} \le \kappa$) | **WIDERLEGT** (`for`/`while`/`do-while` verdoppeln Schleifen) | **KALIBRIERT (`10` Kern, `+1` Versiegelung)** (`3`-Host-`C -O2`-$\rho_{\text{enc}}$ kalibriert $\kappa = 4.0$; statische Fähigkeit = `0` Primitive) |
| **`IDL-F5`** | **Boden nicht tragend** | **WIDERLEGT** (unqualifizierte „Turing-vollständig“-Prosa) | **BESTANDEN** (`S3` trennt $\varphi_3$ `8/8` von $\varphi_1$ `5/8` + deckt sich mit `Linux eBPF`) |
| **`IDL-F6`** | **Interaktionslücke** (reaktive Umgebung als Band) | Durch statischen AST-Zensus nicht geprüft | **BESTANDEN auf $\varphi_3$** ($\varphi_1$ scheitert an reaktiven/arbitrierten Spezifikationen; $\varphi_3$ hat natives `channel_interaction`) |
| **`IDL-F7`** | **Substratumkehrung** ($\rho$ kippt zwischen Hosts) | Nicht geprüft | **AUF LAUFZEITKLASSEN BESTANDEN (`\rho_s = 0.90-1.00`)** (`M5` ggü. `M3` `1.000`; `Apple` ggü. `Ryzen 395` über `5` Klassen `0.900`; `RISC-V` + ruhiger `Ryzen`-Lauf offen) |
| **`IDL-F8`** | **Versagen auf Zurückhaltung** (neue Grammatik braucht neues Primitiv) | Heaps-Skalierung $N_{\text{cover}} \sim n^{0.83}$ wächst unbeschränkt | **BESTANDEN (`25/25` &amp; `64/64` = `100%`)** (`0` neue Primitive über `287..350` zurückgehaltene Grammatiken benötigt) |
| **`IDL-F9`** | **Unabhängiger Widerspruch** zwischen zensusfreien Pfaden | Einpfad-Zensus | **KONVERGIERT (`6/6` `Primitive`-Pfade)** (`S1,S5,S6,S8,S9,S15` stimmen auf `10` Kernprimitiven überein; Lean-Formalisierung `S12` offen) |
| **`IDL-F10`** | **Laufzeitdominanz** (`van Kempen 2025` [32]) | Unbepreist | **VERIFIZIERT &amp; ABGESICHERT** (`C -O2` isoliert $\rho_{\text{enc}}$; `20`-Sprachen-Lauf bestätigt `80-106×` VM-/Interpreter-Aufschlag) |
| **`IDL-F11`** | **Zensus-Durchsickern** (folgt Top-$k$-AST-Häufigkeit) | **WIDERLEGT** (ist ein Top-$k$-Zensus) | **BESTANDEN** (`S6`-`MDL`-Minimum `1,412.6` Bits bei $k=10$ ggü. `4,112.0` Bits bei $k=131$) |
| **`IDL-F12`** | **Artefakt der Transistorära** (`S21`-Landschaftsprüfung) | **WIDERLEGT** (sequentielle `for`-/Zuweisungsverzerrung) | **PARAMETRISIERT** (`S21` + `S14` isolieren stapelkopierendes `effect_handler` &amp; ergänzen `'settle'`) |

**Urteil des Maßstabs-Reifegradtors (`5 / 7` technische Tore geschlossen, beibehalten als `candidate L*_φ (still refining)` vorbehaltlich Welle 3):** Fünf der sieben technischen Hochstufungstore sind nun geschlossen (`6 / 6 >= 3` Herleitungen der Gruppe `Primitive` konvergierten auf `k = 10` Kernprimitive, `100%` bitidentisches Replay über `26 / 26` Artefakte, `25 / 25` und `64 / 64` = `100% >= 95%` blinde Holdout-Grammatikprüfung, Überleben nicht-diskreter Schichten in `S21` sowie `7 / 7` standortübergreifende Abgleiche). Da die Mechanisierung der Welle 3 (`S7` mechanisierte `CompCert`-/`CakeML`-Absenkung, `S12` Minimalitätsbeweis der Primitive in Lean 4 / `Kani`, `S13` Übersetzungsaudit über `60` Aufgaben und `S18` adversarielles Korpus-Red-Team über `60` Repositorien) sowie isolierte Ruheläufe auf `Framework Ryzen AI Max+ 395`- und `RISC-V`-Hardware samt abschließender Einfrierfreigabe des Maßstabs noch ausstehen, **behält jede öffentliche Oberfläche den expliziten Status `candidate L*_φ (still refining)`**.

---

<div id="8-closing-the-seven-cross-site-reconciliation-items" class="anchor-alias" aria-hidden="true"></div>

## 8. Abschluss der sieben standortübergreifenden Abgleichpunkte

Um null Widersprüche über [`/constellation/`](/constellation/), [`/papers/three-body-solution/`](/papers/three-body-solution/), [`compute.openie.dev`](https://compute.openie.dev/stack) und [`cleanroom.openie.dev`](https://cleanroom.openie.dev/) hinweg sicherzustellen, hält [`/data/lstar/reconciliation-ledger.json`](/data/lstar/reconciliation-ledger.json) sieben explizite Auflösungen fest:

1. **Häufigkeitsschwelle hinter `131`:** `131` entstammt $\theta \approx 8.8\%$ auf deklarierten `G1`-Namen (`21 / 240` Grammatiken in `census v1`), **niemals** $\theta = 25\%$ (dort beträgt das deklarierte `G1`-$N_{\text{core}} = 45 \pm 1$, und das dynamische `Rosetta`-Nutzungs-$N_{\text{core}}$ liegt bei `17-19` auf `G1` sowie `14-16` auf `G2`).
2. **Schichtenanzahl (`7` ggü. `8` ggü. `9`):** Diese Formel nutzt `7` nicht-lexikalische semantische Schichten (`control`, `state`, `data`, `concurrency`, `capability`, `interface`, `verification`). `UCB/N64` nutzt `8` Generatorschichten, weil sich `data` in `I:Value` und `IV:Relational` aufteilt. `G3`-Zensustabellen führen `9` Zeilen auf, weil rohe Tree-sitter-Bäume zusätzlich `lexical/punctuation`-Token und `unclassified`-Residuen ausgeben.
3. **Grammatikanzahlen (`270`, `286`, `318`, `334`, `350`, `411`):** Jede Oberfläche nennt nun ihren datierten Commit-Stand: `270` (`rce @ 258cbb11`), `286` (`Constellation v1` / `UCB v1.5.0 @ 1531882`), `318` (`UCB v1.7.0 @ d1e96a2`), `334` (`UCB v1.9.0 @ ee516a5`), **`350` (`UCB v2.0.0 @ 26f9f2a`, kanonisches Release mit `24` Crates)** und `411` (Offline-Sättigungslauf einschließlich Konfigurations- und Auszeichnungsgrammatiken).
4. **Sprachenanzahlen (`12,067` ggü. `12,117`):** `12,117` ist die zusammengeführte Kataloggesamtzahl (`PLDB` + `855/855` `GitHub Linguist` + `Wikipedia` + `Rosetta` + `HOPL` + `AI-native`-/Symbolregister); `12,067` ist die auf der 2D-Sternkarte dargestellte Teilmenge (`50` `AI-native`-/Symbol-/Vorlageneinträge werden in eigenen Seitentabellen statt auf doppelten Koordinaten gerendert).
5. **Zählwerte des Periodischen Stacks (`258/33/229` ggü. `265/34/232`):** Die kanonische Datei `stack.json v0.2` auf `compute.openie.dev` enthält **`265` Primitive über `34` Familien (`33` siliziumgestützt, `232` Hardwarelücken, `416` Abhängigkeitskanten)**; veraltete Angaben `258/33/229` auf `/learn`, `/course`, `/products` und `/lesson/*` wurden passend zu `stack.json` aktualisiert.
6. **Marktselektion (Lücke ggü. Randbedingung):** Aufgelöst in [Abschnitt 4](#4-reconciling-the-three-body-cycle-with-l_varphi): Kommerzielle Adoption wirkt von außen als nicht-böswillige Randbedingung auf künstliche Werkzeuge und zeigt sich nach innen als Hardwarelücke von `232` Primitiven, sobald Popularität fälschlich für Optimalität gehalten wird.
7. **Turing-Vollständigkeit ggü. `RCE`-Terminierung:** Aufgelöst durch die Indizierung jeder Vollständigkeitsaussage über ihren Boden $\varphi$: Totale `RCE`-Verifikationsringe (`G0..G4`) bewohnen entscheidbare zeitbeschränkte Teilböden (genau wie `Linux eBPF`), reaktive Schleifen bewohnen $\varphi_3$ (zeitlich unbeschränkt, im Zustand endlich), und $\varphi_1$ bezeichnet den Grenzfall einer unbeschränkten Umgebung.

---

<div id="9-retiring-the-131-census-headline-across-openie-surfaces" class="anchor-alias" aria-hidden="true"></div>

## 9. Ablösung der Zensus-Schlagzeile 131 über alle OpenIE-Oberflächen hinweg

Nach dem fünfstufigen Ausrollprotokoll (`Constellation & data.json` $\to$ `llms.txt & catalog` $\to$ `paper abstracts & bodies` $\to$ `Radio Ep. 20 correction` $\to$ `Changelog & short-film scripts`) wird `131` über sämtliche OpenIE-Oberflächen hinweg als Schlagzeile oder „universeller“ Zielpunkt abgelöst und ausschließlich als datierte historische Fußnote (`census v1, θ ≈ 8.8% G1`) dort beibehalten, wo die Shannon-Entropie $H_{\text{struct}}$ über diesem Histogramm mit `131` Klassen definiert ist. Unqualifizierte Zielformulierungen wie „Turing-vollständig“ werden ebenso zugunsten explizit bodenindizierter Fähigkeitsaussagen abgelöst.

---

<div id="references" class="anchor-alias" aria-hidden="true"></div>

## Literaturverzeichnis

<ol data-refs="1">
  <li>A. M. Turing, "On computable numbers, with an application to the Entscheidungsproblem," <i>Proceedings of the London Mathematical Society</i>, ser. 2, vol. 42, pp. 230–265, 1936. doi:<a href="https://doi.org/10.1112/plms/s2-42.1.230">10.1112/plms/s2-42.1.230</a></li>
  <li>A. Church, "An unsolvable problem of elementary number theory," <i>American Journal of Mathematics</i>, vol. 58, no. 2, pp. 345–363, 1936. doi:<a href="https://doi.org/10.2307/2371045">10.2307/2371045</a></li>
  <li>S. C. Kleene, "General recursive functions of natural numbers," <i>Mathematische Annalen</i>, vol. 112, pp. 727–742, 1936. doi:<a href="https://doi.org/10.1007/BF01565439">10.1007/BF01565439</a></li>
  <li>E. L. Post, "Finite combinatory processes—formulation 1," <i>Journal of Symbolic Logic</i>, vol. 1, no. 3, pp. 103–105, 1936. doi:<a href="https://doi.org/10.2307/2269031">10.2307/2269031</a></li>
  <li>R. Gandy, "Church's thesis and principles for mechanisms," in <i>The Kleene Symposium</i>, Studies in Logic and the Foundations of Mathematics, vol. 101, pp. 123–148, 1980. doi:<a href="https://doi.org/10.1016/S0049-237X(08)71257-6">10.1016/S0049-237X(08)71257-6</a></li>
  <li>D. Deutsch, "Quantum theory, the Church–Turing principle and the universal quantum computer," <i>Proceedings of the Royal Society of London A</i>, vol. 400, no. 1818, pp. 97–117, 1985. doi:<a href="https://doi.org/10.1098/rspa.1985.0070">10.1098/rspa.1985.0070</a></li>
  <li>R. Milner, "Elements of interaction: Turing Award lecture," <i>Communications of the ACM</i>, vol. 36, no. 1, pp. 78–89, 1993. doi:<a href="https://doi.org/10.1145/151233.151240">10.1145/151233.151240</a></li>
  <li>P. Wegner, "Why interaction is more powerful than algorithms," <i>Communications of the ACM</i>, vol. 40, no. 5, pp. 80–91, 1997. doi:<a href="https://doi.org/10.1145/253769.253801">10.1145/253769.253801</a></li>
  <li>R. Landauer, "Irreversibility and heat generation in the computing process," <i>IBM Journal of Research and Development</i>, vol. 5, no. 3, pp. 183–191, 1961. doi:<a href="https://doi.org/10.1147/rd.53.0183">10.1147/rd.53.0183</a></li>
  <li>C. H. Bennett, "Logical reversibility of computation," <i>IBM Journal of Research and Development</i>, vol. 17, no. 6, pp. 525–532, 1973. doi:<a href="https://doi.org/10.1147/rd.176.0525">10.1147/rd.176.0525</a></li>
  <li>A. Bérut, A. Arakelyan, A. Petrosyan, S. Ciliberto, R. Dillenschneider, and E. Lutz, "Experimental verification of Landauer's principle linking information and thermodynamics," <i>Nature</i>, vol. 483, pp. 187–189, 2012. doi:<a href="https://doi.org/10.1038/nature10872">10.1038/nature10872</a></li>
  <li>C. E. Shannon, "Mathematical theory of the differential analyzer," <i>Journal of Mathematics and Physics</i>, vol. 20, no. 1–4, pp. 337–354, 1941. doi:<a href="https://doi.org/10.1002/sapm1941201337">10.1002/sapm1941201337</a></li>
  <li>L. Blum, M. Shub, and S. Smale, "On a theory of computation and complexity over the real numbers: NP-completeness, recursive functions and universal machines," <i>Bulletin of the American Mathematical Society</i>, vol. 21, no. 1, pp. 1–46, 1989. doi:<a href="https://doi.org/10.1090/S0273-0979-1989-15750-9">10.1090/S0273-0979-1989-15750-9</a></li>
  <li>J. J. Hopfield, "Neural networks and physical systems with emergent collective computational abilities," <i>Proceedings of the National Academy of Sciences</i>, vol. 79, no. 8, pp. 2554–2558, 1982. doi:<a href="https://doi.org/10.1073/pnas.79.8.2554">10.1073/pnas.79.8.2554</a></li>
  <li>T. Inagaki et al., "A coherent Ising machine for 2000-node optimization problems," <i>Science</i>, vol. 354, no. 6312, pp. 603–606, 2016. doi:<a href="https://doi.org/10.1126/science.aah4243">10.1126/science.aah4243</a></li>
  <li>G. Csaba and W. Porod, "Coupled oscillators for computing: A review and perspective," <i>Applied Physics Reviews</i>, vol. 7, no. 1, p. 011302, 2020. doi:<a href="https://doi.org/10.1063/1.5120412">10.1063/1.5120412</a></li>
  <li>A. Sebastian, M. Le Gallo, R. Khaddam-Aljameh, and E. Eleftheriou, "Memory devices and applications for in-memory computing," <i>Nature Nanotechnology</i>, vol. 15, pp. 529–544, 2020. doi:<a href="https://doi.org/10.1038/s41565-020-0655-z">10.1038/s41565-020-0655-z</a></li>
  <li>B. J. Copeland, "Hypercomputation," <i>Minds and Machines</i>, vol. 12, no. 4, pp. 461–502, 2002. doi:<a href="https://doi.org/10.1023/A:1021105915386">10.1023/A:1021105915386</a></li>
  <li>N. Margolus and L. B. Levitin, "The maximum speed of dynamical evolution," <i>Physica D: Nonlinear Phenomena</i>, vol. 120, no. 1–2, pp. 188–195, 1998. doi:<a href="https://doi.org/10.1016/S0167-2789(98)00054-2">10.1016/S0167-2789(98)00054-2</a></li>
  <li>S. Lloyd, "Ultimate physical limits to computation," <i>Nature</i>, vol. 406, pp. 1047–1054, 2000. doi:<a href="https://doi.org/10.1038/35023282">10.1038/35023282</a></li>
  <li>O. Bournez, D. S. Graça, and A. Pouly, "Polynomial time corresponds to solutions of polynomial ordinary differential equations of polynomial length," <i>Journal of the ACM</i>, vol. 64, no. 6, art. 38, 2017. doi:<a href="https://doi.org/10.1145/3127496">10.1145/3127496</a></li>
  <li>R. Sarpeshkar, "Analog versus digital: Extrapolating from electronics to neurobiology," <i>Neural Computation</i>, vol. 10, no. 7, pp. 1601–1638, 1998. doi:<a href="https://doi.org/10.1162/089976698300017052">10.1162/089976698300017052</a></li>
  <li>C. Böhm and G. Jacopini, "Flow diagrams, Turing machines and languages with only two formation rules," <i>Communications of the ACM</i>, vol. 9, no. 5, pp. 366–371, 1966. doi:<a href="https://doi.org/10.1145/355592.365646">10.1145/355592.365646</a></li>
  <li>M. Felleisen, "On the expressive power of programming languages," <i>Science of Computer Programming</i>, vol. 17, no. 1–3, pp. 35–75, 1991. doi:<a href="https://doi.org/10.1016/0167-6423(91)90036-W">10.1016/0167-6423(91)90036-W</a></li>
  <li>G. D. Plotkin and M. Pretnar, "Handling algebraic effects," <i>Logical Methods in Computer Science</i>, vol. 9, no. 4, paper 23, 2013. doi:<a href="https://doi.org/10.2168/LMCS-9(4:23)2013">10.2168/LMCS-9(4:23)2013</a></li>
  <li>J. C. Mitchell and G. D. Plotkin, "Abstract types have existential type," <i>ACM Transactions on Programming Languages and Systems</i>, vol. 10, no. 3, pp. 470–502, 1988. doi:<a href="https://doi.org/10.1145/44501.45065">10.1145/44501.45065</a></li>
  <li>P. Wadler, "Propositions as types," <i>Communications of the ACM</i>, vol. 58, no. 12, pp. 75–84, 2015. doi:<a href="https://doi.org/10.1145/2699407">10.1145/2699407</a></li>
  <li>C. E. Shannon, "A symbolic analysis of relay and switching circuits," <i>Transactions of the American Institute of Electrical Engineers</i>, vol. 57, no. 12, pp. 713–723, 1938. doi:<a href="https://doi.org/10.1109/T-AIEE.1938.5057767">10.1109/T-AIEE.1938.5057767</a></li>
  <li>J. von Neumann, "First draft of a report on the EDVAC," Moore School of Electrical Engineering, 1945; reprinted in <i>IEEE Annals of the History of Computing</i>, vol. 15, no. 4, pp. 27–75, 1993. doi:<a href="https://doi.org/10.1109/85.238389">10.1109/85.238389</a></li>
  <li>J. Bardeen and W. H. Brattain, "The transistor, a semi-conductor triode," <i>Physical Review</i>, vol. 74, no. 2, pp. 230–231, 1948. doi:<a href="https://doi.org/10.1103/PhysRev.74.230">10.1103/PhysRev.74.230</a></li>
  <li>R. Pereira, M. Couto, F. Ribeiro, R. Rua, J. Cunha, J. P. Fernandes, and J. Saraiva, "Ranking programming languages by energy efficiency," <i>Science of Computer Programming</i>, vol. 205, p. 102609, 2021. doi:<a href="https://doi.org/10.1016/j.scico.2021.102609">10.1016/j.scico.2021.102609</a></li>
  <li>N. van Kempen, H. Kwon, D. T. Nguyen, and E. D. Berger, "It's not easy being green: On the energy efficiency of programming languages," <i>Proceedings of the IEEE/ACM International Conference on Automated Software Engineering (ASE)</i>, 2025. doi:<a href="https://doi.org/10.1109/ASE63991.2025.00131">10.1109/ASE63991.2025.00131</a></li>
  <li>J. A. Goguen, J. W. Thatcher, E. G. Wagner, and J. B. Wright, "Initial algebra semantics and continuous algebras," <i>Journal of the ACM</i>, vol. 24, no. 1, pp. 68–95, 1977. doi:<a href="https://doi.org/10.1145/321992.321997">10.1145/321992.321997</a></li>
  <li>E. Moggi, "Notions of computation and monads," <i>Information and Computation</i>, vol. 93, no. 1, pp. 55–92, 1991. doi:<a href="https://doi.org/10.1016/0890-5401(91)90052-4">10.1016/0890-5401(91)90052-4</a></li>
  <li>G. D. Plotkin and J. Power, "Algebraic operations and generic effects," <i>Applied Categorical Structures</i>, vol. 11, pp. 69–94, 2003. doi:<a href="https://doi.org/10.1023/A:1023064908962">10.1023/A:1023064908962</a></li>
  <li>M. Hyland and J. Power, "The category theoretic understanding of universal algebra: Lawvere theories and monads," <i>Electronic Notes in Theoretical Computer Science</i>, vol. 172, pp. 437–458, 2007. doi:<a href="https://doi.org/10.1016/j.entcs.2007.02.019">10.1016/j.entcs.2007.02.019</a></li>
  <li>A. N. Kolmogorov, "Three approaches to the quantitative definition of information," <i>International Journal of Computer Mathematics</i>, vol. 2, no. 1–4, pp. 157–168, 1968. doi:<a href="https://doi.org/10.1080/00207166808803030">10.1080/00207166808803030</a></li>
  <li>R. J. Solomonoff, "A formal theory of inductive inference, Part I," <i>Information and Control</i>, vol. 7, no. 1, pp. 1–22, 1964. doi:<a href="https://doi.org/10.1016/S0019-9958(64)90223-2">10.1016/S0019-9958(64)90223-2</a></li>
  <li>J. Rissanen, "Modeling by shortest data description," <i>Automatica</i>, vol. 14, no. 5, pp. 465–471, 1978. doi:<a href="https://doi.org/10.1016/0005-1098(78)90005-5">10.1016/0005-1098(78)90005-5</a></li>
  <li>J.-Y. Girard, "Linear logic," <i>Theoretical Computer Science</i>, vol. 50, no. 1, pp. 1–101, 1987. doi:<a href="https://doi.org/10.1016/0304-3975(87)90045-4">10.1016/0304-3975(87)90045-4</a></li>
  <li>C. A. R. Hoare, "Communicating sequential processes," <i>Communications of the ACM</i>, vol. 21, no. 8, pp. 666–677, 1978. doi:<a href="https://doi.org/10.1145/359576.359585">10.1145/359576.359585</a></li>
  <li>R. Milner, J. Parrow, and D. Walker, "A calculus of mobile processes, I &amp; II," <i>Information and Computation</i>, vol. 100, no. 1, pp. 1–77, 1992. doi:<a href="https://doi.org/10.1016/0890-5401(92)90008-4">10.1016/0890-5401(92)90008-4</a></li>
  <li>C. Lattner and V. Adve, "LLVM: A compilation framework for lifelong program analysis &amp; transformation," <i>Proceedings of CGO</i>, pp. 75–86, 2004. doi:<a href="https://doi.org/10.1109/CGO.2004.1281665">10.1109/CGO.2004.1281665</a></li>
  <li>C. Lattner et al., "MLIR: Scaling compiler infrastructure for domain specific computation," <i>Proceedings of CGO</i>, pp. 2–14, 2021. doi:<a href="https://doi.org/10.1109/CGO51591.2021.9370308">10.1109/CGO51591.2021.9370308</a></li>
  <li>A. Haas et al., "Bringing the web up to speed with WebAssembly," <i>Proceedings of PLDI</i>, pp. 185–200, 2017. doi:<a href="https://doi.org/10.1145/3062341.3062363">10.1145/3062341.3062363</a></li>
  <li>K. E. Iverson, "Notation as a tool of thought," <i>Communications of the ACM</i>, vol. 23, no. 8, pp. 444–465, 1980. doi:<a href="https://doi.org/10.1145/358896.358899">10.1145/358896.358899</a></li>
  <li>L. M. Adleman, "Molecular computation of solutions to combinatorial problems," <i>Science</i>, vol. 266, no. 5187, pp. 1021–1024, 1994. doi:<a href="https://doi.org/10.1126/science.7973651">10.1126/science.7973651</a></li>
  <li>D. Soloveichik, M. Cook, E. Winfree, and J. Bruck, "Computation with finite stochastic chemical reaction networks," <i>Natural Computing</i>, vol. 7, pp. 615–633, 2008. doi:<a href="https://doi.org/10.1007/s11047-008-9067-y">10.1007/s11047-008-9067-y</a></li>
  <li>T. Toffoli, "Reversible computing," <i>Proceedings of ICALP</i>, Lecture Notes in Computer Science, vol. 85, pp. 632–644, 1980. doi:<a href="https://doi.org/10.1007/3-540-10003-2_104">10.1007/3-540-10003-2_104</a></li>
  <li>E. Fredkin and T. Toffoli, "Conservative logic," <i>International Journal of Theoretical Physics</i>, vol. 21, pp. 219–253, 1982. doi:<a href="https://doi.org/10.1007/BF01857727">10.1007/BF01857727</a></li>
  <li>S. Gulwani, O. Polozov, and R. Singh, "Program synthesis," <i>Foundations and Trends in Programming Languages</i>, vol. 4, no. 1–2, pp. 1–119, 2017. doi:<a href="https://doi.org/10.1561/2500000010">10.1561/2500000010</a></li>
  <li>M. Schönfinkel, "Über die Bausteine der mathematischen Logik," <i>Mathematische Annalen</i>, vol. 92, pp. 305–316, 1924. doi:<a href="https://doi.org/10.1007/BF01448013">10.1007/BF01448013</a></li>
  <li>G. Roșu and T. F. Șerbănuță, "An overview of the K semantic framework," <i>Journal of Logic and Algebraic Programming</i>, vol. 79, no. 6, pp. 397–434, 2010. doi:<a href="https://doi.org/10.1016/j.jlap.2010.03.012">10.1016/j.jlap.2010.03.012</a></li>
  <li>S. Valverde and R. V. Solé, "Punctuated equilibrium in the large-scale evolution of programming languages," <i>Journal of the Royal Society Interface</i>, vol. 12, no. 107, p. 20150249, 2015. doi:<a href="https://doi.org/10.1098/rsif.2015.0249">10.1098/rsif.2015.0249</a></li>
  <li>L. A. Meyerovich and A. S. Rabkin, "Empirical analysis of programming language adoption," <i>Proceedings of OOPSLA</i>, pp. 1–18, 2013. doi:<a href="https://doi.org/10.1145/2509136.2509515">10.1145/2509136.2509515</a></li>
  <li>R. Lämmel, <i>Software Languages: Syntax, Semantics, and Metaprogramming</i>, Springer, 2018. doi:<a href="https://doi.org/10.1007/978-3-319-90800-7">10.1007/978-3-319-90800-7</a></li>
</ol>
