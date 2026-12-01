---
title: "FormJEPA: Kollapsfreie kanonische Programm-Weltmodelle, föderiertes Training und geschlossene Aktor-Verifikation"
deck: "FormJEPA trainiert eine zweistufige Joint-Embedding Predictive Architecture über kanonische De-Bruijn-Programmrepräsentationen und deterministische Ausführungsspuren mittels Varianz-Invarianz-Kovarianz-Regularisierung und eines Momentum-Zielencoders. Über einen heterogenen föderierten Lauf auf 4 Knoten (macOS Apple Silicon, Linux x86-64, Linux aarch64 Tegra und Windows 11 x86-64) erreicht die Evaluierung auf 96 zurückgehaltenen, ungesehenen Spezifikationen einen effektiven Singulärwert-Rang von 23.99 von 24, 97.92 Prozent Regime-Recall, 96 von 96 verifizierte Ganzprogrammsynthesen und null durchgeschlüpfte Fehlzulassungen; dies erstreckt sich auf 35 Mehrfunktions-Aufrufgraph-Module, 1,280 von 1,280 fähigkeitsisolierten Standardbibliotheksoperationen auf Gang G0, Gleichstromschienen-Shunt-Belege (measured_j) auf Linux Tegra sowie eine geschlossene 500-Hz-Aktor-Verifikation in MuJoCo 4.0.1."
lang: "de"
source: "rce-form-jepa"
complete: true
---

<div id="formjepa-non-collapse-canonical-program-world-models-federated-training-and-closed-loop-actuator-verification" class="anchor-alias" aria-hidden="true"></div>

