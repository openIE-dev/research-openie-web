---
title: "Mémoires à un seul niveau post-POSIX et noyaux à capacités confinées : briser la taxe de désérialisation des flux d'octets et les boucles d'agents à autorité ambiante"
deck: "Diagnostiquer pourquoi les systèmes d'exploitation historiques fondés sur les flux d'octets et les surcouches d'agents à shell ambiant gaspillent plusieurs ordres de grandeur en latence de désérialisation et en énergie du silicium, puis unifier les capacités de micronoyaux formellement vérifiés, les mémoires à un seul niveau sans copie, les arènes atomiques aux pannes et les réserves prospectives en microjoules au sein d'une base informatique de confiance de moins de 50 000 lignes."
lang: "fr"
source: "post-posix-single-level-store"
complete: true
---

<div id="post-posix-single-level-stores-and-contained-capability-kernels-breaking-the-byte-stream-deserialization-tax-and-ambient-authority-agent-loops" class="anchor-alias" aria-hidden="true"></div>

*Révision e1f71e37, 1er décembre 2026. Systèmes associés : [JouleOS](/products/jouleos/) · [Liquid Silicon](/liquid-silicon/). Données et code : [research.openie.dev/data/](/data/).*

> **Corrigé le 8 décembre 2026.** Une valeur d'énergie que cet article donne pour `Apple M3 Ultra` est l'estimation, par le système d'exploitation, de l'énergie de l'unité centrale de traitement (CPU) d'un seul processus, et ne couvre rien d'autre. Les valeurs qui ne tiennent pas à ce titre sont marquées comme retirées.

<div id="abstract" class="anchor-alias" aria-hidden="true"></div>

## Résumé

Les systèmes d'exploitation livrés en 2026 se divisent en deux catégories structurellement compromises. Les systèmes établis *Past-Past* (`Linux`, Windows New Technology (`NT`), le noyau hybride de macOS (`XNU`) et `Android`, enracinés dans les hypothèses de téléscripteurs et de disques magnétiques rotatifs des années `1970-2015`) forcent l'état structuré et les poids neuronaux à transiter par des systèmes de fichiers virtuels (`VFS`) en flux d'octets Portable Operating System Interface (`POSIX`), confèrent à tout processus lancé sous un identifiant utilisateur (`UID`) une autorité ambiante sur les identifiants secrets et les sockets, incorporent `30M-60M` de lignes de `C`/`C++` privilégié au sein de leur base informatique de confiance (`TCB`), et traitent l'énergie physique comme un détail non comptabilisé après coup. Les surcouches d'exploitation pour intelligence artificielle (`AI`) *Past-Present* (`2023-2026`) laissent intacte cette fondation noyau des années 1970 tout en y ajoutant de nouveaux périls : des distributions pour développeurs dotées de modes d'agents shell non confinés remettent à des modèles infonuagiques stochastiques l'autorité `POSIX` ambiante, des ordonnanceurs d'appels système pilotés en espace utilisateur par de grands modèles de langue (`LLM`) abolissent la distinction entre proposition stochastique et exécution déterministe (`Proposer == Disposer`), et des surcouches d'interface graphique (`GUI`) dans le nuage brûlent des wattheures de centre de données à cliquer sur d'anciens boutons avec des taux d'erreur composés sur plusieurs étapes.

Cet article audite trois décennies de recherche sur les systèmes d'exploitation conçus sur table rase (`seL4`, `CertiKOS`, `Hubris`, `Asterinas`, `HarmonyOS Next`, `Fuchsia`, `Twizzler`, `Singularity`, `Barrelfish` et `Cinder` de Stanford), documente sans détour l'échec d'ingénierie de notre propre expérience initiale de noyau monolithique `Jamba-3B` en Ring 0 (`ai-os`, où l'intégration d'un modèle de `1.8` gigaoctet en Ring 0 a provoqué une explosion du tas noyau de `1` à `14` mégaoctets et un théâtre de sécurité par filtrage de chaînes), et présente la synthèse **Quad-Stack** à quatre couches (`seL4 Microkit 2.1.0` + `JouleOS` + `waiOS` + `JouleDB`). Sur du silicium physique Advanced Micro Devices (`AMD`) `Zen 5` sous Linux Running Average Power Limit (`RAPL`), `Apple M3 Ultra` sous `XNU` Activity Monitor Unit (`AMU`), et `NVIDIA` (architecture `Blackwell`) `Jetson Thor` sous un moniteur de shunt de rail Texas Instruments (`TI`) (`INA238`) mesurant la puissance en courant continu (`DC`), la liaison directe sur place d'étendues de `41,824 B` sans copie version 1 (`ZC1`) de la mémoire à un seul niveau (`SLS`) du Hardware-Invariant Operating Substrate (`WAIOS`) abaisse la latence de chargement à froid d'un opérateur de `85.34-111.73 µs` à **`2.92-5.07 ns` (accélération de `22,029×-31,532×`, `0` octet sur le tas)**, tandis que le remplacement de l'ordonnancement `LLM` à chaque énoncé par une cascade confinée par capacités `PreClassifier -> Tier-A` à instruction unique et données multiples (`SIMD`) par table de correspondance sur 4 bits (`LUT4`) `-> Tier-B` gouvernée par `CinderReserveBank` réduit la latence de **`13.15×-15.69×`**, abaisse le `measured_j` physique `TI INA238` sur `Jetson Thor` de **`17.09×` (`9.466 J -> 0.554 J`)**, et ajoute **`+0` ligne de code** au noyau Ring-0 `JouleOS` de `28,001` lignes (plafond de `TCB` `< 50,000` lignes).

**En termes simples**

1. Les ordinateurs modernes font encore comme si chaque élément de connaissance structurée ou de mémoire neuronale était un fichier d'octets sur bande perforée des années 1970 : pour utiliser un minuscule opérateur de `42` kilooctets, le système d'exploitation lit des octets sur un disque virtuel, les copie en mémoire utilisateur et les dépaquette sur un tas, prenant `85` à `112` microsecondes au lieu de `3` à `5` nanosecondes (`22,000×-31,500×` plus lent).
2. Les récents "systèmes d'exploitation `AI`" laissent soit des modèles infonuagiques agir sans bride dans le terminal de l'utilisateur avec un accès complet aux clés privées et à la batterie, soit réveillent un réseau neuronal géant pour ordonnancer la moindre action (`Proposer == Disposer`), gaspillant `9×` à `17×` plus d'énergie physique sur la puce.
3. En séparant un minuscule micronoyau à capacités vérifié (`seL4` + `JouleOS`, moins de `50,000` lignes) d'une mémoire à un seul niveau sans copie (`WAIOS-SLS-ZC1`), d'arènes persistantes atomiques aux pannes (`JOUARENA`) et de comptes bancaires stricts en microjoules (`CinderReserveBank`), un agent exécute une inférence sans virgule flottante en `20-29 µs` à l'intérieur d'un domaine de protection isolé matériellement en lecture seule, et s'arrête de façon déterministe à l'instant même où son budget d'énergie ou son allocation de capacité est épuisé.

<div id="terms-and-evidence-labels" class="anchor-alias" aria-hidden="true"></div>

## Termes et étiquettes de preuve

