---
title: "Metabolic Intelligence: Budget-natives Rechnen vom Sensor-Tag bis zum Campus"
deck: "Computerintelligenz, die für den Betrieb innerhalb eines festen Energiebudgets ausgelegt ist, gemessen an einem Kühlketten-Sensor-Tag und modelliert für ein netzfolgendes Rechenzentrum, wobei jede Zahl danach gekennzeichnet ist, wie sie gewonnen wurde."
lang: "de"
source: "mei"
complete: true
---

<div id="metabolic-intelligence-budget-native-compute-from-tag-to-campus" class="anchor-alias" aria-hidden="true"></div>

<div id="abstract" class="anchor-alias" aria-hidden="true"></div>

## Zusammenfassung

Metabolic Intelligence (metabolische Intelligenz, MEI) ist Computerintelligenz, die für den Betrieb innerhalb eines festen Energiebudgets ausgelegt ist. Dieses Whitepaper definiert sie, berichtet über Emulator-, Datenblatt- und rechnergestützte Entwurfs-Verifikationsergebnisse (CAD) für ein Kühlketten-Sensor-Tag und stellt einen Test auf Protokollebene für ein Rechenzentrum vor, das Leistungsobergrenzen des Stromnetzes folgt. Jede Zahl trägt die Methode, mit der sie erzeugt wurde.

**Mit einfachen Worten**

1. Man gebe einem Computer ein festes Energiebudget vor und entwerfe ihn so, dass er innerhalb dieses Budgets die bestmögliche Antwort liefert.
2. Ein winziges Sensor-Tag, das die Frische von Lebensmitteln prüft, kann dann bei Raumtemperatur etwa acht Jahre lang mit einer Knopfzelle laufen, und unter Spannungseinbrüchen in der Kühlkette lehnt ein signiertes Budget-Tor routinemäßige Funkbaken ab, sodass sicherheitskritische Warnmeldungen weiterhin durchkommen.
3. Ein Rechenzentrum kann seine Leistungsaufnahme senken, wenn das Stromnetz dies anfordert, indem es Arbeit pausiert oder verkleinert, ohne falsche Antworten zu liefern.

<div id="1-introduction" class="anchor-alias" aria-hidden="true"></div>

## 1. Einleitung

Ein Rechensystem behandelt Energie üblicherweise als Kostengröße, die nach der Arbeit ausgewiesen wird. Hier ist Energie eine Bedingung, die vor der Arbeit festgelegt wird: ein Budget $B$, in Joule (J) für eine Aufgabe oder in Watt (W) für eine Dauerlast. Die Entwurfsfrage lautet, welche Antworten innerhalb von $B$ gewonnen werden können und wie sie mit dem geringsten Energieaufwand gewonnen werden.

Drei etablierte Ergebnisse setzen den Rahmen.

- **Landauer (1961).** Das Löschen eines Bits bei der Temperatur $T$ dissipiert mindestens $k_B T \ln 2$, mit $k_B = 1.380649 \times 10^{-23}$ J/K. Bei $T = 300$ K sind dies $2.87 \times 10^{-21}$ J.
- **Horowitz (2014).** Praktische CMOS-Operationen kosten um viele Größenordnungen mehr: etwa 0.9 pJ für eine 32-Bit-Gleitkommaaddition und etwa 640 pJ für einen 32-Bit-DRAM-Lesezugriff bei 45 nm. Datenbewegung, nicht Arithmetik, dominiert.
- **Howard (1966).** Der Informationswert (VoI) einer Beobachtung ist der erwartete Zugewinn im Auszahlungswert einer Entscheidung, wenn die Beobachtung vor der Entscheidung gemacht wird, abzüglich ihrer Kosten. Eine Beobachtung mit VoI ≤ 0 lohnt sich nicht.

Zusammen besagen diese Ergebnisse, dass die Energie pro Antwort eine physikalische Untergrenze weit unterhalb der heutigen Praxis besitzt, dass der Großteil der Lücke auf Datenbewegung entfällt und dass eine Beobachtung oder Berechnung ihre Joule nur dann wert ist, wenn sie eine Entscheidung verändern kann.

Diese Arbeit untersucht zwei Größenskalen.

| Skala | Budgeteinheit | Eingriffe | Gemessenes Ergebnis |
|---|---|---|---|
| Sensor-Tag | µW Dauerleistung; nJ bis mJ pro Ereignis | Heizer-Tastverhältnis, MCU-Schlafmodus, vorzeitiger Klassifikatorabbruch, zweiphasiges Funkbudget-Tor | Batterielebensdauer; Genauigkeit unter sequenziellem Lernen; Überleben von Kühlketten-Warnmeldungen |
| Rechenzentrum (100 MW, netzbegrenzt) | MW-Bezugsobergrenze | Pausieren, Geschwindigkeit, Modellwahl, Denkaufwand, Batterie, Lastabwurf | Minuten über der Obergrenze; Anteil bedienter interaktiver Anfragen |

<div id="2-definitions" class="anchor-alias" aria-hidden="true"></div>

## 2. Definitionen

| Begriff | Definition |
|---|---|
| Budget $B$ | Die für eine Aufgabe oder einen Standort verfügbare Energie (J) oder Leistung (W), vor Beginn der Arbeit festgelegt. |
| Nutzen $U(a)$ | Eine ausgewiesene Bewertung der Antwort $a$: Genauigkeit, ein Vollständigkeitstest oder eine bediente Anfrage. |
| Vollständigkeitsprädikat $C(z)$ | Ein ausgeschriebener Test, der einen Aufgabenzustand $z$ auf 0 oder 1 abbildet. Die Aufgabe ist abgeschlossen, wenn $C(z) = 1$ gilt. |
| Beschaffungsmechanismus $m$ | Die Art, wie eine Eingangsgröße für eine Entscheidung beschafft wird: Lookup (gespeicherten Wert lesen), Formel (geschlossene Form auswerten), Solver (Suche oder Optimierer ausführen), Modell (gelerntes Modell ausführen), Schätzung per Prior (Guess, Vorwissen verwenden). |
| Bindungsklassifikator | Eine Erkennungseinheit mit einer Bindungsstelle (einer Schablone über Eingangsmerkmalen), einer Häufigkeit (einem gelernten Gewicht), einem Kontextschalter, der steuert, welche Einheiten aktiv sind, einem Hill-Exponenten für kooperative Antwort sowie gezählten Kosten pro Bindungsprüfung. Tabellen verwenden die Kurzbezeichnung „enzyme“ (Enzym). Eine Variante auf Bitebene kommt ohne Multiplikationen aus. |
| Metabolischer Zeitplan | Ein Tastverhältnis für Messung und Heizung, das ein Überwachungsziel bei minimaler mittlerer Leistung erfüllt. |
| Netzfolgender Dienst | Ein Steuerprogramm, das Netzsignale empfängt und geordnete Eingriffe anwendet, sodass der Standortbezug unter der Obergrenze bleibt. |