*Überarbeitung 058c0f3e, 30. November 2026. Öffentliche Referenzimplementierung: [openIE-dev/rce](https://github.com/openIE-dev/rce) bei den Commits `8efcd0b0` und `258cbb11` (`competence-catalog`: `src/form_jepa.rs`, `src/repo_jepa.rs`, `src/hil_mujoco.rs`, `src/runtime.rs`, `src/energy.rs`, `data/thor-ina3221-shunt-receipts.json` und `assets/mujoco/rce_actuator_cell/model.xml`). Begleitstudien und interaktive Karte: [Die Reality Code Engine](/papers/rce/), [Weltcodierung](/papers/rce-jepa/) und [Die Sprachkonstellation](/constellation/) (`270 / 270` grammatikalisch vermessene Sprachen bei `100.0%` Abdeckung benannter Knoten über `12,117` katalogisierte Sprachen).*

<div id="abstract" class="anchor-alias" aria-hidden="true"></div>

## Zusammenfassung

Die meisten neuronalen Codegeneratoren bilden Oberflächen-Tokens auf Oberflächen-Tokens ab und verlangen damit von einem gelernten Modell, Äquivalenz unter Variablenumbenennung, syntaktische Interpunktion und Vorwärts-Ausführungssemantik aus Textkorpora neu zu entdecken. Diese Studie untersucht eine alternative Arbeitsteilung innerhalb des Kompetenzsubstrats der Reality Code Engine (RCE): Da die Vorwärts-Ausführungssemantik der angestrebten Zwischenrepräsentation deterministisch und ausführbar ist, muss ein gelerntes Modell lediglich die inverse Suche in einem kanonischen, bezeichnerfreien Repräsentationsraum steuern, während ein deterministisches Replay- und Spezifikations-Tor über die Zulassung entscheidet.

Die Referenzimplementierung (`HierFormJepa` und `RepoFormJepa` in `competence-catalog`) koppelt eine zweistufige Joint-Embedding Predictive Architecture (Regime-Klassifikator plus kontinuierlicher latenter Prädiktor) mit Varianz-Invarianz-Kovarianz-Regularisierung (`VICReg`) und einem Zielencoder mit exponentiell gleitendem Mittelwert (`EMA`, $\tau = 0.96$). Latente Vektoren ordnen und parametrisieren Kandidatenschablonen sowie gegenbeispielgesteuerte Syntheseschleifen; sie werden niemals direkt in unverifizierten Text dekodiert. Über einen heterogenen Lauf mit föderierter Mittelung (`FedAvg`) auf 4 Knoten über 480 Trainingspaare und 96 zurückgehaltene Spezifikationen aus 8 algorithmischen Regimen bewahrt das globale Modell einen effektiven Singulärwert-Rang von `23.99 / 24.0`, eine minimale Standardabweichung pro Dimension von `0.2737`, eine `11.0x`-fache mittlere Energietrennung zwischen positiven und nicht zusammengehörigen Paaren (`0.01083` gegenüber `0.11918`), `97.92%` (`94/96`) Regime-Genauigkeit, `96/96` (`100.0%`) per Replay und Spezifikation verifizierte Ganzprogrammsynthesen sowie `0` durchgeschlüpfte Fehlzulassungen bei widersprüchlichen Eingaben. Dieselbe Architektur skaliert auf polyglotte Mehrfunktions-Aufrufgraphen (`35/35` verifizierte Module, `0.0` Repräsentationsdrift über Umbenennungen in Rust, Python und C hinweg), prozessinterne Standardbibliotheksausführung (`1,279 / 1,280` unprivilegierte Operationen und `1,280 / 1,280` = `100.0%` unter deterministischer `CapSandbox` auf Gang `G0`), physische Gleichstromschienen-Shunt-Telemetrie (`measured_j`) auf Linux Tegra (`0.164 uJ` brutto / `9.17 nJ` netto dynamisch pro `G0`-Nachschlagevorgang gegenüber `3.62 J` brutto / `0.357 J` netto dynamisch pro kalter `RepoFormJepa`-Synthese, eine Reduktion der dynamischen Joule um den Faktor `38.9M x` bei `G0`-Wiederholung) sowie eine geschlossene `500 Hz`-Simulation-in-the-Loop-Aktor-Verifikation in MuJoCo `4.0.1` (`4/4` Episoden konvergieren innerhalb von `0.48 mm` unter `6.90 N` Spitzenkraft und `8,625 Pa` Spitzendruck).

**Mit einfachen Worten**

1. Gewöhnliche Codemodelle verbrauchen Kapazität dafür, Variablennamen und Syntaxregeln zu erraten. FormJEPA entfernt Variablen- und Hilfsfunktionsnamen zuerst, sodass äquivalente Programme in Rust, Python und C auf exakt denselben strukturellen Punkt abgebildet werden.
2. Anstatt Code blind aus einem verborgenen Vektor zu generieren, sagt FormJEPA voraus, wo eine Lösung im Strukturraum liegt, schlägt Kandidatenprogramme mit Schleifen, Verzweigungen und Hilfsaufrufen vor und prüft jeden Kandidaten durch tatsächliche Ausführung gegen geforderte Beispiele und Invarianten. Besteht kein Kandidat alle Prüfungen, enthält sich das System, statt zu raten.
3. Sobald eine Spezifikation einmal gelöst und geprüft ist, wird das verifizierte Programm unter seiner kanonischen Signatur indiziert, sodass wiederholte oder umschriebene Anfragen per direktem Tabellenzugriff im Mikrojoule-Bereich statt durch erneute Suche beantwortet werden.

<div id="terms-and-labels" class="anchor-alias" aria-hidden="true"></div>

## Begriffe und Kennzeichnungen

<ul id="terms">
<li>RCE: Reality Code Engine, die deterministische Zwischenrepräsentation und Laufzeitumgebung, die in Begleitstudien auf dieser Website untersucht wird</li>
<li>JEPA, I-JEPA, V-JEPA: Joint-Embedding Predictive Architecture, Image-JEPA und Video-JEPA, selbstüberwachte Weltmodell-Architekturen, die Zielrepräsentationen anstelle roher Oberflächen-Tokens oder Pixel vorhersagen</li>
<li>VICReg: Variance-Invariance-Covariance Regularization, eine nicht-kontrastive Zielfunktion, die Repräsentationskollaps ohne Speicherbanken negativer Paare verhindert</li>
<li>BYOL, EMA: Bootstrap Your Own Latent und exponentiell gleitender Mittelwert (exponential moving average), Stabilisierung des Zielencoders über Momentum-Parameteraktualisierungen</li>
<li>CEGIS, MPC: gegenbeispielgesteuerte induktive Synthese (counterexample-guided inductive synthesis) und modellprädiktive Regelung (model-predictive control)</li>
<li>EARS, WHEN, THE, SYSTEM, SHALL, RETURN: Easy Approach to Requirements Syntax und die zugehörigen großgeschriebenen Klausel-Schlüsselwörter (`WHEN ... THE SYSTEM SHALL RETURN ...`)</li>
<li>CE: Kreuzentropie-Klassifikationsverlust (cross-entropy classification loss)</li>
<li>AST, IR, CFG: abstrakter Syntaxbaum, Zwischenrepräsentation und Kontrollflussgraph</li>
<li>SHA, UTF, JSON, XML: Secure Hash Algorithm (`SHA-256`), Unicode Transformation Format (`UTF-8`), JavaScript Object Notation und Extensible Markup Language</li>
<li>SVD: Singulärwertzerlegung (singular value decomposition), hier zur Messung des effektiven Rangs des Latenzraums verwendet</li>
<li>FedAvg: Federated Averaging über verteilte Trainingsknoten ohne Zentralisierung roher Quellspuren</li>
<li>G0, G1, G2, G3: Kaskadenstufen in `competence-catalog`, vom inhaltsadressierten `G0`-Nachschlagen (`1 uJ` deklarierte Untergrenze) über begrenzte Reparatur bis zum gelernten `JEPA`-Vorschlag</li>
<li>CPU, SoC, OS, RAPL, AMD, AI, NVIDIA, AGX: zentrale Verarbeitungseinheit, System-on-Chip, Betriebssystem, Running-Average-Power-Limit-Hardware-Energiezähler, Advanced Micro Devices (`Ryzen AI`), künstliche Intelligenz, NVIDIA Corporation und eingebettete Plattform Jetson `AGX`</li>
<li>INA3221, INA238, TI, DC, GPU, MSS, SYS, VIN: 3-Kanal-Modul-Shunt `INA3221` von Texas Instruments (`VDD_GPU`, `VDD_CPU_SOC_MSS`, `VIN_SYS_5V0`) und Trägereingangs-Shunt `INA238` (`VIN_CARRIER_TOTAL`) über Gleichstromschienen (DC)</li>
<li>ARM64, RV64IM, ELF64, PASS: 64-Bit-Arm-Befehlssatz, 64-Bit-RISC-V-Ganzzahl-/Multiplikationsprofil, 64-Bit-Executable-and-Linkable-Format und bestandene Schwellenwertprüfung</li>
<li>L1, L2, L3: Platinen-/Schienen- (`L1`), Gehäuse-/Chip- (`L2`) und Prozessebene (`L3`) der Telemetrie (`TI INA3221`- und `TI INA238`-Gleichstromschienen-Shunt `measured_j` auf Jetson AGX Thor; `IOReport`- und `RAPL`-`reported_j` auf M5 Max und Ryzen AI Max+ 395)</li>
<li>MJCF, HIL, SIL, PD: MuJoCo-XML-Modellformat, Hardware-in-the-Loop, Simulation-in-the-Loop und Proportional-Differential-Regelung</li>
<li>ISO, TS, IEC, EU: Internationale Organisation für Normung, Technische Spezifikation (`ISO/TS 15066`), Internationale Elektrotechnische Kommission (`IEC 61508`) und Verordnung `2023/1230` der Europäischen Union</li>
<li>PRNG, CI, MSRV: deterministischer Pseudozufallszahlengenerator, Continuous Integration und minimal unterstützte Rust-Version</li>
</ul>

Vier Telemetrieklassen bleiben in dieser gesamten Studie strikt voneinander getrennt (`measured_j ⊥ reported_j ⊥ est_j ⊥ unmetered`):

- **Physischer Shunt (`measured_j`: `L1`- / `L2`-Gleichstromschienen)** bezeichnet integrierte Spannungs-mal-Strom-Messwerte aus `TI INA3221` (`VDD_GPU + VDD_CPU_SOC_MSS + VIN_SYS_5V0` unter `/sys/class/hwmon/hwmon5`) und `TI INA238` (`VIN_CARRIER_TOTAL` unter `/sys/class/hwmon/hwmon6`, getrennt erfasst und niemals mit `INA3221` summiert) auf `NVIDIA Jetson AGX Thor` (`data/thor-ina3221-shunt-receipts.json`), abgesichert durch `Falsifier 6` (`<= 5.0%` Leerlauf-Basisdrift vor/nach der Messung nach einer `2,200 ms` langen Governor-Beruhigungszeit).
- **Gemessen (Zählwerte, Wandzeiten und Simulationstrajektorien)** bezeichnet exakte Testzählungen, Singulärwerte, Wanduhrdauern sowie deterministische Zustands- und Krafttrajektorien in MuJoCo `4.0.1`, die durch Ausführen der öffentlichen Testsuite reproduziert werden.
- **Gemeldet (`reported_j`: `L2`-Hardwarezähler)** bezeichnet On-Chip-Energiezählerstände aus Apple Silicon `IOReport` auf `M5 Max` sowie Linux `powercap` `intel-rapl` / `amd-rapl` auf `AMD Ryzen AI Max+ 395`.
- **Angegeben (`est_uj`)** bezeichnet analytische ganzzahlige Gang-Kostenkonstanten (`1 uJ` für `G0`-Hash-Lookup, `5,000 uJ` für kalten Vorschlag), die zur deterministischen Ordnung in Belegstrukturen mitgeführt werden.

<div id="1-related-work-and-architectural-motivation" class="anchor-alias" aria-hidden="true"></div>

## 1. Verwandte Arbeiten und architektonische Motivation

Joint-Embedding Predictive Architectures sagen die Repräsentation eines Zielsignals aus einem Kontextsignal im Latenzraum voraus, anstatt rohe Pixel oder Tokens zu rekonstruieren (LeCun, 2022; Assran et al., 2023; Bardes et al., 2024). In visuellen und verkörperten Domänen (`I-JEPA`, `V-JEPA 2`) müssen sowohl der Encoder als auch die Vorwärtsdynamik der Umgebung aus Beobachtungen gelernt werden, weil die zugrunde liegende physische Welt nur partiell beobachtbar ist. Neuere Analysen latenter generativer Modelle zeigen zudem, dass das Training eines direkten Token- oder Pixel-Decoders auf einer eingefrorenen `JEPA`-Repräsentation die Generierungsqualität verschlechtert, sofern der Latenzraum nicht explizit auf Invertierbarkeit regularisiert wird; dies motiviert die hier geltende Regel, dass latente Vektoren Kandidaten ordnen und die Suche steuern, statt direkt ungeprüften Code auszugeben.

Programmsynthese besetzt ein eigenes Regime: Die Vorwärts-Übergangssemantik einer wohldefinierten Zwischenrepräsentation (`Stmt` und die `RCE`-Laufzeitumgebung) ist exakt, deterministisch und schnell ausführbar. Dies verbindet Weltmodell-Planung unmittelbar mit zwei etablierten Synthesetraditionen:

1. **Gegenbeispielgesteuerte induktive Synthese (`CEGIS`)** (Solar-Lezama et al., 2006; Alur et al., 2013), bei der ein Synthesizer eine Kandidatenimplementierung vorschlägt und ein Verifizierer sie entweder akzeptiert oder eine konkrete Zeugeneingabe zurückgibt, an der der Kandidat scheitert.
2. **Bibliothekslernen und Wake-Sleep-Abstraktion** (Ellis et al., 2021, *DreamCoder*; Bowers et al., 2023, *Stitch*), bei denen verifizierte Lösungen zu wiederverwendbaren, komponierbaren Abstraktionen komprimiert werden, sodass nachfolgende Aufgaben eine flachere Suche erfordern.

`FormJEPA` vereint diese Stränge:

- **Zielencoder mit null Alpha-Umbenennungsvarianz.** Quellprozeduren werden in kanonische `Stmt`-Bäume gehoben (`Let`, `Assign`, `If`, `While`, `Return` sowie `LetFn`, `LetCall` und `Call` auf Modulebene), auf positionale De-Bruijn-Indizes normalisiert und auf deterministischen Prüfvektoren ausgewertet. Das Umbenennen lokaler Variablen oder Hilfsfunktionen lässt den Zielmerkmalsvektor bis auf Gleitkomma-Maschinengenauigkeit identisch (Manhattan-Drift `0.0`).
- **Kollapsfreies selbstüberwachtes Training.** Kontextencoder lesen strukturierte Absichtsspezifikationen (`EARS`-Klauseln, Prüfsignaturen und natürlichsprachliche Tokens) und sagen sowohl eine grobe `8`-stufige algorithmische Regimeverteilung als auch einen `24`-dimensionalen kontinuierlichen latenten Vektor voraus. Das Training minimiert `VICReg`-Invarianz, Hinge-Varianz ($\gamma = 0.30$) und Nebendiagonal-Kovarianzstrafen (Bardes, Ponce und LeCun, 2022) gegen einen Momentum-`EMA`-Zielencoder ($\tau = 0.96$, Grill et al., 2020).
- **Latent gesteuerte `MPC` + `CEGIS` unter einem Replay-Tor.** Zu einer gegebenen Spezifikation ordnet der Prädiktor strukturelle Regime, initialisiert affine Parameter und Schleifenschranken durch geschlossene Zeugeninterpolation, rollt Kandidatenprogramme in `Stmt` samt Einzelschritt-Mutationen gegen sämtliche Zeugenproben und `EARS`-Invarianten aus und lässt einen Kandidaten genau dann zu, wenn jede Prüfung besteht. Zugelassene Programme kristallisieren in einer `G0`-Signaturtabelle aus.

<div id="2-non-collapse-objective-and-canonical-representation" class="anchor-alias" aria-hidden="true"></div>

## 2. Kollapsfreie Zielfunktion und kanonische Repräsentation

Sei $x$ eine Absichtsspezifikation (`IntentSpec`: natürlichsprachliche Zusammenfassung, `EARS`-Klauseln und Eingabe-Ausgabe-Zeugenproben) und $y$ eine verifizierte Implementierung (`Stmt`). Der Online-Kontextencoder $f_\theta$ bildet $x$ auf Regime-Logits $g_\theta(x) \in \mathbb{R}^8$ und eine kontinuierliche Repräsentation $\hat{z} = p_\theta(f_\theta(x)) \in \mathbb{R}^D$ ($D = 24$) ab. Der Zielencoder $f_\xi$, aktualisiert per exponentiell gleitendem Mittelwert $\xi \leftarrow \tau \xi + (1 - \tau)\theta$ mit $\tau = 0.96$, bildet das kanonisierte Programm $y$ auf $z = f_\xi(y) \in \mathbb{R}^D$ ab.

Über einen Batch $Z = [z_1, \dots, z_B]^\top \in \mathbb{R}^{B \times D}$ und Vorhersagen $\hat{Z} = [\hat{z}_1, \dots, \hat{z}_B]^\top$ kombiniert die Trainingszielfunktion vier Terme:

$$
\mathcal{L}(\theta) = \lambda_{\text{inv}} \frac{1}{B} \sum_{i=1}^{B} \|\hat{z}_i - \text{sg}(z_i)\|_2^2 + \lambda_{\text{var}} \frac{1}{D} \sum_{d=1}^{D} \max\!\left(0, \gamma - \sqrt{\text{Var}(\hat{Z}_{:,d}) + \varepsilon}\right) + \lambda_{\text{cov}} \frac{1}{D} \sum_{d \neq d'} \text{Cov}(\hat{Z})_{d,d'}^2 + \lambda_{\text{reg}} \mathcal{L}_{\text{CE}}(g_\theta(x), r(y))
$$

wobei $\text{sg}(\cdot)$ Gradienten durch den Momentum-Zielzweig stoppt, $\gamma = 0.30$ die Streuung pro Dimension erzwingt, die Nebendiagonal-Kovarianz latente Koordinaten dekorreliert und $\mathcal{L}_{\text{CE}}$ die `8` strukturellen Regime überwacht (`LinearAffine`, `RatioDifference`, `ClampFloorCeiling`, `PiecewiseBranch`, `BoundedLoopSum`, `QuadraticPolynomial`, `DiscreteControlPD` und `Modular Bitwise`).

Um Repräsentationskollaps quantitativ zu prüfen, seien $\sigma_1 \ge \sigma_2 \ge \dots \ge \sigma_D \ge 0$ die Singulärwerte der zentrierten Einbettungsmatrix auf der zurückgehaltenen Menge. Normierte Singulärwahrscheinlichkeiten $p_k = \sigma_k / \sum_{j=1}^{D} \sigma_j$ definieren den spektralen effektiven Rang (Roy und Vetterli, 2007):

$$
\text{erank}(Z) = \exp\!\left(-\sum_{k=1}^{D} p_k \ln p_k\right) \in [1, D]
$$

Ein kollabierter Encoder konzentriert die Varianz auf eine oder wenige Richtungen ($\text{erank} \ll D$), während eine isotrope Einbettung vollen Rangs sich $D = 24.0$ nähert.

<div id="3-heterogeneous-4-node-federated-training-fedavg" class="anchor-alias" aria-hidden="true"></div>

## 3. Heterogenes föderiertes Training über 4 Knoten (`FedAvg`)

Da Zielrepräsentationen ausschließlich von der kanonischen De-Bruijn-Struktur und deterministischen Prüfspuren abhängen, können Clients mit privaten Quell-Repositories in unterschiedlichen Sprachen lokale `FormJEPA`-Kopien trainieren und Gewichte per Federated Averaging (`FedAvg`, McMahan et al., 2017) aggregieren, ohne Quellbezeichner oder Rohcode auszutauschen.

Ein Korpus aus `480` Paaren (`60` verifizierte Spezifikations-Programm-Paare über jedes der `8` Regime) wurde auf `4` physische Rechner aufgeteilt (`120` lokale Paare pro Knoten, `3` `FedAvg`-Kommunikationsrunden, `4` lokale Epochen pro Runde), begleitet von einer disjunkten, ungesehenen zurückgehaltenen Prüfmenge von `96` Spezifikationen (`12` pro Regime):

| Knoten | Hardware und Betriebssystem | Architektur | Lokale Trainings-Wandzeit | Lokale Trainingsenergie (`reported_j`) | `G0`-Lookup vs. 3-stufige Prüfung (`reported_j`) |
|---|---|---|---|---|---|
| Knoten 1 | Apple MacBook Pro (`M5 Max`, `macOS`) | `aarch64` | `0.021 s` (`3` Runden) | `949,594 uJ` (`0.950 J`, `IOReport`) | `39.19 uJ` vs. `202,714 uJ` (`5,172.3x`) |
| Knoten 2 | Framework Workstation (`AMD Ryzen AI Max+ 395`, `Linux`) | `x86_64` | `0.024 s` (`3` Runden) | `3,006,663 uJ` (`3.007 J`, `RAPL`) | `107.44 uJ` vs. `648,510 uJ` (`6,035.9x`) |
| Knoten 3 | NVIDIA Jetson AGX Thor (`Linux` Tegra) | `aarch64` | `0.025 s` (`3` Runden) | Zählerberechtigung im Lauf nicht aktiviert | Verifizierter bitexakter `SHA-256`-Digest |
| Knoten 4 | Intel Core i7 Workstation (`Windows 11 Pro`) | `AMD64` (`x86_64`) | `0.027 s` (`3` Runden) | Zählerberechtigung im Lauf nicht aktiviert | Verifizierter bitexakter `SHA-256`-Digest |

Auf den `96` ungesehenen zurückgehaltenen Spezifikationen erzielte das aggregierte `FedAvg`-Modell die folgenden gemessenen Kennwerte:

| Metrik auf `96` ungesehenen zurückgehaltenen Spezifikationen | Gemessener Wert | Kollapsfreiheits- / Sicherheitsschwelle |
|---|---|---|
| Spektraler effektiver Rang $\text{erank}(Z)$ | `23.99 / 24.0` | `>= 18.0` |
| Minimale Standardabweichung pro Dimension | `0.2737` | `>= 0.25` |
| Mittlere latente Energie positiver Paare $\|\hat{z} - z\|_2^2$ | `0.01083` | `< 0.03` |
| Mittlere latente Energie negativer Paare (nicht zusammengehörige Paare) | `0.11918` (`11.0x`-Verhältnis) | `> 3.0x` positive Energie |
| Top-1-Genauigkeit des strukturellen Regimes | `97.92%` (`94 / 96`) | `>= 85.0%` |
| Top-3-Regime-Recall (`Recall@3`) | `97.92%` (`94 / 96`) | `>= 95.0%` |
| Per Replay + `EARS` verifizierte Ganzprogrammsynthese | `100.0%` (`96 / 96`) | `>= 90.0%` |
| Durchgeschlüpfte Fehlzulassungen bei widersprüchlichen Spezifikationen | `0` | `0` (hartes Tor) |

Selbst bei den `2 / 96` Spezifikationen, bei denen die Top-1-Regimeklassifikation das wahre Regime auf Rang zwei setzte, fand und verifizierte der begrenzte `MPC`-Rollout über die bestplatzierten Regime per Replay dennoch eine exakte Implementierung (`96 / 96`), während widersprüchliche Zeugenmengen (`WHEN x = 2 RETURN 4` gepaart mit `WHEN x = 2 RETURN 9`) deterministisch abgelehnt wurden (`0` Fehlzulassungen).

<div id="4-scaling-to-multi-function-call-graphs-repoformjepa" class="anchor-alias" aria-hidden="true"></div>

## 4. Skalierung auf Mehrfunktions-Aufrufgraphen (`RepoFormJepa`)

Synthese einzelner Prozeduren lässt offen, ob kanonische Zielkodierung auch Mehrfunktionsmodule mit internen Hilfsaufrufen trägt. `src/repo_jepa.rs` erweitert Hebung, kanonische Kodierung und `JEPA`-gesteuerte Komposition auf Mehrprozedurmodule (`Stmt::LetFn`, `Stmt::LetCall`, `Stmt::Call`):

1. **Polyglotte Mehrfunktions-Hebung (`lift_repo_module`).** In Rust (`pub fn` / `fn` mit Typannotationen), Python (`def`) und C (`int`- / `long`-Funktionen) geschriebene Module werden in einen einheitlichen ausführbaren `Stmt`-Aufrufgraphen gehoben, der per `xref`-Aufrufkantenextraktion analysiert wird.
2. **Alpha-Invarianz auf Aufrufgraphen (`encode_repo_module_raw`).** Eine `48`-dimensionale Modulrepräsentation kombiniert Konstrukt-Histogramme, Eingangsgrad-Spektren des Aufrufgraphen, Kettentiefe und deterministische De-Bruijn-Ausführungsspuren. Über eine Pipeline aus 2 Hilfsfunktionen plus Aufrufer, implementiert in Rust (`scale_step` -> `floor_zero`), Python (`helper_one` -> `helper_two`) und C (`f_a` -> `f_b`) mit unterschiedlichen Parameter- und Hilfsbezeichnern, beträgt die paarweise Manhattan-Distanz der Repräsentation `< 10^-12` (`0.0` gemessene Drift), und `repo_structural_key` erzeugt über alle drei Sprachen hinweg denselben `SHA-256`-Digest.
3. **Komponierbare Hilfsfunktionssynthese (`RepoFormJepa`).** Die Kombination verifizierter Hilfskompetenzen (`clamp0`, `abs_val`, `min2`, `tri_sum`, `sq_term`) mit über Zeugenproben und `EARS`-Invarianten synthetisiertem Aufrufer-Klebecode ließ `35 / 35` (`100.0%`) Mehrfunktionsmodule mit `>= 70` statischen Aufrufkanten und `0` durchgeschlüpften Fehlzulassungen zu. Paraphrasierte Wiederholungsspezifikationen trafen den `G0`-Cache mit `0` Kandidatenauswertungen (`12 / 12` Wiederholungsprüfungen).

<div id="5-general-g0-standard-library-executor-closure-and-physical-ina3221-dc-shunt-measured_j" class="anchor-alias" aria-hidden="true"></div>

## 5. Allgemeine `G0`-Standardbibliotheks-Executor-Abschlussprüfung und physische `INA3221`-Gleichstrom-Shunt-Messwerte (`measured_j`)

Damit auskristallisierte Kompetenz ohne Aufruf eines externen Compilers oder neuronalen Modells ausgeführt werden kann, muss die prozessinterne Laufzeitbrücke (`RuntimeBridge::call_general` in `src/runtime.rs`) JSON-Argumente über die gesamte Standardbibliothek (`1,280` öffentliche Operationen in `data/stdlib-basis-index.json`) hinweg in typisierte `RCE`-Formen überführen.

Die Erweiterung von `struct-registry.json` (`173` Standardbibliotheks-Structs einschließlich virtuellem Dateisystem `Fs`, deterministischem `Rng`, `Ratchet`, `Event` und `Client`), `kind-registry.json` (`23` rekursive Summenarten mit deterministischer `BTreeMap`-Konstruktorordnung und suffixqualifizierter Modulauflösung für `events.Jv`, `linalg.Mat`, `xml.Xml`, `enc.JsonDoc` und `enc.Cbor`), `Map[K, V]`- und `Option[T]`-Marshalling, ungebundener generischer Rückgabeinstanziierung (`()->Plan[T0]`, `()->Deque[T0]`, `()->OrdMap[K,V]`), Schutzmechanismen gegen Typverschattung im Aufrufermodul sowie expliziten `CapSandbox`-Host-Richtlinien (`src/runtime.rs`, Commit `258cbb11`) führte das prozessinterne Live-Audit `sweep_coverage` zu folgendem Stand:

- **`1,279 / 1,280` (`99.92%`) Standardbibliotheksoperationen wurden prozessintern unter `CapSandbox::unprivileged()` ausgeführt**, wobei ausschließlich `rand.det.from_entropy` (`Cap[Entropy]`) deterministisch mit `capability refused: missing Cap[Entropy]` abgelehnt wird.
- **`1,280 / 1,280` (`100.00%`) Standardbibliotheksoperationen sind unter `CapSandbox::deterministic_fixture()` abgedeckt**, bestehend aus `988` Operationen, die konkrete gemarshallte Werte zurückliefern, und `292` Operationen, die deterministische Domänen-Traps (`DivisionByZero`, `BadSeed`, `FsErr`, Vorbedingungswächter) auslösen, bei `0` nicht abgedeckten Operationen.

Um das Kristallisationsverhältnis `G3 -> G0` auf physischen Gleichstromschienen (`measured_j`) zu verankern, tastete `examples/thor_shunt_bench.rs` (`data/thor-ina3221-shunt-receipts.json` bei `258cbb11`) den 3-Kanal-Modul-Shunt `TI INA3221` (`VDD_GPU + VDD_CPU_SOC_MSS + VIN_SYS_5V0`) sowie den separaten Träger-Shunt `TI INA238` auf `NVIDIA Jetson AGX Thor` (`Linux 6.8.12-1021-tegra aarch64`) nach einer `2,200 ms` langen Governor-Beruhigungszeit vor `400 ms` langen Vor- und Nach-Leerlauf-Fenstern ab:

| Arbeitslast auf Jetson AGX Thor (`TI INA3221`-Modul-Shunt `measured_j`) | Vorgänge | Leerlaufdrift vor/nach (`Falsifier 6 <= 5.0%`) | Brutto-Modul-`measured_j` pro Vorgang | Netto-Dynamik-Modul-`measured_j` pro Vorgang | Träger `TI INA238` Brutto-Fenster-`measured_j` (separat) |
|---|---|---|---|---|---|
| Einzelnes `G0`-Lookup (`150,000` Batches zu `1,000` = `150M` Lookups) | `150,000,000` | `0.21%` (`PASS`) | `0.164 uJ` (`163.87 nJ`) | `0.00917 uJ` (`9.17 nJ`) | `34.78 J` (`1.193 s`) |
| Souveräne 4-Artefakt-Kompilierung (`ARM64` + `x86-64` + `RV64IM` + `ELF64`) | `20,000` | `3.04%` (`PASS`) | `1,102.81 uJ` (`1.103 mJ`) | `59.84 uJ` | `31.62 J` (`1.061 s`) |
| Kalte `RepoFormJepa`-Mehrfunktions-Aufrufgraph-Synthese | `25` | `0.00%` (`PASS`) | `3,618,674 uJ` (`3.619 J`) | `357,259 uJ` (`0.357 J`) | `125.15 J` (`4.188 s`) |
| Geschlossene `500 Hz`-Aktor-Zwillingszertifizierung (`hil::certify`) | `25` | `0.88%` (`PASS`) | `3,817,783 uJ` (`3.818 J`) | `360,995 uJ` (`0.361 J`) | `131.75 J` (`4.370 s`) |

Sobald eine Mehrfunktionsspezifikation synthetisiert und zugelassen wurde (`0.357 J` netto dynamisches `measured_j`), senkt die Bedienung nachfolgender Treffer aus `G0` (`9.17 nJ` netto dynamisches `measured_j`) die dynamische Modulenergie auf Jetson AGX Thor um den Faktor **`38.9M x`** (`22.1M x` Brutto-Modulenergie).

<div id="6-closed-loop-500-hz-mujoco-401-actuator-verification" class="anchor-alias" aria-hidden="true"></div>

## 6. Geschlossene `500 Hz`-Aktor-Verifikation in MuJoCo `4.0.1`

Um zu prüfen, ob durch `FormJEPA` synthetisierte diskrete Regler physische Sicherheitshüllen unter realistischer Starrkörper-Kontaktdynamik einhalten, koppeln `src/hil_mujoco.rs` und `assets/mujoco/rce_actuator_cell/model.xml` `HierFormJepa` mit MuJoCo `4.0.1`:

1. **Synthetisierter Regler und Zwillings-Tor.** `HierFormJepa` synthetisiert einen per Replay und `EARS` verifizierten Proportional-Differential-Schienenregler (`32` Einheiten bei `err_mm = 10, vel_term = 2`; `0` im Ursprung), der zunächst `hil::certify` über `4` gestörte Episoden auf dem deterministischen `Plant2`-Zwilling besteht.
2. **Geschlossener `500 Hz`-Rollout in MuJoCo `4.0.1`.** `scripts/mujoco_hil_verify.py` kompiliert `rce_actuator_cell/model.xml` (`0.5 kg` prismatischer Schienenschlitten auf `[-0.23 m, +0.23 m]` Verfahrweg mit mechanischen Endanschlägen und einem nachgiebigen `8.0 cm^2`-Kontaktpolster) über `mujoco.MjSpec` bei `timestep = 0.002 s` (`500 Hz`, `mjINT_IMPLICITFAST`) und führt `750` geschlossene Regelschritte (`1.5 s`) aus `4` Anfangszustandsstörungen aus:
   - `x0 = -0.15 m, v0 = 0.00 m/s` -> `x_final = +0.000468 m`, Spitzenkraft `6.00 N`, Spitzendruck `7,500 Pa`,
   - `x0 = +0.18 m, v0 = -0.05 m/s` -> `x_final = -0.000462 m`, Spitzenkraft `6.90 N`, Spitzendruck `8,625 Pa`,
   - `x0 = -0.08 m, v0 = +0.10 m/s` -> `x_final = +0.000481 m`, Spitzenkraft `2.60 N`, Spitzendruck `3,250 Pa`,
   - `x0 = +0.12 m, v0 = 0.00 m/s` -> `x_final = -0.000475 m`, Spitzenkraft `4.80 N`, Spitzendruck `6,000 Pa`.
3. **Kollaborative Kraft-/Druckschranken, Real-to-Sim-Identifikation und Konformitätsakte.** Über alle `4 / 4` Episoden hinweg bleibt der Schlittenweg strikt innerhalb von `[-0.23 m, +0.23 m]`, die Spitzenkraft (`6.90 N`) liegt `20.3x` unter der quasistatischen `ISO/TS 15066`-Referenzschwelle von `140 N`, und der Spitzenkontaktdruck (`8,625 Pa`) liegt `23.2x` unter der Referenzschwelle von `200 kPa`. Die Übergabe des aufgezeichneten MuJoCo-Positions- und Steuerpräfixes an `twin::identify2` rekonstruiert den wahren Streckenzeitschritt `dt = 0.002 s` (`500 Hz`) aus den Kandidatenhypothesen `{0.002 s, 0.010 s, 0.020 s}`, und `TrustLayer::module_a_file` gibt eine hash-verkettete technische Unterlage zur internen Fertigungskontrolle nach Modul A gemäß `EU 2023/1230` aus (`trace_sha256`-Präfix `3b58d670b47e11fd`).

<div id="7-scope-limits-and-open-frontiers" class="anchor-alias" aria-hidden="true"></div>

## 7. Geltungsgrenzen und offene Forschungsfronten

Jede Aussage in dieser Studie ist durch den Geltungsbereich ihrer Testumgebung begrenzt:

- **Breite der algorithmischen Regime.** `HierFormJepa` und `RepoFormJepa` operieren über Ganzzahl-/Festkomma-`Stmt`-Programmen und Aufrufgraphen mit `5` Hilfsfunktionen (`480` föderierte Trainingspaare, `96` zurückgehaltene Einzelprozeduren, `35` Mehrfunktionsmodule). Die Skalierung auf große Heap-manipulierende Repositories mit Trait-Dispatch, asynchroner Nebenläufigkeit und Kontextfenstern von Millionen Tokens erfordert die Kopplung von `FormJEPA` mit externen Frontier-Vorschlagenden hinter demselben Replay-Tor.
- **Explizite `CapSandbox`-Testumgebung gegenüber Live-Betriebssystem-Seiteneffekten.** Der prozessinterne Standardbibliotheksabschluss von `1,280 / 1,280` (`100.0%`) wertet `rand.det.from_entropy` gegen deterministische Fähigkeits-Seeds in `CapSandbox::deterministic_fixture()` aus, während unprivilegierte `Cap[Entropy]`-Aufrufe abgelehnt werden (`1,279 / 1,280`); Live-Netzwerksockets und Hardware-Peripherieeffekte bleiben durch Host-Fähigkeitstokens abgesichert.
- **Physische Roboterhardware und Drittparteien-Zertifizierung.** Während die Rechenschienen `TI INA3221` / `TI INA238` auf Jetson AGX Thor nun durch `Falsifier 6` verifizierte `measured_j`-Belege tragen, stellt MuJoCo `4.0.1` Starrkörper-Aktordynamik per Simulation-in-the-Loop (`SiL`) bereit (`measured_j` an physischen Robotermotorstufen bleibt ungesetzt); physisches Roboter-Hardware-in-the-Loop (`HiL`) mit Kraft-Momenten-Messdosen sowie eine Bescheinigung durch eine benannte Stelle gemäß `Annex III` / `IEC 61508` bleiben offene Ingenieurschritte.

<div id="8-references" class="anchor-alias" aria-hidden="true"></div>

<div id="references" class="anchor-alias" aria-hidden="true"></div>

## 8. Literatur

<ul data-refs>
<li>Alur, R., Bodik, R., Juniwal, G., Martin, M. M. K., Raghothaman, M., Seshia, S. A., Singh, R., Solar-Lezama, A., Torlak, E., and Udupa, A. (2013). Syntax-guided synthesis. In <i>Formal Methods in Computer-Aided Design (FMCAD)</i>, pages 1 to 8.</li>
<li>Assran, M., Duval, Q., Misra, I., Bojanowski, P., Vincent, P., Rabbat, M., LeCun, Y., and Ballas, N. (2023). Self-supervised learning from images with a joint-embedding predictive architecture. In <i>Proceedings of the IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR)</i>, pages 15619 to 15629.</li>
<li>Bardes, A., Garrido, Q., Ponce, J., Chen, X., Rabbat, M., LeCun, Y., Assran, M., and Ballas, N. (2024). Revisiting feature prediction for learning visual representations from video. <i>Transactions on Machine Learning Research (TMLR)</i>.</li>
<li>Bardes, A., Ponce, J., and LeCun, Y. (2022). VICReg: Variance-invariance-covariance regularization for self-supervised learning. In <i>International Conference on Learning Representations (ICLR)</i>.</li>
<li>Bowers, M., Olausson, T. X., Wong, L., Grand, G., Tenenbaum, J. B., Ellis, K., and Solar-Lezama, A. (2023). Top-down synthesis for library learning. <i>Proceedings of the ACM on Programming Languages</i>, 7(POPL), pages 1182 to 1213.</li>
<li>Ellis, K., Wong, C., Nye, M., Sablé-Meyer, M., Morales, L., Hewitt, L., Cary, L., Solar-Lezama, A., and Tenenbaum, J. B. (2021). DreamCoder: Bootstrapping inductive program synthesis with wake-sleep library learning. In <i>Proceedings of the 42nd ACM SIGPLAN International Conference on Programming Language Design and Implementation (PLDI)</i>, pages 835 to 850.</li>
<li>Grill, J.-B., Strub, F., Altché, F., Tallec, C., Richemond, P. H., Buchatskaya, E., Doersch, C., Pires, B. A., Guo, Z. D., Azar, M. G., Piot, B., Kavukcuoglu, K., Munos, R., and Valko, M. (2020). Bootstrap your own latent: A new approach to self-supervised learning. In <i>Advances in Neural Information Processing Systems (NeurIPS)</i>, volume 33, pages 21271 to 21284.</li>
<li>ISO/TS 15066 (2016). <i>Robots and robotic devices: Collaborative robots</i>. International Organization for Standardization, Geneva.</li>
<li>LeCun, Y. (2022). A path towards autonomous machine intelligence. OpenReview preprint.</li>
<li>McMahan, B., Moore, E., Ramage, D., Hampson, S., and y Arcas, B. A. (2017). Communication-efficient learning of deep networks from decentralized data. In <i>Proceedings of the 20th International Conference on Artificial Intelligence and Statistics (AISTATS)</i>, pages 1273 to 1282.</li>
<li>Roy, O. and Vetterli, M. (2007). The effective rank: A measure of effective dimensionality. In <i>15th European Signal Processing Conference (EUSIPCO)</i>, pages 606 to 610.</li>
<li>Solar-Lezama, A., Tancau, L., Bodik, R., Seshia, S., and Saraswat, V. (2006). Combinatorial sketching for finite programs. In <i>Proceedings of the 12th International Conference on Architectural Support for Programming Languages and Operating Systems (ASPLOS)</i>, pages 404 to 415.</li>
<li>Todorov, E., Erez, T., and Tassa, Y. (2012). MuJoCo: A physics engine for model-based control. In <i>IEEE/RSJ International Conference on Intelligent Robots and Systems (IROS)</i>, pages 5026 to 5033.</li>
</ul>
