---
title: "RCE-VC: Sürüm Denetimi Yasası"
deck: "RCE-VC (Reality Code Engine dilinden ayrı bir sürüm denetimi başvurusu), her değişikliği tek bir kurallı depo durumuna kabul eder ya da kayıtlı bir gerekçeyle reddeder; Rust ve Python dosyalarını adsız üst düzey öğelere ayırır ve sıradan Git geçmişini okuyup yazar. M0, M1 ve M2 kilometre taşları kamuya açık aba99fce kaydında gerçeklenmiştir (49 çevrimdışı sınama). Apple M5 Max üzerinde 100,000 birimde kabul işlemi 69.7-73.6 mikrosaniye ve süreç başına 317-365 mikrojoule çekirdek rusage enerjisi tutar (reported_j; measured_j atanmamıştır)."
lang: "tr"
source: "rce-vc"
complete: false
---

<div id="rce-vc-law-of-version-control" class="anchor-alias" aria-hidden="true"></div>
<div id="abstract" class="anchor-alias" aria-hidden="true"></div>

## Özet

RCE-VC bir sürüm denetimi tasarımı ve Rust dilinde yazılmış küçük bir başvuru gerçeklemesidir. Çok sayıda yazar (insanlar veya programlar) ortak tek bir duruma karşı değişiklik gönderir. Adlandırılmış bir denetim sonucu kabul eder ya da değişiklik reddedilip gerekçesi saklanır. Yazarlar Git üzerinde kalabilir. Bu başvuru gerçeklemesi Reality Code Engine dilinin kendisi değildir; ancak aynı çerçeveyi kullanır: bir Form, tam (total) bir adım, özet zincirli bir günlük, adsız anahtarlar ve en sonda modelin yer aldığı bir vites merdiveni.

**Yalın bir ifadeyle**

1. İstediği kadar çok insan ve program aynı anda yazabilir. Adlandırılmış bir denetim sonucu kabul ettiğinde değişiklik ortak geçmişe girer; kabul etmezse dışarıda kalır ve gerekçesi yazılır. Kimin yazdığı belirleyici değildir.
2. Aynı şeylere dokunmayan değişikliklerin birbirini beklemesi gerekmez. Çakıştıklarında ise önceden yazılmış bir fiyat geçen sonuçları sıralar ve çözülmüş bir çakışma da dahil olmak üzere bir kez kabul edilen sonuç yeniden kullanılır. Modele yalnızca daha ucuz adımlar başarısız olduktan sonra başvurulur ve onun yanıtı da yine denetimden geçmek zorundadır.
3. Başvuru gerçeklemesi sıradan Git geçmişini okuyup yazar ve artık Rust ile Python dosyalarını adsız üst düzey öğelere (`rcevc-keys`) böler; böylece bir yazarın Git'i bırakması gerekmez. Apple M5 Max üzerinde `aba99fce` kaydında 100,000 birimlik bir depoya karşı değişiklik kabulü, işletim sistemi süreç-başına çekirdek `ri_energy_nj` (`reported_j`) cinsinden `69.7-73.6 µs` ve `317-365 µJ` sürmüştür. Makbuzlardaki `est_uj` alanları belirtilmiş bir tamsayı tablosu olmayı sürdürür (aynı iş yükünde ortalama `424,153 µJ`) ve hiçbir harici donanım hattı veya priz ölçeri bağlanmamıştır (`measured_j = None`, `board_metered = false`).
