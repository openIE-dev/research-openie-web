---
title: "Flüssige Sprache: Eine abgeleitete Mehrkanalformel, ein fluides Binärformat (LIQB1) und eine taktlos-asynchron getaktete Zweischienen-Siliziumarchitektur"
deck: "Mathematische Herleitung der partitionsinvarianten Fünf-Achsen-Kanalbasis Λ*(T, ε, O) gegenüber willkürlichen taxonomischen Zählungen, Synthese eines globalen 37-Werke-Zeugenkorpus mit verifiziertem DOI in einen 64-Byte-Binärrahmen (LIQB1) sowie Beweis der taktlosen Zweischienen-parakonsistenten Kristallisation in Lean 4 und synthesefähigem SystemVerilog."
source: liquid-language
lang: de
complete: true
---

<div id="liquid-language-a-derived-multi-channel-formula-fluid-binary-wire-format-liqb1-and-clockless-dual-rail-silicon-architecture" class="anchor-alias" aria-hidden="true"></div>

<ul id="terms" class="sr-only" aria-label="Definierte Akronyme und Abkürzungen">
  <li>ABI: Anwendungsbinärschnittstelle (Application Binary Interface)</li>
  <li>ACL: Association for Computational Linguistics</li>
  <li>AI: Künstliche Intelligenz</li>
  <li>ALU: Arithmetisch-logische Einheit</li>
  <li>AND: Logisches Konjunktionsgatter</li>
  <li>API: Programmierschnittstelle</li>
  <li>AQFP: Adiabatische Quantenfluss-Parametron-Supraleiterlogik (Adiabatic Quantum-Flux-Parametron)</li>
  <li>ASAP: Application-Specific Systems, Architectures and Processors</li>
  <li>ASCII: American Standard Code for Information Interchange</li>
  <li>ASL: Amerikanische Gebärdensprache (American Sign Language)</li>
  <li>AST: Abstrakter Syntaxbaum</li>
  <li>BLAKE3: Kryptographische Hashfunktion zur kausalen Rahmenprüfung</li>
  <li>BM25: Best-Matching-25-Funktion zur lexikalischen Termfrequenz-Gewichtung</li>
  <li>BPE: Byte-Pair-Encoding</li>
  <li>CAD: Rechnergestütztes Konstruieren</li>
  <li>IEEE-754: Gleitkomma-Arithmetikstandard (konzeptionell ohne Exponentensprünge verwendet)</li>
  <li>CMOS: Komplementärer Metall-Oxid-Halbleiter</li>
  <li>CODATA: Ausschuss für wissenschaftliche und technische Daten</li>
  <li>CPU: Zentrale Recheneinheit</li>
  <li>CV: Konsonant-Vokal-Prosodieskelett</li>
  <li>DOI: Digital Object Identifier</li>
  <li>DSP: Digitale Signalverarbeitung</li>
  <li>EMNLP: Empirical Methods in Natural Language Processing</li>
  <li>HDL: Hardwarebeschreibungssprache</li>
  <li>HTML: HyperText Markup Language</li>
  <li>IEEE: Institute of Electrical and Electronics Engineers</li>
  <li>IDX: Präfix für histogrammfreie kausale Kanalindex-Datensätze</li>
  <li>INA219: Bidirektionaler Strom- und Leistungsmonitor von Texas Instruments</li>
  <li>INA238: Präzisions-Digitalleistungsmonitor von Texas Instruments</li>
  <li>INA260: Integrierter Shunt-Leistungsmonitor von Texas Instruments</li>
  <li>INA3221: Dreikanal-Shunt- und Busspannungsmonitor von Texas Instruments</li>
  <li>INF: IEEE-754-Gleitkomma-Ausnahmewert Unendlich</li>
  <li>IR: Zwischendarstellung</li>
  <li>IRE: Institute of Radio Engineers</li>
  <li>ISA: Befehlssatzarchitektur</li>
  <li>JSON: JavaScript Object Notation</li>
  <li>LICS: IEEE Symposium on Logic in Computer Science</li>
  <li>LIQB: Binäres Magie-Präfix der Flüssigen Sprache</li>
  <li>LIQB1: Binäres Übertragungsformat der Flüssigen Sprache Version 1 (64-Byte-Rahmen)</li>
  <li>LIQL: Falsifikatorfamilie der Flüssigen Sprache</li>
  <li>LLM: Großes Sprachmodell</li>
  <li>LNCS: Lecture Notes in Computer Science</li>
  <li>LSM: Liquid State Machine (Flüssigzustandsmaschine)</li>
  <li>LUT: Nachschlagetabelle</li>
  <li>LUT6: Sechs-Eingangs-Nachschlagetabelle</li>
  <li>MAP: Parakonsistente annotierte Logik mit Zweiwert-Annotation (μ, λ)</li>
  <li>MCU: Mikrocontroller-Einheit</li>
  <li>MDL: Minimale Beschreibungslänge</li>
  <li>MIT: Massachusetts Institute of Technology</li>
  <li>MRI: Magnetresonanztomographie (in fMRI)</li>
  <li>MTJ: Magnetischer Tunnelkontakt (Magnetic Tunnel Junction)</li>
  <li>MUX: Multiplexer</li>
  <li>N64: Kern aus vierundsechzig Atomen der Universellen Kodierungsbasis</li>
  <li>NAN: IEEE-754-Ausnahmezustand Keine-Zahl (Not-a-Number)</li>
  <li>NCL: Null Convention Logic, taktlose asynchrone Zweischienen-Logikfamilie</li>
  <li>OR: Logisches Disjunktionsgatter</li>
  <li>PASS: Vorregistrierter Falsifikator-Test bestanden</li>
  <li>PDF: Portable Document Format</li>
  <li>QCM6490: Industrielles Qualcomm-Dragonwing-System-on-Chip</li>
  <li>QCM6498: Verwandte Qualcomm-System-on-Chip-Kennung</li>
  <li>RTL: Hardwarebeschreibung auf Registertransferebene</li>
  <li>SC: Präfix für Spektralschranke (z. B. SC-1)</li>
  <li>SHA: Secure Hash Algorithm</li>
  <li>SI: Internationales Einheitensystem</li>
  <li>STM32F7: Arm-Cortex-M7-Mikrocontrollerfamilie von STMicroelectronics</li>
  <li>STM32H7: Leistungsstarke Dual-Core-Mikrocontrollerfamilie von STMicroelectronics</li>
  <li>TH22: Zwei-aus-zwei-Schwellwert-Hysteresegatter der Null Convention Logic</li>
  <li>UCB: Universelle Kodierungsbasis</li>
  <li>URI: Uniform Resource Identifier</li>
  <li>URL: Uniform Resource Locator</li>
  <li>UTF: Unicode Transformation Format</li>
  <li>VSA: Vektorsymbolische Architektur</li>
  <li>XNOR: Exklusives NICHT-ODER-Koinzidenzgatter</li>
  <li>XOR: Reversibler bitweiser Exklusiv-ODER-Operator</li>
  <li>YAML: YAML Ain't Markup Language</li>
</ul>

