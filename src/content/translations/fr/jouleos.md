---
title: "À la recherche de JouleOS"
deck: "Un examen de la manière dont les systèmes d'exploitation, les jeux d'instructions et les bacs à sable d'agents sont composés aujourd'hui, et des exigences qu'une machine doit satisfaire pour ordonnancer, mesurer et opposer un refus à un agent soumis à un budget d'énergie — accompagné de l'instanciation Horizon H65 (@ db58d86) sous seL4 Microkit 2.1.0 à 43 PD + 3 VM (3,81 MiB, 28 portes passives sans écriture, 744/744 rondes à froid et 115 théorèmes Quad-Stack / 189 au total en Lean 4.36.0)."
lang: "fr"
source: "jouleos"
complete: true
---

<div id="the-search-for-jouleos" class="anchor-alias" aria-hidden="true"></div>

<div id="abstract" class="anchor-alias" aria-hidden="true"></div>

## Résumé

Cette étude examine la manière dont les noyaux, les systèmes de construction, les invités et les jeux d'instructions sont composés aujourd'hui, montre qu'aucun d'entre eux ne fait de l'énergie une condition de l'action d'un agent, et dresse la liste d'exigences vérifiables pour une machine qui le ferait, avant de conclure à la Section 15 sur l'état mesuré de JouleOS jusqu'à **Horizon `H65` (`@ db58d86` / `0166305`)** (`seL4 Microkit 2.1.0` à `43` PD + `3` VM en `3.81 MiB`, `1,323` objets CapDL, `28` portes passives sans écriture, `744 / 744` rondes de redémarrage à froid sur `12 / 12` démarrages doubles et `115` théorèmes Quad-Stack / `189` au total dans `WaiosProofs` en `Lean 4.36.0` sans axiome du choix sous `I1 = 128 µJ`).

**En termes simples**

1. Les ordinateurs actuels empilent de nombreuses couches distinctes, et les agents d'IA sont ajoutés par-dessus sans modifier ce qui se trouve en dessous.
2. Aucune de ces couches ne demande, avant qu'un agent n'agisse, quelle quantité d'énergie l'action consommera ni si elle est autorisée.
3. Une machine conçue pour des agents devrait mesurer l'énergie, attribuer à chaque agent un budget strict et opposer un refus à tout ce qui l'enfreint.

Les ordinateurs sont du matériel. Le logiciel est de l'ingénierie appliquée écrite pour ce matériel sous contraintes.

---

<div id="1-what-this-study-is" class="anchor-alias" aria-hidden="true"></div>

## 1. Ce qu'est cette étude

Cette étude rend compte du tissu de calcul existant et du logiciel écrit pour lui. Les problèmes de ce tissu et de ce logiciel en constituent l'objet même. Une machine qui ordonnance, mesure et oppose un refus à un agent en vertu d'une loi n'existe pas sur la pile telle qu'elle est composée aujourd'hui. Le besoin qu'énoncent ces problèmes appelle une solution du genre de JouleOS. Cette étude n'est pas la documentation de ce projet.

Il s'agit d'un examen de la manière dont le calcul sécurisé est composé aujourd'hui. C'est un guide de conception décrivant ce qu'une machine doit exprimer si un agent doit être ordonnancé, mesuré et soumis au refus en vertu d'une loi. Ce n'est pas un classement de noyaux. Ce n'est pas un slogan sur l'informatique verte.

La règle de classement employée tout au long du texte est énoncée une seule fois. Parmi les systèmes qui réussissent le test de validité d'une tâche, les systèmes sont ordonnés selon l'énergie jusqu'à l'achèvement, en joules. La latence, les nombres de tokens et les scores de bancs d'essai ne constituent pas l'unité qui décide si une action est autorisée.

<div id="terms-used-here" class="anchor-alias" aria-hidden="true"></div>

### Termes employés ici

L'implémentation logicielle de référence désigne la voie logicielle qui met à l'épreuve une affirmation de l'étude sans synthèse sur carte ni mesure énergétique de boîtier. La valeur de l'information est le gain espéré sur le résultat d'une décision obtenu en observant une grandeur avant de décider (R. A. Howard, « Information Value Theory », IEEE Transactions on Systems Science and Cybernetics 2(1), 1966, doi:10.1109/TSSC.1966.300074). Lorsqu'un énoncé repose sur l'analyse non publiée des auteurs d'OpenIE, le texte l'indique explicitement. Il s'agit d'une définition ou d'une lecture, et non d'une preuve par voie privée.

L'ordre pédagogique et les six contrats proviennent de l'analyse non publiée de la pile réalisée par les auteurs d'OpenIE, tracée avant qu'aucune destination ne soit nommée. Chaque positionnement d'un système nommé s'appuie sur la page publique propre à ce système, citée là où il apparaît.

Les normes qui nomment l'ordonnancement, la loi, la validation et l'échelle d'isolation sont des projets publics de spécifications publiés sur transaction.science : [eoc.transaction.science](https://eoc.transaction.science/), [jcp.transaction.science](https://jcp.transaction.science/), [joulecontract.transaction.science](https://joulecontract.transaction.science/) et [sandbox.transaction.science](https://sandbox.transaction.science/). JouleOS est nommé là où une solution de ce genre constitue la réponse qu'exigent les problèmes posés.

---

<div id="2-the-view-that-assumes-the-floor-is-fixed" class="anchor-alias" aria-hidden="true"></div>

## 2. La vision qui suppose le plancher fixe

De nombreux projets formulent une vision du problème de la sûreté des agents tout en supposant fixe la couche située en dessous. Le noyau demeure. Le modèle de processus demeure. Le chemin d'installation demeure. L'agent est enveloppé. L'enveloppe constitue le produit. Deux cas concrets déjà présents dans le matériau source illustrent cette classe.

<div id="21-nvidia-openshell-on-top-of-an-existing-agent" class="anchor-alias" aria-hidden="true"></div>

### 2.1 NVIDIA OpenShell au-dessus d'un agent existant

Le 28 septembre 2026, NVIDIA a annoncé l'Open Agent Safety Platform. OpenShell est l'environnement d'exécution sécurisé open source de cette plateforme. Le billet technique public et le communiqué destiné aux investisseurs décrivent un bac à sable, un superviseur extérieur à la charge de travail de l'agent, des contrôles de politique et un chien de garde hors bande optionnel nommé Sentry pouvant s'exécuter sur des unités de traitement de données BlueField. L'agent demeure un processus enfant. Le système d'exploitation hôte et sa loi privilégiée demeurent le plancher. OpenShell fixe des frontières pour les agents s'exécutant sur des processeurs centraux. Sentry ajoute la surveillance et la mise en quarantaine depuis un domaine de silicium distinct lorsque du matériel BlueField est présent. OpenShell peut fonctionner sans ce matériel. Le mécanisme commun est clair : la sûreté est un environnement d'exécution superposé à une pile d'agent existante, et non une réécriture de la loi de la machine.

