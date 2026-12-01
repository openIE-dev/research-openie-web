---
title: "Metabolic Intelligence : calcul nativement régi par budget, de l'étiquette au campus"
deck: "Une intelligence informatique conçue pour s'exécuter à l'intérieur d'un budget d'énergie fixe, mesurée sur une étiquette capteur de chaîne du froid et modélisée pour un centre de données asservi au réseau électrique, chaque chiffre étant étiqueté selon la méthode qui l'a produit."
lang: "fr"
source: "mei"
complete: true
---

<div id="metabolic-intelligence-budget-native-compute-from-tag-to-campus" class="anchor-alias" aria-hidden="true"></div>

<div id="abstract" class="anchor-alias" aria-hidden="true"></div>

## Résumé

Metabolic Intelligence (intelligence métabolique), abrégé MEI, est une intelligence informatique conçue pour fonctionner à l'intérieur d'un budget d'énergie fixe. Ce livre blanc la définit, présente des résultats de vérification par émulateur, fiches techniques et conception assistée par ordinateur (CAO) pour une étiquette capteur de chaîne du froid, et rapporte un essai au niveau protocole d'un centre de données qui suit des plafonds de puissance du réseau électrique. Chaque chiffre porte la mention de la méthode qui l'a produit.

**En termes simples**

1. Donnez à un ordinateur un budget d'énergie fixe et concevez-le pour fournir la meilleure réponse possible à l'intérieur de ce budget.
2. Une minuscule étiquette capteur qui contrôle la fraîcheur des aliments peut alors fonctionner pendant environ huit ans sur une pile bouton à température ambiante, et, sous chute de tension en chaîne du froid, une porte budgétaire signée oppose un refus aux balises radio de routine afin que les alertes critiques de sécurité continuent de passer.
3. Un centre de données peut réduire sa consommation électrique lorsque le réseau le demande, en mettant en pause ou en réduisant des tâches, sans donner de réponses erronées.

<div id="1-introduction" class="anchor-alias" aria-hidden="true"></div>

## 1. Introduction

Un système informatique traite d'ordinaire l'énergie comme un coût constaté après l'exécution du travail. Ici, l'énergie est une condition posée avant le travail : un budget $B$, exprimé en joules (J) pour une tâche ou en watts (W) pour une charge soutenue. La question de conception consiste à déterminer quelles réponses peuvent être obtenues à l'intérieur de $B$, et comment les obtenir avec le moins d'énergie possible.

Trois résultats établis posent le cadre.

- **Landauer (1961).** Effacer un bit à la température $T$ dissipe au moins $k_B T \ln 2$, avec $k_B = 1.380649 \times 10^{-23}$ J/K. À $T = 300$ K, cela vaut $2.87 \times 10^{-21}$ J.
- **Horowitz (2014).** Les opérations CMOS pratiques coûtent plusieurs ordres de grandeur de plus : environ 0,9 pJ pour une addition en virgule flottante sur 32 bits et environ 640 pJ pour une lecture DRAM de 32 bits en technologie 45 nm. Le déplacement des données, et non l'arithmétique, domine.
- **Howard (1966).** La valeur de l'information (VoI) d'une observation est le gain espéré sur le résultat d'une décision obtenu en effectuant cette observation avant de décider, diminué de son coût. Une observation ayant VoI ≤ 0 ne mérite pas d'être effectuée.

Ensemble, ces résultats indiquent que l'énergie par réponse possède un plancher physique très inférieur aux pratiques actuelles, que l'essentiel de l'écart provient du déplacement des données, et qu'une observation ou un calcul ne vaut ses joules que lorsqu'il peut modifier une décision.

L'étude porte sur deux échelles.

| Échelle | Unité de budget | Commandes | Résultat mesuré |
|---|---|---|---|
| Étiquette capteur | µW soutenus ; nJ à mJ par événement | Rapport cyclique de chauffe, veille MCU, sortie anticipée du classifieur, porte budgétaire radio à deux phases | Autonomie sur pile ; exactitude en apprentissage séquentiel ; survie des alertes en chaîne du froid |
| Centre de données (100 MW, plafonné par le réseau) | Plafond d'importation en MW | Pause, débit, choix du modèle, effort, batterie, délestage | Minutes au-dessus du plafond ; part des requêtes interactives servies |

<div id="2-definitions" class="anchor-alias" aria-hidden="true"></div>

## 2. Définitions

| Terme | Définition |
|---|---|
| Budget $B$ | L'énergie (J) ou la puissance (W) disponible pour une tâche ou un site, fixée avant l'exécution du travail. |
| Utilité $U(a)$ | Un score déclaré de la réponse $a$ : exactitude, test de complétude ou requête servie. |
| Prédicat de complétude $C(z)$ | Un test explicite qui associe un état de tâche $z$ à 0 ou 1. La tâche est achevée lorsque $C(z) = 1$. |
| Mécanisme d'obtention $m$ | La façon dont une entrée de décision est acquise : Lookup (lire une valeur stockée), Formula (évaluer une formule analytique), Solver (exécuter une recherche ou un optimiseur), Model (exécuter un modèle appris), Guess (utiliser une loi a priori). |
| Classifieur à liaison | Une unité de reconnaissance dotée d'un site de liaison (un gabarit sur les caractéristiques d'entrée), d'une abondance (un poids appris), d'un commutateur de contexte qui contrôle quelles unités sont actives, d'un exposant de Hill pour la réponse coopérative, et d'un coût compté par vérification de liaison. Les tableaux utilisent l'étiquette courte "enzyme". Une variante au niveau bit n'utilise aucune multiplication. |
| Ordonnancement métabolique | Un rapport cyclique de mesure et de chauffe qui satisfait un objectif de surveillance à puissance moyenne minimale. |
| Service asservi au réseau | Un programme de commande qui reçoit les signaux du réseau électrique et applique des commandes ordonnées afin que la puissance importée par le site demeure sous le plafond. |

