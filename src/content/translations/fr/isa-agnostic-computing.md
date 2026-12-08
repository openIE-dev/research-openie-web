---
title: "Calcul indépendant du jeu d'instructions au-delà du duopole x86 et Arm : invariance au bit près sur onze architectures à travers le boutisme, la largeur de mot et les tissus vectoriels ouverts"
deck: "Examiner pourquoi le verrouillage par les bibliothèques mathématiques des fournisseurs et les hypothèses implicites de largeur de pointeur et d'ordre d'octets en C++ entretiennent le duopole des architectures de jeu d'instructions (ISA) de processeurs, et démontrer une invariance cryptographique à zéro bit de sortie sur onze architectures 32 bits, 64 bits, petit-boutistes et gros-boutistes couvrant la moitié inférieure d'un sablier informatique universel."
lang: "fr"
source: "isa-agnostic-computing"
complete: true
---

<div id="isa-agnostic-computing-beyond-the-x86-and-arm-duopoly-eleven-architecture-bit-invariance-across-endianness-word-width-and-open-vector-fabrics" class="anchor-alias" aria-hidden="true"></div>

*Révision e1f71e37, 1er décembre 2026. Ponts interactifs : [Hardware Constellation](/hardware-constellation/) · [Language Constellation](/constellation/). Données et code : [research.openie.dev/data/](/data/).*

> **Corrigé le 8 décembre 2026.** Une valeur d'énergie que cet article donne pour `Apple M3 Ultra` est l'estimation, par le système d'exploitation, de l'énergie de l'unité centrale de traitement (CPU) d'un seul processus, et ne couvre rien d'autre. Les valeurs qui ne tiennent pas à ce titre sont marquées comme retirées.

<div id="abstract" class="anchor-alias" aria-hidden="true"></div>

## Résumé

Depuis plus de deux décennies, le calcul généraliste et accéléré s'est consolidé autour de deux écosystèmes dominants d'architectures de jeu d'instructions (`ISA`) (`x86_64` sur les stations de travail et serveurs Advanced Micro Devices (`AMD`) et `Intel`, et `AArch64` (`Arm`) dans les processeurs mobiles, portables et infonuagiques natifs) aux côtés de piles logicielles mono-fournisseur pour processeurs graphiques (`GPU`). L'opinion courante attribue la lente adoption des architectures à standards ouverts (`RISC-V`, `OpenPOWER`, `OpenSPARC`), souveraines conçues sur table rase (`LoongArch64`), spatiales en maillage de tuiles (`Tensix`, `Maverick-2`, unités de traitement du langage (`LPU`) et moteurs à l'échelle de la tranche (`WSE`)), ainsi que du calcul en mémoire au sein de la mémoire vive dynamique (`DRAM-PIM`), à la seule maturité du silicium. L'audit des environnements d'exécution de production d'apprentissage automatique, de bases de données et de systèmes révèle une cause structurelle plus nette : **une barrière logicielle artificielle créée par des bibliothèques fournisseurs en virgule flottante non épinglées (`CUDA`, `oneDNN`, `Accelerate`) et par les hypothèses implicites en `C`/`C++` d'une largeur de pointeur de `64` bits et d'une disposition mémoire petit-boutiste (`LSB`)**. Dès lors que la mise en route d'un nouveau processeur exige le portage de millions de lignes de noyaux mathématiques ajustés en assembleur et le débogage de dérives silencieuses de sérialisation inter-boutiste ou de réduction, tout silicium concurrent reste exclu dès le jour 0, quelle que soit son efficacité énergétique physique.

Cet article dresse le panorama des **cinq vagues matérielles mondiales** qui remettent en cause le duopole `x86` et `Arm` en `2025-2026` et évalue l'environnement d'exécution déterministe `waiOS` + `JouleDB` (`#![no_std]`, `#![forbid(unsafe_code)]`) à travers un **banc d'épreuve de binaires compilés sur onze architectures** (`waiOS-H32`). Couvrant trois hôtes physiques (`Apple M3 Ultra` `Mach-O 64b arm64`, `AMD Zen 5` Executable and Linkable Format (`ELF`) `64b LSB x86-64`, et `NVIDIA` (architecture `Blackwell`) `Jetson Thor` `ELF 64b LSB aarch64`) ainsi que huit cibles `ELF` compilées vers des `ISA` étrangères (RISC-V `64` bits (`RV64`) émettant **`632` instructions natives vectorielles et de manipulation de bits Application Profile 2023 (`RVA23`) Vector Extension (`RVV`) `1.0` + `Zbb`**, `LoongArch64` Loongson Extension (`LSX`) à instruction unique et données multiples (`SIMD`) sur `128` bits, `OpenPOWER` petit-boutiste (`LE`), `OpenPOWER` gros-boutiste (`BE`), International Business Machines (`IBM`) `Z s390x BE` gros-boutiste, Scalable Processor Architecture (`SPARC`) `V9 BE` gros-boutiste, `x86 i686` `32` bits et `Arm ARMv7` `32` bits), chaque cible scelle **exactement la même empreinte racine de Merkle de hachage cryptographique sur `256` bits (`BLAKE3`) et Secure Hash Algorithm (`SHA-256`)** : `840d67d0abe05af8ed3e958e70508de0a59c858a6b2f2bfe8c32e2652d18956d` (`0` bit de dérive en sortie à travers l'inférence neuronale `Block64-QAT` `Q24`, le décodage sur réseau de Gosset `E8`, les conteneurs Weight Synapse (`JSYN-v1`), le rappel associatif `BinaryHV` en dimension `10,000` et les signatures `Ed25519`). Placée sous [`/constellation/`](/constellation/) (`270` grammaires de surface vérifiées projetées sur `131` constructions universelles en amont), l'invariance matérielle sur `11` `ISA` et `14` familles de tissus parachève un **sablier informatique universel** dans lequel tout langage de programmation s'abaisse de manière déterministe sur tout substrat bistable ou physique sans verrouillage fournisseur.

**En termes simples**

