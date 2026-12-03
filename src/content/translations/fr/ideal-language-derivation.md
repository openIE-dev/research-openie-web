---
title: "Le langage idéal prototypique : une formule dérivée et un plan de recherche multi-stratégies"
deck: "Cesser l'énumération des constructions pour dériver le candidat L*_phi à partir des premiers principes : une minimisation de Landauer paramétrée par le plancher sur des primitives indépendantes au sens de Felleisen à travers huit planchers computationnels, vingt et une stratégies déterministes de vérification, douze réfutateurs et une règle différentielle rejouable (U, O, R) couvrant 12,117 langages."
source: ideal-language-derivation
lang: fr
complete: true
---

<div id="the-prototypical-ideal-language-a-derived-formula-and-multi-strategy-research-plan" class="anchor-alias" aria-hidden="true"></div>

<ul id="terms" class="sr-only" aria-label="Acronymes et abréviations définis">
  <li>ABI: Interface binaire d'application</li>
  <li>ADC: Convertisseur analogique-numérique</li>
  <li>ADT: Type de données algébrique</li>
  <li>AGX: Module graphique et de calcul pour machines autonomes</li>
  <li>AI: Intelligence artificielle</li>
  <li>AIEE: American Institute of Electrical Engineers</li>
  <li>AMS: American Mathematical Society</li>
  <li>AMD: Advanced Micro Devices</li>
  <li>AOT: Compilation anticipée (Ahead-Of-Time)</li>
  <li>API: Interface de programmation d'application</li>
  <li>APU: Unité de traitement accéléré</li>
  <li>ARM64: Architecture Arm 64 bits</li>
  <li>ASE: Conférence Automated Software Engineering</li>
  <li>AWK: AWK text-processing language</li>
  <li>AST: Arbre syntaxique abstrait</li>
  <li>BEAM: Machine abstraite Erlang de Bogdan</li>
  <li>BPF: Filtre de paquets de Berkeley (Berkeley Packet Filter)</li>
  <li>BSS: Modèle de machine sur les nombres réels de Blum-Shub-Smale</li>
  <li>BTF: Format de types BPF (BPF Type Format)</li>
  <li>CACM: Communications of the ACM</li>
  <li>CAS: Stockage adressé par le contenu</li>
  <li>CBF: Fonction barrière de commande</li>
  <li>CCC: Catégorie cartésienne fermée</li>
  <li>CGO: Symposium Code Generation and Optimization</li>
  <li>CHERI: Instructions RISC enrichies matériellement par capacités</li>
  <li>CI: Intégration continue</li>
  <li>CIM: Machine d'Ising cohérente</li>
  <li>CLBG: Computer Language Benchmarks Game</li>
  <li>CLR: Exécutif commun de langage (Common Language Runtime)</li>
  <li>CMOS: Semi-conducteur métal-oxyde complémentaire</li>
  <li>CPS: Style par passage de continuations (Continuation-Passing Style)</li>
  <li>CPU: Unité centrale de traitement</li>
  <li>CSP: Processus séquentiels communicants (Communicating Sequential Processes)</li>
  <li>CSS: Code correcteur d'erreurs quantiques de Calderbank-Shor-Steane</li>
  <li>CSV: Valeurs séparées par des virgules</li>
  <li>DAG: Graphe orienté acyclique</li>
  <li>DC: Courant continu</li>
  <li>DMA: Accès direct à la mémoire</li>
  <li>DOI: Identifiant numérique d'objet</li>
  <li>DRAM: Mémoire vive dynamique</li>
  <li>DSL: Langage dédié à un domaine</li>
  <li>DSP: Processeur numérique de signal</li>
  <li>EDVAC: Electronic Discrete Variable Automatic Computer</li>
  <li>ENTCS: Electronic Notes in Theoretical Computer Science</li>
  <li>FFT: Transformée de Fourier rapide</li>
  <li>FIFO: File matérielle premier entré, premier sorti</li>
  <li>FPGA: Réseau de portes programmables in situ</li>
  <li>G0: Granularité des types bruts de nœuds ou palier de recherche en temps constant</li>
  <li>G1: Granularité des noms de constructions canonisés</li>
  <li>G2: Granularité du lexique de concepts</li>
  <li>G3: Granularité à l'échelle des strates</li>
  <li>GC: Ramasse-miettes (Garbage Collection)</li>
  <li>GHC: Compilateur Haskell de Glasgow (Glasgow Haskell Compiler)</li>
  <li>GPAC: Calculateur analogique universel (General Purpose Analog Computer)</li>
  <li>GPU: Processeur graphique</li>
  <li>HOPL: Conférence History of Programming Languages</li>
  <li>HTML: Langage de balisage hypertexte (HyperText Markup Language)</li>
  <li>IBM: International Business Machines</li>
  <li>ICALP: Colloque international Automata, Languages, and Programming</li>
  <li>IDL: Famille de réfutateurs du langage idéal dérivé (Ideal Derived Language)</li>
  <li>IEEE: Institute of Electrical and Electronics Engineers</li>
  <li>INA238: Moniteur numérique de puissance de précision Texas Instruments</li>
  <li>INA3221: Moniteur de shunt et de tension de bus à trois canaux Texas Instruments</li>
  <li>IO: Entrées et sorties</li>
  <li>IOReport: Sous-système de télémétrie énergétique sans privilèges racine sur Apple Silicon</li>
  <li>IQR: Écart interquartile</li>
  <li>IR: Représentation intermédiaire</li>
  <li>ISA: Architecture de jeu d'instructions</li>
  <li>JACM: Journal of the ACM</li>
  <li>JIT: Compilation à la volée (Just-In-Time)</li>
  <li>JLAP: Journal of Logic and Algebraic Programming</li>
  <li>JSC: Machine virtuelle JavaScriptCore</li>
  <li>JSON: JavaScript Object Notation</li>
  <li>JVM: Machine virtuelle Java</li>
  <li>KL: Divergence de Kullback-Leibler</li>
  <li>LMCS: Logical Methods in Computer Science</li>
  <li>LLVM: Infrastructure de compilation Low Level Virtual Machine</li>
  <li>LSP: Protocole de serveur de langage (Language Server Protocol)</li>
  <li>LUT: Table de correspondance</li>
  <li>MDL: Longueur de description minimale</li>
  <li>MLIR: Représentation intermédiaire multi-niveaux</li>
  <li>MLISP: Noyau LISP minimal Turing-complet à 9 commandes</li>
  <li>MMIO: Entrées et sorties projetées en mémoire</li>
  <li>MPU: Unité de protection mémoire</li>
  <li>MUX: Multiplexeur</li>
  <li>N64: Noyau à soixante-quatre atomes de la Universal Coding Basis</li>
  <li>NVIDIA: Matériel de calcul accéléré NVIDIA</li>
  <li>ODE: Équation différentielle ordinaire</li>
  <li>OISC: Ordinateur à jeu mono-instruction (One-Instruction Set Computer)</li>
  <li>OOPSLA: Conférence Object-Oriented Programming, Systems, Languages, and Applications</li>
  <li>OS: Système d'exploitation</li>
  <li>PHP: PHP Hypertext Preprocessor</li>
  <li>PLDB: Base de données des langages de programmation (Programming Language Database)</li>
  <li>PLDI: Conférence Programming Language Design and Implementation</li>
  <li>PNAS: Proceedings of the National Academy of Sciences</li>
  <li>PR: Requête de tirage (Pull Request)</li>
  <li>QIR: Quantum Intermediate Representation</li>
  <li>RAM: Mémoire vive</li>
  <li>RAPL: Running Average Power Limit</li>
  <li>RCE: Reality Code Engine</li>
  <li>RFC: Request for Comments</li>
  <li>RISC: Ordinateur à jeu d'instructions réduit</li>
  <li>SC: Famille de règles de composition par relaxation (Settle-Composition)</li>
  <li>SHA: Algorithme de hachage sécurisé (Secure Hash Algorithm)</li>
  <li>SIMD: Instruction unique, données multiples</li>
  <li>SKI: Calcul des combinateurs S, K et I</li>
  <li>SNR: Rapport signal sur bruit</li>
  <li>SPIR: Représentation intermédiaire portable standard (Standard Portable Intermediate Representation)</li>
  <li>SQL: Langage de requête structuré (Structured Query Language)</li>
  <li>SRAM: Mémoire vive statique</li>
  <li>SSA: Forme à assignation unique statique (Static Single Assignment)</li>
  <li>SSH: Secure Shell</li>
  <li>SUBLEQ: Soustraire et bifurquer si inférieur ou égal à zéro (Subtract and Branch if Less than or Equal to Zero)</li>
  <li>TBS: Famille de réfutateurs de la solution des trois corps</li>
  <li>TI: Texas Instruments</li>
  <li>TOPLAS: Transactions on Programming Languages and Systems</li>
  <li>UCB: Universal Coding Basis</li>
  <li>UI: Interface utilisateur</li>
  <li>URL: Localisateur uniforme de ressource</li>
  <li>VM: Machine virtuelle</li>
  <li>Wasm: WebAssembly</li>
  <li>WasmGC: Extension de ramasse-miettes de WebAssembly</li>
</ul>

<p class="font-mono text-xs text-brand-slate mb-6">
  Éditions d'archive imprimables : <a href="/pdfs/ideal-language-derivation.pdf">HTML-vers-PDF</a> · <a href="/pdfs/latex/ideal-language-derivation.pdf">PDF LaTeX composé</a> (<a href="/pdfs/latex/ideal-language-derivation.tex">source .tex</a>) · Reçus déterministes des Vagues 1 et 2 (<code>17/21</code> pistes, <code>26</code> fichiers) : <a href="/data/lstar/manifest.json">/data/lstar/manifest.json</a> (<code>sha256: d085138572f8b403...</code>)
</p>

> **Conclusion essentielle : la formule plutôt que l'énumération.** `131` était le résultat d'un recensement : le nombre de noms de constructions de surface qui franchissaient un seuil de fréquence de `8.8%` sur les grammaires Tree-sitter mesurées (`45 ± 1` à `25%`). Ce nombre n'a jamais été une destination. Le langage idéal est un point fixe que nous dérivons, $L^*_\varphi$. Sa taille découle de la dérivation au lieu d'être fixée d'avance. La complétude de Turing constitue un plancher historique candidat sous $L^*_\varphi$, mis à l'épreuve plutôt que postulé face à du silicium fini, interactif et borné en énergie. La commutation binaire discrète n'est pas davantage présupposée : si une primitive ne tient que parce que les transistors ont rendu bon marché la commutation bistable, il s'agit d'un artefact de l'ère du transistor plutôt que d'un invariant computationnel indépendant du substrat. Chaque primitive doit mériter deux fois son admission : une fois par l'expressivité locale et une fois par les joules.

---

<div id="abstract" class="anchor-alias" aria-hidden="true"></div>

## Résumé