**Classes de preuve.** Chaque chiffre de cet article porte l'une des étiquettes suivantes.

| Étiquette | Signification | Ce qu'elle permet d'étayer |
|---|---|---|
| real protocol | Messages échangés avec un serveur ou courtier réel | Interopérabilité, non des watts |
| emulator-measured | Comptages d'instructions du binaire compilé exécuté sous émulateur | Coût relatif, non des joules sur carte |
| datasheet | Tables électriques du fabricant | Entrées d'un modèle d'ordonnancement |
| cad-verified | Conception électronique assistée par ordinateur programmatique, vérification des règles de dessin, géométrie solide et simulation électrothermique | Aptitude à la fabrication et déclassement modélisé, non un `measured_j` sur banc |
| host-counter (`reported_j`) | Variation du registre d'énergie de boîtier (Linux Running Average Power Limit, RAPL) sur la station de travail de génération CAO | Comptabilisation du calcul hôte du pipeline de construction, non les joules sur la carte de l'étiquette |
| measured-kernel model | Débit issu de noyaux GPU mesurés combiné à la puissance publiée | Estimations d'énergie par réponse assorties d'intervalles |
| looked-up | Médianes publiées (par exemple le nombre de tokens servis par seconde) | Lignes de référence |
| calculation | Algèbre à partir d'entrées explicites | Conséquences logiques des entrées |
| plant model | Simulateur du comportement électrique et thermique d'un site | Comparaisons de scénarios sous hypothèses explicites |

Aucun chiffre de cet article ne provient d'un wattmètre externe branché sur une étiquette fabriquée ou une baie de GPU. L'indicateur de page `board_metered` vaut false, et `measured_j` demeure absent (`null`) partout.

<div id="3-the-obtain-cost-jmq" class="anchor-alias" aria-hidden="true"></div>

## 3. Le coût d'obtention $J(m \mid q)$

Une décision $y$ dépend d'une grandeur d'entrée $q$. Le mécanisme $m$ obtient $q$ avec une énergie $E_m$ (J), un écart-type $\sigma_m$ en unités relatives, un taux d'obsolescence $\kappa_q$ (variance relative par seconde) et un âge $t$ (s). Soit $S_q = \partial \ln y / \partial \ln q$ l'élasticité de la décision par rapport à l'entrée, et soit $\lambda$ (J) l'énergie en jeu dans la décision. Au second ordre, la perte espérée due à une erreur d'entrée de variance relative $v$ vaut $\tfrac{1}{2}\lambda S_q^2 v$. Le coût d'obtention est la somme de l'énergie et de cette perte :

$$
J(m \mid q) = E_m + \tfrac{1}{2}\,\lambda\, S_q^2\, \mathrm{var}_m(t), \qquad \mathrm{var}_m(t) = (\sigma_m^2 + \kappa_q t)\,(1 + 3 p_m),
$$

et le mécanisme retenu est $m^* = \arg\min_m J(m \mid q)$. Le facteur $(1 + 3p_m)$ majore la variance selon la probabilité $p_m$ que le mécanisme soit appliqué hors de son domaine de validité ; le coefficient 3 est un choix de modélisation, déclaré comme tel. $S_q$ est calculé par différences centrées sur la fonction de décision, et non supposé.

**Lemme A (dominance).** Si $m_1$ et $m_2$ obtiennent le même $q$ avec $E_{m_1} < E_{m_2}$ et $\mathrm{var}_{m_1} \le \mathrm{var}_{m_2}$, alors $J(m_1 \mid q) < J(m_2 \mid q)$ pour tous $\lambda, S_q \ge 0$. *Preuve :* les deux termes sont au sens large plus petits pour $m_1$, et le premier l'est strictement. Ainsi, une lecture de table bat le calcul de la même valeur, et une formule fermée bat un modèle appris de la même valeur.

**Lemme B (précision à acheter).** En égalant le terme de perte à un surcoût toléré $\varepsilon$ (J), on obtient $\tfrac{1}{2}\lambda S_q^2 \sigma^2 = \varepsilon$, d'où $\sigma^* = \sqrt{2\varepsilon / (\lambda S_q^2)}$. Une précision plus fine que $\sigma^*$ dépense de l'énergie sans abaisser la perte sous $\varepsilon$.

**Lemme C (intervalle de rafraîchissement).** En présence de la seule obsolescence, la perte croît comme $\tfrac{1}{2}\lambda S_q^2 \kappa_q t$ (J). Rafraîchir lorsque cette perte atteint le coût $E$ d'une nouvelle lecture donne $t^* = 2E / (\lambda S_q^2 \kappa_q)$ (s). L'intervalle d'échantillonnage d'un capteur et la durée de vie d'un cache sont une seule et même grandeur évaluée à différents $\lambda$.

L'estimateur de $J$ doit lui-même être peu coûteux : il est évalué par Lookup ou Formula sous un plafond d'énergie fixe, et lorsque ce plafond est atteint, le mécanisme par défaut est employé.

<div id="4-sensor-tag" class="anchor-alias" aria-hidden="true"></div>

## 4. Étiquette capteur

<div id="41-classifier-cost" class="anchor-alias" aria-hidden="true"></div>

### 4.1 Coût du classifieur

