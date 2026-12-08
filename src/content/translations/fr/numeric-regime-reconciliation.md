---
title: "Là où échouent les dogmes anti-flottants et pro-flottants : discipline numérique à quatre régimes, exactitude des tuiles systoliques et grands livres énergétiques de Kulisch sur 4 352 bits"
deck: "Corriger notre propre diagnostic en virgule flottante sur émulateur de grand système, isoler les quatre sources liées au compilateur et aux réductions de la dérive inter-fournisseurs, mesurer le point de croisement physique de résidence en cache entre tables de correspondance sous-bit et unités matérielles en virgule flottante, et unifier neuf anneaux algébriques exacts avec les superaccumulateurs de Kulisch sur 4 352 bits."
lang: "fr"
source: "numeric-regime-reconciliation"
complete: true
---

<div id="where-anti-float-and-pro-float-dogmas-fail-a-four-regime-numeric-discipline-systolic-tile-exactness-and-kulisch-4352-bit-energy-ledgers" class="anchor-alias" aria-hidden="true"></div>

*Révision e1f71e37, 1er décembre 2026. Pont interactif : [/hardware-constellation/](/hardware-constellation/). Données et code : [research.openie.dev/data/](/data/) · [Calcul indépendant du jeu d'instructions](/papers/isa-agnostic-computing/).*

> **Corrigé le 8 décembre 2026.** Une valeur d'énergie que cet article donne pour `Apple M3 Ultra` est l'estimation, par le système d'exploitation, de l'énergie de l'unité centrale de traitement (CPU) d'un seul processus, et ne couvre rien d'autre. Les valeurs qui ne tiennent pas à ce titre sont marquées comme retirées.

<div id="abstract" class="anchor-alias" aria-hidden="true"></div>

## Résumé

L'ingénierie des systèmes et de l'apprentissage automatique se scinde fréquemment en deux dogmes numériques opposés. Le *dogme pro-flottants* érige les bibliothèques non épinglées en virgule flottante sur 16 et 32 bits en choix universels par défaut, même lorsque l'inférence monoflux limitée par la bande passante mémoire patine sur les transferts en mémoire vive dynamique (`DRAM`), ou lorsque des réductions parallèles non associatives divergent silencieusement d'un fournisseur à l'autre et corrompent des grands livres énergétiques multi-échelles. À l'inverse, le *dogme anti-flottants* extrapole de cette dérive de réduction inter-fournisseurs l'affirmation erronée selon laquelle l'arithmétique `binary32` (`f32`) et `binary64` (`f64`) de la norme 754 de l'Institute of Electrical and Electronics Engineers (`IEEE-754`) serait intrinsèquement non déterministe ou obsolète face aux entiers en virgule fixe et aux tables de correspondance ternaires en base 3.

Cet article réfute ces deux extrêmes à partir de la physique des portes sur silicium, de preuves formelles constructives et de mesures matérielles de puissance multi-plateformes. Nous commençons par une autocorrection sans détour : un effondrement apparent en `f32` (`3.76 × 10^-6`) observé sur `s390x` gros-boutiste lors de notre banc d'épreuve à onze cibles `waiOS-H32` ne provenait nullement d'`IEEE-754`, mais d'un défaut de recouvrement de registres vectoriels de `qemu-s390x 5.1.0` datant de 2020, alors que la totalité des `10 / 10` architectures physiques et émulées conformes ont produit l'exacte même valeur `f32` à 16 chiffres `0.9999399566476458` à `0` unité à la dernière position (`ULP`). Nous démontrons ensuite pourquoi la virgule fixe `Q24` (`i64`) employée seule échoue à travers `616` décades de dynamique (écrasant à zéro `256 / 256` petites mises à jour de moments du second ordre `AdamW` $g^2 \sim 10^{-15}$ et exigeant `4,096` portes binaires de multiplieur de Wallace contre `576` en `f32`), et nous cartographions le point de croisement matériel exact entre les noyaux à `0.461` bit par poids (`BPW`) `Block64` à table de correspondance sur 6 bits (`LUT6`, `15.1` kilooctets) et l'exécution épinglée `f32` à instruction unique et données multiples (`SIMD`) sur unité en virgule flottante (`FPU`, `1.05` mégaoctet) : sur `NVIDIA` (architecture `Blackwell`) `Jetson Thor` doté d'un cache de niveau 2 de `1` mégaoctet à `Batch = 1`, `LUT6` l'emporte de **`1.22×` en vitesse** et de **`1.18×` en `measured_j` sur shunt de rail Texas Instruments (`TI`) (`INA238`)**, tandis que dès que les poids tiennent en cache ou que `Batch = 64` amortit les accès mémoire, l'exécution `SIMD` `FPU` `[f32; 8]` vectorisée verticalement bat `LUT6` de **`1.66×-4.75×` en vitesse** et de **`1.64×-4.65×` en joules** avec `0` `ULP` de dérive inter-architectures (`BLAKE3 = 1407af321ff786af...`). Enfin, nous établissons en `Lean 4.36.0` sans axiome du choix la borne d'exactitude des tuiles systoliques ($K_{\text{tile}} \le 512 \implies 8{,}258{,}048 < 2^{24}$), les transformations `Dot2` à `106` bits dépourvues de multiplication-accumulation fusionnée (`FMA`), le superaccumulateur exact `binary64` de `4,352` bits (`[u64; 68]`) d'Ulf Kulisch prévenant les hallucinations de `-1.0 J` par annulation catastrophique, ainsi qu'un atlas algébrique à neuf anneaux (`R0` à `R8`) au-delà du ternaire en base 3.

**En termes simples**

1. Reprocher aux formats standards `float` et `double` le fait que différentes puces donnent des réponses légèrement différentes confond *les raccourcis du compilateur et l'ordre d'addition parallèle* avec le format numérique lui-même : lorsque l'ordre d'addition est figé, dix familles de processeurs entièrement différentes produisent exactement la même réponse `f32` à 16 chiffres bit pour bit (`0.9999399566476458`), et l'unique anomalie observée auparavant provenait d'un bogue d'ancien émulateur, que nous corrigeons ouvertement ici.
2. Ni les tables de correspondance sous-bit ni le matériel en virgule flottante ne gagnent partout : les tables compactes `LUT6` gagnent lorsque le cache local rapide d'une puce est trop étroit pour loger des poids `f32` à `Batch = 1` (`1.22×` plus rapide et `1.18×` moins d'énergie mesurée sur shunt de carte sur `Jetson Thor`), tandis que le matériel dédié en virgule flottante `f32` l'emporte de `1.66×` à `4.75×` dès que les poids tiennent en cache ou que `64` entrées sont traitées ensemble, tout en préservant de minuscules gradients d'entraînement en `10^-15` là où la virgule fixe `Q24` en écrase `100%` à zéro.
3. En bornant les tuiles des moteurs matriciels à `512` pas (`8,258,048 < 16,777,216`, maintenant chaque somme Tensor-Core en virgule flottante `32` bits (`FP32`) sur un entier exact), en vectorisant `f32` verticalement à travers les lots (`0` `ULP` de dérive), en totalisant les reçus d'énergie dans un registre exact de Kulisch de `4,352` bits (`544` octets, immunisé contre les erreurs d'annulation de `-1.0 J` de `10^-21 J` jusqu'à `10^+120 J`) et en associant neuf anneaux algébriques (`R0` à `R8`) aux unités natives du silicium, aucun matériel accélérateur n'est laissé éteint.

<div id="terms-and-evidence-labels" class="anchor-alias" aria-hidden="true"></div>

## Termes et étiquettes de preuve

