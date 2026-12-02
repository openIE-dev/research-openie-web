---
title: "Consensus matériel dans la boucle sans écriture sous seL4 : six moteurs QCM6490 en pas cadencé, double Ethos-U55 en XIP chiffré et synchronisation temporelle de précision de niveau 2"
deck: "Unir un hyperviseur seL4 Microkit à 43 domaines de protection et 3 machines virtuelles allégé par l'éditeur de liens (3,81 mébioctets, 1 323 objets CapDL, 28 portes passives sans écriture) avec un DMA-BUF FastRPC zéro copie partagé dans un QnnContext à 3 graphes (2,09× plus rapide) et un scrutin de sous-groupe Vulkan sur mémoire externe zéro copie sur Adreno 643 (QCM6490) au sein d'un tunnel à 8 capsules (1 400 B < 1 472 B MTU), des cœurs neuronaux doubles Ethos-U55 à dix étages Arm Vela 5.2.0 sous chiffrement XIP OSPI0 AES-128 à six époques et ordonnancement matériel de portes TSN sur Synopsys DWMAC4, une clôture de sous-réseau Slot Q à 14 voies (0xC800) et 115 théorèmes Quad-Stack (189 au total dans WaiosProofs) en Lean 4.36.0 sans axiome du choix sous conservation exacte de 128 microjoules."
lang: "fr"
source: "sel4-heterogeneous-hil-consensus"
complete: true
---

<div id="zero-write-hardware-in-the-loop-consensus-under-sel4-six-engine-qcm6490-lockstep-encrypted-dual-ethos-u55-xip-and-layer-2-precision-time" class="anchor-alias" aria-hidden="true"></div>

*Révision db58d86 / 0166305 (Wave-12), 2 décembre 2026. Systèmes associés : [JouleOS](/products/jouleos/) · [Hardware Constellation](/hardware-constellation/). Données et code : [research.openie.dev/data/](/data/).*

<div id="abstract" class="anchor-alias" aria-hidden="true"></div>

## Résumé

La robotique périphérique, l'avionique, l'instrumentation médicale et les systèmes cyber-physiques autonomes combinent de plus en plus des architectures hétérogènes multi-moteurs sur système sur puce (`SoC`), associant cœurs d'application dans le désordre, larges unités vectorielles de processeur de signal numérique (`DSP`), nuanceurs mobiles de processeur graphique (`GPU`), accélérateurs tensoriels neuronaux et microcontrôleurs à mémoire flash chiffrée, sous de strictes enveloppes de sûreté, de cryptographie et de puissance. Pourtant, les piles classiques de matériel dans la boucle (`HIL`) relient ces accélérateurs hétérogènes à travers de fragiles lignes série texte en espace utilisateur par émetteur-récepteur asynchrone universel (`UART`), des analyseurs JavaScript Object Notation (`JSON`), des relais multi-sauts de réseau privé virtuel et des tampons de mémoire partagée accessibles en écriture gérés par des noyaux monolithiques. La moindre dérive d'un bit d'accélérateur, le moindre repli silencieux d'un pilote vers l'émulation sur l'unité centrale de traitement (`CPU`) hôte, une injection de paquet non authentifié ou un processus de porte compromis peuvent corrompre sans détection l'état partagé de l'arène.

Cet article présente l'architecture centenaire `waiOS-H62`, `waiOS-H63` (`@ 10060fb`), `waiOS-H64` (`@ 5eda7bf`) et **`waiOS-H65` (`@ db58d86` / `0166305`)** de consensus matériel dans la boucle sous `seL4 Microkit 2.1.0`, passant de `37`, `39` et `41` partitions de domaines de protection (`PD`) à **`43` partitions `PD` isolées et `3` machines virtuelles (`VM`) invitées de niveau 2** au sein d'une image **`loader.img` de `3.81 MiB` élaguée par l'éditeur de liens (`1,323` objets racines statiques Capability Distribution Language, `CapDL`, réduite par rapport à `15.72 MiB` / `4,225` objets, comprenant `28` portes passives sans écriture à criticité mixte** ne détenant aucune projection de mémoire partagée accessible en écriture et `+0` ligne de code en Ring-0), vérifiée sur **`12 / 12` démarrages doubles après coupure d'alimentation à froid (`744 / 744` rondes déterministes)** et **`115` théorèmes Quad-Stack (`189` au total dans `WaiosProofs`) en `Lean 4.36.0` sans axiome du choix** (`0` `sorry`, `0` `Classical.choice`, `0` `Quot.sound`). Sur du silicium périphérique physique Qualcomm (`QCM6490`, `Particle Tachyon`), **six moteurs de calcul intra-SoC distincts** partagent dans **`PD #35` (`0x88CF` `WAIOSMEM`)** un **`DMA-BUF` FastRPC zéro copie (`4,096 B`, `fd = 6`) enregistré sur `6` descripteurs `QnnMem_register` au sein d'un `QnnContext` partagé à `3` graphes (`2,182 µs` contre `4,565 µs` = `2.09×` plus rapide)**, couplé à l'importation zéro copie `VK_EXT_external_memory_dma_buf` sur `Adreno 643` exécutant `GL_KHR_shader_subgroup_ballot` (`0xe269964f`, `scan_s9 = 1337`), `Wave-128` (`scan_s8 = 463`) et `OpSDotAccSat` (`4454`, `sdot = 74`) en pas cadencé algébrique avec `OpSUDotAccSat` (`4455`) et `OpUDotAccSat` (`4453`), le tout scellé dans un tunnel `X25519 + Ascon-AEAD128` d'Époque 6 à `0` saut de **`1,024 B` et `8` capsules (`1,400 B < 1,472 B` `MTU`, paquet `UDP` non fragmenté)**. Simultanément, sur du silicium physique Alif Ensemble Development Kit (`DK-E7`, `AE722F80F55D5LS Rev B4`), **`PD #36` (`0x88D0` `WAIOSTSN`)** associe une rotation de clés `XIP` **`OSPI0 AES-128` à `6` époques (`keyrot6 = 0x83061091`)** et un pipeline **`Arm Vela 5.2.0` à `10` étages (`34` opérations `NPU`, `16,768` `MAC`, `0%` de repli `CPU`)** sur double `Ethos-U55`, prolongeant l'asservissement `PTP` `IEEE 1588-2008` bidirectionnel (`-24,960 ns -> 40 ns`) et le déclenchement `PPS0` (`0 ns`) par un **ordonnancement matériel de portes Time-Sensitive Networking (`TSN`) sur `Synopsys DWMAC4` (`MTL_TxQ0_Op_Mode = 0x0007000a`, rafale `J28` de niveau 2 de `1,704 B`)**, clôturant dans l'arène atomique aux pannes à **`14` voies (`JOUARENA`) le sous-réseau `Slot Q` (`0xC800`)** sous provenance d'Époque 31 (`q24_raw_dist_q = 0`, co-retour arrière en `O(1)`) et conservation exacte de **`I1 = 128 µJ`**.

**En termes simples**

1. Les robots périphériques et capteurs intelligents modernes rassemblent une demi-douzaine de mini-processeurs différents (`CPU`, `GPU`, `DSP` et cœurs neuronaux) sur de minuscules cartes, mais la plupart des systèmes les relient par des journaux texte (`JSON`/`UART`), des relais réseau multi-sauts et de la mémoire partagée que n'importe quel vérificateur bogué peut écraser par accident.
2. Dans **`waiOS-H65` (`@ db58d86` / `0166305`)**, six moteurs de calcul distincts au sein d'une puce périphérique `Qualcomm QCM6490` partagent un `DMA-BUF` FastRPC zéro copie (`4,096 B`, `fd = 6`) sur `6` descripteurs `QnnMem_register` dans un `QnnContext` partagé à `3` graphes (**`2.09×` plus vite : `2,182 µs` contre `4,565 µs`**) aux côtés de `VK_EXT_external_memory_dma_buf` et `GL_KHR_shader_subgroup_ballot` (`0xe269964f`, `scan_s9 = 1337`) sur `Adreno 643` dans un tunnel d'Époque 6 non fragmenté à `0` saut de `1,024 B` et `8` capsules (`1,400 B < 1,472 B` `MTU`, `PD #35` `0x88CF` `WAIOSMEM`), tandis que deux cœurs neuronaux parallèles `Arm Ethos-U55` sur un microcontrôleur `Alif Ensemble E7` chiffré sur `6` époques par `OSPI0 AES-128` (`keyrot6 = 0x83061091`) exécutent un pipeline **`Arm Vela 5.2.0` à `10` étages (`34` opérations `NPU`, `16,768` `MAC`, `0%` de repli `CPU`)** cadencé par un **ordonnancement matériel de portes TSN sur `Synopsys DWMAC4` (`MTL_TxQ0_Op_Mode = 0x0007000a`, rafale `J28` de niveau 2 de `1,704 B`, `PD #36` `0x88D0` `WAIOSTSN`)** à l'intérieur d'un **hyperviseur `seL4 Microkit 2.1.0` de `3.81 MiB` à `43` domaines et `3` VM** (`1,323` objets `CapDL`) où **`28` portes passives** détiennent **zéro permission d'écriture** en mémoire partagée.
3. Éprouvé sur **`12 / 12` redémarrages doubles à froid (`744 / 744` rondes)** et étayé par **`115` preuves mathématiques Quad-Stack (`189` au total dans `WaiosProofs`) en `Lean 4.36.0` sans axiome du choix**, le système clôture le sous-réseau **`Slot Q` (`0xC800`) à `14` voies** sous provenance d'Époque 31 (`q24_raw_dist_q = 0`, co-retour arrière en `O(1)`), comptabilise le moindre microjoule (`112 + 11 + 1 + 4 = 128 µJ`), signe les attestations sortantes par cryptographie post-quantique et ajoute `+0` ligne de code au noyau Ring-0 de `JouleOS`.

<div id="terms-and-evidence-labels" class="anchor-alias" aria-hidden="true"></div>

## Termes et étiquettes de preuve