<ul id="terms">
<li>POSIX, VFS, UID, TCB, OS, IPC, ABI, API, GUI, HMI, UX, QML, CLI, BPE, ASCII, UTF, JSON, GGUF, FP6 : Portable Operating System Interface, système de fichiers virtuel, identifiant utilisateur, base informatique de confiance (ou bloc de contrôle de fil d'exécution lors du retypage de capacités `seL4`), système d'exploitation, communication inter-processus, interface binaire d'application, interface de programmation d'application, interface graphique utilisateur, interface homme-machine, expérience utilisateur, Qt Modeling Language, interface en ligne de commande, encodage par paires d'octets (byte-pair encoding), American Standard Code for Information Interchange, Unicode Transformation Format (`UTF-8`), JavaScript Object Notation, GPT-Generated Unified Format et cible mobile Fairphone 6 (`FP6`)</li>
<li>CPU, GPU, NPU, MCU, ISA, SIMD, FPU, AVX, NEON, RVV, DMA, IOMMU, ACPI, EAS, DMAR, DRHD, BDF, PASID : unité centrale de traitement, processeur graphique, unité de traitement neuronal, microcontrôleur, architecture de jeu d'instructions, instruction unique et données multiples, unité en virgule flottante, Advanced Vector Extensions (`AVX-512`), Arm Advanced SIMD (`NEON`), extension vectorielle RISC-V, accès direct à la mémoire, unité de gestion mémoire d'entrée-sortie, Advanced Configuration and Power Interface, Energy Aware Scheduling, table DMA Remapping, DMA Remapping Hardware Unit Definition, identifiant PCI bus-périphérique-fonction et Process Address Space Identifier</li>
<li>AI, LLM, AIOS, AAIOS, KV, OOM, LoC, LOC, OSTD, SIP, CRDT, CALM, RO, OOB, PIN : intelligence artificielle, grand modèle de langue, LLM Agent Operating System (Mei et al.), Autonomous AI Operating System, cache d'attention clé-valeur, défaut de mémoire épuisée (out-of-memory), lignes de code, Operating System Standard Library (`Framekernel` Asterinas), Software-Isolated Process (`Singularity`), type de données répliqué sans conflit, Consistency As Logical Monotonicity, permission en lecture seule, accès mémoire hors bornes et Policy Invariant Number (`PIN 1..6`, imposant `Proposer != Disposer`)</li>
<li>SLS, WAIOS, ZC1, WSLSZC01, JOUARENA, JSYN, LUT, LUT4, BPW, HV, Q24 : mémoire à un seul niveau (Single-Level Store), Hardware-Invariant Operating Substrate (`waiOS`), format d'étendue sans copie v1 (`WAIOS-SLS-ZC1`, en-tête binaire `WSLSZC01`), arène de capacités persistante atomique aux pannes, conteneur Weight Synapse de `JouleDB` (`JSYN-v1`), table de correspondance (`SIMD-LUT4`), bits par poids, hypervecteur (`BinaryHV`) et anneau signé en virgule fixe 40.24</li>
<li>PD, CDT, CNode, TCB, NVM, NIC, CI, SOSP, OSDI, ASPLOS, ATC, YOLO : domaine de protection, arbre de dérivation de capacités (Capability Derivation Tree), table de nœuds de capacités, bloc de contrôle de fil d'exécution (dans les objets noyau `seL4`), mémoire non volatile, contrôleur d'interface réseau, intégration continue, Symposium on Operating Systems Principles, Operating Systems Design and Implementation, Architectural Support for Programming Languages and Operating Systems, Annual Technical Conference et exécution d'agent non confinée à autorité ambiante (mode shell "You Only Look Once")</li>
<li>SMMU, VT : Arm System Memory Management Unit (`SMMUv3`) et Virtualization Technology for Directed I/O (`VT-d`)</li>
<li>BLAKE3, SHA, XNU, AMU, RAPL, TI, INA238, DC, RAM, VRAM, DRAM, SRAM, NVMe, SLS-F1 : hachage cryptographique 256 bits `BLAKE3`, Secure Hash Algorithm (`SHA-256`), noyau hybride de macOS (`XNU`), compteurs d'énergie Apple Activity Monitor Unit, compteurs d'énergie intégrés Running Average Power Limit, Texas Instruments (moniteur numérique de puissance de précision `INA238`), courant continu, mémoire vive, mémoire vive vidéo, mémoire vive dynamique, mémoire vive statique, Non-Volatile Memory Express et préfixe des réfutateurs de l'étude Single-Level-Store (`SLS-F1` à `SLS-F6`)</li>
<li>AMD, NVIDIA, AGX, ARM64, IBM, AS, NT, NEXT, PDP, USER, SAP, VM, WRITE, FP16, BF16, KB, MB, GB : Advanced Micro Devices, calcul accéléré NVIDIA, famille de modules Jetson `AGX`, architecture Arm 64 bits, International Business Machines (`IBM AS/400` / `IBM i`), Windows `NT`, `HarmonyOS NEXT`, Digital Equipment Corporation `PDP-11`, variable d'environnement du compte POSIX `$USER`, progiciel de gestion intégré (`SAP`), machine virtuelle de niveau 2 (Stage-2), opération d'écriture `DMA` (`DMA_WRITE`), virgule flottante 16 bits, Brain Floating Point 16, kilooctet, mégaoctet et gigaoctet</li>
</ul>

Chaque affirmation quantitative de cette étude porte une étiquette explicite d'épistémologie de source, et chaque mesure énergétique appartient à l'une de quatre classes orthogonales de télémétrie (`measured_j ⊥ reported_j ⊥ est_j ⊥ unmetered`) qui ne sont jamais additionnées d'une classe à l'autre :

| Étiquette | Portée épistémique |
|---|---|
| **Projection** | Un scénario prospectif conditionné par des hypothèses explicites de charge de travail ou de déploiement |
| **Company-reported** | Une spécification produit, un nombre de lignes ou une métrique de performance déclarés par un fournisseur ou auteur de distribution sans audit indépendant |
| **Filed** | Une publication réglementaire officielle dans un dépôt légal ou d'audit gouvernemental public |
| **Literature / Reported** | Un système d'exploitation de recherche évalué par les pairs ou une mesure de banc d'essai rapportée par des auteurs externes (`SOSP`, `OSDI`, `ASPLOS`, `EuroSys`, `arXiv`) |
| **Measured** | Un décompte déterministe, une trace de latence ou un relevé matériel d'énergie provenant de dépôts reproductibles d'Open Interface Engineering (`waiOS`, `JouleOS`, `JouleDB` ; `Signed Provenance · Self-Checked`), en séparant strictement `measured_j` (shunt CC externe `TI INA238` sur NVIDIA Jetson AGX Thor), `reported_j` (`Linux RAPL` sur AMD Zen 5 et `XNU AMU` sur Apple M3 Ultra), `est_j` (modèles analytiques de coût unitaire) et `unmetered` (nombres de lignes, nombres d'objets `CapDL` et vérifications de convergence `CALM` avec `board_metered: false`) |

---

<div id="1-structural-diagnosis-of-past-past-and-past-present-operating-systems" class="anchor-alias" aria-hidden="true"></div>

## 1. Diagnostic structurel des systèmes d'exploitation "Past-Past" et "Past-Present"

<div id="11-five-silicon-strangling-abstractions-of-past-past-operating-systems-19702015" class="anchor-alias" aria-hidden="true"></div>

### 1.1 Cinq abstractions qui étranglent le silicium dans les systèmes d'exploitation "Past-Past" (`1970-2015`)

Les grands systèmes d'exploitation généralistes (`Linux`, `Windows NT`, `macOS/XNU` et `Android`) héritent de cinq abstractions fondatrices conçues pour les téléscripteurs `PDP-11`, les processeurs scalaires monocœurs et les disques magnétiques à temps d'accès en millisecondes :

1. **Tout-est-un-fichier-en-flux-d'octets (taxe de désérialisation `VFS`).** Les tenseurs structurés, les schémas de capacités et les graphes d'opérateurs ne peuvent pas vivre nativement sous forme d'objets mémoire persistants typés ; ils doivent être aplatis en fichiers d'octets (`JSON`, `Protobuf`, `GGUF`), copiés à travers `NVMe -> Kernel Page Cache -> User Buffer` et analysés vers des tas `malloc`. Comme le quantifient les Sections 1 à 4, désérialiser un unique opérateur neuronal de `41,824 B` (`256 × 1024` `Block64`) coûte `85.34-111.73 µs` sur des hôtes modernes `Zen 5`, `M3 Ultra` et `Jetson Thor`, contre **`2.92-5.07 ns`** dans une mémoire à un seul niveau projetée par capacités, soit une **taxe de liaison à froid de `22,029×-31,532×`** (`Measured`).
2. **Autorité ambiante (`UID == Root-of-User-World`).** Sous le contrôle d'accès discrétionnaire `POSIX` standard, tout script enfant, crochet d'installation de paquet ou agent de programmation lancé sous `$USER` hérite d'une autorité ambiante lui permettant de lire les clés `~/.ssh`, les jetons d'API infonuagiques, les bases de sessions de navigateur et les sockets réseau sortants [1].
3. **Inflation monolithique privilégiée (`30M-60M` de lignes de `TCB` `C`/`C++`).** Les pilotes de périphériques, systèmes de fichiers, piles réseau et multiplexeurs `ioctl` s'exécutent en Ring 0 aux côtés d'environnements d'exécution d'accélérateurs propriétaires de plusieurs gigaoctets en espace utilisateur, plaçant la vérification formelle de bout en bout hors de portée.
4. **Cécité thermodynamique.** La consommation physique d'énergie est dissimulée derrière des états d'alimentation `ACPI` grossiers ou un placement heuristique de tâches `EAS`, au lieu d'être comptabilisée, subdivisée, conservée et signée cryptographiquement en microjoules entiers.
5. **Dérive numérique inter-fournisseurs.** Les réductions en virgule flottante ordonnancées sur des fils non épinglés divergent silencieusement entre hôtes `AVX-512`, `NEON` et `RVV`, brisant le rejeu déterministe des machines à états et les reçus de calcul vérifiables ([`/papers/numeric-regime-reconciliation/`](/papers/numeric-regime-reconciliation/)).

<div id="12-three-traps-of-past-present-agent-operating-wrappers-20232026" class="anchor-alias" aria-hidden="true"></div>

### 1.2 Trois pièges des surcouches d'exploitation pour agents "Past-Present" (`2023-2026`)

Les environnements d'exploitation récents dits "AI-first" tentent de moderniser les flux de travail des développeurs ou des entreprises tout en laissant intacte la fondation `POSIX`, engendrant trois modes de défaillance distincts :

- **Piège A · Surcouches opiniâtres à shell ambiant (lignée `Omarchy v4 "Quattro"`).** Des distributions Linux soignées pour développeurs telles qu'`Omarchy` (`Arch Linux + Hyprland + Quickshell + Limine/Snapper` [2]) éliminent à juste titre la lourdeur de configuration des bureaux, unifient les greffons graphiques dans un seul processus IPC `QML` et offrent des retours arrière par instantanés `Btrfs`. Toutefois, sous le gestionnaire de fenêtres en mosaïque demeurent inchangés le noyau monolithique `Linux` de `40M+` lignes, `systemd` et les systèmes de fichiers `POSIX` ; et son mode d'agent autonome emblématique ("mode `YOLO`") accorde à des `LLM` infonuagiques stochastiques une autorité shell ambiante non confinée (`Proposer == Ambient POSIX Shell`), exposant les secrets de l'utilisateur, les sockets Docker et une puissance hôte non bornée à la moindre injection de prompt ou boucle de réessai incontrôlée.
- **Piège B · Le LLM comme ordonnanceur du noyau (lignée `Rutgers AIOS` / `AAIOS`).** Des couches d'exploitation d'agents en espace utilisateur telles qu'`AIOS` (Mei et al. [3]) mettent en file d'attente des "appels système LLM" (instantanés de contexte, gestionnaires de mémoire, répartition d'outils) en Python/Redis au-dessus de `Linux`. Faire d'un générateur stochastique en virgule flottante de `7B-70B` paramètres, vulnérable à l'injection de prompt, le répartiteur central du système revient à confondre proposant et décideur (**`Proposer == Disposer`**) : la préemption de caches `KV` de plusieurs gigaoctets sature la bande passante mémoire, tandis que le réveil d'une boucle autorégressive de `24+` pas sur des intentions de routine dépense **`8.90×-17.09×` plus de joules sur le silicium** et impose une **latence `13.15×-15.69×` supérieure** à celle d'une cascade de capacités donnant la priorité au déterminisme (`Measured`, évaluée en détail ci-dessous).
- **Piège C · Surcouches infonuagiques cliquant des pixels de bureau (agents `GUI` de classe `Warmwind`).** La diffusion de bureaux `Linux` dans le nuage où des modèles vision-langage cliquent sur d'anciens boutons `SAP` ou de navigateur compose exponentiellement l'erreur par action : même avec une exactitude de `95%` par clic individuel, une procédure de `10` étapes tombe à $0.95^{10} \approx 59.87\%$ d'achèvement (`Projection` sous étapes de Bernoulli indépendantes) tout en brûlant des wattheures `GPU` en centre de données pour simuler des mouvements humains de souris au-dessus d'applications `POSIX`.

<div id="13-four-structural-hypotheses-h1-to-h4" class="anchor-alias" aria-hidden="true"></div>

### 1.3 Quatre hypothèses structurelles (`H1` à `H4`)

Nous formulons et mettons à l'épreuve quatre hypothèses par ordre croissant :

- **`H1` (hypothèse de liaison sans copie en mémoire à un seul niveau) :** remplacer la désérialisation de flux d'octets `POSIX` par des étendues de capacité `WAIOS-SLS-ZC1` scellées par `BLAKE3` et alignées sur `32` octets via `joule.shape` élimine `100%` des allocations de poids sur le tas (`0 B`) et accélère la liaison à froid d'opérateurs de `> 20,000×` sur les hôtes `x86_64` et `ARM64`.
- **`H2` (hypothèse de cascade confinée et de coupure prospective `Cinder`) :** imposer `Proposer != Disposer` (`PIN 1..6`) au moyen d'une cascade déterministe à `0 pJ` `PreClassifier -> Tier-A SIMD-LUT4 -> Tier-B` logée dans des sous-réserves prospectives en microjoules `CinderReserveBank` réduit l'énergie d'un flux d'intentions de `> 8×-17×` par rapport à un ordonnancement `LLM` `AIOS` par appel, tout en stoppant les boucles d'agents incontrôlées aux frontières exactes de pas (`I1`/`I9` conservés).
- **`H3` (hypothèse de confinement neuronal dans un domaine de protection `seL4` inférieur à `1 MiB`) :** puisque les opérateurs `SIMD-LUT4` à `0.461 BPW` écrits en `#![no_std]` `#![forbid(unsafe_code)]` s'exécutent en mémoire entière fixe sans `std` ni `malloc`, un véritable routage neuronal `256 × 1024` tient dans un domaine de protection `seL4 Microkit 2.1.0` de `1 MiB` muni de gardes `DMA` en lecture seule par `IOMMU`, d'`IPC` authentifiés par badge et d'une récupération `CDT` effacée à `100%` à zéro, en ajoutant `+0` ligne au noyau Ring-0.
- **`H4` (hypothèse d'arène `JOUARENA` atomique aux pannes et de convergence de flotte `CALM`) :** exécuter l'inférence sans copie directement sur des tranches transactionnelles `JOUARENA` (`I14`) survit aux retours arrière sur coupure d'alimentation en cours de validation avec `0` bit de dérive `Q24`, tandis que la réplication d'état par demi-treillis supérieur `CALM` fait converger `100%` des permutations chaotiques de commérage multi-hôtes sans verrous globaux tout en rejetant les déclarations énergétiques non étalonnées (`I17`).

![Diagramme architectural et de banc d'essai en deux panneaux. Panneau gauche : pipeline historique de désérialisation à froid POSIX VFS (NVMe vers cache de pages noyau vers tampon utilisateur vers analyse sur le tas prenant 85,34 à 111,73 microsecondes) comparé à la liaison de capacité en mémoire à un seul niveau WAIOS-SLS-ZC1 (2,92 à 5,07 nanosecondes, 22 029x à 31 532x plus rapide, 0 octet sur le tas). Panneau droit : latences mesurées de liaison à froid et d'inférence SIMD-LUT4 de bout en bout sur AMD Zen 5, Apple M3 Ultra et NVIDIA Jetson Thor scellant l'empreinte BLAKE3 identique b46ddf6f...4cef98.](/figures/post-posix-single-level-store/posix-deserialization-tax.svg)

*Figure 1. À gauche : élimination du pipeline de désérialisation en flux d'octets `POSIX` `VFS` grâce à la liaison de capacités sans copie `WAIOS-SLS-ZC1`. À droite : accélérations mesurées de liaison à froid (`22,029×-31,532×`) et de chargement à froid suivi d'inférence (`4.28×-4.97×`) sur `AMD Zen 5`, `Apple M3 Ultra` et `NVIDIA Jetson Thor` (parité `Q24` à `0` bit). Une [copie PNG](/figures/post-posix-single-level-store/posix-deserialization-tax.png) est fournie.*

---

<div id="2-clean-slate-operating-system-landscape-audit-19952026" class="anchor-alias" aria-hidden="true"></div>

## 2. Audit du paysage des systèmes d'exploitation conçus sur table rase (`1995-2026`)

Afin de situer rigoureusement la **Quad-Stack** (`seL4` + `JouleOS` + `waiOS` + `JouleDB`) au sein de la recherche sur les systèmes d'exploitation, le Tableau 2 audite huit lignées fondatrices de noyaux et de systèmes de stockage (`Literature / Reported` et `Company-reported`) :

| Lignée de systèmes d'exploitation | Contribution architecturale principale | Lacune structurelle pour le calcul autonome post-POSIX | Synthèse architecturale Quad-Stack |
|---|---|---|---|
| **Micronoyaux à capacités formellement vérifiés** : `seL4` [4], `CertiKOS` [5], `Hubris` [6], `Genode` | Correction fonctionnelle et intégrité vérifiées par machine (`seL4` `~10k` `LoC` en `C`), isolation statique des tâches `Microkit`/`Hubris`, capacités mémoire explicites `Untyped::retype` | Conçus autour de boucles de commande embarquées statiques en `C`/Rust ; n'offrent ni mémoire native à un seul niveau, ni réserves prospectives en microjoules, ni substrat neuronal sous-bit inter-ISA | Conserve `seL4` `Microkit 2.1.0` + la `TCB` à capacités `< 50k` `LoC` de `JouleOS` (`28,001` `LoC` en `x86_64`, `36,828` sur `FP6`) tout en montant `WAIOS-SLS-ZC1` et les réserves `Cinder` en Ring 3 |
| **Framekernels `POSIX` en Rust sûr** : `Asterinas` (`OSTD`) [7], `Redox`, `Theseus` [8] | `Asterinas` isole le code Rust `unsafe` dans un petit framekernel `OSTD` ; `Theseus` démontre une gestion d'état sans copie intralinguale assurée par le compilateur | `Asterinas` et `Redox` maintiennent la compatibilité avec `200+` appels système `Linux`/`POSIX`, réimportant le surcoût de sérialisation en flux d'octets du `VFS` | Utilise du Rust `#![forbid(unsafe_code)]` sur tout le calcul Ring-3 (`waiOS`) tout en remplaçant les chemins critiques `POSIX` `VFS` par des vues de capacités `WAIOS-SLS-ZC1` à `2.92 ns` |
| **Micronoyaux commerciaux à capacités** : `Fuchsia` (`Zircon`) et `HarmonyOS NEXT` (`HongMeng`) [9] | Capacités objets à base de descripteurs, canaux à faible latence et retrait des environnements d'exécution historiques `Linux`/`Android` (`HarmonyOS NEXT`, `Company-reported`) | Conservent des couches d'adaptation fichiers `POSIX` `musl`/`fdio`, verrouillent l'exécution neuronale sur des piles `NPU` propriétaires mono-fournisseur et n'émettent aucun reçu cryptographique en joules | Exactitude au bit près ouverte sur `11` ISA (`H_proc = 0`) + reçus matériels d'énergie de Merkle `BLAKE3`/`Ed25519`/`SHA-256` |
| **Mémoires à un seul niveau sans copie** : `IBM AS/400` (`IBM i`), `Twizzler` [10], `Singularity` (`SIP`s) [11] | `Twizzler` fournit des pointeurs persistants invariants sur `NVM` sans sérialisation ; `Singularity` a démontré des tas d'échange typés sans copie | Antérieurs aux opérateurs neuronaux sous-bit à `0.461 BPW`, à la conservation énergétique sur shunt matériel et aux grands livres distribués exacts de Kulisch | Combine les tranches atomiques aux pannes `JOUARENA` (`I14`) + `WAIOS-SLS-ZC1` (`I16` `32 B` `joule.shape` + sceau `BLAKE3`) pour l'état neuronal et relationnel sans copie |
| **Multinoyaux** : `Barrelfish` [12] | Traite une machine hétérogène comme un réseau distribué à passage de messages entre cœurs indépendants plutôt que par cohérence de cache à verrous partagés | Les protocoles explicites de consensus exigeaient un réglage manuel sans preuves de demi-treillis `CALM` ni routage thermodynamique | Associe des `CoordinateProfile` par locus inspirés de `Barrelfish` à un commérage `JoinSemilattice` `CALM` (`0` barrière) et à des portes d'étalonnage `I17` |
| **Noyaux à comptabilité énergétique** : `ECOSystem` [13] et `Cinder` de Stanford [14] | **Reserves** et **Taps** de première classe dans le noyau (`subdivide`, consommation proportionnelle, récupération à la révocation) bornant la décharge des batteries mobiles | Compteurs locaux mono-appareil uniquement ; dépourvus d'agrégation exacte de flotte Kulisch sur `4,352` bits, de reçus cryptographiques et d'abaissement sous-bit `Tier-A` | Unifie le compte rétrospectif `EnergyAccount` `I1`, la banque prospective `CinderReserveBank` (subdivision `I8` + récupération `I9`) et les grands livres de Merkle `JouleDB` de Kulisch sur `4,352` bits |

---

<div id="3-archaeological-post-mortem-of-ai-os-and-the-four-layer-quad-stack" class="anchor-alias" aria-hidden="true"></div>

## 3. Autopsie archéologique d'`ai-os` et la Quad-Stack à quatre couches

<div id="31-candid-lessons-from-ai-os-phase-1-ring-0-llm-failure-to-phase-2-sel4-pivot" class="anchor-alias" aria-hidden="true"></div>

### 3.1 Enseignements sans détour d'`ai-os` (de l'échec du `LLM` Ring-0 en `Phase 1` au pivot `seL4` en `Phase 2`)

Avant d'aboutir à la Quad-Stack (`waiOS-H37` et `waiOS-H38`), notre prototype `ai-os` de janvier à mars 2026 a conduit deux expériences architecturales dont les échecs ont directement façonné la conception finale (audit interne du dépôt `Measured`) :

1. **`Phase 1` (noyau monolithique `ai-os` `Jamba-3B` en Ring 0 : échec sur la `TCB` et la sécurité) :** la `Phase 1` avait correctement diagnostiqué le gaspillage des copies `POSIX` `Disk -> VFS -> Heap -> VRAM` et tenté de remplacer les arborescences de dossiers par une indexation sémantique `NeuralFS` et des surfaces d'intention éphémères. Cependant, loger un modèle `Jamba-Reasoning-3B` de `1.8 GB` (`Q4_K_M` `GGUF`), un découpeur en tokens `BPE` et un interpréteur `wasmi` *directement en Ring 0* a provoqué des pointes d'allocation du tas noyau de `1 MB -> 14 MB` (pression `OOM`), fait exploser la `TCB` privilégiée, et réduit la sécurité (`virtio-hal/src/sky_compute.rs`) au balayage de tampons `*mut f32` bruts à la recherche des sous-chaînes `ASCII` littérales `"rm "` et `"kill"`, démontrant concrètement pourquoi ni un modèle stochastique ni un filtre de chaînes en Ring 0 ne peuvent garantir l'isolation.
2. **`Phase 2` (pivot `ai-os` vers `seL4 Microkit 2.1.0` : blocage sur la taille du modèle et `std`) :** prenant acte de l'enflure du Ring 0, la `Phase 2` a basculé vers `seL4` (`sel4.elf`) + `Microkit 2.1.0` (`aios.system`), séparant `root_task` (`priority = 254`) d'`ai_engine` (`priority = 128`) autour d'une mémoire physique partagée (`0x10000000`), d'une allocation `BootInfo` `Untyped::retype`, d'un effacement des trames par `zero_and_free` et de bornes `SkyTensor` `IOMMU` `ACPI` `VT-d` `DMAR`/`DRHD`. Pourtant, `ai_engine.c` est resté bloqué au renvoi de chaînes `C` factices parce qu'un `LLM` en virgule flottante de `1.8 GB` accompagné de la bibliothèque `std` ne pouvait pas tenir dans un domaine de protection `Microkit` `#![no_std]` de `1 MiB`.

<div id="32-the-four-layer-quad-stack-resolution-0-ring-0-lines-added" class="anchor-alias" aria-hidden="true"></div>

### 3.2 La résolution par la Quad-Stack à quatre couches (`+0` ligne Ring-0 ajoutée)

L'union de `seL4` (`ai-os`), `JouleOS`, `waiOS` et `JouleDB` comble chacune des lacunes de la `Phase 1` et de la `Phase 2` :

| Couche | Sous-système et dépôt | Responsabilité architecturale et invariants garantis |
|---|---|---|
| **`Layer-0` · Isolation matérielle et `DMA`** | `seL4 Microkit 2.1.0` + `sel4_and_federated_mesh.rs` | Retypage par compagnons `Sel4UntypedArena` (`CNode -> {TCB, Notification, SlsTensorExtent}`), effacement récursif `CDT` `zero_and_free` (`74,816 B` vérifiés mis à zéro à `100%`), bornes `DMA` en lecture seule `(bdf, pasid)` de `IommuSkyTensorTable`, et `IPC` authentifiés par badge (appels non badgés `0xDEAD` rejetés) |
| **`Layer-1` · Micronoyau à capacités et énergie** | `JouleOS` (`joule-os-sota`) [15] | `TCB` à capacités `< 50,000` lignes (`28,001` `LoC` en `x86_64`, `36,828` `LoC` sur `FP6`, **`+0` `LoC` ajoutée à `joule-os-kernel`**), `EnergyAccount` entier `I1`, `CinderReserveBank` (subdivision `I8` + récupération à la révocation `I9`), `JOUARENA` atomique aux pannes `I14`, `joule.shape` de `32 B` `I16` et `PIN 1..6` (`Proposer != Disposer`) |
| **`Layer-2` · Calcul déterministe sous-bit et en anneaux** | `waiOS` (`hardware-invariance`) | `SIMD-LUT4` à `0.461 BPW` en `#![no_std]` `#![forbid(unsafe_code)]` (étendue `Block64` `256 × 1024` de `41,824 B` **tenant aisément dans le `PD` `Microkit` de `1 MiB` de `Layer-0` !**), vues sans copie `WAIOS-SLS-ZC1`, `Dot2` `Ring R8` et superaccumulateurs de Kulisch sur `4,352` bits |
| **`Layer-3` · Persistance sémantique et de Merkle** | `JouleDB` + `mesh-core` | `WeightDB` `JSYN-v1` + rappel associatif `BinaryHV` de `10,000` bits (réalisant `NeuralFS` en Ring 3 avec `0` octet sur le tas Ring-0), arbres de Merkle `SHA-256` `LedgerEnergyReceipt` et convergence d'état de flotte `JoinSemilattice` `CALM` |

Formellement, la comptabilité prospective de `CinderReserveBank` impose deux équations de conservation sur tout arbre de délégation d'agents. Lorsqu'une réserve parente de solde $B_0$ subdivise des allocations $g_1, \dots, g_m$ (`I8` : $\sum_{i=1}^{m} g_i \le B_0$) vers des domaines de protection d'agents non fiables qui dépensent $s_i \le g_i$ microjoules avant achèvement, coupure ou révocation `CDT` (`I9`), le solde après récupération $B_{\text{final}}$ vérifie :

$$
B_{\text{final}} = \left(B_0 - \sum_{i=1}^{m} g_i\right) + \sum_{i=1}^{m} (g_i - s_i) = B_0 - \sum_{i=1}^{m} s_i \ge 0
$$

Une tempête de réessais non confinée en "mode `YOLO`" ne peut pas vider l'alimentation du système : à l'instant où la sous-réserve enfant $i$ atteint $g_i - s_i = 0$, le robinet de capacité se ferme de façon déterministe à la frontière exacte d'instruction (`step 25 / 25` dans notre banc d'essai de contrainte `Anti-YOLO`).

<div id="33-binary-layout-of-waios-sls-zc1-extents-and-i16-jouleshape-headers" class="anchor-alias" aria-hidden="true"></div>

### 3.3 Disposition binaire des étendues `WAIOS-SLS-ZC1` et des en-têtes `joule.shape` `I16`

Pourquoi la désérialisation `POSIX` coûte-t-elle `85-112 µs` pour un tenseur de `41,824 B` alors que la bande passante `DRAM` dépasse `100-800 GB/s` ? Dans un flux classique `POSIX` + `GGUF` ou `SafeTensors`, l'ouverture d'un opérateur franchit la frontière utilisateur/noyau (`openat`, `fstat`, `read` ou `mmap` non aligné), analyse des en-têtes `JSON` ou clé-valeur de longueur variable vers des tables de chaînes allouées par `malloc`, valide dynamiquement les métadonnées de forme et copie les blocs de poids compactés dans des tampons de tas alignés sur `64 B`.

`WAIOS-SLS-ZC1` supprime toute étape dynamique d'analyse et de copie en imposant un contrat d'étendue de capacité fixe et statiquement aligné directement à l'intérieur de la mémoire à un seul niveau :

| Décalage d'octets | Identifiant du champ | Taille (`B`) | Invariant structurel imposé lors de `ZeroCopyBlock64View::bind` |
|---|---|---|---|
| `0..8` | `magic` (`WSLSZC01`) | `8` | Étiquette binaire constante sur `64` bits ; toute discordance de flux d'octets ou de version interrompt l'opération en `O(1)` |
| `8..40` | `joule_shape` (`I16`) | `32` | Descripteur fixe `JouleOS` `I16` encodant les lignes (`256`), colonnes (`1024`), le nombre de `Block64`, l'échelle globale `Q24` et la borne au pire cas en cycles/microjoules |
| `40..72` | `blake3_seal` | `32` | Empreinte `BLAKE3` sur `256` bits calculée sur `joule_shape || payload` ; vérifiée une seule fois au scellement ou au montage de l'arène |
| `72..41,824` | `block64_payload` | `41,752` | Indices de correspondance `Block64` à `0.461 BPW` alignés sur lignes de cache de `64 B` + gains ligne/colonne en `u8` ; adressés directement sur place (`0` `B` sur le tas) |

Comme `ZeroCopyBlock64View<'a>` emprunte `&'a [u8]` directement depuis une trame de mémoire partagée `seL4` en lecture seule ou un `Handle<PSlice<u8>>` durable de `JOUARENA` sous `#![forbid(unsafe_code)]`, la liaison vérifie la longueur de tranche, l'alignement, la signature magique et les métadonnées de sceau en **`2.92-5.07 ns`** (`~10-18` cycles d'horloge processeur), sans invoquer le moindre appel système noyau ni allocateur de tas.

<div id="34-capability-retyping-iommu-skytensor-guards-and-cdt-zero-scrubbing" class="anchor-alias" aria-hidden="true"></div>

### 3.4 Retypage de capacités, gardes `IOMMU` `SkyTensor` et effacement à zéro du `CDT`

Afin de garantir que les domaines de protection d'agents non fiables ne puissent ni corrompre les étendues `SLS` ni divulguer d'état sensible entre sessions, `Layer-0` (`sel4_and_federated_mesh.rs`) applique trois invariants de capacités appuyés par le matériel :

1. **Retypage déterministe par compagnons `Sel4UntypedArena`.** Au lieu de lier un allocateur dynamique de tas noyau (`kmalloc`), une région physique de mémoire non typée $U_0$ de `1,048,576 B` (`1 MiB`) se divise de manière déterministe en emplacements de capacités disjoints :

$$
U_0 \xrightarrow{\text{retype}} \mathcal{C}_{\text{root}} \oplus \mathcal{T}_{\text{ai}} \oplus \mathcal{N}_{\text{doorbell}} \oplus \mathcal{E}_{\text{SLS}}(\text{perms} = \text{RO},\; 41{,}824\text{ B}) \oplus \mathcal{S}_{\text{scratch}}(32{,}992\text{ B})
$$

2. **Isolation matérielle `DMA` `SkyTensor` par `(bdf, pasid)` dans l'`IOMMU`.** Lorsqu'un accélérateur (`GPU`, `NPU` ou `NIC`) accède à une étendue `SLS`, `IommuSkyTensorTable` programme des entrées de traduction de second niveau `VT-d` / `SMMUv3` indexées par le couple PCI `(bdf, pasid)` strictement sur la plage de pages physiques en lecture seule `[base, base + 41,824)`. Toute écriture illégitime (`DMA_WRITE` sur une allocation `RO`) ou lecture hors bornes (`addr >= base + len`) déclenche immédiatement une faute matérielle avant même de toucher la `DRAM` de l'hôte.
3. **Révocation récursive du `CDT` et effacement physique à zéro (`74,816 B`).** Lorsqu'une session d'agent prend fin ou franchit sa coupure énergétique `Cinder`, la révocation de sa capacité `CNode` parente parcourt récursivement chaque trame enfant dans le Capability Derivation Tree (`74,816 B` couvrant les pages de tenseurs et de travail), écrase chaque octet avec `0x00`, vérifie l'absence totale d'octets non nuls résiduels, puis refusionne les blocs compagnons dans $U_0$.

<div id="35-cross-repository-integration-matrix-waios--jouleos--jouledb" class="anchor-alias" aria-hidden="true"></div>

### 3.5 Matrice d'intégration inter-dépôts (`waiOS` + `JouleOS` + `JouleDB`)

Contrairement aux propositions conceptuelles de systèmes d'exploitation évaluées uniquement dans des simulateurs autonomes, la Quad-Stack s'exécute à travers trois espaces de travail Rust de production soumis à une vérification inter-cibles continue (`Measured`) :

| Espace de travail et module | Environnements cibles vérifiés | Primitive clé exportée | État audité des invariants |
|---|---|---|---|
| **`JouleOS`** (`joule-energy`, `joule-os-engine-waios`, `joule-os-tcb`) | `x86_64`, `ARM64` (`Fairphone 6` `FP6`), métal nu `--no-default-features` | `CinderReserveBank`, `verify_and_reconcile_kulisch`, `WaiOsSlsRouterEngine` | `15 / 15` portes `joule-os-tcb` (`I10`/`I11`) réussies ; **`28,001 / 50,000` `LoC` Ring-0 (`+0` ajoutée)** |
| **`waiOS`** (`waios-jouleos`, `cinder_and_zerocopy_sls`, `quadstack.rs`) | `Zen 5`, `M3 Ultra`, `Jetson Thor`, `x86_64-unknown-none`, `riscv64gc-unknown-none-elf` | `ZeroCopyBlock64View::bind`, `Sel4UntypedArena`, `IommuSkyTensorTable` | `#![no_std]` `#![forbid(unsafe_code)]` ; parité `Q24` à `0` bit (`b46ddf6f...4cef98`) |
| **`JouleDB`** (`joule-db-weights`, `joule-db-ledger`, `mesh-core`) | Grappe périphérique multi-nœuds `Linux` + `macOS` + `ARM64` | `forward_simd_lut4_q24`, `ingest_jouleos_receipts_into_ledger`, commérage `CALM` | Conservation de Merkle Kulisch sur `4,352` bits + convergence `CALM` à `250 / 250` (`f4f89cf5...`) |

---

<div id="4-multi-host-empirical-evaluation-amd-zen-5-apple-m3-ultra-nvidia-jetson-thor" class="anchor-alias" aria-hidden="true"></div>

## 4. Évaluation empirique multi-hôtes (`AMD Zen 5`, `Apple M3 Ultra`, `NVIDIA Jetson Thor`)

<div id="41-eliminating-the-posix-deserialization-tax-h1-verification" class="anchor-alias" aria-hidden="true"></div>

### 4.1 Élimination de la taxe de désérialisation `POSIX` (vérification de `H1`)

Projection directe d'un opérateur de `41,824 B` (`256 × 1024` `Block64`) muni d'un en-tête `joule.shape` `I16` intégré de `32 B` et d'un sceau `BLAKE3` sur `256` bits via `ZeroCopyBlock64View::bind` (`WAIOS-SLS-ZC1`), comparée à la lecture de fichier et à la désérialisation `POSIX` historiques (`Measured`, `Signed Provenance · Self-Checked`) :

| Hôte silicium physique et architecture | Désérialisation à froid `POSIX` historique | Liaison sans copie `WAIOS-SLS-ZC1` | Accélération de liaison à froid (`B` sur le tas) | Chargement à froid + inférence `SIMD-LUT4` (`POSIX` $\to$ `SLS`) | Accélération de bout en bout | Empreinte `BLAKE3` `Q24` inter-hôtes |
|---|---|---|---|---|---|---|
| **`AMD Zen 5`** (`fw2`, `x86_64`) | `85.34 µs` | **`3.58 ns`** | **`23,852×`** (`0 B`) | `93.20 µs` $\to$ **`20.94 µs`** | **`4.45×`** | `b46ddf6f...4cef98` (**Exact**) |
| **`Apple M3 Ultra`** (`build`, `ARM64`) | `91.98 µs` | **`2.92 ns`** | **`31,532×`** (`0 B`) | `100.86 µs` $\to$ **`20.30 µs`** | **`4.97×`** | `b46ddf6f...4cef98` (**Exact**) |
| **`NVIDIA Jetson Thor`** (`thor`, `ARM64`) | `111.73 µs` | **`5.07 ns`** | **`22,029×`** (`0 B`) | `124.36 µs` $\to$ **`29.07 µs`** | **`4.28×`** | `b46ddf6f...4cef98` (**Exact**) |

![Figure d'architecture et d'énergie matérielle en deux panneaux. Panneau gauche : architecture Quad-Stack à quatre couches unifiant l'isolation Untyped/IOMMU/CDT seL4 Microkit 2.1.0 de Layer-0, le noyau à capacités JouleOS de moins de 50k LoC de Layer-1 (+0 LoC Ring-0), l'opérateur SIMD-LUT4 à 0,461 BPW de waiOS dans un PD de 1 MiB de Layer-2, et le maillage de demi-treillis JOUARENA + CALM de JouleDB de Layer-3. Panneau droit : chute mesurée de l'énergie et de la latence de la cascade confinée par Cinder comparée à l'ordonnancement LLM par énoncé à 24 pas de type Rutgers AIOS sur le measured_j TI INA238 du Jetson Thor (17,09x plus bas, de 9,466 J à 0,554 J), le reported_j XNU AMU d'Apple M3 Ultra, énergie CPU de son processus (15,47x) et le reported_j Linux RAPL d'AMD Zen 5 (8,90x).](/figures/post-posix-single-level-store/quadstack-cinder-containment.svg)

*Figure 2. À gauche : architecture Quad-Stack unifiée à quatre couches (`+0` `LoC` Ring-0 ajoutée au noyau `JouleOS` de `28,001` lignes). À droite : réduction de l'énergie matérielle et de la latence procurée par la cascade confinée par `Cinder` face à l'ordonnancement `LLM` `AIOS` par énoncé sur `128` intentions, en maintenant `measured_j` (`TI INA238`) strictement séparé de `reported_j` (`XNU AMU` et `Linux RAPL`). Une [copie PNG](/figures/post-posix-single-level-store/quadstack-cinder-containment.png) est fournie.*

<div id="42-contained-cascade-vs-per-call-aios-scheduling--sel4-microkit-pd-execution-h2--h3" class="anchor-alias" aria-hidden="true"></div>

### 4.2 Cascade confinée face à l'ordonnancement `AIOS` par appel et exécution en `PD` `seL4` `Microkit` (`H2` et `H3`)

Sur un flux de `128` intentions (`112` correspondances déterministes du `PreClassifier` avec un surcoût neuronal de `0 pJ`, `16` escalades ambiguës résolues en une passe par `Tier-A` `ZeroCopyBlock64View` `SIMD-LUT4`, et `8` extractions génératives de champs en `Tier-B`) comparé à un ordonnancement `LLM` à `24` pas de style `AIOS` à chaque énoncé (`Measured`) :

| Hôte silicium et classe de télémétrie | Latence `AIOS` par appel $\to$ Cascade confinée | Gain de latence | Énergie `AIOS` $\to$ Cascade confinée | Réduction des joules matériels | `SIMD-LUT4` en `PD` `seL4` isolé (`1,000` appels) | `IOMMU` / `Badge` / effacement `CDT` de `74,816 B` |
|---|---|---|---|---|---|---|
| **`NVIDIA Jetson Thor`** (`TI INA238` **`measured_j`**) | `356.82 ms` $\to$ **`22.77 ms`** | **`15.67×`** | `9.466 J` $\to$ **`0.554 J`** | **`measured_j` `17.09×` inférieur** | **`29.25 µs/call`** (`659.2 µJ/call` `measured_j`) | `RO`+`OOB` bloqués · `0xDEAD` bloqué · `100%` mis à zéro |
| **`Apple M3 Ultra`** (`XNU AMU` `reported_j`, énergie CPU de son processus) | `248.65 ms` $\to$ **`15.84 ms`** | **`15.69×`** | `1.244 J` $\to$ **`0.080 J`** | **`reported_j` `15.47×` inférieur** | **`22.16 µs/call`** (énergie retirée) | `RO`+`OOB` bloqués · `0xDEAD` bloqué · `100%` mis à zéro |
| **`AMD Zen 5`** (`Linux RAPL` `reported_j`) | `276.89 ms` $\to$ **`21.06 ms`** | **`13.15×`** | `19.464 J` $\to$ **`2.188 J`** | **`reported_j` `8.90×` inférieur** | **`20.58 µs/call`** (`873.7 µJ/call` `reported_j`) | `RO`+`OOB` bloqués · `0xDEAD` bloqué · `100%` mis à zéro |

Sous injection adverse de réessais infinis (essai `Anti-YOLO`), `CinderReserveBank` a stoppé l'agent dévoyé de manière déterministe au pas `25 / 25` sur les trois hôtes avec une conservation exacte des microjoules `I1`/`I9`, tandis que `15 / 15` portes `joule-os-tcb` (`I10`/`I11`) ont vérifié **`28,001 / 50,000` lignes Ring-0** (`+0` ligne ajoutée).

<div id="43-crash-atomic-jouarena-persistence-and-calm-250--250-fleet-convergence-h4" class="anchor-alias" aria-hidden="true"></div>

### 4.3 Persistance `JOUARENA` atomique aux pannes et convergence de flotte `CALM` à `250 / 250` (`H4`)

1. **Arène `JOUARENA` sans copie atomique aux pannes (`I14`) :** la validation d'étendues `WAIOS-SLS-ZC1` via `Arena::transaction` (`Handle<PSlice<u8>>`), l'injection de coupures d'alimentation simulées en cours de transaction (retour arrière par journal d'annulation `ArenaError::Unpersisted`), le remontage à froid via `Arena::mount` et l'exécution d'`infer_zero_copy_from_jouarena` directement sur des tranches d'arène durables ont requis **`0` bloc `unsafe`** et ont produit **`0` bit de dérive `Q24`** (`Measured`).
2. **Convergence chaotique `JoinSemilattice` `CALM` et porte d'étalonnage `I17` :** sur `250` permutations aléatoires de réordonnancement de paquets avec duplication `3×` du commérage à chaque ronde couvrant `Zen 5`, `M3 Ultra`, `Jetson Thor` et un nœud `GPU` infonuagique non étalonné (`calibrated = false`), **`250 / 250` (`100.0%`) répliques ont convergé avec `0` barrière** vers l'empreinte `BLAKE3` de grappe identique `f4f89cf57d4941721fc5209e358b3babef498d9c658c428d801a740ffc99212d`, rejetant de manière déterministe le nœud non étalonné (`I17`) et sélectionnant le nœud dont la valeur d'énergie écrite dans l'exemple est la plus basse.

---

<div id="5-architectural-synthesis--six-axis-comparison-across-operating-system-paradigms" class="anchor-alias" aria-hidden="true"></div>

## 5. Synthèse architecturale : comparaison selon six axes des paradigmes de systèmes d'exploitation

<div id="51-formal-jouarena-crash-recovery-semantics-and-ephemeral-intent-surfaces" class="anchor-alias" aria-hidden="true"></div>

### 5.1 Sémantique formelle de reprise sur panne `JOUARENA` et `Surface`s d'intention éphémères

Pour remplacer à la fois la persistance par fichiers plats `POSIX` et la lourdeur des processus d'applications de bureau sans sacrifier la durabilité face aux coupures électriques, `JOUARENA` (`I14`) modélise la mémoire persistante comme une suite d'états d'arène estampillés par époque et munis d'un journal d'annulation $\mathcal{A}_e$. Toute transaction mutante $T: \mathcal{A}_e \to \mathcal{A}_{e+1}$ prépare un enregistrement d'annulation $U_e$ ainsi qu'un sceau `BLAKE3` $h_{e+1}$ avant de basculer de façon atomique le mot de validation d'époque :

$$
\operatorname{Recover}(\mathcal{A}_{\text{raw}}) = \begin{cases}
\mathcal{A}_{e+1}, & \text{if } \text{commit\_epoch} = e + 1 \land \operatorname{BLAKE3}(\mathcal{A}_{e+1}) = h_{e+1}, \\
\operatorname{ApplyUndo}(\mathcal{A}_{\text{raw}}, U_e) = \mathcal{A}_e, & \text{otherwise (`ArenaError::Unpersisted`).}
\end{cases}
$$

```rust
// Zero-copy capability bind over durable JOUARENA or seL4 RO shared memory (#![forbid(unsafe_code)])
pub fn bind<'a>(sls_extent: &'a [u8]) -> Result<ZeroCopyBlock64View<'a>, SlsBindError> {
    if sls_extent.len() < 72 || &sls_extent[0..8] != b"WSLSZC01" {
        return Err(SlsBindError::InvalidMagicOrLength);
    }
    let shape = JouleShapeHeader::decode_le(&sls_extent[8..40])?;
    let expected_seal = &sls_extent[40..72];
    Ok(ZeroCopyBlock64View { shape, expected_seal, payload: &sls_extent[72..] })
}
```

Comme les étendues `WAIOS-SLS-ZC1` validées à l'intérieur de $\mathcal{A}_e$ ne sont jamais réécrites sur place (les mises à jour promeuvent un nouvel emplacement $e \to e + 1$ avec retour arrière en $O(1)$ vers l'emplacement de référence consolidé), les domaines de protection `seL4` actifs lisant des tranches `&'a [u8]` à l'époque $e$ n'ont besoin d'aucun verrou lecteur-rédacteur et n'observent jamais d'écritures déchirées.

À la frontière de l'interface homme-machine (`HMI`), cette mémoire à un seul niveau abolit le compromis *Past-Present* entre environnements en mosaïque opiniâtres pour développeurs (`Omarchy`) et boucles d'agents non confinées :

1. **`Surface`s d'intention éphémères au lieu de processus ambiants.** Plutôt que de lancer des processus persistants `Electron` ou `POSIX` dotés des privilèges de `$USER`, une requête interactive matérialise une `Surface` bornée par capacités, liée strictement aux descripteurs exacts `JOUARENA` et au robinet en microjoules `CinderReserveBank` autorisés pour cette tâche.
2. **Séparation stricte `Proposer != Disposer` (`PIN 1..6`).** Les modèles neuronaux (`Tier-A` `SIMD-LUT4` ou extracteurs génératifs de champs `Tier-B`) ne peuvent émettre que des actions candidates structurées ; une porte déterministe `Disposer` sans modèle vérifie les badges de capacités, les bornes `IOMMU` et les soldes en microjoules avant la validation de toute transition d'état visible de l'extérieur.
3. **Indexation locale sans exfiltration.** Le rappel sémantique sur les documents utilisateur et les compétences d'opérateurs s'exécute en Ring 3 via la mémoire associative `BinaryHV` de `10,000` bits de `JouleDB` (`0` octet sur le tas Ring-0, `0` appel `API` infonuagique sortant), accomplissant l'objectif initial de conception `NeuralFS` d'`ai-os` sans risque d'`OOM` noyau ni exposition d'identifiants.

<div id="52-six-axis-operating-system-comparison-matrix" class="anchor-alias" aria-hidden="true"></div>

### 5.2 Matrice comparative des systèmes d'exploitation selon six axes

Le Tableau 5.2 synthétise les propriétés structurelles, sécuritaires, de stockage, numériques et thermodynamiques des cinq paradigmes de systèmes d'exploitation audités aux Sections 1 à 4 :

| Axe architectural | 1 · `POSIX` monolithique historique (`Linux`, `NT`, `XNU`) | 2 · Distribution d'agents à shell ambiant (`Omarchy v4` "mode `YOLO`") | 3 · Ordonnanceur `LLM` en espace utilisateur (`Rutgers AIOS` / nuage `GUI`) | 4 · Framekernel `POSIX` en Rust sûr (`Asterinas` / `Redox`) | 5 · Quad-Stack post-`POSIX` (`seL4` + `JouleOS` + `waiOS` + `JouleDB`) |
|---|---|---|---|---|---|
| **`TCB` privilégiée Ring-0** | `30M-60M` `LoC` `C`/`C++` (`drivers`, `VFS`, `net` en Ring 0) | Noyau `Linux` inchangé de `~40M` `LoC` + `systemd` sous `Hyprland` | Noyau `Linux` inchangé de `~40M` `LoC` + démon utilisateur Python/Redis | Petit noyau `unsafe` `OSTD`, couplé à `200+` appels système `POSIX` | `seL4` formellement vérifié + **`28,001` `LoC` (`x86_64`) / `36,828` `LoC` (`FP6`)** (plafond `I11` `< 50k`, **`+0` `LoC` Ring-0 ajoutée**) |
| **Autorité et confinement d'agents** | `UID` ambiant (`$USER` lit `~/.ssh`, jetons, sockets) | `Proposer == Ambient POSIX Shell` ; une seule injection de prompt prend le contrôle de `$USER` | `Proposer == Disposer` ; un `LLM` vulnérable à l'injection empile des appels système | Hybride processus/capacités derrière des descripteurs de fichiers `POSIX` | `PD` matériels `seL4` (`0` projection partagée inscriptible sur les portes passives), `DMA` `RO` par `IOMMU`, garde de badge `0xDEAD`, effacement à zéro `CDT` de `74,816 B` |
| **Stockage des opérateurs et de l'état** | `VFS` en flux d'octets (`85.34-111.73 µs` de désérialisation à froid, copie sur le tas) | Instantanés `Btrfs` + `Limine/Snapper` au-dessus de fichiers `POSIX` en flux d'octets | Tas Python + sérialisation `JSON`/tenseurs dans Redis | Cache de pages `POSIX` `VFS` + analyse sur le tas `std` Rust | **`WAIOS-SLS-ZC1` (`2.92-5.07 ns` en liaison sans copie, `22,029×-31,532×` plus rapide, `0` `B` sur le tas)** + `JOUARENA` atomique aux pannes (`I14`) |
| **Répartition d'intentions et latence** | Lancement manuel d'applications / scripts shell | UX humaine en mosaïque + boucle d'agent `CLI` infonuagique (`100 ms-10 s`/tour) | `LLM` à `24` pas par énoncé (`248.65-356.82 ms` sur `128` intentions) | Appels système Rust natifs (sans cascade d'intentions intégrée) | `PreClassifier` à `0 pJ` $\to$ `Tier-A` `SIMD-LUT4` à `0.461 BPW` en `20-29 µs` $\to$ `Tier-B` (**`13.15×-15.69×` plus rapide** : `15.84-22.77 ms`) |
| **Comptabilité énergétique et coupure** | Heuristiques `ACPI`/`EAS` grossières ; zéro plafond en joules par agent | Consommation CPU/batterie/API hôte non bornée lors de boucles d'agents incontrôlées | **`8.90×-17.09×` plus de joules silicium** (`9.466 J` `measured_j` `INA238` sur Thor) | Non comptabilisée (`0` réserve noyau en joules) | `CinderReserveBank` prospective (coupure exacte `I8`/`I9` au pas `25/25`, **`0.554 J` `measured_j` `INA238` sur Thor**) + grand livre de Merkle Kulisch sur `4,352` bits |
| **Déterminisme inter-ISA** | Dérive flottante non épinglée entre `AVX-512`, `NEON`, `RVV` | Non-déterminisme des modèles infonuagiques et de `libm` hôte | Échantillonnage stochastique de tokens GPU `FP16`/`BF16` | Sémantique cible Rust standard `f32`/`f64` | **Parité `Q24` et `Ring R8` à `0` bit (`b46ddf6f...4cef98`)** sur `11` ISA + convergence de flotte `CALM` à `0` barrière (`250 / 250`) |