<ul id="terms">
<li>IEEE, ALU, FPU, CPU, GPU, TPU, LPU, NPU, DPU, QPU, MCU, FPGA, CGRA, ASIC, PIM : Institute of Electrical and Electronics Engineers (`IEEE-754`), unité arithmétique et logique, unité en virgule flottante, unité centrale de traitement, processeur graphique, unité de traitement tensoriel, unité de traitement du langage, unité de traitement neuronal, unité de traitement de données, unité de traitement quantique, microcontrôleur, réseau de portes programmables in situ, réseau reconfigurable à gros grain, circuit intégré spécifique à une application et calcul en mémoire (processing-in-memory)</li>
<li>ULP, RNE, FMA, FTZ, DAZ, NaN, DFP, BFP, OCP, MXFP, MXINT4, MXINT8, FP32, FP16, FP8, BF16, INT8, INT4, Q24 : unité à la dernière position, arrondi au plus proche pair (round-to-nearest-even), multiplication-accumulation fusionnée, mise à zéro des sous-normaux en sortie (flush-to-zero), mise à zéro des dénormalisés en entrée (denormals-are-zero), non-nombre (not-a-number), virgule flottante décimale, virgule flottante par bloc, Open Compute Project, Microscaling Floating-Point, entiers à micro-échelle sur 4 et 8 bits, virgule flottante binaire sur 32, 16 et 8 bits, Brain Floating Point 16, entiers signés sur 8 et 4 bits et anneau signé en virgule fixe 40.24</li>
<li>ISA, SIMD, AVX, SSE, NEON, SVE, SME, AMX, RVV, LSX, VSX, HVX, WMMA, MXU, DSP, DSP48E2, TCG : architecture de jeu d'instructions, instruction unique et données multiples, Advanced Vector Extensions (`AVX2`, `AVX-512`), Streaming SIMD Extensions, Arm Advanced SIMD, Scalable Vector Extension, Scalable Matrix Extension, Advanced Matrix Extensions, extension vectorielle RISC-V, Loongson SIMD Extension, Vector Scalar Extension, Hexagon Vector Extensions, Wave Matrix Multiply-Accumulate, Matrix Multiply Unit (`TPU`), processeur de signal numérique, tranche Xilinx UltraScale+ $27 \times 18$ bits (`DSP48E2`) et Tiny Code Generator (`QEMU`)</li>
<li>SRAM, DRAM, HBM, LLC, SLC, WRAM, MRAM, PCIe, WDM, TFLN, MZI, MEA : mémoire vive statique, mémoire vive dynamique, High Bandwidth Memory (`HBM3e`), cache de dernier niveau, cache de niveau système, mémoire vive de travail (`UPMEM`), mémoire vive magnétorésistive, Peripheral Component Interconnect Express, multiplexage en longueur d'onde, niobate de lithium en couche mince, interféromètre de Mach-Zehnder et matrice multi-électrodes</li>
<li>GEMM, BLAS, FFT, FWHT, NTT, RNS, RRNS, VQ, MSE, PoT, APoT, CSD, LNS, PGA, TTFS, XNOR, QUBO, ZKP, FHE, TFHE, EBM, SSM, RoPE, PDE, CAD, FEA, SQL : multiplication générale de matrices, Basic Linear Algebra Subprograms, transformée de Fourier rapide, transformée de Walsh-Hadamard rapide, transformation théorico-numérique (Number-Theoretic Transform), système de numération résiduelle, système de numération résiduelle redondant, quantification vectorielle, erreur quadratique moyenne, puissance de deux, puissance de deux additive, chiffre signé canonique, système numérique logarithmique, algèbre géométrique projective, temps jusqu'à la première impulsion (time-to-first-spike), NON-OU exclusif, optimisation binaire quadratique sans contrainte, preuve à divulgation nulle de connaissance, chiffrement entièrement homomorphe, FHE sur tore, modèle à base d'énergie, modèle à espace d'états, plongement positionnel rotatif, équation aux dérivées partielles, conception assistée par ordinateur, analyse par éléments finis et Structured Query Language</li>
<li>LUT, LUT4, LUT6, QAT, BPW, MAC, TOPS, HV, R0, R1, R2, R3, R4, R5, R6, R7, R8 : table de correspondance (`SIMD-LUT4`, `JouleBit-LUT6`, `BenesLUT6`), entraînement tenant compte de la quantification (`Block64-QAT`), bits par poids, multiplication-accumulation, téra-opérations par seconde, hypervecteur (`BinaryHV`), et les neuf anneaux algébriques/physiques canoniques de `waiOS` (`R0` à `R8`)</li>
<li>WAIOS, JSYN, BLAKE3, SHA, XNU, AMU, RAPL, TI, INA238, DC, LE, BE, TF32, VPU, RDU, IMMA, BRAM, DPA, TCAM, DIMM, GPI2, CZ, LIF, TEE, CC, ZK, STARK, POPCNT, XOR, MMA, NUM : Hardware-Invariant Operating Substrate (`waiOS`), format Weight Synapse de `JouleDB` (`JSYN-v1`), hachage cryptographique 256 bits `BLAKE3`, Secure Hash Algorithm (`SHA-256`), noyau hybride de macOS (`XNU`), compteurs d'énergie Apple Activity Monitor Unit, compteurs d'énergie intégrés Running Average Power Limit, Texas Instruments (moniteur de courant/puissance `INA238`), courant continu, petit-boutiste (little-endian), gros-boutiste (big-endian), TensorFloat-32 (mantisse réduite sur `19` bits), unité de traitement vectoriel/vérifiable, Reconfigurable Dataflow Unit, Integer Matrix Multiply-Accumulate, RAM par blocs, Data-Path Accelerator, mémoire adressable par le contenu ternaire, module mémoire à double rangée, primitives de portes quantiques sur ions piégés à un et deux qubits (`GPI2`, `CZ`), intégration-et-tir à fuite (`CuBa-LIF`), environnement d'exécution de confiance, Confidential Computing, Scalable Transparent Argument of Knowledge à divulgation nulle de connaissance (`ZK-STARK`), comptage de bits à un, OU exclusif, Matrix-Multiply Assist et préfixe des réfutateurs de réconciliation numérique (`NUM-F1` à `NUM-F6`)</li>
<li>AMD, NVIDIA, AGX, AWS, IBM, SK, IQM, RV64, RVA23, SVE2, VLIW, SIMT, CDNA, CDNA3, RDNA, XDNA, HMX, ANE, WSE, MN, RNGD, VU47P, XC7, OCTEON, CN101, CL1, ANT : Advanced Micro Devices, calcul accéléré NVIDIA, famille de modules Jetson `AGX`, Amazon Web Services (`Trainium`, `Nitro`), International Business Machines (`IBM Z`, `IBM Heron`), `SK Hynix`, processeurs quantiques supraconducteurs `IQM`, RISC-V 64 bits (profil `RVA23`), Scalable Vector Extension 2, mot d'instruction très long, instruction unique et fils multiples, architectures de calcul et graphiques AMD (`CDNA`, `CDNA3`, `RDNA`, `XDNA`), Hexagon Matrix Extensions, Apple Neural Engine, Cerebras Wafer-Scale Engine (`WSE-3`), Preferred Networks `MN-Core 2`, FuriosaAI `RNGD`, Xilinx `Virtex VU47P` et `Artix-7` (`XC7`), Marvell `OCTEON 10`, Normal Computing `CN101`, Cortical Labs `CL1` et processeurs photoniques `Q.ANT`</li>
<li>KB, MB, GB, TB, DDR4, GDDR6, UMA, CMOS, CUDA, WGSL, SPIR, INT32, PTQ1, LUT16, GMAC, SNN, TDX, SEV, SNP, CORE, MATH : kilooctet, mégaoctet, gigaoctet, téraoctet, Double Data Rate 4 DRAM, Graphics Double Data Rate 6 (`GDDR6-AiM`), architecture mémoire unifiée, semi-conducteur métal-oxyde complémentaire, Compute Unified Device Architecture, WebGPU Shading Language, Standard Portable Intermediate Representation (`SPIR-V`), entier signé 32 bits, quantification post-entraînement 1 bit (`PTQ1_0`), table de correspondance à palette de 16 entrées, giga-multiplications-accumulations par seconde, réseau de neurones impulsionnels, Intel Trust Domain Extensions, AMD Secure Encrypted Virtualization-Secure Nested Paging (`SEV-SNP`) et la bibliothèque correctement arrondie `CORE-MATH`</li>
</ul>

Chaque chiffre quantitatif de cet article porte une étiquette explicite d'épistémologie de source, et chaque chiffre d'énergie appartient à l'une de quatre classes orthogonales de télémétrie (`measured_j ⊥ reported_j ⊥ est_j ⊥ unmetered`) qui ne sont jamais additionnées d'une classe à l'autre :

| Étiquette | Portée épistémique |
|---|---|
| **Projection** | Un scénario prospectif ou une borne analytique de passage à l'échelle conditionné par des hypothèses matérielles explicites |
| **Company-reported** | Une spécification silicium, capacité de puce ou valeur de débit déclarée par un fournisseur sans audit externe indépendant |
| **Filed** | Une publication vérifiée dans un dossier réglementaire ou légal public |
| **Literature / Reported** | Un résultat évalué par les pairs en analyse numérique, arithmétique des ordinateurs ou systèmes, rapporté par des auteurs externes |
| **Measured** | Une sortie numérique déterministe, un chronométrage en cycles/temps réel ou un relevé matériel de puissance issu d'artefacts reproductibles d'Open Interface Engineering (`crates/waios-rings`, `proofs/WaiosProofs/KulischExactFloat.lean` ; `Signed Provenance · Self-Checked`), en séparant strictement `measured_j` (shunt physique externe de rail CC `TI INA238` sur NVIDIA Jetson AGX Thor), `reported_j` (`XNU AMU` sur Apple M3 Ultra et `Linux RAPL` sur AMD Zen 5), `est_j` (modèles analytiques au niveau des portes et des bits) et `unmetered` (exactitude au bit près, audits en `ULP` et preuves `Lean 4.36.0` avec `board_metered: false`) |

---

<div id="1-candid-self-correction-and-the-true-sources-of-ieee-754-drift" class="anchor-alias" aria-hidden="true"></div>

## 1. Autocorrection sans détour et vraies sources de la dérive `IEEE-754`

<div id="11-correcting-our-own-waios-h32-s390x-f32-diagnosis" class="anchor-alias" aria-hidden="true"></div>

### 1.1 Correction de notre propre diagnostic `f32` `s390x` de `waiOS-H32`

Lors de notre étude de compilation croisée sur onze architectures `waiOS-H32` ([`/papers/isa-agnostic-computing/`](/papers/isa-agnostic-computing/)), l'évaluation d'un noyau séquentiel déterministe de similarité cosinus en `f32` a donné `0.9999399566476458` sur `10` architectures (`Apple M3 Ultra`, `AMD Zen 5`, `NVIDIA Jetson Thor`, `RISC-V RV64`, `LoongArch64`, `OpenPOWER LE`, `OpenPOWER BE`, `OpenSPARC V9 BE`, `x86 i686` et `ARMv7`), tandis que `s390x-unknown-linux-gnu` a renvoyé `3.76 × 10^-6` (`Measured` [1]). Attribuer initialement cette divergence sur une seule cible à un "non-déterminisme de la virgule flottante `IEEE-754`" était **factuellement faux**, et nous consignons ici la cause racine exacte :

1. **Défaut de recouvrement vectoriel de l'émulateur, et non silicium `IEEE-754`.** L'audit du conteneur `ghcr.io/cross-rs/s390x-unknown-linux-gnu` a isolé `qemu-s390x version 5.1.0` (2020) associé à `gcc 5.4.0` (2016), dont l'ancienne traduction des registres `z/Vector` `s390x` dans le Tiny Code Generator (`TCG`) superposait les voies flottantes vectorielles hautes et basses. Les grands systèmes physiques IBM Z (`z15`/`z16`/`z17`) implémentent strictement `IEEE-754` `binary32`/`binary64` aux côtés d'une virgule flottante décimale matérielle (`DFP`) [2].
2. **Accord exact à `0` `ULP` sur `10 / 10` ISA conformes.** Sur la totalité des dix cibles physiques et émulées conformes, couvrant des pointeurs `32` et `64` bits, des ordres d'octets petit-boutiste et gros-boutiste et six familles distinctes d'`ISA`, l'arithmétique séquentielle Rust en `f32` et `f64` a produit **exactement le même résultat à 16 chiffres `0.9999399566476458` (`0` `ULP` de dérive)**.

<div id="12-the-four-actual-degrees-of-freedom-above-the-scalar-alu" class="anchor-alias" aria-hidden="true"></div>

### 1.2 Les quatre véritables degrés de liberté au-dessus de l'`ALU` scalaire

Sous `IEEE-754` (révisions `1985`, `2008` et `2019` [2]), les opérations scalaires `+`, `-`, `*`, `/`, `sqrt` et `fma` sont des **fonctions mathématiques entièrement déterministes** : sous l'arrondi par défaut au plus proche pair (`RNE`), tout processeur conforme sur Terre doit renvoyer l'unique valeur flottante représentable la plus proche du résultat réel infiniment précis (`<= 0.5 ULP`). La divergence inter-fournisseurs en virgule flottante provient *exclusivement* de quatre choix logiciels et d'ordonnancement non figés situés au-dessus de l'`ALU` scalaire :

