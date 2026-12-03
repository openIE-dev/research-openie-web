---
title: "La solution des trois corps"
deck: "Transformer le diagnostic d'interface des défaillances informatiques en prescription d'ingénierie : un cycle orienté reliant les personnes, le logiciel (les langages comme théorie encodée) et le matériel en tant qu'agent qui contraint et sélectionne, mesuré par la Constellation des Langages et la Pile Périodique, tarifé en joules et en multiples de Landauer, et refermé à travers les écarts intention-langage, langage-tissu et sélection par le marché."
source: three-body-solution
lang: fr
complete: true
---

<div id="the-three-body-solution" class="anchor-alias" aria-hidden="true"></div>

<ul id="terms" class="sr-only" aria-label="Acronymes et abréviations définis">
  <li>AGI: Intelligence artificielle générale</li>
  <li>AGX: Module graphique et de calcul pour machines autonomes</li>
  <li>AMI: American Microsystems, Inc.</li>
  <li>FORM: Système de manipulation symbolique FORM</li>
  <li>GF180: Nœud de procédé ouvert GlobalFoundries à 180 nanomètres</li>
  <li>GP: Calculateur de théorie des nombres GP</li>
  <li>IEEE: Institute of Electrical and Electronics Engineers</li>
  <li>KB: Kilooctet</li>
  <li>NVIDIA: Matériel de calcul accéléré NVIDIA</li>
  <li>PARI: Système de calcul formel de théorie des nombres PARI</li>
  <li>SG13G2: Nœud de procédé ouvert BiCMOS SiGe IHP à 130 nanomètres</li>
  <li>SKY130: Nœud de procédé ouvert CMOS SkyWater à 130 nanomètres</li>
  <li>API: Interface de programmation d'application</li>
  <li>ASIC: Circuit intégré spécifique à une application</li>
  <li>AST: Arbre syntaxique abstrait</li>
  <li>BLAKE3: Fonction de hachage cryptographique BLAKE3</li>
  <li>BLC: Lambda-calcul binaire</li>
  <li>BOND: Famille de réfutateurs d'interface compositionnelle BondWord</li>
  <li>C2: Atome d'horloge et de variant de boucle bien fondé</li>
  <li>C4: Atome de garde d'échec rapide explicite</li>
  <li>C25: Processeur numérique de signal Texas Instruments TMS320C25</li>
  <li>CAS: Coordination par comparaison et échange (Compare-And-Swap) et stockage adressé par le contenu</li>
  <li>CDC: Capture de changements de données et franchissement de domaine d'horloge</li>
  <li>CI: Intervalle de confiance</li>
  <li>CID: Identifiant de contenu</li>
  <li>CLBG: Computer Language Benchmarks Game</li>
  <li>CMOS: Semi-conducteur métal-oxyde complémentaire</li>
  <li>CPU: Unité centrale de traitement</li>
  <li>DAG: Graphe orienté acyclique</li>
  <li>DBSP: Maintenance incrémentale de vues par processeur de flux de base de données</li>
  <li>DC: Courant continu</li>
  <li>DFS: Parcours en profondeur d'abord</li>
  <li>DOI: Identifiant numérique d'objet</li>
  <li>DRAM: Mémoire vive dynamique</li>
  <li>DSP: Traitement numérique du signal</li>
  <li>E0: Atome de garde de capacité et de frontière</li>
  <li>E1: Atome de garde de domaine d'entrée</li>
  <li>E2: Atome de garde d'enveloppe d'effets</li>
  <li>E3: Atome de garde de quota de ressources</li>
  <li>E4: Atome de garde de frontière d'isolation</li>
  <li>E5: Atome de remise à zéro des secrets</li>
  <li>E7: Atome de garde d'attestation</li>
  <li>EARS: Syntaxe d'exigences Easy Approach to Requirements Syntax</li>
  <li>ECST: Conférence européenne sur les technologies de la parole (European Conference on Speech Technology)</li>
  <li>EDN: Electrical Design News</li>
  <li>FFT: Transformée de Fourier rapide</li>
  <li>FNV: Hachage Fowler-Noll-Vo</li>
  <li>FPGA: Réseau de portes programmables in situ</li>
  <li>G0: Granularité des types bruts de nœuds ou palier de recherche en temps constant</li>
  <li>G1: Granularité des noms de constructions canonisés</li>
  <li>G2: Granularité du lexique de concepts</li>
  <li>G3: Granularité à l'échelle des strates</li>
  <li>G4: Quatrième anneau de vérification bornée</li>
  <li>GC: Ramasse-miettes (Garbage Collection)</li>
  <li>GEMM: Multiplication générale de matrices</li>
  <li>GF: Granularité des signatures structurelles de rôles de champs</li>
  <li>HIL: Matériel dans la boucle</li>
  <li>HLDS: Structure de données de haut niveau (High-Level Data Structure)</li>
  <li>HMI: Interface homme-machine</li>
  <li>I1: Invariant d'homomorphisme d'empreinte</li>
  <li>I2: Invariant d'écritures locales à la strate</li>
  <li>I3: Invariant de médiation complète</li>
  <li>I4: Invariant de typage de témoin</li>
  <li>I5: Invariant d'unicité de forme canonique</li>
  <li>IC: Circuit intégré</li>
  <li>ILP: Programmation linéaire en nombres entiers</li>
  <li>INA238: Moniteur de puissance de précision Texas Instruments INA238</li>
  <li>INA260: Moniteur de courant et de puissance de précision Texas Instruments INA260</li>
  <li>INA3221: Moniteur de shunt à trois canaux Texas Instruments INA3221</li>
  <li>IPC: Instructions par cycle</li>
  <li>IR: Représentation intermédiaire</li>
  <li>ISA: Architecture de jeu d'instructions</li>
  <li>ISLE: Expressions de sélection et d'abaissement d'instructions (Instruction Selection and Lowering Expressions)</li>
  <li>JEPA: Architecture prédictive à plongement conjoint</li>
  <li>LLM: Grand modèle de langue</li>
  <li>LSP: Protocole de serveur de langage (Language Server Protocol)</li>
  <li>LUT: Table de correspondance</li>
  <li>LUT6: Table de correspondance à six entrées</li>
  <li>M6: Atome de reçu énergétique étiqueté par provenance</li>
  <li>MCP: Protocole de contexte de modèle (Model Context Protocol)</li>
  <li>MCU: Microcontrôleur</li>
  <li>MDL: Longueur de description minimale</li>
  <li>MHz: Mégahertz</li>
  <li>MLIR: Représentation intermédiaire multi-niveaux</li>
  <li>N64: Noyau de base minimale à 64 éléments</li>
  <li>N90: Nombre de constructions couvrant 90 pour cent de l'usage du corpus</li>
  <li>N95: Nombre de constructions couvrant 95 pour cent de l'usage du corpus</li>
  <li>N99: Nombre de constructions couvrant 99 pour cent de l'usage du corpus</li>
  <li>NASA: National Aeronautics and Space Administration</li>
  <li>NBER: National Bureau of Economic Research</li>
  <li>NEC: Nippon Electric Company</li>
  <li>OEIS: Encyclopédie en ligne des suites d'entiers</li>
  <li>OLTP: Traitement transactionnel en ligne</li>
  <li>OOPSLA: Conférence Object-Oriented Programming, Systems, Languages, and Applications</li>
  <li>PACMPL: Proceedings of the ACM on Programming Languages</li>
  <li>PG18: PostgreSQL 18</li>
  <li>PL: Langage de programmation</li>
  <li>PMIC: Circuit intégré de gestion de l'alimentation</li>
  <li>QMA: Classe de complexité quantique Merlin-Arthur</li>
  <li>R5: Axe résiduel de synthèse de flots de données et d'ordonnancements</li>
  <li>R7: Atome de tramage et d'empreinte cryptographiques</li>
  <li>RAPL: Running Average Power Limit</li>
  <li>RCE: Reality Code Engine</li>
  <li>RFU: Utilisation résiduelle du tissu de calcul</li>
  <li>RISC-V: Ordinateur à jeu d'instructions réduit de cinquième génération</li>
  <li>S4: Atome porteur de cache borné</li>
  <li>S5: Atome de journal monotone en ajout seul</li>
  <li>S6: Atome porteur d'état interne en anneau</li>
  <li>SDF: Flot de données synchrone (Synchronous Dataflow)</li>
  <li>SF: Facteur d'échelle</li>
  <li>SI: Système international d'unités</li>
  <li>SKI: Calcul des combinateurs S, K, I</li>
  <li>SOS: Sémantique opérationnelle structurelle</li>
  <li>SPRU011: Guide de référence du support de développement de la famille Texas Instruments TMS320</li>
  <li>SQL: Langage de requête structuré (Structured Query Language)</li>
  <li>SRAM: Mémoire vive statique</li>
  <li>SURF: Filtre succinct d'intervalles (Succinct Range Filter)</li>
  <li>SWE: Génie logiciel</li>
  <li>TBP: Famille précédente de réfutateurs du problème des trois corps</li>
  <li>TBS: Famille de réfutateurs de la solution des trois corps</li>
  <li>TI: Texas Instruments</li>
  <li>TLA: Logique temporelle des actions (Temporal Logic of Actions)</li>
  <li>TMS320: Famille de processeurs numériques de signal Texas Instruments TMS320</li>
  <li>TMS32010: Processeur commercial Texas Instruments TMS320 de première génération</li>
  <li>TMS32020: Processeur Texas Instruments TMS320 de deuxième génération</li>
  <li>TMS320C25: Processeur CMOS Texas Instruments TMS320C25</li>
  <li>TOPS: Téra-opérations par seconde</li>
  <li>TPC: Transaction Processing Performance Council</li>
  <li>TPS: Transactions par seconde</li>
  <li>TS: TypeScript</li>
  <li>UCB: Universal Coding Basis</li>
  <li>V2: Atome d'élimination explicite de variantes de somme</li>
  <li>V7: Atome de bijection explicite de codec</li>
  <li>VAULT16: Coffre SRAM LUT6 de soixante-quatre kilooctets à seize banques</li>
  <li>VIN: Rail de tension d'alimentation d'entrée</li>
  <li>WASM: WebAssembly</li>
  <li>WAT: Format texte WebAssembly</li>
  <li>WCET: Pire temps d'exécution</li>