---

<div id="6-containment-under-prompt-injection-vs-linux-namespaces-cgroups-and-landlock" class="anchor-alias" aria-hidden="true"></div>

## 6. Confinement face à l'injection de prompt comparé aux espaces de noms Linux, `cgroups` et `Landlock`

Une objection systèmes fréquente consiste à demander si les noyaux à capacités post-`POSIX` et les mémoires à un seul niveau sont nécessaires alors que `Linux` propose déjà les espaces de noms utilisateur, `seccomp-bpf`, `Landlock` et `cgroups v2`. L'évaluation des deux approches face aux modèles de menace propres aux agents autonomes met en évidence quatre lacunes concrètes que les bacs à sable `Linux` laissent ouvertes (`Literature / Reported` et `Measured`) :

<div id="61-four-structural-gaps-of-retrofitted-posix-sandboxes" class="anchor-alias" aria-hidden="true"></div>

### 6.1 Quatre lacunes structurelles des bacs à sable `POSIX` rapportés après coup

1. **Couplage de la surface d'attaque du noyau (`seccomp` et espaces de noms utilisateur).** Les moteurs de conteneurs et les espaces de noms utilisateur non privilégiés partagent le noyau monolithique `Linux` Ring-0 de `~40M` lignes de l'hôte (`io_uring`, `netfilter`, `ebpf`, systèmes de fichiers `VFS`), où des vulnérabilités d'élévation de privilèges contournent régulièrement les filtres en espace utilisateur. À l'inverse, `seL4` [4] offre un noyau à capacités formellement vérifié (`~10k` `LoC` en `C`) couplé à la couche à capacités de `28,001` lignes de `JouleOS` (`+0` `LoC` Ring-0 de pilote ou de modèle).
2. **La taxe de sérialisation demeure intacte.** Envelopper un processus d'inférence `Python` ou `Rust` dans `Landlock` + `seccomp` oblige toujours chaque chargement à froid d'opérateur à passer par l'analyse de flux d'octets `POSIX` (`85.34-111.73 µs` contre `2.92-5.07 ns` pour une liaison `WAIOS-SLS-ZC1`).
3. **Quotas CPU en temps d'horloge murale contre conservation physique en microjoules.** `cpu.max` dans `cgroups v2` sous Linux bride des tranches de temps d'horloge murale sans distinguer une veille scalaire basse consommation de rafales à pleine puissance `AVX-512` ou `DMA` vers un `GPU` dédié (divergence d'énergie physique `DRAM` de `10.36×` à nombre d'instructions identique [16]). `CinderReserveBank` (`I8`/`I9`) débite des microjoules matériels étalonnés (`measured_j` `TI INA238` ou `reported_j` `RAPL`/`AMU`) et révoque les robinets de capacités à l'épuisement exact du budget.
4. **Rémanence physique de la `RAM` après session.** Sous `POSIX` standard, `munmap` et la terminaison de processus restituent les pages à l'allocateur par compagnons du noyau sans vérification synchrone immédiate de mise à zéro à travers les fenêtres `DMA` visibles des accélérateurs, tandis que `revoke_cdt_and_zeroize` dans `Sel4UntypedArena` efface de manière déterministe et vérifie la totalité des `74,816 B` avant la refusion des blocs.