Nombre d'instructions par décision sur un Arm Cortex-M4 avec 12 caractéristiques d'entrée (`emulator-measured`) :

| Classifieur | Instructions par décision |
|---|---|
| Classifieurs à liaison avec index de familles et sortie anticipée | 1,723 |
| Perceptron multicouche (MLP) int8 | 2,451 |
| Classifieurs à liaison, première version sans sortie anticipée | 6,948 |

**Énergie par décision (`calculation`).** La fiche technique du STM32U3 indique 15,5 µA/MHz sous 3,3 V, de sorte qu'un cycle d'horloge coûte $15.5 \times 10^{-6}\,\text{A} \times 3.3\,\text{V} / 10^6\,\text{Hz} = 51$ pJ. À raison d'environ une instruction par cycle, 1 723 instructions coûtent environ $1{,}800 \times 51\,\text{pJ} \approx 92$ nJ.

<div id="42-accuracy" class="anchor-alias" aria-hidden="true"></div>

### 4.2 Exactitude

| Essai | Résultat | Preuve |
|---|---|---|
| Mêmes caractéristiques simulées, 3 graines | Classifieurs à liaison 82,9 / 86,9 / 88,7 % ; MLP 82,2 / 78,0 / 87,4 % | Protocole réel sur caractéristiques simulées |
| Fin de vie (jours 90 à 180) avec caractéristiques invariantes à la dérive | LDA 94,9 %, MLP 93,4 %, classifieurs à liaison 90,0 % (80,8 % sans ces caractéristiques), machine de Tsetlin 89,1 % | Simulation |
| SmellNet, 50 aliments appris en 5 groupes, sans revisiter les groupes antérieurs | Classifieurs à liaison 77,7 % ; MLP sans rejeu ni régularisation 18,4 % | Jeu de données public |
| SmellNet sur plusieurs jours | MLP 85,5 % ; classifieurs à liaison 79,8 % (identique sur Cortex-M4) | Jeu de données public |

Le score de 18,4 % du MLP représente le plancher d'oubli catastrophique, et non une référence d'apprentissage continu. La comparaison équitable exécute la consolidation élastique des poids (Kirkpatrick et al., 2017), le rejeu d'expérience avec petit tampon (Rolnick et al., 2019) et iCaRL (Rebuffi et al., 2017) sous le même budget de mémoire et d'énergie, évalués selon l'exactitude retenue et l'énergie par inférence suivant les règles MLPerf Tiny (Banbury et al., 2021). Cette comparaison est spécifiée mais n'a pas encore été exécutée. Sur SmellNet inter-jours, le MLP est plus exact. Les caractéristiques invariantes à la dérive ajoutent 9 à 11 points d'exactitude en fin de vie aux classifieurs à liaison, aux classifieurs à liaison au niveau bit et aux machines de Tsetlin. Un jeu de données d'altération de viande de poulet (Anwar et Anwar, 2025) a été utilisé en interne ; il ne dispose d'aucune licence de publication, de sorte qu'aucun résultat en provenant ne figure ici.

<div id="43-power-budget-and-battery-life" class="anchor-alias" aria-hidden="true"></div>

### 4.3 Budget de puissance et autonomie sur pile

Une lecture d'un capteur de gaz à oxyde métallique coûte de 0,5 à 27 mJ selon le composant (fiches techniques). L'ordonnancement effectue environ 9,6 lectures par jour.

| Terme | Puissance moyenne | Preuve |
|---|---|---|
| Élément chauffant (Bosch BME690) | 3,0 µW | Fiche technique et modèle d'ordonnancement |
| Veille MCU (ST STM32U3) | 6,9 µW | Fiche technique |
| Total | 9,9 µW | Somme |
| Même étiquette avec veille Nordic nRF54L15 | 5,1 µW | Fiche technique |

**Vérification du terme de chauffe.** $3.0\,\mu\text{W} \times 86{,}400\,\text{s/day} / 9.6\,\text{readings/day} = 27$ mJ par lecture, soit la borne supérieure de la plage des fiches techniques. La classification à 92 nJ × 9,6 par jour représente en moyenne $1.0 \times 10^{-11}$ W, quantité négligeable. À cette cadence, le courant de veille, et non la chauffe ni la classification, constitue le terme prépondérant : le MCU est donc choisi pour son courant de veille.

**Autonomie sur pile (`calculation`).** Une pile bouton CR2032 contient environ 235 mAh jusqu'à 2,0 V à 21 °C sous 3,0 V nominal (fiche technique Energizer), soit $0.235\,\text{A·h} \times 3600\,\text{s/h} \times 3.0\,\text{V} = 2.54$ kJ. L'étiquette consomme $9.9 \times 10^{-6}\,\text{W} \times 3.156 \times 10^7\,\text{s/yr} = 312$ J par an ; l'autonomie vaut donc $2540 / 312 = 8.1$ ans sans autodécharge et environ 7,5 ans avec 1 % d'autodécharge annuelle. Les piles bouton au lithium délivrent moins d'énergie en dessous de 21 °C ; la Section 4.4 modélise cette chute électrothermique à $-20\text{ °C}$, $+4\text{ °C}$ et $+25\text{ °C}$ et conditionne les émissions radio par une porte budgétaire correspondante, tandis que la décharge physique sur banc à température de chaîne du froid demeure une mesure restant à effectuer. La moyenne de chauffe de 3,0 µW implique un rapport cyclique très faible pour un capteur qui appelle plusieurs milliwatts lorsqu'il est actif. Vérifier si la réponse de détection se maintient à ce rapport cyclique constitue également une mesure restant à réaliser.