</ul>

*Révision 26f9f2a (Wave-15), 3 décembre 2026. Suite de [La quête de l'AGI résout le problème des trois corps en informatique](/papers/three-body/). Réalisations compagnes : [Universal Coding Basis (`UCB v2.0.0 @ 26f9f2a`)](/papers/universal-coding-basis/) · [Étude #35 (`candidate L*_φ`)](/papers/ideal-language-derivation/) · [Laboratoire guidé #23](/tutorials/?lab=lab-23-ucb-v2-0-threebody-arrive-lstar) · [Kit de réplication #25](/replication/#ucb-v2-0-threebody-arrive-lstar) · [Commons Scholar `v93` (`/threebody`)](https://scholar.askdavidc.ai/threebody).*

<div id="abstract" class="anchor-alias" aria-hidden="true"></div>

## Résumé

L'article précédent, [*La quête de l'AGI résout le problème des trois corps en informatique*](/papers/three-body/) [1], situait les défaillances informatiques au niveau des transferts non examinés entre rôles. Le présent article transforme ce diagnostic en une prescription d'ingénierie. L'informatique est un cycle orienté plutôt qu'une pile statique : la théorie propose, le langage encode et le matériel contraint et sélectionne, renvoyant ce qui a survécu (ainsi que ce que le silicium a refusé de construire) sous forme de théorie révisée. Le matériel est un agent actif doté de ses propres contraintes physiques et incitations commerciales, et non un plancher passif. Les trois corps de cette prescription sont **les personnes** (intention et modèles de domaine), **le logiciel** (les langages comme théorie encodée) et **le matériel** (le tissu de calcul qui contraint et sélectionne). Trois modes de défaillance siègent sur les trois interfaces qui les relient : **l'écart intention-langage**, **l'écart langage-tissu** et **l'écart de sélection par le marché**, dans lequel les fournisseurs financent la mince tranche du tenseur de primitives disposant déjà d'une clientèle établie (aujourd'hui, la multiplication matricielle dense pour l'apprentissage profond) tout en laissant non construites des primitives thermodynamiquement supérieures. Deux instruments ouverts mesurent le cycle sans ériger de murs d'exclusion : [La Constellation des Langages](/constellation/) (`411` grammaires normalisées sur `12,117` langages catalogués, dérivant les ensembles de constructions noyaux au moyen d'une fonction à seuil de fréquence $N_{\text{core}}(\theta, \gamma, \mathcal{S})$ sur un noyau de $N = 64$ générateurs orthogonaux mis à l'épreuve) et [La Pile Périodique](https://compute.openie.dev/stack) (`265` primitives computationnelles irréductibles réparties en `34` familles algébriques, dont `33` cellules disposent de silicium dédié commercialisé et `232` demeurent des lacunes matérielles ouvertes). L'expressivité, l'efficacité normalisée selon Landauer et la redondance opèrent comme instruments diagnostiques plutôt que comme portes d'admission. La complétude des primitives au sein d'un matériel calculable constitue un fossé structurel : quiconque comble les `232` lacunes remporte le calcul en aval en joules jusqu'à achèvement. Six réfutateurs pré-enregistrés (`TBS-F1` à `TBS-F6`) et quatre questions théoriques ouvertes encadrent chacune de ces affirmations.

**En termes simples**

1. Notre premier article sur les trois corps montrait *où* naissent les grandes pannes informatiques : dans les suppositions tacites entre équipes et couches. Cette suite énonce *quoi construire* pour réparer la boucle.
2. Les puces électroniques ne sont pas une plomberie d'arrière-plan neutre. Les fabricants de puces construisent ce qui se vend déjà en grand volume (à l'heure actuelle, le calcul matriciel pour les réseaux neuronaux) et laissent `232` des `265` briques élémentaires du calcul sans matériel dédié. Ce qui est gravé dans le silicium limite ensuite ce que les logiciels et les chercheurs osent tenter.
3. En mesurant les langages avec la Constellation, en cartographiant les opérations manquantes des puces avec la Pile Périodique, en vérifiant automatiquement chaque transfert et en tarifant le travail en joules et en unités de Landauer, chaque tour de boucle se resserre, et quiconque construit le matériel des briques manquantes l'emporte en énergie comme en vitesse.

<div id="1-from-diagnosis-to-prescription" class="anchor-alias" aria-hidden="true"></div>

## 1. Du diagnostic à la prescription

L'étude précédente [1] établissait un diagnostic structurel : lorsque des participants intérieurement cohérents (théoriciens, concepteurs et utilisateurs) échangent des spécifications, des binaires et des retours d'exploitation à travers des frontières non examinées, de légers désalignements d'unités, d'enveloppes numériques ou de contrats d'instructions se propagent vers le haut à travers chaque couche consommatrice (Mars Climate Orbiter [2] ; vol 501 d'Ariane 5 [3] ; observation de Hyrum [4] ; abstractions poreuses [5] ; écarts entre exigences et domaine [6]). En s'appuyant sur le mimétisme organisationnel [7], les règles de conception par masquage d'information [8] et les équilibres co-rotatifs à trois corps de Lagrange [9, 10], cet article montrait que la vérification de chaque prédicat de frontière confine les corrections au niveau même où elles sont effectuées ([`/papers/three-body/`](/papers/three-body/), Propositions 1 à 5).

Un diagnostic seul ne dit toutefois pas à une équipe d'ingénierie quoi construire lorsque le substrat de calcul sous-jacent est lui-même en mouvement. Traiter l'informatique comme trois couches empilées omet l'arête de retour qui referme la boucle. En pratique, l'informatique fonctionne comme un **cycle orienté** :

$$\text{Theory proposes} \;\longrightarrow\; \text{Language encodes} \;\longrightarrow\; \text{Hardware constrains-and-selects} \;\longrightarrow\; \text{Revised theory.}$$