**Evidenzklassen.** Jede Zahl in dieser Arbeit trägt eine der folgenden Kennzeichnungen.

| Kennzeichnung | Bedeutung | Was sie stützen kann |
|---|---|---|
| reales Protokoll | Ausgetauschte Nachrichten mit einem realen Server oder Broker | Interoperabilität, nicht Watt |
| emulatorgemessen | Befehlszählungen aus dem kompilierten Binärprogramm im Emulatorlauf | Relative Kosten, nicht Platinen-Joule |
| Datenblatt | Elektrische Herstellertabellen | Eingangsgrößen für ein Zeitplanmodell |
| CAD-verifiziert | Programmatische Entwurfsautomatisierung für Elektronik, Design-Rule-Check, Volumengeometrie und elektrothermische Simulation | Fertigungsreife und modelliertes Derating, kein Labormesswert `measured_j` |
| Host-Zähler (`reported_j`) | Differenz des Gehäuse-Energieregisters (Linux Running Average Power Limit, RAPL) auf der CAD-Build-Workstation | Host-Rechenbericht der Build-Pipeline, nicht Platinen-Joule des Tags |
| Modell mit gemessenen Kernels | Durchsatz aus gemessenen GPU-Kernels kombiniert mit veröffentlichter Leistungsaufnahme | Schätzungen der Energie pro Antwort mit Bandbreiten |
| nachgeschlagen | Veröffentlichte Mediane (zum Beispiel ausgelieferte Tokens pro Sekunde) | Vergleichsbasen |
| Berechnung | Algebra aus ausgewiesenen Eingangsgrößen | Folgerungen aus den Eingangsgrößen |
| Anlagenmodell | Ein Simulator des Leistungs- und Wärmeverhaltens eines Standorts | Szenarienvergleiche unter ausgewiesenen Annahmen |

Keine Zahlenangabe in dieser Arbeit stammt von einem externen Energiemessgerät an einem gefertigten Tag oder einem GPU-Rack. Das Seiten-Flag `board_metered` steht auf `false`, und `measured_j` bleibt durchgängig leer (`null`).

<div id="3-the-obtain-cost-jmq" class="anchor-alias" aria-hidden="true"></div>

## 3. Die Beschaffungskosten $J(m \mid q)$

Eine Entscheidung $y$ hängt von einer Eingangsgröße $q$ ab. Mechanismus $m$ beschafft $q$ mit der Energie $E_m$ (J), einer Standardabweichung $\sigma_m$ in relativen Einheiten, einer Veralterungsrate $\kappa_q$ (relative Varianz pro Sekunde) und einem Alter $t$ (s). Sei $S_q = \partial \ln y / \partial \ln q$ die Elastizität der Entscheidung bezüglich der Eingangsgröße und $\lambda$ (J) die in der Entscheidung auf dem Spiel stehende Energie. In zweiter Ordnung beträgt der erwartete Verlust durch einen Eingangsfehler der relativen Varianz $v$ gleich $\tfrac{1}{2}\lambda S_q^2 v$. Die Beschaffungskosten sind die Energie zuzüglich dieses Verlusts:

$$
J(m \mid q) = E_m + \tfrac{1}{2}\,\lambda\, S_q^2\, \mathrm{var}_m(t), \qquad \mathrm{var}_m(t) = (\sigma_m^2 + \kappa_q t)\,(1 + 3 p_m),
$$

und der gewählte Mechanismus ist $m^* = \arg\min_m J(m \mid q)$. Der Faktor $(1 + 3p_m)$ erhöht die Varianz um die Wahrscheinlichkeit $p_m$, dass der Mechanismus außerhalb seines Gültigkeitsbereichs angewandt wird; der Koeffizient 3 ist eine Modellierungsentscheidung und wird als solche ausgewiesen. $S_q$ wird durch zentrale Differenzen auf der Entscheidungsfunktion berechnet, nicht vorausgesetzt.

**Lemma A (Dominanz).** Beschaffen $m_1$ und $m_2$ dasselbe $q$ mit $E_{m_1} < E_{m_2}$ und $\mathrm{var}_{m_1} \le \mathrm{var}_{m_2}$, so gilt $J(m_1 \mid q) < J(m_2 \mid q)$ für alle $\lambda, S_q \ge 0$. *Beweis:* Beide Terme sind für $m_1$ schwach kleiner und der erste strikt kleiner. Somit schlägt ein Tabellenzugriff eine Berechnung desselben Werts, und eine geschlossene Formel schlägt ein gelerntes Modell desselben Werts.

**Lemma B (zu kaufende Präzision).** Setzt man den Verlustterm einer tolerierten Mehrkostenschwelle $\varepsilon$ (J) gleich, ergibt sich $\tfrac{1}{2}\lambda S_q^2 \sigma^2 = \varepsilon$, also $\sigma^* = \sqrt{2\varepsilon / (\lambda S_q^2)}$. Eine feinere Präzision als $\sigma^*$ kostet Energie, ohne den Verlust unter $\varepsilon$ zu senken.

**Lemma C (Aktualisierungsintervall).** Bei reiner Veralterung wächst der Verlust gemäß $\tfrac{1}{2}\lambda S_q^2 \kappa_q t$ (J). Aktualisiert man genau dann, wenn dieser Verlust die Kosten $E$ einer neuen Messung erreicht, ergibt sich $t^* = 2E / (\lambda S_q^2 \kappa_q)$ (s). Das Abtastintervall eines Sensors und die Lebensdauer eines Caches sind dieselbe Größe bei unterschiedlichem $\lambda$.

Der Schätzer für $J$ muss selbst günstig sein: Er wird per Lookup oder Formel unter einer festen Energieobergrenze ausgewertet; ist die Obergrenze erreicht, wird der Standardmechanismus verwendet.

<div id="4-sensor-tag" class="anchor-alias" aria-hidden="true"></div>

## 4. Sensor-Tag

<div id="41-classifier-cost" class="anchor-alias" aria-hidden="true"></div>

### 4.1 Klassifikatorkosten

Befehlszählungen pro Entscheidung auf einem Arm Cortex-M4 mit 12 Eingangsmerkmalen (emulatorgemessen):

| Klassifikator | Befehle pro Entscheidung |
|---|---|
| Bindungsklassifikatoren mit Familienindex und vorzeitigem Abbruch | 1,723 |
| int8-Mehrschichtperzeptron (MLP) | 2,451 |
| Bindungsklassifikatoren, erste Version ohne vorzeitigen Abbruch | 6,948 |

