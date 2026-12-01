---
title: "Du silicium virtuel à Liquid Silicon : morphismes confluents, solidification à chaud en Mill Cores et spéculation causale Future-Present"
deck: "Retracer la transition architecturale entre les substrats d'exploitation à puce fixe fondés sur les flux d'octets et les accélérateurs virtuels routés par coordinateur vers des morphismes de calcul confluents inter-fournisseurs, en combinant mémoires à un seul niveau sans copie, méganoyaux papillon en groupe de travail sur puce, solidification à l'exécution en Mill Cores, plasticité entière en ligne de poids rapides de faible rang, téléportation désagrégée de cache clé-valeur et synthèse au niveau transfert de registres et portes logiques à travers sept substrats exacts au bit près."
lang: "fr"
source: "liquid-silicon"
complete: true
---

<div id="from-virtual-silicon-to-liquid-silicon-confluent-morphisms-live-mill-core-solidification-and-future-present-causal-speculation" class="anchor-alias" aria-hidden="true"></div>

*Révision e1f71e37, 1er décembre 2026. Pont interactif : [/liquid-silicon/](/liquid-silicon/). Données et code : [research.openie.dev/data/](/data/) · [Hardware Constellation](/hardware-constellation/).*

<div id="abstract" class="anchor-alias" aria-hidden="true"></div>

## Résumé

L'infrastructure logicielle du calcul accéléré a historiquement oscillé entre deux régimes fragiles : un régime *Past-Past* (`1970-2015`), qui traite le matériel comme une puce fixe allant chercher des instructions et l'état persistant comme des flux d'octets sérialisés, et un régime *Past-Present* (`2020-2026`), qui enveloppe les sockets historiques des systèmes d'exploitation et les tubes réseau à l'intérieur d'accélérateurs virtuels ordonnancés par un coordinateur. L'audit de l'émulation initiale de silicium virtuel de Phase 1 (`vSilicon`) révèle pourquoi l'imitation de puces sur un réseau standard échoue en algèbre linéaire dense : alors que les stratégies creuses à vecteur d'état et pilotées par événements l'ont emporté sur `2 / 9` charges évaluées (`vQPU` de `79,365×` sur des circuits structurés à faible intrication et `vSNN` de `1.1×`), les stratégies matricielles denses ont accusé un retard de `3.4×` à `40×` face aux circuits intégrés spécifiques à une application (`ASIC`) monolithiques, car le routage de dépendances systoliques à grain fin à travers des sauts Transmission Control Protocol (`TCP`) de `20 µs` et des files de désérialisation du noyau viole les bornes inférieures de latence d'évitement des communications.

