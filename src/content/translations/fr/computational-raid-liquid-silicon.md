---
title: "RAID computationnel pour Liquid Silicon : entrelacement en bacs à sable par capacités, quorums progressifs, algèbre linéaire codée et sélection thermodynamique de schémas sur matériel hétérogène"
deck: "Remplacement de la réplication quintuple statique et de l'approvisionnement en téra-opérations par seconde (TOPS) de crête par une discipline algébrique et thermodynamique de réseau redondant de disques indépendants (RAID) computationnel pour des ordinateurs hétérogènes détenus en propre : unifiant bacs à sable isolés par capacités, exécution exacte au bit près en direct sur trois fondeurs entre Apple Arm 64 bits (ARM64), Advanced Micro Devices (AMD) Zen 5 et Intel x86_64, quorums byzantins progressifs, multiplication matricielle codée de Reed-Solomon et de Lagrange, vérification de Freivalds à graine secrète post-validation et entrelacement sous contrainte de délai par programmation linéaire."
source: computational-raid-liquid-silicon
lang: fr
complete: true
---

<div id="computational-raid-for-liquid-silicon-capability-sandboxed-striping-escalating-quorums-coded-linear-algebra-and-thermodynamic-scheme-selection-across-heterogeneous-hardware" class="anchor-alias" aria-hidden="true"></div>