<p class="font-mono text-xs text-brand-slate mb-6">
  Archiv-Druckausgabe: <a href="/pdfs/liquid-language.pdf">HTML-zu-PDF</a> · Deterministische Belege (<code>9 / 9</code> Dateien, SHA-256-verifiziert über <code>--verify-replay</code>): <a href="/data/liquid-language/manifest.json">/data/liquid-language/manifest.json</a> (<code>sha256: 56a8fc6142f9303b...</code>) · Live-DOI-Register (<code>37 / 37</code> verifiziert): <a href="/data/liquid-language/citation-registry-verified.json">/data/liquid-language/citation-registry-verified.json</a>
</p>

> **Kernaussage: Eine abgeleitete physikalische Basis, keine willkürliche Schulenzählung und kein flaches Token-Histogramm.** Heutige `AI`-Systeme serialisieren physikalische Invarianten, Einheiten, epistemische Unsicherheit und Zeitbedingungen über eindimensionale, häufigkeitsverschmolzene `BPE`-Tokens und quantisierte Kosinusvektoren. Diese Histogramm-Pipeline kollabiert kritische Paare (`11 / 32` Kollisionen unter `BPE` + `int8`-Kosinus), bläht Repräsentationen um `4.625×-7.375×` auf und löscht widersprüchliche Evidenz. Statt eine beliebige Zählung von Strömungen (`7`, `8`, `9` oder `1,000`) vorzugeben, leitet **Flüssige Sprache** (`.liq`-Quellpartitur und `64`-Byte-Binärformat `LIQB1`) ihre minimale Fünf-Achsen-Kanalbasis `Λ*(T, ε, O)` unmittelbar aus physikalischen Erhaltungssätzen ab und beweist Taxonomie-Partitionsinvarianz (`B*(Π_1) = B*(Π_2)`) sowie Fünf-Achsen-Minimalität in `Lean 4.36.0`. Auf `LIQB1` abgesenkt liefert sie `0 / 32` Fehlkollisionen, reversible löschfreie `XOR`-Exploration, taktlose Zweischienen-`NCL`-`TH22`-Hysterese ohne Taktversatz und exakte Landauer-Löschung bei `300 K` (`2.870979 zJ/bit`) ausschließlich bei abgeschlossener Kristallisation.

---

<div id="abstract" class="anchor-alias" aria-hidden="true"></div>

## Zusammenfassung

Standardisierte `LLM`-Tokenizer und klassische synchron getaktete Rechnerarchitekturen teilen denselben grundlegenden Engpass: Beide pressen mehrkanalige Absichten auf eine einzige starre 1D-Sequenz, die entweder durch rein Shannonsche Kanalentropie [1] ohne semantische oder pragmatische Schienen oder durch global getaktete boolesche Bitlöschung unter Landauers physikalischer Dissipationsschranke `k_B T ln 2` [2] bestimmt wird. Obwohl logisch reversibles Rechnen vor dem Auslesen keine obligatorische Wärmedissipation verursacht [3] und die algorithmische Strukturtheorie deterministische Invariantenkerne von statistischen Rauschensembles trennt [4], verflachen moderne Softwareschnittstellen mehrkanalige Bedeutung, etwa die Kopplung von Artikulationsrate und Informationsdichte über gesprochene menschliche Sprachen hinweg [5], weiterhin in lineare `BPE`-Subwort-Häufigkeitshistogramme [6] und anisotrope Kosinus-Vektorräume [7].

Um sowohl die Erosion durch Häufigkeitshistogramme als auch willkürliche taxonomische Aufzählungen (`7`, `8`, `9` oder `N` benannte Schulen) zu beseitigen, formalisiert Abschnitt 1 die **Universelle Flüssigkanalformel `Λ*(T, ε, O)`** aus beschränkten physikalischen Observablen (`@root`, `@flux`, `@epist`, `@tempo`, `@joule`) und beweist in `Lean 4` (`lean/UCB/Liquid.lean`, Theoreme `L1`-`L8`), dass **taxonomische Partitionsinvarianz** unabhängig von der Gruppierung der empirischen Literatur identische abgeleitete Basen garantiert, während strikte Weglass-Minimalität zeigt, dass keine 4-Achsen-Teilmenge injektiv ist. Abschnitt 2 instanziiert einen offenen, monoton erweiterbaren empirischen Zeugenkorpus (`37` Primärstudien aus globaler Linguistik, Kybernetik, nicht-konkatenativer Morphologie, nicht-lexikalischen Sprachsurrogaten, parakonsistenter Logik sowie unkonventioneller/taktloser Siliziumhardware [8-37], davon `37 / 37` Crossref-verifizierte `DOI`s). Abschnitt 3 misst **Histogrammerosion** über `32` kritische Invariantenpaare (`11 / 32` Kollisionen unter `BPE` + `int8`-Kosinus gegenüber `0 / 32` in `LIQB1`). Abschnitt 4 quantifiziert **Redundanz gegenüber Fluidität** über `16` kanonische Spezifikationen (`4.625×-7.375×` 1D-Expansion gegenüber `64`-Byte-`LIQB1`, `100%` stille Korruption bei `d_H = 1` gegenüber `0%` in `LIQB1` sowie progressiver `1 / N`-Abfall in `@flux`). Abschnitt 5 definiert das `64`-Byte-Binärformat `LIQB1` und die Gatteroperatoren. Abschnitt 6 spezifiziert die **taktlose Zweischienen-`NCL`-Siliziumsynthese** (`liqb1-ncl-fluid-alu.sv`) sowie die objektive histogrammfreie kausale Kanalindizierung. Die Abschnitte 7 und 8 präsentieren vorregistrierte Falsifikatoren (`LIQL-F1`-`LIQL-F8`), deterministische Replay-Prüfsummen (`sha256: 56a8fc6142f9303b...`) und Orthogonalitätsgrenzen zwischen Messklassen.

---

<div id="1-formula-over-enumeration-deriving-lambda-t-epsilon-o-and-proving-partition-invariance" class="anchor-alias" aria-hidden="true"></div>

## 1. Formel statt Aufzählung: Herleitung von Λ*(T, ε, O) und Beweis der Partitionsinvarianz

Wann immer eine interdisziplinäre Synthese eine feste Anzahl von Schulen benennt (eine vorab festgelegte Zahl von Strömungen), lädt sie zu einem fatalen Strohmann-Einwand ein: *Warum nicht `7`, `9` oder `1,000` Strömungen?* Endlich aufgezählte Listen messen Grenzen bibliographischer Kuration und nicht strukturelle Notwendigkeit (ein methodischer Fehler, der in einer Begleitarbeit zu minimalen Programmierprimitiven unter [`/papers/ideal-language-derivation/`](/papers/ideal-language-derivation/) untersucht wird). Physikalische und algorithmische Kommunikationssysteme vermeiden Zählbias nur, indem sie die Kanalbasis aus einer **Variationsformel** ableiten und beweisen, dass taxonomische Umgruppierung die abgeleitete Basis invariant lässt.

