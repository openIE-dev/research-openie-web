---
title: "Ölçümlü Onay Kapıları: Etmen Sistemleri İçin Doğru Tamamlanmaya Kadar Enerji"
deck: "Bir etmenin yalnızca bir denetim geçtikten sonra eylemde bulunmasına izin veren bir kapı, önce en ucuz yöntemi deneyen bir kademeli akış ve her ikisinin nasıl elde edildiğine göre etiketlenmiş enerji ölçümleri."
lang: "tr"
source: "gates"
complete: false
---

<div id="notational-intelligence-as-commit-law" class="anchor-alias" aria-hidden="true"></div>
<div id="metered-commit-gates-energy-to-correct-completion-for-agentic-systems" class="anchor-alias" aria-hidden="true"></div>
<div id="0-overview" class="anchor-alias" aria-hidden="true"></div>
<div id="abstract" class="anchor-alias" aria-hidden="true"></div>

## Özet

Bu makale, bir makinenin yalnızca bir denetim geçtikten sonra eylemde bulunmasına izin veren bir kapıyı ve önce en ucuz yöntemi deneyen bir kuralı tanımlar. Her biri nasıl elde edildiğine göre etiketlenmiş yazılım sonuçlarını ve kart düzeyinde bir enerji ölçümünü bildirir.

Çalışma tek bir kuralı paylaşan iki bölümden oluşur: doğruluk kapıdır, joule ise sıralama ölçütüdür. Bölüm I onay kapısıdır (commit gate): bir öneri kendi kendini yetkilendiremez; geri alınamaz bir eylem yalnızca bir sertifikanın arkasında çalışır ve onay ya da ret yönündeki her karar bir makbuza yazılır. Bölüm II ise Mixture of Limits (sınırların karışımı) ilkesidir: bir görevin kapanması için asgari bir beklenen enerji gerekir ve görev tamamlandıktan sonra harcanan enerji doğrulanmış hiçbir ilerleme sağlamaz. Standart örneği önce en ucuz vitesi deneyen kademeli akıştır: Başvuru (Lookup), ardından Formül, ardından Çözücü, ardından Model. Görev tamamlama yüklemi $C(z)$ sağlandığı anda akış durur ve bir sonraki vites bütçeyi aşacaksa makbuz düzenleyerek işlemi reddeder. Bir AMD Kria KV260 üzerindeki yerleşik `INA260` (`VCC_SOM`), Wise Computer Automation (WCA) kapı dokusu için kapı çevrimi başına `11,428 pJ` (standart hata `129 pJ`, `N = 4`) ve tohum dokusu için çevrim başına `98.0 pJ` (standart hata `30.8 pJ`, `N = 4`) modül geneli A/B/A farkları ölçmüştür.

**Yalın bir ifadeyle**

1. Bir bilgisayar, basit bir denetim güvenli olduğunu söyleyene kadar geri alınamaz bir eylemde bulunmamalıdır.
2. İşi bitirmenin önce en ucuz yolunu denemeli ve büyük bir yapay zeka modelini yalnızca daha ucuz hiçbir yöntem işe yaramadığında kullanmalıdır.
3. Her karar harcadığı enerjiyle birlikte kayda geçirilir; böylece herkes daha sonra onu denetleyebilir.