<div id="44-reference-hardware-cold-chain-derating-and-cryptographic-budget-receipts" class="anchor-alias" aria-hidden="true"></div>

### 4.4 Matériel de référence, déclassement en chaîne du froid et reçus budgétaires cryptographiques

Pour vérifier que l'architecture de l'étiquette se boucle électriquement, mécaniquement et face à la hausse d'impédance de la pile bouton à basse température, cette étude engendre de manière programmatique un dossier matériel ouvert de référence (`MEI-JCP-Tag-v1`) au moyen d'`openie-cad` (`cad-eda`, `cad-router`, `cad-kernel`, `cad-sim`, `cad-mfg`, `cad-interop` et `cad-joules`), couplé au Joule Context Protocol (`JCP`, spécification provisoire `JCR-1`) et au treillis de provenance System-and-Task-Boundary Input/Output (`SATB-IO`, `jcp-satb-cad-spine`). La carte est un dossier de fabrication exporté, non encore assemblé physiquement sur banc (`board_metered: false`, `measured_j: null`).

![Routage du circuit imprimé à 2 couches MEI-JCP-Tag-v1](/figures/mei/mei-jcp-tag-pcb.svg)

**Circuit imprimé (PCB) à 2 couches et boîtier 3D (`cad-verified`).** La carte `MEI-JCP-Tag-v1` mesure $32.0\text{ mm} \times 24.0\text{ mm}$ sur un substrat FR-4 double couche de 1,6 mm (pistes de signal de `0.18 mm`, vias traversants métallisés de `0.30 mm / 0.56 mm`). Dix composants réalisent la boucle de détection, de comptabilité de rail en ligne et de stockage des reçus chaînés par hachage :

1. `U1` (`STM32WBA52CGU`) : microcontrôleur ultra-basse consommation et porte radio Bluetooth Low Energy longue portée sur `F.Cu`.
2. `U2` (`INA238AIDR`) + `R_SHUNT` (`100 mΩ`, `0.1%`, `25 ppm/°C`) : moniteur de shunt 16 bits sur bus inter-circuits intégrés (`I2C`) placé sur l'alimentation brute `CR2032` (`VBAT_RAW` vers `VDD_SYS`) avec broche d'alerte matérielle `JCP_ALERT`.
3. `U3` (`MB85RS256B`) : mémoire vive ferroélectrique (`FRAM`) de 256 kilobits à interface périphérique série (`SPI`) conservant l'anneau de reçus `JCR-1` chaînés par hachage à travers les baisses de tension.
4. `RT1` + `R_BIAS` (pont diviseur à thermistance `10 kΩ` à coefficient de température négatif, `NTC`), `C1` (`100 nF`), `C2` (`1 µF`), `J1` (connecteur à 5 broches pour le débogage sur fil série et le vidage des reçus par émetteur-récepteur asynchrone universel) et `BT1` (support `CR2032` `Keystone 3034` sur `B.Cu`).

`cad-router` décompose l'ensemble des 14 équipotentielles en 32 connexions de Steiner et route 100,0 % du dessin (`135` segments de cuivre totalisant `280.23 mm`, `14` vias). La vérification des règles de dessin (`DRC`) et la certification de `cad-eda` réussissent avec **0 erreur et 0 avertissement (`CERTIFIED`)**, vérifiées en aller-retour par importation et exportation `.kicad_pcb` parallèlement aux fichiers Gerber RS-274X, au perçage Excellon `.drl`, à la nomenclature (`bom.csv`) et au placement des composants (`cpl.csv`). Dans `cad-kernel`, le boîtier ventilé à encliquetage (coque principale `36.0 mm × 28.0 mm × 7.5 mm`, envergure totale en X de `41.5 mm` avec œillet d'attache de `Ø4.0 mm`, fente de convection au-dessus de `RT1` et quatre entretoises internes) s'évalue comme un solide fermé orienté vers l'extérieur en représentation par frontières (`B-Rep`) d'un volume de `2,702.12 mm³` (`2.837 g` en acrylonitrile butadiène styrène, `ABS`), exporté aux formats ISO-10303 `STEP` (`174,694 B`) et `STL` binaire (`852` triangles).

**Électrochimie `CR2032` en chaîne du froid et porte `JCP` à deux phases sur `10,000` réveils (`cad-verified`, `est_j`).** L'évaluation de `cad-sim::battery` sur un modèle `CR2032` étalonné (`3.0 V`, `225 mAh` = `2,430 J` nominaux, $R_{\text{int}}(50\%\text{ SOC}, 25\text{ °C}) = 12.0\ \Omega$, exposant de Peukert $1.12$) quantifie la raison pour laquelle les étiquettes de chaîne du froid défaillent lorsque les rafales radio de routine ne sont pas budgétées :

| $T$ ambiante | $R_{\text{int}}$ à 50 % de SOC (`cad-sim`) | Tension aux bornes sous émission TX de 12 mA (50 % de SOC) | Énergie utilisable jusqu'à 2,00 V sous 12 mA (`est_j`) | Balises de routine sur `10,000` réveils (`allow / refused`) | Alertes critiques de sécurité (`allow / attempts`) | Reçus `JCR-1` vérifiés |
|---|---|---|---|---|---|---|
| $+25\text{ °C}$ | $12.00\ \Omega$ | $2.669\text{ V}$ (chute de $144.0\text{ mV}$) | $2{,}193.12\text{ J}$ ($90.25\%$) | $500 / 0$ | $40 / 40$ ($100.0\%$) | $1{,}080$ |
| $+4\text{ °C}$ | $25.72\ \Omega$ | $2.504\text{ V}$ (chute de $308.7\text{ mV}$) | $2{,}059.23\text{ J}$ ($84.74\%$) | $430 / 70$ | $40 / 40$ ($100.0\%$) | $1{,}010$ |
| $-20\text{ °C}$ | $71.78\ \Omega$ | $1.951\text{ V}$ (chute de $861.3\text{ mV}$) | $0.00\text{ J}$ (impulsion non tamponnée $< 2.00\text{ V}$) | $10 / 490$ | $40 / 40$ ($100.0\%$) | $590$ |