**Energie pro Entscheidung (Berechnung).** Das Datenblatt des STM32U3 nennt 15.5 µA/MHz bei 3.3 V; ein Taktzyklus kostet damit $15.5 \times 10^{-6}\,\text{A} \times 3.3\,\text{V} / 10^6\,\text{Hz} = 51$ pJ. Bei rund einem Befehl pro Zyklus kosten 1,723 Befehle etwa $1{,}800 \times 51\,\text{pJ} \approx 92$ nJ.

<div id="42-accuracy" class="anchor-alias" aria-hidden="true"></div>

### 4.2 Genauigkeit

| Test | Ergebnis | Evidenz |
|---|---|---|
| Gleiche simulierte Merkmale, 3 Seeds | Bindungsklassifikatoren 82.9 / 86.9 / 88.7%; MLP 82.2 / 78.0 / 87.4% | Reales Protokoll auf simulierten Merkmalen |
| Späte Lebensdauer (Tage 90 bis 180) mit driftinvarianten Merkmalen | LDA 94.9%, MLP 93.4%, Bindungsklassifikatoren 90.0% (80.8% ohne diese Merkmale), Tsetlin-Maschine 89.1% | Simulation |
| SmellNet, 50 Lebensmittel in 5 Gruppen gelernt, ohne erneuten Besuch früherer Gruppen | Bindungsklassifikatoren 77.7%; MLP ohne Replay oder Regularisierung 18.4% | Öffentlicher Datensatz |
| SmellNet über mehrere Tage | MLP 85.5%; Bindungsklassifikatoren 79.8% (identisch auf Cortex-M4) | Öffentlicher Datensatz |

Die 18.4% des MLP markieren die Untergrenze katastrophalen Vergessens, keine Vergleichsbasis für kontinuierliches Lernen. Der faire Vergleich führt Elastic Weight Consolidation (Kirkpatrick et al., 2017), Experience Replay mit kleinem Puffer (Rolnick et al., 2019) und iCaRL (Rebuffi et al., 2017) unter demselben Speicher- und Energiebudget aus, bewertet nach erhaltener Genauigkeit und Energie pro Inferenz gemäß den Regeln von MLPerf Tiny (Banbury et al., 2021). Dieser Vergleich ist spezifiziert, aber noch nicht ausgeführt. Auf tagübergreifendem SmellNet ist das MLP genauer. Driftinvariante Merkmale steigern die Genauigkeit in der späten Lebensphase bei Bindungsklassifikatoren, Bit-Bindungsklassifikatoren und Tsetlin-Maschinen um 9 bis 11 Prozentpunkte. Ein Datensatz zum Verderb von Hühnerfleisch (Anwar und Anwar, 2025) wurde intern genutzt; da für ihn keine Veröffentlichungslizenz vorliegt, erscheint hier kein Ergebnis daraus.

<div id="43-power-budget-and-battery-life" class="anchor-alias" aria-hidden="true"></div>

### 4.3 Leistungsbudget und Batterielebensdauer

Eine einzelne Messung eines Metalloxid-Gassensors kostet je nach Bauteil 0.5 bis 27 mJ (Datenblätter). Der Zeitplan führt etwa 9.6 Messungen pro Tag durch.

| Anteil | Mittlere Leistung | Evidenz |
|---|---|---|
| Heizer (Bosch BME690) | 3.0 µW | Datenblatt und Zeitplanmodell |
| MCU-Schlafmodus (ST STM32U3) | 6.9 µW | Datenblatt |
| Summe | 9.9 µW | Summe |
| Gleiches Tag mit Schlafmodus des Nordic nRF54L15 | 5.1 µW | Datenblatt |

**Prüfung des Heizerterms.** $3.0\,\mu\text{W} \times 86{,}400\,\text{s/day} / 9.6\,\text{readings/day} = 27$ mJ pro Messung, das obere Ende des Datenblattbereichs. Die Klassifikation mit 92 nJ × 9.6 pro Tag mittelt sich zu $1.0 \times 10^{-11}$ W und ist vernachlässigbar. Bei diesem Zeitplan ist der Ruhestrom, nicht das Heizen oder Klassifizieren, der größte Term; deshalb wird die MCU nach ihrem Ruhestrom ausgewählt.

**Batterielebensdauer (Berechnung).** Eine CR2032-Zelle fasst bis 2.0 V bei 21 °C und 3.0 V Nennspannung rund 235 mAh (Energizer-Datenblatt), also $0.235\,\text{A·h} \times 3600\,\text{s/h} \times 3.0\,\text{V} = 2.54$ kJ. Das Tag verbraucht $9.9 \times 10^{-6}\,\text{W} \times 3.156 \times 10^7\,\text{s/yr} = 312$ J pro Jahr; daraus folgt eine Lebensdauer von $2540 / 312 = 8.1$ Jahren ohne Selbstentladung und rund 7.5 Jahren bei 1% Selbstentladung pro Jahr. Lithium-Knopfzellen liefern unterhalb von 21 °C weniger Energie; Abschnitt 4.4 modelliert diesen elektrothermischen Spannungseinbruch über $-20\text{ °C}$, $+4\text{ °C}$ und $+25\text{ °C}$ und sichert Funkübertragungen durch ein Tor dagegen ab, während die physische Entladungsmessung auf dem Prüfstand bei Kühlkettentemperatur noch aussteht. Der Heizermittelwert von 3.0 µW impliziert ein sehr niedriges Tastverhältnis für einen Sensor, der im eingeschalteten Zustand Milliwatt zieht. Ob das Ansprechverhalten des Sensors bei diesem Tastverhältnis stabil bleibt, ist ebenfalls eine noch durchzuführende Messung.

<div id="44-reference-hardware-cold-chain-derating-and-cryptographic-budget-receipts" class="anchor-alias" aria-hidden="true"></div>

### 4.4 Referenzhardware, Kühlketten-Derating und kryptografische Budgetbelege

Um zu verifizieren, dass die Tag-Architektur elektrisch, mechanisch und unter dem Anstieg der Knopfzellenimpedanz bei tiefen Temperaturen aufgeht, erzeugt diese Studie programmatisch ein offenes Referenzpaket (`MEI-JCP-Tag-v1`) über `openie-cad` (`cad-eda`, `cad-router`, `cad-kernel`, `cad-sim`, `cad-mfg`, `cad-interop` und `cad-joules`), gekoppelt mit dem Joule Context Protocol (`JCP`, Entwurfsspezifikation `JCR-1`) und dem Provenienzverband System-and-Task-Boundary Input/Output (`SATB-IO`, `jcp-satb-cad-spine`). Die Platine liegt als exportiertes Fertigungspaket vor und wurde noch nicht physisch im Labor bestückt (`board_metered: false`, `measured_j: null`).

