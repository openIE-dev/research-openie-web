---
title: "Die Suche nach JouleOS"
deck: "Eine Bestandsaufnahme, wie Betriebssysteme, Befehlssätze und Agenten-Sandboxes heute zusammengesetzt sind, sowie der Anforderungen, die eine Maschine erfüllen muss, um einen Agenten unter einem Energiebudget einzuplanen, zu messen und abzulehnen — mitsamt der Horizon-H65-Instanziierung (@ db58d86) auf seL4 Microkit 2.1.0 mit 43 PD + 3 VM (3.81 MiB, 28 schreibfreie passive Tore, 744/744 Kalt-Reboot-Runden und 115 Quad-Stack- / 189 gesamten Theoremen in Lean 4.36.0)."
lang: "de"
source: "jouleos"
complete: true
---

<div id="the-search-for-jouleos" class="anchor-alias" aria-hidden="true"></div>

<div id="abstract" class="anchor-alias" aria-hidden="true"></div>

## Zusammenfassung

Diese Studie untersucht, wie Kernels, Builds, Gastsysteme und Befehlssätze heute zusammengesetzt sind, zeigt auf, dass keines dieser Elemente Energie zu einer Vorbedingung für die Handlung eines Agenten macht, und formuliert überprüfbare Anforderungen an eine Maschine, die dies leistet, bevor Abschnitt 15 den vermessenen Stand von JouleOS bis **Horizon `H65` (`@ db58d86` / `0166305`)** (`43`-PD- + `3`-VM-`seL4 Microkit 2.1.0` in `3.81 MiB`, `1,323` CapDL-Objekte, `28` schreibfreie passive Tore, `744 / 744` Kalt-Reboot-Runden über `12 / 12` Dual-Boot-Läufe und `115` Quad-Stack- / `189` gesamte auswahlfreie `WaiosProofs`-Theoreme in `Lean 4.36.0` unter `I1 = 128 µJ`) dokumentiert.

**Mit einfachen Worten**

1. Heutige Computer stapeln viele getrennte Schichten übereinander, und KI-Agenten werden oben aufgesetzt, ohne das Darunterliegende zu verändern.
2. Keine dieser Schichten fragt vor der Handlung eines Agenten, wie viel Energie diese Handlung verbrauchen wird oder ob sie zulässig ist.
3. Eine für Agenten gebaute Maschine sollte Energie messen, jedem Agenten ein striktes Budget zuweisen und alles ablehnen, was dieses Budget verletzt.

Computer sind Hardware. Software ist angewandte Ingenieurkunst, die unter Randbedingungen für diese Hardware geschrieben wird.

---

<div id="1-what-this-study-is" class="anchor-alias" aria-hidden="true"></div>

## 1. Was diese Studie ist

Diese Studie ist eine Bestandsaufnahme bestehender Rechenhardware und der dafür geschriebenen Software. Im Mittelpunkt stehen die Probleme dieser Hardwarebasis und dieser Software. Eine Maschine, die einen Agenten nach festem Gesetz einplant, energetisch misst und bei Verstößen zu einer Ablehnung bringt, existiert auf dem heutigen Stack in seiner gegenwärtigen Zusammensetzung nicht. Der Bedarf, den diese Probleme benennen, verlangt nach einer Lösung nach Art von JouleOS. Diese Studie ist jedoch keine Projektdokumentation jenes Systems.

Sie ist eine Übersichtsarbeit darüber, wie sicheres Rechnen heute zusammengesetzt wird. Zugleich ist sie ein Entwurfsleitfaden dafür, welche Verträge eine Maschine beherrschen muss, damit ein Agent nach festem Gesetz eingeplant, gemessen und abgelehnt werden kann. Sie ist keine Rangliste von Kernels. Sie ist auch kein Schlagwort über grüne IT.

Die durchgehend verwendete Ordnungsregel wird einmalig festgehalten: Unter allen Systemen, die den Korrektheitstest einer Aufgabe bestehen, werden Systeme nach der Energie bis zur Fertigstellung in Joule geordnet. Latenz, Token-Zählungen und Benchmark-Punkte sind nicht die Einheit, die darüber entscheidet, ob eine Handlung zugelassen wird.

<div id="terms-used-here" class="anchor-alias" aria-hidden="true"></div>

### Hier verwendete Begriffe

Die Software-Referenzimplementierung bezeichnet den Softwarepfad, der eine Behauptung dieser Studie ohne Platinensynthese oder Gehäuse-Energiemessung prüft. Der Informationswert ist der erwartete Zugewinn im Auszahlungswert einer Entscheidung durch das Beobachten einer Größe vor der Entscheidungsfindung (R. A. Howard, „Information Value Theory“, IEEE Transactions on Systems Science and Cybernetics 2(1), 1966, doi:10.1109/TSSC.1966.300074). Wo eine Aussage auf der unveröffentlichten Analyse der OpenIE-Autoren beruht, wird dies ausdrücklich benannt. Es handelt sich dann um eine Definition oder eine Lesart, nicht um einen Beweis über einen privaten Pfad.

Die Lehrreihenfolge und die sechs Verträge entstammen der unveröffentlichten Stack-Analyse der OpenIE-Autoren, die erstellt wurde, bevor irgendein Zielsystem benannt war. Jede Einordnung eines namentlich genannten Systems stützt sich auf die eigene öffentliche Seite des jeweiligen Systems, die an Ort und Stelle zitiert wird.

