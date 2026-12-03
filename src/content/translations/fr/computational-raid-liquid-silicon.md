---
title: "RAID computationnel pour le Silicium Liquide : répartition en bacs à sable par capacités, quorums progressifs, algèbre linéaire codée et sélection thermodynamique de schémas sur matériel hétérogène"
deck: "Remplacement de la réplication quintuple statique et de l'approvisionnement guidé par les téra-opérations par seconde (TOPS) de crête par une discipline algébrique et thermodynamique de Matrice Redondante de Disques Indépendants (RAID) Computationnel pour ordinateurs hétérogènes détenus en propre : unifiant bacs à sable isolés par capacités, exécution en direct exacte au bit près chez trois fondeurs sur Apple Arm 64 bits (ARM64), Advanced Micro Devices (AMD) Zen 5 et Intel x86_64, quorums byzantins progressifs, multiplication matricielle codée de Reed-Solomon et de Lagrange, vérification de Freivalds post-engagement à graine secrète et répartition par programmation linéaire sous contrainte d'échéance."
source: computational-raid-liquid-silicon
lang: fr
complete: true
---

<div id="computational-raid-for-liquid-silicon-capability-sandboxed-striping-escalating-quorums-coded-linear-algebra-and-thermodynamic-scheme-selection-across-heterogeneous-hardware" class="anchor-alias" aria-hidden="true"></div>

