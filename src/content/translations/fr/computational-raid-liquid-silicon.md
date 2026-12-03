---
title: "RAID computationnel pour le silicium liquide : répartition en bacs à sable par capacités, quorums progressifs, algèbre linéaire codée et sélection thermodynamique sur matériel hétérogène"
deck: "Remplacement de la réplication quintuple statique et des métriques TOPS de crête par une exécution exacte au bit près sur Apple ARM64, AMD Zen 5 et Intel x86_64, des quorums progressifs 3-vers-5, du calcul matriciel codé de Lagrange, une vérification de Freivalds à graine secrète et un découpage par programmation linéaire."
lang: "fr"
source: "computational-raid-liquid-silicon"
complete: false
---

<div id="abstract" class="anchor-alias" aria-hidden="true"></div>

## Résumé

Le matériel reste chez son propriétaire et les bacs à sable `.liq` / `LIQB1` bornés par capacités constituent l'unité d'ordonnancement (*l'accès au calcul est le produit, pas une rente fermée*). Cinq charges déterministes (`W1` à `W4`) exécutées en direct sur trois fondeurs concurrents (`Apple M3 Ultra`, `AMD Ryzen AI Max+ 395` et `Intel Core i9-13900H`, `reported_j`) produisent des empreintes `SHA-256` et `BLAKE3` `100%` identiques bit à bit tout en révélant des inversions énergétiques selon la forme du calcul.

Sur `10,000` essais injectés de fautes par hypothèse (`7 / 7 PASS`) avec le compilateur `#![no_std]` en 7 étapes de `ucb-silicon` v2.3.0 : le quorum progressif `3-vers-5` réduit l'énergie hétérogène de `72.89%` (`H0`), le `GEMM` codé sur `F_{2^61-1}` répare `28 / 28` paires byzantines à `0.3006x`-`0.4004x` du coût quintuple (`H1`), `Freivalds` post-engagement arrête `10,000 / 10,000` falsifications `ABFT` pour `1.0057x` d'énergie (`H2`), et le découpage `LP` économise `45.02%` d'énergie avec un gain de débit de `2.535x` (`H3`; reçus dans [/data/liquid-raid/manifest.json](/data/liquid-raid/manifest.json)).
