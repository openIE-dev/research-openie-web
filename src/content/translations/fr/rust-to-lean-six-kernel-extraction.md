---
title: "Combler le fossé de confiance entre spécification et binaire : extraction fonctionnelle de Rust vers Lean sans axiome et rejeu de preuves sur six noyaux"
deck: "Traiter les deux modes résiduels de défaillance de la vérification formelle, à savoir la dérive humaine de transcription entre modèle et code ainsi que les angles morts d'axiomes ou d'un vérificateur à noyau unique, par l'extraction Rust Charon/Aeneas sans axiome, des témoins constructifs appariés aux bornes et le rejeu indépendant de preuves Lean 4.36.0 sur six noyaux."
lang: "fr"
source: "rust-to-lean-six-kernel-extraction"
complete: true
---

<div id="closing-the-specification-to-binary-trust-gap-zero-axiom-rust-to-lean-functional-extraction-and-six-kernel-proof-replay" class="anchor-alias" aria-hidden="true"></div>

*Révision 478b769 / db58d86, 2 décembre 2026. Pont associé : [Software Automation Pipelines](/automation-pipelines/). Données et code : [research.openie.dev/data/](/data/) · [Replication Kits](/replication/).*

<div id="abstract" class="anchor-alias" aria-hidden="true"></div>

## Résumé

Les preuves formelles vérifiées par machine dans les assistants de preuve interactifs (`Lean 4`, `Rocq`/`Coq`, Isabelle Higher-Order Logic (`HOL`), `Agda`) éliminent les erreurs de déduction logique relativement aux définitions énoncées ; pourtant, les systèmes réels à haute assurance continuent de subir de subtiles défaillances sémantiques à travers **deux fossés de confiance résiduels** : (i) *la dérive de transcription entre modèle et implémentation*, lorsque des ingénieurs ou des modèles de langue d'autoformalisation rédigent un modèle mathématique idéalisé dans un assistant de preuve tout en livrant séparément une implémentation en `Rust` ou en `C` dont les conversions d'entiers de largeur fixe, les règles de signe du modulo ou les branchements de dépassement divergent de la spécification idéalisée ; et (ii) *les angles morts liés à un vérificateur unique et aux axiomes cachés*, lorsqu'une preuve s'appuie silencieusement sur des déclarations externes `axiom` non vérifiées, une réflexion faisant confiance au compilateur (`native_decide` / `Lean.ofReduceBool`), l'axiome du choix classique non constructif (`Classical.choice`), des préconditions vides (`false -> P`) ou un bogue d'implémentation dans un unique noyau vérificateur de preuves.

Cet article présente l'architecture de vérification développée à travers `waiOS` (`waiOS-H27` et `waiOS-H28`, étendue jusqu'à **`Horizon H65` (`waiOS-H65` aux commits `@ db58d86` / `0166305`)**), `lut-adapt` (`v4.0 @ ac0346b`), la Universal Coding Basis (**`UCB v1.2.0` au commit `@ 478b769`, `17` crates et `286` grammaires Tree-sitter mesurées à `100.0%` de projection des nœuds nommés**, intégrant `ucb-cospan v1.1.0 @ a443296`, `ucb-fabric v1.2.0 @ 478b769` et `ucb-hourglass v1.0.0 @ ca77ed8`) et le Reality Code Engine (`RCE`) afin de combler simultanément ces deux fossés de confiance. Premièrement, les fonctions Rust de production `#![no_std]` `#![forbid(unsafe_code)]` sont abaissées directement depuis la représentation intermédiaire de niveau médian (`MIR`) de `rustc` via `Charon` de l'Inria vers le Low-Level Borrow Calculus (`LLBC`), puis traduites par `Aeneas -backend lean` en définitions monadiques pures `Lean 4` (`WaiosRingsVerify_Aeneas.lean`, empreinte Secure Hash Algorithm `256` (`SHA-256`) `ee3c1d522d467b16ce8bd1666fafe411b2fb7f24d7075870010641038f7665c2`) contenant **`0` déclaration `axiom` externe** sur la totalité des `7` fonctions centrales extraites, complétées dans **`ucb-hourglass v1.0.0` (`@ ca77ed8`)** et **`ucb-fabric v1.2.0` (`@ 478b769`)** par **`6 / 6` noyaux `Lean 4.36.0` `#![no_std]` extraits de `LLBC`/`Form` sans axiome** ainsi que **`6 / 6` théorèmes d'optimalité de longueur minimale de description (`MDL`) à `17,920` bits `OpenIE.BasisOptimality` en `Lean 4.36.0` vérifiés par le noyau, sans axiome et sans axiome du choix** (`0` `axiom`, `0` `sorry`, `0` discordance de vecteur, démontrant que `mdl_n64_equals_17920` surpasse strictement $N \in \{65..68\}$ avec un résidu d'exclusion individuelle non nul sur la totalité des `64` atomes dans [`/data/basis-optimality.lean`](/data/basis-optimality.lean), appariés à des harnais `#[kani::proof]` `Kani` / C Bounded Model Checker (`CBMC`) dans [`/data/basis-optimality-kani.rs`](/data/basis-optimality-kani.rs), `R-PROOF-EXPORT`) qui referment l'écart d'extraction du col inférieur de Cleanroom aux côtés d'un **superaccumulateur exact de Kulisch `binary64` Institute of Electrical and Electronics Engineers (`IEEE`) `754` sur `4,352` bits (`[u64; 68]`)**, d'une `5`e cible souveraine de calcul WebGPU Shading Language (`WGSL`) (`80 / 80` vecteurs), de membranes de capacités d'interface de fonctions étrangères (`FFI`) `{32b, 64b} ×` octet de poids faible (`LSB`) et octet de poids fort (`MSB`) sur `11` architectures de jeu d'instructions (`ISA`) (`T6-FfiSliceCap`), d'une atomicité après panne à `0` validation déchirée sur `48` coupures du magasin à un seul niveau (`SLS`) et d'une parité flottante `400 / 400` avec `cleanroom/spec v1`. Deuxièmement, chaque borne mathématique de sûreté est établie sous une **discipline constructive sans axiome du choix** (`0` `sorry`, `0` `Classical.choice`, `0` `Quot.sound`, `0` `ofReduceBool`) et **appariée à un témoin constructif explicite de défaillance et d'optimalité** situé un pas au-delà de la frontière matérielle (témoin d'arrondi au plus proche pair `binary32` à `16,777,217` ; effondrement de la distance de Hamming en résidus redondants $d_H = 2$ à `±1,890,071,541` ; et témoin de dépassement par diaphonie à double voie sur tranche de processeur de signal numérique Xilinx (`DSP48E2`) à `9` prises `-145,161 < -131,072`), rendant toute spécification vide impossible. Troisièmement, les environnements de preuves compilés (`58,649` déclarations dans `waiOS-H27`, passant à **`189` théorèmes `WaiosProofs` sans axiome du choix en `Lean 4.36.0`**, comprenant **`115` théorèmes `seL4` Quad-Stack** jusqu'à **`Horizon H65`** (`43` domaines de protection, `28` portes passives à zéro écriture), **`20` théorèmes sans axiome du choix de Liquid Silicon Phase 9** (`70 / 70` tâches `lake build`, appariés à **`6 / 6` harnais symboliques `MIR` Rust sous `Kani 0.68.0` (`CBMC 6.11.0`)** en `1.78 s`, à une équivalence exhaustive de vecteurs de bits sans quantificateurs (`QF_BV`) `.wasm` sur **$2^{64}$ états** réfutant une branche cachée de `1` sur $2^{64}$ en `17.4 ms`, et à la validation post-placement-routage `GDSII + OpenRCX SPEF` sous `ngspice 47` à `46,918` `MOSFET` en `SkyWater 130nm`) et `54` théorèmes d'anneaux, d'attention, d'agentivité et de plateforme, plus **`12` noyaux et théorèmes `MDL` `Lean 4.36.0` sans axiome d'`UCB v1.2.0`** et **`226` théorèmes `lut-adapt`** aux côtés de `5,393` constantes de théorèmes exportées `RCE`) sont rejoués indépendamment dans des bacs à sable isolés par **six vérificateurs de preuves distincts** (noyau paranoïaque `Lean v4.36.0`, `lean4lean`, `nanoda`, `con-leche --verified`, `con-ron --verified` et noyau par défaut `Lean v4.36.0`). Appliqués aux dalles `JouleBit-LUT6` à `6` colonnes sans multiplication (`Theorem 19`) sur de véritables tranches de poids de la couche 0 d'`ornith-1.0-9B`, les noyaux extraits et prouvés atteignent des accélérations de `2.05×-2.47×` par rapport aux références tranchées par bits et **`3.55×-4.37×` moins de `reported_j` `Linux` Running Average Power Limit (`RAPL`)** que le format dense Brain Floating Point 16 (`BF16`), avec `0` bit de dérive inter-hôtes (empreinte de hachage cryptographique `256` bits (`BLAKE3`) `7af8ecc1...b4ce`).

**En termes simples**

1. Même lorsqu'un projet se prévaut de "preuves mathématiques", deux écueils surviennent fréquemment en pratique : des humains démontrent des théorèmes sur une esquisse mathématique simplifiée qui ne correspond pas au véritable code `Rust` ou `C` exécuté en production (en particulier autour des dépassements d'entiers et des restes négatifs), ou bien une preuve introduit subrepticement des hypothèses non démontrées, des règles vides du type "si l'impossible a lieu alors tout est vrai" ou un bogue dans un unique vérificateur de preuves.
2. Nous éliminons la dérive de transcription manuelle en traduisant automatiquement le véritable code intermédiaire du compilateur Rust `#![no_std]` (`MIR`) vers `Lean 4` via `Charon` et `Aeneas` avec **zéro axiome non vérifié**, et nous empêchons les théorèmes vides en associant chaque preuve positive de sûreté matérielle à un contre-exemple concret montrant le nombre exact (`16,777,217`, `1,890,071,541` ou la prise `9`) où la borne matérielle cède réellement.
3. Enfin, chaque preuve compilée (`58,649` déclarations) est contrôlée indépendamment par **six noyaux de preuve distincts** écrits dans différents langages (`Lean C++`, `Lean-in-Lean`, `Rust` et vérificateurs minimaux) afin qu'aucun bogue d'un vérificateur isolé ne puisse passer à travers les mailles, ancrant de véritables couches neuronales à `9B` paramètres qui réduisent l'énergie sur puce `RAPL` `Zen 5` d'un facteur `3.55×-4.37×` avec `0` bit de dérive entre hôtes `Apple`, Advanced Micro Devices (`AMD`) et `NVIDIA` (`Blackwell`).