1. Les nouvelles puces informatiques ouvertes et spécialisées (`RISC-V`, `OpenPOWER`, `LoongArch`, processeurs `DRAM` en mémoire et matrices spatiales à flux de données) peinent à percer non seulement parce que concevoir une puce est difficile, mais parce que les logiciels courants d'intelligence artificielle (`AI`) et de systèmes présupposent secrètement des architectures de puces `Intel`/`AMD` ou `Arm`, des pointeurs `64` bits, un ordre d'octets petit-boutiste et des bibliothèques mathématiques propres à chaque fournisseur.
2. En écrivant le substrat central de calcul et de base de données (`waiOS` + `JouleDB`) en Rust sûr en mémoire `#![no_std]` à l'aide d'un cadrage sur le fil à boutisme explicite et d'anneaux algébriques exacts (`Q24`, réseaux `E8`, hypervecteurs de `10,000` bits et `Ring R8`), n'importe quelle puce capable d'additionner, de décaler, de calculer un OU exclusif (`XOR`) et de compter des bits exécute l'intégralité de la pile dès le jour 0 sans le moindre portage en assembleur sur mesure.
3. Compilées et exécutées sur **onze cibles de processeurs distinctes** (couvrant des mots de `32` et `64` bits, les ordres d'octets petit-boutiste et gros-boutiste (`s390x`, `SPARC V9`, `OpenPOWER BE`), ainsi que les instructions vectorielles ouvertes `RISC-V RVA23`), les onze cibles produisent **exactement le même hachage cryptographique sur `256` bits (`840d67d0...956d`)**, décelant même un bogue caché en virgule flottante à l'intérieur d'un ancien émulateur de grand système tandis que le pipeline entier demeurait exact à `100%`.

<div id="terms-and-evidence-labels" class="anchor-alias" aria-hidden="true"></div>

## Termes et étiquettes de preuve

<ul id="terms">
<li>ISA, CPU, GPU, NPU, TPU, LPU, RDU, DPU, QPU, SNN, MCU, FPGA, CGRA, ASIC, VLIW, OoO, IPC, ROB : architecture de jeu d'instructions, unité centrale de traitement, processeur graphique, unité de traitement neuronal, unité de traitement tensoriel, unité de traitement du langage, unité de flux de données reconfigurable, unité de traitement de données (ou unité de traitement `DRAM` `UPMEM` lorsque précisé), unité de traitement quantique, réseau de neurones impulsionnels, microcontrôleur, réseau de portes programmables in situ, réseau reconfigurable à gros grain, circuit intégré spécifique à une application, mot d'instruction très long, exécution dans le désordre, instructions par cycle et tampon de réordonnancement</li>
<li>LSB, MSB, LE, BE, ELF, EABI5, ABI, IEEE, ULP, TCG, QEMU, BMC, NDA, OSS, OSL, ESA : octet de poids faible en premier (petit-boutiste), octet de poids fort en premier (gros-boutiste), petit-boutiste, gros-boutiste, Executable and Linkable Format (`ELF32`, `ELF64`), Embedded Application Binary Interface version 5, interface binaire d'application, Institute of Electrical and Electronics Engineers (`IEEE-754`), unité à la dernière position, Tiny Code Generator, Quick Emulator, contrôleur de gestion de carte mère, accord de non-divulgation, logiciel libre et open source, Open Source Lab (Oregon State University) et Agence spatiale européenne</li>
<li>RV64, RV64GC, RVA23, RVV, RVM, LA64, LSX, LASX, LBT, SW64, E2K, VSX, MMA, VIS, AVX, SSE, NEON, SVE2, SME2, AMX : RISC-V 64 bits, profil RISC-V généraliste compressé, RISC-V Application Profile 2023 (`RVA23`), extension vectorielle RISC-V (`RVV 1.0`), extension matricielle RISC-V, LoongArch 64 bits, extensions SIMD Loongson `128` bits et `256` bits, Loongson Binary Translation, architecture Sunway 64 bits, architecture VLIW Elbrus 2000, OpenPOWER Vector Scalar Extension, Matrix-Multiply Assist, SPARC Visual Instruction Set, Advanced Vector Extensions, Streaming SIMD Extensions, Arm Advanced SIMD, Scalable Vector Extension 2, Scalable Matrix Extension 2 et Advanced Matrix Extensions</li>
<li>PIM, DRAM, SRAM, MRAM, WRAM, HBM, DDR4, DIMM, PCIe, NoC, CFU, RTL, VHDL, ICA, TSU, TOPS : calcul en mémoire (processing-in-memory), mémoire vive dynamique, mémoire vive statique, mémoire vive magnétorésistive, mémoire vive de travail (`UPMEM`), High Bandwidth Memory, DRAM synchrone Double Data Rate 4, module mémoire à double rangée, Peripheral Component Interconnect Express, réseau sur puce, Custom Function Unit (extension couplée au cœur sur `FPGA`), niveau transfert de registres, VHSIC Hardware Description Language, Intelligent Compute Architecture (`NextSilicon`), Thermodynamic Sampling Unit (`Extropic`) et téra-opérations par seconde</li>
<li>WAIOS, RCE, JSYN, LUT, LUT6, QAT, BPW, Q24, HV, R0, R1, R2, R3, R4, R5, R6, R7, R8, XOR, POPCNT : Hardware-Invariant Operating Substrate (`waiOS`), Reality Code Engine, format Weight Synapse de `JouleDB` (`JSYN-v1`), table de correspondance (`JouleBit-LUT6`), entraînement tenant compte de la quantification (`Block64-QAT`), bits par poids, anneau signé en virgule fixe 40.24, hypervecteur (`BinaryHV`), anneaux algébriques et physiques canoniques de `waiOS` (`R0` à `R8`), OU exclusif et comptage de bits à un</li>
<li>BLAKE3, SHA, XNU, AMU, RAPL, TI, INA238, DC, CUDA, LLVM, VLA, VLEN, SYCL, HIP, TVM, MLIR, CIRCT, IREE, EDA, FRAM, CRC, GF, FIPS, C, ISA-F1 : hachage cryptographique 256 bits `BLAKE3`, Secure Hash Algorithm (`SHA-256`), noyau hybride de macOS (`XNU`), compteurs d'énergie Apple Activity Monitor Unit, compteurs d'énergie intégrés Running Average Power Limit, Texas Instruments (moniteur de puissance de rail CC `INA238`), courant continu, Compute Unified Device Architecture, infrastructure de compilation Low Level Virtual Machine, indépendant de la longueur vectorielle (vector-length-agnostic), longueur en bits des registres vectoriels matériels (`VLEN`), couche C++ de programmation hétérogène Khronos (`SYCL`), Heterogeneous-Compute Interface for Portability, Tensor Virtual Machine (`Apache TVM`), Multi-Level Intermediate Representation, Circuit IR Compilers and Tools, Intermediate Representation Execution Environment (`MLIR-IREE`), conception électronique assistée par ordinateur, mémoire vive ferroélectrique, contrôle de redondance cyclique, corps de Galois (`GF(2^255 - 19)`), Federal Information Processing Standards (`FIPS 180-4`), langage de programmation C et préfixe des réfutateurs de l'étude indépendante de l'`ISA` (`ISA-F1` à `ISA-F5`)</li>
<li>RV64IM, RV32IMAC, ARM64, SVE, TMUL, POWER, POWER10, SPARC, LEON, LEON4, GR740, CVA6, XCK26, KV260, XC7A100T, XC7A200T, QCM6490, DK, E7, EM, RV1, ROMA, ITX : profils RISC-V 64 bits et 32 bits (`RV64IM`, `RV32IMAC`), Arm 64 bits (`ARM64`), Scalable Vector Extension, Tile Matrix Multiply (`Intel AMX TMUL`), architecture serveur IBM `POWER` / `POWER10`, Scalable Processor Architecture (`SPARC V9`, processeurs durcis aux radiations `LEON` / `LEON4` / `GR740`), cœur RISC-V de classe applicative ETH Zürich `CVA6`, FPGA Xilinx `Kria KV260` (`XCK26`) et `Artix-7` (`XC7A100T` / `XC7A200T`), Qualcomm `QCM6490`, Alif Ensemble `DK-E7`, serveur RISC-V nu Scaleway `EM-RV1`, DeepComputing `DC-ROMA III` et format de carte mère Mini-`ITX`</li>
<li>AMD, NVIDIA, AGX, IBM, SK, ETH, UCB, DARE, TT, ANT, WSE, AI, HPC, SDK, TCB, PD, DSP, HVX, WGSL, SPIR, PTX, DPC, BLAS, RNS, INT8, INT4, BF16, FP16, FP32, FMA, CMOS, DFF, PE, ZKP, TEE, KV, WLIQKV01, PMIC, GGUF, WASM, KB, MB, GB, TB : Advanced Micro Devices, calcul accéléré NVIDIA (`Jetson AGX`), International Business Machines, `SK Hynix`, École polytechnique fédérale de Zurich (`ETH`), University of California Berkeley (étiquette machine `ELF` `UCB`), programme européen de calcul haute performance Digital Autonomy with RISC-V in Europe (`DARE`), Tenstorrent (`TT-Metalium`), processeurs photoniques `Q.ANT`, Cerebras Wafer-Scale Engine (`WSE-3`), intelligence artificielle, calcul haute performance, kit de développement logiciel, base informatique de confiance, domaine de protection `seL4`, processeur de signal numérique, Hexagon Vector Extensions, WebGPU Shading Language, Standard Portable Intermediate Representation (`SPIR-V`), Parallel Thread Execution, Data Parallel C++ (`DPC++`), Basic Linear Algebra Subprograms, système de numération résiduelle, entiers sur 8 bits et 4 bits, Brain Floating Point 16, virgule flottante sur 16 bits et 32 bits, multiplication-accumulation fusionnée, semi-conducteur métal-oxyde complémentaire, bascule de type D, élément de traitement (`liquid_silicon_pe`), preuve à divulgation nulle de connaissance, environnement d'exécution de confiance, cache d'attention clé-valeur, en-tête sur le fil de cache `KV` entier désagrégé, circuit intégré de gestion d'alimentation (`qcom_pmic`), GPT-Generated Unified Format, WebAssembly (`wasm32-wasip1`), kilooctet, mégaoctet, gigaoctet et téraoctet</li>
</ul>

Chaque chiffre quantitatif de cette étude porte une étiquette explicite d'épistémologie de source, et chaque cible d'exécution sépare strictement les mesures physiques de puissance matérielle de la conformité fonctionnelle sur `ISA` étrangère (`measured_j ⊥ reported_j ⊥ est_j ⊥ unmetered`) :

| Étiquette | Portée épistémique |
|---|---|
| **Projection** | Un scénario prospectif de feuille de route conditionné par des hypothèses explicites de gravure sur silicium ou d'adoption de standards |
| **Company-reported** | Une spécification de puce, une fréquence ou un nombre de cœurs, ou une capacité de `SDK` déclarée par un fournisseur de silicium ou un consortium sans audit externe indépendant |
| **Filed** | Une spécification ratifiée ou une publication officielle de financement institutionnel public (telle que `RISC-V International RVA23` ou `EuroHPC DARE`) |
| **Literature / Reported** | Une étude d'architecture des ordinateurs ou de compilation évaluée par les pairs et rapportée par des chercheurs externes |
| **Measured** | Une inspection déterministe de binaire compilé (`llvm-objdump`, `readelf`), une empreinte cryptographique de Merkle `BLAKE3` / `SHA-256` ou un relevé physique d'énergie hôte issu d'artefacts reproductibles d'Open Interface Engineering (`h32_alt_isa_revolution_gauntlet.rs`, `results/h32_alt_isa_revolution_proof.json` ; `Signed Provenance · Self-Checked`). Les cibles `ELF` d'`ISA` étrangères exécutées sous émulation utilisateur ou système `QEMU` portent explicitement l'étiquette **`unmetered`** (`board_metered: false`, testant la conformité fonctionnelle d'`ISA`, de boutisme et de largeur de mot, et jamais une énergie émulée), tandis que les hôtes physiques `NVIDIA Jetson Thor` (`measured_j` `TI INA238`), `AMD Zen 5` (`reported_j` `Linux RAPL`) et `Apple M3 Ultra` (`reported_j` `XNU AMU`) disposent d'une télémétrie matérielle étalonnée |

---

<div id="1-deconstructing-the-artificial-software-barrier-protecting-the-x86-and-arm-duopoly" class="anchor-alias" aria-hidden="true"></div>

## 1. Déconstruire la barrière logicielle artificielle qui protège le duopole `x86` et `Arm`

<div id="11-three-hidden-assumptions-that-lock-modern-software-to-two-cpu-families" class="anchor-alias" aria-hidden="true"></div>

### 1.1 Trois hypothèses cachées qui enferment les logiciels modernes dans deux familles de `CPU`

Pourquoi des processeurs conçus sur table rase, y compris des architectures à standards ouverts adossées à des nœuds semi-conducteurs modernes, subissent-ils systématiquement plusieurs années de retard de prise en charge logicielle sur les charges d'intelligence artificielle (`AI`), de bases de données et de systèmes ? L'inspection des piles `C++` et `Python` courantes (`PyTorch`, `TensorFlow`, `vLLM`, `llama.cpp`, RocksDB et intergiciels embarqués) isole trois anti-patrons logiciels omniprésents :

1. **Explosion combinatoire des noyaux fournisseurs par `ISA` ($M \times N$ noyaux écrits à la main).** Les piles courantes d'inférence et d'algèbre linéaire reposent sur des millions de lignes de primitives intrinsèques d'assembleur propres à chaque architecture (`CUDA PTX`, `Intel oneDNN` `AVX-512`/`AMX`, `Arm Compute Library` `NEON`/`SVE`, `Apple Accelerate`). Prendre en charge $M$ variantes de quantification ou d'opérateurs sur $N$ architectures de processeurs impose d'écrire et de maintenir $O(M \times N)$ dorsaux assembleur `unsafe`. Toute `ISA` concurrente dépourvue d'une équipe dédiée de 50 ingénieurs noyaux se rabat sur des boucles scalaires non optimisées tournant `10×-100×` en deçà des capacités du silicium.
2. **Réinterprétation mémoire implicite petit-boutiste (`LSB`) (périls de transtypage `reinterpret_cast`).** Les chargeurs historiques de tenseurs en `C`/`C++` (`GGUF`, structures plates `mmap`, chemins rapides `Protobuf`) transtypent couramment des pointeurs bruts d'octets de fichiers ou de sockets directement en `uint32_t*`, `uint64_t*` ou `float*` en présumant une mémoire hôte petit-boutiste. Sur les architectures gros-boutistes (`MSB`) d'entreprise, de télécommunications et d'aérospatiale (`IBM Z s390x`, `OpenPOWER BE`, `OpenSPARC V9 / LEON`), ces transtypages de pointeurs aveugles à l'ordre des octets brouillent silencieusement chaque poids, longueur d'en-tête et état de hachage.
3. **Largeur implicite de pointeur sur `64` bits (troncature `usize == 64` et dérive de hachage).** Les systèmes qui hachent directement des longueurs `usize` sans cadrage canonique `u64` (`to_le_bytes()`) ou qui présupposent des arènes virtuelles `> 4 GiB` échouent à la compilation ou produisent des empreintes divergentes sur les cibles `32` bits embarquées, industrielles et tolérantes aux radiations (`i686`, `ARMv7`, `RV32IMAC`, `DPU` `DRAM` `32` bits `UPMEM`).