Cet article présente **Liquid Silicon** (`waios-liquid`), une architecture d'exécution *Future-Present* dans laquelle le calcul cesse d'imiter une topologie de puce statique pour s'écouler sous la forme d'un morphisme mathématique confluent et exact au bit près (`H_proc = 0`) qui remodèle processeurs hétérogènes, hiérarchies mémoire et représentations algébriques autour de la charge active. En réunissant six leviers physiques (liaison sans copie en mémoire à un seul niveau en `2.92-5.07 ns`, métamorphose d'opérateurs par tables de correspondance sous-bit et papillon de Givens pythagoricien exact procurant une réduction arithmétique `> 227×` en dimension `4,096`, solidification à chaud à l'exécution en **Liquid Mill Cores** offrant une accélération de latence de `33.1×-53.0×` et une réduction d'énergie de `33.3×-50.1×` étendue aux poids réels entraînés `Qwen3-8B` et `Bonsai-1.7B` ainsi qu'à la plasticité entière en ligne `Titans` par adaptation de faible rang (`LoRA`), spéculation causale $K = 4$ bornée par capacités avec validation effective en `3.45-4.61 µs`, superposition orthogonale des ressources en six dimensions atteignant une densité d'hôtes de `4.00×`, et composition de substrats multi-physiques), nous évaluons Liquid Silicon sur **sept substrats exacts au bit près** (`18` liasses de reçus signées `Ed25519`) : un quorum matériel simultané à quatre fournisseurs unissant `Apple M3 Ultra` (`Metal`), Advanced Micro Devices (`AMD`) `Zen 5` (`Radeon 8060S` Vulkan), `NVIDIA` (`Blackwell` Vulkan) `Jetson Thor` et `Qualcomm QCM6490` (`Adreno 643` Vulkan), `seL4 Microkit 2.1.0` démarré à froid sur métal nu (micrologiciel compagnon `Arm Cortex-M55`), des capsules portables `wasm32-wasip1`, et un élément de traitement au niveau transfert de registres (`RTL`) en `Verilog-2005` sans multiplieur (`liquid_silicon_pe`, `81,431` cellules synthétisées en semi-conducteur métal-oxyde complémentaire (`CMOS`), `512 / 512` voies `Icarus Verilog` exactes au bit près), accompagnés d'une téléportation désagrégée inter-fournisseurs du cache clé-valeur (`KV`) du pré-remplissage au décodage sur `Qwen3-8B` (`31.74×` moins de joules de décodage en périphérie sur `QCM6490`). L'intégralité des **`10` théorèmes mathématiques, de plasticité, de découplage `KV`, `RTL`, de conservation énergétique et de quorum byzantin** est vérifiée par machine de manière constructive en `Lean 4.36.0` sans axiome du choix (`0` `sorry`, `0` `Classical.choice`).

**En termes simples**

1. Faire passer un réseau d'ordinateurs ordinaires pour une unique puce matricielle câblée à travers des tubes réseau lents de système d'exploitation échoue lourdement (`3.4×-40×` plus lent), parce que copier et dépaqueter les messages aux frontières du système d'exploitation prend plus de temps que le calcul mathématique lui-même.
2. Plutôt que d'imiter des plans de puces figés, Liquid Silicon transforme la structure mathématique et élimine la taxe de copie du système d'exploitation : les nouvelles tâches s'exécutent une première fois sur un modèle général, se compilent automatiquement et s'auto-vérifient en quelques millisecondes sous forme de minuscules noyaux rapides ("Liquid Mill Cores"), s'adaptent en ligne via des surcouches entières `LoRA` bornées sans recompiler la mémoire en lecture seule, et pré-calculent les étapes suivantes probables avant même l'arrivée de l'entrée finale.
3. Mis à l'épreuve sur **sept substrats exacts au bit près** (quatre fondeurs concurrents `Apple`, `AMD`, `NVIDIA` et `Qualcomm`, un micronoyau à capacités sur métal nu `seL4`, `WebAssembly` (`WASM`) et des portes matérielles `CMOS` synthétisées en `Verilog-2005` comptant `81,431` cellules), chaque substrat produit exactement la même sortie cryptographique bit pour bit (`0` bit de dérive), accélère les charges chaudes de `33×-53×`, téléporte l'état `KV` réel de pré-remplissage de `Qwen3-8B` depuis `Apple M3 Ultra` vers `AMD Zen 5` (`5,910 tok/s`) ou `Qualcomm QCM6490` (`31.74×` moins de joules de décodage en périphérie), et scelle `18` liasses de reçus matériels `Ed25519` appuyées par `10` preuves `Lean 4.36.0` sans axiome du choix.

<div id="terms-and-evidence-labels" class="anchor-alias" aria-hidden="true"></div>

## Termes et étiquettes de preuve

<ul id="terms">
<li>ASIC, CPU, GPU, NPU, TPU, LPU, RDU, IPU, DPU, QPU, SNN, MCU, FPGA, CGRA, SoC : circuit intégré spécifique à une application, unité centrale de traitement, processeur graphique, unité de traitement neuronal, unité de traitement tensoriel, unité de traitement du langage, unité de flux de données reconfigurable, unité de traitement de l'intelligence, unité de traitement de données, unité de traitement quantique, réseau de neurones impulsionnels, microcontrôleur, réseau de portes programmables in situ, réseau reconfigurable à gros grain et système sur puce</li>
<li>POSIX, VFS, TCP, UDP, HTTP, IP, WAN, LAN, RPC, IPC, ABI, API, CLI, UI, HTML, JSON : Portable Operating System Interface, système de fichiers virtuel, Transmission Control Protocol, User Datagram Protocol, Hypertext Transfer Protocol, Internet Protocol, réseau étendu, réseau local, appel de procédure distante, communication inter-processus, interface binaire d'application, interface de programmation d'application, interface en ligne de commande, interface utilisateur, HyperText Markup Language et JavaScript Object Notation</li>
<li>ISA, ARM64, SIMD, SIMT, VLIW, MIMD, BSP, NoC, DMA, IOMMU, SMMU, VT, PMIC : architecture de jeu d'instructions, architecture Arm 64 bits, instruction unique et données multiples, instruction unique et fils multiples, mot d'instruction très long, instructions multiples et données multiples, parallélisme synchrone par blocs (bulk synchronous parallel), réseau sur puce, accès direct à la mémoire, unité de gestion mémoire d'entrée-sortie, Arm System Memory Management Unit (`SMMUv3`), Virtualization Technology for Directed I/O (`VT-d`) et circuit intégré de gestion de l'alimentation</li>
<li>SRAM, DRAM, HBM, UMA, DDR, LPDDR, ROM, XIP, CXL, RDMA, PCIe, OAM, NVSHMEM : mémoire vive statique, mémoire vive dynamique, High Bandwidth Memory (`HBM3e`), architecture mémoire unifiée, mémoire à débit de données double (`DDR5`, `LPDDR5`), mémoire morte, exécution sur place (execute-in-place), Compute Express Link, accès direct à la mémoire à distance, Peripheral Component Interconnect Express, Open Accelerator Module et bibliothèque NVIDIA OpenSHMEM</li>
<li>CMOS, ReRAM, TCAM, DIMC, CPO, OFDMA, ICA, MPK, DSL, ILP, DP, GEMM, FLOPS, TOPS, ECC, SDC : semi-conducteur métal-oxyde complémentaire, mémoire vive résistive (`L-Si`), mémoire adressable par le contenu ternaire, calcul numérique en mémoire, optique co-encapsulée (co-packaged optics), accès multiple par répartition orthogonale de la fréquence, Intelligent Compute Architecture, Mirage Persistent Kernel, langage dédié, programmation linéaire en nombres entiers, programmation dynamique, multiplication générale de matrices, opérations en virgule flottante par seconde, téra-opérations par seconde, mémoire à code correcteur d'erreurs et corruption silencieuse de données</li>
<li>LLM, AI, HPC, FHE, KV, MLA, MoE, ONNX, MCP, WASM, WGSL, RADV, SPIR : grand modèle de langue, intelligence artificielle, calcul haute performance, chiffrement entièrement homomorphe, cache d'attention clé-valeur, attention latente multi-têtes, mélange d'experts, Open Neural Network Exchange, Model Context Protocol, WebAssembly, WebGPU Shading Language, pilote Vulkan Mesa Radeon et Standard Portable Intermediate Representation (`SPIR-V`)</li>
<li>WAIOS, SLS, ZC1, JOUARENA, CALM, ACI, CRDT, BFT, RRNS, LUT, LUT4, LUT6, BPW, MAC, T-MAC, HV, DAG : Hardware-Invariant Operating Substrate (`waiOS`), mémoire à un seul niveau, format d'étendue sans copie version 1 (`WAIOS-SLS-ZC1`, signature `WSLSZC01`), arène de capacités atomique aux pannes, Consistency As Logical Monotonicity, propriétés de demi-treillis associatif-commutatif-idempotent, type de données répliqué sans conflit, tolérance aux pannes byzantines, système de numération résiduelle redondant, table de correspondance (`SIMD-LUT4`, `JouleBit-LUT6`), bits par poids, multiplication-accumulation, multiplication-accumulation ternaire par table de correspondance, hypervecteur (`BinaryHV`) et graphe orienté acyclique</li>
<li>PD, TCB, CDT, MCS, CapDL, EL0, CNTPCT, WLIQP2P1, WLIQCLU1, WLIQKV01, WAIOSZM1 : domaine de protection, base informatique de confiance (ou bloc de contrôle de fil d'exécution dans le contexte du retypage d'objets `seL4`), arbre de dérivation de capacités (Capability Derivation Tree), ordonnancement à criticité mixte, Capability Distribution Language, Exception Level 0, registre physique de compteur-temporisateur Arm (`CNTPCT_EL0`), signature filaire de maillage pair à pair sans copie, signature filaire de grappe à quatre fournisseurs, signature filaire de cache `KV` entier désagrégé et signature de trame de maillage sans copie</li>
<li>RTL, DFF, DSP48, GGUF, LoRA, SLA, WASM32, RO, M55 : niveau transfert de registres (`Verilog-2005`), bascule D (D-type flip-flop), tranche de multiplication Xilinx `DSP48`, conteneur de poids quantifiés GPT-Generated Unified Format (`Q4_K_M`, `Q1_0`), adaptation de faible rang (`PlasticMillCoreOverlay`), accord de niveau de service, WebAssembly 32 bits (`wasm32-wasip1`), permission mémoire en lecture seule et cœur de microcontrôleur Arm `Cortex-M55`</li>
<li>BLAKE3, SHA, XNU, AMU, RAPL, TI, INA238, DC, RTT, TTFT, QCM6490, FP32, FP16, FP8, BF16, FPU, Q24, ULP, SM, PASS, LIQ : hachage cryptographique 256 bits `BLAKE3`, Secure Hash Algorithm (`SHA-256`), noyau hybride de macOS (`XNU`), compteurs d'énergie Apple Activity Monitor Unit, compteurs d'énergie intégrés Running Average Power Limit, Texas Instruments (moniteur numérique de puissance de précision `INA238`), courant continu, temps d'aller-retour, temps jusqu'au premier token, SoC périphérique Qualcomm `QCM6490`, virgule flottante sur 32, 16 et 8 bits, Brain Floating Point 16, unité en virgule flottante, anneau signé en virgule fixe 40.24, unité à la dernière position, multiprocesseur de flux, statut de vérification réussie et préfixe des réfutateurs Liquid Silicon (`LIQ-F1` à `LIQ-F6`)</li>
<li>AMD, NVIDIA, AGX, WSE, HC1, CMU, CUDA, ROCm, HVM, ACF, UTF, POST, GET, KB, MB, GB, TB : Advanced Micro Devices, calcul accéléré NVIDIA, famille de modules Jetson `AGX`, Cerebras Wafer-Scale Engine, puce d'inférence à mémoire morte par masque Taalas `HC1`, Carnegie Mellon University, Compute Unified Device Architecture, plateforme Radeon Open Compute, Higher-Order Virtual Machine (`HVM2`), Enfabrica Accelerated Compute Fabric (`ACF-S`), Unicode Transformation Format (`UTF-8`), méthodes HTTP `POST` et `GET`, kilooctet, mégaoctet, gigaoctet et téraoctet</li>
</ul>

Chaque grandeur quantitative de cette étude porte une étiquette explicite d'épistémologie de source, et chaque mesure énergétique relève de l'une de quatre classes strictement orthogonales de télémétrie (`measured_j ⊥ reported_j ⊥ est_j ⊥ unmetered`) qui ne sont jamais additionnées d'une classe à l'autre :

| Étiquette | Portée épistémique |
|---|---|
| **Projection** | Un scénario prospectif ou une borne analytique conditionnés par des hypothèses explicites de passage à l'échelle |
| **Company-reported** | Une métrique de débit, d'efficacité ou d'architecture annoncée par un fournisseur de matériel ou d'infonuagique sans audit externe indépendant |
| **Filed** | Une publication légale dans un registre public audité de réglementation ou de commande publique |
| **Literature / Reported** | Une mesure évaluée par les pairs ou issue d'une prépublication d'archive, rapportée par des chercheurs externes sur leur propre banc d'évaluation |
| **Measured** | Une trace d'exécution déterministe, un chronométrage mural ou un relevé d'énergie issu d'artefacts reproductibles d'Open Interface Engineering (`Signed Provenance · Self-Checked`). La télémétrie énergétique sépare strictement `measured_j` (shunt physique externe sur rail ou capteur de puissance carte, tel que `TI INA238` sur NVIDIA Jetson AGX Thor ou la télémétrie `PMIC` `qcom-battmgr` sur Qualcomm `QCM6490`), `reported_j` (compteurs matériels d'énergie sur puce, tels que Linux `RAPL` + `amdgpu hwmon` sur AMD Zen 5 ou `XNU AMU` sur Apple Silicon), `est_j` (modèles analytiques explicites de coût unitaire) et `unmetered` (exactitude au bit près, nombres de cycles ou preuves formelles noyau avec `board_metered: false`) |

---

<div id="1-temporal-diagnosis--why-chip-imitation-over-legacy-operating-pipes-fails" class="anchor-alias" aria-hidden="true"></div>

## 1. Diagnostic temporel : pourquoi l'imitation de puces sur d'anciens tubes d'exploitation échoue

Les architectures informatiques des cinq dernières décennies se répartissent en trois régimes temporels distincts selon la manière dont elles couplent l'intention mathématique, l'état du système d'exploitation et l'exécution sur silicium [1, 2] :

| Régime temporel | Hypothèse architecturale centrale | Substrat représentatif (`1970-2026`) | Goulet d'étranglement structurel |
|---|---|---|---|
| **1 · Past-Past** (`1970-2015`) | Le matériel est un objet fixe cherchant des instructions ; l'état persistant est un fichier plat d'octets | Extraction d'instructions de von Neumann, flux `POSIX` `VFS`, noyaux `C` monolithiques, `ISA` et bibliothèques `GPU` verrouillés par fournisseur | `90%-99%` de l'énergie du silicium dépensée en extraction d'instructions, navettes registres/HBM et taxe de désérialisation à froid `POSIX` de `22,029×-31,532×` (`85.34-111.73 µs` contre `2.92-5.07 ns` en liaison sans copie ; `Measured` [2]) |
| **2 · Past-Present** (`2020-2026`) | Envelopper d'anciens processus `POSIX` et sockets `TCP` dans des ordonnanceurs distribués ou des émulateurs de puces virtuelles | Orchestrateurs de conteneurs, adaptateurs `GPU`-sur-`IP`, serveurs d'inférence multi-processus et `vSilicon` de Phase 1 routé par coordinateur | Imiter des fils systoliques sur puce à travers des sockets `TCP` à `20 µs` et un encadrement hôte `JSON`/`RPC` se heurte aux bornes inférieures de latence d'évitement des communications, accusant un retard de `3.4×-40×` sur le silicium `ASIC` natif en calcul matriciel dense (`Measured`) |
| **3 · Future-Present** (`Liquid Silicon`) | Le calcul est un morphisme confluent (`H_proc = 0`) ; la spécialisation matérielle est une transition d'exécution en millisecondes | Étendues sans copie `WAIOS-SLS-ZC1`, méganoyaux persistants inter-tissus, **Liquid Mill Cores** à l'exécution, capacités `seL4` et spéculation causale $K = 4$ | Sérialisation logicielle historique et friction de lancement de noyau éliminées ; borné par la propagation physique dans les conducteurs, la bande passante mémoire et les limites de Landauer et Margolus-Levitin [3, 4] |

<div id="11-candid-post-mortem-of-phase-1-virtual-silicon-2--9-wins-vs-3440-dense-deficit" class="anchor-alias" aria-hidden="true"></div>

### 1.1 Autopsie sans détour du silicium virtuel de Phase 1 (`2 / 9` victoires contre un déficit dense de `3.4×-40×`)

La Phase 1 de l'étude sur le silicium virtuel d'Open Interface Engineering posait une question *Past-Present* : *une grappe de serveurs courants peut-elle imiter treize accélérateurs spécialisés à l'état solide (`TPU`, `LPU`, `WSE`, `RDU`, `QPU`, `SNN` et architectures apparentées) sur un réseau standard ?* L'évaluation empirique sur neuf familles de stratégies a livré un partage net et instructif (`Measured`) :

1. **Là où `vSilicon` de Phase 1 l'a emporté (`2 / 9` stratégies).** Sur la simulation de circuits à faible intrication (`vQPU`) et les graphes impulsionnels creux pilotés par événements (`vSNN`), le routage algébrique défini par logiciel a surpassé l'exécution généraliste de référence de **`79,365×`** (compression par réseaux de tenseurs et vecteurs d'état de `vQPU` face à l'évolution matricielle dense naïve) et de **`1.1×`** (saut d'événements de `vSNN`), car la parcimonie algorithmique contournait entièrement le travail exponentiel ou celui des neurones silencieux.
2. **Là où `vSilicon` de Phase 1 a perdu (`7 / 9` stratégies denses, en retrait de `3.4×-40×`).** Chaque fois que la Phase 1 tentait d'émuler un `TPU` systolique monolithique ou un `LPU` en flux continu sur des multiplications matricielles denses en virgule flottante en $O(N^2)$ réparties entre travailleurs `TCP` routés par un coordinateur, le débit par watt et la latence de queue accusaient un retard de `3.4×` à `40×` par rapport au silicium natif.

Le mécanisme d'échec obéit aux bornes inférieures d'évitement des communications établies par Ballard, Demmel, Holtz et Schwartz [5]. La multiplication générale distribuée de matrices denses (`GEMM`) de dimension $N$ sur $P$ processeurs disposant chacun d'une mémoire locale rapide de taille $M$ impose un volume minimal de mots transférés $W_{\text{min}}$ et un nombre minimal de messages de synchronisation $S_{\text{min}}$ :

$$
W_{\text{min}} = \Omega\!\left(\frac{N^3}{P\sqrt{M}}\right), \qquad S_{\text{min}} = \Omega\!\left(\frac{N^3}{P M^{3/2}}\right)
$$

Sur un `ASIC` monolithique, la latence des pistes sur puce entre cellules systoliques adjacentes est inférieure à la nanoseconde (`~0.1-0.5 ns`) pour quelques femtojoules par bit. Sur une boucle *Past-Present* `POSIX` + `TCP` routée par coordinateur, chaque message de synchronisation subit `~20 µs` de traversée des sockets du noyau (`40,000×` plus lent que sur puce), un rebond par coordinateur centralisé, des blocages globaux `BarrierSync` et des copies de tampons `UTF-8`/`JSON` ou sur le tas. Imiter des circuits denses figés à travers des conduites logicielles lentes ne peut pas battre des circuits denses figés.

<div id="12-four-testable-hypotheses-for-the-phase-transition-to-liquid-silicon" class="anchor-alias" aria-hidden="true"></div>

### 1.2 Quatre hypothèses réfutables pour la transition de phase vers Liquid Silicon

**Liquid Silicon** renverse la question : plutôt que d'imiter des puces figées, le calcul s'exprime comme un morphisme sans instructions et exact au bit près (`H_proc = 0`) qui attaque précisément les surfaces où le silicium fixe associé au logiciel historique gaspille `90%-99.9%` de la latence murale et de l'énergie. Nous mettons à l'épreuve quatre hypothèses réfutables (`H1` à `H4`) par ordre croissant tout au long de cet article :

- **`H1` (hypothèse du méganoyau persistant à impédance nulle) :** l'élimination de la désérialisation `POSIX` (`WAIOS-SLS-ZC1`), des files de lancement CPU-vers-GPU et des allers-retours intermédiaires en `HBM` au sein de méganoyaux persistants en SRAM CPU/GPU procure une accélération de latence multi-paradigmes de bout en bout `> 50×` avec `0` bit de divergence de sortie entre fournisseurs (`H_proc = 0`).
- **`H2` (hypothèse de solidification à chaud en Liquid Mill Cores) :** distiller à l'exécution les traces neuronales ou denses à froid en **Liquid Mill Cores** sous-bit `SIMD-LUT4` + papillon pythagoricien exact vérifiés par réfutateurs procure des réductions de latence et de joules `> 30×` lors des appels suivants, sans refabrication matérielle.
- **`H3` (hypothèse de spéculation causale Future-Present) :** pré-évaluer $K = 4$ branches de continuation confluentes à l'intérieur de sous-réserves en microjoules `Cinder` isolées par capacités pendant l'arrivée de l'entrée amont abaisse la latence effective de validation sous `5 µs` tout en préservant la conservation entière exacte `I1` des microjoules lors de la récupération `WorldCommit`.
- **`H4` (hypothèse du quorum confluent à quatre fournisseurs et de la superposition 6D) :** combiner la réplication mémoire `2.5D` de Demmel (réduction des messages d'un facteur $c^{3/2}$), la convergence d'état pair à pair par demi-treillis supérieur `CALM` (`0` barrière globale) et le placement de ressources `OFDMA` en six dimensions unit quatre fournisseurs concurrents de silicium (`Apple`, `AMD`, `NVIDIA`, `Qualcomm`) et des domaines de protection `seL4` sur métal nu à `0` bit de dérive, tout en réparant toute défaillance byzantine d'un nœud unique en zéro réessai.

![Diagramme architectural en trois ères opposant le silicium fixe Past-Past et la désérialisation en flux d'octets POSIX, les surcouches de puces à coordinateur TCP Past-Present se heurtant aux murs de latence de Demmel, et Liquid Silicon Future-Present combinant étendues sans copie WAIOS-SLS-ZC1 à 2,92 ns, méganoyaux papillon persistants en SRAM, Liquid Mill Cores à chaud et spéculation causale K=4.](/figures/liquid-silicon/temporal-phase-transition.svg)

*Figure 1. Transition de phase architecturale entre Past-Past (fichiers d'octets `POSIX` + `ISA` fixes) et Past-Present (surcouches de puces à coordinateur `TCP`) vers Liquid Silicon Future-Present (`waios-liquid`). Une [copie PNG](/figures/liquid-silicon/temporal-phase-transition.png) est fournie.*

---

<div id="2-global-survey-of-adjacent-pioneers-and-structural-gaps" class="anchor-alias" aria-hidden="true"></div>

## 2. Panorama mondial des travaux pionniers adjacents et lacunes structurelles

Entre 2025 et 2026, six lignées indépendantes de recherche et d'industrie ont démontré séparément certains ingrédients physiques pertinents pour Liquid Silicon, mais chacune s'est arrêtée à la frontière d'un équipement matériel propriétaire, d'un procédé de fabrication exotique ou de la dérive en virgule flottante :

| Lignée et système représentatif | Capacité démontrée (`Literature / Reported` ou `Company-reported`) | Frontière structurelle par rapport à Liquid Silicon |
|---|---|---|
| **Silicium à flux de données polymorphe à l'exécution** : NextSilicon `Maverick-2` (`ICA` en `5 nm`) [6] | Surveille la télémétrie d'exécution en direct de binaires standards C++/Python/HPC et compile dynamiquement les boucles chaudes en **Mill Cores** spatiaux sur puce, annonçant jusqu'à `6×-10×` d'accélération face aux GPU pour `< 50%` de puissance (`Company-reported`) | Confiné à une unique puce accélératrice propriétaire `PCIe`/`OAM` ; ne peut ni couvrir des flottes hétérogènes `Apple`/`AMD`/`NVIDIA`/`Qualcomm`/`MCU`, ni émettre de reçus en joules signés par capacités `seL4` |
| **Tissu spatial sans instructions** : Efficient Computer `Electron E1` [7] | Compile du C/C++ en tuiles spatiales de flux de données producteur-consommateur sans compteur ordinal ni extraction d'instructions, annonçant des réductions d'énergie de `100×-350×` par rapport aux CPU scalaires embarqués (`Company-reported`) | Cible une unique puce spatiale embarquée statique plutôt qu'une solidification à chaud à l'exécution sur des serveurs hétérogènes et SoC périphériques existants |
| **"Liquid Silicon" au niveau composant** : Zha et Li (`L-Si` / `Meltrix` / `Re-Meltrix`) [8] | Ont forgé le terme *Liquid Silicon* à l'échelle des dispositifs post-`CMOS` au moyen de matrices monolithiques `ReRAM` en $\text{HfO}_2$ dont les cellules se reconfigurent sur place entre logique, mémoire, routage et `TCAM` (`Literature / Reported`) | Exige une fabrication spécialisée sur tranche `ReRAM` au lieu d'opérer comme un tissu virtuel défini par logiciel sur du silicium commercial disponible |
| **Virtualisation temporelle de pipelines et `ROM` câblée** : `PipeRench` [9] et Taalas `HC1` [10] | `PipeRench` a virtualisé des pipelines matériels profonds par reconfiguration de bandes cycle par cycle (`Literature / Reported`) ; Taalas `HC1` a gravé les poids de `Llama-3.1-8B` dans du silicium `ROM` à masque pour `~17,000 tok/s` (`Company-reported`) | Taalas `HC1` illustre la borne supérieure de la spécialisation sans extraction au prix d'une **fluidité nulle** (changer de modèle impose un nouveau jeu de masques) ; `PipeRench` se limitait à l'échange de bandes `CGRA` sur une seule puce |
| **Méganoyaux GPU persistants et DSL de tuiles** : CMU `Mirage MPK` [11] et Stanford `ThunderKittens 2.0` [12] | `MPK` compile l'inférence LLM multi-GPU en un unique méganoyau GPU persistant avec sémaphores en mémoire périphérique (`1.2×-6.0×` face à `vLLM`/`SGLang` sur GPU identiques) ; `ThunderKittens` fusionne des opérations sur tuiles SRAM `16×16` (`Literature / Reported`) | Restreints aux piles en virgule flottante `CUDA`/`ROCm` de centre de données, sans exactitude au bit près inter-fournisseurs (`H_proc = 0`), isolation DMA `seL4` ni solidification sous-bit `LUT` |
| **Compilateurs de flottes asymétriques et réseaux confluents** : `Pathways` [13], `Alpa` [14], Lafont [15], Taelin `HVM`/`Bend` [16] | `Alpa` partitionne le parallélisme intra-opérateur et inter-opérateurs le long des falaises de bande passante ; les combinateurs d'interaction de Lafont (`1997`) et `HVM` établissent la confluence forte de Church-Rosser (`0` verrou, `0` barrière) (`Literature / Reported`) | Dépourvus du stockage à capacités sans copie `WAIOS-SLS-ZC1`, de la conservation en microjoules sur shunt/compteur matériel (`Cinder`) et de l'identité au bit près vérifiée sur quatre fournisseurs GPU/MCU |

<div id="21-rack-scale-optical-disaggregation-memory-fabrics-and-confluent-reduction" class="anchor-alias" aria-hidden="true"></div>

### 2.1 Désagrégation optique à l'échelle de la baie, tissus mémoire et réduction confluente

Au-delà des noyaux de calcul, trois mutations d'infrastructure intervenues en 2025-2026 redéfinissent ce qu'une puce virtuelle définie par logiciel peut adresser à travers des baies physiques :

1. **Interposeurs optiques et optique co-encapsulée (`CPO`).** Des systèmes tels que *Photonic Fabric* de Celestial AI et les interposeurs optiques tridimensionnels `Passage` de Lightmatter (`> 200 Tbps` de bande passante agrégée de bissection, `Company-reported`) aplanissent la latence d'accès mémoire à l'échelle de la baie en découplant les puces de calcul des piles `HBM` co-localisées.
2. **Réseaux directs à sémantique mémoire et désagrégation centrée sur le cache `KV`.** Les ponts `CXL.mem`-vers-Ethernet (tissu mémoire `Enfabrica ACF-S` à `3.2 Tbps` annonçant des réductions de `TTFT` de `89.6%` sur des réservoirs `DRAM` sans processeur hôte, `Company-reported`), le service désagrégé centré sur le cache `KV` (`Mooncake` [17]) et le regroupement hétérogène pair à pair `RDMA`-sur-`Thunderbolt` (maillages locaux de classe `Exo`) montrent que la capacité mémoire (`$/GB`) et le débit matriciel (`$/TOPS`) n'ont plus à être achetés selon un rapport rigide au sein d'un boîtier unique.
3. **La confluence forte comme élimination des verrous distribués.** Dans les combinateurs d'interaction de Lafont [15], toute fonction calculable se réduit à des réécritures locales sur trois types de nœuds (*Constructeurs*, *Duplicateurs* et *Effaceurs*) vérifiant la **propriété forte de Church-Rosser** : si un état $G$ se réduit en $G_1$ en une étape et en $G_2$ en une étape indépendante, les deux chemins se rejoignent en au plus une étape. Lorsqu'un graphe d'opérateurs est restreint à des anneaux d'entiers exacts (`H_proc = 0`) et à des fusions monotones d'états en demi-treillis supérieur, l'ordre de réduction ne peut pas modifier l'empreinte `BLAKE3` résultante, ce qui permet à des tuiles indépendantes réparties sur des nœuds `Apple`, `AMD`, `NVIDIA` et `Qualcomm` de s'évaluer concurremment avec zéro verrou distribué.

La synthèse de ces lignées isole la lacune exacte que comble Liquid Silicon : réunir simultanément *la spécialisation de noyaux sans extraction de style Taalas*, *la solidification à chaud des points chauds d'exécution de style NextSilicon*, *la résidence en SRAM sans lancement de style Mirage/ThunderKittens* et *la confluence sans verrou de style Lafont/CALM* sur du silicium commercial courant `Apple`, `AMD`, `NVIDIA`, `Qualcomm` et `Arm` sur métal nu, avec un accord déterministe à `0` bit près.

---

<div id="3-six-physical-levers-of-the-liquid-silicon-architecture" class="anchor-alias" aria-hidden="true"></div>

## 3. Six leviers physiques de l'architecture Liquid Silicon

<div id="31-lever-1--collapsing-the-31532-deserialization-and-kernel-launch-tax" class="anchor-alias" aria-hidden="true"></div>

### 3.1 Levier 1 : abolir la taxe de désérialisation et de lancement de noyau de `31,532×`

Même un accélérateur de plusieurs kilowatts exécutant des piles d'inférence conventionnelles `Linux + Python` consacre une fraction prépondérante de sa latence murale à `batch = 1` aux files d'attente de lancement hôte-vers-périphérique, aux transitions `ioctl`, aux lectures de fichiers `POSIX` et aux allers-retours intermédiaires en `HBM`. Liquid Silicon monte directement les opérateurs sous forme d'étendues immuables scellées par `BLAKE3` au sein de la mémoire à un seul niveau `WAIOS-SLS-ZC1` (`WSLSZC01`), abaissant la latence de liaison à froid d'un tenseur de `41,824 B` de `91.98 µs` à **`2.92 ns` (accélération de `31,532×`, `0` octet alloué sur le tas)** sur Apple Silicon (`Measured` [2]). Des travailleurs de tuiles persistants sur les cœurs CPU, les groupes de travail `WGSL` `Metal`/`Vulkan` et les domaines de protection `seL4` demeurent résidents en continu sur des tampons circulaires épinglés, remplaçant les appels système de lancement de noyau par des notifications de ligne de cache ou de sonnette inférieures à la microseconde.

<div id="32-lever-2--algebraic-operator-morphing-simd-lut4--exact-pythagorean-givens-butterfly" class="anchor-alias" aria-hidden="true"></div>

### 3.2 Levier 2 : métamorphose algébrique d'opérateurs (`SIMD-LUT4` + papillon de Givens pythagoricien exact)

Plutôt que d'exécuter par force brute $2N^2$ multiplications-accumulations en virgule flottante à chaque projection dense, Liquid Silicon transforme simultanément la complexité algébrique de l'opérateur et la largeur en bits de sa représentation :

$$
G_{\text{alg}}(N) = \underbrace{\frac{2N^2}{3N\log_2 N}}_{\text{Butterfly vs. Dense } (227.56\times \text{ at } N = 4096)} \times \underbrace{\frac{16\text{ bits}}{0.461\text{ BPW}}}_{\text{WAIOS SIMD-LUT4 } (34.71\times \text{ bandwidth})} \times \underbrace{\frac{O(N)}{O(1)}}_{\text{BinaryHV Associative Recall}}
$$

Pour garantir **`0` bit de dérive inter-fournisseurs (`H_proc = 0`)** à travers `Metal`, `RADV Vulkan`, `NVIDIA Vulkan`, `Turnip Adreno Vulkan` et les CPU `no_std` sur métal nu sans dérive transcendante trigonométrique (écarts d'`ULP` sur `sin`/`cos`), `ExactButterflyOperator` restreint le brassage orthogonal structuré à **huit triplets pythagoriciens entiers canoniques de Givens** $(a, b, c) \in \{(3,4,5), (4,3,5), (5,12,13), (12,5,13), (8,15,17), (7,24,25), (20,21,29), (9,40,41)\}$ vérifiant $a^2 + b^2 = c^2$. Pour tout couple d'entiers $(x, y) \in \mathbb{Z}^2$, l'application de Givens non mise à l'échelle $(u, v) = (ax - by,\; bx + ay)$ vérifie la préservation quadratique exacte de la norme $L_2$ sur $\mathbb{Z}$ :

$$
u^2 + v^2 = (ax - by)^2 + (bx + ay)^2 = (a^2 + b^2)(x^2 + y^2) = c^2(x^2 + y^2)
$$

Au sein de `liquid_butterfly.wgsl`, une projection ternaire `T-MAC` `512 × 512` et l'ensemble des $\log_2(512) = 9$ couches papillon de Givens pythagoriciennes fusionnent en une unique expédition de calcul GPU opérant intégralement dans la `SRAM` de groupe de travail sur puce (`var<workgroup> smem: array<i32, 512>`, **`0` aller-retour intermédiaire vers `HBM` ou `DRAM`**).

<div id="33-lever-3--live-runtime-solidification-into-liquid-mill-cores" class="anchor-alias" aria-hidden="true"></div>

### 3.3 Levier 3 : solidification à chaud à l'exécution en "Liquid Mill Cores"

En unissant la spécialisation à l'exécution des points chauds et la compilation descendante déterministe (`waios-compile` + `ib_vsilicon::Composer`), les tâches froides ou inédites s'exécutent une première fois sur un chemin dense de haute capacité ($E_{\text{cold}}$), après quoi l'environnement d'exécution extrait la trace déterministe de l'opérateur, compile un **Liquid Mill Core** compact combinant `SIMD-LUT4` et `ExactButterflyOperator` ($E_{\text{distill}}$), vérifie les réfutateurs de postconditions comportementales sur des témoins réservés, et monte de façon atomique l'étendue `WAIOS-SLS-ZC1` obtenue. Sur $N \ge 2$ appels ($N = n_{\text{tail}} + 2$), l'énergie cumulée bat strictement l'exécution dense statique dès lors que :

$$
E_{\text{cold}} + E_{\text{distill}} + (N - 1)\,E_{\text{mill}} < N \cdot E_{\text{cold}} \iff E_{\text{distill}} + (N - 1)\,E_{\text{mill}} < (N - 1)\,E_{\text{cold}}
$$

<div id="34-lever-4--future-present-causal-speculation-and-demmel-25d-confluence" class="anchor-alias" aria-hidden="true"></div>

### 3.4 Levier 4 : spéculation causale Future-Present et confluence `2.5D` de Demmel

La propagation électromagnétique physique obéit à $v \approx 2 \times 10^8\text{ m/s}$ (`~5 µs/km` dans la fibre optique), imposant des latences d'aller-retour longue distance de `40-250 ms` aux appels distants vers des `ASIC` infonuagiques. Liquid Silicon masque localement la latence d'arrivée amont grâce à la **spéculation causale Future-Present** :

1. **Pré-évaluation de $K = 4$ branches bornée par capacités.** Tandis que les tokens partiels, trames de capteurs ou octets de contexte `/v1/liquid/prefill` arrivent encore en flux, l'environnement d'exécution subdivise une réserve racine en microjoules `Cinder` $R_0$ entre $K = 4$ bacs à sable spéculatifs isolés ($4g \le R_0$), pré-évaluant les $K$ meilleures continuations confluentes ($s_0, s_1, s_2, s_3 \le g$).
2. **Échange de pointeur `WorldCommit` et récupération exacte `I1`.** Lorsque le déclencheur final arrive, si la continuation $k^*$ correspond, la validation se réduit à un échange en nanosecondes de descripteur de capacité `WAIOS-SLS-ZC1` (`1.58-4.61 µs` de validation de bout en bout), tandis que les arènes spéculatives non retenues subissent un effacement à zéro (`zero_and_free`) et que les microjoules non dépensés retournent à la réserve racine :

$$
R_{\text{final}} + \sum_{k=0}^{3} s_k = \left(R_0 - 4g + \sum_{k=0}^{3}(g - s_k)\right) + \sum_{k=0}^{3} s_k = R_0
$$

3. **Réplication `2.5D` de Demmel + maillage en demi-treillis `CALM`.** Sur les grappes multi-nœuds, la réplication d'étendues immuables `SLS` adressées par `BLAKE3` sur $c$ nœuds riches en mémoire réduit les messages de synchronisation d'un facteur $c^{3/2}$ ($c = 4 \implies 8\times$ moins de messages [5]), tandis que les mises à jour d'état pair à pair `WLIQP2P1` fusionnent via un demi-treillis `CALM` associatif, commutatif et idempotent (`ACI`, `calmMax` [18]) avec **`0` saut de coordinateur et `0` barrière globale**.

<div id="35-levers-5--6--six-dimensional-ofdma-superimposition-virtual-foundry-and-cross-physics-composition" class="anchor-alias" aria-hidden="true"></div>

### 3.5 Leviers 5 et 6 : superposition `OFDMA` en six dimensions, fonderie virtuelle et composition multi-physique

L'allocation monolithique de GPU immobilise jusqu'à `80%` des unités de calcul durant les phases limitées par la bande passante mémoire. Liquid Silicon modélise chaque charge de travail $w$ et chaque hôte physique $h$ comme des vecteurs de ressources positifs ou nuls en six dimensions :

$$
\mathbf{r}(w) = \bigl(r_{\text{comp}},\, r_{\text{bw}},\, r_{\text{cap}},\, r_{\text{net}},\, r_{\text{joule}},\, r_{\text{therm}}\bigr) \in \mathbb{R}_{\ge 0}^6
$$

Chaque fois que des tuiles virtuelles complémentaires occupent des sous-espaces orthogonaux (par exemple en co-ordonnançant une tuile `ExactButterflyOperator` dense en calcul avec un fragment de rappel associatif `BinaryHV` de `10,000` bits limité par la capacité mémoire et un pipeline `WLIQP2P1` limité par le réseau), le moteur de placement `OFDMA` regroupe `24` tuiles d'accélérateurs virtuels sur `6` hôtes physiques (**densité d'hôtes de `4.00×`**) tout en respectant les enveloppes thermiques et en microjoules de chaque hôte :

$$
\forall h \in \{1, \dots, 6\}, \quad \sum_{w \in \mathcal{A}(h)} \mathbf{r}(w) \preceq \mathbf{C}(h)
$$

Les architectes peuvent également invoquer la **Virtual Foundry** (`Composer::search`), qui explore `33,600` triplets candidats `(Operator, PrecisionRing, BridgeLevel)` en `397-803 µs` et produit une puce virtuelle composite (`IS-Hyperion-X1-Liquid`, `17,152` `TOPS` effectifs combinant cœurs sous-bit `LUT`, unités papillon pythagoriciennes, réservoirs associatifs `BinaryHV`, tranches de vecteurs d'état `vQPU` et portes à capacités `seL4`) en **`1.08-2.80 µs`**. Aucune fonderie de semi-conducteurs ne peut fabriquer de façon monolithique sur un seul réticule physique des portes formelles à capacités à `0 pJ`, des réservoirs associatifs `UMA` cohérents de `1 TB`, des coffres `SIMD-LUT4` à `0.461 BPW`, des nuanceurs fusionnés de groupes de travail `WGSL` et des grands livres de Kulisch en microjoules signés matériellement ; Liquid Silicon les compose en une unique puce virtuelle sans instructions.

<div id="36-zero-retry-fault-healing-rrns-six-moduli-code--3-of-4-byzantine-quorum" class="anchor-alias" aria-hidden="true"></div>

### 3.6 Auto-réparation des fautes sans réessai (code `RRNS` à six modules + quorum byzantin `3-of-4`)

Opérer à travers des nœuds hétérogènes grand public, périphériques et de stations de travail dépourvus de mémoire à code correcteur d'erreurs (`ECC`) de centre de données exige une protection déterministe à la fois contre les inversions de bits `SRAM` sur une voie et contre la corruption silencieuse de nœuds (`SDC`) :

1. **Localisation intra-nœud des fautes en un cycle par `RRNS`.** Les accumulateurs scalaires et étiquettes de contrôle sont encodés sur six modules premiers entre eux deux à deux $\mathcal{M} = \{251, 253, 255, 256\} \cup \{241, 247\}$, couvrant une dynamique utile à quatre canaux $M_{\text{data}} = 251 \times 253 \times 255 \times 256 = 4{,}145{,}475{,}840$ assortie de deux modules redondants de parité (`241`, `247`) qui localisent et réparent tout canal résiduel unique corrompu en une seule passe (`0` réessai).
2. **Quorum d'empreintes `BFT` `3-of-4` inter-fournisseurs.** Comme les quatre fournisseurs de silicium vérifient `H_proc = 0` (`d_Apple = d_AMD = d_NVIDIA = d_Qualcomm = d^*`), le sélecteur déterministe `bftQuorum4(d_0, d_1, d_2, d_3)` recouvre `some d^*` dès lors qu'au plus un nœud fournisseur subit une défaillance byzantine arbitraire ou une corruption silencieuse de données :

$$
\forall d^*, r \in \mathbb{N}, \quad \operatorname{bftQuorum4}(r, d^*, d^*, d^*) = \operatorname{bftQuorum4}(d^*, r, d^*, d^*) = \operatorname{bftQuorum4}(d^*, d^*, r, d^*) = \operatorname{bftQuorum4}(d^*, d^*, d^*, r) = \operatorname{some}(d^*)
$$

Les grappes conventionnelles en virgule flottante ne peuvent pas procéder à un vote exact par empreinte entre fournisseurs, car des écarts d'arrondi de `1-4 ULP` rendent l'empreinte de sortie de chaque fournisseur distincte même en l'absence de faute matérielle.

---

<div id="4-choice-free-lean-4360-mechanization-and-bare-metal-sel4--cortex-m55-containment" class="anchor-alias" aria-hidden="true"></div>

## 4. Mécanisation en `Lean 4.36.0` sans axiome du choix et confinement sur métal nu `seL4` / `Cortex-M55`

<div id="41-ten-constructive-theorems-liquidsiliconbutterflyandspeculativecinderlean" class="anchor-alias" aria-hidden="true"></div>

### 4.1 Dix théorèmes constructifs (`LiquidSiliconButterflyAndSpeculativeCinder.lean`)

À travers la Phase 3, la Phase 4, la Phase 5 et la Phase 6, chaque invariant algébrique, thermodynamique, de tolérance aux pannes, de plasticité en ligne, de découplage `KV` désagrégé et de synthèse au niveau portes en `Verilog-2005` de `waios-liquid` (`#![no_std]`, `#![forbid(unsafe_code)]`) est vérifié de manière constructive par **`10` théorèmes** en `Lean 4.36.0` (`WaiosProofs/LiquidSiliconButterflyAndSpeculativeCinder.lean`) avec **`0` `sorry`, `0` `Classical.choice` et `0` `Quot.sound`** :

| Identifiant du théorème | Énoncé formel vérifié en `Lean 4.36.0` | Empreinte axiomatique |
|---|---|---|
| `pythagorean_rotations_all_eight_exact` | Les `8` triplets canoniques de Givens `(3,4,5)..(9,40,41)` vérifient `a^2 + b^2 = c^2` | `[]` (`0` axiome) |
| `pythagorean_givens_norm_exact` | $\forall a,b,c,x,y \in \mathbb{Z}$, $a^2+b^2=c^2 \implies (ax-by)^2 + (bx+ay)^2 = c^2(x^2+y^2)$ | `[propext]` (`0` choix) |
| `butterfly_4096_and_demmel_25d_dominance` | À $N=4096$, `ExactButterflyOperator` utilise `147,456` opérations contre `33,554,432` opérations denses (réduction `> 227×`) ; $c=4$ en `2.5D` réduit `800` messages de synchro à `100` (`8×`) | `[]` (`0` axiome) |
| `speculative_cinder_worldcommit_and_millcore_dominance` | Conservation exacte `I1` `rootFinal + spentTotal = root0` lors de la récupération spéculative `WorldCommit` à $K=4$ + dominance énergétique stricte des Mill Cores | `[propext]` (`0` choix) |
| `calm_semilattice_aci_zero_barrier` | `calmMax` sur `Nat` est associatif, commutatif et idempotent (`ACI`), garantissant une convergence sans verrou sous réordonnancement ou duplication arbitraires de paquets | `[]` (`0` axiome) |
| `rrns_six_moduli_pairwise_coprime_and_range` | Les `15` paires de `{241, 247, 251, 253, 255, 256}` ont $\gcd = 1$ (dynamique de `4,145,475,840`) | `[]` (`0` axiome) |
| `bft_four_vendor_quorum_heals_any_single_fault` | `bftQuorum4` répare tout emplacement fournisseur dévoyé ou victime de corruption silencieuse (`detected_byzantine_slot = 2`) en `0` réessai | `[propext]` (`0` choix) |
| `thermodynamic_heterogeneous_router_strictly_dominates_static` | Le routage `SLA` adapté en impédance (`2.56 J` sur la flotte contre `4.10 J` en statique sur `AMD Zen 5` = `1.60×` moins de joules sur `100` requêtes `SLA`) domine strictement tout hôte statique unique | `[]` (`0` axiome) |
| `plastic_lora_overlay_i64_headroom_and_rollback_exact` | L'accumulateur au pire cas de la surcouche entière `LoRA` `Titans` en ligne vaut `68,182,605,824 < i64::MAX` (marge `> 1.35 × 10^8×`) avec retour arrière `Cinder` exact en `O(1)` vers le silicium de base en lecture seule | `[]` (`0` axiome) |
| `disaggregated_prefill_decode_kv_split_exact` & `verilog_rtl_ternary_pe_matches_software_exact` | Le découplage `KV` désagrégé inter-fournisseurs `WLIQKV01` `Prefill -> Decode` égale l'exécution monolithique bit pour bit, et le module `liquid_silicon_pe` en `Verilog-2005` pipeliné à `5` étages reproduit à l'identique l'arithmétique de référence Rust | `[propext]` (`0` choix) |

<div id="42-cold-booted-bare-metal-sel4-microkit-210-aarch64-unknown-none-and-arm-cortex-m55" class="anchor-alias" aria-hidden="true"></div>

### 4.2 Démarrage à froid sur métal nu sous `seL4 Microkit 2.1.0` (`aarch64-unknown-none`) et `Arm Cortex-M55`

Pour vérifier que Liquid Silicon ne requiert aucun environnement d'exécution `POSIX`, aucun allocateur de tas et aucune mémoire partagée privilégiée accessible en écriture, la crate `#![no_std]` `waios-liquid` non modifiée a été compilée vers quatre cibles restreintes (`riscv32imac-unknown-none-elf`, `wasm32-wasip1`, `thumbv8m.main-none-eabi` et `aarch64-unknown-none`) et démarrée à froid au sein de `seL4 Microkit 2.1.0` (`crates/waios-liquid/baremetal/verify_baremetal.sh`, `Measured`) :

- **Micrologiciel `Arm Cortex-M55` (`thumbv8m.main-none-eabi`) :** compile proprement en une archive embarquée statique de `5,942,740 B` (`libliquid_fw.a`) sous `#![forbid(unsafe_code)]`.
- **Image d'hyperviseur à deux `PD` sous `seL4 Microkit 2.1.0` (`loader.img`, `9,253,036 B`, `1,780` objets `CapDL` statiques) :** démarre `liquid_root_pd` (`priority = 200`) aux côtés d'un domaine passif `liquid_mill_pd` (`priority = 252`) doté de **zéro projection de mémoire partagée accessible en écriture** (`perms = "r"` sur l'étendue `WAIOS-SLS-ZC1` de `2,880 B`). Invoqué par appel synchrone `MCS` `microkit_ppcall` (`240,750` tops d'horloge `CNTPCT_EL0`), `liquid_mill_pd` exécute `SIMD-LUT4` + `ExactButterflyOperator` et renvoie l'empreinte `BLAKE3` `c8a89b2d3cca8f9a8443b04e804b43c0ec0637c05a4945791f7f5864a0252966`, identique bit pour bit aux hôtes macOS et Linux en espace utilisateur (`matches_userspace_bit_exact = true`), tandis que `revoke_cdt_and_zeroize` de `Sel4UntypedArena` efface l'intégralité des `5,696` octets de trame (`0` octet non nul résiduel) et que `IommuSkyTensorTable` bloque les écritures illégitimes ainsi que les lectures `DMA` hors bornes.

---

<div id="5-four-vendor-empirical-evaluation-across-apple-amd-nvidia-and-qualcomm" class="anchor-alias" aria-hidden="true"></div>

## 5. Évaluation empirique à quatre fournisseurs sur `Apple`, `AMD`, `NVIDIA` et `Qualcomm`

Nous avons évalué la suite complète de bancs d'essai `waios-liquid` (`1,000` itérations sur les hôtes serveur et station de travail, `500` itérations sur le silicium périphérique `QCM6490` à `1.65 W`), la téléportation inter-nœuds en direct `WLIQP2P1`, la solidification via passerelle HTTP compatible OpenAI, ainsi que le quorum de grappe simultané à `4` fournisseurs sur quatre architectures physiques (`Measured`, `Signed Provenance · Self-Checked`) :

1. **`Apple M3 Ultra` (`build`) :** `ARM64` + GPU `Apple Metal` + compteurs d'énergie sur puce `XNU AMU` (`reported_j`).
2. **`AMD Zen 5` (`fw2`) :** `x86_64` + `AMD Radeon 8060S` (`RADV Vulkan`) + compteurs `Linux RAPL` et `amdgpu hwmon` (`reported_j`).
3. **`NVIDIA Jetson AGX Thor` (`thor`) :** `ARM64` + GPU `Blackwell` (`Vulkan 595.78`) + shunt externe sur rail CC `TI INA238` (`measured_j`).
4. **`Qualcomm QCM6490` (`Particle Tachyon`) :** `ARM64` (`Kryo 670`) + `Adreno 643` (`Mesa Turnip Vulkan 1.3`) + `PMIC` `qcom-battmgr` (enveloppe de `1.65 W`, `measured_j`).

![Figure empirique en deux panneaux. Panneau gauche : quorum de grappe fédérée à quatre fournisseurs unissant Apple M3 Ultra Metal, AMD Radeon 8060S RADV Vulkan, NVIDIA Jetson Thor Blackwell Vulkan, Qualcomm QCM6490 Adreno 643 Turnip Vulkan et seL4 Microkit 2.1.0 sur métal nu avec un temps mural à 4 nœuds de 89,74 ms et des empreintes BLAKE3 identiques 75c803d6... et c8a89b2d.... Panneau droit : réductions de latence et d'énergie matérielle à travers la spéculation causale Future-Present K=4, les méganoyaux persistants à 5 paradigmes et la solidification à chaud en Liquid Mill Cores avec séparation stricte entre measured_j et reported_j.](/figures/liquid-silicon/four-vendor-megakernel-and-millcore.svg)

*Figure 2. À gauche : quorum simultané CPU/GPU à quatre fournisseurs + `seL4` sur métal nu (`H_proc = 0`) sur le noyau fusionné en SRAM de groupe de travail `T-MAC + 9-Layer Butterfly` `512 × 512` `batch = 64` (`75c803d6...`) et sur le Mill Core `128 × 128` (`c8a89b2d...`). À droite : rapports de latence et d'énergie par hôte maintenant le `measured_j` `TI INA238` / `PMIC` orthogonal au `reported_j` `XNU AMU` et `Linux RAPL`. Une [copie PNG](/figures/liquid-silicon/four-vendor-megakernel-and-millcore.png) est fournie.*

<div id="51-multi-host-benchmark-telemetry-h1-to-h4-verification" class="anchor-alias" aria-hidden="true"></div>

### 5.1 Télémétrie de banc d'essai multi-hôtes (vérification de `H1` à `H4`)

| Démonstration et métrique | `Apple M3 Ultra` (`AMU` `reported_j`) | `AMD Zen 5` (`RAPL` `reported_j`) | `NVIDIA Jetson Thor` (`INA238` `measured_j`) | `Qualcomm QCM6490` (`PMIC` `measured_j`) | `BLAKE3` inter-fournisseurs (`H_proc = 0`) |
|---|---|---|---|---|---|
| **1 · Validation Future-Present (`K = 4`, `H3`)** | **`3.85 µs`** (`8.2 µJ/op` `reported_j`) | **`3.45 µs`** (`400 µJ/op` `reported_j`) | **`3.79 µs`** (`225 µJ/op` `measured_j`) | **`4.61 µs`** (`21.72×` face au chargement à froid) | `2b27c5fbaa181c67...` (**4/4 Exact**) |
| **face au mode réactif local / WAN nuage à `45 ms`** | `14.58×` (`17.76×` J) / **`11,679×`** | `14.79×` (`10.10×` J) / **`13,055×`** | `23.40×` (`16.80×` J) / **`11,886×`** | `21.72×` (`13.90×` J) / **`9,770×`** | `I1` conservé ; `3,000` branches effacées |
| **2 · Méganoyau persistant à 5 paradigmes (`H1`)** | **`27.32 µs/pass`** (`100 µJ` `reported_j`) | **`39.38 µs/pass`** (`3.11 mJ` `reported_j`) | **`53.62 µs/pass`** (`2.35 mJ` `measured_j`) | **accélération `71.55×`** | `8bf11de97ca9332a...` (**4/4 Exact**) |
| **face à la pile fragmentée (`JSON` + barrières)** | **`114.74×` plus rapide** / `123.70×` moins de J | **`81.17×` plus rapide** / `65.70×` moins de J | **`77.80×` plus rapide** / **`76.20×` moins de `measured_j`** | **`71.55×` plus rapide** / **`61.65×` moins de `measured_j`** | `0` `JSON` · `0` appel système · `0` barrière |
| **Papillon de dim. `2048` face au dense $O(N^2)$** | `19.6 µs` contre `2,975 µs` (**`151.55×`**) | `118.8 µs` contre `1,712 µs` (**`14.40×`**) | `86.9 µs` contre `5,024 µs` (**`57.80×`**) | exactitude entière de Givens à `0` bit | `14.50×-78.85×` moins de J |
| **3 · Liquid Mill Core solidifié (`H2`)** | **`25.99 µs`** (**`53.00×`**, `39.68×` J) | **`30.94 µs`** (**`33.14×`**, `33.30×` J) | **`50.70 µs`** (**`47.60×`**, **`42.10×` `measured_j`**) | **accélération `44.06×`** (**`50.10×` `measured_j`**) | `886f9f5a5814cdd7...` (**4/4 Exact**) |
| **4 · `OFDMA` 6D + maillage `CALM` (`H4`)** | densité `4.00×` · `200/200` `CALM` | densité `4.00×` · `200/200` `CALM` | densité `4.00×` · `200/200` `CALM` | densité `4.00×` · `200/200` `CALM` | `39ed1afce9cc10b3...` (**4/4 Exact**) |
| **5 · Virtual Foundry (`IS-Hyperion-X1`)** | **`1,584 ns`** (balayage `33.6k` en `397 µs`) | **`1,082 ns`** (balayage `33.6k` en `510 µs`) | **`2,796 ns`** (balayage `33.6k` en `803 µs`) | tape-out en **`1,614 ns`** | `8d3cf0aff7c26397...` (**4/4 Exact**) |

<div id="52-simultaneous-four-vendor-gpu-wgsl-quorum-and-drop-in-http-gateway" class="anchor-alias" aria-hidden="true"></div>

### 5.2 Quorum GPU `WGSL` simultané à quatre fournisseurs et passerelle HTTP de remplacement immédiat

La connexion simultanée des quatre nœuds physiques via des tunnels sortants `WLIQCLU1` (`waios liquid-cluster-hub` + `waios liquid-cluster-worker`, `results/liquid_cluster_4vendor_quorum.json`) a achevé l'exécution parallèle complète sur quatre fournisseurs, la vérification cryptographique `Ed25519` des reçus matériels et le scellement du quorum `BFT` `3-of-4` en **`89.74 ms` de temps mural total** (`Measured`) :

- **Méganoyau GPU `WGSL` fusionné en `SRAM` sur puce (`512 × 512`, `batch = 64`, `32,768` sorties `i32`) :** `AMD Radeon 8060S` (`RADV Vulkan`, `193.50 µs` = `3.02 µs/vec` en autonome, jusqu'à **`46.29×` d'accélération GPU** en mode grappe), `NVIDIA Jetson Thor` (`Blackwell Vulkan 595.78`, `702.00 µs`, **`28.44×`**), `Apple M3 Ultra` (`Metal`, `655.92 µs`, **`10.51×`**) et `Qualcomm Adreno 643` (`Turnip Vulkan 1.3`, **`8.66×` par rapport au CPU `Kryo 670`**) ont tous émis l'**empreinte `BLAKE3` 256 bits identique** `75c803d6c118a46ff6983589f1f896850f2a969da32ec10fe57000095b272639`.
- **Téléportation inter-nœuds `WAIOS-SLS-ZC1` et parité `seL4` (Mill Core `128 × 128`) :** la diffusion pair à pair de `172,640 B` d'étendues sans copie `WSLSZC01` à travers `Zen 5 -> M3 Ultra`, `Jetson Thor -> M3 Ultra` et `QCM6490 -> M3 Ultra` a alloué `0` octet de poids sur le tas et fait converger les quatre fournisseurs ainsi que `liquid_mill_pd` sous `seL4` sur métal nu vers `c8a89b2d3cca8f9a8443b04e804b43c0ec0637c05a4945791f7f5864a0252966`.
- **Passerelle HTTP de remplacement compatible OpenAI (`waios liquid-gateway`) :** des appels à froid `/v1/chat/completions` (`1,328.0 µs` sur `M3 Ultra`, `966.8 µs` sur `Zen 5`) ont automatiquement distillé et vérifié par réfutateurs un Mill Core résident (compilation unique de `47.74 ms` / `59.14 ms`), accélérant les réponses HTTP chaudes suivantes à **`28.38 µs` (`45.63×` plus rapide sur `M3 Ultra`)** et **`44.36 µs` (`21.79×` sur `Zen 5`)**, tandis que les validations spéculatives `/v1/liquid/prefill` + `/v1/chat/completions` se sont résolues en **`1.58 µs` (`818.06×` plus rapide)** et **`2.35 µs` (`412.27×` plus rapide)** avec des en-têtes signés `X-Liquid-Output-Blake3`.

<div id="53-end-to-end-http-gateway-lifecycle-trace-cold---distill---mill-core---speculative-commit" class="anchor-alias" aria-hidden="true"></div>

### 5.3 Trace de bout en bout du cycle de vie de la passerelle HTTP (`Cold -> Distill -> Mill Core -> Speculative Commit`)

Le Tableau 5.3 consigne la séquence exacte de transition HTTP en six étapes mesurée sur `Apple M3 Ultra` (`results/liquid_gateway_m3_ultra.json`) et `AMD Zen 5` (`results/liquid_gateway_zen5_fw2.json`) :

| Étape et point de terminaison HTTP | En-tête de réponse `X-Liquid-Mode` | Latence moteur `Apple M3 Ultra` et `reported_j` `AMU` | Latence moteur `AMD Zen 5` et `reported_j` `RAPL` | `X-Liquid-Output-Blake3` inter-ISA |
|---|---|---|---|---|
| **1 · `POST /v1/chat/completions`** *(Froid n° 1)* | `cold_dense_solidify` | `1,328.0 µs` | `966.8 µs` | `cb3dc0a1...` (**Exact**) |
| **2 · `POST /v1/chat/completions`** *(Auto-distillation + porte de réfutation)* | `cold_dense_solidify` *(monte `WSLSZC01`)* | `47.74 ms` (`168.8 mJ` `reported_j`) | `59.14 ms` (`3.26 J` `reported_j`) | `bd2777a4...` (**Exact**) |
| **3 · `POST /v1/chat/completions`** *(Mill Core résident chaud)* | **`solidified_mill_core`** | **`28.38 µs` (`45.63×` plus rapide)** | **`44.36 µs` (`21.79×` plus rapide)** | Reçu déterministe par session |
| **4 · `POST /v1/liquid/prefill` + `/v1/chat/completions`** | **`future_present_speculative_commit`** | **`1.58 µs` (`818.06×` plus rapide)** | **`2.35 µs` (`412.27×` plus rapide)** | Validation spéculative déterministe |
| **5 · `POST /v1/liquid/tapeout`** | `virtual_foundry_tapeout` | `IS-Hyperion-X1-Liquid` (`17,152` `TOPS`) | `IS-Hyperion-X1-Liquid` (`17,152` `TOPS`) | `8d3cf0af...` (**Exact**) |
| **6 · `GET /studio` + `/v1/liquid/sel4-pd`** | `sel4_microkit_pd_proof` | Interface Studio `7,525 B` · `5,696 B` effacés à zéro | `0` octet résiduel vérifié | `c8a89b2d...` (**Exact**) |

<div id="54-peer-to-peer-wliqp2p1-mesh-teleportation-breakdown" class="anchor-alias" aria-hidden="true"></div>

### 5.4 Décomposition de la téléportation sur maillage pair à pair `WLIQP2P1`

Afin de confirmer que la synchronisation inter-nœuds évite à la fois l'allocation sur le tas `POSIX` et les goulets d'étranglement de coordinateur, le Tableau 5.4 isole les trois liaisons physiques pair à pair testées sur des étendues `WSLSZC01` de `172,640 B` (`batch = 64`, `32,768` sorties `i32`) :

| Nœud d'origine et dorsal GPU | Nœud de destination et dorsal GPU | Latence `WGSL` fusionnée à l'origine (accélération face au CPU local) | Latence `Metal` à destination et `reported_j` `AMU` | `BLAKE3` inter-fournisseurs (`32,768` `i32`) |
|---|---|---|---|---|
| **`AMD Zen 5` (`Radeon 8060S` `RADV Vulkan`)** | `Apple M3 Ultra` (`Metal`) | **`193.50 µs`** (`3.02 µs/vec`, **`33.27×`** autonome / **`46.29×`** grappe) | `655.92 µs` (`10.25 µs/vec`, `10.51×`, `276.9 mJ`) | `75c803d6c118a46ff6983589...` (**AMD == Apple**) |
| **`NVIDIA Jetson Thor` (`Blackwell` `Vulkan 595.78`)** | `Apple M3 Ultra` (`Metal`) | **`702.00 µs`** (`10.97 µs/vec`, **`28.44×`** face au CPU) | `695.88 µs` (`10.87 µs/vec`, `9.72×`, `295.3 mJ`) | `75c803d6c118a46ff6983589...` (**NVIDIA == Apple**) |
| **`Qualcomm QCM6490` (`Adreno 643` `Turnip Vulkan 1.3`)** | `Apple M3 Ultra` (`Metal`) | **accélération GPU `8.66×`** face au `Kryo 670` (`PMIC` `1.65 W`) | Liaison sans copie `WSLSZC01` vérifiée (`0` B sur le tas) | `75c803d6c118a46ff6983589...` (**Qualcomm == Apple**) |

<div id="55-seven-substrate-closure-real-gguf-solidification-verilog-2005-cmos-synthesis-online-titans-plasticity-and-disaggregated-qwen3-8b-kv-teleportation" class="anchor-alias" aria-hidden="true"></div>

### 5.5 Clôture sur sept substrats : solidification `GGUF` réelle, synthèse `CMOS` `Verilog-2005`, plasticité `Titans` en ligne et téléportation `KV` désagrégée sur `Qwen3-8B`

La Phase 5 et la Phase 6 étendent l'épine dorsale de vérification réunissant le silicium des quatre fournisseurs et `seL4` sur métal nu à **`7` substrats d'exécution exacts au bit près** et **`18` liasses de reçus signées `Ed25519`** (`Measured`, `Signed Provenance · Self-Checked`) :

1. **Solidification `GGUF` de `LLM` réels entraînés et 6e substrat `WASM32` (`gguf_solidifier.rs`) :** la lecture en flux de `Qwen3-8B-Q4_K_M.gguf` (`4,794.87 MiB`, `399` tenseurs, `blk.35.ffn_up.weight` `[4096, 12288]`) en entier pur `Q24` (`0` opération flottante) distille un Mill Core `WAIOS-SLS-ZC1` de `41,568 B` s'exécutant en **`24.95 µs` contre `306.04 µs` à froid (`12.26×` plus rapide)** tout en réparant `512 / 512` corruptions `RRNS` (`0` réessai) ; `bonsai-1.7b-q1_0.gguf` (`236.80 MiB`, `310` tenseurs) se solidifie à **`24.12 µs` contre `1,098.24 µs` à froid (`45.52×` plus rapide)**. L'exécution de la capsule autonome `wasm32-wasip1` au sein de `wasmtime` émet `c8a89b2d3cca8f9a8443b04e804b43c0ec0637c05a4945791f7f5864a0252966` (`6 / 6` substrats logiciels et micrologiciels exacts au bit près).
2. **7e substrat exact au bit près, synthèse `CMOS` au niveau portes en `Verilog-2005` (`rtl_tapeout.rs`, `liquid_rtl_yosys_tapeout.json`) :** `waios liquid-rtl-tapeout` abaisse directement les matrices ternaires solidifiées et les rotations papillon de Givens pythagoriciennes exactes à `4` étages en un module matériel pipeliné sans multiplieur (`0` `DSP48` / `0` `FP16`) de `15,833 B` nommé `liquid_silicon_pe` (latence de pipeline de `5` cycles, intervalle d'initiation `II = 1`, `BLAKE3` `RTL` `c7829ef8bbf164a8...`). La simulation précise au cycle via **`Icarus Verilog`** sur `32` vecteurs de banc de test vérifie **`512 / 512` voies de sortie exactes au bit près** par rapport à l'empreinte de référence Rust `b46fa3c15ffebac5832d2f3875f063dd5d369162a4247bfb6199d0e2473585d1`, tandis que **`Yosys` (`synth`)** projette le circuit sur **`81,431` cellules logiques `CMOS`**, **`2,011` bascules `DFF`** et **`84,622` bits de fils** (`2,433 µJ` `reported_j` `Apple AMU`).
3. **Plasticité `Titans` en ligne sans recompilation des Mill Cores (`plasticity.rs`) :** afin de prendre en charge l'adaptation continue au moment du test sans accorder de permissions d'écriture en mémoire partagée ni recompiler les Mill Cores figés, `PlasticMillCoreOverlay` en `#![no_std]` monte un delta entier `LoRA` de poids rapides borné de rang $R$ par-dessus l'étendue de base en lecture seule (`perms = "r"` sous `seL4`) :

$$
y = \operatorname{Base}_{\text{RO}}(x) + \bigl((B \cdot (A \cdot x)) \gg 8\bigr)
$$

   mis à jour en ligne par pas hebbiens d'erreur signée (`adapt_online_step`, prouvé exempt de dépassement en `Lean 4.36.0` avec `68,182,605,824 < i64::MAX`, soit une marge `> 1.35 × 10^8×`) et doté d'un retour arrière `Cinder` par effacement à zéro en `O(1)` (`rollback_to_base_silicon`) qui restaure instantanément le comportement exact de référence.
4. **Téléportation désagrégée inter-fournisseurs du cache `KV` Prefill $\to$ Decode sur `Qwen3-8B` (`disaggregated_kv.rs`) :** la solidification de `4` couches de `Qwen3-8B-Q4_K_M.gguf`, l'exécution du pré-remplissage d'une invite de `16` tokens sur **`Apple M3 Ultra` (`aarch64-macos`)**, la téléportation de `133,473 B` (cache `KV` entier `WLIQKV01` + étendues solidifiées) et le décodage autorégressif de `8` tokens sur du silicium distant hétérogène atteignent une parité inter-fournisseurs exacte au bit près (`3e59fcdab5a466a837ed1237dfeda3c015789e79f8b67f2bf6b1c8e3e876641b`, `tokens_match_bit_exact = true`, `kv_cache_matches_bit_exact = true`) :

| Route `KV` désagrégée `Qwen3-8B` (`133,473 B` `WLIQKV01`) | Hôte de pré-remplissage (`16` tokens sur `Apple M3 Ultra`) | Débit distant de décodage (`8` tokens) | Télémétrie matérielle de décodage (classes orthogonales, jamais additionnées) | `BLAKE3` inter-fournisseurs du cache `KV` et des tokens |
|---|---|---|---|---|
| **`Apple M3 Ultra` $\to$ `AMD Zen 5`** (`x86_64-linux`) | `2,106.6 µs` (`314 µJ` `AMU` `reported_j`) | **`169.2 µs/tok` (`5,910 tok/s`)** | `710.8 mJ` (`710,763 µJ`) `Linux RAPL` `reported_j` | `3e59fcdab5a466a8...` (**Exact**) |
| **`Apple M3 Ultra` $\to$ `Qualcomm QCM6490`** (périphérie `2.89 W`) | `2,060.3 µs` (`524 µJ` `AMU` `reported_j`) | **`713.3 µs/tok` (`1,402 tok/s`)** | **`22.4 mJ` (`22,392 µJ`) `qcom_pmic` `measured_j`** (**`31.74×` moins de J de décodage**) | `3e59fcdab5a466a8...` (**Exact**) |

---

<div id="6-developer-ergonomics--three-progressive-entry-doors" class="anchor-alias" aria-hidden="true"></div>

## 6. Ergonomie développeur : trois portes d'entrée progressives

Pour exposer Liquid Silicon sans imposer aux ingénieurs d'application de gérer manuellement `23` stratégies d'opérateurs, des vecteurs de placement `6D` ou des descripteurs de capacités `CapDL`, l'environnement d'exécution propose trois interfaces progressives ([`/liquid-silicon/`](/liquid-silicon/)) :

1. **Porte 1 · Mandataire de remplacement immédiat sans code (`waios liquid-gateway`) :** les clients existants OpenAI `/v1/chat/completions` et `MCP` dirigent leurs requêtes HTTP inchangées vers le démon local. Les chemins d'opérateurs répétés se solidifient automatiquement en Mill Cores `WAIOS-SLS-ZC1` et émettent des en-têtes de reçus cryptographiques `X-Liquid-*`.
2. **Porte 2 · Fonctions de morphisme confluent (`#[liquid::morphism]`) :** inspirés des combinateurs d'interaction [15, 16] et des ordonnancements de tuiles en `SRAM` [12], les développeurs écrivent des morphismes déterministes purs sur des descripteurs `SLS` adressés par `BLAKE3`, sans fils d'exécution, verrous, sockets ni appels de copie vers périphérique.
3. **Porte 3 · Fonderie virtuelle instantanée (`/v1/liquid/tapeout`) :** les architectes systèmes spécifient leurs enveloppes de latence, de mémoire et de microjoules afin d'explorer `33,600` combinaisons de triplets en moins d'une milliseconde et de monter des puces virtuelles sur mesure (`1.08-2.80 µs`) à travers des flottes hétérogènes locales et périphériques.

---

<div id="7-falsification-criteria-and-open-engineering-boundaries" class="anchor-alias" aria-hidden="true"></div>

## 7. Critères de réfutation et frontières d'ingénierie ouvertes

Chaque affirmation de cette étude est associée à une condition explicite de réfutation (`LIQ-F1` à `LIQ-F6`) et à des limites architecturales exposées sans détour :

| Identifiant du réfutateur | Affirmation mise à l'épreuve | Condition concrète de réfutation | État empirique actuel et frontière ouverte |
|---|---|---|---|
| **`LIQ-F1`** · *Identité au bit près GPU/CPU sur quatre fournisseurs* | Le noyau fusionné `WGSL` `T-MAC + 9-Layer Pythagorean Butterfly` et les Mill Cores `SIMD-LUT4` vérifient `H_proc = 0` sur `Apple`, `AMD`, `NVIDIA`, `Qualcomm` et `seL4` | Tout GPU conforme `Metal` ou `Vulkan 1.3` ou tout `PD` `seL4` sur métal nu produit une empreinte `BLAKE3` divergeant de `75c803d6...` ou `c8a89b2d...` sur les entrées canoniques | `4 / 4` fournisseurs physiques + `seL4` `aarch64` sur métal nu concordent (`0` bit de dérive) ; le passage des nuanceurs fusionnés en `SRAM` de groupe de travail au-delà des plafonds de `48-64 KB` de mémoire partagée par SM (`N > 4096`) requiert un étagement papillon tuilé multi-passes |
| **`LIQ-F2`** · *Frontière dense non structurée* | Liquid Silicon ne prétend jamais battre les Tensor Cores d'un `ASIC` monolithique en exécutant les mêmes circuits denses `BF16` en $O(N^2)$ sur `TCP` | Toute charge exigeant des multiplications matricielles denses en virgule flottante en $O(N^2)$ incompressibles et de haut rang à grand lot, où l'approximation papillon ou sous-bit enfreint la tolérance de la tâche | Borné explicitement : lorsqu'un opérateur ne peut être compressé en `SIMD-LUT4`, papillon structuré ou rappel associatif sans perte de précision, les Tensor Cores natifs `Ring R8` `FP32`/`BF16` ou les `FPU` locales demeurent requis ([`/papers/numeric-regime-reconciliation/`](/papers/numeric-regime-reconciliation/)) |
| **`LIQ-F3`** · *Horizon de rentabilité des Liquid Mill Cores à chaud* | La solidification à l'exécution (`eCold + eDistill + (N-1)*eMill`) bat l'exécution dense statique au-delà d'un nombre fini de répétitions $N^*$ | L'énergie de distillation $E_{\text{distill}}$ (`47.74-59.14 ms` d'auto-distillation HTTP) ne s'amortit pas sur des flux aléatoires de tokens purement uniques ($N = 1$) sans aucune localité | Le seuil de rentabilité se situe à $N^* \approx 37\text{-}62$ appels sur la passerelle HTTP (`168.8 mJ` de distillation contre `4.5 mJ` d'écart à froid sur `M3 Ultra`) ; les flux strictement uniques à `N = 1` doivent contourner la distillation |
| **`LIQ-F4`** · *Gaspillage sur défaut de branche spéculative* | La spéculation `Future-Present` bornée par capacités à $K = 4$ conserve les microjoules `I1` (`rootFinal + spentTotal = root0`) et accélère les validations lorsque le taux de succès de branche vérifie $p_{\text{hit}} > 0$ | Sous entrées adverses à forte entropie où $p_{\text{hit}} \to 0$, les branches spéculatives dépensent jusqu'à $4g$ microjoules sans gain de latence, ou laissent filtrer des octets non effacés après `WorldCommit` | Conservation `I1` et effacement à zéro à `100%` des `5,696 B` vérifiés ; la réduction adaptative $K \to 0$ lorsque le taux glissant de succès passe sous le seuil thermodynamique de rentabilité demeure une politique active d'exécution |
| **`LIQ-F5`** · *Plancher physique WAN sous la milliseconde* | `Future-Present` masque la latence longue distance par pré-exécution causale locale, jamais en violant la vitesse de propagation de la lumière $c$ | Tout déclencheur causal non mis en cache émis à `> 1,000 km` avec une entropie de préfixe antérieure nulle doit toujours acquitter la propagation physique dans la fibre (`~5 µs/km`) avant validation locale | Séparé explicitement dans toute la télémétrie : `1.58-4.61 µs` mesure la validation spéculative locale après arrivée du déclencheur, comparée honnêtement au `RTT` WAN nuage distant de `45 ms` |
| **`LIQ-F6`** · *Désagrégation externe optique et CXL* | La téléportation sans copie `WAIOS-SLS-ZC1` s'étend proprement de `TCP`/`Thunderbolt` vers `RDMA`, `CXL.mem` et les interposeurs photoniques | La cohérence matérielle directe `CXL.mem` ou `RDMA` optique introduit des blocages d'espionnage non cachés dégradant la latence locale de liaison `SLS` de `2.92-5.07 ns` | Maillages actifs `TCP` `WLIQP2P1` et `WLIQCLU1` à `4` fournisseurs vérifiés (quorum à `4` nœuds en `89.74 ms`) ; les bancs d'essai sur commutateurs physiques `CXL 3.0` et interposeurs optiques co-encapsulés restent des frontières matérielles ouvertes |

---

<div id="references" class="anchor-alias" aria-hidden="true"></div>

## Références

<ol data-refs>
<li>Open Interface Engineering, "From Virtual Silicon to Liquid Silicon: Tri-Vendor and Four-Vendor Cross-ISA &amp; Cross-GPU Empirical Receipts," <code>hardware-invariance</code> <code>crates/waios-liquid</code> and <code>proofs/WaiosProofs/LiquidSiliconButterflyAndSpeculativeCinder.lean</code>, 2026. <a href="/liquid-silicon/">/liquid-silicon/</a></li>
<li>Open Interface Engineering, "Post-POSIX Single-Level Stores and Contained Capability Kernels: Breaking the Byte-Stream Deserialization Tax and Ambient-Authority Agent Loops," 2026. <a href="/papers/post-posix-single-level-store/">/papers/post-posix-single-level-store/</a></li>
<li>R. Landauer, "Irreversibility and heat generation in the computing process," <i>IBM Journal of Research and Development</i> 5(3), pp. 183-191, 1961. doi:10.1147/rd.53.0183</li>
<li>N. Margolus and L. B. Levitin, "The maximum speed of dynamical evolution," <i>Physica D: Nonlinear Phenomena</i> 120(1-2), pp. 188-195, 1998. doi:10.1016/S0167-2789(98)00054-2</li>
<li>G. Ballard, J. Demmel, O. Holtz, and O. Schwartz, "Minimizing communication in numerical linear algebra," <i>SIAM Journal on Matrix Analysis and Applications</i> 32(3), pp. 866-901, 2011; J. Solomonik and J. Demmel, "Communication-optimal parallel 2.5D matrix multiplication and LU factorization algorithms," in <i>Euro-Par</i>, pp. 90-109, 2011.</li>
<li>NextSilicon, "Maverick-2 Intelligent Compute Architecture (ICA) runtime telemetry-driven dataflow Mill Cores," technical architecture disclosures and Sandia National Laboratories vanguard deployment reports, 2024-2026.</li>
<li>B. Lucia, G. Gobieski, et al. (Efficient Computer), "The Electron E1 spatial dataflow Fabric processor," IEEE Micro / Hot Chips architecture disclosures, 2024-2026.</li>
<li>Y. Zha and J. Li, "Liquid Silicon: Monolithic 3D ReRAM-based nonvolatile reconfigurable architecture (`Meltrix` and `Re-Meltrix`)," in <i>Proceedings of the International Symposium on Microarchitecture (MICRO) / DAC</i>, 2018-2021.</li>
<li>S. C. Goldstein, H. Schmit, M. Budiu, S. Cadambi, M. Moe, and R. R. Taylor, "PipeRench: A reconfigurable architecture and compiler," <i>IEEE Computer</i> 33(4), pp. 70-77, 2000. doi:10.1109/2.839324</li>
<li>Taalas Inc., "HC1 hardwired mask-ROM Llama-3.1-8B silicon inference architecture," company technical disclosures, 2025-2026.</li>
<li>M. Wu, X. Cheng, Z. Jia, et al., "Mirage: A multi-level superoptimizer for tensor programs, and Mirage Persistent Kernel (MPK)," in <i>OSDI</i>, 2025-2026.</li>
<li>B. Spector, S. Arora, A. Narayan, C. Ré, et al., "ThunderKittens: Simple, fast, and adorable AI kernels," in <i>ICLR</i>, 2025, and <i>ThunderKittens 2.0 / HipKittens</i> technical reports, Stanford Hazy Research, 2025-2026.</li>
<li>P. Barham, A. Chowdhery, J. Dean, et al., "Pathways: Asynchronous distributed dataflow for ML," in <i>Proceedings of Machine Learning and Systems (MLSys)</i> 4, pp. 430-449, 2022.</li>
<li>L. Zheng, Z. Li, H. Zhang, Y. Zhuang, Z. Chen, Y. Huang, Y. Wang, Y. Xu, D. Zhuo, E. P. Xing, J. E. Gonzalez, and I. Stoica, "Alpa: Automating inter- and intra-operator parallelism for distributed deep learning," in <i>16th USENIX Symposium on Operating Systems Design and Implementation (OSDI)</i>, pp. 559-578, 2022.</li>
<li>Y. Lafont, "Interaction Combinators," <i>Information and Computation</i> 137(1), pp. 69-101, 1997. doi:10.1006/inco.1997.2643</li>
<li>V. Taelin, "HVM2: A parallel evaluator for interaction combinators, and the Bend high-level language," HigherOrderCO technical report, 2024-2025.</li>
<li>R. Qin, Z. Li, W. He, M. Zhang, Y. Wu, W. Zheng, and X. Xu, "Mooncake: A KVCache-centric disaggregated architecture for LLM serving," in <i>23rd USENIX Conference on File and Storage Technologies (FAST)</i>, 2025. arXiv:2407.00079.</li>
<li>J. M. Hellerstein and P. Alvaro, "Keeping CALM: When distributed consistency is easy," <i>Communications of the ACM</i> 63(9), pp. 72-81, 2020. doi:10.1145/3369736</li>
</ol>