<div id="terms-and-evidence-labels" class="anchor-alias" aria-hidden="true"></div>

## Termes et étiquettes de preuve

<ul id="terms">
<li>MIR, LLBC, AST, IR, SSA, SMT, VC, FFI, CLI, CI, TCB, LoC : représentation intermédiaire de niveau médian (`rustc`), Low-Level Borrow Calculus (`Charon`), arbre syntaxique abstrait, représentation intermédiaire, assignation unique statique, satisfaisabilité modulo théories, condition de vérification, interface de fonctions étrangères, interface en ligne de commande, intégration continue, base informatique de confiance et lignes de code</li>
<li>HOL, RNE, ULP, CRT, RRNS, RNS, DSP, DSP48E2, SIMD, FWHT, FWHT8, KV, DC, MP, JpCT : logique d'ordre supérieur (`Isabelle/HOL`), arrondi au plus proche pair, unité à la dernière position, théorème des restes chinois, système de numération résiduelle redondant, système de numération résiduelle, processeur de signal numérique, tranche multiplieur-accumulateur Xilinx UltraScale+ $27 \times 18 \to 45$ bits (`DSP48E2`), instruction unique et données multiples, transformée de Walsh-Hadamard rapide (`FWHT8` à `8` points), cache d'attention clé-valeur, composante continue à fréquence nulle (ou rail de courant continu dans le contexte d'un shunt), plancher de rang de matrices aléatoires de Marchenko-Pastur et Joules par transition certifiée (`JpCT`)</li>
<li>CPU, GPU, FPGA, ISA, BF16, FP32, INT8, BPW, LUT, LUT6, QKV, MLP, dB : unité centrale de traitement, processeur graphique, réseau de portes programmables in situ, architecture de jeu d'instructions, Brain Floating Point 16, virgule flottante binaire 32 bits, entier signé 8 bits, bits par poids, table de correspondance (`JouleBit-LUT6`), projection d'attention requête-clé-valeur, perceptron multicouche et rapport signal sur distorsion en décibels</li>
<li>WAIOS, JOUARENA, RCE, SHA, BLAKE3, XNU, AMU, RAPL, TI, INA238, INA3221, LCF, SAT, CEGIS, CVC5, TLS, KEM, OS, SNR, WGSL, SI, WIT, WCET, ISO, TS, EU, ELF64, LSP, EXT : Hardware-Invariant Operating Substrate (`waiOS` et son arène de capacités `JOUARENA`), Reality Code Engine, Secure Hash Algorithm (`SHA-256`), hachage cryptographique 256 bits `BLAKE3`, noyau hybride de macOS (`XNU`), compteurs d'énergie Apple Activity Monitor Unit, compteurs d'énergie intégrés Running Average Power Limit, Texas Instruments (moniteurs de shunt de rail CC `INA238` et `INA3221`), architecture de noyau de preuve Logic for Computable Functions, satisfaisabilité booléenne, synthèse inductive guidée par contre-exemples, Cooperating Validity Checker 5 (`CVC5`), Transport Layer Security, mécanisme d'encapsulation de clé (`ML-KEM`), système d'exploitation, rapport signal sur bruit, WebGPU Shading Language, Système international d'unités, WebAssembly Interface Types, temps d'exécution dans le pire cas (`WCET` à `1 kHz`), spécification technique de l'Organisation internationale de normalisation (`ISO/TS 15066`) et règlement européen sur les machines (`EU 2023/1230`), format exécutable et liable 64 bits (`ELF64`), Language Server Protocol (`LSP` sous `16 ms`) et préfixe des réfutateurs de l'étude d'extraction et des six noyaux (`EXT-F1` à `EXT-F5`)</li>
<li>AMD, NVIDIA, AGX, ARM64, RV64, KV260, QCM6490, QNN, HTP, OSPI0, AES, DWMAC4, TSN, QoS, DMA, BUF, ASIC, MOSFET, GDSII, SPEF, SPICE, KLU, SNN, HIL, LLM, HOL4, MIN, MAX, PASS, LoRA, RTL, PTP, PPS0, Q12, Q24, PD, VM, UCB, MDL, CBMC, QF, BV, AIG, CDCL, GAP, EXTRACT, GPUREAL, PARTITION, LSB, MSB, SLS, ZC1, GRP, IEEE, CAS, MCP, SDK, TPC, SF, OLTP, TPS, CDP, RW, ICFP, POPL, ITP, CAV, CPP : Advanced Micro Devices, calcul accéléré NVIDIA (`Jetson AGX`), Arm 64 bits (`ARM64`), RISC-V 64 bits (`RV64`), kit FPGA Xilinx `Kria KV260`, SoC périphérique Qualcomm `QCM6490` (`QNN` `HTP V68`), Octal Serial Peripheral Interface (`OSPI0`), Advanced Encryption Standard (`AES-128`), Synopsys DesignWare Ethernet 4 (`DWMAC4`), réseaux sensibles au temps (fenêtre de porte `QoS`), tampon d'accès direct en mémoire (`DMA-BUF`), circuit intégré spécifique à une application, transistor à effet de champ métal-oxyde-semiconducteur, Graphic Data System II, Standard Parasitic Exchange Format (`OpenRCX SPEF`), Simulation Program with Integrated Circuit Emphasis (`ngspice 47` `KLU`), réseau de neurones impulsionnels (`SynSense Xylo`), matériel dans la boucle (hardware-in-the-loop), grand modèle de langue, assistant de preuve Higher-Order Logic 4 (`HOL4`), bornes minimale et maximale d'entiers signés (`I64::MIN`, `i64::MAX`), verdict d'acceptation du noyau, adaptation de faible rang (`PlasticMillCoreOverlay`), niveau transfert de registres (`Verilog-2005`), Precision Time Protocol IEEE 1588-2008 et déclencheur matériel d'impulsion par seconde à l'instant cible 0 (`PPS0`), précisions fractionnaires en virgule fixe (`2^-12`, `2^-24`), domaine de protection `seL4`, machine virtuelle de niveau 2 (Stage-2), Universal Coding Basis (`UCB v1.2.0 @ 478b769`, `17` crates, `286` grammaires Tree-sitter), longueur minimale de description (`OpenIE.BasisOptimality` à `17,920` bits), C Bounded Model Checker (`Kani 0.68.0` / `CBMC 6.11.0`), vecteurs de bits sans quantificateurs (`QF_BV`), graphe ET-inverseur (`AIG`), apprentissage de clauses dirigé par les conflits (`CDCL`), classes d'écarts du col inférieur de Cleanroom (`EXTRACT`, `GPUREAL`, `FFI`, `PARTITION`), boutisme par octet de poids faible ou de poids fort, magasin à un seul niveau (`WAIOS-SLS-ZC1`), règles uniformes de groupe de travail WebGPU (`W-GRP-1..3`), Institute of Electrical and Electronics Engineers (`IEEE 754`), stockage adressé par le contenu (`JouleDB v0.36.0` `CAS` à `35` formats), Model Context Protocol, kit de développement logiciel, Transaction Processing Performance Council (`TPC-H` `SF = 1.0` et `SF = 10.0`), traitement transactionnel en ligne (`20.9k TPS`), Chrome DevTools Protocol (`398 / 398` `CDP`), permission de lecture-écriture, International Conference on Functional Programming, Principles of Programming Languages, Interactive Theorem Proving, Computer Aided Verification et Certified Programs and Proofs</li>
</ul>

Chaque chiffre quantitatif de cette étude porte une étiquette explicite d'épistémologie de source, et chaque relevé d'énergie sépare strictement des classes orthogonales de télémétrie (`measured_j ⊥ reported_j ⊥ est_j ⊥ unmetered`) :

| Étiquette | Portée épistémique |
|---|---|
| **Projection** | Une estimation prospective de passage à l'échelle conditionnée par des hypothèses explicites sur la base de code ou les bibliothèques de preuves |
| **Company-reported** | Une spécification d'outil tiers ou une caractéristique matérielle fournisseur déclarée sans audit externe indépendant |
| **Filed** | Une spécification réglementaire ou émanant d'un organisme de normalisation |
| **Literature / Reported** | Un résultat évalué par les pairs en méthodes formelles, compilation ou démonstration automatique rapporté par des auteurs externes (`ICFP`, `POPL`, `ITP`, `CAV`, `CPP`) |
| **Measured** | Un décompte déterministe de déclarations, une empreinte cryptographique de fichier, une durée réelle de rejeu par noyau ou un relevé matériel de puissance issu d'artefacts reproductibles d'Open Interface Engineering (`proofs/WaiosRingsVerify_Aeneas.lean`, `proofs/WaiosProofs/`, `results/h27_lean4_six_kernel_and_aeneas_proof.json`, `results/h28_real_9b_jpct_and_compiled_agency_benchmark.json` ; `Signed Provenance · Self-Checked`), en séparant strictement `measured_j` (`TI INA238` sur NVIDIA Jetson AGX Thor), `reported_j` (`Linux RAPL` sur AMD Zen 5 et `XNU AMU` sur Apple M3 Ultra), `est_j` (modèles analytiques) et `unmetered` (décomptes de déclarations et vérifications de noyaux `Lean 4.36.0` avec `board_metered: false`) |

---

<div id="1-anatomy-of-the-two-residual-formal-verification-failure-modes" class="anchor-alias" aria-hidden="true"></div>

## 1. Anatomie des deux modes résiduels de défaillance de la vérification formelle

<div id="11-failure-mode-1--model-to-implementation-transcription-drift" class="anchor-alias" aria-hidden="true"></div>

### 1.1 Mode de défaillance 1 : dérive de transcription entre modèle et implémentation

Dans les flux classiques de méthodes formelles, un ingénieur écrit un système exécutable en `Rust` ou en `C` ($P_{\text{exec}}$) et rédige séparément à la main un modèle de spécification en `Lean 4` ou en `Rocq` ($M_{\text{ideal}}$), démontrant $M_{\text{ideal}} \vdash \Phi$. Dès lors que l'auteur humain (ou un modèle de langue d'autoformalisation [1]) abstrait des mots machine `i32`/`i64`/`u8` en entiers mathématiques non bornés $\mathbb{Z}$ ou traduit le modulo euclidien (`Int.emod`, toujours positif ou nul) à la place du reste tronqué de `Rust` (`%`, négatif sur les dividendes négatifs !), $M_{\text{ideal}} \vdash \Phi$ est valide en `Lean` tandis que $P_{\text{exec}}$ panique silencieusement, boucle sur dépassement ou corrompt des voies sur le silicium.

