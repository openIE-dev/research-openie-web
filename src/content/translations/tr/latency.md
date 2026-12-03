---
title: "Mümkün Olan İle Sahaya Sürülen Arasındaki Açık: Bilgisayar Zekası İçin Bir Tempo Modeli ve Otomasyon Araçlarının Zorlayıcı Fonksiyonu"
deck: "Bilgisayar zekasının maliyetini düşüren yöntemler, çoğu ürün onları kullanmadan yıllar önce kamuya açık biçimde yayımlanır. Bu makale tarihli kaynaklardan bu açığı ölçer, raporlama ve finansman takvimlerinin bunun bir kısmını nasıl belirlediğini modeller, altyapı harcamalarının ne kadarının kapalı bir döngü olduğunu sınar, görev başına maliyeti modeller ve modeli hangi verilerin çürüteceğini belirtir."
lang: "tr"
source: "latency"
complete: false
---

<div id="the-gap-between-possible-and-deployed-a-cadence-model-of-computer-intelligence-and-the-forcing-function-of-automation-tools" class="anchor-alias" aria-hidden="true"></div>
<div id="abstract" class="anchor-alias" aria-hidden="true"></div>

## Özet

Bilgisayar zekasını daha düşük maliyetle çalıştırmaya yönelik yeni yöntemler açık biçimde yayımlanır ve bir gecikmenin ardından çoğu ürüne ulaşır. Bu makale söz konusu gecikmeyi ölçülebilir bir nicelik olarak tanımlar; onu teknik, takvimsel ve teşviksel bileşenlere ayırır ve otomasyon maliyetini düşüren bir aracın bir satıcının kârlı biçimde ne için ücret talep edebileceğini nasıl değiştirdiğini modeller. Ardından bu gecikmeyi mevcut altyapı kurulumunun içine yerleştirir. Kamuya açık bildirimlerin laboratuvarlar, bulut sağlayıcıları ve yonga üreticileri arasında dönen para hakkında ne belgelediğini ortaya koyar; kapalı bir döngüyü dış talepten ayıran bir sınama tanımlar; görev başına dolar ve joule cinsinden bir maliyet modeli kurar; açık yazılım yöntemleri ile alternatif donanımları yerleşik yığınla karşılaştırır ve yetenek, hesaplama ile enerjinin nerede toplandığını haritalar. Önermeler elle türetilmiştir ve her öngörü kendisini çürütecek veriyi açıkça adlandırır.

**Yalın bir ifadeyle**

1. Bilgisayar zekasını ucuzlatan açık yöntemler daha eski ve daha ucuz makinelerde aynı sonuçlara ulaşır; yayımlanan bir yöntem ile piyasaya sürülen bir ürün arasındaki bekleme süresi bazı yöntemler için diğerlerinden daha kısadır.
2. Bir görevin maliyetinin büyük bölümü elektrik değil makinelerin fiyatıdır ve kullanıcıların ödediği fiyatlar donanım maliyetlerinden çok daha hızlı düşmüştür. Makinelerin arkasındaki para, resmi bildirimlerin belgelediği birkaç laboratuvar, bulut sağlayıcısı ve yonga üreticisi arasındaki döngüleri içerdiği gibi, bu döngülerin dışındaki diğer işletmelerden ve müşterilerden gelen nakdi de içerir. Bölüm 10 ([`/papers/latency/`](/papers/latency/)) verilerle bu ikisini birbirinden ayıran bir sınama sunar.
3. Beklemenin bir kısmı takvimlerden kaynaklanır; çünkü şirketler çeyreklik ve yıllık adımlarla karar alır. Bir araç işi yeterince ucuzlattığında beklemek satıcıya kazandırmaz hale gelir ve geriye ücretlendirilebilecek şey olarak hesaplama maliyeti değil, sağlayıcı değiştirme maliyeti kalır.