<div id="62-blast-radius-comparison-under-adversarial-agent-compromise" class="anchor-alias" aria-hidden="true"></div>

### 6.2 Comparaison du rayon d'impact en cas de compromission adverse d'un agent

Supposons qu'un document externe non fiable ou la sortie d'un outil injecte des instructions adverses au cours d'un tour actif d'agent. Soit $\mathcal{B}(\text{env})$ le rayon d'impact au pire cas sur l'état, les identifiants secrets et l'énergie qu'un proposant compromis peut atteindre :

$$
\mathcal{B}_{\text{YOLO}} = \bigl(\text{All } \$USER \text{ files/keys},\; \text{Unbounded socket egress},\; \text{Unbounded battery/API } J\bigr)
$$

$$
\mathcal{B}_{\text{QuadStack}}(g_i) = \bigl(\text{Read-only } \mathcal{E}_{\text{SLS}},\; 0 \text{ writable shared maps},\; 0 \text{ unbadged IPC},\; \Delta E \le g_i\;\mu\text{J}\bigr)
$$

| Vecteur de menace injecté dans le contexte de l'agent | Issue en "mode `YOLO`" `POSIX` ambiant | Conteneur `Linux` rapporté (`seccomp` + `cgroups`) | Quad-Stack post-`POSIX` (`seL4` + `JouleOS` + `waiOS`) |
|---|---|---|---|
| **1 · Exfiltrer `~/.ssh` ou des identifiants infonuagiques** | Réussit immédiatement sous l'`UID` `$USER` | Bloqué uniquement si les montages liés omettent les secrets de l'espace de travail | Inaccessible : le `PD` détient `0` capacité ambiante `VFS` ou réseau |
| **2 · Corrompre en mémoire les poids partagés du modèle** | Écrase les fichiers/projections utilisateur accessibles en écriture | Bloqué si montage en lecture seule ; le `VFS` du noyau hôte reste exposé | Faute matérielle : `SLS` projetée en `RO` dans `CapDL` + garde `DMA` `RO` de l'`IOMMU` |
| **3 · Usurper un canal `IPC` pair du noyau ou du grand livre** | Écritures sur sockets locaux permises sous `$USER` | Requiert un démon de jetons par socket | Rejeté par le noyau : l'`IPC` non badgé `0xDEAD` est écarté par le matériel et le noyau |
| **4 · Tempête électrique de réessais infinis d'outils ou de raisonnement** | Vide la batterie du portable ou le budget de tokens infonuagiques | `cpu.max` ralentit la cadence murale ; la puissance `GPU` demeure non plafonnée | Arrêt au pas `25 / 25` (`g_i = 0`) ; `I1`/`I9` conservés à `1 µJ` près |
| **5 · Espionnage de résidus `RAM` inter-locataires** | Risques liés à la réutilisation du tas ou à la remise à zéro différée des pages | `init_on_free` noyau optionnel (coût en performance) | Effacement synchrone à zéro du `CDT` sur `74,816 B` (`100%` vérifiés à `0x00`) |

