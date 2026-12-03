---
title: "Computational RAID für Liquid Silicon: Capability-isolierte Streifenbildung, eskalierende Quoren, codierte lineare Algebra und thermodynamische Verfahrenswahl auf heterogener Hardware"
deck: "Ablösung statischer Fünffach-Replikation und reiner Peak-TOPS-Beschaffung durch bitgenaue Live-Ausführung auf Apple ARM64, AMD Zen 5 und Intel x86_64, eskalierende 3-auf-5-Quoren, Lagrange-codierte Matrixmultiplikation, Post-Commit-Freivalds-Prüfung und LP-Termin-Striping."
lang: "de"
source: "computational-raid-liquid-silicon"
complete: false
---

<div id="abstract" class="anchor-alias" aria-hidden="true"></div>

## Zusammenfassung

Die Hardware verbleibt bei ihren Eigentümern; capability-isolierte `.liq`- / `LIQB1`-Sandboxes bilden die Planungseinheit (*Rechenzugang ist das Produkt, kein Burggraben*). Fünf deterministische Workloads (`W1` bis `W4`), live ausgeführt auf drei konkurrierenden Siliziumarchitekturen (`Apple M3 Ultra`, `AMD Ryzen AI Max+ 395` und `Intel Core i9-13900H`, `reported_j`), liefern zu `100%` bitidentische `SHA-256`- und `BLAKE3`-Prüfsummen und widerlegen Peak-TOPS durch lastabhängige Energie-Inversionen.

Über je `10,000` Fehlerinjektionsläufe (`7 / 7 PASS`) und den 7-stufigen `#![no_std]`-Compiler in `ucb-silicon` v2.3.0 senkt das eskalierende `3-auf-5`-Quorum die heterogene Energie um `72.89%` (`H0`), codiertes `GEMM` über `F_{2^61-1}` heilt alle `28 / 28` byzantinischen Herstellerpaare bei `0.3006x`-`0.4004x` der Fünffach-Energie (`H1`), `Freivalds` mit geheimer Zufallssaat erkennt `10,000 / 10,000` `ABFT`-Fälschungen bei `1.0057x` Energie (`H2`), und `LP`-Striping spart unter engen Fristen `45.02%` Energie bei `2.535x` Durchsatz (`H3`; Belege unter [/data/liquid-raid/manifest.json](/data/liquid-raid/manifest.json)).