![Geroutetes 2-Lagen-Leiterplattenlayout des MEI-JCP-Tag-v1](/figures/mei/mei-jcp-tag-pcb.svg)

**2-Lagen-Leiterplatte (PCB) und 3D-Gehäuse (`cad-verified`).** Die Platine `MEI-JCP-Tag-v1` misst $32.0\text{ mm} \times 24.0\text{ mm}$ auf 2-lagigem 1.6-mm-FR-4 (`0.18 mm` Signalleiterbahnen, `0.30 mm / 0.56 mm` durchkontaktierte Vias). Zehn Bauteile realisieren den Regelkreis aus Messung, Inline-Schienenbilanzierung und hash-verketteter Belegspeicherung:

1. `U1` (`STM32WBA52CGU`): Ultra-Low-Power-Mikrocontroller und weitreichendes Bluetooth-Low-Energy-Funk-Tor auf `F.Cu`.
2. `U2` (`INA238AIDR`) + `R_SHUNT` (`100 mΩ`, `0.1%`, `25 ppm/°C`): 16-Bit-Inter-Integrated-Circuit-(`I2C`)-Shunt-Monitor über der rohen `CR2032`-Zuleitung (`VBAT_RAW` nach `VDD_SYS`) mit Hardware-Warnpin `JCP_ALERT`.
3. `U3` (`MB85RS256B`): 256-Kilobit-Serial-Peripheral-Interface-(`SPI`)-FRAM (ferroelektrischer Speicher mit wahlfreiem Zugriff), der den hash-verketteten `JCR-1`-Belegring über Unterspannungsphasen (Brownouts) hinweg speichert.
4. `RT1` + `R_BIAS` (`10 kΩ` Heißleiter-Teiler mit negativem Temperaturkoeffizienten, `NTC`), `C1` (`100 nF`), `C2` (`1 µF`), `J1` (5-polige Stiftleiste für Serial Wire Debug und Belegausgabe über Universal Asynchronous Receiver-Transmitter) sowie `BT1` (`Keystone 3034` `CR2032`-Halter auf `B.Cu`).

`cad-router` zerlegt alle 14 Netze in 32 Steiner-Verbindungen und routet 100.0% (`135` Kupfersegmente mit insgesamt `280.23 mm`, `14` Vias). Der Design Rule Check (`DRC`) und die Zertifizierung in `cad-eda` bestehen mit **0 Fehlern und 0 Warnungen (`CERTIFIED`)**, per Rundreise verifiziert über `.kicad_pcb`-Import/-Export zusammen mit RS-274X-Gerber-Daten, Excellon-`.drl`, Stückliste (`bom.csv`) und Bestückungsdaten (`cpl.csv`). In `cad-kernel` wird das belüftete Schnappgehäuse (`36.0 mm × 28.0 mm × 7.5 mm` Hauptschale, `41.5 mm` Gesamtbreite in X-Richtung mit einer `Ø4.0 mm`-Befestigungsöse, konvektivem Luftschlitz über `RT1` und vier internen Abstandshaltern) als geschlossener, nach außen orientierter Boundary-Representation-(`B-Rep`)-Festkörper mit einem Volumen von `2,702.12 mm³` (`2.837 g` in Acrylnitril-Butadien-Styrol, `ABS`) ausgewertet und als ISO-10303-`STEP` (`174,694 B`) sowie binäres `STL` (`852` Dreiecke) exportiert.

**Kühlketten-Elektrochemie der `CR2032` und zweiphasiges `JCP`-Tor über `10,000` Aufwachzyklen (`cad-verified`, `est_j`).** Die Auswertung von `cad-sim::battery` auf einem kalibrierten `CR2032`-Modell (`3.0 V`, `225 mAh` = `2,430 J` nominal, $R_{\text{int}}(50\%\text{ SOC}, 25\text{ °C}) = 12.0\ \Omega$, Peukert-Exponent $1.12$) quantifiziert, warum Kühlketten-Tags ausfallen, wenn routinemäßige Funkstöße nicht budgetiert sind:

| Umgebungstemperatur $T$ | $R_{\text{int}}$ bei 50% SOC (`cad-sim`) | Klemmenspannung bei 12 mA TX (50% SOC) | Nutzbare Energie bis 2.00 V bei 12 mA (`est_j`) | Routinebaken über `10,000` Aufwachzyklen (`zugelassen / abgelehnt`) | Sicherheitskritische Warnungen (`zugelassen / Versuche`) | Verifizierte `JCR-1`-Belege |
|---|---|---|---|---|---|---|
| $+25\text{ °C}$ | $12.00\ \Omega$ | $2.669\text{ V}$ ($144.0\text{ mV}$ Einbruch) | $2{,}193.12\text{ J}$ ($90.25\%$) | $500 / 0$ | $40 / 40$ ($100.0\%$) | $1{,}080$ |
| $+4\text{ °C}$ | $25.72\ \Omega$ | $2.504\text{ V}$ ($308.7\text{ mV}$ Einbruch) | $2{,}059.23\text{ J}$ ($84.74\%$) | $430 / 70$ | $40 / 40$ ($100.0\%$) | $1{,}010$ |
| $-20\text{ °C}$ | $71.78\ \Omega$ | $1.951\text{ V}$ ($861.3\text{ mV}$ Einbruch) | $0.00\text{ J}$ (ungepufferter Puls $< 2.00\text{ V}$) | $10 / 490$ | $40 / 40$ ($100.0\%$) | $590$ |

Bei $-20\text{ °C}$ erhöht das Impedanzwachstum nach Arrhenius $R_{\text{int}}$ nahezu um das Sechsfache ($71.78\ \Omega$ bei 50% Ladezustand) und zieht einen ungepufferten $12\text{ mA}$-Funkstoß auf $1.951\text{ V}$ hinunter (unter die Brownout-Schwelle von $2.00\text{ V}$). Die Aufteilung des Missionsbudgets über `jcp_grant::shard` in ein abgeschwächtes Teilbudget für Routinebaken und ein isoliertes $35\text{ mJ}$-Teilbudget für Sicherheitsüberschreitungen (vor jeder Übertragung über `jcp_runtime::Runtime::hold_chained` durchgesetzt und danach über `settle_chained` abgerechnet) lehnt unter Derating bei $-20\text{ °C}$ deterministisch $490$ von $500$ nicht-essenziellen Routinebaken ab und erhält zugleich **40 von 40 (100.0%)** sicherheitskritischen Temperaturüberschreitungswarnungen über alle $10{,}000$ Aufwachzyklen hinweg aufrecht. Jeder Lauf besteht die Ed25519-`COSE_Sign1`-Verifikation (`jcp_receipt::verify_log`) sowie die Hauptbuch-Rekonstruktion nach Absturz (`jcp_receipt::replay_ledger`).