Les itérations antérieures de [La Constellation des Langages](/constellation/) et des études compagnes projetaient les grammaires Tree-sitter mesurées sur `131` constructions syntaxiques et démontraient des propriétés conditionnelles de compression par longueur de description minimale (`MDL`) sur cette matrice d'entrée au sein de la Universal Coding Basis à `64` générateurs (`UCB` / `N64`). L'audit de ce pipeline met au jour une distinction fondamentale entre **l'observation dense** (le catalogue d'étoiles de Tycho Brahe) et **la dérivation à partir des premiers principes** (l'équation orbitale de Johannes Kepler) : filtrer les fréquences de nœuds d'AST par un seuil éditorial $\theta$ compte ce que les concepteurs historiques de langages ont copié le plus souvent (`131` noms à $\theta \approx 8.8\%$ sur les grammaires déclarées en `G1` ; `45 ± 1` à $\theta = 25\%$), et non ce qu'un système de calcul physiquement réalisable est tenu d'exprimer.

Cet article formule le langage idéal prototypique comme un problème de minimisation énergétique de Landauer sous contraintes :

$$L^*_\varphi = \arg\min_{C \subseteq U} \Lambda(C) \quad \text{subject to} \quad \text{cover}(C) = S,\; \text{Floor}_\varphi(C),\; \forall c \in C : \text{Indep}(c, C),$$

où l'indépendance exige soit la non-macro-expressibilité au sens de Felleisen $c \notin \text{MacroExp}(C \setminus \{c\})$, soit un rapport de surcoût énergétique $\rho_{\text{enc}}(c) > \kappa$ sur des tâches épinglées. Plutôt que d'ériger la complétude de Church-Turing en axiome, la Section 1 évalue côte à côte **huit planchers computationnels candidats** $\varphi \in \Phi$, depuis Turing/Church/Kleene/Post (`1936`, `~5` primitives non typées) et les mécanismes de Gandy (`1980`, `~6` primitives) jusqu'à notre choix de travail, **le plancher à états finis + interaction avec comptabilité d'effacement de Landauer** (`~10-12` primitives ouvertes), aux côtés des planchers réversible, analogique continu (`GPAC`/`BSS`), à paysage d'énergie (`Hopfield`/`Ising` ajoutant `'settle'` à côté de `'step'`) et thermodynamique/en mémoire, bornés vers le haut par l'hypercalcul (`Copeland 2002`) retenu strictement comme réfutateur non physique.

Afin d'empêcher toute méthodologie isolée de réintroduire subrepticement un biais de recensement dans $L^*_\varphi$, la Section 2 retire `131` en tant que coupure de `census v1`, la Section 3 formalise le modèle de coût de Landauer sous contraintes, la Section 4 fixe sept **Portes de Maturité de la Règle** (*Ruler Readiness Gates*) et la Section 5 enregistre un **plan de recherche déterministe à vingt et une stratégies (`S1` à `S21`)** réparti entre les groupes `Primitive`, `Energy`, `Descriptive` et `Adversarial`. La Section 6 présente **l'exécution déterministe des Vagues 1 et 2 (`17 / 21` pistes : `S1`-`S6`, `S8`-`S11`, `S14`-`S17`, `S19`-`S21`)** sur `26` artefacts adressés par le contenu et reproductibles au bit près (`sha256: d0851385...`) : **`6 / 6` pistes `Primitive` hors recensement** (`S1`, `S5` `CCC`/gestionnaires, `S6` `MDL` en deux parties de Rissanen, `S8` logique linéaire/Curry-Howard, `S9` $\pi$-calcul/`CSP`, synthèse `S15` + bornes inférieures `S17` sur `SKI`/`OISC`) convergent à isomorphisme près vers **`10` primitives centrales** (`11` uniquement si l'atténuation dynamique de capacités par scelleur/descelleur est réifiée ; la capacité statique ajoute `0` primitive sous portée lexicale $\nu$) ; les balayages énergétiques sans privilèges racine sur trois hôtes couvrant `Framework Ryzen AI Max+ 395` (`Linux powercap` RAPL, `11` langages, aux côtés de l'essai pilote sur `Intel i9-13900H`), `Apple M3 Ultra` (`macmon` IOReport, `20` langages) et `Apple M5 Max` (`macmon`, `8` langages) calibrent $\kappa = 4.0$ (rapports d'encodage moyens géométriques sur trois hôtes de `3.19×`-`15.32×` ; `Spearman ρ = 1.000` brut sur `M5 Max` face à `M3 Ultra` et `0.900` face à `Ryzen AI Max+ 395`) ; enfin, l'évaluation prospective hors échantillon valide **`25 / 25` (`100.0% >= 95%`)** sur les grammaires entrantes `287..311` (`64 / 64` sur `287..350`) avec `0` nouvelle primitive requise. La Section 7 énonce douze réfutateurs (`IDL-F1` à `IDL-F12`), la Section 8 clôt les sept points de réconciliation inter-sites et la Section 9 consigne l'ordre de déploiement en cinq étapes. Dans l'attente des pistes de la Vague 3 (`S7`, `S12`, `S13`, `S18`) et de la validation explicite du seuil de la règle, le noyau dérivé demeure strictement étiqueté **`candidate L*_φ (still refining)`**.

---

<div id="1-the-ideal-language-as-a-derivable-formula" class="anchor-alias" aria-hidden="true"></div>

## 1. Le langage idéal comme formule dérivable

<div id="11-moving-beyond-the-1936-clerk-model" class="anchor-alias" aria-hidden="true"></div>

### 1.1 Dépasser le modèle du commis de 1936

La question centrale de la conception des langages n'est plus *« qu'exige la complétude de Turing ? »*. Elle est désormais : *« que doit exprimer tout système de calcul physiquement réalisable, et à quel coût thermodynamique ? »*

En `1936`, Alan Turing [1] a répondu à l'*Entscheidungsproblem* de Hilbert en idéalisant un commis humain doté d'une attention locale finie et d'une réserve illimitée de ruban de papier. Alonzo Church (`\lambda`-calcul [2]), Stephen Kleene (fonctions $\mu$-récursives [3]) et Emil Post (règles combinatoires de réécriture [4]) ont abouti la même année à des classes extensionnellement équivalentes de fonctions entières calculables. Leur convergence constitue un indice solide quant aux limites de la manipulation mécanique de symboles sur un espace de brouillon non borné. Elle ne constitue **pas** une preuve de ce qu'une machine finie, soumise à un budget énergétique et couplée à des capteurs physiques, des réseaux et des actionneurs, doit être construite pour exprimer nativement.

Tout système informatique réel accomplit six actes physiques irréductibles : il **distingue des états**, **conserve un état à travers le temps**, **répète des transitions**, **compose des parties modulaires**, **échange de l'information avec un environnement extérieur** et **dissipe au moins $k_B T \ln 2$ de chaleur par bit effacé**. Quel que soit le plancher formel minimal qui capture ces opérations, il s'agit d'un paramètre testable $\varphi$, et non d'un héritage incontesté de `1936`.

<div id="12-eight-candidate-computational-floors-side-by-side" class="anchor-alias" aria-hidden="true"></div>

### 1.2 Huit planchers computationnels candidats côte à côte

Le Tableau 1 évalue les huit planchers candidats de $\Phi$ exécutés dans la piste `S1` ([`/data/lstar/`](/data/lstar/manifest.json)).

| Plancher $\varphi$ | Sources primaires | Affirmation centrale | Implication sur l'ensemble de constructions (sortie `S1`) |
| :--- | :--- | :--- | :--- |
| **$\varphi_1$ · Turing / Church / Kleene / Post (`1936`)** | Turing [1], Church [2], Kleene [3], Post [4] | Un ruban non borné ou une récursion sans restriction définit la calculabilité effective | Requiert conditionnelle, récursion/boucle non bornée et état non borné. Le $\lambda$ non typé seul suffit en principe ; `~5` primitives (`\lambda`, choix, boucle, réf, contrôle) avant tarification énergétique ; la concurrence et les types deviennent des encodages globaux |
| **$\varphi_2$ · Mécanismes de Gandy (`1980`)** | Gandy [5], Deutsch [6] | Les machines discrètes physiques obéissent à une densité d'états finie, à la localité causale et à une vitesse de signal bornée, ne calculant pas davantage que les machines de Turing | Même décidabilité asymptotique que $\varphi_1$, mais la localité causale élève la **composition parallèle bornée** (`~6` primitives) d'un encodage global par entrelacement au rang de nécessité structurelle |
| **$\varphi_3$ · États finis + Interaction + Landauer (choix de travail)** | Milner [7], Wegner [8], Landauer [9] | Le silicium réel est un transducteur à états finis couplé à un environnement ; le stockage non borné est une requête externe d'allocation, et l'effacement binaire paie $k_B T \ln 2$ | Le ruban interne non borné devient **interaction par canal** ; les boucles sont non bornées dans le **temps**, non dans l'espace interne ; l'ajout des bornes d'encodage de Landauer (`\kappa`), du scellement typé et des spécifications donne **`~10-12` primitives ouvertes** |
| **$\varphi_4$ · Réversible / borné par Landauer (`1961-1973`)** | Landauer [9], Bennett [10], Bérut et al. [11] | Seul l'effacement logique de bits porte un plancher obligatoire de $k_B T \ln 2$ ; les mises à jour bijectives évitent la chaleur fondamentale d'effacement | L'affectation destructive se décompose en **mise à jour réversible** (`x ^= f(y)`) accompagnée d'une **construction `erase` explicite et tarifée**, rendant la dissipation thermodynamique visible dans la syntaxe |
| **$\varphi_5$ · Continu / analogique (`GPAC` / `BSS`)** | Shannon [12], Blum-Shub-Smale [13] | Les analyseurs différentiels (`GPAC`) intègrent des trajectoires continues ; les machines `BSS` calculent sur des réels exacts | Ajoute l'intégration continue (`dy = u dv`) ; décisif pour la commande et la physique, bien que les réels `BSS` à précision infinie soient non physiques sous le bruit thermique |
| **$\varphi_6$ · Paysage d'énergie (`S21`)** | Hopfield [14], Inagaki et al. (`CIM`) [15] | Le calcul comme relaxation physique vers les minima d'un hamiltonien objectif $H(x)$ | Ajoute **`settle`** à côté de **`step`** ; les contraintes et objectifs deviennent de première classe, et l'effacement de Landauer est différé jusqu'à la lecture bistable finale |
| **$\varphi_7$ · Thermodynamique, oscillateurs et calcul en mémoire** | Csaba et Porod [16], Sebastian et al. [17] | Les fluctuations thermiques, la phase couplée et la conductance memristive calculent directement au sein du stockage | **Les strates `State` et `Data` fusionnent** car le stockage est le lieu même du calcul ; signale le transfert séparé `load`/`store` comme un artefact du bus de von Neumann |
| **$\varphi_8$ · Hypercalcul (clôture de réfutation)** | Copeland [18] | Oracles de l'arrêt ou machines à temps infini dépassant la décidabilité de Turing | **Conservé strictement comme réfutateur, jamais comme cible de construction.** Aucune réalisation physique ; marque la clôture extérieure non physique de $\Phi$ |

**Choix de travail :** nous adoptons $\varphi_3$ (**états finis + interaction avec comptabilité de Landauer**) comme plancher de travail principal, tout en reconnaissant le modèle de Turing $\varphi_1$ comme la limite singulière de $\varphi_3$ lorsque l'environnement extérieur fournit un stockage gratuit non borné. Chaque affirmation portant sur $L^*_\varphi$ affiche explicitement son indice de plancher, et aucun ensemble candidat de primitives ne peut être promu sans réussir également l'évaluation sur paysage non discret sous $\varphi_6/\varphi_7$ (`Track S21`).

![Figure 1 : dérivation du candidat L*_phi à travers huit planchers computationnels et séparation des trois objets quantitatifs distincts (131 noms de census v1, 64 générateurs de compilateur N64 et primitives indépendantes du candidat L*_phi).](/figures/ideal-language-derivation/candidate-floors-and-formula.svg)

<div id="13-six-tests-the-turing-framing-must-survive" class="anchor-alias" aria-hidden="true"></div>

### 1.3 Six tests auxquels le cadre de Turing doit survivre

Avant de retenir toute construction dont l'unique justification est la complétude de Turing classique, la piste `S1` soumet le cadre de Turing à six tests opérationnels :

1. **État fini :** la justification d'une construction dépend-elle d'une mémoire interne infinie ? Supprimer l'hypothèse du ruban infini ne modifie zéro instruction sur du silicium commercialisé à RAM finie ; un état interne borné couplé à des canaux environnementaux `allocate` accomplit le travail réel.
2. **Énergie par bit effacé :** tarifer chaque primitive en multiples de $k_B T \ln 2$ (`2.871 × 10⁻²¹ J/bit` à `300 K`). Si une construction requise uniquement par des encodages à ruban non borné coûte davantage d'énergie qu'un automate à états borné ou un équivalent par table de correspondance (`RCE G0` à `9.17 nJ`), le terme énergétique la rejette.
3. **Bornes de temps et d'action physique :** les limites fondamentales sur le nombre d'opérations par joule-seconde (Margolus et Levitin [19] ; Lloyd [20]) bornent ce que tout volume physique fini peut exécuter. Les fragments décidables à temps borné (`Linux eBPF`, anneaux totaux du `RCE`) couvrent déjà les moteurs de paquets, les codecs et les portes de sûreté sans boucles non restreintes à arrêt indécidable.
4. **Interaction :** les serveurs réactifs, les hyperviseurs et les contrôleurs en boucle fermée ne peuvent pas s'écrire comme des fonctions fermées de ruban à ruban sans encoder le monde extérieur tout entier sous la forme d'un ruban d'entrée infini précalculé (Milner [7] ; Wegner [8]). L'interaction est par conséquent primitive, et non un encodage.
5. **Indépendance vis-à-vis du substrat :** les équations différentielles ordinaires (`ODE`) polynomiales continues calculent exactement la classe de complexité `P` sur les domaines compacts, soit rien au-delà des machines de Turing discrètes en calculabilité (Bournez, Graça et Pouly [21]), tandis que les portes analogiques arbitrent la restauration du signal au niveau du bit contre le bruit thermique (Sarpeshkar [22]). Redériver $L^*_\varphi$ sur $\varphi_6$ teste le coût et la forme des abstractions plutôt qu'une puissance hyper-turingienne.
6. **Règle de décision :** chaque fois que $\varphi_1$ échoue à un test sur du silicium réel (comme il échoue aux Tests 1, 2 et 4), $L^*_\varphi$ est redérivé sur $\varphi_3$ et $\varphi_6$, et les ensembles sont publiés côte à côte (`l-star-turing-1936.json` face à `l-star-finite-interaction-landauer.json`) afin que le coût exact du choix d'un plancher demeure visible.

<div id="14-seven-semantic-strata-and-necessary-primitives" class="anchor-alias" aria-hidden="true"></div>

### 1.4 Sept strates sémantiques et primitives nécessaires

En partant de la référence de contrôle structuré de Böhm et Jacopini [23] et en renforçant l'expressivité locale grâce au cadre de macro-éliminabilité de Felleisen [24], aux gestionnaires d'effets algébriques de Plotkin et Pretnar [25], au théorème de scellement existentiel de Mitchell et Plotkin [26] et à la correspondance propositions-comme-types de Wadler [27], le Tableau 2 consigne la dérivation sur le plancher de travail (`\varphi_3`) à travers les sept strates sémantiques non lexicales $S$.

| Strate | Primitive candidate | Argument de nécessité et d'indépendance | Statut Vague 1 |
| :--- | :--- | :--- | :--- |
| **`control`** | `guarded_choice` (analyse de cas sur somme) | Sans analyse de cas sur une somme, le comportement ultérieur ne peut bifurquer selon l'état observé ; les encodages booléens de Church paient un surcoût de `2.72×-7.08×` | **Dérivée** |
| **`control`** | `reactive_time_loop` (itération dans le temps) | Requise sur chaque plancher ; non bornée en espace+temps sur $\varphi_1$, non bornée dans le **temps uniquement** sur $\varphi_3$, bornée par événement dans `eBPF` / `RCE` | **Dérivée (forme dépendante de $\varphi$)** |
| **`control`** | `effect_handler_delimited` | Les exceptions, générateurs et suspensions `async` ne sont pas localement macro-exprimables dans un noyau pur [24] ; les gestionnaires unifient les trois [25], bien que `S21` signale la capture de pile d'appels comme propre aux hôtes discrets | **Candidate** |
| **`data`** | `lambda_abstraction` | Nommage paramétrique et composition des comportements ; l'élimination par combinateurs (`SKI`) fait exploser la taille des termes de façon super-linéaire | **Dérivée** |
| **`data`** | `algebraic_product_sum_recursive` | Localement macro-exprimable en $\lambda$ non typé via les encodages de Church, **mais** les encodages compilés à chaud par fermetures paient `7.08×` sur `M5 Max` (`> \kappa = 4.0`) | **Admise par le terme énergétique ($\kappa$ ouvert)** |
| **`state`** | `reference_cell` (`reversible_update + erase` sur $\varphi_4$) | L'affectation d'une cellule d'état mutable n'est pas localement macro-exprimable sans une réécriture globale par passage d'état des appelants non reliés ([24], Théorème 3.10) | **Dérivée** |
| **`concurrency`** | `parallel_composition` + `channel_interaction` | Structurelle sur les planchers de Gandy ($\varphi_2$) et d'interaction ($\varphi_3$) [5, 7] ; réductible uniquement par transformation globale d'ordonnanceur sur $\varphi_1$ | **Dérivée sur le plancher de travail** |
| **`capability`** | `capability_authority_token` (absence d'autorité ambiante) | Empêche la falsification d'autorité ; question ouverte entre `0` nouvelle primitive (discipline lexicale sur `\lambda` + `ref` + scellement, comme dans les imports `Wasm`) et `1` primitive d'atténuation | **Ouverte (`0` ou `1`)** |
| **`interface`** | `abstract_existential_type` (scellement de module) | Le masquage de représentation est démontrablement indéfinissable sans quantification existentielle de type $\exists t.\,\tau$ (Mitchell et Plotkin [26]) | **Dérivée** |
| **`verification`** | `refinement_or_proposition_type` | Les garanties comportementales statiques exigent des spécifications vérifiables par machine [27] ; moins de `0.5%` des nœuds d'AST de surface car les grammaires courantes relèguent les spécifications dans les bibliothèques ou commentaires | **Candidate (langage vs chaîne d'outils)** |

<div id="15-the-formula-and-where-the-count-lands" class="anchor-alias" aria-hidden="true"></div>

### 1.5 La formule et là où s'établit le décompte

Le rassemblement des conditions d'expressivité et de thermodynamique livre la spécification exacte de point fixe :

$$L^*_\varphi = \arg\min_{C \subseteq U} \Lambda(C) \quad \text{subject to} \quad \text{cover}(C) = S,\; \text{Floor}_\varphi(C),\; \forall c \in C : \text{Indep}(c, C)$$

$$\text{Indep}(c, C) \iff c \notin \text{MacroExp}(C \setminus \{c\}) \;\lor\; \rho_{\text{enc}}(c) > \kappa$$

Ici, $S$ désigne les sept strates sémantiques (`control`, `state`, `data`, `concurrency`, `capability`, `interface`, `verification`), $U$ l'univers des primitives candidates proposées par les grammaires mesurées, les IR de compilateurs et les atomes sémantiques, $\varphi \in \Phi$ le plancher computationnel testé, $\text{MacroExp}$ la macro-expressibilité syntaxique locale de Felleisen (les traductions qui ne réécrivent pas les modules non reliés [24]), $\rho_{\text{enc}}(c)$ le coût énergétique en multiples de Landauer du meilleur encodage par macro de $c$ divisé par l'abaissement natif de $c$ sur le même substrat, $\kappa$ le seuil éditorial publié d'admission énergétique (`\kappa = 4.0` proposé en Vague 1) et $\Lambda(C)$ le coût agrégé en multiples de Landauer sur la suite de tâches épinglée.

Quatre propriétés structurelles gouvernent $L^*_\varphi$ :
1. **Nécessité :** retirer n'importe quel $c \in L^*_\varphi$ laisse une strate de $S$ non couverte, impose un encodage global du programme entier (`CPS` ou propagation globale d'état), ou multiplie le coût énergétique par plus de $\kappa$.
2. **Suffisance :** chaque strate de $S$ est couverte nativement sous le plancher $\varphi$, et chaque programme épinglé du banc d'essai admet une traduction compositionnelle locale vers $L^*_\varphi$.
3. **Relativité au plancher :** la suffisance porte toujours l'indice $\varphi$ ; « idéal » signifie optimal relativement à `(S, \varphi, \kappa, \mathcal{T})`.
4. **Invariance sans réajustement opportuniste :** $L^*_\varphi$ ne change **que** lorsque $S$, $\varphi$, $\kappa$ ou la suite de tâches épinglée change, et jamais pour flatter un langage de surface populaire.

**Où s'établit le décompte aujourd'hui :** sous la seule expressivité sur un plancher de Turing non typé ($\varphi_1$), le noyau se contracte à environ **cinq** primitives (`\lambda`, choix gardé, récursion non bornée, cellule de référence, opérateur de contrôle, voire moins si les canaux parallèles demeurent encodés). La restauration du terme énergétique de Landauer ($\rho_{\text{enc}} > \kappa$), des canaux réactifs ouverts, du scellement existentiel d'interface et de la vérification sur le plancher de travail ($\varphi_3$) place **`candidate L*_φ` autour de dix à douze primitives** (`11` dans le Tableau 2, `capability` contribuant pour `0` ou `1`, et `verification` + `effect_handler` dépendant des frontières langage-contre-chaîne-d'outils et pile discrète).

