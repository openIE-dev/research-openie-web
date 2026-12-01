---
title: "FormJEPA : modèles du monde de programmes canoniques sans effondrement, entraînement fédéré et vérification d'actionneur en boucle fermée"
deck: "FormJEPA entraîne une architecture prédictive à plongement conjoint (Joint-Embedding Predictive Architecture) à deux niveaux sur des représentations de programmes canoniques De Bruijn et des traces d'exécution déterministes, au moyen d'une régularisation variance-invariance-covariance et d'un encodeur cible à momentum. Sur une exécution fédérée hétérogène à 4 nœuds (macOS Apple Silicon, Linux x86-64, Linux aarch64 Tegra et Windows 11 x86-64), l'évaluation réservée sur 96 spécifications inédites atteint un rang effectif en valeurs singulières de 23,99 sur 24, un rappel de régime de 97,92 pour cent, 96 synthèses de programmes complets vérifiées sur 96 et zéro fausse admission échappée, s'étendant à 35 modules de graphes d'appels multi-fonctions, 1 280 opérations sur 1 280 de la bibliothèque standard confinées par capacités à G0, des reçus measured_j sur shunt de rail à courant continu sous Linux Tegra, et une vérification d'actionneur en boucle fermée à 500 Hz sous MuJoCo 4.0.1."
lang: "fr"
source: "rce-form-jepa"
complete: true
---

<div id="formjepa-non-collapse-canonical-program-world-models-federated-training-and-closed-loop-actuator-verification" class="anchor-alias" aria-hidden="true"></div>

