---
title: "RAID computacional para silicio líquido: segmentación en sandboxes por capacidades, quórums escalonados, álgebra lineal codificada y selección termodinámica en hardware heterogéneo"
deck: "Sustitución de la replicación estática quíntuple y la compra por TOPS pico mediante ejecución exacta en vivo sobre Apple ARM64, AMD Zen 5 e Intel x86_64, quórums escalonados 3-a-5, multiplicación matricial codificada Lagrange/MDS, verificación Freivalds con semilla secreta y planificación lineal por plazos."
lang: "es"
source: "computational-raid-liquid-silicon"
complete: false
---

<div id="abstract" class="anchor-alias" aria-hidden="true"></div>

## Resumen

El hardware permanece con su propietario; los sandboxes `.liq` / `LIQB1` aislados por capacidades son la unidad de planificación (*el acceso al cómputo es el producto; un foso defensivo no lo es*). Ejecutamos en vivo cinco cargas deterministas (`W1` a `W4`) en tres fabricantes rivales (`Apple M3 Ultra`, `AMD Ryzen AI Max+ 395` e `Intel Core i9-13900H`, `reported_j`), obteniendo resúmenes `SHA-256` y `BLAKE3` `100%` idénticos bit a bit y demostrando que el ranking energético se invierte según la carga.

Con `10,000` ensayos con inyección de fallos por hipótesis (`7 / 7 PASS`) y el compilador `#![no_std]` de 7 pasos en `ucb-silicon` v2.3.0: el quórum escalonado `3-a-5` reduce la energía heterogénea en `72.89%` (`H0`); `GEMM` codificado sobre `F_{2^61-1}` corrige los `28 / 28` pares bizantinos al `0.3006x`-`0.4004x` del costo quíntuple (`H1`); `Freivalds` poscompromiso detecta `10,000 / 10,000` falsificaciones `ABFT` al `1.0057x` de energía (`H2`); y el particionado `LP` recorta `45.02%` de energía con `2.535x` más rendimiento bajo plazos estrictos (`H3`; recibos en [/data/liquid-raid/manifest.json](/data/liquid-raid/manifest.json)).