Die Standards, die den Ablaufplan, das Gesetz, den Commit und die Isolationsleiter benennen, sind öffentliche Entwurfsspezifikationen unter transaction.science: [eoc.transaction.science](https://eoc.transaction.science/), [jcp.transaction.science](https://jcp.transaction.science/), [joulecontract.transaction.science](https://joulecontract.transaction.science/) und [sandbox.transaction.science](https://sandbox.transaction.science/). JouleOS wird dort genannt, wo eine Lösung dieser Art die Antwort darstellt, welche die Probleme erfordern.

---

<div id="2-the-view-that-assumes-the-floor-is-fixed" class="anchor-alias" aria-hidden="true"></div>

## 2. Die Sichtweise, die den Unterbau als unveränderlich voraussetzt

Viele Projekte entwerfen eine Sicht auf das Problem der Agentensicherheit und setzen dabei voraus, dass eine darunterliegende Schicht unveränderlich feststeht. Der Kernel bleibt. Das Prozessmodell bleibt. Der Installationspfad bleibt. Der Agent wird ummantelt. Diese Ummantelung ist das Produkt. Zwei konkrete Fälle aus dem Quellenmaterial verdeutlichen diese Klasse.

<div id="21-nvidia-openshell-on-top-of-an-existing-agent" class="anchor-alias" aria-hidden="true"></div>

### 2.1 NVIDIA OpenShell oberhalb eines bestehenden Agenten

Am 28. September 2026 kündigte NVIDIA die Open Agent Safety Platform an. OpenShell ist die quelloffene sichere Laufzeitumgebung innerhalb dieser Plattform. Der öffentliche Technik-Blog und die Investorenmitteilung beschreiben eine Sandbox, einen Supervisor außerhalb der Agenten-Arbeitslast, Richtlinienkontrollen sowie einen optionalen Out-of-Band-Wächter namens Sentry, der auf BlueField-Datenverarbeitungseinheiten ausgeführt werden kann. Der Agent bleibt ein Kindprozess. Das Host-Betriebssystem und sein privilegiertes Gesetz bleiben der feste Unterbau. OpenShell zieht Grenzen für Agenten, die auf Zentralprozessoren laufen. Sentry ergänzt Überwachung und Quarantäne aus einer getrennten Siliziumdomäne heraus, sofern BlueField-Hardware vorhanden ist. OpenShell ist auch ohne diese Hardware lauffähig. Der gemeinsame Mechanismus ist eindeutig: Sicherheit ist eine Laufzeitschicht, die auf einen bestehenden Agenten-Stack aufgesetzt wird, keine Neufassung des Gesetzes der Maschine.

Quellen für diese Einordnung: NVIDIA Technical Blog, „Add Runtime Controls to AI Agents with NVIDIA OpenShell“, 28. September 2026 (https://developer.nvidia.com/blog/add-runtime-controls-to-ai-agents-with-nvidia-openshell/); NVIDIA-Investorenpressemitteilung vom 28. September 2026 (https://investor.nvidia.com/news/press-release-details/2026/NVIDIA-Launches-Open-Agent-Safety-Platform-to-Secure-Agents-From-Testing-to-Deployment/default.aspx); NVIDIA-OpenShell-Dokumentation zur Aufteilung von Steuerung und Durchsetzung zwischen Gateway, Supervisor und Sandbox (https://docs.nvidia.com/openshell/dev/about/how-it-works).

<div id="22-openhuman-a-rust-harness-whose-core-stays-on-the-host" class="anchor-alias" aria-hidden="true"></div>

### 2.2 OpenHuman: ein Rust-Harness, dessen Kern auf dem Host verbleibt

OpenHuman ist ein quelloffenes Agenten-Harness mit einem Kern in Rust, lizenziert unter GPL-3.0 und in seiner README als frühe Betaversion beschrieben (https://github.com/tinyhumansai/openhuman). Derselbe Kern betreibt eine Desktop-Anwendung, eine Browser-Oberfläche, einen Terminal-Client und eine einbettbare Bibliothek. Die Dichtezahlen in jener README sind Speichermessungen aus den projekteigenen Flottentests und Kaltstart-Zeitmessungen.

Der Sandbox-Entwurf in den projekteigenen Pull Requests und Sicherheitsdokumenten zeigt den gemeinsamen Mechanismus, auf den es hier ankommt. Die Sandbox-Backends heißen None, Local und Docker. Local nutzt Landlock unter Linux, Seatbelt unter macOS oder AppContainer unter Windows, mit einem dokumentierten No-op-Rückfallpfad dort, wo der Host kein Jail bereitstellt. Docker führt kurzlebige Container mit gehärteten Voreinstellungen aus, wenn dieser Pfad gewählt wird. ReadOnly wird für die Ausführungsdurchsetzung zu None aufgelöst: Es fügt kein Jail hinzu. Privilegierte Werkzeuge wie git, Installationen, Docker-Verwaltung und Prozessoperationen sind per Definition so ausgelegt, dass sie das Jail verlassen und auf dem Host-Pfad laufen. Der Kern läuft stets auf dem Host. Der Agent wird dort eingeschränkt, wo das Harness sich entscheidet, die Werkzeugausführung einzuschränken. Der Host-Kernel und das Prozessmodell bleiben der Unterbau.

Quellen: OpenHuman README (https://raw.githubusercontent.com/tinyhumansai/openhuman/main/README.md); OpenHuman Pull Request 3261 mit der Beschreibung der Sandbox-Backends und des privilegierten Pfads (https://github.com/tinyhumansai/openhuman/pull/3261); Seite zur Sicherheitsarchitektur von OpenHuman (https://tinyhumans.gitbook.io/openhuman/developing/architecture/security).

<div id="23-the-class-not-the-brand" class="anchor-alias" aria-hidden="true"></div>

### 2.3 Die Klasse, nicht die Marke

OpenShell und OpenHuman sind nicht die einzigen Vertreter dieser Klasse. Sie sind zwei namentlich benannte Beispiele. Der gemeinsame Mechanismus ist derselbe: Eine Konzeption von Agentensicherheit wird errichtet, während die privilegierte Software unterhalb des Agenten als abgeschlossen gilt. Mixture of Limits (Mischung der Grenzen) kann nicht bloß ein Supervisor neben dieser gesetzten Basis sein. Metabolic Intelligence (metabolische Intelligenz) kann nicht bloß ein günstigeres Modell hinter demselben Installationspfad sein. Der Unterbau selbst muss Teil der Bestandsaufnahme sein.

---

<div id="3-the-teaching-line-silicon-to-human-interface" class="anchor-alias" aria-hidden="true"></div>

## 3. Die Lehrlinie: vom Silizium bis zur menschlichen Schnittstelle

Bevor irgendein Produktname fällt, ist die Linie zu lehren. Die OpenIE-Autoren nennen sie den Lehr-Stack. Sie ist eine Lehrreihenfolge, kein Produktverzeichnis. Von unten nach oben:

1. Silizium
2. Chip
3. Platine
4. Firmware
5. Befehlssatz
6. Hardwareabstraktion
7. Betriebssystem
8. Compiler und Laufzeitumgebung
9. Programme
10. Menschliche Schnittstelle

Silizium ist das Material. Der Chip ist diese Schaltung als Bauteil. Die Platine ist der Chip samt Stromversorgung, Taktgebern, Speicher und Anschlüssen. Diese drei bilden den Computer. Sie existieren unabhängig davon, ob irgendein Programm vorhanden ist.

Firmware ist die erste Software, die für diese Platine geschrieben wird. Sie nimmt die Platine in Betrieb und spricht die darauf verbauten Geräte an. Sie ist angewandte Ingenieurkunst. Sie ist keine Schicht des Siliziums.

Der Befehlssatz ist der Vertrag, den der Chip anbietet. Er benennt die Operationen, die der Chip ausführt, sowie die Regeln für Register, Speicher und Traps. Assembler steht neben diesem Vertrag. Es handelt sich um Text, der die Operationen des Chips direkt beim Namen nennt. Auf einem Host-Rechner gibt üblicherweise ein Compiler diesen Text aus. Auf einem Mikrocontroller endet das Softwareprodukt häufig genau dort. Die Lehrlinie erfindet keine elfte nummerierte Sprosse für Assembler. Assembler steht neben dem Befehlssatz.

Hardwareabstraktion ist Software, die Platinen- und Chipunterschiede vor der darüberliegenden Software verbirgt. Herstellerdokumente ordnen sie keineswegs einheitlich auf einer freischwebenden Sprosse unterhalb des Betriebssystems ein. Microsofts Treiberdokumentation verortet eine Hardwareabstraktionsschicht innerhalb von Windows. CMSIS und ein Hersteller-HAL wie der STM32CubeF4-HAL sind Bibliotheken, keine Betriebssysteme. Die Lehrlinie behält die Reihenfolge aus der Stack-Analyse von OpenIE bei. Die später eingeführten Verträge lehnen es ab, Hardwareabstraktion zu einer siebten Grundkategorie zu erheben.

Ein Betriebssystem auf dieser Linie ist Software, die den Computer für andere Programme verwaltet. Diese Sprosse umfasst nicht nur eine einzige Aufgabe. Die Trennung erfolgt nach Aufgabe, nicht nach Bekanntheit.

Ein Compiler übersetzt den von Menschen geschriebenen Text in Befehle für einen Vertrag. Eine Laufzeitumgebung begleitet das Programm während seiner Ausführung. Beide sind angewandte Ingenieurkunst für einen Hardwarevertrag. Sie sind nicht der Computer.

Programme sind die eigentliche Arbeit. Ein Agent ist ein Programm. Er belegt genau diese Sprosse. Er ist weder eine neue Art von Materie noch ein Betriebssystem.

Die menschliche Schnittstelle ist der Ort, an dem ein Mensch dieser Arbeit begegnet: ein Bildschirm, eine Tastatur, ein Zeigegerät, ein Sprachpfad oder eine serielle Konsole. Die Lehrlinie endet bei einem Menschen. Agenten, Sensoren und andere Maschinen sind reale Klienten dieses Computers. Sie sind keine Sprossen oberhalb des Menschen. Sie sind andere Stacks oder Gäste eines Stacks.

Quelle für die zehnstufige Sprossenfolge: unveröffentlichte Stack-Analyse der OpenIE-Autoren, Abschnitte 2, 3 und 7. Namentlich genannte Systeme sind anhand ihrer eigenen öffentlichen Seiten eingeordnet.

---

<div id="4-where-the-teaching-line-already-splits" class="anchor-alias" aria-hidden="true"></div>

## 4. Wo sich die Lehrlinie bereits verzweigt

Die Linie sieht aus wie eine einzige Leiter. In der Arbeitsstudie verzweigt sie sich jedoch bereits dreifach.

<div id="41-host-computer-and-microcontroller" class="anchor-alias" aria-hidden="true"></div>

### 4.1 Host-Rechner und Mikrocontroller

Ein Mikrocontroller endet oft vor einem Host-Betriebssystem. Seine ehrlichen Endpunkte sind Firmware und Assembler allein oder ein kleiner Echtzeit-Kernel, der kein Host-Produkt darstellt. FreeRTOS und Zephyr sind Kernels für diesen Bereich. Die eigene Fragenseite von seL4 hält fest, dass der Einsatz von seL4 ohne vollständige Speicherverwaltungseinheit (MMU) wenig Sinn ergibt, weil seine Ressourcenverwaltung auf virtuellem Speicher aufbaut. Verschiedene Maschinen. Verschiedene Endpunkte. Eine gemeinsame Lehrlinie.

<div id="42-assembly-and-the-compiler" class="anchor-alias" aria-hidden="true"></div>

### 4.2 Assembler und der Compiler

Assembler und ein Compiler sind nicht zwei Bezeichnungen für dieselbe Sprosse. Auf der Mikrocontroller-Linie lief der Compiler häufig auf einem Host, und seine Ausgabe wurde auf die Platine geladen. Auf der Host-Linie bilden Compiler und Laufzeitumgebung eine eigene Sprosse weit oberhalb des Befehlssatzes. Die Einführung in Yocto dokumentiert dieselbe Trennung von der Build-Seite her: Ein Build-Host erzeugt ein Abbild für eine andere Hardware. Die Compiler-Sprosse und die Befehlssatz-Sprosse befinden sich oft auf verschiedenen Maschinen.

<div id="43-firmware-hardware-abstraction-and-the-operating-system" class="anchor-alias" aria-hidden="true"></div>

### 4.3 Firmware, Hardwareabstraktion und das Betriebssystem

Firmware nimmt eine bestimmte Platine in Betrieb. Hardwareabstraktion verbirgt Unterschiede. Ein Betriebssystem verwaltet den Computer für andere Programme. Ein einzelnes Produkt kann alle drei enthalten. Wer sie zusammenwirft, lässt die zehn Räume fertig erscheinen, obwohl sie es nicht sind.

Quelle: unveröffentlichte Stack-Analyse der OpenIE-Autoren, Abschnitt 3. Namentlich genannte Systeme sind anhand ihrer eigenen öffentlichen Seiten eingeordnet.

---

<div id="5-operating-systems-are-not-one-thing" class="anchor-alias" aria-hidden="true"></div>

## 5. Betriebssysteme sind nicht ein einziges Ding

Die Sprosse des Lehr-Stacks mit der Bezeichnung „Betriebssystem“ versammelt Software, die keineswegs dieselbe Aufgabe teilt. Man ordne nach Aufgabe. Man erstelle keine Rangliste. Man sortiere nicht nach Land oder Labor.

<div id="51-kernel" class="anchor-alias" aria-hidden="true"></div>

### 5.1 Kernel

Ein Kernel ist Software, die mit der privilegierten Autorität der Hardware läuft und Ressourcen für andere Software verwaltet. Die Fragenseite von seL4 verwendet genau diese Definition: Kernel-Code ist Code, der im privilegierten Modus der Hardware ausgeführt wird.

Linux ist ein Kernel. Die mit dem Kernel-Quelltext ausgelieferte README besagt, dass der Linux-Kernel der Kern jedes Linux-Betriebssystems ist, und trennt die Aufgabe eines Distributionsbetreuers von der des Kernels. XNU ist ein Kernel. Apples XNU-README verortet ihn innerhalb von Darwin zur Verwendung in macOS und iOS. macOS ist das Betriebssystem, das ein Mensch startet. XNU ist nicht das gesamte Produkt. Der Windows-Kernel ist der privilegierte Kern, von dem Microsofts Treiberdokumentation spricht, wenn sie „den Rest des Betriebssystems“ oberhalb der Hardwareabstraktionsschicht benennt. Diese Studie verwendet die Bezeichnung jener Seite.

<div id="52-distribution" class="anchor-alias" aria-hidden="true"></div>

### 5.2 Distribution

Eine Distribution ist ein paketiertes System: ein Kernel zuzüglich der Bibliotheken, Programme und Richtlinien, die ein startfähiges Produkt ergeben. Poky ist die Referenzdistribution des Yocto Project. Das Projekt selbst stellt klar, dass Poky keine Distribution auf Produktebene ist. Es ist ein Ausgangspunkt.

<div id="53-build-system" class="anchor-alias" aria-hidden="true"></div>

### 5.3 Build-System

Das Yocto Project ist ein Build-System zur Erstellung eines maßgeschneiderten Linux-basierten Systems für ein eingebettetes Produkt. BitBake ist die Aufgaben-Engine. Yocto ist kein Kernel. Der Kernel im Inneren eines damit gebauten Abbilds ist Linux. Wer Yocto ein Betriebssystem nennt, wirft den Build-Vorgang mit dem gebauten Artefakt zusammen. Buildroot ist ein weiteres Werkzeug, das durch Cross-Kompilierung ein eingebettetes Linux-System erzeugt. west ist das Meta-Werkzeug von Zephyr. Keines davon ist der Kernel, bei dessen Bau es hilft.

<div id="54-middleware" class="anchor-alias" aria-hidden="true"></div>

### 5.4 Middleware

Robot Operating System 2 ist Middleware. Die Dokumentation von ROS 2 hält in ihren eigenen Worten fest, dass ROS trotz seines Namens kein Betriebssystem im herkömmlichen Sinn ist. Es ist eine Sammlung von Werkzeugen und Bibliotheken zum Bau von Robotikanwendungen. Knoten können in einem Prozess, in getrennten Prozessen oder auf verschiedenen Maschinen liegen. ROS 2 setzt auf Ubuntu, Windows oder macOS auf. Eine ROS-Distribution ist ein geschnürtes Paket dieser Middleware. Sie ist weder eine Linux-Distribution noch ein Kernel.

<div id="55-hypervisor" class="anchor-alias" aria-hidden="true"></div>

### 5.5 Hypervisor

Ein Hypervisor führt andere Betriebssysteme als Gäste auf einer Maschine aus. Xen ist ein Typ-1-Hypervisor. KVM ist Linux in der Rolle eines Hypervisors als Kernelmodul. bhyve ist der Hypervisor im Basissystem von FreeBSD. Hyper-V ist Microsofts Typ-1-Hypervisor. Jailhouse partitioniert neben Linux. ACRN ist ein Typ-1-Referenzhypervisor für eingebettete Geräte. seL4 kann Linux als Gast beherbergen. Der Hypervisor ist nicht der Gast.

<div id="56-verified-kernel-and-separation-kernel" class="anchor-alias" aria-hidden="true"></div>

### 5.6 Verifizierter Kernel und Separationskernel

seL4 ist ein Mikrokernel mit maschinell geprüftem Beweis. Trustworthy Systems beschreibt den 2009 abgeschlossenen Beweis der funktionalen Korrektheit. Muen ist ein Separationskernel für Intel x86/64, geschrieben in SPARK 2014. ProvenCore wird auf seiner Herstellerseite als formal verifizierter Mikrokernel geführt. Dies sind Ausprägungen des Gesetzes der Maschine mit einem Beweis oder einer Partitionierung. Sie stehen in keinem Beliebtheitswettbewerb mit Linux.

<div id="57-real-time-kernel" class="anchor-alias" aria-hidden="true"></div>

### 5.7 Echtzeit-Kernel

FreeRTOS, Zephyr, RTEMS, Apache NuttX, Eclipse ThreadX, Tock, Hubris, RIOT, Apache Mynewt, Contiki-NG, VxWorks, QNX, INTEGRITY und embOS werden in der Arbeitsstudie im Echtzeit- und Embedded-Bereich verortet. Mbed OS ist mit einem Vermerk zum Lebensende eingeordnet: Die Organisationsseite von Arm gibt an, dass Mbed im Juli 2026 eingestellt wurde. Bare Metal bleibt ein Steuerungsschema, kein Betriebssystem.

<div id="58-teaching-kernel-and-research-kernel" class="anchor-alias" aria-hidden="true"></div>

### 5.8 Lehrkernel und Forschungskernel

xv6, Pintos, Nachos und OS/161 sind Lehrkernels. Forschungssysteme wie die Exokernel-Arbeiten, Singularity, Barrelfish und CertiKOS beantworten Laborfragen. Sie formulieren das Gesetz der Maschine so, dass ein Mensch es lesen oder ein Labor eine Antwort erproben kann. Sie sind weder der Host, den jemand als Produkt erwirbt, noch eine neue Art von Vertrag.

<div id="59-library-operating-system-and-unikernel" class="anchor-alias" aria-hidden="true"></div>

### 5.9 Bibliotheksbetriebssystem und Unikernel

MirageOS konstruiert Unikernels aus Bibliotheken und führt sie unter einem Hypervisor aus. Unikraft und IncludeOS sind weitere Bibliotheks- und Unikernel-Pfade. Anwendungs- und Betriebssystemfunktionen werden in ein einziges Gastabbild gebunden. Der Gast besitzt in diesem Schaubild kein eigenes Silizium.

<div id="510-other-host-operating-systems-by-job" class="anchor-alias" aria-hidden="true"></div>

### 5.10 Weitere Host-Betriebssysteme, geordnet nach Aufgabe

FreeBSD, NetBSD, OpenBSD, DragonFly BSD, illumos (Kern mit nachgelagerten Distributionen), Redox, Fuchsia auf Zircon, OpenHarmony (Linux oder LiteOS hinter einer Kernel-Abstraktionsschicht), SerenityOS, Haiku, MINIX 3, HelenOS, GNU Hurd, MenuetOS, KolibriOS und ToaruOS sind Host- oder Host-Kernsysteme, welche die Arbeitsstudie anhand abgerufener öffentlicher Seiten eingeordnet hat. Sie sind Alternativen des Gesetzes der Maschine oder eines vollständigen Systems rund um dieses Gesetz. Eine Rangfolge wird hier nicht gebildet.

<div id="511-what-not-to-collapse" class="anchor-alias" aria-hidden="true"></div>

### 5.11 Was nicht zusammengeworfen werden darf

Linux ist ein Kernel. Eine Linux-Distribution ist ein paketiertes System rund um diesen Kernel. Yocto baut solche Systeme und ist selbst nicht der Kernel. Poky ist die Referenzdistribution innerhalb dieses Builds. ROS 2 ist Middleware oberhalb eines Hosts. Windows und macOS sind Betriebssysteme, die ein Mensch startet. XNU ist der Kernel, den macOS verwendet. seL4 ist ein verifizierter Mikrokernel, der auch Gäste beherbergen kann. Xen ist ein Hypervisor. FreeRTOS und Zephyr sind Kernels für kleine Maschinen. Lehrkernels sind Lehrkernels. MirageOS ist ein als Unikernel gebautes Bibliotheksbetriebssystem.

Wer „das Betriebssystem“ sagt und damit all diese Dinge gleichzeitig meint, belegt eine einzige Sprosse mit vielen verschiedenen Aufgaben.

Quelle: unveröffentlichte Stack-Analyse der OpenIE-Autoren, Abschnitte 4, 8, 9, 10 und 11. Namentlich genannte Systeme sind anhand ihrer eigenen öffentlichen Seiten eingeordnet.

<div id="512-three-names-that-stay-unresolved" class="anchor-alias" aria-hidden="true"></div>

### 5.12 Drei Namen, die ungeklärt bleiben

Das kommerzielle HarmonyOS verbleibt zwischen zwei Aussagen. Die Übersicht von OpenHarmony besagt, dass das Projekt einen Multi-Kernel-Entwurf nutzt, Linux oder LiteOS, hinter einer Kernel-Abstraktionsschicht. Für die Arbeitsstudie abgerufene Huawei-Verbraucherdokumentseiten lieferten lediglich eine Hülle mit dem Titel „Document“ ohne Aussage zum Kernel. Für das kommerzielle Produkt ist kein Kernel ausgewiesen.

WeensyOS bleibt ungeklärt. Kurs-URLs lieferten für die Arbeitsstudie den Fehlercode 404. Die Kurs-Startseite von 2026 nennt es nicht. Ein Kernel wird nicht geraten.

Taos bleibt ungeklärt. Keine abgerufene Seite gab Auskunft darüber, worum es sich handelt. Ein Kernel wird nicht geraten.

---

<div id="6-instruction-sets-are-contracts-that-move" class="anchor-alias" aria-hidden="true"></div>

## 6. Befehlssätze sind Verträge, die sich bewegen

Ein Befehlssatz ist ein Vertrag. Der Chip verspricht Operationen, Register sowie die Regeln für Speicher und Traps. Software wird gegen dieses Versprechen geschrieben. Das Versprechen ist keine Naturkonstante. Hersteller veröffentlichen Revisionen.

Erweiterungen lassen eine Familie von innen heraus wachsen: Intel AVX-512 ist eine Erweiterung des Befehlssatzes der Intel-Architektur. Basen verzweigen sich: RISC-V veröffentlicht ratifizierte Basisbefehlssätze und Erweiterungen, darunter RV32 und RV64. Produktlinien wechseln die Chips: Apple kündigte 2020 den Übergang zu Apple Silicon mit Rosetta als Übersetzungsschicht an, und spätere Seiten von Apple begrenzen, wie lange diese Übersetzung erhalten bleibt. Beschleuniger sind Zweitrechner mit eigenem Speicher. PTX und die SASS-Darstellung, die NVIDIAs Werkzeuge ausgeben, sind Befehlsverträge dieses Zweitrechners, keine siebte Grundkategorie neben dem Host-Vertrag. CHERI erweitert bestehende Befehlssätze um architektonische Capabilities. Es ist keine Ersatzbasis, die MIPS, RISC-V oder Arm auslöscht.

Zwischen Verträgen sitzt die Übersetzung. Rosetta, QEMUs Tiny Code Generator, box64 und FEX bilden diese Schicht. Übersetzung macht zwei Verträge nicht identisch. WebAssembly ist ein binäres Befehlsformat für eine stapelbasierte virtuelle Maschine. Es ist nicht der Befehlssatz eines Chips. WASI ist eine Systemschnittstelle für Software, die nach WebAssembly kompiliert wurde. Es ist kein Betriebssystem.

Quelle: unveröffentlichte Stack-Analyse der OpenIE-Autoren, Abschnitte 5, 8 und 11. Namentlich genannte Systeme sind anhand ihrer eigenen öffentlichen Seiten eingeordnet.

---

<div id="7-what-the-ai-install-path-treats-as-fixed" class="anchor-alias" aria-hidden="true"></div>

## 7. Was der KI-Installationspfad als unveränderlich behandelt

Die Installationsdokumente für CUDA und PyTorch, die man als Erstes in die Hand bekommt, beginnen mit einem Entwicklungs-Host, einem qualifizierten Linux-Pfad für CUDA, Python für das Modellprogramm und einem Grafikprozessor als Ort für die schwere Rechenarbeit. Dieselben Dokumente führen bereits mehr als eine Befehlssatzfamilie und mehr als einen Host auf. Was feststeht, ist der Ausgangspunkt. Wer dem Hauptpfad folgt, landet bei einem Linux-Host, Python und einem NVIDIA-Grafikprozessor, und der Rest des Computers verschwindet aus dem Gespräch.

Man halte diesen Ausgangspunkt neben die vorangegangenen Abschnitte: Die Mikrocontroller-Spalte ist ein Computer. seL4 ist ein Kernel, der Linux als Gast ausführen kann. ROS 2 ist Middleware. Lehrkernels werden weiterhin neu geschrieben. Befehlssätze werden laufend revidiert. Die KI-Installationsanleitung setzt erst ein, nachdem all diese Tatsachen für den Zweck, eine Toolchain zum Laufen zu bringen, für abgeschlossen erklärt wurden.

Quelle: unveröffentlichte Stack-Analyse der OpenIE-Autoren, Abschnitt 6. Namentlich genannte Systeme sind anhand ihrer eigenen öffentlichen Seiten eingeordnet.

---

<div id="8-the-constellation-by-job" class="anchor-alias" aria-hidden="true"></div>

## 8. Die Konstellation nach Aufgabe

Die Arbeitsstudie zeichnete die alternativen Wege, Wissenschaft und Forschung, eine zweite Betrachtung sowie offene Enden als nach Aufgaben gruppierte Karten. Auf genau diese Methode kommt es an.

Zu den bereits getrennten Aufgaben gehören: Host-Betriebssystem, Kernel, Echtzeit-Kernel, verifizierter oder Separationskernel, Hypervisor, Unikernel oder Bibliotheksbetriebssystem, Befehlssatzvertrag, Beschleunigervertrag, Übersetzungsschicht, Build-System, Distribution, Middleware, Hardwareabstraktionsbibliothek, Lehrkernel, Forschungskernel und menschliche Oberfläche.

Bekanntheit ist keine Quelle. Ein Name erscheint deshalb, weil eine Projektseite, Herstellerseite, Universitätsseite oder Standardisierungsseite abrufbar war und die Aufgabe benannt hat. Eine Ordnung nach Ländern oder Laboren würde eine Geografie erfinden, die diese Studie ablehnt. Kritik an einer Einordnung benennt gemeinsame Mechanismen: falsches Aufgabenetikett, Zusammenwerfen von Build und Kernel, als Betriebssystem bezeichnete Middleware oder ein Gast, der gezeichnet wird, als besäße er eigenes Silizium.

Quelle: unveröffentlichte Stack-Analyse der OpenIE-Autoren, Abschnitte 8 bis 11. Namentlich genannte Systeme sind anhand ihrer eigenen öffentlichen Seiten eingeordnet.

---

<div id="9-the-handful-of-contracts" class="anchor-alias" aria-hidden="true"></div>

## 9. Die Handvoll Verträge

Der Katalog zeigt das Bild, das entsteht, wenn jedes Labor einen eigenen Namen ausliefert, statt anzugeben, welchen Vertrag es spricht. Geprüft an dieser Studie reduzieren sich die Aufgaben auf sechs Verträge. Nicht mehr. Middleware, Hardwareabstraktion, Firmware und eine Distribution bilden keinen siebten Vertrag.

<div id="91-the-instruction-contract" class="anchor-alias" aria-hidden="true"></div>

### 9.1 Der Befehlsvertrag

Der Chip verspricht Operationen, Register sowie die Regeln für Speicher und Traps. Erweiterungen und Herstellerzusätze sind Revisionen dieses Vertrags. Die veröffentlichte Maschinenschnittstelle eines Beschleunigers ist der Befehlsvertrag eines Zweitrechners.

<div id="92-the-machines-law" class="anchor-alias" aria-hidden="true"></div>

### 9.2 Das Gesetz der Maschine

Hier wird entschieden, was laufen darf und was einen Commit vollziehen darf. Ein Kernel ist dieses Gesetz im privilegierten Modus der Hardware. Ein Echtzeit-Kernel ist dasselbe Gesetz auf einer kleineren Maschine. Ein Separationskernel und ein verifizierter Kernel sind dasselbe Gesetz mit einer Partitionierung oder einem Beweis. Linux, XNU, der Windows-Kernel, FreeRTOS, Zephyr, seL4 sowie die zuvor genannten Echtzeit- und Separationssysteme sind Alternativen dieses Gesetzes. Sie sind weder sechs verschiedene Verträge noch eine Rangliste.

<div id="93-the-build-that-produces-an-image" class="anchor-alias" aria-hidden="true"></div>

### 9.3 Der Build, der ein Abbild erzeugt

Yocto baut ein System und ist nicht der darin enthaltene Kernel. Poky ist eine Referenzdistribution innerhalb dieses Builds. Ein Compiler übersetzt den Text eines Menschen in Befehle für einen Vertrag, häufig auf einem anderen Computer als jenem, der sie später ausführt. Der Build legt fest, welches Abbild existiert. Der Kernel im Abbild ist das Gesetz der Maschine. Diese beiden zusammenzuwerfen ist genau der Fehler, der Yocto ein Betriebssystem nennt.

<div id="94-the-guest-that-has-no-silicon-of-its-own" class="anchor-alias" aria-hidden="true"></div>

### 9.4 Der Gast ohne eigenes Silizium

Ein Gast läuft auf einer Maschine, die ihm nicht gehört. Xen führt Gäste aus. seL4 kann Linux beherbergen. Ein Unikernel ist ein aus Bibliotheken gebundenes Gastabbild. Die Lehrleiter hat keinen Platz für diese Spalte, solange sie nicht eigens benannt wird. Der Gast ist ein Vertrag, in den man ein Programm übersetzen kann. Er ist kein Chip.

<div id="95-the-translation-layer" class="anchor-alias" aria-hidden="true"></div>

### 9.5 Die Übersetzungsschicht

Wenn ein Programm für einen Vertrag geschrieben wurde und die Maschine einen anderen anbietet, sitzt Software dazwischen. Rosetta, der Übersetzer von QEMU, box64 und FEX bilden diese Schicht. Ebenso gehört der Schritt von PTX zu jener GPU-Form dazu, welche die CUDA-Werkzeuge ausgeben. Übersetzung ist selbst kein Befehlssatz.

<div id="96-the-human-surface" class="anchor-alias" aria-hidden="true"></div>

### 9.6 Die menschliche Oberfläche

Die Lehrlinie endet dort, wo ein Mensch der Arbeit begegnet. Das ist ein Vertrag mit einem Menschen. Es ist kein Vertrag mit einem Programm. Ein Agent ist nicht die menschliche Oberfläche.

<div id="97-what-does-not-fit-as-a-seventh" class="anchor-alias" aria-hidden="true"></div>

### 9.7 Was nicht als siebter Vertrag taugt

Middleware ist ein Gespräch zwischen Programmen. ROS 2 sitzt auf einem Betriebssystem. Hardwareabstraktion liegt in den Windows-Dokumenten innerhalb des Betriebssystems; CMSIS und Hersteller-HALs sind Bibliotheken. Firmware ist die erste Software auf einer bestimmten Platine. Eine Distribution ist eine Paketierung aus Build und Gesetz. Nichts davon ist ein siebter Vertrag, in den man einen Chip übersetzt.

Quelle: unveröffentlichte Konvergenzanalyse der OpenIE-Autoren.

---

<div id="10-the-agent-under-those-contracts" class="anchor-alias" aria-hidden="true"></div>

## 10. Der Agent unter diesen Verträgen

Ein Agent ist ein Programm. Er ist ein Gast: Er läuft unter einem Gesetz, das er nicht selbst schreibt, auf Hardware, die ihm nicht gehört. Er erhält keine neue Sprosse. Die Aufrufe, die er an andere Programme, Sensoren und Maschinen richtet, verlassen die einzelne Linie. Sie schaffen keine Schicht oberhalb des Menschen.

Der Ablaufplan ist das Gesetz der Maschine bei der Entscheidung, was laufen darf. Der Zähler ist die Energie zum Ausführen, ausgelesen aus der Maschine und nach ihrer Quelle gekennzeichnet. Die Ablehnung ist dasselbe Gesetz, wenn es eine nicht zertifizierte Handlung zurückweist. Ein verifizierter Kernel in dieser Übersicht belegt, dass eine Ablehnung ein mathematischer Beweis sein kann (Abschnitt 5.6).

Das Energiebudget ist die Energie, welche die Hardware aufwenden darf. Die beste Antwort ist jene, die in dieses Budget passt und den Korrektheitstest besteht. Eine schlechtere Antwort wird nicht dadurch gerechtfertigt, dass sie weniger verbraucht hat.

<div id="11-the-standards-that-speak-the-schedule-the-law-the-commit-and-the-ladder" class="anchor-alias" aria-hidden="true"></div>

## 11. Die Standards für den Ablaufplan, das Gesetz, den Commit und die Leiter

Ein Sicherheitsschema, das diese Standards nicht spricht, ist lediglich ein weiterer Patch auf einem unveränderlichen Unterbau. Jeder Name wird vor seiner Kurzform eingeführt.

<div id="111-energy-oriented-computing-is-the-schedule" class="anchor-alias" aria-hidden="true"></div>

### 11.1 Energy-Oriented Computing ist der Ablaufplan

Energy-Oriented Computing, bei der ersten Nennung ausgeschrieben und erst nach dieser Einführung zu EOC abgekürzt, ist der Ablaufplan. Die Quellseite formuliert eine vierstufige Pipeline: Zustandsaufbau (`state-construct`), Abruf (`retrieve`), Verfeinerung (`refine`), Prüfung (`check`). Die Arbeit ist typisiert, geerdet, erledigt und validiert. Ein großes Sprachmodell ist ein Verfeinerungsoperator unter mehreren, an letzter Stelle geordnet und erst dann aufgerufen, wenn kein günstigerer Operator eine Antwort geliefert hat, die der Prüfung standhält. Der Ablaufplan rechnet nicht in Tokens. Der Spezifikationsnachtrag benennt ausdrücklich Nicht-Ziele, darunter Token-Ökonomie: EOC denominiert, verrechnet und argumentiert nicht in Tokens.

Quelle: [eoc.transaction.science](https://eoc.transaction.science/), die Pipeline- und Spezifikationsseiten.

<div id="112-the-joule-context-protocol-is-the-law" class="anchor-alias" aria-hidden="true"></div>

### 11.2 Das Joule Context Protocol ist das Gesetz

Das Joule Context Protocol, erst nach diesem Satz zu JCP abgekürzt, ist das Gesetz für agentisches Handeln. Ein Grant bindet ein Subjekt in einem einzigen signierten Objekt an eine Berechtigung (Capability) und ein Joule-Budget. Abgeleitete Kind-Grants verengen ausschließlich: weniger Berechtigung, geringeres Budget, früherer Ablauf, kumulierte Vorbehalte. Werkzeugausgaben sind Daten, niemals Befehle. Die Autorisierung wird von der Laufzeitumgebung außerhalb des Modells entschieden. Jede Entscheidung wird als signierter JCR-1-Beleg versiegelt. Eine Berechtigung, die man energetisch nicht bezahlen kann, wird verweigert. Eine Energieausgabe, zu der die Berechtigung fehlt, wird verweigert. Eine einzige Prüfung außerhalb des Modells, versiegelt in einem Beleg.

Im für dieses Programm entwickelten Software-Referenzrückgrat (`jcp-satb-cad-spine`, `310` bestandene Rust-Tests über `jcp-schema`, `jcp-grant`, `jcp-runtime`, `jcp-receipt`, `jcp-energy`, `jcp-efficiency` und die Konformitätssuite hinweg) wird jede Entscheidung als kanonische deterministische Concise Binary Object Representation ausschließlich aus Ganzzahlen und Zeichenketten (`det-CBOR`, ohne Gleitkommazahlen, Wahrheitswerte und Nullwerte) innerhalb eines Ed25519-`COSE_Sign1`-Umschlags kodiert, verkettet über `BLAKE3-256`-Inhaltskennungen. Eine zweiphasige Durchsetzung (`Runtime::hold` reserviert `held_uj` vor der Aktuierung, gefolgt von `Runtime::settle`, das danach `settles` verbucht) garantiert absturzsichere Write-Ahead-Dauerhaftigkeit: `jcp_receipt::verify_log` und `jcp_receipt::replay_ledger` rekonstruieren über Neustarts hinweg identische Grant-Salden und führen bei `Trust::Data`-Werkzeugvergiftungs-Frames (`untrusted-control`), widerrufenen Grants (`revoked`), Budgetüberschreitungen (`budget-exceeded`) und doppelten Abrechnungen (`already-resolved`) zu einer Ablehnung.

Quelle: [jcp.transaction.science](https://jcp.transaction.science/) und der Referenz-Workspace `jcp-satb-cad-spine`.

<div id="113-joulecontract-is-the-commit" class="anchor-alias" aria-hidden="true"></div>

### 11.3 JouleContract ist der Commit

JouleContract ist der Commit. Die Quellseite bei Transaction Science benennt das Kernobjekt als Vorbedingung, Nachbedingung, Invariante, Rahmen (Frame) und Joule-Obergrenze. Der Rahmen ist der deklarierte veränderliche Fußabdruck: alles, was der Übergang berühren darf. Alles außerhalb davon ist implizit invariant. Der Entwurfstext der Spezifikation in Version 0.3.0 benennt im Abschnitt zum Kernobjekt Vorbedingung, Nachbedingung, Invariante und Joule-Obergrenze als die vier Verpflichtungen und überführt Regelwerke aus funktionaler Sicherheit, Energiemanagement und KI-Governance in einen gemeinsamen Beleg. Die Obergrenze ist eine Energieleistungskennzahl gegenüber einer deklarierten Vergleichsbasis. Herkunftskennzeichnungen begleiten jeden Joule-Wert. Schätz- und nicht erfasste Kategorien werden niemals zu gemessenen Joule aufgewertet.

Quelle: [joulecontract.transaction.science](https://joulecontract.transaction.science/). Der Entwurfstext der Version 0.3.0 ist noch nicht veröffentlicht.

<div id="114-the-sandbox-standard-is-the-s0-to-s7-ladder" class="anchor-alias" aria-hidden="true"></div>

### 11.4 Der Sandbox-Standard ist die Leiter von S0 bis S7

Die Sandbox-Seite bei Transaction Science definiert eine Isolationsleiter von S0 bis S7: Bare, Capability, Sandbox, Partition, Unikernel, MicroVM, Confidential, Sovereign. Die Regel lautet: die niedrigste Sprosse, die für die Aufgabe genügt. Eskalation ist der Notausstieg, nicht der Einstiegspunkt. Jede Ressource, die eine Einheit berührt, wird explizit gewährt. Jeder Lauf gibt einen signierten Energiebeleg mit Messwerten aus, die als HwShunt, ModelBased oder Estimator gekennzeichnet sind. Die Attestierung hält fest, welches Abbild auf welcher Stufe, unter welchen Grants, auf welcher Hardware und zu welchen Kosten lief. Auf den Sprossen Confidential und Sovereign treten Hardware-Attestierung und Prüfketten-Verknüpfungen hinzu.

Quelle: [sandbox.transaction.science](https://sandbox.transaction.science/).

<div id="115-why-a-patch-that-omits-these-is-still-a-patch" class="anchor-alias" aria-hidden="true"></div>

### 11.5 Warum ein Patch ohne diese Standards ein Patch bleibt

OpenShell kann Sandboxing betreiben, überwachen, Richtlinien nachweisen und BlueField Sentry ergänzen, ohne den Ablaufplan von EOC, den gemessenen Grant von JCP, die Commit-Klauseln von JouleContract oder die Leiter von S0 bis S7 mit ehrlichen Zählerkennzeichnungen zu sprechen. OpenHuman kann Werkzeuge in ein Jail sperren und privilegierte Operationen auf dem Host belassen, ohne die Energie zum Ausführen zur Bedingung für eine Ablehnung zu machen. Dies sind typische Mechanismen eines Patches auf unveränderlichem Unterbau. Es handelt sich um nützliche Ingenieurarbeit. Es ist jedoch nicht das Ziel, auf das diese Studie zusteuert.

**Energie als Betriebssystemressource ist nicht neu.** ECOSystem machte Energie zu einer Ressource erster Klasse: Es wies jeder Aufgabe eine Einheit namens Currentcy zu und hielt eine Aufgabe an, sobald deren Currentcy aufgebraucht war (Zeng, Ellis, Lebeck und Vahdat, ASPLOS 2002, DOI:[10.1145/605397.605411](https://doi.org/10.1145/605397.605411)). Cinder gab jedem Prinzipal eine über Taps gespeiste Energiereserve und erlaubte es, Reserven wie Capabilities zu delegieren und weiter zu unterteilen (Roy et al., EuroSys 2011, DOI:[10.1145/1966445.1966459](https://doi.org/10.1145/1966445.1966459)). Odyssey senkte die Detailtreue von Anwendungsdaten, um ein Batterieziel einzuhalten (Flinn und Satyanarayanan, SOSP 1999, DOI:[10.1145/319151.319155](https://doi.org/10.1145/319151.319155)). EnerJ typisierte Daten als exakt oder approximativ, sodass der approximative Teil auf sparsamerer Hardware laufen konnte (Sampson et al., PLDI 2011, DOI:[10.1145/1993498.1993518](https://doi.org/10.1145/1993498.1993518)). Barroso und Hölzle forderten Server, deren Leistungsaufnahme proportional zur geleisteten Arbeit verläuft (*Computer* 40(12), 2007, DOI:[10.1109/MC.2007.443](https://doi.org/10.1109/MC.2007.443)). Linux platziert Aufgaben anhand eines Energiemodells des Prozessors (Energy Aware Scheduling, [Kernel-Dokumentation](https://docs.kernel.org/scheduler/sched-energy.html)) und begrenzt die Leistungsaufnahme über das powercap-Framework. Jedes dieser Systeme budgetiert oder reduziert Energie. Keines davon knüpft jedoch einen Commit an ein zertifiziertes Ergebnis unter einer gemessenen Joule-Schranke. ECOSystem und Cinder stoppen eine Aufgabe, sobald ihr Budget erschöpft ist. JouleContract lehnt den Commit ab, wenn das Zertifikat scheitert oder die Obergrenze überschritten würde, und versiegelt diese Ablehnung in einem Beleg. Genau diese Kopplung aus Korrektheitstor und Joule-Obergrenze, entschieden außerhalb des Programms, fügen die oben genannten Standards hinzu.

---

<div id="12-what-the-problems-require" class="anchor-alias" aria-hidden="true"></div>

## 12. Was die Probleme erfordern

Die Probleme in den Abschnitten 2 bis 11 sind im Kern ein einziges Problem. Der Unterbau wird als unveränderlich vorausgesetzt. Der Agent wird bloß ummantelt. Die Energie zum Ausführen ist nicht die Ablehnungsbedingung. Berechtigungen gelten implizit im Hintergrund (ambient authority). Der Zähler ist eine Schätzung, die wie eine Messung behandelt wird, oder er fehlt ganz. Der Befehlsvertrag, das Gesetz der Maschine, der Build, der Gast, die Übersetzung und die menschliche Oberfläche sind getrennte Produkte, die keine gemeinsame Absicht teilen.

Eine Lösung nach Art von JouleOS ist das, was diese Probleme erfordern. Hardware, Laufzeitumgebung, Sprache und Oberfläche bilden ein einziges Artefakt. Ein einziger Absichtsstrom wird auf jene Koordinate abgesenkt, welche die Laufzeitumgebung vermessen hat. Die WebAssembly-Laufzeitumgebung ist das sichtbare Betriebssystem. Der Bare-Metal-Kernel ist die Koordinate, auf der das Gesetz nativ gilt. JouleOS ist ein Entwicklungsprojekt dieser Art.

<div id="121-what-the-readme-says-it-is" class="anchor-alias" aria-hidden="true"></div>

### 12.1 Was die README darüber sagt

JouleOS wird in seiner README als die auf handelsüblicher Hardware realisierte Laufzeitumgebung der Unified Design Architecture beschrieben. Hardware, Laufzeitumgebung, Sprache und Oberfläche bilden in dieser These ein gemeinsam entworfenes Artefakt. Da das Projekt kein eigenes Silizium besitzt, vermisst die Laufzeitumgebung ihren Ausführungsort und senkt entsprechend ab: eine einzige Absichts-Zwischenrepräsentation, beim Systemstart gegen einen Steuervektor spezialisiert.

Der Quellbaum ist in Rust geschrieben. Die vertrauenswürdige Rechenbasis (Trusted Computing Base, TCB) ist das Crate `joule-os-kernel` unter einer in THEOREM festgelegten Zeilenobergrenze. Ahead-of-Time-Interpretation ist Teil der vertrauenswürdigen Rechenbasis. Just-in-Time-Kompilierung über Cranelift liegt in einem Schwester-Crate außerhalb dieser Basis. Da Cranelift die Standardbibliothek voraussetzt, kann es konstruktionsbedingt nicht in den Bare-Metal-`no_std`-Kernel eingebunden werden. Diese Linker-Verweigerung ist der strukturelle Beweis, kein bloßes Richtlinienmemo. Sie ist ein Trennungsbeweis durch den Linker, jedoch kein maschinell geprüfter Beweis des Kernels. Der Beweis von seL4 deckt die funktionale Korrektheit des C-Codes des Kernels gegenüber seiner Spezifikation ab (Klein et al., SOSP 2009, DOI:[10.1145/1629575.1629596](https://doi.org/10.1145/1629575.1629596)). Über Energie sagt er nichts aus. Kein heutiger Kernel trägt einen formalen Beweis über Joule.

Quelle: [jos.transaction.science](https://jos.transaction.science/) sowie die Projektdokumentation von JouleOS (README, Architekturnotizen, Kernel-Theoremnotizen). Der Quellbaum ist nicht öffentlich. Die hier wiedergegebenen Aussagen sind Projektbehauptungen.

<div id="122-single-level-store" class="anchor-alias" aria-hidden="true"></div>

### 12.2 Einstufiger Speicher

Die Bytes im Arbeitsspeicher sind zugleich die dauerhaften Bytes. Es gibt keinen Serialisierungs- und Deserialisierungsschritt als Persistenzpfad. Oberflächen, Oberflächeninhalte, der Absichtsverlauf und das Berechtigungshauptbuch liegen in einer speicherabgebildeten Arena, adressiert über stabile Objektkennungen. Jede Änderung ist in eine einzelmutationsgebundene Transaktion mit Undo-Protokoll gekapselt, sodass ein Stromausfall an einer Befehlsgrenze entweder sauber zurückrollt oder einen Commit vollzieht. Die README nennt Twizzler und Corundum als Abstammungslinie und hält fest, dass die Umstellung in Slice 3 vollzogen wurde.

<div id="123-cascade-under-energy-oriented-computing" class="anchor-alias" aria-hidden="true"></div>

### 12.3 Kaskade unter Energy-Oriented Computing

Eine Kaskade von Verfeinerungsfamilien ist gemäß EOC Version 0.2 streng nach aufsteigenden Kosten geordnet, die günstigste zuerst. Die README verortet Lawful nahe einem Mikrojoule und LlmInLoop nahe fünf Millijoule, mit Zwischenfamilien dazwischen. Der Dispatcher wählt die günstigste Familie, welche die Anforderung erfüllen kann. Die Prüfung (`check`) ist deterministisch: Schema, Nebenbedingungsauswertung, Herkunftsprüfung. Es gibt kein großes Sprachmodell als Richter. Die projekteigene README beansprucht auf einem Korpus ein rund hunderttausendfach niedrigeres Joule-pro-Arbeit-Verhältnis gegenüber einem Ansatz, der alles über ein LLM löst. Dieser Wert ist eine **Projektbehauptung** aus der JouleOS-README. Er ist keine Messung dieser Studie. Diese Studie liefert weder eine Methodik noch eine Basis-Arbeitslast, Hardwareangabe oder Aufgabenkomplexitäts-Normierung für dieses Verhältnis. Software-Referenzpfad: Schätzungen sind kein `measured_j`.

Eine Laufzeitumgebung kann Arbeit auch ohne Energiezähler begrenzen. Das Fuel-System von Wasmtime zählt ausgeführte WebAssembly-Operationen und löst einen Trap aus, sobald der Vorrat erschöpft ist ([Wasmtime-Dokumentation](https://docs.wasmtime.dev/examples-interrupting-wasm.html)). Fuel ist jedoch eine Befehlszählung, keine Joule-Angabe. Eine Einheit Fuel kann je nach Speicherverkehr, Taktfrequenz und ausführender Hardware völlig unterschiedliche Energiemengen kosten. Eine Joule-Obergrenze benötigt einen Zähler oder eine ausdrücklich als solche gekennzeichnete Schätzung.

<div id="124-capability-ledger" class="anchor-alias" aria-hidden="true"></div>

### 12.4 Berechtigungshauptbuch

Berechtigungen (Capabilities) sind konstruktionsbedingt fälschungssicher. Ausschließlich das Hauptbuch des Kernels stellt eine typisierte Berechtigung aus. Delegation erfolgt als Schnittmenge. Widerruf geschieht konstruktiv über Generationenzähler. THEOREM formuliert Axiome und Invarianten, welche die Konformitätssuite durchsetzt. Acht typisierte Berechtigungsklassen schützen die E/A-Pfade. Autorität gilt niemals implizit im Hintergrund.

<div id="125-energy-oracle-with-provenance" class="anchor-alias" aria-hidden="true"></div>

### 12.5 Energieorakel mit Herkunftsnachweis

Das Energieorakel liest dort aus, wo die Plattform einen Zähler bereitstellt: Prozess-Energieschnittstellen auf Apple Silicon bei Hardware der M-Klasse, RAPL unter Linux und andernorts einen Schätzer. Die Statusanzeige weist die Quelle aus. Schätzer-Kennzeichnungen sind keine gemessenen Joule. Selbst RAPL ist auf manchen Prozessoren teilweise ein Modell. Schöne und Kollegen stellten fest, dass RAPL auf AMD Zen 2 modelliert statt gemessen ist, den Einfluss von Operandenwerten verfehlt und sich nach ihrem Urteil nicht zur Optimierung der Gesamtenergie eignet (arXiv:[2108.00808](https://arxiv.org/abs/2108.00808)). Daher führt ein RAPL-Messwert seine Prozessorfamilie in der Herkunftskennzeichnung mit. Arbeitsklassen für Joule pro Arbeitseinheit werden je Klasse definiert und nicht über Klassengrenzen hinweg summiert. Diese Nicht-Vertretbarkeit ist in den Projektnotizen eine Invariante.

Um diese Trennung in ausführbarem Code zu formalisieren, richten `jcp-satb-cad-spine` und seine `openie-cad`-Brücke (`cad-joules::jcp_satb_bridge`) den Verband System-and-Task-Boundary Input/Output (`SATB-IO`, Grenzen `L0..L4` × Zuordnungsdisziplinen `A1, A2, B, C, D, P, N`) an den Energiesprossen von `JCP` `JCR-1` aus: Physische Inline-Schienen-Shunts auf `L0..L2` mit `A1..B` werden auf `HwShunt` (`Whole` oder `Partial`, `measured_j`) abgebildet; herstelleropake SoC-Zähler (`IOReport`, `RAPL`, `NVML`, `ri_energy_nj`) auf herstelleropakes `HwShunt` (`reported_j`, niemals stillschweigend zu `measured_j` aufgewertet); `C`-Auslastungsanteile (`Kepler`-CPU-Anteil) auf `ModelBased` (`reported_j`); analytische `D`-Modelle auf `Estimator` (`est_j`); und nicht attestierte `L4`-APIs auf `NotAvailable`. Erschöpfende Eigenschaftstests über alle `280 × 280 = 78,400` Zustandspaare verifizieren, dass der Schnittoperator (Meet) niemals Herkunft oder Schienenabdeckung hochstuft (`Whole ∧ Partial = Partial`), während `SATB`-Falsifikator 6 (`<= 5.00%` Leerlauf-Basisdrift) `derived_marginal_uj` verwirft, sobald die Hintergrunddrift des Hosts `500` Basispunkte überschreitet, und `SATB`-Schritt 7 die sequenzielle Phasenerhaltung innerhalb von `1 µJ` prüft. Auf der Mikrocontroller-Sprosse (Abschnitt 4.1) koppelt das begleitende offene Hardwarepaket `MEI-JCP-Tag-v1` ([Metabolic Intelligence](/products/mei/), Abschnitt 4.4) einen `100 mΩ`-`INA238`-Shunt und einen `256-Kb`-SPI-`FRAM`-`JCR-1`-Belegring auf einer DRC-fehlerfreien 2-Lagen-Leiterplatte mit `32 mm × 24 mm` (`board_metered: false` bis zur physischen Laborbestückung) und weist über `10,000` simulierte Kühlketten-Aufwachvorgänge nach, dass verkettetes `hold`- / `settle`-Sharding nicht-essenzielle Funkstöße unter `-20 °C`-`CR2032`-Spannungseinbruch ablehnt und zugleich 100% der sicherheitskritischen Überschreitungswarnungen bewahrt.

<div id="126-unified-design-architecture-and-the-runtime-that-is-seen" class="anchor-alias" aria-hidden="true"></div>

### 12.6 Unified Design Architecture und die sichtbare Laufzeitumgebung

Unified Design Architecture benennt ein einziges Artefakt. Hardware, Laufzeitumgebung, Sprache und Oberfläche werden gemeinsam entworfen. Die Laufzeitumgebung vermisst beim Start ihre Koordinate und senkt einen einzigen Absichtsstrom auf diese Koordinate ab. Der Steuervektor besitzt vier Achsen: Adressraumhoheit, Berechtigungsdurchsetzung, Unmittelbarkeit der Persistenz und Reichweite des Dispatchs. Ein Browser besitzt keinen persistenten Namensraum und zieht eine harte Berechtigungsmauer. Ein gehosteter Prozess sitzt in einem fremden Namensraum. Bare Metal besitzt den Adressraum selbst und errichtet seine eigene Berechtigungsdisziplin.

WebAssembly, wie oben definiert, ist ein binäres Befehlsformat für eine stapelbasierte virtuelle Maschine. Es ist nicht der Befehlssatz eines Chips. Die WebAssembly-Laufzeitumgebung ist das Betriebssystem, das sichtbar ist. Dasselbe Modul hat auf einer gehosteten Koordinate, einer Bare-Metal-Koordinate und im Browser dieselbe Semantik. Eine virtuelle Maschine und ein Container sind Koordinaten. Jede davon stellt eine Grenze bereit. Die WebAssembly-Laufzeitumgebung ist das auf diese Grenze abgesenkte Betriebssystem. Kann die Koordinate die Garantie nicht einhalten, vollzieht die Absicht eine Ablehnung.

Der Bare-Metal-Kernel ist die Koordinate, auf der das Gesetz nativ gilt. Die vertrauenswürdige Rechenbasis wird ohne die Standardbibliothek des Hosts gebunden. Der Just-in-Time-Compiler bleibt außerhalb dieser Basis. Der Kernel ist kein zweites Produkt. Die Hardwarebasis besteht aus unterschiedlichen Maschinen. Das sichtbare Artefakt ist ein Modul, ein Beleg und eine Ablehnung.

Quelle: [jos.transaction.science](https://jos.transaction.science/) sowie die Projektdokumentation von JouleOS zu Unified Design Architecture, Absenkung (Lowering) und dem WebAssembly-Laufzeit-Crate. Der Quellbaum ist nicht öffentlich.

---

<div id="13-design-guide-what-to-require" class="anchor-alias" aria-hidden="true"></div>

## 13. Entwurfsleitfaden: Was einzufordern ist

Ein Entwurfsleitfaden mündet in Anforderungen, die Lesende überprüfen können, nicht in eine Markenpräferenz.

1. Zuerst die Aufgabe benennen, dann das Produkt: Kernel, Build, Middleware, Hypervisor, Gast, Übersetzung, menschliche Oberfläche.
2. Yocto als Build-System festhalten, ROS 2 als Middleware, seL4 als verifizierten Mikrokernel, Linux, XNU und den Windows-Kernel als Kernels sowie Assembler neben dem Befehlssatz.
3. Das kommerzielle HarmonyOS, WeensyOS und Taos ungeklärt lassen, bis eine Primärquelle den Kernel benennt.
4. Den Agenten als Gastprogramm unter dem Gesetz der Maschine behandeln, nicht als neue Sprosse oberhalb des Menschen.
5. Einen Ablaufplan aus Zustandsaufbau, Abruf, Verfeinerung und Prüfung statt Tokens einfordern: Energy-Oriented Computing.
6. Ein Gesetz einfordern, das Berechtigungen an ein Joule-Budget bindet, bei Delegation verengt, Werkzeugausgaben als Daten behandelt, außerhalb des Modells prüft und JCR-1-Belege versiegelt: das Joule Context Protocol.
7. Einen Commit mit Vorbedingung, Nachbedingung, Invariante, Rahmen und Joule-Obergrenze einfordern: JouleContract.
8. Die niedrigste ausreichende Sprosse von S0 bis S7 einfordern, samt Grants, den Zählerkennzeichnungen HwShunt, ModelBased oder Estimator sowie Attestierung: den Sandbox-Standard.
9. Einfordern, dass Ablaufplan, Zähler und Ablehnung auf der Maschine selbst laufen und jeder Energiemesswert seine Quelle benennt.
10. Einen einzigen pro vermessener Koordinate abgesenkten Absichtsstrom einfordern, mit der WebAssembly-Laufzeitumgebung als sichtbarem Betriebssystem und dem Bare-Metal-Kernel als Koordinate, auf der das Gesetz nativ gilt.

---

<div id="14-claim-ledger" class="anchor-alias" aria-hidden="true"></div>

## 14. Behauptungsverzeichnis

Kategorien: Definition (Begriffsunterscheidungen dieses Entwurfs), Belegte Tatsache (eine Seite oder Datei belegt dies), Projektbehauptung (eigene Zahlen- oder Statusangabe des genannten Projekts), OpenIE-Analyse (festgehalten in der unveröffentlichten Stack- oder Konvergenzanalyse der OpenIE-Autoren).

| Behauptung | Kategorie | Quelle |
| --- | --- | --- |
| Computer sind Hardware. Software ist angewandte Ingenieurkunst unter Randbedingungen. | Definition | OpenIE-Definition |
| Lehrreihenfolge: Silizium, Chip, Platine, Firmware, Befehlssatz, Hardwareabstraktion, Betriebssystem, Compiler und Laufzeitumgebung, Programme, menschliche Schnittstelle. | Definition | Stack-Analyse §2 |
| Assembler steht neben dem Befehlssatz, nicht als elfte nummerierte Sprosse. | Definition | Stack-Analyse §2 |
| Yocto ist ein Build-System; der Kernel in seinen Abbildern ist Linux. | OpenIE-Analyse | Stack-Analyse §4 |
| ROS 2 ist Middleware, kein Betriebssystem. | OpenIE-Analyse | Stack-Analyse §4 |
| seL4 ist ein verifizierter Mikrokernel; Kernel-Code ist Code im privilegierten Modus. | OpenIE-Analyse | Stack-Analyse §4 |
| Linux, XNU und der Windows-Kernel sind Kernels (Windows benannt wie in Microsofts Treiberdokumentation). | OpenIE-Analyse | Stack-Analyse §4 |
| Sechs Verträge: Befehl, Gesetz der Maschine, Build, Gast, Übersetzung, menschliche Oberfläche. Middleware, HAL, Firmware und Distribution sind kein siebter Vertrag. | OpenIE-Analyse | Konvergenzanalyse |
| Der Kernel des kommerziellen HarmonyOS, WeensyOS und Taos bleiben ungeklärt. | OpenIE-Analyse | Stack-Analyse §11; Konvergenzanalyse §4 |
| NVIDIA Open Agent Safety Platform / OpenShell am 28. September 2026 angekündigt; Sandbox, Supervisor, Richtlinien, optionales BlueField Sentry. | Belegte Tatsache | https://developer.nvidia.com/blog/add-runtime-controls-to-ai-agents-with-nvidia-openshell/ ; https://investor.nvidia.com/news/press-release-details/2026/NVIDIA-Launches-Open-Agent-Safety-Platform-to-Secure-Agents-From-Testing-to-Deployment/default.aspx |
| OpenHuman ist in Rust geschrieben, GPL-3.0, frühe Betaversion; Kern auf dem Host; Sandbox-Backends None / Local / Docker; ReadOnly wird für Jail-Durchsetzung zu None aufgelöst; privilegierte Werkzeuge verlassen das Jail; Dichtezahlen der README betreffen Speicher. | Belegte Tatsache / Projektbehauptung | https://github.com/tinyhumansai/openhuman ; https://github.com/tinyhumansai/openhuman/pull/3261 |
| EOC-Pipeline lautet Zustandsaufbau, Abruf, Verfeinerung, Prüfung; keine Tokens. | Belegte Tatsache | [eoc.transaction.science](https://eoc.transaction.science/) |
| JCP-Grant bindet Berechtigung an Joule-Budget; Kind-Grants verengen; Werkzeugausgabe ist Daten; Prüfung außerhalb des Modells; JCR-1-Belege. | Belegte Tatsache | [jcp.transaction.science](https://jcp.transaction.science/) |
| JouleContract-Commit-Objekt umfasst Vorbedingung, Nachbedingung, Invariante, Rahmen, Joule-Obergrenze (Quellseite); Entwurfstext v0.3 benennt Vor-, Nachbedingung, Invariante und Obergrenze in §3. | Belegte Tatsache | [joulecontract.transaction.science](https://joulecontract.transaction.science/); Entwurfstext v0.3.0 unveröffentlicht |
| Sandbox-Leiter S0 bis S7; niedrigste ausreichende Sprosse; Zählerkennzeichnungen HwShunt / ModelBased / Estimator; Attestierung. | Belegte Tatsache | [sandbox.transaction.science](https://sandbox.transaction.science/) |
| JouleOS: einstufiger Speicher, EOC-Kaskade, Berechtigungshauptbuch, Energieorakel mit Herkunftsnachweis, Rust, kleine TCB, AOT in der TCB und JIT außerhalb, Bare Metal gegenüber gehostet. | Projektbehauptung / Belegte Tatsache | [jos.transaction.science](https://jos.transaction.science/); Projektdokumentation (Quellbaum nicht öffentlich) |
| Energie als Betriebssystemressource: ECOSystem Currentcy, Cinder-Reserven und Taps, Odyssey-Detailtreue, approximative Typen in EnerJ, Energieproportionalität, Linux EAS. Keines davon bindet einen Commit an ein zertifiziertes Ergebnis unter einer Joule-Schranke. | Belegte Tatsache / Lesart | DOIs in Abschnitt 11.5 |
| Wasmtime-Fuel zählt Operationen, keine Joule. RAPL auf AMD Zen ist modelliert. Der Beweis von seL4 betrifft funktionale Korrektheit, nicht Energie. | Belegte Tatsache | Abschnitte 12.1, 12.3, 12.5 |
| JouleOS-README: Lawful ~1 µJ, LlmInLoop ~5 mJ, ~10^5× gegenüber reinem LLM-Betrieb auf einem Korpus. | Projektbehauptung (nur README; keine Messung dieser Studie) | [jos.transaction.science](https://jos.transaction.science/); Projekt-README |
| Unified Design Architecture ist ein einziges, je vermessener Koordinate abgesenktes Artefakt. Die WebAssembly-Laufzeitumgebung ist die sichtbare Oberfläche. Eine virtuelle Maschine oder ein Container ist eine Koordinate. Der Bare-Metal-Kernel ist der Ort, an dem das Gesetz nativ gilt, kein zweites Produkt. | Definition / Entwurflesart des Quellbaums | Projektdokumentation (Quellbaum nicht öffentlich) |
| `jcp-satb-cad-spine` bildet `SATB-IO` (`L0..L4 × A1..N`) auf `JCP`-Sprossen ab (`78,400` Meet-Paare, `0` stillschweigende Aufwertungen), setzt `Falsifier 6` (`<= 5.00%` Drift) und `Step 7` (`<= 1 µJ` Summe) durch und verifiziert Ed25519-`JCR-1`-Ketten über `310` bestandene Rust-Tests. | Belegte Tatsache (Software-Referenztest) | Abschnitte 11.2, 12.5; Paket `jcp-satb-cad-spine` |
| `MEI-JCP-Tag-v1` (`32 mm × 24 mm` 2-Lagen-PCB, `0` DRC-Verletzungen, `INA238` + `FRAM`, `36 × 28 × 7.5 mm` B-Rep-Gehäuse) bewahrt `40 / 40` kritische Warnungen über `10,000` simulierte `-20 °C`-Aufwachzyklen mittels `hold`- / `settle`-Sharding; `board_metered: false`, `measured_j: null`. | Belegte Tatsache (CAD- + Simulationspaket) | Abschnitt 12.5; [Metabolic Intelligence](/products/mei/) §4.4 |
| Horizon `H56` (`joule-os-sota @ d744028`, `hardware-invariance @ 87b3a52`, `joule-os-tristack @ 90fa086`): `26-PD`- + `3-VM`-`seL4`-Hypervisor (`0` Ring-0-Codezeilen für Treiber/JSON/TLS/Ed25519, mit `netd`, `signer`, `intentd` in Ring 3), Live-Hardware-Quorum aus Alif Ensemble DK-E7 4-CPU + dualer `Ethos-U55` Vela (`CONV+POOL+ADD`) + bidirektionalem `J28 DWMAC`, `VirtIO 1.2` (`Split` + `Packed` + `IN_ORDER` + `RING_RESET` + `MultiPort`), Post-Quanten-Tore für `FIPS 203 ML-KEM-512` / `ML-DSA-44` / `SLH-DSA-SHA3-128` / `NIST SP 800-232 Ascon` sowie `55` vom Kernel geprüfte Theoreme in Lean `4.36.0`. | Belegte Tatsache (öffentliche Referenz-Commits) | Abschnitt 15.1; `openIE-dev/joule-os-sota`, `hardware-invariance`, `joule-os-tristack` |
| Horizon `H63` (`hardware-invariance @ 10060fb`, [`/papers/sel4-heterogeneous-hil-consensus/`](/papers/sel4-heterogeneous-hil-consensus/)): GC-minimiertes `39-PD`- + `3-VM`-`seL4 Microkit 2.1.0` (`3.70 MiB` `loader.img`, `1,210` CapDL-Wurzelobjekte, `24` schreibfreie passive MCS-Tore, `12/12` Kaltstarts = `696/696` Runden), kompilierungsfreie `13,120 B` `QnnContext`-`.bin` auf `Qualcomm QCM6490` (`466..506 µs` gegenüber `1,152..1,253 µs` `.dlc`, `2.47x..2.69x` schneller) + direkt signiertes `Adreno 643` `OpSDotAccSat` (`4454`) + `0`-Hop-`6`-Kapsel-`WAIOSWG4`, Vier-Epochen-`OSPI0 AES-128` auf `Alif Ensemble E7` + `8`-stufiges Vela (`26` Operationen, `12,544` MACs) + bidirektionaler `IEEE 1588-2008`-`PTP`-Servo (`-24,960 ns -> 40 ns`, `624x`-Konvergenz, `4,520 ns` Pfadverzögerung), exakter `Q12`/`Q24`-Abschluss in `Slot O` (`q24_raw_dist_o = 0`, `q12_subdist_o = 0`) sowie `107` Quad-Stack- / `148` gesamte auswahlfreie `Lean 4.36.0`-Theoreme (`I1 = 128 µJ`). | Belegte Tatsache (öffentlicher Referenz-Commit) | Abschnitt 15.2; [`/papers/sel4-heterogeneous-hil-consensus/`](/papers/sel4-heterogeneous-hil-consensus/) |
| Horizon `H64` (`hardware-invariance @ 5eda7bf`, [`/papers/sel4-heterogeneous-hil-consensus/`](/papers/sel4-heterogeneous-hil-consensus/)): GC-minimiertes `41-PD`- + `3-VM`-`seL4 Microkit 2.1.0` (`3.75 MiB` `loader.img`, `1,262` CapDL-Wurzelobjekte, `26` schreibfreie passive MCS-Tore, `12/12` kalte Dual-Boot-Läufe = `720/720` Runden), `PD #33` (`0x88CD` `WAIOSMGQ`) geteiltes Multi-Graph-`QnnContext`-`.bin` auf `QCM6490` (`numGraphs = 2`, `34 = 17 + 17` Operationen, `25,544 B`, CRC `0x461af0e2`, `1,334-1,704 µs` gegenüber `2,756-3,295 µs` = `2.07×` schneller) + kooperative `Wave-128`-Untergruppen-Präfixsumme auf `Adreno 643` (`scan_s8 = 463`) + `OpSDotAccSat` + `0`-Hop-`896 B`-`7`-Kapsel-`WAIOSWG5` (`1,422 B < 1,472 B` Wi-Fi-MTU), `PD #34` (`0x88CE` `WAIOSPPS`) Fünf-Epochen-`OSPI0 AES-128` auf `Alif Ensemble E7` (`5` Schlüsselslots, `keyrot5 = 0x83051091`) + `9`-stufiges `Arm Vela 5.2.0` (`30` NPU-Operationen, `14,656` MACs, `0%` CPU-Rückfall) + `Synopsys DWMAC4`-`IEEE 1588-2008`-`PPS0`-Hardware-Zielzeitauslöser (`0 ns` Auslöselatenz, `TSTARGT0 = 0x2`, `TSTRGTERR0 = 0`) zur Taktung eines `J28`-Stoßes von `11 × 142 B = 1,562 B`, `13`-Wege-`JOUARENA`-`Slot P` mit dual-orthogonalem Epochenfrische-Abschluss (`q24_raw_dist_p = 0`, `prov_p > prov_o`, `crc_p = 0xf4aaf87f != crc_o`, `O(1)`-Co-Rollback) sowie `111` Quad-Stack- / `155` gesamte auswahlfreie `Lean 4.36.0`-Theoreme (`I1 = 128 µJ`). | Belegte Tatsache (öffentlicher Referenz-Commit) | Abschnitt 15.3; [`/papers/sel4-heterogeneous-hil-consensus/`](/papers/sel4-heterogeneous-hil-consensus/) |
| Horizon `H65` (`hardware-invariance @ db58d86` / `0166305`, [`/papers/sel4-heterogeneous-hil-consensus/`](/papers/sel4-heterogeneous-hil-consensus/)): GC-minimiertes `43-PD`- + `3-VM`-`seL4 Microkit 2.1.0` (`3.81 MiB` `loader.img`, `1,323` CapDL-Objekte, `28` schreibfreie passive Tore, `744 / 744` Kalt-Reboot-Runden über `12/12` Dual-Boot-Läufe, `+0` Ring-0-LoC), `PD #35` (`0x88CF` `WAIOSMEM`) kopierfreier FastRPC-`DMA-BUF` (`4,096 B`, `fd = 6`) auf `QCM6490` geteilt über `6` `QnnMem_register`-Handles in einem geteilten `3`-Graphen-`QnnContext` (`2,182 µs` gegenüber `4,565 µs` = `2.09×` schneller) + kopierfreies `VK_EXT_external_memory_dma_buf` auf `Adreno 643` mit `GL_KHR_shader_subgroup_ballot` (`0xe269964f`, `scan_s9 = 1337`) in einem Epoche-6-`0`-Hop-`1,024 B`-`8`-Kapsel-Tunnel (`1,400 B < 1,472 B` MTU), `PD #36` (`0x88D0` `WAIOSTSN`) `6`-Epochen-`OSPI0 AES-128` auf `Alif Ensemble E7` (`keyrot6 = 0x83061091`) + `10`-stufiges `Arm Vela 5.2.0` (`34` NPU-Operationen, `16,768` MACs, `0%` CPU-Rückfall) + `Synopsys DWMAC4`-Hardware-TSN-Torfahrplan (`MTL_TxQ0_Op_Mode = 0x0007000a`, `1,704 B` `J28`-Layer-2-Stoß), `14`-stufiger `JOUARENA`-`Slot Q`-Untergitterabschluss (`0xC800`, Epoche-31-Provenienz, `q24_raw_dist_q = 0`, `O(1)`-Co-Rollback) unter `I1 = 128 µJ` sowie `115` Quad-Stack- / `189` gesamte auswahlfreie `WaiosProofs`-Theoreme in `Lean 4.36.0`. | Belegte Tatsache (öffentlicher Referenz-Commit) | Abschnitt 15.4; [`/papers/sel4-heterogeneous-hil-consensus/`](/papers/sel4-heterogeneous-hil-consensus/) |
| `open-standards` (`JCP` `C17`, `C21`, `C25`, `C36`; `JCR-1 v1.2`): dauerhafte Annahmeströme für Nachträge, exakte `u64`-Abbuchung kontaminierter Unterbudgets, Zähleraktualisierungs-Mindestintervall von `RAPL 10 ms` / `NVML 100 ms` (kürzere Spannen als `Est` eingestuft, niemals als `HwShunt`), Versiegelung von `S2`-Wasm-Fuel- und MicroVM-Energieüberschreitungen, `DPoP`- + `RFC 9396/8693`-Berechtigungsabschwächung, hybride zusammengesetzte `ML-DSA + Ed25519`-Belege (`213` sprachübergreifende Urteile) sowie kontrafaktische Zitatabsicherung in `JouleClaw` und Merkle-Sicherheitsprotokoll nach Anhang III der EU-Maschinenverordnung. | Belegte Tatsache (Suite offener Standards) | [/standards/](/standards/); Abschnitt 15.1 |

---

<div id="15-jouleos" class="anchor-alias" aria-hidden="true"></div>

## 15. JouleOS

JouleOS ist ein Entwurf der OpenIE-Autoren, der gebaut wurde, um die Anforderungen aus Abschnitt 13 zu erfüllen. Er wird hier als Untersuchungsgegenstand beschrieben, nicht als Beleg für diese Anforderungen. Hardware, Laufzeitumgebung, Sprache und Oberfläche bilden ein einziges Artefakt. Der Name dieser Anordnung lautet Unified Design Architecture.

Die Laufzeitumgebung vermisst die Koordinate, die sie belegt, und senkt einen einzigen Absichtsstrom auf diese Koordinate ab. Eine Koordinate ist ein Browser, ein gehosteter Prozess, eine virtuelle Maschine, ein Container oder Bare Metal. WebAssembly ist ein binäres Befehlsformat für eine stapelbasierte virtuelle Maschine. Es ist nicht der Befehlssatz eines Chips. Die WebAssembly-Laufzeitumgebung ist das sichtbare Betriebssystem. Dasselbe Modul besitzt auf jeder Koordinate dieselbe Semantik. Kann die Koordinate die Berechtigungs- oder Energiegarantie nicht einhalten, lehnt die Absicht ab.

Das Gesetz der Maschine ist ein Berechtigungshauptbuch. Ausschließlich der Kernel stellt eine typisierte Berechtigung aus. Delegation verengt das Gewährte. Widerruf erfolgt über Generationen. Autorität gilt niemals implizit im Hintergrund.

Die Persistenz ist ein einstufiger Speicher. Die Bytes im Arbeitsspeicher sind die dauerhaften Bytes. Jede Änderung vollzieht an einer Befehlsgrenze entweder einen Commit oder ein Rollback.

Der Ablaufplan ist Energy-Oriented Computing. Verfeinerungsfamilien laufen mit der günstigsten zuerst. Die Prüfung ist deterministisch. Ein großes Sprachmodell fungiert nicht als Richter. Das Projekt veranschlagt Lawful nahe einem Mikrojoule und LlmInLoop nahe fünf Millijoule.

Der Zähler liest den von der Plattform bereitgestellten Zähler aus und benennt die Quelle. Auf Apple Silicon ist diese Quelle die Prozess-Energieschnittstelle. Unter Linux ist es RAPL. Andernorts ist die Quelle ein Schätzer, und ein Schätzer ist kein gemessenes Joule. Arbeitsklassen werden nicht miteinander addiert.

Der Bare-Metal-Kernel ist die Koordinate, auf der dieses Gesetz nativ gilt. Seine vertrauenswürdige Rechenbasis ist klein und bindet ohne die Standardbibliothek des Hosts. Just-in-Time-Kompilierung bleibt außerhalb dieser Basis. Auf jeder anderen Koordinate läuft exakt dieselbe Laufzeitumgebung. Der Kernel ist kein zweites Produkt.

<div id="151-november-2026-horizon-h56-hypervisor-alif-dk-e7-quorum-and-post-quantum-receipt-spine--d744028---87b3a52---90fa086" class="anchor-alias" aria-hidden="true"></div>

### 15.1 November 2026: Horizon-`H56`-Hypervisor, Alif-DK-E7-Quorum und Post-Quanten-Beleg-Rückgrat (`@ d744028` / `@ 87b3a52` / `@ 90fa086`)

Drei öffentliche Entwicklungsmeilensteine über `joule-os-sota @ d744028`, `hardware-invariance @ 87b3a52`, `joule-os-tristack @ 90fa086` und [`open-standards`](/standards/) hinweg setzen die Anforderungen aus Abschnitt 13 über Hypervisor, eingebettetes NPU-/Ethernet-Silizium, Post-Quanten-Kryptografie und maschinell geprüfte Beweise um:

- **`26-PD`- + `3-VM`-`seL4`-Hypervisor (`joule-os-sota @ d744028`)**: Horizon `H56` partitioniert die Ausführung über `26` `seL4`-Schutzdomänen und `3` isolierte virtuelle Maschinen mit **`0` Ring-0-Codezeilen für Treiber, JSON, TLS oder Ed25519**, indem `netd`, `signer` und `intentd` vollständig in unprivilegierte Ring-3-Schutzdomänen verlagert werden, die über **`VirtIO 1.2`**-Ringe (`Split` + `Packed` + `IN_ORDER` + `RING_RESET` + `MultiPort`) verbunden sind.
- **Live-Hardware-Quorum auf Alif Ensemble DK-E7 (`hardware-invariance @ 87b3a52`, `joule-os-tristack @ 90fa086`)**: Führt ein heterogenes Live-Quorum über den **Alif Ensemble DK-E7**-4-CPU-Komplex (`Cortex-A32` + dualer `Cortex-M55`), duale **`Ethos-U55`**-Mikro-NPUs mit Vela-kompilierten (`CONV+POOL+ADD`)-Operatoren sowie bidirektionale **`J28 DWMAC`**-Ethernet-Frames aus.
- **Post-Quanten-Kryptografie-Tore und `55` Theoreme in Lean `4.36.0`**: Zulassungs- und Beleggrenzen setzen `FIPS 203 ML-KEM-512`-Schlüsselkapselung, `ML-DSA-44`- sowie zustandsfreie hashbasierte `SLH-DSA-SHA3-128`-Signaturen und authentifizierte Verschlüsselung nach `NIST SP 800-232 Ascon` durch, begleitet von **`55` vom Kernel geprüften Theoremen in Lean `4.36.0`**.
- **Angleichung an `open-standards` `JCP` und `JCR-1 v1.2`**: Setzt die `JCP`-Klauseln `C17`, `C21`, `C25` und `C36` durch (dauerhafte Annahmeströme für Nachträge, exakte `u64`-Abbuchung kontaminierter Unterbudgets, Zähleraktualisierungs-Mindestintervalle von `RAPL 10 ms` und `NVML 100 ms`, unterhalb derer Zeitspannen als `Est` und niemals als `HwShunt` eingestuft werden, Versiegelung von `S2`-WebAssembly-Fuel- und MicroVM-Energieüberschreitungen sowie `DPoP`- + `RFC 9396/8693`-Berechtigungsabschwächung), hybride zusammengesetzte `JCR-1 v1.2`-Belege aus `ML-DSA + Ed25519` (`213` sprachübergreifende Urteile) sowie kontrafaktische Zitatabsicherung in `JouleClaw` samt Merkle-Sicherheitsprotokollen nach Anhang III der EU-Maschinenverordnung.

<div id="152-december-2026-horizon-h63-39-pd-370-mib-gc-minimized-sel4-zero-compile-qnncontext-bin-and-bidirectional-ieee-1588-2008-ptp-servo--10060fb" class="anchor-alias" aria-hidden="true"></div>

### 15.2 Dezember 2026: Horizon `H63`: GC-minimiertes `39`-PD-`seL4` mit `3.70 MiB`, kompilierungsfreie `QnnContext`-`.bin` und bidirektionaler `IEEE 1588-2008`-`PTP`-Servo (`@ 10060fb`)

Ausgehend von Horizon `H56` (`26` Schutzdomänen) und Horizon `H62` (`37` Schutzdomänen) skaliert **Horizon `H63`** (`hardware-invariance @ 10060fb`, im Detail dargestellt in [`/papers/sel4-heterogeneous-hil-consensus/`](/papers/sel4-heterogeneous-hil-consensus/)) den Quad-Stack-Hypervisor auf **`39` `seL4 Microkit 2.1.0`-Schutzdomänen und `3` Stage-2-Virtuelle-Maschinen**, während zur Ring-0-Basis `joule-os-kernel` **`+0` Codezeilen** hinzukommen:

- **GC-minimiertes `seL4`-Abbild mit `3.70 MiB` und `24` schreibfreie passive Tore**: Das Binden aller `39` Schutzdomänen mit `--gc-sections -u microkit_name -u microkit_passive` verkleinert `loader.img` um das `4.25×`-Fache von `15.72 MiB` (`4,225` statische CapDL-Objekte) auf **`3.70 MiB` (`1,210` statische CapDL-Wurzelobjekte, `ppcall = 45.4 µs`)** und isoliert nicht vertrauenswürdigen Edge-Hardware-Eingangsverkehr hinter **`24` passiven MCS-Verifikationstoren ohne beschreibbare Shared-Memory-Abbildungen (`rwMapCount = 0`)** über **`12 / 12` Kaltstarts nach Stromausfall (`696 / 696` deterministische Runden)** unter exakter Energieerhaltung von `I1 = 128 µJ` (`112 + 11 + 1 + 4 = 128 µJ`).
- **Kompilierungsfreie `QnnContext`-`.bin` auf `Qualcomm QCM6490` und direkt signiertes `OpSDotAccSat`**: Lädt ein persistentes `13,120 B` großes Offline-`QnnContext`-Binärartefakt (`0x88CB` `WAIOSCTX`, `CRC-32 = 0x4c89c6e2`) im Kaltstart in **`466..506 µs`** gegenüber `1,152..1,253 µs` bei `.dlc`-IR-Kompilierung (**`2.47×..2.69×` schneller**) und bündelt sechs SoC-interne Engines (einschließlich nativem `Adreno 643` SPIR-V 1.6 `OpSDotAccSat` `4454` `sdot = 74`) in einem unfragmentierten `0`-Hop-`768 B`-`6`-Kapsel-`X25519 + Ascon-AEAD128`-Datagramm (`WAIOSWG4 -> WAIOSWGU`, `1,414..1,415 B < 1,472 B` Wi-Fi-MTU).
- **Bidirektionaler `IEEE 1588-2008`-`PTP`-Servo auf `Alif Ensemble E7` und `Slot O`-Abschluss**: Verbindet Vier-Epochen-`SE-RTSS`-`OSPI0 AES-128`-Schlüsselrotation (`keyrot4_tag = 0x83041091`) und nebenläufige `8`-stufige Vela-Ausführung auf dualen `Ethos-U55`-Einheiten (`26` Operationen, `12,544` MACs, `0%` CPU-Rückfall) mit einem **bidirektionalen `Synopsys DWMAC`-Hardware-TX-(`TTSS`)- + RX-(`CTXT`, `23` Deskriptoren)-`PTP`-Servo** (`0x88CC` `WAIOSSRV`), der den Uhrenversatz von **`-24,960 ns` auf `40 ns` (`624×`-Konvergenz, `4,520 ns` Pfadverzögerung)** einrastet und den `12`-Wege-`JOUARENA`-**`Slot O` mit exakt null Distanz in `Q24`, `Q12` und `Q8`** (`q24_raw_dist_o = 0`, `q12_subdist_o = 0`) befördert, abgesichert durch **`107` Quad-Stack- / `148` gesamte auswahlfreie `Lean 4.36.0`-Theoreme** (`1,592` Sechs-Kernel-Deklarationen über vier OpenIE-Repositories hinweg).

<div id="153-december-2026-horizon-h64-41-pd-375-mib-sel4-multi-graph-shared-qnncontext-bin--wave-128-scan-and-synopsys-dwmac4-pps0-target-time-hardware-triggering--5eda7bf" class="anchor-alias" aria-hidden="true"></div>

### 15.3 Dezember 2026: Horizon `H64`: `41`-PD-`seL4` mit `3.75 MiB`, geteiltes Multi-Graph-`QnnContext`-`.bin` + `Wave-128`-Scan und `Synopsys DWMAC4`-`PPS0`-Zielzeit-Hardwareauslösung (`@ 5eda7bf`)

Direkt aufbauend auf Horizon `H63` (`39` Schutzdomänen) erweitert **Horizon `H64`** (`hardware-invariance @ 5eda7bf`, ausführlich dargestellt in [`/papers/sel4-heterogeneous-hil-consensus/`](/papers/sel4-heterogeneous-hil-consensus/)) das Quad-Stack-Isolationsrückgrat auf **`41` `seL4 Microkit 2.1.0`-Schutzdomänen und `3` Stage-2-Virtuelle-Maschinen** (`3.75 MiB` `loader.img`, `1,262` statische CapDL-Wurzelobjekte, **`26` schreibfreie passive Verifikationstore** mit `rwMapCount = 0`, **`720 / 720` Kaltstart-Runden über `12 / 12` Dual-Boot-Läufe** sowie `+0` zusätzliche Codezeilen im Ring-0-`joule-os-kernel`):

- **`PD #33` (`0x88CD` `WAIOSMGQ`): Geteiltes Multi-Graph-`QnnContext`-`.bin` und kooperativer `Wave-128`-Scan auf `QCM6490`**: Lädt ein geteiltes `25,544 B` großes Multi-Graph-`QnnContext`-Binärartefakt (`numGraphs = 2`, `34 = 17 + 17` Operationen, CRC `0x461af0e2`) in **`1,334-1,704 µs` gegenüber `2,756-3,295 µs` bei Doppelkomposition (`2.07×` schneller)** neben einer kooperativen `Wave-128`-Untergruppen-Präfixsumme auf der `Adreno 643` (`scan_s8 = 463`), nativem vorzeichenbehaftetem `OpSDotAccSat` und einem **`0`-Hop-`896 B`-`7`-Kapsel-Tunnel `WAIOSWG5` in Epoche 5 (`1,422 B < 1,472 B` Wi-Fi-MTU)**.
- **`PD #34` (`0x88CE` `WAIOSPPS`): Fünf-Epochen-`AES-128` + `9`-stufiges `Arm Vela 5.2.0` + `PPS0`-Zielzeitauslöser auf `Alif Ensemble E7`**: Rotiert `5` `OSPI0 AES-128`-Hardware-Schlüsselslots (`keyrot5 = 0x83051091`), führt `30` NPU-Operationen (`14,656` MACs, `0%` CPU-Rückfall) über nebenläufige duale `Ethos-U55`-Kerne aus und kombiniert den bidirektionalen `PTP`-Servo aus `H63` (`-24,960 ns -> 40 ns`) mit einem aktiven **`Synopsys DWMAC4`-`IEEE 1588-2008`-`PPS0`-Hardware-Zielzeitauslöser (`0 ns` Auslöselatenz, `TSTARGT0 = 0x2`, `TSTRGTERR0 = 0`)**, der einen `J28`-Layer-2-Stoß von `11 × 142 B = 1,562 B` taktet.
- **`13`-Wege-`JOUARENA`-`Slot P` mit dual-orthogonalem Epochenfrische-Abschluss und `155` auswahlfreie `Lean 4.36.0`-Theoreme**: Löst Null-Distanz-Festkomma-Gleichstände (`q24_raw_dist_p = 0`, `q12_subdist_p = 0`, `dist_p = 0`) über obere `56`-Bit-Epochenfrische (`prov_p > prov_o`, `crc_p = 0xf4aaf87f != crc_o`) mit `O(1)`-Co-Rollback (`tx_epoch: 28 -> 29 -> 30`) und exakter Energieerhaltung von `I1 = 128 µJ` über **`111` Quad-Stack- / `155` gesamte auswahlfreie `Lean 4.36.0`-Theoreme in `waiOS`** hinweg auf.

<div id="154-december-2026-horizon-h65-43-pd-381-mib-sel4-zero-copy-fastrpc-dma-buf--vulkan-subgroup-ballot-10-stage-vela--dwmac4-tsn-gate-schedule-and-slot-q-closure--db58d86" class="anchor-alias" aria-hidden="true"></div>

### 15.4 Dezember 2026: Horizon `H65`: `43`-PD-`seL4` mit `3.81 MiB`, kopierfreier FastRPC-`DMA-BUF` + `Vulkan`-Subgroup-Ballot, `10`-stufiges `Arm Vela 5.2.0` + `Synopsys DWMAC4`-TSN-Torfahrplan und `Slot Q`-Abschluss (`@ db58d86` / `0166305`)

Aufbauend auf Horizon `H64` (`41` Schutzdomänen) skaliert **Horizon `H65`** (`hardware-invariance @ db58d86` / `0166305`, ausführlich in [`/papers/sel4-heterogeneous-hil-consensus/`](/papers/sel4-heterogeneous-hil-consensus/)) den Quad-Stack-Hypervisor auf **`43` Schutzdomänen und `3` virtuelle Maschinen unter `seL4 Microkit 2.1.0`** (**`3.81 MiB` `loader.img`**, **`1,323` `CapDL`-Objekte**, **`28` schreibfreie passive Tore**, **`744 / 744` Kalt-Reboot-Runden über `12 / 12` Dual-Boot-Läufe**, `+0` zusätzliche Ring-0-Codezeilen sowie **`115` Quad-Stack- / `189` gesamte auswahlfreie `WaiosProofs`-Theoreme in `Lean 4.36.0`**):

- **`PD #35` (`0x88CF` `WAIOSMEM`): Kopierfreier FastRPC-`DMA-BUF` und `VK_EXT_external_memory_dma_buf` auf `QCM6490`**: Teilt einen kopierfreien FastRPC-`DMA-BUF` (`4,096 B`, `fd = 6`) über `6` `QnnMem_register`-Handles in einem geteilten `3`-Graphen-`QnnContext` (**`2,182 µs` gegenüber `4,565 µs` = `2.09×` schneller**), gepaart mit kopierfreiem `VK_EXT_external_memory_dma_buf` auf der `Adreno 643` unter Ausführung von `GL_KHR_shader_subgroup_ballot` (`0xe269964f`, `scan_s9 = 1337`), versiegelt in einem Epoche-6-`0`-Hop-Tunnel mit `1,024 B` und `8` Kapseln (`1,400 B < 1,472 B` MTU).
- **`PD #36` (`0x88D0` `WAIOSTSN`): `6`-Epochen-`OSPI0 AES-128` + `10`-stufiges `Arm Vela 5.2.0` + `Synopsys DWMAC4`-TSN-Torfahrplan**: Verbindet `6`-Epochen-`OSPI0 AES-128`-Rotation (`keyrot6 = 0x83061091`) und **`10`-stufiges `Arm Vela 5.2.0` (`34` NPU-Operationen, `16,768` MACs, `0%` CPU-Rückfall)** auf dem `Alif Ensemble E7` mit einem Hardware-TSN-Torfahrplan auf `Synopsys DWMAC4` (`MTL_TxQ0_Op_Mode = 0x0007000a`, `1,704 B` `J28`-Layer-2-Stoß).
- **`14`-stufiger `JOUARENA`-`Slot Q`-Untergitterabschluss (`0xC800`)**: Versiegelt die Epoche-31-Provenienz (`q24_raw_dist_q = 0`, `O(1)`-Co-Rollback) unter exakter Energieerhaltung von `I1 = 128 µJ`.