![Vereinheitlichter Provenienzverband und Belegrückgrat aus SATB-IO, openie-cad und JCP JCR-1](/figures/mei/jcp-satb-cad-spine.svg)

**Provenienz-Meet-Halbverband und Build-Pipeline-Bilanzierung (`reported_j` vs. `est_j`).** Über den 7-stufigen `openie-cad`-Build auf einer 32-Kern-Linux-Workstation (`6.93 s` Wandzeit) erzwingt `jcp-satb-cad-spine` einen monotonen Meet-Halbverband über `280 × 280 = 78,400` getestete `(SATB boundary × attribution × mechanism)`-Paare (`0` stille Hochstufungen von Provenienz oder Schienenabdeckung), `SATB`-Falsifikator 6 (`> 5.00%` Leerlauf-Basisdrift vor/nach der Messung lässt `satb_derived_marginal_uj` aus dem signierten kanonischen deterministischen Concise-Binary-Object-Representation-Kern, `det-CBOR`, weg und behält `satb_raw_counter_uj` bei) sowie `SATB`-Schritt 7 (`|sum(phases) - window| <= 1 µJ`, beobachtetes Residuum `0 µJ`). Linux `RAPL` (`package-0`) auf dem Host zeichnete `380.20 J` (`reported_j`, herstelleropakes `HwShunt` `Partial`) neben `242.07 J` analytischem `est_j` auf (`45.15 J` graue Materialenergieschätzung für FR-4 + ABS, `14.50 J` Chargenschätzung für die SMD-Bestückung und `182.42 J` analytische Rechenschätzung), versiegelt in `8` verifizierten `JCR-1`-Belegen (`head = d5b3827b...01b2cd`), während das physische `measured_j` des Tags `null` bleibt.

<div id="5-data-center-energy-per-answer" class="anchor-alias" aria-hidden="true"></div>

## 5. Energie pro Antwort im Rechenzentrum

**Methode.** Energie pro Antwort (Wh) = Ausgabe-Tokens × Leistung pro GPU (kW) ÷ Ausgabe-Tokens pro Sekunde pro GPU ÷ 3600. Der Durchsatz stammt aus dem NVIDIA AI Configurator 0.12.0 (gemessene GPU-Kernels, SGLang, NVFP4). Die Leistung pro GPU ergibt sich aus dem veröffentlichten Durchsatz pro Chip geteilt durch den veröffentlichten Durchsatz pro MW (InferenceX): GB300 2.12 kW, B300 1.90 kW, B200 1.71 kW, Vera Rubin 3.30 kW, MI355X 2.09 kW. Die ausgelieferten Geschwindigkeiten pro Nutzer sind Mediane von Artificial Analysis: DeepSeek V4 Pro 79 Tokens/s, V4 Flash 125, Qwen3-VL 48.5.

| Arbeitslast (GB300) | Energie pro Antwort | Evidenz |
|---|---|---|
| Chat, DeepSeek V4 Pro (2k Tokens Eingang, 500 Ausgang) | 0.32 Wh bei 50 Tokens/s/Nutzer; 0.92 bei 79; 4.57 bei 159 | Modell mit gemessenen Kernels |
| Dasselbe, fusionierte Schätzung | 0.20 Wh (10. bis 90. Perzentil 0.04 bis 0.68) | Modell und nachgeschlagen |
| Chat, V4 Flash | 49 mWh bei 50 Tokens/s/Nutzer; 180 mWh bei 159 | Modell mit gemessenen Kernels |
| Agentenschritt, V4 Flash (32k Eingang, 28k im Cache, 1k Ausgang) | 0.16 Wh bei 96 Tokens/s/Nutzer | Modell mit gemessenen Kernels |
| Videoclip, 8 s in 720p (Wan 2.2) | 390 Wh | Modell |

Die Energie pro Antwort steigt mit der Geschwindigkeit pro Nutzer steil an, weil eine höhere Geschwindigkeit pro Nutzer die Batchgröße verringert, die jede GPU bedient. Die Anpassung der Streaming-Geschwindigkeit an die menschliche Lesegeschwindigkeit erhöht die geleistete Arbeit pro MW auf GB300 um geschätzte 1.92× (Bandbreite 1.19 bis 2.93) und auf Vera Rubin um 2.0× (Bandbreite 1.2 bis 3.4). Das Weiterleiten des Großteils des Chats an das kleinere Modell kombiniert mit Geschwindigkeitsanpassung ergibt geschätzte 2.3 bis 4.4×. Spekulatives Dekodieren mit einer modellierten Akzeptanzlänge von 2.8 senkt die Energie pro Ausgabe-Token um etwa 1.55×, wonach die Geschwindigkeitsanpassung noch 1.4 bis 1.8× beiträgt. Dies sind Schätzungen mit Bandbreiten; die Messung, die sie am stärksten einengen würde, ist ein Tag gemessener Energie an einem GPU-Pool.

<div id="6-grid-following-data-center" class="anchor-alias" aria-hidden="true"></div>

## 6. Netzfolgendes Rechenzentrum

<div id="61-controls-and-their-order" class="anchor-alias" aria-hidden="true"></div>

### 6.1 Eingriffe und ihre Reihenfolge

Fordert das Stromnetz eine Leistungsreduktion an, wird aufschiebbare Arbeit in einer festen Reihenfolge gesteuert: aufschiebbare Arbeit pausieren, Geschwindigkeit pro Nutzer senken, an ein kleineres Modell weiterleiten, Denkaufwand senken, Batterie entladen, Last abwerfen. Interaktive und zertifizierte Arbeit läuft bis zum Abschluss oder wird abgelehnt; sie wird nicht qualitativ abgewertet. Ein Vertrag deklariert Invarianten (zum Beispiel `never_lower_precision`, `max_deferral`), und Lastabwurf wird nur außerhalb dieser Invarianten eingesetzt. Das Weiterleiten an ein kleineres Modell ändert, welches Modell aufschiebbare Arbeit beantwortet; es wird nicht als frei von Qualitätseinbußen vorausgesetzt (V4 Flash liegt auf GPQA rund 1.5 Punkte hinter V4 Pro).

<div id="62-system" class="anchor-alias" aria-hidden="true"></div>

### 6.2 System