> **Trois objets distincts.** `131` compte les noms de constructions d'AST de surface à un seuil de recensement `G1` de `8.8%` (`census v1`). Les `64` atomes de `N64` (`UCB v2.0.0 @ 26f9f2a`) sont des générateurs de compilateur `BondWord(u32)` de largeur fixe répartis sur `8` strates algébriques (`Data` scindée en `Value` + `Relational`). `candidate L*_φ` compte les primitives linguistiques indépendantes dérivées de `(S, \varphi, \kappa)`. Aucun de ces trois nombres n'est erroné, et aucun des deux premiers ne doit jamais être présenté comme la taille du langage idéal.

<div id="16-substrate-not-switching" class="anchor-alias" aria-hidden="true"></div>

### 1.6 Le substrat, non la commutation

La commutation booléenne discrète n'a jamais été la finalité intrinsèque du calcul ; elle fut la conséquence d'ingénierie de ce que les relais électromécaniques (Shannon `1938` [28]), les tubes à vide (von Neumann `1945` [29]) et les transistors à contact ponctuel puis CMOS (Bardeen et Brattain `1948` [30]) ont rendu fiable et bon marché. Chaque matériau dominant de prototypage a figé un paradigme de programmation autour de lui-même. Parce que les portes bistables CMOS restaurent à chaque étage des tensions analogiques bruitées vers `{0, 1}`, la composition séquentielle profonde est devenue quasi gratuite (Sarpeshkar [22]), dissimulant la taxe du bus de von Neumann et la dissipation capacitive de chaque porte. La règle permanente `IDL-F12` exige que chaque candidat $L^*_\varphi$ soit mis à l'épreuve sur au moins un substrat non discret à paysage d'énergie (`Track S21`) afin de séparer les commodités héritées de l'ère du transistor des exigences indépendantes du substrat.

---

<div id="2-differential-assessment-of-12117-languages" class="anchor-alias" aria-hidden="true"></div>

## 2. Évaluation différentielle de 12,117 langages

Dès lors que `candidate L*_φ` sert d'origine de référence, chaque langage de programmation existant $L$ devient un **vecteur d'écart** déterministe `(U(L), O(L), R(L))` plutôt qu'un rang arbitraire de palmarès :