<div id="12-three-testable-hypotheses-h1-to-h3" class="anchor-alias" aria-hidden="true"></div>

### 1.2 Trois hypothèses testables (`H1` à `H3`)

Nous formulons et mettons à l'épreuve trois hypothèses par ordre croissant :

- **`H1` (hypothèse d'invariance à zéro dérive sur onze architectures) :** exprimer l'inférence neuronale (`Block64-QAT` `Q24`), les quantificateurs sur réseau d'empilement optimal de sphères (`E8`), les hypervecteurs associatifs (`BinaryHV` de `10,000` bits), les conteneurs de poids (`JSYN-v1`) et les reçus cryptographiques de Merkle en Rust `#![no_std]` `#![forbid(unsafe_code)]` au-dessus d'un cadrage sur le fil canonique petit-boutiste explicite produit **des empreintes de Merkle `BLAKE3` et `SHA-256` sur `256` bits identiques (`0` bit de dérive)** sur `11` architectures compilées couvrant des mots de `32` et `64` bits ainsi que les ordres d'octets `LSB` et `MSB`.
- **`H2` (hypothèse d'autovectorisation vectorielle ouverte sans primitives intrinsèques) :** parce que les boucles internes de `waiOS` (`JouleBit-LUT6`, `Block64`, `BinaryHV` `XOR + POPCNT`) consistent en de purs replis d'entiers parallèles aux données sur tranches exemptes de recouvrement de pointeurs (discipline d'emprunt `&[u64]` / `&[u8]`), `rustc`/`LLVM` abaisse automatiquement *exactement le même code source Rust portable* en **`632` instructions natives vectorielles et de manipulation de bits `RISC-V RVA23` (`RVV 1.0` + `Zbb`)** ainsi qu'en instructions `SIMD` `128` bits `LoongArch64` `LSX` avec `0` primitive intrinsèque `unsafe` propre à la cible.
- **`H3` (hypothèse du sablier informatique universel) :** associer [`/constellation/`](/constellation/) (`270` grammaires vérifiées de langages de surface $\to$ `131` constructions) au-dessus de `Formes` déterministes canoniques et des anneaux `R0` à `R8` avec [`/hardware-constellation/`](/hardware-constellation/) (`11` `ISA` `CPU` + `14` familles d'accélérateurs) en dessous réduit une matrice de portage langage-par-matériel en $O(L \times F)$ à $O(L + F)$ projections linéaires.

---

<div id="2-five-wave-global-taxonomy-of-architectures-beyond-x86-and-arm-20252026" class="anchor-alias" aria-hidden="true"></div>

## 2. Taxonomie mondiale en cinq vagues des architectures au-delà de `x86` et `Arm` (`2025-2026`)

L'examen de la conception mondiale des processeurs à travers les standards ouverts, les programmes souverains, les jeunes pousses d'architectures spatiales, les fabricants de mémoire et la logique reconfigurable met en évidence cinq vagues architecturales distinctes (`Literature / Reported`, `Filed` et `Company-reported`) :

| Vague mondiale | `ISA`, puces et organisations représentatives (`2025-2026`) | Primitives vectorielles, matricielles et mémoire | Maturité de la chaîne d'outils Rust / `Linux` et limite objective |
|---|---|---|---|
| **Vague 1 · `ISA` `CPU` généralistes ouvertes et libres de redevances** | **`RISC-V RVA23`** [1] (cartes mères Framework 13 `DeepComputing`, `SpacemiT K3`, `Tenstorrent Ascalon` `OoO` à `8` voies, `AheadComputing`, `Ventana Veyron V2`, `OpenXiangShan Kunminghu-v3` [2], `EuroHPC DARE`) ; **`OpenPOWER v3.1`** [3] (`IBM POWER10/11`, `Raptor Talos II`/`Blackbird` à `BMC` ouvert sans blob, `Microwatt`) ; **`OpenSPARC V9 / LEON4 / NOEL-V`** (silicium spatial `Frontgrade Gaisler` `GR740`) et **`J-Core`** (`SuperH`) | `RVA23` impose **`RVV 1.0`** (`128-1024b`), **`Zbb`** (`cpop`), **`Zvbb`** (`vcpop.v`) ; `OpenPOWER` fournit `VSX` `128b` + **`MMA`** intégré au cœur (`INT8`/`INT4`/`BF16`) ; `SPARC VIS` | Rust Tier-2 officiel (`riscv64gc`, `powerpc64le`, `powerpc64`, `sparc64`). Le silicium `RVA23` (`2025-2026`) comble l'écart vectoriel des cartes pré-`RVA23` ; `OpenPOWER` excelle dans les serveurs auditables par le propriétaire (`OSU OSL`) tout en manquant de formats portables ; `LEON` cible l'avionique `ESA` durcie aux radiations |
| **Vague 2 · `ISA` `CPU` souveraines conçues sur table rase** | **`LoongArch64` (`LA64`)** [4] (`Loongson 3A6000`, bureau `3B6600`, serveur `3C6000` `16-64c`, SoC `2K3000`) ; **`SW64`** (`SW26010-Pro` HPC à `384` cœurs et mémoire bloc-notes) ; **`Elbrus E2K`** (`VLIW` explicite à `25` op./cycle) | `LoongArch` **`LSX`** (`SIMD` `128b`, `vpcnt`) + **`LASX`** (`SIMD` `256b`) + `LBT` ; `SW64` `SIMD` `512b` + mémoires bloc-notes par cœur | **`loongarch64-unknown-linux-gnu` est officiellement Rust Tier-2** (`Linux 5.19+`, `LLVM` amont, cartes commerciales `~\$260-\$420` sans `NDA`) ; à l'inverse, `SW64` et `E2K` demeurent restreints par des embranchements régionaux fermés de compilateurs |
| **Vague 3 · `ISA` spatiales, en maillage de tuiles et à flux de données d'exécution** | **Tenstorrent `Tensix`** (`Wormhole n150/n300`, `Blackhole`, `TT-Metalium` ouvert [5]) ; **NextSilicon `Maverick-2`** (`ICA` `5 nm`) ; **Groq `LPU`** [6] ; **Cerebras `WSE-3`** ; **SambaNova `RDU`** ; `ISA` Belt de **Mill Computing** | Élimine la taxe silicium de `40%-60%` liée au renommage de registres `OoO` / `ROB` / cohérence : `Tensix` intègre `5` petits cœurs `RISC-V` + `1.5 MB` de `SRAM` + un `NoC` `2D` par tuile ; `LPU`/`WSE-3` diffusent `230 MB-44 GB` de `SRAM` de façon déterministe | Adéquation idéale avec les tuiles `Block64` à `0.461-1.45 BPW` de `waiOS` tenant à `100%` dans la `SRAM` sur tuile avec `0` trafic `DRAM` externe |
| **Vague 4 · Calcul en mémoire (`PIM`) et oracles `R7`** | **`UPMEM` `DRAM-PIM`** [7] (`2,560` `DPU` `RISC` multifils `32` bits indépendants au sein de barrettes `DIMM` `DDR4`, `64 KB` de `WRAM`/cœur, `> 2 TB/s` de bande passante interne) ; `SK Hynix AiM` / `Samsung HBM-PIM` ; `SynSense Xylo`, `Loihi 2`, `Extropic TSU`, `Q.ANT`, `IonQ`/`QuEra` | Le compilateur amont `LLVM` `dpu-upmem-dpurte-clang` compile directement du code `#![no_std]` vers `2,560` cœurs de bancs mémoire ; les échantillonneurs physiques proposent des candidats `R7` | `UPMEM` élimine le goulet d'étranglement du bus mémoire CPU sur `JouleDB` `BinaryHV` `10,000`-D `XOR + POPCNT` et le `RNS` `R4` sans retenue ; les échantillonneurs physiques `R7` se verrouillent à `H_res = 0` via des portes entières |
| **Vague 5 · Cœurs logiciels `FPGA` ouverts + `CFU` personnalisées** | **`VexRiscv` / `NaxRiscv`** [8], **ETH Zürich `CVA6`**, **`Microwatt` `OpenPOWER`** synthétisés sur des cartes commercialisées `AMD Kria KV260` (`XCK26`) et `Artix-7` (`XC7A100T` / `XC7A200T`) | Custom Function Units (`CFU`) `RISC-V` étroitement couplées exécutant `JouleBit-LUT6` / `BenesLUT6` en `1` cycle d'horloge | `0` coût de gravure `ASIC` dédié ; la chaîne d'outils ouverte `Yosys + nextpnr` (`openXC7`) supprime les serveurs de licences `EDA` propriétaires |

---

<div id="3-the-eleven-architecture-compiled-binary-gauntlet-waios-h32" class="anchor-alias" aria-hidden="true"></div>

## 3. Le banc d'épreuve de binaires compilés sur onze architectures (`waiOS-H32`)

<div id="31-cross-endian-lsbmsb-cross-word-width-3264-bit-and-multi-isa-verification-h1--h2" class="anchor-alias" aria-hidden="true"></div>

### 3.1 Vérification inter-boutiste (`LSB`/`MSB`), inter-largeur de mot (`32`/`64` bits) et multi-`ISA` (`H1` et `H2`)

Afin de tester `H1` et `H2` sans contournements `#cfg` dans le code source ni tolérances propres à chaque cible, l'unique charge de travail `#![no_std]` `#![forbid(unsafe_code)]` `h32_alt_isa_revolution_gauntlet.rs` a été compilée en binaires natifs `Mach-O` et `ELF32`/`ELF64` statiques `Linux` vers **onze cibles d'architectures distinctes** (`3` hôtes physiques de silicium en laboratoire + `8` cibles d'`ISA` étrangères) et exécutée de bout en bout (`Measured`, scellée dans `results/h32_alt_isa_revolution_proof.json`) :

![Figure de matrice sur onze architectures montrant le format binaire compilé, la famille d'ISA, la largeur de mot 32 bits contre 64 bits, l'ordre d'octets petit-boutiste LSB contre gros-boutiste MSB, le profil vectoriel et de manipulation de bits incluant 632 instructions natives RISC-V RVA23 RVV 1.0 + Zbb, l'audit séquentiel de cosinus f32 (isolant le bogue TCG s390x de QEMU 5.1.0 face aux 10/10 exacts à 0.999940) et l'empreinte de Merkle 256 bits BLAKE3 + SHA-256 identique au bit près sur 11/11 840d67d0abe05af8ed3e958e70508de0a59c858a6b2f2bfe8c32e2652d18956d, avec séparation explicite entre measured_j/reported_j physiques et cibles étrangères unmetered.](/figures/isa-agnostic-computing/eleven-isa-endian-matrix.svg)

*Figure 1. Matrice d'invariance des binaires compilés `Mach-O` / `ELF` sur onze architectures (`waiOS-H32`). Chaque cible `32` bits, `64` bits, petit-boutiste (`LSB`) et gros-boutiste (`MSB`) scelle l'empreinte de Merkle `256` bits `BLAKE3` + `SHA-256` identique `840d67d0...52d18956d` (`0` bit de dérive en sortie). Les cibles étrangères `QEMU` portent l'étiquette de conformité `unmetered`, strictement séparée de la télémétrie matérielle des hôtes physiques. Une [copie PNG](/figures/isa-agnostic-computing/eleven-isa-endian-matrix.png) est fournie.*

| Cible n° et format binaire | Famille d'`ISA` | Mot / boutisme | Profil vectoriel et manipulation de bits | Portée télémétrique | Audit cosinus `f32` | `Q24` + `E8` + `BinaryHV` + Merkle `BLAKE3` |
|---|---|---|---|---|---|---|
| **1 · `Apple M3 Ultra`** (`Mach-O 64b arm64`) | Arm `AArch64` | `64b` · `LSB` | `aarch64_neon_asimd` | Physique (`reported_j` `XNU AMU`) | `0.9999399566476458` | **`840d67d0...52d18956d`** |
| **2 · `AMD Zen 5`** (`ELF 64b LSB x86-64`) | `x86_64` | `64b` · `LSB` | `x86_64_avx2_sse42` (hôte `AVX-512`) | Physique (`reported_j` `Linux RAPL`) | `0.9999399566476458` | **`840d67d0...52d18956d`** |
| **3 · `NVIDIA Jetson Thor`** (`ELF 64b LSB aarch64`) | Arm `AArch64` | `64b` · `LSB` | `aarch64_neon_asimd` | Physique (**`measured_j`** `TI INA238`) | `0.9999399566476458` | **`840d67d0...52d18956d`** |
| **4 · `RISC-V 64`** (`ELF 64b LSB UCB RISC-V`) | **`RISC-V` (`RV64`)** | `64b` · `LSB` | `RV64GC` + **`632` op. `RVA23` `RVV 1.0`+`Zbb`** | Conformité (`unmetered`) | `0.9999399566476458` | **`840d67d0...52d18956d`** |
| **5 · `LoongArch64`** (`ELF 64b LSB LoongArch`) | **`LoongArch` (`LA64`)** | `64b` · `LSB` | `loongarch64_lsx128` (`SIMD` `LSX` `128b`) | Conformité (`unmetered`) | `0.9999399566476458` | **`840d67d0...52d18956d`** |
| **6 · `OpenPOWER LE`** (`ELF 64b LSB PowerPC64`) | **`OpenPOWER` (`v3.1`)** | `64b` · `LSB` | `openpower_ppc64le_vsx` | Conformité (`unmetered`) | `0.9999399566476458` | **`840d67d0...52d18956d`** |
| **7 · `OpenPOWER BE`** (`ELF 64b MSB PowerPC64`) | **`OpenPOWER` (`v3.1`)** | `64b` · **`MSB`** | `openpower_ppc64_be_vsx` | Conformité (`unmetered`) | `0.9999399566476458` | **`840d67d0...52d18956d`** |
| **8 · `IBM Z s390x BE`** (`ELF 64b MSB IBM S/390`) | **`IBM Z` (`z/Arch`)** | `64b` · **`MSB`** | `s390x_zvector_be` | Conformité (`unmetered`) | `0.00000376` *(bogue `TCG` `QEMU 5.1`)* | **`840d67d0...52d18956d`** *(exact !)* |
| **9 · `OpenSPARC V9 BE`** (`ELF 64b MSB SPARC V9`) | **`OpenSPARC` / `LEON`** | `64b` · **`MSB`** | `sparc64_v9_vis_be` | Conformité (`unmetered`) | `0.9999399566476458` | **`840d67d0...52d18956d`** |
| **10 · `x86 i686 32-Bit`** (`ELF 32b LSB 80386`) | `x86` (`32` bits) | **`32b`** · `LSB` | `i686_sse2_32b` | Conformité (`unmetered`) | `0.9999399566476458` | **`840d67d0...52d18956d`** |
| **11 · `Arm ARMv7 32-Bit`** (`ELF 32b LSB EABI5`) | `ARMv7` (`32` bits) | **`32b`** · `LSB` | `armv7_vfp_32b` | Conformité (`unmetered`) | `0.9999399566476458` | **`840d67d0...52d18956d`** |

<div id="32-three-empirical-findings-from-the-eleven-target-gauntlet" class="anchor-alias" aria-hidden="true"></div>

### 3.2 Trois enseignements empiriques issus du banc d'épreuve à onze cibles

1. **Discipline canonique de boutisme sur le fil à travers trois cibles gros-boutistes (`MSB`) et deux cibles `32` bits.** Chaque produit scalaire entier `Q24` `Block64-QAT` (`cos_ppm = 999,911`), décodage sur réseau de Gosset $E_8$ en dimension `8`, sérialisation de poids `JSYN-v1`, rappel associatif `BinaryHV` sur `10,000` bits, signature `Ed25519` et racine `MerkleTree` `SHA-256` a convergé vers `840d67d0abe05af8ed3e958e70508de0a59c858a6b2f2bfe8c32e2652d18956d` (`11 / 11` exacts). Formellement, notons $\operatorname{enc}_{\text{LE}}: \mathbb{Z}/2^{64}\mathbb{Z} \to \{0, \dots, 255\}^8$ la projection canonique d'octets petit-boutiste (`u64::to_le_bytes`) et $\operatorname{dec}_{\text{LE}}$ (`u64::from_le_bytes`) son inverse à gauche exact tant sur les chemins de lecture/écriture `LSB` (transfert identité) que `MSB` (unique instruction matérielle `bswap` / `rev`) :

$$
\forall \text{ISA} \in \{1, \dots, 11\},\; \forall w \in \mathbb{Z}/2^{64}\mathbb{Z}, \qquad \operatorname{dec}_{\text{LE}}^{\text{ISA}}\!\bigl(\operatorname{enc}_{\text{LE}}^{\text{ISA}}(w)\bigr) = w
$$

2. **Pouvoir d'isolation de fautes des anneaux d'entiers exacts (détection du bogue `s390x` `QEMU 5.1.0`).** Sur `s390x` gros-boutiste sous `qemu-s390x 5.1.0`, un recouvrement de registres vectoriels du `TCG` a corrompu le test diagnostique de cosinus en `f32` (`3.76 × 10^-6` contre `0.9999399566476458` sur les `10` autres `ISA` ; analysé dans [`/papers/numeric-regime-reconciliation/`](/papers/numeric-regime-reconciliation/)), tandis que le pipeline purement entier `waiOS` + `JouleDB` exécuté à l'intérieur d'*exactement le même binaire `s390x`* s'est montré totalement immunisé et a émis l'empreinte exacte de flotte sur `256` bits `840d67d0...52d18956d`.
3. **Génération native de code vectoriel `RISC-V RVA23` (`RVV 1.0` + `Zbb`) sans `unsafe` (`632` instructions).** Le désassemblage de la compilation `#![no_std]` `#![forbid(unsafe_code)]` `riscv64gc-unknown-none-elf` produite avec `-C target-feature=+v,+zbb` (`crates/waios-jouledb/src/alt_isa.rs`) a confirmé **`632` instructions natives vectorielles `RVV 1.0` et de manipulation de bits `Zbb`** (`vsetivli zero, 8, e64, m4, ta, ma`, `vle64.v v8, (a0)`, `vxor.vv`, `cpop`) émises automatiquement à partir de Rust portable sûr sans le moindre bloc d'assembleur en ligne.

<div id="33-assembly-level-lowering-across-rv64-rva23-loongarch64-lsx-and-big-endian-msb-targets" class="anchor-alias" aria-hidden="true"></div>

### 3.3 Abaissement au niveau assembleur sur `RV64 RVA23`, `LoongArch64 LSX` et les cibles gros-boutistes `MSB`

Pour comprendre pourquoi du Rust `#![forbid(unsafe_code)]` atteint un taux élevé d'utilisation vectorielle sur les `ISA` ouvertes et souveraines émergentes sans primitives intrinsèques propres à chaque architecture, examinons les trois noyaux internes critiques de `h32_alt_isa_revolution_gauntlet.rs` :

1. **Rappel associatif de Hamming `BinaryHV` sur `10,000` bits (`[u64; 157]` `XOR + POPCNT`) :**
   Écrit en Rust portable sous la forme d'un repli d'itérateurs zippés sur des blocs fixes `[u64; 157]` (`a.iter().zip(b.iter()).map(|(&x, &y)| (x ^ y).count_ones()).sum::<u32>()`), ce noyau permet à `LLVM` de reconnaître à la fois les bornes de tranches sans recouvrement et la sémantique matérielle de comptage de bits :
   - Sur **`RISC-V RVA23` (`+v,+zbb`)**, `rustc` configure des groupes vectoriels `RVV 1.0` de `64` bits (`vsetivli zero, 8, e64, m4, ta, ma`), lit en flux continu les mots `u64` contigus via `vle64.v`, calcule les différences bit à bit via `vxor.vv` et invoque `cpop` natif `Zbb` ainsi que des réductions vectorielles de comptage de bits, représentant une part majeure des **`632` instructions `RVV 1.0` + `Zbb` émises**.
   - Sur **`LoongArch64` (`loongarch64-unknown-linux-gnu`)**, `LLVM` abaisse cette même boucle en chargements vectoriels `LSX` sur `128` bits (`vld`), `vxor.v` et `vpcnt.d` (comptage de bits par voie de `64` bits) sans un seul attribut `#cfg` `loongarch64`.
   - Sur **`IBM Z s390x` et `OpenPOWER BE` gros-boutistes**, l'appel canonique `u64::from_le_bytes` se compile en une unique instruction matérielle de chargement avec inversion d'octets (`lrvg` sur `s390x`, `ldbrx` sur `PowerISA`), après quoi `XOR` et `POPCNT` au niveau des registres (`popcnt` / `cntpopd`) sont algébriquement invariants par permutation de bits !

2. **Accumulation canonique `Q24` `Block64-QAT` (anneau exact `i64` / `i128`) :**
   Contrairement aux réductions horizontales `SIMD` en virgule flottante (arbres `vfadd` dont l'arrondi varie entre `LSX` `128b`, `LASX` `256b`, `AVX-512` `512b` et `RVV` à longueur `VLEN` variable), l'addition entière `Q24` dans $\mathbb{Z}/2^{64}\mathbb{Z}$ et $\mathbb{Z}/2^{128}\mathbb{Z}$ est **strictement associative et commutative** :

$$
\forall x_1, \dots, x_K \in \mathbb{Z}, \quad \left|\sum_{k=1}^{K} x_k\right| < 2^{63} \implies \operatorname{Reduce}_{\text{RVV}(VLEN=128)}(x) = \operatorname{Reduce}_{\text{RVV}(VLEN=1024)}(x) = \operatorname{Reduce}_{\text{s390x-BE}}(x)
$$

   Les architectures indépendantes de la longueur vectorielle (`VLA`) telles que `RISC-V RVV 1.0` (`VLEN = 128..1024`) et `Arm SVE2` (`128..2048`) peuvent par conséquent modifier dynamiquement la largeur matérielle des registres vectoriels d'une génération de puces à l'autre sans altérer un seul bit de sortie !

3. **Décodage sur réseau de Gosset `E8` ($D_8^+ = D_8 \cup (D_8 + \frac{1}{2}\mathbf{1})$) :**
   Le décodage d'un mot de code sur réseau $E_8$ en dimension `8` n'utilise que des contrôles de parité sur `8` octets (parité de somme `XOR`) et des décalages demi-entiers exacts (grille doublée `i32`), s'exécutant de façon identique sur les paires de deux registres `32` bits `ARMv7`/`i686` et sur les registres larges `64` bits `RV64`/`LA64`/`OpenPOWER` (`cos_ppm = 999,911` sur la totalité des `11 / 11` cibles).

<div id="34-canonical-wire-framing-primitives-and-disassembled-rva23-vector-loop" class="anchor-alias" aria-hidden="true"></div>

### 3.4 Primitives canoniques de cadrage sur le fil et boucle vectorielle `RVA23` désassemblée

Chaque bogue inter-`ISA` que nous avons rencontré ou audité dans des moteurs tensoriels externes en `C++` remontait à des transtypages mémoire implicites au boutisme de l'hôte ou à la sérialisation d'entiers de la taille d'un pointeur. Dans `crates/waios-jouledb/src/alt_isa.rs`, trois règles `#![no_std]` `#![forbid(unsafe_code)]` rendent l'ordre d'octets de l'hôte et la largeur de `usize` invisibles aux couches supérieures :

```rust
#![no_std]
#![forbid(unsafe_code)]

/// Canonical little-endian u64 word loader: compiles to 1 load on LSB,
/// and 1 hardware byte-reverse load (`lrvg` on s390x, `ldbrx` on PowerISA) on MSB.
#[inline(always)]
pub fn read_u64_le_exact(buf: &[u8], offset: usize) -> Option<u64> {
    let slice = buf.get(offset..offset.checked_add(8)?)?;
    let bytes: [u8; 8] = [
        slice[0], slice[1], slice[2], slice[3],
        slice[4], slice[5], slice[6], slice[7],
    ];
    Some(u64::from_le_bytes(bytes))
}

/// 10,000-bit BinaryHV Hamming distance: autovectorizes to RVV 1.0 + Zbb (`cpop`),
/// LoongArch64 LSX (`vpcnt.d`), AVX-512 (`vpopcntq`), and NEON (`cnt`) with 0 unsafe.
pub fn binary_hv_hamming_10k(a: &[u64; 157], b: &[u64; 157]) -> u32 {
    let mut dist: u32 = 0;
    let mut i: usize = 0;
    while i < 157 {
        dist += (a[i] ^ b[i]).count_ones();
        i += 1;
    }
    dist
}
```

L'inspection par `llvm-objdump -d --mattr=+v,+zbb` de l'artefact compilé `riscv64gc-unknown-none-elf` montre `LLVM` transformant directement ces boucles Rust sûres en instructions de groupes vectoriels `RVA23` ordonnancées par le matériel :

```text
  # Disassembly excerpt from waios-jouledb (riscv64gc +v,+zbb, 632 vector/bitmanip ops total)
vsetivli  zero, 8, e64, m4, ta, ma   # Configure 4-register group of 64-bit elements
vle64.v   v8, (a0)                   # Unit-stride vector load of BinaryHV / Block64 words
vle64.v   v12, (a1)                  # Unit-stride vector load of query hypervector words
vxor.vv   v8, v8, v12                # Parallel 512-bit / VLEN-agnostic bitwise XOR
cpop      a4, a3                     # Zbb hardware scalar/tail population count
```

<div id="35-subsystem-by-subsystem-breakdown-of-the-sealed-840d67d052d18956d-digest" class="anchor-alias" aria-hidden="true"></div>

### 3.5 Décomposition sous-système par sous-système de l'empreinte scellée `840d67d0...52d18956d`

Plutôt que de vérifier une simple somme de contrôle scalaire triviale, la racine de Merkle `256` bits `BLAKE3` + `SHA-256` `840d67d0abe05af8ed3e958e70508de0a59c858a6b2f2bfe8c32e2652d18956d` enchaîne séquentiellement six étapes numériques, géométriques, de base de données et cryptographiques distinctes de sorte qu'**un écart d'`1` seul bit à n'importe quelle étape se propage en cascade jusqu'au sceau final** :

| Étape du banc d'épreuve | Opération mathématique / de structure de données | Aléas de largeur de mot et d'ordre d'octets mis à l'épreuve sur `11` cibles | Résultat observé inter-cibles |
|---|---|---|---|
| **Étape 1 · `Block64-QAT` `Q24`** | Projection `256 × 1024` par table sous-bit en `40.24` signé (`i64`/`i128`) | Extension de signe entre registres `32b` (`i686`, `ARMv7`) et `64b` ; décalages de gain `u8` | `cos_ppm = 999,911` (`11 / 11` exacts au bit près) |
| **Étape 2 · Réseau de Gosset `E8`** | Décodage de livre de codes `8D` par contrôle de parité de coset $D_8^+$ (`XOR` + décalage demi-entier) | Arrondi de décalage signé à droite et indexation des voies d'octets `MSB` contre `LSB` | `0` bit de divergence (`11 / 11` exacts au bit près) |
| **Étape 3 · Conteneur `JSYN-v1`** | Encodage de conteneur binaire de poids, vérification `CRC`/empreinte d'en-tête et réanalyse sans copie | Champs de longueur `usize` (`32b` contre `64b`) normalisés via `u64::to_le_bytes` | Octets sur le fil identiques (`11 / 11` exacts au bit près) |
| **Étape 4 · `BinaryHV` `10,000`-D** | Agrégation associative `[u64; 157]`, permutation par décalage cyclique et top-$k$ de Hamming | Rotation de bits inter-mots et invariance de `POPCNT` sur registres `MSB` | Rangs et distances identiques (`11 / 11`) |
| **Étape 5 · Signature `Ed25519`** | Multiplication scalaire-point déterministe Curve25519 (`GF(2^255 - 19)`) (membres `5`×`51`b / `10`×`26`b) | Propagation de retenue entre membres `32b × 32b -> 64b` contre `64b × 64b -> 128b` | Signature de `64 B` identique (`11 / 11`) |
| **Étape 6 · Merkle `SHA-256` + `BLAKE3`** | Repli `MerkleTree` multi-feuilles `JouleDB` + compression de blocs `BLAKE3` sur `256` bits | Mots `u32` `SHA-256` gros-boutistes contre mots `u32` `BLAKE3` petit-boutistes dans un même binaire ! | **`840d67d0...52d18956d` (`11 / 11`)** |

Remarquons la mise à l'épreuve croisée délibérée du boutisme à l'Étape 6 : `SHA-256` est nativement un algorithme sur mots `32` bits *gros-boutistes* (`FIPS 180-4`), tandis que `BLAKE3` est nativement un algorithme sur mots `32` bits *petit-boutistes*. L'exécution conjointe des deux au sein d'un même binaire sur `8` architectures petit-boutistes et `3` architectures gros-boutistes (`OpenPOWER BE`, `s390x BE`, `OpenSPARC V9 BE`) confirme la correction symétrique du boutisme dans les deux sens.

---

<div id="4-the-universal-computing-hourglass--uniting-constellation-and-hardware-constellation" class="anchor-alias" aria-hidden="true"></div>

## 4. Le sablier informatique universel : unir `/constellation/` et `/hardware-constellation/`

![Diagramme du sablier informatique universel. Cône supérieur : 12 117 langages humains de programmation catalogués et 270 frontaux vérifiés par grammaire (COBOL, Fortran, C, C++, Rust, Python, TypeScript, Lean, Verilog) dans /constellation/ s'élevant vers 131 constructions universelles. Taille étroite déterministe : Forme canonique de machine à états RCE P = (S, E, delta, D, lambda) + anneaux algébriques exacts R0 à R8 de waiOS + étendues sans copie WAIOS-SLS-ZC1 (H_proc = 0, reçus BLAKE3 + COSE_Sign1). Cône inférieur : 11 cibles CPU vérifiées d'ISA, de boutisme et de largeur de mot (x86_64, AArch64, RV64 RVA23, LoongArch64, OpenPOWER LE/BE, s390x BE, SPARC V9 BE, i686, ARMv7) et 14 familles mondiales d'accélérateurs (TPU, LPU/WSE-3/Tensix, GPU, NPU, FPGA, DPU, UPMEM PIM, QPU, photonique, neuromorphique, thermodynamique, ZKP/TEE, wetware, MCU sur métal nu) dans /hardware-constellation/.](/figures/isa-agnostic-computing/fourteen-fabric-hourglass.svg)

*Figure 2. Le sablier informatique universel (complexité `O(L + F)` face au portage deux à deux en `O(L × F)`) : `270` grammaires de surface vérifiées parmi `12,117` langages catalogués ([`/constellation/`](/constellation/)) convergent vers des `Formes` déterministes canoniques et les anneaux `R0` à `R8` au col du sablier, puis se projettent de manière identique au bit près sur `11` cibles `ISA` `CPU` et `14` familles mondiales de tissus de calcul ([`/hardware-constellation/`](/hardware-constellation/)). Une [copie PNG](/figures/isa-agnostic-computing/fourteen-fabric-hourglass.png) est fournie.*

<div id="41-collapsing-the-olf-porting-matrix-to-olf-h3" class="anchor-alias" aria-hidden="true"></div>

### 4.1 Réduire la matrice de portage de $O(L \times F)$ à $O(L + F)$ (`H3`)

Dans les écosystèmes logiciels classiques, prendre en charge $L$ langages de programmation sur $F$ architectures matérielles et accélérateurs exige $O(L \times F)$ dorsaux de compilation, liaisons d'exécution et suites de validation numérique, ce qui explique pourquoi les langages historiques d'entreprise (`COBOL`, `Fortran`, `Ada`) restent cantonnés à des grands systèmes vieillissants tandis que le nouveau silicium (`RISC-V RVA23`, `Tensix`, `UPMEM` `PIM`, `LoongArch64`) attend des années avant d'atteindre la parité sur les cadres logiciels d'IA.

L'union de [The Language Constellation](/constellation/) [9] et de [The Hardware Constellation](/hardware-constellation/) établit un col de sablier net :

$$
\underbrace{L = 270 \text{ Measured Grammars}}_{\text{Surface Projections (`12,117` catalogued)}} \;\xrightarrow{\;\text{Lift}\;}\; \underbrace{P = (S, E, \delta, D, \lambda) \;\otimes\; \text{Rings } R_0\text{..}R_8}_{\text{Deterministic Waist (`131` constructs, } H_{\text{proc}} = 0\text{)}} \;\xrightarrow{\;\text{Lower}\;}\; \underbrace{11 \text{ CPU ISAs} \;\cup\; 14 \text{ Fabric Families}}_{\text{Physical Execution (`840d67d0...` exact)}}
$$

| Couche du sablier | Portée et échelle vérifiées | Propriété de déterminisme et de souveraineté |
|---|---|---|
| **Cône supérieur · Langages de surface** ([`/constellation/`](/constellation/) et [`/papers/universal-coding-basis/`](/papers/universal-coding-basis/)) | `12,117` langages catalogués (`855 / 855` de clôture Linguist active) ; **`270` frontaux mesurés par grammaire** à `100.0%` de couverture des nœuds nommés (`Rust`, `Python`, `C`, `COBOL`, `Fortran`, `Verilog`, `Lean`) + `48` langages décloisonnés | Élimine `1.75×-4.15×` de sucre syntaxique de surface vers `131` constructions universelles et `64` générateurs orthogonaux de base `N64` (`24 / 24` sur le jeu polyglotte réservé Rosetta Code à `0` faux positif [9]) |
| **Col étroit · `Forme` canonique et anneaux** | `Forme` de machine à états `RCE` / `ucb-form v0.9.0` $P = (S, E, \delta, D, \lambda)$ + anneaux `waiOS` `R0` à `R8` + étendues de capacités `WAIOS-SLS-ZC1` | `5,393` théorèmes `RCE` + **`148` `waiOS` (`107` Quad-Stack + `10` Liquid Silicon)** + **`226` `lut-adapt` (`1,592` déclarations sur six noyaux)** en `Lean 4.36.0` ; `#![no_std]` `#![forbid(unsafe_code)]` ; `0` dépendance fournisseur `BLAS`/`CUDA` |
| **Cône inférieur · `ISA` ouvertes, `7` substrats Liquid et tissus mondiaux** ([`/hardware-constellation/`](/hardware-constellation/) et [`/papers/liquid-silicon/`](/papers/liquid-silicon/)) | **`11` cibles `CPU` compilées d'`ISA`, de boutisme et de largeur** (`840d67d0...`), **conformité entière `lut-adapt v4.0` sur `36` tissus**, **`7` substrats Liquid Silicon exacts au bit près** (`4` fournisseurs GPU/CPU + `seL4` + `WASM` + `RTL` `Verilog-2005`) et **`14` familles d'accélérateurs** | Exécution exacte au bit près dès le jour 0 (`H_proc = 0` sur `R0` à `R6` et `R8` ; `H_res = 0` sur les échantillonneurs physiques `R7`) avec télémétrie stricte `measured_j ⊥ reported_j ⊥ unmetered` |

<div id="42-practical-hardware-diversity--sovereign-supply-chains-aerospace-and-edge-longevity" class="anchor-alias" aria-hidden="true"></div>

### 4.2 Diversité matérielle pratique : chaînes d'approvisionnement souveraines, aérospatiale et longévité en périphérie

Découpler la correction et les performances logicielles de `x86_64`, `Arm` et `CUDA` débloque immédiatement trois capacités d'ingénierie :

1. **Résilience multi-fournisseurs des chaînes d'approvisionnement.** Si l'allocation de tranches de silicium, des licences d'exportation ou la tarification d'un fournisseur perturbent une famille de `CPU` ou de `GPU`, des étendues `WAIOS-SLS-ZC1` et des crates `#![no_std]` identiques se recompilent en quelques secondes vers `RISC-V RVA23`, `LoongArch64`, `OpenPOWER` ou des cœurs logiciels `FPGA` sans revalider les sorties des modèles ni réécrire les index de base de données (invariant `BLAKE3` `840d67d0...`).
2. **Vote inter-`ISA` hétérogène tolérant aux fautes byzantines.** L'avionique critique pour la sûreté (`LEON4` `SPARC V9 BE`), l'automobile (`ARMv8`/`RISC-V`) et le règlement financier (`s390x` `BE` + `x86_64` `LE`) peuvent exécuter simultanément des charges identiques sur *des conceptions de silicium, fonderies, largeurs de mot et boutismes entièrement indépendants*, en recourant à la comparaison `BLAKE3` à `0` bit pour intercepter les chevaux de Troie matériels, les erreurs de compilation ou les bogues d'émulateurs (exactement comme démontré sur `qemu-s390x 5.1.0`).
3. **Archivage trentenaire des binaires et de l'état.** Parce que `WAIOS-SLS-ZC1` et `JSYN-v1` spécifient des dispositions sur le fil petit-boutistes exactes, indépendantes de la taille des pointeurs hôtes ou de la version de `libm`, les opérateurs archivés aujourd'hui se rejoueront à l'identique sur de futurs processeurs `64` bits, `128` bits ou spatiaux des décennies plus tard.

<div id="43-dual-lowering-paths--portable-llvm-autovectorization-and-zero-llvm-sovereign-emission" class="anchor-alias" aria-hidden="true"></div>

### 4.3 Double voie d'abaissement : autovectorisation `LLVM` portable et émission souveraine sans `LLVM`

Au sein du sablier informatique universel, l'abaissement depuis le col déterministe vers les `ISA` cibles prend en charge deux modes de compilation complémentaires selon le modèle de menace et la nouveauté du matériel :

```text
Canonical Form P = (S, E, δ, D, λ) ⊗ Exact Rings R0..R8
  ├── Path A (Throughput & Broad Tier-2 Reach):
  │     #![no_std] #![forbid(unsafe_code)] Rust ──► rustc / LLVM
  │     ──► 11 CPU ISAs (incl. 632 RVA23 RVV+Zbb ops, LoongArch LSX, s390x BE, SPARC V9 BE)
  │     ──► 4-Vendor WGSL / SPIR-V 1.6 GPUs + Hexagon HVX + Vela Ethos-U55
  │
  └── Path B (Zero-Compiler-Trust Sovereign Emission):
        openIE-dev/rce Direct Machine-Code Backend (0 LLVM LoC)
        ──► Native x86_64, AArch64, Static Linux RV64IM ELF64 (20/20 byte-exact), and wasm32
        ──► MLIR / CIRCT + openXC7 (Yosys + nextpnr-xilinx) License-Free FPGA Gateware
```

Exécuter différentiellement la Voie A et la Voie B face au même oracle `BLAKE3` sur `256` bits assure une vérifiabilité mutuelle des compilateurs : la Voie A débloque immédiatement les extensions vectorielles et matricielles sur `11` cibles `CPU` et `14` familles d'accélérateurs, tandis que la Voie B (`0` ligne de code `LLVM` dans la chaîne de compilation de confiance) vérifie qu'aucune passe dorsale amont de `LLVM` n'altère silencieusement la sémantique du programme lors de déploiements critiques sur `x86_64`, `AArch64`, `RV64IM`, `wasm32` ou `FPGA` `LUT6`.

<div id="44-extending-cross-isa-invariance-to-seven-bit-exact-substrates-verilog-2005-pe-and-disaggregated-qwen3-8b-kv-teleportation" class="anchor-alias" aria-hidden="true"></div>

### 4.4 Extension de l'invariance inter-`ISA` à sept substrats exacts au bit près (`PE` `Verilog-2005`) et téléportation désagrégée du cache `KV` de `Qwen3-8B`

Dans la Phase 6 de l'étude associée [Liquid Silicon](/papers/liquid-silicon/) (`waios-liquid`), l'invariance inter-architectures s'étend au-delà des `CPU` à lecture d'instructions, des nuanceurs `GPU`, des domaines de protection `seL4 Microkit 2.1.0` sur métal nu et de `wasm32-wasip1` (`c8a89b2d3cca8f9a...`) jusqu'à un **septième substrat exact au bit près (la logique `CMOS` synthétisée au niveau des portes)** ainsi qu'à la désagrégation de grands modèles de langue en direct entre fournisseurs (`Measured`) :

1. **7e substrat (`Verilog-2005` `liquid_silicon_pe`) :** l'abaissement de matrices ternaires solidifiées et de rotations papillon de Givens pythagoriciennes exactes à `4` étages directement en un élément de traitement pipeliné `Verilog-2005` de `15,833 B` sans multiplieur (`0` `DSP` / `0` `FP16`, latence de `5` cycles, intervalle d'amorçage `II = 1`, `BLAKE3` `RTL` `c7829ef8bbf164a8...`) atteint une **parité de voies exacte au bit et au cycle près sur `512 / 512`** sous `Icarus Verilog` (`32` vecteurs, `b46fa3c15ffebac5832d2f38...`) et se synthétise via `Yosys` en **`81,431` cellules `CMOS`, `2,011` bascules `DFF` et `84,622` bits de fils** (énergie retirée).
2. **Téléportation désagrégée inter-fournisseurs du cache `KV` `Qwen3-8B` Prefill $\to$ Decode :** l'exécution d'un pré-remplissage de `16` tokens sur `4` couches solidifiées `Qwen3-8B-Q4_K_M.gguf` sur **`Apple M3 Ultra` (`ARM64` `macOS`)**, la téléportation de `133,473 B` (cache `KV` entier `WLIQKV01` + étendues solidifiées) et le décodage distant de `8` tokens sur **`AMD Zen 5` (`x86_64` `Linux` : `169.2 µs/tok`, `5,910 tok/s`, `710.8 mJ` de `reported_j` `RAPL`)** ou **`Qualcomm QCM6490` (`ARM64` périphérie à `2.89 W` : `713.3 µs/tok`, `1,402 tok/s`, `22.4 mJ` de `measured_j` `qcom_pmic` = `31.74×` moins de joules au décodage)** produisent **l'empreinte `BLAKE3` sur `256` bits du cache `KV` et des tokens identique** `3e59fcdab5a466a837ed1237dfeda3c015789e79f8b67f2bf6b1c8e3e876641b`, démontrant que le pré-remplissage intensif en calcul et le décodage sobre en périphérie peuvent être répartis librement entre fondeurs `x86_64` et `ARM64` sans dérive du cache `KV` en virgule flottante.

---

<div id="5-comparison-against-cross-platform-compiler-stacks-and-global-replication-paths" class="anchor-alias" aria-hidden="true"></div>

## 5. Comparaison avec les piles de compilation multiplateformes et voies mondiales de réplication

<div id="51-five-axis-comparison-against-cuda-sycloneapi-openclvulkan-and-tvmiree" class="anchor-alias" aria-hidden="true"></div>

### 5.1 Comparaison selon cinq axes face à `CUDA`, `SYCL`/`oneAPI`, `OpenCL`/`Vulkan` et `TVM`/`IREE`

Les couches de portabilité existantes résolvent *l'exécution du code* sur plusieurs accélérateurs, mais laissent sans réponse le déterminisme au bit près inter-fournisseurs (`H_proc = 0`), la parité CPU gros-boutiste et `32` bits, ainsi que la sûreté sur métal nu `#![no_std]` (`Literature / Reported` et `Measured`) :

| Pile de portabilité | Portée des `CPU` et accélérateurs pris en charge | Identité de sortie au bit près inter-fournisseurs (`H_proc = 0`) | Prise en charge gros-boutiste (`MSB`) et `32` bits | `TCB` d'exécution et viabilité sur métal nu `#![no_std]` |
|---|---|---|---|---|
| **`CUDA` + `cuDNN` / `TensorRT`** | Mono-fournisseur (`GPU` `NVIDIA` uniquement) | Dérive entre générations de GPU (`Hopper` contre `Blackwell`) sous auto-réglage d'espace de travail | Aucune (hôte `64b` `LSB` `x86_64`/`ARM64` uniquement) | Environnement d'exécution `C++` fermé de plusieurs `GB` + pilote noyau propriétaire |
| **`SYCL` / Intel `oneAPI` / `HIP`** | Dorsaux `Intel`, `AMD` et partiellement `NVIDIA` | Les réductions flottantes varient selon la taille de sous-groupe ou de front d'onde (`32` contre `64`) | Centré sur hôtes `64b` `LSB` | Volumineux environnement hôte `LLVM`/`DPC++` `std` |
| **`OpenCL` / `Vulkan` brut (`FP16`/`FP32`)** | Large couverture `GPU`/`DSP` de bureau et mobile | Les `FMA` `FP16`/`FP32` non épinglés et opérations atomiques de groupe divergent de `1-10+ ULP` | Hypothèses courantes de tampons petit-boutistes | Exige un pilote hôte ; sûr uniquement lorsqu'il est restreint à du `WGSL`/`SPIR-V` entier exact (voie `waiOS` !) |
| **`Apache TVM` / `MLIR-IREE`** [10] | Compilateur tensoriel multi-dorsaux (`CPU`, `GPU`, `Vulkan`, `Metal`, `MCU` `microTVM`) | Optimise le débit (`autotvm`), tolérant un arrondi flottant dépendant de l'ordonnancement | Principalement `LSB` `32b`/`64b` ; `s390x`/`SPARC` gros-boutistes rarement contrôlés par porte `BLAKE3` | L'exécutif C d'`IREE` est compact (`~50 KB`), mais dépourvu de reçus de Merkle `11`-`ISA` à `0` bit et de joules `Cinder` |
| **Sablier `waiOS` + `JouleDB` + `RCE`** | **`11` `ISA` `CPU` (`32/64b`, `LSB/MSB`) + `14` familles de tissus (`GPU` `4` fournisseurs, `NPU`, `FPGA`, `PIM`, `QPU`)** | **Identité `BLAKE3` à `0` bit (`840d67d0...` sur `11/11` `CPU` ; `75c803d6...` sur `4/4` `GPU`)** | **`3 / 3` gros-boutistes (`s390x`, `POWER BE`, `SPARC V9`) + `2 / 2` `32b` exacts** | **`#![no_std]` `#![forbid(unsafe_code)]`** ; démarre à froid dans un `PD` `seL4` et sur `Cortex-M55` |

<div id="52-reproducible-physical-silicon-replication-pathways-beyond-local-lab-hosts" class="anchor-alias" aria-hidden="true"></div>

### 5.2 Voies reproductibles de réplication sur silicium physique au-delà des hôtes locaux de laboratoire

Afin de permettre aux chercheurs externes d'étendre nos `3` hôtes physiques de laboratoire (`Apple M3 Ultra`, `AMD Zen 5`, `NVIDIA Jetson Thor`, ainsi que `Qualcomm QCM6490` et `Alif DK-E7`) vers des cartes physiques non `x86` et non `Arm` sans barrière d'investissement matériel, le Tableau 5.2 recense des bancs d'essai distants et à matériel ouvert vérifiés correspondant aux cibles `ELF` étrangères du Tableau 3.1 :

| `ISA` alternative / famille de tissu | Banc d'essai accessible sur silicium physique (`2025-2026`) | Commande de vérification et sceau `BLAKE3` attendu |
|---|---|---|
| **`RISC-V 64` (`RV64GC` / `RVA23`)** | Serveur `RISC-V` nu Scaleway `EM-RV1` (`fr-par-2`), `DeepComputing` Framework `DC-ROMA III`, `SpacemiT K1/K3` | `cargo run --release --example h32_alt_isa_revolution_gauntlet` $\to$ `840d67d0...52d18956d` |
| **`OpenPOWER v3.1` (`ppc64le` / `ppc64`)** | VM communautaires gratuites `IBM POWER10` de l'Oregon State University Open Source Lab (`OSU OSL`) et `Raptor Talos II` | Exécution native `POWER10` `VSX`/`MMA` $\to$ `840d67d0...52d18956d` |
| **`IBM Z s390x` gros-boutiste (`MSB`)** | `IBM LinuxONE Community Cloud` (instances Linux `s390x` `z16` / `z17`) | Confirme le sceau entier `840d67d0...52d18956d` + `f32` natif `z16` à `0` `ULP` (`NUM-F1`) |
| **`LoongArch64` (`LA64` `LSX`/`LASX`)** | Cartes Mini-ITX commerciales `Loongson 3A6000` / `2K3000` (`Debian`/`Arch` `loongarch64`) | Exécution native `LSX` `128b` $\to$ `840d67d0...52d18956d` |
| **`Tensix` spatial et `UPMEM` `DRAM-PIM`** | Koyeb Serverless `Tenstorrent Wormhole n300s` (`TT-Metalium`) et serveurs `DDR4` à `2,560` DPU `UPMEM` Cloud | `Block64` dans `1.5 MB` de `SRAM` sur tuile et `BinaryHV` `XOR+POPCNT` au sein de la `DRAM` |
| **Cœurs logiciels `FPGA` ouverts (`VexRiscv` + `CFU`)** | `AMD Kria KV260` (`XCK26`) et `Artix-7` (chaîne d'outils sans licence `openXC7`) | `LUT6` matériel + `1,248 × DSP48E2` (`R0` + `R3` exacts au bit près) |

<div id="53-five-rule-engineering-checklist-for-endian--and-word-width-invariant-systems" class="anchor-alias" aria-hidden="true"></div>

### 5.3 Liste de contrôle d'ingénierie en cinq règles pour systèmes invariants au boutisme et à la largeur de mot

La distillation de la mise en œuvre sur onze architectures `waiOS-H32` en une discipline d'ingénierie réutilisable livre cinq règles concrètes qui éliminent les échecs de portage au jour 0 sur des `ISA` inédites :

1. **Interdire les transtypages bruts de pointeurs de structures (`#![forbid(unsafe_code)]` + `from_le_bytes` / `to_le_bytes` explicites).** Chaque en-tête persistant ou sur le fil (`WAIOS-SLS-ZC1`, `JSYN-v1`) décode des mots de largeur fixe via des tableaux canoniques d'octets petit-boutistes, compilés en un chargement sans surcoût sur les cibles `LSB` et en une unique instruction matérielle d'inversion d'octets sur les cibles `MSB` (`s390x`, `OpenPOWER BE`, `SPARC V9`).
2. **Ne jamais injecter directement `usize` ou `isize` dans des hachages cryptographiques ou des trames binaires.** Normaliser toutes les longueurs de tranches et tous les décalages en `u64` explicite (`(len as u64).to_le_bytes()`) afin que les cibles `32` bits (`i686`, `ARMv7`, `RV32IMAC`, `UPMEM`) et `64` bits émettent des empreintes de Merkle identiques.
3. **Maintenir les réductions internes associatives ou explicitement figées en arbre.** Employer des anneaux d'entiers exacts (`R0` à `R6`, `Q24`, Kulisch sur `4,352` bits) ou `Ring R8` vectorisé verticalement (arbres par paires `[f32; 8]`) afin que des largeurs matérielles variables de vecteurs (`LSX`/`NEON` `128b` contre `AVX-512` `512b` contre `RVV 1.0` `VLA`) ne permutent jamais l'ordre d'arrondi.
4. **Exprimer les boucles parallèles aux données sur des emprunts de tranches plutôt que via des primitives intrinsèques fournisseurs.** Des boucles sûres sur blocs de taille fixe (`&[u64; 157]`, `&[u8; 64]`) permettent à `LLVM` d'émettre automatiquement des instructions natives `RVV 1.0` + `Zbb` (`632` op.) et `LoongArch LSX` sans dette d'assembleur `#cfg`.
5. **Séparer strictement la conformité fonctionnelle `QEMU` (`unmetered`) de la télémétrie physique sur rail (`measured_j` / `reported_j`).** Ne jamais extrapoler des compteurs d'instructions émulées en affirmations synthétiques de consommation électrique.

---

<div id="6-falsification-criteria-and-open-engineering-boundaries" class="anchor-alias" aria-hidden="true"></div>

## 6. Critères de réfutation et frontières d'ingénierie ouvertes

Chaque affirmation inter-`ISA` de cette étude est associée à une condition explicite de réfutation (`ISA-F1` à `ISA-F5`) ainsi qu'à une distinction sans détour entre émulation fonctionnelle et mesure sur silicium physique :

| Identifiant | Affirmation mise à l'épreuve | Condition concrète de réfutation | Statut empirique actuel et frontière ouverte |
|---|---|---|---|
| **`ISA-F1`** · *Parité sur silicium physique étranger face à la conformité `QEMU`* | Les cartes physiques `RISC-V RVA23`, `LoongArch 3A6000`, `IBM POWER10`, `IBM Z z16` et `LEON4 SPARC V9` émettent exactement l'empreinte `840d67d0...52d18956d` observée sur les binaires ELF `QEMU` | L'exécution du binaire `ELF` compilé sur du silicium physique natif pour l'une quelconque des `8` cibles `ISA` non locales diverge d'`>= 1` bit par rapport à `840d67d0...` | `3` hôtes physiques (`M3 Ultra`, `Zen 5`, `Jetson Thor` + `QCM6490` et `Alif DK-E7` dans les études associées) vérifiés sur silicium réel ; les exécutions sur cartes physiques nues `Scaleway EM-RV1` (`RISC-V`), `OSU OpenPOWER` (`POWER10`), `IBM LinuxONE` (`s390x`) et `Loongson 3A6000` constituent la file active d'amorçage matériel |
| **`ISA-F2`** · *Honnêteté stricte de la conformité `unmetered`* | Les exécutions `QEMU` d'`ISA` étrangères ne déclarent jamais de chiffres en joules fabriqués ou extrapolés | Une entrée du grand livre attribue `measured_j` ou `reported_j` à une cible `QEMU` en mode utilisateur ou système au lieu de `unmetered` (`board_metered: false`) | Strictement appliqué dans `results/h32_alt_isa_revolution_proof.json` et le Tableau 3.1 : seuls les hôtes physiques équipés de capteurs `TI INA238`, `RAPL` ou `XNU AMU` émettent des valeurs d'énergie |
| **`ISA-F3`** · *Performance de l'autovectorisation face aux unités matricielles réglées à la main* | Le code Rust portable `#![forbid(unsafe_code)]` s'autovectorise proprement vers `RVV 1.0` (`632` op.) et `LSX` (`128b`), mais les tuiles matricielles par produit extérieur (`AMX`, `SME2`, `POWER10 MMA`) exigent un abaissement explicite en tuiles | Supposer que l'autovectorisation scalaire ou vectorielle de `LLVM` cible automatiquement des extensions de registres matriciels 2D (`Intel AMX` `TMUL`, `Arm SME2`, `POWER10 MMA`) sans primitives intrinsèques dorsales ou abaissement `MLIR` | Explicitement borné : `LLVM` autovectorise le `SIMD` 1D (`AVX-512`, `NEON`, `RVV 1.0`, `LSX`, `VSX`), tandis que les registres de tuiles matricielles 2D requièrent des émetteurs dorsaux `Ring R3` dédiés contrôlés par capacités |
| **`ISA-F4`** · *Plafond d'adressage des `MCU` `16` bits et sous-`32` bits* | Les anneaux centraux `#![no_std]` de `waiOS` se compilent sans modification jusqu'aux cibles `32` bits `ARMv7`, `i686`, `RV32IMAC` et `Cortex-M55` | Le déploiement d'étendues `Block64` complètes de `41,824 B` sur de minuscules `MSP430` `16` bits (`2-8 KB` de `FRAM`) dépasse l'espace d'adressage sans lecture en flux de micro-tuiles | Les cibles `32` bits et `64` bits passent sans modification ; les `MCU` `8`/`16` bits de moins de `16 KB` requièrent des micro-coffres `R0` `BenesLUT6` (`<= 4 KB`) |
| **`ISA-F5`** · *Surface de bogues des dorsaux `LLVM` sur cibles de niche* | La comparaison `BLAKE3` inter-`ISA` intercepte les erreurs de compilation dans les dorsaux `LLVM` moins éprouvés (`sparc64`, `powerpc64` `BE`, `loongarch64`) | Un bogue de sélection d'instructions `LLVM` sur un dorsal Tier-2/Tier-3 altère silencieusement le flot de contrôle sur des entrées non testées hors de la suite du banc d'épreuve | Atténué en associant l'exécution différentielle sur `11` cibles à la compilation souveraine sans `LLVM` (émetteur direct `4`-`ISA` `openIE-dev/rce` [11]) et à l'extraction fonctionnelle `Charon`/`Aeneas` vers `Lean 4` ([`/papers/rust-to-lean-six-kernel-extraction/`](/papers/rust-to-lean-six-kernel-extraction/)) |

---

<div id="references" class="anchor-alias" aria-hidden="true"></div>

## Références

<ol data-refs>
<li>RISC-V International, <i>RISC-V RVA23 Profile Specification (`RVA23U64` and `RVA23S64`, mandating `RVV 1.0` Vector and `Zbb`/`Zvbb` Bit-Manipulation Extensions)</i>, Ratified Standard, October 2024. https://riscv.org/specifications/ratified/</li>
<li>Y. Xu, Z. Yu, D. Tang, G. Chen, L. Chen, L. Gou, Y. Jin, Q. Li, X. Li, Z. Li, et al., "Towards developing high performance RISC-V processors using agile methodology (`XiangShan` / `Kunminghu`)," in <i>55th IEEE/ACM International Symposium on Microarchitecture (MICRO)</i>, pp. 1178-1199, 2022, and <i>Kunminghu-v3</i> open RTL releases, Beijing Institute of Open Source Chip, 2025-2026.</li>
<li>OpenPOWER Foundation and IBM Corporation, <i>Power ISA Version 3.1C (`VSX` and Matrix-Multiply Assist `MMA` Architecture)</i>, 2024-2025. https://openpowerfoundation.org/specifications/isa/</li>
<li>Loongson Technology Corporation, <i>LoongArch Reference Manual Volume 1: Basic Architecture (`LA64`, `LSX` 128-bit and `LASX` 256-bit Vector Extensions)</i>, and Rust `loongarch64-unknown-linux-gnu` Tier-2 platform documentation, 2023-2026.</li>
<li>Tenstorrent Inc., <i>TT-Metalium Low-Level Programming Model and Tensix Tile Architecture (`Wormhole` and `Blackhole`)</i>, open-source documentation, 2024-2026. https://github.com/tenstorrent/tt-metal</li>
<li>D. Abts, J. Ross, J. Sparling, M. Wong-VanHaren, M. Baker, T. Hawkins, A. Bell, J. Thompson, T. Kahsai, G. Kimmell, et al., "Think fast: A tensor streaming processor (`TSP` / `Groq LPU`) for accelerating deep learning workloads," in <i>47th ACM/IEEE Annual International Symposium on Computer Architecture (ISCA)</i>, pp. 145-158, 2020. doi:10.1109/ISCA45697.2020.00023</li>
<li>J. Gómez-Luna, I. El Hajj, I. Fernandez, C. Giannoula, G. F. Oliveira, and O. Mutlu, "Benchmarking a new paradigm: Experimental analysis and characterization of a real processing-in-memory system (`UPMEM DRAM-PIM`)," <i>IEEE Access</i> 10, pp. 52565-52608, 2022. doi:10.1109/ACCESS.2022.3174101</li>
<li>C. Papon, "VexRiscv and NaxRiscv: Open-source SpinalHDL RISC-V processors with Custom Function Unit (`CFU`) extensions," SpinalHDL open-source hardware repository, 2018-2026. https://github.com/SpinalHDL/VexRiscv</li>
<li>Open Interface Engineering, "The Language Constellation: 12,117 Catalogued Languages and 270 Measured Tree-Sitter Grammars Across 131 Universal Constructs," <code>openIE-dev/rce</code> commit <code>258cbb11</code>, 2026. <a href="/constellation/">/constellation/</a></li>
<li>T. Chen, T. Moreau, Z. Jiang, L. Zheng, E. Yan, H. Shen, M. Cowan, L. Wang, Y. Hu, L. Ceze, C. Guestrin, and A. Krishnamurthy, "TVM: An automated end-to-end optimizing compiler for deep learning," in <i>13th USENIX Symposium on Operating Systems Design and Implementation (OSDI)</i>, pp. 578-594, 2018; The IREE Authors, <i>MLIR-IREE Compiler and Runtime</i>, 2020-2026.</li>
<li>Open Interface Engineering, "Pipelines for Computer Automation of Software Development and Maintenance (Sovereign Zero-LLVM 4-ISA Backend)," 2026. <a href="/papers/software-automation-pipelines/">/papers/software-automation-pipelines/</a></li>
</ol>