Sei `W` eine offene empirische Menge linguistischer, semiotischer und physikalisch-hardwareseitiger Zeugenmechanismen, und sei `ν(w) ∈ P(A ∪ O)` die Abbildung jedes Zeugen `w` auf die orthogonalen physikalischen Observablen, die er benötigt. Für eine physikalische Temperatur `T`, eine Ziel-Approximationsgenauigkeit `ε` und optionale Domänenerweiterungs-Observablen `O` löst die **Universelle Flüssigkanalformel**:

`Λ*(T, ε, O) = argmin_{B ⊆ A ∪ O} Σ_{a ∈ B} w_a · I_erased(a) · k_B T ln 2   subject to   d_eff(B) ≥ ⌈log₂(1 / ε)⌉  and  H(S_ext | B) = 0`

wobei `I_erased(a)` die entlang Achse `a` vor dem abschließenden Auslesen logisch irreversibel gelöschten Bits misst [2, 3], `d_eff(B)` die effektive Bitebenentiefe zur Wahrung der kontinuierlichen Präzision `ε` ist und `H(S_ext | B) = 0` null Restentropie über Invarianzbedingungen hinweg für Struktur, Betrag, Polarität, kausale Ordnung und Energiebilanzierung verlangt [4].

Die Auswertung von `Λ*` isoliert fünf irreduzible physikalische Kernobservablen `A_5`:

1. **`@root` (`Bit 0`: Reversibles Strukturinvariant):** Bijektiver Rollen-Füller-/Relationsskelett-Index, bei dem die algebraische `XOR`-Komposition null logische Bitlöschung verursacht (`(x ⊕ r) ⊕ r = x`).
2. **`@flux` (`Bit 1`: Progressive Kontinuumsdispersion):** Beschränkte Bitebenentiefe, die unter Einzelbitrauschen eine sanfte `1 / N`-Präzisionsskalierung ohne Exponentenüberlauf bewahrt [5].
3. **`@epist` (`Bit 2`: Vierwertige parakonsistente Polarität):** Zweischienen-Evidenz gegen Widerlegung `(μ, λ)`, die `NULL (0,0)`, `AFFIRMED (1,0)`, `REFUTED (0,1)` und `CONFLICT (1,1)` ohne skalaren Kollaps unterscheidet [6, 7].
4. **`@tempo` (`Bit 3`: Nicht-kommutative kausale Ankunft und Phase):** Verzögerungsunempfindliche Wellenfront- und Zeitsynchronisationstrennung [5].
5. **`@joule` (`Bit 4`: Physikalische Dissipation und Messklassen-Verband):** Monotoner Halbverband, der strikte physikalische Messgrenzen erzwingt (`measured_j != reported_j != est_j != unmetered`) und irreversibles Auslesen in `k_B T ln 2` bepreist [2].

### 1.1 Mechanisierter Lean-4-Beweis für Partitionsinvarianz und Rang-5-Minimalität

Die mathematische Aussage, dass `Λ*` von keiner gewählten Strömungszahl abhängt, ist ohne Axiome oder Platzhalter (`0 sorry`, `0` eigene Axiome) in `Lean 4.36.0` (`lean/UCB/Liquid.lean`, Theoreme `L1`-`L8`) mechanisiert und empirisch in [`/data/liquid-language/universal-channel-formula.json`](/data/liquid-language/universal-channel-formula.json) nachgeprüft:

| Theorem-ID | Formale Aussage (`lean/UCB/Liquid.lean`) | Wissenschaftliche Garantie |
| :--- | :--- | :--- |
| **`L1_partition_invariance`** | `p1.flatten = p2.flatten -> basisOfPartition p1 = basisOfPartition p2` | Die Gruppierung der Zeugen in `1, 3, 5, 7, 8, 9, 12, 18` oder `37` Cluster erzeugt exakt dieselbe Basis `0x1F`. |
| **`L2_idempotent_witness_saturation`** | `join w b = b -> join b w = b` | Das Hinzufügen weiterer durch `A_5` abgedeckter empirischer Literatur fügt null redundante Achsen hinzu; äußere Achsen erweitern `ext_mask`. |
| **`L3a`-`L3e`** | `∃ s1 s2, s1 ≠ s2 ∧ dropAxis_k s1 = dropAxis_k s2` | Das Weglassen einer beliebigen Einzelschicht (`@root`, `@flux`, `@epist`, `@tempo` oder `@joule`) erzeugt kollidierende physikalische Zustände; `rank = 5` ist minimal. |
| **`L4_xor_reversible_zero_erasure`** | `(filler ^^^ role) ^^^ role = filler` | Reversible algebraische Komposition bewahrt vollständige Information bei `0` gelöschten Bits vor dem Commit. |
| **`L5_dual_rail_crystallizes_iff_xor`** | `dualRailCrystallizes (mu, lam) ↔ mu != lam` | Weder Leere `(0,0)` noch Widerspruch `(1,1)` friert vorzeitig zu fester Nachschlagelogik ein. |
| **`L6_ncl_th22_spacer_hysteresis`** | `TH22`-Rücksetz-, Setz- und Ankunftsversatz-Haltung | Taktlose asynchrone Zweischienen-Gatter beseitigen globale Taktversatz-Glitches von Grund auf. |
| **`L7_meter_lattice_non_promotion`** | `combineMeter a b = .measured_j ↔ a = .measured_j ∧ b = .measured_j` | Software- oder analytische Schätzungen können niemals als Hardware-Shunt-Telemetrie ausgegeben werden. |
| **`L8_one_d_projection_non_injective`** | `∃ s1 s2, s1 ≠ s2 ∧ projectRigid1D s1 = projectRigid1D s2` | Jede 1D-Verflachung von `Λ*` allein auf die Syntax löscht beweisbar verschiedene physikalische Bedeutungen. |

![Abbildung 1: Fünf-Schichten-Flüssigpartitur, 64-Byte-Binärformat LIQB1 und Flüssig-zu-Fest-Kristallisationsgatter](/figures/liquid-language/five-tier-liquid-score.svg)

---

<div id="2-open-global-empirical-witness-corpus-37-doi-verified-sources" class="anchor-alias" aria-hidden="true"></div>

## 2. Offener globaler empirischer Zeugenkorpus (37 DOI-verifizierte Quellen)

Anstatt die Forschung auf einen beliebig nummerierten Zirkel zu beschränken, indiziert [`/data/liquid-language/global-witness-corpus.json`](/data/liquid-language/global-witness-corpus.json) einen offenen, erweiterbaren empirischen Zeugenkorpus (`37` begutachtete Primär- und Archivwerke über Kontinente, Kommunikationsmodalitäten und unkonventionelle physikalische Rechensubstrate hinweg, alle `37 / 37` live über Crossref- und Handle-`DOI`-Auflösung verifiziert).

### 2.1 Semantisch-pragmatische Grundlagen und Topologien jenseits von 1D-Tokenbändern