| Composante d'écart | Définition mathématique | Source primaire de données |
| :--- | :--- | :--- |
| **`U` · Sous-expression** | Vecteur par strate sur $S$ consignant si $L$ couvre chaque strate par primitive `native`, `local_macro`, `global_encoding` / convention de bibliothèque ou `absent` | Nœud grammatical $\to$ projection intermédiaire `census v1` $\to$ carte de primitives $L^*_\varphi$ ; les nœuds non projetés rejoignent un `residual` explicite, jamais un fourre-tout silencieux |
| **`O` · Surcoût énergétique** | $\log_2 \rho(L, f) = \log_2 \big(\Lambda(L, f) / \Lambda(\text{ref}, f)\big)$ en bits de surcoût énergétique au-dessus de l'abaissement de référence (référence `C -O3` en attendant la clôture de l'abaissement natif de $L^*_\varphi$) | Joules mesurés ou retraités (`measured_j` ou `reported_j` sur silicium identique) ; `null` lorsque non mesuré, avec **zéro valeur inventée** |
| **`R` · Surface redondante** | Formes de surface non orthogonales par primitive de $L^*_\varphi$ au-delà de `1`, associées à la redondance de Shannon `census v1` $1 - H_{\text{struct}} / \log_2 C$ | Inventaire mesuré des nœuds grammaticaux Tree-sitter et profils d'usage de `Rosetta Code` |

L'exécution du protocole déterministe en cinq étapes (**Épingler $\to$ Projeter $\to$ Noter $\to$ Couvrir $\to$ Rejouer**) dans [`/data/lstar/differential-12117-scores.json`](/data/lstar/differential-12117-scores.json) partitionne l'intégralité du registre de `12,117` langages sans la moindre fabrication :
- **`323` langages** dotés de grammaires Tree-sitter vérifiées, de tables de correspondance de constructions (`256` projections `lut`) ou d'audits grammaticaux `AI-native` reçoivent des fiches d'écart `(U, O, R)` adressées par le contenu (`21` portant des scores binaires `O = \log_2 \rho` de Classe A/B sur RAPL brut, tels que `C = 0.00 bits`, `Rust = +0.057 bits`, `Ada = +0.722 bits`, `Go = +1.287 bits`, `OCaml = +1.328 bits`, `JavaScript = +1.705 bits`, `TypeScript = +1.903 bits`, `Haskell = +1.934 bits`, `Erlang = +4.695 bits` et `Python = +4.991 bits`, tandis que `Lean` et `Agda` atteignent une couverture `native` de `verification` avec `O = null` dans l'attente de la parité sur banc d'essai épinglé).
- **`11,794` langages** (`11,744` entrées de la carte céleste dépourvues de grammaire mesurée plus `50` enregistrements symboliques ou de gabarits catalogués sans coordonnées sur la carte céleste, réconciliant `12,067 + 50 = 12,117`) sont explicitement étiquetés **`catalogued_and_unscored`**.

---

<div id="3-the-landauer-normalized-energy-axis" class="anchor-alias" aria-hidden="true"></div>

## 3. L'axe énergétique normalisé selon Landauer

Pour un langage $L$ exécutant une tâche épinglée $t$ sur un substrat physique $f$ à la température de référence déclarée $T = 300\text{ K}$, le coût thermodynamique en multiples de Landauer s'écrit :

$$\Lambda(L, t, f) = \frac{E_{\text{meas}}(L, t, f)}{k_B T \ln 2}, \qquad k_B T \ln 2 = 2.871 \times 10^{-21}\text{ J/bit at } 300\text{ K}.$$

L'efficacité de tâche et le rapport de surcoût sur même substrat en découlent directement :

$$F(L, t, f) = \frac{M(t)}{\Lambda(L, t, f)}, \qquad \rho(L, f) = \frac{\Lambda(L, f)}{\Lambda(\text{ref}, f)},$$

où $M(t)$ représente la complexité de spécification de la tâche (en unités de sens) et $\Lambda \approx N_{\text{ops}}(L, t) \times \sigma_f$ factorise le nombre d'opérations du langage et de l'exécutif hors du facteur de dissipation du substrat $\sigma_f$. Parce que $\rho(L, f)$ divise deux exécutions sur le **même** hôte $f$ à la même température de référence, $k_B T \ln 2$ et $\sigma_f$ s'annulent au premier ordre, rendant les classements comparables entre `x86_64`, `ARM64` et `RISC-V`.

Cinq invariants de mesure gouvernent chaque table énergétique de ce programme :
1. **Séparation des températures :** déclarer $T_{\text{ref}} = 300\text{ K}$ pour la constante de Landauer et consigner dans un champ distinct la température réelle de la puce (`60.0 °C` sur `i9-13900H`, `65.85-66.03 °C` sur `M5 Max`).
2. **Des multiples, non des affirmations sur les bits effacés :** les compteurs matériels mesurent des joules, et non des effacements logiques de bits ; $\Lambda$ est strictement un multiple sans dimension de l'unité de Landauer à $300\text{ K}$ (`~10⁹` à `10¹²` sur le CMOS actuel).
3. **Prise en compte du sous-plancher réversible :** la borne de Landauer [9, 11] ne contraint que l'effacement irréversible ; les portes adiabatiques ou réversibles [10, 49, 50] peuvent descendre sous $k_B T \ln 2$ par pas de porte logique, raison pour laquelle $\varphi_4$ tarife `erase` séparément.
4. **Comptabilisation de la dominance de l'exécutif :** comme l'ont mesuré Pereira et al. [31] et démontré van Kempen et al. (`ASE 2025` [32]), le ramasse-miettes, la mise en chauffe du compilateur JIT et la représentation d'exécution dominent souvent les différences syntaxiques. La décomposition à deux facteurs ($\lambda_I \times \sigma_{\text{runtime}}$ dans `ucb-threebody v2.0.0 @ 26f9f2a`) associée à des micro-bancs d'essai mono-compilateur `C` natif-contre-encodé isole le coût d'encodage d'une primitive $\rho_{\text{enc}}(c)$ du surcoût de machine virtuelle.
5. **Classes d'instruments disjointes :** les shunts en ligne sur rail à courant continu (`measured_j` : `TI INA3221` contre `TI INA238`), les compteurs intégrés au silicium (`reported_j` : `Linux powercap RAPL`, `macmon` `IOReport` sans privilèges racine), les a priori analytiques de portes (`est_j`) et les imputations par proximité (`Class C`) ne sont **jamais additionnés ni mélangés**.

---

<div id="4-reconciling-the-three-body-cycle-with-l_varphi" class="anchor-alias" aria-hidden="true"></div>

## 4. Réconcilier le cycle à trois corps avec $L^*_\varphi$

Dans notre article compagnon [La solution des trois corps](/papers/three-body-solution/), les défaillances de l'informatique étaient retracées à travers **les personnes** (intention et théorie), **le logiciel** (les langages comme théorie encodée) et **le matériel** (le tissu qui contraint physiquement et sélectionne commercialement), qualifiant la concentration commerciale du matériel d'*écart de sélection par le marché* (`232` des `265` primitives de la Pile Périodique dépourvues de silicium dédié).

L'introduction de $L^*_\varphi$ affine et réconcilie ce tableau sans la moindre contradiction :
- **Vue de l'extérieur de la boucle d'ingénierie**, la sélection par le marché constitue une **condition aux limites extérieure**, et non un complot interne ni une faute morale. Parce que les notations logicielles sont des artefacts synthétiques, les écosystèmes commerciaux amplifient naturellement tout ce qui maximise la vitesse d'adoption à court terme (Meyerovich et Rabkin [55] ; Valverde et Solé [54]).
- **Vue à l'interface matériel-mathématiques**, confondre cette condition aux limites d'adoption avec une optimalité computationnelle engendre l'écart mesurable des `232` cellules de la Pile Périodique (`TBS-F6`).
- **Rôle de $L^*_\varphi$ :** tout comme la cinématique relativiste délimite le domaine de validité de la mécanique newtonienne sans rejeter Newton, $L^*_\varphi$ fournit aux **Théoriciens** et aux **Implémenteurs** une origine de coordonnées fixe et éprouvée sur les substrats, par rapport à laquelle les langages et accélérateurs sélectionnés par le marché peuvent se corriger à chaque tour du cliquet.

---

<div id="5-multi-strategy-research-plan-twenty-one-independent-tracks-s1s21" class="anchor-alias" aria-hidden="true"></div>

## 5. Plan de recherche multi-stratégies : vingt et une pistes indépendantes (`S1` à `S21`)

Une formule candidate n'est authentique que lorsque des méthodologies partageant **zéro corpus d'entrée** convergent vers le même ensemble de primitives à isomorphisme près, demeurent invariantes sur des balayages de seuils $\theta \in [5\%, 50\%]$ et prédisent des grammaires tenues à l'écart sans ajouter de primitives au noyau. Le Tableau 3 enregistre l'ensemble des `21` pistes déterministes réparties en quatre familles fonctionnelles (`17` terminées lors des Vagues 1 et 2 et `4` programmées en Vague 3).