À $-20\text{ °C}$, la croissance d'impédance d'Arrhenius multiplie presque par six $R_{\text{int}}$ ($71.78\ \Omega$ à 50 % d'état de charge), abaissant une rafale radio non tamponnée de $12\text{ mA}$ jusqu'à $1.951\text{ V}$ (sous le seuil de réinitialisation par baisse de tension de $2.00\text{ V}$). Le partitionnement de l'allocation de mission via `jcp_grant::shard` en une sous-allocation atténuée pour les balises de routine et une sous-allocation isolée de $35\text{ mJ}$ pour les excursions de sécurité (appliquée avant chaque émission par `jcp_runtime::Runtime::hold_chained` et soldée ensuite par `settle_chained`) oppose de manière déterministe un refus à $490$ des $500$ balises de routine non essentielles sous déclassement à $-20\text{ °C}$ tout en préservant **40 sur 40 (100,0 %)** des alertes critiques d'excursion thermique sur l'ensemble des $10{,}000$ réveils. Chaque exécution réussit la vérification Ed25519 `COSE_Sign1` (`jcp_receipt::verify_log`) ainsi que la reconstruction du grand livre après coupure (`jcp_receipt::replay_ledger`).

![Treillis unifié de provenance et colonne vertébrale de reçus SATB-IO, openie-cad et JCP JCR-1](/figures/mei/jcp-satb-cad-spine.svg)

**Demi-treillis inférieur de provenance et comptabilité du pipeline de construction (`reported_j` contre `est_j`).** Sur la construction `openie-cad` en 7 étapes exécutée sur une station Linux à 32 cœurs (durée réelle de `6.93 s`), `jcp-satb-cad-spine` impose un demi-treillis inférieur monotone sur `280 × 280 = 78,400` paires testées `(frontière SATB × attribution × mécanisme)` (`0` promotion silencieuse de provenance ou de couverture de rail), le critère `SATB` Falsifier 6 (une dérive de ligne de base au repos avant/après `> 5.00%` omet `satb_derived_marginal_uj` du noyau signé déterministe canonique en Concise Binary Object Representation, `det-CBOR`, tout en conservant `satb_raw_counter_uj`), ainsi que l'étape `SATB` Step 7 (`|sum(phases) - window| <= 1 µJ`, résidu observé `0 µJ`). Le compteur Linux `RAPL` de l'hôte (`package-0`) a enregistré `380.20 J` (`reported_j`, `HwShunt` `Partial` opaque au fournisseur) parallèlement à `242.07 J` d'`est_j` analytique (`45.15 J` d'estimation matière intrinsèque FR-4 + ABS, `14.50 J` d'estimation par lot d'assemblage monté en surface et `182.42 J` d'estimation analytique de calcul), scellés dans `8` reçus `JCR-1` vérifiés (`head = d5b3827b...01b2cd`), tandis que le `measured_j` physique de l'étiquette demeure à `null`.

<div id="5-data-center-energy-per-answer" class="anchor-alias" aria-hidden="true"></div>

## 5. Énergie par réponse en centre de données

**Méthode.** Énergie par réponse (Wh) = tokens de sortie × puissance par GPU (kW) ÷ tokens de sortie par seconde et par GPU ÷ 3600. Le débit provient de NVIDIA AI Configurator 0.12.0 (noyaux GPU mesurés, SGLang, NVFP4). La puissance par GPU est le débit publié par puce divisé par le débit publié par MW (InferenceX) : GB300 2,12 kW, B300 1,90 kW, B200 1,71 kW, Vera Rubin 3,30 kW, MI355X 2,09 kW. Les vitesses servies par utilisateur sont les médianes d'Artificial Analysis : DeepSeek V4 Pro 79 tokens/s, V4 Flash 125, Qwen3-VL 48,5.

| Charge de travail (GB300) | Énergie par réponse | Preuve |
|---|---|---|
| Conversation, DeepSeek V4 Pro (2k tokens en entrée, 500 en sortie) | 0,32 Wh à 50 tokens/s/utilisateur ; 0,92 à 79 ; 4,57 à 159 | Modèle à noyaux mesurés |
| Même charge, estimation fusionnée | 0,20 Wh (10e au 90e centile : 0,04 à 0,68) | Modèle et valeurs publiées |
| Conversation, V4 Flash | 49 mWh à 50 tokens/s/utilisateur ; 180 mWh à 159 | Modèle à noyaux mesurés |
| Tour d'agent, V4 Flash (32k en entrée, 28k en cache, 1k en sortie) | 0,16 Wh à 96 tokens/s/utilisateur | Modèle à noyaux mesurés |
| Séquence vidéo, 8 s en 720p (Wan 2.2) | 390 Wh | Modèle |

L'énergie par réponse augmente fortement avec le débit servi par utilisateur parce qu'une vitesse individuelle plus élevée réduit la taille du lot que traite chaque GPU. Adapter la vitesse du flux à la vitesse de lecture humaine accroît le travail accompli par MW d'un facteur estimé à 1,92× sur GB300 (intervalle 1,19 à 2,93) et à 2,0× sur Vera Rubin (intervalle 1,2 à 3,4). Router l'essentiel des conversations vers le modèle plus compact tout en adaptant le débit procure un gain estimé de 2,3 à 4,4×. Le décodage spéculatif avec une longueur d'acceptation modélisée de 2,8 abaisse l'énergie par token de sortie d'environ 1,55×, après quoi l'adaptation du débit n'ajoute plus que 1,4 à 1,8×. Ce sont des estimations assorties d'intervalles ; la mesure qui les resserrerait le plus consisterait en une journée d'énergie comptabilisée sur un groupe de GPU.

<div id="6-grid-following-data-center" class="anchor-alias" aria-hidden="true"></div>

## 6. Centre de données asservi au réseau électrique

<div id="61-controls-and-their-order" class="anchor-alias" aria-hidden="true"></div>

### 6.1 Commandes et leur ordre

Lorsque le réseau électrique demande une baisse de puissance, les charges différables sont modulées selon un ordre fixe : suspendre les travaux différables, abaisser le débit par utilisateur, router vers un modèle plus petit, réduire l'effort de raisonnement, décharger la batterie, délester la charge. Les travaux interactifs et certifiés s'exécutent jusqu'à leur terme ou font l'objet d'un refus ; ils ne sont pas dégradés. Un contrat déclare des invariants (par exemple `never_lower_precision`, `max_deferral`), et le délestage n'intervient qu'en dehors d'eux. Router vers un modèle plus petit change le modèle qui répond aux travaux différables ; cela n'est pas supposé exempt de perte de qualité (V4 Flash accuse un retrait d'environ 1,5 point derrière V4 Pro sur GPQA).