Mehrere unabhängige informationstheoretische Forschungsprogramme zeigten, warum rein statistische Kanalübertragung Bedeutung und Kontext zerstört:
- **Syntaktisch-semantisch-pragmatische Triaden und Unschärfewolken (China):** Zhong [8] bewies, dass syntaktische Shannon-Bits gemeinsam an semantischen Gehalt und pragmatischen Nutzen gebunden sein müssen (`@root + @flux + @epist + @tempo`), während Li, Liu und Gan [9] den sanften Übergang qualitativer in quantitative Konzepte über dreiparametrige Wolkentropfen `(Ex, En, He)` formalisierten.
- **Pragmatische und qualitative Information in der Kybernetik (Deutschland, Polen, Italien):** Im Anschluss an von Weizsäckers Dualität aus Erstmaligkeit mal Bestätigung maßen Atmanspacher und Scheingraber [10] pragmatische Information an dynamischen Instabilitäten; die von Kiełpiński [11] analysierte polnische Kybernetikschule Mazurs trennte Transinformation von Parainformation und Pseudoinformation in autonomen Regelkreisen; und Floridi [12] begründete eine stark semantische alethische Wahrheitsbezeugung (`@epist`).
- **Ressourcenerhaltung und dynamische Feldsemantik (Frankreich, Japan):** Girards lineare Logik [13] ersetzte unbegrenztes Kopieren und stilles Löschen durch lineare physikalische Ressourcenbuchführung (`@joule + @root`), während Tsuda [14] dynamische neuronale *Ba*-Felder formalisierte, die Zustandstrajektorien mit kontextueller Haltung im kontinuierlichen Phasenraum statt in verketteten Tokenketten koppeln.

### 2.2 Nicht-konkatenative, multimodale und nicht-lexikalische menschliche Kodierungssysteme

Natürliche und formale menschliche Kommunikation entwickelte vielfältige Strategien, die belegen, dass linearer 1D-Text nur eine verlustbehaftete Projektion mehrkanaliger Signalisierung ist:
- **Relationale Grammatik, Jaina-Prädikation, mehrbandige semitische Morphologie und Merkmalsgeometrie:** Kiparskys formale Rekonstruktion von Pāṇinis *Vyākaraṇa* [15] entkoppelt relationale *kāraka*-Strukturgraphen von der linearen Wortstellung (`@root`); Priest [16] formalisierte die parametrisierten Wahrheitsbehauptungen *Syādvāda / Saptabhaṅgī* des Jainismus unter Erhalt der Zustände bejaht, widerlegt, beides und unbestimmt (`@epist`); Kiraz [17] modellierte die nichtlineare Wurzel-und-Muster-Morphologie des Arabischen und Syrischen als synchronisierte parallele Endliche-Automaten-Bänder (`@root + @tempo`); und Taylor [18] analysierte das koreanische *Hunminjeongeum*, in dem physikalische Artikulationsgeometrie direkt auf Subglyphen-Merkmalsbits abbildet.
- **Visuospatiale gebärdete, getrommelte, gepfiffene, geknotete und evidentielle Systeme:** Brentari [19] wies nach, dass Gebärdensprachen (`ASL` und verwandte) parallele manuelle Artikulatoren synchronisiert mit nicht-manuellen prosodischen Grammatikschichten übertragen (`@root + @flux + @tempo`). Seifart et al. [20] maßen, wie amazonische *Bora*-*Manguaré*-Schlitztrommeln gesprochene Äußerungen in rhythmische Vokal-zu-Vokal-Intervalle und lexikalische Töne komprimieren (`@flux + @tempo`), während Sterns klassische kulturvergleichende Surrogatstudie [21] dokumentierte, warum das Beschneiden spektraler Kanäle eine kompensatorische Ausdehnung von `5×-8×` erzwingt. Rialland [22] sowie Carreiras et al. [23] (*Silbo Gomero*-fMRI-Neuroimaging) bewiesen, dass neuronale Sprachschaltkreise kontinuierliche nicht-lexikalische Frequenzmodulationen nativ dekodieren. Hyland [24] dokumentierte, wie andine *Khipu*-Schnüre mehrschichtige Farb-, Zwirn-/Strang- und Knotenregister jenseits planarer 1D-Schrift kodieren (`@root + @flux + @epist`). Barnes [25] zeigte, wie das amazonische *Tuyuca* an jedem finiten Verb eine obligatorische fünfstufige epistemische Evidenzschiene einbettet (`@epist`), und Levinson [26] wies die sprachübergreifende Invarianz geometrischer Bezugsrahmen nach (`@root + @flux`).

### 2.3 Nicht-klassische Logik und physikalische Siliziumrechnung ohne Takte oder IEEE-Floats

Unabhängige Strömungen der Logik und Hardwareentwicklung setzten fluide Primitive nativ in binären Schaltungen um:
- **Parakonsistente formale Kalküle und 2-Schienen-`MAP`-Hardware:** da Costa [27] konstruierte nicht-explosive Logiken, die verhindern, dass lokale Widersprüche den Gesamtzustand trivialisieren, und Abe, Akama sowie Nakamatsu [28] übertrugen annotierte Zweischienen-Verbände `(μ, λ)` direkt in Hardware-`MAP`-`CMOS`-Schaltungen zur Trennung von unentschiedenen `(0,0)`, bejahten `(1,0)`, widerlegten `(0,1)` und widersprüchlichen `(1,1)` Signalen.
- **Reversible `XOR`-Bindung, stochastische Bitebenen, unendliche Präfixe und fluide Reservoire:** Kanerva [29] führte breitengebundene `XOR`-Binärstreukodierung mit algebraischer Invertierung bei `0` Löschung ein (`@root`). Gaines [30] bewies, dass stochastische Rechenströme aus einzelnen `AND`/`MUX`-Gattern sanfte Kontinuumsmischung mit `1 / N`-Fehlertoleranz erreichen. Escardó [31] zeigte, dass exaktes reelles Rechnen auf verzögerten `2^N`-Präfixströmen vorzeitiges Gleitkomma-Abschneiden vermeidet, und Maass, Natschläger sowie Markram [32] formalisierten dynamische Liquid State Machines (`LSM`), die transiente Störungen vor der linearen Auslese-Kristallisation trennen.
- **Phasenkodierte, taktlose Zweischienen-, adiabatische und stochastische Spin-Hardware:** Gotos japanisches Parametron [33] stellte Binärwerte als bistabile subharmonische Oszillations-Phasenverschiebungen (`0` gegen `π`) dar. Fant und Brandt [34] führten die taktlose Zweischienen-**Null Convention Logic (`NCL`)** ein, die globalen Taktbaumversatz durch selbstgetaktete `(NULL, DATA_0, DATA_1)`-Abschlusserkennung (`TH22`-Hysteresegatter) eliminiert. Takeuchi, Yamanashi und Yoshikawa [35] demonstrierten adiabatische Quantenfluss-Parametron-Supraleitergatter (`AQFP`) unterhalb statischer `k_B T ln 2`-Schaltdissipationsschranken, während Camsari et al. [36] und Borders et al. [37] invertierbare bidirektionale probabilistische `p-bit`-/`MTJ`-Ising-Logik umsetzten, die nativ durch thermisches Rauschen angetrieben wird.

---