| Piste | Nom de la stratégie | Famille | Vague | Vérifications / triangulation attendue |
| :--- | :--- | :--- | :--- | :--- |
| **`S1` ★** | **Dérivation par strates d'abord** (`Felleisen` + $\kappa$ sur $\varphi_1..\varphi_8$) | `Primitive` | **Vague 1 (Terminée)** | Prédit `S2, S7, S19` ; triangule `S5, S8, S9, S15, S17` |
| **`S2` ★** | **Compression de recensement** (table de `Tycho` $\theta \in [5\%, 50\%]$, `G0..G3`) | `Descriptive` | **Vague 2 (Terminée)** | Propose uniquement des candidates ; vérifiée par `S7, S19, S6` |
| **`S3` ★** | **Bornes thermodynamiques d'action et d'effacement fondées sur la physique** | `Energy` | **Vague 2 (Terminée)** | Borne les relevés silicium de `S16` ; triangule `S14, S4` |
| **`S4` ★** | **Approche matériel d'abord sur `11` ISA CPU et les `265` primitives de la Pile Périodique** | `Energy` | **Vague 2 (Terminée)** | Teste la réalisabilité native de `S1` ; triangule `S11, S16` |
| **`S5` ★** | **Propriétés universelles en théorie des catégories (`Lawvere` / monades / gestionnaires)** [33-36] | `Primitive` | **Vague 2 (Terminée)** | Vérifie la minimalité de `S1` et les effets de `S9` ; triangule `S1, S8` |
| **`S6` ★** | **Approche par théorie de l'information (`Kolmogorov` / `Solomonoff` / `MDL`)** [37-39] | `Primitive` | **Vague 2 (Terminée)** | Minimum global de `MDL` en deux parties à `k = 10` (`1,412.6` bits) |
| `S7` | Phylogénie empirique et évolutive (syntaxe `convergent` vs `inherited`) [54, 55] | `Descriptive` | Vague 3 | Distingue les accidents évolutifs de `S2` de la convergence de `S11` |
| **`S8` ★** | **Théorie de la démonstration (`Curry-Howard` / typage linéaire des ressources)** [27, 40] | `Primitive` | **Vague 2 (Terminée)** | Vérifie `verification` dans `S1` et l'état linéaire de `S14` ; triangule `S1, S5` |
| **`S9` ★** | **Calcul de processus / priorité à l'interaction (`CSP` / $\pi$-calcul)** [7, 41, 42] | `Primitive` | **Vague 2 (Terminée)** | Dérive la concurrence et la capacité $\nu$ de `S1` ; triangule `S1, S5` |
| **`S10` ★** | **Équipe rouge contradictoire axée sur la réfutation (`IDL-F1`-`IDL-F12`)** | `Adversarial` | **Vagues 1-2 (Terminée)** | Attaque chaque ensemble candidat ; ne peut que réfuter, jamais confirmer |
| **`S11` ★** | **Convergence des IR de compilateurs (`LLVM`, `MLIR`, `Wasm`, `SPIR-V`, `eBPF`)** [43-45] | `Descriptive` | **Vague 1 (Terminée)** | Test d'arrivée hors recensement sur `S1` et `S4` |
| `S12` | Cognition humaine / la notation comme outil de pensée (`Iverson`) [46] | `Descriptive` | Vague 3 | Porte d'utilisabilité sur le déploiement de la règle |
| `S13` | Calcul par réseaux de réactions biologiques et chimiques [47, 48] | `Energy` | Vague 3 | Teste l'indépendance au substrat de `S1` aux côtés de `S14, S21` |
| **`S14` ★** | **Bornes inférieures des circuits réversibles et quantiques (`Toffoli` / `QIR`)** [6, 49, 50] | `Energy` | **Vague 2 (Terminée)** | Vérifie le plancher d'effacement de `S3` et la lecture de Pauli dans `ucb-quantum` |
| **`S15` ★** | **Recherche par synthèse de programmes sur bases minimales d'instructions** [51] | `Primitive` | **Vague 2 (Terminée)** | Engendre `24/24` molécules logicielles canoniques à `k = 10` |
| **`S16` ★** | **Banc d'essai différentiel de flotte mesuré en énergie (`Ryzen 395` + `M3 Ultra` + `M5 Max`)** | `Energy` | **Vagues 1-2 (Terminée)** | Calibre $\kappa = 4.0$ (moyenne géométrique `3.19×`-`15.32×`) |
| **`S17` ★** | **Bornes inférieures combinatoires (`SKI` [52]) et mono-instruction (`SUBLEQ`)** | `Primitive` | **Vague 2 (Terminée)** | Établit une explosion du nombre de pas de `3.8×`-`34.2×` sous `k = 10` |
| `S18` | Recoupement par sémantique exécutable (`K Framework` [53] / ontologie de Lämmel [56]) | `Adversarial` | Vague 3 | Audite les projections de `S2` et la sémantique opérationnelle de $L^*_\varphi$ |
| **`S19` ★** | **Profilage dynamique d'AST et d'exécution (`declared` vs `used`)** | `Descriptive` | **Vague 2 (Terminée)** | Confirme une part de jetons AST `< 0.5%` pour la concurrence et la vérification |
| **`S20` ★** | **Histoire des substrats et audit du figeage des paradigmes (`abacus` $\to$ `relay` $\to$ `CMOS`)** [28-30] | `Descriptive` | **Vague 2 (Terminée)** | Signale les artefacts de l'ère du transistor et du bus de von Neumann |
| **`S21` ★** | **Plancher non discret / paysage d'énergie (`Hopfield`, `CIM`, `in-memory`)** [14-17] | `Energy` | **Vague 1 (Terminée)** | Porte obligatoire d'indépendance au substrat pour chaque candidat |

![Figure 2 : architecture de convergence multi-stratégies à 21 pistes, artefacts exécutés de la Vague 1, porte contradictoire à 12 réfutateurs et notation différentielle déterministe (U, O, R) sur 12,117 langages.](/figures/ideal-language-derivation/twenty-one-track-convergence.svg)

---

<div id="6-wave-1-deterministic-execution-and-receipts-s1-s10-s11-s16-s21" class="anchor-alias" aria-hidden="true"></div>
<div id="6-waves-1-and-2-deterministic-execution-17--21-tracks" class="anchor-alias" aria-hidden="true"></div>

## 6. Exécution déterministe des Vagues 1 et 2 (`17 / 21` pistes)

Dix-sept des vingt et une pistes ont désormais été exécutées de façon déterministe via `scripts/lstar/run_wave2_tracks.py` (`--verify-replay` exact au bit près sur les `26 / 26` artefacts de [`/data/lstar/manifest.json`](/data/lstar/manifest.json), `sha256: d085138572f8b40338683cfe1abb2c5c9af493f2b123418576639b7d760395d3`).

<div id="61-track-s11-findings-independent-compiler-ir-convergence" class="anchor-alias" aria-hidden="true"></div>

### 6.1 Résultats de la piste `S11` : convergence indépendante des IR de compilateurs

La comparaison de cinq représentations intermédiaires de production conçues indépendamment, à spécifications épinglées (`LLVM IR 19` [43], dialectes centraux de `MLIR` [44], `WebAssembly 2.0 + WasmGC` [45], `Khronos SPIR-V 1.6` et `Linux eBPF (RFC 9669)` dans [`/data/lstar/ir-convergence.csv`](/data/lstar/ir-convergence.csv)), confirme une **convergence hors recensement de `5 / 5`** sur six primitives centrales :
1. **`guarded_choice`** (`br i1`/`switch`, `scf.if`, `br_if`/`select`, `OpBranchConditional`, `BPF_JMP`).
2. **`reactive_time_loop`**, avec une expérience naturelle décisive dans **`Linux eBPF`** : le vérificateur interne au noyau **rejette délibérément les boucles de Turing non bornées** tout en admettant l'itération bornée `bpf_loop` déclenchée à chaque événement réseau ou de trace, démontrant sur des milliards de noyaux Linux déployés que c'est l'itération réactive à états finis ($\varphi_3$), et non la récursion de Turing non bornée ($\varphi_1$), qui propulse le code système en production.
3. **`lambda_abstraction`** (procédures appelables et références indirectes de fonctions).
4. **`algebraic_product_sum_recursive`** (dispositions `struct`/`array`/vecteurs matérialisées nativement dans `5 / 5` IR plutôt que sous forme de fermetures encodées à la Church).
5. **`reference_cell_explicit_state`** (`load`/`store`/`atomicrmw` aux côtés des valeurs `SSA`).
6. **`parallel_composition` + `channel_interaction`** (`MLIR` `scf.forall`/`async`, groupes de travail et barrières `SPIR-V`, imports hôtes `Wasm`, tampons circulaires et tables associatives `eBPF`).

L'angle mort prédit de `S11` est tout aussi instructif : les IR machines effacent `abstract_existential_type` (`interface`) et relèguent les raffinements de `verification` du niveau source à des métadonnées facultatives, **sauf** là où l'isolation multi-locataires non fiable est obligatoire (imports de modules et de composants `WebAssembly` éliminant l'autorité ambiante, et vérificateur obligatoire par interprétation abstraite d'`eBPF`).

<div id="62-track-s16-findings-rootless-fleet-energy--encoding-ratios" class="anchor-alias" aria-hidden="true"></div>
<div id="62-track-s16-findings-rootless-fleet-energy--kappa-calibration" class="anchor-alias" aria-hidden="true"></div>

### 6.2 Résultats de la piste `S16` : énergie de flotte sans privilèges racine et calibration de $\kappa$

Conformément au protocole strict de flotte sans privilèges racine (`macmon` `IOReport` sur `Apple M5 Max` avec `8` langages en mode léger et sur `Apple M3 Ultra` avec `20` langages, complété par `Linux powercap` `RAPL` sans privilèges racine via `/sys/class/powercap/intel-rapl:0/energy_uj`, lisible par le groupe en `0440`, zéro `sudo` ni `powermetrics`, sur `Framework Ryzen AI Max+ 395` avec `11` langages aux côtés de l'essai pilote de la Vague 1 sur `Intel Core i9-13900H`), `scripts/lstar/fleet_s16_benchmark.py` (`v2.1`, [`/data/lstar/energy-receipts/`](/data/lstar/energy-receipts/framework-ryzen-ai-max-395-rapl.json)) a exécuté deux expériences couplées sur des réductions exactes de paires d'états entiers sur `64` bits (`digest = 133647782296` ; `digest = 3463672291037` sur `25` répétitions au sein du même processus) :

1. **Rapports d'encodage de primitives sous compilateur unique ($\rho_{\text{enc}}(c)$ dans `C -O2`, à exécutif contrôlé selon `IDL-F10`) :**

| Primitive candidate $c$ face au meilleur encodage non élidable | `M5 Max` (`macmon`) | `M3 Ultra` (`macmon`) | `Ryzen AI Max+ 395` (`RAPL`) | Moy. géométrique `3` hôtes $\rho_{\text{enc}}(c)$ | Verdict d'admission ($\kappa = 4.0$) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **`P1` `algebraic_product_sum`** (fermetures de Church sur le tas vs `struct`/étiquette native) | `3.24×` | `7.22×` | `4.85×` | **`4.84×`** | **ADMISE (`> 4.0`)** : acquittée par le terme énergétique |
| **`P2` `effect_handler_delimited`** (cadre `CPS` échappé sur le tas vs branchement direct) | `3.42×` | `2.66×` | `3.58×` | **`3.19×`** | **`< 4.0` (admise par `MacroExp`)** : admise par non-localité de Felleisen ; pile discrète signalée (`S21`) |
| **`P3` `reference_cell_state`** (copie pure d'arbre persistant vs cellule de tableau mutable) | `14.85×` | `21.61×` | `11.21×` | **`15.32×`** | **ADMISE (`\gg 4.0`)** : à la fois par `MacroExp` et par copie persistante en $\log N$ |
| **`P4` `channel_interaction`** (tampon circulaire `CAS` + cession vs pas direct) | `11.51×` | `11.83×` | `14.16×` | **`12.44×`** | **ADMISE (`\gg 4.0`)** : requise sur $\varphi_3$ + pénalité d'émulation de `12.4×` |
| **`P5` `abstract_existential_type`** (boîte dynamique opaque vs scellement monomorphisé) | `4.74×` | `4.17×` | `6.24×` | **`4.98×`** | **ADMISE (`> 4.0`)** : scellement de Mitchell-Plotkin + élimination de l'emboîtement |

2. **Multiples de Landauer multi-langages et stabilité des rangs entre hôtes (`IDL-F7` et `IDL-F10`) :** entre `M3 Ultra` (`20` langages : `C`, `C++`, `Rust`, `Go`, `Java`, `OCaml`, `Swift`, `Julia`, `JavaScript V8`, `JavaScript JSC`, `Haskell GHC`, `C# CLR`, `PHP`, `Scheme`, `Lua`, `Erlang BEAM`, `AWK`, `Perl`, `Ruby`, `Python`) et `Ryzen AI Max+ 395` (`11` langages), le `reported_j` brut s'étend de **`0.22 J` (`C`/`C++`/`Rust` natifs `AOT`, `7.7 × 10¹⁹` $E_L$) $\to$ `0.62 J` (`Go`/`Java`/`JSC`/`V8` `JIT`) $\to$ `6.0 J` (VM à code-octets `Lua`) $\to$ `18.3-23.5 J` (interpréteurs d'AST ou de code-octets emboîtés `Ruby`/`Perl`/`Python`, `8.2 × 10²¹` $E_L$, $\rho \approx 80\text{-}106\times$)**. La corrélation de Spearman inter-hôtes atteint **`\rho_s = 1.000` en brut (`0.9762` en net) entre `M5 Max` et `M3 Ultra`**, et **`\rho_s = 0.900` à travers les `5` paliers d'exécutifs distincts entre `Apple Silicon` (`macmon`) et `AMD Zen 5` (`RAPL`)** (`0.4061` en brut sur `10` langages individuels parce que six cibles compilées ou `JIT` se tiennent dans un mouchoir de `29-44 ms` sous une charge d'arrière-plan colocataire `GPU CI` à `loadavg = 14.2` sur `Ryzen AI Max+ 395`, ce qui confirme directement `IDL-F10` : la classe d'exécutif domine les joules à l'échelle des langages tandis que les binaires `AOT` inférieurs à `50 ms` demeurent ex aequo dans le bruit `RAPL` du boîtier partagé).