<div id="63-multi-device-sovereign-state-replication-without-cloud-brokers" class="anchor-alias" aria-hidden="true"></div>

### 6.3 Réplication souveraine d'état multi-appareils sans courtiers infonuagiques

Dans les surcouches d'exploitation *Past-Present*, la synchronisation de la mémoire d'un agent entre une station de développement, un contrôleur robotique périphérique et un téléphone mobile achemine typiquement des instantanés `JSON` sérialisés ou de bases vectorielles à travers des courtiers infonuagiques mutualisés centralisés, réintroduisant à la fois la latence de désérialisation et la sortie d'identifiants secrets. Sous la Quad-Stack, parce que chaque étendue `WAIOS-SLS-ZC1` est immuable et auto-authentifiante grâce à son sceau `BLAKE3` intégré sur `256` bits (`offset 40..72`), les appareils pairs synchronisent leur état directement sur des canaux chiffrés point à point :

1. **Transfert différentiel adressé par le contenu.** Les pairs échangent des empreintes `BLAKE3` de `32 B` décrivant les tables d'emplacements `JOUARENA` actifs ; les étendues déjà résidentes sur l'appareil récepteur se lient en `2.92-5.07 ns` sans aucun transfert réseau.
2. **Fusion de métadonnées `CALM` sans barrière.** Les index monotones de compétences, les mémoires associatives `BinaryHV` et les profils énergétiques étalonnés selon `I17` fusionnent localement dans n'importe quel ordre d'arrivée via `JoinSemilattice::join`, faisant converger `250 / 250` ordonnancements testés de commérage multi-hôtes vers `f4f89cf57d4941721fc5209e358b3babef498d9c658c428d801a740ffc99212d` sans coordinateur infonuagique.
3. **Réconciliation énergétique distribuée exacte.** Les lots inter-appareils de reçus `LedgerEnergyReceipt` se replient dans un superaccumulateur de Kulisch sur `4,352` bits (`verify_and_reconcile_kulisch`) avant de valider une racine de Merkle `SHA-256` dans `JouleDB`, préservant l'exactitude associative sur des grands livres hétérogènes `TI INA238` (`measured_j`) et `RAPL`/`AMU` (`reported_j`) sans jamais additionner des classes de télémétrie distinctes.