1. **Arbres de réduction parallèles et `SIMD` non associatifs.** Comme $\operatorname{fl}(\operatorname{fl}(a + b) + c) \neq \operatorname{fl}(a + \operatorname{fl}(b + c))$, les réductions `SIMD` horizontales lient le parenthésage à la largeur des registres (`4` voies sur `NEON`/`SSE`, `8` sur `AVX2`, `16` sur `AVX-512`), tandis que les opérations atomiques dynamiques multi-fils permutent l'ordre de sommation d'une exécution à l'autre.
2. **Contraction `FMA` implicite (`-ffp-contract=fast`).** `fma(a, b, c)` arrondit une seule fois à partir d'un produit intermédiaire exact, alors que `a * b + c` arrondit deux fois (`mul` puis `add`), divergeant jusqu'à `1 ULP` près des frontières médianes lorsque les compilateurs contractent opportunément les expressions.
3. **Approximations transcendantes `libm` non standardisées.** Contrairement à `+` et `*`, les fonctions élémentaires (`exp`, `log`, `sin`, `cos`, `tanh`, `pow`) variaient historiquement de `0.5-3.0 ULP` entre `glibc`, `musl`, `libSystem` et `ucrt` avant l'arrivée de bibliothèques correctement arrondies à `0.5 ULP` telles que `CORE-MATH` [3].
4. **Bits de contrôle des sous-normaux `FTZ`/`DAZ` et charges utiles `NaN` non canoniques.** Les modes matériels de mathématiques rapides qui écrasent les nombres sous-normaux ($|x| < 2^{-126}$ en `f32`) à zéro ainsi que les différences de propagation du signe et de la charge utile des `NaN` silencieux entre `x86`, `Arm` et `RISC-V` provoquent une divergence des hachages binaires faute de canonisation.

<div id="13-four-testable-hypotheses-h1-to-h4" class="anchor-alias" aria-hidden="true"></div>

### 1.3 Quatre hypothèses testables (`H1` à `H4`)

Nous testons quatre hypothèses quantitatives par ordre croissant :

- **`H1` (hypothèse de dynamique d'échelle et de physique des multiplieurs sur silicium) :** la virgule fixe `Q24` (`i64`) subit `100%` de soupassement des petits gradients sur des moments du second ordre `AdamW` réalistes ($g^2 \sim 10^{-15}$) tout en mobilisant `7.11×` plus de portes de produits partiels de multiplieur que `f32` ($4{,}096$ contre $576$), établissant pourquoi les représentations en virgule flottante à échelle séparée demeurent physiquement indispensables.
- **`H2` (hypothèse de résidence en cache et de croisement selon le lot) :** ni `LUT6` à `0.461 BPW` ni `f32` `SIMD` `FPU` ne domine universellement : `LUT6` l'emporte en latence et en `measured_j` lorsque les poids `f32` débordent du cache de niveau 2 par cœur à `Batch = 1`, tandis que `SIMD` `FPU` `[f32; 8]` vectorisé verticalement gagne de `1.66×-4.75×` lorsque les poids résident en cache ou que `Batch >= 64` amortit les accès mémoire, tout en atteignant `0` `ULP` de dérive inter-ISA.
- **`H3` (hypothèse des tuiles systoliques `FP32` en entiers exacts) :** borner les tuiles d'accumulation systolique/Tensor-Core `INT8 × INT8` à une profondeur $K_{\text{tile}} \le 512$ maintient chaque somme intermédiaire strictement sous le plafond d'entiers exacts sur `24` bits de `IEEE-754` `binary32` ($8{,}258{,}048 < 2^{24} = 16{,}777{,}216$), éliminant la dérive liée à l'ordre de réduction systolique sur les GPU et TPU.
- **`H4` (hypothèse du grand livre de Kulisch sur `4,352` bits et des anneaux au-delà du ternaire) :** accumuler les reçus d'énergie `f64` dans un superaccumulateur de Kulisch de `4,352` bits (`[u64; 68]`) élimine l'annulation catastrophique de $10^{-21}\text{ J}$ à $10^{+120}\text{ J}$ avec une associativité stricte, tandis que l'extension au-delà du ternaire en base 3 à travers neuf anneaux algébriques (`R0` à `R8`) exploite `100%` du silicium durci `DSP`, Tensor-Core, `PIM` et d'échantillonnage physique.

---

<div id="2-why-fixed-point-alone-fails--dynamic-range-multiplier-gate-physics-and-the-cache-crossover" class="anchor-alias" aria-hidden="true"></div>

## 2. Pourquoi la virgule fixe seule échoue : dynamique d'échelle, physique des portes de multiplication et point de croisement du cache

<div id="21-constant-relative-error-across-616-decades-vs-fixed-point-q24-collapse-h1" class="anchor-alias" aria-hidden="true"></div>

### 2.1 Erreur relative constante sur `616` décades face à l'effondrement de la virgule fixe `Q24` (`H1`)

La virgule fixe signée `40.24` (`Q24` sur `i64`) présente un **pas absolu constant** $\Delta_{\text{abs}}(\text{Q24}) = 2^{-24} \approx 5.96046 \times 10^{-8}$ et une amplitude maximale $|x|_{\max} = 2^{39} - 2^{-24} \approx 5.49756 \times 10^{11}$. Chaque fois qu'un signal physique ou d'optimisation diminue d'un facteur $10^k$, `Q24` perd $k$ chiffres décimaux de précision relative jusqu'à ce que $|x| < 2^{-25} \approx 2.98 \times 10^{-8}$ s'écrase identiquement à **`0`**. À l'inverse, `IEEE-754` `f64` (`1` bit de signe + `11` bits d'exposant + `52` bits explicites de mantisse) maintient une **précision relative constante** $\varepsilon_{\text{mach}} = 2^{-53} \approx 1.11 \times 10^{-16}$ sur **`616` ordres de grandeur** (de $2.225 \times 10^{-308}$ en normal à $1.798 \times 10^{+308}$, et jusqu'à $4.94 \times 10^{-324}$ en sous-normal) :

| Grandeur physique ou d'apprentissage automatique | Amplitude exacte | Résultat en virgule fixe `Q24` (`i64`) | `IEEE-754` `f32` (`binary32`) | `IEEE-754` `f64` (`binary64`) |
|---|---|---|---|---|
| **Effacement d'un bit de Landauer à température ambiante** ($k_B T \ln 2$) | $2.8709267 \times 10^{-21}\text{ J}$ | **`0` (`100%` de soupassement)** | `2.8709266e-21` (exact sur `24b`) | **`2.8709267e-21` (exact sur `53b`)** |
| **Mise à jour du second moment `AdamW`** $(1 - \beta_2)g^2$, $g = 10^{-6}$ | $1.0 \times 10^{-15}$ | **`0` (`256 / 256` coordonnées éteintes)** | `1.0000000e-15` (`256 / 256` actives) | **`1.000000000000000e-15`** |
| **Grand livre énergétique planétaire / pluriannuel de flotte** | $1.0 \times 10^{+20}\text{ J}$ | **Dépassement de `i64::MAX` (`5.5e11`)** | `1.0e20` (exact sur `24b`) | **`1.0e20` (exact sur `53b`)** |

Dans `h33_float_double_reconciliation_bench.rs` (`Measured`), l'évaluation de `256` petits gradients réalistes de transformeur $g \in [10^{-6}, 2.56 \times 10^{-4}]$ sous `AdamW` ($\beta_2 = 0.999 \implies \Delta v = 10^{-3} g^2 \in [10^{-15}, 6.55 \times 10^{-11}]$) a écrasé à zéro **`256 / 256` (`100.0%`) des mises à jour `Q24`**, paralysant le préconditionnement adaptatif, tandis que `f32` et `f64` en ont préservé `256 / 256` (`100.0%`).

Au niveau des transistors, les multiplieurs combinatoires en réseau de Wallace/Dadda croissent quadratiquement en $O(W^2)$ selon la largeur de mantisse $W$ [4] :

$$
N_{\text{gates}}(\text{i64}) \propto 64^2 = 4{,}096, \quad N_{\text{gates}}(\text{f64}) \propto 53^2 = 2{,}809, \quad N_{\text{gates}}(\text{f32}) \propto 24^2 = 576, \quad N_{\text{gates}}(\text{BF16}) \propto 8^2 = 64
$$

La virgule flottante sépare *l'échelle* (un simple additionneur entier d'exposants sur `8` ou `11` bits) de *la précision* ($24 \times 24 = 576$ portes de produits partiels en `f32`, soit **`7.11×` moins** que la virgule fixe $64 \times 64$). De fait, même les formats neuronaux à entiers étroits (`OCP MXINT4`/`MXFP` [5], `PTQ1_0` et `Block64-QAT` de `waiOS`) sont sous le capot des représentations en **virgule flottante par bloc (`BFP`)** : des exposants partagés par groupe absorbent les valeurs aberrantes de poids à queue lourde (`kurtosis > 35`) tandis que les produits scalaires internes demeurent étroits.

<div id="22-empirical-cache-residency-and-batch-crossover-lut6-vs-f32-simd-fpu-h2" class="anchor-alias" aria-hidden="true"></div>

### 2.2 Résidence empirique en cache et croisement selon la taille de lot (`LUT6` face à `f32` `SIMD` `FPU`, `H2`)

Compresser une projection `256 × 1024` en `Block64-QAT` `JouleBit-LUT6` à `0.461 BPW` réduit l'empreinte mémoire des poids d'un facteur **`69.41×`** (`1,048,576 B` en `f32` $\to$ `15,108 B` en `LUT6`), troquant les opérations arithmétiques `FMA` contre le précalcul de tables suivi d'extractions d'indices sur `6` bits et de lectures dispersées sur les ports du cache de niveau 1. L'évaluation comparative des deux noyaux avec télémétrie matérielle de puissance sur trois hôtes physiques isole la frontière physique exacte (`Measured`, `Signed Provenance · Self-Checked`) :