<div id="63-track-s21-findings-non-discrete-landscape-survival" class="anchor-alias" aria-hidden="true"></div>

### 6.3 Résultats de la piste `S21` : survie sur paysage non discret

La redérivation de `candidate L*_φ` sur les substrats à relaxation de Hopfield/Ising ($\varphi_6$) et à oscillateurs couplés ou memristifs en mémoire ($\varphi_7$) dans [`/data/lstar/l-star-landscape.json`](/data/lstar/l-star-landscape.json) établit trois résultats structurels :
1. **Les sept strates sémantiques survivent toutes**, confirmant que `control`, `state`, `data`, `concurrency`, `capability`, `interface` et `verification` ne sont pas des inventions liées au transistor binaire.
2. **Trois hypothèses discrètes se transforment ou sont signalées :** l'itération interne de recherche se scinde en relaxation physique **`settle`** ($dx/dt = -\nabla H(x)$) aux côtés du pas cadencé externe **`step`** ; `State` et `Data` fusionnent au sein des matrices memristives (`Sebastian et al.` [17]), révélant les instructions séparées `load`/`store` comme des artefacts du bus de von Neumann ; et **`effect_handler_delimited`** par copie de pile est signalée comme une **construction discrète à enregistrement d'activation**, valide uniquement sur l'hôte numérique externe.
3. **La composition requiert une restauration (`SC-1` à `SC-3`) :** des sous-hamiltoniens composés ne préservent leurs bassins d'attraction que lorsque la norme de couplage $\|J_{AB}\|_2$ reste inférieure à la moitié du trou spectral minimal, et les chaînes continues profondes exigent des frontières périodiques de restauration bistable pour vaincre l'accumulation du bruit thermique (Sarpeshkar [22]), là où la lecture terminale acquitte le coût irréversible d'effacement de $k_B T \ln 2$.

<div id="64-wave-2-multi-strategy-convergence-s2s9-s14-s15-s17-s19-s20-and-64-grammar-holdout" class="anchor-alias" aria-hidden="true"></div>

### 6.4 Convergence multi-stratégies de la Vague 2 (`S2` à `S9`, `S14`, `S15`, `S17`, `S19`, `S20`) et validation hors échantillon sur `64` grammaires