*{{revision}}. Études compagnon de la piste Liquide : [Langage Liquide (Étude #36)](/papers/liquid-language/) · [Architecture des canaux sensoriels (Étude #37)](/papers/sensory-channel-collapse-bci-intent/) · [Du silicium virtuel à Liquid Silicon](/papers/liquid-silicon/). Reçus reproductibles : [/data/liquid-raid/manifest.json](/data/liquid-raid/manifest.json).*

<ul id="terms" class="sr-only" aria-label="Acronymes et abréviations définis">
  <li>ABI: Interface binaire d'application (Application Binary Interface)</li>
  <li>ABFT: Tolérance aux pannes fondée sur les algorithmes (Algorithm-Based Fault Tolerance)</li>
  <li>AI: Intelligence artificielle</li>
  <li>ALU: Unité arithmétique et logique</li>
  <li>AMD: Advanced Micro Devices</li>
  <li>AMU: Compteur d'énergie Apple Activity Monitor Unit</li>
  <li>ANE: Apple Neural Engine</li>
  <li>API: Interface de programmation d'applications</li>
  <li>APU: Unité de traitement accéléré</li>
  <li>ARM64: Architecture de jeu d'instructions Arm 64 bits</li>
  <li>ASIC: Circuit intégré spécifique à une application</li>
  <li>ASPLOS: Architectural Support for Programming Languages and Operating Systems</li>
  <li>AST: Arbre syntaxique abstrait</li>
  <li>AVX: Extensions vectorielles avancées (Advanced Vector Extensions)</li>
  <li>AVX2: Extensions vectorielles avancées 2</li>
  <li>BCI: Interface cerveau-ordinateur</li>
  <li>BF16: Représentation en virgule flottante Brain Floating Point 16 bits</li>
  <li>BFT: Tolérance aux pannes byzantines</li>
  <li>BLAKE3: Fonction de hachage cryptographique en arbre sur 256 bits</li>
  <li>BOINC: Berkeley Open Infrastructure for Network Computing</li>
  <li>BOS: Jeton de début de séquence (Beginning-of-Sequence)</li>
  <li>BPE: Codage par paires d'octets (Byte Pair Encoding)</li>
  <li>CALM: Consistency As Logical Monotonicity</li>
  <li>CAP: Descripteur de capacité</li>
  <li>CapDL: Langage de distribution de capacités seL4 (Capability Distribution Language)</li>
  <li>CAS: Stockage adressé par contenu (Content-Addressed Storage)</li>
  <li>CC: Cohérent en cache</li>
  <li>ccNUMA: Accès mémoire non uniforme cohérent en cache</li>
  <li>CEGIS: Synthèse inductive guidée par contre-exemples</li>
  <li>CENTAUR: Accélérateur de calcul en mémoire à précision mixte ultra-efficace présenté à IEEE A-SSCC 2025</li>
  <li>CIM: Calcul en mémoire (Compute-In-Memory)</li>
  <li>CLI: Interface en ligne de commande</li>
  <li>CMOS: Semi-conducteur complémentaire à oxyde de métal</li>
  <li>CODATA: Comité sur les données du Conseil international des sciences</li>
  <li>CPU: Unité centrale de traitement</li>
  <li>CRAID: Préfixe de la famille de falsificateurs Computational RAID</li>
  <li>CSPRNG: Générateur de nombres pseudo-aléatoires cryptographiquement sûr</li>
  <li>CXL: Compute Express Link</li>
  <li>DAC: Design Automation Conference</li>
  <li>DC: Courant continu</li>
  <li>DISC: International Symposium on Distributed Computing</li>
  <li>DMA: Accès direct à la mémoire</li>
  <li>DRAM: Mémoire vive dynamique</li>
  <li>DSA: DeepSeek Sparse Attention</li>
  <li>DSM: Mémoire partagée distribuée</li>
  <li>ECC: Mémoire à code correcteur d'erreurs</li>
  <li>EPFL: École Polytechnique Fédérale de Lausanne</li>
  <li>ETH: Eidgenössische Technische Hochschule Zürich</li>
  <li>FHE: Chiffrement entièrement homomorphe</li>
  <li>FLOPS: Opérations en virgule flottante par seconde</li>
  <li>FMA: Multiplication-accumulation fusionnée</li>
  <li>FP16: Virgule flottante IEEE-754 sur 16 bits</li>
  <li>FP32: Virgule flottante IEEE-754 sur 32 bits</li>
  <li>FPGA: Réseau de portes programmables in situ</li>
  <li>FTO: Frontière de liberté d'exploitation (Freedom-to-Operate), brevets et antériorités</li>
  <li>FUSE: Système de fichiers en espace utilisateur</li>
  <li>GB: Gigaoctet</li>
  <li>GDSII: Format de photomasque sur tranche Graphic Data System II</li>
  <li>GEMM: Multiplication générale de matrices</li>
  <li>GF: Corps de Galois (corps fini premier)</li>
  <li>GGUF: Conteneur de modèles quantifiés GPT-Generated Unified Format</li>
  <li>GPU: Processeur graphique</li>
  <li>HBM: Mémoire à large bande passante (High Bandwidth Memory)</li>
  <li>HBM2: Mémoire à large bande passante génération 2</li>
  <li>HBM2e: Mémoire à large bande passante génération 2 étendue</li>
  <li>HC1: Processeur d'inférence Llama câblé à mémoire morte par masque Taalas</li>
  <li>HPC: Calcul haute performance</li>
  <li>HTML: Langage de balisage hypertexte</li>
  <li>HTP: Processeur tensoriel Qualcomm Hexagon</li>
  <li>HTTP: Hypertext Transfer Protocol</li>
  <li>HVX: Extensions vectorielles Qualcomm Hexagon</li>
  <li>IEEE: Institut des ingénieurs électriciens et électroniciens</li>
  <li>INA238: Moniteur numérique de puissance de précision Texas Instruments</li>
  <li>IO: Entrée/sortie</li>
  <li>IOKit: Cadriciel de pilotes matériels du noyau macOS</li>
  <li>IP: Protocole Internet</li>
  <li>IPC: Communication inter-processus</li>
  <li>ISA: Architecture du jeu d'instructions</li>
  <li>JSON: JavaScript Object Notation</li>
  <li>KB: Kilooctet</li>
  <li>KLU: Solveur direct creux de circuits Clark Kent LU</li>
  <li>KV: Cache d'attention clé-valeur</li>
  <li>LAN: Réseau local</li>
  <li>LCC: Calcul codé de Lagrange (Lagrange Coded Computing)</li>
  <li>LIQB1: Format binaire filaire du Langage Liquide version 1 sur 64 octets</li>
  <li>LLM: Grand modèle de langage</li>
  <li>LP: Programmation linéaire</li>
  <li>LRAT: Format de preuve Linear Resolution Asymmetric Tautology</li>
  <li>LUT: Table de correspondance</li>
  <li>LUT4: Table de correspondance à quatre bits</li>
  <li>M3U: Apple M3 Ultra</li>
  <li>MAC: Opération de multiplication-accumulation</li>
  <li>MB: Mégaoctet</li>
  <li>MCP: Model Context Protocol</li>
  <li>MDS: Code algébrique séparable à distance maximale (Maximum Distance Separable)</li>
  <li>MEEK: Vérificateur hétérogène d'exécution au niveau cœur présenté à DAC 2025</li>
  <li>MICRO: IEEE/ACM International Symposium on Microarchitecture</li>
  <li>MLX: Cadriciel de calcul matriciel et d'apprentissage automatique Apple Silicon</li>
  <li>MMIO: Entrée/sortie mappée en mémoire</li>
  <li>MOESI: Protocole de cohérence de cache Modified-Owned-Exclusive-Shared-Invalid</li>
  <li>MOSFET: Transistor à effet de champ à grille métal-oxyde</li>
  <li>MOSIX: Multicomputer Operating System for UNIX</li>
  <li>MT: Multi-fils (Multi-Thread)</li>
  <li>NEON: Extension d'architecture Arm Advanced SIMD</li>
  <li>NPU: Unité de traitement neuronal</li>
  <li>NUMA: Accès mémoire non uniforme</li>
  <li>NVIDIA: Fournisseur de calcul accéléré NVIDIA Corporation</li>
  <li>OOM: Condition d'abandon par épuisement mémoire (Out-of-Memory)</li>
  <li>OS: Système d'exploitation</li>
  <li>OSDI: USENIX Symposium on Operating Systems Design and Implementation</li>
  <li>OSS: Logiciel libre (Open-Source Software)</li>
  <li>PASS: Vérification réussie du falsificateur préenregistré</li>
  <li>PD: Domaine de protection seL4</li>
  <li>PID: Identifiant de processus</li>
  <li>PMIC: Circuit intégré de gestion de l'alimentation</li>
  <li>POSIX: Portable Operating System Interface</li>
  <li>QCM6490: Système sur puce industriel Qualcomm Dragonwing</li>
  <li>QF: Sans quantificateurs (Quantifier-Free)</li>
  <li>QNN: Kit de développement Qualcomm Neural Network</li>
  <li>QUIC: Protocole de transport chiffré multiplexé basé sur UDP</li>
  <li>RAID: Réseau redondant de disques indépendants (généralisé ici au RAID computationnel)</li>
  <li>RAIS: Réseau redondant de serveurs indépendants (architecture de bascule stockage/serveur)</li>
  <li>RAM: Mémoire vive</li>
  <li>RAPL: Compteur matériel d'énergie Running Average Power Limit</li>
  <li>RDMA: Accès direct à la mémoire à distance</li>
  <li>RISC: Calculateur à jeu d'instructions réduit</li>
  <li>RMS: Valeur quadratique moyenne (Root Mean Square)</li>
  <li>ROM: Mémoire morte</li>
  <li>RPC: Appel de procédure distante</li>
  <li>RRNS: Système de numération résiduelle redondant</li>
  <li>RUP: Propagation unitaire inverse (Reverse Unit Propagation)</li>
  <li>RV32G: Jeu d'instructions généraliste RISC-V 32 bits</li>
  <li>SAT: Satisfiabilité booléenne</li>
  <li>SC26: Conférence internationale pour le calcul haute performance, le réseau, le stockage et l'analyse 2026</li>
  <li>SDC: Corruption silencieuse de données (Silent Data Corruption)</li>
  <li>SGI: Silicon Graphics, Inc.</li>
  <li>SHA: Algorithme de hachage sécurisé</li>
  <li>SHM: Mémoire partagée</li>
  <li>SIGBUS: Signal POSIX de faute de protection d'erreur de bus</li>
  <li>SIGSEGV: Signal POSIX de faute de violation de segmentation</li>
  <li>SIMD: Instruction unique et données multiples</li>
  <li>SLA: Accord de niveau de service</li>
  <li>SLS: Mémoire à un seul niveau (Single-Level Store)</li>
  <li>SNN: Réseau de neurones impulsionnels</li>
  <li>SNR: Rapport signal sur bruit</li>
  <li>SPEF: Standard Parasitic Exchange Format</li>
  <li>SPICE: Simulation Program with Integrated Circuit Emphasis</li>
  <li>SRAM: Mémoire vive statique</li>
  <li>SSCC: IEEE Asian Solid-State Circuits Conference (A-SSCC)</li>
  <li>SSH: Protocole Secure Shell</li>
  <li>SSI: Image système unique (Single System Image)</li>
  <li>SWIM: Scalable Weakly-consistent Infection-style Process Group Membership Protocol</li>
  <li>TB: Téraoctet</li>
  <li>TB4: Interconnexion Thunderbolt 4</li>
  <li>TB5: Interconnexion Thunderbolt 5 (80/120 Gbps)</li>
  <li>TCP: Transmission Control Protocol</li>
  <li>TDP: Enveloppe thermique (Thermal Design Power)</li>
  <li>TFLOPS: Téra-opérations en virgule flottante par seconde</li>
  <li>TI: Texas Instruments</li>
  <li>TOPS: Téra-opérations par seconde</li>
  <li>UC: Université de Californie</li>
  <li>UCB: Base Universelle de Codage</li>
  <li>UIUC: University of Illinois Urbana-Champaign</li>
  <li>ULP: Unité à la dernière position</li>
  <li>UMA: Architecture mémoire unifiée</li>
  <li>UN: Nations unies</li>
  <li>UNIX: Lignée du système d'exploitation multi-utilisateur des Bell Labs</li>
  <li>USB: Universal Serial Bus</li>
  <li>USB4: Universal Serial Bus Génération 4</li>
  <li>UTC: Temps universel coordonné</li>
  <li>VFS: Système de fichiers virtuel</li>
  <li>VM: Machine virtuelle</li>
  <li>WAI: World-Agent Interface</li>
  <li>WAI2: World-Agent Interface version 2</li>
  <li>WAIOS: Substrat d'exploitation invariant au matériel (Hardware-Invariant Operating Substrate)</li>
  <li>WAN: Réseau étendu</li>
  <li>WASI: Interface système WebAssembly</li>
  <li>WASM: WebAssembly</li>
  <li>WGSL: WebGPU Shading Language</li>
  <li>WLIQKV01: Signature de trame filaire de cache KV entier désagrégé</li>
  <li>WPP: World Population Prospects</li>
  <li>XNU: Noyau hybride de macOS</li>
  <li>ZC1: Format d'étendue sans copie version 1</li>
</ul>

<p class="font-mono text-xs text-brand-slate mb-6">
  Édition imprimée d'archive : <a href="/pdfs/computational-raid-liquid-silicon.pdf">HTML vers PDF</a> · Reçus déterministes et inter-fondeurs en direct (<code>11 / 11</code> fichiers, vérifiés en SHA-256 via <code>--verify-replay</code>) : <a href="/data/liquid-raid/manifest.json">/data/liquid-raid/manifest.json</a> (<code>sha256: b2d976cf9ce3a85f...</code>) · Empreintes en direct sur 3 fondeurs : <a href="/data/liquid-raid/live-cross-vendor-digests.json">/data/liquid-raid/live-cross-vendor-digests.json</a>
</p>

> **Principe directeur : l'accès au calcul est le produit. Une douve captive ne l'est pas.** À travers une population mondiale estimée à **`8.301 milliards`** de personnes à la mi-2026 (`UN WPP 2024`), des milliards d'ordinateurs portables, de bureau, de stations de travail et de modules périphériques performants demeurent oisifs ou enfermés derrière des silos logiciels mono-fournisseur tandis que les centres de données centralisés rationnent l'inférence de pointe derrière des goulets d'approvisionnement matériel et une spécialisation à `2.5 kW` par serveur. Open Interface Engineering construit le **RAID computationnel** afin que le matériel détenu reste inconditionnellement chez son propriétaire, que des bacs à sable par capacités à refus par défaut (domaines de protection `seL4` et capsules `WASI`) servent d'unique unité d'ordonnancement plutôt qu'un accès root à l'hôte, et que l'exécution tolérante aux pannes entre fondeurs concurrents ne coûte que **`1.006×` à `1.503×`** l'énergie d'une exécution unique là où s'appliquent la vérification algébrique ou la parité, au lieu d'une réplication byzantine par force brute de **`5.000×`**.

---

<div id="abstract" class="anchor-alias" aria-hidden="true"></div>

## Résumé

Réunir des ordinateurs hétérogènes en un bassin fiable à haut débit a échoué de façon répétée à deux extrêmes opposés : les noyaux transparents à Image Système Unique (`SSI`) s'effondrent dès que des défauts de page à grain fin ou des activations systoliques traversent des interconnexions locales `250×` à `14,124×` plus lentes que les pistes sur boîtier, tandis que la tolérance aux pannes byzantines naïve (`BFT`) multiplie l'énergie de calcul par `2f + 1` (`5.0×` pour $f = 2$) et se brise entièrement sous une dérive flottante inter-fondeurs de `1-4 ULP`. À l'inverse, l'externalisation cryptographique (`FHE` et `zkML`) gonfle l'énergie du prouveur d'un facteur **$10^3\times$ à $10^5\times$**, mettant le calcul privé quotidien hors de portée financière.

Cette étude formalise et valide empiriquement le **RAID computationnel pour Liquid Silicon** : une discipline en bacs à sable par capacités transposant les concepts classiques des baies de stockage redondantes (`RAID 0`, `RAID 1`, `RAID 5`, `RAID 6`, nettoyage en arrière-plan `Scrub` et bascule `Hot Spare`) sur des morphismes computationnels en anneau entier exact ($H_{\text{proc}} = 0$). En remplaçant les approximations synthétiques `TDP × utilisation` (mise à niveau de télémétrie `Phase 0`) et les chaînes de test figées (`"mill-core-step-canonical"`) par une **exécution matérielle en direct multi-fondeurs (`Phase 1`)** sur trois architectures silicium physiques (**`Apple M3 Ultra`** sous `arm64` macOS avec `IOReport` sans privilèges via `macmon pipe`, **`AMD Ryzen AI Max+ 395`** sous `x86_64` Linux avec `RAPL` `energy_uj` + `amdgpu` hwmon, et **`Intel Core i9-13900H`** sous `x86_64` Linux avec `RAPL` `energy_uj`), les cinq charges évaluées (`W1` papillons de Givens pythagoriciens canoniques `(3,4,5)` et soutenus à `8` triplets, `W2` `GEMM` `int8`/ternaire `512×512`, `W3` `GEMM` tuilé à l'échelle `4096`, et `W4` décodage autorégressif de `64` jetons) émettent des empreintes **`SHA-256` et `BLAKE3` `100%` identiques** sur les trois fondeurs tout en inversant les gagnants énergétiques d'un facteur **`4.4×` à `6.0×`** selon la géométrie de la charge. Sur **`10,000` essais déterministes d'injection de fautes par hypothèse (`H0` à `H4` plus Contrôle Négatif)**, les quorums progressifs `Compare-3 -> 3-of-5` (`H0`) réduisent l'énergie d'`Always-5` de **`39.90%` en homogène / `72.89%` par tri en joules** (`0 / 10,000` fautes manquées) ; la `GEMM` codée `MDS` de Reed-Solomon (`H1`) s'exécute à **`0.301×` ($K=8, N=12$) et `0.400×` ($K=4, N=8$)** de l'énergie du miroir quintuple (`0 / 10,000` corruptions byzantines ou effacements manqués) ; les contrôles de Freivalds à graine secrète post-validation (`H2`) interceptent **`10,000 / 10,000` (`100%`)** matrices falsifiées dans le noyau qui dupent l'`ABFT` à vecteur fixe de Huang-Abraham (`100%` de fausses acceptations) à **`1.0057×`** ($n = 4096$) de l'énergie d'un passage unique ; l'entrelacement par programmation linéaire (`LP`) dimensionné par capacités (`H3`) explique le ralentissement sur `3` nœuds `40 -> 22 tok/s` de `mac-ssi` sous contrainte lâche et économise **`45.02%` d'énergie (`2.53×` plus rapide en durée totale)** face au découpage égal sous délais serrés ; les chocs monopuces de `1.5×` (`H4`) obéissent exactement à la borne de bassin $1 + 0.5/N$ (**`+10.00%` à $N = 5$** contre `+50.0%` monopuce, `100%` d'invariance d'empreinte) ; et un compilateur de politique ordonné en `7` étapes achemine **`10,000 / 10,000`** noyaux d'analyseur/validation à branchements strictement vers `parity_eligible = false`.

| Étiquette | Portée épistémique et télémétrique (`measured_j ⊥ reported_j ⊥ est_j ⊥ unmetered`) |
| :--- | :--- |
| **Mesuré (flotte en direct)** (`Measured (Live Fleet)`) | Exécutions reproductibles d'Open Interface Engineering accompagnées d'empreintes cryptographiques (`SHA-256` + `BLAKE3`). La télémétrie matérielle de cette étude relève strictement de `reported_j` (`IOReport` sans privilèges sur `macOS` via `macmon pipe` sur `Apple M3 Ultra` ; `powercap` `Linux` `intel-rapl:0/energy_uj` et `amdgpu` hwmon sur `AMD Zen 5` et `Intel Core i9-13900H`), jamais additionnée ni confondue avec un shunt `DC` externe `measured_j` (`TI INA238` sur `Jetson Thor`), un modèle `SPICE` `est_j` ou des rejeux logiciels `unmetered`. |
| **Littérature / Rapporté** (`Literature / Reported`) | Mesures de systèmes, de tolérance aux pannes ou de circuits évaluées par des pairs et publiées par des auteurs externes sur leurs propres bancs d'essai (`uBFT`, `Chop Chop`, `Contagion`, `HeteroMosaic`, `ParaVerser`, `MEEK`, `CENTAUR`, `Occamy`). |
| **Déclaré fournisseur** (`Company-reported`) | Spécifications silicium, tarifications ou enveloppes de baie communiquées par les fabricants (`Apple`, `AMD` / `Taalas`, `Marvell` / `Penguin Solutions`), en signalant explicitement les chiffres informels non vérifiés lorsque les communications primaires les omettent. |
| **Projection** (`Projection`) | Bornes analytiques de mise à l'échelle conditionnées par des paramètres explicites (tels que le gain générationnel projeté d'`Apple M6` ou les dénominateurs démographiques mi-2026 de l'`UN WPP 2024`). |

---

<div id="1-ownership-capability-boundaries-and-forty-years-of-single-system-image-lessons" class="anchor-alias" aria-hidden="true"></div>

## 1. Propriété, frontières de capacités et quarante ans d'enseignements sur l'image système unique

<div id="11-why-compute-access-beats-artificial-moatsand-how-private-data-changes-the-cost-equation" class="anchor-alias" aria-hidden="true"></div>

### 1.1 Pourquoi l'accès au calcul surpasse les douves artificielles, et comment les données privées modifient l'équation des coûts

Traiter l'orchestration du calcul comme une couche propriétaire d'extraction de rente répète l'erreur centrale de l'enfermement infonuagique : les utilisateurs cèdent la maîtrise à la fois de leur matériel et de leur contexte privé pour relouer des terminaisons par lots. Dans l'architecture Liquid Silicon, **l'accès au calcul est le produit et une douve captive ne l'est pas** :

1. **Le matériel détenu reste sous souveraineté locale de son propriétaire.** La participation à un bassin domestique, de laboratoire, d'entreprise ou civique ne transfère jamais d'identifiants root ni de visibilité ambiante sur le système de fichiers `POSIX`. Chaque participant conserve une révocation unilatérale instantanée (`revoke_cdt_and_zeroize`).
2. **Les bacs à sable par capacités à refus par défaut sont l'unique unité d'ordonnancement.** Le travail n'arrive que sous forme de morphismes bornés `LIQB1` de `64` octets ([`/papers/liquid-language/`](/papers/liquid-language/)) ou `WAIOS-SLS-ZC1` ([`/papers/liquid-silicon/`](/papers/liquid-silicon/)) exécutés à l'intérieur de domaines de protection `seL4` (`perms = "r"` sur les étendues d'entrée, zéro socket réseau ambiant) ou de capsules déterministes `wasm32-wasip1`.
3. **Thermodynamique franche des données privées (taxe cryptographique de `10^3×-10^5×` contre `~1.01×` en vérification locale préalable).** Lorsque les entrées sont publiques ou partagées au sein de la flotte locale de confiance d'un propriétaire (comme les Macs et stations Linux d'un studio), le travail se fragmente librement entre nœuds via la parité `MDS` ou les quorums progressifs. Lorsque les entrées contiennent un état personnel, clinique ou sensoriel `BCI` sensible ([`/papers/sensory-channel-collapse-bci-intent/`](/papers/sensory-channel-collapse-bci-intent/)), externaliser des fragments bruts vers des nœuds tiers non fiables divulgue le texte clair, tandis qu'envelopper des `GEMM` denses dans un chiffrement entièrement homomorphe (`FHE`) ou des preuves d'apprentissage automatique à divulgation nulle de connaissance (`zkML`) gonfle l'énergie et la latence de **$10^3\times$ à $10^5\times$** [1]. Le RAID computationnel énonce cette frontière clairement plutôt que de la dissimuler : les charges privées restent sur du matériel contrôlé par le propriétaire (en utilisant des poids publics ou des Mill Cores publics récupérés via `CAS`) et s'appuient sur un nettoyage local de Freivalds à `~1.01×` ou sur l'isolation par capacités en enclave de confiance plutôt que de brûler `10,000×` joules de prouveur chez des pairs non fiables.

<div id="12-historical-audit-nine-single-system-image-ssi-and-pool-architectures-19852026" class="anchor-alias" aria-hidden="true"></div>

### 1.2 Audit historique : neuf architectures à image système unique (`SSI`) et de bassins (`1985-2026`)

Avant de concevoir un bassin de calcul distribué, cinquante ans d'histoire des systèmes d'exploitation doivent être examinés sans détour. Chaque système qui a tenté de faire croire à des ordinateurs distincts qu'ils partageaient une mémoire vive uniforme à la nanoseconde sur des câbles ordinaires s'est heurté au même mur physique ; chaque système qui a duré a respecté des frontières explicites de couplage :

| Système et époque | Mécanisme architectural | Là où il a réussi | Pourquoi il a calé ou où se situe sa frontière physique |
| :--- | :--- | :--- | :--- |
| **`MOSIX`** (`1985-2018`) [2] | Migration transparente de processus UNIX/Linux au niveau noyau (`fork` + équilibrage dynamique de charge) | Les processus batch gros consommateurs de CPU migraient proprement à travers les grappes universitaires | Les fils à mémoire partagée, régions `mmap`, contextes GPU et sockets `IPC` actifs ancraient les processus sur leur nœud d'origine |
| **`Sprite`** (`UC Berkeley`, `1988`) [3] | Système de fichiers réseau partagé + éviction/migration de processus sur stations de bureau oisives | A exploité les cycles oisifs des stations grâce à un cache rapide de fichiers distants | Chaque appel système distant était renvoyé à une station d'origine, créant des goulets de coordination sous charge intensive en E/S |
| **`Amoeba`** (`1990`) [4] | Micronoyau + objets à capacités cryptographiques + bassin partagé de processeurs en baie | Sécurité propre par capacités (`port + droits + champ de contrôle aléatoire`) et `RPC` rapide | Imposait d'abandonner les applications `POSIX` ; dépourvu de mémoire accélératrice sans copie ou de codage algébrique de pannes |
| **`Plan 9`** (`Bell Labs`, `1990-1995`) [5] | Espaces de noms par processus montant des serveurs distants de `CPU`, stockage et périphériques sur `9P` | A survécu conceptuellement dans les espaces de noms Linux et `WASI` en gardant la distribution explicite | N'a jamais tenté le découpage de tenseurs sous-noyau, la planification de jeu de travail GPU ni la vérification byzantine du silicium |
| **`Kerrighed` / `OpenSSI`** (`2001-2010`) [6] | Illusion complète d'un noyau Linux unique (`PID`, `IPC`, `DSM` logicielle par défaut de page) | Exécutait des scripts multiprocessus non modifiés comme une seule machine virtuelle | S'est effondré sous l'usure des correctifs profonds du noyau Linux et le ping-pong de défauts de page de `4 KB` (`false sharing`) sur Ethernet |
| **`SGI Altix`** (`NUMAlink`, `2003-2011`) | Matrice matérielle propriétaire `ccNUMA` cohérente en cache reliant des centaines de sockets | Chargements distants de ligne de cache sub-microseconde pour les codes `HPC` à mémoire partagée | Coût prohibitif de la matrice propriétaire et **zéro confinement de panne** : une seule faute `ECC` ou noyau irrécupérable plantait toute l'`SSI` multi-baie |
| **`HTCondor`** (`1988-présent`) [7] | Appariement de capacités ClassAd + point de reprise/migration de tâche complète sur machines oisives | Longévité de production de `38` ans dans les laboratoires nationaux sur des tâches indépendantes à gros grain | Ordonnance des travaux entiers (`minutes-heures`), pas l'inférence interactive sub-seconde ni les tuiles matricielles codées |
| **`BOINC`** (`2004-présent`) [8] | Bassin planétaire volontaire utilisant une réplication redondante multi-hôtes (`Compare-2/3`) | A validé la mise en commun de matériel grand public non fiable sur des millions d'hôtes | Limité aux tâches embarrassingly parallel ; les écarts flottants IEEE-754 ont imposé des validateurs flous ad hoc (`homogeneous redundancy`) |
| **`mac-ssi`** (`OpenIE`, `2026`, `Measured`) | Envoi de processus complet `ssi run` ; planificateur de fragments en jeu de travail Metal `ssi serve` (`75%-93%` `RAM`) ; `DSM` `MOESI` `SIGBUS` `ssi-memory` ; moteur Metal mono-nœud `g52` | Bassin de `4` Mac à `608 GB` ; `120B-Q3` à **`40 tok/s` (`M3 Ultra` `1` nœud)** & `22 tok/s` (`3` nœuds) ; `DSM` `MOESI` vérifiée sur matériel à **`177 MB/s`** ; vitesse noyau mono-nœud `DSA` `g52` | A prouvé empiriquement que fragmenter un modèle de `66 GB` qui tient dans `1` nœud sur `3` nœuds fait perdre **`45%` de vitesse (`40 -> 22 tok/s`)**, et que la `DSM` `TCP` à `177 MB/s` se situe **`14,124×` sous** `UltraFusion` à `2.5 TB/s` |

Le verdict historique est sans ambiguïté : **le moteur Metal mono-nœud `g52` de `mac-ssi` et le placement à gros grain `ssi run` réussissent pour la même raison physique que `Plan 9`, `HTCondor` et `BOINC`, tandis que le découpage naïf en pipeline sur 3 nœuds d'un modèle résidant sur 1 nœud perd de la vitesse pour la même raison qui a bloqué la `DSM` par défaut de page de `Kerrighed`.** La physique des interconnexions interdit de traiter un câble à `10 GB/s` comme du silicium à `2,500 GB/s`.

---

<div id="2-computational-raid-matrix-granularity-boundaries-and-freedom-to-operate" class="anchor-alias" aria-hidden="true"></div>

## 2. Matrice du RAID computationnel, frontières de granularité et liberté d'exploitation

<div id="21-mapping-storage-raid-onto-exact-ring-computational-morphisms" class="anchor-alias" aria-hidden="true"></div>

### 2.1 Transposer le RAID de stockage sur des morphismes computationnels en anneau exact

Le RAID de stockage classique (Patterson, Gibson et Katz, 1988 [9]) a remplacé les disques mainframe uniques et coûteux par des grappes de disques courants régies par des règles explicites d'entrelacement, de miroir, de parité et de nettoyage. Généraliser le RAID des blocs d'octets passifs aux **morphismes computationnels** actifs $y = F(x)$ exige un prérequis fondateur établi dans Liquid Silicon ([`/papers/liquid-silicon/`](/papers/liquid-silicon/)) : **des anneaux entiers/rationnels exacts ($H_{\text{proc}} = 0$)** afin que des fondeurs de silicium indépendants émettent des sorties identiques au bit près pour des entrées identiques. Dès que $H_{\text{proc}} = 0$ est vérifié, six niveaux distincts de **RAID computationnel** émergent (`Figure 1`) :

| Niveau de RAID computationnel | Analogue stockage | Mécanisme de calcul sur morphismes $H_{\text{proc}} = 0$ | Tolérance byzantine / aux retardataires | Énergie de calcul nominale vs. passage unique `1×` | Classe de noyaux éligible |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **`RAID 0`** · *Entrelacement `LP` par capacités* | Entrelacement par blocs | Partitionner les tuiles/lots indépendants $x_i$ par programme linéaire $\min \sum x_i (e_{\text{comp},i} + e_{\text{move},i})$ s.c. $x_i / r_i \le D$ | $f = 0$ (accélérateur de délai et de débordement mémoire ; à coupler à `Scrub` ou `RAID 5`) | `1.00×` local ; `1.05×` sous $D$ serré (`45.0%` sous partage égal) | Tuiles parallèles par données, pré-remplissage par lots, ou modèles dépassant le jeu de travail d'un hôte ($W_{\text{mem}} > M_1$) |
| **`RAID 1`** · *Quorum progressif* | Miroir de disque | `Compare-3` sur 3 fondeurs distincts ; escalade vers `3-of-5` (`resolve_bft_quorum_5`) uniquement sur désaccord d'empreinte | Guérit $f = 2$ fautes byzantines arbitraires ou collusives (bassin $2f + 1 = 5$) | **`3.005×`** (`39.9%` homo / **`72.9%` hétéro** de baisse vs. `5.0×` `Always-5`) | **Universel** sur tous les noyaux déterministes, y compris analyseurs à branchements, portes `SAT`/`LRAT` et validations `seL4` |
| **`RAID 5`** · *Parité codée `MDS`* | Entrelacement à parité simple/multiple | Codage systématique par blocs de lignes Reed-Solomon / Cauchy `MDS` $N = K + 2f$ sur $\mathbb{F}_{2^{61}-1}$ [10, 11] + décodage Berlekamp-Welch [12] | Guérit $f$ corruptions byzantines inconnues **ou** $2f$ effacements retardataires en `0` réessai | **`1.503×`** ($K=8,N=12$) à **`2.002×`** ($K=4,N=8$) pour $f = 2$ | Opérateurs linéaires et bilinéaires (`GEMM` `int8` / ternaire, convolutions, projections `KV` ; $\deg = 1$) |
| **`RAID 6`** · *`LCC` de Lagrange* | Parité polynomiale double/généralisée | `Lagrange Coded Computing` [13] évaluant le polynôme de degré $\deg$ $F$ en $N \ge (K-1)\deg + S + 2A + 1$ points | Guérit simultanément $A$ adversaires byzantins **et** $S$ retardataires | **`2.750×`** pour $K=4, \deg=2, A=2, S=0$ ($N = 11$) | Noyaux polynomiaux de degré borné ($\deg = 2$ norme quadratique / formes bilinéaires ; bascule vers `RAID 1` à $\deg \ge 3$) |
| **`Scrub`** · *Freivalds à graine secrète* | Nettoyage média en arrière-plan | Un seul travailleur calcule $C = AB$ ; le vérificateur contrôle $A(Br^{(t)}) \equiv Cr^{(t)} \pmod{2^{61}-1}$ sur $2f+1$ graines secrètes post-validation [14] | Intercepte **toute** matrice falsifiée avec probabilité $1 - (2^{61}-1)^{-(2f+1)}$, en escaladant en cas d'échec | **`1.0057×`** ($n = 4096$) à **`1.031×`** ($n = 512$) à $p_{\text{fault}} = 10^{-3}$ | Tâches asymétriques lourdes en calcul et peu coûteuses à vérifier (`GEMM`, `SAT`->`LRAT`, synthèse->contrôle de témoin `CEGIS`) |
| **`Hot Spare`** · *Rejeu `CAS` et bouclier* | Reconstruction sur disque de secours | Étendues `BLAKE3` adressées par contenu `WAIOS-SLS-ZC1` (liaison en `2.92 ns`) + substitution hétérogène en bassin $1 + (\alpha - 1)/N$ | Bascule instantanée sans état entre nœuds `ARM64` et `x86_64` | `0` calcul en veille ; bouclier de variance de flotte $1 + 0.5/N$ | Mill Cores sans état ou à points de reprise, compétences `SLS` solidifiées et caches désagrégés `WLIQKV01` |

![Figure 1 : Taxonomie du RAID computationnel, multiplicateurs énergétiques et granularité d'exécution à quatre niveaux](/figures/computational-raid/raid-compute-taxonomy-and-granularity.svg)

<div id="22-four-level-coupling-granularity-principle-instruction--kernel--function--program" class="anchor-alias" aria-hidden="true"></div>

### 2.2 Principe de granularité de couplage à quatre niveaux (`Instruction / Kernel / Function / Program`)

Qu'une primitive de RAID computationnel gagne ou régresse est régi par le rapport entre travail arithmétique et transfert d'interconnexion à travers quatre granularités physiques :

1. **Niveau 1 : Instruction / ligne de cache / `DSM` par défaut de page (`< 1 ns` de calcul contre `10-200 µs` de faute filaire) :** Un `Apple M3 Ultra` déplace les données sur son interposeur sur boîtier `UltraFusion` à **`2,500 GB/s`** (`2.5 TB/s`). Un câble direct `Thunderbolt 5` (`TB5`) délivre `80 Gbps` (**`10 GB/s` dans chaque sens**, soit une **falaise de bande passante de `250×`**), `USB4` (`30 Gbps`) délivre **`3.75 GB/s`** (falaise de `667×`), et la `DSM` par défaut de page `SIGBUS` `MOESI` de `mac-ssi` sur `IP`/`TCP` atteint **`177 MB/s`** (**`14,124×` en dessous d'`UltraFusion`**). Par conséquent, la tolérance aux pannes au niveau instruction appartient strictement à la puce via les modules `RRNS` à `6` canaux $\{241, 247, 251, 253, 255, 256\}$ ([`/papers/liquid-silicon/`](/papers/liquid-silicon/)), jamais aux sockets réseau.
2. **Niveau 2 : Noyau opérateur à gros grain (tuile `GEMM` `n >= 4096` ou couche de débordement capacitaire) :** Une `GEMM` $n \times n$ effectue $2n^3$ opérations sur $3n^2$ octets (intensité arithmétique en $O(n)$). Le découpage sur `TB5` ou `USB4` perd en vitesse et en énergie dès que le modèle tient déjà dans le jeu de travail GPU d'un seul hôte (`mac-ssi` `120B-Q3` `40 -> 22 tok/s`), mais gagne de façon décisive lorsque soit **la capacité mémoire déborde** ($W_{\text{mem}} > M_1$, comme des modèles `400B-600B` sur `608 GB`), soit un **délai de latence serré** ($D < W / r_1$) exige un débit parallèle de tuiles associé à `Scrub` (`Freivalds`) ou `RAID 5` (`MDS`).
3. **Niveau 3 : Fonction à capacités / morphisme de compétence (bac à sable `LIQB1` / `WAIOS-SLS-ZC1`) :** Des morphismes autonomes (entrées de `64 B` à `256 KB`, reçus `BLAKE3` de `32 B`) exécutés dans des domaines de protection `seL4` ou des capsules `WASI` représentent la **zone optimale principale** pour les quorums progressifs `RAID 1`, les continuations spéculatives à $K = 4$ et le rejeu inter-ISA `Hot Spare`.
4. **Niveau 4 : Programme complet / unité de travail par lots (`ssi run`, `HTCondor`, `BOINC`) :** Zéro barrière réseau en cours d'exécution ; le placement d'un travail complet sur l'hôte oisif le moins énergivore entraîne un surcoût d'interconnexion quasi nul.

<div id="23-freedom-to-operate-fto-boundary-storageserver-rais-vs-algebraic-coded-compute" class="anchor-alias" aria-hidden="true"></div>

### 2.3 Frontière de liberté d'exploitation (`FTO`) : `RAIS` stockage/serveur contre calcul algébrique codé

Une démarcation technique et juridique nette sépare la redondance des serveurs d'application/stockage du RAID computationnel algébrique :

- **Redondance de stockage et de serveurs virtuels d'application (`RAIS`) :** Le brevet délivré `US 12,710,880 B2` et la continuation `US 2026/0377069 A1` cédés à *Deeply Human Inc.* (« Redundant Array of Independent Servers ») portent sur la distribution et la reconstruction de **blocs de données stockés, de volumes d'état de serveurs virtuels et de bandes de parité de contrôleur de stockage** à travers des équipements serveurs en réseau comme substitut de bascule matérielle/stockage au RAID sur disques.
- **RAID computationnel algébrique sur morphismes en anneau exact :** Aucune des primitives de cette étude n'entrelace de volumes de disques passifs ni d'images blocs de machines virtuelles. Au lieu de cela, le RAID computationnel repose directement sur **des décennies d'informatique mathématique du domaine public** : vérification matricielle aléatoire d'identité polynomiale (`Freivalds`, `1979` [14]), interpolation polynomiale sur corps fini et décodage par localisateur d'erreurs (`Reed & Solomon`, `1960` [10] ; `Berlekamp & Welch`, `1986` [12]), `ABFT` par somme de contrôle matricielle (`Huang & Abraham`, `1984` [15]), algèbre linéaire distribuée codée `MDS` (`Lee et al.`, `2018` [11]), `Lagrange Coded Computing` (`Yu et al.`, `2019` [13]) et micronoyaux à capacités formellement vérifiés (`seL4`, `Klein et al.`, `2009` [16]). Opérer sur des morphismes sans état bornés par capacités avec vérification d'empreinte `BLAKE3` et ordonnancement énergétique de Landauer occupe un domaine mathématique orthogonal fondé sur l'état de la technique antérieur.

---

<div id="3-thermodynamic-selection-rule-crossover-inequalities-and-the-7-step-policy-compiler" class="anchor-alias" aria-hidden="true"></div>

## 3. Règle de sélection thermodynamique, inégalités de croisement et compilateur de politique en 7 étapes

<div id="31-landauer-multiple-objective-equations-12-and-three-exact-crossover-inequalities" class="anchor-alias" aria-hidden="true"></div>

### 3.1 Objectif du multiple de Landauer (`Équations 1-2`) et trois inégalités de croisement exactes

Pour classer les schémas de tolérance aux pannes sans heuristiques arbitraires, chaque schéma candidat $s$ qui satisfait le contrat cible fautes/retardataires $(f, S)$ et la frontière de confidentialité $\mathcal{C}$ est tarifé par son **multiple de Landauer** adimensionnel $\Lambda_s$ rapporté au plancher thermodynamique `CODATA 2022` d'engagement d'un bit à température ambiante (`300 K`) ($k_B T_{\text{amb}} \ln 2 = 2.870979\text{ zJ/bit}$) [17] :

$$
\Lambda_s = \frac{E_s}{B \cdot k_B T_{\text{amb}} \ln 2} \tag{1}
$$

où $B$ désigne le nombre de bits de sortie utiles validés pour l'appelant et $E_s$ est l'énergie totale espérée du schéma $s$ au sein d'une unique classe télémétrique homogène (`measured_j`, `reported_j` ou `est_j`). Parmi les schémas valides $\mathcal{S}_{\text{valid}}(f, S, \mathcal{C})$ respectant le plafond résiduel de fautes non détectées $\varepsilon_{\text{accept}}$ et le délai $D$, le schéma optimal $s^*$ résout :

$$
s^* = \arg\min_{s \in \mathcal{S}_{\text{valid}}(f, S, \mathcal{C})} \Lambda_s \quad \text{subject to} \quad P_{\text{undetected}}(s) \le \varepsilon_{\text{accept}}, \quad T_{\text{makespan}}(s) \le D \tag{2}
$$

L'évaluation de l'équation `(2)` fournit **trois inégalités de croisement sous forme analytique fermée** (`/data/liquid-raid/policy-compiler-and-landauer.json`) :

1. **Inégalité 1 : Vérifier d'abord (`Scrub`) domine la parité codée (`RAID 5`) dès qu'il existe une vérification asymétrique peu coûteuse :**
   $$E_{\text{single}} + (2f + 1)E_{\text{verify}} + p_{\text{fault}} E_{\text{recover}} < \frac{K + 2f}{K} E_{\text{single}} + E_{\text{encode}} + p_{\text{fault}} E_{\text{decode}}$$
   Pour une `GEMM` $n \times n$ à $n = 4096$, $f = 2$ et $p_{\text{fault}} = 10^{-3}$, $(2f+1) = 5$ contrôles de Freivalds coûtent $\frac{15}{4096} E_{\text{single}} = 0.00366 E_{\text{single}}$ plus $0.002 E_{\text{single}}$ de récupération espérée = **`1.0057×`**, battant le `MDS` $K = 8, N = 12$ (`1.503×`) de **`33.1%`** et le miroir statique à `5` voies (`5.000×`) de **`79.89%`**.
2. **Inégalité 2 : La parité codée (`RAID 5` / `RAID 6` `LCC`) domine le miroir progressif (`RAID 1`) lorsque la vérification exige une réévaluation et que le degré polynomial $\deg$ est faible :**
   $$\frac{(K - 1)\deg + S + 2f + 1}{K} E_{\text{single}} + E_{\text{codec}} < \Bigl(3 + 2\bigl(1 - (1 - p_{\text{fault}})^3\bigr)\Bigr) E_{\text{single}}$$
   Lorsqu'aucun vérificateur sous-cubique n'existe (par exemple flux matrice-vecteur ou blocs polynomiaux multicouches où le contrôle de sortie équivaut à une évaluation complète), le `MDS` linéaire ($\deg = 1, S = 0, f = 2 \implies (K+4)/K = 1.50\times\text{--}2.00\times$) et le `LCC` quadratique ($\deg = 2, K = 4, f = 2 \implies 11/4 = 2.75\times$) battent `Compare-3 -> 5` (`3.005×`), tandis que les polynômes cubiques ou supérieurs ($\deg \ge 3 \implies 14/4 = 3.50\times > 3.005\times$) et les branchements non polynomiaux basculent vers le **miroir progressif `RAID 1`**.
3. **Inégalité 3 : L'entrelacement `LP` par capacités (`RAID 0`) ne s'active qu'en cas de débordement de capacité ou de délai serré :**
   $$\text{Stripe to node } i > 1 \iff \bigl(W_{\text{mem}} > M_1\bigr) \;\lor\; \left(\frac{W}{r_1} > D\right), \quad x^* = \arg\min_{x \ge 0} \sum_{i=1}^{m} x_i (e_{\text{comp},i} + e_{\text{move},i}) \;\;\text{s.t.}\;\; \frac{x_i}{r_i} \le D,\; \sum_{i=1}^{m} x_i = W$$
   Puisque $\sum_i (x_i / W)(e_{\text{comp},i} + e_{\text{move},i}) \ge \min_i e_{\text{comp},i}$, entrelacer sur des liens distants à $e_{\text{move},i} > 0$ ne réduit **jamais** l'énergie sans contrainte lorsque le nœud $1$ détient déjà le plus bas $e_{\text{comp},1}$ et respecte le délai $D$.

<div id="32-seven-step-ordered-policy-compiler-contract---energy---latency---supply" class="anchor-alias" aria-hidden="true"></div>

### 3.2 Compilateur de politique ordonné en sept étapes (`Contract -> Energy -> Latency -> Supply`)

L'environnement d'exécution compile chaque descripteur de noyau `.liq` ou `WAIOS-SLS-ZC1` via un pipeline lexicographique déterministe en `7` étapes imposant un ordre de priorité strict (**`1. Contrat & Capacités -> 2. Énergie -> 3. Latence -> 4. Approvisionnement`**) :

1. **Étape 1 (`Porte Contrat / Capacités`) :** Vérifier les bornes explicites de ressources `seL4` `CapDL` ou `WASI` ; refuser immédiatement toute autorité `POSIX` ambiante (`admitted = false`).
2. **Étape 2 (`Porte Déterminisme en anneau exact`) :** Vérifier $H_{\text{proc}} = 0$. Les noyaux en virgule flottante présentant une dérive d'associativité `ULP` ne peuvent utiliser de vote exact par hachage inter-fondeurs et sont épinglés à une exécution mono-architecture ou à des bornes d'intervalle ([`/papers/numeric-regime-reconciliation/`](/papers/numeric-regime-reconciliation/)).
3. **Étape 3 (`Porte Confidentialité`) :** Si les entrées portent des étiquettes privées ou sensibles, interdire le découpage externe non fiable ; sélectionner un `Scrub` local sur matériel détenu (`~1.01×`) sauf si un budget explicite `FHE`/`zkML` ($10^3\text{--}10^5\times$) est autorisé.
4. **Étape 4 (`Porte Linéarité algébrique et éligibilité à la parité`) :** Inspecter l'entropie de branchement de l'AST et le degré polynomial. Tout branchement dépendant des données (`if`, bornage par saturation, flux de contrôle par table de correspondance, fusion de segmenteur, étape `SAT`/`LRAT`) impose **`parity_eligible = false`**, excluant inconditionnellement `RAID 5` et `RAID 6`.
5. **Étape 5 (`Minimisation énergétique de Landauer`) :** Parmi tous les schémas survivant aux Étapes 1-4, retenir $s^*$ minimisant $\Lambda_s$ (`Scrub` $<$ `MDS` $<$ `deg-2 LCC` $<$ `Escalating Compare-3->5` $<$ `Static Always-5`).
6. **Étape 6 (`Entrelacement LP sous délai`) :** Résoudre l'Inégalité 3 (`solve_capability_lp`), en réveillant les nœuds distants strictement par ordre croissant de $e_{\text{comp},i} + e_{\text{move},i}$ uniquement jusqu'à satisfaire $D$ et $M_i$.
7. **Étape 7 (`Diversité multi-fondeurs d'approvisionnement et de secours`) :** Affecter des fondeurs de silicium distincts (`Apple`, `AMD`, `Intel`, `NVIDIA`, `Qualcomm`) aux emplacements indépendants de quorum afin qu'aucun erratum microarchitectural corrélé ni choc d'approvisionnement monopuce ne compromette le bassin.

---

<div id="4-live-three-vendor-hardware-execution-phase-0-telemetry--phase-1-digests" class="anchor-alias" aria-hidden="true"></div>

## 4. Exécution matérielle en direct sur trois fondeurs (`Phase 0` télémétrie & `Phase 1` empreintes)

<div id="41-replacing-tdp--utilization-phase-0-and-fixture-strings-phase-1-on-live-fleet-metal" class="anchor-alias" aria-hidden="true"></div>

### 4.1 Remplacer `TDP × utilisation` (`Phase 0`) et les chaînes de test (`Phase 1`) sur le matériel réel de la flotte

Les estimations préliminaires antérieures de grappes approchaient souvent l'énergie via `TDP × utilisation` et testaient les combinateurs autonomes `#![no_std]` de quorum dans `ucb-silicon` sur des chaînes de test déterministes (`"mill-core-step-canonical"`). Pour fermer simultanément les deux écarts :

- **`Phase 0` (Télémétrie par compteurs matériels sans privilèges) :** Sur `macOS arm64`, notre harnais diffuse en continu la télémétrie énergétique matérielle `IOReport` à `100 ms` sans privilèges root via `macmon pipe` (`chip_power`, `cpu_power`, `gpu_power`, `sys_power` -> `reported_j`). Sur `Linux x86_64`, il lit les compteurs matériels exacts de microjoules du boîtier avant et après exécution du noyau depuis `/sys/class/powercap/intel-rapl:0/energy_uj` parallèlement à la télémétrie `amdgpu` `/sys/class/hwmon/*/power1_average` à `25 ms` (`reported_j`), en nettoyant à la sortie tous les artefacts temporaires de compilation dans `/tmp`.
- **`Phase 1` (Exécution en direct sur trois fondeurs `W1`-`W4` & quorum) :** Le `2026-12-03 UTC`, des noyaux entiers C11 identiques (`-O3`, `ARM64 NEON` natif sous `Apple clang 21.0.0` contre `x86_64 AVX2` sous `Ubuntu clang 21.1.8`) ont été exécutés en direct par `SSH` sur trois machines physiques de trois fondeurs concurrents (`/data/liquid-raid/live-cross-vendor-digests.json`) :
  1. **Fondeur 1 (`Apple`) :** `Mac-Studio-M3-Ultra-256GB.local` (`Darwin 27.2.0 arm64`, **`Apple M3 Ultra`**, `256 GiB` `UMA`).
  2. **Fondeur 2 (`AMD`) :** `framework-128gb-0001` (`Linux 7.0.0-44-generic x86_64`, **`AMD Ryzen AI Max+ 395 w/ Radeon 8060S`**, `128 GiB`).
  3. **Fondeur 3 (`Intel`) :** `djc-asus-rog` (`Linux 7.0.0-43-generic x86_64`, **`13th Gen Intel Core i9-13900H`**).

| Charge en direct (`Phase 1`) | `Apple M3 Ultra` (`arm64` `IOReport` `reported_j`) | `AMD Ryzen AI Max+ 395` (`x86_64` `RAPL` `reported_j`) | `Intel Core i9-13900H` (`x86_64` `RAPL` `reported_j`) | `BLAKE3` & `SHA-256` identiques en direct sur 3 fondeurs (`0` bit de dérive) |
| :--- | :--- | :--- | :--- | :--- |
| **`W1` Papillon canonique `(3,4,5)`** (`dim = 4096`, `12` couches, `32 KB`) | **`0.027 ms`** (`0.0028 J` `reported_j`) | `0.095 ms` (`0.0888 J` `reported_j`) | `0.075 ms` (`0.1182 J` `reported_j`) | `BLAKE3`: `bd46d6925ab260c7...` · `SHA-256`: `e9a284015ea76a99...` (**3/3 + Python exact**) |
| **`W1` Papillon soutenu à `8` triplets** (`dim = 4096`, `25,000` passes enchaînées) | **`906.69 ms`** (**`99.31 J`**, `3.97 mJ/passe`) | `5,737.56 ms` (`331.15 J`, `13.25 mJ/passe`) | `5,509.07 ms` (`307.61 J`, `12.30 mJ/passe`) | `BLAKE3`: `8211a656f4e2e71d...` · `SHA-256`: `572ddcff86c5ac60...` (**3/3 exact**) |
| **`W2` `GEMM` `Int8 × Ternary`** (`n = 512`, `160` passes, `1.05 MB`) | **`360.31 ms`** (**`37.65 J`**, **`0.235 J/GEMM`**) | `2,822.83 ms` (`224.79 J`, `1.405 J/GEMM`) | `3,092.31 ms` (`105.98 J`, `0.662 J/GEMM`) | `BLAKE3`: `b65079d3e187634f...` · `SHA-256`: `97727dd81e7eefdd...` (**3/3 exact**) |
| **`W3` `GEMM` tuilée `Int8 × Ternary`** (tuile `512 × 4096 × 4096`, `2` passes, `8.39 MB`) | **`391.41 ms`** (**`37.33 J`**, **`18.66 J/tuile`**) | `2,129.22 ms` (`130.59 J`, `65.30 J/tuile`) | `2,478.74 ms` (`109.73 J`, `54.86 J/tuile`) | `BLAKE3`: `b607557df922a974...` · `SHA-256`: `f15262d9b22491bf...` (**3/3 exact**) |
| **`W4` Décodage Mill-Core `64` jetons** (`d = 512`, `vocab = 4096`, `120` flux = `7,680` tok) | `8,981.39 ms` (`922.39 J`, `120.1 mJ/tok`) | `5,761.30 ms` (`363.51 J`, `47.3 mJ/tok`) | **`5,167.70 ms`** (**`209.30 J`**, **`27.3 mJ/tok`**) | `BLAKE3`: `18db1da15ca03b7f...` · `SHA-256`: `de87a83f8651ec3a...` (**3/3 exact**, jetons `[8,7,7,0,0,9,8,12...]`) |

Deux résultats empiriques se détachent immédiatement (`Figure 2`) :

1. **Clôture réelle de quorum `3-of-4` ($f = 1$) et `3-of-5` ($f = 2$) sur 3 fondeurs (`10,000 / 10,000` essais) :** Parce qu'`Apple`, `AMD` et `Intel` produisent indépendamment des empreintes `256` bits identiques sur les cinq charges (et `W1` concorde ligne pour ligne avec une référence indépendante en Python pur : `[497, 2661, -3975, 12552, -44752, -1273, -17272, 71496]`), l'injection directe de ces trois empreintes physiques de fondeurs dans `resolve_bft_quorum_4` (`3` fondeurs en direct + `1` faute byzantine) et `resolve_bft_quorum_5` (`3` fondeurs en direct + `2` fautes byzantines simultanées collusives ou indépendantes) guérit **`10,000 / 10,000` (`100.0%`)** des permutations aléatoires d'emplacements tout en refusant `100%` des partages `2-of-4` et des violations à trois fautes `2-of-5`.
2. **Preuve en direct que les `TOPS` de crête échouent selon la forme des charges :** `Apple M3 Ultra` domine les `GEMM` vectorisables `SIMD` et les charges papillon larges à `4096` (`W1`-`W3`) par **`5.4×` à `7.8×` en vitesse murale** et **`3.3×` à `6.0×` moins de `reported_j`** (`0.235 J` contre `1.405 J` sur `W2`). Pourtant sur `W4`, une boucle autorégressive strictement sérielle sur un seul cœur bridée par la division entière tronquante sur `64` bits, les cœurs `x86_64` à haute fréquence boost (`Intel Core i9-13900H` à **`209.30 J`** et `AMD Ryzen AI Max+ 395` à **`363.51 J`**) battent `M3 Ultra` (`922.39 J`, où maintenir éveillé un boîtier `UMA` de `32` cœurs et `256 GB` pour un seul fil scalaire consomme `~102.7 W` de puissance puce) par **`4.41×` et `2.54×` moins de `reported_j`**. Seules des tables `reported_j` / `measured_j` indexées par charge réelle (jamais les `TOPS` de crête) acheminent à la fois `W3` et `W4` vers leur véritable minimum énergétique.

![Figure 2 : Reçus matériels d'identité bit à bit en direct sur trois fondeurs et bancs d'injection de fautes H0-H4](/figures/computational-raid/live-cross-vendor-quorum-and-falsifiers.svg)

---

<div id="5-falsifiable-evaluation-h0h4-and-negative-control-10000-trials-each" class="anchor-alias" aria-hidden="true"></div>

## 5. Évaluation falsifiable : `H0`-`H4` et contrôle négatif (`10,000` essais chacun)

Chaque hypothèse dans `scripts/liquid-raid/run_computational_raid_experiments.py` (`master_seed = 20261203`, `10,000` essais par schéma, rejeu déterministe vérifié via `--verify-replay`) teste un seuil quantitatif concret :

<div id="51-h0-escalating-mirror-compare-3---escalate-5-vs-always-5" class="anchor-alias" aria-hidden="true"></div>

### 5.1 `H0` Miroir progressif (`Compare-3 -> Escalate-5` contre `Always-5`)

Sous un modèle de menace byzantin à $f = 2$ sur un bassin de `5` fondeurs, exécuter seulement `2` répliques initialement est vulnérable à la collusion car deux nœuds byzantins complices pourraient s'accorder sur une empreinte falsifiée. Exécuter **`3` nœuds de fondeurs indépendants (`Compare-3`)** ferme cette faille par principe des tiroirs : si au plus $f = 2$ nœuds dans le bassin de `5` sont fautifs, tout ensemble de `3` nœuds unanimes contient au moins $3 - 2 = 1$ nœud honnête, rendant l'accord unanime à `3` voies exact sans fausse acceptation. C'est uniquement lorsque l'Étape 1 observe un désaccord que le coordinateur réveille les nœuds `4` et `5` pour exécuter `resolve_bft_quorum_5` (`/data/liquid-raid/h0-escalating-mirror.json`) :

- **`SDC` nominal ($p_{\text{fault}} = 10^{-3}$) :** Escalade sur `26 / 10,000` essais (`3.0052×` contre `5.000×` d'énergie homogène = **`39.90%` de réduction**, dépassant le seuil `>= 35%` ; et **`72.89%` de réduction en `reported_j`** [`1.196 J` contre `4.413 J`] en ordonnant en premier les `3` hôtes de flotte les moins consommateurs en joules), avec **`0 / 10,000` fautes non détectées**.
- **Attaques byzantines collusives hostiles à `5%` avec `f = 2` + $10^{-2}$ fautes aléatoires :** Escalade sur `765 / 10,000` essais, économisant encore **`36.94%` d'énergie homogène** et **`67.49%` d'énergie hétérogène** avec **`0 / 10,000` fautes non détectées**. (Dans des bassins non collusifs à $f = 1$, `Compare-2 -> Escalate-3` utilise `2.0022` répliques = **`49.95%` sous `BFT` à `4` voies** et `33.26%` sous `Always-3`.)

<div id="52-h1-coded-parity-mds-coded-integerternary-gemm-over-f_261-1" class="anchor-alias" aria-hidden="true"></div>

### 5.2 `H1` Parité codée (`GEMM` entière/ternaire codée `MDS` sur $\mathbb{F}_{2^{61}-1}$)

Partitionner des activations `int8` $A$ en $K$ blocs de lignes et évaluer les fragments polynomiaux $\tilde{A}_s = \sum_{m=0}^{K-1} A_m x_s^m \pmod{2^{61}-1}$ sur $N = K + 2f$ travailleurs ($f = 2$) permet à chaque travailleur de calculer `1 / K` d'une `GEMM`. Au retour, une projection aléatoire fraîche en colonne $r \in \mathbb{F}_{2^{61}-1}^{n}$ effondre les syndromes matriciels en un mot de code de Reed-Solomon 1D résolu par localisation d'erreurs de Berlekamp-Welch (`berlekamp_welch_locate_2_errors`) suivie d'une interpolation exacte de Lagrange (`/data/liquid-raid/h1-coded-matmul-mds.json`) :

- **`K = 4, N = 8` ($f = 2$ byzantins ou $2f = 4$ retardataires) :** Coûte **`2.0020×`** les opérations d'une `GEMM` unique = **`0.4004×` de l'énergie du miroir à `5` voies** (`59.96%` d'économie, seuil `<= 0.5×` réussi), restituant les entiers signés exacts sur **`10,000 / 10,000`** essais byzantins à emplacement inconnu et d'effacement de `4` fragments (`0` corruption non détectée).
- **`K = 8, N = 12` ($f = 2$ byzantins ou $2f = 4$ retardataires) :** Coûte **`1.5029×`** les opérations d'une `GEMM` unique = **`0.3006×` de l'énergie du miroir à `5` voies** (`69.94%` d'économie), réalisant de nouveau **`10,000 / 10,000`** restitutions exactes au bit près (`0` corruption non détectée).

<div id="53-h2-verify-first-secret-seed-freivalds-vs-forged-huangabraham-abft" class="anchor-alias" aria-hidden="true"></div>

### 5.3 `H2` Vérification préalable (`Freivalds à graine secrète` contre `ABFT` de Huang-Abraham falsifiée)

L'`ABFT` classique de Huang-Abraham [15] vérifie les sommes de lignes et de colonnes au moyen d'un **vecteur de poids fixe et publiquement connu** $\mathbf{1} = (1, \dots, 1)^T$. Sur `10,000` essais adverses (`/data/liquid-raid/h2-freivalds-verify-first.json`), un attaquant injecte des perturbations équilibrées en damier $2 \times 2$ ($\Delta_{i_1,j_1} = +\delta, \Delta_{i_1,j_2} = -\delta, \Delta_{i_2,j_1} = -\delta, \Delta_{i_2,j_2} = +\delta$) situées dans les noyaux droit et gauche de $\mathbf{1}$ :

- **`ABFT` à vecteur fixe de Huang-Abraham :** Subit **`10,000 / 10,000` (`100.0%`) fausses acceptations** : chaque matrice corrompue passe silencieusement les invariants de somme de ligne et de colonne.
- **Freivalds à graine secrète post-validation ($2f + 1 = 5$ contrôles $\pmod{2^{61}-1}$) :** Parce que $r^{(1)}, \dots, r^{(5)}$ sont tirés d'un CSPRNG *après* que le travailleur a validé $C'$, l'adversaire dispose d'une probabilité de tromperie d'au plus $(2^{61}-1)^{-5} = 1.53 \times 10^{-92}$. Freivalds à graine secrète intercepte **`10,000 / 10,000` (`100.0%`)** des matrices falsifiées (`0` fausse acceptation) à **`1.0057×`** l'énergie d'un passage unique pour $n = 4096$ (`18.768 J` contre `18.663 J` sur `M3 Ultra`, soit **`79.89%` sous `Always-5`**) et **`1.0313×`** pour $n = 512$ (`<< 1.2×` seuil).

<div id="54-h3-capability-sized-lp-striping-vs-equal-split-and-mac-ssi-grounding" class="anchor-alias" aria-hidden="true"></div>

### 5.4 `H3` Entrelacement `LP` dimensionné par capacités contre partage égal et ancrage `mac-ssi`

Résoudre le `LP` par capacités sur les débits mesurés `W3` de la flotte (`Apple M3 Ultra` hôte local `UltraFusion` à `5.110 tuiles/s`, `18.663 J/tuile` ; `Apple M5 Max` sur `TB5` à `10 GB/s` à `3.450 tuiles/s`, `21.820 J/tuile` incluant `0.42 J` d'énergie de déplacement `TB5` ; `AMD Ryzen AI Max+ 395` sur `USB4` à `30 Gbps` à `0.939 tuiles/s`, `66.247 J/tuile` incluant `0.95 J` d'énergie de déplacement ; `/data/liquid-raid/h3-lp-capability-striping.json`) démontre les deux versants de l'Inégalité 3 :

1. **Délai lâche ($W = 100$ tuiles, $D = 25.0\text{ s} \ge 19.57\text{ s}$) :** Le `LP` affecte **`100.0%` au `M3 Ultra` et `0.0%` aux nœuds distants** (`1,866.3 J`), expliquant quantitativement pourquoi `mac-ssi` `ssi serve` a chuté de **`40 tok/s` (`M3 Ultra` `1` nœud)** à **`22 tok/s` (`ggml-rpc` `3` nœuds)** alors que `Super-120B-Q3` (`~66 GB`) tenait déjà dans le jeu de travail Metal de `~238 GB` d'un seul Studio de `256 GB`.
2. **Délai serré ($W = 100$ tuiles, $D = 14.0\text{ s} < 19.57\text{ s}$) :** L'exécution mono-nœud ne peut pas respecter $D$. Le partage égal naïf (`Equal-Split`, `33.33` tuiles chacun) cale derrière le nœud le plus lent (`35.49 s` de durée totale = **`2.818 tuiles/s`**, manquant le `SLA` de `14.0 s` !) tout en brûlant `3,557.7 J`. Le `LP` par capacités affecte `71.54` tuiles au `M3 Ultra`, `28.46` tuiles au `M5 Max` (`TB5`) et `0.0` au nœud `USB4`, respectant exactement $D = 14.0\text{ s}$ (**`7.143 tuiles/s` = `2.535×` plus rapide que la borne minimale du partage égal**) à **`1,956.1 J` (`45.02%` de réduction énergétique**, et **`44.83%` d'économie moyenne** sur `10,000` délais serrés aléatoires, bien au-dessus du seuil `> 15%`).

<div id="55-h4-15-single-chip-swap-shield-and-10000-trial-branchy-negative-control" class="anchor-alias" aria-hidden="true"></div>

### 5.5 `H4` Bouclier de remplacement monopuce `1.5×` et contrôle négatif à branchements sur `10,000` essais

- **`H4` (Bouclier de perturbation de flotte $1 + 0.5/N$, `/data/liquid-raid/h4-chip-swap-shield.json`) :** Soumettre `1` nœud à une accélération générationnelle de `1.5×` ou à une substitution/bridage d'approvisionnement de `1/1.5×` (`0.667×`) fait osciller une architecture monopuce ($N = 1$) de **`+50.00%` / `-33.33%`** (variation `>= 30%`). Sur un bassin Liquid RAID de $N$ nœuds entrelacés par capacités, la capacité de flotte suit $1 + (\alpha - 1)/N$ : **`+16.67%` / `-11.11%` à $N = 3$** et **`+10.00%` / `-6.67%` à $N = 5$**, avec **`10,000 / 10,000` (`100.0%`) d'invariance exacte d'empreinte `BLAKE3`**. Même le gain projeté d'`Apple M6` d'environ `~10%-12%` en `1T` et `~21%-27%` en `MT` par rapport au `M5` ne déplace un bassin à `5` nœuds que de `+4.2%-5.4%`, neutralisant la rançon de mise à niveau mono-fondeur.
- **Contrôle négatif (`Exclusion de parité pour noyaux à branchements`) :** En testant `10,000` noyaux non linéaires à branchements (`json_wai2_strict_parser`, `sel4_capdl_commit_gate`, `bpe_branch_tokenizer`, `rup_lrat_clause_checker`, `conditional_cinder_rollback`), l'Étape 4 du compilateur de politique fixe **`parity_eligible = false` sur `10,000 / 10,000` (`100.0%`)** (`0` erreur d'aiguillage), alors que forcer la parité linéaire $g(x_1 + x_2) \stackrel{?}{=} g(x_1) + g(x_2)$ sur des opérateurs à branchements par morceaux échoue à **`10,000 / 10,000` (`100.0%`)** vérifications algébriques.
- **Contrôle différentiel de spécification en salle blanche et sonde d'aliasing télémétrique en rafales :** L'extension de la Section 5 avec deux sondes de falsification structurelles confirme à la fois ce que le vote à l'exécution intercepte et ce qu'il ne peut intercepter : (1) un oracle de référence indépendant en salle blanche Python/C89 (`2,000 / 2,000` concordances `Freivalds` + `LCC` `K=4,N=8`) associé à des bogues injectés au niveau spécification tirés de Knight & Leveson [28] (`3,000` essais) prouve que le vote à l'exécution `N=3` manque **`3,000 / 3,000` (`100%`)** bogues de mode commun à spécification partagée (par exemple bornes décalées d'une unité ou saturations silencieuses `i32`), tandis que la vérification différentielle `Spec ⊥ Impl` intercepte **`3,000 / 3,000` (`100%`)** ([`/data/liquid-raid/cleanroom-nversion-check.json`](/data/liquid-raid/cleanroom-nversion-check.json)) ; et (2) la simulation d'une onde carrée de calcul en rafale `2 ms` `120 W` / `18 ms` `15 W` (`255.0 J` d'énergie réelle) prouve qu'un scrutage à `10-50 Hz` (style `nvidia-smi`, Yang, Adamek & Armour [29] ; `MLPerf Power` [30] ; `Hawkeye` [31] ; `Gupta et al.` [32] ; `Schöne et al.` [33]) subit jusqu'à **`370.59%` d'erreur d'aliasing**, alors que les accumulateurs intégraux `reported_j` restent sous **`0.0016%`** et les shunts matériels à `10 kHz` sous **`0.0%`** ([`/data/liquid-raid/sampling-interval-aliasing-probe.json`](/data/liquid-raid/sampling-interval-aliasing-probe.json)).

![Figure 3 : Sélection de schéma par multiple de Landauer, compilateur de politique ordonné en 7 étapes et grille d'approvisionnement post-TOPS](/figures/computational-raid/landauer-policy-compiler-and-procurement.svg)

---

<div id="6-post-tops-hardware-procurement-rubric-and-2026-frontier-landscape" class="anchor-alias" aria-hidden="true"></div>

## 6. Grille d'approvisionnement matériel post-TOPS et paysage de pointe 2026

<div id="61-replacing-peak-tops-with-a-five-axis-procurement-rubric" class="anchor-alias" aria-hidden="true"></div>

### 6.1 Remplacer les `TOPS` de crête par une grille d'approvisionnement à cinq axes

Les `TOPS` de crête omettent la résidence mémoire, les falaises d'interconnexion, le coût de vérification et la puissance de boîtier au repos. Le RAID computationnel remplace les `TOPS` de crête par cinq coordonnées d'approvisionnement mesurables (`Figure 3`) :

1. **Joules vérifiés par tâche ($J_{\text{verified}}$ par classe de charge) :** Mesurer `measured_j` ou `reported_j` incluant la vérification Freivalds/MDS/quorum tant sur tuiles denses (`W3`) que sur contrôle sériel (`W4`).
2. **Coût par gigaoctet utile de jeu de travail accélérateur (`$ / Working-Set GB`) :** Comme l'a démontré matériellement `plan_shards` de `mac-ssi`, macOS Metal plafonne les jeux de travail utiles de tampons GPU entre `75%` et `93%` de la `RAM` physique moins la marge `KV` et temporaire. L'approvisionnement doit tarifer les **gigaoctets de jeu de travail utilisables sans `OOM`**, jamais la `RAM` nominale sur étiquette, et appliquer une arithmétique exacte : un **`Apple M5 Ultra` Mac Studio de `512 GB` (`$22,299`, `Company-reported`)** égale la mémoire brute de **`8` Mac mini `M5 Pro` de `64 GB` (`8 × 64 GB = 512 GB` ; tandis que `5 × 64 GB = 320 GB`, pas `512 GB`)**, tout en évitant `7` falaises externes `TB5` de `250×` dès lors qu'un modèle `350B-450B` tient dans un seul boîtier `UltraFusion` de `512 GB` !
3. **Rapport bande passante boîtier-matrice et énergie de déplacement ($B_{\text{pkg}} / B_{\text{link}}, e_{\text{move}}$) :** Opposer `UltraFusion` sur boîtier à `2.5 TB/s` face au `TB5` direct à `10 GB/s` (`hop_limit = 1` pour `RDMA`, zéro concentrateur) et aux bassins mémoire optiques à l'échelle de la baie tels que le **bassin mémoire photonique `CXL` de `16 TB` `Marvell` / `Penguin Solutions` de `SC26`** (`Company-reported`).
4. **Télémétrie sans privilèges et débit entier en anneau exact :** Exiger des rails `IOReport`, `RAPL` ou `INA238` accessibles aux côtés de pipelines `int8`/`int32`/`int64` rapides exempts de non-associativité `FMA` flottante.
5. **Indépendance de faute inter-fondeurs (`>= 3` fabricants de silicium distincts) :** Ne jamais peupler tous les emplacements d'un quorum `RAID 1` ou `RAID 5` à partir d'une seule fonderie, microarchitecture ou chaîne de compilation.

<div id="62-situating-computational-raid-against-20242026-research-and-silicon-milestones" class="anchor-alias" aria-hidden="true"></div>

### 6.2 Positionner le RAID computationnel face aux jalons de recherche et silicium 2024-2026

| Banc / système 2024-2026 | Métrique principale et classe de divulgation | Relation structurelle avec le RAID computationnel |
| :--- | :--- | :--- |
| **`Taalas HC1` (acquisition par `AMD` à `$2.9B`, 17 nov. 2026)** [18] | `53B` transistors, réticule `815 mm²`, poids `3/6` bits en `ROM` par masque, `2.5 kW/serveur` (`Company-reported` ; les chiffres informels de `200 W/puce` restent **non vérifiés**) | Prouve la limite physique de la spécialisation sans lecture (`~17,000 tok/s`), mais sacrifie **toute fluidité** (toute modification de poids exige de nouveaux masques de tranche) ; les Liquid Mill Cores + `RAID` capturent la spécialisation à l'exécution sur du silicium généraliste détenu |
| **`HeteroMosaic`** (`UIUC-ChenLab`, `MICRO 2026`) [19] | Modélisation de borne supérieure architecturale de mosaïques d'accélérateurs hétérogènes (`Literature / Reported`) | Établit des plafonds théoriques d'ordonnancement hétérogène en simulation ; le RAID computationnel ajoute des empreintes physiques en direct inter-fondeurs `H_proc = 0`, des pénalités de déplacement `TB5`/`USB4` et la récupération byzantine |
| **`EPFL uBFT`** (`ASPLOS 2023`) [20] & **`Chop Chop`** (`OSDI 2024`) [21] | `uBFT` : latence de queue BFT `RDMA` **`~10 µs`** de réplication de machine à états ; `Chop Chop` : ordonnancement BFT **`43.6M msg/s`** à **`3.6 s`** de latence de lot (`Literature / Reported`) | Résolvent le **consensus / ordonnancement de messages** aux pôles opposés latence-contre-débit, mais exigent toujours que les répliques exécutent les transitions d'état `2f + 1` fois ; `RAID 5` (`MDS`) et `Scrub` (`Freivalds`) abaissent *l'exécution du calcul* de `5×` à `1.006×-1.503×` |
| **`Contagion`** (`DISC 2019`) [22] | Accord byzantin probabiliste sans meneur en **`O(log N)`** échantillons de messages sans verrous globaux déterministes (`Literature / Reported`) | Complète la diffusion en demi-treillis `CALM` lors du passage à l'échelle du commérage de reçus `Compare-3 -> 5` vers de grands bassins de pairs sans goulet coordinateur |
| **`ParaVerser`** (`2025`) [23] & **`MEEK`** (`DAC 2025`) [24] | Contrôle d'exécution au niveau cœur multicœur/hétérogène (`MEEK`) et vérification diverse parallèle (`ParaVerser`) contre la `SDC` silicium (`Literature / Reported`) | Interceptent la `SDC` intra-puce via des cœurs vérificateurs locaux ; le RAID computationnel élève le contrôle entre fondeurs indépendants (`Apple + AMD + Intel`) et codes algébriques `GF(2^{61}-1)` |
| **`CENTAUR`** (`IEEE A-SSCC 2025`) [25] & **`Occamy`** (`ETH Zürich`, `2024-2025`) [26] | `CENTAUR` : macro `CIM` à précision mixte **`38.5 TFLOPS/W`** ; `Occamy` : bi-pucelet **`432` cœurs `RV32G`** + `HBM2e` (`Literature / Reported`) | Puces de calcul de nouvelle génération à très faible $\Lambda_s$ et processeurs multicœurs ouverts `RISC-V` s'insèrent directement dans les Étapes 5 et 7 du compilateur de politique RAID computationnel sans réécrire les contrats `.liq` |

---

<div id="7-pre-registered-falsifiers-craid-f0craid-f6-and-reproducible-manifest" class="anchor-alias" aria-hidden="true"></div>

## 7. Falsificateurs préenregistrés (`CRAID-F0`-`CRAID-F6`) et manifeste reproductible

Tous les `7` falsificateurs préenregistrés et les `11` artefacts JSON adressés par contenu sous `/data/liquid-raid/` se reproduisent bit à bit via `python3 scripts/liquid-raid/run_computational_raid_experiments.py --verify-replay` (`REPLAY_OK: 11/11`, manifeste `sha256: b2d976cf9ce3a85f4e3456f76c1e3efc95311bbb6e9b22ebae5bde828e713041`) :

| ID du falsificateur | Hypothèse et seuil concret de réfutation | Résultat mesuré (`10,000` essais / matériel en direct) | Verdict |
| :--- | :--- | :--- | :--- |
| **`CRAID-F0`** | L'exécution en direct `W1`-`W4` sur `Apple ARM64`, `AMD Zen 5` et `Intel x86_64` doit concorder à `0` bit (`SHA-256` & `BLAKE3`) et guérir `10,000 / 10,000` quorums `3-of-4` et `3-of-5` sur empreintes réelles | `5 / 5` charges en direct exactes au bit près sur `3` fondeurs + réf. Python ; `10,000 / 10,000` guérisons `BFT` ; `reported_j` `IOReport` & `RAPL` capturés | `PASS` |
| **`CRAID-F1`** | `H0` `Compare-3 -> Escalate-5` doit réduire l'énergie d'`Always-5` de `>= 35%` avec `0 / 10,000` fautes non détectées sous collusion $f \le 2$ | **`39.90%` homogène** & **`72.89%` tri en joules** de réduction ($p = 10^{-3}$) ; `36.94%` sous `5%` de collusion active ; `0 / 10,000` manquées | `PASS` |
| **`CRAID-F2`** | `H1` `GEMM` codée `MDS` ($K=4,N=8$ & $K=8,N=12$) doit tourner à `<= 0.5×` de l'énergie du miroir à `5` voies avec `0 / 10,000` corruptions manquées | **`0.4004×`** ($K=4,N=8$) et **`0.3006×`** ($K=8,N=12$) du miroir à `5` voies ; **`0 / 10,000`** échecs byzantins ou à `4` effacements | `PASS` |
| **`CRAID-F3`** | `H2` Les matrices falsifiées dans le noyau doivent tromper l'`ABFT` à vecteur fixe tandis que Freivalds à graine secrète $2f+1$ intercepte `10,000 / 10,000` à `< 1.2×` d'énergie | `ABFT` fixe : **`10,000 / 10,000` fausses acceptations (`100%`)** ; Freivalds secret : **`10,000 / 10,000` interceptées** à **`1.0057×`** ($n=4096$) / **`1.0313×`** ($n=512$) | `PASS` |
| **`CRAID-F4`** | `H3` Le `LP` par capacités doit affecter `0` entrelacement distant sous $D$ lâche et battre le partage égal de `> 15%` en énergie + débit supérieur sous $D$ serré | `0%` distant sous $D$ lâche (expliquant `mac-ssi` `40 -> 22 tok/s`) ; **`45.02%` de baisse d'énergie** (`44.83%` moyenne sur balayage `10k`) & **`2.535×` de débit** face au partage égal | `PASS` |
| **`CRAID-F5`** | `H4` Une permutation de puce `1.5×` / `0.667×` doit faire varier $N=1$ de `>= 30%` tout en bornant $N=3, 5$ à $1 + (\alpha - 1)/N$ avec `100%` d'invariance d'empreinte | $N=1$ : `+50.0% / -33.3%` ; $N=3$ : **`+16.67% / -11.11%`** ; $N=5$ : **`+10.00% / -6.67%`** ; **`10,000 / 10,000` `BLAKE3` exacts** | `PASS` |
| **`CRAID-F6`** | Contrôle négatif : le compilateur en `7` étapes doit aiguiller `10,000 / 10,000` noyaux d'analyseur/validation à branchements vers `parity_eligible = false` | **`0 / 10,000` erreurs d'aiguillage** (`100%` `parity_eligible = false`) ; la parité linéaire forcée a échoué `10,000 / 10,000` contrôles algébriques | `PASS` |

| Chemin de l'artefact (`/data/liquid-raid/`) | Taille (`B`) | Préfixe `SHA-256` | Contenu scientifique et matériel |
| :--- | :--- | :--- | :--- |
| [`/data/liquid-raid/live-cross-vendor-digests.json`](/data/liquid-raid/live-cross-vendor-digests.json) | `16,285` | `25f9f065b9b77afc...` | Reçus matériels `SSH` en direct (`Apple M3 Ultra`, `AMD Ryzen AI Max+ 395`, `Intel Core i9-13900H`), `reported_j` `IOReport`/`RAPL`, quorums `3-of-4` & `3-of-5` sur empreintes réelles (`10,000` essais) |
| [`/data/liquid-raid/h0-escalating-mirror.json`](/data/liquid-raid/h0-escalating-mirror.json) | `2,469` | `f3218a9a963ad503...` | `H0` `Compare-3 -> Escalate-5` contre `Always-5` (`39.90%` homo / `72.89%` hétéro d'économie, `0 / 10,000` manquées) |
| [`/data/liquid-raid/h1-coded-matmul-mds.json`](/data/liquid-raid/h1-coded-matmul-mds.json) | `1,633` | `a32a8c9c6f12880b...` | `H1` `GEMM` codée `MDS` de Reed-Solomon sur $\mathbb{F}_{2^{61}-1}$ (`0.3006×` & `0.4004×` de `5` voies, Berlekamp-Welch `10,000 / 10,000`) |
| [`/data/liquid-raid/h2-freivalds-verify-first.json`](/data/liquid-raid/h2-freivalds-verify-first.json) | `1,074` | `757719cf0f02eb46...` | `H2` `10,000` matrices falsifiées dans le noyau (`100%` d'échec `ABFT` fixe contre `100%` de capture Freivalds à graine secrète à `1.0057×`) |
| [`/data/liquid-raid/h3-lp-capability-striping.json`](/data/liquid-raid/h3-lp-capability-striping.json) | `2,946` | `57c59402349ee3cf...` | `H3` solveur `LP` par capacités, énergie de déplacement `TB5`/`USB4`, diagnostic `mac-ssi` `40 -> 22 tok/s`, `10,000` essais à délais serrés |
| [`/data/liquid-raid/h4-chip-swap-shield.json`](/data/liquid-raid/h4-chip-swap-shield.json) | `1,932` | `c84507a1f1d33120...` | `H4` balayage de perturbation monopuce `1.5×` et `1/1.5×` sur $N = 1, 3, 5$ (`100%` invariance d'empreinte d'or) |
| [`/data/liquid-raid/policy-compiler-and-landauer.json`](/data/liquid-raid/policy-compiler-and-landauer.json) | `3,214` | `48dc7747ca9b1227...` | Multiples de Landauer à `300 K` $\Lambda_s$, `3` inégalités de croisement, compilateur en `7` étapes et contrôle négatif à branchements sur `10,000` essais |
| [`/data/liquid-raid/cleanroom-nversion-check.json`](/data/liquid-raid/cleanroom-nversion-check.json) | - | Enregistré au manifeste | Contrôle d'oracle en salle blanche sur `2,000` essais + preuve `Spec ⊥ Impl` de mode commun Knight & Leveson sur `3,000` essais |
| [`/data/liquid-raid/sampling-interval-aliasing-probe.json`](/data/liquid-raid/sampling-interval-aliasing-probe.json) | - | Enregistré au manifeste | Aliasing `2 ms` `120 W` / `18 ms` `15 W` (`370.59%` scrutage grossier contre `0.0016%` compteur intégral) |
| [`/data/liquid-raid/falsifier-report-craid.json`](/data/liquid-raid/falsifier-report-craid.json) | `3,189` | `881454e59bdf442f...` | Grand livre maître de verdicts de vérification `CRAID-F0`-`CRAID-F6` (`7 / 7 PASS`) |
| [`/data/liquid-raid/manifest.json`](/data/liquid-raid/manifest.json) | - | `b2d976cf9ce3a85f...` | Manifeste `SHA-256` et `BLAKE3` adressé par contenu sur les `10` artefacts de données |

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
  <li>Q. Yu, S. Li, N. Raviv, S. M. M. Kalan, M. Soltanolkotabi, and S. A. Avestimehr, "Lagrange coded computing: Optimal design for resiliency, security, and privacy," in <i>Proceedings of AISTATS</i>, PMLR vol. 89, pp. 1215-1225, 2019. arXiv:<a href="https://arxiv.org/abs/1806.00939">1806.00939</a></li>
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
  <li>J. C. Knight and N. G. Leveson, "An experimental evaluation of the assumption of independence in multiversion programming," <i>IEEE Transactions on Software Engineering</i>, vol. SE-12, no. 1, pp. 96-109, 1986. doi:<a href="https://doi.org/10.1109/TSE.1986.6312924">10.1109/TSE.1986.6312924</a></li>
  <li>Z. Yang, K. Adamek, and W. Armour, "Part-time Power Measurements: nvidia-smi's Lack of Attention," <i>arXiv</i>:2312.02741, 2023. doi:<a href="https://doi.org/10.48550/arXiv.2312.02741">10.48550/arXiv.2312.02741</a></li>
  <li>A. Tschand et al., "MLPerf Power: Benchmarking the Energy Efficiency of Machine Learning Systems from Microwatts to Megawatts for Sustainable AI," <i>arXiv</i>:2410.12032, 2024. doi:<a href="https://doi.org/10.48550/arXiv.2410.12032">10.48550/arXiv.2410.12032</a></li>
  <li>E. Badash et al., "Hawkeye: Reproducing GPU-Level Non-Determinism," <i>arXiv</i>:2603.20421, 2026. doi:<a href="https://doi.org/10.48550/arXiv.2603.20421">10.48550/arXiv.2603.20421</a></li>
  <li>S. Gupta, J. Hellings, S. Rahnama, X. Yao, and M. Sadoghi, "Dissecting BFT Consensus: In Trusted Components we Trust!," <i>arXiv</i>:2202.01354, 2022. doi:<a href="https://doi.org/10.48550/arXiv.2202.01354">10.48550/arXiv.2202.01354</a></li>
  <li>R. Sch&ouml;ne, T. Ilsche, M. Bielert, F. Velten, M. Schmidl, and D. Hackenberg, "Energy Efficiency Aspects of the AMD Zen 2 Architecture," <i>arXiv</i>:2108.00808, 2021. doi:<a href="https://doi.org/10.48550/arXiv.2108.00808">10.48550/arXiv.2108.00808</a></li>
</ol>