- **Netzsignal-Eingang:** ein OpenADR-3.1-Client (OAuth2, Polling, Lastberichte), getestet gegen den Open-Source-Server `openleadr-rs`. Reales Protokoll.
- **Rückfallebene:** ein DSX-Flex-Client über MQTT mit CloudEvents und JWS-ES256-Signaturen, getestet gegen einen realen Broker und reale Schemata. Reales Protokoll.
- **Eingriffe:** GPU-Leistungsbudgets im Dynamo-Planer, ein Gateway, das laufende Anfragen deckelt und Routing-, Denkaufwands- und Geschwindigkeitsstufen setzt, Job-Pausierung, Redfish-Knotenschlafmodus, Batteriewechselrichter.
- **Lernen:** Geschwindigkeitskurven pro Pool über rekursive kleinste Quadrate; eine Bias-Korrektur auf dem Leistungsmodell (sie lernte +5 MW an einem heißen Tag).
- **Anlage:** ein Modell eines 100-MW-GB300-Standorts. Anlagenmodell.

<div id="63-results" class="anchor-alias" aria-hidden="true"></div>

### 6.3 Ergebnisse

| Szenario | Minuten über Obergrenze | Interaktiv bedient | Anmerkung |
|---|---|---|---|
| A bis C: 60/70% Reduktion, mit Vorlaufzeit, Vorsteuerung oder ohne Vorlaufzeit | 0 | 100% | Vorlaufzeit schont vor allem die Batterie |
| D: 90/95% Reduktion, schneller Standort (159 Tokens/s/Nutzer) | 0 | 100% | Gesamter Wissens-Chat umgeleitet; Denkaufwand niedrig |
| E: 90/95% Reduktion ohne Knotenschlafmodus | 96 | 1% | Allein leerlaufende GPUs überschreiten die 10-MW-Obergrenze |
| L bis M: nachgeschlagene Geschwindigkeiten, 60/70% und 90/95% Reduktion | 0 | 100% / 52.6% | Bereits niedrige Geschwindigkeit lässt sich nicht weiter senken |
| N: keine Vorlaufzeit, keine Batterie, 10 min Reaktionszeit | 7.5 | 99.8% | Innerhalb von 225 s unter der Obergrenze |
| O: 60% Reduktion über 10 h | 0 | 100% | Fristen eingehalten |
| P: neue Obergrenze alle 5 min über 3 h | 0 | 98.8% | |
| Q: Wiederanfahrrampe auf 2 MW/min begrenzt | 0 | 100% | Maximaler Anstieg 2.9 MW/min gegenüber 29 bis 47 unbegrenzt |
| R: 90% Reduktion über 10 h | 0 | 13% | Videofristen haben laut Richtlinie Vorrang |

In keinem Lauf schlug ein Steuereingriff fehl, der Server akzeptierte jeden OpenADR-Bericht, und keine DSX-Nachricht wurde zurückgewiesen. Stand der Knotenschlafmodus zur Verfügung, betrug die Zeit über der Obergrenze in jedem Szenario null. Die Kosten für das Einhalten der Obergrenze werden als Verfügbarkeit gemessen: Der bediente interaktive Anteil sinkt in den Szenarien M, R und E auf 52.6%, 13% und 1%. Abgelehnte und aufgeschobene Arbeit wird gezählt, nicht verborgen.

**Lemma D (Schlafmodus ist bei tiefen Einschnitten erforderlich).** Übersteigt der Leerlaufbezug $P_{\text{idle}}$ die Obergrenze $P_{\text{cap}}$, kann keine Kombination aus Geschwindigkeits-, Routing- oder Denkaufwandseingriffen, die Knoten eingeschaltet lässt, die Obergrenze einhalten, weil diese Eingriffe nur auf Leistung oberhalb des Leerlaufs wirken. Szenario E belegt dies konkret: rund 10 MW Obergrenze, Leerlaufbezug darüber, 96 Minuten Überschreitung.

<div id="64-the-stop-rule" class="anchor-alias" aria-hidden="true"></div>

### 6.4 Die Stoppregel

Gilt $C(z) = 1$ und hat weitere Arbeit VoI ≤ 0, erkauft zusätzliche Energie auf dem ausgewiesenen Ziel nichts mehr. Das System setzt diesen Stopp an vier Stellen um: kein Modell ausführen, wenn Lookup oder Formel die Eingangsgröße schließt; nicht schneller streamen, als ein Mensch liest, wenn der Empfänger ein Mensch ist; pausieren oder Last abwerfen, wenn die Bezugsobergrenze bindet, geordnet nach dem geringsten Dienstverlust pro MW; einen Heizpuls überspringen, wenn die erwartete Messwertänderung unter der Schwelle liegt und das Batteriebudget bindet.

<div id="7-related-work" class="anchor-alias" aria-hidden="true"></div>

## 7. Verwandte Arbeiten

**Energiebasierte und assoziative Modelle.** Hopfield (1982) formulierte assoziatives Gedächtnis als Abstieg auf einer Energiefunktion. Krotov und Hopfield (2016) erhöhten die Speicherkapazität mit Energien höherer Ordnung (Dense Associative Memory). Ramsauer et al. (2020) zeigten, dass Softmax-Attention ein modernes Hopfield-Update ist. Hoover et al. (2023) konstruierten Attention-Schichten, die eine Token-Energie minimieren, und Gladstone et al. (2025) trainierten Transformer, die Vorhersagen durch Minimierung einer gelernten Energie treffen. Bodnia und Hanin (2026) beschreiben ein Reasoning-Modell, das über eine Energie auf Spuren bewertet wird. In all diesen Arbeiten ist „Energie“ eine skalare Zielfunktion, keine physikalische Größe in Joule.

**Latente Weltmodelle.** LeCun (2022) schlug Joint-Embedding Predictive Architectures vor. V-JEPA 2-AC (Assran et al., 2025) plant Bewegungen eines Roboterarms aus Bildzielen nach umfangreichem Video-Vortraining plus weniger als 62 Stunden Robotervideo. Die Eigenschaft des Verzichts auf Vortraining bei den Bindungsklassifikatoren in Abschnitt 4 gilt nur für diesen Pfad; latente Weltmodelle setzen umfangreiches Vortraining voraus.

**Effiziente Sequenzmodelle.** Mamba (Gu und Dao, 2023) und Mamba-2 (Dao und Gu, 2024) skalieren linear mit der Sequenzlänge bei konstanter Zustandsgröße.

**Edge-Klassifikatoren.** Tsetlin-Maschinen (Granmo, 2018) lernen aussagenlogische Klauseln; ein volldigitaler 65-nm-Beschleuniger erreicht 8.6 nJ pro MNIST-Bild (Tunheim et al., 2025). Hyperdimensionales Rechnen (Kanerva, 2009) rechnet auf hochdimensionalen Zufallsvektoren.

**Substrate.** Intels Hala Point vereint 1,152 Loihi-2-Prozessoren bei einer angegebenen Maximalleistung von 2,600 W (Intel, 2024). Chen et al. (2025) führten ALBERT auf einem analogen 14-nm-In-Memory-Chip aus. Ahmed et al. (2025) betrieben ResNet, BERT und einen Atari-Agenten auf einem photonischen Prozessor. Eine veröffentlichte Energieziffer für neuromorphe Gassensorik wurde nicht gefunden.