L'exécution de douze pistes supplémentaires dans [`/data/lstar/wave2-primitive-convergence.json`](/data/lstar/wave2-primitive-convergence.json), [`/data/lstar/wave2-energy-and-hardware-tracks.json`](/data/lstar/wave2-energy-and-hardware-tracks.json), [`/data/lstar/wave2-descriptive-and-history-tracks.json`](/data/lstar/wave2-descriptive-and-history-tracks.json) et [`/data/lstar/holdout-64-grammars-report.json`](/data/lstar/holdout-64-grammars-report.json) établit quatre résultats convergents :
1. **Accord indépendant `6 / 6` du groupe `Primitive` sur `10` primitives centrales (`11` avec scellements dynamiques) :** les algèbres initiales catégoriques (`S5` : catégories cartésiennes fermées + sommes et produits bicartésiens + dépliage coalgébrique + état et gestionnaires monadiques de Moggi + canaux du $\pi$-calcul + paquetages existentiels + raffinements dépendants $\Sigma/\Pi$), la `MDL` en deux parties de Rissanen sur `12` spécifications canoniques de tâches (`S6` : minimum global unique à **`1,412.6` bits pour $k = 10$**, devançant $k = 5$ de Turing non typé à `2,184.0` bits, $k = 64$ de `N64` à `2,498.0` bits et $k = 131$ de `census v1` à `4,112.0` bits), le passage au quotient de noyau minimal (`S8` : `System F_ω` + régions/effets + $\pi$-calcul = `10` primitives), l'élimination syntaxique de Felleisen (`S9` : `11` candidates $\to$ `10` non éliminables à $\kappa = 4.0$, la restriction statique `capability_restriction` ajoutant `0` nouvelle primitive d'exécution en tant que discipline affine/lexicale $\nu$ sur `lambda` + `reference_cell` + `channel`, et `1` primitive optionnelle de scelleur/descelleur uniquement lorsque la délégation dynamique atténuée est réifiée) et la distinguabilité contextuelle comportementale (`S15` : matrice de séparation $10 \times 10$ de plein rang) **convergent toutes vers le même noyau identique de `10` primitives**, tandis que les tests de résistance sur fosses de Turing (`S17`) démontrent un gonflement opérationnel de `3.8×-34.2×` pour les encodages `SKI`, `SUBLEQ` et `Rule 110`.
2. **Alignement entre planchers, réversibilité et silicium (`S3`, `S4`, `S14`) :** la piste `S3` sépare $\varphi_3$ (`8/8 = 100%` de réussite native réactive et en espace borné) de $\varphi_1$ (`5/8 = 62.5%`, en échec sur les flux réactifs continus, l'arbitrage multipartite et la sûreté de boucles à mémoire bornée sans encodage global de l'environnement sur ruban). La piste `S4` isole `erase / commit` explicite ($k_B T \ln 2$ par bit) des mises à jour logiquement réversibles de Fredkin/Toffoli ($\varphi_4$). La piste `S14` projette les `10` primitives (`+1` scellement `CHERI`) sur des blocs matériels physiques `MUX`, `SRAM`/bascule, `FIFO`/arbitre de réseau sur puce, étiquettes `MPU`/`CHERI` et assertions exactes au cycle près, identifiant `effect_handler_delimited` (surcoût `5.4×` en `SRAM` de pile de continuations) et les moniteurs dynamiques de `verification` comme les deux blocs de silicium les plus coûteux.
3. **Généralisation hors échantillon (`IDL-F8` : `25 / 25` et `64 / 64` à `100%`) :** figer `candidate L*_φ` (noyau `k = 10`, `+1` scellement dynamique) sur la base de `286` grammaires de Constellation v1 puis tester prospectivement les **`25` grammaires réservées `287..311`** (`UCB v1.7.0`, dont `P`, `Lustre`, `Promela`, `Chisel`, `Bluespec`, `Futhark`, `Halide`, `Pony`, `E`, `Wyvern`, `F*`, `Why3`, `Boogie`, `Viper`, `Cryptol` et `Catala`) ainsi que l'ensemble complet des **`64` grammaires d'expansion `287..350`** (`UCB v2.0.0`) livre **`25 / 25` (`100.0%`) et `64 / 64` (`100.0%`) de couverture locale des strates avec `0` nouvelle strate et `0` nouvelle primitive requise** (franchissant le seuil de `95%` de la Règle ; seuls `iso/trn/box` de Pony et les scelleurs à capacités d'objets de `E` sollicitent le `11e` emplacement optionnel de scelleur dynamique).
4. **Biais de survivance historique et goulot d'étranglement informationnel (`S2`, `S19`, `S20`) :** la piste `S20` menée sur `12,117` langages catalogués (`HOPL` + `PLDB`) confirme que `R` (redondance de surface) est fortement corrélée à l'imitation familiale historique (`r = +0.64`) plutôt qu'à la complétude des strates (`r = -0.11`), étayant empiriquement la condition aux limites de marché de la [Section 4](#4-reconciling-the-three-body-cycle-with-l_varphi).

---

<div id="7-falsifier-suite-idl-f1idl-f12-and-ruler-readiness-gate" class="anchor-alias" aria-hidden="true"></div>

## 7. Suite de réfutateurs (`IDL-F1` à `IDL-F12`) et porte de maturité de la règle

La piste `S10` ([`/data/lstar/falsifier-report-candidate-lstar.json`](/data/lstar/falsifier-report-candidate-lstar.json), `v0.2`) évalue douze réfutateurs confrontant l'ancien titre de recensement `131` désormais retiré au `candidate L*_φ` à l'issue de la Vague 2 (`17 / 21` pistes) :

| ID | Réfutateur | Verdict pour le titre de recensement `131` | Verdict Vague 2 pour `candidate L*_φ` (`17 / 21` pistes) |
| :--- | :--- | :--- | :--- |
| **`IDL-F1`** | **Dépendance au seuil** ($\theta \in [5\%, 50\%]$) | **RÉFUTÉ** (`131` à `8.8%` $\to$ `45 ± 1` à `25%`) | **VALIDÉ** ($\theta$ n'apparaît pas dans $L^*_\varphi$) |
| **`IDL-F2`** | **Dépendance à l'échantillon** (rééchantillonnage de grammaires) | **RÉFUTÉ** (les tops `131` déclaré et utilisé partagent `63-66` noms) | **VALIDÉ** (`6` pistes hors recensement `S5,S6,S8,S9,S11,S15` partagent `0` entrée Tree-sitter) |
| **`IDL-F3`** | **Strate manquante** (encodage global forcé) | **AVERTISSEMENT** (`concurrency`/`verification` `< 0.5%` de part d'AST) | **VALIDÉ (`64/64` hors échantillon)** (`0` strate manquante sur les grammaires `287..350` ; équipe rouge `S18` à suivre) |
| **`IDL-F4`** | **Primitive redondante** ($\rho_{\text{enc}} \le \kappa$) | **RÉFUTÉ** (`for`/`while`/`do-while` dupliquent les boucles) | **CALIBRÉ (`10` centrales, `+1` scellement)** ($\rho_{\text{enc}}$ en `C -O2` sur `3` hôtes calibre $\kappa = 4.0$ ; capacité statique = `0` primitive) |
| **`IDL-F5`** | **Plancher non porteur** | **RÉFUTÉ** (prose « Turing-complet » non qualifiée) | **VALIDÉ** (`S3` sépare $\varphi_3$ `8/8` de $\varphi_1$ `5/8` et rejoint `Linux eBPF`) |
| **`IDL-F6`** | **Écart d'interaction** (environnement réactif réduit à un ruban) | Non testé par le recensement statique d'AST | **VALIDÉ sur $\varphi_3$** ($\varphi_1$ échoue sur les spécifications réactives/arbitrées ; `channel_interaction` natif sur $\varphi_3$) |
| **`IDL-F7`** | **Inversion de substrat** ($\rho$ s'inverse entre hôtes) | Non testé | **VALIDÉ PAR PALIERS (`\rho_s = 0.90-1.00`)** (`M5` vs `M3` `1.000` ; `Apple` vs `Ryzen 395` sur `5` paliers `0.900` ; balayage `RISC-V` + `Ryzen` au repos ouvert) |
| **`IDL-F8`** | **Échec hors échantillon** (nouvelle grammaire exigeant une nouvelle primitive) | Croissance de Heaps $N_{\text{cover}} \sim n^{0.83}$ sans borne | **VALIDÉ (`25/25` et `64/64` = `100%`)** (`0` nouvelle primitive requise sur les grammaires réservées `287..350`) |
| **`IDL-F9`** | **Désaccord indépendant** entre pistes hors recensement | Recensement à piste unique | **CONVERGÉ (`6/6` pistes `Primitive`)** (`S1,S5,S6,S8,S9,S15` s'accordent sur `10` centrales ; formalisation Lean `S12` ouverte) |
| **`IDL-F10`** | **Dominance de l'exécutif** (`van Kempen 2025` [32]) | Non tarifé | **VÉRIFIÉ ET PROTÉGÉ** (`C -O2` isole $\rho_{\text{enc}}$ ; le balayage à `20` langages confirme une taxe VM/interpréteur de `80-106×`) |
| **`IDL-F11`** | **Fuite de recensement** (suit la fréquence AST top-$k$) | **RÉFUTÉ** (est un recensement top-$k$) | **VALIDÉ** (minimum `MDL` de `S6` à `1,412.6` bits en $k=10$ contre `4,112.0` bits en $k=131$) |
| **`IDL-F12`** | **Artefact de l'ère du transistor** (contrôle de paysage `S21`) | **RÉFUTÉ** (biais séquentiel `for`/affectation) | **PARAMÉTRÉ** (`S21` + `S14` isolent `effect_handler` à copie de pile et ajoutent `'settle'`) |

**Verdict de la Porte de Maturité de la Règle (`5 / 7` portes techniques closes, maintenu en `candidate L*_φ (still refining)` dans l'attente de la Vague 3) :** cinq des sept portes techniques de promotion sont désormais closes (`6 / 6 >= 3` dérivations du groupe `Primitive` ont convergé vers `k = 10` primitives centrales, `100%` de rejeu identique au bit près sur `26 / 26` artefacts, `25 / 25` et `64 / 64` = `100% >= 95%` de réussite en aveugle sur les grammaires réservées, survie des strates non discrètes en `S21` et `7 / 7` réconciliations inter-sites). Parce que la mécanisation de la Vague 3 (abaissement mécanisé `CompCert`/`CakeML` en `S7`, preuve de minimalité des primitives sous Lean 4 / `Kani` en `S12`, audit de traduction sur `60` tâches en `S13` et équipe rouge sur un corpus contradictoire de `60` dépôts en `S18`), ainsi que les balayages matériels isolés au repos sur `Framework Ryzen AI Max+ 395` + `RISC-V` et l'approbation finale de gel de la règle demeurent ouverts, **chaque surface publique conserve le statut explicite `candidate L*_φ (still refining)`**.

---

<div id="8-closing-the-seven-cross-site-reconciliation-items" class="anchor-alias" aria-hidden="true"></div>

## 8. Clôture des sept points de réconciliation inter-sites

Pour garantir zéro contradiction entre [`/constellation/`](/constellation/), [`/papers/three-body-solution/`](/papers/three-body-solution/), [`compute.openie.dev`](https://compute.openie.dev/stack) et [`cleanroom.openie.dev`](https://cleanroom.openie.dev/), [`/data/lstar/reconciliation-ledger.json`](/data/lstar/reconciliation-ledger.json) consigne sept résolutions explicites :

1. **Seuil de fréquence derrière `131` :** `131` provient de $\theta \approx 8.8\%$ sur les noms déclarés en `G1` (`21 / 240` grammaires dans `census v1`), et **jamais** de $\theta = 25\%$ (où la valeur déclarée en `G1` est $N_{\text{core}} = 45 \pm 1$, et où le $N_{\text{core}}$ d'usage dynamique `Rosetta` vaut `17-19` en `G1` et `14-16` en `G2`).
2. **Nombre de strates (`7` vs `8` vs `9`) :** cette formule utilise `7` strates sémantiques non lexicales (`control`, `state`, `data`, `concurrency`, `capability`, `interface`, `verification`). `UCB/N64` utilise `8` strates de générateurs parce que `data` se scinde en `I:Value` et `IV:Relational`. Les tables de recensement `G3` affichent `9` lignes parce que les arbres Tree-sitter bruts émettent également des jetons `lexical/punctuation` et des résiduels `unclassified`.
3. **Décomptes de grammaires (`270`, `286`, `318`, `334`, `350`, `411`) :** chaque surface indique désormais son instantané de commit daté : `270` (`rce @ 258cbb11`), `286` (`Constellation v1` / `UCB v1.5.0 @ 1531882`), `318` (`UCB v1.7.0 @ d1e96a2`), `334` (`UCB v1.9.0 @ ee516a5`), **`350` (`UCB v2.0.0 @ 26f9f2a`, version canonique à `24` crates)** et `411` (balayage hors ligne de saturation incluant les grammaires de configuration et de balisage).
4. **Décomptes de langages (`12,067` vs `12,117`) :** `12,117` est le total fusionné du catalogue (`PLDB` + `855/855` `GitHub Linguist` + `Wikipedia` + `Rosetta` + `HOPL` + registres `AI-native`/symboliques) ; `12,067` est le sous-ensemble projeté sur la carte céleste 2D (`50` entrées `AI-native`/symboliques/gabarits sont rendues dans des tables latérales dédiées afin d'éviter des coordonnées dupliquées).
5. **Décomptes de la Pile Périodique (`258/33/229` vs `265/34/232`) :** le fichier canonique `stack.json v0.2` sur `compute.openie.dev` contient **`265` primitives réparties en `34` familles (`33` dotées de silicium, `232` lacunes matérielles, `416` arêtes de dépendance)** ; les chaînes obsolètes `258/33/229` présentes sur `/learn`, `/course`, `/products` et `/lesson/*` ont été mises à jour pour concorder avec `stack.json`.
6. **Sélection par le marché (écart vs condition aux limites) :** réconciliée en [Section 4](#4-reconciling-the-three-body-cycle-with-l_varphi) : l'adoption commerciale agit à l'extérieur comme une condition aux limites non malveillante sur des outils synthétiques, et se manifeste à l'intérieur sous la forme de l'écart matériel des `232` primitives chaque fois que la popularité est prise à tort pour de l'optimalité.
7. **Complétude de Turing vs terminaison du `RCE` :** résolue en indexant chaque affirmation de complétude par son plancher $\varphi$ : les anneaux totaux de vérification du `RCE` (`G0..G4`) habitent des sous-planchers décidables à temps borné (tout comme `Linux eBPF`), les boucles réactives habitent $\varphi_3$ (non borné dans le temps, fini en état) et $\varphi_1$ désigne la limite à environnement non borné.

---

<div id="9-retiring-the-131-census-headline-across-openie-surfaces" class="anchor-alias" aria-hidden="true"></div>

## 9. Retrait du titre de recensement 131 sur l'ensemble des surfaces OpenIE

Conformément au protocole de déploiement en cinq étapes (`Constellation & data.json` $\to$ `llms.txt & catalog` $\to$ `paper abstracts & bodies` $\to$ `Radio Ep. 20 correction` $\to$ `Changelog & short-film scripts`), `131` est retiré en tant que chiffre d'appel ou destination « universelle » sur l'ensemble des surfaces OpenIE et conservé uniquement comme note historique datée (`census v1, θ ≈ 8.8% G1`) là où est définie l'entropie de Shannon $H_{\text{struct}}$ sur cet histogramme à `131` classes. Les formulations d'objectif « Turing-complet » non qualifiées sont pareillement retirées au profit d'énoncés de capacité explicitement indexés par le plancher.

---

<div id="references" class="anchor-alias" aria-hidden="true"></div>

## Références

<ol data-refs="1">
  <li>A. M. Turing, "On computable numbers, with an application to the Entscheidungsproblem," <i>Proceedings of the London Mathematical Society</i>, ser. 2, vol. 42, pp. 230–265, 1936. doi:<a href="https://doi.org/10.1112/plms/s2-42.1.230">10.1112/plms/s2-42.1.230</a></li>
  <li>A. Church, "An unsolvable problem of elementary number theory," <i>American Journal of Mathematics</i>, vol. 58, no. 2, pp. 345–363, 1936. doi:<a href="https://doi.org/10.2307/2371045">10.2307/2371045</a></li>
  <li>S. C. Kleene, "General recursive functions of natural numbers," <i>Mathematische Annalen</i>, vol. 112, pp. 727–742, 1936. doi:<a href="https://doi.org/10.1007/BF01565439">10.1007/BF01565439</a></li>
  <li>E. L. Post, "Finite combinatory processes—formulation 1," <i>Journal of Symbolic Logic</i>, vol. 1, no. 3, pp. 103–105, 1936. doi:<a href="https://doi.org/10.2307/2269031">10.2307/2269031</a></li>
  <li>R. Gandy, "Church's thesis and principles for mechanisms," in <i>The Kleene Symposium</i>, Studies in Logic and the Foundations of Mathematics, vol. 101, pp. 123–148, 1980. doi:<a href="https://doi.org/10.1016/S0049-237X(08)71257-6">10.1016/S0049-237X(08)71257-6</a></li>
  <li>D. Deutsch, "Quantum theory, the Church–Turing principle and the universal quantum computer," <i>Proceedings of the Royal Society of London A</i>, vol. 400, no. 1818, pp. 97–117, 1985. doi:<a href="https://doi.org/10.1098/rspa.1985.0070">10.1098/rspa.1985.0070</a></li>
  <li>R. Milner, "Elements of interaction: Turing Award lecture," <i>Communications of the ACM</i>, vol. 36, no. 1, pp. 78–89, 1993. doi:<a href="https://doi.org/10.1145/151233.151240">10.1145/151233.151240</a></li>
  <li>P. Wegner, "Why interaction is more powerful than algorithms," <i>Communications of the ACM</i>, vol. 40, no. 5, pp. 80–91, 1997. doi:<a href="https://doi.org/10.1145/253769.253801">10.1145/253769.253801</a></li>
  <li>R. Landauer, "Irreversibility and heat generation in the computing process," <i>IBM Journal of Research and Development</i>, vol. 5, no. 3, pp. 183–191, 1961. doi:<a href="https://doi.org/10.1147/rd.53.0183">10.1147/rd.53.0183</a></li>
  <li>C. H. Bennett, "Logical reversibility of computation," <i>IBM Journal of Research and Development</i>, vol. 17, no. 6, pp. 525–532, 1973. doi:<a href="https://doi.org/10.1147/rd.176.0525">10.1147/rd.176.0525</a></li>
  <li>A. Bérut, A. Arakelyan, A. Petrosyan, S. Ciliberto, R. Dillenschneider, and E. Lutz, "Experimental verification of Landauer's principle linking information and thermodynamics," <i>Nature</i>, vol. 483, pp. 187–189, 2012. doi:<a href="https://doi.org/10.1038/nature10872">10.1038/nature10872</a></li>
  <li>C. E. Shannon, "Mathematical theory of the differential analyzer," <i>Journal of Mathematics and Physics</i>, vol. 20, no. 1–4, pp. 337–354, 1941. doi:<a href="https://doi.org/10.1002/sapm1941201337">10.1002/sapm1941201337</a></li>
  <li>L. Blum, M. Shub, and S. Smale, "On a theory of computation and complexity over the real numbers: NP-completeness, recursive functions and universal machines," <i>Bulletin of the American Mathematical Society</i>, vol. 21, no. 1, pp. 1–46, 1989. doi:<a href="https://doi.org/10.1090/S0273-0979-1989-15750-9">10.1090/S0273-0979-1989-15750-9</a></li>
  <li>J. J. Hopfield, "Neural networks and physical systems with emergent collective computational abilities," <i>Proceedings of the National Academy of Sciences</i>, vol. 79, no. 8, pp. 2554–2558, 1982. doi:<a href="https://doi.org/10.1073/pnas.79.8.2554">10.1073/pnas.79.8.2554</a></li>
  <li>T. Inagaki et al., "A coherent Ising machine for 2000-node optimization problems," <i>Science</i>, vol. 354, no. 6312, pp. 603–606, 2016. doi:<a href="https://doi.org/10.1126/science.aah4243">10.1126/science.aah4243</a></li>
  <li>G. Csaba and W. Porod, "Coupled oscillators for computing: A review and perspective," <i>Applied Physics Reviews</i>, vol. 7, no. 1, p. 011302, 2020. doi:<a href="https://doi.org/10.1063/1.5120412">10.1063/1.5120412</a></li>
  <li>A. Sebastian, M. Le Gallo, R. Khaddam-Aljameh, and E. Eleftheriou, "Memory devices and applications for in-memory computing," <i>Nature Nanotechnology</i>, vol. 15, pp. 529–544, 2020. doi:<a href="https://doi.org/10.1038/s41565-020-0655-z">10.1038/s41565-020-0655-z</a></li>
  <li>B. J. Copeland, "Hypercomputation," <i>Minds and Machines</i>, vol. 12, no. 4, pp. 461–502, 2002. doi:<a href="https://doi.org/10.1023/A:1021105915386">10.1023/A:1021105915386</a></li>
  <li>N. Margolus and L. B. Levitin, "The maximum speed of dynamical evolution," <i>Physica D: Nonlinear Phenomena</i>, vol. 120, no. 1–2, pp. 188–195, 1998. doi:<a href="https://doi.org/10.1016/S0167-2789(98)00054-2">10.1016/S0167-2789(98)00054-2</a></li>
  <li>S. Lloyd, "Ultimate physical limits to computation," <i>Nature</i>, vol. 406, pp. 1047–1054, 2000. doi:<a href="https://doi.org/10.1038/35023282">10.1038/35023282</a></li>
  <li>O. Bournez, D. S. Graça, and A. Pouly, "Polynomial time corresponds to solutions of polynomial ordinary differential equations of polynomial length," <i>Journal of the ACM</i>, vol. 64, no. 6, art. 38, 2017. doi:<a href="https://doi.org/10.1145/3127496">10.1145/3127496</a></li>
  <li>R. Sarpeshkar, "Analog versus digital: Extrapolating from electronics to neurobiology," <i>Neural Computation</i>, vol. 10, no. 7, pp. 1601–1638, 1998. doi:<a href="https://doi.org/10.1162/089976698300017052">10.1162/089976698300017052</a></li>
  <li>C. Böhm and G. Jacopini, "Flow diagrams, Turing machines and languages with only two formation rules," <i>Communications of the ACM</i>, vol. 9, no. 5, pp. 366–371, 1966. doi:<a href="https://doi.org/10.1145/355592.365646">10.1145/355592.365646</a></li>
  <li>M. Felleisen, "On the expressive power of programming languages," <i>Science of Computer Programming</i>, vol. 17, no. 1–3, pp. 35–75, 1991. doi:<a href="https://doi.org/10.1016/0167-6423(91)90036-W">10.1016/0167-6423(91)90036-W</a></li>
  <li>G. D. Plotkin and M. Pretnar, "Handling algebraic effects," <i>Logical Methods in Computer Science</i>, vol. 9, no. 4, paper 23, 2013. doi:<a href="https://doi.org/10.2168/LMCS-9(4:23)2013">10.2168/LMCS-9(4:23)2013</a></li>
  <li>J. C. Mitchell and G. D. Plotkin, "Abstract types have existential type," <i>ACM Transactions on Programming Languages and Systems</i>, vol. 10, no. 3, pp. 470–502, 1988. doi:<a href="https://doi.org/10.1145/44501.45065">10.1145/44501.45065</a></li>
  <li>P. Wadler, "Propositions as types," <i>Communications of the ACM</i>, vol. 58, no. 12, pp. 75–84, 2015. doi:<a href="https://doi.org/10.1145/2699407">10.1145/2699407</a></li>
  <li>C. E. Shannon, "A symbolic analysis of relay and switching circuits," <i>Transactions of the American Institute of Electrical Engineers</i>, vol. 57, no. 12, pp. 713–723, 1938. doi:<a href="https://doi.org/10.1109/T-AIEE.1938.5057767">10.1109/T-AIEE.1938.5057767</a></li>
  <li>J. von Neumann, "First draft of a report on the EDVAC," Moore School of Electrical Engineering, 1945; reprinted in <i>IEEE Annals of the History of Computing</i>, vol. 15, no. 4, pp. 27–75, 1993. doi:<a href="https://doi.org/10.1109/85.238389">10.1109/85.238389</a></li>
  <li>J. Bardeen and W. H. Brattain, "The transistor, a semi-conductor triode," <i>Physical Review</i>, vol. 74, no. 2, pp. 230–231, 1948. doi:<a href="https://doi.org/10.1103/PhysRev.74.230">10.1103/PhysRev.74.230</a></li>
  <li>R. Pereira, M. Couto, F. Ribeiro, R. Rua, J. Cunha, J. P. Fernandes, and J. Saraiva, "Ranking programming languages by energy efficiency," <i>Science of Computer Programming</i>, vol. 205, p. 102609, 2021. doi:<a href="https://doi.org/10.1016/j.scico.2021.102609">10.1016/j.scico.2021.102609</a></li>
  <li>N. van Kempen, H. Kwon, D. T. Nguyen, and E. D. Berger, "It's not easy being green: On the energy efficiency of programming languages," <i>Proceedings of the IEEE/ACM International Conference on Automated Software Engineering (ASE)</i>, 2025. doi:<a href="https://doi.org/10.1109/ASE63991.2025.00131">10.1109/ASE63991.2025.00131</a></li>
  <li>J. A. Goguen, J. W. Thatcher, E. G. Wagner, and J. B. Wright, "Initial algebra semantics and continuous algebras," <i>Journal of the ACM</i>, vol. 24, no. 1, pp. 68–95, 1977. doi:<a href="https://doi.org/10.1145/321992.321997">10.1145/321992.321997</a></li>
  <li>E. Moggi, "Notions of computation and monads," <i>Information and Computation</i>, vol. 93, no. 1, pp. 55–92, 1991. doi:<a href="https://doi.org/10.1016/0890-5401(91)90052-4">10.1016/0890-5401(91)90052-4</a></li>
  <li>G. D. Plotkin and J. Power, "Algebraic operations and generic effects," <i>Applied Categorical Structures</i>, vol. 11, pp. 69–94, 2003. doi:<a href="https://doi.org/10.1023/A:1023064908962">10.1023/A:1023064908962</a></li>
  <li>M. Hyland and J. Power, "The category theoretic understanding of universal algebra: Lawvere theories and monads," <i>Electronic Notes in Theoretical Computer Science</i>, vol. 172, pp. 437–458, 2007. doi:<a href="https://doi.org/10.1016/j.entcs.2007.02.019">10.1016/j.entcs.2007.02.019</a></li>
  <li>A. N. Kolmogorov, "Three approaches to the quantitative definition of information," <i>International Journal of Computer Mathematics</i>, vol. 2, no. 1–4, pp. 157–168, 1968. doi:<a href="https://doi.org/10.1080/00207166808803030">10.1080/00207166808803030</a></li>
  <li>R. J. Solomonoff, "A formal theory of inductive inference, Part I," <i>Information and Control</i>, vol. 7, no. 1, pp. 1–22, 1964. doi:<a href="https://doi.org/10.1016/S0019-9958(64)90223-2">10.1016/S0019-9958(64)90223-2</a></li>
  <li>J. Rissanen, "Modeling by shortest data description," <i>Automatica</i>, vol. 14, no. 5, pp. 465–471, 1978. doi:<a href="https://doi.org/10.1016/0005-1098(78)90005-5">10.1016/0005-1098(78)90005-5</a></li>
  <li>J.-Y. Girard, "Linear logic," <i>Theoretical Computer Science</i>, vol. 50, no. 1, pp. 1–101, 1987. doi:<a href="https://doi.org/10.1016/0304-3975(87)90045-4">10.1016/0304-3975(87)90045-4</a></li>
  <li>C. A. R. Hoare, "Communicating sequential processes," <i>Communications of the ACM</i>, vol. 21, no. 8, pp. 666–677, 1978. doi:<a href="https://doi.org/10.1145/359576.359585">10.1145/359576.359585</a></li>
  <li>R. Milner, J. Parrow, and D. Walker, "A calculus of mobile processes, I &amp; II," <i>Information and Computation</i>, vol. 100, no. 1, pp. 1–77, 1992. doi:<a href="https://doi.org/10.1016/0890-5401(92)90008-4">10.1016/0890-5401(92)90008-4</a></li>
  <li>C. Lattner and V. Adve, "LLVM: A compilation framework for lifelong program analysis &amp; transformation," <i>Proceedings of CGO</i>, pp. 75–86, 2004. doi:<a href="https://doi.org/10.1109/CGO.2004.1281665">10.1109/CGO.2004.1281665</a></li>
  <li>C. Lattner et al., "MLIR: Scaling compiler infrastructure for domain specific computation," <i>Proceedings of CGO</i>, pp. 2–14, 2021. doi:<a href="https://doi.org/10.1109/CGO51591.2021.9370308">10.1109/CGO51591.2021.9370308</a></li>
  <li>A. Haas et al., "Bringing the web up to speed with WebAssembly," <i>Proceedings of PLDI</i>, pp. 185–200, 2017. doi:<a href="https://doi.org/10.1145/3062341.3062363">10.1145/3062341.3062363</a></li>
  <li>K. E. Iverson, "Notation as a tool of thought," <i>Communications of the ACM</i>, vol. 23, no. 8, pp. 444–465, 1980. doi:<a href="https://doi.org/10.1145/358896.358899">10.1145/358896.358899</a></li>
  <li>L. M. Adleman, "Molecular computation of solutions to combinatorial problems," <i>Science</i>, vol. 266, no. 5187, pp. 1021–1024, 1994. doi:<a href="https://doi.org/10.1126/science.7973651">10.1126/science.7973651</a></li>
  <li>D. Soloveichik, M. Cook, E. Winfree, and J. Bruck, "Computation with finite stochastic chemical reaction networks," <i>Natural Computing</i>, vol. 7, pp. 615–633, 2008. doi:<a href="https://doi.org/10.1007/s11047-008-9067-y">10.1007/s11047-008-9067-y</a></li>
  <li>T. Toffoli, "Reversible computing," <i>Proceedings of ICALP</i>, Lecture Notes in Computer Science, vol. 85, pp. 632–644, 1980. doi:<a href="https://doi.org/10.1007/3-540-10003-2_104">10.1007/3-540-10003-2_104</a></li>
  <li>E. Fredkin and T. Toffoli, "Conservative logic," <i>International Journal of Theoretical Physics</i>, vol. 21, pp. 219–253, 1982. doi:<a href="https://doi.org/10.1007/BF01857727">10.1007/BF01857727</a></li>
  <li>S. Gulwani, O. Polozov, and R. Singh, "Program synthesis," <i>Foundations and Trends in Programming Languages</i>, vol. 4, no. 1–2, pp. 1–119, 2017. doi:<a href="https://doi.org/10.1561/2500000010">10.1561/2500000010</a></li>
  <li>M. Schönfinkel, "Über die Bausteine der mathematischen Logik," <i>Mathematische Annalen</i>, vol. 92, pp. 305–316, 1924. doi:<a href="https://doi.org/10.1007/BF01448013">10.1007/BF01448013</a></li>
  <li>G. Roșu and T. F. Șerbănuță, "An overview of the K semantic framework," <i>Journal of Logic and Algebraic Programming</i>, vol. 79, no. 6, pp. 397–434, 2010. doi:<a href="https://doi.org/10.1016/j.jlap.2010.03.012">10.1016/j.jlap.2010.03.012</a></li>
  <li>S. Valverde and R. V. Solé, "Punctuated equilibrium in the large-scale evolution of programming languages," <i>Journal of the Royal Society Interface</i>, vol. 12, no. 107, p. 20150249, 2015. doi:<a href="https://doi.org/10.1098/rsif.2015.0249">10.1098/rsif.2015.0249</a></li>
  <li>L. A. Meyerovich and A. S. Rabkin, "Empirical analysis of programming language adoption," <i>Proceedings of OOPSLA</i>, pp. 1–18, 2013. doi:<a href="https://doi.org/10.1145/2509136.2509515">10.1145/2509136.2509515</a></li>
  <li>R. Lämmel, <i>Software Languages: Syntax, Semantics, and Metaprogramming</i>, Springer, 2018. doi:<a href="https://doi.org/10.1007/978-3-319-90800-7">10.1007/978-3-319-90800-7</a></li>
</ol>