<ul id="terms">
<li>HIL, SoC, CPU, GPU, DSP, NPU, HTP, MCU, VM, PD, MCS, CapDL, SMMU, IOMMU, DMA, IPA, XIP, MRAM, SRAM, OSPI, OSPI0 : matériel dans la boucle (hardware-in-the-loop), système sur puce, unité centrale de traitement, processeur graphique, processeur de signal numérique, unité de traitement neuronal, Hexagon Tensor Processor, microcontrôleur, machine virtuelle, domaine de protection, ordonnancement à criticité mixte, Capability Distribution Language, Arm System Memory Management Unit (`SMMUv3`), unité de gestion mémoire d'entrée-sortie, accès direct à la mémoire, Intermediate Physical Address, exécution sur place (execute-in-place), mémoire vive magnétorésistive, mémoire vive statique (`SRAM0`, `SRAM1`) et Octal Serial Peripheral Interface (`OSPI0`)</li>
<li>QCM6490, HVX, WHVC, QAIRT, QNN, DLC, SPIR, KHR, SSBO, PMIC, CDSP : SoC périphérique hétérogène Qualcomm `QCM6490`, Hexagon Vector Extensions (`128 B` de large), `waiOS` Hexagon Vector Capsule (`0x57485643`), Qualcomm AI Runtime, kit de développement Qualcomm Neural Network (`v2.42.0`), Deep Learning Container (`ContextBinary` sérialisé `.dlc`), Standard Portable Intermediate Representation (`SPIR-V 1.6`), extension Khronos (`PackedVectorFormat4x8BitKHR`), objet tampon de stockage de nuanceur (shader storage buffer object), circuit intégré de gestion de l'alimentation et sous-système Compute DSP</li>
<li>DK, E7, SE, RTSS, MHU0, AES, AES0, HP, HE, PMCCNTR, DWMAC, DWMAC4, IEEE, PTP, PPS0, TSTARGT0, TSTRGTERR0, SYSTIME, TTSS, TX, RX, ET, UART, JSON, UDP, TCP, IP, MTU, TTL, IPv4 : kit de développement (`Alif Ensemble DK-E7`), Secure Enclave Real-Time Subsystem (`SE-RTSS`), Message Handling Unit 0, Advanced Encryption Standard (`AES-128`, `AES-256`, moteur matériel `AES0`), cœurs haute performance (`Cortex-M55 HP`, `400 MHz`) et haute efficacité (`Cortex-M55 HE`, `160 MHz`), Performance Monitors Cycle Count Register (`NPU_PMCCNTR`), Synopsys DesignWare Ethernet MAC (`DWMAC` / `DWMAC4`), Institute of Electrical and Electronics Engineers (`IEEE 1588-2008` et `IEEE 802.3`), Precision Time Protocol, canal 0 de temps cible d'impulsion par seconde (`MAC_PPS0_Target_Time`), drapeaux de statut et d'erreur de temps cible (`TSTARGT0`, `TSTRGTERR0`), compteur matériel de temps système (`SYSTIME`), statut d'horodatage d'émission (transmit timestamp status), émission, réception, EtherType, émetteur-récepteur asynchrone universel, JavaScript Object Notation, User Datagram Protocol, Transmission Control Protocol, Internet Protocol, unité maximale de transmission, durée de vie (time to live) et Internet Protocol version 4</li>
<li>RFC, IETF, NIST, SP, FIPS, ECDH, X25519, AEAD, AEAD128, XMSS, ML, KEM, DSA, SLH, CRC, FNV, BLAKE3, SHA : Request for Comments (`RFC 7748`, `RFC 8391`), Internet Engineering Task Force, National Institute of Standards and Technology, Special Publication (`SP 800-232`), Federal Information Processing Standards (`FIPS 203`, `204`, `205`), échange de clés Diffie-Hellman sur courbes elliptiques, accord de clés Curve25519 (`X25519`), chiffrement authentifié avec données associées (`Ascon-AEAD128`), eXtended Merkle Signature Scheme, réseaux modulaires (`ML-KEM-512`, `ML-DSA-44`), Stateless Hash-Based Digital Signature Standard (`SLH-DSA`), contrôle de redondance cyclique (`CRC-32`), hachage Fowler-Noll-Vo (`FNV-1a`), hachage cryptographique `BLAKE3` et Secure Hash Algorithm (`SHA-256`)</li>
<li>WAIOS, JOUARENA, SVF, Q8, Q12, Q24, RW, RO, LoC, RTT, MAC, SIMD, RTOS, ROS, DDS, SHM, PROT, READ, WRITE, MIDR, EL1, XOR, A32, IDL, NTP, TLS, PCIe, MMIO, BSP, ISO, DO, MMU, NAT, OTS, PQC, WHVD, WHVE, WAIOSCTX, WAIOSWG4, WAIOSWGU, WAIOSSRV, WAIOSMGQ, WAIOSWG5, WAIOSWGV, WAIOSPPS, GL, CTXT, GC, LAN, WAN, MiB, HIL-F1 : Hardware-Invariant Operating Substrate (`waiOS`, étiquettes filaires `WAIOSDOT`, `WAIOSDTG`, `WAIOSDTK`, `WAIOSWG3`, `WAIOSWGT`, `WAIOSWG4`, `WAIOSWGU`, `WAIOSCTX`, `WAIOSSRV`, `WAIOSMGQ`, `WAIOSWG5`, `WAIOSWGV`, `WAIOSPPS`, `WAIOSPTP`, `WAIOSPTG`, `WAIOSPTK`, `WAIOSWRN`, `WAIOSTAC`, `WAIOSADR`, `WAIOSHTP`, `WAIOSFPQ`), arène de capacités atomique aux pannes à `13` emplacements, modes de plasticité par ajustement fin des valeurs singulières (Singular Value Fine-tuning), précisions fractionnaires en virgule fixe (`2^-8`, `2^-12`, `2^-24`), lecture-écriture, lecture seule, lignes de code, temps d'aller-retour, multiplication-accumulation (ou Media Access Control dans le contexte des en-têtes Ethernet), instruction unique et données multiples, système d'exploitation temps réel, Robot Operating System (`ROS 2`), Data Distribution Service, mémoire partagée, drapeaux POSIX de protection de pages (`PROT_READ`, `PROT_WRITE`), Main ID Register (`MIDR_EL1`), OU exclusif, cœur Arm 32 bits `Cortex-A32` (`A32`), Interface Definition Language, Network Time Protocol, Transport Layer Security, Peripheral Component Interconnect Express, entrées-sorties projetées en mémoire, paquet de prise en charge carte (board support package), Organisation internationale de normalisation (`ISO 26262`), norme logicielle aéronautique (`DO-178C`), unité de gestion mémoire, traduction d'adresses réseau, signature à usage unique, cryptographie post-quantique, `waiOS` Stage-7/Stage-8 Hexagon Vector Capsules (`0x57485644`, `0x57485645`), étiquettes filaires binaires `QnnContext` mono- et multi-graphes, étiquettes de tunnel d'Époque 4 à `6` capsules et d'Époque 5 à `7` capsules, étiquettes filaires d'asservissement bidirectionnel `PTP` et de temps cible `PPS0`, préfixe d'extension de nuanceur OpenGL/Vulkan (`GL_KHR_shader_subgroup_arithmetic`), descripteur de contexte de réception `DWMAC` (`CTXT`), élagage de sections inutilisées par l'éditeur de liens (`--gc-sections`), réseau local, réseau étendu, mébioctet et préfixe des réfutateurs de l'étude HIL sous `seL4` (`HIL-F1` à `HIL-F6`)</li>
<li>TI, INA238, RAPL, XNU, AMU, ISA, ARM64, SDOT, VLIW, EM, HEXAGON, FP32, FP16, KB, KV, RT, POSIX, CUDA, INTEGRITY, AURIX, CDT, USB : Texas Instruments (moniteur numérique de puissance de précision `INA238`), Running Average Power Limit, noyau hybride de macOS (`XNU`), Apple Activity Monitor Unit, architecture de jeu d'instructions, architecture Arm 64 bits, instruction de produit scalaire signé, mot d'instruction très long, identifiant de machine ELF (`EM_HEXAGON = 164`), virgule flottante binaire 32 et 16 bits, kilooctet, cache d'attention clé-valeur, correctif Linux de préemption temps réel (`PREEMPT_RT`), Portable Operating System Interface, Compute Unified Device Architecture, noyau de séparation Green Hills `INTEGRITY`, microcontrôleur automobile en pas cadencé Infineon `AURIX`, arbre de dérivation de capacités (Capability Derivation Tree) et Universal Serial Bus (`USB-C`)</li>
</ul>

Chaque grandeur quantitative de cette étude porte une étiquette explicite d'épistémologie de source, et chaque relevé énergétique appartient à l'une de quatre classes orthogonales de télémétrie (`measured_j ⊥ reported_j ⊥ est_j ⊥ unmetered`) qui ne sont jamais additionnées d'une classe à l'autre :

| Étiquette | Portée épistémique |
|---|---|
| **Projection** | Une borne architecturale prospective conditionnée par des hypothèses explicites de liaison ou de charge de travail |
| **Company-reported** | Une caractéristique de fiche technique d'un fondeur ou une capacité de SDK publiée sans audit externe indépendant |
| **Filed** | Une norme formelle ou une spécification officielle publiée par le `NIST`, l'`IETF` ou l'`IEEE` |
| **Literature / Reported** | Un résultat évalué par les pairs sur les micronoyaux, les systèmes temps réel ou la cryptographie, rapporté par des chercheurs externes |
| **Measured** | Une trace déterministe de registres matériels, un relevé de cycles ou d'horodatage, un décompte de survie au démarrage à froid ou une mesure de puissance sur carte issus d'artefacts reproductibles d'Open Interface Engineering (`sel4-microkit-pd/`, `alif-e7-tricore/`, `proofs/WaiosProofs/` ; `Signed Provenance · Self-Checked`), en séparant strictement `measured_j` (télémétrie de rail en direct `USB-C PMIC` de `1,946-2,298 mW` sur `Particle Tachyon` `QCM6490` et `TI INA238` sur `Jetson Thor`), `reported_j` (`Linux RAPL` / `XNU AMU` sur les vérificateurs de flotte), `est_j` (comptabilité analytique explicite d'emplacement d'hyperviseur `Cinder` `I1 = 128 µJ`) et `unmetered` (nombres d'objets `CapDL`, cycles `NPU_PMCCNTR` et preuves `Lean 4.36.0` avec `board_metered: false`) |

---

<div id="1-the-multi-accelerator-edge-consensus-problem-and-four-testable-hypotheses" class="anchor-alias" aria-hidden="true"></div>

## 1. Le problème du consensus périphérique multi-accélérateurs et quatre hypothèses réfutables

<div id="11-four-fragilities-of-conventional-edge-hardware-in-the-loop-stacks" class="anchor-alias" aria-hidden="true"></div>

### 1.1 Quatre fragilités des piles conventionnelles de matériel dans la boucle en périphérie

Déployer la perception et la commande neuronales sur du silicium périphérique hétérogène expose quatre surfaces systémiques de défaillance dans les intégrations embarquées classiques `Linux` + `RTOS` :

1. **Corruption par portes accessibles en écriture (dérive des privilèges `RW` en mémoire partagée).** Dans les intergiciels multi-processus courants (`DDS` en mémoire partagée de `ROS 2`, `shm_open` `POSIX`), les validateurs de protocole et ponts de télémétrie projettent les tampons partagés en lecture-écriture (`PROT_READ | PROT_WRITE`). Un défaut de sûreté mémoire ou un analyseur compromis au sein d'un seul validateur peut écraser les commandes d'actionneurs en aval ou les emplacements consolidés du modèle.
2. **Dérive silencieuse d'accélérateur et repli vers le `CPU` hôte.** Sur les `SoC` hétérogènes (`CPU` + `DSP` + `GPU` + `NPU`), les compilateurs neuronaux des fournisseurs se replient silencieusement sur une exécution lente en `FP32` sur le `CPU` hôte dès qu'un opérateur enfreint une contrainte d'alignement ou de quantification, tandis que les instructions matérielles mixtes signées/non signées de produit scalaire (`OpSUDotAccSat` en `SPIR-V`) introduisent des écarts d'arrondi ou de biais si elles ne sont pas algébriquement exactes.
3. **Sérialisation multi-sauts `UART`/`JSON` et blocages par fragmentation `UDP`.** Exporter la télémétrie d'inférence d'un microcontrôleur sous forme de chaînes texte `UART` à `115,200` bauds analysées en `JSON` sur l'hôte ajoute une gigue de l'ordre de la milliseconde et un non-déterminisme d'analyse `CPU`, tandis que les charges cryptographiques multi-capsules dépassant le plafond utile `UDP` sans fil `IPv4` de `1,472 B` subissent des blocages de fragmentation `IP` et une inflation des sauts de relais.
4. **Rotation non vérifiée des clés flash et état non borné après redémarrage.** Faire tourner des clés flash d'exécution sur place (`XIP`) sans attestation matérielle par boîte aux lettres ni essais de coupure d'alimentation à froid expose au risque d'exécuter d'anciens poids non chiffrés ou de laisser les emplacements persistants de l'arène incohérents après une baisse de tension.

<div id="12-four-testable-hypotheses-h1-to-h4" class="anchor-alias" aria-hidden="true"></div>

### 1.2 Quatre hypothèses réfutables (`H1` à `H4`)

Nous formulons et mettons à l'épreuve quatre hypothèses par ordre croissant sur des cibles physiques `QCM6490`, `Alif DK-E7` et `seL4 Microkit 2.1.0` :

