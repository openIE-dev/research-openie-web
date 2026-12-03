---
title: "RAID computacional para silício líquido: distribuição em sandboxes por capacidades, quóruns escalonados, álgebra linear codificada e seleção termodinâmica em hardware heterogêneo"
deck: "Substituição da replicação quíntupla estática e da métrica de TOPS de pico por execução exata bit a bit ao vivo em Apple ARM64, AMD Zen 5 e Intel x86_64, quóruns escalonados 3-para-5, GEMM codificado de Lagrange, verificação de Freivalds com semente secreta e particionamento LP por prazo."
lang: "pt"
source: "computational-raid-liquid-silicon"
complete: false
---

<div id="abstract" class="anchor-alias" aria-hidden="true"></div>

## Resumo

O hardware permanece com quem o possui; sandboxes `.liq` / `LIQB1` isolados por capacidades são a unidade de escalonamento (*acesso à computação é o produto; um fosso não é*). Executamos ao vivo cinco cargas determinísticas (`W1` a `W4`) em três fabricantes rivais (`Apple M3 Ultra`, `AMD Ryzen AI Max+ 395` e `Intel Core i9-13900H`, `reported_j`), obtendo resumos `SHA-256` e `BLAKE3` `100%` idênticos bit a bit e expondo inversões energéticas entre arquiteturas.

Em `10,000` ensaios com injeção de falhas por hipótese (`7 / 7 PASS`) junto ao compilador `#![no_std]` de 7 etapas em `ucb-silicon` v2.3.0: o quórum escalonado `3-para-5` corta `72.89%` da energia heterogênea (`H0`), o `GEMM` codificado sobre `F_{2^61-1}` corrige `28 / 28` pares bizantinos a `0.3006x`-`0.4004x` do custo quíntuplo (`H1`), `Freivalds` pós-compromisso captura `10,000 / 10,000` falsificações `ABFT` a `1.0057x` de energia (`H2`), e o particionamento `LP` economiza `45.02%` de energia com `2.535x` mais vazão sob prazos rígidos (`H3`; recibos em [/data/liquid-raid/manifest.json](/data/liquid-raid/manifest.json)).