---

<div id="7-falsification-criteria-and-open-engineering-boundaries" class="anchor-alias" aria-hidden="true"></div>

## 7. Critères de réfutation et frontières d'ingénierie ouvertes

Chaque affirmation architecturale est assortie d'un test concret de réfutation (`SLS-F1` à `SLS-F6`) et de limites ouvertes explicites :

| Identifiant du réfutateur | Affirmation mise à l'épreuve | Condition concrète de réfutation | État empirique actuel et frontière ouverte |
|---|---|---|---|
| **`SLS-F1`** · *Porte d'alignement et d'intégrité sans copie* | `ZeroCopyBlock64View::bind` lie des tranches `WAIOS-SLS-ZC1` en `< 10 ns` avec `0` allocation sur le tas tout en rejetant les étendues corrompues ou mal alignées | Tout pointeur mal aligné, tranche tronquée, en-tête `joule.shape` `I16` altéré ou discordance `BLAKE3` parvient à se lier ou déclenche un comportement indéfini | Bornes de tranches vérifiées sous `#![forbid(unsafe_code)]` + contrôle `BLAKE3` (`2.92-5.07 ns` en liaison à chaud après vérification initiale du sceau ; le balayage cryptographique à froid passe à l'échelle en $O(|E|)$ lors du premier défaut de page) |
| **`SLS-F2`** · *Frontière de compatibilité `POSIX` historique* | Les compilateurs et outils `POSIX` existants non portés (`git`, `clang`, `rustc`) attendent toujours des fichiers en flux d'octets | L'exécution de chaînes d'outils de développement `POSIX` non portées sans couche d'adaptation échoue en l'absence de `VFS` | Pris en charge explicitement en isolant l'espace utilisateur `Linux` historique dans des machines virtuelles `seL4` de niveau 2 (`3` `VM` isolées dans [`/papers/sel4-heterogeneous-hil-consensus/`](/papers/sel4-heterogeneous-hil-consensus/)), tandis que les agents natifs utilisent `WAIOS-SLS-ZC1` |
| **`SLS-F3`** · *Sûreté des réserves prospectives `Cinder`* | `CinderReserveBank` (`I8`/`I9`) empêche tout agent enfant de dépasser son plafond délégué en microjoules et conserve exactement `I1` lors de la révocation | Toute subdivision concurrente, soupassement ou révocation `CDT` perd ou compte deux fois `>= 1 µJ`, ou autorise l'exécution au-delà du pas `25 / 25` | Vérifié par des tests de propriétés en Rust et des preuves sans axiome du choix en `Lean 4.36.0` (`0` `sorry`) ; la latence matérielle d'interruption ajoute un glissement d'instructions borné après seuil (`~1-5 µs`), imputé sur une réserve de garde |
| **`SLS-F4`** · *Rappel de routage du `PreClassifier`* | La cascade à `0 pJ` `PreClassifier -> Tier-A -> Tier-B` préserve l'exactitude sémantique des tâches tout en réduisant les joules de `8.90×-17.09×` | Des formulations adverses ambiguës en langage naturel restent faussement piégées dans `PreClassifier` ou `Tier-A` au lieu d'être escaladées vers `Tier-B` | L'abstention à seuil de confiance escalade les entrées incertaines vers `Tier-B` ; l'étalonnage des seuils d'abstention sur des dialogues ouverts à tours multiples demeure un front actif d'évaluation |
| **`SLS-F5`** · *Plafond du nombre de lignes de la `TCB` (`I11`)* | L'ajout du confinement neuronal, de `SLS`, de `JOUARENA` et des grands livres de Kulisch ne porte jamais `joule-os-kernel` au-delà de `50,000` `LoC` | Tout commit fonctionnel fait dépasser `50,000` `LoC` au Ring-0 de `joule-os-kernel` ou introduit du code `unsafe` dans les crates Ring-3 `waios-*` | `15 / 15` portes CI `joule-os-tcb` réussissent à `28,001` `LoC` (`x86_64`) et `36,828` `LoC` (`Fairphone 6`), avec `+0` ligne Ring-0 ajoutée |
| **`SLS-F6`** · *Coordination des transactions non monotones* | La convergence `JoinSemilattice` `CALM` (`0` barrière) s'applique strictement aux mises à jour monotones d'état | Appliquer directement le commérage `CALM` sans barrière à des opérations non monotones (telles que la décrémentation exclusive de stock ou la révocation de clés) provoque des anomalies de partition | Garanti par le théorème `CALM` [17] : l'état monotone de télémétrie et de routage emploie des demi-treillis à `0` barrière (`250 / 250` convergés), tandis que les promotions et retours arrière non monotones d'emplacements franchissent une barrière explicite d'époque (`tx_epoch`) |

---

<div id="references" class="anchor-alias" aria-hidden="true"></div>

## Références

<ol data-refs>
<li>J. H. Saltzer and M. D. Schroeder, "The protection of information in computer systems," <i>Proceedings of the IEEE</i> 63(9), pp. 1278-1308, 1975; M. S. Miller, K.-P. Yee, and J. Shapiro, "Capability myths demolished," Technical Report SRL2003-02, Johns Hopkins University Systems Research Laboratory, 2003.</li>
<li>Omarchy Project (Basecamp / 37signals open-source developer Linux distribution), <i>Omarchy v4 ("Quattro"): Arch Linux, Hyprland, Quickshell, Limine/Snapper, and coding-agent shell integration</i>, release documentation, 2025-2026. https://omarchy.org</li>
<li>K. Mei, X. Zhu, W. Xu, W. Hua, M. Jin, Z. Li, S. Xu, R. Ye, Y. Ge, and Y. Zhang, "AIOS: LLM Agent Operating System," in <i>Conference on Language Modeling (COLM) / arXiv:2403.16971</i>, Rutgers University, 2024-2025. https://arxiv.org/abs/2403.16971</li>
<li>G. Klein, K. Elphinstone, G. Heiser, J. Andronick, D. Cock, P. Derrin, D. Elkaduwe, K. Engelhardt, R. Kolanski, M. Norrish, T. Sewell, H. Tuch, and S. Winwood, "seL4: Formal verification of an OS kernel," in <i>Proceedings of the ACM SIGOPS 22nd Symposium on Operating Systems Principles (SOSP)</i>, pp. 207-220, 2009. doi:10.1145/1629575.1629596</li>
<li>R. Gu, Z. Shao, H. Chen, X. N. Wu, J. Kim, V. Sjöberg, and D. Costanzo, "CertiKOS: An extensible architecture for building certified concurrent OS kernels," in <i>12th USENIX Symposium on Operating Systems Design and Implementation (OSDI)</i>, pp. 653-669, 2016.</li>
<li>C. Biffle, B. Cantrill, et al., <i>Oxide Hubris: A small open-source Rust microcontroller operating system for deeply embedded root-of-trust systems</i>, Oxide Computer Company, 2021-2026. https://hubris.oxide.computer</li>
<li>X. Peng, et al., "Asterinas: A Linux ABI-compatible, general-purpose Rust framekernel OS with a small and sound OSTD trusted computing base," in <i>USENIX ATC / EuroSys</i> technical reports, 2024-2026. https://asterinas.github.io</li>
<li>K. Boos, N. Liyanage, R. Ijaz, and L. Zhong, "Theseus: An experiment in operating system structure and state management," in <i>14th USENIX Symposium on Operating Systems Design and Implementation (OSDI)</i>, pp. 1-19, 2020.</li>
<li>H. Chen, et al., "Microkernel goes general: Performance and compatibility in the HongMeng production microkernel," in <i>18th USENIX Symposium on Operating Systems Design and Implementation (OSDI)</i>, pp. 465-485, 2024; Fuchsia Project, <i>Zircon Kernel Concepts and Handle Capabilities</i>, 2024-2026.</li>
<li>D. Bittman, P. Alvaro, P. Mehra, D. D. E. Long, and E. L. Miller, "Twizzler: A data-centric OS for non-volatile memory," in <i>USENIX Annual Technical Conference (ATC)</i>, pp. 65-80, 2020.</li>
<li>G. C. Hunt and J. R. Larus, "Singularity: Rethinking the software stack," <i>ACM SIGOPS Operating Systems Review</i> 41(2), pp. 37-49, 2007. doi:10.1145/1243418.1243424</li>
<li>A. Baumann, P. Barham, P.-E. Dagand, T. Harris, R. Isaacs, S. Peter, T. Roscoe, A. Schüpbach, and A. Singhania, "The multikernel: A new OS architecture for scalable multicore systems," in <i>Proceedings of the ACM SIGOPS 22nd Symposium on Operating Systems Principles (SOSP)</i>, pp. 29-44, 2009. doi:10.1145/1629575.1629579</li>
<li>H. Zeng, C. S. Ellis, A. R. Lebeck, and A. Vahdat, "ECOSystem: Managing energy as a first class operating system resource," in <i>10th International Conference on Architectural Support for Programming Languages and Operating Systems (ASPLOS)</i>, pp. 123-132, 2002.</li>
<li>A. Roy, S. M. Rumble, R. Stutsman, P. Levis, D. Mazières, and N. Zeldovich, "Energy management in mobile devices with the Cinder operating system," in <i>Proceedings of the Sixth European Conference on Computer Systems (EuroSys)</i>, pp. 139-152, 2011. doi:10.1145/1966445.1966459</li>
<li>Open Interface Engineering, "The Search for JouleOS: Capability Microkernel, Prospective Cinder Reserves, and Crash-Atomic JOUARENA," <code>joule-os-sota</code> and <code>hardware-invariance</code> Horizons <code>waiOS-H37</code>-<code>waiOS-H38</code>, 2026. <a href="/products/jouleos/">/products/jouleos/</a></li>
<li>Open Interface Engineering, "Clean-Room Core vs. Drop-In Standards Bridge (`Kit #9`: Wasmtime fuel vs. 10.36x physical DRAM RAPL divergence)," 2026. <a href="/standards/">/standards/</a></li>
<li>J. M. Hellerstein and P. Alvaro, "Keeping CALM: When distributed consistency is easy," <i>Communications of the ACM</i> 63(9), pp. 72-81, 2020. doi:10.1145/3369736</li>
</ol>