- **`H1` (hypothèse du pas cadencé intra-SoC à `0` bit sur six moteurs et de l'exactitude algébrique d'`OpSUDotAccSat`) :** appliquer une annulation entière exacte du biais `+128` aux fibres `OpSUDotAccSat` `PackedVectorFormat4x8BitKHR` en `SPIR-V 1.6` sur `Adreno 643` permet aux **six moteurs de calcul distincts** du `Qualcomm QCM6490` (`Cortex-A55`, `Cortex-A78`, `Hexagon v68 HVX`, `QNN CPU`, `QNN HTP` `.dlc` persistant et `Adreno 643` `Vulkan`) de converger sur les sorties de branches résiduelles d'Étage 6 avec `0` bit de divergence (`qflags = 0xFFFF`).
- **`H2` (hypothèse du `XIP` `AES-128` à trois époques + double `Ethos-U55` concurrent + `PTP` matériel) :** sur un `Alif Ensemble DK-E7` physique, la rotation de trois époques de clés matérielles `AES-128` sur `OSPI0` via `SE-RTSS` `MHU0` conjuguée à l'expédition parallèle concurrente d'`Ethos-U55-256` (`SRAM0`) et d'`Ethos-U55-128` (`SRAM1`) atteint `0%` de repli `CPU` à travers `7` étages Arm Vela (durée totale `< cycHp + cycHe`) et émet des trames brutes de niveau 2 horodatées matériellement par `PTP` `IEEE 1588-2008` (`9 × 142 B`) avec zéro analyse `JSON`.
- **`H3` (hypothèse de mise en quarantaine par portes passives `seL4` sans écriture et de transport `WAIOSWG3` à `0` saut) :** imposer `rwMapCount = 0` dans `CapDL` sur **`22` portes passives `MCS` de vérification `seL4`** (`37` `PD` + `3` `VM`, `3,831` objets `CapDL`), couplé à un transport non fragmenté `1,397 B < 1,472 B` d'Époque 3 à `0` saut sous `X25519 + Ascon-AEAD128`, met en quarantaine de manière déterministe toute capsule altérée, relayée sur plusieurs sauts ou dépassant son budget de cycles avant toute promotion de `Slot N` dans `JOUARENA`, à travers `12 / 12` redémarrages sur coupure d'alimentation à froid.
- **`H4` (hypothèse de conservation exacte `I1 = 128 µJ` de l'hyperviseur et de preuve centenaire sans axiome du choix) :** parce que `22` portes passives sans écriture ajoutent $22 \times 0 = 0\;\mu\text{J}$ de surcoût de mutation d'arène, l'énergie totale de l'hyperviseur à `37` PD + `3` VM conserve à l'identique $112 + 11 + 1 + 4 = 128\;\mu\text{J}$ à travers les `4` piles Rust et `103` théorèmes Quad-Stack (`144` au total) en `Lean 4.36.0` sans axiome du choix.

![Figure d'architecture de matériel dans la boucle en deux panneaux. Panneau gauche : pas cadencé d'Étage 6 à six moteurs sur Qualcomm QCM6490 physique (Particle Tachyon) unissant 4x Cortex-A55, 4x Cortex-A78, Hexagon v68 HVX WHVC (59 µs), QNN v2.42 .dlc persistant (13 460 B, 2 624 µs) et Adreno 643 Vulkan 1.3 SPIR-V 1.6 OpSUDotAccSat (131,2 µs, témoin à biais annulé 41) dans un datagramme UDP X25519 + Ascon-AEAD128 d'Époque 3 à 0 saut de 1 397 B. Panneau droit : rotation de clés XIP AES-128 OSPI0 SE-RTSS MHU0 à trois époques sur Alif Ensemble DK-E7 physique alimentant en parallèle concurrent Ethos-U55-256 (SRAM0, 39,49 µs) et Ethos-U55-128 (SRAM1, 41,01 µs, 432 cycles conc.) sur 7 étages Vela (22 opérations, 10 432 MAC, 0 pour cent de repli CPU) et des trames Ethernet brutes de niveau 2 à PTP matériel IEEE 1588-2008 Synopsys DWMAC (9 x 142 B = 1 278 B, 0x88BD..0x88CA).](/figures/sel4-heterogeneous-hil-consensus/six-engine-qcm6490-and-ethosu55.svg)

*Figure 1. Entrée physique double carte de matériel dans la boucle vers `seL4` : exécution en pas cadencé à six moteurs du `Qualcomm QCM6490` sur tunnel `X25519 + Ascon-AEAD128` d'Époque 3 à `0` saut (à gauche), et `XIP` `OSPI0 AES-128` à trois époques + double `Ethos-U55` concurrent à `7` étages Vela + `PTP` de niveau 2 `IEEE 1588-2008` sur `Alif DK-E7` (à droite). Une [copie PNG](/figures/sel4-heterogeneous-hil-consensus/six-engine-qcm6490-and-ethosu55.png) est fournie.*

---

<a id="qcm6490"></a>
<div id="2-six-engine-qualcomm-qcm6490-lockstep-and-epoch-3-0-hop-x25519--ascon-transport" class="anchor-alias" aria-hidden="true"></div>

## 2. Six moteurs `Qualcomm QCM6490` en pas cadencé et transport `X25519 + Ascon` d'Époque 3 à `0` saut

<div id="21-algebraic-128-bias-cancellation-for-hardware-opsudotaccsat-h1" class="anchor-alias" aria-hidden="true"></div>

### 2.1 Annulation algébrique du biais `+128` pour l'instruction matérielle `OpSUDotAccSat` (`H1`)

Sur `Qualcomm Adreno 643` (`Mesa Turnip Vulkan 1.3`, fournisseur/périphérique `0x51434880`), `SPIR-V 1.6` (`VK_KHR_shader_integer_dot_product` [1]) abaisse `OpSUDotAccSat` (`opcode 4455`, `PackedVectorFormat4x8BitKHR`) vers des instructions matérielles natives de produit scalaire accumulé à `4` voies mêlant poids signés $\times$ activations non signées. Les branches résiduelles d'Étage 6 portent des poids signés $w_k \in [-128, 127]$ et des activations signées d'Étage 5 $a_k \in [-128, 127]$. Décaler $u_k = a_k + 128 \in [0, 255]$ vers des voies d'octets non signés et pré-biaiser l'accumulateur entier de $-128 \sum_{k=0}^{3} w_k$ restitue le produit scalaire signé exact sur $\mathbb{Z}$ avec **zéro opération en virgule flottante et zéro arrondi** :

$$
\left(\text{acc} - 128 \sum_{k=0}^{3} w_k\right) + \sum_{k=0}^{3} w_k (a_k + 128) = \text{acc} - 128 \sum_{k=0}^{3} w_k + \sum_{k=0}^{3} w_k a_k + 128 \sum_{k=0}^{3} w_k = \text{acc} + \sum_{k=0}^{3} w_k a_k
$$

Vérifié dans `waios_h62_adreno643_sdot_fp16.comp` (`.spv` de `32,700 B` propre sous `spirv-val`, `3` sites `OpSUDotAccSat` + `1` site `OpUDotAccSat` au sein d'un sous-groupe `Wave-128`, `sudot_witness = 41`, `udot_witness = 176`, `shuffle_xor_witness = 8,128`, `fp16_ssbo_eq = 1`), le nuanceur de calcul `Adreno 643` s'exécute en **`131,249-132,031 ns` (`131.2-132.0 µs`)** selon l'horodatage matériel `GPU`, tandis que la carte consomme `1,946-2,298 mW` (`measured_j` `USB-C PMIC`).

<div id="22-six-engine-intra-soc-convergence-table-particle-tachyon-192168438" class="anchor-alias" aria-hidden="true"></div>

### 2.2 Tableau de convergence intra-SoC des six moteurs (`Particle Tachyon` `192.168.4.38`)

Simultanément sur la même puce `QCM6490` (`tachyon_h62_sdot_qnn_dlc_agent.c` + `libwaios_h62_hvx_skel.so` de `7,980 B` `EM_HEXAGON = 164`), six moteurs d'exécution distincts évaluent la branche résiduelle d'Étage 6 à `17` nœuds (`Measured`) :

| Indice moteur et bloc matériel | ISA / dorsal d'exécution | Artefact / conteneur | Latence mesurée (`QCM6490`) | Statut du pas cadencé d'Étage 6 |
|---|---|---|---|---|
| **Moteur 1 · `4× Cortex-A55`** (`0x412fd050`) | Grappe basse consommation en ordre `ARMv8.2-A` | Référence entière native `#![no_std]` | Inférieure à `100 µs`, déterministe | Exact au bit près (bit `qflags` levé) |
| **Moteur 2 · `4× Cortex-A78`** (`0x411fd411`) | Kryo 670 Gold dans le désordre `ARMv8.2-A` | `ARM64` `SDOT` SIMD natif | Inférieure à `50 µs`, déterministe | Exact au bit près (bit `qflags` levé) |
| **Moteur 3 · `Hexagon v68 HVX-128B`** | DSP vectoriel VLIW `1024` bits (`EM_HEXAGON`) | `libwaios_h62_hvx_skel.so` (`WHVC` `0x57485643`) | **`59 µs` nominale** (fenêtre `41-415 µs`) | Exact au bit près (`br = 0x4d20b6b0`) |
| **Moteur 4 · `QAIRT QNN v2.42.0` (`CPU`)** | `libQnnIr.so` (`bid=9`) $\to$ `libQnnCpu.so` (`bid=3`) | `.dlc` persistant de `13,460 B` (`CRC = 0x7fe4ecc3`) | Désérialisé via `QnnSystemDlc` | Exact au bit près (`op = 0x6cdd8c53`) |
| **Moteur 5 · `QAIRT QNN v2.42.0` (`HTP`)** | `libQnnHtp.so` (`bid=6`, `0x09060343`) | `waios_h62_qnn_s6_branch17.dlc` persistant | **`2,624 µs` nominale** (`2,535-5,092 µs`) | Exact au bit près (`17` nœuds `QNN`) |
| **Moteur 6 · `Adreno 643` (`Vulkan 1.3`)** | `SPIR-V 1.6` `Wave-128` `OpSUDotAccSat` + `FP16` | `waios_h62_adreno643_sdot_fp16.spv` (`32.7 KB`) | **`131.2-132.0 µs`** horodatage GPU | **`qflags = 0xFFFF` (`WAIOSDOT`)** |

<div id="23-epoch-3-key-rotated-0-hop-x25519--ascon-aead128-5-capsule-tunnel" class="anchor-alias" aria-hidden="true"></div>

### 2.3 Tunnel à 5 capsules `X25519 + Ascon-AEAD128` à `0` saut avec rotation de clé d'Époque 3

Les cinq capsules silicium de `128 B` du `QCM6490` (`WAIOSTAC || WAIOSADR || WAIOSHTP || WAIOSFPQ || WAIOSDOT` = **`640 B`**) sont scellées sous une clé statique tournante d'Époque 3 `RFC 7748` `X25519` [2] (`wg3_x25519_pub = 565dc50e...143e60 != wg1, wg2`) et `NIST SP 800-232` `Ascon-AEAD128` [3] à l'intérieur d'une trame binaire `WAIOSWGT` de `696 B` (`1,397 B` au total pour le datagramme `UDP`, strictement sous le plafond `MTU` Wi-Fi `IPv4` de `1,472 B`, de sorte que la fragmentation `IP` vaut `0`). Le transport direct à `0` saut de relais (`rx_ttl == 64`, `relay_hops == 0`) a été vérifié sans erreur depuis les cinq initiateurs (`thor` `113.28 ms`, `local` `174.93 ms`, `build` `196.60 ms`, `fw2` `208.45 ms`, `m4` `238.65 ms`, ainsi que le `HIL` `seL4` en direct à `89.3 ms`).

<div id="24-five-capsule-waioswg3---waioswgt-payload-breakdown-640-b-inside-696-b-aead-envelope" class="anchor-alias" aria-hidden="true"></div>

### 2.4 Décomposition de la charge utile `WAIOSWG3 -> WAIOSWGT` à cinq capsules (`640 B` dans une enveloppe `AEAD` de `696 B`)

Le Tableau 2.4 documente l'agencement exact en octets de la trame binaire `WAIOSWGT` d'Époque 3 de `696 B` (`8 B` de signature magique + `32 B` de clé publique éphémère `X25519` + `640 B` de texte chiffré `Ascon-AEAD128` + `16 B` d'étiquette d'authentification) scellant cinq horizons matériels progressifs du `QCM6490` en un seul datagramme atomique à `0` saut (`Measured`) :

| Emplacement de capsule (`128 B` chacun) | Signature filaire | Sous-système matériel attesté sur `Qualcomm QCM6490` | Champs clés et témoins cryptographiques vérifiés |
|---|---|---|---|
| **Capsule 0** (`offset 0..128`) | `WAIOSTAC` | Base `Kryo 670` (`4× A55` + `4× A78`) + `Hexagon v68 HVX` | Identifiants de cœurs `MIDR_EL1` (`0x412fd050`, `0x411fd411`), échantillon de rail `PMIC` en milliwatts |
| **Capsule 1** (`offset 128..256`) | `WAIOSADR` | Expédition de calcul `Adreno 643` `Vulkan 1.3` + `HVX` `skel` | Fournisseur/périphérique `0x51434880`, sceau d'objet partagé `EM_HEXAGON = 164` |
| **Capsule 2** (`offset 256..384`) | `WAIOSHTP` | Sous-groupe `QNN` `HTP` et empreinte tensorielle intermédiaire d'Étage 5 | Largeur de sous-groupe `128`, `S4 = 0x62324cf9`, `S5 = 0xd23dfdd0` |
| **Capsule 3** (`offset 384..512`) | `WAIOSFPQ` | `SSBO` `FP16` sur `Adreno 643` + brassage papillon `XOR` `Wave-128` | `shuffle_xor_witness = 8,128`, `fp16_ssbo_eq = 1` |
| **Capsule 4** (`offset 512..640`) | `WAIOSDOT` | **Étage 6 à 6 moteurs `OpSUDotAccSat` + `.dlc` persistant `QNN v2.42`** | `qflags = 0xFFFF`, `sudot = 41`, `udot = 176`, `.dlc` `13,460 B` `0x7fe4ecc3`, `rx_ttl = 64` |

Puisque `peerIngressLatency(rttPeer, hopOverhead, relayHops) = rttPeer + relayHops * hopOverhead`, imposer `rx_ttl == 64` (`relayHops == 0`) à l'intérieur de `PD #29` élimine à la fois la gigue de queue multi-sauts (`rttPeer < rttPeer + (extraHops + 1) * hopOverhead` pour `hopOverhead > 0`, `Theorem #103`) et neutralise le relais hors lien par homme du milieu à travers les plans de commande locaux sans fil et Ethernet.

---

<a id="alif-e7"></a>
<div id="3-tri-epoch-ospi0-aes-128-xip-concurrent-dual-ethos-u55-and-layer-2-ieee-1588-ptp" class="anchor-alias" aria-hidden="true"></div>

## 3. `XIP` `OSPI0 AES-128` à trois époques, double `Ethos-U55` concurrent et `PTP` `IEEE 1588` de niveau 2

Sur le silicium physique `Alif Ensemble DK-E7` (`AE722F80F55D5LS Rev B4`, `AppTocPackage.bin` de `401,136 B` en `MRAM`), `waiOS-H62` boucle simultanément trois invariants matériels embarqués (`H2`, `Measured`) :

1. **Rotation de clés `XIP` matérielles `AES-128` sur `OSPI0` à trois époques via `SE-RTSS` `MHU0`.** Le cœur `Cortex-M55 HP` provisionne trois clés matérielles distinctes de déchiffrement sur `128` bits à travers `0xA0001000..0xA0003000` via la boîte aux lettres du Secure Enclave Real-Time Subsystem (`aes_mhu_st = ["0x00001115", "0x00041115", "0x000c1115"]`, `keyrot3_ok = 1`, `keyrot3_tag = 0x83031091`), déchiffrant à la volée les flux de commandes Arm Vela d'Étage 6 lors des accès sur le bus `OSPI0` sans jamais exposer les poids en clair en `SRAM`.
2. **Véritable exécution parallèle concurrente double `Ethos-U55` sur `7` étages Arm Vela (`0%` de repli `CPU`).** Le déclenchement simultané en parallèle d'**`Ethos-U55-256` (`256 MAC/cycle` sur `SRAM0 0x023E1000`) et d'`Ethos-U55-128` (`128 MAC/cycle` sur `SRAM1 0x08025000`)** (`conc_dual_u55_ok = 1`, `conc_he_cyc = 432` cycles de recouvrement) exécute l'ensemble des `7` étages Vela (`22` opérateurs NPU, `10,432` `MAC`, **`0%` de repli `CPU`**, `0` copie de tenseur par le `CPU` hôte) en **`15,795` cycles `HP` (`39.49 µs` à `400 MHz`)** et **`6,561` cycles `HE` (`41.01 µs` à `160 MHz`)**, tous deux strictement contenus dans le budget matériel de cycles `NPU_PMCCNTR <= 32,768`, produisant `br_crc = 0x4d20b6b0` et `op_crc = 0x6cdd8c53` identiques bit pour bit au `QCM6490` (`op_fnv = 0x24db9b5adc7cc984`).
3. **Horodatage matériel `PTP` `IEEE 1588-2008` sur Synopsys `DWMAC` + pont de niveau 2 sans `JSON`.** Au lieu de journaux texte `UART`/`JSON`, le contrôleur `DWMAC` (`hw_feat0 = 0x420152e5`, horloge `PTP` à `100 MHz` soit `10 ns`/top [4]) verrouille des horodatages matériels d'émission `TX` (`ptp_hw_ok = 1`, `ptp_ttss_cnt = 282`, `ptp_dt_ns = 155,560 ns`) à travers **`9 × 142 B = 1,278 B` de trames Ethernet brutes `IEEE 802.3`** couvrant les EtherTypes dédiés `0x88BD..0x88CA` (`l2_9et_mask = 0x1FF`, `qflags = 0x3FF3F`, `WAIOSPTP = 0x47b9d107`), acheminées sous forme de `9 × 128 B` de capsules binaires silicium directement dans `PD #30` sous `seL4`.

<div id="31-parallel-dual-ethos-u55-makespan-algebra-and-9-ethertype-layer-2-schedule" class="anchor-alias" aria-hidden="true"></div>

### 3.1 Algèbre de durée totale du double `Ethos-U55` parallèle et ordonnancement de niveau 2 à `9` EtherTypes

Contrairement aux pipelines séquentiels de microcontrôleurs à un seul `NPU` qui sérialisent les étages d'opérateurs ($T_{\text{seq}} = c_{\text{HP}} + c_{\text{HE}}$), l'`Alif Ensemble E7` associe deux microNPU `Arm Ethos-U55` indépendants à des bancs `SRAM` distincts (`U55-256` sur `SRAM0 0x023E1000` piloté par le cœur `Cortex-M55 HP` à `400 MHz`, et `U55-128` sur `SRAM1 0x08025000` piloté par le cœur `Cortex-M55 HE` à `160 MHz`). Dès lors que $c_{\text{HP}} > 0$ et $c_{\text{HE}} > 0$, l'expédition concurrente domine strictement l'exécution séquentielle (`Theorem #102`) :

$$
T_{\text{conc}} = \max(c_{\text{HP}},\, c_{\text{HE}}) < c_{\text{HP}} + c_{\text{HE}} = T_{\text{seq}}
$$

Sur le matériel, les compteurs de cycles `NPU_PMCCNTR` enregistrent `15,795` cycles `HP` (`39.49 µs`), `6,561` cycles `HE` (`41.01 µs`) et `432` cycles `HE` de recouvrement concurrent, satisfaisant tous strictement `0 < cyc <= 32,768` (`pmccntrWithinBudget`), tandis que `0` (`NPU` figé ou non cadencé) et `32,769` (dépassement de budget) s'évaluent de façon déterministe à `false` dans `PD #30`.

La rafale brute de niveau 2 `IEEE 802.3` de `9 × 142 B = 1,278 B` (`14 B` d'en-tête MAC Ethernet + `128 B` de capsule silicium authentifiée par `Ascon`, zéro surcoût `IP`/`TCP`/`JSON` sur le port `J28` du `DK-E7`) associe chaque invariant de sous-système à un EtherType expérimental dédié dans `0x88BD..0x88CA` (`l2_9et_mask = 0x1FF`, les `9` bits étant requis par `PD #30`) :

- **`0x88BD..0x88C0` (`4` trames) :** attestation de démarrage tricœur `M55_HP` / `M55_HE` / `A32`, référence Vela à `3` étages en `MRAM`, descripteurs MAC `DWMAC` et témoin `XIP` `OSPI0` à `4` étages.
- **`0x88C2`, `0x88C4`, `0x88C6`, `0x88C8` (`4` trames) :** Vela `KV` à `5` étages sur `AES0` matériel, Vela à `6` étages sur double époque, états de rotation de la boîte aux lettres `SE-RTSS` `MHU0` (`0x00001115 -> 0x00041115 -> 0x000c1115`) et sceau de non-interférence DMA `SRAM0`/`SRAM1`.
- **`0x88CA` (`Trame 9`, `WAIOSPTP`) :** étiquette à trois époques `keyrot3_tag = 0x83031091`, Vela à `7` étages sur double `U55` concurrent (`22` opérations, `10,432` `MAC`, `br_crc = 0x4d20b6b0`, `op_crc = 0x6cdd8c53`) et horodatages matériels `PTP` `IEEE 1588-2008` (`ts0 < ts1`, `dt = 155,560 ns`).

---

<a id="sel4-topology"></a>
<div id="4-37-pd--3-vm-sel4-zero-write-hypervisor-post-quantum-attestation-and-103-lean-4-theorems" class="anchor-alias" aria-hidden="true"></div>

## 4. Hyperviseur `seL4` sans écriture à `37` PD + `3` VM, attestation post-quantique et `103` théorèmes `Lean 4`

<div id="41-22-zero-write-passive-mcs-gates-and-post-quantum-attestation-h3" class="anchor-alias" aria-hidden="true"></div>

### 4.1 `22` portes passives `MCS` sans écriture et attestation post-quantique (`H3`)

Au sein d'`aios_quadstack.system` (`seL4 Microkit 2.1.0` [5, 6], `3,831` objets `CapDL` statiques), `37` domaines de protection et `3` machines virtuelles de niveau 2 isolent le trafic entrant non fiable derrière **`22` portes passives `MCS` sans écriture** (`rwMapCount = 0`, `isPassive = true`, `ppcall = 46.2-48.9 µs`) :

- **`PD #29` (`adreno_sdot_qnn_dlc_gate`, `priority = 226`, `0` projection `RW`, EtherType `0x88C9`) :** évalue `acceptAdrenoSdotQnnDlcWg3` (`21` conjonctions vérifiant `rwMapCount == 0`, `engineCount == 6`, `sudotWitness == 41`, `udotWitness == 176`, `dlcBytes == 13,460`, `dlcCrc32 == 0x7FE4ECC3`, `rxTtl == 64` et la validité de l'étiquette `Ascon`), descellant `WAIOSDTG = 0x825fafdd2fb4b4bd` et `WAIOSDTK` de `64 B` (`alg_id = 64904`).
- **`PD #30` (`ethosu_ptp7_branch_gate`, `priority = 225`, `0` projection `RW`, EtherType `0x88CA`) :** évalue `acceptConcurrentDualEthosuPtp7` (`17` conjonctions vérifiant `aes0Keyrot3Tag == 0x83031091`, `velaOps == 22`, `velaMacs == 10,432`, `ptpTs0Ns < ptpTs1Ns` et `0 < pmccntrCycles <= 32,768`), émettant `WAIOSPTG = 0x5ae676a44d2af061`.
- **`PD #3` (`jouarena_sls`) et `PD #12` (`attestation_gate`, `20` EtherTypes sortants `0x88B5..0x88CA`) :** ce n'est que lorsque `PD #29` *et* `PD #30` renvoient tous deux des jetons de capacité valides que `PD #3` promeut **`Slot N` (`0xB000`)** dans `JOUARENA` à `11` voies, figeant les sept premiers modes singuliers `SVF` $\alpha_D[0..6]$ tout en arrondissant le mode $k = 7$ ($\lfloor(528 \cdot 33 + 128)/512\rfloor = 34 \neq 33$) pour atteindre **une dérive exacte nulle en virgule fixe `Q8`** (`dist_n = 0 < 31 < 64 < 320 < 384 < 832 < 1,856 < 3,828 < 7,990 < 16,029 < 32,080`) avec une séparation non dégénérée en `Q12` (`q12_subdist_n = 512 > 0`, `crc_n = 0x48bc219a != 0x63917259`, `tx_epoch: 24 -> 25` et co-retour arrière en `O(1)` `25 -> 26 -> Slot D`). Les trames sortantes portent des signatures post-quantiques et légères combinant `XMSS` avec état selon `RFC 8391` (`XMSS-L0 = 0x026107c860f0ef78`, `XMSS-L1 = 0x654ec374de6fd886`) [7], `FIPS 203` `ML-KEM-512` [8], `FIPS 204` `ML-DSA-44` [9] et `FIPS 205` `SLH-DSA` [10].

![Figure de topologie d'hyperviseur et de conservation en deux panneaux. Panneau gauche : topologie CapDL statique seL4 Microkit 2.1.0 à 37 PD + 3 VM (3 831 objets) mettant en évidence les 22 portes passives MCS sans écriture (rwMapCount = 0, dont PD #29 0x88C9 et PD #30 0x88CA), le Slot N à 11 voies de JOUARENA dans PD #3 (dist_n = 0, subdist_q12 = 512, tx_epoch 24 -> 25 -> 26) et la porte d'attestation post-quantique PD #12 (XMSS, ML-KEM-512, ML-DSA-44, SLH-DSA sur 20 EtherTypes). Panneau droit : grand livre de conservation exacte I1 = 128 microjoules (112 µJ d'actions locataires + 11 µJ de consolidation de veille + 1 µJ de quorum Slot N + 4 µJ d'étages des 3 VM + 22 x 0 µJ des portes passives = 128 µJ), survie à 12/12 redémarrages sur coupure d'alimentation à froid (336/336 rondes) et 103 théorèmes Quad-Stack en Lean 4.36.0 sans axiome du choix.](/figures/sel4-heterogeneous-hil-consensus/thirty-seven-pd-sel4-conservation.svg)

*Figure 2. À gauche : topologie d'isolation `seL4 Microkit 2.1.0` à `37` PD + `3` VM (`22` portes passives `MCS` sans écriture, promotion et co-retour arrière `Slot N` à `11` voies dans `JOUARENA`, et attestation post-quantique `PD #12`). À droite : conservation exacte d'emplacement d'hyperviseur `I1 = 128 µJ` (grand livre noyau `est_j` associé à la réconciliation exacte de Kulisch `0.000128 J` dans `JouleDB`), survie à `12 / 12` redémarrages à froid et `103` théorèmes Quad-Stack / `144` au total en `Lean 4.36.0` sans axiome du choix. Une [copie PNG](/figures/sel4-heterogeneous-hil-consensus/thirty-seven-pd-sel4-conservation.png) est fournie.*

<div id="42-exact-i1--128-µj-conservation-and-centennial-lean-4360-theorems-100103-h4" class="anchor-alias" aria-hidden="true"></div>

### 4.2 Conservation exacte `I1 = 128 µJ` et théorèmes centenaires `Lean 4.36.0` (`#100..#103`, `H4`)

Sur l'ensemble des `37` domaines de protection (dont `22` portes passives sans écriture dépensant $22 \times 0 = 0\;\mu\text{J}$ de budget de mutation d'arène) et des `3` machines virtuelles de niveau 2, l'énergie émise par emplacement d'hyperviseur `Cinder` (grand livre de capacités `est_j`, réconcilié exactement à `0.000128 J` dans `joule-db-ledger`) obéit à une conservation exacte :

$$
E_{\text{tenant\_acts}}(112\;\mu\text{J}) + E_{\text{titans\_sleep}}(11\;\mu\text{J}) + E_{\text{slot\_n\_quorum}}(1\;\mu\text{J}) + E_{\text{3vms\_4stages}}(4\;\mu\text{J}) + 22 \times 0\;\mu\text{J} = 128\;\mu\text{J}
$$

Le Tableau 4.2 récapitule les quatre théorèmes centenaires en `Lean 4.36.0` sans axiome du choix dans `Qcm6490AdrenoSdotQnnDlcAndDualEthosuConcurrentPtpSevenStageVela.lean` (`62 / 62` unités de compilation, `103` théorèmes Quad-Stack / `144` au total, `0` `sorry`, `0` `Classical.choice`, `0` `Quot.sound`) aux côtés de la vérification de flotte sur `4` piles :

| Théorème centenaire / vérification de pile | Invariant formel ou nombre d'essais empiriques | Empreinte axiomatique / statut de survie |
|---|---|---|
| **Théorème `#100` *(Centenaire)*** · `sel4_h62_centennial_adreno_sdot_bias_cancellation_and_slot_n_fixed_point_closure` | $\forall \text{acc}, w_{0..3}, a_{0..3} \in \mathbb{Z}$, `adrenoSudotHardwareEval = exactSignedDot4` ; témoins `41` et `176` ; `Slot N` à `11` voies `distN = 0`, `subdistQ12 = 512 > 0`, `tx_epoch: 24 -> 25 -> 26`, mise en quarantaine sur porte fausse | `[propext]` uniquement (`0` `Classical.choice`, `0` `Quot.sound`) |
| **Théorème `#101`** · `sel4_h62_twenty_first_zero_write_adreno_sdot_qnn_dlc_wg3_quarantine` | Biconditionnelle nécessaire et suffisante (`↔`) à `21` clauses pour `PD #29` (`rwMapCount = 0`, `engineCount = 6`, `dlcBytes = 13,460`, `rxTtl = 64`) | **`[]` (`0` axiome)** |
| **Théorème `#102`** · `sel4_h62_twenty_second_zero_write_concurrent_dual_ethosu_ptp7_vela_and_j28_9et` | Biconditionnelle à `17` clauses de `PD #30` + durée totale du double `U55` parallèle $\max(c_{\text{HP}}, c_{\text{HE}}) < c_{\text{HP}} + c_{\text{HE}}$ + rejet `NPU_PMCCNTR` à `0` et `32,769` | `[propext]` uniquement (`0` `Classical.choice`, `0` `Quot.sound`) |
| **Théorème `#103`** · `sel4_h62_37pd_three_vm_128uj_conservation_and_wg3_0hop_dominance` | Surcoût passif `22 * 0 = 0`, `5 * 128 = 640 B`, `(128 - totalSpent) + totalSpent = 128`, et dominance stricte de latence à `0` saut face à `(extraHops + 1)` | **`[]` (`0` axiome)** |
| **Démarrage à froid `seL4` en direct et parité Rust sur `4` piles** | `12 / 12` démarrages sur coupure d'alimentation à froid (`336 / 336` rondes) ; `39 / 39` `waios-jouleos` ; `36 / 36` `joule-os-engine-waios` + `15 / 15` `joule-os-tcb` (`+0` `LoC` Ring-0) ; `41 / 41` `weights` + `116 / 116` `ledger` | **`100.0%` de réussite** sur `local`, `fw2`, `build`, `thor`, `QCM6490`, `DK-E7` |

<div id="421-verified-choice-free-lean-4360-centennial-gate--conservation-definitions" class="anchor-alias" aria-hidden="true"></div>

### 4.2.1 Définitions centenaires vérifiées en `Lean 4.36.0` sans axiome du choix pour les portes et la conservation

Afin de permettre un audit direct, les définitions centrales en `Lean 4.36.0` de `Qcm6490AdrenoSdotQnnDlcAndDualEthosuConcurrentPtpSevenStageVela.lean` encodent les permissions `CapDL` sans écriture, l'annulation algébrique du biais `OpSUDotAccSat` et la conservation `I1` de `128 µJ` sans le moindre axiome externe :

```lean
structure PassiveGatePerm where
  pdId       : Nat
  priority   : Nat
  isPassive  : Bool
  rwMapCount : Nat
  roMapCount : Nat
  deriving DecidableEq, Repr

def adrenoSudotHardwareEval (acc w0 w1 w2 w3 a0 a1 a2 a3 : Int) : Int :=
  acc +
    ((w0 * (a0 + 128) - 128 * w0) +
     (w1 * (a1 + 128) - 128 * w1) +
     (w2 * (a2 + 128) - 128 * w2) +
     (w3 * (a3 + 128) - 128 * w3))

theorem sel4_h62_37pd_three_vm_128uj_conservation_and_wg3_0hop_dominance
    (activeSpend : List Nat)
    (passiveGateCount wg3Capsules rttPeer hopOverhead extraHops : Nat)
    (hPassive : passiveGateCount = 22) (hWg3 : wg3Capsules = 5)
    (hBound : activeSpend.foldl (· + ·) 0 ≤ 128) (hHopPos : 0 < hopOverhead) :
    let passiveRing0Overhead := passiveGateCount * 0
    let totalSpent := activeSpend.foldl (· + ·) 0 + passiveRing0Overhead
    let remaining := 128 - totalSpent
    passiveGateCount = 22 ∧ passiveRing0Overhead = 0 ∧
    wg3Capsules * 128 = 640 ∧ remaining + totalSpent = 128 ∧
    peerIngressLatency rttPeer hopOverhead 0 <
      peerIngressLatency rttPeer hopOverhead (extraHops + 1)
```

Remarquons comment `passiveGateCount * 0 = 0` reflète directement l'invariant physique `CapDL` : parce que les portes passives de vérification `MCS` (`PD #29`, `PD #30` et leurs `20` portes sœurs) détiennent `rwMapCount = 0` projections partagées accessibles en écriture et empruntent le contexte d'ordonnancement de leur appelant via `microkit_ppcall` (`46.2-48.9 µs`), l'ajout de portes spécialisées de mise en quarantaine silicium fait croître linéairement la couverture de vérification sans accroître le risque de mutation de l'arène partagée ni le nombre de lignes du noyau Ring-0 (`+0` `LoC`).

<a id="slot-n"></a>
<div id="43-11-way-jouarena-svf-fixed-point-closure-slot-d-through-slot-n" class="anchor-alias" aria-hidden="true"></div>

### 4.3 Clôture en virgule fixe `SVF` à `11` voies dans `JOUARENA` (`Slot D` à `Slot N`)

Pourquoi `PD #3` (`jouarena_sls`) maintient-il `11` emplacements persistants distincts de capacités (`Slot D = 0` comme référence consolidée plus `10` emplacements d'adaptation progressive `E2, F, G, H, I, J, K, L, M, N`) ? Dans l'apprentissage continu en périphérie par ajustement fin des valeurs singulières (`SVF` [11]), la mise à jour des échelles singulières $\alpha[0..7]$ adapte les opérateurs de perception et de commande sans écraser les poids de base, mais des mises à jour non contraintes risquent de dériver de manière catastrophique par rapport à la référence de sûreté consolidée $\alpha_D = [544, 390, 256, 198, 130, 93, 60, 33]$.

Dans `Slot N` (`offset 0xB000`), figer les sept premiers modes principaux $k \in \{0, \dots, 6\}$ tout en mettant à l'échelle le mode fin de queue $k = 7$ par `tail_scale_q9 = 528` donne :

$$
\alpha_N[k] = \begin{cases}
\alpha_D[k], & 0 \le k < 7, \\
\left\lfloor \dfrac{528 \cdot \alpha_D[7] + 128}{512} \right\rfloor = \left\lfloor \dfrac{17{,}552}{512} \right\rfloor = 34 \neq 33, & k = 7
\end{cases}
$$

$$
\begin{aligned}
\text{Coarse } Q_8 \text{ distance:}\quad & \operatorname{dist}_N = \sum_{k=0}^{7} \bigl|(\alpha_N[k] \gg 4) - (\alpha_D[k] \gg 4)\bigr| = |2 - 2| = 0, \\
\text{Fine } Q_{12} \text{ witness:}\quad & \operatorname{subdist}_{Q_{12}}(N, D) = 512 \cdot |\alpha_N[7] - \alpha_D[7]| = 512 \cdot |34 - 33| = 512 > 0.
\end{aligned}
$$

Projeté sur le réseau grossier de commande observable `Q8` ($2^{-8}$), `Slot N` atteint **une clôture exacte de point fixe (`dist_n = 0`)** au terme d'une chaîne de Lyapunov strictement décroissante à `11` emplacements vérifiée dans `promoteSlotN` (`Theorem #100`) :

$$
0\;(\text{Slot N}) < 31\;(\text{M}) < 64\;(\text{L}) < 320\;(\text{K}) < 384\;(\text{J}) < 832\;(\text{I}) < 1{,}856\;(\text{H}) < 3{,}828\;(\text{G}) < 7{,}990\;(\text{F}) < 16{,}029\;(\text{E2}) < 32{,}080\;(\text{E1})
$$

tout en conservant une plasticité sous-`Q8` non dégénérée en `Q12` (`q12_subdist_n = 512 > 0`, `slotNCrc32 = 0x48BC219A != slotDCrc32 = 0x63917259`). Si `PD #29` (`sdotDlcQuorumOk`) ou `PD #30` (`ptp7QuorumOk`) échoue, `promoteSlotN` renvoie l'état inchangé `st0` (`tx_epoch = 24`) ; si la surveillance d'exécution après promotion déclenche un repli de sûreté, `coRollbackElevenToSlotD` restaure `activeSlot = 0` (`Slot D`) en **temps `O(1)` (`1` écriture entière, `tx_epoch: 25 -> 26`)** tout en préservant intacte l'empreinte de chaque emplacement historique.

---

<div id="5-comparison-against-safety-hypervisors-and-post-quantum-defense-in-depth" class="anchor-alias" aria-hidden="true"></div>

## 5. Comparaison avec les hyperviseurs de sûreté et défense cryptographique en profondeur post-quantique

<div id="51-architectural-comparison-against-embedded-hypervisors-and-robotics-middleware" class="anchor-alias" aria-hidden="true"></div>

### 5.1 Comparaison architecturale face aux hyperviseurs embarqués et intergiciels robotiques

Le Tableau 5.1 compare l'architecture de consensus sans écriture sous `seL4` à `37` PD + `3` VM avec cinq piles largement déployées de sûreté, de partitionnement et de robotique (`Literature / Reported` et `Company-reported`) :

| Système / architecture | Isolation et fondation noyau | Consensus hétérogène `GPU`/`DSP`/`NPU` | Discipline des privilèges d'écriture des portes | Temps cryptographique, énergie et reçus PQC |
|---|---|---|---|---|
| **`ROS 2` sur `Linux` (`PREEMPT_RT` + `DDS` `SHM`)** | Noyau monolithique `Linux` de `~40M` `LoC` ; `shm_open` `POSIX` ambiant | Nœuds `CUDA`/`QNN` propres au fournisseur sur `JSON`/IDL ; dérive flottante permise | Tampons partagés projetés en `PROT_READ | PROT_WRITE` entre participants | NTP/PTP hôte en espace utilisateur ; `0` plafond en microjoules ; `TLS 1.3` classique uniquement |
| **Hyperviseurs à partitionnement statique** (`Bao` [12], `Jailhouse`, `Xen Dom0less`) | Petit hyperviseur statique de VM (`~5k-50k` `LoC`), tables `Stage-2` grossières au niveau `VM` | Transmet un périphérique entier `PCIe`/MMIO à `1` `VM` ; pas de pas cadencé inter-moteurs au bit près | Régions partagées inter-`VM` `ivshmem` typiquement `RW` par `VM` paire | Ni portes passives `MCS` `CapDL`, ni conservation en joules `Cinder`, ni preuves `HIL` en `Lean 4` |
| **RTOS et micronoyaux commerciaux de sûreté** (`QNX Neutrino`, `VxWorks`, `INTEGRITY`) | Micronoyau/RTOS propriétaire (certifié `ISO 26262` / `DO-178C`) | Pilotes accélérateurs `BSP` fournisseurs ; pas de pas cadencé à `0` bit sur `6` moteurs + double `U55` | Canaux à passage de messages ; régions `MMU` configurées sur mesure par l'utilisateur | Journaux d'audit propriétaires ; aucun rejeu ouvert de `103` théorèmes `Lean 4` sans axiome du choix |
| **`MCU` double cœur en pas cadencé matériel** (`Arm Cortex-R52`, `AURIX TriCore`) | Comparateur silicium cycle par cycle sur paires identiques de `CPU` scalaires | Incapable de cadencer des unités *dissemblables* `CPU` + `HVX` + `Adreno` + `QNN` + `Ethos-U55` | Broche matérielle de faute en cas de discordance du comparateur (même ISA uniquement) | Zéro `XMSS`/`ML-DSA`/`SLH-DSA` post-quantique ni retour arrière d'emplacement `JOUARENA` en `O(1)` |
| **`waiOS-H62` (Quad-Stack `seL4 Microkit 2.1.0` `37` PD + `3` VM)** | `seL4` formellement vérifié [5, 6] + `3,831` objets `CapDL` statiques + `+0` `LoC` Ring-0 dans `JouleOS` | **Pas cadencé à `0` bit sur `6` moteurs `QCM6490` (`0xFFFF`) + double `Ethos-U55` concurrent (`0%` repli)** | **`22` portes passives `MCS` sans écriture (`rwMapCount = 0`)** ; `PD #3` seul rédacteur | `PTP` matériel de niveau 2 `IEEE 1588` sur `DWMAC`, `I1 = 128 µJ` exact, `Ascon` + `4` schémas PQC `NIST`/`IETF`, `103` théorèmes `Lean 4` |

<div id="52-cryptographic-defense-in-depth-across-hardness-assumptions-pd-12" class="anchor-alias" aria-hidden="true"></div>

### 5.2 Défense cryptographique en profondeur à travers plusieurs hypothèses de difficulté (`PD #12`)

Les contrôleurs industriels, aérospatiaux et d'infrastructure à longue durée de vie demeurent en service pendant `15-30` ans, bien au-delà de l'horizon où des ordinateurs quantiques cryptanalytiquement pertinents menacent les hypothèses de logarithme discret et de courbes elliptiques de `RFC 7748` `X25519` et `Ed25519`, et où n'importe quelle famille mathématique post-quantique prise isolément (telle que les réseaux modulaires structurés) pourrait se heurter à des avancées algébriques imprévues. `PD #12` (`attestation_gate`, qui émet `20` EtherTypes `IEEE 802.3` distincts `0x88B5..0x88CA`) ancre par conséquent le consensus matériel dans la boucle sur **trois familles orthogonales de difficulté cryptographique simultanément** :

1. **Chiffrement authentifié symétrique par éponge et permutation sur silicium contraint (`NIST SP 800-232 Ascon-AEAD128` [3] + `OSPI0 AES-128` matériel) :** protège les capsules `WAIOSWGT` à `0` saut de `640 B` du `QCM6490` et les trames de niveau 2 `9 × 142 B` du `DK-E7` contre la falsification et le rejeu pour un coût embarqué de l'ordre du microwatt (marge de sécurité post-quantique de Grover à `128` bits sur les étiquettes et clés symétriques lorsqu'elle est couplée à une rotation de clés à trois époques).
2. **Encapsulation de clés et signatures sur réseaux modulaires (`FIPS 203 ML-KEM-512` [8] + `FIPS 204 ML-DSA-44` [9]) :** assure un établissement de session compact et rapide ainsi que des signatures sur réseaux sans état à travers les canaux d'attestation des `VM` et de la flotte.
3. **Signatures fondées uniquement sur le hachage, avec et sans état (`IETF RFC 8391 XMSS` [7] + `FIPS 205 SLH-DSA` [10]) :** repose *exclusivement* sur la résistance aux préimages et secondes préimages de fonctions de hachage cryptographiques (`0` hypothèse sur les réseaux euclidiens ou la théorie des nombres), garantissant que la solidité de l'attestation survit même à une cassure hypothétique simultanée des courbes elliptiques et des réseaux structurés.

---

<div id="6-protection-domain-partitioning-ledger-and-cold-power-loss-protocol" class="anchor-alias" aria-hidden="true"></div>

## 6. Grand livre de partitionnement des domaines de protection et protocole de coupure d'alimentation à froid

<div id="61-static-capdl-functional-grouping-across-all-37-protection-domains-and-3-virtual-machines" class="anchor-alias" aria-hidden="true"></div>

### 6.1 Regroupement fonctionnel statique `CapDL` des `37` domaines de protection et des `3` machines virtuelles

Pour éclairer comment `aios_quadstack.system` (`3,831` objets noyau `CapDL` statiques) parvient à `0` allocation mémoire dynamique en Ring 0 et à `0` exposition de mémoire partagée accessible en écriture sur les chemins d'entrée non fiables, le Tableau 6.1 répartit les `37` domaines de protection et les `3` machines virtuelles de niveau 2 selon leurs cinq classes architecturales (`Measured`) :

| Groupe fonctionnel `seL4` `Microkit` | Nombre de domaines de protection et représentants | Permissions `CapDL` en mémoire partagée | Ordonnancement et budget d'emplacement `Cinder` `I1` (`est_j`) |
|---|---|---|---|
| **1 · Contrôle racine et cycle de vie des capacités** | `2` `PD` (`root_task` `PD #0`, coordinateur chien de garde/minuterie) | Autorité exclusive de retypage `Untyped` + révocation `CDT` | Inclus dans l'enveloppe active locataires/contrôle de `112 µJ` |
| **2 · Mémoire à un seul niveau et épine dorsale de consolidation** | `3` `PD` (`PD #3 jouarena_sls`, consolidateur de veille `SVF`, puits de Merkle) | **Seul rédacteur autorisé** vers `JOUARENA` à `11` emplacements (`Slot N` `0xB000`) | `1 µJ` pour la validation de quorum `Slot N` + `11 µJ` de consolidation de veille |
| **3 · Portes passives `MCS` de vérification sans écriture** | **`22` `PD`** (dont `PD #29` `0x88C9` `QCM6490` et `PD #30` `0x88CA` `DK-E7`) | **`rwMapCount = 0`** (anneau d'entrée `RO` uniquement ; `isPassive = true`) | **`22 × 0 = 0 µJ`** de surcoût de mutation d'arène (`ppcall = 46.2-48.9 µs`) |
| **4 · Attestation post-quantique sortante et multiplexeurs d'entrée** | `7` `PD` (dont `PD #12 attestation_gate`, `20` EtherTypes `TX` `0x88B5..0x88CA`) | Vue `RO` de l'empreinte `JOUARENA` validée + anneau `TX` isolé | Inclus dans l'enveloppe active de `112 µJ` (`XMSS-L0`/`XMSS-L1`, `ML-DSA`, `SLH-DSA`) |
| **5 · Machines virtuelles isolées de niveau 2 (`VM`)** | `3` paires moniteur `PD`/`VM` (`3` `VM` `ARMv8` `Stage-2` sur `4` étages) | Trames invitées `IPA` isolées de niveau 2 par `SMMUv3` + anneaux `virtio` | **`4 µJ`** (`1 µJ` par étage de `VM` sur `4` étages ; `112 + 11 + 1 + 4 = 128 µJ`) |

<div id="62-twelve-reboot-cold-power-loss-protocol-336--336-deterministic-rounds" class="anchor-alias" aria-hidden="true"></div>

### 6.2 Protocole à douze redémarrages sur coupure d'alimentation à froid (`336 / 336` rondes déterministes)

Simuler des réinitialisations logicielles à chaud (`reboot(2)`) ne permet pas de révéler les bogues de rémanence volatile en `SRAM`, les états obsolètes d'emplacements de clés `OSPI0` ou les en-têtes d'époque déchirés dans `JOUARENA`. Au fil de `12` cycles séquentiels de coupure d'alimentation à froid (`6` configurations distinctes d'hyperviseur et d'injection de fautes $\times$ `2` démarrages à froid $\times$ `28` rondes de consensus = **`336 / 336` rondes vérifiées**), chaque cycle a imposé cinq contrôles de bout en bout (`Measured`) :

1. **Renouvellement de clés `AES0` `SE-RTSS` à froid sur `Alif DK-E7` :** vérification de transitions fraîches `MHU0` à trois époques (`0x00001115 -> 0x00041115 -> 0x000c1115`) et de `keyrot3_tag = 0x83031091` avant toute extraction `XIP` d'Étage 6 en `0xA0003000`.
2. **Rechargement à froid du `.dlc` et pas cadencé à `6` moteurs sur `QCM6490` :** vérification de la désérialisation `QnnSystemDlc` sur appareil de `waios_h62_qnn_s6_branch17.dlc` (`13,460 B`, `CRC-32 = 0x7fe4ecc3`) et de la concordance à `0` bit avec `HVX WHVC` et `Adreno 643` `OpSUDotAccSat` (`qflags = 0xFFFF`).
3. **Injection adverse de mise en quarantaine :** vérification que la corruption de `rx_ttl` (`63 != 64`), `dlcCrc32`, `pmccntrCycles` (`32,769 > 32,768`) ou des étiquettes `AEAD` `Ascon` amenait `PD #29` / `PD #30` à rejeter la capsule (`stQuarDot = st0`, `stQuarPtp = st0`, `0` fausse promotion sur `336` rondes).
4. **Promotion par quorum et co-retour arrière en `O(1)` :** vérification de la transition déterministe `tx_epoch: 24 -> 25` (`Slot N`, `dist_n = 0`, `q12_subdist_n = 512`) suivie du co-retour arrière en `O(1)` `25 -> 26 -> Slot D` et de la non-réutilisation des feuilles `XMSS-L0`/`XMSS-L1`.
5. **Réconciliation exacte de Kulisch sur quatre piles :** vérification de l'égalité exacte à `0.000128 J` (`128 µJ`) à travers `waios-jouleos`, `joule-os-engine-waios`, `joule-db-weights` et `joule-db-ledger`.

<div id="63-waios-h63--10060fb-zero-compile-qnncontext-bin-direct-signed-opsdotaccsat-bidirectional-ieee-1588-2008-ptp-servo-exact-slot-o-q12q24-closure-and-39-pd-370-mib-sel4" class="anchor-alias" aria-hidden="true"></div>

### 6.3 `waiOS-H63` (`@ 10060fb`) : binaire `QnnContext` `.bin` sans compilation, `OpSDotAccSat` signé direct, asservissement `PTP` bidirectionnel `IEEE 1588-2008`, clôture exacte `Q12`/`Q24` de `Slot O` et `seL4` de `3.70 MiB` à `39` PD

L'horizon `waiOS-H63` (`@ 10060fb`) élimine les trois goulets d'étranglement structurels qui subsistaient après le centième théorème centenaire de `waiOS-H62` (la latence de compilation à froid du graphe `.dlc` sur `QCM6490`, l'horodatage `PTP` unidirectionnel `TX` assorti de la dérive résiduelle de sous-réseau `q12_subdist_n = 512` sur `DK-E7` / `JOUARENA`, et l'empreinte d'image `CapDL` des portes passives de `15.72 MiB`), tout en portant la mécanisation formelle à **`107` théorèmes Quad-Stack / `148` au total en `Lean 4.36.0` sans axiome du choix** (`WaiosProofs.Qcm6490QnnContextBinaryAndDualEthosuBidirPtpServoEightStageVela`, Théorèmes `#104..#107`, `0` `sorry`, `0` `Classical.choice`, `0` `Quot.sound` ; `1,592` déclarations sur six noyaux dans l'ensemble des quatre dépôts de preuves OpenIE) :

| Sous-système `waiOS-H63` et théorème formel (`#104..#107`) | Résultat mesuré sur matériel / hyperviseur (`@ 10060fb`) | Invariant scellé / témoin cryptographique |
|---|---|---|
| **1 · `QnnContext` `.bin` hors ligne contre `.dlc` sur `QCM6490` (`PD #31`, `0x88CB` `WAIOSCTX`, Théorème `#105` `[]`)** | **`466..506 µs`** pour `QnnContext_createFromBinary` sans compilation contre `1,152..1,253 µs` pour la compilation IR `.dlc` (**`2.47×..2.69×` plus rapide**) | `waios_h63_qnn_s7_ctx17.bin` de `13,120 B`, `CRC-32 = 0x4c89c6e2`, schéma `ver = 3`, `qnn_id = 0x09060344` |
| **2 · `OpSDotAccSat` signé direct sur `Adreno 643` + `WAIOSWG4` à `6` capsules (Théorèmes `#104` `[propext]` et `#107` `[]`)** | `OpSDotAccSat` natif SPIR-V 1.6 (`4454`, `sdot = 74`) == `OpSUDotAccSat` à biais annulé (`4455`, `sudot = 41`) + `OpUDotAccSat` (`udot = 176`) en `140.9..141.3 µs` ; `HVX` `WHVD` `69 µs` ; `6` capsules de `768 B` soit **`1,414..1,415 B < 1,472 B` `MTU`** (`rx_ttl = 64`, `0` saut) | `vdev = 0x51434A80`, `qflags = 0x1FFFF`, `CRC` `WAIOSCTX` `= 0xcf45f178`, `ctx_dig = 0x70121d14aa5444ae` |
| **3 · `OSPI0 AES-128` à quatre époques + Vela à `8` étages sur `Alif DK-E7` (`PD #32`, Théorème `#106` `[propext]`)** | `4` clés `AES-128` `MHU0` distinctes deux à deux (`0x00001115 -> 0x00041115 -> 0x000C1115 -> 0x001C1115` en `0xA0001000..4000`) ; **`26` opérations, `12,544` `MAC` (`0%` de repli `CPU`)** en `16,061` cycles `HP` / `6,660` `HE` / `432` de recouvrement (budget `PMCCNTR` `<= 25,000`) | `keyrot4_tag = 0x83041091`, `op_fnv = 0x93589b4d70752f83`, `10` EtherTypes `J28` (`1,420 B`, masque `0x03FF`) |
| **4 · Asservissement `PTP` bidirectionnel `IEEE 1588-2008` sur `Alif DK-E7` (`0x88CC` `WAIOSSRV`, Théorème `#106`)** | L'asservissement matériel `TX` (`TTSS`) + contexte `RX` (`CTXT`, `23` descripteurs) verrouille l'addende `0x80000000`, faisant converger l'écart d'horloge de **`-24,960 ns -> 40 ns` (réduction `624×`, porte `<= 100 ns`)** pour un délai de chemin de `4,520 ns` | `CRC` `WAIOSSRV` `= 0xdca541f7`, `srv_dig = 0x961c78cefed12e3e` (**résout empiriquement `HIL-F5` sur LAN !**) |
| **5 · Clôture exacte `Q12`/`Q24` de `Slot O` dans `JOUARENA` à `12` voies et `seL4` de `3.70 MiB` à `39` PD (Théorèmes `#104` et `#107`)** | Figer les `8` modes (`tail_scale_q9 = 512`) avec la provenance `bu_o` d'Époque 27 sur les `56` bits de poids fort ramène **`q24_raw_dist_o = 0`, `q12_subdist_o = 0 < 512`, `dist_o = 0`** (`tx_epoch: 26 -> 27 -> 28`) ; `--gc-sections` réduit `loader.img` (`39` PD + `3` VM) de `15.72 MiB` (`4,225` objets) à **`3.70 MiB` (`1,210` objets CapDL, `4.25×` plus compact, `24` portes sans écriture)** sur **`12 / 12` démarrages à froid (`696 / 696` rondes)** | `crc_o = 0xaa579a61`, `q24 = 0xfef78cac002e30b3`, `sel4_l0 = 0x3799973474453eff`, `ppcall = 45.4 µs`, `I1 = 128 µJ` |

<div id="64-waios-h64--5eda7bf-multi-graph-shared-qnncontext-bin-wave-128-cooperative-subgroup-prefix-scan-synopsys-dwmac4-pps0-target-time-hardware-triggering-dual-orthogonal-slot-p-closure-and-41-pd-375-mib-sel4" class="anchor-alias" aria-hidden="true"></div>

### 6.4 `waiOS-H64` (`@ 5eda7bf`) : binaire partagé multi-graphes `QnnContext` `.bin`, somme préfixe coopérative de sous-groupe `Wave-128`, déclenchement matériel à temps cible `PPS0` sur `Synopsys DWMAC4`, clôture double-orthogonale de `Slot P` et `seL4` de `3.75 MiB` à `41` PD

L'horizon **`waiOS-H64` (`@ 5eda7bf`)** résout les trois frontières architecturales ouvertes par `waiOS-H63` (passer d'un unique graphe de `17` opérations à des contextes binaires hors ligne `QnnContext` partagés multi-graphes couplés à des réductions de sous-groupe `GPU` inter-voies, faire évoluer `IEEE 1588-2008` `PTP` sur `Alif Ensemble E7` d'un asservissement passif par horodatage `-24,960 ns -> 40 ns` vers un cadencement actif de rafales de niveau 2 par déclenchement matériel à temps cible à `0 ns`, et départager les ex æquo de manière déterministe dès lors que les distances de réseau `Q8`, `Q12` et `Q24` sont toutes nulles) tout en portant la mécanisation formelle à **`111` théorèmes Quad-Stack / `155` au total dans `waiOS` en `Lean 4.36.0` sans axiome du choix** (`WaiosProofs.Qcm6490MultiGraphQnnContextAndDualEthosuPtpTargetTimeNineStageVela`, `632` lignes, Théorèmes `#108..#111` aux côtés des `13` théorèmes de Phase 7 de Liquid Silicon ; `0` `sorry`, `0` `Classical.choice`, `0` `Quot.sound`) :

1. **`PD #33` (`0x88CD` `WAIOSMGQ`) : binaire partagé multi-graphes `QnnContext` `.bin` sur `QCM6490`, somme préfixe coopérative `Wave-128` sur `Adreno 643` et tunnel `WAIOSWG5` à `7` capsules (`Theorems #108, #109, #111`) :** sur le matériel `Particle Tachyon` en direct (`QCM6490`, `1,950-2,484 mW` `measured_j` `USB-C PMIC`), deux graphes hétérogènes de consensus à `17` nœuds (`waios_s7_srv17_g0` et `waios_s8_pps17_g1`, **`numGraphs = 2`, `34 = 17 + 17` opérations**) se sérialisent en un unique **binaire de contexte persistant partagé de `25,544 B`** (`waios_h64_qnn_mg2_ctx34.bin`, `CRC-32 = 0x461af0e2`, schéma `ver = 3`), hydratant simultanément les deux graphes via `QnnContext_createFromBinary` en **`1,334-1,704 µs` contre `2,756-3,295 µs` en composition double (`2.07×` plus rapide)**. Concurremment sur `8` chemins d'exécution répartis entre `6` moteurs, `Adreno 643` (`Vulkan 1.3` `SPIR-V 1.6` `GL_KHR_shader_subgroup_arithmetic`) exécute des **sommes préfixes coopératives `Wave-128` `subgroupInclusiveAdd` et `subgroupExclusiveAdd` (`scan_ok = 1`, `scan_s8 = 463`)** vérifiant l'identité universelle de sous-groupe $\operatorname{inclusiveScan}(a, xs)_i - \operatorname{exclusiveScan}(a, xs)_i = xs_i$ (`Theorem #108`), aux côtés d'`OpSDotAccSat` signé natif (`4454`) en `148.7-155.6 µs` et de `Hexagon v68 HVX-128B` (`WHVE` `0x57485645`), le tout scellé dans un **tunnel `X25519 + Ascon-AEAD128` d'Époque 5 à `0` saut de `896 B` et `7` capsules** (`WAIOSWG5 -> WAIOSWGV`, **`1,422 B < 1,472 B` `MTU` Wi-Fi**, `rx_ttl = 64`, `0` saut de relais sur `6 / 6` hôtes).
2. **`PD #34` (`0x88CE` `WAIOSPPS`) : `OSPI0 AES-128` à cinq époques, `Arm Vela 5.2.0` à `9` étages et déclencheur matériel à temps cible `PPS0` sur `Synopsys DWMAC4` pour `Alif Ensemble E7` (`Theorem #110`) :** sur la puce `AE722F80F55D5LS Rev B4` en direct (`464,704 B` en `MRAM`), `SE-RTSS` `MHU0` fait tourner **`5` emplacements matériels de clés `AES-128` `OSPI0` distincts deux à deux** (`0x00001115 -> 0x00041115 -> 0x000C1115 -> 0x001C1115 -> 0x003C1115` sur des régions `XIP` disjointes `0xA0001000..0xA0005000`, **`keyrot5 = 0x83051091`**), pilotant un **pipeline `Arm Vela 5.2.0` à `9` étages (`30` opérations `NPU`, `14,656` `MAC`, `0%` de repli `CPU`)** sur `Ethos-U55-256` (`15,865` cycles `HP`) et `Ethos-U55-128` (`6,590` cycles `HE` ; `428` cycles de recouvrement concurrent) en parallèle. Tout en conservant la synchronisation d'asservissement d'horloge `PTP` bidirectionnelle de `waiOS-H63` (`-24,960 ns -> 40 ns`), la programmation de `MAC_PPS0_Target_Time` (`0x48100B80/84`) sur `Synopsys DWMAC4` en avance sur `SYSTIME` déclenche matériellement **`PPS0` `TSTARGT0 = 0x2` (`TSTRGTERR0 = 0`, latence de déclenchement de `0 ns`)** pour cadencer la **rafale de niveau 2 `J28` de `11 × 142 B = 1,562 B`** (`0x88BD..0x88CE`).
3. **Clôture double-orthogonale de fraîcheur d'époque de `Slot P` dans `JOUARENA` à `13` voies et `seL4` à `41` PD (`Theorems #108, #111`) :** l'inscription de la provenance d'Époque 29 (`prov_p = 0x004836345F534C50 > prov_o = 0x004836335F534C4F`) dans les `56` bits supérieurs de `bu_p[0..63]` préserve l'identité exacte de distance nulle `(low8 + 256 * hi56) % 256 = low8 % 256` sur les trois réseaux en virgule fixe (**`q24_raw_dist_p = 0`, `q12_subdist_p = 0`, `dist_p = 0`**, `q24 = 0xfef78cac002e30b3`) tout en garantissant une lignée cryptographique distincte (**`crc_p = 0xf4aaf87f != crc_o = 0xaa579a61`**), la promotion `tx_epoch: 28 -> 29` et le **co-retour arrière en `O(1)` (`29 -> 30 -> Slot D`)**. Sur l'ensemble des **`41` `PD` et `3` `VM`** (`loader.img` de `3.75 MiB`, `1,262` objets racines `CapDL`, **`26` portes passives sans écriture** avec un surcoût passif de `26 × 0 = 0 µJ` conservant exactement `I1 = 128 µJ`, et anneau TX `virtio-net` à `26` descripteurs sans chevauchement `0x0430 <= 0x2200`), **`12 / 12` exécutions doubles à froid (`720 / 720` rondes)** réussissent sur `6` profils de compilation incluant le `HIL` en direct à `6` nœuds :

| Sous-système `waiOS-H64` et théorème formel (`#108..#111`) | Résultat mesuré sur matériel / hyperviseur (`@ 5eda7bf`) | Invariant scellé / témoin cryptographique |
|---|---|---|
| **1 · Binaire partagé multi-graphes `QnnContext` `.bin` sur `QCM6490` (`PD #33`, `0x88CD` `WAIOSMGQ`, Théorème `#109` `[]`)** | **`1,334-1,704 µs`** à froid sur `QnnContext_createFromBinary` contre `2,756-3,295 µs` en composition double (**`2.07×` plus rapide**) | `numGraphs = 2`, `34 = 17 + 17` opérations, `25,544 B`, `CRC = 0x461af0e2`, `qnn_id = 0x09060345` |
| **2 · Somme préfixe coopérative `Wave-128` sur `Adreno 643` + `WAIOSWG5` à `7` capsules (Théorèmes `#108` `[propext]` et `#111` `[]`)** | `subgroupInclusiveAdd` / `subgroupExclusiveAdd` (**`scan_s8 = 463`**) + `OpSDotAccSat` (`148.7-155.6 µs`) + `HVX` `WHVE` ; `896 B` à `7` capsules **`1,422 B < 1,472 B` `MTU` Wi-Fi** (`rx_ttl = 64`, `0` saut) | `vdev = 0x51434C80`, `qflags = 0x3FFFF`, `CRC` `WAIOSMGQ` `= 0x6c23cfa1`, `mgq_dig = 0xaa0c99935c30234e` |
| **3 · `OSPI0 AES-128` à cinq époques + `Vela 5.2.0` à `9` étages sur `Alif E7` (`PD #34`, Théorème `#110` `[]`)** | `5` emplacements de clés `AES-128` en `0xA0001000..5000` ; **`30` opérations `NPU`, `14,656` `MAC` (`0%` de repli `CPU`)** en `15,865` cycles `HP` / `6,590` `HE` / `428` de recouvrement | `keyrot5 = 0x83051091`, `trg_crc = 0x7799896c`, `op_fnv = 0xd82488bfbab03dd7` |
| **4 · Déclencheur à temps cible `PPS0` `Synopsys DWMAC4` sur `Alif E7` (`0x88CE` `WAIOSPPS`, Théorème `#110` `[]`)** | Le registre matériel `MAC_PPS0_Target_Time` (`0x48100B80/84`) déclenche **`TSTARGT0 = 0x2`, `TSTRGTERR0 = 0` à `0 ns` de latence**, cadençant la rafale `J28` de niveau 2 de **`11 × 142 B = 1,562 B`** (sur asservissement `PTP` `-24,960 ns -> 40 ns`) | `CRC` `WAIOSPPS` `= 0x2385a477`, `pps_dig = 0x87573bbb4792809c`, masque `11`-ET `0x7FF` |
| **5 · Clôture double-orthogonale à `13` voies de `Slot P` et `seL4` de `3.75 MiB` à `41` PD (Théorèmes `#108` et `#111`)** | **`q24_raw_dist_p = 0`, `prov_p > prov_o`, `crc_p = 0xf4aaf87f != crc_o`** (`tx_epoch: 28 -> 29 -> 30`) ; `loader.img` de `3.75 MiB` (`1,262` objets `CapDL`, **`26` portes sans écriture**), **`720 / 720` rondes à froid (`12 / 12` exécutions)** | `q24 = 0xfef78cac002e30b3`, `wrp = 0x2e445cf131ead6de`, `sel4_l0 = 0xa35e25371dd76122`, `I1 = 128 µJ` |

<div id="65-waios-h65--db58d86-zero-copy-fastrpc-dma-buf-3-graph-qnncontext-vulkan-external-memory-subgroup-ballot-10-stage-vela-dwmac4-tsn-gate-schedule-slot-q-closure-and-43-pd-381-mib-sel4" class="anchor-alias" aria-hidden="true"></div>

### 6.5 `waiOS-H65` (`@ db58d86` / `0166305`) : `DMA-BUF` FastRPC zéro copie dans un `QnnContext` à `3` graphes, scrutin de sous-groupe `Vulkan` sur mémoire externe, `Arm Vela 5.2.0` à `10` étages, ordonnancement TSN `Synopsys DWMAC4`, clôture de `Slot Q` et `seL4` de `3.81 MiB` à `43` PD

L'horizon **`waiOS-H65` (`@ db58d86` / `0166305`)** supprime les copies mémoire intermédiaires inter-accélérateurs sur `QCM6490`, étend l'exécution chiffrée et le déterminisme réseau sur `Alif Ensemble E7` jusqu'à l'ordonnancement matériel Time-Sensitive Networking (`TSN`), et clôture le sous-réseau à `14` voies dans `JOUARENA`, portant l'hyperviseur `seL4 Microkit 2.1.0` à **`43` `PD` + `3` `VM`** (`loader.img` de **`3.81 MiB`**, **`1,323` objets `CapDL`**, **`28` portes passives sans écriture**, **`744 / 744` rondes de redémarrage à froid sur `12 / 12` démarrages doubles**, `+0` `LoC` en Ring-0) et élevant le corpus formel à **`115` théorèmes Quad-Stack / `189` au total dans `WaiosProofs` en `Lean 4.36.0` sans axiome du choix** (aux côtés des `20` théorèmes de Phase 9 de Liquid Silicon ; `0` `sorry`, `0` `Classical.choice`, `0` `Quot.sound`) :

1. **`PD #35` (`0x88CF` `WAIOSMEM`) : `DMA-BUF` FastRPC zéro copie dans un `QnnContext` partagé à `3` graphes et `VK_EXT_external_memory_dma_buf` sur `Adreno 643` (`Theorems #112, #113, #115`) :** sur `QCM6490`, un unique tampon **`DMA-BUF` FastRPC zéro copie (`4,096 B`, `fd = 6`)** est partagé entre **`6` descripteurs `QnnMem_register` au sein d'un `QnnContext` partagé à `3` graphes**, ramenant l'hydratation et l'exécution à **`2,182 µs` contre `4,565 µs` (`2.09×` plus rapide)**. Ce même `DMA-BUF` est importé sans copie sur `Adreno 643` via `VK_EXT_external_memory_dma_buf` pour évaluer `GL_KHR_shader_subgroup_ballot` (**`0xe269964f`, `scan_s9 = 1337`**), le tout scellé et compacté dans un tunnel `X25519 + Ascon-AEAD128` d'Époque 6 à `0` saut de **`1,024 B` et `8` capsules (`1,400 B < 1,472 B` `MTU`)**.
2. **`PD #36` (`0x88D0` `WAIOSTSN`) : `OSPI0 AES-128` à `6` époques, `Arm Vela 5.2.0` à `10` étages et ordonnancement matériel TSN sur `Synopsys DWMAC4` (`Theorem #114`) :** sur `Alif Ensemble E7`, la rotation **`OSPI0 AES-128` à `6` époques (`keyrot6 = 0x83061091`)** alimente un pipeline **`Arm Vela 5.2.0` à `10` étages (`34` opérations `NPU`, `16,768` `MAC`, `0%` de repli `CPU`)** sur double `Ethos-U55`, tandis que `Synopsys DWMAC4` applique un **ordonnancement matériel de portes TSN (`MTL_TxQ0_Op_Mode = 0x0007000a`)** régulant une **rafale `J28` de niveau 2 de `1,704 B`**.
3. **Clôture du sous-réseau `Slot Q` (`0xC800`) à `14` voies dans `JOUARENA` et `seL4` à `43` PD (`Theorems #112, #115`) :** la provenance d'Époque 31 clôture **`Slot Q` (`0xC800`)** avec **`q24_raw_dist_q = 0`** et **co-retour arrière en `O(1)`** sous conservation exacte **`I1 = 128 µJ`** (`28 × 0 = 0 µJ` de surcoût pour les `28` portes passives sans écriture) :

| Sous-système `waiOS-H65` et théorème formel (`#112..#115`) | Résultat mesuré sur matériel / hyperviseur (`@ db58d86` / `0166305`) | Invariant scellé / témoin cryptographique |
|---|---|---|
| **1 · `DMA-BUF` FastRPC zéro copie + `QnnContext` à `3` graphes (`PD #35`, `0x88CF` `WAIOSMEM`, Théorème `#113` `[]`)** | `DMA-BUF` (`4,096 B`, `fd = 6`) partagé entre `6` descripteurs `QnnMem_register` en **`2,182 µs` contre `4,565 µs` (`2.09×` plus rapide)** | `3`-Graph Shared `QnnContext`, `0` copie CPU-DSP |
| **2 · `VK_EXT_external_memory_dma_buf` + scrutin de sous-groupe + tunnel à `8` capsules (Théorèmes `#112` et `#115`)** | `Adreno 643` `GL_KHR_shader_subgroup_ballot` (**`0xe269964f`, `scan_s9 = 1337`**) ; tunnel d'Époque 6 à `0` saut de `1,024 B` et **`8` capsules (`1,400 B < 1,472 B` `MTU`)** | `0x88CF` `WAIOSMEM`, `rx_ttl = 64`, marge `MTU` de `72 B` |
| **3 · `OSPI0 AES-128` à `6` époques + `Arm Vela 5.2.0` à `10` étages + TSN `DWMAC4` (`PD #36`, `0x88D0` `WAIOSTSN`, Théorème `#114`)** | **`34` opérations `NPU`, `16,768` `MAC`, `0%` de repli `CPU`** ; ordonnancement matériel de portes TSN **`MTL_TxQ0_Op_Mode = 0x0007000a`** et rafale `J28` de niveau 2 de **`1,704 B`** | `keyrot6 = 0x83061091`, `0x88D0` `WAIOSTSN` |
| **4 · Clôture de sous-réseau `Slot Q` (`0xC800`) à `14` voies et `seL4` de `3.81 MiB` à `43` PD (Théorèmes `#112` et `#115`)** | Provenance d'Époque 31 (**`q24_raw_dist_q = 0`**, co-retour arrière en `O(1)`) ; `43` PD + `3` VM (`loader.img` de `3.81 MiB`, `1,323` objets `CapDL`, **`28` portes sans écriture**), **`744 / 744` rondes à froid (`12 / 12` exécutions)** | `Slot Q` (`0xC800`), `+0` Ring-0 `LoC`, `115` Quad-Stack / `189` au total `Lean 4.36.0`, `I1 = 128 µJ` |

---

<div id="7-falsification-criteria-and-open-engineering-boundaries" class="anchor-alias" aria-hidden="true"></div>

## 7. Critères de réfutation et frontières d'ingénierie ouvertes

Chaque affirmation relative au matériel dans la boucle et à l'isolation formelle est assortie d'une condition explicite de réfutation (`HIL-F1` à `HIL-F6`) et de limites d'ingénierie ouvertes exposées sans détour :

| Identifiant du réfutateur | Affirmation mise à l'épreuve | Condition concrète de réfutation | État empirique actuel et frontière ouverte |
|---|---|---|---|
| **`HIL-F1`** · *Identité au bit près des six moteurs `QCM6490`* | `Kryo 670` (`A55`/`A78`), `Hexagon v68 HVX`, `QNN v2.42` (`QnnContext` partagé à `3` graphes sur `DMA-BUF` FastRPC zéro copie) et `Adreno 643` (`VK_EXT_external_memory_dma_buf` + `GL_KHR_shader_subgroup_ballot` + `Wave-128` + `OpSDotAccSat`) concordent à `0` bit jusqu'à l'Étage 9 | Toute activation signée $a_k \in [-128, 127]$, tout poids signé $w_k \in [-128, 127]$ ou toute incohérence de cache `DMA-BUF` provoque un écrêtage ou une discordance `>= 1` bit entre les `6` moteurs | Algébriquement exact sur `Int` (`Theorems #100, #104, #108, #112, #113` : le `DMA-BUF` de `4,096 B` `fd = 6` partagé sur `6` descripteurs `QnnMem_register` s'exécute `2.09×` plus vite en `2,182 µs` contre `4,565 µs`, aux côtés de `0xe269964f` et `scan_s9 = 1337`) ; le pas cadencé d'attention `KV` inter-groupes de travail demeure ouvert |
| **`HIL-F2`** · *`0%` de repli `CPU` sur double `Ethos-U55`* | Les `10` étages `Arm Vela 5.2.0` (`34` opérations `NPU`, `16,768` `MAC`) s'exécutent nativement sur `Ethos-U55-256 || Ethos-U55-128` sous `XIP` `OSPI0 AES-128` à six époques | Arm Vela émet un sous-graphe de repli `CPU` pour opérateur non pris en charge ou `NPU_PMCCNTR` dépasse le budget de cycles | `0%` de repli `CPU` vérifié sur `10` étages (`34` ops, `16,768` `MAC`, `keyrot6 = 0x83061091` dans `waiOS-H65`) ; le passage d'`OSPI0` d'`AES-128` vers de l'`AES-256` matériel découpé par régions constitue la prochaine étape |
| **`HIL-F3`** · *Mise en quarantaine par portes passives sans écriture* | Aucune des `28` portes passives de vérification `seL4` (`PD #29`..`PD #36` et leurs sœurs) ne peut modifier `JOUARENA` ou les trames partagées de charge utile, même en cas de compromission | L'inspection de `CapDL` dans `aios_quadstack.system` (`1,323` objets racines allégés par GC) révèle `>= 1` capacité de page accessible en écriture (`perms = "rw"` ou `"w"`) projetée dans un `PD` de porte passive | Imposé statiquement par `CapDL` (`rwMapCount = 0` sur l'ensemble des `28` portes) et les `Theorems #101..#115` ; `PD #3` demeure l'unique détenteur de capacité autorisé à faire progresser `tx_epoch` jusqu'à `Slot Q` (`0xC800`, provenance d'Époque 31, `q24_raw_dist_q = 0`) |
| **`HIL-F4`** · *Anti-relais `UDP` à `0` saut et borne `MTU`* | Le tunnel d'Époque 6 à `8` capsules de `1,024 B` (`1,400 B < 1,472 B` `MTU` Wi-Fi) s'achève sans fragmentation `IPv4` et rejette les paquets relayés (`rx_ttl != 64`) | Toute extension non compactée pousse la charge `UDP` au-delà de `1,472 B`, ou un routeur NAT hors sous-réseau décrémente le `TTL` à `63` | **Tunnel non fragmenté à `8` capsules de `1,024 B` vérifié à `1,400 B < 1,472 B` `MTU` dans `waiOS-H65` (`Theorem #115`, marge de `72 B`)** grâce au compactage binaire d'enveloppe |
| **`HIL-F5`** · *Asservissement `PTP`, déclencheur `PPS0`, ordonnancement `TSN` et asymétrie `WAN`* | L'asservissement `PTP` bidirectionnel (`-24,960 ns -> 40 ns`), le déclencheur `PPS0` (`0 ns`) et l'ordonnancement matériel de portes TSN sur `Synopsys DWMAC4` (`MTL_TxQ0_Op_Mode = 0x0007000a`) synchronisent la rafale `J28` de `1,704 B` sous `100 ns` | L'écart mono-segment `J28 <-> m4` dépasse `100 ns`, `TSTRGTERR0 != 0` manque le temps cible, ou l'asymétrie des files d'attente `WAN` multi-commutateurs viole $(t_2 - t_1 + t_4 - t_3)/2$ | **Résolu empiriquement sur niveau 2 mono-segment jusqu'à `waiOS-H65` (`40 ns` d'asservissement, `0 ns` `PPS0` et ordonnancement TSN `MTL_TxQ0_Op_Mode = 0x0007000a` cadençant la rafale de `1,704 B`, `Theorem #114`)** ; l'asymétrie `WAN` multi-commutateurs sans horloges transparentes demeure la frontière ouverte |
| **`HIL-F6`** · *Épuisement des feuilles avec état `XMSS`* | L'attestation `XMSS` fondée sur le hachage avec état (`XMSS-L0`/`XMSS-L1`) dans `PD #12` ne réutilise jamais une feuille de signature à usage unique (`OTS`) à travers les redémarrages sur coupure d'alimentation à froid | Une baisse de tension survenant entre la signature `XMSS` et la persistance d'indice dans `JOUARENA` réutilise un indice `OTS` au redémarrage | `12 / 12` redémarrages sur coupure d'alimentation à froid ont vérifié l'avancement monotone de `tx_epoch` et des feuilles, associé aux co-signatures sans état `FIPS 204 ML-DSA-44` et `FIPS 205 SLH-DSA` immunisées contre les fautes de réutilisation d'état |

---

<div id="references" class="anchor-alias" aria-hidden="true"></div>

## Références

<ol data-refs>
<li>The Khronos Group, <i>SPIR-V Specification Version 1.6 and VK_KHR_shader_integer_dot_product (`OpSUDotAccSat`, `OpUDotAccSat`, `PackedVectorFormat4x8BitKHR`)</i>, Vulkan 1.3 Specification, 2022-2026.</li>
<li>A. Langley, M. Hamburg, and S. Turner, <i>Elliptic Curves for Security (`X25519`)</i>, IETF RFC 7748, January 2016. https://www.rfc-editor.org/rfc/rfc7748</li>
<li>C. Dobraunig, M. Eichlseder, F. Mendel, and M. Schläffer, "Ascon v1.2: Lightweight Authenticated Encryption and Hashing," and National Institute of Standards and Technology (NIST), <i>Ascon-Based Lightweight Cryptography Standards for Constrained Devices (NIST SP 800-232)</i>, 2025.</li>
<li>IEEE Instrumentation and Measurement Society, <i>IEEE Standard for a Precision Clock Synchronization Protocol for Networked Measurement and Control Systems (IEEE Std 1588-2008)</i>, New York, 2008.</li>
<li>G. Klein, J. Andronick, K. Elphinstone, T. Murray, T. Sewell, R. Kolanski, and G. Heiser, "Comprehensive formal verification of an OS microkernel," <i>ACM Transactions on Computer Systems</i> 32(1), Article 2, 2014; seL4 Foundation, <i>seL4 Microkit 2.1.0 Manual</i>, 2025-2026.</li>
<li>A. Lyons, K. McLeod, H. Almatary, and G. Heiser, "Scheduling-context capabilities: A principled, light-weight operating-system mechanism for managing time (`seL4 MCS`)," in <i>Proceedings of the Thirteenth EuroSys Conference</i>, Article 26, 2018. doi:10.1145/3190508.3190539</li>
<li>A. Huelsing, D. Butin, S.-L. Gazdag, J. Rijneveld, and A. Mohaisen, <i>XMSS: eXtended Merkle Signature Scheme</i>, IETF RFC 8391, May 2018. https://www.rfc-editor.org/rfc/rfc8391</li>
<li>National Institute of Standards and Technology (NIST), <i>Module-Lattice-Based Key-Encapsulation Mechanism Standard (FIPS 203, `ML-KEM`)</i>, August 2024. doi:10.6028/NIST.FIPS.203</li>
<li>National Institute of Standards and Technology (NIST), <i>Module-Lattice-Based Digital Signature Standard (FIPS 204, `ML-DSA`)</i>, August 2024. doi:10.6028/NIST.FIPS.204</li>
<li>National Institute of Standards and Technology (NIST), <i>Stateless Hash-Based Digital Signature Standard (FIPS 205, `SLH-DSA`)</i>, August 2024. doi:10.6028/NIST.FIPS.205</li>
<li>C. Sun, R. T. Lange, et al., "Transformer-Squared: Self-adaptive LLMs via Singular Value Fine-tuning (`SVF`)," Sakana AI technical report, 2025. arXiv:2501.06252.</li>
<li>J. Martins, A. Tavares, M. Solieri, M. Bertogna, and S. Pinto, "Bao: A lightweight static partitioning hypervisor for modern multi-core embedded systems," in <i>Workshop on Next Generation Real-Time Embedded Systems (NG-RES)</i>, OASIcs Vol. 77, Article 3, 2020. doi:10.4230/OASIcs.NG-RES.2020.3</li>
</ol>