Le matériel n'est pas un plancher fixe attendant passivement sous le logiciel. Tant par ses limites physiques que par l'allocation commerciale du capital, le silicium sélectionne quelles abstractions s'exécutent à bas coût et lesquelles dépérissent, un mécanisme que Hooker a nommé la *loterie matérielle* (*hardware lottery*) [11]. Ces sélections rétroagissent directement sur ce que les théoriciens proposent ensuite. En conservant l'image du maintien à poste de Lagrange issue de [1], la stabilité dynamique appartient aux relations entre les trois corps maintenus dans un référentiel partagé et continuellement vérifié. La prescription développée à travers la [Section 2](#2-the-three-bodies-redefined), la [Section 3](#3-the-directed-cycle-and-the-ratchet), la [Section 4](#4-three-failure-modes-one-per-interface), la [Section 5](#5-the-constellation-as-the-map), la [Section 6](#6-expressiveness-efficacy-and-redundancy-as-measuring-tools), la [Section 7](#7-hardware-as-an-agent-constrains-and-selects), la [Section 8](#8-closing-all-three-gaps-completeness-as-a-moat), la [Section 9](#9-conclusion) et la [Section 10](#10-open-questions-and-falsifiers) referme les trois arêtes de ce cycle, y compris l'arête de sélection par le marché reliant le silicium aux mathématiques.

![Diagramme de l'informatique représentée comme un cycle orienté reliant les Personnes, le Logiciel (les langages comme théorie encodée) et le Matériel (tissu qui contraint et sélectionne), illustrant l'écart intention-langage, l'écart langage-tissu, l'écart de sélection par le marché ainsi que le cliquet central de maintien à poste piloté par la Constellation des Langages, la Pile Périodique et les reçus en joules étiquetés par provenance.](/figures/three-body-solution/directed-cycle-ratchet.svg)

*Figure 1. La solution des trois corps sous forme de cycle orienté et de cliquet de maintien à poste. Les personnes proposent l'intention et les modèles formels ; le logiciel encode la théorie sous forme de projections linguistiques structurées ; le matériel contraint physiquement et sélectionne commercialement, renvoyant les exécutions survivantes et les refus de cellules manquantes afin de réviser la théorie. Les encadrés rouges en pointillés nomment les trois modes de défaillance d'interface ; le cadre central nomme les instruments de mesure.*

<div id="2-the-three-bodies-redefined" class="anchor-alias" aria-hidden="true"></div>

## 2. Les trois corps, redéfinis

Pour passer de l'analyse des défaillances organisationnelles à des instruments constructibles, nous redéfinissons les trois corps autour des artefacts concrets qui portent le calcul : **les personnes**, **le logiciel** (les langages comme théorie encodée) et **le matériel** (le tissu de calcul qui contraint et sélectionne). La correspondance avec les corps fondés sur les rôles de l'article précédent (*théoriciens*, *concepteurs*, *utilisateurs* [1]) est éclairante précisément là où elle n'est **pas bijective** :

| Corps redéfini dans cette prescription | Artefact central et capacité d'action | Relation avec *Théoriciens / Concepteurs / Utilisateurs* [1] | Où la correspondance n'est pas bijective |
|---|---|---|---|
| **1. Personnes** | Mandants humains et agents portant l'intention métier, les modèles mathématiques, les enveloppes de sûreté et les objectifs de tâche | Couvre les *Théoriciens* (à l'origine des modèles) et les *Utilisateurs* (à l'origine des tâches et observant les résultats de terrain) | Une même personne ou un même agent autonome alterne couramment en quelques minutes entre la spécification d'un modèle et la consommation de sa sortie ; l'intention réside ici avant tout encodage formel |
| **2. Logiciel (langages comme théorie encodée)** | Grammaires formelles, calculs de types et d'effets, formes intermédiaires canoniques et compilateurs d'abaissement | Encode les mathématiques des *Théoriciens* en une notation exécutable construite et maintenue par les *Concepteurs* logiciels | Un langage de programmation n'est ni pure prose humaine ni silicium nu ; c'est de la Théorie Figée agissant comme un canal de communication [12] entre une intention à haute entropie et des transitions d'état déterministes |
| **3. Matériel (tissu contraignant et sélectif)** | Transistors, horloges, hiérarchies mémoire, chemins de données spécialisés et feuilles de route produits des fournisseurs | Construit par les *Concepteurs* de silicium, exploité sous enveloppes physiques par les *Utilisateurs*, et façonnant les programmes des *Théoriciens* [11] | L'article précédent traitait brièvement le matériel comme « un ensemble d'interfaces à rendre explicites ». Ici, le matériel est un troisième corps à part entière dont le plancher thermodynamique et la sélection commerciale filtrent activement les deux autres |

Chaque arête orientée de la [Figure 1](#1-from-diagnosis-to-prescription) constitue une interface opérationnelle :

1. **Intention $\to$ Langage (`Personnes` $\to$ `Logiciel`) :** les exigences du domaine, les unités physiques et les invariants sont projetés dans une grammaire codifiable et un noyau sémantique.
2. **Langage $\to$ Tissu (`Logiciel` $\to$ `Matériel`) :** les termes structurés sont abaissés à travers un contrat de jeu d'instructions, d'ordonnancement mémoire ou de logique configurable vers des commutateurs physiques.
3. **Tissu $\to$ Théorie (`Matériel` $\to$ `Personnes`) :** ce que le silicium exécute à bas coût, tout comme ce qu'il refuse d'implémenter ou tarife hors de portée, revient vers les théoriciens humains et machines sous forme de signaux empiriques de coût, remodelant les algorithmes qui paraissent viables [11].

<div id="3-the-directed-cycle-and-the-ratchet" class="anchor-alias" aria-hidden="true"></div>

## 3. Le cycle orienté et le cliquet

Soit $s_k = (\mathcal{A}_k, \mathcal{G}_k, \mathcal{C}_k)$ l'état d'un écosystème informatique à la passe $k$ du cycle, où $\mathcal{A}_k$ désigne l'ensemble des hypothèses d'interface sur les trois arêtes, $\mathcal{G}_k \subseteq \{1, \dots, 265\}$ le sous-ensemble des primitives computationnelles irréductibles réalisées dans du matériel vérifié ou un tissu de recherche en temps constant, et $\mathcal{C}_k$ le catalogue adressé par le contenu des molécules logicielles vérifiées accompagnées de reçus énergétiques étiquetés par provenance.

Lors de la passe $k \to k+1$, la théorie propose des abstractions candidates, le langage les encode en termes structurés et le matériel applique un filtre de survie composé :

$$\Phi_{\text{hw}} = \Phi_{\text{phys}} \cap \Phi_{\text{mkt}},$$

où $\Phi_{\text{phys}}$ impose les principes de conservation physique, la clôture temporelle et la borne d'effacement de Landauer ($E_L = k_B T \ln 2$ par bit irréversible effacé à la température $T$ [13, 14]), tandis que $\Phi_{\text{mkt}}$ reflète les chemins de données que les fournisseurs choisissent de graver et de commercialiser. Laissé sans instrumentation, $\Phi_{\text{mkt}}$ écarte silencieusement des conceptions mathématiquement valides et sobres en énergie pour la seule raison que le matériel dominant est dépourvu de prise en charge native de leurs primitives.

Lorsque les trois interfaces sont instrumentées, chaque passe agit au contraire comme un **cliquet monotone de maintien à poste** $\mathcal{R}(s_k) = s_{k+1}$, analogue aux cliquets de quorum sans régression analysés dans [`/papers/communication-avalanche/`](/papers/communication-avalanche/) [15].

**Définition 1 (un tour de cliquet).** Une transition de cycle $s_k \to s_{k+1}$ constitue un tour de serrage du cliquet sur un banc d'essai de tâches fixé $\mathcal{T}$ si les trois conditions mesurables suivantes sont vérifiées simultanément :

1. **Moins d'hypothèses non vérifiées :** la fraction des prédicats d'interface non examinés $u(s_k) = |\mathcal{A}_k^{\text{unexamined}}| / |\mathcal{A}_k|$ diminue ($u(s_{k+1}) \le u(s_k)$), tandis que les molécules canoniques précédemment vérifiées et les certificats d'élimination de mutants ne régressent jamais ($\mathcal{C}_k^{\text{verified}} \subseteq \mathcal{C}_{k+1}^{\text{verified}}$).
2. **Plus grande complétude des primitives :** les cellules de primitives occupées et vérifiées dans l'inventaire des substrats ne se contractent pas ($|\mathcal{G}_{k+1}| \ge |\mathcal{G}_k|$), les cellules de lacunes nouvellement comblées étant explicitement enregistrées.
3. **Moins de joules jusqu'à achèvement :** sur les tâches $t \in \mathcal{T}$ à exactitude équivalente et classe de télémétrie identique (`measured_j` comparé uniquement à `measured_j` sur le même rail ; `reported_j` uniquement à `reported_j`), l'énergie jusqu'à achèvement vérifie $J_{k+1}(t) \le J_k(t)$, avec inégalité stricte sur au moins une tâche ou une interface.

**Approcher la complétude de Turing à partir de formes de pas totaux.** Une tension théorique subtile apparaît lorsque nous affirmons que le cliquet se resserre *vers la complétude de Turing* : dans le Reality Code Engine ([`/papers/rce/`](/papers/rce/) [16]), une `Form` canonique $P = (S, E, \delta, D, \lambda)$ exige des transitions élémentaires totales et terminantes $\delta : S \times E \to S$ et n'ajoute délibérément aucune divergence non gardée afin que l'équivalence et les prédicats de frontière demeurent décidables. Dans le présent article, « progresser par cliquet vers la complétude de Turing » signifie **étendre de façon monotone la famille indexée par le carburant des transitions élémentaires totales vérifiées par rejeu et des primitives matérielles** (variants explicites d'horloge/carburant `C2` sur des horizons bornés arbitraires $B \in \mathbb{N}$), en comblant les lacunes expressives et matérielles de sorte que toute trace calculable de budget physique borné $J_{\max} < \infty$ soit réalisable sans réintroduire de non-terminaison non vérifiée à l'intérieur d'un pas individuel. La relation précise entre totalité indexée par le carburant et universalité de Turing non bornée à la limite d'un budget infini demeure une question ouverte explicite en [Section 10](#10-open-questions-and-falsifiers).

<div id="4-three-failure-modes-one-per-interface" class="anchor-alias" aria-hidden="true"></div>

## 4. Trois modes de défaillance, un par interface

Le couplage entre paramètres ouverts (environnements changeants, charges de travail évolutives, cibles matérielles mouvantes) et paramètres fermés (contrats binaires figés, conventions d'unités incorporées, masques de silicium rigides) rend fragile la boucle à trois corps. La poursuite de l'intelligence artificielle générale (AGI), définie opérationnellement sur un large éventail d'environnements et de niveaux de capacité [17, 18], exige une généralité simultanée sur les trois corps, garantissant la collision avec chaque désalignement non examiné ([`/papers/three-body/`](/papers/three-body/), Proposition 4 [1]). L'écriture de chaque désalignement exposé sous la forme d'un prédicat évalué par machine isole trois modes de défaillance distincts, un par arête de la [Figure 1](#1-from-diagnosis-to-prescription) :

<div id="41-intent-language-gap-people--software" class="anchor-alias" aria-hidden="true"></div>

### 4.1 Écart intention-langage (Personnes $\leftrightarrow$ Logiciel)

**L'écart intention-langage** regroupe les hypothèses tacites entre ce qu'un mandant humain ou agent visait dans le domaine physique ou mathématique et ce que le langage de programmation choisi représente et vérifie explicitement. Il unifie les défaillances théoricien-vers-concepteur et utilisateur-vers-théoricien de l'article précédent : unités physiques omises (`lbf·s` contre `N·s` dans Mars Climate Orbiter [2]), invariants environnementaux non formulés [6] et **sémantique dissimulée dans les bibliothèques**. L'analyse empirique menée sur `240` grammaires de langages de programmation et des corpus d'usage couvrant `37` langages ([Section 5](#5-the-constellation-as-the-map)) révèle que la concurrence et la vérification occupent `< 0.5%` des nœuds syntaxiques structurels (`0.06%-0.10%` et `0.14%-0.50%` respectivement) parce que les langages généralistes les enfouissent dans des appels de bibliothèque non typés (`spawn`, `lock`, `assert`). L'analyse syntaxique de surface ne voit qu'un appel de fonction ordinaire tandis que l'obligation de concurrence ou de sûreté franchit la frontière sans être déclarée.

<div id="42-language-fabric-gap-software--hardware" class="anchor-alias" aria-hidden="true"></div>

### 4.2 Écart langage-tissu (Logiciel $\leftrightarrow$ Matériel)

**L'écart langage-tissu** regroupe les hypothèses tacites entre le contrat d'exécution abstrait d'un langage et ce que le compilateur cible et le tissu de silicium exécutent réellement. Il englobe les dépassements d'entiers silencieux hors enveloppe de trajectoire (Ariane 5 [3]), les révisions de contrats de jeux d'instructions et l'extinction des couches de traduction (profils d'extensions RISC-V [19] ; cycles de vie de la traduction binaire [1]), les réductions en virgule flottante non associatives selon l'ordonnancement des fils d'exécution, ainsi que la **dérive de projection non homomorphe**. Lorsque des molécules logicielles canoniques multi-strates sont projetées vers du code patrimonial de surface puis relevées par des détecteurs heuristiques de mots-clés plutôt que par des tables port-et-effet préservant la structure, des bits de capacité parasites apparaissent et des invariants déclarés disparaissent (`0 / 24` allers-retours d'empreinte exacts sous des sondes de concaténation naïves avant relèvement homomorphe par Tree-sitter). Refermer cette arête exige à la fois un typage compositionnel port-et-effet et une vérification d'abaissement ISA faisant autorité, du type démontré sur `10,807` chemins Cranelift AArch64 vérifiés dans *Arrival* [20].

<div id="43-market-selection-gap-hardware--mathematics" class="anchor-alias" aria-hidden="true"></div>

### 4.3 Écart de sélection par le marché (Matériel $\leftrightarrow$ Mathématiques)

**L'écart de sélection par le marché** se situe sur l'arête de retour reliant le matériel à la théorie mathématique : un troisième mode de défaillance que l'article précédent ne nommait pas. Les fournisseurs de silicium n'échantillonnent pas uniformément le tenseur des primitives mathématiques ; ils allouent les budgets de masques, l'encapsulation et les équipes de compilateurs à l'étroite tranche qui bénéficie déjà d'une demande commerciale massive. Aujourd'hui, cette tranche est la multiplication matricielle dense à basse précision (`GEMM`) destinée aux charges neuronales autorégressives.

Les `232` cellules restantes parmi les `265` opérations de la Pile Périodique (permutations réversibles, superaccumulateurs exacts de Kulisch, banques de routage `LUT6` adressées par le contenu, jointures de treillis et d'ensembles partiellement ordonnés, étiquettes de capacités bornées et barrières déterministes de flots de données) demeurent absentes du silicium grand public, même là où leur plancher thermodynamique s'approche d'un effacement binaire nul. Les chercheurs évaluent alors de nouvelles théories sur des processeurs graphiques optimisés pour `GEMM`, observent une faible vitesse en temps réel sur des algorithmes structurels non accélérés et en concluent à tort que les modèles stochastiques à matrices denses sont mathématiquement supérieurs aux formulations symboliques exactes ou par tables de correspondance [11]. La popularité commerciale se déguise ainsi en optimalité computationnelle fondamentale.

<div id="5-the-constellation-as-the-map" class="anchor-alias" aria-hidden="true"></div>

## 5. La Constellation comme carte

Cartographier le chemin menant de `l'intention humaine → au langage codifiable → au tissu calculable` requiert une cartographie empirique plutôt qu'un plaidoyer anecdotique en faveur de tel ou tel langage. [La Constellation des Langages](/constellation/) fournit cette carte au moyen de cinq composants explicites : un catalogue de `12,117` langages, des mesures grammaticales normalisées par Tree-sitter et oracles de compilateurs (`HLDS`), des lentilles analytiques, une variété sémantique à trois axes et des reçus de rejeu déterministes, le tout isolé derrière des ports hexagonaux et des adaptateurs vérifiés [21].

<div id="51-core-vocabulary-as-a-derivation-function-not-a-dogma" class="anchor-alias" aria-hidden="true"></div>

### 5.1 Le vocabulaire noyau comme fonction de dérivation, non comme dogme

Un résultat méthodologique central de notre étude de compression inter-grammaires (`411` grammaires uniques dédupliquées couvrant initialement `263` des `270` entrées OpenIE nommées avec `n = 240` langages de programmation généraux, après quoi `ucb-arrive v1.9.0 @ ee516a5` a refermé la totalité des `7` noms manquants de la Constellation (`Austral`, `Ezhil`, `Nadeshiko`, `Alusus`, `PARI/GP`, `FORM` et `Cadabra`) jusqu'à `270 / 270` au sein d'un grand livre d'arrivée `prev_cid` en ajout seul, et `ucb-threebody v2.0.0 @ 26f9f2a` a porté les grammaires mesurées `#![no_std]` à **`350` à travers `24` crates `#![no_std]` `#![forbid(unsafe_code)]` avec `0` résidu `SemanticGenerator`** dans [`/data/threebody-v2-0-conformance.json`](/data/threebody-v2-0-conformance.json) et [`/data/ucb-v2-0-manifest.json`](/data/ucb-v2-0-manifest.json)) est que **le vocabulaire de surface à couverture intégrale diverge tandis que les noyaux à seuil de fréquence saturent** :

$$N_{\text{core}}(\theta, \gamma, \mathcal{S}) = \bigl|\{\, c \;:\; \text{df}_{\mathcal{S}}(c) \ge \theta \,\}\bigr|, \qquad N_{\text{cover}}(t, \gamma, n) \approx K_\gamma \cdot n^\beta \quad (\beta \approx 0.79\text{--}0.87).$$

Ici, $\mathcal{S}$ désigne l'échantillon de grammaires, $\gamma \in \{\text{G0}, \text{G1}, \text{GF}, \text{G2}, \text{G3}\}$ la granularité de normalisation et $\text{df}_{\mathcal{S}}(c)$ la fréquence documentaire (part des grammaires déclarant la construction $c$) :

| Granularité $\gamma$ | Union complète $V$ (`n = 240` PL) | Exposant sous-linéaire $\beta$ | $\text{df} \ge 50\%$ | $\text{df} \ge 25\%$ (stabilité sur `20` tirages) | $\text{df} \ge 10\%$ | Couverture moyenne `95%` | Coude MDL en deux parties |
|---|---|---|---|---|---|---|---|
| `G0` types bruts de nœuds | `14,815` | `0.81` | `3` | `23` | `102` | `10,534` | `1,599` |
| `G1` noms canoniques | `11,506` | `0.79` | `18` | `45 ± 1` | `123` | `7,692` | `939` |
| `GF` signatures de rôles de champs | `5,262` | `0.80` | `19` | `44 ± 1` | `70` | `3,433` | `432` |
| `G2` concepts + résiduel ouvert | `3,731` | `0.80` | `24` | `36 ± 0` | `48` | `2,048` | `282` |
| `G3` strates sémantiques | `9` | `0.00` | `7` | `9` | `9` | `9` | `9` |

Entre `65%` et `78%` des constructions de surface brutes ou canonisées n'apparaissent que dans une seule grammaire. Exiger `100%` de couverture de surface sans regroupement crée une cible mouvante qui croît en $n^\beta$ à chaque nouvelle grammaire entrante, alors que $N_{\text{core}}(\theta, \gamma, \mathcal{S})$ s'aplatit dès $n \approx 25$. Sous cette fonction de dérivation, **`131` n'est pas un axiome** : c'est l'évaluation empirique de $N_{\text{core}}$ à $\theta \approx 8.8\%$ sur les noms déclarés en `G1` (`21` grammaires sur `240`), qui coïncide simultanément avec `99%` de couverture d'usage des concepts mutualisés ($N_{99} = 120\text{--}137$ en `G2`) sur `37` langages analysés dans *Rosetta Code* (`RosettaCodeData @ 1d475861` [22]) et `60` dépôts open-source épinglés, où un langage individuel médian consacre `90%` de ses nœuds d'AST à seulement `25-26` constructions (`28-29` concepts mutualisés) et où le top `131` déclaré ne partage que `63-66` noms avec le top `131` d'usage. L'[Étude #35 (`/papers/ideal-language-derivation/`)](/papers/ideal-language-derivation/) rend cette stratification explicite en séparant les `131` noms de surface de `census v1` (conservés strictement comme une table intermédiaire de correspondance de surface) des `64` générateurs de compilateur `BondWord(u32)` de `N64` et du noyau dérivé indexé par le plancher **`candidate L*_φ`** (`count open`, décompte ouvert).

<div id="52-the-64-atom-nucleus-port-and-effect-bonding-and-honest-residuals" class="anchor-alias" aria-hidden="true"></div>

### 5.2 Le noyau à 64 atomes, la liaison port-et-effet et les résiduels honnêtes

Sous la syntaxe de surface repose la **Universal Coding Basis (`UCB v2.0.0 @ 26f9f2a` / `N64`)** ([`/papers/universal-coding-basis/`](/papers/universal-coding-basis/) [23]) : `64` générateurs sémantiques orthogonaux organisés en `8` strates de l'informatique (`Value`, `Control`, `State`, `Relational`, `Concurrency`, `Capability`, `Interface`, `Verification`), engendrés par `24` molécules logicielles canoniques (`0` atome mort) à travers **`24` crates `#![no_std]` `#![forbid(unsafe_code)]`** (`ucb-dreaming v1.7.0 @ d1e96a2`, `v1.8.0 @ 37af56b`, `ucb-arrive v1.9.0 @ ee516a5` et `ucb-threebody v2.0.0 @ 26f9f2a`) et **`350` grammaires mesurées**. Tant le noyau de surface à `131` constructions (`census v1`) que le noyau sémantique à `64` atomes sont présentés ici strictement comme des **hypothèses de travail mises à l'épreuve** (`TBS-F4`), et jamais comme des constantes intouchables.

Deux garde-fous structurels garantissent l'honnêteté de cette carte :

1. **Répondre à la relativité de l'ontologie sémantique (Turner et Eden).** Turner et Eden [24, 25] montrent que l'ontologie d'un langage de programmation varie selon que l'on adopte une sémantique dénotationnelle ensembliste ou une sémantique constructive issue de la théorie des types. Le noyau `N64` lève cette ambiguïté en typant chaque atome $a \in \{0, \dots, 63\}$ au moyen d'un **mot d'interface** opérationnel concret sur `32` bits $\iota(a) = \langle \sigma, \text{in}, \text{out}, \text{rd}, \text{wr}, \text{ext}\rangle$ (`BondWord(u32)`, condensant les `64` mots en `256 B` sur `11` sortes `Unit..Any`) sur des transitions d'état à petits pas [26] et quatre liaisons compositionnelles (séquence `;`, parallèle disjoint au sens de Bernstein $\otimes$ [27], porteur fusionné à propriétaire unique $\&$ et témoin de vérification $\langle g \rangle$), décidées en $O(|\text{term}|)$ opérations de masques sans énumération combinatoire, appuyées par `4` modules Lean `4.36.0` sans axiome (`Bond`, `BondCert`, `Arrive`, `Necessity`), `144 / 144` (`100.0% >= 95%`, Clopper-Pearson `0.0206`) mutants de liaison `BOND-F3` éliminés et `144 / 144` reçus d'acceptation aller-retour `Landed(m, L)` sur `6` langages (`BOND-F5`, [`/data/bonding-arrive-v1-9-conformance.json`](/data/bonding-arrive-v1-9-conformance.json)).
2. **Mesurer sans murs d'admission.** La Constellation **mesure ; elle ne rejette ni ne censure jamais les langages entrants**. Dans le pipeline d'arrivée en ajout seul (`ucb-arrive v1.9.0 @ ee516a5`), tout type de nœud grammatical qui n'est pas projeté par la table inversible construction-vers-terme rejoint un **ensemble résiduel explicite et publié**, au lieu d'être replié silencieusement dans un fourre-tout fabriquant une couverture tautologique de `100%`. La complétude signifie que rien d'essentiel n'a été écarté en silence.

<div id="6-expressiveness-efficacy-and-redundancy-as-measuring-tools" class="anchor-alias" aria-hidden="true"></div>

## 6. Expressivité, efficacité et redondance comme instruments de mesure

Plutôt que de traiter les comparaisons entre langages comme des querelles tribales ou des barrières d'exclusion, la solution des trois corps définit trois coordonnées quantitatives sur le langage $L$, la tâche $t$ et le tissu de calcul $f$ :

<div id="61-expressiveness-elf-capped-by-shipped-silicon" class="anchor-alias" aria-hidden="true"></div>

### 6.1 Expressivité $E(L, f)$ : plafonnée par le silicium livré

À l'échelle du langage, l'expressivité équilibrée par strate $E(L) \in [0, 1]$ mesure la couverture moyenne des concepts déclarés ($D_L$) et activement utilisés ($U_L$, part de nœuds $\ge 10^{-4}$) sur les sept strates sémantiques non lexicales (`control`, `state`, `data`, `concurrency`, `capability`, `interface`, `verification`) :

$$E(L) = \frac{1}{7} \sum_{s=1}^{7} \frac{|(D_L \cup U_L) \cap K_s|}{|K_s|}.$$

De façon décisive, **l'expressivité système réalisée** est une fonction conjointe du langage et du tissu :

$$E(L, f) = \frac{1}{7} \sum_{s=1}^{7} \frac{|(D_L \cup U_L) \cap \text{Native}(f) \cap K_s|}{|K_s|},$$

où $\text{Native}(f)$ désigne le sous-ensemble des primitives prises en charge directement par le tissu $f$ sans trappes d'émulation logicielle. La sélection commerciale des fournisseurs ([Section 4.3](#43-market-selection-gap-hardware--mathematics)) contracte $\text{Native}(f)$ : même si un langage exprime proprement des accumulateurs d'intervalles exacts, des pointeurs étiquetés par capacités ou des barrières déterministes à grain fin, l'expressivité réalisée $E(L, f)$ demeure plafonnée par ce que les fournisseurs de silicium ont effectivement livré, et non uniquement par ce que la physique autorise.

<div id="62-efficacy-flf-landauer-multiples-per-unit-of-meaning" class="anchor-alias" aria-hidden="true"></div>

### 6.2 Efficacité $F(L, f)$ : multiples de Landauer par unité de sens

Étendre la Proposition 5 de [1] (*l'exactitude est la précondition ; les joules ordonnent les candidats admis*) aux langages requiert un dénominateur qui ne devienne pas obsolète à chaque réduction lithographique CMOS. À la suite de Landauer [13] et de la vérification expérimentale de Bérut et al. [14] (ainsi que des travaux récents sur les bains thermiques hors équilibre à rétroaction [28] et les limites d'effacement des cellules DRAM sur silicium [29]), nous exprimons l'énergie en **multiples de Landauer** sans dimension à la température de bain $T$ :

$$\Lambda(L, t, f) = \frac{E_{\text{meas}}(L, t, f)}{k_B T \ln 2}, \qquad E_L(300\text{ K}) = 2.870979 \times 10^{-21}\text{ J/bit},$$

normalisés par **unité de sens** non fongible $M(t)$ (le nombre canonique de constructions ou l'information de sortie requise $I(t)$ de la spécification de tâche $t$). La décomposition $\Lambda(L, t, f) = N_{\text{ops}}(L, t) \cdot \sigma_f$ sépare le travail du langage et de la chaîne d'outils $N_{\text{ops}}$ du facteur de substrat $\sigma_f = J_{\text{op}}(f) / E_L$. L'efficacité relative par rapport à une référence en C sur un substrat commun $f$ vaut $F(L, f) = 1 / \rho(L, f)$, où $\rho(L, f) = \Lambda(L, f) / \Lambda(\text{C}, f)$.

L'application de la lentille éditoriale explicite $E(L) \ge 0.50 \land \rho(L, f) \le 4.0$ ($F \ge 0.25$) à la cohorte de `40` langages du Computer Language Benchmarks Game (`CLBG`) de Pereira et al. [30] (`Haswell i5-4460`, `RAPL` CPU + DRAM) met en évidence à la fois une séparation nette et une sensibilité au mode d'agrégation qu'il convient d'énoncer en toute transparence :

- **Table du total de suite (somme arithmétique d'énergie de la Table 4 de `Pereira 2021`, `selected21`) :** sélectionne **`21` langages**, à savoir `14` mesurés directement (`C` $\rho = 1.00$ à $2.02 \times 10^{22}$ $E_L$/tâche, `Rust` $1.03$, `C++` $1.34$, `Ada` $1.70$, `Java` $1.98$, `Pascal` $2.14$, `Common Lisp` $2.27$, `OCaml` $2.40$, `Fortran` $2.52$, `Swift` $2.79$, `Haskell` $3.10$, `C#` $3.14$, `Go` $3.23$, `Dart` $3.83$) ainsi que `7` inclusions provisoires signalées `needs_measurement` (`D`, `Nim`, `Scala`, `Kotlin`, `Zig`, `Clojure`, `Julia`), tout en rétrogradant `F#` ($4.13$), `JavaScript` ($4.45$), `Racket` ($7.91$), `TypeScript` ($21.50$), `PHP` ($29.30$), `Erlang` ($42.23$), `Ruby` ($69.91$), `Python` ($75.88$) et `Perl` ($79.58$).
- **Sensibilité à la moyenne géométrique sur journaux bruts (`selected23` dans `ucb-threebody`, [`/data/landauer-v3-40.jsonl`](/data/landauer-v3-40.jsonl)) [31] :** le recalcul des moyennes géométriques de Fleming-Wallace sur les journaux `RAPL` bruts par tâche de `greensoftwarelab/Energy-Languages @ 1356528` (`6-10` tâches, en écartant les débordements de compteurs afin qu'aucun banc d'essai lourd isolé ne domine) sélectionne **`23` langages** (`selected23`) : `F#` ($4.13 \to 2.67$), `JavaScript` ($4.45 \to 3.26$) et `TypeScript` ($21.50 \to 3.74$ sur `6` tâches) passent sous le seuil $\rho = 4.0$, tandis que `Dart` passe à $4.48$, `Haskell`, `JavaScript`, `TypeScript` et `Dart` se situant sur la frontière d'exclusion d'une tâche à la fois (*leave-one-task-out*).
- **Réserve relative à l'exécutif et à la chaîne d'outils :** comme le montrent van Kempen et al. [32] dans des réanalyses contrôlées, les écarts énergétiques entre langages reflètent largement l'environnement d'exécution, le trafic mémoire et les choix d'implémentation plutôt que les seules étiquettes syntaxiques prises isolément ; les langages apparentés imputés ne doivent jamais être mélangés avec des mesures directes `RAPL` ou sur shunt à courant continu.

<div id="63-redundancy-rl-shannon-and-kolmogorov-proxies" class="anchor-alias" aria-hidden="true"></div>

### 6.3 Redondance $R(L)$ : indicateurs de Shannon et de Kolmogorov

La troisième coordonnée mesure la variété de surface qui ajoute du sucre syntaxique [33, 34] plutôt qu'une distinction sémantique :

1. **Redondance structurelle de Shannon mesurée [12] :** sur l'ensemble des grammaires mesurées de la Constellation comportant $C(L)$ constructions occupées et une entropie d'usage des constructions $H(L) = -\sum_c p_c \log_2 p_c$, la redondance de surface vaut $R_{\text{Shannon}}(L) = 1 - H(L) / \log_2 C(L)$.
2. **Redondance algorithmique proposée de type Kolmogorov :** parce que l'entropie de Shannon sur les étiquettes de nœuds d'AST ne permet pas de savoir si dix mots-clés de boucle distincts se compilent vers un unique automate à états, nous proposons un compagnon algorithmique $R_K(L; P) = 1 - K(\text{Form}(P)) / |P_L|$, opérationnalisé d'emblée par un **indicateur calculable** :

$$\widehat{R}_K(L; P) = 1 - \frac{\bigl|\text{zstd}\bigl(\text{canon\_dag}(\text{lift}_L(P))\bigr)\bigr|}{\bigl|\text{zstd}(\text{norm\_ast}_L(P))\bigr|},$$

qui compare les octets compressés du DAG canonique de `BondWord` aux octets compressés de l'AST de surface normalisé sur des corpus appariés de tâches Rosetta (`TBS-F3`). Ces trois coordonnées ($E$, $F$ et $R$) sont des instruments permettant de visualiser clairement les compromis, et jamais des murailles interdisant l'emploi d'une notation à forte redondance ou à typage dynamique à la frontière humaine dès lors que sa projection atterrit proprement sur le noyau vérifié.

<div id="7-hardware-as-an-agent-constrains-and-selects" class="anchor-alias" aria-hidden="true"></div>

## 7. Le matériel en tant qu'agent : contraindre et sélectionner

Le matériel n'est ni du sable neutre ni un simple détail d'implémentation. Chaque famille commerciale de puces incarne une thèse sur les opérations qui méritent des pistes dédiées et sur celles qui doivent acquitter une taxe d'extraction d'instructions, de banc de registres et de trafic DRAM d'un facteur `100×-10,000×` sur des cœurs généralistes. Lorsque le `GEMM` de l'apprentissage profond capte l'essentiel du capital-risque et des investissements des hyperscalers, les feuilles de route du silicium approfondissent les matrices denses de multiplication-accumulation à basse précision tout en affamant le reste de la base computationnelle.

<div id="71-verified-historical-precedent-dedicated-fft-silicon" class="anchor-alias" aria-hidden="true"></div>

### 7.1 Précédent historique vérifié : le silicium FFT dédié

L'histoire de l'informatique consigne déjà ce qui se produit lorsqu'une transformation mathématique fondamentale quitte les boucles logicielles généralistes pour rejoindre une architecture dédiée. En s'en tenant strictement aux chronométrages primaires vérifiés :

| Plateforme et régime d'exécution | `FFT` complexe 32 points | `FFT` complexe 64 points | `FFT` complexe 128 points | `FFT` complexe 256 points | Accélération en 256 points vs `8088` / `68010` | Source primaire |
|---|---|---|---|---|---|---|
| **Intel `8088` @ `4.77 MHz`** (C compilé, microprocesseur généraliste) | - | - | `190 ms` | **`440 ms`** | `1.0×` / `0.25×` | Angus et Whitaker `1987`, p. `1145` [35] |
| **Motorola `68010` @ `10 MHz`** (C compilé, microprocesseur généraliste) | - | - | `50 ms` | **`110 ms`** | `4.0×` / `1.0×` | Angus et Whitaker `1987`, p. `1145` [35] |
| **TI `TMS32010` @ `20 MHz`** (`DSP` monopuce, assembleur écrit à la main) | **`272 µs`** (*EDN* `1982` [36]) | **`555 µs`** | `7 ms` | **`16 ms`** | **`27.5×`** / **`6.9×`** | TI `SPRU011` `1986`, Table `2-3` [37] ; [35] |
| **TI `TMS320C25`** (`DSP` monopuce `CMOS`, boucle radix-2 / radix-4) | - | **`217 µs`** | - | **`3.44 ms`** (`1.5 ms` radix-4) | **`127.9×`** / **`32.0×`** (`293×` radix-4) | TI `SPRU011` `1986`, Table `2-3`, p. `2-13` [37] |

Le transfert de transformées de Fourier complexes de taille modeste vers les premiers processeurs numériques de signal `TMS320` a réduit la latence d'exécution de plusieurs centaines de millisecondes sur les microprocesseurs généralistes à quelques millisecondes pour des trames de `256` points (`440 ms` et `110 ms` ramenés à `16 ms` et `3.44 ms`, soit une **réduction de `27.5×` à `127.9×`**) et à **quelques centaines de microsecondes** pour des trames de `32` et `64` points (`272 µs` [36] ; `555 µs` et `217 µs` [37]), débloquant en aval le codage vocal en temps réel, le sonar, les modems et l'imagerie médicale.

**Précision méthodologique :** les chronométrages `8088` et `68010` d'Angus et Whitaker [35] mesurent des programmes C compilés de `1987`, tandis que les chronométrages `TMS320` de `SPRU011` [37] et de Cushman [36] sont des bancs d'essai constructeur portant sur des routines en assembleur écrites à la main. Chaque rapport compare donc une **plateforme accompagnée de sa chaîne d'outils idiomatique**, et non la physique nue des transistors prise isolément. Même en énonçant clairement cette réserve, la leçon structurelle demeure intacte : des chemins de données natifs dédiés à une primitive irréductible changent les applications en aval qui deviennent physiquement réalisables.

![Diagramme en deux panneaux comparant les chronométrages historiques vérifiés de FFT complexe à 256 points sur 8088, 68010, TMS32010 et TMS320C25 à l'inventaire de la Pile Périodique comptant 265 primitives irréductibles réparties en 34 familles (33 cellules dotées de silicium commercialisé contre 232 lacunes matérielles non construites).](/figures/three-body-solution/market-selection-stack-gaps.svg)

*Figure 2. À gauche : chronométrages primaires vérifiés de `FFT` ([35, 36, 37]) illustrant la réduction de latence plateforme-plus-code d'un facteur `27.5×-127.9×` lorsqu'un algorithme bénéficie d'un chemin de données dédié sur silicium. À droite : l'inventaire canonique de la Pile Périodique (`265` primitives réparties en `34` familles algébriques : `33` cellules occupées en silicium contre `232` lacunes non construites), mettant à nu l'écart de sélection par le marché.*

<div id="72-the-periodic-stack-and-provenance-labeled-energy-observability" class="anchor-alias" aria-hidden="true"></div>

### 7.2 La Pile Périodique et l'observabilité énergétique étiquetée par provenance

Pour visualiser ce que le marché actuel centré sur `GEMM` laisse de côté, [La Pile Périodique](https://compute.openie.dev/stack) (référence canonique du `2026-04-08`) classe les opérations computationnelles selon six coordonnées algébriques et thermodynamiques :

- **`265` primitives irréductibles** organisées en **`34` familles algébriques** ;
- **`33` cellules (`12.5%`) dotées de silicium dédié commercialisé**, fortement concentrées autour de l'algèbre linéaire dense, de l'arithmétique standard entière et flottante IEEE, des hachages cryptographiques et du tramage de paquets ;
- **`232` lacunes matérielles explicites (`87.5%`)**, autorisant des prédictions de cellules vides à la manière de Mendeleïev partout où une cellule non construite jouxte directement des voisines occupées dans l'espace des coordonnées.

Au fondement de toute comparaison de substrats siège une **stricte provenance énergétique**. Chaque valeur de l'écosystème porte l'une des quatre étiquettes non interchangeables suivantes : `measured_j` (shunt physique externe sur rail à courant continu tel que `TI INA3221`, `TI INA238` ou `TI INA260`, jamais sommé entre circuits intégrés de shunt distincts), `reported_j` (compteurs intégrés `RAPL` ou `IOReport`), `est_j` (modèles analytiques de portes/capacités ou de Monte-Carlo) ou `unmetered` (preuves formelles et décomptes syntaxiques). À titre d'exemple, des travaux récents de `2026` sur des mémoires à vortex supraconducteurs [38] mesurent une dissipation en régime d'entraînement continu inférieure à $k_B T \ln 2$ tout en dérivant le travail d'effacement d'un bit par simulation numérique (`~5×` le plancher de Landauer à `150 kHz`) ; dans notre grand livre, ce chiffre entre strictement comme *modélisé* (`est_j`), et jamais comme `measured_j`. Partout où une construction récurrente admet une table canonique vérifiée ou une forme circuit, la recherche déterministe (`9.17 nJ` dynamiques nets en `measured_j` sur `TI INA3221` dans [`/papers/rce-form-jepa/`](/papers/rce-form-jepa/) [39] ; `28.98 nJ` sur `VIN` en `measured_j` sur `TI INA238` dans [`/papers/formulaic-mastery-dreaming/`](/papers/formulaic-mastery-dreaming/) [40]) surpasse la génération stochastique de tokens de plus de sept ordres de grandeur, réservant l'inférence générative aux seuls résiduels inédits.

<div id="8-closing-all-three-gaps-completeness-as-a-moat" class="anchor-alias" aria-hidden="true"></div>

## 8. Refermer les trois écarts : la complétude comme fossé concurrentiel

Deux principes d'ingénierie gouvernent la prescription : **la formule plutôt que l'énumération** (découvrir et vérifier l'invariant canonique une seule fois, puis l'exécuter ou le consulter en $O(1)$ plutôt que de rééchantillonner des tokens à chaque appel [40, 41]) et **le minimalisme** (maintenir la plus petite base orthogonale dont les compositions typées couvrent le domaine cible sans perte sémantique silencieuse [23]).

Refermer les trois arêtes de la [Figure 1](#1-from-diagnosis-to-prescription) associe à chaque mode de défaillance une vérification machine concrète :

1. **Refermer Intention $\leftrightarrow$ Langage :** des spécifications `EARS` isolées en contexte (`Spec` $\perp$ `Impl`) associées à des cospans dimensionnels `SI` à `7` bases et d'enveloppes d'échelle (`ucb-cospan`, interceptant les désalignements d'unités dès l'édition des liens) ainsi qu'à un creuset d'élimination de `512 / 512` mutants sémantiques d'AST, tandis que `ucb-arrive` consigne chaque construction non projetée dans un grand livre résiduel explicite.
2. **Refermer Langage $\leftrightarrow$ Tissu :** une vérification compositionnelle port-et-effet par `BondWord(u32)` (`I1` homomorphisme d'empreinte, `I2` écritures locales à la strate, `I3` médiation complète dominée par garde, `I4` typage de témoin, `I5` unicité de forme canonique `BLAKE3`) associée à un reçu de projection en cinq volets `Landed(m, L)` exigeant un relèvement aller-retour exact par strate $\pi_\sigma(\text{lift}_L(\text{project}_L(m))) = \pi_\sigma(\text{fp}(m))$, l'égalité de `CID`, l'élimination des mutants de liaison dans $L$, l'invariance alpha sur `10` renommages et une étiquette de provenance énergétique `M6`.
3. **Refermer Matériel $\leftrightarrow$ Mathématiques (la complétude comme fossé concurrentiel) :** la Pile Périodique rend visible l'écart de sélection par le marché : **la popularité commerciale n'est pas la complétude d'une base**. Nous énonçons ici la thèse stratégique centrale et la prédiction réfutable de cet article : *quiconque implémente les cellules de primitives manquantes au sein d'un matériel calculable, vérifiable et sobre en énergie, à travers des recouvrements FPGA (banques `LUT6` `VAULT16` [41]), des macros ASIC en fonderie ouverte (`Liquid Silicon` sur `14` cibles jusqu'au post-placement-routage `SkyWater 130 nm` [42]) et des tissus d'ordonnancement déterministes, remporte le calcul général en joules jusqu'à achèvement et en latence aval*. Les tissus de calcul doivent être classés selon le nombre de cellules de lacunes de la Pile Périodique comblées et les joules vérifiés jusqu'à achèvement, et non selon les `TOPS` de crête sur l'unique noyau qui se vend déjà.

<div id="81-one-worked-turn-of-the-ratchet-on-existing-receipts" class="anchor-alias" aria-hidden="true"></div>

### 8.1 Un tour complet du cliquet sur des reçus existants

Pour illustrer la Définition 1 sans inventer de chiffres prospectifs, nous retraçons un tour accompli du cliquet à partir d'artefacts déjà audités dans [`/papers/rce-form-jepa/`](/papers/rce-form-jepa/) [39], [`/papers/residual-fabric-utilization/`](/papers/residual-fabric-utilization/) [43] et [`/papers/lut-adapt/`](/papers/lut-adapt/) [41] :

- **Entrée de passe ($s_k$) :** une spécification entrante se présente comme une tâche résiduelle inédite (synthèse à froid par `RepoFormJepa` sur shunts physiques de rails à courant continu `TI INA3221` d'un NVIDIA Jetson AGX Thor : **`0.357 J` dynamiques nets en `measured_j`**, `3.619 J` bruts ; ou, pour un ordonnancement de flot de données à `8` fils sur `167.77M` éléments le long de `R5`, les ordonnancements de référence par `LLM` consomment `5.705×` plus de `measured_j` sur `TI INA238` tandis que quatre ordonnancements candidats mieux notés recèlent des aléas de course en mémoire partagée ou de conflits de banques [43]).
- **Vérification sur les trois interfaces :** (i) *Intention-langage :* les programmes candidats sont dépouillés en `Form` de De Bruijn sans identifiants (`0.0` dérive par renommage alpha entre Rust, Python et C) et vérifiés face à des sondes d'entrée/sortie `EARS` ; (ii) *Langage-tissu :* les analyseurs statiques `R1-R5` de `ucb-fabric` rejettent la totalité des `4 / 4` ordonnancements dangereux pourtant mieux notés avant toute exécution [43] ; (iii) *Matériel-mathématiques :* l'artefact vérifié survivant est adressé par son contenu via `BLAKE3` et abaissé dans des emplacements `SRAM` `LUT6` en temps constant `G0` / `VAULT16` au lieu d'être laissé dans l'espace des tokens autorégressifs [39, 41].
- **Sortie de passe ($s_{k+1}$) :** les aléas d'interface non vérifiés sur le chemin admis tombent à `0` (`4 / 4` candidats présentant course ou conflit refusés) ; la cellule de recherche et de routage de la Pile Périodique est sollicitée directement (coffre `SRAM` `VAULT16` `Beneš-LUT6` de `64.00 KB` rejouant `1,464 / 1,464` perturbations cristallisées [41]) ; et l'énergie d'exécution récurrente sur l'exact même rail `TI INA3221` du Jetson AGX Thor passe de **`0.357 J` à `9.17 nJ` dynamiques nets en `measured_j`** (`0.164 µJ` bruts, soit une **réduction dynamique en `measured_j` d'un facteur `38.9M×`** sur le même instrument, tout en maintenant strictement séparés `TI INA3221`, les `12.226 J` d'ordonnancement en `measured_j` sur `TI INA238`, le `reported_j` hôte `RAPL` et l'`est_j` analytique). Chaque appelant ultérieur hérite du reçu vérifié en $O(1)$. Les six réfutateurs (`TBS-F1..TBS-F6`), la stratification du noyau de macro-expressibilité de Felleisen [34] et les tables Landauer `v3` `selected21`/`selected23` s'exécutent de façon déterministe dans `ucb-threebody` (`UCB v2.0.0 @ 26f9f2a`, [`/data/threebody-v2-0-conformance.json`](/data/threebody-v2-0-conformance.json), [Laboratoire guidé #23](/tutorials/?lab=lab-23-ucb-v2-0-threebody-arrive-lstar), [Kit de réplication #25](/replication/#ucb-v2-0-threebody-arrive-lstar)) et sont exposés en direct à travers `Commons Scholar v93` (`v0.67.0 @ 3ac6b9b`, `78` outils Model Context Protocol (`MCP`), [`https://scholar.askdavidc.ai/threebody`](https://scholar.askdavidc.ai/threebody)), `JouleDB v0.40.0` (`@ 0ecbd2c`, `132` outils `MCP`, `CAS` à `67` formats, Succinct Range Filter (`SURF` / `SuRF`), `FastLanes-1024`, `CDC` `DBSP` à `3` tables, `298.9 ms` sur `TPC`-H `SF = 1.0` et `1.34×` sur `SF = 10.0`, `8 / 8` `PG18` `OLTP` à `20.9k TPS`), `MathGround v82.0.0` (`@ 741afa4`, `HMI` `10.6`, `512` outils `MCP`, `1,032` piliers, `356` vagues, `81` portes, `570` preuves Lean `4.36.0` à six noyaux) et `Wateringhole v0.91.0` (`@ 320bea83`, `221` outils, `204` outils `MCP`, `102` applications).

<div id="9-conclusion" class="anchor-alias" aria-hidden="true"></div>

## 9. Conclusion

Les trois corps de l'informatique (les personnes, le logiciel comme théorie encodée et le matériel en tant qu'agent qui contraint et sélectionne) ne maintiennent une configuration stable que lorsque chaque interface qui les relie est explicite, vérifiée par machine et tarifée en joules étiquetés par provenance. Cette exigence s'étend pleinement à **l'écart de sélection par le marché** entre le silicium et les mathématiques, où la focalisation des fournisseurs sur un unique noyau populaire laisse `232` des `265` primitives computationnelles non construites et biaise silencieusement ce que la théorie tente ensuite. Combler ces lacunes, plutôt que de simplement creuser la tranche `GEMM` dominante, constitue la contrainte d'entraînement physique d'une intelligence générale sobre et efficace. [La Constellation des Langages](/constellation/) et [La Pile Périodique](https://compute.openie.dev/stack) fournissent les instruments ouverts qui montrent, tour après tour, quelle part du cycle est refermée et quelle part demeure ouverte à construire.

<div id="10-open-questions-and-falsifiers" class="anchor-alias" aria-hidden="true"></div>

## 10. Questions ouvertes et réfutateurs

Les six réfutateurs sont tous figés préalablement aux campagnes expérimentales conçues pour les mettre à l'épreuve :

| ID | Observation pré-enregistrée | Ce qu'elle réfute |
|---|---|---|
| **TBS-F1** | Au fil de passes successives sur une charge de travail multi-corps fixée, ni les joules jusqu'à achèvement à provenance appariée $J_k$ ni la fraction d'hypothèses d'interface non examinées $u(s_k)$ ne diminuent | Le modèle de serrage par cliquet de la [Section 3](#3-the-directed-cycle-and-the-ratchet) |
| **TBS-F2** | L'expressivité conjointe langage-tissu $E(L, f)$ n'ordonne pas mieux les langages sur les résultats aval de défauts et d'énergie qu'une référence triviale (le nombre brut de constructions $C(L)$ seul) | L'expressivité de la [Section 6.1](#61-expressiveness-elf-capped-by-shipped-silicon) en tant qu'instrument diagnostique |
| **TBS-F3** | Ni la redondance de Shannon $R_{\text{Shannon}}(L)$ ni l'indicateur de DAG canonique compressé $\widehat{R}_K(L; P)$ ne séparent les langages au-delà du simple rapport brut surface-sur-constructions $N/C$ | La coordonnée de redondance et l'indicateur de Kolmogorov de la [Section 6.3](#63-redundancy-rl-shannon-and-kolmogorov-proxies) |
| **TBS-F4** | Une primitive sémantique requise par un programme de production mesuré ne peut être ni représentée sur le noyau de surface à `131` constructions ni typée sur le noyau `BondWord` à `64` atomes sans perte sémantique silencieuse (`BOND-F1` / `BOND-F5`) | L'hypothèse actuelle de base à `131` constructions / `64` atomes formulée en [Section 5](#5-the-constellation-as-the-map) (impose une révision de la base, non l'abandon du cadre de mesure) |
| **TBS-F5** | Un audit empirique de défaillances sur une boucle informatique multi-corps met au jour des pannes systémiques qui ne peuvent être imputées à aucune des trois interfaces (`intention-langage`, `langage-tissu`, `sélection par le marché`) alors que chaque corps est intérieurement cohérent | Le modèle d'interfaces à trois corps de la [Section 2](#2-the-three-bodies-redefined) et de la [Section 4](#4-three-failure-modes-one-per-interface) |
| **TBS-F6** | Des tissus de calcul qui implémentent une fraction plus large des `232` cellules de lacunes de la Pile Périodique ne présentent aucun avantage mesurable en joules jusqu'à achèvement (`measured_j`) ni en latence applicative aval par rapport à des tissus qui se contentent d'approfondir la multiplication matricielle dense à budget égal de surface de silicium et de puissance | La thèse de la complétude comme fossé concurrentiel et la prescription de la [Section 7](#7-hardware-as-an-agent-constrains-and-selects) et de la [Section 8](#8-closing-all-three-gaps-completeness-as-a-moat) |

Quatre questions fondamentales ouvertes accompagnent ces réfutateurs pour les recherches en cours :

1. **Formes de pas totaux face à la complétude indexée par le plancher (traitée dans l'[Étude #35](/papers/ideal-language-derivation/)).** Une `Form` canonique du `RCE` impose la terminaison sur chaque transition et n'ajoute aucune puissance de ruban interne non borné, alors que la littérature classique confond souvent expressivité et complétude de Turing de `1936` ($\varphi_1$). Indexer explicitement la complétude par son plancher computationnel $\varphi$ lève cette tension : les anneaux de vérification totaux du `RCE` (`G0..G4`) et `Linux eBPF` habitent des sous-planchers décidables à temps borné, les boucles d'événements ouvertes habitent le plancher états finis + interaction ($\varphi_3$, non borné dans le temps mais fini en état interne), et la sélection par le marché agit de l'extérieur comme une condition aux limites d'adoption non malveillante corrigée par rapport à `candidate L*_φ`.
2. **Granularité du corps Logiciel.** Le choix `Logiciel = langages comme théorie encodée` forme-t-il un corps unique et net, ou les modes de défaillance empiriques obligent-ils à le scinder en un système à quatre corps séparant les *spécifications déclaratives de langages* des *compilateurs optimisants d'abaissement* ?
3. **Calcul direct de $E(L, f)$ et $F(L, f)$ sans imputation.** Compte tenu de la concurrence et de la vérification dissimulées dans les bibliothèques (`< 0.5%` des nœuds syntaxiques) ainsi que de la variance des chaînes d'outils sur les bancs d'essai [32], quel protocole minimal d'analyse statique à résolution d'appels couplé à des compteurs matériels sans privilèges racine (instructions `perf` associées à des shunts physiques à courant continu) rend $E(L, f)$ et $F(L, f)$ normalisé selon Landauer directement calculables sur la totalité des `240` langages de programmation avec zéro ligne imputée ?
4. **Mécanisme d'incitation des fournisseurs pour combler les lacunes.** Quelle publication ouverte, quelle règle d'achat sur banc d'essai ou quelle économie de navettes multi-projets sur silicium (`SKY130`, `SG13G2`, `GF180` ou recouvrements reconfigurables `LUT6`) rend commercialement moins coûteux pour un fournisseur matériel le comblement des cellules de lacunes de la `Pile Périodique` que la gravure d'une génération supplémentaire de tuiles `GEMM` denses ?

<div id="references" class="anchor-alias" aria-hidden="true"></div>

## Références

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
