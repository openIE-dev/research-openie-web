---
title: "Sıvı Silikon için Hesaplamalı RAID: Heterojen Donanım Üzerinde Yetenek Korumalı Şeritleme, Kademeli Yeter Sayılar, Kodlanmış Doğrusal Cebir ve Termodinamik Şema Seçimi"
deck: "Statik beşli çoğaltma ve tepe TOPS odaklı tedarik yerine Apple ARM64, AMD Zen 5 ve Intel x86_64 üzerinde canlı bit-özdeş yürütme, 3'ten 5'e kademeli Bizans yeter sayısı, Lagrange kodlu matris çarpımı, taahhüt sonrası gizli tohumlu Freivalds doğrulaması ve doğrusal programlama şeritlemesi."
lang: "tr"
source: "computational-raid-liquid-silicon"
complete: false
---

<div id="abstract" class="anchor-alias" aria-hidden="true"></div>

## Özet

Donanım sahibinde kalır; yetenek-kısıtlı `.liq` / `LIQB1` kum havuzları çizelgelemenin temel birimidir (*ürün hesaplama erişimidir, kapalı bir hendek değil*). Üç rakip silikon üreticisinde (`Apple M3 Ultra`, `AMD Ryzen AI Max+ 395` ve `Intel Core i9-13900H`, `reported_j`) canlı çalıştırılan beş deterministik iş yükü (`W1` ila `W4`), üç yongada da `%100` bit-özdeş `SHA-256` ve `BLAKE3` özetleri üretirken iş yükü biçimine göre enerji sıralamasının tersine döndüğünü kanıtlar.

Hipotez başına `10,000` hata-enjeksiyon denemesi (`7 / 7 PASS`) ve `ucb-silicon` v2.3.0 içindeki 7 adımlı `#![no_std]` politika derleyicisi ile: kademeli `3-ten-5` yeter sayısı heterojen enerjiyi `%72.89` azaltır (`H0`), `F_{2^61-1}` üzerinde kodlanmış `GEMM` beşli maliyetin `0.3006x`-`0.4004x` düzeyinde tüm `28 / 28` iki-üreticili Bizans hata çiftini onarır (`H1`), taahhüt sonrası gizli tohumlu `Freivalds` denetimi `1.0057x` enerjide `10,000 / 10,000` sahte `ABFT` saldırısını yakalar (`H2`) ve `LP` şeritlemesi sıkı teslim sürelerinde `%45.02` enerji tasarrufu ile `2.535x` iş çıkarma hızı sağlar (`H3`; makbuzlar [/data/liquid-raid/manifest.json](/data/liquid-raid/manifest.json)).