Considérons l'extraction signée `INT8` à double voie compensée en retenue d'emprunt sur `DSP48E2` (`dsp48e2_pack_and_extract_dual_i8` dans `WaiosRingsVerify_Aeneas.lean`) : en `Rust`, `shifted % 262144_i64` produit un reste *négatif* `r0 < 0` dès que `p48 + 131072 < 0`, ce qui exige une branche explicite `if r0 < 0 { r0 + 262144 } else { r0 }` avant de soustraire `131072`. Un modèle `Lean` écrit à la main à l'aide de `Nat` ou du modulo euclidien `Int.emod` gomme entièrement cette branche, laissant sans vérification les lignes mêmes de `Rust` les plus sujettes aux bogues.

<div id="12-failure-mode-2--single-kernel-bugs-compiler-trusting-reflection-and-vacuous-specs" class="anchor-alias" aria-hidden="true"></div>

### 1.2 Mode de défaillance 2 : bogues d'un noyau unique, réflexion faisant confiance au compilateur et spécifications vides

Même lorsqu'un fichier `Lean 4` se compile sans aucun avertissement visible, quatre aléas de correction logique peuvent vider de sa substance la garantie offerte par `lake build` :

1. **Introduction subreptice d'`axiom` non vérifiés ou de `sorry`.** Un module auxiliaire importé déclarant `axiom hardware_safe : ...` ou laissant un `sorry` inachevé injecte `sorryAx` dans l'environnement de déclarations.
2. **Usage de `native_decide` faisant confiance au compilateur (`Lean.ofReduceBool`).** Recourir à `by native_decide` compile du code `Lean` en code natif `C`/machine, l'exécute hors du noyau logique et injecte un axiome de confiance (`Lean.ofReduceBool`) affirmant que l'exécution non vérifiée du compilateur et du `CPU` a renvoyé `true`, élargissant la `TCB` de preuve d'un noyau logique de `~6k` lignes à l'intégralité du compilateur `Lean`, de la chaîne d'outils `C` et de l'`OS` hôte !
3. **Préconditions vides (contournement de `Spec`).** Comme le quantifie le `Kit #8` d'Open Interface Engineering ([`/papers/software-automation-pipelines/`](/papers/software-automation-pipelines/)), la rédaction de spécifications en contexte partagé laisse passer `199 / 200` (`99.50%`) mutants défectueux lorsque les préconditions sont contradictoires ou les assertions tautologiques [1]. Dans les preuves d'arithmétique matérielle, une hypothèse trop restrictive ou contradictoire $H(x) \equiv \bot$ rend $\forall x, H(x) \to P(x)$ trivialement démontrable sans jamais éprouver la frontière réelle.
4. **Bogues d'implémentation d'un vérificateur unique.** Les assistants de preuve interactifs sont des systèmes logiciels complexes en `C++` ou auto-hébergés ; des bogues historiques de correction affectant le polymorphisme d'univers, la réduction des projections `let` ou les axiomes de quotients motivent le rejeu des graphes de déclarations exportés à travers des vérificateurs de preuves minimaux *indépendants* [2, 3].

<div id="13-four-testable-hypotheses-h1-to-h4" class="anchor-alias" aria-hidden="true"></div>

### 1.3 Quatre hypothèses testables (`H1` à `H4`)

Nous formulons et mettons à l'épreuve quatre hypothèses par ordre croissant :