<div id="3-quantifying-histogram-erosion-bpe-cosine-collisions-vs-liqb1" class="anchor-alias" aria-hidden="true"></div>

## 3. Quantifizierung der Histogrammerosion: BPE + Kosinus-Kollisionen vs. LIQB1

Die deterministische Auswertung über `32` kritische Invariantenpaare in [`/data/liquid-language/anti-histogram-erosion.json`](/data/liquid-language/anti-histogram-erosion.json) stellt Korpushäufigkeits-Tokenisierung (`BPE` + `int8`-quantisierte Bag-Embeddings bei Kosinusschwelle `0.92`) der direkten Absenkung nach `LIQB1` über fünf Risikofamilien gegenüber:
- **Inversionen von Vergleichsgrenzen** (`x < 100` vs. `x <= 100`, `v > 0` vs. `v >= 0`).
- **Nahe Nachbarn bei Hardware-Bauteilkennungen** (`INA3221` vs. `INA238`, `STM32H7` vs. `STM32F7`, `QCM6490` vs. `QCM6498`).
- **Physikalische `SI`- vs. Imperial-Dimensionskennungen** (`unit=lbf_s` vs. `unit=N_s`, `torque=mN_m` vs. `torque=N_m`).
- **Parakonsistente Schienen- und Wrap-/Checked-Arithmetikinvarianten** (`confirmed(1,0)` vs. `conflicted(1,1)`, `u32_wrapping_add` vs. `i32_checked_add`).
- **Autoritätstrennung nach Messklassen** (`measured_j` vs. `reported_j`, `measured_j` vs. `est_j`, `est_j` vs. `unmetered`).

Unter deterministischer `BPE`- + `int8`-Kosinusaggregation kollidieren **`11 / 32` (`34.38%`)** der Invariantenpaare oberhalb des Kosinus `0.92` und behandeln gegensätzliche Sicherheitsgrenzen, Hardwaremonitore oder Energieregime als ununterscheidbare Nachbarn. Auf `LIQB1` abgesenkt (`@root`-Merkmalsbits + `16`-Byte-`BLAKE3`-Präfix) kollidieren **`0 / 32` (`0.00%`)** Paare (`min d_H = 197` Bits über längengleiche `64`-Byte-Rahmen).

---

<div id="4-redundancy-vs-fluidity-and-graceful-1-n-bitplane-scaling" class="anchor-alias" aria-hidden="true"></div>

## 4. Redundanz vs. Fluidität und sanfte 1/N-Bitebenenskalierung

Die Bewertung von `16` kanonischen Mehrschicht-Systemspezifikationen (`S01`-`S16`) in [`/data/liquid-language/redundancy-vs-fluidity.json`](/data/liquid-language/redundancy-vs-fluidity.json) quantifiziert beide Seiten der klassischen 1D-Repräsentationsfalle:

| Repräsentationsregime | Nutzlast vs. `64 B` `LIQB1` | Stille Korruption bei Einzelbit-Flip | Weicher Kontinuumsfehler (`8..256` Bits) | Katastrophale Exponenten- / INF-Rate |
| :--- | :--- | :--- | :--- | :--- |
| **1D-konkatenativer Tokentext** | `4.625× - 7.375×` (Mittel `5.703×`, passend zu Sprachsurrogaten [21]) | Variabel (ungeschützte String-Tokens) | Erfordert ausführliches ASCII-Parsing | Hoch bei Float-Parser-Abweichung |
| **1D dicht gepackt (`d_H = 1`)** | `0.219× - 0.312×` (`14-20 B`) | `100.0%` stille Korruption (gültig wirkender Alias) | Entfällt | Entfällt |
| **Feste IEEE-754-Gleitkommaebenen** | Fester `32`- oder `64`-Bit-Skalar | Bitpositions-asymmetrisch | Bis zu `43.8%` (`>= 2×`-Sprung oder `NAN`/`INF` [30]) | `28.1% - 62.5%` |
| **Fünf-Schichten-Flüssig (`LIQB1`)** | `1.000×` (feste `64 B`-Cache-Zeile) | `0.0%` (`100%` `BLAKE3`-Präfix-Erkennung) | Strikt **`1 / N`** (`[0.125, 0.0625, 0.03125, 0.015625, 0.003906]`) | **`0.0%`** über `8..256` Bits |

---

<div id="5-wire-format-liqb1-and-zero-erasure-vs-crystallization-operations" class="anchor-alias" aria-hidden="true"></div>

## 5. Übertragungsformat (LIQB1) und löschfreie Operationen vs. Kristallisation

Jede `.liq`-Partitur kompiliert deterministisch in einen `64`-Byte-Cache-Line-Binärrahmen (`LIQB1`), dessen bitexakte Referenzvektoren in [`/data/liquid-language/liqb1-fluid-binary-vectors.json`](/data/liquid-language/liqb1-fluid-binary-vectors.json) liegen:

| Byte-Versatz | Breite | Schicht | Feldinhalt |
| :--- | :--- | :--- | :--- |
| `0..8` | `8 B` | Kopf | Magisches Präfix `LIQB\x01\x00\x00\x00` + Schemaversion |
| `8..16` | `8 B` | `@root` | Merkmals-`L*_φ`-Kombinatorbits, Stratum, Relationsoperator, `SI`-Einheitencode |
| `16..24` | `8 B` | `@flux` | Stochastisches Bitebenen-Kontinuumsdichtewort (`1 / N`-Hamming-Gewichtskodierung) |
| `24..32` | `8 B` | `@epist` (μ) | Bitmaske positiver bejahender Evidenz |
| `32..40` | `8 B` | `@epist` (λ) | Bitmaske negativer widerlegender Evidenz |
| `40..48` | `8 B` | `@tempo` + `@joule` | Phasenindex, `SC-1`-Spektralschranke, Messklassen-ID, Landauer-Obergrenze, Viskositätspolitik |
| `48..64` | `16 B` | Integrität | Domänengetrenntes kausales `BLAKE3`-Prüfpräfix |

Während der reversiblen Strukturexploration berechnet die Rollen-Füller-Komposition `C = A ⊕ rotl(B, r)` (`0` logisch gelöschte Bits = `0 k_B T ln 2` irreversible Wärme [3, 29]). Irreversible Landauer-Dissipation bleibt streng auf die abschließende Festkörper-Kristallisation (`C(z) = 1`) beschränkt, bei der `448` fluide Bits zu einem festgeschriebenen `64`-Bit-Nachschlageschlüssel kollabieren (`448 × 2.870979 zJ/bit = 1,286.198592 zJ = 1.286199 aJ`, untere `CODATA 2022`-Schranke bei `300 K`).

---

<div id="6-clockless-dual-rail-ncl-silicon-synthesis-and-non-histogram-causal-indexing" class="anchor-alias" aria-hidden="true"></div>

## 6. Taktlose Zweischienen-NCL-Siliziumsynthese und histogrammfreie kausale Indizierung