*Révision 058c0f3e, 30 novembre 2026. Implémentation publique de référence : [openIE-dev/rce](https://github.com/openIE-dev/rce) aux commits `8efcd0b0` et `258cbb11` (`competence-catalog` : `src/form_jepa.rs`, `src/repo_jepa.rs`, `src/hil_mujoco.rs`, `src/runtime.rs`, `src/energy.rs`, `data/thor-ina3221-shunt-receipts.json` et `assets/mujoco/rce_actuator_cell/model.xml`). Études associées et carte interactive : [Le Reality Code Engine](/papers/rce/), [Codage Mondial](/papers/rce-jepa/) et [La Constellation des Langages](/constellation/) (`270 / 270` langages mesurés par grammaire avec une couverture de `100.0%` des nœuds nommés parmi `12,117` langages catalogués).*

<div id="abstract" class="anchor-alias" aria-hidden="true"></div>

## Résumé

La plupart des générateurs neuronaux de code associent des tokens de surface à d'autres tokens de surface, obligeant un modèle appris à redécouvrir l'équivalence par renommage de variables, la ponctuation syntaxique et la sémantique d'exécution directe à partir de corpus textuels. Cette étude évalue une autre division du travail au sein du substrat de compétences du Reality Code Engine (RCE) : puisque la sémantique d'exécution directe de la représentation intermédiaire cible est déterministe et exécutable, un modèle appris n'a besoin que de guider la recherche inverse dans un espace de représentation canonique dépourvu d'identifiants, tandis qu'une porte déterministe de rejeu et de spécification décide de l'admission.

L'implémentation de référence (`HierFormJepa` et `RepoFormJepa` dans `competence-catalog`) couple une Joint-Embedding Predictive Architecture à deux niveaux (classifieur de régime et prédicteur latent continu) à une régularisation Variance-Invariance-Covariance (`VICReg`) et à un encodeur cible par moyenne mobile exponentielle (`EMA`, $\tau = 0.96$). Les vecteurs latents classent et paramètrent des gabarits candidats ainsi que des boucles de synthèse guidée par contre-exemples ; ils ne sont jamais décodés directement en texte non vérifié. Sur une exécution d'agrégation fédérée hétérogène à 4 nœuds (`FedAvg`) portant sur 480 paires d'entraînement et 96 spécifications réservées couvrant 8 régimes algorithmiques, le modèle global maintient un rang effectif en valeurs singulières de `23.99 / 24.0`, un écart-type minimal par dimension de `0.2737`, une séparation énergétique moyenne de `11.0x` entre paires positives et paires dépareillées (`0.01083` contre `0.11918`), une exactitude de régime de `97.92%` (`94/96`), une synthèse de programmes complets vérifiée par rejeu et spécification de `96/96` (`100.0%`), et `0` fausse admission échappée sur des entrées contradictoires. La même architecture s'étend aux graphes d'appels multi-fonctions polyglottes (`35/35` modules vérifiés, dérive de représentation de `0.0` lors de renommages entre Rust, Python et C), à l'exécution en mémoire de la bibliothèque standard (`1,279 / 1,280` opérations non privilégiées et `1,280 / 1,280` = `100.0%` sous `CapSandbox` déterministe à `G0`), à la télémétrie physique `measured_j` sur shunt de rail à courant continu sous Linux Tegra (`0.164 uJ` brut / `9.17 nJ` dynamique net par recherche `G0` contre `3.62 J` brut / `0.357 J` dynamique net par synthèse `RepoFormJepa` à froid, soit une réduction de `38.9M x` des joules dynamiques lors d'une répétition `G0`), et à la vérification d'actionneur en simulation dans la boucle à `500 Hz` en boucle fermée sous MuJoCo `4.0.1` (`4/4` épisodes convergeant à moins de `0.48 mm` sous une force de crête de `6.90 N` et une pression de crête de `8,625 Pa`).

**En termes simples**

1. Les modèles de code ordinaires consacrent de la capacité à deviner les noms de variables et les règles de syntaxe. FormJEPA commence par retirer les noms de variables et de fonctions auxiliaires, de sorte que des programmes équivalents en Rust, Python et C se projettent exactement sur le même point structurel.
2. Au lieu d'engendrer du code à l'aveugle à partir d'un vecteur caché, FormJEPA prédit l'emplacement d'une solution dans l'espace structurel, propose des programmes candidats comportant des boucles, des branchements et des appels auxiliaires, et teste chaque candidat en l'exécutant réellement face aux exemples et invariants requis. Si aucun candidat ne réussit toutes les vérifications, le système s'abstient plutôt que de deviner.
3. Une fois qu'une spécification est résolue et vérifiée une première fois, le programme vérifié est indexé par sa signature canonique afin que les requêtes répétées ou paraphrasées se résolvent par simple lecture de table en microjoules au lieu de relancer une recherche.

<div id="terms-and-labels" class="anchor-alias" aria-hidden="true"></div>

## Termes et étiquettes

<ul id="terms">
<li>RCE : Reality Code Engine, la représentation intermédiaire déterministe et l'environnement d'exécution étudiés dans les articles associés de ce site</li>
<li>JEPA, I-JEPA, V-JEPA : Joint-Embedding Predictive Architecture, Image-JEPA et Video-JEPA, des architectures auto-supervisées de modèles du monde qui prédisent des représentations cibles plutôt que des tokens ou pixels bruts de surface</li>
<li>VICReg : Variance-Invariance-Covariance Regularization, un objectif non contrastif qui empêche l'effondrement des représentations sans banques mémoire de paires négatives</li>
<li>BYOL, EMA : Bootstrap Your Own Latent et moyenne mobile exponentielle (exponential moving average), stabilisation de l'encodeur cible par mises à jour des paramètres avec momentum</li>
<li>CEGIS, MPC : synthèse inductive guidée par contre-exemples (counterexample-guided inductive synthesis) et commande prédictive par modèle (model-predictive control)</li>
<li>EARS, WHEN, THE, SYSTEM, SHALL, RETURN : Easy Approach to Requirements Syntax et ses mots-clés de clauses en majuscules (`WHEN ... THE SYSTEM SHALL RETURN ...`)</li>
<li>CE : perte de classification par entropie croisée (cross-entropy)</li>
<li>AST, IR, CFG : arbre syntaxique abstrait, représentation intermédiaire et graphe de flot de contrôle</li>
<li>SHA, UTF, JSON, XML : Secure Hash Algorithm (`SHA-256`), Unicode Transformation Format (`UTF-8`), JavaScript Object Notation et Extensible Markup Language</li>
<li>SVD : décomposition en valeurs singulières (singular value decomposition), utilisée ici pour mesurer le rang effectif latent</li>
<li>FedAvg : Federated Averaging, agrégation fédérée entre nœuds d'entraînement distribués sans centraliser les traces sources brutes</li>
<li>G0, G1, G2, G3 : niveaux de la cascade dans `competence-catalog`, allant de la recherche adressée par le contenu `G0` (plancher déclaré de `1 uJ`) jusqu'à la réparation bornée et la proposition apprise par `JEPA`</li>
<li>CPU, SoC, OS, RAPL, AMD, AI, NVIDIA, AGX : unité centrale de traitement, système sur puce, système d'exploitation, compteurs matériels d'énergie Running Average Power Limit, Advanced Micro Devices (`Ryzen AI`), intelligence artificielle, NVIDIA Corporation et plateforme embarquée Jetson `AGX`</li>
<li>INA3221, INA238, TI, DC, GPU, MSS, SYS, VIN : shunt de module à 3 canaux Texas Instruments `INA3221` (`VDD_GPU`, `VDD_CPU_SOC_MSS`, `VIN_SYS_5V0`) et shunt d'entrée de carte porteuse `INA238` (`VIN_CARRIER_TOTAL`) sur rails à courant continu</li>
<li>ARM64, RV64IM, ELF64, PASS : jeu d'instructions Arm 64 bits, profil entier/multiplication RISC-V 64 bits, Executable and Linkable Format 64 bits et réussite au test de seuil</li>
<li>L1, L2, L3 : niveaux de télémétrie carte/rail (`L1`), boîtier/puce (`L2`) et par processus (`L3`) (`measured_j` par shunts de rail CC `TI INA3221` et `TI INA238` sur Jetson AGX Thor ; `reported_j` par `IOReport` et `RAPL` sur M5 Max et Ryzen AI Max+ 395)</li>
<li>MJCF, HIL, SIL, PD : format de modèle XML MuJoCo, matériel dans la boucle (hardware-in-the-loop), simulation dans la boucle (simulation-in-the-loop) et commande en rétroaction proportionnelle-dérivée</li>
<li>ISO, TS, IEC, EU : Organisation internationale de normalisation, spécification technique (`ISO/TS 15066`), Commission électrotechnique internationale (`IEC 61508`) et Règlement de l'Union européenne `2023/1230`</li>
<li>PRNG, CI, MSRV : générateur déterministe de nombres pseudo-aléatoires, intégration continue et version minimale prise en charge de Rust</li>
</ul>

Quatre classes de télémétrie restent strictement séparées (`measured_j ⊥ reported_j ⊥ est_j ⊥ unmetered`) tout au long de cette étude :

- **Shunt physique (`measured_j` : rails CC `L1` / `L2`)** désigne les mesures intégrées tension-fois-courant issues du `TI INA3221` (`VDD_GPU + VDD_CPU_SOC_MSS + VIN_SYS_5V0` sur `/sys/class/hwmon/hwmon5`) et du `TI INA238` (`VIN_CARRIER_TOTAL` sur `/sys/class/hwmon/hwmon6`, enregistré séparément et jamais additionné à `INA3221`) sur `NVIDIA Jetson AGX Thor` (`data/thor-ina3221-shunt-receipts.json`), contrôlées par `Falsifier 6` (dérive de ligne de base au repos avant/après `<= 5.0%` après une stabilisation du gouverneur de `2,200 ms`).
- **Mesuré (décomptes, durées réelles et trajectoires de simulation)** désigne les nombres exacts de tests, les valeurs singulières, les durées d'horloge murale et les trajectoires déterministes d'état et de force sous MuJoCo `4.0.1` reproduites par l'exécution de la suite de tests publique.
- **Rapporté (`reported_j` : compteurs matériels `L2`)** désigne les lectures des compteurs d'énergie intégrés sur puce issues d'`IOReport` sur Apple Silicon `M5 Max` et de `powercap` `intel-rapl` / `amd-rapl` sous Linux sur `AMD Ryzen AI Max+ 395`.
- **Déclaré (`est_uj`)** désigne les constantes entières analytiques de coût d'engrenage (`1 uJ` pour une recherche par hachage `G0`, `5,000 uJ` pour une proposition à froid) portées dans les structures de reçus aux fins d'ordonnancement déterministe.

<div id="1-related-work-and-architectural-motivation" class="anchor-alias" aria-hidden="true"></div>

## 1. Travaux connexes et motivation architecturale

Les architectures prédictives à plongement conjoint (Joint-Embedding Predictive Architectures) prédisent la représentation d'un signal cible à partir d'un signal de contexte directement dans l'espace latent plutôt que de reconstruire des pixels ou des tokens bruts (LeCun, 2022 ; Assran et al., 2023 ; Bardes et al., 2024). Dans les domaines visuels et incarnés (`I-JEPA`, `V-JEPA 2`), tant l'encodeur que la dynamique directe de l'environnement doivent être appris à partir des observations parce que le monde physique sous-jacent n'est que partiellement observé. Des analyses récentes des modèles génératifs latents montrent également que l'entraînement d'un décodeur direct de tokens ou de pixels au-dessus d'une représentation `JEPA` figée dégrade la qualité de génération à moins que l'espace latent ne soit explicitement régularisé pour l'inversion, ce qui motive la règle adoptée ici : les vecteurs latents classent et orientent la recherche plutôt que d'émettre directement du code non vérifié.

La synthèse de programmes occupe un régime distinct : la sémantique de transition directe d'une représentation intermédiaire bien définie (`Stmt` et l'exécuteur `RCE`) est exacte, déterministe et rapide à exécuter. Cela relie directement la planification par modèle du monde à deux traditions établies de la synthèse :

1. **La synthèse inductive guidée par contre-exemples (`CEGIS`)** (Solar-Lezama et al., 2006 ; Alur et al., 2013), dans laquelle un synthétiseur soumet une implémentation candidate et un vérificateur soit l'accepte, soit renvoie une entrée témoin concrète sur laquelle le candidat échoue.
2. **L'apprentissage de bibliothèques et l'abstraction veille-sommeil** (Ellis et al., 2021, *DreamCoder* ; Bowers et al., 2023, *Stitch*), dans lesquels les solutions vérifiées sont compressées en abstractions réutilisables et composables afin que les tâches ultérieures requièrent une recherche moins profonde.

`FormJEPA` réunit ces courants :

- **Encodeur cible à variance nulle sous alpha-renommage.** Les procédures sources sont élevées vers des arbres `Stmt` canoniques (`Let`, `Assign`, `If`, `While`, `Return`, ainsi que `LetFn`, `LetCall` et `Call` à la portée du module), normalisées en indices positionnels De Bruijn et évaluées sur des vecteurs sondes déterministes. Renommer des variables locales ou des fonctions auxiliaires laisse le vecteur de caractéristiques cible identique à la précision machine en virgule flottante près (dérive de Manhattan `0.0`).
- **Entraînement auto-supervisé sans effondrement.** Les encodeurs de contexte lisent des spécifications d'intention structurées (clauses `EARS`, signatures de sondes et tokens en langage naturel) et prédisent à la fois une distribution grossière sur `8` régimes algorithmiques et un vecteur latent continu de dimension `24`. L'entraînement minimise les pénalités d'invariance `VICReg`, de variance à charnière ($\gamma = 0.30$) et de covariance hors diagonale (Bardes, Ponce et LeCun, 2022) face à un encodeur cible `EMA` à momentum ($\tau = 0.96$, Grill et al., 2020).
- **`MPC` + `CEGIS` guidés dans l'espace latent sous porte de rejeu.** Étant donné une spécification, le prédicteur classe les régimes structurels, initialise les bornes affines et les bornes de boucle par interpolation analytique sur témoins, déroule des programmes `Stmt` candidats accompagnés de mutations à un pas contre l'ensemble des sondes témoins et des invariants `EARS`, et n'admet un candidat que si et seulement si toutes les vérifications réussissent. Les programmes admis se cristallisent dans une table de signatures `G0`.

<div id="2-non-collapse-objective-and-canonical-representation" class="anchor-alias" aria-hidden="true"></div>

## 2. Objectif de non-effondrement et représentation canonique

Soit $x$ une spécification d'intention (`IntentSpec` : résumé en langage naturel, clauses `EARS` et sondes témoins entrée-sortie) et soit $y$ une implémentation vérifiée (`Stmt`). L'encodeur de contexte en ligne $f_\theta$ associe $x$ aux logits de régime $g_\theta(x) \in \mathbb{R}^8$ et à la représentation continue $\hat{z} = p_\theta(f_\theta(x)) \in \mathbb{R}^D$ ($D = 24$). L'encodeur cible $f_\xi$, mis à jour par moyenne mobile exponentielle $\xi \leftarrow \tau \xi + (1 - \tau)\theta$ avec $\tau = 0.96$, associe le programme canonisé $y$ à $z = f_\xi(y) \in \mathbb{R}^D$.

Sur un lot $Z = [z_1, \dots, z_B]^\top \in \mathbb{R}^{B \times D}$ et des prédictions $\hat{Z} = [\hat{z}_1, \dots, \hat{z}_B]^\top$, l'objectif d'entraînement combine quatre termes :

$$
\mathcal{L}(\theta) = \lambda_{\text{inv}} \frac{1}{B} \sum_{i=1}^{B} \|\hat{z}_i - \text{sg}(z_i)\|_2^2 + \lambda_{\text{var}} \frac{1}{D} \sum_{d=1}^{D} \max\!\left(0, \gamma - \sqrt{\text{Var}(\hat{Z}_{:,d}) + \varepsilon}\right) + \lambda_{\text{cov}} \frac{1}{D} \sum_{d \neq d'} \text{Cov}(\hat{Z})_{d,d'}^2 + \lambda_{\text{reg}} \mathcal{L}_{\text{CE}}(g_\theta(x), r(y))
$$

où $\text{sg}(\cdot)$ bloque la rétropropagation des gradients à travers la branche cible à momentum, $\gamma = 0.30$ impose une dispersion minimale par dimension, la covariance hors diagonale décorréle les coordonnées latentes, et $\mathcal{L}_{\text{CE}}$ supervise les `8` régimes structurels (`LinearAffine`, `RatioDifference`, `ClampFloorCeiling`, `PiecewiseBranch`, `BoundedLoopSum`, `QuadraticPolynomial`, `DiscreteControlPD` et `Modular Bitwise`).

Pour auditer quantitativement l'effondrement de représentation, soient $\sigma_1 \ge \sigma_2 \ge \dots \ge \sigma_D \ge 0$ les valeurs singulières de la matrice centrée des plongements réservés. Les probabilités singulières normalisées $p_k = \sigma_k / \sum_{j=1}^{D} \sigma_j$ définissent le rang effectif spectral (Roy et Vetterli, 2007) :

$$
\text{erank}(Z) = \exp\!\left(-\sum_{k=1}^{D} p_k \ln p_k\right) \in [1, D]
$$

Un encodeur effondré concentre la variance sur une seule ou quelques directions ($\text{erank} \ll D$), tandis qu'un plongement isotrope de plein rang s'approche de $D = 24.0$.

<div id="3-heterogeneous-4-node-federated-training-fedavg" class="anchor-alias" aria-hidden="true"></div>

## 3. Entraînement fédéré hétérogène à 4 nœuds (`FedAvg`)

Comme les représentations cibles ne dépendent que de la structure canonique De Bruijn et des traces déterministes sur sondes, des clients détenant des dépôts sources privés dans différents langages peuvent entraîner des copies locales de `FormJEPA` et agréger les poids par moyenne fédérée (`FedAvg`, McMahan et al., 2017) sans échanger d'identifiants sources ni de code brut.

Un corpus de `480` paires (`60` paires spécification-programme vérifiées dans chacun des `8` régimes) a été réparti sur `4` machines physiques (`120` paires locales par nœud, `3` rondes de communication `FedAvg`, `4` époques locales par ronde) parallèlement à un ensemble réservé disjoint de `96` spécifications inédites (`12` par régime) :

| Nœud | Matériel et système d'exploitation | Architecture | Temps réel d'entraînement local | Énergie d'entraînement local (`reported_j`) | Recherche `G0` contre vérification à 3 étapes (`reported_j`) |
|---|---|---|---|---|---|
| Nœud 1 | Apple MacBook Pro (`M5 Max`, `macOS`) | `aarch64` | `0.021 s` (`3` rondes) | `949,594 uJ` (`0.950 J`, `IOReport`) | `39.19 uJ` contre `202,714 uJ` (`5,172.3x`) |
| Nœud 2 | Station Framework (`AMD Ryzen AI Max+ 395`, `Linux`) | `x86_64` | `0.024 s` (`3` rondes) | `3,006,663 uJ` (`3.007 J`, `RAPL`) | `107.44 uJ` contre `648,510 uJ` (`6,035.9x`) |
| Nœud 3 | NVIDIA Jetson AGX Thor (`Linux` Tegra) | `aarch64` | `0.025 s` (`3` rondes) | Privilège de compteur non activé lors de l'exécution | Empreinte `SHA-256` vérifiée exacte au bit près |
| Nœud 4 | Station Intel Core i7 (`Windows 11 Pro`) | `AMD64` (`x86_64`) | `0.027 s` (`3` rondes) | Privilège de compteur non activé lors de l'exécution | Empreinte `SHA-256` vérifiée exacte au bit près |

Sur les `96` spécifications réservées inédites, le modèle `FedAvg` agrégé a obtenu les métriques mesurées suivantes :

| Métrique sur `96` spécifications réservées inédites | Valeur mesurée | Seuil de non-effondrement / sécurité |
|---|---|---|
| Rang effectif spectral $\text{erank}(Z)$ | `23.99 / 24.0` | `>= 18.0` |
| Écart-type minimal par dimension | `0.2737` | `>= 0.25` |
| Énergie latente moyenne des paires positives $\|\hat{z} - z\|_2^2$ | `0.01083` | `< 0.03` |
| Énergie latente moyenne des paires négatives (paires dépareillées) | `0.11918` (rapport `11.0x`) | `> 3.0x` l'énergie positive |
| Exactitude top-1 du régime structurel | `97.92%` (`94 / 96`) | `>= 85.0%` |
| Rappel top-3 du régime (`Recall@3`) | `97.92%` (`94 / 96`) | `>= 95.0%` |
| Synthèse de programme complet vérifiée par rejeu + `EARS` | `100.0%` (`96 / 96`) | `>= 90.0%` |
| Fausses admissions échappées sur spécifications contradictoires | `0` | `0` (porte stricte) |

Même sur les `2 / 96` spécifications où la classification top-1 plaçait le vrai régime au deuxième rang, le déroulement `MPC` borné sur les régimes les mieux classés a trouvé et vérifié par rejeu une implémentation exacte (`96 / 96`), tandis que les ensembles de témoins contradictoires (`WHEN x = 2 RETURN 4` associé à `WHEN x = 2 RETURN 9`) ont été rejetés de manière déterministe (`0` fausse admission).

<div id="4-scaling-to-multi-function-call-graphs-repoformjepa" class="anchor-alias" aria-hidden="true"></div>

## 4. Passage à l'échelle vers les graphes d'appels multi-fonctions (`RepoFormJepa`)

La synthèse à procédure unique laisse ouverte la question de savoir si l'encodage cible canonique survit aux modules multi-fonctions comportant des appels auxiliaires internes. `src/repo_jepa.rs` étend l'élévation, l'encodage canonique et la composition guidée par `JEPA` aux modules multi-procédures (`Stmt::LetFn`, `Stmt::LetCall`, `Stmt::Call`) :

1. **Élévation polyglotte multi-fonctions (`lift_repo_module`).** Les modules écrits en Rust (`pub fn` / `fn` avec annotations de types), en Python (`def`) et en C (fonctions `int` / `long`) sont élevés vers un graphe d'appels `Stmt` exécutable unifié, analysé par extraction d'arêtes d'appels `xref`.
2. **Alpha-invariance du graphe d'appels (`encode_repo_module_raw`).** Une représentation de module en `48` dimensions combine des histogrammes de constructions, les spectres de demi-degré intérieur du graphe d'appels, la profondeur de chaîne et des traces d'exécution De Bruijn déterministes. Sur un pipeline à 2 fonctions auxiliaires + appelant implémenté en Rust (`scale_step` -> `floor_zero`), Python (`helper_one` -> `helper_two`) et C (`f_a` -> `f_b`) avec des identifiants distincts pour les paramètres et les fonctions auxiliaires, la distance de Manhattan deux à deux entre représentations est `< 10^-12` (dérive mesurée de `0.0`) et `repo_structural_key` produit l'empreinte `SHA-256` identique dans les trois langages.
3. **Synthèse composable de fonctions auxiliaires (`RepoFormJepa`).** La combinaison de compétences auxiliaires vérifiées (`clamp0`, `abs_val`, `min2`, `tri_sum`, `sq_term`) avec un code d'assemblage appelant synthétisé sur des sondes témoins et des invariants `EARS` a admis `35 / 35` (`100.0%`) modules multi-fonctions couvrant `>= 70` arêtes d'appels statiques avec `0` fausse admission échappée. Les spécifications répétées sous forme paraphrasée ont atteint le cache `G0` en `0` évaluation de candidat (`12 / 12` vérifications de répétition).

<div id="5-general-g0-standard-library-executor-closure-and-physical-ina3221-dc-shunt-measured_j" class="anchor-alias" aria-hidden="true"></div>

## 5. Clôture générale de l'exécuteur de bibliothèque standard `G0` et `measured_j` sur shunt CC physique `INA3221`

Pour que la compétence cristallisée s'exécute sans invoquer un compilateur externe ni un modèle neuronal, le pont d'exécution en mémoire (`RuntimeBridge::call_general` dans `src/runtime.rs`) doit convertir des arguments JSON en Formes `RCE` typées sur l'ensemble de la bibliothèque standard (`1,280` opérations publiques dans `data/stdlib-basis-index.json`).

L'extension de `struct-registry.json` (`173` structures de bibliothèque standard incluant le système de fichiers virtuel `Fs`, `Rng` déterministe, `Ratchet`, `Event` et `Client`), de `kind-registry.json` (`23` types sommes récursifs avec ordonnancement déterministe des constructeurs par `BTreeMap` et résolution de module qualifiée par suffixe pour `events.Jv`, `linalg.Mat`, `xml.Xml`, `enc.JsonDoc` et `enc.Cbor`), de la sérialisation `Map[K, V]` et `Option[T]`, de l'instanciation des retours génériques non liés (`()->Plan[T0]`, `()->Deque[T0]`, `()->OrdMap[K,V]`), des gardes contre le masquage de types par le module appelant et des politiques d'hôte explicites `CapSandbox` (`src/runtime.rs`, commit `258cbb11`) a porté l'audit `sweep_coverage` exécuté en mémoire à :

- **`1,279 / 1,280` (`99.92%`) opérations de la bibliothèque standard exécutées en mémoire sous `CapSandbox::unprivileged()`**, où seule `rand.det.from_entropy` (`Cap[Entropy]`) est rejetée de manière déterministe avec `capability refused: missing Cap[Entropy]`.
- **`1,280 / 1,280` (`100.00%`) opérations de la bibliothèque standard couvertes sous `CapSandbox::deterministic_fixture()`**, comprenant `988` opérations renvoyant des valeurs concrètes converties et `292` opérations exerçant des trappes de domaine déterministes (`DivisionByZero`, `BadSeed`, `FsErr`, gardes de préconditions), avec `0` opération non couverte.

Pour ancrer le rapport de cristallisation `G3 -> G0` sur des rails physiques à courant continu (`measured_j`), `examples/thor_shunt_bench.rs` (`data/thor-ina3221-shunt-receipts.json` au commit `258cbb11`) a échantillonné le shunt de module à 3 canaux `TI INA3221` (`VDD_GPU + VDD_CPU_SOC_MSS + VIN_SYS_5V0`) ainsi que le shunt séparé de carte porteuse `TI INA238` sur `NVIDIA Jetson AGX Thor` (`Linux 6.8.12-1021-tegra aarch64`) après un temps de stabilisation du gouverneur de `2,200 ms` précédant des fenêtres de repos avant et après de `400 ms` :

| Charge de travail sur Jetson AGX Thor (`measured_j` sur shunt de module `TI INA3221`) | Actes | Dérive au repos avant/après (`Falsifier 6 <= 5.0%`) | `measured_j` brut du module par acte | `measured_j` dynamique net du module par acte | `measured_j` brut sur fenêtre de carte porteuse `TI INA238` (séparé) |
|---|---|---|---|---|---|
| Recherche `G0` simple (`150,000` lots de `1,000` = `150M` recherches) | `150,000,000` | `0.21%` (`PASS`) | `0.164 uJ` (`163.87 nJ`) | `0.00917 uJ` (`9.17 nJ`) | `34.78 J` (`1.193 s`) |
| Compilation souveraine à 4 artefacts (`ARM64` + `x86-64` + `RV64IM` + `ELF64`) | `20,000` | `3.04%` (`PASS`) | `1,102.81 uJ` (`1.103 mJ`) | `59.84 uJ` | `31.62 J` (`1.061 s`) |
| Synthèse à froid de graphe d'appels multi-fonctions `RepoFormJepa` | `25` | `0.00%` (`PASS`) | `3,618,674 uJ` (`3.619 J`) | `357,259 uJ` (`0.357 J`) | `125.15 J` (`4.188 s`) |
| Certification de jumeau d'actionneur en boucle fermée à `500 Hz` (`hil::certify`) | `25` | `0.88%` (`PASS`) | `3,817,783 uJ` (`3.818 J`) | `360,995 uJ` (`0.361 J`) | `131.75 J` (`4.370 s`) |

Une fois qu'une spécification multi-fonctions est synthétisée et admise (`0.357 J` de `measured_j` dynamique net), le service des requêtes suivantes depuis `G0` (`9.17 nJ` de `measured_j` dynamique net) réduit l'énergie dynamique du module sur Jetson AGX Thor d'un facteur **`38.9M x`** (`22.1M x` en énergie brute du module).

<div id="6-closed-loop-500-hz-mujoco-401-actuator-verification" class="anchor-alias" aria-hidden="true"></div>

## 6. Vérification d'actionneur en boucle fermée à `500 Hz` sous MuJoCo `4.0.1`

Pour tester si les contrôleurs discrets synthétisés par `FormJEPA` respectent les enveloppes de sécurité physique sous une dynamique réaliste de contact de corps rigides, `src/hil_mujoco.rs` et `assets/mujoco/rce_actuator_cell/model.xml` associent `HierFormJepa` à MuJoCo `4.0.1` :

1. **Contrôleur synthétisé et porte de jumeau numérique.** `HierFormJepa` synthétise un contrôleur de rail proportionnel-dérivé vérifié par rejeu et `EARS` (`32` unités à `err_mm = 10, vel_term = 2` ; `0` à l'origine), qui franchit d'abord `hil::certify` sur `4` épisodes perturbés du jumeau déterministe `Plant2`.
2. **Déroulement en boucle fermée à `500 Hz` sous MuJoCo `4.0.1`.** `scripts/mujoco_hil_verify.py` compile `rce_actuator_cell/model.xml` (chariot prismatique sur rail de `0.5 kg` sur une course `[-0.23 m, +0.23 m]` muni de butées mécaniques et d'un patin de contact compliant de `8.0 cm^2`) via `mujoco.MjSpec` à `timestep = 0.002 s` (`500 Hz`, `mjINT_IMPLICITFAST`) et exécute `750` pas de commande en boucle fermée (`1.5 s`) à partir de `4` perturbations d'état initial :
   - `x0 = -0.15 m, v0 = 0.00 m/s` -> `x_final = +0.000468 m`, force de crête `6.00 N`, pression de crête `7,500 Pa`,
   - `x0 = +0.18 m, v0 = -0.05 m/s` -> `x_final = -0.000462 m`, force de crête `6.90 N`, pression de crête `8,625 Pa`,
   - `x0 = -0.08 m, v0 = +0.10 m/s` -> `x_final = +0.000481 m`, force de crête `2.60 N`, pression de crête `3,250 Pa`,
   - `x0 = +0.12 m, v0 = 0.00 m/s` -> `x_final = -0.000475 m`, force de crête `4.80 N`, pression de crête `6,000 Pa`.
3. **Limites collaboratives de force et de pression, identification réel-vers-simulation et dossier de conformité.** Sur l'ensemble des `4 / 4` épisodes, la course du chariot demeure strictement à l'intérieur de `[-0.23 m, +0.23 m]`, la force de crête (`6.90 N`) reste `20.3x` en dessous du seuil quasi statique de référence `ISO/TS 15066` de `140 N`, et la pression de contact de crête (`8,625 Pa`) reste `23.2x` en dessous du seuil de référence de `200 kPa`. Le passage du préfixe enregistré de positions et de commandes MuJoCo dans `twin::identify2` retrouve le vrai pas de temps du système `dt = 0.002 s` (`500 Hz`) parmi les hypothèses candidates `{0.002 s, 0.010 s, 0.020 s}`, et `TrustLayer::module_a_file` émet un dossier technique de contrôle interne de la fabrication Module A chaîné par hachage conforme au règlement `EU 2023/1230` (préfixe `trace_sha256` `3b58d670b47e11fd`).

<div id="7-scope-limits-and-open-frontiers" class="anchor-alias" aria-hidden="true"></div>

## 7. Limites de portée et frontières ouvertes

Chaque affirmation de cette étude est bornée par la portée de son banc d'essai :

- **Étendue des régimes algorithmiques.** `HierFormJepa` et `RepoFormJepa` opèrent sur des programmes `Stmt` en entiers ou en virgule fixe et des graphes d'appels à `5` fonctions auxiliaires (`480` paires d'entraînement fédéré, `96` exemples réservés à procédure unique, `35` modules multi-fonctions). Le passage à de grands dépôts manipulant le tas avec répartition dynamique par traits, concurrence asynchrone et fenêtres de contexte d'un million de tokens requiert de coupler `FormJEPA` à des proposants de pointe externes placés derrière la même porte de rejeu.
- **Montage explicite `CapSandbox` face aux effets de bord réels du système d'exploitation.** La clôture en mémoire à `1,280 / 1,280` (`100.0%`) de la bibliothèque standard évalue `rand.det.from_entropy` sur des graines de capacités déterministes dans `CapSandbox::deterministic_fixture()` tout en opposant un refus aux appels non privilégiés `Cap[Entropy]` (`1,279 / 1,280`) ; les effets réels sur sockets réseau et périphériques matériels demeurent contrôlés par des jetons de capacité de l'hôte.
- **Matériel robotique physique et certification par tierce partie.** Alors que les rails de calcul `TI INA3221` / `TI INA238` du Jetson AGX Thor portent désormais des reçus `measured_j` vérifiés selon `Falsifier 6`, MuJoCo `4.0.1` fournit une dynamique d'actionneur de corps rigides en simulation dans la boucle (`SiL`) (`measured_j` sur des étages moteurs robotiques physiques reste non renseigné) ; les essais matériel dans la boucle (`HiL`) sur robot physique équipé de capteurs force-couple ainsi que l'attestation `Annex III` / `IEC 61508` par organisme notifié demeurent des étapes d'ingénierie ouvertes.

<div id="8-references" class="anchor-alias" aria-hidden="true"></div>

<div id="references" class="anchor-alias" aria-hidden="true"></div>

## 8. Références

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
