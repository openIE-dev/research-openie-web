---
title: "\"Yapay Zeka\" İnsan Dilini Okuyor: Makine Hızında İnsan Dili Kodlaması ve Enerji Maliyeti"
deck: "Süregelen çalışma. Makinelerin birbirine aktardığı verilerin neden bu kadar büyük bölümü insanlar için yazılmıştır, bunun 34 ayrıştırma ve belirteçleştirme iş yükü boyunca bayt, belirteç, süre ve süreç başına Apple Silicon çekirdek rusage enerjisi (reported_j) cinsinden maliyeti nedir ve harici priz ölçeri enerjisi (measured_j) neden hala açıktır?"
lang: "tr"
source: "ai-reads-human"
complete: false
---

<div id="ai-reads-human-human-language-encoding-at-machine-speed-and-the-energy-cost" class="anchor-alias" aria-hidden="true"></div>
<div id="abstract" class="anchor-alias" aria-hidden="true"></div>

## Özet

Yazılım etmenleri JSON, YAML, Markdown, XML ve CSV gibi insanların okuması için tasarlanmış biçimlerde birbirine veri aktarır. Bu çalışma, bunun yol açtığı ek işe empedans vergisi adını verir, onu birimleriyle tanımlar ve tohumlanmış 20,000 kayıtlık bir derlem üzerinde üç bileşenini ölçer: ayrıştırma süresi, beş açık belirteçleştirici boyunca belirteç sayısı ve 34 ayrıştırma ile `tiktoken` iş yükünün tamamında çift kanallı Apple M5 Max işletim sistemi/yonga üstü `reported_j` sayaçları (Bölüm 5c). Meşgul iki dizüstü bilgisayarda yalıtılmamış ilk tam yonga girişimi ayrıştırmayı arka plandaki eş-kiracı kaymasından ayıramamışken (Bölüm 5b), her iş yükünü macOS çekirdek süreç-başına `proc_pid_rusage(RUSAGE_INFO_V6).ri_energy_nj` (`L3`, etiket `D`) ile adanmış bir alt süreç içinde yalıtmak `2,053.8×` genişliğinde bir ayrıştırma enerjisi aralığını çözer: sabit ikili biçimde (`struct.iter_unpack`) `280.4 nJ/kayıt` değerinden standart kütüphane JSON için `2,212.1 nJ/kayıt` (`7.89×`), C `libyaml` için `69,922.1 nJ/kayıt` (`249.4×`) ve saf Python YAML için `575,799.3 nJ/kayıt` (`2,053.8×`) düzeyine çıkar; ayrıca sıkışık JSON verisinin `cl100k_base` ile belirteçleştirilmesinin (`27,679.2 nJ/kayıt`, sabit ikilinin `98.7×` katı), bizzat `json.loads()` işleminin yonga üstü `reported_j` enerjisinin `12.5×` katını harcadığını gösterir. Eşzamanlı olarak tam yonga `IOReport` (`L2`, etiket `A2`) paylaşımlı ana sistemdeki `170` ölçüm penceresinin `109`'unda Yanlışlayıcı 6'yı (`> %5.0` öncesi/sonrası boşta çalışma taban çizgisi kayması) tetikleyerek yalıtılmamış paket çıkarmasının etkin ana sistemlerde neden başarısız olduğunu doğrulamıştır. Hiçbir harici hat içi güç probu veya priz ölçeri bağlanmamıştır (`measured_j = None`, `board_metered = false`) ve GPU model ön-dolum/çözme joule ölçümleri planlama aşamasındadır (M4).

**Yalın bir ifadeyle**

1. Bilgisayarlar ve insanlar sıklıkla aynı yazılı biçimi kullanır. Bu biçimi insanların okuması kolaydır, ancak bilgisayarın onu geri okumak için fazladan iş yapması gerekir.
2. 20,000 kayıtlık sınama derlemimizde sabit ikili biçimi okumak (`struct.iter_unpack`) Apple M5 Max süreç-başına çekirdek `ri_energy_nj` (`reported_j`) cinsinden `280.4 nJ/kayıt` tutarken, Python'un yerleşik JSON okuyucusu `2,212 nJ/kayıt` (`7.89×`), C hızlandırmalı YAML `69,922 nJ/kayıt` (`249.4×`) ve saf Python YAML `575,799 nJ/kayıt` (`2,053.8×`) harcamıştır.
3. Sıkışık JSON verisini bir yapay zeka modeli için `tiktoken` (`cl100k_base`) ile belirteçleştirmek, dil modeli henüz tek bir matris çarpımı bile çalıştırmadan önce `27,679 nJ/kayıt` (CSV belirteçleştirmenin `1.69×` ve bizzat `json.loads()` ayrıştırmasının `12.5×` katı) enerji tüketmiştir. Bu sayfadaki tüm enerji rakamları çekirdek/yonga üstü `reported_j` sayaçlarıdır (`measured_j = None`, `board_metered = false`); GPU model ön-dolum/çözme enerjisi ve harici donanım güç probları planlanmaktadır.