| Hôte silicium, hiérarchie de cache et instrument | Régime de charge | `Block64` `LUT6` (`15.1 KB`) | `[f32; 8]` `SIMD` `FPU` épinglé (`1.05 MB`) | Gagnant empirique et mécanisme physique |
|---|---|---|---|---|
| **`NVIDIA Jetson Thor`** (`1 MB` de cache L2/cœur, `TI INA238` **`measured_j`**) | **`Batch = 1`** | **`53.67 µs` · `1,677.4 µJ`** | `65.69 µs` · `1,978.4 µJ` | **`LUT6` gagne (`1.22×` en vitesse, `1.18×` moins de `measured_j`)** : `1.05 MB` en `f32` déborde du cache L2 de `1 MB` |
| **`NVIDIA Jetson Thor`** (`TI INA238` **`measured_j`**) | **`Batch = 64`** | `53.13 µs/tok` · `1,430.7 µJ` | **`32.00 µs/tok` · `874.5 µJ`** | **`f32` `FPU` gagne (`1.66×` en vitesse, `1.64×` moins de `measured_j`)** : poids amortis `64×` |
| **`Apple M3 Ultra`** (`32 MB` de cache L2 P-core + `192 MB` `SLC`, `XNU AMU` `reported_j`) | **`Batch = 1`** *(chaud en L2)* | `46.62 µs` · énergie retirée | **`30.10 µs`** · énergie retirée | **`f32` `FPU` gagne (`1.55×` en vitesse)** : `1.05 MB` tient dans le cache L2 de `32 MB` |
| **`Apple M3 Ultra`** (`XNU AMU` `reported_j`) | **`Batch = 64`** | `45.79 µs/tok` · énergie retirée | **`17.79 µs/tok`** · énergie retirée | **`f32` `FPU` gagne (`2.57×` en vitesse)** : saturation verticale `NEON` `FPU` |
| **`AMD Zen 5`** (`1 MB` de cache L2 + `32 MB` de cache L3, `Linux RAPL` `reported_j`) | **`Batch = 1`** *(chaud en L3)* | `85.42 µs` · `9,049.4 µJ` | **`45.19 µs` · `4,501.1 µJ`** | **`f32` `FPU` gagne (`1.89×` en vitesse, `2.01×` moins de `reported_j`)** : `FPU` `512b` contre lecture dispersée scalaire |
| **`AMD Zen 5`** (`Linux RAPL` `reported_j`) | **`Batch = 64`** | `85.09 µs/tok` · `8,490.5 µJ` | **`17.91 µs/tok` · `1,825.9 µJ`** | **`f32` `FPU` gagne (`4.75×` en vitesse, `4.65×` moins de `reported_j`)** : dominance `FPU` limitée par le calcul |