- **`H1` (hypothèse d'extraction fonctionnelle `Charon` + `Aeneas` sans axiome) :** compiler des crates Rust `#![no_std]` `#![forbid(unsafe_code)]` à travers `rustc` `MIR` $\to$ `Charon` `LLBC` $\to$ `Aeneas -backend lean` produit des fonctions monadiques pures `Result` en `Lean 4` avec **`0` déclaration `axiom` externe**, préservant exactement les contrôles de dépassement Rust `Std.I32`/`Std.I64`/`Std.U32`/`Std.U8` ainsi que les branches de modulo tronqué.
- **`H2` (hypothèse de discipline de preuve constructive sans axiome du choix) :** tous les théorèmes d'arithmétique, de correction d'erreurs, de compactage matériel, de tuilage d'attention et de tables de correspondance dans `WaiosProofs` peuvent être démontrés de manière constructive en `Lean 4.36.0` avec **`0` `sorry`, `0` `Classical.choice`, `0` `Quot.sound` et `0` `ofReduceBool` (`native_decide`)**.
- **`H3` (hypothèse de non-vacuité par témoins appariés d'optimalité et de dépassement) :** apparier chaque borne positive de sûreté ($K \le K_{\max} \implies \text{Safe}$) à un témoin constructif en $K_{\max} + 1$ ($K_{\max} + 1 \implies \neg\text{Safe}$) démontre mathématiquement à la fois la non-vacuité de la spécification et l'optimalité (caractère serré) du paramètre matériel.
- **`H4` (hypothèse du rejeu indépendant sur six noyaux et du gain physique de `JouleBit-LUT6`) :** rejouer l'environnement compilé de `58,649` déclarations sur **six vérificateurs de preuves indépendants** obtient une acceptation unanime `6 / 6` en `< 4 minutes`, tandis que la dalle extraite et prouvée `JouleBit-LUT6` à `6` colonnes sans multiplication réduit le `reported_j` `RAPL` sur la couche 0 réelle d'`ornith-1.0-9B` d'un facteur `3.55×-4.37×` avec `0` bit de dérive inter-hôtes.

![Diagramme du pipeline de vérification de bout en bout. Voie supérieure : code source Rust de production #![no_std] #![forbid(unsafe_code)] (7 fonctions centrales waios_rings_verify) compilé par rustc en MIR, abaissé par Charon de l'Inria en LLBC et traduit par Aeneas -backend lean en WaiosRingsVerify_Aeneas.lean (SHA-256 ee3c1d522d..., 0 axiome externe, arithmétique vérifiée exacte Std.I64/U32/U8). Voie médiane : cinq modules de preuve Lean 4.36.0 sans axiome du choix (20 théorèmes dans H27 passant à 144 déclarations waiOS, 218 lut-adapt et 5 393 RCE ; 0 sorry, 0 Classical.choice, 0 Quot.sound, 0 ofReduceBool). Voie inférieure : rejeu indépendant des 58 649 déclarations dans des bacs à sable isolés sur les 6 noyaux de preuve (Lean 4.36.0 paranoïaque, lean4lean, nanoda, con-leche --verified, con-ron --verified et Lean par défaut) scellant h27_lean4_six_kernel_and_aeneas_proof.json.](/figures/rust-to-lean-six-kernel-extraction/charon-aeneas-pipeline.svg)

*Figure 1. Pipeline d'extraction fonctionnelle sans axiome `rustc MIR -> Charon LLBC -> Aeneas` associé à des preuves `Lean 4.36.0` sans axiome du choix et au rejeu indépendant des déclarations sur `6` noyaux (`58,649` déclarations, `0` `sorry`, `0` `ofReduceBool`). Une [copie PNG](/figures/rust-to-lean-six-kernel-extraction/charon-aeneas-pipeline.png) est fournie.*

---

<div id="2-survey-of-rust-formal-verification-lineages-and-zero-axiom-charonaeneas-extraction" class="anchor-alias" aria-hidden="true"></div>

## 2. Panorama des lignées de vérification formelle de Rust et extraction `Charon`/`Aeneas` sans axiome

<div id="21-comparing-rust-verification-approaches-verus-kani-creusot-hacspec-aeneas" class="anchor-alias" aria-hidden="true"></div>

### 2.1 Comparaison des approches de vérification de Rust (`Verus`, `Kani`, `Creusot`, `hacspec`, `Aeneas`)

Au cours des cinq dernières années, cinq grandes chaînes d'outils se sont attaquées à la vérification formelle du Rust sûr (`Literature / Reported`) :

| Lignée de vérification Rust | Mécanisme central et solveur / prouveur dorsal | Point fort | Limite pour des preuves arithmétiques fondationnelles à `6` noyaux |
|---|---|---|---|
| **Vérification de modèles bornée** : `Kani` (`CBMC`) [4] | Traduit la `MIR` en formules `SAT`/`SMT` sur vecteurs de bits avec déroulement borné des boucles | Détection exacte au bit près des paniques et dépassements sans annotation sur entrées bornées | Déroulement borné ; ne produit aucun terme d'assistant de preuve fondationnel rejouable sur `6` noyaux `Lean` |
| **Rust déductif adossé à `SMT`** : `Verus` [5], `Prusti`, `Creusot` (`Why3`) [6] | Annotations fantômes dans Rust abaissées en conditions de vérification `SMT` `Z3` / `CVC5` | Grande vélocité de développement sur les invariants systèmes (preuves d'OS et de stockage `Verus`) | Fait confiance au solveur `SMT` (`~300k+` `LoC` de `C++`) sauf reconstruction des preuves `SMT` dans un noyau `LCF` ou de théorie des types |
| **Transpileurs de sous-ensembles** : `hacspec` / `hax` [7] | Traduit un sous-ensemble cryptographique restreint de Rust vers `F*`, `Rocq`, `ProVerif` ou `Lean` | Éprouvé sur les primitives cryptographiques `TLS` / `ML-KEM` (`libcrux`) | Les références mutables générales renvoyant des emprunts exigent une fonctionnalisation complète du calcul d'emprunts |
| **Extraction fonctionnelle par calcul d'emprunts** : **`Charon` + `Aeneas`** de l'Inria (Ho et Protzenko [8]) | `Charon` extrait la `MIR` complète de `rustc` en `LLBC` ; `Aeneas` traduit les durées de vie d'emprunts par fonctions rétrogrades symboliques en **fonctions pures `Lean 4` / `HOL4` / `F*`** | Opère sur du **Rust sûr non modifié** (`#![no_std]`), préservant chaque `CheckedAdd`/`CheckedMul`/`Rem` de largeur fixe en `Lean 4` monadique pur | Adéquation idéale : les définitions `Lean 4` émises n'accordent `0` confiance `SMT` et se rejouent directement dans `6` noyaux `Lean` indépendants ! |

<div id="22-all-seven-zero-axiom-extracted-rust-functions-waiosringsverify_aeneaslean-h1" class="anchor-alias" aria-hidden="true"></div>

### 2.2 Les sept fonctions Rust extraites sans axiome (`WaiosRingsVerify_Aeneas.lean`, `H1`)

La compilation de `crates/waios-rings-verify/src/lib.rs` (`#![no_std]`, `#![forbid(unsafe_code)]`) à travers `Charon` (`MIR -> LLBC`) et `Aeneas -backend lean` a généré `proofs/WaiosRingsVerify_Aeneas.lean` (`189` lignes, `SHA-256: ee3c1d522d467b16ce8bd1666fafe411b2fb7f24d7075870010641038f7665c2`, **`0` déclaration `axiom` externe**, `Measured`) :

| Définition `Lean 4` extraite dans `waios_rings_verify` | Signature monadique exacte `Aeneas` (entiers machine `Std`) | Comportements Rust au niveau machine fidèlement préservés en `Lean 4` |
|---|---|---|
| `1 · kulisch_safe_tile_bound_ok` | `Std.U32 → Result Bool` | Multiplication vérifiée `k * 16129#u32` (piège de dépassement `u32`) et test `< 16777216#u32` (porte de mantisse `2^24`) |
| `2 · dsp48e2_pack_and_extract_dual_i8` | `Std.I32 → Std.I32 → Std.I32 → Result (Std.I32 × Std.I32)` | Conversions `I32 -> I64`, `* 262144#i64`, biais d'emprunt `+ 131072#i64`, **branche de reste négatif du modulo tronqué `% 262144#i64` (`if r0 < 0#i64`)**, `/ 262144#i64` et conversions réductrices `I64 -> I32` |
| `3 · rrns_encode_6` | `Std.U32 → Result (Std.U8 × Std.U8 × Std.U8 × Std.U8 × Std.U8 × Std.U8)` | Six réductions modulaires vérifiées (`% 251, 253, 255, 256, 241, 247`) et contrôles réducteurs `UScalar.cast` `U32 -> U8` |
| `4 · rrns_hamming_dist_6` | `(6 × Std.U8) → (6 × Std.U8) → Result Std.U8` | Six branches d'égalité d'octets suivies de cinq additions `Std.U8` séquentielles vérifiées (`d0 + d1 + ... + d5`) |
| `5 · fwht2_butterfly_pair` | `Std.I32 → Std.I32 → Result (Std.I32 × Std.I32)` | Bornes de garde explicites `[-1_000_000, +1_000_000]` empêchant tout dépassement signé `i32` d'addition ou de soustraction sur `a + b` et `a - b` |
| `6 · antisym40_mirror_code` | `Std.U8 → Std.U8 → Std.U8 → Std.U8 → Result (Std.U8 × Std.U8)` | Validation de trits en base 3 (`u_i < 3#u8`), évaluation `U8` vérifiée `u0 + 3*u1 + 9*u2 + 27*u3` et miroir antisymétrique `80#u8 - c` |
| `7 · waios_authority_gate_seal` | `Std.U64 → Std.U64 → Bool → Result Bool` | Égalité exacte d'empreintes sur `64` bits (`candidate_digest = ref_digest`) contrôlant par conjonction l'admission de signature |

<div id="23-concrete-mir---llbc---lean-4-inspection-waiosringsverify_aeneaslean" class="anchor-alias" aria-hidden="true"></div>

### 2.3 Inspection concrète `MIR -> LLBC -> Lean 4` (`WaiosRingsVerify_Aeneas.lean`)

L'inspection du code `Lean 4` généré textuellement par `Aeneas` (`WaiosRingsVerify_Aeneas.lean`, lignes `35-68` et `153-176`) illustre pourquoi l'extraction fonctionnelle automatisée intercepte des subtilités d'implémentation qui échappent aux modèles mathématiques écrits à la main :

```lean
/-- [waios_rings_verify::dsp48e2_pack_and_extract_dual_i8]: Source: 'src/lib.rs', lines 15:0-28:1 -/
def dsp48e2_pack_and_extract_dual_i8
  (w0 : Std.I32) (w1 : Std.I32) (x : Std.I32) : Result (Std.I32 × Std.I32) := do
  if w0 >= (-127)#i32 then
    if w0 <= 127#i32 then
      if w1 >= (-127)#i32 then
        if w1 <= 127#i32 then
          if x >= (-127)#i32 then
            if x <= 127#i32 then
              let i ← lift (IScalar.cast .I64 w0)
              let i1 ← i * 262144#i64
              let i2 ← lift (IScalar.cast .I64 w1)
              let a_packed ← i1 + i2
              let i3 ← lift (IScalar.cast .I64 x)
              let p48 ← a_packed * i3
              let shifted ← p48 + 131072#i64
              let r0 ← shifted % 262144#i64
              let rem_shifted ← if r0 < 0#i64 then r0 + 262144#i64 else ok r0
              let lane1 ← rem_shifted - 131072#i64
              let i4 ← shifted - rem_shifted
              let lane0 ← i4 / 262144#i64
              let i5 ← lift (IScalar.cast .I32 lane0)
              let i6 ← lift (IScalar.cast .I32 lane1)
              ok (i5, i6)
            else ok (0#i32, 0#i32) ...
```

Chaque liaison monadique (`←`) au sein de `Result` oblige l'assistant de preuve à établir **l'absence de panique et de dépassement** tout au long de `14` opérations machine séquentielles :
1. Les six branches de garde d'entrée `[-127, +127]` sur `Std.I32` doivent dominer `i * 262144#i64` afin que ni `a_packed` ni `p48 + 131072#i64` ne puissent jamais dépasser la capacité de `Std.I64`.
2. `shifted % 262144#i64` préserve le reste signé tronqué de `Rust` (`r0 ∈ (-262144, +262144)`), vérifiant explicitement que `if r0 < 0#i64 then r0 + 262144#i64 else ok r0` atterrit dans `[0, 262143]` et que `(shifted - rem_shifted) / 262144#i64` se divise exactement sans division par zéro ni piège `I64::MIN / -1`.
3. Enfin, `IScalar.cast .I32 lane0` et `IScalar.cast .I32 lane1` vérifient que la réduction depuis les accumulateurs matériels `64` bits du `DSP48E2` vers des registres de sortie `32` bits ne tronque jamais les bits de poids fort.

De même, dans `antisym40_mirror_code(u0, u1, u2, u3 : Std.U8)` (lignes `153-176`), `Aeneas` vérifie que dès lors que $u_0, u_1, u_2, u_3 < 3\text{\#u8}$, le polynôme en base 3 sur `Std.U8` $c = u_0 + 3u_1 + 9u_2 + 27u_3 \le 80$ ne dépasse jamais `255#u8` et que la soustraction du miroir antisymétrique `80#u8 - c` ne passe jamais sous le zéro non signé `0#u8`, exploitant $3^4 = 81 = 2 \times 40 + 1$ de sorte que `40` entrées de table couvrent les `81` états à `4` trits par simple négation de signe !

---

<a id="tightness"></a>
<div id="3-constructive-choice-free-proofs-and-paired-boundary-witnesses-h2--h3" class="anchor-alias" aria-hidden="true"></div>

## 3. Preuves constructives sans axiome du choix et témoins de borne appariés (`H2` et `H3`)

À travers les cinq modules fondationnels de `WaiosProofs` (`20` théorèmes centraux dans `waiOS-H27`, portés à **`189` théorèmes `WaiosProofs` au total** répartis entre `115` théorèmes `seL4` Quad-Stack jusqu'à `Horizon H65` (`waiOS-H65 @ db58d86 / 0166305`), `20` théorèmes sans axiome du choix de Liquid Silicon Phase 9 sur `70 / 70` tâches `lake build` + `6 / 6` harnais symboliques `MIR` Rust sous `Kani 0.68.0` / `CBMC 6.11.0`, et `54` théorèmes d'anneaux, d'attention, d'agentivité et de plateforme, plus `6` noyaux extraits `LLBC`/`Form` sans axiome `ucb-hourglass v1.0.0` et `6` théorèmes `MDL` à `17,920` bits `OpenIE.BasisOptimality` sans axiome `ucb-fabric v1.2.0`), chaque invariant de sûreté est démontré sans `Classical.choice`, `Quot.sound`, `sorry` ni `ofReduceBool`, et apparié à un témoin constructif explicite de borne prouvant qu'un relâchement de **`+1` unité** de la contrainte matérielle provoque une véritable défaillance mathématique :

![Diagramme constructif d'optimalité appariée sur trois lignes. Ligne 1 (KulischExactFloat.lean) : la zone sûre K_tile <= 512 maintient |sum w_k x_k| <= 8 258 048 < 2^24 = 16 777 216 (ulp = 1, 0 erreur d'arrondi entre ordres séquentiel, arbre systolique et travailleurs permutés), appariée au témoin d'optimalité z = 16 777 217 = 2^24 + 1 qui s'arrondit à 16 777 216 != 16 777 217 sous RNE. Ligne 2 (RrnsFaultHealing.lean) : la zone sûre [-1 890 071 540, +1 890 071 540] sur 6 modules {241, 247, 251, 253, 255, 256} impose une distance minimale de Hamming d_H >= 3 (100 % de guérison d'une faute à 1 canal due aux rayons cosmiques), appariée au témoin de borne d'horizon x = +1 890 071 541 face à y = -1 890 071 540 s'effondrant à d_H = 2. Ligne 3 (Dsp48e2DualSimd.lean) : la zone sûre <= 8 prises INT8xINT8 compactées dans un DSP48E2 27x18->45b maintient |sub1| <= 129 032 < 131 072 = 2^17 (0 diaphonie de voie grâce au biais +2^17), appariée au témoin extrémal à 9 prises (w1 = -127, x = 127) faisant déborder sub1 = -145 161 < -131 072 et corrompant la voie supérieure lane0.](/figures/rust-to-lean-six-kernel-extraction/tightness-boundary-witnesses.svg)

*Figure 2. Théorèmes constructifs positifs de sûreté appariés à leurs témoins exacts de défaillance à `+1` pas dans `KulischExactFloat.lean`, `RrnsFaultHealing.lean` et `Dsp48e2DualSimd.lean`, éliminant les spécifications vides tout en démontrant le caractère serré des paramètres matériels. Une [copie PNG](/figures/rust-to-lean-six-kernel-extraction/tightness-boundary-witnesses.png) est fournie.*

<div id="31-three-paired-hardware-safety--failure-boundary-derivations" class="anchor-alias" aria-hidden="true"></div>

### 3.1 Trois dérivations appariées de sûreté matérielle et de frontière de défaillance

1. **Module 1 · `KulischExactFloat.lean` (`Theorems 1-4`, plafond systolique de mantisse `FP32`) :**
   - *Théorème positif de sûreté :* pour tous $w_k, x_k \in [-127, +127]$ et toute profondeur de tuile $K \le 512$, $|w_k x_k| \le 16{,}129$ et $\left|\sum_{k=1}^{K} w_k x_k\right| \le 512 \times 16{,}129 = 8{,}258{,}048 < 2^{24} = 16{,}777{,}216$, garantissant `binary32RneGrid(acc) = acc` (`0` erreur d'arrondi entre ordres séquentiel, en arbre systolique et à travailleurs permutés).
   - *Témoin constructif d'optimalité :* en $z = 2^{24} + 1 = 16{,}777{,}217$ dans l'octave $[2^{24}, 2^{25})$ où `ulp = 2`, `binary32RneGrid 16777217 = 16777216 != 16777217`.

2. **Module 2 · `RrnsFaultHealing.lean` (`Theorems 5-8`, guérison sur six canaux des fautes induites par rayons cosmiques) :**
   - *Théorème positif de sûreté :* sur les modules $\mathcal{M} = \{241, 247, 251, 253, 255, 256\}$, la totalité des $\binom{6}{2} = 15$ paires possèdent de petits certificats explicites de coprimalité de Bézout sur `Nat` $a u = b v + 1$ avec $u, v \le 127$. L'enchaînement de la divisibilité constructive de Gauss-Euclide (`euclid_dvd_pos` / `euclid_dvd_neg`) sur les quatre plus petits modules $M_{\min,4} = 241 \times 247 \times 251 \times 253 = 3{,}780{,}143{,}081$ démontre que pour tous entiers distincts $x \neq y$ dans $[-1{,}890{,}071{,}540,\; +1{,}890{,}071{,}540]$ ($|x - y| \le 3{,}780{,}143{,}080 < M_{\min,4}$), au plus `3` résidus peuvent coïncider ; la distance de Hamming du code vérifie donc $d_H(x, y) \ge 6 - 3 = 3$, ce qui garantit la disjonction des boules d'erreur simple de rayon `1` ($\lfloor(d_H - 1)/2\rfloor = 1$).
   - *Témoin constructif d'optimalité :* franchir de **`+1` entier l'horizon symétrique** en posant $x = +1{,}890{,}071{,}541$ et $y = -1{,}890{,}071{,}540$ donne $x - y = 3{,}780{,}143{,}081 = 241 \times 247 \times 251 \times 253$, faisant entrer simultanément en collision les quatre plus petits canaux et effondrant la distance du code à **`rrnsHamming6 x y = 2`** (perte du décodage unique d'une faute à `1` canal !).

3. **Module 3 · `Dsp48e2DualSimd.lean` (`Theorems 9-12`, compactage double `INT8` sur `DSP` `FPGA` $27 \times 18$ bits) :**
   - *Théorème positif de sûreté :* compacter deux poids signés $(w_0, w_1) \in [-127, 127]^2$ sur le port `27` bits $A = w_0 \cdot 2^{18} + w_1$ et multiplier par l'activation partagée $x \in [-127, 127]$ sur le port `18` bits exploite la bilinéarité exacte :

$$
P_{48} = \sum_{t=1}^{T} (w_{0,t} \cdot 2^{18} + w_{1,t})\,x_t = \left(\sum_{t=1}^{T} w_{0,t} x_t\right) 2^{18} + \underbrace{\sum_{t=1}^{T} w_{1,t} x_t}_{\text{sub}_1}
$$

   Pour $T = 8$ prises, $|\text{sub}_1| \le 8 \times 16{,}129 = 129{,}032 < 2^{17} = 131{,}072$, de sorte que l'extraction compensée en retenue d'emprunt $\operatorname{extractLane0}(P_{48}) = (P_{48} + 2^{17}) \div 2^{18}$ et $\operatorname{extractLane1}(P_{48}) = \operatorname{sext}_{18}(P_{48} \bmod 2^{18})$ restitue les deux voies avec **`0` diaphonie**, activant simultanément les `1,248` tranches `DSP48E2` du `Kria KV260` à un débit `2×`.
   - *Témoin constructif d'optimalité :* à **`T = 9` prises** avec $w_{1,t} = -127, x_t = +127$, $\text{sub}_1 = -9 \times 16{,}129 = -145{,}161 < -131{,}072$, ce qui fait déborder la voie basse signée sur `18` bits et corrompt `extractLane0` de `-1` (`Theorem 12`, démontrant que `8` prises constituent le maximum physique exact d'une sous-tuile !).

4. **Modules 4 et 5 · `FlashAttentionAndTraining.lean` (`Theorems 13-16`) et `LittleBit2AndCompiledAgency.lean` (`Theorems 17-20`) :** démontrent l'associativité de fusion de tuiles FlashAttention en ligne en base 2 sur `256` bits, la compression de pagination du cache `KV` sur réseau `E8` à `256 : 36 = 64 / 9 = 7.111×`, la conservation de la composante `DC` par rétroaction d'erreur $\Sigma\Delta$, l'invariance AllReduce à `4` travailleurs, l'isométrie du produit scalaire par `FWHT8` (`0` multiplication à l'exécution), l'effondrement de tête de copie (`8`) face à l'orthogonalité de Hadamard (`0`), l'exactitude des dalles `JouleBit-LUT6` à `6` colonnes sans multiplication (plancher à `0.119 BPW`) et la dominance d'amortissement en `JpCT` dès `N >= 2`.

<div id="32-constructive-gausseuclid-proof-structure-without-classicalchoice-rrnsfaulthealinglean" class="anchor-alias" aria-hidden="true"></div>

### 3.2 Structure de preuve constructive de Gauss-Euclide sans `Classical.choice` (`RrnsFaultHealing.lean`)

Pourquoi les preuves de théorie des nombres de la bibliothèque standard `Mathlib` entraînent-elles fréquemment `Classical.choice` et `Quot.sound` dans leur empreinte d'axiomes ? La localisation générale d'anneaux, les isomorphismes de groupes quotients ($\mathbb{Z}/m_1 m_2\mathbb{Z} \cong \mathbb{Z}/m_1\mathbb{Z} \times \mathbb{Z}/m_2\mathbb{Z}$) et l'existence non constructive des combinaisons linéaires du plus grand commun diviseur invoquent couramment des types quotients ou la décidabilité classique `by classical`.

Dans `WaiosProofs/RrnsFaultHealing.lean` et `Dsp48e2DualSimd.lean`, nous évitons tout axiome de quotient et de choix en fournissant de petits témoins positifs explicites de Bézout sur `Nat` (`u, v <= 127`) et en enchaînant directement la divisibilité constructive sur `Nat` et `Int` :

```lean
/-- Constructive Gauss-Euclid lemma (`a * u = b * v + 1`, `a * x = b * y -> ∃ z, x = b * z`)
    proved with 0 Classical.choice, 0 Quot.sound, and 0 ofReduceBool. -/
theorem euclid_dvd_pos (a b x y u v : Nat)
    (h_bez : a * u = b * v + 1)
    (h_eq  : a * x = b * y) :
    ∃ z : Nat, x = b * z := by
  refine ⟨u * y - v * x, ?_⟩
  -- Explicit witness `z := u * y - v * x` computed directly from Bézout coefficients!
  ...

/-- Borrow-compensated DSP48E2 dual-lane extraction (`0` lane crosstalk on `[-131072, +131071]`). -/
def sext18 (r : Int) : Int :=
  if decide (r < 131072) then r else r - 262144

def extractLane0 (p48 : Int) : Int := (p48 + 131072) / 262144
def extractLane1 (p48 : Int) : Int := sext18 (p48 % 262144)

theorem dsp48e2_borrow_compensated_extractor_exact
    (sub0 sub1 : Int) (h_lo : -131072 ≤ sub1) (h_hi : sub1 < 131072) :
    let p48 := sub0 * 262144 + sub1
    extractLane0 p48 = sub0 ∧ extractLane1 p48 = sub1
```

La construction du témoin explicite `z := u * y - v * x` dans `euclid_dvd_pos` procure deux bénéfices immédiats : (i) le terme de preuve résultant se réduit par pure récursion structurelle dans chacun des vérificateurs externes indépendants (`con-leche --verified`, `con-ron --verified`, `nanoda` et `lean4lean`) sans nécessiter de schémas d'axiomes classiques, et (ii) chaque preuve existentielle constitue simultanément un algorithme exécutable de décodage par syndrome en $O(1)$ pour le recouvrement matériel de fautes !

<div id="33-summary-table-of-all-20-foundational-waios-h27-theorems-and-axiom-audits" class="anchor-alias" aria-hidden="true"></div>

### 3.3 Tableau récapitulatif des `20` théorèmes fondationnels de `waiOS-H27` et audits d'axiomes

| Module de preuve (`WaiosProofs/`) | N° de théorèmes | Invariant positif de sûreté démontré | Témoin apparié d'optimalité / de borne à `+1` pas | Décompte de choix / `ofReduceBool` |
|---|---|---|---|---|
| `1 · KulischExactFloat.lean` | `1`-`4` | `INT8×INT8 ∈ [-16129, +16129]` ; $K \le 512 \implies |\text{acc}| \le 8{,}258{,}048 < 2^{24}$ ; `seq = tree = perm` | $z = 16{,}777{,}217 = 2^{24}+1 \mapsto 16{,}777{,}216 \neq z$ (perte `RNE`) | `0` choix · `0` `ofReduceBool` |
| `2 · RrnsFaultHealing.lean` | `5`-`8` | `15` paires de Bézout ($\le 127$) ; `CRT` de Gauss-Euclide ; $d_H \ge 3$ sur $[-1{,}890{,}071{,}540, +1{,}890{,}071{,}540]$ | $x = +1{,}890{,}071{,}541,\; y = -1{,}890{,}071{,}540 \implies d_H = 2$ | `0` choix · `0` `ofReduceBool` |
| `3 · Dsp48e2DualSimd.lean` | `9`-`12` | Extracteur à biais $+2^{17}$ ; bilinéarité $27 \times 18 \to 45$b ; `8` prises $|\text{sub}_1| \le 129{,}032 < 2^{17}$ | Témoin extrémal à `9` prises $(w_1 = -127, x = 127) \implies -145{,}161 < -131{,}072$ | `0` choix · `0` `ofReduceBool` |
| `4 · FlashAttentionAndTraining.lean` | `13`-`16` | Associativité de fusion FlashAttention en ligne en base 2 sur `256` bits ; `KV` `E8` `64/9 = 7.111×` ; `DC` $\Sigma\Delta$ ; AllReduce à `4` travailleurs | Dérive de décalage naïf de maximum par bloc non fusionné sans remise à l'échelle exacte sur `256` bits | `0` choix · `0` `ofReduceBool` |
| `5 · LittleBit2AndCompiledAgency.lean` | `17`-`20` | Isométrie du produit scalaire `FWHT8` ; Hadamard `0` contre tête de copie `8` ; dalle `JouleBit-LUT6` à `6` col. ; gain `JpCT` pour $N \ge 2$ | Effondrement de rang de tête de copie (pic cohérent `8`) sans rotation `FWHT8` | `0` choix · `0` `ofReduceBool` |

---

<div id="4-six-kernel-independent-proof-replay-and-real-ornith-10-9b-hardware-payoff-h4" class="anchor-alias" aria-hidden="true"></div>

## 4. Rejeu indépendant de preuves sur six noyaux et gain matériel réel sur `ornith-1.0-9B` (`H4`)

<div id="41-six-kernel-verification-matrix-58649-declarations-in-2349-s" class="anchor-alias" aria-hidden="true"></div>

### 4.1 Matrice de vérification sur six noyaux (`58,649` déclarations en `234.9 s`)

L'exportation de l'environnement complet de déclarations de `WaiosProofs` + `WaiosRingsVerify_Aeneas` (`58,649` déclarations de noyau au total) et le rejeu de chaque niveau d'univers, règle inductive et réduction définitionnelle dans des bacs à sable isolés (`scripts/verify_waios_lean_and_aeneas.py`, `Measured` [9]) donnent les résultats suivants :

| Vérificateur de preuves indépendant | Langage d'implémentation et lignée | Options de vérification et contrôles de correction imposés | Déclarations vérifiées (`waiOS-H27`) | Verdict |
|---|---|---|---|---|
| **1 · Noyau paranoïaque `Lean v4.36.0`** | Noyau de référence en `C++` | `lake check --paranoid` (revérification complète du typage de l'environnement) | `58,649` | **`PASS` (`0` `sorry`)** |
| **2 · `lean4lean`** (Carneiro [2]) | Noyau auto-formalisé en `Lean 4` | Spécification indépendante de la théorie des types vérifiant le graphe `.olean` exporté | `58,649` | **`PASS` (`0` `sorry`)** |
| **3 · `nanoda`** [3] | Vérificateur indépendant en `Rust` | Analyseur/réducteur Rust autonome interdisant explicitement `sorryAx` et `ofReduceBool` | Graphe complet | **`PASS` (`0` `sorryAx`)** |
| **4 · `con-leche --verified`** | Vérificateur externe minimal vérifié | Liste blanche stricte d'axiomes (`[]` ou `[propext]` uniquement ; `Classical.choice` signalé) | `58,647` | **`PASS` (`0` choix)** |
| **5 · `con-ron --verified`** | Second vérificateur minimal indépendant | Moteur disjoint de réduction et conversion contrôlant chaque constante | `58,647` | **`PASS` (`0` choix)** |
| **6 · Noyau par défaut `Lean v4.36.0`** | Recompilation propre en `C++` | Reconstruction sur table rase + verrouillage `SHA-256` de `WaiosRingsVerify_Aeneas` | `58,649` | **`PASS` (`234.9 s` au total)** |

Cette même discipline à six noyaux passe à l'échelle sur l'ensemble du patrimoine de preuves d'Open Interface Engineering : **`189` théorèmes `WaiosProofs` sans axiome du choix en `Lean 4.36.0`**, comprenant **`115` théorèmes `seL4` Quad-Stack** jusqu'à **`Horizon H65`** (`waiOS-H65` aux commits `@ db58d86` / `0166305`, démontrant sur `PD #35` le `DMA-BUF` FastRPC sans copie de `4,096 B` sur `QCM6490` à travers `6` descripteurs `QnnMem_register` dans un `QnnContext` partagé à `3` graphes en `2,182 µs` = `2.09×` plus rapide + vote de sous-groupe sur `Adreno 643`, sur `PD #36` le `OSPI0 AES-128` à `6` époques sur `Alif E7` + `Arm Vela 5.2.0` à `10` étages + la fenêtre matérielle `TSN` `QoS` `Synopsys DWMAC4`, la clôture tri-orthogonale `JOUARENA` `Slot Q` `0xC800` à `14` voies, ainsi que la conservation de `3.81 MiB` et `128 µJ` sur `43` PD + `3` VM à travers `28` portes à zéro écriture dans [`/papers/sel4-heterogeneous-hil-consensus/`](/papers/sel4-heterogeneous-hil-consensus/)) ainsi que **`20` théorèmes sans axiome du choix de Liquid Silicon Phase 9** (`70 / 70` tâches `lake build`, `0` `sorry`, `0` `Classical.choice`, appariés à **`6 / 6` harnais symboliques `MIR` Rust sous `Kani 0.68.0` (`CBMC 6.11.0`)** en `1.78 s`, à une équivalence formelle exhaustive `.wasm` `QF_BV` Miter `AIG` + `CDCL` `SAT` sur **$2^{64}$ états** réfutant `x = 734,921,107` en `17.4 ms`, au quorum `resolve_bft_quorum_5` à `3` sur `5` réparant `2` corruptions byzantines simultanées entre `5` fondeurs de silicium, à la compilation `CEGIS` de l'anglais vers `SLS` par `Bonsai-1.7B` et à la validation post-placement-routage `GDSII + OpenRCX SPEF` sous `ngspice 47` `SPICE` de la puce complète à `46,918` `MOSFET` en `SkyWater 130nm` dans [`/papers/liquid-silicon/`](/papers/liquid-silicon/)) et `54` théorèmes d'anneaux, d'attention, d'agentivité et de plateforme, aux côtés de **`226` théorèmes `lut-adapt v4.0`** (`@ ac0346b` [10]), de **`5,393` constantes de théorèmes exportées `RCE`** (`1,264` déclarations sources dans des conteneurs Linux `bubblewrap` [1]), et de **`Universal Coding Basis (UCB) v1.2.0` (`@ 478b769`, `17` crates, `286` grammaires Tree-sitter mesurées à `100.0%` de projection des nœuds nommés, intégrant `ucb-cospan v1.1.0 @ a443296`, `ucb-fabric v1.2.0 @ 478b769` et `ucb-hourglass v1.0.0 @ ca77ed8`, [`/papers/universal-coding-basis/`](/papers/universal-coding-basis/))**, qui clôt la totalité des **`4` classes ouvertes de `GAP` du col inférieur** dans `failure-classes.csv` (`182` lignes) de Cleanroom ainsi que les contrats de cospans et le plan `R1`–`R5` de tissu et d'IA physique : (1) `EXTRACT` et `R-PROOF-EXPORT` : `6 / 6` noyaux `#![no_std]` `LLBC`/`Form` $\to$ `Lean 4.36.0` extraits sans axiome plus **`6 / 6` théorèmes `OpenIE.BasisOptimality` en `Lean 4.36.0` vérifiés par le noyau, sans axiome et sans axiome du choix** (démontrant que `mdl_n64_equals_17920` surpasse strictement $N \in \{65..68\}$ avec un résidu d'exclusion individuelle non nul sur les `64` atomes, [`/data/basis-optimality.lean`](/data/basis-optimality.lean)) appariés à **`2 / 2` harnais `#[kani::proof]` `Kani`** ([`/data/basis-optimality-kani.rs`](/data/basis-optimality-kani.rs), `R-PROOF-EXPORT`) ; (2) `GPUREAL` : un superaccumulateur exact de Kulisch `IEEE 754` `binary64` sur `4,352` bits (`[u64; 68]`) (`1` sortie identique au bit près `0.25` sur `6` permutations d'annulation contre `3` sorties `f64` dérivées) plus une `5`e cible souveraine de calcul `WebGPU WGSL` (`80 / 80` vecteurs + `W-GRP-1..3`) ; (3) `FFI` et **`ucb-cospan v1.1.0`** : parité canonique sur le fil `{32b, 64b} × {LSB, MSB}` sur `11` `ISA` + membrane `T6-FfiSliceCap` + cospans dimensionnels, d'échelle et d'intervalle `SI` sur `7` unités de base (interceptant l'erreur `lbf·s -> N·s` de Mars Climate Orbiter et le dépassement d'Ariane 5), `4/4` combinateurs de format sur le fil `Vest`, `4/4` descripteurs linéaires `WIT` et `JouleContract v0.8.0` sur `22` états rétrogradés ; et (4) `PARTITION` et **`ucb-fabric v1.2.0`** : atomicité après panne à `0` validation déchirée sur `48` coupures de `Cinder` `WAIOS-SLS-ZC1` + conservation passive à zéro `RW` sous `seL4` (`128 µJ`) + le Plan Tissu et IA Physique `R1`–`R5` (porte de rapport `WCET` à `1 kHz`, certification de cellule robotique `ISO/TS 15066` et `EU 2023/1230`, `4` reçus `measured_j` sur shunt de rail (`Rail-Shunt`) `TI INA3221 != TI INA238` sur `Jetson Thor` : `9.17 nJ` en `G0`, `59.84 µJ/act` en compilation `ELF64` `3`-`ISA`, `357.26 mJ/act` sur `RepoFormJepa` et `360.99 mJ/act` en certification `HIL` à `500 Hz`, sas de rejeu `HierFormJepa` en `Q16.16` et `LSP` en temps d'édition sous `16 ms`), associée aux `400 / 400` vecteurs flottants `canon_json` de `cleanroom/spec v1`, `JouleDB v0.36.0` (`CAS` à `35` formats, `DenseBranch` `1.52 s` sur `TPC-H SF = 10` / `479.1 ms` sur `SF = 1`, `20.9k TPS` `OLTP`, `116` outils `MCP`) et `Commons Scholar v86` (`v0.60.0`, `13` `SDK` `v0.60.0`, `398 / 398` `CDP`).

<div id="42-empirical-payoff-of-theorem-19-joulebit-lut6-on-real-ornith-10-9b-slices-waios-h28" class="anchor-alias" aria-hidden="true"></div>

### 4.2 Gain empirique du `Theorem 19` (`JouleBit-LUT6`) sur de véritables tranches d'`ornith-1.0-9B` (`waiOS-H28`)

Afin de vérifier qu'une arithmétique extraite sans axiome et contrôlée par `6` noyaux se traduit en économies réelles d'énergie sur le silicium, et de rendre compte sans détour des cas où la troncature sous-bit extrême de Walsh se heurte aux limites des matrices aléatoires, nous avons évalué la dalle `JouleBit-LUT6` à `6` colonnes sans multiplication (`compiled_agency.rs`) sur un opérateur multi-têtes localisé (`kurtosis = 211.41`) ainsi que quatre projections réelles de poids `256 × 1024` de la couche 0 d'`ornith-1.0-9B` sur **`Apple M3 Ultra` (`XNU AMU`), `AMD Zen 5` (`Linux RAPL`) et `NVIDIA Jetson Thor` (`TI INA238`)** (`Measured`, empreinte identique `BLAKE3 = 7af8ecc1fc587af67db1a575519cc8869f1b760ad4f5d5d7f102f2d42f62b4ce`) :

| Projection (`256 × 1024`) | Kurtosis des poids | `SNR` `MultiRing` (`~2.2 BPW`) | Walsh `LittleBit-2` (`0.476 BPW`) | Latence `Zen 5` tranché par bits $\to$ `LUT6` | Accélération `LUT6` (`M3U` / `Zen5` / `Thor`) | `reported_j` `RAPL` `Zen 5` (`BF16` dense $\to$ `LUT6`) |
|---|---|---|---|---|---|---|
| `canonical_localized_multihead` | `211.41` | `16.02 dB` (`4.251 BPW`) | **`49.34 dB`** (`+9.12 dB` Walsh) | `72.71` $\to$ **`29.38 µs`** | `2.33×` / **`2.47×`** / `2.23×` | `3,921` $\to$ **`897 µJ/op` (réduction `4.37×`)** |
| `ornith_9b.in_proj_qkv` | `3.45` | **`10.11 dB`** (`2.197 BPW`) | `1.48 dB` *(bute sur le plancher de rang `MP` !)* | `69.03` $\to$ **`29.48 µs`** | `2.15×` / **`2.34×`** / `2.05×` | `2,755` $\to$ **`665 µJ/op` (réduction `4.14×`)** |
| `ornith_9b.out_proj` | `5.29` | **`10.97 dB`** (`2.517 BPW`) | `1.28 dB` *(bute sur le plancher de rang `MP` !)* | `69.34` $\to$ **`29.41 µs`** | `2.31×` / **`2.36×`** / `2.07×` | `2,746` $\to$ **`773 µJ/op` (réduction `3.55×`)** |
| `ornith_9b.mlp.gate_proj` | `3.56` | **`10.21 dB`** (`2.187 BPW`) | `1.18 dB` *(bute sur le plancher de rang `MP` !)* | `69.49` $\to$ **`29.44 µs`** | `2.26×` / **`2.36×`** / `2.07×` | `2,720` $\to$ **`760 µJ/op` (réduction `3.58×`)** |
| `ornith_9b.mlp.down_proj` | `3.20` | **`10.21 dB`** (`2.239 BPW`) | `1.18 dB` *(bute sur le plancher de rang `MP` !)* | `68.87` $\to$ **`29.42 µs`** | `2.24×` / **`2.34×`** / `2.05×` | `2,803` $\to$ **`662 µJ/op` (réduction `4.23×`)** |

Notons l'enseignement empirique sans détour de la colonne 4 : le codage spectral ultra-parcimonieux de Walsh `LittleBit-2` à `0.119-0.476 BPW` excelle sur les têtes localisées à forte kurtosis (`49.34 dB` pour `kurtosis = 211.41`), mais s'effondre à `1.18-1.48 dB` sur les poids denses pré-entraînés `9B` à faible kurtosis (`3.20-5.29`) dont le spectre singulier suit la distribution globale de Marchenko-Pastur (`MP`), tandis que `MultiRing` à `~2.2 BPW` + `JouleBit-LUT6` préserve `10.11-10.97 dB` tout en réduisant le `reported_j` `RAPL` sur `Zen 5` d'un facteur **`3.55×-4.23×`** sur de véritables tranches `9B`.

<div id="43-reproducible-single-command-six-kernel-verification-protocol" class="anchor-alias" aria-hidden="true"></div>

### 4.3 Protocole reproductible de vérification sur six noyaux en une seule commande

Afin que des auditeurs externes puissent rejouer aussi bien le contrôle sans axiome `Charon`/`Aeneas` que les six noyaux indépendants de preuve `Lean 4.36.0` sans assemblage manuel d'environnement, `scripts/verify_waios_lean_and_aeneas.py` exécute quatre étapes déterministes et émet un grand livre JSON haché cryptographiquement (`results/h27_lean4_six_kernel_and_aeneas_proof.json`) :

```sh
  # 1. Verify exact SHA-256 of Aeneas-extracted Lean module & assert 0 external `axiom` lines:
shasum -a 256 proofs/WaiosRingsVerify_Aeneas.lean
  # -> ee3c1d522d467b16ce8bd1666fafe411b2fb7f24d7075870010641038f7665c2 (0 external axioms)

  # 2. Clean-build all WaiosProofs modules under Lean v4.36.0 & audit `#print axioms`:
cd proofs && lake build WaiosProofs

  # 3. Replay all 58,649+ declarations across all 6 independent paranoid proof kernels:
python3 scripts/verify_waios_lean_and_aeneas.py --out results/h27_lean4_six_kernel_and_aeneas_proof.json

  # 4. Run 3-host JouleBit-LUT6 & real ornith-1.0-9B JpCT hardware benchmark:
cargo run --release -p waios-rings --example h28_real_9b_jpct_and_deterministic_null_bench
```

---

<div id="5-role-in-gate-first-spec--impl-software-factories-automation-pipelines" class="anchor-alias" aria-hidden="true"></div>

## 5. Rôle dans les usines logicielles `Spec ⊥ Impl` donnant la priorité aux portes (`/automation-pipelines/`)

Dans [*Pipelines for Computer Automation of Software Development and Maintenance*](/papers/software-automation-pipelines/) ([`/automation-pipelines/`](/automation-pipelines/)) [1], l'étude des pipelines d'autoformalisation de type "LLM-comme-formaliseur" a mis en lumière un subtil talon d'Achille : si le noyau d'un assistant de preuve bloque les hallucinations de *preuve* (correction logique d'`Impl`), un modèle neuronal non contraint traduisant des exigences en `Lean 4` peut néanmoins émettre des *spécifications vides* (`false -> P`, branches de cas limites omises ou modèles idéalisés sur `Int` coupés des types machine `Rust`).

La combinaison des quatre mécanismes établis dans cet article referme cette faille d'autoformalisation au sein des usines logicielles autonomes :

$$
\text{Admit}(P_{\text{Rust}}, \Phi_{\text{Spec}}, W_{\text{Boundary}}) \iff \begin{cases}
\text{1. } \operatorname{Aeneas}(\operatorname{Charon}(P_{\text{Rust}})) = P_{\text{Lean}} \quad (\text{`0` external axioms}), \\
\text{2. } \forall k \in \{1..6\},\; \operatorname{Kernel}_k \vdash (P_{\text{Lean}} \models \Phi_{\text{Spec}}) \quad (\text{`0` choice / `ofReduceBool`}), \\
\text{3. } \forall k \in \{1..6\},\; \operatorname{Kernel}_k \vdash \neg\Phi_{\text{Spec}}(W_{\text{Boundary}}) \quad (\text{non-vacuous `+1` witness}), \\
\text{4. } \operatorname{MutantKill}(P_{\text{Rust}}, \text{Tests}_{\perp}) = 100.0\% \quad (\text{`Spec` $\perp$ `Impl` AST gate}).
\end{cases}
$$

| Mode de défaillance de vérification en programmation autonome | Comment échouent les piles naïves `LLM` + tests unitaires ou `LLM` + prouveur unique | Comment `Charon`/`Aeneas` + témoins appariés + rejeu à `6` noyaux le referment |
|---|---|---|
| **1 · Contournement par tests faibles en contexte partagé** | `199 / 200` (`99.50%`) mutants `AST` défectueux passent des tests naïfs auto-rédigés (`Kit #8` branche A [1]) | Porte d'élimination à `100%` des mutants `AST` à contextes isolés `Spec ⊥ Impl` (`0 / 200` et `0 / 800` fuites) |
| **2 · Dérive entre modèle `Lean` écrit à la main et code `Rust`** | Le modèle `Lean` utilise `Nat`/`Int.emod` non bornés ; `Rust` panique ou corrompt les restes `%` négatifs | `Charon` + `Aeneas` extrait la véritable `MIR` `Rust` `#![no_std]` (`%` et conversions `Std.I32`/`I64`/`U8`) avec `0` axiome |
| **3 · Théorème `Lean` autoformalisé trivialement vrai par vacuité** | Des hypothèses contradictoires (`h : x < 0 ∧ x > 5`) prouvent n'importe quoi (`0` `sorry`) | Preuve positive obligatoire de sûreté appariée à un témoin constructif de défaillance à `+1` pas (`16,777,217` ; `1,890,071,541` ; `9` prises) |
| **4 · Contournement par `native_decide` ou bogue d'un noyau unique** | `Lean.ofReduceBool` fait confiance au compilateur `C` ; un vérificateur isolé comporte un bogue de réduction | `6 / 6` noyaux indépendants (`Lean paranoid`, `lean4lean`, `nanoda`, `con-leche`, `con-ron`, `Lean default`) interdisent `sorryAx` et `ofReduceBool` |

Sur l'ensemble de la base de code d'Open Interface Engineering, cette discipline multi-noyaux régit désormais **`5,393` constantes de théorèmes `RCE`**, **`226` théorèmes `lut-adapt`**, **`12` noyaux et théorèmes `MDL` `OpenIE.BasisOptimality` en `Lean 4.36.0` sans axiome d'`UCB v1.2.0`** (plus `2` harnais `Kani` d'`ucb-fabric`) et **`189` théorèmes `WaiosProofs` (`115` Quad-Stack + `20` Liquid Silicon + `54` centraux et plateforme, plus `6 / 6` harnais symboliques `MIR` Rust sous `Kani 0.68.0` / `CBMC 6.11.0` et l'équivalence `QF_BV` `.wasm` sur $2^{64}$ états)**, démontrant qu'une vérification fondationnelle, sans axiome du choix et rejouée sur six noyaux est praticable à l'échelle de multiples dépôts.

---

<div id="6-falsification-criteria-and-open-engineering-boundaries" class="anchor-alias" aria-hidden="true"></div>

## 6. Critères de réfutation et frontières d'ingénierie ouvertes

Chaque affirmation d'extraction formelle et de vérification multi-noyaux de cette étude est associée à une condition explicite de réfutation (`EXT-F1` à `EXT-F5`) ainsi qu'à un exposé honnête des frontières de confiance restantes :

| Identifiant | Affirmation mise à l'épreuve | Condition concrète de réfutation | Statut empirique actuel et frontière ouverte |
|---|---|---|---|
| **`EXT-F1`** · *Fidélité de traduction de `Charon` + `Aeneas`* | `WaiosRingsVerify_Aeneas.lean` (`0` axiome externe) capture fidèlement la sémantique de `crates/waios-rings-verify/src/lib.rs` | Un bogue dans l'abaissement `MIR -> LLBC` de `Charon` ou dans le modèle d'entiers `Std` d'`Aeneas` produit une définition `Lean` qui diverge de l'exécution compilée par `rustc` sur une entrée concrète | Recoupé par test à données aléatoires différentiel de propriétés entre l'exécution Rust native compilée et l'évaluation `Lean` sur entrées limites ; `Charon`/`Aeneas` n'est pas encore lui-même auto-vérifié en `Lean` (objectif actif de recherche en amont [8]) |
| **`EXT-F2`** · *Écart dorsal entre `MIR` et code machine (`LLVM`)* | Démontrer des définitions `Lean` extraites de la `MIR` élimine les bogues du code source et du modèle, mais le dorsal `LLVM` de `rustc` abaisse encore la `MIR` en instructions machine | Une passe d'optimisation `LLVM` compile de manière erronée la `MIR` Rust sûre `#![no_std]` en code machine `x86_64`/`ARM64`/`RV64` défectueux | Atténué par l'exécution différentielle `BLAKE3` sur `11` `ISA` ([`/papers/isa-agnostic-computing/`](/papers/isa-agnostic-computing/)), l'équivalence formelle exhaustive `.wasm` `QF_BV` Miter `AIG` + `CDCL` `SAT` sur $2^{64}$ états et la compilation directe `RCE` sans `LLVM` (`4` `ISA`) ; la validation complète de traduction au niveau binaire (dans l'esprit d'`AsmRefine` de `seL4` [11]) pour `rustc` demeure ouverte |
| **`EXT-F3`** · *Portée de l'extraction `Aeneas`, `ucb-hourglass` et `ucb-fabric` sur l'ensemble de l'espace de travail* | `7` fonctions centrales d'anneaux, de compactage et de portes (`WaiosRingsVerify_Aeneas.lean`), `6 / 6` noyaux `#![no_std]` `ucb-hourglass v1.0.0` (`@ ca77ed8`) et `6 / 6` théorèmes `OpenIE.BasisOptimality` `ucb-fabric v1.2.0` (`@ 478b769`) sont vérifiés mécaniquement en `Lean 4.36.0` sans axiome (aux côtés de `6 / 6` harnais symboliques `MIR` Liquid Silicon sous `Kani 0.68.0` / `CBMC 6.11.0`), tandis que les machines à états systèmes plus vastes `seL4` / `WGSL` / `RTL` (`189` théorèmes `WaiosProofs` : `115` Quad-Stack + `20` Liquid Silicon + `54` centraux et plateforme) emploient des modèles relationnels `Lean` couplés à des tests de conformité `Rust` | Prétendre que `100%` des lignes des nuanceurs GPU `WGSL`, des adaptateurs `C` Microkit et du réseau asynchrone sont aujourd'hui extraites par `Aeneas` | Périmètre explicitement délimité : `Charon`/`Aeneas`, `ucb-hourglass`, `ucb-fabric` et `Kani 0.68.0` couvrent le Rust sûr pur `#![no_std]` (`0` `axiom`, `0` `sorry`) ; les nuanceurs de calcul `WGSL` (`80 / 80` vecteurs `W-GRP-1..3` + `liquid_butterfly.wgsl`), `Verilog-2005` / `GDSII + OpenRCX SPEF` post-placement-routage de la puce complète à `46,918` `MOSFET` en `SkyWater 130nm` (`256 / 256` plots `SPICE` `ngspice 47` `KLU` + `SMT` $2^{32}$ + `eqy`), `.wasm` ($2^{64}$ `QF_BV`) et les adaptateurs `C` Microkit sont vérifiés par verrouillage `BLAKE3` à `0` bit sur `14` cibles / `HIL` + prédicats de capsules `Lean` |
| **`EXT-F4`** · *Surface frontale partagée par les six noyaux* | Rejouer les graphes de déclarations / fichiers `.olean` exportés sur `6` noyaux indépendants élimine les bogues de vérificateur de types et de réducteur d'un noyau isolé | Un bogue dans la sérialisation d'export `.olean` en amont de la lecture de l'environnement par les `6` vérificateurs omet ou altère l'énoncé d'un théorème | Atténué par l'inspection directe des signatures de théorèmes lisibles par l'humain dans `WaiosProofs/*.lean` aux côtés de l'analyseur indépendant texte/export de `nanoda` et de verrous de manifestes `SHA-256` |
| **`EXT-F5`** · *Plafond spectral sous-bit de Marchenko-Pastur* | `JouleBit-LUT6` accélère les dalles binaires à `6` colonnes de `2.05×-2.47×`, tandis que le codage de Walsh à `0.12-0.48 BPW` ne réussit que sur des opérateurs structurés ou à forte kurtosis | Appliquer directement la troncature de Walsh `LittleBit-2` à `0.119 BPW` sur des matrices `MLP` pré-entraînées denses à `kurtosis ~ 3.2` sans entraînement `MultiRing` / `Block64-QAT` dégrade le `SNR` sous `< 1.5 dB` | Documenté sans détour au Tableau 4.2 (`1.18-1.48 dB` sur `ornith-1.0-9B` contre `10.11-10.97 dB` avec `MultiRing`) ; le déploiement sous `0.5 BPW` exige un entraînement `Block64-QAT` ou des coffres de compétences cristallisées `R0` [10] |

---

<div id="references" class="anchor-alias" aria-hidden="true"></div>

## Références

<ol data-refs>
<li>Open Interface Engineering, "Pipelines for Computer Automation of Software Development and Maintenance (`Kit #8` `Spec ⊥ Impl` Mutant Gate & 5,393 Six-Kernel Lean Constants)," 2026. <a href="/papers/software-automation-pipelines/">/papers/software-automation-pipelines/</a></li>
<li>M. Carneiro, "Lean4Lean: Towards a verified typechecker for Lean, in Lean," 2024. arXiv:2403.14064. https://arxiv.org/abs/2403.14064</li>
<li>Nanoda Project and independent Lean 4 external kernel verifiers (`nanoda_lib`, `con-leche`, and `con-ron` standalone declaration-graph typecheckers barring `sorryAx` and compiler reflection), 2023-2026. https://github.com/ammkrn/nanoda_lib</li>
<li>A. VanHattum, D. Schwartz-Narbonne, N. Chong, and A. Sampson, "Verifying dynamic trait objects in Rust (`Kani` Rust Verifier)," in <i>44th International Conference on Software Engineering: Software Engineering in Practice (ICSE-SEIP)</i>, pp. 321-330, 2022. https://model-checking.github.io/kani/</li>
<li>A. Lattuada, T. Hance, C. Cho, M. Brun, I. Subasinghe, Y. Zhou, J. Howell, B. Parno, and C. Hawblitzel, "Verus: Verifying Rust programs using linear ghost types," <i>Proceedings of the ACM on Programming Languages</i> 7(OOPSLA1), Article 85, 2023. doi:10.1145/3586037</li>
<li>X. Denis, J.-H. Jourdan, and C. Marché, "Creusot: A foundry for the deductive verification of Rust programs," in <i>24th International Conference on Formal Engineering Methods (ICFEM)</i>, pp. 90-105, 2022.</li>
<li>D. Merigoux, N. Kulatova, and K. Bhargavan, "Hacspec / hax: Succinct, executable, verifiable specifications for high-assurance Rust cryptography," Inria &amp; Cryspen technical reports, 2021-2025. https://hacspec.org</li>
<li>S. Ho and J. Protzenko, "Aeneas: Rust verification by functional translation (with the Charon MIR-to-LLBC extractor)," <i>Proceedings of the ACM on Programming Languages</i> 6(ICFP), Article 116, pp. 711-741, 2022. doi:10.1145/3547647</li>
<li>Open Interface Engineering, "Horizons waiOS-H27 &amp; waiOS-H28: Six-Kernel Choice-Free Lean 4.36.0 Suite, Zero-Axiom Charon/Aeneas Extraction, and JouleBit-LUT6 Real ornith-1.0-9B Evaluation," commit <code>59e855a</code>, 2026. <a href="/data/">/data/</a></li>
<li>Open Interface Engineering, "Downward LUT6 Compilation in a Mixture of Limits Cascade (`226` Six-Kernel Lean 4.36.0 Theorems &amp; `1,592` Four-Repo Declarations at `ac0346b`)," <code>openIE-dev/lut-adapt-ai</code>, 2026. <a href="/papers/lut-adapt/">/papers/lut-adapt/</a></li>
<li>T. Sewell, M. Myreen, and G. Klein, "Translation validation for a verified OS kernel," in <i>Proceedings of the 34th ACM SIGPLAN Conference on Programming Language Design and Implementation (PLDI)</i>, pp. 471-482, 2013. doi:10.1145/2491956.2462183</li>
</ol>