**Energiebewusstes Serving.** PEARL, OmniRouter (2025) und energiebewusstes Routing für Reasoning-Modelle (2026) wählen aus, welches Sprachmodell antwortet. NVIDIA Dynamo 1.5 ergänzt leistungsbewusste Skalierung, und DSX Flex (Emerald AI, 2026) stellt dem Stromnetz Standortflexibilität bereit. Die Beschaffungskosten aus Abschnitt 3 unterscheiden sich dadurch, dass sie bereits vor dem Start irgendeines Modells zwischen modellfreien Mechanismen wählen.

**Preis und Energie.** Der Geldpreis einer festen Inferenzfähigkeit ist stark gefallen (Epoch AI, 2025). Ein fallender Preis senkt jedoch nicht die physikalische Energie pro Operation, die Landauer und Horowitz nach unten beschränken.

<div id="8-limits" class="anchor-alias" aria-hidden="true"></div>

## 8. Grenzen

- Keine Zahl stammt von einem externen Energiemessgerät an einem physisch aufgebauten Tag oder einem GPU-Pool (`board_metered: false`, `measured_j: null`). Die Dauerleistung des Tags ergibt sich aus Datenblatt plus Zeitplanmodell; Befehlszählungen sind emulatorgemessen; die 2-Lagen-Leiterplatte `MEI-JCP-Tag-v1`, das 3D-Gehäuse und die Knopfzellen-Impedanzkurven bei `-20 °C / +4 °C / +25 °C` sind CAD-verifizierte Fertigungsexporte und elektrochemische Simulationen (`est_j`), wobei die Linux-`RAPL`-Host-Build-Zähler strikt in `reported_j` geführt werden; die Leistung des Rechenzentrums entstammt einem über reale Protokolle angesteuerten Anlagenmodell.
- Während Abschnitt 4.4 den Arrhenius-Impedanzeinbruch einer `CR2032` modelliert und die `JCP`-Funkablehnung über `10,000` Aufwachzyklen in der Simulation verifiziert, stehen die physische Klimakammer-Entladung bestückter `MEI-JCP-Tag-v1`-Platinen sowie das Ansprechverhalten des Gassensors beim angegebenen Heizer-Tastverhältnis als Labormessungen noch aus.
- Der Vergleich zum sequenziellen Lernen verwendet ein MLP ohne Methoden des kontinuierlichen Lernens; der faire Vergleich ist spezifiziert, aber noch nicht durchgeführt.
- Angaben zur Energie pro Antwort sind Schätzungen mit Bandbreiten vom 10. bis zum 90. Perzentil.
- Es wird weder eine Aussage über eingespartes Wasser noch über Gleichwertigkeit mit einem unbegrenzten Standort unter derselben Arbeitslast getroffen.

<div id="9-conclusion" class="anchor-alias" aria-hidden="true"></div>

## 9. Fazit

Wird Energie vor Beginn der Arbeit als Budget vorgegeben, werden mehrere Entwurfsentscheidungen zu Berechnungen: welcher Mechanismus eine Eingangsgröße beschafft (Abschnitt 3), wie oft ein Sensor abtastet (Lemma C), welche Funkübertragungen ein Kühlketten-Tag zulässt, wenn die Zellimpedanz bei tiefen Temperaturen steigt (Abschnitt 4.4), und welche Eingriffe ein Standort unter einer Netzobergrenze anwendet (Abschnitt 6). Auf dem Tag liefert der Raumtemperatur-Zeitplan bei 9.9 µW rund 8 Jahre Laufzeit mit einer Knopfzelle, und das DRC-fehlerfreie Referenzpaket `MEI-JCP-Tag-v1` (`32 mm × 24 mm` 2-Lagen-PCB + belüftetes Gehäuse mit `36 mm × 28 mm × 7.5 mm` + Ed25519-`JCR-1`-Belegring) verifiziert in der Simulation, dass zweiphasiges `hold`- / `settle`-Sharding 100% der sicherheitskritischen Überschreitungswarnungen bewahrt, wenn der Spannungseinbruch bei $-20\text{ °C}$ die Ablehnung von Routinebaken erzwingt. Am Rechenzentrumsstandort hielten in fester Reihenfolge angewandte Eingriffe den Leistungsbezug in jedem modellierten Szenario mit Knotenschlafmodus unter der Obergrenze, zu gemessenen Kosten beim interaktiven Dienstanteil. Die nächsten Messungen erfordern ein externes Energiemessgerät: bestückte `MEI-JCP-Tag-v1`-Platinen-Shunts in einer Kältekammer sowie einen Tag Energiemessung an einem GPU-Pool.

<div id="91-november-2026-horizon-h56-hypervisor-alif-dk-e7-quorum-and-post-quantum-receipt-spine--d744028---87b3a52---90fa086" class="anchor-alias" aria-hidden="true"></div>

### 9.1 November 2026: Horizon-`H56`-Hypervisor, Alif-DK-E7-Quorum und Post-Quanten-Beleg-Rückgrat (`@ d744028` / `@ 87b3a52` / `@ 90fa086`)

Begleitende Systemmeilensteine über [The Search for JouleOS](/products/jouleos/) (`joule-os-sota @ d744028`, `hardware-invariance @ 87b3a52`, `joule-os-tristack @ 90fa086`) und [`open-standards`](/standards/) hinweg erweitern das in Abschnitt 4.4 genutzte `JCP`- und `JCR-1`-Belegrückgrat:

- **Horizon-`H56`-`seL4`-Hypervisor und Live-Quorum auf Alif Ensemble DK-E7**: Isoliert `netd`, `signer` und `intentd` über einen `26-PD`- + `3-VM`-`seL4`-Hypervisor (`0` Ring-0-Codezeilen für Treiber/JSON/TLS/Ed25519) über `VirtIO 1.2` (`Split` + `Packed` + `IN_ORDER` + `RING_RESET` + `MultiPort`), gekoppelt mit einem Live-Hardware-Quorum über den **Alif Ensemble DK-E7**-4-CPU-Komplex, duale `Ethos-U55`-Vela-(`CONV+POOL+ADD`)-Mikro-NPUs und bidirektionales `J28 DWMAC`-Ethernet.
- **Post-Quanten-Kryptografie-Tore, `55` Beweise in Lean `4.36.0` und `JCR-1 v1.2`**: Ergänzt Tore für `FIPS 203 ML-KEM-512`, `ML-DSA-44`, `SLH-DSA-SHA3-128` und `NIST SP 800-232 Ascon` neben `55` vom Kernel geprüften Theoremen in Lean `4.36.0`, während `open-standards` die `JCP`-Klauseln `C17`, `C21`, `C25` und `C36` formalisiert (dauerhafte Annahmeströme für Nachträge, exakte `u64`-Abbuchung kontaminierter Unterbudgets, Zähleraktualisierungs-Mindestintervalle von `RAPL 10 ms` und `NVML 100 ms`, unterhalb derer Zeitspannen als `Est` und niemals als `HwShunt` eingestuft werden, `S2`-WebAssembly-Fuel- und MicroVM-Energieüberschreitungs-Versiegelung sowie `DPoP`- + `RFC 9396/8693`-Berechtigungsabschwächung), hybride zusammengesetzte `JCR-1 v1.2`-Belege aus `ML-DSA + Ed25519` (`213` sprachübergreifende Urteile) sowie kontrafaktische Zitatabsicherung in `JouleClaw` mit Merkle-Sicherheitsprotokollen nach Anhang III der EU-Maschinenverordnung (`board_metered: false` und `measured_j: null` bleiben für `MEI-JCP-Tag-v1` bis zur physischen Shunt-Messung in der Kältekammer unverändert).