Sources pour ce positionnement : NVIDIA Technical Blog, « Add Runtime Controls to AI Agents with NVIDIA OpenShell », 28 septembre 2026 (https://developer.nvidia.com/blog/add-runtime-controls-to-ai-agents-with-nvidia-openshell/) ; communiqué de presse investisseurs de NVIDIA daté du 28 septembre 2026 (https://investor.nvidia.com/news/press-release-details/2026/NVIDIA-Launches-Open-Agent-Safety-Platform-to-Secure-Agents-From-Testing-to-Deployment/default.aspx) ; documentation de NVIDIA OpenShell sur la manière dont la passerelle, le superviseur et le bac à sable répartissent la commande et l'application (https://docs.nvidia.com/openshell/dev/about/how-it-works).

<div id="22-openhuman-a-rust-harness-whose-core-stays-on-the-host" class="anchor-alias" aria-hidden="true"></div>

### 2.2 OpenHuman : un harnais Rust dont le cœur reste sur l'hôte

OpenHuman est un harnais d'agent open source doté d'un cœur en Rust, publié sous licence GPL-3.0 et décrit par son README comme étant en bêta précoce (https://github.com/tinyhumansai/openhuman). Le même cœur fait tourner une application de bureau, une interface utilisateur dans le navigateur, un client de terminal et une bibliothèque intégrable. Les chiffres de densité figurant dans ce README sont des mesures de mémoire issues des propres balayages de flotte et chronométrages de démarrage à froid du projet.

La conception du bac à sable décrite dans les requêtes de tirage (pull requests) et la documentation de sécurité du projet constitue le mécanisme commun qui importe ici. Les moteurs de bac à sable se nomment None, Local et Docker. Local utilise Landlock sous Linux, Seatbelt sous macOS ou AppContainer sous Windows, avec un repli sans effet (no-op) documenté lorsque l'hôte ne fournit aucune prison. Docker exécute des conteneurs éphémères dotés de réglages durcis par défaut lorsque cette voie est sélectionnée. ReadOnly se résout en None pour l'application à l'exécution : il n'ajoute aucune prison. Les outils à privilèges élevés tels que git, l'installation, la gestion de docker et les opérations sur les processus sont définis pour sortir de la prison et s'exécuter sur le chemin de l'hôte. Le cœur s'exécute toujours sur l'hôte. L'agent n'est confiné que là où le harnais choisit de confiner l'exécution des outils. Le noyau hôte et le modèle de processus demeurent le plancher.

Sources : README d'OpenHuman (https://raw.githubusercontent.com/tinyhumansai/openhuman/main/README.md) ; requête de tirage 3261 d'OpenHuman décrivant les moteurs de bac à sable et le chemin à privilèges élevés (https://github.com/tinyhumansai/openhuman/pull/3261) ; page d'architecture de sécurité d'OpenHuman (https://tinyhumans.gitbook.io/openhuman/developing/architecture/security).

<div id="23-the-class-not-the-brand" class="anchor-alias" aria-hidden="true"></div>

### 2.3 La classe, non la marque

OpenShell et OpenHuman ne sont pas les seuls membres de cette classe. Ils en sont deux instances nommées. Le mécanisme commun est identique. Une vision de la sûreté des agents est construite tandis que le logiciel privilégié sous l'agent est tenu pour acquis. Mixture of Limits (mélange de limites) ne saurait être seulement un superviseur placé à côté de cet acquis. Metabolic Intelligence (intelligence métabolique) ne saurait être seulement un modèle moins coûteux placé derrière le même chemin d'installation. Le plancher doit faire partie de l'examen.

---

<div id="3-the-teaching-line-silicon-to-human-interface" class="anchor-alias" aria-hidden="true"></div>

## 3. La ligne pédagogique : du silicium à l'interface humaine

Avant tout nom de produit, enseignons la ligne. Les auteurs d'OpenIE l'appellent la pile pédagogique. C'est un ordre d'enseignement, et non un recensement de produits. De bas en haut :

1. Silicium
2. Puce
3. Carte
4. Micrologiciel (firmware)
5. Jeu d'instructions
6. Abstraction matérielle
7. Système d'exploitation
8. Compilateur et environnement d'exécution (runtime)
9. Programmes
10. Interface humaine

Le silicium est le matériau. La puce est ce circuit constitué en composant. La carte réunit la puce avec l'alimentation, les horloges, la mémoire et les connecteurs. Ces trois éléments constituent l'ordinateur. Ils existent qu'un programme soit présent ou non.

Le micrologiciel est le premier logiciel écrit pour cette carte. Il met la carte en service et dialogue avec les périphériques qui s'y trouvent. C'est de l'ingénierie appliquée. Ce n'est pas une couche du silicium.

Le jeu d'instructions est le contrat qu'offre la puce. Il nomme les opérations que la puce exécutera ainsi que les règles régissant les registres, la mémoire et les déroutements (traps). L'assembleur se tient à côté de ce contrat. C'est du texte qui nomme directement les opérations de la puce. Sur un ordinateur hôte, un compilateur l'émet généralement. Sur un microcontrôleur, c'est souvent là que s'arrête le produit logiciel. La ligne pédagogique n'invente pas un onzième échelon numéroté pour l'assembleur. L'assembleur se tient à côté du jeu d'instructions.

L'abstraction matérielle est un logiciel qui masque les différences de carte et de puce au logiciel situé au-dessus de lui. Les documents des fournisseurs ne la placent pas tous sur un échelon indépendant sous le système d'exploitation. La documentation des pilotes de Microsoft place une couche d'abstraction matérielle à l'intérieur de Windows. CMSIS et une bibliothèque HAL de fournisseur telle que la HAL STM32CubeF4 sont des bibliothèques, non des systèmes d'exploitation. La ligne pédagogique conserve l'ordre issu de l'analyse de pile d'OpenIE. Les contrats présentés plus loin refusent d'ériger l'abstraction matérielle en une septième catégorie d'objet.

Un système d'exploitation, sur cette ligne, est un logiciel qui gère l'ordinateur pour d'autres programmes. Cet échelon ne correspond pas à une fonction unique. La séparation s'opère par fonction, non par notoriété.

Un compilateur transforme le texte d'une personne en instructions destinées à un contrat. Un environnement d'exécution accompagne le programme pendant qu'il tourne. Tous deux relèvent de l'ingénierie appliquée pour un contrat matériel. Ils ne sont pas l'ordinateur.

Les programmes constituent le travail. Un agent est un programme. Il occupe cet échelon. Ce n'est ni une nouvelle espèce de matière ni un système d'exploitation.

L'interface humaine est le point où une personne rencontre ce travail : un écran, un clavier, un pointeur, un canal vocal ou une console série. La ligne pédagogique s'achève à une personne. Les agents, les capteurs et les autres machines sont des clients réels de cet ordinateur. Ils ne constituent pas des échelons au-dessus de la personne. Ce sont d'autres piles, ou les invités d'une pile.

Source pour l'ordre à dix échelons : analyse de pile non publiée des auteurs d'OpenIE, sections 2, 3 et 7. Les systèmes nommés sont positionnés d'après leurs propres pages publiques.

---

<div id="4-where-the-teaching-line-already-splits" class="anchor-alias" aria-hidden="true"></div>

## 4. Là où la ligne pédagogique se divise déjà

La ligne ressemble à une échelle unique. Dans l'étude de travail, elle se divise déjà de trois manières.

<div id="41-host-computer-and-microcontroller" class="anchor-alias" aria-hidden="true"></div>

### 4.1 Ordinateur hôte et microcontrôleur

Un microcontrôleur s'arrête souvent avant un système d'exploitation hôte. Ses points d'arrêt honnêtes sont le micrologiciel et l'assembleur seuls, ou un petit noyau temps réel qui n'est pas un produit hôte. FreeRTOS et Zephyr sont des noyaux destinés à ce domaine. La propre page de questions fréquentes de seL4 indique qu'utiliser seL4 sans unité complète de gestion mémoire a peu de sens, car sa gestion des ressources repose sur la mémoire virtuelle. Différentes machines. Différents points d'arrêt. Une seule ligne pédagogique.

<div id="42-assembly-and-the-compiler" class="anchor-alias" aria-hidden="true"></div>

### 4.2 L'assembleur et le compilateur

L'assembleur et un compilateur ne sont pas deux noms pour un même échelon. Sur la filière du microcontrôleur, le compilateur s'est souvent exécuté sur un hôte et sa sortie a été chargée sur la carte. Sur la filière de l'hôte, le compilateur et l'environnement d'exécution forment leur propre échelon bien au-dessus du jeu d'instructions. L'introduction de Yocto documente la même scission du côté de la construction : un hôte de construction produit une image destinée à un matériel différent. L'échelon du compilateur et l'échelon du jeu d'instructions se trouvent souvent sur des machines différentes.

<div id="43-firmware-hardware-abstraction-and-the-operating-system" class="anchor-alias" aria-hidden="true"></div>

### 4.3 Micrologiciel, abstraction matérielle et système d'exploitation

Le micrologiciel met en service une carte particulière. L'abstraction matérielle masque les différences. Un système d'exploitation gère l'ordinateur pour d'autres programmes. Un même produit peut contenir les trois. Les confondre est précisément ce qui donne l'impression que les dix salles sont achevées alors qu'elles ne le sont pas.

Source : analyse de pile non publiée des auteurs d'OpenIE, section 3. Les systèmes nommés sont positionnés d'après leurs propres pages publiques.

---

<div id="5-operating-systems-are-not-one-thing" class="anchor-alias" aria-hidden="true"></div>

## 5. Les systèmes d'exploitation ne forment pas une seule chose

L'échelon de la pile pédagogique intitulé « système d'exploitation » regroupe des logiciels qui ne partagent pas la même fonction. Organisons-les par fonction. Ne les classons pas par rang. Ne les trions ni par pays ni par laboratoire.

<div id="51-kernel" class="anchor-alias" aria-hidden="true"></div>

### 5.1 Noyau

Un noyau est un logiciel qui s'exécute avec l'autorité privilégiée du matériel et gère les ressources pour les autres logiciels. La page de questions fréquentes de seL4 emploie cette définition : le code noyau est le code s'exécutant dans le mode privilégié du matériel.

Linux est un noyau. Le README livré avec les sources du noyau indique que le noyau Linux constitue le cœur de tout système d'exploitation Linux, et distingue le rôle du mainteneur de distribution de celui du noyau. XNU est un noyau. Le README de XNU publié par Apple le place au sein de Darwin pour son utilisation dans macOS et iOS. macOS est le système d'exploitation qu'une personne démarre. XNU n'est pas le produit tout entier. Le noyau Windows est le cœur privilégié dont parle la documentation des pilotes de Microsoft lorsqu'elle mentionne « le reste du système d'exploitation » au-dessus de la couche d'abstraction matérielle. Cette étude emploie la dénomination figurant sur cette page.

<div id="52-distribution" class="anchor-alias" aria-hidden="true"></div>

### 5.2 Distribution

Une distribution est un système assemblé et empaqueté : un noyau accompagné des bibliothèques, des programmes et des politiques qui forment un produit amorçable. Poky est la distribution de référence du projet Yocto. Le projet précise que Poky n'est pas une distribution de niveau produit. C'est un point de départ.

<div id="53-build-system" class="anchor-alias" aria-hidden="true"></div>

### 5.3 Système de construction

Le projet Yocto est un système de construction permettant de fabriquer un système personnalisé basé sur Linux pour un produit embarqué. BitBake en est le moteur de tâches. Yocto n'est pas un noyau. Le noyau contenu dans une image qu'il construit est Linux. Qualifier Yocto de système d'exploitation confond l'outil de construction avec la chose qu'il construit. Buildroot est un autre outil qui génère un système Linux embarqué par compilation croisée. west est le méta-outil de Zephyr. Ni l'un ni l'autre n'est le noyau qu'il aide à construire.

<div id="54-middleware" class="anchor-alias" aria-hidden="true"></div>

### 5.4 Intergiciel (middleware)

Robot Operating System 2 est un intergiciel. La documentation de ROS 2 indique, dans ses propres termes, qu'en dépit de son nom ROS n'est pas un système d'exploitation au sens traditionnel. C'est un ensemble d'outils et de bibliothèques destinés à construire des applications robotiques. Les nœuds peuvent résider dans un même processus, dans des processus différents ou sur des machines différentes. ROS 2 repose sur Ubuntu, Windows ou macOS. Une distribution ROS est un ensemble empaqueté de cet intergiciel. Ce n'est ni une distribution Linux ni un noyau.

<div id="55-hypervisor" class="anchor-alias" aria-hidden="true"></div>

### 5.5 Hyperviseur

Un hyperviseur exécute d'autres systèmes d'exploitation en tant qu'invités sur une même machine. Xen est un hyperviseur de type 1. KVM est Linux assurant la fonction d'hyperviseur sous forme de module noyau. bhyve est l'hyperviseur intégré au système de base FreeBSD. Hyper-V est l'hyperviseur de type 1 de Microsoft. Jailhouse partitionne le matériel à côté de Linux. ACRN est un hyperviseur de référence de type 1 destiné aux appareils embarqués. seL4 peut héberger Linux en tant qu'invité. L'hyperviseur n'est pas l'invité.

<div id="56-verified-kernel-and-separation-kernel" class="anchor-alias" aria-hidden="true"></div>

### 5.6 Noyau vérifié et noyau de séparation

seL4 est un micronoyau muni d'une preuve vérifiée par machine. Trustworthy Systems décrit la preuve de correction fonctionnelle achevée en 2009. Muen est un noyau de séparation pour Intel x86/64 écrit en SPARK 2014. ProvenCore porte le titre de micronoyau formellement vérifié sur la page de son éditeur. Il s'agit là de la loi de la machine assortie d'une preuve ou d'une partition. Ce n'est pas un concours de popularité face à Linux.

<div id="57-real-time-kernel" class="anchor-alias" aria-hidden="true"></div>

### 5.7 Noyau temps réel

FreeRTOS, Zephyr, RTEMS, Apache NuttX, Eclipse ThreadX, Tock, Hubris, RIOT, Apache Mynewt, Contiki-NG, VxWorks, QNX, INTEGRITY et embOS sont placés par l'étude de travail dans le domaine du temps réel et de l'embarqué. Mbed OS y figure avec une mention de fin de vie : la page d'organisation d'Arm indique que Mbed a été retiré en juillet 2026. L'exécution sur matériel nu (bare metal) demeure un schéma de commande, non un système d'exploitation.

<div id="58-teaching-kernel-and-research-kernel" class="anchor-alias" aria-hidden="true"></div>

### 5.8 Noyau pédagogique et noyau de recherche

xv6, Pintos, Nachos et OS/161 sont des noyaux pédagogiques. Des systèmes de recherche tels que les travaux sur Exokernel, Singularity, Barrelfish et CertiKOS répondent à des questions de laboratoire. Ils représentent la loi de la machine écrite afin qu'une personne puisse la lire ou qu'un laboratoire puisse éprouver une réponse. Ils ne sont ni l'hôte qu'une personne achète comme produit ni une nouvelle catégorie de contrat.

<div id="59-library-operating-system-and-unikernel" class="anchor-alias" aria-hidden="true"></div>

### 5.9 Système d'exploitation bibliothèque et unikernel

MirageOS construit des unikernels à partir de bibliothèques et les exécute sous un hyperviseur. Unikraft et IncludeOS constituent d'autres voies de systèmes bibliothèques et d'unikernels. L'application et les fonctions de système d'exploitation sont liées au sein d'une seule image invitée. L'invité ne possède aucun silicium propre sur le schéma.

<div id="510-other-host-operating-systems-by-job" class="anchor-alias" aria-hidden="true"></div>

### 5.10 Autres systèmes d'exploitation hôtes, par fonction

FreeBSD, NetBSD, OpenBSD, DragonFly BSD, illumos (cœur, accompagné de distributions aval), Redox, Fuchsia sur Zircon, OpenHarmony (Linux ou LiteOS derrière une couche d'abstraction de noyau), SerenityOS, Haiku, MINIX 3, HelenOS, GNU Hurd, MenuetOS, KolibriOS et ToaruOS sont des systèmes hôtes ou cœurs d'hôtes que l'étude de travail a positionnés à partir de pages consultées. Ils constituent des variantes de la loi de la machine ou d'un système complet articulé autour de cette loi. Ils ne sont pas classés par rang ici.

<div id="511-what-not-to-collapse" class="anchor-alias" aria-hidden="true"></div>

### 5.11 Ce qu'il ne faut pas confondre

Linux est un noyau. Une distribution Linux est un système empaqueté autour de ce noyau. Yocto construit de tels systèmes et n'est pas lui-même le noyau. Poky est la distribution de référence au sein de cette construction. ROS 2 est un intergiciel au-dessus d'un hôte. Windows et macOS sont des systèmes d'exploitation qu'une personne démarre. XNU est le noyau qu'utilise macOS. seL4 est un micronoyau vérifié qui peut également héberger des invités. Xen est un hyperviseur. FreeRTOS et Zephyr sont des noyaux pour petites machines. Les noyaux pédagogiques sont des noyaux pédagogiques. MirageOS est un système d'exploitation bibliothèque construit sous forme d'unikernel.

Quiconque dit « le système d'exploitation » en désignant tout cela à la fois utilise un seul échelon pour de nombreuses fonctions.

Source : analyse de pile non publiée des auteurs d'OpenIE, sections 4, 8, 9, 10 et 11. Les systèmes nommés sont positionnés d'après leurs propres pages publiques.

<div id="512-three-names-that-stay-unresolved" class="anchor-alias" aria-hidden="true"></div>

### 5.12 Trois noms qui demeurent non résolus

HarmonyOS commercial demeure entre deux énoncés. La présentation générale d'OpenHarmony indique que le projet recourt à une conception multi-noyaux, Linux ou LiteOS, derrière une couche d'abstraction de noyau. Les pages de documentation grand public de Huawei récupérées pour l'étude de travail ont renvoyé une enveloppe intitulée Document sans aucune phrase précisant le noyau. Aucun noyau n'est déclaré pour le produit commercial.

WeensyOS demeure non résolu. Les URL de cours ont renvoyé une erreur 404 lors de l'étude de travail. La page d'accueil 2026 du cours ne le mentionne pas. Aucun noyau n'est conjecturé.

Taos demeure non résolu. Aucune page consultée n'a précisé ce dont il s'agit. Aucun noyau n'est conjecturé.

---

<div id="6-instruction-sets-are-contracts-that-move" class="anchor-alias" aria-hidden="true"></div>

## 6. Les jeux d'instructions sont des contrats qui évoluent

Un jeu d'instructions est un contrat. La puce promet des opérations, des registres ainsi que les règles régissant la mémoire et les déroutements. Le logiciel est écrit en regard de cette promesse. Cette promesse n'est pas une constante de la nature. Les fournisseurs publient des révisions.

Les extensions font croître une famille de l'intérieur : Intel AVX-512 est une extension du jeu d'instructions de l'architecture Intel. Les bases se scindent : RISC-V publie des bases et des extensions ratifiées, notamment RV32 et RV64. Les gammes de produits changent de puce : Apple a annoncé une transition vers Apple Silicon en 2020, avec Rosetta comme couche de traduction, et les pages ultérieures d'Apple limitent la durée pendant laquelle cette traduction est maintenue. Les accélérateurs sont de seconds ordinateurs dotés de leur propre mémoire. PTX et la forme SASS extraite par les outils de NVIDIA sont les contrats d'instructions de ce second ordinateur, et non une septième catégorie d'objet à côté du contrat de l'hôte. CHERI étend des jeux d'instructions existants avec des capacités architecturales. Ce n'est pas une base de remplacement qui effacerait MIPS, RISC-V ou Arm.

La traduction se situe entre les contrats. Rosetta, le Tiny Code Generator de QEMU, box64 et FEX constituent cette couche. La traduction ne rend pas deux contrats identiques. WebAssembly est un format d'instructions binaire destiné à une machine virtuelle à pile. Ce n'est pas le jeu d'instructions d'une puce. WASI est une interface système destinée aux logiciels compilés vers WebAssembly. Ce n'est pas un système d'exploitation.

Source : analyse de pile non publiée des auteurs d'OpenIE, sections 5, 8 et 11. Les systèmes nommés sont positionnés d'après leurs propres pages publiques.

---

<div id="7-what-the-ai-install-path-treats-as-fixed" class="anchor-alias" aria-hidden="true"></div>

## 7. Ce que le chemin d'installation de l'IA tient pour fixe

Les documents d'installation de CUDA et de PyTorch que l'on remet d'abord à une personne s'ouvrent sur un hôte de développement, une filière Linux qualifiée pour CUDA, Python pour le programme du modèle et un processeur graphique comme lieu où va le travail intensif. Ces mêmes documents énumèrent déjà plus d'une famille de jeux d'instructions et plus d'un hôte. Ce qui est figé, c'est le point de départ. Une personne qui suit la voie principale aboutit à un hôte Linux, Python et un processeur graphique NVIDIA, et le reste de l'ordinateur quitte la conversation.

Confrontons ce point de départ aux sections précédentes. La colonne des microcontrôleurs est un ordinateur. seL4 est un noyau capable d'héberger Linux en tant qu'invité. ROS 2 est un intergiciel. Des noyaux pédagogiques continuent d'être écrits. Les jeux d'instructions continuent d'être révisés. Le guide d'installation de l'IA commence une fois ces faits déclarés clos aux fins de faire tourner une chaîne d'outils.

Source : analyse de pile non publiée des auteurs d'OpenIE, section 6. Les systèmes nommés sont positionnés d'après leurs propres pages publiques.

---

<div id="8-the-constellation-by-job" class="anchor-alias" aria-hidden="true"></div>

## 8. La constellation par fonction

L'étude de travail a dressé les autres voies, le monde universitaire et la recherche, un second regard et les pistes en suspens sous forme de cartes regroupées par fonction. La méthode est l'essentiel.

Les fonctions déjà distinguées comprennent : système d'exploitation hôte, noyau, noyau temps réel, noyau vérifié ou de séparation, hyperviseur, unikernel ou système d'exploitation bibliothèque, contrat de jeu d'instructions, contrat d'accélérateur, couche de traduction, système de construction, distribution, intergiciel, bibliothèque d'abstraction matérielle, noyau pédagogique, noyau de recherche, surface humaine.

La notoriété n'est pas une source. Un nom apparaît parce qu'une page de projet, une page de fournisseur, une page universitaire ou une page de normalisation a répondu et énoncé la fonction. Organiser par pays ou par laboratoire inventerait une géographie que cette étude refuse. Les critiques d'un positionnement nomment des mécanismes communs : étiquette de fonction erronée, système de construction confondu avec un noyau, intergiciel qualifié de système d'exploitation, invité représenté comme s'il possédait du silicium.

Source : analyse de pile non publiée des auteurs d'OpenIE, sections 8 à 11. Les systèmes nommés sont positionnés d'après leurs propres pages publiques.

---

<div id="9-the-handful-of-contracts" class="anchor-alias" aria-hidden="true"></div>

## 9. La poignée de contrats

Le catalogue montre ce qui se produit lorsque chaque laboratoire livre un nom au lieu d'indiquer quel contrat il exprime. Mis à l'épreuve de l'étude, les fonctions se ramènent à six. Pas davantage. L'intergiciel, l'abstraction matérielle, le micrologiciel et une distribution ne constituent pas un septième contrat.

<div id="91-the-instruction-contract" class="anchor-alias" aria-hidden="true"></div>

### 9.1 Le contrat d'instructions

La puce promet des opérations, des registres ainsi que les règles régissant la mémoire et les déroutements. Les extensions et les ajouts de fournisseurs sont des révisions de ce contrat. L'interface machine publiée d'un accélérateur est le contrat d'instructions d'un second ordinateur.

<div id="92-the-machines-law" class="anchor-alias" aria-hidden="true"></div>

### 9.2 La loi de la machine

C'est ce qui a le droit de s'exécuter et ce qui a le droit de procéder à une validation. Un noyau incarne cette loi dans le mode privilégié du matériel. Un noyau temps réel incarne la même loi sur une machine plus petite. Un noyau de séparation et un noyau vérifié incarnent la même loi assortie d'une partition ou d'une preuve. Linux, XNU, le noyau Windows, FreeRTOS, Zephyr, seL4 ainsi que les noms temps réel et de séparation cités plus haut sont des variantes de cette loi. Ils ne constituent ni six contrats distincts ni un classement.

<div id="93-the-build-that-produces-an-image" class="anchor-alias" aria-hidden="true"></div>

### 9.3 La construction qui produit une image

Yocto construit un système et n'est pas le noyau qu'il renferme. Poky est une distribution de référence au sein de cette construction. Un compilateur transforme le texte d'une personne en instructions destinées à un contrat, souvent sur un ordinateur différent de celui qui les exécutera. La construction détermine quelle image existe. Le noyau contenu dans l'image constitue la loi de la machine. Confondre ces deux éléments est l'erreur qui consiste à qualifier Yocto de système d'exploitation.

<div id="94-the-guest-that-has-no-silicon-of-its-own" class="anchor-alias" aria-hidden="true"></div>

### 9.4 L'invité dépourvu de silicium propre

Un invité s'exécute sur une machine qu'il ne possède pas. Xen fait tourner des invités. seL4 peut héberger Linux. Un unikernel est une image invitée liée à partir de bibliothèques. L'échelle pédagogique n'offre aucun emplacement à cette colonne tant qu'elle n'est pas nommée. L'invité est un contrat vers lequel on peut traduire un programme. Ce n'est pas une puce.

<div id="95-the-translation-layer" class="anchor-alias" aria-hidden="true"></div>

### 9.5 La couche de traduction

Lorsqu'un programme a été écrit pour un contrat et que la machine en propose un autre, un logiciel s'interpose entre les deux. Rosetta, le traducteur de QEMU, box64 et FEX constituent cette couche. Il en va de même du passage de PTX à la forme GPU extraite par les outils CUDA. La traduction n'est pas elle-même un jeu d'instructions.

<div id="96-the-human-surface" class="anchor-alias" aria-hidden="true"></div>

### 9.6 La surface humaine

La ligne pédagogique s'achève là où une personne rencontre le travail. Il s'agit d'un contrat conclu avec une personne. Ce n'est pas un contrat conclu avec un programme. Un agent n'est pas la surface humaine.

<div id="97-what-does-not-fit-as-a-seventh" class="anchor-alias" aria-hidden="true"></div>

### 9.7 Ce qui ne constitue pas un septième contrat

L'intergiciel est une conversation entre programmes. ROS 2 repose sur un système d'exploitation. L'abstraction matérielle, dans la documentation Windows, réside à l'intérieur du système d'exploitation ; CMSIS et les bibliothèques HAL des fournisseurs sont des bibliothèques. Le micrologiciel est le premier logiciel exécuté sur une carte particulière. Une distribution est un empaquetage de la construction et de la loi. Aucun de ces éléments ne constitue un septième contrat vers lequel on traduirait une puce.

Source : analyse de convergence non publiée des auteurs d'OpenIE.

---

<div id="10-the-agent-under-those-contracts" class="anchor-alias" aria-hidden="true"></div>

## 10. L'agent soumis à ces contrats

Un agent est un programme. C'est un invité : il s'exécute sous une loi qu'il n'écrit pas, sur un matériel qu'il ne possède pas. Il ne reçoit pas un nouvel échelon. Les appels qu'il adresse à d'autres programmes, capteurs et machines quittent la ligne unique. Ils ne créent pas une couche au-dessus de la personne.

L'ordonnancement est la loi de la machine décidant de ce qui peut s'exécuter. Le compteur mesure l'énergie d'exécution, lue sur la machine et étiquetée selon sa source. Le refus est cette même loi déclinant une action dépourvue de certificat. Un noyau vérifié dans cet examen atteste qu'un refus peut être une preuve (Section 5.6).

Le budget d'énergie est l'énergie que le matériel peut dépenser. La meilleure réponse est celle qui tient dans ce budget et réussit le test de validité. Une réponse inférieure n'est pas justifiée par le fait d'avoir dépensé moins.

<div id="11-the-standards-that-speak-the-schedule-the-law-the-commit-and-the-ladder" class="anchor-alias" aria-hidden="true"></div>

## 11. Les normes qui expriment l'ordonnancement, la loi, la validation et l'échelle

Un schéma de sûreté qui n'exprime pas ces quatre éléments n'est qu'un correctif supplémentaire posé sur un plancher fixe. Présentons chaque nom en toutes lettres avant toute abréviation.

<div id="111-energy-oriented-computing-is-the-schedule" class="anchor-alias" aria-hidden="true"></div>

### 11.1 Energy-Oriented Computing est l'ordonnancement

Energy-Oriented Computing, écrit intégralement lors de sa première mention et abrégé en EOC seulement après cette présentation, constitue l'ordonnancement. La source de la page énonce un pipeline en quatre étapes : construction d'état (state-construct), récupération (retrieve), raffinement (refine) et vérification (check). Le travail est typé, ancré, achevé et validé. Un grand modèle de langage n'est qu'un opérateur de raffinement parmi d'autres, placé en dernier recours et atteint lorsque rien de moins coûteux n'a produit une réponse qui survive à la vérification. L'ordonnancement ne s'exprime pas en tokens. L'addendum de spécification énonce des hors-objectifs qui incluent l'économie des tokens : EOC ne libelle, ne facture ni ne raisonne en tokens.

Source : [eoc.transaction.science](https://eoc.transaction.science/), pages du pipeline et de la spécification.

<div id="112-the-joule-context-protocol-is-the-law" class="anchor-alias" aria-hidden="true"></div>

### 11.2 Le Joule Context Protocol est la loi

Le Joule Context Protocol, abrégé en JCP seulement après cette phrase, constitue la loi régissant l'action agentique. Une allocation (Grant) lie un sujet à une capacité et à un budget en joules au sein d'un seul objet signé. Les allocations filles ne font que restreindre : moins de capacités, moins de budget, échéance plus proche, réserves cumulées. La sortie d'un outil est une donnée, jamais des instructions. L'autorisation est tranchée par l'environnement d'exécution à l'extérieur du modèle. Chaque décision est scellée sous la forme d'un reçu signé JCR-1. Une capacité que l'on ne peut pas payer est refusée. Une dépense dont on n'a pas la capacité est refusée. Une seule vérification, effectuée hors du modèle, scellée dans un reçu.

Dans la colonne vertébrale logicielle de référence construite pour ce programme (`jcp-satb-cad-spine`, `310` tests Rust réussis à travers `jcp-schema`, `jcp-grant`, `jcp-runtime`, `jcp-receipt`, `jcp-energy`, `jcp-efficiency` et la suite de conformité), chaque décision est encodée en représentation binaire concise déterministe canonique à entiers et chaînes (`det-CBOR`, interdisant les flottants, les booléens et les valeurs nulles) à l'intérieur d'une enveloppe Ed25519 `COSE_Sign1` chaînée par des identifiants de contenu `BLAKE3-256`. L'application en deux phases (`Runtime::hold` réservant `held_uj` avant l'actionnement, suivie de `Runtime::settle` enregistrant `settles` après coup) garantit une durabilité à journalisation anticipée résistante aux pannes : `jcp_receipt::verify_log` et `jcp_receipt::replay_ledger` reconstruisent des soldes d'allocations identiques après redémarrage tout en opposant un refus aux trames d'empoisonnement d'outils `Trust::Data` (`untrusted-control`), aux allocations révoquées (`revoked`), aux appels dépassant le budget (`budget-exceeded`) et aux règlements en double (`already-resolved`).

Source : [jcp.transaction.science](https://jcp.transaction.science/) et l'espace de travail de référence `jcp-satb-cad-spine`.

<div id="113-joulecontract-is-the-commit" class="anchor-alias" aria-hidden="true"></div>

### 11.3 JouleContract est la validation

JouleContract constitue la validation. La source de la page Transaction Science énonce l'objet central sous la forme d'une précondition, d'une postcondition, d'un invariant, d'un cadre (frame) et d'un plafond en joules. Le cadre désigne l'empreinte mutable déclarée : tout ce que la transition est autorisée à modifier. Tout ce qui se situe hors de ce cadre est implicitement invariant. Le texte du projet de spécification en version 0.3.0 énonce la précondition, la postcondition, l'invariant et le plafond en joules comme les quatre obligations de sa section relative à l'objet central, et réunit les référentiels de sûreté fonctionnelle, de gestion de l'énergie et de gouvernance de l'IA au sein d'un seul reçu. Le plafond constitue un indicateur de performance énergétique rapporté à une référence déclarée. Des étiquettes de provenance accompagnent chaque valeur en joules. Les catégories d'estimateur et de consommation non comptabilisée ne sont jamais promues au rang de joules mesurés.

Source : [joulecontract.transaction.science](https://joulecontract.transaction.science/). Le texte du projet en version 0.3.0 n'est pas encore publié.

<div id="114-the-sandbox-standard-is-the-s0-to-s7-ladder" class="anchor-alias" aria-hidden="true"></div>

### 11.4 La norme de bac à sable est l'échelle de S0 à S7

La page sandbox de Transaction Science définit une échelle d'isolation allant de S0 à S7 : Bare, Capability, Sandbox, Partition, Unikernel, MicroVM, Confidential, Sovereign. La règle prescrit l'échelon le plus bas qui satisfait aux exigences du travail. L'escalade constitue l'issue de secours, non le point d'entrée. Chaque ressource touchée par une unité fait l'objet d'une allocation explicite. Chaque exécution émet un reçu énergétique signé dont les relevés portent l'étiquette HwShunt, ModelBased ou Estimator. L'attestation indique quelle image a tourné, à quel palier, sous quelles allocations, sur quel matériel et pour quel coût. Aux échelons confidentiel et souverain, l'attestation matérielle et les maillons de chaîne d'audit entrent dans l'énoncé.

Source : [sandbox.transaction.science](https://sandbox.transaction.science/).

<div id="115-why-a-patch-that-omits-these-is-still-a-patch" class="anchor-alias" aria-hidden="true"></div>

### 11.5 Pourquoi un correctif qui omet ces éléments demeure un correctif

OpenShell peut isoler en bac à sable, superviser, prouver le respect d'une politique et ajouter BlueField Sentry sans exprimer l'ordonnancement d'EOC, l'allocation mesurée de JCP, les clauses de validation de JouleContract ni l'échelle de S0 à S7 munie d'étiquettes de mesure honnêtes. OpenHuman peut enfermer des outils en prison et laisser les opérations privilégiées sur l'hôte sans faire de l'énergie d'exécution la condition de refus. Ce sont là des mécanismes communs de correctif sur plancher fixe. Il s'agit d'une ingénierie utile. Ce n'est pas la destination vers laquelle chemine cette étude.

**L'énergie en tant que ressource du système d'exploitation n'est pas une idée nouvelle.** ECOSystem a érigé l'énergie en ressource de premier rang : il allouait une unité appelée currentcy à chaque tâche et arrêtait toute tâche dont le currentcy était épuisé (Zeng, Ellis, Lebeck et Vahdat, ASPLOS 2002, DOI:[10.1145/605397.605411](https://doi.org/10.1145/605397.605411)). Cinder attribuait à chaque principal une réserve d'énergie alimentée par des robinets (taps) et permettait de déléguer et de subdiviser les réserves à la manière de capacités (Roy et al., EuroSys 2011, DOI:[10.1145/1966445.1966459](https://doi.org/10.1145/1966445.1966459)). Odyssey réduisait la fidélité des données d'une application afin de respecter un objectif d'autonomie sur batterie (Flinn et Satyanarayanan, SOSP 1999, DOI:[10.1145/319151.319155](https://doi.org/10.1145/319151.319155)). EnerJ typait les données comme précises ou approximatives afin que la partie approximative puisse s'exécuter sur du matériel moins coûteux (Sampson et al., PLDI 2011, DOI:[10.1145/1993498.1993518](https://doi.org/10.1145/1993498.1993518)). Barroso et Hölzle demandaient aux serveurs de consommer une puissance proportionnelle au travail accompli (*Computer* 40(12), 2007, DOI:[10.1109/MC.2007.443](https://doi.org/10.1109/MC.2007.443)). Linux place les tâches selon un modèle énergétique du processeur (Energy Aware Scheduling, [kernel docs](https://docs.kernel.org/scheduler/sched-energy.html)) et plafonne la puissance via le cadre powercap. Chacun de ces travaux budgétise ou réduit l'énergie. Aucun d'entre eux ne subordonne une validation à un résultat muni d'un certificat sous une borne mesurée en joules. ECOSystem et Cinder interrompent une tâche lorsque son budget est épuisé. JouleContract refuse la validation lorsque le certificat échoue ou que le plafond serait franchi, et scelle ce refus dans un reçu. Ce couplage d'une porte de validité et d'un plafond en joules, tranché à l'extérieur du programme, constitue l'apport propre des normes ci-dessus.

---

<div id="12-what-the-problems-require" class="anchor-alias" aria-hidden="true"></div>

## 12. Ce qu'exigent les problèmes posés

Les problèmes exposés aux sections 2 à 11 n'en forment qu'un seul. Le plancher est supposé fixe. L'agent est enveloppé. L'énergie d'exécution n'est pas la condition de refus. La capacité est ambiante. Le compteur est un estimateur traité comme une mesure, ou bien il fait défaut. Le contrat d'instructions, la loi de la machine, la construction, l'invité, la traduction et la surface humaine sont des produits séparés qui ne partagent pas une intention unique.

Une solution du type de JouleOS est ce qu'exigent ces problèmes. Le matériel, l'environnement d'exécution, le langage et la surface forment un seul artefact. Un flux unique d'intentions est abaissé sur la coordonnée mesurée par l'environnement d'exécution. L'environnement d'exécution WebAssembly constitue le système d'exploitation qui est vu. Le noyau sur matériel nu est la coordonnée où la loi est native. JouleOS est un projet de développement de cette nature.

<div id="121-what-the-readme-says-it-is" class="anchor-alias" aria-hidden="true"></div>

### 12.1 Ce que le README dit qu'il est

JouleOS est décrit dans son README comme l'environnement d'exécution de la Unified Design Architecture réalisé sur du matériel courant. Le matériel, l'environnement d'exécution, le langage et la surface forment un unique artefact co-conçu selon la thèse du projet. Le projet ne possédant pas le silicium, l'environnement d'exécution mesure où il se trouve et procède à l'abaissement en conséquence : une représentation intermédiaire unique de l'intention, spécialisée au démarrage selon un vecteur de commande.

L'arborescence est écrite en Rust. La base informatique de confiance (TCB) est le crate `joule-os-kernel` soumis à un plafond déclaré de nombre de lignes dans THEOREM. L'interprétation anticipée (ahead-of-time) est livrée au sein de la base informatique de confiance. La compilation à la volée (just-in-time) via Cranelift réside dans un crate frère extérieur à cette base. Cranelift requiert la bibliothèque standard et ne peut donc pas, par construction, être lié au noyau `no_std` sur matériel nu. Ce refus d'édition de liens constitue la preuve structurelle, et non une note de politique. C'est une preuve de séparation assurée par l'éditeur de liens. Ce n'est pas une preuve du noyau vérifiée par machine. La preuve de seL4 couvre la correction fonctionnelle du code C du noyau vis-à-vis de sa spécification (Klein et al., SOSP 2009, DOI:[10.1145/1629575.1629596](https://doi.org/10.1145/1629575.1629596)). Elle ne dit rien de l'énergie. Aucun noyau ne porte aujourd'hui de preuve portant sur des joules.

Source : [jos.transaction.science](https://jos.transaction.science/) et la documentation du projet JouleOS (README, notes d'architecture, notes sur les théorèmes du noyau). L'arborescence des sources n'est pas publique. Les énoncés rapportés ici sont des affirmations du projet.

<div id="122-single-level-store" class="anchor-alias" aria-hidden="true"></div>

### 12.2 Mémoire à niveau unique (single-level store)

Les octets en mémoire vive sont les octets durables. Il n'existe aucune étape de sérialisation et de désérialisation sur le chemin de persistance. Les surfaces, le contenu des surfaces, l'historique des intentions et le grand livre des capacités résident dans une arène projetée en mémoire indexée par des identifiants d'objets stables. Chaque mutation est enveloppée dans une transaction par mutation dotée d'un journal d'annulation afin qu'une coupure d'alimentation à une frontière d'instruction entraîne soit un retour arrière, soit une validation. Le README cite Twizzler et Corundum comme filiation et indique que la bascule a abouti dans la tranche 3.

<div id="123-cascade-under-energy-oriented-computing" class="anchor-alias" aria-hidden="true"></div>

### 12.3 Cascade sous Energy-Oriented Computing

Une cascade de familles de raffinement est ordonnée par coût croissant, la moins chère en premier, conformément à la version 0.2 d'EOC. Le README situe Lawful aux environs d'un microjoule et LlmInLoop aux environs de cinq millijoules, avec des familles intermédiaires entre les deux. Le répartiteur sélectionne la famille la moins coûteuse capable de satisfaire la requête. La vérification est déterministe : schéma, évaluation des contraintes, vérification de provenance. Il n'y a pas de grand modèle de langage érigé en juge. Le propre README du projet revendique un rapport joules-par-travail inférieur d'environ cent mille fois par rapport à un corpus traitant tout par LLM. Ce chiffre est une **affirmation du projet** issue du README de JouleOS. Ce n'est pas une mesure de la présente étude. Cette étude ne fournit ni méthodologie, ni charge de référence, ni matériel, ni normalisation de complexité des tâches pour ce rapport. Voie logicielle de référence : des estimations ne sont pas `measured_j`.

Un environnement d'exécution peut borner le travail sans disposer d'un compteur d'énergie. Le mécanisme de carburant (fuel) de Wasmtime compte les opérations WebAssembly exécutées et déclenche un déroutement lorsque le carburant est épuisé ([Wasmtime docs](https://docs.wasmtime.dev/examples-interrupting-wasm.html)). Le carburant est un comptage d'instructions. Ce ne sont pas des joules. Une unité de carburant peut coûter une quantité d'énergie très différente selon le trafic mémoire, la fréquence et le tissu matériel sur lequel elle s'exécute. Un plafond en joules exige un compteur, ou une estimation étiquetée comme telle.

<div id="124-capability-ledger" class="anchor-alias" aria-hidden="true"></div>

### 12.4 Grand livre des capacités

Les capacités sont infalsifiables par construction. Seul le grand livre du noyau émet une capacité typée. La délégation procède par intersection. La révocation est constructive par numéro de génération. THEOREM énonce des axiomes et des invariants appliqués par la suite de conformité. Huit classes de capacités typées gardent les chemins d'entrées-sorties. L'autorité n'est pas ambiante.

<div id="125-energy-oracle-with-provenance" class="anchor-alias" aria-hidden="true"></div>

### 12.5 Oracle énergétique avec provenance

L'oracle énergétique lit là où la plateforme expose un compteur : les interfaces d'énergie par processus d'Apple Silicon sur le matériel de classe M, RAPL sous Linux, et un estimateur ailleurs. L'affichage tête haute étiquette la source. Les étiquettes d'estimateur ne désignent pas des joules mesurés. RAPL lui-même repose en partie sur un modèle sur certains processeurs. Schöne et ses collègues ont établi que RAPL sur AMD Zen 2 est modélisé et non mesuré. Il ignore l'effet de la valeur des opérandes, et les auteurs le jugent impropre à l'optimisation de l'énergie totale (arXiv:[2108.00808](https://arxiv.org/abs/2108.00808)). Un relevé RAPL transporte donc sa famille de processeurs dans l'étiquette de provenance. Les classes de travail pour le calcul des joules par travail sont définies classe par classe et ne sont jamais additionnées d'une classe à l'autre. Cette non-fongibilité constitue un invariant dans les notes du projet.

Afin de formaliser cette séparation dans du code exécutable, `jcp-satb-cad-spine` et son pont `openie-cad` (`cad-joules::jcp_satb_bridge`) alignent le treillis System-and-Task-Boundary Input/Output (`SATB-IO`, frontières `L0..L4` × disciplines d'attribution `A1, A2, B, C, D, P, N`) sur les échelons énergétiques `JCR-1` de `JCP` : les shunts physiques de rail en ligne à `L0..L2` avec `A1..B` correspondent à `HwShunt` (`Whole` ou `Partial`, `measured_j`) ; les compteurs SoC opaques des fournisseurs (`IOReport`, `RAPL`, `NVML`, `ri_energy_nj`) correspondent à un `HwShunt` opaque au fournisseur (`reported_j`, jamais promu silencieusement en `measured_j`) ; les parts d'utilisation `C` (part CPU de `Kepler`) correspondent à `ModelBased` (`reported_j`) ; les modèles analytiques `D` correspondent à `Estimator` (`est_j`) ; et les API `L4` non attestées correspondent à `NotAvailable`. Des tests de propriétés exhaustifs couvrant la totalité des `280 × 280 = 78,400` paires d'états vérifient que l'opérateur de borne inférieure (meet) ne rehausse jamais la provenance ni la couverture des rails (`Whole ∧ Partial = Partial`), tandis que le réfutateur 6 de `SATB` (dérive de ligne de base au repos `<= 5.00%`) écarte `derived_marginal_uj` dès que la dérive de fond de l'hôte excède `500` points de base et que l'étape 7 de `SATB` vérifie la conservation séquentielle des phases à `1 µJ` près. Sur l'échelon du microcontrôleur (Section 4.1), le dossier matériel libre compagnon `MEI-JCP-Tag-v1` ([Metabolic Intelligence](/products/mei/), Section 4.4) associe un shunt `INA238` de `100 mΩ` et un anneau de reçus `JCR-1` en `FRAM` SPI de `256-Kb` sur un circuit imprimé double couche `32 mm × 24 mm` exempt d'erreur DRC (`board_metered: false` jusqu'à l'assemblage physique sur banc), vérifiant sur `10,000` réveils simulés en chaîne du froid que le partitionnement chaîné `hold` / `settle` oppose un refus aux rafales radio non essentielles sous chute de tension de pile `CR2032` à `-20 °C` tout en préservant 100 % des alertes critiques d'excursion de sécurité.

<div id="126-unified-design-architecture-and-the-runtime-that-is-seen" class="anchor-alias" aria-hidden="true"></div>

### 12.6 Unified Design Architecture et l'environnement d'exécution qui est vu

Unified Design Architecture désigne un artefact unique. Le matériel, l'environnement d'exécution, le langage et la surface sont conçus ensemble. L'environnement d'exécution mesure sa coordonnée au démarrage et abaisse un flux unique d'intentions sur cette coordonnée. Le vecteur de commande comporte quatre axes : la propriété de l'espace d'adressage, l'application des capacités, le caractère direct de la persistance et la portée de répartition. Un navigateur ne possède pas d'espace de noms persistant et impose un mur de capacités rigide. Un processus hébergé réside dans un autre espace de noms. Le matériel nu détient l'espace d'adressage et bâtit sa propre discipline de capacités.

WebAssembly, défini plus haut, est un format d'instructions binaire destiné à une machine virtuelle à pile. Ce n'est pas le jeu d'instructions d'une puce. L'environnement d'exécution WebAssembly constitue le système d'exploitation qui est vu. Un même module possède la même sémantique sur une coordonnée hébergée, sur une coordonnée sur matériel nu et dans le navigateur. Une machine virtuelle et un conteneur sont des coordonnées. Chacun fournit une frontière. L'environnement d'exécution WebAssembly est le système d'exploitation abaissé sur cette frontière. Si la coordonnée ne peut pas honorer la garantie requise, l'intention oppose un refus.

Le noyau sur matériel nu est la coordonnée où la loi est native. La base informatique de confiance est liée sans la bibliothèque standard de l'hôte. Le compilateur à la volée demeure en dehors de cette base. Le noyau n'est pas un second produit. Le tissu est constitué d'autres machines. L'artefact vu se résume à un module, un reçu et un refus.

Source : [jos.transaction.science](https://jos.transaction.science/) et la documentation du projet JouleOS consacrée à la Unified Design Architecture, à l'abaissement et au crate d'exécution WebAssembly. L'arborescence des sources n'est pas publique.

---

<div id="13-design-guide-what-to-require" class="anchor-alias" aria-hidden="true"></div>

## 13. Guide de conception : ce qu'il faut exiger

Un guide de conception s'achève par des exigences qu'un lecteur peut vérifier, et non par une préférence de marque.

1. Nommer la fonction avant le produit. Noyau, construction, intergiciel, hyperviseur, invité, traduction, surface humaine.
2. Maintenir Yocto comme système de construction, ROS 2 comme intergiciel, seL4 comme micronoyau vérifié, Linux, XNU et le noyau Windows comme noyaux, et l'assembleur à côté du jeu d'instructions.
3. Laisser HarmonyOS commercial, WeensyOS et Taos non résolus tant qu'une page primaire n'énonce pas leur noyau.
4. Traiter l'agent comme un programme invité soumis à la loi de la machine, et non comme un nouvel échelon au-dessus de la personne.
5. Exiger un ordonnancement fondé sur construire l'état, récupérer, raffiner et vérifier, et non sur des tokens : Energy-Oriented Computing.
6. Exiger une loi qui lie la capacité à un budget en joules, restreint lors de toute délégation, traite la sortie des outils comme des données, vérifie hors du modèle et scelle des reçus JCR-1 : le Joule Context Protocol.
7. Exiger une validation dotée d'une précondition, d'une postcondition, d'un invariant, d'un cadre et d'un plafond en joules : JouleContract.
8. Exiger l'échelon le plus bas de S0 à S7 qui satisfait au besoin, assorti d'allocations, d'étiquettes de compteur HwShunt, ModelBased ou Estimator, et d'une attestation : la norme de bac à sable.
9. Exiger que l'ordonnancement, le compteur et le refus s'exécutent sur la machine elle-même, et que chaque relevé d'énergie nomme sa source.
10. Exiger un flux unique d'intentions abaissé selon la coordonnée mesurée, l'environnement d'exécution WebAssembly comme système d'exploitation vu, et le noyau sur matériel nu comme coordonnée où la loi est native.

---

<div id="14-claim-ledger" class="anchor-alias" aria-hidden="true"></div>

## 14. Grand livre des affirmations

Catégories : Définition (distinctions employées par ce texte), Fait sourcé (énoncé par une page ou un fichier), Affirmation du projet (chiffre ou statut propre au projet nommé), Analyse OpenIE (énoncée dans l'analyse de pile ou de convergence non publiée des auteurs d'OpenIE).

| Affirmation | Catégorie | Source |
| --- | --- | --- |
| Les ordinateurs sont du matériel. Le logiciel est de l'ingénierie appliquée sous contraintes. | Définition | Définition OpenIE |
| Ordre pédagogique : silicium, puce, carte, micrologiciel, jeu d'instructions, abstraction matérielle, système d'exploitation, compilateur et environnement d'exécution, programmes, interface humaine. | Définition | Analyse de pile §2 |
| L'assembleur se tient à côté du jeu d'instructions, et non comme un onzième échelon numéroté. | Définition | Analyse de pile §2 |
| Yocto est un système de construction ; le noyau contenu dans ses images est Linux. | Analyse OpenIE | Analyse de pile §4 |
| ROS 2 est un intergiciel, non un système d'exploitation. | Analyse OpenIE | Analyse de pile §4 |
| seL4 est un micronoyau vérifié ; le code noyau est du code en mode privilégié. | Analyse OpenIE | Analyse de pile §4 |
| Linux, XNU et le noyau Windows sont des noyaux (Windows nommé selon la documentation des pilotes de Microsoft). | Analyse OpenIE | Analyse de pile §4 |
| Six contrats : instructions, loi de la machine, construction, invité, traduction, surface humaine. Intergiciel, HAL, micrologiciel et distribution ne forment pas un septième contrat. | Analyse OpenIE | Analyse de convergence |
| Le noyau de HarmonyOS commercial, WeensyOS et Taos demeurent non résolus. | Analyse OpenIE | Analyse de pile §11 ; analyse de convergence §4 |
| NVIDIA Open Agent Safety Platform / OpenShell annoncés le 28 septembre 2026 ; bac à sable, superviseur, politique, BlueField Sentry optionnel. | Fait sourcé | https://developer.nvidia.com/blog/add-runtime-controls-to-ai-agents-with-nvidia-openshell/ ; https://investor.nvidia.com/news/press-release-details/2026/NVIDIA-Launches-Open-Agent-Safety-Platform-to-Secure-Agents-From-Testing-to-Deployment/default.aspx |
| OpenHuman est en Rust, GPL-3.0, bêta précoce ; cœur sur l'hôte ; moteurs de bac à sable None / Local / Docker ; ReadOnly se résout en None pour l'application de prison ; les outils privilégiés quittent la prison ; les chiffres de densité du README portent sur la mémoire. | Fait sourcé / Affirmation du projet | https://github.com/tinyhumansai/openhuman ; https://github.com/tinyhumansai/openhuman/pull/3261 |
| Le pipeline EOC est construction d'état, récupération, raffinement, vérification ; non des tokens. | Fait sourcé | [eoc.transaction.science](https://eoc.transaction.science/) |
| L'allocation JCP lie la capacité à un budget en joules ; les allocations filles restreignent ; la sortie d'outil est une donnée ; vérification hors du modèle ; reçus JCR-1. | Fait sourcé | [jcp.transaction.science](https://jcp.transaction.science/) |
| L'objet de validation JouleContract inclut précondition, postcondition, invariant, cadre et plafond en joules (source de la page) ; le brouillon v0.3 énonce pré, post, inv et plafond au §3. | Fait sourcé | [joulecontract.transaction.science](https://joulecontract.transaction.science/) ; texte du projet v0.3.0 non publié |
| Échelle de bac à sable de S0 à S7 ; échelon le plus bas qui satisfait ; étiquettes de compteur HwShunt / ModelBased / Estimator ; attestation. | Fait sourcé | [sandbox.transaction.science](https://sandbox.transaction.science/) |
| JouleOS : mémoire à niveau unique, cascade EOC, grand livre des capacités, oracle énergétique avec provenance, Rust, petite TCB, AOT dans la TCB et JIT hors TCB, matériel nu face à hébergé. | Affirmation du projet / Fait sourcé | [jos.transaction.science](https://jos.transaction.science/) ; documentation du projet (arborescence non publique) |
| L'énergie comme ressource d'OS : currentcy d'ECOSystem, réserves et robinets de Cinder, fidélité d'Odyssey, types approximatifs d'EnerJ, proportionnalité énergétique, Linux EAS. Aucun ne subordonne une validation à un résultat certifié sous une borne en joules. | Fait sourcé / lecture | DOI à la Section 11.5 |
| Le carburant de Wasmtime compte des opérations, non des joules. RAPL sur AMD Zen est modélisé. La preuve de seL4 porte sur la correction fonctionnelle, non sur l'énergie. | Fait sourcé | Sections 12.1, 12.3, 12.5 |
| README de JouleOS : Lawful ~1 µJ, LlmInLoop ~5 mJ, ~10^5× par rapport au tout-LLM sur un corpus. | Affirmation du projet (README uniquement ; non une mesure de cette étude) | [jos.transaction.science](https://jos.transaction.science/) ; README du projet |
| La Unified Design Architecture est un artefact unique abaissé selon la coordonnée mesurée. L'environnement d'exécution WebAssembly est la surface vue. Une machine virtuelle ou un conteneur est une coordonnée. Le noyau sur matériel nu est le lieu où la loi est native, non un second produit. | Définition / lecture architecturale de l'arborescence | Documentation du projet (arborescence non publique) |
| `jcp-satb-cad-spine` associe `SATB-IO` (`L0..L4 × A1..N`) aux échelons `JCP` (`78,400` paires d'intersection, `0` promotion silencieuse), applique `Falsifier 6` (dérive `<= 5.00%`) et `Step 7` (somme `<= 1 µJ`), et vérifie les chaînes `JCR-1` Ed25519 sur `310` tests Rust réussis. | Fait sourcé (test logiciel de référence) | Sections 11.2, 12.5 ; archive `jcp-satb-cad-spine` |
| `MEI-JCP-Tag-v1` (PCB double couche `32 mm × 24 mm`, `0` violation DRC, `INA238` + `FRAM`, boîtier B-Rep `36 × 28 × 7.5 mm`) préserve `40 / 40` alertes critiques sur `10,000` réveils simulés à `-20 °C` via le partitionnement `hold` / `settle` ; `board_metered: false`, `measured_j: null`. | Fait sourcé (dossier CAO + simulation) | Section 12.5 ; [Metabolic Intelligence](/products/mei/) §4.4 |
| Horizon `H56` (`joule-os-sota @ d744028`, `hardware-invariance @ 87b3a52`, `joule-os-tristack @ 90fa086`) : hyperviseur `seL4` à `26-PD` + `3-VM` (`0` ligne de code Ring-0 de pilote/JSON/TLS/Ed25519, `netd`, `signer`, `intentd` en Ring 3), quorum matériel en direct Alif Ensemble DK-E7 à 4 CPU + double `Ethos-U55` Vela (`CONV+POOL+ADD`) + `J28 DWMAC` bidirectionnel, `VirtIO 1.2` (`Split` + `Packed` + `IN_ORDER` + `RING_RESET` + `MultiPort`), portes post-quantiques `FIPS 203 ML-KEM-512` / `ML-DSA-44` / `SLH-DSA-SHA3-128` / `NIST SP 800-232 Ascon`, et `55` théorèmes vérifiés par le noyau Lean `4.36.0`. | Fait sourcé (commits publics de référence) | Section 15.1 ; `openIE-dev/joule-os-sota`, `hardware-invariance`, `joule-os-tristack` |
| Horizon `H63` (`hardware-invariance @ 10060fb`, [`/papers/sel4-heterogeneous-hil-consensus/`](/papers/sel4-heterogeneous-hil-consensus/)) : `seL4 Microkit 2.1.0` minimisé par GC à `39-PD` + `3-VM` (`loader.img` de `3.70 MiB`, `1,210` objets racines CapDL, `24` portes MCS passives sans écriture, `12/12` redémarrages à froid = `696/696` rondes), `QnnContext` `.bin` de `13,120 B` sans compilation sur `Qualcomm QCM6490` (`466..506 µs` contre `1,152..1,253 µs` en `.dlc`, `2.47x..2.69x` plus rapide) + `OpSDotAccSat` (`4454`) signé direct sur `Adreno 643` + `WAIOSWG4` à `6` capsules et `0` saut, `OSPI0 AES-128` quadri-époque sur `Alif Ensemble E7` + Vela à `8` étages (`26` ops, `12,544` MAC) + asservissement `PTP` bidirectionnel `IEEE 1588-2008` (`-24,960 ns -> 40 ns`, convergence `624x`, délai de chemin `4,520 ns`), clôture exacte `Q12`/`Q24` de `Slot O` (`q24_raw_dist_o = 0`, `q12_subdist_o = 0`), et `107` théorèmes Quad-Stack / `148` théorèmes `Lean 4.36.0` sans axiome du choix au total (`I1 = 128 µJ`). | Fait sourcé (commit public de référence) | Section 15.2 ; [`/papers/sel4-heterogeneous-hil-consensus/`](/papers/sel4-heterogeneous-hil-consensus/) |
| Horizon `H64` (`hardware-invariance @ 5eda7bf`, [`/papers/sel4-heterogeneous-hil-consensus/`](/papers/sel4-heterogeneous-hil-consensus/)) : `seL4 Microkit 2.1.0` minimisé par GC à `41-PD` + `3-VM` (`loader.img` de `3.75 MiB`, `1,262` objets racines CapDL, `26` portes MCS passives sans écriture, `12/12` exécutions doubles à froid = `720/720` rondes), `PD #33` (`0x88CD` `WAIOSMGQ`) binaire partagé multi-graphes `QnnContext` `.bin` sur `QCM6490` (`numGraphs = 2`, `34 = 17 + 17` ops, `25,544 B`, CRC `0x461af0e2`, `1,334-1,704 µs` contre `2,756-3,295 µs` = `2.07×` plus rapide) + somme préfixe coopérative de sous-groupe `Wave-128` sur `Adreno 643` (`scan_s8 = 463`) + `OpSDotAccSat` + `WAIOSWG5` à `0` saut de `896 B` et `7` capsules (`1,422 B < 1,472 B` MTU Wi-Fi), `PD #34` (`0x88CE` `WAIOSPPS`) `OSPI0 AES-128` penta-époque sur `Alif Ensemble E7` (`5` emplacements de clés, `keyrot5 = 0x83051091`) + `Arm Vela 5.2.0` à `9` étages (`30` ops NPU, `14,656` MAC, `0%` de repli CPU) + déclencheur matériel à temps cible `PPS0` `IEEE 1588-2008` sur `Synopsys DWMAC4` (`0 ns` de latence de déclenchement, `TSTARGT0 = 0x2`, `TSTRGTERR0 = 0`) cadençant une rafale `J28` de `11 × 142 B = 1,562 B`, clôture double-orthogonale de fraîcheur d'époque sur `Slot P` de `JOUARENA` à `13` voies (`q24_raw_dist_p = 0`, `prov_p > prov_o`, `crc_p = 0xf4aaf87f != crc_o`, co-retour arrière en `O(1)`), et `111` théorèmes Quad-Stack / `155` théorèmes `Lean 4.36.0` sans axiome du choix au total (`I1 = 128 µJ`). | Fait sourcé (commit public de référence) | Section 15.3 ; [`/papers/sel4-heterogeneous-hil-consensus/`](/papers/sel4-heterogeneous-hil-consensus/) |
| Horizon `H65` (`hardware-invariance @ db58d86` / `0166305`, [`/papers/sel4-heterogeneous-hil-consensus/`](/papers/sel4-heterogeneous-hil-consensus/)) : `seL4 Microkit 2.1.0` minimisé par GC à `43-PD` + `3-VM` (`loader.img` de `3.81 MiB`, `1,323` objets CapDL, `28` portes passives sans écriture, `744 / 744` rondes de redémarrage à froid sur `12/12` exécutions doubles, `+0` ligne de code Ring-0), `PD #35` (`0x88CF` `WAIOSMEM`) `DMA-BUF` FastRPC zéro copie (`4,096 B`, `fd = 6`) sur `QCM6490` partagé entre `6` descripteurs `QnnMem_register` dans un `QnnContext` partagé à `3` graphes (`2,182 µs` contre `4,565 µs` = `2.09×` plus rapide) + `VK_EXT_external_memory_dma_buf` zéro copie sur `Adreno 643` exécutant `GL_KHR_shader_subgroup_ballot` (`0xe269964f`, `scan_s9 = 1337`) dans un tunnel d'Époque 6 à `0` saut de `1,024 B` et `8` capsules (`1,400 B < 1,472 B` MTU), `PD #36` (`0x88D0` `WAIOSTSN`) `OSPI0 AES-128` à `6` époques sur `Alif Ensemble E7` (`keyrot6 = 0x83061091`) + `Arm Vela 5.2.0` à `10` étages (`34` ops NPU, `16,768` MAC, `0%` de repli CPU) + ordonnancement matériel de portes TSN sur `Synopsys DWMAC4` (`MTL_TxQ0_Op_Mode = 0x0007000a`, rafale `J28` de niveau 2 de `1,704 B`), clôture du sous-réseau `Slot Q` (`0xC800`) à `14` voies dans `JOUARENA` (provenance d'Époque 31, `q24_raw_dist_q = 0`, co-retour arrière en `O(1)`) sous `I1 = 128 µJ` et `115` théorèmes Quad-Stack / `189` au total dans `WaiosProofs` en `Lean 4.36.0` sans axiome du choix. | Fait sourcé (commit public de référence) | Section 15.4 ; [`/papers/sel4-heterogeneous-hil-consensus/`](/papers/sel4-heterogeneous-hil-consensus/) |
| `open-standards` (`JCP` `C17`, `C21`, `C25`, `C36` ; `JCR-1 v1.2`) : flux durables d'acceptation d'avenants, débit exact en `u64` des sous-budgets marqués, plancher de période de rafraîchissement des compteurs à `RAPL 10 ms` / `NVML 100 ms` (intervalles plus courts classés `Est`, jamais `HwShunt`), scellement des dépassements énergétiques de carburant Wasm `S2` et de microVM, atténuation d'allocations `DPoP` + `RFC 9396/8693`, reçus composites hybrides `ML-DSA + Ed25519` (`213` verdicts inter-langages), ainsi qu'appui contrefactuel des citations `JouleClaw` et journal de sécurité de Merkle conforme à l'Annexe III du règlement européen sur les machines. | Fait sourcé (suite de normes ouvertes) | [/standards/](/standards/) ; Section 15.1 |

---

<div id="15-jouleos" class="anchor-alias" aria-hidden="true"></div>

## 15. JouleOS

JouleOS est une conception, élaborée par les auteurs d'OpenIE, construite pour répondre aux exigences de la Section 13. Elle est décrite ici comme un objet d'étude, et non comme une preuve étayant ces exigences. Le matériel, l'environnement d'exécution, le langage et la surface constituent un seul artefact. Le nom de cet agencement est Unified Design Architecture.

L'environnement d'exécution mesure la coordonnée qu'il occupe et abaisse un flux unique d'intentions sur cette coordonnée. Une coordonnée est un navigateur, un processus hébergé, une machine virtuelle, un conteneur ou du matériel nu. WebAssembly est un format d'instructions binaire destiné à une machine virtuelle à pile. Ce n'est pas le jeu d'instructions d'une puce. L'environnement d'exécution WebAssembly constitue le système d'exploitation qui est vu. Le même module conserve la même sémantique sur chaque coordonnée. Si la coordonnée ne peut pas honorer la capacité ou la garantie énergétique, l'intention oppose un refus.

La loi de la machine est un grand livre des capacités. Seul le noyau émet une capacité typée. La délégation restreint ce qui a été accordé. La révocation s'opère par numéro de génération. L'autorité n'est pas ambiante.

La persistance repose sur une mémoire à niveau unique. Les octets en mémoire vive sont les octets durables. Chaque mutation est validée ou annulée à une frontière d'instruction.

L'ordonnancement est Energy-Oriented Computing. Les familles de raffinement s'exécutent de la moins coûteuse à la plus coûteuse. La vérification est déterministe. Un grand modèle de langage n'est pas le juge. Le projet situe Lawful aux environs d'un microjoule et LlmInLoop aux environs de cinq millijoules.

Le compteur lit le registre qu'expose la plateforme et nomme sa source. Sur Apple Silicon, cette source est l'interface d'énergie par processus. Sous Linux, il s'agit de RAPL. Ailleurs, la source est un estimateur, et un estimateur n'est pas un joule mesuré. Les classes de travail ne sont pas additionnées entre elles.

Le noyau sur matériel nu est la coordonnée où cette loi est native. Sa base informatique de confiance est réduite et liée sans la bibliothèque standard de l'hôte. La compilation à la volée demeure en dehors de cette base. Sur toute autre coordonnée, c'est ce même environnement d'exécution qui s'exécute. Le noyau n'est pas un second produit.

<div id="151-november-2026-horizon-h56-hypervisor-alif-dk-e7-quorum-and-post-quantum-receipt-spine--d744028---87b3a52---90fa086" class="anchor-alias" aria-hidden="true"></div>

### 15.1 Novembre 2026 : hyperviseur Horizon `H56`, quorum Alif DK-E7 et colonne vertébrale de reçus post-quantique (`@ d744028` / `@ 87b3a52` / `@ 90fa086`)

Trois jalons publics d'ingénierie répartis sur `joule-os-sota @ d744028`, `hardware-invariance @ 87b3a52`, `joule-os-tristack @ 90fa086` et [`open-standards`](/standards/) instancient les exigences de la Section 13 à travers l'hyperviseur, le silicium embarqué NPU/Ethernet, la cryptographie post-quantique et les preuves vérifiées par machine :

- **Hyperviseur `seL4` à `26-PD` + `3-VM` (`joule-os-sota @ d744028`)** : Horizon `H56` partitionne l'exécution à travers `26` domaines de protection `seL4` et `3` machines virtuelles isolées avec **`0` ligne de code Ring-0 de pilote, JSON, TLS ou Ed25519**, déplaçant intégralement `netd`, `signer` et `intentd` vers des domaines de protection non privilégiés en Ring 3 reliés par des anneaux **`VirtIO 1.2`** (`Split` + `Packed` + `IN_ORDER` + `RING_RESET` + `MultiPort`).
- **Quorum matériel en direct sur Alif Ensemble DK-E7 (`hardware-invariance @ 87b3a52`, `joule-os-tristack @ 90fa086`)** : exécute un quorum hétérogène en direct à travers le complexe à 4 CPU **Alif Ensemble DK-E7** (`Cortex-A32` + double `Cortex-M55`), deux microNPU **`Ethos-U55`** exécutant des opérateurs compilés par Vela (`CONV+POOL+ADD`) et des trames Ethernet bidirectionnelles **`J28 DWMAC`**.
- **Portes cryptographiques post-quantiques et `55` théorèmes Lean `4.36.0`** : les frontières d'admission et de reçus appliquent l'encapsulation de clés `FIPS 203 ML-KEM-512`, les signatures `ML-DSA-44` et les signatures sans état fondées sur le hachage `SLH-DSA-SHA3-128`, ainsi que le chiffrement authentifié `NIST SP 800-232 Ascon`, accompagnés de **`55` théorèmes vérifiés par le noyau Lean `4.36.0`**.
- **Alignement `open-standards` `JCP` et `JCR-1 v1.2`** : applique les clauses `JCP` `C17`, `C21`, `C25` et `C36` (flux durables d'acceptation d'avenants, débit exact en `u64` des sous-budgets marqués, plancher de période de rafraîchissement des compteurs fixé à `RAPL 10 ms` et `NVML 100 ms` en deçà duquel les intervalles plus courts sont classés `Est` et jamais `HwShunt`, scellement des dépassements énergétiques de carburant WebAssembly `S2` et de microVM, ainsi qu'atténuation d'allocations `DPoP` + `RFC 9396/8693`), les reçus composites hybrides `JCR-1 v1.2` `ML-DSA + Ed25519` (`213` verdicts inter-langages), et l'appui contrefactuel des citations `JouleClaw` muni de journaux de sécurité de Merkle conformes à l'Annexe III du règlement européen sur les machines.

<div id="152-december-2026-horizon-h63-39-pd-370-mib-gc-minimized-sel4-zero-compile-qnncontext-bin-and-bidirectional-ieee-1588-2008-ptp-servo--10060fb" class="anchor-alias" aria-hidden="true"></div>

### 15.2 Décembre 2026 : Horizon `H63`, `seL4` minimisé par GC à `39` PD et `3.70 MiB`, `QnnContext` `.bin` sans compilation et asservissement `PTP` bidirectionnel `IEEE 1588-2008` (`@ 10060fb`)

Franchissant une nouvelle étape après Horizon `H56` (`26` domaines de protection) et Horizon `H62` (`37` domaines de protection), **Horizon `H63`** (`hardware-invariance @ 10060fb`, détaillé dans [`/papers/sel4-heterogeneous-hil-consensus/`](/papers/sel4-heterogeneous-hil-consensus/)) porte l'hyperviseur Quad-Stack à **`39` domaines de protection `seL4 Microkit 2.1.0` et `3` machines virtuelles de niveau Stage-2** tout en ajoutant **`+0` ligne de code** à la base Ring-0 `joule-os-kernel` :

- **Image `seL4` minimisée par GC de `3.70 MiB` et `24` portes passives sans écriture** : l'édition de liens des `39` domaines de protection avec `--gc-sections -u microkit_name -u microkit_passive` réduit `loader.img` d'un facteur `4.25×`, passant de `15.72 MiB` (`4,225` objets statiques CapDL) à **`3.70 MiB` (`1,210` objets racines statiques CapDL, `ppcall = 45.4 µs`)**, isolant les entrées matérielles de périphérie non fiables derrière **`24` portes passives de vérification MCS ne détenant aucune projection de mémoire partagée accessible en écriture (`rwMapCount = 0`)** sur **`12 / 12` redémarrages à froid après coupure d'alimentation (`696 / 696` rondes déterministes)** sous conservation exacte `I1 = 128 µJ` (`112 + 11 + 1 + 4 = 128 µJ`).
- **`QnnContext` `.bin` sans compilation sur `Qualcomm QCM6490` et `OpSDotAccSat` signé direct** : hydrate à froid un binaire `QnnContext` hors ligne persistant de `13,120 B` (`0x88CB` `WAIOSCTX`, `CRC-32 = 0x4c89c6e2`) en **`466..506 µs`** contre `1,152..1,253 µs` pour la compilation IR `.dlc` (**`2.47×..2.69×` plus rapide**), verrouillant six moteurs intra-SoC (dont le SPIR-V 1.6 natif `OpSDotAccSat` `4454` `sdot = 74` sur `Adreno 643`) au sein d'un datagramme non fragmenté à `0` saut de `768 B` et `6` capsules `X25519 + Ascon-AEAD128` (`WAIOSWG4 -> WAIOSWGU`, `1,414..1,415 B < 1,472 B` MTU Wi-Fi).
- **Asservissement `PTP` bidirectionnel `IEEE 1588-2008` sur `Alif Ensemble E7` et clôture de `Slot O`** : associe la rotation de clés `OSPI0 AES-128` quadri-époque sur `SE-RTSS` (`keyrot4_tag = 0x83041091`) et l'exécution concurrente Vela à `8` étages sur double `Ethos-U55` (`26` ops, `12,544` MAC, `0%` de repli CPU) à un **asservissement `PTP` matériel bidirectionnel `Synopsys DWMAC` TX (`TTSS`) + RX (`CTXT`, `23` descripteurs)** (`0x88CC` `WAIOSSRV`) qui verrouille le décalage d'horloge de **`-24,960 ns` à `40 ns` (convergence `624×`, délai de chemin `4,520 ns`)** et promeut le **`Slot O` `JOUARENA` à `12` voies avec une distance `Q24`, `Q12` et `Q8` exactement nulle** (`q24_raw_dist_o = 0`, `q12_subdist_o = 0`), appuyé par **`107` théorèmes Quad-Stack / `148` théorèmes `Lean 4.36.0` sans axiome du choix au total** (`1,592` déclarations sur six noyaux réparties à travers quatre dépôts OpenIE).

<div id="153-december-2026-horizon-h64-41-pd-375-mib-sel4-multi-graph-shared-qnncontext-bin--wave-128-scan-and-synopsys-dwmac4-pps0-target-time-hardware-triggering--5eda7bf" class="anchor-alias" aria-hidden="true"></div>

### 15.3 Décembre 2026 : Horizon `H64`, `seL4` à `41` PD et `3.75 MiB`, `QnnContext` `.bin` partagé multi-graphes + somme préfixe `Wave-128` et déclenchement matériel à temps cible `PPS0` sur `Synopsys DWMAC4` (`@ 5eda7bf`)

Dans le prolongement direct d'Horizon `H63` (`39` domaines de protection), **Horizon `H64`** (`hardware-invariance @ 5eda7bf`, détaillé dans [`/papers/sel4-heterogeneous-hil-consensus/`](/papers/sel4-heterogeneous-hil-consensus/)) étend la colonne vertébrale d'isolation Quad-Stack à **`41` domaines de protection `seL4 Microkit 2.1.0` et `3` machines virtuelles de niveau Stage-2** (`loader.img` de `3.75 MiB`, `1,262` objets racines statiques CapDL, **`26` portes passives de vérification sans écriture** avec `rwMapCount = 0`, **`720 / 720` rondes de redémarrage à froid sur `12 / 12` exécutions doubles**, et `+0` ligne ajoutée au noyau Ring-0 `joule-os-kernel`) :

- **`PD #33` (`0x88CD` `WAIOSMGQ`) : binaire partagé multi-graphes `QnnContext` `.bin` et somme préfixe coopérative `Wave-128` sur `QCM6490`** : hydrate un binaire partagé multi-graphes `QnnContext` de `25,544 B` (`numGraphs = 2`, `34 = 17 + 17` ops, CRC `0x461af0e2`) en **`1,334-1,704 µs` contre `2,756-3,295 µs` en composition double (`2.07×` plus rapide)** aux côtés d'une somme préfixe coopérative de sous-groupe `Wave-128` sur `Adreno 643` (`scan_s8 = 463`), de l'instruction signée native `OpSDotAccSat` et d'un **tunnel `WAIOSWG5` d'Époque 5 à `0` saut de `896 B` et `7` capsules (`1,422 B < 1,472 B` MTU Wi-Fi)**.
- **`PD #34` (`0x88CE` `WAIOSPPS`) : `AES-128` penta-époque + `Arm Vela 5.2.0` à `9` étages + déclencheur à temps cible `PPS0` sur `Alif Ensemble E7`** : fait tourner `5` emplacements matériels de clés `OSPI0 AES-128` (`keyrot5 = 0x83051091`), exécute `30` ops NPU (`14,656` MAC, `0%` de repli CPU) sur deux cœurs `Ethos-U55` concurrents, et associe l'asservissement `PTP` bidirectionnel de `H63` (`-24,960 ns -> 40 ns`) à un **déclencheur matériel actif à temps cible `PPS0` `IEEE 1588-2008` sur `Synopsys DWMAC4` (`0 ns` de latence de déclenchement, `TSTARGT0 = 0x2`, `TSTRGTERR0 = 0`)** cadençant une rafale `J28` de niveau 2 de `11 × 142 B = 1,562 B`.
- **Clôture double-orthogonale de fraîcheur d'époque sur `Slot P` de `JOUARENA` à `13` voies et `155` théorèmes `Lean 4.36.0` sans axiome du choix** : départage les ex æquo à distance nulle en virgule fixe (`q24_raw_dist_p = 0`, `q12_subdist_p = 0`, `dist_p = 0`) par fraîcheur d'époque sur les `56` bits de poids fort (`prov_p > prov_o`, `crc_p = 0xf4aaf87f != crc_o`) avec co-retour arrière en `O(1)` (`tx_epoch: 28 -> 29 -> 30`) et conservation exacte `I1 = 128 µJ` à travers **`111` théorèmes Quad-Stack / `155` théorèmes `waiOS` en `Lean 4.36.0` sans axiome du choix au total**.

<div id="154-december-2026-horizon-h65-43-pd-381-mib-sel4-zero-copy-fastrpc-dma-buf--vulkan-subgroup-ballot-10-stage-vela--dwmac4-tsn-gate-schedule-and-slot-q-closure--db58d86" class="anchor-alias" aria-hidden="true"></div>

### 15.4 Décembre 2026 : Horizon `H65`, `seL4` à `43` PD et `3.81 MiB`, `DMA-BUF` FastRPC zéro copie + scrutin de sous-groupe `Vulkan`, `Arm Vela 5.2.0` à `10` étages + ordonnancement TSN sur `Synopsys DWMAC4` et clôture de `Slot Q` (`@ db58d86` / `0166305`)

Prolongeant Horizon `H64` (`41` domaines de protection), **Horizon `H65`** (`hardware-invariance @ db58d86` / `0166305`, détaillé dans [`/papers/sel4-heterogeneous-hil-consensus/`](/papers/sel4-heterogeneous-hil-consensus/)) porte l'hyperviseur Quad-Stack à **`43` domaines de protection et `3` machines virtuelles sous `seL4 Microkit 2.1.0`** (`loader.img` de **`3.81 MiB`**, **`1,323` objets `CapDL`**, **`28` portes passives sans écriture**, **`744 / 744` rondes de redémarrage à froid sur `12 / 12` démarrages doubles**, `+0` ligne ajoutée en Ring-0 et **`115` théorèmes Quad-Stack / `189` au total dans `WaiosProofs` en `Lean 4.36.0` sans axiome du choix**) :

- **`PD #35` (`0x88CF` `WAIOSMEM`) : `DMA-BUF` FastRPC zéro copie et `VK_EXT_external_memory_dma_buf` sur `QCM6490`** : partage un `DMA-BUF` FastRPC zéro copie (`4,096 B`, `fd = 6`) entre `6` descripteurs `QnnMem_register` dans un `QnnContext` partagé à `3` graphes (**`2,182 µs` contre `4,565 µs` = `2.09×` plus rapide**) couplé à l'importation zéro copie `VK_EXT_external_memory_dma_buf` sur `Adreno 643` exécutant `GL_KHR_shader_subgroup_ballot` (`0xe269964f`, `scan_s9 = 1337`), scellé dans un tunnel d'Époque 6 à `0` saut de `1,024 B` et `8` capsules (`1,400 B < 1,472 B` MTU).
- **`PD #36` (`0x88D0` `WAIOSTSN`) : `OSPI0 AES-128` à `6` époques + `Arm Vela 5.2.0` à `10` étages + ordonnancement TSN sur `Synopsys DWMAC4`** : associe la rotation `OSPI0 AES-128` à `6` époques (`keyrot6 = 0x83061091`) et **`Arm Vela 5.2.0` à `10` étages (`34` ops NPU, `16,768` MAC, `0%` de repli CPU)** sur `Alif Ensemble E7` à un ordonnancement matériel de portes TSN sur `Synopsys DWMAC4` (`MTL_TxQ0_Op_Mode = 0x0007000a`, rafale `J28` de niveau 2 de `1,704 B`).
- **Clôture du sous-réseau `Slot Q` (`0xC800`) à `14` voies dans `JOUARENA`** : scelle la provenance d'Époque 31 (`q24_raw_dist_q = 0`, co-retour arrière en `O(1)`) sous conservation exacte `I1 = 128 µJ`.
