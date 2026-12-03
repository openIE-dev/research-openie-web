---
title: "Die Dreikörperlösung"
deck: "Überführung der Schnittstellendiagnose von Fehlfunktionen im Computing in eine ingenieurtechnische Vorschrift: ein gerichteter Zyklus über Menschen, Software (Sprachen als codierte Theorie) und Hardware als beschränkender und selektierender Akteur, vermessen durch die Sprachkonstellation und den Periodischen Stack, bepreist in Joule und Landauer-Vielfachen sowie geschlossen über die Intent-Sprache-, Sprache-Fabric- und Marktselektions-Lücken hinweg."
source: three-body-solution
lang: de
complete: true
---

<div id="the-three-body-solution" class="anchor-alias" aria-hidden="true"></div>

<ul id="terms" class="sr-only" aria-label="Definierte Akronyme und Abkürzungen">
  <li>AGI: Künstliche allgemeine Intelligenz</li>
  <li>AGX: Grafik- und Rechenmodul für autonome Maschinen</li>
  <li>AMI: American Microsystems, Inc.</li>
  <li>FORM: Symbolisches Manipulationssystem FORM</li>
  <li>GF180: Offener 180-Nanometer-Prozessknoten von GlobalFoundries</li>
  <li>GP: Zahlentheorie-Rechner GP</li>
  <li>IEEE: Institute of Electrical and Electronics Engineers</li>
  <li>KB: Kilobyte</li>
  <li>NVIDIA: Beschleunigte Rechenhardware von NVIDIA</li>
  <li>PARI: Zahlentheoretisches Computeralgebrasystem PARI</li>
  <li>SG13G2: Offener 130-Nanometer-SiGe-BiCMOS-Prozessknoten von IHP</li>
  <li>SKY130: Offener 130-Nanometer-CMOS-Prozessknoten von SkyWater</li>
  <li>API: Anwendungsprogrammierschnittstelle</li>
  <li>ASIC: Anwendungsspezifische integrierte Schaltung</li>
  <li>AST: Abstrakter Syntaxbaum</li>
  <li>BLAKE3: Kryptografische Hashfunktion BLAKE3</li>
  <li>BLC: Binärer Lambda-Kalkül</li>
  <li>BOND: Kompositionelle BondWord-Schnittstellen-Falsifikatorenfamilie</li>
  <li>C2: Wohlfundiertes Schleifenvarianten- und Taktatom</li>
  <li>C4: Explizites Fast-Fail-Wächteratom</li>
  <li>C25: Digitaler Signalprozessor Texas Instruments TMS320C25</li>
  <li>CAS: Atomare Compare-And-Swap-Koordination und inhaltsadressierter Speicher (Content-Addressed Storage)</li>
  <li>CDC: Änderungsdatenerfassung (Change-Data-Capture) und Taktdomänenübergang (Clock-Domain Crossing)</li>
  <li>CI: Konfidenzintervall</li>
  <li>CID: Inhaltsbezeichner (Content Identifier)</li>
  <li>CLBG: Computer Language Benchmarks Game</li>
  <li>CMOS: Komplementärer Metall-Oxid-Halbleiter</li>
  <li>CPU: Zentrale Verarbeitungseinheit</li>
  <li>DAG: Gerichteter azyklischer Graph</li>
  <li>DBSP: Inkrementelle Sichtpflege mittels Database Stream Processor</li>
  <li>DC: Gleichstrom</li>
  <li>DFS: Tiefensuche (Depth-First Search)</li>
  <li>DOI: Digitaler Objektbezeichner (Digital Object Identifier)</li>
  <li>DRAM: Dynamischer Speicher mit wahlfreiem Zugriff</li>
  <li>DSP: Digitale Signalverarbeitung</li>
  <li>E0: Fähigkeits- und Grenzwächteratom</li>
  <li>E1: Eingabedomänen-Wächteratom</li>
  <li>E2: Effekthüllen-Wächteratom</li>
  <li>E3: Ressourcenkontingent-Wächteratom</li>
  <li>E4: Isolationsgrenzen-Wächteratom</li>
  <li>E5: Atom zur Nullsetzung geheimer Schlüsseldaten</li>
  <li>E7: Attestierungs-Wächteratom</li>
  <li>EARS: Anforderungssyntax Easy Approach to Requirements Syntax</li>
  <li>ECST: Europäische Konferenz für Sprachtechnologie (European Conference on Speech Technology)</li>
  <li>EDN: Electrical Design News</li>
  <li>FFT: Schnelle Fourier-Transformation</li>
  <li>FNV: Fowler-Noll-Vo-Hash</li>
  <li>FPGA: Feldprogrammierbares Gate-Array</li>
  <li>G0: Granularität roher Knotentypen oder Nachschlagestufe in konstanter Zeit</li>
  <li>G1: Granularität kanonisierter Konstruktnamen</li>
  <li>G2: Granularität des Konzeptlexikons</li>
  <li>G3: Granularität auf Schichtebene</li>
  <li>G4: Beschränkter Verifikationsring vier</li>
  <li>GC: Automatische Speicherbereinigung (Garbage Collection)</li>
  <li>GEMM: Allgemeine Matrixmultiplikation (General Matrix Multiply)</li>
  <li>GF: Granularität struktureller Feldrollensignaturen</li>
  <li>HIL: Hardware-in-the-Loop</li>
  <li>HLDS: Übergeordnete Datenstruktur (High-Level Data Structure)</li>
  <li>HMI: Mensch-Maschine-Schnittstelle (Human-Machine Interface)</li>
  <li>I1: Invariante des Footprint-Homomorphismus</li>
  <li>I2: Invariante schichtlokaler Schreibzugriffe</li>
  <li>I3: Invariante vollständiger Vermittlung</li>
  <li>I4: Invariante der Zeugen-Typisierung</li>
  <li>I5: Invariante der Eindeutigkeit kanonischer Formen</li>
  <li>IC: Integrierte Schaltung</li>
  <li>ILP: Ganzzahlige lineare Programmierung</li>
  <li>INA238: Präzisions-Leistungsmonitor Texas Instruments INA238</li>
  <li>INA260: Präzisions-Strom- und Leistungsmonitor Texas Instruments INA260</li>
  <li>INA3221: Dreikanal-Shunt-Monitor Texas Instruments INA3221</li>
  <li>IPC: Instruktionen pro Taktzyklus</li>
  <li>IR: Zwischenrepräsentation (Intermediate Representation)</li>
  <li>ISA: Befehlssatzarchitektur</li>
  <li>ISLE: Ausdrücke zur Befehlsauswahl und Absenkung (Instruction Selection and Lowering Expressions)</li>
  <li>JEPA: Prädiktive Architektur mit gemeinsamer Einbettung</li>
  <li>LLM: Großes Sprachmodell</li>
  <li>LSP: Sprachserver-Protokoll (Language Server Protocol)</li>
  <li>LUT: Nachschlagetabelle</li>
  <li>LUT6: Nachschlagetabelle mit sechs Eingängen</li>
  <li>M6: Atom für provenienzetikettierte Energiebelege</li>
  <li>MCP: Model Context Protocol</li>
  <li>MCU: Mikrocontrollereinheit</li>
  <li>MDL: Minimale Beschreibungslänge</li>
  <li>MHz: Megahertz</li>
  <li>MLIR: Mehrstufige Zwischenrepräsentation (Multi-Level Intermediate Representation)</li>
  <li>N64: Minimalbasiskern mit 64 Elementen</li>
  <li>N90: Konstruktanzahl zur Abdeckung von 90 Prozent der Korpusnutzung</li>
  <li>N95: Konstruktanzahl zur Abdeckung von 95 Prozent der Korpusnutzung</li>
  <li>N99: Konstruktanzahl zur Abdeckung von 99 Prozent der Korpusnutzung</li>
  <li>NASA: National Aeronautics and Space Administration</li>
  <li>NBER: National Bureau of Economic Research</li>
  <li>NEC: Nippon Electric Company</li>
  <li>OEIS: Online-Enzyklopädie der Zahlenfolgen</li>
  <li>OLTP: Online-Transaktionsverarbeitung (Online Transaction Processing)</li>
  <li>OOPSLA: Konferenz Object-Oriented Programming, Systems, Languages, and Applications</li>
  <li>PACMPL: Proceedings of the ACM on Programming Languages</li>
  <li>PG18: PostgreSQL 18</li>
  <li>PL: Programmiersprache</li>
  <li>PMIC: Integrierte Leistungsverwaltungsschaltung</li>
  <li>QMA: Quanten-Komplexitätsklasse Merlin-Arthur</li>
  <li>R5: Residualachse für Datenfluss- und Ablaufplansynthese</li>
  <li>R7: Atom für kryptografisches Framing und Prüfwerte</li>
  <li>RAPL: Running Average Power Limit</li>
  <li>RCE: Reality Code Engine</li>
  <li>RFU: Residuale Ausnutzung der Rechen-Fabric</li>
  <li>RISC-V: Reduced Instruction Set Computer der fünften Generation</li>
  <li>S4: Trägeratom für beschränkten Zwischenspeicher</li>
  <li>S5: Atom für monotone Append-Only-Protokolle</li>
  <li>S6: Trägeratom für internen Ringzustand</li>
  <li>SDF: Synchroner Datenfluss (Synchronous Dataflow)</li>
  <li>SF: Skalierungsfaktor (Scale Factor)</li>
  <li>SI: Internationales Einheitensystem</li>
  <li>SKI: Kombinatorkalkül über S, K, I</li>
  <li>SOS: Strukturelle operationelle Semantik</li>
  <li>SPRU011: Referenzhandbuch zur Entwicklungsunterstützung der Familie Texas Instruments TMS320</li>
  <li>SQL: Strukturierte Abfragesprache (Structured Query Language)</li>
  <li>SRAM: Statischer Speicher mit wahlfreiem Zugriff</li>
  <li>SURF: Kompakter Bereichsfilter (Succinct Range Filter)</li>
  <li>SWE: Software Engineering</li>
  <li>TBP: Vorgängerfamilie von Falsifikatoren zum Dreikörperproblem</li>
  <li>TBS: Falsifikatorenfamilie zur Dreikörperlösung</li>
  <li>TI: Texas Instruments</li>
  <li>TLA: Temporale Aktionslogik (Temporal Logic of Actions)</li>
  <li>TMS320: Familie digitaler Signalprozessoren Texas Instruments TMS320</li>
  <li>TMS32010: Kommerzieller Prozessor der ersten Generation Texas Instruments TMS320</li>
  <li>TMS32020: Prozessor der zweiten Generation Texas Instruments TMS320</li>
  <li>TMS320C25: CMOS-Prozessor Texas Instruments TMS320C25</li>
  <li>TOPS: Tera-Operationen pro Sekunde</li>
  <li>TPC: Transaction Processing Performance Council</li>
  <li>TPS: Transaktionen pro Sekunde</li>
  <li>TS: TypeScript</li>
  <li>UCB: Universal Coding Basis</li>
  <li>V2: Atom zur expliziten Elimination von Summenvarianten</li>
  <li>V7: Atom für explizite Codec-Bijektion</li>
  <li>VAULT16: Vierundsechzig-Kilobyte-LUT6-SRAM-Tresor mit sechzehn Bänken</li>
  <li>VIN: Eingangsversorgungsspannungsschiene</li>
  <li>WASM: WebAssembly</li>
  <li>WAT: WebAssembly-Textformat</li>
  <li>WCET: Maximale Ausführungszeit im ungünstigsten Fall</li>
</ul>