<div id="appendix-a-notation" class="anchor-alias" aria-hidden="true"></div>

## Anhang A. Notation

| Symbol | Bedeutung | Einheit |
|---|---|---|
| $B$ | Energie- oder Leistungsbudget | J oder W |
| $C(z)$ | Vollständigkeitsprädikat | 0 oder 1 |
| $q$, $y$ | Eingangsgröße und Entscheidung | |
| $m$ | Beschaffungsmechanismus | |
| $E_m$ | Energie des Mechanismus $m$ | J |
| $S_q$ | Elastizität $\partial \ln y / \partial \ln q$ | dimensionslos |
| $\lambda$ | Auf dem Spiel stehende Energie | J |
| $\sigma_m$ | Standardabweichung des beschafften Werts | relativ |
| $\kappa_q$ | Veralterungsrate | relative Varianz pro s |
| $t$ | Alter des Werts | s |
| $p_m$ | Wahrscheinlichkeit der Nutzung außerhalb des Gültigkeitsbereichs | |
| $J(m \mid q)$ | Beschaffungskosten | J |
| $P_{\text{cap}}$, $P_{\text{idle}}$ | Netzobergrenze und Leerlaufbezug | W |

<div id="references" class="anchor-alias" aria-hidden="true"></div>

## Literatur

Ahmed, S. R., et al. (2025). Universal photonic artificial intelligence acceleration. *Nature*. https://doi.org/10.1038/s41586-025-08854-x

Assran, M., et al. (2025). V-JEPA 2: Self-Supervised Video Models Enable Understanding, Prediction and Planning. arXiv:2506.09985.

Banbury, C., et al. (2021). MLPerf Tiny Benchmark. arXiv:2106.07597.

Bodnia, E., and Hanin, B. (2026). Energy-Based Models for Reasoning, LLMs for the Interface. https://logicalintelligence.com/blog/energy-based-models-for-reasoning

Bosch Sensortec BME690; Renesas ZMOD4410; Sensirion SGP41; ST STM32U3; ST STM32WBA52; Nordic nRF54L15; Texas Instruments INA238; Fujitsu MB85RS256B. Product datasheets, 2026.

Chen, A., et al. (2025). Demonstration of transformer-based ALBERT model on a 14nm analog AI inference chip. *Nature Communications*. https://doi.org/10.1038/s41467-025-63794-4

Dao, T., and Gu, A. (2024). Transformers are SSMs: Generalized Models and Efficient Algorithms Through Structured State Space Duality. arXiv:2405.21060.

Emerald AI (2026). DSX Flex deployment with NVIDIA and Silicon Valley Power. https://www.emeraldai.co/blog/nvidia-dsx-pilot-framework

Energizer. CR2032 product datasheet. https://data.energizer.com/pdfs/cr2032.pdf

Epoch AI (2025). LLM inference prices. https://epoch.ai/data-insights

Gladstone, A., et al. (2025). Energy-Based Transformers are Scalable Learners and Thinkers. arXiv:2507.02092.

Granmo, O.-C. (2018). The Tsetlin Machine. arXiv:1804.01508.

Gu, A., and Dao, T. (2023). Mamba: Linear-Time Sequence Modeling with Selective State Spaces. arXiv:2312.00752.

Hoover, B., et al. (2023). Energy Transformer. NeurIPS. arXiv:2302.07253.

Hopfield, J. J. (1982). Neural networks and physical systems with emergent collective computational abilities. *PNAS* 79(8):2554-2558.

Horowitz, M. (2014). Computing's energy problem (and what we can do about it). ISSCC, 10-14.

Howard, R. A. (1966). Information Value Theory. *IEEE Transactions on Systems Science and Cybernetics* 2(1):22-26.

InferenceX (2026). Vera Rubin NVL72 agentic inference. https://inferencex.semianalysis.com/blog/vera-rubin-nvl72-agentic-inference

Intel (2024). Hala Point neuromorphic system. https://newsroom.intel.com/artificial-intelligence/intel-builds-worlds-largest-neuromorphic-system-to-enable-more-sustainable-ai

Kanerva, P. (2009). Hyperdimensional Computing. *Cognitive Computation* 1:139-159.

Kirkpatrick, J., et al. (2017). Overcoming catastrophic forgetting in neural networks. *PNAS* 114(13):3521-3526.

Krotov, D., and Hopfield, J. J. (2016). Dense Associative Memory for Pattern Recognition. arXiv:1606.01164.

Landauer, R. (1961). Irreversibility and Heat Generation in the Computing Process. *IBM Journal of Research and Development* 5(3):183-191.

LeCun, Y. (2022). A Path Towards Autonomous Machine Intelligence, version 0.9.2. https://openreview.net/pdf?id=BZ5a1r-kVsf

NVIDIA (2026). Dynamo 1.5 documentation. https://docs.nvidia.com/dynamo

OmniRouter (2025). arXiv:2502.20576.

OpenADR Alliance. OpenADR 3.1 specification; openleadr-rs reference server.

Ramsauer, H., et al. (2020). Hopfield Networks is All You Need. arXiv:2008.02217.

Rebuffi, S.-A., et al. (2017). iCaRL: Incremental Classifier and Representation Learning. CVPR.

Rolnick, D., et al. (2019). Experience Replay for Continual Learning. NeurIPS. arXiv:1811.11682.

Transaction Science (2026). Joule Context Protocol (`JCP` / `JCR-1`) draft specification. https://jcp.transaction.science/

Tunheim, S. A., et al. (2025). An All-digital 65-nm Tsetlin Machine Image Classification Accelerator with 8.6 nJ per MNIST Frame. arXiv:2501.19347.