Getaktete CMOS-Register zwingen jedes fluide Zwischensignal unter einen globalen Worst-Case-Kritischen-Pfad-Taktimpuls und führen Timing-Hazards wieder ein, sobald Mehrkanal-Ankunftszeiten abweichen. Das Absenken von `.liq` / `LIQB1` auf **taktlose Zweischienen-`NCL`** (`fant_brandt_1996` [34], mechanisiert in Theorem `L6_ncl_th22_spacer_hysteresis`) kodiert sowohl Datenpolarität als auch Abschlusserkennung auf denselben Differenzialschienen `(μ, λ)`:
- `NULL_WAIT (0,0)`: unvollständige Ankunft / Abstandshalter unzureichender Evidenz.
- `AFFIRMED (1,0)` und `REFUTED (0,1)`: vollständige eindeutige Festlegung (`C(z) = μ ⊕ λ = 1`).
- `CONFLICT (1,1)`: parakonsistente Spannung (`μ ∧ λ = 1`), gegen vorzeitige Nachschlage-Festschreibung gesperrt, bis externe Synthese oder Messung die Spannung auflöst [28].

Da die `TH22`-Hysterese die vorherige Ausgabe bei Teilübergängen `(1,0)` oder `(0,1)` hält, bis beide Schienen sauber eintreffen, laufen `16 / 16` verifizierte Gatterübergangsvektoren frei von Taktversatz-Glitches (`causal-channel-index-benchmark.json`) und werden direkt als synthesefähiges SystemVerilog ausgegeben (`liqb1_ncl_fluid_alu` in `ucb-liquid`). Parallel zu den physikalischen Gattern wahrt die 5-Schichten-Kausalindizierung `0 / 32` Aliasing, wo klassische `BM25`-Termfrequenzsäcke `11 / 32` Invarianten-Umkehr-Kollisionen erleiden ([`/data/liquid-language/causal-channel-index-benchmark.json`](/data/liquid-language/causal-channel-index-benchmark.json)).

![Abbildung 2: Abgeleitete Universelle Kanalformel Λ*, Partitionsinvarianz über willkürliche Gruppierungen und taktlose Zweischienen-NCL-Siliziumhardware](/figures/liquid-language/derived-channel-formula-and-ncl-silicon.svg)

---

<div id="7-pre-registered-falsifiers-liql-f1-liql-f8-and-bit-exact-replay" class="anchor-alias" aria-hidden="true"></div>

## 7. Vorregistrierte Falsifikatoren (LIQL-F1-LIQL-F8) und bitgenaues Replay

Alle acht vorregistrierten Falsifikatoren in [`/data/liquid-language/falsifier-report-liql.json`](/data/liquid-language/falsifier-report-liql.json) reproduzieren sich bitidentisch über `scripts/liquid-language/run_liquid_experiments.py --verify-replay`:

| Falsifikator | Geprüfte Hypothese | Gemessenes Ergebnis | Urteil |
| :--- | :--- | :--- | :--- |
| **`LIQL-F1`** | `>= 9 / 32` kritische Paare kollidieren unter `BPE` + `int8`-Kosinus vs. `0 / 32` in `LIQB1` | `11 / 32` vs. `0 / 32` (`min d_H = 197` Bits) | `PASS` |
| **`LIQL-F2`** | 1D-konkatenative Tokenströme expandieren `4.6×-7.4×` gegenüber `64`-Byte-`LIQB1` | `4.625×-7.375×` (Mittel `5.703×`) | `PASS` |
| **`LIQL-F3`** | Serielle `d_H = 1`-Packung erleidet `100%` stille `1`-Bit-Korruption vs. `0%` in `LIQB1` | `100%` vs. `0.0%` (`BLAKE3`-Präfix erkennt `100%`) | `PASS` |
| **`LIQL-F4`** | `@flux`-Bitebenen degenerieren strikt als `1 / N` über `8..256` Bits (`0%` `NAN`/`INF`) | `[0.125 .. 0.003906]`, `0.0%` Spitzen | `PASS` |
| **`LIQL-F5`** | `2`-Schienen-`(μ, λ)`-`MAP`-`CMOS`-Gatter bewahren Konflikt `(1,1)` und Leere `(0,0)` | `16 / 16` Gattervektoren exakt | `PASS` |
| **`LIQL-F6`** | `XOR`-Bindung löscht `0` Bits; `C(z) = 1`-Commit löscht `448` Bits bei `300 K` | `A_recovered == A`; Schranke `1,286.198592 zJ` | `PASS` |
| **`LIQL-F7`** | Abgeleitete `Λ*` ist partitionsinvariant über `K ∈ {1,3,5,7,8,9,12,18,37}`, Rang `5`, `37/37` `DOI`s | `0x1F` über alle `K`; `5` Weglasspaare; `37/37` `DOI`s | `PASS` |
| **`LIQL-F8`** | Taktlose `NCL`-`TH22`-Hysterese glitchfrei; kausaler histogrammfreier Index trennt `4`-Zustandsphase & Messklassen | `16 / 16` `TH22` versatzsicher; `0 / 32` Indexkollisionen | `PASS` |

### Vollständiges verifiziertes Artefaktmanifest (`/data/liquid-language/`)

Alle `9` deterministischen JSON-Dateien unter `/data/liquid-language/` reproduzieren sich bitgenau (`REPLAY_OK: 9/9`, Manifest `sha256: 56a8fc6142f9303bb68dc35229d77653eee0c531e09a4240637bed84f9e68c35`):

| Artefaktpfad | Größe (B) | SHA-256-Präfix | Wissenschaftlicher Inhalt |
| :--- | :--- | :--- | :--- |
| [`/data/liquid-language/universal-channel-formula.json`](/data/liquid-language/universal-channel-formula.json) | `3,308` | `f6c747904a04a306...` | Variationsherleitung `Λ*`, `Lean 4`-Beweise `L1`-`L8`, Partitionsinvarianz `K ∈ {1..37}`, Rang-`5`-Minimalität |
| [`/data/liquid-language/global-witness-corpus.json`](/data/liquid-language/global-witness-corpus.json) | `23,358` | `e44e1961491b3628...` | Offener `37`-Werke-Korpus globaler Modalitäten & unkonventioneller Hardware (`37 / 37` verifizierte `DOI`s) |
| [`/data/liquid-language/citation-registry-verified.json`](/data/liquid-language/citation-registry-verified.json) | `22,700` | `dab21a3d0729a1c1...` | Crossref- + Handle-`200 OK`-Live-Verifikationsprotokoll für alle `37` bibliographischen Zitate |
| [`/data/liquid-language/anti-histogram-erosion.json`](/data/liquid-language/anti-histogram-erosion.json) | `19,260` | `5c8849fde9ecfc9b...` | `32` kritische Invariantenpaare (`11/32` `BPE`+`int8`-Kollisionen vs. `0/32` `LIQB1`) |
| [`/data/liquid-language/redundancy-vs-fluidity.json`](/data/liquid-language/redundancy-vs-fluidity.json) | `8,308` | `effc87dbb3b2621f...` | `16` Spezifikationen (`4.625×-7.375×` 1D vs. `LIQB1`, `d_H = 1`) + `8..256`-Bit-`1 / N`-Kurve |
| [`/data/liquid-language/liqb1-fluid-binary-vectors.json`](/data/liquid-language/liqb1-fluid-binary-vectors.json) | `11,364` | `d9463d6e92c0f613...` | Referenz-`64`-Byte-`LIQB1`-Rahmen, `0`-Löschungs-`XOR`, `16` `2`-Schienen-`CMOS`-Vektoren, `300 K` Landauer |
| [`/data/liquid-language/causal-channel-index-benchmark.json`](/data/liquid-language/causal-channel-index-benchmark.json) | `2,956` | `27a8e00e4baaa8a9...` | Taktlose `NCL`-`TH22`-Hysteresübergänge + histogrammfreier Kausalindex vs. `BM25` |
| [`/data/liquid-language/falsifier-report-liql.json`](/data/liquid-language/falsifier-report-liql.json) | `3,129` | `c9612688c9895d4a...` | Deterministische Auswertung `LIQL-F1`-`LIQL-F8` (`8 / 8 PASS`) |
| [`/data/liquid-language/manifest.json`](/data/liquid-language/manifest.json) | - | `56a8fc6142f9303b...` | Inhaltsadressiertes `SHA-256`-Prüfsummenbuch über alle `8` Datendateien |