![Figure de données en deux panneaux. Panneau gauche : point de croisement mesuré en latence et en joules entre Block64 LUT6 de 15,1 KB et f32 SIMD FPU vectorisé verticalement de 1,05 MB sur le measured_j TI INA238 du NVIDIA Jetson Thor (LUT6 gagne de 1,22x en vitesse et 1,18x en joules lors du débordement du cache L2 de 1 MB à Batch=1 ; f32 gagne de 1,66x à Batch=64), le reported_j XNU AMU d'Apple M3 Ultra et le reported_j Linux RAPL d'AMD Zen 5 (f32 gagne jusqu'à 4,75x en vitesse et 4,65x en joules). Panneau droit : discipline de sélection numérique à quatre régimes associant le décodage à froid limité par la bande passante (Régime I), le pré-remplissage chaud en cache limité par le calcul (Régime II), l'optimisation et la physique multi-échelles (Régime III), et les grands livres thermodynamiques de Kulisch sur 4 352 bits (Régime IV).](/figures/numeric-regime-reconciliation/four-regime-crossover.svg)

*Figure 1. À gauche : croisement mesuré sur matériel entre `Block64` `LUT6` à `0.461 BPW` et `[f32; 8]` `SIMD` `FPU` vectorisé verticalement sur `Jetson Thor` (`measured_j` `TI INA238`), `M3 Ultra` (`reported_j` `XNU AMU`) et `Zen 5` (`reported_j` `Linux RAPL`). À droite : discipline résultante de sélection numérique à quatre régimes. Une [copie PNG](/figures/numeric-regime-reconciliation/four-regime-crossover.png) est fournie.*

---

<div id="3-exact-systolic-fp32-tiles-k_tile--512-and-ring-r8-reproducible-ieee-754" class="anchor-alias" aria-hidden="true"></div>

## 3. Tuiles systoliques `FP32` exactes (`K_tile <= 512`) et `IEEE-754` reproductible dans `Ring R8`

<div id="31-choice-free-proof-of-systolic--tensor-core-exactness-kulischexactfloatlean-h3" class="anchor-alias" aria-hidden="true"></div>

### 3.1 Preuve sans axiome du choix de l'exactitude systolique / Tensor-Core (`KulischExactFloat.lean`, `H3`)

Pourquoi les Tensor Cores de `GPU` et les réseaux systoliques `MXU` de `TPU` (`BF16 -> FP32`) divergent-ils d'un fournisseur à l'autre ? Non pas du fait de la multiplication, mais uniquement lorsqu'un accumulateur `FP32` franchit $2^{24} = 16{,}777{,}216$, seuil au-delà duquel l'espacement de la grille entière s'élargit de `ulp = 1` à `ulp >= 2`. Pour tous poids et activations codés en entiers bornés par $|w_{ik}| \le 127$ et $|x_k| \le 127$ (`Ternary` $\subset$ `Pentary` $\subset$ `INT4` $\subset$ `MXINT8`), le découpage de la profondeur de réduction $K$ en tuiles bornées de $K_{\text{tile}} \le 512$ garantit :

$$
\left|\sum_{k=1}^{K_{\text{tile}}} w_{ik} x_k\right| \le 512 \times 127^2 = 512 \times 16{,}129 = 8{,}258{,}048 < 2^{23} < 2^{24} = 16{,}777{,}216
$$

Dans `proofs/WaiosProofs/KulischExactFloat.lean` (`Lean 4.36.0`, `0` `sorry`, `0` `Classical.choice`, `0` `ofReduceBool`, rejoué sur `6 / 6` noyaux de preuve indépendants [6]), quatre théorèmes verrouillent cette borne ainsi que sa frontière exacte de défaillance :

```lean
def binary32RneGrid (z : Int) : Int :=
  if decide (-16777216 ≤ z ∧ z ≤ 16777216) then z else (z / 2) * 2

theorem kulisch_512_tile_step_and_significand_bound
    (k : Nat) (acc p : Int) (hk : k < 512)
    (hacc_lo : -16129 * (k : Int) ≤ acc) (hacc_hi : acc ≤ 16129 * (k : Int))
    (hp_lo : -16129 ≤ p) (hp_hi : p ≤ 16129) :
    -8258048 ≤ acc + p ∧ acc + p ≤ 8258048 ∧ binary32RneGrid (acc + p) = acc + p

theorem kulisch_binary32_significand_tightness_witness
    (z : Int) (hz_lo : -16777216 ≤ z) (hz_hi : z ≤ 16777216) :
    binary32RneGrid z = z ∧
    binary32RneGrid 16777217 = 16777216 ∧
    binary32RneGrid 16777217 ≠ 16777217
```

1. `kulisch_int8_product_bound` : $\forall w, x \in [-127, 127],\; w \cdot x \in [-16{,}129, +16{,}129]$, démontré à partir de quatre produits binomiaux positifs ou nuls $(127 \pm w)(127 \pm x) \ge 0$.
2. `kulisch_512_tile_step_and_significand_bound` : à chaque pas $k < 512$, $|\text{acc} + p| \le 8{,}258{,}048 < 16{,}777{,}216$, de sorte que `binary32RneGrid (acc + p) = acc + p` (`0` erreur d'arrondi à chaque étage).
3. `kulisch_binary32_significand_tightness_witness` : tout entier $z \in [-16{,}777{,}216, +16{,}777{,}216]$ se projette à l'identique dans `binary32`, tandis qu'en $z = 2^{24} + 1 = 16{,}777{,}217$ (`ulp = 2`), `binary32RneGrid 16777217 = 16777216 != 16777217` sous `RNE`.
4. `kulisch_systolic_tree_vs_sequential_invariance` : à l'intérieur de sous-sommes prises dans $[-2{,}064{,}512, +2{,}064{,}512]$ ($4 \times 2{,}064{,}512 = 8{,}258{,}048 < 2^{24}$), l'accumulation séquentielle par pliage à gauche, l'accumulation systolique en arbre binaire équilibré et les réductions transposées multi-travailleurs produisent le **même motif binaire `binary32` (`0` `ULP` de dérive)**.

Comme $8{,}258{,}048$ demeure inférieur à $2^{23} = 8{,}388{,}608$ avec une marge de `2.03×` sous $2^{24}$, même les codes `INT8` asymétriques ($[-128, +127]$, produit au pire cas $(-128)(-128) = 16{,}384$, $512 \times 16{,}384 = 8{,}388{,}608 = 2^{23} < 2^{24}$) restent exacts à `100%` dans les accumulateurs `FP32` des Tensor Cores et des `MXU` de `TPU` sur le silicium `NVIDIA Blackwell`, `AMD CDNA`, `Apple AMX/Metal`, `Google Cloud TPU v4-v7`, `AWS Trainium` et `Groq LPU`.

<div id="34-operational-decision-procedure-for-runtime-ring-dispatch" class="anchor-alias" aria-hidden="true"></div>

### 3.4 Procédure opérationnelle de décision pour la répartition dynamique vers les anneaux

Au moment de la liaison d'un opérateur, l'exécuteur `waiOS` sélectionne l'anneau déterministe optimal sans réglage humain en évaluant quatre prédicats statiques `joule.shape` `I16` :

$$
\operatorname{SelectRing}(W, B, \kappa, \text{role}) = \begin{cases}
R_8 \text{ (`ExactF64Superaccumulator`)}, & \text{if } \text{role} = \text{Ledger} \lor \text{role} = \text{AllReduce}, \\
R_8 \text{ (`f64` + `Dot2`)}, & \text{if } \text{role} = \text{Optimizer} \lor \kappa > 10^6, \\
R_3 \text{ ($K_{\text{tile}} \le 512$ Systolic)} \lor R_8 \text{ (`[f32; 8]`)}, & \text{if } B \ge 16 \lor |W|_{\text{bytes}} \le C_{\text{L2, L3}}, \\
R_0 \text{ (`LUT6`)} \lor R_1 \text{ ($E_8$)} \lor R_2 \text{ (`APoT`)}, & \text{otherwise (`Batch = 1..4` cold `DRAM` / edge `SRAM`).}
\end{cases}
$$

<div id="32-ring-r8-waios_ringsieee754_repro--zero-drift-f32-gemm-dot2-and-4352-bit-kulisch-ledgers-h4" class="anchor-alias" aria-hidden="true"></div>

### 3.2 `Ring R8` (`waios_rings::ieee754_repro`) : GEMM `f32` sans dérive, `Dot2` et grands livres de Kulisch sur `4,352` bits (`H4`)

Implémenté en Rust `#![no_std]` `#![forbid(unsafe_code)]` (`BLAKE3 = 1407af321ff786afd4562df441d7feed151ec516c8ac9f2984591ad739d47a93`), `Ring R8` fournit trois primitives `IEEE-754` exactes et reproductibles :

1. **`GEMM` `[f32; 8]` canonique par paires vectorisé verticalement (`batched_pinned_f32_gemm`).** Les bibliothèques `BLAS` classiques vectorisent *horizontalement* le long de l'axe de réduction $k$, couplant le parenthésage à la largeur de voie entre `NEON` (`4`) et `AVX-512` (`16`). À l'inverse, `Ring R8` fige un arbre binaire équilibré canonique sur $k$ (`PairwiseTreeAccF32`, `0` octet sur le tas) et vectorise *verticalement à travers `8` tokens du lot* (`[f32; 8]`). Chaque voie `SIMD` calcule un token indépendant sans aucune permutation horizontale, coïncidant à **`0` `ULP`** près avec `pinned_pairwise_dot_f32` mono-token sur toutes les `ISA` tout en atteignant `17.79-17.91 µs/tok` sur `M3 Ultra` et `Zen 5`.
2. **Transformations sans erreur `Dot2` sur `106` bits dépourvues de `FMA`.** Au moyen du découpage de Veltkamp ($c = (2^{27} + 1)a$), de `TwoProd` de Dekker et de `TwoSum` de Knuth (`Dot2` d'Ogita, Rump et Oishi [7]), `dot2_compensated_f64` offre une précision de travail d'environ `~106` bits (`quad-double`) à la vitesse des registres `FPU` *sans dépendre de la présence matérielle d'instructions `FMA`*, retrouvant exactement `3.5` (`0` `ULP`) sur $((10^9 + 1)(10^9 - 1)) + 3.25 + 0.25 - ((10^9 + 1)(10^9 - 1))$ là où un `f64` naïf s'effondre à `0.0`.
3. **Le superaccumulateur exact `binary64` de `4,352` bits (`[u64; 68]`, `544 B`) d'Ulf Kulisch (`ExactF64Superaccumulator`) [8].** Considérons la sommation de cinq écritures physiques d'un grand livre énergétique allant de réserves cosmologiques ou de flotte jusqu'à l'effacement d'un unique bit de Landauer :

$$
S = \bigl[+10^{120},\; +1.0,\; +2.8709267 \times 10^{-21},\; -10^{120},\; -1.0\bigr]\text{ J} = +2.8709267 \times 10^{-21}\text{ J}
$$

La virgule fixe `Q24` sature de façon asymétrique et écrase le terme de Landauer, renvoyant **`-5.96046 × 10^-8 J`** (mauvais signe, erreur d'échelle d'un facteur $2 \times 10^{13}\times$). Une sommation `f64` naïve de gauche à droite absorbe $+1.0$ et $+2.87 \times 10^{-21}$ dans $+10^{120}$, annule $10^{120} - 10^{120} \to 0.0$, puis ajoute $-1.0$, renvoyant **`-1.0 J`, soit une hallucination de joules physiques négatifs**. Comme tout `f64` fini est un rationnel dyadique exact $(-1)^s \cdot m \cdot 2^e$ ($0 \le m < 2^{53}$, $-1074 \le e \le 971$) et que tout produit `f64 * f64` vérifie $-2148 \le e_x + e_y \le 1942$, le registre fixe en complément à deux de `4,352` bits (`544 B`, soit `8.5` lignes de cache) de Kulisch accumule **n'importe quel nombre de valeurs ou de produits `f64` dans n'importe quelle permutation de fils ou de nœuds sans aucun arrondi intermédiaire**, avant un unique arrondi final (`0.5 ULP` `RNE`) à la lecture (`+2.8709267e-21 J` sur `100%` des permutations).

<div id="33-bit-level-derivation-of-the-4352-bit-kulisch-register-and-fma-free-dot2" class="anchor-alias" aria-hidden="true"></div>

### 3.3 Dérivation au niveau bit du registre de Kulisch de `4,352` bits et de `Dot2` sans `FMA`

Afin de faciliter toute implémentation indépendante dans des environnements d'exécution `#![no_std]`, nous détaillons la géométrie binaire exacte de `ExactF64Superaccumulator` (`crates/waios-rings/src/ieee754_repro.rs`) et de `dot2_compensated_f64` :

1. **Étendue exacte des produits dyadiques (`4,196` positions de mantisse + garde de retenue).** Toute valeur finie normale ou sous-normale `IEEE-754` `binary64` s'écrit de manière unique sous la forme $x = (-1)^s \cdot M \cdot 2^E$ où $M \in [0, 2^{53} - 1] \cap \mathbb{Z}$ et $E \in [-1074, 971] \cap \mathbb{Z}$ ($2^{-1074} = 2^{-1022 - 52}$ représentant le plus petit quantum sous-normal $\approx 4.94 \times 10^{-324}$ et $(2^{53}-1)\cdot 2^{971} \approx 1.79769 \times 10^{308}$ le plus grand `f64` fini). Pour tout produit exact $p = x \cdot y$ :

$$
p = (-1)^{s_x \oplus s_y} (M_x M_y) \cdot 2^{E_x + E_y}, \qquad 0 \le M_x M_y < 2^{106}, \qquad -2148 \le E_x + E_y \le 1942
$$

Le bit de poids faible de $p$ se situe au poids $2^{-2148}$, tandis que le bit de poids fort d'un produit maximal $(2^{53}-1)^2 \cdot 2^{1942} < 2^{2048}$ se situe au poids $2^{2047}$, soit une étendue de $2047 - (-2148) + 1 = 4{,}196$ positions binaires. L'allocation de `68` mots `u64` en complément à deux (`68 × 64 = 4,352` bits = `544 B`) ancre le bit `0` du mot `0` en $2^{-2148}$ et le bit `63` du mot `67` en $2^{+2203}$ (`156` bits signés de garde de retenue/emprunt au-dessus de $2^{2047}$, autorisant plus de $2^{155}$ accumulations maximales de produits `f64 * f64` sans débordement). Puisque l'addition entière en complément à deux `acc.merge(&peer_acc)` est strictement associative et commutative :

$$
\forall A, B, C \in \mathbb{Z}/2^{4352}\mathbb{Z}, \qquad (A \oplus B) \oplus C = A \oplus (B \oplus C), \qquad A \oplus B = B \oplus A
$$

les réductions distribuées de reçus `LedgerEnergyReceipt` dans `JouleDB` produisent, quels que soient les ordonnancements de fils ou les topologies réseau, des superaccumulateurs de `544 B` identiques au bit près et des lectures finales `RNE` à `0.5 ULP` identiques au bit près.

2. **Transformations sans erreur `Dot2` dépourvues de `FMA` (précision de travail `~106` bits).** Là où `544 B` par scalaire ne sont pas nécessaires (comme dans les boucles internes géométriques `PDE`/`CAD` du Régime III), le découpage de Veltkamp partage tout `f64` de `53` bits $a$ en deux moitiés exactes haute de `26` bits et basse de `27` bits $(a_{\text{hi}}, a_{\text{lo}})$ à l'aide de $c = (2^{27} + 1) \otimes a$ :

$$
a_{\text{hi}} = c \ominus (c \ominus a), \qquad a_{\text{lo}} = a \ominus a_{\text{hi}}, \qquad a = a_{\text{hi}} + a_{\text{lo}} \text{ (exact)}
$$

`TwoProd` de Dekker calcule alors $(p, e) = \operatorname{TwoProd}(a, b)$ vérifiant $p + e = a \cdot b$ **exactement à l'aide des seules opérations pures `IEEE-754` `+`, `-`, `*` et de zéro instruction `FMA`**, éliminant toute dérive liée à la disponibilité de `FMA` entre `x86`, `Arm` et `wasm32` tout en doublant la précision effective de mantisse de `53` bits à `106` bits.

---

<div id="4-the-four-regime-numeric-discipline-and-the-nine-ring-atlas-r0-to-r8" class="anchor-alias" aria-hidden="true"></div>

## 4. La discipline numérique à quatre régimes et l'atlas des neuf anneaux (`R0` à `R8`)

<div id="41-four-regime-numeric-selection-discipline" class="anchor-alias" aria-hidden="true"></div>

### 4.1 Discipline de sélection numérique à quatre régimes

| Régime numérique | Charge de travail et contrainte physique | Substrat canonique `waiOS` / `JouleDB` | Raison physique de l'échec des représentations rivales |
|---|---|---|---|
| **Régime I · Décodage à froid limité par la bande passante et `SRAM` périphérique** | Décodage à `Batch = 1..4` excédant les caches `L2`/`L3` (`> 32 MB`), ou `SRAM` sur tuile `MCU`/`FPGA`/`Tensix` | `Block64-QAT` `JouleBit-LUT6` / `SIMD-LUT4` (anneau `Q24` `i64`, `0.461-1.45 BPW`) | `f32` déplace `69.41×` plus d'octets `DRAM`/token ; `LUT6` gagne de `1.22×` en vitesse et `1.18×` en `measured_j` lors du débordement L2 de `1 MB` sur `Thor` |
| **Régime II · Pré-remplissage limité par le calcul et couches chaudes en cache** | Pré-remplissage à `Batch >= 16-64`, évaluation `SQL` par lots, ou couches spécialisées `<= 32 MB` résidentes en cache | `[f32; 8]` `PinnedPairwiseF32` vectorisé verticalement (`Ring R8`) ou `R3` systolique à $K_{\text{tile}} \le 512$ | Les `FPU` matérielles dédiées $24 \times 24$ / $8 \times 8$ et les Tensor Cores battent la lecture dispersée `LUT6` de `1.66×-4.75×` en vitesse et `1.64×-4.65×` en J à `H_proc = 0` |
| **Régime III · Optimisation multi-échelles, physique et géométrie** | Moments `AdamW` ($g^2 \sim 10^{-15}$), `RoPE`/softmax, cinématique `PDE`/`CAD`/robotique ($\kappa \le 10^{30}$) | `IEEE-754` `f32`/`f64` + `Dot2` sans `FMA` (`~106` bits) + `CORE-MATH` à `0.5 ULP` [3] | `Q24` écrase `256 / 256` petites coordonnées `AdamW` à `0` ; `Dot2` procure `106` bits de précision compensée sans dérive `FMA` |
| **Régime IV · Grands livres thermodynamiques et réductions parallèles** | Sommes de reçus `LedgerEnergyReceipt` `JouleDB` ($10^{-21}\text{ J}$ à $10^{+120}\text{ J}$), règlement de Merkle, all-reduce distribué | `ExactF64Superaccumulator` (superaccumulateur de Kulisch sur `4,352` bits `[u64; 68]`) | Le `f64` naïf hallucine `-1.0 J` par annulation et varie selon l'ordre des fils ; `Q24` déborde ; Kulisch est associatif à `100%` et exact à `0.5 ULP` |

<div id="42-why-radix-3-ternary-alone-leaves-80-of-silicon-dark--and-the-r0-to-r8-atlas" class="anchor-alias" aria-hidden="true"></div>

### 4.2 Pourquoi le ternaire en base 3 seul laisse `80%+` du silicium éteint, et l'atlas `R0` à `R8`

L'argument classique des manuels en faveur de l'arithmétique ternaire minimise l'économie de base $E(r, N) = r \cdot \lceil \log_r N \rceil$ en $r = e \approx 2.718 \implies 3$ [9]. Sur du silicium physique réel, cette dérivation met en défaut quatre hypothèses indépendantes : (i) les cellules `CMOS` `SRAM`, `DRAM` et les bus sont physiquement bistables ($r_{\text{phys}} = 2$), de sorte que $\log_2 3 \approx 1.585$ bit/trit gaspille `20.8%` des états sur `2` bits ou impose un dépaquetage par division à `5` trits/octet (`243 / 256`) ; (ii) l'amplitude unitaire $\{-1, 0, +1\}$ n'offre aucune dynamique intra-groupe pour les canaux à queue lourde ; (iii) les hypercubes cartésiens $\{-1, 0, +1\}^d$ subissent une perte de mise en forme et d'empilement en grande dimension par rapport aux empilements de sphères optimaux $E_8$ en dimension 8 et de Leech $\Lambda_{24}$ en dimension 24 établis par Viazovska [10, 11] ; et (iv) la synthèse de logique ternaire sans multiplieur sur un `AMD Kria KV260` (`XCK26`) a laissé **`1,248 / 1,248` (`100%`) multiplieurs durcis `DSP48E2` $27 \times 18$ bits éteints**, tout comme le dépaquetage ternaire scalaire délaisse `80%+` de la surface de puce sur les `MXU` de `TPU` et les Tensor Cores de `GPU`.

![Diagramme technique en deux panneaux. Panneau gauche : étendue binaire du superaccumulateur binary64 de Kulisch sur 4 352 bits (68 x u64 = 544 B) allant de 2^-2148 à 2^+2203, résolvant [+10^120, +1,0, +2,87e-21, -10^120, -1,0] J à exactement +2,8709267e-21 J là où Q24 renvoie -5,96e-8 J et le f64 naïf renvoie -1,0 J, aux côtés du plafond d'entiers FP32 exacts K_tile <= 512 (8 258 048 < 16 777 216 face au témoin RNE 16 777 217). Panneau droit : l'atlas algébrique des neuf anneaux R0 à R8 projetant LUT6 booléen, les réseaux E8/Leech, PoT/CSD dyadiques, les tuiles systoliques Pentary/MXINT8, RNS/NTT sans retenue, Tropical/AdderNet, Clifford PGA entier, la proposition-certification physique R7 et IEEE-754 reproductible R8 sur l'ensemble des 14 familles mondiales d'accélérateurs.](/figures/numeric-regime-reconciliation/kulisch-and-r0-r8-rings.svg)

*Figure 2. À gauche : étendue exacte du superaccumulateur `binary64` de Kulisch sur `4,352` bits face à l'annulation `-1.0 J` du `f64` naïf et au plafond d'exactitude entière Tensor-Core $K_{\text{tile}} \le 512$ (`8,258,048 < 2^24`). À droite : atlas algébrique des neuf anneaux (`R0` à `R8`) éliminant le silicium délaissé dans les `14` familles mondiales de tissus de calcul ([`/hardware-constellation/`](/hardware-constellation/)). Une [copie PNG](/figures/numeric-regime-reconciliation/kulisch-and-r0-r8-rings.png) est fournie.*

Afin de ne laisser aucun matériel inexploité, `waiOS` associe neuf anneaux algébriques et physiques (`R0` à `R8`) aux unités d'exécution natives exactes des `14` familles mondiales de tissus de calcul :

| ID d'anneau | Structure algébrique et représentation | Densité effective | Où il surpasse le ternaire scalaire $\{-1, 0, +1\}$ | Cibles silicium natives principales |
|---|---|---|---|---|
| **`R0`** | Logique booléenne sous-bit / `BenesLUT6` ($\mathbb{F}_2^k \to \mathbb{F}_2$) | `0.0-0.5 BPW` | `0` `MAC` à l'exécution ; compile les compétences cristallisées directement en tables de vérité `LUT` `64` bits ou étages correspondance-action `P4` | `FPGA` (`XCK26`, `VU47P`, `XC7`, `iCE40`), `CGRA`, `DPU` `P4` `Pensando` |
| **`R1`** | `VQ` sur réseaux de Gosset $E_8$ et de Leech $\Lambda_{24}$ ($D_8^+$, `QuIP#`/`QTip` [11]) | `1.5-2.0 BPW` | Empilement optimal de sphères en 8D/24D [10] ; plus faible `MSE` de quantification sous `< 2 BPW` par parité exacte `XOR + add` | Décodage limité par la bande passante sur `CPU`, `GPU`, `LPU`, `DRAM-PIM` `UPMEM`, `UMA` |
| **`R2`** | `PoT` dyadique, `APoT` / `CSD` ($\pm 2^{-a} \pm 2^{-b}$) et `LNS` | `2.0-4.0 BPW` | `shift + add` sans multiplieur *avec* `48-96 dB` de dynamique d'aberrants et `100%` de densité binaire en base 2 (`0` dépaquetage base 3) | `FPGA` sans `DSP`, `MCU` métal nu `Cortex-M`/`RISC-V`, valeurs aberrantes `SSM`/attention |
| **`R3`** | Pentaire équilibré $\{-2..+2\}$ / `MXINT4` / `MXINT8` ($K_{\text{tile}} \le 512$) | `2.32-8.0 BPW` | Active `100%` des Tensor Cores durcis, `MXU` de `TPU`, `DSP48E2` (SIMD `2× INT8`), `XDNA 2` et `Hexagon HVX` à `H_proc = 0` | `TPU v4-v7`, `Blackwell`/`CDNA`, `Trainium`, `Groq LPU`, `Cerebras WSE-3`, `XCK26` |
| **`R4`** | `RNS` sans retenue ($\prod \mathbb{Z}/m_i\mathbb{Z}$), `RRNS` et `NTT` sur corps fini ($\mathbb{Z}_p$) | Modulaire exact | Canaux `LUT` parallèles `O(1)` à `100%` sans retenue ; guérison des rayons cosmiques en `1` passe (`RRNS`) ; `SSM`/`FHE`/`ZKP` exacts en $O(N\log N)$ | `FPGA` `LUT6`, `PIM` `UPMEM`, `NPU` photoniques `WDM`, `VPU` `Fabric`, silicium spatial |
| **`R5`** | Demi-anneau tropical $(\mathbb{Z}, \max, +)$ et `AdderNet` $L_1$ ($-\|W - X\|_1$) | `i8`/`i16` exact | `0` multiplication par isomorphisme `ReLU`-tropical ; résout Viterbi et le routage en une seule passe d'arbre de comparateurs | `DPU` `BlueField`/`Pensando`, `NPU` périphériques `Hailo`/`Ethos-U55`, arbres `FPGA` |
| **`R6`** | `PGA` de Clifford entière $\mathcal{G}(3,0,1)$ et quaternions de Lipschitz $\mathbb{H}_{\mathbb{Z}}$ | Roteur exact | Équivariance exacte des corps rigides $SE(3)$ avec `4×-9×` moins de paramètres que des matrices $3 \times 3$ et `0` dérive | Robotique incarnée, jumeaux `MuJoCo`, `CAD`/`FEA`, géométrie biomoléculaire |
| **`R7`** | Proposition et certification physiques ($\mathcal{O}_{\text{phys}} \to C(z^*) \in \{0,1\}$) | `1` impulsion/`p-bit`/qubit | Transforme des échantillonneurs bruités quantiques, photoniques (`TFLN`/`MZI`), neuromorphiques (`TTFS`), à `p-bit` ou organoïdes (`MEA`) en moteurs à `H_res = 0` grâce à des portes numériques exactes sur résidus/témoins entiers | `QPU` `IonQ`/`IBM`/`QuEra`/`D-Wave`, `Q.ANT`, `Loihi 2`/`Xylo`, `Extropic`, `FinalSpark` |
| **`R8`** | `IEEE-754` reproductible et exact (`[f32; 8]` par paires, `Dot2`, Kulisch `4,352b`) | `32-4,352 b` | Précision relative sur `616` décades, gain `FPU` de `1.66×-4.75×` à chaud ou par lots, `0` `ULP` de dérive, grands livres associatifs exacts en joules | Tous les `SIMD` `CPU` `IEEE-754` (`AVX-512`, `NEON`, `SVE2`, `RVV`, `VSX`, `LSX`) et `FPU` de `GPU` |

---

<div id="5-eliminating-stranded-silicon-across-all-14-global-compute-fabric-families" class="anchor-alias" aria-hidden="true"></div>

## 5. Éliminer le silicium délaissé dans les `14` familles mondiales de tissus de calcul

Une défaillance majeure d'ingénierie des environnements d'exécution à format unique, qu'il s'agisse de cadriciels `BF16` limités à `CUDA` ou de moteurs de correspondance ternaire limités au CPU, réside dans le *silicium délaissé* : laisser inactives des colonnes matérielles de multiplieurs, des réseaux systoliques, des moteurs vectoriels ou des processeurs de banques mémoire pourtant payés. Le Tableau 5 projette les neuf anneaux `waiOS` (`R0` à `R8`) sur l'ensemble des **`14` familles mondiales de tissus de calcul** cataloguées dans [`/hardware-constellation/`](/hardware-constellation/) (état de laboratoire `Measured` et spécifications architecturales `Company-reported` / `Literature / Reported`) :

| Famille mondiale de tissus | Écosystèmes silicium représentatifs | Chemin de données matériel natif | Anneau(x) `waiOS` assigné(s) et contrat d'invariance |
|---|---|---|---|
| **1 · `TPU` systoliques d'hyperscalers et `ASIC` tensoriels** | Google Cloud `TPU v4-v7`, `Coral Edge TPU`, AWS `Trainium`/`Inferentia2`, Azure `Maia`, Huawei `Ascend` | `MXU` systoliques `128×128` / `256×256` `BF16 -> FP32` et `INT8 -> INT32` | **`R3`** (`MXU` entier exact dans `FP32` à $K_{\text{tile}} \le 512$, `H_proc = 0`) + **`R8`** (réductions `VPU`) |
| **2 · `LPU` `SRAM` déterministes, `ASIC` sur tranche entière et à flot de données** | Groq `LPU` (`230 MB` `SRAM`), Cerebras `WSE-3` (`44 GB` `SRAM`), SambaNova `RDU`, Tenstorrent `Tensix`, `MN-Core 2`, Furiosa `RNGD`, `Maverick-2` | Flux `VLIW` ordonnancés par le compilateur, `900k` cœurs spatiaux sur tranche, tuiles `Tensix` à `5` RISC-V + `1.5 MB` `SRAM` | **`R1`** (`VQ` `E8` en `SRAM` de tuile), **`R3`** (tuile exacte `INT8`/`MXFP`), **`R4`** (`RNS` par tuile) |
| **3 · Tissus `GPU` `SIMT` et à tuiles matricielles** | NVIDIA `Blackwell` (`sm_110` `Jetson Thor`, `B200`), AMD `CDNA3/4` et `RDNA 3.5` (`Radeon 8060S`), Apple `Metal 4`, Intel `Xe`/`Gaudi`, Qualcomm `Adreno 643` | Tensor Cores `IMMA` / `WMMA` / `simdgroup_matrix` + `SRAM` de groupe de travail `WGSL` + `SPIR-V` `OpSUDotAccSat` | **`R3`** (Tensor Core à $K_{\text{tile}} \le 512$), **`R0`/`R2`** (papillon en `SRAM` de groupe), **`R8`** (`[f32; 8]` et `Dot2`) |
| **4 · `NPU` spatiaux clients et périphériques** | AMD `XDNA 2` (`AIE-ML v2`), Qualcomm `Hexagon v68-v79` (`HVX`+`HMX`), Apple `ANE`, `Hailo-8/10H` | Maillages `2D` de tuiles `VLIW`, `HVX` `1024b` (`103 GMAC/s` `Measured`), moteurs de graphes à palette `LUT16` | **`R3`** (`INT8 -> INT32` à décalage-arrondi exact), **`R1`** (palette `lut16`), **`R5`** (norme spatiale $L_1$ `Hailo`) |
| **5 · `FPGA`, `CGRA` et logique spatiale** | AMD `Kria XCK26` (`117k` `LUT6` + `1,248` `DSP48E2`), `Virtex VU47P` (`9,024` `DSP48E2`), `Artix-7`, `Versal`, Intel `Agilex 7`, Lattice `iCE40`, Efficient `E1` | Tissu `LUT` à `6` entrées + colonnes durcies `DSP48E2` $27 \times 18 \to 45$ bits + `BRAM`/`UltraRAM` | **`R0`** (`BenesLUT6` dans le tissu `LUT`) **simultanément avec `R3`** (empaquetage double voie `2× INT8` sur la totalité des `1,248` `DSP48E2` !) |
| **6 · `DPU` en réseau et enclaves** | NVIDIA `BlueField-3/4` (`DPA` `RISC-V` à `256` fils), AMD `Pensando` (`P4` `TCAM`+`SRAM`), Marvell `OCTEON 10`, AWS `Nitro` | Pipelines de paquets correspondance-action à débit linéaire `400-800 Gbps` et enclaves matérielles | **`R0`** (`BenesLUT6` compilé `1:1` vers des tables correspondance-action `P4`) + **`R5`** (routage tropical à débit linéaire) |
| **7 · Calcul en mémoire (`PIM`)** | `DRAM-PIM` `UPMEM` (`2,560` `DPU` `RISC` `32b` intégrés aux barrettes `DDR4` `DIMM`, `> 2 TB/s`), SK Hynix `GDDR6-AiM`, Samsung `HBM-PIM` | Processeurs de banque `RISC` sans multiplieur (`64 KB` `WRAM`/banque) et `MAC` au niveau des banques | **`R0`/`R1`/`R4`** (`RNS` sans retenue + `BinaryHV` `10,000` bits `XOR+POPCNT` à l'intérieur des banques `DRAM`) |
| **8 · Unités de traitement quantique (`QPU`)** | Ions piégés (`IonQ`, `Quantinuum`), supraconducteurs (`IBM Heron`, `IQM`, `Rigetti`), atomes neutres (`QuEra`, `Pasqal`), photonique (`Quandela`), `D-Wave` | Échantillonnage quantique natif `GPI2`/`CZ`/blocage de Rydberg/`QUBO` | **`R7`** (proposition quantique $z^* \to$ porte témoin numérique entière exacte $C(z^*) = 1$, `H_res = 0`) |
| **9 · Moteurs photoniques classiques tensoriels et `NTT`** | `Q.ANT LENA` (`NPU` photonique analogique `TFLN`), `MZI` Lightmatter, `NTT` optique Optalysys `Etile` | Mélange d'ondes optiques non linéaire, maillages `MZI` de Clements $SU(N)$, Fourier/`NTT` optiques | **`R7`** (proposition optique + résidu numérique itératif $r = b - A\hat{x}$) et **`R4`** (`WDM` à `1` module/longueur d'onde) |
| **10 · Silicium neuromorphique événementiel** | SynSense `Xylo Audio 3`, Intel `Loihi 2` (`Hala Point`), `SpiNNaker2`, BrainChip `Akida` | Cœurs entiers synchrones `CuBa-LIF` (`Xylo`) et maillages asynchrones à impulsions graduées | **`R3`** (`SNN` entier `100%` déterministe sur `Xylo`) et **`R7`** (proposition par impulsion `TTFS` + porte numérique) |
| **11 · Silicium thermodynamique à `p-bit`** | Extropic `X-0`/`Z-1` (bruit thermique de `p-bit`), Normal Computing `CN101` | Relaxation de Boltzmann/Gibbs sous le seuil à $k_B T$ et diffusion d'Ornstein-Uhlenbeck | **`R7`** (proposition d'échantillon de Gibbs en femtojoules filtrée par un contrôle exact d'énergie et de contraintes en entiers) |
| **12 · `TEE` confidentiels et `VPU` `ZKP`/`FHE`** | Intel `TDX`, AMD `SEV-SNP`, NVIDIA `CC`, Fabric `VPU`, Cornami `TruStream`, Ingonyama | Chiffrement matériel de la mémoire + `NTT` sur corps `Goldilocks`/`BabyBear`/`Mersenne31` et `TFHE` | **`R4`** (preuves `ZK-STARK` par `NTT` sur corps premier) et **`R0`** (`BenesLUT6` $\equiv$ réamorçage programmable `TFHE`) |
| **13 · Plateformes de biocalcul / wetware** | FinalSpark `Neuroplatform`, Cortical Labs `CL1` | Organoïdes corticaux vivants / cultures neuronales sur `MEA` `CMOS` | **`R7`** (proposition de réservoir par train d'impulsions biologiques strictement mise en quarantaine derrière `C(z^*) = 1` numérique) |
| **14 · `ISA` vectorielles `CPU` mondiales et `MCU`** | `x86_64` (`AMX`/`AVX-512`), `ARMv9` (`SME2`/`SVE2`), `RISC-V` (`RVA23` `RVV`), `s390x`, `OpenPOWER` (`MMA`), `LoongArch64`, `Cortex-M55` + `Ethos-U55` | Registres vectoriels/matriciels `128-1024b` et `MCU` déterministes `SRAM`/`MRAM` | **`R0`-`R6` + `R8`** (exact au bit sur `11` cibles `840d67d0...` et `Ring R8` `1407af32...`, `0` `ULP`) |

<div id="51-end-to-end-multi-regime-forward-backward-and-ledger-execution-flow" class="anchor-alias" aria-hidden="true"></div>

### 5.1 Flux d'exécution multi-régimes de bout en bout : passe avant, rétropropagation et règlement du grand livre

Dans un système autonome réel à charge mixte combinant pré-remplissage continu de prompts, décodage autorégressif de tokens mono-utilisateur, mises à jour continues des poids en ligne et règlement cryptographique de l'énergie, imposer un unique format numérique sur les quatre phases entraîne de lourdes pénalités en latence, en énergie ou en stabilité numérique. Sous la discipline de sélection numérique à quatre régimes, un cycle unique passe avant, rétropropagation et règlement transite proprement d'une représentation à l'autre sans jamais perdre la reproductibilité bit à bit inter-fournisseurs :

1. **Phase de pré-remplissage (`Batch = 64`, Régime II $\to$ `Ring R8` / `R3`) :** les blocs de contexte entrants s'exécutent sur des arbres `SIMD` `FPU` `[f32; 8]` vectorisés verticalement (`17.79-32.00 µs/tok`, `1.66×-4.75×` plus rapide que `LUT6`) ou sur des Tensor Cores systoliques `INT8 -> FP32` bornés par $K_{\text{tile}} \le 512$ (`8,258,048 < 2^24`, `0` erreur d'arrondi).
2. **Phase de décodage (`Batch = 1` en `DRAM` froide / débordement L2 de `1 MB`, Régime I $\to$ `R0`/`R1`/`Q24`) :** la génération autorégressive d'un seul token bascule vers `Block64-QAT` `JouleBit-LUT6` compressé `69.41×` (`15,108 B` contre `1,048,576 B` en `f32`) ou des dictionnaires sur réseau `E8`, évitant les blocages de bande passante `DRAM` (`1.22×` plus rapide et `1.18×` moins de `measured_j` `TI INA238` sur `Jetson Thor`).
3. **Phase d'optimisation et de rétroaction cinématique (Régime III $\to$ `Ring R8` `f32`/`f64` + `Dot2`) :** les petits gradients rétropropagés ($g \in [10^{-6}, 10^{-4}]$) mettent à jour les moments `AdamW` $v_t = \beta_2 v_{t-1} + (1 - \beta_2)g_t^2 \sim 10^{-15}$ en `IEEE-754` `f32`/`f64` (`256 / 256` coordonnées préservées contre `0 / 256` en `Q24`), tandis que les résidus géométriques fortement mal conditionnés s'exécutent via `Dot2` à `106` bits sans `FMA`.
4. **Phase de règlement thermodynamique du grand livre (Régime IV $\to$ `ExactF64Superaccumulator`) :** les relevés matériels d'énergie de chaque phase, strictement cloisonnés par classe de télémétrie (`measured_j` contre `reported_j` contre `est_j`), se replient dans des superaccumulateurs de Kulisch `[u64; 68]` de `4,352` bits propres à chaque classe (`sum_receipt_joules_exact_kulisch`), garantissant un accord exact à `0.5 ULP` sur les racines de Merkle quelles que soient les permutations de travailleurs distribués.

<div id="52-summary-comparison-against-ideological-single-format-stacks" class="anchor-alias" aria-hidden="true"></div>

### 5.2 Comparaison récapitulative face aux piles idéologiques à format unique

| Critère d'évaluation | Pile `BLAS` non épinglée pure `FP16`/`BF16` | Pile pure virgule fixe `Q24` + ternaire scalaire | Pile réconciliée `waiOS` à quatre régimes + neuf anneaux (`R0`-`R8`) |
|---|---|---|---|
| **Dérive inter-ISA en `ULP` sur `f32`/`f64`** | Dérive de `1-10+ ULP` entre `AVX-512`, `NEON` et les ordonnancements de fils | Évite `f32` en interdisant purement et simplement les `FPU` matérielles | **`0` `ULP` de dérive (`1407af32...`)** sur `10 / 10` `ISA` conformes via arbres verticaux `[f32; 8]` et `Dot2` |
| **Survie des petits gradients `AdamW` ($g = 10^{-6}$)** | `0%` en `FP16` non mis à l'échelle (`< 6e-8`) ; `100%` avec poids maîtres `FP32` | **`0 / 256` (`100%` de soupassement vers `0` en `Q24`)** | **`256 / 256` (`100%` actifs)** en Régime III `f32`/`f64` |
| **Efficacité à `Batch = 1` sous débordement de cache `1 MB` (`Thor`)** | Déborde du cache de niveau 2 de `1 MB` (`65.69 µs`, `1,978.4 µJ` `measured_j` `INA238`) | **`53.67 µs`, `1,677.4 µJ` `measured_j` `INA238` (gain `1.22×` / `1.18×`)** | Achemine automatiquement vers le Régime I `Block64` `LUT6` (`1,677.4 µJ` `measured_j`) |
| **Pré-remplissage à `Batch = 64` / chaud en cache (`Zen 5`)** | Rapide (`~18 µs/tok`), `SIMD` horizontal non déterministe | Lent (`85.09 µs/tok`, `8,490.5 µJ` `reported_j` `RAPL`) | **`17.91 µs/tok`, `1,825.9 µJ` `reported_j` `RAPL` (gain `4.75×` / `4.65×`)** à `0` `ULP` |
| **Utilisation des `DSP48E2` durcis / Tensor Cores** | Utilise les Tensor Cores avec dérive `FP32` non associative (`K > 512`) | **`0 / 1,248` (`0%`) `DSP48E2` utilisés** (`100%` du silicium délaissé) | **`100%` des `DSP48E2` (`2× INT8`) et Tensor Cores (`K_tile <= 512`)** à `H_proc = 0` |
| **Grand livre multi-échelles en joules (`10^-21` à `10^+120 J`)** | Hallucine **`-1.0 J`** par annulation catastrophique | Sature/soupasse (`-5.96e-8 J`, signe et échelle faux) | **Exactement `+2.8709267e-21 J`** (`0.5 ULP` `RNE`, Kulisch `544 B` `100%` associatif) |

---

<div id="6-falsification-criteria-and-open-engineering-boundaries" class="anchor-alias" aria-hidden="true"></div>

## 6. Critères de réfutation et frontières d'ingénierie ouvertes

Chaque affirmation mathématique et microarchitecturale de cette étude est associée à un test concret de réfutation (`NUM-F1` à `NUM-F6`) et à des frontières ouvertes explicites :

| Identifiant du réfutateur | Affirmation mise à l'épreuve | Condition concrète de réfutation | État empirique actuel et frontière ouverte |
|---|---|---|---|
| **`NUM-F1`** · *Parité `Ring R8` sur matériel physique IBM Z `s390x`* | Notre écart `f32` sur `s390x` dans `waiOS-H32` (`3.76e-6`) était un bogue `TCG` de `qemu-s390x 5.1.0`, et le silicium physique `z15`/`z16`/`z17` reproduit `0.9999399566476458` et `Ring R8` `1407af32...` bit pour bit | L'exécution de `h33_float_double_reconciliation_bench` sur matériel natif IBM `LinuxONE` (`z16`/`z17`) produit une divergence `>= 1 ULP` vis-à-vis des `10` autres `ISA` | Bogue `TCG` de l'émulateur isolé ; l'empreinte entière `840d67d0...` concorde déjà sur `s390x` ; le reçu matériel natif `Ring R8` sur `LinuxONE` est planifié |
| **`NUM-F2`** · *Déplacement du point de croisement en cache `LUT6` face à `f32`* | `LUT6` ne bat `f32` `FPU` sur CPU que lorsque les poids `f32` débordent du cache local à faible taille de lot (`Batch = 1..4`) | Sur un modèle `7B-70B` lu à froid depuis la `DRAM` (`4-140 GB` >> `192 MB` `SLC`) à `Batch = 1`, `f32` bat `Block64` `LUT6` en latence ou en joules | Croisement vérifié à l'échelle d'une projection unique de `1.05 MB` (débordement L2 de `1 MB` sur `Thor` contre cache L2 chaud de `32 MB` sur `M3 Ultra`) ; les courbes complètes de croisement `INA238` multi-couches à `70B` demeurent ouvertes |
| **`NUM-F3`** · *Garde systolique $K_{\text{tile}} \le 512$ sur entrées sous-normales / `BF16`* | Les tuiles systoliques `INT8`-dans-`BF16 -> FP32` demeurent exactes (`0` arrondi) pour tous les ordres d'arbres internes dès que $|w|, |x| \le 127$ et $K_{\text{tile}} \le 512$ | Un Tensor Core fournisseur ou un `MXU` de `TPU` tronque les mantisses intermédiaires `FP32` en deçà de `24` bits (par exemple une troncature d'accumulateur non documentée sur `19` bits de type `TF32`) | Exactitude de l'accumulateur `FP32` sur `24` bits démontrée dans `KulischExactFloat.lean` ; un autotest matériel au démarrage injecte le témoin `16,777,216` contre `16,777,217` afin de détecter tout mode à mantisse réduite |
| **`NUM-F4`** · *Enveloppe de dépassement du registre de Kulisch sur `4,352` bits* | `ExactF64Superaccumulator` (`[u64; 68]`) accumule des millions de valeurs ou de produits `f64` finis avec `0` arrondi intermédiaire | Une somme de $> 2^{55}$ termes `f64` maximaux ($\pm 1.798 \times 10^{308}$) fait déborder les `57` bits de garde de retenue au-dessus de $2^{2147}$ | `[u64; 68]` fournit `4,352 - 4,291 = 61` bits hauts de garde et de signe (`> 10^18` additions maximales à `10^308` avant débordement de retenue) ; les entrées non finies `NaN`/`Inf` sont explicitement signalées et rejetées |
| **`NUM-F5`** · *Intégration des fonctions transcendantes `CORE-MATH`* | La reproductibilité binaire inter-`ISA` de `Ring R8` s'étend des noyaux rationnels et de produits scalaires (`+`, `-`, `*`, `/`, `sqrt`, `Dot2`) aux fonctions transcendantes de `Softmax`/`RoPE` | L'appel direct à `f32::exp` ou `f32::sin` de la bibliothèque `std` de la plateforme introduit une dérive de `0.5-2.0 ULP` entre `glibc` et `libSystem` | Les primitives rationnelles, GEMM, `Dot2` et Kulisch de `Ring R8` n'effectuent aucun appel `libm` plateforme ; les portages polynomiaux complets `#![no_std]` à `0.5 ULP` de `CORE-MATH` pour `exp`/`sincos` sont en cours d'intégration |
| **`NUM-F6`** · *Surcoût du taux de rejet des échantillonneurs physiques `R7`* | La proposition-certification `R7` transforme du matériel bruité quantique, photonique ou thermodynamique en moteurs à `H_res = 0` grâce au test numérique $C(z^*) = 1$ | Lorsque le bruit physique de l'appareil pousse la probabilité d'acceptation vers $\Pr[C(z^*) = 1] \to 0$, des propositions répétées dépensent davantage d'énergie qu'une résolution numérique directe dans `R0`-`R4` | Borné par des plafonds `Cinder` en microjoules : si les propositions de l'oracle `R7` échouent au test $C(z^*) = 1$ dans les limites du budget, l'exécution se replie de façon déterministe sur la résolution numérique exacte `R3`/`R4` |

---

<div id="references" class="anchor-alias" aria-hidden="true"></div>

## Références

<ol data-refs>
<li>Open Interface Engineering, "Where Anti-Float Dogma Fails: Reconciling waiOS and JouleDB with the IEEE-754 Float and Double Ecosystems," <code>hardware-invariance</code> Horizon <code>waiOS-H33</code> (<code>crates/waios-rings/src/ieee754_repro.rs</code>), 2026. <a href="/hardware-constellation/">/hardware-constellation/</a></li>
<li>IEEE Computer Society, <i>IEEE Standard for Floating-Point Arithmetic (IEEE Std 754-2019)</i>, New York, July 2019. doi:10.1109/IEEESTD.2019.8766229</li>
<li>A. Sibidanov, P. Zimmermann, and S. Glondu, "The CORE-MATH project," in <i>29th IEEE Symposium on Computer Arithmetic (ARITH)</i>, pp. 26-34, 2022. arXiv:2202.04177.</li>
<li>C. S. Wallace, "A suggestion for a fast multiplier," <i>IEEE Transactions on Electronic Computers</i> EC-13(1), pp. 14-17, 1964; L. Dadda, "Some schemes for parallel multipliers," <i>Alta Frequenza</i> 34, pp. 349-356, 1965.</li>
<li>B. D. Rouhani, R. Zhao, A. More, M. Hall, A. Khodamoradi, S. Deng, D. Choudhary, M. Cornea, E. Dellinger, K. Denolf, et al., "Microscaling data formats for deep learning," Open Compute Project (OCP) specification and <i>arXiv:2310.10537</i>, 2023.</li>
<li>Open Interface Engineering, "Closing the Specification-to-Binary Trust Gap: Zero-Axiom Rust-to-Lean Functional Extraction and Six-Kernel Proof Replay," <code>proofs/WaiosProofs/KulischExactFloat.lean</code>, 2026. <a href="/papers/rust-to-lean-six-kernel-extraction/">/papers/rust-to-lean-six-kernel-extraction/</a></li>
<li>T. Ogita, S. M. Rump, and S. Oishi, "Accurate sum and dot product," <i>SIAM Journal on Scientific Computing</i> 26(6), pp. 1955-1988, 2005. doi:10.1137/030601818</li>
<li>U. W. Kulisch, <i>Computer Arithmetic and Validity: Theory, Implementation, and Applications</i>, 2nd ed., De Gruyter, Berlin, 2013; U. Kulisch and V. Snyder, "The exact dot product as basic tool for long interval arithmetic," <i>Computing</i> 91(3), pp. 307-313, 2011.</li>
<li>B. Hayes, "Third base," <i>American Scientist</i> 89(6), pp. 490-494, 2001.</li>
<li>M. S. Viazovska, "The sphere packing problem in dimension 8," <i>Annals of Mathematics</i> 185(3), pp. 991-1015, 2017; H. Cohn, A. Kumar, S. D. Miller, D. Radchenko, and M. Viazovska, "The sphere packing problem in dimension 24," <i>Annals of Mathematics</i> 185(3), pp. 1017-1033, 2017.</li>
<li>A. Tseng, J. Chee, Q. Sun, V. Kuleshov, and C. De Sa, "QuIP#: Even better LLM quantization with Hadamard incoherence and lattice codebooks," in <i>Proceedings of the 41st International Conference on Machine Learning (ICML)</i>, 2024. arXiv:2402.04396.</li>
</ol>