*Überarbeitung 26f9f2a (Wave-15), 3. Dezember 2026. Fortsetzung von [Das Streben nach AGI löst das Dreikörperproblem im Computing](/papers/three-body/). Begleitrealisierungen: [Universal Coding Basis (`UCB v2.0.0 @ 26f9f2a`)](/papers/universal-coding-basis/) · [Studie #35 (`candidate L*_φ`)](/papers/ideal-language-derivation/) · [Geführtes Labor #23](/tutorials/?lab=lab-23-ucb-v2-0-threebody-arrive-lstar) · [Replikations-Kit #25](/replication/#ucb-v2-0-threebody-arrive-lstar) · [Commons Scholar `v93` (`/threebody`)](https://scholar.askdavidc.ai/threebody).*

<div id="abstract" class="anchor-alias" aria-hidden="true"></div>

## Zusammenfassung

Die Vorgängerarbeit [*Das Streben nach AGI löst das Dreikörperproblem im Computing*](/papers/three-body/) [1] verortete Fehlfunktionen von Computersystemen an ungeprüften Übergabestellen zwischen Rollen. Diese Arbeit überführt jene Diagnose in eine ingenieurtechnische Vorschrift. Computing ist ein gerichteter Zyklus statt eines statischen Stapels: Theorie schlägt vor, Sprache codiert und Hardware beschränkt und selektiert, indem sie das Überlebende (sowie das, dessen Bau Silizium verweigert hat) als revidierte Theorie zurückgibt. Hardware ist ein aktiver Akteur mit eigenen physikalischen Schranken und kommerziellen Anreizen, kein passiver Unterboden. Die drei Körper dieser Vorschrift sind **Menschen** (Absicht und Domänenmodelle), **Software** (Sprachen als codierte Theorie) und **Hardware** (Rechen-Fabric, die beschränkt und selektiert). Drei Fehlermodi sitzen auf den drei Schnittstellen zwischen ihnen: die **Intent-Sprache-Lücke**, die **Sprache-Fabric-Lücke** und die **Marktselektions-Lücke**, in der Anbieter jenen schmalen Ausschnitt des Primitiventensors finanzieren, der bereits einen Kundenstamm besitzt (heute dichte Matrixmultiplikation für Deep Learning), während thermodynamisch überlegene Primitive ungebaut bleiben. Zwei offene Messinstrumente vermessen den Zyklus, ohne als ausschließende Mauern zu wirken: [Die Sprachkonstellation](/constellation/) (`411` normalisierte Grammatiken über `12,117` katalogisierte Sprachen hinweg, die Kernkonstruktmengen über eine Häufigkeitsschwellenfunktion $N_{\text{core}}(\theta, \gamma, \mathcal{S})$ auf einem geprüften Kern aus $N = 64$ orthogonalen Generatoren ableitet) und [Der Periodische Stack](https://compute.openie.dev/stack) (`265` irreduzible Rechenprimitive über `34` algebraische Familien hinweg, von denen `33` Zellen über ausgeliefertes dediziertes Silizium verfügen und `232` offene Hardwarelücken bleiben). Ausdruckskraft, Landauer-normierte Wirksamkeit und Redundanz fungieren als Diagnoseinstrumente statt als Zulassungstore. Die Vollständigkeit der Primitive in berechenbarer Hardware bildet einen strukturellen Burggraben: Wer die `232` Lücken schließt, gewinnt nachgelagerte Berechnungen in Joule bis zum Abschluss. Sechs vorab registrierte Falsifikatoren (`TBS-F1` bis `TBS-F6`) und vier offene theoretische Fragen begrenzen jede Behauptung.

**Mit einfachen Worten**

1. Unsere erste Dreikörper-Arbeit zeigte, *wo* große Computerpannen beginnen: bei den unausgesprochenen Vermutungen zwischen Teams und Schichten. Diese Fortsetzung legt dar, *was gebaut werden muss*, um die Schleife zu reparieren.
2. Computerchips sind keine neutrale Hintergrundtechnik. Chiphersteller bauen das, was sich bereits in großen Stückzahlen verkauft (derzeit Matrixrechnung für neuronale Netze), und lassen `232` von `265` elementaren Rechenbausteinen ohne eigene Hardware zurück. Was in Silizium gegossen wird, begrenzt anschließend, was Software und Forschung als Nächstes ausprobieren.
3. Indem wir Sprachen mit der Konstellation vermessen, fehlende Chipoperationen mit dem Periodischen Stack kartieren, jede Übergabe maschinell prüfen und Arbeit in Joule sowie Landauer-Einheiten bepreisen, zieht sich jede Runde der Schleife enger zusammen, und wer Hardware für die fehlenden Bausteine baut, gewinnt bei Energie und Geschwindigkeit.

<div id="1-from-diagnosis-to-prescription" class="anchor-alias" aria-hidden="true"></div>

## 1. Von der Diagnose zur Vorschrift

Die Vorgängerstudie [1] erstellte eine strukturelle Diagnose: Wenn intern kohärente Beteiligte (Theoretiker, Entwickler und Nutzer) Spezifikationen, Binärdateien und Betriebsrückmeldungen über ungeprüfte Grenzen hinweg austauschen, pflanzen sich kleine Abweichungen bei Einheiten, Zahlenbereichen oder Befehlsverträgen nach oben durch jede konsumierende Schicht fort (Mars Climate Orbiter [2]; Ariane-5-Flug 501 [3]; Hyrums Beobachtung [4]; durchlässige Abstraktionen [5]; Lücken zwischen Anforderungen und Domäne [6]). Gestützt auf organisatorische Spiegelung [7], Entwurfsregeln zur Informationskapselung [8] und Lagranges mitrotierende Dreikörper-Gleichgewichte [9, 10] zeigte jene Arbeit, dass die Prüfung jedes Grenzprädikats Korrekturen auf genau die Ebene beschränkt, auf der sie vorgenommen werden ([`/papers/three-body/`](/papers/three-body/), Propositionen 1 bis 5).

Eine Diagnose allein sagt einer Ingenieurgruppe jedoch noch nicht, was sie bauen soll, wenn sich das zugrunde liegende Rechensubstrat selbst bewegt. Betrachtet man Computing als drei gestapelte Schichten, fehlt die Rückkante, die den Kreis schließt. In der Praxis arbeitet Computing als **gerichteter Zyklus**:

$$\text{Theory proposes} \;\longrightarrow\; \text{Language encodes} \;\longrightarrow\; \text{Hardware constrains-and-selects} \;\longrightarrow\; \text{Revised theory.}$$

Hardware ist kein starrer Boden, der passiv unterhalb der Software wartet. Sowohl durch physikalische Grenzen als auch durch kommerzielle Kapitalallokation wählt Silizium aus, welche Abstraktionen günstig laufen und welche verkümmern, ein Mechanismus, den Hooker die *Hardware-Lotterie* (*hardware lottery*) nannte [11]. Diese Selektionen wirken unmittelbar darauf zurück, was Theoretiker als Nächstes vorschlagen. Behält man das Bild der Lagrange-Positionsregelung aus [1] bei, gehört dynamische Stabilität zu den Beziehungen aller drei Körper innerhalb eines gemeinsamen, fortlaufend geprüften Bezugsrahmens. Die über [Abschnitt 2](#2-the-three-bodies-redefined), [Abschnitt 3](#3-the-directed-cycle-and-the-ratchet), [Abschnitt 4](#4-three-failure-modes-one-per-interface), [Abschnitt 5](#5-the-constellation-as-the-map), [Abschnitt 6](#6-expressiveness-efficacy-and-redundancy-as-measuring-tools), [Abschnitt 7](#7-hardware-as-an-agent-constrains-and-selects), [Abschnitt 8](#8-closing-all-three-gaps-completeness-as-a-moat), [Abschnitt 9](#9-conclusion) und [Abschnitt 10](#10-open-questions-and-falsifiers) entwickelte Vorschrift schließt alle drei Kanten dieses Zyklus, einschließlich der Marktselektions-Kante zwischen Silizium und Mathematik.

![Diagramm des Computing als gerichteter Zyklus über Menschen, Software (Sprachen als codierte Theorie) und Hardware (Fabric, die beschränkt und selektiert), mit Darstellung der Intent-Sprache-Lücke, der Sprache-Fabric-Lücke, der Marktselektions-Lücke und der zentralen Sperrklinke zur Positionsregelung, angetrieben durch die Sprachkonstellation, den Periodischen Stack und provenienzetikettierte Joule-Belege.](/figures/three-body-solution/directed-cycle-ratchet.svg)

*Abbildung 1. Die Dreikörperlösung als gerichteter Zyklus und Sperrklinke zur Positionsregelung. Menschen schlagen Absicht und formale Modelle vor; Software codiert Theorie als strukturierte Sprachprojektionen; Hardware beschränkt physikalisch und selektiert kommerziell und gibt überlebende Läufe sowie Ablehnungen fehlender Zellen zurück, um die Theorie zu revidieren. Gestrichelte rote Kästen benennen die drei Schnittstellen-Fehlermodi; der mittlere Rahmen benennt die Messinstrumente.*

<div id="2-the-three-bodies-redefined" class="anchor-alias" aria-hidden="true"></div>

## 2. Die drei Körper, neu definiert

Um von der organisatorischen Fehleranalyse zu baubaren Instrumenten zu gelangen, definieren wir die drei Körper anhand der konkreten Artefakte neu, die Berechnungen tragen: **Menschen**, **Software** (Sprachen als codierte Theorie) und **Hardware** (Rechen-Fabric, die beschränkt und selektiert). Die Rückabbildung auf die rollenbasierten Körper der Vorgängerarbeit (*Theoretiker*, *Entwickler*, *Nutzer* [1]) ist genau dort aufschlussreich, wo sie **nicht eins-zu-eins** verläuft:

| Neu definierter Körper in dieser Vorschrift | Zentrales Artefakt &amp; Wirkmacht | Bezug zu *Theoretiker / Entwickler / Nutzer* [1] | Wo die Abbildung nicht eins-zu-eins ist |
|---|---|---|---|
| **1. Menschen** | Menschliche und agentische Prinzipale mit Domänenabsicht, mathematischen Modellen, Sicherheitshüllen und Aufgabenzielen | Umspannt *Theoretiker* (Urheber von Modellen) und *Nutzer* (Urheber von Aufgaben und Beobachter des Feldbetriebs) | Eine Person oder ein autonomer Agent wechselt im Minutentakt zwischen der Spezifikation eines Modells und der Nutzung seiner Ausgabe; die Absicht lebt hier vor jeder formalen Codierung |
| **2. Software (Sprachen als codierte Theorie)** | Formale Grammatiken, Typ- und Effektkalküle, kanonische Zwischenformen und absenkende Compiler | Codiert die Mathematik der *Theoretiker* in ausführbare Notation, gebaut und gepflegt von Software-*Entwicklern* | Eine Programmiersprache ist weder reine menschliche Prosa noch bloßes Silizium; sie ist eingefrorene Theorie, die als Kommunikationskanal [12] von hoch-entropischer Absicht zu deterministischen Zustandsübergängen wirkt |
| **3. Hardware (beschränkende &amp; selektierende Fabric)** | Transistoren, Takte, Speicherhierarchien, spezialisierte Datenpfade und Produkt-Roadmaps der Hersteller | Gebaut von Silizium-*Entwicklern*, betrieben unter physikalischen Hüllen durch *Nutzer* und prägend für die Agenda der *Theoretiker* [11] | Die Vorgängerarbeit behandelte Hardware knapp als „eine Menge explizit zu machender Schnittstellen“. Hier ist Hardware ein vollwertiger dritter Körper, dessen thermodynamische Untergrenze und Herstellerselektion die beiden anderen aktiv filtern |

Jede gerichtete Kante in [Abbildung 1](#1-from-diagnosis-to-prescription) bildet eine operative Schnittstelle:

1. **Intent $\to$ Sprache (`Menschen` $\to$ `Software`):** Domänenanforderungen, physikalische Einheiten und Invarianten werden in eine codierbare Grammatik und einen semantischen Kern projiziert.
2. **Sprache $\to$ Fabric (`Software` $\to$ `Hardware`):** Strukturierte Terme werden über einen Befehlssatz-, Speicherordnungs- oder konfigurierbaren Logikvertrag auf physische Schalter abgesenkt.
3. **Fabric $\to$ Theorie (`Hardware` $\to$ `Menschen`):** Was Silizium kostengünstig ausführt, und ebenso das, dessen Implementierung es verweigert oder unbezahlbar macht, kehrt als empirisches Kostensignal zu menschlichen und maschinellen Theoretikern zurück und formt um, welche Algorithmen als tragfähig gelten [11].

<div id="3-the-directed-cycle-and-the-ratchet" class="anchor-alias" aria-hidden="true"></div>

## 3. Der gerichtete Zyklus und die Sperrklinke

Sei $s_k = (\mathcal{A}_k, \mathcal{G}_k, \mathcal{C}_k)$ der Zustand eines Computing-Ökosystems im Zyklusdurchlauf $k$, wobei $\mathcal{A}_k$ die Menge der Schnittstellenannahmen über die drei Kanten bezeichnet, $\mathcal{G}_k \subseteq \{1, \dots, 265\}$ die Teilmenge irreduzibler Rechenprimitive in verifizierter Hardware oder Nachschlage-Fabric in konstanter Zeit ist und $\mathcal{C}_k$ den inhaltsadressierten Katalog verifizierter Softwaremoleküle mit provenienzetikettierten Energiebelegen darstellt.

Beim Übergang $k \to k+1$ schlägt die Theorie Kandidatenabstraktionen vor, die Sprache codiert sie in strukturierte Terme und die Hardware wendet einen zusammengesetzten Überlebensfilter an:

$$\Phi_{\text{hw}} = \Phi_{\text{phys}} \cap \Phi_{\text{mkt}},$$

wobei $\Phi_{\text{phys}}$ physikalische Erhaltungssätze, Timing-Abschluss und Landauers Löschschranke ($E_L = k_B T \ln 2$ pro irreversibel gelöschtem Bit bei Temperatur $T$ [13, 14]) erzwingt, während $\Phi_{\text{mkt}}$ widerspiegelt, welche Datenpfade Hersteller tatsächlich fertigen und ausliefern. Uninstrumentiert verwirft $\Phi_{\text{mkt}}$ stillschweigend mathematisch gültige, energiearme Entwürfe allein deshalb, weil etablierte Hardware deren Primitive nicht nativ unterstützt.

Sind hingegen alle drei Schnittstellen instrumentiert, wirkt jeder Durchlauf als **monotone Sperrklinke zur Positionsregelung** $\mathcal{R}(s_k) = s_{k+1}$, analog zu den regressionsfreien Quorum-Sperrklinken aus [`/papers/communication-avalanche/`](/papers/communication-avalanche/) [15].

**Definition 1 (eine Drehung der Sperrklinke).** Ein Zyklusübergang $s_k \to s_{k+1}$ bildet auf einem festen Aufgaben-Benchmark $\mathcal{T}$ genau dann eine anziehende Drehung der Sperrklinke, wenn alle drei messbaren Bedingungen gleichzeitig gelten:

1. **Weniger ungeprüfte Annahmen:** Der Anteil ungeprüfter Schnittstellenprädikate $u(s_k) = |\mathcal{A}_k^{\text{unexamined}}| / |\mathcal{A}_k|$ sinkt ($u(s_{k+1}) \le u(s_k)$), während zuvor verifizierte kanonische Moleküle und Mutanten-Eliminierungszertifikate niemals zurückfallen ($\mathcal{C}_k^{\text{verified}} \subseteq \mathcal{C}_{k+1}^{\text{verified}}$).
2. **Größere Primitivenvollständigkeit:** Die belegten und verifizierten Primitivenzellen im Substratinventar schrumpfen nicht ($|\mathcal{G}_{k+1}| \ge |\mathcal{G}_k|$), wobei neu geschlossene Lückenzellen explizit registriert werden.
3. **Weniger Joule bis zum Abschluss:** Auf Aufgaben $t \in \mathcal{T}$ bei gleicher Korrektheit und identischer Telemetrieklasse (`measured_j` nur mit `measured_j` auf derselben Schiene verglichen; `reported_j` nur mit `reported_j`) gilt für die Energie bis zum Abschluss $J_{k+1}(t) \le J_k(t)$, mit strikter Ungleichung auf mindestens einer Aufgabe oder Schnittstelle.

**Annäherung an die Turing-Vollständigkeit aus totalen Schrittformen.** Eine subtile theoretische Spannung entsteht, wenn wir formulieren, dass sich die Sperrklinke *in Richtung Turing-Vollständigkeit* anzieht: In der Reality Code Engine ([`/papers/rce/`](/papers/rce/) [16]) verlangt eine kanonische `Form` $P = (S, E, \delta, D, \lambda)$ totale, terminierende Einzelschrittübergänge $\delta : S \times E \to S$ und fügt bewusst keinerlei ungeschützte Divergenz hinzu, damit Äquivalenz- und Grenzprädikate entscheidbar bleiben. In dieser Arbeit bedeutet „schrittweises Anziehen in Richtung Turing-Vollständigkeit“, **die treibstoffindizierte Familie totaler, per Replay verifizierter Schrittübergänge und Hardwareprimitive monoton zu erweitern** (explizite `C2`-Takt-/Treibstoffvarianten über beliebige beschränkte Horizonte $B \in \mathbb{N}$), sodass Ausdrucks- und Substratlücken geschlossen werden und jede berechenbare Spur mit endlichem physikalischem Budget $J_{\max} < \infty$ realisierbar ist, ohne unverifizierte Nichtterminierung innerhalb eines Einzelschritts wieder einzuführen. Wie treibstoffindizierte Totalität und unbeschränkte Turing-Universalität im Grenzfall unendlichen Budgets zusammenhängen, bleibt eine explizite offene Frage in [Abschnitt 10](#10-open-questions-and-falsifiers).

<div id="4-three-failure-modes-one-per-interface" class="anchor-alias" aria-hidden="true"></div>

## 4. Drei Fehlermodi, einer pro Schnittstelle

Gekoppelte offene Parameter (wechselnde Umgebungen, sich wandelnde Arbeitslasten, wandernde Hardwareziele) und geschlossene Parameter (eingefrorene Binärverträge, fest verdrahtete Einheitenkonventionen, starre Siliziummasken) machen die Dreikörperschleife spröde. Das Streben nach künstlicher allgemeiner Intelligenz (AGI), operational breit über vielfältige Umgebungen und Fähigkeitsstufen hinweg definiert [17, 18], verlangt Allgemeinheit über alle drei Körper gleichzeitig und garantiert damit die Kollision mit jeder ungeprüften Diskrepanz ([`/papers/three-body/`](/papers/three-body/), Proposition 4 [1]). Formuliert man jede aufgedeckte Diskrepanz als maschinell ausgewertetes Prädikat, treten drei klar getrennte Fehlermodi hervor, je einer pro Kante von [Abbildung 1](#1-from-diagnosis-to-prescription):

<div id="41-intent-language-gap-people--software" class="anchor-alias" aria-hidden="true"></div>

### 4.1 Intent-Sprache-Lücke (Menschen $\leftrightarrow$ Software)

Die **Intent-Sprache-Lücke** umfasst unausgesprochene Annahmen zwischen dem, was ein menschlicher oder agentischer Prinzipal in der physikalischen oder mathematischen Domäne gemeint hat, und dem, was die gewählte Programmiersprache explizit darstellt und prüft. Sie vereint die Fehler von Theoretiker zu Entwickler sowie von Nutzer zu Theoretiker aus der Vorgängerarbeit: weggelassene physikalische Einheiten (`lbf·s` gegenüber `N·s` beim Mars Climate Orbiter [2]), unausgesprochene Umgebungsinvarianten [6] und **in Bibliotheken verborgene Semantik**. Die empirische Auswertung über `240` Programmiersprachengrammatiken und Nutzungskorpora aus `37` Sprachen ([Abschnitt 5](#5-the-constellation-as-the-map)) zeigt, dass Nebenläufigkeit und Verifikation `< 0.5%` der strukturellen Syntaxknoten einnehmen (`0.06%-0.10%` beziehungsweise `0.14%-0.50%`), weil gängige Sprachen sie in untypisierten Bibliotheksaufrufen (`spawn`, `lock`, `assert`) vergraben. Die Oberflächenanalyse erkennt lediglich einen gewöhnlichen Funktionsaufruf, während die Nebenläufigkeits- oder Sicherheitsverpflichtung unausgesprochen die Grenze passiert.

<div id="42-language-fabric-gap-software--hardware" class="anchor-alias" aria-hidden="true"></div>

### 4.2 Sprache-Fabric-Lücke (Software $\leftrightarrow$ Hardware)

Die **Sprache-Fabric-Lücke** umfasst unausgesprochene Annahmen zwischen dem abstrakten Ausführungsvertrag einer Sprache und dem, was Zielcompiler und Silizium-Fabric tatsächlich ausführen. Dazu zählen stillschweigender Ganzzahlüberlauf über Flugbahnhüllen hinweg (Ariane 5 [3]), Revisionen von Befehlssatzverträgen und das Auslaufen von Übersetzungsschichten (RISC-V-Erweiterungsprofile [19]; Lebenszyklen binärer Übersetzung [1]), nicht-assoziative Gleitkommareduktionen über Thread-Ablaufpläne hinweg sowie **nicht-homomorphe Projektionsdrift**. Werden kanonische mehrschichtige Softwaremoleküle in gewachsenen Oberflächencode projiziert und anschließend durch heuristische Schlüsselwort-Matcher statt durch strukturerhaltende Port-und-Effekt-Tabellen zurückgehoben, tauchen scheinhafte Fähigkeitsbits auf und deklarierte Invarianten gehen verloren (`0 / 24` exakte Footprint-Rundreisen unter naiven Konkatenationssonden vor dem homomorphen Tree-sitter-Lifting). Das Schließen dieser Kante erfordert sowohl kompositionelle Port-und-Effekt-Typisierung als auch autoritative Verifikation der ISA-Absenkung, wie sie für `10,807` verifizierte Cranelift-AArch64-Pfade in *Arrival* demonstriert wurde [20].

<div id="43-market-selection-gap-hardware--mathematics" class="anchor-alias" aria-hidden="true"></div>

### 4.3 Marktselektions-Lücke (Hardware $\leftrightarrow$ Mathematik)

Die **Marktselektions-Lücke** liegt auf der Rückkante von der Hardware zur mathematischen Theorie, ein dritter Fehlermodus, den die Vorgängerarbeit noch nicht benannte. Siliziumanbieter tasten den Tensor mathematischer Primitive nicht gleichmäßig ab; sie weisen Maskenbudgets, Gehäuseaufbau und Compiler-Teams jenem schmalen Streifen zu, der bereits massenhafte kommerzielle Nachfrage auf sich zieht. Heute ist dieser Streifen die dichte Matrixmultiplikation niedriger Präzision (`GEMM`) für autoregressive neuronale Arbeitslasten.

Die übrigen `232` Primitivenzellen des `265` Operationen umfassenden Periodischen Stacks (reversible Permutationen, exakte Kulisch-Superakkumulatoren, inhaltsadressierte `LUT6`-Routingbänke, Verbands- und Poset-Joins, beschränkte Fähigkeits-Tags sowie deterministische Datenflussbarrieren) bleiben in Standard-Silizium ungebaut, selbst dort, wo ihre thermodynamische Untergrenze nahe an null Bit-Löschungen heranreicht. Forschende testen neue Theorien anschließend auf `GEMM`-optimierten GPUs, beobachten geringe Wanduhr-Geschwindigkeit bei nicht beschleunigten strukturellen Algorithmen und schließen irrtümlich, stochastische dichte Matrixmodelle seien exakten symbolischen oder tabellenbasierten Formulierungen mathematisch überlegen [11]. Marktpopularität tarnt sich so als fundamentale rechnerische Optimalität.

<div id="5-the-constellation-as-the-map" class="anchor-alias" aria-hidden="true"></div>

## 5. Die Konstellation als Karte

Den Pfad von `menschlicher Absicht → codierbarer Sprache → berechenbarer Fabric` zu kartieren erfordert eine empirische Kartografie anstelle anekdotischer Sprachfürsprache. [Die Sprachkonstellation](/constellation/) liefert diese Karte über fünf explizite Komponenten: einen Katalog aus `12,117` Sprachen, normalisierte Tree-sitter- und Compiler-Orakel-(`HLDS`)-Grammatikmessungen, analytische Linsen, eine dreiachsige semantische Mannigfaltigkeit und deterministische Replay-Belege, gekapselt hinter hexagonalen Ports und geprüften Adaptern [21].

<div id="51-core-vocabulary-as-a-derivation-function-not-a-dogma" class="anchor-alias" aria-hidden="true"></div>

### 5.1 Kernvokabular als Ableitungsfunktion, nicht als Dogma

Ein zentraler methodischer Befund unserer grammatikübergreifenden Kompressionsstudie (`411` eindeutige, deduplizierte Grammatiken, die anfänglich `263` von `270` benannten OpenIE-Einträgen mit `n = 240` allgemeinen Programmiersprachen abdeckten, woraufhin `ucb-arrive v1.9.0 @ ee516a5` sämtliche `7` fehlenden Konstellationsnamen, nämlich `Austral`, `Ezhil`, `Nadeshiko`, `Alusus`, `PARI/GP`, `FORM` und `Cadabra`, in einem reinen Append-Only-`prev_cid`-Ankunftsbuch auf `270 / 270` schloss und `ucb-threebody v2.0.0 @ 26f9f2a` die `#![no_std]`-vermessenen Grammatiken auf **`350` über `24` `#![no_std]`- und `#![forbid(unsafe_code)]`-Crates mit `0` `SemanticGenerator`-Residuen** in [`/data/threebody-v2-0-conformance.json`](/data/threebody-v2-0-conformance.json) und [`/data/ucb-v2-0-manifest.json`](/data/ucb-v2-0-manifest.json) ausbaute) lautet, dass **das Oberflächenvokabular bei Vollabdeckung divergiert, während Kerne über Häufigkeitsschwellen sättigen**:

$$N_{\text{core}}(\theta, \gamma, \mathcal{S}) = \bigl|\{\, c \;:\; \text{df}_{\mathcal{S}}(c) \ge \theta \,\}\bigr|, \qquad N_{\text{cover}}(t, \gamma, n) \approx K_\gamma \cdot n^\beta \quad (\beta \approx 0.79\text{--}0.87).$$

Hierbei ist $\mathcal{S}$ die Grammatikstichprobe, $\gamma \in \{\text{G0}, \text{G1}, \text{GF}, \text{G2}, \text{G3}\}$ die Normalisierungsgranularität und $\text{df}_{\mathcal{S}}(c)$ die Dokumenthäufigkeit (Anteil der Grammatiken, die Konstrukt $c$ deklarieren):

| Granularität $\gamma$ | Volle Vereinigung $V$ (`n = 240` PLs) | Sublinearer Exponent $\beta$ | $\text{df} \ge 50\%$ | $\text{df} \ge 25\%$ (`20`-Ziehungs-Stabilität) | $\text{df} \ge 10\%$ | `95%` mittlere Abdeckung | Zweiteiliges MDL-Knie |
|---|---|---|---|---|---|---|---|
| `G0` rohe Knotentypen | `14,815` | `0.81` | `3` | `23` | `102` | `10,534` | `1,599` |
| `G1` kanonische Namen | `11,506` | `0.79` | `18` | `45 ± 1` | `123` | `7,692` | `939` |
| `GF` Feldrollensignaturen | `5,262` | `0.80` | `19` | `44 ± 1` | `70` | `3,433` | `432` |
| `G2` Konzepte + offenes Residuum | `3,731` | `0.80` | `24` | `36 ± 0` | `48` | `2,048` | `282` |
| `G3` semantische Schichten | `9` | `0.00` | `7` | `9` | `9` | `9` | `9` |

Zwischen `65%` und `78%` aller rohen oder kanonisierten Oberflächenkonstrukte treten in nur einer einzigen Grammatik auf. Eine ungruppierte Oberflächenabdeckung von `100%` zu verlangen schafft ein bewegliches Ziel, das mit jeder neu eintreffenden Grammatik wie $n^\beta$ anwächst, wohingegen $N_{\text{core}}(\theta, \gamma, \mathcal{S})$ bereits ab $n \approx 25$ abflacht. Unter dieser Ableitungsfunktion ist **`131` kein Axiom**: Es ist der empirische Funktionswert von $N_{\text{core}}$ bei $\theta \approx 8.8\%$ auf deklarierten `G1`-Namen (`21` von `240` Grammatiken) und deckt sich zugleich mit `99%` gepoolter Konzeptnutzungsabdeckung ($N_{99} = 120\text{--}137$ auf `G2`) über `37` Sprachen hinweg, geparst auf *Rosetta Code* (`RosettaCodeData @ 1d475861` [22]) und `60` fixierten Open-Source-Repositories, wobei eine einzelne Sprache im Median `90%` ihrer AST-Knoten für lediglich `25-26` Konstrukte aufwendet (`28-29` gepoolte Konzepte) und die deklarierten Top-`131` nur `63-66` Namen mit den genutzten Top-`131` teilen. [Studie #35 (`/papers/ideal-language-derivation/`)](/papers/ideal-language-derivation/) macht diese Schichtung explizit, indem sie die `131` Oberflächennamen aus `census v1` (strikt als nachgelagerte Oberflächen-Abbildungstabelle beibehalten) von den `64` `N64`-`BondWord(u32)`-Compilergeneratoren und dem bodenindizierten abgeleiteten Kern **`candidate L*_φ`** (`count open`) trennt.

<div id="52-the-64-atom-nucleus-port-and-effect-bonding-and-honest-residuals" class="anchor-alias" aria-hidden="true"></div>

### 5.2 Der 64-Atome-Kern, Port-und-Effekt-Bindung und ehrliche Residuen

Unterhalb der Oberflächensyntax liegt die **Universal Coding Basis (`UCB v2.0.0 @ 26f9f2a` / `N64`)** ([`/papers/universal-coding-basis/`](/papers/universal-coding-basis/) [23]): `64` orthogonale semantische Generatoren, gegliedert über `8` Schichten der Informatik (`Value`, `Control`, `State`, `Relational`, `Concurrency`, `Capability`, `Interface`, `Verification`) und aufgespannt durch `24` kanonische Softwaremoleküle (`0` tote Atome) über **`24` `#![no_std]`- und `#![forbid(unsafe_code)]`-Crates** (`ucb-dreaming v1.7.0 @ d1e96a2`, `v1.8.0 @ 37af56b`, `ucb-arrive v1.9.0 @ ee516a5` und `ucb-threebody v2.0.0 @ 26f9f2a`) sowie **`350` vermessene Grammatiken**. Sowohl der `131`-Konstrukte-Oberflächenkern (`census v1`) als auch der semantische `64`-Atome-Kern werden hier strikt als **geprüfte Arbeitshypothesen** (`TBS-F4`) geführt, niemals als unantastbare Naturkonstanten.

Zwei strukturelle Sicherungen halten diese Karte ehrlich:

1. **Antwort auf die Relativität semantischer Ontologie (Turner &amp; Eden).** Turner und Eden [24, 25] zeigen, dass sich die Ontologie einer Programmiersprache verschiebt, je nachdem, ob man eine mengentheoretische denotationelle Semantik oder eine konstruktive typtheoretische Semantik zugrunde legt. Der `N64`-Kern löst diese Mehrdeutigkeit auf, indem er jedes Atom $a \in \{0, \dots, 63\}$ über ein konkretes operationelles `32`-Bit-**Schnittstellenwort** $\iota(a) = \langle \sigma, \text{in}, \text{out}, \text{rd}, \text{wr}, \text{ext}\rangle$ (`BondWord(u32)`, das alle `64` Wörter in `256 B` über `11` Sorten `Unit..Any` packt) auf Kleinschritt-Zustandsübergängen [26] sowie vier kompositionelle Bindungen typisiert (Sequenz `;`, Bernstein-disjunkte Parallelität $\otimes$ [27], verschmolzener Einzelbesitzer-Träger $\&$ und Verifikationszeuge $\langle g \rangle$), entscheidbar in $O(|\text{term}|)$ Maskenoperationen ohne kombinatorische Aufzählung, gestützt durch `4` axiomfreie Module in Lean `4.36.0` (`Bond`, `BondCert`, `Arrive`, `Necessity`), `144 / 144` (`100.0% >= 95%`, Clopper-Pearson `0.0206`) eliminierte `BOND-F3`-Bindungsmutanten und `144 / 144` `Landed(m, L)`-Rundreise-Akzeptanzbelege über `6` Sprachen hinweg (`BOND-F5`, [`/data/bonding-arrive-v1-9-conformance.json`](/data/bonding-arrive-v1-9-conformance.json)).
2. **Messung ohne Zulassungsmauern.** Die Konstellation **misst; sie weist eintreffende Sprachen niemals ab und zensiert sie nicht**. In der Append-Only-Ankunftspipeline (`ucb-arrive v1.9.0 @ ee516a5`) wandert jeder Grammatikknotentyp, der nicht durch die invertierbare Konstrukt-zu-Term-Tabelle abgebildet wird, in eine **explizite, veröffentlichte Residualmenge**, statt stillschweigend in einen Sammelbehälter gefaltet zu werden, der eine tautologische `100%`-Abdeckung vortäuscht. Vollständigkeit heißt, dass nichts Wesentliches stillschweigend verworfen wurde.

<div id="6-expressiveness-efficacy-and-redundancy-as-measuring-tools" class="anchor-alias" aria-hidden="true"></div>

## 6. Ausdruckskraft, Wirksamkeit und Redundanz als Messinstrumente

Statt Sprachvergleiche als Stammesdebatten oder Ausschlusstore zu behandeln, definiert die Dreikörperlösung drei quantitative Koordinaten über Sprache $L$, Aufgabe $t$ und Rechen-Fabric $f$:

<div id="61-expressiveness-elf-capped-by-shipped-silicon" class="anchor-alias" aria-hidden="true"></div>

### 6.1 Ausdruckskraft $E(L, f)$: gedeckelt durch ausgeliefertes Silizium

Auf Sprachebene misst die schichtbalancierte Ausdruckskraft $E(L) \in [0, 1]$ die mittlere Abdeckung deklarierter ($D_L$) und aktiv genutzter ($U_L$, Knotenanteil $\ge 10^{-4}$) Konzepte über die sieben nicht-lexikalischen semantischen Schichten (`control`, `state`, `data`, `concurrency`, `capability`, `interface`, `verification`):

$$E(L) = \frac{1}{7} \sum_{s=1}^{7} \frac{|(D_L \cup U_L) \cap K_s|}{|K_s|}.$$

Entscheidend ist, dass die **realisierte Systemausdruckskraft** eine gemeinsame Funktion von Sprache und Fabric bildet:

$$E(L, f) = \frac{1}{7} \sum_{s=1}^{7} \frac{|(D_L \cup U_L) \cap \text{Native}(f) \cap K_s|}{|K_s|},$$

wobei $\text{Native}(f)$ die Teilmenge jener Primitive bezeichnet, die von Fabric $f$ unmittelbar ohne Software-Emulationsfallen unterstützt werden. Die Marktselektion der Hersteller ([Abschnitt 4.3](#43-market-selection-gap-hardware--mathematics)) verkleinert $\text{Native}(f)$: Selbst wenn eine Sprache exakte Intervallakkumulatoren, fähigkeitsetikettierte Zeiger oder feingranulare deterministische Barrieren sauber ausdrückt, bleibt die realisierte Ausdruckskraft $E(L, f)$ durch das gedeckelt, was Siliziumanbieter tatsächlich ausgeliefert haben, und nicht allein durch das, was die Physik zulässt.

<div id="62-efficacy-flf-landauer-multiples-per-unit-of-meaning" class="anchor-alias" aria-hidden="true"></div>

### 6.2 Wirksamkeit $F(L, f)$: Landauer-Vielfache pro Bedeutungseinheit

Um Proposition 5 aus [1] (*Korrektheit ist die Vorbedingung; Joule ordnen bestandene Kandidaten*) auf Sprachen auszudehnen, braucht es einen Nenner, der nicht bei jeder Strukturverkleinerung der CMOS-Lithografie veraltet. Im Anschluss an Landauer [13] und die experimentelle Bestätigung durch Bérut et al. [14] (neben jüngsten rückgekoppelten Nichtgleichgewichtsbädern [28] und Löschgrenzen in Silizium-DRAM-Zellen [29]) drücken wir Energie in dimensionslosen **Landauer-Vielfachen** bei Badtemperatur $T$ aus:

$$\Lambda(L, t, f) = \frac{E_{\text{meas}}(L, t, f)}{k_B T \ln 2}, \qquad E_L(300\text{ K}) = 2.870979 \times 10^{-21}\text{ J/bit},$$

normiert pro nicht-fungibler **Bedeutungseinheit** $M(t)$ (der kanonischen Konstruktanzahl oder geforderten Ausgabeinformation $I(t)$ der Aufgabenspezifikation $t$). Die Zerlegung $\Lambda(L, t, f) = N_{\text{ops}}(L, t) \cdot \sigma_f$ trennt die Sprach- und Toolchain-Arbeit $N_{\text{ops}}$ vom Substratfaktor $\sigma_f = J_{\text{op}}(f) / E_L$. Die relative Wirksamkeit gegenüber einer C-Basislinie auf gemeinsamem Substrat $f$ beträgt $F(L, f) = 1 / \rho(L, f)$ mit $\rho(L, f) = \Lambda(L, f) / \Lambda(\text{C}, f)$.

Wendet man die explizite redaktionelle Linse $E(L) \ge 0.50 \land \rho(L, f) \le 4.0$ ($F \ge 0.25$) auf die `40`-Sprachen-Kohorte des Computer Language Benchmarks Game (`CLBG`) von Pereira et al. [30] (`Haswell i5-4460`, `RAPL` CPU + DRAM) an, zeigen sich sowohl eine scharfe Trennung als auch eine Aggregationssensitivität, die transparent benannt werden muss:

- **Suiten-Gesamttabelle (arithmetische Energiesumme nach `Pereira 2021`, Tabelle 4, `selected21`):** Wählt **`21` Sprachen** aus, nämlich `14` direkt vermessene (`C` $\rho = 1.00$ bei $2.02 \times 10^{22}$ $E_L$/Aufgabe, `Rust` $1.03$, `C++` $1.34$, `Ada` $1.70$, `Java` $1.98$, `Pascal` $2.14$, `Common Lisp` $2.27$, `OCaml` $2.40$, `Fortran` $2.52$, `Swift` $2.79$, `Haskell` $3.10$, `C#` $3.14$, `Go` $3.23$, `Dart` $3.83$) zuzüglich `7` vorläufiger, als `needs_measurement` gekennzeichneter Aufnahmen (`D`, `Nim`, `Scala`, `Kotlin`, `Zig`, `Clojure`, `Julia`), während `F#` ($4.13$), `JavaScript` ($4.45$), `Racket` ($7.91$), `TypeScript` ($21.50$), `PHP` ($29.30$), `Erlang` ($42.23$), `Ruby` ($69.91$), `Python` ($75.88$) und `Perl` ($79.58$) zurückgestuft werden.
- **Sensitivität des geometrischen Mittels auf Rohprotokollen (`selected23` in `ucb-threebody`, [`/data/landauer-v3-40.jsonl`](/data/landauer-v3-40.jsonl)) [31]:** Berechnet man geometrische Mittelwerte nach Fleming-Wallace über die rohen aufgabenbezogenen `RAPL`-Protokolle aus `greensoftwarelab/Energy-Languages @ 1356528` neu (`6-10` Aufgaben unter Ausschluss von Zählerüberläufen, damit kein einzelner schwerer Benchmark dominiert), werden **`23` Sprachen** (`selected23`) ausgewählt: `F#` ($4.13 \to 2.67$), `JavaScript` ($4.45 \to 3.26$) und `TypeScript` ($21.50 \to 3.74$ über `6` Aufgaben) fallen unter $\rho = 4.0$, während `Dart` auf $4.48$ steigt und `Haskell`, `JavaScript`, `TypeScript` sowie `Dart` genau auf der Leave-one-task-out-Grenze liegen.
- **Laufzeit- und Toolchain-Vorbehalt:** Wie van Kempen et al. [32] in kontrollierten Nachanalysen zeigen, folgen energetische Unterschiede zwischen Sprachen weitgehend der Laufzeitumgebung, dem Speicherverkehr und Implementierungsentscheidungen statt isolierten Syntaxetiketten; imputierte Nachbarsprachen dürfen niemals mit direkten `RAPL`- oder Gleichstrom-Shunt-Messungen vermischt werden.

<div id="63-redundancy-rl-shannon-and-kolmogorov-proxies" class="anchor-alias" aria-hidden="true"></div>

### 6.3 Redundanz $R(L)$: Shannon- und Kolmogorov-Proxys

Die dritte Koordinate misst Oberflächenvielfalt, die syntaktischen Zucker [33, 34] statt semantischer Unterscheidungskraft hinzufügt:

1. **Gemessene strukturelle Shannon-Redundanz [12]:** Über die vermessenen Grammatiken der Konstellation mit $C(L)$ belegten Konstrukten und Konstruktnutzungsentropie $H(L) = -\sum_c p_c \log_2 p_c$ ist die Oberflächenredundanz definiert als $R_{\text{Shannon}}(L) = 1 - H(L) / \log_2 C(L)$.
2. **Vorgeschlagene algorithmische Redundanz nach Art von Kolmogorov:** Da die Shannon-Entropie über AST-Knotenetiketten nicht erkennen kann, ob zehn verschiedene Schleifenschlüsselwörter zu ein und demselben Zustandsautomaten kompilieren, schlagen wir ein algorithmisches Gegenstück $R_K(L; P) = 1 - K(\text{Form}(P)) / |P_L|$ vor, das von Beginn an durch einen **berechenbaren Proxy** operationalisiert wird:

$$\widehat{R}_K(L; P) = 1 - \frac{\bigl|\text{zstd}\bigl(\text{canon\_dag}(\text{lift}_L(P))\bigr)\bigr|}{\bigl|\text{zstd}(\text{norm\_ast}_L(P))\bigr|},$$

welcher komprimierte kanonische `BondWord`-DAG-Bytes mit komprimierten normalisierten Oberflächen-AST-Bytes auf abgeglichenen Rosetta-Aufgabenkorpora vergleicht (`TBS-F3`). Alle drei Koordinaten ($E$, $F$ und $R$) sind Instrumente, um Zielkonflikte klar sichtbar zu machen, niemals Verbotsmauern gegen eine hochgradig redundante oder dynamisch typisierte Notation an der menschlichen Schnittstelle, sofern deren Projektion sauber auf dem verifizierten Kern landet.

<div id="7-hardware-as-an-agent-constrains-and-selects" class="anchor-alias" aria-hidden="true"></div>

## 7. Hardware als Akteur: beschränkt und selektiert

Hardware ist weder neutraler Sand noch ein bloßes Implementierungsdetail. Jede kommerzielle Chipfamilie verkörpert eine These darüber, welche Operationen dedizierte Leitungen verdienen und welche Operationen auf Allzweckkernen einen Aufschlag von `100×-10,000×` für Befehlsabruf, Registerdatei und DRAM-Verkehr zahlen müssen. Wenn Deep-Learning-`GEMM` das Wagnis- und Hyperscaler-Kapital dominiert, vertiefen Silizium-Roadmaps dichte Multiply-Accumulate-Felder niedriger Präzision und lassen den Rest der Rechenbasis aushungern.

<div id="71-verified-historical-precedent-dedicated-fft-silicon" class="anchor-alias" aria-hidden="true"></div>

### 7.1 Verifizierter historischer Präzedenzfall: dediziertes FFT-Silizium

Die Computergeschichte dokumentiert bereits, was geschieht, wenn eine fundamentale mathematische Transformation aus Allzweck-Softwareschleifen in dedizierte Architektur wechselt. Gestützt ausschließlich auf verifizierte Primärzeitmessungen:

| Plattform &amp; Ausführungsregime | Komplexe 32-Punkt-`FFT` | Komplexe 64-Punkt-`FFT` | Komplexe 128-Punkt-`FFT` | Komplexe 256-Punkt-`FFT` | Beschleunigung bei 256 Pkt. ggü. `8088` / `68010` | Primärquelle |
|---|---|---|---|---|---|---|
| **Intel `8088` @ `4.77 MHz`** (kompiliertes C, Allzweck-Mikroprozessor) | - | - | `190 ms` | **`440 ms`** | `1.0×` / `0.25×` | Angus &amp; Whitaker `1987`, S. `1145` [35] |
| **Motorola `68010` @ `10 MHz`** (kompiliertes C, Allzweck-Mikroprozessor) | - | - | `50 ms` | **`110 ms`** | `4.0×` / `1.0×` | Angus &amp; Whitaker `1987`, S. `1145` [35] |
| **TI `TMS32010` @ `20 MHz`** (Ein-Chip-`DSP`, handcodierter Assembler) | **`272 µs`** (*EDN* `1982` [36]) | **`555 µs`** | `7 ms` | **`16 ms`** | **`27.5×`** / **`6.9×`** | TI `SPRU011` `1986`, Tabelle `2-3` [37]; [35] |
| **TI `TMS320C25`** (`CMOS`-Ein-Chip-`DSP`, Radix-2-Schleife / Radix-4) | - | **`217 µs`** | - | **`3.44 ms`** (`1.5 ms` Radix-4) | **`127.9×`** / **`32.0×`** (`293×` Radix-4) | TI `SPRU011` `1986`, Tabelle `2-3`, S. `2-13` [37] |

Die Verlagerung komplexer Fourier-Transformationen mittlerer Größe auf frühe digitale Signalprozessoren der Reihe `TMS320` drückte die Ausführungslatenz von Hunderten Millisekunden auf Allzweck-Mikroprozessoren auf einstellige Millisekundenwerte für `256`-Punkt-Fenster (`440 ms` und `110 ms` hinab auf `16 ms` und `3.44 ms`, eine **Reduktion um `27.5×` bis `127.9×`**) sowie auf **wenige Hundert Mikrosekunden** für `32`- und `64`-Punkt-Fenster (`272 µs` [36]; `555 µs` und `217 µs` [37]) und machte nachgelagert Echtzeit-Sprachcodierung, Sonar, Modems und medizinische Bildgebung überhaupt erst möglich.

**Methodischer Vorbehalt:** Die `8088`- und `68010`-Messwerte bei Angus und Whitaker [35] vermessen kompilierte C-Programme aus dem Jahr `1987`, während die `TMS320`-Zeiten in `SPRU011` [37] und bei Cushman [36] Hersteller-Benchmarks handgeschriebener Assembler-Routinen sind. Jedes Verhältnis vergleicht somit eine **Plattform samt ihrer idiomatischen Toolchain**, nicht isolierte Transistorphysik. Selbst mit diesem offen benannten Vorbehalt bleibt die strukturelle Lehre bestehen: Native Datenpfade für ein irreduzibles Primitiv verändern, welche nachgelagerten Anwendungen physikalisch machbar sind.

![Zweigeteiltes Diagramm zum Vergleich verifizierter historischer Laufzeiten komplexer 256-Punkt-FFTs auf 8088, 68010, TMS32010 und TMS320C25 mit dem Inventar des Periodischen Stacks aus 265 irreduziblen Primitiven über 34 Familien (33 Zellen mit ausgeliefertem Silizium gegenüber 232 ungebauten Hardwarelücken).](/figures/three-body-solution/market-selection-stack-gaps.svg)

*Abbildung 2. Links: verifizierte primäre `FFT`-Laufzeiten ([35, 36, 37]), die den Latenzrückgang von Plattform plus Code um `27.5×-127.9×` zeigen, sobald ein Algorithmus dediziertes Datenpfad-Silizium erhält. Rechts: das kanonische Inventar des Periodischen Stacks (`265` Primitive über `34` algebraische Familien: `33` belegte Siliziumzellen ggü. `232` ungebauten Lücken), das die Marktselektions-Lücke offenlegt.*

<div id="72-the-periodic-stack-and-provenance-labeled-energy-observability" class="anchor-alias" aria-hidden="true"></div>

### 7.2 Der Periodische Stack und provenienzetikettierte Energiebeobachtbarkeit

Um sichtbar zu machen, was der heutige `GEMM`-zentrierte Markt liegen lässt, klassifiziert [Der Periodische Stack](https://compute.openie.dev/stack) (kanonischer Referenzstand `2026-04-08`) Rechenoperationen entlang sechs algebraischer und thermodynamischer Koordinaten:

- **`265` irreduzible Primitive**, gegliedert in **`34` algebraische Familien**;
- **`33` Zellen (`12.5%`) mit ausgeliefertem dediziertem Silizium**, stark gebündelt um dichte lineare Algebra, ganzzahlige Standard- und IEEE-Gleitkommaarithmetik, kryptografische Hashes und Paket-Framing;
- **`232` explizite Hardwarelücken (`87.5%`)**, die Vorhersagen leerer Zellen nach Art Mendelejews überall dort erlauben, wo eine ungebaute Zelle im Koordinatenraum unmittelbar an belegte Nachbarn grenzt.

Am Fundament jedes Substratvergleichs steht **strikte Energieprovenienz**. Jede Kennzahl im Ökosystem trägt eines von vier nicht austauschbaren Etiketten: `measured_j` (externer physischer Gleichstrom-Schienen-Shunt wie `TI INA3221`, `TI INA238` oder `TI INA260`, niemals über verschiedene Shunt-ICs hinweg aufsummiert), `reported_j` (chipinterne `RAPL`- oder `IOReport`-Zähler), `est_j` (analytische Gatter-/Kapazitäts- oder Monte-Carlo-Modelle) oder `unmetered` (formale Beweise und Syntaxzählungen). So misst etwa eine aktuelle Arbeit aus dem Jahr `2026` zu supraleitenden Vortex-Speicherbits [38] bei kontinuierlicher Ansteuerung eine Dissipation unterhalb von $k_B T \ln 2$, leitet die Bit-Löscharbeit jedoch aus numerischer Simulation ab (`~5×` die Landauer-Untergrenze bei `150 kHz`); in unserem Hauptbuch wird sie daher strikt als *modelliert* (`est_j`) und niemals als `measured_j` geführt. Überall dort, wo ein wiederkehrendes Konstrukt eine verifizierte kanonische Tabellen- oder Schaltungsform zulässt, schlägt deterministisches Nachschlagen (`9.17 nJ` dynamisches Netto-`measured_j` auf `TI INA3221` in [`/papers/rce-form-jepa/`](/papers/rce-form-jepa/) [39]; `28.98 nJ` `VIN`-`measured_j` auf `TI INA238` in [`/papers/formulaic-mastery-dreaming/`](/papers/formulaic-mastery-dreaming/) [40]) die stochastische Token-Generierung um mehr als sieben Größenordnungen und reserviert generative Inferenz strikt für neuartige, noch ungesehene Residuen.

<div id="8-closing-all-three-gaps-completeness-as-a-moat" class="anchor-alias" aria-hidden="true"></div>

## 8. Schließen aller drei Lücken; Vollständigkeit als Burggraben

Zwei Ingenieurprinzipien leiten die Vorschrift: **Formel vor Aufzählung** (die kanonische Invariante einmalig entdecken und verifizieren und sie danach in $O(1)$ ausführen oder nachschlagen, statt bei jedem Aufruf erneut Tokens abzutasten [40, 41]) und **Minimalismus** (die kleinste orthogonale Basis pflegen, deren typisierte Kompositionen die Zieldomäne ohne stillschweigenden Bedeutungsverlust aufspannen [23]).

Das Schließen aller drei Kanten aus [Abbildung 1](#1-from-diagnosis-to-prescription) paart jeden Fehlermodus mit einer konkreten maschinellen Prüfung:

1. **Schließen von Intent $\leftrightarrow$ Sprache:** Kontextisolierte `EARS`-Spezifikationen (`Spec` $\perp$ `Impl`), gekoppelt mit `7`-Basis-`SI`-Dimensions- und Skalenhüllen-Cospans (`ucb-cospan`, das Einheitenkonflikte bereits zur Link-Zeit abfängt) sowie einem semantischen `512 / 512`-AST-Mutanten-Prüftiegel, während `ucb-arrive` jedes nicht abgebildete Konstrukt in einem expliziten Residualbuch protokolliert.
2. **Schließen von Sprache $\leftrightarrow$ Fabric:** Kompositionelle Port-und-Effekt-Prüfung mittels `BondWord(u32)` (`I1` Footprint-Homomorphismus, `I2` schichtlokale Schreibzugriffe, `I3` wächterdominierte vollständige Vermittlung, `I4` Zeugen-Typisierung, `I5` Eindeutigkeit kanonischer Formen unter `BLAKE3`), gepaart mit einem fünfteiligen Projektionsbeleg `Landed(m, L)`, der schichtexaktes Rundreise-Lifting $\pi_\sigma(\text{lift}_L(\text{project}_L(m))) = \pi_\sigma(\text{fp}(m))$, `CID`-Gleichheit, Bindungsmutanten-Eliminierung in $L$, Alpha-Invarianz über `10` Umbenennungen und ein `M6`-Energieprovenienz-Tag verlangt.
3. **Schließen von Hardware $\leftrightarrow$ Mathematik (Vollständigkeit als Wettbewerbs-Burggraben):** Der Periodische Stack macht die Marktselektions-Lücke sichtbar: **Kommerzielle Popularität ist keine Basisvollständigkeit**. Wir formulieren hier die zentrale strategische These und überprüfbare Vorhersage dieser Arbeit: *Wer die fehlenden Primitivenzellen in verifizierbarer, energiearmer berechenbarer Hardware implementiert, über FPGA-Overlays (`VAULT16`-`LUT6`-Bänke [41]), Open-Foundry-ASIC-Makros (`Liquid Silicon` über `14` Ziele bis hinab zum Post-Layout in `SkyWater 130 nm` [42]) und deterministische Scheduling-Fabrics hinweg, gewinnt allgemeines Computing bei den Joule bis zum Abschluss und bei der nachgelagerten Latenz*. Rechen-Fabrics sollten nach geschlossenen Lückenzellen des Periodischen Stacks und verifizierten Joule bis zum Abschluss eingestuft werden, nicht nach Spitzen-`TOPS` auf genau jenem einzelnen Kernel, der sich ohnehin bereits verkauft.

<div id="81-one-worked-turn-of-the-ratchet-on-existing-receipts" class="anchor-alias" aria-hidden="true"></div>

### 8.1 Eine durchgerechnete Drehung der Sperrklinke anhand bestehender Belege

Um Definition 1 ohne erfundene Planzahlen zu demonstrieren, verfolgen wir eine abgeschlossene Drehung der Sperrklinke anhand bereits geprüfter Artefakte über [`/papers/rce-form-jepa/`](/papers/rce-form-jepa/) [39], [`/papers/residual-fabric-utilization/`](/papers/residual-fabric-utilization/) [43] und [`/papers/lut-adapt/`](/papers/lut-adapt/) [41] hinweg:

- **Durchlaufeingang ($s_k$):** Eine eingehende Spezifikation trifft als ungesehene Residualaufgabe ein (kalte `RepoFormJepa`-Synthese an physischen Gleichstrom-Schienen-Shunts `TI INA3221` auf NVIDIA Jetson AGX Thor: **`0.357 J` dynamisches Netto-`measured_j`**, `3.619 J` brutto; oder bei einem `8`-Thread-Datenfluss-Ablaufplan über `167.77M` Elemente auf `R5`, bei dem `LLM`-Basislinienpläne das `5.705×`-Fache an `TI INA238`-`measured_j` verbrauchen, während vier höher bewertete Kandidatenpläne Shared-Memory-Races oder Bankkonflikt-Gefahren bergen [43]).
- **Drei-Schnittstellen-Prüfung:** (i) *Intent-Sprache:* Kandidatenprogramme werden auf bezeichnerfreie De-Bruijn-`Form`en reduziert (`0.0` Alpha-Umbenennungsdrift über Rust, Python und C hinweg) und gegen `EARS`-Ein-/Ausgabesonden geprüft; (ii) *Sprache-Fabric:* Die statischen `R1-R5`-Analysatoren in `ucb-fabric` weisen sämtliche `4 / 4` gefährlichen, hoch bewerteten Ablaufpläne vor der Ausführung ab [43]; (iii) *Hardware-Mathematik:* Das überlebende verifizierte Artefakt wird per `BLAKE3` inhaltsadressiert und in zeitkonstante `G0`- / `VAULT16`-`LUT6`-`SRAM`-Plätze abgesenkt, statt im autoregressiven Token-Raum zu verbleiben [39, 41].
- **Durchlaufausgang ($s_{k+1}$):** Ungeprüfte Schnittstellengefahren auf dem zugelassenen Pfad sinken auf `0` (`4 / 4` Race-/Konfliktkandidaten abgewiesen); die Nachschlage- und Routingzelle des Periodischen Stacks wird direkt genutzt (`64.00 KB` großer `VAULT16`-`Beneš-LUT6`-`SRAM`-Tresor mit Replay von `1,464 / 1,464` kristallisierten Störfällen [41]); und die wiederkehrende Ausführungsenergie auf exakt derselben `TI INA3221`-Schiene des Jetson AGX Thor fällt von **`0.357 J` auf `9.17 nJ` dynamisches Netto-`measured_j`** (`0.164 µJ` brutto, eine **dynamische `measured_j`-Reduktion um den Faktor `38.9M×`** am selben Messgerät, während `TI INA3221`, die `12.226 J` Ablaufplan-`measured_j` auf `TI INA238`, Host-`RAPL`-`reported_j` und analytisches `est_j` strikt unvermischt bleiben). Jeder nachfolgende Aufrufer erbt den verifizierten Beleg in $O(1)$. Alle sechs Falsifikatoren (`TBS-F1..TBS-F6`), die Schichtung des Makro-Ausdruckskraftkerns nach Felleisen [34] sowie die Landauer-`v3`-Tabellen `selected21`/`selected23` werden in `ucb-threebody` deterministisch ausgeführt (`UCB v2.0.0 @ 26f9f2a`, [`/data/threebody-v2-0-conformance.json`](/data/threebody-v2-0-conformance.json), [Geführtes Labor #23](/tutorials/?lab=lab-23-ucb-v2-0-threebody-arrive-lstar), [Replikations-Kit #25](/replication/#ucb-v2-0-threebody-arrive-lstar)) und live über `Commons Scholar v93` (`v0.67.0 @ 3ac6b9b`, `78` Werkzeuge für das Model Context Protocol (`MCP`), [`https://scholar.askdavidc.ai/threebody`](https://scholar.askdavidc.ai/threebody)), `JouleDB v0.40.0` (`@ 0ecbd2c`, `132` `MCP`-Werkzeuge, `67`-Format-`CAS`, Succinct Range Filter (`SURF` / `SuRF`), `FastLanes-1024`, `3`-Tabellen-`CDC`-`DBSP`, `298.9 ms` auf `TPC`-H `SF = 1.0` & `1.34×` auf `SF = 10.0`, `8 / 8` `PG18`-`OLTP` bei `20.9k TPS`), `MathGround v82.0.0` (`@ 741afa4`, `HMI` `10.6`, `512` `MCP`-Werkzeuge, `1,032` Säulen, `356` Wellen, `81` Tore, `570` Sechs-Kernel-Beweise in Lean `4.36.0`) und `Wateringhole v0.91.0` (`@ 320bea83`, `221` Werkzeuge, `204` `MCP`-Werkzeuge, `102` Apps) bereitgestellt.

<div id="9-conclusion" class="anchor-alias" aria-hidden="true"></div>

## 9. Fazit

Die drei Körper des Computing (Menschen, Software als codierte Theorie und Hardware als beschränkender und selektierender Akteur) halten nur dann eine stabile Konfiguration, wenn jede Schnittstelle zwischen ihnen explizit, maschinell geprüft und in provenienzetikettierten Joule bepreist ist. Diese Anforderung erstreckt sich uneingeschränkt auf die **Marktselektions-Lücke** zwischen Silizium und Mathematik, in der die Herstellerfokussierung auf einen einzigen populären Kernel `232` von `265` Rechenprimitiven ungebaut lässt und stillschweigend verzerrt, was die Theorie als Nächstes erprobt. Das Schließen dieser Lücken, statt bloß den etablierten `GEMM`-Ausschnitt weiter zu vertiefen, ist die physikalische Zwangsfunktion effizienter allgemeiner Intelligenz. [Die Sprachkonstellation](/constellation/) und [Der Periodische Stack](https://compute.openie.dev/stack) liefern die offenen Instrumente, die Drehung für Drehung sichtbar machen, welcher Teil des Zyklus bereits geschlossen ist und welcher Teil noch zu bauen bleibt.

<div id="10-open-questions-and-falsifiers" class="anchor-alias" aria-hidden="true"></div>

## 10. Offene Fragen und Falsifikatoren

Alle sechs Falsifikatoren sind vor den zu ihrer Prüfung ausgelegten Experimentläufen festgeschrieben:

| ID | Vorab registrierte Beobachtung | Was dadurch widerlegt wird |
|---|---|---|
| **TBS-F1** | Über aufeinanderfolgende Durchläufe auf einer festen Mehrkörper-Arbeitslast nehmen weder die provenienzabgeglichenen Joule bis zum Abschluss $J_k$ noch der Anteil ungeprüfter Schnittstellenannahmen $u(s_k)$ ab | Das Modell der sich anziehenden Sperrklinke in [Abschnitt 3](#3-the-directed-cycle-and-the-ratchet) |
| **TBS-F2** | Die gemeinsame Sprache-Fabric-Ausdruckskraft $E(L, f)$ ordnet Sprachen hinsichtlich nachgelagerter Defekt- und Energieergebnisse nicht besser als eine triviale Basislinie (allein die rohe Konstruktanzahl $C(L)$) | Ausdruckskraft in [Abschnitt 6.1](#61-expressiveness-elf-capped-by-shipped-silicon) als Diagnoseinstrument |
| **TBS-F3** | Weder die Shannon-Redundanz $R_{\text{Shannon}}(L)$ noch der komprimierte kanonische DAG-Proxy $\widehat{R}_K(L; P)$ trennt Sprachen über das bloße Verhältnis von Oberfläche zu Konstrukten $N/C$ hinaus | Die Redundanzkoordinate und der Kolmogorov-Proxy in [Abschnitt 6.3](#63-redundancy-rl-shannon-and-kolmogorov-proxies) |
| **TBS-F4** | Ein von einem vermessenen Produktivprogramm benötigtes semantisches Primitiv lässt sich weder über dem `131`-Konstrukte-Oberflächenkern darstellen noch über dem `64`-Atome-`BondWord`-Kern ohne stillschweigenden Bedeutungsverlust typisieren (`BOND-F1` / `BOND-F5`) | Die aktuelle `131`-Konstrukte- / `64`-Atome-Basishypothese aus [Abschnitt 5](#5-the-constellation-as-the-map) (erfordert eine Revision der Basis, nicht die Aufgabe des Messrahmens) |
| **TBS-F5** | Ein empirisches Fehleraudit einer Mehrkörper-Computing-Schleife deckt systemische Ausfälle auf, die keiner der drei Schnittstellen (`intent-language`, `language-fabric`, `market-selection`) zugeordnet werden können, obwohl jeder Körper intern konsistent ist | Die Dreikörper-Schnittstellendarstellung in [Abschnitt 2](#2-the-three-bodies-redefined) und [Abschnitt 4](#4-three-failure-modes-one-per-interface) |
| **TBS-F6** | Rechen-Fabrics, die einen größeren Anteil der `232` Lückenzellen des Periodischen Stacks implementieren, zeigen bei gleichem Siliziumflächen- und Leistungsbudget keinen messbaren Vorteil bei den Joule bis zum Abschluss (`measured_j`) oder der nachgelagerten Anwendungslatenz gegenüber Fabrics, die ausschließlich dichte Matrixmultiplikation vertiefen | Die Burggraben-These der Vollständigkeit und die Vorschrift in [Abschnitt 7](#7-hardware-as-an-agent-constrains-and-selects) und [Abschnitt 8](#8-closing-all-three-gaps-completeness-as-a-moat) |

Vier offene Grundlagenfragen begleiten diese Falsifikatoren für die laufende Forschung:

1. **Totale Schrittformen gegenüber bodenindizierter Vollständigkeit (behandelt in [Studie #35](/papers/ideal-language-derivation/)).** Eine kanonische `RCE`-`Form` erzwingt Terminierung auf jedem Übergang und fügt keine unbeschränkte interne Bandkapazität hinzu, während klassische Literatur Ausdruckskraft häufig mit der Turing-Vollständigkeit von `1936` ($\varphi_1$) gleichsetzt. Die explizite Indizierung von Vollständigkeit über ihren Rechenboden $\varphi$ löst diese Spannung auf: Totale `RCE`-Verifikationsringe (`G0..G4`) und `Linux eBPF` bewohnen entscheidbare zeitbeschränkte Teilböden, offene Ereignisschleifen bewohnen den Endlicher-Zustand-plus-Interaktion-Boden ($\varphi_3$, zeitlich unbeschränkt bei endlichem internem Zustand), und Marktselektion wirkt von außen als nicht-böswillige Adoptions-Randbedingung, die gegen `candidate L*_φ` korrigiert wird.
2. **Granularität des Körpers Software.** Ist `Software = Sprachen als codierte Theorie` ein einziger sauber geschnittener Körper, oder erzwingen empirische Fehlermodi eine Aufspaltung in ein Vierkörpersystem, das *deklarative Sprachspezifikationen* von *optimierenden Absenkungs-Compilern* trennt?
3. **Direkt berechenbare Größen $E(L, f)$ und $F(L, f)$ ohne Imputation.** Angesichts in Bibliotheken verborgener Nebenläufigkeit und Verifikation (`< 0.5%` der Syntaxknoten) sowie der Toolchain-Streuung über Benchmarks hinweg [32]: Welches minimale aufrufauflösende statische Analyseprotokoll, gepaart mit root-freien Hardwarezählern (`perf`-Instruktionen in Kombination mit physischen Gleichstrom-Shunts), macht $E(L, f)$ und Landauer-normiertes $F(L, f)$ über alle `240` Programmiersprachen hinweg mit null imputierten Zeilen direkt berechenbar?
4. **Anreizmechanismus für Hersteller zum Schließen der Lücken.** Welche offene Offenlegungsregel, Beschaffungsvorgabe bei Benchmarks oder Ökonomie von Multi-Projekt-Silizium-Shuttles (`SKY130`, `SG13G2`, `GF180` oder rekonfigurierbare `LUT6`-Overlays) macht es für einen Hardwareanbieter kommerziell günstiger, Lückenzellen des `Periodischen Stacks` zu schließen, als eine weitere Generation dichter `GEMM`-Kacheln zu fertigen?

<div id="references" class="anchor-alias" aria-hidden="true"></div>

## Literaturverzeichnis

<ol data-refs>
<li>Open Interface Engineering, "The Pursuit of AGI Resolves the Three-Body Problem in Computing," 2026. <a href="/papers/three-body/">/papers/three-body/</a></li>
<li>Mars Climate Orbiter Mishap Investigation Board, <i>Phase I Report</i>, National Aeronautics and Space Administration, November 1999. <a href="https://llis.nasa.gov/llis_lib/pdf/1009464main1_0641-mr.pdf">https://llis.nasa.gov/llis_lib/pdf/1009464main1_0641-mr.pdf</a></li>
<li>J.-L. Lions et al., <i>Ariane 5: Flight 501 Failure, Report by the Inquiry Board</i>, Paris, 19 July 1996. <a href="https://esamultimedia.esa.int/docs/esa-x-1819eng.pdf">https://esamultimedia.esa.int/docs/esa-x-1819eng.pdf</a></li>
<li>H. Wright, "Hyrum's Law," in T. Winters, T. Manshreck, and H. Wright (eds.), <i>Software Engineering at Google</i>, O'Reilly, 2020, ch. 1 and ch. 8. <a href="https://www.hyrumslaw.com/">https://www.hyrumslaw.com/</a></li>
<li>J. Spolsky, "The Law of Leaky Abstractions," <i>Joel on Software</i>, 11 November 2002. <a href="https://www.joelonsoftware.com/2002/11/11/the-law-of-leaky-abstractions/">https://www.joelonsoftware.com/2002/11/11/the-law-of-leaky-abstractions/</a></li>
<li>P. Zave and M. Jackson, "Four dark corners of requirements engineering," <i>ACM Transactions on Software Engineering and Methodology</i> 6(1), pp. 1-30, 1997. doi:<a href="https://doi.org/10.1145/237432.237434">10.1145/237432.237434</a></li>
<li>M. E. Conway, "How do committees invent?," <i>Datamation</i> 14(4), pp. 28-31, April 1968.</li>
<li>D. L. Parnas, "On the criteria to be used in decomposing systems into modules," <i>Communications of the ACM</i> 15(12), pp. 1053-1058, 1972. doi:<a href="https://doi.org/10.1145/361598.361623">10.1145/361598.361623</a></li>
<li>H. Poincaré, "Sur le problème des trois corps et les équations de la dynamique," <i>Acta Mathematica</i> 13, pp. 1-270, 1890.</li>
<li>J. Barrow-Green, <i>Poincaré and the Three Body Problem</i>, History of Mathematics, vol. 11, American Mathematical Society, 1997.</li>
<li>S. Hooker, "The hardware lottery," <i>Communications of the ACM</i> 64(12), pp. 58-65, 2021. doi:<a href="https://doi.org/10.1145/3467017">10.1145/3467017</a></li>
<li>C. E. Shannon, "A mathematical theory of communication," <i>Bell System Technical Journal</i> 27(3), pp. 379-423 and 27(4), pp. 623-656, 1948. doi:<a href="https://doi.org/10.1002/j.1538-7305.1948.tb01338.x">10.1002/j.1538-7305.1948.tb01338.x</a></li>
<li>R. Landauer, "Irreversibility and heat generation in the computing process," <i>IBM Journal of Research and Development</i> 5(3), pp. 183-191, 1961. doi:<a href="https://doi.org/10.1147/rd.53.0183">10.1147/rd.53.0183</a></li>
<li>A. Bérut, A. Arakelyan, A. Petrosyan, S. Ciliberto, R. Dillenschneider, and E. Lutz, "Experimental verification of Landauer's principle linking information and thermodynamics," <i>Nature</i> 483, pp. 187-189, 2012. doi:<a href="https://doi.org/10.1038/nature10872">10.1038/nature10872</a></li>
<li>Open Interface Engineering, "The Communication Tool Avalanche: Biophysical Thresholds, Attested Multi-Agent Orchestration, and Physical Shunt Telemetry," 2026 (45 Lean 4.36.0 theorems in <code>openie-research-experiments/communication-avalanche/{QuorumRatchet,OrchestrationFlow,EnzymaticSynthesis}.lean</code>). <a href="/papers/communication-avalanche/">/papers/communication-avalanche/</a></li>
<li>Open Interface Engineering, "Reality Code Engine (RCE): Deterministic Total Step Forms and Verified Replay," 2026. <a href="/papers/rce/">/papers/rce/</a></li>
<li>S. Legg and M. Hutter, "Universal intelligence: A definition of machine intelligence," <i>Minds and Machines</i> 17(4), pp. 391-444, 2007. doi:<a href="https://doi.org/10.1007/s11023-007-9079-x">10.1007/s11023-007-9079-x</a></li>
<li>M. R. Morris et al., "Position: Levels of AGI for operationalizing progress on the path to AGI," <i>Proceedings of the 41st International Conference on Machine Learning</i>, PMLR 235, 2024. <a href="https://arxiv.org/abs/2311.02462">https://arxiv.org/abs/2311.02462</a></li>
<li>RISC-V International, <i>The RISC-V Instruction Set Manual, Volume I: Unprivileged Architecture</i>, ratified specification, 2024. <a href="https://riscv.org/technical/specifications/">https://riscv.org/technical/specifications/</a></li>
<li>M. McLoughlin, A. Sheng, C. Fallin, B. Parno, F. Brown, and A. VanHattum, "Scaling instruction-selection verification against authoritative ISA semantics," <i>Proceedings of the ACM on Programming Languages</i> 9(OOPSLA2), Article 418, pp. 4064-4090, 2025. doi:<a href="https://doi.org/10.1145/3764383">10.1145/3764383</a></li>
<li>A. Cockburn, "Hexagonal architecture," Alistair Cockburn practitioner article, 2005. <a href="https://alistair.cockburn.us/hexagonal-architecture/">https://alistair.cockburn.us/hexagonal-architecture/</a></li>
<li>S. Nanz and C. A. Furia, "A comparative study of programming languages in Rosetta Code," <i>Proceedings of the 37th International Conference on Software Engineering (ICSE)</i>, pp. 778-788, 2015. <a href="https://arxiv.org/abs/1409.0252">https://arxiv.org/abs/1409.0252</a></li>
<li>Open Interface Engineering, "The Universal Coding Basis: An Orthogonal 64-Element Computational Nucleus and Deterministic Design Gate for Software Automation (<code>UCB v2.0.0 @ 26f9f2a</code>, <code>24</code> <code>#![no_std]</code> crates, <code>350</code> measured grammars, <code>ucb-arrive</code> <code>BondWord(u32)</code>, and <code>ucb-threebody</code> <code>selected23</code>)," 2026. <a href="/papers/universal-coding-basis/">/papers/universal-coding-basis/</a> · <a href="/papers/ideal-language-derivation/">/papers/ideal-language-derivation/</a> · <a href="/tutorials/?lab=lab-23-ucb-v2-0-threebody-arrive-lstar">Guided Lab #23</a> · <a href="/replication/#ucb-v2-0-threebody-arrive-lstar">Replication Kit #25</a> · <a href="https://scholar.askdavidc.ai/threebody">https://scholar.askdavidc.ai/threebody</a></li>
<li>R. Turner and A. H. Eden, "Towards a programming language ontology," in G. Dodig-Crnkovic and S. Stuart (eds.), <i>Computation, Information, Cognition: The Nexus and the Liminal</i>, Cambridge Scholars Publishing, pp. 147-159, 2007. <a href="https://eden-study.org/pubs/2007ontology/">https://eden-study.org/pubs/2007ontology/</a></li>
<li>A. H. Eden and R. Turner, "Problems in the ontology of computer programs," <i>Applied Ontology</i> 2(1), pp. 13-36, 2007. doi:<a href="https://doi.org/10.3233/APO-2007-026">10.3233/APO-2007-026</a></li>
<li>G. D. Plotkin, "A structural approach to operational semantics," <i>The Journal of Logic and Algebraic Programming</i> 60-61, pp. 17-139, 2004 (original Aarhus technical report DAIMI FN-19, 1981). doi:<a href="https://doi.org/10.1016/j.jlap.2004.05.001">10.1016/j.jlap.2004.05.001</a></li>
<li>A. J. Bernstein, "Analysis of programs for parallel processing," <i>IEEE Transactions on Electronic Computers</i> EC-15(5), pp. 757-763, 1966. doi:<a href="https://doi.org/10.1109/PGEC.1966.264565">10.1109/PGEC.1966.264565</a></li>
<li>S. Dago and L. Bellon, "Shifting erasure cost below the Landauer bound with a demon-biased thermal bath," <i>Physical Review Letters</i> 137(14), 147101, 2026. doi:<a href="https://doi.org/10.1103/rw6w-bskc">10.1103/rw6w-bskc</a></li>
<li>T. Shimizu, K. Chida, G. Yamahata, and K. Nishiguchi, "Thermodynamic constraints in dynamic random-access memory cells: Experimental verification of energy efficiency limits in information erasure," <i>Physical Review Letters</i> 136(11), 117103, 2026. doi:<a href="https://doi.org/10.1103/1sgm-dhys">10.1103/1sgm-dhys</a></li>
<li>R. Pereira, M. Couto, F. Ribeiro, R. Rua, J. Cunha, J. P. Fernandes, and J. Saraiva, "Ranking programming languages by energy efficiency," <i>Science of Computer Programming</i> 205, 102609, 2021. doi:<a href="https://doi.org/10.1016/j.scico.2021.102609">10.1016/j.scico.2021.102609</a></li>
<li>P. J. Fleming and J. J. Wallace, "How not to lie with statistics: The correct way to summarize benchmark results," <i>Communications of the ACM</i> 29(3), pp. 218-221, 1986. doi:<a href="https://doi.org/10.1145/5666.5673">10.1145/5666.5673</a></li>
<li>N. van Kempen, H. Kwon, D. T. Nguyen, and E. D. Berger, "It's not easy being green: On the energy efficiency of programming languages," <i>Proceedings of the IEEE/ACM International Conference on Automated Software Engineering (ASE)</i>, 2025. doi:<a href="https://doi.org/10.1109/ASE63991.2025.00131">10.1109/ASE63991.2025.00131</a></li>
<li>C. Böhm and G. Jacopini, "Flow diagrams, Turing machines and languages with only two formation rules," <i>Communications of the ACM</i> 9(5), pp. 366-371, 1966. doi:<a href="https://doi.org/10.1145/355592.365646">10.1145/355592.365646</a></li>
<li>M. Felleisen, "On the expressive power of programming languages," <i>Science of Computer Programming</i> 17(1-3), pp. 35-75, 1991. doi:<a href="https://doi.org/10.1016/0167-6423(91)90036-W">10.1016/0167-6423(91)90036-W</a></li>
<li>J. A. S. Angus and M. T. Whitaker, "Parameter extraction using the Winograd Fourier transform," <i>Proceedings of the European Conference on Speech Technology (ECST)</i>, Edinburgh, pp. 1144-1147, 1987. doi:<a href="https://doi.org/10.21437/ECST.1987-59">10.21437/ECST.1987-59</a></li>
<li>R. H. Cushman, "EDN product showcase: ICs and semiconductors," <i>EDN</i>, 16 July 1982 (online publisher reprint; print page unverified). <a href="https://www.edn.com/edn-product-showcase-ics-and-semiconductors/">https://www.edn.com/edn-product-showcase-ics-and-semiconductors/</a></li>
<li>Texas Instruments, <i>TMS320 Family Development Support Reference Guide (SPRU011)</i>, Table 2-3, p. 2-13, 1986. <a href="https://bitsavers.org/components/ti/TMS320xx/tools/TI_TMS320_Development_Support_Reference_Guide_1986.pdf">https://bitsavers.org/components/ti/TMS320xx/tools/TI_TMS320_Development_Support_Reference_Guide_1986.pdf</a></li>
<li>N. Fridman, I. Keren, A. Noah, Y. Zur, M. E. Huber, N. Katz, R. Willa, H. Steinberg, and Y. Anahory, "Approaching Landauer's limit in a single superconducting vortex memory bit," <i>Nature Communications</i> 17, 11101, 2026. doi:<a href="https://doi.org/10.1038/s41467-026-77988-x">10.1038/s41467-026-77988-x</a></li>
<li>Open Interface Engineering, "FormJEPA: Non-Collapse Canonical Program World Models, Federated Training, and Closed-Loop Actuator Verification," 2026. <a href="/papers/rce-form-jepa/">/papers/rce-form-jepa/</a></li>
<li>Open Interface Engineering, "Formulaic Mastery and Code + Simulation Dreaming: Why a World Model Is Still Not a Formula," 2026. <a href="/papers/formulaic-mastery-dreaming/">/papers/formulaic-mastery-dreaming/</a></li>
<li>Open Interface Engineering, "Downward Compilation of Admitted Intelligence into Lookup Tables and Reconfigurable Logic (lut-adapt)," 2026. <a href="/papers/lut-adapt/">/papers/lut-adapt/</a></li>
<li>Open Interface Engineering, "Liquid Silicon: Bit-Exact Portable Hardware Lowering Across Open Foundries and Reconfigurable Fabrics," 2026. <a href="/papers/liquid-silicon/">/papers/liquid-silicon/</a></li>
<li>Open Interface Engineering, "After the Language-to-Machine Mapping Closes: Residual Fabric Utilization, Gear-Leakage Accounting, and Workload Break-Even Falsifiers," 2026. <a href="/papers/residual-fabric-utilization/">/papers/residual-fabric-utilization/</a></li>
</ol>