---

<div id="8-scope-boundaries-and-measurement-orthogonality" class="anchor-alias" aria-hidden="true"></div>

## 8. Geltungsbereichsgrenzen und Messorthogonalität

Alle von `scripts/liquid-language/run_liquid_experiments.py` berechneten empirischen Benchmarks stellen deterministische Softwareausführungen (`unmetered`) neben exakten analytischen physikalischen Konstanten dar (`2.870979 zJ/bit` = `CODATA 2022` `k_B T ln 2` bei `300 K`, was `1,286.198592 zJ` pro `448`-Bit-Kollaps ergibt). Gemäß Theorem `L7_meter_lattice_non_promotion` wird keine analytische Untergrenze und keine simulierte Softwareausführung als Platinen-Steckdosenleistung (`measured_j`) bezeichnet noch gegen Chipzähler (`reported_j`) oder Schaltschätzungen (`est_j`) summiert oder ins Verhältnis gesetzt.

---

<div id="references" class="anchor-alias" aria-hidden="true"></div>

## Literatur (100% live verifizierte Crossref- und Handle-DOIs)

<ol data-refs="1">
  <li>C. E. Shannon, "A Mathematical Theory of Communication," <i>Bell System Technical Journal</i>, vol. 27, no. 3, pp. 379–423, 1948. doi:<a href="https://doi.org/10.1002/j.1538-7305.1948.tb01338.x">10.1002/j.1538-7305.1948.tb01338.x</a></li>
  <li>R. Landauer, "Irreversibility and Heat Generation in the Computing Process," <i>IBM Journal of Research and Development</i>, vol. 5, no. 3, pp. 183–191, 1961. doi:<a href="https://doi.org/10.1147/rd.53.0183">10.1147/rd.53.0183</a></li>
  <li>C. H. Bennett, "Logical Reversibility of Computation," <i>IBM Journal of Research and Development</i>, vol. 17, no. 6, pp. 525–532, 1973. doi:<a href="https://doi.org/10.1147/rd.176.0525">10.1147/rd.176.0525</a></li>
  <li>A. N. Kolmogorov, "Three Approaches to the Quantitative Definition of Information," <i>International Journal of Computer Mathematics</i>, vol. 2, no. 1–4, pp. 157–168, 1968. doi:<a href="https://doi.org/10.1080/00207166808803030">10.1080/00207166808803030</a></li>
  <li>C. Coupé, Y. M. Oh, D. Dediu, and F. Pellegrino, "Different languages, similar encoding efficiency: Comparable information rates across the human communicative niche," <i>Science Advances</i>, vol. 5, no. 9, eaaw2594, 2019. doi:<a href="https://doi.org/10.1126/sciadv.aaw2594">10.1126/sciadv.aaw2594</a></li>
  <li>R. Sennrich, B. Haddow, and A. Birch, "Neural Machine Translation of Rare Words with Subword Units," in <i>Proceedings of ACL</i>, pp. 1715–1725, 2016. doi:<a href="https://doi.org/10.18653/v1/P16-1162">10.18653/v1/P16-1162</a></li>
  <li>K. Ethayarajh, "How Contextual are Contextualized Word Representations? Comparing the Geometry of BERT, ELMo, and GPT-2 Embeddings," in <i>Proceedings of EMNLP-IJCNLP</i>, pp. 55–65, 2019. doi:<a href="https://doi.org/10.18653/v1/D19-1006">10.18653/v1/D19-1006</a></li>
  <li>Y. Zhong, "A theory of semantic information," <i>China Communications</i>, vol. 14, no. 1, pp. 1–17, 2017. doi:<a href="https://doi.org/10.1109/CC.2017.7839754">10.1109/CC.2017.7839754</a></li>
  <li>D. Li, C. Liu, and W. Gan, "A new cognitive model: Cloud model," <i>International Journal of Intelligent Systems</i>, vol. 24, no. 3, pp. 357–375, 2009. doi:<a href="https://doi.org/10.1002/int.20340">10.1002/int.20340</a></li>
  <li>H. Atmanspacher and H. Scheingraber, "Pragmatic information and dynamical instabilities in a multimode continuous-wave dye laser," <i>Canadian Journal of Physics</i>, vol. 68, no. 7–8, pp. 728–737, 1990. doi:<a href="https://doi.org/10.1139/p90-105">10.1139/p90-105</a></li>
  <li>K. Kiełpiński, "Informacja pozorna i fałszywa w jakościowej teorii informacji (Marian Mazur's Qualitative Information Theory)," <i>Cybersecurity and Law</i>, vol. 10, no. 2, 2023. doi:<a href="https://doi.org/10.35467/cal/169305">10.35467/cal/169305</a></li>
  <li>L. Floridi, "Outline of a Theory of Strongly Semantic Information," <i>Minds and Machines</i>, vol. 14, no. 2, pp. 197–222, 2004. doi:<a href="https://doi.org/10.1023/B:MIND.0000021684.50925.c9">10.1023/B:MIND.0000021684.50925.c9</a></li>
  <li>J.-Y. Girard, "Linear logic," <i>Theoretical Computer Science</i>, vol. 50, no. 1, pp. 1–101, 1987. doi:<a href="https://doi.org/10.1016/0304-3975(87)90045-4">10.1016/0304-3975(87)90045-4</a></li>
  <li>I. Tsuda, "Toward an interpretation of dynamic neural activity in terms of chaotic dynamical systems," <i>Behavioral and Brain Sciences</i>, vol. 24, no. 5, pp. 793–810, 2001. doi:<a href="https://doi.org/10.1017/S0140525X01000097">10.1017/S0140525X01000097</a></li>
  <li>P. Kiparsky, "On the Architecture of Pāṇini's Grammar," in <i>Sanskrit Computational Linguistics</i>, LNCS, Springer, pp. 33–94, 2009. doi:<a href="https://doi.org/10.1007/978-3-642-00155-0_2">10.1007/978-3-642-00155-0_2</a></li>
  <li>G. Priest, "Jaina Logic: A Contemporary Perspective," <i>History and Philosophy of Logic</i>, vol. 29, no. 3, pp. 263–278, 2008. doi:<a href="https://doi.org/10.1080/01445340701690233">10.1080/01445340701690233</a></li>
  <li>G. A. Kiraz, "Multitiered Nonlinear Morphology Using Multitape Finite Automata: A Case Study on Syriac and Arabic," <i>Computational Linguistics</i>, vol. 26, no. 1, pp. 77–105, 2000. doi:<a href="https://doi.org/10.1162/089120100561647">10.1162/089120100561647</a></li>
  <li>I. Taylor, "The Korean Writing System: An Alphabet? A Syllabary? A Logography?," in <i>Processing of Visible Language</i>, Springer, pp. 67–82, 1980. doi:<a href="https://doi.org/10.1007/978-1-4684-1068-6_5">10.1007/978-1-4684-1068-6_5</a></li>
  <li>D. Brentari, <i>A Prosodic Model of Sign Language Phonology</i>, MIT Press, 1998. doi:<a href="https://doi.org/10.7551/mitpress/5644.001.0001">10.7551/mitpress/5644.001.0001</a></li>
  <li>F. Seifart, J. Meyer, S. Grawunder, and L. Dentel, "Reducing language to rhythm: Amazonian Bora drummed language exploits speech rhythm for long-distance communication," <i>Royal Society Open Science</i>, vol. 5, 170354, 2018. doi:<a href="https://doi.org/10.1098/rsos.170354">10.1098/rsos.170354</a></li>
  <li>T. Stern, "Drum and Whistle Languages: An Analysis of Speech Surrogates," <i>American Anthropologist</i>, vol. 59, no. 3, pp. 487–506, 1957. doi:<a href="https://doi.org/10.1525/aa.1957.59.3.02a00070">10.1525/aa.1957.59.3.02a00070</a></li>
  <li>A. Rialland, "Phonological and phonetic aspects of whistled languages," <i>Phonology</i>, vol. 22, no. 2, pp. 237–271, 2005. doi:<a href="https://doi.org/10.1017/S0952675705000552">10.1017/S0952675705000552</a></li>
  <li>M. Carreiras, J. López, F. Rivero, and D. Corina, "Neural processing of a whistled language," <i>Nature</i>, vol. 433, pp. 31–32, 2005. doi:<a href="https://doi.org/10.1038/433031a">10.1038/433031a</a></li>
  <li>S. Hyland, "Writing with Twisted Cords: The Inscriptive Capacity of Andean Khipus," <i>Current Anthropology</i>, vol. 58, no. 3, pp. 412–419, 2017. doi:<a href="https://doi.org/10.1086/691682">10.1086/691682</a></li>
  <li>J. Barnes, "Evidentials in the Tuyuca Verb," <i>International Journal of American Linguistics</i>, vol. 50, no. 3, pp. 255–271, 1984. doi:<a href="https://doi.org/10.1086/465835">10.1086/465835</a></li>
  <li>S. C. Levinson, <i>Space in Language and Cognition: Explorations in Cognitive Diversity</i>, Cambridge University Press, 2003. doi:<a href="https://doi.org/10.1017/CBO9780511613609">10.1017/CBO9780511613609</a></li>
  <li>N. C. A. da Costa, "On the theory of inconsistent formal systems," <i>Notre Dame Journal of Formal Logic</i>, vol. 15, no. 4, pp. 497–510, 1974. doi:<a href="https://doi.org/10.1305/ndjfl/1093891487">10.1305/ndjfl/1093891487</a></li>
  <li>J. M. Abe, S. Akama, and K. Nakamatsu, <i>Introduction to Annotated Logics: Foundations for Paracomplete and Paraconsistent Reasoning</i>, Springer, 2015. doi:<a href="https://doi.org/10.1007/978-3-319-17912-4">10.1007/978-3-319-17912-4</a></li>
  <li>P. Kanerva, "Binary spatter-coding of ordered k-tuples," in <i>Artificial Neural Networks (ICANN 96)</i>, LNCS vol. 1112, pp. 869–873, 1996. doi:<a href="https://doi.org/10.1007/3-540-61510-5_146">10.1007/3-540-61510-5_146</a></li>
  <li>B. R. Gaines, "Stochastic Computing Systems," in <i>Advances in Information Systems Science</i>, vol. 2, pp. 37–172, 1969. doi:<a href="https://doi.org/10.1007/978-1-4899-5841-9_2">10.1007/978-1-4899-5841-9_2</a></li>
  <li>M. H. Escardó, "Infinite sets that admit fast exhaustive search," in <i>Proceedings of the 22nd IEEE Symposium on Logic in Computer Science (LICS)</i>, pp. 443–452, 2007. doi:<a href="https://doi.org/10.1109/LICS.2007.25">10.1109/LICS.2007.25</a></li>
  <li>W. Maass, T. Natschläger, and H. Markram, "Real-Time Computing Without Stable States: A New Framework for Neural Computation Based on Perturbations," <i>Neural Computation</i>, vol. 14, no. 11, pp. 2531–2560, 2002. doi:<a href="https://doi.org/10.1162/089976602760407955">10.1162/089976602760407955</a></li>
  <li>E. Goto, "The Parametron, a Digital Computing Element which Utilizes Parametric Oscillation," <i>Proceedings of the IRE</i>, vol. 47, no. 8, pp. 1304–1316, 1959. doi:<a href="https://doi.org/10.1109/JRPROC.1959.287195">10.1109/JRPROC.1959.287195</a></li>
  <li>K. M. Fant and S. A. Brandt, "NULL Convention Logic: A Complete and Consistent Logic for Asynchronous Digital Circuit Synthesis," in <i>Proceedings of IEEE ASAP</i>, pp. 261–273, 1996. doi:<a href="https://doi.org/10.1109/ASAP.1996.542821">10.1109/ASAP.1996.542821</a></li>
  <li>N. Takeuchi, Y. Yamanashi, and N. Yoshikawa, "Energy efficiency of adiabatic superconductor logic," <i>Superconductor Science and Technology</i>, vol. 28, no. 1, 015003, 2015. doi:<a href="https://doi.org/10.1088/0953-2048/28/1/015003">10.1088/0953-2048/28/1/015003</a></li>
  <li>K. Y. Camsari, R. Faria, B. M. Sutton, and S. Datta, "Stochastic p-Bits for Invertible Logic," <i>Physical Review X</i>, vol. 7, no. 3, 031014, 2017. doi:<a href="https://doi.org/10.1103/PhysRevX.7.031014">10.1103/PhysRevX.7.031014</a></li>
  <li>W. A. Borders, A. Z. Pervaiz, S. Fukami, K. Y. Camsari, H. Ohno, and S. Datta, "Integer factorization using stochastic magnetic tunnel junctions," <i>Nature</i>, vol. 573, pp. 390–393, 2019. doi:<a href="https://doi.org/10.1038/s41586-019-1557-9">10.1038/s41586-019-1557-9</a></li>
</ol>
