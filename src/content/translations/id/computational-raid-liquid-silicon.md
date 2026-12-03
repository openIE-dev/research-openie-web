---
title: "RAID Komputasional untuk Silikon Cair: Striping Sandbox Berbasis Kapabilitas, Kuorum Berjenjang, Aljabar Linear Terkode, dan Pemilihan Skema Termodinamika Lintas Perangkat Keras Heterogen"
deck: "Mengganti replikasi lima arah statis dan pengadaan berbasis puncak TOPS dengan eksekusi identik bit secara langsung di Apple ARM64, AMD Zen 5, dan Intel x86_64, kuorum berjenjang 3-ke-5, perkalian matriks terkode Lagrange, verifikasi Freivalds berbiji rahasia, serta striping LP berbasis tenggat."
lang: "id"
source: "computational-raid-liquid-silicon"
complete: false
---

<div id="abstract" class="anchor-alias" aria-hidden="true"></div>

## Abstrak

Perangkat keras tetap berada di tangan pemiliknya; sandbox `.liq` / `LIQB1` yang dibatasi kapabilitas adalah unit penjadwalan (*akses komputasi adalah produknya, bukan parit monopoli*). Lima beban kerja deterministik (`W1` hingga `W4`) yang dijalankan langsung pada tiga vendor silikon pesaing (`Apple M3 Ultra`, `AMD Ryzen AI Max+ 395`, dan `Intel Core i9-13900H`, `reported_j`) menghasilkan intisari `SHA-256` dan `BLAKE3` yang `100%` identik bit-demi-bit sekaligus membuktikan pembalikan peringkat energi antar beban kerja.

Melalui `10,000` uji injeksi kesalahan per hipotesis (`7 / 7 PASS`) dan kompiler kebijakan `#![no_std]` 7-langkah di `ucb-silicon` v2.3.0: kuorum berjenjang `3-ke-5` memangkas energi heterogen sebesar `72.89%` (`H0`), `GEMM` terkode di atas `F_{2^61-1}` memulihkan `28 / 28` pasangan kesalahan Bizantium pada `0.3006x`-`0.4004x` energi lima arah (`H1`), verifikasi `Freivalds` pasca-komit menangkap `10,000 / 10,000` pemalsuan `ABFT` pada `1.0057x` energi (`H2`), dan striping `LP` menghemat `45.02%` energi dengan percepatan `2.535x` pada tenggat ketat (`H3`; tanda terima [/data/liquid-raid/manifest.json](/data/liquid-raid/manifest.json)).