<div id="62-system" class="anchor-alias" aria-hidden="true"></div>

### 6.2 Système

- **Entrée réseau :** un client OpenADR 3.1 (OAuth2, interrogation périodique, rapports de demande) testé contre le serveur open source openleadr-rs. Protocole réel.
- **Filet de secours :** un client DSX Flex sur MQTT avec CloudEvents et signatures JWS ES256, testé contre un courtier et des schémas réels. Protocole réel.
- **Commandes :** budgets de puissance GPU dans le planificateur Dynamo, passerelle limitant les requêtes en vol et fixant le routage, les paliers d'effort et de vitesse, mise en pause des tâches, mise en veille des nœuds via Redfish, convertisseur de batterie.
- **Apprentissage :** courbes de vitesse par groupe de ressources estimées par moindres carrés récursifs ; correction de biais sur le modèle de puissance (qui a appris +5 MW lors d'une journée chaude).
- **Installation :** modèle d'un site GB300 de 100 MW. Modèle d'installation.

<div id="63-results" class="anchor-alias" aria-hidden="true"></div>

### 6.3 Résultats

| Scénario | Minutes au-dessus du plafond | Part interactive servie | Remarque |
|---|---|---|---|
| A à C : baisse de 60/70 %, avec préavis, anticipation ou sans préavis | 0 | 100 % | Le préavis économise surtout la batterie |
| D : baisse de 90/95 %, site rapide (159 tokens/s/utilisateur) | 0 | 100 % | Toute la conversation de connaissance est routée ; effort bas |
| E : baisse de 90/95 % sans mise en veille des nœuds | 96 | 1 % | Les GPU au repos dépassent à eux seuls le plafond de 10 MW |
| L à M : vitesses publiées, baisses de 60/70 % et 90/95 % | 0 | 100 % / 52,6 % | Une vitesse déjà basse ne peut plus être abaissée davantage |
| N : sans préavis, sans batterie, réponse en 10 min | 7,5 | 99,8 % | Sous le plafond en moins de 225 s |
| O : baisse de 60 % pendant 10 h | 0 | 100 % | Échéances respectées |
| P : nouveau plafond toutes les 5 min pendant 3 h | 0 | 98,8 % | |
| Q : rampe de reprise limitée à 2 MW/min | 0 | 100 % | Hausse maximale de 2,9 MW/min contre 29 à 47 sans limite |
| R : baisse de 90 % pendant 10 h | 0 | 13 % | Les échéances vidéo sont prioritaires par politique |

Dans chaque essai, aucun appel de commande n'a échoué, le serveur a accepté chaque rapport OpenADR et aucun message DSX n'a été rejeté. Lorsque la mise en veille des nœuds est disponible, le temps passé au-dessus du plafond est nul dans tous les scénarios. Le prix du maintien sous plafond se mesure en disponibilité : la part interactive servie descend à 52,6 %, 13 % et 1 % dans les scénarios M, R et E. Le travail refusé ou différé est comptabilisé, jamais dissimulé.

**Lemme D (la veille est indispensable lors de fortes baisses).** Si la puissance importée au repos $P_{\text{idle}}$ excède le plafond $P_{\text{cap}}$, aucune combinaison de commandes de vitesse, de routage ou d'effort laissant les nœuds sous tension ne permet de respecter le plafond, car ces commandes n'agissent que sur la puissance au-dessus du repos. Le scénario E en est l'illustration : plafond d'environ 10 MW, puissance de repos supérieure, 96 minutes de dépassement.

<div id="64-the-stop-rule" class="anchor-alias" aria-hidden="true"></div>

### 6.4 La règle d'arrêt

Lorsque $C(z) = 1$ et que tout travail supplémentaire présente VoI ≤ 0, dépenser davantage d'énergie n'apporte plus rien au regard de l'objectif fixé. Le système applique cet arrêt en quatre points : ne pas exécuter un modèle lorsque Lookup ou Formula clôt l'entrée ; ne pas diffuser le flux plus vite qu'un humain ne lit lorsque le destinataire est humain ; mettre en pause ou délester lorsque le plafond d'importation devient contraignant, par ordre croissant de service perdu par MW ; omettre une impulsion de chauffe lorsque la variation attendue de la mesure demeure sous le seuil et que le budget de pile est contraignant.

<div id="7-related-work" class="anchor-alias" aria-hidden="true"></div>

## 7. Travaux connexes

**Modèles à base d'énergie et mémoires associatives.** Hopfield (1982) a formulé la mémoire associative comme la descente d'une fonction d'énergie. Krotov et Hopfield (2016) en ont accru la capacité grâce à des énergies d'ordre supérieur (Dense Associative Memory). Ramsauer et al. (2020) ont montré que l'attention softmax correspond à une mise à jour de Hopfield moderne. Hoover et al. (2023) ont construit des couches d'attention qui minimisent une énergie sur les tokens, et Gladstone et al. (2025) ont entraîné des transformeurs qui prédisent en minimisant une énergie apprise. Bodnia et Hanin (2026) décrivent un modèle de raisonnement évalué par une énergie sur des traces. Dans tous ces travaux, l'"énergie" est un objectif scalaire abstrait, et non des joules.

**Modèles du monde latents.** LeCun (2022) a proposé les architectures prédictives à plongement conjoint. V-JEPA 2-AC (Assran et al., 2025) planifie la trajectoire d'un bras robotique à partir d'objectifs visuels après un pré-entraînement vidéo massif complété par moins de 62 heures de vidéo robotique. L'absence de pré-entraînement propre aux classifieurs à liaison de la Section 4 ne vaut que pour cette voie ; les modèles du monde latents reposent sur un vaste pré-entraînement.

**Modèles de séquences efficaces.** Mamba (Gu et Dao, 2023) et Mamba-2 (Dao et Gu, 2024) passent à l'échelle linéairement en fonction de la longueur de séquence avec un état de taille constante.

**Classifieurs embarqués.** Les machines de Tsetlin (Granmo, 2018) apprennent des clauses propositionnelles ; un accélérateur entièrement numérique en 65 nm atteint 8,6 nJ par trame MNIST (Tunheim et al., 2025). Le calcul hyperdimensionnel (Kanerva, 2009) opère sur des vecteurs aléatoires de grande dimension.

**Substrats matériels.** Le système Hala Point d'Intel réunit 1 152 processeurs Loihi 2 pour une puissance maximale annoncée de 2 600 W (Intel, 2024). Chen et al. (2025) ont exécuté ALBERT sur une puce d'inférence analogique en mémoire en 14 nm. Ahmed et al. (2025) ont exécuté ResNet, BERT et un agent Atari sur un processeur photonique. Aucune mesure publiée d'énergie pour la détection neuromorphique de gaz n'a été trouvée.

**Service sensible à l'énergie.** PEARL, OmniRouter (2025) et le routage énergétique de modèles de raisonnement (2026) sélectionnent quel modèle de langue répond. NVIDIA Dynamo 1.5 ajoute une mise à l'échelle sensible à la puissance, et DSX Flex (Emerald AI, 2026) offre une flexibilité du site au réseau électrique. Le coût d'obtention de la Section 3 s'en distingue en ce qu'il choisit parmi des mécanismes sans modèle avant même qu'un modèle ne s'exécute.

**Prix et énergie.** Le prix monétaire d'une capacité d'inférence donnée a fortement chuté (Epoch AI, 2025). Une baisse de prix ne réduit pas l'énergie physique par opération, que Landauer et Horowitz bornent inférieurement.

<div id="8-limits" class="anchor-alias" aria-hidden="true"></div>

## 8. Limites

- Aucun chiffre ne provient d'un wattmètre externe branché sur une étiquette physiquement assemblée ou sur un groupe de GPU (`board_metered: false`, `measured_j: null`). La puissance en régime permanent de l'étiquette combine fiches techniques et modèle d'ordonnancement ; les comptages d'instructions sont mesurés sous émulateur ; le PCB double couche `MEI-JCP-Tag-v1`, le boîtier 3D et les courbes d'impédance de pile bouton à `-20 °C / +4 °C / +25 °C` sont des exportations de fabrication vérifiées par CAO et des simulations électrochimiques (`est_j`), les compteurs Linux `RAPL` de l'hôte de construction étant maintenus strictement dans `reported_j` ; la puissance du centre de données repose sur un modèle d'installation piloté par de vrais protocoles.
- Bien que la Section 4.4 modélise la chute d'impédance d'Arrhenius de la pile `CR2032` et vérifie en simulation le refus radio `JCP` sur `10,000` réveils, la décharge en enceinte climatique de cartes `MEI-JCP-Tag-v1` assemblées ainsi que la réponse du capteur de gaz au rapport cyclique de chauffe annoncé demeurent des mesures sur banc restant à effectuer.
- La comparaison en apprentissage séquentiel utilise un MLP dépourvu de méthodes d'apprentissage continu ; la comparaison équitable est spécifiée mais non exécutée.
- Les chiffres d'énergie par réponse sont des estimations accompagnées d'intervalles du 10e au 90e centile.
- Aucune affirmation n'est formulée quant à l'eau économisée ou à l'équivalence avec un site non plafonné servant la même charge.

<div id="9-conclusion" class="anchor-alias" aria-hidden="true"></div>

## 9. Conclusion

Énoncer l'énergie comme un budget fixé avant le travail transforme plusieurs choix de conception en calculs : quel mécanisme obtient une entrée (Section 3), à quelle fréquence un capteur échantillonne (Lemme C), quelles émissions radio une étiquette de chaîne du froid admet lorsque l'impédance de la pile croît à basse température (Section 4.4), et quelles commandes un site applique sous plafond réseau (Section 6). Sur l'étiquette, l'ordonnancement à température ambiante donne environ 8 ans d'autonomie sur pile bouton à 9,9 µW, et le dossier de référence `MEI-JCP-Tag-v1` exempt d'erreur DRC (PCB double couche `32 mm × 24 mm` + boîtier ventilé `36 mm × 28 mm × 7.5 mm` + anneau de reçus `JCR-1` signés Ed25519) vérifie en simulation que le partitionnement à deux phases `hold` / `settle` préserve 100 % des alertes critiques d'excursion lorsque la chute de tension à $-20\text{ °C}$ impose le refus des balises de routine. Sur le site, des commandes appliquées dans un ordre fixe ont maintenu la puissance importée sous le plafond dans chaque scénario modélisé disposant de la mise en veille des nœuds, au prix d'un coût mesuré en service interactif. Les prochaines mesures requièrent un wattmètre externe : les shunts de cartes `MEI-JCP-Tag-v1` assemblées dans une enceinte froide, et une journée d'énergie mesurée sur un groupe de GPU.

<div id="91-november-2026-horizon-h56-hypervisor-alif-dk-e7-quorum-and-post-quantum-receipt-spine--d744028---87b3a52---90fa086" class="anchor-alias" aria-hidden="true"></div>

### 9.1 Novembre 2026 : hyperviseur Horizon `H56`, quorum Alif DK-E7 et colonne vertébrale de reçus post-quantique (`@ d744028` / `@ 87b3a52` / `@ 90fa086`)

Les jalons systèmes associés dans [The Search for JouleOS](/products/jouleos/) (`joule-os-sota @ d744028`, `hardware-invariance @ 87b3a52`, `joule-os-tristack @ 90fa086`) et [`open-standards`](/standards/) prolongent la colonne vertébrale de reçus `JCP` et `JCR-1` employée à la Section 4.4 :

- **Hyperviseur `seL4` Horizon `H56` et quorum matériel réel Alif Ensemble DK-E7** : isole `netd`, `signer` et `intentd` à travers un hyperviseur `seL4` à `26-PD` + `3-VM` (`0` ligne de code Ring-0 de pilote, JSON, TLS ou Ed25519) sur `VirtIO 1.2` (`Split` + `Packed` + `IN_ORDER` + `RING_RESET` + `MultiPort`), couplé à un quorum matériel en direct sur le complexe à 4 CPU **Alif Ensemble DK-E7**, deux microNPU `Ethos-U55` Vela (`CONV+POOL+ADD`) et l'interface Ethernet bidirectionnelle `J28 DWMAC`.
- **Portes cryptographiques post-quantiques, `55` preuves Lean `4.36.0` et `JCR-1 v1.2`** : ajoute les portes `FIPS 203 ML-KEM-512`, `ML-DSA-44`, `SLH-DSA-SHA3-128` et `NIST SP 800-232 Ascon` aux côtés de `55` théorèmes vérifiés par le noyau Lean `4.36.0`, tandis qu'`open-standards` formalise les clauses `JCP` `C17`, `C21`, `C25` et `C36` (flux durables d'acceptation d'avenants, débit exact en `u64` des sous-budgets marqués, plancher de période de rafraîchissement des compteurs fixé à `RAPL 10 ms` et `NVML 100 ms` en deçà duquel les fenêtres plus courtes sont classées `Est` et jamais `HwShunt`, scellement des dépassements énergétiques de carburant WebAssembly `S2` et de microVM, ainsi que l'atténuation d'allocations `DPoP` + `RFC 9396/8693`), les reçus composites hybrides `JCR-1 v1.2` `ML-DSA + Ed25519` (`213` verdicts inter-langages), et l'appui contrefactuel des citations `JouleClaw` muni de journaux de sécurité de Merkle conformes à l'Annexe III du règlement européen sur les machines (`board_metered: false` et `measured_j: null` demeurent inchangés pour `MEI-JCP-Tag-v1` jusqu'aux essais physiques de shunt en enceinte froide).

<div id="appendix-a-notation" class="anchor-alias" aria-hidden="true"></div>

## Annexe A. Notation

| Symbole | Signification | Unité |
|---|---|---|
| $B$ | Budget d'énergie ou de puissance | J ou W |
| $C(z)$ | Prédicat de complétude | 0 ou 1 |
| $q$, $y$ | Grandeur d'entrée et décision | |
| $m$ | Mécanisme d'obtention | |
| $E_m$ | Énergie du mécanisme $m$ | J |
| $S_q$ | Élasticité $\partial \ln y / \partial \ln q$ | sans dimension |
| $\lambda$ | Énergie en jeu | J |
| $\sigma_m$ | Écart-type de la valeur obtenue | relatif |
| $\kappa_q$ | Taux d'obsolescence | variance relative par s |
| $t$ | Âge de la valeur | s |
| $p_m$ | Probabilité d'utilisation hors du domaine valide | |
| $J(m \mid q)$ | Coût d'obtention | J |
| $P_{\text{cap}}$, $P_{\text{idle}}$ | Plafond réseau et puissance importée au repos | W |

<div id="references" class="anchor-alias" aria-hidden="true"></div>

## Références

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