*{{revision}}. Études compagnes de la filière Liquide : [Langage Liquide (Étude #36)](/papers/liquid-language/) · [Architecture du Canal Sensoriel (Étude #37)](/papers/sensory-channel-collapse-bci-intent/) · [Du silicium virtuel au Silicium Liquide](/papers/liquid-silicon/). Reçus reproductibles : [/data/liquid-raid/manifest.json](/data/liquid-raid/manifest.json).*

<ul id="terms" class="sr-only" aria-label="Acronymes et abréviations définis">
  <li>ABI: Interface binaire d'application (Application Binary Interface)</li>
  <li>ABFT: Tolérance aux fautes fondée sur les algorithmes (Algorithm-Based Fault Tolerance)</li>
  <li>AI: Intelligence artificielle</li>
  <li>ALU: Unité arithmétique et logique</li>
  <li>AMD: Advanced Micro Devices</li>
  <li>AMU: Compteur d'énergie Apple Activity Monitor Unit</li>
  <li>ANE: Apple Neural Engine</li>
  <li>API: Interface de programmation d'applications</li>
  <li>APU: Unité de traitement accéléré (Accelerated Processing Unit)</li>
  <li>ARM64: Architecture du jeu d'instructions Arm 64 bits</li>
  <li>ASIC: Circuit intégré spécifique à une application</li>
  <li>ASPLOS: Architectural Support for Programming Languages and Operating Systems</li>
  <li>AST: Arbre syntaxique abstrait</li>
  <li>AVX: Advanced Vector Extensions</li>
  <li>AVX2: Advanced Vector Extensions 2</li>
  <li>BCI: Interface cerveau-ordinateur</li>
  <li>BF16: Représentation Brain Floating Point sur 16 bits</li>
  <li>BFT: Tolérance aux fautes byzantines (Byzantine Fault Tolerance)</li>
  <li>BLAKE3: Fonction cryptographique de hachage en arbre sur 256 bits</li>
  <li>BOINC: Berkeley Open Infrastructure for Network Computing</li>
  <li>BOS: Token de début de séquence (Beginning-of-Sequence)</li>
  <li>BPE: Codage par paires d'octets (Byte Pair Encoding)</li>
  <li>CALM: Cohérence comme monotonie logique (Consistency As Logical Monotonicity)</li>
  <li>CAP: Descripteur de capacité</li>
  <li>CapDL: Langage de distribution de capacités de seL4 (Capability Distribution Language)</li>
  <li>CAS: Stockage adressé par le contenu (Content-Addressed Storage)</li>
  <li>CC: Cohérent en cache (Cache-Coherent)</li>
  <li>ccNUMA: Accès mémoire non uniforme à cohérence de cache</li>
  <li>CEGIS: Synthèse inductive guidée par contre-exemples (Counterexample-Guided Inductive Synthesis)</li>
  <li>CENTAUR: Accélérateur ultra-efficace de calcul en mémoire à précision mixte présenté à IEEE A-SSCC 2025</li>
  <li>CIM: Calcul en mémoire (Compute-In-Memory)</li>
  <li>CLI: Interface en ligne de commande</li>
  <li>CMOS: Semi-conducteur complémentaire à oxyde de métal</li>
  <li>CODATA: Comité sur les données du Conseil international des sciences</li>
  <li>CPU: Unité centrale de traitement</li>
  <li>CRAID: Préfixe de la famille de falsificateurs du RAID Computationnel</li>
  <li>CSPRNG: Générateur de nombres pseudo-aléatoires cryptographiquement sûr</li>
  <li>CXL: Compute Express Link</li>
  <li>DAC: Design Automation Conference</li>
  <li>DC: Courant continu (Direct Current)</li>
  <li>DISC: International Symposium on Distributed Computing</li>
  <li>DMA: Accès direct à la mémoire (Direct Memory Access)</li>
  <li>DRAM: Mémoire vive dynamique</li>
  <li>DSA: DeepSeek Sparse Attention</li>
  <li>DSM: Mémoire partagée distribuée (Distributed Shared Memory)</li>
  <li>ECC: Mémoire à code correcteur d'erreurs (Error-Correcting Code)</li>
  <li>EPFL: École Polytechnique Fédérale de Lausanne</li>
  <li>ETH: Eidgenössische Technische Hochschule Zürich</li>
  <li>FHE: Chiffrement entièrement homomorphe (Fully Homomorphic Encryption)</li>
  <li>FLOPS: Opérations en virgule flottante par seconde</li>
  <li>FMA: Multiplication-accumulation fusionnée (Fused Multiply-Add)</li>
  <li>FP16: Virgule flottante IEEE-754 sur 16 bits</li>
  <li>FP32: Virgule flottante IEEE-754 sur 32 bits</li>
  <li>FPGA: Réseau de portes programmables in situ</li>
  <li>FTO: Frontière de liberté d'exploitation (Freedom-to-Operate) vis-à-vis des brevets et de l'état de l'art</li>
  <li>FUSE: Système de fichiers en espace utilisateur (Filesystem in Userspace)</li>
  <li>GB: Gigaoctet</li>
  <li>GDSII: Format de photomasque sur tranche Graphic Data System II</li>
  <li>GEMM: Multiplication générale de matrices (General Matrix Multiplication)</li>
  <li>GF: Corps de Galois (corps fini premier)</li>
  <li>GGUF: Conteneur de modèles quantifiés GPT-Generated Unified Format</li>
  <li>GPU: Processeur graphique</li>
  <li>HBM: Mémoire à haute bande passante (High Bandwidth Memory)</li>
  <li>HBM2: Mémoire à haute bande passante de génération 2</li>
  <li>HBM2e: Mémoire étendue à haute bande passante de génération 2</li>
  <li>HC1: Processeur d'inférence Llama câblé en ROM à masque de Taalas</li>
  <li>HPC: Calcul haute performance (High-Performance Computing)</li>
  <li>HTML: Langage de balisage hypertexte</li>
  <li>HTP: Processeur tensoriel Qualcomm Hexagon (Hexagon Tensor Processor)</li>
  <li>HTTP: Protocole de transfert hypertexte</li>
  <li>HVX: Qualcomm Hexagon Vector Extensions</li>
  <li>IEEE: Institut des ingénieurs électriciens et électroniciens</li>
  <li>INA238: Moniteur numérique de puissance de précision Texas Instruments</li>
  <li>IO: Entrée/Sortie (Input/Output)</li>
  <li>IOKit: Cadre logiciel de pilotes de périphériques du noyau macOS</li>
  <li>IP: Protocole Internet</li>
  <li>IPC: Communication inter-processus (Inter-Process Communication)</li>
  <li>ISA: Architecture du jeu d'instructions</li>
  <li>JSON: JavaScript Object Notation</li>
  <li>KB: Kilooctet</li>
  <li>KLU: Solveur direct creux de circuits Clark Kent LU</li>
  <li>KV: Cache d'attention clé-valeur (Key-Value)</li>
  <li>LAN: Réseau local</li>
  <li>LCC: Calcul codé de Lagrange (Lagrange Coded Computing)</li>
  <li>LIQB1: Format binaire de transmission de 64 octets du Langage Liquide version 1</li>
  <li>LLM: Grand modèle de langage</li>
  <li>LP: Programmation linéaire (Linear Programming)</li>
  <li>LRAT: Format de preuve Linear Resolution Asymmetric Tautology</li>
  <li>LUT: Table de correspondance</li>
  <li>LUT4: Table de correspondance à quatre bits</li>
  <li>M3U: Apple M3 Ultra</li>
  <li>MAC: Opération de multiplication-accumulation</li>
  <li>MB: Mégaoctet</li>
  <li>MCP: Model Context Protocol</li>
  <li>MDS: Code algébrique séparable à distance maximale (Maximum Distance Separable)</li>
  <li>MEEK: Vérificateur d'exécution hétérogène au niveau des cœurs présenté à DAC 2025</li>
  <li>MICRO: IEEE/ACM International Symposium on Microarchitecture</li>
  <li>MLX: Cadre matriciel et d'apprentissage automatique pour Apple Silicon</li>
  <li>MMIO: Entrée/Sortie projetée en mémoire</li>
  <li>MOESI: Protocole de cohérence de cache Modified-Owned-Exclusive-Shared-Invalid</li>
  <li>MOSFET: Transistor à effet de champ métal-oxyde-semi-conducteur</li>
  <li>MOSIX: Multicomputer Operating System for UNIX</li>
  <li>MT: Multifil (Multi-Thread)</li>
  <li>NEON: Extension d'architecture Arm Advanced SIMD</li>
  <li>NPU: Unité de traitement neuronal</li>
  <li>NUMA: Accès mémoire non uniforme</li>
  <li>NVIDIA: Fournisseur de calcul accéléré NVIDIA Corporation</li>
  <li>OOM: Condition d'arrêt par saturation mémoire (Out-of-Memory)</li>
  <li>OS: Système d'exploitation</li>
  <li>OSDI: USENIX Symposium on Operating Systems Design and Implementation</li>
  <li>OSS: Logiciel libre et open source (Open-Source Software)</li>
  <li>PASS: Vérification du falsificateur préenregistré réussie</li>
  <li>PD: Domaine de protection seL4 (Protection Domain)</li>
  <li>PID: Identifiant de processus</li>
  <li>PMIC: Circuit intégré de gestion d'alimentation</li>
  <li>POSIX: Interface portable de système d'exploitation</li>
  <li>QCM6490: Système sur puce industriel Qualcomm Dragonwing</li>
  <li>QF: Sans quantificateurs (Quantifier-Free)</li>
  <li>QNN: Kit logiciel Qualcomm Neural Network</li>
  <li>QUIC: Protocole de transport chiffré multiplexé sur UDP</li>
  <li>RAID: Matrice redondante de disques indépendants (généralisée ici au RAID Computationnel)</li>
  <li>RAIS: Matrice redondante de serveurs indépendants (architecture de basculement stockage/serveur)</li>
  <li>RAM: Mémoire vive</li>
  <li>RAPL: Compteur matériel d'énergie Running Average Power Limit</li>
  <li>RDMA: Accès direct à la mémoire distante (Remote Direct Memory Access)</li>
  <li>RISC: Ordinateur à jeu d'instructions réduit</li>
  <li>RMS: Valeur quadratique moyenne (Root Mean Square)</li>
  <li>ROM: Mémoire morte</li>
  <li>RPC: Appel de procédure distante</li>
  <li>RRNS: Système redondant de numération résiduelle (Redundant Residue Number System)</li>
  <li>RUP: Propagation unitaire inverse (Reverse Unit Propagation)</li>
  <li>RV32G: Jeu d'instructions RISC-V généraliste 32 bits</li>
  <li>SAT: Satisfaisabilité booléenne</li>
  <li>SC26: International Conference for High Performance Computing, Networking, Storage, and Analysis 2026</li>
  <li>SDC: Corruption silencieuse des données (Silent Data Corruption)</li>
  <li>SGI: Silicon Graphics, Inc.</li>
  <li>SHA: Algorithme de hachage sécurisé</li>
  <li>SHM: Mémoire partagée (Shared Memory)</li>
  <li>SIGBUS: Signal POSIX de faute de protection par erreur de bus</li>
  <li>SIGSEGV: Signal POSIX de faute de violation de segmentation</li>
  <li>SIMD: Instruction unique, données multiples</li>
  <li>SLA: Accord de niveau de service (Service-Level Agreement)</li>
  <li>SLS: Entrepôt à niveau unique (Single-Level Store)</li>
  <li>SNN: Réseau de neurones impulsionnels (Spiking Neural Network)</li>
  <li>SNR: Rapport signal-sur-bruit</li>
  <li>SPEF: Standard Parasitic Exchange Format</li>
  <li>SPICE: Simulation Program with Integrated Circuit Emphasis</li>
  <li>SRAM: Mémoire vive statique</li>
  <li>SSCC: IEEE Asian Solid-State Circuits Conference (A-SSCC)</li>
  <li>SSH: Protocole Secure Shell</li>
  <li>SSI: Image système unique (Single System Image)</li>
  <li>SWIM: Protocole extensible faiblement cohérent d'appartenance aux groupes de processus par dissémination</li>
  <li>TB: Téraoctet</li>
  <li>TB4: Interconnexion Thunderbolt 4</li>
  <li>TB5: Interconnexion Thunderbolt 5 (80/120 Gbps)</li>
  <li>TCP: Protocole de contrôle de transmission</li>
  <li>TDP: Enveloppe thermique nominale (Thermal Design Power)</li>
  <li>TFLOPS: Téra-opérations en virgule flottante par seconde</li>
  <li>TI: Texas Instruments</li>
  <li>TOPS: Téra-opérations par seconde</li>
  <li>UC: Université de Californie</li>
  <li>UCB: Base Universelle de Codage</li>
  <li>UIUC: Université de l'Illinois à Urbana-Champaign</li>
  <li>ULP: Unité en dernière position (Unit in the Last Place)</li>
  <li>UMA: Architecture à mémoire unifiée (Unified Memory Architecture)</li>
  <li>UN: Organisation des Nations unies</li>
  <li>UNIX: Lignée du système d'exploitation multi-utilisateur des Bell Labs</li>
  <li>USB: Bus série universel</li>
  <li>USB4: Bus série universel de génération 4</li>
  <li>UTC: Temps universel coordonné</li>
  <li>VFS: Système de fichiers virtuel</li>
  <li>VM: Machine virtuelle</li>
  <li>WAI: Interface Monde-Agent (World-Agent Interface)</li>
  <li>WAI2: Interface Monde-Agent version 2</li>
  <li>WAIOS: Substrat d'exploitation invariant au matériel</li>
  <li>WAN: Réseau étendu</li>
  <li>WASI: Interface système WebAssembly (WebAssembly System Interface)</li>
  <li>WASM: WebAssembly</li>
  <li>WGSL: WebGPU Shading Language</li>
  <li>WLIQKV01: En-tête magique de trame binaire entière désagrégée de cache KV</li>
  <li>WPP: World Population Prospects</li>
  <li>XNU: Noyau hybride de macOS</li>
  <li>ZC1: Format d'étendue zéro-copie version 1</li>
</ul>

<p class="font-mono text-xs text-brand-slate mb-6">
  Éditions imprimées d'archive : <a href="/pdfs/computational-raid-liquid-silicon.pdf">HTML vers PDF</a> · <a href="/pdfs/latex/computational-raid-liquid-silicon.pdf">PDF LaTeX composé</a> (<a href="/pdfs/latex/computational-raid-liquid-silicon.tex">.tex</a>) · <a href="/tutorials/?lab=lab-25-ucb-v2-3-sensory-bci-raid-h66">Laboratoire guidé #25</a> · <a href="/replication/#ucb-v2-3-sensory-bci-computational-raid-h66">Kit de réplication #27</a> · Reçu exécutable du crate <code>#![no_std]</code> <code>UCB v2.3.0 (@ 3514d91)</code> : <a href="/data/computational-raid-conformance.json">/data/computational-raid-conformance.json</a> (<code>6,203 B</code>, <code>SHA-256 766253fe...</code>, <code>BLAKE3 b8664825...</code>) · Reçus déterministes et multi-fondeurs en direct (<code>9 / 9</code> fichiers, vérifiés en SHA-256 via <code>--verify-replay</code>) : <a href="/data/liquid-raid/manifest.json">/data/liquid-raid/manifest.json</a> (<code>sha256: 5f6b929907099915...</code>) · Empreintes en direct sur 3 fondeurs : <a href="/data/liquid-raid/live-cross-vendor-digests.json">/data/liquid-raid/live-cross-vendor-digests.json</a>
</p>

> **Principe directeur : l'accès au calcul est le produit. Une rente fermée ne l'est pas.** Sur une population mondiale estimée à **`8.301 milliards`** de personnes à la mi-2026 (`UN WPP 2024`), des milliards d'ordinateurs portables, de postes fixes, de stations de travail et de modules périphériques performants demeurent inutilisés ou enfermés derrière des silos logiciels mono-fournisseur pendant que les centres de données centralisés rationnent l'inférence de pointe derrière des goulets d'approvisionnement matériel et une spécialisation à `2.5 kW` par serveur. Open Interface Engineering conçoit le **RAID Computationnel** afin que le matériel détenu reste inconditionnellement sous le contrôle de son propriétaire, que les bacs à sable par capacités à refus par défaut (domaines de protection `seL4` et capsules `WASI`) constituent l'unique unité d'ordonnancement plutôt que l'accès root à l'hôte, et que l'exécution tolérante aux fautes entre fondeurs concurrents ne coûte que **`1.006×` à `1.503×`** l'énergie d'une exécution unique là où s'appliquent la vérification algébrique ou la parité, au lieu de **`5.000×`** en réplication byzantine brute.

---

<div id="abstract" class="anchor-alias" aria-hidden="true"></div>

## Résumé

La mise en commun d'ordinateurs hétérogènes au sein d'un bassin fiable et à haut débit s'est heurtée de façon répétée à deux écueils opposés : les noyaux transparents à Image Système Unique (`SSI`) s'effondrent dès que des défauts de page à grain fin ou des activations systoliques traversent des interconnexions locales `250×` à `14,124×` plus lentes que les liaisons sur boîtier, tandis que la tolérance aux fautes byzantines (`BFT`) naïve multiplie l'énergie de calcul par `2f + 1` (`5.0×` pour $f = 2$) et échoue totalement face à une dérive flottante inter-fondeurs de `1-4 ULP`. À l'inverse, l'externalisation cryptographique (`FHE` et `zkML`) gonfle l'énergie du prouveur d'un facteur **$10^3\times$ à $10^5\times$**, rendant le calcul privé quotidien économiquement inaccessible.

Cette étude formalise et valide empiriquement le **RAID Computationnel pour le Silicium Liquide** : une discipline isolée par capacités qui transpose les concepts classiques de redondance des baies de stockage (`RAID 0`, `RAID 1`, `RAID 5`, `RAID 6`, `Scrub` en arrière-plan et basculement `Hot Spare`) sur des morphismes computationnels en anneaux entiers exacts ($H_{\text{proc}} = 0$). En remplaçant les approximations synthétiques `TDP × utilization` (mise à niveau télémétrique `Phase 0`) et les chaînes témoins statiques (`"mill-core-step-canonical"`) par une **exécution matérielle multi-fondeurs en direct (`Phase 1`)** sur trois architectures physiques de silicium : **`Apple M3 Ultra`** (`arm64` macOS, `IOReport` sans privilèges root via `macmon pipe`), **`AMD Ryzen AI Max+ 395`** (`x86_64` Linux, `RAPL` `energy_uj` + hwmon `amdgpu`) et **`Intel Core i9-13900H`** (`x86_64` Linux, `RAPL` `energy_uj`), les cinq charges évaluées (`W1` papillons pythagoriciens de Givens canonique `(3,4,5)` et soutenu à `8` triplets, `W2` `GEMM` `int8`/ternaire `512×512`, `W3` `GEMM` tuilé à l'échelle `4096` et `W4` décodage autorégressif de `64` tokens) produisent des **empreintes `SHA-256` et `BLAKE3` 100% identiques** chez les trois fondeurs tout en inversant le gagnant énergétique d'un facteur **`4.4×` à `6.0×`** selon la géométrie de la charge. Sur **`10,000` essais déterministes avec injection de fautes par hypothèse (`H0` à `H4` plus Contrôle Négatif)**, les quorums progressifs `Compare-3 -> 3-of-5` (`H0`) réduisent l'énergie d'`Always-5` de **`39.90%` en homogène / `72.89%` trié par joules** (`0 / 10,000` fautes manquées) ; le `GEMM` codé Reed-Solomon `MDS` (`H1`) s'exécute à **`0.301×` ($K=8, N=12$) et `0.400×` ($K=4, N=8$)** de l'énergie du miroir quintuple (`0 / 10,000` corruptions byzantines ou par effacement manquées) ; les contrôles de Freivalds post-engagement à graine secrète (`H2`) arrêtent **`10,000 / 10,000` (`100%`)** matrices forgées dans le noyau qui trompent l'`ABFT` à vecteur fixe de Huang-Abraham (`100%` de fausses acceptations) pour **`1.0057×`** ($n = 4096$) de l'énergie d'une exécution unique ; la répartition `LP` dimensionnée par capacités (`H3`) explique le ralentissement `40 -> 22 tok/s` sur `3` nœuds de `mac-ssi` sous capacité lâche et économise **`45.02%` d'énergie (`2.53×` de gain sur la durée totale)** face au partage égal sous échéance stricte ; les chocs `1.5×` sur puce unique (`H4`) suivent exactement la borne $1 + 0.5/N$ (**`+10.00%` à $N = 5$** contre `+50.0%` sur puce unique, `100%` d'invariance d'empreinte) ; et un compilateur ordonné de politiques en `7` étapes oriente **`10,000 / 10,000`** noyaux ramifiés d'analyse syntaxique et de validation strictement vers `parity_eligible = false`.

| Étiquette | Portée épistémique et télémétrique (`measured_j ⊥ reported_j ⊥ est_j ⊥ unmetered`) |
| :--- | :--- |
| **Mesuré (Flotte en direct)** | Exécutions reproductibles d'Open Interface Engineering munies d'empreintes cryptographiques (`SHA-256` + `BLAKE3`). La télémétrie matérielle de cette étude relève strictement de `reported_j` (`IOReport` sans root sous `macOS` via `macmon pipe` sur `Apple M3 Ultra` ; `powercap` `intel-rapl:0/energy_uj` et hwmon `amdgpu` sous `Linux` sur `AMD Zen 5` et `Intel Core i9-13900H`), sans jamais être additionnée ni confondue avec un shunt DC externe `measured_j` (`TI INA238` sur `Jetson Thor`), un modèle `SPICE` `est_j` ou des rejeux logiciels `unmetered`. |
| **Littérature / Rapporté** | Mesures évaluées par des pairs portant sur des systèmes, la tolérance aux fautes ou des circuits rapportées par des auteurs externes sur leurs propres bancs (`uBFT`, `Chop Chop`, `Contagion`, `HeteroMosaic`, `ParaVerser`, `MEEK`, `CENTAUR`, `Occamy`). |
| **Rapporté par l'entreprise** | Spécifications silicium, tarifs ou enveloppes de baie divulgués par les constructeurs (`Apple`, `AMD` / `Taalas`, `Marvell` / `Penguin Solutions`), en signalant explicitement les affirmations informelles non vérifiées lorsque les publications primaires les omettent. |
| **Projection** | Bornes analytiques d'échelle conditionnées à des paramètres explicites (tels que le gain générationnel d'`Apple M6` ou les dénominateurs démographiques mi-2026 de `UN WPP 2024`). |

---

<div id="1-ownership-capability-boundaries-and-forty-years-of-single-system-image-lessons" class="anchor-alias" aria-hidden="true"></div>

## 1. Propriété, frontières de capacités et quarante ans d'enseignements sur l'image système unique

<div id="11-why-compute-access-beats-artificial-moatsand-how-private-data-changes-the-cost-equation" class="anchor-alias" aria-hidden="true"></div>

### 1.1 Pourquoi l'accès au calcul l'emporte sur les rentes artificielles, et comment les données privées modifient l'équation des coûts

Traiter l'orchestration du calcul comme une couche propriétaire d'extraction de rente répète l'erreur centrale de l'enfermement infonuagique : les utilisateurs cèdent la garde tant de leur matériel que de leur contexte privé pour relouer des points d'accès par lots. Dans l'architecture du Silicium Liquide, **l'accès au calcul est le produit et une rente fermée ne l'est pas** :

1. **Le matériel détenu demeure sous la souveraineté locale de son propriétaire.** La participation à un bassin domestique, de laboratoire, d'entreprise ou civique ne transfère jamais d'identifiants root ni de visibilité ambiante sur le système de fichiers `POSIX`. Chaque participant conserve une révocation unilatérale instantanée (`revoke_cdt_and_zeroize`).
2. **Les bacs à sable par capacités à refus par défaut constituent l'unique unité d'ordonnancement.** Les tâches n'arrivent que sous forme de morphismes bornés `LIQB1` de `64` octets ([`/papers/liquid-language/`](/papers/liquid-language/)) ou `WAIOS-SLS-ZC1` ([`/papers/liquid-silicon/`](/papers/liquid-silicon/)) s'exécutant dans des domaines de protection `seL4` (`perms = "r"` sur les étendues d'entrée, zéro socket réseau ambiant) ou des capsules déterministes `wasm32-wasip1`.
3. **Thermodynamique explicite des données privées (taxe cryptographique de `10^3×-10^5×` contre vérification locale préalable à `~1.01×`).** Lorsque les entrées sont publiques ou partagées au sein de la flotte locale de confiance d'un propriétaire (comme les Mac et stations Linux d'un studio), le calcul se répartit librement entre nœuds par parité `MDS` ou quorums progressifs. Lorsque les entrées contiennent un état personnel sensible, clinique ou sensoriel `BCI` ([`/papers/sensory-channel-collapse-bci-intent/`](/papers/sensory-channel-collapse-bci-intent/)), externaliser des fragments bruts vers des nœuds tiers non fiables divulgue le texte clair, tandis qu'encapsuler un `GEMM` dense dans un Chiffrement Entièrement Homomorphe (`FHE`) ou des preuves d'apprentissage automatique à divulgation nulle (`zkML`) multiplie l'énergie et la latence par **$10^3\times$ à $10^5\times$** [1]. Le RAID Computationnel énonce cette frontière sans détour au lieu de la masquer : les charges privées demeurent sur le matériel contrôlé par le propriétaire (en utilisant des poids publics ou des Mill Cores publics récupérés via `CAS`) et s'appuient sur un balayage local de Freivalds à `~1.01×` ou une isolation par capacités en enclave de confiance plutôt que de brûler `10,000×` joules de prouveur chez des pairs non fiables.

<div id="12-historical-audit-nine-single-system-image-ssi-and-pool-architectures-19852026" class="anchor-alias" aria-hidden="true"></div>

### 1.2 Audit historique : neuf architectures d'image système unique (`SSI`) et de mise en commun (`1985-2026`)

Avant de concevoir un bassin de calcul distribué, cinquante ans d'histoire des systèmes d'exploitation doivent être examinés lucidement. Chaque système ayant tenté de faire croire à des ordinateurs distincts qu'ils partageaient une RAM uniforme à l'échelle de la nanoseconde sur des câbles ordinaires s'est fracassé sur le même mur physique ; chaque système ayant duré a respecté des frontières explicites de couplage :

| Système et époque | Mécanisme architectural | Là où il a réussi | Pourquoi il a plafonné ou où se situe sa limite physique |
| :--- | :--- | :--- | :--- |
| **`MOSIX`** (`1985-2018`) [2] | Migration transparente de processus UNIX/Linux dans le noyau (`fork` + équilibrage dynamique) | Les processus par lots intensifs en CPU à gros grain migraient proprement sur grappes universitaires | Les fils à mémoire partagée, régions `mmap`, contextes GPU et sockets `IPC` actifs clouaient les processus à leur nœud d'origine |
| **`Sprite`** (`UC Berkeley`, `1988`) [3] | Système de fichiers réseau partagé + éviction/migration de processus vers des stations de bureau inactives | Exploitait les cycles inactifs des stations avec un cache distant rapide de fichiers | Chaque appel système distant remontait vers la station d'origine, créant un goulet de coordination sous forte charge d'E/S |
| **`Amoeba`** (`1990`) [4] | Micronoyau + objets cryptographiques de capacité + bassin partagé de processeurs en baie | Sécurité nette par capacités (`port + rights + random check field`) et `RPC` rapide | Imposait d'abandonner les applications `POSIX` ; dépourvu de mémoire accélérateur zéro-copie et de codage algébrique des fautes |
| **`Plan 9`** (`Bell Labs`, `1990-1995`) [5] | Espaces de noms par processus montant des serveurs distants de `CPU`, stockage et périphériques sur `9P` | A survécu conceptuellement dans les espaces de noms Linux et `WASI` en gardant la distribution explicite | N'a jamais visé le découpage sous-noyau de tenseurs, la planification mémoire GPU ni la vérification byzantine du silicium |
| **`Kerrighed` / `OpenSSI`** (`2001-2010`) [6] | Illusion complète d'un noyau Linux unique (`PID`, `IPC`, `DSM` logicielle sur défauts de page) | Exécutait des scripts multi-processus non modifiés comme une seule machine virtuelle | S'est effondré sous la dérive des correctifs profonds du noyau Linux et le va-et-vient de défauts de page de `4 KB` (`false sharing`) sur Ethernet |
| **`SGI Altix`** (`NUMAlink`, `2003-2011`) | Matrice matérielle propriétaire `ccNUMA` cohérente en cache reliant des centaines de sockets | Chargements distants de lignes de cache sous la microseconde pour codes `HPC` à mémoire partagée | Coût prohibitif de l'interconnexion propriétaire et **zéro confinement des fautes** : une seule erreur `ECC` ou noyau irrécupérable faisait tomber toute la `SSI` multi-baies |
| **`HTCondor`** (`1988-présent`) [7] | Appariement de capacités ClassAd + point de reprise/migration de travaux entiers sur machines inactives | `38` ans de longévité en production dans les laboratoires nationaux sur travaux indépendants à gros grain | Ordonnance des travaux entiers (`minutes-heures`), et non l'inférence interactive sub-seconde ni les tuiles matricielles codées |
| **`BOINC`** (`2004-présent`) [8] | Bassin volontaire planétaire par réplication redondante multi-hôtes (`Compare-2/3`) | A validé la mutualisation de matériel grand public non fiable sur des millions d'hôtes | Limité aux tâches massivement parallèles ; les écarts flottants IEEE-754 imposaient des validateurs flous ad hoc (`homogeneous redundancy`) |
| **`mac-ssi`** (`OpenIE`, `2026`, `Mesuré`) | Envoi de processus entiers `ssi run` ; planificateur d'ensemble de travail Metal `ssi serve` (`75%-93%` `RAM`) ; `DSM` `MOESI` `SIGBUS` `ssi-memory` ; moteur Metal mono-nœud `g52` | Bassin de `4` Mac à `608 GB` ; `120B-Q3` à **`40 tok/s` (`1` nœud `M3 Ultra`)** et `22 tok/s` (`3` nœuds) ; `DSM` `MOESI` vérifiée matériellement à **`177 MB/s`** ; vitesse du noyau `DSA` mono-nœud `g52` | A démontré empiriquement que découper sur `3` nœuds un modèle de `66 GB` tenant sur `1` nœud fait perdre **`45%` de vitesse (`40 -> 22 tok/s`)**, et que la `DSM` `TCP` à `177 MB/s` se situe **`14,124×` sous** `UltraFusion` à `2.5 TB/s` |

Le verdict historique est sans appel : **le moteur Metal mono-nœud `g52` de `mac-ssi` et le placement à gros grain `ssi run` réussissent exactement pour la même raison physique que `Plan 9`, `HTCondor` et `BOINC`, tandis que le découpage naïf en pipeline sur 3 nœuds d'un modèle résidant sur 1 nœud perd en vitesse pour la raison exacte qui a paralysé la `DSM` sur défauts de page de `Kerrighed`.** La physique des interconnexions interdit de traiter un câble à `10 GB/s` comme du silicium à `2,500 GB/s`.

---

<div id="2-computational-raid-matrix-granularity-boundaries-and-freedom-to-operate" class="anchor-alias" aria-hidden="true"></div>

## 2. Matrice du RAID computationnel, frontières de granularité et liberté d'exploitation

<div id="21-mapping-storage-raid-onto-exact-ring-computational-morphisms" class="anchor-alias" aria-hidden="true"></div>

### 2.1 Transposition du RAID de stockage aux morphismes computationnels sur anneaux exacts

Le RAID de stockage classique (Patterson, Gibson et Katz, 1988 [9]) a remplacé les disques uniques coûteux des grands systèmes par des matrices de disques courants régies par des règles explicites de répartition par bandes, de mise en miroir, de parité et de balayage d'intégrité. Généraliser le RAID des blocs d'octets passifs aux **morphismes computationnels** actifs $y = F(x)$ requiert un préalable fondamental établi dans le Silicium Liquide ([`/papers/liquid-silicon/`](/papers/liquid-silicon/)) : **des anneaux entiers ou rationnels exacts ($H_{\text{proc}} = 0$)** afin que des fondeurs indépendants émettent des sorties identiques au bit près sur des entrées identiques. Dès lors que $H_{\text{proc}} = 0$ est vérifié, six niveaux distincts de **RAID Computationnel** émergent (`Figure 1`) :

| Niveau de RAID Computationnel | Analogue de stockage | Mécanisme de calcul sur morphismes $H_{\text{proc}} = 0$ | Tolérance byzantine / aux retardataires | Énergie nominale de calcul face à `1×` exécution unique | Classe de noyaux éligible |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **`RAID 0`** · *Répartition `LP` par capacités* | Répartition par blocs | Partitionner les tuiles/lots indépendants $x_i$ par programme linéaire $\min \sum x_i (e_{\text{comp},i} + e_{\text{move},i})$ s.c. $x_i / r_i \le D$ | $f = 0$ (accélérateur d'échéance et de débordement mémoire ; associer à `Scrub` ou `RAID 5`) | `1.00×` local ; `1.05×` sous $D$ strict (`45.0%` sous le partage égal) | Tuiles parallèles en données, pré-remplissage par lots ou modèles dépassant la mémoire d'un hôte ($W_{\text{mem}} > M_1$) |
| **`RAID 1`** · *Quorum progressif* | Mise en miroir de disques | `Compare-3` sur 3 fondeurs distincts ; escalade vers `3-of-5` (`resolve_bft_quorum_5`) uniquement en cas de désaccord d'empreintes | Répare $f = 2$ fautes byzantines arbitraires ou en collusion (bassin `2f + 1 = 5`) | **`3.005×`** (gain de `39.9%` homo / **`72.9%` hétéro** contre `5.0×` `Always-5`) | **Universel** sur tous les noyaux déterministes, y compris analyseurs ramifiés, portes `SAT`/`LRAT` et validations `seL4` |
| **`RAID 5`** · *Parité codée `MDS`* | Bandes à parité simple/multiple | Codage systématique par blocs de lignes Reed-Solomon / Cauchy `MDS` $N = K + 2f$ sur $\mathbb{F}_{2^{61}-1}$ [10, 11] + décodage de Berlekamp-Welch [12] | Répare $f$ corruptions byzantines inconnues **ou** $2f$ effacements de retardataires en `0` réessai | **`1.503×`** ($K=8,N=12$) à **`2.002×`** ($K=4,N=8$) pour $f = 2$ | Opérateurs linéaires et bilinéaires (`GEMM` `int8` / ternaire, convolutions, projections `KV` ; $\deg = 1$) |
| **`RAID 6`** · *`LCC` de Lagrange* | Parité polynomiale double/généralisée | `Lagrange Coded Computing` [13] évaluant la fonction polynomiale de degré $\deg$ $F$ en $N \ge (K-1)\deg + S + 2A + 1$ points | Répare simultanément $A$ adversaires byzantins **et** $S$ retardataires | **`2.750×`** pour $K=4, \deg=2, A=2, S=0$ ($N = 11$) | Noyaux polynomiaux de degré borné ($\deg = 2$ norme quadratique / formes bilinéaires ; bascule vers `RAID 1` dès $\deg \ge 3$) |
| **`Scrub`** · *Freivalds à graine secrète* | Balayage disque en arrière-plan | Un travailleur calcule $C = AB$ ; le vérificateur contrôle $A(Br^{(t)}) \equiv Cr^{(t)} \pmod{2^{61}-1}$ pour $2f+1$ graines secrètes post-engagement [14] | Détecte **toute** matrice forgée avec probabilité $1 - (2^{61}-1)^{-(2f+1)}$, avec escalade sur échec | **`1.0057×`** ($n = 4096$) à **`1.031×`** ($n = 512$) pour $p_{\text{fault}} = 10^{-3}$ | Tâches asymétriques coûteuses à calculer et peu coûteuses à vérifier (`GEMM`, `SAT`->`LRAT`, témoin synthèse->`CEGIS`) |
| **`Hot Spare`** · *Rejeu `CAS` et bouclier* | Reconstruction sur disque de secours | Étendues `BLAKE3` adressées par contenu `WAIOS-SLS-ZC1` (`2.92 ns` de liaison) + substitution hétérogène $1 + (\alpha - 1)/N$ | Basculement instantané sans état entre nœuds `ARM64` et `x86_64` | `0` calcul en veille ; bouclier de variance de flotte `1 + 0.5/N` | Mill Cores sans état ou jalonnés, compétences `SLS` solidifiées et caches désagrégés `WLIQKV01` |

![Figure 1 : Taxonomie du RAID Computationnel, multiplicateurs énergétiques et quatre niveaux de granularité d'exécution](/figures/computational-raid/raid-compute-taxonomy-and-granularity.svg)

<div id="22-four-level-coupling-granularity-principle-instruction--kernel--function--program" class="anchor-alias" aria-hidden="true"></div>

### 2.2 Principe des quatre niveaux de granularité de couplage (`Instruction / Kernel / Function / Program`)

Qu'une primitive de RAID Computationnel apporte un gain ou une régression est dicté par le rapport entre travail arithmétique et transfert d'interconnexion à travers quatre granularités physiques :

1. **Niveau 1 : Instruction / Ligne de cache / `DSM` sur défauts de page (`< 1 ns` de calcul contre `10-200 µs` sur câble) :** Un `Apple M3 Ultra` transfère les données à travers son interposeur sur boîtier `UltraFusion` à **`2,500 GB/s`** (`2.5 TB/s`). Un câble direct `Thunderbolt 5` (`TB5`) délivre `80 Gbps` (**`10 GB/s` par sens**, soit une **falaise de bande passante de `250×`**), l'`USB4` (`30 Gbps`) délivre **`3.75 GB/s`** (falaise de `667×`), et la `DSM` sur défauts de page `SIGBUS` `MOESI` de `mac-ssi` sur `IP`/`TCP` atteint **`177 MB/s`** (**`14,124×` sous `UltraFusion`**). Par conséquent, la tolérance aux fautes au niveau de l'instruction relève strictement de la puce elle-même via des modules `RRNS` à `6` canaux $\{241, 247, 251, 253, 255, 256\}$ ([`/papers/liquid-silicon/`](/papers/liquid-silicon/)), jamais de sockets réseau.
2. **Niveau 2 : Noyau d'opérateur à gros grain (tuile `GEMM` `n >= 4096` ou couche en débordement de capacité) :** Un `GEMM` $n \times n$ exécute $2n^3$ opérations sur $3n^2$ octets (intensité arithmétique $O(n)$). Répartir à travers `TB5` ou `USB4` fait perdre en vitesse et en énergie dès que le modèle tient déjà dans l'ensemble de travail GPU d'un seul hôte (`mac-ssi` `120B-Q3` `40 -> 22 tok/s`), mais l'emporte nettement lorsqu'un **débordement de capacité mémoire** ($W_{\text{mem}} > M_1$, tel que des modèles `400B-600B` sur `608 GB`) ou une **échéance stricte de latence** ($D < W / r_1$) exige un débit parallèle de tuiles associé à `Scrub` (`Freivalds`) ou `RAID 5` (parité `MDS`).
3. **Niveau 3 : Fonction de capacité / Morphisme de compétence (bac à sable `LIQB1` / `WAIOS-SLS-ZC1`) :** Les morphismes autonomes (`64 B` à `256 KB` d'entrées, reçus `BLAKE3` de `32 B`) s'exécutant dans des domaines de protection `seL4` ou des capsules `WASI` constituent le **régime de prédilection** des quorums progressifs `RAID 1`, des continuations spéculatives $K = 4$ et du rejeu inter-`ISA` en `Hot Spare`.
4. **Niveau 4 : Programme entier / Unité de lot (`ssi run`, `HTCondor`, `BOINC`) :** Aucune barrière réseau en cours d'exécution ; placer la tâche entière sur l'hôte inactif le plus sobre n'induit qu'un surcoût d'interconnexion quasi nul.

<div id="23-freedom-to-operate-fto-boundary-storageserver-rais-vs-algebraic-coded-compute" class="anchor-alias" aria-hidden="true"></div>

### 2.3 Frontière de liberté d'exploitation (`FTO`) : `RAIS` stockage/serveur face au calcul algébrique codé

Une démarcation technique et juridique nette sépare la redondance d'équipements de stockage et de serveurs du RAID Computationnel algébrique :

- **Redondance d'équipements de stockage et de serveurs virtuels (`RAIS`) :** Le brevet délivré `US 12,710,880 B2` et sa continuation `US 2026/0377069 A1`, cédés à *Deeply Human Inc.* ("Redundant Array of Independent Servers"), portent sur la distribution et la reconstruction de **blocs de données stockés, de volumes d'état de serveurs virtuels et de bandes de parité de contrôleurs de stockage** à travers des serveurs reliés en réseau en tant que substitut matériel/stockage au RAID disque.
- **RAID Computationnel algébrique sur morphismes en anneaux exacts :** Aucune des primitives de la présente étude ne découpe en bandes des volumes passifs de disques ni des images de blocs de machines virtuelles. Le RAID Computationnel repose directement sur des **résultats d'informatique mathématique tombés dans le domaine public depuis des décennies** : vérification probabiliste d'identités polynomiales matricielles (`Freivalds`, `1979` [14]), interpolation polynomiale sur corps finis et décodage par polynôme localisateur d'erreurs (`Reed & Solomon`, `1960` [10] ; `Berlekamp & Welch`, `1986` [12]), `ABFT` par sommes de contrôle matricielles (`Huang & Abraham`, `1984` [15]), algèbre linéaire distribuée codée `MDS` (`Lee et al.`, `2018` [11]), `Lagrange Coded Computing` (`Yu et al.`, `2019` [13]) et micronoyaux à capacités formellement vérifiés (`seL4`, `Klein et al.`, `2009` [16]). Opérer sur des morphismes sans état bornés par capacités avec vérification de reçus `BLAKE3` et ordonnancement énergétique de Landauer relève d'un domaine mathématique orthogonal solidement ancré dans l'état de l'art antérieur.

---

<div id="3-thermodynamic-selection-rule-crossover-inequalities-and-the-7-step-policy-compiler" class="anchor-alias" aria-hidden="true"></div>

## 3. Règle thermodynamique de sélection, inégalités de croisement et compilateur de politiques en 7 étapes

<div id="31-landauer-multiple-objective-equations-12-and-three-exact-crossover-inequalities" class="anchor-alias" aria-hidden="true"></div>

### 3.1 Objectif en multiple de Landauer (`Equations 1-2`) et trois inégalités exactes de croisement

Pour classer les schémas de tolérance aux fautes sans heuristique arbitraire, chaque schéma candidat $s$ respectant le contrat cible de fautes et de retardataires $(f, S)$ ainsi que la frontière de confidentialité $\mathcal{C}$ est évalué par son **Multiple de Landauer** sans dimension $\Lambda_s$ rapporté au plancher thermodynamique d'engagement de bit `CODATA 2022` à température ambiante (`300 K`, $k_B T_{\text{amb}} \ln 2 = 2.870979\text{ zJ/bit}$) [17] :

$$
\Lambda_s = \frac{E_s}{B \cdot k_B T_{\text{amb}} \ln 2} \tag{1}
$$

où $B$ désigne le nombre de bits utiles de sortie validés auprès de l'appelant et $E_s$ l'énergie totale espérée du schéma $s$ au sein d'une unique classe homogène de télémétrie (`measured_j`, `reported_j` ou `est_j`). Parmi les schémas valides $\mathcal{S}_{\text{valid}}(f, S, \mathcal{C})$ respectant le plafond résiduel de fautes non détectées $\varepsilon_{\text{accept}}$ et l'échéance de latence $D$, le schéma optimal $s^*$ résout :

$$
s^* = \arg\min_{s \in \mathcal{S}_{\text{valid}}(f, S, \mathcal{C})} \Lambda_s \quad \text{subject to} \quad P_{\text{undetected}}(s) \le \varepsilon_{\text{accept}}, \quad T_{\text{makespan}}(s) \le D \tag{2}
$$

L'évaluation de l'Équation `(2)` fournit **trois inégalités de croisement en forme fermée** (`/data/liquid-raid/policy-compiler-and-landauer.json`) :

1. **Inégalité 1 : Vérifier d'abord (`Scrub`) domine la Parité Codée (`RAID 5`) dès qu'existe une vérification asymétrique peu coûteuse :**
   $$E_{\text{single}} + (2f + 1)E_{\text{verify}} + p_{\text{fault}} E_{\text{recover}} < \frac{K + 2f}{K} E_{\text{single}} + E_{\text{encode}} + p_{\text{fault}} E_{\text{decode}}$$
   Pour un `GEMM` $n \times n$ à $n = 4096$, $f = 2$ et $p_{\text{fault}} = 10^{-3}$, $(2f+1) = 5$ contrôles de Freivalds coûtent $\frac{15}{4096} E_{\text{single}} = 0.00366 E_{\text{single}}$ plus $0.002 E_{\text{single}}$ de reprise espérée = **`1.0057×`**, surpassant le `MDS` $K = 8, N = 12$ (`1.503×`) de **`33.1%`** et le miroir quintuple statique (`5.000×`) de **`79.89%`**.
2. **Inégalité 2 : La Parité Codée (`RAID 5` / `RAID 6` `LCC`) domine le Miroir Progressif (`RAID 1`) lorsque la vérification exige une réévaluation et que le degré polynomial $\deg$ reste faible :**
   $$\frac{(K - 1)\deg + S + 2f + 1}{K} E_{\text{single}} + E_{\text{codec}} < \Bigl(3 + 2\bigl(1 - (1 - p_{\text{fault}})^3\bigr)\Bigr) E_{\text{single}}$$
   Lorsqu'aucun vérificateur sous-cubique n'existe (par exemple pour des flux matrice-vecteur ou des blocs polynomiaux multicouches où contrôler la sortie revient à réévaluer l'opérateur), le `MDS` linéaire ($\deg = 1, S = 0, f = 2 \implies (K+4)/K = 1.50\times\text{-}2.00\times$) et le `LCC` quadratique ($\deg = 2, K = 4, f = 2 \implies 11/4 = 2.75\times$) battent `Compare-3 -> 5` (`3.005×`), tandis que les polynômes cubiques ou supérieurs ($\deg \ge 3 \implies 14/4 = 3.50\times > 3.005\times$) et les branchements non polynomiaux basculent vers le **Miroir Progressif `RAID 1`**.
3. **Inégalité 3 : La répartition `LP` par capacités (`RAID 0`) ne s'active qu'en cas de débordement mémoire ou d'échéance stricte :**
   $$\text{Stripe to node } i > 1 \iff \bigl(W_{\text{mem}} > M_1\bigr) \;\lor\; \left(\frac{W}{r_1} > D\right), \quad x^* = \arg\min_{x \ge 0} \sum_{i=1}^{m} x_i (e_{\text{comp},i} + e_{\text{move},i}) \;\;\text{s.t.}\;\; \frac{x_i}{r_i} \le D,\; \sum_{i=1}^{m} x_i = W$$
   Puisque $\sum_i (x_i / W)(e_{\text{comp},i} + e_{\text{move},i}) \ge \min_i e_{\text{comp},i}$, répartir sur des liaisons distantes ayant $e_{\text{move},i} > 0$ **ne réduit jamais** l'énergie non contrainte lorsque le nœud $1$ détient déjà le plus faible $e_{\text{comp},1}$ et respecte l'échéance $D$.

<div id="32-seven-step-ordered-policy-compiler-contract---energy---latency---supply" class="anchor-alias" aria-hidden="true"></div>

### 3.2 Compilateur ordonné de politiques en sept étapes (`Contract -> Energy -> Latency -> Supply`)

L'environnement d'exécution compile chaque descripteur de noyau `.liq` ou `WAIOS-SLS-ZC1` via un pipeline lexicographique déterministe en `7` étapes appliquant un ordre strict de priorité (**`1. Contract & Capabilities -> 2. Energy -> 3. Latency -> 4. Supply`**) :

1. **Étape 1 (`Porte de contrat / capacités`) :** Vérifier les bornes explicites de ressources `seL4` `CapDL` ou `WASI` ; refuser immédiatement toute autorité ambiante `POSIX` (`admitted = false`).
2. **Étape 2 (`Porte de déterminisme sur anneau exact`) :** Contrôler $H_{\text{proc}} = 0$. Les noyaux flottants sujets à une dérive d'associativité `ULP` ne peuvent recourir au vote exact d'empreintes inter-fondeurs et sont épinglés à une architecture unique ou à des bornes d'intervalles ([`/papers/numeric-regime-reconciliation/`](/papers/numeric-regime-reconciliation/)).
3. **Étape 3 (`Porte de confidentialité`) :** Si les entrées portent des étiquettes privées ou sensibles, interdire tout découpage externe non fiable ; sélectionner le `Scrub` local sur matériel détenu (`~1.01×`) sauf autorisation explicite d'un budget `FHE`/`zkML` ($10^3\text{-}10^5\times$).
4. **Étape 4 (`Porte de linéarité algébrique et d'éligibilité à la parité`) :** Inspecter l'entropie de branchement de l'AST et le degré polynomial. Tout branchement dépendant des données (`if`, saturation, flux de contrôle par table de correspondance, fusion de segmenteur, étape `SAT`/`LRAT`) force **`parity_eligible = false`**, excluant `RAID 5` et `RAID 6` sans condition.
5. **Étape 5 (`Minimisation énergétique de Landauer`) :** Parmi les schémas ayant franchi les Étapes 1 à 4, retenir $s^*$ minimisant $\Lambda_s$ (`Scrub` $<$ `MDS` $<$ `deg-2 LCC` $<$ `Escalating Compare-3->5` $<$ `Static Always-5`).
6. **Étape 6 (`Répartition LP sous échéance`) :** Résoudre l'Inégalité 3 (`solve_capability_lp`), en ne réveillant les nœuds distants que par ordre croissant strict de $e_{\text{comp},i} + e_{\text{move},i}$ jusqu'à clôture de $D$ et $M_i$.
7. **Étape 7 (`Diversité multi-fondeurs d'approvisionnement et secours actif`) :** Attribuer des fondeurs distincts (`Apple`, `AMD`, `Intel`, `NVIDIA`, `Qualcomm`) aux emplacements indépendants du quorum afin qu'aucun erratum microarchitectural corrélé ni choc d'approvisionnement mono-puce ne compromette le bassin.

---

<div id="4-live-three-vendor-hardware-execution-phase-0-telemetry--phase-1-digests" class="anchor-alias" aria-hidden="true"></div>

## 4. Exécution matérielle en direct sur trois fondeurs (télémétrie `Phase 0` et empreintes `Phase 1`)

<div id="41-replacing-tdp--utilization-phase-0-and-fixture-strings-phase-1-on-live-fleet-metal" class="anchor-alias" aria-hidden="true"></div>

### 4.1 Remplacement de `TDP × Utilization` (`Phase 0`) et des chaînes témoins (`Phase 1`) sur le matériel réel de la flotte

Les estimations préliminaires antérieures approximaient souvent l'énergie par `TDP × utilization` et testaient les combinateurs autonomes de quorum `#![no_std]` de `ucb-silicon` sur des chaînes témoins déterministes (`"mill-core-step-canonical"`). Pour combler simultanément ces deux lacunes :

- **`Phase 0` (Télémétrie matérielle sans privilèges root) :** Sur `macOS arm64`, notre banc diffuse toutes les `100 ms` la télémétrie énergétique matérielle `IOReport` sans privilèges root via `macmon pipe` (`chip_power`, `cpu_power`, `gpu_power`, `sys_power` -> `reported_j`). Sur `Linux x86_64`, il relève les compteurs matériels exacts en microjoules du boîtier avant et après l'exécution du noyau dans `/sys/class/powercap/intel-rapl:0/energy_uj` ainsi que la télémétrie `amdgpu` à `25 ms` dans `/sys/class/hwmon/*/power1_average` (`reported_j`), en nettoyant tous les fichiers temporaires de compilation dans `/tmp` à la sortie.
- **`Phase 1` (Exécution en direct `W1`-`W4` et quorum sur trois fondeurs) :** Le `2026-12-03 UTC`, des noyaux entiers C11 identiques (`-O3`, `ARM64 NEON` natif sous `Apple clang 21.0.0` contre `x86_64 AVX2` sous `Ubuntu clang 21.1.8`) ont été exécutés en direct par `SSH` sur trois machines physiques issues de trois fondeurs concurrents (`/data/liquid-raid/live-cross-vendor-digests.json`) :
  1. **Fondeur 1 (`Apple`) :** `Davids-Mac-Studio-M3-Ultra-256GB.local` (`Darwin 27.2.0 arm64`, **`Apple M3 Ultra`**, `256 GiB` `UMA`).
  2. **Fondeur 2 (`AMD`) :** `framework-128gb-0001` (`Linux 7.0.0-44-generic x86_64`, **`AMD Ryzen AI Max+ 395 w/ Radeon 8060S`**, `128 GiB`).
  3. **Fondeur 3 (`Intel`) :** `djc-asus-rog` (`Linux 7.0.0-43-generic x86_64`, **`13th Gen Intel Core i9-13900H`**).

| Charge en direct (`Phase 1`) | `Apple M3 Ultra` (`arm64` `IOReport` `reported_j`) | `AMD Ryzen AI Max+ 395` (`x86_64` `RAPL` `reported_j`) | `Intel Core i9-13900H` (`x86_64` `RAPL` `reported_j`) | `BLAKE3` et `SHA-256` identiques en direct sur 3 fondeurs (`0` bit de dérive) |
| :--- | :--- | :--- | :--- | :--- |
| **`W1` Papillon canonique `(3,4,5)`** (`dim = 4096`, `12` couches, `32 KB`) | **`0.027 ms`** (`0.0028 J` `reported_j`) | `0.095 ms` (`0.0888 J` `reported_j`) | `0.075 ms` (`0.1182 J` `reported_j`) | `BLAKE3`: `bd46d6925ab260c7...` · `SHA-256`: `e9a284015ea76a99...` (**3/3 + Python exact**) |
| **`W1` Papillon soutenu à `8` triplets** (`dim = 4096`, `25,000` passes chaînées) | **`906.69 ms`** (**`99.31 J`**, `3.97 mJ/pass`) | `5,737.56 ms` (`331.15 J`, `13.25 mJ/pass`) | `5,509.07 ms` (`307.61 J`, `12.30 mJ/pass`) | `BLAKE3`: `8211a656f4e2e71d...` · `SHA-256`: `572ddcff86c5ac60...` (**3/3 exact**) |
| **`W2` `Int8 × Ternary GEMM`** (`n = 512`, `160` passes, `1.05 MB`) | **`360.31 ms`** (**`37.65 J`**, **`0.235 J/GEMM`**) | `2,822.83 ms` (`224.79 J`, `1.405 J/GEMM`) | `3,092.31 ms` (`105.98 J`, `0.662 J/GEMM`) | `BLAKE3`: `b65079d3e187634f...` · `SHA-256`: `97727dd81e7eefdd...` (**3/3 exact**) |
| **`W3` `Int8 × Ternary GEMM` tuilé** (tuile `512 × 4096 × 4096`, `2` passes, `8.39 MB`) | **`391.41 ms`** (**`37.33 J`**, **`18.66 J/tile`**) | `2,129.22 ms` (`130.59 J`, `65.30 J/tile`) | `2,478.74 ms` (`109.73 J`, `54.86 J/tile`) | `BLAKE3`: `b607557df922a974...` · `SHA-256`: `f15262d9b22491bf...` (**3/3 exact**) |
| **`W4` Décodage Mill-Core `64` tokens** (`d = 512`, `vocab = 4096`, `120` flux = `7,680` tok) | `8,981.39 ms` (`922.39 J`, `120.1 mJ/tok`) | `5,761.30 ms` (`363.51 J`, `47.3 mJ/tok`) | **`5,167.70 ms`** (**`209.30 J`**, **`27.3 mJ/tok`**) | `BLAKE3`: `18db1da15ca03b7f...` · `SHA-256`: `de87a83f8651ec3a...` (**3/3 exact**, tokens `[8,7,7,0,0,9,8,12...]`) |

Deux enseignements empiriques ressortent immédiatement (`Figure 2`) :

1. **Clôture réelle sur 3 fondeurs des quorums `3-of-4` ($f = 1$) et `3-of-5` ($f = 2$) (`10,000 / 10,000` essais) :** Parce qu'`Apple`, `AMD` et `Intel` produisent indépendamment des empreintes identiques sur `256` bits à travers les cinq charges (et que `W1` coïncide voie par voie avec une référence indépendante en Python pur : `[497, 2661, -3975, 12552, -44752, -1273, -17272, 71496]`), l'injection directe de ces trois empreintes physiques en direct dans `resolve_bft_quorum_4` (`3` fondeurs en direct + `1` faute byzantine) et `resolve_bft_quorum_5` (`3` fondeurs en direct + `2` fautes byzantines simultanées indépendantes ou en collusion) répare **`10,000 / 10,000` (`100.0%`)** permutations aléatoires d'emplacements tout en rejetant `100%` des partages `2-of-4` et des compromissions à trois fautes `2-of-5`.
2. **Preuve en direct de l'échec des `TOPS` de crête selon la géométrie du calcul :** `Apple M3 Ultra` domine les charges vectorisables SIMD de `GEMM` et de papillon de largeur `4096` (`W1`-`W3`) d'un facteur **`5.4×` à `7.8×` en temps réel** et de **`3.3×` à `6.0×` en sobriété `reported_j`** (`0.235 J` contre `1.405 J` sur `W2`). Pourtant, sur `W4`, boucle autorégressive strictement sérielle mono-cœur bridée par la division entière tronquée sur `64` bits, les cœurs `x86_64` à haute fréquence turbo (`Intel Core i9-13900H` à **`209.30 J`** et `AMD Ryzen AI Max+ 395` à **`363.51 J`**) devancent `M3 Ultra` (`922.39 J`, où maintenir éveillé un boîtier `UMA` de `32` cœurs et `256 GB` pour un seul fil scalaire dissipe `~102.7 W` de puissance puce) avec **`4.41×` et `2.54×` moins de `reported_j`**. Seules des tables en direct `reported_j` / `measured_j` indexées par charge, et jamais les `TOPS` de crête, orientent à la fois `W3` et `W4` vers leur véritable minimum énergétique.

![Figure 2 : Reçus matériels d'identité au bit près sur trois fondeurs en direct et bancs d'injection de fautes H0-H4](/figures/computational-raid/live-cross-vendor-quorum-and-falsifiers.svg)

---

<div id="5-falsifiable-evaluation-h0h4-and-negative-control-10000-trials-each" class="anchor-alias" aria-hidden="true"></div>

## 5. Évaluation réfutable : `H0`-`H4` et contrôle négatif (`10,000` essais chacun)

Chaque hypothèse dans `scripts/liquid-raid/run_computational_raid_experiments.py` (`master_seed = 20261203`, `10,000` essais par schéma, rejeu déterministe vérifié via `--verify-replay`) éprouve un seuil quantitatif concret :

<div id="51-h0-escalating-mirror-compare-3---escalate-5-vs-always-5" class="anchor-alias" aria-hidden="true"></div>

### 5.1 `H0` Miroir progressif (`Compare-3 -> Escalate-5` face à `Always-5`)

Sous un modèle de menace byzantine $f = 2$ au sein d'un bassin à `5` fondeurs, ne lancer initialement que `2` répliques est vulnérable à la collusion car deux nœuds byzantins coalisés pourraient s'accorder sur une empreinte falsifiée. Lancer **`3` nœuds de fondeurs indépendants (`Compare-3`)** referme cette faille par le principe des tiroirs : si au plus $f = 2$ nœuds du bassin de `5` sont défaillants, tout accord unanime de `3` nœuds contient au moins $3 - 2 = 1$ nœud honnête, rendant l'unanimité à `3` voies exacte sans fausse acceptation. Ce n'est que lorsque l'Étape 1 observe un désaccord que le coordinateur réveille les nœuds `4` et `5` pour exécuter `resolve_bft_quorum_5` (`/data/liquid-raid/h0-escalating-mirror.json`) :

- **`SDC` nominale ($p_{\text{fault}} = 10^{-3}$) :** Escalade sur `26 / 10,000` essais (`3.0052×` contre `5.000×` d'énergie homogène = **`39.90%` de réduction**, franchissant le seuil `>= 35%` ; et **`72.89%` de réduction en `reported_j`** [`1.196 J` contre `4.413 J`] en interrogeant d'abord les `3` hôtes les plus sobres en joules de la flotte), avec **`0 / 10,000` faute non détectée**.
- **Attaques hostiles byzantines en collusion `f = 2` à `5%` + fautes aléatoires $10^{-2}$ :** Escalade sur `765 / 10,000` essais, économisant encore **`36.94%` d'énergie homogène** et **`67.49%` hétérogène** avec **`0 / 10,000` faute non détectée**. (Dans des bassins sans collusion à $f = 1$, `Compare-2 -> Escalate-3` mobilise `2.0022` répliques = **`49.95%` sous un `BFT` à `4` voies** et `33.26%` sous `Always-3`.)

<div id="52-h1-coded-parity-mds-coded-integerternary-gemm-over-mathbbf_261-1" class="anchor-alias" aria-hidden="true"></div>

### 5.2 `H1` Parité codée (`GEMM` entier/ternaire codé `MDS` sur $\mathbb{F}_{2^{61}-1}$)

Partitionner les activations `int8` $A$ en $K$ blocs de lignes et évaluer les fragments polynomiaux $\tilde{A}_s = \sum_{m=0}^{K-1} A_m x_s^m \pmod{2^{61}-1}$ sur $N = K + 2f$ travailleurs ($f = 2$) permet à chaque travailleur de calculer `1 / K` d'un `GEMM`. Au retour, une projection aléatoire fraîche de colonnes $r \in \mathbb{F}_{2^{61}-1}^{n}$ réduit les syndromes matriciels en un mot de code Reed-Solomon 1D résolu par localisation d'erreurs de Berlekamp-Welch (`berlekamp_welch_locate_2_errors`) suivie d'une interpolation exacte de Lagrange (`/data/liquid-raid/h1-coded-matmul-mds.json`) :

- **`K = 4, N = 8` ($f = 2$ byzantins ou $2f = 4$ retardataires) :** Coûte **`2.0020×`** les opérations d'un `GEMM` unique = **`0.4004×` de l'énergie du miroir quintuple** (`59.96%` d'économie, seuil `<= 0.5×` franchi), reconstruisant des entiers signés exacts sur **`10,000 / 10,000`** essais byzantins d'emplacement inconnu et d'effacement de `4` fragments (`0` corruption non détectée).
- **`K = 8, N = 12` ($f = 2$ byzantins ou $2f = 4$ retardataires) :** Coûte **`1.5029×`** les opérations d'un `GEMM` unique = **`0.3006×` de l'énergie du miroir quintuple** (`69.94%` d'économie), atteignant à nouveau **`10,000 / 10,000`** reconstructions exactes au bit près (`0` corruption non détectée).

<div id="53-h2-verify-first-secret-seed-freivalds-vs-forged-huangabraham-abft" class="anchor-alias" aria-hidden="true"></div>

### 5.3 `H2` Vérifier d'abord (`Secret-Seed Freivalds` face à `Huang-Abraham ABFT` forgé)

L'`ABFT` classique de Huang-Abraham [15] vérifie les sommes de lignes et de colonnes à l'aide d'un **vecteur de pondération fixe et publiquement connu** $\mathbf{1} = (1, \dots, 1)^T$. Sur `10,000` essais adversariaux (`/data/liquid-raid/h2-freivalds-verify-first.json`), un attaquant injecte des perturbations équilibrées en damier $2 \times 2$ ($\Delta_{i_1,j_1} = +\delta, \Delta_{i_1,j_2} = -\delta, \Delta_{i_2,j_1} = -\delta, \Delta_{i_2,j_2} = +\delta$) appartenant simultanément aux noyaux droit et gauche de $\mathbf{1}$ :

- **`ABFT` à vecteur fixe de Huang-Abraham :** Subit **`10,000 / 10,000` (`100.0%`) fausses acceptations** : chaque matrice corrompue franchit silencieusement les invariants de sommes de lignes et de colonnes.
- **Freivalds post-engagement à graine secrète ($2f + 1 = 5$ contrôles $\pmod{2^{61}-1}$) :** Comme $r^{(1)}, \dots, r^{(5)}$ sont tirés d'un CSPRNG *après* l'engagement de $C'$ par le travailleur, l'adversaire a une probabilité de tromperie d'au plus $(2^{61}-1)^{-5} = 1.53 \times 10^{-92}$. Freivalds à graine secrète intercepte **`10,000 / 10,000` (`100.0%`)** matrices forgées (`0` fausse acceptation) pour **`1.0057×`** l'énergie d'une exécution unique à $n = 4096$ (`18.768 J` contre `18.663 J` sur `M3 Ultra`, **`79.89%` sous `Always-5`**) et **`1.0313×`** à $n = 512$ (`<< 1.2×` du seuil).

<div id="54-h3-capability-sized-lp-striping-vs-equal-split-and-mac-ssi-grounding" class="anchor-alias" aria-hidden="true"></div>

### 5.4 `H3` Répartition `LP` dimensionnée par capacités face au partage égal et ancrage sur `mac-ssi`

La résolution du `LP` de capacités sur les débits mesurés de `W3` dans la flotte (hôte local `Apple M3 Ultra` avec `UltraFusion` à `5.110 tiles/s`, `18.663 J/tile` ; `Apple M5 Max` sur `TB5` à `10 GB/s` à `3.450 tiles/s`, `21.820 J/tile` incluant `0.42 J` d'énergie de transfert `TB5` ; `AMD Ryzen AI Max+ 395` sur `USB4` à `30 Gbps` à `0.939 tiles/s`, `66.247 J/tile` incluant `0.95 J` d'énergie de transfert ; `/data/liquid-raid/h3-lp-capability-striping.json`) vérifie les deux volets de l'Inégalité 3 :

1. **Échéance lâche ($W = 100$ tuiles, $D = 25.0\text{ s} \ge 19.57\text{ s}$) :** Le `LP` attribue **`100.0%` au `M3 Ultra` et `0.0%` aux nœuds distants** (`1,866.3 J`), expliquant quantitativement pourquoi `ssi serve` de `mac-ssi` a chuté de **`40 tok/s` (`1` nœud `M3 Ultra`)** à **`22 tok/s` (`3` nœuds `ggml-rpc`)** alors que `Super-120B-Q3` (`~66 GB`) tenait déjà dans l'ensemble de travail Metal d'environ `~238 GB` d'un seul Studio de `256 GB`.
2. **Échéance stricte ($W = 100$ tuiles, $D = 14.0\text{ s} < 19.57\text{ s}$) :** L'exécution mono-nœud ne peut respecter $D$. Le partage égal naïf `Equal-Split` (`33.33` tuiles chacun) bloque derrière le nœud le plus lent (`35.49 s` de durée totale = **`2.818 tiles/s`**, manquant le `SLA` de `14.0 s`) tout en consommant `3,557.7 J`. Le `LP` par capacités alloue `71.54` tuiles au `M3 Ultra`, `28.46` tuiles au `M5 Max` (`TB5`) et `0.0` au nœud `USB4`, respectant exactement $D = 14.0\text{ s}$ (**`7.143 tiles/s` = `2.535×` plus rapide que la borne minimale du partage égal**) pour **`1,956.1 J` (`45.02%` de réduction d'énergie**, et **`44.83%` d'économie moyenne** sur `10,000` échéances strictes aléatoires, largement au-dessus du seuil `> 15%`).

<div id="55-h4-15-single-chip-swap-shield-and-10000-trial-branchy-negative-control" class="anchor-alias" aria-hidden="true"></div>

### 5.5 `H4` Bouclier de remplacement mono-puce `1.5×` et contrôle négatif ramifié sur `10,000` essais

- **`H4` (Bouclier de perturbation de flotte `1 + 0.5/N`, `/data/liquid-raid/h4-chip-swap-shield.json`) :** Soumettre `1` nœud à une accélération générationnelle de `1.5×` ou à un bridage/remplacement de `1/1.5×` (`0.667×`) fait osciller une architecture mono-puce ($N = 1$) de **`+50.00%` / `-33.33%`** (amplitude `>= 30%`). Sur un bassin Liquid RAID à $N$ nœuds réparti par capacités, la capacité globale suit $1 + (\alpha - 1)/N$ : **`+16.67%` / `-11.11%` pour $N = 3$** et **`+10.00%` / `-6.67%` pour $N = 5$**, avec **`10,000 / 10,000` (`100.0%`) d'invariance de l'empreinte de référence `BLAKE3`**. Même la hausse projetée de l'`Apple M6` de `~10%-12%` en `1T` et `~21%-27%` en `MT` par rapport au `M5` ne déplace un bassin à `5` nœuds que de `+4.2%-5.4%`, neutralisant toute dépendance forcée aux mises à niveau d'un fournisseur unique.
- **Contrôle négatif (`Exclusion de parité des noyaux ramifiés`) :** Sur `10,000` noyaux non linéaires à branchements (`json_wai2_strict_parser`, `sel4_capdl_commit_gate`, `bpe_branch_tokenizer`, `rup_lrat_clause_checker`, `conditional_cinder_rollback`), l'Étape 4 du compilateur de politiques fixe **`parity_eligible = false` sur `10,000 / 10,000` (`100.0%`)** (`0` erreur d'aiguillage), tandis que forcer la parité linéaire $g(x_1 + x_2) \stackrel{?}{=} g(x_1) + g(x_2)$ sur des opérateurs ramifiés par morceaux échoue à **`10,000 / 10,000` (`100.0%`)** vérifications algébriques.

![Figure 3 : Sélection de schémas par multiple de Landauer, compilateur ordonné de politiques en 7 étapes et grille d'approvisionnement post-TOPS](/figures/computational-raid/landauer-policy-compiler-and-procurement.svg)

---

<div id="6-post-tops-hardware-procurement-rubric-and-2026-frontier-landscape" class="anchor-alias" aria-hidden="true"></div>

## 6. Grille d'approvisionnement matériel post-TOPS et paysage de pointe 2026

<div id="61-replacing-peak-tops-with-a-five-axis-procurement-rubric" class="anchor-alias" aria-hidden="true"></div>

### 6.1 Remplacer les `TOPS` de crête par une grille d'approvisionnement à cinq axes

Les `TOPS` de crête ignorent la résidence mémoire, les falaises d'interconnexion, le coût de vérification et la consommation de veille du boîtier. Le RAID Computationnel remplace les `TOPS` de crête par cinq coordonnées mesurables d'approvisionnement (`Figure 3`) :

1. **Joules vérifiés par tâche ($J_{\text{verified}}$ par classe de charge) :** Mesurer `measured_j` ou `reported_j` en incluant la vérification Freivalds/MDS/quorum tant sur les tuiles denses (`W3`) que sur le contrôle sériel (`W4`).
2. **Dollars par gigaoctet utile d'ensemble de travail accélérateur (`$ / Working-Set GB`) :** Comme l'a démontré matériellement `plan_shards` dans `mac-ssi`, Metal sous macOS plafonne les tampons GPU utilisables entre `75%-93%` de la `RAM` physique moins la réserve `KV` et de travail. L'approvisionnement doit tarifer les **gigaoctets utiles d'ensemble de travail sans `OOM`**, jamais la `RAM` brute affichée, et appliquer une arithmétique exacte : un **Mac Studio `Apple M5 Ultra` doté de `512 GB` (`$22,299`, `Rapporté par l'entreprise`)** égale la mémoire brute de **`8` Mac mini `M5 Pro` de `64 GB` (`8 × 64 GB = 512 GB` ; alors que `5 × 64 GB = 320 GB`, et non `512 GB`)**, tout en évitant `7` falaises externes de bande passante `TB5` de `250×` chaque fois qu'un modèle `350B-450B` tient dans un unique boîtier `UltraFusion` de `512 GB`.
3. **Rapport de bande passante boîtier/réseau et énergie de transfert ($B_{\text{pkg}} / B_{\text{link}}, e_{\text{move}}$) :** Comparer les `2.5 TB/s` sur boîtier d'`UltraFusion` aux `10 GB/s` du `TB5` direct (`hop_limit = 1` pour `RDMA`, zéro concentrateur) et aux bassins optiques de mémoire à l'échelle de la baie tels que le **bassin mémoire photonique `CXL` de `16 TB` présenté à `SC26` par `Marvell` / `Penguin Solutions`** (`Rapporté par l'entreprise`).
4. **Télémétrie sans privilèges root et débit entier sur anneaux exacts :** Exiger des rails accessibles `IOReport`, `RAPL` ou `INA238` associés à des pipelines rapides `int8`/`int32`/`int64` exempts de non-associativité flottante `FMA`.
5. **Indépendance des fautes inter-fondeurs (`>= 3` fondeurs distincts) :** Ne jamais peupler tous les emplacements d'un quorum `RAID 1` ou `RAID 5` à partir d'une même fonderie, microarchitecture ou chaîne de compilation.

<div id="62-situating-computational-raid-against-20242026-research-and-silicon-milestones" class="anchor-alias" aria-hidden="true"></div>

### 6.2 Situer le RAID computationnel face aux jalons de recherche et de silicium 2024-2026

| Référence / Système 2024-2026 | Métrique principale et classe de divulgation | Relation structurelle avec le RAID Computationnel |
| :--- | :--- | :--- |
| **`Taalas HC1` (rachat à `$2.9B` par `AMD`, 17 nov. 2026)** [18] | `53B` transistors, réticule `815 mm²`, poids `3/6-bit` en `ROM` à masque, `2.5 kW/server` (`Rapporté par l'entreprise` ; les chiffres informels de `200 W/chip` demeurent **non vérifiés**) | Illustre la limite physique de la spécialisation sans lecture de poids (`~17,000 tok/s`), mais sacrifie **toute fluidité** (modifier un poids exige de nouveaux masques de lithographie) ; les Liquid Mill Cores + `RAID` offrent une spécialisation à l'exécution sur silicium généraliste détenu |
| **`HeteroMosaic`** (`UIUC-ChenLab`, `MICRO 2026`) [19] | Modélisation de bornes supérieures architecturales de mosaïques d'accélérateurs hétérogènes (`Littérature / Rapporté`) | Établit des plafonds théoriques d'ordonnancement hétérogène en simulation ; le RAID Computationnel y ajoute des empreintes physiques en direct `H_proc = 0` inter-fondeurs, les pénalités de transfert `TB5`/`USB4` et la reprise byzantine |
| **`EPFL uBFT`** (`ASPLOS 2023`) [20] et **`Chop Chop`** (`OSDI 2024`) [21] | `uBFT` : réplication BFT à latence de queue `RDMA` de **`~10 µs`** ; `Chop Chop` : ordonnancement BFT à **`43.6M msg/s`** pour **`3.6 s`** de latence de lot (`Littérature / Rapporté`) | Résolvent le **consensus et l'ordonnancement de messages** aux deux pôles opposés latence/débit, mais imposent toujours aux répliques d'exécuter les transitions `2f + 1` fois ; `RAID 5` (`MDS`) et `Scrub` (`Freivalds`) abaissent l'*exécution du calcul* de `5×` à `1.006×-1.503×` |
| **`Contagion`** (`DISC 2019`) [22] | Accord byzantin probabiliste sans meneur en **`O(log N)`** échantillons de messages sans verrous globaux déterministes (`Littérature / Rapporté`) | Complète la dissémination en demi-treillis `CALM` lors du passage à l'échelle de l'échange de reçus `Compare-3 -> 5` sur de grands bassins de pairs sans coordinateur central |
| **`ParaVerser`** (`2025`) [23] et **`MEEK`** (`DAC 2025`) [24] | Contrôle d'exécution multi-cœurs/hétérogène au niveau des cœurs (`MEEK`) et vérification diversifiée parallèle (`ParaVerser`) face aux `SDC` silicium (`Littérature / Rapporté`) | Détectent les `SDC` intra-puce via des cœurs vérificateurs locaux ; le RAID Computationnel étend la vérification à travers des fondeurs indépendants (`Apple + AMD + Intel`) et des codes algébriques sur `GF(2^{61}-1)` |
| **`CENTAUR`** (`IEEE A-SSCC 2025`) [25] et **`Occamy`** (`ETH Zürich`, `2024-2025`) [26] | `CENTAUR` : macro `CIM` à précision mixte de **`38.5 TFLOPS/W`** ; `Occamy` : double chiplet à **`432` cœurs `RV32G`** + `HBM2e` (`Littérature / Rapporté`) | Les chiplets de nouvelle génération à très faible $\Lambda_s$ et les architectures ouvertes massivement multi-cœurs `RISC-V` s'insèrent directement aux Étapes 5 et 7 du compilateur de politiques du RAID Computationnel sans réécrire les contrats `.liq` |

---

<div id="7-pre-registered-falsifiers-craid-f0craid-f6-and-reproducible-manifest" class="anchor-alias" aria-hidden="true"></div>

## 7. Falsificateurs préenregistrés (`CRAID-F0`-`CRAID-F6`) et manifeste reproductible

L'ensemble des `7` falsificateurs préenregistrés et des `9` artefacts JSON adressés par contenu sous `/data/liquid-raid/` se reproduisent de façon identique au bit près via `python3 scripts/liquid-raid/run_computational_raid_experiments.py --verify-replay` (`REPLAY_OK: 9/9`, manifeste `sha256: 5f6b92990709991529d448eef14ecad70ec30d07d7e90f452b4d6d1f40c3dd52`), directement associés au module `#![no_std]` `ucb-silicon::raid` dans [`UCB v2.3.0 (@ 3514d91)`](/papers/universal-coding-basis/) ([`/data/computational-raid-conformance.json`](/data/computational-raid-conformance.json), `6,203 B`, `SHA-256 766253fe...`, `BLAKE3 b8664825...` : contrôle matriciel $O(n^2)$ `Freivalds Fp61` interceptant le contournement adversarial des sommes fixes `ABFT`, `LCC K = 4 / N = 8` réparant les `28` paires de doubles fautes, `resolve_bft_quorum_5` réparant `2` fautes byzantines, `10 / 10` cibles de Silicium Liquide sans dérive binaire, plancher cryogénique de Carnot modélisé `est_j` à `750 pJ` et partition exécutable `.liq` `examples/04_raid_verify_first_gemm.liq` avec aller-retour bijectif `LIQB1` de `64 B`), au [Laboratoire guidé #25 (`/tutorials/?lab=lab-25-ucb-v2-3-sensory-bci-raid-h66`)](/tutorials/?lab=lab-25-ucb-v2-3-sensory-bci-raid-h66) et au [Kit de réplication #27 (`/replication/#ucb-v2-3-sensory-bci-computational-raid-h66`)](/replication/#ucb-v2-3-sensory-bci-computational-raid-h66) :

| ID du falsificateur | Hypothèse et seuil concret de réfutation | Résultat mesuré (`10,000` essais / matériel en direct) | Verdict |
| :--- | :--- | :--- | :--- |
| **`CRAID-F0`** | L'exécution en direct de `W1`-`W4` sur `Apple ARM64`, `AMD Zen 5` et `Intel x86_64` doit coïncider à `0` bit (`SHA-256` et `BLAKE3`) et réparer `10,000 / 10,000` quorums en direct `3-of-4` et `3-of-5` | `5 / 5` charges en direct exactes au bit près sur `3` fondeurs + réf. Python ; `10,000 / 10,000` réparations `BFT` ; `reported_j` capturé via `IOReport` et `RAPL` | `PASS` |
| **`CRAID-F1`** | `H0` `Compare-3 -> Escalate-5` doit réduire l'énergie d'`Always-5` d'au moins `>= 35%` avec `0 / 10,000` faute non détectée sous collusion $f \le 2$ | Réduction de **`39.90%` homogène** et **`72.89%` triée par joules** ($p = 10^{-3}$) ; `36.94%` sous `5%` de collusion active ; `0 / 10,000` manquée | `PASS` |
| **`CRAID-F2`** | `H1` le `GEMM` codé `MDS` ($K=4,N=8$ et $K=8,N=12$) doit tourner à `<= 0.5×` de l'énergie du miroir quintuple avec `0 / 10,000` corruption manquée | **`0.4004×`** ($K=4,N=8$) et **`0.3006×`** ($K=8,N=12$) du miroir quintuple ; **`0 / 10,000`** échec byzantin ou à `4` effacements | `PASS` |
| **`CRAID-F3`** | `H2` les matrices forgées dans le noyau doivent tromper l'`ABFT` fixe tandis que Freivalds à `2f+1` graines secrètes intercepte `10,000 / 10,000` à `< 1.2×` d'énergie | `ABFT` fixe : **`10,000 / 10,000` fausses acceptations (`100%`)** ; Freivalds secret : **`10,000 / 10,000` interceptées** à **`1.0057×`** ($n=4096$) / **`1.0313×`** ($n=512$) | `PASS` |
| **`CRAID-F4`** | `H3` le `LP` par capacités doit allouer `0` bande distante sous $D$ lâche et battre le partage égal de `> 15%` d'énergie + débit supérieur sous $D$ strict | `0%` distant sous $D$ lâche (expliquant `mac-ssi` `40 -> 22 tok/s`) ; **`45.02%` d'économie d'énergie** (`44.83%` en moyenne sur `10k`) et **`2.535×` de débit** | `PASS` |
| **`CRAID-F5`** | `H4` un remplacement de puce `1.5×` / `0.667×` doit faire varier $N=1$ de `>= 30%` tout en bornant $N=3, 5$ à $1 + (\alpha - 1)/N$ avec `100%` d'invariance d'empreinte | $N=1$ : `+50.0% / -33.3%` ; $N=3$ : **`+16.67% / -11.11%`** ; $N=5$ : **`+10.00% / -6.67%`** ; **`10,000 / 10,000` `BLAKE3` exacts** | `PASS` |
| **`CRAID-F6`** | Contrôle négatif : le compilateur en `7` étapes doit aiguiller `10,000 / 10,000` noyaux ramifiés d'analyse/validation vers `parity_eligible = false` | **`0 / 10,000` erreur d'aiguillage** (`100%` `parity_eligible = false`) ; la parité linéaire forcée a échoué sur `10,000 / 10,000` tests algébriques | `PASS` |

| Chemin de l'artefact (`/data/liquid-raid/`) | Taille (`B`) | Préfixe `SHA-256` | Contenu scientifique et matériel |
| :--- | :--- | :--- | :--- |
| [`/data/liquid-raid/live-cross-vendor-digests.json`](/data/liquid-raid/live-cross-vendor-digests.json) | `16,285` | `25f9f065b9b77afc...` | Reçus matériels en direct par `SSH` (`Apple M3 Ultra`, `AMD Ryzen AI Max+ 395`, `Intel Core i9-13900H`), `reported_j` `IOReport`/`RAPL`, quorums en direct `3-of-4` et `3-of-5` sur `10,000` essais |
| [`/data/liquid-raid/h0-escalating-mirror.json`](/data/liquid-raid/h0-escalating-mirror.json) | `2,469` | `f3218a9a963ad503...` | `H0` `Compare-3 -> Escalate-5` contre `Always-5` (`39.90%` homo / `72.89%` hétéro d'économie, `0 / 10,000` manquée) |
| [`/data/liquid-raid/h1-coded-matmul-mds.json`](/data/liquid-raid/h1-coded-matmul-mds.json) | `1,633` | `a32a8c9c6f12880b...` | `H1` `GEMM` codé Reed-Solomon `MDS` sur $\mathbb{F}_{2^{61}-1}$ (`0.3006×` et `0.4004×` du miroir quintuple, Berlekamp-Welch `10,000 / 10,000`) |
| [`/data/liquid-raid/h2-freivalds-verify-first.json`](/data/liquid-raid/h2-freivalds-verify-first.json) | `1,074` | `757719cf0f02eb46...` | `H2` `10,000` matrices forgées dans le noyau (`100%` d'échec de l'`ABFT` fixe contre `100%` de détection par Freivalds à graine secrète à `1.0057×`) |
| [`/data/liquid-raid/h3-lp-capability-striping.json`](/data/liquid-raid/h3-lp-capability-striping.json) | `2,946` | `57c59402349ee3cf...` | `H3` solveur `LP` par capacités, énergie de transfert `TB5`/`USB4`, diagnostic `mac-ssi` `40 -> 22 tok/s`, `10,000` essais sous échéance stricte |
| [`/data/liquid-raid/h4-chip-swap-shield.json`](/data/liquid-raid/h4-chip-swap-shield.json) | `1,932` | `c84507a1f1d33120...` | `H4` balayage de perturbation mono-puce `1.5×` et `1/1.5×` pour $N = 1, 3, 5$ (`100%` d'invariance de l'empreinte de référence) |
| [`/data/liquid-raid/policy-compiler-and-landauer.json`](/data/liquid-raid/policy-compiler-and-landauer.json) | `3,214` | `48dc7747ca9b1227...` | Multiples de Landauer $\Lambda_s$ à `300 K`, `3` inégalités de croisement, compilateur en `7` étapes et Contrôle Négatif ramifié sur `10,000` essais |
| [`/data/liquid-raid/falsifier-report-craid.json`](/data/liquid-raid/falsifier-report-craid.json) | `3,189` | `881454e59bdf442f...` | Grand livre maître des verdicts `CRAID-F0`-`CRAID-F6` (`7 / 7 PASS`) |
| [`/data/liquid-raid/manifest.json`](/data/liquid-raid/manifest.json) | - | `5f6b929907099915...` | Manifeste adressé par contenu `SHA-256` et `BLAKE3` couvrant les `8` artefacts de données |

---

<div id="references" class="anchor-alias" aria-hidden="true"></div>

## Références

<ol data-refs="1">
  <li>C. Gentry, "Fully homomorphic encryption using ideal lattices," in <i>Proceedings of the 41st Annual ACM Symposium on Theory of Computing (STOC)</i>, pp. 169-178, 2009. doi:<a href="https://doi.org/10.1145/1536414.1536440">10.1145/1536414.1536440</a></li>
  <li>A. Barak and A. Shiloh, "A distributed load-balancing policy for a multicomputer," <i>Software: Practice and Experience</i>, vol. 15, no. 9, pp. 901-913, 1985. doi:<a href="https://doi.org/10.1002/spe.4380150905">10.1002/spe.4380150905</a></li>
  <li>J. K. Ousterhout, A. R. Cherenson, F. Douglis, M. N. Nelson, and B. B. Welch, "The Sprite network operating system," <i>IEEE Computer</i>, vol. 21, no. 2, pp. 23-36, 1988. doi:<a href="https://doi.org/10.1109/2.16">10.1109/2.16</a></li>
  <li>A. S. Tanenbaum, R. van Renesse, H. van Staveren, G. J. Sharp, and S. J. Mullender, "Experiences with the Amoeba distributed operating system," <i>Communications of the ACM</i>, vol. 33, no. 12, pp. 46-63, 1990. doi:<a href="https://doi.org/10.1145/96267.96281">10.1145/96267.96281</a></li>
  <li>R. Pike, D. Presotto, S. Dorward, B. Flandrena, K. Thompson, H. Trickey, and P. Winterbottom, "Plan 9 from Bell Labs," <i>Computing Systems</i>, vol. 8, no. 3, pp. 221-254, 1995.</li>
  <li>C. Morin, R. Lottiaux, G. Vallée, P. Gallard, G. Utard, R. Badrinath, and L. Rilling, "Kerrighed: A single system image cluster operating system for high performance computing," in <i>Euro-Par 2003 Parallel Processing</i>, Springer LNCS vol. 2790, pp. 1291-1294, 2003. doi:<a href="https://doi.org/10.1007/978-3-540-45209-6_175">10.1007/978-3-540-45209-6_175</a></li>
  <li>M. J. Litzkow, M. Livny, and M. W. Mutka, "Condor - A hunter of idle workstations," in <i>Proceedings of the 8th International Conference on Distributed Computing Systems (ICDCS)</i>, pp. 104-111, 1988. doi:<a href="https://doi.org/10.1109/DCS.1988.12507">10.1109/DCS.1988.12507</a></li>
  <li>D. P. Anderson, "BOINC: A system for public-resource computing and storage," in <i>Proceedings of the 5th IEEE/ACM International Workshop on Grid Computing</i>, pp. 4-10, 2004. doi:<a href="https://doi.org/10.1109/GRID.2004.14">10.1109/GRID.2004.14</a></li>
  <li>D. A. Patterson, G. Gibson, and R. H. Katz, "A case for redundant arrays of inexpensive disks (RAID)," in <i>Proceedings of ACM SIGMOD</i>, pp. 109-116, 1988. doi:<a href="https://doi.org/10.1145/50202.50214">10.1145/50202.50214</a></li>
  <li>I. S. Reed and G. Solomon, "Polynomial codes over certain finite fields," <i>Journal of the Society for Industrial and Applied Mathematics</i>, vol. 8, no. 2, pp. 300-304, 1960. doi:<a href="https://doi.org/10.1137/0108018">10.1137/0108018</a></li>
  <li>K. Lee, M. Lam, R. Pedarsani, D. Papailiopoulos, and K. Ramchandran, "Speeding up distributed machine learning using codes," <i>IEEE Transactions on Information Theory</i>, vol. 64, no. 3, pp. 1514-1529, 2018. doi:<a href="https://doi.org/10.1109/TIT.2017.2736066">10.1109/TIT.2017.2736066</a></li>
  <li>E. R. Berlekamp and L. R. Welch, "Error correction for algebraic block codes," U.S. Patent 4,633,470, Dec. 30, 1986 (expired into public domain).</li>
  <li>Q. Yu, S. Li, N. Raviv, S. M. M. Kalan, M. Soltanolkotabi, and S. A. Avestimehr, "Lagrange coded computing: Optimal design for resiliency, security, and privacy," in <i>Proceedings of AISTATS</i>, PMLR vol. 89, pp. 1215-1225, 2019.</li>
  <li>R. Freivalds, "Fast probabilistic algorithms," in <i>Mathematical Foundations of Computer Science (MFCS)</i>, Springer LNCS vol. 74, pp. 57-69, 1979. doi:<a href="https://doi.org/10.1007/3-540-09526-8_5">10.1007/3-540-09526-8_5</a></li>
  <li>K.-H. Huang and J. A. Abraham, "Algorithm-based fault tolerance for matrix operations," <i>IEEE Transactions on Computers</i>, vol. C-33, no. 6, pp. 518-528, 1984. doi:<a href="https://doi.org/10.1109/TC.1984.1676475">10.1109/TC.1984.1676475</a></li>
  <li>G. Klein et al., "seL4: Formal verification of an OS kernel," in <i>Proceedings of the ACM SIGOPS 22nd Symposium on Operating Systems Principles (SOSP)</i>, pp. 207-220, 2009. doi:<a href="https://doi.org/10.1145/1629575.1629596">10.1145/1629575.1629596</a></li>
  <li>R. Landauer, "Irreversibility and heat generation in the computing process," <i>IBM Journal of Research and Development</i>, vol. 5, no. 3, pp. 183-191, 1961. doi:<a href="https://doi.org/10.1147/rd.53.0183">10.1147/rd.53.0183</a></li>
  <li>Advanced Micro Devices (AMD) and Taalas Inc., "AMD acquisition of Taalas ($2.9B, Nov. 17, 2026) and HC1 53B-transistor 815 mm² mask-ROM 3/6-bit inference server disclosures (2.5 kW/server)," corporate and technical disclosures, 2025-2026.</li>
  <li>UIUC ChenLab, "HeteroMosaic: Upper-bound modeling and scheduling across heterogeneous accelerator mosaics," in <i>Proceedings of the 59th IEEE/ACM International Symposium on Microarchitecture (MICRO)</i>, 2026.</li>
  <li>M. K. Aguilera, R. Guerraoui, A. Murat, A. Xygkis, I. Zablotchi, et al., "uBFT: Microsecond-scale BFT using disaggregated memory," in <i>Proceedings of ACM ASPLOS</i>, vol. 2, pp. 862-877, 2023. doi:<a href="https://doi.org/10.1145/3575693.3575732">10.1145/3575693.3575732</a></li>
  <li>M. Chambon, R. Guerraoui, M. Pavlovic, and A. Xygkis, "Chop Chop: Byzantine atomic broadcast to the network limit," in <i>18th USENIX Symposium on Operating Systems Design and Implementation (OSDI)</i>, pp. 429-447, 2024.</li>
  <li>R. Guerraoui, P. Kuznetsov, M. Monti, M. Pavlovic, and D.-A. Seredinschi, "Scalable Byzantine reliable broadcast ( and Contagion probabilistic consensus)," in <i>33rd International Symposium on Distributed Computing (DISC)</i>, LIPIcs vol. 146, pp. 22:1-22:16, 2019. doi:<a href="https://doi.org/10.4230/LIPIcs.DISC.2019.22">10.4230/LIPIcs.DISC.2019.22</a></li>
  <li>ParaVerser Authors, "ParaVerser: Parallelized diverse verification for silent data corruption resilience," architecture and dependability technical report, 2025.</li>
  <li>MEEK Authors, "MEEK: Low-overhead heterogeneous core execution checking against silent data corruption," in <i>Proceedings of the 62nd ACM/IEEE Design Automation Conference (DAC)</i>, 2025.</li>
  <li>CENTAUR Authors, "CENTAUR: A 38.5-TFLOPS/W energy-efficient compute-in-memory accelerator," in <i>Proceedings of the IEEE Asian Solid-State Circuits Conference (A-SSCC)</i>, 2025.</li>
  <li>G. Paulin, P. Scheffler, T. Benz, M. Cavalcante, T. Fischer, M. Eggimann, Y. Zhang, N. Wistoff, L. Bertaccini, L. Colagrande, G. Ottavi, F. K. Gürkaynak, D. Rossi, and L. Benini, "Occamy: A 432-core 28.1-DP-GFLOP/s/W 83%-FPU-utilization dual-chiplet, dual-HBM2E RISC-V-based accelerator for stencil and sparse linear algebra Computations in 12-nm FinFET," <i>IEEE Journal of Solid-State Circuits</i>, vol. 60, no. 1, pp. 181-195, 2025. doi:<a href="https://doi.org/10.1109/JSSC.2024.3443235">10.1109/JSSC.2024.3443235</a></li>
  <li>United Nations Department of Economic and Social Affairs, Population Division, <i>World Population Prospects 2024 (WPP 2024)</i>, mid-2026 global population series (8.301 billion), 2024; Marvell Technology and Penguin Solutions, "16 TB optical CXL photonic memory pool demonstration," <i>Supercomputing (SC26)</i> disclosures, Nov. 2026.</li>
</ol>
